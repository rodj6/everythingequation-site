<!-- Source PDF page 38 -->

## 9 Two integral structures on measured spaces

We turn to a geometric use of the construction. In this part even the original cost (6.2) suffices. We may, in particular, take the object just constructed. We first explain where the norm at infinity enters the degree. This will also specify which data are chosen.

9.1 The finite identities

Let W denote the rational carrier of an arithmetic object. We use the generating steps of [13, Definition 2.16]. A generated space is obtained from these unary subspaces and zeros by finite sums, intersections, rational matrix images and inverse images in finite powers of W . In particular the full spaces and external sums are allowed. Write µ for dimension and choose a degree d as in [13, Definition 2.17 and Theorem 7.19]. The choice is made on the entire system. All we use of d below concerns generated spaces. Put h_{0}=−d. This is nonnegative, invariant under the specified renamings, additive on external sums, zero on the full components and at most log 2 on a generating step.

For integral t on S⊂W^{n}, write K_{t}(S) =S∩kert, and use the summed local length

```text
Λ(t,S)=∑(logp)r_{p}^{(}L_{p}(tS),tL_{p}S^{)}.
p
```

For rational t, with q>0 integral clearing the entries, put

```text
a_{0}(t,S)=Λ(qt,S)−µ(tS)logq,
b_{0}(t,S)=h_{0}(S)−h_{0}(K_{t}(S))−h_{0}(tS)−a_{0}(t,S). (9.1)
```

<!-- Source PDF page 39 -->

Here b_{0} =−χ^{Q}_{d} in the notation of [13]. At a finite place the inclusion tL_{p}S ⊆L_{p}(tS) is used for integral matrices. The volume loss of an integer multiplier m≠ 0 on a lifted pure space of mass u is uord_{p}(m). Hence clearing denominators gives the same result for any q.

We give the exact estimates used below. For c_{0}=a_{0},b_{0} we have

```text
c_{0}(st,S)+c_{0}(t,K_{st}(S))=c_{0}(t,S)+c_{0}(s,tS). (9.2)
```

These functions add on external sums and depend only on the map on S. For f(n) =nlog(2n) and f(0)=0, an integral matrix with n columns, m rows and entries bounded by N≥1 satisfies

```text
h_{0}(K_{t}(S))+h_{0}(tS)+Λ(t,S)≤h_{0}(S)+µ(tS)logN+2f(n+m). (9.3)
```

For rational entries bounded by N>0 this holds with a_{0} in place of Λ, by clearing denominators. In particular

```text
b_{0}(t,S)≥−µ(tS)logN−2f(n+m).
```

These are the composition and matrix laws of [13, Lemmas 7.2 and 8.3]. In the finite part of (9.2) one inserts the intermediate lift of tS, whose intersection with the inverse kernel accounts for the second summand. The denominator terms cancel by µ(tK_{st}(S))=µ(tS) −µ(stS). For b_{0} use tK_{st}(S) =K_{s}(tS) to cancel the heights. In (9.3) the use of the image rank can also be seen by applying the injection and cut axioms to x↦→ (Nx,tx) with N the largest nonzero absolute entry and projecting onto the second block. The correction is µ(K_{t}(S))logN. For the zero matrix the inequality holds directly. Already t=diag(2^{i},1) followed by the second projection would give a false additivity assertion without the kernel term. The omitted finite cost would be ilog2.

9.2 Passage to sequences

Fix an ultrafilter 𝒰 on an index set and positive H_{i} tending to infinity along it. These are height scales, unrelated to the functional H. A large set is a member of 𝒰. We use the rational sequence field of [12, §2]. For a reduced fraction x=m/n, n>0, put h_{Q}(x) =logmax(|m|,n). Then

K={[x_{i}]∈ Q^{I}/𝒰 : h_{Q}(x_{i}) =O_{𝒰}(H_{i})},

e(x) =lim_{𝒰} H_{i}^{−1}log den(x_{i}), λ(x) =lim_{𝒰} H_{i}^{−1}log|x_{i}| (x≠0),

```text
A={e=0}, O={λ≤0}, k=A∩O.
```

Set λ(0)=−∞. Here A and O are subrings of K, O a valuation ring and k the field of negligible height. Equality always means equality on a large set. For the height ultraproduct see [2, Construction 11.9], and for the two height cuts in arithmetic see [11, §§2,6].

