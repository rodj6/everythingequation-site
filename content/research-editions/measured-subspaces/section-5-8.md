<!-- Source PDF page 109 -->

## 5.8 Extracting a tensor by choices at the internal indices

Fix a homogeneous flat Ψ, a nonempty finite set V of exterior legs, positions y_{v}, and a finite set B of internal indices. Write R= conv{y_{v} : v∈V}, G=g(R). Extend g to a nonempty compact convex set by half the integral of its support function over the circle with angular measure. For a polygon this is half its perimeter. Indeed integration on the arcs where successive vertices maximize the support gives the sum of the edge lengths, by evaluating the antiderivative (sinθ,−cosθ) at the edge normals. For a segment the integral gives twice its length before halving. In particular g is monotone, unchanged by taking convex hull, and changes by at most π times Hausdorff distance.

Definition 5.20 (Arrays with internal indices). Use rational arrays T (z,w,x) with z ∈ Z^{B}, w ∈ W^{B}, x∈∏_{v}X_{v}, on finite alphabets. One may also use different alphabets at different b by padding with zeros. A choice consists of functions u_{b} : Z→W and masks θ_{b} : Z→ℚ. Its contraction is

```text
∑(∏ )
T[u,θ](x)= θ_{b}(z_{b}) T(z,(u_{b}(z_{b}))_{b},x).
z b
```

For finite nonempty lists P_{b} of positions let T[P] denote the ordinary array with (z_{b},w_{b}) repeated at every entry of P_{b}, summing over z,w and retaining x. Let C_{b}(P,m) have a free internal index z_{b}∈[m] copied to the list P , all other internal alphabets singleton, with coefficient one on agreement and zero otherwise.

For G>0 allow positions in R and finitely many new sites. An extended value p is additive on products of nonzero arrays, invariant under grouping legs at one site, and agrees with Ψ on ordinary arrays in R. It assigns zero to zero. Its exponential weight exp(p/G), taken to be zero at zero, is subadditive and monotone under rational exterior restrictions and the following internal operations at each b. Send an old index z to f(z) =z^{′}, sum over its fibers, and for each new w^{′} use the old w=k(z,w^{′}) with an arbitrary rational multiplier c(z,w^{′}). Products pair the corresponding letters, including internal ones. Put I_{b}(P ) =p(C_{b}(P,2))/log2.

Lemma 5.21 (Extension with prescribed upper bounds). Let G>0. Give a collection of nonzero arrays real prices, adding prices on products and including the unit at price zero. Suppose every product of price a has the following property. After any internal choice and contraction by a rational functional at each new site, each nonzero resulting ordinary tensor in R has value at most a. Then an extended value exists bounding each priced array by its price. The space of all extended values is compact. Their ordinary parts are tensor values. For nonempty finite lists in R,

```text
p(C_{b}(P,m))=I_{b}(P)logm (m≥1), 0≤I_{b}(P^{′})−g(P^{′})≤I_{b}(P)−g(P) (P⊆P^{′}).
```

Repetitions have no effect. Moving any one copy from a to a^{′} changes I_{b} by at most the ordinary distance between the sites, also for new sites.

Proof. For any array U take the supremum of the ordinary weights after the indicated contractions of U times any priced product, divided by the exponential of that product’s price over G. Call it f(U). It has f(1)=1 by hypothesis. It is subadditive by Lemma 3.3, since all old positions lie in R. It is monotone since internal operations compose by substituting the old w rule into the preceding one and multiplying the two coefficients, and old exterior restrictions commute with the contractions. It is unchanged by grouping at a site. Thus 1≤f(U) ≤|suppU| for U≠ 0. Select one entry for the lower bound. For the upper bound each coordinate array is obtained from the unit, setting f in the internal operation to be constant and the multiplier to select the desired w^{′}. Tensoring with an old ordinary tensor multiplies f by its ordinary weight, since the contractions leave that factor intact. Tensoring with a priced array increases f by at most the corresponding factor, by including that array in the priced product.

To make f multiplicative consider the closed cone of weights with these monotonicity, grouping, subadditivity and factor conditions, zero at zero. The support bounds scale by the weight of the unit. Tensor translation preserves the cone by pairing the internal operations with identities. Thus the normalized slice is compact and the selection argument of Lemma 3.5 applies. Explicitly for translation L by any array and λ>0, normalize ∑_{j<n}λ^{−j}L^{j}f at the unit. If the normalizing denominators are unbounded, a limit along denominators tending to infinity gives Lf^{′}≥λf^{′} by telescoping. Otherwise the last summand tends to zero by the support bound and a limit gives the reverse inequality. Either condition is closed and translation stable, so the closed unions of these alternatives meet for all L,λ by compactness. Testing on the unit and approaching the resulting

<!-- Source PDF page 110 -->

weight from both sides gives multiplicativity. Taking G times the logarithm gives p. All its conditions are closed on the bounded product of coordinate intervals. Grouping at one site reduces a nonzero ordinary tensor there to a unit up to restriction both ways. For the ordinary sum law take nonzero S,T,S+T on a common nonempty leg list y. In (S+T )^{⊗n} the sum of words with j copies of S is a restriction of S^{⊗j}⊗T^{⊗(n−j)}⊗ d_{2}n. The common binary word selects the permutation at every leg and unwanted words are killed. Exponential subadditivity over the n+1 counts gives

```text
np(S+T)≤nmax{p(S),p(T)}+np(d_{2};y)+Glog(n+1).
```

Division by n and passage to the limit give the required cost at y. On an empty list all ordinary values vanish. This proves the remaining tensor value laws.

The copy value is proportional to logm by products and restriction to smaller alphabets, comparing powers with powers of two. Summing out z_{b} gives the ordinary equality tensor. Copying a known letter to an additional site costs at most the ordinary increment in g times its log alphabet size, exactly as in Lemma 5.5. To specify why the internal operation causes no change, on the nth power the common letter is known at each of the old copy legs. For k+1≥2 such legs use the extra ordinary diagonal of size (2k+2)m^{n}+1 and the digit-sphere set there to impose a+∑^{k}_{i=1}b_{i}−kb_{0}=a^{′} by interpolation. The exponent (a^{′})^{2}−a^{2}−2a(∑_{i}b_{i}−kb_{0}) is a sum of exterior leg functions and enforces a=a^{′} at its minimum zero. The internal index is untouched. Extracting a lowest coefficient commutes with powers and costs O(logn^{′}) on the n^{′}th power by subadditivity of the exponential weight. The extra equality on the old sites has log size nlogm−o(n) and can be subtracted by additivity. For one old leg a wire suffices. This proves the displayed inequalities. A wire can also move a letter either way, which proves the last claim.

For a tuple K= (K_{b}) of nonempty compact convex subsets of R let E(K) be the minimum of p(T ) over extensions without new sites satisfying I_{b}(P ) ≤ g(K_{b}) for every finite nonempty list P ⊂ K_{b}. Until the extraction lemma, take G>0 and T≠0.

Lemma 5.22 (Minimum over extensions). The minimum exists, is lower semicontinuous in K, and decreases weakly under enlargement. If P_{b} are finite with hulls K_{b}, the constraints are equivalent to I_{b}(P_{b}) =g(P_{b}). Writing R for the constant tuple R,

