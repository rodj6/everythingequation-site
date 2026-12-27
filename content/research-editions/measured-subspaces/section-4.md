<!-- Source PDF page 81 -->

## 4 Stage 1b. A minimal flat and simultaneous prime powers

We use the unrestricted onset class throughout this section. Write ≼ for ≼_{𝒪∞} and say monotone for 𝒪_{∞}- monotone in the sense of Definition 3.2. For u= (T ; y) put n(u) =∑_{v}log|A_{v}|, the log-size of its ambient box. We also write n(T ) since this size does not depend on the positions. We use log0=0 in this formula. For T≠0 each alphabet is nonempty. A tensor with no legs is a scalar, has log-size zero and has value zero. The closed unit disk will be denoted by 𝔻.

4.1 The choice of flat

Lemma 4.1 (Compact selection and finite tests). Flats are translation invariant and form a compact space for pointwise convergence. The family

```text
K={Ψ:Ψisahomogeneousmonotoneflat}
```

is closed and is nonempty if there is any monotone flat. When nonempty, K has a pointwise minimal member Φ. For any such member, any positioned tensor u in the plane and ε>0, there is a finite list L of tensors positioned in 𝔻 and a δ>0 such that

```text
Ψ∈K, Ψ(l)≤Φ(l)+δ (l∈L) =⇒ Φ(u)−ε≤Ψ(u). (4.1)
```

The same minimality and isolation conclusions hold in any nonempty closed family of homogeneous flats.

Proof. Use the elementary bounds and simultaneous convexity from Section 3. A flat already has straight segments. For each tensor the function of a common translation c is convex, and is bounded above by ∑_{v}‖y_{v}‖_{2}log|A_{v}| by moving every position to c after translation. This also bounds a zero tensor. A convex function bounded above on every line is constant, since a nonzero secant slope would force unbounded growth in one direction. These bounds at c=0 and nonnegativity give compact intervals for each evaluation. As in Section 3, finite ordinal representatives suffice. The value laws and prescribed distances are closed conditions in their product, as each instance uses finitely many evaluations of fixed tensors. Tychonoff’s theorem proves compactness, and evaluation is continuous. Monotonicity and homogeneity are intersections of closed conditions too.

For a monotone flat Ψ, the quotient Ψ(T ; ty)/t is nonnegative and nondecreasing for t>0 by convexity from the coincident assignment. Its limit as t↓0 defines a monotone flat below Ψ, since each rescaled value is one. Changing the parameter proves homogeneity for positive dilations, and at zero use coincidence. In a nonempty closed family every chain has a lower bound. For a nonempty chain the lower sets of its members are closed with the finite intersection property, and the empty chain imposes no condition. Apply Zorn’s lemma in reverse order.

For a minimal Φ, the compact set where Ψ(u) ≤Φ(u) −ε is covered by the open sets Ψ(l) >Φ(l) +a for a>0 and l positioned in 𝔻. Indeed, missing all these sets gives pointwise domination by Φ, by dividing arbitrary positions by 1+∑_{v}‖y_{v}‖_{2} and using homogeneity. This contradicts minimality. Take a finite subcover and the smallest of its positive a’s, using L=∅,δ=1 if the compact set is empty.

Definition 4.2 (Simultaneous prime powers). For a flat Φ, a positioned tensor u= (T ; y), a finite prime set B and reals s,H,c, the prime-power hypothesis means that for arbitrarily large integers m≥1 there are b_{p}∈ℕ and integral arrays Y_{p} on the alphabets of T^{⊗m}, for p∈B, with

```text
|Y_{p}(z)|≤e^{Hm}, T^{⊗m}(z)−Y_{p}(z)∈p∏^{bp}ℤ,
Y_{p}≠0 =⇒ Φ(Y_{p};y)≤sm, |T^{⊗m}(z)|e^{cm}≤ p^{bp}.
p∈B
```

The entrywise assertions hold at every z, the last one even when B is empty. The witnesses may change with m.

<!-- Source PDF page 82 -->

Our aim is a lower bound on the cost s from a lower bound for Ψ(u) on a neighborhood given by finite tests. The key is a four-leg tensor which still has nearly its full value if we know its entries only to limited precision modulo integers. We establish this fact before using the tests.

## 4.2 Interpolation on a subdivided square

In a geodesic extension write [a,b]_{t} for the point at fraction t∈[0,1]. We use the following consequences of the segment and squared-distance results of Section 3. Distance is convex along simultaneous segments, the sum of squared diagonals of any quadrilateral is bounded by the sum of its squared sides, and

```text
d([a,b]_{t},p)^{2}≤(1−t)d(a,p)^{2}+td(b,p)^{2}−t(1−t)d(a,b)^{2}. (4.2)
```

These apply to any value after extension, with no monotonicity assumption.

Lemma 4.3 (Nearly extremal diagonals). Let Λ be a finite subset of [−2,2]^{2} containing its four corners. Consider any value on Λ with distances bounded by Euclidean distance except possibly for opposite corners. Write d for its distance, also after geodesic extension, and ∆ for the sum of the lengths of the two diagonals. Then ∆≤8√2. For each ζ>0 there is γ>0, depending only on Λ,ζ, such that ∆≥8√2−γ gives a map f from the whole square to the extension satisfying

