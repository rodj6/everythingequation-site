<!-- Source PDF page 29 -->

## 3.4 A polynomial rank estimate and the metric it forces

The linear sum law alone gives a bound on the price of moving a leg. The quadratic metric estimate comes from controlling two different matrix ranks of the same coefficient array. We give the polynomial construction, including its normalization.

Lemma 3.9 (Two flattenings). For n,m,l∈ℕ put

```text
{ ∑ ∑ }
P(n,m,l)= I∈ℕ^{[n]}: (2i+1)I_{i}=m, I_{i}=l .
i i
```

There is a finite positive constant κ such that |P (n,m,l)|≤2^{κ}√^{m}, and for each 0<κ^{′}<κ there is m>0 for which every integer k≥1 admits n,l with |P (n,k^{2}m,l)|≥2^{κ′k}√^{m}.

Take X=P (n,m,l)^{2}, Y =P (n^{′},m^{′},l^{′})^{2}, and D=4(m+m^{′}). On X×Y the identity matrix is a sum of rational matrices U_{0},...,U_{D} such that

```text
rkU_{j}≤(D+1)^{5}2^{κ}√√^{2j},
rk^{(}U_{j}((x,w),(z,y))^{)}_{(x,y),(z,w)}≤(D+1)^{5}2^{κ2(D−j)}.
```

Proof. Take the supremum of log_{2}|P (n,m,l)|/√m over m > 0 and nonempty sets. It is positive since 1+5=3+3. For u>0 the logarithm of the generating product for all multiplicities is bounded by

```text
∑−log(1−e^{−(2i+1)u})≤∑(1)/(j(e^{ju}−1))≤(1)/(u)∑j^{−2}.
i≥0 j≥1 j≥1
```

Nonnegativity justifies summation in either order. Taking u=m^{−1/2} and multiplying the product by e^{um} proves finiteness. At m=0 there is at most one array. Given a triple exceeding κ^{′}, put the ith entry of copy a∈[k] at index ki+a. The new weight per copy is km+(2a+1−k)l, so the total is k^{2}m and length is kl. The interleaving is injective.

For the rank construction use an indeterminate t. Define

```text
H_{ab}=[z^{b}]((1+z)^{a})/((1+t^{2}z)^{a+1}).
```

It has degree at most 2b in t, and in formal power series

```text
(1−t^{2})∑H_{ab}t^{2a+1}H_{ad}=1_{b=d}t^{2b+1}. (3.2)
a≥0
```

Indeed the generating series in z,w for the left side is

```text
(t(1−t^{2}))/((1+t^{2}z)(1+t^{2}w)−t^{2}(1+z)(1+w))=(t)/(1−t^{2}zw).
```

Let C=[n]⊔[n^{′}] with its two parts called left and right. On C form the block matrix

$$
K=\begin{pmatrix}(\mathbf{1}_{a=c}t^{2a+1})_{a,c}&(t^{2a+1}H_{ad})_{a,d}\\((1-t^2)H_{cb}t^{2c+1})_{b,c}&(\mathbf{1}_{b=d}t^{2b+1})_{b,d}\end{pmatrix}.
$$

For a left index a set its row and column bounds both to 2a+1. For a right index b use 2b+2 and 2b, respectively. Write u_{i},v_{j} for these bounds. Each entry has degree at most u_{i}+v_{j}. Its reflection is K_{ij}^{∗}(t) =t^{ui+vj}K_{ij}(t^{−1}).

<!-- Source PDF page 30 -->

On two copies of C, indexed by 0,1, define a matrix M with both off-diagonal blocks K. In each diagonal block use K^{∗} between different parts and zero within a part.

For x= (x_{0},x_{1}),z= (z_{0},z_{1}) ∈X and y= (y_{0},y_{1}),w= (w_{0},w_{1}) ∈Y form the row and column multiplicities

```text
I=((x_{0},y_{0}),(z_{1},w_{1})), I^{′}=((x_{1},y_{1}),(z_{0},w_{0})).
```

Use variables Z_{i} indexed by the two copies of C and define

