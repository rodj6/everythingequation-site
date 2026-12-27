<!-- Source PDF page 66 -->

## 8.4 Measurement Back-Action Under Accumulated Control Noise: Classical-Confusion Equivalence, Certified Lüders Separation, and the Uniform Θ(ε) Law

Sections 8.2–8.3 analyzed accumulated control depolarization p under rank-one measure-and-prepare (reset) readouts, where every suffix after the first readout collapses to a scalar. We now answer the deeper structural question: can measurement back-action recover positivity-certification power lost to accumulated control noise, even when the competing instruments have the exact same control alphabet, control depolarization p, branch weights, and one-step POVM?

Fix d≥2, the computational-basis projectors P_{j} =|e_{j}⟩⟨e_{j}| (j =1, . . . , d), a finite unitary control alphabet 𝒰 with operators {V_{u}}_{u∈𝒰} ⊂U(d), positive branch weights {p_{u}}_{u∈𝒰} and q> 0 obeying ∑_{u∈𝒰}p_{u} + q= 1, per-control depolarization p ∈[0, 1], and readout blur η∈[0, 1]. Set

```text
α := 1 −(d −1)/(d)η, β := (η)/(d), F_{j} := (1 −η)P_{j}+(η)/(d)I_{d} = αP_{j}+ β(I_{d} −P_{j}),
```

so that α>β≥0 for all 0≤η<1 (with β>0 for 0<η<1, and α=β= (1)/(d) at η=1). We compare three trace-preserving CP instruments on M_{d}(ℂ) sharing the exact same depolarized control branches

```text
Φ_{u}^{(p)}(ρ) := p_{u}[(1 −p)V_{u}ρV_{u}^{∗}+ ptr(ρ)(I_{d})/(d)], Φ^{(}_{u}^{p)†}(E) = p_{u} 𝒟_{p}(V_{u}^{∗}EV_{u}) (u ∈𝒰),(8.32)
```

and the exact same one-step readout POVM {qF_{j}}^{d}_{j=1} (Φ_{m}^{†}_{j}(I_{d}) = qF_{j}), differing solely in their post-measurement update on ℳ = {m_{1}, . . . , m_{d}}:

$$
\begin{aligned}(\text{Reset})\quad\mathcal{I}_{p,\eta}^{\mathrm{reset}}:\quad &\Phi_{m_j}^{(\eta),\mathrm{reset}}(\rho):=q\operatorname{tr}(\rho F_j)\,\omega_j, & \Phi_{m_j}^{(\eta),\mathrm{reset}\,\dagger}(E)&=q\operatorname{tr}(\omega_j E)\,F_j,\\(\text{Confusion})\quad\mathcal{I}_{p,\eta}^{\mathrm{conf}}:\quad &\Phi_{m_j}^{(\eta),\mathrm{conf}}(\rho):=q\alpha P_j\rho P_j+q\beta\sum_{l\ne j}P_l\rho P_l, & \Phi_{m_j}^{(\eta),\mathrm{conf}\,\dagger}(E)&=q\alpha P_j E P_j+q\beta\sum_{l\ne j}P_l E P_l,\\(\text{Lüders})\quad\mathcal{I}_{p,\eta}^{\mathrm{Lud}}:\quad &\Psi_{m_j}^{(\eta)}(\rho):=q F_j^{1/2}\rho F_j^{1/2}, & \Psi_{m_j}^{(\eta)\dagger}(E)&=q F_j^{1/2}E F_j^{1/2},\end{aligned}\tag{8.33}
$$

where ω_{j} ∈𝒟(ℂ^{d}) are fixed reset states (e.g. ω_{j} = P_{j}) and F_{j}^{1/2} = √α P_{j} +√β(I_{d}−P_{j}). Throughout, we enforce our sequential word-order convention (7.1): for any finite word w = b_{1}b_{2} · · · b_{L} ∈ (𝒰∪ℳ)^{L} (b_{1} applied first, b_{L} last), Φ_{w} = Φ_{bL}∘· · · ∘Φ_{b1} and E_{w} = Φ^{†}_{w}(I_{d}) = (Φ^{†}_{b1} ∘· · ·∘Φ_{b}^{†}_{L})(I_{d}), with E_{ε} = I_{d}. At η = 0 (sharp projective readout, α = 1, β = 0),

Φ^{(0)}_{mj}^{,conf} = Ψ_{m}^{(0)}_{j} = qP_{j}(·)P_{j} identically; matching Φ^{(0)}_{mj}^{,reset} as a CP map additionally requires ω_{j}= P_{j} for all j, whereas for arbitrary reset states ω_{j}∈𝒟(ℂ^{d}) all three instruments still share the exact same closed word-effect cone (Theorem 8.12(a)).

We first prove that classical readout confusion completely eliminates readout blur η∈[0, 1) from the closed word-effect cone at every control noise level p, yet can never exceed the sharp-readout cone at the same p.

Theorem 8.11 (Exact Classical-Confusion Cone Equivalence and Operational Consequences). Let 𝒰 be any finite unitary control alphabet on ℂ^{d} (d ≥2) and let p ∈[0, 1].

(a) Exact closed-cone identity (0≤ η < 1) and strict non-closedness: For every 0≤ η < 1,

the closed word-effect cone of ℐ_{p,η}^{conf} coincides identically with that of the sharp-readout instrument ℐ_{p,}^{reset}_{0} at the same control noise p:

```text
\overline{C_{eff}} (ℐ_{p,η}^{conf}) = \overline{C_{eff}} (ℐ_{p,}^{reset}_{0} ). (8.34)
```

Specifically, the pre-closure inclusion C_{eﬀ}(ℐ_{p,η}^{conf})⊆C_{eﬀ}(ℐ_{p,}^{reset}_{0} ) holds for all (p, η)∈[0, 1]^{2} (with equality at η= 0); whenever 0 < η< 1, every finite word effect E_{w}^{conf} is strictly positive

<!-- Source PDF page 67 -->

definite (so there are no zero effects and C_{eﬀ}(ℐ_{p,η}^{conf}) ⊊\overline{C_{eff}} (ℐ_{p,η}^{conf}) strictly because rank-one projectors P_{j} arise only in closure, whereas C_{eﬀ}(ℐ_{p,}^{reset}_{0} ) is already closed for 0<p≤1). At the endpoint p = 1 (0 ≤ η < 1), both closed cones equal cone{P_{1}, . . . , P_{d}}; at η = 1 (p ∈[0, 1]), (8.34) breaks down to \overline{C_{eff}} (ℐ_{p,}^{conf}_{1} ) = ℝ_{≥0}I_{d}.

(b) Exact survival, threshold, and uniform noise-law equivalence: For every 0 ≤ η < 1 and

```text
p ∈[0, 1],
W(ℐ_{p,η}^{conf}) = W(ℐ_{p,}^{reset}_{0} ), K̃_{q}^{rec}(ℐ_{p,η}^{conf}) =K̃_{q}^{rec}(ℐ_{p,}^{reset}_{0} ), K_{q}^{rec}(ℐ_{p,η}^{conf}) = K_{q}^{rec}(ℐ_{p,}^{reset}_{0} ).
```

Consequently, when G = ⟨V_{u}^{∗}⟩ acts transitively on 𝒫_{1}(ℂ^{d}): (i) every trace-one σ ∈ Herm(ℂ^{d}) with µ_{0}(σ)≥0>λ_{min}(σ) has the exact η-independent threshold p^{conf}_{∗} (σ; η)= p^{reset}_{∗} (σ; 0) ∈(0, 1) (at p = p_{∗} with 0 < η< 1, every finite word gives tr(σE_{w}^{conf}) > 0 strictly while inf_{w} tr(σÊ_{w}^{conf})=0); (ii) every σ with µ_{0}(σ)<0 is detected for all p∈[0, 1]; and (iii) the uniform control-noise tolerance is completely independent of readout blur:

```text
p^{conf}_{crit}(ε; η) = p^{reset}_{crit} (ε; 0) ∀ε > 0, ∀η∈[0, 1), (8.35)
```

so our symmetric Gaussian-rational SU(4) (A = 10) and Sp(2) (A = 8) classical-confusion instruments obey the sharp η-free law p^{conf}_{crit}(ε; η) ≍ (ε)/(log(1/ε)) throughout 0 ≤η< 1.

(c) Explicit finite detecting words: Suppose tr(σÊ_{u,j}^{(p,0)}) = −δ < 0 for a sharp-readout pair

(u, j) ∈𝒰^{n}× {1, . . . , d}. Then for 0 < η< 1 (r:= β/α = (η)/(d−(d−1)η) ∈(0, 1)), the legal finite

word w_{k}:= u m^{k}_{j} (total length L = n + k, control count n) has exact unnormalized weight tr(E_{w}^{conf}_{k} ) = (∏_{i}^{n}_{=1}p_{ui}) q^{k}(α^{k} + (d −1)β^{k}) and normalized pairing

```text
tr(σÊ_{um}^{conf}_{kj}) = (r^{k} −(1 −r^{k}) δ)/(1 + (d −1)r^{k}), (8.36)
```

which is strictly negative for every integer k > (log(1+1/δ))/(log(α/β)). In particular, on ℐ_{p,η}^{sym,SU(4)}

