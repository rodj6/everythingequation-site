<!-- Source PDF page 41 -->

## 12 From rank to arithmetic inequalities

The arithmetic inequalities in this section assume (R) for every rational sequence field used in the proof, including fields built from hypothetical counterexamples. The first lemma needs (R) only on the field in its statement. We deduce the inequalities from rank without a further Diophantine estimate. Their global input therefore includes any theorem used to obtain rank, in particular the basis theorem in §5. The pointwise input of [18, Theorem 10.2(1)] has already been extended to the whole field when using that route to (R). The arguments give existence of exceptional loci and constants without an algorithm for either.

12.1 Absolute separation

Lemma 12.1. On a given sequence field, (R) implies that the integral nonexpanding Q-derivations separate ^{Ω1}K/Q^{.}

Proof. By Theorem 3.4 it suffices to exclude a nonzero ω∈𝒟_{Q} with a presentation ∑a_{j}dlogu_{j}, |a_{j}|_{∗}<1. Its image in Ω^{1}_{K/k} vanishes by the relative assertion. Indeed it is integral in the relative module and its displayed presentation still has norm less than one there. By transitivity and separability, taking a finite subset of a transcendence basis of k/Q, we can write

```text
∑t
ω= c_{i}ds_{i}
i=1
```

for finitely many s_{i}∈k algebraically independent over Q.

First c_{i} ∈ A. Write ω = ∑h_{l}dy_{l} with h_{l},y_{l} ∈ A. Take the normalization R of a finitely generated k-subalgebra of A containing the h_{l},y_{l} and numerators and denominators for all the c_{i}. It is finite over that algebra and stays in A since a Bézout domain is integrally closed. At each height-one point of SpecR there are smooth local coordinates over k by regularity and characteristic zero. In absolute differentials the base module splits off there, by étale coordinates, with the ds_{i} part of a basis. Although the basis of base differentials may

<!-- Source PDF page 42 -->

be infinite, the local module is free and injects into the differentials of the function field. These in turn inject after scalar extension to K by separability. Comparing coefficients in this basis puts each c_{i} in every height-one localization. Their intersection inside the function field is R by normality, proving the assertion.

Next work in a finitely generated field over k containing both presentations. Resolve a proper model with the divisors of all u_{j} in a strict normal crossings divisor [16]. The valuation |·|_{∗} has a centre on this model since it is trivial on k. At that centre take étale coordinates over k adapted to the boundary. Extend the chosen basis of Ω^{1}_{k/Q} by the absolute differentials of these coordinates, using logarithmic differentials for the branch parameters. This gives a basis of absolute differentials at the generic point. Each dlogu_{j} has regular coefficients in it by factorization into boundary monomials and units. In particular the base coefficients belong to the valuation ring. Hence each |c_{i}|_{∗}<1, forcing c_{i}=0 since c_{i}∈A. This contradicts the choice of ω.

## 12.2 A maximum taken separately at each place

For s≥1 and a finite nonempty collection of ordered frames f_{a}= (f_{a1},...,f_{as}) of nonzero rational functions in s variables over Q, require

```text
J_{a}=det^{(}(∂_{j}f_{ai})/f_{ai}^{)s}_{i,j=1}≠0.
```

For a rational tuple x, let ν_{v}(a,x) =1 if some entry of f_{a}(x) has v-absolute value different from one, and zero otherwise. Set t_{p}=logp and t_{∞}=0.

Theorem 12.2 (Logarithmic Jacobian inequality). For each such list and ϵ>0 there are a nonzero rational polynomial P and a constant C such that, for x∈ Q^{s} with P (x) ≠0, all entries and determinants are defined and nonzero and

$$
\sum_v\max_a\{\log |J_a(x)|_v-t_v\nu_v(a,x)\}\le\epsilon\left(1+\sum_j h(x_j)\right)+C.\tag{J}
$$

Proof. On failure, enumerate the nonzero rational polynomials and choose witnesses avoiding the first i of them and all forbidden poles and zeros, with excess over the ϵ term at least i. The heights H_{i}=1+∑h(x_{ij}) tend to infinity by finiteness at bounded height. In the resulting K, x is algebraically independent over Q. Some coordinates could nevertheless lie in k.

