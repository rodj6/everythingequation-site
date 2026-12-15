<!-- Source PDF page 22 -->

## 3 Stage 1. The four-cycle obstruction and the spectral bridge

A pair of wires crossing a square carries two independent symbols from opposite corner to opposite corner. We allow a simulator to send symbols along the sides and to add its answers modulo integers. The sizes of the two side alphabets may vary between summands. This freedom matters when one expands a tensor power of a direct sum.

Definition 3.1 (Four-cycle approximation). Write [m] = {0,...,m−1}, allowing [0] = ∅. For N ∈ ℕ, x∈[2^{N}]^{4}, put D_{N} (x) = 1_{{x0=x2,x1=x3}}. A legal summand uses integers 0≤p≤N, h≥0 and four tables A_{i} : [2^{N}]×[2^{p}]×[2^{N−p}]→{−1,0,1}. It is

```text
T(x)=2^{−h} ∑ ∑ A_{0}(x_{0},a,c)A_{1}(x_{1},a,d)A_{2}(x_{2},b,d)A_{3}(x_{3},b,c).
a,b∈[2^{p}] c,d∈[2^{N−p}]
```

For J∈ℕ, θ∈ℝ and ε≥0, the assertion 𝒜(N,J,θ,ε) means that for some J legal summands with independent parameters and some Z : [2^{N}]^{4}→ℤ, ‖θD_{N}−∑_{j∈[J]}T_{j}−Z‖_{∞}≤ε.

<!-- Source PDF page 23 -->

## 3.1 Values of tensors and the order of approximation

Definition 3.2 (Positioned tensor, value and comparison). A tensor is a rational array T : ∏_{v∈V}A_{v}→ℚ with V and all A_{v} finite. Positions y : V →P in a set P give a positioned tensor (T ; y). We call T integral if its entries are integers. Restriction by rational matrices, one per leg, is the operation

```text
((⊗_{v}B_{v})T)(x)=∑T(z)∏B_{v}(x_{v},z_{v}).
z v
```

A sign matrix has entries 0,1,−1. Products S⊗T pair the alphabets at each leg and multiply entries. We use T^{⊗n} for the corresponding power, including the constant 1 on singleton alphabets at n=0. Regrouping along f : V →V^{′} gives (f_{∗}T)(z) =T((z_{f(v),v})_{v}) with each z_{w}∈∏_{v}A_{v}. Unused coordinates repeat slices. For nonzero tensors one may omit them by projection and restore them by repetition. Let d_{m} be the indicator that all legs, with alphabet [m], agree. Put d = d_{2}.

A real value Ψ on P assigns Ψ(T ; y) to each positioned tensor. It obeys the following laws.

(i) Ψ(0;y) =0.

(ii) For a nonzero restriction S of T , Ψ(S; y) ≤Ψ(T ; y).

(iii) For nonzero tensors on common legs, Ψ(S⊗T ; y) =Ψ(S; y) +Ψ(T ; y).

(iv) For T≠0 and y : V^{′}→P , Ψ(f_{∗}T ; y) =Ψ(T ; y∘f).

(v) If S,T,S+T are nonzero on the same alphabets, then Ψ(S+T ; y) ≤max{Ψ(S; y),Ψ(T ; y)}+Ψ(d; y).

(vi) Constant positions, including the empty assignment, give value zero.

Write g_{Ψ}(y) =Ψ(d; y)/log2 and d_{Ψ}(p,q) =g_{Ψ}((p,q)). A flat is a value on ℝ^{2} with d_{Ψ}(p,q) =‖p−q‖_{2}. Homogeneity means Ψ(T ; ty) =tΨ(T ; y) for all t≥0.

An onset class 𝒪 consists of real functions on ℝ. It contains the constants and admits majorants on C≥1 for finite maxima and for C↦→kf(kC) +kC whenever f∈𝒪, k≥1. We use all functions (𝒪_{∞}), or those bounded above by aC^{3} for some a on C≥1 (𝒪_{3}). Both satisfy the rules, the latter since ka(kC)^{3}+kC≤ (k^{4}a+k)C^{3}.

For tensors on common legs, S≼_{𝒪}T means that for every η>0 some n_{0}∈𝒪 works for all C≥1, n∈ℕ with n≥n_{0}(C) and θ∈ℝ. There must exist J ∈ℕ, J ≤e^{ηn}, sign matrices B_{jv}, integers h_{j} ≥0 and an integral array Z such that

