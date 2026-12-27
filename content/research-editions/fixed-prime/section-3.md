<!-- Source PDF page 8 -->

## 3 The adelic comparison for a prescribed functional

Theorem 2.2 compares approximations over Q. Two issues arise in passing to the adelic comparison of OpenAI

[6, Theorem A.1]. A letter read at several sites must earn its full contribution at infinity even when the approximant destroys every equality among its occurrences. Also, extending the coefficients can introduce several conjugate geometric values. A trace that keeps only the largest value might lose the drop required for an approximation. We handle the first issue on a rational exterior tensor and the second with extra tensor factors inside a single trace.

3.1 Geometry and the statement

For nonempty finite S write

```text
∑^{d} ⊗^{{}_{wlog}∑_{e}ai/w_{w>0,}
D_{S}(d)= e_{j}, soft_{w}(a_{i})=^{i}
j=1x∈S^{maxiaiw=0.}
```

Here d is a positive integer, e_{j} are coordinate vectors, and a value −∞ contributes nothing. The value on an empty list is −∞. The tensor D_{S}(d) is a shared label. A direct sum on S places the summands in separate coordinate blocks at each site of S, padding with one-dimensional factors first. The set must include every nontrivial site of each summand. A point map is one matrix on the grouped legs of one site, acting by the identity elsewhere. A restriction applies point maps at the various sites.

<!-- Source PDF page 9 -->

Definition 3.1 (Geometric hypotheses). In addition to the laws preceding (2.1), including (2.1) itself, require that H on Q be nonincreasing under rational point maps, homogeneous of degree one in the placement under positive common dilations, and satisfy

```text
H(D_{S}(d))=G(S)logd.
```

We use these hypotheses on all finite formats and plane placements.

These are the homogeneous flats of Alpöge, Anonymous and Claude [1] in the notation of [13, Definition 3.2], with zero assigned −∞ here. Indeed, on setting the value of the zero tensor back to 0, the binary sum axiom follows from (2.1) and the binary label. Multiple equal legs at the same site of a label can be fused or duplicated by point maps. Regrouping with unused indices in the convention of [13] only repeats slices and admits a projection back. The wire D_{{x,y}}(2) gives the required Euclidean distance. Homogeneity at dilation zero follows from the width-zero convention. Conversely [13, Lemmas 3.3 and 5.5] give the soft bound, the scalar laws and all the label values for a homogeneous flat. In particular the distinguished member of [13, Theorem 4.12] has this geometry. No arithmetic minimality is imposed in Definition 3.1.

We use joint convexity in all leg positions, which follows from [13, Proposition 3.8] along Euclidean segments. Together with homogeneity it implies subadditivity in the placement, hence translation invariance by adding and subtracting a constant placement. Moving a leg of dimension r from x to y costs at most ‖x−y‖logr. Tensor with the wire D_{{x,y}}(r) and contract the two indices at x by equality. Reversing the move gives continuity even at collisions. Finally for u_{θ}=(cosθ,sinθ) and a standard planar Gaussian g,

```text
∫ 2π √
G(S)=(1)/(2)_{0} max_{x∈S}⟨x,u_{θ}⟩dθ= 2πEmax_{x∈S}⟨x,g⟩.
```

The integral without the half gives perimeter by integrating on the successive normal arcs of the vertices, using the primitive (sinθ,−cosθ) and collecting the two endpoint terms of each edge. On a segment it gives twice the length. The second identity uses the uniform direction and independent mean radius √π/2. This proves Minkowski additivity and agrees with [6, §A1].

Fix an algebraic closure Q. For any number field K⊂ Q, use absolute values extending the rational ones, one representative per complex pair, and weights

```text
n^{K}_{v} =([K_{v}:Q_{p}])/([K:Q]) (v|p, Q_{∞}=R).
```

