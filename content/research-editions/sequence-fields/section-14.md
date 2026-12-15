<!-- Source PDF page 56 -->

## 14 Comparison with the released formal mathematics

This section contains subsequent arguments made with access to the Alpöge–Anonymous–Claude source [1]. The previous constructions use the independent research record and the earlier literature. Here we compare the qualitative frame theorem, its finite counterpart and a separate sufficient input to separation. The equivalence and translations below are paper arguments. Module numbers below refer to Arithmetic/project-07/src/P unless specified otherwise.

14.1 Fields and finite frames

Work over the positive integers, or reindex by N, with the same 𝒰 and divergent scale. In module M08593 use namespace w439130.V.w564828. The structure w946322 in the rational case of w192698 gives a field L and representatives val_{i} : L→ Q respecting one, sums and products eventually for each fixed test. All heights are bounded at scale H, and every bounded-height sequence is represented eventually. The rational instance of w351061.ht in M71087 is logmax(|a|,b) since the finite positive log contributions sum to logb for a reduced fraction a/b.

Proposition 14.1. The assignment z↦→[val_{i}z] identifies L with K and the predicate v665907 with membership in k.

Proof. Eventual compatibility gives a unital homomorphism, injective because the source is a field and surjective by the stated completeness clause. The predicate tests the height against every positive multiple of the scale, which is precisely little-oh growth. Conversely choosing one representative per class supplies these data. No coordinate map is required to be a field homomorphism.

Together with the earlier height cuts of [18], this gives a three-way identification of the field pair in the common ultrapower. This comparison makes no claim of independent priority for that pair. Under this identification a chart w156643 is a finitely generated intermediate field P/k in K with a transcendence basis T_{1},...,T_{s} and its dual relative partials ∂_{j}. The clauses on the small field require the entire k. The coordinate partials exist algebraically. The arithmetic question is what bounds they satisfy after a change of rows.

An admissible test Φ⊂P^{×} is finite and contains t,1+t,1+1/t for every basis entry t. Let E_{i} be finite prime sets with ∑_{p∈Ei}logp≤ηH_{i} on a large set. At infinity every column is eligible. At p eligibility of f means p∈E_{i} or |f_{i}|_{p}=1. For independent vertical derivations v_{1},...,v_{r} of P put c_{f}= (v_{a}f/f)_{a}. A frame at cost µ is a matrix e∈ GL_{r}(K) such that on a large set the entries of ec_{f} have ordinary absolute value at most exp(µH_{i}), and are p-integral at every eligible finite place. This restates w302273, w806907, w628129 and w794445 of that chart. All representatives can be compared on one common large set for the fixed finite operations.

Theorem 14.2 (Equivalence at fixed scale). Condition (R) on this K is equivalent to the assertion w139311 restricted to these field data. Explicitly, for every choice of E_{i},η satisfying the mass bound, every chart and every admissible test, the full partials admit a frame of cost η+ϵ for every ϵ>0. In the reverse implication it suffices to take E_{i}=∅ and η=0.

Proof. Given (R), evaluate dT_{j} on separating rows. The resulting matrix is invertible, and the chain rule gives the required row change on all logarithmic columns. At infinity their normalized log norms are at most zero. At primes where f is a unit, write f=X/Y reduced. Then DX/X−DY/Y is integral there after clearing the negligible denominators of DX,DY . At primes of E_{i}, Proposition 2.5 allows at most one further prime layer up to a negligible common denominator. Multiply the whole matrix by the product over E_{i} and the least common multiple of these extra denominators on the finite list. The cost is at most η+ϵ eventually.

Conversely take a finite derivation test as in Theorem 3.4. Choose P generated over k by the data. In addition to the required basis triples test every nonzero integral argument x and its nonzero companions 1+x,1+1/x. For ϵ=1/n the changed rows are K-valued relative derivations on P and some submatrix separates the prescribed independent forms. With no exceptional primes, according as |x_{i}|_{p}=1,<1,>1 use respectively the first, second, third logarithm. They give

```text
|(Dx)_{i}|_{p}≤max(1,|x_{i}|^{2}_{p})
```

since dlog(1+x^{−1}) =−dx/(x(x+1)). Thus the denominator divides den(x_{i})^{2} and Dx∈A. The real test on x costs at most 1/n beyond λ(x). At stage n require the finite identities and a nonzero evaluation minor, log

