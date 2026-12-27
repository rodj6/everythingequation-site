<!-- Source PDF page 46 -->

## 13 The size of an action and its residual fields

How much of a tuple of elements of K can move simultaneously? Two questions intervene. One asks whether a given differential can be detected at all. The other asks how many values its evaluation can take at the scale H_{i}. They differ even for a single logarithmic differential. If u is a sequence of powers of 2 with λ(u) >0,

Proposition 5.2 gives Du/u∈A∩O=k for every D∈𝔤. Such values have exponential growth rate zero. Under (R), dlogu is detected, since u is transcendental over k.

We assume (R) only where indicated. A lattice formula answers the second question. Its value is also the infimum of the total cost of finitely many exact derivative evaluations determining the given observation. For the first question we reduce arithmetic rank to the corresponding problem on the field of elements whose derivatives have growth rate zero. The reduction alone gives no lower bound for the supply of derivations on that field.

13.1 Projected growth

Let V be the solution set of any homogeneous linear system over K with variables in A at fixed finite nonnegative upper bounds on λ, as in Theorem 3.1. Linear observations are finite K-linear combinations of these variables. For a finite tuple X of observations define

```text
e_{V}(X)=_{S⊂}sup_{X(V)}lim_{𝒰} (log#S_{i})/(H_{i}).
```

Here S ranges over the internal subsets of X(V ). Such a set consists of all selections [s_{i}], s_{i} ∈S_{i}, from nonempty finite sets of rational tuples of uniformly bounded normalized height. The cardinalities count distinct outputs. If two such families give the same internal set, their lists agree on a large set, as one sees by selecting an element of the difference otherwise. We use the term entropy for this rate, with natural logarithms, and use the same supremum to define the entropy of any nonempty subset of K^{n}.

Every nonempty subset of k^{n} has entropy zero. In fact for each ϵ>0 every member of each list has height at most ϵH_{i} on a large set of indices, since otherwise a violating selection exists. Counting numerators and denominators proves the assertion. The same proof, counting coefficients, applies within any fixed finite-dimensional k-subspace of K^{n}. Choose representatives of a k-basis. If some entry had no expression at the indices using coefficients of height at most ϵH_{i} on a large set, choosing such entries would contradict membership in the subspace. No independence over K of this basis is required. Projection by a fixed linear map cannot increase the growth of an individual internal set.

For a finite subsystem T containing the operands of X, equip its solution space over K with the pair of lattices induced by the coordinate conditions over A and by the norm bounds over O. Write T_{X} for the intersection with kerX, with induced lattices. If b_{j} are the caps of the pair in Lemma 2.3, put p(T ) =∑_{j}max(0,b_{j}). In split coordinates the common sections are the tuples of a_{j}∈A with λ(a_{j}) ≤b_{j}.

Theorem 13.1 (Projected counts). The supremum defining e_{V} (X) is attained and

```text
e_{V}(X)=inf_{T}^{(}p(T)−p(T_{X})^{)}, (13.1)
e_{V}(X,Y)=e_{V}(X)+e_{V∩kerX}(Y). (13.2)
```

For observations with values in ∏_{j}{a∈A : λ(a) ≤u_{j}}, u_{j}>0, equality e_{V} (X) =∑_{j}u_{j} holds exactly when the entire product is attained.

Proof. Fix representatives for the coefficients throughout. Consider one finite system T with m variables and let L_{j} be their original bounds. At index i, impose its specialized equations on integers with absolute values at most exp((L_{j}+σ)H_{i}), for a common fixed slack σ>0. The normalized logarithm of the number of solutions has ultralimit p_{σ}(T ) =∑_{j}max(0,b_{j}+σ). To see this, the A-basis matrix of the integral lattice has an A-left inverse, since the intersection with the coordinate lattice is saturated and a summand by elimination. For clarity, take the split basis matrix Y , scalars h_{j} with λ(h_{j}) =L_{j} and scalars t_{l} with λ(t_{l}) =b_{l}. The matrix diag(h^{−}_{j}^{1})Ydiag(t_{l}) likewise has an O-left inverse. Its columns form a basis of the intersection of the rescaled solution space with O^{m}. These fixed identities and ranks specialize on a large set. Consequently the split coordinates of integer solutions have denominators dividing a single integer of log size o(H_{i}), and sizes at most exp((b_{j}+σ+o(1))H_{i}). For the lower bound take integer multiples of a common denominator for the basis matrix, also of log size o(H_{i}), in boxes of caps b_{j}+σ−η for fixed η>0, with zero in nonpositive slots. The

<!-- Source PDF page 47 -->

forward norm estimate puts them in the required box. Let η decrease to zero. Doubling all radii does not affect the result.

The identical argument applies to T_{X}. Subtracting one witness in a given fibre bounds its size by the doubled kernel count. Conversely add every kernel witness to one witness per distinct output. All these sums are distinct and satisfy the doubled bounds for T . Thus the rate for the projected integer lists is exactly

```text
p_{σ}(T)−p_{σ}(T_{X}).
```

If an internal set lies in the actual projection of T , then for any fixed ϵ>0 every entry admits a rational witness with slack ϵ and individual denominator logs at most ϵH_{i} on a large set. Otherwise a failing selection would have no witness in K. Clearing denominators in m variables costs slack mϵ and at most exp(mϵH_{i}) choices of multiplier. The preceding count with σ= (m+1)ϵ, followed by ϵ↓0, gives the upper bound in (13.1).

