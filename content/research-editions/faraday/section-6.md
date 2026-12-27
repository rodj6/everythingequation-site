<!-- Source PDF page 19 -->

## 6 Cutoff-independent first-variation Faraday correspondence

We assemble the three analytical pillars needed for our main theorem: momentum–time closure without polynomial-envelope assumptions (Proposition 5), complete outgoing orbital leakage accounting (Proposition 6), and exact global non-asymptotic finite-width bounds (Lemma 7).

<!-- Source PDF page 20 -->

## 6.1 Momentum–time forced-oscillator closure and non-resonant / null decoupling

Proposition 5 (Momentum–time closure, H^{1}× L^{2} normalizability, and exact non-resonant / 𝒱_{+}-null decoupling). Under the self-contained Scheme C structure of Appendix A (Theorems A.1–A.3, corresponding to Bridge Theorems 81–82 and 101 of [27], acting verbatim on the smooth core 𝒟_{core} and extended to 𝒲_{3}^{+} by Lemma A.4), let ψ̃(k) =ψ̃_{1}(k_{̂1}) ψ̃_{⊥}(|k_{⊥}|) belong to Family A (in 𝒟_{core}) or Family B (in 𝒲_{3}^{+}). Then (verified symbolically in verify_01):

(1) Exact (k, t) non-resonant inversion, slice domains, and strong L^{2} all-mode closure without q_{⊥}-polynomial

envelopes. In momentum–time representation (k, t), multiplying ψ̂(k)e^{−iω1(k)t} by q_{j}= i∂_{kj} generates at most one power of t per power of q_{j}. Since (h^{B}_{ab}, ϕ^{B}) has degree ≤2 in q^{a}, every level-(N, N) component of KΨ_{0} and level-(N_{R}, N_{R}+ m) component of L^{(2)}_{m}Ψ_{0} has the form P(k, t) e^{−iω1(k)t} where P(k, t) is a polynomial in t of degree ≤2 with coefficients determined by ψ̃ and its k_{⊥}-derivatives up to order 2 (and ∂_{k̂1}ψ̃ for m ≠ 0). Because the D_{+}(k) null coefficient satisfies |k_{i}/(k_{u} +iQ_{eﬀ}/√α^{′})| ≤√α^{′}|k_{i}|/Q_{eﬀ} globally and ≤√2 uniformly (with ∂_{k}^{r}-derivatives decaying as O(ω_{1}^{−r})) on the k̂_{1}> 0 support of Family B, while every level-changing (N ≠1) contraction of h^{B}_{ij}(q)J_{+}^{i}J_{−}^{j} carries at most two powers of (q, p) in total, each non-resonant component P_{N}(k, t) = p_{0} + p_{1}t + p_{2}t^{2} yields an exact algebraic forced solution via

```text
(H_{0} −2)|||_{(N,N)}= 2(N−1) −iα^{′}ω_{1}(k)∂_{t} +(α^{′})/(2)∂_{t}^{2}, (6.1)
```

which has uniform gap |2(N −1)| ≥2 for all k ∈ℝ^{3} and all N≠ 1 (including N= 0, where 2(0−1) = −2 has zero pole):

```text
∑2 ( )
A_{N}(k, t) = − (iα^{′}ω_{1}(k)∂_{t} −(α^{′})/(2)∂_{t}^{2j})/([2(N−1)]^{j+1})P_{N}(k, t), (6.2)
j=0
```

requiring no polynomial-envelope hypothesis in (q_{̂1}, q_{+}, q_{×}). Every non-resonant amplitude obeys the pointwise bound |A_{N}(k, t)| ≤C_{N}(1 + |t|)^{2}[ω_{1}^{3/2}|ψ̃| + ω_{1}^{1/2}|∇_{k⊥}ψ̃| + ω_{1}^{−1/2}|∇_{k}^{2}_{⊥}ψ̃|], while ω_{1}A_{N} and ∂_{t}A_{N} gain at most one additional factor ω_{1}(k) (and Ψ^{trans}_{2,sec}, Ψ_{2,null} satisfy tighter bounds via Lemma A.4). Consequently, for every fixed cutoff Λ ≥2 and every t ∈ℝ, the Cauchy data obey the exact slice-domain inclusions (5.20): Ψ̂^{(Λ)}_{2} (·, t) ∈H^{1}(ℝ^{3}) ⊗P_{Λ}ℱ_{mat} ⊗ℱ_{gh} and ∂_{t}Ψ̂^{(Λ)}_{2} (·, t) ∈L^{2}(ℝ^{3}) ⊗P_{Λ}ℱ_{mat} ⊗ℱ_{gh}, with the 𝒲_{3}^{+}-continuity estimate

```text
‖‖̂Ψ^{(Λ)}_{2} (·, t)‖‖_{H1(ℝ3)}+‖‖∂_{t} ̂Ψ^{(Λ)}_{2} (·, t)‖‖_{L2(ℝ3)} ≤ C_{Λ}(1 + |t|)^{2} ‖ψ̃‖_{𝒲3} (6.3)
```

(for Family B on k_{̂1}> 0, using ⟨p^{6}_{⊥}⟩=(1000)/(147)σ_{⊥}^{6} < ∞ and q_{⊥}^{α}f^{ comp}_{0} ∈H^{3}(ℝ^{2}); and directly in 𝒮(ℝ^{3}) for Family A). On Family A (Ψ_{0}∈𝒟_{core}), Theorem A.3’s identity (H_{0} −2+m)R_{m}(k, t) = 0 holds verbatim and forces R_{m}=R̃_{m}= 0 at every level (N_{R}, N_{L}) and m ≥0; on Family B (ψ̃_{B}∈𝒲_{3}^{+}), where individual fourth-order compositions do not lie in L^{2}(ℝ^{3}), radial s-wave smooth mollification ψ̃^{(δ)}∈𝒮(ℝ^{3}) →ψ̃_{B} in 𝒲_{3}^{+} (Lemma A.4) transfers exact level-by-level closure P_{(NR,NL)}R_{m}[ ̃ψ_{B}](·, t) = P_{(NR,NL)}R̃_{m}[ ̃ψ_{B}](·, t) = 0 strongly in L^{2}(ℝ^{3}) for all m ≥0 and all levels (N_{R}, N_{L}), with Ψ_{2,null}(k, t) cancelling R_{1}|_{(0,1)} and R̃_{1}|_{(1,0)} uniquely in the 𝒱_{+}^{null} sector.

(2) Exact resonant Klein–Gordon evolution and conservation. In Chart B, [K_{B}^{(1,1)}, ω_{1}(k)]≡0 identically

(since ω_{1}(k) depends only on k_{̂1}^{2} and k_{⊥}^{2}, which commute with L_{+×} and p_{+}, p_{×}). Hence

```text
Ψ^{trans}_{2,sec}(k, t) = −(it)/(α^{′}ω_{1}(k))K_{B}^{(1,1)}Ψ^{trans}_{0} (k, t) (6.4)
```

solves the exact second-order Klein–Gordon equation (H_{0}−2)Ψ^{trans}_{2,sec} =−K_{B}^{(1,1)}Ψ^{trans}_{0} (∂_{t}^{2}(t)≡0) and induces the strictly t-independent Klein–Gordon pairing

```text
⟨Ψ_{A}|Ψ_{B}⟩_{KG}(t) =∫_{ℝ3} d^{3}kψ̃_{A}^{†}(k)(I_{4} +(ε^{2})/(α^{′}ω_{1}(k)^{2})K_{B}^{(1,1)})ψ̃_{B}(k) + O(ε^{4}). (6.5)
```

<!-- Source PDF page 21 -->

(3) Pointwise-in-k decoupling of N≠1, 𝒱_{+}^{null} dressing, and detector dressing. For every cutoff Λ≥2, the

