<!-- Source PDF page 126 -->

## 8.9 Sharp Passive Qutrit Theorem at Linear Control Noise: Killing-Field H^{3}(ℂP^{2}) Regularity and Exact Anisotropic Matrix-Field Sub-Solutions

Theorem 8.36 resolved the sharp passive linear-noise question in d = 2 by exploiting two special features of qubits: conformal H^{2}(S^{2}) regularity on the 2-sphere and the fact that every rank- (1, 1) Hermitian test H ∈ℋ_{1}^{+}(2) reduces up to positive scaling to a single direction⃗v ∈ S^{2} and a single threshold τ. Stepping from a qubit to a qutrit (d = 3) confronts three genuine higher-dimensional geometric barriers simultaneously:

(1) Zero-hidden-constant spectral gap on L^{2}_{0}(ℂP^{ 2}): While Bourgain–Gamburd [13] guarantees

a spectral gap for dense algebraic subsets of SU(3) non-effectively, a zero-hidden-constant passive qutrit theorem requires an explicit finite symmetric alphabet 𝒰 ⊂ SU(3) with a directly proved, elementary spectral gap on all of L^{2}_{0}(ℂP^{ 2}).

<!-- Source PDF page 127 -->

| Regime / Verification | Fixed Params (q, η) | Operating Noise Range | Tree Depth T(ε) | Pooled Weight tr E_{S(σ)} | Norm. Margin tr(σÊ_{S}) |
| --- | --- | --- | --- | --- | --- |
| Certified passive LPS (Cor. 8.37(a), 50-digit IV) | q=(1)/(7), η=(9)/(10) (βax=(1)/(400), τ∗=(1)/(20)) | 0 ≤p ≤ 4.8537 × 10^{−5}ε (ε ≤ 1.7094 × 10^{−4}) | 14⌈ ,229 + ⌉ log(0.5791/ε) 4.818860×10^{−4} | ≥0.032716 ε (all σ∈𝒮_{−}(ε)) | ≤−0.500 ε (every leaf) |
| Certified passive LPS (Cor. 8.37(b), 50-digit IV) | q=(1)/(200), η=(1)/(2) (βax=(1)/(500), τ∗=(1)/(5)) | 0 ≤p ≤ 5.5540 × 10^{−5}ε (ε ≤ 1.3005 × 10^{−3}) | 27⌈ ,909 + ⌉ log(2.0644/ε) 5.705627×10^{−4} | ≥0.039242 ε (all σ∈𝒮_{−}(ε)) | ≤−0.500 ε (every leaf) |
| Passive MC probe (ε = 10^{−2}, N= 200k) | q=(1)/(7), η=(1)/(2) (LPS, λ = 0) | p = 10^{−2}ε = 10^{−4} (𝔼[D]/p = 68.86) | T= 300 (unmodified ℬ^{300}) | [0.596, 1.125] ε (23 dirs; pole 1.125, eq 0.639) | ≤−0.681 ε (−9.625 ε at m = 10ε) |
| Passive MC probe (ε = 10^{−3}, N= 200k) | q=(1)/(7), η=(1)/(2) (LPS, λ = 0) | p = 10^{−2}ε = 10^{−5} (𝔼[D]/p = 69.44) | T= 400 (unmodified ℬ^{400}) | [0.570, 1.050] ε (23 dirs; pole 1.050, eq 0.670) | ≤−0.668 ε (−9.662 ε at m = 10ε) |
| Passive MC probe (ε = 10^{−2}, N= 80k) | q=(1)/(7), η=(9)/(10) (LPS, λ = 0) | p = 10^{−4}ε = 10^{−6} | T= 3,000 (unmodified ℬ^{3000}) | [0.430, 0.525] ε (23 dirs; pole 0.525, eq 0.430) | ≤−0.691 ε (−9.637 ε at m = 10ε) |
| Contrast: Scheduled Lüders (Thm 8.30(b)(ii)) | Active qt∈{0, 1} (SPRT \|K_{0} −K_{1}\| = k) | 0 ≤p ≤cp,νε (∀ν> 0) | Countable prefix-free∑ (Ew= I_{2}) | ≥cν ε^{1+ν} (loses +ν, needs scheduling) | ≤−cmar ε |
| Contrast: Passive CC / η= 0 (Thm 8.29(a), 8.31(a)) | Fixed q=(1)/(7), λ ∈(0, 1] or η= 0 | Capped at O(ε/ log(1/ε)) (∀W_{min}> 0) | Any prefix-free ℒ ⊂ℬ^{∗} | O(ε^{1.0958}) even at p = 0 (forbids Ω(ε)) | Fails at p = Θ(ε) |

Table 14: Zero-hidden-constant 50-digit interval certifications (Theorem 8.36, Corollary 8.37) and representative passive pooled-event checks on the unmodified d = 2 LPS tree ℬ^{T} (verify_11), contrasted with actively scheduled coherent Lüders (q_{t} ∈{0, 1}) and passive classical-confusion / sharp-readout obstructions.

(2) Dimension-dependent Sobolev regularity on ℂP^{2}: Because dim_{ℝ} ℂP^{2} = 4, the critical

embedding H^{2}(ℂP^{2}) ↪̸→ L^{∞}(ℂP^{2}) fails, and Lüders maps ϕ_{j}([ψ]) = [F_{j}^{−1/2}ψ] are non-conformal on ℂP^{2}. Uniform pointwise control of the noiseless stationary density ρ_{∞} and finite-depth initialization therefore require H_{0}^{3}(ℂP^{ 2}) contraction via left-invariant 𝔰𝔲(3) Killing derivatives and the central Casimir Laplacian −∆_{Cas}.

(3) Anisotropic test-operator distortion under readout: A qutrit test H ∈ℋ_{1}^{+}(3) with eigenvalues a > 0 and −b_{1}, −b_{2} < 0 carries an extra transverse shape degree of freedom b_{1}/b_{2} ∈ (0, ∞) that evolves nontrivially under readout congruence F_{j}^{1/2}HF_{j}^{1/2}. Simple scalar surrogates such as a^{2}/√b_{1}b_{2} fail to upper-bound the exact one-step depolarization

loss O(p(a^{2}(b_{1}+b_{2}))/((a+b_{1})(a+b_{2}))) under extreme anisotropy b_{1}≪b_{2}.

In this subsection we overcome all three barriers and establish the sharp passive qutrit theorem at linear control noise affirmatively. The core structural discovery is that replacing the qubit scalar Lyapunov term τh(⃗v) by the exact anisotropic matrix-field integral functional

$$
V_W(H):=\int_{\mathbb CP^2}\mathbf1_{\{\langle\psi|H|\psi\rangle>0\}}\operatorname{tr}\big(W([\psi])\,(-H)\big)\,d\mu(\psi),
$$

built from a smooth positive Hermitian section W([ψ]) ∈ Herm_{+}(ψ^{⊥}) of the transverse sub-bundle ψ^{⊥} ⊂ℂ^{3}, simultaneously (i) stays uniformly equivalent to the anisotropic control loss (b_{1} + b_{2})(a^{2})/((a+b_{1})(a+b_{2})) across all anisotropy ratios b_{1}/b_{2}∈(0, ∞), (ii) obeys the exact intertwining

identity (ℒ_{0}V_{W} )(H)=V_{𝒬matW} (H) on all of Herm(ℂ^{3}) without tracking individual eigenvalues, (iii) satisfies exact depolarization monotonicity V_{W} (Φ̃^{(}_{u}^{p)}(H)) ≤ V_{W}(V_{u}HV_{u}^{∗}) (vanishing automatically whenever a control makes H negative semidefinite), and (iv) contracts geometrically

<!-- Source PDF page 128 -->

on the entire anisotropic wedge Ω_{τ∗} := {H ∈ℋ_{1}^{+}(3) : (a)/(b_{1}+b_{2}) ≤ τ_{∗}} via an explicit three-term section W =S_{0} + β_{1}S_{1} + β_{2}S_{2} whose contraction reduces to pure rational inequalities on the 2-dimensional Weyl triangle.

We begin by constructing our explicit symmetric 36-gate qutrit control alphabet and proving both its unconditional spectral gap on L^{2}_{0}(ℂP^{ 2}) and its exact rational diagonalization on the transverse bundle.

Lemma 8.38 (Explicit 36-Gate Symmetric SU(3) LPS Alphabet 𝒰_{36}: Exact Spectral Gap and Transverse Diagonalization). Let 𝒰_{LPS}^{±} := {±\frac{I_2\pm 2i\sigma_a}{\sqrt{5}} : a ∈{x, y, z}} ⊂ SU(2) be the 12-gate signed p = 5 Lubotzky–Phillips–Sarnak generating set, and define the 36-gate finite alphabet 𝒰_{36}⊂SU(3) by embedding each U ∈𝒰_{LPS}^{±} into each of the three 2 × 2 coordinate blocks (0, 1), (1, 2), and (0, 2) with +1 on the remaining coordinate (A = |𝒰_{36}| = 36, V_{u}∈𝒰_{36} ⇐⇒ V_{u}^{∗}∈𝒰_{36}, det V_{u}= +1). Let (T_{36}f)([ψ]) := (1)/(36)∑_{u∈𝒰36}f([V_{u}ψ]) on L^{2}(ℂP^{ 2}, dµ).

(a) Zero-hidden-constant spectral gap on all of L^{2}_{0}(ℂP^{ 2}): The self-adjoint averaging operator

T_{36} satisfies unconditionally

```text
‖‖ || ‖‖ √
T_{36L20(ℂP 2)L2→L2} ≤ λ_{S} := (15 + 4 5)/(27) ≈ 0.886825 < 1, γ_{S} ≥ log(1/λ_{S}) ≈ 0.120107.
(8.140)
```

(b) Exact rational diagonalization on transverse Hermitian sections: For any unit vector ψ∈

S^{5}⊂ℂ^{3}, set p_{m}:= |ψ_{m}|^{2} (m ∈{0, 1, 2}), P_{ψ}⊥:= I_{3} −|ψ⟩⟨ψ|, and define the three smooth Hermitian sections of Herm(ψ^{⊥}):

$$
S_0([\psi]):=P_{\psi^\perp},\qquad S_1([\psi]):=\left(\sum_{m=0}^2p_m^2\right)P_{\psi^\perp},\qquad S_2([\psi]):=P_{\psi^\perp}\operatorname{diag}(p_0,p_1,p_2)P_{\psi^\perp}.\tag{8.141}
$$

Then the transverse control operator (𝒯_{vec}W)([ψ]) := (1)/(36)∑_{u∈𝒰36}V_{u}^{∗}W([V_{u}ψ])V_{u} leaves span{S_{0}, S_{1}, S_{2}} identically invariant and obeys, for every [ψ] ∈ℂP^{2},

```text
𝒯_{vec}S_{0} = S_{0}, 𝒯_{vec}S_{1} = (161)/(225)S_{1} +(32)/(225)S_{0}, 𝒯_{vec}S_{2} = (161)/(225)S_{2} +(16)/(225)S_{0}, (8.142)
```

so B_{1} := S_{1}− (1)/(2)S_{0} and B_{2} := S_{2}− (1)/(4)S_{0} are exact eigensections of 𝒯_{vec} with rational eigenvalue λ_{vec}= (161)/(225).

Proof. (a) Each block operator T_{ab} := (1)/(12)∑_{U∈𝒰LPS}± π_{ab}(U) (ab ∈{(0, 1), (1, 2), (0, 2)}) is self-adjoint and satisfies T_{36}= (1)/(3)(T_{01}+T_{12}+T_{02}). Under the SU(3)-isotypic decomposition L^{2}_{0}(ℂP^{ 2}) = ⊕_{k}^{∞}_{=1}ℋ_{k,k} (dim ℋ_{k,k}= (k+1)^{3}, cf. [33]), restrict ℋ_{k,k} (k≥1) to the subgroup SU(2)_{ab}⊂SU(3) fixing the complementary basis ray [e_{c}] (c ∈{/ a, b}). On every half-integer-spin irreducible summand of SU(2)_{ab}, −I_{2} acts as −I, so pairing +U with −U in 𝒰_{LPS}^{±} yields T_{ab} ≡0 identically. On every nontrivial integer-spin summand, the representation factors through SO(3)= SU(2)/{±I_{2}}, where [48, Theorem 1.1] proves unconditionally ‖T_{ab}‖≤ √_{3}^{5}. Let P_{ab} denote the orthogonal projection in ℋ_{k,k} onto the SU(2)_{ab}-invariant subspace. Because SU(2)_{ab} acts transitively on the sphere {|ψ_{a}|^{2}+ |ψ_{b}|^{2} = 1 −x_{c}}, every SU(2)_{ab}-invariant function in ℋ_{k,k} depends solely on x_{c} =|ψ_{c}|^{2}, so Ran(P_{ab}) is one-dimensional and spanned by the normalized zonal spherical harmonic

```text
v_{c}^{(k)}([ψ]) := √k + 1 P_{k}^{(1,0)}(2x_{c} −1), ‖v_{c}^{(k)}‖_{L}2_{(ℂP}2_{)}= 1
```

(using dµ = 2(1−x_{c}) dx_{c} and the Jacobi normalization ∫^{ 1}_{−1}(1−u)P^{ (1}_{k}^{,0)}(u)^{2}du = (4)/(2(k+1)), cf. [33]).

Since the reproducing kernel of ℋ_{k,k} is K_{k}([ψ], [ϕ]) = (k+1)^{2}P_{k}^{(1,0)}(2|⟨ψ|ϕ⟩|^{2}−1) (giving

<!-- Source PDF page 129 -->

v_{c}^{(k)}([ϕ]) = (k + 1)^{−3/2}K_{k}([e_{c}], [ϕ])) and ⟨e_{m}|e_{n}⟩= 0 for m ≠ n, the reproducing property yields the exact Gram overlap

```text
⟨ ⟩_{P} (1,0)_{(−1)}
g_{k} := v_{m}^{(k)},v_{n}^{(k)}_{L2(ℂP2)} = (K_{k}([e_{m}], [e_{n}]))/((k + 1)^{3}) = (k)/((1,0)) = ((−1)^{k})/(k + 1) (m ≠ n, k≥1).
P_{k} (1)
```

The Gram matrix of {v_{0}^{(k)}, v_{1}^{(k)}, v_{2}^{(k)}} is (1 −g_{k})I_{3}+ g_{k}11^{⊤}, whose eigenvalues 1 + 2g_{k} (multiplicity 1) and 1 −g_{k} (multiplicity 2) coincide with the nonzero eigenvalues of P_{01} + P_{12} + P_{02} (cf. pairwise-block projection averaging [15]). Therefore

