# The Absolute Shtuka: visual redesign and integration

26 December 2026, refined 27 December 2026. Visual and technical work only. Nothing has been committed, pushed or deployed.

- [TEST_REPORT.md](TEST_REPORT.md): integrity and verification results.
- [CHANGED_FILES.txt](CHANGED_FILES.txt): every file added or changed in this site.

## What a visitor sees

**The entrance** stands on The Arithmetic Behind the Shadows, directly after the contents. Two cast-bronze doors carry the entrance drawing's own rings in relief. They part as the visitor scrolls, and the object is standing behind them. The words stay in front of the doors throughout and are the approved ones, unchanged.

**The chamber** is a domed rotunda of veined marble and gilded bronze, with lit niches and a still pool. The object hangs over the pool as a live three-dimensional instrument of gold, glass and light. It assembles itself on arrival, then turns slowly. Visitors can drag it, use the arrow keys, open its layers, take the guided tour or pause it.

**The chapters** open on three other places in the same chamber: the niches above the pool (experiments), the dome and its star-filled eye (mathematics), and the wall of bronze dials (sources).

**Reading** is set in finer type, with brass rules and dark glass panels around the text.

## Refinement, 27 December 2026

A second pass to bring the same design closer to a photograph. The layout, composition, navigation, wording, controls and mathematics did not change.

- **The live object:** its rings now reflect one another, the chamber around them and the light at the heart. The gold carries a turned grain and fine engraving. The crystal bends what is behind it. Shadows soften with distance. Edges are smoothed over several frames, and metal blurs naturally when spun fast.
- **The chamber:** rendered again in Blender, a third larger, with dressed stone, naturally veined marble, worn bronze and a slabbed floor. The pool's ripples are calmer.
- **The chapters:** the same three views, rendered again. The dome's eye now opens on a realistic night sky.
- **The entrance and sharing picture:** retaken from the refined object. The bronze doors are unchanged.
- **Speed:** measured on the same laptop against the first version, 49 to 56 frames a second against 46 to 48 at 1440 x 900, and about level at phone size (58 to 59 against 59 to 60). The picture lowers its own resolution on slower machines, as before.

Only `exhibit.css` and `instrument.js` changed in the exhibition package. A browser whose graphics cannot support the new lighting shows Astra's original drawing.

## What changed in the exhibition package

Only the three files the brief allows:

| File | Change |
| --- | --- |
| `presentation/instrument.js` | A live WebGL object and chamber. Astra's drawn object is kept inside, unchanged, for browsers without graphics hardware. |
| `presentation/exhibit.css` | Astra's stylesheet, followed by the new styling. |
| `presentation/entrance.css` | The bronze doorway. |

`index.html` was regenerated with the original protected builder.

One fault was corrected in the stylesheet. The embedded reading font had been named `Serif`, which CSS reserves, so browsers never showed it. It now has its real name, Source Serif 4, and displays as intended.

## How it is served

The exhibition is one self-contained file, kept at `content/exhibitions/absolute-shtuka/index.html` and sent byte for byte at `/arithmetic/absolute-shtuka`. The address with a trailing slash redirects there.

It has its own security policy, stricter than the rest of the site: only its own four scripts by exact fingerprint, no network access, embedded fonts and pictures only. The site-wide policy is unchanged. Placing the file in `public/` would have meant either loosening that policy or having the page blocked.

## For search engines and AI systems

- A complete text edition at `/arithmetic/absolute-shtuka/mathematics`: an overview, 17 records and the 141 sources, all readable without JavaScript. Every word is read out of the verified file.
- `/arithmetic/absolute-shtuka/manifest.json`, plus entries in the sitemap, `llms.txt`, `llms-full.txt`, the research graph and the illustration catalogue. The exhibition is catalogued as an illustration of the six papers, never as new evidence.
- Links from the main menu, the footer, the arithmetic programme, the Observatory, the six papers' pages, the library and Discovery.

## Two limits to know about

1. The protected page has a title and description but no canonical or social-sharing tags, and adding them would alter a protected file. The canonical address is therefore sent as a response header.
2. For the same reason, link-preview robots such as Facebook's and Slack's are sent to the text edition, which carries the sharing picture. People and search engines are not redirected.

## Changing its appearance later

See "The Absolute Shtuka" in [SITE_MAINTENANCE_MANUAL.md](../../SITE_MAINTENANCE_MANUAL.md).
