<!-- Source PDF page 99 -->

## 8.7 Pooled Measurement Records, Universal Aggregate-Weight Limits, and Noise-Advantage Persistence

Section 8.6 required a single legal word w to carry sufficient trace weight tr E_{w} ≥ W_{min}. A natural operational upgrade asks what the full measurement record buys: instead of accepting only one record w, fix the instrument ℐ and a candidate-independent record protocol (a finite-depth tree or countable prefix-free family ℒ ⊂ℬ^{∗} of mutually exclusive legal records), and allow the decision rule to accept an arbitrary candidate-dependent subset S ⊆ℒ of mutually exclusive leaves. Its aggregate effect is E_{S}:=∑_{w∈S}E_{w}, detecting σ whenever tr(σE_{S}) < 0, with aggregate event weight tr E_{S}, maximally mixed occurrence probability tr E_{S}/d, and normalized pairing tr(σÊ_{S}) (Ê_{S}:= E_{S}/ tr E_{S}).

In this subsection we answer the three resulting questions completely:

(1) Universal pooled-weight obstruction and exact sharpness (Theorem 8.27): Even under arbitrary candidate-dependent pooling of mutually exclusive leaves from any fixed protocol (and even under candidate-dependent stopping trees of a fixed passive instrument), some canonical witness σ_{ψ∗}(ε) admits no detecting accepting event of weight exceeding the exact

sharp universal ceiling d((dε)/(1+dε))^{d−1} (for all ε > 0 and all d ≥2), attained to constant 1 by covariant rank-one POVMs, finite Voronoi discretizations, and finite-depth actively scheduled spectral-gap walks; by contrast, candidate-dependent active control scheduling breaks O(ε^{d−1}) completely and achieves tr E_{S}= 1.

(2) Constructive legal protocols and exact cost anatomy (Theorems 8.29–8.30): For a fixed

stationary passive instrument ℐ_{p,η,λ} with fixed readout weight q ∈ (0, 1), early readouts forbid Ω(ε^{d−1}) whenever η=0 or λ∈(0, 1] is fixed (imposing the unavoidable exponent floor (d−1)(1+ (log(1/(1−q)))/(log Λ_{ctrl})) > d−1). Remarkably, in d = 2 at p = λ = 0, a self-contained exterior-square purification and Sobolev H^{2}(S^{2}) proof shows that the unmodified passive coherent Lüders tree ℬ^{T} eliminates both early-readout and sharpening penalties and achieves the exact universal optimum Ω(ε) (certified with zero hidden constants on d=2 LPS at (q= (1)/(7), η= (9)/(10)) and (q= (1)/(200), η= (1)/(2))), strictly separating passive coherent Lüders from classical confusion and sharp readout even at p = 0. Across all noisy controls p ≤ p_{op}(ε; η, λ) ≍ (ε)/(1+log_{+}(λ/ε)), all d ≥ 2, all η ∈ (0, 1), all λ ∈ [0, 1], and all trace-one

candidates σ ∈𝒮_{−}(ε), a final-cap-matched pooled annulus-IFS protocol on the single fixed-depth tree ℬ^{T} removes the entire log A single-word penalty, reducing the achievable exponent from s^{∗}_{ach} to s^{∗}_{pool,ach} = (d−1)(1+ (log(1/(1−q)))/(γ_{S}))+ (log(1/(qα)))/(2 log ρ) (cutting explicit d=2 LPS from s=9 down to s=4). Under candidate-independent active scheduling (q_{t}∈{0, 1}), staged random walks plus majority/SPRT readouts achieve exact Ω(ε^{d−1}) for all λ ∈[0, 1] at p ≍ε/ log(1/ε), while staged d = 2 coherent Lüders with two-sided SPRT cooling achieves Ω(ε^{1+ν}) (∀ν> 0) at the linear noise scale p = Θ(ε).

(3) Decisive verdict on the noise advantage under pooling (Theorem 8.31, Corollary 8.32,

Tables 12–13): Because tr(σE_{S}) < 0 implies tr(σE_{w}) < 0 for at least one leaf w∈S, all existing all-word sign obstructions survive pooling verbatim (p_{crit}^{pool,sup}≤p_{crit}). Consequently, the Ω(log(1/ε)) linear-versus-logarithmic noise separation and the entire joint dephasing crossover survive pooling intact at the drastically sharper common aggregate-weight budget W_{min}= ε^{s} (s > s^{∗}_{pool,ach}; explicitly s = 4 on d = 2 LPS, and W_{min}= ε^{1+ν} under active

<!-- Source PDF page 100 -->

scheduling), backed by an exact rational 8-word two-qubit pooled certificate on ℐ_{0}^{sym}_{.015}^{,SU(4)}_{,1/2,λ}.

Formal Pooled-Record Model and Thresholds. Let ℐ ={Φ_{b}}_{b∈ℬ} be a trace-preserving finite-alphabet quantum instrument on M_{d}(ℂ) (d≥2, ∑_{b∈ℬ}Φ_{b}^{†}(I_{d})=I_{d}). A subset ℒ⊂ℬ^{∗} is prefix-free if no w ∈ℒ is a proper prefix of another w^{′} ∈ℒ (equivalently, distinct records in ℒ represent mutually exclusive stopping events). More generally, a candidate-independent sequential protocol (allowing history-dependent choices of instruments and external randomization independent of the candidate σ, with all branching and coin probabilities charged into the CP outcome maps) induces a countable family of positive semidefinite leaf effects {E_{ω}}_{ω∈Ω}⊂Herm_{+}(ℂ^{d}) forming a sub-POVM: ∑_{ω∈Ω}E_{ω}≤I_{d} (with equality when stopping occurs with probability 1). For any nonempty accepting subset S⊆ℒ with E_{S}:=∑_{w∈S}E_{w}≠ 0, write Ê_{S} :=E_{S}/ tr E_{S} ∈𝒟(ℂ^{d}). For ℐ_{p,η,λ} and any fixed prefix-free protocol ℒ⊂(𝒰∪ℳ)^{∗}, define the worst-case pooled detecting weight

$$
\begin{aligned}W_{\mathrm{pool}}(\varepsilon,p;\eta,\lambda,\mathcal L)&:=\inf_{\sigma\in\mathcal S_-(\varepsilon)}\ \sup_{\substack{S\subseteq\mathcal L\\\operatorname{tr}(\sigma E_S^{(p,\eta,\lambda)})<0}}\operatorname{tr}(E_S^{(p,\eta,\lambda)}),\\W_{\mathrm{pool}}^{\mathrm{best}}(\varepsilon,p;\eta,\lambda)&:=\sup_{\mathcal L\subset(\mathcal U\cup\mathcal M)^*\text{ prefix-free}}W_{\mathrm{pool}}(\varepsilon,p;\eta,\lambda,\mathcal L),\end{aligned}\tag{8.92}
$$

with sup ∅ := 0, and for any common aggregate event-weight budget W_{min} > 0, define the pooled noise-tolerance thresholds

```text
p_{crit}^{pool,unif}(ε; η, λ, W_{min}) := sup{{p_{0}∈[0, 1] : ∀p ∈[0, p_{0}], W_{pool}^{best}(ε, p}; η, λ) ≥W_{min}},
p^{pool}_{crit}^{,sup}(ε; η, λ, W_{min}) := sup p ∈[0, 1] : W_{pool}^{best}(ε, p; η, λ) ≥W_{min} . (8.93)
```

As in (8.74)–(8.75), 0≤p^{pool}_{crit}^{,unif} ≤p^{pool}_{crit}^{,sup}, and every lower bound we prove below holds for p_{crit}^{pool,unif} (realized by a single explicit candidate-independent protocol ℒ), whereas every upper bound holds for p_{crit}^{pool,sup} (across all prefix-free protocols).

Theorem 8.27 (Prefix-Free Normalization, Exact Sharp Universal Pooled-Record Obstruction, and Candidate-Dependent Trees). Fix d≥ 2 and ε> 0, and let δ_{ε} := ((d−1)ε)/(1+dε) ∈ (0, 1) for the canonical witness family σ_{ψ}(ε) = (1+ε)/(d−1)(I_{d} −|ψ⟩⟨ψ|) −ε|ψ⟩⟨ψ|.

(a) Prefix-free leaf normalization and unconditional convergence: Let ℐ = {Φ_{b}}_{b∈ℬ} be any

trace-preserving quantum instrument on M_{d}(ℂ) and let ℒ ⊂ℬ^{∗} be any finite-depth or countable prefix-free family of legal words. Then for every finite cutoff L ≥ 0, writing

```text
ℒ_{≤L}:= {w∈ℒ : |w| ≤L}, ∑
0 ≤ E_{w} ≤ I_{d},
w∈ℒ_{≤L}
```

with equality if and only if every length-L word has a prefix in ℒ_{≤L}. Moreover, ∑_{w∈ℒ}‖E_{w}‖_{1}= ∑_{w∈ℒ}tr E_{w}≤d < ∞, so E_{ℒ}:= ∑_{w∈ℒ}E_{w} and E_{S}:= ∑_{w∈S}E_{w} (for every subset S⊆ℒ) converge unconditionally and absolutely in trace norm (and operator norm) to unique elements of Herm_{+}(ℂ^{d}) obeying 0 ≤E_{S}≤E_{ℒ}≤I_{d} and tr E_{S}≤tr E_{ℒ}≤d.

(b) Exact sharp universal pooled-weight obstruction (valid for all ε>0 and all d≥2): Let

{E_{w}}_{w∈ℒ} ⊂Herm_{+}(ℂ^{d}) be any countable sub-POVM (∑_{w∈ℒ}E_{w} ≤I_{d}; in particular, the leaf effects of any fixed candidate-independent finite-depth or countable prefix-free protocol of any quantum instrument on M_{d}(ℂ)). For each [ψ] ∈ ℂP^{d−1}, define the positive-part functional

```text
G_{∗}(ψ) := (d −1)/(δ_{ε})∑tr(E_{w})[(d)/(d −1)δ_{ε} −(1 −⟨ψ|Ê_{w}|ψ⟩)] ((d)/(d −1)δ_{ε}= (dε)/(1 + dε)),
w∈ℒ^{+}
```

<!-- Source PDF page 101 -->

where [x]_{+}:= max{x, 0} and zero-trace leaves are omitted. Then:

(i) For every [ψ] ∈ℂP^{d−1} and every detecting accepting subset S⊆ℒ (tr(σ_{ψ}(ε)E_{S}) < 0), tr(E_{S}) < G_{∗}(ψ) strictly;

(ii) The Haar expectation satisfies

```text
[ ] ( )d−1 ( )d−1
𝔼_{[ψ]∼µHaar} G_{∗}(ψ) ≤ tr(E_{ℒ}) (dε)/(1 + dε) ≤ d (dε)/(1 + dε) = (d^{d})/((d −1)^{d−1})δ_{ε}^{d−1};
(8.94)
```

(iii) Consequently, there exists a canonical witness σ_{ψ∗}(ε) (and for every K >1, a Haar fraction at least 1 −(1)/(K) of all [ψ]∈ℂP^{ d−1} at threshold K times the right-hand side) for which every detecting accepting subset S⊆ℒ simultaneously satisfies

```text
( )d−1 ( )d−1
tr(E_{S}) < d (dε)/(1 + dε) < d^{d}ε^{d−1}, (tr(E_{S}))/(d) < (dε)/(1 + dε) < (dε)^{d−1}.
(8.95)
```

By comparison, applying Markov’s inequality on leaf infidelities together with Theorem 7.9(a)– (b) (at optimal multiplier α_{∗} = (d)/(d−1)) requires α_{∗}δ_{ε} ≤ (1)/(2) (i.e. ε≤ (1)/(d)) and yields the looser

upper bound d^{2}((dε)/(1+dε))^{d−1}; the direct positive-part convexity proof improves the constant by an exact factor of d and removes the ε ≤ (1)/(d) margin restriction completely.

Companion sharp ceilings: Requiring a uniform normalized negative margin tr(σ_{ψ}(ε) Ê_{S}) ≤ −η_{0}ε (η_{0}∈[0, 1)) tightens (8.94)–(8.95) to

```text
( )d−1
tr(E_{S}) ≤ d (d(1 −η_{0})ε)/(1 + dε) , (8.96)
```

while the optimal unnormalized negative pairing obeys the exact sharp Haar ceiling

```text
[ ( )] ( )d−1
𝔼_{[ψ]∼µHaarS}sup_{⊆ℒ} −tr(σ_{ψ}(ε)E_{S}) ≤ (tr(E_{ℒ}))/(d)ε δ_{ε}^{d−1} ≤ ε ((d −1)ε)/(1 + dε) . (8.97)
```

(c) Exact sharpness to constant 1: For every d ≥ 2 and ε > 0, both (8.95) and (8.97) are

sharp to constant 1:

(i) The continuous Haar-covariant rank-one POVM dE(ϕ) = d |ϕ⟩⟨ϕ| dµ_{Haar}(ϕ) (with normalization ∫_{ℂPd−1} dE(ϕ) = I_{d} [35]) attains both sup_{S} tr E_{S}= d τ^{ d}_{∗}^{−1} (for τ_{∗}:= (dε)/(1+dε), via B_{FS}(ψ, τ_{∗})) and sup_{S}(−tr(σ_{ψ}(ε)E_{S})) = ε δ_{ε}^{d−1} (via B_{FS}(ψ, δ_{ε})) identically for every [ψ] ∈ℂP^{d−1}.