at p = (1)/(4) and η = (3)/(4) (strictly above the reset readout ceiling η = (2)/(3) where ℐ_{0}^{reset}_{,3/4} fails to

detect σ_{EW} even at p=0), δ= (5,993)/(40,000) gives k>2.4052, so A_{Z}em^{2}_{01} (L=4, n=2) yields

+(3,007)/(76,000) > 0, while A_{Z}em^{3}_{01} (L = 5, n = 2) detects σ_{EW} with exact normalized pairing

−(203,447)/(4,240,000) ≈−0.047983 and unnormalized weight tr E_{w} = (38,637)/(9,039,207,968) ≈ 4.274×10^{−6} (verify_07 [7.1]).

Proof. (a) Direction 1 (C_{eﬀ}(ℐ_{p,η}^{conf})⊆C_{eﬀ}(ℐ_{p,}^{reset}_{0} )): Let w∈(𝒰∪ℳ)^{∗}. If w=u_{1} · · · u_{n}∈𝒰^{∗} is

a pure-control word (including w = ε), then Φ^{(}_{u}^{p)†}(I_{d}) = p_{u}I_{d} gives E_{w}^{conf} = (∏^{n}_{i=1}p_{ui})I_{d} =

E_{w}^{(p,0),reset} ∈ C_{eﬀ}(ℐ_{p,}^{reset}_{0} ). If w contains a measurement, decompose w uniquely at its first measurement as w = u m_{j} w^{′} (u ∈𝒰^{n}, m_{j} ∈ℳ, w^{′} ∈ (𝒰 ∪ℳ)^{∗}). By complete positivity,

$$
\begin{gathered}E_{w'}^{\mathrm{conf}}\in\mathrm{Herm}_+(\mathbb C^d),\ \text{so}\\\Phi_{m_j}^{(\eta),\mathrm{conf}\,\dagger}(E_{w'}^{\mathrm{conf}})=q\alpha\,P_jE_{w'}^{\mathrm{conf}}P_j+q\beta\sum_{l\ne j}P_lE_{w'}^{\mathrm{conf}}P_l=\sum_{l=1}^dc_lP_l,\end{gathered}
$$

with c_{j} :=qα⟨e_{j}|E_{w}^{conf}_{′} |e_{j}⟩≥0 and c_{l} :=qβ⟨e_{l}|E_{w}^{conf}_{′} |e_{l}⟩≥0 (l≠j). Applying the linear map

Φ_{u}^{(p)†} and using E_{um}^{(p,0)}_{l}^{,reset}= q Φ_{u}^{(p)†}(P_{l}) (q> 0) yields

```text
∑d
E_{w}^{conf} = (c_{l})/(q)E_{um}^{(p,0)}_{l}^{,reset} ∈ C_{eﬀ}(ℐ_{p,}^{reset}_{0} ). (8.37)
l=1
```

<!-- Source PDF page 68 -->

This covers zero effects seamlessly (c_{l}= 0 contributes 0 ∈C_{eﬀ}) and holds for all (p, η) ∈[0, 1]^{2}; taking conic hulls and closures gives \overline{C_{eff}} (ℐ_{p,η}^{conf}) ⊆\overline{C_{eff}} (ℐ_{p,}^{reset}_{0} ).

Direction 2 (\overline{C_{eff}} (ℐ_{p,}^{reset}_{0} )⊆\overline{C_{eff}} (ℐ_{p,η}^{conf}) for 0≤η<1): Every pure-control word coincides in both instruments. By Lemma 8.4(a) at η= 0, every measurement-containing word w= um_{j}w^{′}

of ℐ_{p,}^{reset}_{0} satisfies E_{w}^{(p,0),reset}= c^{′}_{w}Φ_{u}^{(p)†}(P_{j}) with c^{′}_{w}= qtr(ω_{j}E_{w}^{(p,}_{′}^{0),reset}) ≥0 (if c^{′}_{w}= 0, 0 ∈\overline{C_{eff}} trivially). Since 0≤η<1 implies α>β≥0 and r:=β/α∈[0, 1), induction on k≥1 using P_{a}P_{b}= δ_{ab}P_{a} gives $\Phi_{m_j^k}^{(\eta),\mathrm{conf}\,\dagger}(I_d)=q^k(\alpha^kP_j+\beta^k(I_d-P_j))$. Applying the fixed linear map Φ^{(}_{u}^{p)†}

and dividing by (qα)^{k}> 0 yields

```text
(1)/((qα)^{k}) E_{um}^{conf}_{kj} = Φ^{(}_{u}^{p)†}(P_{j}+ r^{k}(I_{d} −P_{j})) −−−→^{k→∞} Φ^{(}_{u}^{p)†}(P_{j}), (8.38)
```

so Φ^{(}_{u}^{p)†}(P_{j}) ∈ \overline{C_{eff}} (ℐ_{p,η}^{conf}) for all (u, j). Taking nonnegative combinations and closures establishes (8.34).

Non-closedness and endpoints: When 0 < η< 1, both Φ^{(}_{u}^{p)†} and Φ^{(}_{m}^{η}_{j}^{),conf †} (α, β> 0) preserve

strict positive definiteness (E >0⇒Φ^{†}_{b}(E)>0); since E_{ε} =I_{d} >0, induction on |w| shows every E_{w}^{conf} >0 (no zero effects), so every nonzero element of C_{eﬀ}(ℐ_{p,η}^{conf}) has rank d. Because P_{j}∈\overline{C_{eff}} (ℐ_{p,η}^{conf}) has rank 1, C_{eﬀ}(ℐ_{p,η}^{conf}) ⊊\overline{C_{eff}} (ℐ_{p,η}^{conf}) strictly. (By contrast, for 0 < p ≤1, ℰ_{p,0} is compact in the trace-one hyperplane by Lemma 8.4(b), so conv(ℰ_{p,0}) is compact excluding 0 and C_{eﬀ}(ℐ_{p,}^{reset}_{0} ) = cone(ℰ_{p,0}) is already closed.) At p = 1 (0 ≤η< 1), every |u| ≥1 yields a multiple of I_{d} =∑_{j}P_{j}, while |u|=0 generates cone{P_{1}, . . . , P_{d}} in closure. At η =1, α=β = (1)/(d), so

Φ^{(1)}_{mj}^{,conf †}(I_{d}) = (q)/(d)I_{d} and induction gives E_{w}^{conf}∈ℝ_{>0}I_{d} for all w.

(b) Because W =span(C_{eﬀ})=span(\overline{C_{eff}} ) in finite dimensions and K̃_{q}^{rec} =(\overline{C_{eff}} )^{∗}∩{tr=

1}, (8.34) immediately equates W, N =W^{⊥}, K̃_{q}^{rec}, K_{q}^{rec}, p^{conf}_{∗} (σ; η)=p^{reset}_{∗} (σ; 0), and (8.35). At p = p_{∗}(σ; 0) with 0 < η < 1, every word w = um_{j}w^{′} satisfies (8.37) with c_{l} > 0 for all l

(since E_{w}^{conf}_{′} > 0); because ∑^{d}_{l=1}E_{um}^{(p∗}_{l}^{,0),reset} = q(∏p_{ui})I_{d} pairs with σ to q(∏p_{ui}) > 0 while each summand is ≥0, at least one summand is strictly positive, giving tr(σE_{w}^{conf}) > 0 for every finite w, while u^{∗}m^{k}_{j}∗ drives $\operatorname{tr}(\sigma\hat E_{u^* m_{j^*}^k}^{\mathrm{conf}})\to0$.

(c) Using Φ^{(}_{u}^{p)†}(I_{d})=(∏_{i}^{n}_{=1}p_{ui})I_{d} and Φ^{(}_{u}^{p)†}(P_{j})=(∏^{n}_{i=1}p_{ui}) ̂E_{u,j}^{(p,0)} in (8.38) gives $E_{u m_j^k}^{\mathrm{conf}}=$

(∏^{n}_{i=1}p_{ui})q^{k}[(α^{k}−β^{k})Ê_{u,j}^{(p,0)}+ β^{k}I_{d}], whose trace is (∏^{n}_{i=1}p_{ui})q^{k}(α^{k} + (d −1)β^{k}). Pairing with

trace-one σ having tr(σÊ_{u,j}^{(p,0)}) = −δ< 0 yields (8.36), which is < 0 iff (α/β)^{k}> 1 + 1/δ. Exact arithmetic at p = (1)/(4), η= (3)/(4) is certified in verify_07 [7.1].

Classical confusion therefore extracts the maximum possible readout sharpening without overcoming accumulated control noise: its closed effect cone hits a hard wall at \overline{C_{eff}} (ℐ_{p,}^{reset}_{0} )

because Φ_{m}^{(η}_{j}^{),conf †} destroys all off-diagonal coherences of the suffix effect E_{w}′. The coherent

Lüders update Ψ_{m}^{(η}_{j}^{)†}(E) = qF^{ 1}_{j}^{/2}EF_{j}^{1/2}, by contrast, preserves off-diagonal coherences while differentially amplifying |e_{j}⟩ against |e_{j}⟩^{⊥} without incurring control depolarization p. We now prove that this breaks through the sharp-readout cone strictly across the entire interior (p, η) ∈

$$
(0,1)^2.
$$

