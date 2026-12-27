<!-- Source PDF page 60 -->

## 8.3 Uniform Noise Tolerance, Matching Asymptotics, and Golden-Angle Guarantee

We now pass from a single witness σ to uniform detection across the entire negativity-margin class

```text
𝒮_{−}(ε) := {σ∈Herm(ℂ^{d}) : tr σ= 1, λ_{min}(σ) ≤−ε} (ε > 0).
```

For a fixed instrument family ℐ_{p,η} (0 ≤ η < 1) of the form (8.9) with A := |𝒰| ≥ 2 control branches and M =d readout branches, define the uniform control-noise tolerance at margin ε and readout blur η by

p_{crit}(ε; η) := sup{p ∈[0, 1] : ∀σ∈𝒮_{−}(ε), ∃w∈ℬ^{∗} with tr(σE_{w}^{(p,η)})< 0}, (8.18)

with sup ∅ := 0 and shorthand p_{crit}(ε) := p_{crit}(ε; 0) for sharp readout. By Theorem 8.1(b), p_{crit}(ε; η)=0 whenever ε≤ (η)/(d(1−η)); accordingly, whenever ε> (η)/(d(1−η)) we introduce the excess negativity margin above the readout floor:

$$
\Delta\varepsilon_\eta:=\varepsilon-\frac{\eta}{d(1-\eta)}>0,\qquad\text{so that}\qquad (1-\eta)(1+d\varepsilon)=1+d(1-\eta)\Delta\varepsilon_\eta>1.\tag{8.19}
$$

Two sharp auxiliary lemmas supply the entire technical backbone for matching lower and upper bounds with zero hidden assumptions on ‖σ‖_{op}: a sharp uniform spectral-spread bound proved directly from tr σ =1 and λ_{min}(σ), and a self-contained six-line spectral-gap covering lemma directly on ℂP^{d−1}.

Lemma 8.7 (Uniform Spectral-Spread Bound and Direct ℂP^{d−1} Spectral-Gap Covering). Let

$$
d\ge2.
$$

(a) Exact uniform spectral-spread bound: Every σ∈Herm(ℂ^{d}) with tr σ=1 and λ_{min}(σ)=

−m < 0 satisfies

$$
\lambda_{\max}(\sigma)\le1+(d-1)m,\qquad\Delta_\sigma:=\lambda_{\max}(\sigma)-\lambda_{\min}(\sigma)\le1+dm=1-d\,\lambda_{\min}(\sigma),\tag{8.20}
$$

with equality attained by diag(1 + (d −1)m, −m, . . . , −m). Moreover, for every c ≥0, the function m→→ (m−c)/(1+dm) is strictly increasing on (0, ∞). Consequently, for every σ ∈𝒮_{−}(ε)

<!-- Source PDF page 61 -->

with ε> (η)/(d(1−η)), any α∈(0, 1), and any unit vector |ϕ⟩ at Fubini–Study angle ϑ(ϕ, ψ):= arccos |⟨ϕ|ψ⟩| from a ground eigenvector |ψ⟩ of σ,

```text
sin^{2}ϑ(ϕ, ψ) ≤ ((1 −α)(1 −η)∆ε_{η})/(1 + d(1 −η)∆ε_{η}) =⇒ ⟨ϕ|σ|ϕ⟩≤−(η)/(d(1 −η))−α ∆ε_{η}. (8.21)
```

(b) Direct ℂP^{d−1} spectral-gap covering lemma: Let S := {V_{a} : a ∈𝒰} ⊂ U(d) (A = |S| ≥

2) be a finite symmetric control set (S = S^{∗}) whose averaging operator (T_{S}f)([ϕ]) := (1)/(A)∑_{a∈𝒰}f([V_{a}ϕ]) on L^{2}_{0}(ℂP^{ d−1}, µ_{Haar}) has spectral gap

```text
λ_{S} := ‖T_{S}‖_{L}2_{0(ℂP} d−1_{)→L}2_{0(ℂP} d−1_{)} ∈ (0, 1), γ_{S} := log(1/λ_{S}) > 0.
```

