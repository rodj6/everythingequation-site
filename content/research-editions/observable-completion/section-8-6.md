<!-- Source PDF page 88 -->

## 8.6 Worst-Case Word-Weight Laws and Shared Weight-Budget Comparison Across Same-POVM Updates

Sections 8.4–8.5 established that coherent Lüders back-action tolerates an unbounded factor Ω(log(1/ε)) more control depolarization than classical confusion at the exact same one-step POVM {qF_{j}} (Θ(ε) vs. Θ(ε/ log(1/ε))), with a continuous crossover Θ((ε)/(1+log_{+}(λ/ε))) under partial readout dephasing λ ∈ [0, 1]. However, Remark 8.21(ii) highlights a sharper operational question: if every competing update is restricted to individual legal words meeting the exact same minimum word-effect weight tr E_{w} ≥ W_{min} = ε^{s}, does the coherent Lüders update still tolerate parametrically more control noise than classical confusion, does classical confusion still attain its logarithmic scale under that same budget via finite sharpening words, and how sharply can the critical budget exponent s be pinned down?

Maintain the exact setup of (8.32) and (8.50) for ℐ_{p,η,λ} (d≥2, 0<η<1, α=1 −(d−1)/(d)η> β = (η)/(d) > 0, ρ = √α/β > 1, finite unitary control alphabet 𝒰 with A = |𝒰| ≥ 2, readout alphabet ℳ = {m_{1}, . . . , m_{d}}, total alphabet size B:= A + d, positive branch weights {p_{u}}_{u∈𝒰} and q> 0 obeying ∑_{u∈𝒰}p_{u} + q= 1). Set

```text
p_{min}:= min_{u∈𝒰}p_{u}> 0, p_{max}:= max_{u∈𝒰} p_{u}< 1,
r_{min}:= min{p_{min},qα} > 0, r_{max}:= max{p_{max},qα} < 1,
```

where strict inequality r_{max}< 1 holds automatically from ∑_{u∈𝒰}p_{u} + q= 1 with p_{u}, q> 0 and α < 1. For a fixed instrument ℐ_{p,η,λ} and negativity margin ε> 0, define the worst-case best available detecting word weight

```text
W_{best}(ε, p; η, λ) :=_{σ∈𝒮}inf_{−(ε)w∈(}sup_{𝒰∪ℳ)∗} tr E_{w}^{(p,η,λ)}, (8.74)
tr(σE_{w}^{(p,η,λ)})<0
```

with sup ∅ := 0, where 𝒮_{−}(ε) = {σ ∈ Herm(ℂ^{d}) : tr σ = 1, λ_{min}(σ) ≤−ε}. For any weight budget W_{min}> 0, because control depolarization can vary tr E_{w}^{(p,η,λ)} non-monotonically in p on misaligned measurement suffixes (proved via an explicit negative control in Lemma 8.22(a)), we distinguish two natural weight-constrained tolerance thresholds:

```text
p^{unif}_{crit}(ε; η, λ, W_{min}) := sup{{p_{0}∈[0, 1] : ∀p ∈[0, p_{0}], W_{best}(ε, p}; η, λ) ≥W_{min}},
p^{sup}_{crit}(ε; η, λ, W_{min}) := sup p ∈[0, 1] : W_{best}(ε, p; η, λ) ≥W_{min} , (8.75)
```

with sup ∅:=0, satisfying 0≤p^{unif}_{crit} ≤p_{crit}^{sup} ≤p_{crit}(ε; η, λ) identically. Every lower bound we prove below holds for the stronger uniform-interval threshold p^{unif}_{crit}, and every upper bound holds for the larger threshold p^{sup}_{crit}, so both definitions obey the exact same two-sided laws.

We first establish attainment of both extrema in (8.74), the exact per-letter trace-retention bracket, the aligned filtering-block lower bound, and a universal eigenvalue condition-number law forcing every detecting word to carry at least Ω(log(1/ε)) readouts.

Lemma 8.22 (Attainment, Exact Per-Letter Retention Bracket, and Mandatory Readout Count). Fix d ≥ 2, 0 < η < 1, λ ∈ [0, 1], p ∈ [0, 1], and a finite instrument ℐ_{p,η,λ} with p_{u} > 0, q > 0, ∑_{u∈𝒰}p_{u}+ q = 1. Let n_{c}(w) and n_{m}(w) denote the numbers of control and readout letters in a legal word w∈(𝒰∪ℳ)^{∗} (|w| = n_{c}(w) + n_{m}(w)).

<!-- Source PDF page 89 -->

(a) Exact per-letter trace retention and non-monotonicity control: For every E∈Herm_{+}(ℂ^{d}),

every u ∈𝒰, and every j∈{1, . . . , d},

$$
\operatorname{tr}\big(\Phi_u^{(p)\dagger}(E)\big)=p_u\,\operatorname{tr}(E),\qquad q\beta\,\operatorname{tr}(E)\le\operatorname{tr}\big(\Phi_{m_j}^{(\eta,\lambda)\dagger}(E)\big)=q\,\operatorname{tr}(F_jE)\le q\alpha\,\operatorname{tr}(E),\tag{8.76}
$$

with tr(Φ_{m}^{(η,λ}_{j}^{)†}(I_{d})) = q. Consequently, every legal word w containing n_{m}(w) ≥1 readouts and control letters u_{1}, . . . , u_{nc} obeys the exact two-sided weight bracket

```text
(∏nc ) ( ) (∏nc )
p_{ui} q (qβ)^{nm−1} ≤ tr E_{w}^{(p,η,λ)} ≤ p_{ui} q (qα)^{nm−1} ≤ q r_{max}^{|w|−1}. (8.77)
i=1 i=1
```

Moreover, tr E_{w}^{(p,η,λ)} need not be non-increasing in p: on ℐ_{p,}^{sym}_{1/2}^{,SU(4)}_{,0}, the legal word w =

m_{00}A_{Z}m_{11} obeys tr E_{w}^{(0)}= (243)/(470,596) < (81)/(117,649) = tr E_{w}^{(1)} (exact ratio (4)/(3) > 1; verify_09 [9.1]).

(b) Aligned filtering-block lower bound: Whenever E∈Herm_{+}(ℂ^{d}) \ {0} satisfies δ(E, [ϕ]) ≤

δ_{safe}:= (1)/(20(1+ρ)) for a unit vector |ϕ⟩ with c^{2}:=|⟨e_{1}|ϕ⟩|^{2}≥ (1)/(1+ρ), then for every k≥1 and every λ ∈[0, 1],

```text
tr(Φ_{m}^{(η,λ}_{k1}^{)†}(E)) ≥_{50(1 +}^{29}_{ ρ) }(qα)^{k} tr(E). (8.78)
```

(c) Compactness reduction and exact attainment of W_{best}: Define the compact slice 𝒮_{−}^{=}(ε) :=

{σ̃ ∈Herm(ℂ^{d}):tr ̃σ=1, λ_{min}(̃σ)=−ε}⊂𝒮_{−}(ε). Then the infimum in (8.74) reduces identically to 𝒮_{−}^{=}(ε), the inner supremum is attained as a finite maximum W_{max}(σ) for every detectable σ∈𝒮_{−}(ε), the map σ̃→→W_{max}(̃σ) is lower semicontinuous on 𝒮_{−}^{=}(ε) so the outer infimum is also attained, and W_{best}(ε, p; η, λ) > 0 holds if and only if every σ∈𝒮_{−}(ε) is detected by some finite word (whence lim_{Wmin↓0} p^{unif}_{crit}^{/sup}(ε; η, λ, W_{min}) = p_{crit}(ε; η, λ)).

(d) Universal eigenvalue condition-number law and mandatory readout count: For every legal

word w∈(𝒰 ∪ℳ)^{∗} of ℐ_{p,η,λ}, the spectral condition number R(E_{w}) := λ_{max}(E_{w})/λ_{min}(E_{w}) satisfies

```text
R(E_{w}^{(p,η,λ)}) ≤ ρ^{2 nm(w)}, λ_{max}( ̂E_{w}^{(p,η,λ)}) ≤ (1)/(1 + (d −1)ρ^{−2 nm(w)}) . (8.79)
```

Consequently, every legal word w detecting any canonical witness σ_{ψ}(ε) (tr(σ_{ψ}(ε)E_{w}) < 0)

must contain strictly more than (log(1+1/ε))/(2 log ρ) readout letters:

$$
n_m(w)\ge m_{\min}(\varepsilon,\eta):=\left\lfloor\frac{\log(1+1/\varepsilon)}{2\log\rho}\right\rfloor+1>\frac{\log(1+1/\varepsilon)}{2\log\rho}.\tag{8.80}
$$

