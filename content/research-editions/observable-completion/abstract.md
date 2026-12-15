<!-- Source PDF page 1 -->

## Observable-Quotient Dynamical Completion, Noncommuting Leakage Bounds, and the Five-Silo Realization Hierarchy

Jeremy Rodgers Independent Researcher everythingequation.com | DOI: 10.5281/zenodo.24489917

November 2026

## Abstract

Two quantum instruments can agree on every first-outcome probability and still differ in how much control noise their later records can tolerate when certifying positivity. Fix a finite dimension d ≥ 2, a symmetric finite unitary control alphabet 𝒰 ⊂ SU(d) with spectral gap γ_{S} >0, positive branch weights (p_{u}, q) (p_{u} = (1−q)/(A)), readout blur η ∈(0, 1), and per-control depolarization p ∈ [0, 1). We compare the coherent Lüders instrument ℐ_{p,η}^{Lud} (Ψ^{(}_{m}^{η}_{j}^{)}(ρ)=qF^{ 1}_{j}^{/2}ρF_{j}^{1/2}) against the entanglement-breaking classical-confusion instrument ℐ_{p,η}^{conf} (Φ^{(}_{m}^{η}_{j}^{),conf}(ρ) = qαP_{j}ρP_{j}+qβ∑_{l≠j}P_{l}ρP_{l}), which share the exact same one-step readout POVM {qF_{j}} (F_{j} = (1−η)P_{j} + (η)/(d)I_{d}) and the exact same noisy control branches Φ^{(}_{u}^{p)}. For uniformly certifying negativity across all trace-one Hermitian candidates σ with λ_{min}(σ) ≤−ε under a common pooled-event weight budget tr E_{S}≥W_{min}= ε^{s} (s>s_{pool}^{∗}_{,ach}) on a fixed passive instrument, coherent Lüders achieves linear control-noise tolerance p^{pool}_{crit}^{,unif}(ε; η, 0, ε^{s})=Θ(ε), whereas classical confusion attains and is capped at the logarithmically reduced scale p_{crit}^{pool,unif/sup}(ε; η, 1, ε^{s}) = Θ(ε/ log(1/ε)) – an unbounded Ω(log(1/ε)) separation that interpolates continuously under partial readout dephasing Φ^{(}_{m}^{η,λ}_{j}^{)}= (1−λ)Ψ^{(}_{m}^{η}_{j}^{)}+λΦ^{(}_{m}^{η}_{j}^{),conf} as p^{pool}_{crit}(ε; η, λ, ε^{s}) ≍ (ε)/(1+log_{+}(λ/ε)), preserving linear tolerance if and only if λ(ε) = O(ε) (Theorems 8.11, 8.14, 8.18, 8.19, 8.30, and 8.31; for shared individual-word budgets tr E_{w}≥ε^{s} with s > s^{∗}_{ach}, Theorems 8.23–8.24; and under candidate-independent active scheduling q_{t} ∈{0, 1} at near-optimal W_{min} = ε^{1+ν} in d = 2, Theorem 8.30(b)). Concretely, on our symmetric Gaussian-rational two-qubit instrument ℐ_{p,}^{sym}_{1/2}^{,SU(4)}_{,λ} at p = 0.015, classical confusion fails to detect the canonical witness σ_{ψc}(10^{−2}) (λ_{min} = −10^{−2}) across all individual words and all pooled events (tr(σ_{ψc}Ê) ≥ +0.001525), while inside the passive depth-6 tree ℬ^{6} an explicit 8-word coherent Lüders event S_{6} certifies detection with exact rational pooled weight tr E_{S6} ≈ 3.807 × 10^{−6} (7.985× the best single word) and normalized pairing −0.001294 (Corollary 8.32(a)); on the d=2 Lubotzky– Phillips–Sarnak Ramanujan instrument (η= (1)/(2), q= (1)/(7)), the full Θ(ε) versus Θ(ε/ log(1/ε)) pooled separation holds with zero hidden constants at common budget W_{min} =ε^{4} (Theorem 8.31(b)(i)). We establish two sharp extensions demonstrating the full reach of this passive back-action separation. First, while every candidate-independent prefix-free protocol (and every candidate-dependent stopping rule of a fixed passive instrument) obeys the exact sharp universal pooled-weight ceiling 𝔼_{[ψ]}[G_{∗}(ψ)] ≤d((dε)/(1+dε))^{d−1}= O_{d}(ε^{d−1}) (Theorem 8.27), we prove the arbitrary-dimension (d≥2) sharp passive linear-noise theorem (Theorems 8.36, 8.41, and 8.46): in every fixed finite dimension d ≥2, one fixed unmodified passive coherent Lüders instrument (no active scheduling, candidate-independent depth T(ε)=T_{0}+ O_{d}(log(1/ε)), explicit 6d(d −1)-gate Kac–LPS alphabet 𝒰^{(d)}, ℋ_{2}^{sym}_{,2} transverse cancellation, Killing-field H_{0}^{d}(ℂP^{ d−1}) Sobolev contraction, and anisotropic matrix-field sub-solutions V_{W}) achieves simultaneously optimal pooled weight tr E_{S(σ)}≥c_{W} ε^{d−1}, normalized margin ≤−(1)/(2)ε, and