$$
\left\|\frac{P_{01}+P_{12}+P_{02}}{3}\right\|_{\mathcal H_{k,k}}
=\frac13\max\{1+2g_k,1-g_k\}
=\begin{cases}\frac{k+3}{3(k+1)}&(k\text{ even}),\\\frac{k+2}{3(k+1)}&(k\text{ odd})\end{cases}
\le\frac59\qquad(\forall k\ge1),
$$

attained at k= 2. Finally, on every unit vector f ∈ℋ_{k,k}, ‖T_{ab}(I −P_{ab})‖≤ √_{3}^{5} and T_{ab}P_{ab}= P_{ab}

give |⟨f, T_{ab}f⟩| ≤‖P_{ab}f‖^{2}+√_{3}^{5}‖(I −P_{ab})f‖^{2}= √_{3}^{5}+(1−√_{3}^{5})⟨f, P_{ab}f⟩. Averaging over the three pairs proves

```text
|| || √ √ ) ⟨ ⟩ √ √ ) √
⟨f, T_{36}f⟩ ≤ (5)/(3)+ 1 −(5)/(3) f, (P_{01} + P_{12} + P_{02})/(3)f ≤ (5)/(3)+(5)/(9) 1 −(5)/(3) = (15 + 4 5)/(27),
```

independently of k≥1, establishing (8.140) (verify_12 [12.1]).

(b) Because V_{u}^{∗}P_{(Vuψ)}⊥V_{u} = P_{ψ}⊥, we have 𝒯_{vec}S_{0} = S_{0} immediately, and for any section P_{ψ}⊥A(ψ)P_{ψ}⊥ we need only average V_{u}^{∗}A(V_{u}ψ)V_{u} over u∈𝒰_{36}. On any two-component vector

w= (w_{0}, w_{1})^{⊤}∈ℂ^{2} with squared weights q_{0}= |w_{0}|^{2}, q_{1}= |w_{1}|^{2} and Bloch vector⃗b(w) (bb(w)·⃗σ= 2|w⟩⟨w| −‖w‖^{2}I_{2}, b_{z}(w)σ_{z} = 2 diag(q_{0}, q_{1}) −‖w‖^{2}I_{2}), the exact p = 5 LPS second-moment identity from Lemma 8.34(b), (1)/(6)∑_{U}(R_{U}^{⊤}_{⃗}e_{z})(R_{U}^{⊤}_{⃗}e_{z})^{⊤}= (16)/(75)I_{3} +(9)/(25⃗)e_{z⃗ez}^{⊤}, gives simultaneously:

$$
\begin{aligned}\frac1{12}\sum_{U\in\mathcal U_{\mathrm{LPS}}^\pm}\left(|(Uw)_0|^4+|(Uw)_1|^4\right)&=\frac12\left[\|w\|^4+\frac{16}{75}\|w\|^4+\frac9{25}(q_0-q_1)^2\right]\\ &=\frac{59}{75}(q_0^2+q_1^2)+\frac{64}{75}q_0q_1,\\ \frac1{12}\sum_{U\in\mathcal U_{\mathrm{LPS}}^\pm}U^*\operatorname{diag}\big(|(Uw)_0|^2,|(Uw)_1|^2\big)U&=\frac{\|w\|^2}2I_2+\frac12\left(\frac{16}{75}\vec b(w)\cdot\vec\sigma+\frac9{25}b_z(w)\sigma_z\right)\\ &=\frac{16}{75}|w\rangle\langle w|+\frac{27}{75}\operatorname{diag}(q_0,q_1)+\frac{16}{75}\|w\|^2 I_2.\end{aligned}
$$

Embedding into the three coordinate blocks (0, 1), (1, 2), (0, 2) (where the untouched third coordinate m contributes p^{2}_{m} to S_{1} and p_{m}|e_{m}⟩⟨e_{m}| to S_{2}) and averaging over the three pairs yields, for every ψ∈S^{5} (p_{0} + p_{1} + p_{2}= 1),

```text
∑ ∑2 || || [( )∑2 ∑ ] ∑2
(1)/(36) (V_{u}ψ)_{m}^{4} = (1)/(3) 1 +(118)/(75) p^{2}_{m}+(64)/(75) p_{m}p_{n} = (161)/(225) p^{2}_{m}+(32)/(225),
u∈𝒰_{36}m=0 m=0 m<n m=0
(1)/(36) ∑ V_{u}^{∗}diag(|(V_{u}ψ)_{m}|^{2})V_{u} =^{161}diag(p_{0}, p_{1}, p_{2}) +(16)/(225)I_{3} +(16)/(225)|ψ⟩⟨ψ|
u∈𝒰_{36}^{225 }
```

(using 2∑_{m<n}p_{m}p_{n}= 1−∑_{m}p_{m}^{2} and (1+(118)/(75))p_{m}+(16)/(75)(1−p_{m}) = (177)/(75)p_{m}+(16)/(75) = ((161)/(75)+(16)/(75))p_{m}+(16)/(75)). Conjugating by P_{ψ}⊥ annihilates |ψ⟩⟨ψ| identically and proves (8.142) (verify_12 [12.1]).

<!-- Source PDF page 130 -->

We next establish the noiseless passive foundation on ℂP^{2}: the exact Killing-field H_{0}^{3}(ℂP^{ 2}) Sobolev embedding, closed-form Lüders pullback bounds, uniform stationary density c_{0}≤ρ_{∞}≤ 2 −c_{0}, exact H^{3}(ℂP^{2}) estimates for both radial and anisotropic cubic bumps, and the optimal noiseless passive Ω(ε^{2}) qutrit theorem.

Lemma 8.39 (Noiseless Passive Foundation on ℂP^{2}: Killing-Field H^{3}(ℂP^{2}) Sobolev Contraction, Anisotropic Bump, and Optimal p=0 Weight). Fix d=3, readout blur η ∈(0, 1) with c:=1 −η∈(0, 1), α:= (1+2c)/(3), β:= (1−c)/(3), ρ:=√α/β>1, s:= (3c)/(1+2c), readout weight q∈(0, 1),

and any symmetric finite unitary control alphabet 𝒰⊂SU(3) (p_{u}= (1−q)/(A)) with spectral gap γ_{S}> 0

on L^{2}_{0}(ℂP^{ 2}) (λ_{S}:= e^{−γS} < 1; explicitly λ_{S}= (15+4√5)/(27) for 𝒰_{36}). Let {X_{1}, . . . , X_{8}} be a Frobenius-orthonormal basis of 𝔰𝔲(3) (tr(X_{a}^{∗}X_{b}) = δ_{ab}, e.g. X_{a} = \frac{i}{\sqrt{2}}λ_{a}), with left-invariant Killing

derivatives (𝒟_{a}f)([ψ]) := (d)/(dt)||_{t=0}f([e^{tXa}ψ]) and central Casimir operator −∆_{Cas}:= −∑^{8}_{a=1}𝒟_{a}^{2}.

(a) Exact Killing-field H_{0}^{3}(ℂP^{ 2}) ↪→ L^{∞}(ℂP^{ 2}) embedding and Poincaré bounds: On each

isotypic space ℋ_{k,k} (dim ℋ_{k,k} = (k+ 1)^{3}), −∆_{Cas} has exact eigenvalue λ_{k} = 2k(k+ 2) (λ_{1}= 6). For every f ∈H_{0}^{3}(ℂP^{ 2}) (zero Haar mean),

```text
∑8
‖𝒟_{a}𝒟_{b}𝒟_{c}f‖^{2}_{L2} = ‖(−∆_{Cas})^{3/2}f‖^{2}_{L2},
a,b,c=1
‖DD^{3−m}f‖_{L}2 ≤ 6^{−m/2}‖(−∆_{Cas})^{3/2}f‖_{L}2 (m = 1, 2, 3), √
‖f‖_{L}∞_{(ℂP} 2_{)} ≤ C_{Sob}^{(3)} ‖(−∆_{Cas})^{3/2}f‖_{L}2_{(ℂP} 2_{)}, C_{Sob}^{(3)} := (ζ(3))/(32)+(3)/(256) ≈ 0.22199781.
(8.143)
```

(b) Exact Lüders pullback bounds and uniform stationary density on ℂP^{2}: Let (𝒫g)([ψ]):=

(1−q)(Tg)([ψ])+q∑_{j}^{2}_{=0}p_{j}([ψ])g(ψ_{j}([ψ])) be the noiseless trace-weighted pure-state Markov

kernel (p_{j}([ψ]) = ⟨ψ|F_{j}|ψ⟩ = β+ cx_{j}, ψ_{j}([ψ]) = [F_{j}^{1/2}ψ], inverse ϕ_{j}([ψ]) = [F_{j}^{−1/2}ψ]),

with L^{2}(ℂP^{2})-adjoint (𝒫^{∗}f)([ψ]) = (1−q)(Tf)([ψ]) + q∑^{2}_{j=0}W_{j}([ψ])f(ϕ_{j}([ψ])), where

W_{j}([ψ]):= (β^{2})/(α)(1 −sx_{j})^{−4} (W :=∑_{j}^{2}_{=0}W_{j} =ℳ_{Lud}1). Define sh:= (1)/(2)(ρ −ρ^{−1}), K_{C1}:=

2√2, K_{C2}:= 8, d_{1}:= \frac{1}{\sqrt{2}}, d_{2}:= 2, d_{3}:= 2√6, W_{sum}(η) := (α^{3})/(β^{2})+ 2(β^{2})/(α), and the closed-form bounds

$$
\begin{aligned}\Gamma_3&:=\rho^3+\frac{3\rho^2\operatorname{sh}K_{C1}}{\sqrt6}+\frac{\rho(\operatorname{sh}K_{C1})^2+\rho^2\operatorname{sh}K_{C2}}{6},\\\Gamma_2&:=\frac{\rho^2}{\sqrt6}+\frac{\rho\operatorname{sh}K_{C1}}{6},\qquad\Gamma_1:=\frac{\rho}{6},\qquad\Gamma_0:=\frac{1}{6\sqrt6},\\ D_1W&:=\frac{4s\beta^2}{\alpha}\rho^8 d_1,\qquad D_2W:=\frac{\beta^2}{\alpha}(20s^2\rho^{10}d_1^2+4s\rho^8d_2),\\ D_3W&:=\frac{\beta^2}{\alpha}(120s^3\rho^{12}d_1^3+60s^2\rho^{10}d_1d_2+4s\rho^8d_3),\\ M_3(\eta)&:=\sqrt{W_{\mathrm{sum}}(\eta)}\,\Gamma_3+3\big(3(D_1W)\Gamma_2+3(D_2W)\Gamma_1+(D_3W)\Gamma_0\big),\\ M_3^*(\eta)&:=\sqrt{W_{\mathrm{sum}}(\eta)}\,\Gamma_3+3\rho^2c(3d_1\Gamma_2+3d_2\Gamma_1+d_3\Gamma_0).\end{aligned}\tag{8.144}
$$

Then ‖(−∆_{Cas})^{3/2}(𝒫^{∗}f)‖_{L}2≤κ_{3}‖(−∆_{Cas})^{3/2}f‖_{L}2 for all f ∈H_{0}^{3}(ℂP^{ 2}) and ‖(−∆_{Cas})^{3/2}(𝒫g)‖_{L}2≤ κ_{3}^{∗}‖(−∆_{Cas})^{3/2}g‖_{L}2 for all g∈H^{3}(ℂP^{ 2}), where

$$
\kappa_3:=(1-q)\lambda_S+qM_3(\eta),\qquad \kappa_3^*:=(1-q)\lambda_S+qM_3^*(\eta).\tag{8.145}
$$

Whenever κ_{3}<1, κ^{∗}_{3}<1, and $c_0:=1-\frac{C_{\mathrm{Sob}}^{(3)}q\|(-\Delta_{\mathrm{Cas}})^{3/2}W\|_{L^2}}{1-\kappa_3}>0$ (which holds for every fixed q∈(0, 1) at all sufficiently large η< 1, and for every fixed η∈(0, 1) at all sufficiently

<!-- Source PDF page 131 -->

small q>0), 𝒫^{∗} admits a unique invariant probability density ρ_{∞}∈H^{3}(ℂP^{2}) satisfying uniformly

```text
0 < c_{0} ≤ ρ_{∞}([ϕ]) ≤ 2 −c_{0} =: C_{∞} ∀[ϕ] ∈ℂP^{2}. (8.146)
```

(c) Exact radial and anisotropic cubic-bump H^{3}(ℂP^{2}) estimates:

(i) For any ray [ψ_{0}]∈ℂP^{2} and r∈(0, 1), the radial cubic bump g_{r}([ϕ]):=(1 −t/r)^{3}_{+}∈ H^{3}(ℂP^{2}) (t:=1 −|⟨ψ_{0}|ϕ⟩|^{2}) obeys ∫_{ℂP2} g_{r} dµ= (r^{2})/(10) and ‖(−∆_{Cas})^{3/2}g_{r}‖^{2}_{L2} = (576)/(5r)−

$$
\frac{912}5+\frac{4848}{35}r-\frac{1362}{35}r^2<\frac{576}{5r}.
$$

(ii) For any Hermitian test H̃ ∈ℋ_{1}^{+}(3) normalized to eigenvalues 1, −̃b_{1}, −̃b_{2} (̃b_{1},̃b_{2}>0, ̃b_{1}+ ̃b_{2} < 1/τ_{∗}) and any shift s_{b} ∈ (0, 1), the anisotropic cubic bump g ̃_{H}([ϕ]) :=

(⟨ϕ|( H̃ −s_{b}I_{3})|ϕ⟩)_{+}^{3} ∈C^{2,1}(ℂP^{ 2})⊂H^{3}(ℂP^{ 2}) satisfies uniformly over all transverse

anisotropy ratios ̃b_{1}/̃b_{2}∈(0, ∞):

$$
\int_{\mathbb CP^2}g_{\widetilde H}\,d\mu=\frac{3(1-s_b)^5}{10}\,I_{\mathrm{Haar}}(\widetilde H),\qquad\frac{\|(-\Delta_{\mathrm{Cas}})^{3/2}g_{\widetilde H}\|_{L^2(\mathbb CP^2)}}{\int_{\mathbb CP^2}g_{\widetilde H}\,d\mu}<6\sqrt{10}\left(\frac{2+1/\tau_*}{1-s_b}\right)^{5/2},\tag{8.147}
$$

where I_{Haar}( H̃) = (1)/(3(1+̃b_{1})(1+̃b_{2})).