(ii) Finite Voronoi discretizations E_{i} := d∫_{Vi}|ϕ⟩⟨ϕ| dµ_{Haar}(ϕ) (∑_{i}^{N}_{=1}E_{i} = I_{d}, mesh → 0) and finite-depth actively scheduled sequential protocols built from any symmetric spectral-gap gate set 𝒰 followed by a single sharp computational-basis readout {P_{j}}

(i.e. leaf effects E_{u,j}= A^{−n}V_{u}^{∗}P_{j}V_{u}, ∑_{u,j}E_{u,j}= I_{d}) attain (1 −o(1)) d((dε)/(1+dε))^{d−1} and (1 −o(1)) ε δ_{ε}^{d−1} uniformly over all [ψ] ∈ℂP^{d−1} as N, n →∞ (verify_10 [10.1]).

(d) Candidate-dependent (ψ-dependent) measurement trees  –  sharp model dichotomy:

(i) ψ-dependent stopping rules of a fixed passive instrument ℐ: Allowing each [ψ] ∈ ℂP^{d−1} to choose its own countable prefix-free stopping family ℒ(ψ) ⊂ℬ^{∗} and accepting subset S(ψ) ⊆ℒ(ψ) does not beat (8.95): setting W_{all}^{∗}_{-pf}(ψ) := sup{tr E_{S} : S ⊂ ℬ^{∗} countable prefix-free, tr(σ_{ψ}(ε)E_{S}) < 0}, we still have

```text
[ ] ( )d−1
𝔼_{[ψ]∼µHaar} W_{all}^{∗}_{-pf}(ψ) ≤ d (dε)/(1 + dε) . (8.98)
```

<!-- Source PDF page 102 -->

(ii) ψ-dependent active control/operation scheduling: By contrast, if the quantum operations themselves (which unitary control or measurement basis is applied at each step) may depend on [ψ] with probability 1, then rotating |ψ⟩→→|e_{1}⟩ and measuring {P_{j}} yields E = |ψ⟩⟨ψ| with tr E = 1 = Θ(1) and tr(σ_{ψ}(ε)E) = −ε, breaking O(ε^{d−1}) completely; across all single effects 0≤E ≤I_{d} detecting σ_{ψ}(ε), the exact supremum is tr E < (1+dε)/(1+ε) (approached from below by E =P + t(I_{d}−P) with P :=|ψ⟩⟨ψ| and

$$
t\uparrow\tfrac{\varepsilon}{1+\varepsilon}).
$$

Proof. (a) By trace preservation, ∑_{b∈ℬ}Φ_{b}^{†}(I_{d}) = I_{d}, so induction on m ≥0 yields ∑_{v∈ℬ}m Φ^{†}_{v}(I_{d}) = I_{d}. For any finite L ≥0 and each w∈ℒ_{≤L}, define the length-L descendant set D_{L}(w) := {wv: v∈ℬ^{L−|w|}}⊆ℬ^{L}. Applying Φ^{†}_{w} to ∑_{v∈ℬ}L−|w| Φ_{v}^{†}(I_{d})=I_{d} gives ∑_{z∈DL(w)}E_{z} =E_{w}. Because

ℒ is prefix-free, the sets {D_{L}(w) : w∈ℒ_{≤L}} are pairwise disjoint subsets of ℬ^{L}, and since every

$$
\begin{gathered}E_z\ge0,\\ 0\le\sum_{w\in\mathcal L_{\le L}}E_w=\sum_{w\in\mathcal L_{\le L}}\sum_{z\in D_L(w)} E_z\le\sum_{z\in\mathcal B^L}E_z=I_d,\end{gathered}
$$

with equality iff ∪_{w∈ℒ≤L}D_{L}(w) = ℬ^{L}. For countable ℒ = {w_{1}, w_{2}, . . . }, every finite partial

sum S_{N} := ∑^{N}_{n=1}E_{wn} has L_{N} := max_{1≤n≤N} |w_{n}| < ∞, hence 0 ≤ S_{1} ≤ S_{2} ≤· · · ≤ I_{d} and ∑_{n}^{N}_{=1}‖E_{wn}‖_{1} = tr(S_{N}) ≤ tr(I_{d}) = d. Thus ∑^{∞}_{n=1}‖E_{wn}‖_{1} ≤ d < ∞, guaranteeing unconditional absolute convergence in trace norm (and operator norm) of ∑_{w∈ℒ}E_{w}=: E_{ℒ}≤I_{d} and of ∑_{w∈S}E_{w}=: E_{S}≤E_{ℒ} for every S⊆ℒ.

(b) Write t_{w} :=tr E_{w} >0 (dropping zero-trace leaves) and f_{w}(ψ):=1 −⟨ψ|Ê_{w}|ψ⟩∈[0, 1]. As in the proof of Theorem 7.9(a),

$$
\operatorname{tr}(\sigma_\psi(\varepsilon)E_S)=\frac{1+d\varepsilon}{d-1}\sum_{w\in S}t_w(f_w(\psi)-\delta_\varepsilon).\tag{8.99}
$$

Hence tr(σ_{ψ}(ε)E_{S}) < 0 is equivalent to ∑_{w∈S}t_{w}(δ_{ε} −f_{w}(ψ)) > 0 (average leaf infidelity strictly below δ_{ε}).

Markov + Theorem 7.9 benchmark: For any α > 1, splitting S at f_{w}(ψ) < αδ_{ε} gives δ_{ε} tr E_{S} > αδ_{ε}(tr E_{S} −tr E_{Sgood}), so tr E_{S} < (α)/(α−1)∑_{w∈ℒ}t_{w} 1_{{fw(ψ)<αδε}}. Whenever αδ_{ε} ≤ (1)/(2), Theorem 7.9(a)–(b) bounds the Haar expectation of each indicator by (αδ_{ε})^{d−1}, yielding

𝔼_{[ψ]}[sup_{S} tr E_{S}] ≤ (α^{d})/(α−1)tr(E_{ℒ})δ_{ε}^{d−1}≤d(α^{d})/(α−1)δ_{ε}^{d−1}; minimizing (α^{d})/(α−1) at α_{∗}= (d)/(d−1) requires (dε)/(1+dε) ≤ (1)/(2) (i.e. ε ≤ (1)/(d)) and yields d^{2}((dε)/(1+dε))^{d−1}.

Direct positive-part convexity proof: For any α>1, set λ:= (1)/((α−1)δε) >0. Whenever S⊆ℒ detects σ_{ψ}(ε), ∑_{w∈S}t_{w}(δ_{ε} −f_{w}(ψ)) > 0, so strictly

$$
\begin{aligned}\operatorname{tr}(E_S)&=\sum_{w\in S}t_w<\sum_{w\in S}t_w\big[1+\lambda(\delta_\varepsilon-f_w(\psi))\big]\\ &\le\sum_{w\in\mathcal L}t_w\big[1+\lambda(\delta_\varepsilon-f_w(\psi))\big]_+=\frac1{(\alpha-1)\delta_\varepsilon}\sum_{w\in\mathcal L}t_w\big[\alpha\delta_\varepsilon-f_w(\psi)\big]_+.\end{aligned}
$$

Taking α = α_{∗} := (d)/(d−1) gives τ_{∗} := α_{∗}δ_{ε} = (dε)/(1+dε) ∈ (0, 1) for every ε > 0 and every d ≥ 2,

proving (i). For any τ ∈(0, 1] and any fixed unit vector |ψ⟩, the map Ê→→[τ −(1−⟨ψ|Ê|ψ⟩)]_{+}= [⟨ψ|Ê|ψ⟩−(1−τ)]_{+} is convex on 𝒟(ℂ^{d}) (affine composed with convex [·]_{+}). Writing the spectral decomposition Ê = ∑^{d}_{j=1}λ_{j}|u_{j}⟩⟨u_{j}| and using unitary invariance of µ_{Haar} together with the Beta(d −1, 1) law of T := 1 −|⟨ψ|u_{j}⟩|^{2} (Theorem 7.9(b)) gives, with zero restriction τ ≤ (1)/(2),

```text
[[ ] ] ∑d [ ] ∫_{τ}
𝔼_{[ψ]∼µHaar} τ −f( E, ψ̂ )_{+} ≤ λ_{j} 𝔼_{T∼Beta(d−1,1)} (τ −T)_{+} = (τ −t)(d−1)t^{d−2}dt = (τ^{ d})/(d).
j=1^{0}
(8.100)
```

<!-- Source PDF page 103 -->

Applying Tonelli’s theorem to the nonnegative series G_{∗}(ψ) and substituting (8.100) at τ = τ_{∗}= (dε)/(1+dε) yields

$$
\mathbb E_{[\psi]}[G_*(\psi)]\le\frac{d-1}{\delta_\varepsilon}\left(\sum_{w\in\mathcal L}t_w\right)\frac{\tau_*^d}{d}=\frac{\operatorname{tr}(E_{\mathcal L})}{d}\frac{d-1}{\delta_\varepsilon}\left(\frac d{d-1}\delta_\varepsilon\right)^d=\operatorname{tr}(E_{\mathcal L})\left(\frac{d\varepsilon}{1+d\varepsilon}\right)^{d-1},
$$

proving (8.94). Because G_{∗}≥0, there exists [ψ_{∗}]∈ℂP^{d−1} with G_{∗}(ψ_{∗})≤𝔼[G_{∗}]≤d((dε)/(1+dε))^{d−1} (and Markov’s inequality gives µ_{Haar}({G_{∗} ≤ K 𝔼[G_{∗}]}) ≥ 1 −(1)/(K)), proving (8.95) via (i). Requiring tr(σ_{ψ}(ε) Ê_{S})≤−η_{0}ε replaces δ_{ε} by δ_{ε}(η_{0}):= ((d−1)(1−η_{0})ε)/(1+dε) (allowing non-strict ≤), proving (8.96). Finally, by (8.99) and (8.100) at τ = δ_{ε},

$$
\begin{aligned}\mathbb E_{[\psi]}\left[\sup_{S\subseteq\mathcal L}\big(-\operatorname{tr}(\sigma_\psi(\varepsilon)E_S)\big)\right]&\le\frac{1+d\varepsilon}{d-1}\sum_{w\in\mathcal L}t_w\,\mathbb E_{[\psi]}[[\delta_\varepsilon-f_w(\psi)]_+]\\&\le\frac{1+d\varepsilon}{d-1}\operatorname{tr}(E_{\mathcal L})\frac{\delta_\varepsilon^d}d=\frac{\operatorname{tr}(E_{\mathcal L})}d\,\varepsilon\,\delta_\varepsilon^{d-1},\end{aligned}
$$

proving (8.97).

(c) For the continuous covariant POVM dE(ϕ) = d |ϕ⟩⟨ϕ| dµ_{Haar}(ϕ), on B_{FS}(ψ, r) the trace weight is d∫^{ r}_{0}(d−1)t^{d−2} dt = dr^{d−1} and the average infidelity is (1)/(_{r}d−1)∫^{ r}_{0} t(d−1)t^{d−2} dt = (d−1)/(d)r. Setting r = r_{∗}−η with r_{∗} := (d)/(d−1)δ_{ε} = (dε)/(1+dε) (η ↓ 0) yields strict detection and weight

d(r_{∗}−η)^{d−1}→d((dε)/(1+dε))^{d−1}; setting r=δ_{ε} yields unnormalized pairing −(1+dε)/(d−1)d∫^{ δ}_{0}^{ε}(δ_{ε} −t)(d − 1)t^{d−2}dt=−εδ_{ε}^{d−1}. For finite Voronoi partitions {V_{i}}^{N}_{i=1} of ℂP^{ d−1} with diameter →0, E_{i}:= d∫_{Vi}|ϕ⟩⟨ϕ| dµ_{Haar}(ϕ) ≥0 satisfies ∑^{N}_{i=1}E_{i}= I_{d}, and accepting S(ψ) = {i : V_{i}⊆B_{FS}(ψ, r_{∗}−η)} converges uniformly in [ψ] to d(r_{∗}−η)^{d−1}. Similarly, for a symmetric spectral-gap gate set 𝒰 (γ_{S} > 0) and sharp basis readout {P_{j}}, Lemma 8.28(a) below implies that the empirical measure of {V_{u}^{∗}|e_{j}⟩:u∈𝒰^{n}, j=1, . . . , d} converges uniformly on Fubini–Study balls to µ_{Haar} as n →∞, attaining both sharp ceilings to constant 1 uniformly over [ψ] ∈ℂP^{d−1}.

(d) For (i), fix any countable prefix-free S ⊂ℬ^{∗} detecting σ_{ψ}(ε). By trace-norm convergence (part (a)), for any γ > 0 there is a finite subset S_{0} ⊆ S (of maximum depth L := max_{w∈S0} |w| < ∞) still detecting σ_{ψ}(ε) with tr E_{S0} ≥ (1 −γ) tr E_{S}. Expanding each w∈S_{0} into its length-L descendants S̃_{0}:=∪_{w∈S0}D_{L}(w) ⊆ℬ^{L} preserves the effect identically: E_{S}̃_{0} = ∑_{w∈S0}∑_{z∈DL(w)}E_{z} = ∑_{w∈S0}E_{w} = E_{S0}. Consequently, for every finite L ≥ 1, the