```text
E(R)=_{ν≥}sup_{1,u,θ}ν^{−1}Ψ(T^{⊗ν}[u,θ]),
```

where only nonzero contractions and masks with entries zero or one are allowed. There is a minimizing tuple K with E(K) =E(R) such that for every δ>0 there exists ξ>0 with

```text
K_{b}^{′}⊆K_{b}, ∑(g(K_{b})−g(K_{b}^{′}))≥δ =⇒ E(K^{′})≥E(K)+ξ.
b
```

Approximations by finite subsets of K_{b} can make the value on their hulls arbitrarily close to E(K).

Proof. Choose one site per b in K_{b} and price its internal copies at zero. After a choice, products of these copies are products of vectors, so Lemma 5.21 applies. The increment inequality gives the constraints by adding each list to the singleton. For arbitrary nested sets, first approximate the smaller by finite nets. The discrepancy I_{b}−g on any such net is at most the difference between the smaller set’s g and the net’s g for an extension satisfying the smaller constraint. Adjoin a given list from the larger set and take the net limit. This proves monotonicity and also the assertion for finite hulls. The tuple and extension constraints have closed graph under Hausdorff and pointwise convergence. Indeed each fixed finite list in the limit can be approximated entrywise, with uniform control by the movement bound. The sets of tuples are compact. For example finite distance nets in R give finite Hausdorff nets by taking subsets, and a Hausdorff Cauchy sequence converges to the nonempty closed set of subsequential limits of its points, which retains convexity. Compactness now gives both attainment and lower semicontinuity. Minimize ∑_{b}g(K_{b}) among minimizers. The closed smaller tuples in the display form a compact set with strictly greater minimum when nonempty.

For finite approximation, fix a relative interior point c_{b} of each K_{b}, taking its only point for a singleton. Let p_{0} be feasible at these singletons and put C=p_{0}(T ). For 0<τ<1 put K_{b}^{∗}=(1−τ)K_{b}+τc_{b}. Price T at (1−τ)E(K) +τC and price internal copies on any one finite net of K_{b}^{∗} at (1−τ)g(K_{b}) logm. In a product group the copies at each index before applying a choice. The resulting ordinary tensor has the same coefficients

<!-- Source PDF page 111 -->

for the corresponding net in K_{b} and for the collapsed net at c_{b}. At the first placement its value is bounded using a minimizing extension at K, at the second using p_{0}. Convexity from Proposition 3.8 therefore gives the price bound. Apply Lemma 5.21, then take a cluster point as the nets become dense. The discrepancies on the nets tend to zero since g(K_{b}^{∗}) =(1−τ)g(K_{b}). Adjoining any fixed list proves feasibility at K^{∗}. Finally a sufficiently fine finite subset of K_{b} has hull containing K_{b}^{∗}. In its affine span a ball of radius r>0 about c_{b} lies in K_{b} in positive dimension, so all supporting values in unit directions decrease by at least τr under this contraction. Nets of mesh below τr suffice by separation. For a singleton take the point. Monotonicity and τ↓0 give the assertion.

Let s be the supremum displayed in the statement. Contractions give s≤E(R). Rational masks give the same upper bound s on rates. Indeed take k powers of any fixed contraction. Group the z words at each internal index by their letter counts. On each group the multiplier is constant, and the groups use binary masks. The number of groups is polynomial in k for the fixed contraction. Apply Lemma 3.3, divide by k and let k increase. Price T at s and price copies on the whole list (y_{v}) at Glogm. Products with copies are sums over the copied letters of ordinary contractions tensored with coordinate vectors. Each has value at most the number of T factors times s and the logarithmic sum cost is at most G∑logm. Thus Lemma 5.21 gives E(R) ≤s.

We next turn the minimum into a bound for repeating both letters. Assume for now G>0 and B≠ ∅. Nonzero T then forces Z,W nonempty. Write g(P ) = ∑_{b}g(P_{b}) for a tuple in this subsection only, and abbreviate E((conv P_{b})_{b}) to E(P ).

Lemma 5.23 (Removing groups of positions). For the minimizing tuple K of Lemma 5.22 and ε>0 there is γ_{0}>0 with the following property. A finite nonempty sample at each K_{b} can be enlarged to P_{b}⊂K_{b} with disjoint marked groups P_{i} of positions, each inside one list. For singleton K_{b} take one point and no groups. Otherwise the union of the groups there has g at least g(P_{b}) −ε and is nonempty. Moreover ∑_{i}g(P_{i}) ≤ε.

There are finitely many directed segments j from a_{j} ∈P_{i} to b_{j} ∈ conv(P_{b}\P_{i}), with length d_{j} >0 and weight γ_{j}≥0. Write j∈i for the assignment to a group and Γ_{i}=∑_{j∈i}γ_{j}. Then

```text
g(P_{b})−g((P_{b}\P_{i})∪{b_{j}:j∈i})≥Γ_{i}≥γ_{0}.
```

Keep the unmarked points and replace the marked ones by the points [a_{j},b_{j}]_{tj} to get P (t) for 0≤t_{j}≤1. Then

```text
0≤∆(t)=g(P)−g(P(t))≤∑_{j}t_{j}γ_{j}.
```

Proof. For each nonsingleton K_{b} select finitely many distinct exposed points whose hull approximates g(K_{b}) within ε, taking at least two. To see they suffice, a direction where the support function is differentiable has a unique supporting point. Its components along the normal and tangent are the support and its derivative, by comparing at nearby angles. The support is Lipschitz, so such directions are dense. Use a sufficiently fine net of these directions and the uniform Lipschitz bound on all the support functions. Choose small disjoint open balls about the selected points, with radii so small that π times their sum over all lists is at most ε. Mark the points of the enlarged sample in each ball as one group, adjoining all centers to the sample. Removing that ball from K_{b} leaves a compact nonempty set with strictly smaller support in the exposing direction, hence a strictly positive integrated loss. Choose γ_{0} below the minimum, over all balls, of half the integral of the positive part of the difference between the support of the center alone and that of the outside set. Each such number is strictly positive by continuity at the exposing direction. Take one if there are no balls.

Partition the circle up to finitely many ties according to the maximizer a in the finite set P_{b}. If it is marked in group i, partition further according to a maximizing b^{′} among P_{b}\P_{i}. Make one segment a to b^{′} for each such piece, with weight half the integral there of ⟨a−b^{′}, (cosθ,sinθ)⟩. The weights sum within a group to the exact loss on its removal. Since P_{b} contains the center and the remaining sample lies outside the ball, this loss is at least γ_{0}. At interpolation time the new support on each piece is at least the support given by that segment point, or by the unchanged unmarked maximizer. Integrating gives the last assertion.

Use the following auxiliary ordinary tensor. For N≥1 let T_{1} be T^{⊗N} . Its contraction depends at each internal index on an extra letter l_{b} ∈[L], which specifies the choice of u_{b} and rational mask. Sum over l, outputting l_{b} at unmarked points of P_{b}. For each j belonging to list b output h_{j}∈[D_{j}] at a_{j} and k_{j}∈[M] at b_{j}, multiplying by η_{j}(l_{b},h_{j},k_{j}) for arbitrary rational arrays η_{j}. All sizes are positive integers. Call the result U and put

```text
D_{0}=g(P)logL+∑d_{j}logM, S_{i}=Γ_{i}logL+∑d_{j}log(M/D_{j}).
j j∈i
```

