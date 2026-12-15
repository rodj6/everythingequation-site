<!-- Source PDF page 42 -->

## 10 A single flag for the measured polygon

A classical lattice has only finitely many slots in its list of slopes. Here even a single coordinate can support an interval of masses, and a nonzero subobject can have limiting rank zero. We shall maximize at every mass in one increasing family. The starting point is the optimization for ordinary pairs proposed in [5, Theorem A and (1)]. We write C for the function of mass called P there, reserving P for its support function. The arguments below use the ordinary degree axioms of Alpöge, Anonymous and Claude [13, Definitions 2.16–2.17]. They apply to the model with the improved entropy allowance as well.

10.1 The two transforms

Fix a pair X with charts S/U,T/V in arities n,m, transition ϕ and full relation graph G. Throughout this section subobjects are induced, as in Proposition 9.1. They range over all generated sequences of finite scaled height in the fixed ambient arities. No bound is imposed on the number of labels, operations or sizes of the coefficients in their presentations. On a large set G_{i} projects onto both numerators with respective kernels V_{i},U_{i}. Indeed these are finitely many equalities of represented subspaces. Thus it induces an actual isomorphism at those indices. Write R_{i} =µ_{i}(X_{i}) =µ_{i}(S_{i}) −µ_{i}(U_{i}), R=rX =lim_{𝒰}R_{i}. For a finite trial B with first numerator S_{B} at i, write µ_{i}(B) =µ_{i}(S_{B}) −µ_{i}(U_{i}) and use the unscaled degree D_{i}(B) of (9.8). Put

```text
F_{i}(s)=_{µi}sup_{(B)=s}D_{i}(B) (0≤s≤R_{i}),
P_{X}(t)=_{B}sup_{⊆X}{degB−trB} (t∈R), (10.1)
C_{X}(s)=_{t}inf_{∈R}{P_{X}(t)+ts} (0≤s≤R).
```

The finite trial ranges over generated subobjects at that index without any prior height restriction. As usual we can disregard indices outside a large set on which the presentation identities hold.

Lemma 10.1 (Support and flags). The function P_{X} is finite, convex, nonincreasing and R-Lipschitz. For every t its supremum is attained and

```text
P_{X}(t)=lim_{𝒰} P_{i}(t), P_{i}(t)=_{B}sup_{⊆Xi}{H_{i}^{−1}D_{i}(B)−tµ_{i}(B)}. (10.2)
```

Degree is supermodular on the subobject lattice. For Y ⊆X one has P_{X} ≤P_{Y} +P_{X/Y} , with equality for a direct sum with its summand flag. Equivalent pairs have the same support.

Proof. Use the uniform upper bound in Lemma 9.2. In particular D_{i}(B) ≤MH_{i} for one M on a large set, simultaneously for all trials. The zero trial gives P_{i}(t) ≥0. Take finite trials within 1/H_{i} of the supremum. Their degrees are bounded below by −|t|nH_{i}−1. The two bounds on intermediate heights in the same lemma now give admissible numerator spaces in both charts, and their graph is admissible by intersection. Thus these trials define a subobject whose objective is lim_{𝒰}P_{i}(t). Every subobject gives the opposite bound by taking representatives. The shape assertions follow from the affine functions in (10.1).

<!-- Source PDF page 43 -->

For a trial B the map B/(B∩Y ) −→ (B+Y )/Y is generically bijective and integral on both charts, by the identity matrices on representatives. The index formula of Proposition 9.1 thus gives

```text
degB+degY ≤deg(B∩Y)+deg(B+Y).
```

Rank satisfies equality. Apply these relations to the test on B using B∩Y and (B+Y )/Y in the two factors. For a direct sum use the direct sum of two trials for the reverse inequality. An equivalence transports subobjects in both directions with both costs zero by the flag formula, so preserves their ranks and degrees.

