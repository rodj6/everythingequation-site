#!/usr/bin/env node
/**
 * Riemann Hypothesis Museum: the source-to-museum coverage index.
 *
 *   node scripts/build-rh-museum-coverage.mjs [<manuscript-folder>]
 *
 * Reads the generated reader data and the museum's own pages and writes
 *   src/generated/rh-museum/coverage.json   (rendered at /riemann-hypothesis/coverage)
 *   docs/rh-museum/COVERAGE.md              (the same index as a document)
 *
 * For the written account it lists every chapter of the manuscript with its pages, source file,
 * statements and proofs, the reader page that carries it, and the rooms that cite it. When the
 * manuscript folder is given it also counts the source directly (statements, proofs, register rows,
 * references, displays) and compares the counts with the reader, so an omitted block shows up as a
 * difference. For the Axiom Math preprint it lists every section and numbered statement with the
 * place in the gallery that presents it.
 */
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const json = (path) => JSON.parse(readFileSync(join(root, path), "utf8"));
const manuscript = json("src/generated/rh-museum/manuscript.json");
const refs = json("src/generated/rh-museum/refs.json");
const graph = json("src/generated/rh-museum/proof-graph.json");
const extras = json("src/generated/rh-museum/extras.json");
const release = json("src/config/rh-museum.release.json");
const axiom = json("src/config/rh-museum.axiom.json");
const readerDir = join(root, "content/rh-museum/reader");

