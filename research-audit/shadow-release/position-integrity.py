"""Freeze and verify coverage of the historical SVG display inventory.
The first run, with --inventory, imports the read-only pre-edit inventory.
For replay, run position-images.mjs and position-ink.py twice, first normally
then with --remaining on both commands. This script compares the resulting
measurements to the individually reviewed cases. Ink is a triage metric.
"""
from pathlib import Path
from lxml import etree
from collections import Counter
import json, hashlib, os, sys

A=Path(__file__).resolve().parent
asset=Path("public/publications/research-editions")
from baseline import WORK as scratch
T=Path("tmp/shadow-browser")
out=A/'position-integrity.json'
def read(path):return json.loads(path.read_bytes())
def sha(b):return hashlib.sha256(b).hexdigest()
def metric(r):return [r[k] for k in ('sourcePixels','visiblePixels','unmatchedOriginal','unmatchedReader')]
def regions(sub):
    meta=read(T/sub/'regions.json')
    res=read(T/sub/'results.json')
    assert meta['scale']==2 and len(meta['all'])==len(res['rows'])==res['count']
    result={}
    for b,r in zip(meta['all'],res['rows']):
        k=b['work'],b['primary']
        assert k not in result and ':'.join(k)==r['id']
        result[k]=b|r
    return result
pos=read(A/'position-readings.json')
chosen={(w,id):v for w,d in pos.items() for id,v in d['readings'].items()}
peers={(w,v['peer']):id for (w,id),v in chosen.items() if v.get('peer')}
corrections={
    68:'Adjusted the comparison to the historical fitted viewBox. Intersection and bar checked separately.',
    69:'Recovered the missing bar over D in the page 17 formula.',
    70:'Checked the neighbouring intersection and the bar over C on the same line.',
    108:'Excluded a line at the bottom of the closure of the effective cone.',
    110:'Restored the large sum over a and b.',
    119:'Restored the large sum with the index u in U.',
    249:'Excluded the unrelated rule under T1.',
    258:'Excluded an extra mark underneath the R off expression.'
}
notes={
 58:'Foot of the preceding line above (6.6).',60:'Foot of the preceding line above (6.8).',
 64:'Preceding Family A display has its own record.',80:'Thin strokes of (8.3).',
 244:'Thin strokes at the print resolution.',307:'Thin strokes at the print resolution.',
 904:'Thin strokes at the print resolution.',1233:'Theorem 8.23 is a separate block above the radical.',
 1251:'Foot of preceding prose at top left.',1318:'Thin strokes in several stacked definitions of (8.135).',
 1362:'Adjacent text across the top.',1390:'Foot of the preceding line above the contour integral.',
 1404:'Preceding and following prose read outside the display.'
}
if '--inventory' in sys.argv:
    assert not out.exists(), 'Do not replace an existing review'
    originals=[]
    for v in read(scratch/'vector-captions.json'):
        v['captionSha256']=sha(v.pop('raw').encode('utf8'))
        originals.append(v)
    prev={}
    for line in (scratch/'inkcheck2.log').read_text('utf8').splitlines():
        a=line.split()
        if len(a)==6:prev[a[1]]=list(map(int,a[2:]))
    assert len(prev)==146
else:
    report=read(out)
    originals=report['inventory']
    prev=report['firstPass']['questions']
V={(x['work'],x['anchor']):x for x in originals}
selected=regions('ink')
archived=regions('ink-archive')
inline=set(selected)-set(chosen)
assert len(originals)==len(V)==2013
assert len(archived)==1694 and len(chosen)==314 and len(inline)==11 and len(peers)==5
assert not inline.intersection(V) and set(chosen)<=set(selected)
assert set(archived)|set(chosen)|set(peers)==set(V)
assert set(archived).isdisjoint(chosen) and set(peers).isdisjoint(chosen)
assert set(prev)<=set(r['id']for r in selected.values())
sha256={work:sha((asset/(work+'.pdf')).read_bytes())for work in pos}
assert all(sha256[w]==v['sourceSha256']for w,v in pos.items())
last=None
for k,v in V.items():
    name,anchor=k
    if k in chosen:
        m=chosen[k]
        assert m['chapter']==v['chapter']and m['page']==v['page']
        assert sha(m['positional'].encode('utf8'))==v['captionSha256']
    path=asset/name/'notation'/('p-%04d.svg'%v['page'])
    if path!=last:
        doc=etree.parse(str(path))
        index={s.get('id'):s for s in doc.iter()if s.get('id')}
        last=path
    symbol=index[anchor]
    assert sha(etree.tostring(symbol))==v['shape'],k
    x,y,w,h=map(float,symbol.get('viewBox').split())
    assert v['rect']==[x,y,x+w,y+h]
    if k in peers:
        assert (name,peers[k])in selected
        assert V[name,peers[k]]['page']==v['page']
    else:
        r=(selected if k in chosen else archived)[k]
        assert r['page']==v['page']and r['work']==name
