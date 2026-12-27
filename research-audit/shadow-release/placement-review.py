"""Witness every classification of a print reading without a matching formula key.
Run after placement.py and rendered.py. Alignment trials are distinct from
occurrences. Check the four non-spacing trials against the actual published TeX.
"""
from printed import *
def norm(s):
    return re.sub(r'\\(?:q?quad|,|;|!| )|\s','',s.replace('\\\\','⏎'))
def simple(s):
    return re.sub(r'\s','',clean(s)).replace('–','-')
def untex(s):
    s=re.sub(r'\\(?:mathrm|mathbf|operatorname|textit|text|mathtt|,|S(?=\d))',lambda m:'§' if m[0]==r'\S' else '',s)
    return simple(s.replace('{','').replace('}','').replace('\\ ',' '))
def one(id):
    web=read(WORK/(id+'.web.json.gz'))
    trial=read(OUT/(id+'.placement.json'))
    blobs=defaultdict(list)
    for row in read(WORK/'fresh/tmp/pdfmath-cache/build'/(id+'.ledger.json'))['formulas']:
        blobs[row['key']].append(row)
    pdf=fitz.open(source(id))
    log=[];align=[];split=[]
    for key in trial['unlocated']:
        z,=blobs[key];tex=z['tex'];p=z['page']
        if p==2 and tex==r'\mathbf{Abstract}':name='abstract heading'
        elif (id,p) in [('heat-ratio-law',41),('arithmetic-spectral-bridge',56)]:name='reference text'
        elif tex.startswith(r'\text{Table '):name='table caption'
        elif re.fullmatch(r'\\mathrm\{[A-E]\}',tex):name='equation letter'
        elif id=='sounding-the-source' and p==14 and tex==',':name='table heading'
        elif id=='reflective-mathematics' and key in ('93:74,484','2517:76,309','2517:76,364'):
            assert tex in (r'(\mathrm{B})',r'\mathrm{U}2',r'\mathrm{U}3')
            name='enumeration label'
        elif id=='reflective-mathematics' and p in (315,408,464,729,2353):name='cross-reference text'
        else:raise ValueError((id,key,tex))
        frag=untex(tex)
        if name=='equation letter':
            x,y,c,d=z['box']
            ctx=pdf[p-1].get_text(clip=(x-12,y-2,c+31,d+2))
            frag=re.search(r'\('+frag+r'\.\d+\)',simple(ctx))[0]
        if name=='table heading':frag='pairs(start,delay)'
        if name=='table caption':frag=frag.replace(':','.') if ':' in frag else re.sub(r'^(Table\d+\.\d+)',r'\1.',frag)
        candidates=[u for u in web if str(p) in u['text'] and frag in simple(u['text'][str(p)])]
        assert frag and candidates,(id,p,frag,tex)
        u=candidates[0];base='/research/'+id+'/'+u['slug']
        links=[]
        if name=='equation letter':
            links=[url for n,url in u['links'] if n==p and url.endswith('#eq-'+frag[1:-1])]
            assert links,(id,p,frag)
        log.append(dict(key=key,source=tex,where=name,witness=frag,article=base,targets=sorted(set(links))))
    for key,num in trial['reusedSourceKeys']:
        a,b=blobs[key];p=a['page']
        if norm(a['tex'])==norm(b['tex']):kind='spacing'
        else:
            kind={240:'operator label',600:'piecewise alignment',1498:'matrix alignment'}[p]
            expr=next((t for u in web for n,d,t,_ in u['math'] if d and n==p and
                       norm(a['tex'].replace(r'\text{addition }',r'\operatorname{addition}')).replace('&','') in norm(t).replace('&','')),None)
            assert expr,(id,key)
            if p==1498:
                for mat in re.findall(r'\\begin\{pmatrix\}(.*?)\\end\{pmatrix\}',a['tex']):
                    assert mat.count('&')==2 and mat in expr
            if p==600:assert r't^{\theta-1}, & 0<t<1,' in expr and 'e^{-g}, & t\\ge1,' in expr
        align.append([key,kind])
    for key,num in trial['repeated']:
        assert id=='sounding-the-source' and key=='22:294,254' and num==2
        first,second=blobs[key][0]['tex'].split(r'\operatorname{and}')
        u=next(u for u in web if u['slug']=='section-5')
        vals=[v for p,d,v,o in u['math'] if p==22 and not d]
        assert vals[vals.index(first)+1]==second
        split.append([key,first,'and',second])
    print(id,Counter(e['where'] for e in log),Counter(k for _,k in align),len(split))
    return dict(ordinaryText=log,alignmentTrials=align,split=split)
if __name__=='__main__':
    out={id:one(id) for id in list(PAPERS)[:4]}
    assert sum(len(d['ordinaryText']) for d in out.values())==120
    put(OUT/'placement-review.json',out)
