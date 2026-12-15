<!-- Source PDF page 121 -->

## 6 Stages 3–6. From paths to the arithmetic object

We first enlarge the alphabets and remove the restriction at negative times. The operation that removes the restriction adds a large common filtration to every column. To recover independent blocks we shall remove this common part on successive quotients of a flag. We then average over disjoint copies and, finally, realize the prime functionals as valuations. The last step will use two different notions of size in a local lattice, one at a fixed depth and one obtained by letting the depth grow.

6.1 Calculus of the tests

In this section a column with data (x,b) has label x and offset b. Write f(x,b ; x^{′},b^{′}) for the test with one row, two ones and the displayed data, where f =J or f =∆_{ℓ}. We use the same integral as for J with arbitrary unary filtrations y_{i} in place of F_{xi}, denoting this by J(V,y,β) when the inputs are filtrations. All tests evaluated by a scalar functional below are admissible unless a neutral identity block is explicitly being added to make them so.

Lemma 6.1 (Independent blocks). Suppose two families of selected spaces in a mass-one system over a field are closed under the generating operations and satisfy the product formula of Definition 5.2 across the families. Then for a matrix t, a space S from the first family and a unary U from the second,

```text
t(S∧U^{I})=tS∧U^{J} (t:I−→J inmatrixnotation).
```

For filtrations y,y^{′} with steps in the first family and z,z^{′} in the second, the joint law of y⊞z,y^{′}⊞z^{′} is the convolution of the joint laws of y,y^{′} and of z,z^{′}. Also (y⊞y^{′}) ⊞z=y⊞ (y^{′}⊞z).

Without any independence hypothesis, in a mass-one system

```text
dist(y⊞z,h⊞k)≤dist(y,h)+dist(z,k).
```

For a∈ℝ and η>0 the distance d_{µ}(y(a),h(a)) is at most ℙ{|U−a|≤η}+ dist(y,h)^{2}/η^{2}, with U of law y.

Proof. The product formula gives µ(S∧U^{I}) =µ(S)µ(U). Subtract the same formula for S∩kert and use rank-nullity. The indicated image inclusion is equality by dimensions. Taking t to be addition gives distribution of meet with U over joins from the first family.

First take finitely many levels in each of the four filtrations, including the extreme spaces. Regard them as finite flags. In the product of the four grids of possible values, replace an upper rectangle by the meet of its

<!-- Source PDF page 122 -->

four steps and a finite union of such rectangles by the join. We claim that the dimension is the mass under the product of the two pair laws. Build an upper set by inserting points in reverse order, all strict successors before a point. At a point let A,B be the two pair intersections and let A^{′},B^{′} be the respective unions obtained by increasing one of the two thresholds to the next level (use zero past the end). These unions are joins of intersections. The new rectangle A∧B meets the previous space in at least

```text
(A^{′}∧B)∨(A∧B^{′}).
```

By modularity and independence the gain is at most (µA−µA^{′})(µB−µB^{′}), exactly the point mass by

Lemma 2.6. Continue to the full grid. The gains sum to one, so every bound was equality. This also gives preservation of intersections of upper sets by modularity. Applying the rule to the threshold sets for the two sums proves the assertion about the law. For the associativity assertion the two expressions give the same upper set of triples, since the sum of two finite filtrations is evaluated by unions of rectangles.

For passage to limits we record that

```text
dist(y⊞z,h⊞k)≤dist(y,h)+dist(z,k).
```

For a common z, apply Lemma 2.7 first to the midpoint of y,z with test point the midpoint of h,z, then to the latter with test point y. The squared bound is dist(y,h)^{2}/4 before doubling. Use the triangle inequality for both arguments. Finite rounding and clipping converge by the marginal second moment as in Lemma 2.6. Convergence in filtration distance implies convergence of each step in d_{µ} at continuity points of its limiting tail. Indeed in the joint law with the limit the probability of disagreeing at a threshold a is bounded by the mass of [a−η,a+η] in the limiting marginal plus the squared distance divided by η^{2}, for every η>0. This proves weak convergence of the pair laws by rectangles at common marginal continuity points. Convolution is continuous for weak convergence of probability laws, by independence and the continuous addition map. This proves the limiting assertions.

Lemma 6.2 (Scalar estimates). In a preliminary model J obeys the first three bullet points of clause (iv) of

Definition 5.2. It is unchanged by multiplying one column by a nonzero integer, and is positively homogeneous in paths and offsets together. It is convex in offsets. For any f satisfying those three bullet points let s^{+} add a copy with data (x^{′},b^{′}) of a column of s carrying (x,b). For arbitrary real offsets,

