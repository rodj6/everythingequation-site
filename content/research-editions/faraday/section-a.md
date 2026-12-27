<!-- Source PDF page 34 -->

## A Self-contained proofs of Scheme C foundations and the Family B domain extension

The Scheme C free cohomology, null-calibration readout, and covariant line-ordered vertex originate in the parent Bridge working manuscript [27] (A Calibrated Spectral Carrier between the Einstein and Quantum

Source Lifts, edition 0.22, Parts I–XXI, 13 November 2026: Theorems 81–82 in Part XIV and Theorem 101 in Part XVII; with Theorems 102 and 132 recorded below strictly as non-premise context). Because edition 0.22 of [27] is an unpublished working manuscript without a stable public DOI, this appendix provides complete, self-contained statements and proofs of every active Scheme C result used by Theorem 8 (Theorems A.1–A.3), together with the wavepacket domain-extension lemma proving rigorously how Theorem A.3 extends from the smooth core 𝒟_{core} to the C_{c}^{2}∩H^{3} Family B packets (Lemma A.4). (For cross-checking against [27], which sets ℏ=1, α^{′}=1/(2π), ς =√α^{′}/2=1/(2√π), and dimensionless k_{Bridge}=ςk, translating to our α^{′}-explicit conventions replaces (1)/(4π)→→(α^{′})/(2) and δ(Q^{2}) = −π𝔖_{Bridge}→→−(1)/(2)𝔖 in α^{′}= 1 units.)

## A.1 Free Scheme C no-ghost theorem and unitary null-calibration readout

Work on the free boosted critical cylinder (c_{mat}=4 + 12Q^{2}_{eﬀ} =26, Q_{eﬀ} =√11/6>0, n=2 fibre fields) with real zero-mode momentum k^{a} =(k_{̂1}, k_{̂2}, k_{+}, k_{×}), η=diag(+1, −1, +1, +1), α_{0}^{a} =α̃_{0}^{a} =√α^{′}/2 η^{ab}p_{b}, [α_{r}^{a}, α_{s}^{b}] = rη^{ab}δ_{r+s,0}, and Hermitian Virasoro modes

```text
L^{(0)}_{m} =(1)/(2)∑:α_{m−j}· α_{j}: + iQ_{eﬀ}m α_{m}^{̂1} +(1)/(2)Q^{2}_{eﬀ}δ_{m,0}, (L^{(0)}_{m})^{†}= L^{(0)}_{−m}. (A.1)
j∈ℤ
```

Define null base oscillators u_{m}:=\frac{1}{\sqrt{2}}(α_{m}^{̂1} + α_{m}^{̂2}) and v_{m}:=\frac{1}{\sqrt{2}}(α_{m}^{̂1} −α_{m}^{̂2}) obeying [u_{m}, u_{m}′] = [v_{m}, v_{m}′] = 0

and [u_{m}, v_{m}′] = mδ_{m+m}′_{,0}. On positive-frequency plane waves e^{i(k̂1q̂1−k̂2q̂2+k⊥·q⊥)} (p^{̂2}= +k_{̂2}), the null zero modes are u_{0} = √α^{′}/2 k_{u} and v_{0} = √α^{′}/2 k_{v} with k_{u} := \frac{1}{\sqrt{2}}(k_{̂1}+ k_{̂2}) and k_{v} := \frac{1}{\sqrt{2}}(k_{̂1}−k_{̂2}). On the

relative ghost complex (b_{0}= ̃b_{0}= 0) at fixed momentum and chiral level N, the chiral relative BRST charge is Q̂_{0}=∑_{m≠0}c_{−m}L^{(0)}_{m} −(1)/(2)∑_{m,m}′_{≠0, m+m}′_{≠0}(m −m^{′}):c_{−m}c_{−m}′b_{m+m}′:, obeying Q̂^{2}_{0}=0 on the mass shell

L^{(0)}_{0} + L_{0}^{gh}= 1 since c_{mat}= 26.

Theorem A.1 (Free Scheme C cohomology and contracting homotopy; Bridge Theorem 81 of [27]). Let 0 ≤n < 24, Q_{eﬀ}^{2} = (24 −n)/12 (here n = 2, Q^{2}_{eﬀ}= 11/6), and let k ∈ℝ^{n+1} be real.

(1) Cohomology and absence of exceptional momenta. On the mass shell (α^{′})/(2)(k_{̂1}^{2}−k_{̂2}^{2}+k_{⊥}^{2})+(1)/(2)Q^{2}_{eﬀ}+N= 1,

H^{p}( Q̂_{0}) = 0 for all p ≠ 0 and H^{0}( Q̂_{0})^{∼}= ℱ_{⊥}^{(N)}, with zero exceptional real momenta.

(2) Explicit contracting homotopy and physical representatives. Set κ_{m}:=(√α^{′}/2 (k_{u} + iQ_{eﬀ}m/√α^{′}))^{−1}

(m≠0), K_{hom}:=∑_{m≠0}κ_{m}u_{−m}b_{m}, Q^{deg 0}_{0} :=∑_{m≠0}κ_{m}^{−1}c_{−m}v_{m}, and let N̂ :={Q^{deg 0}_{0} , K_{hom}} be the gravitational-plus-ghost level operator (N̂^{−1}:=0 on kerN̂). Then K_{hom}^{†} =K_{hom}, K_{hom}^{2} =0, and for every ψ∈ℱ_{⊥}^{(N)} the terminating sum

```text
∑N ( ( ))_{j}
D_{+}(k)ψ:= −N̂^{−1}K_{hom} ̂Q_{0} −Q^{deg 0}_{0} ψ (A.2)
j=0
```

is Q̂_{0}-closed, ghost-free, contains no v-oscillators (u_{m}D_{+}ψ = 0 for m > 0), and satisfies (L^{(0)}_{m} − δ_{m0})D_{+}ψ= 0 for all m ≥0. At level N= 1 (both chiralities), (A.2) yields (3.2) identically.

(3) Positivity and Klein–Gordon direct integral. ⟨D_{+}(k)ψ|D_{+}(k)ψ^{′}⟩=⟨ψ|ψ^{′}⟩, so the induced cohomology

