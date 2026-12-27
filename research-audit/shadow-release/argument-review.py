"""Inspect every monograph discussion locator beside the author's page.
Use after records.mjs. Writes strips to tmp only with --strips. The short
notes are direct readings of the marked boundaries, never proof certificates.
"""
from printed import *
import argparse
book='reflective-mathematics'
special={'6.6':'reference:20','6.14':'reference:61','6.36':'theorem:6.35',
         '7.2':'proposition:6.19','11.1':'proposition:8.17','11.2':'proposition:8.18',
         '11.3':'lemma:8.19','11.4':'proposition:8.20','36.5':'theorem:36.2'}
extra=('16.39','18.20','25.31','30.3','30.18','30.19')
def slab(s,a,b=None):
    return s.encode('utf-16-le')[2*a:2*b if b!=None else None].decode('utf-16-le')
def points():
    graph=read(WORK/(book+'.graph.local.json'))
    rows={r['id']:r for r in graph['records']}
    statements={r['number']:r for r in rows.values() if r.get('number') and r['kind']in ('theorem','proposition','corollary','lemma')}
    def full(id):return book+':'+id
    guides={d.split(':',1)[1]:r for r in rows.values() if r['id'].startswith(full('passage:opening-')) for d in r['discusses']}
    nums=sorted(set(guides).union(special),key=lambda n:(n in extra,*map(int,n.split('.'))))
    sections={s['id']:s for s in graph['sections']}
    doc=read(AUD/book/'edition.json.gz')
    units={u['slug']:u['blocks'] for u in doc['units']}
    args=defaultdict(list)
    for e in graph['edges']:
        if e['type']=='proof-of':
            args[e['target']].extend(e['sources'])
    locators=defaultdict(set)
    for e in graph['edges']:
        for f in e['sources']:locators[f].add((e['type'],e['target']))
    unpaired={r['id']for r in statements.values()if r['id']not in args}
    assert unpaired=={statements[n]['id']for n in nums if n not in extra and n not in ('16.8','16.18','30.14')}
    for no,n in enumerate(nums):
        r=statements[n]
        unit=r['section']
        s=sections[unit]
        b=units[unit]
        j=next(j for j,block in enumerate(b)if block.get('id')==r['url'].split('#')[1])
        g=guides.get(n)
        if g:
            assert ('discussion-of',r['id'])in locators[g['id']]
            block=b[j+(2 if n in ('22.21','25.31') else 1)]
            if n=='22.21':assert b[j+1]['number']=='22.22'
            assert block['page']==g['page'] and g['offset']>r['offset']
            assert len(g['text'])>=180 and slab(s['text'],g['offset']).startswith(g['text'])
            headings=g.get('headings',[])
            assert len({h['url']for h in headings})==len(headings)
            for h in headings:
                assert slab(s['text'],h['offset']).startswith(h['title'])
                a,=[a for a in s['anchors']if a['id']==h['url'].split('#')[1]]
                assert a['page']==h['page'] and 0<=h['offset']-a['offset']<=5
            assert g['url'].split('#')[0]==r['url'].split('#')[0]
            ref=g
        else:
            ref=rows[full(special[n])]
            assert ('references',ref['id'])in locators[r['id']]
            block=b[j]
            headings=[]
        opening=g['text'] if g else r['text']
        assert all(v['offset']<=r['offset'] or v['offset']>=ref['offset']+len(opening) for v in statements.values()
                   if g and n!='22.21' and v['section']==unit)
        yield dict(index=no,number=n,statement=r['id'],statementPage=r['page'],unit=unit,role='discussion' if g else 'source',
            record=ref['id'],url=ref['url'],proofLinks=args.get(r['id'],[]),headings=len(headings),
            urlOfStatement=r['url'],excerptSHA=H(opening.encode()),page=block['page'],baseline=block['y'],
            part=' '.join(opening.split())[:129])
def strips(rows):
    pdf=fitz.open(source(book))
    dest=Path('tmp/pdfs/sounding')
    dest.mkdir(exist_ok=True,parents=True)
    for lo in range(0,len(rows),8):
        group=rows[lo:lo+8]
        doc=fitz.open()
        canvas=doc.new_page(width=525,height=93*len(group))
        for i,r in enumerate(group):
            p=r['page']
            pg=pdf[p-1]
            top=min(max(30,r['baseline']-29),pg.rect.height-107)
            rect=fitz.Rect(50,top,pg.rect.width-52,top+87)
            box=fitz.Rect(52,93*i,512,93*i+87)
            canvas.show_pdf_page(box,pdf,p-1,clip=rect)
            canvas.insert_text((8,93*i+25),r['number'],fontsize=11)
            canvas.insert_text((8,93*i+40),'p. '+str(p),fontsize=8)
            canvas.draw_line((2,93*i+89),(518,93*i+89),width=.4,color=(.65,.65,.65))
        canvas.get_pixmap(matrix=fitz.Matrix(1.32,1.32)).save(dest/f'argument-{lo}.png')
        doc.close()
if __name__=='__main__':
    rows=list(points())
    assert len(rows)==163 and len({r['record']for r in rows})==162
    totals={r['record']:r['headings']for r in rows}
    assert sum(totals.values())==622
    print(len(rows),'statements and',sum(totals.values()),'headings')
    if '--strips'in sys.argv:
        strips(rows)
        put(WORK/'argument-preview.json',rows)
    else:
        notes=read(OUT/'argument-notes.json')
        assert set(notes)=={r['number']for r in rows}
        for r in rows:
            n=notes[r['number']]
            assert n['sha']==r['excerptSHA'] and n['page']==r['page']
            r['directReading']=n['reading']
        put(OUT/'argument-review.json',dict(source=H(source(book).read_bytes()),scope='Printed heading or opening and adjacent text. Each note covers the selected lines only. Source cases inspect the statement. The heading and edge tests apply to the full set.',rows=rows))