(d) Optimal noiseless passive Ω(ε^{2}) qutrit theorem (p = 0): Under the Sobolev-contractive

condition κ_{3} < 1, κ^{∗}_{3} < 1, c_{0} > 0, there exists a candidate-independent depth T(ε) = T_{1}+T_{2} = O_{q,η,γS}(log(1/ε)) such that on the unmodified full passive tree ℬ^{T(ε)}, every σ∈𝒮_{−}(ε) admits S(σ) ⊆ℬ^{T(ε)} obeying simultaneously

```text
tr(E_{S}^{(0}_{(}^{,η,}_{σ)}^{0)}) ≥_{90 }^{c0} (1 −δ_{2})(ε^{2})/((1 + 3ε)^{2}) = Ω(ε^{2}), tr(σÊ_{S}^{(0}_{(}^{,η,}_{σ)}^{0)}) ≤−(1)/(2)ε (8.148)
```

(with δ_{2}= o(ε)).

Proof. (a) Because 𝒟_{a} (a = 1, . . . , 8) are skew-adjoint on L^{2}(ℂP^{2}) and ∆_{Cas}=∑^{8}_{a=1}𝒟_{a}^{2} lies in the center of the universal enveloping algebra U(𝔰𝔲(3)), ∆_{Cas} commutes identically with every 𝒟_{b}. Repeated integration by parts therefore introduces zero commutator/curvature terms:

```text
∑8 ∑8 ⟨ ⟩ ⟨ ⟩
‖𝒟_{a}𝒟_{b}𝒟_{c}f‖^{2}_{L2} = f,(−𝒟_{c}^{2})(−𝒟_{b}^{2})(−𝒟_{a}^{2})f_{L2} = f,(−∆_{Cas})^{3}f_{L2} = ‖(−∆_{Cas})^{3/2}f‖^{2}_{L2}.
a,b,c=1 a,b,c=1
```

On torus-invariant functions h(x_{1}, x_{2}) of the simplex coordinates x_{m}= |ψ_{m}|^{2}, direct evaluation of ∑^{8}_{a=1}(𝒟_{a}x_{i})(𝒟_{a}x_{j})=2(δ_{ij}x_{i}−x_{i}x_{j}) and ∆_{Cas}x_{i} =2(1 −3x_{i}) yields the exact differential operator

```text
∆_{Cas}h = 2x_{1}(1−x_{1})∂_{11}h−4x_{1}x_{2} ∂_{12}h+2x_{2}(1−x_{2})∂_{22}h+2(1−3x_{1})∂_{1}h+2(1−3x_{2})∂_{2}h,(8.149)
```

which on radial functions of t = 1−x_{0} = x_{1}+x_{2} specializes to 2t(1−t)h^{′′}+2(2−3t)h^{′}, confirming −∆_{Cas}= 2k(k + 2) on ℋ_{k,k} via P_{k}^{(1,0)}(1 −2t) (λ_{1}= 6, yielding the Poincaré bounds

in (8.143)). By the spherical-harmonic addition theorem on ℋ_{k,k} (∑^{(}_{r}^{k}_{=1}^{+1)3}|Y_{k,r}(x)|^{2}= (k +1)^{3})

and Cauchy–Schwarz, every f ∈H_{0}^{3}(ℂP^{ 2}) obeys $\lVert f\rVert_{L^\infty}^2\le\left(\sum_{k=1}^{\infty}\frac{(k+1)^3}{(2k(k+2))^3}\right)\lVert(-\Delta_{\mathrm{Cas}})^{3/2}f\rVert_{L^2}^2$. The exact partial-fraction decomposition

```text
((k + 1)^{3})/((2k(k + 2))^{3}) = (1)/(64)((1)/(k^{3})+(1)/((k + 2)^{3}))+(3)/(128)((1)/(k^{2})−(1)/((k + 2)^{2}))
```

sums directly to (1)/(64)(2ζ(3) −1 −(1)/(8)) +(3)/(128)(1 +(1)/(4)) = (ζ(3))/(32)+(3)/(256), proving (8.143) (verify_12 [12.1]).

<!-- Source PDF page 132 -->

(b) For M = F_{j}^{−1/2} ∈ GL(3, ℂ) acting on ℂP^{2} by ϕ_{j}([ψ]) = [Mψ], the exact Fubini–

Study Jacobian is J_{ϕj}([ψ])=| det M|^{2}/‖Mψ‖^{6} =(det(F_{j})⟨ψ|F_{j}^{−1}|ψ⟩^{3})^{−1}, while p_{j}(ϕ_{j}([ψ]))=

⟨ψ|F_{j}^{−1}|ψ⟩^{−1}; their product simplifies to W_{j}([ψ]) = (det(F_{j})⟨ψ|F_{j}^{−1}|ψ⟩^{4})^{−1} = (β^{2})/(α)(1 −sx_{j})^{−4}

(since det F_{j}= αβ^{2} and ⟨ψ|F_{j}^{−1}|ψ⟩= β^{−1}(1−sx_{j})). Differentiating ϕ_{j}([e^{tXa}ψ]) = [F_{j}^{−1/2}e^{tXa}F_{j}^{1/2}ϕ_{j}(ψ)]

and ψ_{j}([e^{tXa}ψ]) = [F_{j}^{1/2}e^{tXa}F_{j}^{−1/2}ψ_{j}(ψ)] at t = 0 produces the transformed generators M_{j,a}^{−} :=

F_{j}^{−1/2}X_{a}F_{j}^{1/2} (inverse pullback) and M_{j,a}^{+} :=F^{ 1}_{j}^{/2}X_{a}F_{j}^{−1/2} (forward conjugation). Decomposing X_{a} = X_{a,diag}+X_{a,oﬀ} with respect to P_{j} and P_{j}^{⊥} := I_{3}−P_{j} and setting the traceless Hermitian off-diagonal commutator H_{oﬀ}(X_{a}) := [P_{j}, X_{a,oﬀ}] = P_{j}X_{a,oﬀ} −X_{a,oﬀ}P_{j}, the block weights e^{−ξ}P_{j}X_{a}P_{j}^{⊥}+ e^{ξ}P^{ ⊥}_{j} X_{a}P_{j} (with e^{ξ} =ρ=√α/β >1) yield the exact skew-Hermitian plus Hermitian decompositions

```text
F_{j}^{∓1/2}X_{a}F_{j}^{±1/2} = X_{a,diag} + cosh ξ X_{a,oﬀ}∓sinh ξ H_{oﬀ}(X_{a}),
```

with the minus sign for the inverse map ϕ_{j} (M_{j,a}^{−}) and the plus sign for the forward map ψ_{j} (M_{j,a}^{+}). For any matrix M =A + H ∈𝔤𝔩(3, ℂ) (A∈𝔰𝔲(3), H =H^{∗}), the projective tangent vector to t→→[e^{tM}ϕ] in T_{[ϕ]}ℂP^{2∼}=ϕ^{⊥} is P_{ϕ}⊥Mϕ=P_{ϕ}⊥Aϕ + P_{ϕ}⊥Hϕ. Since [H, P_{ϕ}]=HP_{ϕ}−P_{ϕ}H ∈ 𝔰𝔲(3) obeys [H, P_{ϕ}]ϕ=Hϕ −⟨ϕ|H|ϕ⟩ϕ=P_{ϕ}⊥Hϕ, the smooth ray-dependent skew-Hermitian generator

```text
Y_{j,a}^{∓}([ϕ]) := X_{a,diag} + cosh ξ X_{a,oﬀ}∓sinh ξ[H_{oﬀ}(X_{a}),P_{ϕ}] ∈ 𝔰𝔲(3)
```

produces the exact same projective tangent vector at [ϕ] as M_{j,a}^{∓}. Expanding Y_{j,a}^{∓}([ϕ]) =

∑_{b}^{8}_{=1}C_{j,ab}^{∓} ([ϕ])X_{b} with C_{j,ab}^{∓} ([ϕ]) := ⟨X_{b}, Y_{j,a}^{∓}([ϕ])⟩_{HS} therefore yields the exact first-order Killing-field chain rules

```text
∑8
𝒟_{a}(f∘ϕ_{j})([ψ]) = C_{j,ab}^{−} (ϕ_{j}([ψ])) (𝒟_{b}f)(ϕ_{j}([ψ])),
b=1
∑8
𝒟_{a}(g ∘ψ_{j})([ψ]) = C_{j,ab}^{+} (ψ_{j}([ψ])) (𝒟_{b}g)(ψ_{j}([ψ])).
b=1
```

As the ray [ϕ] varies under e^{tXc}, P_{e}tXc_{ϕ} =e^{tXc}P_{ϕ}e^{−tXc} gives 𝒟_{c}P_{ϕ} =[X_{c}, P_{ϕ}] and 𝒟_{d}𝒟_{c}P_{ϕ} = [X_{c}, [X_{d}, P_{ϕ}]] (since 𝒟_{c} differentiates P_{ϕ} while X_{c} is fixed), so the scalar coefficient matrices obey

```text
(𝒟_{c}C_{j,ab}^{∓} )([ϕ]) = ∓sinh ξ⟨X_{b},[H_{oﬀ}(X_{a}), [X_{c}, P_{ϕ}]]⟩_{HS},
(𝒟_{d}𝒟_{c}C_{j,ab}^{∓} )([ϕ]) = ∓sinh ξ⟨X_{b},[H_{oﬀ}(X_{a}), [X_{c}, [X_{d}, P_{ϕ}]]]⟩_{HS}.
```

Differentiating the first-order chain rule via the scalar pullback

```text
∑8
𝒟_{b}(C_{j,aa}^{∓}_{′}∘ϕ_{j}) = C_{j,bb}^{∓}_{′}(ϕ_{j}) (𝒟_{b}′C_{j,aa}^{∓}_{′})(ϕ_{j})
b^{′}=1
```

yields the exact second- and third-order tensor expansions

```text
𝒟_{b}𝒟_{a}(f∘ϕ_{j}) = ∑C_{j,bb}^{−}_{′}C_{j,aa}^{−}_{′}(𝒟_{b}′𝒟_{a}′f) +∑C_{j,bb}^{−}_{′}(𝒟_{b}′C_{j,aa}^{−}_{′})(𝒟_{a}′f),
a∑^{′},b^{′} a^{′},b^{′} ∑
𝒟_{c}𝒟_{b}𝒟_{a}(f∘ϕ_{j}) = C_{j,cc}^{−}_{′}C_{j,bb}^{−}_{′}C_{j,aa}^{−}_{′}(𝒟_{c}′𝒟_{b}′𝒟_{a}′f) + C_{j,cc}^{−}_{′}(𝒟_{c}′C_{j,bb}^{−}_{′})C_{j,aa}^{−}_{′}(𝒟_{b}′𝒟_{a}′f)
+∑C_{j,cc}^{−}_{′}C_{j,bb}^{−}_{′}(𝒟_{c}′C_{j,aa}^{−}_{′})(𝒟_{b}′𝒟_{a}′f) +∑C_{j,cc}^{−}_{′}C_{j,bb}^{−}_{′}(𝒟_{b}′C_{j,aa}^{−}_{′})(𝒟_{c}′𝒟_{a}′f)
+∑C_{j,cc}^{−}_{′}(𝒟_{c}′C_{j,bb}^{−}_{′})(𝒟_{b}′C_{j,aa}^{−}_{′})(𝒟_{a}′f) +∑C_{j,cc}^{−}_{′}C_{j,bb}^{−}_{′}(𝒟_{c}′𝒟_{b}′C_{j,aa}^{−}_{′})(𝒟_{a}′f),
```

evaluated at ϕ_{j}([ψ]) (and identically for g∘ψ_{j} with C_{j}^{+} at ψ_{j}([ψ])). We now establish every required norm bound analytically over all of ℂP^{2} for both signs C_{j}^{−} and C_{j}^{+}:

<!-- Source PDF page 133 -->

(i) Uniform operator norm ‖C_{j}^{∓}([ϕ])‖_{op}≤ρ on all of ℂP^{ 2}: Every U ∈S(U(1)×U(2)) stabilizing [e_{j}] acts orthogonally on 𝔰𝔲(3) via Ad_{U} while commuting with X→→X_{diag}, X_{oﬀ}, H_{oﬀ}(X) and satisfying Y_{j,a}^{∓}([Uϕ]) = Ad_{U}Y_{j,}^{∓}_{AdU−1a}([ϕ]). Hence the singular values of C_{j}^{∓}([ϕ]) depend

solely on x := x_{j}([ϕ]) ∈[0, 1], reducing to j= 0 and ϕ(x) = (√x,√1 −x, 0)^{⊤}. In the Gell-Mann basis, G^{∓}(x) := C_{0}^{∓}(C_{0}^{∓})^{⊤} decouples into five explicit blocks (with R := ρ^{2}≥1): for C_{0}^{−}, eigenvalues 1, R^{−1}(1 + x(R −1))^{2}, 1 + x(R −1), R^{−1}(1 + x(R −1)) (all in [R^{−1}, R]),

plus two identical 2 × 2 blocks $\begin{pmatrix}G_{33}^-&G_{35}^-\\ G_{35}^-&1\end{pmatrix}$ obeying

$$
\begin{aligned}4R(R-G^-_{33})&=(1-x)(R-1)(3R+1)\ge0,\\4R[(R-G^-_{33})(R-1)-(G^-_{35})^2]&=(1-x)(R-1)^2(3R+1-x)\ge0;\end{aligned}
$$

for C_{0}^{+}, eigenvalues 1, R^{−1}(1 + (1 −x)(R −1))^{2}, 1 + (1 −x)(R −1), R^{−1}(1 + (1 −x)(R −1)) (all in [R^{−1}, R]), plus two identical 2 × 2 blocks obeying

$$
\begin{aligned}4R(R-G_{33}^+)&=(R-1)((3+x)R+1+3x)\ge0,\\ 4R\big[(R-G_{33}^+)(R-1)-(G^+_{35})^2\big]&=(R-1)^2((3+x)R+1+2x+x^2)\ge0.\end{aligned}
$$

By Sylvester’s criterion on the 2 × 2 blocks, G^{∓}(x)≤ρ^{2}I_{8} for every x∈[0, 1] and ρ≥1, proving ‖C_{j}^{∓}([ϕ])‖_{op}≤ρ everywhere on ℂP^{ 2}.

(ii) Uniform first- and second-derivative bounds via the 𝔰𝔲(3) Casimir: Every off-diagonal

