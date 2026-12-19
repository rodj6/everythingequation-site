# Visual and interaction review

## Screens and method

Chrome 159 rendered the local production build with the website's own fonts and dark palette. The programme, citation pages, reader landings and selected passages ran at 1,920, 1,440, 1,280, 768, 390 and 320 CSS pixels. [Production measurements](views/production.json) cover 17 targets × six widths. All 102 layouts had a title, zero page overflow, no duplicate tags, no uncontained overflow in the inspected elements and no browser errors. Screenshots were taken at the two comparison widths and at selected tablet views. The [full chapter run](../chapter-browser.json) separately tests both 1,366 and 375 pixels with scripting disabled. The site offers one reading palette.

The visual comparison used actual browser captures and selected source pages, including IV page 17 for equation 5.2, V page 17 for Main Theorem A and VI physical page 40 for Q1. The gold result headings, teal links, rule weights, white text and restrained column widths follow the existing reading editions. The persistent header remains visible and the monograph menu opens and closes by touch. Long titles reflow. The dial sits beside the introduction at desktop size and moves below it on a tablet. The paper page retains the author credit and publication status even when a long credit pushes the download actions below the first phone viewport.

The [no-script review](../chapter-browser.json) completed all 521 chapters across 16 reading editions, including all 324 units under review. It found no page-width failures, trapped displays, escaped paragraphs or collisions with the internal KaTeX tags checked. At 375 pixels there were 81 locally scrollable containers in IV, 5,621 in V and 146 in VI. Local scrolling is expected for long expressions. [Additional checks](views/reading.json) confirmed the calligraphic font in all 11 affected chapters at 390 and 1,366 pixels. See the [domain letter in §13.7](views/script-390.png). Opening the contents with Enter and choosing the reference group by touch reached the last chapter. The test saw a single chapter request at a time.

## Before and after

The left column uses the original local development pages, which can include the development badge. The right column uses production. Compare the mathematical content and layout within the frame.

| Problem | Original | Corrected |
| --- | --- | --- |
| VI Theorem 15.1 showed Q1 twice and overprinted the final term | [320 px](views/before-tag-320.png) | [320 px](views/production-tag-320.png) · [desktop](views/production-tag-1440.png) |
| IV §1 comparison table required panning even for ordinary prose | [320 px](views/before-iv-table-320.png) | [320 px](views/production-iv-table-320.png) |
| VI sign-flip control displayed the wrong prime and Smith orders | [desktop](labs/bad-sign-1440-before.png) | [desktop](labs/bad-sign-1440-after.png) · [phone](labs/bad-sign-320-after.png) |
| IV paired a seven-slot example with an unrelated preparation selector | [desktop](labs/twins-1440-before.png) | [desktop](labs/twins-1440-after.png) |
| Selected grid point and keyboard focus could disagree | [phone](labs/keyboard-320-before.png) | [phone](labs/keyboard-320-after.png) |

## Representative inspection

- [Programme desktop](views/production-programme-1440.png), [tablet](views/production-programme-768.png) and [phone](views/production-programme-320.png). VI leads the programme, V reports all 279 units, and readers have separate paths to the experiments and publications.
- Checked the reader and citation pages for [IV](views/production-iv-320.png) and [its record](views/production-iv-paper-320.png), [V](views/production-v-320.png) and [its record](views/production-v-paper-320.png), and [VI](views/production-vi-320.png) and [its record](views/production-vi-paper-320.png).
- IV §5 includes [a stacked fraction with delimiters](views/production-fraction-1440.png), [aligned sums and labels 5.6 and 5.7](views/production-align-1440.png), and [a proof with internal references](views/production-proof-320.png). The paired labels remain in order on a separate right rail. They are spaced as a group, so exact baseline distances can differ from the printed version.
- V [Main Theorem A](views/production-monograph-768.png) keeps its conditions, numbered list and citations readable. [Appendix A145](views/production-local-320.png) and [Appendix A73](views/production-long-320.png) deliberately use local panning for overwide math. On A73 the test moved the first display through all 120 pixels of available travel and back. Compare the [whole expression](views/production-long-1440.png). Its last term sits beyond the initial phone frame. This preserves legible type and isolates movement to the formula. The [final unit](views/production-end-320.png) identifies pages 3,473–3,480 and all 157 references.
- All [20 linked SVG files](views/figures.json) decoded in the production browser. The two inspection sheets show [IV and the first six V images](views/figures-first.png) and [the remaining V diagrams and VI](views/figures-second.png). Compared the lattice dots, matrix labels, cycle, arrows, polylines and legends for unexpected clipping or dark-on-dark markings. Paper V’s opening dependency diagram is particularly dense and benefits from zoom. These are contact sheets of the vector assets. They complement the in-page checks and do not establish geometric identity with the PDF.
- [VI Figure 3](views/production-return-1440.png) has distinguishable solid and dashed lines, a separate diamond and an explanatory caption. [Phone view](views/production-return-320.png) keeps the two panels together. Small vector lettering can still need zoom. Alternative text and captions are important for this reason.
- [Readout loss](labs/loss-320-after.png) separates the three comparison keys from the plot. [Prime returns](labs/rotation-1440-after.png) distinguishes full and reduced depth. The [lab report](labs.md) covers all eight experiments, the residue dial, motion timing, touch and keyboard checks and independent finite calculations.

## Limits and replay

The development run was exploratory. An early figure target pointed at a different section and the long-page capture did not finish. The production script uses §11 for Figure 3. The initial development captures also exposed a transient caret-style hydration warning while Playwright hid the caret. Preserving the caret resolved that warning in the [repeat check](views/dev-repeat.json). Production completed with the corrected settings. Hosted analytics were isolated during local tests.

From the site root use `node research-audit/iv-vi/screens.mjs`, `node research-audit/iv-vi/figures.mjs`, `node research-audit/iv-vi/reading.mjs` and `node research-audit/iv-vi/labs.mjs` with the Playwright environment in the verification checklist. The representative visual inspection is limited to the reviewed screenshots, local Chromium, emulated widths and inputs. It does not establish pixel equality for every glyph, cross-browser behaviour, usability on a physical device or full assistive technology conformance.
