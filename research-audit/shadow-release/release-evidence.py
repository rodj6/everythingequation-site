"""Capture the local run receipts behind the report without publishing private logs.
These labels refer only to the saved audit session. This does not run any tests.
"""
from baseline import WORK,OUT,H,put
import re,json,sys
from pathlib import Path
from collections import defaultdict
def j(path):return json.loads(Path(path).read_bytes())
manifest=Path('public/research-data/manifest.json')
release=j(manifest)['revision']
build=Path('.next/BUILD_ID').read_text().strip()
provisional='--progress'in sys.argv
if not provisional:
    assert build=='bQOhfrrPb8EuFd1fI6Uqk' and release.startswith('1f25b080')
    for path in ('navigation-geometry','reader-journey','reader-served','final.http','published-graphs'):
        assert j(OUT/(path+'.json'))['build']==build,path
    assert not j(OUT/'navigation-geometry.json')['errors']
    structures=j(OUT/'reader-structures.json')
    assert structures['current']==build and not structures['differences']
# Retain all earlier failed attempts under their particular names in LEDGER.md
# and the private suite log. Each row below is the last receipt for that label.
groups=[
    ('Source and data, revision '+release,[
        ('Examine sources and supplementary material','notes27 cit27 companions1 readers6 redelta6 margins6b small6b'),
        ('Generate twice and compare','update13 discover13 again13 stable13'),
        ('Validate graph, exchange schema and client records','validate13 schema13 client13 gmath13 fmt13 tbl13'),
        ('Discovery, screening, printed evidence and trails','trailStage13 review13 scheck13 trailcheck13 arithDisc13 trail13'),
        ('Research, unit, metadata, Museum, security headers and instruments','v13 tests13 metadata13 museum13 headers13 obsMath13'),
        ('Headings, Signs and arithmetic','headings7 signtests7 signapp7 ivRel7'),
        ('Independent source replay','print14 reconstruct14 pdf140 pdf141 pdf142 pdf143 signEdition14 signGlyph14 dom14 rec14'),
        ('Page, sequence and link comparisons','coverage14b columns14b sequence14b ordered-review14b crossrefs14b linktext14b fragments14b'),
        ('Placement and proofs','placement14b placement-review14b squares14b proof-endings14b argument-review14b enumeration14b statements14b'),
        ('Reconstructed text and ledgers','parity14b bk14b recompared')
    ]),
    ('Earlier production build eAE7GS0k5-WugazNj1ICk',[
        ('Browser, layouts, windows and vector chapters','browser5 layout5 window5 vector5'),
        ('Discovery and mathematical headings','titlelayout5 dsizes5 inline5 trans5'),
        ('Arithmetic editions and saved readings','arhttp5 arb5c arp5 artransport5 arscreens5 arlabs5c arfigures5 arreading5 arsearch5'),
        ('Observatory, five modes and Sign Classes','oconn5 odisc5 orun5 oinstruments5 oplates5 ojourney5 olayout5 oaccess5 signsverify5 signsrun5'),
        ('Atlas browser and conditions','atlasBrowser5 atlasConditions5')
    ]),
    ('Production build pXKbwSHw31DNdhi7Jt7Xw before the selector correction',[
        ('Quantum, consciousness and Museum','quantum6 consc6 museum6'),
        ('Served discovery, calculations and PDF paths','served6 msums6 trails6'),
        ('Reading guides, table records and images','guide6c tabLive6 figureImages6 figureInk6 figDelta6'),
    ]),
    ('Production build B_ru2c8bCnnQ_1w8oSMZG before the navigation repair',[
        ('Production, TypeScript and traces','build7 types7 trace7 deliver7'),
        ('Site checks, visibility and security','site7 relaware7 conNote7 sec7'),
        ('Inventories, disposition of changes and mathematics','inventory7 git7 before7 decide7 posBuild7 digits7 numRev7b op7 heights7b extraHeights7 scriptDetails7'),
        ('Complete page inventory, assets and exports','crawl7 pubG7 routes7 index7 http7'),
        ('Equation numbers and chapter rendering','tagged7 eqKeys7c chapters7'),
        ('Graph passages, Atlas modes and keyboard navigation','records7 atlasLegacy7b atlasLive7 keys7 ui7 journey7'),
        ('Metadata, layouts, Observatory, printed regions and vectors','arhttp7 layout7 window7 vector7 obCoverage7')
    ]),
    ('Production build '+build,[
        ('Production, TypeScript and traces','build8 types8 trace8 deliver8'),
        ('Site checks, visibility and security','site8 relaware8 conNote8 sec8'),
        ('Inventories, reviewed changes and formula positions','inventory8 git8 before8 decide8 posBuild8'),
        ('Complete local crawl, edition structures and exports','crawl8 structure8 pubG8 routes8 index8 http8 basis8'),
        ('Live navigation, browser, layouts and reading journeys','geometry8 browser8 layout8 keys8 guide8'),
        ('Reconciliation of current release evidence','reconcile8 coverageIV8 arRelease8 history8')
    ])
]
raw=(WORK/'suite.log').read_text('utf-8-sig')
receipts=defaultdict(list)
for line in raw.splitlines():
    match=re.fullmatch(r'([\w-]+) exit (-?\d+), [\d.,]+s',line.strip())
    if match:receipts[match[1]].append(int(match[2]))
runs=[];missing=[];failures=[]
for name,suites in groups:
    group={'stage':name,'suites':[]}
    runs.append(group)
    for suite,labels in suites:
        row={'test':suite,'lastReceipts':{}}
        group['suites'].append(row)
        for label in labels.split():
            log=WORK/(label+'.log')
            if not receipts[label] or not log.is_file():
                missing.append(label)
                continue
            n=receipts[label][-1]
            if n:failures.append((label,n))
            row['lastReceipts'][label]={'exit':n,'localLogSha256':H(log.read_bytes())}
print('Missing',missing,'failed',failures)
if '--progress' in sys.argv:sys.exit(0)
assert not (missing or failures)
files={}
for p in [
    *[OUT/(basename+'.json') for basename in
      ('clean-comparison book-ledger small-print numeric-review operator-review script-heights script-remainders script-details placement-review proof-endings argument-review '
       'reader-baseline reader-review position-integrity position-html published-graphs reader-served '
       'journeys reader-journey record-journey equation-keys figure-ink figure-differences regression-decisions '
       'file-history final.http final.routes tag-layout navigation-geometry reader-structures edge-basis components export-consumer').split()],
    *[OUT/basename for basename in ('REPORT.md','README.md','SOURCE.md','BOOK.md','DISCOVERY.md')],
    *sorted((OUT/'reader-images').glob('*.png')),
    *[Path('research-audit')/(basename+'.json') for basename in
       ('reconciled chapter-browser browser layout http exchange-check production-links graph-check '
        'vector-browser source-window-browser arithmetic-release arithmetic-metadata '
        'iv-vi/ARITHMETIC_MATHEMATICAL_COVERAGE arithmetic-observatory/ARITHMETIC_OBSERVATORY_COVERAGE').split()]]:
    files[p.resolve().relative_to(Path.cwd()).as_posix()]=H(p.read_bytes())
data={'scope':'Selected final receipts from the local working session. Earlier build checks are identified separately. Exit zero only reports process status. See REPORT.md, the detailed results and LEDGER.md for scope and exceptions.',
      'manifest':H(manifest.read_bytes()),'revision':release,'build':build,
      'receipts':sum(len(s['lastReceipts'])for g in runs for s in g['suites']),
      'runs':runs,'files':files}
put(OUT/'checks.json',data)
print(data['receipts'],'receipts',len(files),'file fingerprints')
