<!-- Source PDF page 158 -->

## 8.11 Robustness of the Sharp Passive Theorem Under Arbitrary Small, Gate-Dependent, and Time-Dependent Memoryless Control Errors

Theorems 8.36, 8.41, and 8.46 established that in every fixed finite dimension d ≥ 2, one fixed passive coherent Lüders instrument achieves simultaneous optimal pooled detection weight tr E_{S(σ)} ≥c_{W} ε^{d−1}, uniform normalized margin ≤−(1)/(2)ε, and linear control-noise tolerance p≤ c_{p}ε on the unmodified tree ℬ^{T(ε)} (T(ε) = O_{d}(log(1/ε))). Those theorems assumed uniform, isotropic, unital control depolarization 𝒟_{p}∘𝒱_{u} on every control gate. We now prove that this sharp passive theorem survives arbitrary small, gate-dependent, and even predetermined time-dependent memoryless CPTP control errors – explicitly including strongly non-unital noise (such as amplitude damping, generalized thermal damping, and state-dependent replacement channels), coherent over-rotations and miscalibrations, dephasing, and distinct error channels on distinct gates and time steps – measured in the standard Kitaev–Watrous diamond norm [45, 2, 74].

Throughout this subsection we adopt the standard (factor-1, non-halved) diamond norm and induced trace norm for linear superoperators Φ : M_{d}(ℂ) →M_{d}(ℂ):

$$
\|\Phi\|_\diamond:=\sup_{k\ge1}\sup_{\substack{X\in M_d(\mathbb C)\otimes M_k(\mathbb C)\\\|X\|_1\le1}}\|(\Phi\otimes\mathrm{id}_k)(X)\|_1,\quad\|\Phi\|_{1\to1}:=\sup_{\substack{X\in M_d(\mathbb C)\\\|X\|_1\le1}}\|\Phi(X)\|_1\le\|\Phi\|_\diamond,\tag{8.186}
$$

where ‖X‖_{1} := tr√X^{∗}X is the Schatten 1-norm (trace norm) and ‖X‖_{op} is the operator

norm. Keeping the fixed passive coherent Lüders readout maps Φ^{(}_{m}^{η,}_{j}^{0)}(ρ):=qF^{ 1}_{j}^{/2}ρF_{j}^{1/2} (j =

<!-- Source PDF page 159 -->

| Regime / Verification | Fixed Params (q, η) | Operating Noise Range | Tree Depth T(ε) | Pooled Weight tr E_{S(σ)} | Norm. Margin tr(σÊ_{S}) |
| --- | --- | --- | --- | --- | --- |
| Certified passive 𝒰^{(4)} (Cor. 8.47(a), 0-box IV) | q=(1)/(20), η=(999)/(1000) (τ∗=(1)/(5000)) | 0 ≤p ≤ 2.0587 × 10^{−10}ε (ε ≤ 1.8794 × 10^{−15}) | 458⌈ ,171,622 + ⌉ log(0.004804/ε) 4.70000×10^{−9} | ≥0.002054 ε^{3} (all σ∈𝒮_{−}(ε)) | ≤−0.500 ε (every leaf) |
| Certified passive 𝒰^{(4)} (Cor. 8.47(b), 0-box IV) | q=(1)/(50), η=(999)/(1000) (τ∗=(1)/(5000)) | 0 ≤p ≤ 1.1044 × 10^{−10}ε (ε ≤ 1.4162 × 10^{−15}) | 1⌈,133,639,424 +⌉ log(0.004802/ε) 2.60000×10^{−9} | ≥0.002055 ε^{3} (all σ∈𝒮_{−}(ε)) | ≤−0.500 ε (every leaf) |
| Passive d = 4 MC probe (ε = 0.16, N= 100k) | q= 0.08, η=(1)/(2) (𝒰^{(4)}, λ = 0) | p = 10^{−3}ε = 1.6 × 10^{−4} (𝔼[imp]/p = 55.6) | T= 300 (unmodified ℬ^{300}) | [0.010, 4.189] ε^{3} (18 dirs; basis 4.189, unif 0.039) | ≤−0.854 ε (aniso −0.837, ext −9.343) |
| Passive d = 4 MC probe (ε = 0.12, N= 150k) | q= 0.08, η=(1)/(2) (𝒰^{(4)}, λ = 0) | p = 10^{−3}ε = 1.2 × 10^{−4} (𝔼[imp]/p = 51.2) | T= 350 (unmodified ℬ^{350}) | [0.031, 6.898] ε^{3} (18 dirs; basis 6.898, unif 0.093) | ≤−0.851 ε (aniso −0.844, ext −9.416) |
| Contrast: d = 5 zero-box contraction (𝒰^{(5)}) | q=(1)/(20), η=(1999)/(2000) (τ∗=(1)/(50000)) | θ≤ 0.99999999927 (M_{oﬀ}≤ 1.58 × 10^{−7}) | T(ε) = O(log(1/ε)) (Thm 8.46) | Ω(ε^{4}) at p = O(ε) (0 Weyl boxes) | ≤−0.500 ε (every leaf) |
| Contrast: Passive CC / η= 0 on 𝒰^{(4)} | Fixed q=(1)/(20), λ ∈(0, 1] or η= 0 | Capped at O(ε/ log(1/ε)) (∀W_{min}> 0) | Any prefix-free ℒ ⊂ℬ^{∗} | O(ε^{3.0360}) even at p = 0 (forbids Ω(ε^{3})) | Fails at p = Θ(ε) |

Table 16: Zero-hidden-constant, zero-box 50-digit interval certifications in dimension d = 4 (Theorem 8.46, Corollary 8.47) and large-N passive pooled-event checks on the unmodified 72-gate 𝒰^{(4)} tree ℬ^{T} (verify_13), alongside the independent d = 5 zero-box contraction certificate and passive classical-confusion / sharp-readout obstructions.

0, . . . , d −1), outcome alphabet ℬ= 𝒰 ∪ℳ, and scalar branch weights p_{u}= p_{0}= (1−q)/(A), q strictly fixed as in Theorem 8.46, we replace each ideal unitary channel 𝒱_{u}(ρ) := V_{u}ρV_{u}^{∗} at chronological step t ∈{1, . . . , T} by an arbitrary CPTP channel 𝒜_{u}^{(t)}: M_{d}(ℂ) →M_{d}(ℂ) (recovering fixed gate-dependent channels when 𝒜_{u}^{(t)}≡𝒜_{u}). Writing A = (𝒜^{(1)}, . . . , 𝒜^{(T)}) with 𝒜^{(t)}= {𝒜^{(}_{u}^{t)}}_{u∈𝒰}, we measure the uniform error ceiling by

```text
δ(A) :=_{1}max_{≤t≤T}max_{u∈𝒰}‖‖𝒜^{(}_{u}^{t)}−𝒱_{u}‖‖_{⋄}, δ_{1→1}(A) :=_{1}max_{≤t≤T}max_{u∈𝒰}‖‖𝒜^{(}_{u}^{t)}−𝒱_{u}‖‖_{1→1} ≤ δ(A).(8.187)
```

Three structural features make the proof close completely without assuming that faulty children 𝒜_{u}^{(t)}(H) remain inside the anisotropic wedge Ω_{ρ}^{(d}_{2}^{)}_{τ∗} or even inside ℋ_{1}^{+}(d):

(i) Sharp one-branch Loewner comparison (Lemma 8.48): On the inner wedge Ω^{(}_{τ}^{d}_{∗}^{)}, the single-positive-eigenvalue structure yields −tr H ≥(1 −τ_{∗})‖H‖_{op} and the exact dimension-free ratio ‖H‖_{1} ≤ (1+τ∗)/(1−τ∗)(−tr H) (bypassing ‖H‖_{1} ≤d‖H‖_{op}), while trace preservation makes 𝒜_{u}(H) −𝒱_{u}(H) traceless Hermitian (‖· ‖_{op}≤ (1)/(2)‖· ‖_{1}). Together these improve the naive d^{2}δ/κ comparison by an exact factor of 2d to the provably unimprovable threshold (s)/(1−s) ≥

γ_{d}(τ_{∗})δ with γ_{d}(τ_{∗}) := (d(1+τ∗))/(2(1−τ∗)), yielding 𝒜_{u}(H) ⪰ (1)/(1−s)𝒟_{s}(𝒱_{u}(H)).

(ii) Operator-order monotonicity of the actual finite-depth functional F^{[k:T]} (Lemma 8.49): In

the manuscript’s chronological convention (E_{bw} = Φ^{†}_{b}(E_{w})), the Schrödinger map 𝒜^{(}_{u}^{k)}

(not its Heisenberg adjoint 𝒜^{(}_{u}^{k)†}) acts on the Hermitian test H in the backward positive-part recursion F^{[k:T]} =ℒ^{𝒜(k)}F^{[k+1:T]}. Because the actual functional F^{[k+1:T]} is nonnegative, positively 1-homogeneous, and monotone in the Loewner order (unlike the candidate sub-solution Φ_{n}, which need not be operator-monotone), we obtain F^{[k+1:T]}(𝒜^{(}_{u}^{k)}(H))≥

<!-- Source PDF page 160 -->

(1)/(1−s)F^{ [k+1:T]}(𝒟_{s}(𝒱_{u}(H))) ≥ F^{ [k+1:T]}(𝒟_{s}(𝒱_{u}(H))), reducing the inner-wedge induction directly to the reference depolarizing operator ℒ_{s} on 𝒟_{∗}^{(d)} even when 𝒜^{(}_{u}^{k)}(H) acquires multiple positive eigenvalues.

