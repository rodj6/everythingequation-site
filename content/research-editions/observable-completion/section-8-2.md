<!-- Source PDF page 55 -->

## 8.2 Accumulated Control Noise, Witness-Specific Thresholds, and Exact Half-SWAP Certification

We now inject a depolarizing channel 𝒟_{p}(ρ)=(1 −p)ρ + ptr(ρ)(I_{d})/(d) of strength p∈[0, 1] inside every unitary control branch, so that every control step incurs noise. Define the noisy control-and-readout instrument ℐ_{p,η}= {Φ^{(}_{u}^{p)}}_{u∈𝒰}∪{Φ_{m}^{(η}_{j}^{)}}_{j}^{d}_{=1} on M_{d}(ℂ) with weights (8.1) by

```text
Φ_{u}^{(p)}(ρ) := p_{u}(𝒟_{p}∘𝒱_{u})(ρ) = p_{u}[(1−p)V_{u}ρV_{u}^{∗}+ptr(ρ)(I_{d})/(d)], Φ^{(}_{m}^{η}_{j}^{)}(ρ) := qtr(ρF_{j}) ω_{j},(8.9)
```

where 𝒱_{u}(ρ) := V_{u}ρV_{u}^{∗} and F_{j} = 𝒟_{η}(P_{j}) (0 ≤ η ≤ 1; sharp projective readout is the exact special case η=0, ω_{j} =P_{j}). Note that 𝒟_{p} ∘𝒱_{u}=𝒱_{u} ∘𝒟_{p}, so placing depolarization before or after V_{u} yields the identical CP map, with explicit (d^{2}+ 1)-Kraus representation

```text
M_{u,0}:=√p_{u}(1 −p) V_{u}, M_{u,ab}:=√(p_{u}p)/(d)|e_{a}⟩⟨e_{b}| V_{u} (1 ≤a, b ≤d),
```

and exact Heisenberg adjoint Φ^{(}_{u}^{p)†}(E) = p_{u} 𝒟_{p}(V_{u}^{∗}EV_{u}), satisfying ∑_{u}Φ_{u}^{(p)†}(I_{d})+∑_{j}Φ_{m}^{(η}_{j}^{)†}(I_{d}) =

$$
I_d.
$$

<!-- Source PDF page 56 -->

Lemma 8.4 (Exact Normalized Word-Effect Law Under Accumulated Control Noise). For the instrument ℐ_{p,η} in (8.9) (0 ≤p ≤1, 0 ≤η≤1):

(a) Every pure-control word w ∈𝒰^{∗} satisfies Ê_{w} = (1)/(d)I_{d}. Every word containing at least one

measurement decomposes uniquely at its first measurement as w = u m_{j} w^{′} with control prefix u = u_{1} · · · u_{n}∈𝒰^{n} (n = |u| ≥0) and satisfies

```text
E_{w} = c_{w}[s_{n} P_{u,j}+ (1 −s_{n})(I_{d})/(d)], P_{u,j}:= V_{u}^{∗}P_{j}V_{u}, s_{n}:= (1 −η)(1 −p)^{n}, (8.10)
```

where c_{w} = (∏^{n}_{r=1}p_{ur}) qtr(ω_{j}E_{w}′) ≥ 0 (and c_{w} > 0 whenever w^{′} = ε). Hence every nonzero normalized effect of a measurement-containing word depends solely on (u, j) and is given identically by

```text
Ê_{u,j} = s_{n} P_{u,j}+ (1 −s_{n})^{I}_{d }^{d}, s_{n}= (1 −η)(1 −p)^{n}. (8.11)
```

