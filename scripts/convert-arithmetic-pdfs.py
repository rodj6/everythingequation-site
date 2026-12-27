"""Build the three PDF reading editions. Run from the site root.

python scripts/convert-arithmetic-pdfs.py [sequence-fields|measured-subspaces|fixed-prime]
Requires pymupdf + fontTools. Use the deposited PDFs in public/publications/research-editions.
These three pdfTeX deposits embed Type 1 PFA and use Latin Modern both for
prose and inside equations. Attach each rendered glyph directly by paint index
instead of matching adjacent formula crops. Keep the full printed page alongside.
"""
from collections import Counter,defaultdict
from pathlib import Path
import hashlib,html,importlib.util,json,re,sys
from fontTools.t1Lib import T1Font
import pymupdf as fitz

ROOT=Path(__file__).resolve().parents[1]
def load(script):
    spec=importlib.util.spec_from_file_location(script.stem,script)
    module=importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module
base=load(ROOT/'scripts/convert-research-pdfs.py')
checker=load(ROOT/'scripts/audit-research-pdfs.py')
reader,rh,geometry=base.reader,base.rh,base.alignment
PIN={
 'sequence-fields':('25220335',102,'4dd3c60c9d028b19f47f95328489dd539715760c5e8565258e5328af2b5f164c',99),
 'measured-subspaces':('25220760',163,'d06fb9ae66c6371cb4e516db340b5df59a140a596534b018fcf3e2644e9e6394',190),
 'fixed-prime':('25228539',58,'5793cf610748c1f9421eafe4175374b0d6bc29db93579967bb2299e213862a3a',53),
}
SPLITS='3.4 3.6 3.9 3.10 3.12 3.14 3.16 5.4 5.6 5.8 6.5'.split()
for paper,(deposit,pages,digest,total) in PIN.items():
    base.DEPOSITS[paper]=dict(id=paper,pdf='/publications/research-editions/'+paper+'.pdf',sha256=digest,pages=pages,doi='10.5281/zenodo.'+deposit)
    base.REUNITED[paper]={}
rh.MATH_SYMBOLS.update({
 'prime':'′','latticetop':'⊤','followsequal':'≽','lessmuch':'≪','greatermuch':'≫','similarequal':'≃',
 'triangle':'△','subsetnoteql':'⊊','axisshort':'∣','arrowaxisright':'⇢','sharp':'♯','owner':'∋','rho1':'ϱ',
 'arrowvertex':'│','arrowbt':'↓','dotplus':'∔','squareplus':'⊞','precedesorcurly':'≼',
 'circledot':'⊙','subsetsqequal':'⊑','notbar':'∤',
 'parenlefttp':'⎛','parenleftbt':'⎝','parenrighttp':'⎞','parenrightbt':'⎠',
 'bracelefttp':'⎧','braceleftmid':'⎨','braceleftbt':'⎩','bracerighttp':'⎫','bracerightmid':'⎬','bracerightbt':'⎭',
})
class TypeOneFonts(reader.ModernFontMap):
    def __init__(self,pdf):
        super().__init__(pdf)
        for xref,_,_,font,*_ in {f for page in pdf for f in page.get_fonts()}:
            key=font.split('+')[-1][:24]
            if key.startswith(('LMMath','MS','EUFM','rsfs')):
                type1=T1Font.__new__(T1Font)
                type1.data=pdf.extract_font(xref)[3]
                type1.encoding='ascii'
                type1.parse()
                self.names[self.alias(key)]=list(type1['CharStrings'])
    def decode(self,font,gid,character):
        glyphs=self.names.get(self.alias(font))
        if glyphs and glyphs[gid].isalpha() and len(glyphs[gid])==1:
            character=glyphs[gid]
        if font.startswith('rsfs') and character.isupper() and character.isascii():
            return rh.CALLIGRAPHIC[ord(character)-65]
        return super().decode(font,gid,character)
reader.ModernFontMap=TypeOneFonts

def outline(document, edition):
    parts=[]
    leads=json.loads((ROOT/'scripts/arithmetic-introductions.json').read_text('utf8'))[edition]
    for ch in reader.build_outline(document,edition):
        n=ch['number']
        if ch['level']>1 and not (edition=='measured-subspaces' and n in SPLITS):continue
        if n:
            slug=('appendix-' if n.isalpha() else 'section-')+n.lower().replace('.','-')
        elif ch['level']==0:
            slug='abstract'
        else:
            slug='references' if ch['title']=='References' else 'contributions'
        if edition=='fixed-prime' and slug=='contributions':ch['startY']=606
        title,lead=leads[n or slug]
        parts.append(dict(slug=slug,title=title,number=n,firstPage=ch['firstPage'],startY=ch['startY'],lead=lead))
    assert len(parts)==len(leads)
    return parts
