# Maintaining the Arithmetic Observatory

Run the commands here from the website root with Node 24 and the existing lockfile. Use the [release checklist](../../RESEARCH_VERIFICATION_CHECKLIST.md) for the wider research corpus. The public entry point is [the collection](../../src/app/arithmetic/observatory/page.tsx).

## What belongs where

| File | Responsibility |
|---|---|
| [guide.ts](../../src/app/arithmetic/observatory/guide.ts) | Route names, questions, guided examples, KaTeX, scope, related labs, physical pages and exact passage IDs. |
| [exhibits.tsx](../../src/app/arithmetic/observatory/exhibits.tsx) and [views.json](../../src/app/arithmetic/observatory/views.json) | Original plate labels, reproducible settings, structured data, metadata and gallery. The first entry for each scene is its opening state. |
| [Instrument page](../../src/app/arithmetic/observatory/%5Binstrument%5D/page.tsx) | Static route generation, server-rendered equation and MathML, links, reading sequence and saved examples. |
| [instrument.tsx](../../src/app/arithmetic/observatory/instrument.tsx) | Accessible HTML controls, poster, lazy import and lifecycle of one drawing. |
| [observatory.css](../../src/app/arithmetic/observatory/observatory.css) | Scoped styles, responsive layout, focus and dialog treatment. |
| [Engine](../../src/app/arithmetic/observatory/engine/) | Plain JavaScript modules scoped to a single mount. The live site has no global Observatory control object. |
| [observatory.ts](../../src/lib/observatory.ts) and [manifest route](../../src/app/arithmetic/observatory/manifest.json/route.ts) | Publication joins, links and machine-readable examples. |
| [Asset directory](../../public/observatory/) | Original PNG plates, triptych, PDFs and film plus local WebP previews. |
| [Signs calculations](../../src/app/arithmetic/observatory/sign-geometry.ts) and [research views](../../src/app/arithmetic/observatory/sign-exhibits.tsx) | Arithmetic and accessible, server-rendered views linked to the paper, with scoped styles in sign-exhibits.css. |

## A paper arising from an instrument

The original collection still has ten instruments and 21 plates. A separate research publication gets its own registered edition, citation, physical source mapping and evidence review under the [integration manual](../../RESEARCH_INTEGRATION_MANUAL.md). Keep the six core papers distinct. Store the instrument slug and research feature path with the new catalogue entry. In the corresponding guide, record the publication ID, title, feature URL and stable experiment fragments in `research`. For each source under `sources`, verify the section, anchor, physical PDF page and record ID. When a source has no record, use its exact passage without assigning a different result.

The [guide](../../src/app/arithmetic/observatory/guide.ts) feeds both the public instrument manifest and the research illustrations projection. Keep saved plates under their original keys in views.json. Each research feature renders its own additional calculations. Keep the mathematics available in the initial HTML, including the keyboard-accessible tables, any limits on dimensions and a description of what each drawing measures. Run `npm run research:update` to regenerate machine discovery, then exercise the links and the complete suite below.

For the first publication, use [the Signs verification notes](../two-geometries/SIGNS.md). Run these from the site root in addition to the original engine suite. Python 3.11 or newer needs only the standard library. The browser check requires the local production server.

```sh
node --test scripts/research/sign-exhibits.test.mjs
python -B research-audit/two-geometries/appendix.py
node research-audit/two-geometries/signs-browser.mjs
```

## Change a calculation

Start at `domain` in `engine/math.js`. The shared discrete routines include positive integer factorisation, valuation, divisibility, congruences, rational reduction and active prime selection. `return.js` and `marks.js` compute exact orbits and reduced classes. `signs.js` and `tensors.js` pair the respective calculations with their drawings. `layers.js` draws the first five instruments and contains the carry and local defect functions. `experiments.js` draws rotation, motion, abc and marks. `draw.js` supplies the canvas primitives, coordinate transform and point descriptions.

Edit the relevant engine file. The shared names are intentional. [The generator](../../scripts/generate-observatory.mjs) joins the sources into one lexical scope inside the exported mount function. It runs automatically in `dev`, `prebuild` and `research:update`. While the dev server is running, explicitly regenerate after an engine edit. Never patch the generated file directly.

```sh
node scripts/generate-observatory.mjs
node --check src/generated/observatory.js
node research-audit/arithmetic-observatory/verify-mathematics.mjs
```

Review the [reference tests](verify-mathematics.mjs), [existing evidence](math-checks.json) and [derivations](ARITHMETIC_OBSERVATORY_MATHEMATICS.md) together. Add an independent expectation for each new bound or result. Inspect any changed numerical or geometric result before deliberately refreshing the snapshot with `--record`. Then rerun with `--check`. The snapshot pins the calculation scripts and the test itself. The browser tests cover rendering, templates, routes and events separately.

## Change an instrument or add one

