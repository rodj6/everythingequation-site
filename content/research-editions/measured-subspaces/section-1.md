<!-- Source PDF page 4 -->

## 1 The arithmetic object and its construction

An integral matrix can lose rank on reduction modulo a prime. Even the matrix [2] sends a rational line onto itself and becomes zero in characteristic two. With ordinary rank, the loss in this example is one. We seek a system in which the same calculation can be made on a subspace of any dimension between zero and one, the loss at each prime has a local interpretation, and one global functional controls the cost of carrying out many such operations together.

The system has a second feature. Certain families of nested subspaces have dimensions given by Gaussian tails. Their intersections also have prescribed laws. Thus one can perform linear algebra on a family of subspaces whose sizes vary continuously, while retaining the integral matrix that produced an image. Keeping the matrix matters. The maps [1] and [2] give identical images over ℚ and different local losses.

1.1 Main statement

Write A for an arithmetic object as in Definition 2.16. It contains a measured system of rational subspaces with filtrations and symmetries, a place at each prime ℓ and a reduction to a system over 𝔽_{P} at each prime P . Write 𝒰 for its individual generating filtration steps, L_{ℓ} for the map to the local integral system, and d for an Arakelov degree as in Definition 2.17. The symbol M_{C}(A,d) means C≥0 and the conjunction of (M1)–(M9) of Definition 2.25, including the specified uniformity in all their parameters. Logarithms are natural unless a base is indicated.

The proof of existence uses the four-cycle obstruction of Theorem 3.59. Its main finite construction is

Proposition 3.56. We first state all three conclusions together to distinguish what is proved for the constructed object from what holds for every object satisfying the axioms.

Theorem 1.1 (Existence, degree and comparison).

(i) There exists an arithmetic object A such that

```text
L_{ℓ}(U∨U^{′})=L_{ℓ}U∨L_{ℓ}U^{′} foreveryprimeℓandallU,U^{′}∈𝒰.
```

(ii) Every arithmetic object A admits a degree d.

(iii) For every arithmetic object A and every degree d on that object, M_{2000}(A,d) holds.

Consequently there exist A and a degree d on A satisfying all nine estimates with C=2000, with the same A enjoying the join identity in (i).

Proof by composition. By Theorems 3.59 and 4.12 we obtain a closed family of tensor values and a distinguished member with the simultaneous finite-prime estimate. Retain these data together. These supply the hypotheses of Theorem 5.33, hence a binary preliminary model. Apply Theorem 6.25 to that model and choose the witness with its additional join identity. This gives (i).

For (ii), start afresh with any A of Definition 2.16. These are precisely the data required by Theorem 7.19. For (iii), take any such A equipped with any d of Definition 2.17 and use Theorem 8.16 at 2000. Apply (ii) to the witness of (i), then (iii) to the resulting pair.

There are two reasons to keep the quantifiers separate. The join identity is an extra property of the chosen system. It need only be checked for pairs of individual steps. The comparison theorem, on the other hand, applies even if the choice of degree is changed. There is no assertion of uniqueness of either A or d.

## 1.2 Dimension and probability in a single lattice

The rational system selects a family 𝒮_{I} of subspaces of W^{I} for each finite set I, including the empty set. It admits intersections S∧T , sums S∨T , and images and inverse images under rational matrices. Its dimension µ is normalized by µ(W ) =1. The rules of Definition 2.3 give, for S,T ∈𝒮_{I} and a rational matrix t with column set I,

```text
µ(S∨T)+µ(S∧T)=µ(S)+µ(T), µ(tS)=µ(S)−µ(S∩kert).
```

Indeed the relative size of S over T is µ(S) −µ(S∧T ). Taking the identity matrix in the image rule makes this µ(S∨T ) −µ(T ), and taking the target subspace zero for t gives the second formula. A strict inclusion strictly

<!-- Source PDF page 5 -->

increases dimension. This permits an argument by comparison of dimensions even when the dimensions are real.

