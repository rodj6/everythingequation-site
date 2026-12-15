<!-- Source PDF page 35 -->

## 10 Ordinary curvature recovers arithmetic degree

The next argument is independent of (R). It explains why the degree which occurred in Proposition 6.4 survives in ordinary differential forms, even though passage to field cohomology annihilates its class.

<!-- Source PDF page 36 -->

## 10.1 The complex and the main assertion

Use the ordinary differential and the subcomplex

```text
G^{j}=Ω^{j}_{A/k}∩Ω^{j}_{O/k}⊂Ω^{j}_{K/k}, H^{j}(G)=ker(d:G^{j}−→G^{j+1})/dG^{j−1}.
```

The inclusions are those of Lemma 2.4. Here and below H_{dR}^{j}(K/k) means the cohomology of the algebraic field complex. In particular G is an intersection of modules of ordinary forms. We do not take a completed complex or the hypercohomology of a cover.

For a line with generators m=te as in Proposition 2.2, a connection consists of α_{A}∈Ω^{1}_{A/k} and α_{O}∈Ω^{1}_{O/k} such that

```text
α_{A}−α_{O}=dlogt.
```

Under a change of frame by a unit the corresponding form gains its logarithmic differential. Our signed class is

$$
c(L)=[-d\alpha_A]=[-d\alpha_O]\in H^2(G).\tag{10.1}
$$

Connections differ by elements of G^{1}, and tensor product adds their coefficients. The sign agrees with the commutator in Proposition 9.2. This fixes a convention only. The proof below uses the lift in Proposition 9.1, which requires neither (R) nor any derivation.

The logarithmic transition is familiar from de Rham Chern classes [24, Tags 0FLE, 0FUQ]. For an arithmetic analogue of the Atiyah class and the study of line bundles with connections see [8, §3]. The question here is which ordinary classes in the intersection complex become exact over K.

Theorem 10.1 (The degree kernel). Every line has a connection. The map on H^{1} from G to the field is injective. After extending the additive degree map of line classes by k-linearity, the sequence

$$
0\longrightarrow\mathbb R\otimes_{\mathbb Q}k\xrightarrow{c} H^2(G)\longrightarrow H^2_{\mathrm{dR}}(K/k)\tag{10.2}
$$

is exact at its first two nonzero terms. Products of any two classes in the image of c vanish. A line admits a flat connection exactly when its degree is zero.

There is no surjectivity assertion at the right. In particular this is a statement of detection. It places no upper bound on the degree.

## 10.2 Realizing every degree on a single elliptic curve

Take E : y^{2}=x^{3}−2 over Q, origin 0_{E}, and P_{0}=(3,5). Doubling gives abscissa 129/100. At 2, for a point of abscissa order −2l<0, the ordinate has order −3l and the tangent slope has order −l−1. The doubled abscissa then has order −2l−2. Hence P_{0} has infinite order. Its canonical height a for the origin divisor is positive by the quadratic height theorem and Northcott finiteness [38, Ch. VIII]. For s>0 take

$$
P_i=[n_i]P_0,\qquad n_i=\text{a nearest integer to }\sqrt{sH_i/a}.
$$

Then h(x(P_{i}))=2sH_{i}+o(H_{i}) since the abscissa has polar divisor 2[0_{E}]. The ordinate also has height O(H_{i}) by the equation. Thus P∈E(K) is generic over k by relative algebraic closure, and the pullback of 𝒪_{E}([0_{E}]) has degree s. Take duals for negative degrees. Proposition 2.2 identifies every diagram line of that degree with this presentation.

The simultaneous point of C(L) in Proposition 9.1 pulls the tautological connection with coefficients −β_{i} back over both rings. This proves existence by transport, using the trivial connection in degree zero. The connection lives on the pullback. Existence on the original projective curve is unnecessary. The curvature comes from a surface, so its square is zero already as a field form. Applying this to a representative of the sum of two degrees and polarizing in characteristic zero gives the product assertion, also after scalar extension.

## 10.3 Spreading a relation and detecting degrees

We record explicitly how the two integral conditions enter. Finitely many forms in G have ordinary presentations on both sides. Take a finitely generated field F/k inside K containing all their coefficients and arguments and any specified finite extra data. Resolve the projective graph of these functions as maps to P^{1} to obtain a smooth projective integral model X of F [16]. It is geometrically integral by regularity over k. Equalities descend to F by separability. Its generic K-point extends over both rings by Proposition 2.2. For each side

<!-- Source PDF page 37 -->

take the open where every function in that presentation is finite. It contains the image of that spectrum by uniqueness of the maps to P^{1}. The forms agree on overlaps and are regular on the union U. Further proper modifications preserve the morphisms from both rings, by the same projective argument and separatedness. If a global one-form is df in the field, include f in F . A pole of f along a prime divisor of U gives a pole of df by its leading normal term. Hence f is regular on U by normality, giving f∈A∩O=k. This proves the assertion in degree one.

