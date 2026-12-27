<!-- Source PDF page 5 -->

## 1 Introduction

## 1.1 The Matched Instrument Comparison: Coherent Lüders Back-Action vs. Classical Confusion

Two quantum instruments can agree on every first-outcome probability and still differ dramatically in how much control noise their sequential measurement records can tolerate when certifying positivity of a quantum state. Fix a finite dimension d ≥ 2, computational-basis projectors P_{j} =|e_{j}⟩⟨e_{j}| (j =1, . . . , d), a finite symmetric unitary control alphabet 𝒰 ⊂SU(d) (A=|𝒰|≥2) with spectral gap γ_{S} >0 on L^{2}_{0}(ℂP^{ d−1}), positive branch weights p_{u}= (1−q)/(A) and q ∈(0, 1), readout blur η ∈(0, 1) (α:=1 −(d−1)/(d)η >β := (η)/(d) >0, F_{j} :=(1 −η)P_{j}+(η)/(d)I_{d}), and per-control depolarization p ∈[0, 1). Compare two trace-preserving completely positive (CP) instruments sharing the exact same noisy control branches Φ^{(}_{u}^{p)}(ρ) = p_{u}[(1−p)V_{u}ρV_{u}^{∗}+ptr(ρ)(I_{d})/(d)] and the exact same one-step readout POVM {qF_{j}}^{d}_{j=1} (Φ_{m}^{†}_{j}(I_{d}) = qF_{j}), differing solely in their post-measurement state update:

• Coherent Lüders readout (ℐ_{p,η}^{Lud}, λ = 0): Ψ_{m}^{(η}_{j}^{)}(ρ) := qF^{ 1}_{j}^{/2}ρF_{j}^{1/2}, which preserves off-diagonal

coherences while differentially amplifying |e_{j}⟩ against |e_{j}⟩^{⊥};

• Classical-confusion readout (ℐ_{p,η}^{conf}, λ = 1): Φ_{m}^{(η}_{j}^{),conf}(ρ) := qαP_{j}ρP_{j} +qβ∑_{l≠j}P_{l}ρP_{l}, an

entanglement-breaking update that dephases in {|e_{j}⟩} while still sharpening F_{j}^{k}/ tr(F^{ k}_{j}) → P_{j} on repeated readouts (Proposition 8.2).

Both instruments are embedded in the one-parameter partially dephased family Φ^{(}_{m}^{η,λ}_{j}^{)}:= (1 −

λ)Ψ_{m}^{(η}_{j}^{)}+ λΦ_{m}^{(η}_{j}^{),conf} (λ ∈[0, 1]) sharing the same one-step POVM {qF_{j}} identically.

Our central quantitative result settles how much control noise these matched instruments tolerate when uniformly ruling out every trace-one Hermitian non-PSD candidate σ∈𝒮_{−}(ε) := {σ∈Herm(ℂ^{d}):tr σ=1, λ_{min}(σ)≤−ε} by a pooled accepting subset S(σ)⊆ℒ of mutually exclusive measurement records (E_{S} :=∑_{w∈S}E_{w}, tr(σE_{S})<0) meeting a common aggregate event-weight budget tr E_{S}≥W_{min}= ε^{s} on a fixed passive instrument (q∈(0, 1) constant):

• Linear vs. logarithmically reduced noise tolerance under a common pooled-weight budget

(Theorems 8.11, 8.14, 8.18, 8.19, 8.30, and 8.31): For every common pooled-weight exponent s > s^{∗}_{pool,ach} := (d −1)(1 +(log(1/(1−q)))/(γ_{S})) +(log(1/(qα)))/(2 log ρ), coherent Lüders achieves linear control-noise tolerance,

```text
p^{pool}_{crit}^{,unif}(ε; η, 0, ε^{s}) = Θ(ε),
```

whereas classical confusion attains and is capped at the logarithmically reduced scale

```text
p^{pool}_{crit}^{,unif}(ε; η, 1, ε^{s}) ≍ p^{pool}_{crit}^{,sup}(ε; η, 1, ε^{s}) = Θ((ε)/(log(1/ε))),
```

