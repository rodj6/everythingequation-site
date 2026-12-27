# Five editions, sheet by sheet

This register joins the supplied PDF files to the native chapters and downloadable text. For the 2,688-page book use the [division register](BOOK.md) and [individual sheets](book-ledger.json). For the other four papers use the tables below. The PDF column counts from the first physical sheet. A unit can start on the sheet where another ends.

A formula can span several fragments in print. An expression is one accessible math tree in an article. A display is a block of typeset mathematics. The graph can index several objects inside one block. Proof openings count explicit environments. Some arguments have several stages or a different heading.

| Page ledger | Sheets | Units | Expressions | Displays | Proofs | Images | Tables | References | Destinations |
|---|---|---|---|---|---|---|---|---|---|
| [arithmetic-spectral-bridge](arithmetic-spectral-bridge.pages.json) | 58 | 18 | 2,350 | 161 | 45 | 1 | 5 | 42 | 161 |
| [heat-ratio-law](heat-ratio-law.pages.json) | 42 | 17 | 1,602 | 91 | 36 | 0 | 8 | 32 | 154 |
| [reflective-mathematics](reflective-mathematics.pages.json) | 2,688 | 838 | 95,746 | 4,773 | 1,134 | 62 | 311 | 292 | 8,004 |
| [sounding-the-source](sounding-the-source.pages.json) | 64 | 19 | 2,959 | 180 | 53 | 5 | 9 | 83 | 254 |
| [two-geometries](two-geometries.pages.json) | 23 | 13 | 999 | 84 | 21 | 4 | 7 | 6 | 108 |
| All five | 2,875 | 905 | 103,656 | 5,289 | 1,289 | 72 | 340 | 455 | 8,681 |

The images include the book cover. References count bibliography records. Destinations count source labels in the cross-reference inventory. Links can repeat or point outside the paper.

## What the ledgers test

Each page record contains PDF-positioned text and two Poppler fingerprints, text and mathematical sequence fingerprints for the corresponding reader region, a list of units and local counts. The order ledger tests sequences including digits, operators and isolated characters. It records differences such as stacked fractions and displaced captions.

Each formal passage record gives a page, a reader URL, a record ID and the digest of the public text. The parity test follows the complete text shards and Markdown in chapter order. The comparisons include mathematical expressions in tables. Their geometry, header spans, blank cells and algorithms have [a separate register](table-records.json). See also the [display placement review](placement-review.json), [numbered items](enumeration.json), [proof endings](proof-endings.json), [small print](small-print.json) and [reader navigation](reader-served.json).

The comparisons identify transcription and publication defects. They do not establish that a theorem follows from its assumptions or that a physical interpretation is correct. Direct observations have narrower scope. The report and book notes distinguish them from automated comparisons.

## Sounding the Source: Quantum Records, Hidden Structure and the Limits of Internal Observation

`/research/sounding-the-source` · `/research-data/work/sounding-the-source.json`

[Original PDF](../../public/publications/research-editions/sounding-the-source/paper.pdf) · [Full Markdown](../../public/publications/research-editions/sounding-the-source/article.md) · [Record index](../../public/research-data/work/sounding-the-source.json) · [Statement routes](../../public/research-data/reading/sounding-the-source.json)

PDF SHA-256 `75718b949fb9edbd80743afb84dd4ba240697dc2f8f64f8e5865daddc326dc38`

Markdown SHA-256 `06966a9379aca89e85897efe524d8634401edab77a58e0aa2f2d7326fe7ea635`

[Sheets](sounding-the-source.pages.json) · [Order](sounding-the-source.order.json) · [Labels](sounding-the-source.destinations.json) · [Formal passages](sounding-the-source.blocks.json) · [Proof targets](sounding-the-source.proofs.json) · [Tables](sounding-the-source.tables.json) · [Three editions](sounding-the-source.parity.json) · [Print coordinates](sounding-the-source.placement.json) · [Source changes](sounding-the-source.replay.json)

| Unit | Title | PDF | Expressions | Displays | Proofs | Links |
|---|---|---|---|---|---|---|
| `abstract` | Abstract | 1 | 4 | 0 | 0 | 0 |
| `contents` | Contents | 1 to 2 | 0 | 0 | 0 | 61 |
| `section-1` | Introduction | 3 to 4 | 8 | 1 | 0 | 51 |
| `section-2` | An operational inverse problem | 4 to 6 | 53 | 1 | 2 | 2 |
| `section-3` | The dynamical source of the records | 6 to 11 | 271 | 11 | 6 | 19 |
| `section-4` | Passive observation and sequential measurement | 11 to 16 | 259 | 17 | 4 | 15 |
| `section-5` | Observable effects and the source algebra | 16 to 24 | 538 | 23 | 8 | 38 |
| `section-6` | Coherent memory across an interruption | 24 to 32 | 458 | 28 | 10 | 51 |
| `section-7` | Spectral tests and the boundary of the apparatus | 32 to 36 | 185 | 13 | 4 | 10 |
| `section-8` | Convex reconstruction and measurement simulation | 36 to 42 | 303 | 19 | 7 | 45 |
| `section-9` | Recurrence from a binary record | 42 to 45 | 167 | 19 | 5 | 22 |
| `section-10` | Experimental designs and published measurements | 45 to 49 | 127 | 6 | 0 | 19 |
| `section-11` | Limits of internal inference | 49 to 51 | 131 | 7 | 2 | 16 |
| `section-12` | Conclusions | 52 | 0 | 0 | 0 | 0 |
| `contributions-and-acknowledgements` | Contributions and acknowledgements | 52 | 0 | 0 | 0 | 0 |
| `appendix-a` | The sharp three-level bound | 52 to 55 | 168 | 14 | 1 | 16 |
| `appendix-b` | Energy and frequency information in a binary record | 55 to 58 | 238 | 21 | 3 | 14 |
| `appendix-c` | Four directions and qubit measurement | 58 to 59 | 45 | 0 | 1 | 4 |
| `references` | References | 60 to 64 | 4 | 0 | 0 | 93 |

