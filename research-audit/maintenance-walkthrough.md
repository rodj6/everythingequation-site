# Maintenance and transfer review

Independent source and instruction walkthrough, 15 December 2026. This records the checks made during integration. The release checklist remains the operational guide.

## Following an edition from source to release

1. A fresh maintainer can enter through either README.md or AGENTS.md. Both lead to START_HERE_AI.md, which links the integration, graph, discovery and release documents. The site uses Node 24 and the checked npm lockfile. The installed Next guides describe this site's framework version.
2. For a revised publication, begin with the existing source record, DOI and immutable PDF. A web transcription correction can retain the same publication identity. A different published version needs its own identity, checksum and edition route, with the older citation preserved and the shared work identity made explicit. Inspect the older version in the generated catalogue and verify its exclusion from active matching.
3. Follow the entry through content/papers.yaml, the approved catalogue, chapters, programme pages and Atlas. For a shared edition check the PDF hash and, where supplied, the original TeX hash in crossrefs.json. The public HTML supplies text to the research index. Changing only a Markdown transcription cannot correct the indexed HTML.
4. Review annotations and citations on the selected version. Inspect changed source pins one at a time with the two review utilities, compare the proof and surrounding conditions and record the reasoning before accepting a change. Compare the old and revised missing ingredients in both directions. Look specifically for links which should have disappeared.
5. Run research:update, inspect coverage, differences in the lock and candidate comparisons, then follow the release checklist through verification, production build, security, type checks and static link checks. Test both browser views and direct HTTP downloads. Follow one work index into a record and its evidence.
6. On the destination checkout, keep its Git metadata and local settings. Include the source changes, lockfile, .gitattributes, .gitignore and relevant CI configuration. A clean prebuild needs research-audit/research-lock.json and the author editions' research-audit/sources/*/crossrefs.json. Retain the reviewed audit inputs needed to regenerate coverage. Generated public/research-data is ignored and reproducible. Keep credentials, unapproved research and working files entirely outside transferable sources. Git visibility is separate from website visibility.

## Observations reported during review

- Older site maintenance directions described committing after a normal build. The research workflow adds evidence review, graph regeneration and audit steps. Transfer, commit and deployment remain with the owner.
- The shared-adapter review identified a hardcoded current status and a display-number parser which only recognised bracketed numbers. Both issues were corrected before the release build. Check supersession metadata and reconstructed LaTeX tags on any subsequent revision.
- Git ignore checks confirmed exclusion of public/research-data and tmp. The research lock, author cross-references, approved downloads and workflow configuration were visible. New ignore rules cover standard environment files and Python bytecode. A scan of untracked text inputs found no matching user-directory paths, standard private-key headers or common API-token patterns. This limited scan cannot prove absence of sensitive material.
- CI invokes the production build and research verification. The production prebuild reconstructs generated resources from reviewed inputs. A machine carrying an older generated export may encounter stale files. Inspect the old manifest and use the documented update path. Keep unexpected files out of the public tree while reviewing them.

This was a local inspection of the source, release instructions, Git inclusion rules and generation paths. No remote CI, account configuration, GitHub transfer or deployment was attempted. The separate PDF source maps, transcription review and production evidence record the checks actually run against this edition.
