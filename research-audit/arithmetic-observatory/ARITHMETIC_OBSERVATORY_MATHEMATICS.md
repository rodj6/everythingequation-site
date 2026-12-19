# Arithmetic Observatory mathematical verification

The [independent numerical suite](verify-mathematics.mjs) passed for all ten instruments. [Recorded evidence](math-checks.json) includes the checked engine files, their SHA-256 digests, the test digest, case counts and selected outputs. The [source concordance](sources.md) locates the papers, companion, field guide and supplementary findings. Sections below identify which parts are published statements, elementary instances, or additional deductions in the Observatory.

The checks cover the calculations and sampled drawing instructions. They do not certify the six papers, their imported results, or the psychological effectiveness of the visualisations. A separate [visual review](ARITHMETIC_OBSERVATORY_VISUAL_REVIEW.md) covers the rendered experience.

## Reproduction and interpretation

From the site root, run the following with Node.js. These commands use the standard library only.

```sh
node research-audit/arithmetic-observatory/verify-mathematics.mjs
node research-audit/arithmetic-observatory/verify-mathematics.mjs --check
```

The first command evaluates all assertions. The second also checks the evidence file, including normalised source digests. Use `--record` after reviewing an intentional change to refresh the evidence. Writing takes place only after the suite passes. The recorded run used Node 24.22.1. Changes in runtime maths libraries can affect final decimal places in the snapshot.

The test loads the [engine](../../src/app/arithmetic/observatory/engine/) scripts in a shared Node VM context. The tested functions supply the data and drawing instructions. Reference calculations run separately using a sieve, direct enumeration, independent identities, matrix minors, quadrature, polynomial incidence tests and direct construction of flattenings. The drawing probe records labels, colours, coordinates and widths before canvas rasterisation. It catches a class of errors that pure formula tests would miss. A change to the drawing layout may require deliberate changes to its coordinate assertions.

### Numerical limits

- The input integers $A,B$ are positive and at most 9,999. Their product is at most 99,980,001. The lcm and the diagonal index are bounded by that product. In the positive primitive triple, $xyc\le 9999^2\cdot19998<2\cdot10^{12}$. Each radical divides that product.
- The local selector accepts primes up to 9,999. Depth reaches 10 on digit paths and 12 on the single-prime rotation. The matrix example has the narrower range $p\in\{2,3,5,7\}$ and $h\in\{1,2\}$. URL and control bounds are in `controls.js` and `app.js`. The arithmetic functions assume their documented domains. The suite checks rejected rotation primes and depths, an invalid matrix prime, an invalid valuation base and an unsupported sign modulus.
- Integer operations within these bounds are exact in binary64 where used. Large prime powers, exact rotations and dot-product numerators use `BigInt`. In a digit-path label a remainder is converted to a number only after reducing a positive input of at most 9,999. The largest matrix entry in absolute value is $7^8=5{,}764{,}801$.
- Logarithms are natural. Norms, Gaussian tails, angles, display coordinates and triangle values are numerical. Most floating comparisons use absolute tolerance $10^{-12}$. Exceptions are explicit in the test. Equality of residue classes, orders and rational projections uses integers. No decision about the identity of two marks uses rounded heights.
- Counts in the evidence describe checks, which can include repeated boundary examples. They should not be added into a purported count of distinct mathematical results.

## 1. Divisors

**Source.** The scalar example explains the prime information used by V, Main Theorem B and VI §1. The divisor poset itself is elementary. See *Mathematical Companion* p. 2.

**Construction.** The six operations select $A,B,A+B,AB,\gcd(A,B)$ or $\operatorname{lcm}(A,B)$. For $n=\prod_p p^{e_p}$ the interval of divisors is a product of chains $0,\ldots,e_p$. A cover multiplies one divisor by exactly one prime. Rank is $\Omega(d)=\sum_p v_p(d)$. The top has rank $\sum_p e_p$, and the interval has $\prod_p(e_p+1)$ vertices. In log mode the vertical displacement is proportional to $\log d$ and each cover has height difference $\log p$ in those units. Azimuth separates labels. In the rank view depth is pictorial. The highlighted path uses increasing prime order.

