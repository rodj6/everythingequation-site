"""Resolve the mechanical flags raised by regressions.py, preserving both raw
logs. Confirm retained destinations and compare actual options and controls.
Use the browser suites separately to test handlers.
"""
from baseline import *
from collections import Counter,defaultdict
from zipfile import ZipFile
from lxml import html
from urllib.parse import urlsplit
def read(path):return json.loads(path.read_bytes())
def strip(t):return ''.join(t.split()).lower()
def semantic_ids(rows):
    out=defaultdict(list)
    for key in rows:
        if key.startswith('_R_'):cat='Generated form or status identifier'
        elif key in ['brain-haze','brain-stroke','brain-glow','network-haze','network-stroke','qm-portrait-glow','qm-cyan-trace','qm-grid']:
            cat='Gradient in the earlier illustration'
        elif key in ['rm-globe','rm-sheen']:cat='Repeated SVG gradient now scoped to one drawing'
        else:raise ValueError(key)
        out[cat].append(key)
    return out
def counts(pages,key):return Counter(x for p in pages.values()for x in p[key])
def main():
    final=load('final')['pages']
    revised=read(OUT/'reader-review.json')
    full=read(OUT/'reader-baseline.json')
    changes=read(WORK/'reader-delta.json')
    result={}
    for prior in ['git','before']:
        pages=load(prior)['pages']
        audit=read(OUT/(prior+'-to-final.json'))
        assert not audit['lostPages']and not audit['lostBodies']and not audit['lostRedirects']
        summary=Counter()
        notes={}
        ids=Counter()
        assets=[]
        for path,row in audit['changes'].items():
            note={}
            old=pages[path];new=final[path]
            if 'ids'in row:
                note['ids']=semantic_ids(row['ids'])
                for k,vals in note['ids'].items():ids[k]+=len(vals)
                if path=='/reflective':
                    for key in row['ids']:
                        assert key in new['ids']and key+'-image'in new['ids']
            if 'assets'in row:
                for src in row['assets']:
                    assert src in ['/atlas-stills/v3/hero-wide.webp','/atlas-stills/v3/overview-38-wide.webp']and Path('public'+src).is_file()
                    assets.append(dict(path=path,prior=src,new=sorted(set(new['assets'])-set(old['assets']))[:6]))
                note['assets']='Earlier Atlas still retained. Redesigned scene uses new artwork.'
            if 'links'in row:
                assert path=='/research/heat-ratio-law/section-10'and row['links']==[path+'#display']
                assert 'display'in new['ids']and 'table-1'in new['ids']and path+'#table-1'in new['links']
                assert any(x['unit']==path[10:] and x['previous']==row['links'][0] and x['current']==path+'#table-1' for x in revised['changedLinks'])
                note['links']='Table 1 has its own destination. Previous formula target remains present.'
            if 'maths'in row:
                key=path[10:]
                assert path.startswith('/research/')and key.split('/')[0]in ['arithmetic-spectral-bridge','heat-ratio-law']
                assert 'math'in changes[key],key
                note['maths']=dict(unit=key,count=len(row['maths']),check='reader-review.json and source replay, order and parity ledgers')
            if 'headings'in row:
                if path=='/':
                    note['headings']=[]
                    for name in row['headings']:
                        # The homepage feature rotates. Locate the title in a remaining public article or paper.
                        destinations=[p for p,r in final.items()if p.startswith(('/papers/','/research/','/source-readout/')) and strip(name)[:60]in strip(r['title']+' '+r['text'][:500])]
                        assert destinations,name
                        note['headings'].append(dict(prior=name,where=destinations[:4]))
                else:
                    assert path=='/framework'and 'From the whole to the observable'in new['text'] and 'Shadow Theory'in new['headings']
                    note['headings']='Former title retained as framework section label.'
            if 'controls'in row:
                nextControls=new['controls']
                if path=='/atlas':
                    for start in ['button Follow what an observable','button T1Tier 1','button Recent papers']:
                        assert any(c.startswith(start)for c in nextControls),start
                    note['controls']='Trace, tier selection and recent tour still present. Follow the updated tour tests.'
                elif path=='/framework':
                    assert 'button The theory Shadow Theory'in nextControls
                    note['controls']='Framework now labelled Shadow Theory.'
                else:
                    assert path=='/discovery'
                    for start in ['select All structures','select All types','select All disciplines']:
                        assert any(c.startswith(start)for c in nextControls),start
                    note['controls']='Options compared individually below.'
            if 'textLoss'in row:
                if strip(old['text'])==strip(new['text']):why='Whitespace and word boundaries only'
                elif path.startswith('/research/'):
                    paper,_,slug=path[10:].partition('/')
                    if slug:
                        assert paper in full
                        state=full[paper]['review'].get(slug)
                        if state:
                            why='Changed chapter. Source and reader differences logged'
                        else:why='Unchanged chapter body. Related reading, action labels or navigation changed'
                    else:why='Edition landing, publication metadata and reading links'
                elif path.startswith('/source-readout/'):
                    area=path.split('/')[2]
                    if area=='cscf':why='Curvature navigation now typesets K'
                    else:
                        assert area in ['yang-mills-reconstruction','yang-mills-companion','quantum-source-technical-companion','detector-interfaces-companion','reader-methods-companion'],area
                        why='Mathematical readings. Check historical headings, display and glyph audits'
                elif path in ['/','/atlas','/papers','/research-map','/discovery']:
                    why='Library or graph selection, labels and corpus counts'
                elif path in ['/framework','/problems/quantum-measurement','/quantum-measurement','/source-readout']or path.startswith(('/papers/','/riemann-hypothesis/reader/')):
                    # Remove whitespace and check for the original character stream in order.
                    x=iter(strip(new['text']))
                    assert all(c in x for c in strip(old['text'])),path
                    why='Original non-space characters occur in order with insertions'
                else:raise ValueError(path)
                summary[why]+=1
                note['textLoss']=why
            assert note.keys()==row.keys(),(path,row.keys())
            notes[path]=note
        old=counts(pages,'controls');now=counts(final,'controls')
        globalCounts={key:dict(previous=num,after=now[key])for key,num in audit['globalControls']}
        for k,vals in globalCounts.items():
            if vals['previous']>vals['after']:
                assert k=='summary Selectable notation (positional transcription)'
                # Some apparent displays were the other half of an equation,
                # or a fraction inside a sentence. Account for each control.
                readings=read(OUT/'position-readings.json')
                replacement={}
                for target,r in pages.items():
                    delta=r['controls'].count(k)-final[target]['controls'].count(k)
                    if not delta:continue
                    paper,slug=target[10:].split('/')
                    checked='summary Checked LaTeX'
                    btn=final[target]['controls'].count(checked)-r['controls'].count(checked)
                    src=Path('content/research-editions',paper,slug+'.html').read_text('utf8')
                    tied=re.findall(r'data-joined-reading="([^"]+)"',src)
                    merged=[(key,rec['peer'])for key,rec in readings[paper]['readings'].items()if rec['chapter']==slug and rec.get('peer')]
                    for key in tied:
                        assert 'id="'+key+'-notation"' in src and 'data-joined-reading="'+key+'" tabindex="0"'in src
                    for key,peer in merged:
                        assert all(key2 in final[target]['ids'] for key2 in (peer,peer+'-notation',key,key+'-notation'))
                    assert delta==btn+len(tied)+len(merged),(target,delta,btn,tied,merged)
                    replacement[target]=dict(replaced=delta,checkedDisplays=btn,inline=tied,joinedDisplays=merged)
                assert sum(z['replaced']for z in replacement.values())==vals['previous']-vals['after']
                vals['transfers']=replacement
        result[prior]=dict(rawFlags=audit['changed'],textFlags=summary,identifiers=ids,assets=assets,globalControls=globalCounts,byPage=notes)
        print(prior,summary,ids,len(notes),flush=True)
        del pages
    def options(b):
        t=html.fromstring(SCRIPT.sub(b'',b).decode('utf-8'))
        return {s.xpath('./option')[0].text_content():[o.text_content()for o in s.xpath('./option')]for s in t.xpath('//select[option]')}
    file='.next/server/app/discovery.html'
    old=options(ZipFile(WORK/'before.zip').read(file));now=options(Path(file).read_bytes())
    filters={}
    for name,options in old.items():
        assert name in now and set(options)<=set(now[name]),(name,set(options)-set(now.get(name,[])))
        filters[name]=dict(before=len(options),after=len(now[name]),added=sorted(set(now[name])-set(options)))
    assert all(f in filters for f in ['All types','All disciplines','All structures'])
    print(filters)
    put(OUT/'regression-decisions.json',dict(build=Path('.next/BUILD_ID').read_text('utf8').strip(),
        scope='Resolution of the static route flags. The conserved URL, paper and SVG checks, article reviews, local crawl and runtime tests cover different aspects of the release.',
        filters=filters,comparisons=result))
if __name__=='__main__':
    main()
