<!-- Source PDF page 61 -->

## B Reconstructing the diagram from the field

There are two distinct operations on the construction. The map in Theorem 10.1 allows field primitives and thereby kills the degree classes. An isomorphism of abstract fields, restricted to the class of height fields considered here, is much more rigid.

Theorem B.1. Any field isomorphism between two such K carries the two rings and the small field to their counterparts and scales all log norms and normalized heights by a common positive factor.

Proof. We give the bounded-witness detail in adapting Poonen’s quaternion test [21, §2]. Definability in Q alone would only apply in an unrestricted ultrapower. The ordinary order is recovered by sums of four squares. For c/d≥0 reduced, write cd as four integer squares and divide their roots by d. All witnesses have logarithmic height O(1+h(c/d)).

For a,b>0 define

```text
S_{a,b}={t:∃u,v,w, t^{2}−au^{2}−bv^{2}+abw^{2}=4}.
```

We claim that the exact integer sequences 𝒵 are defined by

```text
∀a,b>0, x∈{0,1,...,5}+S_{a,b}+S_{a,b}+S_{a,b}+S_{a,b}.
```

For a noninteger choose at each failing index a prime p of the reduced denominator. For odd p take a=p and 0<b<p nonsquare modulo p. Every variable in the equation is p-integral. Otherwise clear by a common power to make the vector primitive. Reduction forces t,v divisible by p, then division by p and reduction forces

<!-- Source PDF page 62 -->

u,w divisible too. For p=2 take a=b=3. Clearing gives right side divisible by 16, forcing four odd entries modulo four since the coefficients are all one modulo four. Their sum with the specified coefficients is 4 modulo eight, impossible. The selected parameters have bounded normalized height, so this excludes the noninteger.

At one index let x be integral, a,b positive rationals and B=1+h(x) +h(a) +h(b). Subtract r∈{0,...,5} congruent to x modulo six. Write x−r as a sum of four integers t each congruent to three modulo six. Require at each p≥5 dividing a numerator or denominator of a,b that t^{2}−4 be a nonsquare modulo p. The permitted set has (p−1)/2 elements, by counting solutions to (t−y)(t+y) =4. Translating this set by two of its distinct members produces two different subsets, since a nonzero translation generates the additive group. Its double sum therefore has at least (p+1)/2 elements. The double sum and its reflection about half of any prescribed target intersect, so four copies fill the field. Choose the first three integers by the Chinese remainder theorem and the fourth by subtraction. The modulus divides six times the product of the positive numerators and denominators of a,b. Taking least nonnegative representatives in the first three slots bounds the log heights of all four integers by O(B).

For each t write c=t^{2}−4≠0. The form ⟨a,b,−ab,−c⟩ is indefinite over the reals. At odd primes with a,b units the first three entries suffice for isotropy. A ternary unit form has a nonsingular zero modulo p by setting the last variable to one and intersecting two translated scaled square sets, then lifting. At the other odd primes the determinant has nonsquare unit class c, including at three. Scale coefficient orders to zero or one. Three equal orders give the ternary argument. In the remaining two pairs, anisotropy of both binary unit forms modulo p would make both negative coefficient products nonsquares and their product square, a contradiction.

At two the determinant has square class five modulo eight. After the same scaling and removal of an overall power of two, either all coefficients are units or they are u,v,2w,2z with unit letters. The determinant has even valuation, so the number of odd coefficient valuations after scaling is even. If all four are odd divide the form by two. A zero modulo eight with an odd variable at a unit coefficient lifts. Indeed, keeping the other three variables fixed, the square of that variable is prescribed by a unit congruent to one modulo eight, a square in Q_{2}. For four units, two opposite modulo four suffice by setting their variables to one and a third to zero or two. Otherwise all units agree modulo four and an odd number differ by four from the first modulo eight by their product. Their sum is then zero modulo eight. In the paired case the products uv,wz are 3,7 or 1,5 modulo eight in some order. Product seven gives an isotropic binary form. Exchange the pairs if needed by scaling the form by two and absorbing squares. For uv=1, wz=5 modulo eight, v=u and z=w+4 modulo eight. If w=−umod4 use u+v+2w=0mod8. Otherwise w=umod4. Exchange the roles, using that in the rescaled form the unit pair is now w,z, and use w+z+2u=0mod8 since z=w+4mod8.

Hasse–Minkowski [27] now gives a nonzero rational zero. For completeness the following small-zero argument follows the method of Cassels [12]. Clear denominators and let L be the largest absolute coefficient, logL=O(B). Write the integral form as Q(z) =T (z,z) with diagonal bilinear T . Choose a nonzero integral zero v of smallest sup norm M, permuting and negating so v_{1}=M. For R the least integer greater than √12L, if M >R^{3}, pigeonhole the fractional parts of the multiples 0 through R^{3} of the other three ratios v_{j}/M in R^{3} boxes. This gives integral y with 1≤y_{1}≤R^{3} and ‖z‖_{∞}≤1/R for z=y− (y_{1}/M)v. Then ‖y‖_{∞}≤y_{1}<M, so Q(y) ≠0. The nonzero integral zero

```text
Q(y)v−2T(v,y)y=Q(z)v−2T(v,z)z
```

has norm at most 12LM/R^{2}<M, impossible. Thus M≤R^{3}. In the original coordinates, if v_{4}=0 use the same reflection with y=e_{j}+e_{4} for a nonzero v_{j}. This gives nonzero fourth coordinate and norm O(LM). Division by that coordinate supplies the three witnesses of log height O(B). All choices therefore lie in K at the required scale and one value of r works on a large set. This proves the claim.

Finally choose T > 1 in 𝒵 whose standard positive powers are cofinal in the positive members of 𝒵. Equivalently λ(T ) >0, as seen by comparison with ⌈e^{Hi}⌉. For u∈𝒵 positive,

```text
sup{a/b:T^{a}≤u^{b}, a,b∈Z, a≥0, b≥1}=λ(u)/λ(T).
```

Strict comparisons on either side give the equality. Coprime numerator and positive denominator are recovered using a Bézout identity over 𝒵 by the coefficient bound of Proposition 2.1. Subtraction recovers λ and the maximum recovers height in the same units. This determines both rings. These cuts use standard integers and need not be first-order formulas. Scaling H by any positive constant shows the ambiguity is necessary.

<!-- Source PDF page 63 -->

Corollary B.2. For each x a field formula selects a positive squarefree integer sequence n(x) such that the normalized log product of its odd prime divisors is h^{∗}(x).

Proof. Take the least squarefree integer at least the maximum M of the absolute reduced coordinates. The least choice exists coordinatewise within 5M, since at most 5M∑_{d≥2}d^{−2}≤15M/4 integers through 5M fail squarefreeness. Failure has a witness d^{2}|n, 2≤d≤n, of controlled height. The bounded factor and omission of two disappear under normalization. Equivalently one can read this prime set as the odd ramification of the quadratic root extension.

By contrast a relative derivation with mD𝒵⊂𝒵 for even one 0≠m∈K vanishes. For any positive small integer sequence s divide x∈𝒵 by s with remainder in k. Then mDx is divisible by every such s. A nonzero integer sequence of log size O(H_{i}) cannot be so divisible. Take a nondivisor through N_{i}=⌈H_{i}^{2}⌉+2, which exists on a large set because lcm(1,...,N) ≥2^{N−1}/N. Indeed each binomial coefficient in row N−1 divides that lcm by the factorial valuation formula. Thus D kills 𝒵 and its fraction field.