(Whenever S ⊂ G for a compact Lie group G ≤ U(d) acting transitively on ℂP^{d−1}, isometric pullback L^{2}_{0}(ℂP^{ d−1}) ↪→L_{0}^{2}(G, µ_{G}) guarantees λ_{S}≤‖T^{ G}_{S}‖_{L}2_{0(G)}.) Then for every

ϑ_{0} ∈ (0, π/2], every reference basis vector |e_{j}⟩, and every target unit vector |ψ⟩∈ ℂ^{d}, setting

```text
n(ϑ_{0}) := ⌈((d −1) log 1/ sin^{2}(ϑ_{0}/2))/(γ_{S})( )⌉, (8.22)
```

there exists a legal control word u ∈𝒰^{n(ϑ0)} such that ϑ(V_{u}^{∗}e_{j}, ψ) < ϑ_{0}.

Proof. (a) List the eigenvalues of σ as λ_{1} ≥ λ_{2} ≥· · · ≥ λ_{d} = −m. Then 1 = tr σ = λ_{1}+ ∑_{k}^{d}_{=2}λ_{k} ≥λ_{1} −(d −1)m, giving λ_{max}(σ)=λ_{1}≤1 + (d −1)m and ∆_{σ} =λ_{1} −λ_{d}≤1 + dm. Differentiating f(m) := (m−c)/(1+dm) yields f^{′}(m) = (1+dc)/((1+dm)^{2}) > 0. Setting c := (η)/(d(1−η))+ α∆ε_{η}> 0, any σ∈𝒮_{−}(ε) has m = −λ_{min}(σ) ≥ε, whence

```text
(m −c)/(∆_{σ}) ≥ (m −c)/(1 + dm) ≥ (ε −c)/(1 + dε) = ((1 −α)∆ε_{η})/(1 + dε) = ((1 −α)(1 −η)∆ε_{η})/(1 + d(1 −η)∆ε_{η}).
```

Therefore, if sin^{2}ϑ(ϕ, ψ) obeys the hypothesis of (8.21), the proof of Lemma 7.6 gives ⟨ϕ|σ|ϕ⟩≤ −m + ∆_{σ} sin^{2}ϑ ≤−m + (m −c) = −c, establishing (8.21).

(b) First note that ϑ(ϕ, ψ) = arccos |⟨ϕ|ψ⟩| satisfies the triangle inequality on ℂP^{d−1}: given unit vectors |ϕ⟩, |χ⟩, |ψ⟩, adjust phases so ⟨ϕ|χ⟩ = cos ϑ_{1} ≥ 0 and ⟨χ|ψ⟩ = cos ϑ_{2} ≥ 0, write |ϕ⟩=(cos ϑ_{1})|χ⟩+ (sin ϑ_{1})|u⟩ and |ψ⟩=(cos ϑ_{2})|χ⟩+ (sin ϑ_{2})|v⟩ with |u⟩, |v⟩⊥|χ⟩, and apply Cauchy–Schwarz to obtain |⟨ϕ|ψ⟩| ≥cos ϑ_{1} cos ϑ_{2}−sin ϑ_{1} sin ϑ_{2}= cos(ϑ_{1}+ϑ_{2}), whence ϑ(ϕ, ψ) ≤

```text
ϑ_{1} + ϑ_{2}.
```

Next verify the pullback inequality: if G ≤ U(d) is compact and transitive on ℂP^{d−1}, then π(U) := [Ue_{1}] pushes forward µ_{G} to the unique G-invariant Borel probability measure on ℂP^{d−1}, which must equal µ_{Haar} (since µ_{Haar} is U(d)-invariant, hence G-invariant). Thus (Jf)(U) := f(π(U)) is a G-equivariant isometry L^{2}_{0}(ℂP^{ d−1}) ↪→L_{0}^{2}(G) intertwining T_{S} with T^{ G}_{S}, proving λ_{S} ≤‖T_{S}^{G}‖_{L}2_{0(G)}. (Also λ_{S} > 0 strictly because for finite A one can pick continuous f ≥0 vanishing on {[V_{a}e_{1}] : a ∈𝒰} with ∫f dµ = 1, giving (T_{S}f)([e_{1}]) = 0 ≠ 1, so T_{S}|_{L}2_{0}≠ 0.)