### Physical pages for sounding-the-source

The last column gives the first twelve hexadecimal digits of the TeX sequence digest. The complete hashes are in the page ledger. The unit column names every chapter covering the sheet, including chapters continued from the previous page.

| PDF | Unit | Result anchors | Proofs | Displays | Images | PDF links | TeX digest |
|---|---|---|---|---|---|---|---|
| 1 | abstract, contents | · | 0 | 0 | 0 | 17 | `85d95c593a69` |
| 2 | contents | · | 0 | 0 | 0 | 46 | `4f53cda18c2b` |
| 3 | section-1 | · | 0 | 1 | 0 | 29 | `3be4f2e5c433` |
| 4 | section-1, section-2 | definition-2.1 | 0 | 1 | 0 | 23 | `f1970e04d5e4` |
| 5 | section-2 | proposition-2.2, example-2.3 | 1 | 0 | 1 | 0 | `37d6d0603d01` |
| 6 | section-2, section-3 | proposition-2.4, proposition-3.1 | 2 | 1 | 0 | 1 | `10a23e30804d` |
| 7 | section-3 | theorem-3.2 | 1 | 4 | 0 | 7 | `dd7b6304df2f` |
| 8 | section-3 | example-3.3, proposition-3.4, example-3.5 | 1 | 2 | 0 | 3 | `56a2138ce01c` |
| 9 | section-3 | theorem-3.6 | 1 | 3 | 0 | 4 | `22900d66e336` |
| 10 | section-3 | corollary-3.7, proposition-3.8 | 2 | 1 | 0 | 3 | `5f4441a3077e` |
| 11 | section-3, section-4 | · | 0 | 3 | 0 | 4 | `6c5ac8841f86` |
| 12 | section-4 | theorem-4.1, theorem-4.2 | 2 | 2 | 0 | 8 | `191f74e0871b` |
| 13 | section-4 | · | 0 | 4 | 0 | 3 | `9e4e170f8e73` |
| 14 | section-4 | proposition-4.3, theorem-4.4 | 1 | 2 | 1 | 1 | `5a687eae7304` |
| 15 | section-4 | · | 1 | 6 | 0 | 1 | `369cbe817557` |
| 16 | section-4, section-5 | theorem-5.1 | 1 | 2 | 0 | 1 | `6f43395a5241` |
| 17 | section-5 | example-5.2 | 0 | 3 | 0 | 1 | `30929fd47fb9` |
| 18 | section-5 | theorem-5.3 | 1 | 2 | 0 | 2 | `dd815dc3db54` |
| 19 | section-5 | theorem-5.4 | 1 | 3 | 0 | 2 | `21f34306c0f2` |
| 20 | section-5 | example-5.5, theorem-5.6 | 1 | 2 | 0 | 3 | `acbb56e20892` |
| 21 | section-5 | corollary-5.7 | 1 | 1 | 0 | 16 | `b6c29b030bb5` |
| 22 | section-5 | theorem-5.8 | 1 | 6 | 0 | 2 | `80163c12da7b` |
| 23 | section-5 | corollary-5.9 | 1 | 2 | 0 | 4 | `17f71a7cd9ea` |
| 24 | section-5, section-6 | proposition-5.10 | 1 | 2 | 0 | 7 | `7ea8dfe048c4` |
| 25 | section-6 | lemma-6.1 | 1 | 3 | 0 | 6 | `c04211902a6d` |
| 26 | section-6 | proposition-6.2 | 1 | 5 | 0 | 5 | `dbbba696a28e` |
| 27 | section-6 | theorem-6.3, corollary-6.4 | 1 | 3 | 0 | 14 | `6a1c99b15b69` |
| 28 | section-6 | proposition-6.5, theorem-6.6 | 2 | 5 | 0 | 3 | `8f9c8277fa41` |
| 29 | section-6 | theorem-6.7 | 2 | 3 | 0 | 13 | `c6e942f94131` |
| 30 | section-6 | theorem-6.8 | 1 | 3 | 0 | 7 | `337cdd707886` |
| 31 | section-6 | corollary-6.9 | 0 | 5 | 0 | 2 | `f8c22cd2b76d` |
| 32 | section-6, section-7 | proposition-6.10 | 2 | 1 | 0 | 4 | `36799bdd28fb` |
| 33 | section-7 | theorem-7.1, corollary-7.2 | 2 | 3 | 0 | 3 | `0a87b934964f` |
| 34 | section-7 | definition-7.3, lemma-7.4 | 1 | 3 | 0 | 2 | `7657661fe5a9` |
| 35 | section-7 | proposition-7.5 | 1 | 7 | 0 | 4 | `9227f3254b75` |
| 36 | section-7, section-8 | theorem-8.1 | 1 | 2 | 0 | 4 | `baeda7c10dc1` |
| 37 | section-8 | theorem-8.2 | 1 | 3 | 0 | 3 | `6f0ffe623ee5` |
| 38 | section-8 | corollary-8.3 | 1 | 3 | 0 | 15 | `3d29a855d621` |
| 39 | section-8 | corollary-8.4, theorem-8.5 | 1 | 3 | 1 | 8 | `c2acb8b5dbe4` |
| 40 | section-8 | proposition-8.6 | 2 | 4 | 0 | 11 | `a547b92c2def` |
| 41 | section-8 | theorem-8.7 | 1 | 4 | 0 | 4 | `4447b34eaf88` |
| 42 | section-8, section-9 | theorem-9.1 | 0 | 6 | 0 | 2 | `cad9aef211d2` |
| 43 | section-9 | corollary-9.2, theorem-9.3 | 2 | 6 | 0 | 8 | `57e19dc1ee8e` |
| 44 | section-9 | proposition-9.4 | 2 | 5 | 1 | 4 | `6ebaacb755e6` |
| 45 | section-9, section-10 | theorem-9.5 | 1 | 2 | 0 | 10 | `34e2a294ba7b` |
| 46 | section-10 | · | 0 | 1 | 1 | 4 | `b9773dbb24e6` |
| 47 | section-10 | · | 0 | 2 | 0 | 3 | `6be42a83b2d1` |
| 48 | section-10 | · | 0 | 3 | 0 | 10 | `2f4f6990e457` |
| 49 | section-10, section-11 | proposition-11.1 | 1 | 1 | 0 | 4 | `0612d635ccb2` |
| 50 | section-11 | theorem-11.2 | 1 | 5 | 0 | 2 | `4017384c1024` |
| 51 | section-11 | example-11.3 | 0 | 1 | 0 | 10 | `5798d8b1aaed` |
| 52 | section-12, contributions-and-acknowledgements, appendix-a | lemma-A.1 | 1 | 0 | 0 | 2 | `359bfde6f1b8` |
| 53 | appendix-a | · | 0 | 5 | 0 | 3 | `6978d61b39bb` |
| 54 | appendix-a | · | 0 | 8 | 0 | 10 | `dc94e4fca56c` |
| 55 | appendix-a, appendix-b | theorem-B.1 | 1 | 6 | 0 | 3 | `a64c4eb18d03` |
| 56 | appendix-b | theorem-B.2 | 1 | 6 | 0 | 3 | `9975630218af` |
| 57 | appendix-b | corollary-B.3 | 1 | 7 | 0 | 6 | `f3e5327d59aa` |
| 58 | appendix-b, appendix-c | proposition-C.1 | 0 | 3 | 0 | 3 | `faeaca10e693` |
| 59 | appendix-c | · | 1 | 0 | 0 | 4 | `7368119274e2` |
| 60 | references | · | 0 | 0 | 0 | 28 | `4f53cda18c2b` |
| 61 | references | · | 0 | 0 | 0 | 24 | `78d593365eea` |
| 62 | references | · | 0 | 0 | 0 | 23 | `33e596e1e761` |
| 63 | references | · | 0 | 0 | 0 | 22 | `272b35afbc86` |
| 64 | references | · | 0 | 0 | 0 | 9 | `4f53cda18c2b` |

