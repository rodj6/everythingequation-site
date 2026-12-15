<!-- Source PDF page 51 -->

## 12 Changes of ordered measured caps

The ordinary comparison of [5, Theorem C] concerns an inclusion of lattices at the finite chart, with the norm lattice fixed. We allow a generic isomorphism at both charts and compare the two ordered lists in the same mass coordinate. The issue is that the two lists may come from different optimizing flags. A bound for changes of initial integrals alone would not control the integral of the changes over an arbitrary selection of mass.

<!-- Source PDF page 52 -->

## 12.1 An inequality on a single flag

Let f : E→F be an isomorphism of generic diagrams of rankR. Thus the two chart maps have admissible graphs, are generically bijective and commute with the transitions. We do not require a scalar clearing of their costs. We use f for either chart map as indicated by the subscript c=a,b. For u∈K^{×} put ℓ_{a}(u) =λ(u) and ℓ_{b}(u) =−λ(u), so that j_{c}(u) =Rℓ_{c}(u) by (9.10) on either rank-R chart. Define for 0≤x≤R

```text
L_{c}(f,x)=_{u∈}inf_{K×}{p_{c}(uf^{−1})+xℓ_{c}(u)}. (12.1)
```

This is a finite concave continuous function. Indeed p_{c}(uf^{−1}) ≥max(0,j_{c}(f) −Rℓ_{c}(u)) by the signed index formula, so the objective is at least min(0,j_{c}(f)), and u=1 bounds it above. Upper semicontinuity and concavity give continuity, including at the endpoints. Replacing u by u^{−1} and using the index gives

```text
L_{c}(f,x)=j_{c}(f)+L_{c}(f^{−1},R−x). (12.2)
```

For an integral chart map f, the index is nonnegative, L_{c}(f,R) =j_{c}(f), and L_{c}(f^{−1},x) ≤0 by the unit test. For a chart equivalence both functions vanish.

The generic identification transports the entire subobject lattice of E to that of F by taking images and inverse images, preserving meets, joins and ranks. On this common lattice write d(B) =degB and e(B) =degf(B) with the induced charts in E and F respectively.

Lemma 12.1 (Weighted flag increments). On any finite flag 0=B_{0}⊆···⊆B_{N}=E put m_{j}=rB_{j}−rB_{j−1} and ∆_{j}= (e−d)(B_{j}) − (e−d)(B_{j−1}). For any 0≤w_{j}≤1, including on the factors of rank zero, one has

```text
∑w_{j}∆_{j}≤L_{a}(f,x)+L_{b}(f,x), x=∑w_{j}m_{j}. (12.3)
j j
```

Proof. Let f_{j} be the isomorphism on the jth subquotient. By Proposition 9.1, ∆_{j}=j_{a}(f_{j}) +j_{b}(f_{j}). In one chart apply (9.7) on successive flags to the inverse multiplied by a single scalar u for the whole flag. Since the addition losses there are nonnegative,

```text
p_{c}(uf^{−1}) ≥ ∑p_{c}(uf_{j}^{−1}) ≥ ∑^{(}j_{c}(f_{j})−m_{j}ℓ_{c}(u)^{)}_{+} ≥ ∑w_{j}j_{c}(f_{j})−xℓ_{c}(u).
j j j
```

Take the infimum independently in the two charts and add.

## 12.2 Comparison on every measurable subset

Theorem 12.2 (Ordered cap comparison). For every Lebesgue measurable I ⊆ (0,R) of length x and independent choices ε_{0},ε_{1}∈{0,1},

$$
\int_I(q_F-q_E)\,ds+\epsilon_0(l_F-l_E)+\epsilon_1(r_F^{\mathrm{end}}-r_E^{\mathrm{end}})\ \le\ L_a(f,x)+L_b(f,x).\tag{12.4}
$$

The reverse comparison uses f^{−1}. If f is integral at both charts, q_{F} ≥q_{E} almost everywhere and the two endpoint increments are nonnegative. In this case equality holds for the full interval and both endpoint terms. If in addition each inverse chart map can be made integral by a scalar, both endpoint increments vanish.