supremum W_{≤}^{∗}_{L}(ψ) over prefix-free subsets of ℬ^{≤L} coincides identically with W^{ ∗}_{pool}(ψ; ℬ^{L}, ε) for the candidate-independent uniform tree ℬ^{L}, and increases monotonically to W_{all}^{∗}_{-pf}(ψ) as L ↑∞. Applying the Monotone Convergence Theorem and part (b) to ℬ^{L} at each L yields (8.98). For (ii), rotating |ψ⟩ →→|e_{1}⟩ and measuring {P_{j}} gives E = |ψ⟩⟨ψ| with tr E = 1. For any 0 ≤ E ≤ I_{d}, writing P := |ψ⟩⟨ψ|, a := ⟨ψ|E|ψ⟩∈ [0, 1], and b := tr((I_{d}−P)E) ∈ [0, d −1], detection (1+ε)/(d−1)b −εa<0 gives b< ((d−1)ε)/(1+ε)a≤ ((d−1)ε)/(1+ε), hence tr E =a + b<1 +((d−1)ε)/(1+ε) = (1+dε)/(1+ε), approached from below by E =P + t(I_{d}−P) with 0≤t< (ε)/(1+ε) (which satisfies 0≤E ≤I_{d}, tr(σ_{ψ}(ε)E) = −ε + (1 + ε)t < 0, and tr E= 1 + (d −1)t ↑ (1+dε)/(1+ε) as t ↑ (ε)/(1+ε)).

We now turn to physical legal protocols built from our symmetric quantum instruments ℐ_{p,η,λ} with their actual branch weights (p_{u} = p_{0} = (1−q)/(A), q ∈ (0, 1)). First, we record the elementary spectral-gap ball- and annulus-measure bounds that convert L^{2}_{0} spectral gaps into pointwise lower bounds on the actual number of legal control words hitting any Fubini–Study cap or annulus.

Lemma 8.28 (Spectral-Gap Fubini–Study Ball- and Annulus-Measure Lower Bounds). Let 𝒰 be a symmetric finite unitary alphabet on ℂ^{d} (d≥2, A=|𝒰|≥2) whose averaging operator (Tf)([ϕ]):= (1)/(A)∑_{u∈𝒰}f([V_{u}ϕ]) has spectral gap γ_{S} >0 on L^{2}_{0}(ℂP^{ d−1}). Denote the unitarily invariant chordal Fubini–Study metric by d_{FS}([ϕ], [ψ]) :=\sqrt{1 −|⟨ψ|ϕ⟩|^{2}}= \frac{1}{\sqrt{2}}‖|ϕ⟩⟨ϕ|−|ψ⟩⟨ψ| ‖_{HS}.

<!-- Source PDF page 104 -->

(a) Fubini–Study ball-measure bound: For every r∈(0, 1], every β∈(0, 1), every [ψ], [ϕ_{0}]∈

ℂP^{d−1}, and every integer n ≥0,

```text
( ) ( )d−1
T^{n}1_{BFS(ψ,r)} ([ϕ_{0}]) ≥ (1 −β)^{2(d−1)}r^{d−1}−e^{−γSn} (1 −β)/(β) . (8.101)
```

In particular, at β = (1)/(2), setting L_{ball}(r):=⌈((d−1) log(4/r)+log 2)/(γ_{S})⌉, every integer n≥L_{ball}(r)

satisfies (T^{n}1_{BFS(ψ,r)})([ϕ_{0}]) ≥ (1)/(2)((r)/(4))^{d−1}. Moreover, as n →∞ with β = β_{n} ↓ 0 and

β_{n}^{−(d−1)}e^{−γSn}→0, (T^{n}1_{BFS(ψ,r)})([ϕ_{0}]) →r^{d−1} uniformly over all [ψ], [ϕ_{0}] ∈ℂP^{d−1}.

(b) Fubini–Study annulus-measure bound: For every ζ ∈(0, 1] and [χ]∈ℂP^{d−1}, define the

target annulus A_{tgt}(χ; ζ) := {[ϕ] ∈ ℂP^{d−1} : (1)/(4)ζ ≤ 1−|⟨χ|ϕ⟩|^{2} ≤ ζ} and c_{ann}(d) := ((7)/(8))^{2(d−1)} −((5)/(8))^{2(d−1)}> 0. Then for every [ψ] ∈ℂP^{ d−1} and every integer

```text
n ≥ L_{ann}(ζ) := ⌈((d −1) log(8/ζ) + log 2/ c_{ann}(d))/(γ_{S})( √ )⌉, (8.102)
```

we have

```text
(T^{n}1_{Atgt(χ;ζ)})([ψ]) = (1)/(A^{n}) #{u ∈𝒰^{n}: [V_{u}ψ] ∈A_{tgt}(χ; ζ)} ≥ (1)/(2)c_{ann}(d) ζ^{d−1}. (8.103)
```

Proof. Because d_{FS} is a unitarily invariant norm metric on rank-one projectors, it satisfies the exact triangle inequality.

(a) Set B_{1} := B_{FS}(ϕ_{0}, β^{2}r) (radius β√r in d_{FS}) and B_{2} := B_{FS}(ψ, (1−β)^{2}r) (radius (1−β)√r). For every u ∈𝒰^{n} and every [ϕ] ∈ B_{1}, if [V_{u}ϕ] ∈ B_{2}, then d_{FS}([V_{u}ϕ_{0}], [ψ]) ≤ d_{FS}([V_{u}ϕ_{0}], [V_{u}ϕ]) +d_{FS}([V_{u}ϕ], [ψ]) < β√r+ (1−β)√r = √r, so [V_{u}ϕ_{0}] ∈ B_{FS}(ψ, r). Consequently, ∫_{ℂPd−1} 1_{B1}([ϕ])1_{B2}([V_{u}ϕ]) dµ_{Haar}([ϕ])≤µ_{Haar}(B_{1}) 1_{BFS(ψ,r)}([V_{u}ϕ_{0}]). Averaging over u ∈𝒰^{n}, dividing by µ_{Haar}(B_{1}) = β^{2(d−1)}r^{d−1}, and applying Cauchy–Schwarz on L^{2}_{0}(ℂP^{ d−1}) with ‖T^{n}|_{L}2_{0}‖_{op}≤e^{−γSn} and ‖1_{B}−µ(B)‖_{2}≤√µ(B) gives

$$
(T^n\mathbf1_{B_{\mathrm{FS}}(\psi,r)})([\phi_0])\ge\frac{\langle\mathbf1_{B_1},T^n\mathbf1_{B_2}\rangle}{\mu_{\mathrm{Haar}}(B_1)}\ge\mu_{\mathrm{Haar}}(B_2)-e^{-\gamma_S n}\sqrt{\frac{\mu_{\mathrm{Haar}}(B_2)}{\mu_{\mathrm{Haar}}(B_1)}},
$$

which is (8.101). The symmetric upper sandwich with B_{2}^{+}:= B_{FS}(ψ, (1 + β)^{2}r) yields uniform convergence to r^{d−1} as n →∞.

(b) Set B_{sm}:= B_{FS}(ψ,(1)/(64)ζ) (d_{FS}-radius (1)/(8)√ζ) and A_{in}:= {[ϕ] : (5)/(8)√ζ≤d_{FS}([ϕ], [χ]) ≤ (7)/(8)√ζ}. For every [ϕ] ∈ B_{sm} and u ∈𝒰^{n}, if [V_{u}ϕ] ∈ A_{in} then the triangle inequality forces (1)/(2)√ζ ≤ d_{FS}([V_{u}ψ], [χ]) ≤ √ζ, i.e. [V_{u}ψ] ∈ A_{tgt}(χ; ζ). Applying the exact same inner-product bound with µ_{Haar}(A_{in}) = c_{ann}(d)ζ^{d−1} and µ_{Haar}(B_{sm}) = 64^{−(d−1)}ζ^{d−1} yields

$$
(T^n\mathbf1_{A_{\mathrm{tgt}}(\chi;\zeta)})([\psi])\ge c_{\mathrm{ann}}(d)\zeta^{d-1}-e^{-\gamma_S n}\sqrt{c_{\mathrm{ann}}(d)}\,8^{d-1},
$$

which is ≥ (1)/(2)c_{ann}(d)ζ^{d−1} whenever (8.102) holds.

Next, we settle the noiseless passive milestone (p = 0) completely: proving that fixed passive branch weights impose an unavoidable early-readout penalty strictly above ε^{d−1} for both sharp readout (η= 0) and every fixed partial dephasing (λ ∈(0, 1]), while proving via exterior-square purification and closed-form Sobolev H^{2}(S^{2}) analysis that unmodified passive coherent Lüders (λ = 0) breaks through this obstruction and achieves the exact universal optimum Ω(ε) in d = 2.

Theorem 8.29 (Passive Early-Readout Obstruction vs. Exact Ω(ε) Passive Coherent Lüders Achievement at p = 0). Fix d ≥2, a symmetric finite unitary control alphabet 𝒰 (A = |𝒰| ≥2, uniform control weight p_{u} =p_{0} = (1−q)/(A), fixed readout weight q∈(0, 1)), and canonical control-prefix growth rate Λ_{ctrl}∈(1, A] as in Theorem 8.23(b)(iv).

<!-- Source PDF page 105 -->

(a) Unavoidable passive early-readout obstruction (η =0 and every fixed λ∈(0, 1], all p∈

[0, 1]): Consider either sharp readout (η = 0, p ∈ [0, 1]) or blurred readout (η ∈ (0, 1)) with partial dephasing λ∈(0, 1] (including classical confusion λ=1) and any p∈[0, 1] (setting λ_{eﬀ} :=1 when η =0 and λ_{eﬀ} :=λ when η ∈(0, 1)). Then for every candidate-independent prefix-free protocol ℒ ⊂(𝒰∪ℳ)^{∗} (and even every ψ-dependent stopping tree ℒ(ψ)), whenever (dε)/(λ_{eﬀ}(1+dε)) ≤ (1)/(2), there exists a canonical witness σ_{ψ∗}(ε) whose maximum pooled detecting weight obeys

```text
( )(d−1)(log(1/(1−q)))/(log Λctrl)
W_{pool}^{best}(ε, p; η, λ) ≤ C_{early}(d, 𝒰, q) ε^{d−1} (ε)/(λ_{eﬀ}) . (8.104)
```

In particular, for sharp readout (η = 0) and for every fixed λ ∈ (0, 1], passive pooling cannot achieve Ω(ε^{d−1}): the pooled weight exponent is strictly bounded below by

```text
s^{early}_{pool,low} := (d −1) 1 +(log 1/(1 −q))/(log Λ_{ctrl})( )) > d −1. (8.105)
```

(b) First-readout protocol at p = 0, η= 0 and exact Gambler’s-Ruin / SPRT sharpening suffix

at η∈(0, 1): Assume 𝒰 has spectral gap γ_{S}> 0 on L^{2}_{0}(ℂP^{ d−1}).

(i) At p=0, η=0, the single candidate-independent complete countable prefix-free first-readout tree ℒ_{ﬁrst}:= {um_{j}: u ∈𝒰^{∗}, j∈{1, . . . , d}} (∑_{w∈ℒﬁrst}E_{w}= I_{d}) eliminates the single-word log A penalty completely: for every margin fraction η_{0}∈(0, 1) and every trace-one candidate σ ∈𝒮_{−}(ε) (canonical or general), setting r_{gen}(ε, η_{0}) := ((1−η_{0})ε)/(1+dε)

and accepting S(σ) := {um_{j} ∈ℒ_{ﬁrst} : tr(σÊ_{umj}) ≤−η_{0}ε} achieves simultaneously tr(σÊ_{S(σ)}) ≤−η_{0}ε and

$$
\operatorname{tr}(E_{S(\sigma)})\ge\frac d2\left(\frac{r_{\mathrm{gen}}(\varepsilon,\eta_0)}4\right)^{d-1}(1-q)^{L_{\mathrm{ball}}(r_{\mathrm{gen}}(\varepsilon,\eta_0))}=\Omega_{d,\eta_0,q,\gamma_S}\left(\varepsilon^{s^{(0,0)}_{\mathrm{pool,ach}}}\right),\tag{8.106}
$$

where s^{(0}_{pool}^{,0)}_{,ach}:= (d −1)(1 +(log(1/(1−q)))/(γ_{S})).

(ii) At p=0, η ∈(0, 1) (and every λ∈[0, 1]), whenever α> (1)/(2) (all η ∈(0, 1) in d=2; all η< (d)/(2(d−1)) for d ≥3), define the candidate-independent prefix-free Gambler’s-Ruin / SPRT stopping tree ℒ_{SPRT}(m): after the first readout m_{j} (after prefix u ∈𝒰^{∗}), run readouts until either the net excess K_{j}−K_{other} reaches m (accepting leaf uw^{′}) or any control letter occurs (aborting leaf). Then for every j, the pooled suffix effect E_{𝒜j,m} := ∑_{w}′_{∈𝒜j,m}E_{w}′ is diagonal in {P_{l}} (identical for all λ ∈ [0, 1]) with exact target eigenvalue

```text
⟨e_{j}|E_{𝒜j,m}|e_{j}⟩ = z^{m}, z :=_{1 +}√_{1 −}^{2}_{4}^{qα}_{q2α(1 −α)} > qα, (8.107)
```

and off-target eigenvalues ⟨e_{l}|E_{𝒜j,m}|e_{l}⟩≤ ρ^{−2m}z^{m} (l ≠ j). Setting s^{SPRT}_{pool,ach} :=

