<!-- Source PDF page 21 -->

## 4 Noncommuting Leakage Bounds, Degenerate Spectra, and Non-Normal Carriers

We now turn to Silo 2: two-face dissipative–coherent spectral carriers [61, 67, 60]. Let J: ℂ^{k}→ ℋ be an isometry (J^{∗}J =I_{k}), P =JJ^{∗} the rank-k orthogonal projection onto ℋ_{P} =Ran(J), and Q = I−P. Given a dissipative Hermitian carrier K = K^{∗} and a coherent Hermitian generator C= C^{∗}, set

```text
A(t) := J^{∗}e^{−tK}J, B(t) := Qe^{−tK}J, M(t) := A(2t) −A(t)^{2}.
```

When K is self-adjoint, inserting I= P +Q gives the exact Gram identity M(τ) = B(τ)^{∗}B(τ) ≥ 0 [61, Theorem 11.1], so Tr M(τ) = ‖Qe^{−τK}J‖^{2}_{F} and M(τ) = 0 ⇐⇒ [P, K] = 0.

## 4.1 Forensic Scope Diagnosis and Three Sharp Breakdowns

Theorem 11.2 of [61] assumes 0≤K ≤ΛI in finite dimension and C =h(K) with h real and L_{h}-Lipschitz on σ(K), concluding

```text
‖‖Qe^{−ith(K)}J‖‖_{F} ≤min{√k, (|t| L_{h} e^{Λτ})/(τ)√Tr M(τ)}. (4.1)
```

Inspecting lines 1597–1639 of [61] confirms that the proof of (4.1) is mathematically valid under its explicit hypotheses K = K^{∗} ∈ [0, ΛI] and C = h(K) ∈ W^{∗}(K): for any normal F with finite-rank P, ‖[P, F]‖^{2}_{F} = 2‖QFJ‖_{F}^{2}, and in an eigenbasis of K the scalar estimates |e^{−ith(λ)} − e^{−ith(µ)}| ≤|t|L_{h}|λ −µ| and τe^{−Λτ}|λ −µ| ≤|e^{−τλ}−e^{−τµ}| hold pointwise.

The failure of (4.1) is therefore not an internal proof error under C =h(K), but a sharp scope obstruction (Category B) whenever the framework is applied outside W^{∗}(K) or to non-self-adjoint carriers such as black-hole quasinormal mode (QNM) operators [67, 40]. Specifically, three distinct breakdowns occur:

Proposition 4.1 (Three Breakdowns Beyond C∈W^{∗}(K) and Self-Adjointness). Let ℋ = ℂ^{2}, J= (1, 0)^{⊤} (k= 1), P = diag(1, 0), Q = diag(0, 1), and σ_{x}=(^{ 0}_{1}^{1}_{0}).

(a) Noncommuting breakdown ([K, C] ≠ 0): For K = diag(1, 2) and C = σ_{x}, [P, K] = 0

implies Tr M(τ) = 0 for all τ > 0, yet at t = π/2, ‖Qe^{−i(π/2)C}J‖_{F} = 1 = √k (the algebraic maximum).

<!-- Source PDF page 22 -->

(b) Intra-eigenspace degeneracy breakdown ([K, C] = 0 with C∈{K}^{′}\ W^{∗}(K)): For K= I_{2}

and C= σ_{x}, both Tr M(τ) = 0 (for all τ > 0) and [K, C] = 0, yet ‖Qe^{−i(π/2)C}J‖_{F} = 1 = √k. Thus mere commutativity [K, C] = 0 does not rescue closure-to-coherence transfer when K has degenerate eigenvalues.

(c) One-sided non-normal closure vs. two-sided decoupling: For the non-normal generator

L =(^{ −}_{10}^{1}_{−}^{0}_{2}), PLQ = 0 and the compressed semigroup defect vanishes identically (A(2) − A(1)^{2}= 0, zero backward leakage J^{∗}e^{L}Q = 0), yet forward-into-hidden leakage is ‖Qe^{L}J‖_{F} = 10(e^{−1}−e^{−2}) ≈2.325442 ≠ 0, violating M(τ) = B(τ)^{∗}B(τ).

Proof. Direct evaluation: in (a) and (b), e^{−i(π/2)σx}= −iσ_{x} maps e_{1} to −ie_{2}, giving ‖Q(−iσ_{x})J‖_{F} =

1, while K commutes with P. In (c), $e^{tL}=\begin{pmatrix}e^{-t}&0\\10(e^{-t}-e^{-2t})&e^{-2t}\end{pmatrix}$, so J^{∗}e^{tL}J = e^{−t} obeys

A(2) = A(1)^{2} while Qe^{tL}J= 10(e^{−t}−e^{−2t})e_{2}.

## 4.2 Degenerate-Spectrum Three-Term Bound and Pythagorean Refinement

Proposition 4.1(b) shows that any commutator repair dividing by the simple-spectrum gap g_{min}= min_{i≠j} |λ_{i} −λ_{j}| blows up whenever K has repeated eigenvalues (as occurs in hydrogen-shell and zero-spin Kerr carriers [61]). To handle arbitrary spectra cleanly, let K=K^{∗} on ℂ^{d} have upper bound K ≤ ΛI (note: K need not even be positive semidefinite!), with distinct eigenvalues µ_{1} <· · ·<µ_{m} (1≤m≤d), spectral projections E_{1}, . . . , E_{m} (K =∑^{m}_{α=1}µ_{α}E_{α}), and distinct-eigenvalue cluster gap