<!-- Source PDF page 112 -->

Lemma 5.24 (Auxiliary tensor with a prescribed saving). Suppose κ≥0 and E(P (t))≥e+κ∆(t) for every t. Given ζ>0 and a positive integer q there is a positive multiple N of q with a nonzero U satisfying

```text
S_{i}≥NκΓ_{i}, Ψ(U)≥D_{0}+N(e−ζ).
```

Proof. It suffices to take q=1, replacing T by T^{⊗q} and e,κ,ζ by their q-fold multiples, since every p is additive on products. For any extension on R put H_{p}(t) =∑_{b}(I_{b}(P_{b}(t))−g(P_{b}(t))). This is nonnegative and continuous jointly in p,t by Lemma 5.21. At zero discrepancy Lemma 5.22 and the hypothesis give p(T ) ≥e+κ∆(t). Consequently for sufficiently large λ=logL≥κ we have uniformly

```text
p(T)+λH_{p}(t)≥e+κ∆(t)−ζ/4.
```

Indeed on the compact set failing the unpenalized bound with weak deficit at least ζ/4 the discrepancy has a positive minimum, if this set is nonempty.

Adjoin one distinct new site u_{j} per segment. Multiply T by internal copies of size L on the unmarked positions and the new sites of each list. Also multiply by ordinary equality wires of sizes D_{j},M from a_{j},b_{j} respectively to u_{j}. Write H for the product. Choose M large and set

```text
D_{j}=⌊Mexp((λ−κ)γ_{j}/d_{j})⌋.
```

For any extension on these sites its ordinary distance restricts to Euclidean distance in R. Put A_{j}=d(a_{j},u_{j}), B_{j}=d(u_{j},b_{j}), ω_{j}=A_{j}+B_{j}−d_{j}, and t_{j}=A_{j}/(A_{j}+B_{j}). By Propositions 3.8 and 3.11 the ordinary part admits a geodesic extension, with the original straight segments retained up to distance zero. Hence

```text
d(u_{j},[a_{j},b_{j}]_{tj})^{2}≤t_{j}(1−t_{j})((d_{j}+ω_{j})^{2}−d^{2}_{j}).
```

The rounding error in logD_{j} is in [−2/M,0] for M≥2. Thus, uniformly in the extension,

```text
A_{j}logD_{j}+B_{j}logM≥d_{j}logM+t_{j}(λ−κ)γ_{j}
+λd(u_{j},[a_{j},b_{j}]_{tj})−o(1).
```

Indeed the surplus ω_{j}logM absorbs 2(d_{j}+ω_{j})/M+λ(ω_{j}+√2d_{j}ω_{j})/2 up to o(1) by completing a square in √ω_{j}. Moving the copies to the interpolated points, summing and using ∑t_{j}γ_{j}≥∆(t) gives

```text
p(H)≥D_{0}+p(T)+λH_{p}(t)−κ∆(t)−o(1)≥D_{0}+e−ζ/2.
```

Here p on the right denotes restriction to the original sites.

By Lemma 5.21 we cannot price H at D_{0}+e−ζ. Some positive power therefore admits an internal choice and a functional at every new site giving a nonzero tensor exceeding this bound times the power. In power N, the copy indices become [L]^{N} and the choices see both z and these indices. The functional at u_{j} sees exactly the three grouped letters l_{b},h_{j},k_{j}. Thus this is precisely U, with sizes raised to the power N. The base prices and savings multiply by N, and the floor in D_{j} ensures each required saving.

Lemma 5.25 (Recovering a repeated letter). Take N,n positive integers and T_{0}=T^{⊗n}, and put Z_{0}=Z^{n}, W_{0}=W^{n}, k=|Z_{0}|. If S_{i}≥Glogk for every group and U≠0, then

```text
Ψ(T_{0}[P])+Ψ(U)≤(N+n)E(P)+D_{0}+g(P)log|W_{0}|
+(1+|B|)εlogk+#{groups}Glog2.
```

Proof. An ordinary tensor of value D_{0} supplies, at each b, one independent letter l_{b} repeated on P_{b}, and, for every segment, one letter k_{j} repeated at its two ends. Include an extra l_{b} at the start of each segment, which does not change its value. Call these letters together one copy. Use k copies indexed by ι∈Z_{0}, independent also between lists. The following sums all take place at the original exterior positions and the indicated list and segment positions in R.

Allow arbitrary subsets A_{b}⊆Z_{0}. Sum over internal letters z_{b}∈A_{b}, w_{b}∈W_{0} of T_{0}, outputting w_{b} on all of P_{b}. Multiply each term by the contraction of T_{1} specified by the l_{b} in slot z_{b} of list b. Output all copy letters as just described. For singleton lists with no groups output also z_{b} there. This initial tensor has value at most

```text
U_{0}=(N+n)E(P)+g(P)log|W_{0}|+kD_{0}
```

<!-- Source PDF page 113 -->

when nonzero. Indeed use a minimizing extension at P . Take T_{1}⊗T_{0} with internal copies on P_{b} of the k letters l_{b} and the extra letter w_{b}. The choice now sees z_{b} and all these copied letters, so can implement the subset test, mask and both prescriptions for the internal second letters. The cost of the copied letters is their ordinary cost by feasibility. For a singleton list one can include z_{b} as a further copied letter at cost zero, checking equality in the mask. Add the independent segment wires. This proves the asserted bound uniformly in the subsets.

Activate groups one at a time. At every point of an active group i on list b output the slot name z_{b} and delete the l_{b} in that slot. At each corresponding segment start also output the slot name, replacing its selected pair (l_{b},k_{j}) by the output h_{j} with coefficient η_{j}(l_{b},h_{j},k_{j}). All slot words retain their other entries. No change is made at segment ends. Use fixed dummy symbols for freed entries. If the previous uniform bound is U^{′}, the next is

```text
U^{′}+g(P_{i})logk+Glog2.
```

To prove this, first use a free slot name ι on the new group instead of z_{b}, summed independently. This operation is an exterior restriction after adding an equality of size k on the group, costing g(P_{i}) logk. Subtract the sum over ι of the same operation with z_{b}=ι excluded. The difference is exactly the required tensor.

For each excluded-slot correction the previous tensor with A_{b}\{ι} has slot ι of list b independent of the rest. In particular no earlier activation or internal choice uses it. Factoring off this one list’s letters removes value g(P_{b}) logL+∑_{jonb}d_{j}logM. The changed slot can be supplied at cost at most that value minus S_{i}. Indeed now supply l_{b} only at the remaining points and at the ends b_{j} for j∈i, saving at least Γ_{i}logL by Lemma 5.23. For the changed segments send h_{j} on a wire of size D_{j} from start to end in place of the old wire. At the end, knowing l_{b},h_{j}, output k_{j} with coefficient η_{j}(l_{b},h_{j},k_{j}). This gives exactly the slot after replacement. Thus every nonzero correction costs at most U^{′}−S_{i}. Their sum costs at most U^{′} by S_{i}≥Glogk. The two terms in the subtraction cost at most the larger bound plus Glog2. Zero terms may be discarded throughout.

