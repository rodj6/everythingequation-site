<!-- Source PDF page 11 -->

## 2 The Universal Duality Skeleton and Three Structural Bifurcations

Before analyzing each domain in full technical detail, we isolate the exact algebraic and topological core shared by all five completion frameworks, and state precisely where the five silos refuse to collapse into one another.

## 2.1 Linear Record Systems and the Terminal Autonomous Quotient

Let ⟨S, O⟩ be a separating dual pair of real or complex vector spaces: a bilinear (or sesquilinear) pairing ⟨·, ·⟩:S× O →𝔽 (𝔽∈{ℝ, ℂ}) such that ⟨s, o⟩=0 for all o∈O implies s=0, and

<!-- Source PDF page 12 -->

⟨s, o⟩= 0 for all s ∈S implies o = 0.

Definition 2.1 (Abstract Linear Dynamical Readout System). A linear dynamical readout system 𝔇 = (S, O, ⟨·, ·⟩, {A_{α}}_{α∈ℐ}, O_{0}) consists of:

(i) a separating dual pair ⟨S, O⟩;

(ii) a family of linear maps A_{α}: S→S (α ∈ℐ) admitting dual linear maps A^{∗}_{α}: O→O with

⟨A_{α}s, o⟩= ⟨s, A_{α}^{∗}o⟩ for all s ∈S, o ∈O;

(iii) a nonempty initial readout family O_{0}⊆O.

For any finite index word w= (α_{1}, . . . , α_{m}) ∈ℐ^{∗} (with A_{ε}:= I_{S}), write A_{w}:= A_{αm} · · · A_{α1} on S and A^{∗}_{w}:= A^{∗}_{α1}· · · A_{α}^{∗}_{m} on O, so that ⟨A_{w}s, o⟩= ⟨s, A^{∗}_{w}o⟩. The observable subspace, dynamically invisible annihilator, and minimal dynamical quotient are defined by

```text
W := span{A^{∗}_{w}o : w∈ℐ^{∗}, o ∈O_{0}} ⊆O, N := W^{⊥}= {s ∈S: ⟨s, g⟩= 0 ∀g∈W}, V := S/N,
(2.1)
```

with canonical quotient surjection π:S ↠V . We call 𝔇 Banach-admissible if S is a Banach space, O⊆S^{∗} is a point-separating linear subspace of the continuous dual, and every A_{α}∈ℬ(S).

Theorem 2.2 (Universal Duality and Terminality). Let 𝔇 = (S, O, ⟨·, ·⟩, {A_{α}}_{α∈ℐ}, O_{0}) be a linear dynamical readout system.

(a) Indistinguishability: Two states s, s^{′} ∈S satisfy ⟨A_{w}s, o⟩=⟨A_{w}s^{′}, o⟩ for all w∈ℐ^{∗} and

o ∈O_{0} if and only if s −s^{′}∈N.

(b) Invariance and descent: A^{∗}_{α}(W)⊆W and A_{α}(N)⊆N for all α∈ℐ. Consequently, each

A_{α} descends uniquely to a linear map A_{α} : V → V satisfying π(A_{α}s) = A_{α}π(s), each o ∈O_{0} descends to o : V →𝔽 with o ∘π= ⟨·, o⟩, and ⟨A_{w}s, o⟩= o(A_{w}π(s)).

(c) Maximality: N is the unique largest linear subspace of O_{0}^{⊥} invariant under every A_{α}.

(d) Terminality: Let Ext(𝔇) be the category whose objects are tuples (E, e, {B_{α}}_{α∈ℐ}, {r_{o}}_{o∈O0})

with e : S↠E a linear surjection, e∘A_{α}= B_{α}∘e, and r_{o}∘e = ⟨·, o⟩, and whose morphisms are linear maps h : E→E^{′} with h ∘e = e^{′}. Then (V, π, {A_{α}}, {o}) is the unique terminal object of Ext(𝔇).

(e) Banach completeness and topological terminality: If 𝔇 is Banach-admissible, then N is

σ(S, O)-closed and norm-closed in S, V = S/N is a Banach space under the quotient norm with ‖A_{α}‖_{ℬ(V )} ≤‖A_{α}‖_{ℬ(S)}, and (V, π, {A_{α}}, {o}) is terminal in the subcategory BanExt(𝔇) of Banach spaces with bounded surjective e and bounded morphisms.

Proof. (a) Since ⟨A_{w}(s −s^{′}), o⟩=⟨s −s^{′}, A^{∗}_{w}o⟩ and the vectors A^{∗}_{w}o span W, equality for all w∈ℐ^{∗} and o ∈O_{0} is equivalent to s −s^{′}∈W^{⊥}= N.

