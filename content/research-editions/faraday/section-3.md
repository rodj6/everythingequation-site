<!-- Source PDF page 8 -->

## 3 Scheme C framework and order-ε^{2} BRST deformation

## 3.1 Boosted critical frame and Scheme C foundations

In Scheme C quantization of the two-Killing target (2.4) on the cylinder σ∈[0, 2π) [23, 25, 26, 31], the four target fields X^{a}(σ) = q^{a}+ i√α^{′}/2∑_{r≠0}(1)/(r)(α_{r}^{a}e^{−irσ} +α̃_{r}^{a}e^{irσ}) with chiral currents J_{+}^{a}(σ) = ∑_{r}α_{r}^{a}e^{−irσ} and J_{−}^{a}(σ) = ∑_{r}α̃_{r}^{a}e^{irσ} are coupled to reparametrization ghosts (b_{n}, c_{n},̃b_{n}, ̃c_{n}) ({b_{m}, c_{n}} = δ_{m+n,0}, c_{gh}= −26).

<!-- Source PDF page 9 -->

The linear dilaton Φ in the flat base (X^{1}, X^{2}) has slope s_{1}=(β −2)/√β=17/√69, s_{2}=2/√β=6/√69 at the critical value β= 23/3, giving s_{a}η^{ab}s_{b}= β −4 = 11/3 and background charge Q^{2}_{eﬀ}=(1)/(2)s^{2}= 11/6, so that c_{mat}= 4 + 12Q^{2}_{eﬀ}= 26. Boosting the (X^{1}, X^{2}) plane by rapidity θ_{0} defined by

```text
cosh θ_{0}=(17)/(√253), sinh θ_{0}=(6)/(√253), tanh θ_{0}=(6)/(17), X^{2}=X̂^{1}sinh θ_{0} +X̂^{2}cosh θ_{0} (3.1)
```

aligns the background charge purely along the spacelike axis X̂^{1}: Q_{a}̂= (Q_{eﬀ}, 0, 0, 0) with Q_{eﬀ}=√11/6 > 0, while X̂^{2} becomes the timelike clock coordinate.

Our analysis uses two analytic Scheme C pillars originating in the unpublished Bridge working manuscript

[27] (edition 0.22, Parts I–XXI, 13 November 2026: Theorems 81–82 and 101) and records a third (Theorem 132 of [27]) strictly for fixed-cutoff formal structural context. Because edition 0.22 of [27] has no stable public DOI, Appendix A provides complete self-contained statements and proofs of every active Scheme C result used below (Theorems A.1–A.3) together with the wavepacket domain-extension lemma (Lemma A.4):

• Free Scheme C cohomology and null-calibration readout (Theorems A.1–A.2; Bridge Theorems 81–82 of [27]). At c_{mat} =26 with Q_{eﬀ} >0 and real momentum k, the free relative BRST differential Q̂_{0} has cohomology concentrated strictly at ghost number 0, with zero exceptional real momenta because the null denominators k_{u} + iQ_{eﬀ}m/√α^{′} and k_{v} + iQ_{eﬀ}m/√α^{′} never vanish for real k_{u}, k_{v} and m≠0. The contracting-homotopy sections D_{±}(k):ℱ_{⊥}^{(N)}⊗ℱ̃_{⊥}^{(N)}→H^{0}( Q̂_{0}) are exact isometries onto the positive-definite physical space, with inverse readouts R_{±} related by the matter Virasoro unitary U_{k}=R_{−}R_{+}^{−1}. At level (1, 1) with null creation modes u_{−1}:= \frac{1}{\sqrt{2}}(α_{−}^{̂1}_{1}+ α_{−}^{̂2}_{1}), ũ_{−1}:= \frac{1}{\sqrt{2}}(̃α_{−}^{̂1}_{1}+α̃_{−}^{̂2}_{1}) and k_{u}:=\frac{1}{\sqrt{2}}(k_{̂1} + ω_{1}(k)),

```text
D_{+}(k)α_{−}^{i}_{1}α̃_{−}^{j}_{1}|0; k⟩=(α_{−}^{i}_{1}−(k_{i})/(k_{u} + iQ_{eﬀ}/√α^{′})u_{−1})(α̃_{−}^{j}_{1}−(k_{j})/(k_{u} + iQ_{eﬀ}/√α^{′})ũ_{−1})|0; k⟩. (3.2)
```

