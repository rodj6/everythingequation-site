"""Check the joins against the unjoined native transcription.
Only whitespace, presentation commands and the nine detached accents may vary.
Runs BEFORE installing a new replay. Re-running uses the pinned source documents.
"""
from printed import *
sys.path.insert(0,'scripts/research/pdfmath')
from build import walk, texts
from proofread import continuous_math
from seams import stitch
from zipfile import ZipFile
from copy import deepcopy
def norm(nodes):
    s=''.join(n.get('m',n.get('s','')) for n in nodes)
    s=re.sub(r'\\check\{(\\nu|[bHB])\}',r'ˇ\1',s)
    s=s.replace(r'\mathbf{1}','1').replace(r'\#','#')
    s=re.sub(r'\\(?:text|operatorname|mathrm|mathbf)\{([^{}]*)\}',r'\1',s)
    s=re.sub(r'\\(min|max|cos|sin|ln|log|lim|sup|inf)\b',r'\1',s).replace('\\ ',' ')
    return re.sub(r'\s','',s)
def inspect(id):
    with ZipFile(WORK/'before.zip') as z:
        doc=json.loads(gzip.decompress(z.read('research-audit/'+id+'/edition.json.gz')))
    joins=[]
    for u in doc['units']:
        for a in texts(u):
            if not any('m' in n for n in a): continue
            prev=deepcopy(a)
            continuous_math(a)
            stitch(a)
            if a==prev:continue
            assert norm(a)==norm(prev),(u['slug'],norm(prev),norm(a))
            old={n['k']:n['m'] for n in prev if 'k' in n}
            assert [n.get('h') for n in prev if n.get('h')]==[n.get('h') for n in a if n.get('h')]
            assert '+'.join(old)=='+'.join(n['k'] for n in a if n.get('k'))
            for n in a:
                k=n.get('k')
                if not k or n['m']==old.get(k):continue
                joins.append([u['slug'],k,n['m']])
    print(id,len(joins),'reassembled expressions on',len(set(n[1].split(':')[0] for n in joins)),'pages',flush=True)
    put(OUT/(id+'.joins.json'),joins)
for id in list(PAPERS)[:3]:inspect(id)
