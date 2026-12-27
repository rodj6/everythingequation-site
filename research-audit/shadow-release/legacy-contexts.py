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

source={}
for s in jsonl('corpus'):
 if pubs[s['paper']]['status']=='current':
  source[(s['paper'],s['id'])]=s
missing=[]
ignored={'section','publication','collection','technique','hypothesis','conclusion','limitation','equation'}
def trim(x):return ' '.join(x.split())
for i,p in pubs.items():
 if p['status']!='current':continue
 meta=load(Path('public'+p['index']))
 rows=[v for url in meta['parts']for v in load(Path('public'+url))]
 for j,r in enumerate(rows):
  if r['kind']!='proof' or r.get('proofTarget'):continue
  sid=r['section'];s=source[(i,sid)]
  text=s['text'].encode('utf-16-le');at=r['offset']
  prev=[v for v in rows[:j] if v['section']==sid and v.get('offset',0)<at and v['kind'] not in ignored and v.get('origin')!='passage-match']
  item=dict(idx=len(missing)+1,record=r,before=text[max(0,at-1800)*2:at*2].decode('utf-16-le','replace'),previous=[[v['id'],v['title'][:128]] for v in prev[-4:]],url=s['url'],p=p['id'])
  missing.append(item)
for x in missing:
 r=x['record']
 print(x['idx'],x['p'],r['section'][:18], (x['previous'][-1][0].split(':',1)[1][:30]if x['previous'] else '-'), trim(x['before'])[-68:],'→',trim(r['text'])[:51])
print(len(missing),'initial records')
(W/'legacy-contexts.json').write_text(json.dumps(missing,ensure_ascii=False,indent=1),encoding='utf8')