X_{oﬀ} ∈ 𝔰𝔲(3) has rank ≤ 2 of the form |e_{j}⟩⟨u| −|u⟩⟨e_{j}| (u ∈ e^{⊥}_{j}), so H_{oﬀ}(X) = |e_{j}⟩⟨u| + |u⟩⟨e_{j}| obeys ‖H_{oﬀ}(X)‖_{op} =‖u‖_{2} = \frac{1}{\sqrt{2}}‖X_{oﬀ}‖_{HS} ≤ \frac{1}{\sqrt{2}}‖X‖_{HS}. Thus for any Q∈M_{3}(ℂ),

‖[H_{oﬀ}(X), Q]‖_{HS}≤2‖H_{oﬀ}(X)‖_{op}‖Q‖_{HS}≤√2‖Q‖_{HS}‖X‖_{HS}, giving

$$
\begin{aligned}\|\mathcal D_c C_j^\mp([\phi])\|_{\mathrm{op}}&\le\sqrt2\sinh\xi\,\|[X_c,P_\phi]\|_{\mathrm{HS}},\\ \|\mathcal D_d\mathcal D_c C_j^\mp([\phi])\|_{\mathrm{op}}&\le\sqrt2\sinh\xi\,\|[X_c,[X_d,P_\phi]]\|_{\mathrm{HS}}.\end{aligned}
$$

By the exact 𝔰𝔲(3) Casimir identity ∑^{8}_{c=1}[X_{c}, [X_{c}, A]] = −6(A−(tr A)/(3)I_{3}) and skew-adjointness of ad_{Xc} on (M_{3}(ℂ), ⟨·, ·⟩_{HS}), we obtain identically at every [ϕ] ∈ℂP^{2}:

```text
∑8 ‖‖ ‖‖ ‖‖‖ ‖‖‖_{2}
[X_{c}, P_{ϕ}]^{2}_{HS} = 6 P_{ϕ} −(1)/(3)I_{3} = 4,
c=1^{HS}
∑8 ‖‖ ‖‖ ∑8 ‖‖ ‖‖
[X_{c}, [X_{d}, P_{ϕ}]]^{2}_{HS} = 6 [X_{d}, P_{ϕ}]^{2}_{HS} = 24.
c,d=1 d=1
```

Hence uniformly over all [ϕ] ∈ℂP^{2} (for both C_{j}^{−} and C_{j}^{+}),

$$
\begin{aligned}
\sqrt{\sum_{c=1}^8\|\mathcal{D}_c C_j^{\mp}([\phi])\|_{\mathrm{op}}^2}
&\le 2\sqrt{2}\,\sinh\xi = \mathrm{sh}\,K_{C1},\\
\sqrt{\sum_{c,d=1}^8\|\mathcal{D}_d\mathcal{D}_c C_j^{\mp}([\phi])\|_{\mathrm{op}}^2}
&\le 4\sqrt{3}\,\sinh\xi < 8\,\sinh\xi = \mathrm{sh}\,K_{C2}.
\end{aligned}
$$

(iii) Uniform coordinate-derivative bounds on all of ℂP^{2}: By the same S(U(1) × U(2)) equivariance, evaluating at ϕ(x) = (√x,√1 −x, 0)^{⊤} yields identically on all of ℂP^{2} (

$$
\begin{gathered}x=x_j([\phi])\in[0,1])\colon\\ |\vec D x_j|^2=2x(1-x)\le\frac12=d_1^2,\qquad|\vec D^2 x_j|^2=4x^2-2x+2\le4=d_2^2,\\ |\vec D^3 x_j|^2=-8x^2+10x+10\le\frac{105}8<24=d_3^2.\end{gathered}
$$

<!-- Source PDF page 134 -->

In particular, correcting the inverse-pullback sign to −sinh ξ leaves every stated norm constant (ρ, K_{C1}= 2√2, K_{C2}= 8, d_{1}= \frac{1}{\sqrt{2}}, d_{2}= 2, d_{3}= 2√6) unconditionally valid over all of ℂP^{2} (and

independently cross-checked against finite-difference third derivatives and 2,000 random ℂP^{2} points in verify_12 [12.1]). Applying submultiplicativity ‖MU‖_{F} ≤‖M‖_{op}‖U‖_{F} to each of the two second-order and six third-order tensor terms in the chain rule yields pointwise |D^{2}(f ∘ ϕ_{j})|≤ρ^{2}|D̃^{2}f| + ρ sh K_{C1}|Df̃ | and |D^{3}(f∘ϕ_{j})|≤ρ^{3}|D̃^{3}f| + 3ρ^{2}sh K_{C1}|D̃^{2}f| + (ρ(sh K_{C1})^{2}+ ρ^{2}sh K_{C2})|Df̃ | (and identically for g∘ψ_{j}). By convexity of p →→∑^{2}_{j=0}(1−sp_{j})^{−4} on the simplex

∆_{2}, max_{ℂP} 2∑^{2}_{j=0}W_{j} =W_{sum}(η)= (α^{3})/(β^{2})+ 2(β^{2})/(α) (attained at vertices). Applying the Leibniz and chain rules up to third order to 𝒟_{c}𝒟_{b}𝒟_{a}(W_{j}(f∘ϕ_{j})), applying pointwise Cauchy–Schwarz over j∈{0, 1, 2} to the leading third-order term (||∑_{j}W_{j}A_{j}||^{2}≤W_{sum}(η) ∑_{j}W_{j}|A_{j}|^{2}), and changing variables u = ϕ_{j}(ψ) (W_{j}(ψ) dµ(ψ) = p_{j}(u) dµ(u), which sums over j to ∑_{j}p_{j}(u) = 1) while

bounding lower-order terms via J_{ϕj}(ψ)^{−1/2}= ρ(1−sx_{j})^{3/2} and (1−sx_{j})^{−1}≤ρ^{2} plus the Poincaré bounds (8.143) yields ‖(−∆_{Cas})^{3/2}(ℳ_{Lud}f)‖_{L}2≤M_{3}(η)‖(−∆_{Cas})^{3/2}f‖_{L}2 on H_{0}^{3}(ℂP^{ 2}). Dually, for ℳ^{∗}_{Lud}g=∑_{j}(β + cx_{j})(g ∘ψ_{j}) (replacing g by g̃=g −∫g dµ), pointwise Cauchy–Schwarz uses ∑_{j}p_{j} = 1 and changing variables u = ψ_{j}(ψ) (p_{j}(ψ) dµ(ψ) = W_{j}(u) dµ(u), summing

to ≤ W_{sum}(η)) while lower-order terms use |⃗D^{k}p_{j}| ≤ cd_{k} and J_{ψj}(ψ)^{−1/2} = √J_{ϕj}(u) ≤ ρ^{2},

yielding ‖(−∆_{Cas})^{3/2}(ℳ^{∗}_{Lud}g)‖_{L}2 ≤ M_{3}^{∗}(η)‖(−∆_{Cas})^{3/2}g‖_{L}2 with the exact constants (8.144). Since T commutes with ∆_{Cas}, ‖(−∆_{Cas})^{3/2}(Tf)‖_{L}2≤λ_{S}‖(−∆_{Cas})^{3/2}f‖_{L}2, establishing (8.145). Under κ_{3} <1 and c_{0} >0, the Neumann series ρ_{∞} =1 +∑^{∞}_{k=0}(𝒫^{∗})^{k}[q(W −1)] converges in

H^{3}(ℂP^{2}) with ‖(−∆_{Cas})^{3/2}(ρ_{∞}−1)‖_{L}2≤ (q‖(−∆_{Cas})^{3/2}W‖_{L2})/(1−κ_{3}), and (8.143) proves (8.146). As c ↓0,

ρ = 1+O(c), M_{3}(η), M_{3}^{∗}(η) = 1+O(c), and ‖(−∆_{Cas})^{3/2}W‖_{L}2= O(c^{2}), so κ_{3}< 1, κ^{∗}_{3}< 1, c_{0}> 0 hold for every fixed q∈(0, 1) at sufficiently large η<1, and likewise for every fixed η∈(0, 1) at sufficiently small q> 0.

(c) By SU(3)-invariance of ∆_{Cas}, diagonalize H̃ = diag(1, −̃b_{1}, −̃b_{2}), set q_{s}:= 1 −s_{b}∈(0, 1), c_{1} := 1+ ̃b_{1} > 1, c_{2} := 1+ ̃b_{2} > 1, and r_{i} := q_{s}/c_{i} ∈ (0, q_{s}) ⊂ (0, 1). Then f([ϕ]) := ⟨ϕ|( H̃ −s_{b}I_{3})|ϕ⟩ = q_{s}−c_{1}x_{1}−c_{2}x_{2} vanishes only where x_{0} = 1−x_{1}−x_{2} ≥ s_{b} > 0 and x_{1} + x_{2}> 0, so ∇f ≠ 0 everywhere on {f = 0} and g ̃_{H}= f_{+}^{3} ∈C^{2,1}(ℂP^{ 2}) ⊂H^{3}(ℂP^{ 2}) has zero boundary terms in ∫_{ℂP2} |⃗D(∆_{Cas}g ̃_{H})|^{2} dµ. Since the support triangle {x_{1}/r_{1} + x_{2}/r_{2}≤1} lies strictly inside the simplex ∆_{2}, substituting x_{i}=r_{i}u_{i} against the Haar density 2 dx_{1} dx_{2} yields ∫_{ℂP2} g ̃_{H}dµ = 2r_{1}r_{2}q_{s}^{3}∫∫_{u1+u2≤1}(1 −u_{1} −u_{2})^{3} du_{1} du_{2}= (q_{s}^{5})/(10c_{1}c_{2}) = (3q_{s}^{5})/(10)I_{Haar}( ̃H). Applying (8.149)

to g ̃_{H} and integrating |⃗D(∆_{Cas}g ̃_{H})|^{2}= 2x_{1}(1−x_{1})L^{2}_{1}−4x_{1}x_{2}L_{1}L_{2}+2x_{2}(1−x_{2})L^{2}_{2} (L := ∆_{Cas}g ̃_{H}) over the support triangle gives the exact closed-form identity (verify_12 [12.1])

```text
‖(−∆_{Cas})^{3/2}g ̃_{H}‖^{2}_{L2} = (2q_{s}^{5})/(35c_{1}c_{2})[504(c_{1} + c_{2})(c^{2}_{1}+ c^{2}_{2}) −1064q_{s}(c^{2}_{1}+ c_{1}c_{2}+ c^{2}_{2})
+ 1212q_{s}^{2}(c_{1}+ c_{2}) −681q_{s}^{3}].
```

Specializing c_{1}= c_{2}= q_{s}/r and dividing by q_{s}^{6} immediately gives (i). For (ii), since c_{1}, c_{2}> 1 > q_{s}> 0, we have c^{2}_{1}+ c_{1}c_{2} + c^{2}_{2}> (3)/(2)(c_{1} + c_{2}) and thus 1064q_{s}(c^{2}_{1}+ c_{1}c_{2} + c^{2}_{2}) > 1596q_{s}(c_{1} + c_{2}) > 1212q_{s}^{2}(c_{1}+c_{2}), so all three lower-order terms in the bracket sum strictly below 0, leaving

‖(−∆_{Cas})^{3/2}g ̃_{H}‖^{2}_{L2} < (144)/(5)q_{s}^{5}((c_{1}+c_{2})(c_{1}^{2}+c_{2}^{2}))/(c_{1}c_{2}). Dividing by (∫g ̃_{H} dµ)^{2} = (q_{s}^{10})/(100c^{2}_{1}c_{2}^{2}) and applying the

exact quadratic bound c_{1}c_{2}(c^{2}_{1}+c^{2}_{2}) = c_{1}c_{2}[(c_{1} +c_{2})^{2} −2c_{1}c_{2}] ≤ (1)/(8)(c_{1} +c_{2})^{4} (attained at c_{1}= c_{2}) with c_{1} + c_{2}= 2 + ̃b_{1} + ̃b_{2}< 2 + 1/τ_{∗} yields

$$
\frac{\lVert(-\Delta_{\mathrm{Cas}})^{3/2}g_{\tilde H}\rVert_{L^2}^2}{\left(\int_{\mathbb CP^2}g_{\tilde H}\,d\mu\right)^2}<\frac{2880}{q_s^5}\cdot\frac{(c_1+c_2)^5}{8}<360\left(\frac{2+1/\tau_*}{1-s_b}\right)^5,
$$

whose square root is (8.147).

<!-- Source PDF page 135 -->

(d) Given σ ∈𝒮_{−}(ε) with ground eigenvector |ψ_{0}⟩, set r := (1)/(3)(ε)/(1+3ε) and apply (c)(i) to g_{r}.

Since ∫(𝒫^{T1}g_{r})ρ_{∞}dµ = ∫g_{r}ρ_{∞}dµ ≥ (c_{0}r^{2})/(10), choosing $T_1:=\left\lceil\frac{\frac52\log(1/r)+\log(40C_{\mathrm{Sob}}^{(3)}\sqrt{576/5}/c_0)}{\log(1/\kappa_3^*)}\right\rceil=$

O(log(1/ε)) gives (𝒫^{T1}g_{r})(x) ≥ (c_{0}r^{2})/(10) −2C_{Sob}^{(3)}(κ^{∗}_{3})^{T1}√(576)/(5r) ≥ (c_{0}r^{2})/(20) everywhere on ℂP^{2}. By

Theorem 8.29(c)(i) at d = 3 (√d^{2}(d −1)/(2δ) = 3/√δ), setting δ_{2} := (r)/(4)ρ^{−2T1} and T_{2} :=

$\left\lceil\frac{\frac12\log(1/\delta_2)+\log3}{\log(1/\theta_{\mathrm{pur}})}\right\rceil=O(\log(1/\varepsilon))$ guarantees ∑_{w2∈𝒢2}tr E_{w2}≥3 −1 = 2 on 𝒢_{2}:= {w_{2}∈ℬ^{T2}: 1 −

λ_{max}( Ê_{w2}) ≤δ_{2}}. Accepting S(σ) := {w_{1}w_{2}∈ℬ^{T1+T2}: w_{2}∈𝒢_{2}, [̂v_{1}(w_{1}, u_{1}(w_{2}))] ∈B_{FS}(ψ_{0}, r)} guarantees every leaf obeys δ( Ê_{w}, [ψ_{0}])≤r +(δ_{2})/(1−δ_{2})ρ^{2T1} ≤ (3)/(2)r= (ε)/(2(1+3ε)) (hence tr(σ ̂E_{w})≤−(1)/(2)ε

via Lemma 8.22(c)) and tr E_{S(σ)}≥(1 −δ_{2})∑_{w2∈𝒢2}tr(E_{w2})(𝒫^{T1}g_{r})([u_{1}(w_{2})]) ≥2(1 −δ_{2})(c_{0}r^{2})/(20) =

