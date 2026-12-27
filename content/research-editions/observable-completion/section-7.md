<!-- Source PDF page 40 -->

## 7 Concrete Eliminating Quantum Instruments, Control Minimality, and Quantitative Finite-Horizon Bounds

Having characterized exactly which word-effect closures eliminate all non-PSD trace-one operators (Theorem 6.7), we now complete the theorem chain from the local product obstruction to concrete elimination and finite-horizon limits:

(1) we construct an explicit finite-alphabet two-qubit quantum instrument ℐ_{θ} (with both exact

Gaussian-rational and golden-angle instantiations) whose legal finite words generate a dense family of rank-one projectors in 𝒫_{1}(ℂ^{4}), eliminating all two-qubit pseudo-states including every entanglement witness;

(2) we prove a rank-one collapse theorem that yields a complete 32-subset classification of

control necessity within our generator architecture, revealing that a proper 10-dimensional symplectic subgroup Sp(2) ⊊ SU(4) already eliminates all pseudo-states without SU(4) gate universality; and

(3) we prove the universal finite-horizon obstruction (K_{q} ⊊ K_{q}^{(L)} for every finite L and

d ≥2), derive an effective zero-hidden-constant detection-length upper bound L_{detect}(σ) ≤ 1 + 108√∆_{σ}/ε contrasted with asymptotic Solovay–Kitaev and Bourgain–Gamburd logarithmic compilation, and prove a matching exact-constant universal Fubini–Study Haar-volume lower bound.

## 7.1 A Concrete Finite-Alphabet Two-Qubit Eliminating Instrument

Let ℋ = ℂ^{2}⊗ℂ^{2∼}= ℂ^{4} with computational basis {|00⟩, |01⟩, |10⟩, |11⟩} and Pauli matrices X, Y, Z. Recall our sequential instrument convention (Section 2): for a finite outcome word w = b_{1}b_{2} · · · b_{L} ∈ℬ^{L} (b_{1} observed first, b_{L} last), the Schrödinger composition is Φ_{w}(ρ) = (Φ_{bL}∘· · · ∘Φ_{b1})(ρ) and the Heisenberg word effect is

```text
E_{w}:= Φ^{†}_{w}(I_{4}) = (Φ^{†}_{b1}∘· · · ∘Φ^{†}_{bL})(I_{4}), tr(Φ_{w}(σ))= tr(σE_{w}). (7.1)
```

If each branch has a single Kraus operator Φ_{b}(ρ) = M_{b}ρM_{b}^{∗}, then Φ^{†}_{b}(E) = M_{b}^{∗}EM_{b} and

```text
E_{w}= M_{b}^{∗}_{1}· · · M_{b}^{∗}_{L}M_{bL}· · · M_{b1}.
```

Theorem 7.1 (Concrete 9-Outcome Two-Qubit Instrument Eliminating All Pseudo-States). Fix any real angle θ∈ℝ with θ/π∈/ℚ. Define the 9-outcome quantum instrument ℐ_{θ}= {Φ_{b}}_{b∈ℬ} on M_{4}(ℂ) over ℬ= {e, A_{Y} , A_{Z}, B_{Y} , B_{Z}, m_{00}, m_{01}, m_{10}, m_{11}} with single Kraus operators Φ_{b}(ρ) =

$$
M_b\rho M_b^*:
$$

• Five weighted unitary control branches (M_{b}:= (1)/(3)V_{b}):

```text
V_{e}= e^{+iθX⊗X}, V_{AY} = e^{+iθY}⊗I_{2}, V_{AZ} = e^{−iθZ}⊗I_{2}, V_{BY} = I_{2}⊗e^{+iθY}, V_{BZ} = I_{2}⊗e^{−iθZ};
```

• Four strictly local computational-basis measurement branches:

```text
M_{ab}:= (2)/(3)|ab⟩⟨ab| (a, b ∈{0, 1}).
```

<!-- Source PDF page 41 -->

Then:

(a) Valid CP∑trace-preserving instrument: Each Φ_{b} is completely positive and ∑_{b∈ℬ}M_{b}^{∗}M_{b}=

$$
\tfrac59I_4+\tfrac49\sum_{a,b}|ab\rangle\langle ab|=I_4.
$$

(b) Legal finite-word realization of Schmidt–Euler projectors: For every 6-tuple of nonnegative

integers (k_{1}, k_{2}, k_{3}, ℓ_{1}, ℓ_{2}, n) ∈ℤ^{6}_{≥0}, the legal finite word

```text
w = A^{k}_{Z}^{1}A^{k}_{Y}^{2}A^{k}_{Z}^{3}B_{Z}^{ℓ1}B_{Y}^{ℓ2}e^{n} m_{00} ∈ℬ^{L}, L = 1 + k_{1} + k_{2} + k_{3} + ℓ_{1} + ℓ_{2} + n, (7.2)
```

produces the exact rank-one word effect

```text
E_{w}= (4)/(9)· 9^{−(L−1)} |ψ_{w}⟩⟨ψ_{w}|, (E_{w})/(tr E_{w}) = |ψ_{w}⟩⟨ψ_{w}| ∈ℰ, (7.3)
```

where

$$
|\psi_w\rangle=\left(e^{ik_1\theta Z}e^{-ik_2\theta Y}e^{ik_3\theta Z}\otimes e^{i\ell_1\theta Z}e^{-i\ell_2\theta Y}\right)e^{-in\theta X\otimes X}|00\rangle.\tag{7.4}
$$

(c) All-word elimination of every two-qubit pseudo-state: 𝒫_{1}(ℂ^{4}) ⊆\overline{ℰ}, and consequently ℐ_{θ}

is tomographically complete (N = {0}) and eliminates every non-PSD trace-one candidate (including every entanglement witness): K̃_{q}^{rec}= K_{q}^{rec}= 𝒟(ℂ^{4}).

(d) Explicit arithmetic instantiations:

(i) Exact Gaussian-rational instrument: Taking θ = arccos(3/5) satisfies θ/π ∈/ ℚ and yields e^{±iθG} = (3)/(5)I_{4}±(4i)/(5)G, so all 9 Kraus operators lie strictly in M_{4}(ℚ(i)) with no square roots.

(ii) Golden-angle instrument: Taking θ = πτ with τ := (√5−1)/(2) yields θ/π = τ ∈/ ℚ and enables the explicit constructive detection-length bound of Theorem 7.8.

Proof. (a) Each V_{b} is unitary and {|ab⟩⟨ab|} is a complete orthogonal set of projections, so

$$
\sum_{b\in\mathcal B}\Phi_b^\dagger(I_4)=5\cdot\tfrac19 I_4+\tfrac49\sum_{a,b}|ab\rangle\langle ab|=I_4.
$$

(b) Applying (7.1) to w=A^{k}_{Z}^{1}A^{k}_{Y}^{2}A^{k}_{Z}^{3}B_{Z}^{ℓ1}B_{Y}^{ℓ2}e^{n}m_{00} from right to left gives first Φ^{†}_{m00}(I_{4})= (4)/(9)|00⟩⟨00|. Next, the five adjoint unitary Kraus operators are

```text
M_{e}^{∗}= (1)/(3)e^{−iθX⊗X}, M_{A}^{∗}_{Z} = (1)/(3)(e^{iθZ}⊗I_{2}), M_{A}^{∗}_{Y} = (1)/(3)(e^{−iθY} ⊗I_{2}),
M_{B}^{∗}_{Z} = (1)/(3)(I_{2} ⊗e^{iθZ}), M_{B}^{∗}_{Y} = (1)/(3)(I_{2} ⊗e^{−iθY} ).
```

