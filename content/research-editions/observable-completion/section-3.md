<!-- Source PDF page 14 -->

## 3 Autonomous Semigroup Completion, Unbounded Domains, and Nonlinear Boundaries

We now develop the complete theory of continuous-time observable-quotient dynamical completion (Silo 1). We begin with arbitrary bounded generators on general Hilbert spaces, establish the four-tier unbounded C_{0}-semigroup domain theory, derive quantitative approximate-closure

<!-- Source PDF page 15 -->

bounds, and locate the exact boundary where linear output-injection invariance breaks down for nonlinear flows.

## 3.1 Bounded Generators: Output-Injection Invariance and Semigroup Upgrade

Let ℋ be a (possibly infinite-dimensional, real or complex) Hilbert space, K ∈ℬ(ℋ, ℋ_{obs}) a bounded linear observation operator, ℋ_{Q} := ker K, and ℋ_{P} := (ker K)^{⊥}, with orthogonal projections P onto ℋ_{P} and Q=I−P onto ℋ_{Q}. When K =P, this recovers Assumption 6.1 of [62]. For any bounded linear generator L ∈ℬ(ℋ), write the block decomposition

```text
L =(_{QLP}^{PLP}_{QLQ}^{PLQ})= L_{0} + K_{inj}P, L_{0}:=(^{0}_{0QLQ}^{PLQ}), K_{inj}:=(_{QLP}^{PLP})∈ℬ(ℋ_{P} , ℋ).
```

Following [62], Definitions 7.1–7.2, define the unresolved response map (𝒪_{Q}z_{0})(t) := PLQe^{tQLQ}z_{0}, the dynamically invisible unresolved subspace

```text
N_{Q}:= ker 𝒪_{Q}=∩ker(PLQ e^{tQLQ})⊆ℋ_{Q},
t≥0
```

the minimal unresolved Hilbert quotient E_{dyn} :=ℋ_{Q}/N_{Q} with quotient surjection q :ℋ_{Q} ↠ E_{dyn}, and the completed Hilbert space ℋ̂_{P} :=ℋ_{P} × E_{dyn} with surjection Π(̂ x, z):=(x, q(z)). Define also the full unobservable subspace of (ℋ, L, K):

```text
N_{full}:=∩ker(Ke^{tL})=∩ker(Pe^{tL})⊆ℋ.
t≥0 t≥0
```

Theorem 3.1 (Output-Injection Invariance and Autonomous C_{0}-Semigroup Upgrade). Let ℋ=ℋ_{P} ⊕ℋ_{Q} be an arbitrary Hilbert space, K∈ℬ(ℋ, ℋ_{obs}) any bounded linear readout with ker K= ℋ_{Q}, and L ∈ℬ(ℋ) any bounded linear operator. Then:

(a) Exact output-injection invariance: N_{full}= {0} ⊕N_{Q} identically, independent of both PLP

and QLP. In particular, when dim ℋ_{Q} = m < ∞, the full system (ℋ, L) is observable from K if and only if the unresolved pair (PLQ, QLQ) is observable (rank 𝒪_{m}= m).

(b) Maximality and L-invariance: N_{full} ={0} ⊕N_{Q} is the unique largest closed L-invariant

(equivalently, e^{tL}-invariant) subspace contained in ker K= ℋ_{Q}.

(c) Explicit autonomous C_{0}-semigroup: The completed Hilbert space ℋ̂_{P} = ℋ_{P} ×E_{dyn} =^{∼}

ℋ/N_{full} carries a unique bounded linear generator L̂ ∈ℬ(ℋ̂_{P} ), given explicitly in block form by

```text
L̂ =(_{q QLP}^{PLP} (PLQ)/(QLQ)), (3.1)
```

where PLQ q =PLQ and QLQ q =q QLQ. Its uniformly continuous C_{0}-semigroup e^{tL}̂ satisfies Π̂e^{tL}= e^{tL}̂Π̂ and P = π_{P}∘Π̂, upgrading the Volterra closure of [62, Theorem 7.6] to an exact memoryless first-order ODE. Moreover, (ℋ̂_{P} ,Π̂, e^{tL}̂, π_{P} ) is terminal among all bounded surjective autonomous C_{0}-semigroup extensions of (ℋ, e^{tL}, P).

(d) Exact memory-kernel vanishing criterion: The Mori–Zwanzig memory kernel 𝒦(τ) :=

PLQe^{τQLQ}QLP vanishes identically for all τ ≥0 if and only if Ran(QLP) ⊆N_{Q} (equivalently q QLP =0), in which case L̂ is upper block-triangular and ẑ(t)=e^{tQLQ}ẑ_{0} evolves independently of x(t).

<!-- Source PDF page 16 -->

