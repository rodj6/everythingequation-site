# What improved in retrieval?

[Audit](README.md) · [Frozen harness](benchmark.mjs) · [Before](benchmark-before.json) · [After](benchmark-after.json) · [Independent HTTP exercise](BLIND.md) · [Part costs](trail-check.json)

## Design

The benchmark was executed before edits to the matcher. The script SHA-256 was `69ee787026a89a375492ae28a7d6ee5ab9e7f1d166d30dee67af7bc1d2f280c6` on both runs. Each case uses an exact target and unordered source set against the published queue. The JSON preserves the source text digests, versions and fragment URLs. Ranks start at one, first in the entire queue and then after filtering to the target. A dash means absence. The second suite tests whether a complete logical branch can be obtained under controlled changes. It does not certify the truth of a source.

The first ten cases include familiar positives, a deliberately reversed implication, an incomplete application, different vocabulary and repeated formulas. The last four were set aside for the final comparison. They were known to the authors of the editorial mappings. They test retrieval after integration, with no claim of out-of-sample predictive accuracy. The independent blind exercise starts from HTTP without the answer key. For replay, use `node research-audit/cross-domain-discovery/benchmark.mjs before` against the preserved site with this same script and `after` against the release. The command resolves inputs from its working directory and writes beside the script. Preserve the original output before replay.

| Query or control | Before global / local | After global / local | Interpretation |
|---|---:|---:|---|
| Signed degree → transgression | 1 / 1 | 1 / 1 | Retained |
| Projected observability → moments | 18 / 1 | 21 / 3 | Still present, two additional comparisons for this target precede it |
| Stabilized record → matched ternary cuts | — | 39 / 1 | Joint comparison, recovery remains open |
| Local agreement → finite decision loss | — | 28 / 1 | Conditional example |
| Word equivalence → all-word cone decision, alone | — | — | Correctly needs a second source for cone closure. A related joint result is at 11, with the additional source, outside the exact criterion |
| Repeated Bell rates, pilot → monograph | 54 / 1 | — | Same caption and same formula |
| Repeated Bell rates, hybrid → monograph | 55 / 2 | — | Same limitation |
| Repeated Bell rates, pilot → hybrid | 56 / 1 | — | Same limitation |
| Moments → identify a POVM on all states | — | — | The reverse of the useful construction fails |
| Fixed geometry missing | 40 / 1 | 46 / 1 | Retained as a partial trace |
| Degree and transgression → H.4 | 2 / 1 | 2 / 1 | Reserved chain |
| Pair-sum probes plus PSD stability → moment matrices | — | 5 / 1 | Reserved joint comparison |
| Coincidences → moments | — | 9 / 2 | Reserved mapping |
| Phase reflection and calibrated separation | 10 / 1 | 13 / 1 | Reserved comparison |

The exact positive cases went from five of ten to nine of ten, counting the explicitly partial trace. The three formula pairs were genuine syntactic matches. All use the identical rate formula under the caption “Finite-graph Bell existence through nodes”. No change-of-variables investigation was supported by repetition alone. Those were the only removals. Original texts and earlier audit evidence remain available. Of 56 old IDs, 53 survived byte-for-byte. Scores still order the reading list, with IDs breaking ties. Rank shifts reflect additions and do not indicate diminished mathematical value. The clipped list is unsuited to corpus-wide precision or recall estimates.

The sixteen controlled cases improved from eleven to sixteen passing. A provisionally labelled theorem, an unresolved result, a question, a conjecture and an assumption could supply a predicate in malformed inputs before the fix. No such use was established in the old public queue. The reversal, missing premise, incompatible witness, cycle, archive, rejection and photographic-image cases remain negative. The [fixtures](../../scripts/research/trails.test.mjs) also check simultaneous choices across different predicates. An early overcorrection blocked an open question as a recipient. The original regression test caught it. The final test preserves both roles.

## Cost and selection effects

