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
| Inline formula crops | 2,386 | 11,879 |
| Display, figure and table panels | 130 | 681 |
| Additional contiguous printed regions | 1 | 31 |
| Native glyphs inside contiguous regions | 491 | 8,322 |
| Independent paths inside contiguous regions | 1 | 110 |
| Searchable source blocks retained within disclosures | 3 | 114 |
| Math-font glyphs in article crops before | 32,900 | 169,015 |
| Math-font glyphs in article crops after | 33,190 | 169,374 |
| Previously missing glyphs restored | 290 | 359 |
| Adjacent narration fragments removed by the final alignment step | 526 | 3,185 |
| Duplicate mathematical glyph references resolved by the final alignment step | 3 | 2 |
| Restored overline references | 0 | 12 |
| Symbols with corrected viewports | 6 | 123 |
| Symbols requiring uniform reduction | 0 | 7 |
| Clipped math glyphs confirmed with sampled ink before | 8 | 96 |
| Remaining mathematical glyphs extending outside their intended viewports after | 0 | 0 |

The original page groups never lost these glyphs. The issues were in additional crops. Before correction, the shape test selected glyphs with more than two percent of their exact outline bounds outside the principal crop. To distinguish a bounding box from coloured ink, those isolated mathematical glyphs were rasterized on transparent backgrounds at eight pixels per PDF point. The audit integrated alpha outside the crop. The measured results are in vector-alignment.json. The number of original glyphs with actual clipping is a lower bound because the test used a reporting threshold.

The conversion checks that every math-font glyph with ink is assigned to exactly one article crop in addition to its printed page. Twelve closure rules on Observable Completion pages 35–37 and 170 were recovered. Remaining horizontal rules outside article panels are at the outer margins of proofs, where paired lines form the top and bottom of proof-ending squares. All are present in the full-page symbols. The seven enlarged viewports use xMidYMid meet to preserve proportions without changing the HTML width or height. Their relative scales range from 0.885 to 0.994. The final grouping also avoided nine narration fragments and one repeated glyph before the alignment step.

## Four repaired examples

These expressions were previously split across adjacent reading blocks. Each now has a complete typeset panel and a checked LaTeX transcription. The complete printed page is also available through **View printed source page**. The earlier browser run confirmed that all four printed pages could be opened and scrolled on both 390- and 1280-pixel viewports.

