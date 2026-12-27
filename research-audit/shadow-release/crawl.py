"""Crawl only the local production build, including every streamed research unit.

Run once with --collect to save fresh page records. Use --resume only with
the same build ID. The abridged public-path audit is stored beside this file.
"""
from pathlib import Path
from collections import Counter,defaultdict,deque
import argparse,concurrent.futures as futures,gzip,hashlib,http.client,json,os,re,sys,threading,time
from urllib.parse import urlsplit,urljoin,parse_qs,unquote,quote
from lxml import html,etree
from baseline import WORK, OUT, put, H, load
from functools import lru_cache
BASE='http://127.0.0.1:3218'
CANON='https://everythingequation.com'
DOMAINS={'everythingequation.com','www.everythingequation.com','127.0.0.1','localhost'}
BUILD=Path('.next/BUILD_ID').read_text().strip()
SESSION=WORK/('http-'+BUILD)
SESSION.mkdir(exist_ok=True)
LOCAL=threading.local()
def pull(dest,method='GET'):
    assert dest.startswith('/')and not dest.startswith('//')
    uri=quote(dest,safe="/?=&,:-._~%+@!$'()*")
    for attempt in range(3):
        try:
            if not getattr(LOCAL,'http',None):
                LOCAL.http=http.client.HTTPConnection('127.0.0.1',3218,timeout=150)
            conn=LOCAL.http
            conn.request(method,uri,headers={'Connection':'keep-alive','Accept-Encoding':'identity','User-Agent':'LocalEditionReview/1.0'})
            res=conn.getresponse()
            return res.status,dict((k.lower(),v)for k,v in res.getheaders()),res.read()
        except (OSError,http.client.HTTPException):
            if getattr(LOCAL,'http',None):LOCAL.http.close()
            LOCAL.http=None
            if attempt==2:raise
            time.sleep(.1)
def norm(url,path):
    if not url or url.startswith(('mailto:','tel:','data:','blob:','javascript:','urn:')):return
    try:
        p=urlsplit(urljoin(BASE+path,url))
    except ValueError:return
    if p.hostname not in DOMAINS:return
    return unquote(p.path or '/'),unquote(p.fragment)
def compact(values):return ' '.join(' '.join(values).split())
def get_file(path):return SESSION/(H(path.encode())+'.json.gz')
def inspect(path,resume=False):
    cache=get_file(path)
    if resume and cache.exists():return
    status,headers,raw=pull(path)
    value={'path':path,'code':status,'bytes':len(raw),'type':headers.get('content-type'),
           'location':headers.get('location'),'sha':H(raw),'csp':bool(headers.get('content-security-policy'))}
    if status==200 and 'text/html' in str(value['type']):
        text=raw.decode('utf-8')
        scripts=[]
        def drop(m):
            if 'application/ld+json' in m[1]:scripts.append(m[2])
            return ''
        text=re.sub(r'(?si)<script\b([^>]*)>(.*?)</script>',drop,text)
        parser=html.HTMLParser(huge_tree=True,recover=True)
        doc=html.fromstring(text,parser=parser)
        jq=[]
        for i,b in enumerate(scripts):
            try: json.loads(b)
            except Exception as e:jq.append(str(e))
        badparse=[str(e)[:160] for e in parser.error_log if e.level_name=='FATAL']
        req=doc.xpath('//a/@href|//area/@href')
        medias=doc.xpath('//img/@src|//video/@src|//video/@poster|//source/@src|//object/@data|//audio/@src|//iframe/@src|//track/@src|//link[@rel="stylesheet"]/@href|//link[@rel="icon"]/@href|//link[@rel="preload"]/@href')
        medias+=re.findall(r'<script\b[^>]*\bsrc="([^"]+)"',raw.decode('utf-8'),re.I)
        for srcset in doc.xpath('//img/@srcset|//source/@srcset'):
            if srcset.startswith('data:'):continue
            medias.extend(it.split()[0]for it in srcset.split(',') if it.split())
        ids=doc.xpath('//@id')
        if path.startswith('/research/'):
            # Record the actual hierarchy. An extra wrapper distinguishes the
            # ordinary reader from streamed chapters that put controls side by side.
            for root in doc.xpath('//article[@class="ed-reader"]/header'):
                buttons=root.xpath('./details/summary|./div/details[@class="ed-arguments"]/summary')
                value['readerHeader']={
                    'streamed':bool(doc.xpath('//details[@class="rv-menu-details"]')),
                    'controls':[[b.getparent().getparent().tag,
                                 b.getparent().get('class','contents'),
                                 compact(b.itertext())]for b in buttons],
                    'direct':len(root.xpath('./details')),
                    'guides':len(root.xpath('.//details[@id="ed-argument-index"]')),
                    'heading':compact(root.xpath('./h1//text()'))}
        eq=doc.xpath('//annotation[@encoding="application/x-tex"]/text()')
        title=compact(doc.xpath('//title[not(ancestor::svg)]/text()'))
        value.update(ids=sorted(set(ids+doc.xpath('//a/@name'))),
          repeated=[k for k,v in Counter(ids).items()if v>1],
          title=title,desc=doc.xpath('//meta[@name="description"]/@content'),
          canonical=doc.xpath('//link[@rel="canonical"]/@href'),
          robots=doc.xpath('//meta[@name="robots"]/@content'),
          jsonld=len(scripts),jsonErrors=jq,parseErrors=badparse,
          lang=doc.get('lang'),h1=len(doc.xpath('//h1')),main=len(doc.xpath('//main')),
          unnamed=doc.xpath('//img[not(@alt)]/@src'),
          blank=len(doc.xpath('//a[not(@href)]//text()')),
          href=sorted(set(req)),hrefCount=len(req),assets=sorted(set(medias)),
          maths=len(eq),eqHash=H('\n'.join(eq).encode()),
          katexErrors=doc.xpath('//*[contains(concat(" ",@class," ")," katex-error ")]/@title'),
          replacements=text.count('\ufffd'))
    data=gzip.compress(json.dumps(value,ensure_ascii=False).encode('utf8'),compresslevel=3,mtime=0)
    cache.write_bytes(data)