(b) Observable span and topological compactness: Assume G = ⟨V_{u}^{∗}: u ∈𝒰⟩ acts transitively on 𝒫_{1}(ℂ^{d}). For every 0 ≤ p < 1 and 0 ≤ η < 1, tomographic completeness remains completely intact (W = Herm(ℂ^{d}), N = {0}). At p = 1 with 0 ≤ η < 1, W = span{P_{1}, . . . , P_{d}} (dim W = d, diagonal tomography only); every positive-length control prefix (n≥1) yields Ê_{u,j} = (1)/(d)I_{d}, so the normalized effect set ℰ_{1,η} ={(1)/(d)I_{d}, F_{1}, . . . , F_{d}} is finite (hence trivially compact and closed with no accumulation points). Whenever 0 < p < 1 and 0 ≤η< 1, s_{n}→0 strictly monotonically through positive values as n →∞, so ℰ_{p,η} ={(1)/(d)I_{d}} ∪{ ̂E_{u,j} :u∈𝒰^{∗},j ∈{1, . . . , d}} is infinite, compact, and already closed, with (1)/(d)I_{d} as its sole accumulation point.

Proof. (a) Since 𝒟_{p}(I_{d}) = I_{d}, pure-control words preserve ℝ_{>0}I_{d}. For w= um_{j}w^{′}, Φ^{(}_{m}^{η}_{j}^{)†}(E_{w}′) = qtr(ω_{j}E_{w}′) 𝒟_{η}(P_{j}). For any V ∈U(d) and s ∈[0, 1], 𝒟_{p}(V^{∗}(sP +(1−s)(I_{d})/(d))V ) = (1−p)s V^{∗}PV + (1−(1−p)s)(I_{d})/(d). Inducting across the n control factors u_{n}, . . . , u_{1} yields (8.10), and since tr(s_{n}P_{u,j}+ (1 −s_{n})(I_{d})/(d)) = 1, dividing by tr E_{w}= c_{w}> 0 gives (8.11).

(b) If 0 ≤ p < 1 and 0 ≤ η < 1, then s_{n} = (1 −η)(1 −p)^{n} > 0 for every finite n ≥ 0. Since I_{d} ∈ W and Ê_{u,j} ∈ W, we get P_{u,j} = s^{−}_{n}^{1}( ̂E_{u,j}− (1−sn)/(d)I_{d}) ∈ W for all u ∈𝒰^{∗} and j. Because W is finite-dimensional (closed) and G is transitive on 𝒫_{1}(ℂ^{d}), 𝒫_{1}(ℂ^{d})⊆W, forcing W =Herm(ℂ^{d}) and N ={0}. At p=1 with 0≤η<1, s_{0} =1 −η>0 while s_{n} =0 for all n≥1, so every positive-length control prefix yields Ê_{u,j} = (1)/(d)I_{d}, giving W =span{P_{1}, . . . , P_{d}} and the finite normalized effect set ℰ_{1,η}= {(1)/(d)I_{d}, F_{1}, . . . , F_{d}} (which is compact and closed with no accumulation points; at η =1, ℰ_{p,1} ={(1)/(d)I_{d}} for every p∈[0, 1]). Finally, when 0<p<1 and 0 ≤η< 1, we have ‖Ê_{u,j} −(1)/(d)I_{d}‖_{op}= (d−1)/(d)s_{n}= (d−1)/(d)(1 −η)(1 −p)^{n}, which is strictly positive and strictly decreasing in n ≥0 (and 𝒰≠ ∅ since G is transitive). Thus ℰ_{p,η} contains infinitely many distinct elements converging to (1)/(d)I_{d} as n →∞, while only finitely many pairs (u, j) occur at each fixed n; hence every infinite sequence of distinct elements in ℰ_{p,η} converges to (1)/(d)I_{d}∈ℰ_{p,η}, proving that ℰ_{p,η} is compact and closed with (1)/(d)I_{d} as its sole accumulation point.

We now determine the exact witness-specific critical control-noise level for any fixed trace-one candidate σ∈Herm(ℂ^{d}). For each control prefix u ∈𝒰^{n} (n ≥0) and j∈{1, . . . , d}, write the noiseless pure-state expectation

