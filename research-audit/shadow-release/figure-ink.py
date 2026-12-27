"""Compare decoded public image pixels with a direct reading of the PDF.
A two-pixel spatial allowance handles antialiasing. Keep both counts,
not just a percentage. Review deviations against the original colour image.
"""
from printed import *
import numpy as np
from PIL import Image, ImageFilter
folder=Path('tmp/shadow-browser/figures')
meta=read(folder/'manifest.json')
s=meta['scale']
assert meta['build']==Path('.next/BUILD_ID').read_text('utf-8').strip()
def difference(first,other,limit,reach):
    a=np.array(first)<limit
    b=np.array(other.filter(ImageFilter.MinFilter(reach)))<limit
    y,x=np.where(a&~b)
    return dict(ink=int(a.sum()),different=len(y),bounds=[int(x.min()),int(y.min()),int(x.max()),int(y.max())]if len(x)else None)
docs={}
traces=[]
for i,r in enumerate(meta['results'],1):
    id=r['paper']
    if id not in docs:docs[id]=fitz.open(source(id))
    p=docs[id][r['page']-1]
    assert H((folder/r['file']).read_bytes())==r['renderSHA']
    assert H(Path('public'+r['src']).read_bytes())==r['sourceSHA']
    img=Image.open(folder/r['file']).convert('RGB')
    x,y,_,_=r['region']
    pix=p.get_pixmap(matrix=fitz.Matrix(s,0,0,s,-s*x,-s*y),colorspace=fitz.csRGB,
        clip=fitz.Rect(r['region']),alpha=False,annots=False)
    src=Image.new('RGB',img.size,'white')
    src.paste(Image.frombytes('RGB',(pix.width,pix.height),pix.samples),(pix.x,pix.y))
    # Test dark lettering and coloured marks separately. The minimum
    # channel also picks up blue and gold ink with a light luminance.
    def channel(z):return Image.fromarray(np.asarray(z).min(axis=2))
    alpha,beta=channel(src),channel(img)
    tests={}
    for level in [172,228]:
        a,b=difference(alpha,beta,level,5),difference(beta,alpha,level,5)
        assert a['ink'] and b['ink'],r['id']
        tests[str(level)]=dict(pdf=a,reader=b)
    row={**r,'readings':tests}
    traces.append(row)
    if any(v['different']for both in tests.values()for v in both.values()):
        print(i,r['id'],[(d['different'],d['bounds'])for both in tests.values()for d in both.values()if d['different']])
        src.save(folder/('pdf-'+r['file']))
for doc in docs.values():doc.close()
totals={key:sum(v['readings'][key]['pdf']['different']+v['readings'][key]['reader']['different']for v in traces)for key in ['172','228']}
print('figures',len(traces),totals)
assert not meta['errors'] and len(traces)==len(set(r['id']for r in traces))==72
put(OUT/'figure-ink.json',dict(scope='Chromium against direct MuPDF rendering at three pixels per point. Test the minimum RGB channel at two thresholds with a two pixel spatial allowance. This detects local losses. It cannot certify the meaning of a caption.',
    build=meta['build'],scale=s,totals=totals,figures=traces))
