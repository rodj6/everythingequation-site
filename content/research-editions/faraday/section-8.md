<!-- Source PDF page 29 -->

## 8 Local-chart estimates and truncated-model numerical checks

Theorem 8 governs the cutoff-removed first variation with respect to ε^{2} at ε^{2}= 0, where only the quadratic Riemann normal coordinate curvature h^{B}_{ij}= −(1)/(3)R_{ikjl}q^{k}q^{l} enters. At finite small ε > 0, assessing the physical domain of the quadratic RNC approximation of H^{2} and testing finite-ε dynamics requires two separate, explicitly scoped tools: (1) individual local-chart and free-spreading estimates, and (2) independent numerical integrations of the specified 28-mode truncated effective model. We emphasize that neither tool constitutes a finite-coupling continuum remainder bound with growing oscillator cutoff Λ.

<!-- Source PDF page 30 -->

## 8.1 Initial-slice all-orders H^{2} metric localization, free spreading, and single-patch ceiling

In geodesic polar Riemann normal coordinates (r_{⊥}, ϕ) on the negatively curved fibre H^{2} (K_{sec}=−4/R_{0}^{2}), the exact all-orders metric is

```text
( )2 ( )2
ds^{2}_{H}2= dr_{⊥}^{2} + r_{⊥}^{2} (sinh(2r_{⊥}/R_{0}))/(2r_{⊥}/R_{0}) dϕ^{2}, (sinh(2r_{⊥}/R_{0}))/(2r_{⊥}/R_{0}) = 1 +(4r_{⊥}^{2})/(3R_{0}^{2})+(32r_{⊥}^{4})/(45R_{0}^{4})+(64r_{⊥}^{6})/(315R_{0}^{6})+ · · ·. (8.1)
```

Define the local-chart patch ratio δ:=(1)/(R0σ_{⊥})=(ε)/(√α^{′}σ_{⊥}). Requiring simultaneously small transverse momentum

spread (√α^{′}σ_{⊥} ≪ 1) and tight localization inside the RNC radius R_{0} (δ ≪ 1) selects the local-chart parameter window

```text
ε ≪ √α^{′}σ_{⊥} ≪ 1. (8.2)
```

Proposition 10 (Initial-slice H^{2} metric tails, non-paraxial spreading, and single-patch ceiling). For normalized radial s-wave packets in Family A (5.6) and Family B (5.7)–(5.8) (verified symbolically in verify_02):

(1) Exact initial-slice all-orders H^{2} metric expectations.

• Family A (Gaussian): On the initial slice t=0, the exterior tail probability outside any fixed ball r_{⊥}≤ρ_{cut}R_{0} is P(r_{⊥}> ρ_{cut}R_{0}) = exp(−ρ_{cut}^{2} /δ^{2}), and because e^{−σ⊥2r⊥2} dominates sinh^{2}(2r_{⊥}/R_{0}), the exact expectation of the entire beyond-quadratic metric remainder is an everywhere-convergent entire series in δ^{2} (term ratio a_{n+1}/a_{n}=(8(n+1))/((n+2)(2n+3))→0):

```text
⟨( )2 ⟩ ∑∞
(sinh(2r_{⊥}/R_{0}))/(2r_{⊥}/R_{0}) −1 −(4r_{⊥}^{2})/(3R_{0}^{2}) = (2^{4n+1}n!)/((2n + 2)!)δ^{2n}=(64)/(45)δ^{4} +(128)/(105)δ^{6} + · · ·. (8.3)
_{G} n=2
```

• Family B (Initial-slice compact C^{2}∩H^{3}): On the initial slice t = 0, the packet is supported strictly

inside r_{⊥}≤L =√(42)/(5)δR_{0}, so the initial-slice exterior tail outside r_{⊥}≤ρ_{cut}R_{0} (for √42/5 δ≤ρ_{cut})

is identically zero, while ⟨h^{(2)}⟩=(7)/(5)δ^{2} and ⟨h^{(4)}⟩=(1568)/(1125)δ^{4}.

