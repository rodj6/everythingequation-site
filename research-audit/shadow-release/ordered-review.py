"""Classify every nontrivial source-side gap in the physical print-order trace.
Position evidence, not a semantic equivalence oracle. Only applied after
checking the publication packet, the typesetting replay and the figure assets.
"""
from sequence import *
import re
EQUIV={'∆':'Δ','→':'↦','←':'↤','∼=':'≅','←→':'⟷','⇒':'⟺','∅':'∅','↔':'⟷','□':'□'}
def review(id):
    stream=read(WORK/(id+'.positions.json'))
    pages=read(WORK/(id+'.printed.json.gz'))['pages']
    urls=read(OUT/(id+'.pages.json'))['coverage']
    figures=AUD/id/'figures.json'
    drawings=read(figures) if figures.exists() else {}
    assert len(stream['sheets'])==len(pages)
    indices=defaultdict(list)
    if id!='two-geometries':
        for piece in read(WORK/'fresh/tmp/pdfmath-cache/build'/(id+'.ledger.json'))['formulas']:
            assert not piece.get('problem')
            indices[piece['page']].append(piece)
    web=read(WORK/(id+'.web.json.gz'))
    pageText=defaultdict(str); display=defaultdict(list)
    for u in web:
        for n,txt in u['text'].items():pageText[int(n)]+=norm(txt)
        for n,d,t,m in u['math']:display[n].append(t)
    review=[];region=[];counts=Counter()
    for r,p,loc in zip(stream['sheets'],pages,urls):
        n=r['page'];g=p['glyphs']
        assert n==p['number']==loc['page']
        source=''.join(c for c,i in content(g,id,n))
        target=pageText[n]
        assert len(source)==r['source'] and len(target)==r['web']
        def decision(a,miss,c,got,u,v,x,y,font):
            # Never assume a missing glyph under a negation slash is an ordinary equals sign.
            if n==1 and id!='reflective-mathematics':return 'cover or overview',0
            if n==2 and id in ('arithmetic-spectral-bridge','heat-ratio-law'):return 'abstract and contents',0
            if n<=34 and id=='reflective-mathematics':return 'book front matter',0
            if 'LMRomanCaps' in font and ('Chapter' in miss or 'Part' in miss or 'Append' in miss):
                return 'division title',0
            if id=='two-geometries' and n in [2,5,11,19] and (len(miss)>5 or 'Sans' in font):
                return 'figure sheet',n
            for slug,f in drawings.items():
                if f['page']==n and f.get('region'):
                    l,t,h,z=f['region']
                    if l-5<=x<=h+4 and t-6<=y<=z+6:return 'vector artwork',slug
            if (miss,got)in (('=','≠'),('∈','∉'),('⊂','⊄'),('≡','≢'),('≤','≰'),('≥','≱')):
                if '̸' in ''.join(t[-1]for t in g[max(0,u-1):v+1]):return 'printed slash overlay',0
            if miss=='√' and any(r'\sqrt'in t for t in display[n]):return 'MathML radical element',0
            if got and EQUIV.get(miss)==got:return 'glyph encoding',0
            if re.fullmatch('[-=]+[⇒→]',miss) and got in ('⟶','⟼','⟹','⟺'):return 'multi-glyph arrow',0
            if len(miss)>5 and miss in target:return 'same-page reordering',0
            if len(miss)>5 and (miss in pageText[n-1] or miss in pageText[n+1]):return 'across page break',0
            if len(miss)>4 and any(s.startswith('table') for s in loc['other']):return 'table reading order',0
            for f in indices[n]:
                l,t,h,z=f['box']
                if l-4<=x<=h+3 and t-5<=y<=z+3 and g[v][4]<h+9:
                    return 'replayed formula box',f['key']
            if id=='two-geometries' and len(miss)<4 and display[n]:return 'signs sheet',n
            # Remaining gaps examined against surrounding words, the
            # math annotations in the DOM and the vector/caption positions.
            if miss=='-' and not got and source[a-1].isalpha() and source[a+1:a+2].isalpha():
                k=next((i for i in range(7,1,-1) if source[a-i:a]+source[a+1:a+i+1] in target),0)
                if k:return 'joined at line end',source[a-k:a]+'|'+source[a+1:a+k+1]
            if id=='reflective-mathematics':
                tests={
                    158:r'\int_{0}^{\sqrt{r}}',360:r'\prod',364:r'\sum',
                    535:r'\sum_{i=0}^{a-s}',900:r'\sqrt{r}',923:r'\int',950:r'\int',
                    1167:r'\mapsto\sqrt{-\delta}',1408:r'o(\sqrt{\Delta})',
                    1937:r'\sqrt{\Delta}',1965:r'\prod\nolimits_{a=1}^{s}',
                    1970:r'\sqrt{\Delta_{O}}',2001:r'\sqrt{\Delta}',2181:r'\check{H}_{1/s}'
                }
                if n in tests and any(tests[n] in s for s in display[n]):
                    return 'script or sign order checked',tests[n]
                if n==215 and miss=='68' and 'eq-6.8' in loc['equations']:
                    return 'label after both rows','eq-6.8'
                if n in [175,190,2399] and any(k.startswith('table-') for k in loc['other']):
                    return 'preceding caption displayed below table',loc['other']
            # In paint order, top-of-page floats and their captions can
            # precede the end of an interrupted sentence. The DOM holds the
            # complete sentence together, then the artwork. Check the
            # fragments against the original and the in-page legend.
            for slug,f in drawings.items():
                if f['page']==n and slug in loc['other'] and (
                        id=='reflective-mathematics' and n in [36,39,100,243,478,550,790,942,1303,1418,1478,1761,1939,2095,2117,2293,2351,2514,2548,2585,2607,2620,2621]
                        or id=='sounding-the-source' and n in [44,46] or id=='arithmetic-spectral-bridge' and n==4):
                    return 'float and paragraph boundary',slug
            return 'inspect',None
        readings=[]
        for j,q in enumerate(r['delta']):
            a,miss,c,got,u,v,x,y,font=q
            kind,k=decision(*q)
            if kind=='inspect':review.append([n,j,q[:4],u,v,x,y,font,source[max(0,a-14):a+len(miss)+14],target[max(0,c-14):c+len(got)+14]])
            counts[kind]+=1
            readings.append([u,v,x,y,miss,got,kind,k])
        region.append({'page':n,'source':len(source),'visible':len(target),'aligned':r['aligned'],'regions':readings})
    print(id,counts,flush=True)
    put(WORK/(id+'.order-notes.json'),review)
    out={'paper':id,'pdfSHA256':stream['pdfSHA256'],'scope':'All source-side alphanumeric and operator differences in normalized paint order. Classification is automated, location-based and complementary to the formula and link replays. Human-style mathematical review is listed separately.',
         'columns':['startOperator','endOperator','x','y','sourceGap','mathmlOrTextGap','classification','locator'],'counts':counts,'sheets':region}
    (OUT/(id+'.order.json')).write_text(json.dumps(out,ensure_ascii=False,separators=(',',':'))+'\n',encoding='utf8',newline='\n')
if __name__=='__main__':
    for id in sys.argv[1:] or PAPERS:review(id)
