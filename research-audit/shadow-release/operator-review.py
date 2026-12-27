"""Follow the actual PDF font program for composite operators whose printed
codes differ from MathML. No source formula or manuscript lookup is used to
supply the missing bar, arrowhead or slash.
"""
from printed import *
from collections import Counter
test=[('→','↦'),('⇒','⟺'),('∈','∉'),('=','≠'),('-→','⟼'),('=⇒','⟹'),('←→','⟷'),('-→','⟶'),('∼=','≅')]

from fontTools.t1Lib import T1Font
def contexts(k):
    doc=fitz.open(source(k))
    entries=read(OUT/(k+'.order.json'))
    fonts={}
    def names(index):
        if index not in fonts:
            name,kind,fmt,prog=doc.extract_font(index)
            assert fmt=='Type1',(kind,fmt,name)
            font=T1Font.__new__(T1Font)
            font.data=prog
            font.encoding='ascii'
            fonts[index]=list(font['CharStrings'])
        return fonts[index]
    for p in entries['sheets']:
        found=[a for a in p['regions']if (a[4],a[5])in test]
        if not found:continue
        n=p['page'];pg=doc[n-1]
        spans=[s for s in pg.get_texttrace()if any(not chr(c[0]).isspace()for c in s['chars'])]
        for a,b,x,y,w,t,reason,key in found:
            sel=spans[max(a-1,0):b+1]
            def readglyph(s):
                matching=[f[0]for f in pg.get_fonts()if s['font']in f[3]]
                if len(matching)!=1:return ['*'+s['font']]
                glyphs=names(matching[0])
                return [glyphs[c[1]] for c in s['chars']]
            raw=''.join(chr(c[0])for s in sel for c in s['chars'])
            yield n,a,b,w,t,raw,[str(g)for span in sel for g in readglyph(span)],x,y

def inspect(k):
    counts=Counter()
    data=[];unknown=[]
    for n,a,b,w,t,r,g,x,y in contexts(k):
        if t=='↦':check='mapsto' in g and '→' in r
        elif t=='⟼':check='mapsto' in g and '−→' in r
        elif t=='⟶':check='mapsto' not in g and '−→' in r
        elif t=='⟺':check='⇐⇒' in r
        elif t=='⟹':check='=⇒' in r and '⇐'not in r
        elif t=='⟷':check='←→' in r
        elif t=='∉':check='slash' in g and '∈' in r
        elif t=='≠':check='negationslash' in g and '=' in r
        elif t=='≅':check='∼=' in r
        else:raise AssertionError((w,t))
        if not check:unknown.append([n,a,b,w,t,r[-28:],g[-9:]])
        names=[m for m in g if m.startswith('arrow') or m in ['mapsto','negationslash','minus','slash','element','equal','similar']]
        data.append([n,a,b,x,y,w,t,names])
        counts[t]+=1
    print(k,dict(counts),len(unknown),str(unknown[:2])[:300],flush=True)
    return dict(counts=counts,unresolved=unknown,locations=data)
if __name__=='__main__':
    reports={k:inspect(k)for k in PAPERS}
    result=dict(scope='Operator differences identified by the order ledger. Individual symbols in a multi-symbol gap do not enter this subset. A printed bar checked against the Type 1 font distinguishes a map to an image from a plain arrow. Literal arrowheads and slash overlays are checked against text traces.',
                columns=['sheet','firstSpan','lastSpan','x','y','normalizedPrintGap','MathMLGap','nearbyOperatorGlyphs'],papers=reports)
    put(WORK/'operator-pending.json',result)
    assert all(not v['unresolved'] for v in reports.values())
    put(OUT/'operator-review.json',result)
