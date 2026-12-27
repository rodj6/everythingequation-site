/**
 * The Atlas under difficult conditions.
 *   BASE=… PLAYWRIGHT_ROOT=… CHROME_BIN=… node scripts/atlas/verify-atlas-conditions.mjs [views loss nogl blocked slow keyboard contrast zoom]
 */
import { createRequire } from "node:module";
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_ROOT ?? "playwright-core");
const BASE = process.env.BASE ?? "http://localhost:3100", only = process.argv.slice(2);
let passed = 0; const failures = [], browsers = [];
const is = (name, got, want) => { const ok = typeof want === "function" ? want(got) : want instanceof RegExp ? want.test(got) : JSON.stringify(got) === JSON.stringify(want); if (ok) passed++; else { failures.push(name); console.log(`  ✗ ${name}\n      got ${JSON.stringify(got)?.slice(0, 900)}`); } };
const launch = async (args = []) => { const browser = await chromium.launch({ executablePath: process.env.CHROME_BIN, args }); browsers.push(browser); return browser; };
const gpu = ["--use-angle=d3d11", "--enable-gpu", "--ignore-gpu-blocklist"];
const start = async (args, options = {}, before) => { const context = await (await launch(args)).newContext({ viewport: { width: 1440, height: 900 }, ...options }); const page = await context.newPage(); page.setDefaultTimeout(20000); page.errors = []; page.on("pageerror", (error) => page.errors.push(error.message)); await before?.(page, context); return page; };
const go = async (page, url) => { await page.goto(`${BASE}/${url}`, { waitUntil: "load", timeout: 60000 }); await page.waitForSelector('.atlas-frame[data-ready="true"]'); };
const main = (page) => page.locator(".atlas-lab-panel .lab-result-main").first().innerText();
const press = (page, name) => page.locator(".atlas-lab-panel").getByRole("button", { name }).locator("visible=true").first().click();
const TURN = "atlas?lab=turn&v=1&stop=13&head=wheel&value=5&link=held&ask=length";

/** Text and its background, worked out from the page's own colours. Text over a picture is left out and counted. */
const contrast = () => {
  const parse = (c) => { const m = c.match(/[\d.]+/g).map(Number); return [m[0], m[1], m[2], m[3] ?? 1]; };
  const lum = ([r, g, b]) => [r, g, b].map((v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }).reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i], 0);
  const mix = (a, b) => [0, 1, 2].map((i) => a[i] * a[3] + b[i] * (1 - a[3]));
  const low = []; let seen = 0, over = 0;
  for (const el of document.querySelectorAll("#atlas-panel *, .atlas-frame button, .atlas-frame label, .atlas-frame span")) {
    if (![...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) continue;
    const box = el.getBoundingClientRect(), style = getComputedStyle(el);
    if (box.width < 2 || box.height < 2 || style.visibility === "hidden" || !el.checkVisibility({ opacityProperty: true }) || el.closest(":disabled, [aria-hidden=true], svg")) continue;
    let ground = null, picture = false, layers = [];
    for (let at = el; at; at = at.parentElement) { const s = getComputedStyle(at), chip = parse(getComputedStyle(at, "::before").backgroundColor); if (chip[3] === 1 && at.matches("button, label")) { ground = chip; layers.push(chip); break; } if (s.backgroundImage !== "none") picture = true; const c = parse(s.backgroundColor); if (c[3] > 0) layers.push(c); if (c[3] === 1) { ground = c; break; } }
    if (!ground) { over++; continue; }
    let base = layers.pop(); while (layers.length) base = [...mix(layers.pop(), base), 1];
    const ink = mix(parse(style.color), base), a = lum(ink) + 0.05, b = lum(base) + 0.05, ratio = Math.max(a, b) / Math.min(a, b);
    const size = parseFloat(style.fontSize), need = size >= 24 || (size >= 18.66 && +style.fontWeight >= 700) ? 3 : 4.5; seen++;
    if (ratio < need) low.push(`${ratio.toFixed(2)} "${el.textContent.trim().slice(0, 40)}" .${String(el.className).slice(0, 40)}${picture ? " (gradient)" : ""}`);
  }
  return { seen, over, low: [...new Set(low)] };
};