Proof. Finite lattice. First take a finite sublattice containing 0,E. Interpolate the degrees by d_{z}=(1−z)d+ze for 0≤z≤1. Each is supermodular by Lemma 10.1. Let C_{z} be the upper concave hull of the points (rB,d_{z}(B)) of this finite lattice. Use the largest ordinate at each endpoint rank, even if it is achieved by an object other than 0 or E. Write q_{z} for its ordered slopes, l_{z}=C_{z}(0) and ρ_{z}=d_{z}(E) −C_{z}(R).

The vertices can be represented simultaneously by a flag. For each price t the maximizers of d_{z}−tr are closed under meet and join, so have a largest element. For prices s>t and maximizers B_{s},B_{t} replace them by their meet and join, in that order. The increase of the sum of the objectives is at least

```text
(s−t)^{(}rB_{s}−r(B_{s}∩B_{t})^{)}≥0.
```

It vanishes by maximality, and both new choices are maximizers. Consequently the largest choices are nested, even when rank is nonstrict. Select prices in the gaps between successive distinct slopes and beyond the extreme slopes. These choices expose all vertices. Append 0,E as necessary, retaining the initial and final pieces of rank zero. If R=0, use any largest maximizer of d_{z} between 0 and E.

<!-- Source PDF page 53 -->

There are only finitely many changes to consider as z varies. The relative orders of the heights at equal rank and the comparisons of all secants between unequal ranks are fixed off finitely many crossings, since each comparison is affine in z. Identical affine functions remain tied. On each open interval of this partition the vertex ranks and their largest representatives can be fixed. On a positive-length segment of the resulting flag the derivative in z of the slope is ∆_{j}/m_{j}. The derivatives of l_{z},ρ_{z} are the corresponding ∆_{j} on the initial and final pieces. One may repeat 0 or E to give a missing piece a zero increment. The same endpoint formulas hold for the two pieces when R=0.

On the positive pieces use w_{j}=|I∩(rB_{j−1},rB_{j})|/m_{j}, and on the two endpoint pieces use ε_{0},ε_{1}. Lemma 12.1 bounds the derivative of

```text
∫
_{I}q_{z}(s)ds+ε_{0}l_{z}+ε_{1}ρ_{z}
```

by the right side of (12.4). This function is continuous across the crossings. Indeed at each fixed rankC_{z} changes by at most |z−z^{′}|max_{B}|e(B) −d(B)| from z to z^{′}, by comparison of convex combinations. On the fixed partition by all distinct candidate ranks the slopes are secants of these continuous values. Integrating in z proves the inequality for the finite hulls.

Two finite flags. Suppose R > 0. At each grid 0,R/N,...,R take the two optimizing flags given by

Theorem 10.4, identifying them in the common generic space and adjoining both 0 and the whole object. They generate a finite sublattice. To see this, write the flags as (A_{i}), (B_{j}) starting at zero. In each A_{i}∩B_{j} choose an ordinary vector-space complement to

```text
(A_{i−1}∩B_{j})+(A_{i}∩B_{j−1}).
```

These finitely many complements split both flags. Indeed induction on i+j gives a direct decomposition of A_{i}∩B_{j} over its rectangle of indices, since the two preceding spaces intersect precisely in the preceding diagonal rectangle. Thus all sums and intersections of the flag members are coordinate sums of these pieces. We use the complements only to prove finiteness. The lattice operations on the flags themselves give admissible subobjects.

For each of X=E,F the corresponding restricted hull C_{X,N} lies below C_{X} by concavity, agrees with it at every grid point including the endpoints, and dominates the chord on each grid interval. Thus C_{X,N}→C_{X} uniformly. In particular the endpoint terms are exact. The slopes converge in L^{1}(0,R). On compact interior intervals, upper and lower secants give a common bound and pointwise convergence wherever C_{X} is differentiable. At either end the integral of the absolute slope over an end interval is at most twice the oscillation of the polygon there, by concavity. Uniform convergence followed by continuity of C_{X} makes the limiting contribution of these intervals arbitrarily small. This proves the claimed L^{1} convergence and allows every measurable I in the limit. When R=0, take just the two maximizing objects of rank zero, each with its endpoint flag. The same finite sublattice argument then gives the exact comparison.

Signs and total. For integral f, apply (12.4) to f^{−1} with u=1 in each chart. Testing the two endpoint terms separately and then all measurable subsets gives the asserted signs. For the whole interval with both endpoints the left side is degF−degE by (10.9). The right side is j_{a}(f) +j_{b}(f) by (12.2) and integrality, so equality holds. If both inverse maps can be cleared, then L_{a}(f,0)=L_{b}(f,0)=0. Testing the empty set with each endpoint in turn proves the last assertion.

