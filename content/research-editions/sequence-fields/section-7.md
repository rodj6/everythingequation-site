<!-- Source PDF page 18 -->

## 7 Algebraic extensions and a single different

The unique algebraic extension of a derivation need not preserve the integral ring. We identify the obstruction in the same principal parts used above. We first need a form of descent which controls coefficients at valuations of arbitrary rank.

Lemma 7.1 (Valued interpolation). Let a finite group G act on a field L of characteristic zero. For every valuation w of L trivial on Q and every z≠0 there is a finite identity in Ω^{1}_{L/Q}

```text
dlogz=∑b_{j}dlogf_{j}, f_{j}∈(L^{G})^{×}, w(b_{j})≥0.
j
```

We use orders positive on the maximal ideal.

Proof. For the polynomial P (X) =X^{n}+∑_{j<n}p_{j}X^{j} with roots the distinct translates of z, differentiation gives

```text
dlogz=−∑ (p_{j}z^{j})/(zP^{′}(z))dlogp_{j}.
pj≠0
```

<!-- Source PDF page 19 -->

If every other translate y satisfies w(z−y) =min(w(z),w(y)), the denominator has order ∑_{y}min(w(z),w(y)) including y=z. The elementary symmetric expansion bounds each numerator below by this order.

Suppose first that G preserves w. Induct on |G|, with the trivial case given by the identity. Put H = {g : w(gz−z) > w(z)}, a subgroup. If proper, induction descends to L^{H}. The average m of hz over H differs from z by higher order, so has stabilizer H, and its distinct translates have mutual difference of order a=w(z). For f ∈ (L^{H})^{×}, Lagrange interpolation of gm↦→gf gives f =∑c_{j}m^{j} with invariant coefficients by uniqueness. For n=[G : H] the denominator has order (n−1)a, and the numerator coefficient of degree j has order at least w(f) + (n−1−j)a. Therefore every c_{j}m^{j}/f is integral. Use their weighted sum of dlog(c_{j}m^{j}), omitting zeros, and the polynomial formula for m. If H=G, subtract the full mean m. Unless z=m, the leading-term stabilizer of z−m is proper, since its translates sum to zero in residue characteristic zero and cannot all have the same nonzero leading term. Use the preceding case and the integral weights m/z, (z−m)/z.

In general first descend to the fixed field of the stabilizer D of w. For g ∈/ D the two valuation rings for w,w∘g are incomparable. Inclusion would iterate to equality, and the induced finite-order ordered automorphism on values would be the identity. Taking a quotient of witnesses to the two noninclusions gives w(x) >0>w(gx). Choose a positive integer j avoiding cancellation in 1+jhx for every h∈G (at most one forbidden residue for each unit). Then (1+jx)^{−1} is a unit at w, integral at all translates and of positive order after g. Multiply these elements over g∈/D and multiply the result over its D-translates. This produces v∈L^{D} of order zero with w(gv) >0 off D. For z∈ (L^{D})^{×} choose a positive integer l such that w(gz) +lw(gv) ≠w(z) for all g∈/D. Only finitely many integers are excluded. Apply the polynomial formula to zv^{l} and v, then subtract. This proof uses no Archimedean property of the ordered group.

For number fields F_{i} ⊂ Q of uniformly bounded degree, let F consist of their sequences of absolute logarithmic Weil height O(H_{i}), with equality on a large set as before. Put

```text
B={x∈F:m_{i}x_{i}∈𝒪_{Fi} forsomem_{i}∈Z_{>0}, logm_{i}=o(H_{i})}.
```

Here B denotes an integral algebra. Once finiteness is established put B^{♯}={z∈F : Tr_{F/K}(zB) ⊂A}. For embeddings σ_{i} : F_{i}↪→ C take λ_{σ}(x) =lim_{𝒰}H_{i}^{−1}log|σ_{i}(x_{i})|, with value −∞ at zero. If α generates F/K with α_{i} integral, call E_{i}= Q(α_{i}) the visible fields. They can be proper subfields of F_{i}.

Theorem 7.2. F/K is finite, of degree d say. Each D∈𝔤_{Q} extends uniquely to F , compatibly with inclusions and conjugation, and λ_{σ}(Dx) ≤λ_{σ}(x) at every such embedding. For a finite list in F^{×} take squarefree integers P_{i}>0 of log size O(H_{i}) divisible by all rational primes ramified in E_{i} or lying below a place with nonzero order of a listed argument. For P=[P_{i}] and each listed x,

