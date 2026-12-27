<!-- Source PDF page 148 -->

## 8 Stage 8. The nine comparison estimates

Fix an arbitrary arithmetic object A and a degree d on it. Throughout this section all powers have finite index sets, including the empty set, and all applications of the degree inequalities are to generated spaces. In particular, ⊥ and ⊤ have degree zero. In one coordinate these are steps of the neutral path, of entropy zero, so both bounds on the degree agree. Direct sums give the other arities, with the empty sum of degree zero by additivity. Hence D≥0 on finite generated filtrations. We retain the convention log0=0 for the endpoint terms in Definition 2.25. All logarithms used in inequalities of positive arguments will have their domains checked separately.

## 8.1 Gaussian tails and the local integral

Proposition 8.1 (Gaussian grids, M1). Clause M1 holds for C≥(3+4√𝔼Z_{1}^{4})π.

Proof. Let σ=‖F_{x}‖ and s=σ+δ>0. By the Gaussian law the mass at level b is ℙ(σZ_{1}≥b), also for σ=0. On −a<t≤a put b=θ+δ⌈(t−θ)/δ⌉. Then 0≤b−t<δ and the possible b form a finite set. Truncation adds at most the endpoint steps and preserves left continuity. Every step is generated, including when a=0.

<!-- Source PDF page 149 -->

For 0≤q ≤1, H_{bin}(q) ≤2√q. Indeed logx≤x−1 at x=q^{−1/2} gives −qlogq ≤2√q−2q and at x=(1−q)^{−1} gives −(1−q) log(1−q) ≤q, with the endpoints obtained by limits. Use the upper tail for b≥0 and its complement for b<0, which have the same entropy. The chosen event is contained in {|σZ_{1}|≥|b|}. Thus its entropy H_{b} satisfies

```text
√
H_{b}b^{2}≤2σ^{2} 𝔼Z_{1}^{4}, H_{b}≤log2≤1.
```

Since t^{2}≤2b^{2}+2δ^{2}, the step axiom and the zero endpoint degrees give everywhere

```text
√
−d(y(t))≤(3+4 𝔼Z_{1}^{4})/(1+(t/s)^{2}).
```

The finite step integral is bounded by the integral of this majorant, namely (3+4√𝔼Z_{1}^{4})πs.

We record the local computations used below. At a fixed ℓ omit its subscript from L,λ,rel when the arity is clear. Write [U : V]=rel(U,V ) −rel(V,U) when both terms are finite. This difference adds along triples of mutually commensurable spaces, by taking their common intersection and subtracting lengths. It also adds in a map and its kernel. More explicitly, for an integral t one has

```text
[U:V]=[tU:tV]+[U∩kert:V ∩kert].
```

For V ⊂U insert U∩t^{−1}tV =V + (U∩kert) and use the relative image formula. In general apply this twice from U∩V .

Here are details about the extension of the flow used in these computations. The cutoffs U∨τ_{a}o^{I} for arbitrarily large a determine U in 𝒞_{I}, including its order relations, by the supremum formula for rel. The cutoff of τ_{t}U is obtained by applying σ_{−t} to the cutoff at a−t. Hence τ_{s}τ_{t} =τ_{s+t}, τ_{0} =id, and τ_{t} is an order automorphism preserving relative lengths (the cutoff suprema can be taken on any cofinal sequence). It commutes with integral images since t(U∨τ_{a}o^{I}) ∨τ_{a}o^{J}=tU∨τ_{a}o^{J} for integral matrices t: I→J and real a. Here the inclusion tτ_{a}o^{I}≤τ_{a}o^{J} follows by shifting to^{I}≤o^{J} in the lattice image-and-join axiom. The same cutoff computation works for direct sums. In particular it commutes with taking kernels inside a space, since the kernel part is the largest subspace there with image zero. Purity gives, for s≥0,

```text
LS∩τ_{s}o^{I}=τ_{s}LS, rel(LS,τ_{s}LS)=sµ(S).
```

Indeed the left side of the second identity is additive in s by flow invariance, nonnegative and equal to µ(S) at 1. Thus L⊥=⊥, L⊤=o^{I} by purity, rank and separation (for ⊤, the cutoffs agree modulo every τ_{s}o^{I}). The limit formula for λ in Section 2 gives

```text
λ(S,τ_{s}n)=λ(S,n)−sµ(S), λ(⊤_{I},n)=|I|val(n), λ(⊥,n)=0.
```

For the first identity shift both arguments of the relative length by −s and change the cutoff parameter. Shifts preserve X_{ℓ}, since the chain condition is invariant and translating the two tail integrals changes the ranges only by bounded intervals with bounded integrands. For the second identity, intersect n^{I} with τ_{−a}o^{I} and use the tail axiom as a increases. Also λ(S⊕T,n) =λ(S,n) +λ(T,n) for every n∈ℒ_{1}, by taking direct sums of the cutoff intersections and adding the two signed lengths before passing to the limit.

Lemma 8.2 (Local length of a flag). For finite filtrations y,z and n∈X_{ℓ} of value zero,

```text
∫
b_{ℓ}(y,n)=_{ℝ}λ_{ℓ}(y(a),n)da,
|b_{ℓ}(y,n)−b_{ℓ}(z,n)|≤dist(y^{∘},z^{∘})dist(n,o),
val(j_{ℓ}(y))=y,¯ dist(β_{ℓ}(y),o)=‖y^{∘}‖.
```

Consequently −D_{ν}(y) =∫d_{ν}(y(a)) da for finite generated y. For any q≥0, R∈ℝ, N=τ_{qR}j_{ℓ}(qz) and any one-coordinate step S,

```text
λ_{ℓ}(S,β_{ℓ}(qz))≥q(R−z¯)µ(S)−rel_{ℓ}(L_{ℓ}S,N).
```

<!-- Source PDF page 150 -->

Proof. List the distinct weights α_{1}>···>α_{r} of y, with ascending flag 0=S_{0}<···<S_{r}=⊤, S_{i}=y(α_{i}), and masses m_{i}=µ(S_{i}) −µ(S_{i−1}). For F=j_{ℓ}(y) =^{∨}_{i}τ_{−αi}LS_{i} one has

```text
rel(F,τ_{−u}o)=∑m_{i}(α_{i}−u)_{+}.
i
```

Start at τ_{−u}o and add the terms with α_{i}>u in order of increasing α_{i}. At each addition the previous sum is below the shift of o at the previous weight and contains the shift of LS_{i} there. Purity therefore makes the increment the difference of consecutive weights times µ(S_{i}), starting at u. For u≤α_{r} the shifted origin is contained in F , giving valF=∑_{i}m_{i}α_{i}. Subtracting the signed difference gives rel(τ_{−u}o,F ) =∑_{i}m_{i}(u−α_{i})_{+}. Inserting both formulas in the metric and integrating gives dist(F,o)^{2}=∑_{i}m_{i}α_{i}^{2}. This proves the last line by translation of weights.

Put F_{t}=j_{ℓ}(ty^{∘}) for t>0. Expand the two squared distances in the ray limit. On the positive half of the integral shift both arguments together as needed, using val(n) =val(o). The substitution of ta for the signed shift gives

```text
∫
(dist(o,F_{t})^{2}−dist(n,F_{t})^{2})/(2t)=_{ℝ}[n∩τ_{ta}F_{t}:o∩τ_{ta}F_{t}]da.
```

In fact for a>0 the integrand is the difference of the two lengths of τ_{ta}F_{t} relative to o,n, and for a<0 it is the difference of the lengths of o,n relative to τ_{ta}F_{t}. For a away from the jumps put S=y^{∘}(a). If τ_{ϕ}o≤n≤τ_{−ϕ}o, ϕ≥0, and t is large enough that the flag is constant between a−ϕ/t and a+ϕ/t, then

```text
τ_{−ϕ}LS≤τ_{ta}F_{t}≤τ_{−M}LS∨τ_{ϕ}o
```

for some M ≥ϕ, by separating weights above and below a. Put G=τ_{ta}F_{t}, E=τ_{ϕ}o and D=τ_{−ϕ}LS. For B=n,o we have E≤B≤τ_{−ϕ}o. By purity τ_{−h}LS∩τ_{−ϕ}o=D for every h≥ϕ. The sandwich and modularity therefore give

```text
(B∩G)∨E=B∩(G∨E)=(B∩D)∨E.
```