The free physical inner product on each frequency sheet k_{̂2} = ±ω_{1}(k) is the positive-definite Klein– Gordon pairing.

• Covariant line-ordered first-order vertex on the smooth core and weak 𝒲_{3}^{+} extension (Theorem A.3 and Lemma A.4; Bridge Theorem 101 of [27]). Let ℱ_{ﬁn}:=∪_{Λ≥0}P_{Λ}ℱ_{mat} ⊗ℱ_{gh} and define the smooth packet core

```text
𝒟_{core}:= 𝒮(ℝ^{3}_{q}) ⊗C^{∞}(ℝ_{t}) ⊗ℱ_{ﬁn}. (3.3)
```

For any polynomial target perturbation (h_{ab}, ϕ) solving the linearized one-loop Weyl condition 𝔅_{ab}[h, ϕ] := δ(R_{ab} +2∇_{a}∇_{b}Φ) = 0 with constant central-charge anomaly functional 𝔖[h, ϕ] compensated by δ(Q^{2}) = −(1)/(2)𝔖 (in α^{′} = 1 units), the line-ordered (Weyl-ordered zero modes, normal-ordered oscillators) Hermitian generators

```text
L^{(2)}_{m} = −(1)/(2)∫^{dσ}_{2π }e^{imσ}:h_{ab}(X)J_{+}^{a}J_{−}^{b}:_{W}+\frac{im}{\sqrt{2}}∫^{dσ}_{2π }e^{imσ}:A_{a}(X)(J_{+}^{a}+ J_{−}^{a}):_{W}
+(m^{2})/(2)∫^{dσ}_{2π }e^{imσ}:̂ϕ(X):_{W}+ im η_{ab}δQ^{a}α_{m}^{b}, (3.4)
```

where ϕ̂=ϕ −(1)/(4)η^{ab}h_{ab}, g_{a}= (1)/(2)∂^{b}h_{ab}−s^{b}h_{ab}, and A_{a}= (1)/(2)(g_{a}+ ∂_{a} ̂ϕ), together with mirror L̃^{(2)}_{m}, map 𝒟_{core} level-by-level into 𝒮(ℝ^{3}_{q})⊗C^{∞}(ℝ_{t})⊗ℱ̂ (ℱ ̂ := ∏_{NR,NL≥0}ℱ_{mat}^{(NR,NL)}⊗ℱ_{gh}) with finitely many intermediate levels per output level, and satisfy exact untruncated order-ε^{2} Virasoro closure at fixed c=26, (L^{(2)}_{m})^{†}=L_{−}^{(2)}_{m}, and nilpotent BRST closure Q_{0}Q_{2}+ Q_{2}Q_{0}=0 on 𝒟_{core} (Theorem A.3). Both Chart A (2.7) and Chart B (2.9) satisfy 𝔅_{ab}= 0 and 𝔖 = −6 identically (verify_05).

Domain distinction between Family A and Family B. Gaussian Family A packets Ψ_{0} belong directly to 𝒟_{core}, so Theorem A.3 applies verbatim as a level-by-level operator identity. By contrast, Family B’s initial transverse profile f_{0}^{comp}∈C_{c}^{2}(ℝ^{2})∩H^{3}(ℝ^{2}) has Hankel decay | ̃ψ_{⊥}^{comp}(k_{r})| ≍k_{r}^{−9/2} (f_{0}^{comp}∈H^{s}(ℝ^{2}) for all s< (7)/(2), but f^{ comp}_{0} ∈/H^{4}(ℝ^{2})), so Ψ̂_{0}(·, t) decays as O(k_{r}^{−5})∈H^{4−δ}(ℝ^{3}) \ H^{4}(ℝ^{3}); consequently,

<!-- Source PDF page 10 -->

