<!-- Source PDF page 36 -->

## 8 The arithmetic use of the two comparisons

8.1 The cost at infinity

For a test in Theorem 6.1, let m_{i} denote the prescribed mass of column i, including the identity columns. One can ask what bound the finite-place losses impose on any rescaling of the columns at infinity. The answer is particularly simple with the coefficient 1/2.

Proposition 8.1 (Column rescaling). For a fixed spanning test, (6.3) with one matrix of the required margins is equivalent to the family of inequalities

```text
∑ ∑^{(}∑^{)}1/2
ℒ+ m_{i}z_{i}≤ log |V_{ji}|^{2}e^{2zi} (z_{i}∈R). (8.1)
i j i
```

The infimum of the right side less ∑_{i}m_{i}z_{i} is precisely max_{𝒲}C_{2}(V,w) when the margins are feasible.

Proof. Let B be the product of the supported row simplices and c(w) the column sums. Maximizing C_{2}(V,w) + c(w) ·z over B gives the right side, row by row. Indeed the weights proportional to |V_{ji}|^{2}e^{2zi} attain it. The difference at any other row is half the relative entropy from this distribution, nonnegative by logt≤t−1. This proves one direction.

The set of (c(w),y) with w∈B, y≤C_{2}(V,w) is closed by compactness and convex by concavity. If a point (m,L), L finite, lies outside it, strict separation gives a linear functional with nonnegative coefficient on y, by downward closure. If that coefficient vanishes, a sufficiently small positive perturbation preserves the strict separation by boundedness of C_{2}. Divide by this coefficient to get a violation of (8.1) with L in place of ℒ. This proves the converse and the infimum formula. Infinite loss already violates the test at z=0.

This is finite convex duality, as in the weighted formulation in [1]. The change from entropy to half entropy replaces the sum of absolute values by the Euclidean norm in each row. Even when the infimum needs unbounded prices, the matrix in the primal problem exists by compactness. At z=0 the two sign columns of the sharpness proof, ignoring identity columns of mass zero by taking their prices to −∞, give 2log√2=log2. Equality pays the entire loss at 2. If there are d rows and b columns, the change of cost at any one matrix is at most dlogb/2. Thus division by an unbounded height scale erases this difference in a fixed format. There is no such conclusion from this estimate for growing formats.

<!-- Source PDF page 37 -->

Hadamard’s inequality. Take zero initial steps and a nonsingular integral matrix B=[v_{1} ··· v_{N}] of order N. Each increment is one. The identity columns have mass zero, and the remaining weights form a doubly stochastic matrix supported on the nonzero entries of B. The triangular computation at the end of Section 6 gives ℒ=log|detB| in every arithmetic object. Send the prices of the identity columns to −∞ in (8.1) and write c_{i}=e^{zi} for the other columns. Proposition 8.1 identifies (6.3) for this test with the family of inequalities

```text
∏ ∏^{(}∑^{)}1/2
|detB| c_{i} ≤ B_{ji}^{2}c^{2}_{i} (c_{1},...,c_{N}>0).
i j i
```

This is Hadamard’s inequality for every column rescaling Bdiag(c_{1},...,c_{N} ). Conversely, restoring finite identity prices only increases the right side of (8.1). The original estimate (6.2) gives the corresponding ℓ^{1} row norms. For B= ( ^{1}_{0}^{1}_{1} ) the ratio of the right side to the left side is √1+ (c_{2}/c_{1})^{2}. Its infimum is one and is never attained, although the maximizing weight matrix exists.

If instead all initial steps equal U of dimension u, the same triangular computation gives (1−u) log|detB|. For a maximizing zero-step weight matrix w^{′} on B, the matrix [uI|(1−u)w^{′}] has the required margins and its cost is

```text
(1−u)C_{2}(B,w^{′})+(N)/(2)^{(}−ulogu−(1−u)log(1−u)^{)} ≥ (1−u)log|detB|,
```

with 0 log 0 = 0. This explains why the sharp estimate holds for these tests in every object. The general theorem allows a different initial step in each row.

## 8.2 Substitution in the measured argument

We specify the use of [1] at the point where the two arithmetic constructions differ. In its field-abc and Vojta arguments one passes from preliminary existence to a full system and then equips the latter with residue compatibility. Theorem 6.1 can be substituted at the full system stage. For the ordered test take its one matrix and use

```text
C_{2}(V,w)≤A(V,w)+Ent(w).
```

All margins, including the gains in the prescribed order, stay fixed. The inequality holds also after taking positive parts. This supplies precisely (6.2) with the same local systems. The other requirements are supplied by Lemma 6.9 and the final realizations in the proof of Theorem 6.1. In particular one does not need to reverse the construction from preliminary data.