Suppose ∑a_{j}c(L_{j}) =0 with a_{j}∈k. Unless all vanish, adjust one connection by a global one-form divided by its nonzero coefficient so that the weighted sum of curvature forms is zero. Use the preceding construction with the two presentations of their coefficients and include all transitions t_{j} in F . On the overlap dlogt_{j} is regular. Its residue at a divisor is the corresponding order of t_{j}. All such orders are zero, so normality gives invertibility on the overlap. These transitions glue algebraic lines with regular connections over U. Extend each as a line M_{j} to X by closing a rational divisor, possible by smoothness. The pulled-back pair is still precisely L_{j}.

Descend the finite data to a finitely generated subfield k_{0}⊂k and embed that field into C. We can preserve smoothness, geometric integrality, the opens and the identities, by finite presentation and faithfully flat field extension. The weighted sum of the first Chern classes vanishes on U(C). Indeed one may take local logarithms of transition functions on contractible sets. Their differentials are differences of connection forms and their triple sums divided by 2πi give the integral Chern cocycle. The de Rham comparison thus identifies the curvature class up to the same nonzero normalization for every line [9].

The kernel of restriction in rational singular cohomology H^{2}(X(C))→H^{2}(U(C)) is spanned by classes of boundary divisors. To verify this, remove the singular loci and pairwise intersections of the divisorial components and all remaining boundary strata of complex codimension at least two. This removal preserves H^{2} by the sequence with supports and the Thom isomorphism on successive smooth strata of real codimension at least four. For the remaining disjoint smooth divisors the same sequence in degree two gives exactly the span of their fundamental classes [9].

Consequently (a_{j}) belongs to the complex span of rational rows (q_{j}) for which ∑q_{j}c_{1}(M_{j}) is a rational combination of boundary classes. These are linear equations over Q, so row reduction gives the span assertion over k_{0} and hence over k. For each such row we claim

```text
∑q_{j}degL_{j}=0. (10.3)
```

Clear denominators and subtract the indicated boundary divisor. The corrected line has zero rational Chern class, hence degree zero on each complex curve. In particular tensoring any fixed ample line by any integral power of it preserves ampleness by numerical invariance [17, Ch. 1]. The geometric boundary components are defined over a finite normal extension of k_{0}. Ampleness is invariant under field extension and descends, so the same ample twists hold for every conjugate. Sum the conjugate corrections to obtain a positive multiple of the row with a boundary correction defined over k_{0}. After base change to k its corrected line N still has this property, with a fixed ample line H (or a fixed positive power of it). An ample line has nonnegative diagram degree since a positive power is globally generated and some section is generically nonzero. Thus degH+mdegN≥0 for all integers m, giving degN=0. The boundary correction has degree zero since its canonical rational section generates on both spectra. This proves (10.3). It follows that ∑(degL_{j}) ⊗a_{j}=0 in R ⊗_{Q}k. This proves injectivity, including the assertion for linear combinations over the small field. Flatness now implies degree zero and the trivial line proves the converse.

## 10.4 Constant extensions of diagram lines

The kernel argument will produce polar divisors with algebraic residues. The following descent avoids making any assumption about regulators in families of number fields.

Lemma 10.2. For l/k finite put R_{l}=R⊗_{k}l for R=A,K,O. Every diagram line over the extended rings, allowing invertible endpoint modules, is isomorphic to a base change of a diagram line over the original rings.

Proof. K_{l} is a field by regularity. Restrict scalars to obtain projective endpoint lattices of rankn=[l : k], free by the Bézout property. Twist by the pullback of an original line of degree minus 1/n times their determinant degree. Thus the change of basis T from the A-basis into the O-coordinates has λ(detT ) =0. Minkowski’s convex body theorem applied to T_{i}Z^{n} gives 0≠v_{i}∈ Z^{n} with ‖T_{i}v_{i}‖_{∞}≪_{n}|detT_{i}|^{1/n}. The inverse matrix has size exp(O(H_{i})) by cofactors, so these vectors define a common nonzero element. Its multiples by a k-basis of l

<!-- Source PDF page 38 -->

are K-independent because the generic line is one-dimensional over K_{l}. Their determinant in the A-basis is in A\0, of log norm at most zero by the O-basis and the determinant of T . It is therefore a unit in both basis tests. The common element generates over both extended rings. Untwist to conclude.

## 10.5 Removing poles of a field primitive

Suppose ω∈G^{2} and ω=dη over K. Use a model as above with η rational and resolve its poles to a strict normal crossings divisor, pulling back U. Split its components geometrically over a finite l/k. On Zariski opens of U_{l} with étale coordinates, using a single rational function field for the f_{i}, we claim

