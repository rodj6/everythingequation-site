"""Independent review for bottom notes, annotations and small print.
Run this after printed.py. The page ledger also tests text away from rules.
"""
from printed import *
from collections import Counter
def scan(paper):
    d=read(WORK/(paper+'.printed.json.gz'))
    assert H(source(paper).read_bytes())==d['pdf']
    notes=[];areas=[];fonts=Counter();kinds=Counter();names=[]
    for p in d['pages']:
        for name in p['dest']:
            if re.search(r'footnote|endnote|marginnote',name,re.I):names.append([p['number'],name])
        for font,size,x,y,b,c,s in p['glyphs']:
            if len(re.sub(r'[^a-z]','',s))>=8 and re.search(r'[a-z]{4}',s):
                fonts[round(size,1)]+=len(s)
    body=fonts.most_common()[0][0]
    doc=fitz.open(source(paper))
    assert len(doc)==len(d['pages'])
    for page,p in zip(doc,d['pages']):
        n=p['number']
        for ann in page.annots()or []:
            kinds[ann.type[1]]+=1
            if ann.info.get('content'):notes.append(dict(page=n,kind=ann.type[1],bounds=list(ann.rect),contents=ann.info.get('content')))
        h=page.rect.height;w=page.rect.width
        runs=[]
        for f,s,x,y,b,c,t in p['glyphs']:
            if y<h*.5 or s>=body*.94 or len(re.sub(r'[^A-Za-z]','',t))<6:continue
            if re.search(r'[a-z]{3,}',t):runs.append([round(x,1),round(y,1),s,f,t])
        rules=[]
        for path in page.get_drawings():
            r=path['rect']
            if r.y0<h*.45 or r.height>2 or r.x0>w*.29 or not w*.12<=r.width<=w*.43:continue
            rules.append([round(r.x0,1),round(r.y0,1),round(r.width,1)])
        if runs or rules:areas.append(dict(page=n,runs=runs,rules=rules))
    doc.close()
    audit=dict(pdf=d['pdf'],body=body,fonts=fonts,destinations=names,annotations=kinds,contents=notes,candidates=areas)
    put(WORK/(paper+'.small-print.json'),audit)
    print(paper,body,'named',len(names),'annotations',kinds,'with contents',len(notes),
        'candidate pages',len(areas),'rules',sum(len(x['rules'])for x in areas),
        'small runs',sum(len(x['runs'])for x in areas),flush=True)
if __name__=='__main__':
    for paper in sys.argv[1:] or PAPERS:scan(paper)
