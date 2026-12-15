<!-- Source PDF page 180 -->

## A Computational Verification Certificates and Reproducibility

The quantitative claims, explicit counterexamples, exact rational identities, and random-trial bound checks in Sections 3–8 are accompanied by a self-contained Python 3.12 verification suite distributed in reproducibility/, executed via the master script python run_all.py. Exact stdout logs and JSON certificates are written to reproducibility/results/, and full theorem-to-script provenance is recorded in VERIFICATION_LEDGER.md. Finite-word checks and randomized stress tests serve strictly as independent computational verification of the examples and bounds proved analytically in the text; all-word, infinite-dimensional, and universal statements rest on the proofs themselves. Tables 19–27 summarize the machine-checked certificates across the fourteen verification suites.

| Script | Claim Checked | Arithmetic | Recorded Certificate |
| --- | --- | --- | --- |
| verify_01 | Thm 3.1 (50 non-normal systems, general K, 𝒦 ≡0 control) | Double (numpy/scipy) | max ‖P_{Nfull} − P_{{0}⊕NQ}‖_{2} = 1.538 × 10^{−12}; max ‖Π̂e^{tL} − _{L}̂_{−11} e^{t} Π̂‖_{2} = 1.816 × 10; max ‖𝒦‖= 1.981 × 10^{−14} |
| verify_01 | Thm 3.3 (U1/U3 left-shift Weiss operator; Dirichlet Schur resolvent) | Exact sympy + numpy | Left-shift boundary & Schur residuals= 0; Dirichlet‖PLQ‖_{op}: 14.38 →159.58 →1274.13; Schur err ≤1.13 × 10^{−14} |
| verify_01 | Thm 3.5 (Rademacher H^{2} blowup) | numpy exact integrals | min_{‖f‖2=1} ‖f^{′′}‖^{2}_{2,K}: 8.59 × 10^{5}→ 5.52×10^{7} → 3.53×10^{9} (K = 32, 128, 512) |
| verify_01 | Thm 3.6 (Galerkin & Lyapunov gap) | numpy/scipy | Lyapunov block id = 3.428 × 10^{−16}; Galerkin Duhamel id = 5.737×10^{−16}; ‖e_{r}‖ = 1.072× 10^{−3}≤2.238 × 10^{−2} |
| verify_01 | Prop. 3.8 (2D & 3D nonlinear injection) | Exact sympy | 2D diff: 0 (c=0) vs. 2z_{0}t^{2} (c= 1); 3D rank d𝒪(0, 0, z_{2}): 2 →3 |
| verify_02 | Prop. 4.1 (Noncommuting, K= I, one-sided L) | numpy/scipy | Tr M(1) = 0, leakage = 1.0000000000; one-sided M_{G}(1) = 0, ‖Qe^{L}J‖_{F} = 2.325442 |
| verify_02 | Thm 4.2 (500 degenerate d = 6, k = 2 complex triples) | numpy/scipy | 0 violations; orth. err ≤ 3.027×10^{−14}; max(LHS/RHS) = 0.911915 |
| verify_02 | Thm 4.3 (d = 4, k = 2 extremizer + break control) | numpy/scipy | LHS/RHS = 0.9999999971 (t = 10^{−4}); break (iii) → 0.333333 = 1/3 |
| verify_02 | Thm 4.4 (500 PSD+indef. G = −K −iC, splitting, Kerr toy) | numpy/scipy | Duhamel id = 8.088 × 10^{−16}; 0 violations (PSD 0.7332, indef. 0.6554, split 0.8566); Kerr peak 3.6793× at t = 1.90 |
| verify_02 | Thm 4.5 (Divided-diff. multiplier, C_{>δ}, half-line homotopy) | numpy/scipy | Divided-diff. id≤10^{−14};C_{>δ} self-adjoint & block ids ≤10^{−14}; half-line \| ‖QUP‖_{HS}−‖PUQ‖_{HS} \| = 0.00 |

Table 19: Computational verification certificates for Sections 3–4 (verify_01 and verify_02).

<!-- Source PDF page 181 -->

