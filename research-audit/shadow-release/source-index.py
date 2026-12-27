"""Readable paths into the independent page and passage ledgers."""
from printed import *
def code(s):return chr(96)+str(s)+chr(96)
def cell(s):return str(s).replace('|',r'\|').replace('\n',' ').replace(chr(8212),', ')
def table(labels,rows):
    return ['| '+' | '.join(labels)+' |','|'+'---|'*len(labels)]+['| '+' | '.join(map(cell,row))+' |'for row in rows]+['']
ids=list(PAPERS)
book,sound=ids[2:4]
pub=Path('public/research-data')
def doc(k,kind):return read(OUT/(k+'.'+kind+'.json'))
pages={k:doc(k,'pages')for k in ids}
web={k:read(pub/'work'/(k+'.json'))for k in ids}
guide=read(OUT/'reader-served.json')
stat=read(OUT/'published-graphs.json')
assert stat['revision']==guide['revision']==read(pub/'manifest.json')['revision']
assert stat['build']==guide['build']
r=['# Five editions, sheet by sheet','',
   'This register joins the supplied PDF files to the native chapters and downloadable text. For the 2,688-page book use the [division register](BOOK.md) and [individual sheets](book-ledger.json). For the other four papers use the tables below. The PDF column counts from the first physical sheet. A unit can start on the sheet where another ends.','',
   'A formula can span several fragments in print. An expression is one accessible math tree in an article. A display is a block of typeset mathematics. The graph can index several objects inside one block. Proof openings count explicit environments. Some arguments have several stages or a different heading.','']
totals=Counter()
rows=[]
for k in ids:
    pdf=pages[k];digest=pdf['pdfSHA256']
    assert H(source(k).read_bytes())==H((PUB/k/'paper.pdf').read_bytes())==digest
    z=pdf['coverage']
    assert [p['page']for p in z]==list(range(1,PAPERS[k][1]+1))
    assert all(p['units'] and not p['runs'].get('check')for p in z)
    assert [u['slug']for u in pdf['chapters']]==[u['id']for u in web[k]['chapters']]
    aud=doc(k,'parity');match=aud['summary']
    assert aud['public']and match['web']==match['json']==match['markdown']
    assert not any(match[q]for q in ['json mismatches','markdown mismatches','checkProse'])
    assert H((PUB/k/'article.md').read_bytes())==aud['markdownSHA256']
    dest=doc(k,'destinations')
    assert not any(dest[v]for v in ['missing','location','mismatch'])
    assert not doc(k,'blocks')['differences']
    assert not doc(k,'proofs')['unattached']
    c=dict(sheets=pdf['pages'],units=len(pdf['chapters']),expressions=match['web'],displays=sum(p['displays']for p in z),
        proofs=sum(p['proofs']for p in z),drawings=sum(p['images']for p in z),tables=len(doc(k,'tables')['tables']),
        references=sum(q['kind']=='reference' for q in web[k]['records']),destinations=len(dest['inventory']))
    assert sum(t['expressions']for t in pdf['chapters'])==match['web']
    totals.update(c)
    rows.append(['['+k+']('+k+'.pages.json)']+[format(q,',')for q in c.values()])
r+=table(['Page ledger','Sheets','Units','Expressions','Displays','Proofs','Images','Tables','References','Destinations'],rows+[['All five']+[format(a,',')for a in totals.values()]])
assert totals['sheets']==2875 and totals['units']==905 and totals['expressions']==103656
r+=['The images include the book cover. References count bibliography records. Destinations count source labels in the cross-reference inventory. Links can repeat or point outside the paper.','',
    '## What the ledgers test','',
    'Each page record contains PDF-positioned text and two Poppler fingerprints, text and mathematical sequence fingerprints for the corresponding reader region, a list of units and local counts. The order ledger tests sequences including digits, operators and isolated characters. It records differences such as stacked fractions and displaced captions.','',
    'Each formal passage record gives a page, a reader URL, a record ID and the digest of the public text. The parity test follows the complete text shards and Markdown in chapter order. The comparisons include mathematical expressions in tables. Their geometry, header spans, blank cells and algorithms have [a separate register](table-records.json). See also the [display placement review](placement-review.json), [numbered items](enumeration.json), [proof endings](proof-endings.json), [small print](small-print.json) and [reader navigation](reader-served.json).','',
    'The comparisons identify transcription and publication defects. They do not establish that a theorem follows from its assumptions or that a physical interpretation is correct. Direct observations have narrower scope. The report and book notes distinguish them from automated comparisons.','']
for k in [sound,ids[0],ids[1],ids[4],book]:
    w=web[k];d=pages[k]
    r+=['## '+cell(w['title']),'',code(w['url'])+' · '+code('/research-data/work/'+k+'.json'),'',
        '[Original PDF](../../'+(PUB/k/'paper.pdf').as_posix()+') · [Full Markdown](../../'+(PUB/k/'article.md').as_posix()+') · [Record index](../../public/research-data/work/'+k+'.json) · [Statement routes](../../public'+w['readingIndex']+')','',
        'PDF SHA-256 '+code(d['pdfSHA256']),'','Markdown SHA-256 '+code(doc(k,'parity')['markdownSHA256']),'']
    links=[('Sheets','pages'),('Order','order'),('Labels','destinations'),('Formal passages','blocks'),('Proof targets','proofs'),('Tables','tables'),('Three editions','parity')]
    if k!=ids[4]:links.extend([('Print coordinates','placement'),('Source changes','replay')])
    r+=[' · '.join('['+title+']('+k+'.'+name+'.json)' for title,name in links),'']
    if k==book:
        r+=['[Chapter ranges, direct readings and proof stages](BOOK.md) · [Discussion openings and heading destinations](argument-review.json)','']
        continue
    if k==ids[4]:r+=['[Independent glyph, link and table comparison](../two-geometries/EDITION.md)','']
    r+=table(['Unit','Title','PDF','Expressions','Displays','Proofs','Links'],[
        [code(q['slug']),q['title'],q['first']if q['last']==q['first']else str(q['first'])+' to '+str(q['last']),
         q['expressions'],q['displays'],q['features'].get('edition-proof',0),q['links']]for q in d['chapters']])
    r+=['### Physical pages for '+k,'',
        'The last column gives the first twelve hexadecimal digits of the TeX sequence digest. The complete hashes are in the page ledger. The unit column names every chapter covering the sheet, including chapters continued from the previous page.','']
    r+=table(['PDF','Unit','Result anchors','Proofs','Displays','Images','PDF links','TeX digest'],[
        [p['page'],', '.join(p['units']),', '.join(p['results']) or '·',p['proofs'],p['displays'],p['images'],p['sourceLinks'],code(p['texSHA'][:12])]for p in d['coverage']])
r+=['Graph revision '+code(stat['revision'])+'. Reader build '+code(stat['build'])+'.','']
docText='\n'.join(r)
assert chr(8212)not in docText
(OUT/'SOURCE.md').write_text(docText,encoding='utf-8',newline='\n')
print(totals)