```text
x_{u,j}(σ) := tr(σP_{u,j}) = ⟨e_{j}|V_{u}σV_{u}^{∗}|e_{j}⟩, µ_{n}(σ) :=_{u∈𝒰n}min_{, 1≤j≤d}x_{u,j}(σ).
```

By Lemma 8.4(a), tr(σÊ_{u,j}) = s_{n}x_{u,j}(σ) +(1−sn)/(d), so detection tr(σÊ_{u,j}) < 0 is equivalent to

$$
(1-\eta)(1-p)^n(1-d\,x_{u,j}(\sigma))>1.\tag{8.12}
$$

<!-- Source PDF page 57 -->

Theorem 8.5 (Exact Witness-Specific Control-Noise Threshold and Finite Attainment). Let ℐ_{p,η} (0≤η <1) satisfy the assumptions of Lemma 8.4 with G acting transitively on 𝒫_{1}(ℂ^{d}), and let σ∈Herm(ℂ^{d}) satisfy tr σ= 1.

(a) Zero-control detection: If µ_{0}(σ) = min_{1≤j≤d}⟨e_{j}|σ|e_{j}⟩< −(η)/(d(1−η)), then σ is detected by the

length-1 readout word m_{j} for every control noise strength p ∈[0, 1] (including p = 1).

(b) Sub-threshold survival: If λ_{min}(σ)≥−(η)/(d(1−η)), then σ survives all words of ℐ_{p,η} for every

$$
p\in[0,1].
$$

(c) Interior threshold, finite attainment, analytic cutoff, and equality behavior: Suppose µ_{0}(σ) ≥

−(η)/(d(1−η)) and λ_{min}(σ) < −(η)/(d(1−η)). For each control length n ≥1, define

$$
p_n(\sigma;\eta):=\begin{cases}1-\big[(1-\eta)(1-d\,\mu_n(\sigma))\big]^{-1/n},&\text{if }(1-\eta)(1-d\,\mu_n(\sigma))>1,\\0,&\text{if }(1-\eta)(1-d\,\mu_n(\sigma))\le1,\end{cases}\tag{8.13}
$$

and set p_{∗}(σ; η) := sup_{n≥1} p_{n}(σ; η). Then:

(i) p_{∗}(σ; η) ∈ (0, 1), and for every p_{0} ∈ (0, p_{∗}(σ; η)] (in particular, for p_{0} := 1 −[(1 − η)(1 −d x_{u0,j0}(σ))]^{−1/|u0|}∈(0, p_{|u0|}(σ; η)] supplied by any detecting word (u_{0}, j_{0}) with |u_{0}| ≥ 1 and (1 −η)(1 −d x_{u0,j0}(σ)) > 1), every control length n > N_{cut}(p_{0}) obeys p_{n}(σ; η) < p_{0}, where

```text
N_{cut}(p_{0}) := (log (1 −η)(1 + d|λ_{min}(σ)|))/(log((1)/(1−p_{0})))( ). (8.14)
```

(ii) Consequently, the supremum is always attained as a finite maximum p_{∗}(σ; η) = p_{n}∗(σ; η)>0 by some legal word (u^{∗}, j^{∗}) with 1≤|u^{∗}|≤⌊N_{cut}(p_{0})⌋ and

$$
(1-\eta)(1-d\,x_{u^*,j^*}(\sigma))>1.
$$

(iii) σ is detected by ℐ_{p,η} if and only if 0 ≤p < p_{∗}(σ; η); at exact equality p = p_{∗}(σ; η) and for all p>p_{∗}(σ; η), σ survives all words of ℐ_{p,η} (with exact equality tr(σÊ_{u}∗_{,j}∗)=0 at p = p_{∗}(σ; η)).

Proof. (a) At n = 0, s_{0} = 1−η is independent of p, so (8.12) holds for all p ∈ [0, 1] iff

$$
\langle e_j|\sigma|e_j\rangle<-\frac{\eta}{d(1-\eta)}.
$$