Finally activate every group and take every A_{b}=Z_{0}. At each list the slot name is now available at the marked points, or at the singleton. Copy it to the rest of P_{b} for at most εlogk per list by Lemma 5.5. At all segment starts it is already known, and at the ends it can be added at zero cost since they lie in the hull. Permute the slots at each position so the named slot is first, using this known name. The other k−1 slots are independent complete copies. The first slot gives exactly U, and the repeated (z_{b},w_{b}) give T_{0}[P]. This is a nonzero product, since repeated letters retain the internal indices of T_{0}≠0. Subtract (k−1)D_{0}, sum the activation bounds and use ∑_{i}g(P_{i}) ≤ε.

Lemma 5.26 (Extraction by binary masks). With the exterior positions and finite alphabets of this subsection, take T≠0 and s∈ℝ. Suppose for every tuple of nonempty finite lists of plane positions

```text
s+∑g(P_{b})log|W|≤Ψ(T[P]).
b
```

Here G=0 is also allowed. For every ζ>0 some positive power ν admits choices with binary masks giving a nonzero contraction of value at least ν(s−ζ).

Proof. If B is empty, take one copy with no operations. If G=0 all exterior positions coincide. Use singletons there to get s≤0 and select a nonzero slice by point masks. Otherwise it suffices by Lemma 5.22 to show s≤E(K) for its minimizing tuple. Fix ε>0 and take γ_{0} from Lemma 5.23. Put c=G(1+log|Z|)/γ_{0}, take δ=ε/c and the resulting ξ>0 from Lemma 5.22. Choose a positive integer q so large that κ=c/q satisfies κ∑_{b}g(K_{b}) ≤ξ. Take a finite approximation with E(P ) ≤E(K) +ε/(2q+1), enlarging the sample as in

Lemma 5.23, which preserves this inequality. Since ∆(t) ≤∑_{b}(g(K_{b}) −g(P_{b}(t))), the strict minimum estimate when the latter sum is at least δ, and monotonicity otherwise, give

```text
E(P(t))≥E(K)−κδ+κ∆(t).
```

Apply Lemma 5.24 with e = E(K) −κδ and tolerance ε/(2q+1), requiring N divisible by q. We can make n=N/q arbitrarily large by requiring divisibility by larger multiples of q. The savings are at least Nκγ_{0}≥Gnlog|Z|. In Lemma 5.25 we have Ψ(T_{0}[P])=nΨ(T[P]) by regrouping the words. Use the hypothesis, cancel D_{0} and the repeated W cost, divide by n and let n tend to infinity. This yields

```text
s+q(e−ε/(2q+1))≤(q+1)E(P)+(1+|B|)εlog|Z|.
```

As qκδ=ε, this implies s≤E(K) +(2+(1+|B|) log|Z|)ε. Let ε decrease to zero.

<!-- Source PDF page 114 -->

## 5.9 Amplification and local prices

Lemma 5.27 (Amplification on a cube). Let V be a finite nonempty set of legs with placement y= (y_{v})_{v∈V} in the plane and G=g(y). Let T be a nonzero integral tensor with letters (z_{v},w_{v}) ∈Z_{v}×W_{v} on leg v, where all alphabets are finite and nonempty. Fix a total order on V . For H∈ℝ suppose

```text
|T(z,w)|≤e^{H}∏P_{v}(z_{v}|(z_{u},w_{u})_{u<v}),
v
```

where the P_{v} are probability distributions in their first argument. For some γ>0, suppose every Ψ∈K with Ψ(T ) ≥Φ(T ) −γ has gain at least c on T . Take R a positive integer with ∑_{v}log|W_{v}|≤c+logR. For a finite set P of primes suppose there are integral Y_{ℓ} congruent to T modulo ℓ^{bℓ}, b_{ℓ}∈ℕ, with Φ(Y_{ℓ}) ≤Φ(T ) −η whenever Y_{ℓ}≠0. If 0<α<1 and αη>Glog4, then

```text
(1−α)∑b_{ℓ}logℓ≤H+logR.
ℓ∈P
```

Proof. Write Σ=∑b_{ℓ}logℓ and F =Φ(T ). If all approximations vanish, apply divisibility to one nonzero entry, which has absolute value at most e^{H}. This gives Σ≤H and covers P =∅. Otherwise some nonzero approximation has nonnegative value, so F ≥η. Choose 0<ε≤γ with 8ε≤αη−Glog4. Since 0<α<1 and G≥0, we have F≥η>8ε. Compactness and minimality in Theorem 4.12 give a finite list L in the unit disk and a tolerance δ>0 such that all Ψ∈K passing the list have Ψ(T ) ≥F−ε. Indeed the closed bad set Ψ(T ) ≤F−ε is covered by strict inequalities Ψ(U) >Φ(U), which may be normalized by homogeneity and given a strictly positive margin before taking a finite subcover. Use the closed set of flats passing the resulting weak inequalities.

Write q for the number of legs. For an integer m ≥ 1 place M = (m+1)^{q} copies of T , indexed by t∈{0,...,m}^{q}, translating the tth copy by p_{t}=∑t_{v}y_{v}. At each r∈{1,...,m}^{q} group the legs v from the copies t=r−e_{v}, all at p_{r}. Give this internal node the two letters

```text
((z_{v})_{v},d), (w_{v})_{v}, d∈[R],
```

the dummy d leaving entries unchanged. The remaining boundary legs retain their positions p_{t}+y_{v}. Their number is q((m+1)^{q}−m^{q}) ≤q^{2}M/(m+1) and is positive.

For any assignment of nonempty lists B_{r} of replica positions to the internal nodes, repeat their letters accordingly. The resulting tensor contains the product of the corresponding repeated copies of T , together with equality factors of size R at each B_{r}. This follows by separating the grouped letters and discarding unused coordinates. On each copy use a common repetition index ω∈∏_{r}B_{r}, repeating at the selected position for each internal leg and leaving the boundary leg at its old position for every ω. Repetitions at the same position do not change the value. Subtract p_{t} from the positions of each copy. For fixed v,ω the average over t is

```text
y_{v}+M^{−1}∑(ω_{r}−p_{r}).
r
```

In fact each node occurs once for this v and the other differences are zero. By convexity and the gain hypothesis the sum of copy values is at least MΨ(T ) +c∑_{r}g(B_{r}), using Minkowski additivity of half perimeter. The dummy factors add logR∑_{r}g(B_{r}). This is exactly the hypothesis of Lemma 5.26 with internal second alphabet ∏_{Wv.}

For each passing flat obtain a positive power and a nonzero boundary tensor by retaining prescribed subsets of first-letter words and prescribing a second-letter word as a function of each first-letter word. Its value per power exceeds M(F−2ε), choosing the extraction error strictly less than Mε. These strict open conditions cover the compact passing set. Retain finitely many contractions, take powers to put them all at one common exponent ν, and form their direct sum B on boundary legs with a common summand index. The same construction works for arbitrarily large multiples ν. Write J_{0} for the fixed number of summands. Thus

```text
Ψ(B)≥νM(F−2ε)
```

for every passing Ψ. Repeating a contraction is still a contraction of the indicated form.

Every entry in each summand has absolute value at most exp(νM(H+logR)). To verify this, fix all dummy words. Use the conditional bound on every original copy and every power component, dropping boundary

<!-- Source PDF page 115 -->