The full discovery array grew from 114,352 to 131,359 bytes. A new visitor can request a 27,950-byte [question index](http://127.0.0.1:3227/research-data/trails.json), then 5,570–10,074 bytes for a new comparison, before fetching only the cited record and text parts. This bypasses the 4,159,034-byte Paper V work index and 52,870,048-byte corpus stream for already selected leads. These are decoded sizes. An open work search still incurs the work index. A chapter fragment can itself be substantial.

The [independent check](trail-check.mjs) recomputed the exact relationship part numbers for 41,792 records. For Paper V a request for all six relationship parts used 1,456,063 bytes. Selecting just the relevant parts averages 43,279 bytes over its 12,845 summaries, with median zero, 95th percentile 279,809 and maximum 1,176,409. Zero means no link, not no mathematical content. Proposition 19.3 needs 279,662. These figures exclude the record itself, rendering and HTTP headers.

The [coverage matrix](COVERAGE_BEFORE_AFTER.json) records exact reverse, oldest and newest order tests. Removing V alone loses its two leads and no unrelated lead. Removing IV–VI leaves 53, and removing all six leaves 38. Case folding gives 25 domains in the corpus. Multi-domain proposals rose from 18 to 24. A different count results from treating spelling variants as distinct. Raw strings are retained. Terminology still matters, especially unmarked TeX, quantifiers and negative statements.

The private screen is a separate retrieval aid. The first pass produced 186 method/context pairs, 169 from broad fibre language. A188.6 used pairwise sums of slopes, not norm probes. Haar-critical 19.1 used a change of measure without the required centred perturbation. Line wrapping created a false local theorem in a Museum citation. Narrower phrases, omitting loose passage matches, protecting parallel text and two corrected classifications left 139 pairs, including 128 fibre comparisons. This is still a noisy queue for human reading, never evidence of 139 valid transfers. Neither the screen nor the six editorial rules constitute autonomous general theorem discovery.

## Cold browser and independent retrieval

With a fresh browser at [Proposition 19.3](http://127.0.0.1:3227/discovery?paper=common-arithmetic-integers&record=common-arithmetic-integers%3Aproposition%3A19.3#index), the [before trace](ui-cost-before.json) and [after trace](ui-cost-after.json) give the following result. We excluded hosted analytics on both runs.

| Same selected record | Before | After |
|---|---:|---:|
| Relationship parts | 6 | 1 |
| Research JSON requests | 8 | 3 |
| Encoded JSON body bytes | 552,064 | 392,187 |
| All requests | 33 | 28 |
| All encoded body bytes | 1,009,140 | 836,032 |
| All decoded body bytes | 7,235,758 | 6,126,603 |

This is a 29% reduction in encoded research JSON on this particular path. It still reads the entire summary index when entering through work search. A question-specific JSON path can bypass it. Refer to the [UI report](ui-review.md) for viewport, markup and timing limitations.

The [blind investigator](BLIND.md) received the server address and the questions, without private filenames, target record IDs or a solution key. Starting at [the public AI index](http://127.0.0.1:3227/llms.txt), they used HTTP GET only, including the chapters. Four proposals answered parts of three investigations covering tensor witnesses, finite words and identifiability from moments. The investigator distinguished manuscript text, editorial questions, AI origin, provisional proof locators and drawings. All 11 passage and nine proof targets were present. The eight PDF files matched the index, including four hashes supplied directly on trails. The [request log](blind.json) retains the actual path, reason, status, bytes and hashes.

The 29 requests all returned 200. They used 14,685,291 decoded bytes including PDFs. The first index took 358,078 bytes. The bibliography cost an extra 349,806 bytes when the MIME-based client skipped `application/octet-stream`. Read `.jsonl` as UTF-8 line by line or use the ordinary JSON catalogue. The successful retry remains in the total. This is one independent local exercise and an inspectable [replay](blind.mjs). A third-party crawler still has to reach the production host, choose these links, allow the content types, budget for the responses and check what it reads. The exercise cannot measure those decisions, establish indexing by any provider or certify mathematical truth.