def read(path):
    return json.loads(gzip.decompress(get_file(path).read_bytes()))
def inventory():
    code,headers,body=pull('/sitemap.xml')
    assert code==200
    pageurls=etree.fromstring(body).xpath('//*[local-name()="loc"]/text()')
    listed=[norm(url,'/')[0]for url in pageurls]
    assert len(listed)==len(set(listed))
    static=['/'+x.relative_to('.next/server/app').as_posix()[:-5] for x in Path('.next/server/app').rglob('*.html')]
    static={('/' if x=='/index'else x)for x in static if not x.startswith('/_')}
    redirects=json.loads(Path('.next/routes-manifest.json').read_bytes())['redirects']
    aliases={r['source']:r['destination']for r in redirects if ':' not in r['source']}
    old={k for tab in map(load,['git','before'])for k in tab['pages']}
    return set(listed),static,aliases,old

def collect(resume):
    sitemap,static,aliases,old=inventory()
    paths=sorted(sitemap|static|set(aliases)|old)
    start=time.time()
    with futures.ThreadPoolExecutor(max_workers=4)as pool:
        for i,_ in enumerate(pool.map(lambda path:inspect(path,resume),paths)):
            if i%250==0:print(i,'/',len(paths),paths[i],round(time.time()-start,2),flush=True)
    print('Saved',len(paths),BUILD,flush=True)

def pathsafe(base,path):
    # Return exact public path only. Never request a route outside the release.
    path=path.lstrip('/')
    return bool(path and '..'not in path.split('/')and '\\'not in path and ':' not in path and (base/path).is_file())

def head(dest):
    try:
        code,h,_=pull(dest,'HEAD')
        return dest,code,h.get('content-length','')
    except Exception as e:return dest,0,str(e)

@lru_cache(maxsize=5000)
def pdfpages(path):
    import pymupdf
    if not pathsafe(Path('public'),path):return 0
    with pymupdf.open(Path('public')/path.lstrip('/'))as p:return p.page_count