(b) For every n ≥ 0 and p ∈ [0, 1], s_{n} ≤ 1−η and x_{u,j}(σ) ≥ λ_{min}(σ) ≥−(η)/(d(1−η)), so

(1 −η)(1 −p)^{n}(1 −d x_{u,j}(σ)) ≤(1 −η)(1 +(η)/(1−η)) = 1, giving tr(σ ̂E_{u,j}) ≥0 for all (u, j).

(c) Note first that for every n ≥1, µ_{n}(σ) ≤ (1)/(d) (since ∑^{d}_{j=1}x_{u,j}(σ) = tr σ= 1), and defining p_{n}(σ; η) piecewise in (8.13) avoids division by zero at µ_{n}(σ) = (1)/(d) (where (1−η)(1−dµ_{n}(σ)) = 0 ≤ 1). Writing A_{n}:= (1−η)(1−dµ_{n}(σ)), we verify that for every p ∈[0, 1], a length-n word detects σ (i.e., (1 −p)^{n}A_{n}>1 by (8.12)) if and only if p<p_{n}(σ; η): if A_{n}≤1, then (1 −p)^{n}A_{n}≤1 for all p∈[0, 1] (no detection at length n, matching p<0=p_{n} being false); if A_{n} >1, then p_{n}(σ; η) = 1 −A_{n}^{−1/n}∈(0, 1) and (1 −p)^{n}A_{n}> 1 ⇐⇒ 1 −p > A^{−}_{n}^{1/n} ⇐⇒ p < p_{n}(σ; η).

Because µ_{0}(σ) ≥−(η)/(d(1−η)), no n = 0 word detects σ (nor does any pure-control word, which

yields (1)/(d) > 0). Since G acts transitively on 𝒫_{1}(ℂ^{d}) and λ_{min}(σ) < −(η)/(d(1−η)), Theorem 8.1(b)(iii) guarantees a finite word (u_{0}, j_{0}) with x_{u0,j0}(σ) < −(η)/(d(1−η)) (necessarily |u_{0}| ≥1), so (1 −η)(1 −

d x_{u0,j0}(σ))>1, yielding p_{0} :=1 −[(1 −η)(1 −d x_{u0,j0}(σ))]^{−1/|u0|} ∈(0, p_{|u0|}(σ; η)] and hence p_{∗}(σ; η)≥p_{0} >0. Since λ_{min}(σ)<−(η)/(d(1−η)) ≤0, we have (1 −η)(1 + d|λ_{min}(σ)|)>1, so the universal decay ceiling

```text
p_{n}(σ; η) := 1 −[(1 −η)(1 + d|λ_{min}(σ)|)]^{−1/n} ∈ (0, 1)
```

<!-- Source PDF page 58 -->

is strictly positive for every n≥1. Moreover, p_{n}(σ; η)≤p_{n}(σ; η) in both branches of (8.13): trivially when p_{n}(σ; η) = 0 < p_{n}(σ; η), and via µ_{n}(σ) ≥ λ_{min}(σ) = −|λ_{min}(σ)| when A_{n} > 1. For any p_{0}∈(0, p_{∗}(σ; η)], rearranging p_{n}(σ; η) < p_{0} yields (1−p_{0})^{n}< [(1−η)(1+d|λ_{min}(σ)|)]^{−1}, which is strictly equivalent to n>N_{cut}(p_{0}) in (8.14). Because only the finitely many lengths 1 ≤ n ≤⌊N_{cut}(p_{0})⌋ can satisfy p_{n}(σ; η) ≥ p_{0}, and 𝒰^{n}× {1, . . . , d} is finite for each n, the supremum is attained at some 1 ≤ n^{∗} ≤⌊N_{cut}(p_{0})⌋ with p_{n}∗(σ; η) = p_{∗}(σ; η) ≥ p_{0} > 0, forcing A_{n}∗ > 1 and giving a legal word (u^{∗}, j^{∗}) ∈𝒰^{n∗} ×{1, . . . , d} attaining µ_{n}∗(σ) with (1 −η)(1 −d x_{u}∗_{,j}∗(σ))=A_{n}∗ >1. Finally, for any p∈[0, 1], (8.12) holds for some (u, j) with |u| ≥1 iff p < p_{n}(σ; η) for some n ≥1, iff p < max_{n≥1} p_{n}(σ; η) = p_{∗}(σ; η). Thus at p = p_{∗}(σ; η) and for all p>p_{∗}(σ; η), every word satisfies tr(σÊ_{w})≥0, with exact equality tr(σÊ_{u}∗_{,j}∗)=0 at p = p_{∗}(σ; η).