Because the qubit-A and qubit-B operators commute, M_{b}^{∗}_{1}· · · M_{b}^{∗}_{L−1}|00⟩ = 3^{−(L−1)}|ψ_{w}⟩ with |ψ_{w}⟩ given by (7.4), establishing (7.3).

(c) Let |ψ⟩∈ℂ^{4} be any unit vector. By the Schmidt decomposition, there exist unitaries U_{A}, U_{B} ∈ U(2) and α ∈ [0, π/4] with |ψ⟩ = (U_{A}⊗U_{B})(cos α|00⟩+ sin α|11⟩). Factoring out scalar phases U_{A}= e^{iγA}W_{A}, U_{B}= e^{iγB}W_{B} with W_{A}, W_{B}∈SU(2) changes |ψ⟩ only by a global phase e^{i(γA+γB)}. Now note two exact algebraic identities on span{|00⟩, |11⟩}:

```text
e^{−iαX⊗X}|00⟩= cos α|00⟩−i sin α|11⟩,
(e^{−i(π/4)Z}⊗I_{2})(cos α|00⟩−i sin α|11⟩) = e^{−iπ/4}(cos α|00⟩+ sin α|11⟩),
(I_{2} ⊗e^{iβ3Z})(cos α|00⟩+ sin α|11⟩) = (e^{iβ3Z}⊗I_{2})(cos α|00⟩+ sin α|11⟩).
```

Writing W_{B} = e^{iβ1Z}e^{−iβ2Y}e^{iβ3Z} in ZYZ Euler angles and absorbing e^{i(β3−π/4)Z} into W̃_{A} := W_{A}e^{i(β3−π/4)Z}∈SU(2), write W̃_{A}= e^{iϕ1Z}e^{−iϕ2Y}e^{iϕ3Z}. Then, up to a global phase e^{iγ},

```text
e^{iγ}|ψ⟩ = (e^{iϕ1Z}e^{−iϕ2Y}e^{iϕ3Z}⊗e^{iβ1Z}e^{−iβ2Y} )e^{−iαX⊗X}|00⟩. (7.5)
```

<!-- Source PDF page 42 -->

Since θ/π∈/ ℚ, Kronecker’s theorem implies that {mθmod 2π:m∈ℤ_{≥0}} is dense in ℝ/2πℤ (indeed {mθmod π : m ∈ ℤ_{≥0}} is already dense in ℝ/πℤ, and shifting any angle by π only flips the global sign ±1 because e^{iπG}= −I whenever G^{2}= I). Choosing sequences of nonnegative integers (k_{1}, k_{2}, k_{3}, ℓ_{1}, ℓ_{2}, n) approximating (ϕ_{1}, ϕ_{2}, ϕ_{3}, β_{1}, β_{2}, α) arbitrarily closely modulo π yields |ψ_{w}⟩⟨ψ_{w}|→|ψ⟩⟨ψ|. Hence 𝒫_{1}(ℂ^{4})⊆\overline{ℰ}, and Theorem 6.7(a) gives K̃_{q}^{rec}=𝒟(ℂ^{4}) and

$$
N=\{0\}.
$$

(d) For θ=arccos(3/5), suppose for contradiction that θ/π∈ℚ. Then ζ=e^{iθ} is a root of unity, hence an algebraic integer, so 2 cos θ= ζ +ζ^{−1} is an algebraic integer lying in ℚ. Because ℤ is integrally closed in ℚ, this would force 2 cos θ = (6)/(5) ∈ ℤ, a contradiction. The identities in (a)–(d) are verified symbolically in exact sympy arithmetic in verify_05 [5.3].

Remark 7.2 (Why Local Rank-One Projectors Are Essential Over a Rank-3 Complement). If one replaced the four local computational-basis branches {M_{ab}} in Theorem 7.1 by the two-outcome tagged measurement M_{m0} = (2)/(3)|00⟩⟨00| and M_{m1} = (2)/(3)(I_{4} −|00⟩⟨00|), Theorem 7.1(a)–(c) would still hold verbatim. However, the rank-3 complement I_{4} −|00⟩⟨00| is itself a nonlocal projection operator: conjugating |00⟩⟨00| by M_{m1} and local Hadamards (H⊗H) produces the entangled vector (1)/(2)(|01⟩+ |10⟩+ |11⟩) even without V_{e}. Splitting the complement into the four strictly local computational-basis projectors {|ab⟩⟨ab|} keeps the measurement layer 100% separable – ensuring both a clean local-control ablation and the exact rank-one collapse theorem below.

## 7.2 Rank-One Collapse and Complete Control-Necessity Classification

To determine rigorously which controls in ℐ_{θ} are actually necessary for pseudo-state elimination, we first establish an exact structural formula for \overline{ℰ} applicable to any instrument built from unitary control branches and rank-one projective measurement branches.

Proposition 7.3 (First-Measurement Rank-One Collapse and Transitivity Criterion). Let ℐ = {Φ_{u}}_{u∈𝒰} ∪{Φ_{m}}_{m∈ℳ} be a finite-alphabet quantum instrument on M_{d}(ℂ) (d ≥ 2) consisting of weighted unitary branches Φ_{u}(ρ)=p_{u}V_{u}ρV_{u}^{∗} (p_{u}>0, V_{u}∈U(d)) and weighted rank-one projective branches Φ_{m}(ρ) = q_{m}|e_{m}⟩⟨e_{m}|ρ|e_{m}⟩⟨e_{m}| (q_{m} > 0, ‖e_{m}‖_{2} = 1) with ∑_{u}p_{u}I_{d}+ ∑_{m}q_{m}|e_{m}⟩⟨e_{m}|=I_{d}. Let G:=⟨V_{u}^{∗}: u ∈𝒰⟩≤U(d) be the closed subgroup generated by the adjoint unitary controls. Then:

(a) Every finite word w ∈ (𝒰∪ℳ)^{∗} containing no symbol in ℳ satisfies E_{w}/ tr E_{w} = (1)/(d)I_{d}.

Every finite word containing at least one symbol in ℳ decomposes uniquely as w= u m w^{′} with u ∈𝒰^{∗} and m ∈ℳ, and satisfies

```text
(∏|u| )
E_{w}= c_{w} V_{u}^{∗}|e_{m}⟩⟨e_{m}|V_{u}, c_{w}:= q_{m} p_{uj} ⟨e_{m}|E_{w}′|e_{m}⟩≥0.
j=1
```

(b) Consequently, the closed normalized word-effect set is given identically by

```text
\overline{ℰ} = {(1)/(d)I_{d}} ∪ ∪ {U|e_{m}⟩⟨e_{m}|U^{∗}: U ∈G}. (7.6)
m∈ℳ
```

(c) All-word pseudo-state elimination (K̃_{q}^{rec} = 𝒟(ℂ^{d})) holds if and only if the compact Lie

group G acts transitively on 𝒫_{1}(ℂ^{d})^{∼}= ℂP^{d−1}.

Proof. (a) For w= u_{1} · · · u_{r}∈𝒰^{∗}, Φ^{†}_{w}(I_{d}) = (∏_{j}p_{uj})I_{d}. For w= umw^{′} with u ∈𝒰^{∗} and m ∈ℳ,

Φ_{m}^{†} (E_{w}′) = q_{m}|e_{m}⟩⟨e_{m}|E_{w}′|e_{m}⟩⟨e_{m}| = q_{m}⟨e_{m}|E_{w}′|e_{m}⟩|e_{m}⟩⟨e_{m}|, and applying Φ^{†}_{u} conjugates by

$$
V_u^*.
$$

<!-- Source PDF page 43 -->

