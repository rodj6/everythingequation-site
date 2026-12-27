<!-- Source PDF page 143 -->

## 8.10 Arbitrary-Dimension (d ≥ 2) Sharp Passive Theorem at Linear Control Noise: Equivariant ℋ_{2,2} Cancellation, Kac–LPS Spectral Gap, and H_{0}^{d}(ℂP^{ d−1}) Regularity

Subsections 8.8 and 8.9 closed the passive coherent Lüders pooled weight-exponent bracket to [d−1, d−1] at linear control noise in dimensions d = 2 and d = 3. We now replace the qutrit’s explicit 3-coordinate transverse cancellation with a completely general mechanism valid in every fixed finite dimension d ≥2, proving that one fixed passive coherent Lüders instrument simultaneously achieves linear per-control depolarization tolerance 0 ≤p ≤c_{p}ε, optimal pooled

detection weight tr E_{S}^{(p,η,}_{(σ)}^{0)}≥c_{W} ε^{d−1}, and uniform normalized margin ≤−(1)/(2)ε on the unmodified

tree ℬ^{T(ε)} (T(ε) = O_{d}(log(1/ε))).

Four dimension-independent obstacles must be closed simultaneously:

(i) Explicit zero-hidden-constant SU(d) spectral gap and finite-dimensional ℋ_{2,2} representation: Constructing an explicit symmetric finite alphabet 𝒰^{(d)} ⊂ SU(d) for every d ≥ 2 with an unconditional Carlen–Carvalho–Loss spectral gap on L^{2}_{0}(ℂP^{ d−1}), while showing that for any spectral-gap alphabet 𝒰 ⊂ SU(d), the rotation translates of the second-order transverse drift lie inside a single finite-dimensional irreducible SU(d)-module ℋ_{2}^{sym}_{,2} ⊂

Herm_{0}(Sym^{2}(ℂ^{d})) (where (I −T_{𝒰}^{(2)}) inverts cleanly with zero ambient infinite-dimensional inversion).

(ii) General-d second-order transverse drift, equivariant cancellation, and all-anisotropy contraction: Proving that under computational-basis Lüders effects F_{j} = cP_{j}+ (1−c)/(d)I_{d} (c = 1−η ↓ 0), the transverse readout operator ℳ_{vec} acting on S_{0}([ψ]) = P_{ψ}⊥ has exact second-order drift D_{2} whose Haar average is −(d)/(d+1)S_{0} uniformly over all d≥2, cancelling

<!-- Source PDF page 144 -->

its centered part pointwise via the ℋ_{2,2} solver, controlling the off-diagonal intertwining block R_{oﬀ} uniformly, and extending the matrix-field functional V_{W} (H) across arbitrary transverse eigenvalue ratios b_{1} : · · · : b_{d−1} (including negative-semidefinite control children) together with a zero-box separable + Popoviciu certification criterion that scales to arbitrary d without multidimensional Weyl-simplex subdivision.

(iii) General-d Killing-field H_{0}^{d}(ℂP^{ d−1}) Sobolev foundation and uniform anisotropic degree-d

bump: Proving H_{0}^{d}(ℂP^{ d−1})↪→L^{∞}(ℂP^{ d−1}) above half the real dimension dim_{ℝ} ℂP^{ d−1} = 2d −2, establishing analytic all-ℂP^{d−1} Lüders pullback bounds M_{d}(η), M_{d}^{∗}(η) = 1 + O_{d}(c) via the 5-block S(U(1)×U(d−1)) Sylvester reduction, the exact 𝔰𝔲(d) Casimir identity, backward-induction tensor contraction over all r! chain-rule terms, and Faà di Bruno bounds, and proving an all-anisotropy H^{d} ratio bound for the degree-d bump g ̃_{H} = (⟨ϕ|( H̃−s_{b}I_{d})|ϕ⟩)_{+}^{d} via Stirling numbers of the second kind.

(iv) Independent dimension-four (d = 4) verification: Certifying the entire pipeline end-to-end

with zero hidden constants in 50-digit outward-rounded interval arithmetic on the 72-gate alphabet 𝒰^{(4)} (plus an independent d=5 zero-box contraction check, exact depth-2 full-tree Schrödinger replays, 24 adversarial d=4 anisotropic V_{W} tests, and large-N passive d = 4 trajectories).

Throughout this subsection we retain the manuscript’s readout-strength convention c := 1− η∈(0, 1), so F_{j}= cP_{j} +(1−c)/(d)I_{d}= αP_{j} +β(I_{d} −P_{j}) with α := (1+(d−1)c)/(d), β:= (1−c)/(d), ρ :=√α/β> 1, s := 1 −(β)/(α) = (dc)/(1+(d−1)c), and det F_{j}= αβ^{d−1}.

Lemma 8.43 (Explicit Coordinate-Block Signed-LPS Alphabet 𝒰^{(d)}, Inductive Kac–LPS Spectral Gap, and Equivariant ℋ_{2,2} Representation). Fix an integer d ≥2. Let 𝒰_{LPS}^{±} :={±\frac{1}{\sqrt{5}}(I_{2} ±

2iσ_{r}):r∈{1, 2, 3}}⊂SU(2) (12 gates), and for each unordered coordinate pair 0≤a<b≤ d−1 let π_{ab}: SU(2) ↪→SU(d) be the canonical block embedding acting on span{e_{a}, e_{b}} and fixing e_{m} (m∈{/ a, b}). Define the symmetric finite alphabet

```text
𝒰^{(d)} := {π_{ab}(U) : 0 ≤a < b ≤d −1, U ∈𝒰_{LPS}^{±} } ⊂ SU(d) (8.163)
```

of cardinality A_{d} :=6d(d −1) (branch count B_{d} =6d^{2}−5d, canonical control growth Λ_{ctrl} ≤ A_{d}−1; at d = 2, ±U act identically on M_{2}(ℂ) and ℂP^{1}, recovering the 6-gate LPS action, while at d = 3, 𝒰^{(3)}= 𝒰_{36}). Let T_{𝒰}(d) denote uniform averaging over 𝒰^{(d)} on L^{2}(S^{2d−1}) ⊃L^{2}(ℂP^{d−1}).

(a) Zero-hidden-constant Carlen–Carvalho–Loss spectral gap on L^{2}_{0}(S^{2d−1}) and L^{2}_{0}(ℂP^{ d−1}):

Let $Q_d:=\frac1{\binom{d}{2}}\sum_{0\le a<b\le d-1}P_{ab}$ be the pairwise-block SU(2)-projection average on L^{2}(S^{2d−1}).

Then for every d ≥ 3, the coordinate-stabilizer projection average K_{d} := (1)/(d)∑^{d}_{m}^{−}_{=0}^{1} K_{d}^{(m}_{−1}^{)} satisfies exactly ‖K_{d}|_{L}2_{0(S}2d−1_{)}‖=‖K_{d}|_{L}2_{0(ℂP} d−1_{)}‖= (d+2)/(d^{2}) (attained uniquely on the k =2

spherical-harmonic space ℋ_{2,2} via the exact Jacobi reproducing-kernel Gram overlap g_{k,k}^{(d)}=

(−1)^{k}/(^{k+}_{k}^{d−2})), yielding ‖Q_{d}|_{L}2_{0(S}2d−1_{)}‖≤µ̃_{d}:= 1 −(2(d+1))/(3d(d−1)) and unconditionally for every

$$
\begin{gathered}d\ge2:\\ \left\|T_{\mathcal U^{(d)}}|_{L^2_0(\mathbb CP^{d-1})}\right\|\le\left\|T_{\mathcal U^{(d)}}|_{L^2_0(S^{2d-1})}\right\|\le\lambda_S^{(d)}:=1-\left(1-\frac{\sqrt5}3\right)\frac{2(d+1)}{3d(d-1)}<1\end{gathered}\tag{8.164}
$$

(recovering λ^{(2)}_{S} = √_{3}^{5} and λ^{(3)}_{S} = (15+4√5)/(27), and certifying explicitly λ^{(4)}_{S} = (39+5√5)/(54) ≈0.929266

and λ^{(5)}_{S} = (12+√5)/(15) ≈0.949071).

(b) Finite-dimensional equivariant ℋ_{2}^{sym}_{,2} representation and exact rational 𝒰^{(d)} diagonalization:

Let Π_{sym} be the orthogonal projection onto Sym^{2}(ℂ^{d}) ⊂ℂ^{d}⊗ℂ^{d}, with unitary SU(d)-action

<!-- Source PDF page 145 -->

U· M :=(U^{⊗2})^{∗}MU^{⊗2} on Herm(Sym^{2}(ℂ^{d})). Define the SU(d)-intertwining linear maps into Hermitian transverse matrix fields (W([ψ]) = P_{ψ}⊥W([ψ])P_{ψ}⊥) by

$$
\Phi_1(M)([\psi]):=\langle\psi^{\otimes2}|M|\psi^{\otimes2}\rangle\,P_{\psi^\perp},\qquad\Phi_2(M)([\psi]):=P_{\psi^\perp}\,\operatorname{tr}_1\big((P_\psi\otimes I_d)M\big)\,P_{\psi^\perp}.\tag{8.165}
$$

Then ‖Φ_{1}(M)([ψ])‖_{op}≤‖M‖_{op} and ‖Φ_{2}(M)([ψ])‖_{op}≤ (1)/(2)‖M‖_{op} for every M ∈Herm(Sym^{2}(ℂ^{d})) and every [ψ] ∈ ℂP^{d−1}. Setting M_{0} := ∑^{d}_{j=0}^{−1}P_{j}⊗P_{j} ∈ Herm(Sym^{2}(ℂ^{d})) and M^{˚}_{0} := M_{0}− (2)/(d+1)Π_{sym}, we have Φ_{1}(M_{0}) = S_{1}, Φ_{2}(M_{0}) = S_{2} (with S_{0}([ψ]) := P_{ψ}⊥, S_{1}([ψ]) :=

(∑^{d}_{j=0}^{−1}x_{j}^{2})P_{ψ}⊥, S_{2}([ψ]) := P_{ψ}⊥diag(x_{0}, . . . , x_{d−1})P_{ψ}⊥, and ‖S_{2}([ψ])‖_{op} ≤ (1)/(2) everywhere),

Φ_{1}((2)/(d+1)Π_{sym}) = (2)/(d+1)S_{0}, Φ_{2}((2)/(d+1)Π_{sym}) = (1)/(d+1)S_{0}, and tr_{1}( ˚M_{0}) = 0. Consequently:

(i) M^{˚}_{0} lies strictly in the single irreducible SU(d)-subrepresentation ℋ_{2}^{sym}_{,2} := {M ∈

Herm(Sym^{2}(ℂ^{d})) : tr_{1}(M) = 0} of dimension (1)/(4)d^{2}(d+3)(d−1) with ‖M^{˚}_{0}‖^{2}_{HS}= (d(d−1))/(d+1). Under the SU(d)-equivariant map M →→⟨ψ^{⊗2}|M|ψ^{⊗2}⟩, ℋ_{2}^{sym}_{,2} is unitarily isomorphic (up to scale) to the irreducible harmonic subspace ℋ_{2,2}⊂L^{2}_{0}(ℂP^{ d−1}). Hence for any symmetric finite alphabet 𝒰 ⊂SU(d) with spectral gap ‖T_{𝒰}|_{L}2_{0(ℂP} d−1_{)}‖≤λ_{S} <1, the

tensor-averaging operator T_{𝒰}^{(2)}(M) := (1)/(|𝒰|)∑_{U∈𝒰}U· M preserves ℋ_{2}^{sym}_{,2} and satisfies

```text
λ_{2}(𝒰) := ‖‖T^{ (2)}_{𝒰} ||_{ℋ2}sym_{,2}‖‖ ≤ λ_{S} < 1, (8.166)
```

so K:= (I −T_{𝒰}^{(2)})^{−1 ˚}M_{0}∈ℋ_{2}^{sym}_{,2} exists uniquely with ‖K‖_{op}≤‖K‖_{HS}≤ (d(d−1)/(d+1))/(1−λ_{2}(𝒰))√

and intertwines (I−𝒯_{vec})Φ_{i}(K)=Φ_{i}( M^{˚}_{0})=:B_{i} (i=1, 2, where B_{1} :=S_{1} −(2)/(d+1)S_{0} and B_{2}:= S_{2} −(1)/(d+1)S_{0}).

(ii) For the explicit coordinate-block alphabet 𝒰^{(d)}, M^{˚}_{0} is an exact eigenvector of T_{𝒰}^{(2)}_{(d)} with exact rational eigenvalue

$$
T_{\mathcal U^{(d)}}^{(2)}(\mathring M_0)=\lambda_{\mathrm{vec}}^{(d)}\,\mathring M_0,\qquad\mathcal T_{\mathrm{vec}}^{(d)} B_i=\lambda_{\mathrm{vec}}^{(d)} B_i\quad(i=1,2),\qquad\lambda_{\mathrm{vec}}^{(d)}:=1-\frac{32(d+1)}{75\,d(d-1)}\tag{8.167}
$$