1. Keep each existing slug, zero-based scene number and two-digit plate number stable. Append new entries. Add the guide, a starting exhibit, its label, accessible description, archived image or explicitly distinguished new illustration, and preview. Update the landing index count, social preview and any new tour links.
2. Define bounded defaults, parameters, valid modes and the actual data in `math.js`. Implement the renderer in the same 920 × 640 coordinate system. Register it in `draw.js` and in the generator if a new file is necessary. Camera pan is a fraction of the viewport. Ensure the inverse used for pointer selection agrees with the forward transform. Use the same geometry for export.
3. In `app.js` implement the step domain, step-to-state map, opening and alternative settings, mode buttons, readout, field notes and connected experiment. In `controls.js` declare URL bounds, any camera periodicity and a short, partial-step-aware text measurement. Keep user text out of generated HTML. Read numeric settings only through the allowlist. Validate any dependent bounds when the mode changes.
4. The principal inputs are `a` and `b` in 1–9,999. `p` must be prime and the matrix family is restricted to 2, 3, 5 and 7. `k` is bounded by the view. `step` is a discrete observation. `plate=06` on Image opens the corresponding supplied record. The route chooses the scene. Shared links capture state and camera, including yaw, pitch, zoom and pan. Playback itself is never automatic.
5. Stick to the shared serif, sans and mono fonts, dark surface, brass structural labels and cyan actions. Label projected or schematic geometry. Pair colour with text, shape or numerical identities. Supply a searchable point description for every hit and a readable account of the current result. Check the enlarged view, mobile legend and exported PNG in addition to desktop.
6. Extend the expected control counts, examples and input checks in [browser.mjs](browser.mjs). Extend the discovery, metadata, math and coverage checks. Recheck every instrument that uses a changed helper. A changed source paper or graph assertion also needs the full source-pinning and review process.

## Source and graph discipline

Check [the concordance](sources.md) and [connection map](connections.md). Use the stable reader URL and anchor, plus the exact ID and physical page from the current public work index. Verify the page in the actual PDF. If a passage lacks a record, keep the correct anchor without assigning a nearby result's ID. Check Paper VI's cover. Keep the separately paginated supplementary notes distinct from manuscript statements.

The site graph contains an interactive collection with ten instruments and editorial source links. The locked mathematical graph is reserved for research assertions and their evidence. Review the relevant Atlas entry in `content/atlas/research.yaml`. Check publication, chapter and Discovery backlinks. Do not convert a picture, cross-link or search result into an asserted dependency.

## Rebuild and exercise the release

Use `npm run dev -- -H 127.0.0.1 -p 3220` for local iteration. Set `PLAYWRIGHT_ROOT` and `CHROME_BIN` as in the release checklist. Stop that server before the production build. Keep the production server running in another terminal while exercising its output.

```sh
node scripts/research/review-annotations.mjs
node scripts/research/review-citations.mjs
npm run research:update
npm run research:discover
npm run research:verify
npm run verify:metadata
npm run test:security-headers
npm run test:rh-museum
npm test
npm run build
npm run typecheck
npm run verify:security
npm start -- -H 127.0.0.1 -p 3218
```

```sh
node research-audit/arithmetic-observatory/verify-mathematics.mjs --check
node research-audit/arithmetic-observatory/connections.mjs http://127.0.0.1:3218
node research-audit/arithmetic-observatory/browser.mjs instruments
node research-audit/arithmetic-observatory/browser.mjs plates
node research-audit/arithmetic-observatory/browser.mjs journey
node research-audit/arithmetic-observatory/browser.mjs layout
node research-audit/arithmetic-observatory/browser.mjs access
```

The five browser modes write separate local records. The optional `TEST_ORIGIN` must be a loopback URL. The tests use the standard development port to distinguish development captures. Review the JSON errors, source record matches, screenshot set, camera round trip, reduced-motion playback and the static reading experience. The access check reads Chrome's accessibility tree, checks keyboard focus, samples text contrast and tests reflow and magnification. Keep screenshots from an earlier release safe before re-running. Check the console for content policy and hydration errors. Check Atlas search and Discovery with a cold local page. Finish the existing whole-site and arithmetic release procedures, including the Paper V dynamic chapters, before publication.

The original ZIP is a separate preservation source. To update supplementary assets, verify its checksums outside the site and compare any duplicate files first. Copy only approved publications, illustrations and film. The original HTML, book tools, fonts and renderer belong in the source package. The offline reproduction directions remain in its README. Preserve the original edition when adding new examples and label revisions distinctly.

## Supplementary release evidence

When making a second build after a full reader inspection, use `node research-audit/arithmetic-observatory/reader-parity.mjs --record` on the tested server. Run it again with `--check` after the rebuild. It requests all chapters on port 3218, compares the served body without executable scripts and checks the linked stylesheets in order. Investigate differences and repeat affected reader tests before replacing a baseline. This is supplementary to the regular chapter browser run.

`node research-audit/arithmetic-observatory/runtime.mjs` checks the installed response policies, bundle isolation, animation stop and resume, and samples the cost of drawing interactions. Run `node research-audit/arithmetic-observatory/discovery-browser.mjs` for the live discovery, navigation and lab paths. After all checks are green, use `python research-audit/arithmetic-observatory/coverage.py` with the original adjacent folder and the production server on port 3218. It verifies the ZIP list, original plate bytes and all public Observatory assets before writing the coverage record. The optional `--sources` flag checks source integrity alone. Use Python 3.11 or newer for `file_changes.py` with an explicit directory containing the pre-edit `site` copy and `status.txt`. Review baseline status before interpreting the byte changes.

The thumbnail for each two-digit exhibit uses a 660-pixel-wide WebP preview of its original PNG. The comparison preview uses a width of 1,800 pixels. The lattice preview is a 2× render of the supplied Divisors opening at clock 1,200 in the original coordinate system. The movie poster is the supplied film at 45.2 seconds. These are local previews. The labelled PNG documents and original film carry the reference material.
