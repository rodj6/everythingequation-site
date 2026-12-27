// Production browser checks for the four research views linked from Signs.
// Set PLAYWRIGHT_ROOT, CHROME_BIN and (optionally) TEST_ORIGIN as in the checklist.
import {strict as assert} from "node:assert"
import {createRequire} from "node:module"
import {writeFileSync,mkdirSync} from "node:fs"
import {fileURLToPath} from "node:url"
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_ROOT||"playwright")
const origin=process.env.TEST_ORIGIN||"http://127.0.0.1:3218"
assert.match(origin,/^http:\/\/(127\.0\.0\.1|localhost):\d+$/)
const route="/arithmetic/two-geometries"
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_BIN||undefined})
const report={origin,route,browser:browser.version(),checks:[],views:[],anchors:[],errors:[]}
const target=file=>fileURLToPath(new URL(file,import.meta.url))
mkdirSync(target("signs-screens"),{recursive:true})
const shots=async (locator,name)=>locator.screenshot({path:target("signs-screens/"+name+".png"),animations:"disabled"})

async function open(options) {
  const page=await browser.newPage({reducedMotion:"reduce",...options})
  page.setDefaultTimeout(45000)
  await page.route("**/*",r=>{
    const url=new URL(r.request().url())
    if(url.origin!==origin) {
      report.errors.push("External request "+url.origin)
      return r.abort()
    }
    return url.pathname.startsWith("/_vercel/") ? r.fulfill({status:204}) : r.continue()
  })
  page.on("pageerror",e=>report.errors.push(e.message))
  page.on("console",e=>{if(e.type()==="error")report.errors.push(e.text().slice(0,800))})
  page.on("response",r=>{if(r.status()>=400)report.errors.push([r.status(),r.url()])})
  return page
}

async function dimensions(page) {
  await page.evaluate(()=>document.fonts.ready)
  const result=await page.evaluate(()=>{
    const issues=[]
    if (document.documentElement.scrollWidth>innerWidth+1) issues.push("document overflow")
    const items=[...document.querySelectorAll(".sg-lab :is(button,select,input,summary)")]
    for(const el of items) {
      const bounds=el.getBoundingClientRect()
      if(bounds.height && (bounds.left<0 || bounds.right>innerWidth+1 || bounds.height<36))
        issues.push(["control",el.outerHTML.slice(0,100)])
    }
    const tables=[...document.querySelectorAll(".sg-scroll")].filter(e=>e.clientWidth>0)
    for (const table of tables) {
      if (table.tabIndex!==0 || table.getAttribute("role")!=="region" || !table.getAttribute("aria-label"))
        issues.push("table access")
    }
    return {width:innerWidth,controls:items.length,tables:tables.length,
      scrollable:tables.filter(e=>e.scrollWidth>e.clientWidth).length,issues}
  })
  report.views.push(result)
  assert.deepEqual(result.issues,[])
}

