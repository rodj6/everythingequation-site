// Check that the exact no-script reader presentation survived an Observatory-only rebuild.
// Run --record on the release whose chapters were tested and --check on the next build.
import {strict as assert} from 'node:assert'
import {createHash} from 'node:crypto'
import fs from 'node:fs'
const base='http://127.0.0.1:3218'
const mode=process.argv[2]
assert(['--record','--check'].includes(mode))
const source=JSON.parse(fs.readFileSync('research-audit/chapter-browser.json','utf8'))
assert.deepEqual(source.errors,[])
assert.equal(source.javascript,false)
const catalogue=JSON.parse(fs.readFileSync('content/research-editions/catalog.json','utf8'))
const routes=catalogue.flatMap(({id})=>JSON.parse(fs.readFileSync('content/research-editions/'+id+'/chapters.json','utf8'))
  .filter(c=>c.compiled!==false).map(c=>'/research/'+id+'/'+c.slug))
assert.equal(source.checks.length,routes.length)
assert.deepEqual(source.checks.map(c=>c.route).sort(),routes.sort())
const file=new URL('reader-parity.json',import.meta.url)
const old=mode==='--check'?JSON.parse(fs.readFileSync(file,'utf8')):null
const digest=data=>createHash('sha256').update(data).digest('hex')
const sheets=new Map()
const records=[]
const errors=[]
async function request(path){
 const url=new URL(path,base)
 assert.equal(url.origin,base)
 const res=await fetch(url,{redirect:'error'})
 assert.equal(res.status,200,path)
 return Buffer.from(await res.arrayBuffer())
}
for(const {route,sha256,streamed} of source.checks){
 const html=(await request(route)).toString()
 const content=html.slice(html.indexOf('<body')).replace(/<script\b(?![^>]*application\/ld\+json)[^>]*>[\s\S]*?<\/script>/gi,'')
 assert(content.startsWith('<body')&&content.includes('ed-reader'),route)
 const styles=[]
 for(const link of html.match(/<link\b[^>]+>/g)||[]){
  if(!link.includes('rel="stylesheet"'))continue
  const url=link.match(/href="([^"]+)"/)[1]
  if(!sheets.has(url))sheets.set(url,digest(await request(url)))
  styles.push(sheets.get(url))
 }
 assert(styles.length>0,route)
 const row={route,streamed,source:sha256,body:digest(content),styles}
 if(old&&JSON.stringify(old.records[records.length])!==JSON.stringify(row))errors.push(route)
 records.push(row)
 if(records.length%100===0)console.log(records.length,'chapters')
}
assert.deepEqual(errors,[])
if(old)assert.equal(old.records.length,records.length)
const results={comparison:'Served body excluding executable scripts, including structured data. Ordered linked stylesheets by SHA-256. Chapter content digest from no-script browser test.',
 checkedAgainstRebuild:!!old,chapters:records.length,streamed:records.filter(row=>row.streamed).length,stylesheets:sheets.size,errors,records}
fs.writeFileSync(file,JSON.stringify(results,null,2)+'\n')
console.log(mode,results.chapters,results.streamed,results.stylesheets,'sheets',errors.length,'differences')

