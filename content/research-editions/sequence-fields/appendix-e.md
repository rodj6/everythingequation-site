<!-- Source PDF page 78 -->

## E Scalar stages, relative geometry and counting

## E.1 Fixed fields at successors and limits

We prove the remaining assertions of Proposition 13.7. If x is fixed by V_{α+1}, the system for V_{α} with all new zero constraints and Dx≠ 0 is inconsistent. By Theorem 3.1, finitely many of those constraints already force Dx=0 on V_{α}. Thus the map D↦→Dx factors k-linearly through a finite tuple of scalars. The same argument at a limit gives the asserted union, since every finite collection of earlier constraints occurs at a single earlier stage.

For the converse at a successor, let w_{j}=D_{j}x for 1≤j≤r be a k-basis of the values of dx on V_{α}. The case r=0 is automatic. The observation has entropy zero. For each finite test T containing its arguments use Q=U/W from Corollary 13.2. We can choose tests with degQ arbitrarily small. In one such Q the images of the D_{j} are independent over K. Otherwise take a sequence of tests with degQ→0 and dependent images. A minimally dependent subset of the columns of their split coordinates gives a nonzero relation by maximal minors. Its r coefficients are in A of log norm at most rdegQ, since all caps are nonnegative. They give the same relation on the w_{j}, which are fixed throughout. Pass to a subsequence with one fixed nonzero position. A diagonal selection at the indices keeps that position nonzero and the relation exact while the coefficient heights divided by H_{i} tend to zero. Indeed for the nth test impose each of these bounds with slack 1/n and choose n tending to infinity sufficiently slowly. This gives a forbidden relation over k.

Fix a test for which the images of the D_{j} are K-independent and extend these images to a basis of Q. If Dx=∑_{j}c_{j}w_{j} with c_{j}∈k, the restriction of D−∑_{j}c_{j}D_{j} to the test is a common section killed by dx. It projects to zero in Q. Thus the first r coordinates of the image of D in this basis are exactly the c_{j}. Composing with the quotient map and extending K-linearly to all the variables of the test gives evaluations of field forms. They are scalar on V_{α} and vanish on V_{α+1}, so Dx=0 there. This proves the converse without assuming (R).

## E.2 Length of the filtration assuming (R)

We use a finite remainder construction. If v_{n} are positive integer sequences with λ(v_{n}) >0 tending to zero, there is a positive integer sequence v such that

```text
⎛ ⎞
λ(v)=maxλ(v_{n}), λ^{⎝}v−∑v_{n}^{⎠}≤ supλ(v_{n}) (m≥0). (E.1)
^{n} n≤m^{n>m}
```

At index i take a partial sum with N_{i}→_{𝒰}∞, N_{i}≤H_{i}, requiring the normalized log of every one of the first N_{i} terms to be within 1/N_{i} of its limit. Each fixed stage is feasible on a large set. The ordinary triangle inequality and positivity give (E.1). Only fixed finite subtractions and the bound on their remainders will be differentiated.

Assume (R). At stage zero take any dyadic power of positive log norm. Its logarithmic derivative is scalar by Proposition 5.2 and nonzero as an observation by (R). Hence F_{0}⊊F_{1}. We prove a stronger property at each countable stage α≥1. Given any countable list b_{j} >0, there are positive integer sequences x_{j} with 0<λ(x_{j}) <b_{j} such that the k-linear functions D↦→Dx_{j} on V_{α} are k-valued and independent over k. These elements belong to F_{α+1}\F_{α}.

<!-- Source PDF page 79 -->

At α=1 choose dyadic powers v_{jn} with positive log norms jointly independent over ℚ, tending to zero for each j and below b_{j}. By (R), any finite tuple of their logarithmic derivatives has image all of the corresponding k-space on V_{0}. Indeed these powers are algebraically independent over k by the distinct norms of monomials, and a proper image would annihilate a nonzero combination of their logarithmic differentials. For each j form x_{j} by (E.1) from (v_{jn})_{n≥1}. On V_{1} every term is fixed, so the bound on the differentiated remainders gives Dx_{j} ∈A∩O=k. Consider a nonzero finite k-combination of the x_{j}. If a direction in V_{0} kills this combination, then it kills every term for every participating j. Otherwise the term of largest log norm with nonzero derivative has the same log norm as its derivative, since the logarithmic derivative is a nonzero scalar. It strictly dominates all other differentiated terms after truncating so far that all remainder bounds are smaller. Thus the kernel has infinite codimension over k, by the arbitrary finite prescriptions. The combination has infinite-dimensional velocity image on V_{0} and hence lies outside F_{1} by the successor formula. This proves independence on V_{1}.

At a successor α=β+1 with β≥1 choose elements z_{jn} with jointly independent scalar velocities on V_{β}. At a countable limit α choose an increasing cofinal sequence 1≤β_{n}<α and at each n choose the z_{jn} with velocities independent across j on V_{βn}. In both cases all terms are fixed on V_{α}. To specify their bounds first choose distinct positive numbers s_{jn} below the required bounds, only finitely many above any positive threshold. Then take λ(z_{jn}) sufficiently small that all intervals [s_{jn},s_{jn}+λ(z_{jn})] are disjoint with strict gaps, lie below the chosen bounds and tend to zero. Take dyadic powers B_{jn} of log norm s_{jn} and use (E.1) on B_{jn}z_{jn} for each j. Again the resulting derivatives are scalar on V_{α}. On V_{1} all B_{jn} are fixed, and a nonzero B_{jn}Dz_{jn} has log norm in its designated interval, by integrality. The same dominance argument shows that the kernel of a nonzero finite combination forces every participating Dz_{jn} to vanish. At a successor this gives infinite-dimensional velocity on V_{β}. At a limit the combination is moved on every V_{βn} and so is outside the union of the earlier fixed fields. This proves the induction and the strict inclusions.

