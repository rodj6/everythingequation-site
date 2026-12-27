/**
 * The Absolute Shtuka exhibition: bring in a verified build, and check the one that is here.
 *
 *   node scripts/absolute-shtuka.mjs adopt <package folder> <untouched original folder>
 *   node scripts/absolute-shtuka.mjs check
 *
 * content/exhibitions/absolute-shtuka/index.html is the finished exhibition, byte for byte as the
 * author's own builder wrote it. Never edit it. Change the three presentation files in the package,
 * rebuild there, run its protection check, and adopt the result. Every other copy of the text on this
 * site (the HTML edition, the section index, llms.txt, the graph) is read out of that one file.
 */
import fs from 'node:fs'
import path from 'node:path'
import vm from 'node:vm'
import { createHash } from 'node:crypto'
import { fileURLToPath } from 'node:url'

export const folder = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'content', 'exhibitions', 'absolute-shtuka')
export const sha256 = data => createHash('sha256').update(data).digest('hex')
/** The author's protected inventory of the 182 mathematical and structural files. */
export const PROTECTED_MANIFEST = 'be03c5b3f83d66a15b9e1040c8eea3fbbff233fef5d988f84a80a01fb18491f7'
const PRESENTATION = ['presentation/entrance.css', 'presentation/exhibit.css', 'presentation/instrument.js']

const scripts = html => [...html.matchAll(/<script(?![^>]*\btype=)[^>]*>([\s\S]*?)<\/script>/g)].map(m => m[1])
export const recordText = html => /<script id="record" type="application\/json">([\s\S]*?)<\/script>/.exec(html)?.[1]
/** The names, settings and qualifications of the five experiments, as the exhibition's own code gives them. */
export function experiments(html) {
  const literal = /const benchConfig=(\[[\s\S]*?\n\]);/.exec(scripts(html).find(s => s.includes('const benchConfig=')) ?? '')?.[1]
  if (!literal) throw new Error('No experiment list in the exhibition')
  return JSON.parse(JSON.stringify(vm.runInNewContext(literal, {}, { timeout: 1000 })))
    .map(([name, title, text, note, section, sources]) => ({ name, title, text, note, section, sources }))
}

/**
 * Words that the exhibition's controller adds around a section when it is opened: status labels, the two
 * later corrections, the note above the recorded checks and the instrument key. Read out, never retyped.
 */
export function wording(html) {
  const code = scripts(html).find(s => s.includes("$('#record').textContent")) ?? ''
  const pick = (name, pattern) => {
    const found = [...code.matchAll(pattern)]
    if (found.length !== 1) throw new Error('Review the exhibition wording: ' + name)
    return found[0].slice(1)
  }
  const [specification, earlier, investigation] = pick('status', /status=now\?'([^']+)':orig\?'([^']+)':'([^']+)';/g)
  const [r10, r14] = pick('corrections', /const extra=p\.vol==='r10'\?'([^']+)':p\.vol==='r14'\?'([^']+)':'';/g)
  const [counterexample, scope] = pick('correction links', /readButton\('r11-2','([^']+)'\):p\.vol==='r14'\?'<br>'\+readButton\('r15-8','([^']+)'\)/g)
  const [log] = pick('log', /<\/summary><p>(Complete recorded output[^<]+)<\/p><pre>/g)
  const [key] = pick('key', /<h2>A conceptual instrument<\/h2>((?:<p>[^<]+<\/p>)+)<div class="quicklinks">/g)
  const [names] = pick('names', /bookname=v=>v==='spec'\?('[^']+':v==='v1'\?'[^']+':'[^']+)'\+rom/g)
  const [spec, v1, prefix] = [...names.matchAll(/'([^']+)(?:'|$)/g)].map(m => m[1]).filter(x => x !== 'v1')
  const roman = JSON.parse(pick('numerals', /rom=(\[[^\]]+\])/g)[0].replaceAll("'", '"'))
  const name = Object.fromEntries([['spec', spec], ...roman.slice(1).map((n, i) => ['r' + (i + 1), prefix + n]), ['v1', v1]])
  return { status: { specification, earlier, investigation }, correction: { r10: { text: r10, section: 'r11-2', label: counterexample }, r14: { text: r14, section: 'r15-8', label: scope } }, log, key: [...key.matchAll(/<p>([^<]+)<\/p>/g)].map(m => m[1]), name }
}
/** Exact hashes of the scripts the page runs. Data blocks never execute and need none. */
export const scriptHashes = html => scripts(html).map(s => "'sha256-" + createHash('sha256').update(s, 'utf8').digest('base64') + "'")