probability factors which are at most one. Order nodes by increasing ∑_{v}r_{v}ord(v) where ord increases strictly along the chosen leg order. The earlier letters in the copy r−e_{v} occur at nodes r−e_{v}+e_{u} with u<v or on the boundary. Thus all their w’s are known from earlier z’s. At the current node the product of the conditional probabilities sums to one over its z’s, or at most one after the prescribed restriction. Summing in reverse order gives the bound, since there are at most R^{νM} choices of dummy words.

Here are the parameters for applying Theorem 4.12. Put A_{0}=1+∑_{v}‖y_{v}‖ and scale the boundary by λ=1/((m+1)A_{0}) so the positions have norm at most one. Take

```text
C_{1}=max^{{}1,q^{2}(1+max_{v} log|Z_{v}×W_{v}|)^{}}, N=C_{1}νM/(m+1).
```

With ν ≥ max(1,logJ_{0}) each boundary log alphabet size is at most νmax_{v}log|Z_{v}×W_{v}|+logJ_{0}. The boundary count thus bounds the log box size of B by N, and N≥1 since q≥1. For L,δ above use tolerance κ=ε/(C_{1}A_{0}) in Theorem 4.12, obtaining its constant C before choosing m. If the conclusion fails, take m large enough that

```text
H+logR+|C|C_{1}/(m+1)<(1−α)Σ.
```

For this m take the above cover and ν, increasing the multiple so that g(boundary) logJ_{0}≤ενM before scaling.

For any power B^{⊗k} each of its J_{0}^{k} blocks uses D=kνM original copies. For a fixed prime expand them as Y_{ℓ}+ (T−Y_{ℓ}) and retain only terms with fewer than (1−α)D differences. The omitted part is divisible by ℓ^{bℓ⌈(1−α)D⌉}. Each retained term has unscaled value at most

```text
D(F−αη+Glog2)
```

when nonzero. Indeed translations preserve values, each difference costs at most F+Glog2, and grouped contractions at the internal positions are restrictions. To sum these terms first fix the number of differences at each t. There the kν factors are on common translated positions, and summing the at most 2^{kν} choices costs at most kνGlog2. Multiply over t, then perform the contractions. There are at most (kν+1)^{M} count lists. Thus for fixed m,ν the additional cost on the boundary is o(k) as k→∞. The direct sum over blocks costs at most kg(boundary) logJ_{0}. Consequently for all sufficiently large k the scaled value of each nonzero approximation is at most kλνM(F−6ε). Entry sizes of these approximations are bounded by e^{H′k} for a common finite H^{′}, since the number of choices, the count of terms in each contracted entry and the products of the fixed entries all grow at most exponentially in k. The exact entries of B^{⊗k} obey the required divisibility-size inequality with e^{CNk} by the choice of m and the entry bound for B.

Apply Theorem 4.12 to the nonzero integral boundary tensor B at the scaled positions, with prime set P , entry exponent H^{′} and

```text
v_{∗}=λνM(F−2ε), s=λνM(F−6ε).
```

The covering bound and homogeneity give (4.8). For every sufficiently large k the integral approximations just constructed give the prime-power hypothesis, using exponents b_{ℓ}⌈(1−α)kνM⌉. Thus

```text
λνM(F−3ε)=v_{∗}−κN≤max(s,0).
```

This is impossible since F>8ε.

Proposition 5.28 (Finite-prime bound). The functions q_{ℓ} of Definition 5.19 are real and satisfy Definition 5.6. They obey q_{ℓ}(cT ) =q_{ℓ}(T ) −v_{ℓ}(c). Suppose T is nonzero integral, one distinguished leg uses only letters from a set A, and the sum of absolute entries on each slice at that leg is at most e^{H}. Suppose for some γ>0 and j_{0}≥0, every Ψ∈K with Ψ(T ) ≥Φ(T ) −γ has gain at least log|A|−j_{0}. Then for every finite prime set P ,

```text
∑logℓ(Φ(T)−q_{ℓ}(T))≤H+j_{0}.
ℓ∈P
```

Proof. We first prove this with T⊗D in the difference and p^{∞}_{ℓ} in place of q_{ℓ}, for a fixed product D of factors d_{m}(S) with m≥1. Suppress unused letters and omit factors with S =∅, which are units on singleton alphabets. Order the legs with the distinguished leg first. Use its letter as w, with singleton z, and all remaining letters of T as z’s. Conditional on the distinguished letter, normalize the absolute entries of the slice to a probability distribution and factor by the chain rule, choosing arbitrary distributions at null prefixes. This gives the conditional bound of Lemma 5.27. For each equality factor use its first occurrence as a further w and

<!-- Source PDF page 116 -->

the rest as deterministic z’s. Its gain is the log size of its alphabet by the perimeter formula on a Minkowski sum. Its value is identical for all flats. Thus the combined gain is at least ∑log|W_{v}|−j_{0}. On a power n all these bounds multiply by n, with threshold loss nγ, so take R=⌈e^{nj0}⌉.

Write U=T⊗D and d_{ℓ}=Φ(U)−p^{∞}_{ℓ}(U) ≥0. Omit zero losses. Fix 0<α<1 and η with αη>Glog4. For any sufficiently small δ>0 and all large n choose a decomposition of U^{⊗n} whose cost is at most n(Φ(U)−d_{ℓ}+δ). Put b_{ℓ}=⌊n(d_{ℓ}−2δ)⌋ and retain only terms of valuation less than b_{ℓ}. The sum of the retained terms has value at most nΦ(U) −nδ if nonzero. Indeed for a finite sum the upper bound Glog∑_{i}e^{Φ(Ti)/G} follows from

Lemma 5.7 at zero weight, and removing the valuations costs at most b_{ℓ}. The retained sum is ℓ-integral and congruent to U^{⊗n} at exponent b_{ℓ}. Multiply it by a common denominator chosen congruent to one modulo ℓ^{bℓ}, possible since the reduced denominators are prime to ℓ. This preserves its flat value and gives an integral approximation. Use Lemma 5.27, divide by n, let n tend to infinity and then δ,α to zero. This proves the claim for the fixed D.

Taking T the unit on singleton alphabets gives p^{∞}_{ℓ}(D) =Φ(D) by using one prime at a time. For a general nonzero rational T select one nonzero entry a by restriction. Then p^{∞}_{ℓ}(T⊗D) −Φ(D) ≥−v_{ℓ}(a). Thus q_{ℓ} is finite. Appending further factors to D can only decrease this adjusted expression, by product subadditivity. Hence the infimum is a directed limit and a common D suffices for all finitely many primes, proving the displayed bound.

The directed limit preserves restriction monotonicity, scalar shifts and exponential subadditivity on sums. Product subadditivity uses one stabilizing factor for each operand. Exact powers follow by using stabilizers D^{⊗n}, which are cofinal for fixed n, and exact powers of p^{∞}_{ℓ}. Appending a given equality factor restricts to another cofinal family and adds its flat value exactly. This proves all assertions.

## 5.10 Growth of the value on a type

The distinguished letter in the preceding estimate will be the letter at height L. Our next task is to bound j_{0}. For the geometric argument all values are again those of ordinary flats.

Lemma 5.29 (Copying a transitive letter). Suppose a group of legwise permutations preserves a nonzero T and acts transitively on the m used letters at one leg. Appending that letter at a finite set Q of new positions increases the value by at least

