# Mathematical discovery for EverythingEquation

Read [START_HERE_AI.md](START_HERE_AI.md) and [the integration manual](RESEARCH_INTEGRATION_MANUAL.md) before updating a paper. The [graph guide](MATHEMATICAL_KNOWLEDGE_GRAPH.md) defines the source hierarchy and stable identifiers. This guide covers the local matching code, its limits and the review process. Keep development documents and the private audit outside the public exports.

## Reproduce a search

Run the following commands at the website root using Node 24. The matching engine itself uses Node's standard library and needs no credentials or network connection.

```sh
npm run research:update
npm run research:discover -- quintic
npm run research:discover -- 'observable-completion'
node --test scripts/research/discovery.test.mjs
node scripts/research/review-annotations.mjs
node scripts/research/review-citations.mjs
npm run research:verify
```

The update regenerates data from approved inputs and reassesses both old and new targets. The discovery command filters the resulting queue by ID or text. Use the [worked cases](research-audit/discovery-findings.md) for actual queries, calculations, counterexamples and open obligations.

To see every step considered for one annotated target, run this in PowerShell from the site root after the update.

```powershell
@'
import fs from 'node:fs'
import { traceRequirements } from './scripts/research/discovery.mjs'
const records = fs.readFileSync('public/research-data/results.jsonl','utf8')
  .trim().split('\n').map(line => JSON.parse(line))
console.log(JSON.stringify(traceRequirements(records,'quintic:corollary:2.4'),null,2))
'@ | node --input-type=module
```

This query reads the result collection. For an ingredient or other target outside that collection, include its record and any applicable premises as well. Keep one row per ID. The `missing` field lists premises for which this search found no matching indexed supplier. They may be proved in the very same manuscript. Inspect the actual proof before recording a research gap.

## Follow a candidate to the source

For a passage in Sounding the Source, open `/research-data/work/sounding-the-source.json`. Follow its `readingIndex` to find the proof of Theorem 9.3 in section 9. Look up each of the two record IDs in the work index, then follow `parts` for the exact records and `textParts` for the full section. The graph exposes the same relation in the opposite direction from the proof to the result. The worked experiment lives at `/framework#fifth-observation`. A finite illustration cannot establish a universal sufficiency claim.