A one-coordinate filtration y is a decreasing family of steps y(a) ∈𝒮_{1}, with the left continuity and tail conditions of Definition 2.5. The convention is µ(y(a))=ℙ{Z≥a} for the associated real random variable Z. In particular the zero filtration equals ⊤ on a≤0 and ⊥ above zero. Its step at zero is the whole space.

The generators F_{x} are indexed by paths of partitions. A state has one letter at each coordinate (a,b) ∈ Y =ℕ^{2}, with a+2 possible letters. On a finite block I give the words equal probability. An admissible path x coarsens partitions with time. Its restriction to the block records the equivalence relation x_{I}(t) of Definition 2.9. If H_{I} denotes the entropy of a partition under the uniform law, the inverse profile τ_{x,I}(h) records the last time up to which H_{I}(x_{I}(t))≥h, for positive h up to the initial entropy. For two admissible paths x,x^{′} supported on I whose restricted partitions together form a chain, the Gram matrix of the two profiles in L^{2}(dh) gives the covariance matrix of a centered Gaussian pair. The dimension µ(F_{x}(s) ∧F_{x}′(t)) is its upper rectangle probability at (s,t). For arbitrary admissible pairs one still has a Gaussian law, with the covariance specified only existentially in the general clause of Definition 2.11.

One binary coordinate. Take I={(0,0)} and x=e_{I}. The restricted partition distinguishes the two letters through time 1 and identifies them thereafter. Its entropy is log 2 through time 1 and then zero. The inverse profile is 1 on (0,log2]. Applying the compatible-pair rule to this path twice, with both variables equal to √log2Z_{1} for a standard normal Z_{1}, gives

```text
µ(F_{eI}(s))=ℙ{√log2Z_{1}≥s}.
```

The normal density is positive and has integral one, so the right side ranges over (0,1). Including ⊥ and ⊤ gives the full interval. The step U=F_{eI}(0) has dimension 1/2. For I^{′}={(0,1)} let U^{′}=F_{eI′}(0). Since the blocks are disjoint, the rational product law gives µ(U∧U^{′}) =1/4 by identifying the one-entry array space U⊙U^{′} with U∧U^{′}. Hence µ(U∨U^{′}) =3/4. This calculation uses the product law on disjoint blocks. Two arbitrary steps of dimension 1/2 can even coincide.

The group G permutes the words of finite blocks, fixing the exterior. Each finite list of renamings acts on the union of its blocks and therefore generates a finite group. Equivariance allows a whole finite configuration of generators to move together. The spaces 𝒟_{I} obtained by finitely many lattice and matrix operations from generating steps and zero are dense among the selected spaces in the distance µ(S∨T ) −µ(S∧T ).

1.3 Where arithmetic enters

At a prime ℓ, the integral image of L_{ℓ}S can be smaller than the local representative of the rational image tS. For finite coordinate sets, an integral matrix t of the corresponding size and a selected rational S, the loss is

```text
tL_{ℓ}S≤L_{ℓ}(tS), δ_{ℓ}(t,S)=rel_{ℓ}^{(}L_{ℓ}(tS),tL_{ℓ}S^{)}.
```

At a prime P the residue map r_{P} preserves dimension, and t^{¯}r_{P}S≤r_{P} (tS). The dimension difference in this inclusion is at most δ_{P} (t,S). Thus the order of the arguments of the local relative size is essential.

The matrix [2]. Take any S∈𝒮_{1}. Rationally 2S=S. At every odd prime the valuation of 2 is zero, so the local scalar rule gives 2L_{ℓ}S=L_{ℓ}S. At 2 it gives 2L_{2}S=τ_{1}L_{2}S, where τ_{1} contracts by one unit. Purity and the rank prescription of Definitions 2.14 and 2.16 give

```text
δ_{2}([2],S)=rel_{2}(L_{2}S,L_{2}S∧τ_{1}o)=rel_{2}(L_{2}S,τ_{1}o)=µ(S).
```

