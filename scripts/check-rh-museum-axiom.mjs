#!/usr/bin/env node
/**
 * Riemann Hypothesis Museum: check the Axiom Math gallery against the Lean release.
 *
 *   node scripts/check-rh-museum-axiom.mjs "<folder of the erh-totally-real release>"
 *
 * For every pointer in src/config/rh-museum.axiom.json it opens the named file of the release and
 * confirms that the named declaration is on the named line. It also recounts the Lean files and
 * lines, and confirms that external.lean is the only file that declares an axiom.
 * The result is written to src/generated/rh-museum/axiom-check.json. The release folder is read only.
 */
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const siteRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const release = resolve(process.argv[2] ?? "");
if (!process.argv[2] || !existsSync(join(release, "external.lean"))) { console.error("Usage: node scripts/check-rh-museum-axiom.mjs <release-folder>   (needs external.lean)"); process.exit(1); }
const data = JSON.parse(readFileSync(join(siteRoot, "src/config/rh-museum.axiom.json"), "utf8"));
const lines = new Map();
const read = (file) => { if (!lines.has(file)) lines.set(file, readFileSync(join(release, file), "utf8").split("\n")); return lines.get(file); };
const failures = [], checked = [];
function check(kind, name, file, line) {
  const short = name.split(".").pop().replace(/\.lean$/, "");
  let ok = false, found = "";
  try {
    const text = read(file);
    found = (text[line - 1] ?? "").trim();
    ok = line === 1 && /\.lean$/.test(name) ? text.length > 1 : new RegExp("\\b" + short.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\b").test(found);
  } catch (error) { found = String(error.message); }
  checked.push({ kind, name, file, line, ok });
  if (!ok) failures.push({ kind, name, file, line, found: found.slice(0, 160) });
}
for (const theorem of data.theorems) check("theorem", theorem.lean, theorem.file, theorem.line);
for (const axiom of data.axioms) { check("axiom", axiom.name, axiom.file, axiom.line); check("interface", axiom.interface.name, axiom.interface.file, axiom.interface.line); check("adapter", axiom.adapter.name, axiom.adapter.file, axiom.adapter.line); }
for (const pointer of data.leanPointers) check("pointer", pointer.name, pointer.file, pointer.line);

// Recount the release, and look for axiom declarations outside external.lean.
let files = 0, total = 0, sorryInCode = 0, sorryMentions = 0; const axiomFiles = new Set();
/** Lean source with comments removed: nested block comments and line comments. */
function stripLeanComments(text) {
  let out = "", depth = 0;
  for (let i = 0; i < text.length; i++) {
    if (text[i] === "/" && text[i + 1] === "-") { depth++; i++; continue; }
    if (depth > 0 && text[i] === "-" && text[i + 1] === "/") { depth--; i++; continue; }
    if (depth > 0) continue;
    if (text[i] === "-" && text[i + 1] === "-") { while (i < text.length && text[i] !== "\n") i++; out += "\n"; continue; }
    out += text[i];
  }
  return out;
}
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    if (name === ".git" || name === ".lake") continue;
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walk(path);
    else if (name.endsWith(".lean")) {
      files++;
      const text = readFileSync(path, "utf8");
      total += text.split("\n").length - 1;
      if (/\bsorry\b/.test(text)) { sorryMentions++; if (/\bsorry\b/.test(stripLeanComments(text))) sorryInCode++; }
      if (/^\s*(?:private |protected |noncomputable )*axiom\s+[A-Za-z_]/m.test(text)) axiomFiles.add(path.slice(release.length + 1).replace(/\\/g, "/"));
    }
  }
})(release);
const declared = [...read("external.lean").join("\n").matchAll(/^axiom\s+([A-Za-z_][A-Za-z0-9_']*)/gm)].map((match) => match[1]);
const result = {
  releaseFolder: process.argv[2].split(/[\\/]/).filter(Boolean).slice(-2).join("/"), commit: data.lean.commit, pointersChecked: checked.length, pointersFailed: failures,
  leanFiles: files, leanLines: total, filesMatch: files === data.lean.files, linesMatch: total === data.lean.lines,
  filesMentioningSorry: sorryMentions, filesUsingSorryInCode: sorryInCode,
  axiomsDeclared: declared, filesDeclaringAxioms: [...axiomFiles], onlyExternalDeclaresAxioms: axiomFiles.size === 1 && axiomFiles.has("external.lean"),
  axiomNamesMatch: JSON.stringify([...declared].sort()) === JSON.stringify(data.axioms.map((axiom) => axiom.name).sort()),
};
writeFileSync(join(siteRoot, "src/generated/rh-museum/axiom-check.json"), JSON.stringify(result, null, 1) + "\n");
console.log(`Axiom gallery: ${checked.length} Lean pointers checked, ${failures.length} failed. ${files} Lean files, ${total} lines. Axioms declared in external.lean: ${declared.join(", ")}. Other files declaring axioms: ${[...axiomFiles].filter((file) => file !== "external.lean").length}. Files using sorry in code: ${sorryInCode} (mentioned in comments in ${sorryMentions}).`);
if (failures.length || !result.filesMatch || !result.linesMatch || !result.onlyExternalDeclaresAxioms || !result.axiomNamesMatch || sorryInCode) { console.log(JSON.stringify(failures, null, 1)); process.exit(2); }