(2) Exact non-paraxial free transverse spreading over [0, t_{1}]. For any real-valued H^{1} momentum profile

ψ̃(k) evolving freely under Scheme C ( ̃ψ(k)e^{−iω1(k)t}), the real and imaginary parts of ∇_{k⊥}( ̃ψe^{−iω1t}) are pointwise orthogonal, giving the exact second-moment identity

```text
⟨ ⟩ ( )2 ( ( ))
⟨q_{⊥}^{2}⟩(t) = ⟨q_{⊥}^{2}⟩(0) + t^{2} (k_{⊥}^{2})/(ω_{1}(k)^{2}) ≤ (c_{r})/(σ_{⊥}^{2})+ (α^{′}∆τ_{0})^{2}σ_{⊥}^{2} (ω_{0})/(^{ω}min) =(c_{r})/(σ_{⊥}^{2}) 1 + O(α^{′}σ_{⊥}^{2})^{2}∆τ^{ 2}_{0} , (8.4)
```

with c_{r}=1 (Family A) or c_{r}= (21)/(20) (Family B), and identically ⟨q_{⊥}^{2}⟩(t_{E})= (cr)/(σ_{⊥}^{2})+ (α^{′}t_{E})^{2}σ_{⊥}^{2} on reduced Einstein. Thus for |∆τ_{0}| ≪(α^{′}σ_{⊥}^{2})^{−1}, transverse wavepacket spreading over [0, t_{1}] is negligible.

(3) Single-patch conversion ceiling and individual local-chart scales. Requiring the base warp perturbation

|w_{c}∆X^{2}| = (2√23/3 α^{′}/R_{0}^{2})|∆X^{2}| ≪1 together with ω_{0}≥√11/(3α^{′}) imposes the universal single-patch Faraday conversion-angle ceiling

```text
|θ_{conv}| =(4|∆q_{̂2}|)/(ω_{0}R_{0}^{2}) ≪ (4)/(√11/3 · 2√23/3)=(6)/(√253)= sinh θ_{0}≈0.3772 rad. (8.5)
```

Inside the local-chart window (8.2), parametrizing √α^{′}σ_{⊥}=ε^{γ} and √α^{′}σ_{1}=ε^{γ1} with (γ, γ_{1})∈(0, 1)^{2} and ∆τ_{0} =Θ(1) gives the individual truncated-model contribution scales listed in Table 3: along the balanced curve γ=γ_{1}= (1)/(2), each individual local-chart estimate scales at most as O(ε^{3}∆τ_{0}); along the strong-patch curve γ=(1)/(3), γ_{1}=(1)/(2), each individual estimate – including the raw metric-squared expectation ⟨h_{RNC}^{2} ⟩= O(δ^{4}) = O(ε^{8/3}) – scales at most as O(ε^{8/3}).

<!-- Source PDF page 31 -->

Table 3: Individual local-chart and truncated-model scaling exponents (ε^{p}) along √α^{′}σ_{⊥}= ε^{γ}, √α^{′}σ_{1}= ε^{γ1} at ∆τ_{0}=Θ(1) (verified in verify_02). These are individual local-chart estimates and do not constitute a uniform growing-cutoff continuum bound.

| Contribution | Analytic Scale | General p | γ= γ1=(1)/(2) | γ=(1)/(3), γ1=(1)/(2) |
| --- | --- | --- | --- | --- |
| Retained Faraday signal | +8ε^{2}∆τ0 | 2 | 2 | 2 |
| Scheme C transverse clock spread | −(36)/(49)ε^{2}∆τ0(α^{′}σ_{⊥}^{2}) | 2 + 2γ | 3 | 8/3 |
| Scheme C longitudinal clock spread | −(18)/(2401)ε^{2}∆τ0(α^{′}σ_{1}^{2}) | 2 + 2γ1 | 3 | 3 |
| Local RNC h^{(4)}J+J− & CCM Vzm | O(ε^{2}∆τ0 · δ^{2}) | 4 −2γ | 3 | 10/3 |
| D+↔D− calibration shift | O(ε^{2}∆τ0(α^{′}σ_{⊥}^{2})^{2}) | 2 + 4γ | 4 | 10/3 |
| Second-order unitary & r(t) running | O(ε^{4}∆τ_{0}^{2}) | 4 | 4 | 4 |
| d-wave & breathing leakage (quadratic) | O(ε^{4}∆τ_{0}^{2}(α^{′}σ_{⊥}^{2})^{2}) 2 2−2γ | 4 + 4γ | 6 | 16/3 |
| Initial-slice Gaussian tail (r_{⊥}> ρcutR0) | O(e^{−ρcut/ε} ) | ∞ (Fam. B: 0) | ∞ | ∞ |
| Raw metric-squared ⟨h^{2}_{RNC}⟩ | O(δ^{4}) | 4 −4γ | 2 | 8/3 |

