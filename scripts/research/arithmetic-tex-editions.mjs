/**
 * Multi-file author-TeX compiler for arithmetic research editions (Node 24-compatible ESM).
 *
 * Reads a checked-in `<slug>-source.zip`, expands `\input{sections/...}` in exact order,
 * tracks `\appendix`, runs local MiKTeX pdflatex in an isolated temp directory to build a
 * verified `.aux` / printed-page map (`research-audit/<slug>/aux-map.json`), compiles TikZ
 * figures into dark-mode-adapted static SVGs, renders all mathematics with KaTeX
 * (`output: 'htmlAndMathml'`, `throwOnError: true`, `strict: 'ignore'`), and emits semantic
 * reader HTML/Markdown chapters plus `research-audit/editorial-audit-<slug>.json`.
 *
 * Usage:
 *   node scripts/research/arithmetic-tex-editions.mjs <slug> [--skip-pdf] [--skip-figures]
 *   node scripts/research/arithmetic-tex-editions.mjs --id <slug> --mode gz --chapters <csv>
 *   node scripts/research/arithmetic-tex-editions.mjs --id <slug> --mode gz --batch <name>
 *   node scripts/research/arithmetic-tex-editions.mjs --slug <slug> [--pdflatex <exe>] [--dvisvgm <exe>]
 *   node scripts/research/arithmetic-tex-editions.mjs --all
 */
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import zlib from 'node:zlib'
import { createHash } from 'node:crypto'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import katex from 'katex'
import { parseFragment } from 'parse5'
import { chapterHtml } from './source-text.mjs'

const DEFAULT_PDFLATEX =
  process.env.PDFLATEX_BIN ||
  (fs.existsSync('C:\\Users\\jerem\\AppData\\Local\\Programs\\MiKTeX\\miktex\\bin\\x64\\pdflatex.exe')
    ? 'C:\\Users\\jerem\\AppData\\Local\\Programs\\MiKTeX\\miktex\\bin\\x64\\pdflatex.exe'
    : 'pdflatex')

const DEFAULT_DVISVGM =
  process.env.DVISVGM_BIN ||
  (fs.existsSync('C:\\Users\\jerem\\AppData\\Local\\Programs\\MiKTeX\\miktex\\bin\\x64\\dvisvgm.exe')
    ? 'C:\\Users\\jerem\\AppData\\Local\\Programs\\MiKTeX\\miktex\\bin\\x64\\dvisvgm.exe'
    : 'dvisvgm')

const FIGURE_CONFIG = {
  'integral-images': {
    'fig:lattice': {
      name: 'intro',
      alt: 'Two-dimensional integer lattice grid on [-4, 4] by [-3, 3] for m = 3: 21 solid gold points lie on the diagonal congruence lines x + y = 3j representing the literal integral image, while 42 open rings mark the extra coset points added by rational saturation over Q.',
    },
    'fig:designs': {
      name: 'design',
      alt: 'Side-by-side schematic of the six-slot totally unimodular preparation D_6 and the five-slot general preparation D_5. A teal frame encloses the first three slots (U, V, W) performing the kernel test; a dashed coral frame marks the penultimate H-slot whose contraction yields quotient multipliers 0, 1, 1, 1, -, 1 for D_6 and -2, 1, -1, -, 1 for D_5.',
    },
    'fig:cycle': {
      name: 'cycle',
      alt: 'Alternating 24-vertex cycle for N = 12 connecting lower potentials f_0 through f_11 and upper potentials g_0 through g_11 by vertical teal V_i edges and dashed gold W_i edges, with f_0 marked as the pinned potential, g_0 circled as the closing column, and the wraparound edge W_11 returning from g_11 to f_0.',
    },
    'fig:resolution': {
      name: 'geometry',
      alt: 'Two-panel diagram for the ideal product (p, u)(p^2, u)(p^3, u): the left panel plots the lower convex polygon through (0, 6), (1, 3), (2, 1), and (3, 0) with descending slopes -3, -2, and -1; the right panel shows the three corresponding projective line components C_{0,1}, C_{1,2}, and C_{2,3} over (p, u) meeting at coordinate points Z_1 and Z_2.',
    },
  },
  'common-integral-images': {
    'fig-section-3-1': {
      name: 'category',
      alt: 'Commutative diagram of marked lattice inclusions from S-hat through t(S-hat) and (tS)-hat to ut(S-hat), u((tS)-hat), and (utS)-hat. Vertical teal inclusion arrows are labelled by their finite quotients D(t, S), A, and D(u, tS), illustrating that only A survives the second map.',
    },
    'fig-section-6-1': {
      name: 'construction',
      alt: 'Flowchart showing two branches from the minimal arithmetic flat through the signed square estimate: the upper branch passes through the field tower and expectations, and the lower branch passes through slice envelopes in all contexts, both converging into marked systems with a common bound.',
    },
    'fig:returns': {
      name: 'returns',
      alt: 'Two-panel diagram for prime return lengths: the left plot graphs N_{p,k} against step k for multiplication by p^2, showing the piecewise linear ramp (k - 2)_+ at mass u = 1 in gold and 0.5(k - 2)_+ at mass u = 1/2 in dashed teal below the dotted diagonal; the right diamond orders denominator domains L_1 above L_2 and L_3 above L_6 to illustrate gcd sums and lcm intersections.',
    },
    'fig-section-12-1': {
      name: 'geometry',
      alt: 'Flowchart connecting literal joins in prime windows and real Gram response in a varying metric through comparison at a fixed margin into two catalogues: full-stage lines with default axes and block lines with kernel height.',
    },
    'fig:vanishing': {
      name: 'vanishing',
      alt: 'Diagram with five rounded boxes: marked sections, residues and one degree together with AAC polynomial ranks and Witt propagation feed into the central highlighted box where one prime annihilates all of N_s at the point, branching into two exits: frame polynomial elimination on the left and rank induction and descent for finite tuple motion on the right.',
    },
    'fig:period': {
      name: 'reflective',
      alt: 'Diamond diagram of the marked period comparison on its period base: starting from a y_* on the polarized Jacobian, the upper branch passes through the Betti exponential kernel and integral divisions while the lower branch passes through the dual Lie lattice with logarithmic crystals at 43 and 223, both mapping to the sequence P_J -> N_a -> T with index n^3 on Z_n.',
    },
  },
  'common-arithmetic-integers': {
    'fig:overview': {
      name: 'intro',
      alt: 'Architecture flowchart of A Common Arithmetic Geometry over the Integers: Simultaneous tensor comparison feeds Labelled steps and disjoint words, branching left to Rational flags and right to Marked lifts at p, both entering Image defect d_p(s) increasing to Lambda_p flanked by Real Gram bound (1/2) log det(V V^T) and Residue rank drop d_p(1). These feed Weighted comparison and amplification, which connects right to Local inverse problems and observable laws, bids two-way left to Positivity on arithmetic surfaces and Power maps, and connects via dashed arrows requiring additional arithmetic inputs to Sections and tangent estimates and Polynomial values and arithmetic BMY.',
    },
    'fig:loss': {
      name: 'defect',
      alt: 'Commutative diagram of marked lattice inclusions from source S-hat through intermediate t(S-hat) and (tS)-hat to target ut(S-hat), u((tS)-hat) and (utS)-hat. Vertical inclusions are labelled by their finite quotients: teal D(t, S) from t(S-hat) to (tS)-hat, teal A from ut(S-hat) to u((tS)-hat), and coral D(u, tS) from u((tS)-hat) to (utS)-hat.',
    },
    'fig:amp': {
      name: 'amplify',
      alt: 'Plot of mass against score illustrating the two-level replacement in exact amplification. A smooth teal output tail decreases from the left plateau past dashed vertical markers at -Cn, a_n and n m_0, while a stepped coral two-level profile stays flat to -Cn, steps slightly to a_n, drops to zero at a_n, and spans a width of a_n + Cn between -Cn and a_n.',
    },
    'fig:resolution': {
      name: 'resolution',
      alt: 'Two-panel diagram for the ideal product (p, u)(p^2, u)(p^3, u). The left panel plots coefficient orders c_i against i along the lower convex polygon through (0, 6), (1, 3), (2, 1) and (3, 0) with descending slopes -3 in teal, -2 in coral and -1 in gold. The right panel shows the three projective line components C_{0,1}, C_{1,2} and C_{2,3} over (p, u) meeting transversely at coordinate points Z_1 and Z_2.',
    },
    'fig:cyclopair': {
      name: 'cyclopair',
      alt: 'Diagram comparing two reductions of sigma_p^* W_r(X) at p not dividing r: the upper branch passes through S_r tensor_{S_r} W_r(X) via unit power to W_r(X), while the lower branch passes through S_{pr} tensor_{S_r} W_r(X) via shifted floors to W_{pr}(X), linked vertically by a dashed coral arrow labelled S_r/pS_r.',
    },
    'fig:designs': {
      name: 'designs',
      alt: 'Side-by-side schematic of the six-slot preparation D_6 and five-slot preparation D_5 showing slot labels, two-row direction entries and quotient multipliers. A solid teal box frames the first three slots (U, V, W) giving the kernel test, and a dashed coral box frames the penultimate H-slot whose contraction leaves quotient multipliers 0, 1, 1, 1, x, 1 for D_6 and -2, 1, -1, x, 1 for D_5.',
    },
    'fig:cycle': {
      name: 'cycle',
      alt: 'Alternating 24-vertex cycle for N = 12 joining lower potentials f_0 through f_11 and upper potentials g_0 through g_11 by vertical teal V_i edges and dashed gold W_i edges, with f_0 marked as the solid gold pinned potential, g_0 encircled in coral as the closing column, and the dashed wraparound edge W_11 looping from g_11 back to f_0.',
    },
    'fig:src-face': {
      name: 'sources',
      alt: 'Three incidence diagrams on a triangle with prime vertices 2, 3 and 5 showing nonempty faces contributing components on the rationalized product blowup: Singletons with 3 isolated vertices (3 components), Pairs with vertices and teal triangle edges (6 components), and All faces with vertices, edges and teal-shaded interior (7 components).',
    },
    'fig:arithmeticroute': {
      name: 'applications',
      alt: 'Flowchart showing two routes into the central teal box One local charge on exterior powers: an upper dashed path from Marked images and degree through Sections, ranks and approximation to Finite motion theorem (entering via a solid arrow), and a left box Canonical estimate and log tensors (entering via a solid arrow). Three dashed arrows leave the central box toward Heights on pairs (abc and Szpiro), Switching and counting polynomial values, and Moduli and metrics (arithmetic BMY).',
    },
    'fig:targets': {
      name: 'targets',
      alt: 'Two-column dependency diagram from two top arithmetic inputs: Effective canonical bound on a root cover feeds Switched log Jacobians on rational tuples via wedge, and Short arithmetic motions on a finite graph feeds both Exterior heights on all geometric sheets via minors and Switched log Jacobians diagonally, with a dashed coral tensor arrow from Switched log Jacobians to Exterior heights. Lower teal arrows lead via strips to Distinct polynomial values and packing sectors and via families to Four arithmetic inequalities for stable models.',
    },
  },
}

const PAPER_V_BATCHES = {
  pilot: [
    'abstract',
    'section-1',
    'section-3',
    'section-12',
    'section-18',
    'appendix-a84',
    'appendix-a98',
    'appendix-a109',
    'appendix-a235',
    'references',
  ],
}

function classifyPaperVPartGroup(ch) {
  if (ch.slug === 'abstract') return 'Front Matter'
  if (ch.slug === 'contributions' || ch.slug === 'references') return 'Back Matter'
  const secM = /^section-(\d+)$/.exec(ch.slug)
  if (secM) {
    const n = Number(secM[1])
    if (n <= 11) return 'Part I · Foundations and Common Realization (§§1–11)'
    if (n <= 24) return 'Part II · Height Scales and Finite Laboratories (§§12–24)'
    if (n <= 29) return 'Part III · Observable Laws and Integral Sources (§§25–29)'
    return 'Part IV · Diophantine Consequences and Synthesis (§§30–40)'
  }
  const appM = /^appendix-a(\d+)$/.exec(ch.slug)
  if (appM) {
    const n = Number(appM[1])
    if (n <= 35) return 'Appendices A1–A35'
    if (n <= 65) return 'Appendices A36–A65'
    if (n <= 97) return 'Appendices A66–A97'
    if (n <= 135) return 'Appendices A98–A135'
    if (n <= 180) return 'Appendices A136–A180'
    return 'Appendices A181–A236'
  }
  return 'Other'
}

const readUtf8 = file => fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n')
const sha256 = data => createHash('sha256').update(data).digest('hex')
const escHtml = s =>
  String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')

