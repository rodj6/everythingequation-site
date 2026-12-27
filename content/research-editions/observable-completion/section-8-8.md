<!-- Source PDF page 116 -->

## 8.8 Sharp Passive Qubit Theorem at Linear Control Noise: Exact Half-Space Recursion and Lyapunov Sub-Solutions

Subsection 8.7 left open a central structural question: can a single fixed passive qubit coherent Lüders instrument ℐ_{p,η,0} – holding the control alphabet 𝒰, blur η∈(0, 1), and branch weights p_{u} = (1−q)/(A), q ∈(0, 1) strictly constant as ε↓0, with no active scheduling (q_{t} ∈{0, 1}) and no candidate-targeted control – simultaneously tolerate linear per-control depolarization p = c_{p}ε and achieve the universal optimal pooled detection weight Ω(ε) on the unmodified tree ℬ^{T(ε)}

```text
(T(ε) = O(log(1/ε)))?
```

Three distinct obstacles block naive adaptations of Theorem 8.29(c)(ii) (the p=0 Sobolev proof) and Theorem 8.14 (the single-word linear-noise IFS):

(1) A whole-trajectory depolarization perturbation scales as O(p log(1/ε)), which diverges relative to the ε margin scale when p = c_{p}ε;

(2) Even if one proves a global O(p) impurity floor 𝔼[D(⃗B_{T} )] = O(p) under the trace-weighted

law of passive leaves, Markov’s inequality alone cannot exclude all impurity concentrating inside a target cap of area O(ε) – direction and impurity must be coupled on the same leaves; and

(3) Under the exact noisy backward evolution on the Bloch ball B^{3}, the Lüders readout

map Ψ_{j}(⃗b) acts nonlinearly on direction and purity together, while the second moment 𝔼[D(⃗B_{T} )^{2}]/p^{2} diverges logarithmically (preventing naive L^{2} Cauchy–Schwarz coupling).

In this subsection we resolve the passive qubit problem affirmatively and completely. The

<!-- Source PDF page 117 -->

key structural discovery is that passing to the adjoint unnormalized half-space pairing functional

```text
𝒰_{T}^{(p)}(⃗v, τ) := (1)/(2) ∑ tr(E_{w}^{(p,η,0)}) [τ−δ( ̂E_{w}^{(p,η,0)},[⃗v])]
w∈ℬ^{T+}
```

eliminates all three obstacles simultaneously: 𝒰_{T}^{(p)} obeys an exact, closed, positive, monotone

linear recursion 𝒰_{T}^{(p}_{+1}^{)} =ℒ_{p}𝒰_{T}^{(p)} directly on the parameter space S^{2}× [0,(1)/(2)] (coupling direction and impurity automatically on the actual passive leaves), admits the noiseless Sobolev limit U_{0}(⃗v, τ) as an exact ℒ_{0}-fixed point with exact O(pτ) one-step control perturbation, and contracts linear perturbations τh(⃗v) geometrically via a self-adjoint harmonic Lyapunov function h ∈ ℋ_{0} ⊕ℋ_{2}. Iterating a monotone family of Lyapunov sub-solutions Φ_{n}(⃗v, τ) = [αU_{0}(⃗v, τ) −(Cp + Aθ^{n})τh(⃗v)]_{+} from a fixed finite depth T_{0} down to τ(ε)= (ε)/(2(1+2ε)) in N(ε)=O(log(1/ε)) steps yields the full sharp theorem with completely explicit zero-hidden-constant certifications on d = 2 LPS.

Lemma 8.34 (Exact Trace-Weighted Noisy Bloch-Ball Dynamics, Self-Adjoint Impurity Operator, and Global O(p) Floor). Fix d = 2, readout blur η ∈ (0, 1) with c := 1 −η ∈ (0, 1), readout weight q ∈ (0, 1), and a symmetric finite unitary control alphabet 𝒰 (A = |𝒰| ≥ 2, p_{u} =p_{0} = (1−q)/(A)) whose averaging operator (Tf)(⃗v)= (1)/(A)∑_{u∈𝒰}f(R_{u⃗v}) has spectral gap γ_{S} >0 on L^{2}_{0}(S^{2}) (λ_{T} := e^{−γS} < 1). Let ℐ_{p,η,0} be the passive coherent Lüders instrument with per-control depolarization p ∈[0, 1).

(a) Exact trace-weighted Bloch-ball Markov chain: For each leaf w∈ℬ^{T}, represent its normalized effect by its Bloch vector⃗b_{w}∈B^{3} via Ê_{w}^{(p,η,0)}= (1)/(2)(I_{2}+⃗b_{w}·⃗σ), with determinant impurity D(⃗b) := 1−‖⃗b‖^{2}= 4 det( Ê) = 4 tr(Λ^{2} ̂E) ∈[0, 1] and exact infidelity δ( E,̂ [⃗v]) = (1)/(2)(1−⃗b·⃗v). Then the trace-weighted empirical probability measure

$$
\mu_T^{(p)}(A):=\frac12\sum_{w\in\mathcal B^T}\operatorname{tr}(E_w^{(p,\eta,0)})\mathbf 1_{\{\vec b_w\in A\}}\qquad (A\subseteq\overline{B^3}\ \text{Borel})
$$

coincides identically with the time-T law of the time-homogeneous Markov chain {BB_{t}}_{t≥0} on B^{3} starting at⃗B_{0}=⃗0 with one-step transitions from⃗b = (b_{x}, b_{y}, b_{z}) ∈B^{3}:

• Control u ∈𝒰 (probability p_{0}= (1−q)/(A), total 1 −q):⃗b^{′}= (1 −p)R_{u⃗b} (where V_{u}^{∗}(⃗b ·⃗σ)V_{u}= (R_{u⃗b}) ·⃗σ), obeying the exact impurity update

```text
D((1 −p)R_{u⃗b}) = (1 −p)^{2}D(⃗b) + p(2 −p). (8.120)
```

• Coherent Lüders readout m_{j} (j ∈{0, 1}, c_{j} := (−1)^{j}c, probability q(1+c_{j}bz)/(2), total q): b^{′}= Ψ_{j}(⃗b), where

$$
\Psi_j(\vec b):=\left(\frac{\sqrt{1-c^2}\,b_x}{1+c_j b_z},\ \frac{\sqrt{1-c^2}\,b_y}{1+c_j b_z},\ \frac{b_z+c_j}{1+c_j b_z}\right),\qquad D(\Psi_j(\vec b))=\frac{1-c^2}{(1+c_j b_z)^2}D(\vec b).\tag{8.121}
$$

(b) Self-adjoint impurity operator and universal harmonic Lyapunov contraction: On L^{2}(S^{2}, dµ),

define the positive linear operators

$$
(\mathcal M_{\mathrm{imp}}f)(\vec v):=\frac{1-c^2}{2(1-cv_z)}f(\phi_0(\vec v))+\frac{1-c^2}{2(1+cv_z)}f(\phi_1(\vec v)),\qquad \mathcal Q_{\mathrm{imp}}:=(1-q)T+q\mathcal M_{\mathrm{imp}},\tag{8.122}
$$

where $\phi_0(\vec v)=\left(\frac{\sqrt{1-c^2}v_x}{1-cv_z},\frac{\sqrt{1-c^2}v_y}{1-cv_z},\frac{v_z-c}{1-cv_z}\right)=\psi_1(\vec v)$ and ϕ_{1}(⃗v) = ψ_{0}(⃗v). Then ℳ_{imp} and

𝒬_{imp} are self-adjoint on L^{2}(S^{2}) with (ℳ_{imp}1)(⃗v)= (1−c^{2})/(1−c^{2}v_{z}^{2}) ≤1. Moreover, letting h_{0} :=

<!-- Source PDF page 118 -->

(I −T|_{ℋ2})^{−1}(v_{z}^{2}−(1)/(3))∈ℋ_{2} (the unique degree-2 harmonic polynomial solving (I −T)h_{0}= v_{z}^{2}−(1)/(3)), setting

