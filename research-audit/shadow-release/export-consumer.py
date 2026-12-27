"""Independent client of public/research-data. No imports from graph generation.
Check cross-listings, shards, browser relation indexes, full text, exact pins,
legacy records and printable offsets across the complete public release.
"""
from pathlib import Path
import os,json,collections,hashlib
from collections import Counter,defaultdict
from zipfile import ZipFile
import re,itertools
from baseline import WORK as scratch
root=Path('public/research-data')
audit=Path(__file__).parent
before=ZipFile(scratch/'before.zip')
def read(p):return json.loads(p.read_bytes())
def part(url):
    assert url.startswith('/research-data/') and '..' not in url
    return read(Path('public'+url))
def H(b):return hashlib.sha256(b).hexdigest()
def sign(obj):return H(json.dumps(obj,ensure_ascii=False,separators=(',',':'),sort_keys=True).encode())
manifest=read(root/'manifest.json')
def sequence(label):
    n=0
    with (root/(label+'.jsonl')).open('rb') as stream:
        for line in stream:
            if line.strip():
                n+=1; yield json.loads(line)
    assert n==manifest['counts'][label],(label,n)
def beforeList(label):
    with before.open('public/research-data/'+label+'.jsonl') as stream:
        for line in stream:
            if line.strip(): yield json.loads(line)
def index(k,record,table):
    assert k not in table,k
    table[k]=sign(record)
skip={'papers','structures','corpus','results','discoveries','translations','source-readout','migrations','connections'}
metrics=Counter();review=[];offsets=[];summary={}
def check(ok,category,details):
    if not ok:review.append([category,details])
    else:metrics[category]+=1
def offsetClass(r,source):
    # JavaScript offsets count UTF-16 units. Check bytes without cutting
    # astral math symbols. Track edited and nonliteral material separately.
    n=r.get('offset')
    if n is None:return 'no offset'
    direct=r['text'].encode('utf-16-le');i=n*2
    if not 0<=i<=len(source):return 'outside'
    if source.startswith(direct,i):return 'literal'
    d=source[i:i+96].decode('utf-16-le','ignore')
    blanks=re.match(r'^\s*',d)[0]
    if source.startswith(direct,i+len(blanks)*2):return 'opening whitespace'
    w=re.match(r'[\s#>*_]*',d)[0]
    if source.startswith(direct,i+len(w)*2):return 'leading markup'
    if r['kind']=='equation':
        w=re.match(r'[\s$]*',d)[0]
        if source.startswith(direct,i+len(w)*2):return 'display opening'
    j=source.find(direct,max(0,i-96),i+len(direct)+96)
    if j!=-1:return 'nearby'
    if source.find(direct)!=-1:return 'section'
    return 'nonliteral'
papers={p['id']:p for p in sequence('papers')}
sources={};links={};targets=defaultdict(set);touch=defaultdict(set);content={};pins={}
for r in sequence('corpus'):index((r['paper'],r['id']),r,sources)
for label in manifest['counts']:
    if label in skip:continue
    for r in sequence(label):
        k=r['id'];index(k,r,content)
        pins[k]=(r['url'],r.get('version'),H(r['text'].encode()))
# Active proposals are distributed separately and overlaid in the browser.
# The source/readout subset contains records as well as proposed readings.
for e in itertools.chain(sequence('connections'),sequence('discoveries')):
    k=e['id'];index(k,e,links)
    nodes=e['sources']+[e['target']]
    check(len(set(nodes))==len(nodes),'distinct endpoints',k)
    check(bool(e['reason'].strip()),'edge reasons',k)
    check(set(nodes).issubset({t['id'] for t in e['evidence']}),'edge witnesses',k)
    for t in e['evidence']:
        check(pins.get(t['id'])==(t['url'],t.get('version'),t['digest']),'evidence pin',[k,t['id']])
    for rid in nodes:
        assert rid in content,rid
        targets[rid].add(k)
        touch[rid.split(':',1)[0]].add(k)
for r in sequence('results'):check(sign(r)==content[r['id']],'result cross-listing',r['id'])
for label in ['discoveries','translations','source-readout']:
    for row in sequence(label):
        lookup=content if 'kind' in row else links
        check(sign(row)==lookup.get(row['id']),label+' cross-listing',row['id'])