```text
η=df_{i}+∑r_{Y}dlogt_{Y,i}+θ_{i}, r_{Y} ∈l, θ_{i}regular, (10.4)
Y
```

where t_{Y,i} cuts out the polar divisor component Y locally and is a unit on charts missing it.

Indeed, in étale coordinates treat one crossing parameter t at a time, inverting the other untreated parameters. In the coefficient of dt remove a term a/t^{m}, m≥2, by subtracting d(at^{1−m}/(1−m)). Its remaining normal order improves. With at most a simple normal pole, a tangential coefficient cannot have a pole, since its normal derivative would have order at most −2 and no tangential differentiation of the normal coefficient could cancel that in dη. Regularity of dη now forces the tangential derivatives of the remaining residue to vanish on the component. Geometric integrality and characteristic zero put it in l. Subtract its logarithmic term. Treat the next parameter without inverting any previously treated one. Coordinate derivations preserve the localized rings, so earlier poles stay absent. Exact differentials have zero residue in the normal coefficient by Laurent expansion at the generic point. This also gives compatibility of the constants in (10.4) under coordinate changes, since two local equations differ by a unit.

On overlaps d(f_{i}−f_{j}) is regular and hence so is f_{i}−f_{j}. Over each affine SpecR, R=A_{l},O_{l}, the pulled-back additive cocycle splits by vanishing of H^{1} of the structure sheaf. There is therefore f_{R}∈K_{l} differing from the local f_{i} by regular functions. By Lemma 10.2 the ideal of each pulled-back Y has a generator T_{Y,R} on the whole side R. Its ratio to the local equation is a unit there. Hence

```text
η_{R}=η−df_{R}−∑r_{Y}dlogT_{Y,R}
Y
```

is ordinary over R and dη_{R}=ω. Membership can be tested locally in the image module inside field forms. The difference in the order A_{l} minus O_{l} is

```text
d(f_{Ol}−f_{Al})+∑r_{Y}dlog(T_{Y,Ol}/T_{Y,Al}).
Y
```

Write the first argument as g_{A}−g_{O} using A_{l}+O_{l}=K_{l} and subtract the corresponding exact forms. The ratios in the sum are the transitions for 𝒪(Y ), since its generators are inverses of the ideal generators. Subtract the corresponding weighted connection coefficients on the two sides using Lemma 10.2 and the existence proof. The resulting primitives agree. Thus the extended class is ∑_{Y}−r_{Y}c(𝒪(Y)) in our sign convention. All these diagram lines descend. The differential complexes over l and their intersections are obtained by tensoring with l by flatness and base change. Apply a k-linear retraction l→k taking one to one to descend the span. Conversely every curvature is field exact. This finishes the proof of Theorem 10.1.

Corollary 10.3. On the elliptic presentation of any nonzero degree the additive coordinate of the simultaneous point of C(L) is transcendental over k(P ). No arithmetic rank assumption is needed.

Proof. Otherwise the curvature factors through differentials of a field of transcendence degree one over k, so its two-form vanishes, contrary to injectivity.

## 10.6 A class with nonzero field image

Keep E,P_{0} above and take a growing P of positive origin degree. For L=𝒪_{E}([P_{0}]−[0_{E}]), numerical triviality gives diagram degree zero by the ample twist argument. A common generator gives a point of L^{×}, viewed as the commutative multiplicative extension associated to a rigidification of L∈ Pic^{0}(E) [37]. Its coordinate z in a rational frame is transcendental over k(P ). Indeed otherwise take the smooth projective curve with field k(P,z) finite over E. Every closed point on it meets the image of at least one spectrum. Its divisor is ample, hence has strictly positive diagram degree by taking a very ample power and using genericity and

<!-- Source PDF page 39 -->

Proposition 2.2. A missed divisor would have a common generator. A zero or pole of the rational section would therefore be met at some centre, contradicting generation there (or generation by the dual). The resulting everywhere trivial pullback forces L to be torsion by the finite norm, contradicting the order of P_{0}.

An invariant one-form θ restricting to dlogz on the torus exists by duality of Lie spaces. Take a nonzero invariant one-form ν on E. Both pull back to closed global forms by commutativity. In the rational frame θ−dlogz comes from the base by torus invariance. The residue of θ∧ν at z=0 is ν up to sign. A rational primitive of ν on a projective curve would have no poles, hence would be constant. Exact two-forms have exact residue by Laurent expansion, proving nonexactness over k(P,z). A field primitive in K would use only a finitely generated extension. Apply normalized trace down its finite separable part, which commutes with d by summing conjugates, then specialize the remaining independent variables to constants avoiding the finitely many denominators. This would give a primitive in k(P,z). Thus the final map of (10.2) need not be zero.