```text
√ ) { ( )2}
M_{h} := (2)/(3(1 −λ_{T} )), C_{0} := M_{h} 2c (2)/(1 −c)+(c^{2})/(1 −c^{2}) , δ_{0} := min (1)/(6), (1 −q)/(4qC_{0}) ,
{_{qc}2_{δ} }
β := min (1)/(2M_{h}), (^{0} ) ,
{^{2(1−q)/(3)+ qC}} 0
η_{V} := min (1 −q)/(4)β, (1)/(2)qc^{2}δ_{0} , θ_{V} := 1 −(2)/(3)η_{V} ∈ (0, 1), (8.123)
```

the harmonic polynomial h(⃗v) := 1 + βh_{0}(⃗v) satisfies (1)/(2) ≤h(⃗v) ≤ (3)/(2) and

```text
(𝒬_{imp}h)(⃗v) ≤ θ_{V} h(⃗v) ∀⃗v∈S^{2}. (8.124)
```

For any symmetric alphabet whose averaging operator obeys the axisymmetric second-moment identity (Tb^{2}_{z})(⃗b) = (1−λax)/(3)‖bb‖^{2}+λ_{ax}b_{z}^{2} with λ_{ax}∈[−λ_{T}, λ_{T}] (automatically satisfied by cubically symmetric alphabets such as the p=5 LPS gate set {(I± 2iσ_{a})/√5}, where λ_{ax}= (9)/(25) and (Tb^{2}_{z})(⃗b) = (16)/(75)‖bb‖^{2}+(9)/(25)b_{z}^{2}), one has h_{0}(⃗v) = (1)/(1−λax)(v_{z}^{2}−(1)/(3)), so h(⃗v) = C_{ax} h_{ax}(⃗v)

with C_{ax}:= 1 −(β)/(3(1−λax)) ∈[(3)/(4), 1) and axisymmetric profile h_{ax}(⃗v) := 1 + β_{ax}v_{z}^{2}∈[1, 1 + β_{ax}]

at rescaled weight β_{ax}:= (3β)/(3(1−λax)−β) >0, obeying (𝒬_{imp}h_{ax})(z)≤θ_{V} h_{ax}(z) with the same

general factor θ_{V} =1 −(2)/(3)η_{V} . More generally, for any β_{ax}>0 and θ_{V}^{ax}∈(0, 1) satisfying the one-dimensional contraction (𝒬_{imp}h_{ax})(z) ≤ θ_{V}^{ax}h_{ax}(z) on [−1, 1] (in particular, the rescaled general pair (β_{ax}, θ_{V} ) above or a tighter directly interval-certified pair on p = 5 LPS), V (⃗b) := (1 + β_{ax}b^{2}_{z})D(⃗b) satisfies the exact global Bloch-ball Lyapunov contraction

```text
𝔼[V (⃗B_{t+1}) |⃗B_{t}=⃗b] ≤ θ_{V}^{ax}V (⃗b) + 2(1 −q)(1 + β_{ax}) p ∀⃗b ∈B^{3}, (8.125)
```

yielding the uniform O(p) global impurity floor 𝔼[D(⃗B_{t})]≤(θ_{V}^{ax})^{t} +(2(1−q)(1+βax))/(1−θ_{V}^{ax})p for all

t ≥0 and all p ∈[0, 1).

Proof. (a) Because ∑_{u∈𝒰}Φ_{u}^{(p)†}( Ê)+∑^{1}_{j=0}Φ_{m}^{(η,}_{j}^{0)†}( Ê) has trace (1−q) tr( Ê)+q tr((F_{0}+F_{1}) Ê) = 1

for every Ê ∈𝒟(ℂ^{2}), induction on T ≥ 0 (prepending b ∈ℬ to w ∈ℬ^{T}, so E_{bw}^{(p,η,0)} =

Φ_{b}^{(p,η,0)†}(E_{w}^{(p,η,0)}) with (1)/(2)tr E_{bw} = ((1)/(2)tr E_{w}) tr(Φ_{b}^{†}( ̂E_{w}))) identifies µ^{(}_{T}^{p)} with the time-T law of

{BB_{t}}_{t≥0} starting at⃗B_{0}=⃗0 (Ê_{∅}= (1)/(2)I_{2}). Under control u, Φ^{(}_{u}^{p)†}( Ê) = p_{0} ·(1)/(2)(I_{2} + (1 −p)(R_{u⃗b}) ·⃗σ) has trace p_{0} and Bloch vector (1 −p)R_{u⃗b}, giving (8.120). Under readout m_{0} (F_{0}=diag(α, β) with α = (1+c)/(2), β = (1−c)/(2), 4αβ = 1−c^{2}, so 2√αβ = √1 −c^{2}), direct 2×2 multiplication gives tr(F_{0}Ê) = (1+cbz)/(2) and normalized Bloch vector Ψ_{0}(⃗b) in (8.121), while 1 −‖Ψ_{0}(⃗b)‖^{2} =

$\frac{(1+cb_z)^2-(1-c^2)(b_x^2+b_y^2)-(b_z+c)^2}{(1+cb_z)^2}=\frac{(1-c^2)(1-\lVert\vec b\rVert^2)}{(1+cb_z)^2}$ (using (1 + cb_{z})^{2}−(b_{z} + c)^{2}= (1 −c^{2})(1 −b^{2}_{z})); m_{1} follows by c →→−c (verify_11 [11.1]).

(b) For f, g ∈ L^{2}(S^{2}), changing variables u = ϕ_{0}(v) (v = ψ_{0}(u), dµ(u) = J_{0}(v) dµ(v) = (1−c^{2})/((1−cvz)^{2}) dµ(v), and 1 + cu_{z}= (1−c^{2})/(1−cvz)) gives

```text
∫ f(ϕ_{0}(v))(1 −c^{2})/(2(1 −cv_{z}))g(v) dµ(v) = ∫ f(u)(1 −c^{2})/(2(1 + cu_{z}))g(ψ_{0}(u))dµ(u);
S^{2} S^{2}
```

since ψ_{0}= ϕ_{1} and ψ_{1}= ϕ_{0}, summing j= 0, 1 proves ℳ^{∗}_{imp}= ℳ_{imp}, and symmetry of 𝒰 gives

T^{∗}=T, so 𝒬^{∗}_{imp}=𝒬_{imp}. Direct addition gives (ℳ_{imp}1)(⃗v)= (1−c^{2})/(2)((1)/(1−cvz)+(1)/(1+cvz))= (1−c^{2})/(1−c^{2}v_{z}^{2}) =

```text
1 −(c^{2}(1−v_{z}^{2}))/(1−c^{2}v_{z}^{2}) ≤1.
```

<!-- Source PDF page 119 -->

Because T commutes with ∆, it preserves the 5-dimensional eigenspace ℋ_{2} (∆= −6) with ‖T|_{ℋ2}‖_{L}2_{→L}2≤λ_{T} < 1, so h_{0}=∑^{∞}_{k=0}T^{ k}(v_{z}^{2}−(1)/(3)) ∈ℋ_{2} is well defined and satisfies (Th_{0})(⃗v) = h_{0}(⃗v) −(v_{z}^{2}−(1)/(3)). Since ‖v_{z}^{2}−(1)/(3)‖_{L}2 = (2)/(3√5) and the spherical-harmonic addition theorem on ℋ_{2}

yields ‖f‖_{L}∞ ≤√5‖f‖_{L}2, we obtain ‖h_{0}‖_{L}∞_{(S}2_{)}≤ (2)/(3(1−λ_{T} )) = M_{h}. Writing h_{0}(⃗v) =⃗v^{⊤}Qvv for a real symmetric traceless 3×3 matrix Q gives ‖Q‖_{op}= ‖h_{0}‖_{L}∞≤M_{h} and hence |h_{0}(⃗w)−h_{0}(⃗v)| = |(⃗w −⃗v)^{⊤}Q(⃗w +⃗v)| ≤2M_{h}‖⃗w −⃗v‖_{2} for all⃗v,⃗w∈S^{2}. Moreover,

```text
√ √
1 −⃗v · ϕ_{0}(⃗v) = 1 −(1 −c^{2}(1 −v_{z}^{2}) + v_{z}(v_{z}−c))/(1 −cv_{z}) = ((1 − 1 −c^{2})(1 −v_{z}^{2}))/(1 −cv_{z}) ≤ (c^{2})/(1 −c)(1 −v_{z}^{2}),
```