Now fix ϑ_{0} ∈ (0, π/2], |e_{j}⟩, and |ψ⟩. Define the two half-angle indicator functions χ_{1} := 1_{Bϑ(ej,ϑ0/2)} and χ_{2}:= 1_{Bϑ(ψ,ϑ0/2)}, where B_{ϑ}(x, α) := {[ϕ] ∈ℂP^{d−1}: ϑ(ϕ, x) < α} = B_{FS}(x, sin^{2}α).

By Theorem 7.9(b), both balls have exact Haar volume v:=(sin^{2}(ϑ_{0}/2))^{d−1}∈(0, 1). Decomposing χ_{i}= v 1 + χ^{∘}_{i} with χ^{∘}_{i} ∈L_{0}^{2}(ℂP^{ d−1}) and ‖χ^{∘}_{i}‖_{2}^{2}= v(1 −v) gives, for n = n(ϑ_{0}) in (8.22) (so λ^{n}_{S}= e^{−nγS} ≤v),

$$
\langle\chi_2,T_S^n\chi_1\rangle_{L^2(\mathbb CP^{d-1})}=v^2+\langle\chi_2^\circ,T_S^n\chi_1^\circ\rangle\ge v^2-\lambda_S^n v(1-v)\ge v^2-v^2(1-v)=v^3>0.
$$

Expanding (T_{S}^{n}χ_{1})([ϕ]) = A^{−n} ∑_{u∈𝒰}n χ_{1}([V_{u}ϕ]) (with V_{u}= V_{un}· · · V_{u1}), strict positivity of the integral yields u ∈𝒰^{n} and [ϕ] ∈ℂP^{d−1} with ϑ(ϕ, ψ) < ϑ_{0}/2 and ϑ(V_{u}ϕ, e_{j}) < ϑ_{0}/2. By unitary invariance and the triangle inequality, ϑ(V_{u}^{∗}e_{j}, ψ) ≤ϑ(V_{u}^{∗}e_{j}, ϕ)+ϑ(ϕ, ψ) = ϑ(e_{j}, V_{u}ϕ)+ϑ(ϕ, ψ) <

$$
\vartheta_0.
$$

<!-- Source PDF page 62 -->

Combining Lemma 8.7 with the exact noisy Fubini–Study cap volume yields our main theorem: a complete non-asymptotic upper-and-lower bracket and matching small-margin asymptotic law for uniform control-noise tolerance.

Theorem 8.8 (Uniform Control-Noise Tolerance and Matching Θ(∆ε_{η}/ log(1/∆ε_{η})) Law). Let ℐ_{p,η} be any fixed finite-alphabet instrument of the form (8.9) on M_{d}(ℂ) (d ≥2) with A = |𝒰| ≥2 depolarized unitary controls and M = d rank-one measure-and-prepare readouts at fixed blur 0 ≤η< 1. Fix ε > (η)/(d(1−η)) and set ∆ε_{η}:= ε −(η)/(d(1−η)) > 0.

(a) Universal noisy Haar-cap necessary bound (valid for every finite control alphabet): For

any p ∈(0, 1) and integer n ≥0, define the exact detected cap radius

```text
r_{n}(p, ε, η) := (d −1)/(d)(1 −(1)/((1 −η)(1 −p)^{n}(1 + dε))) , (8.23)
+
```

the strict length cutoff n_{max}(p, ε, η) := (log((1−η)(1+dε)))/(log(1/(1−p))), and N_{max} := ⌈n_{max}(p, ε, η)⌉−1.

Then for every canonical witness σ_{ψ}(ε) (Theorem 7.9), the detected set C(Ê_{u,j}) equals the exact Fubini–Study ball B_{FS}(V_{u}^{∗}e_{j}, r_{n}(p, ε, η)) of Haar volume r_{n}(p, ε, η)^{d−1} (empty for all n ≥ n_{max}). Consequently, the Haar fraction of witnesses σ_{ψ}(ε) surviving all infinitely many words of ℐ_{p,η} is bounded below by