**Evidence.** Compared all 19,998 factorizations up through the largest possible sum with an independently sieved prime-power table. Enumerated 534 complete intervals by divisor pairs around $\sqrt n$ and compared 8,868 individual cover relations. Tested 132 operations and 308 log-view point positions. For 12 and 30 the lcm is 60 with 12 divisors, rank 4 and 20 covers. The unit has a single point, no prime axes and no log-height normalisation by $\log 1$. Large products remain inspectable even where taking a divisor as a fresh input would exceed 9,999.

## 2. Residues

**Source.** III §1.1 supplies the two matrices at $Q=16$ and the Euclidean entry norm bound. Proposition 2.6 gives the matrix constant. The displayed finite lifts extend that example. V, Main Theorem B and VI §§1, 11 supply the integer-window and image-length context. See *Mathematical Companion* pp. 3 and 10.

**Digit paths and addition.** The two paths coincide at depth $k$ precisely when $p^k\mid A-B$. For equal inputs $v_p(0)=+\infty$, so there is no separation. At depth zero all numbers agree modulo one. Base-$p$ addition uses the incoming carry plus both digits. The next digit is the remainder and the outgoing carry is the quotient. The carry beyond the window drops out. Auxiliary rays sketch other lifts with a display cap. For 13 and 29 at 2 the last common depth is 4 and the first separation is 5. For $1+1$ and $1+3$ the input valuations are all zero at 2 while the sums have valuations 1 and 2.

**Finite image size.** For a scalar $a$ the missing length at $p$ is $\min(k,v_p(a))$. The visible index across the listed primes is $\prod_p p^{\min(k,v_p(a))}$. The levels are unnormalised. For a diagonal map these lengths add across axes. This basis already separates the axes, even when the entries are not in Smith divisibility order. The full index is also the absolute determinant. Saturating a full-rank plane gives index one. This display supplies the prime support from the inputs. A finite collection of arbitrary local observations would not rule out an unobserved prime or extra depth. For 12 the depth-one index is 6 and depth two sees all 12. For 8,192 the residue slider alone cannot reach depth 13. The remaining factor is shown.

**Rank.** Put $t=p^h$, $Q=t^2$. The small representative has rows $(0,0,0),(-t,0,0),(-1,-t,0)$. The large one is the negative outer product of $(Q,t,1)^\top$ with $(1,t,Q)$. They agree entrywise modulo $Q$. Changing the upper left entry of the large lift from $-Q$ to zero increases its rank from one to two. For the small matrix $\|X\|_F=\sqrt{2Q+1}<Q$. The paper's $\|X\|_2$ here means this Euclidean norm of the entries. The lower bound for the retained fraction is $1-\log(\|X\|_F)/\log Q$. At 16 it is about 0.369451, with observed fraction $1/2$ before the edit.

**Evidence.** Compared 1,694 depth and carry cases with integer quotients and remainders, 274 drawn path labels, 726 index reconstructions via gcd against a common observation modulus, and all 16 prime, exponent and edit choices by explicit minors. This does not test uniform tensor criteria across arbitrary formats or depths.

## 3. Image

**Source.** IV §1.1 uses slope one. The extension to a slope $b$ is derived in *Research Findings* pp. 1–4, using the ordered-line family of V, Proposition 19.3, and the motion comparison of VI §17. The distinction between a shared witness and independent copies is essential.

**Construction.** For the two rows $u+w,v+w$ the surviving coordinates record the first and second coordinates of the same $w$. The remaining equation is $x+by+Az=0$. A third integral coordinate exists exactly for $x+by\equiv0\bmod A$. This kernel has index $A$ because the coefficient of $x$ is one. With current modulus $m$, the two slopes coincide on rows satisfying $(B-1)y\equiv0\bmod m$. Thus the overlap fraction within either grid is $\gcd(m,B-1)/m$. The finite disk is a window and need not have that empirical fraction. The four moduli are $A$, $\gcd(A,p^k)$, the active prime product of the power motion, and 1.

