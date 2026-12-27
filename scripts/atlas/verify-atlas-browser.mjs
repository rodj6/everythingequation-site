/**
 * The Atlas in a real browser, checked against the acceptance list.
 *   BASE=http://localhost:3100 PLAYWRIGHT_ROOT=… CHROME_BIN=… node scripts/atlas/verify-atlas-browser.mjs [group …]
 * It uses the still picture, so what is checked is behaviour, not the graphics card.
 */
import { createRequire } from "node:module";
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_ROOT ?? "playwright-core");
const BASE = process.env.BASE ?? "http://localhost:3100";
const only = process.argv.slice(2);
const browser = await chromium.launch({ executablePath: process.env.CHROME_BIN });
let passed = 0; const failures = [];
const is = (name, got, want) => {
  const ok = typeof want === "function" ? want(got) : want instanceof RegExp ? want.test(got) : JSON.stringify(got) === JSON.stringify(want);
  if (ok) passed++; else { failures.push(name); console.log(`  ✗ ${name}\n      got ${JSON.stringify(got)?.slice(0, 300)}${typeof want === "function" ? "" : `\n      want ${want instanceof RegExp ? want : JSON.stringify(want)}`}`); }
};

async function open(url, { width = 1440, height = 900, ...options } = {}) {
  const context = await browser.newContext({ viewport: { width, height }, ...options });
  const page = await context.newPage();
  page.setDefaultTimeout(20000);
  page.errors = [];
  page.on("pageerror", (error) => page.errors.push(error.message));
  await page.goto(`${BASE}/${url}${url.includes("?") ? "&" : "?"}${url.includes("view=2d") ? "" : "view=2d"}`, { waitUntil: "load", timeout: 90000 });
  if (options.javaScriptEnabled !== false) await page.waitForSelector('.atlas-frame[data-ready="true"]');
  const panel = page.locator("#atlas-panel"), lab = page.locator(".atlas-lab-panel");
  return Object.assign(page, {
    panel, lab,
    query: () => Object.fromEntries(new URL(page.url()).searchParams),
    press: (name, scope = page) => scope.getByRole("button", { name, exact: typeof name === "string" }).locator("visible=true").first().click(),
    pick: (name, scope = page) => scope.locator("label", { has: page.getByRole("radio") }).filter({ hasText: name }).locator("visible=true").first().click(),
    result: () => page.locator(".atlas-lab-panel .lab-result-main").first().innerText(),
    labTitle: () => page.locator(".atlas-lab-panel h2").innerText(),
    title: () => page.locator("#atlas-panel > div:not(.atlas-lab-panel) h2").first().innerText(),
    settle: () => page.waitForTimeout(250),
    gone: () => page.locator(".atlas-lab-panel h2").waitFor({ state: "detached" }),
  });
}

