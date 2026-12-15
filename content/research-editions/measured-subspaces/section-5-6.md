<!-- Source PDF page 103 -->

## 5.6 Realizing a cut by a single label

For the next two arguments it helps to allow a more general label at an endpoint. A label consists of a family (u_{ω})_{ω∈D} of rational tensors on common auxiliary legs, their weights and a constant added to the weighted value. A plain label outputs the letter ω at the endpoint. A path outputs the full word and class lists of Definition 5.8, with constant −c_{j}(x). Write ⟨v,u⟩_{s} for the weighted value of ∑_{ω}v_{ω}⊗u_{ω} with v translated up by s, plus the two constants, less slog|D|. Dilation acts on relative positions, weights and constants simultaneously. In a matrix use ∑_{r,i,ω}t_{ri}v_{r,ω}⊗u_{i,ω}, keeping r,i at their respective endpoints, with separate auxiliary legs for each label, blank when inactive. Include the constants as weights on the respective indices. At distance s>0 give heights c,d the weights sc,−sd. The normalized rank is the limit of the exponential of the corrected value divided in the exponent by s, with zero for a zero tensor.

This construction gives a rank whenever all auxiliary radii tend to zero and the normalized single-entry exponentials are bounded. Indeed the sum estimate gives boundedness on every finite matrix. On a block sum the common index at the two endpoints is visible on a set with g=s and the total half perimeter tends to s, so

Lemma 5.7 gives additivity. Exponents on the two indices remove an upper triangular block. Forward matrix contractions mix only equal labels at the relevant endpoint, with nonincreasing weights. One can restore all auxiliary indices after the mixing, since sending an index to an entire auxiliary list costs at most πR times its log cardinality for radius R, by Lemma 5.5 and the perimeter bound for a disk. This bound is independent of the number of legs. Independent products of labels use D×D^{′} and give the product formula on Kronecker matrices, by sending indices at vanishing cost. If ⟨v, plain⟩_{0}=0, replacing a plain row by v can only decrease the rank. Indeed adjoin the tensor ∑v_{ω}⊗e_{ω} conditionally on that row and contract the matching letter. In a power, condition on the word of row indices by copying it to the new legs at the above cost. On a fixed index type the conditional product of auxiliary tensors is just a fixed product after a permutation of their factors at each leg. This costs zero in value by the normalization. Removing the index copies and taking the limit proves the comparison, also with another independent factor attached to the row. The same proof applies to columns. More generally an auxiliary tensor of value w attached to one branch replaces a scalar weight w up to the cost of sending the branch to its legs, in either direction. For the reverse inequality retain a nearly maximizing branch type of the scalar-weighted tensor and tensor with the corresponding product, using Lemma 5.7. This works whenever the branch is known at a set of legs from which the sending cost is small.

Lemma 5.15 (Extra source and target labels). On a fixed block, for x∈Q_{+} of positive variance σ^{2}=K_{I}(x,x) and b∈ℝ, the rank extends by a source label u and a target label v with the same height rule as in construction 5.9. Both can replace the respective plain labels without increasing rank. With heights zero and y≥0 they satisfy

```text
N_{yx}^{u}(1)≤e^{−yb}, N_{0}^{u}(1)≥ℙ(σZ_{1}≥b),
N_{v}^{yx}(1)≤e^{yb}, N_{v}^{0}(1)≥ℙ(σZ_{1}<b).
```

In the interval of mass one the source modulo the bottom gives F_{x}(b) and the target intersected with the interval gives the same step. These extra labels can be taken simultaneously. Under reflection across the horizontal axis, with the flat pulled back by that reflection, interchanging endpoints and negating heights transposes the matrix ranks. The target selector at b then corresponds to the source selector at −b. These labels are limits of normalized auxiliary tensors of the form just described, with a final common dilation δ↓0 of their positions and weights. Before this dilation the radii are bounded and the zero-distance pairings with a plain label are

<!-- Source PDF page 104 -->

zero. Independent products of these families have multiplicative ranks on Kronecker matrices, preserve the replacement rules in either factor, and agree with the original paired paths on disjoint blocks.

Proof. We construct the target. Put l=1+ε with ε>0, choose a large integer z, and write

```text
k=z^{2}σ^{2}/2, E_{0}=e^{k−zb}, n=⌊E_{0}/z⌋, m=n+1.
```