export function inspect(html) {
  const record = JSON.parse(recordText(html))
  const count = { sections: record.parts.length, concordance: record.provenance.length, further: record.supplemental.length, records: Object.keys(record.titles).length }
  if (count.sections !== 153 || count.concordance !== 86 || count.further !== 55 || count.records !== 17) throw new Error('The mathematical record is incomplete: ' + JSON.stringify(count))
  const list = experiments(html)
  if (list.length !== 5) throw new Error('Expected five experiments')
  return { count, experiments: list, wording: wording(html), scripts: scriptHashes(html), recordSha256: sha256(recordText(html)) }
}

export function check() {
  const html = fs.readFileSync(path.join(folder, 'index.html'), 'utf8'), edition = JSON.parse(fs.readFileSync(path.join(folder, 'edition.json'), 'utf8'))
  const now = inspect(html)
  if (sha256(html) !== edition.sha256) throw new Error('The exhibition differs from the build that was verified')
  if (edition.protectedManifest !== PROTECTED_MANIFEST) throw new Error('Unknown protected inventory')
  for (const key of ['count', 'experiments', 'wording', 'scripts', 'recordSha256']) if (JSON.stringify(now[key]) !== JSON.stringify(edition[key])) throw new Error('Stale exhibition index: ' + key)
  const door = fs.readFileSync(path.join(folder, 'entrance.css'), 'utf8')
  if (sha256(door) !== edition.presentation['presentation/entrance.css']) throw new Error('The entrance styling differs from the package')
  return edition
}

function adopt(from, original) {
  const read = (root, name) => fs.readFileSync(path.join(root, name))
  for (const root of [from, original]) if (sha256(read(root, 'PROTECTED_CONTENT.json')) !== PROTECTED_MANIFEST) throw new Error('Not the author’s protected inventory: ' + root)
  const html = read(from, 'index.html').toString('utf8'), before = read(original, 'index.html').toString('utf8')
  // Only styling and the drawing code may differ. Everything else must be the same text in the same place.
  const bare = (root, page) => {
    const drawing = read(root, 'presentation/instrument.js').toString('utf8')
    const without = page.replace(/<style>[\s\S]*?<\/style>/, '<style></style>').replace(drawing, () => '')
    if (without.includes('function makeInstrument(')) throw new Error('The page does not contain this package’s drawing code')
    return without
  }
  if (bare(from, html) !== bare(original, before)) throw new Error('Something other than the presentation has changed')
  const found = inspect(html)
  if (found.recordSha256 !== sha256(recordText(before))) throw new Error('The mathematical record has changed')
  fs.mkdirSync(folder, { recursive: true })
  fs.writeFileSync(path.join(folder, 'index.html'), read(from, 'index.html'))
  fs.writeFileSync(path.join(folder, 'entrance.css'), read(from, 'presentation/entrance.css'))
  fs.writeFileSync(path.join(folder, 'entrance.html'), read(original, 'content/entrance.html'))
  const edition = { note: 'Written by scripts/absolute-shtuka.mjs. Do not edit.', sha256: sha256(html), bytes: Buffer.byteLength(html), protectedManifest: PROTECTED_MANIFEST, originalSha256: sha256(before), recordSha256: found.recordSha256, presentation: Object.fromEntries(PRESENTATION.map(n => [n, sha256(read(from, n))])), count: found.count, scripts: found.scripts, wording: found.wording, experiments: found.experiments }
  fs.writeFileSync(path.join(folder, 'edition.json'), JSON.stringify(edition, null, 1) + '\n')
  console.log('Adopted', edition.sha256, edition.bytes, 'bytes', JSON.stringify(edition.count))
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  const [, , command, from, original] = process.argv
  if (command === 'adopt' && from && original) adopt(from, original)
  else if (command === 'check') console.log('Exhibition intact', check().sha256)
  else { console.error('Usage: adopt <package> <original> | check'); process.exitCode = 1 }
}