## 12.3 The finite chart from local depths

There is an explicit evaluation of L_{a} using both projections of one graph. When the forward cost vanishes, only truncations of the inverse cost are needed. We give the two-sided formula first, to track the effect of denominators.

Work at one index i of the finite chart and one prime p. Suppress these subscripts temporarily. Write the source and target as S/U and T/V , with common mass R_{i}, and write G⊆T⊕S for the full relation graph of the inverse. With L_{p} the integral lift, set

```text
W^{+}=L_{p}T, D^{+}=π_{T}L_{p}G,
W^{−}=L_{p}S, D^{−}=π_{S}L_{p}G.
```

<!-- Source PDF page 54 -->

The symbols +,− distinguish the target and source projections. Use v_{p}(u) =ord_{p}(u) for u∈ Q^{×}. For each sign put

```text
d^{±}=rel_{p}(W^{±},D^{±}),
F^{±}(k)=rel_{p}(W^{±},D^{±}+p^{k}W^{±}) (k∈Z_{≥0}), (12.5)
b^{±}_{h} =F^{±}(h)−F^{±}(h−1) (h≥1).
```

Here d^{+},d^{−} are respectively the local inverse and forward costs. The local facts used below are the relative matrix and chain laws, purity, recovery from ambient truncations, scalar translations and the lift identities of

[13, Definitions 2.3, 2.12, 2.16, Lemmas 2.13 and 7.2]. In particular the graph is lifted before projecting.

Lemma 12.3 (Local rescaling). For either sign, R_{i}≥b^{±}_{1} ≥b^{±}_{2} ≥···≥0 and ∑_{h≥1}b^{±}_{h} =d^{±}<∞. For a nonzero rational u, the local forward graph cost of uf^{−1} is

```text
{
d^{+}−F^{+}(k), v_{p}(u)=k≥0,_{(12.6)}
d^{+}+kR_{i}−F^{−}(k), v_{p}(u)=−k<0.
```

Proof. For the plus sign put W =W^{+} and D=D^{+}. We have L_{p}V ⊆D⊆W , since V ⊕0⊆G and the lift preserves order and external sums and satisfies image inclusion. Let A_{h} =D+p^{h}W . The increment is rel_{p}(A_{h−1},A_{h}). Multiplication by p takes A_{h−1} onto A_{h} modulo D, and takes A_{h} into A_{h+1}. Thus the relative matrix law bounds the next increment by this one. The first is at most rel_{p}(W,L_{p}V +pW ) =R_{i}, because rel_{p}(W,pW ) =µ_{i}(T ) and L_{p}V∩pW=pL_{p}V by purity, giving the subtracted length µ_{i}(V ). The same argument works with p^{k} and with S,U for the other sign. Since p^{k}W ⊆τ_{k}o^{b}, with b the ambient arity of T and o the unary local origin, recovery gives

```text
rel_{p}(W,D+τ_{k}o^{b}) ≤ F^{+}(k) ≤ rel_{p}(W,D), F^{+}(k)−→d^{+}.
```

Finiteness follows from summability of the generated projection losses.

Write u=m/n in lowest terms with n>0. The graph of uf^{−1} is

```text
(T⊕S)∩diag(m,n)^{−1}G
```

where each scalar acts on a whole block. For p∤n, its lifted first projection is exactly W∩m^{−1}D, by the inverse-image law and nL_{p}S=L_{p}S. In particular any second coordinate witnessing membership in D can be lifted through multiplication by n in L_{p}S. Thus the cost is

```text
rel_{p}(W,W∩m^{−1}D)=rel_{p}(mW+D,D)=d^{+}−F^{+}(v_{p}(m)).
```

The first equality uses the relative matrix law and needs no injectivity assumption on the ambient local module.

