<!-- Source PDF page 23 -->

## 8 Division and the Poincaré line

A point of the dual abelian variety specifies both a line bundle and an extension by G_{m}. Dividing the point in the dual variety produces splittings whose differences are characters of torsion. Dividing a specified vector in the extension measures intersection orders modulo the level. We compare the two operations and give a separation hypothesis under which a fixed level suffices to recover a normalized height.

## 8.1 Splittings and their orientation

Let B/S be an abelian scheme, let 𝒫 be its Poincaré line on B×B^{∨}, trivialized on both axes, and write G_{Y} =𝒫(−,Y )^{×} for Y ∈B^{∨}(S). We use the classical biextension laws, i.e. the tensor identifications for addition in each variable, compatible under interchange [37, 35]. Write [n]_{j} for multiplication in the jth variable, including its action on nonzero vectors. For x∈B[n], h∈B^{∨}[n], let t_{j} be the induced trivialization of 𝒫(x,h)^{⊗n}. Our convention for the perfect Weil pairing is w_{n}(x,h) =t_{2}/t_{1}. This specifies the sign even if the dual pairing is elsewhere defined by the opposite ratio.

Proposition 8.1. For n≥1 there is an isomorphism of fppf torsors under B^{∨}[n]

[n]^{−1}Y −→ Spl^{(}G_{Y}[n]−→B[n]^{)}, z↦−→s_{z}, s_{z}(x) =([n]_{2}v)/([n]_{1}v), v∈𝒫(x,z)^{×}.

The formula uses any local v in the fppf topology. The denominator is a scalar by rigidification. The ratio s_{z+h}(x)/s_{z}(x) equals w_{n}(x,h). For the ath tensor power, a ∈ Z, the ratio pulled back along z ↦→ az is w_{n}(x,h)^{a}.

Proof. Both entries scale by the nth power under a change of v. Interchange of the laws gives [n]_{1}s_{z}(x) =1, and addition in the first variable makes s_{z} a homomorphism lifting the identity. Multiplying v in the second law by a vector above (x,h) gives the asserted ratio. Splittings exist fppf locally by divisibility of Y , and any two differ by a character of B[n] into µ_{n}. For clarity, the Cartier duality used here holds even in residue characteristics dividing n. Indeed for h∈B^{∨}[n], the ratio [n]_{1}v/[n]_{2}v for v over (x,h) gives a rigidified multiplicative frame of [n]^{∗}𝒫(−,h) on B, independent of the choice of v. Under translation by B[n] it changes by w_{n}(−,h)^{−1}. A trivial character therefore descends the frame along the faithfully flat map [n], so h=0. This works after arbitrary base change. The resulting finite monomorphism B^{∨}[n]→B[n]^{D} is an isomorphism, since a finite monomorphism is a closed immersion and both schemes are finite locally free of the same rank. Equivariance now gives the isomorphism of torsors. For the power the new class is aY , and the induced change of division point is ah.

In particular an intrinsic translation by h on the torsor for aY still pairs with h just once. At a=0 the pullback is constant while the split extension can have many splittings. The integer a is quite separate from an affine input to a family and from its origin.

Over a characteristic-zero field F_{0}, pass to F =F_{0}(B[n]) and fix a Z/n-basis x_{j} of B[n]. For a nonzero frame e_{j} at (x_{j},Y ), write s_{z}(x_{j}) =u_{j}e_{j}. The resulting equations are

```text
u^{n}_{j} =c_{j}, c_{j}=([n]_{1}e_{j})^{−1}.
```

Their product is the full torsor over F since a splitting is specified by its basis values, each an n-torsion lift. For N=mn, x_{n}=mx_{N} a compatible basis entry, and NZ=Y , interchange gives [m]_{1}s^{N}_{Z} (x_{N} ) =s^{n}_{mZ}(x_{n}), with superscripts denoting levels. Indeed one may use [m]_{2}[m]_{1}v as the lower frame in the splitting formula. Hence if [m]_{1}e_{N}=de_{n}, then

```text
u_{n}=du^{m}_{N}, c_{n}=d^{n}c_{N}.
```

Changing e_{j} by f changes c_{j} by f^{−n}. The class in F^{×}/F^{×n} is intrinsic to the labelled evaluation. Its representative and the logarithmic differential of that representative can both vary.

<!-- Source PDF page 24 -->

Here is a loss of information even with all the splitting fields. Assume a principal polarization over F_{0}, so dual n-torsion is rational over F . If d=gcd(n,|a|), then

```text
F([n]^{−1}aY)=F([n/d]^{−1}Y). (8.1)
```

Indeed (n/d)z=Y implies that (a/d)z is a division point on the left. Bézout recovers z from this point and Y , and the other choices differ by rational torsion. This includes a=0. The fields forget the sign of a. By contrast the labelled ratios of Proposition 8.1 at a primitive pair detect amodn, so unbounded levels recover the integer. The primitive pairs exist on geometric fibres of positive dimension in characteristic zero by perfection.

For comparison with complex realizations, let M be a free abelian group of finite rank with a marking P : M→B(C) and put

