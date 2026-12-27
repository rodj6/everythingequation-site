<!-- Source PDF page 13 -->

## 4 Independent reduced Einstein quantization and clock matching

To avoid circularity, we derive the reduced Einstein (c_{G}=0) polarization dynamics, clock conversion, and operator ordering independently from the four-dimensional vacuum Einstein–Hilbert Lagrangian (2.2), with zero Scheme C boost, zero linear dilaton, and zero ghosts.

## 4.1 CCM radial-time normalization and dynamical necessity of the zero mode

Fix the Gowdy T^{3} / colliding-plane-wave areal-time gauge ρ(t_{E}) = (1)/(2)R_{0}^{2}+v_{ρ}^{E}t_{E}, r(t_{E}) := √2ρ(t_{E}) =

√R_{0}^{2}+ 2v_{ρ}^{E}t_{E}, with constant areal velocity v_{ρ}^{E} > 0. Substituting into (1)/(2)ℒ_{2K}|_{ﬁb} from (2.2) (normalizing the fibre kinetic term canonically without changing the Euler–Lagrange equations) gives the exact four-dimensional vacuum Einstein fibre Lagrangian density

```text
ℒ_{EH,ﬁb}=(1)/(2)r(t_{E})^{2}(ψ^{˙2} −ψ^{′2}) +(1)/(2)r(t_{E})^{−2}e^{4ψ}(w˙^{2} −w^{′2}). (4.1)
```

Rescaling by the constant initial radius R_{0} via (y_{1}^{raw}, y_{2}^{raw}) = (R_{0}ψ, w/R_{0}) leaves opposite O(v_{ρ}^{E}/R_{0}^{2}) = O(ε^{2}) friction and anti-friction terms ±(2v_{ρ}^{E}/R_{0}^{2}) ˙y_{j}^{raw} in the free linearized wave equations, which would spuriously drift Q_{R} even without nonlinear coupling (verify_07). Passing instead to the time-dependent canonical unit-norm CCM strain variables [15, 16]

```text
ȳ_{1}(t_{E}, σ) := r(t_{E}) ψ(t_{E}, σ), ȳ_{2}(t_{E}, σ) :=(w(t_{E}, σ))/(r(t_{E})) (4.2)
```

absorbs 100% of the O(ε^{2}) radial-time friction identically into total time derivatives ∓(d)/(dtE)((r˙)/(2r)ȳ_{j}^{2}), yielding the reduced Einstein CCM Lagrangian

```text
ℒ_{CCM}=(1)/(2)(^{ ˙̄}y_{1}^{2}−ȳ_{1}^{′2}+y^{˙̄}_{2}^{2}−ȳ_{2}^{′2})−((v_{ρ}^{E})^{2})/(2r(t_{E})^{4}) ̄y_{1}^{2}+(3(v_{ρ}^{E})^{2})/(2r(t_{E})^{4}) ̄y_{2}^{2}+_{r(t}^{2}_{E) }ȳ_{1}( ˙̄y_{2}^{2}−ȳ_{2}^{′2}) + O(ε^{2}ȳ^{4}, ε^{3 ˙̄}yȳ^{2}). (4.3)
```

The CCM rescaling (4.2) is the exact classical Einstein counterpart of Scheme C’s Chart A → Chart B traceless-warp diffeomorphism (Proposition 1(2)): both eliminate an O(ε^{2}) radial-time gauge drift to isolate the intrinsic H^{2} curvature interaction at order ε^{2}. Notice that the residual CCM mass potential V_{CCM}=

$\frac{(v_\rho^E)^2}{2R_0^4}(\bar y_1^2-3\bar y_2^2)$ is O(ε^{4}) for oscillator modes (and O(ε^{2}δ^{2}) on zero-mode packets of width σ_{⊥}, while commuting identically with Q^{E}_{R}, U^{ E}_{R}), and the running radius r(t_{E})^{−2} =R_{0}^{−2}−2v_{ρ}^{E}t_{E}/R_{0}^{4}+ · · · shifts the integrated Faraday angle only at O(ε^{4}∆t^{2}_{E}) (verify_03).

Before quantizing (4.3), we settle whether the spatially homogeneous k_{σ}=0 zero mode (q_{+}, q_{×}, p_{+}, p_{×}) belongs dynamically in the reduced Einstein colliding-wave phase space. Expanding the raw horocyclic twist Euler–Lagrange equations □y_{1} = +2εe^{4εy1}( ˙y_{2}^{2}−y_{2}^{′2}), □y_{2} = −4ε( ˙y_{1}y˙_{2}−y_{1}^{′}y_{2}^{′}) (with ε = 1/R_{0}) around colliding unit-wavenumber waves y_{j}^{(0)}(t, σ) = \frac{i}{\sqrt{2}}(a_{j}e^{−i(t+σ)}+ã_{j}e^{−i(t−σ)}) + c.c. via a two-scale Birkhoff– Gustavson normal form (verify_08) shows that colliding k_{σ}= ±1 waves dynamically source both k_{σ}= ±2 harmonics and the k_{σ}= 0 zero mode (y_{1}^{(1)}|_{(1,1)}= −a_{2}ã_{2}e^{−2it}, y_{2}^{(1)}|_{(1,1)}= (a_{1}ã_{2} + a_{2}ã_{1})e^{−2it}). Decomposing the exact classical secular equation ia˙_{2}=(4)/(R_{0}^{2})a_{1}(̃a_{1}ã^{∗}_{2}−ã^{∗}_{1}ã_{2}) = −(4i)/(R_{0}^{2})a_{1}S_{L}^{cl} by intermediate spatial wavenumber gives