<!-- Source PDF page 57 -->

denominators at most H_{i}/n for the tested integral arguments’ derivatives, and log absolute values at most (λ(x) +2/n)H_{i}. Each stage works on a large set. Taking the largest qualifying n≤H_{i} removes the slack while retaining the nonzero minor. Theorem 3.1 gives the simultaneous action. Rank zero uses the empty matrix.

## 14.2 The qualitative proof and the finite inputs

Two derivations in the source have the same final identifier. Write U for the namespace w439130.V.w564828 and F for w439130.V.w214750. Theorem 14.2 concerns the restriction of U.w139311 (M08593, lines 116–117) to the fixed rational field data. In M83298, lines 102–115, the theorem U.v131027.w308749 derives this qualitative assertion from 25 arguments. Among them is U.v131027.w484859, an implication from six intermediate assertions to the conclusion.

The qualitative derivation is instantiated in project-05. The files M08593 and M83298 agree byte for byte between project-05 and project-07. In project-05, M06390, lines 28–32, applies the theorem with all 25 arguments, leaving the first-integral and space assertions as parameters. In M09690, lines 17–19, U.w097223 provides both from the available results and a hypothesis w439130.V.v477383 on {1}. The theorem w439130.V.v388986 in M23379, line 13, supplies this last hypothesis on the universal set. Restriction to {1} in M19659, line 14, gives a closed application of U.w097223 within the proof of w439130.V.w848657. Thus the source proves the qualitative assertion. The closed application here is within an auxiliary estimate. An import alone would not show that a final arithmetic target uses it. Theorem 14.2 transfers it to separation on the corresponding diagrams indexed by N.

In project-07, the call in M83104, line 36, is to F.w308749 (M12374, lines 205–227). It produces F.w139311 (M72369, lines 148–149) for all ranks at the chosen complexity bound. Here the chart includes a finite specialization, and the cost is the log mass of the exceptional primes plus J/(g+1) for height parameter J and complexity g. Line 40 uses this finite assertion. For example, F.w308749 occurs in the exported proof dependencies of PolynomialValues.Sectors in project-07 [1]. The two applications have different types and different roles in the release.

Appendix F treats the assertion of M08593 on first integrals of involutive systems with strictly short frames.

Theorem G.3 in Appendix G relates the supremum of the penalized scores over finite families to noncontraction on the top exterior line of a fixed chart. A different result in project-02 provides an arithmetic input. In namespace w439130.v917244 take the component v940478.2.1 in M48078, with type w695513 in M78682. Here is its relevant rational specialization. For g at least the size of a nonempty tuple of nonzero rationals x_{l} there are finitely many velocity rows u_{a} tangent to every vanishing integer polynomial of total degree at most g and coefficient ℓ^{1} norm at most 2^{g}. For every subtuple of length at most g, its columns are independent unless a nonzero integer polynomial of complexity bounded by a fixed function of g vanishes on it. The logarithmic entries u_{al}/x_{l} have archimedean size at most

```text
(∑ )
exp (_{l}h(x_{l}))/(g+1) .
```

For each rational prime q they are congruent modulo Z_{q} to c_{l}ρ_{a} with |ρ_{a}|_{q}≤q, |c_{l}|_{q}≤1, and |c_{l}|_{q}<1 for unit x_{l}. We use only these consequences of the source statement.

Proposition 14.3. This finite input implies (R), independently of the use of OpenAI’s short-basis theorem in

Theorem 5.3.

Proof. In a finite test use the nonzero arguments, numerators and denominators as coordinates, starting a transcendence basis over Q with a basis among the designated small arguments. Include separable equations for the remaining coordinates over the basis, clearing denominators and keeping the separants nonzero. For the other designated small arguments use only the small basis. For each sufficiently large fixed g the equations fall under the tangent test, and the finitely many possible exceptional relations on the basis fail on a large set. Select a square nonsingular set of rows on this basis. The local congruences give integrality of the log velocity for units and at most a simple pole otherwise. Thus the ordinary velocity has denominator dividing the square of the coordinate denominator. Let g increase by the countable diagonal argument. The velocities have height O(H_{i}) and the correct norm bounds. Their values on the basis extend by separability, and the differentiated equations force the specified values on the other entries. Eliminate the designated small columns over k as in

Theorem 5.3. This gives finite feasibility, hence (R). At no point were derivations of an individual rational number field being asserted.

