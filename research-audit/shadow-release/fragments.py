"""Review residual joins in the printed text and guard against dropped tokens."""
from printed import *
sys.path.insert(0,'scripts/research/pdfmath')
from build import texts
def balance(x):return x.count('(')+x.count('[')-x.count(')')-x.count(']')
def unresolved(a):
    for j,n in enumerate(a):
        x=n.get('m','')
        if not x or n.get('h'):continue
        plus=balance(x)
        if plus:
            def short(z):
                return ('<' if z.get('h') else '')+('$'+z['m'] if z.get('m') else z.get('s','@'))[:27]
            pre='|'.join(map(short,a[max(0,j-2):j]))
            tail='|'.join(map(short,a[j+1:j+4]))
            yield n['k'],plus,pre,x[-33:]if plus>0 else x[:33],tail
if __name__=='__main__':
    for id in list(PAPERS)[:4]:
        doc=read(AUD/id/'edition.json.gz')
        rows=[r for a in texts(doc['units']) for r in unresolved(a)]
        put(OUT/(id+'.delimiters.json'),rows)
        print(id,len(rows),'inline delimiters requiring context')