Choose a system and degree at each index, possibly the same ones throughout. In W_{∗}=∏_{𝒰}W_{i}, a K-vector space, allow the following actual subspaces of its finite powers:

```text
S=[S_{i}], S_{i}generated, h_{0}(S_{i})=O_{𝒰}(H_{i}). (9.4)
```

Only ambient arity is fixed. At index i all operations making S_{i} are finite, with no common bound on their number or the heights of coefficients in the presentation. Put

```text
rS=lim_{𝒰} µ_{i}(S_{i}), hS=lim_{𝒰} h_{0}(S_{i})/H_{i}.
```

Inclusion is equivalent to inclusion on a large set, since witnesses to failure could be chosen at the indices. The same argument with preimages proves that images of the represented maps are the represented images. These observations give independence of presentation. An actual nonzero space can have rS=0. We keep it.

For a matrix t over K use representatives in the fixed format. Direct sums preserve (9.4). Clearing all entries costs O_{𝒰}(H_{i}) in logarithmic height. In (9.3) each left term is nonnegative, so the kernel and image are allowed. Sums and intersections use the difference map on an external sum and projection of its kernel. Inverse images use the kernel of (t,−1) followed by projection. Hence all these operations preserve the class. The rank r is modular and obeys rank-nullity. We get finite limits

```text
a(t,S)=lim_{𝒰} a_{0}(t_{i},S_{i})/H_{i}, b(t,S)=hS−hK_{t}(S)−h(tS)−a(t,S).
```

Indeed a_{0}≥−µ(tS) logq at an index, and the upper bound comes from (9.3). The finite-place sum precedes the limit. For example, if p_{i} are distinct primes and H_{i}=logp_{i} along a nonprincipal ultrafilter on N, multiplication by p_{i} on a full component has a=1 although each fixed prime contributes zero in the limit.

<!-- Source PDF page 40 -->

Both functions retain (9.2). For matrices over A the a-loss is nonnegative, and for matrices over O the b-loss is nonnegative by the rational matrix bound. Coordinate projections on external products have loss zero. On a subspace, an invertible change with inverse on its image over the same ring has loss zero by (9.2). In particular this applies to shears by integral entries in the relevant ring. On S a nonzero scalar u has losses rSλ(u) and −rSλ(u) for a,b, respectively.

9.3 Graphs, indices and flags

A chart is a presentation X = S/U by allowed spaces U ⊆ S. It has rank rS−rU and chart degree d_{X}=hU−hS. A generic map g : S/U→T/V is a K-linear map whose full relation graph

```text
G_{g}={(x,y)∈S⊕T:y+V =g(x+U)}
```

is allowed. Kernels, images, sums of maps and compositions are formed by the preceding operations on graphs. An inverse, when it exists, uses the exchanged coordinates. For c=a,b, put

```text
p_{c}(g)=c(π_{S},G_{g}), j_{c}(g)=c(π_{T},G_{g})−c(π_{S},G_{g}).
```

The cost p_{c} is nonnegative. A map integral for this chart means one of zero cost. For a generic isomorphism, j_{c}(g) =p_{c}(g^{−1}) −p_{c}(g). We use the same definitions with subscript 0 at a finite index, where the b_{0}-cost can be negative.

A pair E consists of charts X_{A},X_{O} and a generic isomorphism ϕ : X_{A}→X_{O}. A generic map of pairs is a commutative square. It is integral if the maps g_{A},g_{O} have zero a- and b-cost, respectively. An equivalence is a generic isomorphism integral in both directions. An induced subobject is represented by an intermediate space in each chart, with the corresponding quotient subspaces identified by ϕ. We always require actual correspondence. For instance U ⊆S_{1} ⊆S gives subchart S_{1}/U and quotient S/S_{1}, with the other chart determined by transport.

Proposition 9.1 (Index formulas). For c=a,b, costs are subadditive under composition and add on direct sums. A matrix over the corresponding ring inducing a map has cost zero. On generic isomorphisms the indices are additive under composition and on induced flags. They satisfy

```text
j_{a}(g)+j_{b}(g)=d_{Y} −d_{X} (g:X−→Y). (9.5)
```

