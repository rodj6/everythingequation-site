"""Second diagnostic for the figure threshold flags. Use saved browser
renders and exact paper crops from figure-ink.py. Preserve the first test.
"""
from printed import *
from PIL import Image,ImageFilter
import numpy as np
folder=Path('tmp/shadow-browser/figures')
report=read(OUT/'figure-ink.json')
def tone(file):return np.asarray(Image.open(folder/file).convert('RGB')).min(axis=2)
def faint(a):return np.asarray(Image.fromarray(a).filter(ImageFilter.MinFilter(5)))
rows=[]
for row in report['figures']:
    if not any(q['different']for t in row['readings'].values() for q in t.values()):continue
    assert H((folder/row['file']).read_bytes())==row['renderSHA']
    src=tone('pdf-'+row['file']);image=tone(row['file'])
    other={'pdf':(src,faint(image)),'reader':(image,faint(src))}
    checks=[]
    for k,arms in row['readings'].items():
        for label,(a,b)in other.items():
            yy,xx=np.where((a<int(k))&(b>=int(k)))
            if not len(yy):continue
            assert len(yy)==arms[label]['different']
            nearby=b[yy,xx]
            absent=int((nearby==255).sum())
            checks.append(dict(limit=int(k),image=label,pixels=len(yy),brightestNeighbour=int(nearby.max()),
                withoutCounterpart=absent,largestToneChange=int((nearby.astype(int)-a[yy,xx]).max())))
            if absent:print(row['id'],label,absent)
    rows.append(dict(id=row['id'],checks=checks))
total=sum(c['withoutCounterpart']for r in rows for c in r['checks'])
print(len(rows),'flagged images',total,'marks without nearby ink')
put(OUT/'figure-differences.json',dict(build=report['build'],scope='The first pass flags differences using the same brightness threshold on either side. This second pass checks whether the corresponding neighbourhood is white throughout. The original thresholds, crops and results remain available. Colour smoothing can differ even with no missing mark.',
    direct={'reflective-mathematics:figure:1.1':'Both five-point grids, pale rules, arrows and the common size label are present in both renderings.',
    'sounding-the-source:figure:2':'The thin axis at the left of the three probability curves is present in both renderings, along with the two dotted vertical guides and the point labels.'},
    withoutCounterpart=total,figures=rows))
assert total==0