an unbounded Ω(log(1/ε)) advantage that interpolates globally across all λ ∈ [0, 1] as p^{pool}_{crit}(ε; η, λ, ε^{s}) ≍ (ε)/(1+log_{+}(λ/ε)) (retaining linear tolerance iff λ(ε) = O(ε)). The identical separation already holds for individual legal words meeting a common single-word weight budget tr E_{w} ≥ε^{s} (s>s_{ach}^{∗}, Theorems 8.23–8.24), while candidate-independent active scheduling (q_{t} ∈{0, 1}, switching pure control and pure readout stages) pushes the common pooled budget in d = 2 down to W_{min}= ε^{1+ν} for any ν> 0 (Theorems 8.30(b) and 8.31(b)(iii)).

• Concrete certified examples near the front (Theorem 8.12(c), Corollaries 8.25(a) and 8.32(a),

and Theorem 8.31(b)(i)): On our symmetric Gaussian-rational two-qubit instrument ℐ_{p,}^{sym}_{1/2}^{,SU(4)}_{,λ}

(d = 4, A = 10, p_{u} = (4)/(49), q = (9)/(49)) at control noise p = (3)/(200) = 0.015, classical confusion fails to detect the canonical witness σ_{ψc}(10^{−2}) (λ_{min} = −10^{−2}) across all infinitely

<!-- Source PDF page 6 -->

many individual words and all pooled accepting events (uniform margin ≥ +0.001525), whereas inside the single fixed-depth passive tree ℬ^{6} an explicit 8-word mutually exclusive coherent Lüders event S_{6} certifies detection with exact rational aggregate weight tr E_{S6} = (42,154,339,707)/(11,073,029,760,800,000) ≈3.807 × 10^{−6} (7.985× the best single word) and exact normalized pairing −(301,456,631)/(232,905,778,750) ≈−0.001294 (and −(103,889,980,871)/(145,566,111,718,750) ≈−0.000714 at λ=ε). Likewise,

on half-SWAP (σ_{EW} = (1)/(2)𝔽), coherent Lüders jumps the noise threshold discontinuously from p^{conf}_{∗} (σ_{EW}; η) = 1− (25)/(√1777) ≈ 0.406943 to p^{Lud}_{∗} (σ_{EW}; η) = 1 for every 0 < η < 1 (Theorem 8.12(c)(i)); and on the d=2 Lubotzky–Phillips–Sarnak Ramanujan instrument (η = (1)/(2), q = (1)/(7)), the full Θ(ε) vs. Θ(ε/ log(1/ε)) pooled separation holds with zero hidden constants at the single-digit common budget W_{min}= ε^{4} (s^{LPS}_{pool,ach}≈3.5576 < 4, cutting the single-word budget s = 9 in half).

Reach of the Main Result: Optimal Passive Scaling in Every Finite Dimension d ≥2 and Arbitrary Memoryless CPTP Control Errors. Two deeper theorems push this separation to its sharp geometric and physical boundaries without relaxing passivity (holding 𝒰, η, and q∈(0, 1) strictly constant, with no active scheduling):

(R1) Arbitrary-Dimension (d≥2) Sharp Passive Theorem at the Universal Pooled

Ceiling (Theorems 8.27, 8.29, 8.36, 8.41, and 8.46): Every candidate-independent prefix-free protocol (and every ψ-dependent stopping rule of a fixed passive instrument) obeys the exact sharp universal pooled-weight ceiling 𝔼_{[ψ]}[G_{∗}(ψ)] ≤d((dε)/(1+dε))^{d−1}= O_{d}(ε^{d−1}) (Theorem 8.27). In every fixed finite dimension d ≥2, we prove that one fixed unmodified passive coherent Lüders instrument (in the joint H^{d}(ℂP^{d−1}) Sobolev- and transverse-contractive regime, unconditionally satisfied for every spectral-gap alphabet 𝒰⊂SU(d) – explicitly the 6d(d−1)-gate coordinate-block Kac–LPS alphabet 𝒰^{(d)} of Lemma 8.43 – and all sufficiently small 1 −η>0) simultaneously attains optimal pooled weight tr E_{S(σ)} ≥ c_{W} ε^{d−1}, uniform normalized margin ≤−(1)/(2)ε, and linear depolarization tolerance 0≤p≤ c_{p}ε on the unmodified tree ℬ^{T(ε)} at candidate-independent depth T(ε) = T_{0}+O_{d}(log(1/ε)), closing its passive pooled critical-exponent bracket completely to [d−1, d−1] at linear noise. On the exact same passive instrument, classical confusion (λ = 1), every fixed partial dephasing λ ∈(0, 1], and sharp readout (η= 0) suffer a simultaneous double obstruction: they fail both the weight exponent (s^{early}_{pool,low} = (d −1)(1 +(log(1/(1−q)))/(log Λ_{ctrl})) > d −1 even at p=0, Theorem 8.29(a)) and the linear noise scale (O_{d}(ε/ log(1/ε)) for every W_{min} >0,

Theorem 8.31(a)). We certify these bounds with zero hidden constants in 50-digit outward-rounded interval arithmetic across d = 2, 3, 4 (with zero Weyl-box subdivision in d = 4, 5; Corollaries 8.37, 8.42, and 8.47).