```text
Λ_{P} ={(j,u)∈M×LieB:expu=P(j)},
M_{n}={(j,Q)∈M×B(C):nQ=P(j)}/{(nj,P(j)):j∈M}.
```

Then Λ_{P}/nΛ_{P} ≃M_{n} via (j,u) ↦→ (j,exp(u/n)). Lifting Q by the exponential proves surjectivity. If the image is (nj^{′},P (j^{′})) before quotient, (j^{′},u/n) ∈Λ_{P} , proving the kernel statement. The exponential sequence exhibits Λ_{P} as an extension of M by the period lattice. The same formulas work on a split torus. For algebraic data M_{n} is defined by algebraic division and carries its Galois action. The displayed comparison uses a complex embedding, and is functorial in maps of marked groups and compatible with N→n by multiplication by m on Q.

## 8.2 When a power is forced by the family

To distinguish recognition from a choice of exponent we specify a category. For each principally polarized abelian scheme of positive dimension over locally Noetherian bases and for the split torus of rank one, write G for the group. A rule supplies a G[n]-torsor on the varying G, pointed over the origin, for every n. Torsors are for the fppf topology, with structure group pulled back from the base of G. Require coherent pointed equivariance under base change and polarized isomorphisms (respectively torus isomorphisms). For inclusions of elliptic factors into products with product polarization, pushout by the induced torsion map must give the pulled-back torsor. For n|N require the corresponding pushout by [N/n]. Additionally require the rule on the relative smooth locus of the projective Weierstrass cubic

```text
y^{2}+xy=x^{3}+t overQ[[t]],
```

with compatibility on both fibres. Here the actual étale group G[n] is used, without a finiteness requirement across the node.

Theorem 8.2. Up to coherent pointed isomorphism these rules are indexed by a∈ Ẑ. At level n the torsor over Y is [n]Q=[a_{n}]Y , for any integral lift a_{n} of amodn. Evaluate the torus rule at Y =1+ϵ over Z[ϵ]/(ϵ^{2}) with its given pointing on reduction. Write c_{n}∈[0,n) for the integer representing the relative Kummer class. The rule comes from one integer if and only if there exists M≥1 such that c_{n}/n∈/[2/5,3/5] for every multiple n of M.

Proof. On a complex abelian fibre with period lattice Λ, continuation from the pointing gives the homomorphism Λ→G[n]=Λ/nΛ classifying the torsor. It factors through Λ/nΛ. Indeed the pointing identifies the whole fibre above the origin with the translation group, so the monodromy determines the pointed equivariant cover even when it is disconnected. The resulting isomorphisms are algebraic by finite étale comparison. In a family the matrices are locally constant in period coordinates by path lifting. Indeed the universal family on the smooth moduli stack may be treated on scheme charts. On overlaps the pointed base-change maps identify the monodromy maps, so these locally constant maps descend and pull back to the complex period domain. On the connected Siegel space of marked principally polarized tori they are therefore constant. A change of symplectic marking conjugates the matrix, so it commutes with the integral symplectic group. In dimension one a matrix commuting with both integral elementary shears has zero off-diagonal entries and equal diagonal entries modulo n. Product inclusions force this same scalar on every power of an elliptic curve, hence in each dimension by connectedness. Ordinary division has reduction of periods as its monodromy, so multiplication by the scalar realizes the rule.

For passage to integral bases use the smooth moduli stack of principally polarized abelian varieties over Z and its complex period description [39]. On a finite-type smooth scheme chart the universal abelian scheme is

<!-- Source PDF page 25 -->

regular and flat over Z. At each generic base point embed its field into C and descend the pointed isomorphism by uniqueness on the double overlap of the faithfully flat field extension. Indeed a pointed automorphism is a map from the abelian scheme to the affine torsion group, constant on the parameter since the direct image of the structure sheaf is the base structure sheaf. The pointing then forces the translation to be zero. This also proves uniqueness after arbitrary base changes. The equivariant isomorphism scheme of the two torsors is finite over the universal abelian scheme, so the generic section extends on each integral component by normality, using integrality of its coordinates. Pointing persists by density. Uniqueness gives descent on overlaps and coherence. On the universal split torus the Kummer sequence gives w^{n}=X^{bn} since Z[X^{±1}] is factorial and the pointing removes the constant factor. A pointed automorphism on this universal torus is trivial, since an nth root of unity in the Laurent ring is constant. Naturality thus determines the comparison on every split torus by pullback from Z, even though individual nonreduced fibres can have additional automorphisms. Level compatibility reduces both scalars modulo every divisor.

The cubic has discriminant −t(1+432t), regular total space and a split node with tangents y=0,−x. Discriminant order one gives minimality. The special fibre is irreducible of type I_{1}, so the smooth locus is the Néron model [34, Thms. 5.4–5.5]. Multiplication by n is étale and surjective on fibres, with kernel of order n^{2} generically and n on the special fibre. To compare with the scalar rule on this trait, trivialize both torsors on étale charts of G. A generic isomorphism there is translation by a generic n-torsion section. It extends to G on each chart by the Néron mapping property since the chart is smooth over the trait. The extension remains n-torsion by density, and uniqueness glues. On the special fibre X^{an−bn} must now be an nth power, so a_{n}=b_{n}modn. Conversely each profinite scalar defines the rule. Changing an integral lift by nk translates Q by [k]Y , and multiplication by N/n followed by this adjustment gives compatible level maps.

