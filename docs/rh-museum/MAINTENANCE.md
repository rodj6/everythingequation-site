# The Riemann Hypothesis Museum: maintenance

Route: `/riemann-hypothesis`, the companion URL printed on the title page of the manuscript
(`https://everythingequation.com/riemann-hypothesis`). First built 6 December 2026 around draft 3 of
the written account; rebuilt 10 December 2026 around version 14, with the Axiom Math gallery added.
The older reconstruction at `/articles/riemann-hypothesis` is a separate publication and is linked from
the museum as the long-form archive. Earlier drafts of the written account are not offered.

## The five things the museum keeps apart

1. **The formal proof** (Levent Alpöge and Claude; certified in Lean on 21 November 2026).
2. **The written account** (the manuscript converted into the reader; its status comes from the release manifest).
3. **Numerical illustrations** (every chart; none is part of the proof).
4. **The Axiom Math extension** (Gallery 12: their preprint and Lean release; conditional on three published
   theorems; credited to Axiom Math on every page; not a result of the written account).

5. **OpenAI's proof for every number field** (Gallery 13: their paper and Lean library, released 12 December 2026;
   a different method; credited to OpenAI on every page; a preprint; not a result of the written account).

Every room shows the status row and the standing note from `src/components/rh-museum/frame.tsx`
(`StatusRow`, `Honesty`). The gallery uses `AxiomStatusRow`, `AxiomCredit` and `AxiomProvenance` from
`axiom-frame.tsx` instead, and the OpenAI gallery uses `OpenAiStatusRow`, `OpenAiCredit` and `OpenAiProvenance` from
`openai-frame.tsx`. Keep them when adding a page.

## Changing the manuscript

1. Edit `src/config/rh-museum.release.json` (title, author, version, date, pages, DOI and what is known about
   its public record, companion URL, status wording, credits, sources, `pdfOffered`, `pdfFile`).
   `pages: null` uses the count read from the manuscript. Empty values are hidden.
2. Convert, count and test:

```
npm run convert:rh-museum -- ../paper_v14 --strict --prune
npm run coverage:rh-museum -- ../paper_v14 --strict
npm run test:rh-museum
```

   The folder needs `main.tex`, the files it `\input`s, `macros.tex`, `main.aux`, and `main.pdf` when the PDF
   is offered. It is only ever read.

The conversion writes `content/rh-museum/reader/*.html`, `src/generated/rh-museum/*.json`,
`public/rh-museum/data/search-index.json` and, when the manifest offers it, the PDF under
`public/publications/rh-museum/`. Do not edit those by hand. `--strict` fails on any KaTeX error,
unresolved reference or number that disagrees with `main.aux`. `--prune` deletes reader chapters that the
manuscript no longer produces; without it they are listed and left, and the test then fails until they are removed.

What the converter understands beyond plain LaTeX, all of it used by version 14: unnumbered sections
(`\section*`, the overview pages, the notation index), `\inwords` and `\usedin` notes, `\partopener` and
`\partcloser` summaries, own-numbered statements (6.15a, B.13.n) and the numbered cluster heading B.13,
the five-column library register with its Classical or New mark, other `longtable`s (the master table of
parameters, the two-up notation index), `\hyperref`, `\ref*`, `\pageref`, and the TikZ proof map of
Figure 1, which is redrawn as a grid of linked boxes. A new construct shows up in
`src/generated/rh-museum/conversion-report.json` under `unknownCommands` or `unknownEnvironments`.

Exhibits cite the paper by LaTeX label only:

```tsx
<Ref label="thm:A" />            // "Theorem 7.15", linked into the reader
<Precise label="thm:star" />     // the statement itself, quoted from the manuscript, with its "In words" note
<StatementCard label="thm:seesaw" /> // name, the paper's sentence about it, link to statement and proof
paperRef("eq:onesided").text     // "(1.1)"
```

An unknown label throws at build time and fails `npm run test:rh-museum`. Never type a theorem or page number.
The two displays of the cancellation are the one exception: they are typed once, in
`src/lib/rh-museum/tour.ts`, and the test compares them with the reader edition character for character and
checks that the right-hand side has five terms inside one bracket.

