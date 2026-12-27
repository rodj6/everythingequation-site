<!-- Source PDF page 32 -->

## 6 Bipolar Cone Characterization, Quantum Pseudo-States, Product Cones, and the Measurement Criterion

We now complete the five-silo architecture by analyzing Silo 4 (quantum predictive-current and quantum-instrument completions) alongside Silo 5’s positive-cone obstruction. We prove the general finite-dimensional bipolar criterion for K = K^{rec}, exhibit a genuinely noncommuting single-qubit quantum pseudo-state, determine the exact synchronous product word-effect cone and record-positive set for both classical and quantum parallel compositions (yielding a sharp classical simpliciality equivalence and an exact quantum block-positive slice), and prove the exact measurement criterion classifying which quantum instruments eliminate all non-PSD trace-one candidates.

## 6.1 Bipolar Characterization of Exact Positive-Cone Realizability

Consider a finite-dimensional ordered linear record system (S, S_{+}, O, O_{+}, {A_{b}}_{b∈ℬ}, 1) covering both classical finite sources (S= O= ℝ^{n}, S_{+}= O_{+}= ℝ^{n}_{≥0}, 1 = (1, . . . , 1)^{⊤}, A_{b}≥0, ∑_{b}A_{b}1 = 1) and finite-dimensional quantum instruments (S = O = Herm(ℂ^{d}) under ⟨ρ, Y ⟩ = tr(ρY ), S_{+} = O_{+} = Herm_{+}(ℂ^{d}), 1 = I_{d}, CP maps Φ_{b} with ∑_{b}Φ_{b}^{†}(I_{d}) = I_{d}, acting as A_{b} = Φ_{b} and A^{∗}_{b}= Φ_{b}^{†} [21, 47]; cf. [65, Cor. S.7]).

Let W = span{A^{∗}_{w}1 : w ∈ℬ^{∗}} ⊆ O, N = W^{ ⊥}, V = S/N with surjection π : S ↠ V , physical cone V_{+}:= π(S_{+}), physical state set K:= V_{+} ∩{ev = 1}, word-effect cone

```text
C_{eﬀ}:= cone{A^{∗}_{w}1 : w∈ℬ^{∗}} ⊆W∩O_{+},
```

and record-positive cone V_{+}^{rec}:= {v∈V : ⟨v, g⟩≥0 ∀g∈C_{eﬀ}} = C_{eﬀ}^{∗}, with K^{rec}:= V_{+}^{rec}∩{ev = 1}. Note that for quantum controlled Hamiltonian currents [63, Theorem 1.3], 𝒲 is the exact continuous-time counterpart of W under ℒ^{∗}_{a}(·)= (i)/(ℏ)[H_{a}, ·] (verified symbolically in verify_04 for H= σ_{x}, giving dim 𝒲= 3, N = span{σ_{x}}).

The following theorem resolves the finite-dimensional open questions explicitly flagged in [65, Chapter 25, p. L1401]:

Theorem 6.1 (Closedness of V_{+} and Bipolar Criterion for K= K^{rec}). In any finite-dimensional classical or quantum linear record system:

(a) S_{+}∩N = {0}, and consequently V_{+}= π(S_{+}) is a closed, pointed, generating (hence proper)

convex cone in V with dual cone V_{+}^{∗}= W∩O_{+} under the separating pairing ⟨V, W⟩.

(b) Exact positive-cone realizability K = K^{rec} (equivalently V_{+} = V_{+}^{rec}, zero pseudo-states)

holds if and only if the closure of the word-effect cone exhausts all positive observables in

```text
W:
K= K^{rec} ⇐⇒ \overline{C_{eff}} = W∩O_{+}. (6.1)
```

(c) Projective Lüders boundary (quantum analogue of [65, Theorem C.5(c)]): If {Φ_{b}} is a

sharp projective Lüders instrument Φ_{b}(ρ) = P_{b}ρP_{b} with mutually orthogonal projections ∑_{b}P_{b}=I_{d}, then W =span{P_{b}}, C_{eﬀ} =W∩Herm_{+}(ℂ^{d}), and K_{q}=K_{q}^{rec} (zero quantum quotient pseudo-states).

Proof. (a) Since 1 ∈ W is strictly positive on S_{+}\ {0} (for µ ∈ ℝ^{n}_{≥0}, µ1 = 0 ⇒ µ = 0; for ρ ∈Herm_{+}(ℂ^{d}), tr(ρI_{d}) = 0 ⇒ρ = 0), any s ∈S_{+} ∩N satisfies ⟨s, 1⟩= 0 and hence s = 0. In finite dimensions, the linear image π(S_{+}) of a closed convex cone S_{+} satisfying S_{+} ∩ker π= {0} is closed: indeed, if π(s_{k}) → v with s_{k} ∈ S_{+}, then ‖s_{k}‖ = ⟨s_{k}, 1⟩ = ev(π(s_{k})) → ev(v) is bounded (using the ℓ_{1}/trace norm on S_{+}), so a subsequence s_{kj} →s∈S_{+} satisfies π(s)=v. Pointedness V_{+} ∩(−V_{+})={0} follows similarly since s, s^{′}∈S_{+} with π(s) + π(s^{′})=0 implies

<!-- Source PDF page 33 -->

s+s^{′}∈S_{+}∩N = {0}. Moreover, because S= S_{+}−S_{+} and π: S↠V is surjective, V = V_{+}−V_{+}, so V_{+} is generating and hence a proper cone in V . Under the nondegenerate finite-dimensional pairing ⟨V, W⟩, an element g ∈ W satisfies ⟨π(s), g⟩≥ 0 for all s ∈ S_{+} iff ⟨s, g⟩≥ 0 for all s ∈S_{+}, i.e., g∈S_{+}^{∗} = O_{+}. Hence V_{+}^{∗}= W∩O_{+}.