(iii) Complete labelled-instrument telescoping and suffix-padding depth monotonicity (Lemmas 8.49 and Theorem 8.50): Retaining the full T_{0}-letter outcome register ℂ^{|ℬ|T0} yields the exact telescoping bound |F_{T}^{A}_{0}(H) −F^{ (0)}_{T0} (H)|≤ (1−q)/(2d)T_{0}δ_{1→1}(A)‖H‖_{1}, certifying outer-region initialization at the exact same fixed noiseless base depth T_{0} uniformly over all δ-admissible length-T_{0} sequences; suffix-padding monotonicity F^{[k:T]} ≥ F^{[k:k+T0−1]} then handles the outer region at every backward induction step k, closing both fixed-channel and predetermined time-dependent memoryless robustness in one unified induction.

Lemma 8.48 (Sharp One-Branch Loewner Comparison, Wedge Spectral Constants, and Exact Amplitude-Damping Diamond Norm). Fix an integer d ≥2 and τ_{∗}∈(0, 1), and recall the inner anisotropic wedge Ω^{(}_{τ}^{d}_{∗}^{)} :={H ∈ℋ_{1}^{+}(d):a/B ≤τ_{∗}} where H has eigenvalues a>0>−b_{1} ≥ · · · ≥−b_{d−1} and B:=∑^{d}_{i=1}^{−1}b_{i}.

(a) Uniform wedge constants and traceless operator bound: Every H∈Ω^{(}_{τ}^{d}_{∗}^{)} satisfies uniformly

over all transverse eigenvalue ratios b_{1}: · · · : b_{d−1}∈(0, ∞)^{d−1}:

```text
−tr H ≥ κ ‖H‖_{op} (κ := 1 −τ_{∗}> 0), ‖H‖_{1} = a + B ≤ (1 + τ_{∗})/(1 −τ_{∗})(−tr H). (8.188)
```

Furthermore, for any two Hermiticity-preserving trace-preserving linear maps 𝒜, 𝒱: M_{d}(ℂ) → M_{d}(ℂ) with ‖𝒜 −𝒱‖_{1→1} ≤ δ (in particular, any CPTP maps with ‖𝒜 −𝒱‖_{⋄} ≤ δ) and every H∈Herm(ℂ^{d}),

```text
‖‖𝒜(H) −𝒱(H)‖‖_{op} ≤ (1)/(2)‖‖𝒜(H) −𝒱(H)‖‖_{1} ≤ (δ)/(2)‖H‖_{1}, 𝒜(H) ⪰𝒱(H) −(δ)/(2)‖H‖_{1} I_{d}.
(8.189)
```

(b) Sharp one-branch comparison against the reference depolarizing child: Define the wedge

amplification constant and effective depolarization parameter

```text
γ_{d}(τ_{∗}) := (d(1 + τ_{∗}))/(2(1 −τ_{∗})), s(δ) := (γ_{d}(τ_{∗}) δ)/(1 + γ_{d}(τ_{∗}) δ) ∈ [0, 1) (δ≥0). (8.190)
```

Then for every H∈Ω_{τ}^{(d}_{∗}^{)}, every unitary channel 𝒱_{u}(·) = V_{u}(·)V_{u}^{∗}, every CPTP channel 𝒜_{u} with ‖𝒜_{u} −𝒱_{u}‖_{1→1}≤δ, and every s ∈[0, 1) obeying (s)/(1−s) ≥γ_{d}(τ_{∗}) δ (in particular s = s(δ),

which satisfies (s(δ))/(1−s(δ)) = γ_{d}(τ_{∗})δ and s(δ) ≤γ_{d}(τ_{∗})δ),

```text
𝒜_{u}(H) ⪰𝒱_{u}(H) −(δ)/(2)‖H‖_{1} I_{d} ⪰𝒱_{u}(H) −(s)/(1 −s) (−tr H)/(d)I_{d} = (1)/(1 −s)𝒟_{s}(𝒱_{u}(H)), (8.191)
```

where 𝒟_{s}(X) := (1−s)X +s(tr X)/(d)I_{d}. Moreover, 𝒟_{s}(𝒱_{u}(H)) ∈ Ω^{(}_{τ}^{d}_{∗}^{)}∪Herm_{≤0}(ℂ^{d}) ⊂

𝒟_{∗}^{(d)} automatically, whereas 𝒜_{u}(H) itself may exit ℋ_{1}^{+}(d) by acquiring multiple positive eigenvalues.

(c) Exact sharpness of γ_{d}(τ_{∗}), exact amplitude-damping diamond norm, and necessity of (1)/(1−s):

(i) The threshold (s)/(1−s) ≥γ_{d}(τ_{∗})δ in (8.191) is unimprovable over all CPTP channels with

‖𝒜_{u}−𝒱_{u}‖_{⋄} ≤ δ and all H ∈ Ω^{(}_{τ}^{d}_{∗}^{)}: for δ ∈ (0, 1], the CPTP swap-error channel 𝒜_{u}(X):=(1 −(δ)/(2))𝒱_{u}(X) +(δ)/(2)X_{01}𝒱_{u}(X)X_{01} (X_{01} swapping |e_{0}⟩↔|e_{1}⟩) obeys ‖𝒜_{u}− 𝒱_{u}‖_{⋄} =‖𝒜_{u} −𝒱_{u}‖_{1→1} =δ and saturates (8.191) to exact ratio 1 as b_{2}, . . . , b_{d−1} ↓0 and a/B→τ_{∗}.

<!-- Source PDF page 161 -->

(ii) The strongly non-unital d-dimensional amplitude-damping channel

$$
\mathcal E_\gamma(\rho):=K_0\rho K_0^*+\sum_{m=1}^{d-1}K_m\rho K_m^*\quad\left(K_0:=|e_0\rangle\langle e_0|+\sqrt{1-\gamma}\sum_{m=1}^{d-1}|e_m\rangle\langle e_m|,\ K_m:=\sqrt\gamma|e_0\rangle\langle e_m|,\ \gamma\in\right.
$$

[0, 1]) satisfies ‖ℰ_{γ}−id‖_{⋄}= ‖ℰ_{γ}−id‖_{1→1}= 2γ identically in every dimension d ≥2.

(iii) Omitting the prefactor (1)/(1−s) in (8.191) (requiring 𝒜_{u}(H)⪰𝒟_{s}(𝒱_{u}(H)) directly) fails even at zero error (𝒜_{u}= 𝒱_{u}) whenever b_{d−1}> (B −a)/d, because 𝒟_{s} raises the bottom eigenvalue −b_{d−1}.

Proof. (a) For H ∈ Ω^{(}_{τ}^{d}_{∗}^{)}, a ≤ τ_{∗}B < B and b_{i} ≤ B for every i = 1, . . . , d −1, so ‖H‖_{op} = max{a, b_{d−1}}≤B and −tr H =B−a≥(1 −τ_{∗})B ≥(1 −τ_{∗})‖H‖_{op}, giving κ=1 −τ_{∗} >0. Moreover, ‖H‖_{1}= a + B= (1+a/B)/(1−a/B)(B −a) ≤ (1+τ∗)/(1−τ∗)(−tr H) since t →→ (1+t)/(1−t) is strictly increasing on [0, 1), proving (8.188). Now let Z:= 𝒜(H)−𝒱(H). Because 𝒜 and 𝒱 are Hermiticity-preserving and trace-preserving, Z= Z^{∗} and tr Z= tr H−tr H= 0. Writing its Jordan decomposition Z= Z_{+}−Z_{−} (Z_{±}⪰0, Z_{+}Z_{−}= 0), tr Z_{+}−tr Z_{−}= tr Z= 0 gives tr Z_{+}= tr Z_{−}= (1)/(2)‖Z‖_{1}. Therefore

$$
\|Z\|_{\mathrm{op}}=\max\{\|Z_+\|_{\mathrm{op}},\|Z_-\|_{\mathrm{op}}\}\le\max\{\operatorname{tr}Z_+,\operatorname{tr}Z_-\}=\frac12\|Z\|_1\le\frac12\|\mathcal A-\mathcal V\|_{1\to1}\|H\|_1\le\frac\delta2\|H\|_1,
$$

yielding −(δ)/(2)‖H‖_{1}I_{d}⪯Z⪯ (δ)/(2)‖H‖_{1}I_{d} and proving (8.189).

(b) Combining (8.188) and (8.189), any s ∈[0, 1) with (s)/(1−s) ≥γ_{d}(τ_{∗})δ= (d(1+τ∗))/(2(1−τ∗))δ satisfies

```text
(δ)/(2)‖H‖_{1} ≤ (δ)/(2) (1 + τ_{∗})/(1 −τ_{∗})(−tr H) = γ_{d}(τ_{∗}) δ(−tr H)/(d) ≤ (s)/(1 −s) (−tr H)/(d),
```

