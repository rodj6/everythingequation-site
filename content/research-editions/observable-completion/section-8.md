<!-- Source PDF page 50 -->

## 8 Exact Noise Tolerance of Fixed Quantum Instruments for Eliminating Pseudo-States

Sections 6–7 established that noiseless finite-alphabet quantum instruments whose unitary control closure acts transitively on 𝒫_{1}(ℂ^{d}) (including our 8-outcome Sp(2) and 9/14-outcome SU(4) constructions) eliminate every non-PSD trace-one candidate across all finite words, while any finite word horizon L leaves a quantifiable Haar fraction of near-boundary pseudo-states undetected. We now solve the physical noise problem raised by this architecture: precisely how much readout blur or accumulated per-gate control depolarization can a fixed quantum instrument tolerate before positivity certification breaks down?

As clarified in our discussion of open noise mechanisms, merely adjoining an optional noisy outcome branch leaves a complete family of noiseless words intact and does not contract \overline{ℰ} strictly inside 𝒟(ℂ^{d}). Genuine contraction occurs when noise resides on operations that every detecting word must traverse:

(1) Readout noise on all measurement branches (Section 8.1): Every detecting word

must contain at least one measurement symbol (pure-control words yield only (1)/(d)I_{d}). For rank-one measure-and-prepare readouts with depolarizing blur η ∈ [0, 1), suffix collapse determines \overline{ℰ}_{η} identically and yields the exact all-word survival law λ_{min}(σ) ≥−(η)/(d(1−η))

while leaving tomographic completeness (W =Herm(ℂ^{d})) unbroken on [0, 1). We further

<!-- Source PDF page 51 -->

prove that this law depends strictly on the instrument update map, not merely on its one-step POVM: both a coherent Lüders square-root update and a multi-term entanglement-breaking classical-confusion projective update share the exact same one-step POVM yet restore full pseudo-state elimination via repeated outcomes m^{k}_{j}.

(2) Accumulated control noise inside every unitary branch (Section 8.2): Putting a

depolarizing channel of strength p∈[0, 1) inside every unitary control branch yields the exact normalized effect Ê_{u,j}= s_{n}P_{u,j}+(1−s_{n})(I_{d})/(d) with s_{n}= (1−η)(1−p)^{n} (n = |u|). For any fixed candidate without zero-control detection, the exact witness-specific threshold p_{∗}(σ; η) is always attained by a finite legal word below an explicit analytic cutoff N_{cut}, enabling exact all-word certification of half-SWAP (σ_{EW} = (1)/(2)𝔽) across both our Gaussian-rational and golden-angle instruments.

(3) Uniform noise tolerance and matching Θ(ε/ log(1/ε)) asymptotics (Section 8.3):

Proving the sharp uniform spectral-spread bound ∆_{σ}≤1−dλ_{min}(σ) directly from tr σ= 1, establishing a self-contained spectral-gap covering lemma on ℂP^{d−1}, and combining it with the exact noisy Fubini–Study Haar-cap bound yields matching upper and lower asymptotic noise scales p_{crit}(ε; η) ≍ (∆εη)/(log(1/∆εη)) (∆ε_{η} := ε− (η)/(d(1−η)) > 0), and in particular p_{crit}(ε)≍ (ε)/(log(1/ε)) under sharp readout (η =0) for our symmetric Gaussian-rational SU(4) and Sp(2) instruments – strictly tighter by a logarithmic factor than single-step readout blur – alongside an explicit zero-hidden-constant Ω(ε^{3/2}) guarantee for the inverse-free golden-angle instrument.