form is positive definite and D_{+}(k) is an isometric isomorphism. Including both chiralities yields the positive-definite Klein–Gordon direct integral over the two frequency sheets k_{̂2} =±ω_{N}(k) (ω_{N}(k)^{2} = k_{̂1}^{2}+ k_{⊥}^{2} + (2N+ Q_{eﬀ}^{2} −2)/α^{′}) with invariant measure d^{3}k/(2ω_{N}(k)).

<!-- Source PDF page 35 -->

Proof. Assign filtration degree +1 to (u_{m}, c_{m}), −1 to (v_{m}, b_{m}) (m≠0), and 0 to transverse fibre oscillators. Then Q̂_{0} =Q^{deg 0}_{0} + Q^{deg 1}_{0} + Q^{deg 2}_{0} with (Q^{deg 0}_{0} )^{2} =0, where the linear-dilaton term iQ_{eﬀ}mα_{m}^{̂1} = \frac{i}{\sqrt{2}}Q_{eﬀ}m(u_{m} + v_{m}) combines with u_{0}v_{m} to produce the exact coefficient κ^{−}_{m}^{1}=√α^{′}/2 (k_{u} + iQ_{eﬀ}m/√α^{′})

in Q^{deg 0}_{0}. Using {c_{−m}v_{m}, u_{−m}′b_{m}′} = δ_{mm}′(mc_{−m}b_{m} + u_{−m}v_{m}) gives

```text
{Q^{deg 0}_{0} , K_{hom}} =∑(mc_{−m}b_{m} + u_{−m}v_{m}) = ∑[m(c_{−m}b_{m} + b_{−m}c_{m}) + (u_{−m}v_{m} + v_{−m}u_{m})]=N,̂
m≠0 m>0
```

with normal-ordering constants cancelling mode by mode. Because k_{u}∈ℝ and Q_{eﬀ}> 0, κ_{m} is nonsingular for every real momentum and every m≠0, so H^{•}(Q^{deg 0}_{0} )=kerN̂ =ℱ_{⊥}^{(N)}⊗|0_{gh}⟩ concentrated in ghost number 0. On the finite-dimensional level-N space, the filtration spectral sequence collapses at E_{1}, proving (1) [30, 31]. Since κ̄_{−m} =κ_{m}, we have K_{hom}^{†} =K_{hom}; since u_{m} commute, b_{m} anticommute, and κ_{m}κ_{m}′ is symmetric, K_{hom}^{2} = 0; and [K_{hom},N̂] = 0. By the homological perturbation lemma with contracting homotopy h:=N̂^{−1}K_{hom}, Q̂_{0}D_{+} =D_{+}d_{eﬀ} where d_{eﬀ} raises ghost number on kerN̂ and hence vanishes identically. Each application of K_{hom}( Q̂_{0}−Q^{deg 0}_{0} ) lowers the fibre level by at least 1, removes the single c_{−m} ghost, and inserts u_{−m} without creating v or b, so (A.2) terminates in at most N terms, is ghost-free, and satisfies L^{(0)}_{m}D_{+}ψ =0 (m>0). At N =1, L^{(0)}_{1} α_{−}^{i}_{1}|0; k⟩=√α^{′}/2 k_{i}|0; k⟩ gives −κ_{1}√α^{′}/2 k_{i}u_{−1} = −(ki)/(ku+iQeff/√α^{′}) u_{−1}, reproducing (3.2). For (3), N̂^{ †}=N̂ implies ψ⊥Ran(K_{hom}), while ⟨K_{hom}x|K_{hom}y⟩=

⟨x|K_{hom}^{2} y⟩ = 0, yielding ⟨D_{+}ψ|D_{+}ψ^{′}⟩ = ⟨ψ|ψ^{′}⟩; combining chiralities with δ(L^{(0)}_{0} +L̃^{(0)}_{0} −2) yields the Klein–Gordon direct integral.

Theorem A.2 (Unitary null-calibration readout and transition unitary; Bridge Theorem 82 of [27]). Exchanging u↔v in Theorem A.1 yields the opposite isometric section D_{−}(k) (containing no u-oscillators) and unitary inverse readouts R_{±}(k) := D_{±}(k)^{−1} on H^{0}( Q̂_{0}). Then:

(1) D_{+}(k)ψ is the unique representative in its cohomology class satisfying u_{m}Ψ=0 (m>0), and A→→

R_{±}^{−1}AR_{±} is a ∗-homomorphism from level-preserving transverse operators onto physical observables.

(2) The calibration transition operator U_{k} := R_{−}(k)R_{+}(k)^{−1} is a unitary of ℱ_{⊥}^{(N)} lying in the algebra

generated by the transverse Virasoro modes L^{⊥}_{m}, acting as the identity on every transverse primary. At level N= 1 (chiral factor, with L^{⊥}_{1} =√α^{′}/2 k_{⊥}· α_{1}^{⊥}),

```text
U_{k}= 1 +(2 L^{⊥}_{−1}L^{⊥}_{1})/(−(α^{′})/(2)k^{2} −i√2 Q_{eﬀ}√α^{′}k_{̂2}), U_{k}(k_{⊥}· α_{−}^{⊥}_{1})|0; k⟩= e^{iθ(k)}(k_{⊥}· α_{−}^{⊥}_{1})|0; k⟩, (A.3)
⊥
```

with tan(θ(k))/(2)=(α^{′}k_{⊥}^{2})/(2√2 Qeff√α^{′}k̂2) (and U_{k}= 1 on polarizations orthogonal to k_{⊥}).

Proof. Uniqueness in (1) holds because the Krein radical of kerQ̂_{0} meets Ran(D_{+}) only at 0 and dimensions match; the ∗-homomorphism property is unitary conjugation. For (2), transverse oscillators enter Q̂_{0} solely through L^{⊥}_{m}, so D_{+}ψ= ∑_{a}P_{a}(u_{−})A_{a}ψ and D_{−}φ = ∑_{b}P^{ ′}_{b}(v_{−})B_{b}φ with A_{a}, B_{b} polynomials in L^{⊥}_{m} (m > 0); hence ⟨φ|U_{k}ψ⟩=⟨D_{−}φ|D_{+}ψ⟩=∑_{a,b}g_{ba}⟨φ|B_{b}^{†}A_{a}ψ⟩ lies in the transverse Virasoro algebra and reduces to ⟨φ|ψ⟩ on primaries. At level N= 1, D_{+}(e · α_{−}^{⊥}_{1}|0⟩) = (e · α_{−}^{⊥}_{1}−(k_{⊥}·e)/(ku+iQ_{eff}/√α^{′}) u_{−1})|0⟩ and D_{−}(e^{′} · α_{−}^{⊥}_{1}|0⟩) =