The zero and full trials give P_{X}(t) ≥max(0,degX−tR). For R>0 this bounds C_{X} below by the chord from (0,0) to (R,degX). Its upper bound is P_{X}(0). The finite concave function C_{X} is upper semicontinuous as an infimum of affine functions, hence continuous also at the endpoints by concavity. For R=0 it takes the single value P_{X}(0). We call C_{X} the polygon without implying piecewise linearity.

## 10.2 Complementary Gaussian restrictions

Work at one index and suppress i. Write W for the unary space. A mask will mean a generated unary subspace L on a block disjoint from the supports of the data being restricted. For an old space A in k coordinates write A_{L}=A∩L^{k}. By the product law [13, Definition 2.16(i)],

```text
µ(A_{L})=µ(L)µ(A).
```

This restriction preserves intersections. It preserves sums by inclusion, modularity and strictness at the finite index. For a rational matrix T it gives T (A_{L}) = (TA)_{L}, by applying the mass identity to A and to the kernel on A. It preserves inverse images relative to the restricted ambient space by intersection with the graph and projection. In particular we may restrict numerators, denominators and the full relation graph together. Whenever L,L^{′} are complementary in W , each old space is the internal direct sum of its two restrictions, by strictness again.

Such complements exist in every proportion. On a fresh singleton block I let e_{I} be the positive elementary path for equality on I and n_{I} the negative elementary path for the universal relation. In the neutral path these insert E_{I} on (0,1] and E_{I}c on (−1,0], respectively. The restrictions x_{I}(t) =x(t) ∨E_{I} take only equality on I and the universal relation. They are therefore comparable for all times. For an alphabet of size d their entropies take the values logd and zero. At every entropy level 0<h≤logd the last times at which these entropies are at least h are 1 and −1. The compatible Gaussian rule uses the Gram matrix of these two profiles in L^{2}((0,logd],dh) [13, Definitions 2.8–2.9,2.11]. Thus their joint step masses are the upper rectangle probabilities of (Z,−Z) for a centered Gaussian Z of variance logd. For 0<q<1 take a with P(Z≥a) =q. Then

```text
L=F_{eI}(a), L^{′}=F_{nI}(−a)
```

have masses q,1−q and meet of mass zero. Modularity and strictness give actual complements. Use 0,W at q=0 and W,0 at q=1. The first family is increasing and the second decreasing in q. Both raw heights are at most log 2.

Lemma 10.2 (Mixing trials). For two finite trials B,C choose these masks off the supports of the pair and both trials. Use B on L and C on L^{′} to form a trial Z, and interchange B,C to form Z^{′}. Then

```text
µ(Z)=qµ(B)+(1−q)µ(C),
D(Z)+D(Z^{′})=D(B)+D(C)+O_{n,m}(1). (10.3)
```

The same assertions hold for any fresh complementary masks with the same height bound. The error is independent of the presentations of the pair and both trials.

Proof. Take (S_{B})_{L}+ (S_{C})_{L}′ in the first chart. It contains U=U_{L}+U_{L}′. The direct decompositions show that the corresponding second numerator and the restricted graph are the analogous sums, and give the stated mass.

We need uniform control of addition. For generated A⊂L^{k} and B^{′} ⊂ (L^{′})^{k} set Y =A+B^{′} and let σ=[1,1] denote addition of the two blocks. We claim

```text
h_{0}(Y)=h_{0}(A)+h_{0}(B^{′})+O_{k}(1), Λ(σ,A⊕B^{′})=O_{k}(1). (10.4)
```

For arbitrary generated A_{1},A_{2} in k coordinates, apply (9.3) to addition and then to projection of its kernel. This gives

```text
h_{0}(A_{1}+A_{2})+h_{0}(A_{1}∩A_{2})+Λ(σ,A_{1}⊕A_{2})≤h_{0}(A_{1})+h_{0}(A_{2})+O_{k}(1).
```

<!-- Source PDF page 44 -->

This proves the upper estimate with loss included. Apply the inequality next to Y,L^{k}, whose intersection and sum are A,B^{′}+L^{k}. Apply it once more to B^{′}+L^{k}, (L^{′})^{k}, with intersection B^{′} and sum W^{k}. Adding, using h_{0}(W^{k}) =0 and the two height bounds, gives the reverse estimate and hence (10.4).

