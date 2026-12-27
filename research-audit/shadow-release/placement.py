"""Audit relative print positions independently of the formula type check.
Uses the original cached PDF text operators in the isolated replay. A reader
display surrounded by body text, or a backwards jump within the same page,
needs an explicit check. Includes leaf expressions in tables and headings.
"""
from printed import *
from collections import defaultdict, Counter
import pickle
import re
def keyed(tree):
    if isinstance(tree,list):
        for a in tree:yield from keyed(a)
    elif isinstance(tree,dict):
        if 'sourceKeys' in tree:yield from tree['sourceKeys']
        elif 'k' in tree and 'm' in tree:yield from tree['k'].split('+')
        elif tree.get('type')=='eq':yield from tree['keys']
        else:
            for child in tree.values():
                if isinstance(child,(dict,list)):yield from keyed(child)
def inspect(id,abbr):
    fresh=WORK/'fresh/tmp/pdfmath-cache'
    raw=read(fresh/'build'/(id+'.ledger.json'))
    allkeys=raw['formulas']
    input=read(AUD/id/'edition.json.gz')
    blocks=defaultdict(list)
    for item in allkeys:blocks[item['page']].append(item)
    bykey={v['key']:v for v in allkeys}
    side=[];backwards=[];without=[];unusual=[];seen=Counter()
    for u in input['units']:
        last=None
        for k in keyed(u):
            if k not in bykey:
                without.append(k)
                continue
            seen[k]+=1
            cur=bykey[k]
            x0,y0,x1,y1=cur['box']
            y=int(k.split(',')[1])
            if last and last['page']==cur['page']:
                xlo,ylo,xhi,yhi=last['box']
                old=int(last['key'].split(',')[1])
                # Keys sometimes give the top of a radical/superscript.
                # Compare the whole boxes before reporting a jump.
                if y1<ylo-1 or (x1<xlo-1 and y<old-3):
                    backwards.append([u['slug'],last['key'],k,last['tex'][:60],cur['tex'][:60]])
            last=cur
    for k,v in bykey.items():
        t=v['tex']
        if re.search(r'^\s*(?:\{\}[\^_]|[\^_])|\{\}\^\{\\(?:sum|prod|int|bigcup|bigcap|lim)|\\(?:sum|int|prod)\}\^\{\\(?:sum|int|prod)',t):
            unusual.append([k,t[:120]])
    for path in sorted((fresh/'pages'/abbr).glob('[0-9]*.pkl')):
        pages=pickle.loads(path.read_bytes())
        for page,(glyphs,*_) in pages.items():
            displays=[f for f in blocks[page] if f['style']>0]
            if not displays:continue
            for f in displays:
                key=f['key']
                x0,y0,x1,y1=f['box']
                baseline=int(key.split(',')[1])
                other=[g for g in glyphs if g[0]=='g' and g[3]>=8 and
                       (g[5]<=x0-1.5 or g[4]>=x1+1.5) and abs(g[6]-baseline)<3.1]
                left=[g for g in other if g[5]<x0]
                right=[g for g in other if g[4]>x1]
                tell=lambda a:''.join(g[2] if len(g[2])<4 else '?' for g in a)
                if len(left)>=3 or (len(right)>=4 and not re.fullmatch(r'(?:\([A-Z\d.]+\))+',tell(right))):
                    side.append([key,tell(left)[-32:],f['tex'][:50],tell(right)[:32]])
    missing=list(bykey.keys()-seen.keys())
    duplicates=[(k,n) for k,n in Counter(f['key'] for f in allkeys).items() if n>1]
    log=dict(measured=len(allkeys),seen=len(seen),displayNeighbors=side,orderChecks=backwards,
             nonstandard=unusual,otherKeys=without,unlocated=sorted(missing),repeated=[(k,n) for k,n in seen.items() if n>1],reusedSourceKeys=duplicates)
    put(OUT/(id+'.placement.json'),log)
    print(id,{k:len(v) if isinstance(v,list) else v for k,v in log.items()},flush=True)
if __name__=='__main__':
    for id,abbr in zip(list(PAPERS)[:4],['bridge','groups','reflective','sounding']):inspect(id,abbr)
