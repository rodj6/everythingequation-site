"""Compare page-level decimal multisets of the supplied print and the native HTML.
Use after printed.py and rendered.py. This is deliberately insensitive to the
different order of painted scripts and their MathML children. The placement and
order comparisons cover symbol order separately.
"""
from sequence import *
from pathlib import Path
kBridge,kHeat,kBook,kSound,kSign=PAPERS.keys()
figs={2:(162,253,450,374),5:(147,334,465,422),11:(176,70,436,167),19:(91,70,521,203)}
catalog={s['id']:s for s in read(ED/'catalog.json')}
def count(s):
    return Counter(c for c in s if '0'<=c<='9')
def show(C):
    return ''.join(sorted(C.elements()))
def compare_digits(k):
    phys=read(WORK/(k+'.printed.json.gz'))
    rows=read(WORK/(k+'.web.json.gz'))
    W=defaultdict(Counter)
    for u in rows:
        for n,s in u['text'].items():
            W[int(n)]+=count(norm(s))
    pages=[];gaps={};N=M=F=0;different=[]
    pictures=defaultdict(list)
    if k==kSign:
        for n,box in figs.items():pictures[n].append(('figure',box))
    else:
        for name,p in read(AUD/k/'figures.json').items():
            pictures[p['page']].append((name,p['region']))
    for p in phys['pages']:
        n=p['number']
        g=p['glyphs']
        digits=Counter()
        ink=Counter()
        for c,i in content(g,k,n):
            if '0'<=c<='9':
                digits[c]+=1
                if n in pictures:
                    font,size,x0,y0,x1,y1,s=g[i]
                    x,y=(x0+x1)/2,(y0+y1)/2
                    if any(l-1<=x<=r+1 and t-1<=y<=b+1 for _,(l,t,r,b) in pictures[n]):
                        ink[c]+=1
        native=W[n]
        if digits!=native:different.append(n)
        N+=sum(digits.values());M+=sum(native.values());F+=sum(ink.values())
        delta=digits.copy()
        delta.subtract(native)
        delta.subtract(ink)
        if +delta or -delta:gaps[n]=delta
        pages.append(dict(sheet=n,printed=sum(digits.values()),textAndMathML=sum(native.values()),
                          inFigures=show(ink),sourceOnly=show(+delta),webOnly=show(-delta)))
    print(k,'raw',len(different),'remaining',len(gaps),'figures',F,flush=True)
    for n,d in gaps.items():print(n,show(+d),'/'+show(-d),flush=True)
    return dict(pdf=phys['pdf'],source=N,web=M,artwork=F,rawDifferent=different,pages=pages)

if __name__=='__main__':
    d={k:compare_digits(k) for k in PAPERS}
    put(WORK/'numeric-pending.json',d)
