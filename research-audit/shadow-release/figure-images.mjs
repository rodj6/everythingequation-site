/** Render every figure through the production reader with Chromium.
 * Each image is decoded at its actual public URL. Draw a second copy at
 * three pixels per PDF point to compare to the original at a defined scale. */
import fs from 'node:fs'
import assert from 'node:assert/strict'
import crypto from 'node:crypto'
import {createRequire} from 'node:module'
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_ROOT||'playwright')
const origin='http://127.0.0.1:3218'
const work='tmp/shadow-browser/figures'
fs.mkdirSync(work,{recursive:true})
const rows=fs.readFileSync('public/research-data/figures.jsonl','utf8').trim().split(/\r?\n/).map(line=>JSON.parse(line))
const signs=[[2,162,253,450,374],[5,147,334,465,422],[11,176,70,436,167],[19,91,70,521,203]]
const scale=3
const results=[],errors=[]
const sha=q=>crypto.createHash('sha256').update(q).digest('hex')
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_BIN,
 args:['--disable-background-networking','--disable-sync','--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1']})
const save=()=>fs.writeFileSync(work+'/manifest.json',JSON.stringify({build:fs.readFileSync('.next/BUILD_ID','utf8').trim(),scale,results,errors},null,1)+'\n')
try{
 const page=await browser.newPage({viewport:{width:1280,height:960},reducedMotion:'reduce'})
 await page.route('**/*',r=>r.request().url()===origin+'/_vercel/insights/script.js'?
   r.fulfill({status:204,contentType:'application/javascript'}):r.request().url().startsWith(origin+'/')?r.continue():r.abort())
 page.setDefaultTimeout(60000)
 for(const row of rows){
  const {id,paper,url}=row
  try{
   const anchor=url.split('#')[1]
   let record
   if(paper==='two-geometries'){
    const [page,...region]=signs[+anchor.split('-')[1]-1]
    record={src:'/publications/research-editions/'+paper+'/'+anchor+'.svg',page,region}
   }else record=JSON.parse(fs.readFileSync('research-audit/'+paper+'/figures.json'))[anchor]
   assert(record,id)
   const {src,region}=record
   const bytes=fs.readFileSync('public'+src)
   const sourceSHA=sha(bytes)
   if(record.sha256)assert.equal(sourceSHA,record.sha256)
   assert.equal(record.page,row.page)
   assert(url.startsWith('/research/'+paper+'/'))
   const target=origin+url
   if(page.url().split('#')[0]!==target.split('#')[0]){
    const response=await page.goto(target,{waitUntil:'domcontentloaded',timeout:120000})
    assert.equal(response.status(),200)
   }
   const img=page.locator('[id="'+anchor+'"] img[src="'+src+'"]')
   assert.equal(await img.count(),1)
   await img.scrollIntoViewIfNeeded()
   const {alt,actual,visible,body}=await img.evaluate(async(el,{region,scale})=>{
    await el.decode()
    const actual=[el.naturalWidth,el.naturalHeight]
    const bounds=el.getBoundingClientRect()
    const visible=[bounds.width,bounds.height]
    const canvas=document.createElement('canvas')
    canvas.width=Math.round((region[2]-region[0])*scale)
    canvas.height=Math.round((region[3]-region[1])*scale)
    const c=canvas.getContext('2d')
    c.fillStyle='white'
    c.fillRect(0,0,canvas.width,canvas.height)
    c.drawImage(el,0,0,canvas.width,canvas.height)
    const body=canvas.toDataURL('image/png').split(',')[1]
    return {alt:el.alt,actual,visible,body}
   },{region,scale})
   assert(actual.every(n=>n>0)&&visible.every(n=>n>0))
   assert(alt.trim().length>0&&row.text.includes(alt),id+' missing description')
   if(record.alt)assert.equal(record.alt,alt)
   const file=paper+'-'+anchor+'.png'
   const png=Buffer.from(body,'base64')
   fs.writeFileSync(work+'/'+file,png)
   results.push({id,paper,url,page:row.page,file,src,sourceSHA,region,alt,actual,visible,renderSHA:sha(png)})
   if(results.length%10===0)console.log(results.length,id)
  }catch(e){console.log(id,String(e).slice(0,164));errors.push([id,String(e).slice(0,240)])}
  save()
 }
}finally{await browser.close();save()}
assert.equal(errors.length,0)
assert.equal(results.length,72)
console.log(results.length,'figures served, decoded and matched to a record')
