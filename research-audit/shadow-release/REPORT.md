# EverythingEquation | Site and research audit

26 December 2026 · local production build `bQOhfrrPb8EuFd1fI6Uqk`

## Findings at a glance

I found and repaired lost reading paths, damaged mathematical notation, incomplete graph links and several layout and keyboard failures. Both earlier site inventories retain their page addresses, generated responses and redirects in the redesigned site. The full local crawl reached every one of the 3,093 pages. All five research editions now have native reading routes, original PDFs, mathematical indexes and complete text for retrieval.

The independent comparison covers 2,875 physical PDF sheets, including all 2,688 in the monograph. Direct mathematical readings are identified separately in the ledgers. Two printed arguments still need the author's attention. Proposition 25.7 in Reflective Mathematics invokes a criterion whose stated hypothesis fails. A numerical entry next to equation (8.167) in the older Observable Completion manuscript differs from the value of its formula. I preserved both sources. Section 12 gives the calculations and locations.

## How to use this report

The five complete editions are in the working site. Start at `/framework` for Shadow Theory or `/research/sounding-the-source` for the new paper. The [source register](SOURCE.md) connects the papers to the chapters, the [book ledger](BOOK.md) covers all 2,688 monograph sheets and the [discovery review](DISCOVERY.md) explains which transfers remain open. See the [reproduction guide](README.md) for local checks. The [working ledger](LEDGER.md) records intermediate builds, failures, repairs and repeat runs. Earlier counts there describe the stage at which they were measured.

Everything below concerns local files and the loopback production server. The owner retains control of deployment. No commit, push, transfer or deployment was made. The supplied research is the authority for the editions. A faithful transcription can preserve a questionable calculation. The last section separates these issues from defects in the site.

The [167 selected verification receipts](checks.json) group the results by research revision and production build. Section 11 identifies which checks were repeated after the final navigation repair. This audit lives under `research-audit/shadow-release`, outside the public directory.

### Reading routes

| Reader | Where to start | What to check |
|---|---|---|
| New to Shadow Theory | `/framework#fifth-observation` | Make a prediction. Change the probe. See what an observer can infer from identical passive records. |
| Looking for the technical paper | `/research/sounding-the-source` | Read the abstract, follow the contents, inspect the examples and open the source or complete Markdown. |
| Following a proof | `/research/sounding-the-source/section-9#proof-3` | Check the assumptions of Theorem 9.3 against its statement and argument. |
| Comparing research areas | `/discovery` | Search for a named result, inspect the cited passage and check which direction of a proposed transfer still lacks a proof. |
| Retrieving the full corpus | `/research-data/manifest.json` | Check the revision and file digests. Read the work index, record and text parts. Use the reading index for passage-level navigation. |

## 1. Establishing the baseline

I compared three different states. The repository snapshot predates several rounds of editing. The working tree at handover already contained the redesign and prior integrations. Neither gives an exact record of every intermediate change. I used the earlier build to look for losses across the redesign, and the saved handover tree to check preservation during this work.

| Inventory | Repository build | Handover build | Current build |
|---|---:|---:|---:|
| Static HTML routes | 1,459 | 1,955 | 1,976 |
| Generated response bodies | 45 | 46 | 46 |
| Redirect rules | 6 | 6 | 13 |
| TeX annotations in static page bodies | 43,586 | 126,311 | 130,258 |
| Headings | 12,007 | 16,129 | 16,880 |
| Control instances | 23,805 | 38,903 | 40,734 |
| Images missing an alt attribute | 0 | 0 | 0 |

The reference commit is `080e3a2d537f7fbb9622872ad2b26557639dbbe5`. I built it separately using the local dependencies. The handover snapshot covered 43,374 entries, including private audit material and ignored site output. It excluded credentials, local environments, Git internals, dependencies and regenerable caches. I retained the original status, staged and unstaged inventories and file hashes outside the site. There were 187 initial status entries and nothing staged. The files in New Papers were read in place.

The [file comparison](file-history.json) covers 34,163 tracked paths. Of the original 1,371 content paths, 1,369 matched the handover tree. The two changes were the paper and Atlas catalogues. The tracked public collection contains 31,798 paths, with one line-ending change at handover. The [archive inventory](archives.json) covers 35 older packages. Three were incomplete. The [Museum comparison](museum-moves.json) follows 123 chapters across earlier packages. An exact reconstruction of every intermediate authoring state is unavailable.

[Repository to redesign](git-to-before.json) · [Repository to current](git-to-final.json) · [Handover to current](before-to-final.json) · [Review of each flagged route](regression-decisions.json)

The final comparison found no missing file among the saved handover paths outside the generated Next build. It recorded 3,286 changed paths, including generated article bodies, public exports and verification records. The 113 earlier files under `evidence` remained byte-identical. I separately parsed 31,658 public SVGs and checked 4,377,219 identifiers and 8,844,074 local references. None had duplicate IDs, unresolved local references or an XML parsing failure. This checks the structure of those files. Section 10 describes the separate visual checks of the five publications.

## 2. Recovered access and presentation