(e^{′}· α_{−}^{⊥}_{1}−(k_{⊥}·e^{′})/(kv+iQ_{eff}/√α^{′}) v_{−1})|0⟩. Since ⟨v_{−1}|u_{−1}⟩= 1, the mixed pairing contributes (k_{⊥}· e^{′})^{∗}(k_{⊥}· e)/[(k_{v}−

iQ_{eﬀ}/√α^{′})(k_{u} +iQ_{eﬀ}/√α^{′})]. On the mass shell k_{̂1}^{2}−k_{̂2}^{2}+k_{⊥}^{2}+2Q_{eﬀ}^{2} /α^{′}= 0, one has k_{v}k_{u} +Q^{2}_{eﬀ}/α^{′}= −(1)/(2)k_{⊥}^{2} and k_{v}−k_{u} = −√2 k_{̂2}, so the denominator equals −(1)/(2)k_{⊥}^{2} −i√2 Q_{eﬀ}k_{̂2}/√α^{′}; multiplying numerator and denominator by α^{′} yields (A.3) and tan(θ/2) identically.

## A.2 Covariant line-ordered first-order vertex on the smooth core

Set α^{′} = 1 in this subsection (restoring α^{′} by scaling ∂_{a} →→ √α^{′}∂_{a} and s^{a} = √2 Q^{a}, so s^{2} = 2Q^{2}). Let 𝒟_{core}:= 𝒮(ℝ_{q}^{3}) ⊗C^{∞}(ℝ_{t}) ⊗ℱ_{ﬁn} be the smooth packet core (3.3) and ℱ̂:= ∏_{NR,NL≥0}ℱ_{mat}^{(NR,NL)}⊗ℱ_{gh}. On 𝒟_{core}, every polynomial-coefficient differential operator in (q^{a}, p_{b}) combined with normal-ordered oscillators

<!-- Source PDF page 36 -->

maps 𝒟_{core} into 𝒮(ℝ^{3}_{q}) ⊗C^{∞}(ℝ_{t}) ⊗ℱ̂, and any composition L^{(0)}_{m}L^{(2)}_{n} or L^{(2)}_{n} L^{(0)}_{m} projected onto a fixed output level (N_{R}, N_{L}) involves only finitely many intermediate levels. Line ordering:·:_{W} normal-orders nonzero oscillators and Weyl-orders zero modes (:J_{±}^{a}X^{b}:_{W} = :J_{±}^{a}X^{b}:_{c}−(i)/(2√2)η^{ab} relative to circle ordering :·:_{c} that places q left of p).

Theorem A.3 (Covariant line-ordered first-order vertex on the smooth core 𝒟_{core}; Bridge Theorem 101 of [27]). Let (h_{ab}, ϕ) be polynomial target data solving the linearized one-loop Weyl condition 𝔅_{ab}[h, ϕ]:= R_{ab}^{lin}[h] + 2∂_{a}∂_{b}ϕ −2s^{c}Γ_{c,ab}^{lin} [h]=0, and define ϕ̂:=ϕ −(1)/(4)η^{cd}h_{cd}, g_{a}:= (1)/(2)∂^{b}h_{ab} −s^{b}h_{ab}, A_{a}:= (1)/(2)(g_{a} + ∂_{a} ̂ϕ), 𝒪:= s^{a}∂_{a} −(1)/(2)□, and 𝔖[h, ϕ] := s^{a}g_{a} −(1)/(2)∂^{a}g_{a} + 2𝒪 ̂ϕ.

(1) Circle-to-line ordering calculus. With E(σ) := :e^{κ·X(σ)}:_{W} , 𝒫 := ad L^{(0)}_{0}, w := (1)/(2)s·κ− (1)/(4)κ^{2}, and

ζ^{a}:=\frac{1}{\sqrt{2}}(s^{a} −(1)/(2)κ^{a}), one has identically on 𝒟_{core} (for any left-moving composite 𝒪_{−}):

```text
[L^{(0)}_{m}, E(σ)] = e^{imσ}{((𝒫+ mw) E(σ), [L^{(0)}_{m}, :J_{−}^{b}E:_{W}] = e^{imσ}(𝒫+} mw):J_{−}^{b}E:_{W},
[L^{(0)}_{m}, :J_{+}^{a}𝒪_{−}E:_{W}] = e^{imσ} 𝒫+ m(1 + w)):J_{+}^{a}𝒪_{−}E:_{W}+ im^{2}ζ^{a}:𝒪_{−}E:_{W} . (A.4)
```

(2) Untruncated order-ε^{2} Virasoro and BRST closure. Whenever 𝔖[h, ϕ] is constant, setting δ(s^{2})=−𝔖

(equivalently δ(Q^{2})=−(1)/(2)𝔖), the Hermitian generators L^{(2)}_{m} of (3.4) and their mirrors L̃^{(2)}_{m} (σ→−σ, + ↔−) satisfy exact level-by-level first-order Virasoro closure on 𝒟_{core} at fixed c_{mat}= 26:

```text
[L^{(0)}_{m}, L^{(2)}_{n} ] + [L^{(2)}_{m}, L^{(0)}_{n} ] = (m −n)L^{(2)}_{m+n}, [L^{(0)}_{m}, ̃L^{(2)}_{n} ] + [L^{(2)}_{m}, ̃L^{(0)}_{n} ] = 0, (A.5)
```

together with (L^{(2)}_{m})^{†}= L_{−}^{(2)}_{m} and nilpotent BRST closure Q_{0}Q_{2}+ Q_{2}Q_{0}= 0.