Proof. Expanding sinh^{2}(2r/R_{0})/(2r/R_{0})^{2} = ∑^{∞}_{n=0}(_{2}4n+1)/((2n+2)!)(r/R_{0})^{2n} and integrating against the Gaussian

weight 2σ_{⊥}^{2}re^{−σ⊥2r2}dr (using ∫^{ ∞}_{0} u^{n}e^{−u}du=n!) yields (8.3) directly. Integrating against 2πr|f_{0}^{comp}(r)|^{2}dr on [0, L] yields (7)/(5)δ^{2} and (1568)/(1125)δ^{4}. For (8.4), writing Ψ_{free}(k, t)=ψ̃(k)e^{−iω1(k)t} with real ψ̃, |∇_{k⊥}Ψ_{free}|^{2} = |∇_{k⊥}ψ̃|^{2}+ t^{2}|∇_{k⊥}ω_{1}|^{2}|ψ̃|^{2} identically, and integrating over k gives (8.4). Inequality (8.5) follows by substituting |∆q_{̂2}| ≪R_{0}^{2}/(2√23/3 α^{′}) and ω_{0}≥√11/(3α^{′}).

## 8.2 Independent numerical check of the specified 28-mode truncated finite-ε model

Completely independent of the symbolic Fock engines, script verify_04 (pure NumPy/SciPy) numerically integrates a specified 28-mode truncated finite-ε model at level (1, 1) spanning the seven azimuthal harmonics m_{orb} ∈{−6, −4, −2, 0, +2, +4, +6} tensored with ℂ^{4} and retaining every term of K_{B}^{(1,1)}(q_{⊥}, p_{⊥}) in (3.9). For each quadrature node (k_{̂1}, k_{r}), the coupled 28 × 28 relativistic Klein–Gordon equation on Scheme C is

solved via the exact Hermitian eigendecomposition Ω(k_{̂1}, k_{r}) = √ω_{1}(k_{̂1}, k_{r})^{2}I_{28} +(2)/(α^{′}) ε^{2}K_{28}(k_{r}), while the coupled Schrödinger equation on reduced Einstein is solved for all five c_{E} values. Momentum integration uses Gauss–Hermite / Gauss–Laguerre quadrature for Family A and resolved four-panel Gauss–Legendre quadrature against the exact Bessel–Hankel transform 48J_{4}(k_{r}L)/(k_{r}L)^{4} for Family B at ∆τ_{0}=1.0 across

```text
ε ∈{10^{−2}, 3 × 10^{−3}, 10^{−3}, 3 × 10^{−4}, 10^{−4}}.
```

Table 4: Independent numerical results for the specified 28-mode truncated finite-ε model at ∆τ_{0} = 1.0 (verify_04, receipt_04). These results confirm the truncated finite-ε model and local-chart scaling curves; they are distinct from Theorem 8’s continuum first-variation theorem.