(giving (9)/(25),(161)/(225),(37)/(45),(29)/(35) for d = 2, 3, 4, 5).

Proof. (a) On each pair (a, b), averaging over 𝒰_{LPS}^{±} annihilates every half-integer SU(2) spin

sector (by ±U pairing) and contracts every nonzero integer spin sector by at most √_{3}^{5} [48], so the

self-adjoint block average T_{ab} satisfies P_{ab}−√_{3}^{5}(I−P_{ab}) ≤T_{ab}≤P_{ab}+√_{3}^{5}(I−P_{ab}). Averaging over

all (^{d}_{2}) pairs yields Q_{d} −√_{3}^{5}(I −Q_{d}) ≤T_{𝒰}(d)≤ √_{3}^{5}I +(1−√_{3}^{5})Q_{d}. Since Q_{d}≥0, the lower edge is

≥−√_{3}^{5}, so any bound ‖Q_{d}|_{L}2_{0(S}2d−1_{)}‖≤µ̃_{d}∈[0, 1) implies ‖T_{𝒰}(d)|_{L}2_{0(S}2d−1_{)}‖≤1−(1−√_{3}^{5})(1−µ̃_{d}).

We prove ‖Q_{d}|_{L}2_{0(S}2d−1_{)}‖≤ µ̃_{d} := 1 − (2(d+1))/(3d(d−1)) by induction on d ≥ 2 (following the Kac

projection-averaging framework of [15, 51]). For d = 2, SU(2) acts transitively on S^{3}, so Q_{2}=P_{01} projects onto constants and µ̃_{2}=0. For d≥3, each pair (a, b) lies in d −2 of the d coordinate subgroups SU(d −1)_{m} (m=0, . . . , d −1) fixing e_{m}, so Q_{d} = (1)/(d)∑^{d}_{m}^{−}_{=0}^{1} Q_{d}^{(m}_{−}^{)}_{1} where

Q_{d}^{(m}_{−}^{)}_{1} averages P_{ab} over a, b ≠ m. On every slice of fixed complex coordinate ψ_{m}, Q^{(}_{d}^{m}_{−}^{)}_{1} acts as

Q_{d−1} on the (2d −3)-sphere of radius √1 −|ψ_{m}|^{2}, whose invariant functions form Ran(K_{d}^{(m}_{−1}^{)}).

Hence the inductive hypothesis gives Q_{d}^{(m}_{−}^{)}_{1} ≤µ̃_{d−1}I+ (1 −µ̃_{d−1})K_{d}^{(m}_{−1}^{)}, and averaging over m yields Q_{d}≤µ̃_{d−1}I+ (1 −µ̃_{d−1})K_{d}.

Because each K_{d}^{(m}_{−1}^{)} commutes with the U(d)-Casimir, K_{d} leaves every irreducible U(d)-harmonic space ℋ_{p,q}(S^{2d−1}) ((p, q)≠(0, 0)) invariant. Since SU(d −1)_{m} acts transitively on

S^{2d−3} (d ≥3), Ran(K_{d}^{(m}_{−1}^{)}) ∩ℋ_{p,q} is at most one-dimensional, spanned by a unique unit vector

<!-- Source PDF page 146 -->

ϕ_{p,q}^{(m)} depending only on ψ_{m} and carrying diagonal-torus character e^{i(p−q)θm}. When p ≠ q,

these characters are pairwise orthogonal for m ≠ n, so the projections K_{d}^{(m}_{−1}^{)}|_{ℋp,q} have mutually

orthogonal ranges and ‖K_{d}|_{ℋp,q}‖= (1)/(d). When p=q=k≥1 (ℋ_{k,k} ⊂L^{2}_{0}(ℂP^{ d−1})), ϕ_{k,k}^{(m)} is the

unique unit zonal harmonic centered at [e_{m}], proportional to P_{k}^{(d−2,0)}(1 −2t_{m}) (t_{m}:=1 −x_{m}, solving the radial ℂP^{d−1} Casimir ODE 2t(1 −t)f^{′′}+ 2((d −1) −dt)f^{′}+ 2k(k + d −1)f = 0; [33], checked symbolically for d ∈{3, 4, 5}, k ≤ 5 in verify_13 [13.1]). By the zonal reproducing-kernel identity on the two-point homogeneous space ℂP^{d−1}, for all m ≠ n (t_{m}([e_{n}]) = 1):

$$
g_{k,k}^{(d)}:=\langle\phi_{k,k}^{(m)},\phi_{k,k}^{(n)}\rangle_{L^2(\mathbb CP^{d-1})}=\frac{P_k^{(d-2,0)}(-1)}{P_k^{(d-2,0)}(1)}=\frac{(-1)^k}{\binom{k+d-2}{k}}.
$$

The d × d Gram matrix (1 −g_{k,k}^{(d)})I_{d}+ g_{k,k}^{(d)}11^{⊤} has eigenvalues 1 + (d −1)g_{k,k}^{(d)} (mult. 1) and

1 −g_{k,k}^{(d)} (mult. d −1), so ‖K_{d}|_{ℋk,k}‖= (1)/(d)max{1 + (d −1)g_{k,k}^{(d)},1 −g_{k,k}^{(d)}}. Evaluating: k= 1 gives

g_{1}^{(d}_{,1}^{)}=−(1)/(d−1) and norm (1)/(d−1); k=2 gives g_{2}^{(d}_{,2}^{)}= (2)/(d(d−1)) and norm (1)/(d)(1 +(2)/(d))= (d+2)/(d^{2}) > (1)/(d−1) (since

(d+2)(d−1)−d^{2}= d−2 > 0 for all d ≥3); and for every k≥3, $|g_{k,k}^{(d)}|\le\binom{d+1}3^{-1}=\frac6{(d+1)d(d-1)}<$

(2)/(d(d−1)) (as d + 1 ≥ 4), so both eigenvalues stay strictly below 1 + (2)/(d). Since (1)/(d) < (d+2)/(d^{2}) as well,

‖K_{d}|_{L}2_{0(S}2d−1_{)}‖= (d+2)/(d^{2}) exactly. Therefore 1 −µ̃_{d}=(1 −µ̃_{d−1})(1 −(d+2)/(d^{2}))=(1 −µ̃_{d−1})((d−2)(d+1))/(d^{2}), which telescopes from µ̃_{2}= 0 to

```text
∏d
1 −µ̃_{d} = ((m −2)(m + 1))/(m^{2}) = ((d −2)! (d + 1)! (2!)^{2})/(3! (d!)^{2}) = (2(d + 1))/(3 d(d −1)),
m=3
```

proving (8.164).

(b) Equivariance Φ_{i}(M)([Uψ]) = U Φ_{i}(U ·M)([ψ]) U^{∗} (i = 1, 2) follows directly from (Uψ)^{⊗2}= U^{⊗2}ψ^{⊗2} and, for any unit u ∈ψ^{⊥}, ⟨u|Φ_{2}(M)([ψ])|u⟩= ⟨ψ ⊗u|M|ψ ⊗u⟩. Since M = Π_{sym}MΠ_{sym} and ‖Π_{sym}(ψ⊗u)‖_{2}= \frac{1}{\sqrt{2}} whenever u ⊥ψ, we obtain immediately |⟨u|Φ_{2}(M)([ψ])|u⟩| ≤

(1)/(2)‖M‖_{op}‖u‖_{2}^{2} (hence ‖Φ_{2}(M)([ψ])‖_{op}≤ (1)/(2)‖M‖_{op}, and in particular ‖S_{2}([ψ])‖_{op}= ‖Φ_{2}(M_{0})([ψ])‖_{op}≤ (1)/(2) in every dimension d ≥2), while obviously ‖Φ_{1}(M)([ψ])‖_{op}≤‖M‖_{op}.

For M_{0} = ∑^{d}_{j=0}^{−1}P_{j} ⊗P_{j}, we have M_{0} = Π_{sym}M_{0}Π_{sym}, Φ_{1}(M_{0}) = S_{1}, Φ_{2}(M_{0}) = S_{2},

Φ_{1}(Π_{sym}) = S_{0}, Φ_{2}(Π_{sym}) = (1)/(2)S_{0}, tr_{1}(M_{0}) = I_{d}, and tr_{1}(Π_{sym}) = (d+1)/(2)I_{d}, so M^{˚}_{0}= M_{0} −(2)/(d+1)Π_{sym}

obeys tr_{1}( M^{˚}_{0})=0 and ‖M^{˚}_{0}‖^{2}_{HS} =tr(M_{0}^{2}) −(4)/((d+1)^{2})tr(Π_{sym})=d −(2d)/(d+1) = (d(d−1))/(d+1). By the classical SU(d) Pieri decomposition of Sym^{2}(ℂ^{d}) ⊗Sym^{2}(ℂ^{d}) [27], Herm(Sym^{2}(ℂ^{d})) = ℝΠ_{sym}⊕ ℋ_{1}^{sym}_{,1} ⊕ℋ_{2}^{sym}_{,2} where ℋ_{2}^{sym}_{,2} = ker(tr_{1}) is irreducible of dimension (1)/(4)d^{2}(d + 3)(d −1). Because M →→⟨ψ^{⊗2}|M|ψ^{⊗2}⟩ is a nonzero SU(d)-intertwiner from ℋ_{2}^{sym}_{,2} to the irreducible harmonic subspace ℋ_{2,2}⊂L^{2}_{0}(ℂP^{ d−1}) of identical dimension, Schur’s lemma makes it a unitary isomorphism

up to a scalar constant. Hence T_{𝒰}^{(2)}|_{ℋ2}^{sym}_{,2} is unitarily equivalent to T_{𝒰}|_{ℋ2,2}, proving (8.166) and

the uniqueness, norm bound, and intertwining of K= (I−T_{𝒰}^{(2)})^{−1 ˚}M_{0}, which proves (i).

For (ii), averaging over 𝒰_{LPS}^{±} on any coordinate pair (a, b) gives the exact d = 2 identity (cf. Lemma 8.38(b)) (1)/(12)∑_{U∈𝒰LPS}± (|(Uψ)_{a}|^{4}+|(Uψ)_{b}|^{4}) = (59)/(75)(x^{2}_{a}+x^{2}_{b})+(64)/(75)x_{a}x_{b}. Averaging over all

(^{d}_{2}) pairs (each coordinate appears in d−1 pairs, each cross term x_{a}x_{b} in 1 pair) and substituting 2∑_{a<b}x_{a}x_{b}= 1 −∑_{m}x_{m}^{2} yields

```text
∑ ∑d−1 ( )∑d−1
(1)/(A_{d}) |(Uψ)_{m}|^{4} = 1 −(32)/(75d)−(64)/(75d(d −1)) x^{2}_{m}+(64)/(75d(d −1))
_{U∈𝒰}(d)m=0 m=0
∑d−1 ( )
= λ_{vec}^{(d)} x^{2}_{m}+(2)/(d + 1) 1 −λ^{(}_{vec}^{d)} ,
m=0
```

<!-- Source PDF page 147 -->

so Φ_{1}(T_{𝒰}^{(2)}_{(d)}( ˚M_{0}))=𝒯_{vec}^{(d)}B_{1} =λ_{vec}^{(d)}B_{1} =Φ_{1}(λ_{vec}^{(d)}M^{˚}_{0}). Since Φ_{1} is injective on ℋ_{2}^{sym}_{,2} and T_{𝒰}^{(2)}_{(d)}

preserves ℋ_{2}^{sym}_{,2}, it follows immediately that T^{ (2)}_{𝒰(d)}( ˚M_{0}) = λ_{vec}^{(d)}M^{˚}_{0}; applying Φ_{2} to both sides

yields 𝒯_{vec}^{(d)}B_{2}= λ_{vec}^{(d)}B_{2} identically (verify_13 [13.1]).

We now establish the central breakthrough of this subsection: the dimension-independent second-order transverse drift expansion with uniform remainder, its exact equivariant Haar average −(d)/(d+1)S_{0}, finite-dimensional ℋ_{2,2} cancellation for arbitrary spectral-gap alphabets 𝒰 ⊂ SU(d), full off-diagonal and all-anisotropy matrix-field contraction of V_{W} (H) in every dimension d ≥2, and the zero-box separable + Popoviciu certification theorem.

Lemma 8.44 (General-d Second-Order Transverse Drift, Equivariant ℋ_{2,2} Cancellation, All-Anisotropy Contraction, and Zero-Box Certification). Fix any dimension d ≥ 2, readout weight q ∈ (0, 1), readout strength c = 1 −η ∈ (0, 1), and symmetric finite unitary alphabet 𝒰 ⊂ SU(d) (p_{u} = (1−q)/(A)) with spectral gap ‖T_{𝒰}|_{L}2_{0(ℂP} d−1_{)}‖≤ λ_{S} < 1. Define the matrix-field

