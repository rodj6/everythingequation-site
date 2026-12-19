# Independent arithmetic integration audit

## Assessment

Neon delivered the original PDFs, source and reproducibility archives, three substantial reading editions, a coherent six-paper route and a working set of mathematical experiments. All 324 unit files existed at intake. The baseline count of 182,322 MathML elements was accurate. That count hid several material errors in the demonstrations, labels, PDF destinations and graph. No missing chapter or silently discarded source expression emerged from the ordered comparison.

The audit began at commit `080e3a2d537f7fbb9622872ad2b26557639dbbe5` with substantial modified and untracked work. The initial local files were backed up outside the repository before edits. The [change inventory](ARITHMETIC_FILE_CHANGES.json) compares the resulting worktree with those bytes, including changes to pre-existing untracked files. The paper PDFs and both sets of archives remain unchanged. The Observatory was outside scope.

## Findings

| Priority | Baseline evidence | Repair and repeatable check |
| --- | --- | --- |
| High | The exceptional prime-return modes retained the ordinary height curve. Selecting the sign flip could leave the displayed prime inconsistent with the calculation. At the second iterate the five zero orders were wrong. | Compute the reduced denominator from the exact integer vector at each depth. Distinguish the failed modes from the valid asymptotic law. The sign-flip orders at step two are −1, 0, 0, 0, 1. Compare against independent matrix powers and determinantal divisors. |
| High | Paper IV's seven-slot twin experiment was attached to the five- and six-slot settings. | Restrict each example to its applicable preparation. Verify both 40-count tables and the line and plane totals. |
| High | Paper VI links missed the cover leaf and 252 block locations in V were inaccurate. Seventy-nine unit ends also included an unrelated page, after adjusting for the cover. | Use an independent physical map for all 324 units and all 1,932 result, proof and figure locations. Keep printed folios distinct. |
| High | The Q1, J and X tags appeared twice. At 320 pixels, Q1 covered part of the inequality. Local tags could occupy the formula's own space. | Emit one label, remove grouping braces from references and reserve label width. Match 3,117 printed labels in order and inspect the [before](views/before-tag-320.png) and [after](views/production-tag-320.png) captures. |
| High | Twenty of V's proof openings lacked targets. Three other links crossed unrelated material. The equation index lost aligned rows and local tags. | Review the proof targets and add explicit passage locators. Distinguish six proposed argument locators from manuscript proofs. Index the full label sequence and reject mismatches with the PDF map. |
| High | In V §12 inner bullets were parsed as extra outer steps. | Process nested lists from the inside out. Check all 266 items and the ten-item source example. |
| Medium | An incremental V audit reported only the last batch in its totals, including 35 numbered lines, zero tables and no bibliography keys. | Retain inventories per unit and merge untouched units. Full conversion and a subsequent isolated §12 rebuild both report 516 numbered lines, 103 tables and 157 references. Count the additional 2,506 local tags separately. |
| Medium | The metadata audit credited dynamic citations without fetching the pages. The static browser run skipped V. Large HTML responses were synchronously decompressed into a second full document string. | Stream each requested chapter through the Node handler, bound cache lifetime and verify actual response contents. Test V over HTTP even in static browser mode. Verify the function trace, decompression, content and security headers. |
| Medium | V's programme citation, abstract, preview and discovery paths needed work. Some editorial scope descriptions were inaccurate. | Supply all six citations, correct the descriptions and maintain the distinction between conditional inputs, finite evidence, proven statements within the papers and proposed comparisons. Recheck pinned links individually. |
| Medium | The literal-image arrow keys changed selection without moving focus. A readout label crossed its curve. Dense tables and narrow theorem blocks reduced the room for mathematics. | Synchronize focus and selection, move the legend, transpose the local profile, adjust table wrapping and use local horizontal scrolling. Preserve manual exploration under reduced motion. |

## Additional release findings

The Windows function trace included duplicate forms of 280 paths plus 279 text files the server never opens. The postbuild check keeps the manifest, one copy of each HTML fragment and all framework dependencies. It verifies both compressed and expanded hashes. The handler reads one small compressed file before committing the response and streams the expanded chapter. Missing or truncated data now leads to a protected, uncached error page with the original PDF destination.

The release summary now counts three numbered remarks in V. It separates 768 numbered statements from 224 unnumbered blocks and compares the totals with the independent manuscript ledger. A separate rendering replay checks the preamble commands. The standalone stylesheet now applies the paper’s calligraphic fallback to its 61 script commands.

## Evidence trail

- [Source coverage and limits](ARITHMETIC_MATHEMATICAL_COVERAGE.md), [per-unit data](ARITHMETIC_MATHEMATICAL_COVERAGE.json) and [PDF cross-check](pdf.md)
- [Research index and attribution review](infrastructure.md) and [local discovery checks](../arithmetic-discovery.json)
- [Numerical experiments](labs.md) and [browser review](ARITHMETIC_VISUAL_REVIEW.md)
- [Release checks and remaining caveats](ARITHMETIC_VERIFICATION.md)

The review used the supplied editions and pinned publication evidence. The DOI printed on VI is marked reserved in the author archive. The site cites the Hexagon v1 record. The audit does not establish whether a newer record has since appeared. The work makes no new claims of peer review, formal proof, or identification with the full announced absolute shtuka.