<!-- Source PDF page 2 -->

linear depolarization tolerance 0≤p≤c_{p}ε, closing its passive critical-exponent bracket to [d−1, d−1] at linear noise while classical confusion, every fixed λ ∈(0, 1], and sharp readout (η= 0) on the exact same passive instrument fail both the weight exponent (s^{early}_{pool,low}> d−1 even at p = 0, Theorem 8.29(a)) and the linear noise scale (independently certified in 50-digit interval arithmetic across d=2, 3, 4 with zero Weyl-box subdivision in d=4, 5, Corollaries 8.37, 8.42, and 8.47). Second, removing isotropic depolarization altogether, we prove that this arbitrary-dimension sharp passive theorem survives arbitrary small, gate-dependent, and predetermined time-dependent memoryless CPTP control errors – including strongly non-unital amplitude damping, replacement channels, dephasing, and coherent miscalibration – under max_{t,u} ‖𝒜^{(}_{u}^{t)}−𝒱_{u}‖_{⋄} ≤δ ≤c_{err}ε in the non-halved Kitaev–Watrous diamond norm (and even under ‖· ‖_{1→1}≤c_{err}ε): combining a provably sharp one-branch Loewner comparison (γ_{d}(τ_{∗}) =(d(1+τ∗))/(2(1−τ∗))), Loewner operator monotonicity of the finite-depth functional F^{ [k:T ]} in the Schrödinger backward recursion, complete labelled-instrument telescoping at the same fixed base depth T_{0}, and suffix-padding monotonicity yields uniform calibrated-subset detection (tr E_{S}^{A}_{(σ;A)}≥c^{rob}_{W} ε^{d−1}, tr(σ ̂E_{S}^{A}_{(σ;A)})≤−(1)/(2)ε) at depth T^{ rob}(ε)=T_{0} + O_{d}(log(1/ε)) across all d ≥2, keeping calibrated subsets S(σ; A) strictly distinct from channel-blind subsets and genuine quantum system–environment memory (Lemmas 8.48–8.49, Theorem 8.50, Remark 8.51, and Corollary 8.52). This quantum-instrument hierarchy sits inside a unified, self-contained theory of observable-quotient dynamical completion spanning five frameworks: (1) continuous-time Hilbert-space projected dynamics and Mori–Zwanzig reductions, (2) two-face dissipative–coherent spectral carriers, (3) finite stochastic predictive-fibre congruences, (4) quantum predictive-current and CP-instrument completions, and (5) measure-theoretic observable operator models (OOMs). We prove that all five share a single terminal linear duality quotient V =S/N (N= W^{⊥}, Section 2) yet bifurcate sharply under operator domains, spectral alignment, and positivity constraints: establishing bounded output-injection invariance N_{full}= {0}⊕N_{Q}, a four-tier unbounded C_{0}-semigroup domain hierarchy (from Dyson–Phillips and finite-rank Schur resolvents to a Rademacher breakdown D(L)∩ℋ_{Q}= {0}), Galerkin error bounds, and nonlinear counterexamples (Section 3, Theorems 3.1–3.6, Proposition 3.8); diagnosing CSCF Theorem 11.2 and proving sharp degenerate, non-normal, and infinite-dimensional Hilbert– Schmidt leakage transfer bounds (Section 4, Proposition 4.1, Theorems 4.2–4.5); resolving the minimal |C|_{min}=4 classical three-tier realization hierarchy (Section 5, Theorems 5.1– 5.2); and proving finite-dimensional bipolar cone realizability K= K^{rec} ⇐⇒ \overline{C_{eff}} = W ∩S_{+}^{∗}, exact synchronous product cones (K_{q}^{rec,(1⊗2)}= SEP^{∗}∩{tr = 1} and classical PR-box pseudo-states), the rank-one closure criterion realized by concrete Gaussian-rational and golden-angle two-qubit instruments via non-universal Sp(2)⊊SU(4), and matching finite-horizon and readout-blur laws (Sections 6–7 and Subsections 8.1–8.3, Theorems 6.1–8.8). Every theorem, counterexample, and interval certificate is accompanied by a self-contained 14-suite executable reproducibility package.

## Contents

1 Introduction 5

1.1 The Matched Instrument Comparison: Coherent Lüders Back-Action vs. Classi-

cal Confusion...................................... 5

1.2 Broader Context: Dynamical Completion Across Five Silos............ 7

1.3 Summary of Main Contributions........................... 8

1.4 Epistemic Discipline and Relationship to Prior Literature............. 11

2 The Universal Duality Skeleton and Three Structural Bifurcations 11

2.1 Linear Record Systems and the Terminal Autonomous Quotient.......... 11