(b) We first verify that ev is strictly positive on V_{+}^{rec}\{0} (as well as on V_{+}\{0}). If v∈V_{+}^{rec} satisfies ev(v) = ⟨v, 1⟩ = 0, then for every length m ≥ 0 the identity ∑_{|u|=m}A_{u}^{∗}1 = 1 gives 0=∑_{|u|=m}⟨v, A_{u}^{∗}1⟩ with each summand ≥0, whence ⟨v, A^{∗}_{w}1⟩=0 for every w ∈ℬ^{∗}. Since {A_{w}^{∗}1} spans W and ⟨V, W⟩ is nondegenerate, v= 0. Consequently K= K^{rec} ⇐⇒ V_{+}= V_{+}^{rec}. Since both V_{+} and V_{+}^{rec}=C_{eﬀ}^{∗} are closed convex cones in V , the Bipolar Theorem gives V_{+}= C_{eﬀ}^{∗} ⇐⇒ V_{+}^{∗}= (C_{eﬀ}^{∗} )^{∗}= \overline{C_{eff}}, which by (a) is precisely (6.1).

(c) For mutually orthogonal projections P_{b}, Φ^{†}_{b}(I) = P_{b} and Φ^{†}_{b1···bm}(I) = δ_{b1···bm}P_{b1}, so W = span{P_{b}} and W∩Herm_{+}(ℂ^{d}) = cone{P_{b}} = C_{eﬀ}; apply (b).

## 6.2 Exact Gaussian-Rational Single-Qubit Quantum Pseudo-States

To show that quantum pseudo-states are not mere diagonal embeddings of classical Cantor sources, we construct a genuinely noncommuting, tomographically complete (N = {0}) two-outcome qubit instrument whose Kraus operators have exact Gaussian-rational entries (no square roots) and certify an open shell of non-PSD coherent quantum pseudo-states for all finite word lengths.

Theorem 6.2 (Noncommuting Tomographically Complete Qubit Instrument with Certified Coherent Pseudo-States). On ℋ = ℂ^{2}, define the exact rational diagonal matrices and Gaussian-rational unitaries

```text
(4/5 0 ) (3/5 0 )_{(1)/(5)}(3 −4)_{(1)/(5)}( 3 4i)
^{D0=} 0 3/5^{,D1=} 0 4/5^{,U0=} 4 3^{,U1=} 4i 3^{,}
```

and the two-outcome completely positive instrument Φ_{0}, Φ_{1}: M_{2}(ℂ) →M_{2}(ℂ) with five explicit Gaussian-rational Kraus operators per outcome,

```text
M_{b,0}:= (1)/(3)U_{b}D_{b}, M_{b,jk}:= (2)/(3)|j⟩⟨k|D_{b} (j, k∈{0, 1}, b ∈{0, 1}),
```

so that Φ_{b}(ρ) = (1)/(9)U_{b}D_{b}ρD_{b}U^{ ∗}_{b} +(8)/(9)tr(D_{b}^{2}ρ)(I)/(2). Then:

(a) Valid noncommuting quantum instrument: ∑_{b,m}M_{b,m}^{∗} M_{b,m}= D_{0}^{2}+D_{1}^{2}= I_{2}, and the word

effects do not commute ([Φ^{†}_{0}(I), Φ^{†}_{0}Φ^{†}_{0}(I)] ≠ 0, [Φ^{†}_{0}Φ^{†}_{0}(I), Φ^{†}_{1}Φ^{†}_{0}(I)] ≠ 0).

(b) Tomographic completeness (zero hidden subspace): The four effects I, Φ^{†}_{0}(I), Φ_{0}^{†2}(I), and

Φ^{†}_{1}Φ_{0}^{†}(I) span all of Herm(ℂ^{2}), so W = Herm(ℂ^{2}), dim W = 4, N = {0}, horizon 2, with Pauli-coordinate determinant 43,904/6,103,515,625 ≠ 0. Thus K_{q} = 𝒟(ℂ^{2}) is the exact unit Bloch ball {‖rr‖_{2}≤1}.

(c) All-word Lorentz-cone contraction and open shell of coherent quantum pseudo-states: For

every finite word w ∈{0, 1}^{∗}, Φ^{†}_{w}(I)=c_{w}(I+⃗u_{w}·⃗σ) satisfies c_{w} >0 and ‖uu_{w}‖_{2} ≤ (11)/(29). Consequently, every trace-1 Hermitian matrix σ(⃗r) = (1)/(2)(I+⃗r ·⃗σ) in the open shell 1 < ‖⃗r‖_{2}≤ (29)/(11) belongs to K_{q}^{rec}\ K_{q}. In particular, the exact rational coherent non-PSD matrix

```text
σ:= (1)/(2)(I+(6)/(5)σ_{x} +(8)/(5)σ_{y})= (1)/(10)(_{6 + 8}^{5}_{i}^{6 −}_{5}^{8i})
```

has eigenvalues {(3)/(2), −(1)/(2)} (strictly non-PSD, ‖⃗r‖_{2}=2) yet satisfies tr(Φ_{w}(σ))≥ (7)/(29)c_{w} >0 for every finite word w∈{0, 1}^{∗}.

<!-- Source PDF page 34 -->

Proof. (a) Directly U_{0}^{∗}U_{0}= U^{ ∗}_{1}U_{1}= I_{2} and D_{0}^{2}+ D_{1}^{2}= diag((16+9)/(25),(9+16)/(25)) = I_{2}. For each b,

```text
∑1
M_{b,}^{∗}_{0}M_{b,0}+ M_{b,jk}^{∗} M_{b,jk}= (1)/(9)D_{b}^{2}+(4)/(9)· 2D_{b}^{2}= D_{b}^{2},
j,k=0
```

confirming Φ^{†}_{0}(I)+Φ_{1}^{†}(I) = I_{2}. Noncommutativity follows because Φ^{†}_{0}(I) = D_{0}^{2}= (1)/(50)(25I +7σ_{z}) is diagonal while U_{0}^{∗}σ_{z}U_{0}=−(7)/(25)σ_{z}−(24)/(25)σ_{x} and U^{ ∗}_{1}σ_{z}U_{1}=−(7)/(25)σ_{z}−(24)/(25)σ_{y} carry nonzero σ_{x} and σ_{y} components.

