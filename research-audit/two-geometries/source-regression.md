# Regression checks of the existing editions

The [new edition comparison](EDITION.md) is separate. This review covers the sixteen previously registered shared editions. It does not assess mathematical validity.

## Source integrity and reader comparisons

The original publication files were read from the sibling `New Papers/Done - already on site` archive and the new deposit from `New Papers`. All 17 original file hashes match their catalogued SHA-256 values and public copies, covering 4,384 catalogued pages. No manuscript was moved, recompiled or replaced.

| Scope | Result |
| --- | --- |
| Arithmetic catalogue and source metadata | Both checks passed for six papers and 389 units. The source pass inspected 12,854 reader links, 27,118 vector links, 323 notation files and 20 figure files. |
| Five historical vector editions | All 503 printed labels mapped to the retained equation index without unresolved entries. This count includes 157 labels in Papers I–III. |
| Sequence Fields, Measured Subspaces and Fixed Prime | All three fresh ink audits reproduce the saved JSON. The checks covered 323 physical pages, 65 units and 342 anchored statements. Of the display transcriptions 34 carry the checked TeX designation and 1,201 remain positional. The printed expressions remain authoritative. |
| Faraday and Observable Completion | Both regenerated source maps and the independent vector comparison reproduce the saved JSON. This covers 236 physical pages, 3,927 transcript blocks and 32 tables. The vector tests matched 619,160 positioned glyphs with ink, including 202,564 mathematical glyphs. |
| Eight single-file TeX articles | The eight comparison reports match the retained evidence. All 7,083 expressions across 153 pages were examined. The auditors reported no issue, missing prose or block-order differences. |
| Arithmetic IV–VI | The physical maps matched the saved inputs for all 324 units and 1,932 positions. The fresh uncached PDF comparison reproduced the saved report, including 3,117 labels, 1,092 result blocks, 820 proof blocks, 113 tables and 20 figures. All 1,303,040 normalized TeX prose tokens and 182,322 ordered formulas matched. KaTeX rerendering with the separately transcribed macros reproduced the saved report exactly. |

The older TeX comparison uses the previously prepared PDF builds in `tmp/pdfs`. None of the 153 reconstructed pages is pixel-identical to the corresponding deposited page. The page-level normalized glyph sequences agree on 139 pages. The remaining 14 pages belong to Spherical BRST, whose existing audit compares normalized text across changed page breaks and accent encodings. These are pre-existing differences. All eight normalized document flows matched, and the entire JSON evidence matched the release baseline.

The statement-heading check covers Papers I–IV. It compared 384 printed labels and 326 proof openings without a discrepancy. The generated report differs from the retained report only in the graph revision. The arithmetic discovery check validated 15,599 existing records across all six books, 97 source references and 25 relevant proposals. Against the saved baseline, all 21 prior proposal IDs remain and four new proposal IDs involve the new paper. This is a filtered six-paper view, so the site's overall proposal totals differ. It does not authorize any premise.

## Reproduction and preservation

Run from the site root with Node 24, PyMuPDF, lxml, fontTools and the checked local manuscript builds. The local run used Node 24.22.1 with the bundled Python and the absolute path of `tmp/audit-python` added to `PYTHONPATH`. Python assertions were enabled. The source checks ran independently of the production tests.

```powershell
node research-audit/arithmetic-metadata.mjs --catalog-only
node research-audit/arithmetic-metadata.mjs --source
$runner = 'research-audit/two-geometries/source-regression.py'
python -B -X utf8 $runner deposits
$checks = @(
    'research-audit/pdf-numbers.py',
    'scripts/audit-arithmetic-pdfs.py',
    'scripts/audit-research-pdfs.py',
    'research-audit/vector-comparison.py',
    'research-audit/editorial-audit.py',
    'research-audit/iv-vi/pdf_ledger.py',
    'research-audit/iv-vi/compare.py',
    'research-audit/iv-vi/pdf_check.py',
    'research-audit/arithmetic-headings.py'
)
foreach ($check in $checks) {
    python -B -X utf8 $runner $check
    if ($LASTEXITCODE) { throw "Inspect $check" }
}
```

[The replay helper](source-regression.py) redirects reports beneath `tmp/tg-edition/source-replay`. It adapts two older assumptions in memory. The IV–VI scripts look one directory deeper for the archived files. The single-file TeX audit selects only the eight actual `.tex` entries. The three newer ZIP editions pass through their dedicated comparison scripts. The original scripts, their assertions, PDF hashes, page map and retained reports are left intact. The replay compares parsed JSON to the retained reports and separately verifies the current revision for the headings report. No converter, external TeX program, write-map flag or PDF cache was used.

