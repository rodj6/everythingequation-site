"""Inspect the C0 glyphs in five vector-edition transcripts, retaining every
vector. The PDF font Encoding is authoritative, not the Unicode fallback.
Run at site root. Private scratch sheets remain outside public/.
"""
from pathlib import Path
from collections import Counter,defaultdict
import argparse,hashlib,json,re,sys,zipfile,html,os,unicodedata
import pymupdf as fitz
from baseline import OUT,WORK,put,H
pub=Path('public/publications')
books=[
 pub/'source-lift/yang-mills-companion',
 pub/'source-lift/yang-mills-reconstruction',
 pub/'source-readout/constructive/detector-interfaces-companion',
 pub/'source-readout/constructive/quantum-source-technical-companion',
 pub/'source-readout/constructive/reader-methods-companion',
]
SCR=Path('tmp/legacy-delimiters')
SCR.mkdir(exist_ok=True,parents=True)
control=re.compile(r'[\x00-\x09\x0b-\x1f]')
unreadable=re.compile(r'[\x00-\x09\x0b-\x1f\uf8eb-\uf8fe]')
out_file=OUT/'vector-glyphs.json'
FONT={
    0:'parenleftbig',1:'parenrightbig',2:'bracketleftbig',3:'bracketrightbig',
    8:'braceleftbig',9:'bracerightbig',12:'vextendsingle',13:'vextenddouble',
    16:'parenleftBig',17:'parenrightBig',18:'parenleftbigg',19:'parenrightbigg',
    20:'bracketleftbigg',21:'bracketrightbigg',22:'floorleftbigg',23:'floorrightbigg',
    24:'ceilingleftbigg',25:'ceilingrightbigg',26:'braceleftbigg',27:'bracerightbigg',
    28:'angbracketleftbigg',29:'angbracketrightbigg'
}
def original(path):
    return archive.read(path.as_posix()).decode('utf8')
def enc(doc,xref):
    num=doc.xref_get_key(xref,'Encoding')[1].split()[0]
    dif=doc.xref_get_key(int(num),'Differences')[1]
    m={}
    for item in re.findall(r'\d+|/[\da-zA-Z._]+',dif):
        if not item.startswith('/'):n=int(item)
        else:
            m[n]=item[1:]
            n+=1
    return m
def extract():
    records={}
    for folder in books:
        filename=folder/'paper.pdf'
        if WORK.joinpath('glyph-codes.json').exists():
            source=[r for r in json.loads(WORK.joinpath('glyph-codes.json').read_bytes())if r['pdf']==filename.as_posix()]
        else:source=[]
        seen={}
        pages=defaultdict(list)
        with fitz.open(filename)as doc:
            if not source:
                for page in doc:
                    for b in page.get_text('rawdict',flags=fitz.TEXTFLAGS_TEXT)['blocks']:
                        for l in b.get('lines',[]):
                            for s in l['spans']:
                                for c in s['chars']:
                                    if ord(c['c'])<32:
                                        source.append(dict(page=page.number+1,point=[round(v,1)for v in c['origin']],font=s['font'],code=ord(c['c'])))
            for r in source:
                p=r['page']
                assert r['font'].startswith('LMMathExtension10')
                fonts=[x[0]for x in doc.get_page_fonts(p-1)if 'LMMathExtension10'in x[3]]
                assert fonts
                for key in fonts:
                    if key not in seen:seen[key]=enc(doc,key)
                    assert seen[key].get(r['code'])==FONT[r['code']],(key,r)
                pages[p].append([r['code'],*r['point']])
        text=original(folder/'complete.md')
        assert Counter(map(ord,control.findall(text)))==Counter(r['code']for r in source)
        records[folder.name]=dict(pdf=H(filename.read_bytes()),glyphs=len(source),byPage=pages)
        print(folder.name,len(source),len(pages))
    assert sum(d['glyphs']for d in records.values())==1187
    put(out_file,dict(encoding=FONT,works=records))
def matchBoxes():
    found={}
    sheets=[]
    for folder in books:
        by=json.loads(out_file.read_bytes())['works'][folder.name]['byPage']
        for r in json.loads(original(folder/'formula-inventory.json')):
            bb=r['bbox']
            points=[a for a in by.get(str(r['sourcePage']),[])if bb[0]-.25<=a[1]<=bb[2]+.25 and bb[1]-.25<=a[2]<=bb[3]+.25]
            if not (points or unreadable.search(r['text'])):continue
            r['codes']=[x[0]for x in points]
            r['paper']=folder.name
            r['sheet']=len(sheets)+1
            k=(r['text'],tuple(r['codes']))
            if k in found:
                k1=found[k]
                r['sheet']=k1['sheet']
                k1['also'].append(r['asset'])
            else:
                found[k]=r
                r['also']=[]
                sheets.append(r)
    return sheets
def draw(rows):
    sheets=[]
    counts=Counter()
    for r in rows:
        counts['inline' if r['inline'] else 'display']+=1
        counts['unique']+=1
        counts['assets']+=1+len(r['also'])
        if set(r['codes'])&{12,13}:counts['extenders']+=1
    print(counts,flush=True)
    docs={b.name:fitz.open(b/'paper.pdf')for b in books}
    y=0
    canvas=None
    for r in rows:
        doc=docs[r['paper']]
        area=fitz.Rect(r['bbox'])+(-1.5,-1.6,1.5,1.6)
        area.intersect(doc[r['sourcePage']-1].rect)
        h=max(17,area.height)+5
        if not canvas or y+h>840:
            canvas=fitz.open()
            page=canvas.new_page(width=565,height=max(848,h+2))
            sheets.append([canvas,[r['sheet']],0])
            y=2
        sheets[-1][1]=[sheets[-1][1][0],r['sheet']]
        page.insert_text((3,y+10),str(r['sheet']),fontsize=10)
        page.insert_text((3,y+16),str(r['sourcePage']),fontsize=5)
        page.show_pdf_page(fitz.Rect(33,y+1,33+area.width,y+1+area.height),doc,r['sourcePage']-1,clip=area)
        page.draw_line((0,y+h-1),(565,y+h-1),color=(.75,.8,.88),width=.45)
        y+=h
        sheets[-1][2]=y
    index=[]
    for i,(d,pair,h) in enumerate(sheets):
        output=SCR/('panels%02d.png'%(i+1))
        d[0].get_pixmap(matrix=fitz.Matrix(1.84,1.84),clip=fitz.Rect(0,0,565,h)).save(output)
        index.append(pair)
        d.close()
    print('sheets',index)
    for doc in docs.values():doc.close()
if __name__=='__main__':
    with zipfile.ZipFile(WORK/'before.zip') as archive:
        if '--extract'in sys.argv or not out_file.exists():extract()
        rows=matchBoxes()
        put(WORK/'vector-panels.json',rows)
        if '--draw' in sys.argv:draw(rows)