```text
( )
(Dx)/(x)modB=c_{P}(D)τ(x), τ(x)= (θ_{w}(dlogx_{i}))/(p)mod𝒪_{ww|p}∈P^{−1}B/B. (7.1)
```

Here w runs through the places of E_{i} above p|P_{i}, with the rule of Definition 4.4 for p>d and zero for p≤d. The multiplier is the one from Proposition 5.2.

Moreover D(B) ⊂B^{♯} and there is a B-linear isomorphism

```text
Ω^{1}_{B/A}≃B^{♯}/B, dx↦−→xτ(x) (0≠x∈B).
```

The map dx↦→DxmodB is this isomorphism times c_{P0}(D) for P_{0} the product at each index of rational primes p>d ramified in E_{i}. Thus D(B) ⊂B exactly when DP_{0}/P_{0}∈A.

Proof. The finite extension. The sequences in Q of bounded degree and height O(H_{i}) form a field. They are algebraic over K, since the coefficients of their monic minimal polynomials have heights O(H_{i}) by the symmetric functions, and the degree is constant on a large set. Conversely, for a fixed monic polynomial over this field, its specialized coefficients generate number fields of bounded degree. The roots have bounded degree and height O(H_{i}) by the local root bounds. Indeed at each place their absolute values are at most the maximum of one and the coefficient norms, with an extra factor two at infinity. Taking all roots gives a splitting in the sequence field, which is therefore an algebraic closure of K.

Every finite tuple in F generates a field of degree at most sup_{i}[F_{i} : Q] by applying the degree bound to a primitive element. This proves finiteness. An element of bounded degree and height O(H_{i}) admits an integral multiple by a rational integer of log size O(H_{i}), for instance the norm of its denominator ideal. Choose an integral generator α in this way. The minimal polynomial over K specializes to give [E_{i} : Q]≤d. A smaller

<!-- Source PDF page 20 -->

degree on a large set would give a polynomial relation of smaller degree over K by the same coefficient bound as above. Hence [E_{i} : Q]=d on a large set.

Each fixed finite list in F belongs to E_{i} on a large set, by expressions in the power basis. Applying this in both directions to two generators shows independence of E_{i} on a large set. Integrality for an element of E_{i} is tested there by intersection with 𝒪_{Fi}. The discriminant of the power basis is a nonzero integer of log size O(H_{i}) and is divisible by the field discriminant. For a nonzero argument the norms of its numerator and denominator ideals also have log size O(H_{i}) by the height formula for it and its inverse. These bounds supply the asserted P without a discriminant bound for the ambient F_{i}.

The unique extension to the algebraic closure exists by separability and restricts to each subextension. It commutes with K-automorphisms by uniqueness. The height bound on an element and its inverse bounds λ_{σ} on nonzero elements, and the triangle inequality makes −λ_{σ} a valuation. Extend the embeddings at the indices and apply Lemma 7.1 to a finite normal closure over K with this valuation. Evaluating on D gives λ_{σ}(Dx/x) ≤0 because every invariant argument belongs to K. This proves the bound for x≠0.

Realizing principal parts. The family defining τ(x) prescribes a class with denominator dividing p at each w|p. For p>d the extensions are tame. At unramified places where x_{i} is a unit the class is zero. The Chinese remainder theorem in 𝒪_{Ei} gives an a_{i} congruent to (P_{i}/p)θ_{w}(dlogx_{i}) modulo p𝒪_{w} at the specified places, with zero at the small primes. To bound its size write a_{i}=∑_{j<d}a_{ij}α_{i}^{j} over Q and reduce each a_{ij} modulo P_{i}Z into

[0,P_{i}). This subtracts an element of P_{i}𝒪_{Ei} and bounds all conjugates by exp(O(H_{i})). Thus [a_{i}/P_{i}]∈P^{−1}B realizes the family. Adding more support primes leaves the class unchanged.

Two such families give the same class precisely when the primes at which some component differs have log sum o(H_{i}). Their product clears the difference, and conversely a rational integer clearing it must be divisible by every one of them. This criterion uses the denominator bound of one p per prime. For arbitrary elements one must clear denominators with full multiplicity. The construction is compatible with a finite enlargement of the fields of bounded degree, by tame compatibility outside finitely many primes and integral intersection. Multiplication by A/PA is well defined on P^{−1}B/B.