The Node render replay used a temporary copy of `research-audit/iv-vi/render-check.mjs` with its sole report destination changed to `tmp/tg-edition/source-replay/iv-vi-render-check.json`. The six-work comparison similarly redirected the output of `research-audit/arithmetic-discovery.mjs` to `tmp/tg-edition/live/arithmetic-discovery.json`. Historical reports should stay available for comparison.

## Local production regression

The existing suites ran against the production build on `http://127.0.0.1:3218` for graph revision `0b95e0e9470334901899bcd5d0a58e50957cf720607a3815f7b5e3401a54156f`. They used the installed Chrome through Playwright, omitted hosted analytics and kept the historical before captures. Current reports use the ordinary release paths. The [release checklist](../../RESEARCH_VERIFICATION_CHECKLIST.md) covers environment setup.

| Report | Result |
| --- | --- |
| [Publication metadata](../arithmetic-metadata.json) | 401 citation checks across the six core works and their 389 units. All 279 streamed chapters returned complete markup with matching citation, parent, chapter title and page range. None pending. |
| [IV–VI transport](../iv-vi/transport.json) | All 324 units matched their source fragments, PDF destinations, sitemap entries and delivery headers. All 279 streamed units had exactly the policy for the single structured-data script and the expected cache lifetime. 8,863 local links passed. A nonexistent appendix returned 404. |
| [Programme passages](../arithmetic-passages.json) | All 46 distinct destinations in the test opened without JavaScript. The checks at 1280 and 390 px covered original vector ink or typeset mathematics and detected no empty formulas or broken figures. |
| [Laboratories](../iv-vi/labs-browser.json) | All six widths from 320 to 1920 px passed. Tests covered keyboard selection, invalid and valid configurations, playback pause and stopping playback on a motion preference change. |
| [Vector figures](../iv-vi/views/figures.json) | Chrome decoded all 20 SVGs with positive dimensions. Both overview captures show the diagrams on the reading background. |
| [Paper V reading](../iv-vi/views/reading.json) | 11 units at 390 and 1366 px showed the expected script glyphs, loaded fonts and no horizontal page overflow. Keyboard and touch controls reached References through the 279-link contents. |
| [Reader and publication layouts](../iv-vi/views/production.json) | 17 targets at six widths each passed. No duplicate equation numbers, unscrollable clipping or page overflow was reported. At 320 px the long display in Appendix A73 reached its full 120 px scroll offset. |
| [Atlas](../iv-vi/views/search.json) | All three core IV–VI publications appeared in all three rounds. Local fill-to-match measurements ranged from 20 to 93 ms. These are single-machine observations. |
| [Programme controls and discovery](../arithmetic-browser.json) | All five views passed, including 320 and 1024 px with JavaScript disabled. With scripting, the keyboard, motion settings, eight worked examples and six citation copies passed. All 14 discovery links across six works exposed the requested node, source route and related edges. |

I inspected the current desktop and narrow captures for the programme, worked examples, linked passages, laboratories, figures and IV–VI layouts. They show the separate six-paper programme, readable headings and diagrams, and controls that stack on small screens. Long displays can extend beyond the visible formula region on mobile and scroll inside it. The script glyph, table and numbered display examples were present. The [IV–VI captures](../iv-vi/views/) and [lab captures](../iv-vi/labs/) keep the production and before images separate. The archived before images in both folders were byte-identical after the checks.

The first programme run timed out after 15 seconds waiting for the “Editorial reading” heading during concurrent audits. Its browser error list was empty. An unchanged retry after the other browser suites finished completed every view and all 14 discovery visits, with no recorded errors. No assertions or timeouts were changed. All nine commands below exited successfully on the completed run.

```powershell
node research-audit/arithmetic-metadata.mjs --http
node research-audit/iv-vi/transport.mjs
node research-audit/arithmetic-passages.mjs
node research-audit/iv-vi/labs.mjs
node research-audit/iv-vi/figures.mjs
node research-audit/iv-vi/reading.mjs
node research-audit/iv-vi/screens.mjs
node research-audit/iv-vi/search.mjs
node research-audit/arithmetic-browser.mjs
```