```text
d(f(x),f(x^{′}))≤‖x−x^{′}‖_{1}, |d(f(x),p)−‖x−p‖_{2}|≤ζ (p∈Λ).
```

Proof. Write A,B,C,D for the corners starting at the lower left and moving counterclockwise. The diagonal bound follows by Cauchy–Schwarz and the squared quadrilateral inequality. Use affine coordinates (r,s) ∈[0,1]^{2} and side length l=4. Set

```text
f(r,s)=^{[}[A,B]_{r},[D,C]_{r}^{]}_{s}.
```

Convexity of distance bounds each vertical length by l and each horizontal change by l times the parameter change. This proves the first assertion about f in the original coordinates.

Suppose first that ∆=8√2. Equality forces all sides to have length l and both diagonals to have length √2l. The midpoint of AC is at distance at most l/√2 from both B,D by (4.2), hence exactly this far. For X_{t}=[A,C]_{t} the difference

```text
d(X_{t},B)^{2}−l^{2(}(1−t)^{2}+t^{2)}
```

is convex by (4.2) on subsegments. It is zero at both ends and the midpoint, so vanishes throughout. For U=[A,B]_{r} this gives d(X_{t},U) ≥ (r−t)l by subtracting d(U,B). For 0<t<r, squaring and applying (4.2) on AC yields

```text
(r−t)^{2}l^{2}≤(1−t)r^{2}l^{2}+td(C,U)^{2}−2t(1−t)l^{2}.
```

Divide after cancellation by t and let t↓0 to obtain d(C,U)^{2}≥l^{2}(1+(1−r)^{2}), also true at r=0 directly. Applying (4.2) on AB gives equality. Relabelling the square proves all such corner-to-side formulas. Put V =[D,C]_{r}. In the quadrilateral A,U,V,D the diagonals have squared lengths l^{2}(1+r^{2}) each. The squared quadrilateral inequality gives d(U,V ) ≥l, hence equality. This proves the full vertical length and, by rotating the argument, the distance l between the midpoints of AD and BC.

If a point p has distances to the four corners bounded by the Euclidean distances of (r^{′},s^{′}), then twice applying (4.2), horizontally on the boundary and then vertically, gives

```text
d(f(r,s),p)^{2}≤l^{2(}(r−r^{′})^{2}+(s−s^{′})^{2)}.
```

Indeed all three interpolated segments have length l, so each subtracted term is precisely the Euclidean one. Apply this first with a corner as p, then with p=f(r^{′},s^{′}). Between points on the horizontal midline there is equality since its endpoints are distance l apart. For fixed r,r^{′} and s^{′}=1/2 the difference of the two sides is convex in s by the vertical length and (4.2). A nonpositive convex function attaining zero at an interior point is constant. Varying first s and then s^{′} therefore proves equality between any two image points. Each original site is at distance zero from its prescribed image by the upper bound, including corners. This proves the second assertion with zero error in the equality case.

If no γ worked for ζ>0, take examples with diagonal sums tending to 8√2 and violating the assertion for the displayed interpolation. Pass to a subsequence with the offending site fixed and the offending square points

<!-- Source PDF page 83 -->

convergent. Take an ultralimit along a free ultrafilter, using all families of points at bounded distance from A. Distances are bounded for each pair, all sites belong to this space, and pointwise segments remain segments. Convexity and (4.2) pass to the limit. The interpolation for fixed coordinates is the limit interpolation. The first bound permits replacing the offending points by their limit in both distance terms. Their discrepancy would then be at least ζ in an equality case, a contradiction.

For an integer m≥2, take the sites Λ of mesh 1/m in [−2,2]^{2}, including the boundary. Divide [−1,1]^{2} into (2m)^{2} coarse squares of side 1/m, and each coarse square into h^{2} fine squares, with h≥1 an integer. Put g=2mh, t=1/g. For a fine square a write x_{a} for its centre and b_{a} for the lower left corner of its coarse square. Use the four directions u∈{±e_{1},±e_{2}} and set

```text
x_{au}=x_{a}+tu, c_{au}=b_{a}+u∈Λ.
```

A boundary midpoint is assigned to the site on its side with transverse coordinate rounded down to the corresponding coarse endpoint. Write y_{au} for this site when x_{au} is on the boundary.

Lemma 4.4 (Error summed over the mesh). For every λ>0 and all sufficiently large m there is a γ>0 such that, under the distance bounds of Lemma 4.3 and ∆≥8√2−γ, the map f there can be chosen with

```text
∑d([f(x_{a}),c_{au}]_{t},f(x_{au}))≤λg, d(f(x_{au}),y_{au})≤λ
a,u
```

for every h≥1, the last bound concerning boundary midpoints only.

Proof. Use ζ =m^{−2} in Lemma 4.3. The boundary error is at most ζ+1/m. For an incidence (a,u) put z = f(x_{a}), p = f(x_{au}), c = c_{au}, l = d(z,c) and E_{au} = t−l+d(p,c). Then d(z,p) ≤ t, E_{au} ≥ 0 and |l−1|≤ζ+2/m, so l≤3. By (4.2) and |d(p,c) −l|≤t,

```text
d([z,c]_{t},p)^{2}≤t^{2}(l−1)^{2}+2tlE_{au}.
```

