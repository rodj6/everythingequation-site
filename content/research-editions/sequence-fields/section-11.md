<!-- Source PDF page 39 -->

## 11 Logarithmic forms and the central trace

Replace the ordinary condition at the norm valuation by a logarithmic one. Put 𝔪={x : λ(x) <0}, κ=O/𝔪, and write k^{′} for the relative algebraic closure of k in κ. Let tr : k^{′}→k be the normalized field trace from any finite subextension containing the input. Transitivity of trace makes this well defined. Set

```text
∑_{∧}j
M= Odlogx, L^{j}=Ω^{j}_{A/k}∩ M, C={α∈L^{1}:dα∈G^{2}}.
x≠0 O
```

Here x runs over K^{×}. The wedges embed in field forms by passage through finite free submodules. The logarithmic complex is closed under d. The letter L in L^{j} denotes this complex.

For logarithmic differential modules over valuation rings see [15, Prop. 4.1]. For a line on a compact Riemann surface the existence of a logarithmic connection with prescribed residues is governed by a scalar sum [5, Lemma 2.3]. Here both endpoint conditions enter the realization of residues, and the map to ordinary curvature uses normalized field trace.

Theorem 11.1. Without (R), residue induces the following isomorphism and transgression formula, with the value group in the second position on the left.

$$
C/G^1\xrightarrow[\mathrm{res}]{\sim}k^\prime\otimes_{\mathbb Q}\mathbb R,\qquad [d\alpha]=c\left(\sum_j s_j\otimes\mathrm{tr}(a_j)\right)\quad\text{if}\quad\mathrm{res}(\alpha)=\sum_j a_j\otimes s_j.
$$

The kernel of the normalized trace on residues consists precisely of classes having closed representatives.

Proof. First there is a local exact sequence

```text
0→Ω^{1}_{κ/k}→M/𝔪M−−→^{res} κ⊗_{Q}R→0, adlogx↦−→a¯⊗λ(x). (11.1)
```

The valuation identity in the proof of Lemma 6.3, applied to −λ and arbitrary rational linear functionals on the value group, shows that the last map respects all relations. In particular one may test by coordinate functionals on a rational basis of R. Lift such a basis to K^{×}. Modulo ordinary forms their logarithmic differentials generate M over O by clearing rational denominators and taking products, since valuation zero gives a unit. Surjectivity follows from the chosen lifts. The image of ordinary differentials factors through Ω^{1}_{κ/k} by da=adloga for a∈𝔪\{0}. To prove faithfulness suppose ∑a_{i}du_{i}∈𝔪M with a_{i},u_{i}∈O. Resolve the finite data on a smooth model as for Theorem 10.1, keeping these functions and the coefficients on the right regular at the centre and the log arguments monomial times units in a strict normal crossings boundary. More explicitly, take a finitely generated subfield F/k containing the data in the equality, including one finite presentation of the right side as ∑b_{j}dlogx_{j} with b_{j}∈𝔪. The equality already holds in Ω^{1}_{F/k} by separability. Take the graph of these functions on a proper model, resolve the boundary and centre O∩F there. The functions a_{i},u_{i},b_{j} are regular at the centre by the graph construction, and the b_{j} reduce to zero. The logarithmic coframe at the centre is free, with basis dlogt_{ν} for boundary coordinates and dz_{µ} for the other étale coordinates. It embeds in field forms, so the identity holds in this coframe. Reduce coefficients into κ, send dlogt_{ν} to zero and dz_{µ} to dz¯_{µ}. On ordinary forms this is precisely the map induced by reduction, as dt_{ν}=t_{ν}dlogt_{ν} and the ordinary coordinate differentials are a basis. The right side vanishes. Thus ∑a¯_{i}du¯_{i}=0 in Ω^{1}_{κ/k}, which proves injectivity and completes (11.1).

<!-- Source PDF page 40 -->

We also need 𝔪^{∧j}M⊂Ω^{j}_{O/k} for j>0. For j=1 take 0≠b∈𝔪 and a log argument x. For a unit the assertion is immediate. Otherwise invert x if necessary so λ(x) <0. Choose q with 0<δ=λ(q) <−λ(b)/2 and an integer n such that y=xq^{n} has −δ<λ(y) ≤0. Then

```text
dlogx=(1−n)dlogy+ndlog(y/q).
```

Both arguments belong to O and have log norm greater than −2δ. Thus b/y,b/(y/q) ∈O and the product with b is ordinary. For larger j, take j−1 elements of log norm λ(b)/j and complete their product to b with the quotient. All j factors lie in 𝔪, one for each log differential.

Exterior powers commute with reduction. The kernel of reduction is therefore ordinary by the preceding inclusion. Conversely the reduction of ordinary forms is the exterior algebra of Ω^{1}_{κ/k} by (11.1), since wedges of ordinary lifts realize its generators. Hence the inverse image of this exterior algebra consists exactly of ordinary forms. Differentiation preserves the ideal with coefficients in 𝔪 and the chosen log lifts are closed. In the reduced exterior algebra d differentiates the residue-field coefficients and acts as zero on the extra basis. Consequently dα is ordinary exactly when the coefficients of res(α) in the chosen rational basis of the value group have zero differential, i.e. belong to k^{′} by characteristic zero. This proves the asserted injection for C/G^{1}.