| Script | Claim Checked | Arithmetic | Recorded Certificate |
| --- | --- | --- | --- |
| verify_03 | Thm 5.2 (Optimal 4-state binary witness, \|w\| ≤10) | Exact Fraction | 2,047 words (0 rational error); A_{0}(2, {2, 3}) = 0 ≠ (5)/(32); g_{0}/g_{1} ∈ [0.301442, 3.317388] ⊂[(2)/(7),(7)/(2)] |
| verify_03 | Thm 5.1 (2,000 rational 3-state sources) | Exact Fraction | 1,033 nontrivial Z_{∞}; 0 violations of SPC-2 Assumption 16.4 |
| verify_03 | Thm 6.4(a) & Prop. 5.4 (Tensor & perturbations) | Exact Fraction + numpy | dim W^{(1⊗2)} = 2×2 = 4; silent defect (5ε)/(32); 200-trial TV bound 0 violations (max = 0.2379) ∑ |
| verify_04 | Thm 6.2 (1-qubit Gaussian-rational instrument, \|w\| ≤ 8) | Exact sympy / Fraction | M^{ ∗}M −I = 0; det W_{gens} = 43904/6103515625; 511 words 100% positive; max ‖uu_{w}‖_{2} = 0.290067 ≤(11)/(29) |
| verify_04 | Thm 6.4(c) (σ_{EW} = (1)/(2)𝔽) & Trine rank | Exact sympy + numpy | tr(σ_{EW}(E_{1} ⊗E_{2}))−(1)/(2)tr(E_{1}E_{2}) = 0; 1,000 random PSD pairs ≥ 0; delayed trine D_{sector}= 6 < 9 |
| verify_05 | Ex. 6.5 & Thm 6.7(b) (Square-cone PR-box; ℂ^{3} Lüders) | Exact Fraction + sympy | 340 local & 272 product words exact; CHSH(σ_{PR}) = 4 > 2; ℂ^{3} rank-2 extreme ray, λ_{min}(σ_{amb}) = −(2)/(3) |
| verify_05 | Thms 7.1–7.4 (9/8/14-out instruments, 32-subset ablation, all 4Sp(2) Pauli certs) | Exact sympy + numpy | Exact TP= 0, legal word & rank- 1 collapse = 0; all 4 Sp(2) commutator trees & O_{k}^{⊤}J_{Ωk}O_{k} =J_{2} exact; 100-trial err 1.93 × 10^{−15} |
| verify_05 | Thms 7.8–7.9 (Fibonacci covering, near-boundary words, Haar LB) | numpy/scipy | Fib err 5.42 × 10^{−14}; w_{EW} (L= 39) norm. −0.4971, trace 2.44 × 10^{−37}; 20 trials 100% det.; 531 ball tests (0 viol.) |

Table 20: Computational verification certificates for Sections 5–7 (verify_03 through verify_05).

<!-- Source PDF page 182 -->

| Script | Claim Checked | Arithmetic | Recorded Certificate |
| --- | --- | --- | --- |
| verify_06 | Thm 8.1 & Prop. 8.2 (Readout-noise law; Lüders & confusion contrast) | Exact sympy + numpy | Symbolic TP/Kraus/suffix collapse exact; dim W = 16 (η < 1) → 1 (η = 1); η = (1)/(2) M&P inf +(1)/(40) vs. Lüders/conf. AZem^{2}_{01}= −(10,111)/(87,500) |
| verify_06 | Lem. 8.4 & Thms 8.5–8.6 (Control noise; exact half-SWAP p∗, 4,000-pair gold cert) | Exact sympy + 50-digit mpmath.iv | Symbolic sn = (1−η)(1−p)^{n} exact; GR half-SWAP p∗=1 −(25)/(√1777) (9·625^{3} < 1777^{3}, ℤ[i,(1)/(5)]); gold p∗ = 0.276913 (4,000 pairs max ≤ 5.503 < 6.996) |
| verify_06 | Lem. 8.7, Thm 8.8, Cor. 8.9 (Uniform bounds & challenges) | numpy/scipy | 2,000-trial spread & FS cap checks (0 viol.); 90/90 adv. det. at p^{gold}_{lb}; certified all-word survivor (A = 10, ε=10^{−2}, p=0.015, 444 words ≥0.0448) |
| verify_07 | Thm 8.11 (Exact classical-confusion cone equivalence & finite words) | Exact sympy | Identical 1-step POVM/TP, multi-meas. decomp., repeat limit, p = 1/η = 1 exact; half-SWAP (p = (1)/(4), η=(3)/(4)): AZem^{3}_{01}= −(203,447)/(4,240,000) |
| verify_07 | Thm 8.12 (Lüders iff separation, p^{Lud}_{∗} (σEW)=1, 𝒰3 twin, η = 0 boundary, 3 rational certs) | Exact sympy + Schröd. replay | Half-SWAP m^{2}_{01}AZem01 & m^{2}_{10}BZem10 = −(277)/(29,320); σstrict m^{2}_{00}em00 = −(1,271)/(76,600); σ_{ψ0}((1)/(50)) m^{2}_{11}em^{2}_{11} = −(6,524)/(988,375); η = 0 arbitrary-ωj cone match exact |
| verify_07 | Lem. 8.13, Thm 8.14, Cor. 8.15 (Uniform Θ(ε) Lüders law; sharpenedγ=(5)/(58)) | Exact sympy + numpy | 4,000-trial Lem. 8.13 & 2,000-trial torus concavity (0 viol.); uniform slack (4)/(265); L^{gold}_{0} ((1)/(2))=1,218; d=4 (10/10 det. at p = 10^{−2}ε); d = 2 (20/20 det. at p = 0.35ε, 1.71× conf. Haar UB) |