```text
∏(∑ )_{Ii}
U(t)((x,y),(z,w))=[Z^{I′}] M_{ih}(t)Z_{h} .
i h
```

Every contributing monomial uses the prescribed row and column multiplicities. Its degree is at most ∑_{i}u_{i}I_{i}+∑_{i}v_{i}I_{i}^{′}=D, with the bounds repeated on both copies. The excess one in the right row bound cancels the deficit one in the right column bound because the right multiplicities all have length l^{′}. At t=1 the right-to-left entries vanish. Equal total multiplicities on each part then forbid left-to-right entries as well. What remains is the permutation interchanging the two copies of C, with coefficient one. Thus U(1) is the identity. Interchanging just the right parts of the two copies in rows and columns reflects every entry with the indicated bounds, since a within-part nonzero diagonal monomial of K is its own reflection. Write y¯= (y_{1},y_{0}), and w¯ = (w_{1},w_{0}). The interchange sends the right row multiplicities (y_{0},w_{1}) to (w_{1},y_{0}) and the column multiplicities (y_{1},w_{0}) to (w_{0},y_{1}). Consequently

```text
U(t)((x,w¯),(z,y¯))=t^{D}U(t^{−1})((x,y),(z,w)).
```

It remains to bound the rank of U_{j} = [t^{j}]U. By (3.2), the off-diagonal block factors as K_{ih} = ∑_{r≥0}A_{ir}t^{2r+1}B_{hr}, where on the left A_{ar}=B_{ar}= 1_{a=r} and on the right A_{br}=(1−t^{2})H_{rb}, B_{br}=H_{rb}. In the row product for copy s, replace the off-diagonal contribution to its ith linear form by ∑_{r}A_{ir}W_{r}. Let F_{s}(S) be the coefficient of W^{S} in this product, a polynomial in the variables of copy s. Substitution of W_{r}=t^{2r+1}∑_{h}B_{hr}Z_{1−s,h} shows that the term indexed by S_{0},S_{1} in U(t) is

t^{wt(S0)+wt(S1)}_{s}∏_{=0,1}[Z_{s}^{Is′}]^{(}F_{s}(S_{s}) ∏_{r}^{(}∑_{h} B_{hr}Z_{s,h}^{)S1−s,r)}, wt(S) =∑_{r} (2r+1)S_{r}.

For coefficient j one may truncate to r≤j, and the total weight is at most j. For each pair the remaining coefficient splits into at most j+1 products of a function of (x,y) and one of (z,w). The two weights and two lengths each lie in [j+1]. At fixed weights m_{0},m_{1} and lengths, the number of choices is at most 2^{κ(}√^{m0+}√^{m1)}≤2^{κ}√^{2j}. This proves the first rank bound. Reflection proves the second, since reversing the two components merely permutes rows and columns of the second flattening.

Lemma 3.10 (Eight positions). For the pseudometric d of any tensor value, abbreviate d(a,c) by d_{ac}. For any eight positions a,b,c,e,p,p^{′},q,q^{′} and x,y≥0,

```text
2(xd_{ac}+yd_{eb})≤x(d_{ap}+d_{cp}′+d_{aq}+d_{cq}′)+y(d_{bp}+d_{ep}′+d_{eq}+d_{bq}′)
+x^{2}+y^{2}+(1)/(2)(d^{2}_{pp}′+d^{2}_{qq}′).
```

In particular, if a seminorm N on ℝ^{2} gives a distance N(u−v) obtained as a pointwise limit of rescaled such pseudometrics, then N satisfies the parallelogram identity.

Proof. First take positive integers x,y. In Lemma 3.9 fix 0<κ^{′} <κ, choose its m>0 and take the two multiplicity sets at scales kx,ky for k→∞. Thus D=4mk^{2}(x^{2}+y^{2}), and log_{2}|X| lies between 2κ^{′}kx√m and 2κkx√m, with the corresponding bounds for Y . Place the four variables of U((i,j), (i^{′},j^{′})) at a,e,c,b. In binary units its identity matrix has value (log_{2}|X|)d_{ac}+ (log_{2}|Y|)d_{eb}. A nonzero coefficient of largest value has at least that value less glog_{2}(D+1), by Lemma 3.3, where g=g_{Ψ}((a,e,c,b)). For that same coefficient of index j_{0}, move the legs in the first flattening to q,q^{′} and in the second to p,p^{′}. Add the two upper bounds from rank factorization. After division by 2κk√m, the left side tends from below to at least 2(κ^{′}/κ)(xd_{ac}+yd_{eb}). The movement costs give at most the linear terms on the right. Polynomial factors cost O(log(D+1)/k), and the remaining cost is at most