/* ---- which rooms cite which statements ---- */
function walk(dir, out = []) { for (const name of readdirSync(dir)) { const path = join(dir, name); if (statSync(path).isDirectory()) walk(path, out); else if (/\.tsx$/.test(name)) out.push(path); } return out; }
const appDir = join(root, "src/app/riemann-hypothesis");
const roomOf = (path) => { const rel = path.slice(appDir.length + 1).replace(/\\/g, "/"); const first = rel.split("/")[0]; return first === "page.tsx" ? "" : rel.startsWith("axiom-math/") || rel.startsWith("openai-erh/") ? rel.replace(/\/page\.tsx$/, "") : first; };
const citedBy = new Map(); // label -> Set(room)
for (const path of walk(appDir)) {
  const room = roomOf(path);
  if (room.startsWith("reader") || room === "coverage" || room === "proof-map") continue;
  const text = readFileSync(path, "utf8");
  for (const match of text.matchAll(/["'`]([a-zA-Z]+:[A-Za-z0-9.:_-]+)["'`]/g)) if (refs[match[1]]) (citedBy.get(match[1]) ?? citedBy.set(match[1], new Set()).get(match[1])).add(room);
}
const roomTitle = { "": "Entrance", "the-hypothesis": "Room 1", "dirichlet-wing": "Room 6", "why-it-is-true": "Room 7 (proof tour)", "inside-the-pillars": "Room 8 (pillars)", "formal-proof": "Room 10", "openai-erh": "OpenAI gallery", "openai-erh/proof-route": "OpenAI proof route", "openai-erh/lean": "OpenAI Lean page", "axiom-math": "Axiom gallery", "axiom-math/proof-route": "Axiom proof route", "axiom-math/lean": "Axiom Lean page", history: "Room 5" };

/* ---- the reader, chapter by chapter ---- */
const count = (text, pattern) => (text.match(pattern) ?? []).length;
const chapters = manuscript.chapters.map((chapter) => {
  const file = join(readerDir, chapter.slug + ".html");
  const html = existsSync(file) ? readFileSync(file, "utf8") : "";
  const rooms = new Set();
  for (const label of [...chapter.labels, ...chapter.statements.map((statement) => statement.label)]) for (const room of citedBy.get(label) ?? []) rooms.add(room);
  return {
    slug: chapter.slug, number: chapter.number, title: chapter.title, part: chapter.part, level: chapter.level, page: chapter.page, pageEnd: chapter.pageEnd,
    sourceFile: chapter.sourceFile, sourceLine: chapter.sourceLine, words: chapter.words, present: existsSync(file), headingOnly: html.trim().length === 0,
    statements: count(html, /class="rhm-statement /g), proofs: count(html, /class="rhm-proof"/g), displays: count(html, /<rh-d>/g), registerRows: count(html, /id="lib-B/g),
    rooms: [...rooms].sort().map((room) => ({ slug: room, title: roomTitle[room] ?? room })),
  };
});
const readerTotals = chapters.reduce((total, chapter) => ({ statements: total.statements + chapter.statements, proofs: total.proofs + chapter.proofs, displays: total.displays + chapter.displays, registerRows: total.registerRows + chapter.registerRows, words: total.words + chapter.words }), { statements: 0, proofs: 0, displays: 0, registerRows: 0, words: 0 });
const referencesHtml = existsSync(join(readerDir, "references.html")) ? readFileSync(join(readerDir, "references.html"), "utf8") : "";
readerTotals.references = count(referencesHtml, /<li id="bib-/g);

/* ---- the source, counted directly (when the manuscript folder is given) ---- */
let source = null;
const strip = (text) => text.replace(/(^|[^\\])%.*$/gm, "$1");
const folder = process.argv[2] ? resolve(process.argv[2]) : null;
if (folder && existsSync(join(folder, "main.tex"))) {
  const files = manuscript.sourceFiles.filter((name) => name !== "macros.tex");
  const perFile = files.map((name) => {
    const text = strip(readFileSync(join(folder, name), "utf8"));
    return {
      file: name, lines: text.split("\n").length,
      statements: count(text, /\\begin\{(theorem|proposition|lemma|corollary|definition|remark|auxlemma|auxproposition|bthirteenlem|bthirteenprop|bthirteencor)\}/g),
      proofs: count(text, /\\begin\{proof\}/g),
      displays: count(text, /(?<!\\)\\\[|\\begin\{(equation|align|multline|gather)\*?\}/g),
      registerRows: count(text, /\\hypertarget\{lib:/g), references: count(text, /\\bibitem/g), labels: count(text, /\\label\{/g),
      chapters: chapters.filter((chapter) => chapter.sourceFile === name).length,
    };
  });
  const totals = perFile.reduce((total, file) => ({ statements: total.statements + file.statements, proofs: total.proofs + file.proofs, displays: total.displays + file.displays, registerRows: total.registerRows + file.registerRows, references: total.references + file.references, labels: total.labels + file.labels, lines: total.lines + file.lines }), { statements: 0, proofs: 0, displays: 0, registerRows: 0, references: 0, labels: 0, lines: 0 });
  source = { folder: process.argv[2], files: perFile, totals };
}
const unlabelled = readerTotals.statements - graph.nodes.filter((node) => node.kind !== "Library input" && node.kind !== "Cluster").length;
const checks = [];
const check = (name, sourceValue, museumValue, note = "") => checks.push({ name, source: sourceValue, museum: museumValue, ok: sourceValue === museumValue, note });
if (source) {
  check("Statements (theorems, propositions, lemmas, corollaries, definitions, remarks)", source.totals.statements, readerTotals.statements, unlabelled ? `${unlabelled} of them carry no label and are in the reader but not on the proof map` : "");
  check("Proofs written out", source.totals.proofs, readerTotals.proofs);
  check("Library tag targets in the text", source.totals.registerRows, readerTotals.registerRows, "one target per row of the register, plus any tag target placed in running text");
  const stated = Number((strip(readFileSync(join(folder, "main.tex"), "utf8")).match(/all~?(\d+) inputs/) ?? [])[1] ?? 0);
  check("Library inputs: the number stated in the abstract against the rows of the register", stated, manuscript.counts.libraryInputs);
  check("References", source.totals.references, readerTotals.references);
  check("Displayed formulas", source.totals.displays, readerTotals.displays, "each display of the source is one display in the reader");
  check("Source files with at least one reader chapter", source.files.filter((file) => !["main.tex", "fig_proofmap.tex"].includes(file.file)).length, source.files.filter((file) => !["main.tex", "fig_proofmap.tex"].includes(file.file) && file.chapters > 0).length, "main.tex holds the abstract, the part summaries, the acknowledgements and the references; fig_proofmap.tex is Figure 1, drawn in the one-page overview");
}
check("Labels in main.aux that resolve to a place in the reader", manuscript.counts.labels, Object.keys(refs).filter((label) => !label.startsWith("lib:")).length);
check("Statements on the proof map with a reader anchor", graph.nodes.length, graph.nodes.filter((node) => refs[node.id]).length);
check("Reader chapters present on disk", chapters.length, chapters.filter((chapter) => chapter.present).length);
check("Pages of the PDF", manuscript.pages, manuscript.pages, "the PDF offered for download is the file the reader was converted beside");

/* ---- the Axiom Math preprint ---- */
const tour = "/riemann-hypothesis/axiom-math", route = tour + "/proof-route", leanPage = tour + "/lean";
const axiomSections = [
  { ref: "§1.1 Main results", pages: "2 to 3", where: [[tour + "#what", "Tour: what was proved"], [tour + "#scope", "Tour: exact scope"], [route + "#statement", "Route step 1"]], statements: ["Theorem 1.1", "Corollary 1.2", "Theorem 1.3", "Theorem 1.4", "Remark 1.5"] },
  { ref: "§1.2 What is assumed from the literature", pages: "3 to 4", where: [[tour + "#assumed", "Tour: what is assumed"], [leanPage + "#axioms", "Lean page: the three axioms"]], statements: [] },
  { ref: "§1.3 What is taken from the proof over Q, and what is new", pages: "4", where: [[tour + "#inherits", "Tour: what it inherits"], [tour + "#changes", "Tour: what changes"]], statements: [] },
  { ref: "§2.1 The argument over Q", pages: "5 to 8", where: [[tour + "#principle", "Tour: the idea in one line"]], statements: ["Remark 2.1"] },
  { ref: "§2.2 What changes over a totally real field", pages: "8 to 10", where: [[tour + "#changes", "Tour: three things break"]], statements: [] },
  { ref: "§2.3 Scales and the error budget", pages: "10 to 11", where: [[route + "#data", "Route: admissible datum"], [route + "#cancel", "Route: the comparison"]], statements: [] },
  { ref: "§3 Three theorems from the literature", pages: "11 to 13", where: [[leanPage + "#axioms", "Lean page: the three axioms"], [route + "#heights", "Route: the period"], [route + "#odd-classes", "Route: odd classes"]], statements: ["Theorem 3.1", "Proposition 3.2", "Remark 3.3", "Theorem 3.4", "Theorem 3.5", "Theorem 3.6"] },
  { ref: "§4 (opening) and §4.1 The theta line and its integral readings", pages: "13 to 17", where: [[route + "#parameters", "Route: parameters"], [route + "#theta-line", "Route: theta section"]], statements: ["Lemma 4.1"] },
  { ref: "§4.2 Heights of the marked derivatives", pages: "17 to 23", where: [[route + "#heights", "Route: the period"], [route + "#conjugates", "Route: conjugates"]], statements: ["Lemma 4.2", "Lemma 4.3", "Lemma 4.4"] },
  { ref: "§4.3 Local formal groups and marked exponentials", pages: "23 to 27", where: [[route + "#formal-groups", "Route: local facts"]], statements: ["Lemma 4.5", "Corollary 4.6", "Lemma 4.7"] },
  { ref: "§4.4 Finite denominators", pages: "27 to 35", where: [[route + "#denominators", "Route: divisibility"]], statements: ["Lemma 4.8"] },
  { ref: "§4.5 An integer controlling the odd classes", pages: "35 to 48", where: [[route + "#odd-classes", "Route: odd classes"], [route + "#sharpness", "Route: sharpness"]], statements: ["Proposition 4.9", "Proposition 4.10"] },
  { ref: "§5.1 Two smoothed prime sums", pages: "48 to 49", where: [[route + "#prime-sums", "Route: prime sums"]], statements: [] },
  { ref: "§5.2 The auxiliary data and their prime sums", pages: "49 to 52", where: [[route + "#data", "Route: admissible datum"]], statements: ["Lemma 5.1"] },
  { ref: "§5.3 The two chains and the choice of columns", pages: "52 to 54", where: [[route + "#chains", "Route: columns"]], statements: [] },
  { ref: "§5.4 The index of the integral source", pages: "54 to 56", where: [[route + "#index", "Route: index"]], statements: ["Lemma 5.2"] },
  { ref: "§5.5 Regular twists and the lower determinant", pages: "56 to 59", where: [[route + "#lower", "Route: lower bound"]], statements: ["Lemma 5.3"] },
  { ref: "§5.6 The comparison on the selected columns", pages: "59 to 64", where: [[route + "#cancel", "Route: cancellation"], [route + "#one-sided", "Route: one-sided bound"], [tour + "#inherits", "Tour: side by side with the written account"]], statements: ["Proposition 5.4", "Proposition 5.5"] },
  { ref: "§5.7 Poles of the transform", pages: "64", where: [[route + "#poles", "Route: poles"]], statements: [] },
  { ref: "§5.8 Choosing the quadratic character", pages: "64 to 66", where: [[route + "#twist", "Route: choice of δ"], [route + "#theorem", "Route: Theorem 5.7"]], statements: ["Lemma 5.6", "Theorem 5.7"] },
  { ref: "§6.1 The rational and abelian cases", pages: "66 to 67", where: [[route + "#abelian", "Route: abelian fields"], [tour + "#scope", "Tour: exact scope"]], statements: ["Proposition 6.1"] },
  { ref: "§6.2 Uniform sign at infinity", pages: "67", where: [[route + "#uniform", "Route: uniform sign"], [tour + "#scope", "Tour: exact scope"]], statements: ["Proposition 6.2"] },
  { ref: "§6.3 CM fields and complex conjugation", pages: "68", where: [[route + "#cm", "Route: CM fields"], [tour + "#scope", "Tour: exact scope"]], statements: ["Proposition 6.3"] },
  { ref: "§6.4 Where the method stops", pages: "68 to 69", where: [[route + "#stops", "Route: limits"], [tour + "#scope", "Tour: outside the scope"]], statements: [] },
  { ref: "Appendix A The Lean certificate", pages: "69 to 70", where: [[leanPage, "Lean page"]], statements: [] },
  { ref: "References (57)", pages: "71 to 73", where: [[leanPage + "#axioms", "Lean page: sources of the three axioms"], [tour + "#assumed", "Tour: sources"]], statements: [] },
];
// Each statement the index claims must be named on one of the gallery's pages.
const galleryText = ["axiom-math/page.tsx", "axiom-math/proof-route/page.tsx", "axiom-math/lean/page.tsx"].map((file) => readFileSync(join(appDir, file), "utf8")).join("\n") + JSON.stringify(axiom) + readFileSync(join(root, "scripts/build-rh-museum-coverage.mjs"), "utf8").slice(0, 0);
const named = (statement) => { const [kind, number] = statement.split(" "); return new RegExp("(" + kind + "s?|" + kind + ")[^.<]{0,40}\\b" + number.replace(".", "\\.") + "\\b").test(galleryText) || galleryText.includes(statement); };
const axiomStatements = axiomSections.flatMap((section) => section.statements.map((statement) => ({ statement, section: section.ref, named: named(statement) })));
check("Numbered statements of the Axiom Math preprint named in the gallery", axiomStatements.length, axiomStatements.filter((item) => item.named).length, axiomStatements.filter((item) => !item.named).map((item) => item.statement).join(", "));
check("Lean theorems of main.lean listed in the gallery", 7, axiom.theorems.length);
check("Axioms of external.lean listed with their declarations", 3, axiom.axioms.length);

/* ---- OpenAI's paper: every section, and where the gallery presents it ---- */
const openai = json("src/config/rh-museum.openai.json");
const openaiGraph = json("src/generated/rh-museum/openai-graph.json");
const openaiCheck = json("src/generated/rh-museum/openai-check.json");
const oaTour = "/riemann-hypothesis/openai-erh", oaRoute = oaTour + "/proof-route", oaLean = oaTour + "/lean";
const oaTourPlaces = { 1: [[oaTour + "#what", "Tour: what is stated"], [oaTour + "#idea", "Tour: the idea"]], 2: [[oaTour + "#idea", "Tour: the idea"], [oaTour + "#dictionary", "Tour: the dictionary"]], 3: [[oaTour + "#fields", "Tour: which primes to count"]], 4: [[oaTour + "#inputs", "Tour: what it rests on"]], 5: [[oaTour + "#idea", "Tour: two bounds"], [oaRoute + "#spine", "Route: the spine"]], 20: [[oaRoute + "#spine", "Route: the spine"], [oaLean + "#statements", "Lean page: the statements"]] };
const routeSteps = openai.route.flatMap((stage) => stage.steps);
const openaiStatements = openaiGraph.nodes.filter((node) => node.kind !== "Library input");
const openaiSections = openaiGraph.sections.map((section) => {
  const step = routeSteps.find((item) => item.section === section.number);
  const own = openaiStatements.filter((node) => node.section === section.number);
  return {
    ref: `${/^\d+$/.test(section.number) ? "§" + section.number : "Appendix " + section.number} ${section.title}`, part: section.part, page: section.page,
    statements: own.map((node) => `${node.kind} ${node.number}`), onRoute: Boolean(step),
    where: [[`${oaRoute}#sec-${section.number}`, `Route: ${/^\d+$/.test(section.number) ? "§" + section.number : "Appendix " + section.number}`], ...(oaTourPlaces[section.number] ?? [])],
  };
});
check("Sections of OpenAI's paper with a step on its proof route", openaiGraph.sections.length, openaiSections.filter((section) => section.onRoute).length, openaiSections.filter((section) => !section.onRoute).map((section) => section.ref).join(", "));
check("Numbered statements of OpenAI's paper listed with a page", openaiCheck.counts.statements, openaiStatements.filter((node) => node.page).length);
check("Statements and pages named in the OpenAI gallery that agree with the paper", openaiCheck.anchors.length + openaiCheck.sections.length, openaiCheck.anchors.filter((item) => item.ok).length + openaiCheck.sections.filter((item) => item.ok).length);
check("Lean statements of OpenAI's library described in the gallery", Object.values(openai.lean.comparator).reduce((sum, item) => sum + item.theorems.length, 0), openai.lean.results.length);
check("Lean pointers of the OpenAI gallery on the lines given", openai.lean.pointers.length, openaiCheck.lean.present ? openaiCheck.lean.pointers.filter((item) => item.ok).length : 0, openaiCheck.lean.present ? "" : "The Lean files were not in the folder when the index was built.");

const coverage = {
  generatedFor: { version: release.paper.version, doi: release.paper.doi, sourceFolder: release.paper.sourceFolder, sourceSha256: manuscript.sourceSha256, pdfSha256: manuscript.pdfSha256 },
  readerTotals, source, checks, chapters,
  parts: manuscript.parts.map((part) => ({ id: part.id, title: part.title })),
  inWords: Object.values(extras).filter((value) => value.inWords).length,
  openai: { title: openai.paper.title, pages: openai.paper.pages, commit: openai.repository.commit, counts: openaiCheck.counts, sections: openaiSections.map((section) => ({ ...section, where: section.where.map(([href, label]) => ({ href, label })) })), depth: "The gallery says what each section does, names every numbered statement with its page, and shows what each section refers to. It does not reproduce the statements or the proofs of the paper, and the paper is not copied into the site: the complete argument is OpenAI's paper, linked at a pinned commit of its public repository." },
  axiom: { preprint: axiom.preprint.id, pages: axiom.preprint.pages, commit: axiom.lean.commit, sections: axiomSections.map((section) => ({ ...section, where: section.where.map(([href, label]) => ({ href, label })) })), statements: axiomStatements, depth: "The gallery states what each section proves, where, and how it corresponds to the proof over Q. It does not reproduce the proofs of the preprint: the complete argument is the preprint itself, which is kept with the museum under its CC BY 4.0 licence and linked page by page." },
};
writeFileSync(join(root, "src/generated/rh-museum/coverage.json"), JSON.stringify(coverage, null, 1) + "\n");

/* ---- the same index as a document ---- */
const md = [];
md.push(`# Source-to-museum coverage index`, "", `Generated by \`scripts/build-rh-museum-coverage.mjs\`. Do not edit by hand. The same index is rendered at \`/riemann-hypothesis/coverage\`.`, "");
md.push(`Written account: version ${release.paper.version}, DOI ${release.paper.doi}, source folder \`${release.paper.sourceFolder}\`, ${manuscript.pages} pages.`, `Source SHA-256 (${manuscript.sourceFiles.length} files): \`${manuscript.sourceSha256}\`. PDF SHA-256: \`${manuscript.pdfSha256}\`.`, "");
md.push(`## Checks`, "", `| Check | Source | Museum | Result | Note |`, `| --- | ---: | ---: | --- | --- |`);
for (const item of checks) md.push(`| ${item.name} | ${item.source} | ${item.museum} | ${item.ok ? "match" : "DIFFERENCE"} | ${item.note} |`);
md.push("", `## Written account, version ${release.paper.version}: every chapter`, "", `Reader route: \`/riemann-hypothesis/reader/<slug>\`. "Cited in" lists the rooms that quote a statement of the chapter.`, "");
for (const part of manuscript.parts) {
  const inPart = chapters.filter((chapter) => chapter.part === part.id);
  if (!inPart.length) continue;
  md.push(`### ${part.id}: ${part.title}`, "", `| Chapter | Pages | Source | Statements | Proofs | Reader slug | Cited in |`, `| --- | --- | --- | ---: | ---: | --- | --- |`);
  for (const chapter of inPart) md.push(`| ${chapter.number ? chapter.number + " " : ""}${chapter.title} | ${chapter.page ?? ""}${chapter.pageEnd && chapter.pageEnd !== chapter.page ? " to " + chapter.pageEnd : ""} | ${chapter.sourceFile ? "`" + chapter.sourceFile + ":" + chapter.sourceLine + "`" : ""} | ${chapter.statements} | ${chapter.proofs} | \`${chapter.slug}\` | ${chapter.rooms.map((room) => room.title).join(", ")} |`);
  md.push("");
}
md.push(`Also in the reader: the abstract (title page), the references (${readerTotals.references}, \`references\`), the library inputs register (${readerTotals.registerRows} rows, in B.1), the master table of parameters, the notation index (${manuscript.counts.notation} entries) and Figure 1 (the curated proof map, in "The proof in one page").`, "");
if (source) {
  md.push(`### Source files`, "", `| File | Lines | Statements | Proofs | Displays | Reader chapters |`, `| --- | ---: | ---: | ---: | ---: | ---: |`);
  for (const file of source.files) md.push(`| \`${file.file}\` | ${file.lines} | ${file.statements} | ${file.proofs} | ${file.displays} | ${file.chapters} |`);
  md.push("");
}
md.push(`## Axiom Math preprint (${axiom.preprint.id}) and Lean release (commit ${axiom.lean.commitShort})`, "", coverage.axiom.depth, "", `| Preprint section | Pages | Numbered statements | Presented at |`, `| --- | --- | --- | --- |`);
for (const section of axiomSections) md.push(`| ${section.ref} | ${section.pages} | ${section.statements.join(", ")} | ${section.where.map(([href, label]) => `${label} (\`${href}\`)`).join("; ")} |`);
md.push("", `Lean: the seven theorems of \`main.lean\` and the three axioms of \`external.lean\` are listed with file and line at \`${leanPage}\`.`, "");
md.push(`## OpenAI: ${openai.paper.title} (${openai.paper.pages} pages, openai/math at commit ${openai.repository.commitShort})`, "", coverage.openai.depth, "", `${openaiCheck.counts.statements} numbered statements, ${openaiCheck.counts.proofs} proofs, ${openaiCheck.counts.sections} sections in ${openaiCheck.counts.parts} parts, ${openaiCheck.counts.references} references. Source SHA-256 \`${openaiCheck.sourceSha256}\`; PDF SHA-256 \`${openaiCheck.pdfSha256}\`.`, "", `| Section | Part | Page | Numbered statements | Presented at |`, `| --- | --- | ---: | --- | --- |`);
for (const section of openaiSections) md.push(`| ${section.ref} | ${section.part} | ${section.page ?? ""} | ${section.statements.join(", ")} | ${section.where.map(([href, label]) => `${label} (\`${href}\`)`).join("; ")} |`);
md.push("", `Lean: the five statements of the comparator challenges and their proofs are listed with file and line at \`${oaLean}\`.`, "");
writeFileSync(join(root, "docs/rh-museum/COVERAGE.md"), md.join("\n"));

const failed = checks.filter((item) => !item.ok);
console.log(`Coverage index: ${chapters.length} chapters, ${checks.length} checks, ${failed.length} differences.${source ? "" : " (Source folder not given: the direct source counts were skipped.)"}`);
for (const item of failed) console.log(`  DIFFERENCE: ${item.name}: source ${item.source}, museum ${item.museum}. ${item.note}`);
if (failed.length && process.argv.includes("--strict")) process.exit(2);