so 𝒜_{u}(H)⪰𝒱_{u}(H) −(s)/(1−s)(−tr H)/(d)I_{d}=𝒱_{u}(H) +(s)/(1−s)(tr(𝒱u(H)))/(d)I_{d}= (1)/(1−s)𝒟_{s}(𝒱_{u}(H)), proving (8.191). (Comparing against the naive bound ‖H‖_{1} ≤ d‖H‖_{op} without tracelessness, which requires (s)/(1−s) ≥ (d^{2}δ)/(1−τ∗), this improves the constant by an exact factor (2d)/(1+τ∗) →2d.) Because tr(𝒱_{u}(H))= a −B < 0, the eigenvalues of 𝒟_{s}(𝒱_{u}(H)) are a^{′} = (1 −s)a −s(B−a)/(d) < (1 −s)a and −b^{′}_{i} = −(1 −s)b_{i} −s(B−a)/(d) < −(1 −s)b_{i}< 0; hence either a^{′}≤0 (giving 𝒟_{s}(𝒱_{u}(H)) ∈Herm_{≤0}(ℂ^{d})) or

a^{′} >0 with a^{′}/∑b^{′}_{i} <a/B ≤τ_{∗} (giving 𝒟_{s}(𝒱_{u}(H))∈Ω^{(}_{τ}^{d}_{∗}^{)}). By contrast, when b_{1} ≪δB, a trace-preserving error of size δB can push −b_{1} strictly positive, moving 𝒜_{u}(H) outside ℋ_{1}^{+}(d) (explicitly witnessed 133 times in verify_14 [14.1]).

(c) For (i), let r:= (δ)/(2) ∈(0,(1)/(2)]. On any bipartite operator X with ‖X‖_{1}≤1, ‖((𝒜_{u} −𝒱_{u}) ⊗ id)(X)‖_{1}= r‖((X_{01}(·)X_{01}−id)⊗id)(𝒱_{u}⊗id)(X)‖_{1}≤2r= δ by the triangle inequality, while on V_{u}^{∗}|e_{0}⟩⟨e_{0}|V_{u} we obtain r‖|e_{1}⟩⟨e_{1}| −|e_{0}⟩⟨e_{0}|‖_{1}= 2r= δ; thus ‖𝒜_{u}−𝒱_{u}‖_{⋄}= ‖𝒜_{u}−𝒱_{u}‖_{1→1}= δ. On H_{ν} := V_{u}^{∗}diag(τ_{∗}, −(1−(d−2)ν), −ν, . . . , −ν)V_{u} ∈ Ω_{τ}^{(d}_{∗}^{)} (ν ↓ 0), the |e_{0}⟩⟨e_{0}| entry of 𝒜_{u}(H_{ν})− (1)/(1−s)𝒟_{s}(𝒱_{u}(H_{ν})) tends to −r(1+τ_{∗})+ (s)/(1−s)(1−τ∗)/(d), which is ≥ 0 iff (s)/(1−s) ≥ γ_{d}(τ_{∗})δ. For (ii), on |e_{1}⟩⟨e_{1}| we have ‖(ℰ_{γ}−id)(|e_{1}⟩⟨e_{1}|)‖_{1}=γ‖|e_{0}⟩⟨e_{0}| −|e_{1}⟩⟨e_{1}|‖_{1}=2γ, giving ‖ℰ_{γ}− id‖_{⋄} ≥‖ℰ_{γ}−id‖_{1→1} ≥2γ. For the matching upper bound (at γ >0), write the Choi matrix J(ℰ_{γ}−id) = |a_{0}⟩⟨a_{0}|−|v_{0}⟩⟨v_{0}|+γ∑^{d}_{m}^{−}_{=1}^{1} |e_{0}e_{m}⟩⟨e_{0}e_{m}| where |a_{0}⟩= |e_{0}e_{0}⟩+√1 −γ ∑^{d}_{m}^{−}_{=1}^{1} |e_{m}e_{m}⟩ and |v_{0}⟩=∑^{d}_{m}^{−}_{=0}^{1} |e_{m}e_{m}⟩, and set

```text
∑d−1
Y_{0} := ((1 −√1 −γ)^{2})/(γ)|e_{0}e_{0}⟩⟨e_{0}e_{0}| + γ |e_{0}e_{m}⟩⟨e_{0}e_{m}| ⪰ 0, Y_{1} := |ξ⟩⟨ξ| ⪰ 0,
m=1
```

with |ξ⟩:=\frac{1-\sqrt{1-\gamma}}{\sqrt{\gamma}}|e_{0}e_{0}⟩+\sqrt{\gamma}\sum_{m=1}^{d-1} |e_{m}e_{m}⟩. Expanding directly confirms Y_{0} −Y_{1}= J(ℰ_{γ} −id) identically (verified symbolically for d = 2, 3, 4, 5 in verify_14 [14.1]), while tracing out the first tensor factor gives tr_{1}(Y_{0}) = tr_{1}(Y_{1}) = diag((γ)/((1+√1−γ)^{2}) , γ, . . . , γ)⪯γI_{d}. By Watrous’s dual characterization of the diamond norm [74, Theorem 3.56], ‖ℰ_{γ} −id‖_{⋄}≤‖tr_{1}(Y_{0})‖_{op} +‖tr_{1}(Y_{1})‖_{op}= 2γ. Part (iii) follows immediately from the bottom eigenvalue of 𝒱_{u}(H)−𝒟_{s}(𝒱_{u}(H)) = s(𝒱_{u}(H) −(tr H)/(d)I_{d}), which equals s(−b_{d−1} +(B−a)/(d)) < 0 whenever b_{d−1}> (B −a)/d.

We next establish the exact backward positive-part recursion in the manuscript’s chronological word convention, the complete labelled-instrument telescoping bound retaining the outcome

<!-- Source PDF page 162 -->

register, and the operator-order reduction on the inner wedge – handling fixed gate-dependent and predetermined time-dependent memoryless CPTP control errors simultaneously.

Lemma 8.49 (Schrödinger Backward Recursion, Complete Labelled-Instrument Telescoping Bound, and Operator-Order Reduction). Fix d≥2, the fixed passive coherent Lüders readout maps Φ^{(}_{m}^{η,}_{j}^{0)}(ρ) = qF^{ 1}_{j}^{/2}ρF_{j}^{1/2} (j = 0, . . . , d−1) and branch weights p_{u} = p_{0} = (1−q)/(A), q of

Theorem 8.46, a horizon T ≥ 1, and a predetermined sequence A = (𝒜^{(1)}, . . . , 𝒜^{(T)}) of gate-dependent CPTP control-channel families 𝒜^{(t)}= {𝒜^{(}_{u}^{t)}}_{u∈𝒰} (Φ_{u}^{𝒜(t)}:= p_{0}𝒜_{u}^{(t)}) with error ceilings δ(A), δ_{1→1}(A) in (8.187). For any contiguous time window [k:m] (1≤k≤m + 1≤T + 1) and word w = b_{k} · · · b_{m} ∈ℬ^{m−k+1}, write the chronological Schrödinger composition Φ^{[}_{w}^{k:m]} := Φ^{𝒜}_{bm}^{(m)}∘· · · ∘Φ_{b}^{𝒜}_{k}^{(k)}, Heisenberg word effect E_{w}^{[k:m]}:= (Φ_{w}^{[k:m]})^{†}(I_{d}) (E_{ε}^{[k:k−1]}:= I_{d}), and positive-part functional

```text
F^{[k:m]}(H) := (1)/(d) ∑ (tr(H E_{w}^{[k:m]})) (H∈Herm(ℂ^{d})). (8.192)
_{w∈ℬ}m−k+1^{+}
```

(a) Trace preservation, Schrödinger backward recursion, operator monotonicity, and suffix-padding depth monotonicity: Even when 𝒜^{(}_{u}^{t)} is non-unital, ∑_{w∈ℬ}m−k+1 E_{w}^{[k:m]}= I_{d} identically. Every functional F^{[k:m]}: Herm(ℂ^{d}) →ℝ_{≥0} is nonnegative, positively 1-homogeneous, and monotone in the Loewner operator order (H_{1} ⪰H_{2} =⇒ F^{[k:m]}(H_{1})≥F^{[k:m]}(H_{2})). It obeys suffix-padding depth monotonicity

```text
F^{[k:m]}(H) ≥ F^{[k:m′]}(H) ∀1 ≤k≤m^{′}≤m ≤T, ∀H∈Herm(ℂ^{d}), (8.193)
```

and satisfies the exact one-step backward recursion in which the Schrödinger channel 𝒜^{(}_{u}^{k)} (not its Heisenberg adjoint 𝒜^{(}_{u}^{k)†}) acts on H:

```text
(_{(k)} ) ∑ ( ) ∑d−1 ( )
F^{[k:T]}(H) = ℒ^{𝒜} F^{[k+1:T]} (H) := (1 −q)/(A) F^{[k+1:T]}𝒜^{(}_{u}^{k)}(H) +q F^{[k+1:T]}F_{j}^{1/2}HF_{j}^{1/2} .
u∈𝒰 j=0
(8.194)
```

(b) Exact complete labelled-instrument telescoping bound: Define the complete T-step labelled

instrument CPTP channel retaining the full classical outcome register ℂ^{|ℬ|T},

```text
𝒥_{A}^{[1:T]}(ρ) := ∑ Φ_{w}^{[1:T]}(ρ) ⊗|w⟩⟨w| ∈ M_{d}(ℂ) ⊗ℂ^{|ℬ|T},
w∈ℬ^{T}
```

and let 𝒥_{0}^{[1:T]} be the ideal noiseless counterpart (𝒜^{(}_{u}^{t)}≡𝒱_{u}, yielding F^{ (0)}_{T}). Then