For any integral matrix T with l rows we also have

```text
Λ(T,Y)=Λ(T,A)+Λ(T,B^{′})+O_{k,l}(1). (10.5)
```

Indeed compute the loss of Tσ=σ(T⊕T ) in the two orders. In the first, the correction in the composition law is addition on the two separate kernels, since TA and TB^{′} are disjoint. In the second, the correction has image zero for the same reason. All three addition losses, on the original pair, on its kernels and on its images, are bounded by (10.4). This proves (10.5) even for matrices of arbitrarily large entries. The error can also be estimated in the sum of absolute local errors with weights logp, since each of the three local addition losses is nonnegative.

Use (10.4) on the chart spaces and (10.5) on the two graph projections in (9.8). Upon splitting B,C and Z,Z^{′} the same four pieces occur on the two sides, proving (10.3).

The sum in (10.3) suffices for interpolation. There is also a way to prescribe what each piece carries. It uses a sequence of symmetric choices, with bounds uniform in the number of choices.

Proposition 10.3 (Proportional restrictions). Fix any finite block J_{i} at each index. There exist increasing families of generated unary spaces E_{i}(q), 0≤q≤1, on fresh blocks with decreasing complements E^{¯}_{i}(q) and with µ_{i}(E_{i}(q))=q. If q_{i}→q_{∗} along 𝒰, restriction to E_{i}(q_{i}) multiplies ranks, scaled heights, both graph costs, signed indices and degrees by q_{∗} for all admissible data supported on J_{i}. For every such pair X, writing X_{E} for its restriction, one has

```text
P_{XE}(t)=q_{∗}P_{X}(t) (t∈R)
```

even when trials use arbitrary blocks. The complementary assertions hold with 1−q_{∗}.

Proof. First produce two steps exchanged by a renaming fixing the old block. Choose two fresh singleton blocks I,J with the same alphabet. Write ∔ for the path sum, given by join at nonpositive times and meet at positive times. Form

```text
x=e_{I}∔n_{J}, x^{′}=n_{I}∔e_{J}.
```

The independent-block convolution of the two pair laws [13, Lemma 6.1] gives (Z−Z^{′},Z^{′}−Z) for independent identically distributed copies of the Gaussian above. It applies by the disjoint product law to the two families generated separately on I,J. No compatibility of the summed paths is required. Thus L = F_{x}(0) and L^{′}=F_{x}′(0) are complementary, both of mass 1/2, and the coordinate exchange swaps them. Its action fixes every generator off I∪J.

Let w(A) denote either h_{0}(A) or Λ(T,A) for an integral matrix T . Both are nonnegative and invariant under the exchange [13, Definition 2.17 and Lemma 7.2]. By (10.4)–(10.5) we have, for A off the pair,

```text
w(A_{L})=w(A_{L}′)=(1)/(2)w(A)+O(1).
```

All errors here depend only on the input and output arities. For a single last coordinate use the elementary complements already constructed, now denoted by E^{(0)}(q),E^{¯(0)}(q). For these the same estimates and nonnegativity give |w(A_{E}(0)_{(q)}) −qw(A)|≤w(A) +O(1).

Use j independent pairs in addition to the last coordinate. From the tail of length j−1 and a new exchanged pair make

```text
E^{(j)}(q)=^{(}L∩E^{(j−1)}(min(2q,1))^{)}+^{(}L^{′}∩E^{(j−1)}(max(2q−1,0))^{)}.
```

Use the same recursion with barred tail spaces for the complement. Splitting the tail spaces over the new pair proves complementarity, nesting and the exact masses by induction. Restriction of A to this sum is the sum of the corresponding restrictions, by inclusion and equality of masses. By (10.4)–(10.5) and the exchange, the new value of w is the average of the two tail values up to a bounded error. At least one of the two tail arguments is 0 or 1, where the error in proportionality is zero. Consequently