```text
‖_{‖} ‖_{‖}
^{‖‖}_{‖}θS^{⊗n}− ∑2^{−hj}(⊗_{v}B_{jv})T^{⊗n}−Z^{‖‖}_{‖} ≤e^{−Cn}.
^{‖} j∈[J]^{‖}_{∞}
```

A value is 𝒪-monotone if this comparison between nonzero integral tensors implies Ψ(S; y) ≤Ψ(T ; y) at all positions. The strict four-point assertion for 𝒪 is existence of such a value on [4] with

```text
d_{02}+d_{13}>max{d_{01}+d_{23},d_{03}+d_{12}}, d_{ij}=d_{Ψ}(i,j).
```

Below, values can be pulled back along any map of position sets or multiplied by a nonnegative scalar. These operations and finite pointwise limits preserve the defining inequalities and 𝒪-monotonicity. In taking limits over arbitrary index sets one may use finite ordinals as leg sets and alphabets. Relabelling is an equivalence by restriction and regrouping, so all coordinates then belong to a set. A sum of different values need not satisfy the maximum inequality.

Lemma 3.3 (Elementary bounds). Write d=d_{Ψ} and g=g_{Ψ} locally. Values are nonnegative and unchanged by nonzero rational scaling. The function d is a pseudometric and Ψ(d_{m}; y) =g(y) logm for m≥1. A finite product of equality tensors on edges e= (a_{e},b_{e}), with alphabet sizes m_{e}≥1 and ends regrouped at their sites, has value ∑_{e}d(a_{e},b_{e}) logm_{e}. If suppT⊆∏_{v}B_{v} with B_{v} finite nonempty, then

```text
|Ψ(T;y)−Ψ(T;y^{′})|≤∑(log|B_{v}|)d(y_{v},y_{v}^{′}).
v
```

<!-- Source PDF page 24 -->

For k≥1 tensors on common legs and alphabets, Ψ(∑_{i}T_{i}; y) ≤max_{i}Ψ(T_{i}; y) +g(y) logk. The block sum ^{⊕}_{i}T_{i} on common legs allows different alphabets. Use their disjoint union at each leg and sum the blocks extended by zero, each supported where all tags equal its index. An empty family gives zero and with no legs this is addition of scalars. For k≥1,

```text
(_{⊕} )
maxΨ(T_{i};y)≤Ψ T_{i};y ≤maxΨ(T_{i};y)+g(y)logk.
^{i} i^{i}
```

On a fixed nonempty finite set of legs, give zero tensor weight zero and every other tensor weight exp(Ψ(T ; y)/G), where G>0 and G≥g(y). The weight is subadditive.

Proof. A nonzero product of vectors is equivalent by restriction to the unit, whose tensor square is itself up to relabelling. A nonzero entry restricts to a unit after rescaling one leg. The empty-leg case follows from the last law. The same argument gives invariance under nonzero rational scaling. Diagonals multiply their alphabet sizes under products, and increasing an alphabet can only increase their value. Compare the nth power for m with binary powers of exponents ⌊nlog_{2}m⌋ and ⌈nlog_{2}m⌉, then divide by n.

A leg supported on B_{v} can be moved from y_{v} to y_{v}^{′} by adjoining an equality tensor of size |B_{v}| between the two sites, matching the old index to its end of the wire and summing at the old site. This is a restriction after regrouping. Explicitly its contraction is ∑_{i∈Bv}T (...,i,...)1_{{i=xv}}. Coordinates outside the support are padded with zeros. Move one leg at a time and reverse the procedure. Applied to a two-leg equality this proves the triangle inequality, with symmetry from relabelling and zero self-distance from constant positions. More generally a product of equalities on edges e= (a,b) with nonempty alphabets of sizes m_{e} has value ∑_{e}d(a,b) logm_{e} by regrouping its separate ends.

A balanced binary addition of k tensors costs at most ⌈log_{2}k⌉Ψ(d; y), by padding with zeros. Expand the nth power into k^{n} terms, use this bound and divide by n to remove the ceiling. On nonempty legs each padded block is a restriction of the original tensor and the latter is recovered from the block sum by selecting its tag at every leg. With no legs all values vanish. Finally group the expansion by multiplicities r_{i} and discard zero summands. Within a group the weight of every term is ∏_{i}w_{i}^{ri}, with w_{i} its original weight. The sum bound multiplies this by at most ^{(}_{(r}^{n}_{i)}^{)g(y)/G}, hence by at most ^{(}_{(r}^{n}_{i)}^{)}. Combining groups costs a factor at most (n+1)^{k}. The total is bounded by (n+1)^{k}(∑_{i}w_{i})^{n}. Take nth roots and let n tend to infinity.

