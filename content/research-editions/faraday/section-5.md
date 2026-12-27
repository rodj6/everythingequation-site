<!-- Source PDF page 15 -->

## 5 Normalizable physical preparations, detectors, and complete regulated pairing

All shared physical definitions in this section are exported in machine-readable form to exports/shared_physical_record.json and verified symbolically in verify_00.

## 5.1 Incoming polarization preparation and normalized radial s-wave packet families

Incoming polarization and controls. On both sides we prepare the unit-norm two-graviton polarization state

```text
|χ_{in}⟩:= |+⟩_{R} ⊗|ℛ_{L}⟩=\frac{1}{\sqrt{2}}(|++⟩−i|+×⟩), (5.1)
```

which satisfies exact initial-slice Stokes expectations

```text
⟨Q_{R}⟩_{0}= +1, ⟨U_{R}⟩_{0}= 0, ⟨Ŝ_{R}⟩_{0}= 0, ⟨Ŝ_{L}⟩_{0}= +1, ⟨Q_{R}Ŝ_{L}⟩_{0}= +1. (5.2)
```

This preparation is canonical for linear Stokes detection with U_{R}: it has exact zero O(1) background (⟨U_{R}⟩_{0}= 0), exact zero initial-slice Klein–Gordon metric offset ({U_{R},Ŝ_{R}} = 0 and ⟨Ŝ_{R}⟩_{0}= 0), and maximal order-ε^{2} gravitational Faraday response +8ε^{2}∆τ_{0} in the four-dimensional benchmark (2.17). Two orientation controls are verified alongside (5.1): reversing left helicity (|ℛ_{L}⟩ →→|ℒ_{L}⟩) reverses the response to −8ε^{2}∆τ_{0}, and rotating the incoming right-mover by 45^{∘} to |d_{+}⟩_{R} ⊗|ℛ_{L}⟩ with Q_{R} detection yields −8ε^{2}∆τ_{0} (verify_00).

Shell, frequency branch, and free wavepacket states. On the Scheme C side, we work on the positive-frequency level-(1, 1) mass shell (3.5) centered at the fiducial momentum k̄ = (k̄_{̂1}, 0, 0) with

```text
k̄_{̂1}=(4)/(3√α^{′}) , k̄_{⊥}= (0, 0), ω_{0}:= ω_{1}(k̄) =(7)/(3√α^{′}) , M_{0}^{2}=(11)/(3α^{′}) . (5.3)
```

Crucially, k̄_{̂1}=(4)/(3√α^{′}) lies strictly above the level-(0, 0) tachyon threshold k_{thr}=(1)/(√3α^{′}) (where k_{̂1}^{2}+k_{⊥}^{2}−(1)/(3α^{′})=

0), with margin k̄_{̂1} −k_{thr}=(4 −√3)/(3√α^{′})>0.755/√α^{′}. Given any normalized factorized radial s-wave profile ψ̃(k)=ψ̃_{1}(k_{̂1})ψ̃_{⊥}(|k_{⊥}|) (‖ψ̃_{1}‖_{L}2_{(ℝ)} =‖ψ̃_{⊥}‖_{L}2_{(ℝ}2_{)} =1), the free physical Scheme C wavepacket on the Siegel-gauge ghost vacuum is

```text
Ψ_{0}(q, t) =∫_{ℝ3}(d^{3}k)/((2π)^{3/2}√2ω_{1}(k))e^{i(k̂1q̂1+k⊥·q⊥−ω1(k)t)}ψ̃_{1}(k_{̂1})ψ̃_{⊥}(|k_{⊥}|) D_{+}(k)|χ_{in}⟩⊗c_{1}c̃_{1}|0_{gh}⟩, (5.4)
```

which has exact unit free positive-sheet Klein–Gordon norm ⟨Ψ_{0}|Ψ_{0}⟩_{KG} = 1 because D_{+}(k) is an exact isometry (Theorem A.1(3)). Independently, on the reduced Einstein (c_{G}= 0) side in physical CCM strains

<!-- Source PDF page 16 -->

