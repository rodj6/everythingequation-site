import test from 'node:test'
import assert from 'node:assert/strict'
import {validate} from './build.mjs'
import {versionFields} from './editions.mjs'
test('a display closes its own premise, leaving later cases and proof locators on the statement',()=>{
 const clauses=text=>extract({id:'sample',domain:'Readout',status:'current',sections:[{
  id:'s1',url:'/sample/s1',text,blocks:[{id:'theorem-1',kind:'theorem',number:'1',offset:0,text}]
 }]}).filter(r=>['hypothesis','conclusion'].includes(r.kind)).map(r=>r.text)
 assert.deepEqual(clauses('Theorem 1. Suppose\n\n$$\nx>0.\n$$\n\nThen the value is positive.\n\nSource: Formalism/Positive.lean:2'),
  ['Suppose\n\n$$\nx>0.\n$$','Then the value is positive.'])
 assert.deepEqual(clauses('Theorem 1. If x is finite, A holds unless B. In that case put\n\n$$\ny=1.\n$$\nThen C holds.'),[])
})
test('arithmetic equations keep aligned rows and local tags without absorbing prose list numbers',()=>{
 const rows=extract({id:'integral-images',domain:'Arithmetic',status:'current',sections:[{
  id:'section-5',url:'/research/integral-images/section-5',
  text:'$$\na=b\n$$\n(5.6)\n\n(5.7)\n\n$$\nx\n$$\n\n(3) A new item.\n\n$$\nz\\tag{1b}\n$$\n\n$$\nw\n$$\n(Q1)\n',
 }]}).filter(x=>x.kind==='equation')
 assert.deepEqual(rows.map(r=>r.number),['5.6',undefined,'1b','Q1'])
 assert.deepEqual(rows[0].numbers,['5.6','5.7'])
})
test('a proof following a new estimate does not inherit a claim from another subsection',()=>{
 const text='Claim. Earlier result.\n\n### A73.11 Price\n\nStatement of the estimate.\n\n#### Proof\n\nCalculation.'
 const rows=extract({id:'common-arithmetic-integers',domain:'Arithmetic',status:'current',sections:[{
  id:'appendix-a73',url:'/research/common-arithmetic-integers/appendix-a73',text,
  anchors:[{id:'sub-54',offset:text.indexOf('### A')}],
  blocks:[
   {kind:'claim',id:'claim-A73-p1',offset:0,text:'Claim. Earlier result.'},
   {kind:'proof',id:'proof-2',offset:text.indexOf('#### Proof'),text:'#### Proof\n\nCalculation.'}
  ]
 }]})
 assert.equal(rows.find(r=>r.kind==='proof').proofTarget,'passage:appendix-a73-sub-54')
 assert.match(rows.find(r=>r.kind==='passage').text,/Statement of the estimate/)
})
test('a normalised matrix trace does not imply the use of a field trace',()=>{
 const rows=extract({id:'sample',domain:'measurement',status:'current',sections:[
   {id:'section-1',url:'/sample/section-1',text:'Lemma 1.1. Weights.\nProof. Take the normalized trace of the matrix.'}
 ]})
 const matches=rows.filter(r=>r.kind==='technique')
 assert.deepEqual(matches.map(r=>[r.title,r.status]),[['Normalised trace','proposed']])
})
test('split and resumed arithmetic proofs retain their targets and referenced publications remain distinct',()=>{
 const sample={id:'fixed-prime',domain:'arithmetic',status:'current',sections:[
   {id:'section-2',url:'/section-2',text:'Theorem 2.2. Criterion.\nProof up to the return from (i). Compare [13, Theorem 3.3].\nLemma 2.3. A step.\nCompletion of the proof of Theorem 2.2. This closes the argument.'},
   {id:'section-3',url:'/section-3',text:'Theorem 3.3. Another result.'},
   {id:'section-6',url:'/section-6',text:'Theorem 6.1. Existence and coefficients.\nProof of the existence assertion of Theorem 6.1. First step.\nProof of the coefficient assertions of Theorem 6.1. Second step.'}
 ]}
 const rows=extract(sample)
 assert.deepEqual(rows.filter(r=>r.kind==='proof').map(r=>r.proofTarget),['theorem:2.2','theorem:2.2','theorem:6.1','theorem:6.1'])
 assert.ok(!links(rows).some(e=>e.target==='fixed-prime:theorem:3.3'))
})
test('a grouped display retains the labels of all its printed equations',()=>{
 const source={id:'sample',domain:'algebra',status:'current',sections:[{
   id:'chapter',title:'Identities',text:'Formula group',url:'/sample/chapter',
   displays:[{id:'group',text:'a=a (2.2)\nb=b (2.3)',offset:0,number:'2.2',numbers:['2.2','2.3']}]
 }]}
 const [eq]=extract(source)
 assert.deepEqual(eq.numbers,['2.2','2.3'])
 assert.equal(eq.title,'Equations 2.2, 2.3')
 assert.equal(eq.url,'/sample/chapter#group')
})
test('retiring a reading edition preserves its family and removes it from the active pool',()=>{
 const v={id:'old',conceptDoi:'family'}
 const revised=versionFields({id:'pub',category:'branch',supersededBy:'new'},v)
 assert.equal(revised.status,'superseded')
 assert.equal(revised.supersededBy,'new')
 assert.equal(revised.workId,versionFields({category:'branch'},{...v,id:'new'}).workId)
 assert.equal(versionFields({category:'historical'},v).status,'historical')
})
import {extract,links} from './records.mjs'
import {discover} from './discovery.mjs'

