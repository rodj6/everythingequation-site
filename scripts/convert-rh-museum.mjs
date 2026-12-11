#!/usr/bin/env node
/**
 * Riemann Hypothesis Museum: manuscript conversion.
 *
 *   node scripts/convert-rh-museum.mjs <manuscript-folder> [--strict] [--prune]
 *   npm run convert:rh-museum -- ../paper_v14 --strict --prune
 *
 * Reads a LaTeX manuscript folder (main.tex, its \input files, macros.tex,
 * main.aux and, when present, main.log and main.pdf) and regenerates, in one
 * pass, everything the museum takes from the paper:
 *
 *   content/rh-museum/reader/<slug>.html      chaptered reading edition (mathematics kept as TeX)
 *   src/generated/rh-museum/manuscript.json   chapters, numbers, pages, parts, bibliography, counts, source hash
 *   src/generated/rh-museum/refs.json         every \label resolved from main.aux, with source file and line
 *   src/generated/rh-museum/statements.json   every labelled statement, as an HTML fragment
 *   src/generated/rh-museum/extras.json       the manuscript's "In words" and "Used in" notes per statement
 *   src/generated/rh-museum/notation.json     the notation index, one entry per symbol
 *   src/generated/rh-museum/proof-graph.json  statements and the \ref edges between them
 *   src/generated/rh-museum/katex-macros.json the manuscript's own macros, for KaTeX
 *   public/rh-museum/data/search-index.json   search data for the reader
 *   public/publications/rh-museum/<pdfFile>   only when the release manifest offers the PDF
 *
 * Nothing here is typed by hand: theorem numbers and page numbers come from
 * main.aux, never from the script. The manuscript folder is read only.
 *
 * --strict  exit with an error on any KaTeX error, unresolved reference or number that disagrees with main.aux.
 * --prune   delete reader files this manuscript no longer produces (default: list them and leave them).
 */
import { createHash } from "node:crypto";
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, unlinkSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import katex from "katex";

const siteRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const flags = new Set(args.filter((arg) => arg.startsWith("--")));
const folderArg = args.find((arg) => !arg.startsWith("--"));
const manuscriptDir = resolve(folderArg ?? "");
if (!folderArg || !existsSync(join(manuscriptDir, "main.tex")) || !existsSync(join(manuscriptDir, "main.aux"))) {
  console.error("Usage: node scripts/convert-rh-museum.mjs <manuscript-folder> [--strict] [--prune]   (needs main.tex and main.aux)");
  process.exit(1);
}

const readerDir = join(siteRoot, "content", "rh-museum", "reader");
const generatedDir = join(siteRoot, "src", "generated", "rh-museum");
const publicDataDir = join(siteRoot, "public", "rh-museum", "data");
const releasePath = join(siteRoot, "src", "config", "rh-museum.release.json");
const readerRoute = "/riemann-hypothesis/reader";

/* ------------------------------------------------------------------ source */

const stripComments = (text) => text.replace(/(^|[^\\])%.*$/gm, "$1");
const sourceFiles = [];
const labelSource = new Map(); // \label or library tag -> { file, line } in the manuscript source
function readTex(name) {
  const file = name.endsWith(".tex") ? name : name + ".tex";
  const raw = readFileSync(join(manuscriptDir, file), "utf8");
  sourceFiles.push({ file, raw });
  const stripped = stripComments(raw);
  stripped.split("\n").forEach((line, index) => {
    for (const match of line.matchAll(/\\label\{([^}]+)\}/g)) if (!labelSource.has(match[1])) labelSource.set(match[1], { file, line: index + 1 });
    for (const match of line.matchAll(/\\hypertarget\{(lib:[^}]+)\}/g)) if (!labelSource.has(match[1])) labelSource.set(match[1], { file, line: index + 1 });
  });
  return stripped;
}
/** \input, expanded recursively (a section file may input a figure). */
function expandInputs(text, depth = 0) {
  if (depth > 4) return text;
  return text.replace(/\\input\{([^}]+)\}/g, (_, name) => "\n" + expandInputs(readTex(name), depth + 1) + "\n");
}

const mainTex = readTex("main.tex");
const macrosTex = existsSync(join(manuscriptDir, "macros.tex")) ? readTex("macros.tex") : "";

/** Balanced {...} starting at the first non-space character at or after i. */
function readGroup(s, i) {
  while (i < s.length && /\s/.test(s[i])) i++;
  if (s[i] !== "{") return null;
  let depth = 0;
  for (let j = i; j < s.length; j++) {
    const c = s[j];
    if (c === "\\") { j++; continue; }
    if (c === "{") depth++;
    else if (c === "}") { depth--; if (depth === 0) return { text: s.slice(i + 1, j), end: j + 1 }; }
  }
  throw new Error("Unbalanced group near: " + s.slice(i, i + 80));
}
function readOptional(s, i) {
  let k = i;
  while (k < s.length && /[ \t]/.test(s[k])) k++;
  if (s[k] !== "[") return null;
  let depth = 0, bracket = 0;
  for (let j = k; j < s.length; j++) {
    const c = s[j];
    if (c === "\\") { j++; continue; }
    if (c === "{") depth++;
    else if (c === "}") depth--;
    else if (c === "[" && depth === 0) bracket++;
    else if (c === "]" && depth === 0) { bracket--; if (bracket === 0) return { text: s.slice(k + 1, j), end: j + 1 }; }
  }
  return null;
}

/* ------------------------------------------------------------------ macros */

const katexMacros = {};
for (const match of macrosTex.matchAll(/\\(?:providecommand|newcommand|renewcommand)\s*\{(\\[A-Za-z]+)\}(\[(\d)\])?/g)) {
  // Macros with arguments (\libref, \partopener, \inwords, \usedin, ...) are text commands, converted below.
  if (match[2]) continue;
  const body = readGroup(macrosTex, match.index + match[0].length);
  if (!body) continue;
  katexMacros[match[1]] = body.text;
}

/* --------------------------------------------------------------------- aux */

const auxText = readFileSync(join(manuscriptDir, "main.aux"), "utf8");
const aux = new Map();
for (const match of auxText.matchAll(/\\newlabel\{([^}]+)\}/g)) {
  const outer = readGroup(auxText, match.index + match[0].length);
  if (!outer) continue;
  const number = readGroup(outer.text, 0);
  const page = readGroup(outer.text, number.end);
  const title = readGroup(outer.text, page.end);
  const anchor = readGroup(outer.text, title.end);
  aux.set(match[1], { number: number.text, page: Number(page.text), title: title.text, anchor: anchor ? anchor.text : "" });
}
let pageCount = Number((auxText.match(/\\@abspage@last\{(\d+)\}/) ?? [])[1] ?? 0);
if (existsSync(join(manuscriptDir, "main.log"))) {
  const log = readFileSync(join(manuscriptDir, "main.log"), "utf8").match(/Output written on [^\n]*?\((\d+) pages/);
  if (log) pageCount = Number(log[1]);
}
if (!pageCount) pageCount = Math.max(0, ...[...aux.values()].map((entry) => entry.page));

/* ------------------------------------------------------------ title, body */

const manuscriptTitleTex = (readGroup(mainTex, mainTex.indexOf("\\title") + 6) ?? { text: "" }).text;
const dateTex = mainTex.includes("\\date") ? (readGroup(mainTex, mainTex.indexOf("\\date") + 5) ?? { text: "" }).text : "";
const printedDoi = (dateTex.match(/doi\.org\/([^}\s]+)\}/) ?? [])[1] ?? "";
const printedCompanion = (dateTex.match(/\\url\{([^}]+)\}/) ?? [])[1] ?? "";
const bodyStart = mainTex.indexOf("\\begin{document}") + "\\begin{document}".length;
const bodyEnd = mainTex.indexOf("\\end{document}");
let body = expandInputs(mainTex.slice(bodyStart, bodyEnd));
const abstractMatch = body.match(/\\begin\{abstract\}([\s\S]*?)\\end\{abstract\}/);
const abstractTex = abstractMatch ? abstractMatch[1].trim() : "";
const bibliographyStart = body.indexOf("\\begin{thebibliography}");
const bibliographyTex = bibliographyStart >= 0 ? body.slice(bibliographyStart, body.indexOf("\\end{thebibliography}")) : "";
let mainBody = bibliographyStart >= 0 ? body.slice(0, bibliographyStart) : body;