with free Hamiltonian H_{E}^{(0)}= 2 +(α^{′})/(2)p_{⊥}^{2}, the normalized incoming wavepacket sharing the transverse profile ψ̃_{⊥}(|k_{⊥}|) is

```text
Ψ^{(0)}_{E} (q_{⊥}, t_{E}) =∫_{ℝ2}(d^{2}k_{⊥})/(2π)e^{ik⊥·q⊥−i(2+(α^{′})/(2)k⊥2)tE}ψ̃_{⊥}(|k_{⊥}|) |χ^{E}_{in}⟩ (5.5)
```

(or its exact unitary √J pullback in non-flat zero-mode measures dµ_{E}).

Two explicit normalized radial s-wave packet families. We treat two complementary normalized radial s-wave (m_{orb}= 0) packet families parameterized by momentum widths σ_{⊥}> 0 and σ_{1}> 0 (matching ⟨p^{2}_{⊥}⟩= σ_{⊥}^{2} and ⟨(k̂_{1}−k̄̂_{1})^{2}⟩= σ_{1}^{2}/2 across both families, verified in verify_00):

Family A. Radial s-wave Gaussian packets.

```text
f_{0}^{G}(q_{⊥}) =\frac{\sigma_\perp}{\sqrt{\pi}}e^{-\sigma_\perp^2 r_\perp^2/2} ←→ ψ̃_{⊥}^{G}(k_{⊥}) =(1)/(√πσ_{⊥})e^{−k⊥2/(2σ⊥2)}, (5.6)
ψ̃_{1}^{G}(k̂_{1}) =(1)/((πσ_{1}^{2})^{1/4})e^{−(k̂1−k}̄^{̂1)2/(2σ12)},
```

with exact moments ⟨r_{⊥}^{2}⟩= σ_{⊥}^{−2}, ⟨r_{⊥}^{4}⟩= 2σ_{⊥}^{−4}, ⟨p^{2}_{⊥}⟩= σ_{⊥}^{2}, ⟨p^{4}_{⊥}⟩= 2σ_{⊥}^{4}, ⟨(k̂_{1}−k̄̂_{1})^{2}⟩=(1)/(2)σ_{1}^{2}, and

```text
⟨(k_{̂1} −k̄_{̂1})^{4}⟩=(3)/(4)σ_{1}^{4}.
```

Family B. Initial-slice compactly supported C^{2}(ℝ^{2}) ∩H^{3}(ℝ^{2}) radial s-wave packets.

```text
f_{0}^{comp}(r_{⊥}) =√√(7)/(πL^{2})(1 −(r_{⊥}^{2})/(L^{2}))^{3}1_{r⊥≤L}, L :=√(42/5)/(σ_{⊥}), √ (5.7)
ψ̃_{1}^{comp}(k_{̂1}) = (3003)/(2048 ∆_{1})(1 −((k_{̂1} −k̄_{̂1})^{2})/(∆^{2}_{1}))^{3}1_{|k̂1−k}̄_{̂1|≤∆1}, ∆_{1}:= (15)/(2)σ_{1}<k̄_{̂1} −(1)/(√3α^{′}) . (5.8)
```

Because (1−r_{⊥}^{2}/L^{2})^{3} vanishes to third order at r_{⊥}= L, the function f^{ comp}_{0}, its gradient ∇f_{0}^{comp}, and its Laplacian ∆f_{0}^{comp} vanish continuously at r_{⊥}= L, giving zero boundary terms under integration by parts through p^{6}_{⊥} and exact Hankel transform ψ̃_{⊥}^{comp}(k_{r}) =√7/π L·48J_{4}(k_{r}L)/(k_{r}L)^{4}