base.outline=outline
base.JOINS.update('defi-nition defini-tion elemen-tary simul-taneous multipli-cation ratio-nal'.split())
reader.RESULT = re.compile(r"^(Theorem|Lemma|Proposition|Corollary|Definition|Example|Construction)\s*([A-Z\d]+\.\d+)\b")
TAG=re.compile(r'\([A-Z0-9]+\.\d+[a-z]?\)$')
# Incidental roman words within formulae must stay in the typeset expression.
OP=set("sin cos log ln exp arg max min det rank inf sup dim rel deg vol ker tr mod gcd lcm id diag lim Ent Hom End Gal Spec Tor Ext Aut Var Sym ord val supp codim im span gr slope rad".split())
def text_word(s):
    if not s.prose or s.size<8:return False
    token=s.text.strip(' .,(;):')
    return any(part not in OP for part in re.findall('[a-zA-Z]+',token))
def baseline(row):
    return max(row,key=lambda s:(text_word(s),len(s.text)*s.size)).baseline
ASSET='/publications/research-editions/'
class NativeVector(reader.PageVector.__bases__[0]):
    """Slice at gaps in actual paint, with no scale changes and no synthetic glyphs."""
    def __init__(self,page,path):
        super().__init__(page,path)
        defs=self.svg.find(geometry.NS+'defs')
        self.nodes={n.get('id'):n for n in defs.find(geometry.NS+'g')}
        self.ink={n.get('id'):n for n in defs if n.tag==geometry.NS+'path'}
        self.boxes={i:geometry.draw_bounds(node,self.ink) for i,node in self.nodes.items()}
        self.taken=Counter()
        self.transcripts={}
        self.vectors=0
    def draw(self,key,spans,inline=False,label=None):
        ids=sorted(set(i for s in spans for i in s.ids),key=lambda s:int(s[4:]))
        bounds=[self.boxes[i] for i in ids if self.boxes[i]]
        if not bounds:raise ValueError((key,'empty block',spans))
        self.taken.update(ids)
        box=fitz.Rect(geometry.union(bounds))+(-.5,-.7,.5,.7)
        self.symbol(key,box,ids)
        self.vectors+=1
        return self.markup(key,box.width,box.height,inline,label)
    def crop(self,identifier,box,spans=(),inline=False,label=None):
        group=self.groups[identifier] if not inline else spans
        return self.draw(identifier,group,inline,label)
    def save(self,public):
        missing=[k for k in self.nodes if not self.taken[k] and self.boxes[k]]
        duplicate=[k for k,v in self.taken.items() if v>1]
        if missing or duplicate:raise ValueError(('ink coverage',self.number,missing[:12],duplicate[:12]))
        self.svg.set('data-ink-layout','3')
        base.PublicationVector.alignment_reports.append(dict(page=self.number,counts=dict(paintItems=len(self.nodes),symbols=self.vectors,missing=0,repeated=0)))
        super().save(public)