Proof. (a) Since 𝒟_{p}, V_{u}^{∗}(·)V_{u}, and 𝒵_{λ} are all trace-preserving, tr(Φ^{(}_{u}^{p)†}(E))=p_{u} tr(E) and by

Lemma 8.17(a), tr(Φ_{m}^{(η,λ}_{j}^{)†}(E)) = q tr(F_{j}^{1/2}EF_{j}^{1/2}) = q tr(F_{j}E); since βI_{d} ≤ F_{j} ≤ αI_{d} and tr(F_{j}) = 1, (8.76) follows. For any word w with n_{m}(w) ≥ 1, split w = w m̃_{j∗}v at its last readout m_{j∗} (v ∈𝒰^{∗}). Then E_{v} = (∏_{u∈v}p_{u})I_{d}, so E_{mj∗v} = (∏_{u∈v}p_{u})qF_{j∗} has exact trace (∏_{u∈v}p_{u})q. Inducting backward through the n_{c}( ̃w) controls and n_{m}(w) −1 remaining readouts

in w̃ via (8.76) gives (8.77). For w=m_{00}A_{Z}m_{11} on ℐ_{p,}^{sym}_{1/2}^{,SU(4)}_{,0}, V_{A}^{∗}_{Z}F_{3}V_{AZ} =F_{3}, so tr E_{w}^{(p)} =

p_{0}q^{2}tr(F_{0}[(1 −p)F_{3} +(p)/(4)I_{4}]) = (4)/(49)((9)/(49))^{2}[(3)/(16)(1 −p) +(1)/(4)p], strictly increasing from (243)/(470,596) at p= 0

to (81)/(117,649) at p = 1.

(b) By (8.53) and trace preservation of 𝒵_{Λk}, $\operatorname{tr}(\Phi_{m_1^k}^{(\eta,\lambda)\dagger}(E))=(q\alpha)^k\operatorname{tr}(D_{1,k}ED_{1,k})$. Ap

plying the denominator lower bound from the proof of Lemma 8.13(c) with τ = 1/4 (exactly as in Theorems 8.14(b) and 8.19(a), using ‖D_{1,k}ϕ‖^{2} ≥ c^{2} ≥ (1)/(1+ρ) and δ ≤ δ_{safe}) yields

tr(D_{1,k}ED_{1,k})/ tr(E) ≥‖D_{1,k}ϕ‖^{2}((1−δ)/(5/4)−(4δ)/(‖D_{1,k}ϕ‖^{2}))≥ (29)/(50(1+ρ)), proving (8.78).

<!-- Source PDF page 90 -->

(c) Given any σ ∈𝒮_{−}(ε) with λ_{min}(σ) = −m ≤−ε, set a := (1+dε)/(1+dm) ∈ (0, 1] and σ̃ :=

a σ + (1 −a)(I_{d})/(d). Then tr ̃σ =1 and λ_{min}(̃σ)=−am +(1−a)/(d) =−ε, so σ̃ ∈𝒮_{−}^{=}(ε); furthermore tr(̃σÊ) = atr(σÊ)+(1−a)/(d) ≥atr(σÊ) for every Ê∈𝒟(ℂ^{d}), so any word detecting σ̃ also detects σ. Hence W_{max}(σ) ≥ W_{max}(̃σ), reducing the outer infimum identically to 𝒮_{−}^{=}(ε) (which is closed and bounded in Herm(ℂ^{d}) since its eigenvalues lie in [−ε, 1 + (d −1)ε] by Lemma 8.7(a), hence compact). If σ has any detecting word w_{0} with tr E_{w0} =W_{0} >0, then every detecting word with tr E_{w} ≥ W_{0} must contain a readout (pure-control words give tr(σÊ_{w}) = (1)/(d) > 0) and obey |w| ≤ 1+⌊log(q/W_{0})/ log(1/r_{max})⌋ by (8.77); there are only finitely many such words, so the inner supremum is attained as a finite maximum W_{max}(σ). For every t ∈ ℝ, {σ̃ ∈𝒮_{−}^{=}(ε) : W_{max}(̃σ) > t} = ∪_{tr Ew>t}{σ̃ ∈𝒮_{−}^{=}(ε) : tr(̃σE_{w}) < 0} is a union of open sets, so W_{max} is lower semicontinuous on compact 𝒮_{−}^{=}(ε) and attains its global minimum W_{best}. In particular, if every σ̃ ∈𝒮_{−}^{=}(ε) is detected, then W_{max}(̃σ) > 0 everywhere on 𝒮_{−}^{=}(ε), forcing W_{best}= min_{𝒮−}=_{(ε)} W_{max}> 0; conversely W_{best}> 0 implies every σ∈𝒮_{−}(ε) is detected. For any

p_{0}<p_{crit}(ε; η, λ), compactness of [0, p_{0}] × 𝒮_{−}^{=}(ε) and continuity of (p, ̃σ)→→(tr E_{w}^{(p)},tr(̃σE_{w}^{(p)})) yield a finite subcover of [0, p_{0}] × 𝒮_{−}^{=}(ε) by open sets {U_{w}}, giving inf_{p∈[0,p0]}W_{best}(ε, p; η, λ) > 0 and thus lim_{Wmin↓0} p^{unif}_{crit}(ε; η, λ, W_{min}) = p_{crit}(ε; η, λ).

(d) We induct on |w| from E_{ε} = I_{d} (R(I_{d}) = 1 = ρ^{0}). For any X > 0 and u ∈𝒰, unitary conjugation preserves eigenvalues and depolarization shrinks the spectral range toward the mean (tr X)/(d), so R(Φ_{u}^{(p)†}(X)) ≤ R(X). For m_{j} ∈ℳ, λ_{max}(F_{j}^{1/2}XF_{j}^{1/2}) ≤ αλ_{max}(X) and

λ_{min}(F_{j}^{1/2}XF_{j}^{1/2}) ≥βλ_{min}(X), while the unital CPTP dephasing channel 𝒵_{λ} obeys λ_{min}(Y ) ≤

⟨v|𝒵_{λ}(Y )|v⟩≤λ_{max}(Y ) for every unit vector |v⟩; hence R(Φ^{(}_{m}^{η,λ}_{j}^{)†}(X)) ≤(α/β)R(X) = ρ^{2}R(X), proving the first bound in (8.79). Writing Ê_{w}’s eigenvalues as µ_{1} ≥· · · ≥ µ_{d} > 0 (∑µ_{i} = 1) gives 1 ≥ µ_{1}(1+(d−1)ρ^{−2nm}), yielding the second bound in (8.79). Finally, detection tr(σ_{ψ}(ε) Ê_{w})<0 is equivalent (Theorem 7.9(a)) to ⟨ψ|Ê_{w}|ψ⟩> (1+ε)/(1+dε) =(1 +((d−1)ε)/(1+ε))^{−1}, which

by (8.79) forces (d −1)ρ^{−2nm(w)}< ((d−1)ε)/(1+ε), i.e. (8.80).

We now prove the matching two-sided worst-case law for W_{best}(ε, p; η, λ): an achievable polynomial lower bound via an adaptive-tail, final-cap-matched refinement of Theorem 8.19 (tracking total word length, λ-uniformity, and simultaneous Ω(ε) normalized separation margins), paired with a four-tier progressive sharpening of the unavoidable polynomial upper bound.

Theorem 8.23 (Two-Sided Worst-Case Law for W_{best}(ε, p; η, λ)). Fix d≥2, 0<η<1, ρ=

$$
\sqrt{\frac{d-(d-1)\eta}{\eta}}
$$

>1, δ_{safe}= (1)/(20(1+ρ)), ζ_{0}= (1)/(40(1+ρ)), and a finite instrument ℐ_{p,η,λ} with p_{u}>0, q>0,

$$
\sum_{u\in\mathcal U}p_u+q=1.
$$

(a) Achievable weight and uniform Ω(ε) margin (adaptive-tail, final-cap-matched compiler):

Under the hypotheses of Theorem 8.19(a) for a cap ζ∈(0, ζ_{0}], budget split α_{1}+α_{2}+α_{3}< 1, and λ ∈[0, 1] obeying (8.67), set τ_{1}:= min{(1)/(4)δ_{safe},α_{1}(ε)/(1+dε)} and

$$
\begin{aligned}M_*&:=\max\left\{1,\left\lceil\frac{\log_+(\frac34\delta_{\mathrm{safe}}/\tau_1)}{\log(1/\gamma(\zeta))}\right\rceil\right\},\\ \zeta_{\mathrm{end}}&:=\frac12\min\left\{\frac34\delta_{\mathrm{safe}},\,\tau_1\,\gamma(\zeta)^{-(M_*-1)}\right\}\ge\frac{15(1+\rho)}{232\rho}\,\zeta.\end{aligned}
$$