operator 𝒬_{mat}:= (1 −q)𝒯_{mat} + qℳ_{mat} on continuous Hermitian fields W : ℂP^{d−1}→Herm(ℂ^{d}) by

$$
(\mathcal T_{\mathrm{mat}}W)([\psi]):=\frac1A\sum_{u\in\mathcal U}V_u^* W([V_u\psi])V_u,\qquad(\mathcal M_{\mathrm{mat}}W)([\psi]):=\sum_{j=0}^{d-1}\frac{F_j^{1/2}W(\phi_j([\psi]))F_j^{1/2}}{\det(F_j)\langle\psi|F_j^{-1}|\psi\rangle^d},\tag{8.168}
$$

together with the functional V_{W} (H) := ∫_{ℂPd−1} 1_{{⟨ψ|H|ψ⟩>0}} tr(W([ψ])(−H)) dµ(ψ), its transverse block (𝒬_{vec}W)([ψ]) := P_{ψ}⊥(𝒬_{mat}W)([ψ])P_{ψ}⊥, and its off-diagonal vector |ξ([ψ])⟩ :=

$$
qP_{\psi^\perp}(\mathcal M_{\mathrm{mat}}W)([\psi])|\psi\rangle\in\psi^\perp\quad(M_{\mathrm{off}}:=\sup_{[\psi]\in\mathbb CP^{d-1}}\lVert\xi([\psi])\rVert_2).
$$

(a) Exact general-d second-order transverse drift, Haar average −(d)/(d+1)S_{0}, uniform remainder,

and off-diagonal leading term: On the trivial section S_{0}([ψ]) = P_{ψ}⊥,

```text
(ℳ_{vec}S_{0})([ψ]) = S_{0}([ψ]) + c^{2}D_{2}([ψ]) + R_{rem}([ψ]; c), (8.169)
```

where, writing x_{j}:= |⟨e_{j}, ψ⟩|^{2} (j= 0, . . . , d −1),

```text
[( ∑d−1 ) ]
D_{2}([ψ]) := P_{ψ}⊥[((d^{2}(d + 1))/(2) x^{2}_{j}−d(d + 1))I_{d} + d^{2}diag(x_{0}, . . . , x_{d−1})]P_{ψ}⊥
j=0
= −(d)/(d + 1)S_{0}([ψ]) +(d^{2}(d + 1))/(2)B_{1}([ψ]) + d^{2}B_{2}([ψ]), (8.170)
```

whose equivariant SU(d)-Haar average is strictly negative in every dimension d ≥2:

```text
D_{2}([ψ]) := ∫_{SU(d)}U^{∗}D_{2}([Uψ])U dU = −(d)/(d + 1)S_{0}([ψ]). (8.171)
```

Moreover, for all 0 ≤ c ≤ (1)/(6d) and all [ψ] ∈ ℂP^{ d−1}, the remainder obeys the uniform analytic bound ‖R_{rem}([ψ]; c)‖_{op} ≤ 126 d^{3}2^{d}c^{3}, while the off-diagonal block satisfies P_{ψ}⊥(ℳ_{mat}S_{0})([ψ])|ψ⟩= d^{2}c^{2}P_{ψ}⊥diag(x_{0}, . . . , x_{d−1})|ψ⟩+ O_{d}(c^{3}) uniformly over ℂP^{d−1}.

(b) Exact intertwining, general-d anisotropic estimates, depolarization monotonicity, and all-anisotropy contraction: The exact intertwining identity (ℒ_{0}V_{W} )(H) = V_{𝒬matW} (H) holds on all of Herm(ℂ^{d}). For any smooth transverse section 0<w_{min}P_{ψ}⊥ ≤W([ψ])≤w_{max}P_{ψ}⊥ and any τ_{∗} ∈ (0, 1), write H ∈ℋ_{1}^{+}(d) with eigenvalues a > 0 > −b_{1} ≥· · · ≥−b_{d−1},

$$
B:=\sum_{i=1}^{d-1}b_i,\quad r_i:=\frac a{a+b_i},\quad\Omega_{\tau_*}^{(d)}:=\{H\in\mathcal H_1^+(d):\tfrac aB\le\tau_*\},\quad\mathcal D_*^{(d)}:=\Omega_{\rho^2\tau_*}^{(d)}\cup\mathrm{Herm}_{\le0}(\mathbb C^d),
$$

and c_{V} := w_{min} −(d−1)/(d)w_{max}τ_{∗}. Then:

<!-- Source PDF page 148 -->

(i) All-anisotropy equivalence and domain invariance: For every H∈ℋ_{1}^{+}(d),

```text
( ) d∏−1 d∏−1
w_{min} −(d −1)/(d)w_{max}(a)/(B) B r_{i} ≤ V_{W} (H) ≤ w_{max}B r_{i}.
i=1 i=1
```

If w_{min} > (d−1)/(d)ρ^{2}τ_{∗}w_{max}, then V_{W} >0 on Ω^{(}_{ρ}^{d}_{2}^{)}_{τ∗}, V_{W} =0 on Herm_{≤0}(ℂ^{d}), V_{W} (H)≥

c_{V} B∏r_{i} on Ω^{(}_{τ}^{d}_{∗}^{)}, and every child H^{′} ∈{^{̃Φ(}_{u}^{p)}(H), F^{ 1}_{j}^{/2}HF_{j}^{1/2}} of any H ∈Ω^{(}_{τ}^{d}_{∗}^{)} lies

in 𝒟_{∗}^{(d)}.

(ii) One-step control loss and depolarization monotonicity: If U_{0}(H) :=∫_{ℂPd−1}(⟨ϕ|H|ϕ⟩)_{+}ρ_{∞}dµ

with c_{0}≤ρ_{∞}≤C_{∞} and c_{V} > 0, then for every H∈Ω^{(}_{τ}^{d}_{∗}^{)} and p ∈[0, 1),

$$
(\mathcal L_p U_0)(H)\ge U_0(H)-\frac{(1-q)C_\infty(1+(d-1)\tau_*)}{d\,c_V}\,p\,V_W(H).\tag{8.172}
$$

Whenever w_{min}≥((d−1)/(d)+ τ_{∗})w_{max}, one has V_{W} (Φ̃^{(}_{u}^{p)}(H))≤V_{W}(V_{u}HV_{u}^{∗}) for all H ∈

Ω_{τ}^{(d}_{∗}^{)}, u ∈𝒰, and p ∈[0, 1).

(iii) Combined all-anisotropy contraction: If w_{min}≥((d−1)/(d)+ τ_{∗})w_{max} and θ_{V,min}W([ψ])≤ (𝒬_{vec}W)([ψ]) ≤θ_{V} W([ψ]) on ψ^{⊥} for all [ψ] ∈ℂP^{d−1} (0 < θ_{V,min}≤θ_{V} < 1), then for

every H∈Ω^{(}_{τ}^{d}_{∗}^{)} and p ∈[0, 1),

$$
(\mathcal L_p V_W)(H)\le\theta\,V_W(H),\qquad\theta:=\theta_V+\frac{2M_{\mathrm{off}}\sqrt{\tau_*(1+\tau_*)}+\tfrac{d-1}{d}(\theta_V-\theta_{V,\min})w_{\max}\tau_*}{w_{\min}-\tfrac{d-1}{d}w_{\max}\tau_*}.\tag{8.173}
$$

(c) Universal small-c contraction for arbitrary gap alphabet 𝒰 ⊂ SU(d): Let K = (I −

T_{𝒰}^{(2)})^{−1 ˚}M_{0}∈ℋ_{2}^{sym}_{,2} from Lemma 8.43(b)(i), and define the corrected matrix field

```text
W_{1} := (d^{2}(d + 1))/(2)Φ_{1}(K) + d^{2}Φ_{2}(K), W := S_{0} +(q)/(1 −q)c^{2} W_{1}. (8.174)
```

Then (I−𝒯_{vec})W_{1}=D_{2} +(d)/(d+1)S_{0} identically pointwise on ℂP^{ d−1}, with uniform operator

bound ‖W_{1}([ψ])‖_{op}≤ (d^{2}(d+2))/(2)(1−λ_{2}(𝒰))^{−1}√(d(d−1))/(d+1), w_{min}, w_{max}= 1+O_{d,q,𝒰}(c^{2}), (𝒬_{vec}W −

W)([ψ]) = −(d)/(d+1)qc^{2}S_{0}([ψ]) +O_{d,q,𝒰}(c^{3}), and M_{oﬀ} ≤ qc^{2}((d^{2})/(2) + O_{d,q,𝒰}(c)). Fixing τ_{∗} := (1)/(100 d^{2}(d+1)^{2}) , there exists c_{∗}(d, q, 𝒰) > 0 such that for every 0 < c ≤c_{∗}(d, q, 𝒰), W satisfies

w_{min}≥((d−1)/(d)+ τ_{∗})w_{max}, w_{min}> (d−1)/(d)ρ^{2}τ_{∗}w_{max}, and strict all-anisotropy contraction

```text
θ ≤ 1 −(d)/(2(d + 1))q c^{2} < 1. (8.175)
```

(d) Explicit rational Weyl criterion and zero-box separable + Popoviciu certification on 𝒰^{(d)}:

On 𝒰^{(d)}, W = S_{0}+β_{1}S_{1}+β_{2}S_{2} (β_{1}, β_{2} > 0, asymptotic choice β_{1} = (75d^{3}(d−1))/(64)(q)/(1−q)c^{2},

β_{2}= (2)/(d+1)β_{1}) obeys w_{min}= 1+(1)/(d)β_{1} and w_{max}= 1+β_{1}+(1)/(2)β_{2}, and on the Weyl simplex ∆^{(}_{W}^{d)}:=

{p_{0}≥· · · ≥p_{d−1}≥0, ∑_{m}p_{m}= 1}, writing S(p) := ∑^{d}_{l=0}^{−1}p^{2}_{l}, ω_{m}(p) := 1+β_{1}S(p)+β_{2}p_{m},

$$
\tau_m(p):=\left(1+(1-\lambda_{\mathrm{vec}}^{(d)})\left(\frac2{d+1}\beta_1+\frac1{d+1}\beta_2\right)\right)+\lambda_{\mathrm{vec}}^{(d)}(\beta_1S(p)+\beta_2p_m),\quad u_j:=\frac{1-sp_j}{\beta},\quad w_j:=\frac\beta\alpha(1-sp_j)^{-d}
$$

, µ_{m}(p) := ∑^{d}_{j=0}^{−1}w_{j}f_{j,m} ω_{m}(p_{ϕj}), and ν_{m}(p) := ∑^{d}_{j=0}^{−1}w_{j}(f_{j,m} −u^{−}_{j}^{1}) ω_{m}(p_{ϕj}):

(i) Exact rational elementary-symmetric criterion: The bundle inequalities θ_{V,min}W < 𝒬_{vec}W < θ_{V} W hold on ℂP^{d−1} if and only if for d^{hi}_{m} := θ_{V}ω_{m}−(1 −q)τ_{m}−qµ_{m} and d^{lo}_{m} :=(1 −q)τ_{m}+ qµ_{m}−θ_{V,min}ω_{m}, the 2(d −1) rational functions e_{s}(p, d^{∗}):= ∑_{m}^{d−}_{=0}^{1} p_{m}∑_{S⊆{0,...,d−1}\{m}, |S|=s}∏_{k∈S}d_{k}^{∗} (s=1, . . . , d −1, ∗∈{hi, lo}) are strictly

positive on ∆^{(}_{W}^{d)}.

<!-- Source PDF page 149 -->

(ii) Zero-box separable + Popoviciu enclosure: With K_{w}:= (β)/(α), µ_{m}(p) decomposes identically into 1-dimensional separable sums

```text
∑d−1 ∑d−1 ∑d−1
µ_{m}(p) = ϕ_{0}(p_{j}) + β_{1}S(p) ϕ_{1}(p_{j}) + β_{2}p_{m} ϕ_{2}(p_{j})
j=0 j=0 j=0
+ ψ_{0}(p_{m}) + β_{1}S(p) ψ_{1}(p_{m}), (8.176)
```

where ϕ_{0}(x) := βK_{w}(1 −sx)^{−d}+ β_{1}βK_{w}((β^{2})/(α^{2})−1)x^{2}(1 −sx)^{−(d+2)},

$$
\phi_1(x):=\beta K_w(1-sx)^{-(d+2)},\quad\phi_2(x):=\beta K_w(1-sx)^{-(d+1)},\quad\psi_0(x):=(\alpha-\beta)K_w\left((1-sx)^{-d}+\beta_1\left(\frac{\beta^2}{\alpha^2}-1\right)x^2(1-sx)^{-(d+2)}\right)
$$