First let j tend to 𝒰 , holding these choices fixed. Let C be the path label for lzx. By homogeneity the rank of C against a plain target at distance l is P=e^{k}. For the row of two ones with columns plain and C, giving C height −zb, this rank is

```text
T=𝔼max(1,e^{zσZ1−zb}).
```

This is the two-column formula of Proposition 5.14 after scaling distances and weights by 1/l. In particular T−E_{0}→ℙ(σZ_{1}<b) by bounded convergence applied to (1−e^{zσZ1−zb})_{+}.

On D^{m} use the row of m ones with a plain target and columns having one plain slot and C in the other n slots, one column per possible exceptional slot. Denote its rank at distance l by N_{∗}. Taking the mth Kronecker power of the two-column row, group the m terms having one plain slot together and bound all others by the sum of their separate ranks. This gives

```text
T^{m}≤e^{−nzb}N_{∗}+(1+E_{0})^{m}−mE_{0}^{n}.
```

Since m/E_{0}→0, division by mE_{0}^{n} and the binomial expansion show that

```text
N_{∗}≥me^{nk}θ eventuallyforevery0<θ<ℙ(σZ_{1}<b).
```

The terms with two or more exceptional slots contribute at most (m/E_{0})e^{m/E0} after this division.

Use the following tensor v_{ω}^{∗} as target at its local origin. Output i∈[m] at the origin, a list (ω_{1},...,ω_{m}) at height ε with ω_{i}=ω, and the n labels C_{ωj} for j≠ i in their remaining order, based one unit below the origin. Sum over the free letters and include the n constants. Normalize by subtracting D_{∗}=⟨v^{∗}, plain⟩_{0} from its constant, giving v^{0}. Write d=log|D|. We record explicitly the comparisons, with errors o(1) as j→𝒰 for fixed z,ε.

```text
D_{∗}≤εlogm+εd+nl(k+d)+o(1),
⟨v^{∗},plain⟩_{1}+d≥llogN_{∗}+lmd−logm−o(1),
⟨v^{∗},plain⟩_{1}≤D_{∗}.
```

For the first, start with the n independent pairings, the exceptional wire of length ε, and a wire carrying i from the origin to the top, where one permutes the list. For the second send i down one unit so as to place the exceptional slot and order the other labels at the bottom. Sending it also to their auxiliary positions costs o(1) for this fixed m. The third attaches a plain wire of length one. Thus the normalized log pairing with a plain source at distance one is at least llogθ−o(1).

For the other bound replace the plain source by the dilation (ε/l)C, that is, the path for εzx. Apply convexity with coefficients ε/l,1/l to the following two placements, keeping the list at height l above the bottom. In the first placement i is at the bottom and the exceptional slot also uses C. In the second i is at the top and that slot uses the zero dilation of C. Their unnormalized values are at most ml(k+d) +o(1) and nl(k+d) +ld+o(1), respectively. In the first case the bottom can choose i freely by permuting the identical slots, sending the choice within the vanishing radius. In the second the top can permute freely with the exceptional slot first. Subtract d and the lower bound for D_{∗} just obtained. This gives

```text
⟨v^{0},(ε/l)C⟩_{1}≤ε(k−logm)−llogθ+o(1)≤ε(zb+logz)−llogθ+o(1).
```

Dilate v^{0} by 0<δ≤1. The zero-distance normalization is preserved. Its plain log pairing at distance one is at least the old one, by convexity in the distance from zero to one for the dilated label and homogeneity at distance δ. For fixed y≥0 the pairing with yx at distance δ is at most yb+o(1) in the successive limits j→𝒰 , z→∞. Indeed scale the preceding bound by δ and interpolate in the source amplitude between zero and δεz, using the plain upper bound zero. To pass from distance δ to one, interpolate with a distance S arbitrarily large. The pairing there is bounded by y^{2}σ^{2}/(2S) +o(1) by contracting a plain target with the normalized auxiliary tensor. Let S tend to infinity. Finally take ε↓0 and then δ↓0. Choose free ultrafilters in the successive outer limits, the same for every label. The radii go to zero and the stated estimates hold.

<!-- Source PDF page 105 -->