Let L_{max}:= max{L_{0}(ζ), L_{0}(ζ_{end})}, and let p^{∗}_{suﬀ}(ε; η, λ) denote the right-hand side of (8.68) with L_{0}(ζ) replaced by L_{max} in the first two arguments and kept as L_{0}(ζ) in the third when M_{∗}≥2 (and replaced by L_{0}(ζ_{end}) when M_{∗}= 1). Then for every fractional slack θ∈(0, 1) and every p ∈[0,(1 −θ)p^{∗}_{suﬀ}(ε; η, λ)], every σ∈𝒮_{−}(ε) is detected by an explicit legal word w of total control length N_{c}≤(M_{∗}−1)L_{0}(ζ) + L_{0}(ζ_{end}) and total readout length

$$
N_m\le N_m^*:=\frac{\log(2(d-1)/\tau_1)}{2\log\rho}+(M_*-1)\left(1+\frac{\log(400/29)}{2\log\rho}\right)+1\tag{8.81}
$$

<!-- Source PDF page 91 -->

achieving simultaneously the uniform normalized separation margin and worst-case weight lower bound

```text
tr(σÊ_{w}^{(p,η,λ)}) ≤−θ (1 −α_{1} −α_{2} −α_{3})(ε)/(1 + dε),
( )M∗−1_{∗}
W_{best}(ε, p; η, λ) ≥ (29)/(50(1 + ρ)) p_{min}^{(M∗−1)L0(ζ)+L0(ζend)}(qα)^{Nm}. (8.82)
```

At λ = 0 (pure coherent Lüders), the same bounds hold with γ(ζ) halved to γ_{Lud}(ζ) := (1)/(2)γ(ζ) and log(400/29) sharpened to log(200/29).

Uniformity across the crossover (λ ∈[0, 1]): If 𝒰 is symmetric with spectral gap γ_{S}> 0 on L_{0}^{2}(ℂP^{ d−1}) (as for ℐ^{sym,SU(4)} and ℐ^{sym,Sp(2)}), define the spectral-gap achievable exponent

```text
s^{∗}_{ach} := (d −1)/(γ_{S})log(_{pmin}^{1} ) + (log 1/(qα))/(2 log ρ)( ). (8.83)
```

Then for every ν > 0 and every fractional slack θ ∈ (0, 1), there exist constants c > 0, ε_{0} > 0, c_{mar} > 0, and c_{p} > 0 completely uniform in λ ∈ [0, 1] (depending only on d, η, 𝒰, {p_{u}}, q, γ_{S}, θ, ν) such that for all ε ∈ (0, ε_{0}], all λ ∈ [0, 1], and all 0 ≤ p ≤ p_{op}(ε; η, λ) – where p_{op}(ε; η, λ) ≥ c_{p}(ε)/(1+log_{+}(λ/ε)) globally and p_{op}(ε; η, λ) = (1 −θ)(dγ_{S})/(d−1)(1 −

o(1))(ε)/(log(λ/ε)) uniformly as λ/ε →∞ – we have

```text
W_{best}(ε, p; η, λ) ≥ c ε^{(1+ν)s∗ach}, (8.84)
```

with simultaneous normalized separation margin tr(σÊ_{w}^{(p,η,λ)}) ≤−c_{mar}ε (and c_{mar}= θ−o(1) as λ/ε →∞).

(b) Unavoidable weight loss (four-tier progressive sharpening): Assume δ_{ε}:= ((d−1)ε)/(1+dε) ≤ (1)/(2) (all

ε > 0 when d = 2; all 0 < ε ≤ (1)/(d−2) when d ≥3). Uniformly over all p ∈[0, 1] and λ ∈[0, 1]:

(i) Tier 1 (Alphabet-by-length counting): Combining Theorem 7.9(b)–(c) with tr E_{w} ≤

qr_{max}^{|w|−1} yields W_{best}(ε, p; η, λ) ≤ (q)/(rmax)((B)/(B−1))^{log(1/rmax)/ log B} δ_{ε}^{slen}, where s_{len} := (d−

```text
1)(log(1/rmax))/(log B).
```

(ii) Tier 2 (Exact Moran–Kraft trace-retention cost counting): Let κ_{∗}>1 be the unique solution to Φ(κ_{∗}) :=∑_{u∈𝒰}p_{u}^{κ∗}+ d(qα)^{κ∗} = 1 (since Φ(1) =1 + q(d −1)(1 −η)>1). Discarding trailing pure-control suffixes and applying exact B-ary tree-leaf conservation yields, with zero logarithmic or +δ loss,

$$
W_{\mathrm{best}}(\varepsilon,p;\eta,\lambda)\le\frac{q}{r_{\min}}\left(\frac{d}{B-1}\right)^{1/\kappa_*}\delta_\varepsilon^{\,s_{\mathrm{cost}}},\qquad s_{\mathrm{cost}}:=\frac{d-1}{\kappa_*},\tag{8.85}
$$

which strictly sharpens Tier 1 (s_{cost}> s_{len}) whenever {p_{u}}_{u∈𝒰} ∪{qα} are not all equal.

(iii) Tier 3 (Tilted cost + mandatory readout + canonicalized reachable effects): Incorporating (8.80) and quotienting exact CP-map commutations (sorted consecutive readouts m_{j1} · · · m_{jk} with j_{1} ≤· · · ≤ j_{k} for all p, λ, commuting two-qubit local pairs q_{B}q_{A} → q_{A}q_{B} for all p, λ, and at p = 0 also inverse cancellations bb^{−1} → ε and diagonal commutations m_{j}z →zm_{j} for z ∈{A^{±}_{Z}^{1}, B_{Z}^{±1}}) via the canonical weighted

transition matrix M(}κ, θ) yields, for every s < s^{Lud}_{low} := sup{(d−1+θ/(2 log ρ))/(κ) : κ > 0, θ≥

$$
0,\ \rho_{\mathrm{PF}}(M(\kappa,\theta))<1\},
$$

W_{best}(ε, p; η, λ) < ε^{s} ∀ sufficiently small ε > 0, (8.86)

<!-- Source PDF page 92 -->

with s^{Lud}_{low} ≥max{s_{tilt}, (log(1/(qα)))/(2 log ρ)}≥s_{cost}, where the commutation-free tilted exponent

```text
s_{tilt} :=_{κ>κ}sup_{∗}[(d −1 + log (1 −_{u}p^{κ}_{u})/d /(2 log ρ))/(κ)( ∑ ) ] + (log 1/(qα))/(2 log ρ)( )
```

already diverges as Θ((1)/(1−η)) as η↑1.

(iv) Tier 4 (Dephased first-readout reachable-effect collapse for λ ∈ (0, 1]): For every λ∈(0, 1] and every p∈[0, 1], let Λ_{ctrl}≤A be the canonicalized control-prefix growth rate forbidding adjacent inverses bb^{−1} and commuting pairs q_{B}q_{A} inside the leading control prefix u (Λ_{ctrl} = 7 on ℐ^{sym,SU(4)}, Λ_{ctrl} = 3+2√2 ≈ 5.8284 on ℐ^{sym,Sp(2)}, Λ_{ctrl}= A −1 on symmetric d = 2 alphabets), and for uniform control weights p_{u}= p_{0} set κ_{ctrl} := (log Λ_{ctrl})/(log(1/p_{0})) < 1 (for general p_{u}, let κ_{ctrl} solve the corresponding Perron– Frobenius equation ρ_{PF}(T_{ctrl}(κ_{ctrl})) = 1). Then uniformly over p ∈[0, 1] and λ ∈(0, 1] with δ_{ε}≤λ min{(1)/(2), ((Λ_{ctrl}−1)/(dΛ_{ctrl}))^{1/(d−1)}},

```text
W_{best}(ε, p; η, λ) ≤ C_{conf}(d, η, 𝒰)((ε)/(λ))^{(d−1)/κctrl} ε^{(log(1/(qα)))/(2 log ρ)}. (8.87)
```

In particular, for every fixed λ ∈(0, 1] (including classical confusion λ = 1) and every p ∈[0, 1] (including p = 0), the unavoidable weight exponent jumps sharply to

```text
s^{conf}_{low} :=^{d}_{κ}^{ −}_{ctrl}^{1} + (log 1/(qα))/(2 log ρ)( ) = (d −1)(log(1/p_{0}))/(log Λ_{ctrl}) + (log 1/(qα))/(2 log ρ)( ). (8.88)
```