By the countable determination of finite projections in Theorem 3.1, choose increasing finite tests T_{n} such that intersecting their projections on the operand block gives the full projection on that block. For each test retain the entire operand block of one integer witness for each distinct value of X. Choose σ_{n}∈(0,1/n] with the difference of the two finite rates within 1/n of its value at zero. On a large set the projected integer count has rate at least this difference minus 1/n. Take n=n(i) →_{𝒰}∞ sufficiently slowly that these estimates hold. For each output selection, the retained witnesses give one tuple in the operand block. Its extensions to every fixed earlier test are obtained by restriction from the n(i)th witness on a large set, with vanishing slack. These extensions have bounded normalized heights coordinate by coordinate. Thus the operand tuple lies in the full projection, so the output selection belongs to X(V ). The resulting internal set has rate at least the infimum in (13.1). Under enlargement of T the projected integer lists can only shrink at each fixed slack. Letting the slack tend to zero shows that the differences in (13.1) decrease as well. For V ∩kerX the family of tests T_{X} is cofinal, by including all equations X=0. Cancellation for the three finite systems T,T_{X},T_{X,Y} and passage to the same directed limit give (13.2).

For the last assertion add the target slots with their bounds as equations and variables. If equality holds, every finite test containing these equations and bounds has that same projected rate, by inclusion of the actual image and the upper bound for the product. Let U be the span over K of its common sections, and N=U∩kerX. The nonnegative slots spanU. Thus degU=p(T ) and p(N) =p(T_{X}). Indeed the span of the common sections of any pair has degree equal to the sum of the nonnegative caps, as one sees in split coordinates. Here N and T_{X} have the same common sections and induce the same pair on their span. For Q=U/N with quotient lattices, additivity of determinant degree gives

```text
p(T)−p(T_{X})=degQ− ∑ |b_{j}(N)|.
bj(N)<0
```

Project to a maximal independent subset of the target coordinates on Q. Both lattice maps land in the corresponding target lattices, so degQ is at most the sum of the selected u_{j}. Indeed a full-rank inclusion of pairs cannot decrease degree. On determinants the coefficient of the inclusion in A-frames has log norm at least zero and that in O-frames has log norm at most zero. Equality of degrees forces both coefficients to be units. Since all u_{j}>0, equality with the full sum therefore forces every coordinate to be selected, both lattice maps to be isomorphisms and all caps of N to be nonnegative. Lift a target separately over the two rings. The difference lies in N and can be split between its two lattices by rounding in each nonnegative slot. Correct the lifts to agree. Compactness with the target prescribed now gives surjectivity. The converse follows by counting integers in the boxes.

Corollary 13.2 (Linear observations of small total size). For any X, e_{V} (X) is the infimum of ∑_{j}u_{j} over finite lists of linear observations θ_{j} taking values in A at bounds u_{j}≥0 on V and determining X there. It suffices to allow lists giving X as a K-linear combination on V .

Proof. Determination means equality of readings forces equality of outputs, or kernel containment on V . The lower bound follows from (13.2) and counting numerators with negligible denominators. For the upper bound use U as above but quotient by the spanW of the common sections killed by X. The quotient U/W has degree p(T ) −p(T_{X}) and only nonnegative caps, since its common sections span it. Its split coordinates extend linearly to the ambient variables and express X on U since W ⊂kerX. Apply (13.1). The positive-bound restriction in the preceding theorem cannot be dropped. The zero map into k has full rate zero.

<!-- Source PDF page 48 -->

13.2 Exact derivatives suffice

For a subspace V of 𝔤 defined by any family of homogeneous linear constraints on values of derivations we use the system of slots Da, a∈A, with the differentiated ring laws and the bounds λ(Da) ≤λ(a), prescribing zero at zero and on k. Derivatives on K are linear expressions in these slots by the quotient rule. For x∈K^{r} write dx for the tuple of observations D↦→Dx.

Theorem 13.3 (Cost of exact evaluation). For every such V and every finite x one has

```text
⎧_{⎨s} ⎫_{⎬}
e_{V}(dx)=inf ∑λ(y_{j}):y_{j}∈A\{0},^{∩}ker(dy_{j}|_{V})⊂ker(dx|_{V}) .
^{⎩}j=1 j^{⎭}
```

Proof. Corollary 13.2 gives the lower bound on cost. For the upper bound it suffices to consider positive integer sequences. For a nonzero reduced fraction a/b, a direction fixing it satisfies Da/a=Db/b∈k by coprimality and the norm bound. Thus on the kernel at the original tuple the velocities of all numerators and denominators lie in a finite-dimensional k-space. By (13.2) adjoining them costs zero entropy, and their derivatives determine those of the original tuple. Signs can be chosen on a large set. Drop zero entries, taking the empty list if none remain.

For fixed δ>0 take the dyadic integer B_{i}=2^{⌊δHi/log2⌋}. Expand each integer in base B with a fixed finite number of digits, and order all digits d_{1},...,d_{m}. Then

```text
e_{V}(d(d_{1}),...,d(d_{m}))=e_{V}(dx). (13.3)
```

Indeed DB/B∈k, so imposing DB=0 preserves both entropies by (13.2). On the further kernel of dx, for each expansion x_{ν}=∑_{ℓ<L}B^{ℓ}a_{ℓ} the carries

```text
t_{j}=B^{−j}∑B^{ℓ}Da_{ℓ}
ℓ<j
```