(3) Inner diffeomorphism covariance. Under any polynomial diffeomorphism (h_{ab}, ϕ) →→ (h_{ab}+∂_{a}ξ_{b}+

∂_{b}ξ_{a},ϕ+s^{a}ξ_{a}), the generator shifts by the exact inner commutator L^{(2)}_{m} →→ L^{(2)}_{m} +[L_{m}^{(0)}, iG_{ξ}] (and mirror) on 𝒟_{core}, where G_{ξ}:=\frac{1}{\sqrt{2}}∫ (dσ)/(2π):ξ_{a}(X)(J_{+}^{a}+ J_{−}^{a}):_{W} is Hermitian.

Proof. (1) Using [α_{r}^{a}, X^{b}(σ)] = −\frac{i}{\sqrt{2}}η^{ab}e^{irσ} (exact for all r∈ℤ, including r= 0) and [L^{(0)}_{m}, α_{r}^{a}] = −rα_{m}^{a}_{+r}+

\frac{i}{\sqrt{2}}m^{2}s^{a}δ_{m+r,0}, split the quadratic part of L^{(0)}_{m} (m > 0) into normal-ordered terms ∑_{r<0}α_{r}· α_{m−r} plus the finite window (1)/(2)∑_{r}^{m}_{=0}α_{m−r}· α_{r}. Commuting the first sum with E produces no double contractions; in the finite window, reordering 1≤r≤m −1 contributes −(m−1)/(4)κ^{2}e^{imσ}E while Weyl-symmetrizing α_{0}E = :α_{0}E:_{W} −(i)/(2√2)κE at r = 0, m contributes −(1)/(4)κ^{2}e^{imσ}E, giving −(m)/(4)κ^{2} in total. Adding the linear-dilaton commutator (1)/(2)m(s·κ)e^{imσ}E yields the first line of (A.4) (the case m < 0 follows by Hermiticity). In [L^{(0)}_{m}, :J_{+}^{a}𝒪_{−}E:_{W}], the cross-contraction of the finite window with (J_{+}^{a}, E) in circle ordering produces the sum ∑^{m}_{r=0}^{−1}(m−r) =(1)/(2)m(m+1); passing to line (Weyl) ordering assigns weight (1)/(2) rather than 1 to the r= 0 zero-mode term, replacing (1)/(2)m(m + 1) by the exact square

```text
m∑−1
(m)/(2)+ (m −r) =(m^{2})/(2)
r=1
```

(verified in verify_01), which combines with the linear-dilaton term \frac{i}{\sqrt{2}}m^{2}s^{a} into im^{2}ζ^{a} with ζ^{a}=\frac{1}{\sqrt{2}}(s^{a} − (1)/(2)κ^{a}). Differentiating (A.4) with respect to κ at κ = 0 yields the exact commutator formula for all polynomial coefficients.

(2)–(3) Applying (1) and one integration by parts on the circle to G_{ξ}=\frac{1}{\sqrt{2}}∫ (dσ)/(2π):ξ_{a}(X)(J_{+}^{a}+J_{−}^{a}):_{W} yields on 𝒟_{core}:

```text
−i[L^{(0)}_{m}, G_{ξ}] = −(1)/(2)∫^{dσ}_{2π }e^{imσ}:(∂_{b}ξ_{c} + ∂_{c}ξ_{b})J_{+}^{b}J_{−}^{c}:_{W}−(im)/(2√2)∫^{dσ}_{2π }e^{imσ}:(𝒪ξ_{b})(J_{+}^{b} + J_{−}^{b}):_{W}
+(m^{2})/(2)∫^{dσ}_{2π }e^{imσ}:s · ξ −(1)/(2)∂· ξ:_{W} ,
```

<!-- Source PDF page 37 -->

which directly establishes (3). Moreover, for m ≠ 0, using ∫ (dσ)/(2π)e^{imσ}X^{a}(σ) = (i)/(√2m)(α_{m}^{a} −α̃_{−}^{a}_{m}) and ∫ (dσ)/(2π)e^{imσ}(J_{+}^{a}+ J_{−}^{a}) = α_{m}^{a} +α̃_{−}^{a}_{m}, the linear shift δs_{a}:=√2 δQ_{a} obeys

```text
−(im)/(2√2)∫^{dσ}_{2π }e^{imσ}δs_{a}(J_{+}^{a}+ J_{−}^{a}) −(m^{2})/(2)∫^{dσ}_{2π }e^{imσ}δs_{a}X^{a}= −im δQ_{a}α_{m}^{a},
```

with α̃_{−}^{a}_{m} cancelling identically. Hence L^{(2)}_{m} −[L_{m}^{(0)}, iG_{ξ}] reduces to the pure metric term (1)/(2)W^{ ′}_{m} := −(1)/(2)∫ (dσ)/(2π)e^{imσ}:h^{′}_{bc}J_{+}^{b}J_{−}^{c}:_{W} (h_{bc}^{′} := h_{bc} + ∂_{b}ξ_{c} + ∂_{c}ξ_{b}) whenever polynomial ξ_{a}(X) solves the pair of equations

$$
\mathcal O\xi_a=2A_a+\delta s_a,\qquad s\cdot\xi-\frac12\partial\cdot\xi=-(\hat\phi+\delta s_a X^a).\tag{A.6}
$$

In the boosted frame where s^{̂1} = √2 Q_{eﬀ} > 0 and s^{a} = 0 (a ≠ ̂1), 𝒪 = s^{̂1}∂_{̂1}− (1)/(2)□ is surjective on polynomials via the terminating iteration (s^{̂1}∂_{̂1})^{−1} ∑_{r≥0}((1)/(2)□(s^{̂1}∂̂_{1})^{−1})^{r}, giving a polynomial solution ξ_{a}^{(0)} of the first equation. Its residual in the second equation, B:= (s · ξ^{(0)}−(1)/(2)∂· ξ^{(0)}) +ϕ̂ + δs · X, satisfies

```text
𝒪B=(s^{a}−(1)/(2)∂^{a})(2A_{a} + δs_{a}) + 𝒪ϕ̂ + s · δs = 𝔖[h, ϕ] + 2s · δs = 𝔖 + δ(s^{2}) = 0,
```