[38]. Since |J_{4}(z)|∼√2/(πz) as z →∞, |ψ̃_{⊥}^{comp}(k_{r})|≍k_{r}^{−9/2}, so f_{0}^{comp} ∈H^{s}(ℝ^{2}) for every s < (7)/(2) (in particular H^{3}(ℝ^{2})) while f^{ comp}_{0} ∈/ H^{4}(ℝ^{2}); together with compact k_{̂1} support on k_{̂1}> k_{thr}> 0, this places ψ̃_{B} strictly inside the weighted Sobolev packet class 𝒲_{3}^{+} of Lemma A.4 (with free Cauchy data Ψ̂_{0}(·, t)∈H^{3}(ℝ^{3}) ∩H^{4−δ}(ℝ^{3}) \ H^{4}(ℝ^{3}) and ∂_{t}Ψ̂_{0}(·, t)∈H^{2}(ℝ^{3})). Its exact matched moments are ⟨r_{⊥}^{2}⟩= (21)/(20)σ_{⊥}^{−2}, ⟨r_{⊥}^{4}⟩= (49)/(25)σ_{⊥}^{−4}, ⟨p^{2}_{⊥}⟩=σ_{⊥}^{2}, ⟨p^{4}_{⊥}⟩= (40)/(21)σ_{⊥}^{4}, ⟨p^{6}_{⊥}⟩= (1000)/(147)σ_{⊥}^{6} < ∞ (confirming (1 + |k|)^{6}| ̃ψ(k)|^{2}∈L^{1}(ℝ^{3}), verified in verify_00), ⟨(k̂_{1}−k̄̂_{1})^{2}⟩=(1)/(2)σ_{1}^{2}, and ⟨(k_{̂1} −k̄_{̂1})^{4}⟩=(45)/(68)σ_{1}^{4}.

Remark 5.1 (Exact scope of compact support for Family B). We scope every compact-support statement for Family B strictly to the slice and variable where compact support is actually proved:

(i) Initial-slice transverse position support: f_{0}^{comp}(q_{⊥}) is strictly supported inside the disk |q_{⊥}| ≤ L on

the initial slice t=0, so all initial-slice local metric expectations have exact zero exterior tail outside |q_{⊥}| ≤L, and q_{⊥}^{α}f^{ comp}_{0} ∈H^{3}(ℝ^{2}) for every multi-index α. Neither free positive-frequency Klein–Gordon evolution (which involves the nonlocal operator √−∆+ M_{0}^{2}) nor free Schrödinger evolution preserves strict compact position support for t > 0; instead, transverse localization over [0, t_{1}] is controlled by the exact second-moment spreading identity (Proposition 10(2)).

(ii) Evolution-invariant longitudinal momentum support: Because k_{̂1} commutes with ω_{1}(k), the compact

longitudinal momentum support |k_{̂1} −k̄_{̂1}| ≤∆_{1} of ψ̃_{1}^{comp} is strictly conserved for all t ∈ℝ, keeping the level-(0, 0) vacuum squared frequency ω_{vac}(k)^{2}:= k_{̂1}^{2}+ k_{⊥}^{2}−(1)/(3α^{′})≥(̄k̂_{1}−∆_{1})^{2} −(1)/(3α^{′})> 0 strictly positive (and k_{̂1}> 0) everywhere on support at all times.

<!-- Source PDF page 17 -->

## 5.2 Central-momentum clock match, orbital-inclusive detector, and explicit nonlocal Klein–Gordon packet-selective detector

On the velocity-matched locus v_{ρ}^{E} =v_{ρ}^{Q}= (13√33)/(9)α^{′} (Proposition 4(1)), we match the initial slice t=0↔ t_{E}= 0 (ρ(0) =(1)/(2)R_{0}^{2}) and the final slice

```text
t_{1}:= ∆q_{̂2}= α^{′}ω_{0}∆τ_{0}> 0 ←→ ∆t_{E}= ∆τ_{0}> 0, (5.9)
```

where ω_{0}= ω_{1}(k̄) =(7)/(3√α^{′}) is the central-momentum frequency. A sharp conceptual distinction emerges once the packet has nonzero width (σ_{1}, σ_{⊥}) ≠ (0, 0): whereas the reduced Einstein Gowdy parameter ∆t_{E}= ∆τ_{0} is a c-number shared identically by every momentum component k_{⊥}, each momentum component k of a Scheme C relativistic wavepacket evolves over the fixed boosted coordinate interval t_{1}=α^{′}ω_{0}∆τ_{0} with its own effective conformal interval

```text
∆τ(k) :=(t_{1})/(α^{′}ω_{1}(k))= ∆τ_{0}(ω_{0})/(ω_{1}(k)). (5.10)
```