## The Arithmetic–Spectral Bridge: Mathematical Foundations, Structure and Reconstruction

`/research/arithmetic-spectral-bridge` · `/research-data/work/arithmetic-spectral-bridge.json`

[Original PDF](../../public/publications/research-editions/arithmetic-spectral-bridge/paper.pdf) · [Full Markdown](../../public/publications/research-editions/arithmetic-spectral-bridge/article.md) · [Record index](../../public/research-data/work/arithmetic-spectral-bridge.json) · [Statement routes](../../public/research-data/reading/arithmetic-spectral-bridge.json)

PDF SHA-256 `e2acbda58886198ad2a2fa872e1adb4e1a44653c02ba62be46298de32118f319`

Markdown SHA-256 `3371ff52909f144ec7f9112ddf4f686c20365eca37d5f4acaf862c1132d52a87`

[Sheets](arithmetic-spectral-bridge.pages.json) · [Order](arithmetic-spectral-bridge.order.json) · [Labels](arithmetic-spectral-bridge.destinations.json) · [Formal passages](arithmetic-spectral-bridge.blocks.json) · [Proof targets](arithmetic-spectral-bridge.proofs.json) · [Tables](arithmetic-spectral-bridge.tables.json) · [Three editions](arithmetic-spectral-bridge.parity.json) · [Print coordinates](arithmetic-spectral-bridge.placement.json) · [Source changes](arithmetic-spectral-bridge.replay.json)