Relative units at the infinitesimal test are 1+ϵZ, with nth powering given by multiplication by n. Thus c_{n}=amodn. In R/Z form

```text
C=^{∩} {c_{n}/n:M|n}.
M≥1
```

Compactness and common multiples give a nonempty set. Its points are limits along levels eventually divisible by each fixed integer, by using factorials to select approximations. Since jc_{jn}/(jn) =c_{n}/n modulo one, division and multiplication of such levels, passing to subsequences, give jC=C for each j≥1. An irrational point gives dense multiples, and torsion of unbounded order gives arbitrarily fine grids. Otherwise some integer kills C, so C={0}. The interval hypothesis excludes the full circle. Compactness now gives M such that for every multiple n, the signed least residue u_{n} has |u_{n}|<n/3. Then u_{2n}=u_{n} by congruence and the strict bound. Doubling any two multiples repeatedly makes their unchanged residues congruent modulo arbitrarily large powers of two, so they coincide and determine all levels. Conversely an integer passes the test once M is sufficiently large.

The quantifier on multiples matters. The element ∑_{j≥1}j!∈ Ẑ has positive unbounded residues of size o(n) on n=m! as m tends to infinity. These are incompatible with a single ordinary integer. In the stated category a change of integer power between two primary towers fails the all-multiples test.

## 8.3 Which lattice do the division tests measure?

Return to the mixed characteristic trait and notation R,𝔪, B,U,B_{1} of Proposition 4.1, so B here denotes the log cotangent lattice. Fix a nonzero integer power a and a label f as in that proposition. Allow an integral log tangent v to change s_{j}(x) by a factor 1+ϵb_{j} and the transverse coordinates by additive increments ϵc_{j}, with ϵ^{2}=0. These choices realize every v∈B^{∨} by the étale chart.

Proposition 8.3. The integral division classes, for every v and at all p-power levels, of the ratio of the displaced and original powered labels determine the row adlogf. Write V for the span of the recovered rows and W for the span of those whose powered values admit integral Kummer torsors at every such level. Then

```text
V =aB, W=aU, V ∩√(p,W)Sym_{R}V =W+𝔪V =aB_{1}.
```

Proof. The ratio, formed first over the fraction field, is the integral relative unit 1+ϵa(dlogf)(v). Its Kummer class with pointing on reduction gives the coefficient modulo p^{h}R at level p^{h}, since powering relative units multiplies coefficients. The intersection of these ideals is zero. The branch equations and translated transverse coordinates generate B by their log rows. Extension of all central-value torsors requires the order multiplied by a to be divisible by every p^{h}, hence the order itself to be zero. This gives W . Modulo p, every element of 𝔪 is

<!-- Source PDF page 26 -->

nilpotent. Modulo 𝔪 and W the symmetric algebra becomes the polynomial algebra on the quotient vector space. Its reducedness gives the radical identity in degree one.

The inverse of B→aB must be applied to the image lattice before reducing it in B when p|a. Reducing the inclusion first can annihilate every row. Even the variation itself disappears if the root classes of the ratios are taken only over the fraction field, where p is invertible. This is where the retained integral comparison enters.

## 8.4 Legendre parameters and common ramification

Take E_{z} : y^{2}=r(r−1)(r−z), z≠ 0,1, in characteristic zero and let T_{0},T_{1},T_{z} denote the three finite branch points. On the second factor of E_{z}^{2} the Poincaré line at T_{j} has class T_{j}−0_{E} under the origin polarization. Its meromorphic frame with that divisor, normalized to leading coefficient one at 0_{E} in the parameter −r/y, has first double r−j. Indeed [2]_{1} squares the section and uses 2T_{j}=0_{E} to trivialize the target. The resulting function has divisor 2[T_{j}]−2[0_{E}] and leading coefficient one by the axis rigidification. Ratios of evaluations at (T_{z},T_{1}) for j=0 and at (T_{z},T_{0}) for j=1 therefore give the actual functions z,1−z. On the sign quotient of halves of T_{0},T_{1}, respectively, the equations are r^{2}=z and (r−1)^{2}=1−z. In fact translation by the point of abscissa a sends r−a to (a−b)(a−c)/(r−a) by the chord law, where b,c are the other roots. A fixed class modulo sign is a half. The third pair of halves requires r=z±√z(z−1). Thus ordering all cyclic subgroups of order four can require √−1 in addition to the displayed roots.

The relation to differential measurements is already visible in the relative de Rham calculation. For comparison with the normalization of the Kodaira–Spencer map see [28, §5.2.2]. With η=dr/(2y),

