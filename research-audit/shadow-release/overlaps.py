"""Check the entire corpus for duplicate extraction of a single occurrence.
An identifier is retired only if it is an automatic single-line match and a
source block contains the very same passage, or the block gives the author's
explicit question within that line. Preserve hypotheses for different claims.
"""
from printed import *
from collections import defaultdict
from itertools import combinations
root=Path('public/research-data')
def jsonl(name):
    with (root/(name+'.jsonl')).open('rb')as f:
        for line in f:
            if line.strip():yield json.loads(line)
def overlap(a,b):
    if a['offset']<=b['offset']:
        return abs(a['text'].find(b['text'])+a['offset']-b['offset'])<=4 and b['text']in a['text']
    return overlap(b,a)
def detect():
    by=defaultdict(list)
    for kind in ['definitions','problems','obstructions','hypotheses','counterexamples','ingredients','theorems','lemmas','propositions','corollaries','examples','techniques','passages']:
        for r in jsonl(kind):
            by[(r['paper'],r['section'],r['kind'])].append(r)
    collapsed=[];kept=[]
    for (paper,section,kind),rr in by.items():
        for a,b in combinations(rr,2):
            if b['origin']=='passage-match':a,b=b,a
            automatic=a['origin']=='passage-match'
            if automatic and b['origin']!='passage-match'and kind in ['problem','definition']:
                # A question may begin inside an introductory line and a
                # printed title can be followed by a more specific excerpt.
                same=overlap(a,b)
                if not same and abs(a['offset']-b['offset'])<=4:
                    same=b['text'].startswith(a['text']) or a['text'].startswith(b['text'])
                if same:
                    collapsed.append([a,b]);continue
            x=clean(a['text']).strip();y=clean(b['text']).strip()
            if x==y:kept.append([a['id'],b['id'],a['offset'],b['offset'],a.get('parent'),b.get('parent')])
    print('contained',len(collapsed),Counter((a['kind'],b['origin'])for a,b in collapsed),'other exact',len(kept))
    index={a['id']:b['id']for a,b in collapsed}
    assert len(index)==len(collapsed)
    links=Counter()
    details=[]
    if index:
        for c in jsonl('connections'):
            if any(r in index for r in [c['target'],*c['sources']]):
                links[c['type']]+=1
                if c['type'] not in ('in-section','extracted-from'):details.append([c['type'],*c['sources'],c['target']])
    print('prior link types',links,'to inspect',len(details))
    baseline=WORK/'overlaps6.json'
    if '--baseline' in sys.argv:
        assert not baseline.exists()
        put(baseline,dict(matches=collapsed,distinct=kept,links=links,details=details))
    else:
        reviewed=read(baseline)
        assert not collapsed
        destinations={r['id']:r for many in by.values() for r in many}
        redirects={r['previous']:r['current']for r in jsonl('migrations')}
        for a,b in reviewed['matches']:
            assert a['id']not in destinations and redirects[a['id']]==b['id']
            assert destinations[b['id']]['text']==b['text']
        put(OUT/'overlap-review.json',dict(summary='Each retired line is accounted for in a definition, a problem or the question cited within its context. Separate occurrences and premises for different claims retain distinct locators.',counts=reviewed['links'],cases=[dict(previous=a['id'],current=b['id'],source=a['url'],section=a['section'],at=a['offset'],kind=a['kind'],nowAt=b['offset'],why=b['origin'],priorSHA=H(a['text'].encode()),currentSHA=H(b['text'].encode()))for a,b in reviewed['matches']],separate=kept))
if __name__=='__main__':detect()
