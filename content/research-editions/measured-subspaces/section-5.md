<!-- Source PDF page 90 -->

## 5 Stage 2. From the flat to the binary pre-object

The construction has two parts which use the same tensor value. First we convert a family of matrix ranks into subspaces and recover the Gaussian laws from an exponential formula for rank one. Then we measure the loss in the tensor value at each prime. A weighted limit identifies the global term in the loss with an integral in the first construction.

5.1 The interface

Definition 5.1 (Tests and weights). For a specified predicate on paths a test s= (V,x,β) has finite row and column sets ρ,κ, an integer matrix V , path labels x_{i} and real offsets β_{i} indexed by the columns. It is admissible if all labels satisfy the predicate and every standard basis column occurs in V . For filtrations F_{x} in a normalized rational measured system put

```text
(_{∨} ) ∫
H_{s}(b)=µ V_{i}F_{xi}(b−β_{i}) , J(s)=^{(}H_{s}(b)−|ρ|1_{{b<0}}^{)}db.
i∈κ^{ℝ}
```

Use the total integral (zero on failure of integrability) and zero for infinite row sets if extending the notation beyond finite tests.

A weight matrix w has nonnegative entries, zero wherever V is zero, row sums one and column sums denoted by σ_{i}. Write

```text
ℋ(V,w)= ∑ w_{ji}log(|V_{ji}|)/(w_{ji}).
j,i:wji>0
```

We call the margins supporting at s if for every γ∈ℝ^{κ}

```text
J(V,x,γ)≥J(s)+∑σ_{i}(γ_{i}−β_{i}).
i
```

Write s⊕s^{′} for block diagonal sum, concatenating the labels and offsets. In an upper triangular extension only the upper right zero block is changed.

Definition 5.2 (Preliminary model). Use X with binary alphabets and predicate Q_{+} as in Definition 2.9. The preliminary model B=B_{X} consists of a normalized measured rational system M, filtrations F_{x}∈ℱ, and real test functions ∆_{ℓ} for ℓ∈ℕ. Values outside the domains of the following laws can be assigned arbitrarily.

(i) For any finite integer matrix V , any levels a_{i}∈ℝ, and Q_{+} labels x_{i}, the dimension of ^{∨}_{i}V_{i}F_{xi}(a_{i}) is

unchanged by a simultaneous renaming. This includes matrices missing basis columns.

(ii) For compatible Q_{+} labels on I the bivariate upper-tail identity of Definition 2.11 holds for every choice

of the three coefficients realizing their Gram matrix.

<!-- Source PDF page 91 -->

(iii) For Q_{+} labels x,x^{′} supported on disjoint finite blocks I,I^{′} we have F_{x∔x}′=F_{x}⊞F_{x}′. For spaces S,T in

any finite arities, generated from Q_{+} steps supported on I,I^{′} respectively, µ(S⊙T ) =µ(S)µ(T ).

(iv) For each prime ℓ put f=∆_{ℓ}. On admissible tests the following laws hold, with all tests in a comparison

required to be admissible.

• f(s⊕s^{′}) =f(s) +f(s^{′}) and f(1_{ρ},x,β) =∑_{i}β_{i}. • If V^{′}=PVQ with P integrally invertible, Q integral and Q_{ii}′≠0 implying x_{i}=x^{′}_{i}′, β_{i}^{′}′≤β_{i}, then f(s^{′}) ≤f(s). Upper triangular extension cannot decrease the value. • Simultaneous renaming preserves f. So does adding a common Q_{+} path to all labels when its support block is disjoint from a common support block for the labels. Adding c∈ℝ to all offsets adds |ρ|c to f. • Multiplying a single column by ℓ and raising its offset by one preserves f. Also f(s) ≤J(s).

(v) For any admissible s, finite set P of primes and ε>0, there is a weight matrix with supporting margins

satisfying

```text
∑(logℓ)^{(}J(s)−∆_{ℓ}(s)^{)}≤ℋ(V,w)+ε. (5.1)
ℓ∈P
```

The notation B_{Y} will mean the same conditions over Y with its specified alphabets.

For admissible tests the integral is absolutely convergent. Indeed, H_{s} decreases, is bounded by |ρ|, and on the positive half-line is bounded by the sum of the shifted marginal tails. On the negative half-line the deficit is bounded by the sum of the complementary tails from a choice of one basis column for each row. This uses external additivity and the finite first moments. Consequently J is additive on block sums. On an identity test it is ∑_{i}(F^{¯}_{xi}+β_{i}) by the tail formula for the mean. For empty rows J=0 even with nonempty columns.