<!-- Source PDF page 58 -->

## 14.3 Which determinant gives a line?

For fixed Φ,v as above let V_{iw} be the maximum of the w-absolute values of the r-column determinants using eligible columns at w. Write V_{iw}^{∗} for the unrestricted maximum. For each pivot t the three columns are v(t) times 1/t,1/(1+t),−1/(t(t+1)). One of these with nonzero coefficient is eligible at every prime. Taking independent pivot columns of the matrix on the T_{j} proves that the eligible spans have full rank. All the log sums below are finite at each good index and have size O(H_{i}) by the heights of finitely many nonzero minors. Thus the limsup in w907786 is the ultralimit

```text
𝒱=limH_{i}^{−1}∑logV_{iw}.
^{𝒰} w
```

Proposition 14.4. There is a lattice pair N of rankr with degree 𝒱. If its caps are β_{j} and r>0, existence of frames of cost µ+ϵ for every ϵ>0 is equivalent to maxβ_{j}≤µ. Degree measures ∑β_{j}.

Proof. At p let L_{ip} be the Z_{p}-span of the eligible columns and set

```text
m_{f}(i)=∏p^{min{n≥0:pncf(i)∈Lip}}, N_{A}=∑Am_{f}c_{f}, N_{O}=∑Oc_{f}.
p f f
```

A maximal eligible minor gives a basis of L_{ip} by Cramer’s rule. The denominator exponents for the other columns are bounded by those of finitely many minor ratios, so logm_{f} (i) =O(H_{i}). At eligible primes m_{f} (i) is a unit, proving that the scaled generators have exactly the indicated local spans. Let g_{i} generate the fractional integer ideal of the scaled maximal minors. It gives a generator of detN_{A} by clearing denominators and applying a fixed number of Bézout steps. Hence log|g_{i}|_{p}=logV_{ip}. An unscaled minor u of largest log norm generates detN_{O}. The product formula gives 𝒱=λ(u) −λ(g) =degN.

In a split basis b_{j} of N_{A} any frame pairs integrally on these generators and has log bound µ+ϵ on N_{O}. Some row is nonzero on each b_{j}, with value of nonnegative log norm. Testing a multiple of b_{j} by a scalar of log norm β_{j} gives β_{j}≤µ+ϵ. Conversely if maxβ_{j}≤µ, write N_{O}=∑Ot_{j}b_{j} with λ(t_{j}) =β_{j}. Thus λ(b^{∨}_{j}c_{f} ) ≤β_{j} for every column, and the dual basis pairs integrally on the scaled generators. Clear the finitely many negligible denominators of those pairings. Since m_{f} is a unit wherever f is eligible, this gives the required exact local bounds and costs arbitrarily small additional real slack.

Proposition 14.5. For the full partials and empty E_{i}, let d_{ip} =log_{p}(V_{ip}^{∗}/V_{ip}). Let 𝒮 be the normalized ultralimit of the sum of local maxima over all nonzero full minors with a penalty logp for a nonunit entry at p, as in w838243. For T the resulting logarithmic tangent space,

```text
𝒱=h^{∗}_{Pl}(T)−limH_{i}^{−1}∑d_{ip}logp,
^{𝒰} ∑p
𝒮=h^{∗}_{Pl}(T)−limH_{i}^{−1} min(1,d_{ip})logp=−degM,
^{𝒰} p
```

where M is the pair in Proposition 6.4.

Proof. The unrestricted sum computes the projective height of the maximal minors. The integer d_{ip} is the length of the quotient of the all-column span by the eligible span. If an unrestricted winner is eligible, the penalty costs nothing. Otherwise every winner loses one step and all nonwinners were already at least one step lower. This proves the two sum formulas. At visits outside a negligible set the saturated row space reduces to a space containing the nonzero primitive order column by Lemma 6.3. Its projection to any eligible coordinates kills that vector. In a maximal-minor chart the reduced space has full rank, so the length is positive there. At nonvisits the length is zero. This proves the last equality.

For H_{i}=i, t_{i}=2^{i} and the required triple, the columns for the ordinary partial are 1/t,1/(1+t),−1/(t(1+t)). The largest eligible finite value is everywhere one, the real maximum is 1/t, and 𝒱=−log2. The unrestricted height is log2 after normalization, while rad(t_{i}(1+t_{i}))≤2(1+t_{i}) gives 𝒮≥0. Thus even when the two frame assertions agree after quantification, the degrees can differ. By Theorem 10.1, the first degree gives an ordinary curvature class. This is a consequence of the comparison, with no assertion of a curvature theorem in the formal source.