Proof. Since K|_{ℋP} is injective and K= KP, ker(Ke^{tL}) = ker(Pe^{tL}) for every t ≥0.

(a) (N_{full}⊆{0} ⊕N_{Q}): Let Ψ_{0}∈N_{full} and set Ψ(t)=e^{tL}Ψ_{0}, x(t)=PΨ(t), z(t)=QΨ(t). Then x(t)≡0 on [0, ∞); in particular x(0)=PΨ_{0}=0, so Ψ_{0}=(0, z_{0}) with z_{0}=QΨ_{0}∈ℋ_{Q}. Since L ∈ℬ(ℋ), Ψ is norm-differentiable and satisfies

```text
˙Ψ(t) = LΨ(t) = L_{0}Ψ(t) + K_{inj}x(t) = L_{0}Ψ(t).
```

Projecting onto ℋ_{Q} gives z˙(t)=QLQ z(t) with z(0)=z_{0}, hence z(t)=e^{tQLQ}z_{0}. Projecting onto ℋ_{P} gives 0 =x˙(t) = PLQ z(t) = PLQe^{tQLQ}z_{0} for all t ≥0, so z_{0}∈N_{Q}.

({0} ⊕N_{Q} ⊆ N_{full} and L-invariance): Conversely, let z_{0} ∈ N_{Q} and define the norm-C^{1} curve Φ(t) := (0, e^{tQLQ}z_{0}) ∈ℋ. Then PΦ(t) ≡0, so K_{inj}PΦ(t) ≡0, while PLQe^{tQLQ}z_{0}≡0 by definition of N_{Q}. Therefore

```text
˙Φ(t) =(0, QLQ e^{tQLQ}z_{0})=(PLQ e^{tQLQ}z_{0}, QLQ e^{tQLQ}z_{0})
= L_{0}Φ(t) = LΦ(t), Φ(0) = (0, z_{0}).
```

By uniqueness of solutions to bounded-generator Cauchy problems, e^{tL}(0, z_{0}) = Φ(t), so Pe^{tL}(0, z_{0}) ≡ 0 and (0, z_{0}) ∈N_{full}. Differentiating at t = 0 yields L(0, z_{0}) = (0, QLQz_{0}). Since the derivative identity PLQe^{tQLQ}(QLQz_{0}) = (d)/(dt)(PLQe^{tQLQ}z_{0}) = 0 holds for all t ≥0, we obtain QLQz_{0}∈N_{Q}, proving both L(N_{full})⊆N_{full} and QLQ(N_{Q})⊆N_{Q}. The finite-dimensional rank characterization follows directly from Cayley–Hamilton [62, Prop. 7.7].

(b) Any closed L-invariant subspace M ⊆ ker K = ℋ_{Q} is e^{tL}-invariant via the norm-convergent exponential series, so Pe^{tL}M ⊆PM = {0} and M ⊆N_{full}.

(c) Since PLQ(N_{Q})={0} (set t=0 in the definition of N_{Q}) and QLQ(N_{Q})⊆N_{Q}, both operators descend uniquely to bounded operators PLQ ∈ℬ(E_{dyn}, ℋ_{P} ) and QLQ ∈ℬ(E_{dyn}).

Direct multiplication verifies Π̂L = L̂Π̂ for L̂ in (3.1), whence Π̂e^{tL} = e^{tL}̂Π̂ by power-series expansion. Terminality follows directly from Theorem 2.2(e) applied to ℐ= [0, ∞) and A_{t}= e^{tL}. Solving the second block row ẑ^{˙}= q QLPx + QLQ ̂z by variation of constants and substituting into x˙ = PLPx + PLQ ̂z recovers the exact Volterra equation of [62, Theorem 7.6].

(d) For every x∈ℋ_{P} , 𝒦(τ)x=PLQe^{τQLQ}(QLPx)=0 for all τ ≥0 holds if and only if QLPx ∈N_{Q}; quantifying over x ∈ℋ_{P} yields Ran(QLP) ⊆N_{Q}, i.e., q QLP = 0.

Remark 3.2 (Refutation of Foundations Paper 5 Remark 35). Remark 35 of [62, p. L961] claims that the finite-dimensional observability map 𝒪_{m} for (PLQ, QLQ) does not characterize observability of the full system (ℋ, L) from P, asserting that full observability “would additionally require that the resolved sector’s own dynamics and the coupling QLP be taken into account.” Theorem 3.1(a) refutes that claim: adding K_{inj}P = PLP + QLP is classical output injection in geometric control theory [76], which leaves the unobservable subspace N_{full} identically invariant. Correcting Remark 35 strictly strengthens [62], turning its Volterra representation into an exact autonomous first-order semigroup. In our reproducibility script verify_01, across 50 random strongly coupled non-normal systems (‖PLP‖∼ 3, ‖QLP‖∼ 5) and arbitrary non-projection readouts K, the projector discrepancy satisfies ‖P_{Nfull}−P_{{0}⊕NQ}‖_{2}≤1.538 × 10^{−12}, the L-invariance residual ≤1.759×10^{−14}, and the semigroup intertwining error ≤1.816×10^{−11}.