const groups = {
  async turn() {
    const page = await open("atlas?lab=turn&v=1&stop=13&head=off&link=held&ask=length");
    await page.lab.locator("h2").waitFor();
    is("13 alone: two runs", await page.result(), "13 or 29");
    const clarity = page.lab.getByRole("slider").first();
    for (const key of ["Home", "End"]) { await clarity.press(key); is(`iris ${key} leaves the runs alone`, await page.result(), "13 or 29"); }
    await page.pick("Was the number odd?"); is("oddness settled at 13", await page.result(), "Yes. Both are odd.");
    await page.pick("How many clicks?");
    await page.press("Try the eight-stop wheel"); await page.settle();
    is("wheel reads 5", page.query().value, "5"); is("wheel leaves two", await page.result(), "13 or 29");
    await page.press("Read the turn flag"); await page.settle(); is("prepared run is 29", await page.result(), "29");
    await page.press("Try the other flag"); await page.settle(); is("flag down gives 13", await page.result(), "13");
    await page.press("Try the other flag");
    await page.getByRole("switch").filter({ hasText: "Same run" }).click(); await page.settle();
    is("released: two first lengths", await page.result(), "13 or 29");
    is("released: four pairs", await page.lab.locator(".lab-count").first().innerText(), /4 ordered pairs/);
    await page.lab.getByRole("tab", { name: "The clamp" }).click();
    is("four pairs listed", await page.lab.locator(".lab-pairs button").allInnerTexts(), ["13, then 28", "13, then 29", "29, then 28", "29, then 29"]);
    is("shares, one run", await page.lab.locator(".lab-shares table").nth(0).locator("td").allInnerTexts(), (list) => list.length === 4 && list.every((text) => text.trim() === "1 of 4"));
    is("shares, fresh draw", await page.lab.locator(".lab-shares table").nth(1).locator("td").allInnerTexts(), (list) => list.length === 4 && list.every((text) => text.trim() === "4 of 16"));
    await page.pick("Read the stop twice"); await page.lab.getByRole("checkbox").check();
    is("repeat test", await page.lab.locator(".lab-body").innerText(), (text) => text.includes("0 of 4 differ") && text.includes("8 of 16"));
    await page.pick("Hold this run", page.lab); await page.settle(); is("held again: one", await page.result(), "29");
    is("no page errors", page.errors, []);
    await page.context().close();
  },
  async turn2() {
    const page = await open("atlas?lab=turn&v=1&stop=12&head=flag&value=1&link=held&ask=length");
    await page.lab.locator("h2").waitFor();
    is("12 with flag up", await page.result(), "28");
    await page.press("Try the other flag"); await page.settle(); is("12 with flag down", await page.result(), "12");
    await page.pick("Was the number odd?"); is("12 is even", await page.result(), /^No\. 12 is even/);
    await page.press("Reset example"); await page.settle(); is("reset", page.query(), (q) => q.stop === "13" && q.head === "off" && !("value" in q));
    await page.lab.getByRole("tab", { name: "Try it forwards" }).click();
    await page.press("Step one click"); is("steps", await page.result(), /^Click 1\b/);
    await page.press("Run the dial"); await page.press("Keep just the stop"); await page.settle();
    is("29 was run and kept 13", await page.lab.locator(".lab-result").innerText(), /You saw the run. The plate kept only 13/);
    is("address keeps no run", page.query(), (q) => !JSON.stringify(q).includes("29"));
    await page.press("See all the runs that fit"); is("both fit again", await page.result(), "13 or 29");
    await page.lab.getByRole("tab", { name: "Closer look" }).click();
    is("four cards", await page.lab.locator(".lab-table tbody tr").allInnerTexts(), (rows) => JSON.stringify(rows.map((row) => row.split(/\s+/))) === JSON.stringify([["12", "12", "No", "4", "No"], ["13", "13", "Yes", "5", "No"], ["28", "12", "No", "4", "Yes"], ["29", "13", "Yes", "5", "Yes"]]));
    is("no page errors", page.errors, []);
    await page.context().close();
    const clash = await open("atlas?lab=turn&v=1&stop=13&head=wheel&value=4&link=held&ask=length");
    await clash.lab.locator("h2").waitFor(); is("impossible pair", await clash.result(), "No match"); is("explains itself", await clash.lab.locator(".lab-result").innerText(), /No single run gives both readings/);
    await clash.context().close();
    const bad = await open("atlas?lab=turn&v=9&stop=99");
    await bad.lab.locator("h2").waitFor(); is("unknown link gives a labelled start", await bad.lab.innerText(), /missing a valid setting/); is("and the starting answer", await bad.result(), "13 or 29");
    await bad.context().close();
  },
  async exhibits() {
    const page = await open("atlas?lab=routes&v=1");
    await page.lab.locator("h2").waitFor();
    const flip = (part) => page.locator(".atlas-bay").getByRole("switch", { name: part }).click();
    is("routes: full", await page.result(), "Full"); await flip(/structure the field needs/); is("routes: effective", await page.result(), "Effective");
    await flip(/controlled response/); is("routes: residue", await page.result(), "Residue"); await flip(/missing piece/); is("routes: null", await page.result(), "Null");
    await page.press("Return to the full example"); await page.press("Follow it into the glass cell"); await page.settle();
    is("into the cell", await page.labTitle(), "What turns? What fades?");
    is("cell address", page.query().lab, "cell");
    is("routes keys left the address", page.query(), (q) => !("case" in q));
    await page.lab.getByRole("tab", { name: "Put them back together" }).click(); await page.settle();
    const rows = () => page.lab.locator(".lab-table tbody tr").allInnerTexts().then((list) => list.map((row) => row.replace(/\s+/g, " ").trim()));
    const first = await rows();
    await page.press("Exchange directions", page.lab).catch(() => page.press("Line up the modes", page.lab)); await page.settle();
    const second = await rows();
    is("pairing: e⁻¹, e⁻² shown", [first, second], (pair) => pair.every((list) => list[0].includes("0.368") && list[1].includes("0.135")));
    is("pairing: one whole, one crossed", [first, second], (pair) => { const yes = pair.map((list) => list.filter((row) => /Yes/.test(row)).length).sort(); return yes[0] === 0 && yes[1] === 2; });
    is("no page errors", page.errors, []);
    await page.context().close();
    const law = await open("atlas?lab=law&v=1");
    await law.lab.locator("h2").waitFor();
    await law.press("Until nothing new"); await law.settle(); is("closure of 0 under +4", await law.result(), "4 stops");
    await law.pick("0 and 3", law.lab); await law.press("Until nothing new"); await law.settle(); is("closure of 0 and 3", await law.result(), "8 stops");
    await law.press(/Work the equation|Everything Equation/, law.lab); await law.settle(); is("to the equation", await law.labTitle(), "The Everything Equation");
    for (let i = 0; i < 4; i++) await law.locator(".atlas-bay .is-main").click(); is("equation steps", law.query().step, "4");
    is("no page errors", law.errors, []);
    await law.context().close();
    const source = await open("atlas?lab=source&v=1");
    await source.lab.locator("h2").waitFor(); const at = source.query().level;
    for (const name of ["The ground", "The unsplit", "Ω"]) { await source.locator(".atlas-bay label").filter({ hasText: name }).click(); await source.settle(); is(`source: ${name}`, await source.lab.locator(".lab-body").innerText(), (text) => text.length > 60); }
    is("source levels are distinct", [at, source.query().level], (pair) => pair[1] === "omega"); is("no page errors", source.errors, []);
    await source.context().close();
  },
  async journeys() {
    const page = await open("atlas");
    const parent = page.url();
    await page.locator('.atlas-panel [data-open-lab="turn"]').first().click(); await page.lab.locator("h2").waitFor(); await page.settle();
    is("focus moves to the exhibit", await page.evaluate(() => document.activeElement?.textContent), "One mark. How many journeys?");
    await page.press("Read the turn flag"); await page.settle();
    const inside = page.url();
    await page.keyboard.press("Escape"); await page.gone(); await page.settle();
    is("Escape returns to the parent address", page.url().replace(/&?view=2d/, ""), parent.replace(/&?view=2d/, ""));
    is("focus returns to the opener", await page.evaluate(() => document.activeElement?.getAttribute("data-open-lab")), "turn");
    await page.goForward(); await page.lab.locator("h2").waitFor(); is("Forward restores the example", page.url(), inside); is("with its result", await page.result(), "29");
    await page.goBack(); await page.gone(); is("Back leaves it", page.query().lab, undefined);
    await page.goForward(); await page.reload({ waitUntil: "domcontentloaded", timeout: 60000 }); await page.lab.locator("h2").waitFor(); is("refresh keeps the example", await page.result(), "29");
    // A direct link closes to the page it names.
    const direct = await open("atlas?mode=trace&lab=turn&v=1&stop=13&head=flag&value=1&link=held&ask=length");
    await direct.lab.locator("h2").waitFor(); is("direct link", await direct.result(), "29");
    await direct.lab.locator(".atlas-back").first().click(); await direct.gone(); await direct.settle();
    is("closes to the trace chooser", direct.query(), (q) => q.mode === "trace" && !("lab" in q) && !("stop" in q));
    is("two trace choices", await direct.panel.innerText(), (text) => text.includes("Test a mark") && text.includes("Follow dependencies"));
    await direct.context().close(); is("no page errors", page.errors, []); await page.context().close();
    const probe = await open("atlas?stage=field&probe=1&aperture=0.9&lab=cell&v=1");
    await probe.lab.locator("h2").waitFor(); await probe.lab.locator(".atlas-back").first().click(); await probe.gone(); await probe.settle();
    is("other settings survive an exhibit", probe.query(), (q) => q.stage === "field" && q.probe === "1" && Number(q.aperture) === 0.9 && !("lab" in q));
    await probe.context().close();
  },
  async tours() {
    const page = await open("atlas?mode=guided&tour=essentials");
    await page.press("Next stop"); await page.press("Next stop"); await page.settle();
    const stop = page.query().focus, name = await page.title();
    is("at stop 3", await page.locator(".atlas-stepper-count").innerText(), /Stop 3 of/i);
    const find = async (words, choose) => { await page.keyboard.press("/"); await page.locator(".atlas-search-box input").fill(words); await page.locator(".atlas-search-results [role=option]").filter({ hasText: choose }).first().click(); await page.settle(); };
    await find("13", "One mark"); await page.lab.locator("h2").waitFor();
    is("the way back names the stop", await page.lab.locator(".atlas-back").first().innerText(), /Resume stop 3/);
    await page.lab.locator(".atlas-back").first().click(); await page.gone(); await page.settle(); is("resumed the stop", [page.query().focus, page.query().mode, await page.title()], [stop, "guided", name]);
    await find("CSCF operator", /./); const detour = page.query();
    if (detour.mode !== "guided") {
      await page.panel.getByRole("tab", { name: /Equations/i }).first().click(); await page.settle(); is("equations tab", page.query().tab, "equations");
      await page.locator(".atlas-resume").click(); await page.settle(); is("resume after a detour", [page.query().focus, page.query().mode], [stop, "guided"]);
    } else is("search result outside the tour", detour, () => false);
    await find("clamp", "One mark"); is("search finds the clamp", page.query().lab, "turn"); await page.keyboard.press("Escape"); await page.gone();
    for (const [words, title] of [["cscf", "What turns"], ["origins", "Everything Equation"], ["sharp", "One mark"], ["same run", "One mark"], ["second probe", "One mark"], ["phase", "What turns"], ["29", "One mark"]]) {
      await page.keyboard.press("/"); await page.locator(".atlas-search-box input").fill(words); is(`search “${words}”`, await page.locator(".atlas-search-results [role=option]").first().innerText(), new RegExp(title)); await page.keyboard.press("Escape"); await page.settle();
    }
    is("no page errors", page.errors, []); await page.context().close();
    const trace = await open("atlas?mode=trace&trace=gravity"); await trace.settle();
    const chain = await trace.locator(".atlas-chain li").count(), seen = [trace.query().focus];
    for (let i = 1; i < chain; i++) { await trace.keyboard.press("ArrowLeft"); await trace.settle(); seen.push(trace.query().focus); }
    const back = [trace.query().focus]; for (let i = 1; i < chain; i++) { await trace.keyboard.press("ArrowRight"); await trace.settle(); back.push(trace.query().focus); }
    is("gravity both ways", [chain > 2, new Set(seen).size, back], [true, chain, [...seen].reverse()]);
    is("no page errors", trace.errors, []); await trace.context().close();
  },
};
const wanted = Object.entries(groups).filter(([name]) => !only.length || only.includes(name));
for (const [name, run] of wanted) { console.log(name); try { await run(); } catch (error) { failures.push(name); console.log(`  ✗ ${name} stopped: ${error.message.split("\n").slice(0, 4).join(" | ")}\n   ${error.stack.split("\n").find((line) => line.includes("verify-atlas"))}`); } }
await browser.close();
console.log(`${passed} checks passed, ${failures.length} failed`);
process.exitCode = failures.length ? 1 : 0;