try {
  const page=await open({viewport:{width:1440,height:960}})
  const response=await page.goto(origin+"/arithmetic/observatory/signs")
  assert.equal(response.status(),200)
  await page.locator("[data-ready=yes] #scene").waitFor()
  await page.locator('#research a[href="'+route+'#two-geometries"]').click()
  await page.waitForURL(origin+route+"#two-geometries")
  await page.waitForLoadState("networkidle")
  const at=selector=>page.locator(selector)
  const read=selector=>at(selector).innerText()
  const button=(id,name)=>at("#"+id).getByRole("button",{name,exact:true})
  const reflection="#one-reflection", geometry="#two-geometries", test="#euclidean-test", hidden="#hidden-prime"
  const readout=id=>read(id+" .sg-reading")
  assert.match(await readout(reflection),/14 of 210/)
  assert.match(await read(reflection+" dl"),/1\/7/)
  await shots(at(reflection),"reflection")
  await button("one-reflection","−29 · reflected").press("Enter")
  assert.match(await readout(reflection),/30 of 210/)
  await button("one-reflection","15").click()
  assert.match(await readout(reflection),/3 of 15/)
  await button("one-reflection","11").click()
  assert.match(await readout(reflection),/5 of 15/)
  await at(reflection+" summary").click()
  assert.equal((await read(reflection+" details p")).split(" · ").length,5)
  report.checks.push("Signs link, 210 and 15 grids, orientation switch and point list")

  assert.match(await readout(geometry),/\(6, 1\)/)
  assert.match(await read(geometry+" .sg-spectrum"),/−7.747255/)
  await shots(at(geometry+" .sg-main"),"signed-axes")
  const overlap=await at(geometry+" > .sg-scroll td").allInnerTexts()
  assert.equal(overlap.length,64)
  await button("two-geometries","Chord d").press("Space")
  assert.match(await readout(geometry),/\(7, 0\)/)
  assert.match(await read(geometry+" .sg-spectrum"),/436\/1155/)
  assert.deepEqual(await at(geometry+" > .sg-scroll td").allInnerTexts(),overlap)
  await at(geometry+" select").last().selectOption("6")
  assert.equal(await read(geometry+' td[data-pick="true"]'),"1/33")
  await button("two-geometries","Distances d").click()
  assert.equal(await read(geometry+' td[data-pick="true"]'),Math.sqrt(2-2/33).toFixed(4))
  await button("two-geometries","Centred Gram").click()
  const gram=await at(geometry+" > .sg-scroll td").allInnerTexts()
  for(let row=0;row<8;row++) assert(Math.abs(gram.slice(row*8,row*8+8)
      .reduce((s,v)=>s+Number(v.replace("−","-")),0))<0.00041)
  await at(geometry+" summary").press("Enter")
  assert.equal(await at(geometry+" details tbody tr").count(),8)
  await shots(at(geometry+" .sg-main"),"chord-axes")
  await button("two-geometries","Logarithmic D").click()
  assert.notDeepEqual(await at(geometry+" > .sg-scroll td").allInnerTexts(),gram)
  await button("two-geometries","Distances D").click()
  assert.equal(await read(geometry+' td[data-pick="true"]'),Math.log(33).toFixed(4))
  await at(geometry+" select").first().selectOption("6")
  assert.equal(await read(geometry+' td[data-pick="true"]'),"0")
  report.checks.push("Both signatures, centred matrices, signed coordinates and independent pair selectors")

  assert.match(await read(test+" dl"),/\(3, 0\)/)
  await button("euclidean-test","330").click()
  assert.match(await read(test+" dl"),/\(2, 1\)/)
  await button("euclidean-test","2310").click()
  assert.match(await read(test+" dl"),/\(6, 1\)/)
  assert.match(await read(test+" .sg-inset"),/negative eigenvalue rules out/)
  await button("euclidean-test","a = 1").click()
  assert.match(await read(test+" .sg-inset"),/Strictly positive definite/)
  await at(test+" input").press("ArrowRight")
  assert.equal(await at(test+" input").getAttribute("aria-valuetext"),"1.01")
  const choices=await at(test+" option").allInnerTexts()
  assert.equal(choices.length,16)
  for(const label of choices) {
    await at(test+" select").selectOption({label})
    assert.doesNotMatch(await read(test),/NaN|Infinity|undefined/)
  }
  assert.match(await read(test+" dl"),/\(3, 3\)/)
  await shots(at(test),"boundary")
  report.checks.push("All sixteen settings, midpoint, powers near zero and one, keyboard range adjustment")


  const recordA=await at(hidden+" td").allInnerTexts()
  await button("hidden-prime","Source B").click()
  assert.deepEqual(await at(hidden+" td").allInnerTexts(),recordA)
  assert.equal(recordA.length,64)
  assert.equal(await at(hidden+" details").getAttribute("open"),null)
  await at(hidden+" summary").press("Space")
  for(const [j,x,y] of [[0,11235,11445],[3,749,763],[7,107,109]]) {
    await at(hidden+" select").selectOption(String(j))
    const values=await read(hidden+" details")
    for(const token of ["1/"+x,"1/"+y,"22,470","22,890"]) assert(values.includes(token))
  }
  await shots(at(hidden),"reveal")
  report.checks.push("Two complete maximum matrices, three pairs of supplementary fractions and recovered moduli")

  const targets=await at(".sg-lab a").evaluateAll(links=>Array.from(new Set(links.map(a=>a.getAttribute("href")))))
  for(const link of targets) {
    const url=new URL(link,origin)
    assert.equal(url.origin,origin)
    const res=await page.request.get(origin+url.pathname+url.search)
    assert.equal(res.status(),200,link)
    if(url.pathname.endsWith(".pdf")) {
      assert.equal((await res.body()).subarray(0,5).toString(),"%PDF-")
    } else if(url.hash) {
      const body=await res.text()
      assert(body.includes('id="'+url.hash.slice(1)+'"'),link)
    }
    report.anchors.push(link)
  }
  for (const width of [1440,1024,820,768,390,320]) {
    await page.setViewportSize({width,height:900})
    await dimensions(page)
  }
  assert(await at(geometry+" > .sg-scroll").evaluate(el=>el.scrollWidth>el.clientWidth))
  await at(geometry+" > .sg-scroll").press("ArrowRight")
  await page.waitForFunction(()=>document.querySelector("#two-geometries > .sg-scroll").scrollLeft>0)
  await page.close()

  const mobile=await open({viewport:{width:390,height:844},isMobile:true,hasTouch:true})
  await mobile.goto(origin+route+"#two-geometries",{waitUntil:"networkidle"})
  await mobile.locator(geometry).getByRole("button",{name:"Chord d"}).tap()
  assert.match(await mobile.locator(geometry+" .sg-reading").innerText(),/\(7, 0\)/)
  await dimensions(mobile)
  await shots(mobile.locator(geometry),"mobile")
  await mobile.close()

  const fallback=await open({javaScriptEnabled:false,viewport:{width:320,height:800}})
  assert.equal((await fallback.goto(origin+route)).status(),200)
  const reading=await fallback.locator(".sg-lab").innerText()
  for(const text of ["five points","14 of 210","(6, 1)","(7, 0)","64 of 64"])assert(reading.includes(text),text)
  await fallback.locator(hidden+" summary").click()
  assert.match(await fallback.locator(hidden+" details").innerText(),/22,470/)
  await dimensions(fallback)
  await fallback.close()
  report.checks.push("Reflow, keyboard table scrolling, reduced motion, touch and static reading")
  assert.deepEqual(report.errors,[])
  report.passed=true
} finally {
  await browser.close()
  writeFileSync(target("signs-browser.json"),JSON.stringify(report,null,2)+"\n")
  console.log(report)
}