Indeed expand d(p,c)^{2} about l and bound the squared difference by t^{2}.

To sum the E_{au}, fix a direction and one fine row parallel to it within a coarse square. Throughout this row c is fixed. The function r↦→d(f(r),c) along it has Lipschitz constant one in arclength. For each subinterval the length minus the drop of this function is nonnegative and additive under subdivision. Hence the defects on the centre-to-forward-side half intervals sum to at most the defect on the entire row. Writing a_{0}=1/m and 0≤b≤a_{0} for the transverse offset from the lower left corner, the Euclidean distance to c at either endpoint is √w^{2}+b^{2} with longitudinal distance w≥1−a_{0}≥1/2. This differs from w by a number in [0,a^{2}_{0}], and w decreases by a_{0} along the row. The defect is therefore at most a^{2}_{0}+2ζ. In each of four directions there are g fine lines and 2m coarse intervals on each. Thus

```text
∑E_{au}≤8mg(m^{−2}+2ζ)=24g/m.
a,u
```

Taking square roots and summing by Cauchy–Schwarz bounds the total movement by 4g(ζ+2/m) +24g/√m. This is at most λg for all large m, independently of h.

## 4.3 A four-leg lower bound at finite precision

We give a useful form of the exact restriction argument behind the spectral comparison. It lets us sum many products with the same two source tensors, keeping the integer matrix entries under control.

Lemma 4.5 (Products with two source tensors). On a fixed nonempty finite leg set Λ, let R_{1},R_{2} be nonzero integral tensors. Let (U_{i}) be a finite family of rational tensors and a_{i},b_{i}≥0. Suppose every tensor value Ψ on Λ, evaluated at id_{Λ}, satisfies

```text
Ψ(U_{i})≤a_{i}Ψ(R_{1})+b_{i}Ψ(R_{2}).
```

For all sufficiently large j, every word i_{1},...,i_{j} and integers α≥j+∑_{r}a_{ir}, β ≥j+∑_{r}b_{ir}, the product ^{⊗}_{r}U_{ir} is a sum of at most e^{j} rational restrictions of R_{1}^{⊗α}⊗R_{2}^{⊗β}. In each term one may take an external rational scalar and integer leg matrices of entries at most e^{c(j+α+β)} in absolute value, for a fixed c.

<!-- Source PDF page 84 -->

Proof. For nonzero rational R, write ν_{R}(U) for the minimum number of rational restrictions of R adding to U. It vanishes at zero, is positive otherwise, is subadditive and is monotone for restrictions. Finiteness follows by expanding into individual entries and selecting a nonzero entry of R. If Ψ(U) ≤Ψ(R) for all values, then some l≥1 satisfies

```text
ν_{R}⊗l(U^{⊗l})≤e^{l/2}.
```

Here are the details using multiplicative selection from Section 3. Otherwise, with λ=e^{1/2}, the functions f_{n}(W ) =λ^{−n}ν_{R}⊗n(U^{⊗n}⊗W ) have f_{n}(1)≥1. Tensoring witnesses by R gives λf_{n+1}(R⊗W ) ≤f_{n}(U⊗W ). Sum from n=0 to k−1 and add the nonnegative f_{k}(U⊗W ) on the right. Normalize ∑^{k}_{n=0}f_{n} by its value at the unit and take a cluster point as k→∞. Each normalized coordinate is between zero and its support size by subadditivity and restriction. The missing initial term divided by the normalizer tends to zero. Thus the limit satisfies λf(R⊗W ) ≤f(U⊗W ) for all W , with f(1)=1. Multiplicative selection retains this translated inequality. The logarithmic value of the selected function strictly separates U from R since f(R) ≥1, a contradiction.

Apply this assertion to each U_{i} with R=R_{1}^{⊗⌈ai⌉}⊗R_{2}^{⊗⌈bi⌉}, using nonnegativity of values. For the multiplicity n_{i} in the word, split n_{i} into blocks of the chosen length l_{i} and a remainder less than l_{i}. Fix finite decompositions for all these remainders by the entry expansion, with the unit for length zero. Multiplying the decompositions uses at most C_{0}e^{j/2}≤e^{j} terms for large j, uniformly since the family is finite. The ceiling losses are at most j for each source. Fix spare factors at nonzero entries and divide by their product. The matrices are tensor products of fixed matrices up to local permutations. Clear denominators in the fixed matrices before taking products, keeping all scalars outside. This gives the claimed bound. A zero factor allows the empty sum.

For a finite alphabet Q of size w≥2, let P_{Q} be the product of the two equality indicators between opposite directions of u = (−e_{1},e_{1},e_{2},−e_{2}). Positions will be specified separately. For a finite set of sites in the plane and a nonempty set E of ordered pairs of distinct sites, use the integral tensor

```text
R_{E}(v)=^{⊕} equalitybetweenp,qofsize⌈exp(v/‖p−q‖_{2})⌉, v≥0.
(p,q)∈E
```

Use singleton alphabets elsewhere in a block. At the identity assignment on the sites, if σ=max_{E}d_{Ψ}(p,q)/‖p− q‖_{2}, then

```text
Ψ(R_{E}(v))≥σv, Φ(R_{E}(v))≤v+max_{E} ‖p−q‖_{2}+g_{Φ}(id)log|E| (4.3)
```