| Unit | Title | PDF | Expressions | Displays | Proofs | Links |
|---|---|---|---|---|---|---|
| `abstract` | Abstract | 2 | 8 | 0 | 0 | 0 |
| `section-1` | What does an image remember? | 3 to 6 | 86 | 5 | 0 | 39 |
| `section-2` | From the integral image to the counting measure | 6 to 10 | 149 | 8 | 3 | 8 |
| `section-3` | Operations on pairs and on their classes | 10 to 13 | 143 | 8 | 4 | 6 |
| `section-4` | Reading the returns by a change of primitive domain | 13 to 16 | 184 | 11 | 4 | 8 |
| `section-5` | The direct price and the determinant bound | 16 to 19 | 180 | 15 | 3 | 6 |
| `section-6` | The response and its clock | 19 to 22 | 95 | 8 | 4 | 4 |
| `section-7` | Inverting the averaged ratios | 22 to 28 | 263 | 18 | 5 | 33 |
| `section-8` | Precision and reference modes | 28 to 31 | 81 | 8 | 5 | 7 |
| `section-9` | The position of an image | 31 to 35 | 205 | 17 | 3 | 8 |
| `section-10` | Retaining the input | 35 to 39 | 256 | 13 | 4 | 14 |
| `section-11` | One matrix in the three experiments | 40 to 42 | 92 | 8 | 0 | 7 |
| `section-12` | Recovery and its limits | 42 to 43 | 10 | 0 | 0 | 16 |
| `appendix-a` | Recognizing arithmetic structure from scalar observations | 44 to 47 | 205 | 12 | 4 | 5 |
| `appendix-b` | The arithmetic input to endpoint decoding | 48 | 31 | 2 | 1 | 1 |
| `appendix-c` | Separating finite histograms and sampling them | 48 to 55 | 357 | 28 | 5 | 13 |
| `contributions` | Contributions and verification | 56 | 0 | 0 | 0 | 1 |
| `references` | References | 56 to 58 | 5 | 0 | 0 | 45 |

### Physical pages for arithmetic-spectral-bridge

The last column gives the first twelve hexadecimal digits of the TeX sequence digest. The complete hashes are in the page ledger. The unit column names every chapter covering the sheet, including chapters continued from the previous page.

