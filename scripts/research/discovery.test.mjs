import test from 'node:test'
import assert from 'node:assert/strict'
import { classify, taxonomy, comparePredicates, traceRequirements, discover, formulaShape, problemRecords } from './discovery.mjs'

test('sign-orbit topics distinguish global reversal, Fourier characters and distance geometry',()=>{
  const tags=['sign-orbits','character-sums','distance-geometry']
  assert.deepEqual(tags.filter(k=>classify('Weighted Hamming metric, all-four character, centred Gram matrix.').includes(k)),tags)
  assert.ok(tags.every(k=>taxonomy[k]))
  for(const k of tags)assert.ok(!classify('Sign the schedule and record the maximum value. The character of a play.').includes(k))
})

test('two sign-orbit questions keep separate source passages and proposed ingredients',()=>{
  const id='two-geometries'
  const question=(section,anchor,page,text)=>({id:section,url:'/research/'+id+'/'+section,
    text:'Introductory words. '+text,anchors:[{id:anchor,page,offset:20}]})
  const a=question('section-6','pair-question',13,'This argument does not decide whether a single pair mode can vanish for distinct prime logarithms.')
  const b=question('section-8','power-question',19,'The all-four character also explains why the restriction on powers in Theorem 7.1 matters. Here we vary the exponent on a fixed sign orbit. The optimal uniform range on Xₙ is a separate question.')
  const book={id,status:'current',version:'1',sections:[a,b]}
  const rows=problemRecords([],book)
  assert.deepEqual(rows.map(r=>r.kind),['problem','problem','ingredient','ingredient'])
  for(const [i,anchor] of ['pair-question','power-question'].entries()){
    assert.ok(rows[i].url.endsWith('#'+anchor))
    assert.equal(rows[i].page,[13,19][i])
    assert.equal(rows[i].origin,'source-question')
    assert.equal(rows[i+2].parent,rows[i].id)
    assert.equal(rows[i+2].status,'proposed')
    assert.ok(rows[i+2].structures.every(k=>taxonomy[k]))
  }
  assert.deepEqual(problemRecords([],{...book,id:'parallel-copy'}),[])
  a.text=b.text='These issues were removed.'
  assert.deepEqual(problemRecords([],book),[])
})