## 3.2 Calculus of comparison modulo integers

Lemma 3.4 (Composition and blocks). Fix 𝒪 and nonempty finite legs. Suppress 𝒪 from ≼. With integral right-hand sides, rational restriction implies comparison and comparisons compose. They persist under regrouping, tensoring with an integral tensor and taking fixed positive powers. In particular, if S≼T with T integral, every rational restriction of S compares to T , even for rational S.

For integral T the definition of S≼T is unchanged if one allows arbitrary real coefficients on the contractions and integer leg matrices with entries of absolute value at most exp(p(n)). Here p is a nonnegative polynomial fixed for each rate and pair of tensors, independently of C,n,θ. Moreover,

(i) S≼0 implies S=0.

(ii) If S_{i}≼T_{i} for a finite family, the S_{i} on the same alphabets and all T_{i} nonzero integral, then ∑_{i}S_{i}≼^{⊕}_{i}T_{i}.

(iii) For T≠0 integral, suppose for each η>0 some integers m≥1, 0≤j≤e^{ηm} satisfy S^{⊗m}≼ d_{j}⊗T^{⊗m}.

Then S≼T .

Proof. Here and below shrinking η by a fixed factor and increasing C to KC are allowed. We can also require n≥KC, or apply an onset condition at any integer k≥n/K with accuracy parameter KC, by majorizing the onset first by a nonnegative function and using the onset rules. Constants in such changes are independent of C,n,θ.

For the alternative convention the original contractions qualify with p=0. Conversely, expand each integer matrix into O(1+p(n)) signed binary digit matrices times integer powers of two. Distribute the products. The resulting contracted arrays are integral with entries at most max(1,‖T‖_{1})^{n}, so reduce each scalar modulo 1 and truncate its binary expansion. Starting with rate η/2 and error e^{−2Cn}, one can take

```text
L=⌈(2C+η+1+logmax(1,‖T‖_{1}))n/log2⌉
```

<!-- Source PDF page 25 -->

digits. For sufficiently large n≥C the total count, even after multiplication by L and the digit counts on all the fixed legs, is at most e^{ηn}. The truncation error is at most e^{ηn}2^{−L}max(1,‖T‖_{1})^{n}. This proves the convention and also allows fixed powers of n as extra factors in counts if we reserve positive slack in the rate. Clearing denominators on each leg of a fixed rational restriction and taking powers now proves its comparison. Multiplying the left tensor by d∈ℚ only replaces θ by θd^{n}.

For transitivity use a sign approximation of θS^{⊗n} by T^{⊗n}, and approximate each scalar multiple 2^{−hj}T^{⊗n} by U^{⊗n} before applying its sign matrices. The integral errors remain integral. If the intermediate alphabet product has size b_{0}≥1, the two errors together are bounded by (1+e^{ηn}b^{n}_{0})e^{−KCn}. Take K>2+η+logb_{0} and rates η/4 at each application. The composed matrices have entries at most b^{n}_{0} and the working convention applies. An empty intermediate alphabet gives zero. Now if U is a rational restriction of S and S≼T with T integral, take a positive integer d with dS integral. Absorb 1/d at one leg to realize U as a restriction of dS. Compose U≼dS with dS≼T .

Tensoring with R^{⊗n} multiplies the ordinary error by at most max(1,‖R‖_{∞})^{n}, and preserves the integral error when R is integral. Regroup by multiplying matrices within each new leg, fixing unused input coordinates and repeating unused outputs. For power k≥1 take length kn with rate η/k. For (i), at a nonzero entry repeated n times choose θ making the target 1/2 there. Error below 1/2 is impossible.

For (ii), clear a common denominator of the S_{i} on the left. First consider replacing one block T by S in the presence of an unchanged integral block R. We prove S⊕R≼T⊕R. For each 0≤k≤n obtain an approximation at length k of θS^{⊗k} with rate budget e^{ηn/4} and error e^{−KCn}. For k≥n/b use the original comparison at parameter bKC, taking a fixed integer b large enough. For k<n/b expand entrywise, using a fixed nonzero entry of T^{⊗k} and arbitrary scalar coefficients. This uses at most max(1,∏_{v}|A_{v}(S)|)^{k}≤e^{ηn/4} terms for suitable b. At k=0 use a scalar times the unit.