Within the first pair the intersections with E are both G∩E. Within the second pair they are both D∩E=τ_{ϕ}LS. Thus adjoining E preserves the signed difference within each pair by modularity, even when these two common intersections differ. Consequently

```text
[n∩G:o∩G]=[n∩D:o∩D]=[n∩D:LS]=λ(S,n).
```

Indeed o∩D=LS and the cutoff stabilizes at ϕ. This pointwise argument uses only the two order bounds on n. For general n apply just this argument to n_{ϕ}= (n∩τ_{−ϕ}o) ∨τ_{ϕ}o, which need not have value zero. First let t→∞ at fixed ϕ, then let ϕ→∞. The sum of the two relative lengths between the replacement and n tends to zero by the tail axiom. It bounds the changes in both the integrand and the defining cutoff differences for λ, since intersection contracts relative length. This proves pointwise convergence off the jumps.

For domination choose K containing the absolute weights of y^{∘} in [0,K]. On [−K,K] the absolute integrand is bounded by rel(n,o) +rel(o,n). For t≥1 and a>K it is bounded by rel(τ_{a−K}o,n) since τ_{ta}F_{t}≤τ_{a−K}o. For a<−K use rel(n,τ_{a+K}o) by the reverse inclusion and equality of signed values. These tails are integrable by the definition of X_{ℓ}. The integrand is measurable as a difference of monotone signed values. Dominated convergence and translation of the level variable prove the first identity.

For the Lipschitz bound set l_{i}=λ(S_{i},n) −λ(S_{i−1},n). We claim ∑_{i}l_{i}^{2}/m_{i}≤ dist(n,o)^{2}. For a large cutoff M use the flag of intersections of τ_{−M}LS_{i} with n and with τ_{−u}o for fixed u∈ℝ, M>|u|. Compare both with the intersections with n∩τ_{−u}o. The losses to this common flag are nondecreasing in i, by monotonicity of relative length in its first variable. The difference of these losses at i tends to λ(S_{i},n) −uµ(S_{i}). Summing positive increments and then negative increments thus gives

```text
∑(l_{i}−um_{i})_{+}≤rel(n,τ_{−u}o), ∑(um_{i}−l_{i})_{+}≤rel(τ_{−u}o,n).
i i
```

Integrate the first over u>0 and the second over u<0, and double.

For two centered flags use the grid of their intersections. A cell has mass equal to the rectangular difference of intersection dimensions. It is nonnegative by modularity. Give it the interpolated weight (1−s)α_{i}+sα_{j}^{′} for 0≤s≤1, where α_{j}^{′} are the second weights. The flag of joins of cells above each threshold has these masses,

<!-- Source PDF page 151 -->

adding ties. Indeed the intersection at a cell meets the join of preceding cells in the sum of the two preceding intersections, since those cells are contained in S_{i−1}+S_{j}^{′}_{−1} and modularity gives the reverse bound there. Use an order respecting both indices. On each interval of fixed ordering the integral is the sum of weights times the successive λ increments. Its slope has absolute value at most dist(n,o) times the square root of the mass-weighted sum of (α_{i}−α_{j}^{′})^{2}, by Cauchy–Schwarz and the claim. Zero-mass cells do not change the flag. At crossings the tied increments telescope, giving continuity. The square root is exactly the distance of the two flags by the joint law. Translation of either flag leaves its integral unchanged since val(n) =0. This proves the Lipschitz bound. The formula for D_{ν} follows by finite summation. Finally β_{ℓ}(qz) =τ_{−q(R−z¯)}N by translating the weights. Apply the shift formula for λ and bound λ_{ℓ}(S,N) below by its defining expression at cutoff zero.

## 8.2 Matrix losses and sorting of steps

Put f(n) =nlog(2n) for integers n≥1, f(0)=0. Temporarily write χ(S,t) =χ^{ℚ}_{d}(S,t), also for an integral matrix, when it equals χ_{d}(S,t).

Lemma 8.3 (Composition and cuts). Let S be generated in i coordinates and let t have j rows. For composable rational matrices and q∈ℚ^{×},

```text
χ(S,qt)=χ(S,t)+µ(tS)log|q|,
χ(S,st)+χ(K_{st}(S),t)=χ(S,t)+χ(tS,s).
```

If |t_{ab}|≤N with N>0, then χ(S,t) ≤µ(tS) logN+2f(i+j). For an integral t and any finite prime set T disjoint from S_{ν},

```text
d_{ν}(S)−d_{ν}(K_{t}(S))−d_{ν}(tS)+∑δ_{ℓ}(t,S)logℓ≤χ(S,t).
ℓ∈T
```

The value χ adds under block sums and is unchanged by replacing a matrix by one agreeing on S. For a coordinate projection π out of i coordinates, χ(S,π) ≤ilog2≤f(i). For integral t and every n∈ℒ_{1} one has

```text
λ_{ℓ}(S,n)≤λ_{ℓ}(K_{t}(S),n)+λ_{ℓ}(tS,n)+δ_{ℓ}(t,S).
```

If t is integral and has an integral left inverse, its losses are zero and λ_{ℓ}(tS,n) =λ_{ℓ}(S,n).

Proof. All losses below are finite and summable with the indicated weights by the degree axiom, since kernels and images are generated. For an integer multiplier q≠0, insert qL(tS) between L(tS) and qtLS. The length added is v_{ℓ}(q)µ(tS) by the scalar law and purity. Sum over primes and use unique factorization. This also proves independence of the positive clearing denominator by passing to a common multiple, and then the rational scaling law.

For integral s,t, decompose the length between L(tS) and tLS by s. Their intersections with kers are L(K_{s}(tS)) and tL(K_{st}(S)), respectively, by the inverse-image law. The image length is the difference of the losses for st and s on S and tS. This yields the second identity after adding degrees, since tK_{st}(S) =K_{s}(tS). Clearing denominators preserves it by µ(tS) =µ(stS) +µ(K_{s}(tS)). The function χ depends only on the map on S. Indeed, after common clearing, the difference of two such matrices kills LS by the image law. Direct sums of maps add their χ’s, by the direct-sum laws and additivity of relative length.

For a coordinate projection π out of n coordinates, the cut axiom gives χ(S,π) ≤nlog2≤f(n), since the kernel is the zero extension of its complementary block. A rational matrix g injective on the full coordinate space and bounded entrywise by N >0 satisfies χ(S,g) ≤µ(S) logN+f(i+j) when it has j rows. Clear denominators and apply the injection inequality, using at most jlog(1+i) for the row cost. The empty domain gives zero. For general t≠ 0 take r=max|t_{ab}| and g= (t,rid) in vertical blocks. In the composition identity for t=πg, the restriction of g to K_{t}(S) is scalar r followed by a zero extension, contributing µ(K_{t}(S))logr. The injection bound here has row cost (i+j) log(1+i) ≤f(i+j). Adding the cut bound gives the claimed estimate. The zero map has χ=0.

For the corrected inequality put B_{a}(S) =n^{I}∩τ_{−a}LS. Then tB_{a}(S) ⊂B_{a}(tS), as integral matrices carry n^{I} into n^{J}, and B_{a}(S) ∩kert=B_{a}(K_{t}(S)). Decomposing [B_{a}(S) : LS] gives

```text
[B_{a}(S):LS]≤[B_{a}(K_{t}(S)):L(K_{t}(S))]+[B_{a}(tS):L(tS)]+δ_{ℓ}(t,S).
```

<!-- Source PDF page 152 -->

For an integral left inverse s, tLS =L(tS) since sL(tS) ≤LS and (ts−id)L(tS) =0 by the image law. Applying the inverse also gives equality of the corresponding B_{a} images. Pass to the limit and sum on S_{ν}, retaining the nonnegative losses on T in the remaining sum. This proves the assertion.

Proposition 8.4 (Box comparison, M2). M2 holds with C=96. The filtration y⊞z is finite generated on the same δ-grid with radius 2R, and the prime series of losses in M2 has finite sum. Under the same hypotheses one also has

```text
D_{ν}(y⊞z)≤D_{ν}(y)+D_{ν}(z)+96Rlog(2R/δ).
```

Proof. For generated one-coordinate spaces U,V , apply the integral shear (x,y) ↦→ (x+y,y) to U⊕V and cut on the first coordinate. The shear and its inverse are integral. The cut kernel in the other coordinate is U∩V and the image is U∨V . With η_{ℓ}=rel_{ℓ}(L_{ℓ}(U∨V ),L_{ℓ}U∨L_{ℓ}V ) this gives