for any value Ψ and any flat Φ evaluated at the given positions. The lower bound selects a block attaining the maximum. For the upper bound use log⌈e^{x}⌉≤x+1 for x≥0 and the block sum bound. Here and below g_{Φ}(id) on a set of sites means evaluation at the inclusion into the plane. It is bounded uniformly over flats by the sum of the distances of all sites from the origin, by moving the binary diagonal.

Proposition 4.6 (Precision on a crossing). For any K_{0} ∈ ℝ and ε > 0 there is w_{0} ≥ 2 such that for |Q|=w≥w_{0}, every monotone flat Φ, every rational array D and integral array Z on Q^{4} satisfying

```text
‖P_{Q}/2−D−Z‖_{∞}≤w^{−6}, ‖D‖_{∞}≤w^{K0}
```

satisfy Φ(D; u) ≥(4−ε) logw.

Proof. We first set parameters independent of w and the flat. Let

```text
K_{1}=⌈max(0,K_{0})⌉+7, ρ=2K_{1}+1, r=ρ+2, τ=ε/(10r).
```

Choose m≥max(2,7/ε) large enough in Lemma 4.4 with λ=τ/5. Use the corresponding Λ,γ and take an integer q≥1 with qγ≥32m. Put U=logw. We require w≥2·3^{r}, log2≤τU and one further lower bound on U at the end. Write

```text
P_{Q}=L_{0}+L_{1}+L_{2}, L_{0}=2D, L_{2}=2Z.
```

Then ‖L_{1}‖_{1}≤2w^{−2}≤w^{−1}, and ‖L_{i}‖_{1}≤w^{K1} for i=0,2 by the entry bounds and the w^{4} entries. Here ‖·‖_{1} is the sum of absolute entries. The tensor D cannot vanish, since 1/2 at any all-equal input has distance 1/2 from the integers.

Take R_{1} to be the block sum of a fixed nonzero integral multiple of L_{0} over all placements (b+u)_{u} at the coarse lower left corners b. Each block is regrouped onto Λ. Let E contain all ordered distinct pairs of sites

<!-- Source PDF page 85 -->

except opposite corners of the outer square, and put R_{2}=R_{E}(U). Both are nonzero integral tensors. By translation invariance, nonzero scalar invariance, the block sum bound and (4.3), there is c_{m}≥0 depending only on m such that for every flat

```text
Φ(R_{1})≤Φ(D;u)+c_{m}, Φ(R_{2})≤U+c_{m}. (4.4)
```

Let S be the product of the following equality tensors on these sites. In each coordinate direction take the 2m lines across [−1,1]^{2} at transverse coordinates −1+i/m for i∈[2m]. Place equality of alphabet Q^{r} between the ends of each line. On the two diagonals of the outer square also place equality of alphabet Q^{rq}. The value of S in a flat is exactly (8m+8√2q)rU. We prove

$$
S\preccurlyeq R_1^{\otimes(2m+1)}\otimes R_2^{\otimes\beta},\quad\begin{aligned}b_*&=8m(r-1)+10\tau mr+8\sqrt{2}\,qr,\\\beta&=\lceil b_*+1\rceil.\end{aligned}\tag{4.5}
$$

Cost of one grid with fixed counts. Take integers h,k^{′}≥1, g=2mh. At each fine square take k^{′} copies of a crossing. Replace the tensor there by the sum of the words in L_{0},L_{1},L_{2} having prescribed counts n_{a0},n_{a1},n_{a2} of sum k^{′}. Contract on shared sides by summing the common Q^{k′} label, and group the boundary at the prescribed sites y_{au}. Multiply by the two outer diagonal equalities of alphabet Q^{hk′q}. Denote the resulting tensor by W . Let 0≤µ_{a}≤n_{a0} be integers, M_{0}=∑_{a}µ_{a}. We claim that for every value Ψ on Λ, at the identity assignment,

```text
Ψ(W)≤(M_{0}/g)Ψ(R_{1})+b(W)Ψ(R_{2}), (4.6)
b(W)=(4(k^{′}g^{2}−M_{0}))/(g)+5τk^{′}g+8√2hk^{′}q.
```

Write σ=max_{E}d_{Ψ}(p,q)/‖p−q‖_{2}. If σ=0, every pair of sites is at distance zero, by the paths through the centre. All values vanish by movement. Otherwise divide the value by σ. By (4.3) the new value of R_{2} is at least U. Work with this normalized value, still denoted by Ψ.

If ∆<8√2−γ, the grid without diagonal factors costs at most 16gk^{′}U, by moving its 4g boundary legs from the origin, each a distance at most 4. This is at most hk^{′}qγU, and adding the diagonal cost hk^{′}q∆U proves (4.6). In the remaining case use Lemma 4.4 in a geodesic extension. Place each side initially at f(x_{au}), so both incidences of an interior side coincide. The contracted tensor costs at most the sum of the individual square values and the cost of moving the boundary. Indeed, take the tensor product using singleton alphabets on absent legs, regroup positions, and at each shared side apply the functional summing entries with the two indices equal. The resulting singleton legs can be dropped. The movement bound for the boundary is 4λgk^{′}U.