```text
( ) ( )
∂_{z}η=(η)/(2(r−z)), d_{Ez} (y)/(r−z) = (r−z)−(z(z−1))/(r−z) η.
```

Here ∂_{z} differentiates at fixed r, and the first identity represents the Gauss–Manin derivative. On the smooth affine open where y≠0, the lift acts by ∂_{z}y=−y/(2(r−z)), so the relative Lie derivative of dr/(2y) gives this expression. The forms represent second-kind classes on the proper curve, which inject on restriction. Modulo exact forms and the holomorphic line, the coefficient of rη is κ=dz/(2z(z−1)) after inserting dz. The basis is independent since a primitive of (r−c)η would have a single simple pole. Consequently

$$
\big(d\log z,d\log(1-z),d\log(z/(1-z))\big)=2\kappa\,(z-1,z,-1).
$$

For several parameters pulled back to a common smooth base, each nonzero maximal wedge uses distinct blocks. In each such wedge the factors are exactly the displayed coefficients times the wedge of the respective κ’s. A common nonzero integral power a multiplies every s-row minor by a^{s}, preserving their projective height by the product formula. This explains why the labelled characters retain information lost in this degree.

Theorem 8.4. Let z_{1},...,z_{m} be parameters in a finite extension of Q_{p}, with p≠2. Let U be the maximal unramified extension, π a uniformizer and v(π) =1. For every odd n prime to p the following fields over U, inside one algebraic closure, coincide. The first splits all nth roots of z_{j},1−z_{j}. The second defines individually all cyclic subgroups of order n of all E_{zj} . They are

```text
U(π^{1/e}), e=(n)/(gcd(n,a_{1},...,a_{m})), a_{j}=max^{(}|v(z_{j})|,|v(1−z_{j})|^{)}.
```

This is compatible with forgetting entries and passing to divisors of the level.

Proof. Units in U have nth roots by Hensel’s lemma, giving the first field by Bézout. At a_{j}=0 the elliptic curve has good reduction, so all its n-torsion is defined over U by finite étaleness. Otherwise

```text
j(E_{z})=256((1−z+z^{2})^{3})/(z^{2}(1−z)^{2}), v(j(E_{z}))=−2a_{j}.
```

The inverse series Q=j^{−1}+744j^{−2}+··· with integral coefficients gives a Tate parameter over the original complete field, of order 2a_{j}. The Tate curve with this parameter has the same j-invariant. Since j is neither 0 nor 1728, the curves differ by at most a quadratic twist. Tate uniformization [29, Thm. 1], [38, App. C, §14], applied over finite extensions, identifies the untwisted torsion with the group generated by µ_{n} and Q^{1/n} modulo Q^{Z}. The twist acts by scalars. Over U the remaining action is an upper triangular shear. Its off-diagonal entry bmodn is the exponent of the root of unity by which Q^{1/n} changes. The cyclic subgroup generated by (0,1) is sent to the one generated by (b,1), equal to it only if b=0, even for composite n. Thus the field is obtained by

<!-- Source PDF page 27 -->

adjoining Q^{1/n}. Since 2 is invertible modulo n, taking the compositum gives the same formula. All equalities are of subfields.

For rational parameters the local discriminant contributions at p∤2n are therefore identical for the two joint Galois splitting fields. Each contributes (1−1/e) logp to the logarithm of the absolute discriminant divided by the field degree, by the tame different formula. This equality permits genuinely different global covers. For example over C(z) at prime level ℓ>5 the two root functions have independent classes by their orders at zero and one. The projective torsion cover has perfect geometric group. Indeed let z lie between zero and one. The lifted segments from 0 to z and z to 1 are vanishing cycles on the double cover intersecting once, and hence a homology basis. A full circuit about either endpoint gives the square of its Dehn twist by the nodal monodromy formula (the local smoothing parameter is a unit times the square of the branch separation). Modulo ℓ these give opposite elementary shears of step ±2, generating SL_{2}. This group is perfect since each elementary shear is a commutator with a diagonal element of square different from one. So is its projective image, which has no nontrivial abelian quotient. Appendix C compares the integral deformation problems rather than the global fields.

## 8.5 Contacts on abelian varieties

We now work over k and use the diagram of the sequence field. Write h^{∗}_{L}(P ) for the degree of the line pulled back along a projective point P as in Proposition 2.2. For a nonzero section of a line at P , its finite order means the valuation of its coefficient in an integral generator at the prime in question. We use presentations over k with coefficients represented by rational sequences. Any fixed finite collection of identities, including identities on affine charts with inverses, holds on a common large set of indices. Clearing its small coefficients and denominators excludes primes of log weight o(H_{i}). This convention alone says nothing about the depths at the excluded primes.

Call a family of finite prime sets negligible when ∑_{p∈Si}logp=o(H_{i}). For a proper closed subscheme Y of a projective locus Z, choose homogeneous forms F_{j} of one degree l generating its twisted ideal sheaf and clear their coefficients by small integers. At the point P with primitive integral coordinates X_{i}, define

```text
n_{p,i}(Y)=min_{j} v_{p}(F_{j,i}(X_{i})), S_{i}(Y)={p:n_{p,i}(Y)>0}.
```

