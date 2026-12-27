"""Reconcile annotation destinations, per-page links and printed numbering.
No dependency on transcription link maps. Page locations count from the cover.
"""
from printed import *
from urllib.parse import unquote,urlsplit
def normalize(s):
    return unquote(str(s)).replace('http://','https://').replace('dx.doi.org','doi.org').replace('https://www.everythingequation.com/observatory/','/observatory/').rstrip('/')
SPECIAL={
    'arithmetic-spectral-bridge':{'appendix.122':'appendix-b','appendix.124':'appendix-c','section*.133':'contributions','section*.135':'references'},
    'heat-ratio-law':{'section*.148':'contributions','section*.151':'references'},
    'sounding-the-source':{'section*.26':'references'},
    'two-geometries':{'section*.7':'contributions','section*.8':'references'},
    'reflective-mathematics':{
        'chapter*.1':'abstract','chapter*.2':'preface','chapter*.3':'guide-to-the-monograph','chapter*.4':'mathematical-conventions','chapter*.5':'at-a-glance','chapter*.7':'using-the-technical-appendices',
        'section*.623':'appendix-a','section*.661':'subject-index','appendix*.645':'references','appendix*.646':'notation-index','appendix*.659':'principal-results',
        'section*.660':'principal-results#p-2637',
    },
}
# In chapter 31 the author gives some proof openings a second, unnumbered
# PDF section name. The printed proof headings were checked by position.
for serial,chapter,num in [
    (385,2,4),(389,2,5),(394,2,6),(411,4,1),(431,6,1),(449,7,1),
    (460,7,4),(465,7,5),(475,7,8),(486,8,2),(509,10,1),(530,12,1),
    (537,12,2),(539,13,1),(543,13,2),(546,14,1),(552,14,2),(557,14,3),
]:
    SPECIAL['reflective-mathematics'][f'section*.{serial}']=f'section-31-{chapter}#proof'+(f'-{num}' if num!=1 else '')