```text
(g(y∪Q)−g(y))logm.
```

Proof. It suffices to add one position, since the group acts also on the new letter. For the nth power let M =m^{n} and use the product group on the letter words, replacing it by its finite image. We may assume m≥2. Choose l=⌊M/2⌋ group elements h_{i} and sets A_{i} of at least M/2 letters each so that h_{i}u are distinct for indices i with u∈A_{i}. Choose successively, taking A_{i} where the new image avoids all previous images. The average number of failures is at most i−1 for one-based indices by transitivity. Also any A_{i} covers the letters by O(logM) translates, since at each step one can halve the uncovered set in expectation.

Let f(z) be the value on T with a copy at z and g(z) the enlarged half perimeter. Take equally spaced points a,p,d in order on the segment from the original leg to the new position. On the power supply the index i at all original positions, the word u at p and h_{i}u at a variable position z. At a the value is at most nf(p) +g(a) logl since the word is free to copy on its segment, and at d at most nf(d) +g(p) logl by using h_{i}u as original word and applying h^{−}_{i}^{1} conditionally. At p impose u∈A_{i} at the original leg reading both u and i. Thus only the pairs (u,h_{i}u) with u∈A_{i} remain at the new position. These identify i, so the restricted sum is a full direct sum. Each summand has value at least nf(p) −g(p) logO(logM). In fact use the translate cover to partition the letters into subsets of the translates, and bound the whole by the sum estimate, using symmetry. The direct sum therefore has at least this value plus g(p) logl. Convexity in z, division by n and passage to the limit give

```text
f(d)−f(p)≥(g(p)−g(a))logm.
```

Summing over equal subdivisions and using continuity proves the result.

Lemma 5.30 (A near maximizing type). Fix a test of Definition 5.8 with r=|ρ|>0, I,E fixed. In T_{j}(s)^{⊗n} retain a nonzero type U of the column and row indices, of counts n_{i},m_{a} respectively. Write h=log|Ω_{I,j}|, C=∑n_{i}c_{j}(x_{i}), and let B be the log size of the used upper alphabet. Uniformly in L≥2, j≥|I|, n≥1, one has

```text
Ψ(U)≤LB+C+O(n), B≤n(h+Ent((m_{a}/n)_{a}))
```

<!-- Source PDF page 117 -->

for each homogeneous flat. If Φ(U) ≥nL(h+logr) +C−D with D≥0, there exists a matrix of counts π_{ai} on the support of V with margins m_{a},n_{i} such that for every finite prime set P ,

```text
∑(logℓ)(Φ(U)−q_{ℓ}(U))≤ ∑ π_{ai}log(|V_{ai}|m_{a})/(π_{ai})
ℓ∈P πai>0_{()}
+O log(n+1)+(D+n)/L .
```

Here Ent(p) =−∑_{pi>0}p_{i}logp_{i}.

Proof. Write A for the log size of the used lower alphabet, and Y =max({0}∪b_{j}E) for the rightmost abscissa. The upper and lower alphabets consist of the index words of their prescribed counts and arbitrary balanced lists in each position. Indeed a single nonzero incidence pattern gives all reorderings. Thus B=nh+log^{(}_{(m}^{n}_{a)}^{)}, giving the entropy bound by the multinomial theorem, and counting the lower index words gives A=nh+log^{(}_{(n}^{n}_{i)}^{)}. In particular |A−B|=O(n) and Y^{2}max(A,B) =O(n).

The n-place permutations, together with independent permutations of the 2^{j} list positions within each place, preserve entries and act transitively at both endpoints. Along the lower line the letters are successively coarser functions of the first one, with uniform fibres by transitivity. Choose bijections on each uniform fibre to split the letters into prefix coordinates. Index these coordinates by ν, write d_{ν} for the log size and u_{ν}∈[0,Y] for the last abscissa retaining each. Then

```text
∑d_{ν}=A, C_{∗}=(1)/(2)∑u_{ν}d_{ν}=C+O(n).
```

Indeed the log size at a positive level e is log^{(}_{(n}^{n}_{i)}^{)}+∑_{i}n_{i}h_{j}(x_{i}(e)) by retaining the index word. Integrating the step profile gives the displayed formula, with the extra index contribution at most (1)/(2)Ynlog|κ|.

Write f(l) for the value of U with upper endpoint at distance l. Replace the upper letter by a copy of the full lower one. The original is obtained by a matrix on this new letter, since all other lower-line letters are functions of the first one. The triangle formula on the coordinates gives, for l>0,

```text
f(l)≤lA+C_{∗}+AY^{2}/(4l).
```

Moving the upper letter from 1 to l≥1 costs at most (l−1)B, proving the first assertion. For a flat with f(L) ≥Φ(U)−1, put D_{∗}=D+O(n), enlarging the fixed constant so that f(L) ≥LB+C_{∗}−D_{∗}. The bound at L implies A≥B−O(D_{∗}/L). Moving the upper letter from 1 to L/2≥1 gives f(L/2)≤ (L/2)B+C_{∗}+O(n). The secant slope from L/2 to L and convexity therefore give

```text
f(L+t)≥f(L)+(B−O(D_{∗}/L))t (t≥0).
```

We prove gain at least B−O(D_{∗}/L) by computing a one-sided derivative. Translate the offset list k so that maxk_{1}=0, mink_{2}=0, writing k_{1},k_{2} for horizontal and vertical coordinates. Choose a rightmost point (0,d) and put w=−mink_{1}. Write

```text
∫
g_{±}=(1)/(2) max⟨z,v⟩dθ, v=(cosθ,sinθ).
{±v2>0}^{z∈k}
```

Then g_{+}+g_{−}=g(k) by the polygon perimeter formula. For completeness, the integral over a full turn of the support function is the perimeter, since on each normal cone of a vertex one integrates its scalar product with v and the endpoint terms combine to the corresponding edge lengths. Both parts are nonnegative by testing a point of minimum ordinate, and d,w≤g(k). Put ̂k=k∪{(−w,0),(0,0)}. Only the lower integral changes, becoming w/2, so g(̂k) −g(k) =w/2−g_{−}.

In the fully repeated tensor U[tk] enlarge the offset list on the lower line to t̂k, for t>0. This costs at most t(w/2−g_{−})A. Indeed each prefix coordinate is already read at the Minkowski sum of its original sites with tk. Apply the copy bound successively to the additional sites for that coordinate. The perimeter difference for the enlarged sum equals t(g(̂k) −g(k)) by additivity. Sum over the coordinates.

The enlarged tensor contains the original lower line, a copy of its full letter at (−tw,0) and the upper copies at (0,L) +tk. Start with the original lower line and only the upper point (0,L+td). Append the left copy and then the upper copies. Both applications of Lemma 5.29 are legitimate since the original symmetries still act

<!-- Source PDF page 118 -->

on the copied letters. The left copy increases half perimeter by at least tw/2 by the triangle formula. For the upper copies the increase, divided by t, tends as t↓0 to

```text
∫_{()}
(1)/(2) max⟨z,v⟩−dv_{2} dθ ≥ g_{+}−d−g(k)(Y/L)^{2}.
{v2>0,Lv2>Yv1}^{z∈k}
```

