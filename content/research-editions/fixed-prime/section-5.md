<!-- Source PDF page 18 -->

5 Simultaneous local laws

Assume Definition 3.1 and (2.3) throughout this section. Fix h as in Proposition 4.3. For the moment also fix K and λ>0. We use the selection and completion arguments of [6, §§A7–A9], spelling out the dependence on sites, supports and fields. The passage to one law is essential, since a local maximum taken independently on each tensor need not be additive.

## 5.1 From residuals to expectations

Proposition 5.1 (Simultaneous selection on finite sites). Fix a finite nonempty set S. At each v there are Radon probabilities on product-additive functions P_{v} of K-tensors on S, bounded above by p_{v,λ}, with the operation bounds of Lemma 3.4 on K-inputs and the ordinary sum bound at G(S) +λ. For all tensors (3.5) there and all allowed finite lists Σ, simultaneously,

```text
∑n_{v}^{(}EP_{v}(T)−h(T)^{)}≥λβ. (5.1)
v∈Σ
```

On the support the direct sum rule of Definition 3.2(ii) holds on every nonempty subset of S.

Proof. Use the compact space 𝒜_{v}(S) of all functions satisfying the individual conditions in the first sentence, with the operation bounds for operations uniform over all extra legs in the plane, tested here on formats contained in S. In particular a point map of operator norm at most one cannot increase the function, and movement is an operation of norm one with the geometric bound. The scalar rule for p_{v,λ} follows by scaling decompositions in both directions. Include that rule in 𝒜_{v}(S) as well. Projecting to any nonzero coordinate x gives the lower bound λlog|x|_{v}. The upper bound is finite by (3.3). Hence these pointwise closed conditions give a compact Hausdorff space. By Lemmas 3.4 and 4.1,

```text
p_{v,λ}(X)=_{P∈𝒜}max_{v(S)}P(X)
```

at every X≠0. In particular this space is nonempty.

By Theorem 4.6 and (3.4),

```text
∑n_{v}(p_{v,λ}(T)−h(T))≥λβ. (5.2)
v∈Σ
```

Consider any finite list of desired inequalities (5.1). Enlarge their place sets to one union Σ. The added terms are nonpositive everywhere on the admissible spaces by integrality, so this only strengthens the requirements. For nonnegative integer multiplicities m_{i}, maximize at each v∈Σ on the single product ∏_{i}T_{i}^{mi}. It carries all the designated labels with multiplicities, giving total ∑_{i}m_{i}β_{i}. Additivity and (5.2) show that the scalar

<!-- Source PDF page 19 -->

product of m= (m_{i}) with the vector of slacks in (5.1) is nonnegative for these choices of point masses. The zero vector of multiplicities is harmless.

Slacks achievable using arbitrary Radon probabilities on the 𝒜_{v}(S) form a compact convex set in finite dimension. Indeed on a compact Hausdorff space Radon probabilities are the positive normalized functionals on continuous functions, compact in the weak-star topology by Riesz representation and Banach–Alaoglu. The slacks are continuous affine functions of those laws. The maximum scalar product over the slack set is nonnegative first for integer, then by homogeneity and continuity for all real nonnegative weights. If the set missed the nonnegative orthant, strict separation would give a nonnegative weight vector with strictly negative maximum, a contradiction. Thus the finite list is feasible. In the product of the compact probability spaces over all places, each constraint is closed. Finite intersection supplies all of them.

Apply (5.1) to D_{S}′(d) alone. The sum of the upper increments over h is λlogd/2, precisely the lower bound, since the archimedean weights sum to one. At every included place the continuous nonnegative slack in the individual upper bound therefore has zero integral and vanishes throughout the support. We may include any given place. This proves P_{v}(D_{S}′(d))=b_{v}(S^{′}) logd for every sample in the support and every such label. The argument concerns a common support and does not take an uncountable intersection of full-measure events.

Lemma 4.2 proves the direct sum assertion.

## 5.2 Completions, arbitrary sites and stationarity

Proposition 5.2 (A fixed field). For fixed K and λ the laws can be chosen on the whole plane and the completions, satisfying Definition 3.2 and (5.1).

Proof. First use Proposition 5.1 on S and put w=G(S) +λ. In any fixed format the ordinary sum bound and the scalar rule give

```text
| |
^{|}|e^{Pv(X)/w}−e^{Pv(Y)/w|}|≤e^{Pv(X−Y)/w}≤CF_{v}(X−Y)^{λ/w}. (5.3)
```