test('the arithmetic facets separate qualitative retention, valuation layers, degree and Gaussian measurements',()=>{
  const tags=classify('Fixed-prime criterion, valuation depth, integral nonexpanding derivations, ordered slopes, Gaussian steps, entropy coefficient and adaptive queries.')
  for(const tag of ['tensor-comparison','valuation-depth','sequence-fields','degree-polygons','measured-filtrations','entropy-bounds','active-probes']){
    assert.ok(tags.includes(tag))
    assert.ok(taxonomy[tag])
  }
  assert.ok(!classify('Prime example of an ordered list of measurement outcomes').includes('tensor-comparison'))
})
test('the integral-images facet matches three-subspace reconstruction terms and rejects unrelated prose',()=>{
  const positive=classify('Pairwise saturated lattices, literal integral image versus rational saturation, grouped determinantal divisors, two Smith profiles, totally unimodular preparation and simultaneous principalization.')
  assert.ok(positive.includes('integral-images'))
  assert.ok(taxonomy['integral-images'])
  const negative=classify('A two-dimensional photographic image of an ordinary rational surface with no lattice structure.')
  assert.ok(!negative.includes('integral-images'))
})
test('the prime-returns and period-comparisons facets match Paper VI terminology cleanly',()=>{
  const returnsTags=classify('A fixed prime isometry U_p in SO_5(Z[1/p]) reads prime return lengths across five-coordinate congruence circuits with shortfall convergence, a denominator diamond, stabilizer ambiguity, one-line inverse and a 4D mod-8 obstruction.')
  assert.ok(returnsTags.includes('prime-returns'))
  assert.ok(taxonomy['prime-returns'])
  assert.ok(!classify('Returning a prime book to the library shelf after five days.').includes('prime-returns'))
  const periodTags=classify('Functorial marked-period comparison on split thickness-one genus-two models via prismatic root-descent, integral nodal comparison with the rigidified frame lattice, division-kernel formula and first-order Tate interpolation.')
  assert.ok(periodTags.includes('period-comparisons'))
  assert.ok(taxonomy['period-comparisons'])
  assert.ok(!classify('Comparing two time periods in a classical mechanics pendulum experiment.').includes('period-comparisons'))
})
test('Paper VI open frontiers register as source questions and editorial ingredients',()=>{
  const book={
    id:'common-integral-images',version:'1',status:'current',domain:'Arithmetic geometry',
    sections:[
      {id:'appendix-f',url:'/research/common-integral-images/appendix-f',page:110,anchors:[{id:'sub-2',offset:0,page:110}],
       text:'Because an infinite schedule is an existential quantifier rather than a terminating decision procedure, whether the stabilized core forces the pre-limit matched ternary experiment remains open.'},
      {id:'section-21',url:'/research/common-integral-images/section-21',page:89,anchors:[{id:'sub-9',offset:0,page:89}],
       text:'The scalar end of the marked extension supplies the division fibres whose tame quotient gives the Euler direction. Its uniform noncontraction (21) is an arithmetic theorem, supplied here by the measured and vanishing argument; the period comparison alone has not proved it.'},
    ],
  }
  const rows=problemRecords([],book)
  assert.equal(rows.filter(r=>r.kind==='problem').length,2)
  assert.equal(rows.filter(r=>r.kind==='ingredient').length,2)
  assert.ok(rows.some(r=>r.id==='common-integral-images:problem:stabilized-core-ternary'))
  assert.ok(rows.some(r=>r.id==='common-integral-images:problem:period-comparison-motion'))
  assert.ok(rows.some(r=>r.id==='common-integral-images:ingredient:stabilized-core-ternary'))
  assert.ok(rows.some(r=>r.id==='common-integral-images:ingredient:period-comparison-motion'))
})
test('exact edition comparisons require each distinct active record and never imply a joint Gaussian law',()=>{
  const evidence=[
    ['fixed-prime:example:11.6','Two angular factors'],
    ['fixed-prime:proposition:11.5','The graph and the row'],
    ['paths-records:theorem:3.1','Two laws for a schedule']
  ].map(([id,title])=>({id,title,text:title,paper:id.split(':')[0],kind:id.split(':')[1]}))
  const [lead]=discover(evidence)
  assert.equal(lead.target,evidence.at(-1).id)
  assert.equal(lead.status,'proposed')
  assert.ok(lead.translation && lead.missing.length)
  assert.deepEqual(discover(evidence.slice(1)),[])
  assert.deepEqual(discover([...evidence,{...evidence[0],id:evidence[0].id+':other-section'}]),[])
  assert.deepEqual(discover([{...evidence[0],publicationStatus:'superseded'},...evidence.slice(1)]),[])
})
test('unlabelled arithmetic source questions and editorial needs retire with the source passage',()=>{
  const paragraph='Whether every object satisfying the original estimate already satisfies the strengthened one for arbitrary steps remains open.'
  const book={id:'fixed-prime',version:'1',status:'current',sections:[{id:'section-6',text:paragraph,url:'/section-6',page:21,anchors:[{id:'test',offset:0,page:35}]}]}
  const [q,need]=problemRecords([],book)
  assert.equal(q.text,paragraph)
  assert.equal(q.page,35)
  assert.equal(q.url,'/section-6#test')
  assert.equal(need.parent,q.id)
  assert.equal(need.status,'proposed')
  book.sections[0].text='The question has been withdrawn.'
  assert.deepEqual(problemRecords([],book),[])
})

function record(id,kind,text='',logic) {
  return {id,kind,title:id,text,url:'/research/'+id,paper:id,domain:id,structures:classify(text),logic}
}
const result=(id,provides,requires=[])=>record(id,'theorem','',{requires,provides})
const need=(id,requires)=>record(id,'ingredient','',{requires})
const quantity={predicate:'measure:model.norm',arguments:['space.domain','model.signal'],unit:'metres'}
const bound=(op,value)=>({...quantity,op,value})