(b) For any generator A^{∗}_{w}o of W and any α∈ℐ, A^{∗}_{α}(A^{∗}_{w}o)=A^{∗}_{αw}o∈W, so A^{∗}_{α}(W)⊆W. Hence for n ∈N and g∈W, ⟨A_{α}n, g⟩= ⟨n, A^{∗}_{α}g⟩= 0, proving A_{α}(N) ⊆N. Descent of A_{α} and o (since O_{0}⊆W) and the word formula follow immediately by induction on |w|.

(c) Clearly N ⊆O_{0}^{⊥} and A_{α}(N)⊆N. Conversely, if M ⊆O_{0}^{⊥} satisfies A_{α}(M)⊆M for all α, then A_{w}(M) ⊆M ⊆O_{0}^{⊥} for all w∈ℐ^{∗}, so ⟨m, A^{∗}_{w}o⟩= ⟨A_{w}m, o⟩= 0 for all m ∈M, w∈ℐ^{∗}, o ∈O_{0}, i.e., M ⊆N.

(d) For any object (E, e, {B_{α}}, {r_{o}}) of Ext(𝔇), e(s) = 0 implies e(A_{α}s) = B_{α}e(s) = 0 and ⟨s, o⟩=r_{o}(e(s))=0, so ker e is an A_{α}-invariant subspace of O_{0}^{⊥}. By (c), ker e⊆N =ker π. Surjectivity of e therefore yields a unique linear map h:E →V satisfying h ∘e=π, and h automatically intertwines B_{α} with A_{α} and o ∘h = r_{o}.

<!-- Source PDF page 13 -->

(e) Since O⊆S^{∗}, N =∩_{g∈W}ker g is an intersection of σ(S, O)-closed (hence norm-closed) hyperplanes, making V = S/N a Banach space with quotient norm ‖π(s)‖_{V} = inf_{n∈N} ‖s+ n‖_{S}. For n ∈ N, A_{α}n ∈ N, so ‖A_{α}π(s)‖_{V} = inf_{m∈N} ‖A_{α}s + m‖_{S} ≤ inf_{n∈N} ‖A_{α}(s + n)‖_{S} ≤ ‖A_{α}‖‖π(s)‖_{V} . Finally, for any bounded surjection e : S ↠ E onto a Banach space E, the Open Mapping Theorem furnishes c > 0 such that every y ∈ E has a preimage s ∈ S with ‖s‖_{S}≤c‖y‖_{E}; hence ‖h(y)‖_{V} = ‖π(s)‖_{V} ≤‖s‖_{S}≤c‖y‖_{E}, so h ∈ℬ(E, V ).

## 2.2 Exact Dictionary Across the Five Silos

Table 1 records how all five disconnected corpus silos arise as exact specializations of Definition 2.1 and Theorem 2.2, while simultaneously displaying the additional structural constraint that distinguishes each silo from the bare linear quotient V = S/N.

| Silo / Source | Dual Pair ⟨S, O⟩ | Dynamics {A_{α}} | Initial Readout O_{0} | Quotient V = S/N | Extra Silo Constraint (Source of Bifurcation) |
| --- | --- | --- | --- | --- | --- |
| 1. Projected Dynam-ics [62] | ⟨ℋ, ℋ⟩ (Hilbert) | C_{0}-semigroup {T(t)}_{t≥0} | Ran(K^{∗}) (or ℋ_{P} ) | ℋ/N_{full}^{∼}= ℋ_{P}× E_{dyn} | Unbounded domains D(L); nonlinear submersion (§3) |
| 2. Two-Face CSCF [61] | ⟨ℋ, ℋ⟩ (Hilbert) | e^{−tK} and e^{−isC} | ℋ_{P} = Ran(J) | Demands N = ℋ_{Q} (E_{dyn} = {0}) | Self-adjointness, [P, K] = 0, C ∈ W^{∗}(K) (§4) |
| 3. Stochastic SPC-2 [66] | ⟨ℝ^{XC}, ℝ^{XC}⟩ (finite) | Instruments {K_{a,o}} | {1} | V_{∞} = span{K_{w}1}, Z_{∞}= X_{C}/∼_{∞} | Point-level congruence K_{a,o}(W_{pt}) ⊆ W_{pt} (§5) |
| 4. Quantum Instru-ments [63, 64, 65] | ⟨Herm(ℋ),Herm( | ℋ{e)⟩^{tℒa}} or CP maps {Φ_{b}} | {P_{n}, C_{nm}^{a} } or {I} | 𝒲^{∗} or Herm(ℋ)/W^{⊥} | PSD cone 𝒟(ℋ), entanglement, horizon, noise (§6–8) |
| 5. Measure / OOM [65] | ⟨M(X), B_{b}(X)⟩ (Banach) | Markov kernels {A_{b}} | {1} | V = M(X)/W^{⊥} | Simplex cone K = π(P(X)) vs. K^{rec}; measurability (§5) |

