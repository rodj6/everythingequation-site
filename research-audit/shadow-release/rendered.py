"""Read actual on-site HTML. Extract visible text, MathML, controls and links
independently from the edition JSON and compiler comparison reports."""
from printed import *
from lxml import html
from html import unescape

def extract(id,ch,raw):
    slug=ch['slug']
    page=ch['firstPage']
    tree=html.fragment_fromstring(raw.decode('utf8'),create_parent='article',parser=html.HTMLParser(huge_tree=True))
    assert not tree.xpath('.//*[contains(@class,"katex-error") or self::merror]')
    links=[];imgs=[];marks=[];math=[];texts=defaultdict(list);features=Counter()
    def emit(v):
        if v:texts[page].append(v)
    def visit(node,display=False):
        nonlocal page
        tag=node.tag
        cls=node.get('class','')
        if tag in ('nav','script','noscript','style') or cls=='sr-only':return
        if node.get('data-source-page'):
            page=int(node.get('data-source-page'))
        if node.get('id'):
            marks.append((page,node.get('id'),tag,cls))
        if tag=='img':
            imgs.append((page,node.get('src'),node.get('alt')))
            return
        if tag=='a':links.append((page,node.get('href')))
        if tag in ('table','td','th','tr','li','blockquote','figcaption','sup','pre','h3','h4'):features[tag]+=1
        if cls in ('edition-result','edition-proof','ed-qed','ed-page','ed-open','edition-formula','eq-nos'):features[cls]+=1
        if cls=='edition-formula' or cls=='katex-display':display=True
        if cls=='katex':
            annotation=node.find('.//annotation')
            assert annotation is not None and annotation.get('encoding')=='application/x-tex',(id,slug,page)
            tex=annotation.text
            mml=node.find('.//semantics')
            mml.remove(annotation)
            visible=''.join(mml.itertext())
            math.append((page,display,tex,visible))
            emit(visible)
            return
        if node.get('aria-hidden')=='true':return
        if tag in ('h3','h4','p','th','td','li','figcaption','pre','div','small'): emit('\n')
        emit(node.text)
        for child in node:
            visit(child,display)
            emit(child.tail)
        if tag in ('h3','h4','p','th','td','li','figcaption','pre','div','small'): emit('\n')
    emit((ch.get('number') or '')+' '+ch['title']+'\n')
    visit(tree)
    return dict(slug=slug,start=ch['firstPage'],end=ch['lastPage'],group=ch.get('partGroup'),title=ch['title'],html=H(raw),text={k:''.join(v) for k,v in texts.items()},links=links,marks=marks,math=math,images=imgs,features=features)

def inventory(id):
    folder=ED/id
    units=read(folder/'chapters.json')
    dest=WORK/(id+'.web.json.gz')
    prior={q['slug']:q for q in read(dest)} if dest.exists() and '--fresh' not in sys.argv else {}
    results=[]
    for i,c in enumerate(units):
        slug=c['slug']
        file=folder/(slug+'.html')
        raw=file.read_bytes() if file.exists() else gzip.decompress((folder/(slug+'.html.gz')).read_bytes())
        row=prior.get(slug)
        if not row or row['html']!=H(raw) or c['title']!=row['title'] or c['firstPage']!=row['start'] or c['lastPage']!=row['end']:
            row=extract(id,c,raw)
        results.append(row)
        if i%150==149:print(id,i+1,flush=True)
    with gzip.open(dest,'wt',encoding='utf8',compresslevel=3) as w:json.dump(results,w,ensure_ascii=False,separators=(',',':'))
    print(id,len(units),sum(len(u['math']) for u in results),'expressions',sum(len(u['links']) for u in results),'links',flush=True)
if __name__=='__main__':
    for id in [s for s in sys.argv[1:] if s in PAPERS] or PAPERS:inventory(id)
