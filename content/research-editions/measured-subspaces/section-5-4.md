<!-- Source PDF page 96 -->

5.4 A rank on paths

A tag will consist of a path and a real height. Order tags of the same path by height and leave distinct paths incomparable. Write 0 for the path trivial at positive times. For t>0, tx denotes the path with levels dilated by t. Set 0x=0.

Construction 5.9 (Two lists of tags). Fix a free ultrafilter 𝒰 on ℕ. For a rational matrix t give the columns tags (x_{i},c_{i}) and rows (y_{r},d_{r}), with all paths in Q_{+}. Choose a common finite supporting block I and a finite set E of positive levels for both lists. Such a set exists by finite range, monotonicity and left constancy. Use

Definition 5.8 at L=1, with coefficients t_{ri}, and at the upper endpoint use the same construction for the row tags, placing class lists at (b_{j}e,1) and giving the upper endpoint weights −d_{r}−c_{j}(y_{r}). For t≠0 define

```text
N(t)=_{j}lim_{→𝒰} (expΦ_{wt}(resultingtensor))/(|Ω_{I,j}|),
```

and put N(0)=0. This is a finite rank as in Lemma 5.4. It is independent of I,E, invariant under simultaneous renaming, and multiplicative on Kronecker products on disjoint blocks, pairing paths by ∔ and adding heights. Raising all column heights by c and all row heights by d multiplies the rank by e^{c−d}.

We will also use the following features of the construction.

(i) Along any chain of block partitions one may identify the balanced lists with a product of coordinate sets

so the class lists are coordinate prefixes. For each partition Y one has h_{j}(Y ) =2^{j}H_{I}(Y ) +O(j+1). For a path on this chain let n_{ν} be the coordinate sizes and ξ_{ν} the last positive level retaining coordinate ν, with zero for an unused coordinate. Then c_{j}(x) =(1)/(2)b_{j}∑_{ν}ξ_{ν}logn_{ν}.

(ii) On two disjoint blocks one may use the Cartesian product of their balanced lists for any matrix of paired

path labels. In this product the fully balanced lists have density α with |logα|=O(j+1). There are m translates by separate permutations of places covering each pair between k_{−} and k_{+} times, where logm=O(j+1) and log(k_{±}/m) =logα+o(1).

<!-- Source PDF page 97 -->

Proof. Write b=b_{j}, U=Ω_{I,j}. We can use separate class legs for each tag, with a dummy letter in inactive positions. Indeed, sending the index from the appropriate endpoint to any of these legs costs O(b) by a wire, uniformly in j. Conditional on it one can split and regroup letters at a common position. Repeated levels can be inserted at zero further cost. A class list seen at a level and at the endpoint can be copied anywhere between them for free by Lemma 5.5. The endpoint knows every class list. More generally if the list at a new level is a function of the list at a farther level, the same observation applies. The constant class needs only its tag. These arguments give equality of limiting values for any finite choices of levels.

Consider a single path. The partitions of U by the successive class lists have uniform fibres, since permutations of list places act transitively. Thus U can be written as a product of sets of sizes n_{ν} so that every list is a projection onto a coordinate prefix up to bijection. Choose bijections recursively on the fibres from coarsest to finest, adjoining the full word as the finest partition. Let ξ_{ν} be the last positive level at which a coordinate is retained, or zero if none. Only the copy at bξ_{ν} need be kept, since the others lie on the intervening segment. Then

```text
c_{j}(x)=(b)/(2)∑ξ_{ν}logn_{ν}.
ν
```

For a single decorated endpoint and a plain one at vertical distance l >0, the value with the correction subtracted and heights zero is

```text
∑(√ )
llog|U|+(1)/(2) l^{2}+b^{2}ξ_{ν}^{2}−l logn_{ν}.
ν
```

This follows by the triangle formula on each coordinate. The remainder is bounded since b^{2}log|U| is bounded. For unrelated paths at the two ends use the product of two such tensors for l=1/2, identifying the full words and summing at the middle position, an ordinary restriction. Thus each entry contributes a bounded normalized exponential. The sum estimate gives the same for the whole matrix. The ultralimit therefore exists.

