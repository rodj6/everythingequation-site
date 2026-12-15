# PDF-only editions

15 December 2026. Both deposited manuscripts are available as PDFs with verification archives. The checked supplements did not include manuscript TeX. Publication digests, licence and version evidence are in new-metadata.md.

| Check | Faraday | Observable Completion |
| --- | ---: | ---: |
| Printed pages | 43 | 193 |
| Web chapters | 13 | 24 |
| Retained source spans | 41,510 | 182,039 |
| Transcript blocks matched by SHA-256 and order | 705 | 3,222 |
| Original named destinations resolved | 320 | 1,037 |
| Distinct hyperlink targets reconciled | 160 | 431 |
| Vector symbols | 2,559 | 12,753 |
| Additional contiguous printed regions | 1 | 31 |
| Native negation marks reconciled | 47 | 86 |
| Tables | 5 | 27 |
| Data rows | 35 | 153 |
| Checked display transcriptions | 7 | 22 |

## Source comparisons

The article maintains separately addressable printed pages, typeset formula and table fragments, and searchable text. The mathematical transcription is positional except for explicitly checked displays. The digest tests compare the transcripts against the conversion ledger. They cannot certify that every fraction or stacked expression is mathematically faithful.

Checked mathematical expressions are in each edition's checked-math.json, tied to the deposited PDF checksum and page coordinates. These are reconstructions from the printed notation. The conversion also restores overlines over normalized effects and the effect cone where matched with their original PDF rules. All 32 tables have source-specific row baselines and column gutters. The audit checks the table shape, populated cells and row anchors. The original table vector remains available alongside its extracted table.

The source comparisons included Faraday (2.15), (6.6)–(6.8), the Observable Completion block resolvent and full null space in Theorem 3.3, both sets of matrices in Theorem 5.2, the closure bars in Theorem 6.7 and OP4, the golden-angle bound (8.31), and the radical in Theorem 8.23. The latter was initially assigned to the preceding theorem label and prevented statement recognition. The printed page placed the radical over a fraction in the following line. The corrected block preserves the number and the proof link.

An additional review compared PDF crops for the malformed radical pattern in 35 affected pages, including all 13 result passages flagged during independent inspection. The corrections cover the printed numerators, radicands and grouping, including the normalization by the square root of 377 on page 114 and the gate alphabet on page 128. The adapter records the exact positional sequences for reproducibility. The audit now fails if the same malformed denominator pattern recurs.

## Consolidated formula panels

Fourteen further displays were reconstructed from the source and compared with the printed page. These include Faraday equations (2.4), (6.11) and (6.12), and Observable Completion pages 60, 66, 69, 79, 117, 129, 136, 138, 140, 156 and 164. The calculation of the pooled bounds on pages 140 and 156 includes the intervening words, sums, normalization factors, quantifiers and powers. The chapter reader keeps all original source-block anchors, including aliases where fragments were reunited. The 29 checked LaTeX expressions parsed with KaTeX. Neither a syntactic check nor a visual comparison certifies the argument.

The updated conversion was tested on all 13 changed pages in a private temporary folder. Their vector files matched the resulting site assets byte-for-byte. Earlier evidence is preserved under filenames ending in -before-panels. See vector-review.md for the complete PDF outline comparison. Positional text in the other 749 display blocks is still subject to review. The complete source page remains available when a positional reading is ambiguous.

## Native display for split expressions

Thirty-two printed regions on 30 pages now present their original lines together in the default reading view. These include the detached coefficients, scripts, matrix entries, density and dimension formula recorded in vector-review.md. The conversion uses the original page symbol and a crop whose boundary was checked against the native outlines. The underlying 117 text blocks remain in labelled disclosures with all anchors and links. The searchable positional text and Markdown can still separate symbols. The original typesetting in the default view and page expansion takes precedence for those expressions. This display change leaves the number of checked LaTeX transcriptions unchanged.

The final script checks exercise the original named destinations, equation mappings, vector geometry, chapter text and browser fragments. The baseline source-map-before-windows.json files preserve earlier chapter hashes. The additional comparisons and commands are documented in vector-review.md.

## Reproduction and limits

From the site root use Python with PyMuPDF and fontTools. Run `python scripts/convert-research-pdfs.py` to regenerate both complete editions, or pass one of the two publication IDs. Then run `python scripts/audit-research-pdfs.py`. Compare the new coverage and individual source maps before reviewing the graph and release checklist. A changed PDF requires new mappings and fresh comparison. No mathematical theorem is independently certified by this transcription review.