Tensor each term with the identity on the other n−k copies of R. In (T⊕R)^{⊗n} the input at each leg carries a word of block tags. Use the matrices just constructed on every word with k first-block tags, reading each kind of tag in its original order. Keep the output tags equal to the input tags, and put zero on the other blocks. Thus one block-diagonal matrix per leg implements all ^{(n}_{k}^{)} placements at once. At any output entry at most one word contributes. Summing over k costs n+1 and the error is at most e^{−KCn}max(1,‖R‖_{∞})^{n}. Choosing K large and using the working convention proves the replacement. Replace the blocks in turn, then fold all output blocks together by the matrices that forget the tags. The empty sum is zero.

For (iii), choose m,j using rate η/4 and write n=ml+r, 0≤r<m. If S≠0, (i) gives j≥1. Approximate the length-l power of the displayed comparison with rate η/4 at parameter KC, K≥2m, requiring l≥n/(2m). Expanding the diagonal costs j^{l} terms. For the last r coordinates partition the output by its last r symbols, using a fixed nonzero entry t of T^{⊗r}. Set the multiplier separately on each piece to θS^{⊗r}(x)/t, then multiply by t by selecting that entry. This preserves integral errors. The number of pieces and |t| are bounded independently of n. Taking K>2m and increasing the constant onset absorbs both losses.

Lemma 3.5 (Multiplicative selection). On tensors with fixed finite nonempty leg set V , consider nonnegative functions f vanishing at zero, subadditive on each array space and monotone for rational restrictions. Impose also any set of conditions

```text
af(S⊗W)≤bf(T⊗W) foreverytensorW,
```

with fixed nonnegative a,b. If a function of this kind with f(1)=1 exists, so does a multiplicative one. For a multiplicative choice f and any G>0,

```text
Ψ(T;y)=Glogf(y_{∗}T) (T≠0), Ψ(0;y)=0
```

defines a tensor value on V . Conditions imposing comparison on nonzero integral tensors imply 𝒪-monotonicity of this value.

Proof. For U≠ 0, f(1)≤f(U) ≤|suppU|f(1) by selecting an entry and by expanding into individual entries. Hence the normalized family is compact by the product theorem and the closed defining conditions. The unnormalized cone is stable under translation f ↦→ f(R⊗−), since multiplying restrictions by identities preserves restriction, and permutation or reassociation of factors gives equivalent tensors.

Fix R and λ>0. Starting with a normalized f, put f_{j}(W ) =λ^{−j}f(R^{⊗j}⊗W ) and H_{n}=∑^{n}_{j=0}^{−1}f_{j}. Then

```text
H_{n}(R⊗W)−λH_{n}(W)=λ(f_{n}(W)−f_{0}(W)).
```

<!-- Source PDF page 26 -->

If H_{n}(1) is unbounded, a cluster point after normalization satisfies f^{′}(R⊗W ) ≥λf^{′}(W ) for all W . If bounded, f_{n}(1)→0, so f_{n}(W ) →0 by the support bound and the opposite inequality holds at a cluster point. Either chosen inequality defines another translation-stable closed cone. Thus for any finite list of pairs (R,λ) one can impose one of the two inequalities for each pair. By compactness the closed unions of the two alternatives meet for all pairs at once. Taking W =1 fixes the direction for λ≠ f^{′}(R), and approaching f^{′}(R) gives multiplicativity, including R=0.

Regrouping twice or regrouping a product only changes unused coordinates and the order of local variables. A restriction regroups by tensoring the matrices in each fibre. These facts give the product, restriction and regrouping laws for the logarithm. A tensor situated at one site is a product of vectors after regrouping. For the sum law expand the nth power of S+T . All terms with j copies of S are permutations of the same tensor product. Their sum is a restriction of that product times d_{2}n, since a common binary word chooses the permutation and unwanted words can be killed. Regrouping and subadditivity give

```text
f(y_{∗}(S+T))^{n}≤(n+1)f(y_{∗}d)^{n}max{f(y_{∗}S),f(y_{∗}T)}^{n}.
```

Taking roots proves the claim. Comparisons regroup by Lemma 3.4, and the empty leg set gives zero value directly.