aliases={r['previous']:r for r in sequence('migrations')}
old={p['id']:p for p in beforeList('papers')}
assert old.keys()<=papers.keys()
oldrows=Counter()
for paper,p in papers.items():
    w=part(p['index'])
    check(all(w.get(k)==v for k,v in p.items()),'catalogue',paper)
    moves={k:v['current']for k,v in aliases.items()if k.startswith(paper+':')}
    check(w.get('aliases',{})==moves,'work alias index',paper)
    for k,to in moves.items():
        check(k not in content and to in content and pins[to][0]==aliases[k]['url'],'alias resolves',k)
    if paper in old:
        prev=json.loads(before.read('public'+old[paper]['index']))
        for row in prev['records']:
            k=row['id'];oldrows['exact' if k in content else 'alias' if k in moves else 'missing']+=1
            check(k in content or k in moves,'previous record',k)
    corpus={}
    for partInfo in w['textParts']:
        group=part(partInfo['path'])
        check([r['id']for r in group]==partInfo['sections'],'text ordering',partInfo['path'])
        for row in group:
            code=row['id']
            assert code not in corpus
            check(sign(row)==sources[(paper,code)],'text shard',[paper,code])
            corpus[code]=row['text'].encode('utf-16-le')
    check(len(corpus)==p['chapterCount'] and list(corpus)==[c['id'] for c in w['chapters']],'complete chapter sequence',paper)
    byid={}
    for i,url in enumerate(w['parts']):
        for row in part(url):
            rid=row['id']
            assert rid not in byid
            check(row['paper']==paper and sign(row)==content[rid],'record shard',rid)
            byid[rid]=(i,row)
    relationIndex=defaultdict(set);allLinks=set()
    for i,url in enumerate(w['relations']):
        for edge in part(url):
            k=edge['id']
            check(k not in allLinks and sign(edge)==links[k],'edge shard',[paper,k])
            allLinks.add(k)
            for rid in edge['sources']+[edge['target']]:
                if rid in byid:relationIndex[rid].add(i)
    check(allLinks==touch[paper]and len(allLinks)==p['linkCount'],'work graph',[paper,len(allLinks),len(touch[paper]),p['linkCount']])
    check(len(byid)==len(w['records'])==p['recordCount'],'complete work records',paper)
    parents=dict(byid)
    byOffset=Counter();kinds=Counter()
    for selector in w['records']:
        rid=selector['id'];i,row=byid.pop(rid)
        check(selector['part']==i and all(row.get(k)==v for k,v in selector.items()if k not in ['part','relations']),'browser label',rid)
        check(set(selector.get('relations',[]))==relationIndex[rid],'browser graph',rid)
        check(bool(targets[rid]),'connected',rid)
        origin=row.get('origin')or'';kind=row['kind'];kinds[kind]+=1
        if kind in ('publication','collection'):continue
        code=row['section']
        result=offsetClass(row,corpus[code])
        if origin in ('clause-excerpt','clause-extraction','editorial-analysis'):
            parent=parents[row['parent']][1] if row.get('parent') in parents else None
            if parent and (parent['section'],parent['offset'],parent['url'])==(code,row['offset'],row['url']):
                if origin=='editorial-analysis':result='editorial with parent'
                elif row['text'] in parent['text']:result='clause in linked parent'
            # Wrapped citations retain a precise in-paragraph position and
            # sometimes a narrower anchor than the surrounding proposition.
            elif (origin=='clause-excerpt' and row.get('scope')=='citation-context'
                  and parent and parent['section']==code and row['text'] in parent['text']
                  and parent['offset']<=row['offset']<parent['offset']+len(parent['text'].encode('utf-16-le'))//2):
                result='clause at citation inside parent'
        byOffset[result]+=1
        if result not in ['literal','opening whitespace','leading markup','display opening','editorial with parent',
                          'clause in linked parent','clause at citation inside parent']:
            offsets.append([rid,result,origin,row.get('scope'),row.get('offset'),row['url']])
    assert not byid
    summary[paper]=dict(records=p['recordCount'],sections=len(corpus),edges=len(allLinks),kinds=kinds,offsets=byOffset)
assert len(content)==sum(r['records']for r in summary.values())
assert len(sources)==sum(r['sections']for r in summary.values())
report=dict(revision=manifest['revision'],published=dict(works=len(papers),sections=len(sources),records=len(content),
    connections=manifest['counts']['connections'],proposals=manifest['counts']['discoveries'],combined=len(links)),previous=oldrows,
    independentChecks=metrics,issues=len(review),categories=Counter(k for k,_ in review),particulars=review[:8],works=summary)
def write(p,obj):p.write_text(json.dumps(obj,ensure_ascii=False,indent=1)+'\n',encoding='utf8')
write(scratch/'client-review.json',review)
write(scratch/'client-offsets.json',offsets)
write(audit/'export-consumer.json',report)
print(report['published'],oldrows,metrics,len(offsets),'nondirect offsets')
print('Errors',len(review),report['categories'],review[:2])
assert not review and not offsets