The degree of a pair is given by the two equal expressions

```text
degE=d_{XO}−j_{a}(ϕ)=d_{XA}+j_{b}(ϕ). (9.6)
```

It adds on induced flags and direct sums. Under a generic isomorphism g : E→F its change is degF−degE= j_{a}(g_{A}) +j_{b}(g_{O}). For integral g this is nonnegative, with equality precisely for equivalences.

Proof. The projection kernels for a generic isomorphism are V,U. Subtraction of the two formulas defining b gives (9.5). This is exact also at finite indices. The graph of a ring matrix is obtained from S⊕V by a shear. Projection to S therefore has zero cost. The direct sum assertions follow from the corresponding matrix laws.

For g : S/U→T/V , f : T/V →D/W^{′}, let L be the space of triples in the two consecutive graphs. First c(L→G_{g}) ≤p_{c}(f), where arrows in losses denote projection. Indeed, on G_{g}⊕G_{f} drop the final coordinate, then apply (x,y,y^{′}) ↦→y^{′}−y. The first cost is p_{c}(f), the second zero by a shear. On the kernel of the composite, the first map identifies with L→G_{g}, up to duplicating a coordinate. Now use (9.2) and nonnegativity. Project L to S through G_{g} and through G_{fg}. The kernel corrections in these two factorizations are product projections V ⊕W^{′}→V and V ⊕W^{′}→W^{′}, respectively. Hence

```text
p_{c}(fg)≤c(L→S)=c(L→G_{g})+p_{c}(g)≤p_{c}(f)+p_{c}(g).
```

For isomorphisms, projecting L to any one of S,T,D via either adjacent pair of coordinates likewise gives a zero correction. Subtract the projections to the two ends via G_{fg} and then via the middle coordinate to obtain

```text
j_{c}(fg)=j_{c}(g)+j_{c}(f).
```

For a corresponding flag write G=G_{g}, G_{1}=G∩ (S_{1}⊕T_{1}) and G^{¯}=G+ (S_{1}⊕T_{1}), the graphs of the restriction g_{1} and quotient g¯. Let P be addition from G⊕S_{1}⊕T_{1} to G^{¯}. Then

```text
p_{c}(g)=p_{c}(g_{1})+p_{c}(¯g)+c(P,G⊕S_{1}⊕T_{1}). (9.7)
```

Indeed factor (x,y,s,t) ↦→x+s first through P . On its kernel s=−x the correction is the map to y+t on G_{1}⊕T_{1}, of loss zero by a shear. Instead first drop y, then add s and forget t. This last map splits by a shear,

<!-- Source PDF page 41 -->

and the correction for dropping y is projection of G_{1} to S_{1} plus the identity of T_{1}. Equating the two expressions gives (9.7). Its last term is unchanged for the inverse, which proves flag additivity of j_{c}. In particular zero cost descends to the induced pieces.

Equation (9.5) gives (9.6). Apply the index cocycle to the commutative square, obtaining the asserted difference. For an integral map invertible generically this difference is the sum of the two inverse costs. This proves the equality assertion even when a nonzero subobject has rank zero.

Lemma 9.2 (Control before taking the limit). At a finite index suppress the index i. Write S/U,T/V for the charts of E and G for its graph. For any generated U⊆S_{1}⊆S let T_{1} be the corresponding numerator on the other side, ϕ_{1} the restricted map and B the trial subobject. Its finite degree is

```text
D(B)=h_{0}(V)−h_{0}(T_{1})−j_{a0}(ϕ_{1})=h_{0}(U)−h_{0}(S_{1})+j_{b0}(ϕ_{1}). (9.8)
```

Both estimates below hold independently of the trial, its description and the degree chosen at the index. The constant depends only on the two ambient arities.

```text
D(B)+h_{0}(T_{1})≤h_{0}(V)+p_{a0}(ϕ),
D(B)+h_{0}(S_{1})≤h_{0}(U)+p_{b0}(ϕ^{−1})+O_{n,m}(1).^{(9.9)}
```

In particular any sequence of trials with D_{i}(B_{i}) ≥ −O_{𝒰}(H_{i}) defines an induced subobject of E of degree lim_{𝒰}D_{i}(B_{i})/H_{i}.

