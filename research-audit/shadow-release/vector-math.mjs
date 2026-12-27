/** Validate every added transcript and render the formulae server-side. */
import fs from 'node:fs'
import katex from 'katex'
import assert from 'node:assert/strict'
import {fileURLToPath} from 'node:url'
const input=fileURLToPath(new URL('./vector-transcripts.txt',import.meta.url))
const rows=fs.readFileSync(input,'utf8').trim().split(/\r?\n/)
function esc(s){return s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')}
const output={}
const errors=[]
let count=0
for(const line of rows){
  const n=Number(line.split(' ')[0])
  assert.equal(n,Object.keys(output).length+1)
  const s=line.slice(line.indexOf(' ')+1)
  assert.ok(s&& !/[\x00-\x1f�]/u.test(s),n)
  let rendered='',p=0
  const body=s.replace(/(\$\$?)([^$]+?)\1/g,(_,d,tex,i)=>{
    rendered+=esc(s.slice(p,i))
    const displayMode=d==='$$'
    try{
      const math=katex.renderToString(tex,{displayMode,output:'htmlAndMathml',trust:false,throwOnError:true,strict:'error'})
      rendered+=displayMode?'<span class="sr-checked-equation" role="group" aria-label="Equation" tabindex="0">'+math+'</span>':math
      count++
    }catch(e){errors.push([n,e.message])}
    p=i+_.length
    return ''
  })
  if(body.includes('$'))errors.push([n,'unmatched dollar sign'])
  output[n]=rendered+esc(s.slice(p))
}
console.log(rows.length,'panels',count,'formulas',errors.length,'issues',errors.slice(0,15))
if(errors.length)process.exitCode=1
else if(process.argv[2])fs.writeFileSync(process.argv[2],JSON.stringify(output))