A finite choice of identities. Take a finite normal extension L/K containing F in the above algebraic closure, and write G=Gal(L/K). At the indices use a single sequence of number fields L_{i} of bounded degree containing E_{i} and representatives of generators of L. Form the G-stable subfield L_{0} generated over Q by the orbits of the listed arguments. It is finitely generated, and L^{G}_{0} ⊂K. For each listed x consider all identities

```text
dlogx=∑b_{j}dlogf_{j} inΩ^{1}_{L0/Q}, b_{j}∈L_{0}, f_{j}∈(L^{G}_{0})^{×}.
j
```

We claim that a finite set of these suffices on a large set of indices, in the following sense. At every finite place of L_{i} one of the identities has integral specialized coefficients, except above a fixed finite set of rational primes where a fixed bound on their absolute values suffices. We use |p|_{p}=p^{−1}.

Indeed the field L_{0} is countable. Enumerate the identities, allowing repetitions, and for each fixed initial segment fix expressions for the entries in terms of the generators. They specialize with all requisite nonzeros on a large set. The invariants in this segment specialize there to the chosen rational representatives. If the claim fails, for each fixed n there is on a large set a place defeating all of the first n identities, with bound e^{n} for p≤n and integrality for p>n. Choose at each index the largest such n_{i} ≤H_{i} with the requisite specializations, and one witnessing place w_{i} over p_{i}. We have n_{i}→∞ along 𝒰. All choices here and below may be filled arbitrarily off the relevant large set.

For a∈L^{×}_{0} take the class of (−log|a_{i}|_{wi})_{i} in the ordered ultrapower of R modulo the convex subgroup of bounded elements. Each fixed field identity holds on a large set, so this is a valuation trivial on Q. Nonnegative value means bounded absolute value on a large set. Lemma 7.1 now gives one identity in the enumeration with this property for all its coefficients. Either p_{i} is constant on a large set, when the increasing bound e^{ni} suffices, or p_{i}→∞ along 𝒰. In the latter case a nonintegral coefficient has absolute value at least p^{1}_{i}^{/[Li:Q]} and hence boundedness forces integrality. In both cases we contradict the choice of w_{i}. This proves the claim, separately for each member of the finite list.

Specialization at a finite place. Take the irreducible Q-locus of the generators of L_{0} and a smooth projective resolution Y of its closure with the divisors of all the finitely many x,f_{j} supported in a strict normal crossings divisor S [16]. The specialized tuple gives y_{i}∈ (Y −S)(L_{i}) on a large set via the isomorphism open. Indeed the defining ideal is finitely generated, and any fixed denominator nonzero at the generic point remains nonzero on a large set. Shrink that open also for the coefficients of the finite set of identities. On it the identities of

<!-- Source PDF page 21 -->

rational forms hold as identities of sections, by local freeness. This is specialization in the cotangent fibre at y_{i}, before passing to arithmetic differentials.

Spread out the proper smooth pair and the monomial expressions for the arguments, away from a fixed finite set of primes. Enlarge this set to include the exceptions in the finite choice above and all possibly wild primes for L_{i}. At a remaining place w|p extend y_{i} over 𝒪_{w} by properness. All the logarithmic sections for x,f_{j} lie in the pulled-back free log cotangent lattice. For the selected identity the numbers b_{j}(y_{i}) are integral in 𝒪_{w}. Consequently the identity holds in this lattice by injection into its fraction space. We have used integrality of the coefficient values on the trait, without requiring the rational functions b_{j} to be regular near its closed point. Applying the Euler row gives

```text
θ_{w}(dlogx_{i})=∑b_{j}(y_{i})v_{p}(f_{j,i}) in𝒪_{w}/p𝒪_{w}.
j
```

Here v_{p}(p) =1 on Q. For a rational value p^{a}u the Euler rule gives a since the unit u is from Z^{×}_{p}. The congruence holds modulo p, including the nilpotents at ramified places.

Comparison with the derivation. Enlarge P to a squarefree P^{′} covering all rational supports of the finitely many f_{j}. Represent c_{P}′(D) by a rational integer sequence C of log height O(H_{i}). Indeed, given a lift a/m∈A in integer representatives, reduce a/m modulo P^{′}/gcd(P^{′},m) to a nonnegative integer smaller than that modulus. The difference divided by P^{′} has denominator dividing mgcd(P^{′},m), of log size o(H_{i}). For each f_{j} write