## The DOI and the companion URL

The manifest records the DOI printed in the manuscript and the result of the last read-only check of its
public record (`doiResolution`: `resolved`, `unverified` or `not-live`, with `doiCheckedOn`). The site says
which. The test fails if the manifest's DOI or companion URL differs from the ones printed on the title page.
Nothing in the site build contacts doi.org or Zenodo. To re-check by hand:

```
curl -s https://doi.org/api/handles/<doi>          # the handle record
curl -s https://zenodo.org/api/records/<record-id>  # title, files, checksum
```

## The Axiom Math gallery

Facts live in `src/config/rh-museum.axiom.json`: the preprint identity, the pinned commit of the Lean release,
the seven theorems of `main.lean`, the three axioms of `external.lean`, and every Lean pointer the pages use.
Page numbers are pages of the preprint PDF. To check the pointers against a copy of the release:

```
npm run check:rh-museum-axiom -- "../AXIOM section/erh-totally-real-main"
```

It confirms each declaration is on the named line, recounts files and lines, confirms that `external.lean` is
the only file declaring an axiom and that no file uses `sorry` in code, and writes
`src/generated/rh-museum/axiom-check.json`, which the pages quote. It does not compile Lean.
The copy of the preprint under `public/publications/rh-museum/` is distributed under its CC BY 4.0 licence;
set `preprint.hostLocalCopy` to `false` to link the public PDF instead.

## The OpenAI gallery

Facts live in `src/config/rh-museum.openai.json`: the paper and the pinned commit of `openai/math`, the route
(one step for every section of the paper), the anchors (statements the pages name, with the number and page each
must have), the few dependency lines taken from the paper's outline, the six OpenAI manuscripts it cites, and
every Lean pointer. Pages never type a statement number: they write `<OaRef of="r:bound" />` with the label
from the paper's source, and the number, name and page are looked up.

The index and the map are read from the paper's own LaTeX source:

```
npm run build:rh-museum-openai -- "../OPENAI section" --strict
```

The folder holds `main.tex` and `main.aux` (the source from the repository, compiled once for its labels),
`paper.pdf`, and a `lean` folder with the comparator files and the library folder of this family. The script
records the kind, number, short name, page and label of every numbered statement, which statements and
references each proof environment cites, and which statements each section refers to. It checks every anchor,
every route step and every Lean pointer, recounts the library folder, and writes
`src/generated/rh-museum/openai-graph.json` and `openai-check.json`. It copies no text of the paper, and the
paper is not hosted on the site (`paper.hostLocalCopy` is `false`): links go to the repository at the pinned
commit. It does not compile Lean and does not run the comparator.

If OpenAI revise the paper, replace the files in the folder with those of the new commit, compile `main.tex`
once to refresh `main.aux`, update the commit, hash and page count in the configuration, and rerun the script
with `--strict`: it lists every anchor and route step that moved.

The proof map component draws either paper: `<ProofMap />` is the written account, `<ProofMap source="openai" />`
is OpenAI's paper. The figure `ResultsMap` in `openai-frame.tsx` shows who has stated what, and is used at the
entrance, in Room 9 and in the gallery.

## Checking a preview

```
npm run dev                                  # http://localhost:3000/riemann-hypothesis
npm run verify:rh-museum                     # routes, links, fragments, downloads on that preview
npm run verify:rh-museum -- http://localhost:3000 --all   # every reader chapter as well
```

The check covers the exact companion path, its canonical address, the trailing-slash redirect, every room,
both tours, the coverage index, the gallery, deep links to the seven anchor statements, every internal link
and fragment on the pages fetched, and the SHA-256 of the PDF downloads. It tests the preview it is pointed
at. It is not a statement about the public site.

## Adding a room

1. Add an entry to `src/lib/rh-museum/exhibits.ts` (drives the lobby, wayfinding, pager and sitemap).
2. Create `src/app/riemann-hypothesis/<slug>/page.tsx` using `Wayfinding`, `ExhibitHeader`, `Section`, `ExhibitFooter`.
3. Put interactive parts in a client component under `src/components/rh-museum/`. Use `useCanvas`,
   `useReducedMotion` and `useNearViewport` from `canvas.ts`; put any mathematics in
   `src/lib/rh-museum/numerics.ts` and add a test for it.

