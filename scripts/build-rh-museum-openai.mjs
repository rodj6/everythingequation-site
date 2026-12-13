#!/usr/bin/env node
/**
 * The OpenAI gallery: an index and dependency graph of OpenAI's paper
 * "The extended Riemann hypothesis for Dedekind zeta functions".
 *
 *   npm run build:rh-museum-openai -- "../OPENAI section" [--strict]
 *
 * The folder holds main.tex and main.aux of the paper (openai/math, the
 * commit named in src/config/rh-museum.openai.json) and, optionally, a
 * `lean` folder with the files the gallery points into. Nothing in the
 * folder is changed. The script copies no text of the paper: it records
 * the number, kind, short name, page and label of every numbered statement,
 * which statements each proof cites, and which references it cites.
 *
 * Output: src/generated/rh-museum/openai-graph.json, openai-check.json.
 */
import { createHash } from "node:crypto";
import { existsSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const strict = args.includes("--strict");
const folder = args.find((arg) => !arg.startsWith("--"));
if (!folder) { console.error('Usage: build-rh-museum-openai.mjs "<folder with main.tex and main.aux>" [--strict]'); process.exit(2); }
const config = JSON.parse(readFileSync(join(root, "src/config/rh-museum.openai.json"), "utf8"));
const tex = readFileSync(join(folder, "main.tex"), "utf8");
const aux = readFileSync(join(folder, "main.aux"), "utf8");
const sha = (text) => createHash("sha256").update(text).digest("hex");

// ---- labels from main.aux: \newlabel{key}{{number}{page}{title}{anchor}{}}
const labels = new Map();
for (const match of aux.matchAll(/\\newlabel\{([^}]+)\}\{\{((?:[^{}]|\{[^{}]*\})*)\}\{(\d+)\}/g)) labels.set(match[1], { number: match[2], page: Number(match[3]) });
const tocPages = new Map();
for (const match of aux.matchAll(/\\contentsline \{section\}\{\\tocsection \{(?:\\[a-z]+name)?\s*\}\{([^}]*)\}\{(.*?)\}\}\{(\d+)\}\{/g)) tocPages.set(match[1], Number(match[3]));
for (const match of aux.matchAll(/\\contentsline \{part\}\{\\tocpart \{Part\}\{([IVX]+)\}\{(.*?)\}\}\{(\d+)\}/g)) tocPages.set(`Part ${match[1]}`, Number(match[3]));

const KINDS = { theorem: "Theorem", lemma: "Lemma", proposition: "Proposition", corollary: "Corollary", claim: "Claim", definition: "Definition", remark: "Remark", example: "Example", convention: "Convention" };
const clean = (text) => text.replace(/\$([^$]*)\$/g, (_, math) => math.replace(/\\[a-zA-Z]+\s*/g, (command) => ({ "\\zeta": "ζ", "\\ge": "≥", "\\le": "≤", "\\Re": "Re " }[command.trim()] ?? "")).replace(/[{}_^]/g, "")).replace(/\\[a-zA-Z]+\{([^{}]*)\}/g, "$1").replace(/~/g, " ").replace(/--/g, "–").replace(/[{}\\]/g, "").replace(/\s+/g, " ").trim();
const roman = ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII"];

const lines = tex.split("\n");
const parts = [{ id: "Opening", title: "Introduction and outline", page: 1 }];
const sections = [];
const nodes = [];
const edges = [];
const problems = [];
let part = "Opening", partCount = 0, sectionCount = 0, appendix = false, appendixCount = 0, counter = 0;
let section = null, current = null, lastStatement = null, proof = null, inBibliography = false;
const references = [];

const cited = (text) => [...text.matchAll(/\\cite(?:\[[^\]]*\])?\{([^}]+)\}/g)].flatMap((match) => match[1].split(",").map((key) => key.trim()));
const referred = (text) => [...text.matchAll(/\\(?:ref|eqref|autoref)\*?\{([^}]+)\}/g)].map((match) => match[1]);
const addEdges = (from, text, kind) => {
  for (const label of referred(text)) edges.push({ from, to: label, kind, raw: true });
  for (const key of cited(text)) edges.push({ from, to: `ref:${key}`, kind });
};