test('classifications include LaTeX and descriptive alternatives without turning them into facts',()=>{
  const keys=classify('One-to-one maps, equivariance, power sums and cosets of $\\ker K$')
  for (const k of ['injectivity','equivariance','finite-moments','quotients','kernel-obstructions']) {
    assert.ok(keys.includes(k))
    assert.equal(typeof taxonomy[k],'string')
  }
  assert.deepEqual(discover([record('a','theorem','quantum measurement'),record('b','theorem','quantum measurement')]),[])
})
test('bounds preserve units, ordered arguments, endpoints, strictness and polarity',()=>{
  assert.equal(comparePredicates(bound('<',5),bound('≤',5)),'stronger')
  assert.equal(comparePredicates(bound('<=',5),bound('<',5)),'weaker')
  assert.equal(comparePredicates(bound('≤',5),bound('>=',5)),'overlap')
  assert.equal(comparePredicates(bound('=',5),bound('>',5)),'incompatible')
  assert.equal(comparePredicates(bound('>',5),bound('≤',5)),'incompatible')
  assert.equal(comparePredicates(bound('=',5),bound('≤',5)),'stronger')
  assert.equal(comparePredicates(bound('<',5),{...bound('<',5),unit:'cm'}),'unrelated')
  assert.equal(comparePredicates(bound('<',5),{...bound('<',5),arguments:[...quantity.arguments].reverse()}),'unrelated')
  assert.equal(comparePredicates({predicate:'f',polarity:false},'f'),'incompatible')
  assert.throws(()=>comparePredicates('f',{predicate:'f',unknown:true}),/named ground/)
  assert.throws(()=>comparePredicates('f',bound('=',Infinity)),/finite/)
  assert.throws(()=>discover([record('a','problem','',{provides:['x']})]),/not a result/)
})
test('an AND-join nests suppliers and surfaces missing premises, independent of arrival order',()=>{
  const data=[need('p',['a','b']),result('A',['a']),result('B',['b'],['c'])]
  assert.deepEqual(traceRequirements(data,'p').chains[0].missing,['c'])
  data.push(result('C',['c']))
  const match=discover(data).find(d=>d.target==='p')
  assert.equal(match.type,'joint-premises')
  assert.deepEqual(match.sources,['A','C','B'])
  assert.equal(match.status,'proposed')
  assert.deepEqual(match.missing,[])
  assert.equal(match.steps[1].target,'B')
  assert.equal(match.evidence.length,4)
  assert.deepEqual(discover([...data].reverse()),discover(data))
  assert.deepEqual(discover([...data,{...result('D',['a']),status:'draft'}]),discover(data))
  assert.throws(()=>discover([...data,data[0]]),/Duplicate/)
})
test('a cycle cannot certify itself and an independent route can break the cycle',()=>{
  const rows=[need('p',['a']),result('A',['a'],['b']),result('B',['b'],['a'])]
  const blocked=traceRequirements(rows,'p')
  assert.deepEqual(blocked.cycles,[['p','A','B','A']])
  assert.ok(blocked.chains.every(c=>c.missing.length>0))
  rows.push(result('C',['a']))
  const solved=traceRequirements(rows,'p')
  assert.deepEqual(solved.chains[0].missing,[])
  assert.equal(solved.chains[0].steps[0].source,'C')
  assert.equal(traceRequirements(rows,'p',{depth:0}).truncated,true)
})
test('two prerequisites cannot be supplied by contradictory witnesses',()=>{
  const rows=[need('p',['a','b']),result('A',['a',bound('<',4)]),result('B',['b',bound('≥',4)])]
  assert.deepEqual(traceRequirements(rows,'p').chains,[])
  assert.ok(discover(rows).some(q=>q.type==='check-contradiction'))
  rows[1].logic.requires=['g']
  rows[2].logic.requires=[{predicate:'g',polarity:false}]
  assert.ok(discover(rows).some(q=>q.type==='incompatible-assumptions'))
  assert.ok(!discover(rows).some(q=>q.type==='check-contradiction'))
})
test('stronger, weaker, assumption removal and obstructing predicates stay proposed',()=>{
  const rows=[result('A',[bound('<',3)]),result('B',[bound('≤',7)]),
    result('C',[bound('<',3)],['h']),need('p',[bound('>',3)])]
  const q=discover(rows)
  for (const type of ['compare-bounds','relax-hypotheses','candidate-obstruction']) assert.ok(q.some(x=>x.type===type))
  assert.ok(q.every(x=>x.status==='proposed'))
  assert.deepEqual(traceRequirements(rows,'p').chains[0].missing,['measure:model.norm(space.domain, model.signal) > 3 metres'])
})
test('ordered formula matching allows operand renaming, rejects unsupported notation and sign changes',()=>{
  const a='f(x+y)=f(x)+f(y)'
  const b='g(a+b)=g(a)+g(b)'
  assert.equal(formulaShape(a).signature,formulaShape(b).signature)
  assert.notEqual(formulaShape(a).signature,formulaShape(b.replace('+g(b)','-g(b)')).signature)
  assert.notEqual(formulaShape(a).signature,formulaShape('g(a+b)=g(a)+g(a)').signature)
  assert.equal(formulaShape('('+a),null)
  assert.equal(formulaShape('\\unknown '+a),null)
  const q=discover([record('f','conclusion','$'+a+'$'),record('g','hypothesis','$'+b+'$')])
  assert.equal(q.length,1)
  assert.equal(q[0].method,'ordered formula shape')
  assert.deepEqual(q[0].translation.operandPairs,[['f','g'],['x','a'],['y','b']])
})
test('editorial comparisons retract on removal or ambiguity, refresh evidence on revision',()=>{
  const a=record('a','theorem','Finite equal-weight response recovery')
  const b=record('b','theorem','Order of identification of unnamed labels of a POVM')
  const match=discover([a,b])[0]
  assert.equal(match.type,'technique-transfer')
  assert.ok(match.translation)
  const update=discover([a,{...b,version:'1.1'}])[0]
  assert.equal(update.id,match.id)
  assert.notEqual(update.evidence[1].sourceDigest,match.evidence[1].sourceDigest)
  assert.equal(update.evidence[1].digest,match.evidence[1].digest)
  assert.deepEqual(discover([a,{...b,status:'superseded'}]),[])
  assert.deepEqual(discover([a,b,{...a,id:'revision'}]),[])
})
test('directional hints need a specific role and independent structural constraints',()=>{
  const a=record('a','theorem','The left inverse on the quotient makes the Markov observation injective.')
  const b=record('b','ingredient','Need one-to-one recovery of the Markov quotient.')
  const c=record('c','ingredient','Need one-to-one recovery.')
  const hints=discover([a,b,c])
  assert.equal(hints.length,1)
  assert.equal(hints[0].target,'b')
  assert.deepEqual(discover([b,{...a,text:'A counterexample. '+a.text}]),[])
})