, and ψ_{1}(x) := (α −β)K_{w}(1 −sx)^{−(d+2)}. Consequently, if uniform Taylor-remainder bounds yield ∆_{min} ≤ (1 −q)τ_{m}(p) + qµ_{m}(p) −ω_{m}(p) ≤ ∆_{max} < 0 across all p ∈∆_{d−1} and m, then θ_{V} := 1 +(∆max)/(wmax) < 1 and θ_{V,min}:= 1 +(^{∆}min)/(^{w}min) hold with zero Weyl-box subdivision. Likewise, ν_{m}(p) = C_{indep}(p) + G_{m}(p) with

$$
\begin{aligned}G_m(p)&:=(\alpha-\beta)K_w\big[(1-sp_m)^{-d}-1+\beta_1(1-sp_m)^{-d}S(\phi_m)\big]\\&\quad+\beta_2p_m\beta s K_w\left[(1-sp_m)^{-(d+2)}-\sum_{j=0}^{d-1}p_j(1-sp_j)^{-(d+2)}\right],\end{aligned}\tag{8.177}
$$

so Popoviciu’s variance inequality [58] certifies M_{oﬀ} =q sup_{p}√Var_{p}(G)≤ (q)/(2)(G_{max} − G_{min}) with zero Weyl-box subdivision.

Proof. (a) Since ⟨F_{j}^{1/2}u|ϕ_{j}(ψ)⟩= 0 for every u ∈ψ^{⊥}, we obtain

```text
(∑d−1 ) ( )
(ℳ_{vec}S_{0})([ψ]) = P_{ψ}⊥ w_{j}([ψ])F_{j} P_{ψ}⊥ = P_{ψ}⊥diag µ^{(0)}_{0} , . . . , µ^{(0)}_{d−1} P_{ψ}⊥,
j=0
```

where w_{j}([ψ]) = (det(F_{j})⟨ψ|F_{j}^{−1}|ψ⟩^{d})^{−1}= (β)/(α)(1 −sx_{j})^{−d} and

```text
∑d−1( ) ( )
µ^{(0)}_{m}(x; c) = ((1 −c)^{2})/(d(1 + (d −1)c)) 1 −s(c)x_{j}^{−d} +(c(1 −c))/(1 + (d −1)c) 1 −s(c)x_{m}^{−d}.
j=0
```

Expanding s(c) = dc−d(d−1)c^{2}+O(c^{3}), ((1−c)^{2})/(1+(d−1)c) = 1−(d+1)c+d^{2}c^{2}+O(c^{3}), and (1−sx_{j})^{−d}=

1 + dsx_{j} +(d(d+1))/(2)s^{2}x_{j}^{2}+ O(c^{3}) and summing over j= 0, . . . , d −1 using ∑_{j}1 = d and ∑_{j}x_{j}= 1 yields

```text
∑d−1 ( )
((1 −c)^{2})/(d(1 + (d −1)c)) (1 −sx_{j})^{−d} = 1 −(d + 1)c + d^{2}c^{2}
j=0
( ∑d−1 )
× 1 + dc −d(d −1)c^{2}+(d^{2}(d + 1))/(2)c^{2} x^{2}_{j} + O(c^{3})
j=0
( ∑d−1 )
= 1 −c + (d^{2}(d + 1))/(2) x^{2}_{j}−d^{2} c^{2}+ O(c^{3}).
j=0
```

Adding the second term (c(1−c))/(1+(d−1)c)(1 −sx_{m})^{−d} =c(1 −dc)(1 + d^{2}cx_{m}) + O(c^{3})=c + (d^{2}x_{m}−

d)c^{2}+ O(c^{3}) cancels the O(c) contribution identically and gives

```text
( ∑d−1 )
µ^{(0)}_{m}(x; c) = 1 + c^{2}((d^{2}(d + 1))/(2) x^{2}_{j}−d(d + 1) + d^{2}x_{m})+ R_{rem,m}(x; c),
j=0
```

<!-- Source PDF page 150 -->

proving (8.169)–(8.170) (verified symbolically for d = 2, 3, 4, 5 in verify_13 [13.1], and recovering the qutrit expression 18S_{1}+ 9S_{2}−12S_{0} at d = 3). Because Φ_{1}(M_{0}) = (2)/(d+1)S_{0} and Φ_{2}(M_{0}) = (1)/(d+1)S_{0}, rewriting S_{1}= B_{1} +(2)/(d+1)S_{0} and S_{2}= B_{2} +(1)/(d+1)S_{0} yields the S_{0}-coefficient

```text
(d^{2}(d + 1))/(2)·(2)/(d + 1)+ d^{2} ·(1)/(d + 1)−d(d + 1) = d^{2} +(d^{2})/(d + 1)−d^{2} −d = −(d)/(d + 1),
```

proving (8.171) (since B_{1}= B_{2}= 0). For the uniform remainder, treat µ^{(0)}_{m}(x; z) as a holomorphic function on the complex disk |z| ≤R := (1)/(3d). On |z| = R, |1+(d−1)z| > (2)/(3), |s(z)| < (1/3)/(2/3) = (1)/(2),

|1 −s(z)x_{j}|> (1)/(2), and |1 −z|≤ (7)/(6) (d≥2), giving |µ^{(0)}_{m}(x; z)|≤((49)/(24)+(7)/(24))2^{d}= (7)/(3)· 2^{d}. Cauchy’s integral formula for the third-order Taylor remainder at any 0 ≤c ≤ (1)/(6d) = (R)/(2) therefore yields

$$
|R_{\mathrm{rem},m}(x;c)| =
\left|\frac{c^3}{2\pi i}\oint_{|z|=R}\frac{\mu_m^{(0)}(x;z)}{z^3(z-c)}\,dz\right|
\le \frac{c^3\cdot\frac{7}{3}\cdot2^d}{R^2(R/2)}
=126\,d^3\,2^d\,c^3
$$

uniformly over x ∈∆_{d−1}, whence ‖R_{rem}([ψ]; c)‖_{op}≤126 d^{3}2^{d}c^{3}. Similarly, for the off-diagonal

block P_{ψ}⊥(ℳ_{mat}S_{0})|ψ⟩= P_{ψ}⊥diag(ν_{0}^{(0)}, . . . , ν_{d}^{(0)}_{−1})|ψ⟩, the m-dependent part of ν_{m}^{(0)} is G_{m}^{(0)}(x; c) =

(c(1−c))/(1+(d−1)c)(1 −s(c)x_{m})^{−d}= c(1 −dc) + d^{2}c^{2}x_{m} + O_{d}(c^{3}), proving the off-diagonal expansion.

(b) Exact intertwining (ℒ_{0}V_{W} )(H) = V_{𝒬matW} (H) follows identically as in Lemma 8.40(b) using the general-d projective Jacobian J_{ϕj}([ψ]) = (det(F_{j})⟨ψ|F_{j}^{−1}|ψ⟩^{d})^{−1} and indicator identity $\mathbf1_{\{\langle\phi_j|F_j^{1/2}HF_j^{1/2}|\phi_j\rangle>0\}}=\mathbf1_{\{\langle\psi|H|\psi\rangle>0\}}$. For H ∈ℋ_{1}^{+}(d) with −H =H_{−}−H_{+} (H_{+} =a|u_{0}⟩⟨u_{0}|,

H_{−} = ∑_{i}^{d}_{=1}^{−1}b_{i}|u_{i}⟩⟨u_{i}|, tr H_{−} = B), on R_{+}(H) = {[ψ] : ⟨ψ|H|ψ⟩ > 0} the Haar simplex coordinates x_{i} = r_{i}u_{i} (u ∈ ∆^{std}_{d−1}, density (d−1)! dx_{1} · · · dx_{d−1}) give µ(R_{+}(H)) = ∏^{d}_{i=1}^{−1}r_{i}, ∫_{R+}x_{k} dµ = (r_{k})/(d)∏ r_{i}, and ∫_{R+}⟨ψ|H|ψ⟩dµ = (a)/(d)∏ r_{i}. Therefore

```text
∫ ( ) ( )d∏−1
tr P_{ψ}⊥(−H) dµ = B −(d −1)/(d)a r_{i},
^{R+} i=1
∫ ( ) (∑d−1 )d∏−1 d∏−1
tr P_{ψ}⊥H_{+} dµ = (a)/(d) r_{i} r_{i} ≤ (d −1)/(d)a r_{i}.
^{R+} i=1 i=1 i=1
```

Since w_{min} tr(P_{ψ}⊥(−H))−(w_{max} −w_{min}) tr(P_{ψ}⊥H_{+}) ≤ tr(W(−H)) ≤ w_{max} tr(P_{ψ}⊥H_{−}) ≤

w_{max}B, integrating over R_{+}(H) gives the equivalence in (i); domain invariance on 𝒟_{∗}^{(d)} follows verbatim by Sylvester’s law of inertia and Ostrowski’s congruence inequalities (a^{′} ≤ αa, b^{′}_{i} ≥ βb_{i} =⇒ a^{′}/B^{′} ≤ ρ^{2}τ_{∗}) plus tr H = a−B < 0 for controls. For (ii), on R_{+}(H_{u}), ⟨ϕ|H_{u}|ϕ⟩− (tr H)/(d) ≤ a+ (B−a)/(d) ≤ (1+(d−1)τ∗)/(d)B, yielding (8.172) upon integrating against ρ_{∞} ≤ C_{∞} over µ(R_{+}(H_{u})) = ∏r_{i}; and whenever w_{min} ≥ ((d−1)/(d) +τ_{∗})w_{max}, tr(W([ψ])(−H_{u})) > (w_{min}−w_{max}τ_{∗})B ≥ (d−1)/(d)w_{max}B ≥ (−tr H)/(d)tr(W([ψ])) (since tr W ≤ (d−1)w_{max}), so the integrand is strictly positive on R_{+}(H_{u}) and decreases pointwise under depolarization, proving V_{W} (Φ̃_{u}^{(p)}(H))≤V_{W}(V_{u}HV_{u}^{∗}). For (iii), on R_{+}(H), ∑^{d}_{i=1}^{−1}b_{i}x_{i}<ax_{0}≤a yields ‖P_{ψ}⊥H|ψ⟩‖^{2}_{2}≤

⟨ψ|H^{2}|ψ⟩= a^{2}x_{0}+∑^{d}_{i=1}^{−1}b_{i}^{2}x_{i}< a(a+B) ≤τ_{∗}(1+τ_{∗})B^{2}, so |V_{Roﬀ}(H)| ≤2M_{oﬀ}√τ_{∗}(1 + τ_{∗})B∏r_{i}; combining with V_{rP Pψ}(H) ≤0 and the transverse bound

$$
\operatorname{tr}((\mathcal Q_{\mathrm{vec}}W)(H_--H_+))\le\theta_V\operatorname{tr}(W(-H))+(\theta_V-\theta_{V,\min})w_{\max}\operatorname{tr}(P_{\psi^\perp}H_+)
$$

proves (8.173).

(c) By Lemma 8.43(b)(i), (I−𝒯_{vec})W_{1}= (d^{2}(d+1))/(2)B_{1}+d^{2}B_{2}= D_{2}+(d)/(d+1)S_{0} identically pointwise

on ℂP^{d−1}, and ‖W_{1}([ψ])‖_{op} ≤ ((d^{2}(d+1))/(2)+(d^{2})/(2))‖K‖_{op} = (d^{2}(d+2))/(2)‖K‖_{op}. Substituting W = S_{0}+ (q)/(1−q)c^{2}W_{1} into 𝒬_{vec}W −W cancels qc^{2}D_{2} against −(1−q)·(q)/(1−q)c^{2}(I −𝒯_{vec})W_{1} identically, leaving

```text
(𝒬_{vec}W−W)([ψ]) = −(d)/(d + 1)qc^{2}S_{0}([ψ]) + qR_{rem}([ψ]; c) +(q^{2}c^{2})/(1 −q)(ℳ_{vec}W_{1} −W_{1})([ψ]).
```

<!-- Source PDF page 151 -->

Because W_{1} is a smooth degree-(2, 2) matrix polynomial with Lipschitz constant O_{d,𝒰}(1) and dist_{FS}(ϕ_{j}([ψ]), [ψ])=O_{d}(c), ‖(ℳ_{vec}W_{1} −W_{1})([ψ])‖_{op}=O_{d,𝒰}(c) uniformly over ℂP^{d−1}, giving θ_{V} = 1−(d)/(d+1)qc^{2}+O_{d,q,𝒰}(c^{3}) and θ_{V}−θ_{V,min}= O_{d,q,𝒰}(c^{3}). For R_{oﬀ}, since W_{1}(ϕ_{j})|ϕ_{j}⟩= 0 implies

W_{1}(ϕ_{j})F_{j}^{1/2}|ψ⟩=W_{1}(ϕ_{j})(F_{j}^{1/2}−u^{−}_{j}^{1}F^{ −}_{j}^{1/2})|ψ⟩ with ‖F_{j}−u^{−}_{j}^{1}I_{d}‖_{op}≤c, the W_{1}-contribution

