import {test} from 'node:test'
import assert from 'node:assert/strict'
import katex from 'katex'
import {excerptMath} from '../../src/app/discovery/excerpt-math.ts'
import {extract,links} from './records.mjs'

function render(text,macros={},equation=false){
 const parts=excerptMath(text,equation)
 return parts.filter(p=>p.tex!==undefined).map(p=>katex.renderToString(p.tex,{
  displayMode:p.display,macros:{...macros},throwOnError:true,strict:'ignore',trust:false,
  output:'htmlAndMathml',maxExpand:1000,maxSize:50,
 }))
}
test('a nested torsion label belongs to the expression, and independent numbers retain both tags',()=>{
 const t="The estimate is $n\\le\\ell(M,\\text{$C$-tors})$."
 const math=render(t)
 assert.equal(math.length,1)
 assert.match(math[0],/<math/)
 assert.equal(excerptMath(t,false).map(p=>p.raw).join(''),t)
 const tagged=render('$$\na=1\\tag{10.9}\nb=2\\tag{10.10}\n$$')
 assert.equal(tagged.length,2)
 assert.match(tagged[0],/10\.9/)
 assert.match(tagged[1],/10\.10/)
})
test('a standalone display may have its only dollar signs in a text qualifier',()=>{
 const t='F\\le\\text{sum of the largest $r$ eigenvalues of }\\rho\\otimes\\tau .'
 assert.deepEqual(excerptMath(t,true),[{raw:t,tex:t,display:true}])
 assert.match(render(t,{},true)[0],/<math[^>]*display="block"/)
})
test('soft line breaks, author macros and labels stay local to the selected paper',()=>{
 const t='Before $\\probe_{i}\n + 1$ after'
 const a=render(t,{'\\probe':'\\mathbb{Q}'})
 const b=render(t,{'\\probe':'\\mathbb{Z}'})
 assert.equal(a.length,1)
 assert.notDeepEqual(a,b)
 assert.throws(()=>render(t))
 assert.equal(render('\\begin{array}{c@{\\qquad}c}a&b\\end{array}\\label{eq:x}',{},true).length,1)
})
test('method excerpts preserve the complete surrounding paragraph and an adjacent multi-line display',()=>{
 const t='Proof. Consider the following matrix.\n\n$$\n\nA='+('I+'.repeat(140))+'I\n\n$$\n\nBy the Gram matrix identity $G=A^* A$ is positive.'
 const work={id:'fixture',domain:'Analysis',status:'current',sections:[{
   id:'first',url:'/fixture',text:t,blocks:[{id:'proof-1',text:t,offset:0,kind:'proof'}],
 }]}
 const record=extract(work).find(r=>r.origin==='method-mention'&&r.title.startsWith('Gram'))
 assert(record)
 assert(record.text.startsWith('$$'))
 assert(record.text.endsWith('is positive.'))
 assert.equal(t.slice(record.offset,record.offset+record.text.length),record.text)
 assert.equal(render(record.text).length,2)
})
test('a wrapped arithmetic passage keeps both ends of its formula',()=>{
 const row='For each $k$, a value is defined by $\\sum_{i=1}^k\n a_i$ and the constant is fixed.'
 const records=extract({id:'common-arithmetic-integers',status:'current',domain:'Arithmetic',sections:[{id:'one',url:'/x',text:row}]})
 const r=records.find(r=>r.kind==='definition')
 assert.equal(r.text,row)
 assert.equal(render(row).length,2)
 assert.equal(render(r.title).length,2)
})
test('MDX source titles are references even when they mention impossibility',()=>{
 const t='Compare [1](#source-1), and see also [1](#source-1).\n\n<span id="source-1" className="scroll-mt-24" />1\\. The Impossibility of a Universal Test.'
 const rows=extract({id:'check',version:'1',title:'Article',kind:'article',extraction:'mdx',url:'/post',
   status:'current',domain:'Test',sections:[{id:'article',url:'/post',title:'Article',text:t}]})
 const ref=rows.find(r=>r.kind==='reference')
 assert(ref)
 assert.equal(ref.url,'/post#source-1')
 assert.equal(ref.text,t.slice(ref.offset))
 assert(!rows.some(r=>r.kind==='obstruction'))
 const match=links(rows).find(e=>e.target===ref.id&&e.type==='references')
 assert.equal(match.locators.length,2)
 for(const {url,offset} of match.locators){
   assert.equal(url,ref.url)
   assert(t.slice(offset).startsWith('[1](#source-1)'))
 }
})
test('display-led claims use their printed label in the selector and retain the entire display',()=>{
 const t='#### Claim\n\n$$\n\\begin{aligned}\nx&=2+1\\\\ &=3\n\\end{aligned}\\tag{3}\n$$'
 const rows=extract({id:'fixture',domain:'Test',status:'current',sections:[{
   id:'first',url:'/fixture',text:t,blocks:[{id:'claim-A110-p10',text:t,offset:0,kind:'claim'}],
 }]})
 const row=rows.find(r=>r.kind==='claim')
 assert.equal(row.title,'Claim · Equation (3)')
 assert.equal(row.text,t)
})
