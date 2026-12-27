"""Independent fidelity checks. Run from the site root with Python, PyMuPDF
and lxml. Expects the checked, recompiled temporary manuscripts in tmp/pdfs.
No execution of downloaded TeX. Outputs private reports only.
"""
import collections, hashlib, json, re, unicodedata
from pathlib import Path
import pymupdf as fitz
from lxml import html

def sha(x): return hashlib.sha256(x).hexdigest()
def read(p): return Path(p).read_text(encoding='utf8')
def load(p): return json.loads(read(p))
def failures(left,right):
    return list((collections.Counter(left)-collections.Counter(right)).items())

pub=Path('public/publications/research-editions')
base=Path('content/research-editions')
verification=Path('research-audit')
images=Path('tmp/editorial-audit')
images.mkdir(parents=True,exist_ok=True)
# This comparison requires a reviewed single .tex next to its .aux.
# The three later source ZIPs have their own IV–VI comparison and replay.
catalog=[p for p in load(base/'catalog.json') if (p.get('tex') or '').endswith('.tex')]

def pdfcheck(source,reprint,key):
    # Two different tests: rendered grayscale pixels (sensitive to typesetting)
    # and normalized character sequences (sensitive to changes in meaning).
    doc=fitz.open(source)
    other=fitz.open(reprint)
    assert len(doc)==len(other)
    records=[]; headings=[]
    for i,(a,b) in enumerate(zip(doc,other)):
        page=i+1
        x=a.get_pixmap(dpi=96,colorspace=fitz.csGRAY,alpha=False)
        y=b.get_pixmap(dpi=96,colorspace=fitz.csGRAY,alpha=False)
        left=sha(x.samples); right=sha(y.samples)
        def dense(t):return re.sub(r'\s+','',unicodedata.normalize('NFKC',t))
        one=a.get_text()
        for m in re.finditer(r'^(Theorem|Lemma|Corollary|Proposition|Remark|Definition)\s+((?:[A-Z]\.)?\d+(?:\.\d+)*)',one,flags=re.M):
            headings.append({'title':m[1]+' '+m[2],'page':page})
        records.append({'page':page,'publishedPixels':left,'rebuiltPixels':right,
            'sameGlyphSequence':dense(one)==dense(b.get_text())})
        if page==2 or (key,page) in [('paths-records',2),('unsharpness',7),('bistochastic-dilations',4),('spherical-brst',39),('spherical-brst',26),('quintic',15)]:
            x.save(str(images/(key+'-'+str(page)+'.png')))
    # Reflow and font encoding in the gravity manuscript affect title accents
    # and three page boundaries. Test its flow across folios as well, retaining
    # mathematical minus U+2212, combining lines and all superscript material.
    def flow(pdf):
        stream=''.join(re.sub(r'\n\d+\s*$','',p.get_text()).replace('Critical BRST quantization and Ricci-soliton RG flow\nJ. Rodgers','') for p in pdf)
        if key!='spherical-brst':return dense(stream)
        stream=unicodedata.normalize('NFKD',stream).replace('ı','i')
        return re.sub(r'[\s_ˇ\x60\u0300-\u036f-]+','',stream)
    tags=[(i+1,w[4][1:-1]) for i,p in enumerate(doc) for w in p.get_text('words') if
          w[0]>470 and re.fullmatch(r'\([A-Z]?\d*(?:\.\d+)?\)',w[4])]
    return {'pages':records,'headings':headings,'rightMarginNumbers':tags,
        'normalizedDocumentOrderMatches':flow(doc)==flow(other),
        'pdfToC':[(t,p) for depth,t,p in doc.get_toc() if depth==1]}

def expressions(source):
    """Single-pass lexer with delimiter stack, independent of rendering pipeline."""
    token=re.compile(r'\\begin\{(?:equation|align\*?)\}|\\[\[(]|(?<!\\)\$')
    i=0
    while True:
        m=token.search(source,i)
        if not m:return
        opening=m.group()
        closing={r'\[':r'\]',r'\(':r'\)','$':'$'}.get(opening,opening.replace('begin','end'))
        j=source.find(closing,m.end())
        while closing=='$' and j>=0 and source[j-1]=='\\':
            j=source.find(closing,j+1)
        if j<0:raise ValueError('unbalanced delimiter '+opening)
        i=j+len(closing)
        yield (opening,source[m.end():j],source.count('\n',0,m.start())+1)

def canonical(x,aux):
    x=re.sub(r'\\label\{[^}]+\}','',x)
    x=re.sub(r'\\(eq)?ref\{([^}]+)\}',lambda m:'('+aux[m[2]][0]+')' if m[1] else aux[m[2]][0],x)
    x=re.sub(r'\\(?:toprule|midrule|bottomrule)\b',r'\\hline',x)
    x=re.sub(r'\\(?:notag|nonumber|allowbreak|qedhere)\b','',x)
    x=x.replace('{split}','{aligned}').replace(r'\lhook\joinrel\longrightarrow',r'\hookrightarrow')
    # Retain all commands and meaningful boundaries, punctuation, operators,
    # exponents, subscripts and explicit grouping. Ignore typesetting spaces.
    return re.findall(r'\\(?:[A-Za-z]+|.)|[^\s]',x)

