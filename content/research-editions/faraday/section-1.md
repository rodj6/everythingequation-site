<!-- Source PDF page 3 -->

## 1 Introduction

Four-dimensional vacuum general relativity with two commuting spacelike Killing vectors provides the simplest symmetry-reduced sector of Einstein’s equations that retains both local gravitational-wave polarizations (+ and ×) together with their genuine nonlinear self-interaction [1–9]. Unlike spherically symmetric gravity (which has no local vacuum gravitons) or linearly polarized two-Killing reductions (whose single gravitational degree of freedom obeys a linear wave equation on a flat target [10–17]), the unpolarized sector places the two physical polarizations on the negatively curved symmetric space H^{2}= SL(2, ℝ)/SO(2). Classically, the negative curvature of this target fibre drives nonlinear polarization mixing between counter-propagating gravitational waves – the gravitational analogue of Faraday rotation discovered for cylindrical and colliding waves [8, 9, 18, 19]. At the quantum level, the nonlinear two-polarization cylindrical gravitational-wave model was directly quantized canonically by Korotkin and Samtleben [20], who constructed a Fock-space-type representation built from a complete Yangian-type algebra of quantum monodromy observables.

In canonical and worldsheet approaches to midisuperspace quantum gravity [21–26], two distinct perturbative quantization schemes also arise for the same reduced two-Killing Einstein–Hilbert action around a large areal radius R_{0}. The first is reduced Einstein canonical quantization (c_{G}= 0), which fixes Gowdy areal time ρ(t_{E}), normalizes the two transverse gravitational strains in the Corichi–Cortez–Mena Marugán (CCM) unit-norm parameterization [15–17], and quantizes the resulting coupled zero-mode and oscillator Hamiltonian without diffeomorphism ghosts or central-charge deformation. The second is critical Scheme C BRST quantization (c_{mat}=26, c_{G}=−23ℏ/(6π)), developed in the Bridge working manuscript [27] following free BRST quartet methods [28–31] and sigma-model Weyl invariance [32–34]. Scheme C introduces a conformal-factor central-charge shift and indefinite-norm timelike calibration oscillators whose ghost-number-zero relative cohomology carries a positive-definite Klein–Gordon inner product (Theorems A.1–A.2, corresponding to Theorems 81–82 of [27]) and admits a covariant, line-ordered order-ε^{2} Virasoro/BRST deformation (Theorem A.3, corresponding to Theorem 101 of [27]), alongside a formal fixed-cutoff all-orders transport construction on polynomial zero-mode vectors (Theorem 132 of [27]). Because [27] is an unpublished working manuscript without a public DOI, Appendix A supplies self-contained statements and complete proofs of every Scheme C result used in our main theorem.

A central structural test of this correspondence – whether the two quantizations share not only their classical limit but also a quantitative, gauge-invariant, normalizable quantum observable in the interacting two-graviton sector – is the first-order gravitational Faraday readout on colliding right- and left-moving graviton wavepackets at curvature order ε^{2}:= α^{′}/R_{0}^{2}.

## 1.1 Central result and three-step limit order

Plane-wave analysis in the two-Killing sector yields an order-ε^{2} polarization-mixing matrix K_{pol}^{(1,1)} = (α^{′})/(R_{0}^{2})(−(1)/(3)I_{4}−4Ŝ_{R} ̂S_{L}) at zero transverse momentum (k_{⊥} = 0). Passing from a formal four-dimensional plane-wave matrix element to a physical wavepacket measurement exposes two fundamental gaps:

(i) Oscillator tails, superposition, and BRST descent. Solving the order-ε^{2} constraint algebra on polynomial

envelopes in target position q^{a} does not by itself justify wavepacket superposition, cutoff removal Λ →∞, or exchange of packet integration, mode summation, and differentiation. Moreover, the conserved Klein– Gordon pairing induces a non-identity order-ε^{2} Gram matrix G^{raw}_{Q} ≠ I_{4}, and bare oscillator Stokes operators fail both G^{raw}_{Q} -self-adjointness and BRST-cohomology descent – even on centered radial s-wave packets under normalizable parity-odd BRST-exact shifts.