```text
√ √ √
(2j_{0}d_{qq}′+ 2(D−j_{0})d_{pp}′)/(2k√m)≤ 2(x^{2}+y^{2})(d^{2}_{pp}′+d^{2}_{qq}′).
```

<!-- Source PDF page 31 -->

Let κ^{′}↑κ. This last bound is homogeneous in x,y, so division by common denominators and continuity give all nonnegative reals. The arithmetic-geometric mean inequality gives the stated form.

To use it for a seminorm, fix s,t∈ℝ^{2}. For each k≥1 one can choose z=k^{2}s+jt, 1≤j≤k, so that

```text
N(z+t)+N(z−t)+2N(s)≤2N(z+s)+6N(t)/k.
```

Indeed the k successive second differences telescope to at most 2N(t) by the triangle inequality. Choose one no larger than their average. Also N(z+s) ≥(1+k^{−2})N(z) −jk^{−2}N(t), and N(z) ≥k^{2}N(s) −jN(t). These inequalities give the claim. Choose w by interchanging s,t. In the eight-position bound take

```text
(a,b,c,e)=(z+s,w+t,−z−s,−w−t), (p,p^{′},q,q^{′})=(s+t,−s−t,s−t,−s+t)
```

and x = 2N(s), y = 2N(t). The four distances multiplying x sum to 2N(z+t) +2N(z−t), and those multiplying y sum to 2N(w+s) +2N(w−s). Substitution and cancellation give

```text
2N(s)^{2}+2N(t)^{2}≤N(s+t)^{2}+N(s−t)^{2}+24N(s)N(t)/k.
```

Pass to infinity and apply the resulting inequality to s+t,s−t to obtain the reverse inequality too.

Proposition 3.11 (Tangent half-plane and squared distance). In a geodesic extension write [a,b]_{r} for the division point at fraction r∈[0,1] from a. Then

```text
d([a,b]_{r},q)^{2}≤(1−r)d(a,q)^{2}+rd(b,q)^{2}−r(1−r)d(a,b)^{2}. (3.3)
```

Consequently d(a,c)^{2}+d(b,e)^{2} is at most the sum of the squared side lengths of a,b,c,e in that order.

More precisely, write P for the geodesic space and Ψ for its value. Let γ be a unit-speed segment on an interval containing zero in its interior. Suppose L(s) =d(γ(s),q) is differentiable at zero. There is a geodesic space Y with a tensor value Ψ_{Y} retaining any specified 𝒪-monotonicity, and maps j : P → Y , F : ℝ×[0,∞) →Y satisfying

```text
Ψ_{Y}(T;j∘y)≤Ψ(T;y), j(γ(s))=F(s,0), j(q)=F(0,1)
```

for all old positioned tensors and all s in the parameter interval. The map F takes affine segments to constant-speed segments and d_{Y} (F (v),F (w))=N(v−w), where the seminorm N satisfies

```text
N(s,t)^{2}=s^{2}−2stL(0)L^{′}(0)+t^{2}L(0)^{2}.
```

Proof. Use an ultrafilter along ε↓0 on (0,1]. On all families x_{ε} with d(x_{ε},γ(0))=O(ε) take the ultralimit of evaluations divided by ε. Each coordinate is eventually bounded by Lemma 3.3 after moving its positions to γ(0). This gives a tensor value retaining any specified monotonicity, with distance the ultralimit of ε^{−1}d. Identify points at distance zero to form Y . By Lemma 3.3 this changes no evaluation. Pointwise interpolation preserves the O(ε) distance bound by convexity, and its distance identities pass to the quotient, giving segments.