All earlier static page URLs, response routes and redirect rules survived. I also checked pages whose HTML is generated when requested. The [chapter comparison](reader-baseline.json) independently opens the files behind all 1,407 pre-existing research units, including the 1,117 streamed units. It verifies the original chapter sequence. The [change register](reader-review.json) covers 576 affected units. It finds 94 units with changed flattened text, 248 additional IDs, no lost chapter ID and no lost source image. The new paper adds 19 units.

- **Legacy routes.** Six former Museum addresses shifted after insertion of a conventions chapter. They now redirect to the correct chapters. The prior standalone revisions share 712 of 713 identifiers with the later text. The historical Laplace anchor has an explanatory destination that preserves the distinction between editions. The old monograph has an incoming link from the origins material again.
- **Heading and fragment repairs.** The first crawl found 20 pages with extra first-level headings, 69 unresolved links in five notes and duplicate SVG identifiers. I restored heading hierarchy, repaired note destinations and scoped the repeated gradients in the Reflective instrument. The parser also misread some large embedded expressions. I checked the original response bodies before judging those flags.
- **Print and navigation.** Table captions lead to the right table even when two share a sheet. The earlier display destination in section 10 of the heat paper still resolves. I reunited 19 split appendix links and one bibliography title, restored six cross-links and removed four unintended clickable regions on neighbouring formulas. Existing named anchors were retained.
- **Historical mathematics.** I checked 2,013 earlier display records. Five pairs form single equations, leaving 2,008 current vector records. The [position audit](position-integrity.json) covers 2,019 comparisons with the printed ink, including neighbouring inline material. The [HTML check](position-html.json) verifies 329 display transcripts, 48 inline readings and 379 typeset expressions. It compares exact built markup and then the TeX visible to an HTML parser. Readers can inspect the printed form for 37 assembled displays and move in either direction across the split Faraday equation.
- **Control conservation.** Of the 319 displaced positional controls, 266 have checked display controls, 48 are keyboard-focusable inline readings and five belong to equations rejoined across a break. The route register checks the counts, remaining IDs and corresponding locations per chapter. The Atlas retains the trace, tier and recent-publications controls. New photos and optics replace earlier stills, which remain available. Home features rotate through the catalogue. Earlier featured titles remain reachable.

- **Keyboard navigation.** A pointer left over one desktop menu could hide the menu a reader had selected with the keyboard. The active group now stays visible as focus moves to its links. Deliberate mouse movement returns control to the pointer. The [navigation test](keyboard.mjs) follows all 17 links with scripting enabled and disabled.
- **Two controls sharing one position.** At a width of 1,280 pixels the contents and statement index occupied the same strip beside the book. The statement index intercepted clicks on the contents. The 658 book units with an index use this layout. I kept the contents beside the chapter and moved the index into the text column. A reader can open both lists. The ordinary articles had a different structure and already kept their index in the text column.
- **Menu covering Status and author.** Both books served without a client script used an overlapping menu at desktop widths starting at 1,024 pixels and ending just below 1,408. The shared desktop padding had displaced the space reserved for Menu. The generated stylesheet now reserves that space on both books. Compare section 6.7 [before](reader-images/book-desktop-before.png), [after](reader-images/book-desktop-default.png), [with keyboard focus](reader-images/book-desktop-after.png) and [on a phone](reader-images/book-mobile-after.png). The [regression test](navigation-geometry.mjs) exercises both books.
- **Numbered mathematics.** Equation numbers could cover the end of a display when the KaTeX rules loaded after the reader's styles. The number stays in its own space. Expressions wider than their column can scroll within the reader. The [layout test](tag-layout.mjs) opens disclosures and measures the right edge of each line against its number at two widths.

## 3. Independent paper comparison

| Paper | PDF sheets | Native units | Expressions | Printed proof openings | Tables | Figures or cover | References |
|---|---:|---:|---:|---:|---:|---:|---:|
| The Arithmetic–Spectral Bridge | 58 | 18 | 2,350 | 45 | 5 | 1 | 42 |
| Recovering Finite Abelian Groups from a Single Heat-Ratio Law | 42 | 17 | 1,602 | 36 | 8 | 0 | 32 |
| Reflective Mathematics, Edition 1.0 | 2,688 | 838 | 95,746 | 1,134 | 311 | 62 | 292 |
| Sounding the Source | 64 | 19 | 2,959 | 53 | 9 | 5 | 83 |
| Two Geometries of Arithmetic Sign Classes | 23 | 13 | 999 | 21 | 7 | 4 | 6 |
| Total | 2,875 | 905 | 103,656 | 1,289 | 340 | 72 | 455 |

I compared the original PDF bytes with the downloadable copies, read each page using Poppler in raw and layout order and independently extracted positioned text, drawing and destination data with MuPDF. The four related editions also went through isolated glyph reconstruction with the checked corrections. The fifth has a different compiler and its own independent glyph test. Rerunning a compiler establishes reproducibility. The additional order tests, source readings, control comparisons and mathematical checks address different ways a reproducible edition can still be wrong.

Every physical page has a route and fingerprints. I checked the units, displayed expressions, tables, chapter and equation destinations, proof boundaries, references and text order against native HTML. The HTML, downloadable Markdown, complete chapter text and public JSON agreed in the mathematical sequence tests. The prose tests normalize typography and compare tokens. They do not check visual identity. Equation counts include inline mathematics. Several printed fragments can form one expression. The [placement review](placement-review.json) accounts for 120 initially unmatched fragments. The formal passage checks cover the recorded definitions, statements and proofs individually.