/** Rewrite a text macro with brace arguments, wherever it occurs. */
function rewriteMacro(text, name, arity, build) {
  const token = "\\" + name;
  let out = "", i = 0;
  while (true) {
    const at = text.indexOf(token, i);
    if (at < 0) { out += text.slice(i); break; }
    if (/[A-Za-z]/.test(text[at + token.length] ?? "")) { out += text.slice(i, at + token.length); i = at + token.length; continue; }
    const groups = [];
    let k = at + token.length;
    for (let n = 0; n < arity; n++) { const g = readGroup(text, k); if (!g) break; groups.push(g.text); k = g.end; }
    if (groups.length !== arity) { out += text.slice(i, at + token.length); i = at + token.length; continue; }
    out += text.slice(i, at) + build(groups);
    i = k;
  }
  return out;
}
// The manuscript's own reading aids become block environments of the reader.
mainBody = rewriteMacro(mainBody, "inwords", 1, ([text]) => "\n\n\\begin{rhinwords}" + text + "\\end{rhinwords}\n\n");
mainBody = rewriteMacro(mainBody, "usedin", 1, ([text]) => "\n\n\\begin{rhusedin}" + text + "\\end{rhusedin}\n\n");
mainBody = rewriteMacro(mainBody, "partcloser", 1, ([text]) => "\n\n\\begin{rhpartcloser}" + text + "\\end{rhpartcloser}\n\n");
// A part opener is printed before the first section of its part: move it to the top of that section.
{
  const openers = [];
  mainBody = rewriteMacro(mainBody, "partopener", 2, ([title, text]) => { openers.push({ title, text }); return "\u0001" + (openers.length - 1) + "\u0001"; });
  for (let n = openers.length - 1; n >= 0; n--) {
    const marker = "\u0001" + n + "\u0001";
    const at = mainBody.indexOf(marker);
    const block = "\n\n\\begin{rhpartopener}{" + openers[n].title + "}" + openers[n].text + "\\end{rhpartopener}\n\n";
    const next = /\\section\s*\{/g; next.lastIndex = at;
    const heading = next.exec(mainBody);
    if (!heading) { mainBody = mainBody.replace(marker, block); continue; }
    let end = readGroup(mainBody, heading.index + heading[0].length - 1).end;
    const labels = /^\s*(?:\\label\{[^}]+\}\s*)+/.exec(mainBody.slice(end));
    if (labels) end += labels[0].length;
    mainBody = mainBody.slice(0, at) + mainBody.slice(at + marker.length, end) + block + mainBody.slice(end);
  }
}
mainBody = mainBody.replace(/\\tableofcontents|\\maketitle/g, "").replace(/\\begin\{abstract\}[\s\S]*?\\end\{abstract\}/, "");
const appendixAt = mainBody.indexOf("\\appendix");

/* --------------------------------------------------------- text utilities */

const escapeHtml = (text) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const anchorId = (label) => label.replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "");
const slugify = (text) => text.toLowerCase().replace(/&[a-z]+;/g, " ").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 72).replace(/-$/, "");

const accentMap = {
  "'": { a: "á", e: "é", i: "í", o: "ó", u: "ú", y: "ý", A: "Á", E: "É", I: "Í", O: "Ó", U: "Ú", c: "ć", n: "ń", s: "ś", z: "ź" },
  "`": { a: "à", e: "è", i: "ì", o: "ò", u: "ù", A: "À", E: "È" },
  '"': { a: "ä", e: "ë", i: "ï", o: "ö", u: "ü", A: "Ä", O: "Ö", U: "Ü" },
  "^": { a: "â", e: "ê", i: "î", o: "ô", u: "û" },
  "~": { n: "ñ", a: "ã", o: "õ" },
  "=": { a: "ā", e: "ē", i: "ī", o: "ō", u: "ū" },
  v: { s: "š", c: "č", z: "ž", r: "ř", e: "ě", S: "Š", C: "Č", Z: "Ž" },
  c: { c: "ç", C: "Ç", s: "ş" },
  H: { o: "ő", u: "ű" },
};

const theoremKinds = {
  theorem: "Theorem", proposition: "Proposition", lemma: "Lemma", corollary: "Corollary", definition: "Definition", remark: "Remark",
  // Statements with their own fixed numbers (6.15a, 6.15b, B.13.n): the number is read from main.aux.
  auxlemma: "Lemma", auxproposition: "Proposition", bthirteenlem: "Lemma", bthirteenprop: "Proposition", bthirteencor: "Corollary",
};
const ownNumbered = new Set(["auxlemma", "auxproposition", "bthirteenlem", "bthirteenprop", "bthirteencor"]);
const kindPrefix = { thm: "Theorem", prop: "Proposition", lem: "Lemma", cor: "Corollary", def: "Definition", rem: "Remark", eq: "Equation", sec: "Section", sub: "Section", app: "Appendix", appA: "Appendix", appB: "Appendix", tab: "Table", fig: "Figure" };

/* ---------------------------------------------------------------- state */

const report = { katexErrors: [], numberMismatches: [], unresolvedRefs: new Set(), unknownCommands: new Map(), unknownEnvironments: new Map() };
const refs = {};            // label -> resolved reference
const statements = {};      // label -> html fragment of the statement
const extras = {};          // label -> { inWords, usedIn }
const notation = [];        // the notation index
const partNotes = {};       // part id -> { opener, closer }
const graphNodes = new Map();
const graphEdges = new Map();
const chapters = [];
const bibliography = [];
let context = null;         // { chapter, section key, counters, current statement / proof target }

const sourceOf = (label) => labelSource.get(label) ?? null;

function addEdge(from, to, kind) {
  if (!from || !to || from === to) return;
  const key = from + "\u0000" + to;
  const previous = graphEdges.get(key);
  if (!previous || (previous === "statement" && kind === "proof")) graphEdges.set(key, kind);
}
function noteReference(label) {
  if (!context || context.noEdges) return;
  if (context.proofTarget) addEdge(context.proofTarget, label, "proof");
  else if (context.statement) addEdge(context.statement, label, "statement");
  else if (context.libraryRow) addEdge(context.libraryRow, label, "discharge");
}

/* ------------------------------------------------------------------ math */

const mathCache = new Map();
function checkMath(tex, display) {
  const key = (display ? "D" : "I") + tex;
  if (mathCache.has(key)) return;
  mathCache.set(key, true);
  try {
    katex.renderToString(tex, { displayMode: display, throwOnError: true, strict: "ignore", trust: false, macros: { ...katexMacros } });
  } catch (error) {
    report.katexErrors.push({ chapter: context?.chapter?.slug ?? "", tex: tex.slice(0, 240), error: String(error.message).slice(0, 200) });
  }
}

/** References and labels that sit inside mathematics. */
function prepareMath(tex, display) {
  const anchors = [];
  let out = tex.replace(/\\qedhere/g, "");
  const hasTag = /\\tag\s*\{/.test(out);
  out = out.replace(/\\label\{([^}]+)\}/g, (_, label) => {
    const entry = aux.get(label);
    anchors.push(label);
    // An equation that sets its own \tag keeps it; otherwise the number comes from main.aux.
    return entry && display && !hasTag ? "\\tag{" + entry.number + "}" : "";
  });
  out = out.replace(/\\eqref\{([^}]+)\}/g, (_, label) => { noteReference(label); const e = aux.get(label); if (!e) report.unresolvedRefs.add(label); return "\\text{(" + (e ? e.number : "?") + ")}"; });
  out = out.replace(/\\ref\*?\{([^}]+)\}/g, (_, label) => { noteReference(label); const e = aux.get(label); if (!e) report.unresolvedRefs.add(label); return "\\text{" + (e ? e.number : "?") + "}"; });
  out = out.replace(/\\libref\{([^}]+)\}/g, (_, tag) => { noteReference("lib:" + tag); return "\\text{(" + tag + ")}"; });
  out = out.replace(/\\textup\{/g, "\\text{").replace(/\\leavevmode/g, "").replace(/\\allowbreak/g, "");
  return { tex: out.trim(), anchors };
}
function mathHtml(tex, display) {
  const prepared = prepareMath(tex, display);
  checkMath(prepared.tex, display);
  const anchors = prepared.anchors.map((label) => {
    registerEquation(label);
    return '<span class="rhm-anchor" id="' + anchorId(label) + '"></span>';
  }).join("");
  return anchors + (display ? '<rh-d>' : '<rh-m>') + escapeHtml(prepared.tex) + (display ? "</rh-d>" : "</rh-m>");
}
function registerEquation(label) {
  const entry = aux.get(label);
  if (!entry || !context?.chapter) return;
  refs[label] = { kind: "Equation", number: entry.number, text: "(" + entry.number + ")", page: entry.page, chapter: context.chapter.slug, anchor: anchorId(label), href: readerRoute + "/" + context.chapter.slug + "#" + anchorId(label), source: sourceOf(label) };
}

/** A label that is not the first thing in a statement, section or equation (an item, a remark in running text). */
function registerLooseLabel(label) {
  const entry = aux.get(label);
  if (!entry || !context?.chapter || refs[label]) return;
  const prefix = label.split(":")[0];
  const kind = /^theorem\./.test(entry.anchor) ? (kindPrefix[prefix] ?? "Statement") : /^equation\./.test(entry.anchor) ? "Equation" : /^Item\./.test(entry.anchor) ? "Item" : (kindPrefix[prefix] ?? "Item");
  refs[label] = { kind, number: entry.number, text: kind === "Equation" ? "(" + entry.number + ")" : kind + " " + entry.number, page: entry.page, chapter: context.chapter.slug, anchor: anchorId(label), href: readerRoute + "/" + context.chapter.slug + "#" + anchorId(label), source: sourceOf(label) };
}

