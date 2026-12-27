<!-- Source PDF page 77 -->

## 8.5 Partially Dephased Readout Updates: Fixed-Dephasing Collapse and the Exact Joint Scaling Crossover λ = λ(ε)

Section 8.4 established a sharp dichotomy between two extreme same-POVM readout updates at 0 < η < 1: the completely coherent Lüders update (ℐ_{p,η}^{Lud}) achieves p^{Lud}_{crit}(ε; η) = Θ(ε), whereas the completely dephased classical-confusion update (ℐ_{p,η}^{conf}) falls back to p^{conf}_{crit}(ε; η)= Θ(ε/ log(1/ε)). We now settle the natural stability and phase-transition question: does any fixed nonzero readout dephasing λ > 0 already restore the logarithmic control-noise penalty, and how fast must λ = λ(ε) vanish as ε ↓0 to retain the coherent linear advantage?

Fix d ≥2, readout blur 0 < η< 1, a finite unitary control alphabet 𝒰 (A := |𝒰|) with fixed positive weights {p_{u}}_{u∈𝒰} and q> 0 obeying ∑_{u∈𝒰}p_{u}+q= 1, and per-control depolarization p ∈

[0, 1]. Maintain the exact depolarized control branches Φ^{(}_{u}^{p)}(ρ) = p_{u}(𝒟_{p}∘𝒱_{u})(ρ) of (8.32), and

for λ∈[0, 1] define the partially dephased readout instrument ℐ_{p,η,λ}={Φ^{(}_{u}^{p)}}_{u∈𝒰}∪{Φ_{m}^{(η,λ}_{j}^{)}}^{d}_{j=1} by convexly mixing the Lüders and classical-confusion readout branches of (8.33):

$$
\Phi_{m_j}^{(\eta,\lambda)}(\rho):=(1-\lambda)\,\Psi_{m_j}^{(\eta)}(\rho)+\lambda\,\Phi_{m_j}^{(\eta),\mathrm{conf}}(\rho)=(1-\lambda)\,qF_j^{1/2}\rho F_j^{1/2}+\lambda\,q\left(\alpha P_j\rho P_j+\beta\sum_{l\ne j}P_l\rho P_l\right),\tag{8.50}
$$

where α = 1 −(d−1)/(d)η> β= (η)/(d) > 0 and ρ :=√α/β=√(d−(d−1)η)/(η) > 1. Let ∆(X) :=∑^{d}_{l=1}P_{l}XP_{l} denote full computational-basis dephasing, and define the unital, trace-preserving, self-adjoint

<!-- Source PDF page 78 -->

partial dephasing channel

```text
𝒵_{λ}(X) := (1 −λ) X+ λ ∆(X) (λ ∈[0, 1]). (8.51)
```

As in (8.18), write p_{crit}(ε; η, λ) for the uniform control-noise tolerance of ℐ_{p,η,λ} over 𝒮_{−}(ε) across all arbitrarily interleaved finite words w∈(𝒰∪ℳ)^{∗}, so that ℐ_{p,η,0}= ℐ_{p,η}^{Lud} and ℐ_{p,η,1}= ℐ_{p,η}^{conf}.

We first collect the exact algebraic factorization, closed-cone monotonicity, first-readout dephasing bound, and mixed-update infidelity contraction governing ℐ_{p,η,λ}.

Lemma 8.17 (Factorization, Cone Monotonicity, First-Readout Bound, and Mixed-Update Contraction). Let d≥2, 0<η<1, ρ=√α/β>1, λ∈[0, 1], and let 𝒰 be any finite unitary control alphabet on ℂ^{d}.

(a) Exact CP factorization, commutation, and identical one-step POVM: Each Φ_{m}^{(η,λ}_{j}^{)} admits

the (d + 1)-Kraus decomposition

$$
K_{j,0}^{(\eta,\lambda)}:=\sqrt{q(1-\lambda)}\,F_j^{1/2},\qquad K_{j,j}^{(\eta,\lambda)}:=\sqrt{q\lambda\alpha}\,P_j,\qquad K_{j,l}^{(\eta,\lambda)}:=\sqrt{q\lambda\beta}\,P_l\quad(l\ne j),
$$

is self-adjoint (Φ_{m}^{(η,λ}_{j}^{)†} = Φ_{m}^{(η,λ}_{j}^{)}), and shares the exact λ-independent one-step POVM

Φ_{m}^{(η,λ}_{j}^{)†}(I_{d}) = qF_{j} and trace-preservation identity ∑_{u}Φ_{u}^{(p)†}(I_{d})+∑_{j}Φ_{m}^{(η,λ}_{j}^{)†}(I_{d}) = I_{d}. Moreover, 𝒵_{λ} commutes with every diagonal congruence X→→DXD:

$$
\Phi_{m_j}^{(\eta,\lambda)\dagger}(E)=q\,\mathcal Z_\lambda(F_j^{1/2}EF_j^{1/2})=q\,F_j^{1/2}\,\mathcal Z_\lambda(E)\,F_j^{1/2}\qquad\forall E\in M_d(\mathbb C).\tag{8.52}
$$

For k ≥ 1 consecutive identical readouts m^{k}_{j}, setting D_{j,k} := P_{j} +ρ^{−k}(I_{d}−P_{j}) and Λ_{k}:= 1 −(1 −λ)^{k}∈[0, 1] (obeying Λ_{k}≤kλ),

$$
\Phi_{m_j^k}^{(\eta,\lambda)\dagger}(E)=(q\alpha)^k\mathcal Z_{\Lambda_k}(D_{j,k}ED_{j,k}),\qquad\Phi_{m_j^k}^{(\eta,\lambda)\dagger}(I_d)=q^k F_j^k=q^k(\alpha^kP_j+\beta^k(I_d-P_j)),\tag{8.53}
$$

so every diagonal effect (in particular $E_{um_j^k}^{(p,\eta,\lambda)}$) is independent of λ, and every finite word

effect E_{w}^{(p,η,λ)} is strictly positive definite (E_{w}^{(p,η,λ)}> 0).

(b) Exact closed-cone monotonicity in λ: For every finite alphabet 𝒰, every p∈[0, 1], every

0 ≤η< 1, and all 0 ≤λ_{1}≤λ_{2}≤1,

```text
\overline{C_{eff}} (ℐ_{p,}^{reset}_{0} ) = \overline{C_{eff}} (ℐ_{p,η}^{conf}) = \overline{C_{eff}} (ℐ_{p,η,1})
⊆ \overline{C_{eff}} (ℐ_{p,η,λ2}) ⊆ \overline{C_{eff}} (ℐ_{p,η,λ1}) ⊆ \overline{C_{eff}} (ℐ_{p,η,0}) = \overline{C_{eff}} (ℐ_{p,η}^{Lud}). (8.54)
```

Consequently, p_{crit}(ε; η, λ) is non-increasing in λ ∈ [0, 1] and satisfies, for all ε > 0, η∈[0, 1), and λ ∈[0, 1],

```text
p^{reset}_{crit} (ε; 0) = p^{conf}_{crit}(ε; η) ≤ p_{crit}(ε; η, λ) ≤ p^{Lud}_{crit}(ε; η) ≤ (dε)/(1 + dε). (8.55)
```

(c) First-readout dephasing inequality and prefix-cap necessity: For every normalized positive

operator R ∈𝒟(ℂ^{d}), every unit vector |ϕ⟩∈ℂ^{d}, and every λ ∈[0, 1],

$$
\langle\phi|\mathcal Z_\lambda(R)|\phi\rangle\le1-\lambda\left(1-\max_{1\le l\le d}|\langle e_l|\phi\rangle|^2\right).\tag{8.56}
$$

For any legal word containing at least one readout, decomposed uniquely at its first readout in chronological order as w = u m_{j} w^{′} (u ∈𝒰^{n}, n ≥ 0, m_{j} ∈ℳ, w^{′} ∈ (𝒰∪ℳ)^{∗}), the normalized effect is

```text
( ) 1/2 (p,η,λ) 1/2
Ê_{w}^{(p,η,λ)} = (1−p)^{n}V_{u}^{∗}𝒵_{λ}(R) V_{u}+ 1−(1−p)^{nId}, R := (F_{j} E_{w′} F_{j})/(_{tr}(_{F}1/2_{E}(p,η,λ)_{F}1/2)) ∈𝒟(ℂ^{d}).
^{d } j w^{′} j
(8.57)
```

<!-- Source PDF page 79 -->

Consequently, for any ε > 0, p ∈ (0, 1), λ ∈ (0, 1], and canonical witness σ_{ψ}(ε), strict