**Hypotheses.** A grid exists for every positive slope. The ordered-line comparison in V assumes $A>2$ and $\gcd(A,B)=1$. Under those hypotheses local agreement of the triples with slopes 1 and $B$ is automatic, and global agreement requires and suffices that $B\equiv\pm1\bmod A$. Pointwise grid overlap and isomorphism of labelled triples answer different questions.

**Evidence.** Directly enumerated rows in 6,488 grid comparisons and checked 1,622 local sign costs. Compared 25,956 point colours against both congruences in the actual overlays. For $(A,B,p,k)=(12,5,2,2)$ the moduli are 12, 4, 3 and 1. Full overlap fractions with the two orientations are $1/3$ and $1/2$. Separate local signs work at 4 and 3, while neither global orientation gives equality.

## 4. Scale

**Source.** I §2.1 and Proposition 2.1 give the height and ring tests. III §9 discusses the two integral structures. See *Mathematical Companion* p. 2.

**Construction.** Reduce $A/B=x/y$ with $y>0$. At height $H_j=j$ and $j\ge1$, the power sequence has normalised log denominator $\log y$ and normalised log real size $\log(x/y)$. The constant sequence divides each of those quantities by $j$, hence has both limits zero. For these explicit families the ordinary limits give the same answers along each nonprincipal ultrafilter. The denominator test for ring $A$ asks for limiting cost zero. The real-place test for $\mathcal O$ asks for a nonpositive limiting rate. For the bars the finite contributions are $-v_p(x_j)\log p$, and the real contribution is $\log|x_j|$. Their sum is exactly zero by factorization. The chart rescales the vertical range with the state.

**Evidence.** Checked 10,022 reduced ratios and 30,066 product balances against separately sieved signed valuations. Verified 480 signed bar heights across the power and constant modes. For $12/30=2/5$ the power costs are $\log 5$ and $\log(2/5)$ respectively. Equal inputs give one with no nonzero finite place. Near-unit ratios still need a sign when rounded to a few decimals.

## 5. Flags

**Source.** II §1.2 and Definitions 2.2–2.5, 2.16–2.17 introduce the measured apparatus. V Definition 2.1 and VI Definitions 2.1–2.2 give the local framework. VI Theorem E.2(ii) computes the four-point configuration. See *Mathematical Companion* p. 4.

**Construction.** The two binary coordinates are disjoint. Their scores have independent centred normal laws of variance $\log 2$. Write $Q(z)$ for the standard normal upper tail. For thresholds $s,t$ the masses are $u=Q(s/\sqrt{\log 2})$ and $v=Q(t/\sqrt{\log 2})$. The intersection has mass $uv$, the join has mass $u+v-uv$, and the scalar defect on the intersection is $uv\min(k,v_p(A))$. The surface shows a peak-normalised density on a finite window of 3.55 standard deviations each way. The computed mass includes the tails. This example needs the independent pair law. It does not license assuming independence for arbitrary flags.

**Tripod.** Two fair bits and their XOR give three pairwise independent partitions. They are jointly dependent. The theorem gives outer distance $D=\sqrt{2\log2}$ and distance $D/2$ from each flag to the common midpoint. The branches encode path length. An equilateral Euclidean triangle of side $D$ would put the third vertex at distance $\sqrt3D/2$ from the midpoint of the opposite side.

**Evidence.** Compared the engine's integrated Taylor series to composite Simpson integration from the threshold to ten standard deviations with 4,096 panels. All 289 threshold pairs passed at absolute tolerances $2\cdot10^{-12}$ per tail and $4\cdot10^{-12}$ per product. Also checked three displayed mass labels, the three bit-pair tables and three equal branch lengths. At the origin the intersection mass is $1/4$. At $(2,2)$ it is approximately 0.0000663801. These computations use the stated Gaussian law and the published metric calculation as inputs.

## 6. Rotation

**Source.** VI §11, equation (7) and Theorem 11.1 give the graph calculation and prime isometry. The plane coordinates, elapsed-depth observation and joint-angle collision are worked deductions in *Research Findings* pp. 6–8 and the supplied `Rotation.md`.