s_{pool}^{(0,0)}_{,ach}+(log(1/z))/(2 log ρ) and choosing m =⌈(log(2(d−1)/(rgenη_{0})))/(2 log ρ)⌉ yields $\operatorname{tr}(E_{S(\sigma)})=\Omega\left(\varepsilon^{s^{\mathrm{SPRT}}_{\mathrm{pool,ach}}}\right)$

with tr(σÊ_{S(σ)}) ≤−(η_{0})/(2)ε, strictly improving the single-word sharpening exponent (log(1/(qα)))/(2 log ρ).

(c) Universal arbitrary-d exterior-square purification and exact Ω(ε) passive coherent Lüders

achievement in d = 2:

(i) Universal purification law (all d ≥ 2, η ∈ (0, 1)): For the passive coherent Lüders instrument ℐ_{0,η,0} (p = λ = 0) on M_{d}(ℂ), define the dimension-independent contraction

<!-- Source PDF page 106 -->

factor θ_{pur}:= 1 −q(1 −√1 −(1 −η)^{2})∈(0, 1). For every T ≥0 and every δ> 0,

```text
∑ tr(E_{w})√tr(Λ^{2} ̂E_{w}) ≤ √(^{d})θ_{pur}^{T} , ∑ tr(E_{w}) ≤ √(d^{2}(d −1))/(2 δ)θ_{pur}^{T} .
_{w∈ℬ}T^{2}_{w∈ℬ}T
1−λmax( Êw)>δ
(8.108)
```

(ii) Exact Ω(ε) passive achievement on the unmodified depth-T tree ℬ^{T} (d = 2): Set c:=1 −η ∈(0, 1), and on S^{2∼}=ℂP^{1} define the closed-form Sobolev H_{0}^{2}(S^{2}) upper bounds

$$
\begin{aligned}M_2^*(\eta)&:=1+\sqrt2\,c+c\sqrt{\frac{1+c^2}{1-c^2}},\\ M_2(\eta)&:=\sqrt{\frac{(1-c^2)^2(1+3c^2)}{2}\left[\frac1{(1-c)^5}+\frac1{(1+c)^5}\right]}+2\sqrt2\,g_{\max}(c)\\&\quad+\frac{3c(1-c^2)^{3/2}}2\max\left\{\frac{4c}{(1-c)^4},\frac2{(1-c)^3},4c+2\right\},\end{aligned}\tag{8.109}
$$

where $g_{\max}(c):=\max_{z\in[-1,1]}\frac{3c(1-c^2)^2\sqrt{1-z^2}}{2(1-cz)^4}$ (attained at $z_*=\frac{-1+\sqrt{1+48c^2}}{6c}$), and let

‖∆W‖_{L}2_{(S}2_{)} be the L^{2}-norm of ∆(W_{0} +W_{1}) with W_{0}(z) = ((1−c^{2})^{2})/(2(1−cz)^{3}) , W_{1}(z) = W_{0}(−z). Whenever

```text
κ^{∗} := (1 −q)e^{−γS}+ qM_{2}^{∗}(η) < 1, κ := (1 −q)e^{−γS}+ qM_{2}(η) < 1,
c_{0} := 1 −(q‖∆W‖_{L}2)/(1 −κ) > 0 (8.110)
```

(which holds for every fixed q ∈(0, 1) at all sufficiently large η <1, for every fixed η ∈ (0, 1) at all sufficiently small q > 0, and explicitly with zero hidden constants on d = 2 LPS at (q = (1)/(7), η = (9)/(10)) [κ^{∗} = 0.8164, κ = 0.9154, c_{0} ≥ 0.8185] and at (q = (1)/(200), η = (1)/(2)) [κ^{∗} = 0.7534, κ = 0.8683, c_{0} ≥ 0.8755]; verify_10 [10.2]), there exists a single candidate-independent depth T = T(ε)= T_{1}+ T_{2} = O_{q,η,γS}(log(1/ε)) such that on the unmodified full depth-T tree ℒ_{T} = ℬ^{T}, every trace-one candidate σ∈𝒮_{−}(ε) admits an accepting subset S(σ) ⊆ℬ^{T} achieving simultaneously

```text
tr(E_{S}^{(0}_{(}^{,η,}_{σ)}^{0)}) ≥_{16 }^{c0} (1 −δ_{2})(ε)/(1 + 2ε) = Ω(ε), tr(σÊ_{S}^{(0}_{(}^{,η,}_{σ)}^{0)}) ≤−(1)/(4)ε (8.111)
```

(with δ_{2}= o(ε)). In particular, on d = 2 LPS at (q= (1)/(7), η= (9)/(10), p = 0), passive coherent Lüders achieves the universal optimal weight scaling Ω(ε) (specifically tr E_{S(σ)}≥cε for every fixed 0 < c < (c_{0})/(16) at all sufficiently small ε > 0, thus meeting every scaled budget W_{min}= c^{′}ε with 0 < c^{′}≤c and every power budget W_{min}= ε^{1+ν} with fixed ν>0 eventually, without claiming the unit-coefficient budget W_{min}= ε), strictly separating its critical weight exponent 1 from both passive classical confusion (λ=1) and sharp readout (η= 0), which fail every budget c^{′}ε^{s} for all s < 1 +(log(7/6))/(log 5) ≈1.0958 by (a).

Proof. (a) By Theorem 8.27(d)(i), it suffices to bound a fixed prefix-free family ℒ. Pure-control leaves u ∈𝒰^{∗} have Ê_{u} = (1)/(d)I_{d} and infidelity 1 −(1)/(d) ≥ (1)/(2) ≥ (dε)/(1+dε) (when ε ≤ (1)/(d), and even more directly whenever (dε)/(λ_{eﬀ}(1+dε)) ≤ (1)/(2), since 1− (1)/(d) ≥ (1)/(2) ≥ (dε)/(1+dε)). Every other leaf w ∈ℒ splits uniquely at its first readout as w = um_{j}w^{′} (u ∈𝒰^{∗}). By Proposition 7.3 (at η = 0) and Lemma 8.17(c) (at η ∈ (0, 1), λ ∈ (0, 1]), its infidelity obeys f_{w}(ψ) ≥ λ_{eﬀ}min_{l∈{1,...,d}}(1− |⟨e_{l}|V_{u}ψ⟩|^{2}). Moreover, deleting adjacent inverses bb^{−1} and commuting q_{B}q_{A}→q_{A}q_{B} inside u (as in Theorem 8.23(b)(iv)) maps u to a canonical prefix ũ of length ≤|u| without increasing

<!-- Source PDF page 107 -->

min_{l}(1−|⟨e_{l}|V_{u}ψ⟩|^{2}). Let N_{ctrl}(n_{0}−1) denote the number of canonical prefixes of length < n_{0}; by the Perron–Frobenius control-prefix growth bound of Theorem 8.23(b)(iv), N_{ctrl}(n_{0} − 1) ≤ C_{1}Λ_{ctrl}^{n0−1}. Set τ_{∗} := (dε)/(1+dε) and r̃:= τ_{∗}/λ_{eﬀ} ≤ (1)/(2), and choose n_{0} ≥ 1 maximal such that

d N_{ctrl}(n_{0} −1) ̃r^{d−1}≤ (1)/(2) (giving n_{0}= (d−1)/(log Λ_{ctrl})log((λ_{eﬀ})/(ε)) −O(1)). Let

$$
\Omega_{n_0}:=\mathbb CP^{d-1}\setminus\bigcup_{\substack{\tilde u\ \mathrm{canon.}\\|\tilde u|<n_0}}\bigcup_{l=1}^d B_{\mathrm{FS}}(V_{\tilde u}^*e_l,\tilde r),
$$

so µ_{Haar}(Ω_{n0}) ≥ 1− (1)/(2) = (1)/(2). For every [ψ] ∈ Ω_{n0}, every pure-control leaf and every leaf w = um_{j}w^{′} with |u| < n_{0} obeys f_{w}(ψ) ≥ λ_{eﬀ}r̃= τ_{∗}, whence [τ_{∗}−f_{w}(ψ)]_{+} = 0. Therefore, on Ω_{n0} the positive-part upper bound G_{∗}(ψ) of Theorem 8.27(b) reduces exclusively to the subset ℒ_{≥n0} := {w ∈ℒ : w has a prefix in 𝒰^{n0}}. Because ℒ_{≥n0} is prefix-free and every w ∈ ℒ_{≥n0} extends some u ∈𝒰^{n0}, the same descendant argument as in Theorem 8.27(a) yields ∑_{w∈ℒ≥n0}E_{w} ≤∑_{u∈𝒰}n_{0}E_{u} =(1 −q)^{n0}I_{d}, so tr(E_{ℒ≥n0})≤d(1 −q)^{n0}. Integrating G_{∗}(ψ) over

Ω_{n0} (bounded above by the integral over all of ℂP^{d−1} via (8.94)) and dividing by µ_{Haar}(Ω_{n0}) ≥ (1)/(2) furnishes [ψ_{∗}] ∈Ω_{n0} with

$$
G_*(\psi_*)\le2\,\mathbb E_{[\psi]}[G_*(\psi;\mathcal L_{\ge n_0})]\le2d\left(\frac{d\varepsilon}{1+d\varepsilon}\right)^{d-1}(1-q)^{n_0},
$$

which simplifies to (8.104)–(8.105).

(b) For (i), given σ ∈𝒮_{−}(ε) with λ_{min}(σ) = −m ≤−ε and ground eigenvector |ψ⟩, let σ̃ = aσ+ (1 −a)(I_{d})/(d) ∈𝒮_{−}^{=}(ε) (a = (1+dε)/(1+dm) ∈ (0, 1]) as in Lemma 8.22(c); then ∆_{σ}̃ ≤ 1 + dε

(Lemma 8.7(a)) and tr(σÊ)≤tr(̃σÊ) whenever tr(̃σÊ)<0. Hence any pure state |ϕ⟩⟨ϕ| with 1 −|⟨ψ|ϕ⟩|^{2} ≤ r_{gen}(ε, η_{0}) = ((1−η_{0})ε)/(1+dε) obeys ⟨ϕ|σ|ϕ⟩≤⟨ϕ|σ̃|ϕ⟩≤−ε + (1 + dε)r_{gen} = −η_{0}ε. In

ℒ_{ﬁrst}, every leaf um_{j} with |u| = n has tr E_{umj} = p^{n}_{0}q= ((1−q)^{n}q)/(A^{n}) and Ê_{umj} = V_{u}^{∗}P_{j}V_{u}. Summing over all n ≥L_{ball}(r_{gen}) and j∈{1, . . . , d} via Lemma 8.28(a) cancels A^{n} identically and gives

```text
∑∞ ∑d ( ) ( )_{d−1}
tr(E_{S(σ)}) ≥ (1 −q)^{n}q T^{n}1_{BFS(ψ,rgen)} (e_{j}) ≥ (d)/(2) (^{r}gen)/(4) (1 −q)^{Lball(rgen)},
n=L_{ball}(rgen) j=1
```

proving (8.106). For (ii), every readout-only word w^{′} ∈𝒜_{j,m} has diagonal effect E_{w}′ =

$q^{|w'|}\prod_{t=1}^{|w'|}F_{j_t}$ independent of λ ∈ [0, 1] (Lemma 8.17(b)). On |e_{j}⟩, each outcome m_{j} multiplies the eigenvalue by qα and increments K_{j}−K_{other} by +1, while any outcome m_{l} (l ≠ j, summed over all d −1 values) multiplies by q(d −1)β=q(1 −α) and decrements by −1, and any control letter aborts. Letting z∈(0, 1) be the exact total |e_{j}⟩-weight of all paths advancing K_{j} −K_{other} from 0 to +1 without aborting, first-step decomposition gives z= qα + q(1 −α)z^{2}, whose unique root in (0, 1) is (8.107) (strictly exceeding qα since q^{2}α(1−α) > 0). By the strong Markov property (decomposition at first hitting times of +1, . . . , +m), ⟨e_{j}|E_{𝒜j,m}|e_{j}⟩= z^{m}. For every l ≠ j and every w^{′} ∈𝒜_{j,m}, K_{j}−K_{l} ≥ K_{j}−K_{other} = m, so ⟨e_{l}|E_{w}′|e_{l}⟩/⟨e_{j}|E_{w}′|e_{j}⟩ = (β/α)^{Kj−Kl}≤ρ^{−2m}; summing over w^{′}∈𝒜_{j,m} yields ⟨e_{l}|E_{𝒜j,m}|e_{l}⟩≤ρ^{−2m}z^{m}, whence every leaf in 𝒜_{j,m} has infidelity ≤(d −1)ρ^{−2m} with P_{j}. Pairing with ℒ_{ﬁrst} proves (ii).

(c) Proof of (i) (universal exterior-square purification): For any E∈Herm_{+}(ℂ^{d}), its second exterior power Λ^{2}E∈Herm_{+}(Λ^{2}ℂ^{d}) has eigenvalues√ {λ_{i}λ_{j}}_{1≤i<j≤d} and satisfies Λ^{2}(AEA^{∗})=

(Λ^{2}A)(Λ^{2}E)(Λ^{2}A)^{∗}. Unitary controls satisfy tr(Λ^{2}Φ_{u}^{(0)†}(E)) = p_{u}√tr(Λ^{2}E), summing over

u∈𝒰 to (1 −q)√tr(Λ^{2}E). For the d Lüders readouts Φ^{(0)}_{mj}^{†}(E)=qF^{ 1}_{j}^{/2}EF_{j}^{1/2}, on each basis wedge e_{a} ∧e_{b} (a<b) the operator Λ^{2}F_{j} has eigenvalue αβ when j ∈{a, b} and β^{2} otherwise. Summing over j= 1, . . . , d gives the exact scalar operator identity