Thus complex absolute values are unsquared and a complex place has local degree two. The weights sum to one over each rational place. Write n_{v}=n^{K}_{v} when clear. Use the coefficient norm F_{v} of §2 also over K_{v}, with the Euclidean norm at every infinite place, and the corresponding induced operator norm. We use c^{K}_{v} for (2.2) with geometric value h on K and with all subtractions over K. Lemma 2.1 on common lengths and the three identities for residuals carry over by the same word estimates. In partial sums we include all infinite places and the places of nonintegrality of the tensor under test.

For a linear operation L from one placed format to another, a uniform bound a for its increase in h means h((L⊗1)X) ≤h(X) +a for every input with arbitrary additional legs, at any sites. The operation may mix different sites. The input can be correlated across all the legs.

Definition 3.2 (Comparison at price λ>0). We specify the following laws, using the four clauses of [6,

Theorem A.1] for totally imaginary K. At each v take a translation-invariant Radon probability law µ_{K,v,λ} on functions P_{v} of placed tensors over K_{v}, with the topology of pointwise convergence. Individual requirements hold throughout the support. All functions respect regrouping and trivial legs and are finite off zero, with value −∞ at zero.

(i) The geometry h over K is invariant under nonzero scaling, positively homogeneous of degree one in

placements, additive on products and nonincreasing under restrictions. Its direct sum on S uses soft_{G(S)}.

(ii) Each P_{v} is additive on products, equals λlog|a|_{v} on scalars a, and cannot increase under point maps of

norm at most one. Its direct sum uses soft_{bv(S)}, where

```text
b_{v}(S)=G(S)+(λ)/(2)1_{v|∞}.
```

The exponential of P_{v} is continuous in the coefficients. At complex places P_{v} is plurisubharmonic in each format. We require the movement bound ‖x−y‖logr above for both h and P_{v}.

<!-- Source PDF page 10 -->

(iii) On every nonzero K-tensor T one has

```text
P_{v}(T)≤h(T)+λlogF_{v}(T), ∑n_{v}^{(}EP_{v}(T)−h(T)^{)}≥0
v
```

with convergence.

(iv) For each K-linear operation L with uniform h-increase at most a over K, the uniform P_{v}-increase over

K_{v} is at most a+λlog‖L‖_{v}.

The Radon convention is the one used in the construction [6, §§A8–A9], as noted in [9, §9, after Theorem 9.1]. In particular a law gives full measure to its support. Every compact subset of the complement has a finite cover by open null sets, so this follows from inner regularity. For necessity it suffices that the individual bounds used there hold almost surely. At a real place Definition 3.2 uses actual real coefficients.

Theorem 3.3 (Simultaneous comparison). For a fixed H as in Definition 3.1, the following conditions are equivalent.

(a) The rational inequality (2.3) holds.

(b) For some totally imaginary K, some geometry h extending H admits the comparison of Definition 3.2 at

one positive price.

(c) One geometry h on Q extending H admits the comparisons simultaneously on every number field at every

price. For F⊂K they can be chosen to satisfy

```text
µ_{F,v,λ}=∑(n^{K}_{w})/(n^{F}_{v})(res_{w/v})_{∗}µ_{K,w,λ}. (3.1)
w|v
```

Here restriction uses the isometric inclusion F_{v}↪→K_{w}. All prices can be obtained by sending a unit-price sample P to

```text
P_{λ}(T;x)=λP(T;x/λ) (3.2)
```

for placement x.

The geometry in (c) can be taken translation invariant and jointly convex in positions. The law at a real place has a lift to a law of plurisubharmonic functions on the complexification. No extra archimedean contribution is counted.

In particular availability of the comparison of [6, Theorem A.1] with the given restriction H has exactly the strength of Theorem 2.2 under the geometric hypotheses. The fixed-field theorem of OpenAI supplies its own geometric choice. Our assertion concerns the extension of a prescribed one. The construction and the proof of (a)⇒(c) occupy the rest of this section and the next two sections. The implication (c)⇒(b) uses K= Q(i).

## 3.2 Local envelopes and the reverse implication