(b) Since Φ^{†}_{0}(I) = (1)/(2)I+ (7)/(50)σ_{z}, span{I, Φ_{0}^{†}(I)} = span{I, σ_{z}}. Applying Φ^{†}_{0} and Φ^{†}_{1} to σ_{z} (noting tr(σ_{z}) = 0 kills the depolarizing term) gives Φ^{†}_{b}(σ_{z}) = (1)/(9)D_{b}(U^{ ∗}_{b}σ_{z}U_{b})D_{b}, which introduces

nonzero σ_{x} (for b = 0) and nonzero σ_{y} (for b = 1). Hence {I, Φ^{†}_{0}(I), Φ^{†}_{0}^{2}(I), Φ^{†}_{1}Φ_{0}^{†}(I)} spans Herm(ℂ^{2}) (exact determinant 43,904/6,103,515,625 verified in verify_04).

(c) For the empty word, Φ^{†}_{ε}(I) = I has⃗u_{ε} = 0. For any nonempty word w = bw^{′}, set E:= Φ_{w}^{†}_{′}(I) ≥0 with c := (1)/(2)tr(E) > 0. Since 0 ≤U^{ ∗}_{b}EU_{b}≤(tr E)I= 2cI and (9)/(25)I≤D_{b}^{2}≤ (16)/(25)I, we obtain the exact two-sided operator inequality

```text
(8)/(25)cI ≤ (8)/(9)cD_{b}^{2} ≤ Φ^{†}_{b}(E) = (1)/(9)D_{b}U^{ ∗}_{b}EU_{b}D_{b}+(8)/(9)cD_{b}^{2} ≤ ((2)/(9)+(8)/(9))cD_{b}^{2} ≤ (32)/(45)cI.
```

Hence the eigenvalues λ_{max}≥λ_{min}> 0 of Φ^{†}_{w}(I) = c_{w}(I+⃗u_{w}·⃗σ) satisfy

```text
‖uu_{w}‖_{2}= (λ_{max} −λ_{min})/(λ_{max} + λ_{min}) ≤ ((32)/(45)−(8)/(25))/((32)/(45)+(8)/(25)) = (160 −72)/(160 + 72) = (88)/(232) = (11)/(29).
```

Therefore, for any σ(⃗r) = (1)/(2)(I+⃗r ·⃗σ) with 1 < ‖rr‖_{2}≤ (29)/(11), Cauchy–Schwarz yields

$$
\operatorname{tr}\big(\Phi_w(\sigma(\vec r))\big)=\operatorname{tr}\big(\sigma(\vec r)\,\Phi_w^\dagger(I)\big)=c_w(1+\vec r\cdot\vec u_w)\ge c_w\left(1-\|\vec r\|_2\cdot\frac{11}{29}\right)\ge0\qquad\forall w\in\{0,1\}^*.
$$

For σ with⃗r= ((6)/(5),(8)/(5), 0), ‖rr‖_{2}= 2, λ_{min}(σ) = −(1)/(2) < 0, and 1−2·(11)/(29) = (7)/(29) > 0. Because N = {0}, no density matrix is equivalent to σ. (In verify_04, exact rational arithmetic across all 511 words of length ≤ 8 confirms 100% strict positivity with max_{|w|≤8} ‖⃗u_{w}‖_{2} = 0.290067 ≤ (11)/(29) ≈

$$
0.379310.)
$$

## 6.3 Exact Synchronous Product Cones, Classical Simpliciality Equivalence, and Entanglement Bifurcation

Consider two independent finite-dimensional systems 𝒮^{(1)}, 𝒮^{(2)} (either both classical finite stochastic sources {A^{(1)}_{b1}}, {A_{b}^{(2)}_{2}}, or both finite-dimensional quantum instruments {Φ^{(1)}_{b1}}, {Φ_{b}^{(2)}_{2}}) composed in synchronous parallel via product operators A_{(b1,b2)}:=A^{(1)}_{b1} ⊗A_{b}^{(2)}_{2} on S^{(1)} ⊗S^{(2)} over alphabet ℬ_{1}×ℬ_{2}, with 1_{12} := 1_{1}⊗1_{2}. Recall that for two closed proper cones C_{1} ⊆ X_{1} and C_{2}⊆X_{2} in finite-dimensional real vector spaces, their minimal (projective) and maximal (injective) cone tensor products [4] are

```text
C_{1} ⊗_{min} C_{2}:= cone{x_{1} ⊗x_{2}: x_{1}∈C_{1}, x_{2}∈C_{2}}, C_{1} ⊗_{max} C_{2}:= (C_{1}^{∗}⊗_{min}C_{2}^{∗})^{∗}.
```

We first record the elementary closedness fact needed to control closures under tensor products cleanly.

Lemma 6.3 (Closedness of Minimal Tensor Products of Pointed Cones). Let C_{i}⊆W^{(i)}∩O_{+}^{(i)} (i=1, 2) be closed convex cones in finite-dimensional classical or quantum observable spaces. Then C_{1} ⊗_{min} C_{2} is closed and pointed in W^{(1)}⊗W^{(2)}.

<!-- Source PDF page 35 -->

Proof. If either C_{i} = {0}, then C_{1}⊗_{min}C_{2} = {0} is trivially closed and pointed. Assume C_{1}, C_{2} ≠{0} and pick φ_{i} ∈S^{(i)} strictly positive on O_{+}^{(i)}\ {0} (namely φ_{i} =(1, . . . , 1) in the classical case and φ_{i}= I_{di} in the quantum case, so ⟨φ_{i}, g⟩ coincides with the ℓ_{1} or trace norm on

O_{+}^{(i)}). The base B_{i}:={g∈C_{i}:⟨φ_{i}, g⟩=1} is closed and bounded in finite dimensions, hence compact. Therefore B_{1} ⊗B_{2}:= {g_{1} ⊗g_{2}: g_{i}∈B_{i}} is compact, and by Carathéodory’s theorem its convex hull K_{12} :=conv(B_{1}⊗B_{2}) is compact in W^{(1)}⊗W^{(2)}. Since ⟨φ_{1}⊗φ_{2}, z⟩=1 for every z∈K_{12}, we have 0∈/K_{12}. Consequently its conic hull cone(K_{12}) = C_{1} ⊗_{min} C_{2} is closed and pointed: if λ_{k}z_{k}→y with λ_{k}≥0 and z_{k}∈K_{12}, then λ_{k}= ⟨φ_{1} ⊗φ_{2}, λ_{k}z_{k}⟩→⟨φ_{1} ⊗φ_{2}, y⟩=: λ ≥ 0, and passing to a convergent subsequence z_{kj} → z ∈ K_{12} yields y = λz ∈ cone(K_{12}). Pointedness follows immediately from strict positivity of φ_{1} ⊗φ_{2} on cone(K_{12}) \ {0}.