Theorem 8.12 (Exact Characterization and Certified All-Word Separation for the Coherent Lüders Instrument). Maintain the common setup (8.32)–(8.33) for any finite unitary control alphabet 𝒰 on ℂ^{d} (d ≥2).

(a) Universal inclusion and boundary equality: For every p ∈[0, 1] and every 0 ≤η< 1,

```text
\overline{C_{eff}} (ℐ_{p,η}^{reset}) ⊆ \overline{C_{eff}} (ℐ_{p,}^{reset}_{0} ) = \overline{C_{eff}} (ℐ_{p,η}^{conf}) ⊆ \overline{C_{eff}} (ℐ_{p,η}^{Lud}). (8.39)
```

<!-- Source PDF page 69 -->

Equality \overline{C_{eff}} (ℐ_{p,η}^{conf})=\overline{C_{eff}} (ℐ_{p,η}^{Lud}) holds along the boundary whenever η∈{0, 1}, or p=1, or (p = 0 with G transitive on 𝒫_{1}(ℂ^{d})). In particular, at η= 0 all three closed word-effect cones coincide identically (\overline{C_{eff}} (ℐ_{p,}^{reset}_{0} ) = \overline{C_{eff}} (ℐ_{p,}^{conf}_{0} ) = \overline{C_{eff}} (ℐ_{p,}^{Lud}_{0} )) for arbitrary reset states

ω_{j}∈𝒟(ℂ^{d}), while equality of the readout CP maps Φ^{(0)}_{mj}^{,reset}= Ψ_{m}^{(0)}_{j} = Φ_{m}^{(0)}_{j}^{,conf} holds if and only if ω_{j}= P_{j} for every j.

(b) Exact iff characterization of strict interior separation: For every (p, η) ∈(0, 1) × (0, 1),

$$
\overline{C}_{\mathrm{eff}}(\mathcal{I}_{p,\eta}^{\mathrm{conf}})\subsetneq \overline{C}_{\mathrm{eff}}(\mathcal{I}_{p,\eta}^{\mathrm{Lud}})\iff \exists\,u\in\mathcal{U}\text{ such that }V_u\text{ is not monomial in }\{|e_j\rangle\}_{j=1}^{d}\tag{8.40}
$$

(i.e., some V_{u} does not merely permute the coordinate rays {[e_{1}], . . . , [e_{d}]}; this holds automatically whenever G acts transitively on 𝒫_{1}(ℂ^{d})).

(c) Half-SWAP threshold jump to p^{Lud}_{∗} = 1 and exact rational certificates: On our symmetric

Gaussian-rational two-qubit instrument ℐ_{p,η}^{sym,SU(4)} (d = 4, A = 10, p_{u}= (4)/(49), q= (9)/(49)), as well as on all five subsets 𝒰_{1}, . . . , 𝒰_{4} and the 5-control alphabet:

(i) Discontinuous half-SWAP jump: Whereas p^{conf}_{∗} (σ_{EW}; η) = p^{reset}_{∗} (σ_{EW}; 0) = 1−(25)/(√1777) ≈ 0.406943 for every 0 ≤η< 1, the coherent Lüders instrument obeys

```text
p^{Lud}_{∗} (σ_{EW}; η) = 1 ∀η∈(0, 1) (8.41)
```

(strictly beating sharp projective readout η = 0 at every nonzero blur 0 < η < 1!), witnessed by w_{k}= m^{k}_{01}A_{Z}em_{01} (L = k +3, n = 2) on 𝒰_{1}, 𝒰_{2}, 𝒰_{4}, the 5-control alphabet,

and ℐ_{p,η}^{sym,SU(4)}, and by its legal qubit-exchange twin w_{k}^{′} = m^{k}_{10}B_{Z}em_{10} (L = k+

3, n=2) on 𝒰_{2}, 𝒰_{3}, 𝒰_{4}, the 5-control alphabet, and ℐ_{p,η}^{sym,SU(4)} (in particular covering 𝒰_{3} = {e, A_{Y} , B_{Y} , B_{Z}}, which lacks A_{Z}). At (p, η) = ((1)/(2),(1)/(2)), the single legal word m_{01}^{2} A_{Z}em_{01} (respectively m^{2}_{10}B_{Z}em_{10} on 𝒰_{3}; L=5, n=2) yields the exact rational normalized pairing −(277)/(29,320) ≈−0.009447 while σ_{EW} survives every classical-confusion word.

(ii) Strict-interior all-word separation (alphabet-independent survival; e-detected): At (p, η) = ((1)/(2),(1)/(2)), the trace-one witness

```text
σ_{strict} := diag((1)/(50),(1)/(50),(1)/(50),^{ 47}_{50})−(i)/(2)(|00⟩⟨11| −|11⟩⟨00|)
```

satisfies λ_{min}(σ_{strict}) = (24−√1154)/(50) ≈−0.199412 > −(1)/(4) (exact integer proof 73^{2} = 5,329 > 4,616 = 4·1,154), providing an alphabet-independent survival certificate: σ_{strict} survives every classical-confusion word with strict uniform normalized margin ≥ (1)/(50) = 0.020 for any finite unitary control alphabet on ℂ^{4}. Whenever the control alphabet includes the specified entangling gate e (as in all six Gaussian-rational two-qubit alphabets above), σ_{strict} is detected by the length-4, 1-control Lüders word m^{2}_{00}em_{00} with exact rational normalized pairing −(1,271)/(76,600) ≈−0.016593.

(iii) Strict-interior canonical witness separation: At (p, η) = ((1)/(10),(1)/(2)), the canonical witness σ_{ψ0}((1)/(50)) with |ψ_{0}⟩:= (1)/(√10)(|00⟩+ 3i|11⟩) survives every classical-confusion word with

strict uniform normalized margin ≥ (7)/(1000), yet is detected across all six Gaussian-rational two-qubit alphabets by the length-5, 1-control Lüders word m^{2}_{11}em_{11}^{2} with exact rational normalized pairing −(6,524)/(988,375) ≈−0.006601.

Full exact word weights and independent Schrödinger forward-propagation replays are summarized in Table 6 (verify_07 [7.2]).

<!-- Source PDF page 70 -->

Proof. (a) Pure-control words agree across all three instruments. For 0 ≤ η < 1 and any

$$
(u,j),\ \Psi_{m_j^k}^{(\eta)\dagger}(I_d)=q^k F_j^k=q^k(\alpha^kP_j+\beta^k(I_d-P_j))=\Phi_{m_j^k}^{(\eta),\mathrm{conf}\,\dagger}(I_d),\ \text{so }(q\alpha)^{-k}E_{um_j^k}^{\mathrm{Lud}}\to\Phi_u^{(p)\dagger}(P_j)
$$

identically to (8.38), establishing \overline{C_{eff}} (ℐ_{p,}^{reset}_{0} ) = \overline{C_{eff}} (ℐ_{p,η}^{conf}) ⊆ \overline{C_{eff}} (ℐ_{p,η}^{Lud}) (while \overline{C_{eff}} (ℐ_{p,η}^{reset}) ⊆

\overline{C_{eff}} (ℐ_{p,}^{reset}_{0} ) follows from Ê_{u,j}^{(p,η)} =(1 −η)Ê_{u,j}^{(p,0)}+(η)/(d)I_{d}). On the boundary: at η =0 (F_{j} =P_{j}),

the classical-confusion and Lüders readout maps coincide identically (Φ^{(0)}_{mj}^{,conf}(ρ)=Ψ_{m}^{(0)}_{j}(ρ)=

qP_{j}ρP_{j}), whereas the reset map Φ^{(0)}_{mj}^{,reset}(ρ) = qtr(ρP_{j}) ω_{j} can prepare an arbitrary reset state

ω_{j} ∈𝒟(ℂ^{d}) and equals Ψ^{(0)}_{mj} as a CP map if and only if ω_{j} = P_{j} for every j. Nevertheless, for arbitrary ω_{j} ∈𝒟(ℂ^{d}), every measurement-containing word w = um_{j}w^{′} collapses under

Φ_{m}^{(0)}_{j}^{,reset†}(E) = qtr(ω_{j}E) P_{j} to qtr(ω_{j}E_{w}′) Φ_{u}^{(p)†}(P_{j}) and under Ψ^{(0)}_{mj}^{†}(E) = q⟨e_{j}|E|e_{j}⟩P_{j} to

q⟨e_{j}|E_{w}′|e_{j}⟩Φ_{u}^{(p)†}(P_{j}) (both attaining qΦ^{(}_{u}^{p)†}(P_{j}) at w^{′} = ε), while pure-control words agree identically; hence the closed word-effect cones coincide: \overline{C_{eff}} (ℐ_{p,}^{reset}_{0} )=\overline{C_{eff}} (ℐ_{p,}^{conf}_{0} )=\overline{C_{eff}} (ℐ_{p,}^{Lud}_{0} ). At η = 1 both cones equal ℝ_{≥0}I_{d}; at p = 0 with G transitive both cones equal Herm_{+}(ℂ^{d}) (Proposition 8.2(b)); and at p=1, every control branch maps E →→p_{u}(tr E)(I_{d})/(d), so every word containing a control collapses at its leftmost control w= m^{(0)}u_{1}w^{′} to a positive multiple of D_{0}^{2}∈

cone{P_{1}, . . . , P_{d}} (where D_{0} = ∏F_{j}^{1}_{s}^{/2} is diagonal), giving \overline{C_{eff}} (ℐ_{1}^{Lud}_{,η} ) = cone{P_{1}, . . . , P_{d}} =