(R2) Robustness Under Arbitrary Small, Gate-Dependent, and Time-Dependent

Memoryless CPTP Control Errors (Lemmas 8.48–8.49, Theorem 8.50, Remark 8.51, Corollary 8.52): Removing the isotropic-depolarization assumption completely, the exact same fixed passive coherent Lüders instrument and fixed noiseless base depth T_{0} survive arbitrary small, gate-dependent, and predetermined time-dependent memoryless CPTP control errors A=(𝒜^{(1)}, . . . , 𝒜^{(T)}) – including strongly non-unital amplitude damping, state-dependent replacement channels, dephasing, and coherent miscalibration – satisfying max_{t,u} ‖𝒜^{(}_{u}^{t)}−𝒱_{u}‖_{⋄} ≤ δ with δ ≤ c_{err}ε in the non-halved Kitaev–Watrous diamond norm (in fact requiring only ‖· ‖_{1→1}≤c_{err}ε). Combining a provably sharp one-branch Loewner comparison on the inner anisotropic wedge (γ_{d}(τ_{∗})= (d(1+τ∗))/(2(1−τ∗))), Loewner

operator monotonicity of the actual finite-depth functional F^{[k:T]} in the Schrödinger backward recursion (bypassing wedge invariance of faulty children), complete labelled-instrument telescoping at depth T_{0}, and suffix-padding monotonicity yields uniform calibrated-subset

<!-- Source PDF page 7 -->

detection with tr E_{S}^{A}_{(σ;A)} ≥c_{W}^{rob}ε^{d−1} and tr(σ ̂E_{S}^{A}_{(σ;A)})≤−(1)/(2)ε at candidate- and channel-independent depth T^{rob}(ε) = T_{0} +O_{d}(log(1/ε)) across every fixed d ≥2, while keeping the calibrated-selection quantifier S(σ; A) cleanly separated from channel-blind subsets and genuine quantum system–environment memory (Table 17).

## 1.2 Broader Context: Dynamical Completion Across Five Silos

The sequential positivity-certification problem above arises natively inside a broader mathematical problem recurring across operator theory, linear and nonlinear control, statistical mechanics, stochastic processes, and open quantum systems: dynamical completion under partial observation. Given a state space S evolving under a family of linear or Markovian dynamical maps and observed through a coarse readout R, what is the coarsest enlargement of the readout state that closes into an autonomous dynamical system reproducing all future observations, and when does that minimal autonomous completion inherit extra structural properties – such as strong continuity of a semigroup, two-sided dissipative–coherent decoupling, point-level Markov lumpability, or realization within a classical probability simplex or quantum positive-semidefinite (PSD) cone?

Although this problem has deep classical roots in Kalman observability and geometric control [41, 76, 70], Mori–Zwanzig projection theory [77, 52, 17, 25], Markov chain lumpability [43, 23], hidden Markov identifiability and observable operator models (OOMs) [55, 38, 39, 11], computational mechanics [19, 69], and quantum stochastic instruments [21, 47, 1], five contemporary branches of source–readout and dynamical-quotient research have developed closely related fragments in largely disconnected notations:

(1) Silo 1 (Continuous-Time Hilbert-Space Projected Dynamics): Exact Mori–Zwanzig

integro-differential projections for orthogonal splittings ℋ = ℋ_{P} ⊕ℋ_{Q}, the dynamically invisible subspace N_{Q} = ∩_{t≥0}ker(PLQe^{tQLQ}), and the minimal Volterra completion

$$
\widehat{\mathcal H}_P=\mathcal H_P\times(\mathcal H_Q/N_Q)\ [62].
$$

(2) Silo 2 (Two-Face Dissipative–Coherent Spectral Carriers): Simultaneous control of

a dissipative contraction e^{−tK} and a coherent unitary flow e^{−itC} on a compressed subspace via the dissipative Gram defect M(τ)=A(2τ) −A(τ)^{2} and closure-to-coherence transfer bounds [61, 67, 60].

(3) Silo 3 (Finite Stochastic Instruments and Predictive-Fibre Congruences): All-future trace equivalence ∼_{∞} on finite state carriers X_{C}, the induced point partition Z_{∞}= X_{C}/∼_{∞}, and the point-level strong lumpability hypothesis (SPC-2 Assumption 16.4) required for intrinsic quotient instruments [66].

(4) Silo 4 (Quantum Predictive-Current and Quantum-Instrument Completions):

Minimal Heisenberg-invariant Hermitian subspaces 𝒲 closing controlled sector weights and probability currents [63], discrete quantum-instrument OOM quotients [65], and PSD-rank minimal stationary realizations [64].

(5) Silo 5 (Measure-Theoretic OOMs and Positive-Cone Pseudo-States): Banach-space linear completions V = M(X)/W^{⊥} for hidden Markov sources, horizon dichotomies, and the strict inclusion K ⊊ K^{rec} producing record-positive pseudo-states outside the image of the probability simplex [65].

The thesis of this paper is deliberately two-sided. On the unifying side, we prove that all five silos instantiate a single canonical linear duality construction ⟨S, O⟩ governed by the word-generated observable subspace W, its dynamically invisible annihilator N = W^{⊥}, and the terminal autonomous quotient V = S/N (Section 2). On the separating side, we resist any artificial collapse: we prove sharp structural bifurcation theorems showing that the five silos

<!-- Source PDF page 8 -->

genuinely diverge whenever inner-product spectral alignment, positivity-cone or entanglement constraints, sequential back-action under noise, unbounded operator domains, or nonlinear geometry intervene.

## 1.3 Summary of Main Contributions

Every theorem stated in this manuscript is proved in standard, self-contained mathematical terms, independent of any specialized source–readout vocabulary, and verified by an accompanying 14-suite executable exact-arithmetic and numerical reproducibility package (Appendix A). Our principal contributions are organized into six main developments:

(I) Autonomous Semigroup Completion, Unbounded-Domain Hierarchy, and Non-linear Boundary (Section 3). For an arbitrary (possibly infinite-dimensional) Hilbert space ℋ = ℋ_{P} ⊕ℋ_{Q}, any bounded linear generator L ∈ℬ(ℋ), and any bounded linear readout K with ker K= ℋ_{Q}, we prove by output-injection invariance that the full unobservable subspace N_{full}:=∩_{t≥0}ker(Ke^{tL}) equals {0} ⊕N_{Q} identically, independent of both PLP and QLP (Theorem 3.1). This directly refutes Remark 35 of [62], upgrades its Volterra-equation closure (Theorem 7.6 of [62]) to an exact autonomous first-order C_{0}-semigroup on ℋ̂_{P} = ℋ_{P} ×E_{dyn} with explicit 2×2 block generator L̂ and terminal universal property, and yields the exact memory-kernel vanishing criterion 𝒦 ≡0 ⇐⇒ Ran(QLP) ⊆N_{Q}.

For unbounded closed generators L : D(L) →ℋ of C_{0}-semigroups T(t), we establish a complete four-tier domain classification (Theorems 3.3–3.5):

• Always: N_{full} = ∩_{t≥0}ker(PT(t)) is closed and T(t)-invariant, and ℋ/N_{full} carries a

terminal quotient C_{0}-semigroup T̂(t) with D(L̂) =Π(̂ D(L)).

