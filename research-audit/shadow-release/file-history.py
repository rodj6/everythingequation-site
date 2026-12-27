"""Offline conservation check. Read the saved tree and Git blob IDs in memory.
Exclude the generated Next build here. Its contents are covered by route inventories.
"""
from baseline import *
from lxml import etree
import subprocess
def oid(b):return hashlib.sha1(b'blob '+str(len(b)).encode()+b'\0'+b).hexdigest()
def domain(p):return p.split('/')[0] if '/' in p else 'top'
def history():
    prev=zipfile.ZipFile(WORK/'before.zip')
    hashes=json.loads((WORK/'hashes.json').read_text('utf-8-sig'))
    head=(WORK/'head.txt').read_text(encoding='utf-8-sig').strip()
    git={}
    assert head==subprocess.check_output(['git','rev-parse','HEAD']).decode().strip()
    for rec in subprocess.check_output(['git','ls-tree','-rz',head]).strip(b'\0').split(b'\0'):
        meta,fn=rec.split(b'\t',1)
        typ,digest=meta.split()[1:]
        assert typ==b'blob'
        git[fn.decode()]=digest.decode()
    report={'head':head,'tracked':len(git),'saved':len(hashes)}
    counts=collections.defaultdict(collections.Counter);before={};after={}
    for p,digest in git.items():
        if p not in hashes:
            assert p=='.cache/.gitkeep' and oid(Path(p).read_bytes())==digest
            counts[domain(p)]['outsideSnapshot']+=1
            continue
        data=prev.read(p)
        if digest==oid(data):status='identical'
        elif digest==oid(norm(data)):status='line endings'
        else:
            status='changed'
            before[p]={'gitBlob':digest,'localSha256':hashes[p][1]}
        counts[domain(p)][status]+=1
    report['gitToRedesign']=counts
    report['gitDifferences']=before
    print('Git versus saved snapshot',len(git),len(before),'differ beyond line endings',collections.Counter(map(domain,before)),flush=True)
    if '--git' in sys.argv:
        put(WORK/'git-file-history.json',report)
        return
    counts=collections.defaultdict(collections.Counter)
    for p,(length,digest) in hashes.items():
        if p.startswith('.next/'):continue
        path=Path(p)
        if not path.is_file():
            status='gone';after[p]={'before':digest}
        else:
            data=path.read_bytes()
            h=H(data)
            if h==digest:status='identical'
            elif norm(data)==norm(prev.read(p)):status='line endings'
            else:
                status='changed'
                after[p]={'before':digest,'after':h}
        counts[domain(p)][status]+=1
    report['redesignToNow']=counts
    report['localDifferences']=after
    print('Changed',len(after),collections.Counter(map(domain,after)),flush=True)
    vector=collections.Counter();suspect={}
    # Validate the original XML, including titles, symbols, local IDs and
    # unqualified fragment references. Never load an external entity.
    for path in sorted(Path('public').rglob('*.svg')):
        parser=etree.XMLParser(huge_tree=True,no_network=True,resolve_entities=False,load_dtd=False)
        vector['files']+=1
        row={}
        try:
            raw=path.read_bytes()
            root=etree.fromstring(raw,parser)
            assert etree.QName(root.tag).localname=='svg'
            ids=collections.Counter(root.xpath('//@id'))
            fragment=[v[1:]for v in root.xpath('//@*[local-name()="href"]') if v.startswith('#')]
            fragment+=re.findall(r'url\(["\x27]?#([^)"\x27\s]+)',raw.decode('utf-8','replace'))
            vector['ids']+=len(ids);vector['localReferences']+=len(fragment)
            duplicates=[k for k,n in ids.items()if n>1]
            missing=sorted(set(fragment)-ids.keys())
            if duplicates:row['duplicateIDs']=duplicates
            if missing:row['missing']=missing
        except Exception as e:row['error']=str(e)[:210]
        if row:suspect[path.as_posix()]=row
    print('SVGs',vector,len(suspect),flush=True)
    report.update(svg=dict(vector),svgQuestions=suspect)
    put(WORK/'file-history.json',report)
    put(OUT/'file-history.json',{k:v for k,v in report.items() if k!='localDifferences'}|
        {'missingPaths':[p for p,q in after.items()if 'after' not in q],
         'changedSources':[p for p in after if (domain(p)in ('src','scripts','docs','top','evidence') or
             p.startswith('content/') and not p.startswith('content/research-editions/'))]})
if __name__=='__main__':history()