Visits are considered modulo negligible sets. Fixed changes of generators on affine charts preserve these classes by the two inclusions of ideals.

The following equality is a Vojta-type consequence of separation on the point locus. At the chosen scale the reduced finite count already gives the full height, leaving zero normalized archimedean proximity. Compare the truncation in [30, Definition 22.4].

Theorem 8.5. Let P∈B(K) on an abelian variety over k. Assume separation by 𝔤 on k(P )/k, that is, the restricted velocities have full rank on a transcendence basis. The k-locus Z of P is geometrically a translate of an abelian subvariety. For each Y as above of codimension at least two, ∑_{p}n_{p,i}(Y ) logp=o(H_{i}). For a reduced effective divisor Y on Z,

```text
∑ ∑
h^{∗}_{𝒪(Y)}(P)=lim_{𝒰} (_{p}n_{p,i}(Y)logp)/(H_{i})=lim_{𝒰} (_{p∈Si(Y)}logp)/(H_{i}). (8.2)
```

It is positive if Y ≠0. Moreover λ(f(P))=0 for every f∈k(Z)^{×}.

Proof. Every D∈𝔤 has invariant velocity v_{D}=d(t_{−P} )DP ∈ Lie(B)(k), even without the rank hypothesis. Evaluate invariant forms at the extensions of P to A and O. The answers lie in A∩O=k since D preserves both rings. The k-spanW of these velocities has dimension dimZ by the hypothesis. At the generic point the translated tangent space is therefore W_{K}. The locus is geometrically integral by relative algebraic closedness and characteristic zero. Over k^{¯} the difference map on Z^{2} has generic rank at most dimZ, so its image has at most this dimension by separability. It contains every Z−z with z∈Z(k^{¯}), hence equals each such translate by irreducibility. These equalities give a connected subgroup and the coset assertion. This proof also works for a commutative algebraic group torsor with constant translated velocities, taking the closure of the difference image.

Select actual D_{j} giving a basis of W . The corresponding invariant fields V_{j} form a frame on Z, with D_{j}f(P ) = (V_{j}f)(P ), hence also equality under fixed iterates. On each coordinate patch X_{a}≠0 meeting Z put f_{j}=F_{j}/X_{a}^{l}. The iterated derivatives of the f_{j}, including order zero, generate the unit ideal. At any geometric

<!-- Source PDF page 28 -->

point a nonzero germ has finite vanishing order by Krull intersection, and a derivative of that order detects a nonzero initial homogeneous term since the fields span the tangent and the characteristic is zero. The unit identity uses finitely many derivatives, of order at most some L, with regular coefficients on the patch. Take a common bound on all patches.

At infinity choose a maximal coordinate, with one choice fixed on a large set of indices. All patch polynomials have upper log bound o(H_{i}) there. No iterate can increase λ, so the unit identity forces the maximum log size of the initial f_{j}(P ) divided by H_{i} to tend to zero along 𝒰. Applying this argument to a single numerator and denominator of equal degree proves the assertion for f. The projective height formula now gives

```text
∑
lh^{∗}_{𝒪(1)}(P)−h^{∗}([F_{j}(P)]_{j})=lim_{𝒰} (_{p}n_{p,i}(Y)logp)/(H_{i}).
```

For a divisor the generating sections define the line 𝒪(l)(−Y ), giving the first equality in (8.2).

At a finite prime use a unit pivot, which may now depend on the prime. For each D_{j} the homomorphism x↦→D_{j}x/xmodA has the required support by Proposition 2.5. Apply Proposition 5.2 on a single finite list containing the nonzero functions on all patches, with all intermediate derivatives up to order L. For each such u,

```text
v_{p}(D_{j}u(P))≥v_{p}(u(P))−1−e_{p,i}, ∑e_{p,i}logp=o(H_{i}), e_{p,i}≥0.
p
```

Here and below valuations refer to representatives at index i. Indeed the logarithmic derivative has at worst one denominator step apart from a negligible total denominator. Zero functions have zero derivatives. Take e^{0}_{p,i} to be the maximum of zero and the denominator orders of the finitely many coefficients in the unit identities. Its total logarithmic cost is negligible. Every term of the identity has order at least n_{p,i}(Y ) −L(1+e_{p,i}) −e^{0}_{p,i}. Thus

```text
n_{p,i}(Y)≤L+Le_{p,i}+e^{0}_{p,i}.
```

In particular on any negligible prime set the entire depth costs o(H_{i}).

Stratify the reduced support into finitely many smooth locally closed pieces. On any stratum of codimension at least two, use local functions u,v vanishing there with independent differentials on Z, and refine into charts with an invertible two-column minor of their frame derivatives. These charts, unit identities and vanishing conditions spread away from negligible primes by finite presentation. The finite list for the residue computation can be enlarged to include all these local equations. At a visit, u,v have positive order. For every chosen column D_{j} and either argument u, outside another negligible set, the same residue formula gives

```text
D_{j}u≡c_{p,j}v_{p}(u)(u/p) (modp).
```