| PDF | Unit | Result anchors | Proofs | Displays | Images | PDF links | TeX digest |
|---|---|---|---|---|---|---|---|
| 1 | overview | · | 0 | 0 | 0 | 2 | `4f53cda18c2b` |
| 2 | abstract | · | 0 | 0 | 0 | 17 | `ad9b7873ba90` |
| 3 | section-1 | theorem-1.1 | 0 | 2 | 0 | 4 | `3b6a160e7eb8` |
| 4 | section-1 | · | 0 | 3 | 1 | 6 | `123257baad56` |
| 5 | section-1 | · | 0 | 0 | 0 | 16 | `5e686fbfd49b` |
| 6 | section-1, section-2 | lemma-2.1 | 0 | 0 | 0 | 13 | `3ec5e53d4d7c` |
| 7 | section-2 | proposition-2.2 | 1 | 2 | 0 | 3 | `94d3f26900f6` |
| 8 | section-2 | · | 1 | 3 | 0 | 3 | `7d147078272b` |
| 9 | section-2 | proposition-2.3 | 1 | 3 | 0 | 2 | `3d833c56a392` |
| 10 | section-2, section-3 | proposition-3.1, proposition-3.2 | 1 | 2 | 0 | 1 | `3233f181cc93` |
| 11 | section-3 | proposition-3.3 | 2 | 1 | 0 | 0 | `b7c96087f983` |
| 12 | section-3 | theorem-3.4 | 1 | 4 | 0 | 4 | `d2517201f954` |
| 13 | section-3, section-4 | proposition-4.1 | 1 | 3 | 0 | 2 | `b640825978d3` |
| 14 | section-4 | lemma-4.2, theorem-4.3 | 2 | 4 | 0 | 4 | `8f8a5eb6f3fe` |
| 15 | section-4 | proposition-4.4 | 1 | 5 | 0 | 3 | `f3fb171852fd` |
| 16 | section-4, section-5 | theorem-5.1 | 1 | 4 | 0 | 1 | `70ded54570f1` |
| 17 | section-5 | · | 0 | 4 | 0 | 2 | `34ace3a5a070` |
| 18 | section-5 | theorem-5.2, example-5.3 | 1 | 4 | 0 | 3 | `cccbfebde5d8` |
| 19 | section-5, section-6 | proposition-5.4 | 1 | 3 | 0 | 0 | `57be206edf3b` |
| 20 | section-6 | proposition-6.1, proposition-6.2 | 2 | 3 | 0 | 2 | `40060150d425` |
| 21 | section-6 | lemma-6.3, proposition-6.4 | 2 | 4 | 0 | 2 | `f5bdf2c449a2` |
| 22 | section-6, section-7 | lemma-7.1 | 1 | 2 | 0 | 11 | `1d622ac68659` |
| 23 | section-7 | theorem-7.2 | 1 | 3 | 0 | 3 | `916f6da992a4` |
| 24 | section-7 | example-7.3, example-7.4, example-7.5 | 0 | 2 | 0 | 6 | `a0a8ab8c1663` |
| 25 | section-7 | lemma-7.6 | 2 | 3 | 0 | 4 | `7156f7e73ba5` |
| 26 | section-7 | theorem-7.7 | 1 | 3 | 0 | 3 | `50e39f84ace8` |
| 27 | section-7 | · | 0 | 5 | 0 | 4 | `0e798289dea6` |
| 28 | section-7, section-8 | lemma-8.1, theorem-8.2 | 1 | 3 | 0 | 3 | `9b2696a474f3` |
| 29 | section-8 | theorem-8.3 | 2 | 5 | 0 | 2 | `11bd05584d1d` |
| 30 | section-8 | proposition-8.4, proposition-8.5 | 2 | 1 | 0 | 2 | `8d44580fde75` |
| 31 | section-8, section-9 | theorem-9.1 | 1 | 4 | 0 | 4 | `4a0994b01fff` |
| 32 | section-9 | proposition-9.2 | 1 | 4 | 0 | 3 | `84e153c9932c` |
| 33 | section-9 | theorem-9.3 | 1 | 5 | 0 | 1 | `e04d56f69e59` |
| 34 | section-9 | · | 0 | 4 | 0 | 1 | `e24ccc3abf2c` |
| 35 | section-9, section-10 | example-10.1, theorem-10.2 | 0 | 2 | 0 | 3 | `0c687a77028f` |
| 36 | section-10 | lemma-10.3 | 2 | 0 | 0 | 5 | `6f4890211c45` |
| 37 | section-10 | · | 1 | 6 | 0 | 2 | `2c948dbafec0` |
| 38 | section-10 | corollary-10.4 | 1 | 5 | 0 | 2 | `60159da246a2` |
| 39 | section-10 | · | 0 | 0 | 0 | 3 | `b2698d30e97f` |
| 40 | section-11 | · | 0 | 2 | 0 | 3 | `51c50e681163` |
| 41 | section-11 | · | 0 | 4 | 0 | 3 | `3406ba691b69` |
| 42 | section-11, section-12 | · | 0 | 2 | 0 | 3 | `7134888eb0a7` |
| 43 | section-12 | · | 0 | 0 | 0 | 14 | `ce30b31ed25f` |
| 44 | appendix-a | proposition-A.1, corollary-A.2 | 2 | 0 | 0 | 2 | `ab6c45afc805` |
| 45 | appendix-a | theorem-A.3 | 0 | 3 | 0 | 2 | `8ba40953ca1b` |
| 46 | appendix-a | · | 1 | 7 | 0 | 0 | `86dc2e3a933e` |
| 47 | appendix-a | proposition-A.4 | 1 | 2 | 0 | 1 | `2d068dc718d1` |
| 48 | appendix-b, appendix-c | lemma-B.1, lemma-C.1 | 2 | 2 | 0 | 3 | `f25dea5fc9f9` |
| 49 | appendix-c | · | 0 | 3 | 0 | 2 | `a2c5f2a251b0` |
| 50 | appendix-c | corollary-C.2 | 1 | 5 | 0 | 2 | `989c1cc5c2e2` |
| 51 | appendix-c | theorem-C.3 | 1 | 5 | 0 | 1 | `a9a342c42ca6` |
| 52 | appendix-c | theorem-C.4 | 1 | 3 | 0 | 2 | `b70b03c623f3` |
| 53 | appendix-c | · | 0 | 3 | 0 | 2 | `ad27b386bc80` |
| 54 | appendix-c | theorem-C.5 | 1 | 6 | 0 | 1 | `96f2cb3cebfc` |
| 55 | appendix-c | · | 0 | 3 | 0 | 1 | `e677afcdeedd` |
| 56 | contributions, references | · | 0 | 0 | 0 | 11 | `4f53cda18c2b` |
| 57 | references | · | 0 | 0 | 0 | 18 | `b190701c07d3` |
| 58 | references | · | 0 | 0 | 0 | 17 | `1ceee24dc9bf` |

## Recovering Finite Abelian Groups from a Single Heat-Ratio Law: Unknown Cardinality, Coincident Prime Rates and the Loss of Self-Pairs

`/research/heat-ratio-law` · `/research-data/work/heat-ratio-law.json`

[Original PDF](../../public/publications/research-editions/heat-ratio-law/paper.pdf) · [Full Markdown](../../public/publications/research-editions/heat-ratio-law/article.md) · [Record index](../../public/research-data/work/heat-ratio-law.json) · [Statement routes](../../public/research-data/reading/heat-ratio-law.json)

PDF SHA-256 `584fe38de97f2f037c340d3f666b0fb4727a789e78b03062cba78642f2389d29`