## 5.2 Representing relative sizes and labelled ranks

We shall use systems of actual submodules even when a construction initially gives only equivalence classes. Here and below it suffices to perform constructions with the standard finite sets [n] and transport the results along bijections, since permutation matrices act invertibly.

Lemma 5.3 (Strict realization and completion). Over a commutative ring with unit the quotient of a relative system by zero symmetric distance admits a faithful realization by selected submodules, preserving the relative sizes, finite lattice operations, matrix images and inverse images. This holds also for its completion and for products over an ultrafilter with relative size given by ultralimit in [0,∞]. For a countably incomplete ultrafilter the product quotient is already complete. These statements allow infinite distances. Metric completeness implies monotone completeness.

In a strict monotonically complete system any selected B_{0}≤A_{0} in arity one with rel(A_{0},B_{0}) <∞ gives a measured system on A_{0}/B_{0} of that mass by using the intervals [B_{0}^{I},A^{I}_{0}] in every arity.

Proof. Put r=rel and d(S,T ) =r(S,T ) +r(T,S). The triangle inequality and monotonicities follow from the relative axioms as in Section 2. Both lattice operations contract r in each variable, by r(S,T ) =r(S∨T,T ) = r(S,S∧T ). For a matrix t one has

```text
r(tS,tT)=r(S,t^{−1}tT)≤r(S,T), r(t^{−1}S,t^{−1}T)=r(t(t^{−1}S),T)≤r(S,T).
```

Thus all finite terms descend to the quotient, whose order is the lattice order. The equivalence r(S,T ) = 0 ⇐⇒ S≤T there follows by comparing S with S∧T . The relative laws descend as well. In particular one can apply the chain law to arbitrary nested terms S,S∧T,S∧T∧U before passage to a limit.

For the ultraproduct take coordinatewise terms and the indicated limits. Addition on the compact extended nonnegative line is continuous. For completion take Cauchy sequences with ordinary limits of sizes. The two triangle bounds show that on a tail either the sizes are all infinite or they are finite and Cauchy. Constant sequences are dense by truncating a Cauchy sequence at a sufficiently late term. Approximating the nth member of a Cauchy sequence of classes by a constant within 2^{−n} proves completeness. In a product over a countably incomplete ultrafilter take a Cauchy subsequence with successive distances <2^{−j}, j≥1. Intersect the sets

<!-- Source PDF page 92 -->

where the representatives satisfy the first j such inequalities with a decreasing sequence of large sets with empty intersection. At an index in the jth resulting set and outside the next take the (j+1)st representative, and take the first elsewhere. Summing the geometric tail proves convergence. Bounded monotone sequences as in Definition 2.3 are Cauchy by the chain rule. The order is closed by continuity of meet.

Here are the details that recover an underlying module. In the abstract quotient every identity of finite subspace terms valid in the original systems still holds. This includes the unit and counit of image–inverse image adjunction, and

```text
pr_{1}^{(}(S×U)∧ker[t,−p]^{)}=S∧t^{−1}(pU).
```

Products are finite intersections of coordinate inverse images. A containment of terms is itself an identity after meeting with the right side.

Use formal scalar generators, giving each finite ordered tuple of distinct generators a support in the corresponding quotient lattice. Require coherence by image under projections and permutations. Initially take disjoint tuples with prescribed supports, one for every lattice element in every arity, using products across tuples and projection within them. Assign to tx the support tS if the tuple x has support S. Adding unused coordinates makes no difference.

Whenever tS≤pU adjoin a fresh tuple y of the input arity of p. For any larger old tuple containing x, of support S^{′} and with t extended by zero to t^{′}, assign to that tuple together with y the support

```text
(S^{′}×U)∧ker[t^{′},−p].
```

The displayed projection identity recovers S^{′}. Forgetting unused old coordinates commutes with this prescription, since the equation uses only x,y and the other old coordinates are existentially quantified in projecting S^{′}. This too is an identity of subspace terms. Project to assign all smaller supports. Well-order all requests on the current generators and handle them successively, taking unions at limit stages. Repeat this procedure countably often. Every request uses finitely many generators, so it is handled.

