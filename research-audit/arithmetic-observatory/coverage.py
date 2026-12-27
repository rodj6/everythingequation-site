"""Assemble the checked inventory from the supplied ZIP, browser records and local release."""
import hashlib
import json
import sys
import urllib.request
from pathlib import Path
from urllib.parse import urlparse
from zipfile import ZipFile

HERE=Path(__file__).resolve().parent
SITE=HERE.parents[1]
SOURCE=SITE.parent/'Arithmetic Observatory'
ROOT='Arithmetic_Observatory/'
ROUTE='/arithmetic/observatory'
PUBLIC=SITE/'public'/'observatory'
APP='src/app/arithmetic/observatory/'
SERVER='http://127.0.0.1:3218'

def sha(data):
    return hashlib.sha256(data).hexdigest()

def read(name):
    return json.loads((HERE/name).read_text(encoding='utf-8-sig'))

def served(path):
    assert path.startswith('/') and not path.startswith('//')
    with urllib.request.urlopen(SERVER+path,timeout=180) as stream:
        assert stream.status==200
        return stream.read()

def digest(name,data,target):
    return dict(name=name,bytes=len(data),sha256=sha(data),use=target)

def destination(name):
    leaf=Path(name).name
    if name=='Arithmetic_Observatory.html':
        return 'Offline reference. Native replacement in '+APP+' and scripts/generate-observatory.mjs'
    if name=='plates/views.json':
        return APP+'views.json'
    if name.startswith('plates/') or name.endswith('.png'):
        return 'public/observatory/'+name
    if name.endswith(('.pdf','.mp4')):
        return 'Duplicate compared. Reader copy from outer folder in public/observatory/'+name
    if name=='source/src/style.css':
        return APP+'observatory.css'
    if name=='source/src/shell.html':
        return APP+'instrument.tsx'
    if name.startswith('source/src/'):
        return APP+'engine/'+leaf+(' and controls.js' if leaf=='app.js' else '')
    if name.startswith('source/fonts/'):
        return 'Offline book typography and licence kept with source. Site uses its own licensed fonts.'
    if name.startswith('source/notes/'):
        return 'Supplementary derivations and reproducibility material. See sources.md and mathematics report.'
    if name.startswith('source/render/'):
        return 'Offline production tool. Preserved output in public/observatory. No runtime renderer dependency.'
    if name.startswith('source/tests/') or name=='source/checks.log':
        return 'Original verification retained for comparison. Independent verify-mathematics.mjs and browser.mjs.'
    if name=='source/build.py':
        return 'Offline assembler. Site uses scripts/generate-observatory.mjs.'
    assert name in ['README.md','SHA256SUMS'],name
    return 'Supplied instructions or digest list used during review.'

def inventory():
    outer=[]
    for f in sorted(SOURCE.glob('*')):
        data=f.read_bytes()
        use='Immutable source package' if f.suffix=='.zip' else 'public/observatory/'+f.name
        if f.suffix!='.zip':
            assert (PUBLIC/f.name).read_bytes()==data
        outer.append(digest(f.name,data,use))
    members=[]
    with ZipFile(SOURCE/'Arithmetic_Observatory.zip') as z:
        prefix=next(f.removesuffix('SHA256SUMS') for f in z.namelist() if f.endswith('/SHA256SUMS'))
        checks={line.split('  ',1)[1]:line.split('  ',1)[0] for line in z.read(prefix+'SHA256SUMS').decode().splitlines()}
        for file in z.namelist():
            if file.endswith('/'):
                continue
            assert file.startswith(prefix)
            name=file[len(prefix):]
            data=z.read(file)
            row=digest(name,data,destination(name))
            if name!='SHA256SUMS':
                assert checks[name]==row['sha256']
            if name.endswith(('.png','views.json')):
                assert (SITE/row['use']).read_bytes()==data
            if name.endswith(('.pdf','.mp4')):
                row['sameBytesAsOuter']=data==(SOURCE/name).read_bytes()
            members.append(row)
        assert len(checks)==len(members)-1
    return outer,members