Indeed except for finitely many directions the old upper point either strictly maximizes at t=0 or strictly loses to the lower segment. The difference quotients are bounded by the diameter of k, giving the integral by dominated convergence. The omitted upper arc has angle at most Y/L, and there all abscissas of k are nonpositive, so the integrand is at most g(k) sinθ. This proves the inequality also for a degenerate lower segment.

Combining these changes and subtracting the enlargement cost gives

```text
lim_{t↓0}inf(Ψ(U[tk])−f(L))/(t)≥(B−O(D_{∗}/L))d+g_{−}A+^{(}g_{+}−d−g(k)(Y/L)^{2)}B.
```

The right side is at least (B−O(D_{∗}/L))g(k) by the estimates on A,B,Y . At t=0 the repeated letters are at their own sites, so the value is f(L). Convexity proves the gain bound at t=1.

Finally fix an upper word. The balanced list at every place is then determined. Group possible lower words by their incidence counts π_{ai}, with the stated margins. Each group contributes to the sum of absolute entries exactly

```text
∏( )∏
^{ma} |V_{ai}|^{πai},
a^{(πai)i} a,i
```

omitting zero powers. Choose the largest group by this contribution, which depends only on the counts. There are at most (n+1)^{r|κ|} groups. Bound the multinomials by entropy and apply Proposition 5.28 with j_{0}=O(D_{∗}/L). This proves the claim.

## 5.11 From the prime bound to additive functionals

Proposition 5.31 (Provisional functions). Fix I,E as in Definition 5.8, with E positive, and a finite set P of primes. On admissible tests in this domain there are functions f_{ℓ}, ℓ∈P , bounded above by J, subadditive on block sums and satisfying f_{ℓ}(s⊕s) =2f_{ℓ}(s). They satisfy (5.1) even with zero error. The comparison, triangular, renaming, common disjoint addition, offset and single-column prime rules of Definition 5.2 hold also after appending an arbitrary common test to both sides, leaving the appended block unchanged. The renaming and disjoint addition rules here use blocks inside I and levels in E.

Proof. Use one ultrafilter refining the filter in Proposition 5.18. For r=|ρ|>0 take the limit of

```text
r^{(}(q_{ℓ})_{wt}(T_{j}(s))−L(h+logr)^{)}, h=log|Ω_{I,j}|, (5.6)
```

where q_{ℓ} uses the placement for L,j. Set the function to zero at r=0. The expressions are bounded above along the filter by the corresponding global ones, since the type restrictions are integral.

To see boundedness below and the simultaneous estimate choose, for each L,j, a column and row index type of a power n whose weighted global score per factor differs from the supremum by at most 1/L. Take n≥L arbitrarily large using Lemma 5.7. The global limit and bounded offsets give D=O(n) in Lemma 5.30, with constants independent of L,j,n on a large set. Its first estimate implies

```text
logr−Ent((m_{a}/n)_{a})=O(1/L).
```

The counts π there give a uniform lower bound in (5.6) for each prime. Indeed (q_{ℓ})_{wt} dominates the score of that very type at ℓ, and

```text
∑_{()} ∑ ( )
logℓ Φ_{wt}(T_{j})−(q_{ℓ})_{wt}(T_{j}) ≤ (π_{ai})/(n)log(|V_{ai}|m_{a})/(π_{ai})+O (log(n+1))/(n)+(1)/(L) .
ℓ∈P πai>0
```

The right side is bounded by finite entropy and the maximum log entry. Thus the limits are real. Let w be the limit of rπ/n in the compact box [0,r]^{ρ×κ}. Its row sums are one by uniqueness of the entropy maximizer, and

<!-- Source PDF page 119 -->

its column sums are the limits of rn_{i}/n. The entropy expression is continuous with zero terms interpreted by continuity. After multiplication by r this gives (5.1) with zero error. For every changed offset vector γ the same type gives a global lower score increased by ∑(n_{i}/n)(γ_{i}−β_{i}). Applying Proposition 5.18 at both offsets proves the supporting inequality for this single w and all γ. At r=0 use the zero weight matrix.

We verify the comparisons directly on the fixed placements. Any finite index known at the first endpoint can be sent to each auxiliary leg by a wire at total cost O(b_{j}) times its log cardinality. This uses only integral matrices and the equality law. In particular the occurrences of the column index on the class legs can be dropped and restored at vanishing cost. After dropping them, perform P_{0}VQ_{0} by the prescribed integral matrices at the endpoints, preserving the full word. Every allowed mixing of columns uses exactly the same classes and decreases the total weight. This proves the comparison by Lemma 5.7. The row count is unchanged by the invertible row map. For a triangular extension, apply diagonal powers of a variable at the row and column indices so that their exponent sum is one on the diagonal blocks and two on the upper right. This recovers the block diagonal by the lowest coefficient rule. For multiplication of one column by ℓ, a type with count n_{i} acquires the scalar ℓ^{ni}, whose loss is canceled exactly by the weight increase. Renaming is a relabelling of the balanced lists and class names. For a single block in a larger sum perform each of these operations on that block only, with the identity on the others. For renaming, the block index is already known at all legs. Empty row blocks contribute only unused letters and can always be suppressed.

An offset increase c in one block of r_{1} rows contributes r_{1}c to the limit. In fact the row and column counts in that block coincide for every nonzero type of the sum. Use near maximizing types for q_{ℓ} at either offset. Since their global scores are at least the local ones and the latter are bounded below after normalization, the same entropy argument as above forces the row proportions to tend to the uniform vector in both cases. Comparing the two scores in both directions gives the claim.

For a block sum of two tests with positive row counts r_{1},r_{2}, write u_{i} for the two normalized expressions (5.6). The sum estimate and G=L+O(b_{j}) give the upper bound

```text
∑2_{()}
Glog exp (Llogr_{i}+u_{i}/r_{i})/G
i=1
```

for its weighted value less Lh. This is Llog(r_{1}+r_{2}) + (u_{1}+u_{2})/(r_{1}+r_{2}) +o(1) by expansion at 1/G=0, using boundedness of the u_{i}. This proves subadditivity. For two identical blocks the extra index is just an equality tensor of size two and adds exactly Glog2 before normalization. Thus doubling is exact.

It remains to verify addition of the same disjoint path x^{′} to all columns of one block, with an arbitrary second block left alone. Write I=I_{1}⊔I_{2} so the original labels of the first block are supported on I_{1} and x^{′} on I_{2}. We give the details allowing the other block to depend on both sets. Use the product of the separate balanced list sets in the first block only. The fully balanced lists have density α there. Use m translates by separate permutations with multiplicities between k_{−} and k_{+}, logm=O(j+1) and log(k_{±}/m) =logα+o(1), as in construction 5.9. We claim one recovers the original weighted value up to o(1) for fixed L as j→𝒰 by adding Llogα to the first branch in the product version. The corrections on that branch change to the sum of the separate corrections up to O(b_{j}(j+1)) by the multinomial counts.

In a power restrict the first-leg type to a specified number a of occurrences of the first branch. An equality factor of size m on that branch at the two endpoints contributes exactly aLlogm on the type. At both ends one may pack its letters into the first a slots using the known branch word, and unpack them again by integral permutations. The other legs need no change. Thus it acts as the scalar weight Llogm there by the coarse type formula. For the translate cover use m such sheets and k_{±} product sheets. Send the sheet to the class legs from the first endpoint at cost O(b_{j}log(m+1))=o(1) including a blank choice on the other branch. Relabel by the two permutations, erase the sheet away from the endpoints, and number occurrences there. Keep k_{−} occurrences of every pair. The reverse restriction uses k_{+} sheets instead. All maps are integral and respect the branch. The resulting comparison proves the claim by adjusting the starting branch weight by −Llogm. No tensor of the second branch has been factored.

