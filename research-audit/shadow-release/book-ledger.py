"""Join physical sheets to edition units and numbered divisions.
Run from the repository root after coverage, ordered-review, parity --public,
columns and the cross-reference and proof audits. Review notes use physical
pages, not the printed folio numbers.
"""
from printed import *
from collections import defaultdict,Counter
from itertools import groupby
ID='reflective-mathematics'
def obtain(name):return read(OUT/(ID+'.'+name+'.json'))
def main():
    pages=obtain('pages')
    book=pages['chapters']
    prof=obtain('proofs')
    proofs=prof['proofs']
    order=obtain('order')
    dest=obtain('destinations')
    replay=obtain('replay')
    parity=obtain('parity')
    cells=obtain('tables')['tables']
    assert pages['pdfSHA256']==order['pdfSHA256']==dest['pdf']==H(source(ID).read_bytes())
    assert not any(dest[k] for k in ['location','missing','mismatch']) and not replay['open']
    ends=next(p for p in read(OUT/'proof-endings.json')['papers'] if p['paper']==ID)
    assert ends['pdf']==pages['pdfSHA256']
    assert not prof['unattached'] and len(proofs)==len(ends['proofs'])==1212
    assert Counter(r[0]for r in proofs)==Counter(r['url']for r in ends['proofs'])
    assert ends['marks']==ends['prose']==1151
    assert ends['counts']=={'labelled':1117,'unmarked':17,'extended':34,'stage':44}
    by_unit=defaultdict(list)
    for r in ends['proofs']:by_unit[r['section']].append(r)
    assert parity['public'] and parity['summary']['json mismatches']==parity['summary']['markdown mismatches']==parity['summary']['checkProse']==0
    assert len(book)==len(parity['chapters'])==838
    assert len(set(x['slug'] for x in book))==len(book)
    for b,a in zip(book,parity['chapters']):
        assert b['slug']==a['slug']
        assert b['expressions']==a['expressions']==a['json']['count']==a['markdown']['count']
        assert a['json']['differences']==a['markdown']['differences']==a['missingTokens']==0
    ps=pages['coverage']
    assert [r['page']for r in ps]==[r['page']for r in order['sheets']]==list(range(1,2689))
    assert all(r['units'] and all(len(r[k])==64 for k in ('traceSHA','rawSHA','popplerSHA','webSHA','texSHA'))for r in ps)
    source_by_slug=defaultdict(list)
    for p in ps:
        for u in p['units']:source_by_slug[u].append(p['page'])
    assert set(source_by_slug)=={r['slug']for r in book}
    review=OUT/'book-readings.json'
    manual=read(review) if review.exists() else {}
    results=[];consumed=[]
    summaries=['# Reflective Mathematics, Edition 1.0','',
      'Page numbers count from the first physical PDF sheet. A page can contain two reading units. Each physical sheet belongs to one division. The page ledger includes the contents pages, divider sheets, bibliography and indexes.','',
      'All sheets have two Poppler readings, a positioned MuPDF trace, mapped HTML and order checks. HTML, Markdown and JSON counts below are read independently. A direct note identifies the passage inspected and does not certify other passages on the same sheet. The proof count here is the number of explicit printed proof environments. The graph also records arguments with other openings.','',
      '| Division | PDF sheets | Units | Numbered statements | Printed proofs | Expressions | Tables | Source links |','|---|---:|---:|---:|---:|---:|---:|---:|']
    for group,units in groupby(book,key=lambda r:r['group']):
        batch=list(units);key=batch[0]['slug']
        lo=min(q['first']for q in batch); hi=max(q['last']for q in batch)
        slugset=set(q['slug']for q in batch)
        sheets=ps[lo-1:hi];consumed.extend(p['page']for p in sheets)
        assert set(u for r in sheets for u in r['units'])==slugset,(group,lo,hi)
        events=Counter(e[6] for v in order['sheets'][lo-1:hi]for e in v['regions'])
        computations=sum(b['expressions']for b in batch)
        assert computations==sum(r['expressions']for r in sheets)
        d={'division':group,'key':key,'first':lo,'last':hi,'count':len(sheets),'units':len(batch),
           'statements':sum(len(r['results'])for r in sheets),'printedProofs':sum(r['proofs']for r in sheets),
           'graphArguments':sum(lo<=q[1]<=hi for q in proofs),'expressions':computations,
           'printedFragments':sum(r['printedFragments']for r in sheets),'displays':sum(r['displays']for r in sheets),
           'labels':sum(len(r['equations'])for r in sheets),'tables':sum(t['chapter']in slugset for t in cells),
           'images':sum(r['images']for r in sheets),'links':sum(r['sourceLinks']for r in sheets),
           'orderCases':dict(events),'reconstructionNotes':[note for note in replay['notes'] if lo<=note[0]<=hi],
           'orderSource':sum(r['source']for r in order['sheets'][lo-1:hi]),
           'direct':manual.get(key,[]),'readingUnits':[]}
        for m in d['direct']:
            assert lo<=m['page']<=hi and m['unit']in slugset and m['unit']in ps[m['page']-1]['units'],m
            assert m.get('reading') and m.get('locator')
            assert next(u['sha256'] for u in batch if u['slug']==m['unit'])==m['unitDigest'],m
        for q in batch:
            p=source_by_slug[q['slug']]
            assert min(p)==q['first'] and max(p)==q['last'],(q['slug'],min(p),max(p))
            row={k:q[k] for k in ('slug','title','first','last','expressions','displays','links','sha256')}
            row.update(sourceSheets=p,features=q['features'],link='/research/'+ID+'/'+q['slug'])
            evidence=by_unit[q['slug']]
            assert all(r['start'] in p and r['end'] in p for r in evidence)
            row.update(arguments=[dict(id=r['id'],first=r['start'],last=r['end'],basis=r['kind'])for r in evidence])
            d['readingUnits'].append(row)
        results.append(d)
        summaries.append(f"| [{group}](#division-{key}) | {lo} to {hi} | {len(batch)} | {d['statements']} | {d['printedProofs']} | {computations:,} | {d['tables']} | {d['links']:,} |")
    assert consumed==list(range(1,2689)) and len(results)==58
    assert set(manual)<=set(d['key']for d in results)
    totals={k:sum(d[k]for d in results)for k in ('count','units','statements','printedProofs','graphArguments','expressions','printedFragments','displays','labels','tables','images','links','orderSource')}
    assert (totals['count'],totals['units'],totals['printedProofs'],totals['graphArguments'],totals['tables'])==(2688,838,1134,1212,len(cells))
    totals['endings']=ends['counts']
    totals.update(directPassages=sum(len(d['direct'])for d in results),divisionsWithReading=sum(bool(d['direct'])for d in results))
    print(totals)
    summaries.extend(['',f"**Totals.** {totals['count']:,} sheets in {totals['units']} units, {totals['statements']:,} numbered statements, {totals['expressions']:,} expressions, {totals['tables']} tables and {totals['links']:,} source links. Direct notes in {totals['divisionsWithReading']} of 58 divisions.",'',
      'Use [page evidence](reflective-mathematics.pages.json) for the per-sheet checksums and result IDs, [reading order](reflective-mathematics.order.json) for each part that moved, [grid evidence](reflective-mathematics.tables.json) for table readings, [proofs](reflective-mathematics.proofs.json) for argument routes and [edition comparisons](reflective-mathematics.parity.json) for the three text channels. The [combined ledger](book-ledger.json) keeps reconstruction notes alongside each division.',''])
    summaries.extend(['The [proof ending ledger](proof-endings.json) matches 1,151 printed closing marks. These include 1,117 labelled proofs and 34 extended arguments. Another 17 labelled proofs have no square. The graph also locates 44 stages of arguments. Each unit in the combined ledger gives the corresponding record IDs, page ranges and basis for the classification.',''])
    for d in results:
        summaries.extend(['<a id="division-'+d['key']+'"></a>', '## '+d['division'],''])
        for n in d['direct']:
            summaries.extend(['Page '+str(n['page'])+', '+n['locator']+'. '+n['reading'],''])
        if not d['direct']:summaries.extend(['Automated coverage recorded. No separate direct reading recorded yet.',''])
        summaries.extend(['| Unit and native route | Physical sheets | Expressions | Displays |','|---|---:|---:|---:|'])
        for q in d['readingUnits']:
            title=q['title'].replace('|',r'\|').replace('[',r'\[').replace(']',r'\]')
            summaries.append(f"| [{title}](https://everythingequation.com{q['link']}) | {q['first']} to {q['last']} | {q['expressions']} | {q['displays']} |")
        summaries.append('')
    put(OUT/'book-ledger.json',dict(edition=ID,pdfSHA256=pages['pdfSHA256'],scope='Automated checks cover every sheet. A direct note refers only to its cited location.',totals=totals,divisions=results))
    (OUT/'BOOK.md').write_text('\n'.join(summaries),encoding='utf8',newline='\n')
if __name__=='__main__':main()
