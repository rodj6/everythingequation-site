<!-- Source PDF page 52 -->

## 8.1 Exact All-Word Readout-Noise Law and Instrument-Dependence Bifurcation

Let ℋ=ℂ^{d} (d≥2) with orthonormal computational basis {|e_{j}⟩}^{d}_{j=1} and rank-one orthogonal

projectors P_{j}:= |e_{j}⟩⟨e_{j}| (∑^{d}_{j=1}P_{j}= I_{d}). Fix a finite unitary control alphabet 𝒰 with operators {V_{u}}_{u∈𝒰} ⊂U(d), positive branch weights p_{u}>0, a readout alphabet ℳ={m_{1}, . . . , m_{d}} with positive weight q> 0 satisfying ∑

$$
\sum_{u\in\mathcal U}p_u+q=1,\tag{8.1}
$$

arbitrary post-measurement reset density matrices {ω_{j}}^{d}_{j=1} ⊂𝒟(ℂ^{d}) (for instance ω_{j} = P_{j}), and a readout depolarization parameter η ∈[0, 1]. Define the depolarizing channel 𝒟_{η}(X):= (1 −η)X+(η)/(d)(tr X)I_{d}, the noisy readout effects

```text
F_{j} := 𝒟_{η}(P_{j}) = (1 −η)P_{j}+(η)/(d)I_{d} ∈ Herm_{+}(ℂ^{d}) (j= 1, . . . , d), (8.2)
```

and the fixed finite-alphabet quantum instrument ℐ_{η}= {Φ_{u}}_{u∈𝒰}∪{Φ^{(}_{m}^{η}_{j}^{)}}_{j}^{d}_{=1} on M_{d}(ℂ) by

```text
Φ_{u}(ρ) := p_{u} V_{u}ρV_{u}^{∗}, Φ^{(}_{m}^{η}_{j}^{)}(ρ) := qtr(ρF_{j}) ω_{j}. (8.3)
```

Each Φ^{(}_{m}^{η}_{j}^{)} is a rank-one measure-and-prepare (entanglement-breaking [37]) completely positive map: for ω_{j}= P_{j}, it admits the explicit d-Kraus decomposition

```text
K_{j,j}:=√q(1 −(d −1)/(d)η)|e_{j}⟩⟨e_{j}|, K_{j,k}:=√q(η)/(d)|e_{j}⟩⟨e_{k}| (k≠ j), (8.4)
```

and for general ω_{j} ∈𝒟(ℂ^{d}), its exact Heisenberg adjoint is Φ^{(}_{m}^{η}_{j}^{)†}(E)=qtr(ω_{j}E) F_{j}. Because ∑_{j}^{d}_{=1}F_{j}= (1 −η) ∑_{j}^{d}_{=1}P_{j}+ ηI_{d}= I_{d}, trace preservation holds identically:

```text
∑ ∑d (∑ ) ∑d (∑ )
Φ^{†}_{u}(I_{d}) + Φ_{m}^{(η}_{j}^{)†}(I_{d}) = p_{u} I_{d} + q tr(ω_{j}) F_{j} = p_{u} + q I_{d} = I_{d}.
u∈𝒰 j=1 u∈𝒰 j=1 u∈𝒰
```

<!-- Source PDF page 53 -->

As a concrete preferred two-qubit (d = 4) instantiation, taking our four-control Sp(2) Gaussian-rational control family 𝒰_{1}= {e, A_{Y} , A_{Z}, B_{Y} } (θ= arccos(3/5), Theorem 7.4(c)) with probability weights p_{u}= (4)/(25) (u ∈𝒰_{1}) and q= (9)/(25) (4·(4)/(25)+(9)/(25) = 1) gives an explicit 8-outcome noisy instrument

ℐ_{η}^{Sp(2)} whose control closure G = Sp(2; J_{2}) acts transitively on 𝒫_{1}(ℂ^{4}).

Theorem 8.1 (Exact All-Word Readout-Noise Law for Measure-and-Prepare Instruments). Let ℐ_{η} (0≤η≤1) be the finite-alphabet quantum instrument (8.1)–(8.3) on M_{d}(ℂ) (d≥2), and let G := ⟨V_{u}^{∗}: u ∈𝒰⟩≤U(d).