const displayEnvironments = new Set(["equation", "equation*", "align", "align*", "multline", "multline*", "gather", "gather*"]);
function displayEnvironmentHtml(name, inner) {
  const starless = name.replace("*", "");
  let tex = inner.trim();
  if (starless === "align") tex = "\\begin{aligned}" + tex.replace(/\\notag|\\nonumber/g, "") + "\\end{aligned}";
  else if (starless === "gather") tex = "\\begin{gathered}" + tex + "\\end{gathered}";
  else if (starless === "multline") {
    const rows = tex.split(/\\\\(?:\[[^\]]*\])?/).map((row) => row.trim()).filter(Boolean);
    tex = "\\begin{aligned}" + rows.map((row, index) => (index === 0 ? "&" : "&\\qquad ") + row).join("\\\\") + "\\end{aligned}";
  }
  // A label may sit anywhere inside; move every tag outside the inner environment.
  const labels = [...tex.matchAll(/\\label\{([^}]+)\}/g)].map((m) => m[1]);
  if (labels.length > 1) {
    // Several numbered rows: print each number at the end of its own row.
    tex = tex.replace(/\\label\{([^}]+)\}/g, (_, label) => { const e = aux.get(label); return e ? "\\qquad\\text{(" + e.number + ")}" : ""; });
    return labels.map((label) => { registerEquation(label); return '<span class="rhm-anchor" id="' + anchorId(label) + '"></span>'; }).join("") + mathHtml(tex, true);
  }
  const tags = [...tex.matchAll(/\\tag\s*\{([^}]*)\}/g)].map((m) => m[0]);
  if ((labels.length || tags.length) && tex.startsWith("\\begin{")) {
    tex = tex.replace(/\\label\{[^}]+\}/g, "").replace(/\\tag\s*\{[^}]*\}/g, "") + tags.slice(0, 1).join("") + labels.map((label) => "\\label{" + label + "}").join("");
  }
  return mathHtml(tex, true);
}

/* ---------------------------------------------------------------- inline */

function referenceHtml(label, wrap) {
  noteReference(label);
  const entry = aux.get(label);
  if (!entry) { report.unresolvedRefs.add(label); return "<span class=\"rhm-missing\">?</span>"; }
  const text = wrap ? "(" + entry.number + ")" : entry.number;
  return '<a class="rhm-ref" data-ref="' + escapeHtml(label) + '" href="#">' + escapeHtml(text) + "</a>";
}

function inline(s) {
  let out = "";
  let i = 0;
  const n = s.length;
  while (i < n) {
    const c = s[i];
    if (c === "$") {
      const double = s[i + 1] === "$";
      let j = i + (double ? 2 : 1), depth = 0;
      for (; j < n; j++) {
        const d = s[j];
        if (d === "\\") { j++; continue; }
        if (d === "{") depth++;
        else if (d === "}") depth--;
        else if (d === "$" && depth <= 0) break;
      }
      out += mathHtml(s.slice(i + (double ? 2 : 1), j), double);
      i = j + (double ? 2 : 1);
      continue;
    }
    if (c === "\\") {
      const next = s[i + 1];
      if (next === "[") {
        const close = s.indexOf("\\]", i + 2);
        out += mathHtml(s.slice(i + 2, close), true);
        i = close + 2;
        continue;
      }
      if (next === "(") {
        const close = s.indexOf("\\)", i + 2);
        out += mathHtml(s.slice(i + 2, close), false);
        i = close + 2;
        continue;
      }
      if (next === "\\") { out += "<br>"; i += 2; const opt = readOptional(s, i); if (opt && /^-?[\d.]+(pt|em|ex)$/.test(opt.text)) i = opt.end; continue; }
      if (next === " " || next === "\n") { out += " "; i += 2; continue; }
      if ("&_#%{}$".includes(next)) { out += escapeHtml(next); i += 2; continue; }
      if (next === ",") { out += "\u2009"; i += 2; continue; }
      if (next === "-" || next === "/") { i += 2; continue; }
      if (accentMap[next] && !/[A-Za-z]/.test(next)) {
        let k = i + 2, letter;
        if (s[k] === "{") { const g = readGroup(s, k); letter = g.text.replace("\\i", "i"); k = g.end; } else { letter = s[k]; k++; }
        out += accentMap[next][letter] ?? letter;
        i = k;
        continue;
      }
      const nameMatch = /^[A-Za-z]+\*?/.exec(s.slice(i + 1, i + 40));
      if (!nameMatch) { out += escapeHtml(next ?? ""); i += 2; continue; }
      const name = nameMatch[0];
      let k = i + 1 + name.length;
      const group = () => { const g = readGroup(s, k); if (!g) return ""; k = g.end; return g.text; };
      const skipSpace = () => { while (k < n && s[k] === " ") k++; };
      switch (name) {
        case "begin": {
          const env = group();
          const endToken = "\\end{" + env + "}";
          const close = s.indexOf(endToken, k);
          if (displayEnvironments.has(env)) { out += displayEnvironmentHtml(env, s.slice(k, close)); k = close + endToken.length; break; }
          report.unknownEnvironments.set(env, (report.unknownEnvironments.get(env) ?? 0) + 1);
          out += inline(s.slice(k, close)); k = close + endToken.length; break;
        }
        case "emph": case "textit": out += "<em>" + inline(group()) + "</em>"; break;
        case "textbf": out += "<strong>" + inline(group()) + "</strong>"; break;
        case "textup": case "textrm": case "mbox": case "text": out += inline(group()); break;
        case "texttt": out += "<code>" + inline(group()) + "</code>"; break;
        case "textsc": out += '<span class="rhm-sc">' + inline(group()) + "</span>"; break;
        case "textcolor": group(); out += inline(group()); break;
        case "S": out += "§"; skipSpace(); break;
        case "oe": out += "œ"; skipSpace(); break;
        case "ss": out += "ß"; skipSpace(); break;
        case "o": out += "ø"; skipSpace(); break;
        case "l": out += "ł"; skipSpace(); break;
        case "i": out += "i"; break;
        case "ldots": case "dots": out += "…"; break;
        case "ref": out += referenceHtml(group(), false); break;
        case "ref*": { const label = group(); noteReference(label); const e = aux.get(label); if (!e) report.unresolvedRefs.add(label); out += escapeHtml(e ? e.number : "?"); break; }
        case "eqref": out += referenceHtml(group(), true); break;
        case "pageref": {
          // A page pointer, not a dependency: it draws no edge on the proof map.
          const label = group(); const e = aux.get(label);
          if (!e) { report.unresolvedRefs.add(label); out += "?"; break; }
          out += '<a class="rhm-ref rhm-pageref" data-ref="' + escapeHtml(label) + '" href="#">' + e.page + "</a>";
          break;
        }
        case "hyperref": {
          const opt = readOptional(s, k); if (opt) k = opt.end;
          const text = group();
          if (!opt) { out += inline(text); break; }
          noteReference(opt.text);
          if (!aux.get(opt.text)) report.unresolvedRefs.add(opt.text);
          const previous = context?.noEdges; if (context) context.noEdges = true;
          const inner = inline(text).replace(/<a class="rhm-ref"[^>]*>([\s\S]*?)<\/a>/g, "$1");
          if (context) context.noEdges = previous;
          out += '<a class="rhm-ref rhm-ref-text" data-ref="' + escapeHtml(opt.text) + '" href="#">' + inner + "</a>";
          break;
        }
        case "label": {
          const label = group();
          if (context?.pendingCluster) { context.pendingCluster = false; context.clusterLabel = label; }
          else registerLooseLabel(label);
          out += '<span class="rhm-anchor" id="' + anchorId(label) + '"></span>';
          break;
        }
        case "v": case "c": case "H": { const letter = group(); out += (accentMap[name][letter] ?? letter); break; }
        case "libref": { const tag = group(); noteReference("lib:" + tag); out += '<a class="rhm-lib" data-ref="lib:' + escapeHtml(tag) + '" href="#">(' + escapeHtml(tag) + ")</a>"; break; }
        case "hypertarget": { const target = group(); const text = group(); out += '<span class="rhm-target" id="' + anchorId(target) + '">' + inline(text) + "</span>"; break; }
        case "hyperlink": { const target = group(); const text = group(); out += '<a class="rhm-lib" data-ref="' + escapeHtml(target) + '" href="#">' + inline(text) + "</a>"; break; }
        case "cite": {
          const opt = readOptional(s, k); if (opt) k = opt.end;
          const keys = group().split(",").map((key) => key.trim());
          out += "[" + keys.map((key) => '<a class="rhm-cite" href="' + readerRoute + "/references#bib-" + anchorId(key) + '">' + escapeHtml(key) + "</a>").join(", ") + (opt ? ", " + inline(opt.text) : "") + "]";
          break;
        }
        case "url": { const url = group(); out += '<a href="' + escapeHtml(url) + '" rel="noopener noreferrer">' + escapeHtml(url) + "</a>"; break; }
        case "href": { const url = group(); const text = group(); out += '<a href="' + escapeHtml(url) + '" rel="noopener noreferrer">' + inline(text) + "</a>"; break; }
        case "texorpdfstring": { const tex = group(); group(); out += inline(tex); break; }
        case "paragraph": case "paragraph*": out += '<strong class="rhm-run-in">' + inline(group()) + "</strong> "; break;
        case "footnote": out += ' <span class="rhm-footnote">(' + inline(group()) + ")</span>"; break;
        case "multicolumn": { group(); group(); out += inline(group()); break; }
        case "caption": out += '<span class="rhm-caption-text">' + inline(group()) + "</span>"; break;
        case "itemsep": case "parskip": case "topsep": case "vspace": case "hspace": {
          const g = s[k] === "{" ? readGroup(s, k) : null;
          if (g) k = g.end; else { const dim = /^\s*-?[\d.]+\s*(pt|em|ex|mm|cm)/.exec(s.slice(k, k + 16)); if (dim) k += dim[0].length; }
          break;
        }
        case "setlength": case "renewcommand": case "setcounter": case "addtocounter": group(); group(); break;
        case "addcontentsline": group(); group(); group(); break;
        case "linespread": group(); break;
        case "refstepcounter": {
          // \refstepcounter{theorem}\label{...}: a numbered heading for a cluster of statements (B.13).
          if (group() === "theorem" && context) { context.theoremCounter++; context.pendingCluster = true; }
          break;
        }
        case "leavevmode": case "noindent": case "medskip": case "smallskip": case "bigskip": case "footnotesize": case "small": case "normalsize": case "scriptsize": case "selectfont":
        case "raggedright": case "arraybackslash": case "centering": case "sloppy": case "par": case "newpage": case "clearpage": case "qed": case "qedhere": case "quad": case "qquad": case "appendix": case "maketitle": case "tableofcontents":
        case "phantomsection": case "goodbreak": case "allowbreak": case "relax":
          skipSpace(); break;
        case "toprule": case "midrule": case "bottomrule": case "endhead": case "endfirsthead": case "endfoot": case "endlastfoot": case "hline": break;
        default:
          report.unknownCommands.set(name, (report.unknownCommands.get(name) ?? 0) + 1);
      }
      i = k;
      continue;
    }
    if (c === "~") { out += "\u00a0"; i++; continue; }
    if (c === "-" && s[i + 1] === "-") { if (s[i + 2] === "-") { out += "\u2014"; i += 3; } else { out += "\u2013"; i += 2; } continue; }
    if (c === "`") { if (s[i + 1] === "`") { out += "\u201c"; i += 2; } else { out += "\u2018"; i++; } continue; }
    if (c === "'") { if (s[i + 1] === "'") { out += "\u201d"; i += 2; } else { out += "\u2019"; i++; } continue; }
    if (c === "{" || c === "}") { i++; continue; }
    out += c === "<" ? "&lt;" : c === ">" ? "&gt;" : c === "&" ? "&amp;" : c;
    i++;
  }
  return out;
}

