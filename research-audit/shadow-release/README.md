# Following a claim from print to the reader

Use the [report](REPORT.md) for findings, the [working ledger](LEDGER.md) for the sequence of checks and the [book register](BOOK.md) for the 2,688 pages of Reflective Mathematics. [Discovery](DISCOVERY.md) records the comparisons and limits of inference. The recorded checks concern this local release. A new revision needs a new comparison.

The [source register](SOURCE.md) gives the paper-level totals, unit ranges, destinations and links to the evidence files. Start there to check a particular publication.

## Find one passage

1. Start at the paper's `*.pages.json`. Match the SHA-256 against the supplied copy in `../New Papers` and `public/publications/research-editions/<id>/paper.pdf`. Use the physical page field. In the body of Reflective Mathematics the folio is 34 lower.
2. Look up the unit and anchor in `*.destinations.json`. Inspect the original symbols on that sheet. Page text extraction can lose a bar, exchange a superscript and a coefficient, or interleave the columns of a table. The corresponding `*.order.json`, `*.placement.json` where present, `*.tables.json` and `*.blocks.json` record different tests. A stable unit hash only establishes reproducibility.
3. Read the surrounding statement in `/research/<id>/<slug>`. From `/research-data/work/<id>.json` follow `readingIndex` to the relevant statement, heading or proof route. Follow `parts` for records and `textParts` for complete sections. Compare the expression order with the MathML and the full Markdown download. Check source-page numbers on both ends of a cross-chapter proof.
4. For the monograph, `book-ledger.json` associates every sheet with its division. `book-readings.json` and `argument-notes.json` identify particular visual readings. `proof-endings.json` distinguishes printed squares, proof stages and arguments without an end mark. A pointer to an earlier reference does not certify that reference. For a discovery trail inspect both passages, the transfer requirement and the obstruction. Keep the three private review files here separate from site exports.

## Repeat the comparison

Run commands in the site root. Use the runtime in the site manuals, Python with PyMuPDF and lxml, Poppler's pdftotext, and for the interaction tests, Playwright and Chrome. The original PDF names including the doubled extension are in [printed.py](printed.py). All inputs stay local. Keep an immutable copy of earlier ledgers first. These commands refresh derived audit files. Run in a separate local copy when comparing revisions. Keep the old cache intact. Set `EE_SCRATCH` to a new empty directory outside the site for a fresh replay. The current release's private scratch defaults to `EE-audit-20261226` under local application data. Never put it under public.

```powershell
$a = 'research-audit/shadow-release'
$env:PYTHONUTF8 = '1'
$env:SKIP_ZENODO = '1'
$env:NEXT_TELEMETRY_DISABLED = '1'
$env:EE_SCRATCH = Join-Path ([System.IO.Path]::GetTempPath()) ("EE-replay-" + [guid]::NewGuid())
New-Item -ItemType Directory -Path $env:EE_SCRATCH
Copy-Item -LiteralPath $a -Destination "$env:EE_SCRATCH/saved" -Recurse
python -B "$a/printed.py"
python -B "$a/reconstruct.py" "$env:EE_SCRATCH/fresh"
foreach ($paper in 'arithmetic-spectral-bridge','heat-ratio-law','reflective-mathematics','sounding-the-source') {
    node scripts/research/pdf-editions.mjs $paper --workers=3
    if ($LASTEXITCODE -ne 0) { throw $paper }
}
node scripts/research/two-geometries.mjs
python -B research-audit/two-geometries/compare.py
python -B "$a/rendered.py" --fresh
node "$a/records.mjs"
```

Inspect the reported units even when no process failed. The reconstruction uses the edition compiler and reviewed corrections. The Poppler readings, positioned traces, ordered comparison, ink checks and direct page readings are separate evidence. The Sign Classes edition has its own [procedure](../two-geometries/EDITION.md). Keep the reviewed source changes in the four `*.replay.json` records. Comparing against the original site again with `replay_diff.py` needs the original private snapshot, including `before.zip`. Its installation switch changes the working edition. Leave it off during an audit.

Run these comparisons in order, stopping on a failure. Inspect every unresolved entry. Only regenerate book totals after accepting the source comparisons. Book assertions refer to this specific edition.

```powershell
foreach ($name in 'coverage','columns','sequence','ordered-review','crossrefs','linktext','fragments','placement','placement-review','squares','proof-endings','argument-review','enumeration','statements') {
    python -B "$a/$name.py"
    if ($LASTEXITCODE -ne 0) { throw $name }
}
```

Follow the [release checklist](../../RESEARCH_VERIFICATION_CHECKLIST.md) for graph generation, validation, discovery and production build. Recheck the exported data before starting the local server.