export function normalizeAnchorId(raw) {
  return String(raw)
    .trim()
    .replaceAll(':', '-')
    .replace(/[^A-Za-z0-9._-]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

/** Pure-Node ZIP archive extractor supporting stored (0) and deflated (8) entries. */
export function readZipEntries(zipPath) {
  const buf = fs.readFileSync(zipPath)
  let eocd = -1
  for (let i = buf.length - 22; i >= Math.max(0, buf.length - 65558); i--) {
    if (buf.readUInt32LE(i) === 0x06054b50) {
      eocd = i
      break
    }
  }
  if (eocd < 0) throw new Error(`Invalid ZIP archive (missing EOCD): ${zipPath}`)
  const totalEntries = buf.readUInt16LE(eocd + 10)
  const cdOffset = buf.readUInt32LE(eocd + 16)
  const entries = new Map()
  let pos = cdOffset
  for (let i = 0; i < totalEntries; i++) {
    if (buf.readUInt32LE(pos) !== 0x02014b50) throw new Error(`Corrupt ZIP central directory: ${zipPath}`)
    const method = buf.readUInt16LE(pos + 10)
    const compSize = buf.readUInt32LE(pos + 20)
    const nameLen = buf.readUInt16LE(pos + 28)
    const extraLen = buf.readUInt16LE(pos + 30)
    const commentLen = buf.readUInt16LE(pos + 32)
    const localHeaderOffset = buf.readUInt32LE(pos + 42)
    const name = buf.toString('utf8', pos + 46, pos + 46 + nameLen).replaceAll('\\', '/')
    pos += 46 + nameLen + extraLen + commentLen
    if (name.endsWith('/')) continue
    if (name.includes('..') || path.isAbsolute(name)) throw new Error(`Unsafe ZIP entry path: ${name}`)
    if (buf.readUInt32LE(localHeaderOffset) !== 0x04034b50) throw new Error(`Corrupt local header for ${name}`)
    const localNameLen = buf.readUInt16LE(localHeaderOffset + 26)
    const localExtraLen = buf.readUInt16LE(localHeaderOffset + 28)
    const dataStart = localHeaderOffset + 30 + localNameLen + localExtraLen
    const slice = buf.subarray(dataStart, dataStart + compSize)
    let content
    if (method === 0) content = Buffer.from(slice)
    else if (method === 8) content = zlib.inflateRawSync(slice)
    else throw new Error(`Unsupported ZIP compression method ${method} for ${name}`)
    entries.set(name, content)
  }
  return entries
}

function balanced(str, openIndex, openChar = '{', closeChar = '}') {
  if (str[openIndex] !== openChar) {
    throw new Error(`Expected ${openChar} at index ${openIndex}: ${JSON.stringify(str.slice(Math.max(0, openIndex - 20), openIndex + 40))}`)
  }
  let depth = 1
  for (let i = openIndex + 1; i < str.length; i++) {
    if (str[i] === '\\') {
      i++
      continue
    }
    if (str[i] === openChar) depth++
    else if (str[i] === closeChar) {
      depth--
      if (depth === 0) return [str.slice(openIndex + 1, i), i + 1]
    }
  }
  throw new Error(`Unclosed ${openChar}...${closeChar}: ${JSON.stringify(str.slice(openIndex, openIndex + 80))}`)
}

function skipWs(str, i) {
  while (i < str.length && /\s/.test(str[i])) i++
  return i
}

function stripComments(tex) {
  return tex
    .split('\n')
    .map(line => {
      let out = ''
      for (let i = 0; i < line.length; i++) {
        if (line[i] === '\\' && i + 1 < line.length) {
          out += line[i] + line[i + 1]
          i++
          continue
        }
        if (line[i] === '%') break
        out += line[i]
      }
      return out
    })
    .join('\n')
}

function parseBalancedFields(str, start) {
  const fields = []
  let i = start
  while (i < str.length) {
    i = skipWs(str, i)
    if (str[i] !== '{') break
    const [val, end] = balanced(str, i)
    fields.push(val)
    i = end
  }
  return { fields, end: i }
}

/** Parse LaTeX .aux and .toc files generated by pdflatex into a verified page/number map. */
function parseAuxAndToc(auxText, tocText, pageCount) {
  const labels = {}
  const bibcites = {}
  const toc = []

  // Parse \newlabel{key}{{num}{page}{title}{target}{...}}
  const newLabelRe = /\\newlabel\{([^}]+)\}\{/g
  let m
  while ((m = newLabelRe.exec(auxText))) {
    const key = m[1]
    const [inner] = balanced(auxText, m.index + m[0].length - 1)
    const { fields } = parseBalancedFields(inner, 0)
    if (fields.length >= 2) {
      const number = fields[0].trim()
      const page = Number(fields[1].trim())
      const target = fields[3] ? fields[3].trim() : ''
      if (Number.isFinite(page)) {
        labels[key] = [number, page, target]
        const norm = normalizeAnchorId(key)
        if (norm && norm !== key && !labels[norm]) {
          labels[norm] = [number, page, target]
        }
      }
    }
  }

  // Parse \bibcite{key}{num}
  const bibRe = /\\bibcite\{([^}]+)\}\{([^}]+)\}/g
  while ((m = bibRe.exec(auxText))) {
    bibcites[m[1]] = m[2]
  }

  // Parse \contentsline {section}{...}{page}{target}%
  const tocRe = /\\contentsline\s*\{([^}]+)\}/g
  while ((m = tocRe.exec(tocText))) {
    const level = m[1]
    const { fields } = parseBalancedFields(tocText, m.index + m[0].length)
    if (fields.length >= 2) {
      let titleField = fields[0].trim()
      let number = ''
      const numMatch = /^\\numberline\s*\{([^}]+)\}([\s\S]*)$/.exec(titleField)
      if (numMatch) {
        number = numMatch[1].trim()
        titleField = numMatch[2].trim()
      }
      const page = Number(fields[1].trim())
      const target = fields[2] ? fields[2].trim() : ''
      toc.push({ level, number, title: titleField, page, target })
    }
  }

  return { pages: pageCount, toc, labels, bibcites }
}

/** Run local pdflatex in a temp directory on extracted source files to verify pagination & build aux-map. */
function runPdflatexAux(entries, pdflatexBin, rootPrefix = '') {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'arith-tex-aux-'))
  try {
    for (const [rel, content] of entries) {
      const dest = path.join(tmpDir, rel)
      fs.mkdirSync(path.dirname(dest), { recursive: true })
      fs.writeFileSync(dest, content)
    }
    const workDir = rootPrefix ? path.join(tmpDir, rootPrefix) : tmpDir
    // Run up to 4 unmodified passes until cross-references settle so aux, toc, and page count match the published PDF.
    let lastOut = ''
    for (let pass = 0; pass < 4; pass++) {
      lastOut = execFileSync(pdflatexBin, ['-no-shell-escape', '-interaction=nonstopmode', '-halt-on-error', 'main.tex'], {
        cwd: workDir,
        encoding: 'utf8',
        maxBuffer: 64 * 1024 * 1024,
      })
      if (pass >= 2 && !/Rerun to get|Label\(s\) may have changed/.test(lastOut)) break
    }
    const pageMatch = lastOut.match(/Output written on main\.pdf \((\d+) pages?, (\d+) bytes\)/)
    const pages = pageMatch ? Number(pageMatch[1]) : null
    const pdfBytes = pageMatch ? Number(pageMatch[2]) : null
    const auxText = readUtf8(path.join(workDir, 'main.aux'))
    const tocText = fs.existsSync(path.join(workDir, 'main.toc')) ? readUtf8(path.join(workDir, 'main.toc')) : ''
    const parsed = parseAuxAndToc(auxText, tocText, pages)

    // Extract exact proof opening pages without altering pagination by writing \arithproofpage{idx}{page}
    // right after \origproof[#1] enters horizontal mode (after the Proof. label).
    const origMain = readUtf8(path.join(workDir, 'main.tex'))
    const hookBlock = [
      '\\makeatletter',
      '\\newcounter{arithproofidx}',
      '\\providecommand{\\arithproofpage}[2]{}',
      '\\NewCommandCopy{\\origarithproof}{\\proof}',
      '\\renewcommand{\\proof}[1][\\proofname]{\\origarithproof[#1]\\stepcounter{arithproofidx}\\protected@write\\@auxout{}{\\string\\arithproofpage{\\thearithproofidx}{\\thepage}}\\ignorespaces}',
      '\\makeatother',
      '\\begin{document}',
    ].join('\n')
    let proofPages = {}
    if (origMain.includes('\\begin{document}')) {
      fs.writeFileSync(path.join(workDir, 'main.tex'), origMain.replace('\\begin{document}', hookBlock))
      const hookOut = execFileSync(pdflatexBin, ['-no-shell-escape', '-interaction=nonstopmode', '-halt-on-error', 'main.tex'], {
        cwd: workDir,
        encoding: 'utf8',
        maxBuffer: 64 * 1024 * 1024,
      })
      const hookPages = hookOut.match(/Output written on main\.pdf \((\d+) pages?/)?.[1]
      if (Number(hookPages) === pages) {
        const hookAux = readUtf8(path.join(workDir, 'main.aux'))
        for (const m of hookAux.matchAll(/\\arithproofpage\{(\d+)\}\{(\d+)\}/g)) {
          proofPages[Number(m[1])] = Number(m[2])
        }
      }
    }
    return { ...parsed, pdfBytes, proofPages }
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true })
  }
}

/** Extract math macros and preamble info from main.tex. */
function extractMacrosAndPreamble(mainTex) {
  const clean = stripComments(mainTex)
  const docStart = clean.indexOf('\\begin{document}')
  const preamble = docStart >= 0 ? clean.slice(0, docStart) : clean
  const katexMacros = {}
  const textMacros = {}

  function scanCommands(src) {
    let i = 0
    while (i < src.length) {
      const idx = src.indexOf('\\', i)
      if (idx < 0) break
      const m = /^\\(newcommand|renewcommand|DeclareMathOperator)(\*?)\s*/.exec(src.slice(idx))
      if (!m) {
        i = idx + 1
        continue
      }
      const kind = m[1]
      let p = idx + m[0].length
      let name
      if (src[p] === '{') {
        ;[name, p] = balanced(src, p)
        name = name.trim()
      } else {
        const cm = /^\\[A-Za-z]+/.exec(src.slice(p))
        if (!cm) {
          i = p + 1
          continue
        }
        name = cm[0]
        p += cm[0].length
      }
      p = skipWs(src, p)
      let arity = 0
      if (src[p] === '[') {
        const [a, endA] = balanced(src, p, '[', ']')
        arity = Number(a.trim()) || 0
        p = skipWs(src, endA)
      }
      if (src[p] !== '{') {
        i = p + 1
        continue
      }
      const [body, endB] = balanced(src, p)
      if (kind === 'DeclareMathOperator') {
        katexMacros[name] = `\\operatorname{${body}}`
      } else if (kind === 'newcommand') {
        // Decide whether math macro vs text macro
        if (/^\\(?:href|emph|textbf|texttt|url)/.test(body.trim()) || arity > 0 && /\\href/.test(body)) {
          textMacros[name] = { arity, body }
        } else if (!/\\Needspace|\\par\b|\\DoNotLoad/.test(body) && body.trim()) {
          katexMacros[name] = body
        }
      }
      i = endB
    }
  }

  scanCommands(preamble)
  return { preamble, katexMacros, textMacros, scanCommands }
}

// Both the article and the discovery reader need the paper's own commands,
// including local declarations in its sections. No TeX is run here.
export function arithmeticNotation(entries, rootPrefix) {
  const main = entries.get(rootPrefix + 'main.tex').toString('utf8').replace(/\r\n/g, '\n')
  const notation = extractMacrosAndPreamble(main)
  for (const [rel, buf] of entries) {
    if (rel.startsWith(rootPrefix + 'sections/') && rel.endsWith('.tex')) {
      notation.scanCommands(stripComments(buf.toString('utf8').replace(/\r\n/g, '\n')))
    }
  }
  return notation
}