an individual fourth-order composition such as L^{(0)}_{0} (L^{(2)}_{n}^{,B}Ψ_{0}) has tail O(k_{r}^{−1})∈/ L^{2}(ℝ^{3}) and does not act strongly in L^{2}(ℝ^{3}) on Family B. Lemma A.4 in Appendix A proves the exact extension required by Theorem 8: (a) moving one factor to the test vector via formal adjointness reduces Virasoro closure to a second-order weak sesquilinear-form identity jointly continuous on the weighted Sobolev class 𝒲_{3}^{+}×𝒲_{3}^{+}, while in the combined commutator [L^{(0)}_{0} , L^{(2)}_{n}^{,B}] the fourth-order principal symbol cancels identically (leaving order ≤3, mapping Ψ_{0}[𝒲_{3}^{+}] into L^{2}(ℝ^{3})); and (b) explicit radial s-wave smooth mollification ψ̃^{(δ)}∈𝒮(ℝ^{3}) →ψ̃_{B} in 𝒲_{3}^{+} transfers strong L^{2} level-by-level constraint closure P_{(NR,NL)}R_{m}= 0, Chart A ↔ B equivalence, BRST-representative invariance, and the regulated Klein–Gordon pairing and detector readouts continuously to Family B.

• Fixed-cutoff formal transport on polynomial vectors (Bridge Theorem 132 of [27]; structural

context only, NOT a premise). On the algebraic space 𝒱 of finite-level vectors with polynomial zero-mode dependence, for any anti-Hermitian ghost-commuting form Y = ε^{2}Y_{2}+ · · · and total-level cutoff projector P_{Λ} (N_{R} + N_{L}≤Λ), the truncated formal exponential S_{Λ}=exp(−P_{Λ}Y P_{Λ}) is a formal power series in ε whose conjugated constraints L^{ε,}_{m}^{Λ} =S_{Λ}L^{(0)}_{m}S_{Λ}^{−1} and Q̂^{ε,Λ} =S_{Λ}Q̂_{0}S_{Λ}^{−1} satisfy exact c=26 Virasoro/BRST closure, preserve the positive physical form order by order in ε, and agree with L^{(0)}_{m} + ε^{2}L_{m}^{(2)} on levels ≤Λ −|m| whenever [L^{(0)}_{m}, Y_{2}] = L_{m}^{(2)} as forms. Because Theorem 132 is a formal power-series result on polynomial vectors 𝒱 and does not establish convergence of exp(−P_{Λ}Y P_{Λ}) on L^{2}(ℝ^{3}) wavepackets, we do not invoke Theorem 132 to construct or differentiate the regulated packet pairing in Theorem 8; instead, Section 5.3 constructs an explicitly normalizable C^{1}-in-ε^{2} regulated family directly on L^{2}(ℝ^{3}) ⊗P_{Λ}ℱ_{mat} ⊗ℱ_{gh} using Proposition 5.

Remark 3.1 (Separation of self-contained continuum proofs from finite-cutoff computational checks). Finite-cutoff symbolic runs never substitute for the untruncated continuum operator identities proved analytically in Appendix A (Theorems A.1–A.3 and Lemma A.4). Conversely, the companion reproducibility archive (verify_00–verify_08) independently replays all concrete standalone checks: 𝔅_{ab}= 0 and 𝔖 = −6 for Charts A and B, interior Virasoro closure across M_{CUT}=2, 3, 4 with truncation-edge artifacts isolated at max -mode > M_{CUT}−max(|m|, |n|), fourth-order principal-symbol cancellation in [H_{0}^{zm}, :h^{B}_{ij}p^{i}p^{j}:_{W} ], dropped-mode sensitivity probes, and finite-cutoff/finite-width checks at Λ = 2, 4, 6.

## 3.2 Untruncated order-ε^{2} BRST closure, 144D ghost cohomology, and positive-frequency clock sign

Let H_{0}:= L^{(0)}_{0} +L̃^{(0)}_{0} and K:= L^{(2)}_{0} +L̃_{0}^{(2)}. At level (1, 1), the free on-shell dispersion relation H_{0} −2 = 0 reads

```text
ω_{1}(k) := k_{̂2}= +√k_{̂1}^{2}+ k_{+}^{2} + k_{×}^{2} + M^{ 2}_{0} > 0, M_{0}^{2}:=(2Q^{2}_{eﬀ})/(α^{′})=(11)/(3α^{′}) . (3.5)
```