$$
\overline C_{\mathrm{eff}}(\mathcal I_{1,\eta}^{\mathrm{conf}}).
$$

(b) Suppose first that every V_{u} (u ∈𝒰) is monomial in {|e_{j}⟩}, i.e. permutes {P_{1}, . . . , P_{d}}.

Because I_{d} and every F_{j}^{1/2} are diagonal and 𝒟_{p} preserves diagonal matrices, induction on word length shows E_{w}^{Lud} ∈ cone{P_{1}, . . . , P_{d}} for every w ∈ (𝒰 ∪ℳ)^{∗}, whence \overline{C_{eff}} (ℐ_{p,η}^{Lud}) =

$$
\operatorname{cone}\{P_1,\ldots,P_d\}=\overline{C_{\mathrm{eff}}}(\mathcal I_{p,\eta}^{\mathrm{conf}}).
$$

Conversely, fix (p, η) ∈ (0, 1)^{2} and suppose some V_{u} (u ∈𝒰) is not monomial. Then for some l∈{1, . . . , d}, the unit vector |ϕ⟩:=V_{u}^{∗}|e_{l}⟩ has at least two nonzero coordinates ϕ_{a}≠0

and ϕ_{b}≠ 0 with a ≠ b. Set θ_{ab}:= arg(ϕ_{a}ϕ̄_{b}), choose c :=√(p)/(d(1−p)) > 0, and define the trace-one

Hermitian operator

```text
σ_{c} := |e_{b}⟩⟨e_{b}| −c e^{+iθab}|e_{a}⟩⟨e_{b}| −c e^{−iθab}|e_{b}⟩⟨e_{a}|.
```

Its computational-basis diagonals satisfy ⟨e_{j}|σ_{c}|e_{j}⟩ = δ_{jb} ≥ 0 (ruling out detection by every

n = 0 sharp effect P_{j}), and its eigenvalues are 0 (multiplicity d−2) and $\frac{1\pm\sqrt{1+4c^2}}{2}$, so λ_{min}(σ_{c}) =

(−2c^{2})/(1+√1+4c^{2}) > −c^{2}= −(p)/(d(1−p)). Hence every n ≥1 sharp-readout effect satisfies

```text
tr(σ_{c}Ê_{u}^{(p,}_{′,j}^{0)}_{′} ) ≥ (1 −p)λ_{min}(σ_{c}) +(p)/(d) > −(1 −p)c^{2} +(p)/(d) = 0,
```

proving σ_{c} ∈ K̃_{q}^{rec}(ℐ_{p,}^{reset}_{0} ) = K̃_{q}^{rec}(ℐ_{p,η}^{conf}) by Theorem 8.11(b). Now consider the legal Lüders word w_{k} := m^{k}_{a}u m_{l} (L = k+ 2, control count n = 1). Since E_{um}^{Lud}_{l} = p_{u}q[s_{1}|ϕ⟩⟨ϕ| + (1 −

s_{1})(I_{d})/(d)] with s_{1} :=(1 −p)(1 −η)>0, and F_{a}^{k/2}σ_{c}F_{a}^{k/2} =β^{k}[|e_{b}⟩⟨e_{b}| −c((α)/(β))^{k/2}(e^{+iθab}|e_{a}⟩⟨e_{b}| +

e^{−iθab}|e_{b}⟩⟨e_{a}|)], exact trace evaluation yields

```text
( ) [ ( )k/2]
tr σ_{c}E_{m}^{Lud}_{kauml} = p_{u}q^{k+1}β^{k} (1 −s_{1})/(d)+ s_{1}|ϕ_{b}|^{2}−2s_{1}c |ϕ_{a}||ϕ_{b}| (α)/(β) .
```

Because s_{1}c |ϕ_{a}||ϕ_{b}| > 0 and α/β > 1 for 0 < η < 1, the right-hand side is strictly negative for all sufficiently large k, proving σ_{c} ∈/ K̃_{q}^{rec}(ℐ_{p,η}^{Lud}) and hence \overline{C_{eff}} (ℐ_{p,η}^{conf})⊊\overline{C_{eff}} (ℐ_{p,η}^{Lud}) by the Bipolar Theorem.

(c) For (i), recall from Theorem 8.6(a)–(b) that |ϕ⟩:= V_{A}^{∗}_{Z}V_{e}^{∗}|01⟩ lies entirely in span{|01⟩, |10⟩} with ℜ(ϕ̄_{01}ϕ_{10}) = −(288)/(625). Because σ_{EW} = (1)/(2)(|00⟩⟨00| + |11⟩⟨11| + |01⟩⟨10| + |10⟩⟨01|) has zero diagonal entries on |01⟩ and |10⟩, we have

```text
F_{01}^{k/2}σ_{EW}F^{ k/}_{01}^{2} = (β^{k})/(2)(|00⟩⟨00| + |11⟩⟨11| +((α)/(β))^{k/2}(|01⟩⟨10| + |10⟩⟨01|)),
```

<!-- Source PDF page 71 -->

whose trace is β^{k} independent of k. Pairing with E_{A}^{Lud}_{Zem01} = p_{AZ}p_{e}q[s_{2}|ϕ⟩⟨ϕ| + (1 −s_{2})(I_{4})/(4)] (s_{2}= (1 −η)(1 −p)^{2}) gives the exact identity

```text
( ) [ ( )k/2]
tr σ_{EW}E_{m}^{Lud}_{k01AZem01} = p_{AZ}p_{e}q^{k+1}β^{k} (1 −s_{2})/(4)−(288)/(625)s_{2} (α)/(β) .
```

For the subset 𝒰_{3}= {e, A_{Y} , B_{Y} , B_{Z}} lacking A_{Z} (and equally for 𝒰_{2}, 𝒰_{4}, the 5-control alphabet, and ℐ_{p,η}^{sym,SU(4)}), conjugating by the qubit-exchange operator 𝔽 maps V_{AZ} →→ V_{BZ}, V_{e} →→ V_{e}, P_{01} →→ P_{10}, F_{01} →→ F_{10}, and σ_{EW} →→ σ_{EW}, so the legal word w_{k}^{′} := m_{10}^{k} B_{Z}em_{10} satisfies the exact twin identity $\operatorname{tr}(\sigma_{\mathrm{EW}}E_{m_{10}^k B_Z e m_{10}}^{\mathrm{Lud}})=p_{B_Z}p_e q^{k+1}\beta^k\left[\frac{1-s_2}{4}-\frac{288}{625}s_2\left(\frac\alpha\beta\right)^{k/2}\right]$ with the identical

trace ratio and normalized pairing. For every p ∈[0, 1) and η∈(0, 1), s_{2}> 0 and (α/β)^{k/2}→∞ as k →∞, yielding strict negativity and proving (8.41). At (p, η)=((1)/(2),(1)/(2)), k =2 eliminates all square roots (F_{01}^{2} and F^{ 2}_{10} are rational) and gives the exact rational normalized pairing −(277)/(29,320) for both m^{2}_{01}A_{Z}em_{01} and m^{2}_{10}B_{Z}em_{10}, whereas p = (1)/(2) > 1 − (25)/(√1777) ensures all-word classical-confusion survival by Theorems 8.6(b) and 8.11(b).

For (ii), tr σ_{strict}=1, all four computational-basis diagonals are ≥ (1)/(50), and the {|00⟩, |11⟩}

block (^{ 1}_{i/}^{/50}_{247}^{−i/}_{/50}^{2}) has minimum eigenvalue (24−√1154)/(50) > −(1)/(4) since 24+(25)/(2) = (73)/(2) and 73^{2}= 5,329 >

4,616=4 · 1,154. Thus at p= (1)/(2), for any finite unitary control alphabet 𝒰 on ℂ^{4}, every n=0 sharp effect gives ≥ (1)/(50) = 0.020 and every n ≥1 sharp effect gives ≥ (1)/(2)λ_{min}(σ_{strict})+(1)/(8) > 0.02529, proving alphabet-independent all-word classical-confusion survival with uniform margin ≥ (1)/(50). The detecting Lüders word m^{2}_{00}em_{00} uses the specified entangling control e ∈𝒰 (present in all six alphabets above). For (iii), σ_{ψ0}((1)/(50)) has diagonals (2)/(125) (on |11⟩), (38)/(125) (on |00⟩), and (17)/(50) (on |01⟩, |10⟩), so every n=0 sharp effect gives ≥ (2)/(125) =0.016 and at p= (1)/(10) every n≥1 sharp effect gives ≥ (9)/(10)(−(1)/(50)) +(1)/(40) = (7)/(1000). Exact rational evaluation of m^{2}_{10}B_{Z}em_{10}, m_{00}^{2} em_{00}, and m^{2}_{11}em_{11}^{2} and independent Schrödinger forward replays are certified in verify_07 [7.2].