const work=(text,status='current')=>({id:'sandbox',title:'Test source',version:'1',url:'/unit',domain:'Mathematics',status,sections:[{id:'chapter',url:'/unit/one',title:'From a kernel',text}]})
const initial='**[Theorem 3.1](#thm)**\n\nSuppose K is injective, then the kernel of K is trivial.\n\nProof\n\nBy contradiction, two inputs coincide.'
test('new and revised statements retain identities and invalidate previous evidence',()=>{
 const src=work(initial)
 const rows=extract(src),edges=links(rows)
 assert.ok(rows.some(r=>r.id==='sandbox:theorem:3.1'))
 assert.ok(rows.some(r=>r.kind==='hypothesis'))
 assert.ok(rows.some(r=>r.kind==='conclusion'))
 assert.deepEqual(edges.map(e=>e.type).sort(),['extracted-from','extracted-from','extracted-from','proof-of'])
 validate([src],rows,edges)
 for(const revised of [initial.replace('injective','a linear injection'),initial.replace('trivial','the zero space')]){
  const p=work(revised);p.version='2'
  const next=extract(p)
  assert.deepEqual(next.map(r=>r.id),rows.map(r=>r.id))
  assert.throws(()=>validate([p],next,edges),/Stale evidence/)
  validate([p],next,links(next))
 }
})
test('invalid targets, duplicate records, missing data and private inputs fail closed',()=>{
 const p=work(initial),rows=extract(p),e=links(rows)
 assert.throws(()=>validate([p,p],rows,e),/Duplicate/)
 assert.throws(()=>validate([p],rows.concat(rows),e),/Duplicate/)
 assert.throws(()=>validate([p],rows,[{...e[0],target:'missing'}]),/Missing relationship/)
 assert.throws(()=>validate([p],rows.slice(1),e),/Orphaned|Missing/)
 assert.throws(()=>validate([work('')],[],[]),/Missing source/)
 assert.throws(()=>validate([work('START_HERE_AI.md')],[],[]),/Private/)
 assert.throws(()=>extract(work(initial,'draft')),/Unapproved/)
})
test('a new open question cannot promote a suggested result or consume superseded work',()=>{
 const open=work('It remains open whether this family can be reconstructed from one projection.')
 const goal=extract(open).find(r=>r.kind==='problem')
 assert.ok(goal)
 const need={...goal,id:'target',paper:'target',status:'open',logic:{requires:['test:projection']}}
 for(const status of ['current','superseded']){
  const result={...extract(work(initial,status))[0],logic:{provides:['test:projection']}}
  const found=discover([result,need])
  assert.equal(found.length>0,status==='current')
  assert.ok(found.every(r=>r.status==='proposed'))
  assert.equal(need.status,'open')
 }
})
test('lettered Main Theorems A-H and prose-style appendix theorems extract with stable unique IDs',()=>{
 const paperV={
  id:'common-arithmetic-integers',title:'Paper V test',version:'1',url:'/research/common-arithmetic-integers',domain:'Arithmetic geometry',status:'current',
  sections:[
   {
    id:'section-3',title:'Common realization',url:'/research/common-arithmetic-integers/section-3',page:24,
    text:'Main Theorem A (Construction of a common arithmetic realization)\nAssume simultaneous adelic comparison holds, then a common system exists.\n\nProof of Main Theorem A.\nBy compactness argument we construct the system.\n\nMain Theorem H (Diophantine consequences)\nSuppose the exterior estimate holds, then effective bounds follow.',
    anchors:[{id:'theorem-A',offset:0,page:24},{id:'proof-1',offset:138,page:25},{id:'theorem-H',offset:210,page:190}],
    blocks:[
     {id:'theorem-A',kind:'theorem',number:'A',offset:0,page:24,anchor:'theorem-A',text:'Main Theorem A (Construction of a common arithmetic realization)\nAssume simultaneous adelic comparison holds, then a common system exists.'},
     {id:'proof-1',kind:'proof',offset:138,page:25,anchor:'proof-1',text:'Proof of Main Theorem A.\nBy compactness argument we construct the system.'},
     {id:'theorem-H',kind:'theorem',number:'H',offset:210,page:190,anchor:'theorem-H',text:'Main Theorem H (Diophantine consequences)\nSuppose the exterior estimate holds, then effective bounds follow.'},
    ],
   },
   {
    id:'appendix-a109',title:'Prose appendix',url:'/research/common-arithmetic-integers/appendix-a109',page:1500,
    text:'Theorem.\nLet F be monic and separable of odd degree m >= 5, then the cover splits.\n\nProof.\nForm the triple product.\n\nTheorem.\nLet G be a second distinct binary form, then its height is bounded.\n\nClaim.\nFor every fixed r >= 1, absence of a nonzero integral contraction holds.',
   },
  ],
 }
 const rows=extract(paperV)
 const thmA=rows.find(r=>r.id==='common-arithmetic-integers:theorem:A')
 const thmH=rows.find(r=>r.id==='common-arithmetic-integers:theorem:H')
 assert.ok(thmA,'Main Theorem A extracted')
 assert.ok(thmH,'Main Theorem H extracted')
 assert.equal(thmA.url,'/research/common-arithmetic-integers/section-3#theorem-A')
 const proofA=rows.find(r=>r.kind==='proof'&&r.section==='section-3')
 assert.equal(proofA?.proofTarget,'theorem:A')
 const proseTheorems=rows.filter(r=>r.section==='appendix-a109'&&r.kind==='theorem')
 assert.equal(proseTheorems.length,2)
 assert.notEqual(proseTheorems[0].id,proseTheorems[1].id)
 assert.ok(proseTheorems[0].title.includes('Let F be monic'))
 assert.ok(proseTheorems[1].title.includes('Let G be a second'))
 const proseProof=rows.find(r=>r.section==='appendix-a109'&&r.kind==='proof')
 assert.equal(proseProof?.proofTarget,proseTheorems[0].id.slice('common-arithmetic-integers:'.length))
 const proseClaim=rows.find(r=>r.section==='appendix-a109'&&r.kind==='claim')
 assert.ok(proseClaim)
 // Shifting prose offset must keep the same content-stable IDs
 const shifted={...paperV,sections:[paperV.sections[0],{...paperV.sections[1],text:'Introductory paragraph.\n\n'+paperV.sections[1].text}]}
 const shiftedTheorems=extract(shifted).filter(r=>r.section==='appendix-a109'&&r.kind==='theorem')
 assert.deepEqual(shiftedTheorems.map(r=>r.id),proseTheorems.map(r=>r.id))
 // Fallback unblocked Main Theorem extraction
 const rawMain=extract({id:'common-arithmetic-integers',domain:'Arithmetic geometry',status:'current',sections:[{id:'s3',url:'/s3',text:'Main Theorem B (Image defect)\nSuppose V is integral, then the defect is finite.\n\nProof of Main Theorem B.\nCompare the lattices.'}]})
 assert.ok(rawMain.some(r=>r.id==='common-arithmetic-integers:theorem:B'))
 assert.equal(rawMain.find(r=>r.kind==='proof')?.proofTarget,'theorem:B')
})