belong to O by the bounds and to A by the complementary sum. Hence Da_{j} =Bt_{j+1}−t_{j} lies in Bk+k. The conditional entropy of the digit velocities is zero. Conversely these velocities determine dx once DB=0, proving (13.3).

In digit order put V_{j}=V ∩^{∩}_{ℓ<j}kerd(d_{ℓ}) and e_{j}=e_{Vj} (d(d_{j})). Then 0≤e_{j}≤δ and ∑e_{j}=e_{V} (dx). For fixed ϵ>0 choose one finite test in each V_{j} including its digit slot, with a fixed positive slack so small that the projected integer lists have size at most exp((e_{j}+ϵ/2)H_{i}) on a large set. This uses (13.1) and continuity of the two finite sums.

Arrange the distinct values e_{j}+ϵ in increasing order w_{1}<···<w_{s}, w_{0}=0. Choose one prime for each successive increment from the interval [(1)/(2)exp((w_{l}−w_{l−1})H_{i}),exp((w_{l}−w_{l−1})H_{i})]. Let W_{j} be the product through the level e_{j}+ϵ. The primes can be chosen to avoid W_{j} dividing any nonzero integer on the jth list, simultaneously for all j. Indeed the prime number theorem gives exp((w_{l}+o(1))H_{i}) ordered prefix choices through level l. A nonzero entry of size exp(O(H_{i})) admits only boundedly many such prefixes dividing it, since each increment is fixed and positive. Under independent uniform choices the total bad probability therefore tends to zero. This ordering of moduli does not change the digit order.

Observe the derivatives of B, all the chosen primes, and the integer remainders d_{j}modW_{j}, omitting zero arguments. If D kills the observations, induct on j. At stage j, D∈V_{j} and Dd_{j}∈W_{j}A by the product rule. Clear the negligible denominators in the fixed test, including that of Dd_{j}/W_{j}, by one multiplier. The resulting integer witness is within the fixed slack and has output divisible by W_{j}. Thus Dd_{j}=0. All digits, and hence x, are fixed. The total cost is at most

```text
δ+w_{s}+∑(e_{j}+ϵ)≤e_{V}(dx)+2δ+(m+1)ϵ.
j
```

Let ϵ tend to zero before decreasing δ.

<!-- Source PDF page 49 -->

## 13.3 A weighted count over varying point fields

The preceding entropy has an arithmetic application conditional on rank. We give the version in which the field of definition varies, since the distinction between an index at p and a length at a prime above p matters here.

Theorem 13.4 (Weighted count under separation). Assume (R) on all rational sequence fields. Let (X,S) be a smooth geometrically integral projective variety over ℚ of dimension d>0 with a reduced strict normal crossings divisor, let L be ample and fix a positive degree bound b. For a closed point x outside S put F=ℚ(x), n=[F : ℚ] and h_{M,F} (x) =nh_{M} (x) for any of the absolute logarithmic heights. Use the retained places of §4.3, omitting in addition p≤b!. For the arithmetic evaluation ρ_{v} of §4, equivalently its image under the injection following Definition 4.4, put

```text
B(x)= ∑ r_{v}logNv ≤ log|discF|+nR_{S}(x,F), r_{v}=ℓ_{Rv}(imρ_{v}).
vretained
```

For each ϵ>0 there exists a nonempty open U⊂X\S over ℚ such that

```text
∑ exp^{(}h_{KX+S,F}(x)−B(x)^{)}≪_{ϵ,U}exp(ϵH) (H≥1). (13.4)
[ℚ(x):ℚ^{x}]^{∈}≤^{U}b,^{closed}hL,F(x)≤H
```

Thus the coarser term on the right in the bound for B(x) may also be used in the exponent with a minus sign. The field discriminant is charged once. Here B(x) is the actual image length, as in Corollary 12.6. Passing from a pointwise bound to the sum requires two further steps. A large list contains a point with a large space of attainable velocities, and those velocities can be counted within a single lattice by packing in the space of embeddings. Appendix E.7 gives the proof. The open and the implied constant are existential.

## 13.4 Relative rank from higher derivatives

Call a linear observation on a k-Lie subalgebra 𝔥⊂𝔤 scalar if it is the evaluation of a field one-form and its image is contained in k. We use the condition

```text
η(𝔥)⊂k =⇒ η(𝔥)=0 (η∈Ω^{1}_{K/k}). (13.5)
```

This permits nonzero forms annihilating the action.

The argument by successive orders of differentiation belongs to the tradition of algebraicity by slopes. Compare Bost [6, §4.2.2, (4.18)], André [2, Theorem 5.4.3] and Bost–Chambert-Loir [7, Theorem 6.1]. Here the two lattices of the sequence field give a lower bound for the degrees of the successive quotients. We use the differential argument below directly, without invoking those algebraicity criteria.

Theorem 13.5 (Relative rank). Suppose (13.5) holds and let C=K^{𝔥}. For every finite tuple x in K,

```text
dim_{K}span_{K}{Dx:D∈𝔥}=trdeg_{C}C(x).
```

In particular 𝔥 separates Ω^{1}_{K/C}.

Proof. Let the left side be p. It is bounded above by the right side by separability. If p=0, all entries are fixed. Otherwise choose p pivot entries t of x on which the velocities spanK^{p}.