## 3.2 Unbounded C_{0}-Semigroup Generators: A Four-Tier Domain Theory

When L : D(L) ⊆ℋ →ℋ is an unbounded closed densely defined generator of a C_{0}-semigroup T(t) with growth bound ω_{0}(T) [24, 20], the abstract quotient semigroup on ℋ/N_{full} survives unconditionally, whereas the block splitting into (PLP, PLQ, QLP, QLQ) fractures across four distinct domain regimes.

<!-- Source PDF page 17 -->

Theorem 3.3 (Unbounded C_{0}-Semigroup Completion: Tiers U0–U3). Let L : D(L) ⊆ℋ →ℋ generate a C_{0}-semigroup T(t) on ℋ = ℋ_{P} ⊕ℋ_{Q}, with resolvent R(λ, L) = (λ−L)^{−1} for λ > ω_{0}(T), decomposed in blocks as

$$
R(\lambda,L)=\begin{pmatrix}R_{PP}(\lambda)&R_{PQ}(\lambda)\\R_{QP}(\lambda)&R_{QQ}(\lambda)\end{pmatrix}.
$$

Set∩ D_{Q} :=D(L) ∩ℋ_{Q}, L_{Q} :=QL|_{DQ} :D_{Q} →ℋ_{Q}, C_{Q} :=PL|_{DQ} :D_{Q} →ℋ_{P} , and N_{full} :=

$$
\bigcap_{t\ge0}\ker(PT(t)).
$$

(U0) Unconditional abstract quotient: N_{full} is closed and T(t)-invariant, satisfies

$$
N_{\mathrm{full}}=\{0\}\oplus\bigcap_{\lambda>\omega_0(T)}\ker\bigl(R_{PQ}(\lambda)\bigr),
$$

and ℋ/N_{full} carries a terminal quotient C_{0}-semigroup T̂(t)[Ψ] = [T(t)Ψ] whose generator L̂ has exact domain D(L̂) =Π(̂ D(L)) and action L̂[Ψ] = [LΨ] for Ψ ∈D(L).

(U1) Bounded output injection (ℋ_{P} ⊆D(L)): By the Closed Graph Theorem, K_{inj}:=LP ∈

ℬ(ℋ) is bounded, D(L) = ℋ_{P} ⊕D_{Q} with D_{Q} dense in ℋ_{Q}, and L_{0} := L−LP on D(L) generates a C_{0}-semigroup T_{0}(t). Moreover, N_{full}(L)=N_{full}(L_{0}) identically, even if C_{Q}= PLQ is unbounded.

(U2) Full domain compatibility (ℋ_{P} ⊆D(L)∩D(L^{∗})): Both LP ∈ℬ(ℋ) and C_{Q}= (QL^{∗}P)^{∗}∈

ℬ(ℋ_{Q}, ℋ_{P} ) are bounded, L_{Q} on D_{Q} generates a C_{0}-semigroup T_{Q}(t) on ℋ_{Q}, N_{full} = $\{0\}\oplus\bigcap_{t\ge0}\ker(\overline{C_Q}T_Q(t))$, and Theorem 3.1(c) extends verbatim with generator domain

$$
\mathcal H_P\times q(\bar D_Q).
$$

(U3) Resolvent Schur-complement invariance (including all finite-rank readouts dim ℋ_{P} < ∞):

Suppose there exists λ_{0} ≥ω_{0}(T) such that R_{PP} (λ)∈ℬ(ℋ_{P} ) is boundedly invertible for all λ>λ_{0} (which holds automatically whenever dim ℋ_{P} <∞). Then for every λ>λ_{0}, λ ∈ρ(L_{Q}) with exact Schur-complement resolvent

```text
R(λ, L_{Q}) = S_{Q}(λ) := R_{QQ}(λ) −R_{QP} (λ) R_{PP} (λ)^{−1}R_{PQ}(λ), (3.2)
```

the product C_{Q}R(λ, L_{Q}) is bounded and satisfies the exact intertwining identity

```text
C_{Q} R(λ, L_{Q}) = R_{PP} (λ)^{−1}R_{PQ}(λ) ∈ℬ(ℋ_{Q}, ℋ_{P} ), (3.3)
```

