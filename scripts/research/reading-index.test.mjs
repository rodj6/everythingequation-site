import test from 'node:test'
import assert from 'node:assert/strict'
import {readingIndex} from './reading-index.mjs'
import {readingGuide} from './argument-guide.mjs'

const paper='reflective-mathematics'
const make=(n,ids)=>({id:'section-'+n,url:'/research/'+paper+'/section-'+n,
  anchors:ids.map(id=>({id,page:n})),text:''})
const first=make(1,['theorem-1.1','proposition-1.2','opening'])
const second=make(2,['proof','second-proof'])
const p={id:paper,version:'Test',sections:[first,second]}
const row=(s,kind,number,anchor,offset=0)=>({
  id:paper+':'+kind+':'+number,kind,number,offset,url:s.url+'#'+anchor,
  page:s.anchors[0].page,title:kind+' '+number,section:s.id,
})
const a=row(first,'theorem','1.1','theorem-1.1',4)
const b=row(first,'proposition','1.2','proposition-1.2',23)
const proof=row(second,'proof','1','proof',40)
const part={...row(second,'proof','2','second-proof',102),origin:'editorial-argument-locator'}
const relation=(s,t,type='proof-of')=>({id:s.id+'-'+t.id,sources:[s.id],target:t.id,type})
test('A shared argument returns to each earlier result. Proofs and editorial stages remain distinguishable.',()=>{
  const guide=readingIndex(p,[b,a,part,proof],[relation(part,b),relation(proof,b),relation(part,a)])
  assert.deepEqual(Object.keys(guide.chapters),[first.id,second.id])
  const page=guide.chapters[first.id]
  assert.deepEqual(page.entries.map(r=>r.id),[a.id,b.id])
  assert.deepEqual(page.entries[1].choices.map(v=>v.role),['proof','argument'])
  assert.deepEqual(guide.chapters[second.id].returns.map(v=>v.subject.id),[b.id,b.id,a.id])
})
test('An unlinked theorem or missing target cannot silently lose its routes',()=>{
  assert.throws(()=>readingIndex(p,[a],[]),/No reading/)
  assert.throws(()=>readingIndex(p,[a,proof],[relation(proof,b)]),/requires review/)
  assert.throws(()=>readingIndex(p,[a,{...proof,url:second.url+'#lost'}],[relation(proof,a)]),/anchor/)
  assert.throws(()=>readingIndex(p,[a,proof],[relation(proof,a),relation(proof,a)]),/Repeated/)
})
test('A named source pointer must use a real reference edge',()=>{
  const prior={...a,number:'6.6'}
  const s=make(3,['ref-20'])
  const ref=row(s,'reference','20','ref-20')
  const work={...p,sections:[first,s]}
  assert.throws(()=>readingIndex(work,[prior,ref],[]),/Missing source pointer/)
  const guide=readingIndex(work,[prior,ref],[relation(prior,ref,'references')])
  assert.equal(guide.chapters[first.id].entries[0].choices[0].role,'source')
  assert.equal(guide.chapters[first.id].entries[0].choices[0].url,ref.url)
})
test('A discussion that begins with a short heading retains the argument and stops before the next heading',()=>{
  const statement={id:'theorem-16.8',offset:0,number:'16.8',text:'#### Theorem 16.8\n\nTwo descriptions.'}
  const title='#### Relations and probability laws'
  const text=statement.text+'\n\n'+title+'\n\n'+('The category has the stated property. '.repeat(6)).trim()+'\n\n#### A consequence\n\nNext.'
  const anchors=[{id:'at-section-112',page:631,offset:text.indexOf(title)},
    {id:'at-section-113',page:632,offset:text.indexOf('#### A consequence')}]
  let args=[]
  readingGuide({...first,anchors,text,blocks:[statement]},(...rest)=>{args=rest})
  assert.equal(args[0],'passage')
  assert.equal(args[3],text.slice(anchors[0].offset,anchors[1].offset).trimEnd())
  assert.deepEqual(args[5].headings.map(h=>h.page),[631,632])
  assert.deepEqual(args[5].discusses,['theorem:16.8'])
  assert.equal(args[5].proofTarget,undefined)
})
