<!-- Source PDF page 14 -->

## 5 Reconstruction from paired logarithmic values

The order of a rational value is additive on products. Which systems of principal parts also come from additive motion of the values themselves? The complementary label 1−x supplies a test using only two values at a time.

Let E_{x}= (A : I_{x})/A=R(x)^{−1}A/A and E=∑_{x≠0}E_{x}⊂K/A. Rounding induces a canonical k-linear injection j : K/A → K/k, by the identification K/A = O/k as additive spaces. For a homomorphism ρ : K^{×}→ (E,+) with ρ(x) ∈E_{x}, lift jρ(x) to r_{x}∈O. Consider the condition

```text
xr_{x}+(1−x)r_{1−x}∈k+kx (x≠0,1). (5.1)
```

It is independent of the lifts.

Theorem 5.1. Sending D to x↦→Dx/xmodA is a k-linear bijection from 𝔤_{Q} onto the systems satisfying (5.1). It is natural under isomorphisms of the labelled diagram. The subspace 𝔤 is singled out by D(x+t) =D(x) for x∈/k, t∈k, with D reconstructed as below.

Proof. Necessity follows from Proposition 2.5, the norm bound and additivity. Conversely set F (x) =xr_{x} and F(0)=0. For t∈k, F (t) ∈k. Multiplicativity and application of (5.1) to x/(x+y) give

```text
F(xy)−xF(y)−yF(x)∈kxy,
F(x+y)−F(x)−F(y)∈kx+ky.
```

For opposite pairs the second inclusion uses the first with −1. When x∈/k, define D(x) as the intersection of F (x) +kx and F (x+1)+k(x+1). The second inclusion gives existence and independence of x,x+1 gives uniqueness.

For 1,x,y independent the additive discrepancy belongs to all three planes kx+ky, k(x+1)+ky, kx+k(y+1), by applying the second inclusion also to the shifted pairs. Their intersection is zero. If x,y,x+y are nonscalar but dependent modulo k, compute D(x+y+z) in the two groupings with z outside their span with 1. This proves the same equality. For t∈k define D(t) =D(x+t) −D(x) with x∈/ k. Comparing D(x+t+y) with t grouped on either side shows independence for x,y independent modulo k, hence in general by an auxiliary element. The difference lies in every k+kx, hence in k. Telescoping gives additivity on k. When x+y∈k for nonscalars, insert a third independent z as above to finish additivity. The construction gives

```text
D(1)∈k∩k(x+1)=0.
```

For fixed y≠ 0 the additive map x↦→ (D(xy) −xD(y) −yD(x))/y takes each x into kx. Comparing two independent vectors and their sum makes the multiplier constant, with dependent pairs joined by a third vector. Its value at one gives zero. Thus D is a derivation. The difference Dx/x−r_{x} is in k and x∈I_{x} for 0≠x∈A. These prove the required bounds. For any preimage of the data, additivity and D1=0 force the same intersections and differences. Each construction uses only the two rings in the field, proving naturality.

Proposition 5.2 (One multiplier on every finite support). At each index form the prime sum ξ(x) = ∑_{p}v_{p}(x_{i})/pmodA. Every homomorphism with the support condition above, even before (5.1), equals cξ for a unique c∈End_{A}(E). Equivalently there is a compatible family of multipliers c_{P} ∈A/PA for squarefree integer sequences P of bounded normalized height. On any finite list whose supports divide P , the same multiplier works on every argument.

Proof. The sum has ordinary absolute value O(1+H_{i}) and denominator dividing R(x). This is the unit-weight prime derivative in logarithmic coordinates, cf. [20]. On P^{−1}A/A the element ξ(P ) generates by the Chinese remainder theorem. Send it to ρ(P ). When P=UV with coprime squarefree factors, the two summands split by the same theorem and multiplicativity gives compatibility. Coordinate least common multiples compare arbitrary supports. An endomorphism preserves these submodules since each is the annihilator of P in E. To check equality on any integer argument X, group primes by the orders 1,...,m, leaving the larger orders in

<!-- Source PDF page 15 -->

one factor. On the first groups equality is known, and the remaining radical has log norm at most λ(X)/m. The fixed difference therefore has reduced denominator of normalized log zero. Pass to fractions. Signs have zero image since E is a k-space.

For the system of a derivation write c_{P} (D) for this multiplier. A unit in A/PA is equivalent to full denominator ideal PA for DP/P . This is a statement modulo negligible cost. It does not prescribe values prime by prime on all representatives. Appendix A proves that even an unrestricted table of digits at each index cannot encode one nonzero bounded integral derivation on all moving primes of one size. It also proves that no commuting family in 𝔤 separates all nonconstant elements.

## 5.1 The global input and the small field

The pointwise and simultaneous assertions involve different quantifiers. OpenAI [18, Theorem 10.2(1)] works in the countably saturated models described there. In an ultrapower specialization take an unlimited positive H, a fixed smooth geometrically integral projective strict pair over Q with the data specified below, and an internal rational point off the boundary, generic over Q and of height O(H). The theorem gives a basis in the internal point field with the finite conditions below and real norms at most exp(o(H)). Genericity is over the standard ground field, even when the point satisfies relations over k. A basis at one point does not assign a derivative to every element of K.

