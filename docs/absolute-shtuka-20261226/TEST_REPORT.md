# Integrity and verification results

All checks were repeated on the refined local build, 27 December 2026. "Original" means the untouched copy of the delivered package, kept outside the working folder.

## Integrity

| Check | Result |
| --- | --- |
| Protected manifest | SHA-256 `be03c5b3f83d66a15b9e1040c8eea3fbbff233fef5d988f84a80a01fb18491f7`, as delivered |
| Astra's protection check on the finished package | Passed: 182 protected files unchanged, 86 concordance rows, 55 further references |
| Same check comparing the copy inside this site | Passed: rebuild matched |
| Files that differ from the original package | `exhibit.css`, `instrument.js`, `entrance.css` and the regenerated `index.html`. Nothing else. |
| Page as served at `/arithmetic/absolute-shtuka` | Identical to the verified build, 4,789,003 bytes |
| SHA-256 of the page | `9a7ee175327b54779eacda7e7942f3ec4791807e9c6c174f5ac8af1721f67a8d` |

## Nothing lost, nothing hidden

The original and the refined version were opened side by side and compared element by element: same words, same markup, and visible in one wherever visible in the other.

| Compared | Screens | Differences |
| --- | --- | --- |
| Whole page, opened details, three layers, guided tour, every topic, every page of sources, key and search | 1440, 834 and 390 px wide | 0 |
| All five experiments, stepping through every control and its calculated values | 1440 and 390 px | 0 |
| All 153 reader sections | 1440 and 390 px | 0 |

The site's text edition was compared with the original's embedded record: 153 sections, 11,199 equations, 182,033 words, 773 section references and 141 sources. Differences: 0. No text or equation is cut off at 320, 390, 834 or 1440 px (85,880 items on 20 pages).

## The exhibition in use

| Check | Result |
| --- | --- |
| Astra's browser check (layers, tour, calculations, reader, references, 320 to 1600 px) | Passed |
| Keyboard | Every stop has a visible outline and is on screen; arrow keys turn the object; `/` opens search; Escape closes |
| Reduced motion | The object is still and complete; no animation runs |
| No graphics hardware, graphics too limited for the new lighting, or graphics lost while open | Astra's original drawing takes over; everything still works |
| Direct links to a section, and reloading one | Passed |
| Printing a section | Dark text on white |
| Outside requests and browser errors | None |

## The site

| Check | Result |
| --- | --- |
| Production build | Succeeded |
| Type check | Passed |
| Security policies | Verified for 1,999 built pages, and on all 2,004 live addresses. A first run, made while other checks were loading the machine, had two dropped connections; both pages passed 20 out of 20 alone, and the full run was then repeated cleanly. Site-wide policy unchanged. |
| Page and link check | 383 pages, 43,199 links, 34,889 equations, 0 faults |
| Address and checksum check | 285 requests, 0 errors |
| Test suites | 172 tests, 172 passed (five new ones for the exhibition, one for its security policy) |
| Research index, discovery, citation, annotation and trail checks | Passed; still 210 works |

## Not tested

- Real phones and tablets, Safari and Firefox. Screen sizes were tested in Chromium.
- A screen reader.
- The live hosting service. Check the exhibition's response headers there after deployment.

## Mathematics

No mathematical content was altered. The mathematics was not reviewed for correctness, because that was outside the brief. Nothing questionable was noticed while integrating it.

## Noticed, not changed

An address that does not exist under `/papers/` shows the normal "not found" page but logs one React warning in the browser console. Its likely cause is the menu highlight, which was there before this work. Visitors see nothing wrong.