and therefore N_{full} ={0} ⊕∩_{λ>λ0}ker(C_{Q}R(λ, L_{Q})) even when ℋ_{P} ⊈D(L) and ℋ_{P} ⊈ D(L^{∗}). Furthermore, if dim ℋ_{P} <∞ and T(t) is quasi-contractive (‖T(t)‖≤e^{ωt}, i.e., L −ωI is dissipative), then L_{Q} on D_{Q} automatically generates a quasi-contractive C_{0}-semigroup T_{Q}(t) with ‖T_{Q}(t)‖≤e^{ωt}.

Proof. (U0) Closedness and T(t)-invariance of N_{full} are immediate from boundedness of PT(t). Since PR(λ, L)Ψ_{0} = ∫^{ ∞}_{0} e^{−λt}PT(t)Ψ_{0} dt for λ > ω_{0}(T), Laplace-transform uniqueness gives Ψ_{0}∈N_{full} ⇐⇒ R_{PP} (λ)x_{0} +R_{PQ}(λ)z_{0}= 0 for all λ > ω_{0}(T); multiplying by λ and letting λ → ∞ forces x_{0} =PΨ_{0} =0, giving N_{full} ={0} ⊕∩_{λ>ω0(T)}ker(R_{PQ}(λ)). Quotient C_{0}-semigroup existence and terminality follow from [24, §I.5.13, §II.2.3] and Theorem 2.2(e). Since R(λ, L) preserves N_{full}, the quotient resolvent is R(λ,L̂)[Ψ]=[R(λ, L)Ψ], so D(L̂)=Ran(R(λ,L̂))= Π(Ran(̂ R(λ, L))) =Π(̂ D(L)) and L̂[Ψ] = [LΨ] on D(L).

(U1) Because L is closed and ℋ_{P} is closed, ℋ_{P} ⊆D(L) implies L|_{ℋP} ∈ℬ(ℋ_{P} , ℋ) by the Closed Graph Theorem, hence K_{inj}= LP ∈ℬ(ℋ). For any Ψ ∈D(L), QΨ = Ψ −PΨ ∈D(L), so D(L) = ℋ_{P} ⊕D_{Q} and D_{Q} = Q(D(L)) is dense in ℋ_{Q}. By the Bounded Perturbation

<!-- Source PDF page 18 -->

Theorem [24, Theorem III.1.3, Cor. III.1.7], L_{0} = L−LP generates a C_{0}-semigroup T_{0}(t) obeying the exact Dyson–Phillips identities for every Ψ_{0}∈ℋ:

```text
∫ t ( )
T(t)Ψ_{0}= T_{0}(t)Ψ_{0} + T_{0}(t −s) L PT(s)Ψ_{0} ds,
∫^{0}t ( )
T_{0}(t)Ψ_{0}= T(t)Ψ_{0} −_{0} T(t −s) L PT_{0}(s)Ψ_{0} ds.
```

If PT(s)Ψ_{0} ≡ 0, the first identity gives T(t)Ψ_{0} = T_{0}(t)Ψ_{0}, hence PT_{0}(t)Ψ_{0} ≡ 0; conversely, if PT_{0}(s)Ψ_{0} ≡ 0, the second identity gives T_{0}(t)Ψ_{0} = T(t)Ψ_{0}, hence PT(t)Ψ_{0} ≡ 0. Thus

$$
N_{\mathrm{full}}(L)=N_{\mathrm{full}}(L_0).
$$

(U2) Since L^{∗} is closed and ℋ_{P} ⊆D(L^{∗}), L^{∗}P ∈ℬ(ℋ), so C_{Q} =(QL^{∗}P)^{∗} ∈ℬ(ℋ_{Q}, ℋ_{P} ). Subtracting the bounded operator (^{ 0}_{0}^{C}_{0}^{Q}) from L_{0} leaves (^{ 0}_{0L}^{0}_{Q}) generating a C_{0}-semigroup preserving ℋ_{Q}, so L_{Q} generates a C_{0}-semigroup T_{Q}(t) on ℋ_{Q}. Direct verification on ℋ_{P} ⊕ D_{Q} shows T_{0}(t)(x_{0}, z_{0}) = (x_{0}+∫^{ t}_{0}C_{Q}T_{Q}(s)z_{0} ds, T_{Q}(t)z_{0}). Differentiating PT_{0}(t)(0, z_{0}) = ∫^{ t}_{0}C_{Q}T_{Q}(s)z_{0} ds ≡0 yields N_{full}(L) = N_{full}(L_{0}) = {0} ⊕∩_{t≥0}ker(C_{Q}T_{Q}(t)).

