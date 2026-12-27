"""Work as a reader of the published data. Check every statement, named
definition, stage, context, return journey and heading. With --served also
parse each actual response on the release server, including streamed units.
"""
from printed import *
from urllib.parse import urljoin,urlsplit,parse_qs
import concurrent.futures
from lxml import html
from collections import Counter,defaultdict
root=Path('public/research-data')
live='--served'in sys.argv
if live:from crawl import pull,BUILD

def part(url):
    assert url.startswith('/research-data/')
    return read(Path('public'+url))
roles={'proof':'proof-of','argument':'proof-of','discussion':'discussion-of','context':'discussion-of','source':'references'}
def canonical(entry):
    return {k:entry[k]for k in ['id','page','kind','url','title']}
def linkset(items):
    return {a['url']for a in items}
def public(id):
    w=read(root/'work'/(id+'.json'))
    guide=part(w['readingIndex'])
    assert guide['id']==id and guide['version']==w['version']
    data={r['id']:r for f in w['parts']for r in part(f)}
    edges={e['id']:e for f in w['relations']for e in part(f)}
    text={s['id']:s for f in w['textParts']for s in part(f['path'])}
    formal={'theorem','lemma','proposition','corollary','claim'}
    targets={e['target'] for e in edges.values() if e['type']=='proof-of'}
    wanted={r['id']for r in data.values() if r['kind']in formal or
            r['kind']=='definition' and r['origin']!='passage-match'}|targets
    found=[];covered=[];links=Counter();backs=[];jumps=[];markers=set()
    chapters=guide['chapters']
    assert list(chapters)==[s['id']for s in w['chapters']if s['id'] in chapters]
    for slug,c in chapters.items():
        offsets=[]
        for e in c['entries']:
            row=data[e['id']]
            assert canonical(row)==canonical(e) and row['section']==slug
            found.append(e['id'])
            offsets.append(row['offset'])
            if row['kind']in formal:assert e['choices'],e['id']
            titles=[]
            for choice in e['choices']:
                rid=choice['id'];tag=choice['role']
                assert canonical(data[rid])==canonical(choice)
                link=edges[choice['edge']]
                assert link['type']==roles[tag]
                src,tgt=(e['id'],rid)if tag=='source' else (rid,e['id'])
                assert src in link['sources'] and tgt==link['target']
                covered.append(link['id']);links[tag]+=1
                if tag in ('proof','argument') and data[rid]['section']!=slug:
                    jumps.append((link['id'],data[rid]['section']))
                titles.extend(data[rid].get('headings',[]))
            assert titles==e.get('headings',[])
            for h in titles:
                assert h['url'].split('#')[0]==text[slug]['url']
                assert text[slug]['text'].encode('utf-16-le')[2*h['offset']:].decode('utf-16-le').startswith(h['title'])
                markers.add(h['url'])
        assert offsets==sorted(offsets)
        for back in c['returns']:
            assert canonical(data[back['from']['id']])==back['from']
            assert canonical(data[back['subject']['id']])==back['subject']
            edge=edges[back['edge']]
            assert edge['target']==back['subject']['id'] and back['from']['id']in edge['sources']
            backs.append((edge['id'],slug))
    assert Counter(backs)==Counter(jumps)
    assert len(found)==len(set(found)) and set(found)==wanted
    for edge in edges.values():
        if edge['type'] in ('discussion-of','proof-of')and edge['target']in wanted:
            assert edge['id']in covered
    assert set(r['id']for r in data.values()if r['kind']=='proof')=={
        q['id']for c in chapters.values()for r in c['entries']for q in r['choices']if q['role']in ('proof','argument')}
    report={'sha':H(Path('public'+w['readingIndex']).read_bytes()),'entries':len(found),
        'units':len(text),'unitsIndexed':len(chapters),'roles':dict(links),'returns':len(backs),'uniqueHeadings':len(markers)}
    if live:
        api,h,raw=pull(w['readingIndex'])
        assert api==200 and H(raw)==report['sha']
        with concurrent.futures.ThreadPoolExecutor(max_workers=4)as pool:
            pages=list(pool.map(lambda s:page(text[s]['url'],chapters.get(s),id),text))
        resolved={p.pop('url'):set(p.pop('ids'))for p in pages}
        total=0
        for p in pages:
            for href in p.pop('targets'):
                q=urlsplit(href)
                assert q.path in resolved and q.fragment in resolved[q.path],href
                total+=1
        report.update(servedPages=len(pages),resolvedArticleLinks=total,
                      graphLinks=sum(p.get('graphs',0)for p in pages),served=[p for p in pages if p.get('graphs')])
    print(id,report['entries'],links,len(backs),'return routes',len(markers),'heading destinations',flush=True)
    return report
def page(url,c,id):
    status,headers,raw=pull(url)
    assert status==200,(url,status)
    text=re.sub('(?is)<script\\b[^>]*>.*?</script>','',raw.decode())
    ids=set(re.findall(r'\bid="([^"]+)"',text))
    report={'section':url.rsplit('/',1)[1],'url':url,'ids':ids,'targets':[]}
    if not c:
        assert 'ed-argument-index'not in ids,url
        return report
    head=text.split('</header>')
    frag=next(s for s in head if 'id="ed-argument-index"'in s)
    doc=html.fromstring(frag[frag.rfind('<header'):])
    guide,=doc.xpath('.//details[@id="ed-argument-index"]')
    assert guide.find('summary').text in ('Definitions','Statements and proofs')
    def verify(line,topic,targets):
        graph,=line.xpath('.//a[@class="ed-record"]')
        g=urlsplit(graph.get('href'))
        assert g.path=='/discovery' and g.fragment=='index' and parse_qs(g.query)=={'paper':[id],'record':[topic['id']]}
        assert graph.get('aria-label') and '$'not in graph.get('aria-label')
        links=[a for a in line.xpath('.//a') if a!=graph]
        assert all(''.join(a.itertext()).strip() and '$' not in ''.join(a.itertext())for a in links)
        actual=[urljoin(url,a.get('href')) for a in links]
        expected=[url+'#reading-text' if path==url else path for path in targets]
        assert Counter(actual)==Counter(expected),(url,topic['id'],actual,expected)
        report['targets']+=actual
        report['graphs']=report.get('graphs',0)+1
    entries=guide.xpath('.//li[@data-entry]')
    assert [node.get('data-entry')for node in entries]==[r['id']for r in c['entries']]
    for item,row in zip(entries,c['entries']):
        verify(item,row,[row['url'],*sorted(linkset(row['choices'])),*[v['url']for v in row.get('headings',[])]])
    returns=guide.xpath('.//li[@data-return]')
    assert [r.get('data-return')for r in returns]==[v['from']['id']for v in c['returns']]
    for item,target in zip(returns,c['returns']):
        verify(item,target['subject'],[target['subject']['url'],target['from']['url']])
    report['sha']=H(html.tostring(guide))
    return report
if __name__=='__main__':
    works={id:public(id)for id in PAPERS}
    assert sum(r['entries']for r in works.values())==1612
    assert sum(r['returns']for r in works.values())==14
    assert sum(r['unitsIndexed']for r in works.values())==704
    out={'revision':read(root/'manifest.json')['revision'],'works':works}
    if live:out['build']=BUILD
    put(OUT/('reader-served.json'if live else 'reader-routes.json'),out)