to M_{oﬀ} is bounded by (q^{2})/(1−q)dρ^{2d−1}‖W_{1}‖_{∞}c^{3}= O_{d,q,𝒰}(c^{3}), while Popoviciu’s inequality on G^{(0)}_{m} =

c(1 −dc) + d^{2}c^{2}x_{m}+ O_{d}(c^{3}) bounds the S_{0}-contribution by q((d^{2})/(2)c^{2}+ O_{d}(c^{3})), giving M_{oﬀ} ≤

qc^{2}((d^{2})/(2)+ O_{d,q,𝒰}(c)). At τ_{∗}= (1)/(100d^{2}(d+1)^{2}) , we have 2 ·(d^{2})/(2)√τ_{∗}(1 + τ_{∗}) ≤ (1.01)/(10)(d)/(d+1), c_{V} = 1 −(d−1)/(d)τ_{∗}+

O(c^{2}) ≥0.99, and both positivity inequalities w_{min}≥((d−1)/(d)+ τ_{∗})w_{max} and w_{min}> (d−1)/(d)ρ^{2}τ_{∗}w_{max} hold strictly for all sufficiently small c > 0, yielding (8.175).

(d) For W = S_{0} + β_{1}S_{1} + β_{2}S_{2} on 𝒰^{(d)}, S_{1}∈[(1)/(d), 1]S_{0} and 0 ≤S_{2}≤ (1)/(2)S_{0} give w_{min}= 1 +(1)/(d)β_{1} and w_{max} =1 + β_{1}+(1)/(2)β_{2}. For (i), diagonal phase and permutation symmetry reduce ℂP^{ d−1}

to ∆^{(}_{W}^{d)} with θ_{V} W −𝒬_{vec}W = P_{ψ}⊥diag(d^{hi}_{0}, . . . , d_{d}^{hi}_{−1})P_{ψ}⊥ (and analogously for d^{lo}). Expanding det((λI_{d} −D)+tP_{ψ}) = det(λI_{d} −D)(1+t∑_{m}p_{m}/(λ−d_{m})) to first order in t gives the exact characteristic polynomial det(λI_{ψ}⊥−P_{ψ}⊥DP_{ψ}⊥)=∑^{d}_{m}^{−}_{=0}^{1} p_{m}∏_{k≠m}(λ −d_{k})=

∑^{d}_{s=0}^{−1}(−1)^{s}e_{s}(p, d)λ^{d−1−s}; since all d −1 eigenvalues are real, Descartes’ rule of signs implies P_{ψ}⊥DP_{ψ}⊥ >0 iff e_{s}(p, d)>0 for all s=1, . . . , d −1. For (ii), writing f_{j,m}=β + (α −β)δ_{j,m}, f_{j,m}p_{ϕj,m} = (pm)/(u_{j}) (independent of j), and S(ϕ_{j}) = u^{−}_{j}^{2}(β^{−2}S(p)+(α^{−2}−β^{−2})p_{j}^{2}) separates

µ_{m}(p) identically into (8.176) (checked for d = 3, 4, 5 to 3.55×10^{−15} in verify_13 [13.2]). Whenever ∆_{min} ≤(1 −q)τ_{m}+ qµ_{m}−ω_{m} ≤∆_{max} <0 uniformly, every unit v ∈ψ^{⊥} satisfies ∆_{min} ≤⟨v|(𝒬_{vec}W −W)|v⟩≤ ∆_{max} < 0, and comparing against w_{min} ≤⟨v|W|v⟩≤ w_{max} gives (1 + (^{∆}min)/(^{w}min))W ≤𝒬_{vec}W ≤ (1 + (∆max)/(wmax))W on ψ^{⊥}. Finally, dropping the m-independent

sum ∑_{j}w_{j}(β−u_{j}^{−1})(1+β_{1}S(ϕ_{j})) plus the constant (α−β)K_{w} from ν_{m}(p) and substituting f_{j,m}p_{ϕj,m}−u^{−}_{j}^{1}p_{ϕj,m} = p_{m}((−βsp_{j})/((1−sp_{j})^{2}) +δ_{j,m}(βs)/((1−spm)^{2}) ) yields (8.177), whence ‖ξ([ψ])‖_{2} =

q√Var_{p}(ν) = q√Var_{p}(G) ≤ (q)/(2)(G_{max} −G_{min}) by Popoviciu’s inequality [58].

We next close the general-d noiseless passive initialization input: Killing-field H_{0}^{d}(ℂP^{ d−1}) ↪→ L^{∞}(ℂP^{d−1}) Sobolev regularity (exceeding half the real dimension 2d −2), all-ℂP^{d−1} analytic Lüders pullback bounds M_{d}(η), M_{d}^{∗}(η) = 1 + O_{d}(c), uniform all-anisotropy degree-d bump estimates, and the optimal noiseless passive Ω_{d}(ε^{d−1}) theorem in every dimension d ≥2.

Lemma 8.45 (General-d Killing-Field H_{0}^{d}(ℂP^{ d−1}) Sobolev Foundation, Analytic All-ℂP^{ d−1} Pullback Bounds, and Uniform Anisotropic Degree-d Bump). Fix any dimension d ≥2, readout strength c = 1−η∈(0, 1), readout weight q∈(0, 1), and any symmetric finite alphabet 𝒰⊂SU(d) (p_{u} = (1−q)/(A)) with spectral gap ‖T_{𝒰}|_{L}2_{0(ℂP} d−1_{)}‖≤ λ_{S} < 1. Let {X_{1}, . . . , X_{d}2_{−1}} be a Frobenius-orthonormal skew-Hermitian basis of 𝔰𝔲(d) (tr(X_{a}^{∗}X_{b}) = δ_{ab}), with left-invariant Killing derivatives (𝒟_{a}f)([ψ]) := (d)/(dt)||_{t=0}f([e^{tXa}ψ]) and central Casimir operator −∆_{Cas}:= −∑^{d}_{a}^{2}_{=1}^{−1}𝒟_{a}^{2}.

(a) Exact Killing-field H_{0}^{d}(ℂP^{ d−1}) ↪→L^{∞}(ℂP^{ d−1}) embedding and Poincaré bounds: On each

spherical-harmonic space ℋ_{k,k} ⊂L^{2}(ℂP^{d−1}) (k≥0), −∆_{Cas} has exact eigenvalue λ^{(}_{k}^{d)}=

2k(k+ d −1) (λ_{1}^{(d)} = 2d) and Weyl dimension N_{k}^{(d)} = (2k+d−1)/(d−1)(^{k+}_{k}^{d−2})^{2}. For every f ∈

<!-- Source PDF page 152 -->

H_{0}^{d}(ℂP^{ d−1}) (zero Haar mean) and every 0 ≤r≤d,

```text
d∑^{2}−1
‖𝒟_{a1} · · · 𝒟_{ad}f‖^{2}_{L2} = ‖(−∆_{Cas})^{d/2}f‖^{2}_{L2},
a_{1},...,a_{d}=1
‖DD^{r}f‖_{L}2 ≤ (2d)^{−(d−r)/2}‖(−∆_{Cas})^{d/2}f‖_{L}2,
‖f‖_{L}∞_{(ℂP} d−1_{)} ≤ C_{Sob}^{(d)} ‖(−∆_{Cas})^{d/2}f‖_{L}2_{(ℂP} d−1_{)},
( ) ∑∞_{N}(d)
C_{Sob}^{(d)2} := (k)/(( )_{d}) < ∞ (8.178)
_{k=1} 2k(k + d −1)
```

(since the k-th summand decays as Θ_{d}(k^{−3}); explicitly C_{Sob}^{(2)} = (1)/(2), C_{Sob}^{(3)} =√(ζ(3))/(32)+(3)/(256), and

$$
C_{\mathrm{Sob}}^{(4)}=\sqrt{\frac{7\zeta(3)}{1944}+\frac{119}{419{,}904}}\approx0.06791018).
$$

(b) Analytic all-ℂP^{d−1} Lüders pullback bounds M_{d}(η), M_{d}^{∗}(η)=1 + O_{d}(c) and uniform stationary density: For the noiseless Markov kernel 𝒫g= (1 −q)Tg + q∑^{d}_{j=0}^{−1}p_{j}(g ∘ψ_{j}) and

its L^{2}(ℂP^{d−1})-adjoint 𝒫^{∗}f = (1 −q)Tf + q∑^{d}_{j=0}^{−1}W_{j}(f ∘ϕ_{j}) (W_{j}([ψ]) = (β^{2})/(α)(1 −sx_{j})^{−(d+1)},

W := ∑^{d}_{j=0}^{−1}W_{j}, W^{ (}_{sum}^{d)}(η) := (α^{d})/(_{β}d−1)+ (d −1)(β^{2})/(α)), set sh := (1)/(2)(ρ −ρ^{−1}), K_{0} := ρ, K_{m} :=

sh·2√(d −1)(2d)^{m−1} (m ≥ 1), d_{1} := \frac{1}{\sqrt{2}}, and d_{m} := 2(d−1)(2d)^{(m−2)/2} (m ≥ 2).

Define Γ_{0} := (2d)^{−d/2} and, for each 1 ≤ r ≤ d, let Γ_{r} be the finite sum over the r! chain-rule terms of 𝒟_{ar} · · · 𝒟_{a1}(f ∘ϕ_{j}) (generated recursively from ([0], 1) at r= 1 by mapping ([m_{1}, . . . , m_{s}], k) to ([m_{1}, . . . , m_{s}, 0], k + 1) and, for each 1 ≤ i ≤ s, ([m_{1}, . . . , m_{i}+ 1, . . . , m_{s}, 0], k)) weighted by (∏_{t}K_{mt})(2d)^{−(d−k)/2}. Let D_{k}W (1≤k≤d) be the Faà di

Bruno bound on ‖(⃗D^{k}W_{j})J_{ϕ}^{−}_{j}^{1/2}‖_{L}∞ obtained from ‖(1−sx_{j})^{−(d+1+m)}J_{ϕ}^{−}_{j}^{1/2}‖_{L}∞≤ρ^{d+3+2m}

and |⃗D^{l}x_{j}| ≤d_{l}, and set

```text
√ ∑d (_{d})
M_{d}(η) := W_{sum}^{(d)}(η) Γ_{d}+ d (D_{k}W) Γ_{d−k},
k=1^{k}
√ ∑d (_{d})
M_{d}^{∗}(η) := W_{sum}^{(d)}(η) Γ_{d}+ d ρ^{d−1} c d_{k} Γ_{d−k},
k=1^{k}
κ_{d} := (1 −q)λ_{S}+ qM_{d}(η), κ^{∗}_{d} := (1 −q)λ_{S}+ qM^{ ∗}_{d}(η). (8.179)
```

Then ‖(−∆_{Cas})^{d/2}(𝒫^{∗}f)‖_{L}2≤κ_{d}‖(−∆_{Cas})^{d/2}f‖_{L}2 on H_{0}^{d}(ℂP^{ d−1}) and ‖(−∆_{Cas})^{d/2}(𝒫g)‖_{L}2≤ κ_{d}^{∗}‖(−∆_{Cas})^{d/2}g‖_{L}2 on H^{d}(ℂP^{ d−1}). As c ↓0, M_{d}(η), M^{ ∗}_{d}(η) = 1+O_{d}(c) and ‖(−∆_{Cas})^{d/2}W‖_{L}2= O_{d}(c^{2}), so for every fixed q∈(0, 1) and all sufficiently small c > 0 (and likewise for every fixed η∈(0, 1) at sufficiently small q> 0), we have κ_{d}< 1, κ^{∗}_{d}< 1, and

$$
c_0:=1-\frac{C_{\mathrm{Sob}}^{(d)}\,q\,\|(-\Delta_{\mathrm{Cas}})^{d/2}W\|_{L^2}}{1-\kappa_d}>0,\qquad0<c_0\le\rho_\infty([\phi])\le2-c_0=:C_\infty\tag{8.180}
$$

uniformly over ℂP^{d−1} for the unique stationary probability density ρ_{∞}∈H^{d}(ℂP^{d−1}).

(c) Uniform anisotropic degree-d bump estimate and optimal noiseless passive Ω_{d}(ε^{d−1}) theorem (p=0): For any H̃ ∈ℋ_{1}^{+}(d) normalized to eigenvalues 1, −̃b_{1}, . . . , −̃b_{d−1} (̃b_{i} >0, ∑_{i}^{d}_{=1}^{−1}̃b_{i} < 1/τ_{∗}) and any shift s_{b} ∈ (0, 1) (q_{s} := 1 −s_{b}), the degree-d bump g ̃_{H}([ϕ]) := (⟨ϕ|( H̃ −s_{b}I_{d})|ϕ⟩)_{+}^{d} ∈ C^{d−1,1}(ℂP^{ d−1}) ⊂ H^{d}(ℂP^{ d−1}) obeys uniformly over all transverse