```text
∑d ( )
Λ^{2}F_{j} = 2αβ + (d −2)β^{2} I_{Λ}2_{ℂ}d = (1 −(1 −η)^{2})/(d)I_{Λ}2_{ℂ}d,
j=1
```

<!-- Source PDF page 108 -->

using α = 1 −(d−1)/(d)η and β= (η)/(d). Applying Cauchy–Schwarz over j= 1, . . . , d yields

$$
\sum_{j=1}^{d}\sqrt{\operatorname{tr}\!\left(\Lambda^2\Phi_{m_j}^{(0)\dagger}(E)\right)}
\ \le\ q\sqrt{d}\sqrt{\operatorname{tr}\!\left(\Lambda^2 E\sum_{j=1}^{d}\Lambda^2 F_j\right)}
\ =\ q\sqrt{1-(1-\eta)^2}\,\sqrt{\operatorname{tr}(\Lambda^2 E)}.
$$

Adding controls and readouts gives ∑_{b∈ℬ}√tr(Λ^{2}Φ^{†}_{b}(E)) ≤θ_{pur}√tr(Λ^{2}E). Inducting on T ≥0

from E_{∅} =I_{d} (tr(Λ^{2}I_{d})=(^{d}_{2})) proves the first inequality in (8.108). Since every Ê ∈𝒟(ℂ^{d}) has λ_{max}( Ê)≥ (1)/(d), tr(Λ^{2} ̂E)≥λ_{max}( ̂E)(1 −λ_{max}( ̂E))≥ (1)/(d)(1 −λ_{max}( ̂E)), so Markov’s inequality immediately yields the second inequality in (8.108).

Proof of (ii) (Sobolev H^{2}(S^{2}) proof of Ω(ε) in d=2): Identify ℂP^{1} with the unit sphere S^{2} equipped with normalized Haar area measure dµ = (dz dφ)/(4π) (z = |ψ_{0}|^{2}−|ψ_{1}|^{2} ∈ [−1, 1]) and round Laplace–Beltrami operator ∆ (whose eigenvalues on the spherical-harmonic spaces ℋ_{ℓ} are −ℓ(ℓ+1)). First, for every f = ∑_{ℓ≥1}∑_{m}^{ℓ}_{=−ℓ}c_{ℓm}Y_{ℓm} ∈ H_{0}^{2}(S^{2}) (zero mean), the

spherical-harmonic addition theorem ∑^{ℓ}_{m=−ℓ}|Y_{ℓm}(x)|^{2} = 2ℓ+1, Cauchy–Schwarz, and the exact telescoping sum ∑^{∞}_{ℓ=1}(2ℓ+1)/(ℓ^{2}(ℓ+1)^{2}) = ∑^{∞}_{ℓ=1}((1)/(ℓ^{2})−(1)/((ℓ+1)^{2}) ) = 1 give the sharp constant-1 Sobolev embedding

```text
‖f‖_{L}∞_{(S}2_{)} ≤‖∆f‖_{L}2_{(S}2_{)} ∀f ∈H_{0}^{2}(S^{2}). (8.112)
```

Likewise, λ_{1}(−∆) = 2 on H_{0}^{2}(S^{2}) yields ‖∇f‖_{L}2≤ \frac{1}{\sqrt{2}}‖∆f‖_{L}2 and ‖f‖_{L}2≤ (1)/(2)‖∆f‖_{L}2.

Next, on pure states [u] ∈S^{2}, one backward Heisenberg step K_{b}^{∗}|u⟩ induces the Markov kernel (𝒫g)([u]) :=∑_{b∈ℬ}‖K_{b}^{∗}u‖^{2}g([K_{b}^{∗}u]) = (1−q)(Tg)([u])+q(ℳ_{Lud}^{∗} g)([u]), where (ℳ^{∗}_{Lud}g)(z, φ) = p_{0}(z)g(ψ_{0}(z), φ) + p_{1}(z)g(ψ_{1}(z), φ) with p_{0}(z) = (1+cz)/(2), p_{1}(z) = (1−cz)/(2), ψ_{0}(z) = (z+c)/(1+cz), ψ_{1}(z) = (z−c)/(1−cz) (c = 1−η). Its L^{2}(S^{2})-adjoint (density pushforward) is 𝒫^{∗} = (1−q)T +qℳ_{Lud} with (ℳ_{Lud}f)(z, φ) = W_{0}(z)f(ϕ_{0}(z), φ)+W_{1}(z)f(ϕ_{1}(z), φ), where ϕ_{0}(z) = (z−c)/(1−cz) = ψ_{0}^{−1}(z),

ϕ_{1}(z) = ψ_{1}^{−1}(z), conformal area Jacobian J_{j}(z) := ϕ^{′}_{j}(z) = (1−c^{2})/((1∓cz)^{2}) , and weight W_{j}(z) :=

p_{j}(ϕ_{j}(z))J_{j}(z) = ((1−c^{2})^{2})/(2(1∓cz)^{3}) . Because each ϕ_{j} and ψ_{j} is a conformal Möbius diffeomorphism

of S^{2}, the 2D Laplacian transforms conformally with zero first-order distortion (∆(f∘ϕ_{j}) = J_{j} (∆f∘ϕ_{j})) and the Dirichlet energy is conformally invariant (‖∇(f∘ϕ_{j})‖_{L}2= ‖∇f‖_{L}2).

We bound ‖∆(ℳ_{Lud}f)‖_{L}2 for f ∈H_{0}^{2}(S^{2}) by expanding

$$
\Delta(W_j(f\circ\phi_j))=W_jJ_j(\Delta f\circ\phi_j)+2\langle\nabla W_j,\nabla(f\circ\phi_j)\rangle+(\Delta W_j)(f\circ\phi_j)\colon
$$

• Leading term: By pointwise Cauchy–Schwarz, ||∑_{j}W_{j}J_{j}(∆f∘ϕ_{j})||^{2}≤(∑_{j}W_{j}J_{j}) ∑_{j}W_{j}J_{j}|∆f∘

ϕ_{j}|^{2}. The even convex function ∑_{j}W_{j}J_{j} = ((1−c^{2})^{3})/(2)[(1 −cz)^{−5}+ (1 + cz)^{−5}] maximizes at z= 1, while substituting u = ϕ_{j}(z) (dµ(u) = J_{j}(z)dµ(z)) gives

```text
∫ ∑W_{j}J_{j}|∆f∘ϕ_{j}|^{2}dµ = ∫ [W_{0}(ψ_{0}(u)) + W_{1}(ψ_{1}(u))]|∆f(u)|^{2}dµ ≤ (1 + 3c^{2})/(1 −c^{2})‖∆f‖^{2}_{L2},
^{S2} j^{S2}
```

since W_{0}(ψ_{0}(u)) + W_{1}(ψ_{1}(u)) = (1+3c^{2}u^{2})/(1−c^{2}).

• Gradient term: |∇W_{0}(z)| =√1 −z^{2}|W_{0}^{′}(z)| ≤g_{max}(c) and symmetry |∇W_{1}(z)| = |∇W_{0}(−z)|

give ‖2∑_{j}⟨∇W_{j}, ∇(f∘ϕ_{j})⟩‖_{L}2≤4g_{max}(c)‖∇f‖_{L}2≤2√2 g_{max}(c)‖∆f‖_{L}2.

• Laplacian term: ∆W_{0}(z)/√J_{0}(z)= (3c(1−c^{2})^{3/2})/(2)(4c(1−z^{2})−2z(1−cz))/((1−cz)^{4}). On [0, 1], both numerator

terms are nonnegative so the ratio is ≤ max{(4c)/((1−c)^{4}) ,(2)/((1−c)^{3}) }; on [−1, 0], 1 −cz ≥ 1 so the ratio is ≤4c + 2. Changing variables u = ϕ_{j}(z) and using 2‖f‖_{L}2≤‖∆f‖_{L}2 yields the third term in M_{2}(η).

<!-- Source PDF page 109 -->

Similarly, for ℳ^{∗}_{Lud}g (g∈H^{2}(S^{2})), since p_{0} + p_{1}=1 implies ℳ^{∗}_{Lud}1=1, replacing g by g̃:= g−∫g dµ ∈H_{0}^{2}(S^{2}) preserves ∆(ℳ^{∗}_{Lud}g) = ∆(ℳ_{Lud}^{∗} g̃). Here ∑_{j}p_{j}(z)J_{ψj}(z) = ∑_{j}p_{j}(ϕ_{j}(z)) =

(1−c^{2})/(1−c^{2}z^{2}) ≤1, so the leading term has L^{2}-norm ≤‖∆̃g‖_{L}2; |∇p_{j}| ≤ (c)/(2) bounds the gradient term by

√2 c ‖∆̃g‖_{L}2; and ∆p_{0}= −cz= −∆p_{1} with (A −B)^{2}≤2(A^{2}+ B^{2}) and max_{u}(J_{0}(u) + J_{1}(u)) =

(2(1+c^{2}))/(1−c^{2}) bounds the Laplacian term by c√(1+c^{2})/(1−c^{2}) ‖∆̃g‖_{L}2, proving ‖∆(ℳ^{∗}_{Lud}g)‖_{L}2≤M_{2}^{∗}(η)‖∆g‖_{L}2.

Because every unitary V_{u} is an isometry of S^{2}, T commutes with ∆ and therefore obeys ‖∆(Tf)‖_{L}2 = ‖T(∆f)‖_{L}2 ≤ e^{−γS}‖∆f‖_{L}2 for every f ∈ H^{2}(S^{2}) (since ∆f ∈ L^{2}_{0}(S^{2})). Under (8.110), both ‖∆(𝒫^{∗}f)‖_{L}2≤κ‖∆f‖_{L}2 (f ∈H_{0}^{2}) and ‖∆(𝒫g)‖_{L}2≤κ^{∗}‖∆g‖_{L}2 (g∈H^{2}) hold strictly. Writing W := W_{0} +W_{1}= ℳ_{Lud}1, the Neumann series ρ_{∞}:= 1+∑^{∞}_{k=0}(𝒫^{∗})^{k}[q(W −1)] converges in H^{2}(S^{2}) to the unique invariant probability density 𝒫^{∗}ρ_{∞} = ρ_{∞} with ‖∆(ρ_{∞}−

1)‖_{L}2≤ (q‖∆W‖_{L2})/(1−κ), whence (8.112) certifies the uniform pointwise lower bound

$$
\inf_{x\in S^2}\rho_\infty(x)\ge1-\lVert\rho_\infty-1\rVert_{L^\infty(S^2)}\ge1-\frac{q\lVert\Delta W\rVert_{L^2}}{1-\kappa}=c_0>0.
$$

Now fix any σ ∈𝒮_{−}(ε) with ground eigenvector |ψ_{0}⟩, set r := (3)/(8)(ε)/(1+2ε), and define the smooth bump g_{r}([ϕ]) := (1 −t/r)^{2}_{+}∈H^{2}(S^{2}) in the exact infidelity coordinate t := 1 −|⟨ψ_{0}|ϕ⟩|^{2}∈[0, 1] (which is Uniform[0, 1] under µ_{Haar}). Direct integration gives 0 ≤g_{r}≤1_{BFS(ψ0,r)}, ∫_{S2} g_{r} dµ = (r)/(3), ∫_{S2} ∆g_{r} dµ = 0, and ‖∆g_{r}‖^{2}_{L2}= (4)/(r)((1)/(3)−(r)/(3)+(2)/(15)r^{2}) ≤ (4)/(3r) (verify_10 [10.2]). Since ∫(𝒫^{T1}g_{r})ρ_{∞}dµ = ∫g_{r}ρ_{∞}dµ ≥ (c_{0}r)/(3) and ∫ρ_{∞}dµ = 1, some y_{∗}∈S^{2} obeys (𝒫^{T1}g_{r})(y_{∗}) ≥ (c_{0}r)/(3). By (8.112), for every

$$
\begin{gathered}x\in S^2,\\(\mathcal P^{T_1}g_r)(x)\ge \frac{c_0r}3-2\lVert\Delta(\mathcal P^{T_1}g_r)\rVert_{L^2}\ge\frac{c_0r}3-\frac4{\sqrt{3r}}(\kappa^*)^{T_1}.\end{gathered}
$$

Choosing $T_1:=\left\lceil\frac{\frac32\log(1/r)+\log(8\sqrt3/c_0)}{\log(1/\kappa^*)}\right\rceil=O(\log(1/\varepsilon))$ ensures (𝒫^{T1}g_{r})(x) ≥ (c_{0}r)/(6) for every x ∈S^{2}.

Next set δ_{2}:= (r)/(4)ρ^{−2T1} and choose $T_2:=\left\lceil\frac{\frac12\log(2/\delta_2)}{\log(1/\theta_{\mathrm{pur}})}\right\rceil=O(\log(1/\varepsilon))$, so by (8.108) the purified

set 𝒢_{2}:={w_{2}∈ℬ^{T2} :1 −λ_{max}( Ê_{w2})≤δ_{2}} carries total trace weight ∑_{w2∈𝒢2}tr E_{w2} ≥2 −1= 1. For any w_{2} ∈𝒢_{2} (with leading eigenvector |u_{1}(w_{2})⟩) and any w_{1} ∈ℬ^{T1}, Lemma 8.22(d) bounds the spectral condition number of K_{w1}K_{w}^{∗}_{1} by ρ^{2T1}, so writing v_{1} := K_{w}^{∗}_{1}u_{1}(w_{2}) gives tr(E_{w1w2}) ≥(1 −δ_{2}) tr(E_{w2})‖v_{1}‖^{2} and