(4) Measurement back-action under accumulated control noise (Section 8.4): Fixing the same control alphabet, per-control depolarization p, branch weights, and one-step readout POVM {qF_{j}} across the reset, classical-confusion, and Lüders instruments, we prove that the classical-confusion instrument has the exact same closed word-effect cone as the sharp-readout instrument at the same p for every 0 ≤η< 1 (Theorem 8.11), completely erasing readout blur while leaving accumulated control noise intact. By contrast, coherent Lüders back-action yields a strictly larger closed word-effect cone on (p, η) ∈ (0, 1)^{2} if and only if at least one control is non-monomial (Theorem 8.12), jumping the half-SWAP threshold discontinuously from 1 −(25)/(√1777) ≈0.406943 to p^{Lud}_{∗} (σ_{EW}; η) = 1 for every 0<η < 1 (backed by three exact rational separating certificates), and – via an exact d-dimensional infidelity contraction lemma and contractive Lüders iterated-function-system (IFS) cooling paired with a Clifford-torus concavity upper bound – upgrading even the uniform small-margin control-noise law from Θ(ε/ log(1/ε)) all the way to p^{Lud}_{crit}(ε; η)=Θ(ε) for every transitive finite control alphabet and every fixed 0<η<1 (Theorem 8.14 and Corollary 8.15).

(5) Partially dephased readout updates and the exact joint crossover λ = λ(ε) (Section 8.5): Interpolating continuously between coherent Lüders (λ = 0) and classical

confusion (λ = 1) via Φ_{m}^{(η,λ}_{j}^{)} = (1 −λ)Ψ_{m}^{(η}_{j}^{)}+ λΦ_{m}^{(η}_{j}^{),conf} at fixed one-step POVM {qF_{j}}, we prove exact closed-cone monotonicity in λ, establish via a first-readout chronological split and Haar-cap union bound that every fixed λ ∈ (0, 1] restores the full logarithmic penalty p_{crit}(ε; η, λ) ≍ (ε)/(log(1/ε)) for symmetric Gaussian-rational instruments (even while

0<λ<1 −ρ^{−1} retains p_{∗}(σ_{EW}; η, λ)=1, sharply separating witness-specific from uniform fragility; Theorem 8.18), and resolve the full joint limit λ = λ(ε): linear tolerance p_{crit}(ε; η, λ(ε))=Θ(ε) persists for a transitive finite alphabet if and only if λ(ε)=O(ε), while under spectral gap γ_{S}> 0 adaptive capped-block mixed-update IFS cooling matches the Haar-cap upper bound to the exact dimension prefactor (d)/(d−1) across the entire joint regime λ/ε→∞, yielding the unified global crossover law p_{crit}(ε; η, λ)≍ (ε)/(1+log_{+}(λ/ε)) uni-

<!-- Source PDF page 52 -->

formly over all λ ∈ [0, 1] with O(log(1/ε)) total word length (Theorem 8.19 and Corollary 8.20).

(6) Worst-case word-weight laws and shared weight-budget comparison (Section 8.6):

Restricting every update to individual legal words obeying a common minimum word-effect weight tr E_{w}≥W_{min}= ε^{s}, we prove exact attainment of the worst-case best weight W_{best}(ε, p; η, λ), establish exact per-letter trace-retention brackets and a universal eigenvalue condition-number readout lower bound n_{m}(w) > (log(1+1/ε))/(2 log ρ) (Lemma 8.22), prove a matching two-sided polynomial law for W_{best} combining an adaptive-tail, final-cap-matched refinement of Theorem 8.19 (with uniform Ω(ε) normalized separation margin and λ-uniform constants) against a four-tier progressive sharpening of Theorem 7.9 via Moran–Kraft cost counting, tilted minimum-readout bounds, and canonicalized reachable effects (Theorem 8.23), and decide the shared-budget comparison: the coherent Lüders Ω(log(1/ε)) tolerance advantage survives intact under a common polynomial weight budget W_{min}= ε^{s} – both unconditionally at explicit zero-hidden-constant exponents (s = 390 on ℐ_{p,}^{sym}_{1/2}^{,SU(4)}_{,λ} and s=9 on the d=2 Lubotzky–Phillips–Sarnak Ramanujan instrument)

and sharply at every s > s^{∗}_{ach}:= (d−1)/(γ_{S})log(1/p_{min}) +(log(1/(qα)))/(2 log ρ), where classical confusion simultaneously attains its full logarithmic scale via certified finite sharpening words um^{k}_{j} and the entire joint dephasing crossover is preserved intact (Theorem 8.24 and Corollary 8.25).