```text
∑ ‖‖𝒥^{ [1:}_{A}^{T]}−𝒥_{0}^{[1:T]}‖‖_{⋄} ≤ (1 −q) Tδ(A),
‖‖Φ^{[1:}_{w}^{T]}(H) −Φ^{(0)}_{w} (H)‖‖_{1} ≤ (1 −q) Tδ_{1→1}(A) ‖H‖_{1},
w∈ℬ^{T}
||F^{ [1:T]}(H) −F^{ (0)}_{T} (H)|| ≤ (1 −q)/(2d)Tδ_{1→1}(A) ‖H‖_{1} ∀H∈Herm(ℂ^{d}). (8.195)
```

(c) One-step operator-order reduction to the reference depolarizing recursion ℒ_{s}: Fix τ_{∗} ∈

(0, 1), let δ≥δ_{1→1}(A), and set s = s(δ) := (γ_{d}(τ∗)δ)/(1+γ_{d}(τ∗)δ) ∈[0, 1) as in (8.190). Then for every

H∈Ω_{τ}^{(d}_{∗}^{)} and every 1 ≤k≤T,

```text
F^{[k+1:T]}(𝒜^{(}_{u}^{k)}(H)) ≥_{1 −}^{1}_{s }F^{ [k+1:T]}(𝒟_{s}(𝒱_{u}(H))) ≥ F^{[k+1:T]}(𝒟_{s}(𝒱_{u}(H))) (∀u ∈𝒰),
(8.196)
```

<!-- Source PDF page 163 -->

and hence F^{[k:T]}(H) ≥ (ℒ_{s}F^{[k+1:T]})(H), where ℒ_{s} is the exact reference depolarizing recursion operator (8.151) at p = s and every child queried by ℒ_{s} lies in 𝒟_{∗}^{(d)} = Ω_{ρ}^{(d}_{2}^{)}_{τ∗}∪

```text
Herm_{≤0}(ℂ^{d}).
```

Proof. (a) At each step t, trace preservation of each 𝒜^{(}_{u}^{t)} gives (𝒜^{(}_{u}^{t)})^{†}(I_{d}) = I_{d}, so ∑_{b∈ℬ}(Φ_{b}^{𝒜(t)})^{†}(I_{d}) =

(1 −q)I_{d} + q∑_{j}F_{j}= I_{d}; induction on m −k + 1 yields ∑_{w∈ℬ}m−k+1 E_{w}^{[k:m]}= I_{d}. Nonnegativity

and positive 1-homogeneity of F^{[k:m]} are immediate from (cx)_{+}= cx_{+} (c ≥0). If H_{1}⪰H_{2}, then E_{w}^{[k:m]}⪰0 implies tr((H_{1}−H_{2})E_{w}^{[k:m]}) ≥0 for every w, hence (tr(H_{1}E_{w}^{[k:m]}))_{+}≥(tr(H_{2}E_{w}^{[k:m]}))_{+}; summing and dividing by d proves Loewner operator monotonicity. For (8.193), splitting z=

wv∈ℬ^{m−k+1} with w∈ℬ^{m′−k+1} and v∈ℬ^{m−m′} gives $\sum_v E_{wv}^{[k:m]}=(\Phi_w^{[k:m']})^\dagger\left(\sum_v E_v^{[m'+1:m]}\right)=$