Divide the free module by all linear forms of support zero. They form a submodule since on a common finite support the corresponding rows vanish together, by adjunction with their kernels. Changing representatives does not change the support of a tuple of forms. Indeed the images of two matrices agree on the kernel of their difference, an identity of finite terms. Interpret U by all tuples of module elements whose support is ≤U. This gives a submodule, since a pair of such tuples has support ≤U×U and addition maps that product into U. Scalar multiplication works by the same image law. Meets hold by definition and inverse images by adjunction. Images hold by the witness construction, since support in the kernel of [t,−p] gives tx=py in the module. Products, hence also sums, are preserved. The initially prescribed tuples reflect order. This proves faithfulness, including arity zero where there is one element.

Finally S ∈[B_{0}^{I},A^{I}_{0}] represents S/B_{0}^{I}. An image in the quotient is represented by tS∨B_{0}^{J}, an inverse image by A^{I}_{0}∧t^{−1}T . The relative axioms restrict to these operations by meet reduction and the image law. A monotone limit stays in the interval by closedness of order. This proves the last assertion.

Lemma 5.4 (Realization of labelled ranks). Let C,D be preordered sets. Assign to each finite matrix t over a commutative ring with unit and column and row lists a,b in C,D a finite nonnegative rankN_{b}^{a}(t). Suppose the rank of zero is zero, and _{Nba′(tq)≤Nba(t),Nba′(pt)≤Nba(t)}

whenever nonzero entries of q,p go forward in their respective orders, i.e. q_{ij}≠0⇒a^{′}_{j}≤a_{i} and p_{ji}≠0⇒ b_{i}≤b^{′}_{j}. Assume block diagonal additivity and the lower bound by the sum of the diagonal ranks on upper triangular blocks. Then in a complete strict relative system there are increasing families U_{c},K_{d} of selected submodules such that for all factorizations t=pq

```text
⎛ ⎞
rel^{⎝}q∏U_{ai},p^{−1}∏K_{bj}^{⎠}=N_{b}^{a}(t). (5.2)
i j
```

For a rank with only column labels, unrestricted row contraction and a greatest column label, one can instead realize it as the dimension µ(t∏_{i}U_{ai}) in a measured system, with the greatest label giving ⊤.

Proof. We first prove the last assertion. For each list a and constraint matrix H on it take the free module on the input symbols e_{i} modulo the rows of H. Use the product over all these presentations as underlying

<!-- Source PDF page 93 -->

module. In each factor take the span of the classes of e_{i} with a_{i}≤c and use the product of these spans for U_{c}. Consider the submodules

```text
( )
S={Pz:Hz=0, z_{i}∈U_{ai}}, m(S)=N^{aH}_{P} −N^{a}(H).
```

The proposed size is nonnegative by row contraction. If S⊆S^{′} for a primed presentation, test on the classes of the generators in the factor (a,H) and zero in every other factor. Lifting the witnesses from the primed presentation gives a forward matrix θ with

```text
H^{′}θ=LH, P^{′}θ=P+L^{′}H.
```

In diag(H,^{(H}_{P′}^{′)}) add θ times the first input to the second. Subtract the multiples L,L^{′} of the first output from the other outputs. These operations and their inverses respect the labels. Reordering gives

```text
⎛_{H0}⎞
^{⎝}P P^{′⎠}.
0 H^{′}
```

The triangular bound gives N^{a(H}_{P}^{)}+N^{a′}(H^{′}) ≤N^{a}(H) +N^{a′(H}_{P′}^{′)}. Thus m is well-defined and monotone.

Products concatenate presentations and add sizes. Sums apply addition, intersections equate outputs, images compose, and inverse images introduce an unrestricted input whose prescribed image equals the old output. Top and bottom have presentations. For a matrix t the kernel in S adds tP to the constraints, and the image replaces P by tP . Row elimination of tP against P gives m(S) =m(S∩kert) +m(tS). Invariance under invertible coordinate changes follows by contraction both ways. Applying the formula to subtraction on a product proves modularity. Hence r(S,T ) =m(S) −m(S∩T ) satisfies the relative laws, the matrix law by applying the formula to S and S∩t^{−1}T . The greatest label supplies all unrestricted coordinates, and H empty realizes the prescribed ranks. Apply Lemma 5.3.

For two finite label sets, use as new column labels pairs (v,H) with v a row on C and H a D×C matrix. Order them by existence of forward f,g with v^{′}f=v, H^{′}f=gH. Composition gives transitivity. The greatest pair is (1,0) with 1 the row of ones, by f=diag(v), g=0. For a list of pairs indexed by i put K=^{⊕}_{i}H_{i} and

