"""Independently compare printed page geometry, prose and web structure. No TeX execution."""
from bisect import bisect_left
from difflib import SequenceMatcher
from pdf_ledger import *

def books(key):
    with zipfile.ZipFile(ASSETS/(key+'-source.zip')) as z:
        prefix = next(i[:-8] for i in z.namelist() if i.endswith('main.tex'))
        def load(m):
            filename=m[1]
            tex=z.read(prefix+filename+('' if filename.endswith('.tex') else '.tex')).decode().replace('\r','')
            if filename=='main':
                tex=tex[tex.index(r'\begin{document}'):]
            return re.sub(r'\\input\{([^}]+)\}',load,re.sub(r'(?<!\\)%[^\n]*','',tex))
        tex=load([None,'main']).split(r'\begin{document}')[1].split(r'\end{document}')[0]
    units = re.split(r'(?=\\(?:section\*?\s*\{|begin\{(?:abstract|thebibliography)\}))',tex)[1:]
    return units

def text_tex(tex):
    # Exclude math, diagrams, citation keys, environment labels and command names.
    # The abstract ends before the bookmark, TOC setup and page break.
    tex=tex.split(r'\end{abstract}')[0]
    tex=re.sub(r'\\begin\{figure\}\s*\[[^]]+\]|\\hyperref\[[^]]+\]',' ',tex)
    tex=re.sub(r'\\renewcommand\{\\theH?section\}\{[^\n]+',' ',tex)
    tex=re.sub(r'\\begin\{(?:tabular|longtable)\}\{[^{}\n]*(?:\{[^{}\n]*\}[^{}\n]*)*\}',' ',tex)
    tex=re.sub(r'\{?\\u(?:\{a\}| a\}?)','a',tex)
    tex=re.sub(r'\\begin\{(tikzpicture|align\*?|gather\*?|equation)\}.*?\\end\{\1\}|\\\[.*?\\\]|\\\(.*?\\\)|(?<!\\)\$.*?(?<!\\)\$',' ',tex,flags=re.S)
    tex=re.sub(r'\\cite\[([^]]+)\]\{[^{}]+\}',r' \1 ',tex)
    tex=re.sub(r'\\(?:begin|end|label|eqref|ref|pageref|cite|bibitem|url|href)\*?(?:\[[^]]+\])?\{[^}]*\}',' ',tex)
    tex=re.sub(r'https?://[^}\s]+|\\(?:ref|url|href)\{[^}]*\}',' ',tex)
    tex=re.sub(r'\\addcontentsline\{toc\}\{section\}\{[^}]*\}|\\newcommand[^\n]*|\\setlength\{[^}]+\}\{[^}]+\}|\\openpaper\{[^}]+\}', ' ',tex)
    tex=re.sub(r"""\\["'^~\x60]\{?([a-zA-Z])\}?""",r'\1',tex)
    return re.sub(r'\\[A-Za-z]+',' ',tex)

def text_html(fragment):
    # Remove KaTeX markup in the DOM. Plain prose comparisons must not count a
    # formula twice from HTML, MathML and its embedded TeX annotation.
    parent=html.fragment_fromstring(fragment,create_parent='article')
    for el in parent.xpath('.//*[@class="katex" or @class="ed-lead"]'):
        el.clear(keep_tail=True)
    return ' '.join(parent.itertext())

def tokens(text):
    return re.findall('[a-z]{3,}',re.sub(r'[\u0300-\u036f]','',normalize('NFKD',text).lower()))

def compare(source, target):
    # Use the longest increasing subsequence of unique four-word matches as
    # pivots. Use exhaustive SequenceMatcher alignment between adjacent pivots.
    indices={}
    for j in range(len(target)-3):
        t=tuple(target[j:j+4])
        indices[t]=j if t not in indices else -1
    path=[]
    prev=[]
    pivots=[]
    for i in range(len(source)-3):
        j=indices.get(tuple(source[i:i+4]),-1)
        if j<0: continue
        k=bisect_left(path,j)
        node=(i,j,prev[k-1] if k else None)
        if k==len(path):
            path.append(j)
            prev.append(node)
        else:
            path[k]=j
            prev[k]=node
    node=prev[-1] if prev else None
    while node:
        i,j,node=node
        pivots.append((i,j))
    a=b=0
    missed=[]
    for i,j in [*reversed(pivots),(len(source),len(target))]:
        if i<a or j<b: continue
        if source[a:i]!=target[b:j]:
            for kind,x,x2,y,y2 in SequenceMatcher(None,source[a:i],target[b:j],autojunk=False).get_opcodes():
                if kind!='equal':
                    missed.append((a+x,b+y,source[a+x:a+x2],target[b+y:b+y2]))
        a,b=i+4,j+4
    return missed