Fix a number field K, a finite nonempty set S, a place v and a price λ>0. Use a geometric value h with the elementary laws of §2 over K, including h=H over Q. Following [6, §A7], let w=G(S) +λ and put

```text
d_{v}(X)=h(X)+λlogF_{v}(X),
r(X)= inf∑ soft_{w}^{(}d_{v}(X_{i})^{)}, p_{v,λ}(X)=_{n}lim_{→∞}(r(X^{n}))/(n).
^{X=} i^{Xi}
```

Here the sums are finite, ordinary and over K. We set all three functions to −∞ at zero. The envelope p always refers to the specified ground field.

Lemma 3.4 (Regularization and the residual). The limit p=p_{v,λ} exists, is independent of extra trivial sites, is subadditive on products and obeys p(X^{n}) =np(X). It has the ordinary sum upper bound at width w, and for X≠0

```text
λlogF_{v}(X)≤p(X)≤d_{v}(X), (3.3)
c^{K}_{v}(X)=lim_{λ↓0}(p_{v,λ}(X)−h(X))/(λ)=_{λ>}inf_{0}(p_{v,λ}(X)−h(X))/(λ). (3.4)
```

An operation L of uniform h-increase at most a gives uniform p-increase at most a+λlog‖L‖_{v} on K-inputs.

<!-- Source PDF page 11 -->

Proof. Multiplying decompositions proves product subadditivity of r, and concatenating proves its sum bound. For the lower bound use h ≥ 0 on nonzero terms and (∑_{i}F_{v}(X_{i})^{λ/w})^{w/λ} ≥ ∑_{i}F_{v}(X_{i}). The one-term decomposition gives the upper bound. Subadditivity on powers gives the limit with both bounds, and multiples give exact powers. Product subadditivity survives by applying it to powers. In (X+Y )^{n} a word containing i copies of X has r-value at most

```text
ip(X)+(n−i)p(Y)+nξ+O_{ξ}(1)
```

for any ξ>0, by convergence on the two power sequences. The bounded term allows small or zero exponents. Sum at width w, use the binomial theorem, divide by n and send ξ to zero. This proves the ordinary sum bound.

We record the short decompositions of [6, §A7]. At all large n there are decompositions of X^{n} into exp(o(n)) nonzero terms, each of cost d_{v}≤np(X) +o(n). Choose a fixed power m and decomposition with soft cost at most m(p(X) +ξ). In its k-th power group words by their counts. In a group of size l the words have equal h and equal norm. Their sum costs at most one word’s cost plus wlogl. This is at most the total soft cost of all words, bounded by km(p(X)+ξ). The number of groups is polynomial in k for this decomposition. Append X^{j}, 0≤j<m, which costs a bounded amount, and discard zeros. For successive ξ↓0 increase the thresholds in n so that the logarithm of the count and the bounded remainder are each at most nξ. This gives the assertion. Conversely any such decompositions give the corresponding upper bound for p, even along a subsequence. This characterization removes the dependence on unused sites. At finite v the same characterization results if the initial width is G(S), including the maximum at zero, by ultrametricity in both the lower bound and the estimate on groups.

Apply L to each of the n slots in a short decomposition. A grouped term need not factor. At each step all remaining legs are allowed in the hypothesis, so the total h-increase is at most na. Use the union of the input and output sites throughout. The operator norm of L^{⊗n} with any extra identity is ‖L‖^{n}_{v}, by singular values at infinity and the maximum-entry formula at finite places. The latter formula follows by ultrametricity and testing coordinate vectors. The characterization proves the operation bound.

For (3.4) fix λ and η>0. Sum the terms of the short decomposition with h-value below n(h(X) −η) into Z. Eventually h(Z) ≤n(h(X) −η/2) by the count. All other terms together have log norm at most

```text
n(p(X)−h(X)+η)/λ+o(n).
```