```text
( )
O(t)_{(j,d),(i,c)}=t_{ji}v_{i}(c), Ñ(t)=N_{O}^{K}_{(t)} −N(K),
```

using the displayed coordinate labels d,c also in K. Row contraction follows by tensoring the row map with 1_{D}. Permuting rows to group each constraint with the corresponding output gives the two block laws. For a forward substitution tq choose the witnesses f_{ij},g_{ij} for nonzero q_{ij} and use zero blocks elsewhere. Then θ= (q_{ij}f_{ij}), L= (q_{ij}g_{ij}) satisfy Kθ=LK_{new}, O(t)θ=O_{new}(tq). The preceding triangular comparison applies with L^{′}=0, since all its row operations now respect the row labels. This proves column contraction. Zero and nonnegativity follow by removing zero rows and by row contraction.

In the one-sided realization use the tags (e^{t}_{c},0) for U_{c} and (1,e_{d}1) for K_{d}. These are increasing by moving the distinguished coordinate forward. Compute the dimension for [t,1] with these two lists of tags. Removing unused coordinates, the constraints before subtracting the baseline are s_{j}=∑_{c}z_{jc} in rows labelled b_{j} and the outputs are (tx)_{j}+s_{j} repeated at every row label. Substitute

```text
z_{jc}^{′} =z_{jc}+ ∑ t_{ji}x_{i}.
i:ai=c
```

Both directions are forward. The constraints become s^{′}_{j}− (tx)_{j}, the outputs s^{′}_{j}. Subtract from each constraint the output with label b_{j}. This gives the direct sum of −t with the matrix for the K tags alone, allowing duplication or removal of a row with the same label. The baseline is unchanged by the zero constraints of the U tags. Thus µ(t∏U_{ai}∨∏K_{bj} ) −µ(∏K_{bj} ) =N_{b}^{a}(t). The matrix law gives (5.2). Empty lists give zero rank whenever the matrix has no entries. If either label set is empty, every allowed matrix has no entries, so the zero module with all required labels assigned its only subspace realizes all the ranks.

For arbitrary label sets take an ultrafilter on pairs of finite subsets together with a natural number, containing every cofinal tail in the product order. Use the finite constructions there, assigning zero to labels absent at a given index. Each required identity is eventually present and the natural number makes the ultrafilter countably incomplete. Apply Lemma 5.3.

<!-- Source PDF page 94 -->

## 5.3 Copying symbols and weighting a tensor

Lemma 5.5 (Cost of a copy). For a homogeneous flat Ψ, g(S) on a finite list of positions is half the perimeter of their convex hull, with a segment counted twice in taking perimeter. Suppose a symbol in [m] can be read at each leg of a nonempty S, with agreement on the support. Appending this symbol to a leg at q increases the value by at most

```text
(g(S∪{q})−g(S))logm.
```

Proof. For the copying assertion let T be the original tensor. If T=0, in particular if the support or any leg alphabet is empty, the copy also vanishes. Both values are zero by Ψ(0) = 0. The bound is nonnegative since summing out the extra leg of d_{2} gives g(S) ≤g(S∪{q}) and we use log0=0. We may therefore assume T≠0, so m≥1 and the copied tensor is nonzero.

We use the elementary bounds and convexity along simultaneous straight segments of Section 3. In particular simultaneous translation leaves values unchanged, since on a line of translations the value is convex and bounded by the sum of the costs of sending all letters from the first position. A lowest nonzero coefficient of a polynomial restriction has at most the original value. Indeed the coefficient in degree ne in the nth power, for initial degree e, is the power of that coefficient. Interpolation uses O(n+1) restrictions, which cost O(log(n+1)) beyond n times the original value.

Here are details of the copying operation. Pass to powers, regarding the common symbol as a∈[M], M =m^{n}. First suppose |S|=k+1, k≥1. Choose B ⊂[M] with log|B|=logM−o(logM) on which b_{1}+···+b_{k}=kb_{0} implies all entries equal. Indeed take d=⌊√logM⌋ digits in base D=⌊M^{1/d}⌋, each digit less than D/k, and retain a largest sphere of digit vectors of equal squared length. There are at most 1+dD^{2} radii squared, no carries in the equation, and strict convexity gives the assertion. The cases m=1 or bounded M are immediate when m=1 and otherwise may be omitted in the limit.