Theorem 8.5(c) makes exact all-word threshold certification finitely decidable once a good short detecting word is known: a detecting word yields a lower bound p_{0}, while (8.14) rules out all longer words analytically. Applying this directly to half-SWAP (σ_{EW}= (1)/(2)𝔽) produces exact closed-form thresholds across all of our two-qubit instruments.

Theorem 8.6 (Exact All-Word Control-Noise Thresholds for Half-SWAP). Let σ_{EW} = (1)/(2)𝔽 on M_{4}(ℂ) (tr σ_{EW} = 1, λ_{min}(σ_{EW}) = −(1)/(2)). Consider any two-qubit control-noise instrument ℐ_{p,η} whose control set 𝒰 is one of the four Sp(2) subsets 𝒰_{1}, . . . , 𝒰_{4} (Theorem 7.4(c)), the full 5-control set {e, A_{Y} , A_{Z}, B_{Y} , B_{Z}} (Theorem 7.1), or the symmetric 10-control set {b, b^{−1}} (Theorem 7.8(b)), paired with the four computational-basis measure-and-prepare readouts (8.9).

(a) Exact length-≤2 reduction for any rotation angle θ: µ_{0}(σ_{EW}) = µ_{1}(σ_{EW}) = 0 (no length-0

or length-1 control prefix detects σ_{EW}), and the exact minimum over all length-2 control prefixes is

$$
\mu_2(\sigma_{\mathrm{EW}})=-\frac12\sin^2(2\theta),\tag{8.15}
$$

attained by A_{Z} e m_{01} (for 𝒰_{1}, 𝒰_{2}, 𝒰_{4}, 5-control, and 10-control) and B_{Z} e m_{10} (for 𝒰_{2}, 𝒰_{3}, 𝒰_{4}, 5-control, and 10-control).

(b) Exact certified threshold for Gaussian-rational instruments (θ= arccos(3/5)): Under sharp

readout (η= 0), the exact all-word critical control-noise threshold across all six Gaussian-rational instruments above is

```text
p_{∗}(σ_{EW}; 0) = 1 −(25)/(√1777) ≈ 0.4069431933, (8.16)
```

certified by N_{cut} ≈2.102748<3 (the exact integer inequality 9 · 625^{3} =2,197,265,625< 5,611,284,433=1777^{3} rules out every word of control length n≥3). With fixed readout blur η, the closed-form formula

```text
p_{∗}(σ_{EW}; η) = 1 −√_{1777(1}^{25}_{ −η)}
```

remains exact over the entire interval 0 ≤ η < 1 − (9·625^{3})/(1777^{3}) = (3,414,018,808)/(5,611,284,433) ≈ 0.60842020.

By contrast, for (1152)/(1777) ≈ 0.648284 ≤ η < (2)/(3), length-2 words no longer detect σ_{EW}, while longer words still do (e.g., at η =0.65, the length-6 control word A_{Z}e^{2}A^{2}_{Z}em_{01} achieves x≈−0.472129<−(0.65)/(1.4) and p_{6} ≈0.001819). More strongly, for every Gaussian-rational alphabet above, every optimal control length n^{∗}(η) (and indeed every detecting control length) diverges to +∞ as η↑ (2)/(3).

