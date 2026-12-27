# Site Maintenance Manual: Shadow Theory Website

**Start with [START_HERE_AI.md](START_HERE_AI.md) and the [research manual](RESEARCH_INTEGRATION_MANUAL.md).** These instructions supersede older publication and release steps below. Preserve versions, update the mathematical index with `npm run research:update` and complete the [release checks](RESEARCH_VERIFICATION_CHECKLIST.md). A production build cannot certify mathematical coverage. Transfer, commits, pushes and deployment are for the site owner unless expressly requested.

This manual explains how the redesigned site works and how to update it. It is
written so that you (or any AI you hand it to) can make correct changes months
from now without remembering the internals.

---

## 1. What this site is

A statically generated Next.js 16 (App Router) site presenting **Shadow
Theory** as the public framework, with:

- the seven canonical papers (Papers 1–7, published 2026-07-15) as the controlling public authority: Papers 1–6 are the source–readout mathematics, Paper 7 the Randall–Sundrum physical witness;
- the Version 2 Quantum Measurement programme (2026-09-15): a complete integrated monograph and two separate companion publications, each controlling its own constitutive claims;
- the superseded June 2026 six-paper canonical stack, preserved as publication history (category: superseded);
- the historical Everything Equation / Tier-0 era papers as an archive;
- an open-problem research programme with explicit research targets and publication routes;
- an MDX article system;
- KaTeX math rendering (server-side, crawlable);
- machine-readable endpoints: `/sitemap.xml`, `/feed.xml`, `/llms.txt`,
  `/graph.json`, `/robots.txt`.

Stack: Next.js 16 · React 19 · TypeScript · Tailwind CSS · MDX
(`@next/mdx` + `remark-math` + `rehype-katex` + `remark-frontmatter`) ·
YAML content registries · js-yaml.

---

## 2. Repository structure

```
content/                      ← YOUR CONTENT LIVES HERE
  papers.yaml                 ← paper registry (canonical + historical)
  problems.yaml               ← open-problem registry
  articles/*.mdx              ← articles (frontmatter + MDX body)
  manual/papers/*.mdx         ← per-paper "Notes" sections
  manual/problems/*.mdx       ← per-problem notes (legacy drafts)
  manual/pages/*.mdx          ← legacy pages served at /legacy/<slug>

src/config/
  site.ts                     ← site name, tagline, URL, author, research position
  navigation.ts               ← top navigation tabs (one list, with groups)

src/app/                      ← pages (App Router)
  page.tsx                    ← homepage
  framework/page.tsx          ← framework explainer
  papers/page.tsx             ← paper index
  papers/[slug]/page.tsx      ← paper detail (metadata, DOI, notes, JSON-LD)
  problems/…                  ← open problems index + detail
  articles/…                  ← article index + detail
  research-map/page.tsx       ← research map
  about/page.tsx              ← about page
  legacy/[slug]/page.tsx      ← historical pages with banner
  sitemap.xml|feed.xml|llms.txt|graph.json|robots.txt/route.ts
  layout.tsx                  ← global shell, metadata, JSON-LD
  globals.css                 ← design system (fonts, CSS variables, header/footer), KaTeX rules
  home.css                    ← homepage frame (hero, statement, section bands)
  atlas/                      ← the Reality Atlas page, its stylesheet and field guide

src/components/               ← header, footer, cards, paper-chain,
                                mdx-components (Theorem, ResultScope, …),
                                mdx-content (server MDX renderer)
src/mdx-components.tsx        ← Next.js MDX convention file (do not move)
src/atlas/                    ← the Atlas instrument: engine/ (3D, plain three.js),
                                model.ts (content → instrument, address state), quality.ts
src/data/reality-atlas.ts     ← Atlas architecture entries, tours, traces (content)
src/data/atlas/schema.ts      ← Atlas vocabulary: tiers, stages, groups, statuses
content/atlas/research.yaml   ← Atlas entries drawn from papers (content)
public/fonts/v1/              ← self-hosted typefaces (versioned folder, cached for a year)
public/atlas-stills/v3/       ← prepared pictures of the Atlas instrument (baked)
tools/atlas-stills/           ← bakes those pictures (not part of the build)

src/lib/
  registry.ts                 ← loads papers.yaml / problems.yaml + Zenodo cache
  articles.ts                 ← article index accessors
  machine.ts                  ← sitemap/feed/llms/graph generators
src/generated/                ← AUTO-GENERATED import maps (do not edit)

scripts/
  generate-content-maps.mjs   ← prebuild: scans content/, writes src/generated/
  sync-zenodo.mjs             ← refreshes .cache/zenodo.json from Zenodo API

.cache/zenodo.json            ← cached Zenodo metadata (committed)
.github/workflows/sync-zenodo.yml ← daily metadata refresh
```