```text
1 −⟨ψ_{0}|Ê_{w1w2}|ψ_{0}⟩≤ (1 −|⟨ψ_{0}|v̂_{1}⟩|^{2})+(δ_{2})/(1 −δ_{2})ρ^{2T1} ≤ (1 −|⟨ψ_{0}|v̂_{1}⟩|^{2})+(r)/(2)
```

(since δ_{2}≤ (1)/(2)). Accepting the subset

```text
S(σ) := {w_{1}w_{2}∈ℬ^{T1+T2}: w_{2}∈𝒢_{2}, [̂v_{1}(w_{1}, u_{1}(w_{2}))] ∈B_{FS}(ψ_{0}, r)}
```

guarantees that every leaf in S(σ) has infidelity ≤ (3)/(2)r = (9)/(16)(ε)/(1+2ε) < (3)/(4)(ε)/(1+2ε), hence tr(σ ̂E_{w}) ≤

tr(̃σÊ_{w}) ≤−ε +(3)/(4)ε = −(1)/(4)ε. Finally, induction on T_{1} yields the exact identity

```text
∑ ‖K_{w}^{∗}_{1}u_{1}‖^{2} g_{r}([K_{w}^{∗}_{1}u_{1}]) = (𝒫^{T1}g_{r})([u_{1}]),
w_{1}∈ℬ^{T}1
```

so

```text
tr(E_{S(σ)}) ≥ (1 −δ_{2}) ∑ tr(E_{w2}) (𝒫^{T1}g_{r})([u_{1}(w_{2})]) ≥ (1 −δ_{2}) · 1 ·(c_{0}r)/(6) = (c_{0})/(16)(1 −δ_{2})(ε)/(1 + 2ε),
w_{2}∈𝒢_{2}
```

proving (8.111). Checking (8.110) as c ↓0 (M_{2}, M_{2}^{∗}= 1 + O(c), ‖∆W‖_{L}2= O(c^{2})) and as q↓0, together with the exact symbolic evaluations on d=2 LPS (verify_10 [10.2]), completes the proof.

<!-- Source PDF page 110 -->

We now carry pooled legal protocols into noisy controls (p > 0) and partially dephased readouts (λ ∈ [0, 1]) across all dimensions d ≥ 2, constructing both our fixed-passive pooled annulus-IFS protocol and candidate-independent actively scheduled protocols.

Theorem 8.30 (Noisy Pooled Protocols: Fixed-Passive Annulus-IFS and Actively Scheduled

Staged Protocols). Fix d≥2, 0<η<1, ρ=√(d−(d−1)η)/(η) >1, and a symmetric finite unitary

control alphabet 𝒰 (A = |𝒰| ≥2) with spectral gap γ_{S}> 0 on L^{2}_{0}(ℂP^{ d−1}).

(a) Fixed-passive pooled annulus-IFS protocol across the full noisy crossover (λ ∈ [0, 1], all

d ≥ 2, all σ ∈𝒮_{−}(ε)): For the fixed stationary passive instrument ℐ_{p,η,λ} with uniform control weights p_{u}=p_{0}= (1−q)/(A) and readout weight q∈(0, 1), define the pooled achievable exponent

```text
s^{∗}_{pool,ach} := (d −1) 1 +(log 1/(1 −q))/(γ_{S})( )) + (log 1/(qα))/(2 log ρ)( ). (8.113)
```

For every ν > 0 and fractional slack θ ∈ (0, 1), there exist constants c > 0, ε_{0} > 0, c_{mar} > 0, and c_{p} > 0 completely uniform in λ ∈ [0, 1] such that for all ε ∈ (0, ε_{0}], all λ ∈ [0, 1], and all 0 ≤ p ≤ p_{op}(ε; η, λ) – where p_{op}(ε; η, λ) ≥ c_{p}(ε)/(1+log_{+}(λ/ε)) globally

and p_{op}(ε; η, λ) = (1 −θ)(dγ_{S})/(d−1)(1 −o(1))(ε)/(log(λ/ε)) uniformly as λ/ε →∞ – there is a single candidate-independent depth T = T(ε, λ) = O_{d,η,γS,ν}(log(1/ε)) such that on the fixed-depth tree ℒ_{T} =(𝒰∪ℳ)^{T}, every σ ∈𝒮_{−}(ε) admits an accepting subset S(σ)⊆ℒ_{T} achieving simultaneously

```text
tr(E_{S}^{(p,η,λ}_{(σ)}^{)}) ≥ c ε^{(1+ν)s∗pool,ach}, tr(σÊ_{S}^{(p,η,λ}_{(σ)}^{)}) ≤−c_{mar} ε (8.114)
```

(with c_{mar}= θ −o(1) as λ/ε →∞). At λ = 1 (classical confusion) when α > (1)/(2), replacing the final readout block m^{r}_{j} by the Gambler’s-Ruin / SPRT suffix 𝒜_{j,r} of Theorem 8.29(b)(ii)

sharpens (8.113) to s^{SPRT}_{pool,ach}:= (d −1)(1 +(log(1/(1−q)))/(γ_{S}))+(log(1/z))/(2 log ρ) < s_{pool}^{∗}_{,ach} over the exact

same operating range p ≤(1 −θ)(dγ_{S})/(d−1)(1 −o(1))(ε)/(log(1/ε)).

(b) Candidate-independent actively scheduled protocols (q_{t}∈{0, 1}, all probabilities explicitly

charged): Consider candidate-independent sequential protocols that schedule pure uniform-random control steps (q_{t} = 0, each u ∈𝒰 applied with probability 1/A and per-gate depolarization p) and pure readout steps (q_{t}= 1, measuring {F_{j}} with update Φ^{(}_{m}^{η,λ}_{j}^{)}):

(i) Exact Ω(ε^{d−1}) at the logarithmic noise scale (all d ≥2, all η∈(0, 1), all λ ∈[0, 1]): Fix any fractional noise slack θ∈(0, 1), set the θ-dependent target cap radius r_{0}:= (θε)/(4(1+dε)) and control block length n := L_{ball}(r_{0}), and define the majority-readout parameters

```text
m_{req} := ⌈(log (4(d−1)(1+dε))/(θε))/(2 log ρ)( )⌉ ≥ 1, M := max{⌈(2m_{req})/(1 −η)⌉, ⌈(8 log(2(d −1)))/((1 −η)^{2})⌉}.
```

Applying n uniform random controls (q_{t}= 0) followed by M repeated readouts (q_{t}= 1, pooling all M-outcome strings with min_{l≠j}(K_{j}−K_{l}) ≥ m_{req}) yields a single finite-depth candidate-independent protocol achieving, for every ε > 0, every λ ∈[0, 1], every 0 ≤p ≤ ((1−θ)dε)/((1+dε)L_{ball}(r_{0})) = (1 −θ)(dγ_{S})/(d−1)(1 −o(1))(ε)/(log(1/ε)), and every σ∈𝒮_{−}(ε),

```text
( ) ( )d−1 ( ) ( )
tr E_{S}^{(p,η,λ}_{(σ)}^{)} ≥ (d)/(4) (θε)/(16(1 + dε)) = Ω_{d,θ} ε^{d−1} , tr σÊ_{S}^{(p,η,λ}_{(σ)}^{)} ≤−(θ)/(2)ε,
(8.115)
```

matching the universal pooled-weight ceiling of Theorem 8.27(b) to the exact exponent d −1 (and strengthening the −(θ)/(4)ε margin across every θ∈(0, 1)).

<!-- Source PDF page 111 -->

(ii) Near-optimal Ω(ε^{1+ν}) at the linear noise scale p = Θ(ε) (d = 2, λ = 0, every η∈(0, 1)): In d=2, scheduling M_{∗}−1 alternating rounds of L_{ann}(ζ) uniform random controls (q_{t}= 0) and the symmetric two-sided Gambler’s-Ruin stopping rule |K_{0}−K_{1}| = k_{ann}(ζ) on pure readouts (q_{t}=1, almost surely terminating with exact ∑E_{w}=I_{2}), followed by one final ball control block L_{ball}(ζ_{end}) and two-sided SPRT tail |K_{0} −K_{1}|=r_{end}, yields a single candidate-independent countable prefix-free protocol (∑_{w∈ℒ}E_{w} = I_{2}) such that for every ν >0, there exist c_{ν}, c_{p,ν}, c_{mar}>0 such that for all small ε>0, all 0 ≤p ≤c_{p,ν}ε, and all σ∈𝒮_{−}(ε),

```text
tr(E_{S}^{(p,η,}_{(σ)}^{0)}) ≥ c_{ν} ε^{1+ν}, tr(σÊ_{S}^{(p,η,}_{(σ)}^{0)}) ≤−c_{mar} ε. (8.116)
```

Proof. (a) Set ζ_{ann}(ρ) := min{ζ_{0}, (1)/(1+ρ^{2}) , (29)/(1200(1+5ρ^{2}))}, and for any ζ∈(0, ζ_{ann}(ρ)] define the deterministic candidate-independent block lengths L_{0}:= L_{ann}(ζ) (from (8.102)) and k:= k_{ann}(ζ) := ⌊(log((1−ζ)/ζ))/(2 log ρ)⌋≥ 1. For any ray [ϕ^{′}] ∈ A_{tgt}(e_{j}; ζ), we have s^{′2} = 1 −|⟨e_{j}|ϕ^{′}⟩|^{2} ∈ [(1)/(4)ζ, ζ] and

x^{′} := (1 −s^{′2})/s^{′2} ∈ [(1−ζ)/(ζ),(4)/(ζ)]. Because ρ^{2k} ∈ ((1−ζ)/(ρ^{2}ζ),(1−ζ)/(ζ)], the pulled-back ray [ϕ] := [D_{j,k}^{−1}ϕ^{′}]

obeys x := x^{′}ρ^{−2k} ∈ [1,(4ρ^{2})/(1−ζ)], whence c^{2} := |⟨e_{j}|ϕ⟩|^{2} = (x)/(1+x) ≥ (1)/(2) > (1)/(1+ρ) and 1 −c^{2} ≥ (1)/(1+5ρ^{2}) .

Lemma 8.13(b)–(c) (with τ = 1/4, denominator ≥ (29)/(50)) and Lemma 8.17(d) yield the fixed-block contraction factor γ_{ann}(ζ):= (200(1+5ρ^{2}))/(29)ζ ≤ (1)/(6) (halved at λ=0), dephasing step bound

3kλs^{′2}≤3λζ(log(1/ζ))/(2 log ρ), and aligned-block trace retention ≥ (29)/(50)c^{2}(qα)^{k}≥ (29)/(100)(qα)^{k} (verified across 3,000 trials in verify_10 [10.3]).

Given ε, λ, α_{1}, α_{2}, α_{3} obeying the corresponding dephasing budget (identical to (8.67) with

γ_{ann}), set τ_{1} := min{(1)/(4)δ_{safe},α_{1}(ε)/(1+dε)}, $M_*:=\max\left\{1,\left\lceil\frac{\log_+(\frac34\delta_{\mathrm{safe}}/\tau_1)}{\log(1/\gamma_{\mathrm{ann}}(\zeta))}\right\rceil\right\}$, final-cap match ζ_{end} :=

(1)/(2)min{(3)/(4)δ_{safe},τ_{1}γ_{ann}(ζ)^{−(M∗−1)}} (which obeys ζ_{end}≥c^{′}_{ρ}ζ by minimality of M_{∗}), L_{end}:= L_{ball}(ζ_{end}),

and r_{end}:= max{1, ⌈(log(2(d−1)/ζ_{end}))/(2 log ρ)⌉}. Define the single candidate-independent depth

```text
T := (M_{∗}−1)(L_{0} + k)+ L_{end} + r_{end}.
```

Note that when M_{∗}= 1, T = L_{end} + r_{end} with zero double-counting of outer blocks. Given any σ∈𝒮_{−}(ε) with ground eigenvector |ψ_{0}⟩, let S(σ) ⊆ℬ^{T} consist of all words of the form

```text
w = w^{(0)}m^{k}_{j0}· · · w^{(M∗−2)}m^{k}_{jM∗−2}w^{(M∗−1)}m^{r}_{jM}^{end}_{∗−1}
```

such that, setting |ϕ_{−1}⟩ := |ψ_{0}⟩ and |ϕ_{t}⟩ := D_{j}^{−}_{t,k}^{1}V_{w}(t)|ϕ_{t−1}⟩/‖· · · ‖, each (w^{(t)}, j_{t}) (0 ≤ t ≤ M_{∗}−2) satisfies [V_{w}(t)ϕ_{t−1}] ∈ A_{tgt}(e_{jt}; ζ) and [V_{w}(M_{∗−}1)ϕ_{M∗−2}] ∈ B_{FS}(e_{jM∗−1}, ζ_{end}). By the exact backward induction of Theorems 8.19(a) and 8.23(a), every single leaf w∈S(σ) satisfies both tr(σÊ_{w}) ≤−θ(1 −α_{1} −α_{2} −α_{3})(ε)/(1+dε) (hence Ê_{S(σ)} satisfies the identical uniform normalized margin) and tr(E_{w}) ≥((29)/(100))^{M∗−1}p_{0}^{(M∗−1)L0+Lend}(qα)^{(M∗−1)k+rend}. Because each valid tuple (w^{(0)}, j_{0}, . . . , w^{(M∗−1)}, j_{M∗−1}) yields a distinct word in ℬ^{T}, Lemma 8.28(a)–(b) implies