def take_page(page,fonts):
    global current
    key=fonts.key
    vec=current=NativeVector(page,ASSET+key)
    pn=page.number+1
    vec.groups={}
    ids=iter((i,node) for i,node in vec.nodes.items() if node.tag==geometry.NS+'use')
    output=[]
    for j,trace in enumerate(page.get_texttrace()):
        word=[]
        font=trace['font']
        def flush():
            if not word:return
            t=''.join(q[0] for q in word)
            cells=[(ch,fitz.Rect(bb)) for ch,_,bb,_ in word]
            s=rh.Span(t,font,trace['size'],word[0][1][1],rh.rectangle([box for c,box in cells]),cells,j,j)
            s.ids=[i for *_,i in word]
            ink=[vec.boxes[i]for i in s.ids if vec.boxes[i]]
            s.ink=fitz.Rect(geometry.union(ink)) if ink else s.box
            output.append(s)
            word.clear()
        for code,gid,xy,bb in trace['chars']:
            if gid==-1:
                # A single printed ligature has several Unicode components.
                # They share the paint index of the first letter.
                text,pos,bounds,ident=word[-1]
                word[-1]=(text+chr(code),pos,tuple(fitz.Rect(bounds)|fitz.Rect(bb)),ident)
                continue
            i,node=next(ids)
            assert max(abs(a-b)for a,b in zip(xy,geometry.mat(node)[-2:]))<.02
            char=fonts.decode(font,gid,chr(code))
            if word and (abs(xy[1]-word[-1][1][1])>.1 or xy[0]-word[-1][2][2]>1.25 or xy[0]<word[-1][1][0]-.3):
                flush()
            word.append((char,xy,bb,i))
        flush()
    assert next(ids,None) is None
    # Assign every nontext path once. Fraction rules sit between the nearest
    # numerator and denominator. Their paint band joins those runs.
    for i in vec.drawings:
        bb=vec.boxes[i]
        if not bb:continue
        left,top,right,bottom=bb
        def dist(s):
            box=s.ink
            return (max(0,left-box.x1,box.x0-right)*2+max(0,top-box.y1,box.y0-bottom),
                    abs(left+right-box.x0-box.x1))
        s=min(output,key=dist)
        s.ids.append(i)
        # Vertical assignment uses the associated letters. A distant
        # proof-ending square must not fuse adjacent text baselines.
    footer=[s for s in output if s.baseline>745 and s.text==str(pn) and abs(s.box.x0-306)<12]
    assert len(footer)==1,(key,pn,'footer')
    vec.taken.update(footer[0].ids)
    output.remove(footer[0])
    base.Formula.page(page.get_drawings())
    for s in output:
        if s.text=='̸':
            nexts=[t for t in output if t is not s and abs(t.baseline-s.baseline)<.05 and abs(t.box.x0-s.box.x0)<.1]
            if len(nexts)==1 and nexts[0].text[0] in '=∈⊆':
                t=nexts[0]
                t.text={'=':'≠','∈':'∉','⊆':'⊈'}[t.text[0]]+t.text[1:]
                s.text=''
    return output,[dict(reason='printed pagination',text=str(pn))]
reader.extract_page=take_page
reader.PageVector=lambda page,assets:current


def text_markup(s,links):
    current.taken.update(s.ids)
    return base.linked_span(s,[(bb,url) for bb,url,_ in links])
def gap(a,b):
    return a and b.box.x0-a.box.x1>max(1.2,min(a.size,b.size)*.135)
def markup(row,vector,anchor,links,unresolved):
    items=sorted(row.spans,key=lambda s:s.box.x0)
    linksByRect=[(box,url) for box,url,_ in links]
    pure=all(s.prose and abs(s.baseline-row.y)<.3 and s.size>=8 for s in items)
    def textual(s):
        if not s.prose or abs(s.baseline-row.y)>.6 or s.size<8:return False
        if any((s.box & bb).get_area()>.25*s.box.get_area() for bb,_ in linksByRect):return True
        if pure or 'Bold' in s.font or s.font.startswith('LMMono'):return True
        return text_word(s) or s.text.strip() in ('.',',',':',';',')','(')
    groups=[]
    for s in items:
        yes=textual(s)
        if yes or not groups or groups[-1][0]:
            groups.append((yes,[]))
        groups[-1][1].append(s)
    out=''
    prev=None
    for ix,(plain,spans) in enumerate(groups,1):
        if gap(prev,spans[0]):out+=' '
        if plain:
            out+=text_markup(spans[0],links)
        else:
            fid=f'{anchor}-m-{ix}'
            box=rh.rectangle([s.box for s in spans])
            notation=rh.inline_parse(spans,row.y)
            art=vector.draw(fid,spans,True)
            out+=f'<span class="rh-inline-math" id="{fid}" tabindex="0" aria-label="{rh.esc(notation)}">{art}<span class="rh-inline-transcript"><code>{rh.esc(notation)}</code></span></span>'
            unresolved.append(dict(anchor=fid,bbox=list(box),status='native ink with positional transcript'))
        prev=max(spans,key=lambda s:s.box.x1)
    # Preserve word spacing while joining adjacent emphasis on one baseline.
    return re.sub(r'</(em|strong|code)>( *)<\1>',r'\2',out)
reader.inline_content=markup