<!-- Source PDF page 153 -->

anisotropy ratios ̃b_{1}: · · · : ̃b_{d−1}∈(0, ∞)^{d−1}:

$$
\begin{gathered}\int_{\mathbb CP^{d-1}}g_{\widetilde H}\,d\mu=\frac{d!\,d!}{(2d-1)!}q_s^{2d-1}I_{\mathrm{Haar}}(\widetilde H),\\ \frac{\|(-\Delta_{\mathrm{Cas}})^{d/2}g_{\widetilde H}\|_{L^2(\mathbb CP^{d-1})}}{\int_{\mathbb CP^{d-1}}g_{\widetilde H}\,d\mu}<R_d(\tau_*,s_b),\\ R_d(\tau_*,s_b):=\frac{(2d-1)!}{d!\,(d-1)!}\frac{(2d^3)^{d/2}}{q_s^{(3d-1)/2}}\left(1+\frac1{\tau_*}\right)^d\left(1+\frac1{(d-1)\tau_*}\right)^{(d-1)/2}.\end{gathered}\tag{8.181}
$$

In particular, whenever κ_{d} < 1, κ^{∗}_{d} < 1, and c_{0} > 0, the unmodified noiseless passive

tree ℬ^{T(ε)} at candidate-independent depth T(ε)=O_{d,q,η,γS}(log(1/ε)) achieves tr E_{S}^{(0}_{(}^{,η,}_{σ)}^{0)}=

Ω_{d}(ε^{d−1}) and tr(σÊ_{S}^{(0}_{(}^{,η,}_{σ)}^{0)}) ≤−(1)/(2)ε uniformly over all σ∈𝒮_{−}(ε).

Proof. (a) Because ∆_{Cas} is central in U(𝔰𝔲(d)) and each 𝒟_{a} is skew-adjoint on L^{2}(ℂP^{d−1}), repeated integration by parts gives

```text
∑ ‖𝒟_{a1} · · · 𝒟_{ad}f‖^{2}_{L}2 = ⟨f, (−∆_{Cas})^{d}f⟩_{L}2 = ‖(−∆_{Cas})^{d/2}f‖^{2}_{L}2
a_{1},...,a_{d}
```

with zero curvature terms, and likewise ‖DD^{r}f‖_{L}2 = ‖(−∆_{Cas})^{r/2}f‖_{L}2 is bounded above by (λ_{1}^{(d)})^{−(d−r)/2}‖(−∆_{Cas})^{d/2}f‖_{L}2. On ℂP^{ d−1}, the Weyl dimension formula gives N_{k}^{(d)}= dim ℋ_{k,k}=

$\frac{2k+d-1}{d-1}\binom{k+d-2}{k}^2=\Theta_d(k^{2d-3})$ while (λ_{k}^{(d)})^{d} = (2k(k+d−1))^{d} = Θ_{d}(k^{2d}), so the spherical-

harmonic addition theorem and Cauchy–Schwarz yield (8.178) with convergent Θ_{d}(k^{−3}) tail; at d=4, partial fractions on N_{k}^{(4)}/(2k(k + 3))^{4} =(k + 1)^{2}(k + 2)^{2}(2k + 3)/(192k^{4}(k + 3)^{4}) sum

directly to (7ζ(3))/(1944)+(119)/(419,904) (verify_13 [13.1]).

(b) The projective Jacobian J_{ϕj}([ψ]) = (det(F_{j})⟨ψ|F_{j}^{−1}|ψ⟩^{d})^{−1}= (β)/(α)(1−sx_{j})^{−d} and p_{j}(ϕ_{j}([ψ])) =

β(1 −sx_{j})^{−1} give W_{j}([ψ])= (β^{2})/(α)(1 −sx_{j})^{−(d+1)} (with ∫_{ℂPd−1} W_{j} dµ= (1)/(d) and convex maximum

max_{∆d−1}∑_{j}W_{j}= W^{ (}_{sum}^{d)}(η) = (α^{d})/(_{β}d−1)+ (d −1)(β^{2})/(α)), J_{ϕ}^{−}_{j}^{1/2}= ρ(1 −sx_{j})^{d/2}, and J_{ψ}^{−}_{j}^{1/2}≤ρ^{d−1}.

Exactly as in Lemma 8.39(b), F_{j}^{∓1/2}X_{a}F_{j}^{±1/2}= X_{a,diag} + cosh ξ X_{a,oﬀ}∓sinh ξ H_{oﬀ}(X_{a}) produces the smooth ray-dependent skew-Hermitian generators Y_{j,a}^{∓}([ϕ]) := X_{a,diag} +cosh ξ X_{a,oﬀ}∓ sinh ξ [H_{oﬀ}(X_{a}), P_{ϕ}] ∈ 𝔰𝔲(d) and coefficient matrices C_{j,ab}^{∓} ([ϕ]) := ⟨X_{b}, Y_{j,a}^{∓}([ϕ])⟩_{HS}, obeying 𝒟_{a}(f∘ϕ_{j}) =∑_{b}C_{j,ab}^{−} (ϕ_{j})(𝒟_{b}f)(ϕ_{j}) (and with C_{j}^{+} for ψ_{j}). By S(U(1) × U(d −1)) equivariance stabilizing [e_{j}], the singular values of C_{j}^{∓}([ϕ]) depend solely on x = x_{j}([ϕ]) ∈ [0, 1], reducing to j=0 and ϕ(x)=(√x,√1 −x, 0, . . . , 0)^{⊤}. Every generator acting inside span{e_{2}, . . . , e_{d−1}} commutes with both F_{0} and P_{ϕ(x)} (giving unit eigenvalues 1), every generator mixing e_{0} with e_{m} (m ≥2) maps identically to the qutrit 1×1 blocks (eigenvalues 1+x(R−1) or R^{−1}(1+x(R−1)) for C_{0}^{−}, and with 1−x for C_{0}^{+}), and the (e_{0}, e_{1}) sector reproduces the exact same 2×2 Sylvester blocks of Lemma 8.39(b)(i). Hence ‖C_{j}^{∓}([ϕ])‖_{op} ≤ ρ = K_{0} identically over all of ℂP^{ d−1} for every d ≥2.

For higher derivatives, H_{oﬀ}(X) = |e_{j}⟩⟨u|+|u⟩⟨e_{j}| (u ∈e^{⊥}_{j}) retains rank ≤2 and ‖H_{oﬀ}(X)‖_{op}=

\frac{1}{\sqrt{2}}‖X_{oﬀ}‖_{HS}≤ \frac{1}{\sqrt{2}}‖X‖_{HS} in every d ≥2, while the exact 𝔰𝔲(d) Casimir identity ∑^{d}_{c=1}^{2−1}[X_{c}, [X_{c}, A]] =

−2d(A −(tr A)/(d)I_{d}) gives inductively for every m ≥1:

$$
\sum_{c_1,\ldots,c_m=1}^{d^2-1}\big\|[X_{c_1},[\cdots,[X_{c_m},P_\phi]\cdots]]\big\|_{\mathrm{HS}}^2=(2d)^{m-1}\cdot2d\left\|P_\phi-\frac1d I_d\right\|_{\mathrm{HS}}^2=2(d-1)(2d)^{m-1}.
$$

Therefore ‖DD^{m}C_{j}^{∓}([ϕ])‖_{ℓ}2_{(op)} ≤ √2 sinh ξ√2(d −1)(2d)^{m−1} = K_{m} for all m ≥ 1. Similarly,

|⃗Dx_{j}|^{2}= 2x_{j}(1−x_{j}) ≤ (1)/(2) = d_{1}^{2}, and for m ≥2, 𝒟_{cm}· · · 𝒟_{c1}x_{j}= (−1)^{m}⟨[X_{cm}, [· · ·, [X_{c1}, P_{j}] · · · ]], P_{ϕ}−

<!-- Source PDF page 154 -->

(1)/(d)I_{d}⟩_{HS} yields by Cauchy–Schwarz |⃗D^{m}x_{j}|^{2}≤(1−(1)/(d))·2(d−1)(2d)^{m−1}= 4(d−1)^{2}(2d)^{m−2}= d^{2}_{m} everywhere on ℂP^{d−1}.

Now expand 𝒟_{ar} · · · 𝒟_{a1}(f∘ϕ_{j}) by repeated product and chain rules into its r! terms: each term has r contracted factors (𝒟_{It}C_{j}^{−})_{at,ct}(ϕ_{j}) (t = 1, . . . , r) applied to (𝒟_{bk}· · · 𝒟_{b1}f)(ϕ_{j}), where every derivative index in I_{t} belongs to {c_{s} : s > t} and {I_{1}, . . . , I_{r}, {b_{1}, . . . , b_{k}}} partitions {c_{1}, . . . , c_{r}}. Summing the squared modulus backwards t = r, r−1, . . . , 1, at step t both a_{t} and every index in I_{t} appear exclusively in (𝒟_{It}C_{j}^{−})_{at,ct}, so submultiplicativity first sums over a_{t} (producing ‖𝒟_{It}C_{j}^{−}‖_{op}^{2}) and then sums over I_{t} (bounded by K_{|}^{2}_{It|}), leaving c_{t} uncontracted

for earlier steps; after t=1, summing over (b_{1}, . . . , b_{k}) yields |DD^{k}f(ϕ_{j})|^{2}. Taking square roots

and applying (8.178) gives ‖J_{ϕ}^{1}_{j}^{/2}|⃗D^{r}(f∘ϕ_{j})|‖_{L}2_{(µ)} ≤ Γ_{r}‖(−∆_{Cas})^{d/2}f‖_{L}2 (and identically for g ∘ψ_{j}). Applying the d-th-order Leibniz rule, pointwise Cauchy–Schwarz over j on the k=0 term (changing variables u = ϕ_{j}(ψ) with W_{j} dµ(ψ) = p_{j}(u) dµ(u) for 𝒫^{∗}, and u = ψ_{j}(ψ) with p_{j} dµ(ψ) = W_{j}(u) dµ(u) for 𝒫), and the Faà di Bruno bounds D_{k}W (1 ≤ k ≤ d, using

(1 −sx_{j})^{−(d+1+m)}J_{ϕ}^{−}_{j}^{1/2} = ρ(1 −sx_{j})^{−(d/2+1+m)} ≤ ρ^{d+3+2m}) proves (8.179). Finally, as c ↓

0, ρ = 1+O_{d}(c), sh = O_{d}(c), Γ_{d} = 1+O_{d}(c), W_{sum}^{(d)} = 1+O_{d}(c^{2}), D_{k}W = O_{d}(c), and ‖(−∆_{Cas})^{d/2}W‖_{L}2 = O_{d}(c^{2}) (since the O(c) component ∝∑_{j}(x_{j}−(1)/(d)) = 0 cancels identically), proving (8.180) via the Neumann series and (8.178).

(c) Diagonalizing H̃ = diag(1, −̃b_{1}, . . . , −̃b_{d−1}) with c_{i}:= 1 + ̃b_{i}> 1 and r_{i}:= q_{s}/c_{i}∈(0, q_{s}), the support simplex S := {∑^{d}_{i=1}^{−1}x_{i}/r_{i} ≤ 1} ⊂ ∆_{d−1} has Haar volume µ(S) = ∏^{d}_{i=1}^{−1}r_{i} = q_{s}^{d−1}/∏^{d}_{i=1}^{−1}c_{i} and exact integral

```text
∫ (d∏−1 ) ∫ ( ∑d−1 )_{d}
g ̃_{H} dµ = (d −1)! r_{i} q_{s}^{d} 1 − u_{i} du
^{ℂPd−1} i=1^{∆std}d−1 i=1
_{q}2d−1
= ((d −1)! d!)/((2d −1)!)(s)/(∏d−1) = (d! d!)/((2d −1)!)q_{s}^{2d−1}I_{Haar}( H̃).
i=1^{ci}
```

Since ∇f ≠0 on {f =0} (f([ϕ])= ⟨H̃_{0}, P_{ϕ}⟩_{HS}+ const with H̃_{0} :=H̃ −(trH̃)/(d)I_{d}), g ̃_{H} =f_{+}^{d} ∈ C^{d−1,1}(ℂP^{d−1}) ⊂H^{d}(ℂP^{d−1}). For every m ≥1, ‖H̃_{0}‖^{2}_{HS}≤1 + ∑_{i}̃b^{2}_{i} < (1 +(1)/(τ∗))^{2} and the 𝔰𝔲(d) Casimir identity give pointwise on S:

```text
|DD^{m}f([ϕ])| ≤‖H̃_{0}‖_{HS}√2(d −1)(2d)^{m−1} < (1 +(1)/(τ_{∗}))(2d)^{m/2}.
```

