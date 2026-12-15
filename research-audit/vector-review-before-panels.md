# Independent PDF vector review

15 December 2026. The deposited PDFs are the source of record. This review concerns the rendered geometry and references. It does not certify the mathematics of a paper or the accuracy of every positional transcript.

## What was compared

The independent audit extracts each PDF page afresh with PyMuPDF, reads the SVG file named by each article, and compares every outline definition, drawing command, transform and paint operation in order. Each positioned glyph is then compared with the native text trace to within 0.01 PDF point. A ligature can have additional text records with no separate glyph. Such records are omitted from the count of positioned outlines.

The source-page symbol must use the entire printed ink group and the original viewport. Every other symbol is checked against its actual glyph references. The audit measures Bézier curve extrema through fontTools after applying each native transform. Distinct checks cover the HTML dimensions, SVG viewports, referenced strokes, duplicated references, mathematical glyphs present only on the printed page and possible clipping. The math-font check covers Computer Modern and AMS glyphs. It cannot determine whether each glyph was assigned to the mathematically correct expression.

| Quantity | Faraday | Observable Completion |
| --- | ---: | ---: |
| Printed pages preserved exactly | 43 | 193 |
| Font outline definitions | 12,517 | 47,300 |
| Positioned native glyphs and transforms | 133,269 | 485,891 |
| Independent drawn paths | 849 | 4,148 |
| Inline formula crops | 2,390 | 11,951 |
| Display, figure and table panels | 130 | 699 |
| Math-font glyphs in article crops before | 32,900 | 169,015 |
| Math-font glyphs in article crops after | 33,190 | 169,374 |
| Previously missing glyphs restored | 290 | 359 |
| Adjacent narration fragments removed | 527 | 3,193 |
| Duplicate mathematical glyph references resolved | 3 | 3 |
| Restored overline references | 0 | 12 |
| Symbols with corrected viewports | 6 | 133 |
| Symbols requiring uniform reduction | 0 | 12 |
| Clipped math glyphs confirmed with sampled ink before | 8 | 96 |
| Remaining mathematical glyphs extending outside their intended viewports after | 0 | 0 |

The original page groups never lost these glyphs. The issues were in additional crops. Before correction, the shape test selected glyphs with more than two percent of their exact outline bounds outside the principal crop. To distinguish a bounding box from coloured ink, those isolated mathematical glyphs were rasterized on transparent backgrounds at eight pixels per PDF point. The audit integrated alpha outside the crop. The measured results are in vector-alignment.json. The number of original glyphs with actual clipping is a lower bound because the test used a reporting threshold.

The conversion now checks that every math-font glyph with ink is assigned to exactly one article crop in addition to its printed page. Twelve closure rules on Observable Completion pages 35–37 and 170 were recovered. Remaining horizontal rules outside article panels are at the outer margins of proofs, where paired lines form the top and bottom of proof-ending squares. All are present in the full-page symbols. The twelve enlarged viewports use xMidYMid meet to preserve proportions without changing the HTML width or height. Their relative scales range from 0.767 to 0.994. All other changes preserve the original scale.

## Four examples that still need the printed layout

Observable Completion retains the following split expressions across adjacent reading blocks. A complete printed page is available directly above each page of the reader through **View printed source page**. This link is especially important for these cases.

| Printed page and reader | Mathematical expression | Limitation |
| --- | --- | --- |
| [79, section 8.5](/research/observable-completion/section-8-5#page-79) | \(n_{\max}(p,\varepsilon)=\log(1+d\varepsilon)/\log(1/(1-p))\) | The numerator and the nested logarithm in the denominator are divided across runs. |
| [136, section 8.9](/research/observable-completion/section-8-9#page-136) | \(\mu_m(p)=\sum_{j=0}^2\frac{f_{j,m}\omega_m(p_{\phi_j})}{\det(F_j)(\sum_l p_l/f_{j,l})^3}\) | Some indices and factors of the rational expression occupy separate runs. |
| [138, section 8.9](/research/observable-completion/section-8-9#page-138) | \(\langle u\mid\psi\rangle/\sqrt{\langle\psi\mid F_j^{-1}\mid\psi\rangle}=0\) | The inverse and the denominator need the printed radical to establish their scope. |
| [156, section 8.10](/research/observable-completion/section-8-10#page-156) | \(\sum_{w_2\notin\mathcal{G}^{(0)}_2}\operatorname{tr}E^{(0)}_{w_2}\le\sqrt{\frac{d^2(d-1)}{2\delta_2^{(0)}}}\theta_{\mathrm{pur}}^{T_2^{(0)}}\le1/10\) | The summation, root and some scripts are split across adjacent fragments. |

These examples show why an exhaustive native-ink check cannot serve as an exhaustive reading-order check. Use the expanded page or the original PDF for the exact grouping of these expressions. Further unreviewed positional passages may have related problems.

## Reproduction

Use Python with PyMuPDF and fontTools. Run the ordinary scripts/convert-research-pdfs.py converter to regenerate the editions. It calls scripts/align-research-vectors.py before saving each sprite. Run scripts/audit-research-pdfs.py and research-audit/vector-comparison.py after conversion. The latter writes vector-comparison.json with per-page output digests. The preserved vector-before.json describes the earlier extraction. The alignment ledger records the decisions made in this review.

For an existing local production server on port 3218, use the same browser environment as the release checklist and run node research-audit/vector-browser.mjs. Its checks inspect the original page expansion at desktop and narrow widths. Screenshots go under the ignored tmp/vector-review directory.