Here C is uniform on the support, by (4.1) and (3.3). Since K is dense in K_{v}, extend the exponentials by continuity. Coordinate extraction keeps P_{v} finite off zero. Each local evaluation is continuous as a function of the original sample by uniform approximation. Push forward the Radon laws. Products, scalar rules, ordinary and direct sums and movement pass to the completion. For a local point map approximate the input and matrix by ones over K, using the bound on increase λlog‖L‖_{v} and continuity of the norm. For clause (iv) keep the K-matrix fixed and approximate arbitrary local inputs, including all extra legs. Vanishing outputs give the automatic bound.

Now obtain bounds independent of enlarging S. On each nonempty S^{′}⊆S, write s=|S^{′}| and

```text
w_{v}(S^{′})=b_{v}(S^{′})+s(λ/2)1_{v|∞}.
```

At finite v fold a direct sum by point maps of norm one. At infinity, choose t_{i}>0, ∑_{i}t_{i}=1, and fold using weights √t_{i} on the blocks at each site. The maps are contractions. Compensate by replacing block X_{i} by t^{−}_{i}^{s/2}X_{i}. Consequently the ordinary sum costs at most

```text
soft_{bv(S}′_{)}^{(}P_{v}(X_{i})−s(λ/2)logt_{i}^{)}.
```

For nonzero summands take t_{i} proportional to exp(P_{v}(X_{i})/w_{v}(S^{′})). Substitution gives the ordinary sum upper bound soft_{wv(S}′_{)}(P_{v}(X_{i})). Thus at every place we have the indicated width using only the sites of the format.

For arbitrary local coefficients on S^{′}, expansion into coordinate tensors and projection now give compact coordinate intervals

```text
λlogmax_{i} |X_{i}|_{v}≤P_{v}(X)≤λlogmax_{i} |X_{i}|_{v}+w_{v}(S^{′})logN_{X} (X≠0). (5.4)
```

In this display X_{i} are entries. Each nonzero coordinate tensor has exactly the scalar value by injection and projection. On smaller sites the same argument as (5.3) applies with w_{v}(S^{′}) in place of w by (5.4). If this width is zero, enlarge it to any positive value in the sum bound first. Thus the closed pointwise rules force coefficient continuity.

On the product of (5.4) over all nonzero local tensors at arbitrary sites, take Radon probabilities. Require every individual algebraic rule and bound on the support, including the ordinary sum bounds on the actual sites. Each is a closed condition. Indeed for a closed subset D of this compact product, support in D is equivalent to vanishing of the integrals of all nonnegative continuous functions vanishing on D, by normality

<!-- Source PDF page 20 -->

and regularity. Impose also (5.1) on finite lists. Each finite collection involves only finitely many sites and is feasible by the preceding construction, filling unused coordinates arbitrarily in their intervals. Compactness gives a simultaneous choice. The empty label list in (5.1) gives (iii), including convergence by the nonpositive tail.

Translation of placements acts continuously for each fixed translation by permuting the evaluation coordinates. Simultaneously translating the laws at all places preserves the collection of constraints. For a finite list of translations take the average over their products with respective exponents 0,...,n−1. Since they commute, applying any one of them changes each continuous test integral by at most 2/n times its supremum norm. A cluster point is invariant under all the listed translations. Compactness and finite intersection give stationarity for every translation, for the laws.

It remains to check the analytic assertion at a complex place. For a polynomial tensor Z(z) of degree at most d, Z(0)^{n} is the average of Z(ζ)^{n} over the dn+1 roots of unity of that order. The ordinary sum and scalar rules give

```text
nP_{v}(Z(0))≤n_{|}max_{z|=1}P_{v}(Z(z))+O(log(n+1)).
```

Divide by n. Uniform polynomial approximation and continuity of the exponential extend the maximum principle to disks holomorphic on a neighborhood of the closed disk. Multiplying Z(z) by exp(−f(z)/λ) subtracts Re f(z). For any continuous boundary majorant, approximate it uniformly from above by real trigonometric polynomials, which are real parts on the circle of holomorphic polynomials f. The principle just proved bounds the central value by the mean of the majorant. In particular use the continuous truncations max(P_{v}(Z(z)),−M) and let M increase. This gives the submean inequality, including at zeros. Upper semicontinuity follows from exponential continuity. Restriction to complex lines proves plurisubharmonicity.

## 5.3 Restriction of operations and of laws

Passing to all fields by averaging over places has a precedent in [10, Theorem 4.2]. There the finite-place witnesses can depend on the tensor, and the archimedean contribution in the conclusion uses the coefficient norm. We need the law itself, with its uniform operation inequalities. Trace on powers in related approximation problems occurs in [7, Part IV]. Here the trace must also preserve a bound tested against arbitrary additional legs.