$$
g_{\mathrm{cl}}:=\begin{cases}\min_{\alpha\ne\beta}|\mu_\alpha-\mu_\beta|>0&(m\ge2),\\+\infty&(m=1).\end{cases}
$$

For any Hermitian C and any real function h : σ(K) → ℝ with Lipschitz constant L_{h} := max_{α≠β} |h(µ_{α})−h(µ_{β})|/|µ_{α}−µ_{β}| (L_{h} := 0 if m = 1), decompose C into three mutually Hilbert–Schmidt orthogonal Hermitian components:

```text
∑m
C= h(K) + C_{deg} + C_{⊥}, C_{comm}:= E_{α}CE_{α}∈{K}^{′},
α=1^{(4.2)}
C_{deg}:= C_{comm} −h(K), C_{⊥}:= C −C_{comm}.
```

The canonical HS-optimal choice is h_{∗}(µ_{α}) := Tr(E_{α}C)/ Tr(E_{α}), which makes h_{∗}(K), C_{deg}, and C_{⊥} pairwise orthogonal in 𝒮_{2}(ℂ^{d}) and makes C_{deg} ≡0 whenever K has simple spectrum

$$
(m=d).
$$

Theorem 4.2 (Degenerate-Spectrum Three-Term and Pythagorean Transfer Bounds). Let K= K^{∗} ≤ ΛI and C = C^{∗} on ℂ^{d}, let J : ℂ^{k} → ℂ^{d} be an isometry (P = JJ^{∗}, Q = I−P), and decompose C= h(K) + C_{deg} + C_{⊥} as in (4.2). Then for all τ > 0 and t ∈ℝ:

$$
\begin{aligned}\|Qe^{-itC}J\|_F&\le\min\left\{\sqrt k,\ \frac{|t|\,L_h\,e^{\Lambda\tau}}{\tau}\sqrt{\operatorname{Tr} M(\tau)}+|t|\,\|QC_{\mathrm{deg}}J\|_F+\frac{|t|}{\sqrt2\,g_{\mathrm{cl}}}\|[K,C]\|_F\right\},&\quad(4.3)\\ \|Qe^{-itC}J\|_F&\le\min\left\{\sqrt k,\ \frac{|t|\,L_h\,e^{\Lambda\tau}}{\tau}\sqrt{\operatorname{Tr} M(\tau)}+\frac{|t|}{\sqrt2}\sqrt{\|C_{\mathrm{deg}}\|_F^2+\frac{\|[K,C]\|_F^2}{g_{\mathrm{cl}}^2}}\right\}.&\quad(4.4)\end{aligned}
$$

In particular, when K has simple spectrum (m=d, C_{deg} =0, g_{cl} =g_{min}), both reduce to the sharpened 1/√2 commutator bound with L_{diag}= max_{i≠j} |C_{ii} −C_{jj}|/|λ_{i} −λ_{j}|.

Proof. Since e^{−itC} is unitary, ‖Qe^{−itC}J‖_{F} ≤‖Q‖_{op}‖e^{−itC}‖_{op}‖J‖_{F} =√k. By Duhamel’s identity,

```text
∫ t
[P, e^{−itC}] = i_{0} e^{−i(t−s)C}[P, C] e^{−isC}ds.
```

<!-- Source PDF page 23 -->

Unitary invariance of the Frobenius norm yields ‖[P, e^{−itC}]‖_{F} ≤|t| ‖[P, C]‖_{F} . Because F = e^{−itC} is unitary (hence normal) and C, h(K), C_{deg}, C_{⊥} are Hermitian, each satisfies ‖[P, F]‖_{F} = √2 ‖QFJ‖_{F} , giving

```text
‖Qe^{−itC}J‖_{F} ≤|t| ‖QCJ‖_{F} ≤|t| ‖Qh(K)J‖_{F}+ |t| ‖Q(C_{deg} + C_{⊥})J‖_{F} .
```

For the first term, notice that for any µ_{α}, µ_{β} ≤ Λ (even if min σ(K) < 0), the Mean Value Theorem gives |e^{−τµα}−e^{−τµβ}| = τe^{−τξ}|µ_{α} −µ_{β}| ≥τe^{−Λτ}|µ_{α} −µ_{β}|. Summing over eigenblocks

gives ‖Qh(K)J‖_{F} ≤L_{h}‖QKJ‖_{F} ≤ (L_{h}e^{Λτ})/(τ)‖Qe^{−τK}J‖_{F} = (L_{h}e^{Λτ})/(τ)√Tr M(τ).

For C_{⊥}=∑_{α≠β}E_{α}CE_{β}, we have [K, C] = ∑_{α≠β}(µ_{α} −µ_{β})E_{α}CE_{β}, so orthogonality of the eigenspace blocks yields

