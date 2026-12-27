"""Compare ordered, delimiter-aware author TeX with reader annotations, independently of the converter."""
from pathlib import Path
import re, zipfile, gzip, html, json, hashlib, collections, sys
from difflib import SequenceMatcher
here=Path(__file__).resolve().parent
root=here.parents[1]
papers=['integral-images','common-arithmetic-integers','common-integral-images']
digest=lambda data:hashlib.sha256(data).hexdigest()
report={}
failures=[]
formula=re.compile(r'\\begin\{(align\*?|gather\*?|equation\*?)\}(.*?)\\end\{\1\}|\\\[(.*?)\\\]|\\\((.*?)\\\)|(?<!\\)\$(.*?)(?<!\\)\$|\\ensuremath\{([^{}]*)\}',re.S)
def normal(tex):
    tex=re.sub(r'\\(?:notag|nonumber|allowbreak|qedhere)\b|\\label\{[^}]+\}','',tex)
    tex=re.sub(r'\\(eq)?ref\{([^}]+)\}',lambda m: ('('+label(m[2])+')' if m[1] else label(m[2])),tex)
    tex=re.sub(r'\\(toprule|midrule|bottomrule)\b',lambda m:r'\hline',tex)
    tex=re.sub(r'\\(begin|end)\{split\}',lambda m:'\\'+m[1]+'{aligned}',tex)
    tex=tex.replace('@{}','')
    return ' '.join(tex.split())