For the other sign of v_{p}(u), use the index at this individual prime. The signed index is the reverse projection loss minus the forward one. Its cocycle proof in Proposition 9.1 uses for the finite chart only the composition, product and integral coordinate identities, which hold at one prime by [13, Lemma 7.2]. In particular all graph losses in that proof are finite here by generation. On T/V the graph of multiplication by a nonzero integer a is the integral shear of T⊕V , with lifted projections W and aW+L_{p}V . Its index is R_{i}v_{p}(a) by the purity computation above. Inverting and composing gives R_{i}v_{p}(u) for a rational scalar. Consequently the local index of uf^{−1} for v_{p}(u) =−k is d^{−}−d^{+}−kR_{i}. The reverse cost is that of u^{−1}f, already computed as d^{−}−F^{−}(k) by interchange of the two projections. Subtracting the index proves (12.6).

Theorem 12.4 (Depth formula). For 0<x<R define

```text
M_{ip}(x)=d^{+}_{ip}+_{k}min_{∈Z≥0}min^{{}kx−F_{ip}^{+}(k), k(R−x)−F_{ip}^{−}(k)^{}}.
```

Then, without an integrality hypothesis,

```text
L_{a}(f,x)=lim(1)/(H_{i})∑(logp)M_{ip}(x). (12.7)
^{𝒰} p
```

If p_{a}(f) =0, then for every 0<x≤R,

```text
L_{a}(f,x)=lim_{𝒰} (1)/(H_{i})∑(logp)_{k}min_{∈Z≥0}{kx+d^{+}_{ip}−F_{ip}^{+}(k)}
∑^{p} ∑ (12.8)
=lim(1)/(H_{i}) (logp) min{x,b^{+}_{ip,h}}.
^{𝒰} p h≥1
```

<!-- Source PDF page 55 -->

For R>0 recover missing endpoint values by continuity of L_{a}. For R=0 one has L_{a}(f,0)=p_{a}(f^{−1}).

Proof. By the height bounds on the two graph projections,

```text
A^{±}_{i} :=∑(logp)d^{±}_{ip}=O_{𝒰}(H_{i}).
p
```

The series for (12.7) converges absolutely since −d^{−}_{ip}≤M_{ip}(x) ≤d^{+}_{ip}. For a nonzero sequence scalar write u_{i}=m_{i}/n_{i} in lowest terms, n_{i}>0. In the objective of (12.1) expand log|u_{i}|=∑_{p}v_{p}(u_{i}) logp. By (12.6), at a numerator prime of order k the local term before multiplication by logp is d^{+}_{ip}+kx−F_{ip}^{+}(k). At a denominator prime of order k it is d^{+}_{ip}+k(R_{i}−x) −F_{ip}^{−}(k). Elsewhere it is d^{+}_{ip}. Replacing R_{i} by R in the denominator terms changes the sum by at most |R_{i}−R|logn_{i}=o_{𝒰}(H_{i}). Thus every admissible scalar gives the lower bound in (12.7).

Conversely, minimize at each prime, using the first branch for a numerator exponent and the second for a denominator exponent. Each minimum exists since both prices are positive and the truncations are bounded. Comparing with k=0 gives kx≤d^{+}_{ip} on the first branch and k(R−x) ≤d^{−}_{ip} on the second. Only finitely many positive exponents can occur at each index and the resulting positive rational satisfies

```text
logm_{i}≤A^{+}_{i}/x, logn_{i}≤A^{−}_{i}/(R−x).
```

Hence it defines a scalar of K^{×}, taking 1 off the relevant large set. The same error estimate proves the upper bound.

Suppose now p_{a}(f) =0, so A^{−}_{i} =o_{𝒰}(H_{i}). For 0<x≤R the improvement from permitting denominators after replacing R_{i} by R is bounded at each prime by d^{−}_{ip}, since the first branch already allows k=0. This lower bound on the cost holds also for x=R, without requiring a minimum for the second branch. The numerator-only optimizer still has logm_{i}≤A^{+}_{i}/x. This gives the first formula of (12.8) under scaled forward integrality alone. At a prime its minimum is

```text
( ∑ ) ∑
min kx+ b^{+}_{ip,h} = min(x,b^{+}_{ip,h}).
^{k≥0} h>k h≥1
```

Take k equal to the number of increments strictly above x, finite by summability and positive x. For R=0 both scalar costs are zero on either chart in both directions. The triangle inequality gives p_{a}(uf^{−1}) =p_{a}(f^{−1}) for all nonzero u.