The reduced matrix is zero in characteristic two, so the entire local loss occurs in the residue dimension as well. At the binary step U above, the sum of the losses weighted by logℓ is (1)/(2)log2. The same computation gives zero at S=⊥.

For general matrices, the arithmetic object includes an inequality involving all primes at once. Starting with a product of generating steps, adjoin integral columns one by one until the rational span is full. Each local comparison asks how much larger the new representative is than the join of the old one with the local column. The weighted sum of these discrepancies is bounded by

```text
ℋ(V,w)= ∑ w_{ji}log(|V_{ji}|)/(w_{ji}),
wji>0
```

<!-- Source PDF page 6 -->

where V is the identity augmented by the columns. The same weights work for all primes. Their row sums are one and their column sums are the initial step dimensions followed by the successive dimension gains. The logarithm of a coefficient accounts for its size and the term −w_{ji}logw_{ji} for the distribution of weight within its row.

The degree d is a real function on selected subspaces of all finite powers. Its laws apply on the generated spaces. There it is nonpositive, additive on external sums and invariant under G and coordinate reindexing. For U∈𝒰 the entropy bound gives

```text
0≤−d(U)≤H_{bin}(µ(U)), H_{bin}(s)=−slogs−(1−s)log(1−s)
```

with 0 log 0 = 0. The two extreme spaces occur as steps of the neutral path, whose inverse profile vanishes. They therefore have degree zero. A filtration y of finite step range with all steps generated has the nonnegative cost

```text
∫
D(y)=−_{ℝ}d(y(a))da.
```

Indeed both extremal steps are attained by finiteness of the chain and the endpoint axioms, leaving a bounded step function of bounded support in this integral.

For generated S the sum Λ(t,S) =∑_{ℓ}(logℓ)δ_{ℓ}(t,S) is finite. If t is injective on the integral coordinate module, the degree inequality reads

```text
−d(tS)+Λ(t,S)≤−d(S)+µ(S)logM(t)+s(t).
```

Here M(t) is the maximum absolute entry, zero for an empty matrix, and s(t) sums over the rows the logarithm of one plus the number of nonzero entries. We use log 0 = 0 in totalized expressions. In the [2] example the term µ(S) logM(t) exactly pays for the local loss, leaving the row allowance log2 unused. A second inequality for cutting a space by coordinate projection controls both the image and the kernel. These two rules let one compare costs before and after imposing linear conditions.

1.4 Reading the nine estimates

The first three clauses of Definition 2.25 concern filtrations directly. Clause (M1) bounds the cost of a rounded and truncated generating filtration independently of its truncation radius. Clause (M2) controls the sum y⊞z, twice the filtration midpoint. For finite generated filtrations on a common grid of mesh δ and radius R, 0<δ≤R, its sign convention is

```text
D(y⊞z)+∑(logℓ)ϵ_{ℓ}(y,z)≤D(y)+D(z)+CRlog(2R/δ).
ℓ
```

The local term measures the loss in forming the joins of step intersections defining this sum. Clause (M3) bounds the negative of a locally corrected cost when the local points satisfy specified symmetries on disjoint blocks and the weighted distances in each block are bounded.

For (M4)–(M8) the input is a bounded integral configuration E as in Definition 2.21. Each matrix g_{v}∈ SL_{2}(ℤ) gives two linear forms. In those coordinates a homogeneous polynomial with coefficients in W must have its jth coefficient in z_{v}(R_{v}−j), where z_{v} is a finite generated filtration on the integer grid of radius R_{v}. Intersect the resulting conditions for all v. The ordinary evaluation E(p) at an off-node pair p is obtained by evaluating the allowed forms, with the length of the coefficient list varying with the filtration threshold. The nodes are the directions where one of the first forms vanishes. Extended evaluation E^{h}(p) incorporates divisibility by a fixed product of powers of those forms and also applies at the nodes.

Write m=∑_{v}R_{v} and let H bound the absolute matrix entries. For a primitive integer pair p= (p_{1},p_{2}) off the nodes, (M4) gives