In square a group the local sum according to the set of the first µ_{a} occurrences of L_{0} in word order. Each group factors as those copies of L_{0} times a tensor on the complementary slots, since both the counts and the order condition involve only the word. Every side is at distance at most t from f(x_{a}). Thus the latter tensor costs at most 4t(k^{′}−µ_{a})U. For one selected copy, convexity from coincidence followed by movement gives an upper bound

```text
tΨ(R_{1})+U∑d([f(x_{a}),c_{au}]_{t},f(x_{au})),
u
```

since the target placement (c_{au})_{u} occurs in R_{1}. For the sum over sets, g_{Ψ}((f(x_{au}))_{u}) ≤4t, by the same movement bound on the binary diagonal. Thus the extra cost is at most 4tlog^{(}_{µ}^{k}_{a}^{′)}≤4tk^{′}log2. These upper bounds include zero tensors by nonnegativity. Summing gives total movement at most 5λgk^{′}U =τgk^{′}U, including the boundary. The binomial terms cost at most 4τgk^{′}U. Add hk^{′}q∆U≤8√2hk^{′}qU and undo the normalization. This proves (4.6). From counts to comparison. Fix a rate η>0 and accuracy exponent C≥1. Take an integer h≥2C and then an integer k≥2 large enough that

```text
3g^{2}log(kr+1)+1≤ηk/2.
```

For length n put j=⌊n/(hk)⌋+1, k^{′}=kr and M=jkg^{2}. Use j grids as above, with all crossings initially P_{Q}, including the outer diagonal factors in each grid. The product is S^{⊗hkj} up to local reindexing. Indeed the equality labels propagate along each row and column with a unique extension when the boundary agrees. Each coarse line groups h parallel fine lines, and the diagonal exponents multiply by j. By fixing extra letters at matched constants we obtain S^{⊗n} since n≤hkj.

<!-- Source PDF page 86 -->

In the expansion of all rM crossings approximate the real multiplier θ modulo one by θ^{′} ∈[0,1] with denominator 2^{M} to within 2^{−M} . The target entries are zero or one. Discard the sum of the terms with at least M occurrences of L_{2} after multiplication by θ^{′}. For each fixed set of these occurrences the other slots sum to P_{Q}−L_{2}, integral, while every L_{2} is even integral. The discarded sum therefore contributes an integral array. Among the remaining terms discard those with at least ρM occurrences of L_{1}. At a fixed boundary, the contraction of any word is bounded by the product of the local ℓ^{1} norms, since the assignments used form a subset of the independent assignments. The diagonal entries are zero or one. Thus the cumulative error modulo integers is at most

```text
2^{−M}+3^{rM}w^{−ρM}w^{2K1M}≤2·2^{−M}≤e^{−Cn}
```

for all large n. Here 3^{r}/w≤1/2 and M≥4m^{2}hn≥8Cn.

For the retained terms group by all counts, with at most (kr+1)^{3g2j} choices. Each group before multiplication by θ^{′} is a product of j tensors W as above. Its total number of L_{0} factors is at least M since r=ρ+2. Choose the µ_{a} across the j grids with total M by taking up to the available n_{a0} until the total is reached. Summing the two coefficients in (4.6) over this word gives

```text
∑M_{0}/g=M/g=2mhkj, ∑b(W)=4(r−1)M/g+5τjkrg+8√2jhkrq=b_{∗}hkj.
```

For fixed h,k the alphabet of grid types, including the choices of µ_{a}, is finite. Since hkj ≤ n+hk and j ≤n/2+1, for all large n the budgets α=n(2m+1), βn exceed the respective sums by at least j. By

Lemma 4.5 the grouped expansion therefore uses at most

```text
(kr+1)^{3g2j}e^{j}≤e^{ηn}
```

restrictions, using kj≤2n for large n. The external multipliers absorb θ^{′}, and integer leg entries are bounded by e^{O(n)} for these fixed parameters. Fixing the surplus output letters is a row selection and preserves the error bound.

For clarity, to obtain the sign and dyadic convention of Definition 3.2, run the construction with η/2 and 2C. Expand the integer matrices into O(n+1) signed digit matrices each, moving powers of two to the external coefficients. The number of legs is fixed. Each sign contraction is integral and bounded by ‖R_{1}^{⊗(2m+1)}⊗R_{2}^{⊗β}‖^{n}_{1}. Reduce each coefficient modulo one, then truncate to Ln binary digits for an integer L with Llog2 larger than 2C+η plus the logarithm of this base norm. The polynomial increase in count fits within e^{ηn} and the extra error is at most e^{−2Cn} for large n. The threshold may depend arbitrarily on C. This proves (4.5). Cancellation of the auxiliary costs. All tensors in (4.5) are nonzero integral. Monotonicity and (4.4) imply

```text
(8m+8√2q)rU≤(2m+1)(Φ(D;u)+c_{m})+β(U+c_{m}).
```

Require also U≥(2m+1+β)c_{m}, independently of the flat. Since β≤(8m+8√2q)r−8m+εm+2, we get

```text
(2m+1)Φ(D;u)≥(8m−εm−3)U≥(2m+1)(4−ε)U
```

by mε≥7.

We will use the marked positions of Theorem 3.12(ii), namely a =(0,−3)+8u with the translation applied to every leg. For the same hypotheses on D,Z as in Proposition 4.6, we have

