# Arithmetic Observatory verification

## Release scope

The evidence covers the local Next.js production build on Windows, the independent reference calculations and the existing research release checks. The [visual tour](tour.html) links the ten live instruments on port 3218. The [maintenance guide](ARITHMETIC_OBSERVATORY_MAINTENANCE.md) gives the commands and the [coverage ledger](ARITHMETIC_OBSERVATORY_COVERAGE.json) connects each instrument, exhibit state, source file, publication and verification result. The original publication texts, source PDFs and research packages were left intact.

Both production builds passed. The final development and production Observatory browser suites passed. The wider browser rerun passed all 158 views, including the previously affected Paper I page at 390 and 1,280 pixels. The [reconciliation](../reconciled.json) ties the research export and reading-edition checks to the same revision.

The reference runtime used Node 24.22.1, Next.js 16.4.5, the repository's webpack build and Playwright driving Chrome 159.0.8154.110. The browser checks use loopback, with Vercel's hosted Insights endpoint excluded locally. They do not exercise an actual Vercel account, CDN or hosted analytics.

## Source and numerical evidence

- Verified the supplied archive checksums and inventoried all 73 files, including sources, books, generated outputs and original tests. Rebuilt the offline application on a working copy. The supplied signs, marks, return, research findings, probe and exhibit checks passed. The [concordance](sources.md) explains how page numbers differ between the supplementary notes and the current edition of Paper VI.
- Verified the public copies of the illustrations, previews, books and film against the local assets. The [coverage tool](coverage.py) also checks the 21 saved states against the public manifest and the browser results. The Field Guide and film match both supplied copies byte for byte. The two remaining pairs of PDFs agree in their extracted words, bookmark counts and pagination. The published downloads use the outer PDFs.
- Ran [independent reference calculations and drawing assertions](verify-mathematics.mjs) and checked the [recorded digests and results](math-checks.json). Examples include 19,998 factorizations, all 16 matrix edits and parameter combinations, 289 pairs of Gaussian thresholds, the joint rotation calculation through 9,999, 22,698 triangle cases and all six literal tensor flattenings. Independent comparisons use direct enumeration, integer minors, elementary identities, numerical integration and explicit matrices. The tensor check also compares both sets of eight triples and 48 drawn cut entries with their point labels.
- The [mathematical report](ARITHMETIC_OBSERVATORY_MATHEMATICS.md) sets out the exact domains, source sections, floating tolerances, counterexamples and visual conventions. The selected finite models do not certify the proofs in the papers, an identification of the proposed absolute shtuka, or a uniform reconstruction theorem. They give no exhaustive guarantee over every possible input pair or camera position.

## Programme and provenance

| Procedure | Result |
|---|---|
| Annotation review, citation review, metadata catalogue, heading and metadata fixtures | Passed. 122 reviewed source references with no pending decisions. |
| Research update, discovery generation, verification, graph quality, Discovery audit, arithmetic discovery and exchange validation | Passed. 75,294 exchange rows including subsets and cross-listings. |
| Locked research revision | `441da483cb012609286578ae4952d82dd470b63b845ed28634171b3b1f71dd2e`. 205 works, 41,792 records, 19,574 connections, 56 proposals, 1,200 files. |
| [Connection check](connections.mjs) | Ten instruments, ten Atlas links, six papers, 14 distinct chapters, 21 passages and 37 HTML pages. Twenty citations resolve to 19 distinct record IDs. The unnumbered display in VI §21.2 has a page and fragment only. |
| [Discovery in the browser](discovery-browser.json) | All ten instrument names returned. V Proposition 19.3 exposes Image and Signs. Ten Atlas links, eight navigation widths and the live residue dial handoff passed. |
| [Programme metadata](../arithmetic-metadata.json) | Six publications and 389 chapters. All 279 streamed citations checked, none pending. |
| [Reader transport](../iv-vi/transport.json) and monograph trace | 324 IV–VI units and 8,863 fragment links. 279 compressed chapter fragments in the Paper V trace and zero search shards. The unknown chapter test returned HTTP 404. |