```text
({ }) N∑max
µ_{Haar} [ψ] ∈ℂP^{d−1}: σ_{ψ}(ε) ∈K̃_{q}^{rec}(ℐ_{p,η}) ≥ 1 − MA^{n}r_{n}(p, ε, η)^{d−1}. (8.24)
n=0
```

In particular, uniform detection requires ∑^{N}_{n=0}^{max}MA^{n}r_{n}(p, ε, η)^{d−1}≥1 (whose unique root defines the sharp implicit upper bound p_{Haar}(ε; η) whenever Mr_{0}^{d−1} < 1), and whenever

L_{Haar}(ε, η) := ((d−1) log(1/r_{0}(ε,η))−log(MA/(A−1)))/(log A) > 0 (where r_{0}(ε, η) := ((d−1)(1−η)∆ε_{η})/(1+d(1−η)∆εη)), we obtain the explicit closed-form necessary bound

```text
p_{crit}(ε; η) ≤ p_{Haar}(ε; η) < 1 −([(1 −η)(1 + dε)])^{−1/LHaar(ε,η)}
< ((log A)log 1 + d(1 −η)∆ε_{η})/((d −1) log(1/r_{0}(ε, η))−log(MA/(A −1))). (8.25)
```

In particular, for every p > 0 (even under sharp readout η = 0), positivity certification fails (𝒟(ℂ^{d}) ⊊K̃_{q}^{rec}(ℐ_{p,0})) with a positive Haar fraction of surviving witnesses σ_{ψ}(ε) at all sufficiently small ε > 0.

(b) Sufficient tolerance from any covering rate and from spectral gap γ_{S} > 0: If every ray

[ψ]∈ℂP^{d−1} lies within Fubini–Study angle ϑ_{0} of some V_{u}^{∗}e_{j} with |u|≤N(ϑ_{0}), then for

every α ∈(0, 1) with sin^{2}ϑ_{0}= ((1−α)(1−η)∆εη)/(1+d(1−η)∆εη),

```text
p_{crit}(ε; η) ≥ 1 −(1 + d(1 −η)α ∆ε_{η})^{−1/N(ϑ0)}. (8.26)
```

In particular, if S ={V_{a} :a∈𝒰} is symmetric with spectral gap λ_{S} =e^{−γS} ∈(0, 1) on L_{0}^{2}(ℂP^{ d−1}), then (8.26) holds for every α ∈(0, 1) with

```text
[[[[[[(d −1) log((4 1+d(1−η)∆εη)/((1−α)(1−η)∆εη)( ))]]]]]]
N(ϑ_{0}) =_{γS} . (8.27)
```

<!-- Source PDF page 63 -->

(c) Matching small-margin asymptotic law: Under the spectral-gap hypothesis of (b), for every

fixed 0 ≤η< 1, as ∆ε_{η}↓0 the uniform noise tolerance obeys the sharp two-sided asymptotic law

```text
(d(1 −η) γ_{S})/(d −1)(1 −o(1))(∆ε_{η})/(log(1/∆ε_{η})) ≤ p_{crit}(ε; η) ≤ (d(1 −η)log A)/(d −1)(1 + o(1))(∆ε_{η})/(log(1/∆ε_{η})),
(8.28)
```

and in particular under sharp readout (η= 0),

$$
\frac{d\,\gamma_S}{d-1}(1-o(1))\frac{\varepsilon}{\log(1/\varepsilon)}\le p_{\mathrm{crit}}(\varepsilon)\le\frac{d\log A}{d-1}(1+o(1))\frac{\varepsilon}{\log(1/\varepsilon)}.\tag{8.29}
$$

The lower and upper asymptotic constants share the exact dimension-and-blur factor (d(1−η))/(d−1)

and differ solely by the expander efficiency ratio (log A)/(γ_{S}).