Column substitution is possible by first suppressing redundant index copies on class legs, retaining the path identity wherever a class is needed. Split the endpoint letter by the matrix of the substitution. Only equal paths can be mixed, so the class data stay correct, and the new weight is no larger. Restore indices at cost O(b). The same proof works at the top since its height has negative sign. A triangular extra block can be removed by the lowest-degree rule in Lemma 5.7. On a block sum the index is visible at the two endpoints with g=1, while G=1+O(b). The two bounds for sums give exact addition after passage to the limit. Zero blocks can be suppressed. The height assertion follows directly from the total weights.

We spell out the change of block, since discarding even a polynomial factor in |U| here could affect the limit. For disjoint I,I^{′} the balanced lists for their union form a subset D of U×U^{′} of density α with |logα|=O(j+1). Indeed, for any fixed finite partition on the word alphabet the class-list count is the multinomial coefficient for the prescribed class frequencies. Thus

```text
h_{j}(Y)=2^{j}H_{I}(Y)+O(j+1)
```

for the corresponding block partition, by the factorial estimate log(m!)=mlogm−m+O(log(m+1)). This also gives additivity of the corrections for paired paths up to o(1), since the finite partition laws are products. Over D the class lists are pairs of the separate lists. For a Kronecker matrix with paired tags and added heights, the unnormalized tensor on the full product is itself a product, up to the index conventions already justified and the o(1) correction error. The comparison of the two sets of lists below works for every matrix with paired path labels.

Take m independent translates of D by uniform permutations of the two lists of places, acting separately. We can take logm = O(j+1) and make the multiplicity of every pair lie between k_{−} = ⌊(1−1/j)mα⌋ and k_{+} = ⌈(1+1/j)mα⌉, with k_{−}/k_{+} → 1. For example the exponential Markov bound for a binomial variable of mean mα gives failure probability at most 2exp(−mα/(3j^{2})) per point. Taking mα larger than j^{3}(1+log|U×U^{′}|) suffices by the union bound.

Supply an equality factor of size m on the two endpoints of the tensor on D. Send its index to all class legs at cost O(blogm) =o(1), and permute lists according to the index. Erase the extra indices away from the endpoints. At the endpoints one can now number the occurrences of each pair separately, with the same numbering at both ends. This gives a restriction to the full-product tensor with equality factor k_{−}. Conversely k_{+} copies of the full product suffice, by selecting occurrences, restoring indices, and reversing

<!-- Source PDF page 98 -->

the permutations. The two bounds differ by o(1) after subtracting the appropriate logarithms of the word counts, since log(k_{±}/m) =logα+o(1). This proves multiplicativity and, with a plain scalar on the extra block, consistency. A renaming on a common enlarged block merely permutes words and the corresponding class names.

Lemma 5.10 (Euclidean families). A finite chain of compatible Q_{+} paths on I and its nonnegative dilates admit a representation by vectors in a Euclidean space, with Gram matrix K_{I}. The restriction of the rank extends to all vector tags in that space, with

```text
N_{(}^{(}_{ζ,d}^{ξ,c}_{)}^{)}(1)=exp^{(}c−d+(1)/(2)‖ξ−ζ‖^{2)}. (5.3)
```

On any fixed nonzero matrix the logarithm of this extended rank is convex in the tags, including the heights. For disjoint blocks there is also a common extension in which the two paths lie in orthogonal summands and their sum represents the combined path. The assertion about K_{I} concerns the compatible chain only.

Proof. Use the simultaneous prefix coordinates of construction 5.9. The limits e_{ν} =lim2^{−j}logn_{ν} are the successive entropy increments of the refinements. Delete repeated partitions. Every remaining increment is positive since every word has positive probability. Use the scalar product ∑e_{ν}ξ_{ν}ζ_{ν}. The inverse entropy functions are precisely the retained lengths on intervals of these sizes, up to null sets. This gives the specified Gram matrix. On disjoint blocks use concatenated coordinates, by the balanced-list comparison in construction 5.9, applied to arbitrary lists of the three paths and their dilates.

For nonnegative coordinates the two copies of each word coordinate form an equality tensor on a trapezoid with parallel horizontal sides bξ_{ν},bζ_{ν}. After subtracting the two corrections and log|U|, its total contribution summed over ν is

```text
(1)/(2)∑(√1+b^{2}(ξ_{ν}−ζ_{ν})^{2}−1)logn_{ν}.
ν
```