(b) In the compact group U(d), the closure of the positive semigroup {V_{u}^{∗n}: n ≥1} contains I_{d} and V_{u} for every u∈𝒰 (by compactness / Kronecker recurrence on the torus generated by V_{u}^{∗}). Hence the closure of the word semigroup {V_{u}^{∗} : u ∈𝒰^{∗}} equals the closed subgroup G. Taking w^{′} = ε gives ⟨e_{m}|I_{d}|e_{m}⟩ = 1 > 0, so every V_{u}^{∗}|e_{m}⟩⟨e_{m}|V_{u} (u ∈𝒰^{∗}) belongs to ℰ, and because G is compact, the finite union of compact orbits ∪_{m∈ℳ}G · |e_{m}⟩⟨e_{m}| is already closed, giving (7.6).

(c) By Theorem 6.7(a) and (7.6) (noting (1)/(d)I_{d} ∈𝒫/_{1}(ℂ^{d}) for d ≥ 2), K̃_{q}^{rec} = 𝒟(ℂ^{d}) ⇐⇒ 𝒫_{1}(ℂ^{d}) = ∪_{m∈ℳ}G·|e_{m}⟩⟨e_{m}|. If G acts transitively on 𝒫_{1}(ℂ^{d}), each orbit already equals 𝒫_{1}(ℂ^{d}). Conversely, if the connected compact manifold 𝒫_{1}(ℂ^{d}) is a finite union of closed orbits G·|e_{m}⟩⟨e_{m}|, the Baire Category Theorem guarantees that some orbit G·|e_{m0}⟩⟨e_{m0}| has nonempty interior. Because G acts transitively on this orbit by homeomorphisms, the orbit is both open and closed in connected 𝒫_{1}(ℂ^{d}), hence equals all of 𝒫_{1}(ℂ^{d}), so G acts transitively on 𝒫_{1}(ℂ^{d}).

Applying Proposition 7.3 to every subset 𝒰⊆{e, A_{Y} , A_{Z}, B_{Y} , B_{Z}} yields an exact, complete classification of control necessity within our Pauli-axis architecture – and reveals a striking surprise: full SU(4) gate universality is not necessary for all-word pseudo-state elimination.

Theorem 7.4 (Complete 32-Subset Control-Necessity Classification and Sp(2) Non-Universality). Fix θ∈ℝ with θ/π∈/ℚ. For any subset 𝒰⊆{e, A_{Y} , A_{Z}, B_{Y} , B_{Z}}, consider the instrument ℐ_{θ}(𝒰) combining the weighted unitary branches {V_{u}}_{u∈𝒰} (p_{u}> 0) with the four computational-basis projective branches {|ab⟩⟨ab|}_{a,b∈{0,1}} (q> 0, |𝒰|p_{u} + q= 1). Then:

(a) All subsets with |𝒰| ≤3 fail tomographic completeness: Every subset of size ≤3 satisfies