def comparisons(key, slug, src, raw, lines, title, cache):
    compressed=Path(tempfile.gettempdir())/('ee-pdf-prose-v1-'+sha256(src.encode()).hexdigest()+'.txt')
    if cache and compressed.is_file():
        plain=compressed.read_text(encoding='utf-8')
    else:
        plain=text_html(src)
        if cache:
            compressed.write_text(plain,encoding='utf-8')
    target=tokens(title+' '+plain)
    source=tokens(text_tex(raw))
    printed=tokens(re.sub(r'-\n(?=[a-z])','', '\n'.join(t[-1]for t in lines)))
    checks=[]
    for side,tokenset in [('tex',source),('pdf',printed)]:
        changes=compare(tokenset,target)
        stats={'words':len(tokenset),'matches':len(tokenset)-sum(len(x) for i,j,x,y in changes),
               'longestGap':max((len(x)for i,j,x,y in changes),default=0),
               'longestAddition':max((len(y)for i,j,x,y in changes),default=0)}
        checks.append(stats)
        if side=='tex':
            stats['gaps']=[dict(atWord=i,source=' '.join(x[:30]),reader=' '.join(y[:30])) for i,j,x,y in changes if x or len(y)>=4]
            stats['expanded']=dict(Counter(' '.join(y) for i,j,x,y in changes if y))
    return dict(tex=checks[0],pdf=checks[1],readerWords=len(target))

def labels(src):
    for ident,form in re.findall(r'<div class="edition-formula" id="([^"]+)"[^>]*>(.*?)</div>',src,re.S):
        rendered=[i for t in re.findall(r'<span class="eq-nos">(.*?)</span>',form) for i in re.findall(r'\((.+?)\)',t)]
        manual=re.findall(r'\\tag\{([^}]+)\}',form)
        assert not (manual and rendered), 'Duplicate tag in '+ident
        for val in manual or rendered:
            yield (ident,val)

def pdf_eqs(key,lines):
    for n,x,y,x2,f,t in lines:
        if x2!=(516 if key=='common-integral-images' else 539) or x<=125:
            continue
        # Exclude inline references that happen to finish flush right, including
        # six identified by their surrounding published text below.
        hit=re.search(r'(?:^|\s)\((\d+[abc]?|[A-Z]?\d+\.\d+|\*{1,4})\)$',t)
        if not hit and x>490:
            hit=re.fullmatch(r'\(([A-Z]\d*)\)',t)
        if key=='common-arithmetic-integers' and n==1053 and t.endswith('.(2)'):
            hit=re.search(r'\((2)\)$',t)
        if key=='integral-images' and n==25 and 'In the sum in (6.6)' in t:
            continue
        if key=='common-arithmetic-integers' and ((n==1034 and t.endswith('corrections W2/W1 in (3)')) or (n==1543 and t.endswith('Thus (4)')) or (n==1897 and t.endswith('possible, and (6)'))):
            continue
        if key=='common-arithmetic-integers' and ((n==2336 and t.endswith('This gives (1)')) or (n==2352 and t.endswith('finite terms of (1)'))):
            continue
        if hit:
            yield (n,x,t,hit[1])

def tables(tex):
    # Ignore & and \\ in formula environments. Validate number of cells per row,
    # not just table counts. The three longtables use a single endhead block.
    clean=re.sub(r'\\\(.*?\\\)|\\\[.*?\\\]|(?<!\\)\$.*?(?<!\\)\$','M',tex,flags=re.S)
    for _,body in re.findall(r'\\begin\{(tabular|longtable)\}(.*?)\\end\{\1\}',clean,re.S):
        d=0
        for i,c in enumerate(body):
            d+=int(c=='{')-int(c=='}')
            if not d: break
        table=re.sub(r'\\(?:toprule|midrule|bottomrule|endhead)\b','',body[i+1:])
        yield [len(re.split(r'(?<!\\)&',row)) for row in re.split(r'\\\\(?:\[[^]]*\])?',table) if row.strip()]