Consequently, the central-momentum clock match (5.9) differs at finite packet width from the finite-width Scheme C clock average ∆τ_{0}⟨ω_{0}/ω_{1}(k)⟩_{ψ}̃, with the difference quantified explicitly in Lemma 7 and vanishing in the narrow-packet limit σ_{1}, σ_{⊥}→0^{+}.

We define two independent Stokes U_{R} detectors on each side. On Scheme C, states on the final slice t = t_{1} are represented in spatial Fourier space by their Cauchy-data pairs Ψ(k, t_{1}) :=(̂Ψ(k, t_{1}), ∂_{t} ̂Ψ(k, t_{1}))^{⊤} valued in P_{Λ}ℱ_{mat} ⊗ℱ_{gh}, with conserved Klein–Gordon sesquilinear form (by Plancherel)

```text
⟨Φ|Ψ⟩_{KG}(t_{1}) = i∫_{ℝ3} d^{3}k(⟨Φ(̂ k, t_{1})|∂_{t}Ψ(̂ k, t_{1})⟩_{osc+gh} −⟨∂_{t}Φ(̂ k, t_{1})|Ψ(̂ k, t_{1})⟩_{osc+gh}). (5.11)
```

Let P_{(1}^{gh}_{,1)} denote the projector onto level (1, 1) and the Siegel ghost vacuum c_{1}c̃_{1}|0_{gh}⟩, and let ϕ_{free}(k, t) := (2ω_{1}(k))^{−1/2}e^{−iω}∫^{1(k)t} ̃ψ(k) be the unit-KG-norm positive-frequency scalar mode (∂_{t}ϕ_{free} = −iω_{1}(k)ϕ_{free},

$$
\langle\phi_{\mathrm{free}}|\phi_{\mathrm{free}}\rangle_{\mathrm{KG}}=\int d^3k\,|\tilde\psi(\mathbf{k})|^2=1).
$$

(1) Orbital-inclusive detector: sums/integrates over all outgoing spatial and orbital harmonics (

$$
\begin{gathered}m_{\mathrm{orb}}\in\mathbb Z,\ n_r\ge0),\\ \mathcal O_{\mathrm{incl}}^{(0)}:=\mathbf1_{\mathrm{orb}}\otimes U_R^{(0)},\qquad U_{R,\mathrm{incl}}^{\mathrm{phys},(\Lambda)}(\varepsilon^2;t_1):=D_+\mathcal O_{\mathrm{incl}}^{(0)}R_++\varepsilon^2[W_2^{(\Lambda)}(t_1),D_+\mathcal O_{\mathrm{incl}}^{(0)}R_+],\end{gathered}\tag{5.12}
$$

evaluated on Scheme C by the symmetric Klein–Gordon bilinear current (5.22) below and on reduced Einstein by 1_{orb} ⊗U_{R}^{E}.

(2) Packet-selective detector (canonical Klein–Gordon-orthogonal rank-one spatial projector):

Let Φ_{a,free}(k, t_{1}) :=(ϕ_{free}(k, t_{1}), −iω_{1}(k)ϕ_{free}(k, t_{1}))^{⊤}D_{+}(k)|e_{a}⟩⊗c_{1}c̃_{1}|0_{gh}⟩ (a∈{++, ××, +×, ×+}) be the four KG-orthonormal free positive-frequency basis packets sharing the freely evolved spatial profile ϕ_{free}(·, t_{1}). The unique idempotent, Klein–Gordon-self-adjoint rank-one spatial projector onto the positive-frequency mode ϕ_{free}(·, t_{1}) (leaving the ℂ^{4} polarization space intact and annihilating the negative-frequency sheet, all KG-orthogonal spatial harmonics, all levels N≠ 1, and 𝒱_{+}^{null}) is Π^{KG}_{free}(t_{1}) := ∑_{a}^{4}_{=1}|Φ_{a,free}(t_{1})⟩_{KG}⟨Φ_{a,free}(t_{1})|_{KG}. Written explicitly as a nonlocal 2×2 Cauchy-data momentum-space integral operator,