See the [graph guide](MATHEMATICAL_KNOWLEDGE_GRAPH.md#evidence-paths-and-qualifications) for the differences between a proof, a scoped argument, an earlier source and a discussion heading.

Under `/research-data/` use `papers.jsonl` and `work/<id>.json` to select a publication. Locate the desired record in the work index and request its referenced part via `parts[record.part]`. Consult the enclosing text, linked definitions, exact numbered result, proof and original version. The approved manuscript governs any disagreement about a formula, especially diagrams and typography in PDF-derived passages.

- `connections.jsonl` contains relationships with their own status. A `source-reference` documents an identified citation or use in the source. It makes no independent mathematical claim.
- `problems.jsonl` and `ingredients.jsonl` include authored questions and proposed readings. Read `origin` and review status before attributing a question to the author. `researchQuestion` describes selected objectives, constraints, partial results, failed routes and further requirements. The parent record locates the relevant passage.
- `discoveries.jsonl` carries proposed questions, source IDs, target, matching method, reason, relevant conditions, gaps, differences, next test, evidence and score. `translation` can map individual operands or proposed objects. `translations.jsonl` and `source-readout.jsonl` allow those views to be fetched separately.
- Treat a `sources` array as the set to investigate together. In a chain, inspect `steps` for the actual direction of each dependency. A joint proposal may require multiple results and further unrecorded assumptions.

The live queue is recomputed from the active corpus. A missing candidate may have lost an endpoint, failed an eligibility or ambiguity check, exceeded a search limit or fallen outside the supported notation. Disappearance says nothing about mathematical validity.

## Matching methods

All matching lives in `scripts/research/discovery.mjs`. The public API accepts ordinary record objects and returns JSON-compatible data. `discover(records)` rejects duplicate active IDs, compares records without a publication-date cut-off, deduplicates and orders proposals deterministically. Published suggestions have status `proposed` even when a complete chain appears to fit.

| Method | Evidence used | Score |
| --- | --- | --- |
| Ground predicates | All indexed premises matched, or a partial trace with named missing conditions | 95 or 70 |
| Ground predicates | Comparison of bounds, polarity, shared side conditions or possible redundant assumptions | 85 |
| Editorial comparison | A written comparison of particular source passages, with an explicit mathematical test | 90 |
| Ordered formula shape | A shared formula pattern against a requirement or another result | 65 or 55 |
| Directional capability index | A distinct need, possible supplier and secondary structural evidence | 45 plus 5 per shared facet, capped at 75 |

Scores set the reading order. They have no probabilistic interpretation. An editorial comparison reflects research reading during preparation of the index. It is separate from an automatically identified match. See `evidence` for record IDs, versions, source links and digests. IDs identify questions, so a repeated candidate ID does not guarantee unchanged evidence.

### Structure, methods and syntax

`classify(text)` recognises facets after Unicode NFKC, case, hyphen and spacing normalisation. It leaves source text untouched. `taxonomy` exposes the vocabulary and descriptions. An occurrence of “injective” in a negative result can still tag that result with injectivity. Facets establish subject matter only.

The capability index uses different patterns for the required and supplied roles, plus a distinctive second facet. For instance a claim about a compact embedding can be compared with a request for compactness in the same specialised setting. Check the topology and uniformity. Simple negation screening, a 1,600-character text window and selective phrases trade recall for a short queue. A supplier bucket over 40 is suppressed. Only one prompt per ordered work pair and capability survives.

`formulaShape(latex)` recognises restricted, balanced relations with 11 to 140 tokens, one top-level comparator, multiple operators and repeated operands. The matcher looks in dollar-delimited expressions up to 460 characters. It preserves operator order, numeric literals, comparison direction and repeated-symbol patterns under positional renaming. Unsupported macros, malformed brackets and common templates with more than 20 occurrences are skipped. The operand map is a syntax hint. It cannot infer units, types, quantifier scope, commutation, equivalence after algebraic rearrangement or even whether substitutions are admissible.

The editorial rules select particular named results or source-anchored tasks. Ambiguous or absent selectors suppress the comparison. Preserve the test of transfer, obstacles, negative evidence and any missing lemma. Apply the source–readout description only when the source, observation map, fibres, target and lost information have a substantive interpretation. Keep the original formulation accessible.

### Logical conditions and chains

Annotate a result in `content/research-editions/annotations.json` under the exact record ID. Follow `envariance:theorem:3.1` or `quintic:corollary:2.4`. Record printed page and section, hypotheses, conclusion, techniques, proof outline and limitations. Optional `logic.requires` and `logic.provides` arrays encode conjunctions. Add a condition only after checking its scope in the source. A string denotes a named ground predicate. Objects support arguments, signs or bounds. The following example illustrates syntax only.

```json
{
  "requires": [
    {"predicate":"model:admissible","arguments":["class-A","model-1"]},
    {"predicate":"model:degenerate","arguments":["model-1"],"polarity":false}
  ],
  "provides": [
    {"predicate":"model:cost","arguments":["model-1"],"op":"<=","value":4,"unit":"states"}
  ]
}
```

Use fully qualified, stable object identities including any fixed choices or domains. Different uses of a letter must stay distinct. The engine matches the predicate name, ordered arguments, units and symbolic or numeric kind. Numeric comparisons accept `<`, `≤`, `=`, `≥`, `>` and the ASCII spellings `<=` and `>=`. Inputs must be finite JavaScript numbers within the safe integer magnitude. Avoid rounded constants when exact arithmetic matters. `comparePredicates(offered, needed)` returns `same`, `stronger`, `weaker`, `overlap`, `incompatible` or `unrelated`. Strict endpoints matter. Only the first two relations supply a need.

`traceRequirements(records, id, limits)` searches backward through the index of offered predicates. Every premise must be considered. Incompatible side conditions discard joint branches. The active stack detects self-support and a second check rejects combined cycles. Inspect `chains`, `steps`, `missing`, `incompatible`, `cycles` and `truncated`. Defaults are depth 6, breadth 24 and 1,024 supplier attempts per search. The public queue retains up to three nonempty paths per target. The query API can return additional alternatives. Empty results and cutoffs are inconclusive.

A requirement cannot supply a result. Draft, private, rejected, disproved, stale, superseded, withdrawn, historical, legacy, proposed, conjectural, resolved, closed or retracted status values exclude premises. Selected proposed readings of public passages can prompt a comparison. They cannot discharge a logical premise. No suggestion is recursively inserted as a fact. A full trace attests only to the encoded conditions. The engine lacks variable unification, general quantified inference, exact rational arithmetic, automatic unit conversion and a proof checker.

## Review and revisions

1. Read every new source and its dependencies. Add or update approved metadata and preserve old identities. Check the paired statement, proof and hypotheses. For numbered questions preserve the wording, location and version. Keep an editorial decomposition in its own ingredient record. `problemRecords` implements selected decompositions and numbered question extraction in addition to the general source adapters. New paper formats may need their own boundary rules. For each new or revised annotation inspect `node scripts/research/review-annotations.mjs --show RECORD_ID`. After checking the original and correcting any differences, pin the evidence with `node scripts/research/review-annotations.mjs --accept RECORD_ID REVIEW_TOKEN "Describe the source comparison"`. The token comes from the inspection output.
2. Review proposed matches in both directions. Check domains, base fields, topology, ordering of limits, parameter ranges, observables, existential choices, error models and quantifiers. Look for one common witness, then try a boundary case or counterexample. A matching predicate must mean the same thing for both objects. Keep failed transfers with their precise failure condition.
3. Inspect explicit source links in `content/research-editions/relationships.json`. Run `node scripts/research/review-citations.mjs`. For a changed link use `node scripts/research/review-citations.mjs --show EDGE_ID`. Check the printed proof and nearby text as well as the displayed endpoints. Only if the same claim still holds, use `node scripts/research/review-citations.mjs --accept EDGE_ID REVIEW_TOKEN "Explain precisely what was checked"`. The token binds the wording, direction and current evidence. Acceptance saves the previous pins. A missing endpoint requires an identity review. Never refresh all pins automatically.
4. Preserve evidence and history for rejected, disproved, unresolved, retired or revised claims in the reviewed records or project audit as appropriate. A source pin covers the statement. A changed argument elsewhere may require reassessment even when that pin is unchanged. Keep mathematical status, extraction quality, review, provenance and publication status separate. Reserve independent verification for documented independent work.
5. Regenerate, check coverage and run the verification commands. Inspect source links, theorem IDs, new and lost matches and a sample of negative results. Update the private findings report for important changes. Automatic extraction can miss an unlabelled question, cut a proof at the wrong boundary or retrieve an already answered question. The generated catalogue alone cannot certify current research status.

## Recording a decision

The private maintenance file `content/research-editions/decisions.json` starts as an empty array. The generated research data includes review metadata. Use a public reviewer role and a concise mathematical explanation suitable for publication. Keep private correspondence and internal instructions out of every field.

1. Run `node scripts/research/decisions.mjs --show DISCOVERY_ID`. For a real inspection try `discovery-ea5eae8c8e5d9d78`. This read-only command re-extracts the approved sources, prints the original candidate, endpoint excerpts and an `evidenceDigest`. It works even if the candidate has already left the public queue. Read the cited manuscripts and verify their versions before deciding.
2. For a first decision add one object with the candidate's `id` and a `history` array. For a subsequent decision append to that same array in date order. Every entry needs the fields below. The most recent entry governs the public disposition.

| Field | Required value |
| --- | --- |
| `status` | `rejected` for an unsuitable transfer, `disproved` for a documented refutation, `conjectural` for a claim awaiting proof, or `reopened` for a fresh investigation after an earlier disposition |
| `reviewer` | Public reviewer attribution or role |
| `date` | Calendar date in `YYYY-MM-DD` format |
| `reason` | Mathematical explanation including the failing premise, counterexample or outstanding proof obligation. Include the exact location of any additional supporting argument. |
| `references` | Nonempty array of distinct source or target record IDs belonging to this candidate |
| `evidenceDigest` | The current 64-character SHA-256 value from the inspection output |

3. Run `npm run research:update` and `npm run research:verify`. Confirm that a rejected, disproved or conjectural proposal appears with history in `connections.jsonl` and local work links and has left `discoveries.jsonl`. Reopening returns it to the proposal queue and retains the history. No decision can promote a claim into a theorem or logical premise.
4. If the evidence or reasoning changes, the build stops. Reinspect the new argument and append a decision with its new digest. If a candidate disappears, identify the exact cause and save its decision history and previous evidence in the private audit before removing its entry from the live decisions file. Review a replacement ID separately. A missing source, changed score or altered question may invalidate an earlier decision.

The module `scripts/research/decisions.mjs` exposes `applyDecisions(candidates, decisions)`, returning `active` and `retired` arrays, and `candidateDigest(candidate)`. The digest covers the proposal and its versioned evidence. It ignores disposition, review label and history. This mechanism checks the review's attachment to the available evidence. It cannot verify whether the reviewer's mathematical judgment is sound.

## Extend and scale

Add a named facet with a definition and recognition rule to `facets`. For a new capability, specify distinct requirement and supply signals, a second constraint and the actual mathematical test. For a new family of explicit correspondences, add selectors and proposed mappings with source checks. Add positive, negative, withdrawal, ambiguity and revision tests in `scripts/research/discovery.test.mjs`.

A local semantic retriever can consume JSONL, select source IDs and emit fully attributed proposals in a separate review queue. Keep its version, method, parameters, source digests and limitations. Add it as a proposal generator only after checking publication eligibility, stable IDs and tests. It must have no ability to write authoritative predicates or upgrade status. No embedding model, remote service or optional AI provider is required by the current implementation.

The build caches extraction at work level. The matching pass rebuilds in-memory indexes on each update so that earlier targets see later results. Predicate keys and bounded template buckets avoid a general all-pairs scan. Repeated use of a single broad predicate can still produce quadratic comparisons. Large role vocabularies or branching searches can hit memory or breadth limits. For a large deployment partition by predicate, signature and source digest, persist reverse dependency lists and invalidate every dependent target before merging deterministically. Million-edge throughput has not been measured.

## Current cross-domain review pass

The [cross-domain checklist](research-audit/cross-domain-discovery/MAINTENANCE.md) accompanies the original workflow. npm run research:update runs the private [structural screen](scripts/research/screen.mjs). Both validate and verify recompute its contents. Thirteen families compare different formulations, including finite spans versus positive cones, conditional ranks versus centred density changes pair-sum probes versus moments, parity summaries, joint correlations, centred logarithms, marked slopes, inertia, squared distances and injective changes of scale. No score or logical offer comes from this queue.

[AI comparisons](scripts/research/comparisons.mjs) use the editorial score and status with explicit origin, exact endpoint and PDF pins. The full builder fails on a missing or changed pin. A repeated formula with the same caption is excluded from syntax proposals. Logical offers require a result kind. Open problems may still receive offers. Optional logic.witnesses holds shared, fully qualified names and fixed values. Conflicting assignments eliminate a joint branch. This is an equality check on names, with no inference about unrecorded quantifiers.

Use the trails and illustrations URLs from the manifest. Verify physical pages and source wording, inspect limitations, then read the linked results and their proof locators. The [audit](research-audit/cross-domain-discovery/README.md) includes a frozen benchmark and retrieval examples.

### Observatory publications

The first Signs publication uses the same matching engine as the core papers. Look up `two-geometries` in the work index and try `sign-orbits`, `distance-geometry` and `character-sums` in the structure indexes. The problems in §§6 and 8.2 keep the original text separately from the corresponding editorial ingredients. A question in one edition needs a current status check. The optional `research` field in an instrument entry links the associated publication and exhibits. Its saved plates remain in `examples`. Where a trail cites a passage in that publication the illustration can also include this research link.

For revisions, follow the [Signs comparison audit](research-audit/two-geometries/discovery.md). Keep older readings and decisions intact. Review both sides of every new rule in `comparisons.mjs`, including physical PDF pages. After the standard research update run the private review and finite checks and compare candidate evidence before accepting a revised snapshot. Never treat an automatically suggested comparison as a premise.