Table 1: Exact dictionary mapping all five completion silos onto the universal linear duality skeleton of Definition 2.1 and Theorem 2.2, alongside the additional structural constraints that drive their mathematical separation.

## 2.3 The Five-Silo Implication Lattice and Three Structural Bifurcations

A key finding of our investigation is that the five silos do not form a single linear chain of equivalences; instead, they sit in a sharp partial order fractured by three rigorous structural bifurcations (Figure 1):

Bifurcation I: Inner-Product, Normality, and Spectral-Calculus Rigidity (Silo 2 vs. Silos 1,

3, 4, 5). In Silo 1, exact autonomous closure of the resolved sector requires only one-sided invariance PLQ = 0 (Lℋ_{Q}⊆ℋ_{Q}). In Silo 2, the Gram identity M(τ) = B(τ)^{∗}B(τ) holds for every orthogonal projection P whenever K is self-adjoint, with vanishing defect M(τ) = 0 equivalent to two-sided decoupling [P, K] = 0; closure-to-coherence transfer additionally requires spectral-algebra membership C∈W^{∗}(K) – excluding both noncommuting couplings [K, C] ≠ 0 and intra-eigenspace degeneracies C∈{K}^{′}\ W^{∗}(K) (Section 4).

<!-- Source PDF page 14 -->

Bifurcation II: Simplex-Cone, Point-Partition, Entanglement, and Finite-Horizon Obstructions (Silos 3, 4, 5 vs. Linear Tier 2). Linear autonomous closure V =S/N always exists (Theorem 2.2), but does not imply point-level strong lumpability (SPC-2 Assumption 16.4, which fails sharply at |C|_{min}= 4; Section 5) and does not imply positive-cone realizability K =K^{rec} (which fails classically at |C|_{min} =2 and quantum-mechanically at d=2, N ={0}; Section 6). Under synchronous parallel composition, locally exact classical systems remain exact if and only if at least one local quotient cone is simplicial (failing for square-cone products via a PR-box pseudo-state), whereas locally exact quantum products yield the exact trace-one block-positive slice SEP^{∗}∩{tr=1} (Theorem 6.4). Eliminating all non-PSD trace-one operators requires 𝒫_{1}(ℂ^{d}) ⊆\overline{ℰ} (Theorem 6.7), achievable across all words by a concrete entangling finite-alphabet instrument (even via proper Sp(2) ⊊ SU(4)), yet impossible at any finite word horizon L for d ≥2 (Section 7).

Bifurcation III: Operator-Domain, Measurability, Record-Topology, and Nonlinear Obstructions

(Silos 1 and 5). In infinite dimensions, the abstract quotient C_{0}-semigroup on ℋ/N_{full} always exists, yet the block-operator reduction to (PLQ, QLQ) can collapse completely (D(L) ∩ℋ_{Q} = {0}; Section 3). Similarly, passing from linear generators to smooth nonlinear vector fields destroys output-injection invariance and manifold regularity (Proposition 3.8), while infinite-state Markov kernels encounter non-Borel measurability gaps, infinite horizons, and record-topology incompleteness J(V ) ⊊V̂ [65].

Figure1: Implicationandseparationlatticeacrossthefivecompletionsilos. Solidbluearrows
denote rigorous implications; dashed red arrows denote strict non-implications witnessed by
explicittheoremsandexactcounterexamplesprovedinSections3–8.

Silo2: Two-FaceCSCF_{implies} Silo1(0-Completion)
[P, K] = 0,C= h(K) ∈W^{∗}(K) One-sidedclosurePLQ = 0
M(τ) = 0 ⇒‖Qe^{−itC}J‖F= 0 𝒦 ≡0,autonomousonℋP
non-normal/[K, C] ≠ 0/deg._{Edyn= {0}case}
Silo3(Tier1): SPC-216.4_{strictlystronger} Universal_{V= S/N,}Linear_{N= W}Tier_{⊥} 2
^{Point}A^{congruence}_{b}(W_{pt}) ⊆W^{on}_{pt}^{Z∞} Silos1,4a,5(alwayscloses)
^{failsat}_{K}^{|}_{cl}^{C|}_{⊊}^{min}_{Kcl}^{= 4}_{rec(|C| ≥2)} Kq⊊K_{q}^{rec}(d = 2, N= {0})
Silo5(Tier3Classical)_{rec⊗/EW/PRPSD}Silo_{cone}4b(Tier_{K= π}3_{(}Quantum)_{𝒟)vs.Krec}
^{Simplex}⊗-exact^{cone}iffa^{K}factor^{cl= π}is^{(∆)}simplicial^{vs.Kcl} elim.iff𝒫1⊆\overline{ℰ}^{q}(L < ∞always^{q}fails)