A fixed positive lower bound. Choose p directions whose columns Dt are a basis. The K-linear functionals on K^{p} taking these columns into k form a p-dimensional space over k. Each nonzero candidate ℓ is nonzero on some initial column. Applied to the form ℓ(dt), (13.5) gives a further column on which ℓ has value outside k. Imposing scalar values on this column strictly decreases the dimension over k. After finitely many steps we have a list D_{j} whose columns admit no nonzero candidate. Form the A- and O-lattices generated by these same columns. Their common sections span, so their caps are nonnegative by Lemma 2.3. A zero cap would give a nonzero coordinate functional whose value on every selected column lies in A∩O=k. Thus the least cap ρ is strictly positive. We keep these directions and ρ fixed throughout. The same argument applies to the values of any finite tuple of forms of positive evaluation rank, using coordinates on their span.

Partial derivatives. Put

```text
L={z∈K:thereexistf_{i}∈KsuchthatDz=∑_{i}f_{i}Dt_{i}foreveryD∈𝔥}.
```

<!-- Source PDF page 50 -->

This is a field containing C and the entries of x. The coefficients are unique and define derivations ∂_{i} : L→K. Expanding [D,E]z and using closure under brackets gives

```text
∑D(f_{i})Et_{i}=∑E(f_{i})Dt_{i}.
i i
```

Write f= (f_{i}) as a column and P for the matrix of the first p velocity columns Et. For E in this list let Q have columns Ef. The displayed equality gives P^{t}Df=Q^{t}Dt for every D∈𝔥. Since P is invertible, every f_{i} belongs to L. Write J= (∂_{j}f_{i})_{ij}. Substitution gives P^{t}JP=P^{t}J^{t}P , so J is symmetric. As z was arbitrary, the ∂_{i} commute on L. Their common constants are exactly C. The original directions need neither preserve L nor commute.

Growth of the derivative spaces. Suppose m>p entries y of x are algebraically independent over C. Let f be the row of the N=^{(m}_{m}^{+n)} monomials of total degree at most n in y. The rows ∂^{α}f spanL^{N} . Otherwise normalize a nonzero relation vector over L of minimal support annihilating all these rows to have one coefficient 1. Differentiating gives relation vectors of smaller support, all zero. Thus its coefficients lie in C, contrary to independence.

Choose a∈A\{0} with ay_{ν}∈A for all ν. Each entry of g=a^{n}f is a product of n elements of the fixed list a,ay_{1},...,ay_{m}. Thus it is integral and its log norm is at most cn for a fixed c≥0. The same bounds hold after applying any word in the selected D_{j}, since each direction preserves A and is nonexpanding. Let U_{r} be the K-span of the rows from words of length at most r, including the empty word, with the two lattices generated by those rows. Then

```text
( )
U_{r}=span_{K}{a^{n}∂^{α}f:|α|≤r}, dimU_{r}≤^{p+}_{p}^{r} .
```

Indeed the product rule gives the following expansion modulo the span of rows a^{n}∂^{β}f with |β|<r,

```text
∑_{p} (∏_{r} )
D_{j1}···D_{jr}g≡a^{n} D_{jν}t_{iν} ∂_{i1}···∂_{ir}f.
i1,...,ir=1 ν=1
```

A derivative of a^{n} or of a coefficient leaves fewer derivatives on f. All successive partials of f belong to L^{N} , where the formula for their first derivatives applies. Since the columns D_{j}tspanK^{p}, their pure tensors span every tensor power. The expansion gives both inclusions by induction, without requiring a∈L. In particular U_{r}=K^{N} for all sufficiently large r.

Degrees of the successive quotients. For r ≥ 1 give Q_{r} = U_{r}/U_{r−1} the image lattices from U_{r}. The expansion defines a surjection (K^{p})^{⊗r}→Q_{r}. It carries the tensor powers of the two column lattices into the respective image lattices, as is seen on tensors of the generating columns. Select pure tensors in a split A-basis whose images are a K-basis of Q_{r}. These images lie in the A-lattice, and each belongs to the O-lattice after multiplication by a scalar of log norm rρ. Indeed the sum of the r corresponding caps is at least rρ. Wedging these vectors gives degQ_{r}≥rρdimQ_{r}.

The kernel lattices induced on U_{r−1} contain the lattices generated at the preceding step. The image lattices are free, so the short exact sequences split over the two rings separately. Degree additivity and monotonicity therefore give degU_{r}≥degU_{r−1}+degQ_{r}. The initial line generated by g on both sides has degree zero. At full rank the two lattices lie in A^{N} and the box with cap cn. Hence for every positive integer R,

```text
∑ ( ( ))
Ncn ≥ ρ r(dimU_{r}−dimU_{r−1}) ≥ ρR N−^{p+R} .
r≥1^{p}
```

Here the sum ends at the first full rank. With R=⌈Bn⌉ and fixed B>c/ρ this is impossible for large n since m>p. This proves the assertion for every tuple. In particular the velocities on any finite part of a transcendence basis over Cspan the full coordinate space over K. Every nonzero form over C has a nonzero coefficient on such a finite part and is therefore detected.

<!-- Source PDF page 51 -->

## 13.5 The field of zero growth and the scalar filtration

Set

```text
Z={x∈K:e_{𝔤}(dx)=0},
P_{0}={η∈Ω^{1}_{K/k}:e_{𝔤}(η)=0},
I={D∈𝔤:η(D)=0foreveryη∈P_{0}}.
```

Proposition 13.6. The set Z is a relatively algebraically closed, 𝔤-stable subfield. Moreover