## E.3 A distinction at the stable stage

Proposition E.1. Under (R) one has F_{ω1}⊊Z.

Proof. Choose nondegenerate closed intervals J_{v}⊂(0,1) indexed by finite binary words, with siblings disjoint and strictly inside their parent, and total length at level n at most 2^{−n}. At each level n≥1 impose two additional conditions on the intervals. For every nonzero integer vector with |m_{w}|≤n, the interval ∑_{w}m_{w}J_{w} must avoid zero. Also the intervals ∑_{w∈S}J_{w} must be pairwise disjoint for distinct subsets S of the level. In the second condition common summands in two subsets can vary independently. To meet both conditions choose the centres rationally independent in the prescribed interiors. Their subset sums are distinct and the indicated integer combinations are nonzero. Shrink the intervals to preserve all these finitely many strict inequalities. The limiting compact set has rationally independent points, since any finite list of distinct points eventually lies in separate intervals. Let r_{v} be its maximum in J_{v}, and take l_{v} between the left endpoint of J_{v} and the leftmost child. Choose all l_{v} independent over the rational span of the r_{v} by countable avoidance.

Write B(s)_{i}=2^{⌊sHi/log2⌋}. At index i set N=⌊√H_{i}⌋ and define the positive integers

```text
x_{v,i}=B(l_{v})^{−}_{i}^{1} ∑ B(r_{w})_{i},
w≽v,|w|=N
```

where ≽ denotes extension and we use 1 if N<|v|. The largest term and 2^{N}=exp(o(H_{i})) give λ(x_{v}) =h_{v}= r_{v}−l_{v}>0. At any fixed level n≥|v|,

```text
B(l_{v})x_{v}= ∑ B(l_{w})x_{w}.
w≽v,|w|=n
```

The derivative of each dyadic factor has zero entropy. Thus e_{𝔤}(dx_{v}) ≤∑_{w≽v,|w|=n}h_{w}≤2^{−n} by the chain rule, so x_{v}∈Z.

For every finite antichain the derivative columns on V_{0} have full rank over K, even after freezing any finite set of the B(l_{u}). Indeed the antichain heights and the distinct prescribed l_{u} are rationally independent, so (R) gives full rank on the combined list. The logarithmic velocities of those powers are scalar, allowing elimination over k without losing rank on the other entries. Later ideals already kill the powers. Induct on the ordinal stage. Suppose some nonzero K-linear combination of the derivative readings of an antichain v_{1},...,v_{m} vanishes. At a limit this would hold earlier by Theorem 3.1 with one inequation, contradicting induction. At a successor

<!-- Source PDF page 80 -->

it holds on a subspace W of finite k-codimension q in the preceding ideal. Indeed only finitely many new constraints are needed by the same theorem, and each has values in k on that ideal.

Expand each x_{vj} at a common level where each block has more than q+m descendants. Freeze the finitely many dyadic multipliers in these expansions. On the subspace with these multipliers fixed, all descendant readings together have full rank by induction, using the initial elimination if the preceding stage is zero. Intersecting with W loses at most q in K-rank, since at most q additional velocity vectors recover the preceding span. Within each block the descendant readings therefore span a space of dimension greater than m. Choose one descendant per block successively with independent readings. There are directions D_{1},...,D_{m} in the intersection making the corresponding determinant nonzero.

Expand det(B(l_{vj} )D_{i}x_{vj} ) by columns. For each choice of one descendant w_{j} per block the corresponding term is (∏_{j}B(l_{wj}))det(D_{i}x_{wj} ). If nonzero its log norm lies in ∑_{j}[l_{wj},r_{wj}], by integrality and nonexpansion. Distinct choices give distinct subsets because the blocks are disjoint. Their intervals of possible log norms are disjoint by construction. At least one summand is nonzero, so the largest cannot cancel. But the determinant on the left is zero by the assumed column relation, which persists after scaling the columns. This contradiction proves the induction. In particular the root lies in Z and still has a nonzero velocity at stage ω_{1}, proving strict inclusion by Proposition 13.7.

E.4 Finite lattice descent

We prepare for Theorem 13.11. Let 𝔥,C be as in Theorem 13.5. The ring A_{C} is Bézout. Indeed gcds of integer representatives lie in C by Lemma 13.8. Given two nonzero elements of A_{C}, clear their small denominators and divide out the integer gcd. For the resulting coprime pair a,b take au+bv=1 over A with λ(u) ≤λ(b) and λ(v) ≤λ(a) by the integer Euclidean algorithm, clearing small denominators and removing any negligible common divisor. For D∈𝔥, aDu=−bDv gives Du/b∈A by coprimality, and the bound on u puts it in O. This scalar observation vanishes by (13.5), so Du=Dv=0. Thus the Bézout coefficients lie in A_{C}. Also C=A_{C}+O_{C}. Round an element of C to a∈A within O. Then Da is scalar and vanishes. Dyadic powers and their reciprocals in C give all log norms by Lemma 13.8.