• Tier U1 (ℋ_{P} ⊆D(L)): The Closed Graph Theorem forces LP ∈ℬ(ℋ), and Dyson– Phillips perturbation identities establish full output-injection invariance N_{full}(L) = N_{full}(L −LP) even when PLQ is unbounded (illustrated by the left-shift semigroup on L^{2}(0, ∞) with ϕ(x) =√2e^{−x}∈D(L) \ D(L^{∗}), where PLQ is an unbounded Weiss L^{2}-admissible boundary observation operator [75]).

• Tier U2 (ℋ_{P} ⊆D(L)∩D(L^{∗})): Both LP and C_{Q}= PLQ are bounded, L_{Q}= QLQ|_{DQ} generates a C_{0}-semigroup T_{Q}(t), and Theorem 3.1 extends verbatim.

• Tier U3 (Resolvent Schur-Complement Invariance, including all finite-rank readouts dim ℋ_{P} <∞): Even when ℋ_{P} ⊈D(L) and ‖PLQ‖_{op} diverges as O(N^{3/2}) (Dirichlet Laplacian with ϕ_{k}∝1/k), the resolvent block R_{PP} (λ) is invertible for large λ, R(λ, L_{Q}) equals the exact Schur complement S_{Q}(λ), and C_{Q}R(λ, L_{Q}) = R_{PP} (λ)^{−1}R_{PQ}(λ) is bounded, preserving N_{full} = {0}⊕∩_{λ>ω}ker(C_{Q}R(λ, L_{Q})); moreover, if L−ωI is dissipative, Lumer–Phillips guarantees that L_{Q} always generates a quasi-contractive C_{0}-semigroup.

• Tier U4 (Complete Block Breakdown): For the Dirichlet Laplacian on L^{2}(0, 1) and the closed Rademacher subspace ℋ_{Q}= span{r_{n}}_{n≥1}, we prove D(L) ∩ℋ_{Q}= {0}: QLQ is not densely defined and generates no C_{0}-semigroup, yet ℋ/N_{full} still carries an exact quotient C_{0}-semigroup.

We also prove exact Galerkin truncation identities and Lyapunov singular-value gap bounds for approximate closure (Theorem 3.6), and prove via explicit 2D and 3D symbolic counterexamples that output-injection invariance fails in the nonlinear smooth-submersion setting of [62], Section 8 (Proposition 3.8).

(II) Degenerate-Spectrum, Non-Normal, and Infinite-Dimensional Leakage Bounds

(Section 4). We give an exact forensic diagnosis of CSCF Theorem 11.2 [61]: its proof

<!-- Source PDF page 9 -->

is valid under its explicit hypothesis C = h(K) ∈ W^{∗}(K), but breaks maximally when C ∈/ W^{∗}(K) – under either noncommutativity ([K, C] ≠ 0) or intra-eigenspace degeneracy (C ∈{K}^{′}\W^{∗}(K), e.g., K = I, C = σ_{x}) – and its companion Gram identity M(τ) = B(τ)^{∗}B(τ) fails for non-normal generators exhibiting one-sided closure (PLQ = 0, QLP ≠ 0). For arbitrary (possibly degenerate) Hermitian K≤ΛI with distinct-eigenvalue gap g_{cl}> 0 and arbitrary Hermitian C= h(K)+C_{deg} +C_{⊥}, we prove the sharp three-term bound

```text
‖Qe^{−itC}J‖_{F} ≤min{√k, (|t| L_{h} e^{Λτ})/(τ)√Tr M(τ) + |t| ‖QC_{deg}J‖_{F}+(|t|)/(√2 g_{cl})‖[K, C]‖_{F}},
(1.1)
```

together with its Pythagorean Hilbert–Schmidt refinement (Theorem 4.2), completely classify all asymptotic extremizers attaining the 1/√2 constant as t→0 (Theorem 4.3), extend the leakage and Lie–Trotter splitting estimates to the joint non-normal generator G = −K−iC including indefinite Hermitian parts K ≥ κ_{min}I relevant to non-normal black-hole quasinormal-mode transients [40] (Theorem 4.4), and establish the infinite-dimensional Hilbert–Schmidt extension via the finite joint spectral measure of [K, P], divided-difference multipliers, the far-off-diagonal operator C_{>δ} = m_{δ}(ad_{K})[K, C], and Fredholm-index homotopy invariance (Theorem 4.5).