```text
‖[K, C]‖^{2}_{F} =∑(µ_{α} −µ_{β})^{2}‖E_{α}CE_{β}‖^{2}_{F} ≥g_{cl}^{2} ∑‖E_{α}CE_{β}‖^{2}_{F} = g_{cl}^{2}‖C_{⊥}‖^{2}_{F},
α≠β α≠β
```

whence ‖C_{⊥}‖_{F} ≤‖[K, C]‖_{F} /g_{cl}. Since C_{⊥} is Hermitian, 2‖QC_{⊥}J‖^{2}_{F} = ‖QC_{⊥}P‖^{2}_{F}+‖PC_{⊥}Q‖^{2}_{F} = ‖C_{⊥}‖^{2}_{F} −‖PC_{⊥}P‖^{2}_{F} −‖QC_{⊥}Q‖^{2}_{F} ≤‖C_{⊥}‖_{F}^{2}, giving ‖QC_{⊥}J‖_{F} ≤ \frac{1}{\sqrt{2}}‖C_{⊥}‖_{F} ≤ (1)/(√2 g_{cl})‖[K, C]‖_{F} .

Applying the triangle inequality ‖Q(C_{deg} + C_{⊥})J‖_{F} ≤‖QC_{deg}J‖_{F}+ ‖QC_{⊥}J‖_{F} yields (4.3).

Finally, because ∆:= C_{deg} + C_{⊥} is Hermitian and C_{deg}⊥C_{⊥} in 𝒮_{2}(ℂ^{d}) (block-diagonal vs.

block-off-diagonal in K’s eigenspaces), we have ‖Q∆J‖_{F} ≤ \frac{1}{\sqrt{2}}‖∆‖_{F} = \frac{1}{\sqrt{2}}\sqrt{‖C_{deg}‖^{2}_{F}+ ‖C_{⊥}‖^{2}_{F}},

yielding (4.4).

## 4.3 Complete Classification of Asymptotic Extremizers

Write R(K, C, P, τ, h) := (L_{h}e^{Λτ})/(τ)√Tr M(τ) + ‖QC_{deg}J‖_{F}+(1)/(√2 g_{cl})‖[K, C]‖_{F} for the rate factor on

the right-hand side of (4.3).

Theorem 4.3 (Classification of All Asymptotic Extremizers of the 1/√2 Bound). Fix τ >0 and (K, C, P, h) as in Theorem 4.2 with QCJ≠ 0 and C_{⊥}≠ 0. Then asymptotic sharpness

$$
\lim_{t\to0}\frac{\lVert Qe^{-itC}J\rVert_F}{|t|\,R(K,C,P,\tau,h)}=1
$$

holds if and only if all four of the following conditions hold simultaneously:

(i) L_{h}√Tr M(τ) = 0 (i.e., either [P, K] = 0 or h is constant on σ(K));

(ii) PC_{⊥}P = 0 and QC_{⊥}Q = 0 (equivalently, C_{⊥} anticommutes with the reflection S_{P} :=

$$
2P-I);
$$

(iii) E_{α}CE_{β}= 0 for every pair (α, β) with |µ_{α}−µ_{β}| > g_{cl} (C_{⊥} is supported strictly on minimum-gap eigenspace pairs);

(iv) QC_{deg}J is a nonnegative real scalar multiple of QC_{⊥}J (which forces QC_{deg}J= 0 whenever

$$
[P,K]=0).
$$

Proof. Since Qe^{−itC}J = −it QCJ+ O(t^{2}) as t →0, the limit equals ‖QCJ‖_{F} /R, so sharpness holds iff every inequality in

```text
‖QCJ‖_{F} ≤‖Qh(K)J‖_{F}+ ‖QC_{deg}J‖_{F}+ ‖QC_{⊥}J‖_{F}
≤ (L_{h}e^{Λτ})/(τ)√Tr M(τ) + ‖QC_{deg}J‖_{F}+\frac{1}{\sqrt{2}}‖C_{⊥}‖_{F} ≤R
```

is an equality. For any fixed τ > 0 and distinct µ_{α} ≠ µ_{β} ≤ Λ, strict convexity of x →→ e^{−τx} implies |e^{−τµα} −e^{−τµβ}| = τe^{−τξ}|µ_{α}−µ_{β}| > τe^{−Λτ}|µ_{α}−µ_{β}| strictly (since ξ < Λ). Thus

<!-- Source PDF page 24 -->

‖Qh(K)J‖_{F} = (L_{h}e^{Λτ})/(τ)√Tr M(τ) holds at fixed τ >0 iff both sides vanish, giving (i). Equality in ‖QC_{⊥}J‖_{F} ≤ \frac{1}{\sqrt{2}}‖C_{⊥}‖_{F} is equivalent to ‖PC_{⊥}P‖^{2}_{F}+‖QC_{⊥}Q‖_{F}^{2} = 0, which is (ii). Equality in