Proof. (a) Modify the compiler of Theorem 8.19(a) in two ways: (1) run at most M_{∗}−1 interior filtering steps (t = 0, . . . , M_{∗}−2), stopping early at t_{0} := t whenever s^{′}_{t}^{2} ≤ (1)/(2)η_{t} with local tolerance η_{t} := min{(3)/(4)δ_{safe},τ_{1}γ(ζ)^{−t}}; if no early stop occurs, choose the final control block w^{(M∗−1)}∈𝒲_{ζend} (note that when M_{∗}= 1, t_{0}= 0 immediately and w^{(0)}∈𝒲_{ζend}); and (2) choose

the adaptive tail readout count r(t_{0}) := max{1, ⌈(log(2(d−1)/ηt_{0}))/(2 log ρ)⌉} (where η_{M∗−1}= 2ζ_{end}). Check

that ζ_{end} ≥ (15(1+ρ))/(232ρ)ζ follows directly from minimality of M_{∗}: when M_{∗} ≥2, τ_{1}γ(ζ)^{−(M∗−1)} ≥

(3)/(4)γ(ζ)δ_{safe}= (15(1+ρ))/(116ρ)ζ, and when M_{∗}= 1, η_{0}= τ_{1}≥ (3)/(4)γ(ζ)δ_{safe} likewise. Since η_{t0}≤ (3)/(4)δ_{safe}< (3)/(160)

and 2(d −1) ≥2, we always have (2(d−1))/(ηt_{0}) > 106 > 1, so r(t_{0}) ≤1 +(log(2(d−1)/ηt_{0}))/(2 log ρ).

In every case (t_{0} < M_{∗}−1 and t_{0} = M_{∗}−1), the base step satisfies δ_{t0} ≤ s^{′}_{t}^{2}_{0} +(d− 1)ρ^{−2r(t0)}≤ (1)/(2)η_{t0}+(1)/(2)η_{t0}= η_{t0}≤ (3)/(4)δ_{safe} and γ(ζ)^{t0}δ_{t0}≤τ_{1}. Each inductive step (t = t_{0} −1, . . . , 0) uses |w^{(t+1)}| ≤ L_{max} and obeys the exact contraction of Theorem 8.19(a) (and at λ = 0, Lemma 8.17(d) has Λ_{k}= 0, halving γ(ζ) to γ_{Lud}(ζ) = (1)/(2)γ(ζ)), yielding δ_{0}≤(α_{1} + α_{2} + α_{3})(ε)/(1+dε). For any p ≤(1−θ)p^{∗}_{suﬀ}, concavity of u →→1−(1+x)^{−u/L} on [0, 1] (x := d(1−α_{1}−α_{2}−α_{3})ε > 0) gives 1 −(1 + x)^{−(1−θ)/L}≥(1 −θ)(1 −(1 + x)^{−1/L})≥p, whence (1 −p)^{|w(0)|}≥(1 + x)^{−(1−θ)}. Applying Lemma 8.17(d) (8.60) and the elementary inequality (1+x)^{θ}−1 ≥ (θx)/(1+x) (since f(x) := (1 + x)^{θ}−1 −(θx)/(1+x) has f(0) = 0 and f^{′}(x) = (θ)/((1+x)^{2}) [(1 + x)^{θ+1} −1] > 0 for x > 0) yields the first inequality in (8.82).

For the length and weight bounds, clearly N_{c}≤(M_{∗}−1)L_{0}(ζ) + L_{0}(ζ_{end}), while using the exact algebraic cancellation (4ρ)/((1+ρ)^{2}ζ)· γ(ζ)= (400)/(29) (and (200)/(29) for γ_{Lud}) in k_{max}(ζ) gives, for every

$$
\begin{aligned}&0\le t_0\le M_*-1,\\N_m&=\sum_{t=0}^{t_0-1}k_t+r(t_0)\\&\le t_0\left(1+\frac{\log(1/\gamma(\zeta))+\log(400/29)}{2\log\rho}\right)+1+\frac{\log(2(d-1)/\tau_1)-t_0\log(1/\gamma(\zeta))}{2\log\rho}\le N_m^*,\end{aligned}
$$

<!-- Source PDF page 93 -->

proving (8.81). Combining tr E_{t0}= q^{r(t0)}(α^{r(t0)}+(d−1)β^{r(t0)}) > (qα)^{r(t0)} with Lemma 8.22(a)– (b) across the t_{0}≤M_{∗}−1 filtering blocks and N_{c} control steps yields the second bound in (8.82).

For uniformity across λ ∈[0, 1] under spectral gap γ_{S}> 0, fix ν> 0 and θ∈(0, 1), and pick a sufficiently large threshold constant R_{1}=R_{1}(d, η, γ_{S}, {p_{u}}, q, ν)>e^{3} so that for all R≥R_{1}, using Theorem 8.19(c)’s schedule α_{1}=α_{2}=α_{3}=1/T (T =log R) and ζ ≍1/[R(log R)^{2}], we have log(4/ζ_{end}) ≤ log(4/ζ) + log((232)/(15)) and (M_{∗}−1)L_{0}(ζ) + L_{0}(ζ_{end}) evaluates via the exact

cancellation (M_{∗}−1) log(4/ζ) + log(4/ζ_{end}) = log(8/τ_{1}) + (M_{∗}−1) log(4κ_{ρ}) (κ_{ρ}:= (100(1+ρ)^{2})/(29ρ)):

```text
N_{c} ≤ (d −1)/(γ_{S})[log(8/τ_{1})+(M_{∗}−1) log(4κ_{ρ})]+M_{∗} ≤ (1 +(ν)/(2))^{ d −}_{γS}^{1}log(1/ε)+O_{d,η,γS}(log log(1/ε)),
```

because M_{∗}−1 ≤ (log(1/ε))/(log R_{1})+ O(1) and log(1/τ_{1}) = log(1/ε) + log T + O(1) with T ≤log(1/ε). Simultaneously, N_{m}^{∗} ≤(1+(ν)/(2))(log(1/ε))/(2 log ρ)+O_{d,η}(log log(1/ε)) and (M_{∗}−1) log((50(1+ρ))/(29)) ≤ (ν)/(2)s^{∗}_{ach}log(1/ε)+ O_{ρ}(1) once R_{1} is chosen large enough; note also that L_{0}(ζ_{end}) = (1+o_{R→∞}(1))L_{0}(ζ) even when M_{∗} = 1, preserving the exact matching prefactor (1−θ)(dγ_{S})/(d−1)(1−o(1))(ε)/(log R). For the

linear regime 0 ≤ λ ≤ R_{1}ε, fix ζ_{1} ∈ (0, ζ_{0}] small enough that (29)/(8)B(ρ; ζ_{1})R_{1} ≤ (1)/(4) and both

(L_{0}(ζ_{1}))/(log(1/γ(ζ_{1}))) ≤(1 +(ν)/(2))(d−1)/(γ_{S}) and the readout/block overheads are ≤ (ν)/(2)s_{ach}^{∗}, with fixed (α_{1}, α_{2}, α_{3}) =

((1)/(12),(1)/(2),(1)/(6)). Combining both regimes at their single transition constant R_{1} yields uniform constants c, ε_{0}, c_{mar}, c_{p}> 0 independent of λ ∈[0, 1] satisfying (8.84).

(b) Every detecting word w for a canonical witness σ_{ψ}(ε) contains at least one readout. Truncating w after its last readout produces a measurement-terminated word w_{0}=wm̃_{j} with Ê_{w0}=Ê_{w}, n_{m}(w_{0}) = n_{m}(w), and tr E_{w0}≥tr E_{w}.

• (i) Tier 1: Immediate from Theorem 7.9(b)–(c): taking L = ⌊L_{len}⌋ where (B)/(B−1)B^{Llen} =

δ_{ε}^{−(d−1)} gives N_{B}^{∗}(L)δ_{ε}^{d−1} < 1, so some σ_{ψ}(ε) escapes all |w| ≤ L, forcing every detecting

word to obey |w| ≥L + 1 > L_{len} and tr E_{w}≤qr_{max}^{|w|−1}< qr_{max}^{Llen−1}.

• (ii) Tier 2: For w_{0}=wm̃_{j}, (8.77) gives tr E_{w0}≤q µ( ̃w), where µ( ̃w) := (∏_{u∈w}̃p_{u})(qα)^{nm( ̃w)}.

