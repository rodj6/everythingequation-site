# Review record: the museum rebuilt on version 14, with the Axiom Math gallery

11 December 2026. Local work only. Nothing was uploaded, published, deployed or pushed; no remote was created
or used; the live site, DNS and Zenodo were not touched. `paper_v14`, `paper_v3` and `AXIOM section` were read
and left unchanged.

## Open it

```
cd everythingequation-site
npm install        # only if node_modules is missing or stale
npm run dev
```

Entry path: `http://localhost:3000/riemann-hypothesis` (the companion URL printed on the title page of
version 14 is `https://everythingequation.com/riemann-hypothesis`, the same path).

Start here: the entrance, then **Why it is true** (the ten-station proof tour), **Inside the pillars**,
**The reader** (the whole paper, searchable), **The Axiom Math gallery** (tour, proof route, Lean release),
and `/riemann-hypothesis/coverage` (the source-to-museum index).

To repeat the checks:

```
npm run convert:rh-museum -- ../paper_v14 --strict --prune
npm run coverage:rh-museum -- ../paper_v14 --strict
npm run check:rh-museum-axiom -- "../AXIOM section/erh-totally-real-main"
npm run test:rh-museum
npm run verify:rh-museum -- http://localhost:3000 --all     # with the preview running
```

## What governs the mathematics

Version 14 LaTeX (`paper_v14/main.tex` and the 23 files it inputs) is the source of every statement, proof,
number and page reference. The reader, proof map, search index and every theorem reference in the exhibits
are regenerated from it. Source SHA-256 (24 files) `58982811…96f512`; PDF SHA-256 `3f5f9b05…414def`, equal to
the freeze record in `CHANGELOG_v14`.

| Anchor | Version 14 | Page |
| --- | --- | --- |
| `thm:grh` | Theorem 1.1 | 10 |
| `cor:rh` | Corollary 1.2 | 10 |
| `thm:A` | Theorem 7.15 | 81 |
| `thm:B` | Theorem 10.39 | 140 |
| `thm:C` | Theorem 1.9 | 14 |
| `thm:star` | Theorem 1.10 | 14 |
| `thm:onesided` | Theorem 3.4 | 22 |

**Page-15 correction.** The comparison in the proof of Theorem 1.10 is shown with five terms inside the bracket
on the right, `h_main − m·rem + 𝓑 log b + 4x^99 + 10 log(1+b²)𝓑`, followed by
`m·rem ≤ 4𝓑 log b + 4x^99 + 10 log(1+b²)𝓑 ≤ (log b)²𝓑`. It appears in Station 8 of the tour (formula, five
term cards, and the picture), in Inside the pillars through the quoted statement, and in the reader. The two
displays are typed once (`src/lib/rh-museum/tour.ts`) and a test compares them with the converted source and
counts the terms.

## Coverage

`docs/rh-museum/COVERAGE.md` and `/riemann-hypothesis/coverage`: 14 checks, 0 differences.

| | Source | Museum |
| --- | ---: | ---: |
| Statements | 362 | 362 |
| Proofs written out | 304 | 304 |
| Library inputs in the register (84 Classical, 93 New) | 177 | 177 |
| References | 152 | 152 |
| Displayed formulas | 690 | 690 |
| Labels resolving to a place in the reader | 564 | 564 |
| Reader chapters (front matter, Parts I to IV, Appendices A and B, notation index) | 131 | 131 |
| Numbered statements of the Axiom Math preprint named in the gallery | 32 | 32 |
| Lean theorems of `main.lean` / axioms of `external.lean` | 7 / 3 | 7 / 3 |

Conversion: 406 pages, 40,354 formulas rendered, 0 KaTeX errors, 0 numbers disagreeing with `main.aux`,
0 unresolved references, 0 unknown commands or environments.

## The Axiom Math gallery

Built from the supplied preprint (hexagon:2611.01389v1, 29 November 2026, 74 pages, CC BY 4.0) and the
supplied Lean release (`AxiomMath/erh-totally-real`, commit `c578e9b1b80b7d649bde82eb8f0ff02d176ae301`).
Credited to Axiom Math on every page and presented as an extension of the method, not as a result of the
written account.

