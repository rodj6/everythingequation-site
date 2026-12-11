#!/usr/bin/env node
/**
 * Riemann Hypothesis Museum: route, link and download checks against a running preview.
 *
 *   npm run dev                         (or: npm run build && npm start)
 *   npm run verify:rh-museum            (default base http://localhost:3000)
 *   npm run verify:rh-museum -- http://localhost:3111 --all
 *
 * It checks, on the preview it is pointed at and nowhere else:
 *   - the exact companion path printed in the manuscript answers with the museum entrance, and the
 *     same path with a trailing slash redirects to it;
 *   - the entrance declares the printed companion URL as its canonical address;
 *   - every room, both proof tours, the coverage index and the Axiom Math pages answer;
 *   - reader chapters answer (a sample by default, every chapter with --all);
 *   - every internal link on those pages answers, and every #fragment exists on its target page;
 *   - the PDF of the written account downloads and its SHA-256 is the one recorded at conversion;
 *   - the search index loads and has one record per statement.
 * A pass here says nothing about the public site: it is a check of this preview.
 */
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const json = (path) => JSON.parse(readFileSync(join(root, path), "utf8"));
const args = process.argv.slice(2);
const base = (args.find((arg) => /^https?:/.test(arg)) ?? "http://localhost:3000").replace(/\/$/, "");
const all = args.includes("--all");
const release = json("src/config/rh-museum.release.json");
const manuscript = json("src/generated/rh-museum/manuscript.json");
const refs = json("src/generated/rh-museum/refs.json");
const axiom = json("src/config/rh-museum.axiom.json");
const exhibitsSource = readFileSync(join(root, "src/lib/rh-museum/exhibits.ts"), "utf8");
const rooms = [...exhibitsSource.matchAll(/slug: "([a-z-]+)", room:/g)].map((match) => match[1]);
const companion = new URL(release.paper.companionUrl);
const museum = companion.pathname;

const results = [];
const note = (ok, name, detail = "") => { results.push({ ok, name, detail }); if (!ok) console.log(`  FAIL ${name} ${detail}`); };
const pages = new Map(); // path -> html
async function get(path, options = {}) {
  const response = await fetch(base + path, { redirect: "manual", ...options });
  return response;
}
async function page(path) {
  if (pages.has(path)) return pages.get(path);
  const response = await get(path);
  const html = response.status === 200 ? await response.text() : "";
  pages.set(path, { status: response.status, html, ids: new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1])) });
  return pages.get(path);
}

