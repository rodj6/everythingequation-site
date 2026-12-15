import test from 'node:test'
import assert from 'node:assert/strict'
import {validate} from './build.mjs'
import {versionFields} from './editions.mjs'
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