Table 21: Computational verification certificates for Sections 8.1–8.4 (verify_06 and verify_07).

<!-- Source PDF page 183 -->

| Script | Claim Checked | Arithmetic | Recorded Certificate |
| --- | --- | --- | --- |
| verify_08 | Lem. 8.17 & Thm 8.18 (Partial dephasing factorization, cone monotonicity, fixed-λ collapse, half-SWAP at λ=(1)/(4), all-word survivor) | Exact sympy + Schröd. + numpy | Kraus/POVM/TP, commutation & cone monotonicity exact; half-SWAP p∗ = 1 (λ < 1 − ρ^{−1}), m^{4}_{01}AZem01 & m^{4}_{10}BZem10 = −(379)/(264,928) (Schröd. exact); 10,000-trial Lem. 8.17(c)–(d) (0 viol.); certified all-word survivor (A = 10, ε = 10^{−2}, p = 0.015, 111 prefixes) across λ ∈{1, 0.5, 0.25, 0.10} (≥+0.001525) |
| verify_08 | Thm 8.19 & Cor. 8.20 (Exact joint crossover λ = λ(ε), golden-angle linear bound, 6-regime d = 2 sweep, capped blocks) | numpy | d = 4 gold (η = (1)/(2)): L0 = 1,218, kmax = 3, λ ≤ 5.36(ε)/(1+4ε) (ε ≤ 0.0051); 10/10 det. at λ ∈ {0, 0.5ε, ε}; d = 2 20/20 det. across6 regimes beating conf. UB at λ=0.2ε (1.71×), 10ε (1.22×), and ε log(1/ε) (1.24× at 10^{−12}); near-pole cap gain +57.8 orders in tr Ew |
| verify_09 | Lem. 8.22 (Per-letter retention, aligned-block LB, compactness, R(Ew)≤ρ^{2nm}, non-monotone control) | Exact sympy + numpy | Exact cancellations (400)/(29),(200)/(29); 5,000 word trials, 3,000 aligned-block trials (min ratio 1.723), 500 compactness & 2,000 margin-ineq. checks (0 viol.); m00AZm11 ratio tr Ew^{(1)}/ tr Ew^{(0)}=(4)/(3) exact |
| verify_09 | Thm 8.23(b) (4-tier unavoidable weight loss, exact CP commutations, PF matrices, Kraft leaf check) | Exact sympy + numpy/scipy | Exact CP commutations + p > 0 AZ non-commutation;√ Λ_{SU(4)} = 7, Λ_{Sp(2)} = 3+2 2; B-ary Kraft sum = 1.000000 (111 internal, 1,444 leaves); Table 10 exact across all 4 instruments |
| verify_09 | Thms 8.23(a), 8.24, Cor. 8.25 (Effective budgets, SU(4) rational certs, d=2 LPS/GR2 adaptive-tail sweeps) | Exact sympy + 50-digit mpmath.iv + Schröd. | 50-digit mpmath.iv: L0=498, ζ≤ 0.004912<ζ0 =⇒ s=390 (λ=0, p ≥ (1)/(2)[1−(1+ε)^{−1/498}], margin ≤−(ε)/(8(1+4ε))), s = 497 (mix), s = 1,290 (gold),√s=9 (d=2 true LPS (I±2iσa)/ 5, Bloch cos = −3/5, s^{LPS}_{ach} ≈ 8.6542475); σ_{ψc}(10^{−2}) CC survives all words at p=0.015 (≥ +0.001525) while m^{2}_{00}AZe^{−1}m^{2}_{00} detects (tr Ew= 4.767 × 10^{−7}, pmax= 0.0394, Schröd. exact,5.02× heavier than CC AZe^{−2}m^{4}_{11} at p=0.002); d = 2 LPS/GR220/20 det. at1.22× p^{conf}_{ub} withmax s ≤4.59 (LPS) /4.63 (GR2), Schröd. err ≤3.8 × 10^{−16} |