Every finite pair of free full lattices over A_{C},O_{C} has a split basis over C with the same caps as after extension to K. Work in coordinates of the first lattice with the maximum norm in a basis of the second. Take a shortest nonzero integral vector v after extending to K, by Lemma 2.3. For D∈𝔥 the vector Dv is integral and has at most the same norm, since the matrices have entries in C. Thus it lies in the k-span of the shortest split columns. Its coordinates in that basis are scalar observations and vanish. Hence v descends. It is primitive over A_{C}, as a nonunit common factor would shorten it. After scaling by an element of C to norm one on the O_{C} side, it extends to a basis on either side by elimination. Quotient by this line and induct. Each quotient basis vector has an integral lift and a lift of optimal norm. Their difference is a C-multiple of v. Rounding that multiplier gives an integral lift of norm at most the larger of the quotient norm and the norm of v. The quotient norm is at least the latter, since over K one can include v in a split basis by a k-basis change among the shortest columns. This gives split lifts over C. The caps are intrinsic, since the dimensions of the spans of common sections as all bounds shift by a common real number record their multiplicities.

It follows that the span of common sections of each finite homogeneous test over C is defined over C, as are its two induced lattices. Indeed the kernel lattices are computed by elimination over the two rings and extend to the same lattices over K by the resulting adapted bases. Use the nonnegative split slots. This applies separately to the kernel of any coordinate projection.

Corollary E.2 (Intrinsic contraction test). For C =Z or F_{ω1}, (R) on K is equivalent to the absence of a nonzero element of A_{C}dA_{C} ⊂Ω^{1}_{C/k} admitting a presentation ∑c_{j}dlogt_{j} with t_{j} ∈C^{×}, c_{j} ∈C and all λ(c_{j}) <0.

Proof. Necessity follows by evaluation and Theorem 13.9. For sufficiency the only extra approximation used in

Lemma 3.2 is the existence, given q∈C and ρ>0, of a,b∈A_{C} satisfying

```text
b≠0, λ(b)≤ρ, λ(bq−a)≤−ρ.
```

These inequalities specify a full O_{C}-lattice on the two variables. Such a common section exists after extension to K. By the descended split basis, one of the nonnegative slots has nonzero b and supplies the desired section over C. Thus the proof of Lemma 3.2 applies over C. Follow the finite tests of Theorem 3.4 on A_{C} using this basis estimate. Pass to zero slack and impose all the equations in K by Theorem 3.1, with the parameters

<!-- Source PDF page 81 -->

from C fixed. The resulting k-derivations C→K with both bounds extend by Theorem 13.9. Their values on C therefore lie in C by stability. This proves intrinsic separation on C and hence (R) on K.

## E.5 Relative tangent and rational connectedness

Proof of Theorem 13.10. The field C is relatively algebraically closed in K, so L/C is regular. In transcendence degree zero use a point. Otherwise take a transcendence basis t of size p and a primitive element of L/C(t). Choose a finitely generated ℚ-field B⊂C containing the coefficients needed for its monic minimal polynomial. The polynomial remains irreducible over C(t) by regularity, hence also over B(t). Thus the field M generated by t and that element over B is regular over B, with function field L after extension of the base to C. Apply the model construction in the proof of Theorem 13.9 to B⊂M, using [41, Theorem 1.1]. We obtain a dominant toroidal morphism f : (Y,D_{Y} ) → (S,D_{S}) of smooth projective pairs over ℚ.

Set D_{v}= (f^{−1}D_{S})_{red}. The sheaf of vertical vector fields is

```text
ℱ=T_{Y/S}=ker^{(}T_{Y}(−logD_{v})−→f^{∗}T_{S}(−logD_{S})^{)}.
```

Indeed at the generic point of any vertical boundary component the pullback of a local base equation is a unit times a positive power of its defining parameter. Killing that product forces the derivative of the parameter to be divisible by the parameter in characteristic zero. Regularity extends this divisibility along the divisor. Conversely killing the logarithmic map kills the ordinary base differential. The displayed map is defined by the monomial factorization of each base equation, which involves only the components of D_{v}. It is onto since the surjection with the full D_{Y} factors through it. Thus ℱ is a subbundle of T_{Y} (−logD_{v}). In T_{Y} it is saturated, being the kernel of the ordinary differential to a vector bundle. It is closed under brackets.

Evaluate Y at the generic K-point given by M⊂K. Each D∈𝔥 gives a section of the pulled-back ℱ over both rings. To check this it suffices to check membership in the log tangent since the base is killed generically and the displayed map splits locally. At O this follows by nonexpansion. At any A_{𝔪} use the element d_{l}∈A_{C} associated to a local vertical equation z_{l} in Theorem 13.9. Then Dlogz_{l}=Dlog(z_{l}/d_{l}) is integral there because the quotient is a local unit and D preserves the localized ring. No tangency along the horizontal components is required.

Use t to identify the generic relative tangent with K^{p}. By Theorem 13.5 a finite set of these sections spans it with all caps of the pair generated by them at least some ρ>0. For any torsion-free quotient of ℱ over ℚ of positive rankq, map ^{∧q}ℱ to its determinant, the double dual of its top exterior power. This is a morphism to a line bundle on smooth Y . Select q split columns with nonzero wedge image. It is integral over A and, multiplied by a scalar of log norm qρ, integral over O. Thus the degree of the determinant at this point is at least qρ.

We pass to the geometric minimum slope following [18, §9]. The degree at the generic K-point defines an additive functional on line bundles over ℚ by Proposition 2.2. It is nonnegative on effective divisors, whose canonical sections remain nonzero at the point. For a numerically trivial line N, each H⊗N^{m} with H ample and m∈ Z is ample by numerical invariance of ampleness. Its degree is nonnegative because some positive power has a section. Letting m tend to both infinities gives degree zero for N.