(ii) Anisotropic orbital leakage and finite-width clock spread. Retaining the exact transverse dependence of

the level-(1, 1) operator K_{B}^{(1,1)}(q_{⊥}, p_{⊥}) introduces orbital angular momentum L_{+×}, isotropic momentum dispersion −(2)/(3)α^{′}p_{⊥}^{2}I_{4}, and anisotropic couplings (α^{′})/(3)(p^{2}_{+}−p^{2}_{×})(Q_{R}+ Q_{L}) +(2α^{′})/(3)p_{+}p_{×}(U_{R} + U_{L}) that genuinely create outgoing d-wave (m_{orb}= ±2) components outside the incoming radial s-wave. Simultaneously, the Scheme C relativistic clock frequency ω_{1}(k) = √k_{̂1}^{2}+ k_{⊥}^{2} + 11/(3α^{′}) varies across the packet, whereas the reduced Einstein Gowdy clock t_{E} is a c-number parameter.

Our main result (Theorem 8 in Section 6) resolves both gaps by proving a cutoff-independent first-variation theorem under an explicit, non-interchangeable three-step limit order:

<!-- Source PDF page 4 -->

Step 1. Fixed-packet, fixed-cutoff first variation. Construct the explicit normalizable first-order regulated state and slice-detector family on the full regulated space L^{2}(ℝ^{3})⊗P_{Λ}ℱ_{mat}⊗ℱ_{gh} (requiring only Theorems A.1–A.3 and Lemma A.4 of Appendix A), and form the complete unprojected normalized returned Stokes pairing ℛ^{Q,}_{UR}^{(Λ)}(ε^{2}; t_{1}) (and its reduced Einstein counterpart ℛ^{E,}_{UR}^{(Λ)}(ε^{2}; ∆t_{E}; c_{E})). Keeping the normalized packet profile ψ̃, the detector (orbital-inclusive or canonical Klein–Gordon packet-selective), the clock interval t_{1} = α^{′}ω_{0}∆τ_{0} > 0, and the cutoff Λ ≥2 fixed, compute the exact derivative ℛ^{(Λ)}_{1} (t_{1}) := ∂_{ε}2ℛ^{(Λ)}_{UR}(ε^{2}; t_{1})||_{ε2=0}, retaining denominator normalization, dressed preparations, BRST-dressed slice detectors, and both initial (t=0) and final (t = t_{1}) clock slices.

Step 2. Cutoff removal on the first-order derivative. Take Λ→∞ on ℛ^{(Λ)}_{1} (t_{1}) at fixed packet and

clock interval. We prove that ℛ^{Q,}_{1}^{(Λ)}(t_{1}) is strictly constant for all Λ ≥ 2 (and identically so on the Einstein side across all five zero-mode orderings c_{E}), because non-resonant levels N ≠1, the twelve-dimensional 𝒱_{+}-null dressing, and the detector-dressing insertion drop out pointwise in k, while Theorems A.1–A.3 and Lemma A.4 guarantee untruncated order-ε^{2} closure and BRST-representative invariance. Independent evaluation of the nonlocal Klein–Gordon-orthogonal packet-selective kernel yields the identical cutoff-removed coefficient:

```text
ℛ^{Q}_{1}[ ̃ψ](t_{1}) = 8∆τ_{0}∫_{ℝ3} d^{3}k | ̃ψ(k)|^{2}(ω_{0})/(ω_{1}(k)), ℛ^{E}_{1}[ ̃ψ_{⊥}](∆τ_{0}; c_{E}) = 8∆τ_{0}, (1.1)
```

on the velocity-matched clock domain ∆t_{E}= ∆τ_{0}, with zero first-order contribution from outgoing d-wave or radial-breathing orbital leakage.

Step 3. Controlled narrow-packet limit. Only after removing the cutoff on the derivative, take the

narrow-packet limit σ_{1}, σ_{⊥}→0^{+} on normalized radial s-wave packets (Gaussian Family A or initial-slice compactly supported C^{2}∩H^{3} Family B). By global non-asymptotic finite-width estimates (Lemma 7), ℛ^{Q}_{1}[ ̃ψ](t_{1}) → +8∆τ_{0} = ℛ_{1}^{E}[ ̃ψ_{⊥}](∆τ_{0}; c_{E}), with exact leading finite-width deviation 8∆τ_{0}(−(9)/(9604)α^{′}σ_{1}^{2}−(9)/(98)α^{′}σ_{⊥}^{2}) and explicit global quartic bounds valid for every finite (σ_{1}, σ_{⊥}).