For s∈ R choose a line m=te with λ(t) =s. Its degree is −s. The coefficient α_{A} of an ordinary connection has logarithmic residue 1⊗s, and [dα_{A}]=−c(−s) =c(s), writing c(s) =c(s⊗1). This realizes the constant part with the stated sign.

To realize the remaining residues let a∈k^{′} and choose a finite Galois extension l/k containing a lift b of a. In K_{l} choose a prolongation w of the log norm at which b reduces to a, using a factor of κ⊗_{k}l. The integral closure here is O_{l}. Indeed it is integral over O, and expansion in a constant trace-dual basis puts the coefficients of every integral element in O by integral closedness. Its localizations at maximal ideals are the prolongation valuation rings, by the extension theorem for valuation rings [10, Ch. VI]. Write W for their finite transitive set, D for the stabilizer of w. An element of D fixes b, since it fixes the chosen residue a∈κ and reduction is injective on constants.

For any s there exists u∈A^{×}_{l} with

```text
λ_{w}′(u)=s(1_{w}′_{=w}−1/|W|), w^{′}∈W. (11.2)
```

First realize the values by v∈K_{l}^{×}. To obtain one negative value and zero elsewhere, lift a residue idempotent zero at w and one elsewhere by the Chinese remainder theorem, raise it to a high power and add a K-element of the desired negative log norm. Products, inversion and common scalings suffice. The field norm of v has log norm zero by summing over conjugates. The restriction of scalars of (A_{l},vO_{l}) therefore has determinant degree zero. The common generator argument in Lemma 10.2 gives a generator u over both sides, proving (11.2).

The form |D|^{−1} Tr_{Kl/K}(bdlogu) is closed and ordinary over A by finite étale constant extension. It is logarithmic at O. Indeed at any prolongation each log value is realized in K since the value group is divisible and the extension finite. A log differential upstairs thus equals a base log differential plus the log differential of a local unit. Ordinary differential modules commute with this étale localization and membership descends by faithful flatness. Reducing the sum of conjugates at w gives a⊗s−tr(a) ⊗s by (11.2), since the |D| stabilizing terms contribute the first term. For the second, the average before reduction is

```text
(1)/(|D||W|) ∑ σb=(Tr_{l/k}b)/([l:k])=tr(a),
σ∈Gal(l/k)
```

using the embedding of k(a) given by the lift. Extension of residue scalars is injective. This supplies all traceless parts by closed representatives. Combining the two constructions proves the formula, and injectivity in Theorem 10.1 proves the kernel assertion.

Example 11.2. For s>0 let P_{i}+√2Q_{i} =(3+2√2)^{ni} with n_{i} =⌊sH_{i}/log(3+2√2)⌋. Differentiating P^{2}−2Q^{2}=1 gives

```text
PdQ−QdP=(Q/P)dlogQ.
```

This closed form is integral on A. The residue of Q/P is a root of 2X^{2}−1 since 1/P has negative log norm. It has degree two over k by the rational root test on representatives. The form therefore has nonzero residue of trace zero. Retaining the entire residue would give a larger invariant than degree.

<!-- Source PDF page 41 -->

## 11.1 Which Lie cochains measure degree?

Proposition 11.3. Assume (R). Exterior multiplication identifies ^{∧j}_{k}G^{1} with G^{j} and ^{∧j}_{k}L^{1} with L^{j}. For E=G^{1},L^{1} the algebraic dual E^{∗} with pointwise topology over discrete k is a Lie quotient of 𝔤, with bracket

[X,Y](α) =−dα(X,Y ). For 𝔩= (L^{1})^{∗} and I=ker(𝔩→ (G^{1})^{∗}),

```text
(I/[𝔩,I])^{∗}_{cont}=C/G^{1}.
```

Thus the central quotient of the boundary has dual given by the residues of Theorem 11.1, and the bracket uses the negative of its displayed transgression.

Proof. Each one-form in either space evaluates in A∩O =k. By (R) any k-independent finite list gives independent k-valued functionals, so an invertible evaluation matrix over k proves K-independence. For a global wedge include the factors in both finite presentations in a common finite K-space. On each side choose a finite lattice containing its factors, adding scaled basis elements to reach full rank within the respective modules. Split the pair by Lemma 2.3. Every cap is nonpositive, since a positive cap would give a nonzero integral basis form in 𝔪M, contradicting Theorem 3.4. Each nonzero wedge coefficient lies in A and has log norm bounded by the sum of its caps. It lies in k and all its caps vanish. This proves exteriority. The differential now dualizes to the stated bracket, with Jacobi by d^{2}=0 and continuity by finite support. Evaluation is a homomorphism by the formula for d on derivations. Any finite prescription on independent forms is attained by the invertible matrices, and Theorem 3.1 realizes all prescribed linear values by using fractions as in the proof of separation. The continuous dual of I is L^{1}/G^{1}, since continuous linear functionals use finitely many coordinates. A form annihilates brackets with I exactly when its differential lies in ^{∧2}_{k}G^{1}=G^{2}, by extending a basis of G^{1}. This proves the last identity.

In unrestricted Lie algebra cohomology the curvature class vanishes. Indeed h(D) =α_{A}(D) belongs to k by integrality and the expression α_{O}(D) +Dt/t. Thus −dα_{A}(D,E) =h([D,E]), the negative of the Lie coboundary of h for trivial coefficients. When the degree is nonzero, Theorem 10.1 excludes a primitive represented by a global ordinary one-form. The two complexes are essential to this distinction.