```text
0≤f(s^{+})−f(s)≤f(x,b;x^{′},b^{′})−b.
```

For f=J or f=∆_{ℓ} with ℓ prime, using f≤J, any replacement of the labels satisfies

```text
|f(V,x,β)−f(V,x^{′},β)|≤∑dist(F_{xi},F_{x}′_{i}).
i
```

For arbitrary filtration inputs the same bound holds for J with the respective filtration distances, and

```text
J(V,(z⊞y_{i})_{i},β)≤J(V,y,β)+|ρ|z.¯
```

The supporting-weight inequality (5.1) passes to pointwise limits of the scalar tests, including ultralimits, with zero error.

Proof. A simultaneous admissible substitution of columns gives inclusion of the column spans at each threshold, up to an invertible row map. Projection to the lower rows of a triangular extension has the prescribed lower image and its kernel contains the upper diagonal image. These give both comparisons by integration. Block sums, identity tests and translations follow from the integral, since the Gaussian marginals have mean zero. Renaming is a hypothesis. Nonzero integer multiplication preserves rational column images. For ξ>0 the pair x,ξx is compatible with proportional profiles. The upper rectangles force F_{ξx}=ξF_{x} by strictness, so a change of variable gives homogeneity. Supporting affine functions at every point, supplied even for the empty prime set, give convexity.

Absorb offsets into the filtrations by translation. The joins Y (a) =^{∨}_{i}V_{i}y_{i}(a) form a filtration on the row power. Indeed left continuity follows by contraction and the two tail bounds follow from the column sums and the basis columns as for Definition 5.1, now with second moments. Its mean is the integral defining J. The column filtration after adding z is stepwise below z^{ρ}⊞Y , where z^{ρ} takes coordinate powers of the steps. This

<!-- Source PDF page 123 -->

follows term by term in the step formula, then by taking left limits, using continuity of image along monotone limits. Taking means proves the bound. When z is on an independent block, equality holds by the image identity of Lemma 6.1 applied to ∏_{i}y_{i}(a), and exchange of the finite column join with the inner join. Thus a common independent path makes no change. The integral replacement estimate follows by bounding the directed loss by the sum of the single-step losses and integrating, since ∫rel(y(a),y^{′}(a)) da≤ dist(y,y^{′}) by

Lemma 2.6.

For a general f obeying those three bullet points, change just one column v from (x,b) to (x^{′},b^{′}). Form s^{+} by retaining both, and let s be the old test. On top of s^{+} put one extra row with a new first column 1 of data (x,b), zeros above s, and a 1 above the new copy of v. Its value is at least b+f(s^{+}) by triangular comparison. It is at most f(x,b ; x^{′},b^{′}) +f(s), since from that block sum we may add v times the first row to the remaining rows, then subtract the old column of s from the first column. The composite substitution has matching labels and offsets. Deleting a copy cannot increase the value. This proves

```text
f(s^{+})−f(s)≤f(x,b;x^{′},b^{′})−b.
```

Under f≤J at equal offsets the right side is bounded by the analogous J difference, at most the filtration distance. Iterate and reverse. The same estimate permits adjoining a column already present with different data.

Finally the row simplices with the required support are compact. The entropy expression is continuous there by ulogu→0 at zero. Take a cluster point of the weights along the given limit and errors tending to zero, using a refining ultrafilter if needed. For each fixed offset comparison and each fixed finite prime set in the assertion all scalar terms converge, so the inequalities hold at the limit with the same margins for every comparison. Empty rows give the unique empty matrix.

## 6.2 Stage 3. Pullback to binary words

Theorem 6.3 (Change of alphabet). Every B_{X} yields a B_{Y} with the same measured rational system and the predicate Q_{+}.

Proof. Reserve disjoint infinite lists of binary coordinates for the elements n of Y . Interpret the first k bits of a list as the binary fraction u_{n,k}∈[0,1) and use the letter ⌊d_{n}u_{n,k}⌋. Write x^{(k)} for the path pulled back along this map at positive times and equal to ⊥ otherwise. It is supported on the corresponding finite binary block, belongs to Q_{+}, and the construction commutes with disjoint sums. On a fixed block the law of the decoded word converges to uniform, as the mesh intervals have length 2^{−k} and the coordinates are independent. The probability of disagreement between readings k and k^{′}≥k tends uniformly to zero, since only intervals meeting a boundary of a letter may disagree.