(III) Exact Three-Tier Realization Hierarchy and Minimal State Count |C|_{min} =4

(Section 5). Formalizing the three stochastic completion tiers on a common finite-state base, we prove that SPC-2 Assumption 16.4 holds if and only if A_{b}(W_{pt}) ⊆ W_{pt} for all symbols b, where W_{pt} = span{1_{D} : D ∈ Z_{∞}} ⊇ W, which automatically forces 2≤dim W <|Z_{∞}|<|C| whenever Assumption 16.4 fails (Theorem 5.1). Consequently, every stochastic instrument with |C|≤3 states satisfies Assumption 16.4 automatically, proving the sharp lower bound |C|_{min} = 4. We construct an explicit 4-state, binary-alphabet (|ℬ| = 2) rational source achieving the exact minimum |C| = 4 (improving on the 5-state examples of [66] and earlier audit notes) that simultaneously witnesses Tier 1 failure, exact all-word Tier 2 autonomous closure (dim W = 2), and a certified Tier 3 pseudo-state ν = ((6)/(5), −(1)/(5), 0, 0) ∈ K^{rec}\ K, proved for all finite word lengths via a generation certificate and an inductive invariant ratio cone [(2)/(7),(7)/(2)] (Theorem 5.2). We further exhibit a one-parameter family A_{b}(ε) that leaves every finite-word probability and the Tier 2 OOM identically unchanged while breaking Tier 1 for every ε > 0, contrasting this zero-measure discontinuity with the linear horizon stability bound TV(P_{ν}^{(L)},P̃_{ν}^{(L)}) ≤ (1)/(2)Lδ (Proposition 5.4).

(IV) Bipolar Cones, Exact Synchronous Product Cones, and the Measurement Criterion (Section 6). Using the bipolar theorem, we resolve the finite-dimensional characterization left open in [65], Chapter 25: V_{+} is always closed, pointed, and generating (proper) in V , and exact positive-cone realizability K = K^{rec} holds if and only if \overline{C_{eff}} =W ∩S_{+}^{∗} in both classical and quantum systems (Theorem 6.1). We construct an exact Gaussian-rational, noncommuting, tomographically complete (dim W = 4, N = {0}, horizon 2) single-qubit quantum instrument {Φ_{0}, Φ_{1}} whose Kraus operators contain no square roots, prove the all-word Lorentz-cone contraction ‖⃗u_{w}‖_{2}≤11/29, and certify an open Bloch shell 1 < ‖rr‖_{2}≤29/11 of genuinely coherent non-PSD quantum pseudo-states (Theorem 6.2). For synchronous parallel products, suffix padding and cone-tensor closedness (Lemma 6.3) establish the exact identities C_{eﬀ}^{(1⊗2)}=C_{eﬀ}^{(1)}⊗_{min} C_{eﬀ}^{(2)} and V_{+}^{rec,(1⊗2)}=

V_{+}^{rec,(1)}⊗_{max}V_{+}^{rec,(2)} (Theorem 6.4). This yields both a sharp classical equivalence – for

locally cone-exact finite classical sources, K_{cl}^{(1⊗2)}= K_{cl}^{rec,(1⊗2)} holds if and only if at least one local quotient cone is simplicial (witnessed by an explicit 4-state square-cone classical source whose self-product natively generates the Popescu–Rohrlich nonlocal box [57] as

<!-- Source PDF page 10 -->

a product OOM pseudo-state, Example 6.5) – and the exact quantum block-positive slice: locally cone-exact quantum products yield K_{q}^{rec,(1⊗2)} = SEP^{∗}∩{tr = 1}, whose pseudo-states are precisely normalized entanglement witnesses (exemplified by σ_{EW} = (1)/(2)𝔽). Finally, we prove the exact measurement criterion (Theorem 6.7): ambient word positivity eliminates all non-PSD trace-one candidates if and only if 𝒫_{1}(ℂ^{d}) ⊆\overline{ℰ} (automatically forcing N = {0}), while incomplete tomography obeys K_{q}= K_{q}^{rec} ⇐⇒ ext(W∩𝒟(ℂ^{d})) ⊆\overline{ℰ}, sharply separating state recovery from positivity certification.