(a) Suffix scalar collapse and exact closed effect set: Every pure-control word w= u_{1} · · · u_{n}∈

𝒰^{∗} (n ≥0) satisfies E_{w}= (∏^{n}_{r=1}p_{ur})I_{d} and Ê_{w}= (1)/(d)I_{d}. Every word containing at least one measurement symbol decomposes uniquely at its first measurement as w= u m_{j} w^{′} (u ∈𝒰^{∗}, m_{j}∈ℳ, w^{′}∈(𝒰∪ℳ)^{∗}) and satisfies

```text
(∏|u| )
E_{w} = c_{w} V_{u}^{∗}F_{j}V_{u}, c_{w}:= p_{ur} qtr(ω_{j}E_{w}′) ≥ 0, (8.5)
r=1
```

where V_{u} := V_{u|u|} · · · V_{u1}. Thus every suffix w^{′} (including words with arbitrarily many repeated measurements) contributes only the nonnegative scalar tr(ω_{j}E_{w}′), and the entire closed set of normalized nonzero word effects is

```text
{ } ∪d { }
\overline{ℰ}_{η} = (1)/(d)I_{d} ∪ (1 −η) UP_{j}U^{∗}+(η)/(d)I_{d}: U ∈G . (8.6)
j=1
```

(b) Exact survival threshold for transitive control closures (0 ≤ η < 1): Assume G acts

transitively on 𝒫_{1}(ℂ^{d}) (as for ℐ_{η}^{Sp(2)} or ℐ_{θ} in Theorems 7.1–7.4). Then for every 0 ≤η< 1:

(i) \overline{ℰ}_{η}= {(1)/(d)I_{d}} ∪𝒟_{η}(𝒫_{1}(ℂ^{d})), conv(\overline{ℰ}_{η}) = 𝒟_{η}(𝒟(ℂ^{d})), and \overline{C_{eff}} (ℐ_{η}) = 𝒟_{η}(Herm_{+}(ℂ^{d})).

(ii) Unbroken tomographic completeness: W =Herm(ℂ^{d}) (dim W =d^{2}) and N ={0}, so state recovery remains complete throughout 0 ≤η< 1.

(iii) Exact all-word survival law: A trace-one Hermitian operator σ∈Herm(ℂ^{d}) survives all finite words of ℐ_{η} (i.e., σ∈K_{q}^{rec}(ℐ_{η}) =K̃_{q}^{rec}(ℐ_{η})) if and only if

```text
λ_{min}(σ) ≥−(η)/(d(1 −η)). (8.7)
```

At equality λ_{min}(σ) = −(η)/(d(1−η)), σ survives all words with inf_{w∈ℬ}∗tr(σ ̂E_{w}) = 0; for any σ with λ_{min}(σ) < −(η)/(d(1−η)), there exists a finite legal word w= um_{j} with tr(σE_{w}) < 0.

(c) Sharp limit and fully depolarized endpoint: At η = 0, (8.7) reduces to λ_{min}(σ) ≥ 0

(K̃_{q}^{rec}(ℐ_{0}) = 𝒟(ℂ^{d})). At η = 1, F_{j} = (1)/(d)I_{d} for all j, so \overline{ℰ}_{1} = {(1)/(d)I_{d}}, the observable span collapses discontinuously to W =ℝI_{d} (dim W =1, dim N =d^{2}−1), and every trace-one Hermitian operator survives all words (K̃_{q}^{rec}(ℐ_{1}) = {σ∈Herm(ℂ^{d}) : tr σ= 1}).

Proof. (a) For w = u_{1} · · · u_{n} ∈𝒰^{∗}, Φ^{†}_{u}(I_{d}) = p_{u}I_{d} implies E_{w} = (∏^{n}_{r=1}p_{ur})I_{d}, so Ê_{w} = (1)/(d)I_{d}.

For w=um_{j}w^{′} with u∈𝒰^{∗} and m_{j} ∈ℳ, complete positivity of Φ^{†}_{w′} gives E_{w}′ =Φ^{†}_{w′}(I_{d})∈