Write J_{a}(x) =cN_{a}, where (N_{a})_{a} is primitive integral at each index. All these scalars have heights O(H_{i}) by clearing a fixed number of denominators and taking a gcd. In absolute differentials

```text
η=cdx_{1}∧···∧dx_{s}≠0, ξ_{a}=^{∧}dlogf_{aj}(x)=N_{a}η.
j
```

The absolute base is essential here since some dx_{j} could vanish over k. By Lemma 12.1, choose s absolute derivations as there with nonzero pairing L against η. Indeed on the finite span of the coordinate differentials their restrictions span its dual over K. Since their logarithmic evaluations have norm at most one,

```text
max_{a} λ(N_{a})+λ(L)≤0.
```

Let P_{a} be the positive product of the absolute reduced numerators and denominators of the entries of f_{a}(x), taken at each index. For fixed m≥1, Z_{m}(P_{a}) =∏_{p}p^{⌈vp(Pa)/m⌉} clears the entire wedge ξ_{a} into the image of integral exterior forms. To see this, apply the factorization in Proposition 2.5 to every numerator and denominator, retaining all factors even of negligible height. This gives a fixed finite number of logarithms of integers U_{j} dividing Z_{m}(P_{a}), with fixed integer coefficients. For each prime and each positive layer of its exponents record the subset S of indices present at that layer. Multiply the primes, with repetitions, for layers of type S to get V_{S} for nonempty S. Then

```text
U_{j}=∏V_{S}, ∏V_{S}=lcm_{j}U_{j}|Z_{m}(P_{a}).
S∋j S
```

Every surviving term in the expanded wedge uses distinct V_{S} slots, so this one product clears it.

Put G_{m} = gcd_{a}(|N_{a}|Z_{m}(P_{a})) and D = radgcd_{a}(|N_{a}|P_{a}). Evaluating the integral wedges gives N_{a}Z_{m}(P_{a})L ∈ A for every a. Bézout in A gives 0 ≠ G_{m}L ∈ A, so λ(G_{m}L) ≥ 0. At a given prime some N_{a} is a unit. Outside D such a row can be chosen with P_{a} a unit too. At primes of D any unit row bounds the order of G_{m} by ⌈v_{p}(P_{a})/m⌉. Hence

```text
D|G_{m}, −λ(L)≤λ(G_{m})≤λ(D)+m^{−1}∑λ(P_{a}).
a
```

<!-- Source PDF page 43 -->

The common rescaling from J_{a} to N_{a} cancels by the product formula. For this primitive vector the penalized maximum at p is −logp exactly on D, and zero elsewhere. Thus the left side of (J) divided by H_{i} tends along 𝒰 to max_{a}λ(N_{a}) −λ(D) ≤0 by letting m increase. The witnesses give a lower bound ϵ, a contradiction.

Example 12.3 (Shared primes). Choose independently in each variable z one entry among z,1−z,z/(1−z). With denominator z(z−1) the three logarithmic derivatives have numerators z−1,z,−1. For z=U/V in lowest terms the corresponding primitive row is (U−V,U,−V ). At a prime dividing UV (U−V ) every unit numerator in this row comes from a nonunit argument. At all other primes all arguments are units. The product frames therefore have left side exactly

```text
∑ |_{|}∏ |_{|}
logmax(|U_{j}−V_{j}|,|U_{j}|,|V_{j}|)−lograd^{|}_{|} U_{j}V_{j}(U_{j}−V_{j})^{|}_{|}.
j j
```

This identity is elementary. For one variable the cut in (J) is finite and can be absorbed in the constant at all admissible points. For several variables one cannot drop the cut in general. For three copies of the same large integer z, the height sum is 3logz and the radical costs at most 2logz. The local maximum allows one charge at a shared prime.