(c) Exact certified threshold for the golden-angle instruments (θ= πτ): Under sharp readout

(η=0), across all six golden-angle alphabets above (𝒰_{1}, . . . , 𝒰_{4}, 5-control, and symmetric 10-control), the exact all-word threshold is

```text
p^{gold}_{∗} (σ_{EW}; 0) = 1 −(1 + 2 sin^{2}(2πτ))^{−1/2} ≈ 0.2769125150, (8.17)
```

<!-- Source PDF page 59 -->

attained at n = 2 by A_{Z} e m_{01} or B_{Z} e m_{10} (µ_{2} = −(1)/(2)sin^{2}(2πτ) ≈−0.228144). This is certified rigorously by the exact cutoff (1 + 2 sin^{2}(2πτ))^{2} > 3 (N_{cut} ≈ 3.388425 < 4) together with 50-digit interval-arithmetic certification of all 4·10^{3}= 4,000 length-3 pairs of the symmetric 10-control alphabet (max(1−4x_{u,j})^{2}≤5.50281395 < 6.99608263 ≤(1−4µ_{2})^{3}, i.e. µ_{3}=cos(2πτ) sin^{2}(2πτ)≈−0.336452, p_{3}≈0.247391<p_{2}). Notably, this short word tolerates 9.75× more control noise per step than the length-39 noiseless constructive word w_{EW} of Theorem 7.8(a) (n = 38, x ≈−0.497128, tolerance p_{38}≈0.028399).

Proof. (a) At n = 0, ⟨ab|σ_{EW}|ab⟩ = (1)/(2)δ_{ab} ∈{0,(1)/(2)}, so µ_{0}(σ_{EW}) = 0. Because σ_{EW} ∈ SEP^{∗} is nonnegative on every product state, every local control prefix yields x_{u,j} ≥ 0. For u = e^{±1}, V_{e}^{∓1}|00⟩ = cos θ|00⟩∓i sin θ|11⟩ gives (1)/(2), while V_{e}^{∓1}|01⟩ = cos θ|01⟩∓i sin θ|10⟩ gives ℜ(cos θ(∓i sin θ)) = 0 (identically for |11⟩, |10⟩), proving µ_{1}(σ_{EW}) = 0.

At n = 2, observe the exact commutation identity [𝔽, X⊗X] = 0, whence V_{e} σ_{EW} V_{e}^{∗} = σ_{EW}. Consequently, any length-2 prefix starting with u_{1} = e^{±1} reduces to a length-1 prefix: ⟨e_{j}|V_{u2}V_{u1}σ_{EW}V_{u}^{∗}_{1}V_{u}^{∗}_{2}|e_{j}⟩= ⟨e_{j}|V_{u2}σ_{EW}V_{u}^{∗}_{2}|e_{j}⟩≥0. Similarly, two local controls keep the state separable (x≥0), and u_{1}, u_{2}∈{e, e^{−1}} reduce to n≤1. Thus negative expectations at n= 2 can arise only when u_{1} is local and u_{2}∈{e, e^{−1}}. For u=A_{Z}e and j=01, restricting to the invariant odd-parity subspace span{|01⟩, |10⟩} (where X⊗X→→σ_{x}, Z⊗I→→σ_{z}, σ_{EW}→→ (1)/(2)σ_{x}) gives

$$
V_{A_Z}^*V_e^*|01\rangle=e^{+i\theta}\cos\theta|01\rangle-i e^{-i\theta}\sin\theta|10\rangle,
$$

whence x_{AZe,m01}(σ_{EW}) = ℜ(e^{−iθ}cos θ · (−ie^{−iθ}sin θ))= −cos θ sin θ sin(2θ) = −(1)/(2)sin^{2}(2θ) (and symmetrically for B_{Z}em_{10}). Exhaustive symbolic evaluation of all 64 triples (u_{1}, u_{2}, j) with u_{1} local and u_{2}∈{e, e^{−1}} confirms that every expectation lies in

