# The Arithmetic Behind the Shadows

Local review of the 15 December 2026 update to EverythingEquation. The [feature](http://127.0.0.1:3218/arithmetic) is the starting point. This report supplements the [earlier release](RELEASE.md). The shared research reports now describe the larger collection. No changes have been staged, committed, pushed or deployed.

## A route through the feature

Open the [desktop](arithmetic-desktop.png), [phone](arithmetic-phone.png) or [entropy comparison](arithmetic-entropy.png) captures for a quick visual check. The local site runs the interactive demonstrations.

1. Change the integer on the brass dial. Follow its path through the possible remainders modulo 2, 4, 8 and 16. Compare 13 and 29. They coincide through all four rings. One more binary digit separates them.
2. Follow [the two branches](http://127.0.0.1:3218/arithmetic#programme) from the two rings in I and the Gaussian construction in II. Open the technical notes for the distinction between unconditional curvature and trace results and the role of arithmetic separation.
3. At [Theorem 2.2](http://127.0.0.1:3218/arithmetic#one-prime), keep the modulus at 16 and change the representative. The congruence survives a change in rank. The theorem concerns uniform retention over all the required formats, dimensions and depths at a prescribed prime.
4. In [Theorem 6.1](http://127.0.0.1:3218/arithmetic#entropy), the sign matrix has determinant of absolute value 2. The products of the row sums and row lengths are 4 and 2. Try unequal entries, then rescale a column. The panels distinguish the fixed weights from the rescaled determinant comparison. The coefficient of entropy falls to one half and the entry coefficient stays at one. Existence of a stronger system leaves open how far the improvement holds for arbitrary prior systems and supplies no automatic improvement in the final abc or Vojta constants.
5. [Theorem 7.1](http://127.0.0.1:3218/arithmetic#common) traces two uses of a rational geometric functional. The [lattice section](http://127.0.0.1:3218/arithmetic#lattices) follows flags, endpoints, slopes and valuation depth back to Paper I. No uniqueness of the source is claimed.
6. Under [What the shadows retain](http://127.0.0.1:3218/arithmetic#shadows), rotate one Gaussian test while the two marginals remain fixed. Compare the two readings modulo 49 with and without translation. These examples give explicit mathematical recovery tests. They draw no physical or cosmological conclusion.
7. Explore the [open questions and linked results](http://127.0.0.1:3218/arithmetic#open) and the [publication library](http://127.0.0.1:3218/arithmetic#publications). Each citation includes the deposited abstract, edition, version DOI, Zenodo record, PDF, BibTeX and machine-readable research index.

## Three complete reading editions

| Edition | Pages | Chapters | Numbered statements | Numbered equations | Graph records |
| --- | ---: | ---: | ---: | ---: | ---: |
| [I · Rational sequence fields](http://127.0.0.1:3218/research/sequence-fields) | 102 | 26 | 99 | 34 | 541 |
| [II · Measured subspaces](http://127.0.0.1:3218/research/measured-subspaces) | 163 | 22 | 190 | 34 | 1,135 |
| [III · Fixed-prime comparison](http://127.0.0.1:3218/research/fixed-prime) | 58 | 17 | 53 | 89 | 437 |
| Total | 323 | 65 | 342 | 157 | 2,113 |

Jeremy Rodgers directed the programme and authored these preprints. Paper II reconstructs the released Lean 4 system of Levent Alpöge, Anonymous and Claude. The feature identifies their original work, Rodgers’s exposition and intermediate arguments, OpenAI’s mathematical inputs and the role of AI in the research. Paper III takes centre stage. The reconstruction covers a specified system and leaves its identification with the full announced absolute shtuka open.

The [publication evidence](arithmetic-publications.md) records the comparison with Zenodo and DataCite. Each supplied PDF matches the individual deposit. These three deposits contained only PDFs. The new introductions, diagrams and explanations accompany the complete texts. The readers preserve typeset mathematics using the printed vector shapes. Some positional text can misorder fractions, scripts or columns. Use the printed expression for citation or symbolic work. The [reader notes](arithmetic-editions.md) describe the 34 displays that also have reviewed LaTeX and how to repeat the conversion. No claim of complete formal verification or independent peer review follows from these checks.

## Discoverability

The homepage, navigation, papers, research map, framework, source and readout and discovery pages lead into the programme. Canonical URLs, social previews, sitemap, citation tags, structured scholarly metadata, Atlas, AI guides and the research graph are integrated. The [graph](http://127.0.0.1:3218/graph.json), [manifest](http://127.0.0.1:3218/research-data/manifest.json) and [Paper III index](http://127.0.0.1:3218/research-data/work/fixed-prime.json) work without browser scripting. For the full release there are 202 current and archival sources, 28,287 records and 17,508 connections. The 54 discovery candidates remain explicitly proposed.

The [arithmetic findings](arithmetic-findings.md) cover 31 detailed annotations, 23 source references, seven questions with possible missing conditions and six source and readout analyses. All 15 new candidates require review. The Gaussian sign comparison with Paths and Records illustrates why agreement for a pair cannot settle the case of a whole schedule. All 342 statement labels and 291 printed proof openings were checked against manuscript locations. The 292 numbered results include one imported result linked to its source in II. See the [heading comparison](arithmetic-headings.json) and [discovery checks](arithmetic-discovery.json).

## Where to inspect the work

The [file inventory](arithmetic-files.json) lists the source paths, publications and supporting evidence for this update. It separates the arithmetic work from earlier local changes already present in the same checkout.

- The [feature](../src/app/arithmetic/page.tsx), [styles](../src/app/arithmetic/arithmetic.css), [dial](../src/app/arithmetic/dial.tsx), [experiments](../src/app/arithmetic/experiments.tsx) and [calculations](../src/app/arithmetic/calculations.ts) are together. The [homepage introduction](../src/components/arithmetic-feature.tsx) and [scholarly metadata](../src/lib/arithmetic-publications.ts) share the publication records.
- The [catalogue](../content/research-editions/catalog.json) identifies the editions. The chapter sources are in [I](../content/research-editions/sequence-fields), [II](../content/research-editions/measured-subspaces) and [III](../content/research-editions/fixed-prime). The three PDFs and vector files are in [publications](../public/publications/research-editions).
- The [annotations](../content/research-editions/annotations.json) and [relationships](../content/research-editions/relationships.json) are inputs. The research export under public/research-data is regenerated at build time. Leave the lock, source ledgers and audit reports outside the public directory.
- For the next revision start with [START_HERE_AI](../START_HERE_AI.md), the [integration manual](../RESEARCH_INTEGRATION_MANUAL.md) and the [verification checklist](../RESEARCH_VERIFICATION_CHECKLIST.md). The checklist includes the additional arithmetic checks.

## Checks and interpretation

The 199 earlier source fingerprints still match the [previous lock](revisions/e6666ea5202b123537f83825f0cca5e2b1a05f9b94b7f689793c308400d24bef.json). The overall record count rose by 2,135. Of these additions, 2,113 belong to the new editions and 22 are new method mentions in previous publications. Reviewing the latter uncovered an over-specific field trace label in a quantum proof using a matrix trace. The extractor now uses the neutral label “Normalised trace” and a new fixture checks this distinction. Method mentions are suggestions. Neither a common term nor a proposed connection establishes an implication.

The correction refreshed eight data files and the manifest after static generation. Checksums for both research inputs embedded by the static discovery page, catalog.json and discoveries.json, remained identical. The [current lock](research-lock.json) corresponds to revision `18b3fdf6a0353587d8d2552e8efe13401f41b59d06dc1a7357346205266511f1`. The [graph audit](graph-check.json) checks 1,055 exported files. The [publication check](arithmetic-metadata.json) found 71 pages with citation metadata across the three editions, 323 notation files and 27,118 references to vector symbols. The [static link check](production-links.json) examined 233 pages, 57,922 anchors and 16,797 links.

An isolated regeneration reproduced all 468 files checked for the three editions. The [calculation tests](../scripts/research/arithmetic.test.mjs) cover the 32 starting integers, 24 prime examples, four matrices at five scalings, 181 angular positions and 25 choices of translation. These finite checks exercise the illustrations. The mathematical statements and their full hypotheses are in the linked papers.

The [browser report](arithmetic-browser.json) covers 320, 390, 1,024, 1,440 and 1,536 CSS pixels in local Chrome. Two views disabled scripting. The others exercised controls, reduced motion or normal motion, keyboard focus, all three citation copy buttons and their text. The copy test intercepted clipboard writes and the browser excluded hosted analytics. Six direct discovery links were followed to the actual source and adjacent records. The [passage report](arithmetic-passages.json) covers all 17 distinct links to numbered statements with scripting disabled, at 390 and 1,280 pixels. Screen sizes were emulated. No physical handset or remote production environment was used.

The Node 24 production build generated 1,882 pages. Type checking and the separate integrity check of 1,839 local HTML security policies passed. The project currently allows 1,900 header rules and this build uses 1,842. Check that budget before the next large series. The existing remote adapter, CI and hosting environment were outside this local release.

The release procedure in the [checklist](../RESEARCH_VERIFICATION_CHECKLIST.md) ran the 30 research tests, 23 RH Museum tests, 22 security header tests and external metadata checks. Schema validation covered 58,341 rows, including repeated subsets. The [HTTP report](http.json) covers 170 local requests including download digests, machine resources and unavailable private paths. The wider [browser checks](browser.json) covered 90 views. One Atlas wait timed out for the older Envariance paper while several tests were running. The diagnostic contained the expected answer. The separate rerun passed [all 13 DOI searches and 21 layouts](layout.json) without changing the query, the site or its timing threshold. The quantum, consciousness and RH Museum live regression tests passed. The latter covered 151 pages and 2,839 checks.

The [final programme report](arithmetic-release.json) ties all three PDF hashes and all 65 chapter digests to the tested files and the production graph. The [combined release checks](reconciled.json) matched all 197 chapters in 13 reading editions at both 375 and 1,366 pixels without JavaScript. They reconciled all 503 printed equation labels in the five PDF-based editions with the exported records. Earlier archival differences elsewhere on the site remain documented in the previous report. The three new PDFs matched their deposits.

## Local preview

If the preview server has stopped, open the site root with Node 24 and its installed dependencies and run `npm start -- -H 127.0.0.1 -p 3218`. Use the [local feature](http://127.0.0.1:3218/arithmetic). A changed checkout needs a new `npm run build` first. The reviewed build used `SKIP_ZENODO=1` with the local publication records. Stop the foreground server with Ctrl+C.