Here are details of continuity under this approximation. For a positive elementary path attached to a partition U write f_{U} temporarily for its filtration. For comparable partitions the squared distance is |H(U) −H(V )| by the compatible law, since the inverse profiles are indicators of entropy intervals. In general pass through U∧V , bounding the distance by the sum of the square roots of the two entropy increases. For two readings of a fixed partition of the word these increases tend to zero. They are the differences of the joint and marginal entropies of two variables on a fixed finite set whose probability of disagreement tends to zero. Entropy is continuous on the finite simplex, including along the diagonal laws.

For a path constant with value U_{j} during successive intervals of lengths c_{j}>0 on the positive axis before it reaches ⊤, its profile is the sum of c_{j} times these indicators. The filtration is the successive ⊞ sum of c_{j}f_{Uj} . Indeed every partial path and elementary summand is compatible with every other on this chain. The three distances for a partial sum, twice the preceding partial sum and twice the new summand are thus the Hilbert distances of their profiles. The new partial sum is the unique midpoint of the two doubled filtrations by Lemma 2.6. This proves the assertion by induction, including a path with no intervals. The contraction in

Lemma 6.1 now shows that F_{x}(k) is Cauchy, also for any two decoding maps on a common binary block whose word disagreement tends to zero.

For clarity, the limiting filtration exists in the original system. A d_{µ}-Cauchy sequence of spaces has a subsequence with summable successive distances. The join and meet of each subsequence tail have distance at most the sum of these distances from the start of that tail, by successive enlargement and intersection and monotone continuity. Their limits coincide. For x≠ 0 the marginal standard deviations of F_{x}(k) converge to √K_{I}(x,x) >0, by entropy convergence at the finite list of partitions. Indeed a nontrivial positive interval

<!-- Source PDF page 124 -->

has positive entropy. The Cauchy bound for the joint laws, using the threshold estimate in Lemma 6.1 and the uniformly bounded marginal densities for large k, gives d_{µ}-Cauchy steps at every threshold. Their limits decrease and have the limiting Gaussian tail. Strictness gives left continuity and the endpoints by dimensions. The moment bounds are Gaussian. For x=0 all filtrations are identically zero. Convergence holds in filtration distance too. The integral of the step distances tends to zero by dominated convergence using Gaussian tails. It is the expectation of the absolute difference in the joint law. Uniform fourth moments then give convergence of the squared differences in mean by truncation.

For a compatible pair, comparability survives pullback and the two Gram matrices converge by the interval description. The centered Gaussian laws therefore converge weakly, for example by convergence of their characteristic functions. The step limits give the asserted upper rectangles, with any zero marginal treated as a deterministic coordinate. Each finite subspace expression converges by contraction, so the product rule passes to the limit, and disjoint addition passes by Lemma 6.1. For a renaming, enlarge the common support to its block too. On the binary words match each decoded fiber bijectively to as much as possible of the fiber of its prescribed permuted word. The unmatched fraction tends to zero, since the finitely many proportions tend to the same uniform mass. Complete arbitrarily to a permutation. The disagreement estimate above compares these permuted pullbacks with the pullbacks of the permuted paths. Binary invariance gives the required dimension equality, including matrices without basis columns.

Define each prime value by the ordinary limit on the pulled-back tests. The limit exists by Lemma 6.2, which also proves renaming invariance by this same matching, and convergence of J to the new integral. The remaining test identities and inequalities pass directly, since equal labels stay equal and disjoint supports stay disjoint. Apply the compactness assertion of Lemma 6.2 to finish.

## 6.3 Stage 4. Removing the common lift

Definition 6.4 (Full model). A full model ℳ has the data and laws of B_{Y} with Q in place of Q_{+}. It has F_{0} =0, density of generated spaces in every arity and the scaling, lift and lift-isometry assertions of

Definition 2.11. Its J has the scalar laws of Lemma 6.2, and for compatible x,x^{′} on I,

```text
J(x,0;x^{′},θ)=θ+𝔼(dZ−θ)_{+}, d=‖τ_{x,I}−τ_{x}′_{,I}‖_{L}2, Z∼N(0,1).
```

Here the pair formula follows by integrating the two-column join, since its mean is the expectation of the maximum of the two shifted coordinates in their joint law.