Supply an auxiliary equality tensor at S∪{q} of size (2k+2)M+1. By rational restrictions it realizes the equation

```text
∑k
a+ b_{ν}−kb_{0}=a^{′}, b_{ν}∈B, a^{′}∈[M]
ν=1
```

with b_{ν} output at the respective legs and a^{′} at q, retaining all old letters. In fact evaluate the product of the monomials of degrees a+k(M−b_{0}),b_{1},...,b_{k} at that many distinct rationals, extracting the coefficient of degree kM+a^{′} at q by interpolation. Impose the further lowest-degree condition

```text
(∑_{k} )
(a^{′}−a)^{2}=(a^{′})^{2}−a^{2}−2a b_{ν}−kb_{0} =0.
ν=1
```

The right side separates into leg contributions since all legs of S know a. Adding constants makes the exponents nonnegative. The result is the copied tensor times an equality tensor of size |B| on S. Subtract its value, divide by n and pass to the limit. For a singleton S simply send a on a wire. Erasing a copy by summation recovers the original tensor.

Applying this bound to an equality tensor gives diminishing increments under enlargement of a nonempty S. Positions in its convex hull add nothing, by convexity and repetition. A triangle costs at most half its perimeter. Put wires of size 2h+1 on the three edges and require the three wire letters to sum to 2h. The square of the error separates into vertex contributions since each pair of letters meets. Thus the lowest coefficient gives an equality tensor with ^{(2h}_{2}^{+2)} choices, any vertex knowing all three. Divide by log^{(2h}_{2}^{+2)} and let h tend to infinity. Triangulating a polygon from a vertex and subtracting the costs of the common diagonals by diminishing increments proves the upper bound.

For the converse write g(A) also for the value on the vertices of a polygon. The sequence g(A+[0,nv]) is concave in integers n≥0 by the union inequality on two successive translates with common part containing A+[v,nv] for n≥1. Since it dominates n‖v‖, the first increment is at least ‖v‖. Every centrally symmetric polygon is a translate of a sum of segments, one from each opposite edge pair. The sum has the given cyclic edge list, as seen by maximizing linear functionals around the circle. Thus the bound is exact there. Perimeter is additive under Minkowski sum, since the edge lists merge in angular order and parallel edges add. Apply convexity on the common index set of pairs of vertices to (1)/(2)(A+ (−A)). Its exact value is bounded by the average of the values on A,−A, each at most that same half perimeter. This proves equality throughout.

<!-- Source PDF page 95 -->

Definition 5.6 (Weighted values). For fixed positions write G=g(V ) with V here the leg set. We also use functions q of nonzero rational tensors on these legs which obey integral restriction monotonicity, product subadditivity, exact powers, the upper bound maxq+Glogk on sums of k terms (omitting zero terms), and

```text
q(T⊗d_{m}(S))=q(T)+g(S)logm (m≥1).
```

Here d_{m}(S) imposes equality only on S, with singleton alphabets elsewhere. For real weights w_{va} on the letters put

```text
∑
q_{wt}(T)=sup_{n,λ} (q((T^{⊗n})_{λ})+_{v,a}λ_{va}w_{va})/(n).
```

Take n≥1 and at each leg keep precisely the words with the indicated multiplicities λ, requiring a nonzero result. Use zero for the empty supremum. We always specify the weights when they are not clear from the tensor. The distinguished Φ of Theorem 4.12 itself qualifies at every placement.

Lemma 5.7 (Type estimates). Multiplicities of any coarser finite classes on which the weights are constant suffice. If d is the sum of the numbers of classes, the maximum at a fixed n lies within Gdlog(n+1)/n of the supremum. The following assertions concern nonzero outputs. In every sum omit zero tensors and count only the remaining indices, including in the readable-index formulas and the count k below. Weighted values obey the same product, power and equality laws, using additive weights and zero on independent equality factors. An integral restriction with nonincreasing total weight on each contributing summand cannot increase the weighted value. The same holds for the lowest nonzero coefficient of a restriction by polynomial matrices over ℤ satisfying this weight condition term by term. The sum bound sharpens to

```text
(∑ ) ∑
q_{wt} T_{i} ≤Glog exp(q_{wt}(T_{i})/G)
i i
```

for common weights, with the maximum convention at G=0.