This proves (5.3). To allow signed coordinates move both full words to abscissa −√b, leaving the matrix indices at zero abscissa, and keep a separate copy of each coordinate at bξ_{ν} or bζ_{ν}, as appropriate. Subtract an additional (1)/(2)√blog|U| at each end. For any fixed tags all horizontal lengths are eventually nonnegative and the same computation gives (5.3). A finite sum of these single-entry bounds suffices for existence of the normalized limit. The endpoint indices can still be sent for o(1), so substitutions of equal vector tags with the prescribed height order act by restrictions. Triangular deletion uses diagonal powers of a variable at the endpoints, and the two block sum bounds of Lemma 5.7 coincide in the limit since the half perimeter tends to one.

For agreement on the old tags first retain the full words also at abscissa zero. Appending both left copies costs at most √blog|U| by the rectangle perimeter and Lemma 5.5. For the reverse bound use the transitive translations on the product of cyclic sets of sizes n_{ν}. They act by letter permutations on all the old legs, preserving both tensor and weights. Let f(z) denote the value after appending one word copy at z, and g(z) the half perimeter including z. Take successive equally spaced points a,p,d on the segment from the leg reading the word to the desired new point. Introduce an independent translation h read at all old legs, the word u at p, and u+h at a moving point z. At z=p this has value f(p) +g(p) log|U|, since h can be read at p. At z=a its value is at most f(p) +g(a) log|U|, since u may be copied freely from the segment endpoints, and h supplied by equality. At z=d it is at most f(d) +g(p) log|U| by using u+h as original word and −h as translation. Convexity now gives

```text
f(d)−f(p)≥(g(p)−g(a))log|U|.
```

Sum over a subdivision and let its mesh go to zero, using continuity. Apply this first at one new position, then at the other. The half perimeter increases by exactly √b, since all old positions are on the right and on the two horizontal lines. Finally the old word coordinates at zero abscissa can be recovered on the segments at zero cost, sending the matrix indices for o(1) as needed. This proves agreement. In the extended representation the positions and weights are affine on fixed alphabets. Convexity passes to the limit, which is finite even after taking logarithms by restriction to one nonzero entry and (5.3).

## 5.5 Recovering the cuts of a vector

Realize the ranks of construction 5.9 and Lemma 5.10 separately by Lemma 5.4. Write r=rel locally, and use U(a),K(b) for the representatives. If B is a nonempty finite meet of the K(b), write A_{B}(a) =U(a) ∨B,

<!-- Source PDF page 99 -->

using the interval above B with B as zero. Finite joins of such spaces have finite size over B. In particular B=K(0,0) and A_{B}(0,0) give a measured quotient of mass one by (5.3). We suppress B in A_{B} when it is this particular bottom.

Lemma 5.11 (Transfer and changes of height). Fix a bottom B as above. In addition to A_{B}(a) allow as generators the images modulo B of

```text
{mz:z_{i}∈U(a_{i}), (pz)_{j}∈K(b_{j})foreveryj}
```

for finite rational matrices p,m with common input list. Thus the target constraints are imposed before passage to the quotient. The labelled ranks determine the dimensions and relative sizes of expressions in these generators formed by finite joins and meets, matrix images, and inverse images intersected with an already constructed space. This includes monotone limits with finite bounds. When the ranks obey the height rule of construction 5.9, raising all source heights by c and all target heights, including those of B, by d multiplies these sizes by e^{c−d}.

Proof. Each generator has the displayed presentation, taking p with no rows and m=1 for A_{B}(a). Its size is finite since the output is bounded by a sum of images of sources modulo B. Sums concatenate variables and add outputs. For a meet require the outputs equal modulo B by adding a row for every factor of B per coordinate. Images compose, and bounded inverse images introduce variables for the bounding space and another such equality. The dimension is

```text
( )
N_{m}^{p}_{B} −N(p),
```

where m_{B} repeats every output row with all labels in the meet for B. Indeed subtracting the size of the inputs modulo the first constraints from their size modulo all constraints gives the size of the first solution space modulo the remaining equations, by the chain law and (5.2). This proves both claims for finite terms. Contraction of distance under operations and monotone completeness give the limit assertions. Relative sizes between bounded terms are differences of dimensions after meeting. Thus containments as well as dimensions transfer.