Acting on a positive-frequency plane wave Ψ(q) = f(q) e^{i(k̂1q̂1−ω0q̂2+k⊥·q⊥)} (ω_{0}= ω_{1}(k) > 0), the contravariant momenta p^{a} =η^{ab}(−i∂_{q}b) act on the envelope f(q) as p^{̂1} →→k_{̂1}−i∂_{q̂1}, p^{i} →→k_{i}−i∂_{qi} (i∈{+, ×}), and – with the opposite sign on the timelike component because η_{̂2̂2}=−1 – p^{̂2}→→+ω_{0}+ i∂_{q̂2}. Expanding (α^{′})/(2)η_{ab}p^{a}p^{b} on shell gives the exact envelope operator

```text
(H_{0} −2)_{env}= −iα^{′}(ω_{0}∂_{q̂2}+ k_{̂1}∂_{q̂1}+ k_{+}∂_{q+}+ k_{×}∂_{q×})+(α^{′})/(2)(∂_{q}^{2}_{̂2}−∂_{q}^{2}_{̂1}−∂_{q}^{2}_{+}−∂_{q}^{2}_{×}). (3.6)
```

Note the negative sign on −iα^{′}ω_{0}∂_{q̂2}, which matches the second-order Klein–Gordon dispersion relation directly: for Ψ(q_{̂2}) ∝e^{−i(ω0+δω)q̂2}, (H_{0} −2 + K_{pol}^{(1,1)})Ψ = 0 yields δω= +(1)/(α^{′}ω0)K_{pol}^{(1,1)}+ O(ε^{4}), hence

```text
Ψ_{2,sec}(q_{̂2}) = −(iq_{̂2})/(α^{′}ω_{0})K_{pol}^{(1,1)}Ψ_{0}= −i∆τ K_{pol}^{(1,1)}Ψ_{0}, ∆τ:=(∆q_{̂2})/(α^{′}ω_{0})> 0, (3.7)
```

giving the forward positive-frequency transition amplitude A_{++→××}(∆τ)=−4i(α^{′}/R_{0}^{2})∆τ+ O(ε^{4}) in the fixed real (ψ, w) linear basis (reversing sign under ∆q_{̂2}→−∆q_{̂2} or ω_{0}→−ω_{0}).

<!-- Source PDF page 11 -->

Proposition 2 (Untruncated order-ε^{2} BRST closure and 144D ghost cohomology). Assume the untruncated order-ε^{2} Virasoro closure of Theorem A.3 (Bridge Theorem 101 of [27]) for Chart A or Chart B on the smooth core 𝒟_{core}, and let Ψ_{0}∈ℋ_{(1}^{phys}_{,1)}⊗c_{1}c̃_{1}|0_{gh}⟩ be a free on-shell level-(1, 1) state.

(1) All-mode closure and exposure of cutoff artifacts. For any solution Ψ_{2} =Ψ_{2,nr}+ Ψ_{2,sec}+ Ψ_{2,null} of

(H_{0} −2)Ψ_{2}=−KΨ_{0} and the two finite-dimensional resonant conditions R_{1}|_{(0,1)}=0, R̃_{1}|_{(1,0)}=0 on polynomial envelopes in q^{a}, the residuals R_{m}:= (L^{(0)}_{m} −δ_{m0})Ψ_{2}+ L_{m}^{(2)}Ψ_{0} and R̃_{m}:= (̃L^{(0)}_{m} −δ_{m0})Ψ_{2}+ L̃_{m}^{(2)}Ψ_{0} satisfy

```text
(H_{0} −2 + m) R_{m}= 0 (∀m ≥1), (3.8)
```

forcing R_{m} ≡ 0 and R̃_{m} ≡ 0 identically for all m ≥ 0 and all levels (N_{R}, N_{L}) in the untruncated complex, and hence (Q_{0}+ε^{2}Q_{2})(Ψ_{0}+ε^{2}Ψ_{2}) = O(ε^{4}) across all ghost and oscillator sectors. By contrast, L^{(2)}_{m}Ψ_{0} ≠0 for every m≥1 because X, J_{−} contain left-moving creators α̃_{−r}; at any finite mode cutoff M_{CUT}, unfiltered residuals vanish identically on every interior mode max -mode ≤M_{CUT}−m and appear solely as truncation-edge artifacts at max -mode >M_{CUT} −m (verified for M_{CUT}=2, 3, 4 and m = 0, . . . , 4 in verify_06).