We separate the scalar limit from its realization. In a single block the lift translates every inverse profile by r on (0,H_{I}(E_{I})]. In a larger block the lifted path is the sum of the old lift and the lift of 0 on the added coordinates. These follow by testing the two block words at each time. An unlifted profile on an enlarged block gains a zero interval between its positive and negative parts. Indeed at nonpositive times equality is imposed on the additional letters, adding their full entropy, and at positive times the entropy is unchanged. In particular the squared norm is independent of the block.

Lemma 6.5 (Scalar limit). Given B_{Y} , write J_{+},∆_{ℓ,+},F_{x}^{+} for its data. For each admissible test on Q supported on I, the limit

```text
J(V,x,β)=_{r}lim_{→∞}J_{+}(V,(λ_{r,I}x_{i})_{i},β)
```

exists. Fix any one free ultrafilter on the positive integers. For each prime ℓ define ∆_{ℓ} by the corresponding ultralimit. At nonprime indices assign arbitrary values as in Definition 5.2. This gives all the scalar laws of

Definition 6.4. The limits are independent of the chosen supporting block. On the tail of valid lifts, the lifted J_{+} is nonincreasing in the lift parameter. For every Q_{+} path u on I and every a≥0,

```text
F_{λ}^{+}_{a,Iu}=aF_{e}^{+}_{I}⊞F_{u}^{+}.
```

Proof. Once r is large enough, all the lifted paths are in Q_{+}, since their block partitions start at equality. For the displayed filtration formula the profiles add, and the paths are compatible. Thus the distances of half the left side to the two summands on the right are both half the distance between those summands, by the compatible law applied to their profiles. Uniqueness of the midpoint gives the identity. Lifts compose by addition. Thus the lifted J_{+} decreases by Lemma 6.2, and each functional is bounded below by the sum of offsets on any choice of standard basis columns, by column selection. The prime values are bounded above by

<!-- Source PDF page 125 -->

J_{+}. Enlargement of I adds a common independent path, so taking unions proves independence of support. This also lets us lift on one block in all finite scalar comparisons, enlarging to contain the renaming block when appropriate. Adding a common independent path before the lift adds its own lift on the other block. Hence the substitution, addition, triangular, translation, symmetry, independent addition and prime laws pass to the limit. Supporting weights pass by Lemma 6.2.

Positive scaling by ξ changes the lift parameter from r to ξr and multiplies the offsets by ξ. The ordinary limit for J gives homogeneity, and pointwise limits preserve convexity. Compatible paths remain compatible and their profile difference is unchanged, giving the pair formula. The integral replacement estimate will also apply to J once it has been realized.

Lemma 6.6 (Recovering ranks from integrals). Take any collection of admissible labels including 0. Suppose normalized rational models with unary filtrations y_{x} indexed by these labels have y_{0}=0 and a common pointwise limit J of their integrals on all admissible tests in these labels. Assume the marginal laws converge to centered normals of variances K_{I}(x,x) and the second moments are bounded for each fixed label. Then all dimensions of finite generated expressions have limits determined by J. These limits are realized in a normalized rational system with the limiting test integrals and with generated spaces dense. In particular equality of the limiting test integrals for two such lists implies equality of their column ranks at arbitrary real levels, even for matrices missing basis columns, provided integrals also agree after adjoining the neutral identity with any common offset. The statement applies to ultralimits as well.

More precisely, every finite generated expression has a presentation {Az : Kz=0, z_{i}∈D_{i}} by rational matrices A,K and designated steps D_{i}, allowing the full step y_{0}(0). Its dimension is the column rank of ^{(K}_{A}^{)} on these steps minus that of K on the same steps.

Proof. The only zero-variance label is 0. In fact a nonzero profile norm is forced by a positive interval of positive entropy or a negative interval of entropy strictly below the full entropy. If neither occurs, left constancy and the support rules give 0.

For any matrix V , temporarily without basis columns required, and levels a_{i}, let h(t) =µ(^{∨}_{i}V_{i}y_{xi}(t+a_{i})). Append the neutral identity with common offset c, giving a test integral

```text
∫_{∞}
|ρ|c+_{c} h(t)dt.
```

Consequently all integrals of h over bounded intervals have specified limits. The oscillation on [−η,0] is at most the sum of the marginal drops between a_{i}−η and a_{i}. For nonzero labels this bound tends to zero in the limit as η↓0, and for zero labels the steps are fixed and left continuous. Thus the averages from the left determine the limit at zero. Clearing denominators gives rational column ranks. Any expression is the image Az with Kz=0 and z_{i} in specified steps, allowing the step y_{0}(0) for unrestricted variables. Indeed images compose, joins concatenate inputs and add outputs, intersections equate outputs, and preimages introduce an unrestricted tuple whose image is the old output. Rank-nullity gives the dimension as the difference between the column ranks of ^{(K}_{A}^{)} and K on those steps.