/** Compile a TikZ picture block into a dark-mode-adapted static SVG via pdflatex + dvisvgm. */
function compileTikzToDarkSvg(tikzSource, { katexMacros, preamble, auxMap, pdflatexBin, dvisvgmBin }) {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'arith-tikz-'))
  try {
    const tikzLibs = [...preamble.matchAll(/\\usetikzlibrary\{([^}]+)\}/g)].map(m => m[0]).join('\n')
    const macroDefs = Object.entries(katexMacros)
      .map(([k, v]) => {
        const maxArg = Math.max(0, ...[...v.matchAll(/#(\d)/g)].map(m => Number(m[1])))
        return maxArg > 0 ? `\\providecommand{${k}}[${maxArg}]{${v}}` : `\\providecommand{${k}}{${v}}`
      })
      .join('\n')

    // Substitute \eqref{...} and \ref{...} inside standalone TikZ nodes using verified auxMap numbers
    let resolvedTikz = tikzSource.replace(/\\(eq)?ref\{([^}]+)\}/g, (_, isEq, label) => {
      const num = auxMap?.labels?.[label]?.[0]
      if (!num) return isEq ? '(??)' : '??'
      return isEq ? `(${num})` : num
    })

    // Adapt light-mode paper TikZ colors to EverythingEquation's dark astronomical gold/cyan palette
    const darkTikz = resolvedTikz
      .replaceAll('black!12', 'GridLine')
      .replaceAll('black!65', 'MutedFg')
      .replaceAll('gray!60', 'DottedFg')
      .replaceAll('[gray,', '[DottedFg,')
      .replaceAll('Ink!60', 'RuleGold')
      .replaceAll('Ink!3', 'InkTint')
      .replaceAll('Ink!5', 'InkTint')
      .replaceAll('Teal!18', 'SeaTintStrong')
      .replaceAll('Teal!4', 'SeaTint')
      .replaceAll('Teal!5', 'SeaTint')
      .replaceAll('Teal!6', 'SeaTint')
      .replaceAll('sea!7', 'SeaTint')
      .replaceAll('fill=white', 'fill=CanvasBg')

    const texDoc = [
      '\\documentclass[tikz,border=8pt]{standalone}',
      '\\usepackage[T1]{fontenc}',
      '\\usepackage[utf8]{inputenc}',
      '\\usepackage{lmodern}',
      '\\usepackage{amsmath,amssymb,mathtools}',
      '\\usepackage{xcolor}',
      tikzLibs,
      '\\definecolor{CanvasBg}{HTML}{0F1418}',
      '\\definecolor{FgText}{HTML}{E6ECF0}',
      '\\definecolor{Ink}{HTML}{DFBD87}',
      '\\definecolor{ink}{HTML}{DFBD87}',
      '\\definecolor{InkTint}{HTML}{171D23}',
      '\\definecolor{Teal}{HTML}{6BC6CC}',
      '\\definecolor{sea}{HTML}{6BC6CC}',
      '\\definecolor{SeaTint}{HTML}{162A2E}',
      '\\definecolor{SeaTintStrong}{HTML}{1E3D44}',
      '\\definecolor{Rust}{HTML}{E88D67}',
      '\\definecolor{GridLine}{HTML}{233038}',
      '\\definecolor{MutedFg}{HTML}{9CB0BA}',
      '\\definecolor{DottedFg}{HTML}{556B77}',
      '\\definecolor{RuleGold}{HTML}{8E7751}',
      macroDefs,
      '\\begin{document}',
      '\\color{FgText}',
      darkTikz,
      '\\end{document}',
    ].join('\n')

    fs.writeFileSync(path.join(tmpDir, 'fig.tex'), texDoc)
    execFileSync(pdflatexBin, ['-interaction=nonstopmode', '-halt-on-error', 'fig.tex'], {
      cwd: tmpDir,
      encoding: 'utf8',
      maxBuffer: 8 * 1024 * 1024,
    })
    execFileSync(
      dvisvgmBin,
      ['--pdf', '--no-fonts', '--exact-bbox', '--zoom=1.35', '-o', 'fig.svg', 'fig.pdf'],
      { cwd: tmpDir, encoding: 'utf8', maxBuffer: 8 * 1024 * 1024 }
    )
    let svg = readUtf8(path.join(tmpDir, 'fig.svg'))
    // Ensure responsive SVG without hardcoded pt width/height clashing with CSS
    svg = svg.replace(/\s+width=['"][^'"]*['"]/, '').replace(/\s+height=['"][^'"]*['"]/, '')
    if (/<(?:script|foreignObject)\b|\bon[a-z]+\s*=|(?:xlink:)?href\s*=\s*["'](?!#)/i.test(svg)) {
      throw new Error('Generated SVG failed safety check')
    }
    return svg
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true })
  }
}

/** Strip \newcommand / \providecommand / \DeclareMathOperator declarations with arbitrary nested braces. */
function stripCommandDefs(src) {
  const re = /\\(?:newcommand|providecommand|DeclareMathOperator)\*?(?![A-Za-z])/g
  let out = ''
  let i = 0
  while (true) {
    re.lastIndex = i
    const m = re.exec(src)
    if (!m) return out + src.slice(i)
    let p = skipWs(src, re.lastIndex)
    if (src[p] === '{') {
      const [, endName] = balanced(src, p)
      p = skipWs(src, endName)
    } else if (src[p] === '\\') {
      const cm = /^\\[A-Za-z]+/.exec(src.slice(p))
      if (!cm) {
        out += src.slice(i, p + 1)
        i = p + 1
        continue
      }
      p = skipWs(src, p + cm[0].length)
    } else {
      out += src.slice(i, p)
      i = p
      continue
    }
    if (src[p] === '[') {
      const [, endOpt] = balanced(src, p, '[', ']')
      p = skipWs(src, endOpt)
    }
    if (src[p] === '[') {
      const [, endDef] = balanced(src, p, '[', ']')
      p = skipWs(src, endDef)
    }
    if (src[p] !== '{') {
      out += src.slice(i, p)
      i = p
      continue
    }
    const [, endBody] = balanced(src, p)
    out += src.slice(i, m.index)
    i = endBody
  }
}

/** Expand custom 1- or 2-arg text macros declared in the paper (e.g. \arxivref, \zenref, \openpaper). */
function expandTextMacros(src, textMacros) {
  let out = src
  for (const [name, { arity, body }] of Object.entries(textMacros)) {
    const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    const re = new RegExp(escaped + '(?![A-Za-z])', 'g')
    let result = ''
    let pos = 0
    while (true) {
      re.lastIndex = pos
      const m = re.exec(out)
      if (!m) {
        result += out.slice(pos)
        break
      }
      result += out.slice(pos, m.index)
      let p = re.lastIndex
      const args = []
      for (let k = 0; k < arity; k++) {
        p = skipWs(out, p)
        const [arg, end] = balanced(out, p)
        args.push(arg)
        p = end
      }
      let expanded = body
      for (let k = 0; k < arity; k++) {
        expanded = expanded.replaceAll('#' + (k + 1), args[k])
      }
      result += expanded
      pos = p
    }
    out = result
  }
  return out
}

/** Apply a callback to all occurrences of a 1-arg LaTeX command matching regex (regex must end right before `{`). */
function replaceCommand1(src, re, fn) {
  let out = ''
  let i = 0
  while (true) {
    re.lastIndex = i
    const m = re.exec(src)
    if (!m) return out + src.slice(i)
    let p = skipWs(src, re.lastIndex)
    if (src[p] !== '{') {
      out += src.slice(i, p)
      i = p
      continue
    }
    const [body, end] = balanced(src, p)
    out += src.slice(i, m.index) + fn(body, m)
    i = end
  }
}

/** Replace \href{url}{label} with balanced braces. */
function replaceHref(src, fn) {
  const re = /\\href(?![A-Za-z])/g
  let out = ''
  let i = 0
  while (true) {
    re.lastIndex = i
    const m = re.exec(src)
    if (!m) return out + src.slice(i)
    let p = skipWs(src, re.lastIndex)
    const [url, end1] = balanced(src, p)
    p = skipWs(src, end1)
    const [label, end2] = balanced(src, p)
    out += src.slice(i, m.index) + fn(url, label)
    i = end2
  }
}

/** Unwrap \resizebox[*]{width}{height}{body} to its inner body with balanced braces. */
function unwrapResizeBox(src) {
  const re = /\\resizebox\*?(?![A-Za-z])/g
  let out = ''
  let i = 0
  while (true) {
    re.lastIndex = i
    const m = re.exec(src)
    if (!m) return out + src.slice(i)
    let p = skipWs(src, re.lastIndex)
    if (src[p] !== '{') {
      out += src.slice(i, p)
      i = p
      continue
    }
    const [, endW] = balanced(src, p)
    p = skipWs(src, endW)
    if (src[p] !== '{') {
      out += src.slice(i, p)
      i = p
      continue
    }
    const [, endH] = balanced(src, p)
    p = skipWs(src, endH)
    if (src[p] !== '{') {
      out += src.slice(i, p)
      i = p
      continue
    }
    const [body, endBody] = balanced(src, p)
    out += src.slice(i, m.index) + body
    i = endBody
  }
}

/** Unwrap \texorpdfstring{tex}{pdf} to its TeX (first) argument with balanced braces. */
function unwrapTexOrPdfString(src) {
  const re = /\\texorpdfstring(?![A-Za-z])/g
  let out = ''
  let i = 0
  while (true) {
    re.lastIndex = i
    const m = re.exec(src)
    if (!m) return out + src.slice(i)
    let p = skipWs(src, re.lastIndex)
    if (src[p] !== '{') {
      out += src.slice(i, p)
      i = p
      continue
    }
    const [texArg, end1] = balanced(src, p)
    p = skipWs(src, end1)
    if (src[p] !== '{') {
      out += src.slice(i, p)
      i = p
      continue
    }
    const [, end2] = balanced(src, p)
    out += src.slice(i, m.index) + texArg
    i = end2
  }
}