Fix W ∈(0, q] and t:=W/q∈(0, 1]. Since r_{max}<1, the set of internal nodes ℐ_{t}:={ ̃w∈ (𝒰∪ℳ)^{∗} : µ( ̃w) ≥ t} is a finite rooted subtree of the full B-ary tree with leaf boundary ℱ_{t}:={ ̃wb:w̃∈ℐ_{t}, b∈𝒰∪ℳ,wb̃ ∈ℐ/_{t}} satisfying the exact full B-ary tree identity |ℱ_{t}|= (B −1)|ℐ_{t}|+1. Because ∑_{b∈𝒰∪ℳ}w_{b}^{κ∗}= Φ(κ_{∗}) = 1, induction on |ℐ_{t}| yields the exact conservation law ∑_{v∈ℱt}µ(v)^{κ∗}= 1. Since every leaf v=wb̃ ∈ℱ_{t} satisfies µ(v) ≥t r_{min}, we obtain |ℱ_{t}|≤(t r_{min})^{−κ∗} and hence at most d|ℐ_{t}|= (d)/(B−1)(|ℱ_{t}| −1)< (d)/(B−1)((q)/(r_{min}W))^{κ∗} measurement-terminated words with tr E_{w0}≥W. By Theorem 7.9(a)–(b), their combined detected Haar volume is at most d|ℐ_{t}|δ_{ε}^{d−1}, which is < 1 whenever W > (q)/(^{r}min)((d)/(B−1))^{1/κ∗}δ_{ε}^{(d−1)/κ∗}, proving (8.85). Letting κ_{len}:= (log B)/(log(1/rmax)), we have Φ(κ_{len})≤Br_{max}^{κlen} =1, with strict inequality iff not all weights {p_{u}, qα} are equal, forcing κ_{∗}< κ_{len} and s_{cost}> s_{len}.

• (iii) Tier 3: Every measurement-terminated word w_{0} is equivalent (preserving Ê_{w0}, n_{m}(w_{0}),

and non-decreasing tr E_{w0}) to a canonical word obeying the stated forbidden-transition rules: Φ_{m}^{(η,λ}_{j}^{)†}∘Φ_{m}^{(η,λ}_{l}^{)†} =Φ_{m}^{(η,λ}_{l}^{)†}∘Φ_{m}^{(η,λ}_{j}^{)†} (all p, η, λ), Φ^{(}_{q}^{p}_{B}^{)†}∘Φ_{q}^{(p}_{A}^{)†} =Φ_{q}^{(p}_{A}^{)†}∘Φ_{q}^{(p}_{B}^{)†} (all p, η, λ), and

at p = 0 both bb^{−1} → ε and Φ_{m}^{(η,λ}_{j}^{)†}∘Φ_{z}^{(0)†} = Φ_{z}^{(0)†}∘Φ_{m}^{(η,λ}_{j}^{)†} (z ∈{A^{±}_{Z}^{1}, B_{Z}^{±1}}). Termination ofthis rewriting system is guaranteed by strict descent of the lexicographic tuple

$$
\big(|w_0|,-\sum_{i:\,w_{0,i}\in\mathcal M}i,\ \#\{(i<k):w_{0,i}\in Q_B,w_{0,k}\in Q_A\},\ \#\{(i<k):w_{0,i}=m_j,w_{0,k}=m_l,j>l\}\big)
$$

. For any κ > 0, θ≥0 with ρ_{PF}(M(κ, θ)) < 1, (I−M(κ, θ))^{−1}=∑^{∞}_{ℓ=0}M(κ, θ)^{ℓ} converges; by Markov’s inequality applied to (8.77) and (8.80), the number of canonical measurement-terminated words with tr E_{w0} ≥ W and n_{m}(w_{0}) ≥ m_{min}(ε, η) is at most C(κ, θ)W^{−κ}e^{−θmmin(ε,η)}. Pairing with δ_{ε}^{d−1} gives C^{′}(κ, θ)ε^{d−1+θ/(2 log ρ)−κs} → 0 for every s < (d−1+θ/(2 log ρ))/(κ), proving (8.86). (Without commutations, M(κ, θ) reduces to scalar ∑_{u}p_{u}^{κ}+ d(qα)^{κ}e^{θ}< 1, yielding s_{tilt}.)

<!-- Source PDF page 94 -->

• (iv) Tier 4: Let w = um_{j}w^{′} be any detecting word for σ_{ψ}(ε) at λ ∈ (0, 1] and p ∈

[0, 1]. Deleting any adjacent inverse pair bb^{−1} inside the pure-control prefix u=u_{1}bb^{−1}u_{2}

gives $E_w=p_b p_{b^{-1}}\left[(1-p)^2E_{u_1u_2m_jw'}+(1-(1-p)^2)\frac{\operatorname{tr}E_{u_2m_jw'}}d\left(\prod_{u_1}p_a\right)I_d\right]$ with exact trace p_{b}p_{b}−1 tr E_{u1u2mjw}′ <tr E_{u1u2mjw}′; since tr(σ_{ψ}(ε)I_{d})=1>0, detection is preserved while weight strictly increases. Similarly, commuting q_{B}q_{A} → q_{A}q_{B} inside u preserves E_{w} identically. Thus every σ_{ψ}(ε) detected at weight ≥ W has a detecting word with canonical

prefix u, which by (8.77) and (8.80) must obey ∏^{|}_{i}^{u}_{=1}^{|} p_{ui} ≥ W_{ctrl} := W/[q(qα)^{mmin(ε,η)−1}], and by Lemma 8.17(c) must lie in ∪^{d}_{l=1}B_{FS}(V_{u}^{∗}e_{l}, min{1,(1)/(λ)δ_{ε}}) independent of j and w^{′}.

On ℐ^{sym,SU(4)}, the 3 × 3 transition matrix over {E(2), Q_{A}(4), Q_{B}(4)} is T_{SU(4)} = (^{ 1}2_{2}3^{4}_{0}4^{4}_{3}),

which satisfies T_{SU(4)}(2, 2, 1)^{⊤} =7(2, 2, 1)^{⊤}, yielding the exact prefix bound #{canon. u∈

𝒰_{10}^{n}} ≤ 16 · 7^{n−1} (∀n ≥ 1); on ℐ^{sym,Sp(2)}, T_{Sp(2)} = (^{ 1}2_{2}3^{4}_{0}2^{2}_{1}) has exact positive eigenvector

(1 +√2, 1 +√2, 1)^{⊤} with eigenvalue Λ_{Sp(2)}=3 + 2√2. Summing the d Haar ball volumes (δ_{ε}/λ)^{d−1} over all canonical prefixes with ∏p_{ui} ≥ W_{ctrl} forces W_{ctrl} ≤ C_{0}(δ_{ε}/λ)^{(d−1)/κctrl}; multiplying back by q(qα)^{mmin−1}≤ (1)/(α)((ε)/(1+ε))^{log(1/(qα))/(2 log ρ)} yields (8.87) and (8.88).

| Instrument (η) | log(1/(qα)) 2 log ρ | s_{len} (T1) | scost (T2) | s_{tilt} (T3) | s^{Lud}_{low} (all p) | s^{Lud}_{low} (p = 0) | s^{conf}_{low} (λ > 0) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ℐ^{sym,SU(4)} (η= 0.5) | 1.3449 | 2.4607 | 2.7219 | 2.7743 | 2.9528 | 3.1523 | 5.2077 |
| ℐ^{sym,SU(4)} (η= 0.9) | 7.6648 | 2.8482 | 2.9388 | 7.6648 | 8.3795 | 8.4347 | 11.5275 |
| ℐ^{sym,Sp(2)} (η= 0.5) | 1.6572 | 2.6527 | 2.8122 | 3.0108 | 3.1696 | 3.3155 | 5.3967 |
| d = 2 sym. (A = 6, η= 0.5) | 2.0331 | 0.9358 | 0.9667 | 2.1656 | 2.3480 | 2.3783 | 3.2422 |

Table 10: Four-tier progressive sharpening of the unavoidable weight-loss exponent for W_{best}(ε, p; η, λ) (Theorem 8.23(b), verify_09 [9.2]). Counting by trace-retention cost (T2) strictly beats naive length counting (T1); adding mandatory readout counts n_{m} > (log(1+1/ε))/(2 log ρ) and canonicalized reachable effects (T3) yields a major jump at high blur (η = 0.9) and in d = 2; first-readout collapse (T4) raises the exponent sharply for every fixed λ ∈(0, 1] (including classical confusion λ = 1), using exact canonical control growth rates Λ_{ctrl} = 7 (SU(4)), 3 + 2√2 ≈5.8284 (Sp(2)), and 5 (d = 2).

We now settle the shared weight-budget comparison (W_{min} = ε^{s}) across coherent Lüders, partially dephased, and classical-confusion updates, certifying finite classical-confusion sharpening words directly and establishing a proved two-sided bracket on the critical weight exponent together with a termwise attribution of the gap between the proved bounds.

