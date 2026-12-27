"""Compare every table record and its numbered aliases with an independent
HTML parse. Keep cell-level hashes, source pages, locators and group extents.
The PDF-to-article side of this comparison is in columns.py.
"""
from pathlib import Path
import collections, gzip, hashlib, json, sys
from lxml import html

E = Path('content/research-editions')
P = Path('public/research-data')
here = Path(__file__).resolve().parent
preview = '--preview' in sys.argv
papers = ['arithmetic-spectral-bridge','heat-ratio-law','reflective-mathematics','sounding-the-source','two-geometries']
summary = {}

def read(p):
    return json.loads(p.read_bytes())
def digest(x):
    return hashlib.sha256(json.dumps(x,ensure_ascii=False,sort_keys=True,separators=(',',':')).encode()).hexdigest()
def chapter(id,slug):
    p = E/id/(slug+'.html')
    raw = p.read_bytes() if p.exists() else gzip.decompress(p.with_suffix('.html.gz').read_bytes())
    return html.fragment_fromstring(raw.decode(),create_parent='article',parser=html.HTMLParser(huge_tree=True))
def body(node):
    if node.get('class')=='sr-only':return ''
    if node.get('class')=='katex':
        [tex]=node.xpath('.//annotation[@encoding="application/x-tex"]/text()')
        return '$'+tex+'$'
    return (node.text or '')+''.join(body(c)+(c.tail or '') for c in node)
def cell(c):
    value=body(c).replace('\xa0',' ').strip()
    out={'text':value}
    if c.tag=='th':
        out['scope']=c.attrib['scope']
    if 'colspan' in c.attrib:out['colSpan']=int(c.get('colspan'))
    if 'rowspan' in c.attrib:out['rowSpan']=int(c.get('rowspan'))
    return out
def row(r):
    out={'cells':[cell(c) for c in r.xpath('./td|./th')]}
    if 'data-loop-depth' in r.attrib:out['depth']=int(r.get('data-loop-depth'))
    return out
def verify(id):
    if preview:
        records=read(Path('tmp/shadow-browser')/(id+'-grid.json'))
    else:
        allrows=(r for f in (P/'records'/id).glob('*.json') for r in read(f))
        records=[r for r in allrows if 'grid'in r or r['kind']=='table' or r['kind']=='equation' and '\t' in r['text']]
    mapped=collections.defaultdict(list)
    for r in records:mapped[r['section']].append(r)
    counts=collections.Counter()
    evidence=[]
    chapters=read(E/id/'chapters.json')
    for ch in chapters:
        slug=ch['slug']
        if slug not in mapped:continue
        page=chapter(id,slug)
        unique=set()
        for r in sorted(mapped.pop(slug),key=lambda r:r['id']):
            anchor=r['url'].split('#')[1]
            [node]=page.xpath('//*[@id=$x]',x=anchor)
            if r['kind']=='equation':node=node.getparent()
            [table]=node.xpath('.//table')
            assert r['page']==int(node.attrib['data-source-page'])
            groups=[{'tag':g.tag,'rows':[row(tr) for tr in g.xpath('./tr')]}for g in table]
            grid=r['grid']
            if grid['groups']!=groups:
                for got,want in zip(grid['groups'],groups):
                    for x,y in zip(got['rows'],want['rows']):
                        if x!=y:print(r['id'],str(x)[:600],str(y)[:600]);break
                raise AssertionError((r['id'],'grid mismatch'))
            assert not grid.get('before')
            foot=node.xpath('./figcaption|.//span[@class="eq-nos"]')
            tail=body(foot[0]).strip() if foot else ''
            assert tail==grid.get('after','').strip(),(r['id'],tail,grid.get('after'))
            cells=[c for g in groups for a in g['rows']for c in a['cells']]
            assert r['text'].endswith(tail)
            if r['kind']=='table':
                assert table not in unique
                unique.add(table)
                counts.update(tables=1,algorithms=int('ed-program'==table.get('class')),cells=len(cells),
                     headers=sum('scope'in c for c in cells),blank=sum(not c['text'] for c in cells),
                     rowSpans=sum('rowSpan'in c for c in cells),colSpans=sum('colSpan'in c for c in cells),
                     groups=len(groups),rows=sum(len(g['rows']) for g in groups))
            else:
                assert r['kind']=='equation' and tail=='('+r['number']+')'
                match=[t for t in records if t['kind']=='table' and t['section']==slug and t['offset']==r['offset'] and t['text']==r['text']]
                assert len(match)==1 and r['parent']==match[0]['id'],r['id']
                counts['alsoNumbered']+=1
            evidence.append({'id':r['id'],'url':r['url'],'page':r['page'],'cells':len(cells),'sha256':digest(grid)})
        assert unique==set(page.xpath('.//table')),slug
    assert not mapped
    print(id,dict(counts))
    summary[id]={'counts':dict(counts),'records':evidence}
for p in papers:verify(p)
counts=sum((collections.Counter(t['counts'])for t in summary.values()),collections.Counter())
assert counts['tables']==340 and counts['alsoNumbered']==3 and counts['algorithms']==1
print(dict(counts))
if not preview:
    (here/'table-records.json').write_text(json.dumps({'counts':dict(counts),'papers':summary},indent=2,ensure_ascii=False)+'\n',encoding='utf8')