```text
d(U)+d(V)+∑η_{ℓ}logℓ≤d(U∨V)+d(U∩V)+4,
ℓ
```

since the injection and cut costs total log3+3log2<4. The series is the loss sum for addition on U⊕V . The same inequality for d_{ν} holds with the series omitted. Indeed, apply the local cutoff inequality in Lemma 8.3 to addition. Its kernel is a split integral copy of U∩V , and λ adds on independent coordinate blocks by the direct-sum formula. Thus the increase on replacing d by d_{ν} on the left minus that on the right is at most the series.

We give the sorting argument to keep the number of binary comparisons logarithmic per input step. For two ascending chains U_{i},V_{j} starting at zero and ending at the same top, attach to a down-set of pairs (i,j) the join of U_{i}∩V_{j} over its cells. This rule takes unions to joins and intersections to meets, even for local submodules. To see the latter, take down-sets D,D^{′} and remove a maximal cell (i,j) of D∪D^{′} outside D∩D^{′}, say in D. Such a cell exists if D≠ D^{′}. All other cells lie below U_{i−1}+V_{j−1} in the sense that their submodules lie there. Thus U_{i}∩V_{j} meets their sum in

```text
(U_{i−1}∩V_{j})+(U_{i}∩V_{j−1}),
```

where boundary predecessors are zero. This follows by writing an element as u+v in the preceding sum and observing u∈V_{j}, v∈U_{i}. Both preceding intersections are in the reduced D. Modularity therefore leaves the meet with the image of D^{′} unchanged on removal. Induct on the union size, terminating at D=D^{′}.

Let r=⌊R/δ⌋≥1. The grid condition puts all weights in [−rδ,rδ]. Include the full step at −rδ and the zero steps above rδ when evaluating either flag. For (k−1)δ<c≤kδ the inner join at c is precisely the join over i+j≥k of the intersections at iδ,jδ. Indeed, round the two arguments up to the grid. Conversely, taking the first argument iδ leaves the second at most jδ. An index below −r may be increased to −r with unchanged step. This finite formula is constant up to the right endpoint of each cell, so left regularization preserves it. It proves the assertion about the grid and generation.

Omitting the two constant tails, sort the two decreasing lists of steps at iδ, −r<i≤r, by comparators (U,V ) ↦→ (U∨V,U∩V ). They can be padded with zeros to equal length n, the least power of two at least 2r. Reverse the second list, compare opposite positions in the resulting list of length 2n, put the larger outputs in the first half, and recurse separately in the halves. Indeed for each cell the input bits have their ones in a cyclic interval. If the interval has length at most n, the second half becomes zero and the first is its projection modulo n. For length at least n apply this observation to the complementary interval of zeros. This proves the sorting rule by induction, with nlog_{2}(2n) comparators. By the down-set rule every cell of weights iδ,jδ contributes i+j+2r ones, so the unpadded outputs are exactly the steps of y⊞z at kδ, −2r<k≤2r. The extra outputs are zero. The same Boolean computation applied at each place to the two lifted chains gives the joins of L_{ℓ}(y(iδ) ∩z(jδ)) for i+j≥k, using preservation of intersections. These joins realize the infimum in ϵ_{ℓ} throughout the cell ((k−1)δ,kδ]. Rounding both arguments gives indices with sum at least k, and each pair of indices with sum at least k is dominated by a term obtained by choosing the first argument iδ. Outside the cells both chains give the endpoint and no loss.

For each wire with global value U its local value U^{′} is contained in L_{ℓ}U. At a comparator the sum of the two deficiencies rel_{ℓ}(L_{ℓ}U,U^{′}) increases by precisely η_{ℓ}. Indeed the length from L_{ℓ}U⊕L_{ℓ}V to U^{′}⊕V^{′} splits by addition into the join and meet losses, and L_{ℓ}(U∩V ) =L_{ℓ}U∩L_{ℓ}V . Hence all these lengths are finite, starting at zero, and their final sum times δ is ϵ_{ℓ}(y,z). This proves summability and identifies the correction in the

<!-- Source PDF page 153 -->

sum of the binary inequalities. For d_{ν} simply sum the inequalities without the series. Multiply both sums by δ and use the integral expressions. Finally n<4r and log(2n) ≤3log(2r) give

```text
4δnlog_{2}(2n)≤96Rlog(2R/δ)
```

by log2≥1/2. The corrected estimate follows with the indicated sign, and the logarithm is positive so the M2 constant may increase.

## 8.3 Disjoint supports and the exponent three quarters

Proposition 8.5 (Separate groups of places, M3). M3 holds for C≥18·96+33.

Proof. We give the argument with explicit coordinate swaps. The map c is defined at 2, so B≥1. In particular a≥0. Replace the filtration and the local points simultaneously by their translates under g^{−1}. This preserves the grid, generation, norms and degree. It preserves the local integral by equivariance of L, the flow and relative length. The new stabilizers are G[I_{c(ℓ)}], and the size bounds are unchanged since the action fixes o. For any subset J of the B indices, retain in ν_{J} only primes in the support with color in J. On generated finite flags,

```text
−D_{νJ}(w)≤Ba‖w^{∘}‖.
```

Indeed D(w) ≥0 and Lemma 8.2 applies with the zero flag as second argument. On a grid of radius R, ‖w^{∘}‖≤R by the variance formula. If R=0 the assertion follows, and for a≤1 the bound BR is covered by the second term in M3 since log(2+RBa) ≥1/2.

Assume R≥1, a>1. For now take a mesh δ=1/N with N ≥1 integral and a scalar γ >0. Write C_{0}=96 and choose ε>0 satisfying

```text
ε≥(1)/(2)C_{0}Rlog(2R/δ)+(3)/(2)γRδ.
```

On the finite generated flags satisfying 𝒢_{δ,R} consider

```text
P_{J}(w)=−D_{νJ}(w)−(γ)/(2)‖w^{∘}‖^{2}.
```

This domain is nonempty and stable under G. Its supremum for each P_{J} is finite by the preceding bound. For two flags w,v in the domain there is a flag u there with

```text
P_{J}(u)≥(P_{J}(w)+P_{J}(v))/(2)+(γ)/(8)dist(w^{∘},v^{∘})^{2}−ε.
```

Indeed, halve the weights of w⊞v and round either all down or all up to the grid. The two results stay in range, with generated steps, and their D_{νJ} sum is D_{νJ} (w⊞v) since their two lists select the even and odd indices of the original list. Before rounding the centered squared norm is

```text
(1)/(2)(‖w^{∘}‖^{2}+‖v^{∘}‖^{2})−(1)/(4)dist(w^{∘},v^{∘})^{2}
```

by the joint law. Rounding moves the centered flag by at most δ (the variance of the change is at most δ^{2}), raising the squared norm by at most 2Rδ+δ^{2}≤3Rδ. Take the better of the two rounded values and apply

Proposition 8.4.

Choose w_{J} within ε of the supremum. For every test v, the last inequality gives

```text
P_{J}(v)≤P_{J}(w_{J})+4ε−(γ)/(4)dist(w_{J}^{∘},v^{∘})^{2}.
```

Write w for the full choice and w_{−i} for the choice omitting i. The difference of their two objectives is a-Lipschitz in centered distance by Lemma 8.2 and the size bound for color i. Apply the preceding inequality in both directions and add. With s=√ε/γ and t_{i}= dist(w^{∘},w_{−}^{∘}_{i}),

```text
t^{2}_{i} ≤(2a/γ)t_{i}+16s^{2}, t_{i}≤2a/γ+4s.
```

Any renaming h fixing the coordinates in ^{∪}_{j≠i}I_{j} preserves the objective omitting i. The same inequality therefore gives dist(w_{−}^{∘}_{i},hw_{−}^{∘}_{i}) ≤4s and dist(w^{∘},hw^{∘}) ≤4a/γ+12s.

<!-- Source PDF page 154 -->

For clarity, the squared distances of commuting involutions satisfy

```text
dist(x,hkx)^{2}≤dist(x,hx)^{2}+dist(x,kx)^{2}
```

for the finite flags at hand. Indeed apply the four-point inequality in the filtration calculation of Section 2 to the cycle x,hx,hkx,kx. The two diagonals have equal length since h^{2}=k^{2}=1 and the action is isometric. Opposite sides likewise have equal length, so division by two gives the displayed inequality.

