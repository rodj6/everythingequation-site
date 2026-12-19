# Maintaining the arithmetic readers

Papers IV–VI use the [author-TeX pipeline](../RESEARCH_INTEGRATION_MANUAL.md#paper-iv-v-and-vi-conversion). Compare their physical PDF destinations and structured HTML with the [independent coverage checks](iv-vi/pdf.md). The original three publications below have a different format.

## Papers I–III

The [deposit checks](arithmetic-publications.md) identify the exact PDFs. All three deposits have a PDF only. The formulas in the reading editions use the original vector outlines, with each full printed page also available. The separately written chapter introductions are editorial material. A positional transcription helps search and selection but can misorder limits, exponents, fraction bars and adjacent columns. For a quotation or computation, inspect the printed formula. Only a display labelled “Checked LaTeX” has a manually transcribed, reviewed TeX alternative. None of this certifies a mathematical result.

| Edition ID | Pages | Chapters | Numbered statements | Printed equation labels | Checked displays | Positional displays |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| sequence-fields | 102 | 26 | 99 | 34 | 5 | 267 |
| measured-subspaces | 163 | 22 | 190 | 34 | 4 | 708 |
| fixed-prime | 58 | 17 | 53 | 89 | 25 | 226 |

One display can have two equation labels, or none. In Paper I the PDF names AMS.9 and equation.12.1 identify the same printed label (J). The equation index includes the explicit lettered tags. The statement index uses the printed bold heading as its position, since some internal PDF links land in the previous paragraph or on the preceding page.

## Rebuild from the published versions

Work at the site root with Python 3.12, PyMuPDF and fontTools. The last conversion used PyMuPDF 2.2 and fontTools 4.69.1. The local PDFs belong under `public/publications/research-editions/`, named for the edition IDs above. Keep the audit files and scripts outside `public`.

```sh
python scripts/convert-arithmetic-pdfs.py
python research-audit/pdf-numbers.py --write
python research-audit/pdf-numbers.py
python scripts/audit-arithmetic-pdfs.py
node research-audit/arithmetic-metadata.mjs --source
```

The first command regenerates all three readers in sequence. To regenerate one, append its edition ID to that command. Run one conversion at a time because the vector ledger is shared. The converter requires the pinned PDF hashes. The second command refreshes the equation map for all five PDF-based readers. For verification without a conversion, omit the first two commands. The ink audit updates each local `ink-audit.json`.

- Edit titles and leads in `scripts/arithmetic-introductions.json`. Keep IDs and chapter slugs stable. In Paper II several long sections split at existing subsection headings.
- The converter holds page geometry, table rows, diagram descriptions and the `REVIEWED` TeX dictionary. A key such as `0005-15` is the printed page and block in that particular edition. Verify every keyed passage again when a deposit or layout changes.
- For each edition, inspect `research-audit/<id>/coverage.json`, `source-map.json`, `statements.json` and `ink-audit.json`. The ink audit checks page paint operations and glyph outlines against a fresh PDF rendering, compares chapter checksums and checks the viewport of every formula. It cannot determine whether every symbol is grouped correctly. Inspect complex displays and inline formulas in the browser.
- Complete the site's normal graph, metadata and build workflow after any content change. Run `python research-audit/arithmetic-headings.py` against the regenerated graph to cross-check printed statement and proof openings, then the full browser and release checks.