```text
P_{0}=KdZ, I=ann_{𝔤}Z, e_{I}(X)=e_{𝔤}(X)
```

for all finite tuples of forms X. The ideal I satisfies (13.5), has fixed field Z, and separates Ω^{1}_{K/Z}.

Proof. The chain rule (13.2) gives subadditivity on tuples by monotonicity under restriction. If Y is a linear combination of the entries of X, then e_{𝔤∩kerX}(Y ) =0, so e_{𝔤}(Y ) ≤e_{𝔤}(X). Thus P_{0} is a K-space. The sum, product and quotient rules make Z a subfield. If x is algebraic over Z, implicit differentiation of its separable minimal polynomial expresses dx as a K-linear combination of differentials of elements of Z. Hence x∈Z. For D∈𝔤 the Lie derivative of a form θ satisfies

```text
(ℒ_{D}θ)(E)=D(θ(E))−θ([D,E]).
```

If θ takes integral values of cap u on 𝔤, so does ℒ_{D}θ. Any η∈P_{0} agrees on the action with a combination of linear observations of arbitrarily small total bound by Corollary 13.2. These are field forms since the slots are derivatives. Differentiating this agreement shows that ℒ_{D}η is determined by the observations and their Lie derivatives, with at most twice that total bound. Thus P_{0} is stable, I is an ideal, and ℒ_{D}dx=d(Dx) gives stability of Z.

If Y is a finite tuple from P_{0}, the two orders of (13.2) give

```text
e_{𝔤∩kerY}(X)=e_{𝔤}(Y,X)=e_{𝔤}(X).
```

Imposing all the vanishing conditions still preserves the entropy by (13.1), since each finite test uses finitely many. Thus K^{I}=Z. A scalar observation on I has entropy zero there and hence on 𝔤, so it vanishes on I.

Theorem 13.5 gives separation over Z. The kernel of Ω^{1}_{K/k}→Ω^{1}_{K/Z} is KdZ, giving P_{0}⊂KdZ. The reverse inclusion follows from the definitions.

One can instead remove just the scalar observations successively. Write V_{0}=𝔤, let V_{α+1} be the intersection in V_{α} of the kernels of all scalar observations there, and intersect the preceding spaces at limits. Put F_{α}=K^{Vα} and write ω_{1} for the first uncountable ordinal.

Proposition 13.7. The V_{α} are ideals, F_{α}⊂Z, and V_{ω1}=V_{ω1+1}. In particular V_{ω1} separates Ω^{1}_{K/Fω1} . For each successor and each nonzero limit γ, respectively,

```text
F_{α+1}={x:dim_{k}V_{α}x<∞}, F_{γ}=^{∪}F_{α}.
α<γ
```

Under (R) every countable stage gives a strict inclusion F_{α}⊊F_{α+1}.

Proof. Suppose V_{α} is an ideal. If η is scalar on V_{α} and D∈𝔤, then on V_{α} one has (ℒ_{D}η)(E) =−η([D,E])∈k. Thus for E∈V_{α+1} this expression vanishes and [D,E] lies in V_{α+1}. Induction, taking intersections at limits, gives ideals and stable fixed fields. As in Proposition 13.6, the finite-test argument preserves the entropy of every tuple at each stage, also at limits. Thus F_{α} ⊂Z. A scalar observation on V_{ω1} has the same image already on some V_{β} with β countable. Indeed countably many tests determine the projection to its operands by Theorem 3.1, and the supremum of their countably many stages is countable. It is therefore killed by stage β+1. Now apply Theorem 13.5. The fixed-field formulas and strictness are proved in Appendix E.

<!-- Source PDF page 52 -->

## 13.6 Extension with the original norm bound

For a field C as in Theorem 13.5, set A_{C}=C∩A, O_{C}=C∩O. The crucial property for extending derivatives is closure under taking divisors of integer representatives, including divisors of very high multiplicity.

Lemma 13.8. If t∈C^{×}, every element of K^{×} with prime support contained in that of t, up to a set of normalized log weight zero, lies in C. In particular C= Frac(A_{C}), and for each maximal ideal 𝔪 of A,

```text
C∩A_{𝔪}=(A_{C})_{𝔪∩AC}.
```

Proof. In the common residue formula of Proposition 5.2 the nonzero orders of t are units modulo the corresponding prime off weight zero. Indeed, for fixed M the sum of logp over primes p>M with v_{p}(t_{i}) ≠0 and p|v_{p}(t_{i}) is at most

```text
(1)/(M)∑|v_{p}(t_{i})|logp≤(2h(t_{i}))/(M).
p
```

The finitely many primes at most M have weight zero. Divide by H_{i}, take the ultralimit and then let M increase. Let z have the prescribed support. For each D∈𝔥 choose a common multiplier for t and z as in

Proposition 5.2. At each prime in the support of t the corresponding principal part is the multiplier times the order divided by that prime. Since Dt=0, the multiplier is zero modulo each such prime outside a set of weight zero. Thus the principal parts for z have at most simple poles on a set of weight zero, regardless of the multiplicities in z. It follows that Dz/z∈A∩O=k. By (13.5) this observation vanishes. Apply the conclusion to the reduced numerator and denominator. The denominator of an element of A_{𝔪} avoids 𝔪 by coprimality.

Theorem 13.9 (Extension and reduction of rank). Let 𝔥 satisfy (13.5), C=K^{𝔥} and b≥0. Every ℚ-derivation δ : C→K with