Lemma 5.12 (Splitting a midpoint). In a Euclidean family, for any tag a, tag displacement h and finite bottom B as above,

```text
A_{B}(a)=(A_{B}(a)∧A_{B}(a+h))∨(A_{B}(a)∧A_{B}(a−h)).
```

For any finite join H of sources, put D_{H}(a) =H∧K(a). The order-dual formula is

```text
D_{H}(a)=(D_{H}(a)∨D_{H}(a+h))∧(D_{H}(a)∨D_{H}(a−h)).
```

For a=sa_{0}+ta_{1} with s,t≥0, s+t=1, we have

```text
U(a)≤U(a_{0})∨U(a_{1})∨B, H∧K(a_{0})∧K(a_{1})≤K(a).
```

For each such combination and ε>0 there is a finite bottom B^{′}≤B of the same form with

```text
r(A_{B}′(a_{0})∧A_{B}′(a_{1}),A_{B}(a))<ε. (5.4)
```

Proof. Use a+u for a height shift by a scalar u in this proof. At either endpoint the two convexity bounds are immediate and B^{′}=B suffices in (5.4). Take s,t>0. For the first convexity bound take the row of three ones, repeated for every target of B, with the third source variable and first two fixed. At either endpoint it has the rank of the first two columns by duplication. Log convexity and strictness prove the claim. Use a duplicated row for the dual.

To prove (5.4), first let B=K(d). Set d_{∗}=d−1, d_{i}=d_{∗}+a_{i}−a and

```text
P_{i}(u)=U(a_{i}+u), Q_{i}(u)=K(d_{i}+u), P(u)=U(a+u), Q(u)=K(d_{∗}+u).
```

By (5.3), r(P_{i}(u),Q_{i}(w))=r(P (u),Q(w))=ve^{u−w} with the same v for both indices. The cross terms have the same form with possibly different constants. Put B_{0}=Q(0)∧Q_{0}(0)∧Q_{1}(0).

We give the lattice calculation used to compare these pairs. For pairs of submodules in a common finite interval, replacing two pairs by their componentwise meet and join does not increase the sum of their relative

<!-- Source PDF page 100 -->

sizes. Indeed r(S,T ) =dimS−dim(S∧T ) using dimension over the interval bottom. The intersection map preserves meets and takes a join to at least the join of the intersections, so modularity proves the assertion.

For two increasing lists X_{i},Y_{j} of lengths p,q, the merged list at index m starting at zero is

```text
Z_{m}=^{∨} (X_{i}∧Y_{j})=^{∧} (X_{i}∨Y_{j}).
i+j=m i+j=m−1
```

Use indices 0,...,p and 0,...,q in the first formula with terminal terms top, and −1,...,p−1 and −1,...,q−1 in the second with initial terms bottom. For the equality, expand the meet of the joins in order of increasing i. With X_{i} increasing and the opposite list decreasing, the modular identity

```text
(X∨Y)∧(X^{′}∨Y^{′})=X∨(Y ∧X^{′})∨Y^{′} (X≤X^{′}, Y^{′}≤Y)
```

applies at each step, including the two end terms. The merged list is obtained by inserting the second list successively. Inserting Y in an increasing list W gives W_{m−1}∨ (W_{m}∧Y ), by sweeping the join to the right. In the first formula for Z_{m} the terms with j less than the newly inserted index are already below Y , and the old terminal term is X_{m−j}. Modularity gives exactly the new formula, with the new terminal term supplied by W_{m−1}. Thus the sum of r on the merged list is at most its original sum.

Fix η∈(0,1), integers k≥1, n>2k+2, and put p=⌈sn⌉, q=⌈tn⌉, y=kη. Choose Λ larger than every height parameter u in the lists below, and put T=P_{0}(Λ)∨P_{1}(Λ)∨B_{0}. For u=iη/s, 0≤i<p, take

```text
X_{i}=(P_{0}(u)∨P_{1}(u−y)∨B_{0}, Q_{0}(u)∧Q_{1}(u+y)∧T).
```

Take Y_{j} with 0,1 interchanged and u=jη/t, 0≤j<q. Both components are in [B_{0},T]. By subadditivity over sources and targets the relative sizes are at most v+Ce^{−y} with C independent of k,n,η.

