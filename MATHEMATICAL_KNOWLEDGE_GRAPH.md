# Mathematical knowledge graph

## Authority and identity

The chain runs from the immutable publication to its approved web edition, extracted passage, optional editorial description and finally proposed or cited links. Text resides in the public edition or approved archive, never in an unbounded directory scan. A DOI can cover multiple companions. Distinguish a work, a version of that work, one public representation and an individual section. Read provenance, conceptDoi, version DOI, status, licence and any supersession fields together. Citation history is independent of mathematical verification.

- scripts/research/sources.mjs reads the retrospective public sources. source-text.mjs preserves anchors, text and TeX annotations from known HTML and Markdown readers. Historical PDF text is positional and can split arguments at a page boundary.
- scripts/research/editions.mjs reads the authorised shared catalogue, rejects missing publication records, checks source hashes and captures complete labelled TeX blocks. Dedicated PDF-derived chapters have coordinates and linked original typesetting.
- scripts/research/records.mjs identifies individual records. Explicit manuscript blocks have priority. Where a reader lacks block boundaries, a numbered header and the next heading delimit a candidate passage. It can include surrounding prose or miss material. The authoritative section remains retrievable. Method mentions and proposed clauses require manual checking.
- scripts/research/discovery.mjs assigns extensible facets, tests compatible ground clauses, compares structural signatures and proposes research questions. See AI_DISCOVERY_INFRASTRUCTURE.md for the actual search limits.
- scripts/research/build.mjs validates and partitions the data. research-audit/research-lock.json pins the generator, source fingerprints and graph revision. A clean build reconstructs public/research-data from checked-in inputs. Never copy machine-specific caches into a publication.

## Reviewing revisions

Editorial notes in content/research-editions/annotations.json are pinned to text, URL and version in annotation-sources.json. Run `node scripts/research/review-annotations.mjs` and use `--show <ID>` to inspect a changed target. Read the cited source, recheck hypotheses, exceptions and every logical predicate and amend the annotation. Accept a reviewed target with `--accept <ID> <token> "review reason"`. Check relationships.json separately with review-citations.mjs. A change of page or typesetting can alter a locator even when mathematical meaning survives. Verify each side independently. Never batch-approve a changed graph.

PDF transcripts can lose the structure of matrices, signs and stacked expressions. The transcriptionWarning field is inherited by section and record exports for those sources. Treat a vector display or the deposited PDF as authoritative.

## Reading a record

For envariance:theorem:3.1 the work is envariance, type theorem and manuscript number 3.1. The identifier persists across edits to the wording. Numbered results whose numbers collide within a work take a section suffix. Derived passage identifiers can change with their text. For a renumbering, section move or changed scope explicitly preserve the old reference and supply an alias or version migration before release. Never assume a reused number denotes the same result.

Use the work index, find the record, then fetch parts[record.part]. Use textParts for the enclosing text. Positions count UTF-16 units of cleaned text from the start of the section, sometimes pointing to the containing block. Page can be the first page of the chapter when an exact page is unavailable. Exact mathematical citations require checking the publication. Section anchors and page ranges take priority over estimates.

A record stores kind, title, text, source URL, work, version, section, extraction origin, review status, publication status, mathematical status and structures. parent links a derived clause or technique to the source. An editorial annotation is independent of the text. Consult public/research-schema.json and public/llms-full.txt.

## Equation labels

Each display has its own local record, anchor and source text. Some PDF panels contain multiple successive equations. In those records `numbers` lists all right-margin labels in reading order and `number` denotes the first. The graph retains the group to preserve its alignment and shared assumptions. A number quoted in prose is not a new display. Inspect the complete block, including any annotations and the PDF, before extracting an individual term.

## Editing logical records

Add an entry under the exact result ID in content/research-editions/annotations.json. Use the envariance and quintic entries for examples. Preserve the source section, printed page, hypotheses, conclusion, proof technique, relevant limitations and explicit quantifiers. Attach optional ground logic only where the subject, units and identity of the objects have a precise meaning. Add a shadow description only where an actual observation map, its fibres, the recovery target and remaining ambiguity can be stated. Keep analogies explicitly proposed. Annotating a result never edits its original text.

Add evidence-backed edges in content/research-editions/relationships.json. Each source array is a joint premise. Read the relationship type for direction. For example input-to-proof points from input to consuming result, whereas proof-of points to its statement. A source-reference records the author's citation or an identified mathematical step. It does not certify the proof. Pin the exact evidence URL, version and SHA-256 of each source text. Record what the reviewer checked and preserve contrary evidence. Run `node scripts/research/review-citations.mjs` and follow its per-edge review instructions. Do not replace digests indiscriminately.

The live automatic queue is recreated from the active corpus, including earlier questions. If a premise changes, recheck each affected edge. Retain historical evidence separately and classify stale, rejected, disproved and conjectural relations explicitly. A mathematical status of established or conditional requires the cited argument and its stated premises. Independent verification needs a separate documented review. An extractor check cannot confer either. Exclude rejected or obsolete reasoning from the active premises.

## Repairs

- Missing source or anchor: inspect the work and original version, fix the authoritative reader and regenerate the index.
- Stale digest: compare old and new statements, proof obligations, reference direction and source version. Re-review or retire the affected relationship.
- Missing structure: add a defined facet and tests before assigning it. Avoid bare word overlap as evidence of a transfer.
- Export mismatch: compare the source fingerprints and generation scripts with the lock. Restore damaged sources or run the intentional update after review. Validate before handoff.
- Record count changes: inspect the coverage report by work and kind. Counts alone cannot prove mathematical fidelity.

## Evidence paths and qualifications

Use the [cross-domain checklist](research-audit/cross-domain-discovery/MAINTENANCE.md). Each work summary record lists zero-based relations indexes. The discovery trail files are views of existing IDs with exact fragment paths. The illustrations view links finite examples with actual passages, including same-wording locators in parallel editions. Check the local definitions before identifying two claims. Use kind and scope over historical ID spelling. Two line-wrapped citations retain theorem-shaped IDs as context passages. For a numbered display, pageSource printed-label identifies a checked physical page. Prefer a qualified physical page in proposal evidence over a chapter opening.