Interchanging top and bottom, applying the argument to the reflected flat and using threshold −b gives the source. Use the same limiting filters in the two constructions. Reflection across the horizontal axis followed by translation exchanges the two endpoints and leaves the horizontal path positions unchanged. Negating the heights preserves each endpoint weight after the exchange. This proves the transposition assertion and requires no reflection invariance of the flat.

All mixed single-entry bounds needed for the rank follow by contracting the normalized labels against plain ones, then using the original path bounds. In a matrix the conditional contraction argument preceding the lemma proves the replacement inequalities. Before the final dilation the radii stay bounded by 2+ε on a large set, since the horizontal lengths vanish for each fixed z,ε. These inequalities allow us to put the source below the plain source and the target above the plain target in the preorders of Lemma 5.4. To contract several comparable columns, duplicate the original columns first, replace individual copies, and then combine equal labels. The row case is identical. Independent products preserve the comparisons, including replacement in one factor, since the auxiliary contraction uses only that factor. On ordinary path labels the product rank agrees with the combined block rank by the balanced-list comparison.

For identification of the target, F_{x}(t) is contained in it for t>b, since the size against that target is at most e^{y(b−t)} for arbitrarily large y. The Gaussian has no atom, so the containment holds at b as well. The mass estimate makes it equality within the interval. For the source, modulo the bottom it lies in the image of U(0,0)∧K(yx,−ym) up to an error at most e^{−y(b−m)} for m<b. These images have vanishing excess over F_{x}(t) for t<m by the last clause of Lemma 5.13, transferred by Lemma 5.11. Let t↑b and use the source mass estimate. This proves the identifications.

Lemma 5.16 (Intersection with a lower height). Write R_{x}(b; c) =^{∧}_{y≥0}A(yx,c−yb) in the path system. For any rational matrix V with r rows put S(c) =^{∨}_{i}V_{i}R_{xi}(b_{i}; c). Then, for c^{′}≤c,

```text
S(c)∧A(0,c^{′})^{r}=S(c^{′}).
```

For the dual formula let V have m columns and take plain or selector target labels τ_{j} on the rows. With H=U(0,0)^{m}, B=K(0,0)^{m}, set

```text
T_{c}=H∧V^{−1}∏K(τ_{j},−c).
j
```

Then T_{c}∨ (H∧B) =T_{0} for c≥0. Both formulas hold also for independent products of the corresponding labels.

Proof. For nonzero variance the source labels of Lemma 5.15 at height c represent these cuts by height transfer. A zero variance cut is plain or zero at every height, so we may omit zero columns and use plain labels as needed. By transfer it suffices to take c^{′}=0. If the remaining matrix is zero, including the case of no inputs or no rows, all source images are zero modulo the bottom. We therefore take V ≠0 in the source argument.

In a one-sided matrix with these plain or selector sources and all targets plain at height zero, keep arbitrary source heights a_{i}. At every fixed distance s>0 the limit rank is the same, with the height weights sa_{i} as specified above. To see this, divide positions and weights by s, using homogeneity. The last dilation parameter of the auxiliary labels becomes δ/s. Before taking its limit the log value at distance one is convex in that parameter, after the inner limits, and bounded above by the sum estimate and zero-distance normalizations. It is bounded below for a nonzero matrix by the single-entry mass bounds, uniform for sufficiently small dilations. Indeed the inner limits exist at fixed dilation by the same bounds for scalar entries and the sum estimate, retaining the indices at the endpoints. A bounded convex function has an ordinary one-sided limit. The same reasoning applies to any finite independent products of these labels.

Denote the common rank by N(a,V ) and write

```text
D(a,V)=N(a,V)+r−N((a,0),[V,1_{r}]).
```

This is the dimension of the intersection with the plain space of height zero. We claim that for 0<h<1

```text
r≤N(ha,V)+r^{1−h(}r−D(a,V)^{)h}. (5.5)
```

Suppose r>0 and write K temporarily for the upper alphabet of size r|D_{0}|, where D_{0} is the word set of the labels. Use three vertical levels 0,h,1. Include the auxiliary legs near zero, of maximal radius R→0. The tensor X of V has lower index o with weights including ha_{i}, middle index z initially a singleton, and upper

<!-- Source PDF page 106 -->