(U3) When dim ℋ_{P} < ∞, strong convergence λR(λ, L) → I as λ →∞ implies norm convergence λR_{PP} (λ)→I_{ℋP} , so R_{PP} (λ) is invertible for all sufficiently large λ>λ_{0}. Given invertibility of R_{PP} (λ) and any z ∈ℋ_{Q}, put x_{λ} := −R_{PP} (λ)^{−1}R_{PQ}(λ)z ∈ℋ_{P} and u := R(λ, L)(x_{λ}, z)^{⊤}∈D(L). Block multiplication gives Pu = R_{PP} (λ)x_{λ} +R_{PQ}(λ)z= 0, so u ∈D_{Q} and u = Qu = S_{Q}(λ)z. Moreover (λ −L)u = (x_{λ}, z)^{⊤}, whose ℋ_{Q}- and ℋ_{P} -components read

```text
(λ −L_{Q})S_{Q}(λ)z= z, −C_{Q}S_{Q}(λ)z= P(λ −L)u = x_{λ}= −R_{PP} (λ)^{−1}R_{PQ}(λ)z.
```

To check injectivity of λ−L_{Q}, suppose u ∈D_{Q} satisfies Q(λ−L)u = 0. Then (λ−L)u = −PLu ∈ ℋ_{P} , so 0=Pu=R_{PP} (λ)(−PLu); injectivity of R_{PP} (λ) forces PLu=0, hence (λ −L)u=0 and u = 0. This proves (3.2) and (3.3). Since R_{PP} (λ)^{−1} is bijective, ker(C_{Q}R(λ, L_{Q})) = ker(R_{PQ}(λ)), proving N_{full}= {0} ⊕∩_{λ>λ0}ker(C_{Q}R(λ, L_{Q})).

Finally, assume dim ℋ_{P} < ∞ and L−ωI is dissipative. First, D_{Q} = D(L)∩ℋ_{P}^{⊥} is dense in ℋ_{Q}: if v ∈ℋ_{Q} annihilates D_{Q}, then ⟨v, ·⟩|_{D(L)} lies in the finite-dimensional span of {⟨e_{j}, ·⟩|_{D(L)}}_{j}^{k}_{=1} (an orthonormal basis of ℋ_{P} ), and density of D(L) forces v∈ℋ_{P}∩ℋ_{Q}= {0}. Second, for every u∈D_{Q}, Re⟨u, (L_{Q} −ω)u⟩=Re⟨u, (L −ω)u⟩≤0, so L_{Q} −ω is dissipative. Third, Ran(λ−L_{Q}) = ℋ_{Q} for all λ > max(λ_{0}, ω) by (3.2). By the Lumer–Phillips Theorem [24, Theorem II.3.15], L_{Q} generates a C_{0}-semigroup T_{Q}(t) with ‖T_{Q}(t)‖≤e^{ωt}.

Example 3.4 (Two Sharp Unbounded Realizations: Weiss Boundary Observation and Rough Dirichlet Readout).

(i) Tier U1 without Tier U2 (Weiss L^{2}-admissible boundary observation [75]): On ℋ = L^{2}(0, ∞), let (T(t)f)(x) = f(x + t) be the left-shift contraction semigroup with generator Lf = f^{′}, D(L) = H^{1}(0, ∞), and adjoint L^{∗}g = −g^{′}, D(L^{∗}) = H_{0}^{1}(0, ∞). Choose the rank-1 readout ℋ_{P} = span{ϕ} with ϕ(x) =√2 e^{−x}∈D(L) \ D(L^{∗}) (since ϕ(0) =√2 ≠ 0). Integrating by parts on D_{Q}= {u ∈H^{1}(0, ∞) : ⟨ϕ, u⟩= 0} yields

```text
C_{Q}u = ⟨ϕ, u^{′}⟩ϕ = −√2 u(0) ϕ,
```

an unbounded point-evaluation boundary operator that is nevertheless L^{2}-admissible for T_{Q}(t)=QT(t)Q (since ∫^{ T}_{0} |(T_{Q}(t)z_{0})(0)|^{2} dt≤2(1 + T)‖z_{0}‖_{2}^{2}). Exact symbolic computation in verify_01 confirms (3.3): C_{Q}R(λ, L_{Q})z= (λ+1)⟨ϕ, R(λ, L)z⟩ϕ with zero residual.

(ii) Tier U3 without Tier U1 (Dirichlet Laplacian with rough rank-1 readout): On ℋ=ℓ^{2}(ℕ)

with Le_{k} = −k^{2}e_{k} (unitarily equivalent to ∂_{x}^{2}/π^{2} on L^{2}(0, 1)) and unit readout ϕ_{k} = (√6/π)/k ∈/ D(L)=D(L^{∗}), the truncated coupling norm ‖PLQ‖_{op} diverges as O(N^{3/2})

<!-- Source PDF page 19 -->