def ybands(spans):
    # Between two bands there is actual white space at every x-coordinate.
    bands=[]
    for s in sorted(spans,key=lambda s:s.ink.y0):
        if not bands or s.ink.y0>bands[-1][0]+.03:
            bands.append([s.ink.y1,[]])
        bands[-1][0]=max(bands[-1][0],s.ink.y1)
        bands[-1][1].append(s)
    result=[]
    for _,row in bands:
        bases=Counter(round(s.baseline,1) for s in row if text_word(s))
        # A few text runs use slightly different origins on the same line.
        # Quantising before grouping can put one 237.650 baseline on each
        # side of a decimal rounding edge and separate inline math from text.
        bases=[y for y in sorted(bases) if not any(0<y-z<4 for z in bases)]
        if len(bases)<2:
            result.append(row)
            continue
        # A superscript can touch a descender on the line above.
        # Separate printed baselines and keep the glyph of each script.
        layers=defaultdict(list)
        for s in row:
            axis=s.baseline if text_word(s) else (s.ink.y0+s.ink.y1)/2+2.8
            layers[min(bases,key=lambda y:abs(y-axis))].append(s)
        result.extend(layers[y] for y in sorted(layers))
    # A separate accent may have no vertical overlap with its letter.
    # Locate the letter by the same horizontal position and nearest ink.
    for group in list(result):
        for s in list(group):
            if s.text not in ('¯','̃','̂','̄','ˇ','˘','˙','¨'):continue
            cx=(s.ink.x0+s.ink.x1)/2
            candidates=[(abs(t.ink.y0-s.ink.y1),i) for i,r in enumerate(result)
                        for t in r if t is not s and t.ink.x0-.45<=cx<=t.ink.x1+.45 and -.3<=t.ink.y0-s.ink.y1<4]
            if candidates:
                target=result[min(candidates)[1]]
                if target is not group:
                    group.remove(s)
                    target.append(s)
    return [g for g in result if g]

def rows(spans,pn,overlay,boundaries,opening_pages):
    bands=ybands(spans)
    out=[]
    key=current.asset_path.split('/')[-1]
    for band in bands:
        row=rh.Row(baseline(band),band)
        left=row.box.x0
        tall=any(s.size>=11.5 and 'Bold' in s.font for s in band)
        words=[s for s in band if text_word(s)]
        line=' '.join(s.text for s in sorted(band,key=lambda s:s.box.x0))
        label=any(TAG.fullmatch(s.text) and s.box.x1>541 for s in band)
        contents=key!='fixed-prime' and pn<=3 or key=='fixed-prime' and pn==3 and row.y>=350
        kind='prose'
        if line in ('Abstract','Contents','References') or (tall and not contents):kind='heading'
        elif contents and (line.count('.')>4 or (any(s.box.x1>540 and s.text.isdigit() for s in band) and not line.endswith('.'))):kind='contents'
        elif label or (not contents and (not words or left>128 and len(words)<10 and pn>1) and not (left<145 and line.startswith('['))
                       and not (any(s.font.startswith('LMMono') for s in band) or 'Jeremy Rodgers' in line or 'DOI' in line)):
            kind='math'
        if left<73 and not label and len(line)<32 and len(band)<12:kind='prose'
        if reader.RESULT.match(line) or line.startswith('Proof'):kind='prose'
        if key=='fixed-prime' and pn==22 and 375<row.y<404:kind='math'
        prev=out[-1][1][-1] if out else None
        start=(not out or kind!=out[-1][0] or kind in ('heading','contents')
               or any(prev.y<stop<=row.y for stop in boundaries)
               or (kind=='prose' and (row.y-prev.y>16 or reader.RESULT.match(line)
                     or line.startswith(('Proof','Acknowledg'))
                     or (line.startswith('[') and left<94)
                     or left>81 and prev.box.x0<78 and row.y-prev.y>10)))
        if start:out.append((kind,[row]))
        else:out[-1][1].append(row)
    return out
reader.extract_rows=rows
def groups(*args):
    grouped=base.original_groups(*args)
    for i,(_,kind,region,data) in enumerate(grouped,1):
        fid=f'p-{args[1]:04d}-b-{i:02d}'
        current.groups[fid]=data if region else [s for row in data for s in row.spans]
    return grouped
reader.conversion_groups=groups