Proof. (a) For any unit vector |ψ⟩ and |ϕ_{u,j}⟩:=V_{u}^{∗}|e_{j}⟩, set r:=1 −|⟨ψ|ϕ_{u,j}⟩|^{2}∈[0, 1]. Direct evaluation using Theorem 7.9(a) gives tr(σ_{ψ}(ε)P_{u,j}) = −ε +(1+dε)/(d−1)r, whence

```text
tr(σ_{ψ}(ε)Ê_{u,j}) = s_{n}(−ε +(1 + dε)/(d −1)r)+(1 −s_{n})/(d) = (1 −s_{n}(1 + dε))/(d)+ s_{n}(1 + dε)/(d −1)r.
```

Hence tr(σ_{ψ}(ε)Ê_{u,j})<0 ⇐⇒ r<r_{n}(p, ε, η) in (8.23), without needing any δ_{ε}≤ (1)/(2) restriction because Ê_{u,j} is already isotropic on |ϕ_{u,j}⟩^{⊥}. In particular, r_{n}(p, ε, η)>0 ⇐⇒ s_{n}(1 + dε)> 1 ⇐⇒ n < n_{max}(p, ε, η), so no word with n ≥ n_{max} detects any σ_{ψ}(ε). Because suffixes w^{′} collapse identically to Ê_{u,j} (Lemma 8.4(a)), there are at most MA^{n} distinct effects at each 0≤n≤N_{max}, each covering Haar volume r_{n}(p, ε, η)^{d−1} by Theorem 7.9(b). A union bound yields (8.24).

If every σ ∈𝒮_{−}(ε) is detected at noise level p, then in particular every σ_{ψ}(ε) is detected, forcing ∑^{N}_{n=0}^{max}MA^{n}r_{n}(p, ε, η)^{d−1} ≥ 1. Since r_{n}(p, ε, η) ≤ r_{0}(ε, η) for all n ≥ 0 and N_{max} < n_{max}(p, ε, η) strictly (for both integer and non-integer n_{max}),

```text
N∑max
1 ≤ Mr_{0}(ε, η)^{d−1} A^{n} = Mr_{0}(ε, η)^{d−1}(A^{Nmax+1} −1)/(A −1) < (MA)/(A −1)A^{nmax(p,ε,η)} r_{0}(ε, η)^{d−1}.
n=0
```

Taking logarithms gives n_{max}(p, ε, η) > L_{Haar}(ε, η). Whenever L_{Haar}(ε, η) > 0, substituting n_{max} =log((1 −η)(1 + dε))/ log(1/(1 −p)) and applying p<log(1/(1 −p)) yields (8.25). As ∆ε_{η}↓0, r_{0}(ε, η) = (d −1)(1 −η)∆ε_{η}(1 + O(∆ε_{η})), so the right-hand side of (8.25) vanishes as O(∆ε_{η}/ log(1/∆ε_{η})); hence for any fixed p>0 there exist ε>0 with p>p_{Haar}(ε; η), making the escape fraction (8.24) strictly positive.

(b) Given σ∈𝒮_{−}(ε) with ground eigenvector |ψ⟩, note that sin^{2}ϑ_{0}= ((1−α)(1−η)∆εη)/(1+d(1−η)∆εη) < (1)/(d) ≤ (1)/(2), so ϑ_{0} ∈(0, π/4). Choosing (u, j) with |u|≤N(ϑ_{0}) and ϑ(V_{u}^{∗}e_{j}, ψ)≤ϑ_{0}, Lemma 8.7(a) gives x_{u,j}(σ) ≤−(η)/(d(1−η))−α∆ε_{η}, whence

```text
(1 −η)(1 −d x_{u,j}(σ)) ≥ 1 + d(1 −η)α ∆ε_{η}.
```

Hence every p<1 −(1 + d(1 −η)α∆ε_{η})^{−1/N(ϑ0)} satisfies (8.12) (as (1 −p)^{|u|} ≥(1 −p)^{N(ϑ0)}), proving (8.26). Under the spectral-gap hypothesis, sin^{2}(ϑ_{0}/2) = (sin^{2}ϑ_{0})/(2(1+cos ϑ_{0})) > (1)/(4)sin^{2} ϑ_{0}, so Lemma 8.7(b) guarantees (8.26) with N(ϑ_{0}) in (8.27).