Markdown SHA-256 `e04c6bc82e2994f2b2ac5882fde8a755a72bf1f9e8d3beed7efcaa3e09a3859f`

[Sheets](heat-ratio-law.pages.json) · [Order](heat-ratio-law.order.json) · [Labels](heat-ratio-law.destinations.json) · [Formal passages](heat-ratio-law.blocks.json) · [Proof targets](heat-ratio-law.proofs.json) · [Tables](heat-ratio-law.tables.json) · [Three editions](heat-ratio-law.parity.json) · [Print coordinates](heat-ratio-law.placement.json) · [Source changes](heat-ratio-law.replay.json)

| Unit | Title | PDF | Expressions | Displays | Proofs | Links |
|---|---|---|---|---|---|---|
| `abstract` | Abstract | 2 | 13 | 0 | 0 | 11 |
| `section-1` | What does one ratio law determine? | 3 to 5 | 63 | 4 | 0 | 32 |
| `section-2` | Primary character counts and the heat operator | 6 to 8 | 107 | 6 | 2 | 7 |
| `section-3` | Recovering the order and the energy multiset | 8 to 12 | 200 | 10 | 9 | 27 |
| `section-4` | Irreducibility before substitution | 12 to 14 | 108 | 8 | 3 | 11 |
| `section-5` | Separating the primes after substitution | 14 to 17 | 154 | 12 | 5 | 24 |
| `section-6` | Finite inversion and denominator arithmetic | 17 to 20 | 165 | 9 | 6 | 24 |
| `section-7` | Polynomial reconstruction from a sparse table | 21 to 24 | 128 | 4 | 4 | 23 |
| `section-8` | Stability and limits of observation | 24 to 27 | 148 | 7 | 2 | 9 |
| `section-9` | Strictly increasing primary schedules | 27 to 28 | 35 | 3 | 1 | 3 |
| `section-10` | Worked reconstructions and exact checks | 28 to 31 | 117 | 5 | 0 | 14 |
| `section-11` | Calibration and the arithmetic bridge | 31 to 34 | 122 | 9 | 2 | 15 |
| `section-12` | Conclusions and open questions | 34 | 9 | 0 | 0 | 7 |
| `appendix-a` | Certification and bit complexity | 34 to 38 | 196 | 11 | 1 | 19 |
| `appendix-b` | What survives when only addition is known | 39 to 40 | 34 | 3 | 1 | 4 |
| `contributions` | Contributions and verification | 40 | 1 | 0 | 0 | 3 |
| `references` | References | 41 to 42 | 2 | 0 | 0 | 36 |

### Physical pages for heat-ratio-law

The last column gives the first twelve hexadecimal digits of the TeX sequence digest. The complete hashes are in the page ledger. The unit column names every chapter covering the sheet, including chapters continued from the previous page.