for (let index = 0; index < lines.length; index++) {
  const line = lines[index];
  if (/\\begin\{thebibliography\}/.test(line)) { inBibliography = true; continue; }
  if (inBibliography) {
    const item = line.match(/\\bibitem(?:\[([^\]]*)\])?\{([^}]+)\}/);
    if (item) references.push({ key: item[2], tag: item[1] ?? item[2], text: "" });
    else if (references.length && !/\\end\{thebibliography\}/.test(line)) references[references.length - 1].text += " " + line.trim();
    continue;
  }
  if (/^\\appendix\b/.test(line)) { appendix = true; part = "Appendix"; parts.push({ id: "Appendix", title: "Primes in short intervals", page: null }); continue; }
  const partMatch = line.match(/^\\part\{(.*?)\}/);
  if (partMatch) { partCount += 1; part = `Part ${roman[partCount]}`; parts.push({ id: part, title: clean(partMatch[1]), page: tocPages.get(part) ?? null }); continue; }
  const sectionMatch = line.match(/^\\section\{(.*?)\}(?:\\label\{([^}]+)\})?/);
  if (sectionMatch) {
    const number = appendix ? String.fromCharCode(65 + appendixCount++) : String(++sectionCount);
    counter = 0;
    section = { number, title: clean(sectionMatch[1]), part, text: [], page: tocPages.get(number) ?? (sectionMatch[2] ? labels.get(sectionMatch[2])?.page : null) ?? null, line: index + 1, label: sectionMatch[2] ?? null, statements: 0 };
    sections.push(section);
    continue;
  }
  if (section) section.text.push(line);
  const begin = line.match(/^\s*\\begin\{(theorem|lemma|proposition|corollary|claim|definition|remark|example|convention)\}(?:\[(.*)\])?/);
  if (begin && section) {
    counter += 1;
    // the optional name can contain brackets inside mathematics; take it up to the last "]" before any \label
    let name = begin[2] ?? "";
    name = name.replace(/\]\s*\\label\{[^}]*\}.*$/, "").replace(/\]\s*$/, "");
    current = { env: begin[1], kind: KINDS[begin[1]], computed: `${section.number}.${counter}`, title: clean(name), section: section.number, part, line: index + 1, label: null, body: [] };
    proof = null;
  }
  if (current) {
    current.body.push(line);
    // the statement's own label sits on its opening line or the line after; later labels belong to equations
    const label = current.body.length <= 2 ? line.match(/\\label\{([^}]+)\}/) : null;
    if (label && !current.label) current.label = label[1];
    if (new RegExp(`\\\\end\\{${current.env}\\}`).test(line)) {
      const known = current.label ? labels.get(current.label) : null;
      if (current.label && !known) problems.push(`label ${current.label} (line ${current.line}) is not in main.aux`);
      if (known && known.number !== current.computed) problems.push(`${current.kind} at line ${current.line}: counted ${current.computed}, main.aux says ${known.number}`);
      const id = current.label ?? `n:${current.computed}`;
      const node = { id, kind: current.kind, number: known?.number ?? current.computed, title: current.title, part: current.part, section: current.section, page: known?.page ?? null, line: current.line, labelled: Boolean(current.label) };
      nodes.push(node);
      section.statements += 1;
      addEdges(id, current.body.join("\n"), "statement");
      lastStatement = node;
      current = null;
    }
    continue;
  }
  const proofBegin = line.match(/\\begin\{proof\}(?:\[(.*)\])?/);
  if (proofBegin) {
    // "Proof of Theorem X from Theorem Y": X is what is proved, Y is something it uses
    const heading = proofBegin[1] ?? "";
    const [proved, from = ""] = heading.split(/\bfrom\b/);
    const named = referred(proved);
    const targets = named.length ? named : lastStatement ? [lastStatement.id] : [];
    proof = { targets, text: [from] };
  }
  if (proof) {
    proof.text.push(line.replace(/\\begin\{proof\}\[.*?\]\s*$/, ""));
    if (/\\end\{proof\}/.test(line)) {
      for (const target of proof.targets) addEdges(target, proof.text.join("\n"), "proof");
      proof = null;
    }
  }
}