so ‖ϕ_{j}(⃗v) −⃗v‖_{2} =√2(1 −⃗v · ϕ_{j}(⃗v))≤c√(2)/(1−c)√1 −v_{z}^{2} for both j ∈{0, 1}. Writing w_{j}(z):=

(1−c^{2})/(2(1−c_{j}z)) (w_{0} + w_{1}= (1−c^{2})/(1−c^{2}z^{2}) ≤1) gives

```text
|| || ∑1 || ||
(ℳ_{imp}h_{0})(⃗v) −h_{0}(⃗v) ≤ w_{j}(v_{z})h_{0}(ϕ_{j}(⃗v)) −h_{0}(⃗v) +(c^{2}(1 −v_{z}^{2}))/(1 −c^{2}v_{z}^{2})|h_{0}(⃗v)|
j=0 √ ) √
≤ 2M_{h} c (2)/(1 −c)+(c^{2}M_{h})/(1 −c^{2}) 1 −v_{z}^{2} = C_{0}√1 −v_{z}^{2}.
```

Hence h(⃗v) = 1 + βh_{0}(⃗v) satisfies (1)/(2) ≤h ≤ (3)/(2) (by β≤ (1)/(2M_{h})) and

```text
(𝒬_{imp}h)(⃗v) −h(⃗v) ≤−(1 −q)β(v_{z}^{2}−(1)/(3))−qc^{2}(1 −v_{z}^{2}) + qβC_{0}√1 −v_{z}^{2}.
```

If 1 −v_{z}^{2}≤δ_{0}, then v_{z}^{2}−(1)/(3) ≥ (1)/(2) and qC_{0}√1 −v_{z}^{2}≤ (1−q)/(4), so the right-hand side is ≤−(1−q)/(4)β. If 1−v_{z}^{2}> δ_{0}, then −(v_{z}^{2}−(1)/(3)) ≤ (1)/(3) and √1 −v_{z}^{2}≤1, so by choice of β in (8.123) the right-hand side is ≤−qc^{2}δ_{0} +β((1−q)/(3)+qC_{0}) ≤−(1)/(2)qc^{2}δ_{0}. In both regimes (𝒬_{imp}h)(⃗v)−h(⃗v) ≤−η_{V} ≤−(2)/(3)η_{V} h(⃗v), proving (8.124).

Finally, under the axisymmetric second-moment condition (Tb^{2}_{z})(⃗b) = (1−λax)/(3)‖bb‖^{2}+λ_{ax}b^{2}_{z} (λ_{ax} ∈ [−λ_{T} , λ_{T} ]; on the p = 5 LPS alphabet, the two z-rotations preserve b^{2}_{z} while the four x/y-rotations with cosine −(3)/(5) and sine ±(4)/(5) average (R_{u⃗b})^{2}_{z} to (9)/(25)b^{2}_{z}+(16)/(25)b_{y/x}^{2}, giving (1)/(6)∑_{u}(R_{u⃗b})^{2}_{z}=

(16)/(75)‖bb‖^{2} +(9)/(25)b_{z}^{2}, i.e. λ_{ax}= (9)/(25); verify_11 [11.1]), one has (I −T)(v_{z}^{2}−(1)/(3)) = (1 −λ_{ax})(v_{z}^{2}−(1)/(3)) on

S^{2}, hence h_{0}(⃗v) = (1)/(1−λax)(v_{z}^{2}−(1)/(3)). Because β≤ (1)/(2M_{h}) = (3(1−λ_{T} ))/(4) ≤ (3(1−λax))/(4), C_{ax}:= 1 −(β)/(3(1−λax)) ∈

[(3)/(4), 1) is strictly positive, so h(⃗v) = C_{ax}(1+β_{ax}v_{z}^{2}) = C_{ax}h_{ax}(⃗v) with β_{ax} := (3β)/(3(1−λax)−β) >

0, and linearity of (8.124) immediately gives (𝒬_{imp}h_{ax})(z) ≤ θ_{V} h_{ax}(z) with θ_{V} = 1− (2)/(3)η_{V} . For any β_{ax} > 0 and θ_{V}^{ax} ∈ (0, 1) obeying (𝒬_{imp}h_{ax})(z) ≤ θ_{V}^{ax}h_{ax}(z) on [−1, 1], note that 0 ≤ (1)/(A)∑_{u}(R_{u⃗b})^{2}_{z} = (1−λax)/(3)‖bb‖^{2}+ λ_{ax}b_{z}^{2} ≤‖⃗b‖^{2} ≤ 1 for every⃗b ∈ B^{3}; since (1 −p)^{2} ∈ (0, 1] and (1−λax)/(3) > 0, multiplying by (1 −p)^{2} yields (1 −p)^{2}(1)/(A)∑_{u}(R_{u⃗b})^{2}_{z} ≤ (1−λax)/(3) + λ_{ax}b_{z}^{2} (even if λ_{ax}< 0) and ≤1. Averaging (1 + β_{ax}(1 −p)^{2}(R_{u⃗b})^{2}_{z})[(1 −p)^{2}D(⃗b) + p(2 −p)] over u ∈𝒰 gives

at most (Th_{ax})(b_{z})D(⃗b) + 2(1 + β_{ax})p, while the readout expectation equals ∑^{1}_{j=0}(1+c_{j}bz)/(2)(1 +

β_{ax}(Ψ_{j}(⃗b)_{z})^{2})(1−c^{2})/((1+c_{j}bz)^{2}) D(⃗b) = (ℳ_{imp}h_{ax})(b_{z})D(⃗b) (by Ψ_{0}(⃗b)_{z} = ϕ_{1}(b_{z}) and Ψ_{1}(⃗b)_{z} = ϕ_{0}(b_{z})).

Combining control and readout terms yields (8.125), which unrolls from V (⃗0)=1 via D(⃗b)≤ V (⃗b) to 𝔼[D(⃗B_{t})] ≤𝔼[V (⃗B_{t})] ≤(θ_{V}^{ax})^{t} +(2(1−q)(1+βax))/(1−θ_{V}^{ax})p.

We now establish the exact adjoint half-space pairing recursion on S^{2}× [0,(1)/(2)] that couples direction and impurity directly on the unmodified passive tree ℬ^{T}.

Lemma 8.35 (Exact Adjoint Half-Space Pairing Recursion, Noiseless Fixed Point, and Small-τ Contraction). Under the hypotheses of Lemma 8.34, for each⃗v ∈ S^{2} and τ ∈ ℝ define the

<!-- Source PDF page 120 -->

Hermitian half-space operator H(⃗v, τ) := P⃗v −(1 −τ)I_{2}= (τ −(1)/(2))I_{2} +(1)/(2⃗)v ·⃗σ (P⃗v= (1)/(2)(I_{2} +⃗v ·⃗σ)), and define the unnormalized pooled pairing functional at depth T ≥0:

```text
𝒰_{T}^{(p)}(⃗v, τ) := (1)/(2) ∑(tr(H(⃗v, τ) E_{w}^{(p,η,0)})) = (1)/(2) ∑ tr(E_{w}^{(p,η,0)}) [τ−δ( ̂E_{w}^{(p,η,0)},[⃗v])] .
w∈ℬ^{T+} w∈ℬ^{T+}
(8.126)
```

(a) Exact positive linear recursion, depth monotonicity, and finite-depth noise continuity: For

every u ∈𝒰, every j ∈{0, 1} (c_{j} := (−1)^{j}c), every p ∈ [0, 1), every⃗v ∈ S^{2}, and every

$$
\begin{gathered}\tau\in(0,1),\\ \Phi_u^{(p)}\big(H(\vec v,\tau)\big)=p_0(1-p)\,H\left(R_u^{\mathrm{fwd}}\vec v,\ \tau_c\right),\\ \Phi_{m_j}^{(\eta,0)}\big(H(\vec v,\tau)\big)=q\,\frac{R_j(\vec v,\tau)}2\,H(\vec v'_j(\vec v,\tau),\ \tau'_j(\vec v,\tau)),\end{gathered}\tag{8.127}
$$

where V_{u}(⃗v ·⃗σ)V_{u}^{∗}= (R_{u}^{fwd}v) ·⃗σ, τ_{c}:= (τ−p/2)/(1−p), and

