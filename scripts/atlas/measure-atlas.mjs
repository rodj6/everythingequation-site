/** Download size, paint, layout shift, long tasks, frame pace and click response of the Atlas. node measure-atlas.mjs <base> [WxH] [phone] */
import { createRequire } from "node:module";
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_ROOT ?? "playwright-core");
const [base = "http://localhost:3100", size = "1440x900", phone] = process.argv.slice(2);
const [width, height] = size.split("x").map(Number);
const browser = await chromium.launch({ executablePath: process.env.CHROME_BIN, args: ["--use-angle=d3d11", "--enable-gpu", "--ignore-gpu-blocklist"] });
const context = await browser.newContext({ viewport: { width, height }, ...(phone ? { isMobile: true, hasTouch: true, deviceScaleFactor: 2 } : {}) });
const page = await context.newPage(), cdp = await context.newCDPSession(page);
await cdp.send("Network.enable");
if (phone) { await cdp.send("Network.emulateNetworkConditions", { offline: false, latency: 85, downloadThroughput: 1.25e6, uploadThroughput: 4e5 }); }
const kinds = {}, names = new Map(); let total = 0, marked = 0;
cdp.on("Network.responseReceived", (e) => names.set(e.requestId, [e.type, e.response.url, e.response.status]));
cdp.on("Network.loadingFinished", (e) => { const [type, url, status] = names.get(e.requestId) ?? ["?", "", 0]; total += e.encodedDataLength; kinds[type] = (kinds[type] ?? 0) + e.encodedDataLength; if (/atlas-(photos|stills)/.test(url)) (kinds.pictures ??= []).push(`${url.split("/").pop()} ${Math.round(e.encodedDataLength / 1024)}K`); if (status >= 400) console.log("missing", url); });
await page.addInitScript(() => { window.__m = { lcp: 0, cls: 0, long: [] }; new PerformanceObserver((l) => l.getEntries().forEach((e) => { __m.lcp = e.startTime; __m.what = e.element?.tagName + " " + (e.url || e.element?.className || ""); })).observe({ type: "largest-contentful-paint", buffered: true }); new PerformanceObserver((l) => l.getEntries().forEach((e) => { if (!e.hadRecentInput) __m.cls += e.value; })).observe({ type: "layout-shift", buffered: true }); new PerformanceObserver((l) => l.getEntries().forEach((e) => __m.long.push([Math.round(e.startTime), Math.round(e.duration)]))).observe({ type: "longtask", buffered: true }); });
const start = Date.now();
await page.goto(`${base}/atlas`, { waitUntil: "load" });
const load = Date.now() - start; const atLoad = total;
await page.waitForSelector('.atlas-surface[data-live="true"]', { timeout: 40000 }).catch(() => console.log("not live in 40 s"));
const live = Date.now() - start;
await page.waitForTimeout(6000);
const pace = () => page.evaluate(() => new Promise((done) => { const t = []; let last = performance.now(); requestAnimationFrame(function f(now) { t.push(now - last); last = now; if (t.length < 90) requestAnimationFrame(f); else { t.sort((a, b) => a - b); done(`median ${t[45].toFixed(1)} ms, slowest tenth ${t[81].toFixed(1)} ms`); } }); }));
const m = await page.evaluate(() => __m), restPace = await pace();
console.log(JSON.stringify({ base, size, load, live, lcp: Math.round(m.lcp), lcpWhat: m.what, cls: +m.cls.toFixed(3), kbAtLoad: Math.round(atLoad / 1024), kbTotal: Math.round(total / 1024), kinds: Object.fromEntries(Object.entries(kinds).map(([k, v]) => [k, Array.isArray(v) ? v : Math.round(v / 1024)])), longTasks: m.long.filter(([, d]) => d > 100), restPace }));
if (await page.locator('[data-open-lab="turn"]').count()) {
  const respond = async (what, press, seen) => { const t = await page.evaluate(() => performance.now()); await press(); await page.waitForSelector(seen, { timeout: 15000 }); const at = await page.evaluate(() => performance.now()); return `${what} ${Math.round(at - t)} ms`; };
  const out = [];
  out.push(await respond("open exhibit", () => page.locator('.atlas-panel [data-open-lab="turn"]').first().dispatchEvent("click"), ".atlas-lab-panel .lab-result-main"));
  out.push("during the move: " + await pace());
  await page.waitForTimeout(2500);
  const tap = (text) => () => page.locator(".atlas-lab-panel button", { hasText: text }).first().dispatchEvent("click");
  out.push(await respond("wheel", tap("Try the eight-stop wheel"), ".bay-turn[data-second=in]"));
  out.push(await respond("flag", tap("Read the turn flag"), '.lab-result[data-settled="true"]'));
  out.push("settled: " + await pace());
  console.log(out.join("\n"));
}
await browser.close();