Table 22: Computational verification certificates for Sections 8.5–8.6 (verify_08 and verify_09).

<!-- Source PDF page 184 -->

| Script | Claim Checked | Arithmetic | Recorded Certificate |
| --- | --- | --- | --- |
| verify_10 | Thm 8.27 (Prefix-free normalization, sharp Beta integral, adversarial sub-POVMs, Voronoi & depth-7 LPS saturation, SPRT ballot sums) | Exact sympy + numpy | Symbolic Beta integral, optimal α∗ = (d)/(d−1), & strict factor-d gain exact; prefix-free errs ≤ 6.28 × 10^{−16}; 9 (d, ε) sub-POVM sweeps (0 viol., incl. ε = 1); Voronoi-4000 min W/C=0.99825, min U/Umax= 0.99826; LPS depth-7 (559,872 leaves) min W/C=0.94168, max= 1.02813; SPRT ballot sums match z^{m} to 10^{−10} |
| verify_10 | Lem. 8.28 & Thm 8.29 (Arbitrary-d exterior-square purification, exact H^{2}(S^{2}) Sobolev d=2 passive Lüders certs, T= 200 passive MC) | Exact sympy + numpy | Symbolic telescoping Sobolev constant∑ 1, M2(η), M_{2}^{∗}(η), & _{j}Λ^{2}Fj exact; 2,000-trial purification (d ∈ {2, 3, 4}, 0 viol.); zero-hidden-constant d = 2 LPS certs: (q = (1)/(7), η = (9)/(10)) =⇒ κ^{∗} = 0.81637, κ = 0.91537, c0 ≥ 0.81853 (vs. CC early LB 1.0958); (q = (1)/(200), η = (1)/(2)) =⇒ κ^{∗} = 0.75339, κ=0.86832, c0 ≥0.87555; T= 200 MC (η=(1)/(2), q=(1)/(7)): Lüders min /r = 0.74 (p = 0) & 0.60 (p = 10^{−4}) vs. CC 0.00 |
| verify_10 | Thms 8.30–8.31 & Cor. 8.32 (Pooled annulus-IFS trials, exact Table 12 exponents, two-sided SPRT boost, θ-cap majority checks, 8-word SU(4) rational pooled cert) | Exact sympy + Schröd. + numpy | 3,000 annulus-IFS trials (0 viol., max κ/ub = 0.2713, min ret = 1.7257); 24/24 Thm 8.30(b)(i) θ-cap checks PASS (θ≥0.05<1/3, margin ≤ −(θ)/(2)ε); d = 2 LPS η = (1)/(2) s^{∗}_{pool,ach} = 3.557616 < 4; two-sided SPRT boost exact; 8-word length-6 SU(4) pool S6 at p = (3)/(200): tr ES_{6}= (42,154,339,707)/(11,073,029,760,800,000) ≈ 3.807×10^{−6} (7.9853× single word, s_{eﬀ} =2.7097<2.9528), norm. pair −0.001294 (λ = 0) / −0.000714 (λ = ε), Schröd. exact (0 err) |

Table 23: Computational verification certificates for Subsection 8.7 (verify_10).

<!-- Source PDF page 185 -->