(2) Full 144-dimensional level-(1, 1) ghost+matter cohomology and linear warp invariance. Relaxing Siegel

gauge (b_{0} = ̃b_{0} = 0) to the full 144-dimensional level-(1, 1) matter+ghost complex (including all c^{p}_{0}^{0}c̃^{p}_{0}̃^{0} sectors and ghost oscillators b_{−1}, c_{−1},̃b_{−1}, ̃c_{−1}) gives Q^{2}_{0} =0 identically on and off shell, with dim H_{Siegel}^{0} =11 −7=4 (inside dim 𝒞_{Siegel}^{0} =18) and dim H_{abs}^{0} =13 −9=4 (inside dim 𝒞_{abs}^{0} =35). Adding an arbitrary symbolic linear fibre warp h_{++}=h_{××}=c_{1}X̂^{1}+ c_{2}X̂^{2} leaves K_{pol}^{(1,1)} and 𝔖=−6 identically invariant (verify_06).

Proof. Using [H_{0}, L^{(0)}_{m}] = −mL_{m}^{(0)}, (H_{0}−2)Ψ_{2}= −KΨ_{0}, (H_{0}−2)Ψ_{0}= 0, and L^{(0)}_{m}Ψ_{0}= 0:

```text
(H_{0} −2 + m)R_{m}= L^{(0)}_{m}(H_{0}−2)Ψ_{2}+([H_{0}, L^{(2)}_{m}] + mL^{(2)}_{m})Ψ_{0} + L^{(2)}_{m}(H_{0}−2)Ψ_{0}
= −([L^{(0)}_{m}, K] + [L^{(2)}_{m}, H_{0}] −mL^{(2)}_{m})Ψ_{0} −KL^{(0)}_{m}Ψ_{0}= 0,
```

by Theorem A.3’s Virasoro closure on 𝒟_{core}. Level matching [L^{(0)}_{0} −L̃_{0}^{(0)}, K] = 0 restricts R_{m} to levels (N_{R}, N_{R} + m) (N_{R}≥0), where H_{0} −2 + m=2(N_{R} + m −1) + 𝒟_{env} with 𝒟_{env} nilpotent on polynomials. Since 2(N_{R}+m−1) ≥2 for every (m ≥1, N_{R}≥0) ≠ (1, 0), H_{0}−2+m is invertible except on (m, N_{R}) = (1, 0), whose finite-dimensional source is cancelled uniquely by Ψ_{2,null} in the u_{−1}-null sector. On c_{1}c̃_{1}|0_{gh}⟩, cubic ghost terms vanish identically, giving Q_{0}Ψ_{2} + Q_{2}Ψ_{0}=∑_{m≥0}(c_{−m}R_{m} + ̃c_{−m} ̃R_{m}) ⊗c_{1}c̃_{1}|0_{gh}⟩=0. Part (2) is exact linear algebra over ℚ(√6) verified in verify_06. (The polynomial-envelope restriction in q_{⊥} is removed completely for smooth Schwartz packets and extended to 𝒲_{3}^{+} Family B packets via Proposition 5 and Lemma A.4.)

## 3.3 Transverse operator K_{B}^{(1,1)}, induced Klein–Gordon pairing, and dressed slice detector

Going beyond zero transverse momentum k_{⊥}= 0 reveals three essential quantum structures: the full (q_{⊥}, p_{⊥}) dependence of K_{B}^{(1,1)}, a non-identity order-ε^{2} Klein–Gordon Gram matrix, and two exact obstructions for bare Stokes operators that necessitate a BRST-dressed slice detector.

Proposition 3 (Exact transverse operator, induced KG pairing, and dressed slice Stokes detector). In Chart B on the on-shell level-(1, 1) positive-frequency space:

(1) Exact all-(q_{⊥}, p_{⊥}) transverse operator. Evaluating ⟨D_{+}(k)χ_{a}|K_{B}|D_{+}(k)χ_{b}⟩ on arbitrary transverse

(q_{⊥}, p_{⊥}) yields the exact 4 × 4 operator (the u_{−1} longitudinal dressing in D_{+}(k) drops out identically because ⟨u_{−1}|u_{−1}⟩= η_{̂1̂1} + η_{̂2̂2}= 0 and h^{B}_{ab} acts only on fibre indices):