(14.38→159.58→1274.13 for N =10, 50, 200). Yet by Theorem 3.3(U3), L_{Q} remains self-adjoint on D_{Q}, and verify_01 confirms ‖R(λ, L_{Q})−S_{Q}(λ)‖_{2} ≤ 1.36×10^{−15} and ‖C_{Q}R(λ, L_{Q}) −R_{PP} (λ)^{−1}R_{PQ}(λ)‖_{2}≤1.13 × 10^{−14} across N ∈{10, 50, 200}, with N_{full}=

$$
\{0\}\oplus N_Q^{\mathrm{res}}=\{0\}.
$$

In sharp contrast to finite-rank readouts, an infinite-rank readout can annihilate D(L)∩ℋ_{Q} completely:

Theorem 3.5 (Tier U4 Breakdown: Rademacher Subspace for the Dirichlet Laplacian). Let ℋ = L^{2}(0, 1) and L = ∂_{x}^{2} with Dirichlet domain D(L) = H^{2}(0, 1)∩H_{0}^{1}(0, 1). Let ℋ_{Q}:= span{r_{n}: n ≥1} ⊂L^{2}(0, 1) be the closed span of the Rademacher functions r_{n}(x) = sgn(sin(2^{n}πx)), and let ℋ_{P} := ℋ_{Q}^{⊥}. Then:

(a) D(L)∩ℋ_{Q}= {0}. Consequently, L_{Q}= QLQ|_{D(L)∩ℋQ} is not densely defined and generates

no C_{0}-semigroup on ℋ_{Q}, so the unresolved response map 𝒪_{Q} and N_{Q} do not exist.

(b) Nevertheless, N_{full} = ∩_{t≥0}ker(Pe^{tL}) = {0} and ℋ/N_{full} = ℋ carries the exact quotient

C_{0}-semigroup e^{tL}. Taking the direct sum with a decoupled one-dimensional mode e_{0}∈ℋ_{Q} (Le_{0}=0) yields D(L) ∩ℋ_{Q}=span{e_{0}} (non-dense) and N_{full}=span{e_{0}}≠{0}, with a nontrivial quotient C_{0}-semigroup on ℋ/N_{full}.

Proof. (a) Suppose f =∑^{∞}_{n=1}c_{n}r_{n}∈D(L) = H^{2}(0, 1) ∩H_{0}^{1}(0, 1). By one-dimensional Sobolev embedding, f ∈C^{1}([0, 1]) with f(0) = f(1) = 0. Fix any integer m ≥1 and j∈{0, 1, . . . , 2^{m−1}− 1}, and consider x ∈I_{m,j}^{+} := (2j 2^{−m}, (2j +1)2^{−m}). Then x+2^{−m}∈((2j +1)2^{−m}, (2j +2)2^{−m}), and: (i) for k < m, r_{k} is constant on (2j 2^{−m}, (2j+2)2^{−m}), so r_{k}(x+2^{−m}) = r_{k}(x); (ii) r_{m}(x + 2^{−m}) −r_{m}(x)=(−1) −(+1)=−2; (iii) for k>m, r_{k} has period 2^{1−k} dividing 2^{−m}, so r_{k}(x + 2^{−m}) = r_{k}(x). Hence f(x + 2^{−m}) −f(x) = −2c_{m} for almost every x ∈ I_{m,j}^{+}, and

by continuity of f for all x ∈ I_{m,j}^{+}. Given any x_{0} ∈ (0, 1), choose j_{m} with x_{m} := 2j_{m}2^{−m} ∈ [0, 1−2^{−m}] and |x_{m}−x_{0}| ≤2^{1−m}. By the Mean Value Theorem, there exists ξ_{m}∈[x_{m}, x_{m}+2^{−m}] such that

```text
f^{′}(ξ_{m}) = (f(x_{m} + 2^{−m}) −f(x_{m}))/(2^{−m}) = −2^{m+1}c_{m}.
```

Since ξ_{m}→x_{0} and f^{′} is continuous, f^{′}(x_{0}) = lim_{m→∞}(−2^{m+1}c_{m}) is independent of x_{0}∈(0, 1). Thus f is affine on [0, 1], and f(0) = f(1) = 0 forces f ≡0.

(b) If f ∈N_{full}, then e^{tL}f ∈ℋ_{Q} for all t > 0. Since e^{tL} is analytic, e^{tL}f ∈D(L) ∩ℋ_{Q}= {0} for all t > 0, whence f = lim_{t↓0} e^{tL}f = 0. The direct-sum statement is immediate. (In verify_01, the truncated H^{2}-energy min_{‖f‖2=1} ‖f^{′′}‖^{2}_{2,K} on span{r_{1}, . . . , r_{4}} grows as 8.59 × 10^{5}→5.52 × 10^{7}→3.53 × 10^{9} for Fourier cutoffs K= 32, 128, 512.)

