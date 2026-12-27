"""Inventory software named by these publications. Filename equality
alone never establishes availability of the cited version. No execution
or extraction of program files is involved.
"""
from printed import *
import zipfile,subprocess
INDEX=Path('public/research-data/work')
pattern=re.compile(r'(?<![A-Za-z0-9_.])[\w@./-]+[.](?:py|txt|zip|json|sage|csv|xlsx|ipynb|wl|lean|cc|cpp|hs|jsonl|toml|md|cff|npz|npy|lock|tex|c|tsv)\b')
def record(i):
    work=read(INDEX/(i+'.json'))
    pdf=fitz.open(source(i))
    keys=defaultdict(list)
    for part in work['textParts']:
        for row in read(Path('public'+part['path'])):
            text=row['text']
            for m in pattern.finditer(text):
                name=m[0]
                off=len(text[:m.start()].encode('utf-16-le'))//2
                keys[name].append(dict(url=row['url'],part=part['path'],offset=off))
    attached=pdf.embfile_names()
    return dict(original=H(source(i).read_bytes()),attachments=attached,suppliedNames=keys)
def main():
    works={i:record(i)for i in PAPERS}
    # The only attachment in these source PDFs describes the file's origin.
    assert works['two-geometries']['attachments']==['Content Credentials']
    assert all(not w['attachments']for i,w in works.items()if i!='two-geometries')
    allnames={n for w in works.values()for n in w['suppliedNames']}
    bases={n.split('/')[-1].lower() for n in allnames}
    def match(names):return sorted(n for n in names if n.split('/')[-1].lower() in bases or 'computational_companion/'in n.lower())
    archives={}
    local=sorted(Path('public').rglob('*.zip'))
    for f in local+sorted(Path('..').glob('*/*.zip')):
        with zipfile.ZipFile(f) as z:
            names=z.namelist()
            hits=match(names)
            archives[f.as_posix()]={'entries':len(names),'nameMatches':{key:H(z.read(key))for key in hits}}
    with zipfile.ZipFile(WORK/'before.zip') as z:
        old=match(z.namelist())
    transfers=read(OUT/'archives.json')
    legacy=match(set(name for entries in transfers['exceptions'].values() for name in entries))
    tracked=match(subprocess.check_output(['git','log','--all','--pretty=format:','--name-only']).decode('utf8').splitlines())
    # Search further user-supplied materials under Website without traversing
    # dependencies, build output, generated scratch or private repositories.
    files=[]
    for path,dirs,names in os.walk('..',followlinks=False):
        dirs[:]=[n for n in dirs if n not in {'.git','.next','.cache','node_modules','tmp'}]
        files.extend((Path(path)/n).as_posix()for n in names if n.lower()in bases)
    current=match(files)
    hits={f:r['nameMatches']for f,r in archives.items()if r['nameMatches']}
    print(len(archives),'archives',sum(len(r)for r in hits.values()),'basename matches')
    for i,r in works.items():print(i,len(r['suppliedNames']),sum(len(v)for v in r['suppliedNames'].values()))
    for k,v in dict(old=old,legacy=legacy,git=tracked,files=current).items():print(k,len(set(v)),sorted(set(v))[:6])
    out=dict(scope='Names and locations from the site text. The three incomplete transfer archives are covered only through readable entries. Common names identify candidates only. No external deposits were fetched.',
        works=works,archives=archives,prior=sorted(set(old)),earlierTransferNames=legacy,history=sorted(set(tracked)),visibleFiles=current)
    put(OUT/'companions.json',out)
if __name__=='__main__':main()
