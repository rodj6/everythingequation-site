"""Locate the small-font text fragments and produce evidence crops of short
bottom rules, which can introduce notes. Use after margins.py and rendered.py.
"""
from printed import *
def key(t):return re.sub('[^a-z]','',clean(t).casefold())
bykey=Counter()
notes={}
cards=[]
folder=Path('tmp/pdfs/sounding')
folder.mkdir(parents=True,exist_ok=True)
ruleNotes={
 36:'Arrows for the residue classes in Figure 1.1.',
 343:'Two horizontal lines through the residue diagrams at the dimension comparison.',
 396:'Table 10.2, exhaustion of the graph menu.',
 405:'Grid lines on the two histograms in Figure 11.1.',
 423:'The fraction on the left of the estimate with the weighted sum.',
 426:'The ratio defining Q(r).',
 586:'The square root of the quotient defining v_i.',
 903:'The expectation of the exponential on the left.',
 904:'Upper and lower edges of the box around (L*).',
 970:'The distribution with denominator 4422.',
 1053:'The radical defining a before the diagonal equations.',
 1089:'The edges joining two of the seven vertices in the left drawing.',
 1146:'Bottom of the table ending in row 23*.',
 1410:'The first multiplicity fraction over 12.',
 1480:'The two determinants over 2, formula (3).',
 1961:'The quotient of determinants in the simultaneous determinant claim.',
 2240:'Table of x, Rx, line stabilizers and signs on generators.',
 2267:'The overlap test in Figure 37.1.',
 2454:'Header rule over two walks, labels and the 81 product.',
 2488:'Reduction bar above the quaternion expression.',
 2585:'Interval about x in the shared-report diagram.',
 2617:'Reduction bar above the quaternion expression over the field with four elements.',
 2624:'Headings of the two counting tables before the twelve-setting inference.'}
rows={}
for paper in PAPERS:
    d=read(WORK/(paper+'.small-print.json'))
    pdf=fitz.open(source(paper))
    assert d['pdf']==H(source(paper).read_bytes())
    assert not d['destinations']and not d['annotations']and not d['contents']
    site=read(WORK/(paper+'.web.json.gz'))
    fs=AUD/paper/'figures.json'
    figs=read(fs) if fs.exists()else {}
    pageText=defaultdict(list)
    for u in site:
        for page,txt in u['text'].items():pageText[int(page)].append(txt)
    indexed={k:key(' '.join(v))for k,v in pageText.items()}
    trouble=[]
    chapterTitles=[u['title']for u in read(OUT/(paper+'.pages.json'))['chapters']]
    metadata=next(row for row in read(ED/'catalog.json') if row['id']==paper)
    log=[]
    for row in d['candidates']:
        n=row['page'];p=pdf[n-1]
        values=row['runs']
        for entry in values:
            x,y,size,f,t=entry
            inside=next((name for name,fig in figs.items() if fig['page']==n and fitz.Point(x+.5,y+.5)in fitz.Rect(fig['region'])),None)
            if key(t) in indexed.get(n,''):kind='unit'
            elif inside:kind='figure-'+inside
            elif key(t)in(indexed.get(n-1,'')+indexed.get(n+1,'')):kind='adjacent'
            elif n==1 or n==2 and paper!='reflective-mathematics':kind='masthead or contents'
            elif re.fullmatch(r'[ivxlc]+',t) and n<=34:kind='folio'
            else:
                kind='inspect'
                trouble.append([n,x,y,t])
            entry.append(kind)
            bykey[kind.split('-')[0]]+=1
            if kind in ('masthead or contents','adjacent'):
                if 'everythingequation.com' in t:kind='Site address in title block'
                elif metadata['doi'] in t:kind='Printed publication DOI'
                else:
                    matches=[title for title in chapterTitles if key(t)==key(title) or
                        (re.match('^[ABC][A-Z]',t) and key(t[1:])==key(title))]
                    assert matches,(n,t)
                    kind='Contents entry for '+matches[0]
            log.append(dict(page=n,start=[x,y],size=size,sha=H(t.encode()),reading=kind))
        if row['rules']:
            if paper=='reflective-mathematics':row['directReading']=ruleNotes[n]
            else:
                assert (paper,n)==('sounding-the-source',24)
                row['directReading']='Radical of the simultaneous confidence half-width below the Hoeffding citation [49].'
            top=min(r[1]for r in row['rules'])
            bottom=max(r[1]for r in row['rules'])
            clip=fitz.Rect(47,top-20,p.rect.width-47,min(p.rect.height,bottom+65))
            pix=p.get_pixmap(clip=clip,matrix=fitz.Matrix(1.26,1.26))
            cards.append((paper+' '+str(n),pix))
    pdf.close()
    print(paper,len(trouble),str(trouble[:4])[:264],flush=True)
    notes[paper]=d
    assert not trouble
    rows[paper]=dict(sha256=d['pdf'],printedSize=d['body'],annotations=d['annotations'],namedNotes=d['destinations'],
        runs=log,shortRules=[{k:v for k,v in q.items()if k!='runs'} for q in d['candidates']if q['rules']])
put(WORK/'small-print.json',notes)
print(bykey)
assert len(cards)==24 and sum(len(p['rules'])for v in rows.values()for p in v['shortRules'])==31
put(OUT/'small-print.json',dict(scope='Note screen using the small lower-half runs and short rules defined in margins.py. Every candidate rule region read on the printed page. Text checks use letters, fragment coordinates and unit or drawing membership. No assumption that every note has a rule.',papers=rows))
for sheet in range(0,len(cards),12):
    chosen=cards[sheet:sheet+12]
    width=max(px.width for _,px in chosen)+4
    height=max(px.height for _,px in chosen)+25
    # Print crops in numbered rows. No pixel changes to the source.
    with fitz.open()as d:
        p=d.new_page(width=2*width,height=6*height)
        for i,(label,px)in enumerate(chosen):
            x=i%2*width;y=i//2*height
            p.insert_text((x+3,y+15),label,fontname='hebo',fontsize=12,color=(.1,.3,.6))
            p.insert_image(fitz.Rect(x,y+20,x+px.width,y+20+px.height),pixmap=px)
        p.get_pixmap().save(folder/f'notes-{sheet}.png')