```text
R_{j}(⃗v, τ) := √(1 −c_{j}v_{z} −2τ)^{2}+ 4(1 −c^{2})τ(1 −τ) > 0,⃗
(√ √ )
v_{j}^{′}(⃗v, τ) := (1 −c^{2}v_{x}, 1 −c^{2}v_{y}, v_{z} + c_{j}(2τ−1))/(R_{j}(⃗v, τ)) ∈ S^{2},
τ_{j}^{′}(⃗v, τ) := (R_{j}(⃗v, τ) + 2τ−1 + c_{j}v_{z})/(2R_{j}(⃗v, τ)) = (2(1 −c^{2})τ(1 −τ))/(R_{j}(⃗v, τ)(R_{j}(⃗v, τ) + 1 −c_{j}v_{z} −2τ)) ∈ (0, 1).
(8.128)
```

Consequently, defining the positive linear operator ℒ_{p} on nonnegative functions F :S^{2}× (0, 1) →ℝ_{≥0} (extended by F(·, τ) := 0 for τ ≤0) by

$$
(\mathcal L_pF)(\vec v,\tau):=(1-q)(1-p)\frac1A\sum_{u\in\mathcal U}F(R_u^{\mathrm{fwd}}\vec v,\ \tau_c)+q\sum_{j=0}^1\frac{R_j(\vec v,\tau)}2\,F(\vec v'_j(\vec v,\tau),\ \tau'_j(\vec v,\tau)),\tag{8.129}
$$

we have 𝒰_{T}^{(p}_{+1}^{)} = ℒ_{p}𝒰_{T}^{(p)} identically for every T ≥0. Moreover, 𝒰_{T}^{(p}_{+1}^{)} (⃗v, τ) ≥𝒰_{T}^{(p)}(⃗v, τ) for all T ≥0, and

```text
||𝒰_{T}^{(p)}(⃗v, τ) −𝒰_{T}^{(0)}(⃗v, τ)|| ≤ 2Tp ∀T ≥0, ∀⃗v∈S^{2}, ∀τ ∈[0, 1]. (8.130)
```

(b) Exact noiseless fixed point and one-step control perturbation: Assume (q, η) lies in the

Sobolev-contractive regime (8.110), with invariant probability density ρ_{∞}∈H^{2}(S^{2}) obeying c_{0}≤ρ_{∞}(⃗u) ≤2 −c_{0} on S^{2} (Theorem 8.29(c)(ii)). Define

```text
U_{0}(⃗v, τ) := ∫_{S2}(τ−t(⃗u,⃗v))_{+}ρ_{∞}(⃗u) dµ(⃗u) (t(⃗u,⃗v) := (1 −⃗u ·⃗v)/(2)). (8.131)
```

Then ℒ_{0}U_{0} =U_{0} identically on S^{2}× (0, 1), (c_{0})/(2)τ^{ 2} ≤U_{0}(⃗v, τ)≤ (2−c_{0})/(2)τ^{ 2} on S^{2} × [0, 1], and for every p ∈[0, 1),⃗v∈S^{2}, and τ ∈[0,(1)/(2)],

```text
(ℒ_{p}U_{0})(⃗v, τ) ≥ U_{0}(⃗v, τ) − ((1 −q)(2 −c_{0}))/(2)p τ. (8.132)
```

(c) Small-τ contraction on τh(⃗v): Let h(⃗v) = 1+βh_{0}(⃗v) ∈[(1)/(2),(3)/(2)], M_{h}, and θ_{V} = 1−(2)/(3)η_{V} ∈(0, 1)

be as in Lemma 8.34(b), and set θ:= (1+θ_{V})/(2) =1 −(1)/(3)η_{V} ∈(θ_{V} , 1). For every τ ∈(0,(1−c)/(4)]

<!-- Source PDF page 121 -->

and every⃗v∈S^{2}, both τ_{0}^{′}(⃗v, τ), τ^{ ′}_{1}(⃗v, τ) ∈(0,(1)/(2)], and

```text
∑1 ( )
(1)/(τ) (R_{j}(⃗v, τ))/(2)τ_{j}^{′}(⃗v, τ) h v_{j}^{′}(⃗v, τ) ≤ (ℳ_{imp}h)(⃗v) + K_{1} τ,
j=0
K_{1} := (3(1 + c)(1 + 2c) + 64c(1 + c)βM_{h})/((1 −c)^{2}). (8.133)
```

Consequently, setting τ_{∗} := min{(1−c)/(4), (1−θ_{V})/(4qK_{1})} = min{(1−c)/(4), (η_{V})/(6qK_{1})} > 0, we have for every p ∈[0, 1),⃗v∈S^{2}, and τ ∈[0, τ_{∗}],

```text
(ℒ_{p}(τh))(⃗v, τ) ≤ θ τ h(⃗v). (8.134)
```

Proof. (a) Since tr H(⃗v, τ) = 2τ−1, applying Φ^{(}_{u}^{p)} yields

$$
\Phi_u^{(p)}\big(H(\vec v,\tau)\big)=p_0\left[\left(\tau-\frac12\right)I_2+\frac{1-p}2(R_u^{\mathrm{fwd}}\vec v)\cdot\vec\sigma\right]=p_0(1-p)\,H\left(R_u^{\mathrm{fwd}}\vec v,\ \frac{\tau-p/2}{1-p}\right),
$$

using τ_{c} −(1)/(2) = (τ−1/2)/(1−p). For m_{0} (F_{0}=diag(α, β) with α= (1+c)/(2), β= (1−c)/(2), α + β=1, α −β=c,

4αβ= 1 −c^{2}, and hence 2√αβ=√1 −c^{2}), direct 2 × 2 multiplication gives

```text
F_{0}^{1/2}H(⃗v, τ)F_{0}^{1/2} = (1)/(4)[(2τ−1+cv_{z})I_{2}+⃗w_{0}·⃗σ],⃗ w_{0}:=(√1 −c^{2}v_{x},√1 −c^{2}v_{y},v_{z}+c(2τ−1)).
```

Because det(F_{0}) = (1−c^{2})/(4) and det(H(⃗v, τ)) = −τ(1 −τ), taking determinants yields (2τ−1 + cv_{z})^{2}−‖⃗w_{0}‖^{2} =16 det(F_{0}) det(H)=−4(1 −c^{2})τ(1 −τ), so ‖⃗w_{0}‖=R_{0}(⃗v, τ)>0. Factoring out (R_{0})/(2) yields F_{0}^{1/2}H(⃗v, τ)F_{0}^{1/2} = (R_{0})/(2)H(⃗v_{0}^{′}, τ^{ ′}_{0}) with both expressions in (8.128) agreeing via R_{0}^{2}−(1 −cv_{z} −2τ)^{2}= 4(1 −c^{2})τ(1 −τ); m_{1} follows by c →→−c (verify_11 [11.2]).

Splitting ℬ^{T+1} = {bw : b ∈ℬ,w ∈ℬ^{T}}, using Hilbert–Schmidt adjointness tr(HE_{bw}) = tr(Φ_{b}(H)E_{w}), positive homogeneity (ax)_{+}= ax_{+} (a > 0), and the fact that tr(H(⃗w, τ_{c})E_{w}) ≤0 whenever τ_{c}≤0 (since H(⃗w, τ_{c}) ≤0 for τ_{c}≤0), yields 𝒰_{T}^{(p}_{+1}^{)} = ℒ_{p}𝒰_{T}^{(p)}. Depth monotonicity follows from E_{w}^{(p)}=∑_{b∈ℬ}E_{wb}^{(p)} (trace preservation of ℐ) and subadditivity of (·)_{+}: (tr(HE_{w}))_{+}= (∑_{b}tr(HE_{wb}))_{+}≤∑_{b}(tr(HE_{wb}))_{+}. For (8.130), induction on T (splitting each control branch

Φ_{u}^{(p)†}= (1 −p)Φ_{u}^{(0)†}+ p p_{0}(tr(·))/(2)I_{2}) writes every leaf effect as E_{w}^{(p)}= (1 −p)^{nc(w)}E_{w}^{(0)}+ ∆E_{w}^{(p)} with