```text
{(1)/(2),_{2 }^{1}cos^{2} θ,^{1}_{2 }sin^{2} θ, +1_{2 }sin^{2}(2θ), −^{1}_{2 }sin^{2}(2θ)}
```

(verify_06 [6.3]), proving (8.15).

(b) For θ = arccos(3/5), sin(2θ) = (24)/(25), so µ_{2}(σ_{EW}) = −(288)/(625) and 1 −4µ_{2} = (1777)/(625), yielding p_{2}(σ_{EW}; η)=1 −[(1 −η)(1777)/(625)]^{−1/2}=1 −(25)/(√1777(1−η)). Since 1 + 4|λ_{min}(σ_{EW})|=3, the analytic

cutoff (8.14) satisfies N_{cut}(p_{2}) < 3 iff (1−η)·3 <((1−η)(1777)/(625))^{3/2}, i.e., 1−η> (9·625^{3})/(1777^{3}) = (2,197,265,625)/(5,611,284,433).

At η=0, 1> (9·625^{3})/(1777^{3}) holds with huge margin (N_{cut} =2.102748<3), ruling out all n≥3 and

certifying (8.16) (and exactness on 0 ≤η< 1 −(9·625^{3})/(1777^{3}) ). For η≥ (1152)/(1777), (1 −η)(1777)/(625) ≤1, so p_{2}= 0; at η= 0.65, direct evaluation of A_{Z}e^{2}A^{2}_{Z}em_{01} gives x ≈−0.472129 < −(0.65)/(1.4) (verify_06 [6.3]).

To prove optimal-length divergence as η↑ (2)/(3), observe that for θ= arccos(3/5), every generator V_{u} and V_{u}^{∗} in the symmetric 10-control alphabet has all matrix entries in the ring ℤ[i,(1)/(5)] (since cos θ = (3)/(5), sin θ = (4)/(5), and the Pauli factors have entries in {0, ±1, ±i}). Hence for every finite control word u ∈𝒰^{∗} and every computational basis vector |e_{j}⟩, the unit vector |ψ⟩ := V_{u}^{∗}|e_{j}⟩ belongs to (ℤ[i,(1)/(5)])^{4}. The −(1)/(2) eigenspace of σ_{EW} = (1)/(2)𝔽 is one-dimensional and spanned by the singlet |Ψ^{−}⟩= \frac{1}{\sqrt{2}}(|01⟩−|10⟩), so x_{u,j}(σ_{EW})=⟨ψ|σ_{EW}|ψ⟩=−(1)/(2) holds if and

only if |ψ⟩= e^{iϕ}|Ψ^{−}⟩ for some phase ϕ ∈ℝ, which forces |ψ_{1}|^{2}= |ψ_{2}|^{2}= (1)/(2). Writing ψ_{1}= (a+bi)/(5^{k}) with a, b ∈ℤ and k≥0, this requires 2(a^{2}+b^{2}) = 5^{2k}, which is impossible modulo 2 because the left-hand side is even and 5^{2k} is odd. Therefore x_{u,j}(σ_{EW})>−(1)/(2) strictly for every finite (u, j). For any fixed length bound N ≥0, the finite set ∪^{N}_{n=0}(𝒰^{n}×{1, . . . , 4}) attains a strict minimum m_{N} :=min_{0≤n≤N} µ_{n}(σ_{EW})>−(1)/(2). Because −(η)/(4(1−η)) ↓−(1)/(2) as η ↑ (2)/(3), for every η ∈((−4m_{N})/(1−4m_{N}),(2)/(3)) we have µ_{n}(σ_{EW}) ≥ m_{N} > −(η)/(4(1−η)), hence (1 −η)(1 −4µ_{n}(σ_{EW})) < 1 and p_{n}(σ_{EW}; η) = 0 for all 0≤n≤N. Meanwhile Theorem 8.5(c) ensures p_{∗}(σ_{EW}; η)>0 is attained at a finite optimal length n^{∗}(η) for every η < (2)/(3); consequently every detecting word (and in particular every optimal length n^{∗}(η)) satisfies n^{∗}(η) > N, proving n^{∗}(η) →∞ as η↑ (2)/(3).

