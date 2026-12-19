import assert from 'node:assert/strict'
import {createRequire} from 'node:module'
import {writeFileSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
const {chromium} = createRequire(import.meta.url)(process.env.PLAYWRIGHT_ROOT||'playwright')
export const origin = process.env.TEST_ORIGIN||'http://127.0.0.1:3227'
assert.match(origin,/^http:\/\/(localhost|127\.0\.0\.1):\d+$/)
const dest = name=>fileURLToPath(new URL(name,import.meta.url))
export const shot = (page,name)=>page.screenshot({path:dest('ui-'+name+'.png')})
export const browser = await chromium.launch({executablePath:process.env.CHROME_BIN||undefined})
export const report = {origin,browser:browser.version(),errors:[],excluded:'Vercel-hosted Insights script'}
export async function create(options={}){
  const page = await browser.newPage({viewport:{width:1440,height:960},deviceScaleFactor:1,reducedMotion:'reduce',...options})
  page.setDefaultTimeout(60000)
  page.on('pageerror',err=>report.errors.push(['page',page.url(),err.message]))
  page.on('console',msg=>{if(msg.type()==='error'||/hydration/i.test(msg.text()))report.errors.push(['console',page.url(),msg.text().slice(0,300)])})
  page.on('response',res=>{if(res.status()>=400)report.errors.push([res.status(),res.url()])})
  await page.route('**/*',route=>{
    const url = new URL(route.request().url())
    if(url.origin!==origin){
      report.errors.push(['non-local request',url.origin])
      return route.abort()
    }
    if(url.pathname==='/_vercel/insights/script.js')return route.fulfill({status:204,contentType:'application/javascript'})
    return route.continue()
  })
  return page
}
export async function visit(page,path){
  const previous = page.url()
  const response = await page.goto(origin+path,{waitUntil:'load'})
  if(response)assert.equal(response.status(),200,path)
  else {
    assert.equal(previous.split('#')[0],(origin+path).split('#')[0])
    assert.notEqual(previous,origin+path)
    assert.equal(page.url(),origin+path)
    ;(report.fragmentJumps??=[]).push({previous,destination:page.url()})
  }
  await page.evaluate(()=>document.fonts.ready)
  return response
}
export async function finish(name,passed){
  await browser.close()
  report.passed = passed && !report.errors.length
  writeFileSync(dest('ui-'+name+'.json'),JSON.stringify(report,null,2)+'\n')
  console.log('Local browser result',name,report.passed)
  assert.deepEqual(report.errors,[])
}