Every step of w uses only finitely many coordinates, by induction on its generation, taking unions at binary operations. Include all those coordinates in ^{∪}_{i}I_{i} by adjoining any missing ones to the first block, keeping the blocks disjoint. For each enlarged block choose a disjoint fresh copy of identical alphabet sizes, all copies mutually disjoint. This is possible because the second index of Y is unrestricted. Exchange each block with its copy by an involution h_{i}. These involutions commute, and each fixes the original blocks of the other colors, even when its own block is empty. Their product h takes all generating expressions to disjoint coordinates. The product axiom in arity one gives µ(w(u) ∩ (hw)(v))=µ(w(u))µ(w(v)) for all levels, hence independence of the two centered weights. Applying the involution inequality repeatedly gives, with t=‖w^{∘}‖,

```text
2t^{2}=dist(w^{∘},hw^{∘})^{2}≤B(4a/γ+12s)^{2}, t≤√B(3a/γ+9s).
```

Finally put β=B^{3/4}, ρ=‖y^{∘}‖+a^{−1}, γ=2βa/ρ, N=⌈2Ba^{2}⌉, L_{0}=log(2+RBa), ε=(2C_{0}+3)RL_{0}. Then γ/N≤1 and 2RN≤6(RBa)^{2}≤(2+RBa)^{4}, so our error requirement holds. The original integral grid is on this mesh since ⌈⌈Nt⌉/N⌉=⌈t⌉. Comparing y to w gives

```text
−D_{ν}(y)≤(γ)/(2)ρ^{2}+ε+Bat.
```

Set X_{0}=βaρ and Y_{0}=β^{2}ε. The right side is at most

```text
X_{0}+Y_{0}+(3)/(2)X_{0}+9√X_{0}Y_{0}/2≤5X_{0}+7Y_{0},
```

using 9√X_{0}Y_{0}/2≤2X_{0}+(81/16)Y_{0}. Since 5β≤10β^{2}RL_{0} and 10+7(2C_{0}+3)≤18C_{0}+33, this proves M3.

## 8.4 Sections, jets and reduction

Write P_{e}=P_{e}(E) and s_{e}=µ(P_{e}), with s_{0}=0. Over either field of Definition 2.21 the one-coordinate mass is one. In a chart v the first 2R_{v} coefficients belong to the product

```text
2R∏v−1
U_{v}= z_{v}(R_{v}−j).
j=0
```

Later coefficients are unrestricted. A change of second row of the chart adds a multiple of the first form and scales the second by a nonzero scalar. The resulting triangular substitution and its inverse preserve the constraints because the spaces increase with j. Thus only the direction of the first form matters.

Lemma 8.6 (Distribution of evaluations). For every length e≥0 let the simultaneous coefficient map take the first 2R_{v} coefficients in each chart, padding missing entries with zeros. Then P_{e} is the inverse image of ∏_{v}U_{v}. For e≥2m the map is onto and its kernel consists of multiples of Q_{E} by forms of length e−2m.

Let w=E^{h}(p) with p≠0 over the field of the configuration. Then w satisfies ℐ_{m} and for 0≤j<2m,

```text
w(m−j)=ev_{p,j+1}H_{E,m−j}(j+1), µ(w(m−j))=s_{j+1}−s_{j}.
```

Moreover,

```text
∑ ∑2m
w¯= z¯_{v}, 2 s_{e}=‖w‖^{2}+(2m+1)w¯+m(m+1).
v e=1
```

For r_{j}=s_{j+1}−s_{j} one also has ∑_{0≤j<2m}(s_{j}−jr_{j}) =‖w‖^{2}−m^{2}. For p off-node the same assertions hold for E(p), replacing H_{E,m−j}(j+1) by P_{j+1}.

<!-- Source PDF page 155 -->

Proof. Zero coefficients satisfy every constraint, including at length zero. The remaining coefficients past the indicated range are free. This proves the inverse image description. The simultaneous map is surjective for e≥2m. On scalar forms the kernel consists of multiples of Q_{E} since the distinct linear factors are coprime in pairs. It has dimension e−2m, so the rank is 2m, also when e=2m. A scalar right inverse works for coefficients in the ambient vector space. By the relative image identity and the unit grid,

```text
s_{e}=e−2m+∑µ(U_{v})=e−m+∑z¯_{v} (e≥2m).
v v
```

Here µ(U_{v}) =R_{v}+z¯_{v} by summing the tails of an integral weight in [−R_{v},R_{v}].

At the levels m−j the length parameter of the evaluation calculation following Definition 2.21 is b=j+1. That calculation gives the grid, the formula at length b even at a node, and the dimension s_{b}−s_{b−1}. Off the nodes it gives the ordinary evaluation as well.

Write r_{j}=s_{j+1}−s_{j}. For an integral random weight W with the law of w, one has r_{j}=ℙ(W ≥m−j) and hence

```text
2∑m−1
r_{j}=m+w¯=s_{2m},
j=0
2∑m−1 2∑m−1
(s_{j}−jr_{j})= (2m−1−2j)r_{j}=‖w‖^{2}−m^{2}.
j=0 j=0
```

The last equality sums the differences of consecutive squares starting at −m. Since ∑^{2}_{e=1}^{m} s_{e}=∑_{j}(2m−j)r_{j}, these identities give the claimed formulas.

For a bounded integral configuration all the spaces just used at finite length are generated over ℚ, by finite products, matrix images, sums, intersections and inverse images. In particular the extended evaluation at a nonzero point is finite generated by Lemma 8.6. In the following bounds a nonempty family of unimodular matrices forces H≥1. If m=0 all radii vanish, all z_{v} are zero flags, P_{e}=⊤ and the evaluations at nonzero points are zero flags. The estimates with a factor m then have zero left side where applicable. This includes k=0, even if H=0.

Lemma 8.7 (Degree and specialization of section spaces). For a bounded integral configuration and any local data,

```text
d_{ν}(P_{e})≥−∑D_{ν}(z_{v})−90e^{2}log(2He) (e≥2m).
v
```

For m≥1 and 0≤e≤2m+1, there are δ_{P,e} ≥0 with ℒ((δ_{P,e})_{P} ) ≤U_{90}(E) +d(P_{e}) such that at every matching configuration

```text
r_{P}P_{e}⊂P_{e}(E^{′}), 0≤µ(P_{e}(E^{′}))−s_{e}≤δ_{P,e}.
```

Proof. Let t be the simultaneous coefficient map just used. Its entries are integral since g_{v}^{−1} is integral, and have size at most N=(2H)^{max(e−1,0)}, by expanding products of linear forms and bounding the sum of absolute coefficients. Assume m≥1 for this calculation. Write U=∏_{v}U_{v}, S=⊤_{e}⊕U, T=[t,−id]. Its kernel on S is the graph over P_{e}=t^{−1}U. For a finite prime set F disjoint from S_{ν}, Lemma 8.3 applied to T and then the first projection of this graph yields

```text
d_{ν}(P_{e}) ≥ −∑D_{ν}(z_{v})−d_{ν}(TS)+∑δ_{ℓ}(T,S)logℓ
v ℓ∈F
−2mlogN−3f(e+4m).
```

Indeed d_{ν}(U) =−∑_{v}D_{ν}(z_{v}) by the flag integral and direct sums. The graph projection is injective there and costs at most f(e+2m) by the cut bound. The 2m rows of T give µ(TS) ≤2m.

For m≤M and e≤3M the last two costs are at most 90M^{2}log(2HM). In fact 2mlogN≤6M^{2}log(2HM) and 3f(e+4m) ≤21Mlog(14M) ≤84M^{2}log(2HM) by 14M ≤(2HM)^{4}. For e≥2m take M =e, F =∅ and use TS=⊤. For m=0 the first bound follows directly from the zero-flag calculation and nonnegativity of log(2He) for natural H,e under our convention.

For e≤2m+1, take M=m, empty local support and arbitrary F . Use d(TS) ≤0 and put δ_{P,e}=δ_{P} (T,S). In the residue system the matching coefficient map is the reduction of t, and the constraint product is r_{P}U

<!-- Source PDF page 156 -->

by direct sums and permutations. Projection of the reduced graph is contained in the residue inverse image, or directly t^{¯}r_{P}P_{e}⊂r_{P}U by the image inclusion. By rank-nullity the dimension increase of the graph kernel is the loss of image dimension of T on r_{P}S. This loss is at most δ_{P,e} by the residue axiom, proving both assertions.