**Construction.** For odd $p$ take $w=(1,w_2,\ldots,w_5)$ with $\sum_{i=2}^5w_i^2=2p-1$ and negate coordinate one by $P$. At 2 use $w=(1,1,1,1,0)$ and let $P$ swap coordinates four and five. Then $U_p=(I-ww^\top/p)P$ is a product of two reflections since $w^\top w=2p$. The engine powers the integer matrix $pU_p$. For odd $p$ the circle has radius 1 and step cosine $1/p-1$. At 2 it has centre $(5,-2,-2,-1,-1)/7$, radius $\sqrt{2/7}$ and step cosine $-3/4$. The drawing scales these circles to a common size. Coordinate bars retain the actual coordinates of $U_p^ke_1$.

The first numerator remains prime to $p$. Indeed $(pU_p)\bmod p=-ww^\top P$ and $w^\top P w$ is $2p-2$ for odd $p$ and 3 at 2. These scalars and $w^\top P e_1$ are units modulo $p$. This gives exact denominator $p^k$ for the first coordinate and the whole vector. Orthogonality reduces a dot product at two times to the first coordinate at their absolute difference. Equal times give denominator one. For scalar multiplication by $A$, the image size is $p^k/\gcd(A,p^k)$, length $N=\max(0,k-v_p(A))$, gain $N\log p$. Geometric position alone is independent of $A$.

Distinct factors for a joint return occupy separate tensor sites. The full denominator is $m$ by primitivity of each scaled column, whereas the scalar dot product may cancel. For $m=168$, $(7/8)(-2/3)(-6/7)=1/2$, matching $m=2$. Both chords have length one. Unit-input gains differ by $\log84$.

**Evidence.** Directly applied the two reflections to each of five basis vectors for every prime at most 9,999 and every depth 0–12. Checked all 15,977 exact frames, column orthogonality, primitive first coordinates, plane projections, an elapsed-depth sample per frame and 47,931 graph gains. Checked all 9,999 joint moduli including the exponent 13 in 8,192. Verified 195 drawn coordinate bars and 507 image-length points. A separate depth-128 test at 65,521 exercised the engine's deep-ratio fallback outside the interface. No finite-pixel plot determines an arbitrarily large denominator.

## 7. Motion

**Source.** VI §15, equations (12)–(14), Theorems 17.1 and 17.4, Corollary 17.7 and equation (23). *Research Findings* p. 3 and *Mathematical Companion* p. 7 work out the rational examples.

**Two-coordinate torus.** In the free rational case a nonzero residue vector $\theta_p=(v_p(x),v_p(y))\bmod p$ admits one fractional line generated by $\theta_p/p$ modulo the integral lattice. Each such prime contributes $p$ to the index regardless of how many coordinates are nonzero. The sum of representatives generates the product of these cyclic groups by coprimality. The dual consists of covectors pairing to zero modulo $p$ with every selected vector. With $(x,y)=(A,A^B)$, the vector is $v_p(A)(1,B)$, so the dual matches the motion grid of Image. The engine multiplies the valuation by $B$ and never constructs $A^B$. This uses the ambient torus of Findings p. 3. The final example on Companion p. 7 restricts the tangent space to the power curve. For $(12,12^5)$ only 3 is active, with direction $(1,2)$ modulo 3. With no active prime, the quotient has the single zero class. For indices above 1,500 the tile displays only the first 1,500 multiples. The full selected index remains available.

**Three punctures.** Divide by $g=\gcd(A,B)$ and put $x=A/g$, $y=B/g$, $c=x+y$. The positive summands and their sum are pairwise coprime. Each prime divides exactly one of them if present. In the stated logarithmic norm $\max(x,y,c)=c$, so the minimum is $c/R$ for $R=\operatorname{rad}(xyc)$. The exact Euler version replaces $R$ by $F$, the product of primes satisfying $p\nmid v_p(xyc)$. In $1+3=4$ the prime 2 is dropped because its exponent is 2. The minima are $4/6$ and $4/3$. Intermediate frames show partial products. A single exact identity provides no uniform bound for all triples.