<!-- Source PDF page 59 -->

## 14.4 The quantitative theorem and the larger structure

The finite global estimate has a different logical role from the definition of the sequence test. In M35572, lines 212–227, w439130.w832602.v556251.w585511 supplies the first component of w780095. Its type w811703 in M82343 uses the place functional w449595 of M53298. For integral equations with invertible dependent Jacobian the tangent matrix has identity free block and kills the gradients. For arbitrary placewise selections of nonzero logarithmic minors the estimate has the same single nonunit penalty as (J). For total coordinate count at most g and equation complexity at most g in the convention above, its alternative is an exceptional relation of bounded complexity on the free variables, or an upper bound

```text
∑
(_{l}logHeight_{1}(x_{l}))/(g+1)+C(g,d)(1+log|discF|), d=[F:Q].
```

The displayed height before division by d is the field sum. For instance to obtain the qualitative rational estimate, take the graph equations b(x)y−a(x) = 0 for every f = a/b in the fixed list, clearing integer denominators. Exclude all poles and zeros of the chosen functions and their selected minors. The dependent Jacobian is diagonal invertible. The tangent entries for y are the ordinary partial derivatives of f, and the sum of the graph heights is bounded by a fixed multiple of 1+∑h(x_{j}) by the triangle inequality on homogeneous coordinates. Choose g large relative to that multiple and the tolerance. The exceptional relations at this g form a finite set, whose product can be absorbed into the cut. This is another derivation of the same inequality with an external input, independent of the proof in Section 12.

A broader comparison is limited by the data types. The structure w357961.v746865 in M32461, lines 26–69, assigns integral realizations at each prime to subobjects with a dimension function. It has reductions over algebraic closures of finite fields, preserves the specified dimensions and external direct sums, and bounds the defect of reduction of a matrix image by an integral image defect. Its degree structure v622112 in M33392, lines 45 onward, requires nonpositivity on a designated class and inequalities under matrices and cuts. Our line degree takes both signs and the pair N above has no supplied system of such reductions. Even on dimension grounds the full subobject data have not been reconstructed by the field identification. An identification of absolute shtukas, or an equality of these two general degree functions, would require additional maps and proofs.

Proposition 14.6 (Two defects of one scalar test). For the full rows and empty E_{i} there is an inclusion of pairs M ⊆N^{∨} with identical O-lattices. Equality holds precisely if lim_{𝒰}H_{i}^{−1}∑_{p}(d_{ip}−1)_{+}logp=0. At each good index the two subtractions in Proposition 14.5 are the weighted integral and residual image defects, respectively, of the same scalar test in any instance of w357961.v746865.

Proof. Identify a row u with (uc_{f} )_{f} in T , an isomorphism by the basis property. Duality at O imposes exactly the common log norm bound. A row in M_{A} has the common Euler principal parts and is integral on every unit column after clearing finitely many negligible denominators. At each prime the scaled columns of

Proposition 14.4 lie in the eligible span. Thus the row pairs into A on N_{A}. If B is the inclusion matrix on the A side, then

```text
λ(detB)=degN^{∨}−degM=𝒮−𝒱=limH_{i}^{−1}∑(d_{ip}−1)_{+}logp.
^{𝒰} p
```

Vanishing is equivalent to a unit determinant.

At index i choose bases of the integer spans of the scaled columns and of all unscaled columns. Let C_{i} represent the inclusion. Localization at p gives v_{p}(detC_{i}) =d_{ip}, independent of both choices of basis. Apply the model to the integer scalar [detC_{i}] on one full copy. Its integral defect w546686 (M33392, lines 26–31) is v_{p}(detC_{i}) by M50779, lines 96–112, w128237 with the identity as the second matrix and w299091 for the identity. For the residual defect in M32461, lines 60–70, the rational image has full reduction of mass one. The reduced scalar is invertible or zero, so the defect is 1_{p|detCi}. Reduction of the original matrix instead could lose more than one dimension, as for diag(p,p). Weight by logp and normalize to obtain exactly the two claimed terms.

This test is constructed in the comparison. It neither recovers the larger degree structure nor attributes this particular use of the test to the released proofs.