We use the following rational specialization of OpenAI’s [18, Theorem 10.2(2), with Lemma 10.1]. This is an imported paper theorem. For a fixed smooth geometrically integral projective strict pair (Y,S)/Q, with the embedding, good model, finite omissions and generating lists of that theorem, and rational δ>0, outside a proper closed set a rational point off S admits a Q-basis of logarithmic tangents of archimedean norm at most exp(δh_{Y} +C_{δ}). At omitted primes the vectors are integral in the chosen lattices. At good p, pv is integral and reduces modulo p to c_{p}θ_{p} with one c_{p}∈ F_{p} per vector. For a fixed finite list of rational functions f with divisors supported in S, enlarge the fixed omissions to remove all vertical zeros and poles and spread the boundary. Each f is locally a unit times a boundary monomial on the good model. There the Euler functional on dlogf gives v_{p}(f(y_{i})) modulo p at the specialized point y_{i}. No nonzero digit is assumed.

Theorem 5.3 (Transfer to the original field). With this input, (R) and absolute separation hold on every diagram (2.1). One may prescribe the restriction to k of a bounded integral absolute derivation to be any ∂∈ Der_{Q}(k,k). For a countable list of independent finite systems of relative forms, one sequence of relative derivations can be chosen so that its first s members give a nonsingular matrix for every listed system of length s.

Proof. Take a finite test in the proof of Theorem 3.4. Let F be the field over Q generated by all the data, with the finitely many small arguments on which vanishing or prescribed action is requested. Include all field arguments of the evaluation tests. This is a regular extension of Q since a rational sequence algebraic over Q is one of finitely many rational roots on a large set. Resolve a projective model of F together with the divisors of a finite list of nonzero generators, all nonzero tested arguments and a transcendence basis. The coordinate tuples give rational points y_{i} on its isomorphism open on a large set. Indeed the defining ideal is finitely generated, and every fixed nonzero denominator there survives. These points avoid every fixed proper closed cut along 𝒰. Their heights are O(H_{i}) by the fixed rational formulas for the embedding. The case F= Q requires only zero maps.

Apply the quoted theorem for δ=1/n. Each dlogf is a global log section on the projective pair, bounded in the fixed archimedean metric and integral at good primes after this fixed spreading. At the remaining finitely many primes a fixed multiplier clears evaluation denominators in the integral lattices by the fixed generating lists (or a finite projective model cover). At good primes the evaluation has denominator at most one p, and none when f(y_{i}) is a unit. Thus the denominator of df(v) divides a fixed multiple of den(f(y_{i}))^{2}. Indeed positive orders absorb the possible pole and m+1≤2m at an order −m<0. Choose the largest n≤H_{i} for which the first n cuts are avoided and the logs of the fixed costs for the nth test are at most H_{i}/n in total, with the necessary nonvanishings. It tends to infinity. Every chosen logarithmic evaluation now has log norm at most zero and height O(H_{i}) on representatives. The latter follows from the denominator bound and the archimedean bound together.

In a generic coframe given by a transcendence basis the determinants are nonzero on a large set. Thus the resulting rows give a K-basis of Der_{Q}(F,K) by separability. Evaluation on the other generators agrees by the finitely many rational identities for their differentials. On integral arguments the values lie in A. For a

<!-- Source PDF page 16 -->

transcendence basis among the designated small arguments, the matrix of their values therefore has entries in k=A∩O and full row rank when arguments index rows. Eliminate over k. The homogeneous kernel basis still obeys the bounds, annihilates all designated small elements by separability, and spans the entire annihilating space over K. Independent relative forms remain independent on that space since they survive even after quotienting by all dk. For a prescribed ∂ solve the same full-row-rank system with its values as right side, which also lie in k. Absolute separation uses no designated small arguments.

For several determinant tests select the requisite combinations of the spanning vectors over k. The product of their determinant polynomials is nonzero over K, and the infinite subfield k is Zariski dense in every affine space over K. This proves finite feasibility. Theorem 3.1 completes all the assertions.

Equivalently, for the implication from the pointwise input in part (1) in a corresponding ultrapower, take the generic y=[y_{i}] constructed in the proof. Its field of rational coordinates over the standard ground field is the chosen finitely generated field. The internal rational basis yields the same finite witnesses directly with negligible archimedean cost. The denominator argument places their evaluations in K. The elimination over k and the passage from finite tests to the whole field are still required. Thus (R) is a diagram formulation of the separating consequence of the rational pointwise estimate. The general pointwise theorem also treats algebraic points of bounded degree and specifies local conditions. We claim no converse in that generality.

This argument uses just a field basis for separation. Obtaining prescribed primitive residues requires extra lattice information. The finite input supplies the global size bound. Neither the support condition nor the paired test is a proof of that bound.