With Lemma 6.3 in place, suffix padding recovers the exact closed synchronous product word-effect cone and yields a sharp classification of product pseudo-states in both classical and quantum settings.

Theorem 6.4 (Exact Synchronous Product Cone, Classical Simpliciality Equivalence, and Quantum Block-Positive Slice). Let 𝒮^{(1)}, 𝒮^{(2)} be two finite-dimensional classical stochastic sources or two finite-dimensional quantum instruments composed in synchronous parallel.

(a) Exact Tier 2 tensor functoriality and exact synchronous product cone: For both classical

sources and quantum instruments,

$$
W^{(1\otimes2)}=W^{(1)}\otimes W^{(2)},\qquad V^{(1\otimes2)}\cong V^{(1)}\otimes V^{(2)},\tag{6.2}
$$

the closed word-effect cones C_{eﬀ}^{(i)} are proper cones in W^{ (i)}, and the synchronous product word-effect cone and record-positive cone satisfy the exact identities

$$
\overline{C_{\mathrm{eff}}^{(1\otimes2)}}=\overline{C_{\mathrm{eff}}^{(1)}}\otimes_{\min}\overline{C_{\mathrm{eff}}^{(2)}},\qquad V_+^{\mathrm{rec},(1\otimes2)}=V_+^{\mathrm{rec},(1)}\otimes_{\max}V_+^{\mathrm{rec},(2)},\tag{6.3}
$$

with product evaluation functional ev_{12}= ev_{1} ⊗ev_{2} strictly positive on V_{+}^{rec,(1⊗2)}\ {0} and

normalized slice K^{rec,(1⊗2)}= V_{+}^{rec,(1⊗2)}∩{ev_{12}= 1}.

(b) Sharp classical product equivalence: Suppose 𝒮^{(1)}, 𝒮^{(2)} are finite classical stochastic sources

that are locally cone-exact (K_{cl}^{(i)}=K_{cl}^{rec,(i)} for i=1, 2). Then V_{+}^{(1)}, V_{+}^{(2)} are proper cones

with V_{+}^{(1⊗2)}= V_{+}^{(1)}⊗_{min} V_{+}^{(2)} and V_{+}^{rec}_{,cl}^{,(1⊗2)}= V_{+}^{(1)}⊗_{max} V_{+}^{(2)}, and product cone exactness holds if and only if at least one local quotient cone is simplicial:

K_{cl}^{(1⊗2)}= K_{cl}^{rec,(1⊗2)} ⇐⇒ at least one of V_{+}^{(1)}, V_{+}^{(2)} is simplicial. (6.4)

In particular, product exactness holds automatically whenever N^{(1)}={0} or N^{(2)}={0}, or whenever either factor is a deterministic partition system [65, Theorem C.5(c)], and fails whenever both local quotient state sets K_{cl}^{(1)}, K_{cl}^{(2)} are non-simplicial polytopes.

(c) Quantum exact block-positive slice and entanglement-witness bifurcation: Let {Φ^{(1)}_{b1}} on

M_{d1}(ℂ) and {Φ^{(2)}_{b2}} on M_{d2}(ℂ) (d_{1}, d_{2}≥2) be any two tomographically complete (N^{(i)}=

{0}) quantum instruments. Then C_{eﬀ}^{(1⊗2)} ⊆ SEP(ℂ^{d1} ⊗ℂ^{d2}) ⊊ Herm_{+}(ℂ^{d1} ⊗ℂ^{d2}), so

K_{q}^{(1⊗2)} ⊊K_{q}^{rec,(1⊗2)} always contains every trace-one entanglement witness. Moreover, if

the local effect cones exhaust the local PSD cones (C_{eﬀ}^{(i)} = Herm_{+}(ℂ^{di}), i.e., zero local pseudo-states), then

```text
C_{eﬀ}^{(1⊗2)}= SEP(ℂ^{d1}⊗ℂ^{d2}), K_{q}^{rec,(1⊗2)}= SEP(ℂ^{d1}⊗ℂ^{d2})^{∗}∩{tr = 1}, (6.5)
```

<!-- Source PDF page 36 -->

the exact trace-one block-positive slice, and the surviving product pseudo-states K_{q}^{rec,(1⊗2)}\

K_{q}^{(1⊗2)} are precisely the trace-one block-positive operators having a strictly negative eigenvalue (equivalently, all normalized entanglement witnesses). For d_{1} =d_{2} =2, the exact rational matrix

```text
(1 0 0 0)
σ_{EW}:= (1)/(2)𝔽 = (1)/(2)(((^{0}_{0}^{0}_{1}^{1}_{0}^{0}_{0})))
0 0 0 1
```

(half the SWAP operator) belongs to K_{q}^{rec,(1⊗2)}\ K_{q}^{(1⊗2)} with tr(σ_{EW})=1 and eigenvalue

−(1)/(2) on the singlet |Ψ^{−}⟩= \frac{1}{\sqrt{2}}(|01⟩−|10⟩), yet satisfies tr((Φ_{w}^{(1)}_{1}⊗Φ_{w}^{(2)}_{2})(σ_{EW}))≥0 for every pair of local measurement words (w_{1}, w_{2}).

Proof. (a) Every synchronous product word effect has the form (A^{(1)}_{w1}^{∗}1_{1})⊗(A_{w}^{(2)}_{2}^{∗}1_{2}) with |w_{1}| =

|w_{2}|, so W^{(1⊗2)} ⊆ W^{(1)}⊗W^{(2)} and C_{eﬀ}^{(1⊗2)} ⊆ C_{eﬀ}^{(1)}⊗_{min}C_{eﬀ}^{(2)} ⊆ C_{eﬀ}^{(1)}⊗_{min}C_{eﬀ}^{(2)}. Because

