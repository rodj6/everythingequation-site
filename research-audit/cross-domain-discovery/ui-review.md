# Reading and testing Discovery

[Audit index](README.md) · [Local Discovery](http://127.0.0.1:3227/discovery) · [Browse proposed connections across disciplines](http://127.0.0.1:3227/discovery?cross=true#questions)

## What changed for readers

The earlier Discovery page displayed each proposed question in an expandable list. A shared fragment located the closed summary. The local graph supplied incoming and outgoing endpoints together, with one broad status filter. A visitor following a relationship could read the cited text but could miss the proposed mapping, distinct obligations in a chain, or why a joint comparison requires compatible choices.

- The [question browser](../../src/app/discovery/leads.tsx) keeps native disclosure and the existing fragment IDs. A direct fragment opens the question when JavaScript is available. Its permanent link and separate evidence JSON are in the source column. The mapping names what survives and what is lost. Ground chains show which record offers each condition and which requires it.
- Search looks in titles, conditions, differences, gaps, tests, methods, disciplines, structures, identifiers and mappings. The role of a selected work can be source, target or both. A work can appear on both sides of one joint question. The cross-disciplinary filter groups capitalization variants without changing any source or candidate. It compares labels only. Readers still need to check the mathematical content.
- The [work and record browser](../../src/app/discovery/explorer.tsx) separates publication currency, record status, link status and relationship type. Direction follows the relationship label. For example, an incoming “proof of” link goes from a proof locator to the result. A proposed locator can still be wrong. Extracted text includes source markup and can reflect PDF transcription errors. Use **Read in context** for typeset mathematics.
- [Static editions](../../src/app/research/%5Bid%5D/%5B%5B...chapter%5D%5D/page.tsx) and the [streamed Paper V reader](../../src/app/research/common-arithmetic-integers/%5Bchapter%5D/route.ts) keep the work index and add section-specific links. Compare [section 19](http://127.0.0.1:3227/discovery?paper=common-arithmetic-integers&chapter=section-19#index) with [Appendix A235](http://127.0.0.1:3227/discovery?paper=common-arithmetic-integers&chapter=appendix-a235#index), where the text is available without separate records.
- Without scripting all active question disclosures and source links are served as HTML. Publication and record filtering still requires JavaScript. The [catalogue](http://127.0.0.1:3227/research-data/catalog.json), [trail index](http://127.0.0.1:3227/research-data/trails.json) and individual JSON files are direct HTTP resources.

## Three paths through the interface

1. Start with [Image, plate 06](http://127.0.0.1:3227/arithmetic/observatory/image?plate=06) and open the record for [Paper V, Proposition 19.3](http://127.0.0.1:3227/discovery?paper=common-arithmetic-integers&record=common-arithmetic-integers%3Aproposition%3A19.3#index). The [decision question](http://127.0.0.1:3227/discovery#discovery-a8b2ad6bf1610629) explicitly identifies a match by wording in a different paper. It does not assign the illustration as a premise. In contrast [the ternary question](http://127.0.0.1:3227/discovery#discovery-ddceb1baf85613cc) and Tensors share an exact cited record.
2. Open [OP4](http://127.0.0.1:3227/discovery?paper=observable-completion&record=observable-completion%3Aproblem%3AOP4#index). Its incoming provenance link identifies [the editorial reading](http://127.0.0.1:3227/discovery?paper=observable-completion&record=observable-completion%3Aingredient%3Aall-word-decision#index). The [proposed comparison](http://127.0.0.1:3227/discovery#discovery-2694a473ebb5a04b) distinguishes a linear span from a positive cone. Follow [the original problem](http://127.0.0.1:3227/research/observable-completion/section-10#p-0177-b-09) to check its quantifiers.
3. The [pair-sum proposal](http://127.0.0.1:3227/discovery#discovery-0356061b4f6c55d7) identifies two source records and one target. Open [the target](http://127.0.0.1:3227/discovery?paper=covariance-bounds&record=covariance-bounds%3Atheorem%3A4.2#index), select incoming proposals and follow [the arithmetic source](http://127.0.0.1:3227/research/common-arithmetic-integers/appendix-a194#theorem-A194.1). Bound the entrywise measurement error before asking whether a perturbed family still obeys all shifted moment conditions.

## Reproduction

Run from the website root using Node 24 and the checklist's local Playwright and Chrome paths. Set `TEST_ORIGIN` to the loopback URL. See [the shared browser setup](ui-browser.mjs). Run `node research-audit/cross-domain-discovery/ui-check.mjs` for the [navigation checks](ui-check.mjs), and `node research-audit/cross-domain-discovery/ui-cost.mjs after` for [the cold navigation comparison](ui-cost.mjs). The `before` argument is reserved for a matching pre-change production build and pre-change public files. Keep its evidence when repeating only the final checks.

## Review log

- The original [cold load](ui-cost-before.json) was measured on the running 3218 preview before the first public-data regeneration. The record browser requested the Paper V index, one record part and all six relation parts for Proposition 19.3. [Before screenshot](ui-paper-v-before.png).
- The first TypeScript check found an unused `paper` property read from the more general evidence type. The redundant read was removed. A fresh check with incremental compilation disabled passed.
- Isolated layout inspection prompted a compact opening with a real question, a warning for unreviewed interpretations and a separate editorial reading of existing objectives and obstacles. A disposable, in-memory browser trial against incomplete Next output tried to read a directory as a file and then encountered a local route that had yet to be generated. A follow-up static route simulation looped on Next segment requests, timed out and was stopped. This simulation was discarded. Only the real HTTP servers count as production evidence.
- [Initial production UI](ui-results-preview.json) and [initial production cost](ui-cost-preview.json) passed at port 3226. Browser teardown after the cost screenshot took about two minutes under parallel load. The process exited successfully. A premature attempt to copy its report was repeated after exit.

## Final verification at port 3227

[Browser results](ui-results.json) cover Chrome 159 on loopback with reduced motion requested and the deployment-only Insights script excluded. Entry, focused lead and expandable Paper V record layouts each passed at 320×740, 390×844, 768×1024, 820×1180, 844×390, 1280×800, 1440×960 and 1920×1080. The 24 checks found no horizontal overflow, unlabeled controls, empty links or duplicate IDs. Keyboard focus remained visible on the question link and disclosure. No console, hydration, HTTP or page errors were logged.

The [combined filters](http://127.0.0.1:3227/discovery?domain=Arithmetic+geometry&relationship=joint-comparison&leadPaper=covariance-bounds&direction=incoming&cross=true#questions) restored one matching proposal after a fresh navigation. The test uses Covariance Bounds as the target of four leads and as a source for one. Tests exercised a no-match query, cleared filters, an exact lead ID, a shared fragment, the three paths above and the direct and wording-only instrument distinctions.

With JavaScript disabled the 59 disclosures matched all titles, methods of attribution where supplied, review statuses, reasons, conditions, limits, reported gaps, next tests, evidence links, 144 endpoint occurrences and 18 qualified PDF destinations. A native keyboard disclosure led through the source link to Paper V's Theorem A194.1. At all eight sizes that chapter had 91 MathML elements, no KaTeX errors and no page overflow. The widths simulate viewports on one browser. They do not represent physical devices or a complete accessibility audit.

### Cost of one cold navigation

Compare [before](ui-cost-before.json) with [after](ui-cost-after.json). The browser measured encoded response body bytes via Resource Timing on a fresh 1280×960 visit to Proposition 19.3. A separate integrity pass read all six link parts and confirmed that the sole relevant link was present. Those additional requests are outside the measurement in both columns.

| Resource | Before requests | Before bytes | After requests | After bytes |
|---|---:|---:|---:|---:|
| Discovery HTML | 1 | 109,395 | 1 | 91,835 |
| Work index | 1 | 302,135 | 1 | 309,132 |
| Record part | 1 | 47,117 | 1 | 45,477 |
| Link parts | 6 | 202,812 | 1 | 37,578 |
| Research JSON combined | 8 | 552,064 | 3 | 392,187 |
| All browser resources | 33 | 1,009,140 | 28 | 836,032 |

Per-record relation indexes increased this work index by 6,997 encoded bytes and allowed five irrelevant requests to be skipped. The JSON total fell 29.0% on this path. This single case says little about a work whose relations already fit in one part. The full Paper V work index still takes about 4.16 MB after decompression. For an individual proposal, the small trail file points directly to its evidence parts.

### Visual review

[Desktop](ui-discovery-1440.png) · [Mobile](ui-discovery-390.png) · [Shared question at 1440](ui-lead-1440.png), [768](ui-lead-768.png) and [390](ui-lead-390.png) · [Restored filters](ui-filters-1280.png) · [Reverse graph](ui-reverse-1280.png) · [Older question](ui-older-question.png) · [Paper V record](ui-paper-v-after.png) · [Source at 320](ui-source-320.png) and [1280](ui-source-1280.png).

The selected work's full title appears below the filters because native selection boxes can crop long titles. The index preserves TeX and extraction markup in record previews. The reading edition and original PDFs remain the appropriate places to inspect rendered equations. Some compact version labels contain a bare numeral. Consult the linked evidence and publication for the full edition.