$$
K_B^{(1,1)}(q_\perp,p_\perp)=\frac{\alpha'}{R_0^2}\left[\left(-\frac13-\frac23L_{+\times}^2-\frac23\alpha'p_\perp^2\right)I_4-4\widehat S_R\widehat S_L+2L_{+\times}(\widehat S_R+\widehat S_L)\right.
$$

<!-- Source PDF page 12 -->

$$
\left.{}+\frac{\alpha'}3(p_+^2-p_\times^2)(Q_R+Q_L)+\frac{2\alpha'}3p_+p_\times(U_R+U_L)\right],\tag{3.9}
$$

where L_{+×}:= q_{+}p_{×}−q_{×}p_{+}= −i(q_{+}∂_{q×}−q_{×}∂_{q+}) is the H^{2} orbital angular momentum and p^{2}_{⊥}:= p^{2}_{+}+p^{2}_{×}. On m_{orb}= ±1 vortex Gaussian packets, ⟨K_{B}^{(1,1)}⟩_{morb=±1} retains scale-invariant centrifugal (−(2)/(3)I_{4}) and spin–orbit (±2(Ŝ_{R} +Ŝ_{L})) shifts even as σ_{⊥}→0^{+}; recovering K_{pol}^{(1,1)} requires radial s-wave (m_{orb}= 0) packets.

(2) Induced non-identity Klein–Gordon pairing. On the unperturbed initial-value basis |ϕ⟩∈ℂ^{4} at k_{⊥}= 0,

the conserved Wronskian pairing

```text
⟨Ψ_{A}|Ψ_{B}⟩_{KG}(t) := i∫_{ℝ3} d^{3}q(⟨Ψ_{A}(q, t)|∂_{t}Ψ_{B}(q, t)⟩_{osc+gh} −⟨∂_{t}Ψ_{A}(q, t)|Ψ_{B}(q, t)⟩_{osc+gh}) (3.10)
```

receives zero O(ε^{2}) contribution from Ψ_{2,nr} and Ψ_{2,null} (by oscillator orthogonality), while ∂_{t}Ψ_{2,sec} = −(i)/(α^{′}ω0)K_{pol}^{(1,1)}Ψ_{0} induces the strictly conserved, non-identity Gram matrix

```text
G^{raw}_{Q} = I_{4} +(1)/(α^{′}ω_{0}^{2})K_{pol}^{(1,1)}+ O(ε^{4}) =(1 −(ε^{2})/(3α^{′}ω_{0}^{2}))I_{4} −(4ε^{2})/(α^{′}ω_{0}^{2})Ŝ_{R} ̂S_{L} + O(ε^{4}) ≠ I_{4}. (3.11)
```

(3) Two obstructions for bare Stokes operators and canonical repair. First, because [K_{pol}^{(1,1)}, Q^{(0)}_{R} ] =

+8iε^{2}U_{R}Ŝ_{L}≠0, bare Q^{(0)}_{R} fails G^{raw}_{Q} -self-adjointness: G^{raw}_{Q} Q^{(0)}_{R} −Q^{(0)}_{R}^{†}G^{raw}_{Q} =+(8iε^{2})/(α^{′}ω_{0}^{2})U_{R} ̂S_{L}+ O(ε^{4}); the symmetric Klein–Gordon Noether current represents the unique G_{Q}^{raw}-self-adjoint operator Q̂^{raw}_{R} = (G^{raw}_{Q} )^{−1 1}_{2}{Q^{(0)}_{R} , G^{raw}_{Q} } = Q^{(0)}_{R} − (4iε^{2})/(α^{′}ω_{0}^{2})U_{R} ̂S_{L} + O(ε^{4}) (and identically for Û_{R}^{raw} =

U_{R}^{(0)} + (4iε^{2})/(α^{′}ω_{0}^{2})Q_{R} ̂S_{L} +O(ε^{4})). Second, bare Stokes operators fail BRST-cohomology descent under

admissible order-ε^{2} BRST-exact shifts δΨ = (L^{(0)}_{−1} +ε^{2}L^{(2}_{−1}^{,B)})χ_{L}: even on a centered (a = 0, unit-width σ=1/√α^{′}) radial s-wave Gaussian packet Ψ_{0}=f_{0}|χ_{in}⟩ with normalizable parity-odd shifts (verify_01),