Represent j(p) by [γ(0),p]_{ε}. Simultaneous convexity from the constant assignment gives

```text
Ψ(T;([γ(0),y_{v}]_{ε})_{v})≤εΨ(T;y).
```

Divide by ε and take the limit to obtain the contraction. Represent F (s,t) by F_{ε}(s,t) = [γ(εs),q]_{εt} for sufficiently small ε, and by the base point otherwise. Its distance from the base point is at most ε|s|+εtL(εs) for small ε. Uniqueness of segments gives [γ(0),γ(s)]_{ε}=γ(εs) up to distance zero, so j(γ(s))=F (s,0), and j(q) =F(0,1) directly. Write w for the distance induced by F . We show that every ordinary segment maps to a constant-speed segment. Let (s,t) =(1−r)(s_{0},t_{0}) +r(s_{1},t_{1}) and let U_{ε} be the fraction-r point between the two corresponding representatives. Put A_{ε}=γ(εs), V_{ε}=F_{ε}(s,t), l=L(0). By convexity of distance,

```text
d(A_{ε},U_{ε})≤εtl+o(ε),
d(U_{ε},q)≤(1−r)(1−εt_{0})L(εs_{0})+r(1−εt_{1})L(εs_{1})
=L(εs)−εtl+o(ε).
```

The last equality uses differentiability from both sides. Both bounds hold for V_{ε} as well, and the triangle inequality forces equality up to o(ε). Extend from U_{ε} toward q by fraction εt to U_{ε}^{′}, and from V_{ε} to V_{ε}^{′} in the

<!-- Source PDF page 32 -->

same way. The extra distances are εtl+o(ε). Comparing distances to q gives d(A_{ε},U_{ε}^{′}) =2εtl+o(ε) and the same for V_{ε}^{′}. Thus in the limit U,V are midpoints from A to U^{′},V^{′}, respectively. Convexity first in the limit and then before passing to the limit gives d(U,V ) ≤d(U^{′},V^{′})/2≤d(U,V )/2. Hence U=V , proving the claim.

Vertical distances are l|t−t^{′}| and horizontal distances at most |s−s^{′}| by comparison with the base segment. In particular w(x,y) ≤|x_{1}−y_{1}|+l|x_{2}−y_{2}|, using coordinates numbered 1,2 here. Translation upward by any vector h with h_{2} ≥0 does not increase distances. Apply convexity at fraction 1/k between x,y and x+kh,y+kh and let k→∞, using the preceding bound. There is also no decrease. Order x,y by height and put y_{k}=x+k(y−x). The affine segment property gives

```text
kw(x,y)=w(x,y_{k})≤2(|h_{1}|+lh_{2})+w(x+h,y_{k}+h)=2(|h_{1}|+lh_{2})+kw(x+h,y+h).
```

Divide by k and pass to infinity. Thus pairs with the same difference have the same distance, since any two translates can be moved to a common higher translate. This yields a seminorm N on the whole plane by differences. The triangle inequality follows by translating three points into the half-plane, and homogeneity by the segment property. Every finite configuration can be translated there, so Lemma 3.10 gives the parallelogram identity. By polarization N^{2} is a quadratic form, including the case of a kernel by passing to the quotient. Its axis coefficients are 1,l^{2}.

For every a in the original parameter interval, convexity between the two segments from γ(0) to γ(a) and to q gives N(a,−1)≤L(a), with equality at zero. Differentiating the squared expressions at this contact fixes the cross term as stated. In particular

```text
L(a)^{2}≥l^{2}+2alL^{′}(0)+a^{2}.
```

After shifting the origin to any differentiability point this gives an affine lower support to s↦→L(s)^{2}−s^{2} there. Such points are dense since L is convex and Lipschitz on the segment, and the support slopes are locally bounded since |L^{′}|≤1. For any two endpoints take a convex combination of the two support inequalities and approach their desired division point by differentiability points. This proves convexity of L(s)^{2}−s^{2}, which is (3.3) by arclength parametrization. If the segment has zero length the assertion is equality. For the quadrilateral use the midpoint of [a,c], bound d(b,e)^{2} by twice the sum of its squared distances from b,e, and apply (3.3) twice.