For two integral flags w,w^{′} of radius m and equal means in the same measured system, their joint weights W,W^{′} satisfy

```text
2∑m−1
dist(w^{′},w)^{2}≤2m𝔼|W^{′}−W|=4m rel(w^{′}(m−j),w(m−j)).
j=0
```

Here rel is the real one-sided dimension loss µ(S) −µ(S∩T ). Indeed the sum counts 𝔼(W^{′}−W )_{+}, and the two one-sided expectations agree. This directional form will be important for ordinary evaluation.

Proposition 8.8 (Good reduction, M6). Clause M6 holds for C≥90.

Proof. At a matching prime P set e_{P} = ∑^{2}_{j=1}^{m}(µ(P_{j}(E^{′}))−s_{j}). The match is unique since all its data are prescribed. At other primes put e_{P} = 0. By Lemma 8.7 and d(P_{j}) ≤ 0 these are nonnegative and ℒ(e) ≤2mU_{90}(E), with empty sums if m=0. The radii and the step dimensions of the input filtrations are unchanged by reduction, so the means agree. Subtraction of the second-moment formulas in Lemma 8.6 gives exactly 2e_{P} for the difference of the uncentered squared norms, independently of both nonzero evaluation points.

If p¯ is off-node then p is off-node over ℚ. For each 1≤j≤2m the image of r_{P}P_{j} by reduced evaluation lies both in ev_{p,j¯} P_{j}(E^{′}) and in r_{P} (ev_{p,j}P_{j}). The loss of the former relative to the latter is therefore at most µ(P_{j}(E^{′}))−s_{j}, by contraction under images. Sum and use the directional inequality. Only the off-node condition on the reduction was needed, with no primitivity hypothesis.

Proposition 8.9 (Evaluation at a node, M7). Clause M7 holds for C≥16·90+416.

Proof. For a generated space S and prescribed residue spaces S_{P}^{′} at matching primes, keep an error sequence η_{P} ≥0 and a bound B satisfying

```text
ℒ(η)≤B+d(S), d_{µ}(r_{P}S,S_{P}^{′})≤2η_{P} atmatches.
```

The first inequality is for all finite prime sets. Taking an integral image or the restricted kernel of a matrix t with i columns, j rows and entries bounded by N≥1 preserves this assertion if we add δ_{P} (t,S) to η_{P} and jlogN+2f(i+j) to B. For the degree part apply Lemma 8.3 with empty support and drop the nonpositive degree of the other space. For the distance part, both operations contract d_{µ} by the relative image identity and monotonicity under intersection. Between the operation on r_{P}S and the reduction of the operation, the image is contained in the reduced image and the kernel contains the reduced kernel. The latter inclusion follows by applying the image axiom to the kernel. Both discrepancies in dimension equal the image loss by rank-nullity and are at most δ_{P} (t,S). This proves the assertion by the triangle inequality. Direct sums add the bounds and errors, while adjoining a full block costs zero.

Primitivity makes p nonzero over ℚ and modulo every prime by Bézout’s identity. If m=0 take the zero sequence. Otherwise put M=m+1, L_{0}=log(2HM), and fix 0≤j<2m, b=j+1. By Lemma 8.7, P_{b} starts with bound 2U_{90}(E) and error δ_{P,b} (even U_{90}(E) suffices). The following operations produce the extended step at m−j on both sides.

(i) Take 2m+1 copies of P_{b} and map by the sum of the monomial shifts into length b+2m. The entries are

zero or one.

(ii) Take the inverse image under multiplication by Q_{E} from length b. Use the kernel of the difference with

the identity after adjoining a full length-b block, then project to that block. The coefficient bound is (2H)^{2m} for the difference and 1 for the projection.

(iii) Evaluate at p with entry bound exp(jh(p)).

<!-- Source PDF page 157 -->

The formula for H_{E,m−j}(b) and Lemma 8.6 justify the calculation even at a node. Each of the four matrices has sum of input and output lengths at most 4M^{2}. For the first it is b(2m+1)+b+2m≤4m^{2}+6m and for the others at most 10m. Thus f(i+j^{′}) ≤12M^{2}L_{0} for each row count j^{′}, using 8M^{2}≤(2HM)^{3}. The difference matrix has at most 4m rows, and the evaluation has one. The total bound for this step is therefore at most

```text
B_{∗}=(2m+1)2U_{90}(E)+104M^{2}L_{0}+2Mh(p).
```

Let η_{j,P} be its resulting errors. The degree cost of the flag is at most 2mB_{∗} by summing the negative degrees. Taking e_{P} =2∑_{j<2m}η_{j,P} gives ℒ(e) ≤4mB_{∗} by nonpositivity of the step degrees. Equal means follow from

Lemma 8.6. The preceding directional inequality, bounding each relative loss by d_{µ}, gives the required distance estimate. Finally, writing D_{0}=∑_{v}D(z_{v}) ≥0,

```text
4mB_{∗}≤M^{2(}16D_{0}+M^{2(}(16·90+416)L_{0}+8h(p)^{))}≤N_{C}(E,p).
```

Here m≤M, 2m+1≤2M, M≥1 and h(p) ≥0.

## 8.5 A local comparison on the identity chart

Proposition 8.10 (The identity chart, M8). Clause M8 holds for C≥90+96.

Proof. Assume (0,1) off-node and abbreviate evaluation at (u,1) by ev_{u}, with length given by its domain. Choose

```text
∑2m
η_{ℓ}= δ_{ℓ}(ev_{0},P_{e}).
e=1
```

At the origin evaluation is projection to the constant coefficient and its kernel on P_{e} is XP_{e−1}. Zero extension and reindexing give this kernel degree d(P_{e−1}). The cut inequality and d(ev_{0}P_{e}) ≤ 0 give Λ(ev_{0},P_{e}) ≤ d(P_{e−1}) −d(P_{e}) +elog2. For m≥1 telescope and apply Lemma 8.7 at 2m with empty local support, using its small-length bound −d(P_{2m}) ≤U_{90}(E). The extra sum is at most 4m^{2}log2≤96m^{2}log(2Hm). For m=0 the sequence is zero.

Fix u≠ 0 with (u,1) off-node and a prime ℓ, and put q=v_{ℓ}(u). Write z=z^{′}, R=R^{′}, n=2R, U_{i}=z(R−i) for i≥0 and

```text
N=τ_{qR}j_{ℓ}(qz), τ_{qi}LU_{i}⊂N, τ_{nq}o⊂N.
```

These inclusions follow from the join formula, including q=0 when N=o. For any global step S the local length formula implies

```text
λ(S,β_{ℓ}(qz))≥q(R−z¯)µ(S)−rel(LS,N).
```

In fact β_{ℓ}(qz) =τ_{−q(R−z¯)}N and the cutoff at zero gives the lower bound for λ(S,N) by monotonicity.

Take 1≤e≤2m, Γ=P_{e}, S= ev_{u}Γ, H=H_{E,m−e+1}, V =T_{n}(H), and r=s_{e}−s_{e−1}. The space V is stable under the truncated shift X, contains tr_{n}Γ, and has mass nr. Indeed the truncated images of H(l) increase with l by multiplication by Y . For l≥n the kernel is X^{n}H(l−n) by repeated division. Its image dimension is µH(l) −µH(l−n), the sum of n successive increments, each eventually r by saturation and stabilization in the evaluation calculation following Definition 2.21. Thus the truncations stabilize by strict dimension. Multiplication by X gives the asserted stability.

We claim

```text
⎛_{()}⎞
rel(LS,N)≤nδ_{ℓ}(ev_{0},Γ)+q^{⎝}µ(V)−µ V ∩∏U_{j}^{⎠}.
j<n
```

To compare evaluation at u with that at zero, let Y_{u}= ev_{u}LΓ and Y_{0}= ev_{0}LΓ. The joins of these two spaces with τ_{q}o coincide since the rows agree modulo u. By purity LS∩τ_{q}o=τ_{q}LS. The image masses for ev_{0}, ev_{u} are both r, so

```text
rel(LS,Y_{u}∨τ_{q}LS)=qr−rel(Y_{u},τ_{q}o)
=qr−rel(Y_{0},τ_{q}o)≤δ_{ℓ}(ev_{0},Γ).
```

