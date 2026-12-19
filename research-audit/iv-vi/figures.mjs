/** View the actual linked vectors together on the reading edition background. */
import {createRequire} from 'node:module'
import {gunzipSync} from 'node:zlib'
import assert from 'node:assert/strict'
import fs from 'node:fs'
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_ROOT||'playwright')
const origin=process.env.TEST_ORIGIN||'http://127.0.0.1:3218'
assert.match(origin,/^http:\/\/127\.0\.0\.1:\d+$/)
const sources=[]
for(const [label,id] of [['IV','integral-images'],['V','common-arithmetic-integers'],['VI','common-integral-images']]){
 const dir='content/research-editions/'+id+'/'
 const chapters=JSON.parse(fs.readFileSync(dir+'chapters.json'))
 for(const c of chapters){
  const raw=fs.readFileSync(dir+c.slug+(c.compiled?'.html.gz':'.html'))
  const html=(c.compiled?gunzipSync(raw):raw).toString('utf8')
  for(const match of html.matchAll(/<img [^>]*src="([^"]+\.svg)" alt="([^"]+)"[^>]*>/g)){
   assert.ok(match[1].startsWith('/publications/research-editions/'+id+'/figures/'))
   sources.push({paper:label,chapter:c.slug,url:match[1]})
  }
 }
}
assert.equal(sources.length,20)
const browser=await chromium.launch({executablePath:process.env.CHROME_BIN})
try{
 const page=await browser.newPage({viewport:{width:1260,height:700}})
 await page.route('**/*',r=>r.request().url().startsWith(origin+'/')?r.continue():r.abort())
 const results=[]
 for(const [name,group] of [['first',sources.slice(0,10)],['second',sources.slice(10)]]){
  await page.setContent('<style>body{background:#090a0c;color:#ffe2ae;font:18px Georgia;display:grid;grid-template-columns:1fr 1fr;gap:12px}div{padding:10px;background:#101419}img{width:100%;height:235px;object-fit:contain}</style>'+group.map(s=>'<div>'+s.paper+' · '+s.chapter+' · '+s.url.split('/').at(-1)+'<img src="'+origin+s.url+'"></div>').join(''))
  const images=await page.evaluate(async()=>Promise.all([...document.images].map(async i=>{await i.decode();return {w:i.naturalWidth,h:i.naturalHeight}})))
  assert.equal(images.length,10)
  images.forEach((i,n)=>{assert.ok(i.w>0&&i.h>0);results.push({...group[n],...i})})
  await page.screenshot({fullPage:true,path:'research-audit/iv-vi/views/figures-'+name+'.png'})
 }
 fs.writeFileSync('research-audit/iv-vi/views/figures.json',JSON.stringify(results,null,2)+'\n')
 console.log(results.length,'linked vectors decoded')
}finally{await browser.close()}

