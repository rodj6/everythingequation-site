# Shadow Theory: Public Research Website

**Updating EverythingEquation? Read [START_HERE_AI.md](START_HERE_AI.md) first.** The [research workflow](RESEARCH_INTEGRATION_MANUAL.md) applies to new and revised papers. Run `npm run research:update` after intentional source edits, followed by `npm run research:verify`. Check the [release instructions](RESEARCH_VERIFICATION_CHECKLIST.md) before handoff.

The public home of **Shadow Theory**: a seven-paper mathematical framework for
source–readout non-equivalence, target-relative obstruction, canonical minimal
completion, geometric realization, exact projected dynamics, and internal
identifiability, completed by a Randall–Sundrum physical witness, plus the
Quantum Measurement programme's two constitutive completions, complete technical
web editions, an open-problem research programme and article system.

Built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS, MDX, and KaTeX.
Statically generated; deployed via GitHub → Vercel.

## The Reality Atlas

`/atlas` is the interactive source-to-readout model, drawn as an optical
instrument: source, law, aperture, canonical field and readout on one bench,
with a reading panel, guided tours, observable traces, search and a complete
server-rendered index. Every entry states what kind of claim it makes (proved,
conditional, construction, measured, interpretation, open or historical).

Content and graphics are separate. Entries drawn from papers live in
`content/atlas/research.yaml`; the typed architecture, tours and traces live in
`src/data/reality-atlas.ts`; the definitive twelve-chapter mathematical source
is preserved under `content/reality-model/`. The instrument itself is
`src/atlas/engine/` (plain three.js, procedural, no image or model assets) and
the interface is `src/components/atlas/`. Topology is certified during
compilation, so a broken id, status, link, tour or trace fails the build rather
than silently producing an incomplete Atlas.

- Add or change Atlas content: [`ATLAS-UPDATING.md`](ATLAS-UPDATING.md)
- Design rules for the Atlas and the whole site: [`DESIGN.md`](DESIGN.md)
- What the November 2026 redesign changed: [`docs/redesign-20261110/`](docs/redesign-20261110/)

## Quick start

```bash
npm ci
npm run dev          # http://localhost:3000
npm run build        # full production build (run before pushing)
```

## Quantum Measurement web editions

`/quantum-measurement` introduces the Version 2 programme (15 September 2026).
The complete integrated monograph is at `/quantum-measurement/monograph`; the
two independent companion editions are `/quantum-measurement/pilot-medium`
and `/quantum-measurement/massive-configuration`. Publication identity is owned
by `src/config/quantum.ts` and read by paper pages, downloads and machine feeds.
The paper registry supplies the editorial summaries without duplicating identity.

Use `scripts/convert-quantum.mjs` to regenerate derived reading content from the
fixed LaTeX sources. Preserve publication provenance, source labels and the
source-comparison inventory. The PDF and LaTeX downloads are the supplied originals;
Markdown is a derived complete reading format. Consult the maintenance manual
before changing a publication or its conversion.

```bash
npm run convert:quantum    # rebuild derived text from committed originals
npm run audit:quantum      # independent structure, anchor and proof-prose checks
```

The independent report is `content/quantum/independent-audit.json`. Its Version 2
proof sampling checks 651 substantial plain-prose passages; it is not a proof
validity or equation-equivalence test. See [the content guide](content/quantum/README.md)
for source provenance and conversion details.

The existing `/monograph` TOE edition and the original historical measurement
notes at `/problems/quantum-measurement#historical-notes` remain distinct records.

## Consciousness research programme

`/consciousness` connects the preserved Version 2 monograph with the complete
Papers 2–4. Start at `/consciousness/research`: three substantial articles lead
into 49 complete technical reading sections. The source manuscripts, PDFs,
full Markdown, vector figures and bibliography assets live in
`public/publications/consciousness/paper-{2,3,4}/`.

Publication identity is in `src/lib/consciousness-research.ts`; editorial articles
and source-derived HTML are in `content/consciousness/research/`. The articles,
readers, search, sitemap, feed, graph, glossary and FAQ form one connected programme.

```bash
node scripts/convert-consciousness-research.mjs
node scripts/verify-consciousness-research.mjs
node scripts/verify-consciousness-discovery.cjs
SKIP_ZENODO=1 npm run build  # reproducible build using supplied publication metadata
```

The optional `SKIP_ZENODO` setting uses the existing cache-only build path; ordinary
`npm run build` retains the site's existing Zenodo metadata refresh behaviour.
No source-content regeneration is needed to build the supplied project.
See `CONSCIOUSNESS_RESEARCH_DELIVERY.md` for the verification record and precise
external research dependencies, and `docs/consciousness/RESEARCH_SOURCE_COVERAGE.md`
for the section map. The adjacent CSV and JSON audits map individual source
results, proofs, displayed equations, tables, figures and references to web anchors.

## Updating the site

**Read `SITE_MAINTENANCE_MANUAL.md`**. It covers everything: adding papers,
articles, and open problems; updating Zenodo DOIs; adding nav tabs; math
rendering; machine-readable endpoints; and pre-push checklists.