**The Arithmetic–Spectral Bridge.** I repaired formula and link boundaries, the treatment of the contents, captions, a paired statement and routes from the opening results to later arguments. All 45 proof-bearing results have destinations. The graph has 47 proof or argument records because some statements need more than one path. See [source replay](arithmetic-spectral-bridge.replay.json), [formal blocks](arithmetic-spectral-bridge.blocks.json) and [proof links](arithmetic-spectral-bridge.proofs.json).

**Recovering Finite Abelian Groups.** I repaired a compact matrix and checked the inverse and calibration sections, including the order of the eight tables and the scope of the strict-schedule result. A link to Table 1 in section 10 used to land on a formula. It now lands on `#table-1`. The older `#display` destination still opens the formula. This accounts for the one retired incoming link in the handover comparison. All 36 proof-bearing results have destinations. The open question concerns distinct primary presentations after recovery of the energy multiset. See [source replay](heat-ratio-law.replay.json), [formal blocks](heat-ratio-law.blocks.json) and [proof links](heat-ratio-law.proofs.json).

**Two Geometries.** The complete edition already existed. I retained the existing route and checked it against the supplied PDF. The dedicated comparison covers 40,255 glyphs, 109 links, the 23 printed result environments, 21 proof openings, seven tables, four diagrams and the exact-count appendix. The graph separates 22 theorem, lemma and proposition statements from the other material, and exposes two additional argument routes. I added the full Markdown and reading connections to the shared publication and evidence system. See [edition procedure](../two-geometries/EDITION.md), [formal blocks](two-geometries.blocks.json) and [proof routes](two-geometries.proofs.json).

The monograph and Sounding the Source have their own sections below. The [small-print review](small-print.json) checked 1,969 candidate text runs. All 31 candidate short rules were read on the printed pages. They belong to diagrams, tables, radicals, bars or boxed conditions. No separate PDF note annotations or named footnote targets were found. This test supplements the ordered body comparison.

The [clean replay](clean-comparison.json) started from an empty cache and the five PDFs. All 2,875 page traces reproduced after decompression. The four reconstruction files matched the saved editions, the Sign Classes compiler and glyph comparison passed, and 49 derived ledgers matched the preserved copies byte for byte. A consistent error in the source or the transcription rules could survive both runs. The direct page comparisons, visual checks and independent mathematical examples are important for that reason.

The [independent digit check](numeric-review.json) compared 183,203 decimal digits from the printed text with native prose and MathML. The initial counts differed on 89 sheets. The review located 1,212 digits in artwork, including the book cover. It traced the remaining differences to the printed contents and title information, part headings, joined passages and a repeated reference to Map (7.1). The three shorter editions with a separate contents menu had all 45 printed entries checked by label, title and printed page against that menu. I found no unexplained digit-count difference. The placement tests check risks that counts alone would miss, such as a power and subscript in the wrong order.

I also traced [1,673 apparent operator differences](operator-review.json) to the original printed glyphs. For example, the font places a bar and an arrow beside each other to print ↦. Copying text alone can lose that bar. The source check distinguished 638 short or long map arrows from ordinary arrows. It located the slash in 753 not-equal signs and 84 non-membership signs, and checked both arrowheads in 50 equivalences. All the selected operator differences had a witness in the printed file. This check covers those specific disagreements in the text traces.

I compared subscript and superscript placement with a [separate test of the printed heights](script-heights.json). The native MathML contained 44,692 subscript slots and 27,190 superscript slots in the three script elements examined. Of 48,992 simple base and index pairs, 37,085 could be compared within a formula rectangle and another 10,167 by frequency and direction on the same sheet. No direction disagreed in these comparisons. This leaves 1,740 simple pairs outside the height test as well as the compound cases. The source comparison still covers their expressions. This particular measurement cannot establish the order of two identical pairs on a page.

I kept a [locator for all 1,740 remaining pairs](script-remainders.json). Of these, 708 had a correctly oriented candidate in the formula region and another 868 on the same sheet. A different character code for capital delta accounted for another 155. I read the last nine directly on monograph sheets 148, 440, 525 and 1,237 and Sign Classes sheet 19. They include a raised square root, horizontally offset tensor indices and the two subscripts in a small matrix. The [follow-up evidence](script-details.json) distinguishes plausible candidates from unique matches. I found no confirmed index reversal.

## 4. Reflective Mathematics

The [persistent register](book-ledger.json) accounts for physical sheets 1 through 2,688, including preliminary material, division sheets, bibliography and indexes. The body folio is 34 lower than the PDF number. It joins 838 units in 58 divisions, 1,579 numbered statements, 97,399 printed math fragments, 95,746 native expressions, 4,773 displays, 365 labels and 9,255 source links. The [chapter register](BOOK.md) distinguishes automatic coverage from the 77 specific direct readings distributed across all 58 divisions.