| Script | Claim Checked | Arithmetic | Recorded Certificate |
| --- | --- | --- | --- |
| verify_11 | Lems 8.34–8.35 (Bloch-ball dynamics, ℳimp self-adjointness, global O(p) Lyapunov floor, exact recursion 𝒰_{T}^{(p}_{ +1}^{)} = ℒp𝒰_{T}^{(p)}, general K1 bound) | Exact sympy + numpy | All Bloch-ball, D-contraction, ℳimp, LPS ℓ = 2, and H(vv, τ) pushforward identities exact; 10,500 Bloch-ball Lyapunov trials (0 viol., max excess −3.69 × 10^{−6}); non-cubic Step A check (λℋ_{2} =0.7066, θV = 0.99962 ≥ 0.99850); brute-force T = 0 . . . 4 (4,096 leaves, sum err 1.88×10^{−14}, max rec err 6.94×10^{−18}); 10,000 K1 trials & 5,000U0 trials (0 viol.) |
| verify_11 | Thm 8.36 & Cor. 8.37 (50-digit outward-rounded IV LPS sharp passive linear-noise certs, exact depth-5 tree replay, large-N passive trajectories) | 50-digit mpmath.iv + Schröd. + numpy | Outward-rounded 50-digit IV certs on d=2 LPS: (q=(1)/(7), η=(9)/(10)) =⇒ θ ≤ 0.99951823, log(1/θ) ≥ 4.818860× 10^{−4}, T0 =14,229, ε0 = 1.7094 × 10^{−4}, cp = 4.8537 × 10^{−5}, cW =0.032716; (q= (1)/(200), η= (1)/(2)) =⇒ θ≤0.99942960, log(1/θ)≥ 5.705627 × 10^{−4}, T0 =27,909, ε0 = 1.3005 × 10^{−3}, cp = 5.5540 × 10^{−5}, cW = 0.039242 (both cmar = (1)/(2)); depth-5 full tree (32,768 leaves, sum err 3.05 × 10^{−14}, 6/6 pooled events Schröd. err ≤ 1.36 × 10^{−20}); 200k MC at p = 10^{−2}ε (η = (1)/(2), q = (1)/(7)): tr ES/ε ∈ [0.570, 1.125], margin ≤−0.668ε |

Table 24: Computational verification certificates for Subsection 8.8 (verify_11).

<!-- Source PDF page 186 -->

| Script | Claim Checked | Arithmetic | Recorded Certificate |
| --- | --- | --- | --- |
| verify_12 | Lems 8.38–8.40 (𝒰36 spectral gap & 𝒯vec = (161)/(225), Killing-field H_{0}^{3}(ℂP^{ 2}) all-ℂP^{2} analytic proofs & anisotropic bump, depth-3 tree + Schröd. replay, 60-case all-anisotropy VW tests) | Exact sympy + Schröd. + numpy | 36 exact SU(3) symmetric √gates, half-int spins = 0, int spins ≤ 5/3, Jacobi k=1..6 exact, ‖T36\|ℋ_{1,1}‖= 0.4667 < 0.8868, 𝒯vec(S1, S2) = (161)/(225) & C_{Sob}^{(3)} exact; all-ℂP^{ 2} sympy C_{j}^{∓} Sylvester (≤ ρ), 𝔰𝔲(3) Casimir √ √ (KC1 ≤ 2 2, KC2 ≤ 4 3 < 8), & exact \|⃗D^{k}x0\|^{2}; 1st–3rd-order FD chain rules (≤8.9×10^{−6}) +2,000-pt cross-check (0 viol.) & anisotropic bump (max /ub=0.9943); depth-3 tree (59,319 leaves, sum err 1.13 × 10^{−13}, rec err6.94×10^{−18},6 Schröd. replays err 8.77×10^{−15}); 200-ray Weyl err1.08×10^{−15};60 anisotropic VW tests (30 with b1/b2 ≤ 10^{−3}, 20 NSD-control): intertwine 2.66 × 10^{−11}, max(ℒpVW )/VW =0.9686≤ 0.99999198, loss/ub 0.9794 |
| verify_12 | Thm 8.41 & Cor. 8.42 (50-digit outward-rounded IV𝒰36 sharp passive qutrit certs, large-N passive qutrit trajectories) | 50-digit mpmath.iv + numpy | Outward-rounded 50-digit IV certs on d = 3 𝒰36: (q = (1)/(20), η = (49)/(50)) =⇒ c0 ≥ 0.976050, θ ≤ 0.99999198, log(1/θ) ≥ 8.02003× 10^{−6} (2,155 Weyl boxes), T0 = 1,457,334, ε0=6.7468 × 10^{−10}, cp= 4.9966 × 10^{−7}, cW =0.011064; (q= (1)/(50), η=(19)/(20)) =⇒ c0≥0.925282, θ≤ 0.99998781, log(1/θ) ≥ 1.21900× 10^{−5} (1,191 Weyl boxes), T0 = 964,915, ε0 = 7.2713×10^{−10}, cp = 6.6380 × 10^{−7}, cW= 0.009473 (both cmar = (1)/(2)); MC at (q = (1)/(20), η = (3)/(5), p = 2×10^{−3}ε): tr ES/ε^{2} ∈ [0.056, 0.712] (23 dirs at ε = 0.04), margins ≤−0.765ε (can/aniso) / −9.547ε (−10ε) |