For k≤m≤n−k, write l=m−1. The first component of Z_{m} dominates both

```text
P(lη), (P_{0}(lη)∨B_{0})∧(P_{1}(lη)∨B_{0}).
```

Indeed in each join with i+j=l the weighted average of the two height parameters is lη. Apply convexity for the first bound, and use that one parameter is at least the average for the second. The boundary term X_{m} alone suffices when present, since mη/s−ty≥lη and mη/s≥lη. The analogous inequalities hold for Y_{m}. For the second component use the join of meets. It is bounded above by Q(mη) using dual convexity on P_{0}(Λ)∨P_{1}(Λ) at i+j=m. The extra B_{0} is contained in all three target spaces, so the bound holds on T by modularity. For the boundary i+q=m use iη/s+ty≤mη, which follows from q≥tn and m+k≤n. Use the reversed inequality of indices for p+j=m, namely jη/t+sy≤mη.

The chain law and the sum estimate now give at least one such l for which

```text
r^{(}(P_{0}(lη)∨B_{0})∧(P_{1}(lη)∨B_{0}),P(lη)∨Q((l+1)η)^{)}
≤(n+2)/(n−2k)(v+Ce^{−kη})−ve^{−η}.
```

Indeed the cost of P (lη) against Q((l+1)η) is ve^{−η} before counting any excess. Make the bound small by taking η small, then k large, then n large. The loss on the left is unchanged by shifting all source and target heights down by lη. Indeed work modulo B_{0} and intersect the first term with P (lη) ∨Q((l+1)η) by introducing a variable in P (lη) and requiring the difference from the output to lie in Q((l+1)η). This condition respects the quotient because B_{0}≤Q((l+1)η), so Lemma 5.11 applies to the two finite dimensions being subtracted. Take B^{′} to be the shifted B_{0}. The shifted Q((l+1)η) lies under B, proving (5.4) for one target. For a general B, a finite join H of sources satisfies

```text
r(H∧K(0,−R),B)−→0.
```

For a factor K(ζ,d) of B, dual convexity bounds its contribution by r(H,K(2ζ,2d+R)), which tends to zero by (5.3). Sum over the factors. Apply the single-target result with K(0,−R) and meet the resulting bottom also with B. Write M for the resulting meet on the left of (5.4). Then M= (M∧U(a_{0}))∨B^{′} by modularity. For S=M∧U(a_{0}) and H=U(a_{0}) ∨U(a) we have

```text
r(S,U(a)∨B)≤r(S,U(a)∨K(0,−R))+r(H∧K(0,−R),B)
```

by restricting to H and using modularity again. This proves (5.4).

<!-- Source PDF page 101 -->

For the midpoint take a_{0}=a+h, a_{1}=a−h and fix η>0. Apply (5.4) to every pair a_{0}+iη,a_{1}−iη, −k≤i≤k, with total error below ε. Use a common deeper bottom by meeting all those obtained. Write X_{i},Y_{i} for the resulting increasing and decreasing lists over this bottom. Convexity places U(a−η) under each X_{i}∨Y_{i+1}. The modular identity in the merge calculation puts their intersection under the join of X_{−k},Y_{k} and the diagonal meets X_{i}∧Y_{i}. Over B the two end terms have size O(e^{−kη}). Each diagonal meet lies on one of the desired sides since either i≤0 or i≥0, and may be intersected with A_{B}(a) at the stated total cost. First let ε tend to zero and k to infinity, then η to zero, using height scaling and strictness. This proves the source formula.

For the target formula reverse the lattice and the arguments of r, interchange sources and targets and negate the height coordinates. The scalar formula is unchanged by symmetry of the squared norm, the two convexity bounds exchange roles, and the relative size of a dual source over a finite dual bottom scales by e^{c} under a dual source height increase c, by the row height rule. We detail the common shift in the reversed calculation. In the original order the loss to be shifted now has the form

```text
r(U∧K,M), M=(K_{0}∧H)∨(K_{1}∧H),
```

where H is a finite join of sources, U≤H is a source and K,K_{0},K_{1} are targets. Adjoining D=K_{0}∧K_{1} to both arguments preserves the loss. Indeed (M∨D) ∧H=M by modularity since D∧H≤M. Modulo D both expressions have presentations of Lemma 5.11, using a sum of source variables for H. The common height shift thus preserves this loss as well. All remaining steps used only lattice identities, size inequalities and the stated bounds, so the reversed calculation gives the displayed formula for D_{H}.

