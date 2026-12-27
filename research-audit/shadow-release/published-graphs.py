"""Compare the two public graphs using the prior local tree and the production response.
Run after research generation, the build and the server startup on port 3218.
The site graph organizes reading. The records and relationships graph locates mathematics.
"""
from printed import *
from crawl import pull,BUILD,CANON
from zipfile import ZipFile
from concurrent.futures import ThreadPoolExecutor
from urllib.parse import urlsplit
prior=ZipFile(WORK/'before.zip')
root='public/research-data/'
def request(path):
    status,headers,raw=pull(path)
    assert status==200 and raw,(path,status)
    return raw
def previous(file):
    return json.loads(prior.read(root+file))
def fresh(file):
    raw=Path(root+file).read_bytes()
    assert raw==request('/research-data/'+file),file
    return json.loads(raw)
def indexes(g):
    nodes={n['id']:n for n in g['nodes']}
    edges={(e['from'],e['to'],e['relation'])for e in g['edges']}
    assert len(nodes)==len(g['nodes'])and len(edges)==len(g['edges'])
    incident={a for x,y,_ in edges for a in [x,y]}
    assert incident<=nodes.keys() and all(x!=y for x,y,_ in edges)
    return nodes,edges,sorted(nodes.keys()-incident)
def edition(p):
    return dict(sections=p['chapterCount'],records=p['recordCount'],linkOccurrences=p['linkCount'],
        discoveryMemberships=p['candidates'],byKind=Counter(r['kind']for r in p['records']))
def download(file):
    raw=request('/research-data/'+file)
    assert H(raw)==manifest['files'][file]['sha256'] and len(raw)==manifest['files'][file]['bytes'],file
    return len(raw)
def summary(n,e,o):return dict(nodes=len(n),edges=len(e),isolated=len(o),relations=Counter(t for x,y,t in e))
g0=json.loads(prior.read('.next/server/app/graph.json.body'))
served=request('/graph.json')
assert served==Path('.next/server/app/graph.json.body').read_bytes()
g=json.loads(served)
m0=previous('manifest.json')
manifest=fresh('manifest.json')
a,b,c=indexes(g0)
n,e,o=indexes(g)
assert not o and a.keys()<=n.keys() and b<=e
assert all(before.get('url')==n[k].get('url')for k,before in a.items())
assert ('shadow-theory','paper:sounding-the-source','foundational-study-of-internal-observation')in e
new=b.symmetric_difference(e)
detail={}
for paper in PAPERS:
    idx='work/'+paper+'.json'
    p=fresh(idx)
    chapters=p['chapters']
    sequential=[]
    assert ('article:'+paper,'paper:'+paper,'publication-record')in e
    for u in chapters:
        rid='edition:'+paper+':'+u['id']
        assert n[rid]['url']==CANON+u['url'],rid
        assert ('paper:'+paper,rid,'contains-reading-chapter')in e
        if sequential:assert (sequential[-1],rid,'reading-order')in e,rid
        sequential.append(rid)
    assert set(sequential)=={key for key in n if key.startswith('edition:'+paper+':')}
    detail[paper]=dict(before=edition(previous(idx)) if root+idx in prior.namelist()else None,
        after=edition(p),publicationRecord=True,readingOrder=len(sequential)-1)
    print(paper,len(chapters),p['recordCount'],p['linkCount'],flush=True)
observed={}
for key in c:
    links=[dict(source=s,target=t,relation=r)for s,t,r in sorted(new)if key in [s,t]]
    assert links
    observed[key]=links
print('Checking',len(manifest['files']),'manifest files by HTTP GET',flush=True)
with ThreadPoolExecutor(max_workers=3)as pool:
    total=sum(pool.map(download,manifest['files']))
report=dict(build=BUILD,revision=manifest['revision'],previousRevision=m0['revision'],
    siteGraph=dict(before=summary(a,b,c),after=summary(n,e,o),removedNodes=0,removedEdges=0,changedDestinations=0,
        responseSHA256=H(served),addedNodes=sorted(n.keys()-a.keys()),addedRelations=Counter(t for x,y,t in new),
        shadow=[r for r in g['edges']if r['from']=='shadow-theory'],newIncidence=observed),
    maths=dict(before=m0['counts'],after=manifest['counts'],papers=detail,
        scope='A connection can occur in several work indexes. The manifest gives unique totals. Article-to-paper and reading-order links indicate navigation only.'),
    delivered=dict(filesBuilt=len(manifest['files']),filesGET=len(manifest['files']),verifiedBytes=total))
put(OUT/'published-graphs.json',report)
print(len(a),len(n),len(b),len(e),len(c),len(o),total)