```text
^{||}w(A_{E}(j)_{(q)})−qw(A)^{||}≤2^{−j}w(A)+K_{0} (10.6)
```

for one arity constant K_{0}, by summing a geometric series. The same bound holds on the complementary side with 1−q. The estimates apply even to A=W , bounding the resulting mask heights independently of j.

<!-- Source PDF page 45 -->

Choose j_{i}=⌈log_{2}(1+H_{i})⌉ at index i. For the old spaces and graph projections, w=O_{𝒰}(H_{i}) by (9.3). The same applies to the integral clearings of fixed-shape K-matrices of bounded scaled height. Denominator corrections scale exactly by the mass identity. Division by H_{i} in (10.6) proves the height and finite cost assertions. The other cost follows by the height identity including the restricted kernel, hence the index and degree assertions follow as well.

A trial in X might use the chosen mask block. At each index rename its auxiliary coordinates off that block, fixing J_{i}. This is possible because only finitely many coordinates occur and there are arbitrarily many places for each alphabet size. The trial retains its degree, rank and inclusion in X. Apply the same estimates, now with this enlarged old support, to obtain P_{XE}≥q_{∗}P_{X} and P_{XE¯}≥(1−q_{∗})P_{X}. Addition identifies X_{E}⊕X_{E}¯ generically with X and is integral in both charts. The degree identity forces both inverse costs to vanish by

Proposition 9.1. Hence the sum of the two supports equals P_{X} by Lemma 10.1, giving equality separately.

In particular C_{XE} (q_{∗}s) =q_{∗}C_{X}(s), also when q_{∗}=0. This argument gives proportionality for a constructed family. For unbounded presentations it leaves open the same assertion for every individual elementary mask.

## 10.3 Prescribed masses and simultaneous attainment

Theorem 10.4 (Attainment by one flag). For every pair X as above, there is an increasing family of actual induced subobjects (X_{s})_{0≤s≤R} with

```text
rX_{s}=s, degX_{s}=C_{X}(s)=_{B}max_{⊆X}degB. (10.7)
rB=s
```

The reverse transform is P_{X}(t) =max_{0≤s≤R}(C_{X}(s) −ts). If 0<s<R and s_{i}∈[0,R_{i}] are any prescribed masses with lim_{𝒰}s_{i}=s, then

```text
lim_{𝒰} H_{i}^{−1}F_{i}(s_{i})=C_{X}(s). (10.8)
```

In particular one may realize the maximum at such an s by trials of exact mass s_{i}. The simultaneous family in (10.7) prescribes limiting masses, and may have X_{0}≠0 or X_{R}≠X.

Proof. Finite interpolation. All masses occur at a fixed index, by mixing zero and full. The bound (9.9) gives an upper bound for F_{i} throughout the interval. Applying (10.3) to zero and full and using this upper bound for the swapped trial gives a lower bound throughout. Both bounds are finite at this index and O_{𝒰}(H_{i}) in absolute value along the sequence. At exact finite endpoint masses the only trials are zero and full by strictness.

Mix two trials with q=1/2. Both new masses are the midpoint, so taking suprema gives

```text
F_{i}((x+y)/2)≥(1)/(2)(F_{i}(x)+F_{i}(y))−K_{n,m}.
```

The constant is independent of x,y and i. For fixed x,y subtract the chord from F_{i}((1−θ)x+θy), and denote the resulting bounded function by g(θ). Write θ as a midpoint of one endpoint and a point θ^{′}∈[0,1]. Then g(θ) ≥(1)/(2)infg−K_{n,m}. It follows that infg≥−2K_{n,m}. Thus the concave majorant obtained by finite convex combinations exceeds F_{i} by at most 2K_{n,m}. Indeed on each finite set of points an optimal combination with prescribed horizontal coordinate uses at most two of them. With three positive weights one can vary the weights preserving their sum and the mean in a direction of nondecreasing objective until one vanishes.

