"""Compare the ink of the staged or installed browser displays with the
pinned physical PDF regions. Write any discrepant pair vertically. A region
can include adjacent printed words intentionally excluded by the reader.
Treat differences as a review list, not an equivalence certificate."""
from pathlib import Path
import json,sys,collections,hashlib
import pymupdf as fitz
from PIL import Image,ImageFilter
import numpy as np
root=Path('tmp/shadow-browser')/('ink-archive' if '--remaining' in sys.argv else 'ink')
meta=json.loads((root/'regions.json').read_bytes())
s=meta['scale']
asset=Path('public/publications/research-editions')
docs={}
rows=[]
last=None
def mask(im):
    return np.asarray(im)<188
def diff(a,b):
    extra=mask(a)&~mask(b.filter(ImageFilter.MinFilter(5)))
    return int(extra.sum())
for i,r in enumerate(meta['all'],1):
    w=r['work']
    if w not in docs:docs[w]=fitz.open(asset/(w+'.pdf'))
    if r['file']!=last:
        last=r['file'];sheet=Image.open(root/last).convert('L')
    x,y,_,_=r['region']
    a,b=round(s*r['w']),round(s*r['h'])
    H=r['y']*s
    title=w+':'+r['primary']
    rendered=sheet.crop((0,H,a,H+b))
    page=docs[w][r['page']-1]
    px=page.get_pixmap(matrix=fitz.Matrix(s,0,0,s,-s*x,-s*y),clip=fitz.Rect(r['region']),colorspace=fitz.csGRAY,alpha=False)
    raw=Image.frombytes('L',(px.width,px.height),px.samples)
    # Only fit a preserved viewBox whose aspect ratio changed during the
    # historical alignment. A one-pixel rounding difference on a short
    # typeset line must not rescale the width of every symbol.
    factor=min(r['w']/(r['region'][2]-x),r['h']/(r['region'][3]-y))
    if factor<.9999:
        raw=raw.resize((round(factor*raw.width),round(factor*raw.height)),Image.Resampling.LANCZOS)
        place=((a-raw.width)//2,(b-raw.height)//2)
    else:place=(px.x,px.y)
    printed=Image.new('L',(a,b),255);printed.paste(raw,place)
    loss=diff(printed,rendered)
    added=diff(rendered,printed)
    original=int(mask(printed).sum())
    seen=int(mask(rendered).sum())
    assert seen>0 and original>0,title
    rows.append(dict(id=title,compare=i,sourcePixels=original,visiblePixels=seen,unmatchedOriginal=loss,unmatchedReader=added))
    both=Image.new('L',(a,b*2+9),255)
    both.paste(printed,(0,0));both.paste(rendered,(0,b+9))
    both.paste(155,(0,b+4,a,b+5))
    both.save(root/f'{i:03d}.png')
    if loss or added:
        print(i,title,original,seen,loss,added)
report={'stage':meta['stage'],'scope':'Printed page (top) and original SVG in Chromium (bottom) at two pixels per point. Check for extra, missing or shifted ink exceeding two pixels. Bounding boxes may intersect a neighbouring line. See review notes.','count':len(rows),'questions':sum(r['unmatchedOriginal']+r['unmatchedReader']>0 for r in rows),'rows':rows}
(root/'results.json').write_text(json.dumps(report),encoding='utf8')
print(len(rows),report['questions'])