For Φ one may use rational coefficients in both restriction rules and products are exact. Weights with the same total at each point of the support give the same value. Copying a common letter with zero additional weight still costs at most the bound of Lemma 5.5. The weighted value is convex in simultaneous affine motions of all positions and weights. For a sum with the summand index readable at all legs the last bound is exact. If the index is readable throughout S≠∅, the value is at least this bound less (G−g(S))logk for k summands.

Proof. All assertions concern nonzero outputs. A type can be repeated arbitrarily many times by restricting the corresponding larger type to the specified consecutive blocks, so a limsup suffices. A coarse type splits into polynomially many fine ones of equal total weight, and each fine one is a restriction. This proves independence of the classes. A type of a large power splits further according to the types of its consecutive blocks of length n, with a last shorter block. The number of choices is at most (n+1)^{d} per block. Within a choice the tensor is a product, and the shorter block contributes a bounded amount for fixed n. This proves the claimed error. The supremum is finite by restriction and boundedness of the weights.

For a restriction, split the input power into types before restricting to the output type. Use the sum bound over these polynomially many choices and the weight inequality on every nonzero part. The same argument applies to a lowest polynomial coefficient with integral matrices when the weight inequality holds term by term. Indeed in the power one may extract the required degree by first splitting it over the finitely many legs in polynomially many ways. The coefficient at a leg is an integral matrix. In particular triangular off-diagonal blocks can be erased using row and column exponents with constant sum on the diagonal and larger sum off it.

For products one can count the two marginal types separately. Each pair gives a product, and either counting rule refines to the joint letter types at polynomial cost. This proves subadditivity and the exact statements for equality factors and for Φ, using common multiples for the lower bounds. The same argument grouping a word into equal blocks proves the power law, by restricting a large type to its prescribed total counts across the blocks and conversely splitting those counts by block position. For a sum, expand its nth power by words of summand indices. Within a fixed composition (n_{i}) the number of words is ^{(}_{(n}^{n}_{i)}^{)}, and for each word the contribution including weights is at most ∑n_{i}q_{wt}(T_{i}). Indeed the output type is a restriction of that product and is an allowed type at power one. Sum first within each composition, then over polynomially many compositions. The multinomial theorem gives the stated estimate.

<!-- Source PDF page 96 -->

For Φ, when the indices are visible everywhere, retaining one composition gives, after legwise permutations, an equality factor on the index words times the product of the prescribed factors. The weighted value of this restriction gives the reverse bound by taking compositions approaching the proportions proportional to the exponentials. Equivalently the largest multinomial term is within a polynomial factor of the whole sum. Copying the indices to the remaining legs costs at most the stated difference by Lemma 5.5, applied to the index words in a type and then divided by the power. The same proof permits copying any common symbol with zero additional weight. Convexity follows by taking the supremum of the convex type expressions. In particular weights can be redistributed between legs whenever the total on the support stays fixed.

Definition 5.8 (The tensor of a test). Fix a finite binary block I and finite E⊂ℝ. For each column i require x_{i}∈Q_{+}, support on I, and levels in E. The last condition means E⊂(0,∞) and x_{i}(s) =x_{i}(t) if 0<s≤t and [s,t) ∩E=∅. With no columns all three conditions are vacuous. Write Ω_{I,j} for balanced lists u of 2^{j} binary I-words (each word equally often), j≥|I|. For a word a put

```text
[a]_{Y} ={b∈{0,1}^{I}:̃aỸb}∈𝒫({0,1}^{I}),
```

where the tildes denote extension by zero. Apply this rule entrywise to obtain [u]_{Y} . Set

```text
√ ∫_{∞}
h_{j}(Y)=log|{[u]_{Y} :u∈Ω_{I,j}}|, b_{j}= 2/2^{j}, c_{j}(x)=(1)/(2)b_{j0} h_{j}(x(t))dt.
```

At positions 0,(0,L), (b_{j}e,0) for e∈E use the common alphabet (κ⊔ρ) ×𝒫({0,1}^{I})^{[2j]}. Sum the coordinate tensors at

$$
\big((i,[u]_\perp),(r,[u]_\perp),((i,[u]_{x_i(e)}))_{e\in E}\big)
$$

with coefficients V_{ri} over i,r,u to obtain T_{j}(s). Give first-leg letters tagged i∈κ weight β_{i}−c_{j}(x_{i}) and all other letters weight zero. Unused letters may be suppressed.