def review(label,check_http):
    sitemap,static,aliases,old=inventory()
    pages={path:read(path)for path in sorted(sitemap|static|old)}
    redirects={k:read(k)for k in aliases}
    diag=defaultdict(list)
    for src,dst in aliases.items():
        r=redirects[src]
        if r['code']not in (301,302,307,308)or norm(r['location'],src)!=(dst,''):diag['redirect'].append([src,dst,r])
    ids={k:set(p.get('ids',[]))for k,p in pages.items()}
    counts=Counter()
    neighbours=defaultdict(set)
    broken=defaultdict(set)
    resources=set()
    assets=defaultdict(set)
    fragments=set()
    pdfsets=set()
    outbound=set()
    def examine(url,path,kind,legacy=False):
        out=norm(url,path)
        if not out:
            if url:outbound.add(urlsplit(url).hostname)
            return
        target,hash=out
        if target=='/_next/image':
            value=parse_qs(urlsplit(url).query).get('url',[''])[0]
            if value.startswith('/'):target=unquote(value)
            else:return
        target=target.rstrip('/')or '/'
        if not legacy:counts[kind]+=1
        if target in aliases:
            if not legacy:counts['aliasLinks']+=1
            target=aliases[target]
        if target in pages:
            if kind=='href'and not legacy:neighbours[path].add(target)
            if hash:
                if not legacy:counts['fragmentInstances']+=1
                anchor=hash.split(':~:')[0]
                if anchor and anchor not in ids[target]:
                    broken[(('legacyFragment'if legacy else 'fragment'),target,hash)].add(path)
                elif not legacy:fragments.add((target,anchor))
            return
        if target.lower().endswith('.pdf')and hash and re.fullmatch(r'page=\d+',hash):
            pdfsets.add(target)
            if not 1<=int(hash.split('=')[1])<=pdfpages(target):
                broken[('pdfPage',target,hash)].add(path)
        resources.add(target)
        assets[target].add(path)
    for path,p in pages.items():
        if p['code']!=200 or not p.get('type','').startswith('text/html'):
            diag['response'].append([path,p['code'],p.get('type'),p.get('location')])
            continue
        for k in ('jsonErrors','parseErrors','unnamed','katexErrors','repeated','replacements'):
            if p.get(k):diag[k].append([path,p[k]])
        if not p['title']:diag['title'].append(path)
        if len(p.get('desc',[]))!=1 or not any(p.get('desc',[])):diag['description'].append(path)
        if not p.get('lang'):diag['lang'].append(path)
        if not p['csp']:diag['noCsp'].append(path)
        if p['h1']!=1:diag['h1'].append([path,p['h1']])
        if p['main']!=1:diag['main'].append([path,p['main']])
        if p['canonical']!=[CANON+path]and not(path=='/' and p['canonical']==[CANON]):diag['canonical'].append([path,p['canonical']])
        if any('noindex' in t for t in p['robots']) and path in sitemap:diag['unindexed'].append(path)
        counts.update({'maths':p['maths'],'linksWithRepetition':p['hrefCount'],'pageBytes':p['bytes'],'ids':len(ids[path]),'jsonld':p['jsonld']})
        for k in ('href','assets'):
            for href in p[k]:examine(href,path,k)
    q=deque(['/']);reach={'/'};dist={'/':0}
    while q:
        path=q.popleft()
        for to in neighbours[path]-reach:
            reach.add(to);q.append(to);dist[to]=dist[path]+1
    for tab in ('git','before'):
        data=load(tab)
        for path,p in data['pages'].items():
            if path in pages:
                missing=set(p['ids'])-ids[path]
                if missing:diag['lostIds-'+tab].append([path,sorted(missing)])
            for k in ('links','assets'):
                for value in p[k]:
                    if k=='assets' and value.startswith('/_next/static/'):continue
                    if k=='links' and not '#'in value:continue
                    examine(value,path,k,legacy=True)
        del data
    # Every direct string URL in the publication graph and public manifests.
    def references(x,path):
        if isinstance(x,str):
            if x.startswith(('/','https://everythingequation.com/','https://www.everythingequation.com/'))and len(x)<2048 and '\n' not in x and not x.startswith('//')and not ' ' in x:
                examine(x,path,'machine')
        elif isinstance(x,dict):
            for v in x.values():references(v,path)
        elif isinstance(x,list):
            for v in x:references(v,path)
    for f in Path('.next/server/app').rglob('*.json.body'):
        path='/'+f.relative_to('.next/server/app').as_posix()[:-5]
        references(json.loads(f.read_bytes()),path)
        resources.add(path)
    for name in ('papers','connections','discoveries','migrations'):
        path='/research-data/'+name+'.jsonl'
        with Path('public'+path).open('rb')as f:
            for line in f:
                r=json.loads(line)
                if name=='connections':
                    for pin in r['evidence']:examine(pin['url'],path,'edge')
                    for pin in r.get('locators',[]):examine(pin['url'],path,'edge')
                elif name=='migrations':examine(r['originalUrl'],path,'migration')
                else:references(r,path)
    catalogue=json.loads(Path('public/research-data/catalog.json').read_bytes())
    graph_ids=set()
    for work in catalogue['works']:
        path=work['index'];entry=json.loads(Path('public'+path).read_bytes())
        resources.add(path)
        for r in entry['records']:
            examine(r['url'],path,'record')
            graph_ids.add(r['id'])
        for row in entry['chapters']:examine(row['url'],path,'chapter')
        if entry.get('readingIndex'):
            index=entry['readingIndex']
            resources.add(index)
            references(json.loads(Path('public'+index).read_bytes()),index)
    manifest=json.loads(Path('public/research-data/manifest.json').read_bytes())
    resources.update('/research-data/'+file for file in manifest['files'])
    formatting=json.loads((OUT/'format-records.json').read_bytes())
    assert not formatting['errors'] and formatting['counts']['records']==len(graph_ids)
    for url,subjects in formatting['internal']:
        for rid in subjects:
            assert rid in graph_ids
            examine(url,rid,'recordLink')
    for path in list(resources):
        if not path.endswith('.css'):continue
        if path.startswith('/_next/static/'):file=Path('.next')/path[len('/_next/'):]
        elif pathsafe(Path('public'),path):file=Path('public'+path)
        else:continue
        assert file.is_file() and '..'not in file.parts
        # A quoted data URL can contain spaces, parentheses and its own
        # url(%23filter) reference. Validate that reference in the embedded
        # drawing and never request it as a path next to the stylesheet.
        token=r'''url\(\s*(?:"((?:[^"\\]|\\.)*)"|'((?:[^'\\]|\\.)*)'|([^()'"\s]+))\s*\)'''
        for parts in re.findall(token,file.read_text(encoding='utf-8')):
            string=next((s for s in parts if s),'')
            if string.startswith('data:image/svg+xml,'):
                source=unquote(string.split(',',1)[1])
                doc=etree.fromstring(source.encode(),parser=etree.XMLParser(resolve_entities=False,no_network=True))
                names=set(doc.xpath('//@id'))
                referencesInSvg=re.findall(r'url\(#([^)]+)\)',source)
                assert set(referencesInSvg)<=names,(path,referencesInSvg,names)
                counts['svgInCSS']+=1
                counts['svgReferencesInCSS']+=len(referencesInSvg)
            else:examine(string,path,'css')
    quoted=Counter()
    if check_http:
        with futures.ThreadPoolExecutor(max_workers=6)as pool:
            for i,(dest,code,length)in enumerate(pool.map(head,sorted(resources)),1):
                if i%4000==0:print('Checked',i,'of',len(resources),'local assets',flush=True)
                quoted[code]+=1
                if code!=200:
                    broken[('resource-'+str(code),dest,'')].update(assets[dest]or['manifest'])
    for (kind,path,fragment),src in sorted(broken.items()):
        diag[kind].append({'target':path+('#'+fragment if fragment else ''),'examples':sorted(src)[:4],'count':len(src)})
    for key,rows in [('unreachable',set(pages)-reach),('absentFromSitemap',set(static)-sitemap)]:
        if rows:diag[key]=sorted(rows)
    pagesums=[dict(path=path,bytes=x['bytes'],math=x.get('maths',0),tex=x.get('eqHash'),anchors=len(ids[path]),sha256=x['sha'],hops=dist.get(path))for path,x in pages.items()]
    counts.update({'reachable':len(reach),'pages':len(pages),'sitemap':len(sitemap),'staticHTML':len(static),'redirects':len(aliases),
      'uniqueLiveFragments':len(fragments),'distinctResources':len(resources),'pdfsWithPageReferences':len(pdfsets)})
    detail={'build':BUILD,'revision':manifest['revision'],'scope':'Loopback only. External hosts and third-party links are not contacted. URLs with a query are checked at route level. Interactive behaviour is tested separately.',
            'counts':counts,'assetsByStatus':quoted,'issueCounts':{k:len(v)for k,v in diag.items()},'issues':diag}
    put(OUT/(label+'.http.json'),detail)
    put(OUT/(label+'.routes.json'),pagesums)
    print(counts,quoted)
    print('investigate',detail['issueCounts'])
    for key,items in sorted(diag.items()):
        if items:print(key,str(items[:1])[:132])
if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('name',nargs='?',default='final')
    parser.add_argument('--collect',action='store_true')
    parser.add_argument('--resume',action='store_true')
    parser.add_argument('--no-head',action='store_true')
    args=parser.parse_args()
    if args.collect or args.resume:collect(args.resume)
    review(args.name,not args.no_head)
