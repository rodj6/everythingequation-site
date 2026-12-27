"""Screen older printed displays for fragments and vertical overlaps.
Paired rows in the gallery are only candidates. Inspect the print before
choosing between an independent display and a raised/lowered inline part.
"""
import json, os, re, sys
from pathlib import Path
from collections import Counter,defaultdict
import pymupdf as fitz

from baseline import WORK as W
T=Path('tmp/shadow-browser/overlap')
T.mkdir(parents=True,exist_ok=True)
assets=Path('public/publications/research-editions')
allrows=json.loads((W/'vector-captions.json').read_bytes())
groups=defaultdict(list)
for r in allrows:groups[(r['work'],r['page'])].append(r)
screen=[]
def rect(raw):
    x,y,w,h=map(float,raw.split())
    return fitz.Rect(x,y,x+w,y+h)
for (work,no),records in groups.items():
    sprite=(assets/work/'notation'/('p-%04d.svg'%no)).read_text('utf8')
    boxes={id:rect(raw)for id,raw in re.findall(r'<symbol id="(p-[^"]+)" viewBox="([^"]+)"',sprite)}
    for r in records:
        a=boxes[r['anchor']]
        fits=[]
        for k,b in boxes.items():
            if k==r['anchor'] or not ((a.x0-2<b.x1 and a.x1+2>b.x0)and (a.y0-2<b.y1 and a.y1+2>b.y0)):continue
            amount=(a&b).get_area()/min(a.get_area(),b.get_area())
            fits.append([round(amount,3),k,[b.x0,b.y0,b.x1,b.y1]])
        fits.sort(reverse=True)
        top=fits[0][0]if fits else 0
        flags=[]
        if top>=.15:flags.append('overlap')
        elif top>=.035:flags.append('touch')
        if a.width<40 or len(r['raw'])<13:flags.append('narrow')
        if r['raw'].startswith(('^','_')):flags.append('detached')
        if r['raw'].startswith('$$'):flags.append('alreadyChecked')
        if fits and a.height<11 and a.width<76:flags.append('thin')
        screen.append(dict(r,fits=fits,flags=flags,top=top))
questions=[x for x in screen if set(x['flags'])-{'alreadyChecked','detached'}]
questions.sort(key=lambda r:(0 if r['top']>=.15 or 'narrow'in r['flags']else 1,r['id']))
for n,r in enumerate(questions,1):r['case']=n
(W/'position-geometry.json').write_text(json.dumps(screen,ensure_ascii=False),encoding='utf8')
(T/'questions.json').write_text(json.dumps(questions,ensure_ascii=False,indent=1),encoding='utf8')
print(len(screen),len(questions),Counter(w for x in questions for w in x['flags']))
print('end first',max(r['case']for r in questions if r['top']>=.15 or 'narrow'in r['flags']))
if '--pages' in sys.argv:
    papers={}
    for r in questions:
        name=r['work']
        if name not in papers:papers[name]=fitz.open(assets/(name+'.pdf'))
        page=papers[name][r['page']-1]
        region=fitz.Rect(*r['rect'])
        v=region
        if r['fits']:v=region|fitz.Rect(*r['fits'][0][-1])
        left=min(60,v.x0)
        right=max(v.x1,page.rect.width-60)
        view=fitz.Rect(left-6,v.y0-9,right+6,v.y1+9)
        page.get_pixmap(clip=view,matrix=fitz.Matrix(1.75,1.75)).save(T/('%03d.png'%r['case']))