| Truncated-Model Run | Exp. Slope | Emp. Slope | ℛ_{Q}/(ε^{2}∆τ_{0}) | Analytic Pred. | ℛ_{E}/(ε^{2}∆τ_{0}) | d-Wave Rel. Err. |
| --- | --- | --- | --- | --- | --- | --- |
| Family A, γ= γ_{1}=(1)/(2) | 3.0000 | 2.9997 | 7.99992578 | 7.99992579 | 8.00000000 | 4.08 × 10^{−5} |
| Family A, γ=(1)/(3), γ_{1}=(1)/(2) | 2.6667 | 2.6660 | 7.99841731 | 7.99841640 | 8.00000000 | 5.95 × 10^{−4} |
| Family B, γ= γ_{1}=(1)/(2) | 3.0000 | 2.9997 | 7.99992579 | 7.99992579 | 8.00000001 | 8.44 × 10^{−6} |
| Family B, γ=(1)/(3), γ_{1}=(1)/(2) | 2.6667 | 2.6660 | 7.99841729 | 7.99841640 | 8.00000000 | 6.93 × 10^{−4} |

Table 4 summarizes the truncated-model checks at ε=10^{−4} together with five companion diagnostic checks from receipt_04:

(i) All-five c_{E} prescription independence: On the reduced Einstein side at ε=10^{−3}, the spread across all

five prescriptions c_{E}∈{−(1)/(3), 0, +(1)/(6), +(2)/(3), −(2)/(3)} is 1.22 × 10^{−16} (machine precision).

(ii) Orbital-inclusive vs. packet-selective agreement: On Scheme C at ε=10^{−4} (γ=γ_{1}= (1)/(2)), |ℛ^{Q}_{UR,incl}−

```text
ℛ^{Q}_{UR,sel}| = 2.38 × 10^{−22}(9.87 × 10^{−13}atε = 10^{−2}).
```

<!-- Source PDF page 32 -->

(iii) Anisotropic d-wave sensitivity check: At ε=10^{−3} (γ= (1)/(2)), retaining K_{aniso} produces outgoing d-wave

norm 6.6649×10^{−10} (matching (2)/(3)ε^{2}∆τ_{0}α^{′}σ_{⊥}^{2} = 6.6667×10^{−10}) versus exact 0.0 when K_{aniso} is disabled, while |ℛ^{Q}_{UR,incl}(with) −ℛ^{Q}_{UR,incl}(without)| = 6.13 × 10^{−19}.

(iv) Direct all-orders H^{2} RNC metric quadrature: At δ = 0.02 (δ = 0.01), the Gaussian exterior metric

integral outside r_{⊥} = 0.25R_{0} is 3.97×10^{−71} (1.05×10^{−274}), matching the two-term entire series (64)/(45)δ^{4} +(128)/(105)δ^{6} to relative error 9.7 × 10^{−8} (6.9 × 10^{−9}); Family B has support radius 0.058R_{0} (0.029R_{0}), exact zero exterior tail on the initial slice, and matches (1568)/(1125)δ^{4} to 2.9 × 10^{−4} (7.2 × 10^{−5}).

(v) Direct finite-width nonlocal rank-one projector test (verify_04 Check [4]): On a genuinely finite-width

Gaussian packet (σ_{1} = 0.25/√α^{′}, σ_{⊥} = 0.15/√α^{′}, ε = 10^{−4}), evaluating the finite-difference coefficient ℛ(ε^{2})/ε^{2} gives 7.98272064 for both the orbital-inclusive detector and the canonical Klein–Gordon nonlocal rank-one projector Π^{KG}_{free}(t_{1}) (matching the analytic integral 8∆τ_{0}⟨ω_{0}/ω_{1}⟩_{ψ}̃ = 7.98272063 to 1.4×10^{−9} and agreeing with each other to 2.17×10^{−13}). By contrast, inserting the naive raw-field L^{2}(ℝ^{3}) kernel (5.19) directly into the Wronskian yields ℬ_{ΠLfree}2_{⊗I4}(Ψ_{0}, Ψ_{0})=1.00045749>1 (confirming non-idempotence) and shifts the coefficient to 7.98636486, matching (6.23) (7.98636486) to 1.4 × 10^{−9} with observed shift +3.644 × 10^{−3} versus the leading quadratic prediction +(144)/(2401)∆τ_{0}α^{′}σ_{1}^{2}= +3.748 × 10^{−3}.