C_{eﬀ}^{(1)}⊗_{min} C_{eﬀ}^{(2)} is closed by Lemma 6.3, taking closures yields

$$
\overline{C_{\mathrm{eff}}^{(1\otimes2)}}\subseteq\overline{C_{\mathrm{eff}}^{(1)}}\otimes_{\min}\overline{C_{\mathrm{eff}}^{(2)}}.
$$

For the reverse inclusion, let w_{1}∈ℬ_{1}^{∗} and w_{2}∈ℬ_{2}^{∗} be arbitrary finite words of lengths m_{1}= |w_{1}| and m_{2}= |w_{2}|, and set m := max(m_{1}, m_{2}). Assuming without loss of generality m_{1}≥m_{2} and setting k := m_{1}−m_{2} ≥ 0, the normalization condition ∑_{b2∈ℬ2}A_{b}^{(2)}_{2}^{∗}1_{2} = 1_{2} and the word-adjoint rule A_{w}^{(2)}_{2u}^{∗}= A_{w}^{(2)}_{2}^{∗}A_{u}^{(2)∗} yield by induction on k the nonnegative suffix-padding identity

```text
(A^{(1)}_{w1}^{∗}1_{1}) ⊗(A^{(2)}_{w2}^{∗}1_{2}) = ∑(A^{(1)}_{w1}^{∗}1_{1})⊗(A^{(2)}_{w2u}^{∗}1_{2}) ∈ C_{eﬀ}^{(1⊗2)}.
u∈ℬ_{2}^{k}
```

(Symmetrically, pad w_{1} on the right when m_{2} > m_{1}.) In particular, every simple tensor of word effects lies in C_{eﬀ}^{(1⊗2)}⊆W^{(1⊗2)}, establishing both W^{(1⊗2)}= W^{(1)}⊗W^{(2)} (hence V^{(1⊗2)∼}=

(W^{(1⊗2)})^{∗∼}= V^{(1)}⊗V^{(2)}) and C_{eﬀ}^{(1)}⊗_{min}C_{eﬀ}^{(2)}⊆C_{eﬀ}^{(1⊗2)}. Now take arbitrary x ∈C_{eﬀ}^{(1)} and y∈C_{eﬀ}^{(2)},

and choose sequences x_{n} ∈ C_{eﬀ}^{(1)}, y_{n} ∈ C_{eﬀ}^{(2)} with x_{n} → x and y_{n} → y. By continuity of the

bilinear tensor product on finite-dimensional spaces, x_{n}⊗y_{n}∈C_{eﬀ}^{(1⊗2)} converges to x⊗y∈C_{eﬀ}^{(1⊗2)}.

Taking finite nonnegative combinations yields C_{eﬀ}^{(1)}⊗_{min} C_{eﬀ}^{(2)}⊆C_{eﬀ}^{(1⊗2)}, proving the first equality in (6.3).

Next, each C_{eﬀ}^{(i)} is closed, pointed (being contained in O_{+}^{(i)}), and generating in W^{ (i)} (since

span(C_{eﬀ}^{(i)})=W^{ (i)}), hence is a proper cone in W^{ (i)}. By the Bipolar Theorem, D_{i}:=V_{+}^{rec,(i)}=

(C_{eﬀ}^{(i)})^{∗} is a proper cone in V^{(i)} satisfying D_{i}^{∗}= C_{eﬀ}^{(i)}. Taking duals of (6.3) in V^{(1)}⊗V^{(2)} therefore yields

$$
V_+^{\mathrm{rec},(1\otimes2)}=\left(\overline{C_{\mathrm{eff}}^{(1\otimes2)}}\right)^*=(D_1^*\otimes_{\min}D_2^*)^*=D_1\otimes_{\max}D_2=V_+^{\mathrm{rec},(1)}\otimes_{\max}V_+^{\mathrm{rec},(2)}.
$$

Because 1_{12} = 1_{1}⊗1_{2} induces ev_{12} = ev_{1}⊗ev_{2}, strict positivity of ev_{12} on V_{+}^{rec,(1⊗2)}\ {0} follows directly from Theorem 6.1(b) applied to 𝒮^{(1⊗2)}.

(b) For finite classical sources, the joint nonnegative orthant satisfies ℝ^{n}_{≥}^{1}_{0}^{n2}= ℝ^{n}_{≥}^{1}_{0}⊗_{min} ℝ^{n}_{≥}^{2}_{0} (every entrywise nonnegative matrix is a nonnegative sum of rank-1 basis tensors e_{i}⊗e_{j}). Under the tensor quotient map π_{12}= π_{1} ⊗π_{2}: ℝ^{n1}⊗ℝ^{n2}↠V^{(1)}⊗V^{(2)}, we obtain

```text
V_{+}^{(1⊗2)}= π_{12}(ℝ^{n}_{≥}^{1}_{0}⊗_{min} ℝ^{n}_{≥}^{2}_{0}) = π_{1}(ℝ^{n}_{≥}^{1}_{0}) ⊗_{min} π_{2}(ℝ^{n}_{≥}^{2}_{0}) = V_{+}^{(1)}⊗_{min} V_{+}^{(2)}.
```

<!-- Source PDF page 37 -->

By local cone exactness, V_{+}^{rec,(i)} = V_{+}^{(i)} for i = 1, 2, so (a) gives V_{+}^{rec}_{,cl}^{,(1⊗2)} = V_{+}^{(1)}⊗_{max}V_{+}^{(2)}.

By Theorem 6.1(a), both V_{+}^{(1)} and V_{+}^{(2)} are closed, pointed, generating (hence proper) cones in finite-dimensional real vector spaces, so every hypothesis of the cone-entangleability theorem of Aubrun, Lami, Palazuelos, and Plávala [4, Theorem A] is verified. Consequently,

$$
K_{\mathrm{cl}}^{(1\otimes2)}=K_{\mathrm{cl}}^{\mathrm{rec},(1\otimes2)}\Longleftrightarrow V_+^{(1\otimes2)}=V_{+,\mathrm{cl}}^{\mathrm{rec},(1\otimes2)}
$$

