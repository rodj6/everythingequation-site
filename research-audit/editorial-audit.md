# Independent reading-edition audit

The check covers the eight new publications with author TeX available. The source PDFs are the authority. The JSON file named for each paper records the digest of the reviewed PDF, TeX and each HTML chapter. A change to those files requires a fresh audit.

| Edition | PDF pages | Chapters | MathML expressions | Numbered equations | Result or remark blocks | Proofs | Tables | Bibliography entries |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Covariance bounds | 16 | 12 | 730 | 22 | 15 | 15 | 1 | 7 |
| Envariance | 15 | 11 | 706 | 19 | 12 | 12 | 0 | 16 |
| Bistochastic dilations | 15 | 12 | 766 | 16 | 16 | 14 | 2 | 13 |
| Outcome counts | 16 | 11 | 593 | 17 | 13 | 15 | 0 | 15 |
| Paths and records | 15 | 11 | 547 | 27 | 11 | 11 | 0 | 13 |
| Genus-two quintic | 18 | 12 | 877 | 7 | 8 | 7 | 3 | 8 |
| Spherical BRST | 43 | 13 | 2,282 | 118 | 35 | 22 | 3 | 36 |
| Unsharpness | 15 | 13 | 582 | 23 | 10 | 10 | 2 | 11 |
| **Total** | **153** | **95** | **7,083** | **249** | **120** | **106** | **11** | **119** |

## Evidence

The auxiliary script `research-audit/editorial-audit.py` runs from the site root with Python, PyMuPDF and lxml. It uses local recompiled copies under `tmp/pdfs/<id>`, prepared separately. It does not run TeX. The source in each temporary build matches the public TeX byte for byte. For a clean checkout, regenerate temporary builds in an isolated work area after reviewing the TeX and bibliographic packages. Keep local builds out of public resources.

1. Every page in the original PDF and its recompiled counterpart was rendered in grayscale at 96 dpi. None of the render hashes were identical. On seven manuscripts, every page has the same ordered glyph sequence after compatibility and whitespace normalisation. Spherical BRST has 29 matching pages out of 43 under that check. Its continuous text matches across pages after removing running heads, page numbers, ASCII hyphens, accent variation and literal underscore differences. The differences inspected include reflow across pages 11–13 and 17–18 and different font encoding for accents, the receipt path on page 26 and a DOI on page 42. The web text preserves the underscores. Mathematical minus signs remain part of the comparison.
2. An independent lexer walked the mathematics of the author files, including the compiled bibliographies. For each expression it checked display versus inline mode, the semantic MathML tree and the ordered TeX tokens of the annotation. Label placement, equation references, alignment environments and formatting commands are normalised. Explicit grouping, exponents, subscripts, operators and signs are retained. All 7,083 annotations matched. This test addresses transcription. It cannot prove correct browser layout or mathematical validity.
3. Each numbered result or remark corresponds to a heading in the PDF text. All 249 equation numbers occur in order among the right-margin references in the corresponding PDF. The 226 result, remark and proof bodies were compared separately for prose loss and changes in word order. Ordered words survived and all 440 source labels appear in the web text. The 862 internal chapter and anchor links resolve within the HTML. Bibliography keys and order match. The counts include 93 enumerated items and 341 table cells. Prose comparisons omit typesetting macros and repeated printed headers and allow editorial introductions.
4. Side-by-side inspection of the published figures and generated SVGs covered the schedule diagram on page 4 of Bistochastic Dilations, the two sign-correlation curves on page 2 of Paths and Records and the four-light detector on page 7 of Unsharpness. Labels and curves remain present. Page checks also covered the block inverse in covariance Eq. (2.1), the exact support criterion in Envariance Theorem 2.1, the outcome block matrix and partial commutativity in Outcome Counts §2, the ten reduced orders at 1597 in Quintic §8, the signs in the cubic amplitude of Spherical BRST Eq. (6.10), and the scope and disclosure material on page 39. The original HTML generation discarded the C prefix from the standing assumptions in Spherical BRST Appendix A. That was reported and corrected. The web edition now identifies them as (C1), (C2) and so on.

## Limits

The JSON ledger’s source lines are relative to the beginning of the abstract in the body processed by the audit script. The bibliography, where compiled separately, follows that body. Numbers in the expression ledger are ordinals within a chapter. The indexer's individual statement and proof associations require separate checking. Mathematical display checks on selected pages do not constitute visual review of every expression in a browser. No assertion is made here about the truth of the underlying theorems or independent execution of any published computational proof.

The two editions based on PDF transcriptions require separate assessment and are outside this audit.

