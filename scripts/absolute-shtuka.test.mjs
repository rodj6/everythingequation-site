import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import katex from 'katex'
import {parse} from 'parse5'
import {check, folder, recordText, scriptHashes, sha256} from './absolute-shtuka.mjs'

const html=fs.readFileSync(path.join(folder,'index.html'),'utf8'),edition=check(),record=JSON.parse(recordText(html))
const read=file=>fs.readFileSync(new URL('../'+file,import.meta.url),'utf8')

test('the exhibition is the verified build, complete',()=>{
  assert.equal(sha256(html),edition.sha256)
  assert.deepEqual([record.parts.length,record.provenance.length,record.supplemental.length,Object.keys(record.titles).length,edition.experiments.length],[153,86,55,17,5])
  assert.equal(new Set(record.parts.map(p=>p.id)).size,153)
  for(const p of record.parts)for(const id of [...p.refs,...record.guide.extras[p.id]??[]])assert.ok(id>=1&&id<=141,p.id)
})

test('the exhibition loads nothing from anywhere else',()=>{
  const page=html.replace(/<script[^>]*>[\s\S]*?<\/script>/g,'')
  assert.doesNotMatch(page,/<(?:link|iframe|img|object|embed|script)\b[^>]*(?:src|href)=/i)
  for(const [,url] of page.matchAll(/url\(\s*["']?([^"')]{0,30})/g))assert.match(url,/^(?:data:|#)/)
  assert.doesNotMatch(page,/ on[a-z]+=/i)
})

test('its address has a policy of its own, limited to its own scripts',()=>{
  const route=read('src/app/arithmetic/absolute-shtuka/route.ts')
  assert.deepEqual(edition.scripts,scriptHashes(html))
  assert.equal(edition.scripts.length,4)
  assert.match(route,/"default-src 'none'"/)
  assert.match(route,/"script-src " \+ edition\.scripts\.join\(" "\)/)
  assert.doesNotMatch(route.match(/const policy = \[[\s\S]*?\]/)[0],/\*|https?:|unsafe-eval|connect-src/)
  // The rest of the site keeps the policy it had.
  assert.match(read('scripts/security-policy.mjs'),/"font-src 'self'"/)
})

test('the entrance keeps the words and the address it was given',()=>{
  const text=n=>n.nodeName==='#text'?n.value:(n.childNodes??[]).map(text).join('')
  const words=text(parse(fs.readFileSync(path.join(folder,'entrance.html'),'utf8'))).replace(/\s+/g,' ').trim()
  assert.equal(words,'Interactive exhibition / Jeremy Rodgers The Absolute Shtuka — The Object Revealed Three different marks can give the same return lattices. What measurement tells them apart? Explore the candidate, change the mark and follow the calculation. Enter the exhibition →')
  assert.match(fs.readFileSync(path.join(folder,'entrance.html'),'utf8'),/href="\/arithmetic\/absolute-shtuka\/"/)
})

test('every expression in the text edition can be set',()=>{
  const plain=s=>s.replaceAll('&lt;','<').replaceAll('&gt;','>').replaceAll('&quot;','"').replaceAll('&#39;',"'").replaceAll('&amp;','&')
  let n=0
  for(const p of record.parts){
    for(const [,kind,tex] of p.body.matchAll(/<span class="math (display|inline)">([\s\S]*?)<\/span>/g)){assert.doesNotMatch(tex,/<|&(?!lt;|gt;|quot;|#39;|amp;)/);katex.renderToString(plain(tex),{displayMode:kind==='display',strict:'ignore',throwOnError:true,output:'mathml'});n++}
    for(const [,tex] of (p.lead+p.warning).matchAll(/\$([^$]*)\$/g)){katex.renderToString(tex,{strict:'ignore',throwOnError:true,output:'mathml'});n++}
  }
  assert.ok(n>10000,String(n))
})