I corrected compact matrices, missing or misplaced rows in aligned displays, heading boundaries, misplaced equation labels, line breaks, list numbering and index destinations. In Theorem 25.33 the first list marker must stay separate from the condition that four divides the rank. A run-on number changes the mathematics. The [enumeration audit](enumeration.json) retains the checked cases. The [table register](reflective-mathematics.tables.json) checks 311 tables, including spanning cells. Some tables deliberately present column groups in a different order from PDF drawing operations.

I separately located closing proof marks from glyphs and strokes. Of the book's 1,134 explicit proofs, 1,117 end with a mark and 17 have no printed square. The graph adds 34 arguments with other openings and 44 stages, for 1,212 argument records. They link to 1,206 distinct targets. The [proof-end register](proof-endings.json) checks the locations and distinguishes mathematical square symbols. No book proof record is unattached.

The 154 statements without a standalone proof link require a different reading. The reader identifies 145 discussions and nine earlier-source pointers. The [argument review](argument-review.json) records 163 direct checks of printed openings or source references, with 622 distinct navigable headings. Some statements share a passage or have both an argument and a discussion. These checks can overlap the division notes. They are not a count of independently peer-reviewed pages.

The [phone reader for section 11.1](reader-images/390-book.png) shows how a chapter can be located without a search. The running number identifies unit 138 of 838, the original physical sheets are 402 and 403, and the text links back to Theorem 8.2.

## 5. Shadow Theory

The existing framework remains the canonical home at `/framework`. The short address `/shadow-theory` reaches it. A single hub keeps the older framework, vocabulary, seven foundation papers, constructive developments, Everything Equation material and physical interpretation together. The front page, main navigation, map, publication and article catalogues, Atlas and related programmes point to it or to the relevant article.

The introduction starts with what a detector can tell its observer. It gives the mathematical criterion for descent. Equal records must give equal answers on the allowed states. The converse defines the answer on attainable records. The discussion separates that test from construction of an apparatus, then explains how probability laws, reset, interventions and memory change the question. The wider physical interpretation and experimental proposals retain their own status.

The reading path moves from descent and minimal completion to internal observation, the five constructive studies, physical models and inverse problems. It links the technical companions and measurement series directly. The Reflective and arithmetic comparisons explain exactly which aspects carry over and where measurement disturbance changes the problem.

## 6. Sounding the Source

**Sounding the Source: Quantum Records, Hidden Structure and the Limits of Internal Observation**, Jeremy Rodgers. The first sheet prints DOI `10.5281/zenodo.25642542`. I read the paper through its appendices, contribution statement and references before assigning it to Shadow Theory. The native reader starts at `/research/sounding-the-source`. Its 19 units include the abstract, contents, all twelve numbered sections, contributions and acknowledgements, three appendices and references. Pages 60 to 64 carry the bibliography.

The edition includes 61 result environments, 53 proof openings, 180 displays, 44 numbered displays, five diagrams, nine tables and 83 references. I checked the joined matrices, overlines and radicals against print, including pages 7 and 48. The [source register](SOURCE.md) lists all 64 sheets, [formal passages](sounding-the-source.blocks.json) give reading anchors and text digests, and [parity records](sounding-the-source.parity.json) compare complete chapter text and the Markdown download.

For an independent retrieval, open the [work index](../../public/research-data/work/sounding-the-source.json). Follow its reading index to Theorem 9.3 in section 9. The statement begins on PDF page 43 and the proof on page 44. Follow the record parts for both ends of the proof relation and the text parts for the complete section. The [Markdown edition](../../public/publications/research-editions/sounding-the-source/article.md) and [original](../../public/publications/research-editions/sounding-the-source/paper.pdf) are separately available. A direct record URL is also available for each cited object.

For a quick visual check, see the [desktop article opening](reader-images/1440-article.png), [Theorem 9.3 on a phone](reader-images/390-ninth.png) and its [phone discovery view](reader-images/390-graph.png). The latter includes the article link, machine index, research leads and original transcription caution.

## 7. Visual explanations

At `/framework#fifth-observation` the reader predicts an unused binary reading, then reveals the withheld value. The illustration states which preparation and timing are being held fixed. The echo experiment varies the probing operation and compares what can be recovered from the same passive evidence. Both have explicit values, controls and explanations. The reader can inspect the example without relying on motion or colour. Independent checks compare the numerical examples to the stated finite calculations.

In the [fifth-reading experiment](reader-images/390-fifth-observation.png), the four earlier probabilities are 1, 1/9, 1/9 and 1/9. Under the fixed-center assumptions of Theorem 9.3, width two or less cannot produce those data. The ring marks the width-three answer 1. The four-level answer can run through the entire interval from 0 to 1. In the [disturbance experiment](reader-images/390-binary-echo.png), a delay of π/3 gives probabilities 8/27, 5/27 and 14/27 for the three preparations. The interface gives the numbers alongside line patterns and colours. A difference in probabilities is evidence over repeated trials. A single bit cannot identify the preparation with certainty.

The editions keep the original drawings as scalable artwork with text alternatives. The discovery reader supports typeset expressions, structured tables, printed forms, source text, exact chapter links and expandable proof headings. Narrow screens can scroll a long expression within its own region. Keyboard focus and reduced-motion paths are part of the browser checks.