Here c_{p,j} is the reduction at p of the common multiplier for D_{j}, with the index i suppressed. Indeed the other prime terms of the logarithmic residue sum are integral at p and disappear modulo p after multiplication by u. This contradicts the unit minor since the two rows are proportional or zero. For a reduced divisor there remain only smooth single-component visits, where some derivative of a local simple equation is a unit. The congruence forces order one. Comparing the local generators in both directions proves the claims using the total depth bound.

Finally |2Y| is base point free after choosing a geometric origin. The theorem of the square shows that translates by b,−b sum to a divisor in |2Y|, and b can be chosen to avoid a prescribed point. Generation descends by base change, and for Y ≠ 0 the associated morphism is nonconstant because a nonzero section has zeros. Its generic value has a coordinate ratio outside k, hence positive normalized projective height, equal to 2h^{∗}_{𝒪(Y)}(P ).

For a refinement, write S(Y ) for the class modulo negligible sets and µ for the normalized limit of log weight. Different prime divisors give disjoint classes, by the codimension two assertion. For f∈k(Z)^{×},

```text
∑|_{|} ∑ |_{|}
^{|}|v_{p}(f(P))− ord_{Y}(f)1_{Si(Y)}(p)^{|}|logp=o(H_{i}). (8.3)
p^{|} Y^{|}
```

Indeed use a homogeneous numerator and denominator of equal degree. Off negligible sets each zero divisor is evaluated at simple visits to its reduced components, with the specified multiplicities. The unit-identity argument above bounds the entire omitted depth for each of the two forms separately. This proves (8.3) even with common components. It identifies divisor order with a function on prime sets, preserving minima and maxima since each component has positive weight. Each individual S(Y ) is the intersection of two inertia

<!-- Source PDF page 29 -->

supports, for square roots of elements of k(Z) evaluated at P . Choose f of order one at Y , then g of order one at Y and order zero on the other components of div(f), using approximation for the finitely many distinct discrete valuations. Indeed on an affine open meeting all their generic points, localize away from the union of the height-one primes. Prescribe a uniformizer modulo the square of the maximal ideal for Y and 1 modulo the other maximal ideals by the Chinese remainder theorem. Apply (8.3) to both and test odd orders outside 2. This describes a fixed coordinate field. Enlarging the tuple can split a divisor.

## 8.6 Reading a signed height at bounded level

Let L be a symmetric very ample line on B/k of dimension g>0. Write ϕ_{L}(P ) =t^{∗}_{P}L⊗L^{−1} and

```text
M(P,Q)=(δL)(P,Q)=L_{P+Q}⊗L^{−}_{P}^{1}⊗L^{−}_{Q}^{1}⊗L_{0B}=𝒫(Q,ϕ_{L}(P)).
```

These are the rigidified difference and Poincaré identifications from the theorem of the cube. By additivity of degree and pullback,

```text
b_{L}(P,Q):=h^{∗}_{L}(P+Q)−h^{∗}_{L}(P)−h^{∗}_{L}(Q)=h^{∗}_{δL}(P,Q).
```

The laws give biadditivity, and symmetry of L gives the quadratic law h^{∗}_{L}([m]P ) =m^{2}h^{∗}_{L}(P ). For fixed data over Q this is the normalized canonical height. Indeed [2]^{∗}L≃L^{4} gives h_{L}(2X) =4h_{L}(X) +O(1) for a Weil height of the fixed line. Summing the successive differences of 4^{−j}h_{L}(2^{j}X) bounds the difference from its limit independently of X [38, 40]. Division by H_{i} removes this error. Thus the mixed height of L^{⊗a} is 2a times the pairing defined by half polarization of the height of L.

Choose a section s nonzero at 0_{B},P,Q,P+Q. Its actual vector

```text
v_{s}=(s(P+Q)s(0_{B}))/(s(P)s(Q))∈G_{ϕL(P)}
```

is above Q, with the fraction denoting tensor products and duals. Work at a fixed good index, suppressing the index on the data. At a good prime p∤n take an n-division point u of v_{s} in this extension. Inertia acts by

```text
( )b_{p}
σu−u= (σ(p^{1/n}))/(_{p}1/n) ∈µ_{n}. (8.4)
```

In fact write v_{s}=cw for a generator w of the fibre over the integral model. Multiplication by n is finite étale there, first on the abelian quotient and then by taking roots on the line fibres. Thus divisions of w and the kernel are unramified. Only c^{1/n} contributes, and b_{p}=v_{p}(c) modn since units have unramified roots and T^{n}−p is Eisenstein over the maximal unramified base. The exponent is independent of the division point. Bare divisions of Q on the abelian variety have no such inertia.

Theorem 8.6. Assume (R). There exist 3g+1 hyperplane sections and an integer M_{0}≥1 depending only on the embedding such that for each P,Q∈B(K) some section is eligible, i.e. nonzero at the four specified points. For any eligible member and any fixed n>3M_{0}, decode b_{p} by its representative [b_{p}] in [−2M_{0},M_{0}] if one exists, using zero otherwise and at excluded primes. Then