⇐⇒ V_{+}^{(1)}⊗_{min} V_{+}^{(2)}= V_{+}^{(1)}⊗_{max} V_{+}^{(2)} ⇐⇒ V_{+}^{(1)} or V_{+}^{(2)} is simplicial.

(c) For tomographically complete quantum instruments, W^{(i)}= Herm(ℂ^{di}), V^{(i)}= Herm(ℂ^{di}),

and W^{(1⊗2)}= Herm(ℂ^{d1}⊗ℂ^{d2}) by (a). Since C_{eﬀ}^{(i)}⊆Herm_{+}(ℂ^{di}), (6.3) yields

```text
C_{eﬀ}^{(1⊗2)}= C_{eﬀ}^{(1)}⊗_{min}C_{eﬀ}^{(2)}⊆Herm_{+}(ℂ^{d1})⊗_{min}Herm_{+}(ℂ^{d2}) = SEP(ℂ^{d1}⊗ℂ^{d2}) ⊊Herm_{+}(ℂ^{d1}⊗ℂ^{d2}),
```

with strict inclusion for all d_{1}, d_{2}≥2 (e.g., the maximally entangled projector |Ψ^{−}⟩⟨Ψ^{−}|∈/SEP). Taking duals gives V_{+}^{rec}_{,q}^{,(1⊗2)} ⊇ SEP(ℂ^{d1} ⊗ℂ^{d2})^{∗}, so every trace-one entanglement witness

belongs to K_{q}^{rec,(1⊗2)}\K_{q}^{(1⊗2)}. When the local instruments are locally cone-exact (C_{eﬀ}^{(i)} =

Herm_{+}(ℂ^{di})), equality holds throughout: C_{eﬀ}^{(1⊗2)}= SEP(ℂ^{d1}⊗ℂ^{d2}) and V_{+}^{rec}_{,q}^{,(1⊗2)}= SEP(ℂ^{d1}⊗ ℂ^{d2})^{∗}, which is the cone of block-positive operators [36]. Intersecting with {tr = 1} gives (6.5). Since K_{q}^{(1⊗2)}=𝒟(ℂ^{d1}⊗ℂ^{d2})=Herm_{+}(ℂ^{d1}⊗ℂ^{d2}) ∩{tr=1}, an operator σ∈K_{q}^{rec,(1⊗2)} lies

outside K_{q}^{(1⊗2)} if and only if λ_{min}(σ) < 0 (equivalently, σ is a normalized entanglement witness). For d_{1}= d_{2}= 2, σ_{EW}= (1)/(2)𝔽 satisfies tr(σ_{EW}) = 1, ⟨Ψ^{−}|σ_{EW}|Ψ^{−}⟩= −(1)/(2), and

```text
tr(σ_{EW}(E_{1} ⊗E_{2}))=^{1}_{2 }tr(E_{1}E_{2}) =^{1}_{2 }tr(E_{1}^{1/2}E_{2}E_{1}^{1/2})≥0 ∀E_{1}, E_{2}∈Herm_{+}(ℂ^{2})
```

(verified symbolically and on 1,000 random PSD pairs in verify_04).

To illustrate the non-simplicial failure direction of Theorem 6.4(b) concretely, we exhibit an exact rational 4-state classical source with zero local pseudo-states whose parallel self-product natively generates the Popescu–Rohrlich nonlocal box [57] as a classical OOM pseudo-state.

Example 6.5 (Non-Simplicial Square-Cone Classical Source and Product PR-Box Pseudo-State). Let C={0, 1, 2, 3} with 4-symbol alphabet ℬ={a_{0}, a_{1}, b_{0}, b_{1}}. Define the four nonnegative column vectors

```text
v_{a0}=((1)/(2),(1)/(2), 0, 0)^{⊤}, v_{a1}=(0, 0,(1)/(2),(1)/(2))^{⊤}, v_{b0}=((1)/(2), 0, 0,(1)/(2))^{⊤}, v_{b1}=(0,(1)/(2),(1)/(2), 0)^{⊤},
```

and the reset-to-uniform substochastic matrices A_{s}:= v_{s}u^{⊤} with u = ((1)/(4),(1)/(4),(1)/(4),(1)/(4))^{⊤}. Then A_{s}≥0, ∑_{s∈ℬ}A_{s}1=1, and since u^{⊤}v_{s} = (1)/(4) for every s∈ℬ, every nonempty word w =s_{1} · · · s_{m} has effect A_{w}1 = 4^{−(m−1)}v_{s1}. Hence W = span{1, x, y} (dim W = 3, N = span{(1, −1, 1, −1)}) with orthogonal observables x = (1, 1, −1, −1)^{⊤} = 2(v_{a0} −v_{a1}) and y = (1, −1, −1, 1)^{⊤} = 2(v_{b0}−v_{b1}). An element g=α1 + βx + γy∈W satisfies g≥0 iff α≥|β| + |γ|, in which case g ∈ cone{v_{a0}, v_{a1}, v_{b0}, v_{b1}} = C_{eﬀ}. Thus C_{eﬀ} = W ∩ℝ^{4}_{≥0} and K_{cl} = K_{cl}^{rec} (zero local pseudo-states), while the projected state set K_{cl}={(1, ξ, η):|ξ|, |η|≤1} is the non-simplicial square

$$
[-1,1]^2.
$$

On the synchronous product 𝒮 ⊗𝒮 (16 states), define the exact rational signed vector

```text
σ_{PR}:= (1)/(16)(1 ⊗1 + x ⊗x + x ⊗y + y ⊗x −y ⊗y)∈ℝ^{16}.
```

Then ⟨σ_{PR}, 1⊗1⟩= 1, and on every synchronous product word effect 16^{−(m−1)}v_{s} ⊗v_{t} (s, t ∈ℬ), exact evaluation gives ⟨σ_{PR}, v_{s}⊗v_{t}⟩∈{0,(1)/(8)} ≥ 0, so π_{12}(σ_{PR}) ∈ K_{cl}^{rec,(1⊗2)}. Yet the CHSH observable F_{CHSH}:= x ⊗x + x ⊗y + y ⊗x −y ⊗y∈W⊗W satisfies