```text
D(E(p))≤∑D(z_{v})+m^{2}logmax(|p_{1}|,|p_{2}|)+Cm^{2}log(2Hm).
v
```

Clause (M5) for equal radii compares the height with the local pairings at primes dividing the first forms evaluated at p. It has joint and individual bounds and a refinement with a Laurent polynomial correction in the identity chart.

<!-- Source PDF page 7 -->

In (M6) one family of nonnegative errors works for all matching reductions of E. The norm identity allows two independent nonzero points. The distance bound concerns an integral pair whose reduction lies off the nodes. A match must still have distinct first-row directions after reduction. Clause (M7) covers extended evaluation at any primitive pair, now with errors allowed to depend on that pair. Clause (M8) compares a coefficient pairing with a local pairing at a single prime. Its error family is chosen before the evaluating integer and the test filtration. Finally (M9) uses four specified first forms over ℚ and two positive radii. It compares three prime-divisor pairings and a Laurent correction with costs and a height term at the special evaluation E(1,−1). The second rows need only give invertible matrices in this clause.

## 1.5 Two directions and a change of intersection dimension

Here is a consequence of (M6) showing how a difference of squared norms detects a change of intersection dimension. Suppose M_{C}(A,d) and choose any U,U^{′}∈𝒟_{1}. Write

```text
α=µ(U∧U^{′}), α_{P} =µ(r_{P}U∧r_{P}U^{′}).
```

Order and dimension preservation give α_{P} ≥α, since the residue intersection contains r_{P} (U∧U^{′}). We will obtain, for every finite set T of primes,

```text
∑(α_{P}−α)logP≤4^{(}−d(U)−d(U^{′})+4Clog4^{)}.
P∈T
```

In particular, for each η>0 only finitely many primes can increase this dimension by at least η. Each such prime would contribute at least ηlog2.

Take radii 1,1, bound H=1, and matrices and filtrations

```text
( ) ( )^{⎧}⎪_{⎨}⊤ t≤0,
g_{0}=^{1}_{0}^{0}_{1} , g_{1}=_{−}^{0}_{1}^{1}_{0} , z_{U}(t)=_{⎪}U 0<t≤1,
^{⎩}⊥ t>1.
```

Use z_{U},z_{U}′ in that order. Each satisfies the grid condition at radius one, with D(z_{U} ) =−d(U) and D(z_{U}′) = −d(U^{′}). The determinants are one and the first rows remain distinct in direction at every prime, including 2. Thus there is a match everywhere. Use p=(1,1) in both fields, off both nodes.

At threshold t the length is e=max(0,3−⌈t⌉). In the usual monomial order the second matrix reverses the coefficients up to sign, since its row forms are the second variable and the negative of the first. For e≥3 the coefficient with index 1 is free in both charts, so evaluation is onto. For e=2 the two coefficients range independently over U and U^{′}, and for e=1 the constant belongs to both. The length-zero image is zero. Hence

$$
E(p)(t)=\begin{cases}\top&t\le0,\\U\vee U'&0<t\le1,\\U\wedge U'&1<t\le2,\\\bot&t>2.\end{cases}
$$

The same description holds over the residue field with the reduced inputs. To check the extended evaluation here, cap e at 5, which leaves this image unchanged. Multiplying each allowed form of the capped length by the product of squares of the two first forms gives an allowed multiple in the extended construction. Conversely any form contributing there has its product in the span of monomial multiples of the allowed forms. Evaluation at (1,1) takes the product of squares to 1, so its value lies in the original image. At length zero all the multiples vanish, again giving the zero image.

For a filtration y supported on nonnegative levels, its squared norm is 2∫_{0}^{∞}tµ(y(t)) dt. Indeed in the distance to zero the directed relative size from y(t) to the zero filtration at t−s is 1_{{t>s}}µ(y(t)) for s>0, and the reverse term vanishes. Integrating in s first gives the formula. Thus modularity yields

```text
‖E^{h}(p)‖^{2}=µ(U∨U^{′})+3α=µ(U)+µ(U^{′})+2α.
```