The website graph now exposes an interactive collection and ten instruments, 16 links into chapter nodes and their individual passage references. The guide and links are also in the machine-readable instrument manifest. The source-linked entries are editorial relationships. The research graph, evidence status and existing proposals keep their former meanings. See [connection decisions](connections.md) for the treatment of the dial and all eight earlier experiments.

## Builds and site regression

The automated test run passed 93 of 93 tests with no skips. The separate security and RH Museum runs passed 24 and 23 checks respectively, which overlap with that suite. The existing metadata fixture runner reported a Node module-format warning. Webpack warned about cache dependency tracking in the MDX loader. Neither warning prevented compilation. No dependencies or security policies were changed for the exhibit.

The production procedure completed twice. The second build includes the landscape scroll margins, text inspector side labels and cut coordinates. The final standalone TypeScript check and security-policy verification passed. Each build generated 1,945 pages, installed the existing static content policies and traced the monograph. The release included the following checks.

| Gate | Evidence |
|---|---|
| Static security headers and response samples | 1,901 HTML routes under 133 content security policies. Verified the production artefacts and sampled the actual collection and all ten instrument response headers. |
| Research HTTP and link scans | [200 HTTP requests](../http.json), [284 pages, 30,426 links and 59,075 anchors](../production-links.json). |
| [Website browser run](../browser.json), [layout](../layout.json) | 158 views, 21 layout checks, search for all 16 reading editions. |
| [All chapters without JavaScript](../chapter-browser.json) | 521 chapters at 1,366 and 375 pixels. 189,405 MathML expressions and 42,486 vectors. Paper V always used the loopback server, even in the static suite. No collisions, escapes or clipping were recorded. |
| [Reader parity](reader-parity.json) | Compared all 521 served bodies excluding executable scripts, retaining structured data and checking linked stylesheet digests in order, across the two production builds. No differences in the 521 bodies or six referenced stylesheets. |
| [Arithmetic programme](../arithmetic-browser.json), [passages](../arithmetic-passages.json), [eight labs](../iv-vi/labs-browser.json) | Five programme views, 46 linked passages at two widths and six widths of hands-on experiments. The interactive dial and all eight earlier experiments remain. |
| [IV–VI visual review](../iv-vi/views/production.json) | 102 browser checks, covering wide and narrow views of seventeen pages, figures, formulas, tables, proof sections, navigation and the end of the monograph. All 20 linked figure vectors decoded. Separate source-window and vector tests passed. |
| [IV–VI coverage](../iv-vi/ARITHMETIC_MATHEMATICAL_COVERAGE.json) | 15 + 279 + 30 reader units, 182,322 mathematical expressions and 3,117 printed labels. Formula replay used the existing manuscript definitions and included the script-letter checks. The archived comparison to the original PDFs was retained. |
| [Six-paper release](../arithmetic-release.json) | 3,972 pages, 389 chapters, 1,210 numbered statements, 3,274 printed equation labels, 15,599 research records. |

This is a regression check against the pinned sources and previous comparison records. The source publications were not reconverted. Neither changing the conventions for counting statements nor reconstructing a new reading edition was necessary. The earlier source-page, proof, vector, notation and formula corrections remain part of the tested reader.

## Hands-on browser evidence

