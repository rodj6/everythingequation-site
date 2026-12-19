# Printed manuscripts and reader text

[Physical page map](pdf-map.json) · [Unit comparisons](pdf-comparison.json) · [Page extraction](pdf_ledger.py) · [Independent comparison](pdf_check.py)

## What changed

The original PDFs matched the three files in `New Papers` exactly. The web editions had incorrect source locations. Paper VI has a separate title leaf. Its abstract appears on physical page 2, Section 1 on page 4, and the references on pages 114–117. Every VI reader start and all 114 result, proof and figure locations needed correction. Paper V had 252 inaccurate locations for individual blocks. Chapter ranges across all three editions included the following chapter’s first page even when it began on a fresh page. Six ends in IV, 66 in V and seven in VI needed shortening after accounting for the cover.

The converter now reads the measured physical page map. The map records the first and last page containing each chapter and the printed location of each recognized result, proof and figure. Shared pages belong to both adjacent chapters where appropriate. A floating diagram belongs to the reader chapter that supplied it, even if typeset on an adjoining chapter’s page. For example, the third diagram in IV floats to page 22.

Section 12 of Paper V also had a nested list whose inner bullets were being counted as outer steps. The corrected conversion preserves all ten list items there. Paper VI had an automatically generated second label beside manually tagged formulas including Q1. On the printed page Q1 appears once, beside the moving quotient inequality on page 40. The checker now rejects a simultaneous KaTeX tag and generated equation label in the same display.

## Independent checks

| Check | IV | V | VI |
| --- | ---: | ---: | ---: |
| Physical pages extracted | 52 | 3,480 | 117 |
| Units from the abstract to the bibliography | 15 | 279 | 30 |
| Numbered subsections in PDF bookmark order | 39 | 1,414 | 33 |
| Unnumbered subsubsections | 0 | 1,976 | 0 |
| Paragraph headings | 1 | 617 | 21 |
| Result blocks, including unnumbered claims | 42 | 992 | 58 |
| Proof blocks | 35 | 735 | 50 |
| Physical locations for results, proofs and figures | 81 | 1,737 | 114 |
| Printed display labels in chapter order | 53 | 3,022 | 42 |
| Figures with caption, nonempty alternative text and asset | 4 | 10 | 6 |
| Semantic tables | 2 | 103 | 8 |
| Table rows including headers | 16 | 478 | 90 |
| Table cells | 32 | 1,888 | 303 |
| List items | 25 | 185 | 56 |
| Bibliography keys and printed reference numbers | 25 | 157 | 55 |
| Normalized TeX prose tokens aligned in order | 17,267 | 1,244,396 | 41,377 |

Paper V has 40 numbered sections and 236 appendices plus its abstract, contributions and references. Its printed contents occupy pages 2–8. The reader uses chapter navigation for these contents. The numbered sections start on physical page 9. Contributions end on page 3,472, followed by references on pages 3,473–3,480. The check verified every chapter boundary, including all appendices. The standalone title sheet and printed contents layouts remain available in the original files.

The comparison uses the supplied PDF bytes, the catalogue digest, the public source archive and the live reader assets. PyMuPDF extracts page lines and font information. The script locates section numbers or headings at the left margin, compares the printed result and proof sequence with the reader, and pairs numbered figures by caption order. Right-margin display labels are compared in order per chapter, including repeated local tags. V has 516 automatic labels and 2,506 manual tags. VI has 38 labels in numbered environments and four additional star tags. The comparison records the physical page and web display anchor for each label. A display can carry more than one label.

A visual check of the printed text resolved six inline references ending at the right margin on IV page 25 and V pages 1,034, 1,543, 1,897, 2,336 and 2,352. The extraction code identifies these by page and phrase. V page 1,053 also has a printed label (2) touching the preceding punctuation in the text extraction. A rendered crop confirmed it is a genuine label. These rules depend on the layout of these particular publications.

TeX inputs are expanded in source order without executing any archive code. Structural checks count heading types, compare the expected cell count of each row with the corresponding reader table, and verify citation keys and printed bibliography numbering. A separate prose check removes math, TikZ, layout instructions and internal identifiers. It removes KaTeX and editorial leads from the reader DOM, adds the chapter title and aligns lowercase alphabetic words of three or more letters after stripping combining marks. All 1,303,040 such source tokens align in order within their units. The remaining reader words match the expected counts of generated labels such as theorem names, default proof headings, figure labels and expanded archive links.

## Limits and reproduction

The prose comparison excludes punctuation, case, accents, numbers, short words, code and formulas. It cannot certify every symbol or the mathematical validity of any claim. The raw PDF text alignment is diagnostic. It retains the printed mathematics, diagram labels and floats while the HTML comparison side excludes math. In IV it aligned 17,312 of 17,765 words, in V 1,245,237 of 1,282,575, and in VI 41,371 of 43,445. The normalized TeX comparison, physical labels, page positions, table dimensions and the separate [formula comparison](formula-check.json) address different parts of that extraction ambiguity. Matching figure counts and assets does not establish pixel equality of every diagram.

Run the following from the site root with Python 3.12, PyMuPDF and lxml. Place the three original files in the sibling `New Papers` directory. Python assertions must be enabled.

```powershell
python -B research-audit/iv-vi/pdf_check.py
```

This also recomputes and verifies the page map. The command writes the unit report and exits unsuccessfully on a structural difference, missing prose token, unexpected generated label or drift in the map. For repeated local iterations, `--cache` stores PDF line data and reader text in the operating system's temporary directory, keyed by the original PDF or HTML digest. The verification run reused those local extractions after inspecting every page. Run without that option for a fresh extraction.

Only after inspecting an intentional source change, use `python -B research-audit/iv-vi/pdf_ledger.py --write-map` to refresh the converter input. Review the changes against the manuscript, regenerate the editions, and run the full comparison again. A new edition or page design may require a different adapter.
