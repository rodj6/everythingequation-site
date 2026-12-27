"""Investigate the script pairs without a strict direction count. Keep
distinct the repeated candidates, Delta glyphs and individual page readings.
"""
from sequence import *
from runpy import run_path
d=run_path(str(OUT/'script-heights.py'))
audit=read(OUT/'script-remainders.json')
bridge,heat,book,sound,sign=PAPERS
# The PDF and the MathML may identify the same printed triangular capital by
# the increment symbol and the capital Greek letter respectively.
def letter(c):return d['one']('Δ' if c=='∆'else c)
readings={
    (book,148,67):('Q_{j}^{i}','The lower j follows a raised i on Q. It is displaced to the right.'),
    (book,148,78):('M_{b}^{i}','The contraction uses a lower b to the right of the raised i on M.'),
    (book,148,82):('M_{j}^{i}','Both derivatives of M have i raised and j lowered, offset horizontally.'),
    (book,439,11):('b^{j}y','The sum continues on sheet 440. Its argument contains b to the power j times y.'),
    (book,525,36):('r_{a_{p}}','The nested p is below a, which is itself the lower index on r.'),
    (book,1237,80):(r'X^{\sqrt{X}}','The raised X is inside a radical. The power is the square root of X.'),
    (sign,19,72):('aw_j','Both off-diagonal entries have the lowered j on w inside the negative exponent.')
}
output={};unsettled=[];overall=Counter()
for k,item in audit['papers'].items():
    pdf=fitz.open(source(k))
    special=[v for v in item['locations']if not v[6].endswith('candidates')]
    counts=Counter(v[6]for v in item['locations']if v[6].endswith('candidates'))
    assert all(row[8].get(row[5],0)>0 for row in item['locations']if row[6].endswith('candidates'))
    web={u['slug']:u['math']for u in read(WORK/(k+'.web.json.gz'))}
    records=[];examined={}
    for n,slug,num,b,i,up,why,*rest in special:
        tex=web[slug][num-1][2]
        r=dict(sheet=n,chapter=slug,expression=num,base=b,index=i,position=up,texHash=H(tex.encode('utf8')))
        if 'Δ'in (b,i):
            if n not in examined:examined[n]=d['physical'](pdf[n-1],k,n,letter)
            hits=examined[n][b,i]
            r['candidates']=[g for g in hits if g[-1]==up]
            if r['candidates']:counts['Delta continuation']+=1
            else:unsettled.append((k,n,slug,num,b,i,up))
        else:
            test,reason=readings[k,n,num]
            assert test in tex
            r.update(checked=test,observation=reason,physicalSheet=n if n!=439 else 440)
            counts['direct']+=1
        records.append(r)
    print(k,dict(counts),flush=True)
    overall+=counts
    output[k]=dict(counts=counts,followup=records)
print(overall,'without match',len(unsettled),unsettled[:20])
put(WORK/'script-details.json',dict(overall=overall,papers=output,unsettled=unsettled))
assert not unsettled and sum(overall.values())==1740
put(OUT/'script-details.json',dict(scope='Follow-up for the pairs outside the strict direction count. A candidate on the same sheet may occur more than once. Neither the original candidates nor those found after identifying the printed Delta glyph are credited to the strict count. The direct notes concern nine specific indices and identify their expressions.',overall=overall,papers=output))