(c) The upper bound in (8.28) follows directly from (8.25) since log(1 + d(1 −η)∆ε_{η}) = d(1−η)∆ε_{η}(1+O(∆ε_{η})) and log(1/r_{0}(ε, η)) = log(1/∆ε_{η})+O(1). For the lower bound, choose α := 1 −(log(1/∆ε_{η}))^{−1} → 1 as ∆ε_{η} ↓ 0. Then log(1)/(1−α) = log log(1/∆ε_{η}) = o(log(1/∆ε_{η})), so (8.27) gives N(ϑ_{0}) = (d−1)/(γ_{S})log(1/∆ε_{η})(1 + o(1)), and (8.26) yields

$$
p_{\mathrm{crit}}(\varepsilon;\eta)\ge1-\exp\left(-\frac{\log(1+d(1-\eta)\alpha\Delta\varepsilon_\eta)}{N(\vartheta_0)}\right)=\frac{d(1-\eta)\gamma_S}{d-1}(1-o(1))\frac{\Delta\varepsilon_\eta}{\log(1/\Delta\varepsilon_\eta)},
$$

<!-- Source PDF page 64 -->

proving (8.28) and its sharp-readout specialization (8.29).

Applying Theorem 8.8 to our explicit two-qubit instruments establishes the exact small-margin noise scaling for symmetric Gaussian-rational instruments and extracts the explicit zero-hidden-constant guarantee for our golden-angle instrument.

Corollary 8.9 (Explicit Two-Qubit Noise Laws: Symmetric Gaussian-Rational vs. Golden-Angle). Fix d = 4, M = 4, and readout blur 0 ≤η< 1, with ∆ε_{η}= ε −(η)/(4(1−η)) > 0.

(a) Sharp matching Θ(∆ε_{η}/ log(1/∆ε_{η})) law for symmetric Gaussian-rational instruments:

Both

• the 14-outcome symmetric SU(4) Gaussian-rational instrument ℐ_{p,η}^{sym,SU(4)} (A = 10 controls {b, b^{−1}}, p_{u}= (4)/(49), q= (9)/(49), Theorem 7.8(b), spectral gap γ_{S} >0 via Bourgain– Gamburd [13, Theorem 1]), and

• the 12-outcome symmetric Sp(2) Gaussian-rational instrument ℐ_{p,η}^{sym,Sp(2)} (A=8 controls {e^{±1}, A^{±}_{Y}^{1}, A^{±}_{Z}^{1}, B_{Y}^{±1}}, p_{u}= q= (1)/(9), exact TP 8 ·(1)/(9)+(1)/(9) = 1, spectral gap γ_{S}> 0 on the connected compact simple Lie group Sp(2; J_{2}) via Benoist–de Saxcé [10])

satisfy the exact two-sided asymptotic law (8.28) with d = 4, and under sharp readout (η= 0) obey

```text
p_{crit}(ε) ≍ (ε)/(log(1/ε)) ⇐⇒ ε_{surv}(p) ≍ p log(1/p) (p ↓0), (8.30)
```

with upper constant (4 log 10)/(3) ≈3.0701 (A = 10) and (4 log 8)/(3) ≈2.7726 (A = 8).

(b) Explicit zero-hidden-constant guarantee for the inverse-free golden-angle instrument (ℐ_{p,η}^{gold},

A=5): Setting α= (2)/(3) (which maximizes α√1 −α) in the 6-angle Fibonacci covering of Lemma 7.7 and Theorem 7.8(a) yields, for every ε > (η)/(4(1−η)), the zero-hidden-constant uniform guarantee

$$
\begin{aligned}p_{\mathrm{crit}}^{\mathrm{gold}}(\varepsilon;\eta)&\ge 1-\left(1+\frac{8}{3}(1-\eta)\Delta\varepsilon_{\eta}\right)^{-1/N_{\mathrm{gold}}(\varepsilon;\eta)},\\ N_{\mathrm{gold}}(\varepsilon;\eta)&:=6\left\lfloor\frac{3\sqrt{3}\,\pi\varphi^3}{\sqrt{5}}\sqrt{\frac{1+4(1-\eta)\Delta\varepsilon_{\eta}}{(1-\eta)\Delta\varepsilon_{\eta}}}\right\rfloor,\end{aligned}\tag{8.31}
$$