For a divisor over a finite normal extension of Q, take the degree of the sum of its conjugates divided by the extension degree. The sum descends as a divisor. Enlarging the extension repeats each summand with the same multiplicity. The functional respects numerical equivalence because conjugation preserves it. Every numerical divisor class represented by a line on Y_{ℂ} has such a representative over Q. Indeed spread the line, together with a nonzero section when effective, over an integral parameter space of finite type over Q. After shrinking, specialize to a closed point there. On extending to ℂ, both lines occur in the same connected family and so are numerically equivalent. This also preserves effectivity. Extending the functional by real linearity therefore gives an Aut(ℂ/Q)-invariant numerical curve class α. It is movable because it is nonnegative on every effective divisor [42, Definition 2.1].

For a torsion-free sheaf of positive rank the α-slope is the pairing of its determinant with α divided by its rank. Use the Harder–Narasimhan filtration of ℱ_{ℂ} for this class [43, Proposition 2.23 and Corollary 2.27]. Its last quotient, whose slope is the minimum slope, descends to ℚ. Indeed its kernel is saturated and invariant by uniqueness. Its generic Grassmannian coordinates, normalized by one nonzero minor, lie in ℚ(Y ) since they are fixed by Aut(ℂ/ℚ). This last assertion follows by expanding in a basis of ℚ(Y ) over a purely transcendental subfield of full rank and normalizing the rational coefficients. Geometric integrality preserves the basis. Saturating this generic kernel gives the descent, since a torsion-free quotient remains so by field

<!-- Source PDF page 82 -->

extension on a geometrically integral variety, as seen by local embeddings in free modules. The preceding determinant inequality therefore gives µ_{min,α}(ℱ) ≥ρ>0.

The positive foliation theorem [42, Theorem 1.1] now gives rationally connected general leaf closures. Over a nonempty open of S the map is smooth with geometrically integral fibres, by generic smoothness, properness and regularity of M/B. The leaves there are the fibres, which are already closed. Choose a general complex point generic also over ℚ, avoiding the countably many proper rational closed sets. Its fibre is a base change of the generic fibre over B along an embedding into ℂ. Geometric rational connectedness passes between algebraically closed extensions here. One can test dominance of the two-point evaluation on spaces of maps from ℙ^{1} of some fixed degree, which commutes with field extension. Thus the smooth projective generic fibre extended to C has the required property. Finally take the locus over C of a putative new K-point. A positive-dimensional locus would yield a nonconstant rational map from such a model to the given curve or abelian variety. On a general connecting rational curve that map extends by properness and must be constant, by Riemann–Hurwitz for curves and the spanning invariant differentials for abelian varieties. Hence the locus has dimension zero and the point is already over C.

## E.6 Prime powers and exact sampling

We prove Theorem 13.11. Take C=Z and 𝔥=I. If Z=K the assertion follows from Theorem 3.1. Otherwise choose 0≠D∈I. For every fixed integer n≥1 there is a prime sequence p_{n} of log norm 1/n with Dp_{n}∈/p_{n}A. If all selections of primes from [(1)/(2)exp(H_{i}/n),exp(H_{i}/n)] were preserved modulo themselves, their log derivatives would belong to k. By the prime number theorem the lists have rate 1/n. Restrict at each index to a largest residue class modulo a power W of 2 of log norm 1/(2n), retaining positive rate, say at least c>0. For any two selections x,y in this class D(x−y) ∈WA, since DW/W ∈k. Consequently x(Dx/x−Dy/y) ∈WA. Coprimality to W and WA∩k=0 give D(x/y) =0.

Fix one such y. For 0 < v < c choose an integer m with mc > 1/n+ (m−1)v. On a large set, for each positive integer T_{i}≤exp(vH_{i}) two distinct m-tuples from the restricted list have the same value under (x_{j}) ↦→∑_{0≤j<m}x_{j}T_{i}^{j}. Indeed the number of tuples is at least exp(mcH_{i}) after taking c strictly below the retained rate, and the range has at most mexp((1/n+ (m−1)v)H_{i}) integers. Their difference polynomial is nonzero over K, since some differing coordinate can be fixed on a large set. Dividing all its coefficients by y makes T=[T_{i}] algebraic over the constants of D, so DT=0. This holds for every such T . Expanding integers of height O(H_{i}) in base ⌊exp(vH_{i}/2)⌋ then gives D=0, a contradiction. For every chosen p_{n}, A/p_{n}A is a field of characteristic zero. Indeed a numerator not divisible by this prime on a large set has modular inverses of height at most logp_{n,i}, and all nonzero rational constants are units.

The finite determinant estimate. Take a finite homogeneous test over Z and let x denote one of its coordinate projections, of entropy e. Use the quotient Q=U/W of Corollary 13.2 for this projection. By finite lattice descent, the spaces and pairs are defined over Z. In a descended split basis the caps are nonnegative and sum to e. Acting on these coordinates, D preserves both lattices and commutes with x because the output map is defined over Z. Moreover x(Q_{A}) ⊂A by construction of the quotient. Suppose a common section y has 0≠x(y) ∈p^{m}_{n}A with m≥dimQ. Let r be the number of consecutive independent columns y,Dy,...,D^{r−1}y. Their spanS is D-stable by the first dependence and the product rule. The ideal x(S∩Q_{A}) is nonzero, finitely generated by elimination, and D-stable. Its generator is coprime to p_{n}. In fact, a positive order a is finite since λ(p_{n}) >0, and differentiating a generator p^{a}_{n}u would force auDp_{n}=0modp_{n} for a unit modulo p_{n}.

