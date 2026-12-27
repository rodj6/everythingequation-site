"""List the simple indices that did not receive a count-for-count match.
Keep ambiguous readings distinct from confirmations in script-heights.json.
"""
from sequence import *
from runpy import run_path
d=run_path(str(OUT/'script-heights.py'))
records=read(OUT/'script-heights.json')
def remaining(k):
    web=read(WORK/(k+'.web.json.gz'))
    doc=fitz.open(source(k))
    old=WORK/(k+'.script-heights.json')
    assert H(old.read_bytes())==records['papers'][k]['localMeasurementSHA']
    seen=Counter()
    for n,key,targets,glyphs,kind in read(old)['measurements']:
        for target in targets:seen[(n,tuple(key),*target)]+=1
    stats,items=d['mathml'](k,web)
    out=[];summary=Counter()
    for n,pairs in items.items():
        physical=None
        for key,group in pairs.items():
            for slug,index,direction,box in group:
                test=(n,key,slug,index,direction)
                if seen[test]:
                    seen[test]-=1
                    continue
                if physical is None:physical=d['physical'](doc[n-1],k,n)
                rows=physical[key]
                choices=Counter(g[-1]for g in rows)
                inside=Counter(g[-1]for g in rows if box and d['inside'](box,g))
                if inside[direction]:kind='formula candidates'
                elif choices[direction]:kind='sheet candidates'
                elif rows:kind='different direction only'
                else:kind='no unambiguous pair'
                out.append([n,slug,index+1,*key,direction,kind,inside,choices])
                summary[kind]+=1
    s=records['papers'][k]['stats']
    assert not +seen and len(out)==s['single']-s['page']-s.get('box',0)
    print(k,len(out),dict(summary),flush=True)
    return dict(summary=summary,locations=out)
if __name__=='__main__':
    cases={}
    for k in PAPERS:
        cases[k]=remaining(k)
        put(WORK/(k+'.remaining-scripts.json'),cases[k])
    put(OUT/'script-remainders.json',dict(
        scope='Locations of all simple pairs without a count-for-count match. Search positions count native math elements in chapter order starting at one. Candidate locations may be incidental. Never count these as verified height comparisons.',
        columns=['sheet','unit','expression','base','index','position','kind','formulaCandidates','sheetCandidates'],
        papers=cases))