test('a proposed analytic annotation can prompt retrieval but cannot act as an established supplier',()=>{
  const r={...result('a',['z']),kind:'conclusion',origin:'editorial-analysis',status:'proposed'}
  const q=need('target',['z'])
  const a=traceRequirements([r,q],'target')
  assert.deepEqual(a.chains,[{missing:['z'],steps:[]}])
})
test('the public source adapters preserve the annotated statements and numbered questions',async()=>{
  const {readFileSync}=await import('node:fs')
  const {editions}=await import('./editions.mjs')
  const {extract,digest}=await import('./records.mjs')
  const path='content/research-editions/'
  const read=id=>JSON.parse(readFileSync(path+id+'.json','utf8'))
  const annotations=read('annotations')
  const papers=editions()
  const all=papers.flatMap(p=>extract(p,annotations))
  const index=new Map(all.map(r=>[r.id,r]))
  const paperIDs=new Set(papers.map(p=>p.id))
  for(const [id,entry] of Object.entries(annotations)){
    if (!paperIDs.has(id.split(':')[0]))continue
    assert.equal(index.get(id)?.page,entry.source.page,id)
    assert.ok(entry.hypotheses.length && entry.conclusion && entry.proofOutline,id)
  }
  for(const edge of read('relationships')) {
    for(const ref of edge.evidence) {
      if(!paperIDs.has(ref.paper))continue
      const r=index.get(ref.id)
      assert.equal(digest(r.text),ref.digest,ref.id)
      assert.equal(r.url,ref.url)
      assert.equal(r.page,ref.page)
    }
  }
  for(const k of ['OP1','OP2','OP3','OP4','OP5','OP5a','OP5b','OP5c','OP5d']){
    assert.ok(index.get('observable-completion:problem:'+k).text.startsWith(k.length===3?k+'.':'('+k[3]+')'))
  }
  for(const k of ['composition','multi-patch','global'])assert.equal(index.get('faraday:problem:'+k).page,33)
  const candidates=discover(all)
  const question='observable-completion:ingredient:all-word-decision'
  assert.equal(index.get(question).parent,'observable-completion:problem:OP4')
  assert.ok(candidates.some(d=>d.target===question && d.sources.includes('bistochastic-dilations:theorem:2.1')))
  const rank=traceRequirements(all,'quintic:corollary:2.4').chains[0]
  assert.ok(rank.steps.some(s=>s.source==='quintic:proposition:2.2'))
  assert.ok(rank.steps.some(s=>s.source==='quintic:proposition:2.3'))
  assert.ok(rank.missing.includes('quintic:three-realised-independent-classes'))
})