index k∈K. The plain identity tensor I has lower index k, blank auxiliaries, and upper index k. Form Y by concatenating X,I only at the lower leg, still with a singleton middle index. When the upper leg is brought down to level h the normalized ranks of X,Y tend to N(a,V ) and N((a,0),[V,1_{r}]), respectively. Write + in the following calculation for a different sum which keeps the branch at the lower and middle indices, sharing the upper alphabet and using blank entries on unused auxiliary legs.

For a tensor P of this form let P̂ move the upper index down to level h, retaining it there, and attach an independent K-wire from h to 1. Its middle letter is (z,k^{′},k) and its entry is P (o,z,k^{′}) with equality to k at the top, suppressing the auxiliary indices. Write P≤_{∗}Q when in any additional summand their weighted values compare in that direction up to o(1), uniformly for each fixed finite number of operations. The following two comparisons suffice.

(i) Y +X̂≤_{∗}Ŷ+X. Indeed on the right, with block rows the lower index and block columns the middle

index, add the restriction of the first block row to the second after negating the latter. At the middle index contract k^{′}=k and sum to turn a hatted block into its unhatted version, adding the original second block column. In block form the resulting tensor, ordering this new column first, is

```text
( )
Y Ŷ_{.}
0 X̂
```

The row operation respects weights, since X is a restriction of Y . Erase the off-diagonal block by a lowest coefficient.

(ii) If the weighted value of P with upper leg at h does not exceed that of Q there, then P̂≤_{∗}Q̂. Indeed

the hatted branch consists of the independent wire and the auxiliary tensor P evaluated between levels 0,h. Replace that tensor by its scalar weight by the conditional comparison preceding Lemma 5.15. Its branch is visible at both levels. Sending the branch to the auxiliary legs costs O(R) since the convex hull is contained in the radius-R neighborhood of a segment. Now increase the scalar and reverse the comparison.

Take p>r−D(a,V ) and let P_{∗} be a single coordinate tensor of weight hlog(p|D_{0}|). At upper level h the exponential of the value divided in the exponent by h for X+P_{∗} dominates the sum of the two such exponentials up to a multiplicative 1+o(1). Indeed the branch is common at 0,h, the total half perimeter is h+O(R), and Lemma 5.7 applies after subtracting the common normalization hlog|D_{0}|. Consequently Ŷ≤_{∗}X̂+P̂_{∗} eventually. Hence

```text
I+X̂≤_{∗}X+P̂_{∗}+X.̂
```

Repeat with the same last summand retained, obtaining m copies of I bounded by m copies of X+P̂_{∗} plus one X̂, for every fixed m.

To evaluate this comparison use exponentials with denominator G=1+O(R) ≥1 bounding the total half perimeter, and first subtract log|D_{0}| from every value. Repetition with separate lower and middle indices gives exactly the factor m^{h/G} by the equality law. A hat adds (1−h) log|K| to the value at distance h by its independent wire. The sum bound therefore gives, on passing to the limit,

```text
m^{h}r≤m^{h(}N(ha,V)+p^{h}r^{1−h)}+N(a,V)^{h}r^{1−h}.
```

Here the power h on the last rank comes from changing the denominator from h to G. Let m→∞ and decrease p to r−D(a,V ) to get (5.5).

The arithmetic–geometric mean inequality yields hD(a,V ) ≤N(ha,V ). The factor h can be removed. For two independent copies write X,Y,Z,W for the four source images corresponding to V ⊗V^{′}, V ⊗1, 1⊗V^{′}, 1⊗1 with paired labels and heights. Write D,D^{′} for the two individual intersection dimensions and v^{′},r^{′} for the rank and row count of the second matrix. By multiplicativity and modularity

```text
µ(X∧Z)=Dv^{′}, µ(Y ∧W)=Dr^{′}, µ((X∨Y)∧(Z∨W))=D(v^{′}+r^{′}−D^{′}).
```

The last equality uses the augmented second matrix in both terms. The join of the first two intersections lies in the third. Thus µ(X∧W ) ≥DD^{′}. Iterating with independent copies gives hD^{2k}≤N(ha,V )^{2k} for all k, proving D≤N(ha,V ). Apply this to the common height c≥0 and let h↓0. The right side tends to the dimension of S(0) by height scaling. The reverse inclusion is immediate, proving the source assertion.

<!-- Source PDF page 107 -->