(c) For θ = πτ, (8.15) gives µ_{2} = −(1)/(2)sin^{2}(2πτ), attained in all six alphabets since each contains A_{Z}e or B_{Z}e. To certify N_{cut}(p_{2}) < 4 rigorously, note that N_{cut}(p_{2}) = log(3)/ log(1/(1−

<!-- Source PDF page 60 -->

p_{2})) < 4 ⇐⇒ (1−4µ_{2})^{2}= (1+2 sin^{2}(2πτ))^{2}> 3. Writing 2πτ −π= π(√5−2) =: x, the exact inequalities 2.236 <√5 < 2.237 (2.236^{2}= 4.999696 < 5 < 5.004169 = 2.237^{2}) and 3.141 < π< 3.142 imply 0.74<3.141 × 0.236<x<3.142 × 0.237< (π)/(4). Since sin is strictly increasing on (0,(π)/(2)) and satisfies sin t > t−t^{3}/6 there, | sin(2πτ)| = sin x > 0.74−0.74^{3}/6 = 0.67246 · · · > 0.67, whence 1+2 sin^{2}(2πτ) > 1+2(0.67)^{2}= 1.8978 and (1+2 sin^{2}(2πτ))^{2}> 1.8978^{2}= 3.60164484 > 3, rigorously certifying N_{cut}(p_{2}) < 4 and ruling out all n ≥4.

At n = 3, every one of the six claimed alphabets is a subset of the symmetric 10-control alphabet 𝒰_{10}, so certifying p_{3} < p_{2} on 𝒰_{10} certifies all six alphabets simultaneously. Note that by (8.13), p_{3} < p_{2} holds iff (1−4x_{u,j})^{2} < (1−4µ_{2})^{3} for all 4·10^{3} = 4,000 pairs (u, j) ∈𝒰_{10}^{3} ×{1, . . . , 4} (indeed, 1−4x_{u,j} ≤ 0 is immediate, while for 1−4x_{u,j} > 0 we compare (1 −4x_{u,j})^{1/3} < (1 −4µ_{2})^{1/2}). Analytically, any triple with u_{1} ∈{e, e^{−1}} reduces via [V_{e}, 𝔽] = 0 to n = 2 (so x_{u,j} ≥ µ_{2}, giving (1 −4x_{u,j})^{2} ≤ (1 −4µ_{2})^{2} < (1 −4µ_{2})^{3}), and any triple of three local controls gives x_{u,j} ≥ 0 (since σ_{EW} ∈ SEP^{∗}), reducing the check to 4 · 8 · (10^{2}−8^{2})=1,152 nontrivial pairs. Exhaustive 50-digit rigorous interval-arithmetic evaluation (mpmath.iv in verify_06 [6.3]) across all 4,000 length-3 pairs of 𝒰_{10} certifies the strict enclosures µ_{2}∈[−0.2281435689, −0.2281435688], p_{2}∈[0.2769125149, 0.2769125150], N_{cut}(p_{2}) ∈ [3.388424954, 3.388424955]<4, min x_{u,j} ≥−0.3364519348 (attained symbolically by A_{Z}e^{2}m_{10} at cos(2πτ) sin^{2}(2πτ)), and max_{(u,j)}(1 −4x_{u,j})^{2} ≤ 5.502813949 < 6.996082630 ≤ (1 −4µ_{2})^{3} (equivalently p_{3} ≤ 0.2473913681 < 0.2769125149 ≤ p_{2}), rigorously certifying (8.17) across all six golden-angle alphabets.