```text
ia˙_{2}|||_{kσ=±2}=(4)/(R_{0}^{2})[a_{1}ã_{1}ã^{∗}_{2}+ a_{2}(|ã_{1}|^{2}−|ã_{2}|^{2})], ia˙_{2}|||_{kσ=0}=(4)/(R_{0}^{2})[−a_{1}ã^{∗}_{1}ã_{2}−a_{2}(|ã_{1}|^{2}−|ã_{2}|^{2})]. (4.4)
```

Thus truncating out the k_{σ}=0 zero mode breaks classical SO(2) Ehlers symmetry by injecting a spurious +4a_{2}Q_{L}^{cl} anisotropy and deletes half of gravitational Faraday rotation; the k_{σ}= 0 zero mode is dynamically indispensable.

<!-- Source PDF page 14 -->

## 4.2 Velocity-matched clock locus, irreducible O(ε^{0}) mismatches, and five zero-mode orderings

On the Scheme C side, the areal coordinate ρ = e^{2X2} evolves along the boosted on-shell classical trajectory with conformal-parameter rate (in τ_{Q}= q_{̂2}/(α^{′}ω_{0}))

$$
v_\rho^Q:=\left.\frac{d\rho}{d\tau_Q}\right|_{X^2=0}=\alpha'\sqrt{\frac{23\alpha'}3}\,\frac{6\bar k_{\hat1}+17\omega_0}{\sqrt{253}}.\tag{4.5}
$$

At the exact rational on-shell fiducial momentum (k̄_{̂1}, ω_{0}) = ((4)/(3√α^{′}) ,(7)/(3√α^{′}) ) (which satisfies ω_{0}^{2}−k̄_{̂1}^{2}=(49−16)/(9α^{′})=

(11)/(3α^{′}) ), (4.5) evaluates to v_{ρ}^{Q} = (13√33)/(9)α^{′}. On the reduced Einstein side, ∆ρ_{E} =v_{ρ}^{E}∆t_{E} while free colliding waves carry phase e^{−i(tE±σ)}.

Proposition 4 (Velocity-matched clock locus, O(ε^{0}) mismatches, and five Einstein orderings). Comparing the independent reduced Einstein (c_{G}=0) CCM quantization against critical Scheme C (c_{mat}=26) yields (verified symbolically in verify_03 and verify_07):

(1) Velocity-matched clock locus and convention sensitivity. Simultaneous matching of the conformal wave-period clock (∆t_{E} =∆τ_{Q}) and the physical areal-radius increment (∆ρ_{E} =∆ρ_{Q}) holds if and only if the two backgrounds lie on the velocity-matched locus v_{ρ}^{E}= v_{ρ}^{Q}. Off this locus, identifying areal-radius increments ∆ρ_{E}=∆ρ_{Q} rescales the conformal interval linearly: ∆t_{E}=(v_{ρ}^{Q}/v_{ρ}^{E})∆τ_{Q}, multiplying the Einstein Faraday angle by v_{ρ}^{Q}/v_{ρ}^{E}.

(2) Irreducible O(ε^{0}) background mismatches. Even on the exact velocity-matched locus v_{ρ}^{E} = v_{ρ}^{Q}, two

free-theory background quantities do not match: (a) the base mass-shell invariant is k_{̂2}^{2}−k_{̂1}^{2}= 11/(3α^{′}) in Scheme C at level (1, 1) versus 4/α^{′} (or 0 on the vacuum base) in c_{G}= 0 Einstein without ghosts; and (b) the conformal-factor rate satisfies 2v_{ρ}^{E}u˙_{E} =4α^{′} on the Einstein vacuum constraint surface versus 2v_{ρ}^{Q}u˙_{Q}= (286)/(9)α^{′} at the matched Scheme C fiducial point (4/3, 7/3) (in α^{′−1/2} units). Thus the shared physical record matches the intrinsic fibre polarization sector on the velocity-matched clock locus, not the O(ε^{0}) conformal-factor background.

(3) Zero-mode vs. oscillator anatomy and the five reduced Einstein orderings. In Scheme C’s K_{B}^{(1,1)}, 100%

of the helicity coupling −4ε^{2} ̂S_{R}Ŝ_{L} comes from pure oscillator contractions, whereas 100% of the diagonal shift −(1)/(3)ε^{2}I_{4}= +(α^{′})/(24)R^{(H2)}I_{4} comes from Weyl ordering the k_{σ}= 0 zero mode −(α^{′})/(2)h^{RNC}_{ij} (q_{⊥})p^{i}p^{j} (taking the identical value on the level-(0, 0) vacuum and all four level-(1, 1) graviton states). On the reduced Einstein side, oscillator-only quantization gives c_{E}= 0 under both Wick and full 4!-permutation Weyl ordering across M_{CUT}=1, 2, 3. Retaining the dynamical k_{σ} =0 zero mode on L^{2}(ℝ^{2}, dµ_{E}) gives the exact 4 × 4 level-(1, 1) interaction operator

