"""Record and passage identity comparison with the pre-audit public export."""
from printed import *
from zipfile import ZipFile
from difflib import SequenceMatcher
def graph(id,z):
    root='public/research-data/'
    index=json.loads(z.read(root+'work/'+id+'.json'))
    return {r['id']:r for p in index['parts']for r in json.loads(z.read('public'+p))}
def check(id,z):
    previous=graph(id,z)
    current={r['id']:r for r in read(WORK/(id+'.graph.local.json'))['records']}
    lost=[];moved=[];renamed=[];indexes=defaultdict(list)
    for v in current.values():indexes[v['section']].append(v)
    for key,r in previous.items():
        if key in current:
            v=current[key]
            if v['url']!=r['url']:moved.append([key,r['url'],v['url'],r['text']==v['text']])
            if r['text']!=v['text']:
                renamed.append([key,r['kind'],r['section'],v['section'],r['text'][:120],v['text'][:120]])
            continue
        def score(v):
            return (3 if v['url']==r['url'] else 0)+(2 if v['kind']==r['kind'] else 0)+SequenceMatcher(None,r['text'][:480],v['text'][:480]).ratio()
        options=sorted(indexes[r['section']],key=score,reverse=True)[:3]
        lost.append(dict(old=key,url=r['url'],before=r['text'][:200],choices=[(v['id'],v['url'],v['text'][:100])for v in options]))
    print(id,'before',len(previous),'new',len(current),'retired',len(lost),'moved',len(moved),'text changed',len(renamed))
    for item in lost:print(item['old'].split(':',1)[1],item['url'].split('/')[-1],'=>',item['choices'][0][0].split(':',1)[1])
    put(OUT/(id+'.identities.json'),dict(before=len(previous),current=len(current),lost=lost,moved=moved,amended=renamed))
if __name__=='__main__':
    with ZipFile(WORK/'before.zip') as z:
        for id in PAPERS:
            if id!='sounding-the-source':check(id,z)