$(\Phi_w^{[k:m']})^\dagger(I_d)=E_w^{[k:m']}$, so subadditivity of (·)_{+} yields $\sum_v(\operatorname{tr}(HE_{wv}^{[k:m]}))_+\ge(\operatorname{tr}(HE_w^{[k:m']}))_+$,

proving (8.193). For (8.194), splitting w= bw^{′} with b ∈ℬ at step k and w^{′}∈ℬ^{T−k} gives E_{bw}^{[k:}_{′}^{T]}=

(Φ^{𝒜}_{b}^{(k)})^{†}(E_{w}^{[k}_{′}^{+1:T]}); Hilbert–Schmidt adjointness gives tr(HE_{bw}^{[k:}_{′}^{T]})=tr(Φ^{𝒜}_{b}^{(k)}(H)E_{w}^{[k}_{′}^{+1:T]}), and

positive 1-homogeneity of (·)_{+} yields (8.194). (Substituting the Heisenberg adjoint 𝒜_{u}^{(k)†}(H) instead of 𝒜^{(}_{u}^{k)}(H) violates (8.194) for non-unital noise; confirmed as an explicit negative control in verify_14 [14.2].)

(b) At each step t ∈{1, . . . , T}, define the one-step labelled CPTP channel 𝒥_{𝒜}^{(t)}(ρ) :=

∑_{u∈𝒰}p_{0}𝒜_{u}^{(t)}(ρ)⊗|u⟩⟨u|+q ∑_{j}F^{ 1}_{j}^{/2}ρF_{j}^{1/2}⊗|m_{j}⟩⟨m_{j}| and its ideal counterpart 𝒥_{0}. The readout

terms cancel identically in 𝒥_{𝒜}^{(t)}−𝒥_{0}, and mutual orthogonality of {|u⟩⟨u|}_{u∈𝒰} makes the trace norm additive across classical blocks: for any finite-dimensional ancilla 𝒦 and X∈M_{d}(ℂ) ⊗𝒦,

$$
\Big\|\big((\mathcal J_{\mathcal A}^{(t)}-\mathcal J_0)\otimes\mathrm{id}_{\mathcal K}\big)(X)\Big\|_1=\sum_{u\in\mathcal U}p_0\Big\|\big((\mathcal A_u^{(t)}-\mathcal V_u)\otimes\mathrm{id}_{\mathcal K}\big)(X)\Big\|_1\le(1-q)\,\delta(\mathbf A)\,\|X\|_1,
$$

so ‖𝒥_{𝒜}^{(t)} −𝒥_{0}‖_{⋄} ≤ (1−q)δ(A). Letting 𝒥̃_{𝒜}^{(t)} := 𝒥_{𝒜}^{(t)} ⊗id_{ℂ|ℬ|}t−1 (and similarly 𝒥̃_{0}^{(t)}) lift step t onto the previously accumulated outcome register (up to isometric basis identification |b_{t}⟩⊗|b_{1} · · · b_{t−1}⟩↔|b_{1} · · · b_{t}⟩), we have 𝒥_{A}^{[1:T]}=𝒥̃_{𝒜}^{(T)}∘· · · ∘𝒥̃_{𝒜}^{(1)}. Telescoping over t = 1, . . . , T and applying submultiplicativity and CPTP contractivity in diamond norm [45, 2, 74] yields ‖𝒥_{A}^{[1:T]}−𝒥_{0}^{[1:T]}‖_{⋄} ≤ ∑^{T}_{t=1}‖𝒥^{ (}_{𝒜}^{t)}−𝒥_{0}‖_{⋄} ≤ (1 −q)Tδ(A). Moreover, because every intermediate state Y = 𝒥_{0}^{[1:t−1]}(H) = ∑_{v∈ℬ}t−1 Y_{v}⊗|v⟩⟨v| is block-diagonal in the classical register

with Hermitian blocks Y_{v}, we have ‖(𝒥̃_{𝒜}^{(t)}−𝒥̃_{0}^{(t)})(Y )‖_{1}=∑_{v}∑_{u}p_{0}‖(𝒜_{u}^{(t)}−𝒱_{u})(Y_{v})‖_{1}≤(1 −

q)δ_{1→1}(A)∑_{v}‖Y_{v}‖_{1}= (1−q)δ_{1→1}(A)‖Y ‖_{1}; since each CPTP 𝒥̃_{𝒜}^{(r)} contracts trace norm on Hermitian operators (‖ℰ(Z)‖_{1}≤tr ℰ(Z_{+})+tr ℰ(Z_{−}) = ‖Z‖_{1}), telescoping gives ∑_{w∈ℬ}T‖Φ_{w}^{[1:T]}(H)−

Φ_{w}^{(0)}(H)‖_{1} ≤ (1−q)Tδ_{1→1}(A)‖H‖_{1}. Finally, set x_{w} := tr(HE_{w}^{[1:T]}) = tr(Φ_{w}^{[1:T]}(H)) and y_{w} :=tr(HE_{w}^{(0)})=tr(Φ_{w}^{(0)}(H)). By part (a), ∑_{w}x_{w} = tr H = ∑_{w}y_{w}, so ∑_{w}(x_{w}−y_{w})_{+} = ∑_{w}(y_{w}−x_{w})_{+} = (1)/(2)∑_{w}|x_{w}−y_{w}|. Since x^{+}_{w}−y_{w}^{+} ≤(x_{w}−y_{w})_{+} and y_{w}^{+}−x^{+}_{w} ≤(y_{w}−x_{w})_{+} pointwise,

```text
||F^{ [1:T]}(H) −F^{ (0)}_{T} (H)|| ≤ (1)/(2d) ∑ |x_{w} −y_{w}|
w∑∈ℬ^{T}
≤ (1)/(2d) ‖‖Φ_{w}^{[1:T]}(H) −Φ^{(0)}_{w} (H)‖‖_{1} ≤ (1 −q)/(2d)Tδ_{1→1}(A) ‖H‖_{1},
w∈ℬ^{T}
```

proving (8.195).

(c) Fix H ∈ Ω^{(}_{τ}^{d}_{∗}^{)} and u ∈𝒰. By Lemma 8.48(b), 𝒜^{(}_{u}^{k)}(H) ⪰ (1)/(1−s)𝒟_{s}(𝒱_{u}(H)). Applying Loewner operator monotonicity, positive 1-homogeneity, and nonnegativity of F^{[k+1:T]} from part (a) together with (1)/(1−s) ≥ 1 yields (8.196). Summing (8.196) with weights p_{0} = (1−q)/(A)

alongside the unchanged readout terms q∑_{j}F^{ [k+1:T]}(F^{ 1}_{j}^{/2}HF_{j}^{1/2}) in (8.194) gives F^{[k:T]}(H) ≥

<!-- Source PDF page 164 -->

(ℒ_{s}F^{[k+1:T]})(H). Every reference control child 𝒟_{s}(𝒱_{u}(H)) lies in Ω^{(}_{τ}^{d}_{∗}^{)}∪Herm_{≤0}(ℂ^{d}) ⊂𝒟_{∗}^{(d)}

by Lemma 8.48(b), and every unchanged readout child F_{j}^{1/2}HF_{j}^{1/2} lies in Ω^{(}_{ρ}^{d}_{2}^{)}_{τ∗} ⊂𝒟_{∗}^{(d)} by Lemma 8.44(b)(i).

Assembling Lemmas 8.48–8.49 with the fixed noiseless initialization and matrix-field sub-solutions of Theorems 8.36, 8.41, and 8.46 settles the arbitrary memoryless CPTP control-error robustness question affirmatively in every fixed finite dimension d ≥ 2 – for both fixed gate-dependent errors and predetermined time-dependent errors.

Theorem 8.50 (Arbitrary-Dimension (d≥2) Robustness of the Sharp Passive Theorem Under Gate-Dependent and Time-Dependent Memoryless CPTP Control Errors). Fix any integer dimension d ≥ 2, any symmetric finite unitary control alphabet 𝒰 ⊂ SU(d) (A = |𝒰| ≥ 2, p_{u} = (1−q)/(A)) with spectral gap ‖T_{𝒰}|_{L}2_{0(ℂP} d−1_{)}‖≤λ_{S} <1, and fixed readout weight q∈(0, 1) and blur η∈(0, 1) satisfying hypotheses (i)–(ii) of Theorem 8.46 (holding unconditionally for every fixed d ≥2, every gap alphabet 𝒰⊂SU(d) – explicitly 𝒰^{(d)} of Lemma 8.43 – every fixed q∈(0, 1), and all sufficiently small c = 1 −η> 0). Reuse the fixed noiseless base depth T_{0}= T_{1}^{(0)}+ T_{2}^{(0)}

and constants κ^{(}_{0}^{d)}, α, c_{V} , C, A_{init}:= (αC∞τ∗)/(dc_{V}), c_{p,τ} of (8.182) (or the sharper qutrit base constants of (8.158) at d = 3).

(a) Uniform arbitrary-dimension (d ≥2) robustness over fixed and predetermined time-dependent

memoryless CPTP errors: Define the explicit positive constants

$$
\begin{aligned}\gamma_d(\tau_*)&:=\frac{d(1+\tau_*)}{2(1-\tau_*)},\qquad\delta_{\max,0}^{(d)}:=\frac{\kappa_0^{(d)}(d-1)^{d-1}\tau_*^d}{(1-q)\,T_0(1+\tau_*)(1+(d-1)\tau_*)^{d-1}},\\c_{\delta,\tau}&:=\frac{c_{p,\tau}}{\gamma_d(\tau_*)},\qquad\varepsilon_0^{\mathrm{rob}}:=\min\left\{\frac{2(d-1)\tau_*}{1+(d-1)\tau_*},\ \frac{2\,\delta_{\max,0}^{(d)}}{c_{\delta,\tau}}\right\},\\ c_{\mathrm{err}}&:=\frac{c_{\delta,\tau}}{2(1+d\varepsilon_0^{\mathrm{rob}})},\qquad c_W^{\mathrm{rob}}:=\frac{\alpha c_0}{2^d(1+d\varepsilon_0^{\mathrm{rob}})^{d-1}},\\K_{\mathrm{depth}}^{\mathrm{rob}}&:=\frac{8d(d-1)A_{\mathrm{init}}w_{\max}(1+d\varepsilon_0^{\mathrm{rob}})}{\alpha c_0},\end{aligned}\tag{8.197}
$$

together with the candidate- and channel-independent tree depth

$$
T^{\mathrm{rob}}(\varepsilon):=T_0+N^{\mathrm{rob}}(\varepsilon),\qquad N^{\mathrm{rob}}(\varepsilon):=\left\lceil\frac{\log\big(K_{\mathrm{depth}}^{\mathrm{rob}}/\varepsilon\big)}{\log(1/\theta)}\right\rceil=O_{d,q,\eta,\mathcal U}\big(\log(1/\varepsilon)\big).\tag{8.198}
$$

Then for every 0<ε≤ε^{rob}_{0}, every predetermined sequence A=(𝒜^{(1)}, . . . , 𝒜^{(T rob(ε))}) of

gate-dependent CPTP control-channel families satisfying max_{t,u} ‖𝒜^{(}_{u}^{t)}−𝒱_{u}‖_{⋄}≤δ≤c_{err}ε (in

fact, requiring only max_{t,u} ‖𝒜_{u}^{(t)}−𝒱_{u}‖_{1→1}≤c_{err}ε; in particular every fixed gate-dependent family 𝒜^{(t)}≡𝒜, including arbitrary non-unital amplitude damping, replacement channels, dephasing, and coherent miscalibration), and every trace-one Hermitian candidate σ ∈ 𝒮_{−}(ε) (with ground eigenvector |ψ⟩), accepting the calibrated leaf subset

$$
S(\sigma;\mathbf A):=\left\{w\in\mathcal B^{T^{\mathrm{rob}}(\varepsilon)}:
E_w^{\mathbf A}\neq0\ \text{ and }\ \delta(\widehat E_w^{\mathbf A},[\psi])<\frac{\varepsilon}{2(1+d\varepsilon)}\right\}\tag{8.199}
$$

of the unmodified passive tree ℬ^{T rob(ε)} satisfies simultaneously

```text
tr(E_{S}^{A}_{(σ;A)}) ≥ c^{rob}_{W} ε^{d−1}, tr(σÊ_{S}^{A}_{(σ;A)}) ≤−(1)/(2)ε (8.200)
```

(with every individual accepted leaf obeying tr(σÊ_{w}^{A}) < −(1)/(2)ε). Moreover, restricting to 0 < ε ≤ε_{0} of Theorem 8.46 preserves every depth and weight constant (T_{0}, K_{depth}, T(ε), c_{W} , c_{mar}=

<!-- Source PDF page 165 -->

(1)/(2)) of Theorem 8.46 verbatim with restricted-range error constant

$$
\tilde c_{\mathrm{err}}:=\frac{c_{\delta,\tau}}{2(1+d\varepsilon_0)}=\frac{2(1-\tau_*)}{d(1+\tau_*)}c_p\ge c_{\mathrm{err}}.
$$

(b) Dedicated qubit (d =2) upgrade of Theorem 8.36: Under the hypotheses and constants

(T_{0}, κ_{0}, α, C, A, h_{max}, c_{p,base}, τ_{∗} ∈ (0,(1−c)/(2))) of Theorem 8.36, the exact same comparison yields the sharpened qubit constants

```text
γ_{2}^{qb}(τ_{∗}) := (1)/(1 −2τ_{∗}), δ_{max}^{(2,qb)}_{,0} := (2κ_{0}τ_{∗}^{2})/((1 −q) T_{0}), c_{δ,base} := (1 −2τ_{∗}) c_{p,base},
{_{δ}(2,qb)}
ε^{rob}_{0} := min 2τ_{∗},^{max,0} , c_{err} := (^{c}δ,base)/(1 + 2ε^{rob}), c^{rob}_{W} := (αc_{0})/(4(1 + 2ε^{rob})),
^{cδ,base} 0 0
K_{depth}^{rob} := (16Ah_{max}(1 + 2ε^{rob}_{0} ))/(αc_{0}), (8.201)
```

certifying (8.200) at d = 2 uniformly over all 0 < ε ≤ε^{rob}_{0}, all predetermined δ-admissible

sequences A with δ≤c_{err}ε, and all σ∈𝒮_{−}(ε) at depth $T^{\mathrm{rob}}(\varepsilon)=T_0+\left\lceil\frac{\log(K_{\mathrm{depth}}^{\mathrm{rob}}/\varepsilon)}{\log(1/\theta)}\right\rceil$.

Proof. (a) Fix 0 < ε ≤ ε^{rob}_{0} and any predetermined sequence A = (𝒜^{(1)}, . . . , 𝒜^{(T)}) of length T := T^{rob}(ε) = T_{0}+N (N := N^{rob}(ε)) obeying δ_{1→1}(A) ≤δ≤c_{err}ε. Set s := s(δ) = (γ_{d}(τ∗)δ)/(1+γ_{d}(τ∗)δ) ∈ [0, 1) and τ(ε) := (ε)/(2(1+dε)). Note immediately from (8.197) that:

```text
δ ≤ c_{err}ε = (c_{δ,τ}ε)/(2(1 + dε^{rob})) ≤ (c_{δ,τ}ε^{rob}_{0})/(2) ≤ δ_{max}^{(d)}_{,0}, s ≤ γ_{d}(τ_{∗})δ ≤ c_{p,τ} (ε)/(2(1 + dε)) = c_{p,τ} τ(ε).
0
```

Step 1 (Uniform outer-region base bound across all length-T_{0} windows). Let H∈ℋ_{1}^{+}(d)\Ω_{τ}^{(d}_{∗}^{)} be arbitrary, and normalize H̃ :=H/a to eigenvalues 1, −̃b_{1}, . . . , −̃b_{d−1} with B̃ :=∑^{d}_{i=1}^{−1}̃b_{i} < 1/τ_{∗}. Then ‖H̃‖_{1} = 1+B̃ < 1+ (1)/(τ∗) = (1+τ∗)/(τ∗). For any contiguous length-T_{0} subsequence

A_{[k:k+T0−1]}= (𝒜^{(k)}, . . . , 𝒜^{(k+T0−1)}) (1 ≤k≤N +1), Theorem 8.46 Step 1 certifies the noiseless

base bound F_{T}^{(0)}_{0} ( ̃H) ≥κ_{0}^{(d)}I_{Haar}( ̃H) with $I_{\mathrm{Haar}}(\widetilde H)\ge\frac{(d-1)^{d-1}\tau_*^{d-1}}{d(1+(d-1)\tau_*)^{d-1}}$ , while Lemma 8.49(b) and

δ≤δ_{max}^{(d)}_{,0} yield

```text
|| ||_{(d −1)}d−1_{τ}d−1
F^{ [k:k+T0−1]}( ̃H)−F^{ (0)}_{T0} ( ̃H) ≤ (1 −q)/(2d)T_{0} δ(1 + τ_{∗})/(τ_{∗}) ≤ (1)/(2)κ^{(}_{0}^{d)}(∗)/(( )_{d−1}) ≤ (1)/(2)κ^{(}_{0}^{d)}I_{Haar}( H̃).
d 1 + (d −1)τ_{∗}
```

By positive 1-homogeneity and U_{0}(H) ≤C_{∞}I_{Haar}(H) (α = (_{κ}(_{0}d))/(2C∞)),

$$
F^{[k:k+T_0-1]}(H)\ge\frac12\kappa_0^{(d)} I_{\mathrm{Haar}}(H)\ge\alpha\,U_0(H)\qquad\forall\,1\le k\le N+1,\ \ \forall\,H\in\mathcal H_1^+(d)\setminus\Omega_{\tau_*}^{(d)}.\tag{8.202}
$$

Step 2 (Backward induction on suffix functionals G_{n} := F^{[N−n+1:T0+N]}). For each n ∈ {0, 1, . . . , N}, set k(n) := N−n + 1 ∈{1, . . . , N + 1} and G_{n}(H) := F^{[k(n):T]}(H) (so G_{0} = F^{[N+1:N+T0]} has length T_{0}, G_{N} =F^{[1:T]} =F_{T}^{A}, and G_{n+1} =ℒ^{𝒜(k(n+1))}G_{n} by (8.194)). Define

on 𝒟_{∗}^{(d)}= Ω_{ρ}^{(d}_{2}^{)}_{τ∗}∪Herm_{≤0}(ℂ^{d}) the nonnegative reference sub-solution

$$
\Phi_n(H):=\big[\alpha\,U_0(H)-(C\,s+A_{\mathrm{init}}\theta^n)V_W(H)\big]_+.
$$

Note that for every n∈{0, . . . , N} and every H ∈ℋ_{1}^{+}(d) \ Ω_{τ}^{(d}_{∗}^{)}, suffix-padding depth monotonicity (8.193) (since k(n) + T_{0} −1 = T−n ≤T) together with (8.202) yields

```text
G_{n}(H) = F^{[k(n):T]}(H) ≥ F^{[k(n):k(n)+T0−1]}(H) ≥ α U_{0}(H). (8.203)
```

We prove G_{n}(H) ≥Φ_{n}(H) on 𝒟_{∗}^{(d)} by induction on n = 0, 1, . . . , N:

<!-- Source PDF page 166 -->

• Base case (n = 0): On Herm_{≤0}(ℂ^{d}), Φ_{0}= 0 ≤G_{0}. On Ω^{(}_{ρ}^{d}_{2}^{)}_{τ∗}\ Ω_{τ}^{(d}_{∗}^{)}, V_{W}(H) > 0 and (8.203)

give G_{0}(H) ≥ αU_{0}(H) ≥ Φ_{0}(H). On Ω_{τ}^{(d}_{∗}^{)},

$$
\alpha U_0(H)\le\frac{\alpha C_\infty}d a\prod r_i\le\frac{\alpha C_\infty\tau_*}d B\prod r_i\le A_{\mathrm{init}}V_W(H),\ \text{so }\Phi_0(H)=0\le G_0(H).
$$

• Inductive step (n→n + 1, 0≤n≤N−1): Assume G_{n}≥Φ_{n} on 𝒟_{∗}^{(d)}, and fix H ∈𝒟_{∗}^{(d)}.

On Herm_{≤0}(ℂ^{d}), Φ_{n+1}(H)=0≤G_{n+1}(H). On Ω^{(}_{ρ}^{d}_{2}^{)}_{τ∗}\ Ω_{τ}^{(d}_{∗}^{)}, V_{W}(H)>0 and (8.203) give

G_{n+1}(H) ≥ αU_{0}(H) ≥ Φ_{n+1}(H). Finally, on the inner wedge H ∈ Ω^{(}_{τ}^{d}_{∗}^{)}, Lemma 8.49(c) applies the Loewner operator-order comparison to the actual functional G_{n}= F^{[k(n):T]} and reduces G_{n+1}(H) to the reference depolarizing operator ℒ_{s}, whose children all lie in 𝒟_{∗}^{(d)}; applying the induction hypothesis G_{n} ≥Φ_{n} ≥αU_{0} −(Cs + A_{init}θ^{n})V_{W} at every reference child H^{′}∈𝒟_{∗}^{(d)} together with Lemma 8.44(b)(ii)–(iii) at p = s ∈[0, 1) gives

```text
G_{n+1}(H) ≥ (ℒ_{s}G_{n})(H) ≥ α(ℒ_{s}U_{0})(H) −((Cs + A_{init}θ^{n}))(ℒ_{s}V_{W} )(H)
≥ αU_{0}(H) −C(1 −θ)s V_{W} (H) − Cs + A_{init}θ^{n} θV_{W} (H)
= αU_{0}(H) −(Cs + A_{init}θ^{n+1})V_{W} (H).
```

Since G_{n+1}(H) ≥0, taking (·)_{+} gives G_{n+1}(H) ≥Φ_{n+1}(H).

Evaluating at n = N yields F_{T}^{A}(H) = G_{N}(H) ≥Φ_{N}(H) on all of 𝒟_{∗}^{(d)}.

Step 3 (Uniform pooled weight and −(1)/(2)ε margin). For any σ∈𝒮_{−}(ε) with ground eigenvector

|ψ⟩, ε ≤ε^{rob}_{0} ≤ (2(d−1)τ∗)/(1+(d−1)τ∗) places H_{iso}(ψ, τ(ε)) := |ψ⟩⟨ψ| −(1 −τ(ε))I_{d}∈Ω^{(}_{τ}^{d}_{∗}^{)}. Since U_{0}(H_{iso}) ≥

(c_{0})/(d)τ(ε)^{d}, V_{W} (H_{iso})≤(d −1)w_{max}τ(ε)^{d−1}, s≤c_{p,τ}τ(ε)= (αc_{0})/(4d(d−1)Cwmax)τ(ε), and $\theta^N\le\frac{\varepsilon}{K_{\mathrm{depth}}^{\mathrm{rob}}}\le$

(αc_{0}τ(ε))/(4d(d−1)A_{init}w_{max}), Step 2 yields

```text
F_{T}^{A}(H_{iso}(ψ, τ(ε))) ≥ (αc_{0})/(d)τ(ε)^{d} −(αc_{0})/(4d)τ(ε)^{d} −(αc_{0})/(4d)τ(ε)^{d} = (αc_{0})/(2d)τ(ε)^{d} > 0.
```

For every word w ∈ℬ^{T}, (tr(H_{iso}(ψ, τ(ε))E_{w}^{A}))_{+} > 0 holds iff w ∈ S(σ; A) in (8.199), in which case 0 < tr(H_{iso}(ψ, τ(ε))E_{w}^{A}) ≤ τ(ε) tr(E_{w}^{A}). Summing over w ∈ℬ^{T} and dividing by d gives (τ(ε))/(d)tr(E_{S}^{A}_{(σ;A)}) ≥ (αc_{0})/(2d)τ(ε)^{d}, hence tr(E_{S}^{A}_{(σ;A)}) ≥ (αc_{0})/(2)τ(ε)^{d−1} ≥ c_{W}^{rob}ε^{d−1}. Meanwhile,

since every Ê_{w}^{A} (w ∈ S(σ; A)) is a valid density matrix obeying δ( ̂E_{w}^{A}, [ψ]) < τ(ε) = (ε)/(2(1+dε)) and every σ ∈𝒮_{−}(ε) with λ_{min}(σ) = −m ≤−ε obeys σ ⪯−mI_{d}+ (1 + dm)P_{ψ}⊥, we obtain

tr(σÊ_{w}^{A}) < −m + (1 + dm)(ε)/(2(1+dε)) ≤−(1)/(2)ε on every accepted leaf, hence tr(σ ̂E_{S}^{A}_{(σ;A)}) < −(1)/(2)ε,

proving (8.200). Finally, comparing (8.197) with (8.182) gives $\frac{\delta_{\max,0}^{(d)}}{c_{\delta,\tau}}=\frac{2d^2}{(1-q)(1-\tau_*)}\frac{p_{\max,0}^{(d)}}{c_{p,\tau}}>\frac{p_{\max,0}^{(d)}}{c_{p,\tau}}$,

so ε^{rob}_{0} ≥ ε_{0} always; restricting to 0 < ε ≤ ε_{0} with δ ≤ c̃_{err}ε := (^{c}δ,τ)/(2(1+dε_{0}))ε = (cp)/(γ_{d}(τ∗))ε still

obeys δ < (c_{δ,τ}ε_{0})/(2) ≤δ_{max}^{(d)}_{,0} and s(δ)≤γ_{d}(τ_{∗})δ ≤c_{p}ε≤c_{p,τ}τ(ε), retaining (T_{0}, K_{depth}, T(ε), c_{W} ) verbatim.

(b) At d = 2 under the parametrization H(⃗v, τ) = |ψ⟩⟨ψ|−(1−τ)I_{2} of Theorem 8.36 (τ ∈ [0,(1)/(2)]), ‖H(⃗v, τ)‖_{1} = 1 identically and −tr H(⃗v, τ) = 1 −2τ ≥ 1 −2τ_{∗} on [0, τ_{∗}], giving

γ_{2}^{qb}(τ_{∗}) = (1)/(1−2τ∗), $s:=s(\delta)=\frac{\gamma_2^{\mathrm{qb}}(\tau_*)\delta}{1+\gamma_2^{\mathrm{qb}}(\tau_*)\delta}\in[0,1)$, and 𝒜^{(}_{u}^{k)}(H(⃗v, τ)) ⪰ (1)/(1−s)𝒟_{s}(𝒱_{u}(H(⃗v, τ))) =

H(R_{u}^{fwd}v,(τ−s/2)/(1−s)). For any 0 < ε ≤ ε^{rob}_{0} and δ ≤ c_{err}ε = (^{c}δ,base^{ε})/(1+2ε_{0}^{rob}), (8.201) gives simultaneously δ < c_{δ,base}ε^{rob}_{0} ≤ δ_{max}^{(2,qb)}_{,0} and $s\le\gamma_2^{\mathrm{qb}}(\tau_*)\delta\le\frac{c_{p,\mathrm{base}}\varepsilon}{1+2\varepsilon_0^{\mathrm{rob}}}\le\frac{c_{p,\mathrm{base}}\varepsilon}{1+2\varepsilon}=2c_{p,\mathrm{base}}\tau(\varepsilon)$. On

the outer region τ ∈ [τ_{∗},(1)/(2)], Lemma 8.49(b) gives |F^{ [k:k+T0−1]}(H(⃗v, τ))−F^{ (0)}_{T0} (H(⃗v, τ))| ≤

(1−q)/(4)T_{0}δ ≤ (1)/(2)κ_{0}τ^{ 2}_{∗} for δ ≤ δ_{max}^{(2,qb)}_{,0}. Running the identical backward induction on G_{n}(H(⃗v, τ)) against Φ_{n}(⃗v, τ) = [αU_{0}(⃗v, τ)−(Cs+Aθ^{n})τh(⃗v)]_{+} – noting that on [0, τ_{∗}], Φ_{n+1}(⃗v, τ) > 0 forces τ > s/2 exactly as in Theorem 8.36 Step 2, so τ_{c} = (τ−s/2)/(1−s) ∈ (0, τ] ⊆ (0,(1)/(2)] and

<!-- Source PDF page 167 -->

G_{n}(𝒜_{u}^{(k)}(H(⃗v, τ)))≥G_{n}(H(R_{u}^{fwd}v, τ_{c}))≥(1 −s)G_{n}(H(R_{u}^{fwd}v, τ_{c})) matches Theorem 8.36’s ℒ_{s} operator verbatim (while G_{n}≥0 handles Φ_{n+1}= 0 trivially) – yields (8.201) and (8.200).

Remark 8.51 (Norm Convention, Subset Quantifier, and the System–Memory Boundary). Three structural distinctions govern the exact scope of Theorem 8.50:

(i) Norm convention and operational sharpening: The error budget δ is stated in the standard non-halved Kitaev–Watrous diamond norm ‖𝒜^{(}_{u}^{t)}−𝒱_{u}‖_{⋄}≤δ (if one instead uses the half-diamond distance d_{⋄}= (1)/(2)‖·‖_{⋄}, every c_{err} halves numerically while the physical noise ceiling is identical). Moreover, every step of Theorem 8.50 actually requires only the weaker induced trace norm max_{t,u} ‖𝒜_{u}^{(t)}−𝒱_{u}‖_{1→1}≤c_{err}ε, whereas Lemma 8.49(b) simultaneously

certifies the complete T-step labelled instrument in full diamond norm

$$
\|\mathcal J_{\mathbf A}^{[1:T]}-\mathcal J_0^{[1:T]}\|_\diamond\le(1-q)T\delta.
$$

(ii) Calibrated vs. unknown-channel (blind) accepting subsets: The depth parameters T_{0}, K_{depth}^{rob},

T^{rob}(ε) and error/weight constants ε^{rob}_{0}, c_{err}, c^{rob}_{W}, c_{mar} = (1)/(2) are completely uniform over all σ ∈𝒮_{−}(ε) and all δ-admissible error sequences A, but the accepting subset S(σ; A) in (8.199) uses the actual calibrated word effects {E_{w}^{A}} and depends on both σ and A. This quantifier is strictly distinct from the stronger uncalibrated claim that one single channel-independent subset S(σ) (such as the ideal subset S_{0}(σ)) achieves (8.200) simultaneously across all unknown A: indeed, verify_14 [14.2] explicitly exhibits a d=2 LPS depth-5 coherent/amplitude-damping perturbation (δ = 0.08, ε = 0.15) where calibrated S(σ; 𝒜) keeps every leaf ≤−0.504ε (pooled −0.658ε) while uncalibrated S_{0}(σ) admits 3 leaves violating < −(1)/(2)ε (worst leaf −0.379ε).

(iii) Uniformity scope vs. genuine quantum system–environment memory: The exact same

backward induction extends without change even to classically outcome-history-dependent memoryless control channels 𝒜^{(}_{u}^{t,w<t)} (because every subtree rooted at a first outcome b_{1} remains an admissible depth-(T_{0}+n) tree and the block-diagonal classical telescoping bound holds identically). By contrast, genuine quantum system–environment memory (non-Markovian process tensors / quantum combs with a persistent quantum environment register E [16, 56]) breaks the single-system word factorization E_{bw} = Φ^{†}_{b}(E_{w}) and the single-system recursion (8.194), cleanly isolating the non-Markovian system–memory robustness problem for future investigation.

Propagating Theorem 8.50 in 50-digit outward-rounded interval arithmetic (mpmath.iv) directly from our six published outward-rounded (c_{0}, θ, T_{0}) certificates across dimensions d = 2, 3, 4 (Corollaries 8.37, 8.42, and 8.47) yields six completely explicit, zero-hidden-constant robustness theorems, backed by 9,072 adversarial one-branch comparisons, four exact full-tree time-dependent heterogeneous checks (d = 2, 3, 4), negative controls, and large-N forward-probability / backward-Heisenberg non-unital trajectories.

Corollary 8.52 (Zero-Hidden-Constant d = 2, 3, 4 Arbitrary-Memoryless Robustness Certifications and Adversarial Non-Unital / Coherent Verification). All six outward-rounded 50-digit interval certificates below are computed directly from the published outward-rounded (c_{0}, θ, T_{0}) parameters of Corollaries 8.37, 8.42, and 8.47 and verified directly on the printed decimals against every inequality of Theorem 8.50 in verify_14 [14.1]–[14.3] (Table 17):

(a) Zero-hidden-constant d=2, 3, 4 robustness certificates (uniform over fixed and predetermined time-dependent memoryless CPTP control errors with δ≤c_{err}ε):

• Qubit (d = 2, 6-gate LPS, Theorem 8.50(b)): At (q = (1)/(7), η = (9)/(10), τ_{∗} = (1)/(20)),

$$
\gamma_2^{\mathrm{qb}}\le1.111112,\ T_0=14{,}229,\ \varepsilon_0^{\mathrm{rob}}=1.7727\times10^{-3},\ c_{\mathrm{err}}=4.3544\times10^{-5},\ c_W^{\mathrm{rob}}=0.032612,
$$

<!-- Source PDF page 168 -->

and K_{depth}^{rob} =0.5809 (log(1/θ)≥4.81886 × 10^{−4}). At (q= (1)/(200), η= (1)/(2), τ_{∗}= (1)/(5)), γ_{2}^{qb}≤ 1.666667, T_{0}= 27,909, ε^{rob}_{0} = 1.7427×10^{−2}, c_{err}= 3.2285×10^{−5}, c_{W}^{rob}= 0.038019, and

$$
K_{\mathrm{depth}}^{\mathrm{rob}}=2.1308\quad(\log(1/\theta)\ge5.70562\times10^{-4}).
$$

• Qutrit (d = 3, 36-gate 𝒰_{36}, Theorem 8.50(a)): At (q = (1)/(20), η = (49)/(50), τ_{∗} = (1)/(500)),

$$
\gamma_3\le1.506013,\ T_0=1{,}457{,}334,\ \varepsilon_0^{\mathrm{rob}}=1.2809\times10^{-8},\ c_{\mathrm{err}}=3.3178\times10^{-7},\ c_W^{\mathrm{rob}}=0.011064,
$$

and K_{depth}^{rob} = 0.033657 (log(1/θ) ≥ 8.02003 × 10^{−6}). At (q = (1)/(50), η = (19)/(20), τ_{∗} = (1)/(500)),

$$
\gamma_3\le1.506013,\ T_0=964{,}915,\ \varepsilon_0^{\mathrm{rob}}=1.3382\times10^{-8},\ c_{\mathrm{err}}=4.4077\times10^{-7},\ c_W^{\mathrm{rob}}=0.009473,
$$

and K_{depth}^{rob} = 0.037328 (log(1/θ) ≥1.21900 × 10^{−5}).

• Two-qubit (d = 4, 72-gate 𝒰^{(4)}, 0 Weyl boxes, Theorem 8.50(a)): At

$$
\left(q=\frac1{20},\eta=\frac{999}{1000},\tau_*=\frac1{5000}\right),\ \gamma_4\le2.000801,\ T_0=458{,}171{,}622,\ \varepsilon_0^{\mathrm{rob}}=6.3321\times10^{-14},\ c_{\mathrm{err}}=1.0289\times10^{-10}
$$

, c_{W}^{rob}= 0.002054, and K_{depth}^{rob} = 0.004804 (log(1/θ) ≥4.70000×10^{−9}). At

$$
\left(q=\frac1{50},\eta=\frac{999}{1000},\tau_*=\frac1{5000}\right),\ \gamma_4\le2.000801,\ T_0=1{,}133{,}639{,}424,\ \varepsilon_0^{\mathrm{rob}}=4.6254\times10^{-14},
$$

c_{err}=5.5198 × 10^{−11}, c_{W}^{rob}=0.002055, and K_{depth}^{rob} =0.004802 (log(1/θ)≥2.60000 ×

$$
10^{-9}).
$$

(b) Adversarial one-branch, full-tree heterogeneous, and large-N non-unital trajectory verification:

(i) Across 9,072 adversarial one-branch comparisons spanning d ∈{2, 3, 4, 5}, seven error families (depolarizing, pre-/post-amplitude damping, generalized thermal damping, coherent miscalibration, non-unital replacement, random non-unital Kraus CPTP, and swap extremizer), and extreme anisotropy (b_{1}/b_{d−1}= 10^{−8}), verify_14 [14.1] confirms 0 violations of (8.188)–(8.191) – including 133 cases where 𝒜_{u}(H) exits ℋ_{1}^{+}(d) with ≥2 positive eigenvalues and 620 cases where 𝒟_{s}(𝒱_{u}(H)) crosses into Herm_{≤0}(ℂ^{d}) –  alongside 9,072/9,072 failures of the negative control omitting (1)/(1−s) and swap-extremizer sharpness ratios ∈[0.999999999997, 1.0].

(ii) Exact full-tree enumerations with distinct error families assigned across distinct gates and time steps confirm trace preservation (∑E_{w}^{A} = I_{d} to ≤ 2.31×10^{−13}), exact Schrödinger backward recursion (8.194) (≤3.47×10^{−18} vs. Heisenberg-adjoint negative-control discrepancy 3.83 × 10^{−6}–4.92 × 10^{−5}), exact complete labelled-instrument tele-scoping ratios (≤0.460 in L^{1} and ≤0.039 in F), 0 violations of (8.193) or (8.196) (spanning 348 NSD reference-child crossings), and 24/24 independent Schrödinger pooled-event replays (≤ 8.67×10^{−19}) across d = 2 (T = 4 time-dependent 4,096 leaves; T =5 fixed 32,768 leaves), d=3 (T =3 time-dependent 59,319 leaves), and d = 4 (T = 2 time-dependent 5,776 leaves; verify_14 [14.2]).

(iii) Large-N exact forward-Schrödinger word sampling (P(w)=tr(Φ^{A}_{w}(I_{d}/d))= (1)/(d)tr E_{w}^{A})

paired with exact backward-Heisenberg effect propagation (Ê_{w}^{A} = Φ^{A}_{w}^{†}(I_{d})/ tr(· · · ), trajectory cross-check err ≤ 7.33 × 10^{−15}) under time-dependent heterogeneous amplitude damping, coherent miscalibration, non-unital replacement, dephasing, and depolarizing at linear error scale δ = cε confirms tr E_{S}^{A}_{(σ;A)} = Ω(ε^{d−1}) and normalized margin ≤−(1)/(2)ε across all 15 tested directions (basis, edge, uniform, and 12 random rays) and canonical, anisotropic, and extreme (λ_{min} = −10ε) candidates in d = 2 (tr E_{S}/ε ∈ [0.690, 1.232], margin ≤−0.724ε), d = 3 (tr E_{S}/ε^{2} ∈ [0.067, 0.300], margin ≤−0.754ε), and d = 4 (tr E_{S}/ε^{3} ∈ [0.020, 3.906], margin ≤−0.834ε; verify_14 [14.3]).

<!-- Source PDF page 169 -->

| Instrument / Regime | Fixed (q, η, τ∗) | Admissible Error δ(A) ≤cerrε | Tree Depth T^{rob}(ε) | Pooled Weight tr E_{S}^{A}_{(σ;A)} | Norm. Margin tr(σÊ_{S}^{A}) |
| --- | --- | --- | --- | --- | --- |
| d = 2 LPS Cert (a) (Cor. 8.52(a), IV) | (1)/(7),(9)/(10),(1)/(20) (γ_{2}^{qb}≤ 1.111112) | δ≤4.3544 × 10^{−5}ε (ε ≤1.7727×10^{−3}) | 14⌈ ,229 + ⌉ log(0.5809/ε) 4.81886×10^{−4} | ≥0.032612 ε (all σ∈𝒮_{−}(ε)) | ≤−0.500 ε (every leaf) |
| d = 2 LPS Cert (b) (Cor. 8.52(a), IV) | (1)/(200),(1)/(2),(1)/(5) (γ_{2}^{qb}≤ 1.666667) | δ≤3.2285 × 10^{−5}ε (ε ≤1.7427×10^{−2}) | 27⌈ ,909 + ⌉ log(2.1308/ε) 5.70562×10^{−4} | ≥0.038019 ε (all σ∈𝒮_{−}(ε)) | ≤−0.500 ε (every leaf) |
| d = 3𝒰_{36} Cert (a) (Cor. 8.52(a), IV) | (1)/(20),(49)/(50),(1)/(500) (γ_{3}≤ 1.506013) | δ≤3.3178 × 10^{−7}ε (ε ≤1.2809×10^{−8}) | ⌈1,457,334 + ⌉ log(0.033657/ε) 8.02003×10^{−6} | ≥0.011064 ε^{2} (all σ∈𝒮_{−}(ε)) | ≤−0.500 ε (every leaf) |
| d = 3𝒰_{36} Cert (b) (Cor. 8.52(a), IV) | (1)/(50),(19)/(20),(1)/(500) (γ_{3}≤ 1.506013) | δ≤4.4077 × 10^{−7}ε (ε ≤1.3382×10^{−8}) | 964⌈ ,915 + ⌉ log(0.037328/ε) 1.21900×10^{−5} | ≥0.009473 ε^{2} (all σ∈𝒮_{−}(ε)) | ≤−0.500 ε (every leaf) |
| d = 4𝒰^{(4)} Cert (a) (0-box IV) | (1)/(20),(999)/(1000),(1)/(5000) (γ_{4}≤ 2.000801) | δ≤ 1.0289 × 10^{−10}ε (ε ≤ 6.3321 × 10^{−14}) | 458⌈ ,171,622 + ⌉ log(0.004804/ε) 4.70000×10^{−9} | ≥0.002054 ε^{3} (all σ∈𝒮_{−}(ε)) | ≤−0.500 ε (every leaf) |
| d = 4𝒰^{(4)} Cert (b) (0-box IV) | (1)/(50),(999)/(1000),(1)/(5000) (γ_{4}≤ 2.000801) | δ≤ 5.5198 × 10^{−11}ε (ε ≤ 4.6254 × 10^{−14}) | 1⌈,133,639,424 +⌉ log(0.004802/ε) 2.60000×10^{−9} | ≥0.002055 ε^{3} (all σ∈𝒮_{−}(ε)) | ≤−0.500 ε (every leaf) |
| Het. time-dep. MC (d = 2, N= 60k) | (1)/(7),(1)/(2) (ε = 0.02) | δ= 10^{−2}ε (5 err classes, non-unital + coh.) | T= 250 (unmodified ℬ^{250}) | [0.690, 1.232] ε (15 dirs) | ≤−0.724 ε (ext −9.628) |
| Het. time-dep. MC (d = 3, N= 50k) | (1)/(20),(3)/(5) (ε = 0.06) | δ= 2 × 10^{−3}ε (5 err classes, non-unital + coh.) | T= 300 (unmodified ℬ^{300}) | [0.067, 0.300] ε^{2} (15 dirs) | ≤−0.754 ε (ext −9.477) |
| Het. time-dep. MC (d = 4, N= 50k) | 0.08,(1)/(2) (ε = 0.16) | δ= 10^{−3}ε (5 err classes, non-unital + coh.) | T= 280 (unmodified ℬ^{280}) | [0.020, 3.906] ε^{3} (15 dirs) | ≤−0.834 ε (ext −9.252) |

Table 17: Zero-hidden-constant 50-digit outward-rounded interval certifications of arbitrary gate-dependent and predetermined time-dependent memoryless CPTP control-error robustness across d = 2, 3, 4 (Theorem 8.50, Corollary 8.52) and large-N exact forward-probability / backward-Heisenberg passive trajectories under heterogeneous non-unital and coherent control errors (verify_14).