The contribution is therefore sharply localized in the literature: classical gravitational Faraday rotation in colliding and cylindrical waves [8, 9, 18, 19], the Fock uniqueness of linearly polarized Gowdy quantization [14–17], and the direct nonperturbative canonical quantization of two-polarization cylindrical gravitational waves via quantum monodromy observables [20] are established separately. Complementing [20]’s integrable-systems quantization of the cylindrical sector, this paper focuses on the perturbative large-radius comparison between reduced canonical Einstein (CCM) quantization and critical Scheme C BRST quantization in the unpolarized two-Killing vacuum sector, establishing the matched, BRST-dressed, phase-independent first-order gravitational Faraday Stokes readout on explicitly specified normalizable wavepackets while simultaneously pinpointing exact obstructions – the O(ε^{0}) background mismatch, the O(ε^{2}) scalar-phase trace obstruction in strict U(4) ordered products, and the O(ε^{4}) four-graviton Fock-inequivalence barrier [35].

## 1.2 Scope boundaries and methodological discipline

To keep the exact reach of each theorem transparent, five scope boundaries and technical controls are enforced uniformly throughout the text, proofs, and companion reproducibility archive:

(1) First-variation theorem vs. finite-coupling continuum remainder. Theorem 8 establishes the exact three-step limit order (∂_{ε}2|_{0} at fixed packet, detector, clock interval, and cutoff Λ≥2, followed by Λ→∞, followed by σ_{1}, σ_{⊥} → 0^{+}). We make no claim that ε^{2}Λ^{2} ≪ 1 supplies a uniform bound on the full finite-coupling remainder ℛ^{Q,}_{UR}^{(Λ)}(ε^{2}; t_{1}) −8ε^{2}∆τ_{0} as Λ grows with ε→0: local-chart error estimates bound individual contributions (clock spread, local h^{(4)} metric terms, orbital leakage) rather than the full O(ε^{4}) multi-level oscillator sector K(I−P_{(1,1)})P_{Λ}K.

(2) Distinction between the wavepacket theorem, four-dimensional ordered products, and truncated-model

numerics. The continuum normalizable-wavepacket correspondence (Theorem 8), the four-dimensional k_{⊥}= 0 ordered-product comparison and trace obstruction (Theorem 9), and the independent 28-mode

<!-- Source PDF page 5 -->

numerical integrations of the specified truncated finite-ε model (Section 8, verify_04) are stated and verified strictly at their separate scopes.

(3) Precise domain of compact support, weak Weyl–oscillator extension, and regulated differentiability. For

Packet Family B, strict compact support in transverse position (|q_{⊥}| ≤L) holds on the initial slice t = 0, whereas free positive-frequency Klein–Gordon and Schrödinger evolutions spread position support at t > 0 while conserving exact compact longitudinal momentum support (|k_{̂1}−k̄_{̂1}| ≤∆_{1}) and an explicitly bounded transverse second moment ⟨q_{⊥}^{2}⟩(t). Because f^{ comp}_{0} ∈C_{c}^{2}(ℝ^{2}) ∩H^{3}(ℝ^{2}) \ H^{4}(ℝ^{2}), individual fourth-order operator compositions in Theorem A.3 do not act strongly in L^{2}(ℝ^{3}) on Family B; instead, we state Theorem A.3 first on the smooth Schwartz packet core 𝒟_{core} (covering Family A directly) and prove its exact extension to Family B in Lemma A.4 via fourth-order principal-symbol cancellation, weak sesquilinear-form Virasoro closure, and radial s-wave smooth mollification in the weighted Sobolev space 𝒲_{3}^{+} with explicit continuity estimates into the constraints, Klein–Gordon pairing, and detectors. Differentiability in ε^{2} at 0 is established directly for the explicitly constructed normalizable first-order regulated family rather than extrapolated from formal polynomial-vector exponentiation (Bridge Theorem 132 of [27]).