```text
Φ(D;a)≥8(4−ε)logw. (4.7)
```

Indeed (T ; y) ↦→Φ(T ; (0,−3)+8y)/8 is a monotone flat, by the value laws and the distance normalization.

## 4.4 Substitution of approximate arrays

Definition 4.7 (Approximation for every multiplier). For a flat Φ and reals s,H,c, write 𝒫_{Φ}(T ; y; s,H,c) if for arbitrarily large integers m≥1 and every θ∈ℝ there exist a rational array D and an integral array Z on the alphabets of T^{⊗m} with

```text
‖θT^{⊗m}−D−Z‖_{∞}≤e^{−cm}, ‖D‖_{∞}≤e^{Hm}, Φ(D;y)≤sm.
```

The set of good lengths is common to all multipliers.

<!-- Source PDF page 87 -->

Lemma 4.8 (Prime conversion and changes of tensor). For integral T the prime-power hypothesis of Defini-tion 4.2 implies

```text
𝒫_{Φ}(T;y;max(s,0)+ε,H+ε,c) foreveryε>0.
```

For a nonzero integral T with 𝒫_{Φ}(T ; y; s,H,c) the following operations are valid.

(i) Restrict to a box containing the support, with unchanged parameters and unchanged value of T for every

flat.

(ii) If n(T ; y) ≤N and each position is moved by at most a≥0, replace s by s+aN and leave the other

parameters unchanged. If y=y^{′}∘f for a map to another finite leg set, pass to (f_{∗}T ; y^{′}) without changing the parameters.

(iii) For an integer ϱ≥1 pass to T^{⊗ϱ} with parameters (ϱs+ε,ϱH+ε,ϱc−ε) for any ε>0.

Proof. At a good length write q_{p}=p^{bp}, M=∏_{p∈B}q_{p} and k=⌊θM⌋. For q_{p}>1, choose 0≤k_{p}<q_{p} with k_{p}M/q_{p}≡k (modq_{p}), possible by pairwise coprimality. Take k_{p}=0 if q_{p}=1. Then k/M−∑_{p}k_{p}/q_{p}∈ℤ since the difference of the numerators is divisible by every q_{p} and hence their product. Therefore

```text
D=∑(k_{p}/q_{p})Y_{p} satisfies (k/M)T^{⊗m}−Dintegral.
p∈B
```

The error in replacing θ by k/M is at most 1/M, giving the claimed entrywise error. For nonempty B, the size bound is |B|e^{Hm} and the value bound is mmax(s,0)+g_{Φ}(y) log|B|, allowing zero summands. Both fixed losses are absorbed for large m. When B=∅ use M =1, D=0 and Z =kT^{⊗m}. No distinction among positive primes is needed, including 2.

For (i) select the same entries of D,Z. The value of D cannot increase, even if the result is zero. Zero padding recovers the original T , giving equality for it. For (ii) apply the movement bound on the power alphabets, whose log-size is at most mN. Regrouping the approximation repeats entries as needed, with the word coordinates transposed, and preserves value. In (iii), put l=⌈m/ϱ⌉, r=lϱ−m. Tensor the arrays with T^{⊗r} and reindex. This keeps the integral correction integral. For A=logmax(1,‖T‖_{∞}), the error and entry bounds are now e^{−cm+rA} and e^{Hm+rA}, and the value is bounded by sm+rΦ(T ; y). As 0≤r<ϱ and l is unbounded, the three advertised allowances εl suffice, regardless of the signs of s,H,c.

Lemma 4.9 (Substitution at the marked positions). Let Λ be a finite set of sites in the plane containing the four marked positions a, with inclusion e of the four legs. Evaluate tensors on Λ at the given positions. Let Φ be a monotone flat, X,b nonzero integral tensors on Λ, and |Q|=w≥2. Suppose for some M that

```text
n(X), n(b), log‖b‖_{∞}, logw ≤M, e_{∗}P_{Q}≼X⊗b.
```

If 𝒫_{Φ}(X; id;s,H,c) holds and c≥10M, then

```text
32logw≤s+Φ(b).
```

Proof. Fix 0<η≤ (log2)/2. At arbitrarily large good lengths l for X use the comparison with rate η, exponent 7M+1≥1 and multiplier 1/2. For each of its J≤e^{ηl} contractions approximate the corresponding 2^{−hj}X^{⊗l} by D_{j} modulo integers using Definition 4.7. Tensor with b^{⊗l} and apply the sign matrices. Both operations preserve integral corrections. At each output the contraction sums over at most e^{2Ml} inputs and the additional entries have size at most e^{Ml}. The sum of the substituted rational arrays therefore approximates (e_{∗}P_{Q})^{⊗l}/2 modulo integers with error at most

$$
e^{-(7M+1)l}+e^{(\eta+3M-c)l}
$$

and has entries bounded by e^{(η+3M+H)l}. Its value is at most

```text
l^{(}s+Φ(b)+g_{Φ}(id)η^{)}
```

by the product, restriction and sum bounds. A zero summand or an empty sum causes no problem since s≥0 by the approximation hypothesis and nonnegativity.

The four marked sites are distinct. Keep their relevant coordinates and fix the unused local ones, including all outputs on the other sites. These are restrictions, followed by removal of singleton legs, so the value cannot