/* ---------------------------------------------------------------- blocks */

const listEnvironments = ["enumerate", "itemize", "description"];
const blockEnvironments = new Set([...Object.keys(theoremKinds), "proof", ...listEnvironments, "longtable", "abstract", "quote", "center", "figure", "rhinwords", "rhusedin", "rhpartopener", "rhpartcloser"]);

function findEnvironmentEnd(s, env, from) {
  const open = "\\begin{" + env + "}", close = "\\end{" + env + "}";
  let depth = 1, i = from;
  while (depth > 0) {
    const nextClose = s.indexOf(close, i);
    if (nextClose < 0) throw new Error("Missing " + close);
    const nextOpen = s.indexOf(open, i);
    if (nextOpen >= 0 && nextOpen < nextClose) { depth++; i = nextOpen + open.length; }
    else { depth--; i = nextClose + close.length; if (depth === 0) return nextClose; }
  }
  return -1;
}

function paragraphs(text) {
  return text.split(/\n\s*\n/).map((part) => part.trim()).filter(Boolean).map((part) => {
    const html = inline(part).trim();
    if (context?.clusterLabel) registerCluster(context.clusterLabel, html);
    return html ? "<p>" + html + "</p>" : "";
  }).join("\n");
}
/** A numbered cluster heading: the paragraph that carries the label is its statement. */
function registerCluster(label, html) {
  context.clusterLabel = null;
  const entry = aux.get(label);
  if (!entry) return;
  const computed = context.sectionNumber + "." + context.theoremCounter;
  if (entry.number !== computed) report.numberMismatches.push({ label, aux: entry.number, computed });
  const title = htmlToPlain((html.match(/<strong>([\s\S]*?)<\/strong>/) ?? ["", ""])[1]).replace(/\.$/, "");
  const id = anchorId(label);
  refs[label] = { kind: "Cluster", number: entry.number, text: "Cluster " + entry.number, name: title, page: entry.page, chapter: context.chapter.slug, anchor: id, href: readerRoute + "/" + context.chapter.slug + "#" + id, source: sourceOf(label) };
  statements[label] = "<p>" + html + "</p>";
  graphNodes.set(label, { id: label, kind: "Cluster", number: entry.number, title, chapter: context.chapter.slug, anchor: id, part: context.chapter.part, section: context.sectionKey, page: entry.page, source: sourceOf(label) });
  context.chapter.statements.push({ label, kind: "Cluster", number: entry.number, title });
}

function listHtml(env, inner) {
  // Split on top-level \item.
  const items = [];
  let depth = 0, i = 0;
  const marks = [];
  while (i < inner.length) {
    if (listEnvironments.some((name) => inner.startsWith("\\begin{" + name + "}", i))) depth++;
    else if (listEnvironments.some((name) => inner.startsWith("\\end{" + name + "}", i))) depth--;
    else if (depth === 0 && inner.startsWith("\\item", i) && !/[A-Za-z]/.test(inner[i + 5] ?? "")) marks.push(i);
    i++;
  }
  for (let m = 0; m < marks.length; m++) {
    let at = marks[m] + 5;
    const opt = readOptional(inner, at);
    let label = null;
    if (opt) { label = opt.text; at = opt.end; }
    items.push({ label, text: inner.slice(at, m + 1 < marks.length ? marks[m + 1] : inner.length) });
  }
  const custom = items.some((item) => item.label !== null);
  const tag = env === "enumerate" && !custom ? "ol" : "ul";
  return "<" + tag + ' class="rhm-list' + (custom ? " rhm-list-custom" : "") + (env === "description" ? " rhm-list-description" : "") + '">' + items.map((item) =>
    "<li>" + (item.label !== null ? '<span class="rhm-item-label">' + inline(item.label) + "</span> " : "") + '<div class="rhm-item-body">' + blocks(item.text) + "</div></li>").join("") + "</" + tag + ">";
}

/** Rows and cells of a longtable body: split on \\ and & outside braces and mathematics. */
function tableRows(text) {
  const rows = [];
  let depth = 0, math = false, cell = "", row = [];
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (c === "\\" && text[i + 1] === "\\" && depth === 0 && !math) { row.push(cell); rows.push(row); row = []; cell = ""; i++; continue; }
    if (c === "\\") { cell += c + (text[i + 1] ?? ""); i++; continue; }
    if (c === "{") depth++;
    else if (c === "}") depth--;
    else if (c === "$") math = !math;
    else if (c === "&" && depth === 0 && !math) { row.push(cell); cell = ""; continue; }
    cell += c;
  }
  if (cell.trim() || row.length) { row.push(cell); rows.push(row); }
  return rows;
}
const stripRules = (text) => text.replace(/\\(toprule|midrule|bottomrule|endfirsthead|endhead|endfoot|endlastfoot|hline)\b/g, "");