Lemma 5.3 (Uniform increase under scalar extension). Let F⊂ Q be a number field. If an F -linear operation L has uniform increase at most a for h|_{F} , then the same bound holds on all algebraic inputs with arbitrary extra legs.

Proof. Let Y = (L⊗1)X≠ 0 and choose a finite Galois extension N/F containing the coefficients, of degree d. Use Lemma 4.4 over N/F . Dilate C once so the gap in (4.4) exceeds all differences h(σX) −h(X) on distinct functions. With a single function use a unit. Include input, output and helper sites in one fixed nonempty S. By (4.3)

```text
h^{(}_{(}Enc_{S}(X^{m}C^{m})^{)}_{)}≤m(h(X)+h(C))+G(S)logd,
h Enc_{S}(Y^{m}C^{m}) ≥m(h(Y)+h(C)).
```

The second encoding is obtained from the first by applying L successively in the m slots. This is F -linearity of the trace with exactly the same basis indices, including those at padded sites. All other legs, in particular the trace indices and the factors of C^{m}, are extra legs for the operation. The input at each step is over F and can have arbitrary correlations. Thus the total increase is at most ma. Divide by m and let m grow.

Completion of the proof of Theorem 3.3. Assume (a), and take h from Propositions 4.3 and 4.5. We first work at price one. For F ⊂K and w|v restrict a local function on K_{w} to F_{v} along the completion of the field inclusion. In concrete complex coordinates the map may involve conjugation. Norms of entries and operator norms over the smaller completion are unchanged. For the latter use the maximum-entry formula or the equality of the Euclidean operator norms of a real matrix and its complexification. By Lemma 5.3 any uniform geometric bound over F for an F -matrix holds over K. Clause (iv) over K then gives clause (iv) on restriction. The other individual rules pass directly. Conjugating coefficients preserves plurisubharmonicity by also conjugating the disk parameter.

Take the weighted mixture of restricted laws in (3.1). Its weights sum to one by the local-degree formula. The individual closed rules hold on the support since each restriction is continuous on the compact space of

<!-- Source PDF page 21 -->

allowed functions. For a finite list of places of F use all its inverse images in K in (5.1). Their weights give exactly the desired expectations on F . Stationarity also passes to restriction. These mixtures compose in towers, since the weight ratios multiply and the completion maps compose by density.

Work now in the product, over all fields and places, of the compact spaces of Radon probabilities on the spaces given by (5.4) and the closed individual rules. These spaces of functions are compact by the argument of

Proposition 5.2, with the analytic properties automatic. All expectation constraints, stationarity conditions and equalities (3.1) are closed. For the last assertion, restriction is a continuous coordinate map, so pushforward is continuous in the weak-star topology. For a finite diagram of fields choose one totally imaginary finite overfield containing them all, for example the compositum with Q(i). Choose its laws by Proposition 5.2 and use the mixtures just proved. This solves the entire diagram. Compactness gives all the fields simultaneously.

At a real place v of F , take K=F (i). There is one complex place over v and the weight ratio is one. Its law gives the asserted lift of the real law. In particular the lift requires no measurable choice of extensions of individual samples. Finally use (3.2). The calculation in the reverse implication verifies the four clauses, and this transformation commutes with restriction. Each price separately has stationary laws, with λ↦→P_{λ}(T ; x) continuous for each fixed nonzero tensor by the movement bound. This proves (c).

Corollary 5.4 (Symmetry of the chosen laws). In Theorem 3.3(c) one may also require equivariance under every automorphism of Q/Q preserving h on all tensors. For this equivariant choice, if all automorphisms fixing a number field F preserve h, each individual restriction in (3.1) has law µ_{F,v,λ}.

Proof. Write A for this stabilizer of h. Transport a family along an element of A, transporting field, place and coefficients together. This preserves the constraints, including (iv) by transporting the geometric hypothesis back. For finitely many desired equivariances at unit price, take a finite normal extension of Q containing all fields involved. On these fields and their conjugates the transported family depends only on the restriction of the automorphism to the normal extension, since the maps on completions are determined on dense subfields. Average over representatives of the finite image of A there. Left multiplication permutes this image, so the indicated equivariances hold. Compactness gives them simultaneously, and dilation commutes with transport.

Under the extra hypothesis on F , take a normal closure over F of any given K/F . Its automorphisms over F act transitively on the places above v and lift to elements of A fixing F . The restrictions from these places to F_{v} therefore all have the same law, which must equal their weighted average. Restricting via K gives the assertion for every w|v in K.

The unconditional compatibility in the theorem is the weighted identity (3.1). We have not proved the stabilizer hypothesis for F = Q, nor simultaneous stationarity of the coupled samples under a common translation at all prices.