## 3.3 Quantitative Approximate Closure and Lyapunov Gap Stability

In high- or infinite-dimensional systems, exact minimal completion E_{dyn} = ℋ_{Q}/N_{Q} may be truncated to a finite-dimensional subspace E_{r}⊆ℋ_{Q} with orthogonal projection Π_{r}, complement Π_{r}^{⊥}= Q −Π_{r}, total retained projection P_{r}:= P+ Π_{r}, discarded projection Q_{r}:= I −P_{r}= Π^{⊥}_{r}, and Galerkin-truncated generator L̂_{r}:= P_{r}LP_{r} on ℋ̂_{P,r}:= ℋ_{P}⊕E_{r}.

Theorem 3.6 (Exact Galerkin Truncation Identity and Lyapunov Gap Bound). Let L ∈ℬ(ℋ) and Ψ_{0}∈ℋ, and let e_{r}(t) := P_{r}e^{tL}Ψ_{0} −e^{tL}̂^{r}P_{r}Ψ_{0} be the state error of the Galerkin completion

$$
\hat L_r=P_rLP_r.
$$

(a) Exact variation-of-constants error identity: For all t ≥0,

```text
∫ t ̂ ( )
e_{r}(t) =_{0} e^{(t−s)Lr}(P_{r}LQ_{r}) Q_{r}e^{sL}Ψ_{0} ds, (3.4)
```

<!-- Source PDF page 20 -->

yielding the sharp resolved-trajectory error bound

```text
‖‖ ̂ ‖‖ ∫ t ̂
Pe^{tL}Ψ_{0} −Pe^{tLr}P_{r}Ψ_{0} ≤‖e_{r}(t)‖≤‖P_{r}LQ_{r}‖_{op0} ‖e^{(t−s)Lr}‖_{op} ‖Q_{r}e^{sL}Ψ_{0}‖ds,
```

where ‖P_{r}LQ_{r}‖_{op}≤(‖PLΠ^{⊥}_{r}‖^{2}_{op}+ ‖Π_{r}LΠ^{⊥}_{r}‖^{2}_{op})^{1/2} measures the exact failure of Π^{⊥}_{r}(ℋ_{Q}) to be L-invariant inside ker P. In particular, e_{r}≡0 when E_{r}= N_{Q}^{⊥}.

(b) Lyapunov singular-value gap bound: Suppose QLQ is exponentially stable (ω_{0}(QLQ) <

0) and let W_{∞} := ∫^{ ∞}_{0} e^{s(QLQ)∗}(PLQ)^{∗}(PLQ)e^{sQLQ} ds ≥ 0 be the observability Gramian solving (QLQ)^{∗}W_{∞}+W_{∞}(QLQ) = −(PLQ)^{∗}(PLQ). If E_{r} is the spectral subspace of W_{∞} associated with its top r eigenvalues σ_{1}^{2}≥· · · ≥σ_{r}^{2}> σ_{r}^{2}_{+1}≥· · · (assuming σ_{r}> 0), then

```text
Π_{r}(QLQ)^{∗}Π^{⊥}_{r}W_{⊥}+ W_{r}Π_{r}(QLQ)Π^{⊥}_{r} = −Π_{r}(PLQ)^{∗}(PLQ)Π^{⊥}_{r}, (3.5)
```

where W_{r}= Π_{r}W_{∞}Π_{r} and W_{⊥}= Π^{⊥}_{r}W_{∞}Π_{r}^{⊥}, and consequently

```text
‖‖Π_{r}(QLQ)Π^{⊥}_{r}‖‖_{op}≤ (^{σ}r^{2}+1)/(σ_{r}^{2})‖QLQ‖_{op} +(‖PLQ‖_{op})/(σ_{r}^{2})‖PLQ Π^{⊥}_{r}‖_{op}.
```

Proof. (a) Since Ψ(t) = e^{tL}Ψ_{0} satisfies (d)/(dt)(P_{r}Ψ) = P_{r}LP_{r}(P_{r}Ψ) + P_{r}LQ_{r}(Q_{r}Ψ) = L̂_{r}(P_{r}Ψ) + P_{r}LQ_{r}Ψ and e_{r}(0) = 0, variation of constants for e˙_{r}=L̂_{r}e_{r} + P_{r}LQ_{r}Ψ gives (3.4) directly.

(b) Because Π_{r} is a spectral projection of W_{∞}, Π_{r}W_{∞} = W_{∞}Π_{r} = W_{r} and Π^{⊥}_{r}W_{∞} = W_{∞}Π_{r}^{⊥}=W_{⊥}. Multiplying the Lyapunov equation on the left by Π_{r} and on the right by Π^{⊥}_{r} produces (3.5). Since ‖W_{r}^{−1}‖_{op} = σ_{r}^{−2} on E_{r} and ‖W_{⊥}‖_{op} = σ_{r}^{2}_{+1}, multiplying by W^{ −}_{r}^{1} and taking operator norms gives the stated bound.