Proposition 3.6 (Spectral comparison). For finite nonempty V , rational S and nonzero integral T on V ,

```text
S≼_{𝒪}T ⇐⇒ Ψ(S;id_{V})≤Ψ(T;id_{V}) forevery𝒪-monotonevalueonV.
```

Proof. The forward implication follows by clearing a denominator on the left or by nonnegativity if S=0. For the reverse implication define

```text
ν_{B}(U)=min{j∈ℕ:U≼d_{j}⊗B}
```

for nonzero integral B. Finiteness follows by selecting one entry of B and using the diagonal to sum the entries of U separately. The calculus gives restriction monotonicity, subadditivity by block addition, and vanishing precisely at zero. It also gives ν_{B}(U⊗W ) ≤ν_{B}(U^{′}⊗W ) if U≼U^{′} are integral. To see this for rational W , clear its denominator, use tensoring and transitivity, then undo the scalar on the left.

If comparison fails, Lemma 3.4(iii) supplies λ>1 with ν_{T}⊗m(S^{⊗m}) >λ^{m} for all m≥1. Put f_{m}(W ) = λ^{−m}ν_{T}⊗m(S^{⊗m}⊗W ). Tensoring a witness by T gives λf_{m+1}(T⊗W ) ≤f_{m}(S⊗W ). Sum for 0≤m<n, add f_{n} on the right, then normalize by ∑^{n}_{m=0}f_{m}(1)≥n. At a cluster point the initial boundary λf_{0}(T⊗W ) disappears. We obtain λf(T⊗W ) ≤f(S⊗W ) simultaneously with every translated comparison inequality. By

Lemma 3.5 these hold for a normalized multiplicative function. Since f(T ) ≥1, its logarithmic value strictly separates S from T , as required.

## 3.3 Adjoining interpolating positions

Lemma 3.7 (Extension dominated by averages). Let P be nonempty and let Ψ be a tensor value on P . Take finitely many maps σ_{i} : P⊔Z→P fixing P , with weights w_{i}≥0 of sum one. There is a value Ψ̃ on P⊔Z extending Ψ, such that for every (T ; y)

```text
Ψ(̃ T;y)≤∑w_{i}Ψ(T;σ_{i}∘y).
i
```

If Ψ is 𝒪-monotone the extension can be chosen 𝒪-monotone for that same class.

Proof. First take P,Z finite, write ι : P↪→P⊔Z and fix G>g_{Ψ}(id_{P} ), G>0. Define multiplicative weights

```text
( ∑ )
ϕ(B)=e^{Ψ(B;idP)/G}, u(U)=exp G^{−1} w_{i}Ψ(U;σ_{i})
i
```

on nonzero tensors on P and on P⊔Z, respectively, and assign zero weight to zero. Thus u(ι_{∗}B) =ϕ(B). We first prove the cost bound

```text
∑k ∑k
ι_{∗}B≼ U_{j} =⇒ ϕ(B)≤ u(U_{j}) (3.1)
j=1 j=1
```

<!-- Source PDF page 27 -->

for nonzero integral B,U_{j} and 𝒪-monotone Ψ. For an arbitrary value the same assertion is needed only with rational restriction in place of ≼. In that case contract each new leg by a functional retrieving B after the restriction. For each summand its contracted tensor is a restriction of (σ_{i})_{∗}U_{j} for every i, since the functional can be applied at the receiving site. The old leg matrices can also be applied there. Thus each contracted summand has weight at most u(U_{j}) and Lemma 3.3 applies.

For comparison modulo integers a different argument is needed. Write m_{j}=Glogu(U_{j}) and Λ=∑_{j}u(U_{j}). The case k=0 is impossible by Lemma 3.4(i). Fix an integer L≥1. In the expansion of (∑U_{j})^{⊗nL} group words by b_{j}=⌊r_{j}/n⌋, where r_{j} counts the occurrences of j. Use every b∈{0,...,L}^{k}, including empty groups. Each word in group b has weight at least ∏_{j}u(U_{j})^{nbj} since u(U_{j}) ≥1. Hence its group has at most N_{b}^{n} words, with

```text
[_{[} ]_{]}
N_{b}=^{[[}2Λ^{L}/∏u(U_{j})^{bj]]}.
j
```