orbital-inclusive operator 𝒪_{incl}^{(0)} (as well as the all-mode polarization charge U^{ all}_{R} =∑_{r≥1}(1)/(r)(α_{−}^{+}_{r}α_{r}^{×}+ α_{−}^{×}_{r}α_{r}^{+})) and the canonical Klein–Gordon packet-selective operator (5.17) map level-(1, 1)D_{+}(k) states into level-(1, 1) D_{+}(k) states at O(ε^{0}) and annihilate all N≠ 1 and 𝒱_{+}^{null} components. Consequently: (a) every non-resonant level N≠ 1 (N= 0 and 2 ≤N≤⌊Λ/2⌋) vanishes pointwise in k in both 𝒩_{1}^{(Λ)}(t_{1}) and 𝒵_{1}^{(Λ)}(t_{1}); (b) every generator of Ψ_{2,null} and W_{2,null} in the D_{+} homotopy gauge has the form u_{−1}X̃_{L} or X_{R}ũ_{−1}, which is strictly orthogonal to D_{+}(k)|χ^{′}⟩ at arbitrary k_{⊥}≠ 0 because D_{+}(k)|χ^{′}⟩ contains no v_{−1} or ṽ_{−1} oscillators and ⟨u_{−1}|u_{−1}⟩=⟨u_{−1}|α_{−}^{i}_{1}⟩=0; and (c) the orbital-inclusive detector-dressing insertion 𝒪_{2}^{(Λ)}(t_{1})=[W_{2}^{(Λ)}(t_{1}), D_{+}𝒪_{incl}^{(0)}R_{+}] satisfies ℬ_{𝒪2}(Λ)(Ψ_{0}, Ψ_{0}; t_{1})≡0 pointwise in k, while in the

packet-selective overlap (5.18) both Φ̂^{(Λ)}_{b,nr} and Φ̂_{b,null} pair identically to zero with Ψ_{0} pointwise in k.

Proof. Part (1) follows by direct substitution of A_{N}(k, t)e^{−iω1(k)t} into (H_{0} −2), noting that the free level- (1, 1) mass shell k_{̂1}^{2}+k_{⊥}^{2} −ω_{1}(k)^{2}+M^{ 2}_{0} = 0 cancels the k-dependent mass term identically and leaves 2(N−1) as the exact zeroth-order operator in ∂_{t}. Since ∂_{t}^{3}P_{N} ≡0, the finite Neumann sum (6.2) is an exact inverse. Part (2) follows from [k_{⊥}^{2}, L_{+×}] = 0 and [k_{⊥}^{2}, p_{i}] = 0, giving ∂_{t}^{2}Ψ^{trans}_{2,sec} = (−ω_{1}^{2}t −2iω_{1}) · (−(i)/(α^{′}ω1))K_{B}^{(1,1)}Ψ^{trans}_{0}, whose −2iω_{1} piece cancels −K_{B}^{(1,1)}Ψ^{trans}_{0} identically while the t-linear pieces cancel

in the Wronskian (3.10). For Part (3), because Ψ_{0}, ∂_{t}Ψ_{0} ∈ Ran(P_{(1,1)}) and Ψ^{(Λ)}_{2,nr}, ∂_{t}Ψ^{(Λ)}_{2,nr} ∈ Ran(P_{Λ}− P_{(1,1)}), [P_{(1,1)}, 𝒪_{0}]=0 annihilates every cross-term with N ≠1. Similarly, 𝒪_{0}Ψ_{0} remains in the D_{+}(k) transverse physical subspace, while W_{2}^{(Λ)}(t_{1}) maps level-(1, 1) strictly into Ran(P_{Λ} −P_{(1,1)}) ⊕𝒱_{+}^{null}, which is strictly orthogonal to all D_{+}(k) states; hence both terms in ℬ_{1}(Ψ_{0}, W_{2}^{(Λ)}𝒪_{0}Ψ_{0}; t_{1})−ℬ_{1}(Ψ_{0}, 𝒪_{0}W_{2}^{(Λ)}Ψ_{0}; t_{1}) = ℬ_{𝒪2}(Λ)(Ψ_{0}, Ψ_{0}; t_{1}) vanish identically. Concrete finite-cutoff checks at Λ = 2, 4, 6 (with non-resonant term counts 3 →34 →99 detected by level-changing probes 𝒪_{vac}= +(2)/(3) and 𝒪_{pair}= −(7)/(6) vs. 0 when dropped, plus all 8𝒱_{+}^{null} generators at k_{⊥}= ((2)/(3),(4)/(3))) are verified in verify_01.

## 6.2 Outgoing orbital leakage and first-order detector immunity

Proposition 6 (Complete outgoing orbital decomposition and d-wave leakage). Retaining all terms of K_{B}^{(1,1)}(q_{⊥}, p_{⊥}) in (3.9) – including the anisotropic momentum couplings K_{aniso} = ε^{2}(α^{′})/(3)[(p^{2}_{+}−p^{2}_{×})(Q_{R}+ Q_{L})+2p_{+}p_{×}(U_{R} +U_{L})] – the total SO(2) angular momentum J_{tot} := L_{+×} −(Ŝ_{R} +Ŝ_{L}) commutes identically with K_{B}^{(1,1)} (verify_02). Acting on the normalized radial s-wave incoming packet (5.4) (with L_{+×}ψ̃_{⊥} = 0 and (k_{+}, k_{×}) = k_{r}(cos φ, sin φ)), the order-ε^{2} outgoing transverse perturbation δΨ_{trans}(k, t_{1}) = −(it1)/(α^{′}ω1(k))K_{B}^{(1,1)}Ψ^{trans}_{0} (k, t_{1}) decomposes completely into three mutually orthogonal azimuthal harmonics m_{orb}∈{0, +2, −2}:

(1) Radial s-wave (m_{orb}= 0):

$$
\delta\Psi_{m=0}(\mathbf{k},t_1)=\frac{t_1}{\alpha'\omega_1(\mathbf{k})}\varepsilon^2\left[i\left(\frac{1}{3}+\frac{2}{3}\alpha' k_r^2\right)|\chi_{\mathrm{in}}\rangle+4|\times\rangle_R\otimes|\mathcal{R}_L\rangle\right]\tilde{\psi}(\mathbf{k}).\tag{6.6}
$$

The second term generates the gravitational Faraday rotation in U_{R}, while the radial-momentum fluctuation −(2)/(3)α^{′}(k_{r}^{2}−σ_{⊥}^{2})I_{4} populates an orthogonal n_{r}≥1 radial-breathing component of squared norm (at leading order in ω_{0}/ω_{1})