```text
(Df_{j})/(f_{j})=C∑(v_{p}(f_{j,i}))/(p)+e_{j}, e_{j}∈A,
p
```

where the sum denotes its sequence. This is Proposition 5.2. A single rational integer sequence m with logm_{i}=o(H_{i}) clears all the e_{j}.

Evaluate all the chosen differential identities on D in L. These finitely many equalities hold on one large set. At each good w|p use the selected identity. The terms of each prime sum other than the p-term are integral there. The Euler congruence therefore gives, for any lift of its value,

```text
( )
m_{i} ((Dx)_{i})/(x_{i})−C_{i}(θ̃_{w}(dlogx_{i}))/(p) ∈𝒪_{w}.
```

At the finitely many omitted primes each coefficient has bounded absolute value and each sum has at most one p in its denominator. A fixed additional integer makes the same comparison integral there, with the stated convention on omitted parts. Now descend by integral intersection to E_{i}, using compatibility of the Euler rule, and restrict c_{P}′(D) to c_{P} (D). This proves (7.1).

Bases and trace duality. We next pass from ordinary local differentials to a global B-module. Write R_{i}=𝒪_{Ei}. In its Minkowski lattice choose an integral basis (β_{i1},...,β_{id}) of lengths exp(O(H_{i})). For instance the projected shortest-vector argument of Lemma 2.3 bounds the product of the lengths by a dimension constant times the covolume. The latter is bounded by the volume from the power basis, and every nonzero algebraic integer has some conjugate of modulus at least one. The inverse embedding matrices also have entries of size exp(O(H_{i})) by cofactors, since the squared determinant is the nonzero integral discriminant when all complex embeddings are used.

For x∈F , all conjugates of x_{i} have sizes at most exp(O(H_{i})). The coefficients in this integral basis are rational of height O(H_{i}) by the inverse bound and the common denominator estimate. They belong to A exactly when x∈B. In particular β_{j}=[β_{ij}] form an A-basis of B with integral multiplication tables of log size O(H_{i}). Traces are computed by these tables. The trace-dual basis consists of the sequences of trace-dual elements at the indices, again of height O(H_{i}) by inversion of the integral trace matrices. Therefore

```text
B^{♯}=^{{}z∈F:m_{i}z_{i}∈R_{i}^{♯}forsomem_{i}∈Z_{>0}, logm_{i}=o(H_{i})^{}},
```

where R_{i}^{♯} is the inverse different of R_{i}.

Local ordinary differentials. For p>d, on the completion at w|p take the ordinary differential of an integral argument, followed by the Euler map and division by p modulo 𝒪_{w}. In the tame chart π^{e}=p after unramified enlargement this gives

```text
𝒪_{w}/(π^{e−1})dπ−→π^{1−e}𝒪_{w}/𝒪_{w}, dπ↦−→(π)/(ep).
```

The image generates and has the required annihilator. Étale base change and faithful flatness give the isomorphism before enlargement. The target is precisely the local inverse different modulo the integer ring. For

<!-- Source PDF page 22 -->

p≤d both modules are killed by a fixed integer independent of i. Indeed the different exponent is at most e−1+ev_{p}(e), since in the derivative of an Eisenstein equation of degree e the nonzero terms have distinct orders modulo e, and the leading term has the displayed order. Here and below local orders are normalized by a uniformizer unless an order on Q is specified.

For x_{i}∈R_{i} the ordinary rule above has value x_{i} times the logarithmic rule on x_{i}≠ 0. It is zero on rational integers and satisfies addition and Leibniz by ordinary differentiation. Using zero at p≤d defines a derivation on integral representatives with values in B^{♯}/B, since every remaining part is killed by p and is supported on P_{0}. The realization of principal parts above applies. Localize by the small rational integers, which are units of A, to obtain an A-derivation on B. For x=a/m with m such an integer, τ(m) =0 because its support has negligible log sum. Hence the localized value is still xτ(x). Denote the induced B-linear map on Ω^{1}_{B/A} by Φ.

An integral presentation. We verify injectivity of Φ without assuming that local identifications commute with passage to sequences. Use symbols e_{j}=dβ_{j} and write 1=∑u_{j}β_{j}, β_{j}β_{k}=∑_{l}h_{jkl}β_{l}. The relations over B are generated by

```text
∑u_{j}e_{j}, β_{j}e_{k}+β_{k}e_{j}−∑h_{jkl}e_{l}.
l
```

