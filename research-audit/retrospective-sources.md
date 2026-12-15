# Retrospective source inventory

Run `node scripts/research/retrospective-audit.mjs` to rebuild [the detailed inventory](retrospective-inventory.json). This audit concerns the existing collections. The ten new publications belong to their own adapter.

The source adapters account for 148 pre-existing public registry entries, the available parent and companion materials, separate releases, the monograph, the RH Museum reader and two related galleries, six research articles, eight consciousness guides and 18 public problem records. The total is 189 sources across 6,165 sections. It includes publication versions, editorial resources and research targets. Counting these as 189 distinct papers would inflate the result.

There are **152 publication DOIs grouped under 140 Zenodo concept DOIs**. Each of the current individual deposit records carries a CC BY 4.0 licence and credits Jeremy Rodgers. Three source–readout companions share the respective primary deposit under `parentDoi`. The Yang–Mills paper and its technical companion share one DOI and retain their separate web and PDF routes. Axiom Math's separate, attributed third-party report is identified by its gallery and local CC BY 4.0 PDF. The OpenAI gallery indexes the site's published proof guide and cites the external preprint. It does not copy the external manuscript.

A shared concept ID means the records belong to a release family. It guarantees neither interchangeable mathematical conclusions nor an identical role in the programme. In particular, the Riemann reconstruction versions 1 and 2 share a concept DOI with the version 14 Museum manuscript. The older Consciousness Field Theorem and the two consciousness monographs also share a concept DOI. The inventory preserves publication status, version-specific DOIs and the site's own supersession links separately.

## Public sources and attribution

`content/research-archive/deposits.json` is the offline identity snapshot for the 152 deposits. Its individual PDF links, publication dates, publisher titles, licence identifiers, version indices, checksums and concept DOIs are drawn from the exact public [Zenodo REST records](https://zenodo.org/api/records/18081205). The site adapter reads this curated file without fetching external resources. The publisher's MD5 is used only for matching deposited bytes. SHA-256 identifies each locally read document.

The archival collector downloaded the single licensed PDF associated with each of 92 historical or superseded public registry records, checked the declared file size, record, licence, credit, DOI, signature and MD5, and extracted plain text by physical page. The input PDFs stay in an ignored temporary directory. The ordinary build uses the page text and digests recorded in `content/research-archive`. The collector for locally hosted printed history adds the 980-page earlier Riemann reconstruction and 73 physical pages of the Axiom Math report. The Axiom gallery metadata originally counted 74 pages. All 94 PDF-only records retain page links and attribution. Check the printed mathematics whenever relying on a transcription.

## Earlier files that differ from Zenodo

Six pre-existing local publication files differ in byte content from the corresponding deposited PDF. Each remains intact. Each affected record exposes the local URL, its checksum, a comparison warning and the deposited PDF URL. The following examples compare text extracted on both sides. They demonstrate why both identities matter. They do not constitute an exhaustive erratum list or a mathematical equivalence assessment.

| Site edition | Local / deposit pages | Observed difference |
|---|---:|---|
| [Sealed or Leaky](https://zenodo.org/records/23077474) | 48 / 48 | Page 2 of the site PDF includes additional status wording about the conditional results and data translation. |
| [Relational Boundaries](https://zenodo.org/records/23075822) | 38 / 38 | Appendix references are worded differently, including on page 9. |
| [Learning Effective Interfaces](https://zenodo.org/records/23075824) | 37 / 37 | Several appendix references differ, starting on page 5. |
| [Identifying Binary Realizations](https://zenodo.org/records/23075828) | 15 / 15 | The website's PDF contains additional release-candidate and review language on page 1. |
| [Relational Development](https://zenodo.org/records/23190711) | 35 / 36 | The graphic labels on page 25 occur in the site's text layer. The deposited text gives a figure filename at that position. Subsequent page numbers differ. |
| [Physical Comparison](https://zenodo.org/records/23408737) | 26 / 25 | The introductory identity and layout around pages 14–15 differ. The separate technical supplement matches the deposit. |

The remaining matched local files retain their authoritative addresses. The web reading of the July monograph is identified by [its publication record](https://zenodo.org/records/21366204) and the site's own MDX chapters. The monograph PDF is external.

## Maintenance

- `node scripts/research/collect-history.mjs` fetches missing approved historical records only. It requires curl and pdftotext and does not run as part of the build. Check `research-audit/archival-access.json` for failures. Preserve the original digest before accepting any content change.
- `node scripts/research/collect-printed-history.mjs` reads the two listed local PDFs after checksum checks. The default pdftotext executable may be supplied through the PDFTOTEXT environment variable.
- `node scripts/research/deposit-identities.mjs --refresh` explicitly requests the public metadata for the DOIs in the inventory. Omit the option to reuse local response caches. Inspect metadata changes before regenerating resources. Future papers ordinarily use the separate research-edition workflow.
- `node scripts/research/retrospective-audit.mjs` checks public registry coverage, unique DOI records, formal block offsets, anchor targets, the RH dependency map and publication identities. The inventory distinguishes reader boundaries from page transcription. It does not classify a passage as mathematically verified.

Private instructions, legacy problem drafts, noindex pages and unpublished Atlas working texts are excluded. The public Atlas itself continues to use its existing machine graph. Older vector-based editions contain some visibly marked control characters in their accessible text. Refer to the linked original typesetting for those symbols. The page-only archive and the automated passage matches require mathematical review before they can support verified claims.

