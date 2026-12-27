"""Compare the new private screen and public reading queue to the local pre-edit snapshot."""
from pathlib import Path
from collections import Counter
from hashlib import sha256
import json, os, zipfile, sys

root = Path(__file__).parent
from baseline import WORK as work
pub = Path('public/research-data')
preview = '--preview' in sys.argv
def digest(p):
    return sha256(json.dumps(p,ensure_ascii=False,sort_keys=True,separators=(',',':')).encode()).hexdigest()
def read(p):
    return json.loads(p.read_bytes())
def by_id(a):
    idx = {v['id']:v for v in a}
    assert len(idx) == len(a)
    return idx
def screen_key(p):
    return (p['family'],p['method']['id'],p['context']['id'])

with zipfile.ZipFile(work/'before.zip') as z:
    old = by_id(json.loads(z.read(str(pub/'discoveries.json').replace('\\','/'))))
    pairs = json.loads(z.read('research-audit/structural-review.json'))['queue']
    history = json.loads(z.read('content/research-editions/decisions.json'))
assert history == read(Path('content/research-editions/decisions.json'))
cur = by_id(read(work/'queue-preview.json' if preview else pub/'discoveries.json'))
screen = read(work/'screen-preview.json') if preview else read(Path('research-audit/structural-review.json'))['queue']
added, dropped = cur.keys()-old.keys(),old.keys()-cur.keys()
changed = {k:[f for f in sorted(cur[k].keys()|old[k].keys()) if cur[k].get(f)!=old[k].get(f)] for k in cur.keys()&old.keys() if cur[k]!=old[k]}
print('public',len(old),len(cur),'added',len(added),'retired',sorted(dropped),'changed',changed)
refreshed={'discovery-'+v for v in [
    '0a565de3005b125b','c69922feb9dac5d1','d0b406260303c4fb','d813ae6a30a62086','fb01c4002c036ee7']}
# These were checked individually against the typeset source and the old
# and new passages. The same witness can enter two different questions.
retagged={
  'discovery-4e50bf632f24cd84':'observable-completion:theorem:5.2',
  'discovery-64d003ea9233010b':'faraday:theorem:8',
  'discovery-74c9468c62c06fee':'sequence-fields:proposition:H.6',
  'discovery-b216397e9e445598':'observable-completion:theorem:5.2'}
pin_changes={
  'observable-completion:theorem:5.2':('858c0bc602ac42b2b26af6003ae7dec8d8dc8cf1ab593262dc17a617acc83e08','18fb7aac75ee50dac226a3f79a0e4ea8814de3ad09aca580e5166b499bedb083','fcfa02afe248c682f06c3631024f26b46efa57394f8ca814167729d60c091724','54bb033ce5f527db8cd7b13c11db7306b4e2b8fac3ff41d50310a6d3584c8a81'),
  'faraday:theorem:8':('94fdb4f8e33a2089a663767e6dbb5c41ba7c104f5eec96ac711ec19dcb7064ba','ab88dd00f6afedd7f07e3fef3bdde6f091961372ff35d3be22329ff5a198ce97','35caa3b51dedee1874d17628cc559c8fc3548bd7550610435e85d466cfcd2ee9','d8a3e1730750f1e767f2ef2132b67534d52ba4f20717d587b6d17eb913efad36'),
  'sequence-fields:proposition:H.6':('cde2521dd8c5a2eb5fe202cfc9faeb57f5c6f91e7ba83f284593ffdb0878ed35','d05b548bed5ea09d822b6f871513a0a73c0c01708dd9e65a433549187b83701e','d9aada3c446364ba8827db8c5a777eb228640d6fdecca6c02281b9336292a728','53e6a04e03fa042bb94a2e36a9147745e61387006bd6c01722c379d6e3e36f29')}
assert not dropped and changed=={'discovery-3689cd69b1902000':['missing','next'],**{k:['evidence'] for k in refreshed|set(retagged)}}
for k,pin in retagged.items():
    [(x,y)]=[(a,b)for a,b in zip(old[k]['evidence'],cur[k]['evidence'],strict=True)if a!=b]
    assert x['id']==pin and y==dict(x,digest=y['digest'],sourceDigest=y['sourceDigest'])
    assert (x['digest'],y['digest'],x['sourceDigest'],y['sourceDigest'])==pin_changes[pin]