```text
( )M∗−1 ( )d−1
|S(σ)| ≥ (d)/(2)c_{ann}(d) ζ^{d−1} A^{L0} · (d)/(2) (^{ζ}end)/(4) A^{Lend}.
```

Multiplying |S(σ)| by the per-leaf weight bound cancels A^{(M∗−1)L0+Lend} against p_{0}= (1−q)/(A) identically, giving

```text
( ) ( )d−1
tr E_{S(σ)} ≥ (d)/(2) (^{ζ}end)/(4) (1 −q)^{Lend}(qα)^{rend}
[ ]M∗−1
× (29d)/(200)c_{ann}(d) ζ^{d−1} (1 −q)^{L0(ζ)} (qα)^{kann(ζ)} . (8.117)
```

<!-- Source PDF page 112 -->

Because (M_{∗}−1) log(1/ζ) + log(1/ζ_{end}) = log(1/τ_{1}) + (M_{∗}−1)O_{ρ}(1), evaluating (8.117) along the exact two-regime schedule of Theorem 8.23(a) (ζ≍1/[R(log R)^{2}] with α_{i}= 1/ log R for R = λ/ε≥R_{1}, and fixed small ζ_{1} for 0≤R<R_{1}, choosing R_{1} sufficiently large and ζ_{1} sufficiently small that all O(1) per-round constants divide by log(1/γ_{ann}) to ≤ (ν)/(2)s_{pool}^{∗}_{,ach}) yields (8.114) with constants completely uniform in λ ∈[0, 1]. At λ = 1 (α > (1)/(2)), pairing the length-n control layer L_{ball}(r_{0}) with the SPRT suffix 𝒜_{j,r} of Theorem 8.29(b)(ii) gives s^{SPRT}_{pool,ach} directly.

(b) For (i), fix any fractional noise slack θ ∈ (0, 1) and set the θ-dependent target cap radius r_{0} := (θε)/(4(1+dε)) and n := L_{ball}(r_{0}) = (d−1)/(γ_{S})log(1/ε)+O_{d,γS,θ}(1). Because θ ∈ (0, 1) is

fixed, r_{0} = Θ_{θ}(ε) avoids any polylogarithmic loss in r_{0}^{d−1} while retaining the exact leading control length (d−1)/(γ_{S})log(1/ε). Given any σ ∈𝒮_{−}(ε) with λ_{min}(σ) = −m ≤−ε and ground

eigenvector |ψ⟩, form the reduced witness σ̃:= aσ + (1 −a)(I_{d})/(d) ∈𝒮_{−}^{=}(ε) with a := (1+dε)/(1+dm) ∈(0, 1]

(Lemma 8.22(c)), which obeys λ_{min}(̃σ) = −ε, λ_{max}(̃σ) ≤1 + (d −1)ε, and tr(σÊ) ≤tr(̃σÊ) for every Ê∈𝒟(ℂ^{d}) with tr(̃σÊ) < 0. For every good pair (u, j) with V_{u}^{∗}|e_{j}⟩∈B_{FS}(ψ, r_{0}), we have 1 −|⟨ψ|V_{u}^{∗}e_{j}⟩|^{2}< r_{0} and hence

```text
x_{u,j}(̃σ) := tr(σ Ṽ_{u}^{∗}P_{j}V_{u}) < −ε + (1 + dε)r_{0} = −(1 −(θ)/(4))ε.
```

For every 0 ≤ p ≤ ((1−θ)dε)/((1+dε)n) (which satisfies p < 1 since n ≥ 1 and scales as (1 −θ)(dγ_{S})/(d−1)(1 −

o(1))(ε)/(log(1/ε)) as ε ↓ 0), Bernoulli’s inequality yields 1 −(1 −p)^{n} ≤ np ≤ ((1−θ)dε)/(1+dε), so the post-control sharp-readout normalized effect Ê_{u,j}^{(p,0)}= (1 −p)^{n}V_{u}^{∗}P_{j}V_{u}+ (1 −(1 −p)^{n})(I_{d})/(d) satisfies

```text
tr(σ̃Ê_{u,j}^{(p,0)}) = (1 −( p)^{n}x_{u,j})(̃σ) +(1 −(1 −p)^{n})/(d) ( ) )
< −(1 −(θ)/(4))ε +(1 −(1 −p)^{n}) ((1)/(d)+ 1 −(θ)/(4) ε
≤− 1 −(θ)/(4) ε + (1 −θ)ε = −(3θ)/(4)ε
```

for every ε>0 and every θ∈(0, 1) (using (1)/(d)+ (1 −(θ)/(4))ε< (1+dε)/(d)). During the M-readout stage

(q_{t}= 1), let 𝒜_{j,M} := {w^{′}∈ℳ^{M} : min_{l≠j}(K_{j}−K_{l}) ≥m_{req}}. Because (4(d−1)(1+dε))/(θε) > 4, we have m_{req}≥1, so the readout sets {𝒜_{j,M}}^{d}_{j=1} are pairwise disjoint across j. Every w^{′}∈𝒜_{j,M} produces

a diagonal readout effect E_{w}′ = ∑^{d}_{l=1}c_{l}(w^{′})P_{l} (independent of λ ∈ [0, 1] by Lemma 8.17(b)) with c_{l}(w^{′})/c_{j}(w^{′}) = ρ^{−2(Kj−Kl)} ≤ ρ^{−2mreq} for all l ≠ j. Setting π_{l} := c_{l}(w^{′})/ tr(E_{w}′) gives

1 −π_{j}=∑_{l≠j}π_{l}≤(d −1)ρ^{−2mreq}≤ (θε)/(4(1+dε)), and because Φ^{(}_{u}^{p)†} scales traces uniformly by A^{−n},

the composite normalized effect Ê_{uw}′=∑^{d}_{l=1}π_{l} ̂E_{u,l}^{(p,0)} obeys

```text
tr(σ̃Ê_{uw}′) ≤−π_{j}(3θ)/(4)ε + (1 −π(_{j})(1 + (d −1)ε) )
= −(3θ)/(4)ε + (1 −π_{j}) 1 +(d −1 +(3θ)/(4))ε ≤−(3θ)/(4)ε + (1 −π_{j})(1 + dε) ≤−(θ)/(2)ε,
```

whence tr(σÊ_{uw}′)≤tr(̃σÊ_{uw}′)≤−(θ)/(2)ε for every accepted leaf (u, w^{′}) and hence for the pooled effect Ê_{S(σ)} (where S(σ) := {(u, w^{′}) : V_{u}^{∗}|e_{j}⟩∈ B_{FS}(ψ, r_{0}), w^{′} ∈𝒜_{j,M}}). Conditional on eigenstate |e_{j}⟩, (K_{1}, . . . , K_{d}) ∼ Multinomial(M; α, β, . . . , β) has 𝔼[K_{j} −K_{l}] = (α−β)M = (1−η)M and step increments in {−1, 0, +1} (range 2). Since M ≥ (2mreq)/(1−η) gives (1−η)M −m_{req}≥

(1)/(2)(1 −η)M, Hoeffding’s inequality and a union bound over l ≠ j yield

$$
\sum_{w'\in\mathcal A_{j,M}}c_j(w')=\mathbb P_{|e_j\rangle}\left(\min_{l\ne j}(K_j-K_l)\ge m_{\mathrm{req}}\right)\ge1-(d-1)\exp\left(-\frac{(1-\eta)^2M}{8}\right)\ge\frac12
$$

<!-- Source PDF page 113 -->

for every ε > 0 (by M ≥ (8 log(2(d−1)))/((1−η)^{2})). Using pairwise disjointness of {𝒜_{j,M}}^{d}_{j=1}, tr(E_{uw}′) =

A^{−n}tr(E_{w}′)≥A^{−n}c_{j}(w^{′}), and Lemma 8.28(a) at β = (1)/(2) (which bounds the good-pair control weight by ∑^{d}_{j=1}(T^{ n}1_{BFS(ψ,r0)})([e_{j}]) ≥ (d)/(2)(r_{0}/4)^{d−1}), we obtain

```text
( ) ( )_{d−1} ( )d−1 ( )
tr E_{S}^{(p,η,λ}_{(σ)}^{)} ≥ (1)/(2)·(d)/(2) (r_{0})/(4) = (d)/(4) (θε)/(16(1 + dε)) = Ω_{d,θ} ε^{d−1} ,
```

proving (8.115) across every θ∈(0, 1) and every ε > 0.

For (ii), in d = 2 with q_{t} = 1 during readout blocks, consider the candidate-independent two-sided Gambler’s-Ruin stopping rule 𝒜_{±k} := {first time |K_{0}−K_{1}| = k}. Because α > β, |K_{0} −K_{1}| hits k in finite time with probability 1, so ∑_{w}′_{∈𝒜±k}E_{w}′ =I_{2} identically. For every

path w^{′}∈𝒜_{+k} (hitting K_{0} −K_{1}=+k first), its Lüders Kraus operator equals F_{0}^{K0/2}F_{1}^{K1/2}= (αβ)^{K1/2}α^{k/2}D_{0,k} – strictly proportional to D_{0,k} (verify_10 [10.3]) – so every path in 𝒜_{+k} produces the exact same post-filtered normalized effect as m^{k}_{0}! By the classical two-barrier Gambler’s-Ruin formula with drift α > β, the sum of |0⟩-eigenvalues over 𝒜_{+k} equals ℙ_{|0⟩}(hit +

k before −k) = (1−(β/α)^{k})/(1−(β/α)^{2k}) = (1)/(1+ρ^{−2k}) > (1)/(2) (and identically for 𝒜_{−k} on |1⟩). Replacing each fixed

m_{j}^{k}_{t} block in part (a) by 𝒜_{±k} (with q_{t} =0 on control blocks, so (1 −q_{t})=1, and q_{t} =1 on readout blocks, replacing (qα)^{k} by (1)/(1+ρ^{−2k}) > (1)/(2)) transforms (8.117) into

```text
( ) ( ) [ ]M∗−1
tr E_{S}^{(p,η,}_{(σ)}^{0)} ≥ (1)/(2) (^{ζ}end)/(4) (29)/(200)c_{ann}(2) ζ .
```

Because (M_{∗}−1) log(1/ζ)+log(1/ζ_{end}) = log(1/τ_{1})+(M_{∗}−1)O_{ρ}(1), fixing ζ = ζ(ν, η) ∈ (0, ζ_{ann}(ρ)] sufficiently small ensures that all O(1) per-round constants divide by log(1/γ_{ann}^{Lud}(ζ)) to at most ν, proving (8.116) at linear p ≤c_{p,ν}ε.

We now combine Theorems 8.27–8.30 with the all-word sign obstructions of Sections 8.4–8.5 to settle completely what pooling changes about the coherent Lüders noise advantage.

Theorem 8.31 (What Pooling Changes About the Noise Advantage: Structural Preservation and Sharper Shared Budgets). Fix d ≥ 2, 0 < η < 1, and a symmetric spectral-gap control alphabet 𝒰 (A = |𝒰| ≥ 2, γ_{S} > 0) comparing coherent Lüders (λ = 0), partially dephased (λ∈(0, 1)), and classical-confusion (λ=1) updates at the exact same one-step POVM {qF_{j}}, controls, and noise parameters.

(a) Structural sign-reduction check (pooling never beats all-word sign ceilings): For any countable sub-POVM {E_{w}}_{w∈ℒ} drawn from legal words of ℐ_{p,η,λ} and any accepting subset S⊆ℒ, if tr(σE_{S})=∑_{w∈S}tr(σE_{w})<0, then at least one individual leaf w∈S already satisfies tr(σE_{w}) < 0. Consequently, for every aggregate event-weight budget W_{min}> 0,

```text
p_{crit}^{pool,unif}(ε; η, λ, W_{min}) ≤ p^{pool}_{crit}^{,sup}(ε; η, λ, W_{min}) ≤ p_{crit}(ε; η, λ). (8.118)
```

In particular, classical confusion (λ = 1) and every fixed partial dephasing λ ∈(0, 1] remain capped at (d log A)/(d−1)(1 + o(1))(ε)/(log(λ/ε)) under arbitrary pooling, coherent Lüders (λ = 0) remains

capped at (dε)/(1+dε), and measure-and-prepare readout blur remains capped at λ_{min}(σ) ≥−(η)/(d(1−η)).

(b) Decisive verdict  –  YES, pooling preserves the full Ω(log(1/ε)) noise separation and strengthens the weight budget:

(i) Fixed passive instruments at a common aggregate budget W_{min} =ε^{s} (s>s^{∗}_{pool,ach}): For every s>s^{∗}_{pool,ach} (defined in (8.113), strictly smaller than the single-word exponent s^{∗}_{ach} by (d −1)((log A)/(γ_{S})−1)> 0), coherent Lüders (λ=0) and linear dephasing

<!-- Source PDF page 114 -->

(λ = O(ε)) retain Θ(ε) noise tolerance, classical confusion (λ = 1) attains its full Θ(ε/ log(1/ε)) scale, and the entire joint dephasing crossover survives pooling intact across all λ ∈[0, 1]:

```text
p^{pool}_{crit}^{,unif}(ε; η, λ, ε^{s}) ≍_{d,η,𝒰,q,s} p^{pool}_{crit}^{,sup}(ε; η, λ, ε^{s}) ≍_{d,η,𝒰,q,s} (ε)/(1 + log_{+}(λ/ε)), (8.119)
```

with exact linear-regime iff λ(ε)=O(ε). On the d=2 true p=5 Lubotzky–Phillips– Sarnak Ramanujan instrument (η = (1)/(2), p_{0} = q = (1)/(7), γ_{S} = log(3/√5)), s^{LPS}_{pool,ach} =

1+ (log(7/6))/(log(3/√5)) + (log(28/3))/(log 3) ≈ 3.557616 < 4 (cutting the explicit zero-hidden-constant

single-word budget from s = 9 down to s = 4).

(ii) Passive p = 0 pooled weight-exponent separation (d = 2): By Theorem 8.29(a) and (c), in the Sobolev-contractive regime (8.110) (explicitly d = 2 LPS at (q= (1)/(7), η= (9)/(10)) with c_{0}≥0.8185), passive coherent Lüders achieves the universal optimal scaling order Ω(ε) (critical weight exponent 1): for every fixed 0<c< (c_{0})/(16) (e.g. c=0.05) it guarantees tr E_{S(σ)}≥cε for all sufficiently small ε > 0, hence meeting every scaled linear budget W_{min}= c^{′}ε (0 < c^{′}≤c) and every power budget W_{min}= ε^{1+ν} (ν> 0 fixed) eventually (distinct from the unit-coefficient budget W_{min} = ε, which is not claimed here). By contrast, classical confusion (λ = 1), every fixed λ ∈(0, 1], and sharp readout (η= 0) fail every budget c^{′}ε^{s} (c^{′}> 0) for every s < s^{early}_{pool,low}= 1 +(log(7/6))/(log 5) ≈1.0958.

(iii) Actively scheduled near-optimal budget separation (d = 2, W_{min} = ε^{1+ν}): Under candidate-independent active scheduling (q_{t}∈{0, 1}), at common budget W_{min}= ε^{1+ν} for any ν > 0 (arbitrarily close to the universal exponent 1), Theorem 8.30(b) and part (a) prove that coherent Lüders retains Θ(ε) tolerance while classical confusion attains and is capped at Θ(ε/ log(1/ε)).

(c) Proved pooled-exponent brackets and resolution below: Under fixed passive branch weights

(q∈(0, 1)), the theorems of this subsection bracket the critical pooled weight exponent inside [s^{early}_{pool,low},s_{pool}^{∗}_{,ach}] for every fixed λ∈(0, 1] (and [s^{early}_{pool,low},s_{pool}^{(0,0)}_{,ach}] at η=0), and inside [d −1,s_{pool}^{∗}_{,ach}] for noisy coherent Lüders (λ = 0, closing the critical-exponent bracket completely to 1 at p=0 in the d=2 Sobolev regime (8.110) via Ω(ε) weight, meeting c^{′}ε for 0<c^{′} < (c_{0})/(16) and ε^{1+ν} for all ν >0). In Subsections 8.8–8.10 below (Theorems 8.36, 8.41, and 8.46), we resolve the noisy passive coherent Lüders problem completely in the affirmative in every fixed finite dimension d ≥ 2, closing the passive coherent Lüders critical-exponent bracket to [d−1, d−1] at linear control noise p ≤c_{p}ε (and extending it to arbitrary small memoryless CPTP control errors in Theorem 8.50); intermediate passive budgets for fixed λ ∈(0, 1] remain open.

Proof. Part (a) is immediate from linearity of tr(σ∑_{w∈S}E_{w}) = ∑_{w∈S}tr(σE_{w}) and Theorems 8.1, 8.14(a), 8.18, and 8.19. Part (b) combines part (a) with Theorems 8.29 and 8.30 (noting for d = 2 LPS at η = (1)/(2) that s^{LPS}_{pool,ach} ≈ 3.557616 < 4, verified in verify_10 [10.3]). Part (c) collects the upper and lower bounds proved in Theorems 8.27–8.30.

Corollary 8.32 (Machine-Checked Pooled Certificates, Exponent Reductions, and Passive Trajectory Evidence). The pooled theorems 8.27–8.31 are independently verified in verify_10 [10.1]– [10.3]:

(a) Exact rational 8-word two-qubit pooled certificate on ℐ_{0}^{sym}_{.015}^{,SU(4)}_{,1/2,λ}: For σ_{ψc}(10^{−2}) (|ψ_{c}⟩=

$$
\frac{19|00\rangle+4|11\rangle}{\sqrt{377}}
$$

) at p = (3)/(200) = 0.015, Corollary 8.25(a) and Theorem 8.31(a) certify that classical confusion (λ = 1) survives every individual word and every pooled accepting event

<!-- Source PDF page 115 -->

of every legal protocol. Inside the single fixed-depth tree ℒ_{6}=ℬ^{6}, pooling the 8 mutually exclusive length-6 words

```text
S_{6} := {m^{2}_{00}Z_{a}e^{∓1}m^{2}_{00}, m_{00}Z_{a}m_{00}e^{∓1}m^{2}_{00}:
(Z_{a}, e^{∓1}) ∈{(A_{Z}, e^{−1}), (A_{Z}^{−1}, e), (B_{Z}, e^{−1}), (B_{Z}^{−1}, e)}}
```

yields exact aggregate weight tr E_{S6} = (42,154,339,707)/(11,073,029,760,800,000) ≈ 3.8069×10^{−6} (tr E_{S6}/4 ≈ 9.5173×10^{−7}, a 7.985× boost over the best single word, cutting s_{eﬀ} from 3.161 down to 2.710 < 2.9528 = s^{Lud}_{low}), detecting σ_{ψc}(10^{−2}) with exact rational normalized pairing −(301,456,631)/(232,905,778,750) ≈−0.001294 at λ = 0 (unnormalized −4.927×10^{−9}) and −(103,889,980,871)/(145,566,111,718,750) ≈

−0.000714 at λ = ε = (1)/(100) (unnormalized −2.717×10^{−9}), matching independent Schrödinger forward propagation identically to zero residual.

(b) Sharpness, passive trajectory contrast, and exponent reductions (Tables 12–13): On d=

2 at ε = 0.05, a 4,000-cell Fibonacci Voronoi POVM attains ≥ 99.82% of both exact ceilings (8.95) and (8.97) uniformly across 50 target rays, and the exact depth-7 LPS sequential walk (559,872 leaves, ∑E_{w} =I_{2}) attains 94.17%–102.81% of the sharp weight ceiling. On the unmodified passive depth-200 d = 2 LPS tree (η = (1)/(2), q = (1)/(7), 10,000 trajectories, 20 directions), coherent Lüders retains min_{j} ℙ(f_{w} < 0.01)/0.01 = 0.74 at p = 0 and 0.60 at linear control noise p = 10^{−4} (median purity gap 1.16 × 10^{−3}), whereas classical confusion at the same p=10^{−4} stays unpurified (median purity gap 0.216) with 0.00 hits on generic rays.

| Instrument (η) | d −1 | s^{early}_{pool,low} | s^{conf}_{low} (1-word) | s^{∗}_{ach} (1-word) | s_{pool}^{(0,0)}_{,ach} | s^{∗}_{pool,ach} | s^{SPRT}_{pool,ach} |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ℐ^{sym,SU(4)} (η= 0.5) | 3 | 3.3129 | 5.2077 | non-eff. | non-eff. | non-eff. | non-eff. |
| ℐ^{sym,SU(4)} (η= 0.9) | 3 | 3.3129 | 11.5275 | non-eff. | non-eff. | non-eff. | non-eff. |
| ℐ^{sym,Sp(2)} (η= 0.5) | 3 | 3.2005 | 5.3967 | non-eff. | non-eff. | non-eff. | non-eff. |
| d = 2 LPS (η= 0.5) | 1 | 1.0958 | 3.2422 | 8.6542 | 1.5245 | 3.5576 | 3.5541 |
| d = 2 LPS (η= 0.9) | 1 | 1.0958 | 13.8853 | 19.2974 | 1.5245 | 14.2007^{∗} | 14.1754^{∗} |

Table 12: Single-word vs. pooled aggregate-weight exponents across benchmark instruments (Theorems 8.29–8.31, verify_10 [10.3]). On d=2 LPS at η=0.5, pooling drops the explicit zero-hidden-constant shared budget across the entire noisy crossover from s = 9 (s^{∗}_{ach}= 8.6542) down to s=4 (s^{∗}_{pool,ach} =3.5576). ^{∗}At d=2 LPS (η =0.9, p=0), passive coherent Lüders (λ = 0) on ℬ^{T} achieves optimal scaling order Ω(ε) (critical exponent 1, meeting W_{min} = c^{′}ε for 0 < c^{′} < (c_{0})/(16) and ε^{1+ν} for all ν > 0, without claiming unit-coefficient W_{min} = ε) via Theorem 8.29(c)(ii) (c_{0} ≥ 0.8185), strictly beating both s^{early}_{pool,low} = 1.0958 and s^{∗}_{pool,ach} =

$$
14.2007.
$$

Remark 8.33 (Individual-Word Weight vs. Aggregate Event Weight vs. Statistical Sample Complexity). Theorems 8.27–8.31 keep four operational quantities sharply separated: (i) individual-word weight tr E_{w} (governed by s^{∗}_{ach}, Theorem 8.23); (ii) aggregate pooled event weight tr E_{S}= ∑_{w∈S}tr E_{w} and its maximally mixed occurrence probability tr E_{S}/d (governed universally by d((dε)/(1+dε))^{d−1} and constructively by s^{∗}_{pool,ach} and exact Ω(ε^{d−1})); (iii) unnormalized negative pairing

−tr(σE_{S}) = tr(E_{S})| tr(σÊ_{S})| (governed universally by εδ_{ε}^{d−1}); and (iv) finite-sample statistical sample complexity for testing an unknown prepared state against 𝒟(ℂ^{d}) at a specified confidence level (cf. postselected metrology bounds [18]), which depends on both the occurrence probability and estimator variance under a specified sampling model and remains cleanly separated from the deterministic CP-map bounds proved here.

<!-- Source PDF page 116 -->

| Protocol / Obstruction | Admissible S | Update (λ) | Norm. Margin | Aggregate Weight | Operating Noise Range |
| --- | --- | --- | --- | --- | --- |
| Universal sharp obstruction (Thm 8.27(b),(d)) | Any S⊆ℒ (or ψ-dep. stop of fixed ℐ) | Any CP instrument | < 0 (or ≤−η_{0}ε) | (_{dε} )_{d−1} < d_{1+dε} (×(1 −η_{0})^{d−1}) ( early ) | All p, η, λ (sharp to const. 1) |
| Passive early-readout UB (Thm 8.29(a)) | Any S⊆ℒ | η= 0 or fixed λ ∈(0, 1] | < 0 | Oε^{spool,low} (> d −1) (^{(0,0)} ) | All p ∈[0, 1] (forbids Ω(ε^{d−1})) |
| Passive ℒ_{ﬁrst} / SPRT (Thm 8.29(b)) | um_{j} (or uw^{′}∈𝒜_{j,m}) | η= 0 / all λ ∈[0, 1] | ≤−η_{0}ε | Ωε^{spool,ach} / SPRT ε^{spool,ach} | p = 0 (all σ∈𝒮_{−}(ε)) |
| Passive Sobolev ℬ^{T} (Thm 8.29(c), d = 2) | Purified w_{1}w_{2}∈ℬ^{T1+T2} | Coherent Lüders (λ = 0) | ≤−(1)/(4)ε | ≥(c_{0})/(16)(ε)/(1+2ε)= Ω(ε) | p = 0 in (8.110) (e.g. LPS q=(1)/(7), η= 0.9) |
| Passive annulus-IFS ℬ^{T} (Thm 8.30(a)) | Fixed-block S(σ) ⊆ℬ^{T} | All λ ∈[0, 1] (uniform) | ≤−cmarε | ≥_{∗} c ε^{(1+ν)spool,ach} (s = 4 LPS) | p ≤pop≍ (ε)/(1+log_{+}(λ/ε)) (all 𝒮_{−}(ε)) |
| Scheduled walk + maj. (Thm 8.30(b)(i)) | Good u + maj. readouts | All λ ∈[0, 1] | ≤−(θ)/(2)ε | Ω_{d,θ}(ε^{d−1}) (exact optimal) | p ≤(1 −θ)(dγ_{S})/(d−1)(1 − o(1))(ε)/(log(1/ε)) |
| Scheduled Lüders SPRT (Thm 8.30(b)(ii), d = 2) | Annulus + \|K_{0} −K_{1}\| = k | Coherent Lüders (λ = 0) | ≤−cmarε | ≥cν ε^{1+ν} (∀ν> 0) | Linear p ≤cp,νε (CC fails) |
| Exact SU(4) pool S_{6}⊂ℬ^{6} (Cor. 8.32(a)) | 8 mutually excl. len-6 words | λ = 0 and λ = ε (vs. CC) | −0.001294 / −0.000714 | 3.807 × 10^{−6} (7.99× single) | p = 0.015 (CC survives all pools) |

Table 13: Decision matrix of pooled-record protocols and obstructions proved in Section 8.7, specifying protocol class, admissible accepting sets S, updates, normalized pairings, aggregate effect weights tr E_{S}, and operating control-noise ranges.