Applying Faà di Bruno to 𝒟_{a1} · · · 𝒟_{ad}(f^{d}) over all set partitions π= {B_{1}, . . . , B_{k}} of {1, . . . , d} (∑_{t}^{k}_{=1}|B_{t}| = d), noting 0 ≤ f ≤ q_{s} < 1 < 1+ (1)/(τ∗), and using the Stirling-number identity

∑_{k}^{d}_{=1}S(d, k)(d!)/((d−k)!) = d^{d} yields pointwise on S:

```text
∑d ( )_{d} ( )_{d}
|⃗D^{d}(f^{d})| ≤ S(d, k)(d!)/((d −k)!) 1 +(1)/(τ_{∗}) (2d)^{d/2} = (2d^{3})^{d/2} 1 +(1)/(τ_{∗}) .
k=1
```

Squaring, integrating over S (µ(S) = q_{s}^{d−1}/∏_{i}c_{i}), dividing by ∫g ̃_{H} dµ, and applying AM–GM ∏^{d}_{i=1}^{−1}c_{i} ≤ (1 + (1)/((d−1)τ∗))^{d−1} proves (8.181). The noiseless passive Ω_{d}(ε^{d−1}) conclusion follows identically to Lemma 8.39(d) by applying (8.181) to the isotropic cap bump H_{iso}(ψ_{0}, r) and Theorem 8.29(c)(i) for exterior-square purification.

Assembling Lemmas 8.43–8.45 yields our general-d sharp passive theorem, closing the passive coherent Lüders pooled weight-exponent bracket completely to [d −1, d −1] at linear control noise in every fixed finite dimension d ≥2.

<!-- Source PDF page 155 -->

Theorem 8.46 (Arbitrary-Dimension (d ≥2) Sharp Passive Theorem at Linear Control Noise: Optimal Ω_{d}(ε^{d−1}) Pooled Weight and Θ_{d}(ε) Tolerance). Fix any integer dimension d ≥2, any symmetric finite unitary control alphabet 𝒰⊂SU(d) (A = |𝒰| ≥2, p_{u}= (1−q)/(A)) with spectral gap

‖T_{𝒰}|_{L}2_{0(ℂP} d−1_{)}‖≤λ_{S} <1 (explicitly 𝒰^{(d)} of Lemma 8.43 with A_{d} =6d(d −1) and λ_{S} =λ^{(}_{S}^{d)}),

and fixed readout weight q∈(0, 1) and blur η∈(0, 1) in the joint H^{d}(ℂP^{d−1}) Sobolev-contractive and transverse-contractive regime:

(i) κ_{d}< 1, κ^{∗}_{d}< 1, and c_{0}> 0 in Lemma 8.45(b) (C_{∞}:= 2 −c_{0});

(ii) a smooth transverse section W and τ_{∗}∈(0, 1) satisfying w_{min}≥((d−1)/(d)+ τ_{∗})w_{max}, w_{min}>

(d−1)/(d)ρ^{2}τ_{∗}w_{max}, and combined contraction factor θ∈(0, 1) in (8.173).

By Lemmas 8.44(c) and 8.45(b), both conditions (i)–(ii) hold unconditionally for every fixed d≥2, every gap alphabet 𝒰 ⊂SU(d), every fixed q∈(0, 1), and all sufficiently small readout strength c = 1 −η> 0. Hold 𝒰, η, and branch weights p_{u}, q strictly fixed as ε ↓0.

(a) Uniform passive Ω_{d}(ε^{d−1}) pooled weight at linear noise p ≤ c_{p}ε: Set c_{V} := w_{min} −

(d−1)/(d)w_{max}τ_{∗}> 0, θ_{pur}:= 1 −q(1 −√1 −c^{2}), and define the fixed ε-independent base depth

T_{0}:= T_{1}^{(0)}+ T_{2}^{(0)} and positive constants

```text
⌈ ( (d) )⌉_{ (0)}
T_{1}^{(0)} := (log 20 C_{Sob}R_{d}(τ_{∗},(1)/(10))/c_{0})/(log(1/κ^{∗})) , δ_{2}^{(0)} := (τ_{∗})/(20)ρ^{−2T1} ,
d
⌈ (0) ( √ )⌉
T_{2}^{(0)} := ((1)/(2)log(1/δ_{2} ) + log 10 d^{2}(d −1)/2)/(log(1/θ_{pur})) ,
( )d+1 ( )_{κ}(d)
κ^{(}_{0}^{d)} := (10d −1)/(10d)(d! d!)/((2d −1)!) (9)/(10) 1 −δ_{2}^{(0)} c_{0}, α := (0)/(2C_{∞}),
_{κ}^{(d)}_{(d −1)}d−1_{τ} d ( )
p^{(}_{max}^{d)}_{,0} := (0 ∗)/(( )_{d−1}), C := (α(1 −q)C_{∞} 1 + (d −1)τ_{∗})/(d(1 −θ)c_{V}),
4d T_{0} 1 + (d −1)τ_{∗}
{_{2p}(d) }
A := (αC_{∞}τ_{∗})/(dc_{V}), c_{p,τ} := (αc_{0})/(4d(d −1)Cw_{max}), ε_{0} := min (2(d −1)τ_{∗})/(1 + (d −1)τ_{∗}),_{c}^{max}_{p,τ}^{,0} ,
c_{p} := (^{c}p,τ)/(2(1 + dε_{0})), c_{W} := (αc_{0})/(2^{d}(1 + dε_{0})^{d−1}) , K_{depth} := (8d(d −1)Aw_{max}(1 + dε_{0}))/(αc_{0}),
(8.182)
```

together with the candidate-independent tree depth

```text
T(ε) := T_{0} + N(ε), N(ε) := ⌈(log(K_{depth}/ε))/(log(1/θ))⌉ = O_{d,q,η,𝒰}(log(1/ε)). (8.183)
```

Then for every 0 < ε ≤ ε_{0}, every per-control depolarization 0 ≤ p ≤ c_{p}ε, and every trace-one Hermitian σ∈𝒮_{−}(ε) (with ground eigenvector |ψ⟩), accepting the leaf subset

```text
S(σ) := {w∈ℬ^{T(ε)} : δ( ̂E_{w}^{(p,η,0)},[ψ])< (ε)/(2(1 + dε))}
```

of the unmodified full passive tree ℬ^{T(ε)} satisfies simultaneously

```text
tr(E_{S}^{(p,η,}_{(σ)}^{0)}) ≥ c_{W}ε^{d−1}, tr(σÊ_{S}^{(p,η,}_{(σ)}^{0)}) ≤−(1)/(2)ε (8.184)
```

(with every individual accepted leaf obeying tr(σÊ_{w}^{(p,η,0)}) < −(1)/(2)ε).

<!-- Source PDF page 156 -->

(b) Closure of the arbitrary-dimension passive critical-exponent bracket and simultaneous

double separation: In every fixed finite dimension d ≥ 2 and for every optimal budget W_{min}= c^{′}ε^{d−1} with 0 < c^{′}≤c_{W} , one fixed unmodified passive coherent Lüders instrument attains

```text
p^{pool}_{crit}^{,unif}(ε; η, 0, c^{′}ε^{d−1}) = Θ_{d}(ε) (ε ↓0), (8.185)
```

closing the passive coherent Lüders pooled weight-exponent bracket completely to [d−1, d−1] at linear control noise and matching Theorem 8.27(b)’s universal O_{d}(ε^{d−1}) ceiling to the exact exponent in every dimension d ≥ 2. On the exact same fixed instrument, passive classical confusion (λ = 1), every fixed partial dephasing λ ∈(0, 1], and sharp readout (η= 0) fail both the weight exponent (excluded below s^{early}_{pool,low}= (d −1)(1 +(log(1/(1−q)))/(log Λ_{ctrl})) > d −1 even at p = 0) and the noise scale (capped at O_{d}(ε/ log(1/ε)) for every W_{min}> 0).

Proof. (a) Fix 0<ε≤ε_{0} and 0≤p≤c_{p}ε, and set τ(ε):= (ε)/(2(1+dε)) and

$$
H_{\mathrm{iso}}(\psi,\tau):=|\psi\rangle\langle\psi|-(1-\tau)I_d.
$$

Step 1 (Uniform anisotropic base bound at fixed depth T_{0} on ℋ_{1}^{+}(d) \ Ω_{τ}^{(d}_{∗}^{)}). Given H ∈

ℋ_{1}^{+}(d)\Ω_{τ}^{(d}_{∗}^{)}, normalize H̃ = H/a to eigenvalues 1, −̃b_{1}, . . . , −̃b_{d−1} with ∑^{d}_{i=1}^{−1}̃b_{i} < 1/τ_{∗},

and apply Lemma 8.45(c) at shift s_{b} = (1)/(10) (q_{s} = (9)/(10)). By our choice of T_{1}^{(0)} in (8.182),

$$
\begin{aligned}
&2C_{\mathrm{Sob}}^{(d)}(\kappa_d^*)^{T_1^{(0)}}R_d(\tau_*,\tfrac1{10})\le\tfrac1{10}c_0,\quad\text{so }
(\mathcal P^{T_1^{(0)}}g_{\widetilde H})(x)\ge\tfrac9{10}c_0\int g_{\widetilde H}\,d\mu
=\frac{d!\,d!}{(2d-1)!}\left(\tfrac9{10}\right)^{2d}c_0 I_{\mathrm{Haar}}(\widetilde H)
\text{ for every }x\in\mathbb CP^{d-1}.\\
&\text{By Theorem 8.29(c)(i) and our choice of }T_2^{(0)},\ \text{the purified set }\mathcal G_2^{(0)}
:=\{w_2\in\mathcal B^{T_2^{(0)}}:1-\lambda_{\max}(\widehat E_{w_2}^{(0)})\le\delta_2^{(0)}\}
\ \text{obeys}\\
&\sum_{w_2\notin\mathcal G_2^{(0)}}\operatorname{tr}E_{w_2}^{(0)}
\le\sqrt{\frac{d^2(d-1)}{2\delta_2^{(0)}}}\theta_{\mathrm{pur}}^{T_2^{(0)}}\le\tfrac1{10},
\qquad\text{hence }\sum_{w_2\in\mathcal G_2^{(0)}}\operatorname{tr}E_{w_2}^{(0)}\ge\frac{10d-1}{10}.\\
&\text{For every }w_2\in\mathcal G_2^{(0)}\text{ and }w_1\in\mathcal B^{T_1^{(0)}},
\quad\widetilde H\ge-\tfrac1{\tau_*}I_d,\quad
\|K_{w_1}\|_{\mathrm{op}}^2/\|v_1\|^2\le\rho^{2T_1^{(0)}},\quad
\text{and }\delta_2^{(0)}\le\tfrac{\tau_*}{20}<\tfrac12\text{ yield}\\
&\frac{\operatorname{tr}(\widetilde H E_{w_1w_2}^{(0)})}{(1-\delta_{w_2})\operatorname{tr}(E_{w_2}^{(0)})\|v_1\|^2}
\ge\langle\widehat v_1|(\widetilde H-\tfrac1{10}I_d)|\widehat v_1\rangle,\quad
\text{and }y_+\ge(\tfrac{10}{9})^{d-1}y_+^d\text{ on}
\end{aligned}
$$

[0,(9)/(10)] gives upon summing and dividing by d:

$$
F_{T_0}^{(0)}(\widetilde H)\ge\frac{1-\delta_2^{(0)}}{d}\left(\frac{10}{9}\right)^{d-1}\frac{10d-1}{10}\frac{d!\,d!}{(2d-1)!}\left(\frac9{10}\right)^{2d}c_0I_{\mathrm{Haar}}(\widetilde H)=\kappa_0^{(d)}I_{\mathrm{Haar}}(\widetilde H).
$$

By AM–GM, $\prod_{i=1}^{d-1}(1+\tilde b_i)\le\left(1+\frac1{(d-1)\tau_*}\right)^{d-1}$, so $I_{\mathrm{Haar}}(\widetilde H)\ge\frac{(d-1)^{d-1}\tau_*^{d-1}}{d(1+(d-1)\tau_*)^{d-1}}$ . Since ‖H̃‖_{op}≤ (1)/(τ∗)

and p ≤c_{p}ε ≤ (1)/(2)c_{p,τ}ε_{0}≤p_{max}^{(d)}_{,0}, Lemma 8.40(a) yields $2T_0p\|\widetilde H\|_{\mathrm{op}}\le\frac{2T_0p^{(d)}_{\max,0}}{\tau_*}\le\frac12\kappa_0^{(d)}I_{\mathrm{Haar}}(\widetilde H)$,

hence F_{T}^{(p}_{0}^{)}(H) ≥ (1)/(2)κ_{0}^{(d)}I_{Haar}(H) ≥αU_{0}(H) for all H∈ℋ_{1}^{+}(d) \ Ω_{τ}^{(d}_{∗}^{)}.

