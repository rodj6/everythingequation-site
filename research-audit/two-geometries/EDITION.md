# Reading edition of Two Geometries of Arithmetic Sign Classes

Jeremy Rodgers, *Grid overlaps, sharp inertia bounds and hidden prime factors*. [DOI 10.5281/zenodo.25431696](https://doi.org/10.5281/zenodo.25431696). The [unchanged PDF](../../public/publications/research-editions/two-geometries/paper.pdf) is the authority. SHA-256 `c758d760d15f960c012b7b26a4a2e8ac171bc8ec5cc2de57979dcc83459b6658`.

## How to read the evidence

The checked source available for this edition was the 23-page PDF. [edition.txt](edition.txt) is a website transcription, including newly typeset mathematics. It is separate from author-supplied TeX. The four diagrams come from the PDF paths. Each diagram keeps the printed caption and has a text alternative. The seven tables are native HTML with row and column headings. The four Python filenames in Appendix A reproduce references in the paper. They do not designate downloadable author programs in this edition.

The reader presents the title, author, DOI and contents in its own interface. The thirteen units then carry the complete abstract, nine sections, Appendix A, Contributions and References. Page headers, footers, line-break hyphenation, text flow, proof marks, table rules and the positions of equation numbers use web conventions. The numbering and relative order of source passages are preserved. Section, proof, equation, figure, table and reference links are relative to `/research/two-geometries/`. Numerical controls and editorial interpretation belong to the Observatory feature.

[The comparison ledger](pdf-comparison.json) binds the PDF, transcription, HTML, Markdown and four SVGs to hashes. Its `pages` entries enumerate every paragraph, display, source page continuation, formal block, figure, table, subsection and bibliography entry by chapter and anchor. Reconstruct each locator as `/research/two-geometries/{slug}#{anchor}`. An outer `display-*` and inner `eq-*` identify one expression. Printed labels have a separate ordered list in `units`. [The coverage check](source-coverage.json) pairs formal arguments with statements and independently joins the PDF destinations to the reader, including all 35 numbered equations and all 23 formal headings.

| Pages | Reader location | Comparison points |
| --- | --- | --- |
| 1 | abstract and reader contents | Both distances, bound, two separate sharpness claims, scope of the positive powers |
| 2–3 | section-1 | The 210 comparison, Figure 1 at 15, record inversion, Theorem 1.1 and its derivation from later results, references to the Signs investigation |
| 3–4 | section-2 | The overlap definition, metrics and exact orbit rule, singleton and inactive factors, optional arbitrary positive weights |
| 5–6 | section-3 | Four-point witness and Figure 2, double centring, signed realisation, character formula and coordinate identity |
| 6–8 | section-4 | Two tables for 210 and 330, midpoint test, balanced and dominated cases, boundary and both pair formulas |
| 8–12 | section-5 | Positive bound, double flips, quartets, fixed-index argument in two cases, Figure 3, completion and separate sharpness constructions |
| 12–13 | section-6 | Rank-four counterexample for general weights, six exponentials, pair modes and higher modes, remaining question |
| 14–18 | section-7 | Unit-circle counterexample, common integration variable, local shells, treatment at 2, moment estimates, Table 1, restriction and quotient |
| 18–19 | section-8 | Residues and both reciprocal rows at 2310, all seven nonconstant modes in Figure 4, power classification and the separate uniform range question |
| 20–21 | section-9 | Exact row with no original labels, singleton qualification, two moduli, marked and unmarked comparisons, failure of the product identity off the orbit |
| 21–22 | appendix-a | Outward intervals, four-prime census, symbolic moments and finite integer checks, including ties |
| 23 | contributions and references | All four named contributors, original independent-review statement and six linked references |

Theorem 1.1 has a derivation paragraph at `section-1#proof-1.1`. It points to Theorem 5.1, Proposition 5.5 and Theorem 7.1. Theorem 5.1 starts its argument at `section-5#proof-5.1-start`, uses Lemmas 5.2–5.4, and finishes at `section-5#proof-5.1`. The proof headings for Theorems 6.1 and 7.1 also occur after auxiliary lemmas. The independent-review sentence is the closing sentence at `contributions#p-2`. The unresolved questions are at `section-6#pair-question` and `section-8#power-question`.

## Reproduce the comparison

Run from the website root using the site's Node dependencies and a Python environment with PyMuPDF and lxml. The ordinary checks are read only.

```powershell
node scripts/research/two-geometries.mjs
python -B -X utf8 research-audit/two-geometries/compare.py
```

The [compiler](../../scripts/research/two-geometries.mjs) uses KaTeX in strict mode, with trust disabled. It checks the expected PDF and compares a fresh conversion to every chapter, Markdown file and ledger. It also checks all manuscript fragment links. [compare.py](compare.py) independently checks the title and DOI, section order, named PDF destinations, target pages, all internal links after the contents in page order, each bibliography URL and all seven tables in order including their numerals and signs. Its prose test compares the ordered Roman letters on each page with the corresponding HTML, including function names such as log and gcd. It separately compares per-page counts of digits, letters, radicals and selected operators, including signs, using the MathML tree. The tests account for the Latin Modern font codes for sums, products, arrows, transposes, accents, radicals and stretched bars. They exclude page furniture and the diagrams themselves. Every printed page and all four cropped diagrams were also inspected visually.

These checks cannot establish the mathematical argument, nor do equal symbol counts prove equal placement of indices or factors. Review the PDF and displayed HTML side by side. Give particular attention to the complementary mismatch sets, the factor 1/2 in the centred square, the two branches of (3.4), the strict inequality in (5.1), index toggling in (6.1), the indicator in the exponent in (7.6), conjugates in (7.9), and the two signs and remainders in Table 1. Keep source verification separate from mathematical peer review.

## Maintaining this edition

1. Review any correction in the PDF and in `edition.txt`. A new deposit needs a fresh identity and review. The compiler deliberately rejects changes to the PDF. Never change mathematical prose to repair a suspected defect in the publication.
2. The line markers in the transcription are `@` for physical page, `#` for unit, `##` for subsection, `>` for result or proof opening, `<` for closing, `=` followed by an optional printed number for a display, `!` for a figure caption and `:` for a table boundary. The two `+` lines continue a paragraph across a page break. Use single dollar signs around inline TeX. Keep passage IDs stable when altering paragraph boundaries. Preserve the special argument and question anchors.
3. If re-export is needed, inspect the four bounding boxes in [figures.py](figures.py). Run `python -B research-audit/two-geometries/figures.py` and inspect every SVG against the PDF. The script crops path data in memory and only writes the four SVG files. Keep existing reviewed files for an unchanged deposit.
4. After an intentional edit, use `node scripts/research/two-geometries.mjs --write`, then run the Python comparison. Inspect changes to all digests, labels and locators. Only after review, refresh the comparison with `python -B -X utf8 research-audit/two-geometries/compare.py --write`. Rerun both read-only checks.
5. Follow the [integration manual](../../RESEARCH_INTEGRATION_MANUAL.md) and [release checklist](../../RESEARCH_VERIFICATION_CHECKLIST.md) to recheck evidence pins, discovery proposals, graph resources and reader behaviour. Never edit the generated chapters, comparison ledger or graph exports directly.