```text
δA_{C}⊂A, λ(δx)≤λ(x)+b (x∈C^{×})
```

extends to a ℚ-derivation of K preserving A with the same bound. For C=Z or C=F_{ω1}, restriction maps 𝔤 onto the k-derivations C→C preserving A_{C} and nonexpanding for |·|_{∗}. For these two fields

```text
(R)_{K} ⇐⇒ (R)_{C},
```

where (R)_{C} means separation of Ω^{1}_{C/k} by these intrinsic derivations.

Proof. We give the geometric lifting argument explicitly. Take a finite tuple of nonzero x_{i}∈A, including all arguments of A_{C} on which values have been prescribed in a finite test. Choose a finitely generated ℚ-subfield B⊂C containing the latter, such that M=B(x_{i}) has the same transcendence degree over B as C(x_{i}) over C. Take a transcendence basis from the tuple and include the finitely many coefficients witnessing algebraicity of the other entries. The fields are regular over ℚ, since a rational sequence algebraic over ℚ is constant.

Represent B⊂M by projective models over ℚ, taking the closure of a graph so that the maps given by every x_{i} to ℙ^{1} as well as the map to the base are morphisms. Apply weak toroidalization [41, Theorem 1.1], prescribing the union of zeros and poles of the x_{i} as the proper closed subset on the source. The modifications are projective birational, so the resulting smooth models f : (Y,D_{Y} ) → (S,D_{S}) remain projective. Both boundaries have strict normal crossings and the map is toroidal. In particular the logarithmic tangent map

```text
T_{Y}(−logD_{Y})−→f^{∗}T_{S}(−logD_{S})
```

is surjective. Indeed in completed geometric toroidal charts, including the invertible torus coordinates, the matrix in logarithmic coframes is the constant exponent matrix. Its rank is full at the generic point by dominance and characteristic zero, and passage to the completion preserves a nonzero generic minor. Thus some maximal minor of the constant matrix is a unit at the point. Surjectivity descends by faithful flatness. The same geometric input is used in [18, §9].

Evaluate the generic point supplied by M⊂K at the valuation rings O and A_{𝔪}, using properness. At O scale δ|_{B} by a scalar of log norm −b. All base logarithmic coordinates are then integral, as are derivatives of ordinary regular coordinates. Lift by the displayed surjection over O and undo the scaling. As each x_{i} is a monomial in boundary equations times a unit locally, the resulting derivation D_{O} : M→K above δ|_{B} satisfies

```text
λ(D_{O}x_{i})≤λ(x_{i})+b.
```

At a maximal ideal 𝔪 of A we need an ordinary integral lift. Each x_{i} is regular at the centre since its value lies in A_{𝔪} and its map to ℙ^{1} is everywhere defined. Write t_{j} for local boundary equations on the base

<!-- Source PDF page 53 -->

through the centre, and z_{l} for the equations of the components of (f^{−1}D_{S})_{red} through the centre upstairs. Then t_{j}=u_{j}∏_{l}z_{l}^{ajl} for units u_{j}. For each l choose j with a_{jl}>0. There is d_{l}∈A_{C} associated to z_{l} in A_{𝔪}. Indeed take the integer gcd of the reduced numerators of z_{l} and t_{j}. Their denominators are units there and z_{l} divides t_{j} there. Lemma 13.8 puts this gcd in C.

In a smooth coframe containing the dz_{l}, prescribe D^{′}z_{l}= (z_{l}/d_{l})δd_{l} and put the other ordinary coordinate velocities equal to zero. These are integral, since z_{l}/d_{l} is a local unit. The d_{l} need not lie in M. Only the prescribed values of their derivatives in K are used. On each base boundary equation the logarithmic error is

```text
∏
(δ(t_{j}/_{l}d^{a}_{l}^{jl}))/(t_{j}/∏_{l}d^{a}_{l}^{jl})−(D^{′}u_{j})/(u_{j}).
```

The first argument belongs to C and is a local unit. By Lemma 13.8 both it and its inverse belong to the indicated localization of A_{C}, where δ takes integral values in A_{𝔪} by the quotient rule. The ordinary base-coordinate errors are integral for the same reason. Correct these errors by an integral logarithmic tangent via the surjection. Adding it to D^{′} gives an ordinary integral tangent with exactly the prescribed base values. The sum need not be logarithmic along the horizontal boundary.

These local solutions give one lift D_{A} : M →K with all D_{A}x_{i} ∈A. In fact restrict the A-module of derivations having these integral outputs to B. The required vector lies in its image after every localization, since finitely many outputs can be cleared by one denominator outside 𝔪. Membership in a submodule can be tested at all maximal ideals. By Theorem 13.5 and the choice of B, the restrictions of 𝔥span Der_{B}(M,K). Write

```text
D_{A}−D_{O}=∑(a_{j}+o_{j})D_{j}|_{M}, D_{j}∈𝔥, a_{j}∈A, o_{j}∈O,
j
```

using K=A+O. The common lift D_{A}−∑a_{j}D_{j}=D_{O}+∑o_{j}D_{j} on M has both desired bounds, since b≥0. The differentiated addition and product laws on A with the prescribed restrictions and individual bounds are therefore finitely solvable. Theorem 3.1 and the quotient rule give the extension.