For the [image comparison](figure-ink.json) I rendered all 72 images in Chromium and compared them to the corresponding original PDF regions rendered by MuPDF at three pixels per point. Two brightness thresholds and a two-pixel spatial allowance identified 28 images for a closer check. The [second comparison](figure-differences.json) found nearby ink for every flagged mark. The two renderers smooth fine strokes differently. The comparison tests visible marks. The meaning of a drawing still depends on reading its caption and surrounding argument.

### Two repairs in the discovery reader

At a tablet width of 768 pixels, the earlier preview displayed Markdown heading markers and let the first equation number cover the last word of its condition. These are crops of the actual browser panel during the audit.

| Earlier preview | Current reader |
|---|---|
| ![Heading with literal hash marks](reader-images/before-projected.png) | ![The passage heading typeset above the argument](reader-images/after-projected.png) |
| ![Label 5.5 overlapping the last word of the condition](reader-images/before-exchange.png) | ![Right edge with clear labels and space after each condition](reader-images/labels-768.png) |

The current display scrolls inside the passage. The picture above shows the right edge, where the labels are. See the [left edge at the same width](reader-images/after-exchange.png). Using the arrow keys I reached every number and returned to the beginning at 360, 768 and 1,280 pixels. The [measured clearances](equation-keys.json) were over 21 pixels in all three cases. See the [phone](reader-images/labels-360.png) and [desktop](reader-images/labels-1280.png) captures.

## 8. Two different graphs

The [publication graph comparison](published-graphs.json) checks the graph response against the former production body. All earlier node IDs, URLs and relationships remain. The reading graph grew from 3,106 nodes and 4,767 edges to 3,140 nodes and 6,529 edges. The 76 isolated nodes are now connected. The test verifies every paper-to-chapter link and consecutive reading step across the 905 native units.

The mathematical graph identifies individual objects, passages and arguments. The following counts describe the handover and current graphs. Membership, source references, reading order and logical dependence have separate edge types.

| Mathematical graph | Handover | Current |
|---|---:|---:|
| Works | 209 | 210 |
| Sections | 7,572 | 7,591 |
| Distinct records | 50,442 | 60,735 |
| Connections before discovery proposals | 22,337 | 81,130 |
| Proof records | 7,047 | 7,177 |
| Result index | 8,328 | 8,305 |
| Definitions | 1,950 | 1,890 |
| Equation records | 25,016 | 25,549 |
| Figures | 4 | 72 |
| Tables | 7 | 340 |
| References | 6 | 465 |
| Techniques | 1,417 | 1,607 |
| Hypotheses | 2,190 | 2,328 |
| Assumptions | 189 | 200 |
| Limitations as a separate kind | 0 | 174 |
| Active discovery proposals | 71 | 93 |

The increase includes section membership and source provenance. Lower counts for some kinds reflect duplicate consolidation, reclassification and removal of false headings. A description of an argument, an imported result, a local proof and an analogy now have different routes. The [independent export reader](export-consumer.json) resolved all 50,442 earlier records, 50,263 directly and 179 through aliases. The current migration table has 180 entries including an intermediate ID. It verified 81,223 distinct relationships including the proposals, 162,854 evidence pins and 81,600 appearances in work indexes. The [component check](components.json) found no isolated mathematical records or duplicate relationships. Historical and superseded work retains its status.

| Work | Records before | Records now | Link appearances before | Link appearances now |
|---|---:|---:|---:|---:|
| Arithmetic–Spectral Bridge | 288 | 529 | 159 | 858 |
| Heat-Ratio Law | 193 | 395 | 153 | 736 |
| Reflective Mathematics | 7,941 | 9,790 | 2,321 | 14,719 |
| Sounding the Source | 0 | 708 | 0 | 1,143 |
| Two Geometries | 228 | 286 | 243 | 489 |

A relationship can appear under more than one work. The last two columns should not be summed as global edge counts. The reader's 1,612 guide entries in 704 units provide named access to proofs, arguments, discussions, definitions, supporting context and earlier sources. All 14 cross-unit return paths are checked separately.

### What the extra links establish

The [status comparison](edge-basis.json) separates the 81,130 connections by purpose. Most of the growth gives records a source, position and reading order. Those links allow a reader to recover a passage. They make no claim that one theorem implies another.

| Connection status | Handover | Current |
|---|---:|---:|
| Provenance | 5,851 | 64,935 |
| Source reference or identified step | 2,018 | 2,216 |
| Proposed proof association or reference | 14,466 | 13,977 |
| Rejected comparison retained with its objection | 2 | 2 |

For example, the 1,143 links in the Sounding index comprise 1,001 provenance links, 74 source references, 53 proposed associations of proofs with results and 15 discovery proposals. The 74 include 21 uses of definitions, 12 uses of results and 16 inputs to proofs. A verified jump to a proof establishes where to read it. The site's proposed status for the association is preserved. The 15 discovery proposals belong to the separate queue of 93.

Counting distinct records touched by a source reference or proposed association gives 125 for the Bridge, 97 for the heat law, 2,460 for the monograph, 162 for Sounding and 110 for Sign Classes. These counts exclude provenance and rejected edges. Across all 60,735 records the work statuses divide into 45,793 current, 9,905 historical and 5,037 superseded. Every record has at least one connection. Some have only provenance. Mathematically separate groups can remain separate.