```powershell
python -B "$a/parity.py" --public
python -B "$a/book-ledger.py"
python -B "$a/margins.py"
python -B "$a/small-print.py"
python -B "$a/reader-routes.py"
python -B "$a/table-records.py"
node "$a/graph-math.mjs"
node "$a/position-html.mjs" --build
python -B "$a/numeric-check.py"
python -B "$a/numeric-review.py"
python -B "$a/operator-review.py"
python -B "$a/script-heights.py"
python -B "$a/script-remainders.py"
python -B "$a/script-details.py"
node scripts/research/monograph-trace.mjs --verify
```

Run the production server bound to 127.0.0.1 on port 3218 in another shell. Point `PLAYWRIGHT_ROOT` and `CHROME_BIN` at local installations if needed. Keep screenshots in `tmp/shadow-browser`. Exercise the article with scripts off as well as the hydrated navigation.

```powershell
$env:TEST_ORIGIN = 'http://127.0.0.1:3218'
New-Item -ItemType Directory -Force -Path tmp/shadow-browser
python -B "$a/reader-routes.py" --served
python -B "$a/published-graphs.py"
python -B "$a/source-index.py"
node "$a/reader-journey.mjs"
node "$a/record-journey.mjs"
node "$a/equation-keys.mjs"
node "$a/journeys.mjs"
node "$a/keyboard.mjs"
node "$a/navigation-geometry.mjs"
node scripts/research/chapters-check.mjs --static
```

The [decimal comparison](numeric-review.json) counts the numerals in the source text and the native prose and MathML separately. Compare the two columns, the associated vector artwork and the review for that sheet. The review checks the printed contents against the actual navigation markup, accounting for cover sheets. It also identifies the small number of page joins in the book. Matching counts can miss exchanged digits. The separate checks on order and placement remain necessary.

The [composite operator check](operator-review.json) uses FontTools to read the Type 1 glyphs and MuPDF to locate them. It uses the positions behind the apparent operator disagreements from the order pass. Check the first and last span on the stated physical page. An unmapped font code before a right arrow can be the small vertical bar in the symbol ↦. The audit follows the glyph index into the embedded font before accepting that reading.

The [index position check](script-heights.py) compares a MathML subscript or superscript with the height of the neighbouring printed character. The matching rule admits a single alphanumeric base and one script symbol. It uses a formula rectangle where possible and otherwise compares occurrences of the same pair on the same sheet. More complicated expressions, missing matches and different cardinalities remain subject to the other source tests. The local measurements and their digest are separate from the published paper.

The [remaining index locations](script-remainders.json) identify the article, physical sheet, unit, expression number and glyphs. The [follow-up notes](script-details.json) cover the non-matches, with the original printed positions after recognizing the alternative character code for capital delta and the readings of nine unusual indices. The expression ordinals start at one inside each native article unit.

## Preserve comparisons

For the [clean comparison](clean-comparison.py), keep the path to the second run, including its `saved` directory. Point `EE_SCRATCH` back at the first run. Then supply the path to the second run as the single argument of `clean-comparison.py`. It compares the decompressed page traces, PDF hashes, reconstructed edition data and the saved source, proof and placement ledgers against the current ones. A difference requires examination before accepting a new baseline. The `small-print.py` contact sheets go into `tmp/pdfs/sounding` for reading alongside the page traces.

The two history inventories, old discovery decisions, private review anchors and archived print alignments are specific to the captured trees. Repeating history checks requires the matching inputs. Compare any new snapshot under a different name. The release ledger records the original locations. Review changed premise wording, formula boundaries, aliases, evidence digests and part numbers individually. A matching count cannot establish that a statement still says the same thing. Preserve objections and failed comparisons with the evidence that justified them. Keep drafts, PDFs inside scratch archives, private screening pairs and browsing logs outside public.

The [navigation test](navigation-geometry.mjs) uses the production server. It measures and operates the global navigation, the contents and the statement index on both sides of each responsive breakpoint. The common arithmetic book has a longer contents label. Keep it in the test even when only the Reflective Mathematics reader changes.

Run the [complete local crawl](crawl.py) with the arguments `final --collect` after each release build. Use `--resume` only for an interruption of that build. The [reader comparison](reader-structures.py) also requires the production crawl saved immediately before the rail repair, including the identifier in the private scratch directory `evidence7/BUILD_ID`. It checks the full route set, all chapter body hashes, and the specific layout of the disclosures in each served header.

The [graph status comparison](edge-basis.py) reads the saved handover copy of `connections.jsonl` and the current graph. It checks the five per-work link totals against their record relationships and separate proposal counts. The two rejected relationships are retained in the breakdown.

The [release evidence script](release-evidence.py) links selected test receipts to this release. It reads the private command log and the audit files. A new build needs its own receipts and identifier. Consult the [release checklist](../../RESEARCH_VERIFICATION_CHECKLIST.md) to run the checks themselves. Run [report-links.py](report-links.py) after the receipts are written to check every local evidence path, the book links against the served page inventory and each saved evidence digest.
