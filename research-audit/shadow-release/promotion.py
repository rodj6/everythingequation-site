"""Compare the previous local edition with a staged typesetting before installing.
Cover visible MathML and text as one stream. A change in formula boundaries
must preserve the stream. All old anchor names must remain usable.
"""
from rendered import *
import re
from difflib import SequenceMatcher
def check(id):
    name=sys.argv[sys.argv.index('--baseline')+1] if '--baseline' in sys.argv else 'edition16'
    assert re.fullmatch(r'edition\d+',name)
    baseline=WORK/name
    scratch=WORK/'fresh'
    if '--restore-check' in sys.argv:scratch=Path('.')
    def loadrow(folder,ch):
        slug=ch['slug']
        f=folder/ED/id/(slug+'.html')
        b=f.read_bytes() if f.exists()else gzip.decompress(f.with_suffix('.html.gz').read_bytes())
        return extract(id,ch,b)
    def visible(r):return re.sub(r'\s+','',''.join(r['text'].values()))
    def ids(r):return [v[1]for v in r['marks']]
    def formal(r):return [v[1] for v in r['marks']if v[-1]in ('edition-proof','edition-result')]
    old=read((baseline if '--restore-check' in sys.argv else Path('.'))/AUD/id/'pdf-comparison.json')['units']
    fresh=read(scratch/AUD/id/'pdf-comparison.json')['units']
    assert list(fresh)==list(old)
    result=[]
    for unit in read(scratch/ED/id/'chapters.json'):
        k=unit['slug']
        if fresh[k]==old[k]:continue
        a=loadrow(baseline if '--restore-check' in sys.argv else Path('.'),unit)
        b=loadrow(scratch,unit)
        assert a['html']==old[k]['htmlSha256']and b['html']==fresh[k]['htmlSha256']
        x,y=visible(a),visible(b)
        lost=set(ids(a))-set(ids(b))
        if x!=y:
            n=next((i for i,(a,b)in enumerate(zip(x,y))if a!=b),min(len(x),len(y)))
            print('REVIEW',k,n,repr(x[n-18:n+37]),repr(y[n-18:n+37]))
        if lost:print('Anchors',k,lost)
        assert a['links']==b['links'] and a['images']==b['images'] and formal(a)==formal(b),k
        result.append(dict(unit=k,old=a['html'],new=b['html'],sameContent=x==y,textMathML=H(y.encode()),
                           oldExpressions=len(a['math']),newExpressions=len(b['math']),formal=len(formal(a)),
                           added=sorted(set(ids(b))-set(ids(a))),retired=sorted(lost)))
    print(id,len(result),'units. All proof and statement sequences, images and links identical.')
    assert all(x['sameContent']and not x['retired'] for x in result)
    if result:
        put(OUT/(id+'.promotion.json'),result)
        if '--save' in sys.argv:
            import shutil
            folder=baseline
            for path in [AUD/id/'pdf-comparison.json',AUD/id/'edition.json.gz',ED/id/'chapters.json',*[ED/id/(v['unit']+'.html.gz')for v in result]]:
                dst=folder/path
                dst.parent.mkdir(exist_ok=True,parents=True)
                assert not dst.exists()or H(dst.read_bytes())==H(path.read_bytes())
                shutil.copyfile(path,dst)
if __name__=='__main__':check('reflective-mathematics')