Lemma 5.13 (Cuts along a ray). At bottom K(0,0) put

```text
R_{e}(b;a)=^{∧}A(a+y(e,−b)), R_{e}(b;c)=R_{e}(b;(0,c))
y≥0
```

when the last argument is a scalar. The cuts are decreasing and left continuous in b, and satisfy

```text
R_{e}(b;a)∨R_{−e}(−b;a)=A(a),
R_{e}(b;a)∧A(a^{′})≤R_{e}(b;a^{′}),
R_{e}(u;c)∧R_{f}(v;c)≤R_{∨e+f}(u+v;c),
A(e,c)= R_{e}(b;c+b).
b∈ℝ
```

Finite joins of positive cuts at b and finite joins of opposite cuts at −b^{′} have zero intersection modulo the bottom whenever b>b^{′}, even with different base tags. For t<m the image of U(0,0)∧K(ye,−ym) modulo the bottom has excess tending to zero over R_{e}(t; 0) as y→∞.

Proof. All meets lie in finite intervals, with the term y=0 included, and can be approached by finite meets. Height continuity follows from Lemma 5.11 and the order of tags. It implies left continuity by taking each fixed y first.

For the first equality consider finite sets of parameters bounded by Y in both directions. Use (5.4) for all intermediate tags on the segments from a to a±Y (e,−b), with common deeper bottom and arbitrarily small sum of errors. Split at a over this bottom by Lemma 5.12 and restore K(0,0). Each side can be intersected with its corresponding finite list of intermediate spaces at a loss bounded by the sum of errors, by subadditivity against intersections. Take the errors to zero and pass to the decreasing limits. The converse containment uses y=0.

For independence choose b^{′}<m<b. At parameter y let S,T be the joins of the sources at the displaced tags from the two lists, prior to adjoining B=K(0,0). Put

```text
D_{+}=K(ye,−ym), D_{−}=K(−ye,ym).
```

Then r(S,D_{+}) +r(T,D_{−}) →0 by (5.3). In fact the vector differences in each pairing stay fixed and the two height differences have strictly negative slopes. Replacing S,T by S∧D_{+},T∧D_{−} therefore costs vanishing size. Their images modulo B have zero intersection. To see this set H=S∨T . Represent a common class

<!-- Source PDF page 102 -->

by s∈S∧D_{+} and t∈T∧D_{−}. Put X=B∧H and Y_{±}=H∧D_{±}. Since s−t∈X, the target formula of

Lemma 5.12 gives

```text
s∈(X∨Y_{+})∧(X∨Y_{−})=X≤B.
```

Thus the common class vanishes. Passing to the limit in the vanishing loss proves independence.

To localize, let D=R_{e}(b; a) ∧A(a^{′}) and fix b_{0} <b. Choose b_{0} <u<v<b with the dimension drop from R_{e}(u; a^{′}) to R_{e}(v; a^{′}) arbitrarily small, by subdividing the interval. The join of D with R_{e}(v; a^{′}) meets R_{−e}(−u; a^{′}) trivially by independence. Since the two cuts at u,−uspanA(a^{′}), this join has dimension at most that of R_{e}(u; a^{′}). Hence the excess of D over R_{e}(b_{0}; a^{′}) is arbitrarily small. Left continuity gives the second assertion. For the additional assertion take t<u<v<m with arbitrarily small dimension drop from R_{e}(u; 0) to R_{e}(v; 0). Join the indicated image with R_{e}(v; 0) and intersect with the opposite cut at −u. This intersection has vanishing size by the preceding argument with D_{±} for a slope between u,v. Indeed one can add U(0,0)∧K(ye,−ym) to S there at no extra cost against D_{+} by monotonicity of the target height. Use the finite upper join H=S∨T∨U(0,0) with S,T the original source joins. Since the two cuts at u,−uspan A(0,0), this bounds the excess over R_{e}(t; 0) by the small dimension drop plus a term tending to zero. For the third, localize the second cut at (ye,c−yu) and then use the parameter y in that cut. Intersect over y.

