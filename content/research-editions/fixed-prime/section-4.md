<!-- Source PDF page 14 -->

## 4 Extending the geometry and descending the height estimate

At fixed positive-width sites the full direct sum rule makes exp(H/G) a spectral point in the sense of Strassen. Extension of prescribed spectral values under a change of field is already available in [8, Lemma 2.3] and [7,

Proposition 3.1]. We give a coordinate construction to keep track of restrictions on smaller sets of sites and the chosen values over Q. The following two elementary arguments will also be used for the local laws.

## 4.1 Additivity and the width of a subset

Lemma 4.1 (Additive minorants). On a fixed finite nonempty set S, suppose r is finite on nonzero tensors, takes −∞ at zero, is subadditive on products with exact powers, and respects regrouping and trivial factors. Assume point maps of norm at most one cannot increase r, and r(aX) =r(X) +χ(a) for nonzero scalars a, with χ=0 in the geometric case and χ(a) =λlog|a|_{v} in the local case. In the geometric case allow all point maps. Suppose ordinary sums obey an upper bound at one fixed soft width on S.

For any nonzero V there is a product-additive minorant attaining r(V ). It preserves the stated rules, every bound on an operation valid with arbitrary extra legs on S, and the values and additivity of factors already additive against all tensors.

Proof. First set, for X≠0,

```text
r_{V}(X)=_{m}lim_{→∞}^{(}r(V^{m}X)−mr(V)^{)}.
```

Products here and below include the indicated grouping at sites. The sequence decreases by subadditivity from r(X). Projecting X to a nonzero entry x bounds it below by χ(x), since r(V^{m}) =mr(V ). Nonnegativity of r alone would not give this bound after the subtraction. Splitting 2m copies proves product subadditivity of r_{V} . Taking the limit through multiples of n gives r_{V} (X^{n}) =nr_{V} (X). All uniform bounds persist by adjoining V^{m} unchanged, and similarly for sums by distribution and translation of the soft bound by the common constant. Shifting m by one gives r_{V} (VX) =r(V ) +r_{V} (X), with r_{V} (V ) =r(V ) by exact powers. If A was already additive, pulling A out of the expression shows that it remains additive at its old value.

Use finite ordinal representatives for the alphabets. Well-order all nonzero tensors on S, starting with V , and perform this step successively, taking decreasing pointwise limits at limit ordinals. Every lower coordinate bound persists. All the inequalities survive and each previously treated factor keeps its additivity and value. The fixed set S matters here. For a sum on smaller sites, adjoining V^{m} could enlarge the required width.

Lemma 4.2 (Recovering smaller widths). Let P be product-additive on S, finite off zero and equal to −∞ at zero, with an ordinary sum bound at some fixed soft width and nonincrease under coordinate injections, projections and permutations at each point. If P (D_{S}′(d))=b(S^{′}) logd for every nonempty S^{′}⊆S and all d≥1, with b(S^{′}) ≥0, then the direct sum on S^{′} uses soft_{b(S}′_{)}.

Proof. Use the type argument of [6, §A8]. Discard zero blocks by projection and padding. In the n-th power of a direct sum of l nonzero tensors X_{i}, group words by counts n_{i}. Each such part is equivalent in both directions by the specified maps to