Corollary 12.4 (Integer points near polynomial roots). Let g∈ Q[X,Y] have positive Y -degree and let α>0. In the integer box |X|,|Y|≤T , off a fixed proper plane curve, the distance ρ from Y to the nearest complex root of g(X,·) is at least T^{−1−α} for large T . For any 0<h<1, divide [−T,T] into ⌈T^{α}max(1,Th)⌉ equal intervals. In each interval of abscissae all points with 0<ρ≤h lie on a plane curve of degree bounded in terms of g,α alone, allowed to vary with the interval. The distance to the empty set is infinite.

Proof. Include all four coordinate frames (X+a,Y+a^{′}) with a,a^{′}∈{0,1}. At every finite prime some shifted frame has all entries units and unit determinant, so (J) bounds the archimedean maximum alone. Write g_{j} =∂_{Y}^{j}g, d=deg_{Y}g. Off the zeros of these functions for 0≤j≤d, some |g_{j+1}/g_{j}|≥1/(2ρ) for finite ρ. Otherwise the Taylor tail at a nearest root has modulus at most (exp(1/2)−1)|g|. The determinant for (X,g_{j}) is g_{j+1}/(Xg_{j}). Using all these frames, 0≤j<d, and the shifted ones at tolerance ϵ<α/2 therefore gives (2Tρ)^{−1}≪T^{2ϵ} off a fixed curve. This gives the first claim.

Choose l with α(l−1)>2 and use the frames

```text
X_{1}, X_{2}−X_{1},...,X_{l}−X_{1}, g_{j1}(X_{1},Y_{1}),...,g_{jl}(X_{l},Y_{l}).
```

Here 0≤j_{i}<d independently. Again include the shifted coordinate frames, this time in 2l variables. Apply (J) at tolerance 1/(4l) and enlarge its cut to include all excluded zeros and repeated abscissae. For an l-tuple of eligible points in an interval, off that cut, put M=⌈T^{α}max(1,Th)⌉. The determinant splits into the X block and a diagonal Y block. By choosing each j_{i} with the Taylor bound, the largest archimedean modulus is at least

```text
( )_{l−1}( )_{l}
(1)/(T) (M)/(2T) (1)/(2h) ≥2^{−2l}T^{α(l−1)−1}.
```

The inequality uses h<1, separately for Th≤1 and Th>1. This contradicts the bound O(T^{1/2}) for large T , uniformly in h. Thus the cut polynomial vanishes on the lth Cartesian power of the eligible set. If evaluation on that set were injective on plane polynomials through the degree of the cut, the tensor power of the evaluation map would be injective too. This contradicts vanishing of the nonzero cut polynomial, proving the second assertion.

## 12.3 Two types of quotients at algebraic points

Use the data of §4.3, dimX =s>0, and fix an absolute degree bound b. A quotient of the logarithmic cotangent fibre is represented by a nonzero tangent vector ϕ up to scalar. Write h_{q}(ϕ) for its projective height, the weighted sum of log dual norms. This is the degree of the quotient with quotient metric, since the quotient norm of 1 is the reciprocal of the dual norm. Use fixed bundle metrics as in Appendix D. Put H=1+h_{X}(x). Omit p≤b! and finitely many further primes fixed independently of x. With F= Q(x) write

```text
r_{v}=ℓ_{Rv}(imρ_{v}), I(x,F)= ∑ r_{v}w_{v}≤D_{F}+R_{S}(x,F).
retained
```

<!-- Source PDF page 44 -->

Theorem 12.5 (Two bases of quotients). For each ϵ>0, outside a proper closed subset of X there are two F -bases of tangent vectors with the following properties. The omissions and exceptional set may depend on b,ϵ.

1. Each vector of the first basis has h_{q}≤I(x,F ) +ϵH+O(1). It is integral at retained places and agrees modulo p with θ_{v} at each retained place with D_{v}^{+}≠0.

2. Each vector of the second basis has h_{q}≤D_{F}+R_{S}(x,F ) +ϵH+O(1). It is integral at every retained visit and reduces there to c¯_{v} modulo the maximal ideal.