so B∈ker 𝒪. Shifting ξ^{̂1}→→ξ^{̂1}−(s^{̂1}−(1)/(2)∂̂_{1})^{−1}B (a finite polynomial series commuting with 𝒪) leaves the first equation intact and cancels B identically, solving (A.6). For h^{′}_{ab}= h_{ab} +∂_{a}ξ_{b} +∂_{b}ξ_{a}, direct substitution gives g_{a}^{′} = g_{a}−𝒪ξ_{a}−∂_{a}(s · ξ −(1)/(2)∂· ξ) = 0; since 𝔅_{ab} is gauge-invariant and ϕ^{′}:= ϕ + s · ξ=(1)/(4)tr h^{′} −δs · X differs from (1)/(4)tr h^{′} by a linear function, 0=𝔅_{ab}[h, ϕ]=𝔅_{ab}[h^{′},(1)/(4)tr h^{′}]=∂_{a}g_{b}^{′}+ ∂_{b}g_{a}^{′} + 𝒪h^{′}_{ab}=𝒪h_{ab}^{′}. By (1), W^{′}(σ)=−:h^{′}_{bc}J_{+}^{b}J_{−}^{c}:_{W} is therefore an exact weight-(1, 1) primary: [L^{(0)}_{m}, W^{ ′}(σ)]=e^{imσ}(𝒫+ m)W^{ ′}(σ) and [L̃^{(0)}_{m}, W^{ ′}(σ)] = e^{−imσ}( ̃𝒫 + m)W^{ ′}(σ). Integrating against (1)/(2)e^{inσ dσ}_{2π} yields [L^{(0)}_{m},(1)/(2)W^{ ′}_{n}] = [L^{(0)}_{0} ,(1)/(2)W^{ ′}_{m+n}] + (m)/(2)W^{ ′}_{m+n}; antisymmetrizing in (m, n) gives [L^{(0)}_{m},(1)/(2)W^{ ′}_{n}]+[(1)/(2)W^{ ′}_{m}, L^{(0)}_{n} ] =(m−n)/(2)W_{m}^{′}_{+n}, while integrating [L^{(0)}_{0} − L̃_{0}^{(0)}, W^{ ′}(σ)] = −i∂_{σ}W^{ ′}(σ) by parts yields [L^{(0)}_{m},(1)/(2)W^{ ′}_{−n}] + [(1)/(2)W^{ ′}_{m}, ̃L_{n}^{(0)}] = 0. Finally, restoring the inner term [L_{m}^{(0)}, iG_{ξ}] preserves (A.5) at unchanged c_{mat}= 26 by the Jacobi identity; Hermiticity (L^{(2)}_{m})^{†}= L_{−}^{(2)}_{m} follows from Weyl ordering; and nilpotence Q_{0}Q_{2} + Q_{2}Q_{0}= 0 is equivalent to (A.5).

## A.3 Weak Virasoro extension and 𝒲_{3}^{+} smooth-mollification lemma for Family B

We now resolve the exact regularity distinction between smooth Schwartz packets (Family A, lying directly in 𝒟_{core}) and the initial-slice compactly supported C_{c}^{2}∩H^{3} packets (Family B), identifying every domain and proving the weakest extension needed by Proposition 5 and Theorem 8.

Define the weighted Sobolev packet space 𝒲_{3}^{+} as the space of momentum profiles ψ̃(k) supported in {k_{̂1}≥0} with finite norm

```text
∑1 ∑ ∫ || ||
‖ψ̃‖^{2}_{𝒲3}:= d^{3}k (1 + k_{̂1}^{2})^{3}(1 + k_{⊥}^{2})^{3−|α|} ∂_{k}^{r}_{̂1}∂_{k}^{α}_{⊥}ψ̃(k)^{2}< ∞. (A.7)
r=0|α|≤2^{ℝ3}
```

On {k_{̂1}≥0}, the null denominator z(k) := k_{u}+iQ_{eﬀ}/√α^{′} satisfies |z(k)| ≥k_{u}≥ω_{1}(k)/√2 uniformly, giving the uniform derivative bounds |k_{i}/z(k)|≤√2, |∂_{kj}(k_{i}/z)|≲ω_{1}^{−1}, |∂_{kj}∂_{kl}(k_{i}/z)|≲ω_{1}^{−2}, and |∂_{k̂1}(k_{i}/z)|≲

$$
\omega_1^{-1}.
$$

Lemma A.4 (Family B domain audit, weak Virasoro extension, and 𝒲_{3}^{+} continuity). Let ψ̃_{B}(k) = ψ̃_{1}^{comp}(k_{̂1}) ψ̃_{⊥}^{comp}(|k_{⊥}|) be any Family B packet (5.7)–(5.8) with ∆_{1}<k̄_{̂1} −1/√3α^{′}. Then:

(1) Exact regularity boundary (failure of strong L^{2} fourth-order compositions). Family B satisfies ψ̃_{B} ∈

𝒲_{3}^{+} (with suppψ̃_{1}^{comp} ⊂ (k_{thr}, ∞) and |ψ̃_{⊥}^{comp}(k_{r})| ≍ k_{r}^{−9/2}), so f_{0}^{comp} ∈ H^{s}(ℝ^{2}) for all s < (7)/(2) and f_{0}^{comp}∈/H^{4}(ℝ^{2}). Its free positive-frequency state satisfies Ψ̂_{0}(·, t)∈H^{4−δ}(ℝ^{3}) \ H^{4}(ℝ^{3}) (in particular H^{3}(ℝ^{3})) and ∂_{t}Ψ̂_{0}(·, t)∈H^{2}(ℝ^{3}). Individual fourth-order compositions such as L^{(0)}_{0} (L^{(2)}_{n}^{,B}Ψ_{0}) decay as O(k_{r}^{−1})∈/L^{2}(ℝ^{3}) and do not act strongly in L^{2}(ℝ^{3}) on Family B.

<!-- Source PDF page 38 -->

(2) Fourth-order principal-symbol cancellation and weak sesquilinear-form Virasoro closure. Define the slice

test-vector domain 𝒟_{test} as all finite-level positive-frequency states built from 𝒮(ℝ^{3}) or 𝒲_{3}^{+} (in particular containing 𝒟_{core} and all Family A and B states, so Φ, L^{(0)}_{−m}Φ, L^{(2)}_{−n}^{,B}Φ∈L^{2}(ℝ^{3}) on every slice t∈ℝ). On 𝒟_{core}, moving one factor to the test vector via (L^{(0)}_{m})^{†}= L_{−}^{(0)}_{m} and (L^{(2)}_{n}^{,B})^{†}= L^{(2)}_{−n}^{,B} converts (A.5) into the second-order sesquilinear-form identity