| Witness, (p, η) | Conf. Survival | Lüders Word w | (L, n) | Norm. Pairing | tr(E_{w}^{Lud}) | Unnorm. Pairing |
| --- | --- | --- | --- | --- | --- | --- |
| σEW, ((1)/(2),(1)/(2)) | p > 0.406943 | m^{2}_{01}AZem01 | (5, 2) | −(277)/(29,320)≈−0.00945 | 4.73 × 10^{−6} | −4.47 × 10^{−8} |
| σstrict, ((1)/(2),(1)/(2)) | ≥(1)/(50)= 0.0200 | m^{2}_{00}em00 | (4, 1) | −(1,271)/(76,600)≈−0.01659 | 6.05 × 10^{−5} | −1.00 × 10^{−6} |
| σ_{ψ0}((1)/(50)), ((1)/(10),(1)/(2)) | ≥(7)/(1000)= 0.0070 | m^{2}_{11}em^{2}_{11} | (5, 1) | −(6,524)/(988,375)≈−0.00660 | 5.74 × 10^{−6} | −3.79 × 10^{−8} |

Table 6: Certified exact rational all-word separations between the classical-confusion and coherent Lüders instruments at identical one-step POVM on ℐ_{p,η}^{sym,SU(4)} (p_{u} = (4)/(49), q = (9)/(49); verify_07 [7.2]). Every witness survives all infinitely many words of ℐ_{p,η}^{conf} (proved analytically without finite-length heuristics; the survival bound for σ_{strict} is alphabet-independent), while the listed finite legal Lüders word (using the twin m^{2}_{10}B_{Z}em_{10} on 𝒰_{3} lacking A_{Z}, and requiring e ∈𝒰 for m^{2}_{00}em_{00}; total length L, control-step count n) yields a strictly negative exact rational pairing verified identically in both Heisenberg and Schrödinger pictures.

Theorem 8.12 establishes witness-specific advantage across (0, 1)^{2}, including the discontinuous jump p^{Lud}_{∗} (σ_{EW}; η)=1. We now settle the harder uniform small-margin question: does coherent Lüders back-action also change the uniform asymptotic control-noise scale p^{Lud}_{crit}(ε; η) across the entire class 𝒮_{−}(ε) as ε ↓0, even under arbitrary interleaving of Lüders readouts and noisy controls?

Remarkably, the answer is yes: the logarithmic penalty (1)/(log(1/ε)) of Theorem 8.8 is completely eliminated. While the reset and classical-confusion instruments must accumulate Ω(log(1/ε)) consecutive noisy control steps without interruption – forcing p_{crit}(ε)=Θ(ε/ log(1/ε)) – an unsharp Lüders readout block m^{k}_{1} (0<η<1) acts as a coherent, contractive projective filter on ℂP^{d−1} that shrinks accumulated depolarization infidelity by a uniform factor < 1 while steering

<!-- Source PDF page 72 -->

the target ray. Combining this cooling contraction with a Clifford-torus concavity upper bound valid for arbitrary interleaving proves p^{Lud}_{crit}(ε; η) = Θ(ε) in every dimension d ≥2.

We first establish the exact d-dimensional infidelity contraction lemma governing arbitrary mixed effects. For any nonzero E ∈Herm_{+}(ℂ^{d}) (with Ê =E/ tr E ∈𝒟(ℂ^{d})) and unit vector |ψ⟩∈ℂ^{d}, define the ray infidelity

```text
δ(E, [ψ]) := 1 −⟨ψ|Ê|ψ⟩ = (tr (I_{d} −|ψ⟩⟨ψ|)E)/(tr E)( ) ∈ [0, 1].
```

Lemma 8.13 (Mixed-State Detection Criterion and Exact d-Dimensional Lüders Infidelity

Contraction). Let d ≥ 2 and fix 0 < η < 1, setting ρ := √α/β = √(d−(d−1)η)/(η) > 1 and

D_{k}:= P_{1} + ρ^{−k}(I_{d} −P_{1}) (k≥1), so that $\Psi_{m_1^k}^{(\eta)\dagger}(E)=(q\alpha)^k D_k E D_k$.

(a) Uniform mixed-state detection criterion: For every σ∈𝒮_{−}(ε) (ε>0) with ground eigenvector |ψ⟩ and every nonzero E∈Herm_{+}(ℂ^{d}),

```text
δ(E, [ψ]) < (ε)/(1 + dε) =⇒ tr(σE) < 0. (8.42)
```

(b) Exact control-block infidelity evolution: For any control word w ∈𝒰^{L} (L≥0) and any

unit vector |ψ⟩∈ℂ^{d},

```text
δ(Φ^{(}_{w}^{p)†}(E),[V_{w}^{∗}ψ]) = (1 −p)^{L}δ(E, [ψ]) +(d −1)/(d)(1 −(1 −p)^{L}) ≤ δ(E, [ψ]) +(d −1)/(d)Lp.
(8.43)
```

(c) Exact d-dimensional Lüders filtering contraction: Let |ϕ⟩∈ ℂ^{d} be a unit vector with

c^{2} :=|⟨e_{1}|ϕ⟩|^{2} ∈(0, 1), set |ϕ^{′}⟩:=D_{k}|ϕ⟩/‖D_{k}ϕ‖ with c^{′2} :=|⟨e_{1}|ϕ^{′}⟩|^{2} =c^{2}/‖D_{k}ϕ‖^{2}, and define the exact contraction coefficient

$$
\kappa(c,k):=\frac{\rho^{-2k}}{\lVert D_k\phi\rVert^4}=\frac{c^{\prime 2}(1-c^{\prime 2})}{c^2(1-c^2)}.\tag{8.44}
$$

Then for every nonzero E ∈ Herm_{+}(ℂ^{d}) with δ := δ(E, [ϕ]) and every τ > 0 satisfying

