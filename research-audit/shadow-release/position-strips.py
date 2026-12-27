"""Generate inspection sheets for every unmatched ink region. The source is
above the browser crop. A dot at the dividing line marks each changed x range.
Temporary audit images only. No colours or glyphs in the edition are edited."""
from pathlib import Path
import sys,json
from PIL import Image,ImageDraw,ImageFilter
import numpy as np
root=Path('tmp/shadow-browser')/('ink-archive'if '--remaining'in sys.argv else 'ink')
rows=json.loads((root/'results.json').read_bytes())['rows']
def blocks(unmatched,maxGap=20):
    pos=np.where(np.any(unmatched,axis=0))[0]
    for q in np.split(pos,np.where(np.diff(pos)>maxGap)[0]+1):
        if len(q):
            y=np.where(np.any(unmatched[:,q],axis=1))[0]
            yield int(q[0]),int(y.min()),int(q[-1])+1,int(y.max())+1
W,H=1350,1260
seq=0
def save():
    global seq
    if not count:return
    seq+=1;name='review-%02d'%seq
    page.crop((0,0,W,top+rowHeight)).save(root/(name+'.png'))
    print(name,lo,hi,count)
def fresh():
    global page,top,left,rowHeight,count,lo,hi
    page=Image.new('RGB',(W,H),'#ededed')
    top=left=rowHeight=count=lo=hi=0
fresh()
def put(idx,image):
    global top,left,rowHeight,count,lo,hi
    w,h=image.size
    if left+w+38>W:
        top+=rowHeight;rowHeight=0;left=0
    if top+h+4>H:
        save();fresh()
    if count==0:lo=idx
    hi=idx;count+=1
    ImageDraw.Draw(page).text((left+1,top+2),str(idx),fill='#000')
    page.paste(image,(left+33,top))
    left+=w+38;rowHeight=max(rowHeight,h+4)
for r in rows:
    idx=r['compare']
    if not(r['unmatchedOriginal']or r['unmatchedReader']):continue
    if '--small'in sys.argv and max(r['unmatchedOriginal'],r['unmatchedReader'])>20:continue
    img=Image.open(root/f'{idx:03d}.png').convert('L')
    w,h=img.size;h=(h-9)//2
    a=img.crop((0,0,w,h));b=img.crop((0,h+9,w,h*2+9))
    mask=lambda x:np.asarray(x)<188
    changes=(mask(a)&~mask(b.filter(ImageFilter.MinFilter(5))))|(mask(b)&~mask(a.filter(ImageFilter.MinFilter(5))))
    gaps=list(blocks(changes))
    if sum(x1-x0+44 for x0,y0,x1,y1 in gaps)>w*.75:
        miny,maxy=min(t[1]for t in gaps),max(t[3]for t in gaps)
        gaps=[(0,miny,w,maxy)]
    for x0,y0,x1,y1 in gaps:
        x0=max(0,x0-22);x1=min(w,x1+22);y0=max(0,y0-10);y1=min(h,y1+10)
        s=y1-y0
        pair=Image.new('RGB',(x1-x0,s*2+4),'#deecee')
        pair.paste(a.crop((x0,y0,x1,y1)),(0,0))
        pair.paste(b.crop((x0,y0,x1,y1)),(0,s+4))
        for x in np.where(np.any(changes[y0:y1,x0:x1],axis=0))[0]:
            ImageDraw.Draw(pair).point((int(x),s+1),fill='#bd1124')
        put(idx,pair)
save()