Theorem 8.24 (Shared Weight-Budget Comparison, Finite Classical-Confusion Sharpening, and Exponent Bracket). Fix d ≥ 2, 0 < η < 1, a finite unitary control alphabet 𝒰 (A ≥ 2), branch weights {p_{u}}_{u∈𝒰} and q>0 (∑_{u}p_{u} + q=1), and a common weight budget W_{min} =ε^{s} (s > 0) across ℐ_{p,η,λ} (λ ∈[0, 1]).

(a) Direct finite classical-confusion sharpening certification (λ=1): Suppose 𝒰 is symmetric

with spectral gap γ_{S}> 0 on L^{2}_{0}(ℂP^{ d−1}) (as for ℐ^{sym,SU(4)}, ℐ^{sym,Sp(2)}, and d = 2 Ramanujan alphabets). Then for every fractional slack θ ∈ (0, 1) and every budget exponent s > s_{ach}^{∗} (defined in (8.83)), there exists ε_{0}(s, θ) > 0 such that for all ε ∈ (0, ε_{0}] and all 0 ≤ p ≤ (1 −θ)(dγ_{S})/(d−1)(1 −o(1))(ε)/(log(1/ε)), every σ ∈𝒮_{−}(ε) is detected by an explicit finite

legal classical-confusion word w= u m^{k}_{j} with control length n = ⌈((d−1) log(4(1+dε)/((1−α_{0})ε)))/(γ_{S})⌉

(α_{0}:= 1−1/ log(1/ε)) and sharpening count k= ⌈(log(2/δ+d+1))/(2 log ρ)⌉ (δ:= −tr(σÊ_{u,j}^{(p,0)}) ≥ (θα_{0}ε)/(1+dε)),

<!-- Source PDF page 95 -->

certifying simultaneously

```text
tr(σÊ_{um}^{conf}_{kj}) ≤−(θα_{0})/(2) (ε)/(1 + dε), tr(E_{um}^{conf}_{kj}) ≥ p^{n}_{min}(qα)^{k} ≥ ε^{s}. (8.89)
```

Consequently, classical confusion attains its full logarithmic control-noise scale under

```text
W_{min}= ε^{s}:
(1 −θ)(dγ_{S})/(d −1)(1 −o(1))(ε)/(log(1/ε)) ≤ p^{unif}_{crit}(ε; η, 1, ε^{s})
( ) (8.90)
≤ p^{sup}_{crit}(ε; η, 1, ε^{s}) ≤ (d log A)/(d −1) 1 + o(1) (ε)/(log(1/ε)).
```

(b) Decisive shared-budget separation and full joint-crossover preservation:

(i) Sharp spectral-gap regime (s > s^{∗}_{ach}, identical threshold for all λ ∈ [0, 1]): On

ℐ_{p,η,λ}^{sym,SU(4)} and ℐ_{p,η,λ}^{sym,Sp(2)}, for every common budget exponent s > s^{∗}_{ach} (and every ε∈(0, ε_{0}(s)]), the coherent Lüders update (λ=0) and linear dephasing (λ=O(ε)) retain Θ(ε) tolerance (p^{unif}_{crit}(ε; η, λ, ε^{s}) = Θ(ε)), classical confusion (λ = 1) attains its full Θ(ε/ log(1/ε)) scale via (a), and the entire joint dephasing crossover is preserved intact across all λ ∈[0, 1]:

```text
p^{unif}_{crit}(ε; η, λ, ε^{s}) ≍_{d,η,𝒰,s} p^{sup}_{crit}(ε; η, λ, ε^{s}) ≍_{d,η,𝒰,s} (ε)/(1 + log_{+}(λ/ε)), (8.91)
```

with matching prefactor (dγ_{S})/(d−1)(1 −o(1)) on λ/ε →∞ and exact linear-regime iff λ(ε) =

$$
O(\varepsilon).
$$

(ii) Completely effective, zero-hidden-constant separation on ℐ_{p,}^{sym}_{1/2}^{,SU(4)}_{,λ} (without Bourgain– Gamburd): By 50-digit interval-arithmetic certification of the 167-point circle cover {k arccos(3/5) mod π: |k| ≤83} (L_{0}= 498, cap ζ≤0.004912 < ζ_{0}; verify_09 [9.3]), at the completely explicit common budget exponent s=390 (for λ=0; s=497 for λ ≤Cε), for all sufficiently small ε > 0 coherent Lüders unconditionally satisfies

```text
p^{unif}_{crit}(ε;(1)/(2), 0, ε^{390}) ≥ (1)/(2)[1 −(1 + ε)^{−1/498}]
```

with simultaneous normalized separation margin at most −(ε)/(8(1+4ε)), whereas classical

confusion satisfies p^{sup}_{crit}(ε;(1)/(2), 1, ε^{390}) ≤ (4 log 10)/(3)(1+o(1))(ε)/(log(1/ε)). Likewise, on the inverse-free golden-angle instrument ℐ_{p,}^{gold}_{1/2,λ} at s = 1,290, coherent Lüders retains Θ(ε) tolerance under W_{min}= ε^{1290} (using L_{0}= 1,218 from Corollary 8.20(a)), whereas the effective O(ε^{−1/2}) Fibonacci compiler for classical confusion suffers stretched-exponential weight exp(−Ω(ε^{−1/2})).

(iii) Zero-hidden-constant two-sided full crossover in d = 2 (Lubotzky–Phillips–Sarnak Ramanujan instrument): Replacing the 6 controls in d = 2 (p_{u}= q= (1)/(7), η= (1)/(2), ρ =√3) by the 6 symmetric p = 5 Lubotzky–Phillips–Sarnak generators {(I±2iσ_{a})/√5}_{a∈{x,y,z}} (corresponding to the odd-scalar integral quaternions 1±2i, 1±2j, 1±2k, whose Bloch-sphere rotation cosine is −3/5, i.e. rotation angle arccos(−3/5)), whose exact spectral gap γ_{S} =log(3/√5)≈0.2938933 is proved in [48, Theorem 1.1], yields s^{LPS}_{ach} = (log 7)/(log(3/√5))+(log(28/3))/(log 3) ≈8.6542475 < 9. Thus at the explicit single-digit common

exponent s = 9, with zero non-effective constants, coherent Lüders retains Θ(ε), clas-sical confusion provably attains Θ(ε/ log(1/ε)) via (a), and the full crossover (8.91) holds across all λ ∈[0, 1].

<!-- Source PDF page 96 -->

(c) Proved bracket on the critical weight exponent and termwise bound-gap attribution: For

any symmetric spectral-gap instrument (0 < η < 1, uniform p_{u} = p_{0}), the proved obstructions of Theorem 8.23(b) and the proved achievable constructions of Theorem 8.23(a) and part (a) bracket the critical weight exponent across three proved regimes while leaving intermediate budgets open:

• Excluded even at p = 0 for all λ ∈ [0, 1] (0 < s < s^{Lud}_{low}): p_{crit}^{sup}(ε; η, λ, ε^{s}) = 0 for all sufficiently small ε > 0 (e.g. s < 2.9528 on ℐ^{sym,SU(4)} at η = (1)/(2), and s < 3.1523 at

```text
p = 0;s < 2.3480ind = 2).
```

• Excluded even at p = 0 for every fixed λ ∈(0, 1] (s^{Lud}_{low} ≤s < s^{conf}_{low}): p^{sup}_{crit}(ε; η, λ, ε^{s}) = 0 for all fixed λ∈(0, 1] (including classical confusion λ=1) and all small ε>0 (e.g. s ∈ [2.9528, 5.2077) on ℐ^{sym,SU(4)} at η = (1)/(2); s ∈ [2.3480, 3.2422) in d = 2), whereas coherent Lüders (λ = 0) is not excluded by first-readout collapse.

• Intermediate budgets (open): The intermediate intervals s ∈ [s^{conf}_{low}, s_{ach}^{∗} ] (for every fixed λ ∈ (0, 1]) and s ∈ [s^{Lud}_{low}, s_{ach}^{∗} ] (for coherent Lüders λ = 0) remain open; in particular, our proved bounds bracket the critical weight exponent inside [s^{conf}_{low}, s_{ach}^{∗} ] for fixed λ ∈(0, 1] and inside [s^{Lud}_{low}, s_{ach}^{∗} ] for λ = 0.

• Full joint dephasing crossover preserved (s > s^{∗}_{ach}): (8.91) holds across all λ ∈ [0, 1] (e.g. s > 8.6542475 explicitly on ℐ^{LPS} in d = 2).

Termwise attribution of the gap between our proved bounds: Comparing the explicit expressions for s^{∗}_{ach}, s_{low}^{conf}, and s^{Lud}_{low} in (8.83) and (8.88): (1) the readout-retention term

(log(1/(qα)))/(2 log ρ) coincides identically in our proved achievable bound s^{∗}_{ach} (via aligned filtering-block retention (qα)^{Nm} up to ε^{o(1)}) and our proved fixed-λ lower bound s^{conf}_{low} (via the mandatory readout count m_{min} and per-readout upper bound qα); (2) consequently, for every fixed λ ∈(0, 1], the algebraic difference between our proved bounds,

```text
s^{∗}_{ach}−s^{conf}_{low} = (d −1) log(1/p_{0})((1)/(γ_{S})−(1)/(log Λ_{ctrl})),
```

resides entirely in the control-prefix covering factor – the proved spectral-gap rate γ_{S} in our compiler versus the canonicalized word-growth ceiling log Λ_{ctrl} in our Haar-volume counting bound (together with non-effectiveness of γ_{S} on SU(4) and Sp(2)); and (3) for coherent Lüders (λ = 0), the bracket width s^{∗}_{ach}−s^{Lud}_{low} = (s^{∗}_{ach}−s^{conf}_{low}) + (s^{conf}_{low} −s_{low}^{Lud}) additionally includes the difference between the first-readout-collapsed bound (valid only for λ > 0) and the interleaved Perron–Frobenius bound s^{Lud}_{low}, reflecting on the achievable side that

Theorem 8.23(a)’s compiler uses F_{j}^{1/2} solely for cooling along |e_{1}⟩ rather than actively steering with all d hyperbolic boosts in SL(d, ℂ).

Proof. (a) Given σ ∈𝒮_{−}(ε) with ground eigenvector |ψ⟩, apply Lemma 8.7(a)–(b) at η_{eﬀ} =0 with α_{0}:= 1 −(log(1/ε))^{−1} and sin^{2}ϑ_{0}= ((1−α_{0})ε)/(1+dε) to obtain u ∈𝒰^{n} with

$$
n=\left\lceil\frac{(d-1)\log\big(4(1+d\varepsilon)/((1-\alpha_0)\varepsilon)\big)}{\gamma_S}\right\rceil=\frac{d-1}{\gamma_S}\log(1/\varepsilon)+O(\log\log(1/\varepsilon))
$$

and x_{u,j}(σ) ≤−α_{0}ε. For any 0 ≤ p ≤ 1 −(1 + dα_{0}ε)^{−(1−θ)/n} (which equals (1 −θ)(dγ_{S})/(d−1)(1 − o(1))(ε)/(log(1/ε))), we have (1 −p)^{n}(1 −d x_{u,j}(σ)) ≥(1 + dα_{0}ε)^{θ}, so the sharp-readout pairing obeys

```text
δ := −tr(σÊ_{u,j}^{(p,0)}) = ((1 −p)^{n}(1 −d x_{u,j}(σ)) −1)/(d) ≥ ((1 + dα_{0}ε)^{θ} −1)/(d) ≥ (θα_{0}ε)/(1 + dα_{0}ε) ≥ (θα_{0}ε)/(1 + dε),
```

using (1 + x)^{θ}−1≥ (θx)/(1+x) again. Substituting into Theorem 8.11(c) (8.36) (r :=β/α=ρ^{−2}),

choosing k:= ⌈(log(2/δ+d+1))/(2 log ρ)⌉= (log(1/ε))/(2 log ρ)+O_{d,η,θ}(1) gives r^{k}(1+(d+1)/(2)δ) ≤ (1)/(2)δ, i.e. (r^{k}−(1−r^{k})δ)/(1+(d−1)r^{k}) ≤−(1)/(2)δ,

<!-- Source PDF page 97 -->

proving the first bound in (8.89). The exact trace formula of Theorem 8.11(c) yields $\operatorname{tr}E_{um_j^k}^{\mathrm{conf}}=$

(∏^{n}_{i=1}p_{ui})q^{k}(α^{k}+ (d −1)β^{k})≥p^{n}_{min}(qα)^{k} =ε^{sach∗+O(log log(1/ε)/ log(1/ε))}, which is ≥ε^{s} for every fixed s>s^{∗}_{ach} and all sufficiently small ε≤ε_{0}(s, θ). Pairing with the universal upper bound p^{sup}_{crit}(ε; η, 1, ε^{s}) ≤p^{conf}_{crit}(ε; η) ≤ (d log A)/(d−1)(1 + o(1))(ε)/(log(1/ε)) gives (8.90).

(b) Part (i) combines Theorem 8.23(a) (choosing $\nu:=\frac{s-s^*_{\mathrm{ach}}}{2s^*_{\mathrm{ach}}}>0$ so c ε^{(1+ν)sach∗} ≥ ε^{s}

for small ε), part (a) at λ = 1, and the unconstrained upper bounds of Theorems 8.14(a) and 8.19(b)–(c). For (ii), 50-digit interval arithmetic (mpmath.iv in verify_09 [9.3]) certifies that {k arccos(3/5) mod π : |k| ≤ 83} has maximal half-gap r_{ub} ≤ 0.01168719, so the 6-angle Schmidt–Euler map of Theorem 7.1(b) and Lemma 7.6 covers ℂP^{3} within sin^{2}ϑ ≤ δ_{v}^{2}(1 −δ_{v}^{2}/4)≤0.00491115<ζ_{0}≈0.00772542 using control length at most L_{0}=6 × 83=498. Running the fixed-cover adaptive-tail construction of Theorem 8.23(a) using 𝒲_{ζ} uniformly for all blocks (so L_{max}= L_{0}= 498 identically, with M = max{1, ⌈log_{+}((3)/(4)δ_{safe}/τ_{1})/ log(1/γ_{Lud}(ζ))⌉} and N_{c}≤(M+ 1)L_{0}, absorbing the fixed O(1) extra block p^{L}_{0}^{0} into the strict exponent slack) at θ= (1)/(2) and (α_{1}, α_{2}, α_{3}) = ((1)/(12),(1)/(2),(1)/(6)) yields 1 −α_{1} −α_{2} −α_{3}= (1)/(4), so d(1 −α_{1} −α_{2} −α_{3})ε = ε. For all ε ∈(0, 0.0051], the third term 1 −(1 + ε)^{−1/498} is strictly the binding minimum in (8.68) (verify_09 [9.3]), supplying sufficient noise (1 −θ)p^{∗}_{suﬀ} = (1)/(2)[1 −(1 + ε)^{−1/498}] and normalized margin at most −θ(1−α_{1} −α_{2} −α_{3})(ε)/(1+4ε) = −(ε)/(8(1+4ε)) via (8.82). Evaluating the resulting weight exponent of (8.82) gives 389.9506 < 390 (λ = 0, using γ_{Lud}) and 496.6014 < 497 (λ ≤Cε, using γ), while L^{gold}_{0} ((1)/(2)) = 1,218 yields 1,289.0409 < 1,290, so all O(1) prefactors are absorbed for all sufficiently small ε> 0. Part (iii) verifies unitarity, determinant 1, and exact Bloch rotation cosine (|2/√5|^{2}−1 −1)/2=−3/5 for {(I± 2iσ_{a})/√5}_{a∈{x,y,z}} (verify_09 [9.3]) and substitutes the proved exact spectral gap γ_{S}= log(3/√5) of [48, Theorem 1.1] on L^{2}_{0}(S^{2}) = L^{2}_{0}(ℂP^{ 1}) into (i) and (a), giving s^{LPS}_{ach} ≈8.6542475<9. Part (c) follows immediately by comparing the explicit proved exponents in Theorem 8.23(a)–(b) and part (a).

We confirm Theorems 8.23–8.24 with concrete machine-checked representative legal words on both the paper’s two-qubit instrument ℐ_{p,}^{sym}_{1/2}^{,SU(4)}_{,λ} and the d = 2 LPS and Gaussian-rational instruments, reporting both tr E_{w} (with maximally mixed occurrence probability tr E_{w}/d) and normalized negative pairing tr(σÊ_{w}), each verified by independent Schrödinger forward propagation.

Corollary 8.25 (Certified Representative Shared-Budget Legal Words and Adaptive-Tail Sweeps). Fix η= (1)/(2) (verify_09 [9.3]).

(a) Exact rational two-qubit shared-budget certificate on ℐ_{p,}^{sym}_{1/2}^{,SU(4)}_{,λ} (d = 4, A = 10, p_{u} =

(4)/(49), q= (9)/(49)): Consider the canonical near-boundary witness σ_{ψc}(10^{−2}) with |ψ_{c}⟩:= (19|00⟩+4|11⟩)/(√377)

$$
(\operatorname{tr}\sigma_{\psi_c}=1,\ \lambda_{\min}=-10^{-2}).
$$

• All-word classical-confusion survival at p= (3)/(200) =0.015: Because n_{max}(0.015, 10^{−2})≈ 2.5951 < 3, exhaustive evaluation of all 111 prefixes u ∈∪^{2}_{n=0}𝒰_{10}^{n} (minimum +0.004713) plus the analytic n≥3 lower bound +0.001525 certifies that σ_{ψc}(10^{−2}) survives all infinitely many words of ℐ_{0}^{sym}_{.015}^{,SU(4)}_{,1/2,1} regardless of weight.

• Length-6 Lüders and linear-dephasing detection at p = 0.015: The legal word w_{c} = m^{2}_{00}A_{Z}e^{−1}m_{00}^{2} (and its 𝒰_{3} twin m^{2}_{00}B_{Z}e^{−1}m_{00}^{2}; L = 6, n_{c} = 2, n_{m} = 4) has exact rational weight tr E_{wc} = (105,580,209,051)/(221,460,595,216,000,000) ≈4.767 × 10^{−7} (tr E_{wc}/4≈1.192 × 10^{−7}, effective exponent s = 3.161), detecting σ_{ψc}(10^{−2}) at λ = 0 with exact normalized pairing −(181,727,513)/(116,667,659,750) ≈−0.001558 (−0.1558ε; single-word threshold p_{max}≈0.03941 = 7.32 ×

p_{Haar}^{conf}) and at λ=ε= (1)/(100) with identical weight and exact pairing −(71,319,488,873)/(72,917,287,343,750) ≈

$$
-0.000978.
$$

<!-- Source PDF page 98 -->

• Classical-confusion finite sharpening at lower noise p = (1)/(500) = 0.002: The shortest finite sharpening word A_{Z}e^{−2}m^{4}_{11} (L = 7, n_{c}= 3, n_{m}= 4) detects σ_{ψc}(10^{−2}) with exact weight tr E_{w} = (1,030,077)/(10,851,569,165,584) ≈ 9.492 ×10^{−8} (s = 3.511) and normalized pairing ≈−0.003323 – so here the Lüders word tolerates 7.5× more control noise (p=0.015 vs. 0.002) while carrying 5.02× higher word weight. Table 11 compiles this alongside exact rational half-SWAP (σ_{EW}) and σ_{ψsurv}(10^{−2}) certificates, all matching independent Schrödinger forward replays identically.

(b) Adaptive-tail d=2 shared-budget sweeps (LPS and Gaussian-rational, A=6, p_{u} =q =

(1)/(7)): Across 20/20 target rays (verified by independent Schrödinger forward propagation to ≤ 3.8 × 10^{−16} normalized-pairing residual), our adaptive-tail compiler cuts the coherent Lüders budget exponent at ε=10^{−8} (p=0.25ε=1.22 × p^{conf}_{ub}) from s=22.15 (Table 9) down to max s = 4.585 (L ≤ 40, tr(σÊ_{w})/ε ≤−0.103) on the true p = 5 LPS gate set {(I ±2iσ_{a})/√5} (and ≤−0.101 at λ = 0.2ε) and max s = 4.633 (L ≤ 41) on GR2 (identically for λ = 0.2ε), while classical-confusion finite sharpening words um^{k}_{j} at p =

0.15ε/ log(1/ε) attain max s = 4.115 at ε = 10^{−4} (L ≤18, tr(σÊ_{w})/ε ≤−0.308) – all well inside the proved zero-hidden-constant LPS common budget s = 9 (Table 11).

| System / Witness | Update & Legal Word | p | L | tr Ew | tr Ew/d | s_{eﬀ} | tr(σÊw) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| SU(4),σ_{ψc}(10^{−2}) | λ = 0 (m^{2}_{00}A_{Z}e^{−1}m^{2}_{00}) | 0.015 | 6 | 4.767 × 10^{−7} | 1.192 × 10^{−7} | 3.16 | −0.001558 |
| SU(4),σ_{ψc}(10^{−2}) | λ = ε (m^{2}_{00}A_{Z}e^{−1}m^{2}_{00}) | 0.015 | 6 | 4.767 × 10^{−7} | 1.192 × 10^{−7} | 3.16 | −0.000978 |
| SU(4),σ_{ψc}(10^{−2}) | λ = 1 (all words survive!) | 0.015 | all | – | – | – | ≥+0.001525 |
| SU(4),σ_{ψc}(10^{−2}) | λ = 1 (A_{Z}e^{−2}m^{4}_{11}) | 0.002 | 7 | 9.492 × 10^{−8} | 2.373 × 10^{−8} | 3.51 | −0.003323 |
| SU(4),σ_{EW} | λ = 0 (m^{2}_{01}A_{Z}em_{01}) | 0.500 | 5 | 4.729 × 10^{−6} | 1.182 × 10^{−6} | – | −0.009447 |
| SU(4),σ_{EW} | λ =(1)/(4) (m^{4}_{01}A_{Z}em_{01}) | 0.500 | 7 | 5.631 × 10^{−8} | 1.408 × 10^{−8} | – | −0.001431 |
| SU(4),σ_{EW} | λ = 1 (A_{Z}em^{2}_{01}) | 0.250 | 4 | 9.836 × 10^{−5} | 2.459 × 10^{−5} | – | −0.092707 |
| SU(4),σ_{ψsurv} | λ = 1 (e^{2}A_{Y} e^{−1}m^{4}_{01}) | 0.002 | 8 | 7.749 × 10^{−9} | 1.937 × 10^{−9} | 4.06 | −0.001258 |
| SU(4),σ_{ψsurv} | λ = 0 (15-letter cooling) | 0.008 | 15 | 1.658 × 10^{−16} | 4.144 × 10^{−17} | 7.89 | −0.001201 |
| d = 2 LPS (10^{−8}) | λ ∈{0, 0.2ε} (20/20 tgt) 2. | 50 × 10^{−9} | ≤40 | ≥10^{−36.69} | ≥10^{−36.99} | ≤4.59 | ≤−0.101 ε |
| d = 2 LPS (10^{−4}) | λ = 1 CC (20/20 tgt) 1. | 63 × 10^{−6} | ≤18 | ≥10^{−16.47} | ≥10^{−16.77} | ≤4.12 | ≤−0.308 ε |
| d = 2 GR2 (10^{−8}) | λ ∈{0, 0.2ε} (20/20 tgt) 2. | 50 × 10^{−9} | ≤41 | ≥10^{−37.07} | ≥10^{−37.37} | ≤4.63 | ≤−0.102 ε |

Table 11: Representative machine-checked legal words for the shared weight-budget comparison at η = (1)/(2) (Corollary 8.25, verify_09 [9.3]; the σ_{EW} rows at λ = 0 and λ = (1)/(4) are also certified in verify_07 [7.2] and verify_08 [8.1]). Every row reports both individual word-effect weight tr E_{w} (with maximally mixed occurrence probability tr E_{w}/d and effective budget exponent s_{eﬀ}:= log(tr E_{w})/ log ε) and normalized negative pairing tr(σÊ_{w}), verified by independent Schrödinger forward propagation. In the d = 2 LPS and GR2 rows at ε = 10^{−8}, coherent Lüders and λ = 0.2ε exceed p^{conf}_{ub} by 1.22× at max s ≤4.63 (far below the proved zero-hidden-constant LPS shared budget s = 9).

Remark 8.26 (Individual Word Effects vs. Statistical Sample Complexity). Theorems 8.23–8.24 are theorems strictly about individual legal word effects E_{w} of the fixed trace-preserving CP instrument ℐ_{p,η,λ}: their trace weights tr E_{w} (giving exact occurrence probability tr E_{w}/d under the maximally mixed reference state (1)/(d)I_{d}) and their normalized negative pairings tr(σ ̂E_{w}). They establish decisively that the coherent Lüders Ω(log(1/ε)) control-noise advantage is not an artifact of exponentially heavier post-selection relative to classical confusion: both updates share the exact same proved achievable weight exponent s^{∗}_{ach}, and coherent Lüders achieves Θ(ε) noise tolerance with Ω(ε) normalized separation margin under the exact same polynomial weight budget W_{min} = ε^{s} where classical confusion attains its full Θ(ε/ log(1/ε)) scale. Translating

<!-- Source PDF page 99 -->

tr E_{w} and tr(σÊ_{w}) into a finite-sample statistical certification or hypothesis-testing sample-complexity theorem (cf. postselected metrology bounds [18]) would require specifying an explicit statistical sampling model (passive stationary sampling vs. actively scheduled control sequences), estimator, and confidence level, which we keep cleanly separated from the deterministic CP-map theorems proved here.