For the dual formula write N_{0}=rel(H,T_{0}). Under reflection, transposition and negation of heights, each target selector becomes its corresponding source selector by Lemma 5.15. The source identity applied to V^{T} at height c computes the rank after adjoining a plain identity. Its two summands have dimensions e^{c}N_{0},m and meet of dimension N_{0}. Transposing this augmented matrix back stacks the plain identity below V , so (5.2) gives

```text
rel(H,T_{c}∧B)=m+(e^{c}−1)N_{0}.
```

Also rel(H,T_{c}) =e^{c}N_{0} by the row height rule and rel(H,H∧B) =m. Modularity gives rel(H,T_{c}∨(H∧B))=N_{0}. Both summands lie in T_{0} by height order and the target replacement rule, proving equality by strictness. This calculation includes V =0 and m=0.

Proposition 5.17 (Independent products). On disjoint blocks the spaces generated from the steps satisfy

```text
µ(S⊙T)=µ(S)µ(T).
```

Proof. Use the product realization of Lemma 5.15. All dimensions of expressions in the original paths on the two blocks transfer, including the dimension of the intersection imposing both sets of array conditions. Thus it suffices to work there.

First let S,T be images of products of steps or full spaces by matrices V,V^{′} with r,r^{′} output coordinates. Use source labels, omitting zero inputs. Put s=µ(S), t=µ(T ) and let D be the dimension sought. Above the plain target bottom let A denote the full plain space at height zero in the rr^{′} coordinates. Denote the images for V ⊗1,1⊗V^{′},V ⊗V^{′} at common height c by X_{c},Y_{c},W_{c}. Replacement of either factor by a plain label shows W_{c}≤X_{c}∧Y_{c}. Thus D≥µ(W_{0}) =st. By Lemma 5.16, A∧X_{c}=X_{0} and A∧Y_{c}=Y_{0} for c≥0. Also µ(X_{c}∧Y_{c}) =e^{c}D. Write u=e^{c}>1. Consequently

```text
µ(A∨X_{c}∨Y_{c})≤rr^{′}+(u−1)(sr^{′}+rt−D),
```

since the intersection of the two images modulo A contains the image of X_{c}∧Y_{c}. Now W_{2c} adds at most (u^{2}−u)st, since W_{c} was already included. But the resulting sum has dimension exactly

```text
(r+(u−1)s)(r^{′}+(u−1)t)
```

by taking the Kronecker product of the two matrices augmented with the height-zero identities and applying

Lemma 5.16. Comparison proves D≤st.

For an image S and an inverse image T= (V^{′})^{−1}∏K_{i} of steps in the mass-one interval, use target labels for the K_{i}. Full conditions can be omitted, and zero conditions use the plain target. Inside the image for V ⊗1 the codimension imposed by 1⊗V^{′} is exactly the rank for V ⊗V^{′} with the specified source and target labels, by (5.2). This is s(r^{′}−t) by multiplicativity, which proves the formula. For two inverse images use the first calculation in the reversed lattice, interchanging source and target, transposing matrices and negating heights. This calculation uses only modularity, rank multiplication, the replacement inequalities and the dual height formula. In the reversed interval its conclusion says that the codimension of the sum of the two array conditions is (r−s)(r^{′}−t). Modularity gives D=st again.

Finally fix one variable T for which the formula holds against all the preceding simple forms. Every generated space in the other block can be written as

```text
S=q(U∧kerp), U=∏U_{i}
i
```

with U_{i} steps or full. Indeed sums concatenate the variables, meets equate outputs, images compose, and inverse images introduce unrestricted inputs with an output equation. The formulas already proved apply to U∧kerp and U∧ker^{(p}_{q}^{)}, both inverse images of step products with zero conditions. The map ^{(p}_{q}^{)} on U⊙T has image in (^{(p}_{q}^{)}U) ⊙T and its kernel has the computed dimension. Subtracting from µ(U)µ(T ) shows that this image fills the latter space by strictness. Restricting the output to zero first component therefore maps (U∧kerp) ⊙T onto S⊙T . Kernel subtraction proves the formula. Extend first against every simple T , then interchange the two blocks and repeat.

Proposition 5.18 (The weighted limit). For any admissible test with all labels in Q_{+} supported on I and having levels in E as in Definition 5.8, use the indicated placement and weights. Then

