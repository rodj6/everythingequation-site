"""Cross-check every physical sheet against live edition files.

Use PDF operators and the raw and visual orders from Poppler. Compare
extended runs within a PDF operator against local page text in the DOM,
allowing inline styles, line-end splits and moved floats. Track nearby matches
separately. This annotation-independent test complements full replay through
pdfTeX. It cannot prove that two mathematical expressions mean the same thing.
"""
from printed import *
LATIN=re.compile('[^a-z0-9]')
def fold(s):
    return LATIN.sub('',unicodedata.normalize('NFKD',clean(s).casefold()))
def key(s):
    return re.sub('[^a-z]','',fold(s))
def bindings(pages,units,id):
    """A formal destination outside the declared physical sheet is an issue.
    The page number printed on a book's body pages is 34 lower."""
    marks=defaultdict(list)
    for u in units:
        for page,slug,tag,cls in u['marks']:marks[page].append((slug,u['slug'],tag,cls))
    dests=defaultdict(list)
    for p in pages:
        for n in p['dest']:
            dests[p['number']].append(n)
    return marks,dests
def nums(rows):
    return Counter(x.split('.')[0] for x in rows)
def front(id):
    body = (PUB/id/'article.md').read_text('utf8')
    locations = re.findall(r'^\[Web edition\]\(/research/[^/]+/([a-z0-9-]+)\)',body,re.M)
    assert locations == [c['slug'] for c in read(ED/id/'chapters.json')]
    parts = re.split('^## ',body,flags=re.M)
    # Printed order places author immediately after subtitle. On the site
    # the programme line comes between them in both overview and Markdown.
    lead=parts[0].split('\n\n')
    lead.sort(key=lambda s: int(s.startswith('The Rodgers Programme')))
    return '\n'.join(lead),{x:b.splitlines()[0] for x,b in zip(locations,parts[1:])},' '.join(parts[1].partition('### Contents\n')[1:])
def interpret(id, n, x, y, t, figs):
    for k,v in figs.items():
        if v['page'] != n or not v.get('region'): continue
        a,b,c,d = v['region']
        if a-4<=x<=c+4 and b-4<=y<=d+4: return 'drawing '+k
    if id=='two-geometries' and n==11 and 176<=x<=436 and 68<=y<=167: return 'drawing figure-3'
    if id=='reflective-mathematics':
        if n==10 and t=='(continued)':return 'repeated contents heading'
        if (n,t) in [(867,'2max'),(970,'fit44'),(975,'fit9+'),(2158,'1dir'),(2588,'fit44'),(2588,'fit9+')]:return 'opposite reading order for superscript and subscript'
    return None