Table 25: Computational verification certificates for Subsection 8.9 (verify_12).

<!-- Source PDF page 187 -->

| Script | Claim Checked | Arithmetic | Recorded Certificate |
| --- | --- | --- | --- |
| verify_13 | Lems 8.43–8.45 (General-d drift D2 & −(d)/(d+1) Haar average, CCL Jacobi ODE & Gram overlap, 𝒰^{(d)} exact 𝒯vec, random 6-gate SU(4) ℋ2,2 solver, C_{Sob}^{(4)}, 𝔰𝔲(4) Casimir & ℂP^{3} Killing checks, d = 4 quartic bump, depth-2 full tree + Schröd. replay, separable µm/Gm, 24 adversarial d = 4VW tests) | Exact sympy + Schröd. + numpy | D2 (−(d)/(d+1)) & R_{oﬀ} exact (d = 2, 3, 4, 5); CCL Jacobi ODE & g_{k,k}^{(d)} exact (d=3, 4, 5, k≤5); 𝒰^{(d)} 𝒯vec err ≤3.54 × 10^{−16}; ‖T_{𝒰}(4)\|ℋ_{1,1}‖= 0.6444, ‖T_{𝒰}(4)\|_{Sym}2‖ = 0.8222 < λ^{(4)}_{S} =0.9293; random 6-gate SU(4) ℋ2,2 solver (λ2=0.7331, err 3.64 × 10^{−14}, drift in [−0.8529, −0.7683]); C_{Sob}^{(4)} exact, 𝔰𝔲(4) Casimir err 5.80 × 10^{−15}, ℂP^{3} Killing ‖C^{∓}‖≤√ 1.2017<ρ, KC1 ≤3.3447≤2 3, d = 4 bumpmax /R4= 1.29×10^{−11}; depth-2 tree (5,776 leaves, sum err 7.83×10^{−14}, rec err 2.08×10^{−17}, 6 Schröd. replays err 1.33 × 10^{−15}); separableµm/Gm err≤3.55×10^{−15} (d = 3, 4, 5); 24 adversarial d = 4 VW tests (12 with b1/b3 ≤ 10^{−3}, 6 NSD-control): intertwine 2.96× 10^{−12}, max(ℒpVW )/VW =0.9648≤ 0.999999996, loss/ub 0.9808 |
| verify_13 | Thm 8.46 & Cor. 8.47 (50-digit outward-rounded zero-box IV certifications on d=4𝒰^{(4)} & d = 5 𝒰^{(5)}, large-N passive d = 4 trajectories) | 50-digit mpmath.iv + numpy | Zero-box 50-digit IV∫certs on 72-gate 𝒰^{(4)} (with exact _{ℂP3} W0 dµ= (1)/(4) check): (q = (1)/(20), η = (999)/(1000)) =⇒ κ4 ≤ 0.944080, κ^{∗}_{4} ≤ 0.936434, c0 ≥ 0.999745, θ ≤ 0.9999999953, log(1/θ)≥4.70000 × 10^{−9}, T0 = 458,171,622, ε0 = 1.8794 × 10^{−15}, cp = 2.0587 × 10^{−10}, cW =0.002054; (q= (1)/(50), η= (999)/(1000)) =⇒ κ4 ≤ 0.935192, κ^{∗}_{4} ≤ 0.932133, c0 ≥ 0.999912, θ ≤ 0.9999999974, log(1/θ)≥2.60000 × 10^{−9}, T0 = 1,133,639,424, ε0 = 1.4162 × 10^{−15}, cp = 1.1044 × 10^{−10}, cW = 0.002055 (both 0 Weyl boxes, cmar = (1)/(2)); d = 5 𝒰^{(5)} (q = (1)/(20), η = (1999)/(2000)) zero-box θ ≤ 0.99999999927 < 1, M_{oﬀ} ≤ 1.5798 × 10^{−7}; MC on 𝒰^{(4)} (q = 0.08, η = (1)/(2), p = 10^{−3}ε): tr ES/ε^{3} ∈ [0.031, 6.898] (18 dirs at ε = 0.12), margins ≤−0.844ε (can/aniso) / −9.416ε (−10ε) |