(V) Concrete Two-Qubit Eliminating Instruments, Sp(2) Control Minimality, and

Quantitative Finite-Horizon Bounds (Section 7). We realize the rank-one closure criterion on M_{4}(ℂ) with an explicit 9-outcome quantum instrument ℐ_{θ} combining five weighted unitary control branches (four local Pauli rotations plus V_{e}= e^{+iθX⊗X}, θ/π∈/ℚ) with four strictly local computational-basis projective branches M_{ab} = (2)/(3)|ab⟩⟨ab|, proving that legal finite 6-angle Schmidt–Euler words eliminate all two-qubit pseudo-states (Theorem 7.1), with both exact Gaussian-rational (θ =arccos(3/5), all Kraus entries in ℚ(i)) and golden-angle (θ= πτ) instantiations. Using first-measurement rank-one collapse (Proposition 7.3), we classify all 32 control subsets (Theorem 7.4): every subset of size ≤3 fails even tomographic completeness, local-only controls leave all entanglement witnesses intact, and every 4-control subset containing e already eliminates all pseudo-states via the proper 10-dimensional compact symplectic group Sp(2) ⊊SU(4) – proving that SU(4) gate universality is not necessary for asymptotic elimination. Lastly, we prove that every finite word horizon L leaves non-PSD candidates in dimension d ≥2 (Proposition 7.5), establish an effective zero-hidden-constant detection-length bound L_{detect}(σ)≤1 + 108√∆_{σ}/ε for ℐ_{πτ} contrasted with asymptotic Solovay–Kitaev O(log^{c}(∆_{σ}/ε)) and Bourgain–Gamburd O(log(∆_{σ}/ε)) compilation for a symmetric 14-outcome Gaussian-rational instrument (Theorem 7.8), and prove a matching exact-constant universal Fubini–Study Haar-volume lower bound and finite-horizon escape fraction valid for every finite-alphabet instrument on M_{d}(ℂ) (Theorem 7.9).

(VI) Matched Coherent Lüders vs. Classical-Confusion Noise Tolerance, Pooled

Weight Budgets, Arbitrary-Dimension Sharp Passive Closure, and Memoryless CPTP Robustness (Section 8). Building the complete proof chain behind the headline comparison introduced above:

• Baseline readout blur and reset/control-noise laws (Subsections 8.1–8.3): Exact rank-one measure-and-prepare survival law λ_{min}(σ) ≥−(η)/(d(1−η)) (Theorem 8.1), restoration of full elimination by both coherent Lüders and classical-confusion updates sharing the identical one-step POVM {qF_{j}} (Proposition 8.2), exact half-SWAP depolarization thresholds p_{∗}(σ_{EW}; 0)=1 −(25)/(√1777) ≈0.406943 (Gaussian-rational) and 0.276913 (golden-angle; Lemma 8.4 and Theorems 8.5–8.6), and the matching uniform law p_{crit}(ε; η) ≍ (∆εη)/(log(1/∆εη)) (ε/ log(1/ε) at η = 0; Lemma 8.7, Theorem 8.8, and Corollary 8.9).

• Matched back-action comparison and partial-dephasing crossover (Subsections 8.4– 8.5): Exact classical-confusion cone identity \overline{C_{eff}} (ℐ_{p,η}^{conf}) = \overline{C_{eff}} (ℐ_{p,}^{reset}_{0} ) (p^{conf}_{crit}(ε; η) ≍ ε/ log(1/ε), Theorem 8.11), non-monomial iff interior separation with discontinuous half-SWAP jump p^{Lud}_{∗} (σ_{EW}; η) = 1 (Theorem 8.12), uniform linear law p^{Lud}_{crit}(ε; η) = Θ(ε) via exact d-dimensional infidelity contraction and IFS cooling (Lemma 8.13, Theorem 8.14, and Corollary 8.15), fixed-dephasing collapse to Θ(ε/ log(1/ε)) for every fixed λ ∈ (0, 1] (Lemma 8.17 and Theorem 8.18), and the matching global crossover p_{crit}(ε; η, λ) ≍ (ε)/(1+log_{+}(λ/ε)) with linear-regime iff λ(ε) = O(ε) (Theorem 8.19 and Corollary 8.20).