function libraryTable(inner) {
  // Rows of the per-fact register: tag & [status &] statement & call sites & discharge \\
  const afterHead = inner.includes("\\endfoot") ? inner.slice(inner.indexOf("\\endfoot") + 8) : inner;
  const rows = tableRows(stripRules(afterHead)).filter((cells) => cells.length >= 4 && /\\hypertarget\{lib:/.test(cells[0]));
  const withStatus = rows.some((cells) => cells.length >= 5);
  const htmlRows = rows.map((cells) => {
    const tagMatch = cells[0].match(/\\hypertarget\{lib:([^}]+)\}/);
    const tag = tagMatch[1];
    const id = "lib:" + tag;
    const [statusTex, statementTex, callsTex, dischargeTex] = withStatus ? cells.slice(1, 5) : ["", ...cells.slice(1, 4)];
    const status = plainText(statusTex);
    const previous = context.libraryRow;
    context.libraryRow = id;
    graphNodes.set(id, { id, kind: "Library input", number: tag, title: plainText(statementTex).slice(0, 220), chapter: context.chapter.slug, anchor: anchorId(id), part: context.chapter.part, section: context.sectionKey, page: null, status, published: /Published:/.test(dischargeTex), source: sourceOf(id) });
    refs[id] = { kind: "Library input", number: tag, text: "(" + tag + ")", name: status, page: (aux.get("appB:lookup") ?? {}).page ?? null, chapter: context.chapter.slug, anchor: anchorId(id), href: readerRoute + "/" + context.chapter.slug + "#" + anchorId(id), source: sourceOf(id) };
    const first = inline(cells[0].trim());
    const statement = inline(statementTex.trim());
    // Call sites point back at the library row; they are consumers, not dependencies.
    context.libraryRow = null;
    const calls = inline(callsTex.trim());
    context.libraryRow = id;
    const discharge = inline(dischargeTex.trim());
    context.libraryRow = previous;
    statements[id] = "<p>" + statement + "</p>";
    extras[id] = { ...(extras[id] ?? {}), status, calls, discharge };
    return "<tr><th scope=\"row\">" + first + "</th>" + (withStatus ? '<td class="rhm-register-status" data-status="' + escapeHtml(status.toLowerCase()) + '">' + escapeHtml(status) + "</td>" : "") + "<td>" + statement + "</td><td>" + calls + "</td><td>" + discharge + "</td></tr>";
  });
  return '<div class="rhm-table-wrap"><table class="rhm-register"><thead><tr><th scope="col">Tag</th>' + (withStatus ? '<th scope="col">Status</th>' : "") + '<th scope="col">Exact statement and hypotheses</th><th scope="col">Call sites and hypothesis check</th><th scope="col">Discharge</th></tr></thead><tbody>' + htmlRows.join("\n") + "</tbody></table></div>";
}

/** Any other longtable: the master table of parameters, the notation index. */
function genericTable(inner) {
  let text = inner;
  const spec = readGroup(text, 0);
  if (spec) text = text.slice(spec.end);
  let caption = "", label = null;
  const captionAt = text.indexOf("\\caption");
  if (captionAt >= 0) {
    const group = readGroup(text, captionAt + 8);
    caption = group.text;
    let end = group.end;
    const labelMatch = /^\s*\\label\{([^}]+)\}/.exec(text.slice(end));
    if (labelMatch) { label = labelMatch[1]; end += labelMatch[0].length; }
    const breakMatch = /^\s*\\\\/.exec(text.slice(end));
    if (breakMatch) end += breakMatch[0].length;
    text = text.slice(0, captionAt) + text.slice(end);
  }
  const headStart = text.indexOf("\\toprule");
  const headEnd = text.indexOf("\\midrule", headStart);
  const header = headStart >= 0 && headEnd > headStart ? tableRows(text.slice(headStart + 8, headEnd))[0].map((cell) => cell.trim()) : [];
  const bodyAt = text.includes("\\endfoot") ? text.indexOf("\\endfoot") + 8 : text.includes("\\endhead") ? text.indexOf("\\endhead") + 8 : headEnd + 8;
  const rows = tableRows(stripRules(text.slice(bodyAt))).map((cells) => cells.map((cell) => cell.trim())).filter((cells) => cells.some(Boolean));
  // A two-up table (the same three headings twice) is folded to one entry per row.
  const half = header.length / 2;
  const twoUp = header.length >= 4 && header.length % 2 === 0 && header.slice(0, half).join("|") === header.slice(half).join("|");
  const columns = twoUp ? header.slice(0, half) : header;
  const isNotation = twoUp && /symbol/i.test(columns[0] ?? "");
  let group = "";
  const out = [];
  const anchor = label ? anchorId(label) : "";
  if (label) {
    const entry = aux.get(label);
    refs[label] = { kind: "Table", number: entry ? entry.number : "", text: "Table " + (entry ? entry.number : ""), name: plainText(caption), page: entry ? entry.page : null, chapter: context.chapter.slug, anchor, href: readerRoute + "/" + context.chapter.slug + "#" + anchor, source: sourceOf(label) };
  }
  for (const cells of rows) {
    const span = /^\\multicolumn\{\d+\}/.exec(cells[0] ?? "");
    if (span && cells.length === 1) {
      const groups = []; let k = span.index + 12;
      for (let n = 0; n < 3; n++) { const g = readGroup(cells[0], k); groups.push(g.text); k = g.end; }
      group = plainText(groups[2]);
      out.push('<tr class="rhm-table-group"><th colspan="' + columns.length + '" scope="colgroup">' + inline(groups[2]) + "</th></tr>");
      continue;
    }
    const parts = twoUp ? [cells.slice(0, half), cells.slice(half)] : [cells];
    for (const part of parts) {
      if (!part.some((cell) => cell && cell.trim())) continue;
      const html = part.map((cell) => inline(cell ?? ""));
      if (isNotation) notation.push({ symbol: html[0], meaning: html[1], where: html[2], group, plainSymbol: plainText(part[0] ?? ""), plainMeaning: plainText(part[1] ?? "") });
      out.push("<tr>" + html.map((cell, index) => (index === 0 ? '<th scope="row">' + cell + "</th>" : "<td>" + cell + "</td>")).join("") + "</tr>");
    }
  }
  return '<div class="rhm-table-wrap"' + (anchor ? ' id="' + anchor + '"' : "") + '><table class="rhm-register rhm-register-plain' + (isNotation ? " rhm-notation" : "") + '">' +
    (caption ? "<caption>" + (label && aux.get(label) ? "<strong>Table " + aux.get(label).number + ".</strong> " : "") + inline(caption) + "</caption>" : "") +
    "<thead><tr>" + columns.map((cell) => '<th scope="col">' + inline(cell) + "</th>").join("") + "</tr></thead><tbody>" + out.join("\n") + "</tbody></table></div>";
}

/** The curated proof map (a TikZ figure in the manuscript) redrawn as a grid of linked boxes. */
function figureHtml(inner) {
  const captionAt = inner.indexOf("\\caption");
  const caption = captionAt >= 0 ? readGroup(inner, captionAt + 8).text : "";
  const label = (inner.match(/\\label\{([^}]+)\}/) ?? [])[1] ?? null;
  const entry = label ? aux.get(label) : null;
  const anchor = label ? anchorId(label) : "figure";
  if (label && entry) refs[label] = { kind: "Figure", number: entry.number, text: "Figure " + entry.number, name: plainText(caption).slice(0, 80), page: entry.page, chapter: context.chapter.slug, anchor, href: readerRoute + "/" + context.chapter.slug + "#" + anchor, source: sourceOf(label) };
  const nodes = [];
  const nodePattern = /\\node\[([^\]]*)\]\s*\((\w+)\)\s*\{/g;
  let match;
  while ((match = nodePattern.exec(inner))) {
    const group = readGroup(inner, match.index + match[0].length - 1);
    if (group.text.trim()) nodes.push({ id: match[2], style: /^\s*key/.test(match[1]) ? "key" : /^\s*lib/.test(match[1]) ? "lib" : "box", tex: group.text });
    nodePattern.lastIndex = group.end;
  }
  const previous = context.noEdges; context.noEdges = true;
  const boxes = nodes.map((node) => '<div class="rhm-pm-node is-' + node.style + '" data-node="' + node.id + '">' + inline(node.tex.replace(/\\\\\[[^\]]*\]/g, "\\\\")) + "</div>").join("\n");
  const captionHtml = inline(caption);
  context.noEdges = previous;
  return '<figure class="rhm-pm-figure" id="' + anchor + '"><div class="rhm-pm-grid" role="group" aria-label="The proof at a glance: each box links to the result it names">' + boxes + "</div><figcaption>" + (entry ? "<strong>Figure " + entry.number + ".</strong> " : "") + captionHtml + "</figcaption></figure>";
}