console.log(`RH museum checks against ${base}`);
// 1. The companion route.
{
  const entrance = await page(museum);
  note(entrance.status === 200 && /Every zero is/.test(entrance.html), `companion path ${museum} answers with the museum entrance`, `status ${entrance.status}`);
  const canonical = (entrance.html.match(/<link rel="canonical" href="([^"]+)"/) ?? [])[1] ?? "";
  note(canonical === release.paper.companionUrl, "the entrance declares the printed companion URL as canonical", `found ${canonical || "none"}, expected ${release.paper.companionUrl}`);
  const slash = await get(museum + "/");
  const target = slash.headers.get("location") ?? "";
  note([301, 307, 308].includes(slash.status) && new URL(target, base).pathname === museum, `${museum}/ redirects to ${museum}`, `status ${slash.status} -> ${target}`);
  note(entrance.html.includes(release.paper.doi), "the entrance shows the DOI of the manifest");
  note(entrance.html.includes(`version ${release.paper.version}`), `the entrance names version ${release.paper.version}`);
}
// 2. Rooms, tours, index, gallery.
const fixed = [...rooms.map((slug) => `${museum}/${slug}`), `${museum}/coverage`, `${museum}/axiom-math/proof-route`, `${museum}/axiom-math/lean`];
for (const path of fixed) { const result = await page(path); note(result.status === 200, `${path} answers`, `status ${result.status}`); }
// 3. Reader chapters.
const anchors = ["thm:grh", "cor:rh", "thm:A", "thm:B", "thm:C", "thm:star", "thm:onesided"];
const sample = new Set([...anchors.map((label) => refs[label].chapter), "the-proof-in-one-page", "the-proof-in-five-pages", "master-table-of-parameters-and-scales", "notation-index", "references", refs["lib:B2.1"].chapter, refs["lem:pilotB-gauss"]?.chapter].filter(Boolean));
const chapterSlugs = all ? [...manuscript.chapters.map((chapter) => chapter.slug), "references"] : [...sample];
for (const slug of chapterSlugs) { const result = await page(`${museum}/reader/${slug}`); note(result.status === 200, `reader/${slug} answers`, `status ${result.status}`); }
for (const label of anchors) { const reference = refs[label]; const target = await page(reference.href.split("#")[0]); note(target.ids.has(reference.anchor), `deep link ${reference.text} (${reference.href})`, "anchor missing"); }
{
  const missing = await get(`${museum}/reader/no-such-chapter`);
  note(missing.status === 404, "an unknown reader chapter is a 404", `status ${missing.status}`);
}
// 4. Internal links and fragments on every page fetched so far.
const seen = new Set();
let links = 0, fragments = 0;
for (const [from, result] of [...pages]) {
  for (const match of result.html.matchAll(/<a\b[^>]*\shref="([^"]+)"/g)) {
    const href = match[1].replace(/&amp;/g, "&");
    if (href.startsWith("#")) { fragments++; if (href.length > 1) note(result.ids.has(decodeURIComponent(href.slice(1))), `fragment ${href} on ${from}`, "no such id"); continue; }
    if (!href.startsWith(museum) && !href.startsWith("/publications/rh-museum") && !href.startsWith("/rh-museum")) continue;
    const key = from + " -> " + href;
    if (seen.has(href)) continue; seen.add(href);
    const [path, fragment] = href.split("#");
    links++;
    if (/\.pdf$/.test(path)) { const head = await get(path, { method: "HEAD" }); note(head.status === 200, `download ${path}`, `status ${head.status} (linked from ${from})`); continue; }
    const isReader = path.startsWith(`${museum}/reader/`);
    if (isReader && !all && !pages.has(path)) {
      // Reader chapters are checked against the list of generated chapters unless --all is given.
      const slug = path.slice(`${museum}/reader/`.length);
      note(slug === "references" || manuscript.chapters.some((chapter) => chapter.slug === slug), `link to reader/${slug}`, `no such chapter (linked from ${from})`);
      continue;
    }
    const target = await page(path);
    note(target.status === 200, `link ${path}`, `status ${target.status} (linked from ${from})`);
    if (fragment && target.status === 200) { fragments++; note(target.ids.has(decodeURIComponent(fragment)), `fragment ${href}`, `no such id (linked from ${from})`); }
    void key;
  }
}
// 5. Downloads.
if (release.paper.pdfOffered) {
  const path = `/publications/rh-museum/${release.paper.pdfFile}`;
  const response = await get(path);
  const bytes = Buffer.from(await response.arrayBuffer());
  const sha = createHash("sha256").update(bytes).digest("hex");
  note(response.status === 200 && /pdf/.test(response.headers.get("content-type") ?? ""), `the PDF of version ${release.paper.version} downloads`, `status ${response.status}, ${response.headers.get("content-type")}`);
  note(sha === manuscript.pdfSha256, "the downloaded PDF is the file the reader was converted beside", `sha256 ${sha.slice(0, 16)} against ${manuscript.pdfSha256.slice(0, 16)}`);
  note(bytes.length === (release.paper.zenodo?.fileBytes ?? bytes.length), "the PDF has the size of the file in the public deposit", `${bytes.length} bytes`);
}
{
  const response = await get(`/publications/rh-museum/${axiom.preprint.localFile}`);
  const sha = createHash("sha256").update(Buffer.from(await response.arrayBuffer())).digest("hex");
  note(response.status === 200 && sha === axiom.preprint.sha256, "the Axiom Math preprint copy downloads and matches its recorded SHA-256", `status ${response.status}`);
}
{
  const response = await get("/rh-museum/data/search-index.json");
  const index = response.status === 200 ? await response.json() : [];
  note(index.filter((entry) => entry.t === "statement").length === manuscript.counts.statements, "the search index has one record per statement", `${index.length} records`);
}
const failed = results.filter((result) => !result.ok);
const summary = { base, checkedAt: new Date().toISOString(), version: release.paper.version, companionPath: museum, pagesFetched: pages.size, linksChecked: links, fragmentsChecked: fragments, checks: results.length, failed: failed.map((result) => `${result.name} ${result.detail}`) };
if (args.includes("--write")) writeFileSync(join(root, "docs/rh-museum/last-http-check.json"), JSON.stringify(summary, null, 1) + "\n");
console.log(`${results.length} checks, ${failed.length} failed. ${pages.size} pages fetched, ${links} internal links and ${fragments} fragments checked${all ? ", every reader chapter included" : ""}.`);
process.exit(failed.length ? 1 : 0);