| PDF | Unit | Result anchors | Proofs | Displays | Images | PDF links | TeX digest |
|---|---|---|---|---|---|---|---|
| 1 | overview | · | 0 | 0 | 0 | 2 | `4f53cda18c2b` |
| 2 | abstract | · | 0 | 0 | 0 | 27 | `4cb55bc18e77` |
| 3 | section-1 | · | 0 | 3 | 0 | 2 | `01f4b9486d5f` |
| 4 | section-1 | theorem-1.1, theorem-1.2 | 0 | 1 | 0 | 7 | `acee4ae76e53` |
| 5 | section-1 | · | 0 | 0 | 0 | 23 | `2f1cbfd5e78a` |
| 6 | section-2 | lemma-2.1 | 0 | 3 | 0 | 1 | `8dd532e6c60b` |
| 7 | section-2 | proposition-2.2 | 2 | 3 | 0 | 5 | `a7554eb21bf0` |
| 8 | section-2, section-3 | lemma-3.1, corollary-3.2 | 2 | 1 | 0 | 1 | `b413a49db1ef` |
| 9 | section-3 | lemma-3.3 | 1 | 5 | 0 | 4 | `2d462389e191` |
| 10 | section-3 | lemma-3.4, theorem-3.5 | 2 | 3 | 0 | 7 | `3fe95c785511` |
| 11 | section-3 | proposition-3.6, lemma-3.7, corollary-3.8 | 2 | 1 | 0 | 7 | `365ea85a3e01` |
| 12 | section-3, section-4 | corollary-3.9, lemma-4.1 | 2 | 2 | 0 | 10 | `6c8853757729` |
| 13 | section-4 | proposition-4.2, proposition-4.3 | 3 | 5 | 0 | 2 | `633efaa248ce` |
| 14 | section-4, section-5 | lemma-5.1 | 0 | 3 | 0 | 9 | `f7b44ac6cc2b` |
| 15 | section-5 | lemma-5.2 | 2 | 2 | 0 | 4 | `006a4b9d8e5c` |
| 16 | section-5 | proposition-5.3, corollary-5.4 | 2 | 5 | 0 | 10 | `3c518dd263f7` |
| 17 | section-5, section-6 | proposition-6.1 | 1 | 4 | 0 | 10 | `d35ef8280f38` |
| 18 | section-6 | lemma-6.2 | 2 | 3 | 0 | 7 | `7158fe1a24f0` |
| 19 | section-6 | corollary-6.3, proposition-6.4 | 2 | 4 | 0 | 7 | `d80dde65aa18` |
| 20 | section-6 | proposition-6.5, proposition-6.6 | 2 | 1 | 0 | 9 | `597c9e82516f` |
| 21 | section-7 | lemma-7.1 | 1 | 1 | 0 | 2 | `368ea719aecb` |
| 22 | section-7 | lemma-7.2 | 1 | 1 | 0 | 8 | `be24b4eb1f33` |
| 23 | section-7 | corollary-7.3 | 2 | 1 | 0 | 12 | `fee43001fa9f` |
| 24 | section-7, section-8 | proposition-8.1 | 1 | 3 | 0 | 4 | `a4a714b77923` |
| 25 | section-8 | theorem-8.2 | 1 | 4 | 0 | 3 | `ba08fd60c084` |
| 26 | section-8 | · | 0 | 1 | 0 | 3 | `78fc8df95175` |
| 27 | section-8, section-9 | proposition-9.1 | 1 | 2 | 0 | 3 | `2760f614b8d7` |
| 28 | section-9, section-10 | · | 0 | 2 | 0 | 2 | `a527a1aad229` |
| 29 | section-10 | · | 0 | 3 | 0 | 5 | `67d4f64f85a5` |
| 30 | section-10 | · | 0 | 1 | 0 | 4 | `b8369d5e0dec` |
| 31 | section-10, section-11 | · | 0 | 2 | 0 | 3 | `366ef22113a9` |
| 32 | section-11 | proposition-11.1, proposition-11.2 | 1 | 4 | 0 | 7 | `cc0c64f7cd32` |
| 33 | section-11 | · | 1 | 3 | 0 | 5 | `988a69efcf21` |
| 34 | section-11, section-12, appendix-a | · | 0 | 0 | 0 | 11 | `57ec1908d5d0` |
| 35 | appendix-a | proposition-A.1 | 1 | 3 | 0 | 6 | `ae11ce37c13c` |
| 36 | appendix-a | · | 0 | 6 | 0 | 6 | `1340e090840c` |
| 37 | appendix-a | · | 0 | 1 | 0 | 4 | `2d3fcafe2149` |
| 38 | appendix-a | · | 0 | 1 | 0 | 2 | `a8addbf1eefb` |
| 39 | appendix-b | theorem-B.1 | 1 | 3 | 0 | 2 | `19c3fb99a594` |
| 40 | appendix-b, contributions | · | 0 | 0 | 0 | 6 | `b2d37d2db3e6` |
| 41 | references | · | 0 | 0 | 0 | 25 | `1780a0c8bb42` |
| 42 | references | · | 0 | 0 | 0 | 11 | `48024f7fd7ac` |

## Two Geometries of Arithmetic Sign Classes: Grid overlaps, sharp inertia bounds and hidden prime factors

`/research/two-geometries` · `/research-data/work/two-geometries.json`

[Original PDF](../../public/publications/research-editions/two-geometries/paper.pdf) · [Full Markdown](../../public/publications/research-editions/two-geometries/article.md) · [Record index](../../public/research-data/work/two-geometries.json) · [Statement routes](../../public/research-data/reading/two-geometries.json)

PDF SHA-256 `c758d760d15f960c012b7b26a4a2e8ac171bc8ec5cc2de57979dcc83459b6658`

Markdown SHA-256 `8d13180fc25fe355aa47bf2f975846872c6c06039fdc1244ed796fd95c3587d9`

[Sheets](two-geometries.pages.json) · [Order](two-geometries.order.json) · [Labels](two-geometries.destinations.json) · [Formal passages](two-geometries.blocks.json) · [Proof targets](two-geometries.proofs.json) · [Tables](two-geometries.tables.json) · [Three editions](two-geometries.parity.json)

[Independent glyph, link and table comparison](../two-geometries/EDITION.md)

| Unit | Title | PDF | Expressions | Displays | Proofs | Links |
|---|---|---|---|---|---|---|
| `abstract` | Abstract | 1 | 13 | 0 | 0 | 0 |
| `section-1` | Introduction | 2 to 3 | 58 | 3 | 0 | 13 |
| `section-2` | Grids and local sign choices | 3 to 4 | 59 | 6 | 2 | 2 |
| `section-3` | The logarithmic distance and its signature | 5 to 6 | 54 | 8 | 3 | 5 |
| `section-4` | Four classes and eight classes | 6 to 8 | 112 | 8 | 2 | 10 |
| `section-5` | Sharp bounds for the two indices | 8 to 12 | 215 | 25 | 5 | 23 |
| `section-6` | Rank for logarithms of prime powers | 12 to 13 | 45 | 3 | 2 | 12 |
| `section-7` | The larger overlap on the full residue quotient | 14 to 18 | 205 | 23 | 4 | 19 |
| `section-8` | Two geometries on the same eight points | 18 to 19 | 85 | 3 | 1 | 7 |
| `section-9` | What the larger overlap can conceal | 20 to 21 | 73 | 3 | 2 | 3 |
| `appendix-a` | Exact checks of the examples and finite counts | 21 to 22 | 78 | 2 | 0 | 13 |
| `contributions` | Contributions | 23 | 2 | 0 | 0 | 2 |
| `references` | References | 23 | 0 | 0 | 0 | 6 |

