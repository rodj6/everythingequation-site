"""Scan the positioned text for centred rows still classified as paragraphs.
Read cached PDF operators, including text before the first mathematical glyph.
The unit positions choose candidate rows. The original glyphs measure the
margins and gaps. This is an inspection queue, not an automatic reclassifier.
"""
from printed import *
import pickle
from collections import defaultdict
sys.path.insert(0,'scripts/research/pdfmath')
from build import walk,flat
def inspect(id,name):
    bypage=defaultdict(list)
    for u in read(AUD/id/'edition.json.gz')['units']:
        for b in walk(u['blocks']):
            if b.get('type')=='p' and b.get('y'):bypage[b['page']].append([u['slug'],b])
    F=WORK/'fresh/tmp/pdfmath-cache/pages'/name
    output=[];metrics=Counter()
    for f in sorted(F.glob('[0-9]*.pkl')):
        for p,(raw,*_)in pickle.loads(f.read_bytes()).items():
            if p not in bypage:continue
            letters=[g for g in raw if g[0]=='g' and g[3]>=8.7 and g[6]>60]
            if not letters:continue
            if name=='reflective':left=68 if p%2 else 59.5;right=left+434
            else:
                left=round(min(g[4]for g in letters),1)
                right=round(max(g[5]for g in letters),1)
            for slug,b in bypage[p]:
                metrics['paragraphs']+=1
                y=b['y'];row=[g for g in letters if abs(g[6]-y)<2.3]
                if not row:continue
                l=min(g[4]for g in row)-left;r=right-max(g[5] for g in row)
                near=min([y-g[6]for g in letters if y-g[6]>3.2]+[90])
                after=min([g[6]-y for g in letters if g[6]-y>3.2]+[90])
                mm=[n for n in b['nodes']if 'm'in n]
                words0=flat(b['nodes'])
                plain=''.join(n.get('s','')for n in b['nodes'])
                if abs(l-r)<5 and min(l,r)>3:
                    issue='centre'
                elif min(l,r)>16 and (mm or near+after>35):
                    issue='indented'
                elif min(near,after)>17 and len(plain)<88 and mm:
                    issue='separated'
                elif mm and (len(plain.strip(' ,.'))==0 or r'\quad' in words0 or r'\qquad' in words0):
                    issue='operator'
                else: continue
                output.append([slug,p,round(y),round(l),round(r),round(near),round(after),issue,words0[:180]])
                metrics[issue]+=1
    put(WORK/(id+'.centres.json'),output)
    print(id,len(output),dict(metrics))
if __name__=='__main__':
    for id,abbr in zip(list(PAPERS)[:4],['bridge','groups','reflective','sounding']):inspect(id,abbr)