Each basis can avoid any prescribed bounded number of proper F -linear subspaces, with the constant depending on that number. The congruences are imposed simultaneously for each vector.

The proof in Appendix D combines absolute separation with the finite trace argument. The qualitative passage through separation is a deduction made in preparing this account. The Euler lattice, short field basis and single denominator principle come from OpenAI [18, §§10–11]. The difference here is the prescription of nonzero or normalized residues throughout a cofinite set of primes, including primitive directions lost in arithmetic evaluation. The two requirements can be incompatible even after separate rescalings of one direction. In the example following Proposition 4.5 the Euler lift has leading direction (0,1), whereas the primitive direction is (1,0). Rescaling to fix residues need only preserve projective height.

Corollary 12.6. On the same open, h_{KX+S}(x) ≤I(x,F ) +sϵH+O(1). For an extension of the point field one may replace I by D_{F}+R_{S}(x,F ) computed in the larger field.

Proof. At a place with r_{v}>0 the common Euler row has content 𝔪_{v}^{ev−rv} modulo p. Divide each row by this power of a uniformizer. The resulting primitive rows agree modulo 𝔪^{r}_{v}^{v}. Subtracting the first from the others gains (s−1)r_{v} steps in the determinant relative to the product of the row norms. At all other finite places use the ordinary determinant inequality and at infinity allow a fixed factor. The weighted sum of log norms of the tangent determinant is h_{KX+S}(x) up to a bounded metric change, by duality. Therefore

```text
∑s
h_{KX+S}(x)≤ h_{q}(ϕ_{i})−(s−1)I(x,F)+O(1),
i=1
```

which proves the bound. Use §4.3 for extension. The primitive basis alone gives subtraction of (s−1)R_{S}, leaving sD_{F} in the resulting estimate.

## 12.4 Exterior lines and inactive visits

There is a useful refinement when the cotangent line to be measured is defined over an auxiliary field. At a retained v write K_{v}=ker(ρ_{v}) ⊂B_{v}, now a lattice in the cotangent fibre. For 1≤r≤s, a finite extension L/F and 0≠q∈^{∧r}B_{x}⊗_{F}L, put

```text
d(q)=−∑µ_{u}log‖q‖_{u}, µ_{u}=[L_{u}:Q_{p(u)}]/[L:Q].
u
```

Here u runs over the places of L, with Q_{∞}= R, and the norms are exterior norms of the original metrics, using the coefficient maximum in an integral basis at finite places. Thus d(q) is the degree of the line spanned by q with the subspace metric. For u|v|p above a retained place, let

```text
{ }
γ_{u}(q)=logmax 1,p(‖ι̃_{θv}q‖_{u})/(‖q‖_{u}) ,
```

where ι denotes contraction and θ̃_{v} is any integral lift of the Euler functional. Changing the lift adds p times an integral functional and leaves this maximum unchanged.

Proposition 12.7. On the open of Theorem 12.5, uniformly in L and q,

```text
d(q)≤ ∑ µ_{u}γ_{u}(q)+rϵH+O(1).
uretained
```

At every retained place the cost γ_{u} is at most logp. At nonvisits and at visits with ‖ι̃_{θv}q‖_{u}≤p^{−1/ev}‖q‖_{u} it is at most (1−1/e_{v}) logp, where e_{v}=e(F_{v}/Q_{p}). We call the latter visits inactive for q at u.

<!-- Source PDF page 45 -->

Proof. In a row-adapted basis the lifted functional can be chosen to be π_{v}^{ev−rv} times the first coordinate, or zero if r_{v}=0. Indeed the length r_{v} is the length of its image modulo p. Replacing B_{v} by K_{v} multiplies the first basis vector by π_{v}^{rv}. In such a basis write q=e_{1}∧q_{1}+q_{0} with q_{1},q_{0} involving no e_{1}. Its norm changes from max(‖q_{0}‖_{u},‖q_{1}‖_{u}) to max(‖q_{0}‖_{u},p^{rv/ev}‖q_{1}‖_{u}). Since |π_{v}|_{u}=p^{−1/ev} even after extension to L, the increase in log norm is exactly γ_{u}. A quotient ϕ_{i} of the first basis in Theorem 12.5 satisfies