```text
⟨L^{(0)}_{−m}Φ|L^{(2)}_{n}^{,B}Ψ⟩_{L}2−⟨L^{(2)}_{−n}^{,B}Φ|L^{(0)}_{m}Ψ⟩_{L}2+ ⟨L^{(2)}_{−m}^{,B}Φ|L^{(0)}_{n} Ψ⟩_{L}2−⟨L^{(0)}_{−n}Φ|L^{(2)}_{m}^{,B}Ψ⟩_{L}2
= (m −n)⟨Φ|L^{(2)}_{m+}^{,B}_{n}Ψ⟩_{L}2 (A.8)
```

(and identically for the cross-chirality bracket), in which every slot is bounded continuously on 𝒲_{3}^{+}×𝒲_{3}^{+} and therefore extends uniquely to all Φ, Ψ∈𝒟_{test}. Simultaneously, inside the combined commutator [L^{(0)}_{0} , L^{(2)}_{n}^{,B}], the fourth-order principal symbols of L^{(0)}_{0} L^{(2)}_{n}^{,B} and L^{(2)}_{n}^{,B}L^{(0)}_{0} cancel identically (verified symbolically in verify_01), leaving a differential operator of order ≤3 that maps Ψ_{0}[𝒲_{3}^{+}] directly into

$$
L^2(\mathbb R^3).
$$

(3) Explicit radial s-wave smooth mollification and Cauchy-data continuity. Let ρ_{δ}(q_{⊥})=δ^{−2}ρ(q_{⊥}/δ)∈

C_{c}^{∞}(ℝ^{2}) (radial) and η_{δ}(k̂_{1})=δ^{−1}η(k̂_{1}/δ)∈C_{c}^{∞}(ℝ) (even) be standard mollifiers, and set ψ̃^{(δ)}(k):= c_{δ} ( ψ̃_{1}^{comp}∗η_{δ})(k_{̂1})ψ̃_{⊥}^{comp}(k_{⊥}) ̂ρ(δk_{⊥}) (whose transverse inverse Fourier transform is f_{δ} =f_{0}^{comp}∗ρ_{δ}) with normalization c_{δ} → 1. For sufficiently small δ > 0, every ψ̃^{(δ)} is a normalized radial s-wave Schwartz packet supported in {k_{̂1}>k_{thr}>0} whose free state lies in 𝒟_{core}, and ‖ψ̃^{(δ)}−ψ̃_{B}‖_{𝒲3} →0 as δ→0^{+}. Moreover, for every fixed cutoff Λ≥2, every fixed m≥0, every fixed level (N_{R}, N_{L}), and every t ∈ℝ, the maps ψ̃→→(Ψ̂_{0}, ∂_{t}Ψ̂_{0},Ψ̂^{(Λ)}_{2} , ∂_{t}Ψ̂^{(Λ)}_{2} ) and ψ̃→→P_{(NR,NL)}R_{m}[ ψ̃](·, t) are continuous linear maps from 𝒲_{3}^{+} into H^{3} × H^{2} × H^{1} × L^{2} and L^{2}(ℝ^{3}), respectively:

```text
‖‖̂Ψ^{(Λ)}_{2} (·, t)‖‖_{H1}+‖‖∂_{t} ̂Ψ^{(Λ)}_{2} (·, t)‖‖_{L2} ≤ C_{Λ}(1 + |t|)^{2} ‖ψ̃‖_{𝒲3}, (A.9)
‖‖P_{(NR,NL)}R_{m}[ ̃ψ](·, t)‖‖_{L2} ≤ C_{m,NR,NL}(1 + |t|)^{2} ‖ψ̃‖_{𝒲3}.
```

(4) Passage to constraints, Chart A ↔ B equivalence, Klein–Gordon pairing, and detectors. Passing to the

limit δ→0^{+} along ψ̃^{(δ)}→ψ̃_{B} establishes for Family B: (a) exact strong L^{2}(ℝ^{3}) level-by-level constraint closure P_{(NR,NL)}R_{m}[ ψ̃_{B}](·, t) = P_{(NR,NL)}R̃_{m}[ ψ̃_{B}](·, t) = 0 and (H_{0}−2)Ψ_{2}+K_{B}Ψ_{0}= 0 for all m ≥0 and all levels (N_{R}, N_{L}); (b) exact Chart A ↔ B covariance L^{(2)}_{m}^{,A}Ψ_{0} −L^{(2)}_{m}^{,B}Ψ_{0}= −[L_{m}^{(0)}, iG_{ξ}]Ψ_{0} strongly in L^{2}(ℝ^{3}) (since G_{ξ} is first-order, so H_{0}(G_{ξ}Ψ_{0}) is only third-order and lies in L^{2}(ℝ^{3})); (c) exact zero order- ε^{2} BRST-descent defect for all admissible level-(0, 1)/(1, 0) gauge shifts δΨ = (L^{(0)}_{−1}+ ε^{2}L^{(2)}_{−1}^{,B})χ_{L} with gauge parameters χ_{L}, χ_{R} in 𝒲_{3}^{+} (or 𝒮(ℝ^{3})), whose Cauchy data (δΨ̂, ∂_{t}δΨ)̂ belong to L^{2}(ℝ^{3}) × L^{2}(ℝ^{3}); and (d) strong continuity of the Klein–Gordon denominator 𝒵^{(Λ)}(ε^{2}; t_{1}), both detector numerators 𝒩_{incl}^{(Λ)}(ε^{2}; t_{1}) and 𝒩^{ (Λ)}_{sel} (ε^{2}; t_{1}), and the first-order derivative ℛ^{Q,}_{1}^{(Λ)}[ ψ̃](t_{1}) as δ→0^{+}.