The two individual dimensions are unchanged on reduction. The norm identity of (M6) therefore forces its error e_{P} to be exactly α_{P}−α. Inserting m=2 and H=1 in its weighted bound proves the displayed estimate.

<!-- Source PDF page 8 -->

## 1.6 The proof and its dependencies

The first part constructs a witness. In the diagram, B_{X},B_{Y} are preliminary models on the binary and general alphabets, ℳ is a realization on all admissible paths, and ℳ_{∗} is its stabilization. The labels above and beside arrows are stages. Stage 1b separates two uses of a common spectral argument.

Figure 1. From four-cycle tensors through the obstruction and prime estimate to the binary model, stabilization and join identity. The final two implications supply a degree, then nine estimates.

Constructionofonesystem
Four-cycletensors −−−−→^{1} Obstruction −−−−−→^{1b} (K,Φ)with_{│}primeestimate
^{↓}2
_{│}ℳ ←−−−−^{4} B_{Y} ←−−−−^{3} B_{X}
^{↓}5
ℳ_{∗} −−−−→^{6} Awiththejoinidentityongeneratingsteps
Twouniversalimplications
AnyarithmeticobjectA −−−−→^{7} ExistenceofadegreeonA
AnyAandanydegreedonA −−−−→^{8} M_{2000}(A,d)

Stages 1 and 1b. The obstruction concerns approximation of a scaled indicator of equality across both opposite pairs of a four-cycle. One works modulo integral arrays, with dyadic coefficients and a restricted class of summands. The lower bound is required for arbitrarily large sizes. Theorem 3.12 supplies a spectral argument independent of this bound. In Section 3 the onset of approximation is controlled cubically in the accuracy exponent. In Section 4 an unrestricted onset suffices, since one can fix the accuracy first and then choose a witnessing size past the threshold. This yields a homogeneous tensor value Φ realizing Euclidean distances on the plane, minimal in a closed family K. Its estimate for simultaneous congruences at a finite set of primes must hold for this very Φ.

Stage 2. In Section 5 the same weighted tensor limit has two uses. It identifies a scalar potential J(s) with an integral of dimensions of column joins for a test s, and lets the congruence estimate control the deficits J(s) −∆_{ℓ}(s). The preliminary model of Definition 5.2 has prime functionals and the Gaussian law for compatible pairs. The local integral systems and the full pair law are still to be constructed.

Stages 3 through 6. Theorem 6.3 changes the alphabets while retaining the restriction on paths at nonpositive times. Theorem 6.8 removes that restriction and supplies density. In Theorem 6.9 disjoint copies normalized by the square root of their multiplicity lead to a limit of scalar test values. Realizing the limiting data again gives the general Gaussian pair law and invariance under normalized copies. Finally Theorem 6.25 constructs the local systems and reductions on a common rational base. The inequality weighted over all primes is needed in addition to the separate constructions at each prime.

Stages 7 and 8. In Section 7 the desired inequalities are linear constraints on values assigned to generated spaces. Summing over a finite subgroup first cancels the renaming differences in any proposed obstruction. A maximal additive monoid of consistent lower bounds then gives the invariant degree by separation. Section 8 starts with the axioms for an arbitrary pair (A,d). The constant 2000 is a common upper bound for the sufficient thresholds. In particular (3+4√3)π≤11·4=44 and 16·90+416=1856. There is no optimality claim.

1.7 Scope and attribution

The original mathematical constructions and results, including the arithmetic system, the Arakelov degree and the nine estimates, are due to Levent Alpöge, Anonymous and Claude (Anthropic) [1, 2].

Jeremy Rodgers is the author of this human-readable mathematical reconstruction. He organized the exposition and independently supplied intermediate arguments, including direct proofs of the routing and counting estimates and a common choice of parameters. Some intermediate bounds and encodings differ from those in the Lean 4 development.

The additional join identity holds for pairs of generating steps in the constructed system. The proofs of existence of a degree and of the nine estimates use only the axioms stated here.
