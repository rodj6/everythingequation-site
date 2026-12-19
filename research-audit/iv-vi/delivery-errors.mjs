/** Exercise the built route with simulated I/O failures. No file is changed. */
import {createRequire} from 'node:module'
import {mock} from 'node:test'
import fs from 'node:fs'
import assert from 'node:assert/strict'
import path from 'node:path'
import {browserHeaders} from '../../scripts/security-policy.mjs'
const id='common-arithmetic-integers'
const dir='content/research-editions/'+id
const chapters=JSON.parse(fs.readFileSync(dir+'/chapters.json'))
const c=chapters.find(row=>row.slug==='section-1')
const {GET}=createRequire(import.meta.url)(path.resolve('.next/server/app/research/'+id+'/[chapter]/route.js')).routeModule.userland
const request=()=>GET(new Request('http://127.0.0.1:3218/research/'+id+'/'+c.slug),{params:Promise.resolve({chapter:c.slug})})
const read=fs.promises.readFile.bind(fs.promises)
for(const problem of ['missing manifest','invalid manifest','missing fragment','short fragment']){
 const manifest=problem.includes('manifest')
 const target=path.resolve(dir,manifest?'chapters.json':c.slug+'.html.gz')
 const method=mock.method(fs.promises,'readFile',async(file,...args)=>{
  if(file!==target)return read(file,...args)
  if(problem.startsWith('missing'))throw Error('simulated unreadable file')
  return manifest?'{':Buffer.alloc(c.htmlGzBytes-1)
 })
 try{
  const response=await request()
  assert.equal(response.status,500,problem)
  assert.equal(response.headers.get('cache-control'),'no-store')
  for(const {key,value} of browserHeaders()){
    const v=response.headers.get(key)
    if(key.toLowerCase()==='content-security-policy')assert.ok(v.includes("script-src-attr 'none'")&&!/script-src[^;]*unsafe/.test(v))
    else assert.equal(v,value,key)
  }
  const html=await response.text()
  assert.ok(html.includes(id+'.pdf#page='+(manifest?1:c.firstPage)+'"'))
  assert.ok(!html.includes('simulated'))
  console.log(problem,'500, no-store, security headers and PDF fallback')
 }finally{method.mock.restore()}
}
const response=await request()
assert.equal(response.status,200)
assert.ok((await response.text()).endsWith('</html>'))
console.log('Restored reads returned a complete HTML response')