## 9. Discovery and proposed transfers

The [cross-domain review](DISCOVERY.md) and [comparison ledger](discovery-review.json) give the reasons and contrary evidence by method and question. Of 71 earlier active proposals, 61 were identical in every field, five inherited a corrected title, four depend on corrected mathematics and one needed a substantive change to its missing step. Two previous closures remain closed. The public queue now includes 22 additional proposals. The private screen went from 243 to 354 pairs, with 228 unchanged, eight corrected, seven false matches removed and 118 new pairs. No editorial proposal was promoted to a proved result.

| Question | Evidence and limit |
|---|---|
| When does the record answer the question? | The descent test in Reflective Mathematics applies to the target on an allowed source class. Sounding extends the choice of evidence to histories of a specified experiment. A fixed passive marginal cannot stand in for the law of a controlled sequence. |
| Can an observer forget the past? | Finite word tests compare predictions for permitted suffixes. Changing the reset, environment or available interventions changes the comparison. A bound on the dimension of a linear span does not settle the positive realization or apparatus-memory problem. |
| Which heat-law information survives? | Corollary 3.9 of Paper II already recovers the energy multiset for the specified strict schedules. Two distinct primary presentations of that same multiset are a different question. The proposal and its stopping condition now reflect this. |
| Can a heat ratio detect unit directions? | The independent finite example enumerates the 32 characters of C₂ ⊕ C₄ ⊕ C₄. Its 992 ordered distinct pairs give counts 24, 175, 594, 175 and 24. The image experiment at each precision changes when a unit direction is added. The heat count alone cannot supply that missing rank information. |
| Does agreement at every single time imply the same ordered histories? | The equal-weight six-level example compares the Bridge gap data with a specified two-step Lüders experiment. For these spectra the one-time signals agree. The two-step probabilities differ. This is a proposed example for review and does not resolve a general identification problem. |
| What can transfer from Sign Classes? | A selected grid overlap, an unsigned distance, the full correlation matrix and an intervened measurement history have different inputs. The reading trail keeps the common-matrix and arithmetic-weight assumptions explicit. A shared rank or a common picture does not establish a transfer. |

I verified the six-level example both by complex state propagation at 481 slider positions and by exact integer coefficients at π/4. For the specified preparation and a no-then-yes observation, the two values are (23 + 8√2)/108 and (23 − 8√2)/108. See the [independent calculations](../../scripts/research/discovery-experiments.test.mjs). The author should decide whether this joint example belongs in a future paper.

The source review corrected fourteen older comparison locators and distinguished the programme's foundation in Section 1.3 from an unrelated statement of a problem in Chapter 2. Paper VI's measured comparison, separate arithmetic estimate and Appendix A citations now go to their actual passages. I inspected 87 initially unattached proof contexts. The resulting 84 argument destinations and three ordinary passages preserve the distinction between prose and proof. I also checked repeated result labels and wrapped references in older works. Two different Lemma A.3 statements remain distinguishable by page. Eight letter-suffixed Haar results are addressable again.

## 10. Human and machine access

The discovery filters kept the earlier options. Disciplines grew from 13 to 15 with Quantum foundations and Shadow Theory. Structure filters grew from 61 to 67, including coherent width, history effects and internal observation. The record menu grew from 29 to 35 types, including limitations and protocols. All 15 relationship filters remain. The number of works with research leads rose from 40 to 44. The [comparison record](regression-decisions.json) retains the individual additions.

The Shadow Theory hub leads to the article, the worked observation, earlier foundations, the apparatus series and the limits of physical interpretation. In the reader, a keyboard user can open a statement index, reach an argument in a different chapter and follow the return link. The graph offers both directions of the relation, original source wording, supporting links and full context. The [live route audit](reader-served.json) exercises all five indexes and every one of the 905 article and book units. The [keyboard and layout journeys](reader-journey.json) cover 70 cases, including a phone at 320 pixels with scripts off. One route goes from Theorem 9.3 to the discovery panel, follows the proof edge and returns to the paragraph on PDF page 44.

The public record index, links, text parts and article downloads can be read without the interactive application. The [format check](format-records.json) follows the order of 237,540 mathematical expressions through excerpt formatting, including tables. The [graph math check](graph-math.json) accounts for 203,988 inline expressions and 33,552 displays with no unmatched delimiters or rendering failures. The [table audit](table-records.json) covers 7,987 cells in 340 tables and an algorithm, including 1,803 headers. Three tables occur in more than one indexed context. All five earlier discovery filters retain their options. Additions include Quantum foundations and Shadow Theory, six structural facets and six record kinds.

The [HTTP graph check](published-graphs.json) downloaded all 1,667 manifest files from loopback, measuring 487,853,493 bytes and checking every SHA-256 and length. The independent client verifies earlier URLs and migrations, complete text order, evidence, links, index membership, titles, browser labels and relation shards. An end user can begin with `/llms-full.txt`, `/graph.json` or `/research-data/manifest.json`. The full-text path matters because the search result and graph card display excerpts.