// pages of unlabelled statements: the page of the nearest labelled statement before them in the same section
const byId = new Map(nodes.map((node) => [node.id, node]));
let lastPage = 1;
for (const node of nodes) { if (node.page) lastPage = node.page; else { node.page = Math.max(lastPage, sections.find((item) => item.number === node.section)?.page ?? lastPage); node.pageApprox = true; } }

// references become nodes of their own, so the map shows what each proof takes from outside the paper
const ownPapers = new Set(config.inputs.own.map((input) => input.key));
const usedReferences = new Set(edges.filter((edge) => edge.to.startsWith("ref:")).map((edge) => edge.to.slice(4)));
for (const reference of references) {
  reference.text = clean(reference.text);
  if (!usedReferences.has(reference.key)) continue;
  nodes.push({ id: `ref:${reference.key}`, kind: "Library input", number: reference.tag, title: reference.text.slice(0, 160), part: "References", section: ownPapers.has(reference.key) ? "OpenAI" : "Literature", page: labels.get("references")?.page ?? null, status: ownPapers.has(reference.key) ? "OpenAI" : "Literature", labelled: true });
}
parts.push({ id: "References", title: "What the proofs cite from outside the paper", page: null });

// resolve edges: a reference to an equation or a section counts for the statement that contains nothing of it, so drop those
const ids = new Set(nodes.map((node) => node.id));
const seen = new Set();
const finalEdges = [];
let unresolved = 0;
for (const edge of edges) {
  if (edge.from === edge.to || !ids.has(edge.from)) continue;
  if (!ids.has(edge.to)) { if (edge.raw && !labels.has(edge.to)) { unresolved += 1; problems.push(`reference to unknown label ${edge.to}`); } continue; }
  const key = `${edge.from}>${edge.to}>${edge.kind}`;
  if (seen.has(key)) continue;
  seen.add(key);
  finalEdges.push({ from: edge.from, to: edge.to, kind: edge.kind });
}
// what the paper's own outline says rests on what, where no proof environment says it
for (const edge of config.outline ?? []) {
  if (!ids.has(edge.from) || !ids.has(edge.to)) { problems.push(`outline edge ${edge.from} > ${edge.to} names an unknown statement`); continue; }
  if (!finalEdges.some((item) => item.from === edge.from && item.to === edge.to && item.kind !== "statement")) finalEdges.push({ from: edge.from, to: edge.to, kind: "outline", page: edge.page, where: edge.where });
}
// section by section: the statements of other sections that a section refers to, and the references it cites
const sectionOf = new Map(nodes.map((node) => [node.id, node.section]));
for (const item of sections) {
  const text = item.text.join("\n");
  item.refersTo = [...new Set(referred(text).filter((label) => sectionOf.has(label) && sectionOf.get(label) !== item.number))];
  item.cites = [...new Set(cited(text))];
  delete item.text;
}
for (const reference of references) reference.sections = sections.filter((item) => item.cites.includes(reference.key)).map((item) => item.number);
const uses = new Map(), usedBy = new Map();
for (const edge of finalEdges) {
  if (edge.kind === "statement") continue;
  (uses.get(edge.from) ?? uses.set(edge.from, []).get(edge.from)).push(edge.to);
  (usedBy.get(edge.to) ?? usedBy.set(edge.to, []).get(edge.to)).push(edge.from);
}
const depth = new Map(config.roots.map((id) => [id, 0]));
let frontier = [...config.roots];
while (frontier.length) {
  const next = [];
  for (const id of frontier) for (const to of uses.get(id) ?? []) if (!depth.has(to)) { depth.set(to, depth.get(id) + 1); next.push(to); }
  frontier = next;
}
for (const node of nodes) { node.depth = depth.has(node.id) ? depth.get(node.id) : null; node.uses = (uses.get(node.id) ?? []).length; node.usedBy = (usedBy.get(node.id) ?? []).length; node.chapter = ""; node.anchor = ""; }
for (const id of config.roots) if (!ids.has(id)) problems.push(`root ${id} is not a statement of the paper`);

