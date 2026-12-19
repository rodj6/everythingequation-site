"""Compare a pre-task file backup with the current site. Read-only except for the report."""
import hashlib
import json
import os
from pathlib import Path
import sys

AUDIT=Path(__file__).resolve().parent
SITE=AUDIT.parents[1]
REPORT=AUDIT/'ARITHMETIC_OBSERVATORY_FILE_CHANGES.json'
BACKUP=Path(sys.argv[1]).resolve()
assert (BACKUP/'site/package.json').is_file() and (BACKUP/'status.txt').is_file()
IGNORE={'.next','.git','node_modules','tmp','.cache','__pycache__'}

def paths(root):
    for base, dirs, files in os.walk(root):
        dirs[:]=[name for name in dirs if name not in IGNORE]
        for filename in files:
            if not filename.endswith('.tsbuildinfo'):
                yield (Path(base)/filename).relative_to(root).as_posix()

def sha(file):
    with file.open('rb') as data:
        return hashlib.file_digest(data,'sha256').hexdigest()

status=(BACKUP/'status.txt').read_text(encoding='utf-8-sig').splitlines()
before={s[3:].strip('"'):s[:2] for s in status}
source=BACKUP/'site'
old=set(paths(source))
new=set(paths(SITE))
name=REPORT.relative_to(SITE).as_posix()
new.add(name)
assert len(old)>=37771, 'Incomplete original snapshot'
changes=[]
for path in sorted(old|new):
    prior=sha(source/path) if path in old else None
    current=sha(SITE/path) if path in new and path!=name else None
    if prior==current and path!=name:
        continue
    kind='created' if path not in old else 'removed' if path not in new else 'modified'
    changes.append(dict(path=path,change=kind,priorGitStatus=before.get(path),oldSHA256=prior,newSHA256=current))
out=dict(scope='Working tree bytes including untracked and ignored deliverables. Excludes caches, Git internals, temporary test files and installed packages. Timestamps alone are ignored. The inventory itself has no self digest.',
         excluded=sorted(IGNORE)+['*.tsbuildinfo'],baselineFiles=len(old),priorGitStatusLines=len(status),
         predecessor='080e3a2d537f7fbb9622872ad2b26557639dbbe5',baselineStatusSHA256=sha(BACKUP/'status.txt'),
         counts={k:sum(r['change']==k for r in changes) for k in ['created','modified','removed']},
         unchangedBaseline=len(old)-sum(r['change']!='created' for r in changes),
         changes=changes)
REPORT.write_text(json.dumps(out,indent=2,ensure_ascii=False)+'\n',encoding='utf8')
print(out['counts'],out['unchangedBaseline'])
for record in changes:
    if not record['path'].startswith(('research-audit/arithmetic-observatory/','public/observatory/','src/app/arithmetic/observatory/')):
        print(record['change'],record['path'])
