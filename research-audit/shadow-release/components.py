import os,re,sys,zlib,gzip,json,hashlib,collections
from pathlib import Path
from baseline import WORK as W
P=Path('../New Papers')
PUB=Path('public/publications/research-editions')
A=Path('research-audit/shadow-release')
E=Path('content/research-editions')
D=Path('research-audit')
names=['arithmetic-spectral-bridge','heat-ratio-law','reflective-mathematics','sounding-the-source','two-geometries']
def data(id):
 file=list(P.glob(('Arithmetic*','Recovering*','Reflective*','Sounding*','Two*')[names.index(id)]))[0]
 return fitz.open(file)
def load(p):return json.loads(gzip.decompress(p.read_bytes()) if p.suffix=='.gz' else p.read_bytes())
root=Path('public/research-data')
def jsonl(name):
 with (root/(name+'.jsonl')).open('rb') as f:
  for line in f:
   if line.strip():yield json.loads(line)
pubs={v['id']:v for v in jsonl('papers')}
mf=load(root/'manifest.json')
omit=['papers','corpus','structures','results','connections','discoveries','translations','source-readout','migrations']
def allRows():
 for k in mf['counts']:
  if k not in omit:yield from jsonl(k)

import itertools
out={}
kinds=collections.Counter()
types=collections.Counter()
deg=collections.Counter()
math=collections.Counter()
group={}
links={}
histories=collections.Counter()
def find(x):
 a=group.setdefault(x,x)
 while a!=group[a]:
  a=group[a]
 group[x]=a
 return a
for e in jsonl("connections"):
 ids=[*e['sources'],e['target']]
 first=find(ids[0])
 key=(e['type'],tuple(sorted(e['sources'])),e['target'])
 links.setdefault(key,[]).append(e['id'])
 types[e['type']]+=1
 for k in ids:
  deg[k]+=1
  if e['status']!='provenance': math[k]+=1
  group[find(k)]=first
rows={}
for r in allRows():
 k=r['id'];pub=pubs[r['paper']];stage=pub['status']
 rows[k]=(r['paper'],r['kind'],r['section'],stage,r.get('origin'),r['url'])
 kinds[r['kind']]+=1
rooting=collections.Counter(find(k) for k in rows)
byPaper={}
for id,p in pubs.items():
 keys=[k for k in rows if rows[k][0]==id]
 isolated=[k for k in keys if deg[k]==0]
 count=lambda k:dict(collections.Counter(k))
 byPaper[id]={'status':p['status'],'extraction':p['extraction'],'rows':len(keys),'isolated':len(isolated),
              'noEdgeByKind':count(rows[k][1] for k in isolated),'components':len(set(find(k) for k in keys)),
              'withSubstantiveLink':sum(math[k]>0 for k in keys),
              'examples':isolated[:6]}
for stage in set(p['status'] for p in pubs.values()):
 keys=[k for k in rows if rows[k][3]==stage]
 iso=[k for k in keys if not deg[k]]
 x=out[stage]={'records':len(keys),'isolated':len(iso),'byKind':count(rows[k][1] for k in iso),'components':len(set(find(k) for k in keys)),'worksWithIsolates':len(set(rows[k][0]for k in iso))}
 print(stage,x)
dups=[v for v in links.values() if len(v)>1]
print('duplicates',len(dups),dups[:2])
print('by type',dict(types))
print('largest components',rooting.most_common(3))
out.update({'revision':mf['revision'],'byType':dict(types),'duplicateEdges':dups,'byPaper':byPaper})
(A/'components.json').write_text(json.dumps(out,ensure_ascii=False,indent=1)+'\n', encoding='utf8')
for id in names:
 print(id,byPaper[id]['isolated'],byPaper[id]['components'],byPaper[id]['withSubstantiveLink'])
