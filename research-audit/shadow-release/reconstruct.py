"""Replay printed sources from a clean scratch folder. Never write to the live editions.
Run from the site root with a new, empty folder as the first argument.
"""
from pathlib import Path
import subprocess,os,sys,shutil,json,gzip
site=Path.cwd()
work=Path(sys.argv[1]).resolve()
work.mkdir(exist_ok=True,parents=True)
source=site.parent/'New Papers'
jobs=[
('arithmetic-spectral-bridge','bridge','Arithmetic_Spectral_Bridge_Paper_I_Rev01.pdf',[3,57]),
('heat-ratio-law','groups','Recovering_Finite_Abelian_Groups_Paper_II_Rev02.pdf',[3,42]),
('reflective-mathematics','reflective','Reflective_Mathematics_Edition_1_0.pdf.pdf',[35,167,294,401,522,621,762,885,997,1138,1347,1471,1761,1879,2052,2147,2259,2357,2468,2574,2637]),
('sounding-the-source','sounding','Sounding_the_Source.pdf',[3,60])]
def run(script,*args):
    subprocess.run([sys.executable,'-B',str(site/'scripts/research/pdfmath'/script),*map(str,args)],cwd=work,check=True)
def read(file):
    return json.loads(gzip.decompress(file.read_bytes()))
for paper,name,file,bounds in jobs:
    dst=work/'research-audit'/paper
    dst.mkdir(parents=True,exist_ok=True)
    spec=site/'research-audit'/paper/'formula-overrides.json'
    if spec.exists(): shutil.copyfile(spec,dst/spec.name)
    if not (work/'tmp/pdfmath-cache/pages'/name/'about.pkl').exists():
        run('cache.py',source/file,name,2)
    for a,z in zip(bounds,bounds[1:]):
        if not (work/'tmp/pdfmath-cache/build'/f'{paper}-{a:04d}-{z-1:04d}.pkl').exists():
            run('build.py','chunk',paper,a,z-1)
for paper,name,file,bounds in jobs:
    run('build.py','join',paper)
    before=read(site/'research-audit'/paper/'edition.json.gz')
    after=read(work/'research-audit'/paper/'edition.json.gz')
    print(paper,'units changed:',[x['slug'] for x,y in zip(before['units'],after['units']) if x!=y],len(before['units']),len(after['units']),flush=True)