def audit(key,cache=False):
    data,digest=manuscript(key,cache)
    chapters=read(READERS/key/'chapters.json')
    generated=get_map(key,data)
    known=read(OUT/'pdf-map.json')[key]
    assert generated==known, 'Page mapping drift. Review printed positions.'
    raws=books(key)
    matches={}
    discrepancies=[]
    subsections=[]
    base=1 if key=='common-integral-images' else 2
    bookmarks=[x[1].split()[0] for x in data['toc'] if x[0]==base+1]
    for (ch,lines),raw in zip(split_chapters(key,data,chapters),raws,strict=True):
        slug=ch['slug']
        def check(name,expected,actual):
            if expected!=actual:
                discrepancies.append({'slug':slug,'issue':name,'expected':expected,'actual':actual})
                print(key,slug,name,str(expected)[:130],str(actual)[:130],flush=True)
        src=chapter(key,slug)
        desired=generated[slug]
        positions={anchor:int(pg) for anchor,pg in re.findall(r' id="([^"]+)" data-source-page="(\d+)"',src)}
        check('positions',desired['pages'],positions)
        for field in ('firstPage','lastPage'):
            check(field,desired[field],ch[field])
        eq=list(labels(src))
        pq=list(pdf_eqs(key,lines))
        check('printed labels',[t[-1] for t in pq],[t[-1] for t in eq])
        refs=re.findall(r'\\bibitem(?:\[[^]]*\])?\{([^}]+)\}',raw)
        bibids=re.findall(r'id="cite-([^"]+)"',src)
        check('references',refs,bibids)
        if refs:
            printed=[int(m[1]) for n,x,y,x2,f,t in lines if x<100 and (m:=re.match(r'^\[(\d+)\]',t))]
            check('printed reference numbers',list(range(1,len(refs)+1)),printed)
        tables_src=list(tables(raw))
        tables_html=[[len(re.findall(r'<t[hd]\b',row))for row in re.findall(r'<tr>(.*?)</tr>',table,re.S)] for table in re.findall(r'<table>(.*?)</table>',src,re.S)]
        check('table cells',tables_src,tables_html)
        check('items',len(re.findall(r'\\item\b',raw)),src.count('<li>'))
        check('figures',len(re.findall(r'\\begin\{figure\}',raw)),src.count('<figure'))
        check('captions',src.count('<figure'),src.count('<figcaption'))
        for img,alt in re.findall(r'<img [^>]*src="([^"]+)" alt="([^"]*)"',src):
            assert alt and (ROOT/'public'/img.lstrip('/')).stat().st_size>0
        check('images',src.count('<figure'),len(re.findall(r'<img [^>]*src="([^"]+)" alt="([^"]*)"',src)))
        check('headings',len(re.findall(r'\\(?:subsection|subsubsection|paragraph)\b',raw)),len(re.findall(r'<h[34][^>]* id="sub-',src)))
        subs=re.findall(r'<h3[^>]*>(?:<span[^>]*></span>)*([A-Z0-9]+\.\d+)\s',src)
        subsections.extend(subs)
        check('subsections',len(re.findall(r'\\subsection\b',raw)),len(subs))
        align=comparisons(key,slug,src,raw,lines,ch['title'],cache)
        check('projected source words',[],align['tex']['gaps'])
        # The commands for a default proof heading or a numbered environment
        # expand to visible labels. Detect duplicate or omitted expansions too.
        generated_text=Counter(re.findall(r'\\begin\{(proof|abstract|thebibliography)\}(?!\s*\[)',raw))
        for env in ('definition','theorem','lemma','proposition','remark','example','corollary','mainthm','figure'):
            generated_text[env]=raw.count('\\begin{'+env+'}')
        generated_text['main theorem']=generated_text.pop('mainthm')
        generated_text['references']=generated_text.pop('thebibliography',0)
        generated_text['arxiv']=raw.count('\\arxivref{')
        generated_text['zenodo']=raw.count('\\zenref{')
        check('generated heading and reference labels',+generated_text,Counter(align['tex']['expanded']))
        matches[slug]=dict(firstPage=lines[0][0],lastPage=lines[-1][0],subsections=len(subs),
            subsubsections=src.count('class="ed-subsub"'),paragraphs=len(re.findall(r'\\paragraph\b',raw)),
            proofs=src.count('class="edition-proof"'),results=src.count('class="edition-result'),
            pagesChecked=len(positions),equationLabels=len(eq),tables=len(tables_src),
            rows=sum(len(rows) for rows in tables_html),cells=sum(map(sum,tables_html)),listItems=src.count('<li>'),
            figures=src.count('<figure'),bibliography=len(bibids),alignment=align,
            labelLocations=[dict(anchor=anchor,label=label,page=n) for (anchor,label),(n,_,_,_) in zip(eq,pq)])
    if subsections!=bookmarks:
        discrepancies.append(dict(issue='subsection order',expected=bookmarks,actual=subsections))
    totals=Counter()
    for row in matches.values():
        totals.update({k:v for k,v in row.items() if type(v)==int and k not in ('firstPage','lastPage')})
        for side in ('pdf','tex'):
            totals[side+'Words']+=row['alignment'][side]['words']
            totals[side+'Matches']+=row['alignment'][side]['matches']
    report=dict(pdfSha256=digest,physicalPages=len(data['pages']),units=matches,totals=dict(totals),discrepancies=discrepancies)
    print(key, len(matches), totals, len(discrepancies),flush=True)
    return report

if __name__ == '__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--cache',action='store_true',help='reuse SHA-keyed local PDF and reader text between checks')
    args=parser.parse_args()
    report={k:audit(k,args.cache) for k in BOOKS}
    write(OUT/'pdf-comparison.json',report)
    raise SystemExit(int(any(i['discrepancies'] for i in report.values())))