The loss down to Y_{u}∨τ_{nq}LS is at most n times this amount. In the successive layers i=0,...,n−1, the loss is rel(τ_{iq}LS,Y_{u}∨τ_{(i+1)q}LS), bounded by the first one since τ_{iq}Y_{u}⊂Y_{u}. Modulo τ_{nq}o, Y_{u} is contained in ev_{u}LV by the truncation inclusion and the integral image axiom. It remains to bound rel(ev_{u}LV,N).

<!-- Source PDF page 158 -->

Let V_{i}=V ∩∏_{j<n}U_{i+j} for 0≤i≤n, so V_{n}=V . Then ev_{u}LV_{0}⊂N. The truncated shift takes V_{i+1} into V_{i}, and evaluation after shifting agrees with u ev_{u} modulo u^{n} on integral coefficients. Accordingly, with Z= ev^{−}_{u}^{1}N in the local system, τ_{q}LV_{i+1}⊂LV_{i}∨Z. The increment of rel(LV_{i},Z) is bounded by

```text
rel(LV_{i+1},LV_{i}∨τ_{q}LV_{i+1})=q^{(}µ(V_{i+1})−µ(V_{i})^{)},
```

since LV_{i}∩τ_{q}LV_{i+1}=τ_{q}LV_{i} by purity. Sum the increments and use the relative image identity to prove the claim. For n=0 the target N=o makes the claim immediate.

Combining the two bounds, the contribution at this length to the local integral of E(u,1) is at least

```text
⎛_{()} ⎞
q^{⎝}µ V ∩∏U_{j} −Rr−z¯r^{⎠}−2Rδ_{ℓ}(ev_{0},P_{e}).
j<n
```

Sum over e=1,...,2m. The integral defining 𝒥_{E}(z,R) is the sum of the first two terms in parentheses minus mz¯. Indeed the family is zero above the grid and full below it, with full truncation contribution µ(∏_{j<n}U_{j}) −R=z¯. On the 2m unit cells the subtraction on negative levels has integral mz¯. Since ∑_{e}r=m+∑_{v}z¯_{v}, Lemma 8.2 now gives M8, with no logarithm in the single-place inequality. This also covers the empty sum when m=0.

## 8.6 A Laurent row and the degree of a fiber

The next comparison keeps the dimension of the image in the coefficient of the logarithm. This is necessary for the cancellation of means.

Lemma 8.11 (Factorization and a Laurent row). Let t on S and t^{′} on S^{′} be rational matrices with the same image, with S,S^{′} generated in i,i^{′} coordinates. More generally, for a rational u with uS^{′}⊂tS, let K be the kernel of [t,u] on S⊕S^{′} and π_{2} the second projection. Then

```text
χ(S⊕S^{′},[t,u])=χ(S,t)−χ(K,π_{2}).
```

For the equal-image pair, if t^{′}=tg on S^{′}, gS^{′}⊂S and each entry of g has absolute value at most one, then

```text
χ(S^{′},t^{′})≤χ(S,t)+3f(i+i^{′}).
```

For z finite generated satisfying ℐ_{R}, R∈ℕ, and x∈ℚ, |x|≥1,

```text
χ(Z_{R}(z),t_{x})≤z¯log|x|+160R^{2}log(2R).
```

Proof. For the sum identity, start with integral maps. Then π_{2}K=S^{′} and π_{2}LK={v∈LS^{′} : uv∈tLS} by the kernel axiom. Its deficiency in LS^{′} is the length of (tLS+uLS^{′})/tLS. This proves the loss identity, and the degrees cancel since the projection kernel is the zero extension of K_{t}(S). For rational maps clear both by the same multiplier, using equality of the two image dimensions.

Take u=ctg on S^{′}, with c∈ℚ, |c|≥1 and g as in the statement. The rational automorphism

```text
(w,v)↦−→(w−gv,c^{−1}v)
```

takes K_{t}(S) ⊕S^{′} onto K and has entries bounded by one. Its χ on this domain is at most f(i+i^{′}) by the injection axiom after clearing denominators (row cost at most (i+i^{′}) log(1+i+i^{′})). Its restriction to K_{t}(S) ⊕0 is the identity. Composing with π_{2} therefore gives

```text
χ(S⊕S^{′},[t,u])≤χ(S,t)+µ(S^{′})log|c|+f(i+i^{′}).
```

For the factorization assertion put c=1, u=t^{′}, and use the identity with blocks reversed. The resulting projection cost is bounded by f(i+i^{′}) by the cut axiom. This even gives 2f(i+i^{′}).

For the Laurent assertion start at exponent −R, whose step is ⊤, with cost −Rlog|x|. Append exponents one at a time. Map the new step to the previous last coordinate by inclusion since the steps decrease. Its row coefficient is x times the preceding one. The displayed bound applies with c=x. The masses of all appended steps sum to R+z¯, so the logarithmic contribution is z¯log|x|. The errors total at most 2Rf(2R+1). This vanishes for R=0 and otherwise is bounded by 160R^{2}log(2R) since 2R+1≤3R and 6R≤(2R)^{3}.

<!-- Source PDF page 159 -->

Lemma 8.12 (Fiber comparison with assigned primes). Let E be bounded integral, p primitive and off-node, y=E(p), and let T_{v} be pairwise disjoint finite sets of primes disjoint from S_{ν}. Put u_{v}=u_{v}(p),

```text
l_{v}= ∑v_{ℓ}(u_{v})logℓ, B_{v}^{′} = ∑b_{ℓ}(y,β_{ℓ}(v_{ℓ}(u_{v})z_{v}))logℓ.
ℓ∈Tv ℓ∈Tv
```

Use either a_{v}=0 for all v and J=0, or, if g_{v0}=id and |p_{1}|<|p_{2}|, put x=p_{2}/p_{1}, a_{v}= 1_{v=v0}log|x| and J=Ψ_{m,Rv0} (y,z_{v0}; x). Then

```text
d_{ν}(P_{2m})+h(p)(‖y‖^{2}−m^{2})+(m+y¯)∑(R_{v}−z¯_{v})(l_{v}+a_{v})
∑ v
≤ B_{v}^{′}+J−D_{ν}(y)+200m^{2}log(2m).
v
```

Proof. If m=0 all terms vanish. For 0≤j<2m write Y_{j}=y(m−j), r_{j}=µ(Y_{j}) and t= ev_{p,j+1}. On P_{j+1} its image is Y_{j} and its kernel is L_{p}P_{j}, where in this proof L_{p} denotes multiplication by p_{2}X−p_{1}Y . This integral multiplication has an integral left inverse. Complete the primitive linear form to a unimodular pair, change coefficient coordinates in both degrees, then remove the initial zero coefficient. All these changes and their inverses are integral. Thus all local lengths of L_{p}P_{j} agree with those of P_{j} in the sense of Lemma 8.3.

There is also a rational left inverse with entries bounded by 1/max(|p_{1}|,|p_{2}|). For |p_{1}|≥|p_{2}| solve the coefficient relations b_{i}=p_{2}a_{i−1}−p_{1}a_{i} from i=0 upward with a_{−1}=0. The entries are −p^{−}_{1}^{1}(p_{2}/p_{1})^{l} for nonnegative l or zero. For |p_{2}|>|p_{1}| start at the other end with a_{j}=0 and solve downward, giving entries p^{−}_{2}^{1}(p_{1}/p_{2})^{l} or zero. Composing this inverse with L_{p} and using Lemma 8.3 gives

```text
d_{ν}(L_{p}P_{j})≤d_{ν}(P_{j})−s_{j}h(p)+2f(2j+1).
```

The empty source at j=0 satisfies this directly.

At ℓ∈T_{v} put q=v_{ℓ}(u_{v}). The coefficient change into chart v is integral with integral inverse. Evaluation of the ith coefficient there multiplies it by u^{i}_{v} times an integer. Consequently

```text
tL_{ℓ}P_{j+1}⊂N_{v}:=τ_{qRv}j_{ℓ}(qz_{v}),
```

because N_{v} contains τ_{qi}L_{ℓ}z_{v}(R_{v}−i) at every i. Thus the cutoff bound of Lemma 8.2 yields

```text
δ_{ℓ}(t,P_{j+1})≥q(R_{v}−z¯_{v})r_{j}−λ_{ℓ}(Y_{j},β_{ℓ}(qz_{v})).
```

This includes the case q=0. We may use all assigned losses in Lemma 8.3 since they are counted once and lie outside S_{ν}.