$$
\left.\langle\Psi^{(\Lambda)}|U_R^{(0)}|\delta\Psi\rangle_{L^2}\right|_{\chi_L=q_+f_0|\widetilde{+}_1\rangle}=+\frac56\varepsilon^2\ne0,\qquad\left.\langle\Psi^{(\Lambda)}|U_R^{(0)}|\delta\Psi\rangle_{L^2}\right|_{\chi_L=q_\times f_0|\widetilde{+}_1\rangle}=+\frac i6\varepsilon^2\ne0\tag{3.12}
$$

(and on an off-center packet at q_{×} = a, ⟨+ × |Q^{(0)}_{R} |δΨ⟩_{L}2 = +i√2 aε^{2} ≠ 0). Let 𝒱_{+}^{null} denote the twelve-dimensional level-(1, 1) null subspace spanned by u_{−1}α̃_{−}^{a}_{1}|0⟩ and α_{−}^{a}_{1}ũ_{−1}|0⟩ (which is strictly orthogonal to every D_{+}(k) physical state), and let W_{Λ}(t_{1}) = I+ε^{2}W_{2}^{(Λ)}(t_{1})+O(ε^{4}) be the slice BRST dressing isomorphism mapping free D_{+} representatives on slice t_{1} to order-ε^{2} BRST-closed representatives (attaching Ψ^{(Λ)}_{2,nr}+Ψ_{2,null} into Ran(P_{Λ}−P_{(1,1)})⊕𝒱_{+}^{null}, together with slice-centered secular time derivatives as constructed explicitly in Section 5.2). Then for any free level-(1, 1) Stokes observable 𝒪^{(0)}, the BRST-dressed slice Stokes operator

```text
𝒪^{phys,(Λ)}(t_{1}) := W_{Λ}(t_{1})(D_{+}𝒪^{(0)}R_{+})W_{Λ}(t_{1})^{−1} (3.13)
```

maps dressed BRST-closed states to dressed BRST-closed states through O(ε^{2}), eliminates the BRST-exact descent defect identically (defect = 0 for all admissible shifts, centered or off-center), and is strictly G^{raw}_{Q} -self-adjoint in the symmetric Klein–Gordon bilinear form.

Proof. Equation (3.9) is obtained by direct Weyl-ordered evaluation of K_{B} = 2L^{(2)}_{0}^{,B} on all 16 pairs α_{−}^{i}_{1}α̃_{−}^{j}_{1}|0⟩ at symbolic (q_{+}, q_{×}, p_{+}, p_{×}), verified in verify_01 and verify_02. For (3.11), inserting Ψ(t) = (2ω_{0})^{−1/2}e^{−iω0t}(I_{4} −(it)/(α^{′}ω0)K_{pol}^{(1,1)})|ϕ⟩+ ε^{2}(Ψ_{2,nr} + Ψ_{2,null}) into (3.10) cancels the t-linear terms identically between Ψ^{†}∂_{t}Ψ and (∂_{t}Ψ)^{†}Ψ while leaving (1)/(α^{′}ω_{0}^{2})K_{pol}^{(1,1)} from ∂_{t}(t) = 1. For (3), exact L^{2}(ℝ^{4}) adjointness (L^{(0)}_{−1}+

ε^{2}L^{(2}_{−1}^{,B)})^{†}= L^{(0)}_{1} +ε^{2}L^{(2}_{1}^{,B)} ensures ⟨Ψ^{(Λ)}|δΨ⟩_{L}2= 0, whereas U_{R}^{(0)} does not commute with L^{(2}_{−1}^{,B)}, producing (3.12) because U_{R}^{(0)}L_{−}^{(0)}_{1}χ_{L} is purely transverse level-(1, 1) and hence orthogonal to W^{ (Λ)}_{2} (Ψ_{0}). Conjugating by W_{Λ}(t_{1}) enforces [Q_{0} +ε^{2}Q_{2}, 𝒪^{phys,(Λ)}(t_{1})] = O(ε^{4}) on the dressed slice image, so ⟨Ψ^{(Λ)}|𝒪^{phys,(Λ)}(t_{1})|δΨ⟩= 0 identically (verify_01).