Letting η decrease gives the lower bound p(X) ≥h(X) +λc^{K}_{v}(X) for every price. Conversely, take a>c^{K}_{v}(X). Use Lemma 2.1 with X^{n}=E+Z, logF_{v}(E) ≤na and gap η_{0}>0 per copy on Z. Then

```text
d_{v}(E)≤n(_{(}h(X)+λa)+G(S)log2,_{)}
d_{v}(Z)≤n h(X)−η_{0}+λmax(a,logF_{v}(X)) +λlog2.
```

For every sufficiently small fixed λ>0, the second leading coefficient is at most the first. Take the soft cost, divide by n and let n tend to infinity. Now decrease a to the residual, including the possibility −∞. This proves both equalities.

Proof of Theorem 3.3, (b) implies (a). A price λ_{0} gives price λ by sending P (T ; x) to tP (T ; x/t), with t=λ/λ_{0}. The direct sum widths transform by t soft_{w}(a_{i}) = soft_{tw}(ta_{i}). The geometric and norm bounds scale correctly by homogeneity of h and independence of F_{v} from placement. The operation hypothesis becomes a bound a/t at the divided positions, since dilation is a bijection on all placements of extra legs. Stationarity and the analytic conditions are preserved. Thus we have arbitrarily small prices.

For a rational T on S use the rational envelope at p and take v|p. On its short decompositions of T^{n}, clause (iii) bounds P_{v} on each term by its rational cost. Adding l terms costs at most

$$
\left(b_v(S)+|S|\tfrac{\lambda}{2}\mathbf{1}_{v\mid\infty}\right)\log l
$$

above their maximum. Indeed fold the direct sum at each site, using operator norm 1 at finite places and √l at infinity. Clauses (ii) and (iii) therefore give P_{v}(T ) ≤p_{p,λ}(T ) after division by n. For any allowed rational list Σ, omit the nonpositive terms outside its inverse image in (iii), and use ∑_{v|p}n_{v}=1. Then

```text
0≤∑(p_{p,λ}(T)−H(T))/(λ).
p∈Σ
```

Take the finite-list limit by (3.4). No residual on the larger field has been identified with a rational residual. Compare the two-term argument of [9, Lemma 9.2] and the height estimate of [6, Lemma A.6].

<!-- Source PDF page 12 -->

## 3.3 Recovering the label contribution on a rational exterior tensor

Write a nonzero tensor as

```text
T=T_{0}⊗^{⊗}D_{Sj}(d_{j}), D_{∗}=∏d_{j}, β=(1)/(2)logD_{∗}. (3.5)
j j
```

The list is finite and possibly empty. Supports can overlap or repeat, and a support may be a singleton. Each label factor is a separate index, even if two factors have identical data. We first work over Q. The gain for shared bits in the local envelope is due to OpenAI [6, Lemma A.11], building on [7, §8.2]. Here we need a gain from the unlabelled rational hypothesis for our chosen H. We prove it directly for residuals, with arbitrary label sizes. We use two lemmas proved later, the geometric extraction Lemma 6.3 and the elementary signed identity Lemma 6.4. Neither uses a product inequality or a measured model.

Proposition 3.5 (Rational labels). Under Definition 3.1 and (2.3), every rational tensor (3.5) satisfies

```text
∑c_{v}(T)≥β.
v
```

No subtraction in (2.2) need respect any label. For a product of labels alone equality holds.

Proof. Assume failure. By Lemma 2.1 there exist a finite set of primes P containing the denominator primes, real numbers a_{v} for v∈P∪{∞} with ∑_{v}a_{v}<β, and η>0 such that for arbitrarily large common m

```text
T^{m}=E_{v}+Z_{v}, H(Z_{v})≤m(h_{0}−η), logF_{v}(E_{v})≤ma_{v}, h_{0}=H(T).
```

If h_{0}<η, all Z_{v} vanish. The finite norms of T are those of T_{0}, and F_{∞}(T ) =e^{β}F_{∞}(T_{0}). The product formula for a nonzero entry of T_{0}, integral outside the list, contradicts the strict inequality. Thus h_{0}≥η and we may work with q≥1 legs.

