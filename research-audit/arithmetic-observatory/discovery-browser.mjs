// Run with Node 24, PLAYWRIGHT_ROOT, CHROME_BIN and optional TEST_ORIGIN.
import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { writeFileSync } from 'node:fs'
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_ROOT || 'playwright')
const origin = process.env.TEST_ORIGIN || 'http://127.0.0.1:3218'
assert.match(origin, /^http:\/\/(127\.0\.0\.1|localhost):\d+$/)
const root = '/arithmetic/observatory'
const papers = {
  'sequence-fields': ['scale'], 'measured-subspaces': ['flags'], 'fixed-prime': ['residues'],
  'integral-images': ['image'], 'common-arithmetic-integers': ['divisors','marks','signs'],
  'common-integral-images': ['motion','rotation','tensors'],
  'two-geometries': ['signs'],
}
const browser = await chromium.launch({ executablePath: process.env.CHROME_BIN || undefined })
const report = {origin, browser: browser.version(), atlas: {}, widths: [], errors: []}
try {
  const page = await browser.newPage({ viewport: {width: 1440, height: 960}, reducedMotion: 'reduce' })
  // The platform supplies this file only on a hosted deployment.
  await page.route(origin+'/_vercel/insights/script.js', r=>r.fulfill({status:204}))
  report.localOnly='Hosted Vercel Insights excluded'
  page.setDefaultTimeout(45000)
  page.on('pageerror', error => report.errors.push(error.message))
  page.on('response', r => { if (r.url().startsWith(origin + '/') && r.status() >= 400) report.errors.push(r.status() + ' ' + r.url()) })
  const at = selector => page.locator(selector)
  async function open(path) {
    assert.equal((await page.goto(origin + path)).status(), 200, path)
    await page.evaluate(() => document.fonts.ready)
  }
  async function instruments(container, expected) {
    const links = at(container + ' a[href^="' + root + '/"]')
    await links.first().waitFor()
    const actual = await links.evaluateAll(ls => ls.map(a => a.pathname.split('/').at(-1)).sort())
    assert.deepEqual(actual, [...expected].sort(), container)
    return actual
  }

  await open('/discovery#index')
  await page.waitForLoadState('networkidle')
  await at('#index input[type=search]').fill('Observatory')
  report.search = await instruments('#index nav', new Set(Object.values(papers).flat()))
  const paper = 'common-arithmetic-integers'
  await open('/discovery?paper=' + paper + '#index')
  report.record = paper + ':proposition:19.3'
  await page.getByPlaceholder('Title or identifier').fill(report.record)
  await at('.dc-row > button').click()
  report.recordLinks = await instruments('.dc-passage', ['image','signs'])
  await at('.dc-passage a[href="/research/common-arithmetic-integers/section-19#proposition-19.3"]').filter({hasText:'Read in context'}).waitFor()
  await open('/discovery?paper=two-geometries#index')
  await page.getByPlaceholder('Title or identifier').fill('two-geometries:proposition:9.2')
  await at('.dc-row > button').click()
  report.signsResearch = await instruments('.dc-passage', ['signs'])
  await at('.dc-passage a[href="/research/two-geometries/section-9#proposition-9.2"]').filter({hasText:'Read in context'}).waitFor()

  await open('/atlas')
  await page.waitForLoadState('networkidle')
  for (const [id, slugs] of Object.entries(papers)) {
    await at('.atlas-tool.is-search').click()
    const field = at('.atlas-search input')
    await field.fill('Observatory')
    const list = await field.getAttribute('aria-controls')
    await at('.atlas-search [role=option][id="' + list + '-' + id + '"]').click()
    await at('#atlas-panel .atlas-reading a[href="' + root + '/' + slugs[0] + '"]').waitFor()
    report.atlas[id] = await instruments('#atlas-panel .atlas-reading', slugs)
  }

  await open('/arithmetic')
  report.labs = await at('.ar-lab').count()
  assert.equal(report.labs, 8)
  report.programme = await instruments('.ar', ['rotation','tensors','scale','flags','residues','flags','signs','image','residues','motion','marks','residues','signs'])
  for (const width of [320,390,768,1280,1407,1408,1440,1920]) {
    await page.setViewportSize({width, height: 900})
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'Overflow at ' + width)
    if (width < 1408) {
      await at('.site-menu-toggle').click()
      await at('#mobile-menu a[href="' + root + '"]').scrollIntoViewIfNeeded()
      await page.keyboard.press('Escape')
      await at('#mobile-menu').waitFor({state: 'hidden'})
    } else {
      const entry = at('.site-nav a[href="' + root + '"]')
      const group = at('.site-nav-group').filter({has: at('a[href="' + root + '"]')})
      const button = group.locator('button[popovertarget]')
      await button.press('Enter')
      await entry.waitFor()
      const links = await group.locator('a').count()
      for (let i = 0; i < links && !await entry.evaluate(a => a === document.activeElement); i++) {
        await page.keyboard.press('Tab')
      }
      assert(await entry.evaluate(a => a === document.activeElement), 'Keyboard access at ' + width)
      await page.keyboard.press('Escape')
      await entry.waitFor({state: 'hidden'})
      assert(await button.evaluate(b => b === document.activeElement), 'Return focus at ' + width)
      assert(await page.evaluate(() => document.querySelector('.site-nav').getBoundingClientRect().right <= innerWidth))
    }
    report.widths.push(width)
  }
  await page.getByRole('button', {name:'Next integer', exact:true}).click()
  await at('.ar-next-layer').click()
  await at('.ao-workspace').waitFor()
  report.dial = await Promise.all(['#A','#B','#scrub'].map(s => at(s).inputValue()))
  assert.deepEqual(report.dial, ['14','30','4'])
  assert.deepEqual(await at('.site-nav [aria-current=page]').allTextContents(), ['Observatory'])
  assert.deepEqual(report.errors, [])
  report.passed = true
} finally {
  await browser.close()
  writeFileSync(new URL('discovery-browser.json', import.meta.url), JSON.stringify(report, null, 2) + '\n')
  console.log(report)
}