Herm_{+}(ℂ^{d}). Applying Φ_{m}^{(η}_{j}^{)†} yields Φ_{m}^{(η}_{j}^{)†}(E_{w}′) = qtr(ω_{j}E_{w}′) F_{j} with tr(ω_{j}E_{w}′) ≥ 0 (as ω_{j} ∈

𝒟(ℂ^{d}) and E_{w}′ ≥ 0). Applying Φ^{†}_{u} conjugates F_{j} by V_{u}^{∗}, giving (8.5). Since tr(V_{u}^{∗}F_{j}V_{u}) = tr(F_{j}) = (1 −η) · 1 + η= 1, every nonzero E_{umjw}′ normalizes to V_{u}^{∗}F_{j}V_{u}= (1 −η)V_{u}^{∗}P_{j}V_{u}+(η)/(d)I_{d}. Taking w^{′} =ε gives tr(ω_{j}I_{d})=1>0, so V_{u}^{∗}F_{j}V_{u} ∈ℰ_{η} for all u∈𝒰^{∗} and j ∈{1, . . . , d}. By compactness of U(d), the closure of {V_{u}^{∗} : u ∈𝒰^{∗}} is the compact subgroup G, so the finite union of compact orbits in (8.6) is closed and equals \overline{ℰ}_{η}.

<!-- Source PDF page 54 -->

(b) When G acts transitively on 𝒫_{1}(ℂ^{d}), each orbit {UP_{j}U^{∗}: U ∈G} equals 𝒫_{1}(ℂ^{d}), giving \overline{ℰ}_{η} = {(1)/(d)I_{d}} ∪𝒟_{η}(𝒫_{1}(ℂ^{d})). Because (1)/(d)I_{d} = 𝒟_{η}((1)/(d)I_{d}) and conv(𝒫_{1}(ℂ^{d})) = 𝒟(ℂ^{d}) while 𝒟_{η} is linear, we have conv(\overline{ℰ}_{η}) = 𝒟_{η}(𝒟(ℂ^{d})), and (6.8) gives \overline{C_{eff}} (ℐ_{η}) = 𝒟_{η}(Herm_{+}(ℂ^{d})). For (ii), I_{d} = E_{ε} ∈ W and \overline{ℰ}_{η} ⊆ W (as W is finite-dimensional, hence closed); for 0 ≤ η < 1, P = (1)/(1−η)(𝒟_{η}(P) −(η)/(d)I_{d}) ∈W for every P ∈𝒫_{1}(ℂ^{d}), so W = span(𝒫_{1}(ℂ^{d})) = Herm(ℂ^{d}) and N = {0}.

For (iii), let σ ∈ Herm(ℂ^{d}) have tr σ = 1. By continuity of Ê →→ tr(σÊ), σ ∈ K̃_{q}^{rec}(ℐ_{η}) iff tr(σÊ) ≥ 0 for all Ê ∈\overline{ℰ}_{η}. On Ê = (1)/(d)I_{d}, tr(σ ̂E) = (1)/(d) > 0 automatically. On Ê =

$$
\begin{gathered}(1-\eta)|\psi\rangle\langle\psi|+\tfrac{\eta}d I_d,\\ \operatorname{tr}(\sigma\hat E)=(1-\eta)\langle\psi|\sigma|\psi\rangle+\frac\eta d.\end{gathered}
$$

Hence tr(σÊ)≥0 for all unit vectors |ψ⟩∈ℂ^{d} iff (1 −η)λ_{min}(σ) +(η)/(d) ≥0, which for 0≤η<1 is equivalent to (8.7). At equality λ_{min}(σ) = −(η)/(d(1−η)), every Ê ∈\overline{ℰ}_{η} satisfies tr(σ ̂E) ≥ 0, while choosing u_{k} ∈𝒰^{∗} with V_{u}^{∗}_{k}P_{1}V_{uk} →|ψ_{0}⟩⟨ψ_{0}| (for a ground eigenvector |ψ_{0}⟩ of σ) yields tr(σÊ_{ukm1}) →0, so inf_{w} tr(σÊ_{w}) = 0. Conversely, if λ_{min}(σ) < −(η)/(d(1−η)), then (1−η)⟨ψ_{0}|σ|ψ_{0}⟩+