Theorem 3.12 (Spectral bridge). The following assertions hold independently of the four-cycle obstruction.

(i) For either onset class, the strict four-point assertion implies the existence of an 𝒪-monotone homogeneous

flat. Here one may extend an 𝒪-monotone value to a geodesic space with simultaneously convex tensor evaluations, satisfying (3.3).

(ii) The following uniform version holds. Let the four marked positions in ℝ^{2}, paired in the order shown, be

```text
(−8,−3), (8,−3), (0,5), (0,−11).
```

For each ξ>0 some γ>0 works for every set Λ with a map p : Λ→ℝ^{2} and four marked elements mapping to these positions. Suppose an 𝒪-monotone value Ψ on Λ satisfies d_{Ψ}(i,j) ≤‖p(i) −p(j)‖_{2} except for the two marked pairs in either order, and the sum of their two distances is at least 32−γ. There is an 𝒪-monotone homogeneous flat Ψ^{′} such that

```text
Ψ^{′}(T;p∘y)≤Ψ(T;y)+ξN
```

whenever ‖p(y_{v})‖_{2}≤1 for all v and suppT lies in a box of log-size ∑_{v}log|B_{v}|≤N.

(iii) If the strict four-point assertion fails for 𝒪, then for every η>0 there exists n_{0}∈𝒪 such that for every

real C≥1, integer n≥0 with n≥n_{0}(C), and real θ, some J∈ℕ satisfies

```text
J≤e^{ηn}, 𝒜(n,J,θ,e^{−Cn}).
```

Proof. For (i) take the extension of Propositions 3.8 and 3.11. If every distance function along a unit-speed segment had |L^{′}|=1 whenever differentiable at a positive value in the interior, then on each segment from a to b of length l we would have

```text
d(q,γ(s))=max{d(q,a)−s, d(q,b)−(l−s)}.
```

<!-- Source PDF page 33 -->

Indeed the triangle inequality gives the lower bound and at each such differentiability point the supporting line of slope1 or −1 gives the upper bound at one endpoint. A zero of L gives equality directly. Continuity and density suffice, including the trivial segment separately. Choose s= (l+d(p,a) −d(p,b))/2∈[0,l] so the two expressions for p coincide. Applying the formula for p,q and using the triangle inequality through γ(s) gives

```text
l+d(p,q)≤max{d(p,a)+d(q,b),d(p,b)+d(q,a)}.
```

This contradicts the strict inequality with a,p,b,q in order. Thus some interior point, moved to parameter zero, has L(0)>0, |L^{′}(0)|<1. The form in Proposition 3.11 identifies the half-plane isometrically with a Euclidean half-plane by

```text
(s,t)↦−→^{(}s−tL(0)L^{′}(0), tL(0)√1−L^{′}(0)^{2)}.
```

Call its value Ψ_{1}. At any interior point c take the limit as u↓0 of u^{−1}Ψ_{1}(T ; c+uy) for every finite list y. The quotient is nonnegative and nondecreasing in u wherever the segment stays in the half-plane, by convexity and the constant-position law. Thus the limit exists, is homogeneous by a change of u, and retains monotonicity. Its distances are Euclidean and its value at y is at most Ψ_{1}(T ; c+y) whenever the latter is defined.

For (ii) we give the uniformity argument since the size of Λ is unrestricted. If the conclusion fails for a fixed ξ, choose counterexamples with γ↓0 and take their geodesic extensions. Denote the marked points by a,b,q,q^{′} in order. The squared-distance quadrilateral bound gives d(a,b)^{2}+d(q,q^{′})^{2}≤512, so each of these distances tends to 16. Parametrize [a,b] by arclength centred at its midpoint, and put L(s) =d(q,γ_{0}(s)) for this parametrization γ_{0}. By (3.3), both L(s)^{2} and its analogue for q^{′} are at most 128−d(a,b)^{2}/4+s^{2}. Hence at zero both distances tend to 8 by their sum bound from below. Choose differentiability points s_{0}→0. Then L(s_{0}) →8 and L^{′}(s_{0}) →0. Indeed the two secants to ±h for fixed 0<h<1 bound the derivative, giving an upper limit on its absolute value of (√64+h^{2}−8)/h, which tends to zero.