(4) Elimination of truncation, sign, and curvature pitfalls. All mode-cutoff residuals at finite M_{CUT} are

audited without filtering (L^{(2)}_{m}Ψ_{0}≠0 for every m≥1, with closure proved analytically via (H_{0}−2 + m)R_{m}=0); the positive-frequency Klein–Gordon envelope carries −iα^{′}ω_{0}∂_{q̂2} from η_{̂2̂2}=−1; and the zero-mode Weyl shift −(α^{′})/(3R_{0}^{2}) equals +(α^{′})/(24)R^{(H2)} since R^{(H2)}= −8/R_{0}^{2}.

(5) First-principles derivation without stipulated Bridge inputs. Neither G_{Q}= I_{4}, Φ = I_{4}, ∆t_{E}= ∆τ_{Q}, nor

a chosen Einstein ordering constant c_{E}=−(1)/(3) is stipulated; all four are derived from first principles in Sections 3, 4, and 7, exposing the exact scalar-phase trace obstruction of Theorem 9.

Higher-order composition at O(ε^{4}), continuum finite-coupling dynamics across the Shale–Stinespring UV growth of intermediate N ≥2 channels, two-loop Riem^{2} dressing, and the η =1/4 hyperbolic Ricci-flow horizon lie outside the present first-order scope and are catalogued in Section 9.

## 1.3 Conventions and roadmap

We set 16πG_{2} = 1 (leaving action-scale invariance explicit in Section 2) and keep α^{′} := ℏ/(2π) explicit in physical formulas (writing ς := √α^{′}/2 where convenient), using ε^{2} := α^{′}/R_{0}^{2} and ε := √α^{′}/R_{0} > 0. Target-space coordinates in the boosted Scheme C flat-base frame are q^{a}=(q_{̂1}, q_{̂2}, q_{+}, q_{×}) with flat metric η_{ab} = diag(+1, −1, +1, +1), forward timelike clock t ≡ q_{̂2}, and canonical momenta p_{a} = −i∂_{q}a, p^{a} = η^{ab}p_{b} = (−i∂_{q̂1}, +i∂_{q̂2}, −i∂_{q+}, −i∂_{q×}). Worldsheet cylinder coordinates σ ∈ [0, 2π) carry oscillator zero modes α_{0}^{a}=α̃_{0}^{a}=√α^{′}/2 η^{ab}p_{b} and [α_{r}^{a}, α_{s}^{b}]=rη^{ab}δ_{r+s,0} (and identically for α̃_{r}^{a}). On the two-dimensional fibre H^{2}, our Riemann sign convention yields R_{+×+×}= −4/R_{0}^{2}< 0 and Ricci scalar R^{(H2)}= −8/R_{0}^{2}< 0.

Section 2 derives the two-Killing reduction, physical polarization variables, dressing invariance, and twist-frame equivalence. Section 3 summarizes the inherited Scheme C theorems, proves untruncated order- ε^{2} BRST closure and 144D ghost cohomology, verifies the positive-frequency clock sign, derives the non-identity Klein–Gordon pairing, and constructs the BRST-dressed slice Stokes detector. Section 4 develops the independent reduced Einstein CCM quantization, clock velocity matching, irreducible O(ε^{0}) background mismatches, and the five zero-mode ordering prescriptions. Section 5 specifies the shared physical record, packet families, orbital-inclusive and canonical Klein–Gordon packet-selective detectors, and the explicitly normalizable regulated first-order pairing family. Section 6 proves the momentum–time closure, orbital leakage decomposition, non-asymptotic finite-width bounds, and the main cutoff-independent first-variation theorem (Theorem 8), including an independent evaluation of the nonlocal packet-selective kernel and its contrast with naive raw-field L^{2} projection. Section 7 establishes the four-dimensional Schur-unique Bridge map and scalar-phase trace obstruction (Theorem 9). Section 8 presents initial-slice all-orders H^{2} localization estimates and independent 28-mode numerical checks of the truncated model. Section 9 summarizes what is established and catalogues open problems. Appendices A–B supply self-contained proofs of the Scheme C foundations and the Family B 𝒲_{3}^{+} domain extension together with the verification-suite index.