Remark 3.7 (Exact vs. Approximate Closure and Output vs. Physical Equivalence). Theorem 3.6 separates three distinct notions: (i) exact autonomous closure (P_{r}LQ_{r} =0, zero error for all t ≥0); (ii) approximate Galerkin closure, whose error depends on the invariant-subspace defect ‖P_{r}LQ_{r}‖_{op} and is guaranteed small by a Gramian spectral gap σ_{r+1} ≪σ_{r} (cf. also balanced truncation [26] for H_{∞} kernel error 2∑_{j>r}σ_{j}^{Hankel}); and (iii) physical state-space equivalence, which is never enforced by output equivalence alone since arbitrary dynamics inside N_{full} remain invisible to x(t). In verify_01, both (3.4) and (3.5) hold to residuals ≤5.74 × 10^{−16}.

## 3.4 Nonlinear Boundary: Failure of Output-Injection Invariance

In [62, Section 8, Theorem 8.2], autonomous closure PLQ = 0 is generalized to a smooth surjective submersion p : S → T and smooth vector field X on S: a projected field Y with Dp∘X= Y∘p exists iff Dp_{s}X_{s} is constant along fibers of p. In geometric nonlinear control [34], the local analogue of W is the observation space 𝒪(p, X) := span_{ℝ}{ℒ^{k}_{X}(f ∘p) : f ∈C^{∞}(T), k≥ 0}, whose annihilator distribution ∆_{unobs}= ker d𝒪 is involutive and X-invariant, yielding a local Frobenius quotient manifold near any regular point where dim d𝒪 is locally constant. However, Theorem 3.1 fails fundamentally in three ways:

Proposition 3.8 (Three Obstructions Breaking Linear Theorem 3.1 in Nonlinear Systems).

(a) Failure of output-injection invariance (2D unresolved injection): On S= ℝ^{2}_{(x,z)} with readout p(x, z) = x and vector field x˙ = z^{2}, z˙= c (where c ∈ℝ is a constant QLP-type output injection): at c = 0, x(t) = x_{0} + z_{0}^{2}t, so (x_{0}, +z_{0}) and (x_{0}, −z_{0}) are globally indistinguishable; at c = 1, x(t) = x_{0} + z_{0}^{2}t + z_{0}t^{2} +(1)/(3)t^{3}, so x(t; +z_{0}) −x(t; −z_{0}) = 2z_{0}t^{2}, making every pair with z_{0}≠ 0 globally distinguishable.

<!-- Source PDF page 21 -->

(b) Failure of output-injection invariance (3D resolved injection): On S = ℝ^{3}_{(x,z1,z2)} with

p(x, z_{1}, z_{2}) = x and x˙ = z_{1} + c, z˙_{1}= xz_{2}, z˙_{2}= 0 (where c is a constant PLP-type resolved injection): at (0, 0, z_{2}), rank d𝒪(0, 0, z_{2}) = 2 when c = 0 (all (0, 0, z_{2}) are indistinguishable), whereas rank d𝒪(0, 0, z_{2}) = 3 when c = 1 (full local observability via...x (0) = z_{2}).

(c) Stratified and non-Hausdorff quotients: In (a) with c=0, the global indistinguishability

quotient S/∼_{obs}^{∼}= ℝ_{x} × [0, ∞)_{z}2 is a manifold with boundary (singular rank drop at z= 0). Even when dim d𝒪 is globally constant, e.g., S= ℝ^{2}\{(0, 0)} with X= ∂_{y} and p(x, y) = x, the Frobenius leaf space of ∆_{unobs}= span{∂_{y}} is the non-Hausdorff line with two origins.

Proof. Direct integration gives x(t)=x_{0}+∫^{ t}_{0}(z_{0}+ cs)^{2} ds=x_{0}+ z_{0}^{2}t + cz_{0}t^{2}+(1)/(3)c^{2}t^{3} for (a). For (b), the Lie derivatives of h_{0}= x are h_{1}= z_{1} + c, h_{2}= xz_{2}, h_{3}= (z_{1} + c)z_{2}; evaluating the Jacobian ∂(h_{0}, h_{1}, h_{2}, h_{3})/∂(x, z_{1}, z_{2}) at (0, 0, z_{2}) yields rows (1, 0, 0), (0, 1, 0), (z_{2}, 0, 0), (0, z_{2}, c), which has rank 2 for c = 0 and rank 3 for c = 1 (verified symbolically in verify_01). Part (c) is immediate from the explicit orbit spaces.