Fixing the input. Choose a positive integer d supported on P clearing T and with b_{p}=ord_{p}(d) logp−a_{p}≥0 for p∈P . Take d=1 if P is empty. Put

```text
b=∑b_{p}, a=a_{∞}+logd, A=max(0,a,logF_{∞}(dT)).
p∈P
```

Since b−a+β>0, choose 0<ρ<1 and ϵ>0 with

```text
γ=(1−ρ)b−a−ρ(A−a)+β>0, 40ϵ<γ, 20ϵ<ρη.
```

Fix an admissible m so large that 2Glog2/m<ϵ and 4log2/m<ϵ, where G is the original width. Write U= (dT )^{m} and use E_{v},Z_{v} henceforth for the arrays scaled by d^{m}. Then

```text
U=E_{v}+Z_{v}, H(Z_{v})≤m(h_{0}−η), H(E_{v})≤mh_{0}+Glog2,
F_{∞}(E_{∞})≤e^{ma}, F_{∞}(Z_{∞})≤2e^{mA}, (3.6)
F_{p}(E_{p})≤e^{−mbp}, F_{p}(Z_{p})≤1.
```

The geometric estimate on E_{v} uses ordinary addition. The norm bounds on Z_{v} follow from Z_{v}=U−E_{v} and integrality of U.

Extraction. Order the legs of T at sites y_{i}, 1≤i≤q, grouping the alphabets into components. In each copy put the first occurrence of every label in the second letter of its leg. Put all other components, including every later occurrence, in the first letters. For a common nonempty offset list K^{′}, repeat all letters of U at the indicated translates, imposing agreement among repetitions. The T_{0} factor keeps at least its value by summing out all repetitions except one common translate. The hull of the positions of label j becomes the Minkowski sum of its old hull and that of K^{′}. The geometric gain is thus at least mG(K^{′}) logD_{∗}. The product of the second alphabet sizes is exactly D_{∗}^{m}.

Apply Lemma 6.3 to U and the singleton family {H}, with gain mlogD_{∗}, dummy size one and tolerance mϵ. Use cube side ℓ≥1 chosen so that

```text
M=(ℓ+1)^{q}, B=ℓ^{q}, β(1−B/M)<ϵ.
```

Thus each copy is translated by ∑_{i}t_{i}y_{i} for t∈{0,...,ℓ}^{q}. At each of the B internal nodes r∈{1,...,ℓ}^{q} one collects leg i from copy r−e_{i}. There are q(M−B) >0 exterior legs. For arbitrarily large multiples ν of one integer take a contraction of value >N(h_{0}−2ϵ), where

$$
D=\nu M,\qquad N=mD.
$$

<!-- Source PDF page 13 -->

It acts on D copies of U, retaining at each node a set of first words and prescribing one whole second word for each retained first word. It sums over the retained first words. We next modify this map to control all the real substitutions simultaneously.

Conditional shifts. In each of the N original copies, choose for each label j a uniform shift in Z/d_{j}Z, independently for all copies and all labels. Apply the same shift to every occurrence of that one label in that one copy, including exterior occurrences. This integral permutation leaves the true product unchanged.

Let ω specify an arbitrary choice of E_{∞} or Z_{∞} in each of the D slots and put L_{ω}=∏^{D}_{i=1}F_{∞}(ω_{i}). For a tuple z of retained first words let A^{ω}_{z} be the exterior vector on the shifted array, with the second words set by the selectors. We claim

```text
E∑‖A^{ω}_{z}‖^{2}_{2}≤D_{∗}^{−mνB}L^{2}_{ω}. (3.7)
z
```