Interior masses. At every interior point the finite concave majorant has a supporting line. Its scaled value at s_{i} therefore equals inf_{t}(P_{i}(t) +ts_{i}), since taking convex combinations does not change the support function. For s interior, both s_{i} and R_{i}−s_{i} are bounded below by a positive constant on a large set. Use

```text
P_{i}(t)+ts_{i} ≥ max{ts_{i}, H_{i}^{−1}D_{i}(X_{i})−t(R_{i}−s_{i})}.
```

The bound at t=0 and the bounded normalized degree of X_{i} confine the infimum to a fixed compact interval, enlarged if necessary for the limiting infimum. On this interval (10.2) is uniform along 𝒰, by a finite net and the common Lipschitz bound n. The error 2K_{n,m}/H_{i} vanishes. This proves (10.8). Trials within one unit of F_{i}(s_{i}) define an admissible subobject by (9.9). Conversely every subobject of ranks has degree at most C_{X}(s) by (10.1).

Endpoint masses. At the two ends,

```text
C_{X}(0)=_{j}lim_{→∞}P_{X}(j), C_{X}(R)=_{j}lim_{→∞}^{(}P_{X}(−j)−jR^{)},
```

by monotonicity of the respective expressions. Choose optimizers B_{j} for P_{X}(j) by Lemma 10.1. Then jrB_{j} ≤ degB_{j} ≤ P_{X}(0) and degB_{j} ≥ P_{X}(j). The upper bound degB_{j} ≤ C_{X}(rB_{j}) and continuity give

<!-- Source PDF page 46 -->

convergence of the degrees to C_{X}(0). For optimizers B_{j}^{′} at −j use j(R−rB_{j}^{′}) ≤ P_{X}(0)−degX and degB_{j}^{′}≥P_{X}(−j) −jR. This gives the other endpoint, including the case R=0.

To attain these limits, choose decreasing large sets A_{j} on which H_{i}≥j, the representatives at stage j are valid and the errors in mass and normalized degree from their stage limits are at most 1/j. Take finite intersections with all earlier sets to ensure nesting. At i use the largest j with i∈A_{j}, using the zero trial if there is none. This index is finite and tends to infinity along 𝒰. The diagonal trials have the required limits and are admissible by (9.9). This proves individual attainment at every mass. The reverse transform follows by taking the maximum of the objective over those masses.

A flag on a finite set of masses. Include 0,R and temporarily defer any requested point interior to a nondegenerate affine segment of C_{X}. Include both ends of each corresponding maximal segment. These segments are closed by continuity, and their endpoints belong to no such interior. Choose maximizers at the retained masses. For maximizers B,C at x<y among them, the meet and join have masses x−δ,y+δ for δ≥0. Supermodularity gives

```text
C_{X}(x)+C_{X}(y)≤C_{X}(x−δ)+C_{X}(y+δ)≤C_{X}(x)+C_{X}(y)
```

by concavity. For δ>0, equality makes the two outer secant slopes equal, forcing affinity throughout [x−δ,y+δ]. This contradicts the choice of x,y. Thus δ=0 and the meet and join are again maximizers of their respective masses. From left to right replace each new choice by its join with the preceding choice. This gives literal inclusions, even though the limiting rank need not be strict.

Between adjacent retained choices B ⊆ C of masses x < y bounding an affine segment, take nested representatives on a large set. Use C on L and B on L^{′} with q= (s−x)/(y−x). The mixture and its swap lie between B,C. Both are admissible by (10.3) and (9.9), since their degrees sum to the endpoint sum up to bounded unscaled error and each has a uniform upper bound after scaling. The limiting upper bounds for their degrees are C_{X}(s) and C_{X}(x+y−s). By affinity these sum to C_{X}(x) +C_{X}(y), so both are attained. The first mixture in each numerator is the sum of the smaller numerator and the L-restriction of the larger. Using one increasing family of L’s gives the required nesting at every deferred point of this segment.