def words(x):
    x=unicodedata.normalize('NFKD',x).lower()
    return re.findall(r'[a-z]{2,}',re.sub(r'[\u0300-\u036f]','',x))

def prose(x):
    x=re.sub(r'(?m)^\\(?:begin\{(?:longtable|tabular|figure|table)\}|addcontentsline|setlength|vspace).*$', '',x)
    x=re.sub(r'\\endfirsthead[\s\S]*?\\endlastfoot','',x)
    for op,src,_ in expressions(x):
        close={r'\[':r'\]',r'\(':r'\)','$':'$'}.get(op,op.replace('begin','end'))
        x=x.replace(op+src+close,' ',1)
    x=re.sub(r'\\(?:begin|end)\{enumerate\}(?:\[[^\]]+\])?',' ',x)
    x=re.sub(r'\\(?:begin|end|label|ref|eqref|cite|setlength|renewcommand|section\*?|enlargethispage|addcontentsline)(?:\[[^\]]+\])?\{[^}]*\}',' ',x)
    x=re.sub(r'\\href\{[^}]*\}', '',x)
    x=re.sub(r'\\(?:v|k)\{(\w)\}',r'\1',x)
    x=re.sub(r'\\["\x27\x60^~](\w)',r'\1',x)
    x=re.sub(r'\\[a-zA-Z]+',' ',x)
    return words(x)

