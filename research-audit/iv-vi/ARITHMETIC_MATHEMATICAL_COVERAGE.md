# Mathematical coverage of the three arithmetic editions

The independent checks found a reader counterpart for every extracted formula and every normalized prose token. The printed display labels match in order within each unit. The checks measure transcription and access. They cannot certify a theorem or establish that every glyph is visually identical.

| Evidence | IV · Three subspaces | V · Over the integers | VI · Integral images |
| --- | ---: | ---: | ---: |
| PDF pages | 52 | 3,480 | 117 |
| Reader units | 15 | 279 | 30 |
| Author TeX files visited, including main | 16 | 250 | 26 |
| Inline math | 1,712 | 163,649 | 6,019 |
| Displays | 149 | 10,601 | 192 |
| Math expressions | 1,861 | 174,250 | 6,211 |
| Expressions with reviewed custom math commands | 122 | 1,990 | 394 |
| Printed equation labels | 53 | 3,022 | 42 |
| Result blocks, including unnumbered statements | 42 | 992 | 58 |
| Manuscript proof blocks | 35 | 735 | 50 |
| Tables / figures | 2 / 4 | 103 / 10 | 8 / 6 |
| Bibliography entries | 25 | 157 | 55 |
| Matched prose tokens | 17,267 | 1,244,396 | 41,377 |
| Within-paper links in chapter fragments | 219 | 7,831 | 813 |

## Evidence and method

1. **Original manuscript.** The three website PDFs match the supplied files byte for byte. The publication metadata audit compares PDF and both ZIP digests to the local publication ledger. [Physical page map](pdf-map.json) records every chapter boundary and 1,932 result, proof and figure positions. The printed PDF controls pagination. Paper VI physical page 40, for instance, has printed folio 39. Printed references in the manuscript remain in the author's numbering.
2. **Author source.** [Independent formula scanner](compare.py) validates the source archive, recursively expands the main file's inputs and splits the resulting stream into abstract, sections, appendices, closing material and references. It compares ordered pairs of display mode and normalized TeX against the rendered MathML annotations. This distinguishes inline math from displays, including expressions inside captions and cells. The scan checks labels, reader links, empty formulas, unresolved markup and accessible SVG files. It expands all 279 compressed HTML and text pairs and reads the text indexes. [Formula results](formula-check.json) include source and reader digests by unit.
3. **Normalization.** The checker permits layout differences such as whitespace, four explicit horizontal spacing directives, array spacing, rule style, KaTeX aligned or gathered wrappers, line-number suppression and proof-end markers. It resolves references using the checked AUX labels. The Q1, J and X tags are checked against the separately displayed equation number. All other explicit tags remain in the formula. Signs, indices, exponents, operators, arguments, scripts, accents, arrays and matrix entries must survive in order. The check compares TeX tokens as strings after these operations. This check compares macro calls and uses the converter’s AUX values. A link to an existing but unintended target could pass. The separate [rendering replay](render-check.mjs) uses a hand-transcribed list of mathematical commands from the three preambles and the installed KaTeX engine. After the same known tall-delimiter SVG correction, all 182,322 expressions reproduced the stored HTML and MathML, including the [2,506 expressions with custom commands](render-check.json). This count is independent of the 2,506 local equation tags in V. The replay tests the macro configuration and output, with the same renderer and its limitations. It does not implement an independent TeX engine.
4. **Independent manuscript checks.** [PDF comparison](pdf_check.py) aligns headings and physical labels, validates table shape and counts, counts list items and checks bibliography keys and order and projects the prose on both sides to alphabetic tokens. See [limits and extraction detail](pdf.md), including raw PDF text diagnostics. All 1,303,040 normalized author tokens matched in order. This projection excludes short words, digits, punctuation, code and accents. No manuscript footnote commands appeared in the chapter bodies. Title material and the printed contents are represented by publication records and linked contents. The original PDF retains the typeset front matter. TikZ lettering is part of the vector drawings and excluded from the inline counts.
5. **Labels and structure.** A display can have zero, one or several labels. V has 516 numbered lines and 2,506 local tags. VI has 38 numbered lines, including three named tags, plus four star tags. Each is counted once. The [unit ledger](pdf-comparison.json) lists physical pages, the label and its display anchor. V has 768 numbered results including the three remarks, plus 224 unnumbered result blocks. Its 735 proof openings comprise 717 formal environments and 18 prose proofs. The graph carries six additional proposed proof locators in V, which are counted separately. Editorial links describe a reading of the work and do not establish logical dependence.
6. **Delivery.** [Combined ledger](ARITHMETIC_MATHEMATICAL_COVERAGE.json) joins independent records with the served HTML and Chromium checks. [Reconciliation](coverage.mjs) cross-checks the saved chapter fragment SHA-256 in the source, conversion, transport and browser ledgers. Transport verifies the complete fragment occurs in the served body. The browser ledger hashes the input fragment on disk and measures the DOM math count and layout independently at desktop and phone widths. The no-script browser check inspects the DOM, contents, previous and next links, scrolling and layout. See [visual review](ARITHMETIC_VISUAL_REVIEW.md) for sample selection and [verification](ARITHMETIC_VERIFICATION.md) for execution results.

## Script alphabet in V

The source provides `\mathscr` as a fallback to `\mathcal`. The PDF uses Latin Modern Math Symbols for the domain letter on physical page 90. KaTeX natively supports a different script face. The monograph stylesheet now uses the calligraphic font for that class. This preserves the author’s TeX and script MathML. The [replay](render-check.json) counted 61 script commands in 11 units. Exact italic corrections and type metrics can differ from TeX.

## Interpretation

No substantive source-level mathematical error was established by this audit. The demonstrated errors involved the website, including the prime-return obstruction calculation and a misidentified reconstruction example. [Finite checks](labs.md) reproduce the interactive examples independently. A finite grid cannot prove a general statement. A matching annotation can coexist with a renderer error. Complete visual inspection of every formula, independent reproduction of the research archives and peer review remain separate work.