- The supplied PDF is byte-identical to the public PDF at hexagonmath.org (SHA-256 `1131b33a…cc6797`).
- The supplied Lean folder has no differences from a fresh checkout of the pinned commit.
- 36 Lean pointers checked against the release, 0 failed. `external.lean` is the only file declaring axioms:
  `averagedColmez` (line 40), `dkswDyadicUnits` (line 60), `dasguptaKakde` (line 84). No file uses `sorry` in code.
- Scope shown: totally real fields (norm twists and the zeta function; uniform-sign narrow ray-class
  characters), CM fields (norm twists and the zeta function only), and what is outside (mixed-sign characters;
  fields that are neither totally real nor CM).
- **Not done:** the Lean release was not compiled and `#print axioms` was not run. The gallery says so.

## DOI and route checks

| Check | Result |
| --- | --- |
| `https://doi.org/10.5281/zenodo.24911418` (read-only, 11 December 2026) | Resolves to Zenodo record 24911418, published and open |
| File in the record | `main.pdf`, 7,582,301 bytes, MD5 `9ac9153e…c824c480`: identical to the local version 14 PDF |
| DOI and companion URL in the manifest against those printed in the PDF | Equal (test) |
| Exact path `/riemann-hypothesis` on the local preview | 200, serves the entrance |
| Canonical address on that page | `https://everythingequation.com/riemann-hypothesis` |
| `/riemann-hypothesis/` | Redirects to `/riemann-hypothesis` |
| Local download of the version 14 PDF | 200, SHA-256 and size match the source PDF |
| Local copy of the Axiom Math preprint | 200, SHA-256 matches the supplied PDF |

Things on the Zenodo record that differ from the PDF and were left alone (they are yours to decide):

1. The record's title is "The Riemann Hypothesis and Dirichlet GRH: An End-to-End Written Proof"; the PDF's
   title is "The Generalised Riemann Hypothesis for Dirichlet L-Functions". The museum uses the PDF's title.
2. The record's publication date is 7 December 2026; version 14 was frozen on 10 December 2026.
3. The record's version field is empty.

## Preview checks

Run on a copy of the site in a Linux workspace with Node 22 (the site declares Node 24), against the dev
server and against a production build of the museum routes with the site's content security policy installed
(`scripts/security-headers.mjs`, verified for 153 routes).

- `verify-rh-museum-http --all`: 2,753 checks, 0 failed. 148 pages, 1,119 internal links, 1,474 fragments,
  every reader chapter. Result in `docs/rh-museum/last-http-check.json`.
- Browser sweep at 1440 px and 390 px over 18 pages (entrance, all eleven rooms, both tours, the gallery's
  three pages, a reader chapter, references, coverage): no horizontal overflow, no KaTeX errors, no console
  or page errors from the museum, no raw LaTeX in running text.
- Interactions: tour strip (both tours), the four-step cancellation, proof-map search and selection, reader
  search (`?q=` too), Figure 1 as linked boxes, the room list on a phone and on a desktop, the canvases of
  Rooms 1 to 6, deep links to the seven anchors and to equation (1.1).
- `npm run test:rh-museum`: 21 of 21. `tsc --noEmit`: clean.

Fixed along the way: the room list opened off-screen on a phone; two stale room numbers and one stale
fragment link; the tour strip now re-seats a station after late layout.

## Not verified here

- The site was not run on this Windows machine or under Node 24.
- A production build of the whole site (all sections) was not run; the museum routes were built and served
  on their own.
- The 404s seen in the production preview were links to other sections of the site, which were left out of
  that build, and the Vercel analytics script, which exists only on Vercel.

## Release-only

A local pass is not a claim that production has changed.

1. Deploy, then check `https://everythingequation.com/riemann-hypothesis` serves version 14 and that the PDF
   download and the reader deep links work there (`npm run verify:rh-museum -- https://everythingequation.com --all`).
2. Decide whether to align the Zenodo record's title, date and version field with the PDF.
3. If Axiom Math revise the preprint or the release, update `src/config/rh-museum.axiom.json` and rerun
   `check:rh-museum-axiom`.

## Addendum, 11 December 2026: the film at the entrance

"On the Line: the film" is now the first section under the entrance (`#film`), with a "Watch the film"
button in the entrance. It is a YouTube embed (`https://www.youtube.com/embed/a52lHVhAFv4`), 16:9 at every
width, with the browser's lazy loading. No video file was added to the site.

The site's security policy had to change for any embed to play, in `scripts/security-policy.mjs`:

- `frame-src 'none'` became `frame-src https://www.youtube.com`. This applies to every page of the site,
  because the policy is one shared function. It lets pages frame the YouTube player and nothing else.
- `fullscreen=(self)` became `fullscreen=(self "https://www.youtube.com")`, so the player's full-screen button works.
- `frame-ancestors 'none'` and `X-Frame-Options: DENY` are unchanged: nobody can frame the site.

`scripts/security-headers.mjs` accepts build output that still carries the earlier, stricter policy, and
`scripts/security-headers.test.mjs` pins the new frame list. A museum test fails if the embed's origin is
not in the policy or if a video file appears under `public/rh-museum`.

Checked on a production build of the museum routes: the player loaded from YouTube at 1440 px and 390 px,
exactly 16:9, no overflow, no policy violations in the console; security-header tests 22 of 22; museum tests
22 of 22; `verify-rh-museum-http --all` 2,754 checks, 0 failed. This build also contained the later edit to
`src/lib/rh-museum/manuscript.ts` (compact rendering for very large reader chapters), which was kept as found.
Playback itself, full screen and the phone layout on a real phone are for you to confirm after deploying.

## Addendum, 12 December 2026: the OpenAI gallery

OpenAI's paper "The extended Riemann hypothesis for Dedekind zeta functions" (145 pages, dated 11 December 2026,
released 12 December 2026 in the public repository `openai/math`) is now Gallery 13, `/riemann-hypothesis/openai-erh`,
with three pages: the tour, the proof route with its own map, and the Lean library. It is credited to OpenAI on
every page and presented as a separate proof by a different method, not as part of the written account.

**Sources.** The PDF you supplied is byte for byte `paper.pdf` in `openai/math` at commit
`0a7d702ba75db81ba09de7600adeefcd637588c1` (SHA-256 `95af7eae…903ac1`). The repository is under the Apache
License 2.0. The index and the map were read from the paper's LaTeX source at that commit. A working copy of
the source, the comparator files and the Lean library folder of this family is in `Website/OPENAI section`.
The paper is not hosted on the site: every link goes to the repository.

**What the gallery states, and how it was checked.**

| | |
| --- | --- |
| Numbered statements indexed with name and page | 86 of 86 |
| Sections with a step on the proof route | 21 of 21 |
| Statements and pages named on the pages, against the paper | 27 anchors and 21 route steps, 0 differences |
| Lean pointers (5 statements, 5 proofs, 4 definitions) | 14 checked, 0 failed |
| Comparator settings | 5 theorems named; permitted axioms `propext`, `Quot.sound`, `Classical.choice` only |
| Library folder of this family | 631 files, 78,078 lines; no `axiom` declaration; no `sorry` in code |
| Dependency lines on the map | 100 read from proof environments, 8 added from the paper's outline and listed with pages |

**Integration.** Entrance (new section "Since November" with a map of who has stated what, floor plan, credit,
sources), wayfinding, Room 5 (history), Room 9 (links to the other maps), Room 10, the Axiom Math gallery
(its "outside the scope" card and field map now point to OpenAI's result), the standing note in every footer,
the sitemap, the coverage index (5 new checks, 19 in all, 0 differences) and the tests (23 of 23).

**Not done, and said so on the pages.**

- The Lean library was not compiled and the comparator was not run. That the library proves the theorem is
  OpenAI's statement, on its scope page `lean/docs/384.md`.
- The six OpenAI manuscripts the proof cites (on the geometry of tensors) were not read.
- The mathematics of the paper was read to explain it, not refereed. The gallery says the paper is a preprint
  and quotes the repository's own description of its manuscripts.
- The film was not changed.

**Preview checks** were run on a production build of the museum routes (156 routes, security headers
verified), at 1440 px and 390 px: see `docs/rh-museum/last-http-check.json` for the link check.

## Files

Changed or added under `everythingequation-site`: `src/app/riemann-hypothesis/`, `src/components/rh-museum/`,
`src/lib/rh-museum/`, `src/lib/machine.ts`, `src/config/rh-museum*`, `src/generated/rh-museum/`,
`content/rh-museum/reader/`, `public/rh-museum/data/`, `public/publications/rh-museum/`,
`scripts/*rh-museum*`, `docs/rh-museum/`, `package.json` (four scripts added), `README.md` (museum paragraph).
Reader chapters that version 14 no longer produces were moved to `Website/_museum_transfer/_to_delete/`.