For all sufficiently late members the half-plane construction is therefore available about s_{0}. The old points a,b,q map in the tangent space to three Euclidean points A_{i} tending respectively to (−8,0),(8,0),(0,8), denoted by A^{0}_{i}. The map j of Proposition 3.11 contracts tensor evaluations and distances in the common ambient space Y . Set c=(0,3). Every z in the closed unit disk has z+c in the triangle with vertices A^{0}_{i}, since the triangle is 0≤y≤8−|x|. Use barycentric weights λ_{i} there and put z^{′}=∑_{i}λ_{i}A_{i}. For any original point v mapping under p to z, its image v^{′}=j(v) in Y satisfies

```text
d(v^{′},z^{′})^{2}≤∑λ_{i}^{(}‖z+c−A^{0}_{i}‖^{2}_{2}−‖z^{′}−A_{i}‖^{2}_{2}^{)}.
i
```

To see this, (3.3) says that squared distance to v^{′} minus squared Euclidean norm is convex on the half-plane. Apply the finite convex combination inequality, then use contraction and the original three distance bounds. No marked element lies in the disk. The right side tends uniformly to zero, since all λ_{i} lie in [0,1] and the three vertices converge. Also ‖z^{′}− (z+c)‖_{2}→0 uniformly. Thus moving each tangent image to z+c costs at most ξN for all late members by Lemma 3.3. Zero tensors need no movement and N≥0 with the totalized logarithm. Taking the homogeneous limit at c as in (i) gives the required simultaneous estimate, a contradiction.

For (iii), fix a block length L≥1 with log2≤ηL/3 and let the alphabet have size 2^{L}. Let R_{0},R_{1} be the two products of equality indicators on pairs (01,23) and (03,12), respectively. The value of D_{L} is (d_{02}+d_{13})Llog2. Failure of strictness bounds this by the larger value of the two R_{i}, hence by that of R_{0}⊕R_{1}. By Proposition 3.6, D_{L}≼_{𝒪}R_{0}⊕R_{1}. Write n=Ll+r, 0≤r<L. For n≥2L use the comparison at length l≥n/(2L), rate η/3 and accuracy parameter 2LC. Each sign contraction expands over the 2^{l} block words. If the first tag occurs k times, the two (01,23) alphabets each have size 2^{Lk}, the other two size 2^{L(l−k)}. Reading the two incident labels at each vertex gives exactly the four sign tables of Definition 3.1. For the remaining bits split D_{r} into its 4^{r} individual nonzero entries and append their local selectors, padding one pair of alphabets with unused labels forced to zero. At most one of these pieces contributes at a given output, so the error stays at most e^{−Cn}. The count is at most e^{ηl/3}2^{l}4^{r}≤e^{ηn} after imposing a constant lower bound on n. The onset rules absorb both changes.

## 3.5 A grid that rules out a cubic-monotone flat

Call the following the abundance hypothesis for this section. For every δ>0 and integer C≥0, for all sufficiently large u there exists J≤2^{δu} with 𝒜(u,J,2^{−Cu},2^{−2Cu}). This is exactly the negation of the obstruction to be proved.

<!-- Source PDF page 34 -->

Proposition 3.13 (Grid comparison). Under the abundance hypothesis no 𝒪_{3}-monotone flat exists.

Proof. Fix a=100, β=12000. Use the finite set of sites

```text
Λ={((i+j)/2,(i−j)/2):i,j∈ℤ, |i|,|j|≤2a}.
```

Its diameter is at most 4a. Take the 2a pairs of ends of the horizontal and vertical lines through the centres of the unit cells of [0,a]^{2}, one line in each row and column. Each end belongs to Λ if its two transformed coordinates x+y,x−y are integers. For half-integral ends use the following fixed convention instead. For a horizontal line at height j+1/2 take (x−1/2,j+1/2) at x=0,a, and for a vertical line at abscissa j+1/2 take (j,j^{′}) at j^{′}=0,a. The transformed coordinates are then integral and in range. Each pair has distance a. Let S be the product of the corresponding equalities of alphabet size 2^{u}, grouped by these sites. For the set E of ordered distinct site pairs put