∆E_{w}^{(p)}≥0 (n_{c}(w) ≤T control letters). Using |x_{+}−y_{+}| ≤|x−y|, ‖H(⃗v, τ)‖_{op}= max{τ, 1−τ} ≤

1, and ∑_{w∈ℬ}Ttr(∆E_{w}^{(p)}) = ∑_{w∈ℬ}T (1 −(1 −p)^{nc(w)}) tr(E_{w}^{(0)}) ≤2(1 −(1 −p)^{T} ) ≤2Tp yields

```text
||𝒰_{T}^{(p)}(⃗v, τ) −𝒰_{T}^{(0)}(⃗v, τ)|| ≤ (1)/(2) ∑[(1 −(1 −p)^{nc(w)})tr(E_{w}^{(0)}) + tr(∆E_{w}^{(p)})] ≤ 2Tp.
w∈ℬ^{T}
```

(b) For every pure state P⃗u=|⃗u⟩⟨⃗u| and every b∈ℬ at p=0, Φ^{(0)}_{b}^{†}(P⃗u)=w_{b}(⃗u) P_{ψb(⃗u)} is again rank 1 (w_{b}(⃗u) = ‖K_{b}^{∗}u‖^{2}> 0). By adjointness and positive homogeneity,

$$
\sum_{b\in\mathcal B}\left(\operatorname{tr}\big(\Phi_b^{(0)}(H(\vec v,\tau))\,P_{\vec u}\big)\right)_+=\sum_{b\in\mathcal B}w_b(\vec u)\left(\tau-t(\psi_b(\vec u),\vec v)\right)_+=\big(\mathcal P\big[(\tau-t(\cdot,\vec v))_+\big]\big)(\vec u).
$$

Integrating both sides against ρ_{∞}(⃗u) dµ(⃗u) uses (8.127) (at p = 0) on the left to produce (ℒ_{0}U_{0})(⃗v, τ) and uses 𝒫^{∗}ρ_{∞}=ρ_{∞} on the right to produce U_{0}(⃗v, τ), proving ℒ_{0}U_{0}=U_{0}. Since t(⃗u,⃗v) ∼ Uniform[0, 1] under µ and c_{0} ≤ ρ_{∞} ≤ 2 −c_{0}, integrating (τ −t)_{+} over [0, τ] gives (c_{0})/(2)τ^{ 2}≤U_{0}(⃗v, τ) ≤ (2−c_{0})/(2)τ^{ 2}. Next, because ℒ_{p} and ℒ_{0} share identical readout branches,

$$
(\mathcal L_p U_0-\mathcal L_0 U_0)(\vec v,\tau)=(1-q)\frac1A\sum_{u\in\mathcal U}\int_{S^2}\left[(1-p)\big(\tau_c-t(\vec u,R_u^{\mathrm{fwd}}\vec v)\big)_+-\big(\tau-t(\vec u,R_u^{\mathrm{fwd}}\vec v)\big)_+\right]\rho_\infty(\vec u)\,d\mu(\vec u).
$$

<!-- Source PDF page 122 -->

For every τ ∈[0,(1)/(2)], p∈[0, 1), and t∈[0, 1], note that (1 −p)(τ_{c} −t)=(τ−t) −p((1)/(2)−t). If t ≥τ, the integrand is ≥0 −0 = 0; if t < τ ≤ (1)/(2), then (1)/(2)−t ∈(0,(1)/(2)] and (x −y)_{+} −x ≥−y gives (1 −p)(τ_{c} −t)_{+} −(τ−t)_{+} ≥−p((1)/(2)−t)≥−(p)/(2). Integrating over {t<τ} against ρ_{∞} ≤2 −c_{0} proves (8.132).

(c) Fix τ ∈(0,(1−c)/(4)] and j∈{0, 1}; set D_{0}:= 1−c_{j}v_{z}≥1−c and D_{τ} := 1−c_{j}v_{z}−2τ ≥ (1−c)/(2) > 0. Since 2τ−1 + c_{j}v_{z} =−D_{τ} <0, the first expression in (8.128) immediately gives τ_{j}^{′}(⃗v, τ)< (1)/(2). Moreover, R_{j} ≥ D_{τ} ≥ (1−c)/(2), R_{j} +D_{0} ≥ (3)/(2)(1−c), and R_{j}^{2}−D_{0}^{2} = 4c_{j}τ(v_{z} −c_{j})+4c^{2}τ^{ 2} obeys |R_{j}^{2}−D_{0}^{2}| ≤ (4c(1 + c) + c^{2}(1 −c))τ ≤ 8cτ, yielding |R_{j}−D_{0}| ≤ (16c)/(3(1−c))τ ≤ (6c)/(1−c)τ and

|(R_{j}+ D_{τ}) −2D_{0}| ≤ (2+4c)/(1−c)τ. Defining w_{j}(⃗v, τ) := (R_{j})/(2τ)τ^{ ′}_{j}= ((1−c^{2})(1−τ))/(R_{j}+Dτ) (with w_{j}(⃗v, 0) = (1−c^{2})/(2D_{0})), we

obtain w_{j}(⃗v, τ) ≤ (1−c^{2})/(1−c) = 1 + c and

```text
w_{j}(⃗v, τ) −w_{j}(⃗v, 0) ≤ (1 −c^{2})(2D_{0} −(R_{j}+ D_{τ}))/(2D_{0}(R_{j}+ D_{τ})) ≤ ((1 −c^{2})(2 + 4c))/(2(1 −c)^{3})τ = ((1 + c)(1 + 2c))/((1 −c)^{2})τ.
```

Similarly, writing⃗w_{j}(τ) = R_{j⃗vj}^{′} and⃗w_{j}(0) = D_{0}ϕ_{j}(⃗v) with ‖⃗w_{j}(τ)−⃗w_{j}(0)‖_{2} = 2cτ and ‖⃗w_{j}(0)‖_{2}= D_{0} yields

```text
‖‖^{⃗v}_{j}^{′}(⃗v, τ) −ϕ_{j}(⃗v)‖‖_{2} ≤ (2cτ+ |D_{0} −R_{j}|)/(R_{j}) ≤ ((2c +(6c)/(1−c) τ)/((1−c)/(2))) = (4c(4 −c))/((1 −c)^{2})τ ≤ (16c)/((1 −c)^{2})τ.
```

Combining these two bounds with 0 < h ≤ (3)/(2) and |h(⃗v_{j}^{′})−h(ϕ_{j})| = β|h_{0}(⃗v_{j}^{′})−h_{0}(ϕ_{j})| ≤ 2βM_{h}‖⃗v_{j}^{′} −ϕ_{j}‖_{2} and summing over j = 0, 1 proves (8.133). Finally, because (1 −p)(τ_{c})_{+} = (τ−(p)/(2))_{+}≤τ and h ≥ (1)/(2), applying Lemma 8.34(b) yields on [0, τ_{∗}]

```text
(ℒ_{p}(τh))(⃗v, τ) ≤ τ (𝒬_{imp}h)(⃗v)+qK_{1}τ^{2} ≤ (θ_{V} + 2qK_{1}τ_{∗}) τ h(⃗v) ≤ (1 + θ_{V})/(2)τ h(⃗v) = θ τ h(⃗v),
```

proving (8.134) (verify_11 [11.2]).

We now assemble Lemmas 8.34–8.35 and Theorem 8.29(c) into the sharp passive qubit theorem at linear control noise.

Theorem 8.36 (Sharp Passive Qubit Theorem at Linear Control Noise: Simultaneous Ω(ε) Pooled Weight and Θ(ε) Tolerance). Fix d=2, a symmetric finite unitary control alphabet 𝒰 (A = |𝒰| ≥2) with spectral gap γ_{S}> 0 on L^{2}_{0}(S^{2}), and fixed readout blur η∈(0, 1) and readout branch weight q∈(0, 1) in the Sobolev-contractive regime (8.110) (κ^{∗}< 1, κ < 1, c_{0}> 0). Hold the instrument ℐ_{p,η,0}, control alphabet 𝒰, blur η, and branch weights p_{u}= (1−q)/(A), q strictly fixed as

$$
\varepsilon\downarrow0.
$$

(a) Uniform passive Ω(ε) pooled weight at linear noise p = c_{p}ε: Let (h, θ, τ_{∗}) be any triple

