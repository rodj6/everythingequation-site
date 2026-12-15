import test from 'node:test'
import assert from 'node:assert/strict'
import {applyDecisions,candidateDigest} from './decisions.mjs'
import {discover} from './discovery.mjs'

const source={id:'a:theorem:1',paper:'a',kind:'theorem',title:'A',url:'/a',text:'Example conclusion',version:'1',logic:{provides:['finite:bound']}}
const target={id:'b:ingredient:1',paper:'b',kind:'ingredient',title:'B',url:'/b',text:'Example goal',version:'1',logic:{requires:['finite:bound']}}
const [candidate]=discover([source,target])
const review=(c,status='rejected')=>({
  status,reviewer:'Editorial review',date:'2026-01-02',reason:'The source uses a different admissible class.',
  references:[source.id,target.id],evidenceDigest:candidateDigest(c),
})
const decision=(...history)=>[{id:candidate.id,history}]

test('a reviewed decision is separate from the generated question and preserves all earlier decisions',()=>{
  const original=structuredClone(candidate)
  assert.deepEqual(applyDecisions([candidate],[]),{active:[candidate],retired:[]})
  for(const status of ['rejected','disproved','conjectural']){
    const entry=review(candidate,status)
    const {active,retired}=applyDecisions([candidate],decision(entry))
    assert.equal(active.length,0)
    assert.equal(retired[0].status,status)
    assert.deepEqual(retired[0].history,[entry])
    assert.equal(candidateDigest(retired[0]),candidateDigest(candidate))
  }
  assert.deepEqual(candidate,original)
  const reversed=Object.fromEntries(Object.entries(candidate).reverse())
  assert.equal(candidateDigest(reversed),candidateDigest(candidate))
})

test('changed evidence and reasoning require a new decision even with stable IDs',()=>{
  const [revised]=discover([{...source,text:'Revised conclusion',version:'2'},target])
  assert.equal(revised.id,candidate.id)
  const previous=review(candidate)
  assert.throws(()=>applyDecisions([revised],decision(previous)),/Stale decision/)
  assert.throws(()=>applyDecisions([{...candidate,reason:'Other argument'}],decision(previous)),/Stale decision/)
  assert.throws(()=>applyDecisions([],decision(previous)),/Missing candidate/)
  const confirmed=review(revised,'conjectural')
  const {retired}=applyDecisions([revised],decision(previous,confirmed))
  assert.deepEqual(retired[0].history,[previous,confirmed])
  const reopen={...review(revised,'reopened'),reason:'The changed class needs fresh investigation.'}
  const {active}=applyDecisions([revised],decision(previous,reopen))
  assert.equal(active[0].status,'proposed')
  assert.deepEqual(active[0].history,[previous,reopen])
})

test('malformed, duplicate, private or promoted reviews are blocked',()=>{
  const item=review(candidate)
  const run=(...entries)=>applyDecisions([candidate],decision(...entries))
  assert.throws(()=>run(),/nonempty history/)
  for(const patch of [
    {status:'established'},{status:'reopened'},{reason:' '},{reviewer:''},{references:[]},
    {date:'2026-02-30'},{extra:'hidden'},{references:['unknown']},{reason:'See AGENTS.md'}
  ])assert.throws(()=>run({...item,...patch}))
  assert.throws(()=>run(item,{...item,date:'2025-12-31'}),/out of sequence/)
  assert.throws(()=>applyDecisions([candidate],[...decision(item),...decision(item)]),/Duplicate decision/)
  assert.throws(()=>applyDecisions([candidate,candidate],[]),/Duplicate candidate/)
})