### Physical pages for two-geometries

The last column gives the first twelve hexadecimal digits of the TeX sequence digest. The complete hashes are in the page ledger. The unit column names every chapter covering the sheet, including chapters continued from the previous page.

| PDF | Unit | Result anchors | Proofs | Displays | Images | PDF links | TeX digest |
|---|---|---|---|---|---|---|---|
| 1 | abstract | · | 0 | 0 | 0 | 26 | `d909becb9afe` |
| 2 | section-1 | · | 0 | 2 | 1 | 0 | `5629951a8659` |
| 3 | section-1, section-2 | theorem-1.1, definition-2.1 | 0 | 3 | 0 | 13 | `c53a501aa969` |
| 4 | section-2 | lemma-2.2, proposition-2.3 | 2 | 4 | 0 | 2 | `9fd16eacd4fd` |
| 5 | section-3 | proposition-3.1, lemma-3.2 | 2 | 3 | 1 | 3 | `c389456ff9b9` |
| 6 | section-3, section-4 | lemma-3.3 | 1 | 6 | 0 | 5 | `673f50f8e42e` |
| 7 | section-4 | theorem-4.1 | 1 | 4 | 0 | 5 | `9c1fe3e859c2` |
| 8 | section-4, section-5 | proposition-4.2, theorem-5.1, lemma-5.2 | 2 | 5 | 0 | 4 | `60e4fa789b26` |
| 9 | section-5 | lemma-5.3 | 1 | 6 | 0 | 3 | `7ce6e83697bb` |
| 10 | section-5 | lemma-5.4 | 1 | 9 | 0 | 4 | `9e43749d0b85` |
| 11 | section-5 | · | 1 | 5 | 1 | 13 | `3650449095fc` |
| 12 | section-5, section-6 | proposition-5.5, theorem-6.1 | 1 | 4 | 0 | 3 | `7a36b4fac80c` |
| 13 | section-6 | lemma-6.2 | 2 | 2 | 0 | 10 | `e9309568de2a` |
| 14 | section-7 | theorem-7.1 | 0 | 7 | 0 | 0 | `dce042aa0d45` |
| 15 | section-7 | lemma-7.2 | 1 | 6 | 0 | 1 | `9c552930ee27` |
| 16 | section-7 | lemma-7.3, lemma-7.4 | 2 | 5 | 0 | 7 | `1f5231192854` |
| 17 | section-7 | · | 1 | 4 | 0 | 10 | `09c2179e03c4` |
| 18 | section-7, section-8 | · | 0 | 2 | 0 | 4 | `90b94a555d47` |
| 19 | section-8 | proposition-8.1 | 1 | 2 | 1 | 4 | `28a67fecdaf9` |
| 20 | section-9 | proposition-9.1, proposition-9.2 | 2 | 3 | 0 | 2 | `9a8645b3d664` |
| 21 | section-9, appendix-a | · | 0 | 1 | 0 | 4 | `641347a5c2e6` |
| 22 | appendix-a | · | 0 | 1 | 0 | 10 | `6fc88de7ecd1` |
| 23 | contributions, references | · | 0 | 0 | 0 | 8 | `1525124a01f2` |

## Reflective Mathematics: Observation and Reconstruction in Arithmetic, Geometry and Spectral Theory

`/research/reflective-mathematics` · `/research-data/work/reflective-mathematics.json`

[Original PDF](../../public/publications/research-editions/reflective-mathematics/paper.pdf) · [Full Markdown](../../public/publications/research-editions/reflective-mathematics/article.md) · [Record index](../../public/research-data/work/reflective-mathematics.json) · [Statement routes](../../public/research-data/reading/reflective-mathematics.json)

PDF SHA-256 `85f273d407b9d83ed827b45909f2cca3ffe9448aa2831330ae1b265050b8940f`

Markdown SHA-256 `32869ef1cbf273cfc42bbe19135fd62012b527d854934ccef13c07d55357f475`

[Sheets](reflective-mathematics.pages.json) · [Order](reflective-mathematics.order.json) · [Labels](reflective-mathematics.destinations.json) · [Formal passages](reflective-mathematics.blocks.json) · [Proof targets](reflective-mathematics.proofs.json) · [Tables](reflective-mathematics.tables.json) · [Three editions](reflective-mathematics.parity.json) · [Print coordinates](reflective-mathematics.placement.json) · [Source changes](reflective-mathematics.replay.json)

[Chapter ranges, direct readings and proof stages](BOOK.md) · [Discussion openings and heading destinations](argument-review.json)

Graph revision `1f25b080f49d7cd512d24ee03aaab7773084daa21448e7b20a7cade87f9dc440`. Reader build `bQOhfrrPb8EuFd1fI6Uqk`.