---

## 3. How deployment works

Unchanged from before: **push to GitHub → Vercel builds and deploys.**

- Vercel runs `npm run build`, which runs the prebuild content-map generator
  and then `next build`. Most readers are static. The 279 chapters of Paper V
  stream from the Node Route Handler at `/research/common-arithmetic-integers/[chapter]`.
  Keep its compressed HTML and manifest in the function trace. Exclude its text
  index from that bundle. The reader uses generated KaTeX and site stylesheets.
  Regenerate them via the content-map generator after CSS changes.
  See [the arithmetic conversion guide](RESEARCH_INTEGRATION_MANUAL.md#paper-iv-v-and-vi-conversion)
  and [release checks](RESEARCH_VERIFICATION_CHECKLIST.md#arithmetic-programme).
- No environment variables are required. Optional:
  - `NEXT_PUBLIC_SITE_URL`: overrides the canonical base URL
    (defaults to `https://everythingequation.com` in `src/config/site.ts`).
  - `SKIP_ZENODO=1`: skip Zenodo network fetches during build (cache-only).
- The GitHub Action `.github/workflows/sync-zenodo.yml` refreshes Zenodo
  metadata daily and commits `.cache/zenodo.json`, which triggers a redeploy.

## 4. How to run locally

```bash
npm install
npm run dev        # runs the content-map generator, then next dev
# open http://localhost:3000
```

Full production check before pushing:

```bash
npm run build && npm start
```

---

## 5. How to add a new paper

1. Open `content/papers.yaml`.
2. Copy one of the canonical entries at the top and edit its fields:

```yaml
  - id: paper:shadow2:8          # any unique id
    slug: my-new-paper           # becomes /papers/my-new-paper
    number: 8                    # only for canonical sequence papers
    category: canonical          # canonical | branch | superseded | historical
    visibility: public           # public | draft (draft = hidden)
    featured: true
    title: "Full Paper Title"
    subtitle: "Optional subtitle"
    role: "One-sentence authority role shown on cards and the paper page."
    version: "v1"
    date: "2026-08-01"
    zenodo: null                 # numeric Zenodo record ID once uploaded
    doi: null                    # DOI string once issued, e.g. 10.5281/zenodo.1234567
    summary: >
      A few sentences shown as the Summary section on the paper page.
    supports: []                 # optional list of problem slugs
```

3. Optionally add reading notes at `content/manual/papers/my-new-paper.mdx`
   (rendered as the "Notes" section).
4. `npm run build` locally to verify, then commit and push.

Paper categories: `canonical` (the seven-paper sequence; Papers 1–6 render as
the foundation grid and Paper 7 as the distinguished physical-witness card),
`branch` (downstream branch results, each its own public record), `superseded` (the June 2026 six-paper
canonical stack, preserved as publication history with a supersession banner;
use `supersededBy: <slug>` to link the replacing paper), `historical`
(archive list). Entries without a `category` field default to `historical`.

### Arithmetic Observatory

The [Observatory](src/app/arithmetic/observatory/page.tsx) is an interactive companion to the six arithmetic papers. Use its [maintenance guide](research-audit/arithmetic-observatory/ARITHMETIC_OBSERVATORY_MAINTENANCE.md) when changing the experiments, reference links, saved examples or controls. The guide array drives the stable routes, Discovery links and the public manifest. Preserve the numbered scenes and original plate identifiers. The content-map generator assembles the scoped browser engine during development and production builds.

When the source papers change, verify chapter fragments, physical PDF pages, record IDs and the reverse links in the programme, library, Atlas and Discovery. Keep editorial links separate from the evidence-backed mathematical relationships. Follow the [release checks](RESEARCH_VERIFICATION_CHECKLIST.md#arithmetic-observatory).

### The Absolute Shtuka

`/arithmetic/absolute-shtuka` is a finished, self-contained exhibition. Its mathematics is protected by its author's own inventory of 182 files.

- **The exhibition:** `content/exhibitions/absolute-shtuka/index.html` is served byte for byte by [its route](src/app/arithmetic/absolute-shtuka/route.ts). Never edit it, the entrance fragment beside it, or `edition.json`.
- **To change its appearance:** edit only `presentation/exhibit.css`, `instrument.js` or `entrance.css` in the exhibition package. Rebuild and check it there with the package's own `tools/build.py`, `tools/protect.py` and `tools/browser.cjs`. Then run `node scripts/absolute-shtuka.mjs adopt <package> <untouched original>`. It refuses a package whose mathematics, data or builder differs from the original.
- **The text edition:** `/arithmetic/absolute-shtuka/mathematics` (18 pages) reads every word out of the verified file. So do the manifest, `llms.txt`, the sitemap and the graph entries. There is no second copy to maintain.
- **Pictures:** `public/absolute-shtuka/` holds the chamber, the doors, the object and the sharing picture. They are decoration, never evidence.
- **Checks:** `node scripts/absolute-shtuka.mjs check` and `node --test scripts/absolute-shtuka.test.mjs`.

## 5b. The monograph web edition (/monograph)

The Version 1.0 TOE monograph ("A Source-to-Readout Architecture for a Theory
of Everything", DOI 10.5281/zenodo.21366204) is published on the site as a
complete web edition:

- `content/monograph/*.mdx`: one file per chapter (18), appendix (A, B), and
  the bibliography. These were converted from the authoritative Zenodo V1.0
  LaTeX source. **Do not regenerate or hand-edit the scientific text**; the
  Zenodo record is fixed. Frontmatter fields: `title`, `kind`
  (chapter|appendix|bibliography), `number`, `label`, `part`, `order`,
  `description`.
- Section anchors are explicit `<a id="…"></a>` elements placed before each
  numbered heading (plus the original LaTeX label anchors). The prebuild
  scanner reads them to build tables of contents: keep them intact.
- Publication identity (title, subtitle, DOI, Zenodo URL, version, license)
  lives in `src/config/site.ts` under `monograph`.
- Pages: `src/app/monograph/page.tsx` (hub: abstract, organization, full TOC,
  Book JSON-LD), `src/app/monograph/[slug]/page.tsx` (chapter pages with
  prev/next navigation and Chapter JSON-LD), and
  `src/app/monograph/manifest.json/route.ts` (machine-readable inventory of
  the complete work for AI systems and crawlers).
- Reading helpers live in `src/lib/monograph.ts`; the prebuild scanner
  (`generateMonograph` in `scripts/generate-content-maps.mjs`) writes
  `src/generated/monograph.ts` from the MDX files.
- The chapters are included automatically in `/sitemap.xml`, `/llms.txt`,
  `/graph.json` and `/feed.xml` via `src/lib/machine.ts`.
- MDX pipeline note: `remark-gfm` (added in `next.config.mjs`) is required for
  the monograph's pipe tables. Do not remove it.
- If a new Zenodo VERSION of the monograph is ever published, update the DOI
  and version in `src/config/site.ts`, and reconvert the chapters from the new
  LaTeX source rather than editing the MDX in place.

## 5c. Quantum Measurement programme and complete web editions

The September 2026 Version 2 publications are a separate programme from the
fixed TOE Version 1.0 monograph:

| Work | Web edition | DOI |
| --- | --- | --- |
| Integrated quantum monograph | `/quantum-measurement/monograph` | `10.5281/zenodo.22774584` |
| Deterministic pilot medium | `/quantum-measurement/pilot-medium` | `10.5281/zenodo.22774634` |
| Massive configuration completion | `/quantum-measurement/massive-configuration` | `10.5281/zenodo.22774739` |

- **Identity:** `src/config/quantum.ts` owns title, subtitle, author, version,
  source date, DOI, record URL, paper slug and download paths. `content/papers.yaml`
  holds the three branch-record IDs, summaries, roles and problem associations.
  `src/lib/registry.ts` resolves their identity from the config, ahead of YAML and
  remote cache data. This also makes builds independent of Zenodo availability.
- **Original downloads:** `public/publications/quantum-measurement/{id}.pdf` and
  `{id}.tex` are the supplied original files; preserve their bytes. `{id}.md` is
  the complete derived Markdown edition. Never silently revise a frozen publication.
- **Conversion:** `scripts/convert-quantum.mjs` owns conversion and the generated
  reading inventory. `src/lib/quantum.ts` supplies `listQuantumDocuments()` and
  `listQuantumChapters()` to the reader and machine endpoints. Regenerate when
  correcting conversion, then inspect the source audit and changed pages. A new
  scientific publication version must retain its own date, DOI and provenance.
  `npm run convert:quantum` uses the committed original TeX files by default;
  `npm run convert:quantum -- --source-dir ..` explicitly imports supplied originals
  from another directory. Normal builds read the committed pre-rendered HTML and
  do not reconvert. Details live in [content/quantum/README.md](content/quantum/README.md).
- **Reading routes:** the quantum hub has full chapter navigation; companion
  routes retain independent proof and citation sequences. Source-label anchors
  must survive conversion. The source comparison inventory and reading metadata
  are exposed at `/quantum-measurement/manifest.json`.
- **Discovery:** navigation, the homepage reading feature, paper catalogue,
  research map, framework summary, About and research-status pages link the
  programme. Sitemap, Atom feed, `llms.txt` and `graph.json` are generated from
  the same publication config and reading inventory.
- **Research graph:** the Atlas `relationship` field distinguishes mathematical
  connections inside a declared constitution from conceptual context. The
  values are `mathematical` and `conceptual`, shown as solid and dashed lines.
  Nodes may declare `provenance` and `readingLinks: [{label, href}]`; the machine
  graph exposes both. The crawlable field guide at
  `/atlas/quantum-measurement` complements the interactive programme nodes.
- **Historical route:** `/problems/quantum-measurement` leads with current results
  and then explicitly labels the original Tier-0 notes. The old body remains
  intact; explicit anchors preserve every link in its original contents list.
  Keep those links and the `#historical-notes` provenance entry point stable.

**Scientific copy contract:** explain the pilot's controlled Bell-path limit
separately from the massive theory's guidance/equilibrium premises. Do not treat
source/readout incompleteness as a derivation of either constitution. Distinguish
event histories, outcome distributions and physical archives. State the finite
graph, horizon, resource and storage qualifications alongside the relevant
claims. Keep mathematical internal resolution, independent assessment and
empirical verification separate. Companion treatments must retain their own
source statements and must never be merged into an invented theorem.

**Verification after conversion or metadata edits:** run the production build;
compare source structures and counts with converted content; inspect equations,
proofs, citations, references and tables in the browser; check original downloads
and all three DOI links; inspect desktop and mobile menus, full-text navigation,
the Atlas and preserved history anchors. Check `llms.txt`, sitemap, feed and
graph for all three publications. Keep the existing TOE edition functional.

**Independent content check:** run `npm run audit:quantum`, or
`npm run audit:quantum -- --source-dir ..` to compare separately supplied originals.
The checker uses its own DOM traversal and source-pattern checks; it does not
import the converter's TeX parser. It verifies original-file hashes, proof and
statement counts, all source labels and bibliography keys, duplicate IDs,
internal quantum reference targets, KaTeX errors and embedded TeX annotations.
The committed Version 2 run additionally checks 651 contiguous plain proof-prose
passages (at least 60 characters and nine words), excluding math and TeX commands.
All were retained in their corresponding proof blocks. The full result is
`content/quantum/independent-audit.json`. The script exits unsuccessfully on a
failed check. This sampling is not a verification of theorem correctness or
semantic equivalence of every equation, and it does not replace browser inspection
or the converter's full source-word and structure checks. `parse5` is declared as
a direct development dependency for both conversion and independent auditing.

## 6. How to update a Zenodo DOI or record ID

When you upload a paper (or a new version) to Zenodo (for the Quantum Measurement
publications, update `src/config/quantum.ts` instead; see §5c):

1. In `content/papers.yaml`, set the paper's `zenodo:` field to the numeric
   record ID (from the record URL, e.g. `18081205`), and/or set `doi:` to the
   DOI string. **A DOI set here always wins over cached metadata.**
2. Run `npm run sync:zenodo` to refresh `.cache/zenodo.json` (optional but
   recommended: it fills in title/authors/date from Zenodo).
3. Commit both files and push.

Verify: open the paper page: the DOI button should link to
`https://doi.org/<your-doi>` and "View on Zenodo" to the record.

Note: a *new version* on Zenodo usually gets a **new record ID and DOI**;
update both fields. The daily GitHub Action keeps cached metadata fresh but
never changes your YAML.

## 7. How to add an article

1. Create `content/articles/my-article.mdx` (filename = URL slug):

```mdx
---
title: "My Article Title"
description: "One sentence used in cards, metadata, and feeds."
date: "2026-08-01"
tags: [notes, physics]
status: published        # or draft to hide it
---

Body text in Markdown/MDX. Inline math $E = mc^2$ and display math:

$$ \int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2} $$
```

2. Push. The prebuild script indexes it automatically: it appears on
   `/articles`, the homepage (three latest), sitemap, feed, llms.txt and
   graph.json. Nothing else to edit.

## 8. How to update an existing article

Edit the MDX file. Optionally add `updated: "2026-09-01"` to the frontmatter
(shown on the page and used in the feed). Push.

## 9. How to add an open problem

1. Add an entry to `content/problems.yaml` (copy an existing block):

```yaml
  - id: my-problem
    slug: my-problem
    title: My Problem Title
    domain: Physics
    programme: additional     # featured | additional | legacy
    status: public
    maturity: open
    legacy_notes: false       # true only if the MDX notes are old-era drafts
    target: >
      Neutral statement of the research target. State the aim, not a result.
```

2. Optionally add notes at `content/manual/problems/my-problem.mdx`.
   If `legacy_notes: true`, the page shows a historical-draft banner above them.
3. Push.

**Research-target rule:** the `target` text states the question to resolve. A
result enters the public framework through its own paper or record, with
declared assumptions, a reproducible method, support appropriate to the
result, and an exact conclusion.

Once a dedicated publication supplies internal constitutive results, use
`maturity: constitutive-results` and make `target` a current status summary with
the named scope and remaining research stages. This controls the card badge and
machine-readable status. The quantum measurement page demonstrates reconciliation
of published results with retained historical notes.

## 10. How to add a top navigation tab

1. Create the page, e.g. `src/app/updates/page.tsx` (copy a simple page such
   as `src/app/articles/page.tsx` as a starting point).
2. Add one line to `src/config/navigation.ts`:

```ts
  { href: "/updates", label: "Updates", group: "library", description: "What changed and when." },
```

`group` is one of `theory`, `programmes`, `library`, `about` and decides where
the tab sits: the desktop header separates groups with a hairline, and the
mobile menu and footer list tabs under their group heading with the one-line
`description`. Both are optional (a tab without a group is placed with
"library"). Desktop and mobile menus and the footer update automatically. To
include the new page in the sitemap it must be in `navigation` (it is, once
you add the line above).

The desktop row holds eleven tabs at 1280px. If you add more, shorten a label
or move a tab into the footer only (`footerLinks`), otherwise the row will
wrap.

## 10b. The Reality Atlas

The Atlas (`/atlas`) is an interactive instrument plus a reading panel. Its
content and its graphics are separate:

- **To add a paper, edit an entry, add a tour or a trace:** follow
  [`ATLAS-UPDATING.md`](ATLAS-UPDATING.md). You edit
  `content/atlas/research.yaml` (entries from papers) or
  `src/data/reality-atlas.ts` (the typed architecture). No graphics code is
  involved, and the build checks ids, statuses, links, tours and traces.
- **To change how it looks or behaves:** see [`DESIGN.md`](DESIGN.md),
  sections 6 and 7.
- **Addresses:** `/atlas?focus=<id>` opens an entry. Ids are permanent: never
  rename or reuse one. The full list of supported addresses is at the end of
  `ATLAS-UPDATING.md`.
- **Still pictures:** the page shows a prepared picture first and on devices
  that cannot run 3D. They are in `public/atlas-stills/v3/` and are re-baked
  only when the look of the instrument or the list of sectors changes
  (`tools/atlas-stills/README.md`).

## 11. How math rendering works

- MDX pipeline: `remark-math` parses `$...$` / `$$...$$`; `rehype-katex`
  renders it to KaTeX HTML **at build time**: math is real crawlable HTML,
  not client-side JavaScript.
- KaTeX CSS is imported once in `src/app/layout.tsx`
  (`import "katex/dist/katex.min.css"`).
- Mobile safety: `src/app/globals.css` makes `.katex-display` blocks
  horizontally scrollable so long equations never overflow the phone screen.
  Don't remove that block.
- In TSX pages (not MDX), render math with
  `katex.renderToString(...)`: see the hero equation in `src/app/page.tsx`.

## 12. MDX components for research writing

Available in every MDX file (defined in `src/components/mdx-components.tsx`,
wired up by `src/mdx-components.tsx`):

```mdx
<Definition title="Readout">…</Definition>
<Theorem title="Main theorem">… with $math$ …</Theorem>
<Lemma>…</Lemma>
<Proposition>…</Proposition>
<ProofSketch>…</ProofSketch>
<Remark>…</Remark>

<EquationPanel title="Label" note="Result-domain note under the equation.">
$$ L = \Omega_{T1}\,\Delta\,\partial\,[L] $$
</EquationPanel>

<StatusCard status="…" result="…">
  Optional extra text.
</StatusCard>

(StatusCard is a legacy presentational component; `route` and `residues`
fields exist only for backwards compatibility with superseded-era pages.)

<ResultScope>
  The assumptions, domain, exact conclusion, and exception classes.
</ResultScope>
```

See `ARTICLE_AUTHORING_GUIDE.md` for full templates.

## 13. How generated maps and registries work

`npm run build` (and `npm run dev`) first runs
`scripts/generate-content-maps.mjs`, which scans `content/` and writes import
maps to `src/generated/` (`manualPapers.ts`, `manualProblems.ts`,
`manualPages.ts`, `articles.ts`: the last one includes parsed article
frontmatter). The script **never modifies your content files**.

`src/lib/registry.ts` reads the YAML registries at build time and merges
cached Zenodo metadata. Precedence for what a paper page displays:
YAML fields (`title`, `doi`, …) → Zenodo cache → fallbacks (`role`, slug).

## 14. How machine-readable endpoints work

All generated at build time from the same registries (in `src/lib/machine.ts`):

| Endpoint       | Contents                                                  |
| -------------- | --------------------------------------------------------- |
| `/sitemap.xml` | all nav pages, papers, problems, articles                 |
| `/feed.xml`    | Atom feed: articles + canonical papers                    |
| `/llms.txt`    | AI-oriented site summary + authority/interpretation rules |
| `/graph.json`  | research graph: paper/problem/article nodes + relations   |
| `/robots.txt`  | allows all crawling; references the sitemap               |

They update automatically when you add content. If you change the Shadow
Theory public framing itself, review the hand-written rule text in
`generateLlmsTxt()` in `src/lib/machine.ts`.

Crawler/AI accessibility implementation notes:

- Static pages and the streamed monograph chapters deliver real
  HTML in the initial response (no client-only content).
- Paper V uses a Node route with its own JSON-LD hash and browser headers.
  Postbuild checks every compressed chapter against the approved editorial
  inventory before installing the static policies. Keep the manifest and
  all 279 HTML assets in the function trace. The text indexes are for the
  offline graph build. Missing or shortened files must produce an uncached
  error with a direct PDF alternative. See the
  [release checks](RESEARCH_VERIFICATION_CHECKLIST.md#arithmetic-programme).
- Every page sets a canonical URL and Open Graph/Twitter metadata; paper pages
  emit `ScholarlyArticle` JSON-LD, article pages emit `Article` JSON-LD, the
  layout emits `WebSite` JSON-LD.
- Only `/legacy/*` pages are marked `noindex` (intentionally: they are
  superseded historical pages, still crawlable via `follow`).
- To check indexability of a page: view source, confirm there is no
  `<meta name="robots" content="noindex">` and the content appears in the HTML.

## 15. Files you normally edit

```
content/papers.yaml
content/problems.yaml
content/articles/*.mdx
content/manual/papers/*.mdx
content/manual/problems/*.mdx
src/config/site.ts          (identity, tagline, research position, base URL)
src/config/navigation.ts    (nav tabs)
```

## 16. Files you should NOT normally edit

```
src/generated/*             (overwritten on every build)
scripts/*                   (build machinery)
src/lib/*                   (loaders/generators: edit only for new features)
src/mdx-components.tsx      (Next.js convention file: do not move/rename)
next.config.mjs             (MDX pipeline + legacy redirects)
.cache/zenodo.json          (managed by sync script / GitHub Action)
```

## 17. Common mistakes and fixes

- **Article doesn't appear** → frontmatter missing `title`, or
  `status: draft`, or file not ending in `.mdx`.
- **Math shows as raw `$...$`** → unbalanced dollars, or the equation contains
  a bare `<` (write `\lt` or add spaces so MDX doesn't parse it as JSX).
- **Build fails after YAML edit** → indentation error; YAML needs exactly two
  spaces per level. Validate with `npm run build` locally.
- **DOI not showing** → `doi:` still `null` in `content/papers.yaml`
  (YAML wins over the cache), or record not yet synced: run
  `npm run sync:zenodo`.
- **New nav tab 404s** → you added the nav entry but not the page under
  `src/app/<route>/page.tsx` (or vice versa).
- **MDX component renders as plain text** → typo in the component name; names
  are case-sensitive (`<ResultScope>`, with the capital S).

## 18. Pre-push checklist

```bash
npm run build        # must complete with no errors
npm start            # spot-check locally:
```

1. Homepage renders; the seven-paper sequence shows (six foundation cards plus the Paper 7 physical-witness card).
2. The new/edited page renders (paper, article, or problem).
3. An equation-heavy page looks right (e.g. /articles/how-to-read-the-stack).
4. Narrow the browser to phone width: menu opens, equations scroll, no overflow.
5. `/sitemap.xml`, `/feed.xml`, `/llms.txt`, `/graph.json` respond.
6. New content leads with its established result and states its assumptions,
   domain, and exception classes (see `researchPosition` in `src/config/site.ts`).

## 19. Vercel/GitHub deployment checklist

1. `git add -A && git commit -m "..." && git push`
2. Watch the deployment in the Vercel dashboard (build takes a few minutes).
3. Visit the production URL; hard-refresh (Ctrl/Cmd+Shift+R).
4. Check the changed page and `/sitemap.xml` in production.
5. If the build fails on Vercel: read the build log: it is almost always a
   YAML syntax error or MDX syntax error introduced in the last commit.

## 20. Worked example: publishing a new Zenodo paper end-to-end

Suppose you upload a hypothetical branch paper, "Holonomy Separation for
Flat Connections on Higher-Genus Surfaces", to Zenodo and it gets record ID
`19999999` and DOI `10.5281/zenodo.19999999`.

1. `content/papers.yaml`: add after the canonical block:

```yaml
  - id: paper:branch:holonomy-separation
    slug: holonomy-separation-higher-genus
    category: branch
    visibility: public
    featured: false
    title: "Holonomy Separation for Flat Connections on Higher-Genus Surfaces"
    subtitle: "Optional subtitle"
    role: "Branch result: extends the Paper 4 separation question to a wider class of base manifolds, with declared assumptions and limitations."
    version: "v1"
    date: "2026-09-15"
    zenodo: 19999999
    doi: 10.5281/zenodo.19999999
    summary: >
      Two or three sentences for the paper page, including what the result
      establishes, its assumptions, and its exact domain.
    supports: []
```

(For a new *canonical* paper, use `category: canonical` and the next unused
`number`; the current sequence ends at 7.)

2. Create `content/manual/papers/holonomy-separation-higher-genus.mdx` with
   reading notes (optional).
3. `npm run sync:zenodo` (pulls title/creators/date into the cache).
4. `npm run build`: verify no errors; `npm start` and check
   `http://localhost:3000/papers/holonomy-separation-higher-genus` shows the
   DOI button.
5. Commit `content/`, `.cache/zenodo.json`; push. Vercel deploys.
6. In production, confirm the paper appears on `/papers`, in `/sitemap.xml`,
   `/feed.xml`, `/llms.txt`, and `/graph.json`.

---

## Appendix: design system quick reference

The full guide is [`DESIGN.md`](DESIGN.md). In brief:

- Colours, typefaces and reading sizes are CSS variables in
  `src/app/globals.css` (`:root`). Tailwind uses the same variables
  (`ink`, `surface`, `raised`, `edge`, `fg`, `mute`, `faint`, `glow`, `brass`,
  `lamp`, `vio`, `amberc`, `greenc`). Do not add literal hex colours.
- Typefaces: Source Serif 4 (headings and long-form reading), IBM Plex Sans
  (interface), IBM Plex Mono (labels, data). Self-hosted in
  `public/fonts/v1/`.
- Brass marks structure (labels, rules, numerals); the cool accent marks
  anything you can act on (links, focus, active controls).
- Reusable classes: `.card-surface`, `.card-surface-hover`, `.section-label`,
  `.text-luminous` (defined in globals.css). A page that needs the full window
  puts `page-bleed` on its outermost element.
- Long-form text gets its type from the MDX components
  (`src/components/mdx-components.tsx`) and the shared reading rules in
  globals.css; change `--reading-size` there to adjust every reader at once.

### Production verification and historical typesetting

After building, start the local production server and run `npm run verify:quantum-site`.
This checks all 55 quantum reading pages, source anchors, local links, downloadable
publication bytes, chapter Markdown and machine endpoints. The optional base URL
is passed after `--`. Results go to `tmp/quantum-site-verification.json`.
See `QUANTUM_INTEGRATION_REVIEW.md` for the completed visual and interaction review.

The preserved historical quantum notes retain their claims and stable links.
Seven HTML-escaped inequality symbols inside mathematics were changed to equivalent
LaTeX relation commands for correct KaTeX rendering. Their comparison table has a
keyboard-accessible horizontal-scroll wrapper for narrow screens. These are
presentation repairs, not revisions of the historical scientific claims.


## 9 October 2026 quantum portfolio

The four retained-archive, repeated-record, deterministic-flow and complete-current papers extend the existing research registry. Original PDFs and website-bearing TeX downloads are preserved in `public/publications/quantum-measurement/research/`; conversion inputs and matching PDF equation numbers are in `content/quantum-research/sources/`. Each publication owns its date in `publications.json`.

To regenerate only these editions, run:

```sh
node scripts/convert-quantum-research.mjs --only conditional-gaussian-preparation,repeated-position-records,reference-weighted-flows,complete-current-estimates
npm run audit:quantum-research
npm run build
```

Article introductions and reading guides are in `src/config/quantum-portfolio-guides.ts`. They accompany the complete source-preserving technical sections. Preserve every argument when editing the presentation. The existing audit checks source prose, formal structures, references and original mathematical expressions against rendered MathML annotations.

Dense research and monograph contents lists disable automatic route prefetch to avoid downloading unopened chapters. Next/previous navigation retains the standard behavior. The research routes remain statically generated, and complete HTML, MathML and Markdown remain accessible. This reduces speculative browser requests; production ISR cost depends on actual cache behavior and traffic and has not been measured here.

Deploy using the existing project and hosting workflow. No changes to billing, domain configuration or hosting settings are required by this update.


## Five-paper reading editions (October 2026)

The complete whole-field, temporal-passage, constituted-agency, block-universe and misleading-AI articles use the chaptered mechanism documented in `ARTICLE_AUTHORING_GUIDE.md`, section 8. The configuration feeds publication listings, search and machine discovery through the established prebuild generator. Each work retains its own DOI, immutable original PDF and full Markdown reading download.

`npm run build` now supplies a default 4096 MiB Node heap when the caller has not supplied a heap limit, retains Webpack, and runs the original prebuild/postbuild lifecycle. Next compilation uses its documented memory optimization and two build workers. These settings accommodate the expanded corpus; they do not skip TypeScript, content generation or CSP installation. Allow sufficient host memory beyond the JavaScript heap.

Use `PAPER_INTEGRATION_VERIFICATION.md` for this integration's actual results. Earlier security and conversion reports describe earlier runs and remain historical evidence. Vercel adapter verification still requires the compatible external adapter installation described in the earlier CSP fix records; the application lockfile has not gained a platform adapter dependency.

## Discovery release and illustrated sources

For a new publication, correction, withdrawal or illustration, use the [cross-domain checklist](research-audit/cross-domain-discovery/MAINTENANCE.md). Preserve historical IDs and previous decisions. A website navigation edge, a proposed transfer, a cited dependency and a proof locator have different meanings. Confirm each applicable surface separately. Check /research-data/trails.json and /research-data/illustrations.json on production along with Discovery, the Atlas and the website graph.