The [figure comparison](figure-ink.json) decoded all 72 illustrations at three pixels per PDF point through the production article reader. All had visible dimensions and matching description text in the corresponding record. Twenty-eight yielded some difference at a fixed brightness threshold. A [second diagnostic](figure-differences.json) found no unmatched mark with an entirely white counterpart within two pixels. Direct inspection of the largest grid and axis differences showed the corresponding lines in both images. This check tests local loss of ink, not mathematical correctness of the drawings.

The [reader journeys](journeys.json) passed 161 checks across desktop, tablet, narrow phone and a phone with scripting disabled. They reached the last reference of Sounding, opened the proof on page 44, retrieved the PDF and Markdown, changed the examples and followed the related work. The run saved 75 browser captures. I inspected selected images, including the two worked examples, proof, article and graph. The main navigation passed with a stationary pointer over a different menu in both script modes. The keyboard could visit all 17 links in four groups.

The [discovery panel journeys](record-journey.json) checked 116 cases at 1,280, 768 and 360 pixels. They included fourteen stages of book proofs, legacy record addresses, joined equations, a citation, a grouped table and navigation back to the original passage. A separate set of HTTP tests made 263 requests with no errors. These include source downloads, protected local paths and streamed edition checksums.

An older position-based edition can include a literal index such as `X_{v}` in an extracted text excerpt. The discovery reader retains the literal reading where no approved inline transcription is supplied. For example, the two displays in the older fixed-prime Corollary 10.5 are typeset, while its prose excerpt still uses some linear index notation. Readers can inspect the original passage. I kept that convention for unreviewed text outside these five editions.

## 11. Release checks

The research export was generated twice with the same manifest digest, `1e8de5c32b4c0afc4895d3358c740d2cd6912f3a136656b9c921eee318cb7577`. Graph revision `1f25b080f49d7cd512d24ee03aaab7773084daa21448e7b20a7cade87f9dc440` contains the last data change. The release procedure included annotation and citation inspection, discovery staging and comparison, the research updater, discovery generation, validation and verification, metadata, schema validation, unit tests, production build, TypeScript, monograph traces, security checks and browser tests. Local verification used Node 24, PyMuPDF, Poppler, Chrome and Playwright. Network lookups of the deposit records were disabled.

The research verification ran 98 tests. The wider run passed 166, the Museum suite 23 and the header suite 30. These suites overlap. The exchange schema check examined 158,393 rows with zero errors. The metadata tests used seven local text and escaping fixtures and separate fallback and script-delimiter cases. The arithmetic metadata pass checked all 279 streamed Paper V routes with none pending. The Observatory pass covered 5 outer files, 73 archive files, 61 assets fetched from the local site and 10 instruments. I kept instrument results out of paper and theorem totals.

The [release comparison](../reconciled.json) matched all 21 editions to their current chapter files and the graph, exchange data, HTTP and reader evidence to one research revision. I repeated the [236 browser views](../browser.json) after the navigation repair. That pass included the click in section 6.7 that previously failed. The [31 layout checks and 21 Atlas searches](../layout.json) passed. The [arithmetic release](../arithmetic-release.json) and [Papers IV to VI register](../iv-vi/ARITHMETIC_MATHEMATICAL_COVERAGE.json) also passed their comparisons, including 324 reader units in those three papers. The relational awareness and continuity checks reported 3,894 and 2,087 passes respectively. These checks cover the site and its evidence. They did not rerun the research experiments.

The [numbered display results](tag-layout.json) cover 1,837 equation label elements on all 335 static HTML pages that contain the checked KaTeX tags. An aligned group can hold more than one number. At widths of 1,366 and 360 pixels the build before the navigation repair had no collisions, hidden tags, unreachable numbers or page overflow on those pages. I included the 24 expressions on the cosmology chapter where the issue first reappeared after the stylesheet order changed. The separate chapter test reaches dynamically served content as well.

The [no-script chapter run](../chapter-browser.json) tested 1,426 chapters in Chrome at 1,366 and 375 pixels, including all 1,117 streamed chapters. It made 2,852 viewport checks and counted 293,440 MathML elements and 502 tables. All checks passed. For the five audited works alone, the browser reproduced the 103,656 mathematical expressions, 340 tables and 72 images in the independent register. Wide displays can require horizontal scrolling inside their reading area. This run checked the chapter bodies and scroll regions before the navigation repair. It did not click the overlapping controls. The subsequent interactive test exposed the fault.

On the rebuilt site the [responsive navigation test](navigation-geometry.json) exercised ten reader routes in eleven browser configurations across 18 widths from 320 to 1,920 pixels. It included the breakpoint pairs 1,023 and 1,024, 1,279 and 1,280, and 1,407 and 1,408 pixels. All 198 configurations passed. In 88 of them the test operated contents and, where available, the guide. It opened 30 native book menus and 66 desktop drawers, tested the no-script fallback twice and checked 15 close-and-return-focus sequences. Where both the navigation groups and Menu were visible, their minimum separation was 30 pixels.

I then compared the [complete reader structures](reader-structures.json) from build `B_ru2c8bCnnQ_1w8oSMZG` with the repaired build `bQOhfrrPb8EuFd1fI6Uqk`. The saved chapter hashes still matched all 1,426 native bodies. Each served title and disclosure matched its expected entry. In the book, 644 sections contain a statement index and 14 contain a definitions index. Another 46 sections in the shorter papers have a statement index. The browser test included all six observed header arrangements. This comparison covers every chapter after the repair. The full 2,852-viewport body pass was run once before that repair.