For Z use 𝔥=I and for F_{ω1} use 𝔥=V_{ω1}. Both fields are 𝔤-stable by Propositions 13.6 and 13.7. A derivation on either field over k satisfying the intrinsic bounds lifts with b=0 and still kills k. For rank, take finite sublists of a transcendence basis of C/k and a transcendence basis of K/C. Lift separating directions on the first and use 𝔥 on the second. The block triangular evaluation matrix gives separation on the combined list. Conversely separation on K restricts to separation on C by stability and separability. There is no assertion of a Lie algebra section.

Theorem 13.10 (Geometry over the fixed field). With 𝔥 and C as in Theorem 13.9, every finitely generated extension C⊂L⊂K admits a smooth projective model over C that is geometrically rationally connected. In particular an abelian variety or a smooth projective geometrically integral curve of positive genus over C gains no new points over K.

The proof in Appendix E.5 uses the movable height class and foliation method of [18, §9]. Here the strict positivity comes from the absence of nonzero scalar observations in the relative action. No positivity on the field C is inferred. In particular the reduction alone does not exclude Z=K. If 𝔤=0 then every observation has zero growth and separation over Z is vacuous. An arithmetic input is still needed to deduce separation over k by this route.

With (R) one has k⊊Z⊊K. Indeed a dyadic power of positive log norm lies in Z\k by the calculation at the start of this section. For the other inclusion apply Lemma E.3 to the integers from 1 to ⌊exp(H_{i})⌋. Their normalized heights are bounded and their counting rate is one, so some selection x satisfies e_{𝔤}(dx) ≥1 and lies outside Z.

Theorem 13.11 (Linear retraction). Consider an arbitrary family of affine linear equations over Z in variables with prescribed finite nonnegative log bounds, as in Theorem 3.1. If each finite subsystem admits a solution in A at those bounds, the whole family admits a solution in A_{Z} at the same bounds. In particular there is an A_{Z}-linear retraction

```text
R:A−→A_{Z}, λ(Ra)≤λ(a).
```

It extends Z-linearly to the localization ZA and continuously to a retraction K̂→Ẑ for the norm |·|_{∗}.

The proof in Appendix E.6 uses prime powers of negligible radical weight to sample attainable values. This is a linear retraction. The continuous extension on K takes values in Ẑ, with no assertion that its values belong to Z.

<!-- Source PDF page 54 -->

## 13.7 Descent of finite extensions and strict relative degree

We conclude with an application to the two division families. The calculation in this subsection was completed after notice of the public release, before consultation of the released proof source.

Theorem 13.12 (Descent criterion). Let 𝔥 satisfy (13.5) with fixed field C. For a finite extension F/K, let B denote the integral closure of A and let P be the product of distinct ramified primes in the specialization fields, as in Theorem 7.2. The following are equivalent.

1. F=KE for some subfield E⊂F finite over C.

$$
\text{2. }\ P\in C.
$$

3. Every D∈𝔥 satisfies D(B) ⊂B under its unique extension to F .

When they hold, E may be taken equal to F^{𝔥} and K⊗_{C}E→F is an isomorphism.

Proof. First realize F by the sequence construction of Theorem 7.2. Specialize a monic minimal polynomial of a primitive element. A factorization on a large set would give one over K since monic factors of fixed degree have coefficients of height O(H_{i}) by the root bounds. Thus its point fields have the required degree, and the generated sequence field is the entire one by the same degree bound. Its integral ring in that theorem is the integral closure here. It is finite free over A, and conversely a monic equation over A puts a root in this ring by clearing the coefficient denominators with one integer of log size o(H_{i}) and scaling the root by the same integer.

The fixed field C is relatively algebraically closed in K by separability, so K/C is regular. In the first case take a primitive element of E/C. Its monic polynomial over C stays irreducible over K. Upon specialization the polynomial has integral coefficients and unit discriminant outside the support of the finitely many nonzero coefficients and discriminant. There the extension is unramified. Lemma 13.8, applied to the union of these supports by taking their integer radical products, gives P∈C.

By Theorem 7.2, condition (3) is equivalent to DP/P ∈A for every D∈𝔥. The product of the omitted ramified primes at most [F : K] belongs to k^{×}, so including them does not affect this test. This observation then takes values in k by the norm bound, so (13.5) gives P∈C. Conversely P∈C implies DP=0.

Assume the last condition and take E=F^{𝔥}. Differentiating the minimal polynomial over K of each element of E produces a relation of smaller degree. Its coefficients vanish, so the polynomial is over C. Regularity gives linear disjointness, and the degree bound in F gives [E : C]≤[F : K]. Put M =KE. If F ≠M, let T=ker Tr_{F/M} , a nonzero K-space stable under 𝔥 since derivations commute with conjugation. Take the pair on T consisting of B∩T and the lattice of vectors of maximum archimedean log norm at most zero. The latter is a full free O-lattice, as justified below.

In a split basis of this pair take a shortest nonzero integral column y. In fact, if the caps are b_{j} and the split columns are y_{j}, then

```text
⎛ ⎞
λ_{∞}^{⎝}∑a_{j}y_{j}^{⎠}=max(λ(a_{j})−b_{j}), λ_{∞}=maxλ_{σ}.
j^{jσ}
```