obeying 0<h_{min} ≤h(⃗v)≤h_{max} <∞ on S^{2}, τ_{∗} ∈(0,(1−c)/(2)), and (ℒ_{p}(τh))(⃗v, τ)≤θτh(⃗v) on S^{2}× [0, τ_{∗}] for some θ ∈(0, 1) (guaranteed unconditionally with explicit constants by Lemma 8.35(c)). Define the fixed ε-independent base depth T_{0}:= T_{1}^{(0)}+ T_{2}^{(0)} and positive

<!-- Source PDF page 123 -->

constants

```text
⌈ ( √ )⌉_{ (0)}
τ_{b} := (9)/(10)τ_{∗}, T_{1}^{(0)} := ((3)/(2)log(1/τ_{b}) + log 40 3/c_{0})/(log(1/κ^{∗})) , δ_{2}^{(0)} := (τ_{∗})/(20)ρ^{−2T1} ,
⌈ (0) ⌉ ( )
T_{2}^{(0)} := ((1)/(2)log(2/δ_{2} ) + log 10)/(log(1/θ_{pur})) , κ_{0} := (4617)/(20000) 1 −δ_{2}^{(0)} c_{0}, α := (κ_{0})/(2 −c_{0}),
p_{max,0} := (κ_{0}τ^{ 2}_{∗})/(4T_{0}), C := max{(α(1 −q)(2 −c_{0}))/(2(1 −θ)h_{min}){ }, (α(2 −c_{0}))/(4h_{min})}, A := (α(2 −c_{0}))/(2h_{min})τ_{∗},
c_{p,base} := (αc_{0})/(16Ch_{max}), ε_{0} := min 2τ_{∗},^{p}_{cp,}^{max}_{base}^{,0} ,
c_{p} := (^{c}p,base)/(1 + 2ε_{0}), c_{W} := (αc_{0})/(4(1 + 2ε_{0})), (8.135)
```

together with the candidate-independent depth (τ(ε) := (ε)/(2(1+2ε)))

```text
T(ε) := T_{0} + N(ε), N(ε) := ⌈(log (8Ahmax)/(αc_{0}τ(ε)))/(log(1/θ))( )⌉ = O_{q,η,γS}(log(1/ε)). (8.136)
```

Then for every 0<ε≤ε_{0}, every per-control depolarization 0≤p≤c_{p}ε, and every trace-one Hermitian σ ∈𝒮_{−}(ε) (canonical or general, with ground eigenvector |ψ⟩), accepting the leaf subset

```text
S(σ) := {w∈ℬ^{T(ε)} : δ( ̂E_{w}^{(p,η,0)},[ψ])< (ε)/(2(1 + 2ε))}
```

of the unmodified full passive tree ℬ^{T(ε)} satisfies simultaneously

```text
tr(E_{S}^{(p,η,}_{(σ)}^{0)}) ≥ c_{W}ε, tr(σÊ_{S}^{(p,η,}_{(σ)}^{0)}) ≤−(1)/(2)ε (8.137)
```

(with every individual accepted leaf w∈S(σ) obeying tr(σÊ_{w}^{(p,η,0)}) < −(1)/(2)ε).

(b) Closure of the passive qubit critical-exponent bracket and simultaneous double separation:

(i) For every fixed linear budget W_{min} =c^{′}ε with 0<c^{′} ≤c_{W} (and hence every power budget W_{min} = ε^{1+ν} with fixed ν > 0 at all sufficiently small ε > 0; distinguishing optimal order Ω(ε) from the unit-coefficient budget W_{min}= ε), the unmodified passive coherent Lüders instrument attains

```text
p^{pool}_{crit}^{,unif}(ε; η, 0, c^{′}ε) = Θ(ε) (ε ↓0), (8.138)
```

closing the passive qubit coherent Lüders pooled weight-exponent bracket [1, s^{∗}_{pool,ach}] of Theorem 8.31(c) completely to [1, 1] at linear control noise p = Θ(ε) and matching the universal pooled ceiling O(ε) of Theorem 8.27(b) to the exact order.

(ii) On the same fixed passive instrument ℐ_{p,η,λ} (q, η fixed in (8.110)), coherent Lüders (λ=0) achieves simultaneous Ω(ε) pooled weight and Θ(ε) noise tolerance on ℬ^{T(ε)}, whereas classical confusion (λ = 1), every fixed partial dephasing λ ∈ (0, 1], and sharp readout (η = 0) fail both the weight order (excluded for all s < s^{early}_{pool,low} =

1 +(log(1/(1−q)))/(log Λ_{ctrl}) >1 even at p=0, Theorem 8.29(a)) and the noise scale (capped at O(ε/ log(1/ε)) for every W_{min}> 0, Theorem 8.31(a)).

(iii) Unlike the actively scheduled protocols (q_{t}∈{0, 1}) of Theorem 8.30(b), which switch between pure control and pure readout stages and reach Ω(ε^{1+ν}) (ν> 0) at linear noise in d=2, Theorem 8.36(a) removes both the active scheduling and the +ν exponent loss simultaneously.

<!-- Source PDF page 124 -->

Proof. (a) Fix 0 < ε ≤ε_{0} and 0 ≤p ≤c_{p}ε. We prove in three steps that 𝒰_{T}^{(p}_{(}^{)}_{ε)}(⃗v, τ(ε)) ≥ (αc_{0})/(4)τ(ε)^{2}

uniformly over all⃗v∈S^{2}.

Step 1 (Base lower bound at fixed depth T_{0} on [τ_{∗},(1)/(2)]). For every τ ∈ [τ_{∗},(1)/(2)], set r_{τ} := (9)/(10)τ ≥τ_{b} and take the smooth bump g_{rτ} (t) = (1 −t/r_{τ})^{2}_{+} from the proof of Theorem 8.29(c)(ii)

(∫_{S2} g_{rτ} ρ_{∞}dµ≥^{c0}_{3}^{rτ}, ‖∆g_{rτ} ‖_{L}2 ≤ √_{3}^{2}_{rτ} ). By our choice of T_{1}^{(0)} in (8.135), $(\kappa^*)^{T_1^{(0)}}\le\frac{c_0\tau_b^{3/2}}{40\sqrt3}\le$

$$
\frac{c_0 r_\tau^{3/2}}{40\sqrt{3}}
$$

, so for every x ∈S^{2},

$$
(\mathcal P^{T_1^{(0)}}g_{r_\tau})(x)\ge\frac{c_0r_\tau}{3}-\frac4{\sqrt{3r_\tau}}(\kappa^*)^{T_1^{(0)}}\ge\frac9{10}\cdot\frac{c_0r_\tau}3=\frac{27}{100}\,c_0\,\tau.
$$

By Theorem 8.29(c)(i) at d=2 and our choice of$T_2^{(0)}$, the purified set $\mathcal G_2^{(0)}:=\{w_2\in\mathcal B^{T_2^{(0)}}\colon$

1 −λ_{max}( Ê_{w}^{(0)}_{2}) ≤δ_{2}^{(0)}} satisfies $\sum_{w_2\notin\mathcal G_2^{(0)}}\operatorname{tr}E_{w_2}^{(0)}\le\sqrt{2/\delta_2^{(0)}}\,\theta_{\mathrm{pur}}^{T_2^{(0)}}\le\tfrac1{10}$, hence $\sum_{w_2\in\mathcal G_2^{(0)}}\operatorname{tr}E_{w_2}^{(0)}\ge$

2 − (1)/(10) = (19)/(10). For every w_{2} ∈𝒢_{2}^{(0)} (with leading eigenvector |u_{1}(w_{2})⟩) and every w_{1} ∈ℬ^{T (0)1}, setting v_{1}:= K_{w}^{∗}_{1}u_{1}(w_{2}), the condition-number estimate from the proof of Theorem 8.29(c)(ii)

gives tr(E_{w}^{(0)}_{1w2}) ≥(1 −δ_{2}^{(0)}) tr(E_{w}^{(0)}_{2})‖v_{1}‖^{2} and