Proof. (1) Because f_{0}^{comp}(r_{⊥}) = √7/(πL^{2})(1 −r_{⊥}^{2}/L^{2})^{3}1_{r⊥≤L} has third-order vanishing at r_{⊥} = L and compact support B_{L}(0), q_{⊥}^{α}f^{ comp}_{0} ∈C_{c}^{2}(ℝ^{2}) ∩H^{3}(ℝ^{2}) for every multi-index α; its Hankel transform decays as k_{r}^{−9/2}, so (1 + k_{⊥}^{2})^{s}| ̃ψ_{⊥}^{comp}|^{2} ∈L^{1}(ℝ^{2}) ⇐⇒ 2s −9 + 1<−1 ⇐⇒ s< (7)/(2). Combined with ψ̃_{1}^{comp} ∈ C_{c}^{2}((k_{thr}, ∞))∩H^{3}(ℝ), all terms of (A.7) are finite, placing ψ̃_{B}∈𝒲_{3}^{+}. The Klein–Gordon weight (2ω_{1})^{−1/2}∼ k_{r}^{−1/2} shifts the decay of Ψ̂_{0} to O(k_{r}^{−5}) (H^{4−δ} \H^{4}) and ∂_{t}Ψ̂_{0} to O(k_{r}^{−4}) (H^{3−δ} \H^{3}). Applying two second-order operators L^{(0)}_{0} and L^{(2)}_{n}^{,B} produces O(k_{r}^{4}· k_{r}^{−5})=O(k_{r}^{−1}), whose square fails integrability in k_{r}dk_{r} logarithmically.

(2) On 𝒟_{core}, (A.8) follows immediately from (A.5) and (L^{(0)}_{m})^{†}= L^{(0)}_{−m}, (L^{(2)}_{n}^{,B})^{†}= L^{(2)}_{−n}^{,B}. Every single-operator action L^{(0)}_{m}Ψ or L_{n}^{(2),B}Ψ has differential order ≤2 in p_{⊥}, order ≤1 in (p_{̂1}, p_{̂2}), degree ≤2 in q_{⊥}, and degree ≤1 in (q_{̂1}, t), so |L^{(0)}_{m}Ψ̂|, |L^{(2)}_{n}^{,B}Ψ̂| ≲(1+|t|)^{2}[ω_{1}^{3/2}|ψ̃|+ω_{1}^{1/2}|∇_{k⊥}ψ̃|+ω_{1}^{−1/2}|∇^{2}_{k⊥}ψ̃|+ω_{1}^{1/2}|∂_{k̂1}ψ̃|], bounded in L^{2}(ℝ^{3}) by C(1 + |t|)^{2}‖ψ̃‖_{𝒲3}. Thus both sides of (A.8) are jointly continuous on 𝒲_{3}^{+}× 𝒲_{3}^{+}. In [L^{(0)}_{0} , L^{(2)}_{n}^{,B}], since L^{(0)}_{0} has constant zero-mode coefficients ((α^{′})/(4)η^{ab}p_{a}p_{b}), [p_{a}p_{b}, q^{c}q^{d}p_{e}p_{f}]=[p_{a}p_{b}, q^{c}q^{d}]p_{e}p_{f} cancels the fourth-order product identically and leaves differential order ≤3, which maps Ψ̂_{0}∼O(k_{r}^{−5}) to

```text
O(k_{r}^{−2}) ∈L^{2}(ℝ^{3}).
```

<!-- Source PDF page 39 -->

(3) Because f_{δ}:=f_{0}^{comp}∗ρ_{δ}∈C_{c}^{∞}(B_{L+δ}(0)) is radial and ∂^{γ}f_{δ}=(∂^{γ}f^{ comp}_{0} ) ∗ρ_{δ}→∂^{γ}f_{0}^{comp} in L^{2}(ℝ^{2}) for all |γ| ≤3, the Leibniz rule gives q_{⊥}^{α}f_{δ}→q_{⊥}^{α}f^{ comp}_{0} in H^{3}(ℝ^{2}) for every α. Likewise, ψ̃_{1,δ}:=ψ̃_{1}^{comp}∗η_{δ}∈ C_{c}^{∞}((k_{thr}, ∞)) converges to ψ̃_{1}^{comp} in weighted H^{3}(ℝ) on the common compact support, and c_{δ}→1, yielding ‖ψ̃^{(δ)}−ψ̃_{B}‖_{𝒲3}→0. For the Cauchy-data bound (A.9): (i) on radial s-waves (L_{+×}ψ̃= 0), |K_{B}^{(1,1)}| ≲1+α^{′}k_{⊥}^{2}, so |ω_{1}Ψ̂^{trans}_{2,sec}| + |∂_{t}Ψ̂^{trans}_{2,sec}|≲(1 + |t|)ω_{1}^{−1/2}(1 + k_{⊥}^{2})| ̃ψ|, whose L^{2} norm is bounded by C(1 + |t|)‖ψ̃‖_{𝒲3}; (ii) on every non-resonant level (N, N) (N ≠ 1), each contraction of h^{B}_{ij}J_{+}^{i}J_{−}^{j} carries at most two powers of (q_{⊥}, p_{⊥}) (q_{⊥}^{2}, q_{⊥}p_{⊥}, or p_{⊥}^{2}), so using the uniform D_{+}(k) derivative bounds on {k̂_{1}≥0} inside (6.2) yields |A_{N}| ≲(1 + |t|)^{2}[ω_{1}^{3/2}|ψ̃| + ω_{1}^{1/2}|∇_{k⊥}ψ̃| + ω_{1}^{−1/2}|∇_{k}^{2}_{⊥}ψ̃|], and multiplying by ω_{1}(k) yields |ω_{1}A_{N}| + |∂_{t}A_{N}| ≲ (1 + |t|)^{2}[ω_{1}^{5/2}|ψ̃| + ω_{1}^{3/2}|∇_{k⊥}ψ̃| + ω_{1}^{1/2}|∇_{k}^{2}_{⊥}ψ̃|], whose L^{2}(ℝ^{3}) norm is bounded by C_{N}(1 + |t|)^{2}‖ψ̃‖_{𝒲3} (with half a derivative to spare since ω_{1}^{5}≲(1 + k_{̂1}^{2})^{5/2}(1 + k_{⊥}^{2})^{5/2}≤(1 + k_{̂1}^{2})^{3}(1 + k_{⊥}^{2})^{3}); (iii) for Ψ̂_{2,null}, solving