<!-- Source PDF page 88 -->

increase. The target becomes P_{Q}l/2. Set W=w^{l}. Each error term above is at most W^{−6}/2 for l≥2, since M≥logw≥log2 and η≤ (log2)/2. The size bound is at most W^{|η+3M+H|/log2}. Apply (4.7) with ε=η for sufficiently large such l and divide by l. This gives

```text
8(4−η)logw≤s+Φ(b)+g_{Φ}(id)η.
```

Let η decrease to zero.

4.5 Encoding the finite tests

The remaining issue is uniformity. In the prime-power hypothesis the alphabet sizes, the set of primes and even the entry growth exponent may be chosen after the accuracy constant. The next lemma controls the auxiliary tensor using only the prescribed list, the tolerances and the fixed flat.

Lemma 4.10 (A comparison uniform in the tested tensor). Take Φ∈K, a finite list L of tensors positioned in 𝔻, and δ,κ>0. There exist a finite set Λ of sites containing a, a map π : 𝔻→Λ∩𝔻 moving points by at most κ, an integer ϱ≥1 and a real B_{0}≥ϱ|Λ| with the following property. Let u= (T ; y) have nonzero integral T , positions in 𝔻 and n(u) ≤N where N≥1. Suppose v_{∗}∈ℝ satisfies

```text
Ψ∈K, Ψ(l)≤Φ(l)+δ (l∈L) =⇒ v_{∗}≤Ψ(u). (4.8)
```

There exist an integer w≥2 and a nonzero integral tensor b on Λ such that, with X=((π∘y)_{∗}T )^{⊗ϱ},

```text
e_{∗}P_{[w]}≼X⊗b,
n(X), n(b), log‖b‖_{∞}, logw≤B_{0}N,
Φ(b)≤32logw−ϱ(v_{∗}−κN).
```

Proof. Remove zero tests, which impose no condition, and add a unit tensor with one singleton leg at zero. Index the resulting nonempty list by i, writing its terms as l_{i}. Choose ξ>0 with 4ξ≤κ and 4ξn(l_{i}) ≤δ for every i. Obtain γ>0 from Theorem 3.12(ii) at error ξ. By compactness take a finite ξ-net in 𝔻 with centres in the disk, adjoin the four marked points to obtain Λ, and choose π with displacement at most ξ. Let E consist of all ordered pairs of distinct sites except the two marked pairs in either order. It contains all four sides of the marked square. For each i clear denominators of the array of l_{i} by a positive integer and regroup onto Λ using π on its positions, obtaining a nonzero integral tensor U_{i}. Let f_{i}=Φ(U_{i}). The added unit has value zero for every placement.

Consider any monotone value Ψ on Λ at the identity assignment, normalized so that d_{Ψ}(p,q) ≤‖p−q‖_{2} on E. Denote the sum of its two marked distances by D_{∗}. The squared quadrilateral inequality gives D_{∗}≤32 since each side has square length 128 in the plane. We claim the disjunction

```text
D_{∗}≤32−γ, or
Ψ(U_{i})≥f_{i}+δ/4 forsomei, or
Ψ(T;π∘y)≥v_{∗}−2ξN.
```

Indeed, if the first fails, the spectral bridge gives a single Ψ^{′}∈K such that on every tensor z= (S; y^{′}) in the disk,

```text
Ψ^{′}(z)≤Ψ(S;π∘y^{′})+2ξn(z).
```

One ξn(z) is the bridge loss at the rounded positions and the other moves the positions back in Ψ^{′}. If the second alternative also fails, then Ψ^{′}(l_{i}) ≤Φ(l_{i}) +δ/4+3ξn(l_{i}) by moving the rounded positions back in Φ as well. Thus Ψ^{′} passes the tests, and (4.8) gives the third alternative.

For any integer a≥1 and Γ≥amax_{i}f_{i} define

```text
b=^{⊕}U_{i}^{⊗a}⊗R_{E}(Γ−af_{i}),
i
```

where the direct sum runs over the displayed products. This array is integral and nonzero. There is a constant c_{0}≥1, independent of a,Γ, such that

```text
n(b), log‖b‖_{∞}≤c_{0}(Γ+a+1), Φ(b)≤Γ+c_{0}.
```

<!-- Source PDF page 89 -->

In fact let d_{0}>0 be the least length on E, A≥1 the largest local alphabet size among the U_{i} and I_{0} their number. At each site the alphabet of b has size at most I_{0}A^{a}|E|exp(Γ/d_{0}+1), and the entry bound follows from max_{i}‖U_{i}‖^{a}_{∞} since the wire blocks have entries zero or one. The value bound follows from (4.3) and the block sum bound with additional loss g_{Φ}(id) logI_{0}. Conversely, for any value with max_{E}d_{Ψ}(p,q)/‖p−q‖_{2}=1, selecting block i gives

```text
Ψ(b)≥Γ+a(Ψ(U_{i})−f_{i}) (4.9)
```

by (4.3). In particular Ψ(b) ≥Γ by the unit.

Choose an integer ϱ>2c_{0}/κ, ϱ≥1, and set

```text
A_{0}=4ϱ/δ+1, t_{0}=ϱ/γ+ϱ+A_{0}max_{i} f_{i}.
```

