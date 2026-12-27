# Signs and the two geometries

This is a site implementation and a finite numerical audit. The separate independent mathematical review described by the owner remains outstanding. The paper attributes the original Signs experiments to Jeremy Rodgers, the first four-prime obstruction and all-four calculation to Fable, the grouping observation to Dot and subsequent arguments, programs and manuscript work to Astra. See the [publication’s account](../../content/research-editions/two-geometries/contributions.md). The site checks below are new code, separate from the programs named in the paper.

## From experiment to publication

The original [Signs engine](../../src/app/arithmetic/observatory/engine/signs.js) and saved plates 17 and 18 remain intact. *The cost of one global sign* in [Research Findings](../../public/observatory/Research_Findings.pdf) explains the grid count on physical page 2, the cost of a single shared orientation on page 4 and the four-point test on page 5. The new paper explicitly traces this origin in §1.3 and reference [5]. Compare the original Findings conclusion about indicators before identification with Theorem 7.1, which covers the full quotient after identification.

The [guide](../../src/app/arithmetic/observatory/guide.ts) adds the source for the row count and ten passages in the new paper. One is the account in §1.3 and nine link to exact records. These are the sign orbit, four-point obstruction, midpoint test, sharp index bounds, positivity theorem, character calculation at 2310, classification of powers, visible factors and supplementary fraction. The collection, Signs, its JSON-LD and the instrument manifest lead to all four views. The research illustrations projection also reads the guide. These additions keep all ten instrument identities and all 21 original plate identities.

| Feature fragment under /arithmetic/two-geometries | Reading and visible checks |
|---|---|
| `#one-reflection` | §1.1, Figure 1, equation (2.1), Definition 2.1. At 210 the two counts for 1 and 29 are 14 and 30. At 15 the counts for 1 and 11 are 5 and 3. The grid plots every row, lists coincidences and explains each prime’s required sign. |
| `#two-geometries` | Equations (1.1), (3.2), (8.1), Proposition 2.3, Lemmas 3.2–3.3, Theorem 7.1 and Figure 4. Two selectors index every pair on the orbit of 1 at 2310. Compare exact fractions, distance and centred Gram matrices, and the seven signed coordinates. The negative direction in (6, 1) becomes positive in (7, 0). All axes are shown individually. The diagram does not imply a low-dimensional Euclidean embedding. |
| `#euclidean-test` | Proposition 3.1, equation (4.1), Theorems 4.1, 5.1, 6.1, 7.1 and Propositions 5.5, 8.1. Use the 210, 330 and 2310 buttons, then select other moduli or general weights. The examples include the rank-four cancellation in §6, an equality at dominance and a vanishing midpoint interval. The kernel power slider examines the uncentred matrix entry by entry. |
| `#hidden-prime` | Equations (2.3) and (9.1), Propositions 9.1–9.2. The two complete matrices agree after fixing the sign at p. Reveal the minimum for the selected pair. The three published pairs give 1/11235 and 1/11445, 1/749 and 1/763, then 1/107 and 1/109. Recovering n uses the even modulus and orbit of 1 assumptions. In general the matched product on one orbit gives m. |

## Verification methods

Run the [maintenance commands](../arithmetic-observatory/ARITHMETIC_OBSERVATORY_MAINTENANCE.md) from the site root. [The mathematical routines](../../src/app/arithmetic/observatory/sign-geometry.ts) construct the classes from exact prime powers, use both gcds and store integer reciprocal overlaps. They build the centred Gram matrix from distances using row and grand means, then diagonalise on the even sign characters. The graph of coordinates displays selected points on separate signed axes at a common scale within each mode. Exact chord numerators use integer character sums with denominator 1155. Numerical eigenvalues of magnitude at most 10⁻¹⁰ count as zero in the interactive readings. The positive-weight controls sample at most six coordinates and 200 powers from 0.01 to 2. These finite demonstrations do not prove the general statements.

All seven [Node tests](../../scripts/research/sign-exhibits.test.mjs) passed. The suite checks both introductory grids point by point, every base through modulus 90 including singletons and nonunits, all ordered pairs on the five paper orbits by row enumeration, sign reversal and the product rule, both transformations, direct double centring, orthogonal eigenvectors and reconstruction of signed squared separations. It checks all sampled powers for the thirteen arithmetic presets. An additional fraction-free elimination check verified every leading principal minor is strictly positive for the full quotient at exponents 1 and 2 through modulus 48. The [original numerical suite](../arithmetic-observatory/verify-mathematics.mjs) passed in read-only `--check` mode for all ten instruments. The original five outer files and 73 archive members passed the source inventory.

### Appendix A

The [independent Python implementation](appendix.py) uses exact fractions and integers. Run without Python optimisation so its assertions remain active. The output is [appendix.json](appendix.json). To reproduce the comparison in PowerShell 7, run