Proof. The projection identities prove (9.8). For a_{0} the argument of (9.7) holds exactly, since the shears and split coordinate operations have zero integral loss. Drop the last two nonnegative terms of that formula and the inverse cost in the first expression of (9.8). For b_{0} use the same argument on the inverse flag. Each shear, duplication and inverse on its image used there has entries of absolute value at most one. By (9.3) the losses are bounded below by a dimensional constant with negative sign, and on applying the inverse they are also bounded above. The addition and the quotient projection in (9.7) have the same lower bounds. Thus the restricted inverse cost is at most the original inverse cost plus O_{n,m}(1). The forward projection cost is bounded below, giving the second inequality. These arguments use a bounded number of operations on the trial itself. The length of an expression defining the trial never enters. Now (9.9) bounds both numerator heights, and the restricted graph is their product intersected with G. Closure and the two projection formulas prove the assertion.

## 9.4 Recovering the rings on the scalar maps

Proposition 9.3 (Scalar and determinant formulas). On a chart X=S/U of rankr, multiplication by u∈K^{×} satisfies

```text
p_{a}(u)=re(u), j_{a}(u)=rλ(u),
p_{b}(u)=rmax(0,λ(u)), j_{b}(u)=−rλ(u).^{(9.10)}
```

Consequently on sums of full components the ordinary coordinate matrices of zero cost are exactly the matrices over A and O respectively. For a transition C∈ GL_{n}(K) on such components the degree is −λ(detC).

Proof. Write u=m/n in reduced representatives with n>0. For the chart S/0 the graph is parametrized by x↦→ (nx,mx). This has zero finite loss by an integral left inverse, proving the a-formula by the two projections. The parametrization x↦→ (x,ux) has integral graph map over O if λ(u) ≤0. Otherwise use the inverse. The signed b-formula follows from (9.5), and one of the two costs vanishes, giving the stated positive part.

Indices subtract on passing from S to S/U, proving both signed formulas there. The same argument for the norm ring applies on a quotient. For the finite ring complete the primitive column (n,m)^{t} by (c,d)^{t}, with nd−mc=1, using integral representatives of bounded scaled height by the Euclidean algorithm. This unimodular matrix maps S⊕U onto the full relation graph, since ny−mx∈U is exactly the condition on its two output coordinates x,y. Its first row gives the projection t(x,y) =nx+cy on the parameters. Precompose with l(x,y) = (x,ny). The map tl=n(x+cy) has loss rSλ(n), and l has loss rUλ(n). On the composite kernel the latter sends (−cy,y) to (−cy,ny) for y∈U, of zero loss since (−c,n)^{t} is primitive. Equation (9.2) gives a(t,S⊕U) = (rS−rU)λ(n), as required.

Compose a zero-cost matrix with coordinate injections and projections to test its entries. The converse was proved in Proposition 9.1. For an elementary shear the signed index is zero by the flag on the fixed coordinate and its quotient, even for arbitrary coefficients in K. Elimination and (9.10) give j_{a}(C) =λ(detC), proving the formula.

<!-- Source PDF page 42 -->

Thus a pair of free lattices over the two rings gives a measured pair by choosing bases and taking their transition. Changing bases produces an equivalence. The assertion on morphisms here concerns the ordinary matrix maps. More general relations have been allowed. On a space of generic maps the zero-cost maps are a module over the corresponding ring by direct sum, the diagonal and addition. If a spanning module is desired, take the K-span of those maps, equivalently the maps becoming integral after a nonzero scalar multiple by common denominators. One can intersect the two resulting spaces of squares. No finite generation in general is required, and r measures dimension without assigning fractional free rank to a module.

The product formula (9.5) explains the role of the norm-bounded chart. A finite index alone need not give the degree change on a measured subspace. The chart degrees in (9.5) absorb the contribution of the presentations, and (9.6) is independent of which projection we use. In the fixed-dimensional transition on full components one recovers the sign of [12, §2]. For a fixed test with k_{0} rows and l_{0}>0 columns, Ent(w) ≤k_{0}logl_{0}. Thus after division by H_{i} its contribution disappears at fixed format. The distinction between the two coefficients in (6.2) and (6.3) is a finite assertion which this limit alone cannot certify.