```text
( )_{δ}(0)_{ (0) (0)}
δ ̂E_{w}^{(0)}_{1w2},[⃗v] ≤ t(̂v_{1},⃗v)+(2)/((0))ρ^{2T1} ≤ t(̂v_{1},⃗v)+2δ_{2}^{(0)}ρ^{2T1} = t(̂v_{1},⃗v)+(τ_{∗})/(10) ≤ t(̂v_{1},⃗v)+(τ)/(10)
1 −δ_{2}
```

(using δ_{2}^{(0)} ≤ (1)/(40) < (1)/(2)). Consequently (τ −δ( ̂E_{w}^{(0)}_{1w2}, [⃗v]))_{+} ≥ (r_{τ} −t(̂v_{1},⃗v))_{+} ≥ r_{τ}g_{rτ}(̂v_{1}) (as

x ≥x^{2} on [0, 1]). Summing over w_{1}∈ℬ^{T (0)1} and w_{2}∈𝒢_{2}^{(0)} and dividing by 2 yields

```text
𝒰_{T}^{(0)}_{0}(⃗v, τ) ≥ (1)/(2)(1 −δ_{2}^{(0)}) ∑ tr(E_{w}^{(0)}_{2}) r_{τ}(𝒫^{T (0)1} g_{rτ})([u_{1}(w_{2})])
w_{2}∈𝒢_{2}^{(0)}
≥ (1)/(2)(1 −δ_{2}^{(0)}) ·(19)/(10)·(9)/(10)τ·(27)/(100)c_{0}τ = κ_{0}τ^{ 2}.
```

Since p ≤ c_{p}ε ≤ c_{p,base}ε_{0} ≤ p_{max,0} = (κ_{0}τ^{ 2}_{∗})/(4T_{0}), Lemma 8.35(a) (equation (8.130)) and U_{0}(⃗v, τ) ≤ (2−c_{0})/(2)τ^{ 2} give, for every⃗v∈S^{2} and every τ ∈[τ_{∗},(1)/(2)],

```text
𝒰_{T}^{(p}_{0}^{)}(⃗v, τ) ≥𝒰_{T}^{(0)}_{0}(⃗v, τ) −2T_{0}p ≥ κ_{0}τ^{ 2} −(κ_{0})/(2)τ^{ 2}_{∗} ≥ (κ_{0})/(2)τ^{ 2} ≥ α U_{0}(⃗v, τ). (8.139)
```

Step 2 (Monotone Lyapunov sub-solution induction on n = 0, 1, . . . , N(ε)). For each integer n ≥0, define on S^{2}× [0,(1)/(2)] the nonnegative sub-solution

```text
Φ_{n}(⃗v, τ) := [α U_{0}(⃗v, τ) −(Cp + Aθ^{n})τ h(⃗v)]_{+}.
```

We prove by induction on n ≥0 that 𝒰_{T}^{(p}_{0}^{)}_{+n}(⃗v, τ) ≥Φ_{n}(⃗v, τ) for all (⃗v, τ) ∈S^{2} × [0,(1)/(2)].

• Base case (n=0): On τ ∈[τ_{∗},(1)/(2)], (8.139) gives 𝒰_{T}^{(p}_{0}^{)}(⃗v, τ)≥αU_{0}(⃗v, τ)≥Φ_{0}(⃗v, τ). On τ ∈

$$
[0,\tau_*],\ \alpha U_0(\vec v,\tau)\le\frac{\alpha(2-c_0)}2\tau^2\le\frac{\alpha(2-c_0)}2\tau_*\,\tau=A h_{\min}\tau\le A\tau h(\vec v),\ \text{so }\Phi_0(\vec v,\tau)=0\le\mathcal U_{T_0}^{(p)}(\vec v,\tau)
$$

trivially.

• Inductive step (n →n+1): Assume 𝒰_{T}^{(p}_{0}^{)}_{+n}≥Φ_{n} on S^{2}×[0,(1)/(2)]. Fix (⃗v, τ) ∈S^{2}×[0,(1)/(2)]. If τ ∈

[τ_{∗},(1)/(2)], depth monotonicity (Lemma 8.35(a)) and (8.139) yield 𝒰_{T}^{(p}_{0}^{)}_{+n+1}(⃗v, τ) ≥𝒰_{T}^{(p}_{0}^{)}(⃗v, τ) ≥ αU_{0}(⃗v, τ) ≥Φ_{n+1}(⃗v, τ). Suppose now τ ∈[0, τ_{∗}]. If Φ_{n+1}(⃗v, τ) = 0 there is nothing to prove. Otherwise αU_{0}(⃗v, τ) > (Cp + Aθ^{n+1})τh(⃗v) ≥ Ch_{min}pτ; since αU_{0}(⃗v, τ) ≤ (α(2−c_{0}))/(2)τ^{2} and

Ch_{min}≥ (α(2−c_{0}))/(4), this forces τ > (p)/(2) strictly, whence τ_{c}= (τ−p/2)/(1−p) ∈(0, τ] ⊆(0,(1)/(2)]. Furthermore,

<!-- Source PDF page 125 -->

τ ≤ τ_{∗} < (1−c)/(2) ensures 2τ −1+c_{j}v_{z} < 0 and thus τ_{j}^{′}(⃗v, τ) ∈ (0,(1)/(2)] for both j ∈{0, 1}.

Therefore every point (⃗v^{′}, τ^{′}) queried by (ℒ_{p}Φ_{n})(⃗v, τ) lies in S^{2}×(0,(1)/(2)], where 𝒰_{T}^{(p}_{0}^{)}_{+n}(⃗v^{′}, τ^{ ′}) ≥ Φ_{n}(⃗v^{′}, τ^{′}) ≥αU_{0}(⃗v^{′}, τ^{′}) −(Cp + Aθ^{n})τ^{′}h(⃗v^{′}). By positivity of ℒ_{p}, Lemma 8.35(b) ((8.132)), and our contraction hypothesis (ℒ_{p}(τh))(⃗v, τ) ≤θτh(⃗v),

$$
\begin{aligned}\mathcal U_{T_0+n+1}^{(p)}(\vec v,\tau)&=(\mathcal L_p\mathcal U_{T_0+n}^{(p)})(\vec v,\tau)\ge\alpha(\mathcal L_p U_0)(\vec v,\tau)-(Cp+A\theta^n)(\mathcal L_p(\tau h))(\vec v,\tau)\\ &\ge\alpha U_0(\vec v,\tau)-\frac{\alpha(1-q)(2-c_0)}2\,p\,\tau-(Cp+A\theta^n)\theta\tau h(\vec v)\\ &=\alpha U_0(\vec v,\tau)-(Cp+A\theta^{n+1})\tau h(\vec v)+\left[C(1-\theta)h(\vec v)-\frac{\alpha(1-q)(2-c_0)}2\right]p\,\tau\\ &\ge\Phi_{n+1}(\vec v,\tau),\end{aligned}
$$

since C(1 −θ)h(⃗v) ≥C(1 −θ)h_{min}≥ (α(1−q)(2−c_{0}))/(2) by (8.135).

Step 3 (Uniform pooled weight and margin for all σ ∈𝒮_{−}(ε)). Set τ :=τ(ε)= (ε)/(2(1+2ε)) <

(ε)/(2) ≤ (ε_{0})/(2) ≤τ_{∗}. Evaluating Step 2 at n = N(ε) gives, for every⃗v∈S^{2}:

• αU_{0}(⃗v, τ) ≥ (αc_{0})/(2)τ^{ 2} (Lemma 8.35(b));

• Cp τh(⃗v) ≤Ch_{max}c_{p}ε τ = (αc_{0})/(16)(ε)/(1+2ε_{0})τ ≤ (αc_{0})/(8)τ^{ 2} (since ε ≤ε_{0});

• Aθ^{N(ε)}τh(⃗v) ≤Aθ^{N(ε)}h_{max}τ ≤ (αc_{0})/(8)τ^{ 2} (by (8.136)).

Subtracting yields 𝒰_{T}^{(p}_{(}^{)}_{ε)}(⃗v, τ) ≥ (αc_{0})/(4)τ^{ 2} uniformly over all⃗v ∈ S^{2}. Now let σ ∈𝒮_{−}(ε) be arbitrary with λ_{min}(σ) = −m ≤−ε and ground eigenvector |ψ⟩ (Bloch vector⃗v), and let σ̃ :=aσ + (1 −a)(I_{2})/(2) ∈𝒮_{−}^{=}(ε) (a:= (1+2ε)/(1+2m) ∈(0, 1]) as in Lemma 8.22(c). Every leaf w ∈S(σ)