| Printed page and reader | Mathematical expression | Earlier split |
| --- | --- | --- |
| [79, section 8.5](/research/observable-completion/section-8-5#page-79) | \(n_{\max}(p,\varepsilon)=\log(1+d\varepsilon)/\log(1/(1-p))\) | The numerator and the nested logarithm in the denominator are divided across runs. |
| [136, section 8.9](/research/observable-completion/section-8-9#page-136) | \(\mu_m(p)=\sum_{j=0}^2\frac{f_{j,m}\omega_m(p_{\phi_j})}{\det(F_j)(\sum_l p_l/f_{j,l})^3}\) | Some indices and factors of the rational expression occupy separate runs. |
| [138, section 8.9](/research/observable-completion/section-8-9#page-138) | \(\langle u\mid\psi\rangle/\sqrt{\langle\psi\mid F_j^{-1}\mid\psi\rangle}=0\) | The inverse and the denominator need the printed radical to establish their scope. |
| [156, section 8.10](/research/observable-completion/section-8-10#page-156) | \(\sum_{w_2\notin\mathcal{G}^{(0)}_2}\operatorname{tr}E^{(0)}_{w_2}\le\sqrt{\frac{d^2(d-1)}{2\delta_2^{(0)}}}\theta_{\mathrm{pur}}^{T_2^{(0)}}\le1/10\) | The summation, root and some scripts are split across adjacent fragments. |

Across both publications this pass reunited 14 expressions on 13 pages, including two distinct Faraday equations on page 22. The other repairs include the three instrument branches on page 66 and the qutrit weight argument on page 140 of Observable Completion. Every new formula was checked against a native vector render. The integrated converter reproduced the 13 affected SVG files byte-for-byte in a temporary folder. At that stage there were 15,312 distinct symbols and 15,336 reader embeds. Multiple chapters can refer to one printed page. The additional regions below bring the total to 15,368 reader embeds, with the same 15,312 symbols. The earlier figures are preserved in vector-before.json, the -before-panels reports, vector-alignment.json and vector-comparison-before-windows.json.

An exhaustive native-ink check cannot certify reading order or logical equivalence. Further unreviewed positional passages may still have grouping problems.

## Review of overlapping expressions

An additional test looked for a prose block between two mathematical blocks with overlapping vertical bounds on both sides. There were originally 35 candidates. After consolidation, 18 remained, all in Observable Completion. A read-only comparison of the native printed regions, chapter transcripts and individual glyph crops found 12 instances of detached notation on 10 pages. Six other candidates reflect normal line breaks or separate constructions. The tables describe the positional text. Every confirmed instance now has a contiguous printed region displayed by default. The separated notation remains accessible in the positional fallback for search and source tracing.

The following records use the printed page, inclusive block numbers and the vertical source crop in PDF points measured from the top of the page. For example, 25 / 07–09 means the three anchors from p-0025-b-07 to p-0025-b-09. The source coordinates and complete block digests are in observable-completion/coverage.json. The overlap test is reproducible by searching three consecutive blocks of types math, prose, math for which the middle box begins above the first box's bottom and the last box begins above the middle box's bottom.

### Detached notation in the positional fallback

| Page / blocks | Printed crop y | Observed discrepancy |
| --- | --- | --- |
| 25 / 07–09 | 209–270 | The numerator \(\sqrt{1+L_h^2}\,e^{\Lambda\tau}\) sits above \(\tau\). The article inserts \(\sqrt{\operatorname{Tr} M(\tau)}\) and prose before the denominator. |
| 68 / 14–16 | 458–519 | Two isolated \(j\) subscripts belong to the indices of the adjacent word effects involving \(m_j^k\). They were emitted separately from their bases. |
| 86 / 02–04 | 72–117 | The fraction \((1-\gamma(\zeta))/3\) precedes the factors \(1/T\) and \(\varepsilon/(\lambda(1+d\varepsilon))\). The isolated 3 follows the prose instead. |
| 97 / 02–04 | 71–159 | The isolated \(j\) and star are scripts of different neighbouring expressions. The first belongs to \(m_j^k\) above, the second to the exponent threshold \(s^*_{\mathrm{ach}}\) below. Combining the three blocks directly would give the wrong reading order. |
| 124 / 04–06 | 115–175 | The exponent \(3/2\) belongs to \(\tau_b\) in \(c_0\tau_b^{3/2}/(40\sqrt3)\). The later \(r_\tau^{3/2}\) expression is already a checked fraction. |
| 124 / 08–10 | 181–253 | The two detached superscripts \((0)\) belong to the depth parameter \(T_2^{(0)}\) and the exponent in the word-length constraint. The first appears at the lower edge of a preceding display. |
| 124 / 10–12 | 219–275 | The bound with \(\sqrt{2/\delta_2^{(0)}}\), \(\theta_{\mathrm{pur}}^{T_2^{(0)}}\) and the subsequent sum has separated scripts, including two isolated 2s. This overlaps the preceding finding. |
| 133 / 03–05 | 135–233 | The symmetric two-by-two matrix has entries \(G^-_{33},G^-_{35},G^-_{35},1\) in row order. Minus signs and a 35 were separated from the matrix. |
| 135 / 06–08 | 126–197 | The ceiling defining \(T_2\) contains \((\frac12\log(1/\delta_2)+\log 3)/\log(1/\theta_{\mathrm{pur}})\). Its denominator appears after intervening text. |
| 137 / 11–13 | 585–695 | The density transformation divides \(d\mu(\psi)\) by \(\det(F_j)\langle\psi\mid F_j^{-1}\mid\psi\rangle^3\). Denominator fragments share a panel with the subsequent indicator identity. |
| 153 / 09–11 | 343–406 | The dimension formula uses \(\frac{2k+d-1}{d-1}\binom{k+d-2}{k}^{2}\). The denominator \(d-1\) and parts of the binomial are detached. |
| 163 / 06–08 | 179–239 | Prime marks on the intermediate endpoint \(m'\) in the word decomposition and the interval indices were emitted in separate panels. |

### Overlap without detachment

| Page / blocks | Printed crop y | Comparison |
| --- | --- | --- |
| 59 / 04–06 | 306–428 | A unitary action, a paragraph and the resulting set of expectations are separate pieces in the manuscript. |
| 90 / 10–12 | 490–565 | The checked radical for \(\rho\), intervening conditions and the independent normalization sum are intact. |
| 147 / 07–09 | 285–409 | The pair of transfer operators in (8.168) is followed by the functional and off-diagonal vector. Their baseline changes are expected. |
| 168 / 04–06 | 108–197 | The qutrit numerical examples wrap between values and the next choice of parameters. |
| 168 / 09–11 | 195–261 | The first two-qubit numerical row wraps after the equality for the error coefficient. |
| 168 / 11–13 | 229–286 | The final power \(10^{-9}\) occurs on its own printed continuation line. It follows the multiplication sign and is in source order. |

These six classifications concern only the overlap signal. They do not validate the full positional notation within the blocks.

## Contiguous printed regions

The final display check also searched for mathematical blocks less than 15 PDF points wide. It found 32 small blocks, including the two genuine line continuations at the bottoms of Observable Completion pages 55 and 61. All 32 small blocks and all 12 confirmed overlaps above are covered by the new regions. A single region can contain several of these candidates. The corrected article displays 32 contiguous regions on 30 pages across 12 chapters. No title, numbered result heading or chapter navigation was enclosed in a disclosure.

The regions use the full printed-page symbol at native coordinates. The visible crop is a strip between rows of ink, including the surrounding words, and horizontal scrolling is available at narrow widths. The reader can also open the original positional text and follow its links. Individual HTML and Markdown blocks keep their identities and their text. Those text representations can still separate subscripts, primes, fractions and matrix entries. Read the printed form for exact two-dimensional structure. The accessible description identifies the relevant expression. It is not an alternative complete transcription.

The verified areas cover Faraday page 13 and Observable Completion pages 25, 55, 61, 68, 70, 71, 72, 75, 78, 79, 85, 86, 89, 94, 97, 107, 109, 111, 124, 133, 135, 137, 144, 146, 153, 156, 163, 165 and 166. The block ranges, precise crop coordinates and descriptions are recorded in scripts/source-windows.py. Each crop was visually compared to the printed page and checked against the rendered outlines. No stroke crosses a crop boundary. All symbols of the selected blocks lie inside the viewport. The check rejects ink assigned to any neighbouring formula.

In a private rehearsal the 12 modified chapters were read in Chromium with application scripting disabled. All 32 regions rendered at 1366 and 375 pixels, with horizontal scrolling where necessary. A fragment navigation test in each chapter opened the corresponding text disclosure. Removing just the newly added wrappers and default displays reproduced the HTML SHA-256 values recorded before this pass, including every link, alias and original formula. All 37 Markdown files retained their digests. Reapplying the generator reproduced the resulting HTML exactly. The extraction test compared text, anchors and offsets through the repository's own chapter parser before and after wrapping.

## Reproduction

Use Python with PyMuPDF and fontTools. Run the ordinary scripts/convert-research-pdfs.py converter to regenerate the editions. It calls scripts/align-research-vectors.py before saving each sprite, then scripts/source-windows.py to expose the selected printed regions. Run scripts/audit-research-pdfs.py, research-audit/pdf-numbers.py and research-audit/vector-comparison.py after conversion. The last command writes vector-comparison.json with per-page output digests. The preserved vector-before.json describes the earlier extraction. The alignment ledger records the decisions made in this review.

Use the browser settings in the release checklist to run node research-audit/source-window-browser.mjs. This checks all 32 regions from the generated HTML and local sprites with the reader styles and application scripts disabled. It also verifies the article text and all anchor offsets through chapterHtml. The command needs no running server. Its report is source-window-browser.json.

For an existing local production server on port 3218, use the same browser environment as the release checklist and run node research-audit/vector-browser.mjs. Its checks inspect the four consolidated formula panels and original page expansions at desktop and narrow widths. Screenshots go under the ignored tmp/vector-review directory.