Choose a basis of S∩Q_{A} whose first vector maps to a generator of the ideal and the others to zero. Since x commutes with D, the product rule gives x(D^{j}y) ∈p^{m}_{n}^{−j}A for 0≤j<r. The first coordinates of the r columns in this basis are therefore divisible by p^{m}_{n}^{−r+1}. Changing back to the split basis of Q uses an integral matrix. By multilinearity every r-minor is divisible by the same power. A nonzero such minor has log norm at most the sum of the corresponding caps, giving

```text
(m−r+1)/n≤e. (E.2)
```

An infinite system. For a homogeneous system over Z let X be the attainable set in one integral slot x of bound L, and e its entropy. For each rational w>e choose by (13.1) one finite test having projected rate less than w. Increase all its bounds by a common fixed σ_{w}>0 retaining the strict inequality, using continuity

<!-- Source PDF page 83 -->

of the finite sums. By (E.2), for each sufficiently large fixed n there is no solution of this enlarged test with nonzero output divisible by p^{⌈}_{n}^{wn⌉}. The dimension in that estimate is bounded by the size of this fixed test.

Thus on a large set of indices there are no integer witnesses with slack σ_{w}/2 and nonzero output divisible by the corresponding integer power. Otherwise their selections give a forbidden solution. Enumerate the w and choose n(i) tending to infinity sufficiently slowly to retain every fixed exclusion and n(i) logp_{n(i),i}/H_{i}→_{𝒰}1. Explicitly, at stage j take a fixed increasing n_{j} large enough for the first j exclusions, require those and the last approximation to within 1/j on their common large set, and use the largest qualifying j≤H_{i}. For b≥0 put

```text
M_{b}=[p^{⌈}_{n}^{bn}_{(i)}^{(}_{,i}^{i)⌉}].
```

These have log norm b, are nested by divisibility, and belong to Z by Lemma 13.8, since their radical has zero weight. We obtain

```text
X∩M_{w}A={0} (w>e, w∈ℚ). (E.3)
```

Indeed clear the negligible denominators in the fixed finite witness, including that of x/M_{w}, by one multiplier to obtain the excluded integer witness. No derivative was taken through the diagonal selection.

The subset of X in M_{e}A has entropy zero. To see this, for each rational w>e write x/M_{e}= (M_{w}/M_{e})q+r with q,r∈A, λ(r) ≤w−e, by rounding. The remainder determines x by (E.3). All added variables can be given finite nonnegative bounds, for instance λ(q) ≤max(0,L−w). Two equal remainders give a difference in X∩M_{w}A, so Corollary 13.2 bounds the entropy by w−e for every such w. If e>0 adjoin instead the equation

```text
x=M_{e}z+r, z,r∈A, λ(z)≤L−e, λ(r)≤e.
```

Every solution lifts by rounding. Conditional on r=0 the output x has entropy zero, so (13.2) gives entropy at least e for r. Its bound gives equality. The full-box conclusion of Theorem 13.1 therefore allows every such r. In particular every class in A/M_{e}A can be realized by x. Indeed, for a∈A round a/M_{e} to an integer sequence q. Then a−M_{e}q belongs to A, has log norm at most e, and represents the desired class. The full-box assertion is used only when the remainder bound e is positive.

Assignment and retraction. Now take the affine system of the theorem and choose a simultaneous K- solution by Theorem 3.1. Apply the preceding construction to the homogeneous differences for a single slot. When e>0 translate the solution by a homogeneous solution so that its value x is in M_{e}A. When e=0 no translation is needed. Differentiating all the equations by any E∈I gives a homogeneous solution since I fixes the coefficients and right sides in Z and preserves integrality and the bounds. The differentiated values on any previously assigned slots in Z are zero. In the first case Ex∈M_{e}A as well because M_{e}∈Z. In the second case the entire homogeneous image has entropy zero. Consequently the entire set {Ex : E∈I} sits in a set of entropy zero. By monotonicity for internal subsets e_{I}(dx) =0, and Proposition 13.6 gives x∈Z. Keep this value and repeat. Partially assigned systems preserving finite feasibility in K admit chain unions, and the argument extends any incomplete such assignment. A maximal assignment therefore solves all equations in Z.

Take one slot R(a) for each a∈A, bounded by λ(a) for a≠ 0. Impose all finite Z-linear relations among the arguments, R(0)=0 and R(1)=1. The identity solves them in K, giving the claimed retraction over Z. On ZA set R(a/d) =R(a)/d for 0≠d∈A_{Z}. This is well defined, Z-linear and nonexpanding. The localization is dense for |·|_{∗}, by rounding after multiplication by dyadic powers of arbitrarily large log norm. The extension to completions follows by continuity, including linearity over Ẑ. When Z≠ K, 1/p_{n} does not belong to ZA, since p_{n} cannot divide a nonzero element of A_{Z} by Lemma 13.8 and the choice of D.

## E.7 From a list to a moving point

We prove Theorem 13.4. The first step uses only rational sequences. Throughout the proof (R) is assumed.