This follows by scaling into the O-lattice, since all real log norms occur in K. Nonzero A-coefficients have nonnegative log norm. The shortest integral vectors therefore belong to the k-span of the maximal-cap columns. Every Dy lies in this span by integrality, trace stability and archimedean nonexpansion in Theorem 7.2. Extend the shortest split columns to a K-basis of F . In that basis each coordinate of Dy belongs to k. It also depends K-linearly on finitely many derivatives of elements of K, since differentiating the monic minimal polynomial ∑a_{j}T^{j} of y gives Dy=−∑y^{j}Da_{j}/∑_{j≥1}ja_{j}y^{j−1} by separability. Expand the fixed factors in that basis. By (13.5) the coordinates all vanish. Thus y∈E⊂M, contradicting Tr_{F/M} (y) =[F : M]y≠0.

For the lattice assertion, in a specialized integral basis use real Minkowski coordinates, with real and imaginary parts at one embedding of each complex pair. The matrix U_{i} and its inverse have norms at most exp(cH_{i}) for a fixed c>0 by the height bounds for the basis and the nonzero integral discriminant. Approximate the entries by rational numbers to error exp(−(2c+1)H_{i}) with log heights O(H_{i}), using a common rounded denominator. The resulting matrices W_{i} have W_{i}U_{i}^{−1} tending to the identity and hence preserve the maximum norm up to bounded factors. Thus the lattice on F is the inverse image of O^{[F:K]} under [W_{i}]∈ GL_{[F:K]}(K). Intersecting with T gives the assertion by elimination.

<!-- Source PDF page 55 -->

For a finite list f= (f_{1},...,f_{N} ) in K^{×} let S denote the union of its prime supports. For a family U_{i}⊂S_{i} put µ(U) =lim_{𝒰}H_{i}^{−1}∑_{p∈Ui}logp. Identify two families when their symmetric difference has weight zero. For the squarefree product of S, take the common multiplier of D in Proposition 5.2. Its nonzero residues define a support modulo weight zero, since a change of representative can only affect primes dividing negligible denominators. Write S_{∗} for the supremum of these supports over D∈𝔥.

This supremum exists. In the metric of symmetric difference an increasing sequence converges by taking representatives of its successive terms along a slow diagonal, keeping the first n pairwise distances within 1/n of their limits at stage n. Its limit is the least upper bound. For an arbitrary family choose increasing finite unions with weights tending to the supremum of finite-union weights. Their limit dominates every member since adjoining that member cannot increase its weight, and it is least.

Let T ⊂K^{N} be the space of tuples (δf_{j}/f_{j})_{j} for δ∈ Der_{C}(K,K), and h_{Pl}(T ) the normalized projective height of its Plücker coordinates.

Proposition 13.13 (Relative determinant inequality). Under (13.5), if r=dimT>0, then

```text
µ(S_{∗})>h_{Pl}(T).
```

The gap is allowed to depend on the tuple and the action.

Proof. By Theorem 13.5 the actual columns spanT . As in the positive-cap step there, select finitely many with both lattice spans having a common splitting with least cap ρ>0. The pair has degree at least rρ. Enlarge the O-lattice to T∩O^{N} and add T∩A^{N} to the A-lattice. Modulo A^{N} its image is contained in the cyclic image of A/P_{∗}A, where P_{∗} is the squarefree representative of S_{∗}. Indeed at p the vector of principal parts is the common residue multiplier times (v_{p}(f_{j})/p)_{j} by Proposition 5.2. These classes are well defined up to negligible support. A finitely generated submodule of this cyclic image is cyclic with annihilator containing P_{∗}A, by lifting generators and using Bézout. Thus the determinant increases from that of the ordinary pair by at most λ(P_{∗}). Explicitly, one additional generator u of the enlarged lattice modulo the ordinary one satisfies P_{∗}u∈T∩A^{N} , and an exterior product uses it at most once. The ordinary degree is −h_{Pl}(T ), since both saturated intersections give primitive determinant coordinates over their respective rings. Hence rρ≤µ(S_{∗}) −h_{Pl}(T ).

Corollary 13.14 (One division level). With 𝔥,C as in Theorem 13.12, let z∈K\{0,1} and n=ℓ^{s}≥3 be an odd prime power. The splitting field of the nth roots of z and 1−z descends to C exactly when z∈C. The same statement holds for the splitting field of the cyclic subgroups of order n of the Legendre curve of parameter z.

Proof. If z ∈C both constructions are defined over C. Otherwise the log tangent of (z,1−z) is the line generated by (1−z,−z), of height h^{∗}(z) by primitive coordinates. The proof of Proposition 13.13 gives µ(S_{∗}) ≥h^{∗}(z) +ρ. At a prime in S the contact order is max{|v_{p}(z)|,|v_{p}(1−z)|}. Thus even a common pole is counted once. The normalized sum of these orders weighted by logp is at most 3h^{∗}(z), using the coprime numerator, denominator and their difference. By Theorem 8.4, at a prime in S missed by the ramified product P the order is at least n, apart from fixed primes. Charging order one on the ramified part of S_{∗} and order n on its complement in S_{∗} gives

```text
µ(S_{∗}∩suppP) ≥ (nµ(S_{∗})−3h^{∗}(z))/(n−1) ≥ ((n−3)h^{∗}(z)+nρ)/(n−1)>0.
```

In particular some multiplier is nonzero on a positive-weight part of P . Thus P ∈/ C and Theorem 13.12 excludes descent. The strict gap is needed already at n=3. At level two the implication can fail. For t∈/C, the value z=(2t/(1+t^{2}))^{2} is nonconstant over C, yet both z and 1−z are squares and the Legendre two-torsion is rational.