dim W ≤ 15 < 16, i.e., N ≠ {0}, with an explicit nontrivial Pauli annihilator P_{0} ∈ N (e.g., I ⊗X∈N for {e, A_{Y} , A_{Z}}; Y⊗Y ∈N for {e, A_{Y} , B_{Y} }; Y⊗Z∈N for {e, A_{Y} , B_{Z}}; Z⊗Y ∈ N for {e, A_{Z}, B_{Y} }; X⊗I ∈ N for {e, B_{Y} , B_{Z}}; and 8 Pauli annihilators for

```text
{e, A_{Z}, B_{Z}}).
```

(b) Local-only 4-control subset (𝒰 = {A_{Y} , A_{Z}, B_{Y} , B_{Z}}, dropping e): Achieves tomographic

completeness (dim W =16, N = {0}, G=SU(2) ⊗SU(2), dim G=6), yet every word effect is strictly separable (\overline{C_{eff}} = SEP(ℂ^{4})) and every entanglement witness (including σ_{EW}= (1)/(2)𝔽) escapes all words.

(c) Every 4-control subset containing e eliminates all pseudo-states via Sp(2)⊊SU(4): Each

of the four subsets

```text
{e, A_{Y} , A_{Z}, B_{Y} }, {e, A_{Y} , A_{Z}, B_{Z}}, {e, A_{Y} , B_{Y} , B_{Z}}, {e, A_{Z}, B_{Y} , B_{Z}}
```

generates a conjugate of the proper 10-dimensional compact symplectic group G_{𝒰} = Sp(2; J_{Ω}) := {U ∈SU(4) : U^{⊤}J_{Ω}U = J_{Ω}} ⊊SU(4), with real orthogonal skew-symmetric form J_{Ω}= iΩ for Ω∈{Y⊗I, Y⊗X, I ⊗Y, X ⊗Y }, respectively. Because Sp(2; J_{Ω}) acts transitively on the unit sphere S^{7}⊂ℂ^{4}, all four 4-control instruments satisfy 𝒫_{1}(ℂ^{4})⊆\overline{ℰ} and eliminate all two-qubit pseudo-states (K̃_{q}^{rec}= 𝒟(ℂ^{4})), even though G_{𝒰} ⊊SU(4) is not gate-universal. In particular, 𝒰= {e, A_{Y} , A_{Z}, B_{Y} } with θ= arccos(3/5) and Kraus weights p_{u}= (2)/(5), q= (3)/(5) (4 ·(4)/(25)+(9)/(25) = 1) gives an exact 8-outcome Gaussian-rational eliminating instrument.

(d) Sharp scope statement: Within the 5-control Pauli-axis family {e, A_{Y} , A_{Z}, B_{Y} , B_{Z}} paired

with computational-basis measurements, the exact minimum number of unitary controls for all-word elimination is 4 (1 entangling +2 axes on one qubit +1 axis on the other), whereas adding the 5th control expands Sp(2) → SU(4) (dim 15) and enables the direct 6-angle Schmidt–Euler factorization (7.5) and explicit detection-length bound below.

Proof. Because θ/π ∈/ ℚ, each closed cyclic subgroup ⟨V_{u}^{∗}⟩ contains the entire one-parameter subgroup {e^{itHu}: t ∈ℝ}, so the Lie algebra 𝔤_{𝒰} of the compact Lie group G_{𝒰} = ⟨V_{u}^{∗}: u ∈𝒰⟩≤

<!-- Source PDF page 44 -->

SU(4) is the real Lie algebra generated by {iH_{u} : u ∈𝒰}. By Proposition 7.3(b), W = span{U|ab⟩⟨ab|U^{∗}:U ∈G_{𝒰}, a, b∈{0, 1}} is the Ad(G_{𝒰})-invariant span of the computational-basis projectors.

(a) For each of the six 3-element subsets containing e, direct commutation checks give an explicit nonzero Hermitian Pauli operator commuting with every generator in 𝒰 and orthogonal to every computational-basis projector (or block-diagonalizing W): for {e, A_{Y} , A_{Z}}, [I⊗X, H_{u}] = 0 and ⟨ab|I⊗X|ab⟩=0 for all a, b, hence tr((I⊗X)U|ab⟩⟨ab|U^{∗})= ⟨ab|I⊗X|ab⟩=0 for all U ∈G_{𝒰}, proving I ⊗X∈N. Identically Y⊗Y ∈N for {e, A_{Y} , B_{Y} }, Y⊗Z∈N for {e, A_{Y} , B_{Z}}, Z⊗Y ∈ N for {e, A_{Z}, B_{Y} }, and X⊗I ∈ N for {e, B_{Y} , B_{Z}}. For {e, A_{Z}, B_{Z}}, every generator commutes with Z⊗Z, so G_{𝒰} preserves the two parity eigenspaces span{|00⟩, |11⟩} and span{|01⟩, |10⟩}, forcing all 8 parity-changing Paulis (including X⊗I) into N. For any subset omitting e of size ≤3, at least one qubit receives ≤1 axis control, leaving a nontrivial local Pauli orthogonal to W (dim W ≤12; all 32 subsets are additionally checked in verify_05 [5.3]).

(b) Without e, G_{𝒰} =SU(2) ⊗SU(2), whose orbit on |00⟩⟨00| is the exact set of rank-one product projectors, giving \overline{C_{eff}} =SEP(ℂ^{4}) and dim W =16, so every σ ∈SEP(ℂ^{4})^{∗}\ 𝒟(ℂ^{4}) survives (Theorem 6.4(c)).

(c) Let J_{2}:= i(Y ⊗I_{2}) =(_{−}^{0}_{I2}^{I}_{0}^{2}), which is real, orthogonal, and skew-symmetric (J_{2}^{⊤}= −J_{2},

J_{2}^{2}= −I_{4}). Writing A =(^{ A}_{A}^{11}_{21}^{A}_{A}^{12}_{22})∈𝔰𝔲(4) in 2 × 2 blocks, the symplectic Lie-algebra condition A^{⊤}J_{2} + J_{2}A = 0 is equivalent to A_{22}= −A^{⊤}_{11}, A_{12}^{⊤} = A_{12}, and A^{⊤}_{21}= A_{21}; combined with A^{∗}= −A (giving A_{11}∈𝔲(2), real dimension 4, and A_{21}=−A^{∗}_{12} with A_{12} complex symmetric 2 × 2, real dimension 6, while tr A = tr A_{11} −tr A^{⊤}_{11}= 0 automatically), we obtain dim_{ℝ} 𝔰𝔭(2; J_{2}) = 10.

We next prove directly that the ambient compact group Sp(2; J_{2}) := {U ∈SU(4) : U^{⊤}J_{2}U = J_{2}} acts transitively on S^{7} ⊂ ℂ^{4} and is connected. For any unit vector v ∈ S^{7}, define the anti-unitary partner 𝒥 (v) := −J_{2}v̄. Because J_{2}^{⊤} = −J_{2} and J_{2}^{2} = −I_{4}, we have ‖𝒥 (v)‖_{2} = 1, ⟨v, 𝒥 (v)⟩ = −v^{∗}J_{2}v̄ = −v^{⊤}J_{2}v = 0, and v^{⊤}J_{2}𝒥 (v) = −v^{⊤}J_{2}^{2}v̄ = ‖v‖^{2}_{2} = 1. Pick any unit vector w ⊥{v, 𝒥 (v)} and set 𝒥 (w) := −J_{2} ̄w. Then {v, w, 𝒥 (v), 𝒥 (w)} is orthonormal, v^{⊤}J_{2}w = −⟨𝒥 (v), w⟩ = 0, and 𝒥 (v)^{⊤}J_{2}𝒥 (w) = v^{⊤}J_{2}w = 0. Therefore the unitary matrix U :=[v,w,𝒥 (v),𝒥 (w)] satisfies U^{⊤}J_{2}U =J_{2} (hence U ∈Sp(2; J_{2})) and maps e_{1}=|00⟩ to v. The stabilizer of e_{1} in Sp(2; J_{2}) fixes e_{1} and 𝒥 (e_{1})=e_{3} and acts as Sp(1)^{∼}=SU(2)^{∼}=S^{3} on span{e_{2}, e_{4}}. Since both the base S^{7} and fiber S^{3} are connected, Sp(2; J_{2}) is connected.

Now label the four entangling 4-control subsets and their skew-symmetric real orthogonal forms J_{Ωk}:= iΩ_{k} by

```text
𝒰_{1}= {e, A_{Y} , A_{Z}, B_{Y} }, Ω_{1}= Y ⊗I, 𝒰_{2}= {e, A_{Y} , A_{Z}, B_{Z}}, Ω_{2}= Y ⊗X,
𝒰_{3}= {e, A_{Y} , B_{Y} , B_{Z}}, Ω_{3}= I⊗Y, 𝒰_{4}= {e, A_{Z}, B_{Y} , B_{Z}}, Ω_{4}= X⊗Y.
```

Let H_{real} := \frac{1}{\sqrt{2}}\begin{pmatrix}1&1\\1&-1\end{pmatrix} ∈ O(2), C_{B→A} := I_{2}⊗|0⟩⟨0| + X⊗|1⟩⟨1| ∈ O(4), and let 𝔽 ∈ O(4) be the two-qubit SWAP matrix. Setting O_{1} := I_{4}, O_{2} := (I_{2}⊗H_{real})C_{B→A}, O_{3} := 𝔽, and O_{4} := 𝔽 O_{2}, direct multiplication verifies O_{k} ∈ O(4) and the exact orthogonal congruences O_{k}^{⊤}J_{Ωk}O_{k} =J_{2} for all k ∈{1, 2, 3, 4}. Consequently, Sp(2; J_{Ωk})=O_{k} Sp(2; J_{2}) O_{k}^{⊤} is in every case a connected compact 10-dimensional Lie group acting transitively on S^{7} ⊂ℂ^{4}, with Lie algebra 𝔰𝔭(2; J_{Ωk}) = {A ∈𝔰𝔲(4) : A^{⊤}J_{Ωk}+ J_{Ωk}A = 0} of real dimension 10.

For each k∈{1, 2, 3, 4}, direct check of (iH_{u})^{⊤}J_{Ωk}+ J_{Ωk}(iH_{u})=0 for all four generators u ∈𝒰_{k} establishes the containment 𝔤_{𝒰k} ⊆𝔰𝔭(2; J_{Ωk}) and hence G_{𝒰k} ⊆Sp(2; J_{Ωk}). To establish equality, note that the 15 skew-Hermitian Pauli operators {i(P_{A} ⊗P_{B}) : (P_{A}, P_{B}) ≠ (I, I)} are pairwise orthogonal under tr(A^{∗}B) and therefore linearly independent over ℝ. For each subset 𝒰_{k}, six explicit Pauli commutators of depth at most 2 produce 6 additional distinct i-Paulis beyond the 4 initial generators (abbreviating P_{A} ⊗P_{B} as P_{A}P_{B}):

• 𝒰_{1} (initial iXX, iY I, iZI, iIY ): [iXX, iY I]=−2iZX, [iXX, iZI]=2iY X, [iY I, iZI]=

−2iXI, [iIY, iXX] = 2iXZ, [iIY, iZX] = 2iZZ, [iIY, iY X] = 2iY Z (10 distinct i-Paulis).

<!-- Source PDF page 45 -->

• 𝒰_{2} (initial iXX, iY I, iZI, iIZ): [iXX, iY I]= −2iZX, [iXX, iZI]=2iY X, [iY I, iZI]=

−2iXI, [iIZ, iXX] = −2iXY , [iIZ, iZX] = −2iZY , [iIZ, iY X] = −2iY Y (10 distinct i-Paulis).

• 𝒰_{3} (initial iXX, iY I, iIY, iIZ): [iXX, iY I] = −2iZX, [iIY, iXX] = 2iXZ, [iIY, iIZ] =

−2iIX, [iIZ, iXX] = −2iXY , [iIY, iZX] = 2iZZ, [iIZ, iZX] = −2iZY (10 distinct i-Paulis).

• 𝒰_{4} (initial iXX, iZI, iIY, iIZ): [iXX, iZI] = 2iY X, [iIY, iXX] = 2iXZ, [iIY, iIZ] =

−2iIX, [iIZ, iXX] = −2iXY , [iIY, iY X] = 2iY Z, [iIZ, iY X] = −2iY Y (10 distinct i-Paulis).

(All four commutator trees and orthogonal congruences are additionally checked in exact sympy arithmetic in verify_05 [5.3].) Thus dim_{ℝ} 𝔤_{𝒰k}≥10 = dim_{ℝ} 𝔰𝔭(2; J_{Ωk}), forcing exact Lie-algebra equality 𝔤_{𝒰k}= 𝔰𝔭(2; J_{Ωk}) for all k∈{1, 2, 3, 4}. Since G_{𝒰k} is a closed subgroup of the connected compact Lie group Sp(2; J_{Ωk}) sharing its Lie algebra, we obtain G_{𝒰k} =exp(𝔤_{𝒰k})=Sp(2; J_{Ωk}). Because Sp(2; J_{Ωk}) acts transitively on S^{7}, Proposition 7.3(c) implies that all four 4-control instruments eliminate every two-qubit pseudo-state.

| Control Subset 𝒰 | dim 𝔤𝒰 | dim W | Closed Group G𝒰 | Elim.? | Obstruction / Mechanism |
| --- | --- | --- | --- | --- | --- |
| Any \|𝒰\| ≤ 3 (26 subsets) | ≤6 | ≤15 | Proper, non-trans. | No | Fails even N ={0} (Pauli in N) |
| {AY , AZ, BY , BZ} (local) | 6 | 16 | SU(2) ⊗SU(2) | No | \overline{C_{eff}} = SEP; all EWs survive |
| 4 subsets with e (e.g. drop BZ) | 10 | 16 | Sp(2; JΩ) ⊊SU(4) | Yes | Transitive on S^{7} (non-universal!) |
| Full {e, AY , AZ, BY , BZ} | 15 | 16 | SU(4) | Yes | Explicit 6-angle Euler + Thm 7.8 |

Table 3: Complete 32-subset control-necessity classification for ℐ_{θ}(𝒰) (θ/π ∈/ ℚ) paired with local computational-basis measurements {|ab⟩⟨ab|} (Theorem 7.4; verified in verify_05 [5.3]).

## 7.3 Universal Finite-Horizon Obstruction and Quantitative Detection-Length Bounds

Theorem 7.1 eliminates all two-qubit pseudo-states across the infinite family ℬ^{∗} of all finite words. We now show that no finite word horizon L can ever achieve this for any finite-alphabet instrument in dimension d ≥ 2, and we establish both an effective explicit-constant upper bound and a matching exact-constant universal lower bound on the detection length required for candidates with λ_{min}(σ) ≤−ε.

For any horizon L ≥0, define the horizon-L word-effect cone and record-positive state set:

```text
C_{eﬀ}^{(L)}:= cone{E_{w}: |w| ≤L}, K̃_{q}^{(L)}:={σ∈Herm(ℂ^{d}) : tr σ= 1, tr(σE_{w}) ≥0∀|w| ≤L}.
```

Proposition 7.5 (Universal Finite-Horizon Polyhedral Obstruction). Let ℐ= {Φ_{b}}_{b∈ℬ} be any finite-alphabet (|ℬ| < ∞) quantum instrument on M_{d}(ℂ) with d ≥ 2 (even if K̃_{q}^{rec} = 𝒟(ℂ^{d}) across all words). Then for every finite integer horizon L ≥0,

```text
𝒟(ℂ^{d}) ⊊ K̃_{q}^{(L)},
```

i.e., strictly non-PSD trace-one candidates always survive at every finite horizon L.

<!-- Source PDF page 46 -->

Proof. For finite |ℬ| and finite L, the set ℰ^{(L)} := {E_{w}/ tr E_{w} : |w| ≤ L, E_{w} ≠ 0} is finite. Hence C_{eﬀ}^{(L)} =cone(conv(ℰ^{(L)})) is a finitely generated (polyhedral) closed convex cone whose normalized slice conv(ℰ^{(L)}) has finitely many extreme points. By contrast, for d ≥ 2 the set of extreme points ext(𝒟(ℂ^{d})) = 𝒫_{1}(ℂ^{d})^{∼}= ℂP^{d−1} is infinite. Therefore conv(ℰ^{(L)}) ⊊ 𝒟(ℂ^{d}) and C_{eﬀ}^{(L)} ⊊Herm_{+}(ℂ^{d}). Picking any P ∈𝒫_{1}(ℂ^{d}) \ C_{eﬀ}^{(L)}, the Hahn–Banach strict separation

theorem yields η∈Herm(ℂ^{d}) such that tr(ηE)≥0 for all E∈C_{eﬀ}^{(L)} and tr(ηP)<0. Because

I_{d} =E_{ε} ∈C_{eﬀ}^{(L)} and η cannot be PSD (as tr(ηP)<0), we either have tr η>0, in which case

σ :=η/ tr η ∈K̃_{q}^{(L)}\ 𝒟(ℂ^{d}), or tr η =0, in which case σ_{t} := (1)/(d)I_{d}+ tη ∈K̃_{q}^{(L)}\ 𝒟(ℂ^{d}) for all

$$
t>1/(d\,|\operatorname{tr}(\eta P)|).
$$

To make the detection length quantitative, we first prove two sharp elementary lemmas: a quadratic eigenvector-sensitivity bound (avoiding naive linear dependence on vector error) and a self-contained golden-ratio circle-covering lemma.

Lemma 7.6 (Exact Quadratic Eigenvector Sensitivity). Let σ∈Herm(ℂ^{d}) satisfy tr σ= 1 and λ_{min}(σ) ≤−ε < 0, with spectral spread ∆_{σ}:= λ_{max}(σ) −λ_{min}(σ) ≤2‖σ‖_{op} and unit eigenvector |ψ⟩ for λ_{min}(σ). For any unit vector |ϕ⟩∈ℂ^{d}, let δ_{v}:= min_{γ∈ℝ} ‖|ϕ⟩−e^{iγ}|ψ⟩‖_{2}. If

```text
δ_{v} ≤ √(ε)/(∆_{σ}), (7.7)
```

then strictly ⟨ϕ|σ|ϕ⟩< 0.

Proof. Because tr σ = 1, λ_{max}(σ) ≥ (1)/(d) > 0, so ∆_{σ} > ε > 0. Write |ϕ⟩ = c|ψ⟩+s|ψ_{⊥}⟩ with |c| = cos ϑ, |s| = sin ϑ (ϑ ∈ [0, π/2]), ⟨ψ|ψ_{⊥}⟩ = 0, and ‖ψ_{⊥}‖_{2} = 1. Since ⟨ψ|σ|ψ_{⊥}⟩ = λ_{min}(σ)⟨ψ|ψ_{⊥}⟩= 0 and ⟨ψ_{⊥}|σ|ψ_{⊥}⟩≤λ_{max}(σ),

```text
⟨ϕ|σ|ϕ⟩= λ_{min}(σ) cos^{2}ϑ + ⟨ψ_{⊥}|σ|ψ_{⊥}⟩sin^{2}ϑ ≤λ_{min}(σ) + ∆_{σ} sin^{2}ϑ.
```

Now δ_{v}^{2}=2(1 −cos ϑ)=4 sin^{2}(ϑ/2), whence sin^{2} ϑ=4 sin^{2}(ϑ/2) cos^{2}(ϑ/2)=δ_{v}^{2}(1 −δ_{v}^{2}/4). If δ_{v}= 0, then ⟨ϕ|σ|ϕ⟩= λ_{min}(σ) ≤−ε < 0. If 0 < δ_{v}≤√ε/∆_{σ}, then sin^{2}ϑ < δ_{v}^{2}≤ε/∆_{σ}, giving

$$
\langle\phi|\sigma|\phi\rangle<-\varepsilon+\Delta_\sigma(\varepsilon/\Delta_\sigma)=0.
$$

Lemma 7.7 (Golden-Ratio Fibonacci Circle Covering). Let φ := (1+√5)/(2), τ := φ^{−1}= (√5−1)/(2), and let F_{1}= F_{2}= 1, F_{k+1}= F_{k} + F_{k−1} be the Fibonacci numbers.

(a) For every integer k≥2, the F_{k+1} points x_{n} :=nτ mod 1 (0≤n<F_{k+1}) partition ℝ/ℤ

into F_{k} intervals of length τ^{k−1} and F_{k−1} intervals of length τ^{k}.

(b) For every tolerance 0 < ρ < (π)/(2)τ and every target angle γ∈ℝ/πℤ, there exists an integer

```text
0 ≤ n ≤ ⌊(πφ^{3})/(2√5 ρ)⌋
```

such that dist_{ℝ/πℤ}(nπτ, γ) ≤ρ.

Proof. (a) Set s_{k}:= (−1)^{k}∈{+1, −1} and note the elementary identity F_{k}τ−F_{k−1}= (−1)^{k−1}τ^{k} (k ≥ 1), proved directly from 1 −τ = τ^{2}. We prove by induction on k ≥ 2 the sharpened invariant P(k): the points {x_{n} :0≤n<F_{k+1}} partition ℝ/ℤ into F_{k} intervals I_{m} of length τ^{k−1} between x_{m} and x_{m} + s_{k}τ^{k−1} (0 ≤m < F_{k}), and F_{k−1} intervals J_{m} of length τ^{k} between x_{m} and x_{m}+s_{k}τ^{k} (F_{k} ≤ m < F_{k+1}). For k = 2, F_{3} = 2 gives {0, τ}, partitioning ℝ/ℤ into I_{0} = [0, τ] (length τ, s_{2} = +1) and J_{1} = [τ, 1] (length τ^{2}). Assuming P(k), add the F_{k} new points x_{m+Fk+1} =x_{m}+ s_{k}τ^{k+1} (0≤m<F_{k}, since F_{k+1}τ ≡s_{k}τ^{k+1} (mod1)). Because 0 < τ^{k+1}< τ^{k−1}, each x_{m+Fk+1} falls strictly inside I_{m}, splitting I_{m} into a short interval between

<!-- Source PDF page 47 -->

x_{m+Fk+1} and x_{m+Fk+1} +s_{k+1}τ^{k+1}= x_{m} (length τ^{k+1}, indexed by F_{k+1}≤m+F_{k+1}< F_{k+2}) and a medium interval of length τ^{k−1}−τ^{k+1}= τ^{k} whose other endpoint is x_{m} + s_{k}τ^{k−1}= x_{m+Fk−1} (F_{k−1} ≤ m + F_{k−1} < F_{k+1}). Meanwhile, each untouched J_{m} (F_{k} ≤ m < F_{k+1}) has opposite endpoint x_{m}+ s_{k}τ^{k} = x_{m−Fk} (0 ≤ m −F_{k} < F_{k−1}) and length τ^{k} in direction s_{k+1} = −s_{k}. Together these form exactly the F_{k+1} intervals of length τ^{k} (indexed by 0 ≤r< F_{k+1}) and F_{k} intervals of length τ^{k+1} (indexed by F_{k+1}≤r< F_{k+2}), proving P(k + 1).

(b) Let k≥3 be minimal such that (π)/(2)τ^{ k−1}≤ρ. Scaling (a) by π, the maximal gap between consecutive points {nπτ mod π:0≤n<F_{k+1}} is πτ^{k−1}, so every γ ∈ℝ/πℤ lies within half the maximal gap, (π)/(2)τ^{ k−1}≤ρ, of some nπτ with 0≤n≤F_{k+1} −1. Minimality of k≥3 gives

(π)/(2)τ^{ k−2} > ρ, i.e., φ^{k−2} < (π)/(2ρ). By Binet’s formula, F_{k+1}−1 =\frac{\varphi^{k+1}-(-\tau)^{k+1}}{\sqrt{5}}-1 <\frac{\varphi^{k+1}}{\sqrt{5}} (since

τ^{k+1}/√5 < 1), whence n ≤F_{k+1} −1 < \frac{\varphi^3}{\sqrt{5}}φ^{k−2}< (πφ^{3})/(2√5 ρ).

Combining Lemmas 7.6 and 7.7 with Theorem 7.1 yields an effective, zero-hidden-constant constructive upper bound, which we contrast explicitly with asymptotic non-abelian compilation rates.

Theorem 7.8 (Effective Constructive Detection-Length Bound vs. Asymptotic Non-Abelian Compilation). Let σ∈Herm(ℂ^{4}) satisfy tr σ=1 and λ_{min}(σ)≤−ε<0, with spectral spread

```text
∆_{σ}= λ_{max}(σ) −λ_{min}(σ) ≤2‖σ‖_{op}.
```

(a) Effective constructive bound (golden-angle 9-outcome instrument ℐ_{πτ}): There exists an

explicitly constructible 6-angle legal word w = A^{k}_{Z}^{1}A^{k}_{Y}^{2}A^{k}_{Z}^{3}B_{Z}^{ℓ1}B_{Y}^{ℓ2}e^{n}m_{00} of ℐ_{πτ} (requiring no inverse branches) satisfying tr(σE_{w}) < 0 whose word length L = |w| obeys the zero-hidden-constant bound

```text
⌊_{3πφ}3√ ⌋ √ √
L_{detect}(σ) ≤ 1 + 6 √_{5} (∆_{σ})/(ε) ≤ 1 + 108 (∆_{σ})/(ε) ≤ 1 + 152 (‖σ‖_{op})/(ε). (7.8)
```

In particular, for the SWAP entanglement witness σ_{EW} = (1)/(2)𝔽 (ε = (1)/(2), ∆_{σ} = 1), (7.8) gives L_{detect}(σ_{EW}) ≤ 151, and the constructive algorithm outputs the explicit length- 39 legal word w_{EW} = A^{17}_{Y}A^{2}_{Z}B_{Z}^{17}e^{2}m_{00} achieving ⟨ψ_{wEW}|σ_{EW}|ψ_{wEW}⟩ = −0.497128 < 0 (verify_05 [5.4]).

(b) Asymptotic non-abelian compilation (symmetric 14-outcome Gaussian-rational instrument):

Define the 14-outcome instrument ℐ_{arccos(3}^{sym}_{/5)} on M_{4}(ℂ) with the 10 symmetric unitary

branches M_{b}= (2)/(7)V_{b} and M_{b}−1 = (2)/(7)V_{b}^{∗} (b∈{e, A_{Y} , A_{Z}, B_{Y} , B_{Z}}, θ=arccos(3/5)) plus the 4 local projectors M_{ab}= (3)/(7)|ab⟩⟨ab| (exact trace preservation 10 ·(4)/(49)+(9)/(49) =1, all 14 Kraus operators strictly in M_{4}(ℚ(i))). Then:

• By the Solovay–Kitaev theorem [22], there is a constructive polylogarithmic detection-length bound L_{detect}(σ) = O(log^{c}(∆_{σ}/ε)) (with c ≈3.97 in the standard recursion);

• Because the 10 symmetric generators belong to SU(4)∩M_{4}(ℚ(i)) (algebraic entries) and generate a dense subgroup of SU(4) (dim 𝔤=15), the Bourgain–Gamburd spectral-gap theorem [13, Theorem 1] combined with the expander-covering bound of Harrow–Recht– Chuang [30] guarantees the existence of an asymptotic (non-effective) constant C_{0}> 0 such that every such σ is detected at word length

```text
L_{detect}(σ) ≤ 1 + C_{0} log((∆_{σ})/(ε)).
```

Proof. (a) Let |ψ⟩ be a unit ground eigenvector of σ, and extract its 6 Schmidt–Euler angles (ϕ_{1}, ϕ_{2}, ϕ_{3}, β_{1}, β_{2}, α) via (7.5). Set ρ := (1)/(6)√ε/∆_{σ}. Since tr σ = 1 implies ∆_{σ} > ε, we have

ρ < (1)/(6) < (π)/(2)τ, so Lemma 7.7(b) furnishes nonnegative integers k_{1}, k_{2}, k_{3}, ℓ_{1}, ℓ_{2}, n ≤⌊(πφ^{3})/(2√5 ρ)⌋ =

<!-- Source PDF page 48 -->

\left\lfloor\frac{3\pi\varphi^3}{\sqrt{5}}\sqrt{\Delta_\sigma/\varepsilon}\right\rfloor whose angles mod π approximate the 6 target angles each within ρ. For any

Hermitian involution G (G^{2}=I) and real angles α_{1}, α_{2} with |α_{1} −α_{2} −mπ|≤ρ (m∈ℤ), we have ‖e^{iα1G}−(−1)^{m}e^{iα2G}‖_{op}= 2| sin((α_{1} −α_{2} −mπ)/2)| ≤ρ. Applying the triangle inequality across the 6 unitary factors in (7.4)–(7.5) yields a global phase e^{iγ′} with

```text
δ_{v} ≤ ‖‖|ψ_{w}⟩−e^{iγ′}|ψ⟩‖‖_{2} ≤ 6ρ = √(ε)/(∆_{σ}).
```

By Lemma 7.6, ⟨ψ_{w}|σ|ψ_{w}⟩ < 0, whence tr(σE_{w}) = (4)/(9) ·9^{−(L−1)}⟨ψ_{w}|σ|ψ_{w}⟩ < 0. The word

length satisfies L = 1 +k_{1}+ k_{2}+ k_{3}+ ℓ_{1}+ ℓ_{2}+ n ≤ 1 + 6\left\lfloor\frac{3\pi\varphi^3}{\sqrt{5}}\sqrt{\Delta_\sigma/\varepsilon}\right\rfloor, and numerically

\frac{18\pi\varphi^3}{\sqrt{5}} ≈107.127 < 108, while ∆_{σ}≤2‖σ‖_{op} gives 107.127√2 ≈151.501 < 152.

(b) Exact trace preservation and Gaussian-rationality follow from 10 · ((2)/(7))^{2} + ((3)/(7))^{2}=1 and V_{b}∈SU(4) ∩M_{4}(ℚ(i)) (verified in verify_05 [5.3]). By Theorem 7.4, the generated group is dense in SU(4) (dim 𝔤 = 15). Pick any U ∈SU(4) mapping |00⟩ to a ground eigenvector |ψ⟩ of σ. Approximating U in operator norm within δ_{v}=√ε/∆_{σ} by a word u in the 10 symmetric generators gives a legal word w = u m_{00} of length |u| + 1 whose normalized effect |ψ_{w}⟩⟨ψ_{w}| = V_{u}^{∗}|00⟩⟨00|V_{u} satisfies ⟨ψ_{w}|σ|ψ_{w}⟩ < 0 by Lemma 7.6. Applying Solovay–Kitaev [22] gives |u| = O(log^{c}(1/δ_{v})) = O(log^{c}(∆_{σ}/ε)), while Bourgain–Gamburd [13, Theorem 1] establishes a spectral gap for the averaging operator on L^{2}_{0}(SU(4)), whence Harrow–Recht–Chuang [30] yields |u| ≤C_{0} log(1/δ_{v}^{2}) = C_{0}log(∆_{σ}/ε) for an asymptotic constant C_{0}> 0.

Finally, we prove a matching exact-constant universal lower bound valid for every finite-alphabet quantum instrument on M_{d}(ℂ), simultaneously quantifying the Haar measure of near-boundary non-PSD candidates that escape detection at any fixed finite horizon L.

Theorem 7.9 (Exact-Constant Universal Fubini–Study Lower Bound and Escape Fraction). Let ℐ ={Φ_{b}}_{b∈ℬ} be any finite-alphabet quantum instrument on M_{d}(ℂ) with d≥2 and B := |ℬ| ≥2. For any ε > 0 and unit vector |ψ⟩∈ℂ^{d}, define the trace-one non-PSD witness

```text
σ_{ψ}(ε) := (1 + ε)/(d −1)(I_{d} −|ψ⟩⟨ψ|)−ε|ψ⟩⟨ψ| (tr σ_{ψ}(ε) = 1, λ_{min}= −ε, ∆_{σψ} = (1 + dε)/(d −1)),
```

and set δ_{ε}:= (ε)/(∆σψ) = ((d−1)ε)/(1+dε). Assume δ_{ε}≤ (1)/(2) (which holds for all ε > 0 when d = 2, and for all

0 < ε ≤ (1)/(d−2) when d ≥3). Then:

(a) Mixed-effect Fubini–Study ball containment: For every normalized density matrix Ê ∈

𝒟(ℂ^{d}) (pure or mixed) with leading eigenvector u_{1}, the detected projective region C( Ê) := {[ψ]∈ℂP^{d−1} :tr(σ_{ψ}(ε) Ê)<0} is contained inside the Fubini–Study ball B_{FS}(u_{1}, δ_{ε}):=

$$
\{[\psi]\in\mathbb CP^{d-1}:1-|\langle\psi|u_1\rangle|^2<\delta_\varepsilon\}.
$$

(b) Exact Haar volume and finite-horizon escape fraction: The unitarily invariant normalized

Haar measure on ℂP^{d−1} satisfies µ_{Haar}(B_{FS}(u_{1}, δ_{ε}))=δ_{ε}^{d−1}. Consequently, at any finite horizon L ≥0, the Haar fraction of witnesses σ_{ψ}(ε) that escape detection by all words of length ≤L is bounded below by

```text
µ_{Haar}({[ψ] ∈ℂP^{d−1}: σ_{ψ}(ε) ∈K̃_{q}^{(L)}}) ≥ 1 −(B(B^{L} −1))/(B −1)δ_{ε}^{d−1}. (7.9)
```

(c) Universal detection-length lower bound: If every trace-one Hermitian operator σ∈Herm(ℂ^{d})

with λ_{min}(σ)≤−ε is detected by words of length ≤L, then in particular every σ_{ψ}(ε) is detected, and necessarily

```text
L > (d −1)/(log B)log((1 + dε)/((d −1)ε)) − (log(B/(B −1)))/(log B). (7.10)
```

<!-- Source PDF page 49 -->

Proof. (a) Direct trace evaluation gives

$$
\operatorname{tr}(\sigma_\psi(\varepsilon)\widehat E)=\frac{1+\varepsilon}{d-1}(1-\langle\psi|\widehat E|\psi\rangle)-\varepsilon\langle\psi|\widehat E|\psi\rangle=\frac{1+d\varepsilon}{d-1}(1-\delta_\varepsilon-\langle\psi|\widehat E|\psi\rangle),
$$

so [ψ]∈C( Ê) ⇐⇒⟨ψ|Ê|ψ⟩>1 −δ_{ε}. Write the spectral decomposition Ê=∑^{d}_{j=1}λ_{j}|u_{j}⟩⟨u_{j}| with λ_{1} ≥ λ_{2} ≥· · · ≥ λ_{d} ≥ 0, ∑_{j}λ_{j} = 1, and set p_{j} := |⟨ψ|u_{j}⟩|^{2}. If λ_{1} ≤ 1−δ_{ε}, then

⟨ψ|Ê|ψ⟩≤λ_{1}≤1 −δ_{ε}, so C( Ê) = ∅⊆B_{FS}(u_{1}, δ_{ε}). Otherwise λ_{1}> 1 −δ_{ε}≥ (1)/(2), so 2λ_{1} −1 > 0. Since λ_{j}≤1 −λ_{1} for all j≥2,

```text
∑d
1 −δ_{ε}< ⟨ψ|Ê|ψ⟩= λ_{1}p_{1} + λ_{j}p_{j}≤λ_{1}p_{1} + (1 −λ_{1})(1 −p_{1}) = (1 −λ_{1}) + (2λ_{1} −1)p_{1}.
j=2
```

Hence p_{1} > (λ_{1}−δε)/(2λ_{1}−1). Because (1 −λ_{1})(1 −2δ_{ε})≥0 (as λ_{1} ≤1 and δ_{ε} ≤ (1)/(2)), rearranging yields λ_{1} −δ_{ε}≥(1 −δ_{ε})(2λ_{1} −1), i.e., p_{1}> 1 −δ_{ε}, proving [ψ] ∈B_{FS}(u_{1}, δ_{ε}).

(b) By unitary invariance, take u_{1} = e_{1}. If Z = (Z_{1}, . . . , Z_{d}) ∼𝒞𝒩(0, I_{d}) is a standard complex Gaussian vector, then ψ :=Z/‖Z‖_{2} is Haar-distributed on S^{2d−1}, and X :=|Z_{1}|^{2} ∼ Exp(1) and Y :=∑^{d}_{j=2}|Z_{j}|^{2} ∼Gamma(d −1, 1) are independent. Therefore 1 −|⟨ψ|e_{1}⟩|^{2} = (Y)/(X+Y) ∼Beta(d −1, 1) has density (d −1)t^{d−2} on [0, 1], giving

```text
( ) ∫ δε
µ_{Haar} B_{FS}(u_{1}, δ_{ε}) =_{0} (d −1)t^{d−2}dt = δ_{ε}^{d−1}.
```

The empty word E_{ε} = I_{d} gives tr(σ_{ψ}(ε)I_{d}) = 1 > 0 and detects nothing; there are at most

N_{B}^{∗}(L) := ∑^{L}_{ℓ=1}B^{ℓ}= (B(B^{L}−1))/(B−1) nonempty words of length ≤L. A union bound using (a) gives

```text
µ_{Haar}(( ∪ C( Ê_{w}))) ≤ N_{B}^{∗}(L) δ_{ε}^{d−1},
1≤|w|≤L
```

whose complement is (7.9).

(c) Because every σ_{ψ}(ε) is a trace-one Hermitian operator with λ_{min}(σ_{ψ}(ε))=−ε, uniform detection of the full candidate class {σ ∈ Herm(ℂ^{d}) : tr σ = 1, λ_{min}(σ) ≤−ε} by words of length ≤L implies detection of every σ_{ψ}(ε). (The reverse implication is not claimed, since non-isotropic candidates with larger spectral spread ∆_{σ} can be harder to detect.) Covering every σ_{ψ}(ε) forces the union in (b) to have measure 1, whence (B)/(B−1)B^{L} >N^{ ∗}_{B}(L)≥δ_{ε}^{−(d−1)}. Taking logarithms yields (7.10).

Remark 7.10 (What Detection Length Measures: Sign Separation vs. Word Weight and Sample Complexity). The detection length L_{detect}(σ) in Theorems 7.8 and 7.9 measures the minimal word length needed for algebraic sign separation, i.e., a legal word w ∈ℬ^{L} with tr(σE_{w})<0 (equivalently tr(σÊ_{w}) < 0 for Ê_{w}= E_{w}/ tr E_{w}, certifying σ∈/K̃_{q}^{(L)}). It does not by itself determine experimental sample complexity, which depends on the word’s probability weight tr E_{w} as well. For instance, the explicit length-39 half-SWAP word w_{EW}=A^{17}_{Y}A^{2}_{Z}B_{Z}^{17}e^{2}m_{00} of Theorem 7.8(a) achieves a large normalized negative expectation ⟨ψ_{wEW}|σ_{EW}|ψ_{wEW}⟩≈−0.497128, yet its unnormalized effect carries trace

```text
tr E_{wEW}= (4)/(9)· 9^{−38}= 4 · 9^{−39}≈2.44 × 10^{−37},
```

yielding an unnormalized pairing tr(σ_{EW}E_{wEW}) ≈−1.21×10^{−37}. In a passive stationary instrument where each control branch carries a fixed probability weight p_{u}<1, word weights decay exponentially as ∏p_{uj}, so statistical distinguishability scales inversely with both the normalized margin | tr(σÊ_{w})| and the branch-weight product tr E_{w} (whereas active scheduling of the same unitary control sequence removes the p^{L}_{u}^{−1} branching penalty).

<!-- Source PDF page 50 -->

Remark 7.11 (Sharpness Gap Between Effective Abelian and Optimal Non-Abelian Scaling). Comparing Theorems 7.8 and 7.9 clarifies the exact resource landscape of fixed-instrument pseudo-state detection:

• The universal Haar lower bound (7.10) scales as Ω((d−1)/(log B)log(1)/(ε)), and is matched up to

an asymptotic constant factor by our symmetric 14-outcome Gaussian-rational instrument ℐ_{arccos(3}^{sym}_{/5)} via Bourgain–Gamburd [13] and Harrow–Recht–Chuang [30].

• Our golden-angle 9-outcome instrument ℐ_{πτ} trades logarithmic asymptotics for a completely

effective, zero-hidden-constant, one-sided (inverse-free) constructive upper bound 1+108√∆_{σ}/ε.

• Table 4 records computational verification of both bounds on generic random near-boundary

entangled two-qubit witnesses down to ε=10^{−4} (verify_05 [5.4]): at horizon L=5 and ε = 10^{−3}, (7.9) guarantees that at least 99.82% of near-boundary witnesses σ_{ψ}(ε) escape detection by any 9-outcome instrument, whereas our constructive Fibonacci words detect every test witness well inside the explicit upper bound (7.8) and recover over 95% of the full negative eigenvalue −ε.

| ε | ∆_{σψ} | Univ. LB (7.10) | Constructive L (5 rand.) | Eff. UB (7.8) | max⟨ψ_{w}\|σ_{ψ}\|ψ_{w}⟩ |
| --- | --- | --- | --- | --- | --- |
| 10^{−1} | 0.4667 | 2.05 | [70,98] | 229 | −9.661 × 10^{−2} |
| 10^{−2} | 0.3467 | 4.79 | [125,260] | 631 | −9.554 × 10^{−3} |
| 10^{−3} | 0.3347 | 7.88 | [404,780] | 1,957 | −9.667 × 10^{−4} |
| 10^{−4} | 0.3335 | 11.02 | [2,250,3,120] | 6,187 | −9.746 × 10^{−5} |

Table 4: Quantitative near-boundary detection verification on 5 Haar-random entangled two-qubit witnesses σ_{ψ}(ε) for the golden-angle 9-outcome instrument ℐ_{πτ} (B= 9; verify_05 [5.4]). Every constructed word detects negativity strictly inside the explicit upper bound (7.8).