```text
ϕ_{i}(K_{v})=𝔪^{r}_{v}^{v}ϕ_{i}(B_{v}).
```

For r_{v}>0, its first entry has order e_{v}−r_{v} and the others have order at least e_{v}. Thus its image on K_{v} is pR_{v}, which is precisely 𝔪^{r}_{v}^{v}ϕ_{i}(B_{v}). If r_{v}=0 the lattice is unchanged. Thus the projective height of each ϕ_{i} in the modified dual metrics is reduced by I(x,F ) and is at most ϵH+O(1).

Choose r of these basis vectors with nonzero evaluation on q. Bound the evaluation by the modified exterior norm times the product of the modified dual norms, allowing a dimension constant at infinity. The product formula gives the displayed inequality. At nonvisits the Euler row is in the maximal ideal. This gives the improved bound there, and the other bounds follow directly from the contraction formula.

For instance, if q_{1},...,q_{m} are generators of lines over a common finite Galois extension of F and permuted as lines by its group, the fraction a_{v} of inactive lines at a visit is independent of the prolongation u. Since ∑_{u|v}µ_{u}log(p)/e_{v}=w_{v}, averaging gives

```text
(1)/(m)∑d(q_{j})≤D_{F}+R_{S}(x,F)− ∑ a_{v}w_{v}+rϵH+O(1).
j varetainedvisit
```

Here the tame different at a retained place has exponent e_{v}−1. This pays no discriminant of the auxiliary splitting field. An application to varying curves would still need the geometry identifying the lines and their metrics, estimates for their inactive fractions and, for effective conclusions, an effective form of the input.

12.5 A joint bound

Corollary 12.8 (A joint bound for elliptic invariants). Fix positive integers m,b and α>0. Let E_{1},...,E_{m} be elliptic curves over a number field F with [F : Q]≤b, and put L=F (E_{i}[2] : 1≤i≤m). Outside a fixed proper closed locus in the tuple of j-invariants,

∑_{h()≤6(1+)}^{⎛}_{D+} ∑^{⎞}_{+O(1)=}^{{}1 some j_{i} has a pole, _{i}^{jiα⎝F}_{v∤6,vfinite}^{cvwv⎠,cv} 1−1/e_{v} otherwise,

where e_{v} is the ramification index in L/F . For m=1 no exceptional locus is needed.

Proof. On the product of m projective lines with boundary 0,1,∞ in each factor, the log canonical line is 𝒪(1,...,1). Apply Corollary 12.6 at degree bound 6^{m}b and mϵ=α/(1+α), taking the same line for the height. This bounds ∑h(z_{i}) by (1+α)(D_{L}+R_{S}(z,L))+O(1). The roots of the two-division cubics give Legendre parameters z_{i} in L after ordering, and

```text
j_{i}=256(1−z_{i}+z_{i}^{2})^{3}/(z_{i}^{2}(1−z_{i})^{2}), h(j_{i})≤6h(z_{i})+O(1).
```

The product map is finite, so the image of the exceptional locus is proper. For one factor that image has bounded height. The Galois group embeds in S_{3}^{m}, hence there is only tame ramification away from 2,3. At such a place a visit upstairs occurs precisely over a pole, by the displayed formula. Indeed the numerator is a unit at 0,1 and the rational function has a pole at infinity of order two. For each v∤6 the sum of the weights above v equals w_{v}/e_{v} since L/F is Galois. Transitivity of the different then gives a relative contribution (1−1/e_{v})w_{v} and the reduced count adds w_{v}/e_{v} if there is a pole. Omitting additional fixed primes from the reduced count only improves this upper bound. The places over 2,3 contribute a bounded amount since the local different exponent is at most e−1+ev_{p}(e) for absolute index e (by differentiating the Eisenstein polynomial, whose derivative terms have distinct orders modulo e). This gives the assertion. The estimate concerns j and joint ramification. It does not control all changes of minimal discriminant under twisting.
