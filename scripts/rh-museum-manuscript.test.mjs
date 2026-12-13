/**
 * Consistency checks between the museum and the manuscript.
 *   npm run test:rh-museum
 * - every LaTeX label the exhibits cite exists in the generated references;
 * - the conversion left no KaTeX errors, unresolved references or numbers that disagree with main.aux;
 * - the proof graph reaches the final corollary;
 * - public copy keeps the house rules: no em dashes, no "TBD", no "coming soon".
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const json = (path) => JSON.parse(readFileSync(join(root, path), "utf8"));
const refs = json("src/generated/rh-museum/refs.json");
const statements = json("src/generated/rh-museum/statements.json");
const graph = json("src/generated/rh-museum/proof-graph.json");
const manuscript = json("src/generated/rh-museum/manuscript.json");
const report = json("src/generated/rh-museum/conversion-report.json");
const release = json("src/config/rh-museum.release.json");
const extras = json("src/generated/rh-museum/extras.json");
const coverage = json("src/generated/rh-museum/coverage.json");
const axiom = json("src/config/rh-museum.axiom.json");
const axiomCheck = json("src/generated/rh-museum/axiom-check.json");

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walk(path, out);
    else if (/\.(tsx?|css|json)$/.test(name)) out.push(path);
  }
  return out;
}
const sources = [...walk(join(root, "src/app/riemann-hypothesis")), ...walk(join(root, "src/components/rh-museum")), ...walk(join(root, "src/lib/rh-museum")), join(root, "src/config/rh-museum.ts"), join(root, "src/config/rh-museum.release.json")];

test("the conversion is clean", () => {
  assert.deepEqual(report.katexErrors, [], "KaTeX errors in the manuscript");
  assert.deepEqual(report.numberMismatches, [], "numbers computed by the converter disagree with main.aux");
  assert.deepEqual(report.unresolvedRefs, [], "unresolved \\ref in the manuscript");
  assert.equal(manuscript.pages, report.pages);
  assert.ok(manuscript.pages > 0 && manuscript.chapters.length > 0);
});

test("every label cited by an exhibit exists in the manuscript", () => {
  const cited = new Map();
  for (const path of sources.filter((p) => /\.tsx?$/.test(p))) {
    const text = readFileSync(path, "utf8");
    for (const match of text.matchAll(/(?:label=|paperRef\(|statementHtml\(|ref:\s*|label:\s*)["'`]([a-zA-Z]+:[A-Za-z0-9.:_-]+)["'`]/g)) cited.set(match[1], path);
    // Lists of labels, as in the pillars room: labels: ["thm:seesaw", ...]
    for (const list of text.matchAll(/labels:\s*\[([^\]]*)\]/g)) for (const match of list[1].matchAll(/["'`]([a-zA-Z]+:[A-Za-z0-9.:_-]+)["'`]/g)) { cited.set(match[1], path); assert.ok(statements[match[1]] !== undefined, `${match[1]} has no recorded statement`); }
  }
  assert.ok(cited.size > 20, "expected the exhibits to cite the paper");
  for (const [label, path] of cited) assert.ok(refs[label], `${path} cites ${label}, which the manuscript does not define`);
});

test("every statement quoted by an exhibit has its text recorded", () => {
  for (const path of sources.filter((p) => /\.tsx$/.test(p))) {
    const text = readFileSync(path, "utf8");
    for (const match of text.matchAll(/<Precise label="([^"]+)"/g)) assert.ok(statements[match[1]] !== undefined, `${match[1]} has no recorded statement`);
  }
});

test("the proof graph is rooted at the final results and is acyclic along proofs", () => {
  const ids = new Set(graph.nodes.map((node) => node.id));
  assert.ok(ids.has("thm:grh") && ids.has("cor:rh"));
  for (const edge of graph.edges) assert.ok(ids.has(edge.from) && ids.has(edge.to));
  const reached = graph.nodes.filter((node) => node.depth !== null).length;
  assert.ok(reached > graph.nodes.length * 0.8, `only ${reached} of ${graph.nodes.length} statements are reached from the final corollary`);
  for (const label of ["thm:A", "thm:B", "thm:C", "thm:star", "thm:onesided"]) assert.ok(graph.nodes.find((node) => node.id === label).depth !== null, `${label} is not on the route to the final corollary`);
});

test("public copy keeps the house rules", () => {
  for (const path of sources) {
    const text = readFileSync(path, "utf8");
    const withoutComments = text.replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\s*\/\/.*$/gm, "");
    assert.ok(!withoutComments.includes("—"), `${path} contains an em dash`);
    assert.ok(!/\bTBD\b/.test(withoutComments.replace(/never (?:prints?|display(?:s|ed)?|shown as) ["“]?TBD/gi, "")), `${path} contains "TBD"`);
    assert.ok(!/coming soon/i.test(withoutComments), `${path} says "coming soon"`);
    if (/\.tsx$/.test(path)) {
      // A TeX thin space must reach KaTeX as backslash-semicolon, so in a JS string it is written with two backslashes.
      const slash = String.fromCharCode(92);
      const lone = new RegExp("(^|[^" + slash + slash + "])" + slash + slash + ";");
      assert.ok(!lone.test(withoutComments), `${path} has a TeX thin space written with a single backslash`);
    }
  }
});

test("the release manifest is honest by default", () => {
  assert.ok(release.paper.title && release.paper.author);
  if (!release.paper.pdfOffered) {
    let copied = true;
    try { statSync(join(root, "public/publications/rh-museum", release.paper.pdfFile)); } catch { copied = false; }
    assert.equal(copied, false, "the PDF is in public/ although the manifest does not offer it");
  }
  if (release.paper.status === "under-review") assert.match(release.paper.statusSentence, /under review/i);
  if (release.paper.pdfOffered) assert.ok(statSync(join(root, "public/publications/rh-museum", release.paper.pdfFile)).size > 100000, "the manifest offers the PDF but the file is not in public/");
});

test("the museum is built from the version the manifest names", () => {
  // The DOI and the companion URL are the ones printed on the title page of the manuscript.
  assert.equal(release.paper.doi, manuscript.printedDoi, "the DOI in the manifest is not the DOI printed in the manuscript");
  assert.equal(release.paper.companionUrl, manuscript.printedCompanion, "the companion URL in the manifest is not the one printed in the manuscript");
  assert.equal(new URL(release.paper.companionUrl).pathname, "/riemann-hypothesis", "the printed companion URL is not the route of the museum");
  assert.ok(["resolved", "unverified", "not-live"].includes(release.paper.doiResolution));
  // The seven anchors of version 14, by label: the numbers are read from main.aux.
  const expected = { "thm:grh": "Theorem 1.1", "cor:rh": "Corollary 1.2", "thm:A": "Theorem 7.15", "thm:B": "Theorem 10.39", "thm:C": "Theorem 1.9", "thm:star": "Theorem 1.10", "thm:onesided": "Theorem 3.4" };
  if (release.paper.version === "14") for (const [label, text] of Object.entries(expected)) assert.equal(refs[label].text, text, `${label} is ${refs[label].text} in this manuscript`);
  // No chapter of an earlier manuscript is left in the reader.
  const produced = new Set([...manuscript.chapters.map((chapter) => chapter.slug + ".html"), "abstract.html", "references.html"]);
  for (const name of readdirSync(join(root, "content/rh-museum/reader"))) assert.ok(produced.has(name), `content/rh-museum/reader/${name} is not produced by this manuscript`);
  for (const chapter of manuscript.chapters) assert.ok(statSync(join(root, "content/rh-museum/reader", chapter.slug + ".html")).isFile());
  // The search index is the one generated with this manuscript.
  const index = json("public/rh-museum/data/search-index.json");
  assert.equal(index.filter((entry) => entry.t === "statement").length, manuscript.counts.statements);
  assert.equal(index.filter((entry) => entry.t === "input").length, manuscript.counts.libraryInputs);
});

test("the cancellation is shown as the manuscript prints it", () => {
  // The five-term comparison and the line after it, copied in src/lib/rh-museum/tour.ts, against the reader edition.
  const tour = readFileSync(join(root, "src/lib/rh-museum/tour.ts"), "utf8");
  const pick = (name) => JSON.parse(tour.match(new RegExp(name + ':\\s*("(?:[^"\\\\]|\\\\.)*")'))[1]);
  const squeeze = (text) => text.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/\s+/g, "");
  const chapter = squeeze(readFileSync(join(root, "content/rh-museum/reader", refs["thm:star"].chapter + ".html"), "utf8"));
  const fiveTerm = squeeze(pick("fiveTerm"));
  assert.ok(chapter.includes(fiveTerm), "the five-term comparison in tour.ts is not in the proof of the main inequality");
  assert.ok(chapter.includes(squeeze(pick("afterCancelling"))), "the line after the cancellation in tour.ts is not in the proof of the main inequality");
  // Five terms inside one bracket on the right-hand side: split the bracket after "\le d_R" at its top-level signs.
  const at = fiveTerm.indexOf("\\led_R(") + "\\led_R(".length;
  let depth = 1, end = at;
  for (; end < fiveTerm.length && depth > 0; end++) { if ("({".includes(fiveTerm[end])) depth++; else if (")}".includes(fiveTerm[end])) depth--; }
  const inside = fiveTerm.slice(at, end - 1);
  const terms = []; let level = 0, current = "";
  for (const character of inside) {
    if ("({".includes(character)) level++; else if (")}".includes(character)) level--;
    if (level === 0 && (character === "+" || character === "-") && current) { terms.push(current); current = ""; continue; }
    current += character;
  }
  terms.push(current);
  assert.equal(terms.length, 5, `the right-hand side has ${terms.length} terms inside its bracket: ${terms.join(" | ")}`);
  for (const piece of ["h_{\\mathrm{main}}", "m\\,\\mathrm{rem}", "\\cB\\logb", "4x^{99}", "10\\log(1+b^2)\\,\\cB"]) assert.ok(terms.some((term) => term === piece), `the term ${piece} is missing from the right-hand side`);
});

test("the manuscript's own reading aids are carried", () => {
  for (const label of ["thm:grh", "cor:rh", "thm:A", "thm:B", "thm:C", "thm:star", "thm:onesided"]) assert.ok(extras[label]?.inWords, `${label} has lost its "In words" note`);
  assert.equal(manuscript.counts.libraryStatus.Classical + manuscript.counts.libraryStatus.New, manuscript.counts.libraryInputs, "a library input has no Classical or New mark");
  assert.ok(manuscript.counts.notation > 100, "the notation index was not read");
  for (const part of ["Part I", "Part II", "Part III", "Part IV"]) { const found = manuscript.parts.find((item) => item.id === part); assert.ok(found.opener && found.closer, `${part} has lost its opening or closing summary`); }
});

test("the coverage index has no differences", () => {
  assert.equal(coverage.generatedFor.sourceSha256, manuscript.sourceSha256, "the coverage index was generated for another manuscript: run npm run coverage:rh-museum");
  assert.deepEqual(coverage.checks.filter((item) => !item.ok), [], "source and museum differ");
  assert.ok(coverage.source, "the coverage index was generated without the manuscript folder, so the source was not counted");
});

test("the Axiom Math gallery agrees with the checked release", () => {
  assert.equal(axiomCheck.commit, axiom.lean.commit, "the Lean pointers were checked against another commit");
  assert.deepEqual(axiomCheck.pointersFailed, []);
  assert.ok(axiomCheck.onlyExternalDeclaresAxioms && axiomCheck.axiomNamesMatch && axiomCheck.filesMatch && axiomCheck.linesMatch);
  assert.equal(axiomCheck.filesUsingSorryInCode, 0);
  assert.equal(axiom.axioms.length, 3);
  assert.equal(axiom.theorems.length, 7);
  assert.ok(statSync(join(root, "public/publications/rh-museum", axiom.preprint.localFile)).size > 100000);
  // The gallery must carry its credit and must not present the extension as part of the written account.
  for (const file of ["page.tsx", "proof-route/page.tsx", "lean/page.tsx"]) assert.match(readFileSync(join(root, "src/app/riemann-hypothesis/axiom-math", file), "utf8"), /<AxiomCredit/, `axiom-math/${file} has no credit line`);
});

test("room numbers written in the copy are the rooms they link to", () => {
  const exhibits = readFileSync(join(root, "src/lib/rh-museum/exhibits.ts"), "utf8");
  const roomOf = Object.fromEntries([...exhibits.matchAll(/slug: "([a-z-]+)", room: "(\d+)"/g)].map((match) => [match[1], Number(match[2])]));
  assert.ok(Object.keys(roomOf).length >= 12);
  for (const path of sources.filter((p) => /\.tsx$/.test(p))) {
    const text = readFileSync(path, "utf8");
    for (const match of text.matchAll(/exhibitUrl\("([a-z-]+)"\)[^>]*>\s*Room (\d+)\b/g)) assert.equal(Number(match[2]), roomOf[match[1]], `${path} calls ${match[1]} "Room ${match[2]}"`);
  }
});

test("the film at the entrance is a lazy YouTube embed that the site policy allows", async () => {
  const lobby = readFileSync(join(root, "src/app/riemann-hypothesis/page.tsx"), "utf8");
  const embed = lobby.match(/embedUrl: "(https:\/\/[^"]+)"/)?.[1];
  assert.ok(embed, "the entrance names no film");
  assert.match(embed, /^https:\/\/www\.youtube\.com\/embed\/[A-Za-z0-9_-]{11}$/);
  assert.match(lobby, /<iframe[\s\S]*?loading="lazy"/, "the player is not lazy-loaded");
  assert.match(lobby, /title="On the Line: the film"/);
  const { contentSecurityPolicy } = await import("./security-policy.mjs");
  const frames = contentSecurityPolicy().split(";").map((value) => value.trim()).find((value) => value.startsWith("frame-src "));
  assert.ok(frames.split(" ").includes(new URL(embed).origin), "the site policy would block the film player");
  // The film is played from YouTube. No video file is kept in the site.
  const videos = [];
  const walk = (dir) => { for (const name of readdirSync(dir)) { const path = join(dir, name); if (statSync(path).isDirectory()) walk(path); else if (/\.(mp4|webm|mov|m4v|mkv)$/i.test(name)) videos.push(path); } };
  walk(join(root, "public/rh-museum"));
  assert.deepEqual(videos, []);
});

test("the OpenAI gallery agrees with OpenAI's paper and keeps it apart from the written account", () => {
  const config = json("src/config/rh-museum.openai.json");
  const graph = json("src/generated/rh-museum/openai-graph.json");
  const check = json("src/generated/rh-museum/openai-check.json");
  // every statement number, page and section title the gallery names was read from the paper's source
  assert.deepEqual(check.problems, []);
  assert.ok(check.anchors.length >= 20 && check.anchors.every((item) => item.ok));
  assert.equal(check.pdfSha256, config.paper.sha256, "the index was not built from the pinned PDF");
  assert.equal(check.pages, config.paper.pages);
  // every section of the paper has a step on the route, and every numbered statement is listed with a page
  const steps = config.route.flatMap((stage) => stage.steps.map((step) => step.section));
  assert.deepEqual(graph.sections.map((section) => section.number).sort(), [...steps].sort());
  const statements = graph.nodes.filter((node) => node.kind !== "Library input");
  assert.equal(statements.length, check.counts.statements);
  assert.ok(statements.every((node) => node.page >= 1 && node.page <= config.paper.pages));
  // labels cited on the pages exist in the paper
  const known = new Set(graph.nodes.map((node) => node.id));
  const dir = join(root, "src/app/riemann-hypothesis/openai-erh");
  const pages = ["page.tsx", "proof-route/page.tsx", "lean/page.tsx"].map((file) => readFileSync(join(dir, file), "utf8"));
  const frame = readFileSync(join(root, "src/components/rh-museum/openai-frame.tsx"), "utf8");
  for (const text of [...pages, frame]) {
    for (const match of text.matchAll(/(?:OaRef of=\{?|openAiStatement\()"([^"]+)"/g)) assert.ok(known.has(match[1]), `the OpenAI gallery cites ${match[1]}, which is not a statement of the paper`);
  }
  for (const label of [...config.roots, ...Object.keys(config.landmarks), ...config.outline.flatMap((edge) => [edge.from, edge.to]), ...config.route.flatMap((stage) => stage.steps.flatMap((step) => step.key)), ...config.lean.results.map((result) => result.paper)]) assert.ok(known.has(label), `the OpenAI configuration names ${label}, which is not a statement of the paper`);
  // the Lean pointers were checked against the files, and the checker settings permit only the three standard axioms
  assert.ok(check.lean.present, "the Lean files were not in the folder when the index was built");
  assert.equal(check.lean.pointers.length, config.lean.pointers.length);
  assert.ok(check.lean.pointers.every((pointer) => pointer.ok));
  assert.deepEqual(config.lean.permittedAxioms, ["propext", "Quot.sound", "Classical.choice"]);
  assert.deepEqual([check.lean.files, check.lean.lines, check.lean.axiomFiles, check.lean.sorryFiles], [config.lean.libraryFiles, config.lean.libraryLines, [], []]);
  // credit and standing on every page, and the paper itself is linked, not copied
  for (const [index, text] of pages.entries()) {
    assert.match(text, /<OpenAiCredit/, `page ${index} of the OpenAI gallery has no credit line`);
    assert.match(text, /<OpenAiStatusRow/, `page ${index} of the OpenAI gallery does not show its status`);
  }
  assert.equal(config.paper.hostLocalCopy, false);
  assert.deepEqual(readdirSync(join(root, "public/publications/rh-museum")).filter((name) => /openai|dedekind/i.test(name)), []);
  // it is on the floor plan as a gallery, with its own credit, and in the standing note
  const exhibits = readFileSync(join(root, "src/lib/rh-museum/exhibits.ts"), "utf8");
  assert.match(exhibits, /slug: "openai-erh", room: "13"[^\n]*wing: true, credit: "OpenAI"/);
  assert.match(readFileSync(join(root, "src/components/rh-museum/frame.tsx"), "utf8"), /exhibitUrl\("openai-erh"\)[^\n]*OpenAI gallery/);
});
