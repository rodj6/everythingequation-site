"""Bind early vector captions to the printed source. --collect takes a
pre-edit inventory. --pages renders the detached-script cases for review.
Run from the site root. Images remain in the ignored tmp directory.
"""
import collections, re, sys, os, json, hashlib
from pathlib import Path
from lxml import etree
import pymupdf as fitz

assets=Path('public/publications/research-editions')
audit=Path('research-audit')
root=audit/'shadow-release'
temp=Path('tmp/shadow-browser/positions')
temp.mkdir(parents=True,exist_ok=True)
from baseline import WORK as work
def read(p):return json.loads(p.read_bytes())
def H(data):return hashlib.sha256(data).hexdigest()
def all_vectors():
    for row in sorted((json.loads(l) for l in Path('public/research-data/equations.jsonl').read_bytes().splitlines()),key=lambda r:r['id']):
        if row.get('vector'):yield row
def collect():
    v=list(all_vectors())
    assert len(v)==2013
    grouped=collections.defaultdict(list)
    for r in v:grouped[r['paper'],r['page']].append(r)
    store=[]
    for (name,no),records in grouped.items():
        doc=etree.parse(str(assets/name/'notation'/('p-%04d.svg'%no)))
        index={s.get('id'):s for s in doc.iter() if s.get('id')}
        for r in records:
            code=r['vector']['href'].split('#')[1]
            box=list(map(float,index[code].get('viewBox').split()))
            x,y,w,h=box
            store.append(dict(id=r['id'],work=name,page=no,chapter=r['section'],anchor=code,
                   raw=r['text'],rect=[x,y,x+w,y+h],shape=H(etree.tostring(index[code]))))
    (work/'vector-captions.json').write_text(json.dumps(store,ensure_ascii=False),encoding='utf8')
if '--collect' in sys.argv:collect()
inventory=read(work/'vector-captions.json')
queue=[r for r in inventory if r['raw'].startswith(('_','^'))]
print(len(inventory),len(queue),collections.Counter(r['work']for r in queue))
if '--pages' in sys.argv:
    papers={}
    for i,r in enumerate(queue,1):
        name=r['work']
        if name not in papers:papers[name]=fitz.open(assets/(name+'.pdf'))
        page=papers[name][r['page']-1]
        region=fitz.Rect(*r['rect'])+(-4,-3,4,3)
        pix=page.get_pixmap(matrix=fitz.Matrix(2.4,2.4),clip=region)
        pix.save(temp/('%03d.png'%i))
    (temp/'detached.json').write_text(json.dumps(queue,ensure_ascii=False,indent=1),encoding='utf8')
if '--export' in sys.argv:
    manual=(root/'detached-notation.txt').read_text('utf8').splitlines()
    assert len(manual)==len(queue)==67
    out={}
    for i,(r,tex)in enumerate(zip(queue,manual),1):
        name=r['work']
        if name not in out:out[name]={'sourceSha256':H((assets/(name+'.pdf')).read_bytes()),'readings':{}}
        item=dict(chapter=r['chapter'],page=r['page'],region=[round(x,4)for x in r['rect']],positional=r['raw'],tex=tex)
        if i in [51,58]:
            assert r['anchor'] in ['p-0075-b-11','p-0135-b-02']
            item['join']='p-0075-b-12-l-1-m-2' if i==51 else 'p-0135-b-03-l-1-m-2'
        out[name]['readings'][r['anchor']]=item
    reviews=json.loads((root/'overlap-readings.json').read_bytes())
    refs={r['id']:r for r in inventory}
    for record,item in reviews.items():
        r=refs[record]
        if item['action']=='detached' and item.get('clip'):
            out[r['work']]['readings'][r['anchor']]['clip']=item['clip']
        if item['action'] in ['detached','existing','alias','confirmed']:continue
        if item.get('main'):
            item['peer']=r['anchor']
            r=refs[r['work']+':equation:'+item['main']]
        entry=dict(chapter=r['chapter'],page=r['page'],region=[round(x,4)for x in r['rect']],positional=r['raw'],tex=item['tex'])
        for k in ['join','bring','peer','ending','extra','between','clip','following','inlineCorrections','joinedPeers']:
            if k in item:entry[k]=item[k]
        if item.get('nextPart'):
            anchor,number,tex=item['nextPart']
            q=refs[r['work']+':equation:'+anchor]
            assert q['chapter']==r['chapter'] and q['page']==r['page']+1
            assert anchor not in out[r['work']]['readings'] and tex.endswith('\\tag{'+number+'}')
            entry.update(part=1,label=number,mate=anchor)
            out[r['work']]['readings'][anchor]=dict(chapter=q['chapter'],page=q['page'],
                region=[round(x,4)for x in q['rect']],positional=q['raw'],tex=tex,
                part=2,label=number,mate=r['anchor'])
        assert r['anchor']not in out[r['work']]['readings']
        out[r['work']]['readings'][r['anchor']]=entry
    for v in out.values():v['readings']=dict(sorted(v['readings'].items()))
    (root/'position-readings.json').write_text(json.dumps(out,ensure_ascii=False,indent=2)+'\n',encoding='utf8')