In fact an A-linear map defined on the basis and respecting these relations kills A and satisfies Leibniz on every pair by bilinearity. Expand the free module and the B-multiples of these relations in the integral basis. This gives a matrix over A with d^{2} rows and a fixed number of columns, represented by integer matrices M_{i} with entries of size exp(O(H_{i})). At index i the same presentation gives Ω^{1}_{Ri/Z} over Z. Tensoring with Z_{p} gives the product of the local ordinary differential modules by base change and R_{i}⊗ Z_{p}=∏_{w|p}𝒪_{w}.

Suppose a class maps to zero. After multiplication by a small positive integer it is represented by integer vectors a_{i} of size exp(O(H_{i})). Vanishing in B^{♯}/B gives another such multiplier of log size o(H_{i}) making all its local principal parts zero. Multiply also by the fixed integer killing the modules for p≤d. For the resulting vectors a^{′}_{i}, the local isomorphisms imply a^{′}_{i}∈im(M_{i}⊗ Z_{p}) at every prime. The cokernel over Z is finitely generated and torsion by separability, so a^{′}_{i} belongs to the integral column span.

Bounded integral certificates. For an integer matrix of fixed format and an integer vector in its column lattice, both of size exp(O(H_{i})), the coefficients of an integral solution can be taken of size exp(O(H_{i})). For positive rank choose independent columns of full rank and rows giving an invertible minor of absolute determinant ∆_{i}. Multiplying any other column by ∆_{i} puts it in the integral span of the chosen ones by Cramer’s rule on these rows and independence. In any integral solution reduce the coefficients of the other columns modulo ∆_{i} into [0,∆_{i}), adjusting the chosen coefficients integrally. The remaining right side has size exp(O(H_{i})) and Cramer’s rule bounds the chosen coefficients as well. Rank zero is immediate. Applying this to M_{i} and a^{′}_{i} gives coefficients in A. All the multipliers used were units in A, which proves injectivity.

Surjectivity and annihilator. Represent a class of B^{♯}/B after multiplication by a small integer by elements of R_{i}^{♯}. At each p|P_{0,i} choose a local preimage on the d^{2} expanded generators by the local isomorphisms. Their Z_{p}-coefficients may be taken modulo p because p kills the local target. Combine the coefficients by the Chinese remainder theorem into integers in [0,P_{0,i}). Their log heights are O(H_{i}). This gives a preimage over A, since the only remaining discrepancy is killed by a fixed integer at p≤d. Undoing the initial unit proves surjectivity.

In particular P_{0} annihilates the target. At every prime in P_{0,i} at least one component of the target is nonzero. The same construction realizes a class nonzero at one such component for each of these primes simultaneously. If an integer sequence a annihilates this class, then for some small rational integer sequence m, m_{i}a_{i} kills each of these components, hence P_{0,i}|m_{i}a_{i} on a large set. Thus a∈P_{0}A. Clearing a small denominator proves that the annihilator in A is exactly P_{0}A, also when P_{0} is a unit.

Finally multiply (7.1) by x∈B\0. Since Φ(dx) is killed by P_{0}, the multiplier restricts to c_{P0}(D). This proves D(B) ⊂ B^{♯} and identifies the map on ordinary differentials. By surjectivity and the annihilator calculation it is zero exactly when c_{P0}(D) =0 in A/P_{0}A. The generator ξ(P_{0}) of Proposition 5.2 makes this equivalent to DP_{0}/P_{0}∈A.

For a moving odd prime p, the identity D√p=Dp/(2√p) exhibits the possible pole when the multiplier is nonzero modulo pA. Conversely, preserving the integral rings of every quadratic extension forces D=0. Indeed for a squarefree positive sequence P with logP_{i}=O(H_{i}), either P=1 on a large set or √P generates a quadratic extension. In the latter case the odd ramified primes are precisely the odd divisors of P . The prime two is a unit in A. Thus the test kills every multiplier, and Proposition 5.2 and Theorem 5.1 give D=0.

There is a useful consequence for determinants. On a fixed finite list, after clearing negligible errors, each derivation column is integral plus a rational multiple of the same Euler column divided by p at a retained

<!-- Source PDF page 23 -->

place. In a local logarithmic coframe of a fixed strict pair, this latter column has pole order at most e−1 at a nonvisit and e at a visit by Definition 4.4. An alternating minor uses the pole column at most once. Thus its cost is bounded by one tame different and one reduced visit, regardless of the number of columns.