(c_{0})/(90)(1 −δ_{2})(ε^{2})/((1+3ε)^{2}) , proving (8.148).

We now establish the dimension-independent positive-part recursion, the exact Haar simplex formula, and our central anisotropic matrix-field functional V_{W} (H) controlling all transverse eigenvalue ratios b_{1}/b_{2}∈(0, ∞) simultaneously.

Lemma 8.40 (Dimension-Independent Positive-Part Recursion, Exact Matrix-Field Intertwining, and All-Anisotropy Contraction). Let ℐ_{p,η,0} be a passive coherent Lüders instrument on M_{d}(ℂ) with symmetric finite control alphabet 𝒰 (p_{u}= p_{0}= (1−q)/(A)), readout weight q∈(0, 1), blur η∈(0, 1), and per-control depolarization p ∈[0, 1). For every T ≥0 and every H∈Herm(ℂ^{d}), define the positive-part pairing functional

```text
F_{T}^{(p)}(H) := (1)/(d) ∑(tr(H E_{w}^{(p,η,0)})) . (8.150)
w∈ℬ^{T+}
```

(a) Exact positive-part recursion, continuity, and Haar simplex law (all d ≥ 2): Defining

the positive linear operator ℒ_{p} on nonnegative positively 1-homogeneous functionals F :

$$
\begin{aligned}&\mathrm{Herm}(\mathbb C^d)\to\mathbb R_{\ge0}\ \text{by}\\ (\mathcal L_p F)(H)&:=\frac{1-q}A\sum_{u\in\mathcal U} F(\tilde\Phi_u^{(p)}(H))+q\sum_{j=0}^{d-1}F(F_j^{1/2}HF_j^{1/2}),\\ \tilde\Phi_u^{(p)}(H)&:=(1-p)V_uHV_u^*+p\,\frac{\operatorname{tr}H}d I_d,\end{aligned}\tag{8.151}
$$

one has F_{T}^{(p}_{+1}^{)} = ℒ_{p}F^{ (}_{T}^{p)} identically for all T ≥ 0 (in the manuscript’s word convention

E_{bw}= Φ^{†}_{b}(E_{w})), F^{ (}_{T}^{p}_{+1}^{)} (H) ≥F^{ (}_{T}^{p)}(H) for all T ≥0, and |F^{ (}_{T}^{p)}(H) −F^{ (0)}_{T} (H)| ≤2Tp‖H‖_{op} for all T ≥0 and H∈Herm(ℂ^{d}). Moreover, for every H∈ℋ_{1}^{+}(d) with eigenvalues a > 0 and −b_{1}, . . . , −b_{d−1}< 0,

```text
∫ ( )_{a}d
I_{Haar}(H) := ⟨ϕ|H|ϕ⟩_{+}dµ(ϕ) = ∏_{d−1} . (8.152)
^{ℂPd−1d} i=1^{(a + bi)}
```

(b) Exact noiseless fixed point, matrix-field intertwining, control loss, and depolarization monotonicity (d = 3): Assume d = 3 and that (q, η) lies in the H^{3}(ℂP^{2}) Sobolev-contractive regime of Lemma 8.39(b) with c_{0}≤ρ_{∞}≤C_{∞}:= 2 −c_{0}. Set

$$
U_0(H):=\int_{\mathbb CP^2}(\langle\phi|H|\phi\rangle)_+\rho_\infty([\phi])\,d\mu(\phi)\qquad(H\in\mathrm{Herm}(\mathbb C^3)).
$$

Then ℒ_{0}U_{0}=U_{0} identically on all of Herm(ℂ^{3}) and c_{0}I_{Haar}(H)≤U_{0}(H)≤C_{∞}I_{Haar}(H). For any continuous Hermitian matrix field W : ℂP^{2}→Herm(ℂ^{3}), define the functional

$$
V_W(H):=\int_{\mathbb CP^2}\mathbf1_{\{\langle\psi|H|\psi\rangle>0\}}\,\operatorname{tr}\big(W([\psi])\,(-H)\big)\,d\mu(\psi)\qquad(H\in\operatorname{Herm}(\mathbb C^3)).\tag{8.153}
$$

<!-- Source PDF page 136 -->

Then V_{W} obeys the exact intertwining identity (ℒ_{0}V_{W} )(H)=V_{𝒬matW} (H) for every H ∈ Herm(ℂ^{3}), where 𝒬_{mat}:= (1 −q)𝒯_{mat} + qℳ_{mat} acts on matrix fields by

$$
(\mathcal T_{\mathrm{mat}}W)([\psi]):=\frac1A\sum_{u\in\mathcal U}V_u^*W([V_u\psi])V_u,\qquad(\mathcal M_{\mathrm{mat}}W)([\psi]):=\sum_{j=0}^2\frac{F_j^{1/2}W(\phi_j([\psi]))F_j^{1/2}}{\det(F_j)\langle\psi|F_j^{-1}|\psi\rangle^3}.\tag{8.154}
$$

Now suppose W([ψ]) ∈ Herm_{+}(ψ^{⊥}) is a smooth positive transverse section obeying 0 < w_{min}P_{ψ}⊥ ≤ W([ψ]) ≤ w_{max}P_{ψ}⊥ everywhere on ℂP^{2}, fix τ_{∗} ∈ (0, 1), and define the anisotropic wedge and invariant domain

```text
Ω_{τ∗} := {H∈ℋ_{1}^{+}(3) : (a)/(b_{1} + b_{2}) ≤τ_{∗}}, 𝒟_{∗} := Ω_{ρ}2_{τ∗}∪Herm_{≤0}(ℂ^{3}).
```

Write r_{i}:= (a)/(a+b_{i}) (i = 1, 2) and c_{V} := w_{min} −(2)/(3)w_{max}τ_{∗}. Then:

(i) All-anisotropy equivalence: For every H∈ℋ_{1}^{+}(3), (w_{min}−(2)/(3)w_{max}(a)/(b_{1}+b_{2}))(b_{1}+b_{2})r_{1}r_{2}≤ V_{W} (H) ≤w_{max}(b_{1} + b_{2})r_{1}r_{2}. In particular, if w_{min}> (2)/(3)ρ^{2}τ_{∗}w_{max}, then V_{W} (H) > 0 on Ω_{ρ}2_{τ∗}, V_{W} (H) = 0 on Herm_{≤0}(ℂ^{3}), and V_{W} (H) ≥c_{V} (b_{1} + b_{2})r_{1}r_{2} on Ω_{τ∗}.

(ii) Domain invariance: For every H∈Ω_{τ∗} and p ∈[0, 1), every child H^{′}∈{Φ̃^{(}_{u}^{p)}(H), F^{ 1}_{j}^{/2}HF_{j}^{1/2}} queried by ℒ_{p} lies in 𝒟_{∗}.

(iii) One-step control loss: For every H∈Ω_{τ∗} and p ∈[0, 1) (provided c_{V} > 0),

```text
(ℒ_{p}U_{0})(H) ≥ U_{0}(H) −((1 −q)C_{∞}(1 + 2τ_{∗}))/(3c_{V})p V_{W} (H). (8.155)
```

(iv) Exact depolarization monotonicity: Whenever w_{min}≥((2)/(3)+τ_{∗})w_{max}, one has V_{W} (̃Φ^{(}_{u}^{p)}(H)) ≤

V_{W} (V_{u}HV_{u}^{∗}) for every H∈Ω_{τ∗}, every u ∈𝒰, and every p ∈[0, 1) (with V_{W}(̃Φ^{(}_{u}^{p)}(H)) = 0 = U_{0}(Φ̃_{u}^{(p)}(H)) whenever ^{̃Φ(}_{u}^{p)}(H) ≤0).

(c) Block decomposition, all-anisotropy contraction, pure-rational Weyl criterion, and small-c

existence on 𝒰_{36}: Decompose (𝒬_{mat}W)([ψ])=r_{P} ([ψ])P_{ψ}+ (𝒬_{vec}W)([ψ]) + R_{oﬀ}([ψ]) with respect to ℂ^{3} =ℂψ ⊕ψ^{⊥}, where (𝒬_{vec}W)([ψ]):=P_{ψ}⊥(𝒬_{mat}W)([ψ])P_{ψ}⊥ and R_{oﬀ}([ψ])= |ψ⟩⟨ξ([ψ])|+|ξ([ψ])⟩⟨ψ| with |ξ([ψ])⟩ := qP_{ψ}⊥(ℳ_{mat}W)([ψ])|ψ⟩∈ ψ^{⊥}. Set M_{oﬀ} := sup_{[ψ]∈ℂP} 2 ‖ξ([ψ])‖_{2}. Suppose w_{min} ≥((2)/(3)+ τ_{∗})w_{max} and there exist 0<θ_{V,min} ≤θ_{V} <1 such that θ_{V,min}W([ψ])≤(𝒬_{vec}W)([ψ])≤θ_{V} W([ψ]) on ψ^{⊥} for all [ψ]∈ℂP^{2}. Then for every H∈Ω_{τ∗} and every p ∈[0, 1),

```text
(ℒ_{p}V_{W} )(H) ≤ θ V_{W} (H), θ := θ_{V} +(2M_{oﬀ} τ_{∗}(1 + τ_{∗}) +(2)/(3)(θ_{V} −θ_{V,min})w_{max}τ_{∗})/(w_{min} −(2)/(3)w_{max}τ_{∗})√ .
(8.156)
```

For the explicit three-term section W([ψ]):=S_{0}([ψ]) + β_{1}S_{1}([ψ]) + β_{2}S_{2}([ψ]) (β_{1}, β_{2}>0, w_{min}= 1 +(1)/(3)β_{1}, w_{max}= 1 + β_{1} +(1)/(2)β_{2}) on 𝒰_{36}:

$$
\begin{aligned}
&\text{(i) Pure-rational reduction to the 2-dimensional Weyl triangle }\Delta_W
:=\{p_0\ge p_1\ge p_2\ge0,\ p_0+p_1+p_2=1\}:\ \text{Writing}\\
&\omega_m(p):=1+\beta_1\sum_l p_l^2+\beta_2p_m,\qquad
\tau_m(p):=\left(1+\tfrac{32}{225}\beta_1+\tfrac{16}{225}\beta_2\right)
+\tfrac{161}{225}\left(\beta_1\sum_l p_l^2+\beta_2p_m\right),\\
&p_{\phi_j,m}:=\frac{p_m/f_{j,m}}{\sum_l p_l/f_{j,l}},\qquad
\mu_m(p):=\sum_{j=0}^2\frac{f_{j,m}\,\omega_m(p_{\phi_j})}{\det(F_j)(\sum_l p_l/f_{j,l})^3},\quad\text{and}\\
&\nu_m(p):=\sum_{j=0}^2\frac{\left(f_{j,m}-(\sum_l p_l/f_{j,l})^{-1}\right)\omega_m(p_{\phi_j})}{\det(F_j)(\sum_l p_l/f_{j,l})^3},\quad
\text{the bundle inequalities }\theta_{V,\min}W<\mathcal Q_{\mathrm{vec}}W<
\end{aligned}
$$

θ_{V} W hold everywhere on ℂP^{2} if and only if, for d^{hi}_{m}:= θ_{V}ω_{m}−(1 −q)τ_{m}−qµ_{m} and

<!-- Source PDF page 137 -->

d_{m}^{lo} := (1 −q)τ_{m}+ qµ_{m}−θ_{V,min}ω_{m}, the four rational functions

```text
∑2
tr_{∗}(p) := (1 −p_{m})d^{∗}_{m}(p) > 0,
m=0
det_{∗}(p) := p_{0}d^{∗}_{1}d^{∗}_{2}+ p_{1}d^{∗}_{0}d^{∗}_{2}+ p_{2}d^{∗}_{0}d^{∗}_{1} > 0 (∗∈{hi,lo}) (8.157)
```

are strictly positive on ∆_{W} , while ‖ξ([ψ])‖^{2}_{2} = q^{2} ∑_{0≤m<n≤2}p_{m}p_{n}(ν_{m}(p)−ν_{n}(p))^{2} identically.

(ii) Analytic small-c contraction for every fixed q ∈ (0, 1): On 𝒰_{36}, (ℳ_{vec}S_{0})([ψ]) = S_{0} +c^{2}(18S_{1} +9S_{2} −12S_{0})+O(c^{3}) = S_{0} +c^{2}(18B_{1} +9B_{2} −(3)/(4)S_{0})+O(c^{3}) and ν_{m}^{(0)}(p) = 9c^{2}p_{m} + const(p) + O(c^{3}). Hence for every fixed q∈(0, 1) and all sufficiently small c = 1 −η> 0, choosing β_{1}:= (2025)/(32)(q)/(1−q)c^{2}, β_{2}:= (1)/(2)β_{1}, and small fixed τ_{∗}> 0 cancels the

O(c^{2}) anisotropy identically and yields θ_{V} = 1 −(3)/(4)qc^{2} + O_{q}(c^{3}), θ_{V} −θ_{V,min}= O_{q}(c^{3}), M_{oﬀ}= O(qc^{2}), and thus θ≤1 −(1)/(2)qc^{2}< 1.

Proof. (a) Splitting ℬ^{T+1}= {bw: b ∈ℬ,w∈ℬ^{T}}, using Hilbert–Schmidt adjointness tr(HE_{bw}) = tr(Φ_{b}(H)E_{w}) with Φ^{(}_{u}^{p)}(H) = p_{0}^{̃Φ}_{u}^{(p)}(H) and Φ^{(}_{m}^{η,}_{j}^{0)}(H) = qF^{ 1}_{j}^{/2}HF_{j}^{1/2}, and positive homogeneity (ax)_{+}=ax_{+} (a>0) immediately gives F_{T}^{(p}_{+1}^{)} =ℒ_{p}F^{ (}_{T}^{p)}. Depth monotonicity follows from E_{w}=∑_{b}E_{wb} and subadditivity of (·)_{+}, and the 2Tp‖H‖_{op} perturbation bound follows verbatim as in Lemma 8.35(a) because the factor of d in ∑_{w∈ℬ}Ttr(∆E_{w}^{(p)}) ≤dTp cancels (1)/(d) in (8.150). For (8.152), diagonalizing H =diag(a, −b_{1}, . . . , −b_{d−1}), the squared coordinates (x_{1}, . . . , x_{d−1}) of a Haar-random ray [ϕ] ∈ ℂP^{d−1} follow the uniform simplex law (d −1)! dx_{1} · · · dx_{d−1} on {x_{i} ≥0,∑x_{i} ≤1}. Writing ⟨ϕ|H|ϕ⟩=a(1 −∑^{d}_{i=1}^{−1}x_{i}/r_{i}) with r_{i} := (a)/(a+b_{i}) ∈(0, 1) and substituting x_{i}= r_{i}u_{i} gives