detection tr(σ_{ψ}(ε) Ê_{w}^{(p,η,λ)}) < 0 necessitates both

$$
n<n_{\max}(p,\varepsilon):=\frac{\log(1+d\varepsilon)}{\log\!\left(\frac1{1-p}\right)}
\qquad \text{and} \qquad
r_u(\psi):=\min_{1\le l\le d}\bigl(1-|\langle V_u^*e_l\mid\psi\rangle|^2\bigr)<\frac1\lambda r_n(p,\varepsilon,0),\tag{8.58}
$$

where r_{n}(p, ε, 0) := (d−1)/(d)(1 −(1)/((1−p)^{n}(1+dε)))_{+} is the sharp-readout cap radius (8.23).

(d) Mixed-update filtering infidelity bound and outer-block detection criterion: Let E ∈

Herm_{+}(ℂ^{d}) \ {0}, |ϕ⟩∈ ℂ^{d} be a unit vector with c^{2} := |⟨e_{1}|ϕ⟩|^{2} ∈ (0, 1), D_{k} := D_{1,k}, |ϕ^{′}⟩:= D_{k}|ϕ⟩/‖D_{k}ϕ‖ with c^{′2}:= |⟨e_{1}|ϕ^{′}⟩|^{2}, and δ_{Lud}:= δ(D_{k}ED_{k}, [ϕ^{′}]). Then unconditionally

```text
1 −⟨ϕ^{′}|∆(D̂_{k}ED_{k})|ϕ^{′}⟩≤ 3(1 −c^{′2}) + 2 δ_{Lud},
δ(Φ_{m}^{(η,λ}_{k1}^{)†}(E),[ϕ^{′}]) ≤ (1 + Λ_{k}) δ_{Lud} + 3 Λ_{k} (1 −c^{′2}) ≤ 2 δ_{Lud} + 3kλ (1 −c^{′2}). (8.59)
```

Furthermore, for every σ∈𝒮_{−}(ε) with ground eigenvector |ψ_{0}⟩, every E_{0}∈Herm_{+}(ℂ^{d})\{0} with δ_{0}:= δ(E_{0}, [V_{w}(0)ψ_{0}]) < (1)/(d), and every control block w^{(0)}∈𝒰^{L} (L ≥0),

```text
tr(σΦ^{(}_{w}̂^{p}_{(0)}^{)†}(E_{0})) ≤ (1)/(d)[1 −(1 −p)^{L}(1 + dε)(1 −dδ_{0})]. (8.60)
```

Proof. (a) Summing K_{j,a}^{(η,λ)∗}K_{j,a}^{(η,λ)} over a ∈{0, 1, . . . , d} yields q(1−λ)F_{j}+qλ(αP_{j}+β(I_{d}−P_{j})) =

qF_{j}. Since F_{j}^{1/2} = √αP_{j}+√β∑_{l≠j}P_{l} is diagonal in {|e_{l}⟩}, for every E ∈ M_{d}(ℂ) we have

F_{j}^{1/2}∆(E)F_{j}^{1/2}= ∆(F_{j}^{1/2}EF_{j}^{1/2}) = αP_{j}EP_{j} +β∑_{l≠j}P_{l}EP_{l}, proving (8.52) and self-adjointness. Iterating (8.52) k times using 𝒵_{λ} ∘𝒵_{λ}′= 𝒵_{1−(1−λ)(1−λ}′_{)} gives (8.53) (and Bernoulli’s inequality

yields Λ_{k}= 1−(1−λ)^{k}≤kλ). Since 0 < η< 1 ensures α, β> 0, both Φ^{(}_{u}^{p)†} and Φ_{m}^{(η,λ}_{j}^{)†} preserve

strict positive definiteness; induction from E_{ε}= I_{d}> 0 gives E_{w}^{(p,η,λ)}> 0 for every w.

(b) At η= 0, F_{j}= P_{j}, so all Φ^{(0}_{mj}^{,λ)}= qP_{j}(·)P_{j} coincide and (8.54) reduces to Theorem 8.12(a). Now fix 0 < η < 1 and 0 ≤ λ_{1} ≤ λ_{2} ≤ 1 (if λ_{1} = 1, then λ_{2} = 1). For λ_{1} < 1, set s := (1−λ_{2})/(1−λ_{1}) ∈[0, 1] so 1 −s = (λ_{2}−λ_{1})/(1−λ_{1}) ∈[0, 1]; direct algebra yields

```text
Φ_{m}^{(η,λ}_{j}^{2)†}(E) = s Φ_{m}^{(η,λ}_{j}^{1)†}(E) + (1 −s)qα P_{j}EP_{j}+ (1 −s)qβ∑P_{l}EP_{l}.
l≠j
```

For every l ∈{1, . . . , d}, (8.53) gives the rescaled superoperator $\mathcal S_{l,k}(E):=(q\alpha)^{-k}\Phi_{m_l^k}^{(\eta,\lambda_1)\dagger}(E)=$

D_{l,k}𝒵_{1−(1−λ1)}k(E)D_{l,k}: its (l, l) entry is E_{ll}, every other diagonal entry (a, a) (a ≠ l) is ρ^{−2k}E_{aa} →0, and every off-diagonal entry (a, b) (a≠b) has modulus ≤(1 −λ_{1})^{k}ρ^{−k}|E_{ab}|≤ ρ^{−k}|E_{ab}| → 0 as k →∞ (since ρ > 1). Thus 𝒮_{l,k} → P_{l}(·)P_{l} in superoperator norm as k →∞. Replacing each measurement letter m_{j} in any finite word w of ℐ_{p,η,λ2} by 𝒯_{j,k} :=

s Φ_{m}^{(η,λ}_{j}^{1)†}+(1−s)qα 𝒮_{j,k} +(1−s)qβ∑_{l≠j}𝒮_{l,k} and expanding multilinearily yields a finite nonnegative linear combination of rescaled legal word effects of ℐ_{p,η,λ1} (hence in C_{eﬀ}(ℐ_{p,η,λ1}))

converging to E_{w}^{(p,η,λ2)} as k →∞. Thus E_{w}^{(p,η,λ2)} ∈ \overline{C_{eff}} (ℐ_{p,η,λ1}) for every w, proving (8.54). By duality, K̃_{q}^{rec}(ℐ_{p,η}^{Lud}) ⊆ K̃_{q}^{rec}(ℐ_{p,η,λ1}) ⊆ K̃_{q}^{rec}(ℐ_{p,η,λ2}) ⊆ K̃_{q}^{rec}(ℐ_{p,η}^{conf}), giving monotonicity of p_{crit}(ε; η, λ) and (8.55) via Theorems 8.11(b) and 8.14(a).

(c) For any R ∈𝒟(ℂ^{d}), ‖R‖_{op}≤tr R = 1 gives ⟨ϕ|R|ϕ⟩≤1, while R_{ll}≥0 and ∑^{d}_{l=1}R_{ll}= 1 give ⟨ϕ|∆(R)|ϕ⟩ = ∑^{d}_{l=1}R_{ll}|⟨e_{l}|ϕ⟩|^{2} ≤ max_{1≤l≤d} |⟨e_{l}|ϕ⟩|^{2}. Taking the (1 −λ, λ) convex combination yields (8.56). For w = um_{j}w^{′} (u ∈𝒰^{n}, n ≥ 0), our chronological word convention gives E_{w}^{(p,η,λ)} = Φ_{u}^{(p)†}(Φ_{m}^{(η,λ}_{j}^{)†}(E_{w}^{(p,η,λ}_{′}^{)})). By (a), E_{w}^{(p,η,λ}_{′}^{)} > 0 and F_{j}^{1/2} > 0, so R ∈

<!-- Source PDF page 80 -->

𝒟(ℂ^{d}) in (8.57) is strictly positive definite, tr(𝒵_{λ}(R)) = tr R = 1, and applying Φ^{(}_{u}^{p)†}(X) = (∏^{n}_{i=1}p_{ui})[(1−p)^{n}V_{u}^{∗}XV_{u}+(1−(1−p)^{n}) tr(X)(I_{d})/(d)] yields (8.57) after normalizing by tr E_{w}^{(p,η,λ)}=

(∏^{n}_{i=1}p_{ui})q tr(F^{ 1}_{j}^{/2}E_{w}^{(p,η,λ}_{′}^{)}F_{j}^{1/2}) > 0 (including n = 0, where V_{ε}= I_{d}).