```text
(Π^{KG}_{free}(t_{1})Ψ)(k, t_{1}) =∫_{ℝ3} d^{3}k^{′} 𝒦_{sel}^{KG}(k, k^{′}; t_{1}) Ψ(k^{′}, t_{1}), (5.13)
```

with explicit momentum-space kernel

```text
𝒦_{sel}^{KG}(k, k^{′}; t_{1}) :=(_{e}−i(ω1(k)−ω1(k^{′}))t1)/(2√ω_{1}(k) ω_{1}(k^{′}))ψ̃(k) ̃ψ^{∗}(k^{′})(_{−iω1}^{ω}_{(}^{1}_{k}^{(}_{)}^{k}_{ω}^{′)}_{1(k′)ω1}^{i}_{(k)})⊗D_{+}(k)R_{+}(k^{′})P_{(1}^{gh}_{,1)}. (5.14)
```

Direct evaluation confirms that Π^{KG}_{free}(t_{1}) is idempotent, Klein–Gordon self-adjoint (⟨Π^{KG}_{free}Φ|Ψ⟩_{KG} = ⟨Φ|Π_{free}^{KG}Ψ⟩_{KG}), and fixes the free incoming packet (Π^{KG}_{free}(t_{1})Ψ_{0}(t_{1}) = Ψ_{0}(t_{1})).

<!-- Source PDF page 18 -->

To make this nonlocal detector strictly BRST-closed on slice t_{1} through order ε^{2} (eliminating the centered parity-odd BRST descent defects of Proposition 3(3) in the actual slice Klein–Gordon pairing), we dress each basis packet Φ_{a,free} by its slice-centered order-ε^{2} BRST-closed solution (constructed via Proposition 5(1)–(2) with secular origin shifted to t = t_{1}):

```text
Φ̂^{(Λ)}_{a,slice}(k, t; t_{1}) :=Φ̂_{a,free}(k, t) −(iε^{2}(t −t_{1}))/(α^{′}ω_{1}(k))D_{+}(k)K_{B}^{(1,1)}(ϕ_{free}(k, t)|e_{a}⟩)
+ ε^{2}(̂Φ_{a,null}(k, t; t_{1}) +Φ̂^{(Λ)}_{a,nr}(k, t)), (5.15)
```

whose secular displacement vanishes at t = t_{1} while its time derivative carries the term −(i)/(α^{′}ω1(k))D_{+}(k)K_{B}^{(1,1)}(ϕ_{free}|e_{a}⟩) at t = t_{1}. Splitting K_{B}^{(1,1)} acting on any radial s-wave (L_{+×}ψ̃ = 0)

into its isotropic part K_{B}^{iso}(k_{r}):=(−(1)/(3)−(2)/(3)α^{′}k_{r}^{2})I_{4}−4Ŝ_{R}Ŝ_{L} and its anisotropic part K_{aniso}(k_{r}, φ):=

(α^{′}k_{r}^{2})/(3)[cos(2φ)(Q_{R}+Q_{L})+sin(2φ)(U_{R}+U_{L})] (with ε^{2} stripped inside K_{B}^{(1,1)}), the four slice-dressed basis states obey all order-ε^{2} Virasoro/BRST constraints in the neighborhood of slice t_{1} and carry the conserved 4 × 4 Klein–Gordon Gram matrix (with K_{aniso} integrating to zero over φ ∈[0, 2π))

```text
(G^{pkt}_{Q} )_{ab}:= ⟨∫Φ^{(Λ)}_{a,slice}(t_{1})|Φ^{(Λ)}_{b,slice}(t_{1})⟩_{KG}(t_{1}) = δ_{ab} + ε^{2}(M_{G})_{ab}+ O(ε^{4}),
M_{G}:=_{ℝ3} d^{3}k(| ̃ψ(k)|^{2})/(α^{′}ω_{1}(k)^{2})K_{B}^{iso}(k_{r}) (5.16)
```

(verified in verify_01 Check [4]). Defining the KG-orthonormalized slice-dressed basis Φ̃^{(Λ)}_{a,slice}(ε^{2}; t_{1}) :=