$$
\bigotimes_i X_i^{n_i}\ \otimes\ D_{S'}\left(\frac{n!}{\prod_i n_i!}\right).
$$

Indeed the tag word is visible at each point carrying data. Sort the factors there by this word, retaining the word itself as the shared index. The inverse undoes the sorting. Projection to a type is possible at each site, giving the lower bound by the largest type value. The ordinary sum adds at most the fixed width times llog(n+1) to this maximum. With b=b(S^{′}) >0 the sum over types of the exponentials of their values divided by b is exactly (∑_{i}exp(P (X_{i})/b))^{n}. Its logarithm differs from the log of the largest term by at most llog(n+1). Divide by n. For b=0 the largest type value is nmax_{i}P (X_{i}).

<!-- Source PDF page 15 -->

## 4.2 A simultaneous geometric extension

For the rest of this section assume Definition 3.1. We will need (2.3) only for Theorem 4.6.

Proposition 4.3 (Scalar extension). There exists a single function h on algebraic tensors extending H, additive on products, invariant under nonzero scalar multiplication and nonincreasing under algebraic point maps. It has direct sums at the geometric width, the corresponding ordinary sum upper bounds and the movement bound of Definition 3.2.

Proof. First work on a finite nonempty S over a finite extension L/Q of degree d. Write each X=∑_{i}e_{i}X_{i} in a rational basis of L, with rational coordinate arrays X_{i}. Set c(X) =max_{i}H(X_{i}) and C=2G(S) logd. Then

```text
c(XY)≤c(X)+c(Y)+C, c(BX)≤c(X)+C
```

for any L-matrix B at one point. In fact, writing e_{i}e_{j} = ∑_{k}a^{k}_{ij}e_{k}, the k-th output coordinate array is respectively ∑_{i,j}a^{k}_{ij}X_{i}Y_{j} or ∑_{i,j}a^{k}_{ij}(B_{i}⊗1)X_{j}. There are at most d^{2} rational terms. The entire sum over a matrix row is performed within the rational point map. The ordinary sum bound for c at G(S) follows by considering each coordinate separately. For rational A≠0, c(AX) =H(A) +c(X) in the tensor product and c(A) =H(A).

For nonzero X, c(X^{n})+C is subadditive in n and nonnegative. Thus r(X) =lim_{n}c(X^{n})/n exists. Applying the estimates to powers removes C, giving product subadditivity with exact powers and point-map monotonicity. In the latter argument expand the whole matrix B^{⊗n} over the basis, so only one C is charged. Invertible scalar maps give equality in both directions. Every rational factor remains additive at its H-value. The binomial argument of Lemma 3.4 applies with one extra C in the word estimate and width G(S), taking maxima when the width is zero.

Apply Lemma 4.1 and retain all the rational factors. The required labels therefore have their prescribed values on every subset. Lemma 4.2 restores the direct sum on each subset, and folding gives the ordinary sum bound there. For a nonzero tensor X with N_{X} coordinates at sites S_{X} it follows that

```text
0≤h(X)≤G(S_{X})logN_{X}. (4.1)
```

Use a nonzero entry for the lower bound and expand in coordinate tensors for the upper bound. Each nonzero coordinate tensor restricts to and from a scalar.

Take the product of these compact intervals over all nonzero algebraic placed tensors, using a trivial site for scalars. The geometric conditions just proved, the regrouping and padding rules, and agreement with H are closed coordinate conditions. Each finite list uses only one finite union of sites and finitely many coefficients of tensors and maps, hence fits in one L. Compactness gives a simultaneous solution. The wire argument gives the movement bound. This construction assumes no continuity in the coefficients.

## 4.3 The trace and the selection of a conjugate

Fix any h satisfying the conclusion of Proposition 4.3.

Lemma 4.4 (Trace formula and separation). Let L/F be a finite Galois extension of number fields of degree d, with group Γ. Fix an F -basis e_{1},...,e_{d} of L. On a nonempty finite set S containing the sites of X, pad to one alphabet per site and add one basis index per site. Define

```text
( ∏ )
(Enc_{S}X)_{(ix,kx)x∈S}=Tr_{L/F} X_{(ix)x} e_{kx} . (4.2)
x∈S
```

Then

```text
h(Enc_{S}X)=soft_{G(S)}^{(}h(σX):σ∈Γ^{)}. (4.3)
```

Moreover there is a nonzero integral L-tensor C and γ>0 such that

$$
h(C)-h(\sigma C)\ge\gamma\qquad\text{whenever }h\circ\sigma\ne h\text{ on the placed tensors over }L.\tag{4.4}
$$

Proof. Over L take the direct sum of the σX with a tag at every site in S, even if the original alphabet there was trivial. Applying the matrix (σe_{k})_{k,σ} to each tag gives (4.2). This matrix is invertible by separability, so the original sum and the encoding restrict to each other. This proves (4.3) and in particular the encoding of a nonzero tensor is nonzero.

<!-- Source PDF page 16 -->

For each pair of distinct functions h∘σ, choose one nonzero tensor separating them. A product V of these tensors with positive integer multiplicities separates all distinct functions at once. Indeed only finitely many proper linear hyperplanes of multiplicities are forbidden, and evaluating on (1,t,t^{2},...) excludes only finitely many positive integers t. Choose σ_{0} maximizing h(σ_{0}V ), and take C =σ_{0}V . The equality h(σC) =h(C) implies h∘σσ_{0}=h∘σ_{0} on all tensors, hence h∘σ=h by surjectivity. Taking the minimum positive gap gives (4.4). Clear coefficients by one positive rational integer without affecting any value. With a single distinct function take a unit tensor and any γ>0.

Proposition 4.5 (Placement and Galois ambiguity). Every extension in Proposition 4.3 is translation invariant, positively homogeneous and jointly convex in the placement. Two such extensions agree after a single Galois substitution on all algebraic tensors.

Proof. Take L/Q finite Galois, of degree d, and X≠ 0 over L. Pad to S of positive width G, adjoining a point if needed. For 1≤j≤d use one encoding of the entire power X^{j} in (4.3). The numbers

```text
exp^{(}H(Enc_{S}(X^{j}))/G^{)}=∑exp(jh(σX)/G)
σ∈Γ
```

determine the multiset of the d numbers exp(h(σX)/G) by Newton’s identities. Under translations and positive dilations of the whole configuration the left sides stay constant. Each individual normalized value on the right varies continuously by movement, taking values in a fixed finite set. It is constant along each such path. This gives the two invariances, and at width zero all nonzero values already vanish.

For joint convexity fix two placements of X and their convex combination. Include all three sets of sites and those of C from Lemma 4.4 in one fixed S. Choose an integer r so large that rγ exceeds every difference h(σX) −h(X) at these three placements. At each of them,

```text
0≤H^{(}Enc_{S}((XC^{r})^{n})^{)}−n^{(}h(X)+rh(C)^{)}≤G(S)logd.
```

These are evaluations of the same rational coefficient array with the data legs moved, while the basis-index legs at all sites of S stay fixed. This follows by ungrouping (4.2) before changing the placement. Apply joint convexity of H, divide by n and let n increase. The common rh(C) cancels.

For a finite list of nonzero X_{i} and two extensions, pad to common positive width and consider the two multisets of vectors (h(σX_{i}))_{i}. Choose one positive integer linear form separating all distinct vectors in their union as in Lemma 4.4. The power sums for the product with these multiplicities show that the multisets of linear forms, hence the multisets of vectors, coincide. Thus one σ matches the two extensions on this whole list. For all algebraic inputs the agreement conditions on Gal(Q/Q) are closed, each factoring through a finite Galois group. Any finite list fits a single such field and a matching automorphism lifts to the algebraic closure. Compactness proves the claim. It says nothing about uniqueness of the local laws.

## 4.4 One approximation per rational place

Theorem 4.6 (Labelled residual estimate over number fields). Assume Definition 3.1 and (2.3). For any extension of Proposition 4.3, every number field K and every nonzero K-tensor (3.5),

```text
∑n^{K}_{v}c^{K}_{v}(T) ≥ β. (4.5)
v
```

In particular this sum converges. Equality holds on pure labels.

Proof. It suffices to prove the assertion for K/Q finite Galois. In fact a violating finite list gives simultaneous decompositions by Lemma 2.1. They lift to every place above the list in a normal closure, with unchanged norms, values and gaps, and the weights above each place add to its original weight. This would violate the assertion there.

Assume then that K/Q is Galois of degree d, and that Σ gives a violation. We obtain fixed real exponents a_{v}, a gap δ>0, and for arbitrarily large common m

```text
T^{m}=E_{v}+Z_{v}, h(Z_{v})≤m(h(T)−δ), logF_{v}(E_{v})≤ma_{v}, v∈Σ,
∑_{nvav<β.} (4.6)
v∈Σ
```

<!-- Source PDF page 17 -->

Complete Σ to the inverse image of a finite rational place set P , now including infinity. At new places take Z_{v}=0 and a_{v}=0 by integrality.

Balancing and combining. Put β_{v} =β at infinity and 0 elsewhere, also denoted β_{p} for the underlying rational place. Define

```text
∑
4η=^{β−}∑_{v}^{v}_{∈}^{∈}_{Σ}^{Σ}_{n}^{n}_{v}^{vav} >0.
```

The vector with entries m(β_{v}−a_{v}−4η) has weighted sum zero. As in [6, §A3], the log absolute values of Σ-units are a full lattice in that hyperplane. Indeed the ordinary unit theorem supplies the archimedean kernel, and finiteness of the class group supplies principal positive powers of the listed finite prime ideals, spanning the remaining valuation directions. Choose a common Σ-unit b_{m} by rounding in a bounded fundamental parallelepiped, so that

```text
log|b_{m}|_{v}=m(β_{v}−a_{v}−4η)+O(1).
```

Write U=b_{m}T^{m} and rename the scaled arrays E_{v},Z_{v}. Then U is integral outside Σ, the geometric bounds persist and logF_{v}(E_{v}) ≤m(β_{v}−3η) for large admissible m.

For each p∈P choose one K-tensor Z^{(p)}=∑_{v|p}c_{p,v}Z_{v} with

```text
logF_{u}(U−Z^{(p)})≤m(β_{p}−2η) (u|p), h(Z^{(p)})≤m(h(T)−δ)+G(S_{0})logd, (4.7)
```

where S_{0} is the original site set, padded if necessary. To do this approximate the coordinate idempotents of K⊗_{Q} Q_{p}=∏_{u|p}K_{u} by c_{p,v}∈K. The decomposition follows by factoring the minimal polynomial of a primitive element over Q_{p} and applying the Chinese remainder theorem. Density follows by approximating in a rational basis, also for p=∞. Continuity for these particular finite arrays and the strict slack in the error bound suffice, however large the other entries are. The second estimate uses scalar invariance and ordinary addition of at most d terms. Every competing conjugate of Z^{(p)} has value at most mB_{0} by (4.1), with B_{0}=G(S_{0}) logN_{T} independent of all coefficients.

Separating the chosen geometric value. Use C,γ from Lemma 4.4 for K/Q, and choose c > 0 with cγ>B_{0}+1. For a positive integer D let C_{D} be C with positions dilated by cD. Fix D so large that

```text
D^{−1}max_{v|∞}log^{+}F_{v}(C)<η/2.
```

Put k_{m}=⌈m/D⌉, A_{m}=C_{D}^{km} and let S be the union of S_{0} and the sites of C_{D}, of width w. This width is now fixed as m grows. With a basis of algebraic integers in (4.2), set

```text
X=Enc_{S}(A_{m}U), Y_{p}=Enc_{S}(A_{m}Z^{(p)}), R_{p}=X−Y_{p}.
```

For every distinct function h∘σ≠h,

```text
h(A_{m})−h(σA_{m})≥k_{m}cDγ>m(B_{0}+1)
```

by Proposition 4.5. Therefore on A_{m}Z^{(p)} the largest conjugate value is the chosen one whenever Z^{(p)}≠0, using nonnegativity there. Identical functions cause no loss except for the direct sum cost. By (4.3), H(X) ≥h(A_{m}) +mh(T ), and (4.7) gives

```text
H(Y_{p})≤H(X)−mδ+(G(S_{0})+w)logd≤H(X)−mδ/2 (4.8)
```

for large m, also if Y_{p}=0.

Arithmetic cost of the trace. At finite p the norm of an encoding is at most the largest input norm over v|p, by expanding the trace in Q_{p}, using integrality of the basis and ultrametricity. Thus X is integral outside P . At infinity a bound for the factor multiplying the largest input norm is

```text
∑^{(}∑_{d}^{)}|S|/2
|σe_{i}|^{2} .
σ:K↪→C i=1
```

Indeed each embedding contributes its array tensored with one basis vector of coefficients (σe_{i})_{i} per site, and we use the triangle inequality. The factor is independent of all powered alphabet sizes. Apply these bounds to A_{m}(U−Z^{(p)}). The factor A_{m} costs nothing at finite places and has log norm at most k_{m}max_{v|∞}log^{+}F_{v}(C) at infinity. Hence for all large admissible m

```text
logF_{p}(R_{p})≤m(β_{p}−η), logF_{p}(Y_{p})≤mB (p∈P) (4.9)
```

<!-- Source PDF page 18 -->

with a fixed B≥β+η. For the second bound estimate X directly, using log|b_{m}|_{v}=O(m), and subtract R_{p}. This does not require control of the combining coefficients at other rational places.

A second power after encoding. The rational labels in U factor out of the trace. The remaining factor is Enc_{S}(A_{m}⊗b_{m}T_{0}^{m}), with the same basis indices. Thus X≠ 0 is a rational tensor with designated labels of total contribution mβ. In general the trace encoding of a power differs from the power of a trace encoding.

Choose 0<ρ<1 with ρ(B+η) <η/4. Now fix a single admissible m large enough for (4.8), (4.9) and

```text
2wlog2<mρδ/4, log2<mη/4.
```

In X^{n} = (Y_{p}+R_{p})^{n} take the words with at least ρn copies of Y_{p} as the subtraction. Since H(R_{p}) ≤ H(X) +wlog2, its value is at most

```text
n^{(}H(X)−ρmδ/2+2wlog2^{)}≤n^{(}H(X)−ρmδ/4^{)}.
```

The remaining sum has log norm at most

```text
n^{(}m(β_{p}−η+ρ(B+η))+log2^{)}≤nm(β_{p}−η/2).
```

The sum over P of the corresponding residual exponents per copy of X is strictly below mβ, contradicting

Proposition 3.5 on this fixed X. This proves the partial bounds and convergence follows from the nonpositive tail. For labels alone the norm upper bounds give equality.