# The source title used to break after "$S(". Restoring the final TeX
# expression changes the composite hash. It must not change the passage.
for k in refreshed:
    old_e,new_e=old[k]['evidence'],cur[k]['evidence']
    [(x,y)]=[(a,b)for a,b in zip(old_e,new_e,strict=True)if a!=b]
    assert x['id']=='spectral-profiles:theorem:7.2' and x['sourceDigest']=='288ae9a57d041059275ca1ff7ee2bed068be32c1a186c0435b4dc51213c54201'
    assert x['digest']=='c123cb1e558344492366b73f32a719baec4301189997a39be8c20386e3581c93'
    assert y==dict(x,sourceDigest='ef9a44f8c6af79d19c12e7086c110cbf11e7cefed3047fb13f788054c1e4bedf')
assert len(added)==22
for k in added:
    c=cur[k]
    assert c['status']=='proposed' and c['review']=='awaiting review' and c['origin']=='AI-generated'
    assert c['translation'] and c['conditions'] and c['missing'] and c['differences'] and c['next']
    assert [p['id'] for p in c['evidence']] == c['sources']+[c['target']]
    assert all(p['pdfSha256'] and p['digest'] and p['page'] and p['url'] for p in c['evidence'])
prev = {screen_key(p):p for p in pairs}
now = {screen_key(p):p for p in screen}
assert len(prev)==len(pairs) and len(now)==len(screen)
lost=prev.keys()-now.keys()
old_reference='riemann-hypothesis:theorem:7.87:same-row-localglobal-upgrades-and-assembly-into-the-galois-row'
assert lost=={('fibre test',source,old_reference) for source in [
  'non-source-projection-and-internal-identifiability:lemma:3.2','quantum-measurement-monograph:theorem:1.1',
  'shadow-theory-and-consciousness:theorem:5.1','source-readout-non-equivalence:theorem:4.2',
  'target-relative-necessity-of-completion:lemma:6.5','target-relative-necessity-of-completion:proposition:3.3',
  'target-relative-necessity-of-completion:theorem:3.1']}
summary=Counter(k[0] for k in now.keys()-prev.keys())
print('private',len(prev),len(now),'new families',dict(sorted(summary.items())))
def endpoint(x):
    return {'id':x['id'],'url':x['url'],'page':x.get('page'),'version':x['version'],'sha256':x['digest']}
def describe(c):
    return {'title':c['title'],'sources':[endpoint(v) for v in c['evidence']],'status':c['status'],'sha256':digest(c)}
rows = [{'family':f,'method':a,'context':b,'difference':'new' if (f,a,b) not in prev else 'changed' if p!=prev[(f,a,b)] else 'retained',
         'before':digest(prev[(f,a,b)]) if (f,a,b) in prev else None,'after':digest(p)} for (f,a,b),p in now.items()]
rows.extend({'family':f,'method':a,'context':b,'difference':'removed',
             'before':digest(prev[(f,a,b)]),'after':None,
             'why':'A line break inside a proof made a citation look like a theorem. Applying Core and undoing a twist does not specify an observational quotient.'}
            for f,a,b in sorted(lost))
hist = Counter(r['difference'] for r in rows)
print(hist)
assert hist=={'new':118,'changed':8,'retained':228,'removed':7}
assert Counter(r['context']for r in rows if r['difference']=='changed')=={'reflective-mathematics:proposition:11.39':7,'observable-completion:theorem:6.4':1}
for k in prev.keys()&now.keys():
    a,b=prev[k],now[k]
    if a==b:continue
    assert a==dict(b,context=dict(b['context'],digest=a['context']['digest']))
word='word span versus order','shadow-theory-and-consciousness:proposition:B.1','observable-completion:lemma:8.17'
assert word in now and word not in prev and now[word]['context']['digest']=='4a5442af2e2ea09d197d205a3fd58c06f0d5856eded4f17d7b6490dfd19dce88'
output = {'scope':'Review of locators and proposed readings only. No proof or acceptance implied.',
          'before':len(old),'after':len(cur),'decisionsUnchanged':True,
          'added':{k:describe(cur[k]) for k in sorted(added)},
          'changed':{k:{'before':describe(old[k]),'after':describe(cur[k]),'fields':changed[k]} for k in sorted(changed)},
          'retainedProposals':len(old)-len(changed),'titleOnly':sorted(refreshed),'formulaCorrections':retagged,
          'removed':sorted(dropped),'privateSummary':hist,'screenedPairs':rows}
dest = root/'discovery-review.json'
render = json.dumps(output,ensure_ascii=False,indent=1)+'\n'
if not preview and dest.exists():
    assert dest.read_text(encoding='utf-8')==render, 'Published proposals or private pairs differ from review. Inspect the delta.'
else:
    dest.write_text(render,encoding='utf-8',newline='\n')
