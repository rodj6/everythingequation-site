# Independent review of the discovery export

Run the following command at the site root after generating the research data.

~~~sh
node research-audit/graph-quality.mjs
~~~

This read-only check reads the static files independently of the generator. It verifies manifest file hashes, JSONL counts, unique identifiers, supersession chains, paper and section identities, published versions, PDF transcription notices, and local chapter anchors in the new reading editions. It compares the text and version cited by each relationship with the underlying record. It also checks that each paper's targeted downloads contain the same records, text and relationships as the complete export, including incoming connections from other papers. Integrity failures give a nonzero exit code. The remaining counts are review prompts. A zero exit code gives no assurance of mathematical validity or complete extraction.

## Scope of this review

The collection includes 199 sources and 6,297 sections. There are 105 current sources, 85 historical sources and nine superseded editions. The source list contains 162 distinct primary DOIs. All nine supersession chains terminate in an available source. Six historical or current site copies differ from their deposited PDFs. The comparison warnings identify which edition was used.

The PDF warning travels with the source, section and derived record. For each of the two new PDF editions, the script checks each declared statement position against the index. This detected a misplaced radical between the words “Theorem” and “8.23” in section 8.6 of the observable completion paper. The corrected heading and proof link are present in the reviewed export.

### Snapshot

Reviewed export revision `e6666ea5202b123537f83825f0cca5e2b1a05f9b94b7f689793c308400d24bef`. The script reported zero integrity failures.

| Measure | Observed |
| --- | --- |
| Files checked against manifest | 1,018 |
| Individual mathematical and contextual records | 26,152 |
| Result records | 5,562, including 4,534 passages requiring boundary checks |
| Proof passages | 4,676, with 4,110 identified targets |
| Connection rows | 4,578 provenance links, 1,711 source references and 9,535 proposals |
| Candidate research opportunities | 39 proposals, all drawing only on current sources |
| Anchored record links checked in the new editions | 2,005 across 96 chapter files |
| Statement offsets checked in the two new PDF transcripts | 94 of 94 |
| Transcription warnings checked | 108 sources, 5,303 sections and 15,022 derived records |
| Repeated result labels for review | 103 groups, 64 from PDF text and 39 from vector transcripts |
| Result passages with control pictures | 14 across Yang–Mills and three technical companions |
| New PDF result passages matching the radical warning pattern | 0 after correction of 13 flagged passages |

The heading-only, truncated-number, bibliography and already-resolved problem screens found no further examples matching their test patterns. Each screen tests a narrow pattern. The counts above describe retrieved passages and relationships, including historical versions. They cannot be read as counts of independently established theorems or complete proofs.

## What was checked by hand

* In the first export, a line starting with “Lemma 9.5, …” could produce a record numbered 9. There were 111 such truncated labels across the older PDF and vector editions. The corrected parser rejects these references. It also excludes many ordinary continuations such as “Theorem 20.65 fails.”
* The original proof matcher could mistake a theorem cited in a proof for the theorem being proved. In the observable completion paper, the proof following Proposition 8.2 cites Theorem 8.1(a) in its first sentence. The updated index attaches it to Proposition 8.2. I checked the order of proofs and statements throughout the two new PDF editions. The three steps of the Faraday proof in section 6 and the extra proof of part (ii) in section 8.7 of the observable completion paper remain in the text. They have no separate inferred parent. An unlinked proof need not indicate a missing passage.
* The pooled-ratio comparison connects spectral profiles, Proposition 7.1 and Theorem 7.2, to canonical minimal source completion, Proposition 8.1. It asks which extra response measurements could separate a collision. Recovering a rate multiset still leaves eigenvectors and a microscopic realisation undetermined. The proposal states that limitation. Likewise, two identical displayed jump-rate formulas in the quantum papers give a useful retrieval clue. Equal strings cannot establish equivalent hypotheses, models or applications.
* The two internal Riemann Hypothesis editions have distinct DOIs and different provenance. The referee-checking reconstruction and the museum account should be cited by version. The museum account expressly records its under-review status. A graph citation from its proof index describes a manuscript reference. Independent endorsement would require a separate review.
* The 18 programme targets and the explanatory guides are separate from manuscripts. To reuse a mathematical statement, follow its manuscript link and confirm the cited version.

## Limits relevant to reuse

Treat a passage marked «passage-check-boundaries» as an entry point into the source. An archived statement or proof can extend beyond the indicated physical page. A repeated label can refer to the original result, a later use of it, a table entry or a restatement. The repeated-label count groups by paper, kind and number. It does not measure the number of false results. Resolve the exact occurrence before citing it. Passage-matched problems, obstructions and proposed hypothesis splits also need contextual review. A reference title can contain “no-go theorem”, and the phrase “open problem” can occur in an account of its resolution.

For a PDF-derived record use the linked typesetting to check matrices, radicals, fractions, summation limits and accents. The first positional transcripts interleaved matrix entries on page 17 of the observable completion paper and mishandled a radical denominator in Faraday equation (2.15). I confirmed that both were replaced with explicit LaTeX, along with the d-wave estimate in Faraday equation (6.8). The audit reports one recognisable radical pattern as a screening test. Other errors can go undetected. In earlier vector editions, control pictures flag unreadable source glyphs on purpose. They must never be interpreted as mathematical operators. See also the independent [author-source comparison](editorial-audit.md) and [retrospective inventory](retrospective-sources.md).