```text
H_{E}^{(1,1)}(q_{⊥}, p_{⊥}; c_{E}) = K_{B}^{(1,1)}(q_{⊥}, p_{⊥}) + ε^{2}(c_{E}+(1)/(3))I_{4}, (4.6)
```

commuting identically with the free Einstein Hamiltonian H_{E}^{(0)}= 2+(α^{′})/(2)p_{⊥}^{2}, where the zero-mode ordering constant c_{E} (in units of α^{′}/R_{0}^{2}) takes the exact values listed in Table 1 across five standard canonical prescriptions [37].

Proof. Part (1) follows from ρ(t)= (1)/(2)R_{0}^{2}+ v_{ρ}t and ∆ρ_{E} =∆ρ_{Q} ⇐⇒ v_{ρ}^{E}∆t_{E} =v_{ρ}^{Q}∆τ_{Q}. For Part (2), the Einstein vacuum Hamiltonian constraint (2.3) at unit wave energy reads 2v_{ρ}^{E}u˙_{E} =4α^{′}, whereas along the Scheme C fiducial trajectory (k̄_{̂1}, ω_{0})=((4)/(3√α^{′}) ,(7)/(3√α^{′}) ) boosting back to (u, r) gives v_{ρ}^{Q} = (13√33)/(9)α^{′} and

u˙_{Q}= (√33)/(3), hence 2v_{ρ}^{Q}u˙_{Q}= (286)/(9)α^{′}≠4α^{′}. For Part (3), direct symbolic expansion of the independent 2-field reduced Einstein Hamiltonian (verify_03) confirms all 16 operator entries of (4.6) across Λ = 2, 4, 6, while explicit operator ordering of −(α^{′})/(2)g^{ij}(q_{⊥})p_{i}p_{j} and the unitary √J and G^{1/4} similarity transformations on H^{2} produce every entry of Table 1 (verify_07). Note that only the single non-covariant flat-measure RNC Weyl prescription (Prescription 1) yields c_{E}= −(1)/(3); because the scalar shift ε^{2}(c_{E} +(1)/(3))I_{4} multiplies the level-(1, 1) state by a uniform global phase e^{−i(cE+1/3)ε2∆tE}, it cancels identically in all single-sector Stokes expectation values (Theorem 8) while obstructing unquotiented U(4) ordered products (Theorem 9).

<!-- Source PDF page 15 -->

Table 1: Exact zero-mode ordering constant c_{E} in H_{E}^{(1,1)}=K_{B}^{(1,1)}+ ε^{2}(c_{E}+(1)/(3))I_{4} across five independent reduced Einstein (c_{G}= 0) canonical quantization prescriptions (verified in verify_07). Unitary consistency: horocyclic pullback (+(1)/(6)) + horocyclic-to-covariant shift (+(1)/(2)) = flat RNC Laplace–Beltrami (+(2)/(3)).

| # | Reduced Einstein Quantization Prescription | Hilbert Measure | Exact c_{E} | Curvature Form |
| --- | --- | --- | --- | --- |
| 1 | ′ RNC zero-mode Weyl (−(α)/(2)Weyl(h^{ij}_{RNC}p_{i}p_{j})) | Flat L^{2}(dh_{+}dh_{×}) | −(1)/(3) | 2 +(1)/(24)R^{(H)} |
| 2 | Oscillator-only (zero modes frozen; Wick or 4!-Weyl) | Fock | 0 | 0 |
| 3a | Native horocyclic√ twist (y_{1}, y_{2}) Weyl ([y_{1}, p_{2}] = 0) | Flat L^{2}(dy_{1}dy_{2}) | 0 | 0 2 |
| 3b | Unitary J pullback of (3a) to RNC ′ | Flat L^{2}(dh_{+}dh_{×}) √ | +(1)/(6) | −(1)/(48)R^{(H)} |
| 4a | Covariant Laplace–Beltrami (−(α)/(2)∆_{LB}) | Cov. L^{2}(H^{2}, G dq) | 0 | 0 |
| 4b | Covariant LB conjugated by G^{1/4} to flat RNC | Flat L^{2}(dh_{+}dh_{×}) | +(2)/(3) | 2 −(1)/(12)R^{(H)} 2 |
| 4c | Covariant LB conjugated by G^{1/4} to horocyclic ′ | Flat L^{2}(dy_{1}dy_{2}) | +(1)/(2) | −(1)/(16)R^{(H)} 2 |
| 5 | RNC two-term symmetric (−(α)/(4){h^{ij}_{RNC}, p_{i}p_{j}}) | Flat L^{2}(dh_{+}dh_{×}) | −(2)/(3) | +(1)/(12)R^{(H)} |