The entries of t are at most exp(jh(p)) in absolute value, so χ(P_{j+1},t) ≤jh(p)r_{j}+2f(j+2). In the distinguished case p_{1}≠0 by the identity chart and p_{2}≠ 0 by the strict inequality. Write z=z_{v0}, R=R_{v0}. Send coefficient i to the Laurent slot max(R−i,−R), multiplying it by x^{−max(i−2R,0)} and adding contributions in a common slot. The resulting matrix g has entries bounded by one, takes P_{j+1} into Z_{R}(z) by the identity constraint and satisfies

```text
t=p^{j}_{2}x^{−R}t_{x}g.
```

Since t_{x}Z_{R}(z) =⊤ by the first slot, its restriction to V_{j}=Z_{R}(z) ∩t^{−}_{x}^{1}Y_{j} maps onto Y_{j}. This space contains gP_{j+1} as the scalar factor is nonzero. The factorization estimate and scaling give in both cases

```text
χ(P_{j+1},t)≤jh(p)r_{j}+C_{j}+3f(4m+1),
```

where C_{j}=0 in the ordinary case, and in the distinguished case C_{j}=χ(V_{j},t_{x}) −Rr_{j}log|x|. In the latter estimate the sum of source arities is (j+1)+(2R+1)≤4m+1.

Insert these bounds in the corrected matrix inequality and sum over j. The degrees of the P_{j} telescope, the sum of d_{ν}(Y_{j}) is −D_{ν}(y), and the sums of the local λ terms give exactly the B_{v}^{′} by Lemma 8.2. By Lemma 8.6,

```text
∑r_{j}=m+y,¯ ∑(s_{j}−jr_{j})=‖y‖^{2}−m^{2},
∑j ∑j
C_{j}=J−(m+y¯) (R_{v}−z¯_{v})a_{v}.
j v
```

The last formula uses the integers m,m−1,...,1−m in the Laurent correction. Finally 2m·5f(4m+1)≤ 200m^{2}log(2m), since 4m+1≤5m and 10m≤(2m)^{4}. This proves the lemma.

<!-- Source PDF page 160 -->

Proposition 8.13 (Ordinary fiber, M4). Clause M4 holds for C≥8·90+200.

Proof. Take empty local support and all T_{v} empty in the ordinary case of Lemma 8.12. Since h(p) ≥0, discard h(p)‖y‖^{2} on the left. Insert Lemma 8.7 for e=2m. If m≥1, both log(2H) and log(2m) are at most log(2Hm). Thus 90(2m)^{2}log(4Hm) +200m^{2}log(2m) ≤920m^{2}log(2Hm). At m=0 the zero-flag calculation gives the result.

Proposition 8.14 (Equal radii and the distinguished row, M5). All three assertions of M5 hold for C ≥ 4·90+200+10.

Proof. The result is immediate for m=kR=0, as every term vanishes and Ψ_{0,R} is empty. Assume m>0, write y=E(p), L_{0}=log(2H), h=h(p) and u_{v}=u_{v}(p). For every prime dividing at least one u_{v}, assign it to an index of maximal valuation, breaking ties by the index order. This gives disjoint T_{v} outside S_{ν}. A common divisor of u_{v},u_{w} divides the determinant of the two first rows. Indeed it divides both entries of the determinant times p by the adjugate identity, and p is primitive. The determinant is nonzero by the configuration condition and has absolute value at most 2H^{2}. The log weight lost at v to w is thus at most 2L_{0}, since the entire power at v divides the determinant for each such prime. Hence

```text
0≤log|u_{v}|−l_{v}≤2kL_{0}, log|u_{v}|≤h+L_{0}.
```

The second inequality bounds the two summands in the linear form. By Lemma 8.2 the absolute contribution at a prime is bounded by its logarithmic valuation weight times ‖z_{v}^{∘}‖‖y^{∘}‖≤Rm. Thus

```text
∑B_{v}^{′} ≤∑B_{v}+2k^{3}R^{2}L_{0}, B_{v}≤h‖z_{v}^{∘}‖‖y^{∘}‖+kR^{2}L_{0}.
v v
```

This gives the individual upper bound in M5.

In the ordinary case set q_{v}^{′} =q_{v}. In the distinguished case replace q_{v}^{′}_{0} by zero. In either case l_{v}+a_{v}≥ h−q_{v}^{′} −2kL_{0} because at the distinguished index log|u_{v0}|+log|p_{2}/p_{1}| = h. Now ∑_{v}(R−z¯_{v}) = m−y¯, 0≤R−z¯_{v}≤2R and 0≤m+y¯≤2m. Therefore

```text
h(‖y‖^{2}−m^{2})+(m+y¯)∑(R−z¯_{v})(l_{v}+a_{v})
∑v
≥h‖y^{∘}‖^{2}−4kR^{2} q_{v}^{′} −8k^{3}R^{2}L_{0}.
v
```

Insert this in Lemma 8.12 and bound d_{ν}(P_{2m}) from below by Lemma 8.7. The remaining error is at most

```text
4·90m^{2}(L_{0}+log(2m))+200m^{2}log(2m)+10k^{3}R^{2}L_{0}≤W_{C}
```

since k≥1. This proves the ordinary and distinguished lower bounds, with all the B_{v} retained in both.

8.7 The four-point estimate

Proposition 8.15 (Four points, M9). M9 holds for C≥200+8·90+2·160+329.

Proof. Use the hypotheses of M9 and abbreviate

```text
r=R_{0}, s=R_{1}, m=3r+s, e=2m, n=2s,
y=z_{3}, x=c/a, L=logc.
```

In particular r,s≥1, c=a+b≥2, and x≥1. Let E_{0} consist of the first three charts, Γ=P_{e}(E_{0}) and P = P_{e}(E). Complete each first row to determinant one over ℤ. This is possible for the last row since gcd(c,a) =1, and for the first three choose second rows (0,1), (−1,0), (−1,0), respectively. Thus E_{0} has bound H=1, with the identity chart first. Changing these second rows preserves P_{e} at all lengths and all off-node evaluations by the triangular calculation above. An upper bound at the fourth point. Write M=m+∑^{3}_{v=0}z¯_{v} and W=s−y¯. At (1,−1) the four values are 1,−2,−1,a+c. Its height is zero and all values are nonzero. Apply Lemma 8.12 in the ordinary case with

<!-- Source PDF page 161 -->

only T_{3} nonempty, consisting of all prime divisors of a+c. These primes lie outside S_{ν}. Since M,W≥0 and c≤a+c≤2c, Lemma 8.2 gives

```text
d_{ν}(P)+MWL≤ −D_{ν}(y_{∗})+L‖y^{∘}‖‖y_{∗}^{∘}‖
+smlog2+200m^{2}log(2m).^{(A)}
```

The height of the chosen completion of the fourth row does not enter this estimate. Imposing the last condition. Set U_{j}=y(s−j) for 0≤j<n, U=∏_{j<n}U_{j}, α_{j}=1−µ(U_{j}) and I=∑_{j<n}jα_{j}. Then ∑_{j}α_{j}=W , 0≤W≤2s and 0≤I≤2s^{2} by 0≤α_{j}≤1. Take the first n coefficients of F (X+aY,cY ) for a length-e form F . Denote this integral matrix by t, so

```text
( )
t_{ji}=_{j}^{i} a^{i−j}c^{e−1−i} (i≥j), t_{ji}=0 (i<j).
```

Under the substitution the fourth linear form cX−aY becomes cX. The other row has nonzero Y coefficient. The triangular change of basis therefore gives P=Γ∩t^{−1}U. Also tΓ=⊤_{n} since the simultaneous coefficient map at length 2m is onto, so the three other jets can be set to zero.

Put S=Γ⊕U, T_{q}=[t,qid] for q∈ℚ_{>0}, K_{q}=K_{Tq}(S), and let π project to the first block. Write

```text
∆=∑δ_{ℓ}(T_{1},S)logℓ.
ℓ|abc
```

By the hypothesis on ν, these primes are outside its support. Apply Lemma 8.3 first to T_{1}, then to π on K_{1}, where it is injective with image P . For g=diag(id,qid) we have T_{1}g=T_{q}, gK_{q}=K_{1} and πg=π. The composition identity twice gives

```text
χ(S,T_{q})+χ(K_{q},π)=χ(S,T_{1})+χ(K_{1},π)+µ(U)logq.
```