```text
R=^{⊕} equalityatp,qofsize⌈exp(u/‖p−q‖_{2})⌉.
(p,q)∈E
```

Other legs of each block can have singleton alphabets. A product of wires of sizes m_{i}≥1 between sites at distances d_{i} is an integral restriction of R^{⊗b} if

```text
∑d_{i}logm_{i}+u|E|≤ub, u>0. (3.4)
i
```

In fact discard local wires by performing their sums locally. For each ordered pair at distance d, group all its labels into one alphabet of size M and reserve ⌈dlogM/u⌉ factors of R. Select that pair’s block and inject the grouped alphabet into the product alphabet. This spends less than one extra factor per pair up to equality. Spare factors are fixed at an entry equal to one.

We shall prove S≼_{𝒪3}R^{⊗β} for all sufficiently large fixed u. If a cubic-monotone flat existed, the comparison would give

```text
2a^{2}ulog2≤β^{(}u+4a+g_{Ψ}(id_{Λ})log|E|^{)}
```

by Lemma 3.3 and log⌈e^{x}⌉≤x+1 for x≥0. Here the flat is pulled back to Λ, independently of u. This is impossible since 2a^{2}log2>12000. A local expansion. By abundance with δ=1/100 and C=1106, multiply the approximation by 2^{1106u−1} to reach multiplier 1/2. Each denominator exponent decreases by 1106u−1 down to zero, and all excess integral terms enter the integer error. For large u≥300 we obtain, with 2≤J≤2^{u/100} (pad by zero if needed),

```text
D_{u}=L_{0}+L_{1}+L_{2}, ‖L_{1}‖_{1}≤2^{−1100u}, L_{2}∈2ℤ^{[2u]4}, max(‖L_{0}‖_{1},‖L_{2}‖_{1})≤2^{8u}.
```

Here L_{0} is twice the sum of legal summands, L_{2} twice the integer error and L_{1} the residual. There are 2^{4u} entries and each unscaled contraction has at most 2^{2u} products. These counts give the bounds, using J≤2^{u} and the triangle inequality. Each of the J pieces of L_{0} is a rational restriction of the four side wires with bit lengths (p,p,u−p,u−p), in the order (01,23,03,12). Refinement and truncation. For C≥1 and n large compared with C^{3}, put h=⌈C⌉, k=⌈n/h⌉, g=ah and M=kg^{2}. Then n≤hk≤1.01n provided n≥200C. Subdivide [0,a]^{2} into g^{2} squares. At each square put k copies of D_{u}, in order left, bottom, right, top, and contract the matching outputs at shared sides by summing the common symbol. The result is the product of end-to-end equalities. A valid boundary assignment has exactly one extension to the internal wires. Group each h consecutive fine lines on a side at the corresponding fixed end of the coarse line. This gives hk copies of S, from which n copies are obtained by fixing unused labels at matching constants.

Expand each of the M factors into the three L_{i} and put A=⌊M/100⌋+1. Choose t∈[0,1] a multiple of 2^{−A} that approximates θ modulo integers within 2^{−A}. The sum of terms having at least A occurrences of L_{2} is divisible entrywise by 2^{A}. Indeed for each fixed set of such occurrences, the other factors sum independently to L_{0}+L_{1}=D_{u}−L_{2}, which is integral. It follows that we may discard that sum after multiplying by t. Among the remaining words discard also those with at least A occurrences of L_{1}. At a fixed boundary the absolute value of a contraction is at most the product of the entrywise ℓ^{1} norms, since the summed assignments are a subset of the independent ones. The resulting error modulo integers is at most

$$
2^{-A}+3^M2^{-1100uA}2^{8u(M-A)}\le2\cdot2^{-M/100}\le e^{-2Cn}.
$$

<!-- Source PDF page 35 -->