Now write σ_{ψ}(ε) = (1+ε)/(d−1)I_{d} −(1+dε)/(d−1)|ψ⟩⟨ψ|. Detection tr(σ_{ψ}(ε) ̂E_{w}^{(p,η,λ)}) < 0 is equivalent to

```text
⟨ψ|Ê_{w}^{(p,η,λ)}|ψ⟩ > (1 + ε)/(1 + dε) = (1)/(d)+(d −1)/(d(1 + dε)).
```

Applying (8.56) with |ϕ⟩:=V_{u}|ψ⟩ (so 1 −max_{l} |⟨e_{l}|ϕ⟩|^{2} =min_{l}(1 −|⟨V_{u}^{∗}e_{l}|ψ⟩|^{2})=r_{u}(ψ)≥0) in (8.57) yields

```text
⟨ψ|Ê_{w}^{(p,η,λ)}|ψ⟩≤ (1 −p)^{n}(1 −λ r_{u}(ψ))+(1 −(1 −p)^{n})/(d) = (1)/(d)+ (1 −p)^{n}((d −1)/(d)−λ r_{u}(ψ)).
```

Hence detection forces (1 −p)^{n}((d−1)/(d)−λr_{u}(ψ)) > (d−1)/(d(1+dε)), i.e. λr_{u}(ψ) < (d−1)/(d)(1 −(1)/((1−p)^{n}(1+dε))). Because λr_{u}(ψ) ≥0, the right-hand side must be strictly positive, forcing (1 −p)^{n}(1 + dε) > 1 (equivalently n < n_{max}(p, ε)) and r_{u}(ψ) < (1)/(λ)r_{n}(p, ε, 0), proving (8.58).

