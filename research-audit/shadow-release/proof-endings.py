"""Match source proof endings to full reader passages in order.
Requires squares.py and records.mjs from the same inputs. Never infer
a proof solely because a nearby mathematical square is present.
"""
from printed import *
sys.path.insert(0,'scripts/research/pdfmath')
from build import walk

# Direct visual readings, in the order of the physical pages.
unmarked={
    690:'any particular $G$.',695:'by the observed laws.',705:'the finite projections.',
    718:'on extra maps.',729:'interrogation algorithm.',737:'across all tuples.',801:'This proves sharpness.',
    803:'to obtain continuity.',822:'bounded expectations.',827:'completing the argument.',
    830:'visible by $\\pi^{k}$.',854:'two named output rows.',856:'$L_{j}=O_{l}(j+1)$.',
    1050:'proves the statement.',1051:'that limiting label.',1055:'bound two suffices.',1063:'no numerical rate.',
}
symbol_pages={'arithmetic-spectral-bridge':{45:'slot in a scalar context'},
              'reflective-mathematics':{146:'wave operator',147:'wave operator',148:'wave operator',
                                        314:'slot in a scalar context',437:'index of the plaquette variable'}}
def last(tree,start):
    if isinstance(tree,dict):
        if tree.get('page'):start=max(tree['page'],start)
        tree=tree.values()
    elif not isinstance(tree,list):return start
    return max([start]+[last(b,start)for b in tree if isinstance(b,(list,dict))])

def letters(t):
    return re.sub('[^a-z]','',clean(t).lower())

def witness(text,words,lower,upper):
    # Only a supplementary check. The geometry is independent of this
    # lexical match and uses the whole page, including display-only endings.
    tail=[(v[4],(v[1]+v[3])/2)for v in words if lower-1<=(v[1]+v[3])/2<=upper+5]
    folded=''.join(letters(v) for v,_ in tail)
    coords=[y for v,y in tail for _ in letters(v)]
    candidates=re.split(r'\$\$[\s\S]*?\$\$|\$[^$]*?\$|\n',text)
    back=0
    for frag in candidates[::-1]:
        t=letters(frag)
        for n in range(min(34,len(t)),6,-1):
            i=folded.rfind(t[-n:])
            if i>=0:return dict(letters=n,tailGap=back,y=round(coords[i+n-1],1))
        back+=len(t)
        if back>130:break
    return None
def inspect(id):
    book=id=='reflective-mathematics'
    signs=id=='two-geometries'
    edition={} if signs else read(AUD/id/'edition.json.gz')
    blocks={u['slug']+'#'+b['id']:b for u in edition.get('units',[])for b in walk(u['blocks'])if b['type']=='proof'}
    raw=read(WORK/(id+'.squares.json'))
    assert H(source(id).read_bytes())==raw['source']
    extra=[]
    present=[]
    for n,y,x,shape in raw['marks']:
        reason=symbol_pages.get(id,{}).get(n)
        if x<480 and reason:
            assert shape=='character'
            extra.append([n,x,y,reason])
        else:
            if x<480:assert book and n in (734,750,2393)
            present.append([n,y,x,shape])
    data=read(WORK/(id+'.graph.local.json'))
    by={s['id']:s for s in data['sections']}
    order={k:i for i,k in enumerate(by)}
    edges=defaultdict(list)
    for e in data['edges']:
        if e['type']=='proof-of':edges[e['sources'][0]].append(e['target'])
    proofs=[r for r in data['records']if r['kind']=='proof']
    assert len(edges)==len(proofs)
    text={}
    ledger=[]
    used=set()
    for r in proofs:
        sec=by[r['section']]
        t=r['text'];pos=r['offset'];stop=pos+len(t)
        assert sec['text'][pos:stop]==t,r['id']
        end=next((a['page']for a in reversed(sec['anchors'])if a['offset']<stop and a.get('page')),sec['page'])
        url=r['url'].split('/')[-1]
        b=blocks.get(url)
        if b:
            assert url not in used
            used.add(url)
            assert end==last(b,b['page'])
            kind='labelled' if b.get('qed') else 'unmarked'
            if kind=='unmarked':
                assert book and t.endswith(unmarked[end]),(end,r['id'],t[-41:])
        elif signs and r['scope']=='manuscript-block':
            kind='labelled'
        elif t.endswith('□'):
            assert book
            kind='extended'
        else:
            assert r['origin']=='editorial-argument-locator'or signs and r['scope']=='source-passage'
            kind='stage'
        text[r['id']]=t
        ledger.append(dict(id=r['id'],url=r['url'],targets=sorted(edges[r['id']]),start=r['page'],end=end,
                           endOffset=stop,kind=kind,sha256=H(t.encode()),section=r['section']))
    assert used==set(blocks)
    ledger.sort(key=lambda v:(order[v['section']],v['endOffset']))
    closed=[v for v in ledger if v['kind']in ['labelled','extended']]
    assert len(present)==len(closed)
    assert [v['end'] for v in closed]==[m[0]for m in present],id
    if book:
        assert {v['end'] for v in ledger if v['kind']=='unmarked'}==set(unmarked)
        events=Counter(n for n,_,s in read(OUT/(id+'.replay.json'))['notes']if 'proof mark'in s)
        assert events==Counter(v['end']for v in closed if v['kind']=='extended')
    with fitz.open(source(id)) as pdf:
        prev=0;low=0
        for r,(n,y,x,shape) in zip(closed,present,strict=True):
            if n!=prev:
                low=0
                words=pdf[n-1].get_text('words')
            assert y>low
            r['mark']=dict(x=x,y=y,shape=shape)
            r['nearbyText']=witness(text[r['id']],words,low,y)
            prev,low=n,y
    c=Counter(v['kind'] for v in ledger)
    nearby=sum(bool(r['nearbyText'])for r in closed)
    print(id,len(proofs),dict(c),'marks',len(closed),'nearby prose',nearby,'symbols',len(extra),flush=True)
    return dict(paper=id,pdf=raw['source'],counts=c,prose=nearby,marks=len(closed),excludedSymbols=extra,proofs=ledger)
if __name__=='__main__':
    papers=[inspect(id)for id in PAPERS]
    assert [p['marks']for p in papers]==[45,36,1151,53,21]
    assert sum(len(p['excludedSymbols'])for p in papers)==9
    put(OUT/'proof-endings.json',dict(
        method='Page, order within page and end offset. Separate comparison of adjacent prose where present. Source markers from PDF font characters and four independent strokes. A stage is a locator for part of an argument. No extra proof end is assumed.',
        limit='An aligned closing mark does not establish correctness of the argument. The prose test ignores TeX and includes partial matches. The 17 unmarked printed endings were checked directly.',
        papers=papers))