Use Lemma 5.3 on a product along a refining ultrafilter, with completion if needed. The limiting marginal dimensions give actual filtrations, by order, strictness and the continuous normal tails for nonzero labels. On compact intervals the integrals of decreasing column dimensions converge by squeezing between upper and lower grid sums, with discrepancy at most |ρ| times the mesh. Outside such intervals the marginal bounds following Definition 5.2 give uniformly small integrals, by the bounded second moments after fixed translations. This proves realization of J. Restrict the selected spaces to the metric closures of the generated ones. All operations are continuous, so these are still a system, and monotone bounded sequences converge there. All displayed step data are retained.

We next construct the approximating systems used in this lemma. This gives a direct realization by finite flags and will allow two selected disjoint blocks to remain independent.

Lemma 6.7 (Slicing a common filtration). In a normalized measured rational system let T be centered with atomless marginal and let C be a finite decreasing flag from ⊤ to ⊥ cut from T , with endpoints included. Form the direct sum of the systems on its successive intervals [B,A] and put

```text
(gr_{C}S)_{[B,A]}=(S∩A^{I}+B^{I})/B^{I}.
```

<!-- Source PDF page 126 -->

Here intersections are taken before sums. For any finite filtration list y_{i} and integral V containing the standard columns,

```text
lim_{t→∞}supJ(V,(tT⊞y_{i})_{i},β)≤J(V,(gr_{C}y_{i})_{i},β)≤J(V,y,β).
```

Translating every graded filtration separately on each interval by −c_{[B,A]} changes the middle integral by −|ρ|∑_{[B,A]}c_{[B,A]}(µA−µB). For a single input y the resulting marginal is the law of U−c(V ) in the joint law (U,V ) of y,T , where c takes the chosen value on each slice of the flag. Grading preserves tT⊞y as tgr_{C}T⊞gr_{C}y for t≥0.

Suppose the product formula holds across two families as in Lemma 6.1 and C is in the first. In the graded system it still holds between all interval spaces from the first family, chosen separately in each summand, and the images by gr_{C} of the second family. These two new families are closed under the generating operations. On the second family gr_{C} preserves meets, joins, matrix images and inverse images, and total dimensions. In particular it preserves the sum ⊞ of two filtrations with steps in this second family. For y,z with steps respectively in the two original families, grading preserves y⊞z as gr_{C}y⊞gr_{C}z. Translating the first graded input on each interval translates this sum by the same amounts.

Proof. Each interval is a measured system by Lemma 5.3. In the finite direct sum use the tuples of selected spaces and the sum of dimensions. The grading preserves dimensions by telescoping. It preserves order, so is nonexpanding in d_{µ} by passage through common meets. It takes filtrations to filtrations with the same law and contracts filtration distance since step meets can only increase in dimension. Column joins of graded spaces lie below the grading of the join, giving the upper bound. Separate translations change the integral by the asserted constant by the ordinary translation formula on each summand. On [B,A] the tail at a after translation has mass

```text
µ(y(a+c_{[B,A]})∩A)−µ(y(a+c_{[B,A]})∩B).
```

This is the joint mass above the translated threshold in the slice between the two cuts of T . Summing gives the asserted law.

If one of two steps is a step of T , grading preserves their meet. Indeed write H for this step and S for the other. On the interval [B,A], if H≤B the two sides vanish. Otherwise B≤H since the steps of T form a chain. Modularity gives

```text
((S∩A)+B)∩(H∩A)=(S∩H∩A)+B.
```

Pass to the quotient by B. This includes the case of a cut strictly inside the interval. Consequently

```text
gr_{C}(tT⊞y)=tgr_{C}T⊞gr_{C}y.
```

Indeed the right side is below the left by the step formula, order and monotone continuity, and the first moments agree. Two ordered filtrations with equal means coincide by left continuity and strictness. By Lemma 6.2 the graded integral after this addition is at most the graded integral before it.

It remains to bound the grading loss after adding tT . Absorb the offsets and first clip the inputs to [−M,M] with M >0. Their shifted steps at a lie between T((a+M)/t) and T((a−M)/t) for t>0. Outside the windows |a−tb|≤M of the finitely many interior cuts T (b), all these steps lie in a single flag interval. On lower intervals the standard columns give the full power, on upper intervals zero, and on the active interval the column sum commutes with quotienting since it contains the lower power. Thus the loss is zero there. Inside a window both column dimensions lie between |ρ| times the two bounding tail masses. The difference of these masses is at most the mass of [b−2M/t,b+2M/t], tending to zero by atomlessness. The windows have fixed total length bound. This proves the lower comparison for clipped inputs. Clipping errors tend to zero uniformly in t by the two contraction estimates of Lemmas 6.1 and 6.2 and second moments.