Indeed the two terms χ(K_{q},g) cancel and χ(S,g) =µ(U) logq. The cut bound on π and d_{ν}(U) =−D_{ν}(y) now yield

```text
d_{ν}(P)≥d_{ν}(Γ)−D_{ν}(y)+∆−^{(}χ(S,T_{q})−µ(U)logq^{)}−f(e+n). (B)
```

Local contribution of the three collisions. Write u_{0}=a,u_{1}=b,u_{2}=c, A_{v}=r−z¯_{v} and B_{v}=B_{uv}(y,z_{v}) for v<3. We claim

```text
∆≥∑^{[}B_{v}+(A_{v}W−I)logu_{v}^{]}. (C)
v<3
```

Indeed the integers a,b,c are pairwise coprime. Fix ℓ|u_{v} and k=v_{ℓ}(u_{v}) >0. In the vth chart the first linear form after substitution has constant coefficient u_{v} at (0,1). The jth coefficient from the ith monomial in this chart is divisible by u^{max(}_{v}^{i−j,0)} because at most j of the i first factors can contribute X. Chart changes and their inverses are integral in the first three charts. The local input coefficient there belongs to L_{ℓ}z_{v}(r−i). Consequently the jth output of tL_{ℓ}Γ lies in

```text
N_{j}=τ_{k(r−j)}j_{ℓ}(kz_{v})=τ_{k(Av−j)}β_{ℓ}(kz_{v}).
```

In fact the join formula contains the summand τ_{k(i−j)}L_{ℓ}z_{v}(r−i), and any higher valuation only shrinks the image.

For a local lattice N and any step V , one has

```text
λ_{ℓ}(V,N)−val(N)≤rel_{ℓ}(o,N∨L_{ℓ}V).
```

To verify this set D_{h}=τ_{−h}L_{ℓ}V for h≥0. The signed difference [o∨D_{h} : N∨D_{h}] equals [N∩D_{h} : L_{ℓ}V]−val(N) by modularity and purity. It is bounded by rel_{ℓ}(o,N∨L_{ℓ}V ), since D_{h}⊃L_{ℓ}V . Let h tend to infinity. As T_{1}S=⊤_{n}, its loss is at least the sum of rel_{ℓ}(o,N_{j}∨L_{ℓ}U_{j}) by the coordinate inclusions. By the shift formula and the zero value of β_{ℓ}(kz_{v}) this sum is at least

```text
∑λ_{ℓ}(U_{j},β_{ℓ}(kz_{v}))+k∑α_{j}(A_{v}−j)=b_{ℓ}(y,β_{ℓ}(kz_{v}))+k(A_{v}W−I).
j<n j<n
```

<!-- Source PDF page 162 -->

Multiply by logℓ and sum over the three disjoint prime sets. This proves (C), including a possible empty prime set for u_{v}=1. The Laurent contribution at the real place. Put Z=Z_{r}(z_{0}), t_{x}= (x^{i})_{−r≤i≤r} and V_{j}=Z∩t^{−}_{x}^{1}U_{j}. Each row of t factors as c_{j}t_{x}g_{j}, where

$$
\begin{gathered}c_j=2^e c^{e-1-j}x^{j-r},\\ g_j:i\longmapsto\max(r-i,-r)\quad\text{with coefficient}\quad2^{-e}\binom{i}{j}x^{-\max(i-2r,0)}.\end{gathered}
$$

Here a column is sent to the indicated slot and a binomial coefficient with i<j is zero. The exponent in t_{x}g_{j} simplifies to r−i, so the factorization follows from x=c/a. Each entry of g_{j} is bounded by one since i<e and x≥1. Also g_{j}Γ⊂Z by the identity chart, the last slot used for i≥2r being full.

Choose q>0 rational at least as large as every absolute entry of every row c_{j}t_{x}. The map T_{q} on S factors through the direct sum of [c_{j}t_{x},qid] on Z⊕U_{j}, via (F, (u_{j})_{j}) ↦→((g_{j}F,u_{j}))_{j}. This matrix is bounded by one entrywise. Both outputs are full, as t_{x}Z=⊤ and tΓ=⊤_{n}. By Lemma 8.11 the comparison costs at most

```text
3f((2r+2)n+e+n).
```

For each individual row, the kernel on Z⊕U_{j} is the graph of −(c_{j}/q)t_{x} on V_{j}. The injection to this graph has entries bounded by one and costs at most 3f(4r+3) by the matrix estimate. The second projection of the graph composed with the injection is −(c_{j}/q)t_{x} on V_{j} and the injection on its kernel is just zero extension. Use the composition identity and the sum identity of Lemma 8.11. They give

```text
χ(Z⊕U_{j},[c_{j}t_{x},qid])≤α_{j}logc_{j}+µ(U_{j})logq
+χ(Z,t_{x})−χ(V_{j},t_{x})+3f(4r+3).
```

In detail, subtract the cost of the second projection on the kernel from χ(Z,c_{j}t_{x}). That projection has cost at least χ(V_{j},t_{x}) +µ(U_{j}) log(c_{j}/q) −3f(4r+3) since t_{x}V_{j}=U_{j}. Summing and applying Lemma 8.11 to χ(Z,t_{x}) now gives, with J_{x}=Ψ_{s,r}(y,z_{0}; x),

```text
χ(S,T_{q})−µ(U)logq≤^{(}elog2+(e−1)L^{)}W−IL
−(A_{0}W−I)logx−J_{x}+ℰ_{0}, (D)
ℰ_{0}=n^{(}160r^{2}log(2r)+3f(4r+3)^{)}+3f((2r+2)n+e+n).
```

Indeed the sum of χ(V_{j},t_{x}) is J_{x}+∑_{j}µ(U_{j})z¯_{0}logx by the n indices s−j. This accounts for the sign of the Laurent correction. Cancellation and constants. Subtract (D) from (C) in (B). After removing ∑_{v<3}B_{v}+J_{x}−ℰ_{0}, the remaining logarithmic contribution equals

$$
\big((1-W-M)W-2I\big)L-(A_1W-I)\log(c/b)-eW\log 2.
$$

Here logx=logc−loga and ∑_{v<3}A_{v}−e+1=1−W−M. Since c/b≤2, A_{1}≤2r, W≤2s and I≤2s^{2}, it is bounded below by −MWL−8s^{2}L−4s(m+r) log2. Combine with (A) to cancel MWL. By Lemma 8.7 for E_{0}, whose total radius is 3r≤m,

```text
d_{ν}(Γ)≥−∑D_{ν}(z_{v})−90(2m)^{2}log(4m).
v<3
```

Thus the terms to absorb besides 8s^{2}L are at most

```text
200m^{2}log(2m)+90(2m)^{2}_{(}log(4m)+ℰ_{0}+f_{)}(e+n)
+ sm+4s(m+r) log2.
```

Each argument e+n,4r+3,(2r+2)n+e+n of f is at most 8m^{2} using m=3r+s≥4. Hence each f is at most 32m^{2}log(2m) by 16m^{2}≤(2m)^{4}. Also log(4m) ≤2log(2m) and sm+4s(m+r) ≤9m^{2}. The total is at most

```text
(200+8·90+2·160+329)m^{3}log(2m), 329=6·32+3·32+32+9.
```

Increasing 8s^{2}L to 9s^{2}L is allowed since L>0. This proves M9 with the original, arbitrary invertible second rows.

<!-- Source PDF page 163 -->

Theorem 8.16 (Nine comparison estimates). For every arithmetic object A and every degree d on that object, M_{C}(A,d) holds whenever

```text
√
(3+4 𝔼Z_{1}^{4})π≤C, 16·90+416≤C.
```

In particular M_{2000}(A,d) holds.

Proof. The first inequality gives M1 by Proposition 8.1. For M2 through M9 respectively the sufficient lower bounds proved above are

```text
96, 1761, 920, 570, 90, 1856, 186, 1569.
```

Each is at most 16·90+416=1856, which also ensures C≥0. All enlargements multiply nonnegative quantities, including the radius-zero and empty terms already treated. For the standard normal density ϕ, ϕ^{′}(u) =−uϕ(u) and u^{j}ϕ(u) tends to zero at both ends for j=1,3. Integration by parts gives ∫u^{4}ϕ(u) du=3∫u^{2}ϕ(u) du=3. Hence (3+4√3)π≤(3+8)4=44≤2000, and 1856≤2000. No choice of construction of the pair has entered the proof.