const plainSymbols = { zeta: "ζ", chi: "χ", ell: "ℓ", star: "⋆", Theta: "Θ", theta: "θ", vartheta: "ϑ", gamma: "γ", Gamma: "Γ", lambda: "λ", Lambda: "Λ", pi: "π", sigma: "σ", tau: "τ", iota: "ι", kappa: "κ", omega: "ω", Omega: "Ω", Phi: "Φ", varphi: "φ", phi: "ϕ", psi: "ψ", Psi: "Ψ", Sigma: "Σ", Delta: "Δ", Pi: "Π", xi: "ξ", Xi: "Ξ", eta: "η", rho: "ρ", varrho: "ϱ", mu: "μ", nu: "ν", alpha: "α", beta: "β", delta: "δ", varepsilon: "ε", epsilon: "ε", upsilon: "υ", varpi: "ϖ", infty: "∞", le: "≤", ge: "≥", ne: "≠", neq: "≠", times: "×", to: "→", mapsto: "↦", GL: "GL", U: "U", Z: "Z", Q: "Q", C: "C", R: "R", N: "N", F: "F", A: "A", cdot: "·", otimes: "⊗", oplus: "⊕", in: "∈", dots: "…", ldots: "…", HL: "HL", Aut: "Aut", Gal: "Gal", Hom: "Hom", det: "det", dim: "dim", log: "log", bmod: "mod", pmod: "mod", mid: "|", nmid: "∤", equiv: "≡", subset: "⊂", cap: "∩", cup: "∪", colon: ":", sqrt: "√", sum: "Σ", prod: "Π", int: "∫", re: "Re", langle: "⟨", rangle: "⟩", lfloor: "⌊", rfloor: "⌋", lceil: "⌈", rceil: "⌉", circ: "∘", ll: "≪", gg: "≫", Gram: "Gram", nd: "nd", cB: "B", cO: "O", sG: "G", sU: "U", sP: "P", fz: "z", Isos: "I", Cp: "C_p", Qpb: "Q̄_p", Ohat: "Ô", tfrac: "", frac: "", big: "", Big: "", bigl: "", bigr: "", Bigl: "", Bigr: "", left: "", right: "", xrightarrow: "→", sim: "∼", pm: "±", perp: "⊥", vee: "∨", ord: "ord", Nm: "N", tr: "tr", im: "im", Span: "span", diag: "diag", pr: "pr", Vol: "vol", End: "End", Frob: "Frob" };
/** Plain text for titles and tooltips: simple mathematics becomes Unicode, the rest is stripped. */
function plainMath(tex) {
  return tex
    .replace(/\\(?:mathrm|mathcal|mathsf|mathbf|mathfrak|mathbb|text|textup|operatorname|overline|widehat|widetilde|tilde|bar|hat)\s*\{([^{}]*)\}/g, "$1")
    .replace(/\\(?:mathrm|mathcal|mathsf|mathbf|mathfrak|mathbb|text|textup|operatorname|overline|widehat|widetilde|tilde|bar|hat)\s*\{([^{}]*)\}/g, "$1")
    .replace(/\\([A-Za-z]+)/g, (_, name) => plainSymbols[name] ?? name)
    .replace(/\\[,;! ]/g, " ").replace(/[{}]/g, "").replace(/\^\{?\\?prime\}?/g, "′").replace(/\s+/g, " ").trim();
}
const htmlToPlain = (html) => html.replace(/<rh-[md]>([\s\S]*?)<\/rh-[md]>/g, (_, math) => plainMath(math.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">"))).replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/\s+/g, " ").trim();
function plainText(tex) {
  const saved = context?.noEdges;
  if (context) context.noEdges = true;
  const html = inline(tex);
  if (context) context.noEdges = saved;
  return htmlToPlain(html);
}

function theoremHtml(env, inner) {
  let at = 0;
  const opt = readOptional(inner, 0);
  let title = "";
  if (opt) { title = opt.text; at = opt.end; }
  let rest = inner.slice(at);
  const labels = [];
  rest = rest.replace(/^\s*((?:\\label\{[^}]+\}\s*)+)/, (whole) => { for (const m of whole.matchAll(/\\label\{([^}]+)\}/g)) labels.push(m[1]); return ""; });
  rest = rest.replace(/^\s*\\leavevmode/, "");
  const label = labels[0] ?? null;
  const entry = label ? aux.get(label) : null;
  let number;
  if (ownNumbered.has(env)) {
    number = entry ? entry.number : "?";
    if (!entry) report.numberMismatches.push({ label: label ?? env, aux: null, computed: "own-numbered statement without a label in main.aux" });
  } else {
    context.theoremCounter++;
    const computed = context.sectionNumber + "." + context.theoremCounter;
    if (entry && entry.number !== computed) report.numberMismatches.push({ label, aux: entry.number, computed });
    number = entry ? entry.number : computed;
  }
  const kind = theoremKinds[env];
  const id = label ? anchorId(label) : "statement-" + number.replace(/\./g, "-");
  const previousStatement = context.statement, previousTarget = context.proofTarget;
  context.statement = label; context.proofTarget = null;
  const titleHtml = title ? inline(title) : "";
  const bodyHtml = blocks(rest);
  context.statement = previousStatement; context.proofTarget = previousTarget;
  context.lastStatement = label ?? context.lastStatement;
  if (label) {
    const source = sourceOf(label);
    for (const each of labels) {
      refs[each] = { kind, number, text: kind + " " + number, name: title ? plainText(title) : "", page: (aux.get(each) ?? {}).page ?? null, chapter: context.chapter.slug, anchor: id, href: readerRoute + "/" + context.chapter.slug + "#" + id, source };
    }
    statements[label] = bodyHtml;
    graphNodes.set(label, { id: label, kind, number, title: title ? plainText(title) : "", chapter: context.chapter.slug, anchor: id, part: context.chapter.part, section: context.sectionKey, page: (aux.get(label) ?? {}).page ?? null, source });
    context.chapter.statements.push({ label, kind, number, title: title ? plainText(title) : "" });
  }
  return '<div class="rhm-statement rhm-' + (ownNumbered.has(env) ? kind.toLowerCase() : env) + '" id="' + id + '"' + (label ? ' data-label="' + escapeHtml(label) + '"' : "") + '><p class="rhm-statement-head"><strong>' + kind + " " + number + "</strong>" + (titleHtml ? ' <span class="rhm-statement-title">(' + titleHtml + ")</span>" : "") + '</p><div class="rhm-statement-body">' + bodyHtml + "</div></div>";
}

function proofHtml(inner) {
  let at = 0;
  const opt = readOptional(inner, 0);
  let heading = "Proof";
  let target = context.lastStatement;
  if (opt) {
    at = opt.end;
    const named = opt.text.match(/\\ref\{([^}]+)\}/);
    if (named) target = named[1];
    const previous = context.proofTarget; context.proofTarget = null; const previousStatement = context.statement; context.statement = null;
    heading = inline(opt.text);
    context.proofTarget = previous; context.statement = previousStatement;
  }
  const previousTarget = context.proofTarget, previousStatement = context.statement;
  context.proofTarget = target; context.statement = null;
  const bodyHtml = blocks(inner.slice(at));
  context.proofTarget = previousTarget; context.statement = previousStatement;
  if (target) { extras[target] = extras[target] ?? {}; extras[target].proved = true; }
  return '<div class="rhm-proof"' + (target ? ' data-proves="' + escapeHtml(target) + '"' : "") + '><p class="rhm-proof-head"><em>' + heading + ".</em></p>" + bodyHtml + '<span class="rhm-qed" aria-label="End of proof">\u220e</span></div>';
}

/** The manuscript's "In words" and "Used in" notes: they belong to the statement just above. */
function noteHtml(env, inner) {
  const target = context.lastStatement;
  const previous = context.noEdges; context.noEdges = true; // "Used in" points at consumers, not dependencies
  const html = inline(inner.trim());
  context.noEdges = previous;
  if (target) {
    extras[target] = extras[target] ?? {};
    if (env === "rhinwords") extras[target].inWords = html; else extras[target].usedIn = html;
  }
  return env === "rhinwords"
    ? '<p class="rhm-inwords"><em>In words.</em> ' + html + "</p>"
    : '<p class="rhm-usedin"><em>Used in:</em> ' + html + ".</p>";
}
function partNoteHtml(env, inner) {
  const part = context.chapter.part;
  partNotes[part] = partNotes[part] ?? {};
  const previous = context.noEdges; context.noEdges = true;
  let html;
  if (env === "rhpartopener") {
    const title = readGroup(inner, 0);
    const titleHtml = inline(title.text), textHtml = inline(inner.slice(title.end).trim());
    partNotes[part].openerTitle = titleHtml; partNotes[part].opener = textHtml;
    html = '<aside class="rhm-part-note rhm-part-open"><p class="rhm-part-note-title">' + titleHtml + "</p><p>" + textHtml + "</p></aside>";
  } else {
    const textHtml = inline(inner.trim());
    partNotes[part].closer = textHtml;
    html = '<aside class="rhm-part-note rhm-part-close"><p><em>Summary of this Part.</em> ' + textHtml + "</p></aside>";
  }
  context.noEdges = previous;
  return html;
}