For the independence statement, let B^{I}≤S≤A^{I} belong to the first family and D in arity J to the second. Arrays in (S/B^{I}) ⊙ (gr_{C}D)_{[B,A]} lift row by row to arrays in S⊙D. Indeed changes by B in each entry retain the column conditions, and the columns are already in A^{I}. The kernel is B^{I}⊙D. The resulting dimension is (µS−|I|µB)µD, proving the formula on summing. Closure of the first family follows by interval operations. On the second, the grading preserves meets, joins, images and inverse images. The natural inclusions for meets and joins are equalities because on each interval all dimensions from the second family are multiplied by µA−µB, including the original meet and join. For images apply the first identity of Lemma 6.1 with A as the independent unary space. For preimages use the inclusion into the new preimage and compare dimensions by rank-nullity, using the image of the full power and its intersection with the target. This proves closure.

<!-- Source PDF page 127 -->

Summing the interval factors gives one, so total dimensions on the second family are unchanged. For two inputs from that family, preservation of meets implies that the graded sum of the inputs is below the grading of their sum, by the step formula. Their means agree by dimension preservation and additivity of means. Thus equality holds. If y,z have steps in the first and second families respectively, grading preserves their step intersections by the product formula and inclusion, hence also their ⊞ sum by the same ordered-means argument. Translating the first input separately on each interval translates the sum by those same amounts.

Theorem 6.8 (Realization on all admissible paths). Every B_{Y} yields a full model ℳ, with the ordinary lift limit for J in Lemma 6.5.

Proof. Fix a finite nonempty block I for the moment and put T =F_{e}^{+}_{I}. It is atomless, since its variance is log|Ω_{I}|>0. For each positive integer n choose a finite flag of steps of T and constants c on the successive intervals approximating nT in marginal L^{2} within 1/n, by clipping and rounding. The weighted mean of c has absolute value at most 1/n. Grade F_{λ}^{+}_{n,Ix} and translate by −c separately on each interval, for each supported x whose lift is in Q_{+}. Use zero on missing labels and set the neutral label to zero exactly.

The graded and translated marginal before the last adjustment is the law of U_{n}−c(T ) in the joint law of the lifted filtration and T . Indeed the dimensions on a flag interval are differences of the two endpoint intersections. By compatibility U_{n}−nT in this law is centered normal of variance K_{I}(x,x), including variance zero. Thus the marginals converge as required in Lemma 6.6, with bounded second moments. The adjustment at 0 changes each test by at most |κ|/n. For any test whose lifts are now valid, its integral before adjustment is between

```text
J(s)−|ρ|/n and J_{+}(V,(λ_{n,I}x_{i})_{i},β)+|ρ|/n.
```

Indeed apply Lemma 6.7 at this fixed n and let the additional lift tend to infinity for the lower bound. Use a cofinal ultrafilter on pairs (I,n) ordered by inclusion and increasing n. For any fixed test all the estimates hold eventually, since enlarging the support only adds a common lifted neutral path on the complement. This proves existence by Lemma 6.6. Renaming invariance of J now gives invariance of every column dimension by the column rank assertion of Lemma 6.6.

For compatible paths, integration of the two-column join gives 𝔼(U−V −θ)_{+} after subtracting θ, in their joint law. This function for every θ determines the law of U−V by right derivatives. In particular its second moment equals the squared profile distance. Applying this also to x,ξx gives equality in the L^{2} proportionality relation, so F_{ξx}=ξF_{x} for ξ>0. Now apply it to ξx,ηx^{′} for arbitrary positive ξ,η. All the differences ξU−ηV have the prescribed centered normal law. Their moments of each order are polynomials in ξ,η, hence determine every mixed moment by equality on this open quadrant. The marginals are Gaussian, so 𝔼exp(c(|U|+|V|))<∞ for every c>0 by Cauchy–Schwarz. Expansion of the characteristic function therefore identifies the joint law with the centered normal of the required Gram matrix, even when singular. The lift formula follows by the compatible midpoint argument.

For arbitrary x,x^{′} on I their squared filtration distance is the limit of the squared distances of the two common lifts in B_{Y} . Indeed it equals