2.2 Exact Dictionary Across the Five Silos........................ 13

2.3 The Five-Silo Implication Lattice and Three Structural Bifurcations....... 13

<!-- Source PDF page 3 -->

3 Autonomous Semigroup Completion, Unbounded Domains, and Nonlinear

Boundaries 14

3.1 Bounded Generators: Output-Injection Invariance and Semigroup Upgrade... 15

3.2 Unbounded C_{0}-Semigroup Generators: A Four-Tier Domain Theory....... 16

3.3 Quantitative Approximate Closure and Lyapunov Gap Stability.......... 19

3.4 Nonlinear Boundary: Failure of Output-Injection Invariance............ 20

4 Noncommuting Leakage Bounds, Degenerate Spectra, and Non-Normal Car- riers 21

4.1 Forensic Scope Diagnosis and Three Sharp Breakdowns.............. 21

4.2 Degenerate-Spectrum Three-Term Bound and Pythagorean Refinement..... 22

4.3 Complete Classification of Asymptotic Extremizers................. 23

4.4 Joint Non-Normal Generator G = −K −iC and Splitting Defect......... 24

4.5 Infinite-Dimensional Hilbert–Schmidt Extension and Fredholm Index....... 25

5 The Three-Tier Stochastic Hierarchy and Exact Minimal State Count 28

5.1 Common Setting and Characterization of Point-Level Congruence ......... 28

5.2 Exact Attainment at |C|_{min}= 4, |ℬ|_{min}= 2: All-Word Three-Tier Witness.... 29

5.3 Perturbation Stability: Zero-Measure Fragility of Tier 1 vs. Continuous Tier 2 .. 31

6 Bipolar Cone Characterization, Quantum Pseudo-States, Product Cones, and

the Measurement Criterion 32

6.1 Bipolar Characterization of Exact Positive-Cone Realizability........... 32

6.2 Exact Gaussian-Rational Single-Qubit Quantum Pseudo-States.......... 33

6.3 Exact Synchronous Product Cones, Classical Simpliciality Equivalence, and En-

tanglement Bifurcation................................. 34

6.4 The Exact Measurement Criterion for Eliminating Quantum Pseudo-States... 38

7 Concrete Eliminating Quantum Instruments, Control Minimality, and Quan- titative Finite-Horizon Bounds 40

7.1 A Concrete Finite-Alphabet Two-Qubit Eliminating Instrument.......... 40

7.2 Rank-One Collapse and Complete Control-Necessity Classification........ 42

7.3 Universal Finite-Horizon Obstruction and Quantitative Detection-Length Bounds 45

8 Exact Noise Tolerance of Fixed Quantum Instruments for Eliminating Pseudo-

States 50

8.1 Exact All-Word Readout-Noise Law and Instrument-Dependence Bifurcation.. 52

8.2 Accumulated Control Noise, Witness-Specific Thresholds, and Exact Half-SWAP

Certification....................................... 55

8.3 Uniform Noise Tolerance, Matching Asymptotics, and Golden-Angle Guarantee. 60 8.4 Measurement Back-Action Under Accumulated Control Noise: Classical-Confusion

Equivalence, Certified Lüders Separation, and the Uniform Θ(ε) Law....... 66

8.5 Partially Dephased Readout Updates: Fixed-Dephasing Collapse and the Exact

Joint Scaling Crossover λ = λ(ε)........................... 77

8.6 Worst-Case Word-Weight Laws and Shared Weight-Budget Comparison Across

Same-POVM Updates................................. 88

8.7 Pooled Measurement Records, Universal Aggregate-Weight Limits, and Noise-

Advantage Persistence................................. 99

8.8 Sharp Passive Qubit Theorem at Linear Control Noise: Exact Half-Space Recur-

sion and Lyapunov Sub-Solutions........................... 116

8.9 Sharp Passive Qutrit Theorem at Linear Control Noise: Killing-Field H^{3}(ℂP^{2})

Regularity and Exact Anisotropic Matrix-Field Sub-Solutions........... 126

<!-- Source PDF page 4 -->

8.10 Arbitrary-Dimension (d ≥ 2) Sharp Passive Theorem at Linear Control Noise: Equivariant ℋ_{2,2} Cancellation, Kac–LPS Spectral Gap, and H_{0}^{d}(ℂP^{ d−1}) Regularity143 8.11 Robustness of the Sharp Passive Theorem Under Arbitrary Small, Gate-Dependent,

and Time-Dependent Memoryless Control Errors.................. 158

9 Literature Positioning, Novelty Audit, and Predecessor Errata 169

9.1 Positioning Within Established Mathematical Literature.............. 169

9.2 Summary of Exact Corrections Required in Predecessor Manuscripts....... 173

9.3 Ablation Control.................................... 175

10 Discussion and Open Problems 175

10.1 Open Mathematical Problems............................. 177

A Computational Verification Certificates and Reproducibility 180