scaling explicitly as ≥ (c_{gold}−o(1))((1 −η)∆ε_{η})^{3/2} with c_{gold} = (4√5)/(27√3 πφ^{3}) ≈ 0.01437169,

alongside its matched A = 5 necessary upper bound p^{gold}_{crit}(ε; η) ≤p_{Haar}^{(A=5)}(ε; η) ≤((4(1−η) log 5)/(3)+

$$
o(1)\big)\frac{\Delta\varepsilon_\eta}{\log(1/\Delta\varepsilon_\eta)}\ \left(\tfrac{4\log5}{3}\approx2.1459\right).
$$

(c) Certified all-word surviving non-PSD witness under sharp readout: On ℐ_{p,}^{sym}_{0}^{,SU(4)} (A = 10,

η = 0) at ε = 10^{−2} and p = 0.015 > p_{Haar}^{(A=10)}(10^{−2}) ≈ 0.005383, the analytic cutoff is n_{max} ≈2.5951<3 (N_{max} =2), so every word with |u|≥3 satisfies tr(σ_{ψ}(10^{−2})Ê_{u,j})≥ 0.001525 > 0 analytically. Exhaustive verification of all 4(1 +10+100) = 444 words of control length n ≤ 2 certifies that the explicit witness σ_{ψsurv}(10^{−2}) with |ψ_{surv}⟩ := (1, 2i, 3, −4i)^{⊤}/√30 satisfies tr(σ_{ψsurv}(10^{−2})Ê_{w}) ≥0.044758 > 0 on all n ≤2, and therefore

survives all infinitely many words of ℐ_{0}^{sym}_{.015}^{,SU(4)}_{,0} (with Haar escape fraction ≥ 99.9555%; verify_06 [6.4]).

<!-- Source PDF page 65 -->

Proof. (a) For ℐ^{sym,SU(4)}, the 10 symmetric generators lie in SU(4) ∩M_{4}(ℚ(i)) and generate a dense subgroup of SU(4), so Bourgain–Gamburd [13, Theorem 1] yields a spectral gap on L_{0}^{2}(SU(4)), whence Lemma 8.7(b) gives γ_{S} > 0 on L^{2}_{0}(ℂP^{ 3}). For ℐ^{sym,Sp(2)}, Theorem 7.4(c) proves that the 8 symmetric generators in M_{4}(ℚ(i)) generate a dense subgroup of the connected compact simple Lie group Sp(2; J_{2}) acting transitively on ℂP^{3}, so Benoist–de Saxcé [10] yields a spectral gap on L^{2}_{0}(Sp(2; J_{2})) and Lemma 8.7(b) again gives γ_{S}> 0 on L^{2}_{0}(ℂP^{ 3}). Theorem 8.8(c) then yields (8.28) and (8.30) (inverting p ≍ε/ log(1/ε) gives log(1/p) = (1 + o(1)) log(1/ε) and hence ε ≍p log(1/p)).

(b) Set x := (1 −η)∆ε_{η}> 0 and α = (2)/(3), so sin^{2} ϑ_{0}= (x)/(3(1+4x)). Setting ρ := (1)/(6)sin ϑ_{0}< (1)/(6√3) < (π)/(2)τ, the proof of Theorem 7.8(a) yields a 6-angle legal control prefix u of length |u| ≤N_{gold}(ε; η) in (8.31) such that δ_{v}≤6ρ = sin ϑ_{0}, whence sin^{2}ϑ(V_{u}^{∗}e_{0}, ψ) = δ_{v}^{2}(1 −δ_{v}^{2}/4) ≤sin^{2} ϑ_{0} and Theorem 8.8(b) gives (8.31). Expanding as x↓0 gives log(1 +(8)/(3)x)/N_{gold}∼((8)/(3)x)/(\frac{18\sqrt{3}\pi\varphi^3}{\sqrt{5}}x^{−1/2})=