```text
|ρ|^{(}Φ_{wt}(T_{j}(s))−L(log|ρ|+log|Ω_{I,j}|)^{)}−→J(s).
```

<!-- Source PDF page 108 -->

The limit means that for each tolerance, for all sufficiently large positive integers L, the tolerance holds for 𝒰 -almost every j. Empty rows give zero by convention. The same assertion holds at every choice of the offsets.

Proof. Write r=|ρ|>0. At a>0 take the rankN(a) of V with column tags (ax_{i},aβ_{i}) against plain targets of height zero. We claim

```text
∫
N(a)=_{ℝ}ae^{ab}H_{s}(b)db.
```

Indeed Lemma 5.13 and transfer identify its source image over the plain bottom with the join over b of

```text
S_{b}=^{∨}V_{i}R_{xi}(b−β_{i};ab).
i
```

Here the change of variable from ax_{i} to x_{i} uses only positive dilation. On an increasing finite grid the intersection of S_{bi} with the earlier terms joined is exactly the same expression at thresholds b_{i}−β and height ab_{i−1}. One inclusion uses Lemma 5.16 since the earlier terms have height at most ab_{i−1}. The other follows by comparing with the previous term. Thus the dimension increments are (e^{abi}−e^{abi−1})H_{s}(b_{i}) after the initial term e^{ab0}H_{s}(b_{0}). Taking the supremum of these lower sums proves the claim.

The Gaussian tails, using the basis columns on the negative side, dominate e^{ab}|H_{s}(b) −r1_{{b<0}}| by an integrable function for 0<a≤1. Hence N(a) =r+aJ(s) +o(a) as a↓0. For fixed L divide all positions and weights by L, using homogeneity and the identity c_{j}(x/L) =c_{j}(x)/L. The limit over j of the expression in the proposition is rLlog(N(1/L)/r) by construction 5.9. Its limit over L is J(s) as required.

5.7 The value at a prime

We now use the arithmetic part of Theorem 4.12. Fix a nonempty list y of positions with G=g(y) >0, and a prime ℓ. On a nonzero rational tensor let v_{ℓ}(T ) be the minimum ℓ-adic order of its nonzero entries, with v_{ℓ}(ℓ) =1.

Definition 5.19 (Regularization at a prime). Suppress the fixed positions. For decompositions into finitely many nonzero rational tensors on the same alphabets set

```text
p_{ℓ}(T)= inf∑ Glog∑exp((Φ(T_{i})−v_{ℓ}(T_{i}))/G),
^{T=Ti} i
p^{∞}_{ℓ} (T)=_{n}inf_{≥1}p_{ℓ}(T^{⊗n})/n,
q_{ℓ}(T)=inf_{D}^{(}p^{∞}_{ℓ} (T⊗D)−Φ(D)^{)},
```

where D ranges over finite products of equality tensors d_{m}(S) on subsets of the legs, with m≥1 in every factor. Both S=∅ and the empty product are allowed.

For a nonempty finite list k of plane vectors write T[k] for the tensor obtained by repeating each letter at all positions y_{v}+k_{i}, imposing equality among its repetitions. Say that T has gain at least c for a flat Ψ if

```text
Ψ(T[k])≥Ψ(T)+cg(k)
```

for every such k.

Both p_{ℓ} and p^{∞}_{ℓ} lie between −v_{ℓ}(T ) and Φ(T ) −v_{ℓ}(T ) by the ultrametric inequality on the entries and the one-term decomposition. They decrease under integral restrictions with nonzero result, are subadditive on products and change by −v_{ℓ}(c) under multiplication by c∈ℚ^{×}. For p_{ℓ} use products of decompositions and rescale both ways. For p^{∞}_{ℓ} the subadditive sequence lemma shows the infimum is a limit, giving these assertions and exact powers. The exponential of p_{ℓ}/G is subadditive on sums by concatenation, taking zero at the zero tensor. For p^{∞}_{ℓ} expand the nth power of a sum, group words by multiplicities and use the product bound. For each factor U and fixed ε>0 the cost of any power i is at most i(p^{∞}_{ℓ}(U) +ε) +O_{ε}(1), including i=0. The multinomial theorem and then ε↓0 give the same exponential subadditivity.
