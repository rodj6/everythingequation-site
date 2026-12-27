"""Compare two complete loopback crawls before and after the reader rail repair.
Only the CSS, emitted asset names, and browser evidence are expected to change.
Uses the saved 1,426-chapter browser report and compares raw article checksums.
"""
import json,gzip,sys
from collections import Counter,defaultdict
from baseline import WORK,OUT,put,Path,H,norm
from crawl import SESSION,BUILD
def load(path):return json.loads(path.read_bytes())
def read(path):return json.loads(gzip.decompress(path.read_bytes()))
prior=(WORK/'evidence7/BUILD_ID').read_text().strip()
old=WORK/('http-'+prior)
assert prior!=BUILD
chapters={q['route']:q for q in load(OUT.parent/'chapter-browser.json')['checks']}
guides={}
for id in ['reflective-mathematics','arithmetic-spectral-bridge','heat-ratio-law','sounding-the-source','two-geometries']:
    for slug,g in load(Path('public/research-data/reading')/(id+'.json'))['chapters'].items():
        text='Definitions'if not g['returns']and all(e['kind']=='definition'for e in g['entries'])else 'Statements and proofs'
        guides[f'/research/{id}/{slug}']=text
assert set(guides)<=set(chapters)
fields='code location type csp ids repeated title desc canonical robots jsonld jsonErrors parseErrors lang h1 main unnamed blank href hrefCount maths eqHash katexErrors replacements'.split()
diff=defaultdict(list); styles=Counter(); shapes=Counter(); results={}
states={p.name:p for p in SESSION.glob('*.json.gz')}
previous={p.name:p for p in old.glob('*.json.gz')}
assert len(states)==len(previous)==3105 and set(states)==set(previous)
for name in sorted(states):
    a=read(previous[name]);b=read(states[name])
    path=b['path']
    assert a['path']==path
    for field in fields:
        if a.get(field)!=b.get(field):diff[field].append(path)
    for obj in (a,b):
        obj['public']={v for v in obj.get('assets',[]) if not v.startswith('/_next/')}
    if a['public']!=b['public']:diff['nonNextAssets'].append(path)
    if a.get('assets')!=b.get('assets'):styles['changedAssetLists']+=1
    if a.get('sha')==b.get('sha'):styles['unchangedResponses']+=1
    if path not in chapters:continue
    h=b.get('readerHeader')
    if not h:
        diff['noHeader'].append(path);continue
    chapter=chapters[path]
    streamed=chapter['streamed']
    slug=path.removeprefix('/research/')
    edition=Path('content/research-editions')/(slug+'.html'+('.gz' if streamed else ''))
    content=edition.read_bytes()
    if streamed:content=gzip.decompress(content)
    digest=H(norm(content))
    if digest!=chapter['sha256']:diff['bodyChecksum'].append(path)
    if h['streamed']!=streamed:diff['shell'].append(path)
    if ' '.join(chapter['title'].split())!=h['heading']:diff['heading'].append(path)
    title='Contents and page references'+(' (279 sections)' if slug.startswith('common-arithmetic-integers/') else '')
    buttons=[['header','contents',title]]
    if path in guides:buttons.append(['header'if streamed else'div','ed-arguments',guides[path]])
    if h['controls']!=buttons or h['direct']!=sum(v[0]=='header'for v in buttons)or h['guides']!=int(path in guides):
        diff['summaryControls'].append(path)
    shape=('streamed'if streamed else 'static')+' / '+title+(' / '+guides[path]if path in guides else'')
    shapes[shape]+=1
    results[path]={'shape':shape,'body':digest,'title':h['heading']}
if set(results)!=set(chapters):diff['unexpectedSet']=sorted(set(results)^set(chapters))
report={'previous':prior,'current':BUILD,'checks':fields+['nonNextAssets'],'routesAndRedirects':len(states),
 'chapters':len(results),'withGuide':len(guides),'classes':shapes,'responses':styles,'differences':diff,
 'readers':dict(sorted(results.items()))}
print({k:v for k,v in report.items()if k not in ('readers','differences')})
print({k:(len(v),v[:3])for k,v in diff.items()})
put(OUT/'reader-structures.json',report)
assert not diff and len(results)==1426 and len(guides)==704