The first truncation error used that the target has entries zero or one. For the last bounds use 1100A>11M, u≥300, and M≥10^{4}Cn. Summing many words on four side wires. At each square group by the three multiplicities τ_{i} of the L_{i} in its k slots. Expand the τ_{0} occurrences of L_{0} into their J choices, and group further by the sum P of their splits p. Thus at most (k+1)^{3}(uk+1) local groups suffice. For each word realize an arbitrary exceptional tensor L_{1} or L_{2} on a three-edge path around the square, using u,2u,u bits and zero on the unused side. Indeed the two outer vertices forward their symbols to their neighbours, the next vertex sends its pair along the middle edge, and the receiving vertex evaluates the array from all four symbols. The ordinary slots use P,P,uτ_{0}−P,uτ_{0}−P bits in aggregate. For fixed multiplicities and P , these sizes are common to the whole group. There are at most (2J)^{k} words, because the positions of the ordinary slots and their complement with prescribed exceptional types can be encoded as follows. For the ordinary versus exceptional mask there are at most 2^{k} choices, and a further 2^{k−τ0}J^{τ0} choices of types and ordinary labels. Since J≥2 this gives the stated bound. Send the word tag along a spanning tree of three sides. Require equality of the incident tags and let each vertex apply the table belonging to that word. Summing the common tag produces the local group exactly. The sum of the four log-sizes in this group is at most

$$
(2uk+2u(k-\tau_0)+3k)\log 2+3k\log J.
$$

Globally, the retained words have ∑_{squares}(k−τ_{0}) ≤2M/100. Hence all these wires together have total log-size at most 2.08uMlog2, using 3/u≤0.01. Placement at fixed sites. Put each shared leg initially at its fine side midpoint (x,y). Independently round x+y and x−y by the rule t↦→⌊t+ω⌋, using one common uniform ω∈[0,1) for each transformed coordinate throughout the grid. Transform back, obtaining sites in Λ. The two endpoints of a local side wire are adjacent side midpoints, hence differ in just one transformed coordinate by 1/h. Their expected distance after rounding is 1/(√2h), since the expected absolute difference of the two rounded numbers equals their original difference in absolute value. Each boundary label can be joined to its fixed coarse end at distance at most 3, as rounding moves a point at most one and the initial discrepancy is less than two. Choose a rounding with weighted interior cost at most its expectation. For each global choice of local groups the total cost in (3.4) before the rounding allowance u|E| is bounded by

```text
(2.08uMlog2)/(√2h)+12gkulog2≤un(1.5a^{2}+13a)log2.
```

This uses hk≤1.01n and 2.08·1.01/√2<1.5. For n≥|E| the budget uβn suffices. At each site multiply all its local tables and sum the shared symbols there, with a wire to each prescribed boundary symbol. These operations give one rational leg matrix per site applied to the packed product.

Finally the number of global groups has logarithm at most 4g^{2}log(3un). For n≥n_{0}C^{3} this divided by n tends uniformly to zero as n_{0}→∞, since C^{2}≤ (n/n_{0})^{2/3}. The local rational tables, with u fixed, use only finitely many basic entries. Clear a common denominator in each basic table. Each resulting site entry is a sum of products of O_{u}(M) bounded integers, over at most exp(O_{u}(M)) assignments. Indeed the shared labels have O_{u}(M) total bits, the wire sizes obey the preceding bounds and selecting a packed block only fixes or relabels indices. Thus the integer matrix heights are at most exp(O_{u}(n^{2})). The digit argument of

Lemma 3.4 still applies since the digit count per matrix is now O_{u}(n^{2}), a polynomial on the fixed finite set of legs. More explicitly, expand each integer matrix by signed binary digits and absorb the powers of two into the real coefficients. The resulting polynomial number of terms costs O_{u}(log(n+1)) in the logarithm of the count, covered by taking half the original rate allowance. Reduce each scalar modulo one since its sign contraction is integral. The remaining contractions have entries at most max(1,‖T‖_{1})^{n} for the fixed tensor T=R^{⊗β}, so retaining O_{u}((C+1)n) binary digits per scalar at doubled accuracy suffices. Denominators and t enter the external scalars. This proves the proposed comparison with cubic onset.