Φ^{(Λ)}_{a,slice}(t_{1})−(ε^{2})/(2)∑_{c}^{4}_{=1}(M_{G})_{ca}Φ_{c,free}(t_{1}) preserves order-ε^{2} BRST closedness (since M_{G} is a constant 4×4 matrix) and yields the BRST-dressed, KG-orthogonal packet-selective Stokes operator

```text
∑4 ( ) ||̃ ⟩ ⟨̃ ||
U_{R,}^{phys}_{sel}^{,(Λ)}(ε^{2}; t_{1}) := U_{R}^{(0)}_{ab} Φ^{(Λ)}_{a,slice}(ε^{2}; t_{1})_{KG} Φ^{(Λ)}_{b,slice}(ε^{2}; t_{1})_{KG}. (5.17)
a,b=1
```

On any regulated Cauchy data Ψ(t_{1}), its exact Klein–Gordon pairing is the finite-dimensional quadratic form

$$
\langle\boldsymbol\Psi(t_1),\,U_{R,\mathrm{sel}}^{\mathrm{phys},(\Lambda)}(\varepsilon^2;t_1)\,\boldsymbol\Psi(t_1)\rangle_{\mathrm{KG}}(t_1)=\tilde{\mathbf{c}}_{\mathrm{sel}}^{(\Lambda)}(\boldsymbol\Psi;t_1)^\dagger U_R^{(0)}\tilde{\mathbf{c}}_{\mathrm{sel}}^{(\Lambda)}(\boldsymbol\Psi;t_1),\tag{5.18}
$$

where ̃c^{(Λ)}_{sel}(Ψ; t_{1})_{b}:= ⟨Φ̃_{b,}^{(Λ)}_{slice}(ε^{2}; t_{1})|Ψ(t_{1})⟩_{KG}(t_{1}). Because every Φ̃^{(Λ)}_{b,slice} is BRST-closed through O(ε^{2})

and (L^{(0)}_{−1}+ ε^{2}L^{(2)}_{−1}^{,B})^{†}_{KG} =L^{(0)}_{1} + ε^{2}L^{(2)}_{1}^{,B} on on-shell level-(0, 1) gauge parameters (which share the identical dispersion ω_{1}(k)^{2}, while L^{(2)}_{m}^{,B} has no q_{̂2} or ∂_{t} dependence), every admissible order-ε^{2} BRST-exact shift δΨ satisfies ̃c^{(Λ)}_{sel}(δΨ; t_{1}) = O(ε^{4}), giving exact zero BRST-descent defect. On reduced Einstein, the corresponding packet-selective detector is Π^{E}_{free}(∆t_{E}) ⊗U^{ E}_{R}.

For contrast in Remark 6.1 below, we also record the naive raw-field L^{2}(ℝ^{3}) spatial kernel

```text
(Π^{L}_{free}^{2} (t_{1})Ψ̂)(k, t_{1}) :=ψ̃(k)e^{−iω1(k)t1}∫_{ℝ3} d^{3}k^{′}ψ̃^{∗}(k^{′})e^{+iω1(k′)t1}Ψ(̂ k^{′}, t_{1}) (5.19)
```

inserted directly into the single-field Wronskian (5.22): because Π^{L}_{free}^{2} (t_{1}) fails to commute with ω_{1}(k), it is not a Klein–Gordon projector at finite packet width and shifts the finite-width coefficient at O(α^{′}σ_{1}^{2}) while preserving the narrow-packet limit.

## 5.3 Explicitly normalizable regulated first-order family and unprojected pairing

Fix a finite total-level oscillator cutoff Λ ≥2 with projector P_{Λ} onto N_{R}+N_{L}≤Λ, and fix a normalized radial s-wave packet ψ̃ in Family A (whose free state lies directly in the smooth core 𝒟_{core}) or Family B (whose profile lies in the weighted Sobolev class 𝒲_{3}^{+} of Lemma A.4). We do not rely on Bridge Theorem 132’s formal power series S_{Λ}=exp(−Y^{Λ}) (which is proved only on algebraic polynomial zero-mode vectors 𝒱, without convergence on L^{2}(ℝ^{3})). Instead, Proposition 5(1)–(2) and Lemma A.4 construct the order-ε^{2} dressed state

