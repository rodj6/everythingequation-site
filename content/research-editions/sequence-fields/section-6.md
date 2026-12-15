<!-- Source PDF page 16 -->

## 6 Infinitesimal automorphisms and formal rigidity

The preceding transfer uses a global tangent estimate. In this section we study the condition it supplies on a single diagram. All the implications below hold independently of how separation is obtained. All algebras, including their deformations, are commutative and unital. Morphisms are over the indicated base. We deform the three B-algebras and both arrows of (2.1), where B=k or Q. A deformation over an Artin base includes identifications of the special fibres and is flat at all three vertices. All isomorphisms respect these identifications. A formal deformation means a compatible tower of reductions, without an assertion of algebraization.

Lemma 6.1. For a derivation of K, preserving O is equivalent to |Dx|_{∗}≤|x|_{∗} for every x.

Proof. One direction follows by restriction. For the other assume D(O) ⊂O. For a unit the result follows by division. Inverting if needed let λ(x) =−a<0. Choose y with 0<λ(y) =b<ϵ and put m=⌊a/b⌋. Both xy^{m} and xy^{m−1} have log norm between −2ϵ and zero. Their logarithmic derivatives have norm at most e^{2ϵ}. Subtract to obtain the same bound on Dy/y, hence on Dx/x, since ordinary integers have norm at most one. Let ϵ decrease to zero.

Theorem 6.2. The infinitesimal automorphism algebra of the diagram is 𝔤_{B}. The following conditions on this one diagram are equivalent.

1. 𝔤_{B} separates V_{B}.

2. Every B-derivation of K is a sum of one preserving A and one preserving O.

3. The following sequence, with the last arrow given by restriction and reduction, is exact.

```text
0→𝔤_{B}→Der_{B}(K,K)→Der_{B}(A,K/A)⊕Der_{B}(O,K/O)→0.
```

4. Every flat deformation over B[ϵ]/(ϵ^{2}) is trivial.

5. All flat deformations over B[t]/(t^{l+1}), l≥1, are trivial, with compatible trivializations along any given tower.

Proof. An infinitesimal automorphism reducing to the identity acts on the middle by 1+ϵD. The endpoints are forced by restriction. Lemma 6.1 identifies the kernel in (3).

Assume (1) and prescribe a pair of module-valued derivations. On a finite list at one end R, the R-span of the tested differentials is free in V_{B} by Lemma 2.4 and the coordinate splitting argument. Lift their values on a basis from K/R to K and extend linearly over the field. Thus each prescription separately has a finite lift

<!-- Source PDF page 17 -->

H_{A},H_{O}. On the combined lists express H_{O}−H_{A}=∑c_{j}D_{j} by (1) with D_{j}∈𝔤_{B}. Write c_{j}=a_{j}+o_{j} with a_{j}∈A and o_{j}∈O. Then H_{A}+∑a_{j}D_{j} realizes both prescriptions.

Choose representatives r_{x},s_{y} of the two prescriptions, zero at zero. Seek Hx=r_{x}+u_{x} on A. Since 1/x∈O for 0≠x∈A, Hx+x^{2}s_{1/x}∈x^{2}O is required. We can impose u_{x}∈A with

```text
λ(u_{x})≤max(0,λ(r_{x}),2λ(x)+λ(s_{1/x}),2λ(x)).
```

Impose the derivation laws on A. Write every y∈O as an A-fraction and impose Hy−s_{y}∈O by the quotient rule. For the resulting affine expression multiply by a common nonzero denominator m∈A of its coefficients and constant. Equate the result to a new A-variable of cap λ(m). These are affine tests. Each finite set is feasible by the preceding construction, including reciprocal tests for all variables used. Theorem 3.1 and the quotient rule prove (3).

Apply (3) to the restriction of a field derivation modulo A and zero modulo O. Subtracting the lift proves (2). Suppose (2) holds and a nonzero integral form η has a presentation ∑c_{j}dlogx_{j} with max|c_{j}|_{∗} <1. Choose q of norm strictly between this maximum and one. There is a field derivation with η(H) =q by linear extension. Its O-preserving summand evaluates with norm strictly less than |q|_{∗} by Lemma 6.1. The other summand takes a value in A of norm |q|_{∗}, impossible. Now Theorem 3.4 gives (1).

To compare with (4), lift the field section in the middle by lifting a transcendence basis, inverting nonzero reductions and lifting simple roots uniquely through the nilpotent ideal. Uniqueness ensures compatibility on finite separable subextensions. Flatness identifies the successive graded layers with copies of the special fibre, so this gives an isomorphism with the trivial middle, and each endpoint map is injective by the same argument. At first order the image of R has form

```text
{x+ϵy:x∈R, ymodR=ρ_{R}(x)}.
```

Indeed the ambiguity is exactly ϵR. The functions ρ_{R} are derivations by multiplication, and conversely such a graph is flat by lifting a B-basis of R to a free basis over the dual numbers. A change 1+ϵH cancels the two discrepancies exactly when the corresponding pair lies in the image in (3). This proves the first-order equivalence. If trivialized through order l−1, lift the middle section compatibly and at each end lift each constant with lower coefficients zero. The ambiguity at order l is R and the discrepancies are again derivations into K/R. Correct by 1+t^{l}H modulo t^{l+1}. The images contain the constants and are the whole trivial images by the top-layer description. This proves (5), which includes (4).