$$
\begin{gathered}\frac{1-\delta}{1+\tau}-\frac{\delta}{\tau\lVert D_k\phi\rVert^2}>0,\\ \delta(D_kED_k,[\phi'])\le\frac{\kappa(c,k)\,\delta}{\dfrac{1-\delta}{1+\tau}-\dfrac{\delta}{\tau\lVert D_k\phi\rVert^2}}.\end{gathered}\tag{8.45}
$$

Proof. (a) Let λ_{min}(σ) = −m ≤−ε. By Lemma 8.7(a), λ_{max}(σ) ≤ 1 + (d −1)m, giving the operator inequality σ≤−m|ψ⟩⟨ψ|+(1+(d−1)m)(I_{d} −|ψ⟩⟨ψ|). Pairing with Ê∈𝒟(ℂ^{d}) yields tr(σÊ) ≤−m(1−δ)+(1+(d−1)m)δ= −m+(1+dm)δ. Since m →→ (m)/(1+dm) is strictly increasing

on (0, ∞), δ< (ε)/(1+dε) ≤ (m)/(1+dm) implies tr(σ ̂E) < 0.

(b) Because Φ^{(}_{w}^{p)†}( Ê) = (∏^{L}_{i=1}p_{ui})[(1 −p)^{L}V_{w}^{∗}EV̂_{w}+(1−(1−p)^{L})/(d)I_{d}] has trace ∏p_{ui}, pairing

with V_{w}^{∗}|ψ⟩ gives ⟨V_{w}^{∗}ψ|Φ̂_{w}^{(p)†}(E)|V_{w}^{∗}ψ⟩=(1 −p)^{L}(1 −δ) +(1−(1−p)^{L})/(d), whence (8.43) follows by Bernoulli’s inequality 1 −(1 −p)^{L}≤Lp.

(c) Assume without loss of generality tr E = 1 and verify the algebraic identity in (8.44): since c^{′2}= c^{2}/‖D_{k}ϕ‖^{2} and 1−c^{′2}= ρ^{−2k}(1−c^{2})/‖D_{k}ϕ‖^{2}, their product is c^{′2}(1−c^{′2}) = ρ^{−2k}c^{2}(1− c^{2})/‖D_{k}ϕ‖^{4}, giving (8.44). Next, set A := D_{k}(I_{d} −|ϕ^{′}⟩⟨ϕ^{′}|)D_{k}∈Herm_{+}(ℂ^{d}). Because D_{k}|ϕ⟩= ‖D_{k}ϕ‖|ϕ^{′}⟩, we have A|ϕ⟩=0, so A is supported entirely on |ϕ⟩^{⊥} and hence A≤‖A‖_{op}(I_{d} − |ϕ⟩⟨ϕ|). Writing |ϕ⟩=c|e_{1}⟩+ s|v_{⊥}⟩ (s=√1 −c^{2}, |v_{⊥}⟩⊥|e_{1}⟩), A acts as the scalar ρ^{−2k} on {|e_{1}⟩, |v_{⊥}⟩}^{⊥} and has rank 1 on span{|e_{1}⟩, |v_{⊥}⟩} with unique nonzero eigenvalue on |ϕ_{⊥}⟩ := s|e_{1}⟩−c|v_{⊥}⟩; since the unit vector in span{|e_{1}⟩, |v_{⊥}⟩} orthogonal to |ϕ^{′}⟩ is |ϕ^{′}_{⊥}⟩=(ρ^{−k}s|e_{1}⟩−

<!-- Source PDF page 73 -->

c|v_{⊥}⟩)/‖D_{k}ϕ‖, direct inner product gives ⟨ϕ_{⊥}|A|ϕ_{⊥}⟩=|⟨ϕ^{′}_{⊥}|D_{k}|ϕ_{⊥}⟩|^{2} =ρ^{−2k}/‖D_{k}ϕ‖^{2} ≥ρ^{−2k}. Thus ‖A‖_{op}= ρ^{−2k}/‖D_{k}ϕ‖^{2}, yielding the numerator bound

```text
( )_{ρ}−2k ( )_{ρ}−2k
tr (I_{d} −|ϕ^{′}⟩⟨ϕ^{′}|)D_{k}ED_{k} = tr(AE) ≤_{‖Dkϕ‖2} tr (I_{d} −|ϕ⟩⟨ϕ|)E =_{‖Dkϕ‖2}δ.
```

For the denominator tr(D_{k}ED_{k}) ≥⟨ϕ^{′}|D_{k}ED_{k}|ϕ^{′}⟩, expand E=∑_{i}w_{i}|χ_{i}⟩⟨χ_{i}| (w_{i}≥0, ∑_{i}w_{i}= 1) and write each unit vector as |χ_{i}⟩= cos ϑ_{i} |ϕ⟩+ sin ϑ_{i} |u_{i}⟩ with |u_{i}⟩⊥|ϕ⟩ (∑_{i}w_{i} sin^{2} ϑ_{i}= δ).

Since |⟨ϕ^{′}|D_{k}|u_{i}⟩| ≤‖D_{k}|ϕ^{′}⟩‖_{2}≤1, the elementary inequality (x −y)^{2}≥ (x^{2})/(1+τ)−(y^{2})/(τ) (valid for all x, y∈ℝ, τ > 0 by Young’s inequality 2xy≤ (τ)/(1+τ)x^{2} +(1+τ)/(τ)y^{2}) gives

```text
||⟨ϕ^{′}|D_{k}|χ_{i}⟩||^{2} ≥ (‖D_{k}ϕ‖cos ϑ_{i} −sin ϑ_{i})^{2}_{+} ≥‖(D_{k}ϕ‖^{2})/(1 + τ)cos^{2}ϑ_{i} −(1)/(τ)sin^{2} ϑ_{i}.
```

Summing against w_{i} yields tr(D_{k}ED_{k}) ≥ (‖D_{k}ϕ‖^{2})/(1+τ)(1 −δ) −(δ)/(τ). Dividing the numerator bound by this strictly positive denominator yields (8.45).

We can now prove the complete matching uniform control-noise law for coherent Lüders instruments under arbitrary interleaving.

Theorem 8.14 (Matching Uniform Θ(ε) Control-Noise Law for Coherent Lüders Instruments). Let ℐ_{p,η}^{Lud} be the coherent Lüders instrument (8.32)–(8.33) on M_{d}(ℂ) (d ≥2) with finite unitary control alphabet 𝒰 and uniform control-noise tolerance p^{Lud}_{crit}(ε; η) defined as in (8.18) over all arbitrarily interleaved finite words w∈(𝒰∪ℳ)^{∗}.

(a) Universal linear upper bound under arbitrary interleaving: For every finite control alphabet

𝒰, every η∈[0, 1], and every ε>0, the maximally unbiased Clifford-torus witness σ_{∗}:= σ_{ψ∗}(ε) (|ψ_{∗}⟩= \frac{1}{\sqrt{d}}\sum_{j=1}^d|e_{j}⟩) survives every word of ℐ_{p,η}^{Lud} whenever p ≥ (dε)/(1+dε), yielding

```text
p^{Lud}_{crit}(ε; η) ≤ (dε)/(1 + dε). (8.46)
```

(b) Universal linear lower bound via contractive Lüders IFS cooling: Fix any 0 < η < 1,

set ρ := √(d−(d−1)η)/(η) > 1, c^{2}_{0} := 1 − (1)/(40(1+ρ)), and U := {[ψ] ∈ ℂP^{ d−1} : |⟨e_{1}|ψ⟩|^{2} ≥ c^{2}_{0}}.

Assume G = ⟨V_{u}^{∗}: u ∈𝒰⟩ acts transitively on 𝒫_{1}(ℂ^{d}) (no spectral gap and no control inverses are required). Then by compactness of ℂP^{d−1} there exists a finite set of control words 𝒲_{0}⊂𝒰^{∗} of bounded maximum length L_{0}= L_{0}(𝒰, η) := max_{w∈𝒲0} |w| < ∞ covering ℂP^{d−1}=∪_{w∈𝒲0}V_{w}^{∗}(U), and for every ε > 0,

```text
p^{Lud}_{crit}(ε; η) ≥ min{(d)/(80(d −1)(1 + ρ)L_{0}), (9d)/(10(d −1)L_{0}) (ε)/(1 + dε)}. (8.47)
```

In particular, for every fixed 0 < η< 1, the uniform control-noise tolerance scales linearly in ε:

```text
p^{Lud}_{crit}(ε; η) = Θ(ε) (ε ↓0), (8.48)
```

strictly improving upon both classical confusion (ℐ_{p,η}^{conf}) and sharp noiseless projective readout (η = 0), which obey O(ε/ log(1/ε)), by an unbounded factor Ω(log(1/ε)). Moreover, uniformly over the entire sufficient range 0 ≤p ≤p_{suﬀ}(ε; η) defined by the right-hand side of (8.47), every σ ∈𝒮_{−}(ε) is detected by an explicit interleaved legal word with at most (M+ 1)L_{0}=O(L_{0} log(1 + 1/ε)) control steps (hence O(L_{0} log(1/ε)) uniformly as ε↓0),

with M := max{1,⌊log((265 δ_{safe}(1+dε))/(4ε))/ log(58/5)⌋+ 1} and δ_{safe}:= (1)/(20(1+ρ)).

<!-- Source PDF page 74 -->

Proof. (a) Write σ_{∗} = aI_{d}−b|ψ_{∗}⟩⟨ψ_{∗}| with a = (1+ε)/(d−1) and b = (1+dε)/(d−1), so tr σ_{∗} = 1, λ_{min}(σ_{∗}) = a −b = −ε, and ⟨e_{j}|σ_{∗}|e_{j}⟩ = a − (b)/(d) = (1)/(d) for every j = 1, . . . , d. Let w ∈ (𝒰∪ℳ)^{∗} be any legal word. If w ∈ℳ^{∗} contains no controls, then E_{w}^{Lud} =∑_{j}^{d}_{=1}c_{j}P_{j} (c_{j} ≥0) is diagonal, so tr(σ_{∗}E_{w}^{Lud}) = (1)/(d)tr(E_{w}^{Lud}) ≥ 0. Otherwise decompose w uniquely at its first control letter as w= m^{(0)}u_{1}w^{′} (m^{(0)}∈ℳ^{∗}, u_{1}∈𝒰, w^{′}∈(𝒰∪ℳ)^{∗}). Then

```text
E_{w}^{Lud} = q^{|m(0)|}p_{u1} D 𝒟_{p}(X) D, X:= V_{u}^{∗}_{1}E_{w}^{Lud}′ V_{u1}∈Herm_{+}(ℂ^{d}),
```

where D= diag(√t_{1}, . . . ,√t_{d}) (t_{j} ≥0) is the diagonal product of F_{j}^{1}_{s}^{/2} over m^{(0)}. If all t_{j} = 0,

E_{w}^{Lud} =0. Otherwise rescale D so that (1)/(d)∑_{j}^{d}_{=1}t_{j} =1; then tr(Dσ_{∗}D)=∑^{d}_{j=1}t_{j}⟨e_{j}|σ_{∗}|e_{j}⟩=

$$
\tfrac1d\sum_{j=1}^d t_j=1.
$$

We claim λ_{min}(Dσ_{∗}D) ≥−ε. By continuity of λ_{min} on {t ∈ ℝ^{d}_{≥0} : (1)/(d)∑ t_{j} = 1}, assume all t_{j} > 0. If λ_{min}(Dσ_{∗}D) ≥ 0 the claim is trivial; otherwise let λ := λ_{min}(Dσ_{∗}D) < 0. Because A_{λ}:= adiag(t_{1}, . . . , t_{d}) −λI_{d}> 0 is invertible and Dσ_{∗}D= adiag(t_{1}, . . . , t_{d}) −(b)/(d)|v⟩⟨v| (v_{j} =√t_{j}), the matrix determinant lemma det(A_{λ}−(b)/(d)|v⟩⟨v|)=det(A_{λ})(1 −(b)/(d)⟨v|A^{−}_{λ}^{1}|v⟩)=0 yields the exact secular equation

```text
∑d
1 = (b)/(d) (t_{j})/(at_{j}+ |λ|).
j=1
```

The function g(t):= (t)/(at+|λ|) on (0, ∞) satisfies g^{′′}(t)=−(2a|λ|)/((at+|λ|)^{3}) <0, so g is strictly concave.

Jensen’s inequality with (1)/(d)∑_{j}^{d}_{=1}t_{j}= 1 gives 1 ≤b g(1) = (b)/(a+|λ|), whence |λ| ≤b −a = ε, proving

λ_{min}(Dσ_{∗}D) ≥−ε. Therefore, since X∈Herm_{+}(ℂ^{d}) and tr(Dσ_{∗}D) = 1,

$$
\operatorname{tr}\big((D\sigma_*D)\,\mathcal D_p(X)\big)=(1-p)\operatorname{tr}\big((D\sigma_*D)X\big)+\frac pd(\operatorname{tr} X)\operatorname{tr}(D\sigma_*D)\ge\left(\frac pd-(1-p)\varepsilon\right)\operatorname{tr}X.
$$

Whenever p ≥ (dε)/(1+dε), the right-hand side is ≥0 for every w, proving (8.46).

(b) Because G acts transitively on ℂP^{d−1} and int(U) = {[ψ] : |⟨e_{1}|ψ⟩|^{2}> c^{2}_{0}} is a nonempty open set, {V_{w}^{∗}(int(U)):w∈𝒰^{∗}} is an open cover of the compact manifold ℂP^{ d−1}, admitting a finite subcover 𝒲_{0} ⊂𝒰^{∗} with L_{0} := max_{w∈𝒲0} |w| < ∞. Set δ_{safe} := (1)/(20(1+ρ)) < (1)/(40), so

1 −c^{2}_{0}= (1)/(2)δ_{safe}. Note also c^{2}_{0}> (ρ)/(1+ρ) (as 1 −c^{2}_{0}= (1)/(40(1+ρ)) < (1)/(1+ρ)).

Fix any p in the full sufficient range 0 ≤p ≤p_{suﬀ}(ε; η) := min{(d)/(80(d−1)(1+ρ)L_{0}), (9d)/(10(d−1)L_{0})(ε)/(1+dε)};

then (d−1)/(d)L_{0}p≤ (1)/(4)δ_{safe} and (d−1)/(d)L_{0}p≤ (9)/(10)(ε)/(1+dε). Retaining the exact contraction factor γ:= (5)/(58) < (1)/(10) derived below yields steady-state infidelity (58)/(53)(d−1)/(d)L_{0}p ≤ (58)/(53) · (9)/(10)(ε)/(1+dε) = (261)/(265)(ε)/(1+dε), leaving a uniform positive slack of at least (4)/(265)(ε)/(1+dε) across the entire interval [0, p_{suﬀ}(ε; η)]. (Using the

coarser contraction factor (1)/(10) would instead require 10^{−M}δ_{safe}< ∆_{p}:= (ε)/(1+dε)−(10(d−1))/(9d)L_{0}p, giving M =O(log(1/∆_{p})) in the remaining slack and O(log(1/ε)) only at a fixed fractional distance below p_{suﬀ}; keeping γ = (5)/(58) removes that slack divergence uniformly.) Choose integers M ≥1 and r≥1 by

```text
M := max{1, ⌊(log (265 δ_{safe}(1+dε))/(4ε))/(log(58/5))( )⌋+ 1}, (d −1)ρ^{−2r} ≤ min{(1)/(4)δ_{safe}, (1)/(2)γ^{M}δ_{safe}},
```

so that γ^{M}δ_{safe} < (4)/(265)(ε)/(1+dε) holds identically for every ε > 0 and ρ > 1 (if (265 δ_{safe}(1+dε))/(4ε) ≤ 1, then M = 1 already gives γδ_{safe} < δ_{safe} ≤ (4)/(265)(ε)/(1+dε)). Now let σ ∈𝒮_{−}(ε) be arbitrary with ground eigenvector |ψ_{0}⟩. We construct a detecting legal Lüders word by backward contractive IFS iteration:

1. Pick w^{(0)}∈𝒲_{0} such that [ϕ^{′}_{0}] := [V_{w}(0)ψ_{0}] ∈U (so [V_{w}^{∗}_{(0)}ϕ^{′}_{0}] = [ψ_{0}]).

<!-- Source PDF page 75 -->

2. For t = 0, 1, . . . , M−1, given [ϕ^{′}_{t}] ∈U with c^{′}_{t}^{2}:= |⟨e_{1}|ϕ^{′}_{t}⟩|^{2}∈[c^{2}_{0}, 1]: if 1 −c^{′}_{t}^{2}≤ (1)/(2)γ^{M}δ_{safe},

stop early at t_{0}:= t. Otherwise x^{′}_{t}:= (c_{t}^{′2})/(1−c^{′}_{t}^{2}) ∈(ρ,(2 γ^{−M})/(^{δ}safe)), so the integer k_{t}:= ⌊(log x^{′}_{t})/(2 log ρ)+(1)/(2)⌋≥1

satisfies x^{′}_{t}ρ^{−2kt} ∈ [ρ^{−1}, ρ]. Pulling back by D_{k}^{−}_{t}^{1} produces the unit ray [ϕ_{t}] := [D_{k}^{−}_{t}^{1}ϕ^{′}_{t}] satisfying [D_{kt}ϕ_{t}]=[ϕ^{′}_{t}] and c^{2}_{t} :=|⟨e_{1}|ϕ_{t}⟩|^{2} ∈[(1)/(1+ρ),(ρ)/(1+ρ)]. Finally pick w^{(t+1)} ∈𝒲_{0} such that [ϕ^{′}_{t+1}] := [V_{w}(t+1)ϕ_{t}] ∈U (so [V_{w}^{∗}_{(t+1)}ϕ_{t}^{′}_{+1}] = [ϕ_{t}]). If no early stop occurs, set t_{0}:= M.

Form the legal finite Lüders word

```text
w := w^{(0)}m^{k}_{1}^{0}w^{(1)} m^{k}_{1}^{1}· · · w^{(t0)} m^{r}_{1},
```

which uses at most (t_{0} + 1)L_{0} ≤(M+ 1)L_{0} =O(L_{0} log(1 + 1/ε)) control steps uniformly for

all p∈[0, p_{suﬀ}(ε; η)]. Let E_{t0} :=Ψ_{m}^{(η}_{1}r^{)†}(I_{d})∝P_{1}+ ρ^{−2r}(I_{d}−P_{1}), and define inductively from

t = t_{0} −1 down to t = 0 the suffix effects Ẽ_{t}:= Φ^{(}_{w}^{p}_{(}^{)}_{t}^{†}_{+1)}(E_{t+1}) and $E_t:=\Psi_{m_1^{k_t}}^{(\eta)\dagger}(\tilde E_t)\propto D_{k_t}\tilde E_t D_{k_t}$,

with final effect E_{w}^{Lud}= Φ_{w}^{(p}_{(0)}^{)†}(E_{0}). Track δ_{t}:= δ(E_{t}, [ϕ^{′}_{t}]) and δ̃_{t}:= δ( ̃E_{t}, [ϕ_{t}]):

• Base step (t = t_{0}): Because $\langle\phi'_{t_0}|\hat E_{t_0}|\phi'_{t_0}\rangle\ge\frac{c_{t_0}^{\prime 2}}{1+(d-1)\rho^{-2r}}\ge c_{t_0}^{\prime 2}-(d-1)\rho^{-2r}$, we have

δ_{t0}≤(1 −c_{t}^{′2}_{0}) + (d −1)ρ^{−2r}. In the full-M case (t_{0}= M), δ_{M} ≤ (1)/(2)δ_{safe} +(1)/(4)δ_{safe}= (3)/(4)δ_{safe}; in an early-stop case (t_{0}< M), δ_{t0}≤ (1)/(2)γ^{M}δ_{safe} +(1)/(2)γ^{M}δ_{safe}= γ^{M}δ_{safe}≤ (3)/(4)δ_{safe}.

• Inductive contraction (t=t_{0}−1, . . . , 0): Assume δ_{t+1} ≤ (3)/(4)δ_{safe}. By Lemma 8.13(b), δ̃_{t} ≤

δ_{t+1} +(d−1)/(d)L_{0}p ≤ (3)/(4)δ_{safe} +(1)/(4)δ_{safe}= δ_{safe}. For the filtering step D_{kt}, we have ‖D_{kt}ϕ_{t}‖^{2}≥c^{2}_{t} ≥ (1)/(1+ρ) and c^{2}_{t}(1 −c^{2}_{t}) ≥ (ρ)/((1+ρ)^{2}) , whence (8.44) yields

```text
κ(c_{t}, k_{t}) = (c^{′}_{t}^{2}(1 −c^{′}_{t}^{2}))/(c^{2}_{t}(1 −c^{2}_{t})) ≤ (1 −c^{2}_{0})/(ρ/(1 + ρ)^{2}) = (1 + ρ)/(40ρ) < (1)/(20)
```

(as ρ > 1 =⇒ (1+ρ)/(ρ) < 2). Applying Lemma 8.13(c) with τ = 1/4 gives denominator

```text
(1 −δ̃_{t})/(5/4)−(4 δ̃_{t})/(‖D_{kt}ϕ_{t}‖^{2}) ≥ (4)/(5)(1 −(1)/(40))−4(1 + ρ) δ_{safe} = (39)/(50)−(1)/(5) = (29)/(50),
```

and therefore (8.45) yields the sharpened geometric contraction with γ= (1/20)/(29/50) = (5)/(58):

```text
δ_{t} ≤ γδ̃_{t} ≤ γ δ_{t+1} + γ(d −1)/(d)L_{0}p ≤ γ δ_{safe} < (3)/(4)δ_{safe}.
```

Unrolling the linear contraction from t = t_{0} down to t = 0 yields in both full-M and early-stop cases

```text
t∑_{0}−1
δ_{0} ≤ γ^{t0}δ_{t0}+ γ^{s+1}(d −1)/(d)L_{0}p < γ^{M}δ_{safe} +(γ)/(1 −γ) (d −1)/(d)L_{0}p = γ^{M}δ_{safe} +(5)/(53) (d −1)/(d)L_{0}p.
s=0
```

Finally, applying Lemma 8.13(b) to the outermost control block w^{(0)} gives

```text
δ(E_{w}^{Lud}, [ψ_{0}]) ≤ δ_{0}+(d −1)/(d)L_{0}p < γ^{M}δ_{safe}+(58)/(53) (d −1)/(d)L_{0}p < (4)/(265) (ε)/(1 + dε)^{+261}_{265} (ε)/(1 + dε) = (ε)/(1 + dε),
```

so Lemma 8.13(a) guarantees tr(σE_{w}^{Lud}) < 0. Since σ ∈𝒮_{−}(ε) and p ∈ [0, p_{suﬀ}(ε; η)] were arbitrary, p^{Lud}_{crit}(ε; η) is bounded below by (8.47), establishing (8.48) with the claimed uniform control-step bound.

<!-- Source PDF page 76 -->

Applying Theorem 8.14 to our concrete two-qubit instruments produces both an explicit zero-hidden-constant linear-in-ε guarantee for the inverse-free golden-angle instrument (without appealing to any non-effective spectral-gap theorem) and a complete synthesis of how the three same-POVM updates separate under accumulated control noise.

Corollary 8.15 (Explicit Zero-Hidden-Constant Two-Qubit Linear Law and Three-Instrument

Hierarchy). Fix d = 4 and readout blur 0 < η< 1, with ρ =√(4−3η)/(η) > 1.

(a) Zero-hidden-constant linear-in-ε guarantee for the inverse-free golden-angle instrument

(ℐ_{p,η}^{gold,Lud}, A = 5): Applying the 6-angle Fibonacci covering of Lemma 7.7 and Theorem 7.8(a) at target angle sin ϑ_{0}=√1 −c^{2}_{0}= (40(1+ρ))^{−1/2} (ρ_{ﬁb}= (1)/(6)sin ϑ_{0}< 0.019 < (π)/(2)τ) yields the explicit finite covering length

```text
L^{gold}_{0} (η) = 6⌊6√2 πφ^{3}√1 + ρ⌋, (8.49)
```

and hence the explicit zero-hidden-constant linear lower bound (8.47) with d = 4 and L_{0}= L^{gold}_{0} (η). At η= (1)/(2) (ρ =√5), L^{gold}_{0} ((1)/(2)) = 1,218, certifying

```text
p^{gold}_{crit}^{, Lud}(ε;(1)/(2)) ≥ (1)/(1,015) (ε)/(1 + 4ε) ∀ε ∈(0, 0.0043],
```

upgrading the golden-angle sharp-readout guarantee from Ω(ε^{3/2}) (Corollary 8.9(b)) directly to Θ(ε) with zero non-effective constants. Live constructive legal-word evaluation at p= 10^{−2}ε across ε ∈{10^{−2}, 10^{−4}, 10^{−6}, 10^{−8}} confirms 10/10 detections (including the uniform Clifford-torus state and ψ_{surv}) with stable normalized margin tr(σÊ_{w})/ε≤−0.6229 (n= 2,240 →4,248, L = 2,316 →4,401, log_{10} tr E_{w}≈−2,186 →−4,151; verify_07 [7.3]).

(b) Symmetric Gaussian-rational instruments and singular η ↓ 0 limit: Both ℐ_{p,η}^{sym,SU(4),Lud}

(A = 10) and ℐ_{p,η}^{sym,Sp(2),Lud} (A = 8) satisfy p^{Lud}_{crit}(ε; η) = Θ(ε) for every fixed 0 < η < 1 (even unconditionally without Bourgain–Gamburd or Benoist–de Saxcé); additionally invoking their spectral gap γ_{S} > 0 via Lemma 8.7(b) yields L_{0}(η) = O((d−1)/(γ_{S})log(1/η)) as η ↓ 0 (reflecting the singular collapse to Θ(ε/ log(1/ε)) at η = 0), whereas L_{0}(η) remains uniformly bounded as η ↑ 1 (ρ ↓ 1, with only the readout repetition counts k_{t} = O(1/ log ρ) = O((1−η)^{−1}) growing). In d = 2 with A = 6 Gaussian-rational controls at η = (1)/(2), constructive Lüders words at linear p = 0.35 ε detect 20/20 targets across ε∈{10^{−4}, 10^{−6}, 10^{−8}} with tr(σÊ_{w})/ε≤−0.5716 (n=61→93, L=337→502), strictly exceeding the universal classical-confusion Haar upper bound (8.25) by 1.26× at ε = 10^{−6} and 1.71× at ε = 10^{−8} (verify_07 [7.3]).

Proof. (a) In the proof of Theorem 7.8(a), setting ρ_{ﬁb} := (1)/(6)sin ϑ_{0} = (12√10(1 + ρ))^{−1} < (π)/(2)τ

yields a 6-angle legal control word w of length |w| ≤6⌊(πφ^{3})/(2√5ρ_{ﬁb})⌋= 6⌊6√2πφ^{3}√1 + ρ⌋= L^{gold}_{0} (η)

satisfying sin^{2}ϑ(V_{w}^{∗}e_{0}, ψ) ≤sin^{2} ϑ_{0}= 1 −c_{0}^{2}, i.e. |⟨e_{0}|V_{w}|ψ⟩|^{2}= |⟨V_{w}^{∗}e_{0}|ψ⟩|^{2}≥c^{2}_{0}, so [V_{w}ψ] ∈U. Substituting d = 4 and L^{gold}_{0} ((1)/(2)) = 1,218 into (8.47) gives (9·4)/(10·3·1218) = (1)/(1,015), and (ε)/(1+4ε) ≤ (1)/(72(1+√5))

holds for all ε ≤0.0043.

(b) Unconditional Θ(ε) scaling follows directly from Theorem 8.14 using transitivity of SU(4) and Sp(2; J_{2}). Under spectral gap γ_{S} > 0, Lemma 8.7(b) covers U with L_{0}(η) ≤

⌈((d−1) log(4/(1−c_{0}^{2})))/(γ_{S})⌉=⌈((d−1) log(160(1+ρ)))/(γ_{S})⌉, which scales as O((d−1)/(γ_{S})log(1/η)) as η↓0 (ρ∼√d/η) and stays bounded as η↑1 (ρ ↓1). Live constructive verification in d = 4 and d = 2 is recorded in verify_07 [7.3].

<!-- Source PDF page 77 -->

| Instrument Update (same 1-step POVM) | Closed Cone vs. Sharp η= 0 | Readout Floor (p = 0) | Half-SWAP p_{∗}(σ_{EW}; η) | Uniform Tolerance p_{crit}(ε; η) |
| --- | --- | --- | --- | --- |
| Reset (M&P) ℐ_{p,η}^{reset} | ⊊\overline{C_{eff}} (ℐ_{p,}^{reset}_{0} ) | λ_{min}≥−(η)/(d(1−η)) | 1 −√^{25} (= 1777(1−η) 0 if η≥(2)/(3)) | (_{∆εη} ) Θ_{log(1/∆εη)} (= 0 if ∆ε_{η}≤0) ( ) |
| Classical Conf. ℐ_{p,η}^{conf} | = \overline{C_{eff}} (ℐ_{p,}^{reset}_{0} ) (∀η∈[0, 1)) | 0 (eliminates all) | 1 − (25)/(√1777) ≈ 0.406943 (∀η∈[0, 1)) | Θ(ε)/(log(1/ε)) (∀η ∈ [0, 1)) |
| Coherent Lüders ℐ_{p,η}^{Lud} | ⊋ \overline{C_{eff}} (ℐ_{p,}^{reset}_{0} ) (∀p, η∈(0, 1)) | 0 (eliminates all) | 1 (∀η ∈ (0, 1)! beats η= 0) | Θ(ε) (∀η∈(0, 1)! beats η= 0) |

Table 7: Exact structural separation of three quantum instruments sharing the identical control alphabet, per-control depolarization p, branch weights, and one-step readout POVM {qF_{j}} (0 < η< 1; Theorems 8.1, 8.8, 8.11, 8.12, and 8.14).

Remark 8.16 (Operational Tradeoff: Algebraic Resistance to Control Noise vs. Post-Selection Weight). Theorem 8.14 and Table 7 reveal a striking non-monotonicity in the readout blur η: at η= 0, sharp projective readout is irreversible and destroys prior coherences, locking all three instruments to p_{crit}(ε; 0) = Θ(ε/ log(1/ε)); turning on any coherent unsharpness 0 < η < 1 converts readout into a reversible contractive filter (cf. weak-measurement reversal [46], local filtering [73], and non-saturating repeated unsharp measurements [29]), upgrading all-word positivity certification to p^{Lud}_{crit}(ε; η) = Θ(ε) and p^{Lud}_{∗} (σ_{EW}; η) = 1. As in Remark 7.10, this algebraic gain is paid in post-selection probability weight tr E_{w}^{Lud}: cooling away control depolarization requires conditioning on an exponentially rare sequence of O(L_{0} log(1/ε)) control and readout outcomes (e.g. tr E_{w} ≈ 10^{−6} for the short certificates of Table 6, down to 10^{−503} in the d = 2 asymptotic sweep at ε = 10^{−8}). Positivity certification across all finite words is therefore strictly stronger for coherent Lüders instruments than for classical-confusion or sharp-readout instruments, while finite-sample experimental certification must balance this noise-tolerance gain against outcome probability weight.