```text
(d∏−1 ) ∫ ( ∑d−1 )
I_{Haar}(H) = (d −1)! a r_{i} 1 − u_{i} du_{1} · · · du_{d−1}
i=1^{∆d−1} i=1
(d∏−1 )_{ad}
= (d −1)! a r_{i} (1)/(d!) = ∏_{d−1} .
i=1^{d} i=1^{(a + bi)}
```

(b) Integrating the pure-state identity

```text
∑(tr(Φ^{(0)}_{b} (H) |ψ⟩⟨ψ|)) = (𝒫f_{H})([ψ]) (f_{H}([ϕ]) := (⟨ϕ|H|ϕ⟩)_{+})
b∈ℬ^{+}
```

against ρ_{∞}([ψ]) dµ(ψ) and applying 𝒫^{∗}ρ_{∞} = ρ_{∞} proves ℒ_{0}U_{0} = U_{0} on all of Herm(ℂ^{3}). For the intertwining identity (ℒ_{0}V_{W} )(H) = V_{𝒬matW} (H), substituting ϕ = V_{u}ψ (dµ(ϕ) = dµ(ψ)) gives V_{W} (V_{u}HV_{u}^{∗}) = V_{Vu}∗_{W(Vu·)Vu}(H), while substituting ϕ = ϕ_{j}([ψ]) = [F^{ −}_{j}^{1/2}ψ] (dµ(ϕ) =

$\frac{d\mu(\psi)}{\det(F_j)\langle\psi|F_j^{-1}|\psi\rangle^3}$ ) uses the exact indicator identity

$$
\langle\phi_j(\psi)|F_j^{1/2}H F_j^{1/2}|\phi_j(\psi)\rangle=\frac{\langle\psi|H|\psi\rangle}{\langle\psi|F_j^{-1}|\psi\rangle}\quad\Longrightarrow\quad\mathbf1_{\{\langle\phi_j(\psi)|F_j^{1/2}H F_j^{1/2}|\phi_j(\psi)\rangle>0\}}=\mathbf1_{\{\langle\psi|H|\psi\rangle>0\}}
$$

together with tr(W(ϕ_{j}(ψ))F_{j}^{1/2}(−H)F_{j}^{1/2}) = tr(F_{j}^{1/2}W(ϕ_{j}(ψ))F_{j}^{1/2}(−H)) to give V_{W} (F_{j}^{1/2}HF_{j}^{1/2}) = $V_{J_{\phi_j}F_j^{1/2}W\circ\phi_j F_j^{1/2}}(H)$. Summing over controls and readouts proves ℒ_{0}V_{W} =V_{𝒬matW} identically

on all of Herm(ℂ^{3}).

Now write −H= H_{−}−H_{+} with H_{+}:=a|u_{0}⟩⟨u_{0}| ≥0 and H_{−}:=b_{1}|u_{1}⟩⟨u_{1}| + b_{2}|u_{2}⟩⟨u_{2}| ≥ 0, and let R_{+}(H) := {[ψ] ∈ ℂP^{2} : ⟨ψ|H|ψ⟩ > 0} (Haar volume µ(R_{+}(H)) = r_{1}r_{2}). On R_{+}(H), direct simplex integration gives ∫_{R+}tr(P_{ψ}⊥(−H)) dµ = ∫_{R+}(−tr H+ ⟨ψ|H|ψ⟩) dµ =

<!-- Source PDF page 138 -->

(b_{1} + b_{2} −(2)/(3)a)r_{1}r_{2} and ∫_{R+}tr(P_{ψ}⊥H_{+}) dµ=∫_{R+}a(x_{1} + x_{2}) dµ= (a(r_{1}+r_{2}))/(3)r_{1}r_{2} ≤ (2)/(3)ar_{1}r_{2}. Since 0 ≤ W −w_{min}P_{ψ}⊥ ≤ (w_{max}−w_{min})P_{ψ}⊥ and H_{±} ≥ 0, we have pointwise tr(W(−H)) ≥ w_{min} tr(P_{ψ}⊥(−H))−(w_{max} −w_{min}) tr(P_{ψ}⊥H_{+}) and tr(W(−H)) ≤w_{max} tr(P_{ψ}⊥H_{−}) ≤w_{max}(b_{1} + b_{2}); integrating over R_{+}(H) gives

```text
(w_{min}(b_{1} + b_{2}) −(2)/(3)w_{max} a)r_{1}r_{2} ≤ V_{W} (H) ≤ w_{max}(b_{1} + b_{2})r_{1}r_{2},
```

proving (i). For (ii), fix H ∈Ω_{τ∗}. For every readout j, F_{j}^{1/2}HF_{j}^{1/2} retains signature (+, −, −) by Sylvester’s law of inertia, and Ostrowski’s congruence bounds give a^{′}≤αa, b^{′}_{i}≥βb_{i}, hence

(a^{′})/(b^{′}_{1}+b^{′}_{2}) ≤ (α)/(β)(a)/(b_{1}+b_{2}) ≤ρ^{2}τ_{∗}. For every control u, tr H =a −b_{1} −b_{2}<0, so either ^{̃Φ(}_{u}^{p)}(H)≤0 or

^{̃Φ}_{u}^{(p)}(H)∈Ω_{τ∗} ⊂Ω_{ρ}2_{τ∗}, proving (ii). For (iii), on R_{+}(H_{u}) (H_{u}:=V_{u}HV_{u}^{∗}), 0<⟨ϕ|H_{u}|ϕ⟩≤a

implies ⟨ϕ|H_{u}|ϕ⟩−(tr H)/(3) ≤a+(b_{1}+b_{2}−a)/(3) ≤ (1+2τ∗)/(3)(b_{1}+b_{2}), whence (⟨ϕ|Φ̃^{(}_{u}^{p)}(H)|ϕ⟩)_{+}−(⟨ϕ|H_{u}|ϕ⟩)_{+}≥ −p(1+2τ∗)/(3)(b_{1}+ b_{2}) on R_{+}(H_{u}) (and ≥ 0 outside R_{+}(H_{u})). Integrating against ρ_{∞} ≤ C_{∞} over

µ(R_{+}(H_{u}))=r_{1}r_{2} and applying (i) proves (8.155). For (iv), tr H <0 implies R_{+}(Φ̃^{(}_{u}^{p)}(H))⊆ R_{+}(H_{u}). Pointwise on R_{+}(H_{u}), tr(P_{ψ}⊥(−H_{u})) > b_{1} +b_{2} −a and tr(P_{ψ}⊥H_{u,+}) ≤ a, so tr(W([ψ])(−H_{u})) > (w_{min} −w_{max}τ_{∗})(b_{1} + b_{2}) ≥ (2)/(3)w_{max}(b_{1} + b_{2}) ≥ (−tr H)/(3)tr(W([ψ])) (as tr W ≤ 2w_{max}). Therefore the integrand is strictly positive on R_{+}(H_{u}) and decreases pointwise when replacing −H_{u} by −Φ̃^{(}_{u}^{p)}(H) = (1 −p)(−H_{u}) + p(−tr H)/(3)I_{3}, proving V_{W} (Φ̃^{(}_{u}^{p)}(H)) ≤V_{W}(H_{u}).

(c) By (b)(iv) and exact intertwining, (ℒ_{p}V_{W} )(H) ≤(ℒ_{0}V_{W} )(H) = V_{rP Pψ}(H)+V_{𝒬vecW} (H)+ V_{Roﬀ}(H). First, r_{P} ([ψ])=q⟨ψ|(ℳ_{mat}W)([ψ])|ψ⟩≥0 gives tr(r_{P} P_{ψ}(−H))=−r_{P} ⟨ψ|H|ψ⟩≤0 on R_{+}(H), so V_{rP Pψ}(H) ≤0. Second, on R_{+}(H), b_{1}x_{1} + b_{2}x_{2}< ax_{0}≤a yields ‖P_{ψ}⊥H|ψ⟩‖^{2}_{2}≤

$$
\langle\psi|H^2|\psi\rangle=a^2x_0+b_1^2x_1+b_2^2x_2<a(a+b_1+b_2)\le\tau_*(1+\tau_*)(b_1+b_2)^2,\ \text{so }|\operatorname{tr}(R_{\mathrm{off}}([\psi])(-H))|=
$$

2| Re⟨ξ([ψ])|H|ψ⟩| ≤ 2M_{oﬀ}√τ_{∗}(1 + τ_{∗})(b_{1} +b_{2}), giving |V_{Roﬀ}(H)| ≤ 2M_{oﬀ}√τ_{∗}(1 + τ_{∗})(b_{1} + b_{2})r_{1}r_{2}. Third, θ_{V,min}W ≤𝒬_{vec}W ≤θ_{V} W on ψ^{⊥} gives tr((𝒬_{vec}W)(H_{−}−H_{+})) ≤θ_{V} tr(W(−H))+ (θ_{V} −θ_{V,min})w_{max} tr(P_{ψ}⊥H_{+}); integrating over R_{+}(H) (using ∫_{R+}tr(P_{ψ}⊥H_{+}) dµ ≤ (2)/(3)ar_{1}r_{2}) and dividing by V_{W} (H) ≥c_{V} (b_{1} + b_{2})r_{1}r_{2} proves (8.156).

For (i), diagonal phase invariance and coordinate-permutation symmetry of W and 𝒰_{36} reduce ℂP^{2} to the Weyl triangle ∆_{W} with real ψ = (√p_{0},√p_{1},√p_{2})^{⊤}. For W = S_{0}+ β_{1}S_{1}+ β_{2}S_{2}, ∑_{m}^{2}_{=0}p_{m}|u_{m}|^{2} ≤ max_{m<n}(p_{m}+ p_{n}) attains maximum (1)/(2) on u ∈ ψ^{⊥} (at p = ((1)/(2),(1)/(2), 0),

$$
\begin{aligned}
&u=\left(\tfrac1{\sqrt2},-\tfrac1{\sqrt2},0\right)),\quad
\text{giving } w_{\min}=1+\tfrac13\beta_1\ \text{and }w_{\max}=1+\beta_1+\tfrac12\beta_2.
\quad\text{Crucially, for every }u\in\psi^\perp\text{ and every }j\in\{0,1,2\},\\
&\langle F_j^{1/2}u\mid\phi_j(\psi)\rangle
=\frac{\langle u\mid\psi\rangle}{\sqrt{\langle\psi\mid F_j^{-1}\mid\psi\rangle}}=0,
\quad\text{so } F_j^{1/2}u\in\phi_j(\psi)^\perp
\end{aligned}
$$

automatically with zero projection loss! Combining this with Lemma 8.38(b) shows that on ψ^{⊥}, θ_{V} W −𝒬_{vec}W = P_{ψ}⊥diag(d^{hi}_{0}, d^{hi}_{1}, d_{2}^{hi})P_{ψ}⊥ (and analogously for d^{lo}). Its trace on ψ^{⊥} is tr(D)−⟨ψ|D|ψ⟩ = ∑^{2}_{m=0}(1−p_{m})d_{m}, and by the Cauchy–Binet identity on Λ^{2}(ψ^{⊥}) = ℂ(e_{1}∧e_{2}) (where |(e_{1}∧e_{2})_{m}|^{2} = p_{m} by the Hodge star on ℂ^{3}) its 2×2 determinant is p_{0}d_{1}d_{2}+p_{1}d_{0}d_{2}+p_{2}d_{0}d_{1}, proving (8.157) by Sylvester’s criterion. Similarly, P_{ϕ}⊥_{j}F^{ 1}_{j}^{/2}ψ =

(F_{j}^{1/2}−⟨ψ|F_{j}^{−1}|ψ⟩^{−1}F_{j}^{−1/2})ψ yields |ξ([ψ])⟩=qP_{ψ}⊥diag(ν_{0}, ν_{1}, ν_{2})|ψ⟩, whose squared norm is the exact variance q^{2} ∑_{m<n}p_{m}p_{n}(ν_{m} −ν_{n})^{2}. Part (ii) follows by expanding µ_{m}(p) and ν_{m}(p) at

β_{1}= β_{2}= 0 to order c^{2} (verify_12 [12.2]), which gives µ^{(0)}_{m}(p) = 1 + c^{2}(18 ∑_{l}p^{2}_{l}+ 9p_{m} −12) +

O(c^{3}) and ν_{m}^{(0)}(p)=9c^{2}p_{m}−3c^{2}(4 ∑_{l}p_{l}^{2}−1) + O(c^{3}); substituting β_{1} = (2025)/(32)(q)/(1−q)c^{2}, β_{2} = (1)/(2)β_{1}

cancels (1 −q)(64)/(225)(β_{1}B_{1} + β_{2}B_{2}) against qc^{2}(18B_{1} + 9B_{2}) identically, leaving (𝒬_{vec}W−W)= −(3)/(4)qc^{2}S_{0} + O_{q}(c^{3}) and M_{oﬀ} =O(qc^{2}), whence θ≤1 −(1)/(2)qc^{2} <1 for sufficiently small fixed τ_{∗} and c.

Assembling Lemmas 8.38–8.40 now yields the sharp passive qutrit theorem at linear control noise, closing the passive qutrit coherent Lüders pooled weight-exponent bracket to [2, 2] at linear noise p = Θ(ε).

<!-- Source PDF page 139 -->

Theorem 8.41 (Sharp Passive Qutrit Theorem at Linear Control Noise: Simultaneous Ω(ε^{2}) Pooled Weight and Θ(ε) Tolerance). Fix d = 3, a symmetric finite unitary control alphabet 𝒰 ⊂SU(3) (A=|𝒰|≥2, p_{u} = (1−q)/(A)) with spectral gap γ_{S} >0 on L^{2}_{0}(ℂP^{ 2}), and fixed readout blur η∈(0, 1) and readout branch weight q∈(0, 1) in the H^{3}(ℂP^{2}) Sobolev-contractive regime of Lemma 8.39(b) (κ_{3}<1, κ^{∗}_{3}<1, c_{0}>0, C_{∞}:=2 −c_{0}). Hold 𝒰, η, and branch weights p_{u}, q strictly fixed as ε ↓0.