For the last identity the inclusion from the right uses y=1. For the reverse, take a grid b_{i} of mesh δ>0 and use the two lists of opposite cuts at base a= (e,c−δ). They span at each index. Thus A(a) is the join of the end tails and the cells

```text
R_{e}(b_{i};a)∧R_{−e}(−b_{i+1};a).
```

Indeed intersecting the decreasing list successively with the decompositions at the next indices gives this by modularity. The cells are in A(0,c+b_{i}) by the opposite cut at parameter one, hence in R_{e}(b_{i}; c+b_{i}) by localization. Both end tails vanish as the grid expands, using the bound from parameter one and (5.3). Let δ tend to zero.

Proposition 5.14 (Normal laws). In the path realization take the interval [K(0,0),A(0,0)] and put

```text
F_{x}(b)=^{∧}A(yx,−yb).
y≥0
```

These are filtrations with the renaming, compatible normal and disjoint addition laws of Definition 5.2. In a Euclidean family with ‖e‖=σ, the row of two ones with sources (e,c),(0,0) and target (0,0) has rank 𝔼max(1,e^{σZ1+c}).

Proof. First use a Euclidean realization and put F_{e}(b) =R_{e}(b; 0). The upper tail is bounded for every y≥0 by exp(−yb+y^{2}‖e‖^{2}/2). For b>0 minimizing gives the Gaussian bound, or zero for e=0. The split gives the corresponding lower tail bound via −e. Thus these are filtrations. Independence and the split show that the law for −e is the reflection of the law for e. Indeed at continuity points the two complementary masses sum to one by approaching from the strict inequalities, which determines the reflected law even at atoms.

Write µ locally for dimension over the bottom, also on larger finite intervals. Localization and monotonicity give

```text
R_{e}(b;c)∧A(0,c^{′})=R_{e}(b;c^{′}) (c^{′}≤c).
```

For an increasing finite grid b_{0},...,b_{m} the intersection of R_{e}(b_{i}; c+b_{i}) with the join of earlier terms is therefore R_{e}(b_{i}; c+b_{i−1}). It is bounded by this space since the earlier terms lie in A(0,c+b_{i−1}) and contains it by the preceding term. By the join formula in Lemma 5.13 and height scaling,

```text
∫
exp(c+‖e‖^{2}/2)=_{ℝ}e^{c+b}µ(F_{e}(b))db.
```

Indeed the finite join has size e^{c+b0}µ(F_{e}(b_{0})) plus the sum of (e^{c+bi}−e^{c+bi−1})µ(F_{e}(b_{i})). These are lower sums, bounded above by the integral, and grids on compact intervals approximate it from below. The supremum over finite joins is the dimension of the join. Scaling e by any positive real scales the filtration levels by that real. The tail integral is its exponential moment by Tonelli’s theorem. Reflection supplies negative parameters, so uniqueness of moment generating functions gives the centered normal law of variance ‖e‖^{2}.

For the two-column formula take the join of A(e,c) with A(0,0) in the same grid calculation. Terms of height c+b≤0 are now absorbed. Above height zero the increments start from height zero and give 1+∫_{0}^{∞}e^{t}µ(F_{e}(t−c)) dt. The same tail integration gives the asserted expectation.

<!-- Source PDF page 103 -->

By the sum inclusion in Lemma 5.13 and left continuity, F_{e}⊞F_{f}≤F_{e+f} . The two sides have equal means by the two-filtration formula of Section 2. The nonnegative difference of their tails therefore integrates to zero, giving equality everywhere by left continuity and strictness. For the joint law of F_{e},F_{f} , every positive linear combination now has the normal law with variance given by the squared norm of the same combination of the two vectors. Its joint moment generating function is finite everywhere by Cauchy–Schwarz and agrees with the Gaussian one on the open positive quadrant. Uniqueness there follows by exponential tilting at an interior point. This includes zero variances and singular covariance matrices.

The displayed definition on paths uses exclusively nonnegative dilates. Thus all identities just obtained on compatible pairs and on the triple given by two disjoint paths and their sum transfer by Lemmas 5.10 and 5.11. In particular the joint law depends only on the Gram matrix, giving the asserted formula for any realization by p,q,r. Renaming follows by applying the same transfer to the invariant matrix ranks. Assign the constant filtration at zero to unused paths.