```text
∫_{∞}
2_{0} (J(x,0;x^{′},u)+J(x^{′},0;x,u)−2u)du.
```

Each summand after subtraction of u is nonnegative and, for the lifted tests, decreases from an integrable majorant at any common starting lift by Lemma 6.5. Use dominated convergence. Further lifting both paths by the same amount just translates the limit parameter, proving isometry. On disjoint blocks I,I^{′} we also get

```text
dist(F_{x∔z},F_{x}′_{∔z}′)^{2}=dist(F_{x},F_{x}′)^{2}+dist(F_{z},F_{z}′)^{2}
```

for x,x^{′} on I and z,z^{′} on I^{′}. Indeed in the lifted tests the union lift separates into the two block lifts, and

Lemma 6.1 adds variances of centered differences. Taking (x^{′},z^{′}) =(2x,0) and (0,2z) shows that half of F_{x∔z} is equidistant from F_{x},F_{z} at half their distance, using the same formula for (x,0),(0,z). This proves disjoint addition.

Independence after realization. It remains to prove the product rule for generated expressions, which involves more than the pair laws. Fix two disjoint blocks, enlarging by fresh coordinates to make both nonempty. On their union consider just the labels supported on either block. A label supported on both must be neutral, by

<!-- Source PDF page 128 -->

testing changes in each of the two disjoint words separately. Write every label as x_{i}∔z_{i}, using the neutral label in the unused block. Put T=F_{e}^{+}_{I}, T^{′}=F_{e}^{+}_{I′} , and

```text
Y_{i}=F_{λ}^{+}_{n,Ixi}, Z_{i}=F_{λ}^{+}_{n,I′zi}.
```

Take n large enough for all the lifts. For a,b≥0 let D(a,b) be the integral on the inputs (aT⊞Y_{i}) ⊞ (bT^{′}⊞Z_{i}), with the given offsets. It decreases in each parameter. Indeed another increment on the first side is a common centered addition to the full input by Lemma 6.1 and composition of lifts. The other side is treated by exchanging the two families. Thus J(s) ≤D(a,b) ≤D(0,0) by the diagonal lift limit.

Grade first along T , translating on the intervals by constants approximating nT as above, and grade next along the image of T^{′} with constants approximating nT^{′} in the same way. At each operation translate only the side being sliced and apply plain grading to the other side. By Lemma 6.7 the new families are independent and these changes on the two sides produce exactly the graded and translated sums. For each fixed b apply that lemma to D(a,b) in the first variable. The resulting test at a=0 lies between J(s) −|ρ|/n and D(0,b) +|ρ|/n. Its second input side still has the form bgr_{C}T^{′}⊞gr_{C}Z_{i} since grading preserves the second family’s operations and dimensions in total. By independence, addition of bgr_{C}T^{′} can again be made on the full inputs. The second application of the lemma therefore gives bounds J(s) −2|ρ|/n and D(0,0)+2|ρ|/n. The neutral contribution of either side has norm at most 1/n, preserved by plain grading on the other side. Replace those contributions by zero, changing the integral by at most 2|κ|/n. Each resulting label now belongs to its respective family, and has the required marginal limit by the one-block calculation.

As n→∞ these tests converge to the same J on the restricted list of labels. By Lemma 6.6 all expression dimensions converge to the ones already constructed, including those of the coordinate products and intersections defining S⊙T in the product rule. At every sufficiently large index that rule holds in the two graded families. This proves it in the full model.

## 6.4 Stage 5. Stabilization by weighted copies

Theorem 6.9 (Stabilization). Every full model yields a full model ℳ_{∗} with the general pair law of Defini-tion 2.11. For each test fix one choice of the data of Definition 2.10 common to all columns. Thus I_{j},q_{j},g_{jk},I_{jk}^{′} are fixed and only the paths x_{ij} on these blocks vary with the column i. Both J and ∆_{ℓ} for every prime ℓ are unchanged when the sums in the columns are replaced simultaneously by the corresponding normalized copies, with the offsets unchanged.

Proof. Use a finite positive weight list (w_{c}) with ∑_{c}w_{c}^{2}=1. Copy the entire alphabet index set into disjoint lists of coordinates of the same sizes, by separate injections on the second index of Y . Each path on a finite block can be moved to the corresponding copy by a finite renaming. These copied paths are independent of the extension of the coordinate identification. Write x[w] for the path sum of the copies scaled by w_{c}. This construction commutes with positive scaling, disjoint sums and simultaneous renaming, the last by performing the renaming in each copy. By Lemma 6.1 the joint law for x[w],x^{′}[w] is the law of ∑_{c}w_{c}(U_{c},V_{c}) for independent copies of the original pair. Both marginal laws and all distances between labels are unchanged. Compatible inputs therefore retain their original Gaussian law even if the new paths are no longer compatible.