Indeed the sum of the word weights is Λ^{nL}, and for any nonempty group the expression inside the floor is at least two. For each b choose a map σ_{i(b)} at which the value of V_{b}=^{⊗}_{j}U_{j}^{⊗(bj+1)} is at most its average ∑_{j}(b_{j}+1)m_{j}. Put

```text
R=^{⊕(}d_{Nb}⊗(σ_{i(b)})_{∗}V_{b}^{)}
b:N_{b}>0
```

on the old sites. This is nonzero integral, since b=0 contributes.

We claim B^{⊗L}≼R. Apply the given comparison at length nL, fixing the unused new output indices and retaining the old output indices of B. In each resulting sign contraction expand the input into the word groups. For a fixed group, move the new legs to their assigned old sites after fixing those outputs. Each moved row of the sign matrix now depends only on the local input, so it can be multiplied into the matrix at the receiving site. Each word is obtained from n copies of V_{b} by permuting the inputs and fixing the surplus n(b_{j}+1)−r_{j} copies of U_{j} at chosen nonzero entries. To avoid fractions inside the local matrices, fix an entry t_{j}≠0 of each U_{j}. The fixing contributes ∏_{j}t^{n}_{j}^{(bj+1)−rj} . Within this group multiply one local matrix for that word by ∏_{j}t^{r}_{j}^{j} and divide the external coefficient by ∏_{j}t_{j}^{n(bj+1)}, independent of the word. Use a separate common tag of d_{Nb}n for each word, setting unused tags to zero. These are integer matrices of size in absolute value at most max_{j}(1,|t_{j}|)^{nL}. They act on the constant-b block of R^{⊗n}, with the other blocks suppressed. The cost is one contraction per group per original term and no change to the integral or ordinary error. Use rate η/(2L) before expansion and the working convention of Lemma 3.4 afterwards. This proves the claim for this fixed L with an allowed onset.

By monotonicity and Lemma 3.3,

```text
LΨ(B;id_{P})≤Ψ(R;id_{P})≤LGlogΛ+Glog2+∑m_{j}+g_{Ψ}(id_{P})klog(L+1).
j
```

Indeed for N_{b}>0 use g_{Ψ}(id_{P} ) logN_{b}≤GlogN_{b} and cancel ∑b_{j}m_{j}. Let L→∞ to get (3.1).

For either version write ⊑ for the relation being used. Define f(U) as the infimum of

```text
∑ ∑
(_{j}u(U_{j}))/(ϕ(B)) over (ι_{∗}B)⊗U⊑ U_{j}, B≠0, B,U_{j} integral.
j
```

The empty sum is allowed. We have f(1)=1 by (3.1) and f(U) ≤u(U) by clearing a denominator, since both relations permit rational scaling on the left. In particular f(0)=0. Restriction on the left preserves a witness. For subadditivity put two witnesses over a common B by tensoring each with the other’s old factor. The quotients do not change. Use block addition, taking the block sum of the two right sides as the sum of the separately padded U_{j}. A zero right side can be dropped because its left side is zero. For ordinary restriction block addition follows by concatenating the matrices at each leg. Also

```text
f(W⊗U)≤u(W)f(U), f((ι_{∗}B)⊗U)=ϕ(B)f(U).
```

The inequality follows by tensoring with an integral multiple of W , and the reverse inequality for an old factor follows by absorbing it into the denominator witness. Nonzero rational rescaling does not change either side.

<!-- Source PDF page 28 -->

In the comparison version only, take integral S≼S^{′} and rational W . Given a witness with old factor B for S^{′}⊗W , choose an integer d>0 making dW integral. Tensor the comparison by (ι_{∗}B) ⊗dW and multiply the left side of the witness by d. The intermediate tensor is integral, so Lemma 3.4 permits composition. Rescaling the left side by 1/d gives a witness with exactly the same quotient for S⊗W . Taking infima proves f(S⊗W ) ≤f(S^{′}⊗W ). All displayed bounds are conditions of Lemma 3.5, so they hold for some multiplicative choice. Taking its logarithm times G gives the desired extension.

For arbitrary sets, work over finite old and new subsets, including a fixed old point and the images of the chosen new points under each σ_{i}. Extend these finite answers to the indexing set by sending unlisted points to the fixed old point. Take an ultralimit containing every tail of the directed set of such finite subsets. Each coordinate is eventually bounded by its proposed upper bound and zero below. All equalities and inequalities pass to the limit.