# Printed tables have no numerical captions. The adapter assigns local
# ordinal anchors, supplies missing header names and preserves native ink.
TABLES={
 ('sequence-fields',99):(1,190,389,[216],[201.8,217.8,239.7,261.6,283.5,316.4,349.3,371.2]),
 ('measured-subspaces',43):(1,589,628,[193,270,344],[598.2,610.5,622.4]),
 ('measured-subspaces',44):(2,353,380,[261,281,315],[363,375]),
 ('measured-subspaces',54):(3,603,641,[274,302,340],[611.8,624.1,636.1]),
 ('measured-subspaces',74):(4,414,452,[235,271,313],[423,435,447]),
 ('fixed-prime',3):(1,242,315,[223],[253.8,264.8,275.7,286.7,297.7,308.6]),
}
MANUAL={
 ('fixed-prime',1):[
 ['Symbols','Meaning'],['H, h, G, R_H','rational value, algebraic extension, width, exponential size'],
 ['F_v, c_v, n_v','coefficient norm, residual, normalized local weight'],
 ['L_p, r_p, μ','integral lift, directed local length, measured dimension'],
 ['A(V,w), Ent(w)','entry cost and total row entropy'],['K, A, O, H_i, 𝒰','sequence field, two rings, height scale, ultrafilter'],
 ['rX, deg X, C_X, q_X','rank, degree, upper polygon and decreasing slopes']],
 ('measured-subspaces',1):[['j','log₂ C','log₂ C′','log₂ N'],['1','2A₁ + 2z','4A₁ + 3z','12A₁ + 10z'],['2','3A₂ + 2I₂ + 3z','6A₂ + 4I₂ + 5z','18A₂ + 12I₂ + 16z']],
 ('measured-subspaces',2):[['j','log₂(H⁽ʲ⁾ / uⱼ(4d + 3))','log₂(eσⱼ / H⁽ʲ⁾)','log₂(ζσⱼ / buⱼ)'],['1','z','z','z'],['2','3z','G₀ + z','G₀ + 3z']],
 ('measured-subspaces',3):[['Grouping','u < 4','u = 4','either error'],['03 | 21','7','8','8'],['01 | 23','8','3','8']],
 ('measured-subspaces',4):[['number','length','payload','sufficient name length'],['mh′','4B′β′','U','⌈log₂(2B′β′)⌉'],['m','4h′B′','β′U','⌈log₂(2h′B′)⌉']],
}
DIAGRAMS={
 ('measured-subspaces',8):(130,262,'From four-cycle tensors through the obstruction and prime estimate to the binary model, stabilization and join identity. The final two implications supply a degree, then nine estimates.'),
 ('fixed-prime',2):(665,733,'For a prescribed geometric functional, the one-prime condition, rational product inequality and extending adelic comparison are equivalent. Existence of the measured system with half entropy leads to lattice pairs given a degree, scale and ultrafilter.'),
}
def regions(edition,page,_):
    pair=(edition,page.number+1)
    if pair in TABLES:
        n,lo,hi,cuts,bases=TABLES[pair]
        return [('table',n,fitz.Rect(15,lo,590,hi),bases[0]+4)]
    if pair in DIAGRAMS:
        lo,hi,label=DIAGRAMS[pair]
        reader.FIGURES[1]=(page.number+1,lo,hi,label)
        return [('figure',1,fitz.Rect(15,lo,590,hi),None)]
    return []
reader.page_regions=regions
def cells(spans,box,after_header,links):
    key,n=base.table_cells.current
    if (key,n) in MANUAL:
        rows=MANUAL[key,n]
        return rows[0],rows[1:]
    base.CUTS[key]={n:[216]}
    base.ROWS[key]={n:TABLES[key,99][4][1:]}
    return base.table_cells(spans,box,after_header,links)
reader.table_cells=cells
checker.TABLE_SHAPES.update({'sequence-fields':[(7,2)],'measured-subspaces':[(2,4)]*4,'fixed-prime':[(6,2)]})

