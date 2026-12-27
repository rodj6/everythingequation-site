"""Classify differences after a new independent reconstruction.
Only approved classes pass. Writes the live transcript only on --install.
"""
from printed import *
import pickle,shutil
sys.path.insert(0,'scripts/research/pdfmath')
from proofread import review
from build import texts,walk
from copy import deepcopy

def verify(id,install=False):
    root=WORK/'fresh'
    file=AUD/id/'edition.json.gz'
    new=read(root/file)
    if id=='sounding-the-source':
        old=read(file)
    else:
        from zipfile import ZipFile
        with ZipFile(WORK/'before.zip') as z:
            old=json.loads(gzip.decompress(z.read(file.as_posix())))
    proofs=lambda work:sum(b['type']=='proof' for u in work['units'] for b in walk(u['blocks']))
    assert old.keys()==new.keys() and proofs(old)==proofs(new)
    log=dict(original=H(json.dumps(old,ensure_ascii=False).encode()),fresh=H(json.dumps(new,ensure_ascii=False).encode()),units=len(old['units']),proofs=proofs(new))
    assert len(old['units'])==len(new['units'])
    log['changes']=[x['slug'] for x,y in zip(old['units'],new['units']) if x!=y]
    if id!='sounding-the-source':review(old,texts)
    else:
        fixed=0
        for a in texts(old['units']):
            for n in a:
                h=n.get('h')
                if isinstance(h,list) and h[0]=='section-9' and h[1].startswith('eq-9.') and n.get('s') in ('9.1','9.4') and h[1]!='eq-'+n['s']:
                    assert (n['s'],h[1]) in [('9.1','eq-9.2'),('9.4','eq-9.3')]
                    h[1]='eq-'+n['s']
                    fixed+=1
        assert fixed in (0,3)
    overrides=AUD/id/'formula-overrides.json'
    replacements=read(overrides) if overrides.exists() else {}
    applied=[]
    def apply(node):
        if isinstance(node,dict):
            for fld,k in [('m',node.get('k')),('tex',(node.get('keys') or [None])[0])]:
                if '(_{' in (node.get(fld) or ''):
                    assert k in replacements and r'\begin{smallmatrix}' in replacements[k]['tex']
                    node[fld]=replacements[k]['tex']
                    applied.append(k)
            for v in node.values():apply(v)
        if isinstance(node,list):
            for v in node:apply(v)
    apply(old)
    log['repairedMatrices']=applied
    remain=[x['slug'] for x,y in zip(old['units'],new['units']) if x!=y]
    print(id,len(log['changes']),'changes,',len(applied),'matrices',len(remain),'unresolved',remain[:7])
    if remain:
        import difflib
        oldtxt=[];newtxt=[]
        for x,y in zip(old['units'],new['units']):
            if x==y:continue
            oldtxt+=json.dumps(x,indent=1,ensure_ascii=False).splitlines()
            newtxt+=json.dumps(y,indent=1,ensure_ascii=False).splitlines()
        for line in list(difflib.unified_diff(oldtxt,newtxt,n=0))[:36]:print(line[:160])
    assert old==new
    ledger=read(root/'tmp/pdfmath-cache/build'/(id+'.ledger.json'))
    log.update(fragments=len(ledger['formulas']),notes=ledger['notes'],lineBreaks=ledger['hyphens'],open=[q for q in ledger['formulas'] if q.get('problem')])
    print(id,len(log['notes']),'notes,',len(log['lineBreaks']),'word breaks,',len(log['open']),'exceptions')
    put(OUT/(id+'.replay.json'),log)
    if install:shutil.copyfile(root/file,file)
if __name__=='__main__':
    for id in [p for p in sys.argv[1:] if not p.startswith('--')] or list(PAPERS)[:4]:verify(id,'--install' in sys.argv)