def verify(id):
    pub=read(WORK/(id+'.printed.json.gz'))
    units=read(WORK/(id+'.web.json.gz'))
    pages=pub['pages']
    book=id=='reflective-mathematics'
    seq=id in list(PAPERS)[:2]
    prefix='/research/'+id+'/'
    marks=defaultdict(list); destinations={};endpoints={}; ids={}
    hrefs=defaultdict(set)
    for u in units:
        base=prefix+u['slug']
        endpoints[base]=u['start']
        for n,key,tag,css in u['marks']:
            full=base+'#'+key
            assert full not in endpoints,full
            endpoints[full]=n
            marks[n].append((key,full,css))
            ids.setdefault(key,[]).append(full)
        for n,href in u['links']:
            hrefs[n].add(normalize(href))
    # The citation URL, author URL and table of contents live on the overview.
    entry=next(p for p in read(ED/'catalog.json') if p['id']==id)
    if not book:
        hrefs[1].add('https://doi.org/'+entry['doi'])
        hrefs[1].add('https://www.everythingequation.com')
    if id=='two-geometries' or seq:
        hrefs[2 if seq else 1].update(prefix+u['slug'] for u in units)
    for p in pages:
        for k in p['dest']:
            assert k not in destinations
            destinations[k]=p['number']
    for s in hrefs.values():
        for url in s:
            if url.startswith(prefix):assert url in endpoints,url
    issues=[]; mismatch=[]; indexes=[]; bound=defaultdict(Counter); problems=[]; shifts=[]; printed_only=[]
    seen=Counter(); other=Counter(); sample=defaultdict(list)
    for p in pages:
        n=p['number']
        def bind(k,url):
            if url not in endpoints or endpoints[url]!=n:
                if book and k.startswith(('section.','subsection.','section*.')) and endpoints.get(url)==n+1 and p['dest'][k][1]>=590:
                    shifts.append([k,n,p['dest'][k],url,n+1])
                else:
                    problems.append([n,k,url,endpoints.get(url)])
                    return
            bound[n][k]=url
            indexes.append([k,n,url])
        for kind,select in [
           ('theorem',lambda k,c:c=='edition-result'),
           ('equation',lambda k,c:re.fullmatch(r'eq-(?:[A-Z0-9.]+|L?star)',k)),
           ('figure',lambda k,c:re.match('figure-[A-Z0-9]',k)),
           ('table',lambda k,c:re.match('table-[A-Z0-9]',k) or k=='table-p2558'),
           ('cite',lambda k,c:k.startswith('ref-')),
        ]:
            order=[key for key in p['dest'] if key.startswith(kind+'.') or kind=='equation' and key.startswith('AMS.')]
            order.sort(key=lambda key:tuple(reversed(p['dest'][key])))
            actual=[(k,u) for k,u,c in marks[n] if select(k,c)]
            if book and n in (1888,1920) and kind=='equation':
                # Printed (2) beside the virtual commutant and (1) beside
                # the pair of ideal tests have no named PDF destinations.
                section,label=(2,'2') if n==1888 else (5,'1')
                native=prefix+f'section-31-{section}#eq-{label}'
                assert not order and actual==[('eq-'+label,native)]
                assert '('+label+')' in re.sub(r'\s+','',p['raw'])
                printed_only.append(dict(sheet=n,tag=label,route=native))
                continue
            if len(order)!=len(actual):mismatch.append([n,kind,order,[k for k,u in actual]])
            for key,(k,u) in zip(order,actual):
                if not seq and kind!='cite' and key.startswith(kind+'.') and '.caption.' not in key and k!='table-p2558':
                    if k.partition('-')[2]!=key.partition('.')[2]:
                        mismatch.append([n,kind,key,k])
                        alternatives=[j for j,w in actual if j.partition('-')[2]==key.partition('.')[2]]
                        if not alternatives:continue
                        k=alternatives[0];u=next(w for j,w in actual if j==k)
                bind(key,u)
        for name in p['dest']:
            if name in bound[n]:continue
            if name in SPECIAL[id]:
                bind(name,prefix+SPECIAL[id][name])
                continue
            family,_,suffix=name.partition('.')
            if book and family=='section*' and 'at-section-'+suffix in ids:
                bind(name,ids['at-section-'+suffix][0])
                continue
            if family=='page' and book:
                if suffix.isdigit() and 'p-'+suffix in ids:bind(name,ids['p-'+suffix][0])
            if family in ('part','chapter','section','appendix','subsection') and not seq:
                key=family+'-'+suffix.lower().replace('.','-')
                if family=='subsection':key='sub-'+suffix
                if family=='chapter' and not suffix.isdigit():key='appendix-'+suffix.lower()
                if prefix+key in endpoints:bind(name,prefix+key)
                elif key in ids:bind(name,ids[key][0])
            if family in ('section','appendix','subsection') and seq:
                if family=='subsection':
                    both=[v for v in p['dest'] if v.startswith(family+'.')]
                    both.sort(key=lambda k:p['dest'][k][1])
                    anchors=[url for k,url,c in marks[n] if re.fullmatch(r'sub-[0-9A-Z.]+',k)]
                    if len(anchors)==len(both):bind(name,anchors[both.index(name)])
                else:
                    choices=[prefix+u['slug'] for u in units if u['start']==n and u['slug'].startswith(family+'-')]
                    if len(choices)==1: bind(name,choices[0])
    actual=set().union(*hrefs.values())
    for p in pages:
        n=p['number']
        for url,*rect in p['links']:
            family='external' if str(url).startswith(('http','mailto')) else str(url).partition('.')[0]
            if family=='external':target=normalize(url)
            else:target=bound[destinations.get(url)].get(url)
            if not target:
                seen['other']+=1
                other[family]+=1
                if len(sample[family])<500:sample[family].append([n,url,destinations.get(url)])
                continue
            if target in hrefs[n]:
                seen['samePage']+=1
            elif target in hrefs[n-1] or target in hrefs[n+1]:
                seen['nextPage']+=1
            else:
                seen['unmatched']+=1
                issues.append([n,url,target,round(rect[1]),target in actual])
    put(OUT/(id+'.destinations.json'),dict(pdf=pub['pdf'],inventory=indexes,printedOnly=printed_only,checked=seen,other=other,mismatch=mismatch,location=problems,headingPageBreaks=shifts,missing=issues))
    put(WORK/(id+'.links.json'),dict(missing=issues,unresolved=sample))
    print(id,len(indexes),seen,dict(other),len(mismatch),len(problems),'miss',len(issues),flush=True)
    for L in (mismatch,problems,issues):
        if L:print(str(L[:4])[:295],flush=True)
    assert not (mismatch or problems or issues),id
if __name__=='__main__':
    for id in sys.argv[1:] or PAPERS:verify(id)