```text
lim(1)/(H_{i})∑[b_{p}]logp=b_{L}(P,Q).
^{𝒰} p
```

For a fixed rational embedding the sections can be taken over Q. The separation hypothesis is needed here only on the locus of the pair.

Proof. A uniform M_{0} bounds the multiplicity of any hyperplane on any translate of an abelian subvariety that it does not contain. Indeed on the product of B, the Grassmannian of tangent r-planes at the origin and the dual projective space impose vanishing at a point of a section and all its derivatives up to order l in invariant directions in the plane. These conditions are closed, using a frame on the Grassmannian and a local trivialization of the line. The lower orders make the conditions independent of these choices. The descending closed sets stabilize by Noetherianity. On a translate having that tangent plane, vanishing at all orders implies identical vanishing by the initial-term argument in Theorem 8.5. Take the maximum stabilization index for 1≤r≤g and 1. No bound on subgroup degrees is required.

Choose 3g+1 hyperplanes avoiding the origin, any g+1 with empty intersection on B. Successively avoiding components of earlier intersections achieves this over the infinite field of definition. The three other points exclude at most 3g members. The locus of (P,Q) is a coset by Theorem 8.5. Its maps to its three images

<!-- Source PDF page 30 -->

by projection and addition are smooth since they are translates of surjective homomorphisms in characteristic zero. Thus the pulled back hyperplane divisors have multiplicities at most M_{0} (a point image contributes none). The signed sum for v_{s} has coefficients between −2M_{0} and M_{0}, including common components. The fixed value at the origin is a unit away from negligible weight.

At a simple visit to one component of the reduced union, (8.4) gives its signed coefficient modulo n. The interval has length less than n, so the decoding recovers the coefficient itself. All finitely presented geometric data here spread to good models after excluding primes of negligible weight. More explicitly, take a finitely generated subring of k containing the coefficients for the abelian scheme, sections, coset, divisor factorizations and smooth charts, localizing so the required open conditions hold. Present this ring by finitely many generators and relations. At each large index the generator values define a map to rational numbers, integral away from the denominators of these generators, including the inverted elements. Their log cost is o(H_{i}). Theorem 8.5 controls intersections, singular loci and deep visits, and bounded decoded integers contribute negligibly on the discarded sets. Summing the signed component heights gives the asserted degree. A zero-dimensional locus gives zero on both sides by the small-coordinate property.

This conclusion uses signed displacement. For example, on a fixed elliptic curve with a growing point P take L=𝒪(4[0_{E}]) and an even section (x−c)(x−d) with distinct rational c,d away from branch values. Replacing Q=2P by −P−Q=−3P exchanges numerator and second denominator orders while keeping the first denominator. The exponents therefore agree modulo two, although the mixed heights are 4h^{∗}_{L}(P ) and −6h^{∗}_{L}(P ). This concerns a single parity test. Separate diagonal tests and polarization permit other measurements.

Corollary 8.7. Under (R), if sections over k are permitted, a fixed list of 2g+1 hyperplanes suffices at level four. For every pair some member is eligible and cuts each positive-dimensional image translate smoothly. For any such member decode in {−2,−1,0,1}. The formula of Theorem 8.6 holds.

Proof. Let k_{0} ⊂ k be a finitely generated field of definition of the embedding and group. Every abelian subvariety of B_{k¯}^{2} is defined over k_{0} inside k^{¯}. Indeed all its torsion points are defined there, by the finite torsion schemes. They are dense, since the closure is a subgroup and a proper identity component of dimension h would contain, on its finitely many cosets, at most a constant times n^{2h} points killed by n. Closure of these points commutes with extension, by taking the spaces of vanishing polynomials in each degree.

Fix such a subgroup and vary the translate by a point of B^{2}. At a given translate the failure of a hyperplane to cut one of its positive-dimensional images smoothly is contained in a proper closed subset of the dual projective space. Indeed vanishing on a point and its embedded tangent imposes r+1 linear conditions while the point varies in dimension r. For a point image or the origin exclude hyperplanes through it. The incidences are closed by properness. If the dual space has dimension N, simultaneous failure for all 2g+1 sections has incidence dimension at most 2g+(2g+1)(N−1)<(2g+1)N. Its projection therefore lies in a proper closed set defined over k_{0}. Choose the tuple in an affine chart with coefficients algebraically independent over k_{0}. Such choices in k exist because k_{0} has finite transcendence degree whereas the sequences ⌊exp(β√H_{i})⌋ for positive rationally independent β are algebraically independent over Q by the unique largest monomial. This tuple avoids every indicated closed set at once.

At the successful section the divisors pulled back to the pair locus are individually reduced by smoothness, so their signed combination has coefficients in the four displayed classes. The simple-visit proof of Theorem 8.6 applies. The sections here need not be constant rational hyperplanes.

## 8.7 Recovering a point from prime sets

On a fixed elliptic curve one can ask how much of the point itself survives after retaining only a single bit at each prime. Let