/** Convert LaTeX inline accents and punctuation in prose (outside math and placeholders). */
function normalizeProsePunctuation(s) {
  const accentMap = {
    '"': '\u0308',
    "'": '\u0301',
    '`': '\u0300',
    '^': '\u0302',
    '~': '\u0303',
    v: '\u030c',
    k: '\u0328',
    u: '\u0306',
    c: '\u0327',
    H: '\u030b',
  }
  return s
    // Braced accents like \"o, \"{o}, \'e, \`a, \v{r}, \^o, \~n, \k{a}, \u{a}, \c{c}, \H{o}
    .replace(/\\(["'`^~vkucH])\{([A-Za-z])\}/g, (_, a, ch) => (ch + accentMap[a]).normalize())
    // Whitespace-separated letter accents like \v Cech, \v\nCech, \u a, \c c
    .replace(/\\([vkucH])\s+([A-Za-z])/g, (_, a, ch) => (ch + accentMap[a]).normalize())
    .replace(/\\(["'`^~])([A-Za-z])/g, (_, a, ch) => (ch + accentMap[a]).normalize())
    .replace(/\\ae(?![A-Za-z])/g, 'æ')
    .replace(/\\AE(?![A-Za-z])/g, 'Æ')
    .replace(/\\l(?![A-Za-z])/g, 'ł')
    .replace(/\\L(?![A-Za-z])/g, 'Ł')
    .replace(/\\o(?![A-Za-z])/g, 'ø')
    .replace(/\\O(?![A-Za-z])/g, 'Ø')
    .replace(/\\S(?![A-Za-z])/g, '§')
    .replace(/\\par(?![A-Za-z])/g, '\n\n')
    .replace(/\\(?:qquad|quad|enspace|hfill|,|;| )/g, ' ')
    .replaceAll('---', ', ')
    .replaceAll('--', '–')
    .replace(/\\textquotedblleft(?![A-Za-z])(?:\{\})?/g, '“')
    .replace(/\\textquotedblright(?![A-Za-z])(?:\{\})?/g, '”')
    .replace(/\\textquoteleft(?![A-Za-z])(?:\{\})?/g, '‘')
    .replace(/\\textquoteright(?![A-Za-z])(?:\{\})?/g, '’')
    .replaceAll('``', '“')
    .replaceAll("''", '”')
    .replaceAll('~', ' ')
    .replaceAll('\\_', '_')
    .replaceAll('\\&', '&')
    .replaceAll('\\%', '%')
    .replaceAll('\\#', '#')
    .replaceAll('\\$', '$')
}

/** Split top-level align rows on `\\` without splitting inside nested environments like pmatrix/array/cases. */
function splitAlignRows(body) {
  const rows = []
  let depth = 0
  let start = 0
  for (let i = 0; i < body.length; i++) {
    if (body.startsWith('\\begin{', i)) {
      depth++
      i += 6
      continue
    }
    if (body.startsWith('\\end{', i)) {
      depth = Math.max(0, depth - 1)
      i += 4
      continue
    }
    if (depth === 0 && body[i] === '\\' && body[i + 1] === '\\') {
      rows.push(body.slice(start, i))
      i++
      // skip optional [spacing]
      const sp = /^\[[^\]]*\]/.exec(body.slice(i + 1))
      if (sp) i += sp[0].length
      start = i + 1
    }
  }
  const tail = body.slice(start)
  if (tail.trim()) rows.push(tail)
  return rows
}

/** Clean LaTeX \begin{array}{...} column specs (e.g. @{...}) for KaTeX compatibility. */
function cleanArrayColumnSpecs(tex) {
  const re = /\\begin\{array\}/g
  let out = ''
  let i = 0
  while (true) {
    re.lastIndex = i
    const m = re.exec(tex)
    if (!m) return out + tex.slice(i)
    let p = skipWs(tex, re.lastIndex)
    if (tex[p] !== '{') {
      out += tex.slice(i, p)
      i = p
      continue
    }
    const [rawSpec, endSpec] = balanced(tex, p)
    // Strip @{...} and !{...} with balanced braces
    let spec = ''
    for (let k = 0; k < rawSpec.length; k++) {
      if ((rawSpec[k] === '@' || rawSpec[k] === '!') && rawSpec[k + 1] === '{') {
        const [, endSkip] = balanced(rawSpec, k + 1)
        k = endSkip - 1
      } else {
        spec += rawSpec[k]
      }
    }
    out += tex.slice(i, m.index) + `\\begin{array}{${spec.trim()}}`
    i = endSpec
  }
}

/** Prepare TeX math expression for KaTeX (output: 'htmlAndMathml', throwOnError: true, strict: 'ignore'). */
function sanitizeMathForKatex(tex) {
  return cleanArrayColumnSpecs(tex)
    .replace(/\\(?:toprule|midrule|bottomrule)(?![A-Za-z])/g, '\\hline')
    .replaceAll('\\allowbreak', '')
    .replaceAll('\\qedhere', '')
    .replaceAll('\\begin{split}', '\\begin{aligned}')
    .replaceAll('\\end{split}', '\\end{aligned}')
    .replace(/\\(?:nonumber|notag)(?![A-Za-z])/g, '')
    .trim()
}

/** Expand \input{sections/...} recursively in exact LaTeX order and segment into ordered chapter descriptors. */
function loadOrderedChapters(entries, auxMap, rootPrefix = '', slugId = '') {
  const mainKey = rootPrefix + 'main.tex'
  const mainTex = stripComments(entries.get(mainKey).toString('utf8').replace(/\r\n/g, '\n'))
  const docStart = mainTex.indexOf('\\begin{document}')
  const docEnd = mainTex.indexOf('\\end{document}')
  if (docStart < 0 || docEnd < 0) throw new Error('main.tex missing document environment')
  const docBody = mainTex.slice(docStart + '\\begin{document}'.length, docEnd)

  // Recursively expand \input{...} while preserving source-file markers so every split chapter
  // knows its exact originating .tex path without losing or duplicating content.
  const FSTART = '\x00FSTART:'
  const FEND = '\x00FEND\x00'
  function expandInputs(tex, depth = 0) {
    if (depth > 16) throw new Error('Nested \\input depth limit exceeded')
    return tex.replace(/\\input\{([^}]+)\}/g, (_, rawRel) => {
      const relInput = rawRel.endsWith('.tex') ? rawRel : rawRel + '.tex'
      const rel = entries.has(rootPrefix + relInput) ? rootPrefix + relInput : relInput
      if (!entries.has(rel)) throw new Error(`Missing \\input file in source zip: ${rel}`)
      const rawText = stripComments(entries.get(rel).toString('utf8').replace(/\r\n/g, '\n'))
      return `\n${FSTART}${rel}\x00\n${expandInputs(rawText, depth + 1)}\n${FEND}\n`
    })
  }
  const stripFileMarkers = text => text.replace(/\x00FSTART:[^\x00]+\x00|\x00FEND\x00/g, '')

  const expanded = expandInputs(docBody)
  const numericAppendix = /\\renewcommand\{\\thesection\}\{A\\arabic\{section\}\}/.test(expanded)

  // Walk the expanded stream sequentially to collect exact structural boundaries.
  const events = []
  const fileStack = [mainKey]
  const scanRe = /\x00FSTART:([^\x00]+)\x00|\x00FEND\x00|\\appendix(?![A-Za-z])|\\begin\{abstract\}|\\begin\{thebibliography\}|\\section(\*?)\s*\{/g
  let m
  let inAppendix = false
  while ((m = scanRe.exec(expanded))) {
    if (m[1]) {
      fileStack.push(m[1])
      continue
    }
    if (m[0] === FEND) {
      if (fileStack.length > 1) fileStack.pop()
      continue
    }
    if (m[0].startsWith('\\appendix')) {
      inAppendix = true
      continue
    }
    const sourceFile = fileStack[fileStack.length - 1]
    if (m[0] === '\\begin{abstract}') {
      const endTag = expanded.indexOf('\\end{abstract}', m.index)
      if (endTag < 0) throw new Error('Unclosed abstract environment')
      events.push({
        kind: 'abstract',
        index: m.index,
        bodyStart: m.index + m[0].length,
        bodyEnd: endTag,
        sourceFile,
      })
      scanRe.lastIndex = endTag + '\\end{abstract}'.length
      continue
    }
    if (m[0] === '\\begin{thebibliography}') {
      const endTag = expanded.indexOf('\\end{thebibliography}', m.index)
      if (endTag < 0) throw new Error('Unclosed thebibliography environment')
      events.push({
        kind: 'references',
        index: m.index,
        bodyStart: m.index,
        bodyEnd: endTag + '\\end{thebibliography}'.length,
        sourceFile,
      })
      scanRe.lastIndex = endTag + '\\end{thebibliography}'.length
      continue
    }
    // \section or \section* with balanced braces
    const starred = m[2] === '*'
    const braceIdx = m.index + m[0].length - 1
    const [rawTitleTex, endTitle] = balanced(expanded, braceIdx)
    let after = endTitle
    let sectionLabel = null
    const lblM = /^\s*\\label\{([^}]+)\}/.exec(expanded.slice(after))
    if (lblM) {
      sectionLabel = lblM[1]
      after += lblM[0].length
    }
    events.push({
      kind: 'section',
      starred,
      inAppendix,
      index: m.index,
      bodyStart: after,
      rawTitleTex,
      sectionLabel,
      sourceFile,
    })
    scanRe.lastIndex = after
  }

  const chapters = []
  let sectionNum = 0
  let appendixNum = 0

  for (let i = 0; i < events.length; i++) {
    const ev = events[i]
    const nextEventIndex = i + 1 < events.length ? events[i + 1].index : expanded.length

    if (ev.kind === 'abstract') {
      chapters.push({
        slug: 'abstract',
        leadKey: 'abstract',
        title: 'Abstract',
        number: '',
        sourceFile: ev.sourceFile,
        firstPage: 1,
        sectionLabel: null,
        text: stripFileMarkers(expanded.slice(ev.bodyStart, ev.bodyEnd)).trim(),
      })
      continue
    }

    if (ev.kind === 'references') {
      const tocEntry = auxMap.toc.find(t => /^References$/i.test(t.title))
      chapters.push({
        slug: 'references',
        leadKey: 'references',
        title: 'References',
        number: '',
        sourceFile: ev.sourceFile,
        firstPage: tocEntry?.page ?? auxMap.pages,
        sectionLabel: 'sec:references',
        text: stripFileMarkers(expanded.slice(ev.bodyStart, ev.bodyEnd)),
        isReferences: true,
      })
      continue
    }

    // Slice exact section content up to the next section/references boundary (or \appendix / preamble before references)
    let rawSlice = expanded.slice(ev.bodyStart, nextEventIndex)
    // Remove trailing \appendix / \renewcommand{\thesection}{...} / bibliography preamble commands that sit right before the next boundary
    rawSlice = rawSlice
      .replace(/\\appendix(?![A-Za-z])[\s\S]*$/m, match => {
        // Only strip trailing appendix switch if nothing substantial follows before next section
        return /\\(?:section|subsection|begin\{)/.test(match) ? match : ''
      })
      .replace(/\\renewcommand\{\\theH?section\}\{[^}]*\}/g, '')
    const afterSec = stripFileMarkers(rawSlice)
    const rawTitle = normalizeProsePunctuation(ev.rawTitleTex.replace(/\s+/g, ' ').trim())

    let number = ''
    let slug = ''
    let leadKey = ''
    if (ev.starred) {
      slug = /contributions/i.test(rawTitle)
        ? 'contributions'
        : rawTitle.split(/\s+/)[0].toLowerCase().replace(/[^a-z0-9-]+/g, '')
      leadKey = slug
    } else if (ev.inAppendix) {
      if (numericAppendix) {
        number = 'A' + (++appendixNum)
        slug = 'appendix-' + number.toLowerCase()
      } else {
        number = String.fromCharCode(65 + appendixNum++)
        slug = 'appendix-' + number.toLowerCase()
      }
      leadKey = number
    } else {
      number = String(++sectionNum)
      slug = 'section-' + number
      leadKey = number
    }

    const tocEntry =
      (number && auxMap.toc.find(t => t.level === 'section' && t.number === number)) ||
      auxMap.toc.find(t => t.level === 'section' && t.title.toLowerCase().includes(rawTitle.toLowerCase().slice(0, 14)))
    const labelPage = ev.sectionLabel && auxMap.labels[ev.sectionLabel]?.[1]
    const firstPage = labelPage ?? tocEntry?.page ?? 1

    const chObj = {
      slug,
      leadKey,
      title: rawTitle,
      number,
      sourceFile: ev.sourceFile,
      firstPage,
      sectionLabel: ev.sectionLabel,
      text: afterSec,
    }
    if (slugId === 'common-arithmetic-integers') {
      chObj.partGroup = classifyPaperVPartGroup(chObj)
    }
    chapters.push(chObj)
  }

  for (let i = 0; i < chapters.length; i++) {
    chapters[i].lastPage = i + 1 < chapters.length ? chapters[i + 1].firstPage : auxMap.pages
    if (chapters[i].slug === 'abstract') chapters[i].lastPage = 1
    if (slugId === 'common-arithmetic-integers' && !chapters[i].partGroup) {
      chapters[i].partGroup = classifyPaperVPartGroup(chapters[i])
    }
  }
  return chapters
}

/** Extract structured plain text + exact block/anchor offsets from rendered chapter HTML for low-memory indexing. */
function buildTextIndexRecord(chSlug, finalHtml, auxMap) {
  const s = chapterHtml(finalHtml)
  for (const a of s.anchors) {
    if (auxMap?.labels?.[a.id]) a.page = auxMap.labels[a.id][1]
  }
  const anchorById = new Map(s.anchors.map(a => [a.id, a]))
  const blocks = []
  const blockRe = /<section class="edition-(result|proof)(?:[^"]*)" id="([^"]+)"(?: data-source-page="(\d+)")?(?: data-kind="([^"]+)")?(?: data-number="([^"]*)")?>([\s\S]*?)<\/section>/g
  let m
  while ((m = blockRe.exec(finalHtml))) {
    const { text, anchors } = chapterHtml(m[0])
    const id = m[2]
    const attrPage = m[3] ? Number(m[3]) : null
    const page = attrPage ?? anchors.map(a => auxMap?.labels?.[a.id]?.[1]).find(Boolean) ?? null
    const kind = m[4] || id.split('-')[0]
    const number = m[5] !== undefined ? (m[5] || undefined) : (kind === 'proof' ? undefined : id.split('-').slice(1).join('-'))
    const offset = anchorById.get(id)?.offset ?? 0
    blocks.push({ id, kind, ...(number ? { number } : {}), text, page, offset, anchor: id })
  }
  return { version: 1, slug: chSlug, text: s.text, anchors: s.anchors, blocks }
}

/** Compile one multi-file arithmetic edition by slug. */
export function compileArithmeticTexEdition(slug, options = {}) {
  const {
    skipPdf = false,
    forcePdf = false,
    skipFigures = false,
    mode = slug === 'common-arithmetic-integers' ? 'gz' : 'plain',
    chaptersFilter = null,
    auxOnly = false,
    pdflatexBin = DEFAULT_PDFLATEX,
    dvisvgmBin = DEFAULT_DVISVGM,
  } = options
  const isGz = mode === 'gz'
  if (isGz !== (slug === 'common-arithmetic-integers')) throw Error('Storage mode does not match reader for ' + slug)
  if (!isGz && (chaptersFilter || auxOnly)) throw Error('Partial builds require the compressed reader')

  const sourceZipRel = `/publications/research-editions/${slug}-source.zip`
  const sourceZipPath = path.join('public', sourceZipRel)
  const pdfRel = `/publications/research-editions/${slug}.pdf`
  const pdfPath = path.join('public', pdfRel)
  if (!fs.existsSync(sourceZipPath)) throw new Error(`Missing source zip: ${sourceZipPath}`)
  if (!fs.existsSync(pdfPath)) throw new Error(`Missing PDF: ${pdfPath}`)

  const sourceSha256 = sha256(fs.readFileSync(sourceZipPath))
  const pdfSha256 = sha256(fs.readFileSync(pdfPath))
  const entries = readZipEntries(sourceZipPath)
  const mainKey = entries.has('main.tex')
    ? 'main.tex'
    : [...entries.keys()].find(k => k.endsWith('/main.tex'))
  if (!mainKey) throw new Error(`main.tex not found in ${sourceZipPath}`)
  const rootPrefix = mainKey.slice(0, mainKey.length - 'main.tex'.length)

  const auxMapDir = path.join('research-audit', slug)
  const auxMapPath = path.join(auxMapDir, 'aux-map.json')
  let auxMap
  const canReuseAux = (skipPdf || (isGz && !forcePdf)) && fs.existsSync(auxMapPath)
  if (canReuseAux) {
    auxMap = JSON.parse(readUtf8(auxMapPath))
    if (auxMap.sourceSha256 !== sourceSha256) {
      throw new Error(`Cached aux-map sourceSha256 mismatch for ${slug}; rerun with --force-pdf`)
    }
  } else {
    const compiled = runPdflatexAux(entries, pdflatexBin, rootPrefix)
    auxMap = {
      id: slug,
      sha256: pdfSha256,
      sourceSha256,
      texSha256: sourceSha256,
      pages: compiled.pages,
      rebuiltPdfBytes: compiled.pdfBytes,
      toc: compiled.toc,
      labels: compiled.labels,
      bibcites: compiled.bibcites,
      proofPages: compiled.proofPages,
    }
    fs.mkdirSync(auxMapDir, { recursive: true })
    fs.writeFileSync(auxMapPath, JSON.stringify(auxMap, null, 2) + '\n')
  }

  const { preamble, katexMacros, textMacros } = arithmeticNotation(entries, rootPrefix)

  const introductions = fs.existsSync('scripts/arithmetic-introductions.json')
    ? JSON.parse(readUtf8('scripts/arithmetic-introductions.json'))[slug] || {}
    : {}

  const chapters = loadOrderedChapters(entries, auxMap, rootPrefix, slug)
  // The deposited PDF (including any cover) determines web destinations.
  // TeX page references in the author's prose retain printed numbering.
  const physical = JSON.parse(readUtf8('research-audit/iv-vi/pdf-map.json'))[slug]
  if (auxMap.sha256 !== pdfSha256 || !physical || chapters.length !== Object.keys(physical).length)
    throw Error('Check physical destinations against this deposit before converting ' + slug)
  for (const ch of chapters) {
    const {firstPage, lastPage} = physical[ch.slug]
    if (!(1 <= firstPage && firstPage <= lastPage && lastPage <= auxMap.pages)) throw Error('Bad PDF range ' + ch.slug)
    Object.assign(ch, {firstPage, lastPage})
  }
  for (const entry of Object.values(auxMap.labels)) entry[0] = entry[0].replace(/^\{([A-Z0-9]+)\}$/, '$1')
  const baseRoute = `/research/${slug}/`

  // Validate requested chapter filter slugs against the authoritative chapter list
  if (chaptersFilter && chaptersFilter.size) {
    const validSlugs = new Set(chapters.map(c => c.slug))
    for (const reqSlug of chaptersFilter) {
      if (!validSlugs.has(reqSlug)) {
        throw new Error(`Unknown chapter slug "${reqSlug}" for ${slug} (total chapters: ${chapters.length})`)
      }
    }
  }

  const outDir = path.join('content/research-editions', slug)
  const textOutDir = path.join(outDir, 'text')
  const figOutDir = path.join('public/publications/research-editions', slug, 'figures')
  fs.mkdirSync(outDir, { recursive: true })
  if (isGz) fs.mkdirSync(textOutDir, { recursive: true })
  fs.mkdirSync(figOutDir, { recursive: true })

  // In incremental gz mode, preserve previously audited chapters not in this batch
  const auditPath = path.join('research-audit', `editorial-audit-${slug}.json`)
  const priorAudit = isGz && fs.existsSync(auditPath) ? JSON.parse(readUtf8(auditPath)) : null
  const priorAuditBySlug = new Map((priorAudit?.chapters || []).map(c => [c.slug, c]))
  const priorManifestPath = path.join(outDir, 'chapters.json')
  const priorManifest = isGz && fs.existsSync(priorManifestPath) ? JSON.parse(readUtf8(priorManifestPath)) : []
  const priorManifestBySlug = new Map(priorManifest.map(c => [c.slug, c]))

  // Track which chapters will be compiled after this run so references to queued chapters
  // point to the exact placeholder and printed PDF page instead of a nonexistent anchor.
  const willBeCompiled = new Set()
  if (isGz) {
    for (const ch of chapters) {
      const inThisRun = !auxOnly && (!chaptersFilter || chaptersFilter.has(ch.slug))
      const gzFile = path.join(outDir, `${ch.slug}.html.gz`)
      const txtFile = path.join(textOutDir, `${ch.slug}.txt.gz`)
      const existsOnDisk = fs.existsSync(gzFile) && fs.existsSync(txtFile)
      const prev = priorManifestBySlug.get(ch.slug)
      if (inThisRun || (existsOnDisk && (prev?.compiled ?? true))) {
        willBeCompiled.add(ch.slug)
      }
    }
  }

  // First pass: register every label, bibitem, and proof-index offset across ALL chapters.
  const refTargets = {}
  const citeTargets = {}
  const chapterStartProofIdx = new Map()
  const chapterStartFigureNum = new Map()
  let bibCounter = 0
  let runningProofCount = 0
  let runningFigureCount = 0
  for (const ch of chapters) {
    chapterStartProofIdx.set(ch.slug, runningProofCount)
    chapterStartFigureNum.set(ch.slug, runningFigureCount)
    runningProofCount += (ch.text.match(/\\begin\{proof\}/g) || []).length
    runningFigureCount += (ch.text.match(/\\begin\{figure\}/g) || []).length
    const targetIsCompiled = !isGz || willBeCompiled.has(ch.slug)
    const targetHref = (aid, auxPage) => {
      if (targetIsCompiled) return baseRoute + ch.slug + '#' + aid
      const p = auxPage ?? ch.firstPage
      return p && p !== ch.firstPage ? `${baseRoute}${ch.slug}?page=${p}` : `${baseRoute}${ch.slug}`
    }
    if (ch.sectionLabel) {
      const aid = normalizeAnchorId(ch.sectionLabel)
      const auxEntry = auxMap.labels[ch.sectionLabel]
      refTargets[ch.sectionLabel] = [targetHref(aid, auxEntry?.[1]), auxEntry?.[0] ?? ch.number]
    }
    for (const [, label] of ch.text.matchAll(/\\label\{([^}]+)\}/g)) {
      const aid = normalizeAnchorId(label)
      const auxEntry = auxMap.labels[label]
      refTargets[label] = [targetHref(aid, auxEntry?.[1]), auxEntry?.[0] ?? '?']
    }
    for (const [, key] of ch.text.matchAll(/\\bibitem(?:\[[^\]]*\])?\{([^}]+)\}/g)) {
      const num = auxMap.bibcites[key] || String(++bibCounter)
      citeTargets[key] = [targetIsCompiled ? baseRoute + ch.slug + '#cite-' + normalizeAnchorId(key) : baseRoute + ch.slug, num]
    }
  }

  const issues = []
  const chapterIndex = []
  const auditBySlug = new Map(priorAuditBySlug)
  const proofsAndResults = {}
  const resultUrls = []
  const allNumberedEquations = []
  const allFigures = []
  const allBibKeys = []
  let totalTables = 0
  let globalProofIdx = 0
  let globalFigureNum = 0
  let mainThmCounter = 0

  const figLookup = FIGURE_CONFIG[slug] || {}

  for (const ch of chapters) {
    const { slug: chSlug, title, number: secNum, firstPage, lastPage, sourceFile, partGroup } = ch
    const shouldCompile = !auxOnly && (!chaptersFilter || chaptersFilter.has(chSlug))

    if (isGz && !shouldCompile) {
      const stats = priorAuditBySlug.get(chSlug)?.inventory
      if (priorAuditBySlug.has(chSlug) && !stats) throw Error('Rebuild all chapters once for complete audit totals')
      if (stats) {
        for (const [kind, count] of Object.entries(stats.environments)) proofsAndResults[kind] = (proofsAndResults[kind] || 0) + count
        totalTables += priorAuditBySlug.get(chSlug).tables
        resultUrls.push(...stats.results)
        allNumberedEquations.push(...stats.numbers)
        allBibKeys.push(...stats.bibliography)
      }
      const gzFile = path.join(outDir, `${chSlug}.html.gz`)
      const txtFile = path.join(textOutDir, `${chSlug}.txt.gz`)
      const existsOnDisk = fs.existsSync(gzFile) && fs.existsSync(txtFile)
      const prev = priorManifestBySlug.get(chSlug)
      const htmlGzBytes = existsOnDisk ? fs.statSync(gzFile).size : 0
      const txtGzBytes = existsOnDisk ? fs.statSync(txtFile).size : 0
      if (!existsOnDisk) auditBySlug.delete(chSlug)
      chapterIndex.push({
        slug: chSlug,
        number: secNum,
        title,
        ...(partGroup ? { partGroup } : {}),
        firstPage,
        lastPage,
        pageStart: firstPage,
        pageEnd: lastPage,
        sourceFile,
        compiled: existsOnDisk && (prev?.compiled ?? true),
        htmlGzBytes,
        txtGzBytes,
      })
      continue
    }

    globalProofIdx = chapterStartProofIdx.get(chSlug) ?? globalProofIdx
    globalFigureNum = chapterStartFigureNum.get(chSlug) ?? globalFigureNum
    const chUrl = baseRoute + chSlug
    const parts = []
    const usedIds = new Set()
    const environments = {}
    const resultStart = resultUrls.length, bibStart = allBibKeys.length

    const registerId = id => {
      if (usedIds.has(id)) {
        issues.push(`${chSlug}: duplicate anchor id #${id}`)
      }
      usedIds.add(id)
      return id
    }
    const mark = (html, block = false) => {
      const token = '⟦' + (parts.push(html) - 1) + '⟧'
      return block ? '\n\n' + token + '\n\n' : token
    }
    const spanAnchor = rawLabel => {
      const id = normalizeAnchorId(rawLabel)
      if (usedIds.has(id)) return ''
      usedIds.add(id)
      return `<span id="${escHtml(id)}"></span>`
    }
    const renderRef = (label, wrap = false) => {
      const target = refTargets[label]
      if (!target) {
        issues.push(`${chSlug}: unresolved \\ref{${label}}`)
        return '??'
      }
      const text = wrap ? `(${target[1]})` : target[1]
      return `<a href="${escHtml(target[0])}">${escHtml(text)}</a>`
    }

    let subCount = 0
    let subNum = 0
    let envCounter = 0
    let proseCounter = 0
    let chProofCount = 0
    let displayCount = 0
    let inlineCount = 0
    let eqCounter = 0
    let chTables = 0
    let chFigures = 0
    let chBibCount = 0
    const chNumberedEqs = []
    const chAnchors = []

    const renderMath = (rawTex, block, envKind) => {
      const labels = []
      let tex = rawTex
        .replace(/\\label\{([^}]+)\}/g, (_, l) => {
          labels.push(l)
          return ''
        })
        .replace(/\\(eq)?ref\{([^}]+)\}/g, (_, isEq, l) => {
          const t = refTargets[l]
          if (!t) {
            issues.push(`${chSlug}: unresolved math ref ${l}`)
            return '??'
          }
          return isEq ? `(${t[1]})` : t[1]
        })

      const nums = []
      if (envKind === 'equation') {
        const expected = labels.length && auxMap.labels[labels[0]]?.[0]
        const num = expected || `${secNum}.${++eqCounter}`
        if (expected) {
          const tail = Number(expected.split('.').at(-1))
          if (Number.isFinite(tail)) eqCounter = Math.max(eqCounter, tail)
        }
        nums.push(num)
      } else if (envKind === 'align' || envKind === 'gather') {
        const rawRows = splitAlignRows(rawTex)
        for (const row of rawRows) {
          if (/\\(?:nonumber|notag)(?![A-Za-z])/.test(row) || !row.trim()) continue
          const rowLabels = [...row.matchAll(/\\label\{([^}]+)\}/g)].map(x => x[1])
          const expected = rowLabels.length && auxMap.labels[rowLabels[0]]?.[0]
          const num = expected || `${secNum}.${++eqCounter}`
          if (expected) {
            const tail = Number(expected.split('.').at(-1))
            if (Number.isFinite(tail)) eqCounter = Math.max(eqCounter, tail)
          }
          nums.push(num)
        }
      }

      // An explicitly tagged equation already has the AUX number in eq-nos.
      // Keep local \tag in unnumbered displays, where it supplies the only label.
      if (envKind === 'equation') tex = tex.replace(/\\tag\{([^{}]+)\}/g, (_, tag) => {
        if (nums[0] !== tag) throw Error('Equation tag disagrees with AUX in ' + chSlug)
        return ''
      })
      tex = sanitizeMathForKatex(tex)
      if (envKind === 'align' || envKind === 'align*') {
        tex = `\\begin{aligned}${tex}\\end{aligned}`
      } else if (envKind === 'gather' || envKind === 'gather*') {
        tex = `\\begin{gathered}${tex}\\end{gathered}`
      }
      const key = block ? `display-${++displayCount}` : `inline-${++inlineCount}`
      try {
        const rendered = katex
          .renderToString(tex, {
            displayMode: block,
            output: 'htmlAndMathml',
            macros: { ...katexMacros },
            strict: 'ignore',
            trust: false,
            throwOnError: true,
          })
          // Work around KaTeX 0.18.2 tall-delimiter SVG path typo ("z\nMM319 ...").
          .replace(/(<path\b[^>]*\bd="[^"]*)\bMM(?=\d)/g, '$1M')
        if (!block) return mark(rendered)
        registerId(key)
        chAnchors.push(key)
        const labelSpans = labels
          .map(l => {
            const aid = normalizeAnchorId(l)
            chAnchors.push(aid)
            return spanAnchor(l)
          })
          .join('')
        if (nums.length) {
          chNumberedEqs.push(...nums)
          allNumberedEquations.push(...nums)
        }
        const eqNosHtml = nums.length
          ? `<span class="eq-nos">${nums.map(n => `(${escHtml(n)})`).join('<br>')}</span>`
          : ''
        return mark(`<div class="edition-formula" id="${key}">${labelSpans}${rendered}${eqNosHtml}</div>`, true)
      } catch (err) {
        issues.push(`${chSlug} ${key} KaTeX error: ${err.message}`)
        return mark(`<pre class="katex-error">${escHtml(tex)}</pre>`, block)
      }
    }

    let s = ch.text
    // Strip macro definitions inside body (already scanned)
    s = stripCommandDefs(s)
    s = expandTextMacros(s, textMacros)

    // Remove layout-only commands
    s = unwrapResizeBox(s)
    s = unwrapTexOrPdfString(s)
    s = s
      .replace(/\\phantomsection(?![A-Za-z])/g, '')
      .replace(/\\addcontentsline\{[^}]*\}\{[^}]*\}\{[^}]*\}/g, '')
      .replace(/\\Needspace\{[^}]*\}/g, '')
      .replace(/\\(?:setlength|renewcommand)\{[^}]*\}\{[^}]*\}/g, '')
      .replace(/\\(?:vspace|hspace)\*?\{[^}]*\}/g, '')
      .replace(/\\interlinepenalty\s*=?\s*\d+/g, '')
      .replace(/\\begin\{thebibliography\}\{[^}]*\}/g, '')
      .replace(/\\end\{thebibliography\}/g, '')
      .replace(/\\(?:begin|end)\{center\}/g, '')
      .replace(/\\(?:small|footnotesize|normalsize|large|centering|noindent|raggedright|smallskip|medskip|bigskip|clearpage|pagebreak|begingroup|endgroup|itshape|leavevmode|allowdisplaybreaks(?:\[\d+\])?)(?![A-Za-z])/g, '')

    // In gz mode (Paper V), promote prose-style \emph{Theorem.}/\emph{Claim.}/\emph{Proof.} blocks
    // before math protection so interior \[...\] display equations remain inside the statement block.
    if (isGz) {
      s = s
        .replace(/([^\n])\s+(\\emph\{(?:Theorem|Proposition|Lemma|Corollary|Claim|Definition|Remark|Proof)(?:[^}]*?)\.\})/g, '$1\n\n$2')
        .replace(/\n(\\emph\{(?:Theorem|Proposition|Lemma|Corollary|Claim|Definition|Remark|Proof)(?:[^}]*?)\.\})/g, '\n\n$1')
      const proseChunks = s.split(/(\n\s*\n)/)
      for (let pi = 0; pi < proseChunks.length; pi++) {
        const chunk = proseChunks[pi]
        const trimmed = chunk.trim()
        const pm = /^\\emph\{(Theorem|Proposition|Lemma|Corollary|Claim|Definition|Remark|Proof)([^}]*?)\.\}\s*([\s\S]+)$/.exec(trimmed)
        if (pm) {
          const [, rawKind, rawSuffix, bodyText] = pm
          const normKind = rawKind.toLowerCase()
          const headingText = `${rawKind}${rawSuffix}`.trim()
          const startIdx = chunk.indexOf(trimmed)
          proseChunks[pi] =
            chunk.slice(0, startIdx) +
            `\\begin{prose_${normKind}}[${headingText}]\n${bodyText.trim()}\n\\end{prose_${normKind}}` +
            chunk.slice(startIdx + trimmed.length)
        }
      }
      s = proseChunks.join('')
    }

    // Compile figures (\begin{figure}...\end{figure}) including TikZ SVGs + figcaptions
    s = s.replace(/\\begin\{figure\}(?:\[[^\]]*\])?([\s\S]*?)\\end\{figure\}/g, (_, figBody) => {
      globalFigureNum++
      chFigures++
      const labelMatch = /\\label\{([^}]+)\}/.exec(figBody)
      const figLabel = labelMatch ? labelMatch[1] : `fig-${chSlug}-${chFigures}`
      const figId = registerId(normalizeAnchorId(figLabel))
      chAnchors.push(figId)
      const auxFig = auxMap.labels[figLabel]
      const figNum = auxFig?.[0] || String(globalFigureNum)
      const figPage = physical[chSlug].pages[figId]

      const tikzMatch = /\\begin\{tikzpicture\}[\s\S]*?\\end\{tikzpicture\}/.exec(figBody)
      if (!tikzMatch) {
        issues.push(`${chSlug}: figure ${figLabel} missing tikzpicture`)
        return ''
      }
      const cfg = figLookup[figLabel] || figLookup[figId] || {
        name: `${chSlug}-fig-${chFigures}`,
        alt: `Diagram for Figure ${figNum}.`,
      }
      const svgFile = path.join(figOutDir, `${cfg.name}.svg`)
      const svgWebPath = `/publications/research-editions/${slug}/figures/${cfg.name}.svg`
      if (!skipFigures || !fs.existsSync(svgFile)) {
        const svgContent = compileTikzToDarkSvg(tikzMatch[0], {
          katexMacros,
          preamble,
          auxMap,
          pdflatexBin,
          dvisvgmBin,
        })
        fs.writeFileSync(svgFile, svgContent)
      }
      allFigures.push({ id: figId, label: figLabel, number: figNum, page: figPage, src: svgWebPath, alt: cfg.alt })

      // Render caption with inline math and formatting
      let captionHtml = ''
      const capRe = /\\caption(?![A-Za-z])/g
      const capM = capRe.exec(figBody)
      if (capM) {
        const p = skipWs(figBody, capRe.lastIndex)
        const [capRaw] = balanced(figBody, p)
        const capInline = capRaw
          .replace(/\\\(([\s\S]*?)\\\)|(?<!\\)\$([\s\S]*?)(?<!\\)\$/g, (__, a, b) => renderMath(a ?? b, false, null))
          .replace(/\\(eq)?ref\{([^}]+)\}/g, (__, isEq, l) => mark(renderRef(l, !!isEq)))
        const capFormatted = replaceCommand1(
          replaceCommand1(normalizeProsePunctuation(capInline), /\\emph(?![A-Za-z])/g, v => mark('<em>') + v + mark('</em>')),
          /\\textbf(?![A-Za-z])/g,
          v => mark('<strong>') + v + mark('</strong>')
        )
        const capClean = capFormatted.replace(/\s+/g, ' ').trim()
        captionHtml = `<figcaption>Figure ${escHtml(figNum)}. ${capClean}</figcaption>`
      }

      return mark(
        `<figure id="${escHtml(figId)}" data-source-page="${figPage}"><img class="ed-figure-dark" src="${escHtml(svgWebPath)}" alt="${escHtml(cfg.alt)}" loading="lazy" decoding="async">${captionHtml}</figure>`,
        true
      )
    })

    // Protect math environments & inline math FIRST so prose regexes never touch math
    s = s.replace(
      /\\begin\{(equation|align\*?|gather\*?)\}([\s\S]*?)\\end\{\1\}|\\\[([\s\S]*?)\\\]|\\\(([\s\S]*?)\\\)|(?<!\\)\$([\s\S]*?)(?<!\\)\$/g,
      (_, envKind, a, b, c, d) => renderMath(a ?? b ?? c ?? d, Boolean(envKind) || b !== undefined, envKind)
    )
    // Render prose-level \ensuremath{...} via KaTeX after inline/display math protection
    s = replaceCommand1(s, /\\ensuremath(?![A-Za-z])/g, body => renderMath(body, false, null))

    // Minipage algorithm boxes (e.g. proof of Theorem 2.5)
    s = s.replace(/\\begin\{minipage\}\{[^}]*\}([\s\S]*?)\\end\{minipage\}/g, (_, boxBody) => {
      const cleaned = boxBody
        .replace(/\\hrule(?![A-Za-z])/g, '')
        .trim()
        .split(/\\\\(?:\[[^\]]*\])?/)
        .map(line => line.trim())
        .filter(Boolean)
        .map(line => mark('<div class="ed-alg-line">', true) + line + mark('</div>', true))
        .join('\n')
      return mark('<div class="ed-algorithm" role="region" aria-label="Algorithm">', true) + cleaned + mark('</div>', true)
    })

    // Quote environments & standalone horizontal rules / line breaks
    s = s
      .replace(/\\begin\{quote\}/g, () => mark('<blockquote>', true))
      .replace(/\\end\{quote\}/g, () => mark('</blockquote>', true))
      .replace(/\\hrule(?![A-Za-z])/g, () => mark('<hr>', true))
      .replace(/\\newline(?![A-Za-z])/g, () => mark('<br>'))
      .replace(/\\allowbreak(?![A-Za-z])(?:\{\})?/g, () => mark('<wbr>'))

    // Semantic tables (tabular and longtable) wrapped in <div class="ed-table-wrap"> (balanced braces for column spec)
    {
      const tabRe = /\\begin\{(tabular|longtable)\}/g
      let tabOut = ''
      let tabIdx = 0
      while (true) {
        tabRe.lastIndex = tabIdx
        const tm = tabRe.exec(s)
        if (!tm) {
          tabOut += s.slice(tabIdx)
          break
        }
        const tabEnv = tm[1]
        let p = skipWs(s, tabRe.lastIndex)
        if (s[p] === '[') {
          const [, endOpt] = balanced(s, p, '[', ']')
          p = skipWs(s, endOpt)
        }
        const [, endSpec] = balanced(s, p)
        const endToken = `\\end{${tabEnv}}`
        const endTag = s.indexOf(endToken, endSpec)
        if (endTag < 0) {
          issues.push(`${chSlug}: unclosed ${tabEnv} environment`)
          tabOut += s.slice(tabIdx)
          break
        }
        const rawBody = s.slice(endSpec, endTag)
        chTables++
        totalTables++
        const tabId = registerId(`table-${chTables}`)
        chAnchors.push(tabId)
        const splitTableRows = chunk =>
          chunk
            .replace(/\\(?:toprule|bottomrule|midrule|hline|endfirsthead|endhead|endfoot|endlastfoot)(?![A-Za-z])/g, '')
            .replace(/\\cline\{[^}]*\}/g, '')
            .split(/\\\\(?:\[[^\]]*\])?/)
            .map(r => r.trim())
            .filter(Boolean)
        let headRows = []
        let bodyRows = []
        if (tabEnv === 'longtable' && /\\end(?:first)?head(?![A-Za-z])/.test(rawBody)) {
          const [headChunk, ...restChunks] = rawBody.split(/\\end(?:first)?head(?![A-Za-z])/)
          headRows = splitTableRows(headChunk)
          bodyRows = splitTableRows(restChunks.join('\n'))
        } else {
          const rows = splitTableRows(rawBody)
          headRows = rows.length ? [rows[0]] : []
          bodyRows = rows.slice(1)
        }
        const renderRow = (row, isHead) =>
          mark('<tr>', true) +
          row
            .split('&')
            .map(cell => mark(isHead ? '<th scope="col">' : '<td>', true) + cell.trim() + mark(isHead ? '</th>' : '</td>', true))
            .join('') +
          mark('</tr>', true)
        tabOut +=
          s.slice(tabIdx, tm.index) +
          mark(`<div class="ed-table-wrap" id="${tabId}"><table><thead>`, true) +
          headRows.map(r => renderRow(r, true)).join('') +
          mark('</thead><tbody>', true) +
          bodyRows.map(r => renderRow(r, false)).join('') +
          mark('</tbody></table></div>', true)
        tabIdx = endTag + endToken.length
      }
      s = tabOut
    }

    let lastResultPage = firstPage
    // Theorem-like environments (AMS + mainthm + prose-style blocks) & proofs
    {
      const envRe = /\\begin\{(mainthm|theorem|proposition|lemma|corollary|definition|example|remark|proof|prose_(?:theorem|proposition|lemma|corollary|claim|definition|remark|proof))\}/g
      let envOut = ''
      let envIdx = 0
      while (true) {
        envRe.lastIndex = envIdx
        const em = envRe.exec(s)
        if (!em) {
          envOut += s.slice(envIdx)
          break
        }
        const rawEnvKind = em[1]
        const isProseEnv = rawEnvKind.startsWith('prose_')
        const kind = isProseEnv ? rawEnvKind.slice('prose_'.length) : rawEnvKind
        let p = envRe.lastIndex
        let optTitle = ''
        if (s[p] === '[') {
          const [rawOpt, endOpt] = balanced(s, p, '[', ']')
          optTitle = rawOpt.trim()
          if (optTitle.startsWith('{') && optTitle.endsWith('}')) {
            optTitle = optTitle.slice(1, -1).trim()
          }
          p = endOpt
        }
        let rawLabel = ''
        const lblM = /^\s*\\label\{([^}]+)\}/.exec(s.slice(p))
        if (lblM) {
          rawLabel = lblM[1]
          p += lblM[0].length
        }

        const isProof = kind === 'proof'
        environments[rawEnvKind] = (environments[rawEnvKind] || 0) + 1
        proofsAndResults[rawEnvKind] = (proofsAndResults[rawEnvKind] || 0) + 1
        let replacement = ''
        if (isProof) {
          if (!isProseEnv) globalProofIdx++
          const num = ++chProofCount
          const proofId = registerId(`proof-${num}`)
          chAnchors.push(proofId)
          resultUrls.push(`${chUrl}#${proofId}`)
          const rawProofPage = !isProseEnv ? auxMap.proofPages?.[globalProofIdx] : null
          const page = Math.max(lastResultPage, rawProofPage ?? lastResultPage)
          const heading = optTitle ? normalizeProsePunctuation(optTitle) : 'Proof'
          replacement =
            mark(
              `<section class="edition-proof" id="${proofId}" data-source-page="${page}"${isGz ? ' data-kind="proof" data-number=""' : ''}><h4>`,
              true
            ) +
            heading +
            mark('</h4>', true)
        } else if (kind === 'mainthm') {
          const auxEntry = rawLabel ? auxMap.labels[rawLabel] : null
          const num = auxEntry?.[0] || String.fromCharCode(65 + mainThmCounter++)
          const page = auxEntry?.[1] ?? lastResultPage
          lastResultPage = Math.max(lastResultPage, page)
          const resId = registerId(`theorem-${num}`)
          chAnchors.push(resId)
          resultUrls.push(`${chUrl}#${resId}`)
          const labelSpan = rawLabel ? spanAnchor(rawLabel) : ''
          if (rawLabel) chAnchors.push(normalizeAnchorId(rawLabel))
          const optPart = optTitle ? ` (${normalizeProsePunctuation(optTitle)})` : ''
          replacement =
            mark(
              `<section class="edition-result edition-mainthm" id="${resId}" data-source-page="${page}" data-kind="theorem" data-number="${escHtml(num)}">${labelSpan}<h4>`,
              true
            ) +
            `Main Theorem ${num}${optPart}` +
            mark('</h4>', true)
        } else if (isProseEnv) {
          const pIdx = ++proseCounter
          const stem = secNum || chSlug
          const resId = registerId(`${kind}-${stem}-p${pIdx}`)
          chAnchors.push(resId)
          resultUrls.push(`${chUrl}#${resId}`)
          const heading = optTitle ? normalizeProsePunctuation(optTitle) : kind[0].toUpperCase() + kind.slice(1)
          replacement =
            mark(
              `<section class="edition-result edition-prose-result" id="${resId}" data-source-page="${lastResultPage}" data-kind="${escHtml(kind)}" data-number=""><h4>`,
              true
            ) +
            heading +
            mark('</h4>', true)
        } else {
          const auxEntry = rawLabel ? auxMap.labels[rawLabel] : null
          const num = auxEntry?.[0] || `${secNum}.${++envCounter}`
          if (auxEntry?.[0]) {
            const tail = Number(auxEntry[0].split('.').at(-1))
            if (Number.isFinite(tail)) envCounter = Math.max(envCounter, tail)
          }
          const page = auxEntry?.[1] ?? lastResultPage
          lastResultPage = Math.max(lastResultPage, page)
          const resId = registerId(`${kind}-${num}`)
          chAnchors.push(resId)
          resultUrls.push(`${chUrl}#${resId}`)
          const labelSpan = rawLabel ? spanAnchor(rawLabel) : ''
          if (rawLabel) chAnchors.push(normalizeAnchorId(rawLabel))
          const capKind = kind[0].toUpperCase() + kind.slice(1)
          const optPart = optTitle ? ` (${normalizeProsePunctuation(optTitle)})` : ''
          replacement =
            mark(
              `<section class="edition-result" id="${resId}" data-source-page="${page}"${isGz ? ` data-kind="${escHtml(kind)}" data-number="${escHtml(num)}"` : ''}>${labelSpan}<h4>`,
              true
            ) +
            `${capKind} ${num}${optPart}` +
            mark('</h4>', true)
        }
        envOut += s.slice(envIdx, em.index) + replacement
        envIdx = p
      }
      s = envOut
    }
    s = s.replace(
      /\\end\{(mainthm|theorem|proposition|lemma|corollary|definition|example|remark|proof|prose_(?:theorem|proposition|lemma|corollary|claim|definition|remark|proof))\}/g,
      () => mark('</section>', true)
    )

    // Reduce inner lists first. Otherwise the bullets inside an enumerated
    // condition become extra numbered conditions (Paper V section 12).
    const list = /\\begin\{(enumerate|itemize)\}(?:\[[^\]]*\])?((?:(?!\\begin\{(?:enumerate|itemize)\})[\s\S])*?)\\end\{\1\}/g
    while (/\\begin\{(?:enumerate|itemize)\}/.test(s)) {
      const before = s
      s = s.replace(list, (_, kind, body) => {
        const ordered = kind === 'enumerate'
        const items = body.split(/\\item(?![A-Za-z])/).map(t => t.trim()).filter(Boolean)
        return mark(ordered ? '<ol class="explicit-steps">' : '<ul class="ed-list">', true) +
          items.map((item, idx) => mark('<li>', true) + (ordered ? '(' + (idx+1) + ') ' : '') +
            item + mark('</li>', true)).join('') +
          mark(ordered ? '</ol>' : '</ul>', true)
      })
      if (s === before) throw Error('Unclosed list in ' + chSlug)
    }

    // Subsections, subsubsections & paragraphs (capture immediately following \label{...})
    {
      const subRe = /\\(subsection\*?|subsubsection\*?|paragraph\*?)(?![A-Za-z])/g
      let subOut = ''
      let subIdx = 0
      while (true) {
        subRe.lastIndex = subIdx
        const sm = subRe.exec(s)
        if (!sm) {
          subOut += s.slice(subIdx)
          break
        }
        let p = skipWs(s, subRe.lastIndex)
        const [val, endVal] = balanced(s, p)
        let after = endVal
        let lblSpan = ''
        const lblMatch = /^\s*\\label\{([^}]+)\}/.exec(s.slice(after))
        if (lblMatch) {
          lblSpan = spanAnchor(lblMatch[1])
          chAnchors.push(normalizeAnchorId(lblMatch[1]))
          after += lblMatch[0].length
        }
        const cmd = sm[1]
        const prefix = cmd === 'subsection' ? `${secNum}.${++subNum} ` : ''
        const subId = registerId(`sub-${++subCount}`)
        chAnchors.push(subId)
        if (cmd.startsWith('subsubsection')) {
          subOut +=
            s.slice(subIdx, sm.index) +
            mark(`<h4 class="ed-subsub" id="${subId}">${lblSpan}`, true) +
            val +
            mark('</h4>', true)
        } else if (cmd.startsWith('paragraph') && isGz) {
          subOut +=
            s.slice(subIdx, sm.index) +
            mark(`<h4 class="ed-para-head" id="${subId}">${lblSpan}`, true) +
            val +
            mark('</h4>', true)
        } else {
          subOut += s.slice(subIdx, sm.index) + mark(`<h3 id="${subId}">${lblSpan}`, true) + prefix + val + mark('</h3>', true)
        }
        subIdx = after
      }
      s = subOut
    }

    // Remaining standalone \label{...}, \ref, \ref*, \eqref, \pageref, \hyperref, \cite, \bibitem
    s = s.replace(/\\label\{([^}]+)\}/g, (_, l) => {
      const aid = normalizeAnchorId(l)
      chAnchors.push(aid)
      return mark(spanAnchor(l))
    })
    s = s.replace(/\\(eq)?ref\*?\{([^}]+)\}/g, (_, isEq, l) => mark(renderRef(l, !!isEq)))
    s = s.replace(/\\pageref\{([^}]+)\}/g, (_, l) => {
      const target = refTargets[l]
      const pageNum = auxMap.labels[l]?.[1]
      if (!target || pageNum == null) {
        issues.push(`${chSlug}: unresolved \\pageref{${l}}`)
        return '??'
      }
      return mark(`<a href="${escHtml(target[0])}">${escHtml(String(pageNum))}</a>`)
    })
    {
      const hrRe = /\\hyperref\[([^\]]+)\]/g
      let hrOut = ''
      let hrIdx = 0
      while (true) {
        hrRe.lastIndex = hrIdx
        const hm = hrRe.exec(s)
        if (!hm) {
          hrOut += s.slice(hrIdx)
          break
        }
        const lbl = hm[1].trim()
        const p = skipWs(s, hrRe.lastIndex)
        const [body, endBody] = balanced(s, p)
        const target = refTargets[lbl]
        if (!target) {
          issues.push(`${chSlug}: unresolved \\hyperref[${lbl}]`)
          hrOut += s.slice(hrIdx, hm.index) + body
        } else {
          hrOut += s.slice(hrIdx, hm.index) + mark(`<a href="${escHtml(target[0])}">`) + body + mark('</a>')
        }
        hrIdx = endBody
      }
      s = hrOut
    }
    s = s.replace(/\\cite(?:\[([^\]]*)\])?\{([^}]+)\}/g, (_, note, keys) => {
      const links = keys.split(',').map(rawKey => {
        const k = rawKey.trim()
        const t = citeTargets[k]
        if (!t) {
          issues.push(`${chSlug}: unresolved \\cite{${k}}`)
          return '??'
        }
        return mark(`<a href="${escHtml(t[0])}">${escHtml(t[1])}</a>`)
      })
      const noteText = note ? ', ' + normalizeProsePunctuation(note.trim()) : ''
      return '[' + links.join(', ') + noteText + ']'
    })
    s = s.replace(/\\bibitem(?:\[[^\]]*\])?\{([^}]+)\}/g, (_, key) => {
      chBibCount++
      allBibKeys.push(key)
      const aid = registerId('cite-' + normalizeAnchorId(key))
      chAnchors.push(aid)
      const num = auxMap.bibcites[key] || String(chBibCount)
      return '\n\n' + mark(`<span id="${escHtml(aid)}"></span><b>[${escHtml(num)}]</b>`) + ' '
    })

    // Links (\href) and inline text styles (\emph, \textbf, \texttt)
    s = replaceHref(s, (rawUrl, rawLabel) => {
      const cleanUrl = rawUrl.replaceAll('\\#', '#').replaceAll('\\_', '_').trim()
      let safeHref
      try {
        safeHref = new URL(cleanUrl).href
      } catch {
        issues.push(`${chSlug}: invalid href URL ${cleanUrl}`)
        safeHref = '#'
      }
      // Leave rawLabel unmarked so \textbf, \texttt, \emph, punctuation normalization,
      // and leftover-command auditing all run on link text (matching \hyperref above).
      return mark(`<a href="${escHtml(safeHref)}">`) + rawLabel + mark('</a>')
    })

    // Verbatim monospace URLs / code identifiers (\nolinkurl) with soft wrap opportunities
    s = replaceCommand1(s, /\\nolinkurl(?![A-Za-z])/g, v => {
      const safe = escHtml(v.trim()).replace(/([._/])/g, '$1<wbr>')
      return mark(`<code>${safe}</code>`)
    })

    for (const [cmd, tag] of [
      ['textbf', 'strong'],
      ['texttt', 'code'],
      ['emph', 'em'],
    ]) {
      s = replaceCommand1(s, new RegExp(`\\\\${cmd}(?![A-Za-z])`, 'g'), v => mark(`<${tag}>`) + v + mark(`</${tag}>`))
    }
    s = replaceCommand1(s, /\\(?:textup|textrm|textnormal)(?![A-Za-z])/g, v => v)

    s = normalizeProsePunctuation(s)

    // Detect any leftover raw LaTeX commands before unwrapping placeholders
    const leftoverCmds = s.match(/\\[A-Za-z]+/g)
    if (leftoverCmds) {
      issues.push(`${chSlug}: leftover LaTeX commands: ${[...new Set(leftoverCmds)].join(', ')}`)
    }

    const unwrap = str => {
      let cur = str
      for (let guard = 0; guard < 8 && /⟦\d+⟧/.test(cur); guard++) {
        cur = cur.replace(/⟦(\d+)⟧/g, (_, idx) => parts[Number(idx)])
      }
      return cur
    }

    const introEntry = introductions[ch.leadKey]
    const leadParagraph = Array.isArray(introEntry) ? introEntry[1] : typeof introEntry === 'string' ? introEntry : null

    const secSpan = ch.sectionLabel ? spanAnchor(ch.sectionLabel) : ''
    if (ch.sectionLabel) chAnchors.unshift(normalizeAnchorId(ch.sectionLabel))

    const rawBlocks = s
      .trim()
      .split(/\n\s*\n/)
      .map(block => block.trim())
      .filter(Boolean)

    const htmlBlocks = rawBlocks.map(block => {
      const cleaned = block.replace(/[{}]/g, '').replace(/\s+/g, ' ').trim()
      const inner = unwrap(escHtml(cleaned))
      if (/^⟦\d+⟧$/.test(block) && /^<(?:\/|section|ol|ul|li|figure|figcaption|tr|td|th|thead|tbody|table|h[34]|div|img|blockquote|hr)/.test(inner)) {
        return inner
      }
      return `<p>${inner}</p>`
    })

    let html =
      (secSpan ? `${secSpan}\n` : '') +
      (leadParagraph ? `<p class="ed-lead">${escHtml(leadParagraph)}</p>\n` : '') +
      htmlBlocks
        .join('\n')
        .replace(/(<(h[34]|th|td|figcaption|li)\b[^>]*>(?:<span id="[^"]+"><\/span>)?)\n<p>((?:(?!<\/p>)[\s\S])*?)<\/p>\n(<\/\2>)/g, '$1$3$4')
        .replace(/(<div class="ed-alg-line">)\n<p>((?:(?!<\/p>)[\s\S])*?)<\/p>\n(<\/div>)/g, '$1$2$3')
        .replace(/<p>(<span id="[^"]+"><\/span>)<\/p>\n(<h[34]\b)/g, '$1\n$2')

    if (/⟦|="undefined"|>undefined</.test(html)) {
      issues.push(`${chSlug}: unresolved placeholder or undefined in HTML`)
    }

    // Strict zero inline <script> and zero raw LaTeX leak check on visible non-annotation text
    if (/<script\b/i.test(html)) {
      issues.push(`${chSlug}: forbidden <script> tag in compiled HTML`)
    }
    const htmlWithoutAnnotations = html.replace(/<annotation encoding="application\/x-tex">[\s\S]*?<\/annotation>/g, '')
    for (const leak of [/\\begin\{/, /\\ref\{/, /\\eqref\{/, /\\cite\{/]) {
      if (leak.test(htmlWithoutAnnotations)) {
        issues.push(`${chSlug}: raw LaTeX leak matching ${leak}`)
      }
    }
    if (html.includes('katex-error')) {
      issues.push(`${chSlug}: KaTeX error rendered`)
    }

    const finalHtml = html.trim().replace(/id="([^"]+)" data-source-page="\d+"/g, (_, id) => {
      const page = physical[chSlug].pages[id]
      if (!page) throw Error('Unmapped PDF anchor ' + chSlug + '#' + id)
      return `id="${id}" data-source-page="${page}"`
    }) + '\n'

    if (isGz) {
      const htmlGzBuf = zlib.gzipSync(Buffer.from(finalHtml, 'utf8'), { level: 9 })
      const textRecord = buildTextIndexRecord(chSlug, finalHtml, auxMap)
      const txtGzBuf = zlib.gzipSync(Buffer.from(JSON.stringify(textRecord) + '\n', 'utf8'), { level: 9 })

      fs.writeFileSync(path.join(outDir, `${chSlug}.html.gz`), htmlGzBuf)
      fs.writeFileSync(path.join(textOutDir, `${chSlug}.txt.gz`), txtGzBuf)

      chapterIndex.push({
        slug: chSlug,
        number: secNum,
        title,
        ...(partGroup ? { partGroup } : {}),
        firstPage,
        lastPage,
        pageStart: firstPage,
        pageEnd: lastPage,
        sourceFile,
        compiled: true,
        htmlGzBytes: htmlGzBuf.byteLength,
        txtGzBytes: txtGzBuf.byteLength,
      })
      auditBySlug.set(chSlug, {
        slug: chSlug,
        title,
        number: secNum,
        ...(partGroup ? { partGroup } : {}),
        firstPage,
        lastPage,
        pageStart: firstPage,
        pageEnd: lastPage,
        sourceFile,
        url: chUrl,
        htmlSHA256: sha256(finalHtml),
        htmlGzSHA256: sha256(htmlGzBuf),
        htmlGzBytes: htmlGzBuf.byteLength,
        txtGzSHA256: sha256(txtGzBuf),
        txtGzBytes: txtGzBuf.byteLength,
        inlineMath: inlineCount,
        displayMath: displayCount,
        numberedEquations: chNumberedEqs.length,
        tables: chTables,
        figures: chFigures,
        proofs: chProofCount,
        bibitems: chBibCount,
        blocks: textRecord.blocks.length,
        inventory: {environments, numbers: chNumberedEqs, results: resultUrls.slice(resultStart), bibliography: allBibKeys.slice(bibStart)},
        anchors: [...new Set(chAnchors)],
      })
    } else {
      // Generate clean Markdown / plain text transcript from parsed HTML
      const tree = parseFragment(html)
      function extractPlain(node) {
        if (node.nodeName === '#text') return node.value
        if (node.tagName === 'math') return ''
        if (node.attrs?.some(a => a.name === 'class' && a.value === 'katex')) {
          const texAnn = findAnnotation(node)
          return texAnn != null ? `$${texAnn}$` : ''
        }
        if (node.tagName === 'img') {
          const alt = node.attrs?.find(a => a.name === 'alt')?.value
          return alt ? `\n[Figure: ${alt}]\n` : ''
        }
        const inner = (node.childNodes || []).map(extractPlain).join('')
        if (node.tagName === 'td' || node.tagName === 'th') return inner.trim() + ' | '
        if (node.tagName === 'tr') return inner.trim() + '\n'
        if (node.tagName === 'br') return '\n'
        if (['p', 'h3', 'h4', 'li', 'figcaption', 'div', 'section'].includes(node.tagName)) return `\n${inner.trim()}\n`
        return inner
      }
      function findAnnotation(node) {
        if (node.tagName === 'annotation') return (node.childNodes || []).map(c => c.value || '').join('')
        for (const child of node.childNodes || []) {
          const found = findAnnotation(child)
          if (found != null) return found
        }
        return null
      }
      const markdown = extractPlain(tree).replace(/\n{3,}/g, '\n\n').trim() + '\n'

      fs.writeFileSync(path.join(outDir, `${chSlug}.html`), finalHtml)
      fs.writeFileSync(path.join(outDir, `${chSlug}.md`), markdown)

      chapterIndex.push({ slug: chSlug, title, number: secNum, firstPage, lastPage })
      auditBySlug.set(chSlug, {
        slug: chSlug,
        title,
        number: secNum,
        firstPage,
        lastPage,
        url: chUrl,
        htmlSHA256: sha256(finalHtml),
        markdownSHA256: sha256(markdown),
        inlineMath: inlineCount,
        displayMath: displayCount,
        numberedEquations: chNumberedEqs.length,
        tables: chTables,
        figures: chFigures,
        proofs: chProofCount,
        bibitems: chBibCount,
        anchors: [...new Set(chAnchors)],
      })
    }
  }

  fs.writeFileSync(path.join(outDir, 'chapters.json'), JSON.stringify(chapterIndex, null, 2) + '\n')

  const orderedAuditChapters = chapters
    .map(c => auditBySlug.get(c.slug))
    .filter(Boolean)

  const mergedFiguresMap = new Map()
  if (isGz && (auxOnly || chaptersFilter) && Array.isArray(priorAudit?.figures)) {
    for (const f of priorAudit.figures) mergedFiguresMap.set(f.id, f)
  }
  for (const f of allFigures) mergedFiguresMap.set(f.id, f)
  const mergedFigures = [...mergedFiguresMap.values()].sort((a, b) => Number(a.number) - Number(b.number))

  const editorialAudit = {
    id: slug,
    extraction: 'author-tex',
    ...(isGz ? { storageMode: 'gz', totalChapters: chapterIndex.length, compiledChapters: orderedAuditChapters.length } : {}),
    sha256: pdfSha256,
    pdfSHA256: pdfSha256,
    sourceSha256,
    texSha256: sourceSha256,
    pages: auxMap.pages,
    chapters: orderedAuditChapters,
    proofsAndResults,
    resultUrls,
    numberedEquations: allNumberedEquations,
    tables: totalTables,
    figures: mergedFigures,
    bibliography: allBibKeys,
    issues,
  }
  fs.writeFileSync(auditPath, JSON.stringify(editorialAudit, null, 2) + '\n')

  if (issues.length) {
    console.error(`[${slug}] ${issues.length} compilation issues:\n  - ${issues.slice(0, 30).join('\n  - ')}`)
    process.exitCode = 1
  } else {
    const compiledSummary = isGz
      ? `${orderedAuditChapters.length}/${chapterIndex.length} chapters compiled (gz)`
      : `${chapterIndex.length} chapters`
    console.log(
      `[${slug}] Compiled ${compiledSummary}, ${allNumberedEquations.length} numbered eqs, ` +
        `${allFigures.length} TikZ SVGs, ${totalTables} tables, ${allBibKeys.length} bibitems, ` +
        `environments=${JSON.stringify(proofsAndResults)}, issues=0.`
    )
  }
  return editorialAudit
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2)
  const skipPdf = args.includes('--skip-pdf')
  const forcePdf = args.includes('--force-pdf')
  const skipFigures = args.includes('--skip-figures')
  const auxOnly = args.includes('--aux-only')
  const flagVal = flag => {
    const idx = args.indexOf(flag)
    return idx >= 0 ? args[idx + 1] : undefined
  }
  const pdflatexBin = flagVal('--pdflatex') || DEFAULT_PDFLATEX
  const dvisvgmBin = flagVal('--dvisvgm') || DEFAULT_DVISVGM
  const mode = flagVal('--mode')
  const chaptersCsv = flagVal('--chapters')
  const batchName = flagVal('--batch')

  let chaptersFilter = null
  if (chaptersCsv) {
    chaptersFilter = new Set(chaptersCsv.split(',').map(x => x.trim()).filter(Boolean))
  } else if (batchName) {
    if (batchName !== 'all') {
      const preset = PAPER_V_BATCHES[batchName]
      if (!preset) {
        console.error(`Unknown --batch "${batchName}". Known presets: ${Object.keys(PAPER_V_BATCHES).join(', ')}, all`)
        process.exit(1)
      }
      chaptersFilter = new Set(preset)
    }
  }

  let slugs = []
  if (args.includes('--all')) {
    const catalog = JSON.parse(readUtf8('content/research-editions/catalog.json'))
    slugs = catalog.filter(p => p.extraction === 'author-tex' && p.tex?.endsWith('.zip')).map(p => p.id)
  } else {
    const valueFlags = new Set(['--id', '--slug', '--mode', '--chapters', '--batch', '--pdflatex', '--dvisvgm'])
    let positional
    for (let i = 0; i < args.length; i++) {
      if (valueFlags.has(args[i])) {
        i++
        continue
      }
      if (!args[i].startsWith('-')) {
        positional = args[i]
        break
      }
    }
    const explicit = flagVal('--id') || flagVal('--slug') || positional
    if (!explicit) {
      console.error('Usage: node scripts/research/arithmetic-tex-editions.mjs [--id <slug>|--all] [--mode plain|gz] [--chapters <csv>|--batch <name>] [--skip-pdf] [--force-pdf] [--skip-figures] [--aux-only]')
      process.exit(1)
    }
    slugs = [explicit]
  }
  for (const s of slugs) {
    compileArithmeticTexEdition(s, {
      skipPdf,
      forcePdf,
      skipFigures,
      mode,
      chaptersFilter,
      auxOnly,
      pdflatexBin,
      dvisvgmBin,
    })
  }
}