// ---- the anchors the gallery names, against the paper
const anchorCheck = Object.entries(config.anchors).map(([label, expected]) => {
  const found = labels.get(label);
  const node = byId.get(label);
  const ok = Boolean(found) && found.number === expected.number && found.page === expected.page && (!expected.kind || node?.kind === expected.kind);
  if (!ok) problems.push(`anchor ${label}: the gallery says ${expected.kind ?? ""} ${expected.number}, page ${expected.page}; the paper has ${node?.kind ?? "?"} ${found?.number ?? "?"}, page ${found?.page ?? "?"}`);
  return { label, ...expected, ok };
});
const sectionCheck = config.route.flatMap((stage) => stage.steps).map((step) => {
  const found = sections.find((item) => item.number === step.section);
  const ok = Boolean(found) && found.page === step.page && found.title === step.title;
  if (!ok) problems.push(`route step §${step.section}: the gallery says "${step.title}", page ${step.page}; the paper has "${found?.title ?? "?"}", page ${found?.page ?? "?"}`);
  return { section: step.section, ok };
});
const missingSections = sections.filter((item) => !config.route.some((stage) => stage.steps.some((step) => step.section === item.number))).map((item) => item.number);
if (missingSections.length) problems.push(`sections with no route step: ${missingSections.join(", ")}`);