Lemma E.3 (Selection). Assume (R) for the given sequence field. Let S_{i} be finite nonempty sets of distinct rational m-tuples of uniformly bounded normalized height, with a=lim_{𝒰}H_{i}^{−1}log#S_{i}. There is a selection z=[z_{i}], z_{i}∈S_{i}, with e_{𝔤}(dz) ≥a.

Proof. First, for any finite list Y of integral elements there exists a nonzero D∈𝔤 killing Y . Indeed choose uncountably many dyadic powers of rationally independent positive log norms. Their logarithmic derivatives are scalar, with arbitrary finite simultaneous values by (R), as in the proof of Proposition 13.7. If DY determined D, impose zero for all these scalar observations. By Theorem 3.1, the projection to the DY block is determined by

<!-- Source PDF page 84 -->

countably many tests, hence by at most countably many of the new constraints together with the original laws. There is a direction satisfying those constraints with one further log derivative equal to 1, by finite feasibility and compactness. It would have the same DY as a direction killing all the observations, a contradiction.

Second, no such nonzero D can kill every selection from lists of positive rate. One coordinate projection would have positive rate. For each nonzero reduced fraction s/t fixed by D, both Ds/s and Dt/t are in k by coprimality. At least one list of numerators or denominators has positive rate. Restrict to fixed sign and one common dyadic order per index, losing only O(1+H_{i}) as a factor in size. Dividing out that power of 2 gives odd integers of positive rate whose log derivatives are scalar. Restrict to a most frequent class modulo a power of 2 of positive log norm smaller than the remaining rate. As in Appendix E.6, all ratios in the resulting list are fixed by D. The same polynomial collision, with 1/n replaced by the common upper height bound, forces D=0.

We now make the counting uniform in the probes. By Theorem 13.3, it suffices for each rational 0<q<a to exclude finite lists of positive integer sequences of total cost below q determining dz. Elements of A can be replaced by their absolute numerators, since the remaining factor is a k-unit. For a fixed list Y , determination of each coordinate z_{j}=s/t means inconsistency of the differentiated system with DY =0 and

```text
tDs−sDt≠0.
```

Compactness gives a finite inconsistent test. The test has a finite description by addition and multiplication relations between slots of A, identifications of slots, marked small constants, the probe zeros, and the indicated numerator and denominator. Use all these relations for the arguments of the slots at an index. In the associated homogeneous equations for the velocities, the coefficients are just those given by differentiating the listed relations.

More explicitly, for each slot l choose a rational cap b_{l} strictly larger than the normalized log size of the argument and a rational τ>0. These can be chosen so that on a large set the arguments have sizes at most exp((b_{l}−τ)H_{i}) and there is no rational velocity solution of the test, including the inequation, with

```text
|u_{l}|≤exp((b_{l}+τ)H_{i}), logden(u_{l})≤τH_{i}.
```

If not, decrease the caps to the true values and the slack to zero, keeping the arguments fixed and selecting witnesses diagonally. The resulting bounded witnesses in A retain the exact inequation, contradicting the finite test. A zero slot is prescribed zero. Combining the finitely many tests gives one of countably many descriptions. At index i a target tuple and a fixed probe tuple are admitted by a description if auxiliary rational arguments exist with the stated size and relation requirements and the stated impossibilities for velocity solutions. Require that the auxiliary arguments have denominator logs at most δH_{i} and that all marked small constants have heights at most δH_{i}. The positive tolerance δ is still free. The target numerators and denominators are the actual reduced integers.

For every fixed description and η>0, some fixed δ>0 makes at most exp(ηH_{i}) targets in S_{i} admissible per probe tuple of product at most exp(qH_{i}) on a large set. Otherwise diagonalize decreasing tolerances and maximizing probe tuples. The latter define one list Y of bounded height. Every selection from the admitted sets supplies actual auxiliary elements of A and actual small constants. Apply one fixed nonzero D killing Y , as constructed above. Its values satisfy all the slack bounds and differentiated equations on a large set, hence the impossibilities force Dz=0 on every selection. This contradicts the second step. In particular no table of velocities at the indices was assumed.

For fixed length l≥1 there are at most exp(qH_{i})(1+qH_{i})^{l−1} positive integer probe lists of the indicated product size, by successive harmonic sums. The empty list adds one possibility. Choose η<a−q. Each fixed description therefore excludes a vanishing fraction of the targets. Avoid a slowly increasing initial segment of all descriptions and all rational q simultaneously. An actual list of cost less than a would satisfy its corresponding fixed description and tolerance on a large set for some q above that cost. This contradiction proves the assertion, with a=0 automatic.

Corollary E.4 (Simultaneous prime values). Under (R) there is a family (P_{s})_{s∈{0,1}}ℕ of prime sequences with λ(P_{s}) =1 such that arbitrary values in {a∈A : λ(a) ≤1} may be prescribed simultaneously for all DP_{s}, with D∈I= ann_{𝔤}Z. In particular I contains a free Lie algebra on continuum many generators.

Proof. Form ordered r-tuples of distinct primes in the interval [e^{Hi}/2,e^{Hi}]. The list has rate r. The preceding proof excluded a vanishing fraction for each fixed tuple of format, probe length and rational q<r. This applies simultaneously to all fixed r, by enumerating the tests. At stage m choose 2^{m} distinct primes in the interval

<!-- Source PDF page 85 -->