Table 26: Computational verification certificates for Subsection 8.10 (verify_13).

<!-- Source PDF page 188 -->

| Script | Claim Checked | Arithmetic | Recorded Certificate |
| --- | --- | --- | --- |
| verify_14 | Lems 8.48–8.49 (Wedge κ=1 −τ∗ & ‖H‖1/(−tr H), exact Watrous dual ‖ℰγ − id‖⋄ = 2γ, 9,072 adversarial one-branch tests, 4 full-tree fixed/time-dependent heterogeneous checks across d = 2, 3, 4, negative controls, quantifier separation) | Exact sympy + Schröd. + numpy | Symbolic wedge ratio, factor-2d gain, & d = 2 . . . 5 Watrous dual Y0−Y1 = J(ℰγ−id) exact; 9,072 one-branch tests (7 error classes,d = 2 . . . 5, b1/b_{d−1} = 10^{−8}): 0 viol., 133 multi-pos exits from ℋ_{1}^{+}(d), 620 NSD ref crossings, 9,072/9,072 no- (1)/(1−s) neg-ctrl fails, swap tightness ≥ 0.999999999997; 4 full heterogeneous trees (d = 2 T = 4 4,096 td & T = 5 32,768 fx, d = 3 T = 3 59,319 td, d = 4 T = 2 5,776 td): TP err ≤ 2.31×10^{−13}, rec err ≤ 3.47×10^{−18} (vs. wrong 𝒜^{†}_{u} neg-ctrl3.83×10^{−6}–4.92×10^{−5}), tele L^{1} ≤ 0.460, F ≤ 0.039, 348 NSD hits, 24/24 pooled Schröd. err ≤8.67 × 10^{−19}; d = 2T= 5 quantifier check: cal S(σ; 𝒜) ≤−0.504ε vs. 3 uncal S0(σ) leaves ≥−0.5ε (−0.379ε) |
| verify_14 | Thm 8.50 & Cor. 8.52 (Six 50-digit outward-rounded IV robustness certs across d = 2, 3, 4 with printed-decimal assertions; exact forward-Schröd./backward-Heis. non-unital time-dep. MC trajectories) | 50-digit mpmath.iv + Schröd. + numpy | All 6 outward-rounded 50-digit IV certs printed-decimal PASS: d = 2 LPS (cerr= 4.3544 × 10^{−5}, 3.2285 × 10^{−5}, ε^{rob}_{0} = 1.7727 × 10^{−3}, 1.7427 × 10^{−2}), d = 3 𝒰36 (cerr = 3.3178 × 10^{−7}, 4.4077 × 10^{−7}, ε^{rob}_{0} = 1.2809× 10^{−8}, 1.3382× 10^{−8}), d= 4 𝒰^{(4)} 0-box (cerr = 1.0289 × 10^{−10}, 5.5198 × 10^{−11}, ε^{rob}_{0} = 6.3321 × 10^{−14}, 4.6254 × 10^{−14}); het. time-dep. non-unital+coh. MC (traj cross-err ≤ 7.33×10^{−15}): d = 2 tr ES/ε ∈ [0.690, 1.232], d = 3 tr ES/ε^{2} ∈ [0.067, 0.300], d = 4 tr ES/ε^{3} ∈ [0.020, 3.906], all margins ≤−0.724ε (can/aniso) / −9.252ε (−10ε) |

Table 27: Computational verification certificates for Subsection 8.11 (verify_14). Inherited audit scripts are separately archived and reproduced verbatim in reproducibility/inherited_repro/.