def locate_statements(key):
    # Native hyperref destinations sometimes land at the end of a previous
    # paragraph. Pin each numbered statement to its own first text block.
    chapters=base.CONTENT/key
    data=[]
    for ch in json.loads((chapters/'chapters.json').read_text('utf8')):
        path=chapters/(ch['slug']+'.html')
        text=path.read_text('utf8')
        statements=list(re.finditer(r'<p class="rh-prose" id="([^"]+)" data-source-page="(\d+)"><strong>(Theorem|Lemma|Proposition|Corollary|Example|Construction|Definition) ([A-Z0-9]+\.\d+)\b',text))
        for m in statements:
            block,page,kind,n=m.groups()
            dest=f'theorem.{n}'
            ali='theorem-'+n.lower().replace('.','-')
            alias=f'<span id="{ali}" class="rh-source-anchor" data-pdf-destination="{dest}"></span>'
            if text.count(alias)!=1:raise ValueError((ch['slug'],n,'statement anchor'))
            text=text.replace(alias,'').replace(m[0],alias+m[0])
            data.append(dict(kind=kind,number=n,page=int(page),anchor=block,url=f"/research/{key}/{ch['slug']}#{ali}"))
        path.write_text(text,'utf8')
    audit=ROOT/'research-audit'/key
    (audit/'statements.json').write_text(json.dumps(data,indent=2,ensure_ascii=False)+'\n','utf8')
    with fitz.open(ROOT/'public'/base.DEPOSITS[key]['pdf'].lstrip('/')) as d:
        names={k[8:]:s['page']+1 for k,s in d.resolve_names().items() if k.startswith('theorem.')}
        assert len(names)==PIN[key][3]
        found={r['number']:r['page'] for r in data}
        # In the measured reconstruction some hyperref destinations sit at
        # the foot of the previous page. Check the actual bold title runs.
        actual={}
        for p in d:
            for run in p.get_texttrace():
                if run['font']!='LMRoman10-Bold':continue
                raw=''.join(chr(c[0])for c in run['chars'])
                title=reader.RESULT.match(raw)
                if title:actual[title[2]]=p.number+1
        if len(data)!=len(names) or set(names)!=set(found) or actual!=found:
            raise ValueError(('Statement coverage',key,len(data),set(actual.items())^set(found.items())))