g_{cl}‖C_{⊥}‖_{F} ≤‖[K, C]‖_{F} holds iff (µ_{α} −µ_{β})^{2}= g_{cl}^{2} on every nonzero block E_{α}CE_{β}, which is (iii). Finally, since Qh(K)J= 0 by (i) and the Frobenius norm is strictly convex, ‖Q(C_{deg}+C_{⊥})J‖_{F} = ‖QC_{deg}J‖_{F} + ‖QC_{⊥}J‖_{F} holds iff QC_{deg}J and QC_{⊥}J are nonnegatively collinear, giving (iv); when [P, K] = 0, P commutes with every E_{α}, so QC_{deg}J and QC_{⊥}J are Hilbert–Schmidt orthogonal, forcing QC_{deg}J= 0.

In verify_02, both the 2×2 witness (K= diag(1, 2), C= σ_{x}) and a 4×4, rank-2 degenerate extremizer (K =diag(1, 1, 2, 2), P =diag(1, 1, 0, 0), arbitrary block Pauli-X coupling) attain LHS/RHS = 0.9999999971 at t = 10^{−4}, while breaking condition (iii) (gap 3 vs. g_{cl}= 1) drops the limit to 1/3.

## 4.4 Joint Non-Normal Generator G = −K −iC and Splitting Defect

In realistic open and relativistic wave systems – notably black-hole quasinormal modes [67, 40] – the evolution is governed by a single non-normal generator G=−K−iC (with adjoint G^{∗}= −K+ iC), where the Hermitian components K =−(1)/(2)(G + G^{∗}) and C = (i)/(2)(G −G^{∗}) need not commute, and K need not even be positive semidefinite (indefinite K produces non-normal transient amplification ‖e^{tG}‖_{2}≫1 despite all eigenvalues of G having negative real part [72]).

Theorem 4.4 (Joint Non-Normal Leakage, Splitting Defect, and Non-Normal Gram Identity). Let G=−K−iC on ℂ^{d} with Hermitian K, C satisfying κ_{min}I ≤K ≤ΛI (so the numerical abscissa is ω(G) = −κ_{min}, with κ_{min} ∈ ℝ of arbitrary sign). Let C = h(K) + C_{deg}+ C_{⊥} as in (4.2). Then for all t ≥0 and τ > 0:

(a) Exact one-sided Duhamel and Gram identities:

$$
Qe^{tG}J=\int_0^t e^{(t-s)QGQ}(QGJ)(J^*e^{sG}J)\,ds,\qquad J^*e^{tG}Q=\int_0^t(J^*e^{(t-s)G}J)(J^*GQ)e^{sQGQ}\,ds,\tag{4.5}
$$

and the compressed semigroup defect M_{G}(t) := J^{∗}e^{2tG}J−(J^{∗}e^{tG}J)^{2} obeys

$$
M_G(t)=(Qe^{tG^*}J)^*(Qe^{tG}J),
$$

which vanishes identically whenever PGQ = 0 regardless of how large Qe^{tG}J is.

(b) Pythagorean joint leakage bound (PSD and indefinite K): Both forward leakage ‖Qe^{tG}J‖_{F}

and backward leakage ‖J^{∗}e^{tG}Q‖_{F} satisfy

$$
\|Qe^{tG}J\|_F\le\min\left\{\sqrt k\,e^{-\kappa_{\min}t},\ t\,e^{-\kappa_{\min}t}\left[\frac{\sqrt{1+L_h^2}\,e^{\Lambda\tau}}{\tau}\sqrt{\operatorname{Tr}M(\tau)}+\|QC_{\mathrm{deg}}J\|_F+\frac1{\sqrt2\,g_{\mathrm{cl}}}\|[K,C]\|_F\right]\right\},\tag{4.6}
$$

where M(τ) = J^{∗}e^{−2τK}J−(J^{∗}e^{−τK}J)^{2} is the Hermitian-part Gram defect.

(c) Commutator splitting bound: Comparing e^{tG} with the decoupled two-face product e^{−tK}e^{−itC},

```text
‖‖e^{t(−K−iC)} −e^{−tK}e^{−itC}‖‖_{F} ≤ (t^{2})/(2)e^{−κmint} ‖[K, C]‖_{F} . (4.7)
```

Proof. (a) Differentiating s →→e^{(t−s)QGQ}Qe^{sG}J yields

```text
(d)/(ds)(e^{(t−s)QGQ}Qe^{sG}J)= e^{(t−s)QGQ}(−QGQ Q + QG)e^{sG}J= e^{(t−s)QGQ}(QGJ)(J^{∗}e^{sG}J).
```

<!-- Source PDF page 25 -->

Integrating from 0 to t with QJ = 0 gives the first identity in (4.5), and taking adjoints with G^{∗} in place of G gives the second. Inserting I = P + Q in J^{∗}e^{tG}e^{tG}J gives M_{G}(t) =

$$
(J^*e^{tG}Q)(Qe^{tG}J)=(Qe^{tG^*}J)^*(Qe^{tG}J).
$$

(b) Since K≥κ_{min}I, both G on ℂ^{d} and QGQ on ℋ_{Q} have numerical abscissa at most −κ_{min}, so ‖e^{sG}‖_{op}≤e^{−κmins} and ‖e^{(t−s)QGQ}‖_{op}≤e^{−κmin(t−s)}. Taking Frobenius norms in (4.5) yields

```text
∫ t
‖Qe^{tG}J‖_{F} ≤_{0} e^{−κmin(t−s)}‖QGJ‖_{F}e^{−κmins}ds = t e^{−κmint}‖QGJ‖_{F} .
```

