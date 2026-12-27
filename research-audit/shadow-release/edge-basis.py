"""Compare status, role and incidence separately from the editorial proposal queue."""
from baseline import WORK,OUT,H,put
from pathlib import Path
from collections import Counter,defaultdict
import json,zipfile
root=Path('public/research-data')
names=['arithmetic-spectral-bridge','heat-ratio-law','reflective-mathematics','sounding-the-source','two-geometries']
def inspect(raw):
    kinds=defaultdict(Counter); local={n:defaultdict(Counter)for n in names}
    seen=defaultdict(set);endpoints={n:defaultdict(set)for n in names}
    ids=set();basis=Counter()
    for line in raw.splitlines():
        e=json.loads(line)
        assert e['id']not in ids
        ids.add(e['id'])
        status,kind=e['status'],e['type']
        basis[status]+=1
        kinds[status][kind]+=1
        local_ids=defaultdict(list)
        for key in [*e['sources'],e['target']]:
            work=key.split(':',1)[0]
            if work in local:local_ids[work].append(key)
        for work,keys in local_ids.items():
            local[work][status][kind]+=1
            endpoints[work][status].update(keys)
            if status not in ['provenance','rejected']:
                seen[work].update(keys)
    return dict(sha256=H(raw),uniqueEdges=len(ids),status=basis,typesByStatus=kinds,
        works={k:dict(typesByStatus=local[k],uniqueEndpointsByStatus={s:len(v)for s,v in endpoints[k].items()},
                      recordsWithSourceReferenceOrProposedLink=len(seen[k]))for k in names})
with zipfile.ZipFile(WORK/'before.zip') as z:
    before=inspect(z.read('public/research-data/connections.jsonl'))
    prev=json.loads(z.read('public/research-data/manifest.json'))
now=inspect((root/'connections.jsonl').read_bytes())
current=json.loads((root/'manifest.json').read_bytes())
for k,y in now['works'].items():
    page=json.loads((root/'work'/(k+'.json')).read_bytes())
    y['discoveryProposals']=page['candidates']
    y['readerLinks']=page['linkCount']
    assert page['linkCount']==sum(sum(v.values())for v in y['typesByStatus'].values())+page['candidates']
for x,m in ((before,prev),(now,current)):
    assert x['uniqueEdges']==m['counts']['connections']
    print(x['uniqueEdges'],x['status'])
    for k,y in x['works'].items():print(k,y['recordsWithSourceReferenceOrProposedLink'],{s:sum(v.values())for s,v in y['typesByStatus'].items()})
put(OUT/'edge-basis.json',dict(beforeRevision=prev['revision'],revision=current['revision'],
    scope='Distinct rows of connections.jsonl. The separate discovery queue is excluded. Each edge counts once for each of the five works it touches. Status describes the link, not the truth of a statement.',
    before=before,current=now))