Step 2 (Monotone anisotropic matrix-field sub-solution induction on 𝒟_{∗}^{(d)}). Define Φ_{n}(H) := [αU_{0}(H) −(Cp + Aθ^{n})V_{W} (H)]_{+} on 𝒟_{∗}^{(d)} =Ω_{ρ}^{(d}_{2}^{)}_{τ∗}∪Herm_{≤0}(ℂ^{d}). For n=0: on Herm_{≤0}(ℂ^{d}),

Φ_{0}= 0 ≤F_{T}^{(p}_{0}^{)}; on Ω^{(}_{ρ}^{d}_{2}^{)}_{τ∗}\Ω_{τ}^{(d}_{∗}^{)}, V_{W} > 0 gives F^{ (}_{T}^{p}_{0}^{)}≥αU_{0}≥Φ_{0}; on Ω^{(}_{τ}^{d}_{∗}^{)}, αU_{0}(H) ≤ (αC∞)/(d)a ∏ r_{i}≤

(αC∞τ∗)/(d)B∏r_{i} ≤ AV_{W} (H), so Φ_{0} = 0 ≤ F_{T}^{(p}_{0}^{)}. For n → n+1: the cases Herm_{≤0}(ℂ^{d}) and

Ω_{ρ}^{(d}_{2}^{)}_{τ∗}\Ω_{τ}^{(d}_{∗}^{)} follow immediately by depth monotonicity and Step 1, while on Ω^{(}_{τ}^{d}_{∗}^{)} Lemma 8.44(b)

ensures every child lies in 𝒟_{∗}^{(d)} and yields

```text
F_{T}^{(p}_{0}^{)}_{+n+1}(H) ≥ α(ℒ_{p}U_{0})(H) −(Cp + Aθ^{n})(ℒ_{p}V_{W} )(H)
≥ αU_{0}(H) −C(1 −θ)p V_{W} (H) −(Cp + Aθ^{n})θV_{W} (H)
= αU_{0}(H) −(Cp + Aθ^{n+1})V_{W} (H),
```

proving F_{T}^{(p}_{0}^{)}_{+n}≥Φ_{n} on 𝒟_{∗}^{(d)} for all n ≥0.

Step 3 (Uniform pooled weight Ω_{d}(ε^{d−1}) and −(1)/(2)ε margin). At τ = τ(ε) = (ε)/(2(1+dε)), ε ≤ε_{0}≤

(2(d−1)τ∗)/(1+(d−1)τ∗) ensures H_{iso}(ψ, τ) ∈ Ω_{τ}^{(d}_{∗}^{)}, with U_{0}(H_{iso}) ≥ (c_{0})/(d)τ^{ d} and V_{W} (H_{iso}) ≤ (d −1)w_{max}(1 −

<!-- Source PDF page 157 -->

τ)τ^{d−1}≤(d −1)w_{max}τ^{d−1}. At n = N(ε), our definitions in (8.182)–(8.183) give CpV_{W} (H_{iso}) ≤ (αc_{0})/(4d)τ^{ d} and Aθ^{N(ε)}V_{W} (H_{iso}) ≤ (αc_{0})/(4d)τ^{ d}, whence F^{ (}_{T}^{p}_{(}^{)}_{ε)}(H_{iso}(ψ, τ)) ≥ (αc_{0})/(2d)τ^{ d}. Every accepted leaf w∈

S(σ) satisfies tr(σÊ_{w}^{(p,η,0)}) < −ε+(1+dε)τ(ε) = −(1)/(2)ε (by Lemma 8.22(c)), while (τ)/(d)tr(E_{S}^{(p,η,}_{(σ)}^{0)}) ≥

F_{T}^{(p}_{(}^{)}_{ε)}(H_{iso}(ψ, τ)) ≥ (αc_{0})/(2d)τ^{ d} yields

```text
tr(E_{S}^{(p,η,}_{(σ)}^{0)}) ≥ (αc_{0})/(2)τ^{ d−1} = (αc_{0})/(2^{d}(1 + dε)^{d−1})ε^{d−1} ≥ c_{W}ε^{d−1},
```

proving (8.184). Part (b) follows directly by combining (a) with Theorems 8.27(b), 8.29(a), and 8.31(a).

Applying Theorem 8.46 and Lemma 8.44(d)(ii) in dimension d=4 to the explicit 72-gate symmetric SU(4) alphabet 𝒰^{(4)} yields two completely explicit, zero-hidden-constant, zero-box 50-digit outward-rounded interval certifications (plus an independent d=5 zero-box contraction check, exact depth-2 full-tree Schrödinger replays, 24-case adversarial d = 4 anisotropic V_{W} stress tests, non-coordinate random SU(4) ℋ_{2,2} solver checks, and large-N passive d=4 trajectories).

Corollary 8.47 (Independent Dimension-Four (d=4) Zero-Box 𝒰^{(4)} Sharp Passive Certifications and Adversarial Verification). Consider the unmodified passive coherent Lüders two-qubit (d = 4) instrument ℐ_{p,η,}^{𝒰(4)}_{0} on M_{4}(ℂ) built from the explicit 72-gate symmetric SU(4) signed-LPS

alphabet 𝒰^{(4)} of Lemma 8.43 (A_{4}= 72, B_{4}= 76, λ^{(4)}_{S} = (39+5√5)/(54), λ_{vec}^{(4)} = (37)/(45), p_{u}= (1−q)/(72), canonical control growth Λ_{ctrl} ≤71). All bounds below are certified in 50-digit outward-rounded interval arithmetic (mpmath.iv) using the zero-box separable + Popoviciu enclosure of Lemma 8.44(d)(ii), with every dependent constant propagated directly from the published outward-rounded (c_{0}, θ) cer-tificates and checked end-to-end on the printed decimals in verify_13 [13.1]–[13.3] (Table 16):

(a) Zero-hidden-constant certification at (q = (1)/(20), η = (999)/(1000)): Lemma 8.45(b) certifies κ_{4} ≤

0.944080, κ_{4}^{∗}≤0.936434, and c_{0}≥0.999745. Taking W = S_{0}+(2,923)/(250,000,000)S_{1}+(4,697)/(1,000,000,000)S_{2}

and τ_{∗}= (1)/(5,000), the zero-box separable + Popoviciu enclosure (0 Weyl boxes) certifies θ_{V} ≤ 0.9999999838, θ_{V,min}≥0.9999999565, and M_{oﬀ}≤4.0546×10^{−7}, giving raw combined factor θ≤0.9999999952599 ≤0.9999999953 < 1 and log(1/θ) ≥4.70000×10^{−9}. Theorem 8.46(a) therefore certifies with zero hidden constants that for every 0<ε≤ε_{0}:=1.8794 × 10^{−15}, every 0 ≤p ≤c_{p}ε with c_{p}:= 2.0587 × 10^{−10}, and every σ∈𝒮_{−}(ε), the unmodified passive

tree ℬ^{T(ε)} at candidate-independent depth T(ε) = 458,171,622+⌈(log(0.004804/ε))/(4.70000×10^{−9})⌉ (T_{1}^{(0)}= 904,

T_{2}^{(0)}= 458,170,718) admits S(σ) ⊆ℬ^{T(ε)} satisfying

```text
tr(E_{S}^{(p,}_{(σ}^{999}_{)}^{/1000,0)}) ≥ 0.002054 ε^{3}, tr(σÊ_{S}^{(p,}_{(σ}^{999}_{)}^{/1000,0)}) ≤−(1)/(2)ε,
```

while on the exact same (q = (1)/(20), η = (999)/(1000)) 𝒰^{(4)} instrument, passive classical confusion

(λ = 1) and sharp readout (η= 0) are excluded below exponent s^{early}_{pool,low}≥3(1+(log(20/19))/(log 71)) ≥ 3.0360 > 3 even at p = 0 and capped at O(ε/ log(1/ε)) for every W_{min}> 0.

(b) Zero-hidden-constant certification at (q = (1)/(50), η = (999)/(1000)): Lemma 8.45(b) certifies κ_{4} ≤

0.935192, κ_{4}^{∗}≤0.932133, and c_{0}≥0.999912. Taking W = S_{0}+(4,539)/(1,000,000,000)S_{1}+(1,823)/(1,000,000,000)S_{2}

and τ_{∗} = (1)/(5,000) (0 Weyl boxes) certifies θ_{V} ≤ 0.9999999928, θ_{V,min} ≥ 0.9999999827, M_{oﬀ}≤1.6213×10^{−7}, raw θ≤0.9999999973501 ≤0.9999999974, and log(1/θ) ≥2.60000× 10^{−9}. Theorem 8.46(a) certifies for every 0 < ε ≤ ε_{0} := 1.4162×10^{−15}, every 0 ≤ p ≤ 1.1044×10^{−10}ε, and every σ ∈𝒮_{−}(ε) at candidate-independent depth

$$
\begin{gathered}T(\varepsilon)=1{,}133{,}639{,}424+\left\lceil\frac{\log(0.004802/\varepsilon)}{2.60000\times10^{-9}}\right\rceil\quad(T_1^{(0)}=845,\ T_2^{(0)}=1{,}133{,}638{,}579)\colon\\ \operatorname{tr}\big(E_{S(\sigma)}^{(p,999/1000,0)}\big)\ge0.002055\,\varepsilon^3,\qquad\operatorname{tr}\big(\sigma\widehat E_{S(\sigma)}^{(p,999/1000,0)}\big)\le-\frac12\varepsilon\end{gathered}
$$

<!-- Source PDF page 158 -->

(against passive classical-confusion / sharp-readout exclusion s^{early}_{pool,low} ≥ 3.0142 > 3).

In dimension d = 5 on the 120-gate alphabet 𝒰^{(5)}, the exact same zero-box 50-digit enclosure at (q = (1)/(20), η = (1,999)/(2,000), τ_{∗} = (1)/(50,000)) independently certifies strict contraction θ≤0.99999999927 < 1 and M_{oﬀ}≤1.5798 × 10^{−7} (0 Weyl boxes).

(c) Exact d = 4 depth-2 full-tree replay, 24-case adversarial all-anisotropy V_{W} stress tests,

non-coordinate ℋ_{2,2} solver check, and large-N passive d = 4 trajectories: Exhaustive enumeration of ℬ^{2} on 𝒰^{(4)} (76^{2} = 5,776 leaves at q = (1)/(4), η = (3)/(20), p = (1)/(50)) confirms

∑ E_{w}^{(p)} = I_{4} to 7.83 × 10^{−14}, strictly positive F_{2}^{(p)}(H) ≥ 1.8219 × 10^{−3} across isotropic and anisotropic tests with recursion residual ≤2.08 × 10^{−17}, and 6/6 pooled depth-2 detecting events matching independent Schrödinger forward propagation to ≤ 1.33 × 10^{−15}. Across 24 adversarial anisotropic d = 4 tests H ∈ Ω^{(4)}_{τ∗} (spanning computational basis, edge, Hadamard uniform, and 3 random frames; 12 extreme-anisotropy cases with b_{1}/b_{3} ≤ 10^{−3}; and 6 cases where controls render Φ̃^{(}_{u}^{p)}(H) ≤ 0), deterministic 8,000-node 3-simplex Gauss–Legendre + 3-torus phase quadrature confirms exact intertwining |(ℒ_{0}V_{W} )(H)−V_{𝒬matW} (H)|/V_{W} (H) ≤ 2.96×10^{−12}, 0 violations of depolarization monotonicity or one-step control loss (max loss/bound = 0.9808), and strict contraction max(ℒ_{p}V_{W} )/V_{W} = 0.964824484 ≤ 0.999999996. On an arbitrary non-coordinate-aligned 6-gate symmetric SU(4) alphabet (λ_{2} = 0.7331), solving (I −T_{𝒰}^{(2)})K = M^{˚}_{0} in Herm_{0}(Sym^{2}(ℂ^{4})) yields pointwise cancellation residual ≤3.64×10^{−14} and transverse drift eigenvalues strictly in [−0.8529, −0.7683] qc^{2} across 50 random rays (matching −(4)/(5)qc^{2} = −0.8 qc^{2}). Finally, large-N trace-weighted passive d = 4 trajectories on 𝒰^{(4)} at (q = 0.08, η = (1)/(2), p = 10^{−3}ε) confirm Ω(ε^{3}) survival far beyond the certified perturbative window: at (ε, T, N) = (0.16, 300, 100k) and (0.12, 350, 150k), 𝔼[1 −λ_{max}]/p remains O(1) (55.60→51.24) while all 18 tested target rays (basis, edge, uniform, and 15 random non-basis directions) attain tr E_{S(σ)}/ε^{3}∈[0.010, 4.189] (ε = 0.16) and [0.031, 6.898] (ε = 0.12) with normalized margins ≤−0.851ε (canonical), ≤−0.837ε (anisotropic non-canonical), and ≤−9.343ε (λ_{min}= −10ε; verify_13 [13.1]–[13.3]).