In the product version the second independent word on the first branch splits into prefix coordinates of the path x^{′}. Each such coordinate is an equality factor on the two endpoints and on the levels retaining it. Conditional equality factors on these sets also act as scalar weights by the packing argument since the branch is known at every leg. The difference from the plain word’s contribution after subtracting c_{j}(x^{′}) is exactly

```text
∑(√ )
(1)/(2) L^{2}+b^{2}_{j}ξ_{ν}^{2}−L logn_{ν}=O(1/L),
ν
```

<!-- Source PDF page 120 -->

by the triangle formula, using the retained lengths and fibre sizes of that word. The term Llogα is common to both comparisons. The effect on weighted value is therefore O(1/L) +o(1) in the successive limits. This proves the disjoint addition law in every context.

Lemma 5.32 (Additive replacement). One can replace the functions of Proposition 5.31 by additive functions satisfying all the same comparisons, the diagonal normalization and (5.1).

Proof. Work in the commutative monoid of tests up to row and column permutations, writing + for block sum in this proof. Tests with no rows are equivalent to the empty test for the comparisons, so suppress their unused columns. The comparison rule also identifies permutations. For each s choose a diagonal test d_{s} by taking one basis column for every row. Then

```text
f_{ℓ}(d_{s}+t)≤f_{ℓ}(s+t)
```

for every t. For a diagonal test the only supported weight with row sums one is the identity and its entropy cost is zero. Thus f_{ℓ}(d) =J(d) on diagonal tests by the joint estimate and the upper bounds.

Put λ_{ℓ}=logℓ, and let

```text
(∑ )
b(s)= λ_{ℓ} J(s)−max_{w} ℋ(V,w),
ℓ∈P
```

where w ranges over weights with supporting margins at s. This nonempty compact set is cut out by closed inequalities in a product of simplices. For a block sum it is exactly the product of the two sets, since entries outside the blocks vanish and the offset perturbations can be made separately. Hence b is additive. We have

```text
∑λ_{ℓ}f_{ℓ}(s)≥b(s).
```

First replace f_{ℓ} by

```text
p_{ℓ}(s)=_{ddiagonal}inf (f_{ℓ}(s+d)−J(d)).
```

The quantities decrease on adjoining a further diagonal by subadditivity and are bounded below by J(d_{s}). Consequently p_{ℓ} is finite, subadditive, additive on adjoining any diagonal by cofinality, and retains every inequality valid in all contexts. A common diagonal approximates all finitely many infima, so ∑λ_{ℓ}p_{ℓ}≥b. Moreover

```text
p_{ℓ}(t)+J(d_{s})≤p_{ℓ}(t+s)≤p_{ℓ}(t)+p_{ℓ}(s).
```

Exact doubling and subadditivity of f_{ℓ} imply f_{ℓ}(ns) =nf_{ℓ}(s) for all n≥1. Indeed divide 2^{k} by n with bounded remainder and apply subadditivity to 2^{k}s, then divide by 2^{k} and take the limit. Using the cofinal diagonals nd in the infimum for ns proves the same homogeneity for p_{ℓ}.

Seek additive real functions E_{ℓ} with ∑_{ℓ}E_{ℓ}(s) ≥b(s) and all inequalities

```text
E_{ℓ}(a)−E_{ℓ}(a^{′})≤C whenever λ_{ℓ}(p_{ℓ}(a+t)−p_{ℓ}(a^{′}+t))≤C foreveryt. (5.7)
```

These include the bounds λ_{ℓ}J(d_{s}) ≤E_{ℓ}(s) ≤λ_{ℓ}p_{ℓ}(s). It suffices by compactness of this product of intervals to check finite feasibility, including any finite number of additivity equations. Include E_{ℓ}(0)=0 for each ℓ, so that all interval bounds are instances of (5.7) with one argument zero. Suppose a finite system fails. By the finite linear inequality alternative there is a nonnegative combination of inequalities, with signed combinations of additivity equations, in which all variables cancel and the right side is strictly negative. The multipliers may be taken integral after scaling. Indeed the coefficient matrix on variables is integral, since the λ_{ℓ} occur only in the numerical bounds. In the linear subspace of cancelling multipliers with the given zero entries rational points are dense, and both positivity on the remaining inequality entries and strict negativity of the right side are open there.

Let S be the sum of tests from the joint lower bounds counted with these multiplicities. For each ℓ write A_{ℓ},B_{ℓ} for the sums of the two sides’ arguments in (5.7) and C_{ℓ} for the sum of its constants. Cancellation says

[A_{ℓ}]=[B_{ℓ}]+[S] in the group completion of the monoid, since all additivity equations vanish there. Thus for some u depending on ℓ,

```text
A_{ℓ}+u=B_{ℓ}+S+u.
```

Summing the comparisons one at a time with the remaining terms as context proves the comparison for A_{ℓ},B_{ℓ} with constant C_{ℓ}. Repeat it with contexts u+iS for i=0,...,n−1 to get

```text
λ_{ℓ}^{(}p_{ℓ}(B_{ℓ}+u+nS)−p_{ℓ}(B_{ℓ}+u)^{)}≤nC_{ℓ}.
```

<!-- Source PDF page 121 -->

The left side is at least λ_{ℓ}(np_{ℓ}(S) +J(d_{Bℓ+u}) −p_{ℓ}(B_{ℓ}+u)). Divide by n and pass to the limit. It follows that ∑C_{ℓ}≥∑λ_{ℓ}p_{ℓ}(S) ≥b(S), contradicting the strict negativity. This reasoning also covers the empty prime set, for which b≤0.

Take ∆_{ℓ}=E_{ℓ}/λ_{ℓ} for the fixed block, levels and primes under consideration. The bounds enforce diagonal normalization, and the aggregate inequality gives the weight estimate by taking a maximizer. All contextual comparisons hold by (5.7), in both directions for identities.

Theorem 5.33 (Binary pre-object). There exists a binary preliminary model B_{X} of Definition 5.2. It can be constructed from any family and distinguished member satisfying Theorem 4.12.

Proof. Choose the family and member furnished by Theorem 4.12. Use the system and filtrations of Proposition 5.14 with the product identity of Proposition 5.17. For the functions, take an ultrafilter containing all tails of the directed set of triples of finite binary blocks, finite sets of positive levels and finite sets of primes, ordered by inclusion in each coordinate. Use Lemma 5.32 on each triple. For a fixed admissible s and prime ℓ these values eventually lie in the compact interval [J(d_{s}),J(s)]. Take their limits, assigning arbitrary values off the required domains. Each fixed comparison involves only finitely many blocks and levels, since every path used has finite range and is left locally constant. Every such comparison holds eventually and passes to the limit. For a prescribed finite prime set use the joint bound on the larger sets and drop the other nonnegative losses. For the fixed test the supporting weight set is compact and independent of the triple. The maximum entropy cost on it therefore bounds the limiting loss, giving even the zero-error version of (5.1). This proves all the required laws.