One flag for all masses. For R>0 do the finite construction on the j equal subdivisions of [0,R]. Repeat the decreasing-set diagonal, now requiring all inclusions, chart and graph identities at stage j, and errors at most 1/j in mass and scaled degree at every grid point. At each index use the resulting finite flag for all s, choosing the grid point immediately at or below s. The mesh tends to zero along 𝒰, so continuity gives (10.7). The lower bound for C_{X} and (9.9) bound the intermediate heights uniformly. Inclusions hold on the same large set for every pair of parameters. For R=0 the single endpoint maximizer suffices.

## 10.4 Ordered caps and the endpoint contributions

For 0<x<R let q_{X}(x) be the right derivative of C_{X}. It is decreasing in the weak sense. These are the ordered caps in mass coordinates. Put

$$
l_X=C_X(0),\qquad r_X^{\mathrm{end}}=\deg X-C_X(R).
$$

Thus l_{X}≥0 and r_{X}^{end}≤0. An integral over the empty mass interval is zero.

Corollary 10.5 (Slopes and subquotients). The ordered caps are integrable and

$$
C_X(s)=l_X+\int_0^s q_X(x)\,dx,\qquad \deg X=l_X+\int_0^R q_X(x)\,dx+r_X^{\mathrm{end}},\tag{10.9}
P_X(t)=l_X+\int_0^R(q_X(x)-t)_+\,dx.\tag{10.10}
$$

For 0≤u<v≤R, the induced quotient X_{v}/X_{u} has polygon C_{X}(u+s) −C_{X}(u) on [0,v−u], with both endpoint contributions zero. In particular an affine interval gives a semistable quotient of its slope, meaning that its degree equals that slope times its rank and the same expression bounds each subdegree from above.

Proof. On any compact interior interval, each increment of C_{X} is bounded by the lower and upper Riemann sums of its monotone derivative. This gives the first integral there. The derivative changes sign at most once, so continuity at the endpoints gives absolute integrability and the full formula. Maximizing the integral of q_{X}−t over initial intervals gives (10.10) by Theorem 10.4. A subobject of the quotient lifts to the interval [X_{u},X_{v}], so flag additivity gives the upper bound on its degree. The choices X_{u+s} attain the bound. Theorem 10.4 applied to the quotient identifies its polygon.

<!-- Source PDF page 47 -->

Thus the cap measure, the pushforward of Lebesgue measure on (0,R) by q_{X}, is P_{X}^{′′} in distributions by (10.10). The additional pieces X_{0} and X/X_{R} have rank zero and degrees l_{X} and r_{X}^{end} respectively. They need not be absent.

Example 10.6 (An endpoint with shrinking mass). Let H_{i}=ilog2 for integers i≥2, choose a generating step T_{i} of mass 1/i, and put

```text
Y_{i}={(z,2^{i2}z):z∈T_{i}}⊂T_{i}^{2}.
```

The coefficient 2^{i2} exceeds the height range of a scalar in K. Nevertheless the sequence of graphs is admissible. The defining column has an integral left inverse. Composition with the two projections gives respective losses 0 and µ_{i}(T_{i})i^{2}log2=H_{i}. Apply (9.3) to the column and then to the second projection to obtain

```text
h_{0}(Y_{i})=H_{i}+O(1), h_{0}(T_{i}^{2})=O(1).
```

Use identical charts with identity transition. The pair Y has rank zero and degree −1. Every subdegree is nonpositive, so C_{Y}(0)=0. The quotient T^{2}/Y has rank zero and degree 1. Every subdegree is bounded by hY =1 using nonnegativity of numerator height, so its polygon takes the value 1. Exact finite full mass in the first example and exact finite zero mass in the second miss the respective maxima. The same failures at positive total rank follow by adjoining a full identity line, by additivity of support and the endpoint limits.

Both coordinate maps Y →T are integral in both charts and are generic isomorphisms. Their graphs repeat a coordinate of Y , an operation of zero scaled loss in either chart. The degree increase is one in each case. For the first projection it is entirely the inverse cost at the norm chart. For the second it is entirely the inverse cost at the finite chart, by the two projection losses above. Neither cost can be removed by a scalar in K^{×}, since scalar costs on rank zero vanish in both directions.