satisfies δ( Ê_{w}^{(p,η,0)}, [ψ]) < τ = (ε)/(2(1+2ε)), hence

```text
tr(σ̃Ê_{w}^{(p,η,0)}) ≤−ε + (1 + 2ε) δ( ̂E_{w}^{(p,η,0)}, [ψ]) < −(1)/(2)ε,
```

and therefore tr(σÊ_{w}^{(p,η,0)})≤tr(̃σÊ_{w}^{(p,η,0)})<−(1)/(2)ε (extending automatically to arbitrarily negative candidates m≫ε); averaging over w∈S(σ) yields tr(σÊ_{S}^{(p,η,}_{(σ)}^{0)})≤−(1)/(2)ε. Finally, because

0 ≤[τ−δ( Ê_{w}, [⃗v])]_{+}≤τ and vanishes outside S(σ),

$$
\frac\tau2\,\operatorname{tr}(E_{S(\sigma)}^{(p,\eta,0)})\ge\mathcal U_{T(\varepsilon)}^{(p)}(\vec v,\tau)\ge\frac{\alpha c_0}4\,\tau^2\quad\Longrightarrow\quad\operatorname{tr}(E_{S(\sigma)}^{(p,\eta,0)})\ge\frac{\alpha c_0}2\,\tau=\frac{\alpha c_0}4\frac{\varepsilon}{1+2\varepsilon}\ge c_W\,\varepsilon,
$$

proving (8.137).

(b) Combining part (a) with the universal linear ceiling p_{crit}^{pool,sup}≤ (2ε)/(1+2ε) (Theorem 8.31(a)) proves (8.138) for every fixed 0<c^{′} ≤c_{W} (and for every W_{min} =ε^{1+ν} with fixed ν >0 once ε^{ν} ≤ c_{W} ). Parts (ii)–(iii) follow immediately by combining part (a) with Theorems 8.29(a), 8.30(b), and 8.31(a).

Applying Theorem 8.36 directly to the p = 5 Lubotzky–Phillips–Sarnak Ramanujan instrument via 50-digit interval arithmetic (mpmath.iv) on the axisymmetric Lyapunov function h_{ax}(⃗v) = 1 + βv_{z}^{2} yields two completely explicit, zero-hidden-constant sharp passive linear-noise theorems, backed by exact finite-depth trees and representative pooled-event trajectories.

Corollary 8.37 (Zero-Hidden-Constant d = 2 LPS Sharp Passive Certifications and Representative Pooled-Event Verification). Consider the unmodified passive coherent Lüders instrument ℐ_{p,η,}^{LPS}_{0} on M_{2}(ℂ) built from the symmetric p = 5 Lubotzky–Phillips–Sarnak gate set {(I± 2iσ_{a})/√5}_{a∈{x,y,z}} (A=6, e^{−γS} =√5/3, p_{u} = (1−q)/(6)). All bounds below are certified in 50-digit outward-rounded interval arithmetic (mpmath.iv), with every dependent constant propagated directly from the published outward-rounded (θ, c_{0}) certificates and verified independently in verify_11 [11.1]–[11.3] (Table 14):

<!-- Source PDF page 126 -->

(a) Zero-hidden-constant certification at (q= (1)/(7), η= (9)/(10)): Taking h_{ax}(⃗v) = 1+(1)/(400)v_{z}^{2} (β_{ax}= (1)/(400),

h_{min}= 1, h_{max}= (401)/(400)) and τ_{∗}= (1)/(20), 50-digit interval arithmetic over [−1, 1]×[0,(1)/(20)] certifies (ℒ_{p}(τh_{ax}))(⃗v, τ) ≤θ τ h_{ax}(⃗v) with raw upper endpoint θ≤0.9995182275 ≤0.99951823 < 1. Directly from the published outward-rounded bound θ ≤ 0.99951823, one has log(1/θ) ≥ 4.81886088 . . .×10^{−4} ≥ 4.818860×10^{−4}. Together with the outward-rounded Sobolev bound c_{0} ≥ 0.818531 (Theorem 8.29(c)(ii)), Theorem 8.36(a) certifies with zero hidden constants that for every 0 < ε ≤ ε_{0} := 1.7094×10^{−4}, every 0 ≤ p ≤ c_{p}ε with c_{p} := 4.8537 × 10^{−5}, and every σ ∈𝒮_{−}(ε), the unmodified depth-T(ε) passive tree ℬ^{T(ε)} with T(ε) = 14,229 +⌈(log(0.5791/ε))/(4.818860×10^{−4})⌉ admits S(σ) ⊆ℬ^{T(ε)} satisfying

```text
tr(E_{S}^{(p,}_{(σ}^{9}_{)}^{/10,0)}) ≥ 0.032716 ε, tr(σÊ_{S}^{(p,}_{(σ}^{9}_{)}^{/10,0)}) ≤−(1)/(2)ε,
```

while at the exact same (q = (1)/(7), η = (9)/(10)), passive classical confusion (λ = 1) and sharp

readout (η= 0) are excluded below exponent s^{early}_{pool,low}= 1 +(log(7/6))/(log 5) ≈1.0958 even at p = 0 and capped at O(ε/ log(1/ε)) for every W_{min}> 0.

(b) Zero-hidden-constant certification at (q= (1)/(200), η= (1)/(2)): Taking h_{ax}(⃗v)=1 +(1)/(500)v_{z}^{2} (β_{ax}=

(1)/(500)) and τ_{∗} = (1)/(5) certifies raw upper endpoint θ ≤ 0.9994295966 ≤ 0.99942960 < 1, giving directly log(1/θ) ≥ 5.70562739 . . .×10^{−4} ≥ 5.705627×10^{−4}. Together with c_{0} ≥ 0.875546, Theorem 8.36(a) certifies for every 0 < ε ≤ ε_{0} := 1.3005×10^{−3}, every 0 ≤ p ≤ 5.5540 × 10^{−5}ε, and every σ ∈𝒮_{−}(ε) at candidate-independent depth T(ε) =

$$
\begin{gathered}27{,}909+\left\lceil\frac{\log(2.0644/\varepsilon)}{5.705627\times10^{-4}}\right\rceil:\\\operatorname{tr}(E_{S(\sigma)}^{(p,1/2,0)})\ge0.039242\,\varepsilon,\qquad\operatorname{tr}(\sigma\hat E_{S(\sigma)}^{(p,1/2,0)})\le-\frac12\,\varepsilon.\end{gathered}
$$

(c) Exact finite-tree replay and representative passive pooled-event verification: Exhaustive

enumeration of ℬ^{T} (T = 0, . . . , 4, 4,096 leaves) confirms 𝒰_{T}^{(p}_{+1}^{)} = ℒ_{p}𝒰_{T}^{(p)} to residual 6.94 ×

10^{−18}, exact trace sum ∑E_{w}^{(p)} = I_{2} to 1.88 × 10^{−14}, and exact depth-5 full-tree pooled detection (32,768 leaves, sum error 3.05 × 10^{−14}) across polar, equatorial, and diagonal targets for both canonical (λ_{min} =−ε) and more-negative (λ_{min} =−4ε) candidates with independent Schrödinger forward residuals ≤1.36×10^{−20}. Large-scale exact trace-weighted passive trajectories (N =200,000) at (q = (1)/(7), η = (1)/(2)) confirm that the actual linear-noise operating regime extends well beyond the conservative certified c_{p}: at p = 10^{−2}ε across ε ∈ {10^{−2}, 10^{−3}} (T = 300, 400), 𝔼[D]/p stays invariant at 68.86 →69.44, while pooled weights stay uniformly tr E_{S}/ε∈[0.570, 1.125] across polar, equatorial, diagonal, and 20 random directions with normalized margins ≤−0.668ε (canonical) and ≤−9.625ε (λ_{min}= −10ε); similarly at (q= (1)/(7), η= (9)/(10), ε=10^{−2}, p=10^{−4}ε, T =3,000), tr E_{S}/ε∈[0.430, 0.525] with margin ≤−0.691ε (verify_11 [11.3]).