# Authoritative printed formulas transcribed separately from extraction.
# No TeX source was distributed with these releases.
REVIEWED={
 'sequence-fields':{
 '0036-08':r'c(L)=[-d\alpha_A]=[-d\alpha_O]\in H^2(G).\tag{10.1}',
 '0036-12':r'0\longrightarrow\mathbb R\otimes_{\mathbb Q}k\xrightarrow{c} H^2(G)\longrightarrow H^2_{\mathrm{dR}}(K/k)\tag{10.2}',
 '0036-17':r'P_i=[n_i]P_0,\qquad n_i=\text{a nearest integer to }\sqrt{sH_i/a}.',
 '0039-09':r'C/G^1\xrightarrow[\mathrm{res}]{\sim}k^\prime\otimes_{\mathbb Q}\mathbb R,\qquad [d\alpha]=c\left(\sum_j s_j\otimes\mathrm{tr}(a_j)\right)\quad\text{if}\quad\mathrm{res}(\alpha)=\sum_j a_j\otimes s_j.',
 '0042-08':r'\sum_v\max_a\{\log |J_a(x)|_v-t_v\nu_v(a,x)\}\le\epsilon\left(1+\sum_j h(x_j)\right)+C.\tag{J}',
 },
 'measured-subspaces':{
 '0017-02':r'\left((\mu(U_j))_{j\in I},\;(\mu(S_i)-\mu(S_{i-1}))_{1\le i\le n}\right).',
 '0017-04':r'\sum_{\ell}(\log\ell)\sum_{i=1}^n\operatorname{rel}_{\ell}(L_{\ell}S_i,L_{\ell}S_{i-1}\vee v_i o)\ \le\sum_{w_{ji}>0}w_{ji}\log\frac{|V_{ji}|}{w_{ji}}.',
 '0017-12':r'K_t(S)=S\cap\ker t,\quad M(t)=\max_{j,i}|t_{ji}|,\quad s(t)=\sum_{j\in J}\log(1+\#\{i:t_{ji}\ne0\}),'+'\n'+r'\delta_{\ell}(t,S)=\operatorname{rel}_{\ell}(L_{\ell}(tS),tL_{\ell}S),\qquad \Lambda(t,S)=\sum_{\ell}(\log\ell)\delta_{\ell}(t,S).',
 '0017-18':r'd(U)\ge-H_{\mathrm{bin}}(\mu(U)),\qquad H_{\mathrm{bin}}(x)=-x\log x-(1-x)\log(1-x)\quad(0\le x\le1).',
 },
 'fixed-prime':{
 '0001-10':r'X=-\begin{pmatrix}0&0&0\\4&0&0\\1&4&0\end{pmatrix},\qquad B=-\begin{pmatrix}16&64&256\\4&16&64\\1&4&16\end{pmatrix}',
 '0001-12':r'\frac{\operatorname{rank}B}{\operatorname{rank}X}\ge 1-\frac{\log\|X\|_2}{\log Q}.',
 '0002-04':r'X\equiv B\bmod Q,\quad 1\le \|X\|_2<Q\quad\Longrightarrow\quad\frac{R_H(B)}{R_H(X)}\ge\frac{2^\delta-1}3.',
 '0004-05':r'R_H(T)=\exp(H(T)/G),\qquad R_H(0)=0.',
 '0004-07':r'R_H(T+U)\le R_H(T)+R_H(U).\tag{2.1}',
 '0004-11':r'c_v(T)=\lim_{\eta\downarrow0}\liminf_{m\to\infty}\inf_{\substack{Z\text{ rational}\\H(Z)\le m(H(T)-\eta)}}\frac1m\log F_v(T^m-Z).\tag{2.2}',
 '0004-14':r'\sum_v c_v(T)\ge0\qquad\text{for every nonzero rational placed tensor }T.\tag{2.3}',
 '0005-10':r'\limsup_m\frac{b_m\log p}m\le\log F_\infty(X).\tag{2.5}',
 '0005-13':r'X\equiv B\pmod{p^J},\qquad1\le F_\infty(X)<p^J,',
 '0005-15':r'2^{\delta}\le 1+3u.\tag{2.6}',
 '0015-19':r'h(C)-h(\sigma C)\ge\gamma\qquad\text{whenever }h\circ\sigma\ne h\text{ on the placed tensors over }L.\tag{4.4}',
 '0022-06':r'S_0=\prod_{j\in I}U_j,\qquad S_i=S_{i-1}\vee v_i\top_1,\qquad V=[\,1_I\mid v_1\ \cdots\ v_n\,].',
 '0022-08':r'\left((\mu(U_j))_{j\in I},\;(\mu(S_i)-\mu(S_{i-1}))_{1\le i\le n}\right).\tag{6.1}',
 '0022-10':r'A(V,w)=\sum_{w_{ji}>0}w_{ji}\log|V_{ji}|,\quad\operatorname{Ent}(w)=\sum_{w_{ji}>0}w_{ji}\log(1/w_{ji}),\quad C_2(V,w)=A(V,w)+\tfrac12\operatorname{Ent}(w).',
 '0022-12':r'\mathcal L:=\sum_p(\log p)\sum_{i=1}^n r_p(L_pS_i,L_p S_{i-1}\vee v_i o_p)\ \le\ A(V,w)+\operatorname{Ent}(w).\tag{6.2}',
 '0022-15':r'\mathcal L\le C_2(V,w).\tag{6.3}',
 '0023-04':r'\mathcal K_0=\{\Psi\in\mathcal K:\Psi(U)\le H(U)+\delta_0\text{ for all }U\in\mathcal D\}.',
 '0023-06':r'Z_{p,k}\equiv X^{\otimes k}\pmod{p^{e_p}},\quad\|Z_{p,k}\|_{\max}\le e^{A^\prime k},\quad Z_{p,k}\ne0\implies H(Z_{p,k})\le sk,'+'\n'+r'\|X^{\otimes k}\|_{\max}\,e^{CNk}\le\prod_{p\in P}p^{e_p}.',
 '0046-10':r'l_X=C_X(0),\qquad r_X^{\mathrm{end}}=\deg X-C_X(R).',
 '0046-13':r'C_X(s)=l_X+\int_0^s q_X(x)\,dx,\qquad \deg X=l_X+\int_0^R q_X(x)\,dx+r_X^{\mathrm{end}},\tag{10.9}'+'\n'+r'P_X(t)=l_X+\int_0^R(q_X(x)-t)_+\,dx.\tag{10.10}',
 '0050-15':r'B_N=\begin{pmatrix}1&1\\N&2N\end{pmatrix}\otimes I_n,\qquad Y_N=B_N(U\oplus V),\qquad f_N(x,y)=x+Ny.',
 '0050-17':r'-d(Y_N)=(u+v-2w)\log N+O\left(n+h_0(U)+h_0(V)\right),\tag{11.7}'+'\n'+r'\delta_p(f_N,U\oplus V)=\delta_p(f_1,U\oplus V)+(v-w)\operatorname{ord}_p(N),\tag{11.8}',
 '0051-04':r'\begin{aligned}0&\le\Lambda(B_N,S_0)-w\log N\le\Lambda(f_1,S_0),\\0&\le\Lambda_{\mathrm{res}}(B_N,S_0)-w\log\operatorname{rad}N\le\Lambda(f_1,S_0).\end{aligned}\tag{11.9}',
 '0051-07':r'u+v-2w=\alpha/\pi,\qquad v-w=\alpha/(2\pi).',
 '0052-15':r'\int_I(q_F-q_E)\,ds+\epsilon_0(l_F-l_E)+\epsilon_1(r_F^{\mathrm{end}}-r_E^{\mathrm{end}})\ \le\ L_a(f,x)+L_b(f,x).\tag{12.4}',
 },
}
def editorial(key):
    chapters=base.CONTENT/key
    leads=json.loads((ROOT/'scripts/arithmetic-introductions.json').read_text('utf8'))[key]
    index=chapters/'chapters.json'
    listing=json.loads(index.read_text('utf8'))
    cov=ROOT/'research-audit'/key/'coverage.json'
    ledger=json.loads(cov.read_text('utf8'))
    blocks={b['anchor']:b for p in ledger['pages']for b in p['blocks']}
    reviewed={'p-'+code.replace('-','-b-'):s for code,s in REVIEWED[key].items()}
    digest=lambda s:hashlib.sha256(s.encode('utf8')).hexdigest()
    for ch in listing:
        slug=ch['slug']
        title,lead=leads[ch['number']or slug]
        ch['title']=title
        src=chapters/(slug+'.html')
        txt=chapters/(slug+'.md')
        raw=src.read_text('utf8')
        md=txt.read_text('utf8')
        raw='<p class="rh-intro">'+html.escape(lead)+'</p>\n'+re.sub(r'^<p class="rh-intro">.*?</p>\n','',raw)
        for anchor in list(reviewed):
            block=blocks[anchor]
            if block['chapter']!=slug:continue
            value=reviewed.pop(anchor)
            tag=f'<pre id="{anchor}-notation">'
            start=raw.index(tag)+len(tag)
            stop=raw.index('</pre>',start)
            current=html.unescape(raw[start:stop])
            assert digest(current)==block['notationSha256']
            if current==value:continue
            old='```text\n'+current+'\n```'
            assert digest(old)==block['transcriptSha256'] and md.count(old)==1,anchor
            new='$$\n'+value+'\n$$'
            md=md.replace(old,new)
            before=raw[:start]
            assert before.endswith('<summary>Selectable notation (positional transcription)</summary>'+tag)
            raw=before[:before.rindex('<summary>')]+'<summary>Checked LaTeX</summary>'+tag+html.escape(value)+raw[stop:]
            block.update(transcription='checked-latex',notationSha256=digest(value),transcriptSha256=digest(new))
            counts=ledger['counts']
            counts['unverifiedMathBlocks']-=1
            counts['checkedMathBlocks']=counts.get('checkedMathBlocks',0)+1
        if key=='fixed-prime' and slug=='section-2':
            for n in (8,9,11,12,16,17):
                marker=f'id="p-0005-b-{n:02d}" data-source-page="5"'
                if raw.count(marker)!=1:raise ValueError(marker)
                if marker+' style=' not in raw:
                    raw=raw.replace(marker,marker+' style="display:inline;margin:0"')
        # Keep the positional Markdown as captured, but remove recognised
        # PDF line-break hyphens from running HTML across emphasis spans.
        raw=raw.replace('Defini-</em><em>tion','Definition').replace('Defi-</em><em>nition','Definition')
        raw=raw.replace('neigh-</em><em>bourhood','neighbourhood')
        src.write_text(raw,'utf8')
        txt.write_text(md,'utf8')
    assert not reviewed
    index.write_text(json.dumps(listing,ensure_ascii=False,indent=2)+'\n','utf8')
    cov.write_text(json.dumps(ledger,ensure_ascii=False,indent=2)+'\n','utf8')
def render(edition):
    TypeOneFonts.key=edition
    base.convert(edition)
    editorial(edition)
    load(ROOT/'scripts/position_readings.py').apply_readings(edition)
    locate_statements(edition)
    checker.inspect(base.DEPOSITS[edition])
if __name__=='__main__':
    for edition in sys.argv[1:] or PIN:render(edition)