**Evidence.** Compared 9,844 contact tables with the sieve. Independently tested 5,164 plotted velocity classes by vanishing determinants and 49,005 dual points by exact pairing. Compared 19,622 primitive-triple inputs and 38 bar positions including both ends of $1+1=2$. The latter exposes the original scale error.

## 8. Marks

**Source.** VI §21.2, Theorem 21.2 and the explicit examples on printed pp. 85–87 give the marked comparison under its reduction hypotheses. V Theorem A130.2 concerns the broader context. The fixed-probe calculation belongs to *Research Findings* pp. 9–12 and the supplied `Marks.md`. See also *Mathematical Companion* p. 8.

**Construction.** On the two displayed curves $y^2+y=x^5-3x^3+t x^2+(2-t)x$, $t=0,1$, the change $Y=2y+1$ gives $Y^2=f(x)=1+4(x^5-3x^3+t x^2+(2-t)x)$. The marked point $(1,0)$ becomes $(1,1)$. At the two given reductions $q=3,5$ the point relative to infinity generates the rational Jacobian group of order $N$. The bead at index $i$ records its actual reduced Mumford pair, with monic $u$ of degree at most two, $\deg v<\deg u$ and $u\mid f-v^2$. Coefficients are displayed low degree first. The identity uses $u=1$, $v=0$.

The difference step has order $N/\gcd(N,A-B)$. Its logarithm is the gain above the $3\log N$ baseline in the stated comparison. A zero difference gives order one and zero extra gain. The display uses the paper's reduction theorem. It does not construct the full Frobenius matrices. Equal nonzero gains alone can correspond to different residue classes.

| Curve | Orders at 3 and 5 | Product $M$ | Fixed references for all classes | Pair tied one step earlier |
| --- | --- | --- | --- | --- |
| $C_0$ | 29 and 51 | 1,479 | 28 | 1,071 and 1,275 |
| $C_1$ | 20 and 37 | 740 | 36 | 220 and 480 |

**Fixed references.** At each $b=0,\ldots,k-1$ the two exact orders are equivalent to the gcd with the product because the two group sizes are coprime. In the supplied finite partition argument a prime power $p^e$ contributes $1+\sum_{j=0}^{e-1}\min(k,(p-1)p^j)$ possible signatures. Consecutive references attain this bound, and the factors combine independently. The universal thresholds refer to exact fixed queries on these two finite models. Individual candidates can become singletons earlier. At zero probes all residues remain. Neither the initial integer nor an adaptive or noisy procedure is determined by these counts.

**Evidence.** Independently enumerated every possible reduced pair for both curves over each of the two fields and checked all 137 orbit steps. For a noncancelling degree-two step, the verifier searches the finite set of polynomials $h$ of degree at most two for the incidence identity $f-h^2=4u(x)(x-1)u'(x)$, with $h(1)=1$, the old residue $v$ and the negative new residue $-v'$. Here the primes denote the next pair. Cancellation and lower degrees are tested by their exact divisibility relations. Checked 5,211 ordered class pairs by repeated bead steps and all 82,103 target and probe-count pairs by literal paired order signatures, including counts up to 36 for both curves. The plotted zero label was also checked at four rotated positions.

## 9. Signs

**Source.** V Proposition 19.3 gives the local and global ordered-line classification. The sign quotient metric and Euclidean test are additional deductions in *Research Findings* pp. 4–5.

**Construction.** Take $n=210$ or 330. The roots of $u^2\equiv1\bmod n$ have three independent signs at the odd primes. Simultaneous reversal leaves four classes. The cost between classes is the smaller of $\log(n/\gcd(n,b-c))$ and $\log(n/\gcd(n,b+c))$. This is the negative log of the larger overlap fraction. The six distances occur in opposite pairs of lengths $a=\log3$, $b=\log5$ and $c=\log(n/30)$.

Let $\delta=a^2+b^2-c^2$. The squared distance between the midpoints of the two long edges must be $\delta/2$ in any Euclidean space. At 210, $\delta\approx0.01067305$ and one may use the four even-sign choices of $(X,Y,Z)$ with $8X^2=b^2+c^2-a^2$, $8Y^2=a^2+c^2-b^2$, $8Z^2=\delta$. At 330, $\delta\approx-1.95266238$, ruling out every Euclidean dimension. That view is schematic. Its bars compare the prescribed lengths. Orthographic projection of the real tetrahedron at 210 can shorten apparent distances.