<!-- Source PDF page 19 -->

Ψ^{(Λ)}_{2} (q, t) = Ψ^{trans}_{2,sec}(q, t)+Ψ_{2,null}(q, t)+Ψ_{2}^{(Λ)}_{,nr}(q, t) explicitly in (k, t) space (requiring only Theorems A.1–A.3 and Lemma A.4) and establish exact slice domains for every t ∈ℝ:

```text
Ψ̂_{0}(·, t) ∈H^{3}(ℝ^{3}) ⊗P_{(1,1)}ℱ_{mat} ⊗ℱ_{gh}, ∂_{t}Ψ̂_{0}(·, t) ∈H^{2}(ℝ^{3}) ⊗P_{(1,1)}ℱ_{mat} ⊗ℱ_{gh},_{(5.20)}
Ψ̂^{(Λ)}_{2} (·, t) ∈H^{1}(ℝ^{3}) ⊗P_{Λ}ℱ_{mat} ⊗ℱ_{gh}, ∂_{t}Ψ̂^{(Λ)}_{2} (·, t) ∈L^{2}(ℝ^{3}) ⊗P_{Λ}ℱ_{mat} ⊗ℱ_{gh},
```

together with weak test vectors in 𝒟_{test} (containing 𝒟_{core} and all 𝒲_{3}^{+} states) and admissible level-(0, 1)/(1, 0) BRST gauge parameters χ_{L}, χ_{R} in 𝒲_{3}^{+} (or 𝒮(ℝ^{3})).

We therefore define the explicit first-order regulated dressed wavepacket family directly on the Cauchy-data space (H^{1}(ℝ^{3}) × L^{2}(ℝ^{3}))⊗P_{Λ}ℱ_{mat} ⊗ℱ_{gh}⊂(L^{2}(ℝ^{3}))^{2} ⊗P_{Λ}ℱ_{mat} ⊗ℱ_{gh}:

```text
Ψ^{(Λ)}_{reg}(ε^{2}; q, t) := Ψ_{0}(q, t) + ε^{2}Ψ^{(Λ)}_{2} (q, t), (5.21)
```

together with the corresponding linear-in-ε^{2} regulated slice detectors U_{R,}^{phys}_{incl}^{,(Λ)}(ε^{2}; t_{1}) in (5.12) and

U_{R,}^{phys}_{sel}^{,(Λ)}(ε^{2}; t_{1}) in (5.17). More generally, Theorem 8 applies verbatim to any C^{1}-in-ε^{2} family

(Ψ^{(Λ)}(ε^{2}),U_{R}^{phys,(Λ)}(ε^{2}; t_{1})) on L^{2}(ℝ^{3})⊗P_{Λ}ℱ_{mat} ⊗ℱ_{gh} whose Cauchy data and slice detector agree with (5.21) and (5.12)/(5.17) through O(ε^{2}) as ε^{2}→0, with the explicit linear family (5.21) providing an unconditional concrete realization.

Define the symmetric Klein–Gordon bilinear current on slice t_{1} before any oscillator or orbital projection:

$$
\mathcal B_{\mathcal O}(\Phi,\Psi;t_1):=i\int_{\mathbb R^3}dq_{\hat1}\,d^2q_\perp\big(\langle\Phi(\mathbf q,t_1)|\mathcal O\,\partial_t\Psi(\mathbf q,t_1)\rangle_{\mathrm{osc}+\mathrm{gh}}-\langle\partial_t\Phi(\mathbf q,t_1)|\mathcal O\,\Psi(\mathbf q,t_1)\rangle_{\mathrm{osc}+\mathrm{gh}}\big).\tag{5.22}
$$

The complete unprojected normalized returned Stokes pairing on Scheme C is