```text
∏3
E: Y^{2}= (X−e_{i}), e_{i}∈Zdistinct, T_{i}=(e_{i},0).
i=1
```

Denote by 0_{E} its origin, by λ_{E} its principal polarization, and put h^{∗}_{0}=h^{∗}_{𝒪([0E])}. Omit 2 and the prime factors of the differences of the roots. At every remaining prime take the inertia bits of the fourth roots of the following two functions, setting the bit to one for nontrivial inertia.

```text
q_{12}=(X−e_{1})/(X−e_{2}), q_{13}=(X−e_{1})/(X−e_{3}).
```

<!-- Source PDF page 31 -->

Write S_{i}(P ) for the primes at which at least one bit is one on the ith representative of P ∈E(K). Use the empty set at the four torsion labels in E[2]. Write S(P ) for the class of this family modulo negligible symmetric difference.

Theorem 8.8. Assume (R). The two bits can equivalently be taken on halves of specified meromorphic lifts in G_{λE(P)} wherever the tests are defined. The weight satisfies

```text
µ(S(P))=3h^{∗}_{0}(P).
```

If P∈/E(k), then S(P ) =S(Q) exactly when Q=±P in E(K). For any fixed U∈E(Q) with 2U≠ 0_{E}, the additional equality S(P+U) =S(Q+U) forces Q=P .

Proof. For j =2,3 take the two-torsion label on the first side whose Poincaré line on the moving second parameter has divisor class T_{1}−T_{j}. Choose its meromorphic section with this divisor and value one at the origin. Its first double is q_{1j} by the divisor and normalization. In the good integral model a frame at the torsion label doubles to a unit. Thus the order of the lifted section in that frame is v_{p}(q_{1j})/2. By (8.4) its halves have nontrivial inertia exactly when this integer is odd. This is the fourth-root test. The frames are essential to this conclusion.

The four labels have disjoint reductions. At T_{j} the parameter Y gives v_{p}(X−e_{j}) twice the contact depth, and at 0_{E} the poles cancel in each quotient. Hence odd contacts with T_{1},T_{2},T_{3} give the pairs 11,10,01 respectively. Other reduced points and even contacts give 00. For P ∈/ E(k) its locus is E. Theorem 8.5 applied to each of the labels gives simple-visit weight h^{∗}_{0}(P ), since 2[T_{j}]∼2[0_{E}]. For P∈E(k) the two nonzero functions have small height when defined off E[2]. This proves the weight formula in all cases.

Suppose the supports agree and P has positive height. Then Q has the same positive height. If the locus of the pair is E^{2}, simultaneous visits have weight zero by codimension two, a contradiction. Thus its locus is a translate of an elliptic subgroup C by Theorem 8.5. The subgroup descends to k as the difference image, and both projections p_{1},p_{2} are isogenies. Here End_{k}E= Z. Indeed after embedding finite defining data into C, the differential scalar of an endomorphism is an eigenvalue of its integral period matrix. It lies in k and is algebraic over Q, hence rational since a fixed polynomial has only finitely many rational roots and one root occurs on a large set. Being an algebraic integer it lies in Z. The differential determines the map by separability. Composing p_{2} with the dual of p_{1} now gives a relation [a]p_{1}+[b]p_{2}=0 with nonzero coprime integers a,b after cancelling the common factor by connectedness. Therefore

```text
[a]P+[b]Q=T∈E(k)
```

since the map is constant on the geometrically integral locus. Simultaneous reduction to finite labels forces 2T to reduce to 0_{E}. If 2T≠0_{E} this costs negligible weight by the denominator of X(2T ). Hence T∈E[2].

Choose ac+bd=1 and put Z=[d]P−[c]Q. Then P =[b]Z+[c]T and Q=[−a]Z+[d]T . Doubling eliminates T , so by the quadratic law h^{∗}_{0}(P ) =b^{2}h^{∗}_{0}(Z) and h^{∗}_{0}(Q) =a^{2}h^{∗}_{0}(Z). Equal positive heights force a^{2}=b^{2}, hence |a|=|b|=1. If T≠0_{E}, exactly two pairs of nonzero labels (U_{1},U_{2}) satisfy [a]U_{1}+[b]U_{2}=T . They correspond to two distinct labels in E[2] for Z by the unimodular transformation. Each such label, including the origin if it occurs, has visit weight h^{∗}_{0}(Z) by Theorem 8.5. Thus the overlap has weight at most 2h^{∗}_{0}(Z), less than 3h^{∗}_{0}(P ). This proves T =0_{E} and Q=±P . The functions are even, giving the converse. Applying the result to the translate by U eliminates the negative sign, since otherwise either 2P =0_{E} or 2U=0_{E}.

Example 8.9. For roots 0,5,−5 take P = (−4,6). At 3 the order of X−5 is two, giving the pair 10. The doubling slope is 23/12 and X(2P ) =1681/144. The numerators of X,X−5,X+5 for this common denominator are 41^{2},31^{2},7^{4}. At 41,31,7,3 the pairs are 11,10,00,00. The last two vanish for different reasons, even contact and cancellation of poles.