Thus a failure of rank already obstructs triviality when only one embedding is twisted. Conversely formal rigidity supplies exactly the rank condition. Neither statement in the equivalence assumes the existence of a particular arithmetic derivation.

## 6.1 The obstruction on a finite list

Let f= (f_{1},...,f_{N} ) ∈ (K^{×})^{N} and P the squarefree union of the prime supports. In K^{N} let T be the image of all algebraic k-derivations evaluated on the dlogf_{j}. This is the tangent to the actual locus, in logarithmic coordinates. Set

```text
L_{R}=T∩R^{N} (R=A,O), M_{O}=L_{O},
M_{A}={u∈T:umodA^{N}=c(ξ(f_{j}))_{j}, c∈A/PA}.
```

The intersections are full free lattices. For example, elimination on a matrix of equations over a Bézout domain splits its image and therefore its kernel in the free source. For a pair N^{′} write H^{0}(N^{′}) =N_{A}^{′} ∩N_{O}^{′},

```text
H^{1}(N^{′})=T/(N_{A}^{′} +N_{O}^{′}).
```

Lemma 6.3 (Lifting the primitive column). Specialize a basis matrix of T to rational spaces T_{i}. Except at primes of total log weight o(H_{i}) the column of orders at any visit, divided by their positive gcd before reduction, belongs modulo p to T_{i}∩ Z^{N}_{p} .

Proof. If the failing primes have positive normalized weight, choose an ultrafilter on failing pairs (i,p) above 𝒰 avoiding every family of negligible total log weight. Finite intersections are possible by positive weight. Their orders define a valuation v on K with values in an ultrapower of Z, trivial on k^{×} and of residue characteristic zero. Normalize a maximal p-adic minor of the basis matrix to the identity, choosing the same pivot rows on a large set of pairs. All entries are then integral by Cramer’s rule and the columns span the saturated

<!-- Source PDF page 18 -->

intersection. A failing nonpivot row gives an identity ∑b_{j}dlogf_{j} =0 with b_{j} in the valuation ring whose reductions fail to annihilate the primitive column. The b_{j} are fixed ratios of minors in K.

In the ultraproduct of the residue fields, sending v(f_{j}) to those primitive entries respects all integer relations, since division by the gcd precedes reduction. Extend to an additive map χ on the value group by rational linear extension. For any such map the identity forces ∑^{¯}b_{j}χ(v(f_{j}))=0. Indeed take a smooth proper model of the finitely generated field of the data over k, resolving the divisors of the f_{j} to strict normal crossings. At the valuation centre the functions are units times monomials in boundary parameters. In the logarithmic coframe, after base change to the valuation ring, unit differentials have zero reduced normal coefficients because dt=tdlogt. Pair the remaining normal coefficients with χ of the corresponding values. The generic identity holds in the free pulled-back coframe and gives the asserted zero after reduction. This contradicts the failing row, including the case of rank zero.

Proposition 6.4. There is an exact sequence

```text
0→T∩k^{N}→H^{0}(M)→A/PA−→^{∂f} H^{1}(L)→H^{1}(M)→0, degM=λ(P)−h^{∗}_{Pl}(T),
```

where the last height is the normalized projective height of the Plücker coordinates, zero in rank zero. Surjectivity of ∂_{f} for every finite list is equivalent to (R).

Proof. The order column is nonzero modulo p at all visits except a family of negligible weight. For p dividing a nonzero order, discard p≤m and bound the remaining log weight by the sum of the absolute logarithmic orders with prime weights divided by m, then let m increase. Thus c↦→c(ξ(f_{j}))_{j} is injective on A/PA by the gcd test. Every such tuple lifts to T by Lemma 6.3. In detail, choose an integral basis of T_{i}∩ Z^{N} of log size O(H_{i}) by shortest-vector reduction as in Lemma 2.3, using denominator-cleared independent vectors to bound the covolume. Apply the Chinese remainder theorem in that basis modulo P_{i} to the desired numerator of the lift and divide by P_{i}. Omitted simple poles cost only negligible denominators. This gives M_{A}/L_{A}≃A/PA, hence finite generation and freeness. Taking a lift modulo L_{A}+L_{O} defines ∂_{f} , and subtraction gives exactness. The saturated determinant of L_{A} has primitive coordinates, as does its O counterpart, giving degree −h^{∗}_{Pl}. The determinant ideal of L_{A}⊂M_{A} is PA by the zeroth Fitting ideal of the cyclic quotient. This proves the formula.

Under (R) split any field derivation by Theorem 6.2. The O summand gives L_{O} and the A summand gives M_{A} by Propositions 2.5 and 5.2, whose denominator argument uses only integrality. Hence H^{1}(M) =0. Conversely this vanishing for all lists gives spanning common vectors by Lemma 2.3. Include all nonzero arguments of a finite derivation test in the list. On x∈A the prescribed poles of Dx/x cancel after multiplication by x, including negligible denominators. The O bound is precisely nonexpansion. The vectors belong to T , hence respect the relations, and spanning supplies a nonsingular minor. Apply Theorem 3.1 as in Theorem 3.4.

Under (R) every cap of M is nonnegative. Its determinant alone records only their sum. The quotient A/PA thus enters before any estimate on the sign, with a single contribution even at a shared prime.