(a) Uniform passive Ω(ε^{2}) pooled weight at linear noise p ≤c_{p}ε: Suppose (W, τ_{∗}, θ_{V} , θ_{V,min}, M_{oﬀ})

satisfies Lemma 8.40(b)–(c) with τ_{∗}∈(0, 1), w_{min}≥((2)/(3)+τ_{∗})w_{max}, w_{min}> (2)/(3)ρ^{2}τ_{∗}w_{max}, and combined contraction factor θ ∈(0, 1) in (8.156) (guaranteed unconditionally on 𝒰_{36} for every fixed q∈(0, 1) at all sufficiently small 1−η> 0 by Lemma 8.40(c)(ii), and explicitly certified below). Set c_{V} := w_{min}−(2)/(3)w_{max}τ_{∗} > 0 and define the fixed ε-independent base

depth T_{0}:= T_{1}^{(0)}+ T_{2}^{(0)} and positive constants

```text
[[[[[[(5)/(2)log((10(2+1/τ∗))/(9))+ log((120√10 C_{Sob}^{(3)})/(c_{0}))]]]]]]_{ (0)}
T_{1}^{(0)} :=_{∗} , δ_{2}^{(0)} := (τ_{∗})/(20)ρ^{−2T1} ,
^{log(1/κ}3^{)}
⌈ (0) ⌉ ( )
T_{2}^{(0)} := ((1)/(2)log(1/δ_{2} ) + log 30)/(log(1/θ_{pur})) , κ_{0} := (190,269)/(1,000,000) 1 −δ_{2}^{(0)} c_{0}, α := (κ_{0})/(2C_{∞}),
p_{max,0} := (κ_{0} τ_{∗}^{3})/(3 T_{0} (1 + 2τ_{∗})^{2}) , C := (α(1 −q)C_{∞}(1 + 2τ_{∗}))/(3(1 −θ)c_{V}), A{:= (αC_{∞}τ_{∗})/(3c_{V}), }
c_{p,τ} := (αc_{0})/(24Cw_{max}) = (c_{0}(1 −θ)c_{V})/(8(1 −q)C_{∞}(1 + 2τ_{∗})w_{max}), ε_{0} := min (4τ_{∗})/(1 + 2τ_{∗}),^{2p}_{c}^{max}_{p,τ}^{,0} ,
c_{p} := (^{c}p,τ)/(2(1 + 3ε_{0})), c_{W} := (αc_{0})/(8(1 + 3ε_{0})^{2}) , K_{depth} := (48Aw_{max}(1 + 3ε_{0}))/(αc_{0}),
(8.158)
```

together with the candidate-independent depth

```text
T(ε) := T_{0} + N(ε), N(ε) := ⌈(log(K_{depth}/ε))/(log(1/θ))⌉ = O_{q,η,γS}(log(1/ε)). (8.159)
```

Then for every 0<ε≤ε_{0}, every per-control depolarization 0≤p≤c_{p}ε, and every trace-one Hermitian σ ∈𝒮_{−}(ε) (canonical or general, with ground eigenvector |ψ⟩), accepting the leaf subset

```text
S(σ) := {w∈ℬ^{T(ε)} : δ( ̂E_{w}^{(p,η,0)},[ψ])< (ε)/(2(1 + 3ε))}
```

of the unmodified full passive tree ℬ^{T(ε)} satisfies simultaneously

```text
tr(E_{S}^{(p,η,}_{(σ)}^{0)}) ≥ c_{W}ε^{2}, tr(σÊ_{S}^{(p,η,}_{(σ)}^{0)}) ≤−(1)/(2)ε (8.160)
```

(with every individual accepted leaf w∈S(σ) obeying tr(σÊ_{w}^{(p,η,0)}) < −(1)/(2)ε).

(b) Closure of the passive qutrit critical-exponent bracket and simultaneous double separation:

For every fixed quadratic budget W_{min} =c^{′}ε^{2} with 0<c^{′} ≤c_{W} (and hence every power budget W_{min}= ε^{2+ν} with fixed ν> 0 at all sufficiently small ε > 0), the unmodified passive qutrit coherent Lüders instrument attains

```text
p^{pool}_{crit}^{,unif}(ε; η, 0, c^{′}ε^{2}) = Θ(ε) (ε ↓0), (8.161)
```

<!-- Source PDF page 140 -->

closing the passive qutrit coherent Lüders pooled weight-exponent bracket [2, s^{∗}_{pool,ach}] completely to [2, 2] even at linear control noise p = Θ(ε) and matching Theorem 8.27(b)’s universal O(ε^{2}) ceiling to the exact order. On the exact same fixed instrument, passive classical confusion (λ = 1), every fixed partial dephasing λ ∈ (0, 1], and sharp readout (η=0) fail both the weight order (excluded for all s<s^{early}_{pool,low} =2(1 +(log(1/(1−q)))/(log Λ_{ctrl}))>2 even at p = 0) and the noise scale (capped at O(ε/ log(1/ε)) for every W_{min}> 0).

Proof. (a) Fix 0 < ε ≤ε_{0} and 0 ≤p ≤c_{p}ε. We prove in three steps that F_{T}^{(p}_{(}^{)}_{ε)}(H_{iso}(ψ, τ(ε))) ≥

(αc_{0})/(6)τ(ε)^{3} uniformly over all [ψ] ∈ℂP^{ 2}, where H_{iso}(ψ, τ) := |ψ⟩⟨ψ|−(1−τ)I_{3} and τ(ε) := (ε)/(2(1+3ε)).

Step 1 (Uniform anisotropic base bound at fixed depth T_{0} on ℋ_{1}^{+}(3)\Ω_{τ∗}). Let H ∈

ℋ_{1}^{+}(3)\Ω_{τ∗} be arbitrary; by positive 1-homogeneity of F^{ (}_{T}^{p}_{0}^{)} and U_{0}, normalize a = 1 so H̃ = H/a

has eigenvalues 1, −̃b_{1}, −̃b_{2} with ̃b_{1}+ ̃b_{2} < 1/τ_{∗}. Apply Lemma 8.39(c)(ii) to the anisotropic

$$
\begin{aligned}
&\text{cubic bump }g_{\widetilde H}\text{ at shift }s_b=\tfrac1{10}\ (1-s_b=\tfrac9{10}).
\ \text{By our choice of }T_1^{(0)}\text{ in (8.158)},\\
&2C_{\mathrm{Sob}}^{(3)}(\kappa_3^*)^{T_1^{(0)}}\cdot 6\sqrt{10}
\left(\frac{10(2+1/\tau_*)}{9}\right)^{5/2}\le\tfrac1{10}c_0,\quad\text{so }
(\mathcal P^{T_1^{(0)}}g_{\widetilde H})(x)\ge\tfrac9{10}c_0\int_{\mathbb CP^2}g_{\widetilde H}\,d\mu
=\tfrac{27}{100}\left(\tfrac9{10}\right)^5c_0 I_{\mathrm{Haar}}(\widetilde H)
\text{ for every }x\in\mathbb CP^2.\\
&\text{By Theorem 8.29(c)(i) at }d=3\text{ and our choice of }T_2^{(0)},\ \text{the purified set }\\
&\mathcal G_2^{(0)}:=\{w_2\in\mathcal B^{T_2^{(0)}}:1-\lambda_{\max}(\widehat E_{w_2}^{(0)})\le\delta_2^{(0)}\}
\quad\text{satisfies }\sum_{w_2\notin\mathcal G_2^{(0)}}\operatorname{tr}E_{w_2}^{(0)}
\le\frac3{\sqrt{\delta_2^{(0)}}}\theta_{\mathrm{pur}}^{T_2^{(0)}}\le\tfrac1{10},\\
&\text{hence }\sum_{w_2\in\mathcal G_2^{(0)}}\operatorname{tr}E_{w_2}^{(0)}\ge\tfrac{29}{10}.
\ \text{For every }w_2\in\mathcal G_2^{(0)}\text{ (with leading eigenvector }|u_1(w_2)\rangle\text{) and }w_1\in\mathcal B^{T_1^{(0)}},\\
&\text{setting }v_1:=K_{w_1}^*u_1(w_2)\text{ and using }\widetilde H\ge-\widetilde b_2 I_3>-\tfrac1{\tau_*}I_3
\text{ together with Lemma 8.22(d) }
(\|K_{w_1}\|_{\mathrm{op}}^2/\|v_1\|^2\le\rho^{2T_1^{(0)}})
\text{ and }\delta_2^{(0)}\le\tfrac1{20}<\tfrac12\text{ yields}
\end{aligned}
$$

$$
\frac{\operatorname{tr}(\tilde H E_{w_1w_2}^{(0)})}{(1-\delta_{w_2})\,\operatorname{tr}(E_{w_2}^{(0)})\lVert v_1\rVert^2}\ge\langle\hat v_1|\tilde H|\hat v_1\rangle-\frac{\delta_2^{(0)}}{1-\delta_2^{(0)}}\frac{\rho^{2T_1^{(0)}}}{\tau_*}\ge\langle\hat v_1|\tilde H|\hat v_1\rangle-\frac1{10}.
$$

Since 0 ≤⟨v̂_{1}|( H̃−(1)/(10)I_{3})|v̂_{1}⟩≤ (9)/(10) whenever positive, y_{+}≥((10)/(9))^{2}y_{+}^{3} gives (⟨v̂_{1}|( ̃H−(1)/(10)I_{3})|v̂_{1}⟩)_{+}≥

((10)/(9))^{2}g ̃_{H}([̂v_{1}]). Summing over w_{1}∈ℬ^{T (0)1} and w_{2}∈𝒢_{2}^{(0)} and dividing by 3 yields

```text
( )2 ( )5
F_{T}^{(0)}_{0} ( ̃H) ≥ (1 −δ_{2}^{(0)})/(3) (10)/(9) ·(29)/(10)·(27)/(100) (9)/(10) c_{0}I_{Haar}( H̃)
= (190,269)/(1,000,000)(1 −δ_{2}^{(0)})c_{0}I_{Haar}( H̃) = κ_{0}I_{Haar}( H̃).
```

Now ‖H̃‖_{op}= max{1,̃b_{2}} ≤ (1)/(τ∗) and AM–GM gives (1 + ̃b_{1})(1 + ̃b_{2}) ≤(1 +(1)/(2τ∗))^{2}, so I_{Haar}( ̃H) ≥

(4τ_{∗}^{2})/(3(1+2τ∗)^{2}) . Since p ≤ c_{p}ε ≤ (cp,τ ε_{0})/(2) ≤ p_{max,0}, Lemma 8.40(a) gives 2T_{0}p‖H̃‖_{op} ≤ (2T_{0}p_{max,0})/(τ∗) =

(1)/(2)κ_{0}(4τ_{∗}^{2})/(3(1+2τ∗)^{2}) ≤ (1)/(2)κ_{0}I_{Haar}( ̃H), whence

```text
F_{T}^{(p}_{0}^{)}(H) ≥ (κ_{0})/(2)I_{Haar}(H) ≥ α U_{0}(H) ∀H∈ℋ_{1}^{+}(3) \ Ω_{τ∗}. (8.162)
```

Step 2 (Monotone anisotropic matrix-field sub-solution induction on 𝒟_{∗}). For each n≥0, define on the invariant domain 𝒟_{∗}= Ω_{ρ}2_{τ∗}∪Herm_{≤0}(ℂ^{3}) the nonnegative sub-solution

$$
\Phi_n(H):=\left[\alpha\,U_0(H)-(Cp+A\theta^n)V_W(H)\right]_+.
$$

We prove by induction on n ≥0 that F_{T}^{(p}_{0}^{)}_{+n}(H) ≥Φ_{n}(H) for all H∈𝒟_{∗}:

• Base case (n = 0): On Herm_{≤0}(ℂ^{3}), U_{0} = V_{W} = Φ_{0} = 0 ≤ F_{T}^{(p}_{0}^{)}. On Ω_{ρ}2_{τ∗} \Ω_{τ∗},

Lemma 8.40(b)(i) guarantees V_{W} (H) > 0 strictly (since w_{min} > (2)/(3)ρ^{2}τ_{∗}w_{max}), so (8.162)

yields F_{T}^{(p}_{0}^{)}(H)≥αU_{0}(H)≥[αU_{0}(H) −(Cp + A)V_{W} (H)]_{+} =Φ_{0}(H). On Ω_{τ∗}, αU_{0}(H)≤

$$
\tfrac{\alpha C_\infty}3 ar_1r_2\le \tfrac{\alpha C_\infty\tau_*}3 (b_1+b_2)r_1r_2\le A V_W(H),\ \text{so }\Phi_0(H)=0\le F_{T_0}^{(p)}(H).
$$

<!-- Source PDF page 141 -->

• Inductive step (n→n + 1): Assume F_{T}^{(p}_{0}^{)}_{+n}≥Φ_{n} on 𝒟_{∗}, and fix H∈𝒟_{∗}. On Herm_{≤0}(ℂ^{3}),

Φ_{n+1}(H) = 0 ≤F_{T}^{(p}_{0}^{)}_{+n+1}(H). On Ω_{ρ}2_{τ∗}\ Ω_{τ∗}, depth monotonicity, (8.162), and V_{W} (H) > 0

yield F_{T}^{(p}_{0}^{)}_{+n+1}(H) ≥F^{ (}_{T}^{p}_{0}^{)}(H) ≥αU_{0}(H) ≥Φ_{n+1}(H). On Ω_{τ∗}, Lemma 8.40(b)(ii) guarantees

that every child H^{′} queried by ℒ_{p} lies in 𝒟_{∗}, where F_{T}^{(p}_{0}^{)}_{+n}(H^{′}) ≥ Φ_{n}(H^{′}) ≥ αU_{0}(H^{′}) − (Cp + Aθ^{n})V_{W} (H^{′}) (holding automatically even when H^{′} ∈Herm_{≤0}(ℂ^{3}), where U_{0}(H^{′})= V_{W} (H^{′}) = Φ_{n}(H^{′}) = 0). By positivity of ℒ_{p}, (8.155), and (8.156),

```text
F_{T}^{(p}_{0}^{)}_{+n+1}(H) = (ℒ_{p}F_{T}^{(p}_{0}^{)}_{+n})(H) ≥ α(ℒ_{p}U_{0})(H) −(Cp + Aθ^{n})(ℒ_{p}V_{W} )(H)
≥ αU_{0}(H) −(α(1 −q)C_{∞}(1 + 2τ_{∗}))/(3c_{V})p V_{W} (H) −(Cp + Aθ^{n})θV_{W} (H)
= αU_{0}(H) −(Cp + Aθ^{n+1})V_{W} (H),
```