Room numbers written into copy are checked against the floor plan by the test when they sit beside a link.

## Rules for the copy

- Direct and concrete. No em dashes, no "coming soon", no placeholder text (the test enforces these).
- Say what the visitor is seeing and why it matters. Label analogies as analogies and charts as numerical illustrations.
- Claims about the proof must trace to a labelled statement of the manuscript. If they cannot, say less.
- Claims about OpenAI's proof must trace to a page of their paper or a line of their repository at the pinned
  commit. Describe it in your own words. Do not copy its statements or proofs into the site.
- Claims about the Axiom Math extension must trace to a page of the preprint or a line of the release.
  The preprint's "Theorems A, B and C" are its literature inputs: call them by their authors' names.
- Consequences of the theorem: only results that follow from RH or from GRH for Dirichlet L-functions.
- In JSX, a TeX thin space is written `\\;` (two backslashes). The test catches a single one.

## Rules for the exhibits

- Canvas and SVG. No new dependency without need; three.js is installed but not used here.
- Every control works by touch and keyboard. Every picture has a text alternative (label, live summary or table).
- Under `prefers-reduced-motion` nothing moves on its own; exhibits jump to their final state.
- The site's content security policy applies: no inline event handlers, no `eval`, no external resources.
  The one exception is the film at the entrance, a YouTube player: `FRAME_SOURCES` in
  `scripts/security-policy.mjs` lists the only origin the site's pages may frame. The site hosts no video file.
- Colours are the variables on `.rhm` in `src/app/riemann-hypothesis/museum.css`. Cyan is the critical line
  and anything interactive; amber is stone, structure and exact quantities; rose is the hypothetical and the
  out-of-scope; moss is the Axiom Math gallery; iris (violet) is the OpenAI gallery.

## Files

| Path | Role |
| --- | --- |
| `src/config/rh-museum.release.json`, `src/config/rh-museum.ts` | Release manifest and typed wrapper |
| `src/config/rh-museum.axiom.json`, `src/config/rh-museum-axiom.ts` | Axiom Math gallery facts and typed wrapper |
| `scripts/convert-rh-museum.mjs` | Manuscript conversion |
| `scripts/build-rh-museum-coverage.mjs` | Source-to-museum coverage index (`docs/rh-museum/COVERAGE.md`, `/riemann-hypothesis/coverage`) |
| `scripts/check-rh-museum-axiom.mjs` | Lean pointers of the gallery against a copy of the release |
| `scripts/build-rh-museum-openai.mjs` | Index, map and checks of the OpenAI gallery, from the paper's source |
| `src/config/rh-museum.openai.json`, `src/config/rh-museum-openai.ts` | OpenAI gallery facts and typed wrapper |
| `scripts/verify-rh-museum-http.mjs` | Route, link and download checks against a running preview |
| `scripts/rh-museum-numerics.test.mjs`, `scripts/rh-museum-manuscript.test.mjs` | Tests (`npm run test:rh-museum`) |
| `src/lib/rh-museum/` | `numerics.ts`, `manuscript.ts` (server only), `exhibits.ts`, `tour.ts` |
| `src/components/rh-museum/` | Exhibits, shared frame, `axiom-frame.tsx`, `reader-search.tsx`, `tour-strip.tsx` |
| `src/app/riemann-hypothesis/` | Pages and `museum.css` |
| `src/data/rh-museum/zeros.json` | First 1,000 zeros |
| `src/generated/rh-museum/`, `content/rh-museum/reader/`, `public/rh-museum/data/` | Generated |
| `public/publications/rh-museum/` | The PDF of the written account and the copy of the Axiom Math preprint |
| `public/rh-museum/v1/` | Artwork, portrait crops, social card |
| `docs/rh-museum/COVERAGE.md`, `docs/rh-museum/REVIEW_V14.md` | Coverage index and the review record of the version 14 rebuild |