Fix a full coordinate of the unshifted substituted array. Its label occurrences may have completely different values. Expose first all shifts whose first occurrence is exterior. Process internal nodes in order of increasing ∑_{i}ir_{i}, breaking ties arbitrarily. A shifted label component of the first word at r comes from a later occurrence i. Its first occurrence i^{′}<i in the same copy lies at r−e_{i}+e_{i}′, hence is exterior or strictly earlier. Thus the entire current first word is known. The current second word uses independent new shifts, since each such shift has its first occurrence here and any later internal occurrence is strictly later in this order. In particular all previous acceptance events are known. Conditional on the past, the probability of retention and of the prescribed second word is at most D_{∗}^{−mν}. This works for a selector mixing all positions of a word and for distinct nodes with the same projected site. Multiplying the conditional bounds gives D_{∗}^{−mνB}. A retained full coordinate contributes its squared modulus once, since the exterior and retained first words determine all remaining indices. Summing proves (3.7).

One integral exterior tensor. For L_{ω}>0 divide (3.7) by L^{2}_{ω}, then sum over patterns. Choose shifts for which the sum is at most 2^{D}D_{∗}^{−mνB}. Apply Lemma 6.4 to the Hilbert vectors

```text
A_{z}=^{⊕} A^{ω}_{z}/L_{ω}.
ω:Lω>0
```

Take an integer s≥1 with 2^{s} at least every retained first-word count. One may take s=O(1+mν) because the initial alphabets are fixed. The lemma gives at most (s+1)^{B} contractions C_{j} using signs and zeros, each satisfying simultaneously

```text
F_{∞}(C_{j}(ω))≤2^{(B+D)/2}exp(−βmνB)L_{ω}. (3.8)
```

Patterns with zero norm give zero. The recovery identity of the lemma is pointwise in the first words, so it recovers the initial contraction on the true product, although the signs were chosen using other arrays.

Take the direct sum X of the J resulting blocks nonzero on the true input, tagging every exterior site. The coefficients in the recovery identity can be inserted at one exterior site, folding the tags elsewhere. This is a rational restriction and gives

```text
X≠0, H(X)>N(h_{0}−2ϵ).
```

The coefficients used for recovery never enter X. Its entries are integral. Write G_{∂} for the exterior width, fixed at this ℓ. Since 1≤J≤ (s+1)^{B}, we can and do fix an allowed ν so large that (1+G_{∂}) logJ<ϵN.

Applying the unlabelled inequality. For each listed v expand X^{k} in each of its J^{k} tagged blocks by U=E_{v}+Z_{v} in the kD slots. Let Y_{v,k} consist of the terms with at least ρkD occurrences of Z_{v}. Within one tagged block, group by the number of occurrences at each translate before applying the fixed shifts, selectors and sign maps. For a given count vector the sum then factors as a product of M sums, each containing at most 2^{kν} words at one translate. By (3.6) and translation invariance its value is at most kN(h_{0}−ρη) +2kDGlog2. The two contributions kDGlog2 allow for the values of E_{v} and for adding the words. All subsequent maps on this block are restrictions, including the injection into the tagged format. Adding the count vectors and blocks costs at most G_{∂}(Mlog(kν+1)+klogJ). Hence eventually

```text
H(Y_{v,k})≤kN(h_{0}−ρη+3ϵ).
```

This is a strictly positive drop per copy of X.

The complement at p has norm at most exp(−kN(1−ρ)b_{p}) by (3.6), since all maps are integral. At infinity apply (3.8) to the k contractions in each block. There are at most 2^{kD} patterns, the possible factors 2 in (3.6) cost at most 2^{kD}, and 2^{k(B+D)/2}≤2^{kD}. Thus

```text
(logF_{∞}(X^{k}−Y_{∞,k}))/(kN)≤a+ρ(A−a)−βB/M+(3log2)/(m)+(logJ)/(N).
```

<!-- Source PDF page 14 -->

Adding all these residual exponents per original copy gives at most −γ+3ϵ<0. This contradicts (2.3) on the one fixed integral X. The reverse inequality for labels alone follows by taking all subtractions zero.