const groups = {
  async views() {
    const page = await start(); await go(page, "atlas?lens=boundary&view=2d");
    const panel = page.locator("#atlas-panel");
    await page.locator("#atlas-boundary-arc").press("End");
    const says = async (name) => { await page.getByRole("group", { name: "Which readings are taken" }).locator("visible=true").getByRole("button", { name, exact: true }).click(); await page.waitForTimeout(200); return panel.innerText(); };
    is("whole rim, first order: two kinds missed", await says("One frame, first order"), /Two kinds of feature pass through/);
    is("whole rim, more frames recovers cross only", await says("More frames"), (t) => /components the rest-frame family cannot see/.test(t) && !/Carried to second order, each one registers/.test(t));
    is("whole rim, second order detects the mode only", await says("Second order"), (t) => /detects the mode; it does not map it/.test(t) && !/components the rest-frame family cannot see/.test(t));
    await go(page, "atlas?lens=history&view=2d");
    const slider = page.locator("#atlas-history-occasion"); await slider.press("Home");
    for (let i = 0; i < 12 && !/^115 ms/.test(await page.locator('label[for="atlas-history-occasion"] .atlas-aperture-words').innerText()); i++) await slider.press("ArrowRight");
    is("115 ms, retained", await panel.innerText(), /retained C and the live E enter one stream and are taken up as a rising step/);
    await page.getByRole("switch", { name: /Retention/ }).locator("visible=true").first().click(); await page.waitForTimeout(200);
    is("115 ms, not retained", await panel.innerText(), (t) => !/taken up as a rising step/.test(t) && /E/.test(t)); is("no errors", page.errors, []);
  },
  async loss() {
    const page = await start(gpu); await go(page, TURN);
    await page.waitForSelector('.atlas-surface[data-live="true"]', { timeout: 45000 }).catch(() => {});
    is("3D running first", await page.locator(".atlas-surface").getAttribute("data-live"), "true"); is("before", await main(page), "13 or 29");
    await page.evaluate(() => { for (const c of document.querySelectorAll("canvas")) { const gl = c.getContext("webgl2"); gl?.getExtension("WEBGL_lose_context")?.loseContext(); } });
    await page.waitForSelector('.atlas-surface[data-live="false"]'); is("still shown", await page.locator(".atlas-still img").count(), (n) => n > 0);
    is("experiment kept", [await main(page), new URL(page.url()).searchParams.get("value")], ["13 or 29", "5"]);
    await press(page, "Read the turn flag"); await page.waitForTimeout(300); is("still answers", await main(page), "29"); is("no errors", page.errors, []);
  },
  async nogl() {
    const page = await start(["--disable-gpu", "--disable-3d-apis"]); await go(page, TURN); await page.waitForTimeout(2500);
    is("falls to the still", await page.locator(".atlas-surface").getAttribute("data-live"), "false"); await press(page, "Read the turn flag"); await page.waitForTimeout(300); is("works without WebGL", await main(page), "29"); is("no errors", page.errors, []);
  },
  async blocked() {
    const page = await start(gpu, {}, (p) => p.route(/atlas-photos|atlas-stills|\.woff2/, (route) => route.abort())); await go(page, TURN); await press(page, "Read the turn flag"); await page.waitForTimeout(300);
    is("works with pictures and fonts blocked", await main(page), "29"); is("no errors", page.errors, []);
  },
  async slow() {
    const page = await start([], { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }, async (p, c) => { const cdp = await c.newCDPSession(p); await cdp.send("Network.enable"); await cdp.send("Network.emulateNetworkConditions", { offline: false, latency: 300, downloadThroughput: 200000, uploadThroughput: 60000 }); });
    const t = Date.now(); await page.goto(`${BASE}/${TURN}&view=2d`, { waitUntil: "commit", timeout: 60000 }); await page.locator("h1, h2").first().waitFor({ timeout: 40000 }); const text = Date.now() - t;
    await page.waitForSelector('.atlas-frame[data-ready="true"]', { timeout: 50000 }); console.log(`  slow phone network: words at ${text} ms, working at ${Date.now() - t} ms`);
    await page.locator(".atlas-lab-panel").getByRole("button", { name: "Read the turn flag" }).locator("visible=true").first().tap(); await page.waitForTimeout(400); is("works on a slow phone", await main(page), "29");
  },
  async keyboard() {
    const page = await start(); await go(page, "atlas?view=2d");
    const at = () => page.evaluate(() => { const e = document.activeElement, s = getComputedStyle(e), b = e.getBoundingClientRect(); const ring = (x) => { const c = getComputedStyle(x); return (c.outlineStyle !== "none" && parseFloat(c.outlineWidth) > 0) || c.boxShadow !== "none"; }; return { text: (e.getAttribute("aria-label") || e.innerText || e.id || e.tagName).trim().slice(0, 40), ring: ring(e) || (e.closest("label") && ring(e.closest("label"))) || (e.nextElementSibling && ring(e.nextElementSibling)) || s.outlineStyle === "auto", seen: b.width > 0 }; });
    const walk = async (want, limit = 90) => { const bare = []; for (let i = 0; i < limit; i++) { await page.keyboard.press("Tab"); const here = await at(); if (here.seen && !here.ring) bare.push(here.text); if (want.test(here.text)) return { found: true, bare }; } return { found: false, bare }; };
    const first = await walk(/missing turn|Touch mark/i); is("exhibit reached by Tab", first.found, true); is("focus always visible", first.bare, []);
    await page.keyboard.press("Enter"); await page.locator(".atlas-lab-panel h2").waitFor(); await page.waitForTimeout(400);
    if (!new URL(page.url()).searchParams.get("stop")) throw new Error("no example open");
    const flag = await walk(/turn flag/i); is("flag reached by Tab", flag.found, true); is("focus visible in the exhibit", flag.bare, []); await page.keyboard.press("Enter"); await page.waitForTimeout(400); is("answered by keyboard", await main(page), /^(13|29|12|28)$/);
    await page.keyboard.press("Escape"); await page.locator(".atlas-lab-panel h2").waitFor({ state: "detached" }); is("focus comes back", (await at()).text, (t) => t !== "BODY" && t.length > 0);
  },
  async contrast() {
    const page = await start();
    for (const url of ["atlas?view=2d", TURN + "&view=2d", "atlas?lab=cell&v=1&view=2d", "atlas?lab=routes&v=1&view=2d", "atlas?lab=law&v=1&view=2d", "atlas?lab=source&v=1&view=2d", "atlas?lab=equation&v=1&view=2d", "atlas?mode=guided&tour=essentials&view=2d", "atlas?lens=history&view=2d"]) { await go(page, url); await page.waitForTimeout(700); const r = await page.evaluate(contrast); console.log(`  ${url.slice(6, 40)}: ${r.seen} pieces of text measured, ${r.over} over the picture`); is(`contrast ${url.slice(6, 40)}`, r.low, []); }
  },
  async zoom() {
    const page = await start([], { viewport: { width: 720, height: 450 }, deviceScaleFactor: 2 });
    for (const url of ["atlas?view=2d", TURN + "&view=2d", "atlas?lab=cell&v=1&view=2d", "atlas?lab=law&v=1&view=2d", "atlas?lens=boundary&view=2d"]) { await go(page, url); await page.waitForTimeout(500); is(`200% zoom, no sideways scroll ${url.slice(6, 30)}`, await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), (n) => n <= 0); }
  },
};
for (const name of only.length ? only : Object.keys(groups)) { console.log(name); try { await groups[name](); } catch (error) { failures.push(name); console.log(`  ✗ ${name} stopped: ${String(error.message).slice(0, 400)}`); } }
for (const browser of browsers) await browser.close();
console.log(`${passed} checks passed, ${failures.length} failed`); process.exit(failures.length ? 1 : 0);