Take N≥2 and put

```text
D_{N}^{′} ={d:disapositivedivisorof(N!)^{N}}.
```

For each d∈D_{N}^{′} take d copies of the coefficient (d|D_{N}^{′} |)^{−1/2}. The squared mass of each group is 1/|D_{N}^{′} |, and the maximum coefficient tends to zero, since the powers 2^{j}, 0≤j≤N, occur. For a fixed integer q≥1 replace each coefficient by q copies divided by √q. The new group from d matches exactly the old one from qd whenever qd∈D_{N}^{′} . For N≥q, the fraction of missing groups is at most ∑_{p|q}v_{p}(q)/N by counting the last v_{p}(q) exponents of each prime in the box of divisors. Thus the unmatched squared mass on each side tends to zero.

For a normalized-copy comparison use this matching with q=q_{j} separately on each block, simultaneously for all columns. The corresponding finite word identifications are bijections since both equality relations are transported. They combine into a renaming on a common finite ambient block. Indeed the matched subblocks are disjoint on each side, and the complementary word sets in that ambient block have equal cardinality. The case of an empty block has only the neutral path. After deleting all unmatched contributions the tests therefore agree by renaming. By the independent pair law the squared distance caused by deletion in a column is the sum

<!-- Source PDF page 129 -->

over j of the unmatched squared masses times ‖F_{xij}‖^{2}. It tends to zero. The replacement bound of Lemma 6.2 proves the desired asymptotic equalities, also when m=0.

Use one free ultrafilter on the integers N to take limits of the scalar tests on these weighted labels. They are bounded by comparison with all-neutral labels using Lemma 6.2 and the fixed marginal norms. All scalar assertions pass as before, including the compatible pair formula by the Gaussian law just proved and the normalized-copy assertion by the matching. For the realization keep the original admissible labels as indices and take y_{x}=F_{x[w]} in the approximating models. We have y_{0}=0 exactly. By convolution each marginal is the original centered normal, with second moment K_{I}(x,x) fixed. Thus Lemma 6.6 realizes these weighted limits. The product formula passes since weighted copies of disjoint supports remain disjoint. Renaming invariance passes to all ranks. Scaling holds because copying commutes with positive scaling and the neutral filtration is fixed. The isometry for lifts is an equality between distances of labels, all of which are unchanged. To see the two addition laws, take the three labels u,v,w in either original identity F_{w}=F_{u}⊞F_{v}. Use u=x,v=x^{′} and w =x∔x^{′} for disjoint supports, or u=re_{I},v =x and w =λ_{r,I}x for the lift, with u=0 at r =0. In the original model F_{w/2} has distance dist(F_{u},F_{v})/2 from each endpoint. The same is true in the limit, so uniqueness of the midpoint in Lemma 2.6 and scaling give the asserted identities. This does not require weighted copying to commute with lifts.

Finally let Σ be the covariance matrix of an original pair. For a fixed t∈ℝ^{2} its characteristic function at wt is 1−w^{2}t^{T}Σt/2+o(w^{2}), since the mean is zero and the Taylor remainder divided by w^{2} is dominated by a constant times the squared projection. Multiplying the factors gives exp(−t^{T}Σt/2) in the limit, as the sum of squares is one and the largest weight tends to zero. The characteristic-function continuity theorem gives weak convergence to the centered normal, also for singular Σ. Upper rectangles with nonzero marginal variances are continuity sets. A zero-variance coordinate is identically zero at every index and is tested separately, including at threshold zero. Their dimensions pass to the realized system by Lemma 6.6. This proves the general pair assertion.

Corollary 6.10 (The rational base). The stabilized model gives a rational field base with density and the independent product property.

Proof. Apply the column rank assertion of Lemma 6.6 to the two compared lists, appending neutral labels on every block. This gives the power identity for all matrices after clearing denominators. The same calculation applied to renamings gives invariance of the dimensions of every expression and of the meets of any two. Renaming expressions therefore defines isometries on the generated spaces, with inverse given by the inverse renaming. Extend by density and completeness. The action identities and compatibility with every finite operation extend by continuity. The remaining assertions are those of the stabilized model.