```text
⟨π_{12}(σ_{PR}), F_{CHSH}⟩= 4 > 2 = max F_{CHSH}(i, j) = max ⟨v, F_{CHSH}⟩,
^{(i,j)∈C2} v∈K_{cl}^{(1⊗2)}
```

<!-- Source PDF page 38 -->

certifying π_{12}(σ_{PR})∈K_{cl}^{rec,(1⊗2)}\ K_{cl}^{(1⊗2)} (verified in exact Fraction arithmetic across all 340 local words of length ≤4 and 272 product words of length ≤2 in verify_05 [5.1]).

Remark 6.6 (Realization-Rank Hierarchy). Complementary to the cone-product bifurcation of

Theorem 6.4, stationary realizations of a fixed stochastic process exhibit the strict rank ordering rank(M_{y}) ≤ rank_{psd}^{ℂ} (M_{y}) ≤ rank_{+}(M_{y}) (e.g., on the delayed-trine slice of [64], verified in verify_04: quantum PSD sector dimension D_{sector}= 6 < 9 = N_{cl}, reflecting the strictly richer geometry of spectrahedra over polytopes).

## 6.4 The Exact Measurement Criterion for Eliminating Quantum Pseudo-States

Theorem 6.4(c) shows that local product instruments leave the entire trace-one block-positive entanglement-witness set SEP^{∗}\𝒟 untouched. To determine exactly which measurement operations eliminate all quantum pseudo-states, let ℐ={Φ_{b}}_{b∈ℬ} be any finite-dimensional quantum instrument on M_{d}(ℂ) with word effects E_{w} =Φ^{†}_{w}(I_{d})∈Herm_{+}(ℂ^{d}) (w∈ℬ^{∗}) and normalized nonzero word-effect set

```text
ℰ := {(E_{w})/(tr E_{w}) : w∈ℬ^{∗}, E_{w}≠ 0} ⊆𝒟(ℂ^{d}). (6.6)
```

Let 𝒫_{1}(ℂ^{d}) := {|ψ⟩⟨ψ| : ψ ∈ ℂ^{d}, ‖ψ‖_{2} = 1} denote the manifold of rank-one orthogonal projectors, and denote the ambient record-positive trace-one set on Herm(ℂ^{d}) by

```text
K̃_{q}^{rec} := {σ∈Herm(ℂ^{d}) : tr σ= 1, tr(σE_{w}) ≥0∀w∈ℬ^{∗}}.
```

Notice that when ℐ is tomographically complete (N = W^{⊥} = {0}), π is the identity and

$$
\widetilde K_{\mathrm q}^{\mathrm{rec}}=K_{\mathrm q}^{\mathrm{rec}}.
$$

Theorem 6.7 (Exact Measurement Criterion for Pseudo-State Elimination and Incomplete--Tomography Quotient). Let ℐ = {Φ_{b}}_{b∈ℬ} be a quantum instrument on M_{d}(ℂ) (d ≥ 1) with normalized nonzero word-effect set ℰ in (6.6).

(a) Ambient PSD certification (unconditional equivalence): The following four conditions are

equivalent (without pre-assuming tomographic completeness):

(i) K̃_{q}^{rec} = 𝒟(ℂ^{d}) (word positivity eliminates every non-PSD trace-one operator, which automatically forces tomographic completeness N = {0});

(ii) \overline{C_{eff}} = Herm_{+}(ℂ^{d});

(iii) conv(\overline{ℰ}) = 𝒟(ℂ^{d});

(iv) 𝒫_{1}(ℂ^{d}) ⊆\overline{ℰ} (every rank-one projector is a limit of normalized word effects).

(b) Incomplete tomography on the observable quotient: For an arbitrary (possibly tomographically incomplete, N ≠ {0}) quantum instrument, set D_{W} := W ∩𝒟(ℂ^{d}). Then exact quotient cone realizability holds if and only if \overline{ℰ} contains every extreme point of the restricted density slice D_{W} :

```text
K_{q}= K_{q}^{rec} ⇐⇒ \overline{C_{eff}} = W∩Herm_{+}(ℂ^{d}) ⇐⇒ ext(D_{W} ) ⊆\overline{ℰ}. (6.7)
```

Proof. First observe that ℰ ⊆𝒟(ℂ^{d}) and 𝒟(ℂ^{d}) is compact, so \overline{ℰ} ⊆𝒟(ℂ^{d}) is compact. By Carathéodory’s theorem in finite-dimensional Herm(ℂ^{d}), C_{0} := conv(\overline{ℰ}) ⊆𝒟(ℂ^{d}) is compact and convex, with tr(A) = 1 for every A ∈C_{0} (hence 0∈/C_{0}). Therefore cone(C_{0}) = {λA : λ ≥

<!-- Source PDF page 39 -->

0, A∈C_{0}} is a closed convex cone. Since ℰ ⊆C_{0}⊆\overline{C_{eff}}, we have C_{eﬀ} ⊆cone(C_{0})⊆\overline{C_{eff}}, and closedness gives

```text
\overline{C_{eff}} = cone(conv(\overline{ℰ})), \overline{C_{eff}} ∩{tr = 1} = conv(\overline{ℰ}). (6.8)
```

(a) (i) ⇒ (ii): Let σ∈C_{eﬀ}^{∗} ={H ∈Herm(ℂ^{d}):tr(HE_{w})≥0∀w}. Since I_{d} =E_{ε} ∈C_{eﬀ}, tr σ ≥0. If tr σ >0, then σ/ tr σ ∈K̃_{q}^{rec} =𝒟(ℂ^{d}), so σ ∈Herm_{+}(ℂ^{d}). If tr σ =0, then for every t > 0 the matrix σ_{t}:= (1)/(d)I_{d} +tσ satisfies tr σ_{t}= 1 and tr(σ_{t}E_{w}) = (1)/(d)tr(E_{w})+t tr(σE_{w}) ≥0 for all w, so σ_{t} ∈ K̃_{q}^{rec} = 𝒟(ℂ^{d}). Dividing by t and sending t →∞ yields σ ∈ Herm_{+}(ℂ^{d}) (and tr σ = 0 forces σ = 0; in particular, every Z ∈ N satisfies tr Z = 0 and Z ∈ C_{eﬀ}^{∗}, proving N = {0} automatically). Thus C_{eﬀ}^{∗} ⊆ Herm_{+}(ℂ^{d}), while C_{eﬀ} ⊆ Herm_{+}(ℂ^{d}) gives Herm_{+}(ℂ^{d})=Herm_{+}(ℂ^{d})^{∗} ⊆C_{eﬀ}^{∗}. Hence C_{eﬀ}^{∗} =Herm_{+}(ℂ^{d}), and the Bipolar Theorem gives