Now write G = (−K−ih(K))−iC_{deg}−iC_{⊥}. Because F := −K−ih(K) is normal and diagonal in K’s eigenbasis, ‖[P, F]‖^{2}_{F} = 2‖QFJ‖_{F}^{2} and entrywise |[P, F]_{ij}|^{2}= |P_{ij}|^{2}((λ_{j} −λ_{i})^{2}+

(h(λ_{j}) −h(λ_{i}))^{2}) ≤ (1 + L_{h}^{2})|[P, K]_{ij}|^{2}. Thus ‖Q(−K−ih(K))J‖_{F} ≤ √1 + L^{2}_{h}‖QKJ‖_{F} ≤

$$
\frac{\sqrt{1+L_h^2}e^{\Lambda\tau}}{\tau}
$$

√Tr M(τ) (valid for arbitrary sign of κ_{min} by the Mean Value Theorem proof in

Theorem 4.2). Combining with ‖QC_{⊥}J‖_{F} ≤ (1)/(√2 g_{cl})‖[K, C]‖_{F} gives (4.6). Backward leakage

follows identically since ‖J^{∗}GQ‖_{F} = ‖QG^{∗}J‖_{F} = ‖Q(−K + iC)J‖_{F} .

(c) Let D(t) := e^{tG}−e^{−tK}e^{−itC}. Then D^{˙} = GD+i[e^{−tK}, C]e^{−itC} with D(0) = 0, so D(t) = i∫^{ t}_{0}e^{(t−s)G}[e^{−sK}, C]e^{−isC} ds. Meanwhile, [e^{−sK}, C] = −∫^{ s}_{0}e^{−(s−u)K}[K, C]e^{−uK} du, so ‖[e^{−sK}, C]‖_{F} ≤se^{−κmins}‖[K, C]‖_{F} . Integrating over s ∈[0, t] yields (4.7).

On the near-degenerate Kerr-like non-normal carrier $G=\begin{pmatrix}-0.5-i&5\\0&-0.51-i\end{pmatrix}$ (verify_02), the diagonal rate summary of [61, §10.1] predicts monotone contraction ‖e^{tGdiag}‖_{2} ≤ 1, missing a 3.6793× transient peak at t = 1.90 caused by the indefinite Hermitian part (λ_{min}(K_{H}) = −1.995<0) and large noncommutativity (‖[K_{H}, C_{H}]‖_{F} =17.6777). Across 500 random trials (250 PSD and 250 indefinite K) in verify_02, bounds (4.6) and (4.7) hold with zero violations.

## 4.5 Infinite-Dimensional Hilbert–Schmidt Extension and Fredholm Index

We finally lift Theorem 4.2 to infinite-dimensional separable Hilbert spaces ℋ, handling arbitrary (including continuous) spectra of K, infinite-rank projections P, and bounded noncommuting operators C∈𝒮/_{2}(ℋ) while clarifying the role of the Fredholm index.

Theorem 4.5 (Infinite-Dimensional Hilbert–Schmidt Leakage Bounds). Let ℋ be a separable complex Hilbert space, K, C ∈ℬ(ℋ) bounded self-adjoint operators with K ≤ ΛI, and P an orthogonal projection (Q = I −P) satisfying [K, P] ∈𝒮_{2}(ℋ) and [C, P] ∈𝒮_{2}(ℋ) (automatically satisfied whenever rank P =k<∞). Let E(·) be the projection-valued spectral measure of K, and on 𝒮_{2}(ℋ) let L_{K}(X) = KX, R_{K}(X) = XK, and ad_{K} := L_{K}−R_{K}, with joint spectral measure ℰ(A × B)(X) = E(A)XE(B) on σ(K) × σ(K).

(a) Finite joint spectral measure and divided-difference multiplier identity:

(i) If rank P = k < ∞ (P = JJ^{∗}), then σ_{P} (A×B) := ‖E(B)PE(A)‖^{2}_{HS} is a finite positive Borel measure on σ(K)×σ(K) of total mass k, and every bounded Borel function f : σ(K) →ℂ satisfies

```text
‖[P, f(K)]‖^{2}_{HS}=∫∫_{σ(K)×σ(K)}|f(µ) −f(λ)|^{2}dσ_{P} (λ, µ). (4.8)
```

(ii) For arbitrary rank rank P ≤∞ with [K, P] ∈𝒮_{2}(ℋ), the positive Borel measure

```text
ν_{[K,P]}(A × B) := ‖E(A)[K, P]E(B)‖^{2}_{HS}= ⟨[K, P],ℰ(A × B)[K, P]⟩_{HS}
```

is finite of total mass ‖[K, P]‖^{2}_{HS} < ∞ and assigns zero mass to the diagonal ∆:= {(λ, λ) : λ ∈σ(K)}. For every Lipschitz function f : σ(K) →ℂ, defining the bounded

<!-- Source PDF page 26 -->

Borel divided-difference kernel q_{f}(λ, µ):= (f(λ)−f(µ))/(λ−µ) for λ≠µ and q_{f}(λ, λ):=0, one has [f(K), P] ∈𝒮_{2}(ℋ) with the exact operator and Hilbert–Schmidt norm identities