def covered(id):
    pub=read(WORK/(id+'.printed.json.gz'))
    units=read(WORK/(id+'.web.json.gz'))
    pdf=pub['pdf']
    assert pdf==H(source(id).read_bytes())==H((PUB/id/'paper.pdf').read_bytes())
    pages=pub['pages']
    web=defaultdict(list);eqs=defaultdict(list);urls=defaultdict(list);images=defaultdict(list)
    links=defaultdict(list);unitRows=[]
    metadata=next(q for q in read(ED/'catalog.json') if q['id']==id)
    book=id=='reflective-mathematics'
    first=2 if id in ['heat-ratio-law','arithmetic-spectral-bridge'] else 1
    preamble, titles, contents=front(id)
    assert all(metadata[f] in preamble for f in ('title','author','doi'))
    figures=AUD/id/'figures.json'
    figs=read(figures) if figures.exists() else {}
    if not book:
        web[1].append(preamble)
        web[first].append(contents)
    if first==2:
        urls[1].append('overview')
    for u in units:
        for p in range(u['start'],u['end']+1):urls[p].append(u['slug'])
        if book and u['slug'].startswith(('part-','chapter-','appendix-')):web[u['start']].append(titles[u['slug']])
        for p,t in u['text'].items():web[int(p)].append(t)
        for p,display,t,mml in u['math']:eqs[p].append((display,t))
        for p,link in u['links']:links[p].append(link)
        for p,path,alt in u['images']:
            assert alt and Path('public'+path).is_file()
            images[p].append([path,alt])
        unitRows.append(dict(slug=u['slug'],group=u['group'],title=u['title'],first=u['start'],last=u['end'],sha256=u['html'],expressions=len(u['math']),displays=sum(a[1] for a in u['math']),links=len(u['links']),features=u['features']))
    marks,dests=bindings(pages,units,id)
    present={p:fold(' '.join(v)) for p,v in web.items()}
    letters={p:key(' '.join(v)) for p,v in web.items()}
    expressions=read(WORK/'fresh/tmp/pdfmath-cache/build'/(id+'.ledger.json')) if id!='two-geometries' else None
    fragments=defaultdict(list)
    for f in (expressions or {}).get('formulas',[]):fragments[f['page']].append(f)
    outstanding=defaultdict(list)
    rows=[]; matches=Counter()
    bottom=727 if book else 779 if first==2 else 737 if id=='sounding-the-source' else 733
    for p in pages:
        n=p['number'];m=marks[n];a=dests[n]
        nearby=''.join(present.get(x,'') for x in range(n-1,n+2))
        words=''.join(letters.get(x,'') for x in range(n-1,n+2))
        stats=Counter();review=Counter()
        for font,sz,x,y,x1,y1,t in p['glyphs']:
            if y<58 and n>1 or y>=bottom:continue
            plain=fold(t)
            if not plain:continue
            if len(plain)<4 or len(key(plain))<2:
                stats['short']+=1
                continue
            if plain in present.get(n,''):kind='local'
            elif plain in nearby:kind='near'
            elif len(key(plain))>=4 and key(plain) in words:kind='letters'
            else:
                why=interpret(id,n,x,y,t,figs)
                if why:
                    kind='accounted'
                    review[why]+=1
                else:
                    kind='check'
                    outstanding[n].append([round(x),round(y),font,t[:360]])
            stats[kind]+=1
        matches.update(stats)
        t=nums(a)
        forms=[k for k,s,tag,cls in m if cls=='edition-result']
        pageLabels=[k for k,s,tag,cls in m if re.fullmatch('eq-(?:[A-Z0-9.]+|L?star)',k)]
        marked=[k for k,s,tag,cls in m if k.startswith(('table-','figure-','ref-'))]
        assert urls[n],(n,'no unit')
        rows.append(dict(page=n,units=urls[n],popplerSHA=H(p['layout'].encode()),rawSHA=H(p['raw'].encode()),traceSHA=H(json.dumps(p['glyphs'],ensure_ascii=False).encode()),webSHA=H(''.join(web[n]).encode()),pdfChars=sum(len(x[-1]) for x in p['glyphs']),runs=stats,pdfTargets=t,sourceLinks=len(p['links']),webLinks=len(links[n]),results=forms,proofs=sum(cls=='edition-proof' for k,s,tag,cls in m),equations=pageLabels,other=marked,printedFragments=len(fragments[n]) if expressions else None,expressions=len(eqs[n]),displays=sum(x[0] for x in eqs[n]),texSHA=H(json.dumps(eqs[n],ensure_ascii=False).encode()),images=len(images[n])))
        if review:rows[-1]['reviewedRuns']=review
    report=dict(paper=id,pdfSHA256=pdf,metadata=pub['meta'],pages=len(pages),toc=len(pub['toc']),runCounts=matches,chapters=unitRows,coverage=rows)
    put(OUT/(id+'.pages.json'),report)
    put(WORK/(id+'.inspect.json'),outstanding)
    print(id,len(rows),'pages',len(units),'units',dict(matches),'sheets flagged',len(outstanding),flush=True)
    for kind,fn in [('theorem',lambda r:len(r['results'])),('equation',lambda r:len(r['equations'])),('cite',lambda r:sum(x.startswith('ref-') for x in r['other'])),('figure',lambda r:len([x for x in r['other'] if re.match('figure-[A-Z0-9]',x)])),('table',lambda r:sum(x=='table-p2558' or bool(re.match('table-[A-Z0-9]',x)) for x in r['other']))]:
        diff=[(r['page'],r['pdfTargets'].get(kind,0)+(r['pdfTargets'].get('AMS',0) if kind=='equation' else 0),fn(r)) for r in rows]
        print(kind,sum(q[1] for q in diff),sum(q[2] for q in diff),[q for q in diff if q[1]!=q[2]][:12])
if __name__=='__main__':
    for id in sys.argv[1:] or PAPERS:covered(id)