These choices are independent of u,N,v_{∗}. Since Φ itself passes the tests, v_{∗}≤Φ(u) ≤N, by moving from the origin. Put

```text
v_{0}=max(0,v_{∗}−2ξN), w=⌈exp(t_{0}N)⌉,
a=⌈4ϱN/δ⌉, Γ=32logw−ϱv_{0}.
```

Thus 0≤v_{0}≤N, w≥2, t_{0}N ≤logw≤ (t_{0}+1)N, a≤A_{0}N, aδ/4≥ϱN, γlogw≥ϱN and Γ≥amax_{i}f_{i}. The displayed b has

```text
Φ(b)≤32logw−ϱ(v_{∗}−2ξN)+c_{0}≤32logw−ϱ(v_{∗}−κN).
```

Also n(X) ≤ϱ|Λ|N, since the regrouping uses at most the original full product alphabet at each site. All claimed size bounds follow with

```text
B_{0}=ϱ|Λ|+(t_{0}+1)+c_{0}^{(}32(t_{0}+1)+A_{0}+1^{)}.
```

Finally, by spectral comparison in Section 3, it suffices to show for every monotone value on Λ that

```text
D_{∗}logw≤ϱΨ(T;π∘y)+Ψ(b).
```

Indeed the left side is the value of the two regrouped equalities and the right side the value of X⊗b, which is nonzero integral. Divide the value by max_{E}d_{Ψ}(p,q)/‖p−q‖_{2} when this is positive. If it is zero, D_{∗}=0 by the side bounds. In the normalized case apply the three alternatives above. In the first, D_{∗}logw≤32logw−ϱN≤Γ. In the second, (4.9) gives Ψ(b) ≥Γ+ϱN≥32logw. In the third, nonnegativity gives Ψ(T ; π∘y) ≥v_{0}. Adding Γ to ϱv_{0} proves the bound in this last case.

Proposition 4.11 (Uniform lower bound for rational approximants). Let Φ∈K, let L be a finite list positioned in 𝔻 and δ,κ>0. There exists C>0 such that for every u= (T ; y) with T nonzero integral, positions in 𝔻, n(u) ≤N, N≥1, and every v_{∗},s,H∈ℝ, condition (4.8) and 𝒫_{Φ}(T ; y; s,H,CN) imply v_{∗}−κN≤s.

Proof. Use Lemma 4.10 with κ/3 and put C=10B_{0}+1. Take ε=min(κ/3,1)>0. For the tensor X supplied there, Lemma 4.8 gives approximation with parameters

$$
\left(\varrho(s+\kappa N/3)+\varepsilon,\quad\varrho H+\varepsilon,\quad\varrho CN-\varepsilon\right)
$$

by moving to the net, regrouping and passing to the fixed power. The last parameter is at least 10B_{0}N since N,ϱ≥1. With M=B_{0}N, Lemma 4.9 and the upper bound for Φ(b) give

```text
32logw≤ϱ(s+κN/3)+ε+32logw−ϱ(v_{∗}−κN/3).
```

Cancel and use ε≤ϱκN/3.

Theorem 4.12 (Minimal flat with the finite-prime estimate). There is a closed family K of homogeneous flats with a member Φ such that Ψ∈K and Ψ≤Φ pointwise imply Ψ=Φ. This member satisfies (4.1) for every positioned tensor u and every ε>0. Moreover, for every finite list L of tensors positioned in 𝔻 and every δ,κ>0 there exists C>0 with the following property.

Take any nonzero integral T positioned by y in 𝔻, u= (T ; y), and any N≥1, v_{∗},s,H∈ℝ and finite set B of primes. Assume suppT⊆∏_{v}B_{v} with ∑_{v}log|B_{v}|≤N and assume (4.8). If the prime-power hypothesis of

Definition 4.2 holds for Φ,u,B,s,H,c=CN, then

```text
v_{∗}−κN≤max(s,0).
```

In particular the constant is independent of H and of the set of primes. One can take K to consist of all homogeneous monotone flats.

<!-- Source PDF page 90 -->

Proof. Choose δ_{0}>0 and C_{0}∈ℕ as in Theorem 3.59. Failure of the strict four-point assertion for 𝒪_{∞} would give Theorem 3.12(iii) with rate δ_{0}log2 and exponent 2C_{0}+1. Choose a witnessing N beyond its threshold and use multiplier 2^{−C0N} . The number of terms is at most 2^{δ0N} and the error is at most e^{−(2C0+1)N}≤2^{−2C0N} , contradicting the obstruction. Consequently Theorem 3.12(i) gives a monotone flat. Select K,Φ by Lemma 4.1.

For the prescribed L,δ,κ, take the constant from Proposition 4.11 with κ/2. The prime-power hypothesis gives the approximation in Lemma 4.8 with ε=κ/2. Restrict it to the given support box. Each B_{v} is nonempty since T≠0, and the restricted tensor is integral and nonzero. The test condition persists because the value of T is unchanged for every Ψ. The new ambient log-size is at most N. Hence

```text
v_{∗}−κN/2≤max(s,0)+κ/2,
```

which suffices since N≥1. This also covers empty lists and the empty set of primes. For no legs the test with Ψ=Φ already gives v_{∗}≤0.