function blocks(text) {
  let out = "";
  let i = 0;
  const pattern = /\\begin\{([A-Za-z*]+)\}/g;
  while (i < text.length) {
    pattern.lastIndex = i;
    let match;
    let found = null;
    while ((match = pattern.exec(text))) {
      if (blockEnvironments.has(match[1])) { found = match; break; }
    }
    if (!found) { out += paragraphs(text.slice(i)); break; }
    out += paragraphs(text.slice(i, found.index));
    const env = found[1];
    const innerStart = found.index + found[0].length;
    const innerEnd = findEnvironmentEnd(text, env, innerStart);
    const inner = text.slice(innerStart, innerEnd);
    if (theoremKinds[env]) out += theoremHtml(env, inner);
    else if (env === "proof") out += proofHtml(inner);
    else if (listEnvironments.includes(env)) out += listHtml(env, inner);
    else if (env === "longtable") out += /\\hypertarget\{lib:/.test(inner) ? libraryTable(inner) : genericTable(inner);
    else if (env === "figure") out += figureHtml(inner);
    else if (env === "rhinwords" || env === "rhusedin") out += noteHtml(env, inner);
    else if (env === "rhpartopener" || env === "rhpartcloser") out += partNoteHtml(env, inner);
    else out += '<div class="rhm-' + env + '">' + blocks(inner) + "</div>";
    i = innerEnd + ("\\end{" + env + "}").length;
  }
  return out;
}

/* ------------------------------------------------------- chapter splitting */

const partTitles = {
  "Front matter": "The proof at a glance",
  "Part I": "Spine, data and the analytic endgame",
  "Part II": "Pillar A: short forms",
  "Part III": "Pillar B: enough forms",
  "Part IV": "Pillar C: integral forms are long",
  Appendices: "Literature and library inputs",
  "Back matter": "Notation and acknowledgements",
};
let seenNumbered = false;
const partOf = (key) => {
  if (/^\d+$/.test(key)) { const n = Number(key); if (n <= 3) return "Part I"; if (n <= 7) return "Part II"; if (n <= 10) return "Part III"; return "Part IV"; }
  if (/^[A-Z]$/.test(key)) return "Appendices";
  return seenNumbered ? "Back matter" : "Front matter";
};

const headingPattern = /\\(section|subsection)(\*?)\s*\{/g;
const pieces = [];
{
  let match, last = null;
  while ((match = headingPattern.exec(mainBody))) {
    const group = readGroup(mainBody, match.index + match[0].length - 1);
    if (last) last.end = match.index;
    last = { level: match[1] === "section" ? 1 : 2, starred: match[2] === "*", titleTex: group.text, start: group.end, end: mainBody.length, inAppendix: appendixAt >= 0 && match.index > appendixAt };
    pieces.push(last);
    headingPattern.lastIndex = group.end;
  }
}

let sectionIndex = 0, appendixIndex = 0, subsectionIndex = 0, currentSection = null, currentKey = null;
const sectionCounters = new Map();
const usedSlugs = new Set();
for (const piece of pieces) {
  let text = mainBody.slice(piece.start, piece.end).replace(/\\appendix/g, "");
  const labels = [];
  // \phantomsection, \label and \addcontentsline may follow a heading in any order.
  for (;;) {
    const lead = /^\s*(?:\\phantomsection|\\label\{([^}]+)\}|\\addcontentsline\{[^}]*\}\{[^}]*\})/.exec(text);
    if (!lead) break;
    let end = lead[0].length;
    if (lead[0].includes("\\addcontentsline")) end = readGroup(text, end).end;
    if (lead[1]) labels.push(lead[1]);
    text = text.slice(end);
  }
  const titlePlain = (() => { context = null; return plainText(piece.titleTex.replace(/\\texorpdfstring\{[^{}]*(?:\{[^{}]*\}[^{}]*)*\}\{([^{}]*)\}/g, "$1")); })();
  let number = "", key;
  if (piece.level === 1) {
    if (piece.starred) { key = slugify(titlePlain); }
    else { number = piece.inAppendix ? String.fromCharCode(65 + appendixIndex++) : String(++sectionIndex); key = number; seenNumbered = true; }
    subsectionIndex = 0;
    currentSection = number; currentKey = key;
    sectionCounters.set(key, { theorem: 0 });
  } else if (piece.starred) {
    key = currentKey + "/" + slugify(titlePlain);
  } else {
    number = currentSection + "." + ++subsectionIndex;
    key = number;
  }
  const entry = labels.length ? aux.get(labels[0]) : null;
  if (!piece.starred) {
    if (entry && entry.number !== number) report.numberMismatches.push({ label: labels[0], aux: entry.number, computed: number });
    if (entry) number = entry.number;
  }
  let slug = slugify(number ? number + " " + titlePlain : titlePlain);
  while (usedSlugs.has(slug)) slug += "-2";
  usedSlugs.add(slug);
  const source = labels.length ? sourceOf(labels[0]) : null;
  const chapter = {
    slug, key, number, level: piece.level, parent: piece.level === 2 ? currentKey : null, unnumbered: piece.starred,
    title: titlePlain, titleHtml: "", part: partOf(currentKey), appendix: piece.inAppendix && /^[A-Z]$/.test(currentKey),
    page: entry ? entry.page : null, labels, statements: [], words: 0, sourceFile: source ? source.file : null, sourceLine: source ? source.line : null,
  };
  const sectionKey = currentKey, sectionNumber = currentSection;
  context = { chapter, sectionKey, sectionNumber, statement: null, proofTarget: null, lastStatement: null, libraryRow: null, noEdges: false,
    get theoremCounter() { return sectionCounters.get(sectionKey).theorem; }, set theoremCounter(v) { sectionCounters.get(sectionKey).theorem = v; } };
  chapter.titleHtml = inline(piece.titleTex);
  const html = blocks(text);
  chapter.words = html.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
  chapter.html = html;
  for (const label of labels) {
    const e = aux.get(label);
    const isAppendix = chapter.appendix && piece.level === 1;
    refs[label] = { kind: isAppendix ? "Appendix" : "Section", number, text: number ? (isAppendix ? "Appendix " : "§") + number : titlePlain, name: titlePlain, page: e ? e.page : null, chapter: chapter.slug, anchor: "", href: readerRoute + "/" + chapter.slug, source: sourceOf(label) };
  }
  chapters.push(chapter);
}
// Last manuscript page of each chapter: the page on which the next chapter starts, or the last page.
chapters.forEach((chapter, index) => {
  const next = chapters.slice(index + 1).find((item) => item.page);
  chapter.pageEnd = chapter.page ? Math.max(chapter.page, next ? next.page : pageCount) : null;
});

/* -------------------------------------------------- abstract, bibliography */

context = { chapter: { slug: "abstract", part: "Front matter", statements: [] }, sectionKey: "0", sectionNumber: "0", statement: null, proofTarget: null, lastStatement: null, libraryRow: null, theoremCounter: 0 };
const abstractHtml = paragraphs(abstractTex);
context = { chapter: { slug: "references", part: "References", statements: [] }, sectionKey: "R", sectionNumber: "R", statement: null, proofTarget: null, lastStatement: null, libraryRow: null, theoremCounter: 0 };
{
  const itemPattern = /\\bibitem(?:\[([^\]]*)\])?\{([^}]+)\}/g;
  const marks = [...bibliographyTex.matchAll(itemPattern)];
  marks.forEach((match, index) => {
    const text = bibliographyTex.slice(match.index + match[0].length, index + 1 < marks.length ? marks[index + 1].index : bibliographyTex.length).trim();
    bibliography.push({ key: match[2], label: match[1] ?? match[2], html: inline(text) });
  });
}
const manuscriptTitle = (() => { context = null; return plainText(manuscriptTitleTex); })();

/* ------------------------------------------------------- resolve the links */

function resolveLinks(html) {
  return html.replace(/<a class="(rhm-ref|rhm-ref rhm-pageref|rhm-ref rhm-ref-text|rhm-lib)" data-ref="([^"]+)" href="#">/g, (_, cls, label) => {
    const key = label.replace(/&amp;/g, "&");
    const target = refs[key];
    if (!target) { if (!key.startsWith("lib:")) report.unresolvedRefs.add(key); return '<a class="' + cls + '" data-ref="' + label + '">'; }
    const title = target.kind === "Section" || target.kind === "Appendix" ? target.name : (target.text + (target.name ? ": " + target.name : ""));
    return '<a class="' + cls + '" data-ref="' + label + '" href="' + target.href + '" title="' + escapeHtml(title) + '">';
  });
}

/* ------------------------------------------------------------ proof graph */