for paper in papers:
    public=root/'public/publications/research-editions'
    reader=root/'content/research-editions'/paper
    aux=json.loads((root/f'research-audit/{paper}/aux-map.json').read_bytes())
    label=lambda name:aux['labels'][name][0].strip('{}')
    src=public/(paper+'-source.zip')
    pdf=public/(paper+'.pdf')
    incoming=root.parent/'New Papers'
    original=next(f for folder in (incoming,incoming/'Done - already on site')
                  for f in folder.glob('*.pdf') if f.stat().st_size==pdf.stat().st_size and digest(f.read_bytes())==digest(pdf.read_bytes()))
    assert pdf.read_bytes()==original.read_bytes()
    assert digest(src.read_bytes())==aux['sourceSha256']
    used=[]
    with zipfile.ZipFile(src) as z:
        assert z.testzip() is None
        prefix=next(f[:-8] for f in z.namelist() if f.endswith('main.tex'))
        def expand(name):
            if not name.endswith('.tex'):name+='.tex'
            used.append(name)
            data=z.read(prefix+name).decode('utf8').replace('\r','')
            data=re.sub(r'(?<!\\)%[^\n]*','',data)
            if name=='main.tex':data=data[data.index(r'\begin{document}'):]
            return re.sub(r'\\input\{([^}]+)\}',lambda m:expand(m[1]),data)
        book=expand('main').split(r'\begin{document}')[1].split(r'\end{document}')[0]
    chunks=re.split(r'(?=\\(?:section\*?\s*\{|begin\{(?:abstract|thebibliography)\}))',book)
    front=chunks.pop(0)
    chapters=json.loads((reader/'chapters.json').read_bytes())
    print(paper,len(chunks),len(chapters),'inputs',len(used),'front math',len(formula.findall(front)),flush=True)
    assert len(chunks)==len(chapters)
    units={}
    report[paper]=dict(pdfSha256=digest(pdf.read_bytes()),sourceSha256=digest(src.read_bytes()),inputs=used,units=units)
    targets=set()
    links=[]
    for ch,raw in zip(chapters,chunks):
        slug=ch['slug']
        def problem(msg,*info):
            failures.append([paper,slug,msg,*info])
        if 'compiled' in ch:
            assert ch['compiled']
            data=(reader/(slug+'.html.gz')).read_bytes()
            index=(reader/'text'/(slug+'.txt.gz')).read_bytes()
            assert (len(data),len(index))==(ch['htmlGzBytes'],ch['txtGzBytes'])
            text=json.loads(gzip.decompress(index))
            assert text['slug']==slug and text['text']
            data=gzip.decompress(data)
        else:
            data=(reader/(slug+'.html')).read_bytes()
        fragment=data.decode()
        ids=re.findall(r' id="([^"]+)"',fragment)
        if len(ids)!=len(set(ids)):problem('duplicate anchor')
        targets.update(slug+'#'+i for i in ids)
        links.extend((slug,i) for i in re.findall(f'href="/research/{paper}/([^"]+)"',fragment))
        if re.search(r'�|⟦|katex-error|<merror|>\?\?<|<math[^>]*>\s*</math>',fragment):problem('markup')
        # TikZ labels are part of a separate SVG, captions stay in scope
        source=re.sub(r'\\begin\{tikzpicture\}.*?\\end\{tikzpicture\}','',raw,flags=re.S)
        expected=[]
        for m in formula.finditer(source):
            value=next(x for x in m.groups()[1:] if x is not None)
            if m[1]=='equation' and r'\tag{' in value:
                tag=re.search(r'\\tag\{([^}]+)\}',value)[1]
                if fragment.count('class="eq-nos">('+tag+')</span>')!=1:problem('manual equation number',tag)
                value=re.sub(r'\\tag\{[^}]+\}','',value)
            value=re.sub(r'\\hspace\{[0-9]+mm\}','',value)
            if m[1] and m[1].rstrip('*') in ('align','gather'):
                env=m[1].rstrip('*')+'ed'
                value=r'\begin{'+env+'}'+normal(value)+r'\end{'+env+'}'
            expected.append((bool(m[1]) or m[3]!=None,normal(value)))
        actual=[(bool(block),normal(html.unescape(value))) for block,value in re.findall(r'(<span class="katex-display">)?<span class="katex"><span class="katex-mathml"><math\b[^>]*><semantics>.*?<annotation encoding="application/x-tex">(.*?)</annotation>',fragment,re.S)]
        assert len(actual)==fragment.count('<math'),slug
        for kind,a,b,c,d in ([] if actual==expected else SequenceMatcher(None,expected,actual,autojunk=False).get_opcodes()):
            if kind!='equal':problem(kind,a,b,c,d,expected[a:min(a+2,b)],actual[c:min(c+2,d)])
        for attr,tag in [('bibitem','cite-'),('caption','<figcaption'),('subsection','<h3')]:
            count=len(re.findall(r'\\'+attr+r'\b',source))
            if attr=='subsection' and 'compiled' not in ch:count+=len(re.findall(r'\\paragraph\b',source))
            found=fragment.count('id="cite-') if attr=='bibitem' else fragment.count(tag)
            if count!=found:problem(attr,count,found)
        if fragment.count('<li>')!=len(re.findall(r'\\item\b',source)):problem('list items',fragment.count('<li>'),len(re.findall(r'\\item\b',source)))
        for svg in re.findall(r'<img [^>]*src="([^"]+)"',fragment):
            image=(root/'public'/svg.lstrip('/')).read_bytes()
            assert b'<svg' in image and b'<script' not in image
        for name in re.findall(r'\\label\{([^}]+)\}',source):
            anchor=re.sub(r'[^A-Za-z0-9._-]+','-',name).strip('-')
            if anchor not in ids:problem('label absent',name)
        if any(not x for _,x in actual):problem('empty math')
        units[slug]=dict(firstPage=ch['firstPage'],lastPage=ch['lastPage'],htmlSha256=digest(data),texChunkSha256=digest(raw.encode()),authorFormulas=len(expected),inline=sum(not b for b,_ in actual),display=sum(b for b,_ in actual),orderedMatch=actual==expected,explicitTags=len(re.findall(r'\\tag\b',source)),tables=fragment.count('<table'),figures=fragment.count('<figure'),bibliography=fragment.count('id="cite-'),anchors=len(ids),formalEnvironments=dict(collections.Counter(re.findall(r'\\begin\{([^}]+)\}',source))),footnotes=len(re.findall(r'\\footnote\b',source)))
    for slug,url in links:
        if '#' in url and url not in targets:problem('missing fragment',url)
    report[paper]['readerLinks']=len(links)
    print('issues',len(failures),flush=True)
report['differences']=failures
(here/'formula-check.json').write_text(json.dumps(report,ensure_ascii=False,indent=1),encoding='utf8')
sys.exit(bool(failures))