since C(1 −θ)= (α(1−q)C∞(1+2τ∗))/(3c_{V}). Since F_{T}^{(p}_{0}^{)}_{+n+1}(H)≥0, taking (·)_{+} gives F^{ (}_{T}^{p}_{0}^{)}_{+n+1}(H)≥

$$
\Phi_{n+1}(H).
$$

Step 3 (Uniform pooled weight Ω(ε^{2}) and −(1)/(2)ε margin for all σ∈𝒮_{−}(ε)). Set τ :=τ(ε)= (ε)/(2(1+3ε)). Since ε≤ε_{0}≤ (4τ∗)/(1+2τ∗), we have τ < (2τ∗)/(1+2τ∗), so H_{iso}(ψ, τ) (a=τ, b_{1}=b_{2}=1 −τ) lies in

Ω_{τ∗}, with U_{0}(H_{iso})≥ (c_{0})/(3)τ^{ 3} and V_{W} (H_{iso})≤2w_{max}(1 −τ)τ^{ 2} ≤2w_{max}τ^{ 2}. Evaluating Step 2 at n = N(ε) gives:

• CpV_{W} (H_{iso}) ≤2Cw_{max}c_{p}ε τ^{2}≤2Cw_{max}c_{p,τ}τ^{3}= (αc_{0})/(12)τ^{ 3} (as c_{p}ε ≤c_{p,τ}τ(ε) for ε ≤ε_{0});

• Aθ^{N(ε)}V_{W} (H_{iso}) ≤2Aw_{max}θ^{N(ε)}τ^{2}≤ (αc_{0})/(12)τ^{ 3} (as θ^{N(ε)}≤ (ε)/(^{K}depth) = (αc_{0}ε)/(48Awmax(1+3ε_{0})) ≤ (αc_{0}τ(ε))/(24Awmax)).

Subtracting from αU_{0}(H_{iso}) ≥ (αc_{0})/(3)τ^{ 3} yields F^{ (}_{T}^{p}_{(}^{)}_{ε)}(H_{iso}(ψ, τ)) ≥ (αc_{0})/(6)τ^{ 3}. Every accepted leaf

w ∈S(σ) obeys δ( Ê_{w}^{(p,η,0)}, [ψ])<τ = (ε)/(2(1+3ε)), hence tr(σ ̂E_{w}^{(p,η,0)})≤tr(̃σÊ_{w}^{(p,η,0)})≤−ε + (1 +

3ε)δ( Ê_{w}^{(p,η,0)}, [ψ]) < −(1)/(2)ε (via Lemma 8.22(c) for all σ ∈𝒮_{−}(ε), canonical or more negative),

giving tr(σÊ_{S}^{(p,η,}_{(σ)}^{0)}) ≤−(1)/(2)ε. Finally, since 0 ≤[τ−δ( ̂E_{w}, [ψ])]_{+}≤τ and vanishes outside S(σ),

```text
(τ)/(3) tr(E_{S}^{(p,η,}_{(σ)}^{0)}) ≥ F_{T}^{(p}_{(}^{)}_{ε)}(H_{iso}(ψ, τ)) ≥ (αc_{0})/(6)τ^{ 3}
=⇒ tr(E_{S}^{(p,η,}_{(σ)}^{0)}) ≥ (αc_{0})/(2)τ^{ 2} = (αc_{0})/(8(1 + 3ε)^{2})ε^{2} ≥ c_{W}ε^{2},
```

proving (8.160). Part (b) follows immediately by pairing (a) with Theorems 8.27(b), 8.29(a), and 8.31(a).

Applying Theorem 8.41 and Lemma 8.40(c)(i) directly to the explicit 36-gate alphabet 𝒰_{36} via 50-digit outward-rounded interval arithmetic (mpmath.iv) using first-order centered-form jets over the 2-dimensional Weyl triangle ∆_{W} yields two completely explicit, zero-hidden-constant sharp passive qutrit linear-noise theorems, backed by exact depth-3 full-tree replays, 60-case adversarial all-anisotropy stress tests, and large-N passive qutrit trajectories.

Corollary 8.42 (Zero-Hidden-Constant Qutrit 𝒰_{36} Sharp Passive Certifications and Adversarial All-Anisotropy Verification). Consider the unmodified passive coherent Lüders qutrit instrument ℐ_{p,η,}^{𝒰36}_{0} on M_{3}(ℂ) built from the explicit 36-gate symmetric SU(3) LPS alphabet 𝒰_{36} of Lemma 8.38

(A = 36, B= 39, λ_{S}= (15+4√5)/(27), p_{u}= (1−q)/(36), canonical control growth Λ_{ctrl}≤35). All bounds below are certified in 50-digit outward-rounded interval arithmetic (mpmath.iv), with every dependent constant propagated directly from the published outward-rounded (θ, c_{0}) certificates and checked end-to-end on the printed decimals in verify_12 [12.1]–[12.3] (Table 15):

<!-- Source PDF page 142 -->

(a) Zero-hidden-constant certification at (q = (1)/(20), η = (49)/(50)): Lemma 8.39(b) certifies κ_{3} ≤

0.938516, κ_{3}^{∗} ≤ 0.912323, and c_{0} ≥ 0.976050. Taking W = S_{0}+ (1)/(750)S_{1}+ (1)/(1500)S_{2} and τ_{∗} = (1)/(500), centered-form 50-digit interval arithmetic over 2,155 boxes covering ∆_{W} (max extra subdivision depth 2) certifies (8.157) with θ_{V} ≤0.9999870, θ_{V,min}≥0.9999815, and M_{oﬀ} ≤5.5420 × 10^{−5}, yielding raw combined factor θ≤0.99999197362≤0.99999198<1 and log(1/θ) ≥ 8.02003×10^{−6}. Theorem 8.41(a) therefore certifies with zero hidden constants that for every 0 < ε ≤ ε_{0} := 6.7468 × 10^{−10}, every 0 ≤ p ≤ c_{p}ε with c_{p} := 4.9966 × 10^{−7}, and every σ ∈𝒮_{−}(ε), the unmodified passive tree ℬ^{T(ε)} at depth T(ε) = 1,457,334 +⌈(log(0.033657/ε))/(8.02003×10^{−6})⌉ admits S(σ) ⊆ℬ^{T(ε)} obeying

```text
tr(E_{S}^{(p,}_{(σ}^{49}_{)}^{/50,0)}) ≥ 0.011064 ε^{2}, tr(σÊ_{S}^{(p,}_{(σ}^{49}_{)}^{/50,0)}) ≤−(1)/(2)ε,
```

while on the exact same (q= (1)/(20), η= (49)/(50)) 𝒰_{36} instrument, passive classical confusion (λ = 1)

and sharp readout (η = 0) are excluded below exponent s^{early}_{pool,low} ≥ 2(1+ (log(20/19))/(log 35)) ≥ 2.0288 > 2 even at p = 0 and capped at O(ε/ log(1/ε)) for every W_{min}> 0.

(b) Zero-hidden-constant certification at (q = (1)/(50), η = (19)/(20)): Lemma 8.39(b) certifies κ_{3} ≤

0.950400, κ_{3}^{∗} ≤ 0.911601, and c_{0} ≥ 0.925282. Taking W = S_{0}+ (1)/(310)S_{1}+ (1)/(620)S_{2} and τ_{∗} = (1)/(500) over 1,191 Weyl boxes (max extra depth 2) certifies θ_{V} ≤ 0.9999740, θ_{V,min} ≥ 0.9999400, M_{oﬀ}≤1.5365×10^{−4}, raw θ≤0.99998780492 ≤0.99998781 < 1, and log(1/θ) ≥ 1.21900×10^{−5}. Theorem 8.41(a) certifies for every 0 < ε ≤ ε_{0} := 7.2713×10^{−10}, every 0 ≤ p ≤ 6.6380×10^{−7}ε, and every σ ∈𝒮_{−}(ε) at candidate-independent depth

$$
\begin{gathered}T(\varepsilon)=964{,}915+\left\lceil\frac{\log(0.037328/\varepsilon)}{1.21900\times10^{-5}}\right\rceil:\\\operatorname{tr}(E_{S(\sigma)}^{(p,19/20,0)})\ge0.009473\,\varepsilon^2,\qquad\operatorname{tr}(\sigma\hat E_{S(\sigma)}^{(p,19/20,0)})\le-\tfrac12\varepsilon\end{gathered}
$$

(against passive classical-confusion / sharp-readout exclusion s^{early}_{pool,low}≥2.0113 > 2).

(c) Exact depth-3 full-tree replay, 60-case adversarial all-anisotropy verification, and large-N

passive qutrit trajectories: Exhaustive enumeration of ℬ^{3} on 𝒰_{36} (39^{3} = 59,319 leaves at q = (1)/(5), η = (7)/(20), p = (1)/(50)) confirms ∑ E_{w}^{(p)} = I_{3} to 1.13×10^{−13}, strictly positive

F_{3}^{(p)}(H) ≥ 2.018 × 10^{−4} across basis, edge, uniform, and random non-basis anisotropic

tests with exact recursion F_{t}^{(}_{+1}^{p)} =ℒ_{p}F^{ (}_{t}^{p)} residual ≤6.94 × 10^{−18}, and 6/6 pooled depth- 3 detecting events matching independent Schrödinger forward propagation to ≤ 8.77× 10^{−15}. Across 60 adversarial anisotropic qutrit tests H ∈ Ω_{τ∗} (spanning computational basis, edge, uniform, and 7 random non-basis frames; 30 cases with extreme transverse anisotropy b_{1}/b_{2} ∈{10^{−3}, 10^{−4}, 10^{−5}}; and 20 cases where controls render Φ̃^{(}_{u}^{p)}(H)≤0), deterministic 2,304-node Gauss–Legendre + phase quadrature confirms exact intertwining |(ℒ_{0}V_{W} )(H)−V_{𝒬matW} (H)|/V_{W} (H) ≤ 2.66×10^{−11}, 0 violations of depolarization monotonicity or one-step control loss (max loss/bound =0.9794), and strict contraction max(ℒ_{p}V_{W} )/V_{W} =0.96863409≤0.99999198. Finally, large-N exact trace-weighted passive trajectories on 𝒰_{36} at (q = (1)/(20), η = (3)/(5)) confirm that linear-noise Ω(ε^{2}) survival extends far beyond the conservative certified regime: at p = 2 × 10^{−3}ε across (ε, T, N) = (0.06, 350, 80k) and (0.04, 400, 100k), 𝔼[1 −λ_{max}]/p remains O(1) (328.95 →350.91) while all 23 tested target rays (basis, edge, uniform, and 20 random non-basis directions) attain tr E_{S(σ)}/ε^{2} ∈[0.021, 0.385] (ε=0.06) and [0.056, 0.712] (ε=0.04) with normalized margins ≤−0.770ε (canonical), ≤−0.765ε (anisotropic non-canonical), and ≤−9.481ε (λ_{min}= −10ε; verify_12 [12.2]–[12.3]).

<!-- Source PDF page 143 -->

| Regime / Verification | Fixed Params (q, η) | Operating Noise Range | Tree Depth T(ε) | Pooled Weight tr E_{S(σ)} | Norm. Margin tr(σÊ_{S}) |
| --- | --- | --- | --- | --- | --- |
| Certified passive 𝒰_{36} (Cor. 8.42(a), 50-digit IV) | q=(1)/(20), η=(49)/(50) (β_{1}=(1)/(750), τ∗=(1)/(500)) | 0 ≤p ≤ 4.9966 × 10^{−7}ε (ε ≤ 6.7468 × 10^{−10}) | ⌈1,457,334 + ⌉ log(0.033657/ε) 8.02003×10^{−6} | ≥0.011064 ε^{2} (all σ∈𝒮_{−}(ε)) | ≤−0.500 ε (every leaf) |
| Certified passive 𝒰_{36} (Cor. 8.42(b), 50-digit IV) | q=(1)/(50), η=(19)/(20) (β_{1}=(1)/(310), τ∗=(1)/(500)) | 0 ≤p ≤ 6.6380 × 10^{−7}ε (ε ≤ 7.2713 × 10^{−10}) | 964⌈ ,915 + ⌉ log(0.037328/ε) 1.21900×10^{−5} | ≥0.009473 ε^{2} (all σ∈𝒮_{−}(ε)) | ≤−0.500 ε (every leaf) |
| Passive MC probe (ε = 0.06, N= 80k) | q=(1)/(20), η=(3)/(5) (𝒰_{36}, λ = 0) | p = 2 × 10^{−3}ε = 1.2 × 10^{−4} (𝔼[imp]/p = 329.0) | T= 350 (unmodified ℬ^{350}) | [0.021, 0.385] ε^{2} (23 dirs; basis 0.385, unif 0.052) | ≤−0.781 ε (aniso −0.782, ext −9.481) |
| Passive MC probe (ε = 0.04, N= 100k) | q=(1)/(20), η=(3)/(5) (𝒰_{36}, λ = 0) | p = 2 × 10^{−3}ε = 8.0 × 10^{−5} (𝔼[imp]/p = 350.9) | T= 400 (unmodified ℬ^{400}) | [0.056, 0.712] ε^{2} (23 dirs; basis 0.712, unif 0.150) | ≤−0.770 ε (aniso −0.765, ext −9.547) |
| Contrast: Noiseless passive 𝒰_{36} (Lem. 8.39(d)) | Fixed q, η in (8.145) (p = 0) | p = 0 only (noiseless H^{3}(ℂP^{2})) | T_{1} + T_{2}= O(log(1/ε)) | ≥(c_{0})/(90)(1 − 2 δ_{2})(ε)/((1+3ε)^{2}) | ≤−0.500 ε (every leaf) |
| Contrast: Passive CC / η= 0 on 𝒰_{36} (Thms 8.29(a), 8.31(a)) | Fixed q=(1)/(20), λ ∈(0, 1] or η= 0 | Capped at O(ε/ log(1/ε)) (∀W_{min}> 0) | Any prefix-free ℒ ⊂ℬ^{∗} | O(ε^{2.0288}) even at p = 0 (forbids Ω(ε^{2})) | Fails at p = Θ(ε) |

Table 15: Zero-hidden-constant 50-digit interval certifications (Theorem 8.41, Corollary 8.42) and representative passive pooled-event checks on the unmodified qutrit 𝒰_{36} tree ℬ^{T} (verify_12), contrasted with the noiseless H^{3}(ℂP^{2}) bound and passive classical-confusion / sharp-readout obstructions.
