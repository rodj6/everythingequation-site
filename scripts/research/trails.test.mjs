import test from 'node:test'
import assert from 'node:assert/strict'
import {traceRequirements,discover,investigate} from './discovery.mjs'
import {illustrations,relationParts} from './trails.mjs'
import {comparisons} from './comparisons.mjs'

const fact=(id,key,value)=>({id,kind:'lemma',paper:id,title:id,text:id,logic:{provides:[key],witnesses:{'example:frame':value}}})
const goal={id:'target',title:'Test',paper:'example',text:'target',kind:'problem',logic:{requires:['x','y']}}
test('different conclusions may require incompatible choices for the same named frame',()=>{
 const rows=[fact('a','x','one'),fact('b','y','two'),goal]
 const result=traceRequirements(rows,'target')
 assert.deepEqual(result.chains,[])
 assert.equal(result.incompatible[0].witness,'example:frame')
 rows[1].logic.witnesses['example:frame']='one'
 const [lead]=discover(rows)
 assert.deepEqual(lead.conditions,['x','y','example:frame = one'])
 assert.deepEqual(lead.missing,[])
 rows[0].logic.witnesses={'example:frame':''}
 assert.throws(()=>discover(rows),/named witnesses/)
})
test('no question, conjecture, unverified assumption or provisional offer discharges a need',()=>{
 const a=fact('a','x','one')
 for(const kind of ['question','conjecture','assumption','proof','hypothesis'])
   assert.throws(()=>discover([{...a,kind},goal]),/not a result/)
 for(const status of ['unresolved','retired','provisional','rejected','stale']){
   assert.deepEqual(discover([{...a,status},goal]),[])
   assert.deepEqual(discover([{...a,reviewStatus:status},goal]),[])
 }
})
test('one registered work cannot double its evidence with parallel copies',()=>{
 const a={...fact('a','x','one'),workId:'common'}
 const b={...a,id:'b',paper:'b'}
 assert.equal(discover([a,b,goal]).length,1)
 assert.throws(()=>discover([a,{...b,logic:{provides:['y']}},goal]),/parallel records/)
})
test('a stale AI proposal needs review before publishing and cannot reappear from a subset',()=>{
 assert.throws(()=>investigate([],comparisons,true),/missing or inactive/)
 const rule=comparisons[0]
 assert.deepEqual(investigate([], [rule]),[])
 const rows=rule.pins.map(p=>({...p,title:p.id,paper:p.id.split(':')[0],text:'changed'}))
 assert.throws(()=>investigate(rows,[rule]),/Stale comparison/)
})
test('interactive example attaches in both directions outside publication counts',()=>{
 const record={id:'example:theorem:4',url:'/research/example/start#t',paper:'example',section:'start',page:4}
 const works=new Map([['example',{id:'example',pdfUrl:'/example.pdf',sections:[{id:'start',anchors:[]}],status:'current'}]])
 const source={href:record.url,page:4,record:record.id}
 const guide={name:'test',slug:'instrument',question:'Question',scope:'example',sources:[source]}
 const records=new Map([[record.id,record]])
 const build=()=>illustrations([guide],{'01_example':{state:{scene:0}}},works,records)
 const [item]=build()
 assert.equal(works.size,1)
 assert.equal(records.size,1)
 assert.equal(item.passages[0].pdf,'/example.pdf#page=4')
 assert.ok(item.examples[0].endsWith('?plate=01'))
 source.page=5
 assert.throws(build,/Stale instrument/)
 guide.sources=[]
 assert.throws(build,/Missing research/)
})
test('research exhibits belong to an indexed paper and leave original saved views intact',()=>{
 const record={id:'example:lemma:1',url:'/research/example/section-1#lemma-1',paper:'example',section:'section-1',page:2}
 const works=new Map([['example',{id:'example',pdfUrl:'/example.pdf',sections:[{id:'section-1'}],status:'current'}]])
 const research={paper:'example',title:'Paper title',href:'/arithmetic/paper',exhibits:[{label:'Exhibit',href:'/arithmetic/paper#one'}]}
 const guide={slug:'demo',name:'Demo',question:'Question',scope:'Illustration',research,
   sources:[{href:record.url,page:2,record:record.id}]}
 const read=()=>illustrations([guide],{'03_test':{state:{scene:0}}},works,new Map([[record.id,record]]))
 assert.deepEqual(read()[0].examples,['/arithmetic/observatory/demo?plate=03'])
 assert.deepEqual(read()[0].research,research)
 research.paper='other'
 assert.throws(read,/Review instrument research/)
 research.paper='example'
 research.exhibits.push({...research.exhibits[0]})
 assert.throws(read,/Review research exhibits/)
 research.exhibits[1].href='https://example.com/paper#two'
 assert.throws(read,/Review research exhibits/)
})
test('relation parts contain only relevant links including all joint inputs',()=>{
 const rows=['a','b','q','none'].map(id=>({id}))
 const joint={sources:['a','b'],target:'q'}
 relationParts(rows,[[joint,joint],[{sources:['b'],target:'q'}]])
 assert.deepEqual(rows.map(r=>r.relations),[[0],[0,1],[0,1],[]])
})

import {extract} from './records.mjs'
import {screen} from './screen.mjs'
test('the structural screen checks old and new methods in both directions without promoting a lead',()=>{
 const row=(id,text,kind='theorem')=>({id,paper:id,kind,publicationStatus:'current',status:'extracted',text})
 const records=[row('A','Full-rank binary chart identification'),row('B','On a sign orbit the matrix is strictly positive definite if the largest weight exceeds the sum of the others.'),
    row('C','Two laws for a schedule'),row('D','A story set in two charts with different signs.')]
 const works=new Map(records.map(t=>[t.id,{workId:t.id}]))
 const pairs=screen(records,works)
 assert.deepEqual(pairs.map(t=>[t.method.id,t.context.id]),[['A','B'],['B','C']])
 assert.ok(pairs.every(p=>!p.status&&!p.score))
 assert.deepEqual(screen(records.toReversed(),works),pairs)
 records[1].publicationStatus='historical'
 assert.deepEqual(screen(records,works),[])
})

test('a wrapped external citation keeps its locator without masquerading as a local result',()=>{
 const p={id:'sample',status:'current',sections:[{id:'a',url:'/a',title:'References',text:'See [27, §3,\nTheorem 2.13] for this ingredient.'}]}
 const [r]=extract(p)
 assert.equal(r.kind,'passage')
 assert.equal(r.id,'sample:theorem:2.13')
 assert.equal(r.scope,'external-citation')
 p.sections[0].text='Theorem 2.13 (A result). We have the assertion.'
 assert.equal(extract(p)[0].kind,'theorem')
})
test('an older target can trigger a new method review without word overlap or duplicate evidence',()=>{
 const source={kind:'theorem',id:'a',paper:'a',publicationStatus:'current',status:'extracted',text:'Any such function is constant on every fiber.'}
 const task={kind:'problem',id:'b',paper:'b',publicationStatus:'current',status:'open',text:'Does this record determine the labels?'}
 const works=new Map([['a',{workId:'A'}],['b',{workId:'B'}]])
 assert.equal(screen([task],works).length,0)
 const pair=screen([task,source],works)
 assert.equal(pair.length,1)
 assert.deepEqual(screen([source,task],works),pair)
 assert.equal(screen([source,task],works,[{status:'rejected',sources:['a'],target:'b'}]).length,0)
 assert.equal(screen([{...source,text:'A photographic image of a fiber.'},task],works).length,0)
 works.get('b').workId='A'
 assert.equal(screen([source,task],works).length,0)
})
