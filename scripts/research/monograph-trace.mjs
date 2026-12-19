/** Verify the final Next function trace after platform-specific glob handling.
 * On Windows, Next can include both separator styles and miss text exclusions.
 * Leave all framework files and the underlying assets untouched.
 */
import fs from 'node:fs'
import path from 'node:path'
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {gunzipSync} from 'node:zlib'

const id='common-arithmetic-integers'
const dir=path.resolve('content/research-editions',id)
const file=path.resolve('.next/server/app/research',id,'[chapter]/route.js.nft.json')
const manifest=path.join(dir,'chapters.json')
const read=p=>JSON.parse(fs.readFileSync(p,'utf8'))
const chapters=read(manifest)
const approved=read('research-audit/editorial-audit-'+id+'.json').chapters
assert.deepEqual(chapters.map(c=>c.slug),approved.map(c=>c.slug))
const digest=data=>createHash('sha256').update(data).digest('hex')
const trace=read(file)
assert.equal(trace.version,1)
const expected=new Set([manifest])
const text=new Set()
for(const [i,ch] of chapters.entries()){
 assert.match(ch.slug,/^[a-z0-9-]+$/)
 assert.equal(ch.compiled,true,ch.slug)
 const fragment=path.join(dir,ch.slug+'.html.gz')
 const compressed=fs.readFileSync(fragment)
 assert.equal(compressed.length,ch.htmlGzBytes,ch.slug)
 assert.equal(digest(compressed),approved[i].htmlGzSHA256,ch.slug)
 assert.equal(digest(gunzipSync(compressed)),approved[i].htmlSHA256,ch.slug)
 expected.add(fragment)
 text.add(path.join(dir,'text',ch.slug+'.txt.gz'))
}
assert.equal(expected.size,chapters.length+1)
const found=new Set()
const files=trace.files.filter(entry=>{
 const absolute=path.resolve(path.dirname(file),entry)
 if(text.has(absolute))return false
 if(!expected.has(absolute))return true
 if(found.has(absolute))return false
 found.add(absolute)
 return true
})
assert.deepEqual(found,expected,'Monograph runtime files missing from the Next trace')
const removed=trace.files.length-files.length
if(removed){
 if(process.argv.includes('--verify'))throw Error('Unexpected duplicate paths or text index entries in the monograph trace')
 fs.writeFileSync(file,JSON.stringify({...trace,files}))
}
console.log('Monograph trace:',chapters.length,'HTML fragments and manifest.',removed,'duplicate or index entries omitted.')