L^{(0)}_{1} Ψ̂_{2,null} = −(L^{(0)}_{1} Ψ̂^{trans}_{2,sec} +L^{(2)}_{1}^{,B}Ψ̂_{0})|_{(0,1)} divides the O(k_{r}^{−3}) source by k_{u}+iQ_{eﬀ}/√α^{′} ≳ ω_{1}, giving |ω_{1}Ψ̂_{2,null}|+|∂_{t}Ψ̂_{2,null}| ≲(1+|t|)^{2}[ω_{1}^{3/2}|ψ̃|+ω_{1}^{1/2}|∇_{k⊥}ψ̃|+ω_{1}^{−1/2}|∇_{k}^{2}_{⊥}ψ̃|], again bounded by C(1+|t|)^{2}‖ψ̃‖_{𝒲3}. Together these prove the first bound in (A.9). For P_{(NR,NL)}R_{m}= P_{(NR,NL)}((L^{(0)}_{m} −δ_{m0})Ψ_{2}+L^{(2)}_{m}^{,B}Ψ_{0}), L^{(0)}_{m} (m≥1) is first-order in (k, ∂_{t}) and thus bounded from H^{1}× L^{2} to L^{2}(ℝ^{3}), while for m=0 the envelope operator 2(N−1) −iα^{′}ω_{1}∂_{t} +(α^{′})/(2)∂_{t}^{2} acting on A_{N}(k, t) is also bounded continuously from 𝒲_{3}^{+} to L^{2}(ℝ^{3}), proving the second bound in (A.9).

(4) For every δ > 0, Ψ_{0}[ ψ̃^{(δ)}] ∈ 𝒟_{core}, so Theorem A.3 yields P_{(NR,NL)}R_{m}[ ψ̃^{(δ)}](·, t) ≡ 0, P_{(NR,NL)}R̃_{m}[ ψ̃^{(δ)}](·, t)≡0, and Chart A ↔ B covariance identically; taking δ →0^{+} via (A.9) proves (a) and (b) (for G_{ξ}, its first-order structure gives ‖G_{ξ}Ψ̂_{0}‖_{H}2+ ‖∂_{t}G_{ξ}Ψ̂_{0}‖_{H}1 ≲(1 + |t|)^{2}‖ψ̃‖_{𝒲3}, so [H_{0}, iG_{ξ}]Ψ_{0} is bounded from 𝒲_{3}^{+} to L^{2}). For (c), on any on-shell level-(0, 1) gauge parameter χ_{L} with profile in 𝒲_{3}^{+}, δΨ = (̂ L^{(0)}_{−1}+ε^{2}L^{(2)}_{−1}^{,B})χ̂_{L} and ∂_{t}δΨ̂ both lie in L^{2}(ℝ^{3}); moreover, because L^{(0)}_{1} D_{+}(k) = 0 on-shell, L^{(0)}_{1} Φ̂^{trans}_{2,sec} hits only the linear (t −t_{1}) factor (decaying as O(k_{r}^{−4}), with ∂_{t} decaying as O(k_{r}^{−3})), so both R_{1}|_{(0,1)} and ∂_{t}R_{1}|_{(0,1)} are bounded continuously from 𝒲_{3}^{+} to L^{2}(ℝ^{3}) and vanish identically, making KG integration by parts ⟨Φ̃^{(Λ)}_{b,slice}|(L^{(0)}_{−1}+ ε^{2}L^{(2)}_{−1}^{,B})χ_{L}⟩_{KG}= ⟨(L^{(0)}_{1} + ε^{2}L^{(2)}_{1}^{,B})Φ̃_{b,}^{(Λ)}_{slice}|χ_{L}⟩_{KG}= O(ε^{4}) continuous on 𝒲_{3}^{+}× 𝒲_{3}^{+}. Finally, by Cauchy–Schwarz in (5.11), |⟨Φ|Ψ⟩_{KG}(t_{1})| ≤‖Φ(̂ t_{1})‖_{L}2‖∂_{t}Ψ(̂ t_{1})‖_{L}2 +‖∂_{t}Φ(̂ t_{1})‖_{L}2‖Ψ(̂ t_{1})‖_{L}2; since D_{+}(1_{orb} ⊗U_{R}^{(0)})R_{+} is a uniformly bounded multiplier on {k̂_{1}≥0} and both Ψ^{(Λ)}_{reg} and the slice-dressed detector basis Φ̃^{(Λ)}_{b,slice} satisfy (A.9), 𝒵^{(Λ)}, 𝒩^{ (Λ)}_{incl}, 𝒩^{ (Λ)}_{sel}, and ℛ^{Q,}_{1}^{(Λ)} all pass continuously from ψ̃^{(δ)} to ψ̃_{B}, proving (d).

Remark A.1 (Contextual domain audit of Bridge Theorems 102 and 132 of [27]; NOT active premises of Theorem 8). Two further statements from [27] are cited purely for structural context and are not used as premises of Theorem 8:

• Bridge Theorem 102 (Part XVII of [27]): Establishes that on level 0, H_{0} + ε^{2}K_{00} matches the covariant

dilaton-weighted wave operator −ς^{2}e^{−ϕ}̂∆_{G,Φ}e^{ϕ}̂+ Q^{2}+ δ(Q^{2}) +O(ε^{4}), and constructs Ψ_{2} on polynomial zero-mode envelopes as a functional on finite-energy vectors. Our Proposition 5(1) replaces this polynomial-envelope construction completely by exact (k, t) inversion on normalizable packets.

• Bridge Theorem 132 (Part XXI of [27]): Works on the algebraic space 𝒱 of finite-level vectors with polynomial zero-mode dependence and constructs the formal power series S_{Λ}=exp(−P_{Λ}Y P_{Λ}) in ε whose conjugated constraints form an exact c = 26 theory preserving the formal physical form on 𝒱 while diverging linearly in Λ in auxiliary norm at O(ε^{4}) (Corollary 133(2)). Because Y_{2}^{Λ} is an unbounded differential/multiplication operator on an indefinite Krein space, Theorem 132 does not establish convergence of exp(−P_{Λ}Y P_{Λ}) or differentiability on L^{2}(ℝ^{3}) wavepackets. Accordingly, Theorem 8 does not invoke Theorem 132, instead proving differentiability directly on the explicit normalizable realization (5.21).
