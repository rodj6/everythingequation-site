"""Order-sensitive second reading of every physical sheet. Compare all
letters, maths operators and digits, including isolated letters and short words.
A diff is a lead for inspection. PDF paint order and mathematical reading order
legitimately differ. Compare proof panels, tables, figures and front matter in
their own ledgers too. No dependency on the transcription algorithm.
"""
from printed import *
from functools import lru_cache
from collections import defaultdict,Counter
from itertools import groupby
@lru_cache(maxsize=None)
def symbol(c):
    t=unicodedata.normalize('NFKC',c)
    t=t.translate(str.maketrans({'ı':'i','ȷ':'j','ϵ':'ε','ϕ':'φ','−':'-','⩽':'≤','⩾':'≥','∣':'|','‐':'-','–':'-','∅':'ø'}))
    return ''.join(x for x in t if x.isalnum() or unicodedata.category(x)=='Sm' or x in '+-')
def norm(t):return ''.join(map(symbol,t))
def align(x,y):
    # Every set bit in row i adds one match to the prefix LCS at that
    # column. Trace back through the saved difference masks.
    B=defaultdict(int)
    for j,c in enumerate(y):B[c]|=1<<j
    t=0; rows=[0]
    for c in x:
        bits=t|B[c]
        t=bits&~(bits-((t<<1)|1))
        rows.append(t)
    hits=t.bit_count()
    i=len(x);j=len(y)
    pairs=[]
    while i and j:
        if x[i-1]==y[j-1]:
            pairs.append((i-1,j-1));i-=1;j-=1
        elif rows[i]&(1<<(j-1)):i-=1
        else:j-=1
    assert len(pairs)==hits
    return pairs[::-1]
def seq(a,b):
    rows=align(a,b)
    si=sj=0
    for i,j in rows+[(len(a),len(b))]:
        if si!=i or sj!=j:yield (si,i,sj,j)
        si=i+1;sj=j+1
def content(glyphs,id,n):
    limit={'reflective-mathematics':727,'two-geometries':733,'sounding-the-source':737}.get(id,779)
    for index,span in enumerate(glyphs):
        font,size,x,y,x1,y1,raw=span
        if y<58 and n>1 or y>=limit:continue
        for s in norm(raw):yield s,index
def compare(id):
    pub=read(WORK/(id+'.printed.json.gz'))
    web=read(WORK/(id+'.web.json.gz'))
    d=defaultdict(str);written=Counter()
    for unit in web:
        for n,v in unit['text'].items():d[int(n)]+=v
    pages=pub['pages'];cases=[]; counts=Counter()
    for n,p in enumerate(pages,1):
        glyphs=p['glyphs']
        trace=list(content(glyphs,id,n))
        x=''.join(c for c,i in trace)
        y=norm(d[n])
        edits=list(seq(x,y))
        stable=len(x)-sum(b-a for a,b,c,z in edits)
        assert len(y)-sum(z-c for a,b,c,z in edits)==stable
        row=dict(page=n,source=len(x),web=len(y),aligned=stable)
        issue=[]
        for a,b,c,z in edits:
            if a==b:continue
            run=trace[a][1];end=trace[b-1][1]
            p0=glyphs[run]
            issue.append([a,x[a:b],c,y[c:z],run,end,round(p0[2]),round(p0[3]),p0[0]])
            counts[x[a:b]]+=1
        row.update(delta=issue)
        written.update({'source':len(x),'web':len(y),'aligned':stable,'regions':len(issue)})
        cases.append(row)
    print(id,written,counts.most_common(15),flush=True)
    result={'paper':id,'pdfSHA256':pub['pdf'],'counts':written,'sheets':cases}
    (WORK/(id+'.positions.json')).write_text(json.dumps(result,ensure_ascii=False),encoding='utf8')
if __name__=='__main__':
    for k in sys.argv[1:] or PAPERS: compare(k)
