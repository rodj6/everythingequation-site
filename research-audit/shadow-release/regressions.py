"""Check old route continuity, links, controls, text and mathematical expressions."""
from baseline import load,put,OUT,WORK,H
from collections import Counter
import re,sys
from urllib.parse import urlsplit
def counts(x):
    ctr=lambda f:sum(len(p[f]) for p in x['pages'].values())
    return dict(pages=len(x['pages']),data=len(x['bodies']),redirects=len(x['redirects']),expressions=ctr('maths'),headings=ctr('headings'),anchorInstances=ctr('ids'),controls=ctr('controls'),missingAlt=ctr('missingAlts'),links=ctr('links'),characters=sum(len(p['text']) for p in x['pages'].values()))
def words(t):
    return re.findall(r'[\w]+',t.lower())
def compare(a,b):
    old,new=load(a),load(b)
    A,B=old['pages'],new['pages']
    lost=lambda k:sorted(set(old[k])-set(new[k]))
    changes={}
    count=Counter()
    hrefs=Counter(l for p in A.values() for l in p['links'])
    newhrefs=Counter(l for p in B.values() for l in p['links'])
    shared=Counter(c for p in A.values() for c in p['controls'])
    norm=lambda s: re.sub(r'\s+','',s)
    for path in sorted(A.keys()&B.keys()):
        x,y=A[path],B[path]
        q={}
        for k in ('ids','assets','headings','maths','controls','links'):
            if x[k]==y[k]:continue
            if k=='maths':
                diff=Counter(map(norm,x[k]))-Counter(map(norm,y[k]))
            else:
                diff=Counter(x[k])-Counter(y[k])
            if k=='links':diff=Counter({l:v for l,v in diff.items() if hrefs[l]<len(A)/3})
            if k=='controls':diff=Counter({c:v for c,v in diff.items() if shared[c]<len(A)/3})
            if k=='assets':diff=Counter({c:v for c,v in diff.items() if not c.startswith('/shadow/')})
            if diff:q[k]=list(diff.elements())
        if x['text']!=y['text']:
            wx,wy=words(x['text']),words(y['text'])
            dec=Counter(wx)-Counter(wy)
            if dec:
                q['textLoss']=dict(before=len(wx),after=len(wy),missing=sum(dec.values()),words=dict(dec.most_common(35)))
        if q:changes[path]=q;count.update(q.keys())
    report=dict(before=counts(old),after=counts(new),lostPages=lost('pages'),lostBodies=lost('bodies'),lostRedirects=[r for r in old['redirects'] if r not in new['redirects']],addedPages=len(B.keys()-A.keys()),noInbound=sorted((k,h) for k,h in hrefs.items() if k.startswith('/') and k not in newhrefs),globalControls=[(c,n) for c,n in shared.items() if n>=len(A)/3 and c not in B['/']['controls']],changed=dict(count),changes=changes)
    file=OUT/(a+'-to-'+b+'.json')
    put(file,report)
    print(file,{k:v if not isinstance(v,list) else len(v) for k,v in report.items() if k!='changes'})
    for k in ('ids','maths','controls','textLoss'):
        print(k,[(p,len(row[k]) if k!='textLoss' else row[k]['missing']) for p,row in changes.items() if k in row and (k!='textLoss' or row[k]['missing']>20)][:15])
if __name__=='__main__':compare(*sys.argv[1:3])