(d) Write Ê_{Lud} :=D̂_{k}ED_{k} =∑_{i}w_{i}|χ_{i}⟩⟨χ_{i}| (w_{i} ≥0, ∑_{i}w_{i} =1, ‖χ_{i}‖=1) and decompose |χ_{i}⟩=e^{iθi}cos ϑ_{i} |ϕ^{′}⟩+ sin ϑ_{i} |u_{i}⟩ with ϑ_{i} ∈[0, π/2], |u_{i}⟩⊥|ϕ^{′}⟩, ‖u_{i}‖=1, and ∑_{i}w_{i} sin^{2} ϑ_{i} = δ_{Lud}. Writing |e_{1}⟩ = ⟨ϕ^{′}|e_{1}⟩|ϕ^{′}⟩+ |e_{1,⊥}⟩ with ‖e_{1,⊥}‖ = √1 −c^{′2} =: s^{′}, Cauchy–Schwarz gives |⟨e_{1}|u_{i}⟩| = |⟨e_{1,⊥}|u_{i}⟩| ≤ s^{′}. By the triangle inequality and AM–GM (2(s^{′}cos ϑ_{i})(c^{′}sin ϑ_{i}) ≤

$$
\begin{aligned}&s^{\prime2}\cos^2\vartheta_i+c^{\prime2}\sin^2\vartheta_i),\\|\langle e_1|\chi_i\rangle|^2&\ge(c'\cos\vartheta_i-\sin\vartheta_i|\langle e_1|u_i\rangle|)^2\ge c^{\prime2}\cos^2\vartheta_i-2c's'\cos\vartheta_i\sin\vartheta_i\\&\ge(c^{\prime2}-s^{\prime2})\cos^2\vartheta_i-c^{\prime2}\sin^2\vartheta_i=1-2s^{\prime2}-(2-3s^{\prime2})\sin^2\vartheta_i\ge1-2s^{\prime2}-2\sin^2\vartheta_i.\end{aligned}
$$

Summing against w_{i} yields ⟨e_{1}|Ê_{Lud}|e_{1}⟩≥1 −2s^{′2}−2δ_{Lud}, whence

```text
⟨ϕ^{′}|∆( Ê_{Lud})|ϕ^{′}⟩≥ c^{′2}⟨e_{1}|Ê_{Lud}|e_{1}⟩≥ (1 −s^{′2})(1 −2s^{′2}−2δ_{Lud})
= 1 −3s^{′2}+ 2s^{′4}−2(1 −s^{′2})δ_{Lud} ≥ 1 −3s^{′2}−2δ_{Lud},
```

proving the first bound in (8.59). By (8.53) and trace preservation of 𝒵_{Λk},

$$
\begin{gathered}\widehat{\Phi_{m_1^k}^{(\eta,\lambda)\dagger}}(E)=(1-\Lambda_k)\hat E_{\mathrm{Lud}}+\Lambda_k\Delta(\hat E_{\mathrm{Lud}}),\ \text{so}\\ \delta(\Phi_{m_1^k}^{(\eta,\lambda)\dagger}(E),[\phi'])=(1-\Lambda_k)\delta_{\mathrm{Lud}}+\Lambda_k(1-\langle\phi'|\Delta(\hat E_{\mathrm{Lud}})|\phi'\rangle)\le(1+\Lambda_k)\delta_{\mathrm{Lud}}+3\Lambda_k s^{\prime2}\le2\delta_{\mathrm{Lud}}+3k\lambda s^{\prime2}.\end{gathered}
$$

Finally, for (8.60), let λ_{min}(σ) = −m ≤−ε. By Lemma 8.7(a), σ ≤−m|ψ_{0}⟩⟨ψ_{0}|+(1+

(d −1)m)(I_{d}−|ψ_{0}⟩⟨ψ_{0}|), so tr(σV_{w}^{∗}_{(0)}Ê_{0}V_{w}(0)) ≤−m + (1 + dm)δ_{0}. Since Φ_{w}^{(}̂^{p}_{(0)}^{)†}(E_{0}) = (1 −

p)^{L}V_{w}^{∗}_{(0)}Ê_{0}V_{w}(0)+ (1 −(1 −p)^{L})(I_{d})/(d) and tr σ= 1,

```text
tr(σΦ^{(}_{w}̂^{p}_{(0)}^{)†}(E_{0})) ≤ (1−p)^{L}(−m+(1+dm)δ_{0})+(1 −(1 −p)^{L})/(d) = (1)/(d)[1−(1−p)^{L}(1+dm)(1−dδ_{0})],
```

and m ≥ε, 1 −dδ_{0}> 0 yield (8.60).

Lemma 8.17 immediately yields our fixed-dephasing collapse theorem: any fixed nonzero readout dephasing λ > 0 destroys the coherent Θ(ε) uniform advantage and restores the full logarithmic penalty Θ(ε/ log(1/ε)) with the exact same leading constants as sharp projective readout – even in the regime 0 < λ < 1−ρ^{−1} where witness-specific separation (p_{∗}(σ_{EW}; η, λ) = 1) still survives.

<!-- Source PDF page 81 -->

Theorem 8.18 (Fixed-Dephasing Collapse to Θ(ε/ log(1/ε)) and Witness-vs.-Uniform Separation). Fix d ≥2, 0 < η< 1, and any finite unitary control alphabet 𝒰 on ℂ^{d} with A := |𝒰| ≥2 controls in ℐ_{p,η,λ} (8.50).

(a) Universal non-asymptotic Haar-cap upper bound (arbitrary finite alphabet 𝒰): For any

p ∈(0, 1), ε > 0, λ ∈(0, 1], and integer n ≥0, define the dephasing-inflated cap radius

```text
r̃_{n}(p, ε, λ) := min{1,_{λ }^{1}r_{n}(p, ε, 0)}, r̃_{0}(ε, λ) := min{1, ((d −1)ε)/(λ(1 + dε))}, (8.61)
```

and set N_{max} := ⌈n_{max}(p, ε)⌉−1 ≥ 0. Accounting for pure-control words, zero-control prefixes (n=0), and all arbitrarily interleaved suffixes w^{′}∈(𝒰∪ℳ)^{∗}, the Haar fraction of canonical witnesses σ_{ψ}(ε) surviving all infinitely many words of ℐ_{p,η,λ} obeys

```text
({ }) N∑max
µ_{Haar} [ψ] ∈ℂP^{d−1}: σ_{ψ}(ε) ∈K̃_{q}^{rec}(ℐ_{p,η,λ}) ≥ 1 − d A^{n}r̃_{n}(p, ε, λ)^{d−1}. (8.62)
n=0
```

Whenever d ̃r_{0}(ε, λ)^{d−1} <1, the equation ∑^{N}_{n=0}^{max}d A^{n}r̃_{n}(p, ε, λ)^{d−1} =1 has a unique root p_{Haar}(ε; λ) ∈(0, 1) with p_{crit}(ε; η, λ) ≤min{(dε)/(1+dε), p_{Haar}(ε; λ)}. Moreover, whenever

```text
L_{Haar}(ε, λ) := ((d −1) log 1/r̃_{0}(ε, λ) −log (dA)/(A−1))/(log A)( ) ( ) > 0
```

(equivalently ((d−1)ε)/(λ(1+dε)) < ((A−1)/(dA))^{1/(d−1)}), we have the explicit closed-form bound

```text
p_{crit}(ε; η, λ) ≤ min{(dε)/(1 + dε), p_{Haar}(ε; λ)},
p_{Haar}(ε; λ) < 1 −(1 + dε)^{−1/LHaar(ε,λ)} < ((log A)log(1 + dε))/(( ) ( )). (8.63)
(d −1) log (λ(1+dε))/((d−1)ε) −log (dA)/(A−1)
```

(b) Zero-threshold collapse for every fixed λ ∈(0, 1] (separating upper vs. lower hypotheses):

(i) Arbitrary finite alphabet 𝒰 (A ≥2): For every fixed λ ∈(0, 1], every 0 < η< 1, and every finite alphabet 𝒰,

```text
p_{crit}(ε; η, λ) ≤ (dlog A)/(d −1)(1 + o(1))(ε)/(log(1/ε)) (ε ↓0), (8.64)
```

while the cone inclusion (8.54) unconditionally transfers p_{crit}(ε; η, λ) ≥ p^{reset}_{crit} (ε; 0) (giving the explicit zero-hidden-constant Ω(ε^{3/2}) lower bound for the inverse-free golden-angle alphabet of Corollary 8.9(b)).

(ii) Matching lower bound under spectral gap γ_{S}> 0: If 𝒰 is symmetric with spectral gap γ_{S}> 0 on L^{2}_{0}(ℂP^{ d−1}) – in particular, for our symmetric Gaussian-rational SU(4) (A = 10, Bourgain–Gamburd [13]) and Sp(2) (A = 8, Benoist–de Saxcé [10]) instruments –  then for every fixed λ ∈(0, 1] and every 0 < η< 1,

$$
\frac{d\,\gamma_S}{d-1}(1-o(1))\frac{\varepsilon}{\log(1/\varepsilon)}\le p_{\mathrm{crit}}(\varepsilon;\eta,\lambda)\le\frac{d\log A}{d-1}(1+o(1))\frac{\varepsilon}{\log(1/\varepsilon)}\qquad(\varepsilon\downarrow0),\tag{8.65}
$$

so p_{crit}(ε; η, λ)≍ (ε)/(log(1/ε)) for every fixed λ>0, whereas λ=0 retains p_{crit}(ε; η, 0)= Θ(ε) (Theorem 8.14). Thus there is no positive fixed dephasing threshold λ_{c}(η) > 0.

<!-- Source PDF page 82 -->

(c) Witness-specific vs. uniform fragility and certified all-word survivor: For every 0≤λ<

1 −ρ^{−1} (i.e. (1 −λ)ρ>1) and every p∈(0, 1), any alphabet with a non-monomial gate still exhibits strict closed-cone separation \overline{C_{eff}} (ℐ_{p,η}^{conf}) ⊊\overline{C_{eff}} (ℐ_{p,η,λ}), and half-SWAP retains

its discontinuous threshold jump p_{∗}(σ_{EW}; η, λ) = 1. Explicitly, on ℐ_{p,η,λ}^{sym,SU(4)} at (p, η, λ) = ((1)/(2),(1)/(2),(1)/(4)) (where λ = (1)/(4) < 1 −\frac{1}{\sqrt{5}} ≈ 0.5528), m_{01}^{2} A_{Z}em_{01} no longer detects ((227)/(29,320) > 0),

while the legal length-7, 2-control word m^{4}_{01}A_{Z}em_{01} (and its 𝒰_{3} twin m^{4}_{10}B_{Z}em_{10}) certifies detection at exact rational normalized pairing −(379)/(264,928) ≈−0.001431 (tr E_{w}≈5.631×10^{−8}, verified identically in Heisenberg and Schrödinger pictures; verify_08 [8.1]). Yet at the exact same fixed λ = (1)/(4) (and down to λ = 0.10), the explicit canonical witness σ_{ψsurv}(10^{−2})

on ℐ_{0}^{sym}_{.015}^{,SU(4)}_{,η,λ} (N_{max} = 2, all 111 prefixes checked exhaustively + analytic n ≥ 3 bound) is certified to survive all infinitely many arbitrarily interleaved words for every 0<η<1 with uniform margin ≥+0.001525 (Haar escape fraction ≥97.15% at λ = (1)/(4) and ≥55.48% at λ = 0.10; Table 8 and verify_08 [8.2]).

Proof. (a) Every pure-control word w∈𝒰^{∗} (including w= ε) satisfies Ê_{w}= (1)/(d)I_{d} and tr(σ_{ψ}(ε) ̂E_{w}) = (1)/(d) >0, detecting no σ_{ψ}(ε). Every word containing a readout decomposes uniquely at its first readout as w = um_{j}w^{′} (u ∈𝒰^{n}, n ≥ 0). By Lemma 8.17(c), no word with n > N_{max} (i.e. n≥n_{max}(p, ε)) detects any σ_{ψ}(ε), while for each 0≤n≤N_{max} and u∈𝒰^{n}, every σ_{ψ}(ε) detected by w= um_{j}w^{′} (across all j∈{1, . . . , d} and all infinitely many suffixes w^{′}∈(𝒰∪ℳ)^{∗}) must lie in the union of the d Fubini–Study balls ∪^{d}_{l=1}B_{FS}(V_{u}^{∗}e_{l}, ̃r_{n}(p, ε, λ)), independent of j and w^{′}. Each ball has exact Haar volume r̃_{n}(p, ε, λ)^{d−1} by Theorem 7.9(b) (including r̃_{n} =1, where the complement hyperplane has Haar measure 0). Taking a union bound over all 0 ≤ n ≤ N_{max}, all |𝒰^{n}| = A^{n} prefixes u (including n = 0, A^{0} = 1), and all l ∈{1, . . . , d} yields (8.62).

Set S(p) := ∑^{∞}_{n=0}dA^{n}r̃_{n}(p, ε, λ)^{d−1}. Each term is continuous and non-increasing on p ∈ (0, 1), with S(p) →d ̃r_{0}(ε, λ)^{d−1} as p ↑1 and S(p) →+∞ as p ↓0. Whenever d ̃r_{0}(ε, λ)^{d−1}< 1, any p with S(p)=1 must have r̃_{n}(p, ε, λ)<1 for every n≥1 (since r̃_{n} =1 for some n≥1 forces S(p) ≥ dA^{n} ≥ dA ≥ 4 > 1), and at least one n ≥ 1 term must be strictly positive (as S(p) = 1 > dr̃_{0}^{d−1}); hence S(p) is strictly decreasing near S(p) = 1, yielding a unique root p_{Haar}(ε; λ)∈(0, 1). Uniform detection over 𝒮_{−}(ε) implies detection of every σ_{ψ}(ε), hence S(p) ≥1 and p ≤p_{Haar}(ε; λ); combining with (8.55) gives the left inequality of (8.63). Bounding r̃_{n}≤r̃_{0} and N_{max}< n_{max}(p, ε) strictly yields

```text
N∑max
1 ≤ d ̃r_{0}(ε, λ)^{d−1} A^{n} = d ̃r_{0}(ε, λ)^{d−1}(A^{Nmax+1} −1)/(A −1) < (dA)/(A −1)A^{nmax(p,ε)} ̃r_{0}(ε, λ)^{d−1},
n=0
```

so n_{max}(p, ε) > L_{Haar}(ε, λ). Whenever L_{Haar}(ε, λ) > 0 (which forces r̃_{0}(ε, λ) = ((d−1)ε)/(λ(1+dε)) < 1), rearranging n_{max}(p, ε) > L_{Haar} and using p < log(1/(1 −p)) gives (8.63).

(b) For fixed λ ∈ (0, 1], as ε ↓ 0 we have log(1 + dε) = dε(1 + O(ε)) and log((λ(1+dε))/((d−1)ε)) = (1 + o(1)) log(1/ε), so (8.63) yields (8.64) for every finite 𝒰 (A ≥2). The lower bound in (i) is immediate from (8.55), and (8.65) follows by combining (8.55) with Theorem 8.8(c) at η =0 (instantiated on ℐ^{sym,SU(4)} and ℐ^{sym,Sp(2)} by Corollary 8.9(a)).

(c) For any non-monomial V_{u} and σ_{c} from the proof of Theorem 8.12(b), (8.53) multiplies the off-diagonal |e_{a}⟩⟨e_{b}| coherence of σ_{c} under m^{k}_{a} by ((1 −λ)ρ)^{k} while keeping diagonals at β^{k}, giving

```text
tr(σ_{c}E_{m}^{(p,η,λ}_{kaum}^{)}_{l}) = p_{u}q^{k+1}β^{k}[(1 −s_{1})/(d)+ s_{1}|ϕ_{b}|^{2}−2s_{1}c|ϕ_{a}||ϕ_{b}|((1 −λ)ρ)^{k}],
```

which becomes strictly negative for large k whenever (1−λ)ρ > 1 (and identically for half-SWAP on w_{k}= m^{k}_{01}A_{Z}em_{01} and its 𝒰_{3} twin w_{k}^{′} = m_{10}^{k} B_{Z}em_{10}, giving p_{AZ}p_{e}q^{k+1}β^{k}[(1−s_{2})/(4)−(288)/(625)s_{2}((1 − λ)ρ)^{k}] < 0 for every p ∈ [0, 1) and hence p_{∗}(σ_{EW}; η, λ) = 1). Exact rational evaluation at

<!-- Source PDF page 83 -->

(p, η, λ) = ((1)/(2),(1)/(2),(1)/(4)) and independent Schrödinger replays are certified in verify_08 [8.1]. For the all-word survivor σ_{ψsurv}(10^{−2}) at p=0.015, n_{max}≈2.5951<3 rules out all n≥3 analytically with tr(σ_{ψsurv}(10^{−2}) Ê_{w})≥ (1.01)/(3)−(1.04)/(3)((1)/(4)+(3)/(4)(0.985)^{3})≈+0.001525 for every j and every suffix w^{′}, while exhaustive evaluation of r_{u}(ψ_{surv}) across all 1 + 10 + 100 = 111 prefixes u ∈∪^{2}_{n=0}𝒰_{10}^{n} (yielding min r_{u}= 0.466667, 0.354667, 0.139787 for n = 0, 1, 2) certifies the strictly positive lower bounds of Table 8 via Lemma 8.17(c) (verify_08 [8.2]).

| ε | (4ε)/(1+4ε) (λ = 0) | pHaar(λ = 1) | pHaar(λ = 0.25) | pHaar(λ = 0.05) | √ pHaar(λ = ε) | pHaar(λ = ε log(1)/(ε)) |
| --- | --- | --- | --- | --- | --- | --- |
| 10^{−2} | 3.846 × 10^{−2} | 5.383 × 10^{−3} | 7.908 × 10^{−3} | 2.681 × 10^{−2} | 1.208 × 10^{−2} | 3.401 × 10^{−2} |
| 10^{−4} | 3.998 × 10^{−4} | 2.838 × 10^{−5} | 3.310 × 10^{−5} | 4.130 × 10^{−5} | 5.534 × 10^{−5} | 1.355 × 10^{−4} |
| 10^{−6} | 4.000 × 10^{−6} | 1.944 × 10^{−7} | 2.146 × 10^{−7} | 2.441 × 10^{−7} | 3.732 × 10^{−7} | 1.057 × 10^{−6} |
| 10^{−8} | 4.000 × 10^{−8} | 1.486 × 10^{−9} | 1.598 × 10^{−9} | 1.755 × 10^{−9} | 2.839 × 10^{−9} | 9.165 × 10^{−9} |

Table 8: Universal Haar-cap upper bounds p_{Haar}(ε; λ) (8.63) vs. the universal linear bound (4ε)/(1+4ε) on ℐ_{p,η,λ}^{sym,SU(4)} (d = 4, A = 10, valid for every 0 < η < 1 and all arbitrarily interleaved words; verify_08 [8.2]). At ε = 10^{−2}, p = 0.015 (N_{max} = 2, 111 prefixes checked), σ_{ψsurv}(10^{−2}) is certified to survive all infinitely many words with uniform margin ≥+0.001525 across λ∈{1.0, 0.5, 0.25, 0.10} (n≤2 lower bounds +0.0448, +0.0213, +0.0095, +0.0024; Haar escape fractions ≥99.96%, 99.64%, 97.15%, 55.48%).

We now push beyond fixed λ and resolve the full joint scaling limit λ=λ(ε). Combining Lemma 8.17(d) with adaptive cap shrinking ζ =ζ(ε, λ) and capped filtering blocks 1≤k_{t} ≤ k_{max}(ζ) closes the exact necessary-and-sufficient threshold for linear tolerance (λ(ε) = O(ε)) and matches the Haar-cap upper bound across the entire intermediate crossover λ/ε→∞ to the exact dimension prefactor (d)/(d−1).

Theorem 8.19 (Exact Joint Scaling Law λ = λ(ε) and Sharp Linear-to-Logarithmic Crossover).

Fix d ≥2, 0 < η< 1, ρ =√(d−(d−1)η)/(η) > 1, δ_{safe}:= (1)/(20(1+ρ)), and ζ_{0}:= (1)/(40(1+ρ)).

(a) Master non-asymptotic mixed-update IFS lower bound with capped adaptive blocks: Let

𝒰 be any finite unitary control alphabet whose closure G = ⟨V_{u}^{∗}⟩ acts transitively on ℂP^{d−1} (no spectral gap or control inverses required). For any cap radius ζ ∈ (0, ζ_{0}], let U_{ζ} := {[ψ] ∈ ℂP^{d−1} : |⟨e_{1}|ψ⟩|^{2} ≥ 1 −ζ} and let 𝒲_{ζ} ⊂𝒰^{∗} be a finite covering set (ℂP^{d−1}=∪_{w∈𝒲ζ}V_{w}^{∗}(U_{ζ})) of maximum length L_{0}(ζ) := max_{w∈𝒲ζ}|w| < ∞. Define

```text
γ(ζ) :=⌈(100(1 + ρ)^{2})/(29ρ)( ζ)⌉∈(0,(5)/(29)), B(ρ; ζ) := ζ((log(1/ζ))/(2 log ρ)+(1)/(2)),
k_{max}(ζ) := (log (4ρ)/((1+ρ)^{2}ζ))/(2 log ρ) ≥1. (8.66)
```

Then for every ε>0, every budget split α_{1}, α_{2}, α_{3}>0 with α_{1} + α_{2} + α_{3}<1, and every λ ∈[0, 1] satisfying

```text
B(ρ; ζ) λ ≤ min{(^{δ}safe)/(6), (1 −γ(ζ))/(3)α_{2}(ε)/(1 + dε)}, (8.67)
```

the uniform control-noise tolerance of ℐ_{p,η,λ} satisfies

```text
{⎪⎪{(d δ_{safe})/(4(d −1)L_{0}(ζ)), (1 −γ(ζ))/(γ(ζ)) (d α_{3})/((d −1)L_{0}(ζ)) (ε)/(1 + dε),}⎪⎪}
p_{crit}(ε; η, λ) ≥ min⎪ ( )_{−1/L0(ζ)} ⎪. (8.68)
⎪{1 − 1 + d(1 −α_{1} −α_{2} −α_{3})ε ⎪}
```

<!-- Source PDF page 84 -->

Moreover, for every p ≥0 obeying the first two bounds in (8.68) and strictly below the third, every σ∈𝒮_{−}(ε) is detected by an explicit interleaved legal word w= w^{(0)}m^{k}_{1}^{0}w^{(1)} · · · w^{(t0)}m^{r}_{1} with capped adaptive block lengths 1 ≤ k_{t} ≤ k_{max}(ζ), using at most (M + 1)L_{0}(ζ) control steps and total word length at most (M +1)L_{0}(ζ)+Mk_{max}(ζ)+r, where τ_{1} := min{(1)/(4)δ_{safe},α_{1}(ε)/(1+dε)}, M := max{1, ⌈log(δ_{safe}/τ_{1})/ log(1/γ(ζ))⌉}, and

$$
r:=\max\{1,\lceil\log(2(d-1)/\tau_1)/(2\log\rho)\rceil\}.
$$

(b) Exact necessary-and-sufficient scaling for the coherent linear law (arbitrary transitive finite

alphabet): For every transitive finite control alphabet 𝒰 (A ≥2, no spectral gap required) and every fixed 0<η<1, a dephasing schedule λ=λ(ε)∈[0, 1] preserves linear control-noise tolerance as ε ↓0 if and only if λ(ε) = O(ε):

```text
p_{crit}(ε; η, λ(ε)) = Θ(ε) ⇐⇒ λ(ε) = O(ε) (ε ↓0). (8.69)
```

Whenever λ(ε) ≤ Cε (C ≥ 0 arbitrary), detection is achieved with total word length L=O_{d,η,𝒰,C}(log(1/ε)), certifying a polynomial effect-weight lower bound tr E_{w} ≥c_{w} ε^{Cw} (with positive constants c_{w}, C_{w} depending only on d, η, 𝒰, C, the branch weights, and a fixed fractional slack below (8.68)).

(c) Matching two-sided crossover law across λ/ε →∞ and global phase law: For every finite

alphabet 𝒰 (A ≥2) and every fixed 0 < η< 1, uniformly as ε ↓0 and λ/ε →∞ (λ ∈(0, 1]),

```text
p_{crit}(ε; η, λ) ≤ (dlog A)/(d −1)(1 + o(1))(ε)/(log(λ/ε)). (8.70)
```

Conversely, if 𝒰 is symmetric with spectral gap γ_{S}> 0 on L^{2}_{0}(ℂP^{ d−1}) (specifically ℐ_{p,η,λ}^{sym,SU(4)}

[A = 10] and ℐ_{p,η,λ}^{sym,Sp(2)} [A = 8]), then shrinking the cap in (a) as ζ = ζ(ε, λ) ≍

1/[R(log R)^{2}] (R:=λ/ε) matches (8.70) to the exact dimension prefactor (d)/(d−1) uniformly as ε ↓0 and λ/ε →∞:

$$
\frac{d\,\gamma_S}{d-1}(1-o(1))\frac{\varepsilon}{\log(\lambda/\varepsilon)}\le p_{\mathrm{crit}}(\varepsilon;\eta,\lambda)\le\frac{d\log A}{d-1}(1+o(1))\frac{\varepsilon}{\log(\lambda/\varepsilon)},\tag{8.71}
$$

achieved by explicit legal words of total length L = O_{d,η,γS}(log(1/ε)). Combining (b) and (c), there exist constants c_{1}, c_{2}, ε_{0}> 0 (depending only on d, η, 𝒰) such that uniformly over all

$$
\begin{gathered}(\varepsilon,\lambda)\in(0,\varepsilon_0]\times[0,1],\\ c_1\frac{\varepsilon}{1+\log_+(\lambda/\varepsilon)}\le p_{\mathrm{crit}}(\varepsilon;\eta,\lambda)\le c_2\frac{\varepsilon}{1+\log_+(\lambda/\varepsilon)}.\end{gathered}\tag{8.72}
$$

Proof. (a) Compactness of ℂP^{d−1} and transitivity of G guarantee a finite cover 𝒲_{ζ}⊂𝒰^{∗} with

L_{0}(ζ) < ∞. Since ζ≤ζ_{0}= (1)/(40(1+ρ)) < (1)/(1+ρ), we have 1 −ζ> (ρ)/(1+ρ), γ(ζ) ≤γ(ζ_{0}) = (5(1+ρ))/(58ρ) < (5)/(29) (as

ρ > 1), and (4ρ)/((1+ρ)^{2}ζ) > 80, so k_{max}(ζ) ≥1 and 4ρ^{−2kmax(ζ)}≤ ((1+ρ)^{2})/(ρ)ζ.

Fix ε, α_{1}, α_{2}, α_{3}, λ obeying (8.67), and fix p ≥ 0 obeying the first two bounds in (8.68) and strictly below the third. Given any σ ∈𝒮_{−}(ε) with ground eigenvector |ψ_{0}⟩, construct w= w^{(0)}m^{k}_{1}^{0}w^{(1)} · · · w^{(t0)}m_{1}^{r} inductively:

1. Pick w^{(0)}∈𝒲_{ζ} so [ϕ^{′}_{0}] := [V_{w}(0)ψ_{0}] ∈U_{ζ}.

2. For t = 0, . . . , M−1, given [ϕ^{′}_{t}] ∈U_{ζ} with c^{′}_{t}^{2}:= |⟨e_{1}|ϕ_{t}^{′}⟩|^{2}∈[1−ζ, 1] and s^{′}_{t}^{2}:= 1−c^{′}_{t}^{2}∈[0, ζ]:

if s^{′}_{t}^{2}≤ (1)/(2)τ_{1}, stop early at t_{0}:=t. Otherwise x^{′}_{t}:=c^{′}_{t}^{2}/s^{′}_{t}^{2}>ρ, so k_{eq}:=⌊(log x_{t}^{′})/(2 log ρ)+(1)/(2)⌋≥1;

set the capped block length k_{t}:= min{k_{eq}, k_{max}(ζ)} ∈[1, k_{max}(ζ)], pull back [ϕ_{t}] := [D_{k}^{−}_{t}^{1}ϕ^{′}_{t}] (so [D_{kt}ϕ_{t}] = [ϕ^{′}_{t}]), and pick w^{(t+1)} ∈𝒲_{ζ} so [ϕ^{′}_{t+1}] := [V_{w}(t+1)ϕ_{t}] ∈ U_{ζ}. If no early stop occurs, set t_{0}:= M.

<!-- Source PDF page 85 -->

Define E_{t0}:= Φ^{(}_{m}^{η,λ}r_{1}^{)†}(I_{d}) = q^{r}(α^{r}P_{1} +β^{r}(I_{d} −P_{1})) (independent of λ by (8.53)), and inductively

for t = t_{0} −1, . . . , 0 set Ẽ_{t}:= Φ^{(}_{w}^{p}_{(}^{)}_{t}^{†}_{+1)}(E_{t+1}) and $E_t:=\Phi_{m_1^{k_t}}^{(\eta,\lambda)\dagger}(\tilde E_t)$, with E_{w}= Φ^{(}_{w}^{p}_{(0)}^{)†}(E_{0}). Track

δ_{t}:= δ(E_{t}, [ϕ_{t}^{′}]) and δ̃_{t}:= δ( ̃E_{t}, [ϕ_{t}]):

• Base step (t = t_{0}): By choice of r, (d −1)ρ^{−2r}≤ (1)/(2)τ_{1}≤ (1)/(8)δ_{safe}. Thus δ_{t0}≤s^{′}_{t}^{2}_{0}+ (d −1)ρ^{−2r}

satisfies δ_{M} ≤ζ +(1)/(8)δ_{safe}≤ (5)/(8)δ_{safe}< (3)/(4)δ_{safe} when t_{0}= M, and δ_{t0}≤ (1)/(2)τ_{1} +(1)/(2)τ_{1}= τ_{1}≤ (1)/(4)δ_{safe}< (3)/(4)δ_{safe} when t_{0}< M.

• Inductive step (t = t_{0}−1, . . . , 0): Assume δ_{t+1} ≤ (3)/(4)δ_{safe}. The first bound in (8.68) gives

(d−1)/(d)L_{0}(ζ)p ≤ (1)/(4)δ_{safe}, so Lemma 8.13(b) yields δ̃_{t}≤δ_{t+1} +(d−1)/(d)L_{0}(ζ)p ≤δ_{safe}< (1)/(40). We verify both capping cases for k_{t}:

– If k_{t}= k_{eq} (uncapped), then x^{′}_{t}ρ^{−2kt}∈[ρ^{−1}, ρ), so c^{2}_{t} := |⟨e_{1}|ϕ_{t}⟩|^{2}∈[(1)/(1+ρ),(ρ)/(1+ρ)], ‖D_{kt}ϕ_{t}‖^{2}≥

c^{2}_{t} ≥ (1)/(1+ρ), and (8.44) yields κ(c_{t}, k_{t}) = (c^{′}_{t}^{2}s^{′}_{t}^{2})/(c^{2}_{t}(1−c^{2}_{t})) ≤ ((1+ρ)^{2})/(ρ)ζ.

– If k_{t}= k_{max}(ζ) < k_{eq} (capped), then (log x^{′}_{t})/(2 log ρ)+(1)/(2) ≥k_{max}(ζ)+1, whence x_{t}:= x^{′}_{t}ρ^{−2kmax(ζ)}≥

ρ > 1 and c^{2}_{t} = (xt)/(1+xt) ≥ (ρ)/(1+ρ) > (1)/(2) > (1)/(1+ρ). Hence ‖D_{kt}ϕ_{t}‖^{2} ≥ c^{2}_{t} > (1)/(1+ρ) and

$$
\kappa(c_t,k_t)=\frac{\rho^{-2k_{\max}(\zeta)}}{\|D_{k_t}\phi_t\|^4}\le4\rho^{-2k_{\max}(\zeta)}\le\frac{(1+\rho)^2}{\rho}\zeta.
$$

In both cases Lemma 8.13(c) with τ = 1/4 has denominator ≥ (29)/(50) (identical to Theorem 8.14(b)), yielding δ_{t,Lud}:= δ(D_{kt}Ẽ_{t}D_{kt}, [ϕ^{′}_{t}]) ≤ (50)/(29)((1+ρ)^{2})/(ρ)ζδ̃_{t}= (1)/(2)γ(ζ)̃δ_{t}. Moreover, since

k_{t} ≤k_{eq} ≤ (log(1/s_{t}^{′2}))/(2 log ρ)+(1)/(2) and u→→u((log(1/u))/(2 log ρ)+(1)/(2)) is strictly increasing on (0, ζ_{0}]⊂(0, e^{−1}), we have k_{t}s^{′}_{t}^{2}≤B(ρ; ζ). Applying Lemma 8.17(d) (8.59) therefore yields

```text
δ_{t} ≤ 2 δ_{t,Lud} + 3k_{t}λs^{′}_{t}^{2} ≤ γ(ζ) δ̃_{t} + 3B(ρ; ζ)λ ≤ γ(ζ) δ_{t+1} + γ(ζ)(d −1)/(d)L_{0}(ζ)p + 3B(ρ; ζ)λ.
```

By (8.67), 3B(ρ; ζ)λ ≤ (1)/(2)δ_{safe}, so δ_{t} ≤ (5)/(29)δ_{safe}+ (1)/(2)δ_{safe} = (39)/(58)δ_{safe} < (3)/(4)δ_{safe}, preserving the inductive invariant.

Unrolling from t = t_{0} down to t = 0 (covering t_{0}= M, 0 < t_{0}< M, and t_{0}= 0 identically since γ(ζ)^{t0}δ_{t0}≤τ_{1}≤α_{1}(ε)/(1+dε) in every case) yields

```text
δ_{0} ≤ τ_{1} +(γ(ζ))/(1 −γ(ζ))(d −1)/(d)L_{0}(ζ)p +(3)/(1 −γ(ζ))B(ρ; ζ)λ ≤ (α_{1} + α_{2} + α_{3})(ε)/(1 + dε),
```

by (8.67) and the second bound in (8.68). Hence dδ_{0} < (dε)/(1+dε) < 1 and (1 + dε)(1 −dδ_{0}) ≥

1 + d(1 −α_{1}−α_{2}−α_{3})ε>(1 −p)^{−L0(ζ)} ≥(1 −p)^{−|w(0)|}. Lemma 8.17(d) (8.60) then forces tr(σÊ_{w}) < 0. Counting controls and readouts gives the claimed length bounds.

(b) Necessity: If λ(ε)/ε is unbounded along a subsequence ε_{m} ↓ 0, then (8.63) yields p_{crit}(ε_{m}; η, λ(ε_{m})) ≤ O(ε_{m}/ log(λ(ε_{m})/ε_{m})) = o(ε_{m}), refuting Θ(ε). Sufficiency: Suppose λ(ε) ≤ Cε for a fixed constant C ≥ 0 and all small ε. Because B(ρ; ζ) → 0 as ζ ↓ 0, pick a fixed ζ = ζ(C, η) ∈ (0, ζ_{0}] with (29)/(8)B(ρ; ζ)C ≤ (1)/(4) (or ζ = ζ_{0} if C = 0). Taking fixed

(α_{1}, α_{2}, α_{3}) = ((1)/(12),(1)/(2),(1)/(6)), (8.67) holds for all ε ≤ min{(1)/(d), (29)/(24)δ_{safe}} (since (1−γ(ζ))/(3)(1)/(2)(ε)/(1+dε) ≥ (4)/(29)(ε)/(2) ≥ B(ρ; ζ)Cε), and (8.68) yields p_{crit}(ε; η, λ(ε)) ≥c(d, η, 𝒰, C)ε (matching p_{crit}≤ (dε)/(1+dε)). Because ζ, L_{0}(ζ), k_{max}(ζ), and γ(ζ) are fixed, M = O(log(1/ε)) and r= O(log(1/ε)), so total word length is L=O(log(1/ε)) (and tr E_{w}≥c^{L}_{step}=ε^{O(1)} since each step shrinks trace by at most a fixed positive constant).

(c) Set R := λ/ε →∞ and T := log R →∞. The uniform upper bound (8.70) follows directly from (8.63) since log(1+dε) = dε(1+O(ε)) and log((R(1+dε))/(d−1)) = (1+o(1)) log R uniformly as ε ↓ 0, R →∞. For the matching lower bound under spectral gap γ_{S} > 0, set α_{1} = α_{2} = α_{3}:= (1)/(T) (T >3), K := (1+log ρ)/(2 log ρ), y:= (8)/(29RT(1+dε)), z:=y/K, and ζ := (z)/(2 log(1/z)). Once R is large

enough that z< min{e^{−2},ζ_{0} log(1/ζ_{0})} and ε ≤min{(1)/(d), (1)/(2)δ_{safe}}:

<!-- Source PDF page 86 -->

• For t:=log(1/z)≥2, log(1/ζ)=t + log(2t)≤2t, so B(ρ; ζ)≤Kζ log(1/ζ)≤Kz =y ≤

$$
\frac{1-\gamma(\zeta)}3
$$

(1)/(T)(ε)/(λ(1+dε)) and ζ< ζ_{0} (as 2 log log(1/ζ_{0}) < log(1/ζ_{0})), verifying (8.67).

• By Lemma 8.7(b) with sin^{2}ϑ_{0} = ζ (sin^{2}(ϑ_{0}/2) > ζ/4), L_{0}(ζ) ≤⌈((d−1) log(4/ζ))/(γ_{S})⌉ = (d−1)/(γ_{S})(1 +

o(1)) log R uniformly as R →∞, since log(4/ζ) = log R + 2 log log R + O_{η}(1).

• Comparing the three terms in (8.68): the third term equals 1 −(1 + d(1 −3/T)ε)^{−1/L0(ζ)}=

(dγ_{S})/(d−1)(1 −o(1))(ε)/(log R); the first term is (dδ_{safe})/(4(d−1)L_{0}(ζ)) ≫ (dε)/(L_{0}(ζ)) as ε ↓ 0; and in the second term, (α_{3})/(γ(ζ)) =Ω_{ρ}(R log(1/z))→∞ uniformly as R→∞, so the second term exceeds the third by an unbounded factor. Hence the third term is uniquely binding, proving (8.71).

• For word length, log(1/γ(ζ))=(1 + o(1)) log R and log(δ_{safe}/τ_{1})=(1 + o(1)) log(1/ε) (as

T = log(λ/ε) ≤ log(1/ε)), giving M = O_{η}(1 + (log(1/ε))/(log R)), L_{0}(ζ) = O_{d,γS}(log R), k_{max}(ζ) = O_{η}(log R), and r= O_{d,η}(log(1/ε)), so (M+ 1)L_{0}(ζ) + Mk_{max}(ζ) + r= O_{d,η,γS}(log(1/ε)).

Finally, (8.72) follows by combining (8.71) for R≥R_{1} (sufficiently large constant) with (8.55) and (b) at C= R_{1} (via monotonicity p_{crit}(ε; η, λ) ≥p_{crit}(ε; η, R_{1}ε)) for 0 ≤R < R_{1}.

Applying Theorem 8.19 to our explicit two-qubit golden-angle and qubit Gaussian-rational instruments yields zero-hidden-constant linear-with-dephasing guarantees and direct constructive confirmation across every regime of the phase diagram.

Corollary 8.20 (Explicit Golden-Angle Joint Bounds and Constructive Crossover Verification). Fix η= (1)/(2).

(a) Zero-hidden-constant two-qubit golden-angle linear law under dephasing (d = 4, A = 5, ρ =

√5): Taking ζ=ζ_{0}= (1)/(40(1+√5)), L^{gold}_{0} (ζ_{0})=1,218 (Corollary 8.15(a)), k_{max}(ζ_{0})=3, and

(α_{1}, α_{2}, α_{3}) = ((1)/(12),(1)/(2),(1)/(6)) in Theorem 8.19(a) yields B(√5; ζ_{0}) ≈0.027207, γ(ζ_{0}) ≈0.124760, and the explicit zero-hidden-constant guarantee

$$
p^{\mathrm{gold}}_{\mathrm{crit}}(\varepsilon;\tfrac12,\lambda)\ge1-(1+\varepsilon)^{-1/1218}\sim\frac{\varepsilon}{1{,}218}\qquad\forall\,\varepsilon\in(0,0.0051],\ \ \forall\,\lambda\le5.36\,\frac{\varepsilon}{1+4\varepsilon}.\tag{8.73}
$$

In the intermediate regime R := λ/ε →∞, combining L^{gold}_{0} (ζ) = 6⌊(3πφ^{3})/(√5ζ)⌋ with fixed

budget fractions (α_{1}, α_{2}, α_{3}) = ((1)/(12),(1)/(2),(1)/(6)) and ζ ≍ 1/[R log R] (fixed α_{i} suffice for the Ω(·) scale, whereas matching the exact (1 −o(1)) prefactor in Theorem 8.19(c) sets α_{i}= 1/ log R and ζ ≍ 1/[R(log R)^{2}]) upgrades the inverse-free guarantee to p^{gold}_{crit}(ε; η, λ) = Ω(max{ε^{3/2},ε^{3/2}/√λ log(λ/ε)}). Live capped-block (k_{max} = 3) constructive sweeps at linear p = 10^{−2}ε across ε ∈{10^{−2}, 10^{−4}, 10^{−6}, 10^{−8}} confirm 10/10 detections at λ = 0, λ = 0.5ε, and λ = 1.0ε with nearly identical normalized margins tr(σÊ_{w})/ε ≤−0.3642 (n = 3,343 →6,635, L = 3,409 →6,769, log_{10} tr E_{w}≈−3,228 →−6,408; verify_08 [8.3]).

(b) Constructive crossover across all regimes in d = 2 (A = 6 Gaussian-rational, ρ = √3):

Table 9 reports constructive legal words detecting 20/20 target rays (including equatorial and antipodal witnesses) across all six scaling regimes: pure Lüders (λ=0), small linear dephasing (λ = 0.2ε, beating the λ = 1 Haar upper bound by 1.71× at ε = 10^{−8}), large linear dephasing (λ=10ε, rescued by tighter cap covering to beat the λ=1 Haar upper bound by 1.22×), intermediate subpolynomial dephasing (λ = ε log(1/ε), using adaptive cap shrinking to detect at p = 0.55ε/ log log(1/ε) and strictly beat the λ = 1 Haar upper bound by 1.24× at ε=10^{−12}), intermediate polynomial dephasing (λ=√ε), and full classical confusion (λ = 1). On a near-pole target at ε = 10^{−8}, capping k_{t} ≤ 5 cuts total word length from L = 170 to L = 112 and boosts effect weight tr E_{w} by 57.8 orders of magnitude (10^{−162.58}→10^{−104.80}; verify_08 [8.3]).

<!-- Source PDF page 87 -->

Proof. (a) Direct evaluation of (8.66)–(8.68) at d = 4, η = (1)/(2), ρ = √5 gives (1−γ(ζ_{0}))/(6B(√5;ζ_{0})) ≈

5.361685 > 5.36, and for every ε ∈ (0, 0.0051] the third term 1−(1+ε)^{−1/1218} is strictly smaller than both the first term (^{δ}safe)/(3·1218) (ε ≤0.005164) and the second term ( (1−γ(ζ_{0}))/(γ(ζ_{0}))(2)/(9·1218)(ε)/(1+4ε)),

while (1−γ(ζ_{0}))/(6)(ε)/(1+4ε) < (^{δ}safe)/(6) (ε≤0.01899), proving (8.73). For λ/ε→∞, substituting L^{gold}_{0} (ζ)= Θ(ζ^{−1/2}) into Theorem 8.19(a) and taking the maximum with the sharp-readout floor from (8.55) and Corollary 8.9(b) yields the intermediate golden-angle scaling. Part (b) and live constructive evaluations are certified in verify_08 [8.3].

| Scaling Regime | ε | p | p/p^{conf}_{ub} | p/p^{joint}_{ub} | max(tr σÊ)/ε | (n, L) | log_{10} tr Ew |
| --- | --- | --- | --- | --- | --- | --- | --- |
| λ = 0 (Lüders) | 10^{−8} | 3.50 × 10^{−9} | 1.71× | 0.175× | −0.1184 | (65, 188) | −177.2 |
| λ = 0.2ε (lin. small) | 10^{−8} | 3.50 × 10^{−9} | 1.71× | 0.175× | −0.1131 | (65, 188) | −177.2 |
| λ = 10ε (lin. large) | 10^{−8} | 2.50 × 10^{−9} | 1.22× | 0.100× | −0.1045 | (65, 188) | −177.2 |
| λ = ε log(1/ε) √ | 10^{−12} | 1.66 × 10^{−13} | 1.24× | 0.113× | −0.3201 | (72, 174) | −159.9 |
| λ = ε (poly.) | 10^{−6} | 2.90 × 10^{−8} | 0.105× | 0.049× | −0.2818 | (56, 129) | −118.3 |
| λ = 1 (conf.) | 10^{−4} | 1.63 × 10^{−6} | 0.038× | 0.038× | −0.5570 | (8, 29) | −27.1 |

Table 9: Live constructive legal-word verification across all six regimes of the joint (ε, λ) phase diagram on the d=2, A=6 Gaussian-rational instrument at η = (1)/(2) (20/20 targets detected in every row; verify_08 [8.3]). Both linear dephasing schedules (λ = 0.2ε, 10ε) and the intermediate schedule λ = ε log(1/ε) (via adaptive cap shrinking) strictly exceed the universal classical-confusion (λ = 1) Haar upper bound p^{conf}_{ub} while remaining below the matched joint upper bound p^{joint}_{ub} of (8.63).

Remark 8.21 (Shorter vs. Adaptive Filtering Blocks and Complete Dephasing Phase Diagram). Theorems 8.18 and 8.19 settle the role of both dephasing strength and filtering block structure with zero asymptotic gap between sufficient and necessary scales:

(i) No block strategy beats the Haar-cap ceiling: Because Theorem 8.18(a) splits every word

at its first readout and covers arbitrary suffixes w^{′}, no choice of shorter, longer, or adaptive filtering blocks can preserve Θ(ε) tolerance once λ(ε)/ε→∞, nor exceed (d log A)/(d−1)(1 +

```text
o(1))(ε)/(log(λ/ε)).
```

(ii) Capped adaptive blocks vs. uncapped or fixed-k =1 blocks: Capping 1≤k_{t} ≤k_{max}(ζ) in

Theorem 8.19(a) prevents rare near-pole iterates from inflating individual readout blocks to O(log(1/ε)), tightening the worst-case total word-length upper bound from O(log^{2}(1/ε)) to O(log(1/ε)) and certifying a polynomial effect-weight lower bound tr E_{w} ≥c ε^{C} at the stated fixed parameters and uniform noise slack (for constants c, C> 0 depending on d, η, 𝒰, the branch weights, and the cap/regime parameters). The earlier O(log^{2}(1/ε)) uncapped length estimate only yielded a weaker worst-case lower-bound guarantee (exp(−O(log^{2}(1/ε)))); it did not prove that uncapped words must have superpolynomially small weight (although individual near-pole iterates can indeed lose tens of orders of magnitude, as illustrated by the 57.8-order-of-magnitude gain in Corollary 8.20(b)). By contrast, restricting strictly to single-step blocks (k_{t}≡1) removes the log(1/ζ) factor in B(ρ; ζ) (reducing per-step dephasing to 3λζ) but freezes the contraction factor at κ≈ρ^{−2} rather than γ(ζ)=O_{ρ}(ζ)→0, thereby losing the interior-noise suppression that matches the exact (dγ_{S})/(d−1) prefactor in (8.71).

(iii) Complete phase diagram: For fixed 0 < η < 1 and symmetric spectral-gap instruments,

p_{crit}(ε; η, λ) ≍ (ε)/(1+log_{+}(λ/ε)) continuously bridges the coherent linear plateau (λ = O(ε), Θ(ε)),

intermediate sublogarithmic regimes (λ = ε log(1/ε) =⇒ Θ(ε/ log log(1/ε))), intermediate polynomial regimes (λ = ε^{α} =⇒ Θ((1)/(1−α)(ε)/(log(1/ε)))), and the fixed-dephasing / sharp-readout

<!-- Source PDF page 88 -->

floor (λ = Θ(1) =⇒ Θ(ε/ log(1/ε))). The only remaining scaling gap in our concrete two-qubit constructions is the non-effective spectral-gap constant γ_{S}> 0 for Gaussian-rational alphabets versus the explicit Ω(ε^{3/2}/√λ log(λ/ε)) intermediate bound for the inverse-free golden-angle alphabet.