(η)/(d) < 0, so density of {V_{u}^{∗}P_{1}V_{u}} in 𝒫_{1}(ℂ^{d}) yields a finite legal word w= um_{1} with tr(σE_{w}) < 0.

(c) Substituting η= 0 into (8.7) gives λ_{min}(σ) ≥0. At η= 1, (8.6) collapses to \overline{ℰ}_{1}= {(1)/(d)I_{d}}, whence W = ℝI_{d}, dim N = d^{2}−1, and tr(σE_{w}) = (tr E_{w})/d > 0 for every trace-one σ ∈ Herm(ℂ^{d}) and every w∈ℬ^{∗}.

Crucially, Theorem 8.1 is not a property of the one-step POVM {p_{u}I_{d}}_{u∈𝒰} ∪{qF_{j}}^{d}_{j=1} alone:

it relies specifically on the rank-one state-reset structure of Φ^{(}_{m}^{η}_{j}^{)} in (8.3). The following proposition isolates this exact dependence and exhibits two explicit alternative instruments sharing the identical one-step POVM whose all-word cones expand all the way back to Herm_{+}(ℂ^{d}).

Proposition 8.2 (Instrument Dependence vs. One-Step POVM Equivalence). Maintain the transitive control family {p_{u}V_{u}(·)V_{u}^{∗}}_{u∈𝒰} and noisy one-step readout effects {qF_{j}}^{d}_{j=1} of (8.2) with 0 < η< 1, setting α := 1 −(d−1)/(d)η> β:= (η)/(d) > 0.

(a) Exact characterization of suffix collapse: For a nonzero CP readout branch Φ_{mj} with

Φ_{m}^{†}_{j}(I_{d}) = qF_{j}, the suffix-collapse identity Φ^{†}_{mj}(E) ∈ℝ_{≥0}F_{j} holds for all E∈Herm_{+}(ℂ^{d}) if and only if Φ_{mj} is a rank-one measure-and-prepare map Φ_{mj}(ρ) = qtr(ρF_{j}) ω_{j} for some ω_{j}∈𝒟(ℂ^{d}) (equivalently dim Ran(Φ_{mj}) = 1).

(b) Two concrete alternative updates with identical one-step POVM that eliminate all pseudo-states: Replace Φ^{(}_{m}^{η}_{j}^{)} in (8.3) by either:

(i) the coherent Lüders (square-root) update Ψ_{m}^{(η}_{j}^{)}(ρ) := q F^{ 1}_{j}^{/2}ρF_{j}^{1/2}, or

(ii) the multi-term entanglement-breaking (classical readout-confusion) projective update

```text
Φ̃^{conf}_{mj} (ρ) := qα P_{j}ρP_{j} + qβ∑P_{k}ρP_{k}.
k≠j
```

Both instruments have the exact same one-step POVM {p_{u}I_{d}}_{u∈𝒰}∪{qF_{j}}^{d}_{j=1} as ℐ_{η}, yet for every k≥1 and u ∈𝒰^{∗}, the repeated-measurement word w= u m^{k}_{j} satisfies

```text
(∏|u| ) ( )
E_{um}k_{j} = p_{ur} q^{k}V_{u}^{∗} α^{k}P_{j}+ β^{k}(I_{d} −P_{j}) V_{u}, Ê_{um}k_{j} −−−→^{k→∞} V_{u}^{∗}P_{j}V_{u}. (8.8)
r=1
```

Consequently, for every 0 ≤η< 1, both instruments satisfy 𝒫_{1}(ℂ^{d}) ⊆\overline{ℰ}, \overline{C_{eff}} = Herm_{+}(ℂ^{d}), and K̃_{q}^{rec}= 𝒟(ℂ^{d}) (zero surviving pseudo-states), strictly contradicting (8.7).

<!-- Source PDF page 55 -->

(c) Explicit rational separation at η= (1)/(2): On the 8-outcome Sp(2) Gaussian-rational instrument (d = 4) at η= (1)/(2), the witness σ_{test}:= σ_{|Ψ}−_{⟩}((1)/(5)) (λ_{min}= −(1)/(5) > −(1)/(4)) survives every word