In the next step of [1] the residue realizations can be replaced so that entrywise Frobenius on a matrix over an algebraic closure of the residue field preserves the dimension of its image on a reduced rational subobject. This step retains the rational system and the integral losses. It therefore preserves the half bound. The subsequent degree theorem and degree estimates, the passage to extensions and the level argument use further inputs. In particular the latter two arguments use the same system and degree, together with estimates for integral bases and lifts, residue probes and arithmetic templates.

For orientation, write D_{F} =log| disc F|/[F : Q]. In the bounded-degree field-abc application the comparison enters a bound for the absolute height of x∈F\{0,1} by

```text
( )
1+(1)/(n+1) (R_{F}(x)+D_{F})+C([F:Q],n),
```

where n≥0 is integral and R_{F} sums log ideal norms divided by the degree at the finite primes where x or x−1 is a nonunit. The covers, denominator estimates and quantitative lifting arguments of [1] remain necessary. In its Vojta application, for bounded relative degree, the canonical and boundary heights are compared with a truncated count, a small multiple of a big height and D_{F}+O(1) off an exceptional closed set. Here the geometric comparison, duality, height normalizations and construction of the exceptional set are further parts of that proof. The substitution keeps the original order of the choices, including the exceptional set before the set of places and the Weil functions. Neither the uniform all-degree versions nor the bounded-degree versions acquire an improved final constant merely by this substitution.

<!-- Source PDF page 38 -->

## 8.3 Direct transfer from the residuals

There is also a route which stops before the choice of local laws. Use the geometry h of Theorem 4.6 over a number field K, writing n_{v}=n^{K}_{v}. Let b(t) =−tlogt−(1−t) log(1−t), with zero endpoint values. For w>0, denote by u_{w} the inverse on [0,∞] of t↦→wb(t)/(1−t), extended by +∞ at 1. The derivative on the open interval is −wlogt/(1−t)^{2}>0.

Proposition 8.2 (Unequal local accuracies). Let Y ≠0 have width w>0. At each place of a finite set Σ of finite places suppose that Y =V_{v}+E_{v}, with Y,V_{v} integral there and

```text
h(V_{v})≤h(Y)−∆_{v}, h(E_{v})≤h(Y), F_{v}(E_{v})≤e^{−av}, a_{v}>0, ∆_{v}∈[0,∞].
```

Here ∆_{v}=∞ requires V_{v}=0. Then

```text
∑n_{v}a_{v}u_{w}(∆_{v})≤∑n_{v}c^{K}_{v}(Y)≤∑n_{v}logF_{v}(Y). (8.2)
v∈Σ v/∈Σ v/∈Σ
```

Proof. For 0<∆_{v}<∞ choose 1−u_{w}(∆_{v}) <ρ<1. Subtract from Y^{m} the sum of the words with at least ρm letters V_{v}. At a fixed fraction t of such letters the geometric cost per copy is at most h(Y ) −t∆_{v}+wb(t) by the binomial bound. The drop is uniform on [ρ,1] since b(t)/t decreases and b(1−t) =b(t). Combining at most m+1 types costs o(1) per copy. The remaining terms have log norm at most −(1−ρ)ma_{v} by the ultrametric inequality. Letting ρ decrease gives c^{K}_{v}(Y ) ≤−a_{v}u_{w}(∆_{v}). For zero loss use integrality. For infinite loss Y =E_{v} suffices. Apply (4.5) with empty label list, then use zero subtractions outside Σ.

For the local approximation lemma in [11, §5], take a restriction Y →U at a single site and, at each v∈Σ, a restriction U→V_{v} back at that site with F_{v}(Y −V_{v}) ≤e^{−a}. The identity minus the composite is a map at the same site, so h(Y −V_{v}) ≤h(Y ). Integrality of V_{v} follows from that of Y . Put R=∑_{v∈Σ}n_{v} >0, Λ = ∑_{v}n_{v}log^{+}F_{v}(Y ) and u = Λ/(Ra). When u < 1, (8.2) excludes U = 0. Substituting a_{v} = a and ∆_{v}=h(Y ) −h(U) gives u_{w}(h(Y ) −h(U))≤u, hence exactly

```text
0≤h(Y)−h(U)≤wb(u)/(1−u). (8.3)
```

For instance, Λ=Ra/4 gives the cost w((4)/(3)log4−log3). The estimate in [11] is obtained there by varying the price. The word argument retains place-dependent losses and the signed norms at the remaining places. The obstruction, Witt jets, concentration estimates and gluing needed for the joint count on marked lines in [11, §§2–7] are separate arguments.