def report():
    outer,members=inventory()
    manifest=json.loads(served(ROUTE+'/manifest.json'))
    for key in ['instruments','layout','journey','plates','access']:
        r=read('production-'+key+'.json')
        assert r['passed'] and r['errors']==[] and r['external']==[],key
    checks=read('production-instruments.json')['tests']
    access=read('production-access.json')['tests']
    layouts=read('production-layout.json')['tests']
    examples=read('production-plates.json')['tests']
    evidence=read('math-checks.json')
    items=manifest['instruments']
    assert len(items)==len(checks)==len(access)==len(evidence['instruments'])==10
    assert len(manifest['exhibits'])==len(examples)==21
    published=[]
    for f in sorted(PUBLIC.rglob('*')):
        if not f.is_file():
            continue
        path='/'+f.relative_to(SITE/'public').as_posix()
        data=served(path)
        assert data==f.read_bytes()
        published.append(digest(path,data,'Delivered intact'))
    modules=['layers','layers','layers','layers','layers','return experiments','experiments','marks experiments','signs','tensors']
    modes=['A, B, sum, product, gcd, lcm. Prime layers or log height. Node selection.',
           'Digit paths, matrix lifts, diagonal or saturated index, modular addition.',
           'Two individual grids or overlay. Full, local, motion dual or saturation.',
           'Powers and constant sequences. Real and finite contributions.',
           'Independent Gaussian thresholds, defect at chosen prime and depth, XOR tripod.',
           'Single prime with exact vector or joint returns including 2 and 168.',
           'Two inputs or a power pair, velocity tile, dual grid and primitive abc comparison.',
           'Two curves. Walk, orders and recovery by paired probes.',
           '210 and 330. Opposite edge pairs, tetrahedron and impossible case.',
           'Triple support, three cuts and nine triangle angles.']
    for i,item in enumerate(items):
        slug=item['slug']
        assert item['slug']==checks[i]['slug']==access[i]['slug']
        widths=[q['width'] for q in layouts if q['slug']==slug]
        assert all(w in widths for w in [320,390,667,740,768,844,981,1280,1440,1920])
        records=[s for s in manifest['exhibits'] if s['instrument']==item['id']]
        for rec in records:
            saved=examples[int(rec['id'])-1]
            assert saved['file']==Path(rec['image']).stem
            assert rec['step']==saved['current']['step']
            assert rec['state']['scene']==i
        item.update(scene=i,features=modes[i],modules=[APP+'engine/'+m+'.js' for m in ('math '+modules[i]).split()],
                    numericalEvidence=evidence['instruments'][item['name']],referenceImplementation='verify-mathematics.mjs',
                    limitsAndReference='ARITHMETIC_OBSERVATORY_MATHEMATICS.md, section '+str(i+1),
                    browser=checks[i],accessibility=access[i],layoutWidths=widths,plates=[q['id'] for q in records])
        if slug=='signs':
            research=item['research']
            assert research['paper']=='two-geometries' and len(research['exhibits'])==4
            run=read('../two-geometries/signs-browser.json')
            assert run['passed'] and not run['errors'] and run['route']==urlparse(research['url']).path
            research.update(calculations=APP+'sign-geometry.ts',controls=APP+'sign-exhibits.tsx',
                            tests='scripts/research/sign-exhibits.test.mjs',
                            finiteChecks='../two-geometries/appendix.json',
                            browser='../two-geometries/signs-browser.json',scope='../two-geometries/SIGNS.md')
    data=dict(scope='Interactive companion. Finite calculations and selected passage verification.',
              entry=ROUTE,inputs=dict(a=[1,9999],b=[1,9999],p='Prime up to 9999. Selector supplies primes through 31, factors and a carried prime. Matrix uses 2,3,5,7.',
              k='0–10 in Residues, 1–10 for local Image, 0–12 in Flags and Rotation',validation=APP+'engine/controls.js'),
              supplied=outer,archiveMembers=members,assets=published,
              shared=dict(controls=APP+'instrument.tsx',templates=APP+'engine/app.js',inputAndCleanup=APP+'engine/controls.js',
                          canvas=APP+'engine/draw.js',guide=APP+'guide.ts',site='src/lib/observatory.ts',
                          features=['Shared A and B, swap, prime, depth','Follow A and connected experiments','Field notes and sources',
                          'Presets, reset, stepping, speed, play and pause','Camera, touch, zoom and full screen',
                          'Point search and activation','2400 by 1800 PNG export','Validated shared link','Static plate and reading fallback'],
                          browserEvidence='production-journey.json',discovery='discovery-browser.json'),
              instruments=items,plates=manifest['exhibits'],plateEvidence=examples)
    (HERE/'ARITHMETIC_OBSERVATORY_COVERAGE.json').write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n',encoding='utf8')
    print(len(outer),'outer files,',len(members),'archive files,',len(published),'served assets,',len(items),'instruments')

if __name__=='__main__':
    if '--sources' in sys.argv:
        print([len(x) for x in inventory()])
    else:
        report()