For writing MDX content, see `ARTICLE_AUTHORING_GUIDE.md`.

Shortest possible version:

- Papers → edit `content/papers.yaml` (+ optional notes in
  `content/manual/papers/`)
- Articles → add `content/articles/<slug>.mdx`
- Open problems → edit `content/problems.yaml`
- Navigation → edit `src/config/navigation.ts`
- Site identity → edit `src/config/site.ts`

## Machine-readable endpoints

`/sitemap.xml` · `/feed.xml` (Atom) · `/llms.txt` (AI summary) ·
`/graph.json` (research graph) · `/robots.txt`

`/monograph/manifest.json` · `/quantum-measurement/manifest.json`

## Authority note

The source–readout foundation is the canonical seven-paper Shadow Theory
sequence (Papers 1–7, published 2026-07-15). The September 2026 Quantum Measurement
monograph and companions control their own constitutive results: the pilot-medium
limit and the separate massive-configuration completion have distinct interaction,
guidance and preparation premises. These premises do not follow from source/readout
incompleteness. The TOE Version 1.0 monograph retains its fixed publication text. The
June 2026 six-paper stack is preserved only as superseded canonical versions;
older Everything Equation / Tier-0 era materials are historical archive only.
Public copy should lead with the exact result established by each record, then
state its hypotheses, source domain, target, and physical inputs. Paper 7 is the
RS2 physical witness: it proves distinct futures from identical instantaneous
brane readouts, derives the exact projected Einstein equation, and links
cosmological and weak-field residues. The shared research-position language is
defined in `src/config/site.ts`.

## Consciousness publication update

The complete SPC-2 Version 2 section is documented in [CONSCIOUSNESS_DELIVERY.md](CONSCIOUSNESS_DELIVERY.md), including local run instructions, source conversion, historical migration, checks and known source limitations. Begin at `/consciousness` or `/consciousness/monograph`.

## Full model and Sealed or Leaky update — 1 October 2026

The current website now presents the complete explanatory architecture from unconditioned ground and unsplit unity to complementary source/readout and recursive differentiation. The substantial articles are `/articles/full-shadow-model` and `/articles/sealed-or-leaky`. The complete Sealed or Leaky technical edition is `/sealed-or-leaky`, with all 17 sections, source numbering, equations, full proofs, bibliography, original PDF/TeX, Markdown and the supplied verification script.

Read `SHADOW_MODEL_SEALED_LEAKY_DELIVERY.md` for the delivery record and `docs/sealed-or-leaky/MAINTENANCE.md` for reproducible conversion and checks. Existing consciousness and quantum publications retain their original files. The source project uses the same installation/build/deployment workflow as before; it is not a prebuilt static export.


## Relational awareness, Version 1.4

The 16 October 2026 update adds the complete main argument and ten-module technical companion as one connected consciousness publication. See [the edition guide](docs/relational-awareness/README.md), [coverage record](docs/relational-awareness/SOURCE_TO_WEB_COVERAGE.md), and [implementation report](docs/relational-awareness/IMPLEMENTATION_REPORT.md) for structure, local run instructions and verification scope.


## Conscious scaffolding and continuity, Version 1.1

The complete philosophical research note now accompanies reflective alignment at `/consciousness/ai-alignment/continuity`, with a prominent feature, its own DOI and publication record, full references and unchanged PDF. See [the edition guide](docs/continuity-note/README.md), [coverage](docs/continuity-note/SOURCE_TO_WEB_COVERAGE.md), and [implementation report](docs/continuity-note/IMPLEMENTATION_REPORT.md).


## The Riemann Hypothesis Museum

`/riemann-hypothesis` is a museum of the Riemann Hypothesis in eleven rooms and two galleries: interactive exhibits, a ten-station proof tour, a room on how the three pillars are proved, a proof map generated from the manuscript's own cross-references, a searchable chaptered reader of the complete written account (version 14, DOI 10.5281/zenodo.24911418), a source-to-museum coverage index, a gallery on Axiom Math's extension to totally real and CM fields, and a gallery on OpenAI's preprint claiming a proof for every number field (`npm run build:rh-museum-openai -- <folder>` rebuilds its index and map from the paper's source). The route is the companion URL printed in the manuscript. The museum keeps the certified Lean proof (Levent Alpöge and Claude), the written account, the numerical illustrations, the Axiom Math extension and OpenAI's preprint explicitly apart. Release identity lives in `src/config/rh-museum.release.json`; `npm run convert:rh-museum -- <manuscript-folder> --strict --prune` regenerates the reader, the proof map, the search index and every theorem reference; `npm run coverage:rh-museum -- <manuscript-folder>` rebuilds the coverage index; `npm run test:rh-museum` checks the numerics, the manuscript links and the coverage; `npm run verify:rh-museum` checks routes, links and downloads on a running preview. See [the maintenance guide](docs/rh-museum/MAINTENANCE.md) and [the version 14 review record](docs/rh-museum/REVIEW_V14.md). The earlier reconstruction at `/articles/riemann-hypothesis` is unchanged.