- The [control exercise](production-instruments.json) ran through all ten instruments. It covered 55 mode buttons, four numeric range controls, 108 prime selections, 858 logged transitions, starting and alternate examples, input limits, playback speed, stepping, reset, keyboard navigation and dialog focus return. The inspector on Tensors also checked both sides for the triple and each sorted cut.
- [All 21 saved examples](production-plates.json) opened from their own addresses with the expected settings and nonblank canvas output. [Journey](production-journey.json) followed live values and source links, a prime switch, depth and camera round trips, invalid queries, zero and extreme cases, repeated interaction, pointer selection, full screen and a 2,400 × 1,800 PNG export. Movie playback reported 1,600 × 900 and 75 seconds. The gallery decoded. Tests cover stationary output with reduced motion, explicit stepping and the JavaScript-free presentation of all ten pages.
- The [110 layout combinations](production-layout.json) span 320 to 1,920 CSS pixels, including two short landscape sizes. The landscape gesture test used browser touch events at 667 × 375. [Accessibility tests](production-access.json) inspect exposed names, the canvas description, visible keyboard focus, sampled solid text colours, doubled pixel density at 720 × 512 and a further twofold visual viewport scale. Chrome reported 280 named controls across ten production openings. The minimum text contrast among 287 samples was 7.71 to 1. These are automated checks on opening states. They do not certify all contrast combinations or replace testing with a screen reader.
- The [visual report](ARITHMETIC_OBSERVATORY_VISUAL_REVIEW.md) includes before and after pictures and four successive animation states. The separate [tour](tour.html) also passed [local checks](tour-check.json) at 1,440, 768, 390 and 320 pixels.

## Performance and resources

The intentionally preserved downloads and previews occupy about 43.46 MiB on disk. The local WebP illustrations and posters account for about 1 MiB. The original film is about 9.2 MiB. The [runtime probe](runtime.json) checks network requests in the browser. The entry route omitted the drawing code, no tested page fetched the movie before playback and the sampled instrument visits did not preload research data. The ten drawings share a lazy code chunk. One canvas and one set of event handlers are mounted at a time.

The activity test checked stationary output before interaction, exactly 24 redraws on 24 requests, playback, cessation off screen, resumption on return, a page freeze and recovery, then a stationary paused view. The [interaction test](production-journey.json) took four post-collection samples during 480 changes. These short controlled runs can reveal increasing listener or element counts. They cannot rule out all long-session leaks or predict frame rates on a different processor.

The final drawing code measured 77,245 bytes, or 34,426 bytes gzipped. In the last run, 24 requested redraws took 396 ms on Residues, 409 and 455 ms on two visits to Divisors and 1,540 ms on Flags. These are elapsed times including the browser's animation frame scheduling. They depend on the local graphics backend and competing work. The Gaussian mesh is the costliest of the sampled interactions and the best candidate for physical-device profiling. The four post-collection samples each had one document, 924 nodes and 474 listeners. Measured heap usage ranged from 7.44 to 7.49 MB. The development build includes additional tooling and has different absolute counts.

## What failed during review

The [run ledger](release.json) keeps the initial release failures and the corresponding follow-up results. The scripts still fail on incorrect results.

* Earlier development rounds identified clipped mobile equations, stale depth links, the Image camera period and control visibility in a browser with scripting disabled. Corrections went into the page, maths layout or engine. The static fallback uses the native hidden state until the live surface is ready. The complete interaction check passed on the development server after correction.
* During a cold development compile, automation toggled the native gallery before React finished hydrating and a development warning identified the newly added `open` attribute. The landing-page test now waits for the document load event before interacting. Console and hydration errors remain test failures. Very early user actions on a cold development server can still precede hydration.
* Discovery originally matched two same-destination links. The test now selects the link under the record's reading context. It handles the host-only analytics endpoint the same way as the other loopback suites. Programme, record and Atlas assertions remain in place.
* The first website-wide browser run reported one `ERR_NO_BUFFER_SPACE` on the Paper I reading landing page while several resource-intensive checks were running. This was an observed browser resource error. Its precise cause is unconfirmed. The same 158-view suite was rerun with fewer concurrent jobs, keeping the original test and thresholds.

## Publication assessment

The local release is suitable for the owner's publication review. This task involved no commit, push or deployment. The original audit and supplied editions remain available. The [change inventory](ARITHMETIC_OBSERVATORY_FILE_CHANGES.json) compares actual file contents to the pre-task snapshot, including material that was already untracked or modified.

The most useful additional work is a short physical-device pass on iOS Safari and Android, plus VoiceOver or another screen reader. Dense labels sometimes require enlargement, panning or the searchable point list. The projected geometry, shortened representative lists and schematic impossible case have explicit limits. The edition-specific historical captions remain in the downloadable material. A hosted smoke test should check caching and video range requests once the owner publishes.