$$
\|\delta\Psi_{\mathrm{breath}}(t_1)\|_{L^2}^2=\frac{4}{9}\varepsilon^4\Delta\tau_0^2(\alpha')^2\operatorname{Var}(k_r^2)=\begin{cases}\frac{4}{9}\varepsilon^4\Delta\tau_0^2(\alpha'\sigma_\perp^2)^2 & (\text{Family A}),\\ \frac{76}{189}\varepsilon^4\Delta\tau_0^2(\alpha'\sigma_\perp^2)^2 & (\text{Family B}).\end{cases}\tag{6.7}
$$

(2) Anisotropic d-wave leakage (m_{orb} = ±2): K_{aniso} = ε^{2}(α^{′}k_{r}^{2})/(3)[cos(2φ)(Q_{R}+Q_{L})+sin(2φ)(U_{R}+U_{L})]

populates strictly m_{orb} = +2 and m_{orb} = −2 with exact leading squared norms ‖δΨ_{m=+2}(t_{1})‖^{2} = (1)/(18)ε^{4}∆τ^{ 2}_{0}(α^{′})^{2}⟨k_{r}^{4}⟩ and ‖δΨ_{m=−2}(t_{1})‖^{2}=(1)/(6)ε^{4}∆τ^{ 2}_{0}(α^{′})^{2}⟨k_{r}^{4}⟩, yielding total outgoing d-wave leakage norm

$$
\|\delta\Psi_{d\text{-wave}}(t_1)\|_{L^2}=\begin{cases}\frac{2}{3}\varepsilon^2|\Delta\tau_0|\,(\alpha'\sigma_\perp^2)&(\text{Family A},\ \langle k_r^4\rangle=2\sigma_\perp^4),\\ \frac{4}{3}\sqrt{\frac{5}{21}}\,\varepsilon^2|\Delta\tau_0|\,(\alpha'\sigma_\perp^2)&(\text{Family B},\ \langle k_r^4\rangle=\frac{40}{21}\sigma_\perp^4).\end{cases}\tag{6.8}
$$

<!-- Source PDF page 22 -->

(3) Exact first-order immunity of both detectors and sensitivity controls. Because Ψ_{0}(t_{1}) is pure m_{orb}= 0

and 𝒪_{incl}^{(0)} commutes with L_{+×}, the m_{orb} = ±2 leakage has exact zero overlap with Ψ_{0}(t_{1}) and therefore contributes identically zero to the first variation ℛ^{(Λ)}_{1} (t_{1}) of both the orbital-inclusive and packet-selective U_{R} detectors. Likewise, the radial-breathing component carries purely imaginary coefficient i((2)/(3)α^{′}(k_{r}^{2} −σ_{⊥}^{2}))|χ_{in}⟩ and cancels identically in ⟨Ψ_{0}|U_{R}δΨ_{breath}⟩+c.c. = 0 (both by ⟨U_{R}⟩_{0} = 0 and by ∫(k_{r}^{2}−σ_{⊥}^{2})| ̃ψ_{⊥}|^{2} = 0). Inside the d-wave subspace itself, even the quadratic expectation ⟨δΨ |U |δΨ ⟩≡ 0 vanishes identically (whereas for Q it is strictly nonzero: d-wave R d-wave R +(1)/(9)ε^{4}∆τ^{ 2}_{0}(α^{′})^{2}⟨k_{r}^{4}⟩). Sensitivity controls verified in verify_02: projecting onto the d-wave harmonic e^{−2iφ}|++⟩ returns −(i√2)/(4)ε^{2}∆τ_{0}α^{′}k_{r}^{2}_{} ≠ 0 (dropping to 0 when K_{aniso} is removed), and deforming the incoming packet into a 45^{∘}-tilted ellipse with ⟨p_{+}p_{×}⟩ = (1)/(2)η_{e}σ_{⊥}^{2} induces a nonzero first-order shift +(2)/(3)ε^{2}∆τ_{0}α^{′}η_{e}σ_{⊥}^{2} in Ŝ_{R} that vanishes if and only if η_{e}= 0.

Proof. Writing cos(2φ) =(1)/(2)(e^{2iφ} +e^{−2iφ}) and sin(2φ) =(1)/(2i)(e^{2iφ} −e^{−2iφ}), one checks directly that K_{aniso}|χ_{in}⟩ has components proportional to e^{2iφ} ((1)/(2)(Q_{R}+Q_{L}−iU_{R}−iU_{L})|χ_{in}⟩) and e^{−2iφ} ( (1)/(2)(Q_{R}+Q_{L}+iU_{R}+iU_{L})|χ_{in}⟩) with squared ℂ^{4} norms (1)/(2) and (3)/(2), respectively, giving (1)/(9)·(1)/(2) = (1)/(18) and (1)/(9)·(3)/(2) = (1)/(6) in (6.8) and sum (2)/(9)⟨k_{r}^{4}⟩. Azimuthal orthogonality ∫^{ 2}_{0}^{π}e^{±2iφ}dφ = 0 immediately eliminates all m_{orb}= ±2 contributions from the first variation of both detectors. All rational coefficients, quadratic expectations, and sensitivity controls are verified symbolically in verify_02.

## 6.3 Global non-asymptotic finite-width estimates

Lemma 7 (Global non-asymptotic finite-width estimates for the Scheme C clock average). Let ω_{1}(k) = √k_{̂1}^{2}+ k_{⊥}^{2} + M^{ 2}_{0} with M^{ 2}_{0} = (11)/(3α^{′}) , fiducial momentum k̄̂_{1} = (4)/(3√α^{′}) , and ω_{0} = (7)/(3√α^{′}) . For any normalized

factorized profile ψ̃(k) = ψ̃_{1}(k_{̂1}) ψ̃_{⊥}(|k_{⊥}|) whose longitudinal probability density |ψ̃_{1}(k̄_{̂1}+δ)|^{2} is even in δ= k_{̂1} −k̄_{̂1} with ⟨δ^{2}⟩=(1)/(2)σ_{1}^{2} and finite fourth moment ⟨δ^{4}⟩, and whose transverse profile has ⟨k_{⊥}^{2}⟩= σ_{⊥}^{2} and finite fourth moment ⟨k_{⊥}^{4}⟩ (in particular, all packets in Family A and Family B for every finite σ_{1}, σ_{⊥}> 0):

(1) Global coarse bound on the total deviation from unity:

```text
||||∫ |||| √ ( )
_{ℝ3} d^{3}k | ̃ψ(k)|^{2}(ω_{0})/(ω_{1}(k))−1 ≤ (7 33)/(484)α^{′}σ_{1}^{2}+(9)/(98)α^{′}σ_{⊥}^{2} ∀σ_{1}, σ_{⊥}> 0 . (6.9)
```

(2) Global refined quartic bound around the exact quadratic expansion:

```text
||||∫_{3} d^{3}k | ̃ψ(k)|^{2}(ω_{0})/(ω_{1}(k))−(1 −(9)/(9604)α^{′}σ_{1}^{2}−(9)/(98)α^{′}σ_{⊥}^{2})||||
^{ℝ} √ ( )
≤ (63 33)/(10648)α^{′2}⟨δ^{4}⟩+(7533)/(941192)α^{′2}σ_{1}^{2}σ_{⊥}^{2} +(243)/(19208)α^{′2}⟨k_{⊥}^{4}⟩ ∀σ_{1}, σ_{⊥}> 0 . (6.10)
```

Substituting the exact fourth moments gives the explicit non-asymptotic right-hand sides

$$
\text{Family A:}\qquad \frac{189\sqrt{33}}{42592}\alpha'^2\sigma_1^4+\frac{7533}{941192}\alpha'^2\sigma_1^2\sigma_\perp^2+\frac{243}{9604}\alpha'^2\sigma_\perp^4,\tag{6.11}
$$

$$
\text{Family B:}\qquad \frac{2835\sqrt{33}}{724064}\alpha'^2\sigma_1^4+\frac{7533}{941192}\alpha'^2\sigma_1^2\sigma_\perp^2+\frac{405}{16807}\alpha'^2\sigma_\perp^4.\tag{6.12}
$$

Proof. Set s := k_{⊥}^{2} ≥0 and define h_{s}(u) := ω_{0}(u^{2} + M^{ 2}_{0}+ s)^{−1/2}. Split

```text
(ω_{0})/(ω_{1}(k))−1 =(h_{s}(k̄_{̂1} + δ) −h_{s}(k̄_{̂1}))+(h_{s}(k̄_{̂1}) −1).
```

For the transverse term h_{s}(k̄_{̂1})−1 = (1+x)^{−1/2}−1 with x := s/ω_{0}^{2}≥0, the second derivative of (1+x)^{−1/2} is (3)/(4)(1+x)^{−5/2}∈(0,(3)/(4)] on [0, ∞), so Taylor’s theorem gives 0 ≤h_{s}(̄k̂_{1})−1+(s)/(2ω_{0}^{2})≤(3s^{2})/(8ω_{0}^{4}) globally for all s ≥0.

<!-- Source PDF page 23 -->

Integrating against |ψ̃_{⊥}|^{2} yields |⟨h_{s}(k̄_{̂1}) −1⟩|≤ (σ_{⊥}^{2})/(2ω_{0}^{2}) = (9)/(98)α^{′}σ_{⊥}^{2} and |⟨h_{s}(̄k̂_{1}) −1 +(9)/(98)α^{′}k_{⊥}^{2}⟩|≤ (3)/(8ω_{0}^{4})⟨k_{⊥}^{4}⟩=

```text
(243)/(19208)α^{′2}⟨k_{⊥}^{4}⟩.
```

For the longitudinal term, set A:=M_{0}^{2}+ s≥M^{ 2}_{0} and rescale h_{s}(u)=ω_{0}A^{−1/2}g(u/√A) with g(t):= (t^{2}+1)^{−1/2}. Direct differentiation (verify_02 Check [4]) shows sup_{t∈ℝ}|g^{′′}(t)| = 1 (attained at t = 0) and sup_{t∈ℝ}|g^{(4)}(t)|=9 (attained at t=0). Hence globally for all u∈ℝ and s≥0, |h^{′′}_{s}(u)|≤ω_{0}M^{ −}_{0}^{3} and |h^{(4)}_{s} (u)| ≤9ω_{0}M^{ −}_{0}^{5}. Because | ̃ψ_{1}(̄k̂_{1}+δ)|^{2} is even in δ, we may symmetrize (1)/(2)(h_{s}(̄k̂_{1}+δ)+h_{s}(̄k̂_{1}−δ))−h_{s}(̄k̂_{1}), whose odd derivatives vanish at δ= 0:

• By second-order Taylor remainder, |(1)/(2)(h_{s}(̄k̂_{1}+ δ) + h_{s}(̄k̂_{1}−δ)) −h_{s}(̄k̂_{1})| ≤(1)/(2)ω_{0}M^{ −}_{0}^{3}δ^{2}; integrating gives

(ω0)/(4M_{0}^{3})σ_{1}^{2}=(7√33)/(484)α^{′}σ_{1}^{2}, proving (6.9).

• By fourth-order Taylor remainder, |(1)/(2)(h_{s}(̄k̂_{1}+δ)+h_{s}(̄k̂_{1}−δ))−h_{s}(̄k̂_{1})−(1)/(2)h^{′′}_{s}(̄k̂_{1})δ^{2}| ≤(9ω0)/(24M_{0}^{5})δ^{4}=(63√33)/(10648)α^{′2}δ^{4}.

Finally, at s = 0, $\tfrac12 h_0''(\bar k_{\hat1})\langle\delta^2\rangle=\frac{3\bar k_{\hat1}^2-\omega_0^2}{4\omega_0^4}\sigma_1^2=-\frac9{9604}\alpha'\sigma_1^2$, while (∂)/(∂s)h^{′′}_{s}(̄k̂_{1}) =(3ω0)/(2)(ω_{0}^{2}−5̄k_{̂1}^{2}+s)(ω_{0}^{2}+s)^{−7/2} achieves its global maximum modulus on s≥0 at s=0 with value (7533)/(235298)α^{′2} (verify_02 Check [4]). Multiplying by (1)/(2)⟨δ^{2}⟩s =(1)/(4)σ_{1}^{2}s gives the cross term (7533)/(941192)α^{′2}σ_{1}^{2}σ_{⊥}^{2}, proving (6.10)–(6.12).

## 6.4 Main Theorem: cutoff-independent first-variation gravitational Faraday correspondence

We now state and prove the central theorem of this paper, making the three-step limit order explicit in both statement and proof.

Theorem 8 (Cutoff-independent first-variation gravitational Faraday correspondence). Consider the unpolarized two-Killing sector of four-dimensional vacuum general relativity expanded around areal radius R_{0} with dimensionless coupling ε^{2}:= α^{′}/R_{0}^{2} in the regular patch |η| ≪(1)/(4). Work in the critical Scheme C BRST quantization established self-containedly in Appendix A (Theorems A.1–A.3, corresponding to Bridge Theorems 81–82 and 101 of [27], acting verbatim on the smooth packet core 𝒟_{core} for Family A and extending to Family B in the weak sesquilinear-form and smooth-mollification 𝒲_{3}^{+} sense of Lemma A.4). Fix the shared physical record of Section 5:

• Packet class and slice domains: Any normalized radial s-wave (m_{orb}=0) incoming wavepacket ψ̃(k)=

ψ̃_{1}(k_{̂1}) ̃ψ_{⊥}(|k_{⊥}|) from Family A (5.6) (Ψ_{0} ∈𝒟_{core}) or Family B (5.7)–(5.8) ( ̃ψ_{B} ∈𝒲_{3}^{+}), centered on the positive-frequency shell (5.3) in incoming polarization |χ_{in}⟩= |+⟩_{R} ⊗|ℛ_{L}⟩, with exact slice domains (5.20), weak test vectors in 𝒟_{test}, and admissible BRST gauge parameters in 𝒲_{3}^{+} (or 𝒮(ℝ^{3})).

• Clock domain: Initial slice t=0↔t_{E} =0 (ρ(0)= (1)/(2)R_{0}^{2}) and final slice t_{1}=α^{′}ω_{0}∆τ_{0}>0↔∆t_{E} =

∆τ_{0}> 0 on the velocity-matched locus v_{ρ}^{E}= v_{ρ}^{Q}=(13√33)/(9)α^{′}.

• Detectors and regulated families: Either the orbital-inclusive detector (5.12) or the canonical Klein–

Gordon-orthogonal packet-selective detector (5.17) (with explicit momentum-space Cauchy-data kernel (5.14) and slice-centered BRST-dressed KG-orthonormal basis (5.15)–(5.16)), evaluated on any C^{1}-in-ε^{2} regulated family on (H^{1}(ℝ^{3}) × L^{2}(ℝ^{3}))⊗P_{Λ}ℱ_{mat} ⊗ℱ_{gh} matching the explicitly constructed normalizable first-order family (5.21) and (5.12)/(5.17) through O(ε^{2}) as ε^{2}→0 (in particular, the real-analytic linear realization (5.21) itself, without assuming convergence of Bridge Theorem 132’s formal polynomial-vector exponential); and on reduced Einstein (c_{G}= 0), the corresponding detectors in physical CCM unit-norm strains (4.2) on the Duhamel realization (5.24) (or any C^{1}-in-ε^{2} regulated family matching it through O(ε^{2})) under any of the five canonical zero-mode ordering prescriptions c_{E} ∈{−(1)/(3), 0, +(1)/(6), +(2)/(3), −(2)/(3)} of Table 1.

Let ℛ^{Q,}_{UR}^{(Λ)}(ε^{2}; t_{1}) and ℛ^{E,}_{UR}^{(Λ)}(ε^{2}; ∆τ_{0}; c_{E}) be the complete unprojected normalized returned Stokes pairings (5.23)–(5.25). Then the following three statements hold in strict sequential order:

(1) First variation at fixed packet, detector, clock interval, and cutoff Λ ≥ 2. Keeping ψ̃,

the detector, ∆τ_{0}, and Λ ≥ 2 fixed, the exact first derivatives at ε^{2} = 0 – retaining denominator normalization, dressed preparations, dressed slice detectors, and both initial (t=0) and final (t=t_{1})

<!-- Source PDF page 24 -->

clock slices – exist rigorously on L^{2}(ℝ^{3}) ⊗P_{Λ}ℱ_{mat} ⊗ℱ_{gh}, satisfy ℛ^{Q,}_{1}^{(Λ)}(0) = ℛ^{E,}_{1}^{(Λ)}(0; c_{E}) = 0 on the initial slice, and on the final slice t_{1}= α^{′}ω_{0}∆τ_{0} yield

$$
\begin{aligned}\mathcal R_1^{Q,(\Lambda)}(t_1)&:=\left.\frac{\partial}{\partial(\varepsilon^2)}\right|_{\varepsilon^2=0}\mathcal R_{U_R}^{Q,(\Lambda)}(\varepsilon^2;t_1)=8\Delta\tau_0\int_{\mathbb R^3}d^3k\,|\tilde\psi(\mathbf k)|^2\frac{\omega_0}{\omega_1(\mathbf k)},\\ \mathcal R_1^{E,(\Lambda)}(\Delta\tau_0;c_E)&:=\left.\frac{\partial}{\partial(\varepsilon^2)}\right|_{\varepsilon^2=0}\mathcal R_{U_R}^{E,(\Lambda)}(\varepsilon^2;\Delta\tau_0;c_E)=8\Delta\tau_0,\end{aligned}\tag{6.13}
$$

identically for both the orbital-inclusive detector (5.12) and the canonical Klein–Gordon packet-selective detector (5.17), and for all five orderings c_{E} ∈{−(1)/(3), 0, +(1)/(6), +(2)/(3), −(2)/(3)}. Outgoing d-wave (m_{orb}=±2) and radial-breathing leakage drop out of (6.13) identically.

(2) Cutoff stabilization and removal (Λ →∞ on the first-order derivative). Both sequences

ℛ^{Q,}_{1}^{(Λ)}(t_{1}) and ℛ^{E,}_{1}^{(Λ)}(∆τ_{0}; c_{E}) are strictly constant for all Λ≥2: all non-resonant oscillator levels N≠ 1, the entire twelve-dimensional 𝒱_{+}^{null} dressing, and the non-resonant/null parts of detector dressing vanish identically pointwise in k. Consequently, the continuum cutoff-removed derivatives exist trivially and commute with packet integration:

```text
ℛ^{Q}_{1}[ ̃ψ](t_{1}) :=_{Λ}lim_{→∞}ℛ^{Q,}_{1}^{(Λ)}(t_{1}) = 8∆τ_{0}∫_{ℝ3} d^{3}k | ̃ψ(k)|^{2}(ω_{0})/(ω_{1}(k)), (6.14)
ℛ^{E}_{1}[ ̃ψ_{⊥}](∆τ_{0}; c_{E}) :=_{Λ}lim_{→∞}ℛ^{E,}_{1}^{(Λ)}(∆τ_{0}; c_{E}) = 8∆τ_{0}.
```

Moreover, ℛ^{Q}_{1}[ ̃ψ](t_{1}) is strictly invariant under all admissible order-ε^{2} BRST-exact representative shifts (including centered parity-odd shifts with 𝒲_{3}^{+} or 𝒮(ℝ^{3}) gauge parameters) and Chart A ↔ Chart B diffeomorphisms, is independent of global U(1) state phases, reverses sign under clock reversal (∆q_{̂2}→ −∆q_{̂2}), negative-frequency branch choice (ω_{0} →−ω_{0}), or left-mover helicity flip (|ℛ_{L}⟩→|ℒ_{L}⟩), and under switching the detector readout calibration from R_{+} to R_{−} at fixed physical state D_{+}|χ_{in}⟩ (Theorem A.2(2); switching both preparation and detector leaves ℛ^{Q}_{1} identically unchanged) satisfies the global non-asymptotic bound

```text
||| ||| √ ( )
ℛ^{Q,D}_{1}^{−}[ ψ̃](t_{1}) −ℛ^{Q,D}_{1}^{+}[ ψ̃](t_{1}) ≤ (42 33)/(1331)|∆τ_{0}| α^{′2}⟨k_{⊥}^{4}⟩ ∀σ_{1}, σ_{⊥}> 0 . (6.15)
```

(3) Controlled narrow-packet limit (σ_{1}, σ_{⊥} → 0^{+} on the cutoff-removed derivative). Taking

the narrow-packet limit after Λ →∞ yields exact first-order gravitational Faraday correspondence between Scheme C and reduced Einstein quantization for both packet families, both detectors, and all five Einstein zero-mode orderings:

$$
\lim_{\sigma_1,\sigma_\perp\to0^+}\mathcal{R}_1^Q[\tilde{\psi}](t_1)=+8\Delta\tau_0=\mathcal{R}_1^E[\tilde{\psi}_\perp](\Delta\tau_0;c_E),\tag{6.16}
$$

with the global non-asymptotic finite-width bounds valid for every finite (σ_{1}, σ_{⊥})∈(0, ∞)^{2} (subject to ∆_{1}<k̄_{̂1} −1/√3α^{′} for Family B):

```text
||| ||| √ )
ℛ^{Q}_{1}[ ̃ψ](t_{1}) −ℛ^{E}_{1}[ ̃ψ_{⊥}](∆τ_{0}; c_{E}) ≤ 8|∆τ_{0}| (7 33)/(484)α^{′}σ_{1}^{2}+(9)/(98)α^{′}σ_{⊥}^{2} , (6.17)
```

and the exact leading finite-width expansion controlled globally by Lemma 7(2):

```text
ℛ^{Q}_{1}[ ̃ψ](t_{1}) = 8∆τ_{0}(1 −(9)/(9604)α^{′}σ_{1}^{2}−(9)/(98)α^{′}σ_{⊥}^{2})+ ℰ_{4}(σ_{1}, σ_{⊥}), (6.18)
```

where |ℰ_{4}(σ_{1}, σ_{⊥})| ≤8|∆τ_{0}|(C_{4,1} α^{′2}σ_{1}^{4}+(7533)/(941192)α^{′2}σ_{1}^{2}σ_{⊥}^{2}+C_{0,4} α^{′2}σ_{⊥}^{4}) with (C_{4,1}, C_{0,4}) = ((189√33)/(42592),(243)/(9604)) for Family A and ((2835√33)/(724064),(405)/(16807)) for Family B.

<!-- Source PDF page 25 -->

Proof. We carry out the three steps strictly in order, evaluating the orbital-inclusive and packet-selective detectors independently in Step (1).

Proof of Step (1) (Fixed packet, detector, clock interval, and cutoff Λ≥2). Fix ψ̃, the detector, t_{1} = α^{′}ω_{0}∆τ_{0} > 0, and Λ ≥ 2. On the finite-level space P_{Λ}ℱ_{mat}⊗ℱ_{gh}, the oscillator+ghost space has finite dimension d(Λ) < ∞, so exchanging finite oscillator sums with ∫_{ℝ3} d^{3}k, ∂_{t}, and ∂_{ε}2 is elementary linearity. By Proposition 5(1) and Lemma A.4, the Cauchy data obey the exact slice-domain inclusions (5.20): Ψ̂^{(Λ)}_{2} (·, t_{1}) ∈H^{1}(ℝ^{3}) ⊗P_{Λ}ℱ_{mat} ⊗ℱ_{gh} and ∂_{t}Ψ̂^{(Λ)}_{2} (·, t_{1}) ∈L^{2}(ℝ^{3}) ⊗P_{Λ}ℱ_{mat} ⊗ℱ_{gh} for both Family A (Ψ_{0} ∈𝒟_{core}) and Family B (ψ̃_{B} ∈𝒲_{3}^{+}, via Theorem A.1’s pole-free bound |k_{i}/(k_{u}+ iQ_{eﬀ}/√α^{′})| ≤ √2 on k_{̂1} > 0 together with ⟨p^{6}_{⊥}⟩_{Fam B} = (1000)/(147)σ_{⊥}^{6} < ∞). Plancherel’s theorem and Lebesgue’s dominated convergence theorem therefore rigorously justify passing between q-space and k-space and differentiating the normalized pairing (5.23) at ε^{2} = 0, where 𝒵^{(Λ)}(0; t_{1}) = 1 > 0 makes the explicit realization (5.21) real-analytic in ε^{2} on a neighborhood of 0.

Differentiating the normalized ratio (5.23) at ε^{2}= 0 by the quotient rule gives

```text
ℛ^{Q,}_{1}^{(Λ)}(t_{1}) = 𝒩_{1}^{(Λ)}(t_{1}) −𝒩_{0}(t_{1}) 𝒵_{1}^{(Λ)}(t_{1}). (6.19)
```

For the denominator normalization, 𝒵_{0}= ⟨Ψ_{0}|Ψ_{0}⟩_{KG}(t_{1}) = 1, while by Proposition 5(2)–(3), Ψ^{(Λ)}_{2,nr} and Ψ_{2,null} drop out pointwise in k, leaving the strictly conserved t_{1}-independent norm variation 𝒵_{1}^{(Λ)}(t_{1}) = 𝒵_{1}^{(Λ)}(0) = ∫d^{3}k |ψ̃(k)|^{2}(1)/(α^{′}ω1(k)^{2}) ⟨χ_{in}|K_{B}^{iso}(k_{r})|χ_{in}⟩=−∫d^{3}k |ψ̃(k)|^{2}(1+2α^{′}k_{⊥}^{2})/(3α^{′}ω1(k)^{2}) (evaluating to −(3)/(49) at k̄; note that K_{aniso}

vanishes here only after azimuthal integration over φ). On |χ_{in}⟩ of (5.1), 𝒩_{0}(t_{1})=⟨χ_{in}|U_{R}^{(0)}|χ_{in}⟩=0 for both detectors, so −𝒩_{0}(t_{1})𝒵_{1}^{(Λ)}(t_{1}) = 0.

Case (1a): Orbital-inclusive detector (5.12). Expanding the numerator first variation before projection yields

```text
𝒩_{incl}^{(Λ)}_{,1}(t_{1}) = ℬ_{𝒪0}(Ψ_{0},Ψ^{trans}_{2,sec}+ Ψ_{2,null}+ Ψ^{(Λ)}_{2,nr};t_{1})+ c.c. + ℬ_{𝒪2}(Λ)(Ψ_{0}, Ψ_{0}; t_{1}), (6.20)
```

where 𝒪_{0}= D_{+}(1_{orb} ⊗U_{R}^{(0)})R_{+}. By Proposition 5(3), the non-resonant term Ψ^{(Λ)}_{2,nr}, the twelve-dimensional 𝒱_{+}^{null} term Ψ_{2,null}, and the detector-dressing insertion ℬ_{𝒪2}(Λ)(Ψ_{0}, Ψ_{0}; t_{1}) vanish identically pointwise in k, leaving solely ℬ_{𝒪0}(Ψ_{0}, Ψ^{trans}_{2,sec}; t_{1})+c.c. Substituting (6.4) into the Wronskian (5.22) cancels the free evolution phases e^{±iω1(k)t1} and weights (2ω_{1})^{−1/2} pointwise in k, producing two pieces:

• An initial-slice (t-independent) piece from ∂_{t}(t) = 1:

$$
\int_{\mathbb R^3}d^3k\,\frac{|\tilde\psi(\mathbf k)|^2}{2\alpha'\omega_1(\mathbf k)^2}\langle\chi_{\mathrm{in}}|\{U_R^{(0)},K_B^{\mathrm{iso}}(k_r)+K_{\mathrm{aniso}}(k_r,\varphi)\}|\chi_{\mathrm{in}}\rangle.
$$

Pointwise in k, ⟨χ_{in}|{U_{R}^{(0)}, K_{B}^{iso}}|χ_{in}⟩ = 0 (since {U_{R}^{(0)},Ŝ_{R}} = 0 and ⟨U_{R}^{(0)}⟩_{0} = 0), whereas ⟨χ_{in}|{U_{R}^{(0)}, K_{aniso}(k_{r}, φ)}|χ_{in}⟩ = (2)/(3)α^{′}k_{r}^{2}sin(2φ) ≠ 0 pointwise and vanishes only upon azimuthal integration ∫^{ 2}_{0}^{π}sin(2φ) dφ = 0. In particular, ℛ^{Q,}_{1,incl}^{(Λ)}(0) = 0.

• The t_{1}-linear Faraday piece from ∂_{t}(e^{−iω1t}) = −iω_{1}e^{−iω1t}:

$$
\mathcal R_{1,\mathrm{incl}}^{Q,(\Lambda)}(t_1)=i\int_{\mathbb R^3}d^3k\,\frac{t_1}{\alpha'\omega_1(\mathbf k)}|\tilde\psi(\mathbf k)|^2\langle\chi_{\mathrm{in}}|[K_B^{\mathrm{iso}}(k_r)+K_{\mathrm{aniso}}(k_r,\varphi),U_R^{(0)}]|\chi_{\mathrm{in}}\rangle.
$$

Pointwise in k, L_{+×}ψ̃= 0, [I_{4}, U_{R}^{(0)}] = 0 eliminates both −(1)/(3)I_{4} and the radial-breathing term −(2)/(3)α^{′}k_{r}^{2}I_{4}, and i⟨χ_{in}|[K_{aniso}, U_{R}^{(0)}]|χ_{in}⟩ = 0 (since [Q_{R}, U_{R}] = −2iŜ_{R} and ⟨Ŝ_{R}⟩_{0} = 0; on a general polarization with ⟨Ŝ_{R}⟩_{0} ≠ 0, this piece equals (2)/(3)α^{′}k_{r}^{2}cos(2φ)⟨Ŝ_{R}⟩_{0} and vanishes only after azimuthal integration). Only −4Ŝ_{R}Ŝ_{L} survives, giving i[−4Ŝ_{R}Ŝ_{L}, U_{R}^{(0)}]=+8Q_{R} ̂S_{L} and ⟨χ_{in}|8Q_{R} ̂S_{L}|χ_{in}⟩=+8. Substituting t_{1}/(α^{′}ω_{1}(k)) = ∆τ_{0} ω_{0}/ω_{1}(k) yields the Scheme C half of (6.13).

Case (1b): Independent derivation for the canonical Klein–Gordon packet-selective detector (5.17). Evaluate 𝒩_{sel}^{(Λ)}(ε^{2}; t_{1})=̃c^{(Λ)}_{sel}(Ψ^{(Λ)}; t_{1})^{†}U^{ (0)}_{R} ̃c_{sel}^{(Λ)}(Ψ^{(Λ)}; t_{1}) in (5.18) directly from the nonlocal Cauchy-data momentum-space kernel (5.14) and the slice-centered KG-orthonormalized basis Φ̃^{(Λ)}_{b,slice}(ε^{2}; t_{1}) of (5.15)–

(5.16), without reusing Case (1a). Expanding the ℂ^{4} projected amplitude ̃c^{(Λ)}_{sel} = c^{(0)}_{sel}+ ε^{2}̃c^{(2)}_{sel}+ o(ε^{2}):

<!-- Source PDF page 26 -->

(i) Zeroth order: Substituting Ψ̂_{0}(k^{′}, t_{1})=ϕ_{free}(k^{′}, t_{1})D_{+}(k^{′})|χ_{in}⟩ and ∂_{t}Ψ̂_{0} =−iω_{1}(k^{′})Ψ̂_{0} into the KG overlap with Φ_{b,free}(k^{′}, t_{1}) cancels the free phases e^{+iω1(k′)t1}e^{−iω1(k′)t1} = 1 and frequency weights (2ω_{1}(k^{′}))^{−1}(2ω_{1}(k^{′})) = 1 pointwise in k^{′}, giving c^{(0)}_{sel}(t_{1}) =( ∫d^{3}k^{′}|ψ̃(k^{′})|^{2})|χ_{in}⟩= |χ_{in}⟩.

(ii) Order-ε^{2} amplitude: Writing out all four contributions to ̃c^{(2)}_{sel}(t_{1})_{b}= ⟨Φ̃^{(Λ)}_{b,slice}|Ψ^{(Λ)}⟩_{KG}||_{ε2}:

• State non-resonant and null terms ⟨Φ_{b,free}|Ψ^{(Λ)}_{2,nr}+ Ψ_{2,null}⟩_{KG}: vanish identically pointwise in k^{′} by Proposition 5(3).

• Detector non-resonant and null dressing ⟨Φ^{(Λ)}_{b,nr}+ Φ_{b,null}|Ψ_{0}⟩_{KG}: vanish identically pointwise in k^{′} by Proposition 5(3).

• State secular term ⟨Φ_{b,free}|Ψ^{trans}_{2,sec}⟩_{KG}: at t = t_{1}, Ψ̂^{trans}_{2,sec} = −(it1)/(α^{′}ω1)D_{+}K_{B}^{(1,1)}(ϕ_{free}|χ_{in}⟩) and ∂_{t}Ψ̂^{trans}_{2,sec} =

(−(i)/(α^{′}ω1) − (t1)/(α^{′}) )D_{+}K_{B}^{(1,1)}(ϕ_{free}|χ_{in}⟩). Applying the row kernel ϕ^{∗}_{free}(k^{′}, t_{1})(ω_{1}(k^{′})Ψ̂+i∂_{t}Ψ̂) cancels

e^{±iω1(k′)t1} pointwise in k^{′} and yields ∫d^{3}k^{′}ψ̃^{∗}(k^{′})((1)/(2α^{′}ω1(k^{′})^{2})−(it1)/(α^{′}ω1(k^{′})))K_{B}^{(1,1)}(k^{′})( ̃ψ(k^{′})|χ_{in}⟩).

• Slice-centered detector derivative and KG-orthonormalization: At t = t_{1}, Φ̂^{(2)}_{b,sec}(t_{1}; t_{1}) = 0

while ∂_{t}Φ̂^{(2)}_{b,sec}(t_{1}; t_{1}) = −(i)/(α^{′}ω1(k^{′}))D_{+}(k^{′})K_{B}^{(1,1)}(ϕ_{free}|e_{b}⟩), contributing i( − (∂_{t}Φ̂^{(2)}_{b,sec})^{†} ̂Ψ_{0}) =

+(1)/(2α^{′}ω1(k^{′})^{2}) | ̃ψ(k^{′})|^{2}⟨e_{b}|K_{B}^{(1,1)}(k^{′})|χ_{in}⟩ to the integrand. Meanwhile, the KG-orthonormalization shift

−(1)/(2)∑_{c}(M_{G})_{cb}Φ_{c,free}(t_{1}) in (5.16) contributes −(1)/(2)(M_{G}|χ_{in}⟩)_{b}= −(1)/(2)∫d^{3}k^{′}(|ψ̃(k^{′})|^{2})/(α^{′}ω1(k^{′})^{2}) ⟨e_{b}|K_{B}^{iso}(k_{r}^{′})|χ_{in}⟩.

Notice the exact distinction between pointwise and integrated cancellations in ̃c^{(2)}_{sel}(t_{1}): the K_{aniso}(k_{r}^{′}, φ^{′}) terms in the integrand are nonzero pointwise in k^{′} (for example, the t_{1}-independent anticommutator evaluates pointwise to ⟨χ_{in}|{U_{R}^{(0)}, K_{aniso}}|χ_{in}⟩= (2)/(3)α^{′}k_{r}^{′2}sin(2φ^{′})≠0) and vanish only after azimuthal integration ∫^{ 2}_{0}^{π}e^{±2iφ′}dφ^{′}=0 inside the nonlocal kernel (5.14). After azimuthal integration, the slice-derivative term +(1)/(2)M_{G}|χ_{in}⟩ cancels identically against the orthonormalization term −(1)/(2)M_{G}|χ_{in}⟩, leaving

$$
\widetilde{\mathbf c}_{\mathrm{sel}}^{(2)}(t_1)=\int_{\mathbb R^3}d^3k'\,|\tilde\psi(\mathbf k')|^2\left(\frac1{2\alpha'\omega_1(\mathbf k')^2}-\frac{it_1}{\alpha'\omega_1(\mathbf k')}\right)K_B^{\mathrm{iso}}(k_r')|\chi_{\mathrm{in}}\rangle.\tag{6.21}
$$

(iii) Pairing evaluation and why both detectors agree identically: Substituting c^{(0)}_{sel} =|χ_{in}⟩ and (6.21) into

𝒩_{sel}^{(Λ)}_{,1}(t_{1}) = c^{(0)}_{sel}^{†}U^{ (0)}_{R} ̃c_{sel}^{(2)}(t_{1}) + c.c. yields

```text
𝒩_{sel}^{(Λ)}_{,1}(t_{1}) =∫_{ℝ3} d^{3}k^{′} | ̃ψ(k^{′})|^{2}[(1)/(2α^{′}ω_{1}(k^{′})^{2}) ⟨χ_{in}|{U_{R}^{(0)}, K_{B}^{iso}(k_{r}^{′})}|χ_{in}]⟩
+(it_{1})/(α^{′}ω_{1}(k^{′}))⟨χ_{in}|[K_{B}^{iso}(k_{r}^{′}),U^{ (0)}_{R} ]|χ_{in}⟩ . (6.22)
```

On |χ_{in}⟩, the first bracket vanishes pointwise in k^{′} and the second equals +8t_{1}/(α^{′}ω_{1}(k^{′})) = +8∆τ_{0} ω_{0}/ω_{1}(k^{′}), giving ℛ_{1}^{Q,}_{,sel}^{KG,(Λ)}(t_{1})=8∆τ_{0}∫d^{3}k^{′}|ψ̃(k^{′})|^{2}(ω0)/(ω1(k^{′})) ≡ℛ_{1}^{Q,}_{,incl}^{(Λ)}(t_{1}) identically for every finite width (σ_{1}, σ_{⊥}) and every cutoff Λ ≥2. Conceptually, exact equality holds (even for arbitrary elliptic incoming polarizations |χ⟩ with ⟨U_{R}^{(0)}⟩_{0}≠ 0, where −𝒩_{0}𝒵_{1} cancels the radial-breathing isotropic offset after k^{′}-integration, verified in verify_01 Check [4]) because Π^{KG}_{free}(t_{1}) is Klein–Gordon self-adjoint, fixes Ψ_{0}(t_{1}), commutes with D_{+}U_{R}^{(0)}R_{+}, and satisfies (G^{pkt}_{Q} )^{1/2}U^{ (0)}_{R} (G^{pkt}_{Q} )^{1/2}=(1)/(2){G^{pkt}_{Q} , U^{ (0)}_{R} } + O(ε^{4}): consequently, the difference between the orbital-inclusive and packet-selective operators annihilates Ψ_{0}(t_{1}) and enters only at O(ε^{4}).

Independently, on the reduced Einstein side (5.25), differentiating the normalized expectation of 𝒪^{E} under the regulated Hamiltonian H_{E}^{(0)}+ ε^{2}P_{Λ}H_{E}^{(2)}P_{Λ} gives ℛ^{E,}_{1}^{(Λ)}(∆τ_{0}; c_{E})=i∆τ_{0}⟨Ψ^{(0)}_{E} |[P_{Λ}H_{E}^{(2)}P_{Λ}, 𝒪^{E}]|Ψ^{(0)}_{E} ⟩_{E}. Because [P_{(1,1)}, 𝒪^{E}] = 0, every N≠ 1 level drops out identically; inserting (4.6) cancels the scalar ordering term ε^{2}(c_{E}+(1)/(3))I_{4} inside the commutator for all five values of c_{E}, and azimuthal orthogonality eliminates K_{aniso} (while Π^{E}_{free}(∆t_{E})Ψ^{(0)}_{E} (∆t_{E}) = Ψ_{E}^{(0)}(∆t_{E}) makes both Einstein detectors agree identically at first order), yielding ℛ^{E,}_{1}^{(Λ)}(∆τ_{0}; c_{E}) = +8∆τ_{0}∫d^{2}k_{⊥}|ψ̃_{⊥}(k_{⊥})|^{2}= +8∆τ_{0} (verify_03).

<!-- Source PDF page 27 -->

Proof of Step (2) (Cutoff removal Λ →∞ on the first-order derivative). Inside the surviving level- (1, 1) matrix element ⟨Φ_{(1,1)}|K_{Λ}|Ψ_{(1,1)}⟩, normal ordering of nonzero oscillator modes forces all modes |r| ≥2 to annihilate either the bra or the ket. Therefore ℛ^{Q,}_{1}^{(Λ)}(t_{1}) and ℛ^{E,}_{1}^{(Λ)}(∆τ_{0}; c_{E}) are constant sequences for all Λ ≥2, so the limits (6.14) exist trivially and commute with ∫d^{3}k without requiring Ψ^{(Λ)}_{2,nr} to converge in the auxiliary Krein/Fock norm.

Here the exact role of every Scheme C result from Appendix A is transparent: Theorem A.3 (Bridge

Theorem 101 of [27]), proved on the smooth packet core 𝒟_{core} for Family A and extended to Family B in the weak sesquilinear-form and smooth-mollification 𝒲_{3}^{+} sense by Lemma A.4, enters in exactly two places – (i) guaranteeing untruncated level-by-level constraint closure P_{(NR,NL)}R_{m} =P_{(NR,NL)}R̃_{m} =0 strongly in L^{2}(ℝ^{3}) so that Proposition 5(1) holds without cutoff artifacts, and (ii) supplying Chart A ↔ Chart B inner covariance (K_{A}−K_{B} =−[H_{0}−2, iG_{ξ}] with G^{†}_{ξ} =G_{ξ}, verified across all 16L^{2} Gaussian entries in verify_01 and extended continuously to 𝒲_{3}^{+} by Lemma A.4); Theorems A.1–A.2 (Bridge Theorems 81– 82 of [27]) supply the pole-free isometric D_{+}(k) representation (guaranteeing H^{1}× L^{2} normalizability of Ψ^{(Λ)}_{2} and exact 𝒱_{+}^{null} decoupling) together with the D_{+} ↔D_{−} unitary U_{k} =e^{iθ(k)}P_{‖}(k̂_{⊥}) + P_{⊥}(k̂_{⊥}) with

tan(θ(k))/(2)=(α^{′}k_{⊥}^{2})/(2√2 Qeff√α^{′}ω1(k)); and Bridge Theorem 132 is not required (differentiability at fixed Λ ≥2 having

been established directly from (5.21)). Invariance of ℛ^{Q}_{1} under admissible BRST-exact shifts (with 𝒲_{3}^{+} or 𝒮(ℝ^{3}) gauge parameters) follows from Proposition 3(3), (5.17)–(5.18), and Lemma A.4(4); orientation and helicity sign flips follow directly from t_{1} →−t_{1}, ω_{0} →−ω_{0}, and ⟨Ŝ_{L}⟩_{0} →−⟨Ŝ_{L}⟩_{0}. Finally, holding the physical state fixed at D_{+}|χ_{in}⟩ and switching the detector readout to D_{−}U_{R}^{(0)}R_{−} conjugates U^{ (0)}_{R} by U_{k}, whose azimuthal average gives ∫^{ 2}_{0}^{π}(dφ)/(2π)U^{ †}_{k}U_{R}U_{k} =cos^{2}((θ(k))/(2))U_{R} =(1 −sin^{2}((θ(k))/(2)))U_{R} (verify_01). Using

sin^{2}((θ)/(2)) ≤tan^{2}((θ)/(2)) =(3α^{′}k_{⊥}^{4})/(44 ω1(k)^{2}) and ω_{1}(k) ≥M_{0}=√11/(3α^{′}) yields

```text
|||ℛ^{Q,D}_{1}^{−}[ ψ̃](t_{1}) −ℛ^{Q,D}_{1}^{+}[ ψ̃](t_{1})||| = 8|∆τ_{0}|∫_{3} d^{3}k | ̃ψ(k)|^{2}_{ω}^{ω}_{(}^{0}_{k) }sin^{2}((θ(k))/(2))
^{ℝ1}√
≤8|∆τ_{0}|(ω_{0})/(M_{0}^{3})(3α^{′})/(44)⟨k_{⊥}^{4}⟩=(42 33)/(1331)|∆τ_{0}| α^{′2}⟨k_{⊥}^{4}⟩,
```

proving the global non-asymptotic bound (6.15). (Switching both preparation and detector from D_{+} to D_{−} leaves K_{B}^{(1,1)} and ℛ^{Q}_{1} identically unchanged because ⟨v_{−1}|v_{−1}⟩= 0.)

Proof of Step (3) (Controlled narrow-packet limit on the cutoff-removed derivative). Apply Lemma 7 directly to the cutoff-removed Scheme C coefficient ℛ^{Q}_{1}[ ̃ψ](t_{1}) = 8∆τ_{0}⟨ω_{0}/ω_{1}(k)⟩_{ψ}̃ in (6.14). Inequalities (6.9) and (6.10)–(6.12) immediately yield (6.17) and (6.18) for every finite (σ_{1}, σ_{⊥})∈(0, ∞)^{2}. Sending σ_{1}, σ_{⊥}→0^{+} drives the right-hand side of (6.17) to zero, establishing (6.16).

Remark 6.1 (Contrast with a naive raw-field L^{2}(ℝ^{3}) spatial projector). The exact finite-width agreement ℛ^{Q,}_{1,sel}^{KG}[ ̃ψ](t_{1}) ≡ℛ_{1}^{Q}_{,incl}[ ̃ψ](t_{1}) in Theorem 8 relies crucially on formulating the packet-selective detector via the canonical Klein–Gordon-orthogonal Cauchy-data projector (5.14)–(5.17). If one instead inserts the naive raw-field L^{2}(ℝ^{3}) spatial kernel Π^{L}_{free}^{2} (t_{1}) of (5.19) directly into the single-field Wronskian (5.22), then because Π^{L}_{free}^{2} (t_{1}) fails to commute with ω_{1}(k), it is not a Klein–Gordon projector: even on the free packet Ψ_{0}, its identity pairing exceeds unity by strict Cauchy–Schwarz, ℬ_{ΠLfree}2_{⊗I4}(Ψ_{0}, Ψ_{0}; t_{1})=⟨ω_{1}^{1/2}⟩_{ψ}̃⟨ω_{1}^{−1/2}⟩_{ψ}̃ >1, whenever ω_{1}(k) varies across the packet. Direct evaluation (verified symbolically in verify_01 Check [4] and numerically on a finite-width Gaussian packet in verify_04 Check [4]) produces a strictly different finite-width first-order coefficient:

```text
ℛ^{Q,L}_{1,sel}^{2}[ ̃ψ](t_{1}) = 4∆τ_{0} ω_{0}(⟨ω_{1}^{−1/2}⟩^{2}_{ψ}̃+ ⟨ω_{1}^{1/2}⟩_{ψ}̃⟨ω_{1}^{−3/2}⟩_{ψ}̃)= ℛ^{Q}_{1,incl}[ ̃ψ](t_{1}) +_{2401 }^{144} ∆τ_{0} α^{′}σ_{1}^{2}+ O(σ^{4}). (6.23)
```

Thus the two packet-selective prescriptions differ at finite packet width (already at O(α^{′}σ_{1}^{2}) because ∂_{k̂1}ω_{1}(k̄)=k̄_{̂1}/ω_{0}= (4)/(7)_{} ≠0), yet both converge to the exact same controlled narrow-packet limit +8∆τ_{0} as σ_{1}, σ_{⊥}→0^{+} since ⟨ω_{1}^{p}⟩_{ψ}̃→ω_{0}^{p} for every p ∈ℝ.

<!-- Source PDF page 28 -->

Remark 6.2 (Operational scope and absence of a growing-cutoff finite-coupling remainder bound). Theorem 8 proves an exact, cutoff-independent correspondence for the first-order variation with respect to ε^{2} at ε^{2} = 0, followed by Λ →∞, followed by σ_{1}, σ_{⊥} → 0^{+}. It does not assert that ε^{2}Λ^{2} ≪ 1 yields a uniform bound on the full finite-coupling remainder ℛ^{Q,}_{UR}^{(Λ)}(ε^{2}; t_{1}) −8ε^{2}∆τ_{0} as Λ grows with ε→0: controlling the full O(ε^{4}) remainder with explicit Λ-dependence requires bounding the entire four-graviton UV sector K(I−P_{(1,1)})P_{Λ}K (Section 9). Operationally, the orbital-inclusive detector certifies that the total right-moving linear polarization plane, integrated over all outgoing orbital harmonics, undergoes a phase-independent first-order Faraday rotation rate dθ_{F} /d(ε^{2}) = 4∆τ_{0} (with ⟨U_{R}⟩= sin(2θ_{F} )), without certifying that the outgoing packet remains pure s-wave (Proposition 6(2) shows genuine d-wave leakage). The canonical Klein–Gordon packet-selective detector additionally projects onto the slice-dressed incoming s-wave and agrees identically with the orbital-inclusive detector on the entire first variation.