```text
[f(K), P] = q_{f}(L_{K}, R_{K})([K, P]),
∫∫ |||| ||||2_{(4.9)}
‖[f(K), P]‖^{2}_{HS}=_{(σ(K)×σ(K))\∆} (f(λ) −f(µ))/(λ −µ) dν_{[K,P]}(λ, µ).
```

In particular, for every τ > 0 and every real L_{h}-Lipschitz function h on σ(K), the defect M(τ) := Pe^{−2τK}P −(Pe^{−τK}P)^{2}= (Qe^{−τK}P)^{∗}(Qe^{−τK}P) is positive trace-class with Tr M(τ) = ‖Qe^{−τK}P‖^{2}_{HS}< ∞, and

```text
‖Qh(K)P‖_{HS}≤L_{h}‖QKP‖_{HS}≤ (L_{h}e^{Λτ})/(τ)√Tr M(τ). (4.10)
```

(b) Homotopy vanishing of the Fredholm index: For every t ∈ℝ, [P, e^{−itC}] ∈𝒮_{2}(ℋ), Pe^{−itC}P|_{ℋP}

is Fredholm of index 0, and consequently ‖Qe^{−itC}P‖_{HS}= ‖Pe^{−itC}Q‖_{HS}= \frac{1}{\sqrt{2}}‖[P, e^{−itC}]‖_{HS}.

(c) Far-off-diagonal δ-band operator and discrete-spectrum recovery: Assume in addition that

[K, C] ∈𝒮_{2}(ℋ). For any δ > 0, define the bounded odd Borel multiplier m_{δ}(x) := x^{−1}1_{{|x|>δ}} (m_{δ}(0) := 0) and set

```text
C_{>δ}:= m_{δ}(ad_{K})([K, C])∈𝒮_{2}(ℋ), C_{≤δ}:= C −C_{>δ}∈ℬ(ℋ). (4.11)
```

Then C_{>δ} and C_{≤δ} are self-adjoint, satisfy [K, C_{>δ}]=1_{{| adK |>δ}}([K, C]) and [K, C_{≤δ}]= 1_{{| adK |≤δ}}([K, C]), obey the spectral-block identities E(A)C_{>δ}E(B)=E(A)CE(B) whenever dist(A, B)>δ and E(A)C_{≤δ}E(B)=E(A)CE(B) whenever diam(A ∪B)≤δ, and satisfy ‖QC_{>δ}P‖_{HS}≤ \frac{1}{\sqrt{2}}‖C_{>δ}‖_{HS}≤ (1)/(√2 δ)‖[K, C]‖_{HS}. Writing ∆_{≤δ}:= C_{≤δ} −h(K) for any L_{h}-Lipschitz h, one has [P, ∆_{≤δ}] ∈𝒮_{2}(ℋ) and

```text
‖Qe^{−itC}P‖_{HS}≤ (|t| L_{h} e^{Λτ})/(τ)√Tr M(τ) + |t| ‖Q∆_{≤δ}P‖_{HS} +(|t|)/(√2 δ)‖[K, C]‖_{HS} (4.12)
```

(capped by √k when rank P =k<∞). Moreover, if K has discrete point spectrum with distinct eigenvalues {µ_{α}} and positive cluster gap g_{cl} := inf_{α≠β} |µ_{α}−µ_{β}| > 0, then for every δ ∈ (0, g_{cl}) the operator C_{>δ} =: C_{⊥} is independent of δ, C_{≤δ} = ∑_{α}E_{α}CE_{α} =: C_{comm} ∈{K}^{′} (strong sum), and sup_{x∈σ(adK)\{0}} |m_{δ}(x)| = 1/g_{cl}, recovering the sharp three-term bound (4.3) verbatim with ∆_{≤δ} = C_{deg} and factor 1/(√2 g_{cl}) (and recovering the Pythagorean bound (4.4) whenever additionally C_{deg}∈𝒮_{2}(ℋ)).

Proof. (a)(i) When rank P =k<∞, P ∈𝒮_{2}(ℋ) with ‖P‖^{2}_{HS}=k, so σ_{P} (A × B)=⟨P, ℰ(B × A)P⟩_{HS} has total mass k and applying the joint spectral theorem to [P, f(K)] = (R_{f(K)}− L_{f(K)})P yields (4.8).

(a)(ii) Since T := [K, P] ∈𝒮_{2}(ℋ), ν_{[K,P]}(A×B) = ⟨T, ℰ(A×B)T⟩_{HS} is a finite positive Borel measure of total mass ‖T‖^{2}_{HS} <∞. To prove ν_{[K,P]}(∆)=0, set Y :=ℰ(∆)T ∈𝒮_{2}(ℋ). Then Y ∈Ran(ℰ(∆)) satisfies KY =Y K, so Y^{∗}Y is a positive compact operator commuting with K. Its spectral projections F_{m}:= 1_{[1/m,∞)}(Y^{∗}Y ) are finite-rank and commute with K, whence Z_{m} := Y F_{m} has finite rank (so Z_{m} ∈𝒮_{1}(ℋ)), satisfies KZ_{m} = Z_{m}K (so Z_{m} ∈ Ran(ℰ(∆)) and Z_{m}^{∗}K =KZ_{m}^{∗}), and converges to Y in 𝒮_{2}(ℋ). Because Z_{m} has finite rank, trace cyclicity applies unconditionally:

```text
⟨Z_{m}, [K, P]⟩_{HS}= Tr(Z_{m}^{∗}KP) −Tr(Z_{m}^{∗}PK) = Tr(KZ_{m}^{∗}P) −Tr(KZ_{m}^{∗}P) = 0.
```

Taking m →∞ gives ‖Y ‖^{2}_{HS} = ⟨Y, ℰ(∆)T⟩_{HS} = ⟨Y, T⟩_{HS} = lim_{m→∞}⟨Z_{m}, [K, P]⟩_{HS} = 0, so Y = 0 and ν_{[K,P]}(∆) = 0.

<!-- Source PDF page 27 -->

Next we prove (4.9). For any monomial f(λ) = λ^{n} (n ≥ 1), telescoping gives [K^{n}, P] = ∑_{j}^{n}_{=0}^{−1}K^{j}[K, P]K^{n−1−j} = (∑_{j}^{n}_{=0}^{−1}L^{j}_{K}R_{K}^{n−1−j})[K, P]. Since ∑^{n}_{j=0}^{−1}λ^{j}µ^{n−1−j} = q_{λ}n(λ, µ) everywhere off ∆ and ν_{[K,P]}(∆) = 0, this equals q_{λ}n(L_{K}, R_{K})[K, P]; by linearity, [p(K), P] = q_{p}(L_{K}, R_{K})[K, P] for every polynomial p. If f ∈C^{1}([a, b]) on a compact interval [a, b] ⊇σ(K), choose polynomials p_{n} with p_{n} → f and p^{′}_{n} → f^{′} uniformly on [a, b]. By the Mean Value Theorem, ‖q_{pn} −q_{f}‖_{∞}≤‖p^{′}_{n}−f^{′}‖_{∞}→0, so q_{pn}(L_{K}, R_{K})[K, P] →q_{f}(L_{K}, R_{K})[K, P] in 𝒮_{2}(ℋ) while [p_{n}(K), P] → [f(K), P] in ℬ(ℋ); uniqueness of operator-norm limits gives [f(K), P] = q_{f}(L_{K}, R_{K})[K, P] ∈𝒮_{2}(ℋ). Finally, for an arbitrary L_{f}-Lipschitz function f on σ(K), extend f to an L_{f}-Lipschitz function on ℝ and mollify to f_{ϵ} = f∗ρ_{ϵ} ∈ C^{∞}(ℝ) (ϵ ↓ 0). Then f_{ϵ} →f uniformly on [a, b] (so [f_{ϵ}(K), P]→[f(K), P] in ℬ(ℋ)), |q_{fϵ}(λ, µ)|≤L_{f} uniformly off ∆, and q_{fϵ}(λ, µ)→q_{f}(λ, µ) pointwise off ∆. By the Dominated Convergence Theorem for the finite measure ν_{[K,P]}, q_{fϵ}(L_{K}, R_{K})[K, P] →q_{f}(L_{K}, R_{K})[K, P] in 𝒮_{2}(ℋ), proving both identities in (4.9). Setting f =h gives ‖[h(K), P]‖_{HS}≤L_{h}‖[K, P]‖_{HS}, while setting f(λ) =e^{−τλ} (τ >0, λ, µ ≤ Λ, so |q_{f}(λ, µ)| ≥ τe^{−Λτ} off ∆) gives 2 Tr M(τ) = 2‖Qe^{−τK}P‖^{2}_{HS} = ‖[e^{−τK}, P]‖^{2}_{HS} ≥ τ^{2}e^{−2Λτ}‖[K, P]‖_{HS}^{2}, establishing (4.10).

(b) Because [P, C] ∈𝒮_{2}(ℋ), the Bochner integral [P, e^{−itC}] = i∫^{ t}_{0}e^{−i(t−s)C}[P, C]e^{−isC} ds defines a norm-continuous curve in 𝒮_{2}(ℋ) (hence in the compact operators). Therefore t →→ Pe^{−itC}P|_{ℋP} is a continuous path of Fredholm operators starting at I_{ℋP} (index 0), so ind(Pe^{−itC}P) = 0 for all t ∈ℝ. By the index formula for a unitary U with [P, U] ∈𝒮_{2}(ℋ) [5],

$$
\begin{aligned}0=\operatorname{ind}(Pe^{-itC}P)&=\operatorname{Tr}(P-Pe^{itC}Pe^{-itC}P)-\operatorname{Tr}(P-Pe^{-itC}Pe^{itC}P)\\&=\|Qe^{-itC}P\|_{\mathrm{HS}}^2-\|Pe^{-itC}Q\|_{\mathrm{HS}}^2,\end{aligned}
$$

yielding ‖[P, e^{−itC}]‖_{HS}=√2‖Qe^{−itC}P‖_{HS}.