<!-- Source PDF page 11 -->

• Individual-word and pooled-event shared weight-budget comparisons (Subsections 8.6– 8.7): Two-sided worst-case individual-word weight laws (s^{∗}_{ach} vs. four-tier unavoidable loss) and shared single-word budget separation (W_{min} = ε^{s}, s > s^{∗}_{ach}; Lemma 8.22, Theorems 8.23–8.24, Corollary 8.25, and Remark 8.26); sharp universal pooled-weight ceiling 𝔼_{[ψ]}[G_{∗}(ψ)] ≤ d((dε)/(1+dε))^{d−1} (Theorem 8.27); passive early-readout obstruction

s_{pool}^{early}_{,low} > d−1 vs. p = 0 Sobolev H^{2}(S^{2}) Ω(ε) achievement (Lemma 8.28 and Theorem 8.29); fixed-passive pooled annulus-IFS (s > s^{∗}_{pool,ach}, explicitly s = 4 on d = 2 LPS) vs. candidate-independent actively scheduled (q_{t}∈{0, 1}) protocols (Theorem 8.30); and pooled persistence of the full Ω(log(1/ε)) separation and crossover with exact 8-word SU(4) pooled certificate S_{6} (Theorem 8.31, Corollary 8.32, Tables 12–13, and Remark 8.33).

• Reach: sharp passive Ω_{d}(ε^{d−1}) linear-noise closure in every fixed dimension d ≥2 and arbitrary memoryless CPTP control-error robustness (Subsections 8.8–8.11): Qubit half-space recursion and d = 2 LPS interval certificates (Lemmas 8.34–8.35, Theorem 8.36, and Corollary 8.37); qutrit 𝒰_{36}, H_{0}^{3}(ℂP^{ 2}) Killing contraction, and anisotropic matrix-field sub-solutions V_{W} (Lemmas 8.38–8.40, Theorem 8.41, and Corollary 8.42); general-d Kac–LPS alphabet 𝒰^{(d)}, ℋ_{2}^{sym}_{,2} cancellation, H_{0}^{d}(ℂP^{ d−1}) Sobolev contraction, and zero-box d = 4, 5 certifications closing passive coherent Lüders to [d −1, d −1] at linear noise in every d≥2 (Lemmas 8.43–8.45, Theorem 8.46, and Corollary 8.47); and full robustness under arbitrary small, gate-dependent, and predetermined time-dependent memoryless CPTP control errors (including non-unital amplitude damping and coherent miscalibration) with calibrated accepting subsets S(σ; A) and six 50-digit interval certifications across d = 2, 3, 4 (Lemmas 8.48–8.49, Theorem 8.50, Remark 8.51, Corollary 8.52, and Table 17).

## 1.4 Epistemic Discipline and Relationship to Prior Literature

Throughout this work we draw a strict line between established classical theory, structural synthesis across disconnected formalisms, corrections to specific statements in predecessor manuscripts, and genuinely new theorems or sharp witnesses. Section 9 provides a detailed attribution and errata map placing every theorem against classical control, operator theory, OOM/positive-realization theory, quantum measurement, covariant POVMs, sequential instruments, diamond-norm channel perturbation theory, non-Markovian process tensors, trajectory purification, noisy quantum trajectories, harmonic analysis on symmetric spaces, classical representation theory, variance bounds, coherence, noisy channels, and quantum gate compilation [41, 76, 20, 24, 75, 38, 39, 11, 72, 36, 37, 32, 31, 35, 14, 50, 16, 45, 2, 74, 56, 49, 6, 8, 9, 3, 33, 15, 51, 27, 58, 53, 73, 46, 44, 29, 7, 68, 18, 4, 57, 59, 48, 54, 30, 22, 13, 10], together with an explicit ablation verification confirming that 100% of the mathematical results depend solely on standard functional analysis, linear algebra, and probability theory.
