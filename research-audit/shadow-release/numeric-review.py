"""Resolve decimal-count differences against printed contents, cover data,
tables of contents and page joins. Only use after numeric-check.py.
"""
from sequence import *
from lxml import html
kBridge,kHeat,kBook,kSound,kSign=PAPERS.keys()
d=read(WORK/'numeric-pending.json')
catalog={s['id']:s for s in read(ED/'catalog.json')}
def digits(s):return re.sub('[^0-9]','',s)
def sort(s):return ''.join(sorted(digits(s)))
def main(k):
    paper=d[k];info=catalog[k]
    assert H(source(k).read_bytes())==paper['pdf']
    doc=fitz.open(source(k))
    pages=paper['pages']
    chapters=read(ED/k/'chapters.json')
    index=Path('.next/server/app/research')/(k+'.html')
    contents=html.fromstring(index.read_bytes().decode()).xpath('//main')[0]
    rendered=contents.text_content()
    review={}
    def accept(n,reason,sourceDigits='',siteDigits=''):
        row=pages[n-1]
        assert n not in review and row['sheet']==n
        assert row['sourceOnly']==sort(sourceDigits)and row['webOnly']==sort(siteDigits),(k,n,row,sourceDigits,siteDigits)
        review[n]=reason
    if k!=kBook:
        doi=info['doi']
        assert doi in doc[0].get_text()and doi in index.read_text('utf8')
        cover=doi
        label='Version DOI on the cover and in the article metadata.'
        if k==kHeat:
            assert info['version']=='Revision 02'and info['version']in doc[0].get_text()
            cover=info['version']+doi
            label='Cover DOI and revision 02 in the article metadata.'
        if k in (kBridge,kHeat,kSign):
            offset=0 if k==kSign else 1
            text=doc[offset].get_text().split('Contents\n',1)[1]
            if k==kHeat:text=text.split('Notation for the inverse',1)[0]
            else:text=text.rstrip()[:-1]
            if offset:assert 'Subtract one for the printed number' in rendered
            native=[]
            for unit in chapters[1:]:
                path='/research/'+k+'/'+unit['slug']
                n=unit['firstPage']
                labelText=unit['number']+unit['title']
                def normtitle(s):return re.sub('[^a-z0-9]','',s.lower())
                matching=contents.xpath('.//a[@href=$url]',url=path)
                assert any(normtitle(a.text_content())==normtitle(labelText+'p.'+str(n))for a in matching),(k,path)
                native.append(labelText+str(n-offset))
            assert normtitle(text)==normtitle(''.join(native)),(k,normtitle(text),normtitle(''.join(native)))
            paper['printedContentsChecked']=len(native)
            comment='Printed contents entries matched by title, label and folio to live links in the compiled index.'
            if k==kSign:cover+=text;label+=' '+comment
            else:accept(2,comment,text)
        accept(1,label,cover)
    else:
        web=read(WORK/(k+'.web.json.gz'))
        body=defaultdict(str)
        for u in web:
            for sheet,passage in u['text'].items():body[int(sheet)]+=passage
        assert '1.0' in body[1] and '1.0' in doc[0].get_text()
        accept(1,'Edition 1.0 is both on the cover image and in its native description. Count once.',siteDigits='10')
        for n,lo,hi in [(35,1,10),(401,11,21),(997,22,34),(2199,35,46)]:
            assert f'Chapters {lo}–{hi}' in doc[n-1].get_text()
            end=next(x for x in (401,997,2199,2637) if x>n)
            ids=[u['slug'] for u in chapters if re.fullmatch(r'chapter-[0-9]+',u['slug']) and n<=u['firstPage']<end]
            assert ids==[f'chapter-{i}'for i in range(lo,hi+1)],(n,ids)
            accept(n,f'The part divider names Chapters {lo} through {hi}. Verified individually in the native section order.',str(lo)+str(hi))
        assert body[240].count('(7.1)')==2 and doc[239].get_text().count('(7.1)')==1
        accept(240,'The printed arrow has a Map (7.1) caption in the reader as well as its original label.',siteDigits='71')
        for lo,hi,why in [
            (439,440,'Finite-support tail reconstruction with lower limit j ≥ 0.'),
            (1030,1031,'Shared-axes reconstruction, the expression for y across the break.'),
            (2629,2630,'The two independent replay examples A08 G24 and V08b stay with the code block.'),
            (2637,2639,'Reference entries kept on their opening sheets, including arXiv 1705.03806 and VMCAI 2008.'),
            (2643,2647,'Reference entries kept with their titles, including arXiv 1701.02400v1 and Theorem 3.6.')]:
            group=pages[lo-1:hi]
            assert sort(''.join(p['sourceOnly']for p in group))==sort(''.join(p['webOnly']for p in group))
            for n in range(lo,hi+1):review[n]=f'Sheets {lo} to {hi} checked together. '+why
    flagged={p['sheet']for p in pages if p['sourceOnly']or p['webOnly']}
    assert flagged==set(review),(flagged,set(review))
    paper['review']=review
    print(k,paper['source'],paper['web'],paper['artwork'],len(review),flush=True)
for k in PAPERS:main(k)
put(OUT/'numeric-review.json',dict(
    scope='Decimal digit counts in positioned text and the reader MathML and prose, independent of paint order. Excludes running furniture. Digits in image regions are counted under artwork, including the book cover. Residuals are recorded before adjudication. This test cannot verify the position or meaning of a symbol on its own.',
    build=Path('.next/BUILD_ID').read_text().strip(),papers=d))