**Evidence.** Built the four classes per modulus from independent sign assignments, counted overlap rows for both orientations of all twelve pairs, checked the midpoint identity and verified all distances whenever real coordinates exist. The eight plotted labels agreed with the classes. The supplied rational logarithm bounds independently certify the signs, so the decision here does not rest on a numerically ambiguous near-zero test.

## 10. Tensors

**Source.** VI Theorem 13.1, proof step 1, and *Mathematical Companion* p. 11. This is the initial matched pair in the reconstruction argument.

**Construction.** Each block $U_{ab}$ has $4/(ab)$ shared indices and local wires of sizes $a,b$. The two disjoint unions are $U_{11}\boxplus U_{22}$ and $U_{12}\boxplus U_{21}$. Each contains eight ones in a $6\times6\times8$ array. Flattening one site against the others gives row degrees $(1,1,1,1,2,2)$ at sites 1 and 2, and eight ones at site 3. Each occupied column has exactly one entry. Sorting rows and grouping columns by their row produces identical matrices independently for each cut, with 40, 40 and 28 zero columns respectively. The left support contains a four-cycle across the first two sites. The right has none. A common relabelling would preserve that count.

For sides $A,B$ with included angle $\theta$, put $c^2=A^2+B^2-2AB\cos\theta$, $g=(A+B+c)/2$, $x=2^{A/g}$ and $y=2^{B/g}$. The nine angles from 30° to 150° ensure strict triangle inequalities, hence $x,y<2$. The exponential geometric values are $4+xy$ and $2x+2y$, with positive difference $(2-x)(2-y)$. At the equilateral setting the difference is about 0.170237892. Both bare $D$ values in the paper are zero. Full reconstruction requires further tagged preparations and a family of comparisons.

**Evidence.** Built the literal six flattenings from a hand-enumerated support list and counted rectangles. Checked all 16 labelled triples and 48 displayed nonzero cut entries. Compared 22,698 triangles against a half-angle formula for the third side and an independent small-gap computation using `expm1`, including the most unequal permitted sides in both orders. The factored gap agrees with subtraction within $5\cdot10^{-15}$ in those cases.

## Changes and scope of the review

- In `experiments.js` the original logarithmic bar divided by $\max(1,\log R)$. When $R=2$ the completed full bar missed its stated endpoint. The denominator is now $\log R$, which is positive for all allowed primitive triples. The chart uses the common scale $c/R$ through $c$ at each step.
- The original Marks identity label remained at the top of the circle when the beads rotated. It now uses the same angle as the zero bead.
- In `math.js` a string substitution could remove the minus sign from small genuine negatives at higher precision. A nonzero value that would round to zero now uses scientific notation. The valuation routine rejects an unsafe input or an invalid base, including base one which would not terminate. Matrix inputs are restricted to the eight displayed $(p,h)$ pairs.
- The integrated guide clarifies log-height placement, the Frobenius norm, the slope-one specialisation of IV, the active overlap modulus, and the interpretation of a marked gain. These are explanations of the exhibit. No original research file or author's argument was changed.

As a secondary check, the supplied `return-check.cjs`, `mark-check.cjs`, `signs.cjs` and `findings.py` all passed against the extracted original package. Among other checks they cover 4,212 elapsed-depth identities, explicit tensor columns for moduli 1–168, curve point counts, 131,068 small reference subsets, 990,496 torus contacts and rational bounds on both sign tests. Those checks are separate from the independent site suite above.

This review found no remaining discrepancy in the tested arithmetic examples. It gives no exhaustive guarantee for every pair of the nearly 100 million admissible inputs, all camera states or all combinations of controls. The independent reference cases, full finite sweeps where feasible and derivations above define the extent of the verification. The Observatory illustrates selected arithmetic mechanisms. It makes no claim of reconstructing a unique absolute shtuka, deriving a physical spectrum or proving a uniform arithmetic estimate from finite samples.