// A section label used inside a proof points at the section, not at a statement; keep statement-level edges only.
const edges = [];
for (const [key, kind] of graphEdges) {
  const [from, to] = key.split("\u0000");
  if (!graphNodes.has(from) || !graphNodes.has(to)) continue;
  edges.push({ from, to, kind });
}
// Distance from the final corollary, following "is proved using".
const usedBy = new Map();
const uses = new Map();
for (const edge of edges) {
  if (edge.kind === "statement") continue;
  (uses.get(edge.from) ?? uses.set(edge.from, []).get(edge.from)).push(edge.to);
  (usedBy.get(edge.to) ?? usedBy.set(edge.to, []).get(edge.to)).push(edge.from);
}
const roots = ["cor:rh", "thm:grh"].filter((label) => graphNodes.has(label));
const depth = new Map();
{
  let frontier = roots.slice(0, 1);
  if (frontier.length) depth.set(frontier[0], 0);
  while (frontier.length) {
    const next = [];
    for (const node of frontier) for (const dependency of uses.get(node) ?? []) if (!depth.has(dependency)) { depth.set(dependency, depth.get(node) + 1); next.push(dependency); }
    frontier = next;
  }
}
const nodes = [...graphNodes.values()].map((node) => ({ ...node, depth: depth.has(node.id) ? depth.get(node.id) : null, uses: (uses.get(node.id) ?? []).length, usedBy: (usedBy.get(node.id) ?? []).length, ...(extras[node.id]?.inWords ? { words: htmlToPlain(extras[node.id].inWords) } : {}) }));

/* ------------------------------------------------------------------ write */

mkdirSync(readerDir, { recursive: true });
mkdirSync(generatedDir, { recursive: true });
mkdirSync(publicDataDir, { recursive: true });
const keep = new Set();
for (const chapter of chapters) {
  writeFileSync(join(readerDir, chapter.slug + ".html"), resolveLinks(chapter.html) + "\n");
  keep.add(chapter.slug + ".html");
}
writeFileSync(join(readerDir, "abstract.html"), resolveLinks(abstractHtml) + "\n"); keep.add("abstract.html");
writeFileSync(join(readerDir, "references.html"), '<ul class="rhm-bibliography">' + bibliography.map((item) => '<li id="bib-' + anchorId(item.key) + '"><span class="rhm-bib-key">[' + escapeHtml(item.label) + "]</span> " + item.html + "</li>").join("\n") + "</ul>\n"); keep.add("references.html");
// Chapters of an earlier manuscript: listed, and removed only with --prune.
const stale = readdirSync(readerDir).filter((name) => name.endsWith(".html") && !keep.has(name));
const pruned = [];
if (flags.has("--prune")) { for (const name of stale) { try { unlinkSync(join(readerDir, name)); pruned.push(name); } catch { /* left in place; reported below */ } } }
const staleLeft = stale.filter((name) => !pruned.includes(name));

const sha = createHash("sha256");
for (const item of sourceFiles.sort((a, b) => a.file.localeCompare(b.file))) sha.update(item.file + "\n" + item.raw);
const resolveFields = (value) => Object.fromEntries(Object.entries(value).map(([field, html]) => [field, typeof html === "string" ? resolveLinks(html) : html]));
const resolvedStatements = Object.fromEntries(Object.entries(statements).map(([label, html]) => [label, resolveLinks(html)]));
const resolvedExtras = Object.fromEntries(Object.entries(extras).map(([label, value]) => [label, resolveFields(value)]));
const kindCounts = {};
for (const node of nodes) kindCounts[node.kind] = (kindCounts[node.kind] ?? 0) + 1;
const libraryStatus = {};
for (const node of nodes) if (node.kind === "Library input") libraryStatus[node.status || "Unmarked"] = (libraryStatus[node.status || "Unmarked"] ?? 0) + 1;
const pdfSha = existsSync(join(manuscriptDir, "main.pdf")) ? createHash("sha256").update(readFileSync(join(manuscriptDir, "main.pdf"))).digest("hex") : "";

const manuscript = {
  title: manuscriptTitle,
  pages: pageCount,
  printedDoi, printedCompanion,
  sourceSha256: sha.digest("hex"),
  pdfSha256: pdfSha,
  sourceFiles: sourceFiles.map((item) => item.file).sort(),
  sourceLines: sourceFiles.reduce((total, item) => total + item.raw.split("\n").length, 0),
  counts: { labels: aux.size, statements: nodes.filter((node) => node.kind !== "Library input").length, proofs: Object.entries(extras).filter(([label, value]) => value.proved && graphNodes.has(label)).length, libraryInputs: kindCounts["Library input"] ?? 0, libraryStatus, bibliography: bibliography.length, notation: notation.length, sections: chapters.filter((c) => c.level === 1 && !c.appendix && !c.unnumbered).length, appendices: chapters.filter((c) => c.level === 1 && c.appendix).length, chapters: chapters.length, byKind: kindCounts, edges: edges.length },
  parts: Object.entries(partTitles).map(([id, title]) => ({ id, title, openerTitle: "", opener: "", closer: "", ...(partNotes[id] ? resolveFields(partNotes[id]) : {}) })),
  chapters: chapters.map(({ html, ...chapter }) => chapter),
  bibliography: bibliography.map((item) => ({ key: item.key, label: item.label })),
};
const write = (name, value) => writeFileSync(join(generatedDir, name), JSON.stringify(value, null, 1) + "\n");
write("manuscript.json", manuscript);
write("refs.json", refs);
write("statements.json", resolvedStatements);
write("extras.json", resolvedExtras);
write("notation.json", notation.map((entry) => ({ ...entry, where: resolveLinks(entry.where) })));
write("proof-graph.json", { roots, nodes, edges });
write("katex-macros.json", katexMacros);

// Search data for the reader: one compact record per thing a reader may look for.
const searchIndex = [];
for (const chapter of chapters) searchIndex.push({ t: "section", n: chapter.number, title: chapter.title, href: readerRoute + "/" + chapter.slug, p: chapter.page, x: chapter.part });
for (const node of nodes) {
  if (node.kind === "Library input") searchIndex.push({ t: "input", n: node.number, title: node.title, href: refs[node.id].href, p: refs[node.id].page, x: node.status });
  else searchIndex.push({ t: "statement", n: node.number, k: node.kind, title: node.title, href: refs[node.id].href, p: node.page, x: extras[node.id]?.inWords ? htmlToPlain(extras[node.id].inWords).slice(0, 320) : "", l: node.id });
}
for (const entry of notation) searchIndex.push({ t: "notation", n: entry.plainSymbol, title: entry.plainMeaning, href: readerRoute + "/notation-index", x: entry.group });
for (const item of bibliography) searchIndex.push({ t: "reference", n: item.label, title: htmlToPlain(item.html).slice(0, 260), href: readerRoute + "/references#bib-" + anchorId(item.key) });
writeFileSync(join(publicDataDir, "search-index.json"), JSON.stringify(searchIndex) + "\n");

let pdfNote = "not offered (release manifest)";
if (existsSync(releasePath)) {
  const release = JSON.parse(readFileSync(releasePath, "utf8"));
  if (release.paper?.pdfOffered && existsSync(join(manuscriptDir, "main.pdf"))) {
    const target = join(siteRoot, "public", "publications", "rh-museum");
    mkdirSync(target, { recursive: true });
    copyFileSync(join(manuscriptDir, "main.pdf"), join(target, release.paper.pdfFile));
    pdfNote = "copied to public/publications/rh-museum/" + release.paper.pdfFile;
  }
}

const reportOut = {
  manuscript: folderArg, pages: pageCount, chapters: chapters.length, statements: manuscript.counts.statements, proofs: manuscript.counts.proofs, libraryInputs: manuscript.counts.libraryInputs, libraryStatus,
  edges: edges.length, formulas: mathCache.size, notation: notation.length, printedDoi, printedCompanion, pdfSha256: pdfSha, katexErrors: report.katexErrors, numberMismatches: report.numberMismatches,
  unresolvedRefs: [...report.unresolvedRefs], unknownCommands: Object.fromEntries(report.unknownCommands), unknownEnvironments: Object.fromEntries(report.unknownEnvironments), staleReaderFiles: staleLeft, prunedReaderFiles: pruned, pdf: pdfNote,
};
write("conversion-report.json", reportOut);
console.log(`RH museum manuscript: ${pageCount} pages, ${chapters.length} reader chapters, ${manuscript.counts.statements} statements (${manuscript.counts.proofs} with a proof block), ${manuscript.counts.libraryInputs} library inputs, ${edges.length} dependency edges, ${notation.length} notation entries, ${mathCache.size} distinct formulas.`);
console.log(`KaTeX errors: ${report.katexErrors.length}; number mismatches against main.aux: ${report.numberMismatches.length}; unresolved references: ${report.unresolvedRefs.size}; unknown commands: ${report.unknownCommands.size}; unknown environments: ${report.unknownEnvironments.size}. PDF: ${pdfNote}.`);
if (pruned.length) console.log("Removed reader files of an earlier manuscript: " + pruned.length);
if (staleLeft.length) console.log("Reader files no longer produced by this manuscript (left in place; run with --prune to remove): " + staleLeft.join(", "));
if (report.katexErrors.length || report.numberMismatches.length || report.unresolvedRefs.size) {
  console.log("See src/generated/rh-museum/conversion-report.json for details.");
  if (flags.has("--strict")) process.exit(2);
}
