# Release routine for research and illustrations

[Audit index](README.md) · [Integration manual](../../RESEARCH_INTEGRATION_MANUAL.md) · [Full release checklist](../../RESEARCH_VERIFICATION_CHECKLIST.md) · [Production evidence](VERIFICATION.md)

Use Node 24 from the site root, offline, with the approved lockfile and local browser tools. The standard test origin is loopback port 3218. Identify its owner first. If occupied, preserve that server and build separately. The [verification notes](VERIFICATION.md) describe the port substitution used here. Keep previous releases, audit ledgers and uncommitted work safe outside the export tree.

## Before regeneration

1. Record Git HEAD, staged and unstaged state, untracked files and a restorable byte copy including ignored exports. Save the old research lock, manifest, work indexes, proposal and decision histories. Never attribute an edit from file dates.
2. Verify publication rights, exact edition, DOI, source and PDF checksums. Follow the existing reader adapter, registry, Atlas and source comparison procedure. Check chapter and result boundaries, printed tags and proof scope. For IV–VI the physical page ledger must name the approved PDF and every ordered printed label. A new format needs its own comparison. Keep static transcripts and the 279 streamed V chapters testable independently.
3. Use stable IDs. A new version needs its own identity and explicit supersession. Check every dependent pin and move or retire stale proposals through review. On withdrawal remove all public representations and stale generated copies, retain lawful historical notices and archive prior decisions privately before removing obsolete live rules. Check both server output and source registries.
4. For an instrument use the [guide](../../src/app/arithmetic/observatory/guide.ts), approved source assets and saved views. Check letter-for-letter fragment, PDF position, work and record. Without a record use a verified passage anchor. Extend the instrument fixtures and cross-check the Atlas and programme. Keep illustrations outside work and evidence-supplier counts.

## Commands

Run each command in order. Investigate a failure before advancing to publication. For unchanged readers no conversion is needed.

```powershell
node scripts/research/review-annotations.mjs
node scripts/research/review-citations.mjs
npm run research:update
npm run research:discover
npm run research:validate
npm run research:verify
node research-audit/cross-domain-discovery/trail-check.mjs
node research-audit/discovery-audit.mjs
node research-audit/graph-quality.mjs > research-audit/graph-check.json
python -B research-audit/validate-exchange.py
npm run verify:metadata
npm run test:rh-museum
npm run test:security-headers
npm test
npm run build
npm run typecheck
npm run verify:security
node scripts/research/monograph-trace.mjs --verify
node research-audit/iv-vi/delivery-errors.mjs
node scripts/research/check-site.mjs
npm run verify:relational-awareness
npm run verify:continuity-note
npm start -- -H 127.0.0.1 -p 3218
```

Use PowerShell 7 for UTF-8 redirection. Run browser and HTTP checks in another terminal with PLAYWRIGHT_ROOT and CHROME_BIN set as in the checklist. The two Python helpers require the site's existing local validation packages. For a trial with a changed discovery snapshot, first compare every added, changed and missing proposal. Only after review use `node research-audit/discovery-audit.mjs --refresh` and rerun its read-only mode. This private inventory carries no decisions. Recheck prior publication audits after source changes.

```powershell
node scripts/research/http-check.mjs
npm run verify:quantum-site -- http://127.0.0.1:3218
npm run verify:consciousness-site -- http://127.0.0.1:3218
npm run verify:rh-museum -- http://127.0.0.1:3218 --all
node research-audit/cross-domain-discovery/served.mjs
node scripts/research/browser-check.mjs
node scripts/research/chapters-check.mjs --static
node scripts/research/layout-check.mjs
node research-audit/source-window-browser.mjs
node research-audit/vector-browser.mjs
node research-audit/cross-domain-discovery/ui-check.mjs
node research-audit/cross-domain-discovery/math-checks.mjs
node research-audit/cross-domain-discovery/math-trails.mjs --published --pdf 3218
```

Complete the [arithmetic and Observatory suites](../../RESEARCH_VERIFICATION_CHECKLIST.md#arithmetic-programme), including the five browser modes. Finish with `node research-audit/reconcile.mjs`, `node research-audit/iv-vi/coverage.mjs` and `node research-audit/arithmetic-release.mjs`. Repeat update and validate, compare the manifest bytes and perform a clean build in an empty output directory. Keep historical benchmark cases fixed. Use new versions of the reports for a new release.

## What still needs a person

* Compare [structural-review.json](../structural-review.json) with the saved run. The update automatically screens the whole current result and question pool. Validate and verify recompute the queue and reject stale copies. This queue is private reading material. Inspect older results with new questions, new results with older questions and old pairs whose interpretation changed. Recheck same-word false matches and different-word alternatives. A quiet queue may signal unsupported notation.
* Follow each shortlisted endpoint into the chapter and PDF. Name the domain, operation, preserved data, lost information, common choices, units, approximation bounds, degeneracy and falsifier. Reproduce a finite example. Keep unresolved assumptions explicit. The optional `logic.witnesses` object binds fully qualified names to fixed choices, for example `{"model:frame":"calibration-A"}`. The search rejects conflicting choices. Unrecorded choices remain a human obligation.
* New public AI readings belong in [comparisons.mjs](../../scripts/research/comparisons.mjs) with individual text, location, PDF and version pins. An edition or passage change stops generation until reviewed. Confirm citations and annotations independently. Keep failed analogies in the audit. Query decisions with `node scripts/research/decisions.mjs --show ID`. Only an authorised reviewer may append a dated disposition tied to that evidence digest. Never overwrite history or promote a proposal through scoring.
* Check the counts in prose as well as numeric fields. For consciousness the [common check](../../scripts/check-consciousness-programme.mjs) reconciles fourteen distinct DOIs, including five configured companion papers, with the manifest and hub. When that inventory changes, reconcile the individual publication records before updating the expected subtotals.
* Recovery starts at the failing source, export or decision. Compare the two editions and their digests. Restore damaged files from the saved baseline selectively. Rerun the smallest failing check and the full affected release chain. Rebuild the disposable cache only when warranted. A stale lock calls for reviewing the inputs, never a hand edit. No automated result confers proof, authorship, publication consent or crawler indexing.