def audit(p):
    key=p['id'];tmp=Path('tmp/pdfs')/key;dir=base/key
    repro=next(tmp.glob('*.pdf'))
    original=pub/(key+'.pdf')
    assert sha(original.read_bytes())==p['sha256']
    texfile=pub/(key+'.tex')
    assert texfile.read_bytes()==repro.with_suffix('.tex').read_bytes()
    identity=pdfcheck(original,repro,key)
    labels={m[1]:(m[2],int(m[3])) for m in re.finditer(r'\\newlabel\{([^}]+)\}\{\{([^}]*)\}\{(\d+)\}',read(repro.with_suffix('.aux')))}
    body=read(texfile)
    body=re.sub(r'(?<!\\)%[^\n]*','',body)
    body=body.split(r'\begin{abstract}',1)[1].split(r'\end{document}',1)[0]
    if repro.with_suffix('.bbl').exists():
        body+='\n'+read(repro.with_suffix('.bbl'))
    # Diagram structure lives inside vector artwork. Recheck it visually.
    body=re.sub(r'\\begin\{tikzpicture\}.*?\\end\{tikzpicture\}',lambda m:'\n'*m[0].count('\n'),body,flags=re.S)
    sourceExpressions=list(expressions(body))
    coverage=[];spans=[];webtitles=[];urls=[];formals=[];links=[];text=[];webIds=[];outlines=[]
    expected=collections.Counter(re.findall(r'\\begin\{(theorem|lemma|remark|corollary|proof|proposition|definition)\}',body))
    issues=[]
    cells=0;items=0;tableCount=0;biblist=[];formulaNumbers=[]
    allIds=set()
    source_formals=list(re.finditer(r'\\begin\{(theorem|lemma|remark|corollary|proof|proposition|definition)\}(.*?)\\end\{\1\}',body,re.S))
    blockProse=[]
    for c in load(dir/'chapters.json'):
        path=dir/(c['slug']+'.html')
        url='/research/'+key+'/'+c['slug']
        parser=html.HTMLParser(recover=True)  # libxml2 does not recognise HTML5 MathML element names.
        doc=html.fragment_fromstring(read(path),create_parent='main',parser=parser)
        texts=[t.text_content().strip() for t in doc.xpath('//annotation[@encoding="application/x-tex"]')]
        math=doc.xpath('//math')
        if len(math)!=len(texts) or doc.xpath('//merror|//*[contains(@class,"katex-error")]'):
            issues.append('math tree or annotation mismatch '+url)
        for i,m in enumerate(math):
            if not m.xpath('semantics/*[not(self::annotation)]'):issues.append('empty MathML '+url+'/'+str(i))
            if m.xpath('.//mtext[starts-with(text(),"\\")]'):issues.append('suspicious literal '+url+'/'+str(i))
            spans.append((url,i+1,m.get('display')=='block',texts[i]))
        for node in doc.xpath('//section'):
            id=node.get('id')
            if not id:continue
            kind=id.split('-')[0]
            if kind not in expected:continue
            formals.append(kind)
            h=node.xpath('h4')
            if not h:issues.append('missing result heading '+url+'#'+id)
            if kind!='proof':
                title=id[0].upper()+id[1:].replace('-',' ')
                webtitles.append(title)
                if not h[0].text_content().startswith(title):
                    issues.append('incorrect heading '+url+'#'+id)
                for label in node.xpath('.//span[@id]/@id')[:1]:
                    if label in labels and not label.startswith('eq') and labels[label][0]!=id.split('-')[1]:
                        issues.append('review heading label '+url+'#'+id+' '+label+' '+labels[label][0])
            urls.append(url+'#'+id)
        numbers=[s.strip().strip('()') for s in doc.xpath('//span[@class="eq-nos"]/text()')]
        formulaNumbers.extend(numbers)
        tableCount+=len(doc.xpath('//table'))
        cells+=len(doc.xpath('//th|//td'))
        items+=len(doc.xpath('//li'))
        webIds.extend(doc.xpath('//*[@id]/@id'))
        ids=doc.xpath('//*[@id]/@id')
        links.extend(a for a in doc.xpath('//a/@href') if a.startswith('/research/'+key+'/'))
        biblist.extend(a[5:] for a in ids if a.startswith('cite.'))
        if len(set(ids))!=len(ids):issues.append('duplicate anchor '+url)
        allIds.add(url)
        allIds.update(url+'#'+x for x in ids)
        for m in doc.xpath('//span[@class="katex"]'):
            m.getparent().remove(m) if not m.tail else m.drop_tree()
        for node in doc.xpath('//section'):
            blockProse.append(words(node.text_content()))
        text.append(doc.text_content())
        outlines.append(c['title'])
        coverage.append({'url':url,'sha256':sha(path.read_bytes()),'expressions':len(texts),'pages':[c['firstPage'],c['lastPage']]})
    issues.extend('broken '+url for url in set(links)-allIds)
    if len(spans)!=len(sourceExpressions):issues.append('expression count PDF-source='+str(len(sourceExpressions))+' website='+str(len(spans)))
    eqLog=[]
    for ind,((op,src,line),(url,num,display,web)) in enumerate(zip(sourceExpressions,spans)):
        if display!=(op not in [r'\(','$']):issues.append('display mode mismatch: '+url+' '+str(num))
        if op.startswith(r'\begin{align'):src=r'\begin{aligned}'+src+r'\end{aligned}'
        a,b=canonical(src,labels),canonical(web,labels)
        if a!=b:
            issues.append('math token mismatch '+str(ind+1)+' '+url+' '+str(num)+' '+src[:64]+' -> '+web[:64])
        eqLog.append([url.split('/')[-1],num,line,sha(' '.join(a).encode())[:20],a==b])
    labelsInSource=re.findall(r'\\label\{([^}]+)\}',body)
    labelsMissing=set(labelsInSource)-set(webIds)
    if labelsMissing:issues.append('missing labels '+str(labelsMissing))
    refs=re.findall(r'\\bibitem(?:\[[\s\S]*?\])?\{([^}]+)\}',body)
    if refs!=biblist:issues.append('bibliography order or identity differs')
    if collections.Counter(formals)!=expected:issues.append('result environment counts differ')
    if items!=len(re.findall(r'\\item\b',body)):issues.append('list lengths differ')
    pdfTitles=[x['title'] for x in identity['headings']]
    unlocated=failures(webtitles,pdfTitles)
    if unlocated:issues.append('check heading in PDF '+str(unlocated))
    tags=iter(identity['rightMarginNumbers'])
    for tag in formulaNumbers:
        if not any(t==tag for _,t in tags):issues.append('review equation numbering at '+tag)
    if not identity['normalizedDocumentOrderMatches']:issues.append('document character order mismatch')
    # Compare proof/result prose in order individually, never allowing a
    # matching sentence elsewhere in the chapter to excuse a missing passage.
    if len(blockProse)!=len(source_formals):issues.append('block structure mismatch')
    blockLosses={}
    for url,match,visible in zip(urls,source_formals,blockProse):
        required=prose(match[2])
        absent=failures(required,visible)
        if absent:blockLosses[url]=absent
        it=iter(visible)
        if not absent and not all(any(v==w for v in it) for w in required):issues.append('prose order mismatch '+url)
    expected_prose=prose(body.split(r'\begin{thebibliography}')[0].split(r'\bibliographystyle')[0])
    losses=failures(expected_prose,words(' '.join(text)))
    return dict(id=key,sha256=p['sha256'],texSha256=sha(texfile.read_bytes()),identity=identity,
        chapters=coverage,mathLedgerColumns=['chapter','ordinalInChapter','lineRelativeToAbstract','normalizedTokenDigestPrefix','tokensEqual'],
        math=eqLog,links=len(links),labels=len(labelsInSource),proofsAndResults=dict(expected),resultUrls=urls,
        numberedEquations=formulaNumbers,items=items,tables=tableCount,cells=cells,bibliography=biblist,
        possibleProseOmissions=losses,blockProseReview=blockLosses,issues=issues)

for paper in catalog:
    r=audit(paper)
    pages=r['identity']['pages']
    print(r['id'],len(pages),'pages,',sum(x['publishedPixels']==x['rebuiltPixels'] for x in pages),'pixel-identical,',sum(x['sameGlyphSequence'] for x in pages),'glyph-identical,',len(r['math']),'expressions, issues:',len(r['issues']),r['issues'][:3],r['possibleProseOmissions'][:10],flush=True)
    (verification/('editorial-audit-'+r['id']+'.json')).write_text(json.dumps(r,ensure_ascii=False,indent=1)+'\n',encoding='utf8')