of the rank-one measure-and-prepare instrument ℐ_{1}^{Sp(2)}_{/2} with all-word infimum +(1)/(40) > 0, yet

is strictly detected already at k =2 by the legal length-4 word w =A_{Z} e m^{2}_{01} under both Ψ^{(η)} and Φ̃^{conf}, with exact rational expectation tr(σ_{test}Ê_{AZem}2_{01}) = −(10,111)/(87,500) ≈−0.115554 < 0 (verify_06 [6.2]).

Proof. (a) Sufficiency is Theorem 8.1(a). Conversely, if Φ^{†}_{mj}(E) ∈ℝ_{≥0}F_{j} for all E∈Herm_{+}(ℂ^{d}),

then by ℂ-linearity Ran(Φ^{†}_{mj}) = ℂF_{j} has dimension 1, so Φ^{†}_{mj}(E) = ℓ_{j}(E) qF_{j} for a linear functional ℓ_{j} on M_{d}(ℂ) satisfying ℓ_{j}(E)≥0 for all E≥0 and ℓ_{j}(I_{d})=1. By Riesz representation under tr(·), ℓ_{j}(E) = tr(ω_{j}E) for a unique ω_{j}∈𝒟(ℂ^{d}), whence Φ_{mj}(ρ) = qtr(ρF_{j}) ω_{j}.

(b) Because F_{j} = αP_{j}+ β(I_{d}−P_{j}) with orthogonal projections P_{j} and I_{d}−P_{j}, we have

F_{j}^{1/2} =√αP_{j}+√β(I_{d}−P_{j}) and Ψ_{m}^{(η}_{j}^{)†}(I_{d})=qF_{j} =Φ̃^{conf}_{mj}^{†}(I_{d}). By induction on k ≥1, both

adjoint maps preserve the commutative algebra span{P_{1}, . . . , P_{d}} and act identically on F_{j}^{k−1}:

```text
Ψ^{(}_{m}^{η}_{kj}^{)†}(I_{d}) = Φ̃^{conf}_{mkj}^{†}(I_{d}) = q^{k}F_{j}^{k} = q^{k}(α^{k}P_{j}+ β^{k}(I_{d} −P_{j})).
```

Prepending u ∈𝒰^{∗} yields (8.8). Since 0 < β/α < 1 for every 0 < η < 1, (β/α)^{k} → 0

exponentially as k →∞, so $\hat E_{u m_j^k}=\frac{V_u^*P_jV_u+(\beta/\alpha)^k(I_d-V_u^*P_jV_u)}{1+(d-1)(\beta/\alpha)^k}\to V_u^*P_jV_u$. Taking the closure

over u∈𝒰^{∗} and using transitivity of G gives 𝒫_{1}(ℂ^{d})⊆\overline{ℰ}, and Theorem 6.7(a) forces \overline{C_{eff}} = Herm_{+}(ℂ^{d}) and K̃_{q}^{rec}= 𝒟(ℂ^{d}).

(c) Direct exact arithmetic at η= (1)/(2) (α = (5)/(8), β= (1)/(8)) gives (1 −η)(−(1)/(5)) +(η)/(4) = (1)/(40) > 0, whereas for w= A_{Z}em^{2}_{01} the sharpened weight satisfies α^{2}/(α^{2} + 3β^{2}) = (25)/(28) and x_{AZe,m01}(σ_{test}) = −(1)/(5)+ (3)/(5)(1 −|⟨Ψ^{−}|V_{A}^{∗}_{Z}V_{e}^{∗}|01⟩|^{2}), yielding −(10,111)/(87,500) < 0 (verified symbolically in verify_06 [6.2]).

Remark 8.3 (Operational Meaning of Proposition 8.2). Proposition 8.2(b)(ii) shows that even entanglement-breaking dynamics do not by themselves enforce (8.7): when a projective readout suffers classical post-measurement label confusion (Φ̃^{conf}_{mj}), the post-measurement quantum state still remembers which eigenstate actually occurred, so repeating m_{j} acts as classical repetition coding that filters out readout errors exponentially fast. The exact spectral floor −(η)/(d(1−η)) is therefore the sharp signature of destructive / state-reset (rank-one measure-and-prepare) readout.