In Example 10.6 use the second projection and add the identity on one full line. Here R=1. The only positive increments are at p=2, with b^{+}_{i2,h}=1/i for 1≤h≤i^{2} by purity on the step and the scalar 2^{i2}. Indeed the lifted graph column has its integral left inverse and the extra line contributes zero. For every fixed 0<x≤1 formula (12.8) gives L_{a}(f,x) =1, and hence L_{a}(f,0)=1. Substituting x=0 inside the sum would give zero. This also illustrates why restriction to bounded depths is insufficient. Restriction to fixed primes loses the scalar example of distinct primes p_{i} at scale logp_{i}.

<!-- Source PDF page 56 -->

12.4 Ordinary invariant factors

Corollary 12.5 (Smith comparison, [5, Theorem C]). Let E_{A} ⊆F_{A} be ordinary full rank-r lattices in a common space, with E_{O}=F_{O}. Write β_{j},γ_{j} for the respective caps, in decreasing order. In A-bases represent the inclusion by integral matrices B_{i} after clearing a common denominator of negligible logarithmic size. With ordinary positive Smith factors D_{1,i}|···|D_{r,i} put α_{j}=lim_{𝒰}H_{i}^{−1}logD_{j,i}. Then

```text
∑ ∑r_{()}
0≤γ_{j}−β_{j}, (γ_{j}−β_{j})≤ α_{j} J⊆{1,...,r} ,
j∈J j=r−|J|+1
```

with equality in the sum for the full set. The bound is sharp.

Proof. Rank zero is immediate. Changes of A-bases are equivalences on the finite chart. The clearing scalar is also an A-unit by the ring description in [12, Proposition 2.1]. Composition with these maps and their inverses leaves every cost in (12.1) unchanged by the triangle inequality. Each Smith logarithm is bounded by log|detB_{i}|=O_{𝒰}(H_{i}). For the cleared finite map, the lifted graph is parametrized by the column (B_{i},1) on o^{r} since that column has an integral left inverse. Thus D^{+}=B_{i}o^{r} in the notation of (12.5). At the single index integral unimodular operations preserve relative lengths and the full local module. Smith reduction and the scalar translation rule therefore give

```text
∑r
F_{ip}^{+}(k)= min{k,v_{p}(D_{j,i})}, b^{+}_{ip,h}=#{j:v_{p}(D_{j,i})≥h}.
j=1
```

For an integer 0<q≤r, summing min(q,b^{+}_{ip,h}) in h adds the q largest valuations. Divisibility puts them in the same last q slots at every prime. Summing with weights logp before passing to the limit gives L_{a}(f,q) =∑^{r}_{j=r−q+1}α_{j}, with linear interpolation between integers by (12.8) and continuity, starting at zero. In particular differences of these intrinsic values recover the individual α_{j} independently of bases and clearing. No bounds on the Smith change matrices are required.

The norm chart is unchanged. The ordinary polygons of Theorem 11.2 have the indicated slopes on unit intervals and zero endpoint contributions. In Theorem 12.2 take the union of the intervals indexed by J. For sharpness take the target with caps all zero and the source with diagonal finite basis D_{1,i},...,D_{r,i} in the target coordinates. The ordered changes are exactly the α_{j}, giving equality on the largest q changes for each q.

For instance, at scale i with two zero target caps, the inclusion diag(2^{i},3^{i}) has ordered changes log2,log3. Its Smith factors are 1,6^{i}, so the bound on one slot is log6. The inclusion diag(1,6^{i}) has the same factors and attains that larger bound. The depth data bound the changes without determining the positions of the two flags.

In applying this comparison to [12, Proposition 14.6] it matters which inclusion is used. For the Euler pair M and the dual pair N^{∨} there, the chart map is M_{A} ↪→ N_{A}^{∨}. Its determinant measures the excess lim_{𝒰}H_{i}^{−1}∑_{p}(d_{ip}−1)_{+}logp, where d_{ip} are the local depths of the scaled column spans in the original integral spans. The matrix C_{i} of this latter inclusion of spans has v_{p}(detC_{i}) =d_{ip}. The scalar detC_{i} has integral and residue defects d_{ip} and 1_{dip>0} at p, by the full-line scalar rule and reduction. Replacing the scalar by C_{i} itself would change the residue test, as already seen for diag(p,p). Only the first inclusion gives the cap comparison for M,N^{∨}.