indexed by binary words of length m, imposing the first m tests on every ordered injection of their target slots into the words. Under uniform sampling without replacement each marginal is uniform on the list of distinct primes. Thus the finite union of exclusions can be avoided on a large set for every fixed m. Take m tending to infinity slowly and use the prefix of each infinite word. Every fixed finite subfamily eventually uses distinct slots. By the same finite-test contradiction and Theorem 13.3, its entropy on 𝔤 is the full sum of its bounds. The same is true on I by Proposition 13.6. Theorem 13.1 and then Theorem 3.1 realize all prescribed values.

Relabel the family by finite words w on an alphabet of continuum size, including the empty word. For each letter a choose D_{a}∈I with D_{a}P_{w}=P_{aw}. The P_{w} are linearly independent over k by the freedom to assign their derivatives individually. Products of the D_{a} applied to P_{∅} are exactly the corresponding P_{w}. Thus the operators generate a free associative algebra over k, hence a free Lie algebra by the standard tensor algebra realization of the free Lie algebra.

## E.8 Orbit coordinates and packing

Fix a degree n≤b. If (13.4) failed for that degree on every open, enumerate the proper closed subsets defined over ℚ and choose heights H_{i} →∞ with sums exceeding exp(ϵH_{i}) off the first i subsets. Work from the outset in one affine chart of a fixed projective embedding, off S. The heights can be taken arbitrarily large by Northcott finiteness. The exponents have absolute value O(1+H_{i}). For the divisor terms this is ample comparison and (4.2). For the discriminant take a bounded integer linear combination of the affine coordinates separating the n embeddings, possible by avoiding at most ^{(n}_{2}^{)} hyperplanes on a fixed grid. It has height O(1+H_{i}). Multiplication by the leading coefficient of its primitive minimal polynomial gives an integral generator of that same height order. The discriminant of the power basis bounds the field discriminant. The length estimate follows from §4.3 and Definition 4.4.

Partition the exponents into unit intervals. There are only O(1+H_{i}) occupied intervals. Some interval with lower endpoint c_{i} contains a set of M_{i} points satisfying

```text
logM_{i}+c_{i}≥ϵH_{i}−O(log(2+H_{i})). (E.4)
```

For affine coordinates x_{j} encode each point by the rational coefficients z of

```text
⎛ ⎞
∏^{⎝}T_{0}+∑σ(x_{j})T_{j}^{⎠}.
σ:F↪→ℂ j
```

They have heights O(1+H_{i}) by bounded degree. Factorization and the normalization of T_{0} distinguish the closed points. Apply Lemma E.3 to pick a sequence with e_{𝔤}(dz) ≥lim_{𝒰}H_{i}^{−1}logM_{i}. The corresponding point sequence x is generic over ℚ, since it escapes each fixed proper closed subset. Its affine coordinates generate an extension E of K of degree n. Indeed one choice on the fixed grid above works on a large set. The resulting element has a monic degree-n polynomial over K formed from the specialized minimal polynomials. A proper factorization over K would specialize to one at the indices. All coordinates belong to the same extension, by the degree bound or interpolation at the distinct conjugates. The interpolation denominators are controlled by the discriminant and the bounded heights of the conjugates.

For an absolute direction on K, extend uniquely to E. Let v be the velocity of the point in its logarithmic tangent space. The corresponding Dz is a K-linear function of v, obtained by differentiating the product. For instance, put L_{x}=T_{0}+∑_{j}x_{j}T_{j} and let G be the product encoding the orbit, now over K. Then

```text
⎛ ⎞
DG=Tr_{E/K}^{⎝}(G/L_{x})∑(Dx_{j})T_{j}^{⎠},
j
```

with trace taken coefficientwise. Indeed derivations commute with embeddings by uniqueness and G/L_{x} belongs to E[T_{0},T_{1},...]. These fixed linear formulas specialize at the indices. In particular we need no choice of an integral basis with zero derivative.

At each index take the module of logarithmic tangent vectors integral in the local model lattices and at the finitely many omitted places in fixed integral frames. At retained v over p enlarge it by the local integer span of a lift of the Euler vector divided by p. Denote the resulting projective module by Λ. The index gain has logarithm B(x) by Definition 4.4. Use the archimedean norms of the logarithmic tangent bundle. Theorem 7.2 gives, for each actual absolute direction, representatives of its velocity belonging to Λ after multiplication by a positive integer of log size o(H_{i}), with norms at most exp(o(H_{i})) at every embedding. Indeed choose finitely

<!-- Source PDF page 86 -->

many local logarithmic coframes on the fixed model. On a chart through the reduction, the ordinary coordinates are integral and the boundary coordinates have nonnegative order. Use (7.1) on all nonzero coordinate values, taking a common squarefree support. Write c_{P} (D) using one lift in A. Clear its negligible denominator and the denominators of the errors in the integral closure in (7.1) by one integer of negligible log size. On dlogs the resulting principal part is the corresponding multiple of θ_{v}(dlogs)/p. On dt multiply the formula for dlogt by the integral value t and use θ_{v}(dt) =tθ_{v}(dlogt). The multiplier is common to the entire coframe and all places over p. At omitted primes and infinity use the chart choice of Appendix D, maximizing the normalized absolute value of a homogeneous chart equation. The homogeneous identities there bound the ordinary coordinates t_{l} and the frame comparisons independently of the field. Use Dt_{l}=t_{l}Dlogt_{l} for nonzero coordinates. Thus the omitted places, including the one possible p in each principal part, cost only a bounded multiplier beyond the negligible errors. Nonexpansion gives the archimedean bound. Only finitely many functions enter these estimates, and the generic sequence avoids their zeros and poles for every nonzero function.