rows=[]
for group,entries in [('reviewed',selected),('retained',archived)]:
    for k,r in entries.items():
        id=r['id']
        n=r['compare']
        magnitude=max(metric(r)[-2:])
        assert min(metric(r)[:2])>0
        row=dict(id=id,n=n,group=group,anchor=r['k'],page=r['page'],region=r['region'],width=r['w'],height=r['h'],pixels=metric(r))
        if r['clipped']:row['pageClip']=True
        if r['joined']:row['joined']=True
        if k in inline:row['inline']=True
        if group=='reviewed':
            if n in corrections:row['review']=corrections[n]
            elif magnitude>20:row['review']='Compared the printed terms and adjacent material directly with the assembled crop.'
            elif magnitude:row['review']='Reviewed paired images for differences at endpoints and fine strokes.'
            else:row['review']='Source reading checked. No unmatched ink.'
        elif magnitude>20:row['review']=notes[n]
        elif magnitude:row['review']='Reviewed paired images. No missing term identified.'
        else:row['review']='Automated comparison. No unmatched ink.'
        rows.append(row)
counts=dict(covered=len(V),current=len(archived)+len(chosen),assembledPeers=len(peers),inlineNeighbours=len(inline),
            currentReadings=len(chosen),unchanged=len(archived),inkPairs=len(rows),
            selectedDifferences=sum(max(metric(r)[-2:])>0 for r in selected.values()),
            otherDifferences=sum(max(metric(r)[-2:])>0 for r in archived.values()))
result=dict(scope='Five prior editions with printed SVG mathematics. This inventory measures display coverage, not proof validity. The native TeX editions have separate tests.',
            method='Two pixels per PDF point. Count dark pixels under 188, with a two-pixel neighbourhood allowance. Full rectangles can hold parts of adjoining prose or mathematics in other blocks.',
            columns=['PDF ink','Chromium ink','unmatched PDF ink','unmatched Chromium ink'],
            counts=counts,pdfSha256=sha256,firstPass=dict(scope='324 initial reading comparisons, with questions before the six crop changes, adjacent repair and viewBox correction.',questions=prev),
            merged={':'.join(k):v for k,v in peers.items()},inventory=originals,comparisons=rows)
if '--inventory' in sys.argv:out.write_text(json.dumps(result,ensure_ascii=False,separators=(',',':'))+'\n','utf8')
else:
    changes=[]
    for a,b in zip(report['comparisons'],rows,strict=True):
        if a==b:continue
        changes.append([a['id'],a['pixels'],b['pixels']])
        # At replay, one threshold pixel changes in (9.8), fixed-prime,
        # p. 41. Compared pair 277 against the PDF again. Identical bounds,
        # unchanged SVG source, zero outlying pixels on either side.
        assert a['id']=='fixed-prime:p-0041-b-04' and a['n']==277
        assert a['pixels']==[1791,1657,0,0] and b==dict(a,pixels=[1791,1656,0,0])
        b['pixels']=a['pixels']
    print('Pixel changes or differing geometry in replay',len(changes),changes[:6])
    assert report==result,'Review any platform or rendering differences. Preserve original results.'
    if not any(read(T/d/'regions.json')['stage'] for d in ['ink','ink-archive']):
        (A/'position-render-check.json').write_text(json.dumps(dict(counts=counts,artwork='All checked against the frozen symbol hashes.',differences=changes),indent=1)+'\n','utf8')
print(counts,Counter(r['work']for r in V.values()))