```text
c_{gold}x^{3/2}.
```

(c) Follows immediately from n_{max}(0.015, 10^{−2}, 0) = log(1.04)/ log(1/0.985) ≈ 2.5951 < 3,

the analytic bound (1 −0.015)^{3}(−0.01) +(1−(1−0.015)^{3})/(4) ≈0.001525>0 for all n≥3, and exact exhaustive evaluation over all 444 words with n ≤2 in verify_06 [6.4].

| ε | p^{gold}_{lb} (A = 5, explicit) | p_{Haar} (A = 5) | p_{Haar} (A = 10) | p_{ub} (A = 10, closed) | ε/ log(1/ε) |
| --- | --- | --- | --- | --- | --- |
| 10^{−1} | 3.425 × 10^{−4} | 6.649 × 10^{−2} | 8.830 × 10^{−2} | 2.193 × 10^{−1} | 4.343 × 10^{−2} |
| 10^{−2} | 1.392 × 10^{−5} | 3.875 × 10^{−3} | 5.383 × 10^{−3} | 9.826 × 10^{−3} | 2.171 × 10^{−3} |
| 10^{−3} | 4.534 × 10^{−7} | 2.643 × 10^{−4} | 3.723 × 10^{−4} | 5.762 × 10^{−4} | 1.448 × 10^{−4} |
| 10^{−4} | 1.437 × 10^{−8} | 2.010 × 10^{−5} | 2.838 × 10^{−5} | 4.031 × 10^{−5} | 1.086 × 10^{−5} |
| 10^{−6} | 1.437 × 10^{−11} | 1.370 × 10^{−7} | 1.944 × 10^{−7} | 2.512 × 10^{−7} | 7.238 × 10^{−8} |

Table 5: Quantitative uniform control-noise tolerance bounds under sharp readout (η= 0, d = 4, M = 4; verify_06 [6.4]). For A = 5, the golden-angle explicit guarantee (8.31) (Ω(ε^{3/2})) is paired with its matched A=5 Haar upper bound; for A=10 (ℐ^{sym,SU(4)}), p_{crit}(ε) tracks the sharp Θ(ε/ log(1/ε)) scale bounded above by p_{Haar} and p_{ub} (8.25). Adversarial challenge tests (90/90 candidates at ε ∈{10^{−1}, 10^{−2}, 10^{−3}}, including extreme spread ∆_{σ}= 401) confirm 100% strict detection at p = p^{gold}_{lb}.

Remark 8.10 (Readout Noise vs. Accumulated Control Noise: The Logarithmic Penalty). Comparing Theorems 8.1 and 8.8 exposes an exact structural hierarchy between the two noise mechanisms:

• Single-step readout blur η (p = 0): Every detecting word pays the readout contraction (1−η)

once, giving exact tolerance η_{crit}(ε)= (dε)/(1+dε) ∼dε (linear in ε, surviving floor ε_{readout}(η)=

$$
\tfrac{\eta}{d(1-\eta)}\big).
$$

• Per-gate control depolarization p (η= 0): Navigating ℂP^{d−1} to within Fubini–Study angle

Θ(√ε) of an arbitrary candidate’s ground eigenvector requires at least Ω(log(1/ε)) control steps, so each detecting word pays (1−p) repeatedly, tightening the uniform noise tolerance by a sharp logarithmic factor to p_{crit}(ε) ≍ (ε)/(log(1/ε)) (surviving floor ε_{ctrl}(p) ≍p log(1/p)).

• Scope boundary: While Theorem 8.8(c) determines the exact small-margin asymptotic order

Θ(∆ε_{η}/ log(1/∆ε_{η})) for our symmetric Gaussian-rational instruments, the spectral gap γ_{S}> 0 from [13, 10] is non-effective, leaving an explicit numerical lower constant for γ_{S} (and an effective inverse-free Ω(ε/ log(1/ε)) guarantee under sharp/reset readout) as a sharply isolated open problem (Section 10, OP5).