By Lemma 12.1 absolute separation holds. The differentials of the function field of X inject after scalar extension into Ω^{1}_{E/Q} by genericity and separability. Since E/K is finite separable, Ω^{1}_{E/Q}=E⊗_{K}Ω^{1}_{K/Q}. Only finitely many forms on K are needed to express a basis from X, and absolute directions span the dual of their finite-dimensional span. Hence d such directions have velocities independent over E. Clear negligible multipliers as above. On a large set this gives independent columns v_{1},...,v_{d}∈Λ over F . Let Λ_{0}=∑_{j}𝒪_{F}v_{j}, and write V_{σ} for the matrix of their archimedean coordinates, with frames orthonormal for fixed Euclidean or Hermitian metrics. The determinant line of the original tangent module has relative degree −h_{KX+S,F} (x) up to bounded metric changes. The enlargement adds B(x), while the subline generated by the wedge of the columns has degree −∑_{σ}log|detV_{σ}|. Thus

```text
log[Λ:Λ_{0}]=B(x)−h_{KX+S,F}(x)+∑log|detV_{σ}|+O(1).
σ
```

The sum counts both embeddings of each complex pair.

For fixed η > 0 count vectors of Λ with all norms at most exp(ηH_{i}). In each occupied coset of Λ_{0} subtract one such vector. The coefficients of the differences in the chosen basis belong to 𝒪_{F}^{d} and satisfy ‖V_{σ}a^{σ}‖≤2exp(ηH_{i}). In the real space of conjugation-compatible tuples these coefficient points are separated by at least one in the maximum norm, since a nonzero algebraic integer has a conjugate of modulus at least one. Disjoint balls of fixed small radius about them lie, on a large set, within the same inequalities with 2 replaced by 3, because the columns have log norms o(H_{i}) from above. The volume of this enlarged region is O_{n,d}(exp(ndηH_{i}) ∏_{σ}|detV_{σ}|^{−1}). Multiplying by the index cancels the determinants. Thus the log count is at most

```text
B(x)−h_{KX+S,F}(x)+ndηH_{i}+O(1).
```

No uniform control on fundamental domains of the varying fields was used.

For any internal list in the attainable dz-image, every entry at the indices is given on a large set by the trace map above on one such counted vector divided by a positive integer at most exp(ηH_{i}). Otherwise a failing selection would contradict the estimates for its attaining direction. The extra multiplier costs at most ηH_{i} in the log count. Letting η decrease yields

```text
lim_{𝒰} H_{i}^{−1}logM_{i}≤e_{𝔤}(dz)≤lim_{𝒰} H_{i}^{−1(}B(x)−h_{KX+S,F}(x)^{)}=−lim_{𝒰} H_{i}^{−1}c_{i}.
```

This contradicts (E.4). Intersect the finitely many opens for the possible degrees to finish the proof.

Corollary E.5 (Exceptional set for the entire orbit). In Theorem 13.4 fix the degree n and require instead that the ordered conjugate tuple lie in a suitable nonempty permutation-invariant open of (X\S)^{n} over ℚ. Then the sum bound holds with B(x) replaced by

```text
∑ logp−(d)/(2)log|discF|.
∃v|p^{p}:^{retained}θv≠0modp
```

Proof. In the same contradiction argument the ordered tuple is now generic on the product, since a finite union of permutations of a proper closed subset is proper. Use the same selection by orbit coefficients. The displayed prime sum is at most log| disc F|+nR_{S}(x,F ), since nonzero Euler components require a visit or ramification. Hence the exponents again lie in O(1+H_{i}) and the partition argument applies. At each p allow only a single rational digit multiplying all the local Euler residues divided by p. In the real embedding space of dimension

<!-- Source PDF page 87 -->

nd this defines a rational lattice Γ. Its index gain over the original integral lattice has logarithm equal to the displayed prime sum by the Chinese remainder theorem. Writing this sum as R, one gets

```text
logcovolΓ=(d)/(2)log|discF|+h_{KX+S,F}(x)−R+O_{n,d}(1)
```

with the fixed metrics understood. Indeed each free integral summand contributes 2^{−r2}√| disc F| before the archimedean frame change, where r_{2} counts the complex pairs. Apply the determinant change in a free full submodule and divide by its finite index to obtain the formula for the projective module.

Absolute separation, now applied in a normal closure to the nd independent tangent coordinates of the conjugate tuple, supplies nd simultaneous velocity columns independent over that closure. This uses separability, together with the fact that the absolute directions on Kspan the dual on every finite set of forms after scalar extension. The simultaneous columns come from single vectors in the point field and actually lie in Γ after negligible integer multiplication by (7.1). Their determinants remain nonzero at the indices. Thus they generate a full subgroup of Γ with log norms bounded above by o(H_{i}). In each coset repeat the packing argument with ordinary integer coefficients in these nd columns. The determinant of the columns cancels against the subgroup index, giving a count O_{n,d}(exp(ndηH_{i})/ covol Γ). The trace output, denominator clearing and bin contradiction are unchanged.

The stronger exceptional-set permission matters. On the projective line with boundary 0,∞, take x=p^{1/n} for large rational primes and fixed n>3. The height of the log canonical bundle is bounded, and the log discriminant is (n−1)logp+O_{n}(1) by tame total ramification at p and the power-basis discriminant. The rational digit sum is logp, so even one summand can grow exponentially in the relative hyperplane height logp. These points escape every proper closed subset of the line but their conjugates satisfy the common equations x^{n}_{i} =x^{n}_{j}.