// ---- Lean pointers, when a copy of the files is present
const leanFolder = join(folder, "lean");
const lean = { present: existsSync(leanFolder), pointers: [], files: null, lines: null, axiomFiles: null, sorryFiles: null };
if (lean.present) {
  for (const pointer of config.lean.pointers) {
    const path = join(leanFolder, pointer.file);
    let ok = false, found = null;
    if (existsSync(path)) { const text = readFileSync(path, "utf8").split("\n"); found = (text[pointer.line - 1] ?? "").trim(); ok = found.includes(pointer.expect); }
    if (!ok) problems.push(`Lean pointer ${pointer.id}: ${pointer.file}:${pointer.line} does not read "${pointer.expect}"`);
    lean.pointers.push({ id: pointer.id, file: pointer.file, line: pointer.line, ok });
  }
  const library = join(leanFolder, config.lean.libraryFolder);
  if (existsSync(library)) {
    let files = 0, count = 0; const axiomFiles = [], sorryFiles = [];
    const walk = (dir) => { for (const name of readdirSync(dir)) { const path = join(dir, name); if (statSync(path).isDirectory()) walk(path); else if (name.endsWith(".lean")) { files += 1; const text = readFileSync(path, "utf8"); count += text.split("\n").length - (text.endsWith("\n") ? 1 : 0); const code = text.replace(/\/-[\s\S]*?-\//g, "").replace(/--.*$/gm, ""); if (/^\s*(?:private\s+|protected\s+)?axiom\s/m.test(code)) axiomFiles.push(path.slice(leanFolder.length + 1)); if (/\bsorry\b/.test(code)) sorryFiles.push(path.slice(leanFolder.length + 1)); } } };
    walk(library);
    Object.assign(lean, { files, lines: count, axiomFiles, sorryFiles });
    if (files !== config.lean.libraryFiles || count !== config.lean.libraryLines) problems.push(`Lean library: counted ${files} files and ${count} lines; the gallery says ${config.lean.libraryFiles} and ${config.lean.libraryLines}`);
    if (axiomFiles.length) problems.push(`Lean library declares axioms in ${axiomFiles.join(", ")}`);
    if (sorryFiles.length) problems.push(`Lean library uses sorry in ${sorryFiles.join(", ")}`);
  }
  for (const [name, expected] of Object.entries(config.lean.comparator)) {
    const path = join(leanFolder, "ComparatorChallenges", `${name}.json`);
    if (!existsSync(path)) { problems.push(`comparator configuration ${name}.json is missing`); continue; }
    const parsed = JSON.parse(readFileSync(path, "utf8"));
    if (JSON.stringify(parsed.permitted_axioms) !== JSON.stringify(config.lean.permittedAxioms)) problems.push(`${name}.json permits ${parsed.permitted_axioms.join(", ")}`);
    if (JSON.stringify(parsed.theorem_names) !== JSON.stringify(expected.theorems)) problems.push(`${name}.json names ${parsed.theorem_names.join(", ")}`);
  }
}

const statements = nodes.filter((node) => node.kind !== "Library input");
const kinds = {};
for (const node of statements) kinds[node.kind] = (kinds[node.kind] ?? 0) + 1;
const graph = { source: "openai", roots: config.roots, landmarks: config.landmarks, paperUrl: `${config.repository.url}/blob/${config.repository.commit}/${config.paper.path}`, parts, sections, nodes, edges: finalEdges, references: references.map((reference) => ({ key: reference.key, tag: reference.tag, text: reference.text, cited: usedReferences.has(reference.key), own: ownPapers.has(reference.key), sections: reference.sections })) };
writeFileSync(join(root, "src/generated/rh-museum/openai-graph.json"), JSON.stringify(graph));
const pdfPath = join(folder, "paper.pdf");
const check = {
  folder: folder.split(/[\\/]/).filter(Boolean).slice(-1)[0],
  sourceSha256: sha(tex), auxSha256: sha(aux), pdfSha256: existsSync(pdfPath) ? createHash("sha256").update(readFileSync(pdfPath)).digest("hex") : null,
  pages: config.paper?.pages ?? Math.max(...[...labels.values()].map((label) => label.page)),
  counts: { statements: statements.length, labelled: statements.filter((node) => node.labelled).length, kinds, proofs: (tex.match(/\\begin\{proof\}/g) ?? []).length, sections: sections.length, parts: parts.filter((item) => /^Part /.test(item.id)).length, references: references.length, referencesCited: usedReferences.size, edges: finalEdges.filter((edge) => edge.kind !== "statement").length, onRoute: nodes.filter((node) => node.depth !== null).length, displays: (tex.match(/\\begin\{(?:equation|align|alignat|multline)\*?\}|\\\[/g) ?? []).length, figures: (tex.match(/\\begin\{figure\}/g) ?? []).length, tables: (tex.match(/\\begin\{table\}/g) ?? []).length },
  anchors: anchorCheck, sections: sectionCheck, unresolved, lean, problems,
};
writeFileSync(join(root, "src/generated/rh-museum/openai-check.json"), JSON.stringify(check, null, 1) + "\n");
console.log(`OpenAI gallery: ${statements.length} statements (${Object.entries(kinds).map(([kind, count]) => `${count} ${kind}`).join(", ")}), ${check.counts.proofs} proofs, ${sections.length} sections in ${check.counts.parts} parts, ${check.counts.edges} dependencies, ${usedReferences.size} of ${references.length} references cited in statements or proofs, ${check.pages} pages. ${anchorCheck.length} anchors and ${sectionCheck.length} route steps checked. ${lean.present ? `${lean.pointers.length} Lean pointers checked.` : "No Lean files in the folder: pointers not checked."} ${problems.length} problem${problems.length === 1 ? "" : "s"}.`);
for (const problem of problems.slice(0, 40)) console.log("  - " + problem);
if (strict && problems.length) process.exit(1);
