"""Local, read-only inventory of source history and site builds. Writes only audit and scratch records."""
from pathlib import Path
import hashlib,json,tarfile,zipfile,os,sys,re,gzip,collections,urllib.parse as url
from lxml import html,etree
WORK=Path(os.environ.get('EE_SCRATCH', str(Path(os.environ.get('LOCALAPPDATA','tmp'))/'EE-audit-20261226')))
OUT=Path(__file__).parent
H=lambda b:hashlib.sha256(b).hexdigest()
def norm(b):return b.replace(b'\r\n',b'\n') if b'\0' not in b[:4096] else b
def put(p,x):p.write_text(json.dumps(x,ensure_ascii=False,indent=1)+'\n',encoding='utf8')
def archives():
    root=Path('../_museum_transfer')
    sources=sorted([*root.glob('c_*.tar'),*root.glob('p_*.tar'),*root.glob('*.tgz'),root/'content.tar'])
    z=zipfile.ZipFile(WORK/'before.zip')
    hashes=json.loads((WORK/'hashes.json').read_text('utf-8-sig'))
    summary,details={},{}
    for f in sources:
        report=collections.Counter()
        diff={}
        try:
            with tarfile.open(f,'r|*') as t:
                for m in t:
                    if not m.isfile():continue
                    n=m.name.removeprefix('./')
                    if Path(n).is_absolute() or '..' in Path(n).parts: continue
                    old=t.extractfile(m).read()
                    if n in hashes and hashes[n][1]==H(old):report['identical']+=1;continue
                    if n in hashes and norm(old)==norm(z.read(n)):report['lineBreaks']+=1;continue
                    if n in hashes:kind='changed'
                    elif Path(n).exists():kind='outsideSnapshot'
                    else:kind='missing'
                    report[kind]+=1
                    prior=WORK/'baseline'/n
                    diff[n]=[kind,len(old),H(old),prior.is_file() and norm(prior.read_bytes())==norm(old)]
        except (tarfile.TarError,EOFError,OSError) as exc:
            report['incomplete']=str(exc)
        summary[f.name]=dict(report)
        if diff:details[f.name]=diff
    put(OUT/'archives.json',dict(counts=summary,exceptions=details))
    for k,v in summary.items():
        if set(v)-{'lineBreaks','identical'}:print(k,v)
    print('Archives checked',len(sources))
SCRIPT=re.compile(rb'<script\b[^>]*>.*?</script>',re.S|re.I)
def inventory(name):
    # Retain text and formula sequences locally so comparisons do not require
    # keeping another whole installation of the old site.
    z=zipfile.ZipFile(WORK/'before.zip') if name=='before' else None
    folder=WORK/'baseline' if name=='git' else Path('.')
    root='.next/server/app/'
    def read(n):return z.read(n) if z else (folder/n).read_bytes()
    names=[f for f in z.namelist() if f.startswith(root)] if z else [f.relative_to(folder).as_posix() for f in (folder/root).rglob('*') if f.is_file()]
    routes=json.loads(read('.next/routes-manifest.json'))
    report=dict(pages={},bodies={},redirects=routes['redirects'],dynamic=[q['page'] for q in routes['dynamicRoutes']])
    for n in sorted(names):
        if not n.endswith(('.html','.body')):continue
        route='/'+n[len(root):-5]
        if route=='/index':route='/'
        if route.startswith('/_'):continue
        b=read(n)
        if n.endswith('.body'):
            report['bodies'][route]=[len(b),H(b)]
            continue
        tree=html.fromstring(SCRIPT.sub(b'',b).decode('utf8'),parser=html.HTMLParser(huge_tree=True))
        title=tree.findtext('.//title')
        ids=tree.xpath('//@id')
        headings=tree.xpath('//h1|//h2|//h3|//h4|//h5|//h6')
        controls=tree.xpath('//button|//input|//select|//textarea|//canvas|//video|//audio|//summary|//iframe')
        content=tree.find('.//main')
        if content is None:content=tree.find('.//body')
        if content is None:content=tree
        def clean(t):return ' '.join(t.split())
        def label(e):return clean(e.get('aria-label') or e.get('title') or e.get('name') or e.text_content())[:155]
        maths=content.xpath('.//annotation[@encoding="application/x-tex"]/text()')
        links=sorted(set(tree.xpath('//a/@href|//area/@href')))
        imgs=sorted(set(tree.xpath('//img/@src|//video/@src|//source/@src|//object/@data|//audio/@src|//iframe/@src')))
        missingAlts=tree.xpath('//img[not(@alt)]/@src')
        # Keep mathematical source in sequence, omit KaTeX visual duplication.
        for e in content.xpath('.//span[@class="katex-html"]|.//span[@class="katex-mathml"]//semantics/*[not(self::annotation)]|.//style|.//noscript'):
            e.drop_tree()
        text=clean(content.text_content())
        report['pages'][route]=dict(title=title,ids=ids,headings=[label(h) for h in headings],controls=[c.tag+' '+label(c) for c in controls],links=links,assets=imgs,missingAlts=missingAlts,maths=maths,text=text,canonical=tree.xpath('//link[@rel="canonical"]/@href'),structured=sum(1 for s in re.finditer(b'application/ld\\+json',b)))
        if len(report['pages'])%300==0:print(name,len(report['pages']),route,flush=True)
    print(name,len(report['pages']),len(report['bodies']))
    with gzip.open(WORK/(name+'.json.gz'),'wt',encoding='utf8',compresslevel=4) as fh:json.dump(report,fh,ensure_ascii=False)
def load(name):
    with gzip.open(WORK/(name+'.json.gz'),'rt',encoding='utf8') as fh:return json.load(fh)
if __name__=='__main__':
    for name in sys.argv[1:]:
        if name=='archives':archives()
        else:inventory(name)