(c) Since [K, C] ∈𝒮_{2}(ℋ) and m_{δ} is bounded Borel with ‖m_{δ}‖_{∞}≤1/δ, C_{>δ}= m_{δ}(ad_{K})([K, C]) ∈ 𝒮_{2}(ℋ) is well defined with ‖C_{>δ}‖_{HS} ≤ δ^{−1}‖[K, C]‖_{HS}. The adjoint involution J_{∗}(X) := X^{∗} on 𝒮_{2}(ℋ) is antiunitary and obeys J_{∗}ad_{K} J_{∗} = −ad_{K}; because m_{δ} is real and odd and

$$
\begin{gathered}[K,C]^*=-[K,C],\\ C_{>\delta}^*=J_*m_\delta(\operatorname{ad}_K)[K,C]=m_\delta(-\operatorname{ad}_K)([K,C]^*)=(-m_\delta(\operatorname{ad}_K))(-[K,C])=C_{>\delta},\end{gathered}
$$

so both C_{>δ} and C_{≤δ} = C −C_{>δ} are self-adjoint. Hence 2‖QC_{>δ}P‖^{2}_{HS} = ‖QC_{>δ}P‖^{2}_{HS}+ ‖PC_{>δ}Q‖^{2}_{HS}≤‖C_{>δ}‖_{HS}^{2}, giving ‖QC_{>δ}P‖_{HS}≤ (1)/(√2 δ)‖[K, C]‖_{HS}. Moreover, xm_{δ}(x) = 1_{{|x|>δ}}(x) gives [K, C_{>δ}] = ad_{K} C_{>δ}= 1_{{| adK |>δ}}([K, C]) and [K, C_{≤δ}] = 1_{{| adK |≤δ}}([K, C]). If dist(A, B) > δ, then |λ−µ| > δ on A×B, so E(A)[K, C_{≤δ}]E(B) = ℰ(A×B)1_{{| adK |≤δ}}([K, C]) = 0, i.e., K_{A}(E(A)C_{≤δ}E(B)) = (E(A)C_{≤δ}E(B))K_{B} with σ(K_{A})∩σ(K_{B}) = ∅; by Rosenblum’s theorem [12, Thm. VII.2.3], E(A)C_{≤δ}E(B) = 0, so E(A)C_{>δ}E(B) = E(A)CE(B). Conversely, if diam(A∪B) ≤ δ, then m_{δ}(λ−µ) = 0 on A×B, so E(A)C_{>δ}E(B) = 0 and

$$
E(A)C_{\le\delta}E(B)=E(A)CE(B).
$$

Writing C= h(K)+∆_{≤δ}+C_{>δ} with ∆_{≤δ}= C_{≤δ}−h(K), we have [P, h(K)] ∈𝒮_{2}(ℋ) by (a)(ii) and [P, C_{>δ}] ∈𝒮_{2}(ℋ) (since C_{>δ} ∈𝒮_{2}(ℋ)), hence [P, ∆_{≤δ}] = [P, C] −[P, h(K)] −[P, C_{>δ}] ∈ 𝒮_{2}(ℋ). Combining (b), Duhamel’s inequality ‖[P, e^{−itC}]‖_{HS} ≤|t|‖[P, C]‖_{HS}, (4.10), and the triangle inequality establishes (4.12).

Finally, when K has discrete point spectrum with cluster gap g_{cl}> 0, the spectrum of ad_{K} on 𝒮_{2}(ℋ) is {µ_{α} −µ_{β}}, whose nonzero part lies in {|x|≥g_{cl}}. For any δ∈(0, g_{cl}), |m_{δ}(x)|≤ 1/g_{cl} on σ(ad_{K}), so ‖C_{>δ}‖_{HS} ≤ g_{cl}^{−1}‖[K, C]‖_{HS}. Taking A = {µ_{α}}, B = {µ_{β}} above shows E_{α}C_{>δ}E_{α} = 0 and E_{α}C_{>δ}E_{β} = E_{α}CE_{β} for α ≠ β, so C_{≤δ} = ∑_{α}E_{α}CE_{α} = C_{comm} ∈{K}^{′} and (4.12) yields (4.3) with sharp factor 1/(√2 g_{cl}). When additionally C_{deg}= C_{comm} −h(K) ∈ 𝒮_{2}(ℋ), block orthogonality C_{deg} ⊥C_{⊥} in 𝒮_{2}(ℋ) yields (4.4); without C_{deg} ∈𝒮_{2}(ℋ), (4.4) has an infinite right-hand side whereas (4.3) remains finite.

Remark 4.6 (Necessity of Continuous Path Homotopy when rank P = ∞). When rank P = ∞, the symmetry ‖QUP‖_{HS} = ‖PUQ‖_{HS} fails for an isolated unitary U with nonzero Fredholm

<!-- Source PDF page 28 -->

index: for the bilateral shift Se_{n} = e_{n+1} on ℓ^{2}(ℤ) and P = 1_{ℤ≥0}, ind(PSP) = −1 and ‖QSP‖_{HS}=0≠1=‖PSQ‖_{HS}. Theorem 4.5(b) shows that continuous generation U_{t}=e^{−itC} with [P, C] ∈𝒮_{2}(ℋ) automatically locks the index to zero.