$$
\mathcal{R}_{U_R}^{Q,(\Lambda)}(\varepsilon^2;t_1):=\frac{\mathcal{N}^{(\Lambda)}(\varepsilon^2;t_1)}{\langle\Psi^{(\Lambda)}\vert\Psi^{(\Lambda)}\rangle_{\mathrm{KG}}(t_1)}=\frac{\mathcal{N}_0(t_1)+\varepsilon^2\mathcal{N}_1^{(\Lambda)}(t_1)+o(\varepsilon^2)}{1+\varepsilon^2\mathcal{Z}_1^{(\Lambda)}(t_1)+o(\varepsilon^2)},\tag{5.23}
$$

where 𝒩^{(Λ)}(ε^{2}; t_{1}) equals ℬ_{U} phys_{R,incl},(Λ)_{(ε2;t1)}(Ψ^{(Λ)}, Ψ^{(Λ)}; t_{1}) for the orbital-inclusive detector and the quadratic

form ̃c^{(Λ)}_{sel}(Ψ^{(Λ)}; t_{1})^{†}U^{ (0)}_{R} ̃c_{sel}^{(Λ)}(Ψ^{(Λ)}; t_{1}) of (5.18) for the packet-selective detector. On the concrete realization (5.21), both 𝒩^{(Λ)}(ε^{2}; t_{1}) and the denominator 𝒵^{(Λ)}(ε^{2}; t_{1}):= ⟨Ψ^{(Λ)}_{reg}|Ψ^{(Λ)}_{reg}⟩_{KG}(t_{1})=1 + ε^{2}𝒵_{1}^{(Λ)}(t_{1}) + ε^{4}𝒵_{2}^{(Λ)}(t_{1}) are explicit finite-degree polynomials in ε^{2} with finite coefficients and 𝒵^{(Λ)}(0; t_{1}) = 1 > 0; hence 𝒵^{(Λ)}(ε^{2}; t_{1}) > 0 on a neighborhood (−ε^{2}_{0}, ε_{0}^{2}) of 0 (depending on Λ,ψ, t̃_{1}), so ℛ^{Q,}_{UR}^{(Λ)}(ε^{2}; t_{1}) is a genuine real-analytic (in particular C^{1}) rational function of ε^{2} at ε^{2}= 0.

Independently, on the regulated reduced Einstein space P_{Λ}ℱ_{⊥}⊗L^{2}(ℝ^{2}, dµ_{E}), we define the explicit first-order Duhamel realization

```text
∫ ∆tE_{(0)}( )
Ψ^{(Λ)}_{E,reg}(ε^{2}; ∆t_{E}) := Ψ^{(0)}_{E} (∆t_{E}) −iε^{2}_{0} ds e^{−i(∆tE−s)HE} P_{Λ}H_{E}^{(2)}P_{Λ} Ψ^{(0)}_{E} (s), (5.24)
```

which belongs strictly to H^{1}(ℝ^{2}, dµ_{E})⊗P_{Λ}ℱ_{⊥}⊂L^{2}(ℝ^{2}, dµ_{E})⊗P_{Λ}ℱ_{⊥} for both Family A and Family B (and agrees through O(ε^{2}) with any C^{1}-in-ε^{2} regulated unitary evolution generated by H_{E}^{(0)}+ ε^{2}P_{Λ}H_{E}^{(2)}P_{Λ}). For 𝒪^{E}∈{1_{orb} ⊗U_{R}^{E}, Π^{E}_{free}(∆t_{E}) ⊗U^{ E}_{R}}, the complete unprojected normalized returned Stokes pairing is

$$
\mathcal{R}_{U_R}^{E,(\Lambda)}(\varepsilon^2;\Delta t_E;c_E):=\frac{\langle\Psi_E^{(\Lambda)}(\Delta t_E)\vert\mathcal{O}^E\vert\Psi_E^{(\Lambda)}(\Delta t_E)\rangle_E}{\langle\Psi_E^{(\Lambda)}(\Delta t_E)\vert\Psi_E^{(\Lambda)}(\Delta t_E)\rangle_E}.\tag{5.25}
$$

Notice that no projection onto level (1, 1) or onto m_{orb}= 0 is imposed in (5.23) or (5.25); every non-resonant level (N, N) (N ≤⌊Λ/2⌋), every base/null state, and every outgoing orbital harmonic is retained in both numerator and denominator.