Proposition 3.8 (Segments and convexity). A tensor value on a nonempty set extends to one whose pseudo-metric is geodesic, retaining 𝒪-monotonicity when specified. In any such extension segments are unique up to distance zero. For every tensor, evaluation is convex under simultaneous constant-speed motion of its positions along segments.

Proof. For every ordered pair a,b adjoin one position for each r∈[0,1]. For a finite list of these positions use a common uniform threshold ω∈[0,1), sending the new position to b when ω<r and to a otherwise. The finitely many parameters partition [0,1) into intervals on which the choices are constant. Apply Lemma 3.7 with their lengths as weights. The bounds rd(a,b) and (1−r)d(a,b) on the distances to the endpoints are exact by the triangle inequality. For the same endpoints and parameters s,t, the expected distance of the choices is |s−t|d(a,b). This upper bound too is exact by the difference of the distances to a.

To adjoin all positions simultaneously, direct the finite lists by inclusion of their sets of positions. Extend each answer by sending omitted positions to a fixed old point and take an ultralimit containing every tail. Each evaluation is eventually bounded by the average over the finitely many thresholds relevant to that evaluation. The distance identities, the original evaluations and any specified monotonicity persist. Iterate countably and take the union. Every finite assignment occurs at some level, and each pair has a full constant-speed segment at the next.

We prove uniqueness before deducing convexity. Write distances as d(a,b). Suppose a,b,b^{′},c and a,e,e^{′},c each lie in that order on shortest paths, and d(b,b^{′}) =d(e,e^{′}) =h. We claim

```text
2d(b,e)≤d(b^{′},e)+d(b,e^{′}).
```

For h=0 this is equality. Exchange the two paths if needed to have d(b^{′},e) ≤d(b,e^{′}). Let 0≤v≤m be integers, Y =[2^{m}], r=2^{m−v} and X the multisets of size r in Y . Write l=log_{2}|X|. With A,C∈X, i,j∈Y , use the identity

```text
∑
^{1}A=C^{1}i=j^{=1}A+i=C+j^{#}i^{(A+i)−1}A=B+j^{1}C=B+i^{#}i^{C.}
|B|=r−1
```

Here + inserts an element and #_{i} counts multiplicity. When A+i=C+j the subtracted multiplicity is #_{i}C, zero if i cannot be removed. The difference is 1_{i=j}. Otherwise both terms vanish. The first term factors through multisets of size r+1 across (A,i) | (C,j) and the second through those of size r−1 across (A,j) | (C,i). By the successive ratios of ^{(2m+}_{r}^{r−1)}, the ranks are at most 2^{l+v+1} and 2^{l−v}, respectively.

Place (A,i,C,j) at (a,b,c,e) and temporarily measure value in units of log2. Move the first pair of the first cut to b, the second to b^{′}. A matrix of rankR>0 between two sites is a restriction of the equality of size R by rank factorization. This bounds the first term by ld(a,c) +md(b^{′},e) + (v+1)h, using the first shortest path. Using e,e^{′} for the other cut gives ld(a,c) +md(b,e^{′}) −vh. Both terms are nonzero over ℚ. After cancelling ld(a,c), the sum law yields

```text
md(b,e)≤g_{Ψ}((a,b,c,e))+max{md(b^{′},e)+(v+1)h, md(b,e^{′})−vh}.
```

Take v=⌊m(d(b,e^{′}) −d(b^{′},e))/(2h)⌋, allowed by the triangle inequality. Division by m and passage to the limit prove the claim.

If two points divide [a,c] in the same ratio, their common remaining length to c is ρ. Subdivide the two remaining segments into M≥1 equal pieces from c, and let D_{ij} be the distance between their ith and jth points. On the axes D_{ij}=|i−j|ρ/M. Else the claim gives 2D_{ij}≤D_{i−1,j}+D_{i,j−1}. Squaring and using the

<!-- Source PDF page 29 -->

mean of the two squares gives by induction D_{ij}^{2} ≤ (ρ/M)^{2}((i−j)^{2}+i+j), since the right side is the mean of its two predecessors. Thus D_{MM}^{2} ≤2ρ^{2}/M. Finally use Lemma 3.7 with two choices of entire position lists and probabilities 1−r,r. Enlarge this new space to a geodesic one by the construction above. The old and new division points still divide the same distances in the same ratio, so the uniqueness just proved places them at distance zero. Evaluation is unchanged by such moves. This proves convexity, in particular convexity of distances between moving points.