Across 3,105 responses including redirects, the two crawls agreed on link destinations and counts, IDs, mathematical annotation sequences, titles, canonical addresses, language, first-level heading counts and named source assets. All 1,976 static pages referenced updated build assets. The 1,117 streamed responses and 12 redirect bodies kept identical hashes. The streamed readers load the updated stylesheet from the same public address. Its differences were confined to navigation spacing and positioning the chapter controls.

The production link checker examined 364 targeted pages with 62,809 anchors, 42,577 links, 23,521 mathematical elements and 611 images. It reported zero issues. The [complete site crawl](final.http.json) uses separate inputs and covers the reader routes served dynamically. Its figures overlap with those of the targeted check.

| Full local crawl | Outcome |
|---|---|
| [Reader routes](final.routes.json) | 1,976 static and 1,117 streamed pages. All 3,093 reachable. |
| Redirects | 12 explicit addresses exercised. The thirteenth rule in the build is the general trailing-slash rule. |
| Internal links | 511,115 link occurrences and 51,058 distinct current fragments. No broken local destination remained. |
| Source and asset requests | 32,412 distinct local resources returned HTTP 200. Page references were checked in 44 PDFs. |
| Page structure | 332,453 IDs, 400,254 maths elements and 4,879 JSON-LD blocks. No duplicate ID or JSON parse error reported. |
| Reading graph and discovery data | All 1,667 named export files fetched and matched to manifest sizes and hashes, covering 487,853,493 bytes. |

Two kinds of differences remain visible in the crawl output. On 95 routes, 193 former identifiers disappeared. They consist of 185 generated React IDs and eight internal SVG paint and filter names from earlier illustrations. No current link points to a missing identifier. The sitemap has 3,086 pages. The other seven are four legacy pages marked `noindex` and three working search pages for Haar, the Riemann Hypothesis and boundary-ball reconstruction. Those three pages are indexable and are search tools. I kept the existing sitemap convention of listing the publications and chapters.

An older Einstein and Yang-Mills source check raised one historical checksum discrepancy alongside 292,269 passing checks. The quantum manuscript uses CRLF in the supplied working tree and LF in Git. I checked both digests against the [line-ending record](../../docs/paper-integration/historical-quantum-line-endings.json) and the handover bytes. Normalizing line endings exhausts the difference. I kept the original manuscript intact.

The unfiltered Git whitespace check exits with status 2. Its 13,111 manuscript warnings are the CRLF lines just described. One blank line at line 622 of the security header test also contains a space. Both files are byte-identical to the handover copies. Excluding just those two files, the tracked whitespace check returns zero. Neither file needed editing.

The Atlas passed 131 live checks and 122 still-picture checks. The first still-picture run lost the instrument after an attempted click on the index. I changed the test to let scrolling settle, confirm which element would receive the physical click, then wait for both the expected address and title. The click opened the Randall–Sundrum witness, returned the reader to the instrument and retained the proved-results filter. The original test failure did not establish a broken route. The live run had also passed the same navigation.

The production build installed the policy for each of 1,980 HTML routes. A separate verification read them back successfully. Where a browser fixture isolated the hosted Vercel statistics script it returned an empty response for that script alone. The proof routes, chapter content, discovery records and tested controls used the local production files and server. The check does not certify remote analytics or deployment configuration.

## 12. Author review and remaining limitations

1. **Reflective Mathematics, Proposition 25.7, physical page 1206.** In the [original book](../../public/publications/research-editions/reflective-mathematics/paper.pdf#page=1206), the argument invokes Eisenstein at 2 for the polynomial T^M + T − 6. The coefficient of T is 1, which is not divisible by 2. That invocation does not justify the degree step as printed. This observation alone does not decide whether the conclusion has a different proof. The web edition preserves the source at `/research/reflective-mathematics/section-25-5#argument-25.7`.
2. **Observable Completion, equation (8.167), page 145.** Substitution of d = 5 into 1 − 32(d + 1)/(75d(d − 1)) gives 109/125. The corresponding list prints 29/35. I retained both original values for editorial adjudication at `/research/observable-completion/section-8-10#destination-equation-8-167`.
3. **Sounding metadata.** The printed version DOI and Jeremy Rodgers's authorship are available. The PDF does not establish a separate concept DOI, precise repository deposit date or licence. I used 26 December 2026 as the web-edition date. The site does not assert an unverified publication date or licence.
4. **External companions.** Some papers mention software and computational bundles. The [companion inventory](companions.json) records the local files, attached material and archive-name checks. I could not authenticate separate copies of these ancillary bundles. Matching generic filenames in unrelated archives do not supply the stated experiments. The source descriptions and calculations in the PDFs are included. Independent site examples have their own tests.
5. **Limits of review.** All sheets were included in the automated comparisons. The direct reading notes identify their precise scope. I did not perform an independent proof of every theorem or a manual line-by-line reading of every page in the 2,688-page book. Earlier unverified positional transcripts elsewhere in the site retain their warnings. External links, unavailable revisions, remote repository metadata, production hosting, physical devices and assistive technologies outside the tested browser environment remain outside this local evidence.
