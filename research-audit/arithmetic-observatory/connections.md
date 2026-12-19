# Arithmetic Observatory connections

## How readers find it

The six-paper programme still owns the papers and the original experiments. Its Observatory is an interactive companion at `/arithmetic/observatory`. Visitors can enter through the homepage’s starting points, the shared arithmetic feature on the homepage, Source & Readout and Research Map, the arithmetic programme, the publication library, the six publication and reading-edition landing pages, Discovery and the Reality Atlas.

The single navigation registry places Observatory immediately after Arithmetic under Programmes. The header marks only the longest matching route. This also supplies the mobile menu, footer, sitemap and the separate Paper V chapter shell. The original 88 em desktop threshold remains in place. The desktop row has narrower insets near the threshold and additional space above 102 em.

The programme’s Paper II discussion now leads directly to the Gaussian example in Flags. Its scope is the joint dimension calculation. Identification with the entire proposed absolute shtuka remains outside this demonstration. Paper I’s discussion leads to powers of 2/5 in Scale. Motion and Marks sit alongside the questions about arithmetic motion and period comparisons, with the restrictions on what those examples establish. The open-problem and research-status records remain unchanged.

## Progression from the existing experiments

| Starting point | Next step | Scope |
|---|---|---|
| Opening residue dial | Residues at depth four, comparing A with A + 16 | At zero the link explicitly uses 32, which has the same first five binary digits as zero. Both Observatory inputs must be positive. |
| 1 · Congruent matrices | Residues, matrix test | A fixed small pair makes a congruence with differing ranks visible. |
| 2 · Entropy | The signed and unsigned comparison in Lab 8 | The sharpness experiment stays here. The Observatory does not duplicate the entropy bound. |
| 3 · Gaussian steps | Flags, two cuts | Lab 3 varies the angular correlation at zero thresholds. Flags varies two thresholds under independence. |
| 4 · Translated spectra | Signs | Compare the ambiguity from reversal. The circle shift and the metric on local sign classes are different constructions. |
| 5 · Literal image | Image | Add a second slope, a motion filter and saturation to the original distinction between an image and its rational span. |
| 6 · Local reconstruction | Residues, image size | A diagonal example isolates the counting question. The two-row classification theorem stays in Lab 6. Tensors also links back as a distinct reconstruction example. |
| 7 · Prime returns | Rotation | Trace the orbit of one return, then the angle collision under joint returns. |
| 8 · Readout loss | Tensors | Compare another case of lost information. Matrix cuts and the full array illustrate a separate mechanism from the entropy exponent. |

## Evidence and retrieval

`src/lib/observatory.ts` derives instrument links from `src/app/arithmetic/observatory/guide.ts` without importing the engine. Exact reading URLs select the edition and chapter. This supports back-links from the original publications, the edition landing pages and the cited chapters, including the streamed Paper V footer. The compiled text, archival files and publication metadata stay intact.

* The guide contains 21 paper citations across 14 chapters. Twenty match 19 distinct stable records in the six existing work indexes by identifier, URL and physical page. Paper V Proposition 19.3 occurs twice. The unnumbered display about the order of a difference in VI §21.2 has its own page and fragment, without an asserted record identifier.
* `/arithmetic/observatory/manifest.json` lists instruments, equations, notation, limits, original sources, physical PDF pages, available Discovery links and the supplementary reading. `/llms.txt` lists the individual instruments and `/llms-full.txt` describes how to interpret those links.
* The site graph at `/graph.json` has one interactive exhibit and ten instrument nodes. Follow `has-interactive-companion` from `arithmetic`, then `contains-instrument`, then the 16 `references-source-passage` links into existing edition chapters. Each chapter link groups its cited passages with their URLs and record identifiers where available. The relationships describe editorial navigation. No logical dependencies, proof claims, new research publications, proposal changes or authority over the locked research graph are implied.
* Discovery supplies an additional group of matching interactive examples on text searches and identifies a cited instrument when its exact record is expanded. Publication and record totals exclude instruments. The Atlas uses its existing six paper nodes with ten curated reading links in `content/atlas/research.yaml`. These labels are also searchable in the Atlas. Publication feeds, article records and taxonomy entries are unchanged.

## Verification and maintenance

During development, the manifest and site graph returned HTTP 200. The graph contained all six Atlas entries with Observatory links. A local comparison of all twenty indexed citations matched their published work records. Scoped TypeScript diagnostics reported no errors in 17 changed TypeScript and TSX files.

Chrome checks on the arithmetic programme covered 320, 390, 768, 1280, 1407, 1408, 1440, 1457, 1536, 1632 and 1920 px. The first desktop trial wrapped the brand and left insufficient space at the threshold. After adjusting the spacing, the brand remained on one line with no document overflow at the tested widths. The mobile menu opened and closed with Escape at 320, 390, 768 and 1280 px. On the Residues route only Observatory had the current-page mark. The separate Paper V §19 response exposed both Image and Signs and the desktop menu without horizontal overflow.

After editing a guide, check the original passage and physical PDF page, including the cover offset for Paper VI. Review the paired Atlas reading link and regenerate the content maps through the repository’s normal update process. Run the following from the repository root against a local production server, substituting the actual port.

```sh
node research-audit/arithmetic-observatory/connections.mjs http://127.0.0.1:3000
```

The check compares the served machine resources, Atlas reading links, source fragments, original work indexes, reader links and publication back-links. Its result belongs with the production verification report. Browser checks remain necessary for the client-side search and menu interactions.