$$
\overline{C_{\mathrm{eff}}}=(C_{\mathrm{eff}}^*)^*=\mathrm{Herm}_+(\mathbb C^d).
$$

(ii) ⇒ (iii): Intersect \overline{C_{eff}} = Herm_{+}(ℂ^{d}) with {tr = 1} using (6.8). (iii) ⇒ (iv) (extreme-point step): Let P = |ψ⟩⟨ψ| ∈𝒫_{1}(ℂ^{d}). By (iii), P ∈conv(\overline{ℰ}), so there exist m≥1, scalars t_{1}, . . . , t_{m} >0 with ∑^{m}_{j=1}t_{j} =1, and matrices A_{1}, . . . , A_{m} ∈\overline{ℰ} ⊆𝒟(ℂ^{d}) such that P =∑^{m}_{j=1}t_{j}A_{j}. For every vector ϕ ⊥ψ,

```text
∑m
0 = ⟨ϕ|P|ϕ⟩= t_{j}⟨ϕ|A_{j}|ϕ⟩.
j=1
```

Because t_{j} >0 and A_{j} ≥0, every term vanishes: ⟨ϕ|A_{j}|ϕ⟩=0, hence A^{1}_{j}^{/2}ϕ=0 and A_{j}ϕ=0 for all ϕ⊥ψ. Since A_{j} is Hermitian, Ran(A_{j})=(ker A_{j})^{⊥} ⊆ℂψ, so A_{j} =c_{j}|ψ⟩⟨ψ|. Taking traces gives c_{j}= tr(A_{j}) = 1, whence A_{1}= P ∈\overline{ℰ}.

(iv) ⇒ (i): Always 𝒟(ℂ^{d}) ⊆K̃_{q}^{rec} because E_{w}≥0. Conversely, let σ∈K̃_{q}^{rec} and let ψ∈ℂ^{d} be any unit vector. Since |ψ⟩⟨ψ|∈\overline{ℰ}, there is a sequence of words w_{n} with E_{wn}/ tr(E_{wn})→ |ψ⟩⟨ψ|. Because tr(σE_{wn}) ≥0 and tr(E_{wn}) > 0, passing to the limit gives

```text
⟨ψ|σ|ψ⟩= tr(σ|ψ⟩⟨ψ|) =_{n}lim_{→∞}(tr(σE_{wn}))/(tr(E_{wn})) ≥0.
```

Since ψ is arbitrary, σ∈Herm_{+}(ℂ^{d}), and tr σ= 1 puts σ∈𝒟(ℂ^{d}).

(b) Because I_{d} = E_{ε} ∈ W, D_{W} = W ∩𝒟(ℂ^{d}) is a nonempty compact convex base for W ∩Herm_{+}(ℂ^{d}) = cone(D_{W} ). By Theorem 6.1(b) and (6.8), K_{q} = K_{q}^{rec} ⇐⇒ \overline{C_{eff}} = W ∩Herm_{+}(ℂ^{d}) ⇐⇒ conv(\overline{ℰ}) = D_{W} . Since \overline{ℰ} ⊆ D_{W} , if ext(D_{W} ) ⊆\overline{ℰ} then Minkowski– Carathéodory gives D_{W} = conv(ext(D_{W} )) ⊆conv(\overline{ℰ}) ⊆D_{W} . Conversely, if conv(\overline{ℰ}) = D_{W} and A ∈ ext(D_{W} ), writing A = ∑^{m}_{j=1}t_{j}A_{j} (t_{j} > 0, ∑ t_{j} = 1, A_{j} ∈\overline{ℰ} ⊆ D_{W} ) forces A_{j} = A by extremality of A in D_{W} , so A ∈\overline{ℰ}.

Remark 6.8 (State Recovery vs. Quotient Positivity vs. Ambient PSD Certification). Theorem 6.7 draws a sharp logical separation between three properties that are easily conflated in quantum tomography:

(1) State recovery (tomographic completeness, N = {0}): Equivalent to the linear span condition span(ℰ) = Herm(ℂ^{d}). It guarantees that every physical state is uniquely determined by its word statistics, and is already achieved by finite POVMs (such as a d^{2}-outcome SIC-POVM [59]) or our two-outcome qubit instrument in Theorem 6.2 in horizon 2 – yet fails positivity certification completely (K_{q}⊊K_{q}^{rec}).

(2) Quotient positivity certification (K_{q} = K_{q}^{rec}): Equivalent to ext(D_{W}) ⊆\overline{ℰ}. When N ≠

{0}, ext(D_{W} ) need not consist of rank-one projectors: for example, the projective Lüders instrument on ℂ^{3} with rank-2 projector P_{0}= |0⟩⟨0|+|1⟩⟨1| and rank-1 projector P_{1}= |2⟩⟨2|

<!-- Source PDF page 40 -->

satisfies dim W =2, dim N =7, and ext(D_{W} )={(1)/(2)P_{0}, P_{1}}=ℰ, so every record-positive class in V =Herm(ℂ^{3})/N admits a physical density-matrix representative (K_{q} =K_{q}^{rec}), even though ambient non-PSD operators such as σ_{amb}= (1)/(3)I_{3} +(|0⟩⟨1|+|1⟩⟨0|) (λ_{min}= −(2)/(3)) produce the exact same word probabilities as (1)/(3)I_{3} on all words (verified in verify_05 [5.2]).

(3) Ambient PSD certification (K̃_{q}^{rec}=𝒟(ℂ^{d})): Combines state recovery and positivity certification, and requires 𝒫_{1}(ℂ^{d}) ⊆\overline{ℰ}, which forces ℰ to be infinite whenever d ≥2.