```powershell
python -B research-audit/two-geometries/appendix.py | Set-Content -Encoding UTF8 tmp/signs-appendix.json
if ($LASTEXITCODE -ne 0) { throw "A finite check failed" }
Compare-Object (Get-Content research-audit/two-geometries/appendix.json) (Get-Content tmp/signs-appendix.json)
```

- A.1 reproduced 224 ordered comparisons, the four outward rational intervals with 32 terms, the extra 0.62 bound and all seven pairs of Figure 4 entries.
- A.2 tested all 1,353,275 unordered quadruples of the 77 odd primes below 400. For each prime the two rational bounds with 60 terms agree on the floor after scaling by 2¹²⁸. An integer transform tests all seven nonconstant characters with the paper’s error bound. The all-four zeros use exact signed cancellations as in Lemma 6.2. The five rows agree, including their lexicographically first tuples. The counts are 1,335,474, 15,134, 1,566, 868 and 233.
- A.3 expanded the eight second-moment polynomials term by term with the minimum rule. Each branch has degree at most two in each variable. Equality on a 3 by 3 Cartesian grid certifies every polynomial identity on the fixed branch. The four Table 1 numerators and the four shifted remainders agree.
- A.4 enumerated all 20,147 nonincreasing lists, with 1,717 boundary cases of (5.1). An integer Walsh transform checked both index bounds, 30,831 quartet signs and 11,534 binary projection ranks.

These checks found no discrepancy with the tested examples or finite counts. They do not establish the proof for arbitrary moduli, real weights or exponents.

## Local production browser review

The [dedicated Chrome run](signs-browser.json) passed on the ordinary production build at loopback port 3218 with hosted analytics excluded. Chrome 159.0.8154.110 exercised all four research views, all sixteen arithmetic and general-weight settings, both transforms, all three matrix modes, both class selectors, the point list, the exponent slider and the supplementary measurement. All 27 distinct internal destinations resolved, including physical Findings links and the two original saved plates. The run reported no browser errors.

The tested widths were 320, 390, 768, 820, 1024 and 1440 CSS pixels, plus a touch viewport at 390 and static reading at 320. The selected comparisons, signatures and table values remained legible under inspection. On a narrow screen the matrix itself scrolls horizontally. Keyboard scrolling, Enter and Space, the range arrow key, reduced motion and touch all worked. With JavaScript disabled, the initial readings and the native minimum-overlap disclosure remained accessible.

Reviewed captures include the [210-point grid](signs-screens/reflection.png), [logarithmic axes](signs-screens/signed-axes.png), [chord axes](signs-screens/chord-axes.png), [mobile reading](signs-screens/mobile.png), [boundary case](signs-screens/boundary.png) and [supplementary fractions](signs-screens/reveal.png). The negative direction is distinguished by its signed eigenvalue and dashed interval. Overlapping symbols mean two coordinates are equal.

The [connection checks](../arithmetic-observatory/connections.mjs) passed for 48 HTML pages, ten instruments, seven research publications, 22 chapters, 31 source passages and 29 distinct indexed records. Signs has 14 links including the three Findings pages. Its four new exhibit URLs agree in the public manifest and research illustrations. Eight of its nine proposal trails reference this paper. The [Discovery and Atlas journey](../arithmetic-observatory/discovery-browser.json) reached Signs from Proposition 9.2 and the new Atlas entry. The older links to both Signs and Image from Paper V Proposition 19.3 passed as well.

### Regression checks on the original Observatory

All five production browser suites passed without recorded browser errors. They covered [ten instruments](../arithmetic-observatory/production-instruments.json), [21 saved plates](../arithmetic-observatory/production-plates.json), [15 interaction and static-reading checks](../arithmetic-observatory/production-journey.json), [110 layouts](../arithmetic-observatory/production-layout.json) and [keyboard, accessibility tree, magnification and contrast samples](../arithmetic-observatory/production-access.json) for all ten instruments. The ten viewport sizes per route spanned 320 to 1920 CSS pixels. No formula overflow was detected. Review included the [mobile entry](../arithmetic-observatory/screens/production-entry-390.png), original Signs at [320](../arithmetic-observatory/screens/production-signs-320.png), [390](../arithmetic-observatory/screens/production-signs-390.png) and [1440](../arithmetic-observatory/screens/production-signs-1440.png) pixels, plus [plate 18](../arithmetic-observatory/screens/production-18_Obstruction.png). At phone width the original canvas has small labels. Use the text readout, point inspector or enlarged view for detail.

The [tour](../arithmetic-observatory/tour-check.json) passed at four widths with twelve links. The [runtime check](../arithmetic-observatory/runtime.json) verified headers on eleven routes, bundle loading and animation lifecycle. The [regenerated coverage inventory](../arithmetic-observatory/ARITHMETIC_OBSERVATORY_COVERAGE.json) reconciled five outer files, 73 archive members and 50 served assets. It also records the four new research links under Signs. These checks used local Chrome and the loopback server. Other browsers and a hosted release remain outside this run.

