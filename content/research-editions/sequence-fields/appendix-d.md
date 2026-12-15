<!-- Source PDF page 67 -->

## D Short vectors with prescribed local directions

For the arithmetic results throughout this appendix we assume (R) on all rational sequence fields. We prove

Theorem 12.5 and two further consequences. The two bases in that theorem solve different lifting problems. In the first, the Euler vector is prescribed modulo p and a single rational scalar can be used above p. In the second, the primitive residue must be prescribed separately at every visit. It may survive at a place where the Euler vector vanishes. In both problems we work with the rational subspace determined by a tuple of conjugates and need control of its integral lattice.

Here is the order of the argument. Lemma D.1 supplies short vectors containing the necessary lattice in their integer span. The two local assertions in §D.3 then permit an elementary sieve for the Euler condition. For the primitive condition we use a second lattice. Traces of its dual vectors against the short vectors give equations for the short part of this lattice. The extra fact that the traces of all minors vanish allows us to satisfy the equations while keeping every prescribed local direction.

## D.1 Metrics and the Euler lattice

Keep the notation of §4.3. Use finitely many principal charts with boundary equations and transverse coordinates, giving logarithmic coframes. They can be obtained by shrinking around each point and then using quasi-compactness. Raise the homogeneous forms defining these principal opens to powers giving them a common degree. At a retained place use a chart through the reduction. At other places one may use the chart maximizing |P (x)|_{v}/‖x‖^{d}_{v} for homogeneous defining forms P of a common degree d without common zero on X. Take the frame maximum norm at finite places and a Euclidean norm in the chosen frame at infinity, with conjugate choices paired. These conventions change projective heights by O(1) relative to fixed bundle metrics from generating sections. Indeed the maximizing ratio has a uniform positive lower bound at each of the finitely many omitted places and infinity, by the homogeneous identities expressing powers of the projective coordinates in the ideal of the P modulo the ideal of X. Regular functions on these charts are quotients by powers of P , hence have uniformly bounded absolute values there. Apply this to the matrices between the frames and generating lists of twists of the bundle and its dual, trivializing each twisting line by a maximizing generator. Spreading out gives equality of lattice norms at retained places. We may multiply finite sets of vectors by fixed integers to account for bounded comparisons at omissions.

Set f =[F : Q]≤b, F = Q(x), N =F^{nor}, T =B_{x}^{∨} over F , and T_{v}^{0}=B_{v}^{∨} for the local model lattice or the chosen unit ball. Write R_{v}=𝒪_{Fv}, R_{p}=∏_{v|p}R_{v} and T_{p}^{0}=∏_{v|p}T_{v}^{0}. We fix initial omissions including p≤max(b!,b^{2},2b) and all bad primes of the chosen charts and models. Further finite omissions will depend only on fixed data and tolerances. The arguments about local lattices are always at retained primes unless specified otherwise.

As in [18, Theorem 10.2], form the Z-lattice Λ in T with integrality at omissions and with the following condition at each retained rational p,

```text
pw∈T_{v}^{0}, pw≡c_{p}θ_{v} (modpT_{v}^{0}) (v|p), c_{p}∈F_{p}. (D.1)
```

The same c_{p} is required at all v|p. More explicitly, for a tuple of integral lifts θ̃_{p}= (θ̃_{v})_{v|p} of the Euler vectors, this lattice at p is

```text
T_{p}^{0}+Z_{p}θ̃_{p}/p.
```

<!-- Source PDF page 68 -->

Changing the lifts leaves the lattice unchanged. When the Euler tuple is nonzero modulo p we call p active and c_{p} the digit of w. It is uniquely determined and additive, since some coordinate of the tuple is nonzero and a nonzero scalar in F_{p} acts by a unit. In particular the digit is a quotient by T_{p}^{0}, with target F_{p}, even if every component vanishes in the residue fields. At other retained primes the lattice equals T_{p}^{0}.

Only visiting or ramified primes can be active, a finite set for each point. In a fixed F -basis of T the unit balls agree with the standard lattices at almost all places. Thus there is a full rational lattice with precisely these completions. For example, choose a standard lattice L and a positive integer m such that mL and m^{−1}L bound the local conditions on either side. The quotient of the two bounding lattices is finite and the required subgroup is the product of the indicated local subgroups by the Chinese remainder theorem. We use the Euclidean norm over all embeddings, counting both members of complex pairs, and write H=1+h_{X}(x). An embedding-wise bound exp(L) and a Euclidean bound exp(L) differ by at most √f as factors.

D.2 The span over the rationals

On a dense affine open of the interior fix affine embedding coordinates. Shrink it to exclude zeros and poles of all the nonconstant chart functions and their translates by one. This is possible since the charts are finite in number and X is integral. We take them over Q. An open defined over Q which is dense in X remains dense in each geometric component, since the components are permuted transitively. At a point of the interior log and ordinary tangent spaces are identified in characteristic zero. For a permutation-stable finite list of rational polynomials on the f copies of these coordinates and the tuple ξ= (x^{σ})_{σ:F↪→N} , let W_{N} be the common kernel of the differentials of the vanishing list members in ^{⊕}_{σ}T_{x}σX. Here x is in the interior. Semilinear permutation invariance gives a rational subspace W of T regarded over Q, with W⊗_{Q}N=W_{N} . Indeed F⊗_{Q}N=∏_{σ}N identifies the ambient direct sum with the scalar extension of the rational tangent space obtained by restricting scalars. The Galois action on the summands permutes the embeddings and acts on their entries. It preserves the vanishing conditions by permutation stability. In a rational basis of the ambient space the unique reduced row echelon matrix for W_{N} is then Galois invariant, proving the assertion.

Lemma D.1. For each δ>0 one can choose such lists for 1≤f≤b and a constant C so that, at every point of the fixed affine open of degree at most b, a subset of a Z-basis of Λ of lengths at most exp(δH+C) spans a group containing Λ∩W . Outside a proper closed set of X the subset also contains an F -basis of T .

Proof. A limiting locus. We first prove containment of W in the rational span of all lattice vectors of length at most exp(δH+C). If it fails, fix a failing degree f and take successive counterexamples with C=i, using the first i rational polynomials in an enumeration and all their permutations. If no degree failed individually, the finitely many successful lists and maximum constant would work together. The heights H_{i} tend to infinity by Northcott finiteness, since at each fixed point an entire lattice basis eventually fits. Take any nonprincipal ultrafilter on these indices. Choose one ordering of the conjugates at each index. The resulting tuple ξ lies in the field of sequences of height O(H_{i}) from N_{i}, a finite separable extension of K. Its coordinates and all fixed rational expressions defined there have this height bound. Let Y be its irreducible locus over Q in the affine product. Every one of a finite set of generators for its ideal eventually occurs in the lists and vanishes on a large set. On a large set the tuples are smooth points of Y , since its generic point is smooth. There the listed kernels are contained in T_{ξi}Y .

Tangent vectors on the locus. Write K for the rational sequence field at scale H_{i} and N_{∗} for the sequence field of the N_{i}. By Lemma 12.1, the absolute derivations separate the rational sequence field differentials. Their extensions separate differentials in N_{∗}, by the identifications

```text
N_{∗}⊗_{Q(Y)}Ω^{1}_{Q(Y)/Q} ↪→ Ω^{1}_{N∗/Q} ≃ N_{∗}⊗_{K}Ω^{1}_{K/Q}.
```

The injection follows by separability and the isomorphism by finite separability. To see separation on the right, any finite set of forms is supported on a finite-dimensional K-subspace of Ω^{1}_{K/Q}. Evaluations span its entire dual by separation over K, hence after scalar extension they still span. Applying this to the image on the left supplies finitely many actual derivations whose values on ξspan the tangent space of Y over N_{∗}. The finitely many identities defining tangency and a nonvanishing rank minor hold on a large set. There the specialized vectors spanT_{ξi}Y over N_{i}. For dimension zero this step uses the empty family of vectors.

Rational descent of each vector. Let F_{∗} be the sequence field from the F_{i}. The f embeddings chosen at each index induce f distinct K-embeddings F_{∗}→N_{∗}. In fact a finite list of affine coordinates of x_{i} generates F_{i} and separates any two embeddings. For a fixed pair one of those coordinates separates it on a large set.

<!-- Source PDF page 69 -->

The degree bound in the proof of Theorem 7.2 gives [F_{∗} : K]≤f, so equality holds, and the visible fields of F_{∗} are the full F_{i} on a large set. For each induced embedding σ, separability gives D(σx) =σ(Dx). Represent the finitely many entries of Dx in F_{i}. The equations for a tangent vector at x_{i} hold exactly on a large set and its conjugates are precisely the entries of the specialized vector at ξ_{i}. This realizes the vector in the rational restriction of scalars before extending to N_{i}. No independent choice of derivatives on different conjugates has been made.

Finite denominators and archimedean length. For each of these derivatives multiply its vector by a rational integer of log size o(H_{i}) to put it in Λ_{i}. To justify this step, apply Theorem 7.2 to the finite list of branch equations and transverse coordinates and their translates on all charts. At a retained place a transverse coordinate can be translated by 0 or 1 to a unit. Its ordinary derivative is the unit times its logarithmic derivative. The common multiplier formula therefore gives (D.1) in the selected frame, up to errors clearable by one negligible integer. More explicitly, subtract a common residue multiple of the Euler principal parts from each logarithmic derivative, clear the remaining denominators simultaneously, and multiply the local scalar by this same clearing integer. Any discarded supports of negligible total logarithm with one possible p denominator can be cleared as well. In detail, write C_{i} for an integral lift of the common multiplier and m_{i} for the common clearing integer. In the chosen coframe a branch entry of the vector m_{i}Dx is congruent to m_{i}C_{i}θ̃_{v}(dlogs)/p modulo R_{v}. A transverse entry has the same formula with dt in place of dlogs, since Dt= (t+a)Dlog(t+a) for a unit translate a=0 or 1. Here Dlogt means Dt/t. Thus the digit is rational and common to all components at p. At omissions use the bounded chart functions for transverse coordinates. There each cleared logarithmic evaluation still costs at most a factor p, which a fixed integer absorbs. Multiply by that integer everywhere, adjusting the digits at the retained primes.

At infinity the nonexpansion in Theorem 7.2 bounds the logarithmic derivatives by exp(o(H_{i})) as upper bounds in every embedding. There are finitely many slots, so the bound holds simultaneously. The transverse functions are bounded on the maximizing chart. All differentiated chart transitions and tangent equations are exact on a large set, being finitely many field identities. Thus our rational vectors lie in Λ_{i} and have length at most exp(o(H_{i})). The nonzero integer multipliers leave their span after scalar extension unchanged. That span contains W_{Ni}⊂T_{ξi}Y . Since containment of rational subspaces can be checked after extension of scalars, W lies in the rational span of vectors below the prescribed length at these indices, contradicting their choice.

An integer span. Any rank-n Euclidean lattice admits a basis v_{j} with

```text
∏‖v_{j}‖≤A_{n}covol(Λ), A_{n}=(2/√3)^{n(n−1)/2}.
j
```

Project along a shortest primitive vector, induct and lift with parallel component at most half its length. Each nonzero projection then has length at least √3/2 times this shortest length, giving the product bound. By cofactors the dual basis vectors have lengths at most A_{n}/‖v_{j}‖. Hence all lattice vectors of norm at most L lie in the span over Z of the basis subset of lengths at most A_{n}L, since pairing with any other dual vector gives an integer of modulus less than one. Apply this with L=exp(δH+C). By the rational containment proved above, the integral assertion follows after increasing C by max_{f≤b}logA_{fs}. Indeed any integral vector in the rational span of a basis subset is in its integer span, as is seen by uniqueness of its coordinates in the full basis.

A basis over the point field. Finally stratify the tuple space by which list members vanish. On each such locus the failure of a specified projection W_{N}→T_{x}σX to be onto is constructible by minors. Its projection cannot be dense in any geometric component of X. Otherwise a smooth locally closed piece of that failure locus would project dominantly to that component and have surjective differential generically by separability. Its tangent lies in the kernel of all the specified vanishing differentials, a contradiction. Remove the closures of these projections over all patterns, degrees and coordinates, together with their conjugates. The union is proper, by the same argument on each geometric component, and is defined over Q. On its complement the projection of W_{N} onto any chosen block is surjective. The projections of the short subset therefore span that block over N. They already spanT over F by the rank criterion, proving the last assertion.

Example D.2. For X= P^{1} with boundary 0,∞ and x=t=p^{1/f} , p>f! retained prime and f>1, use the global frame dlogt. With primes dividing f omitted, Λ=𝒪_{F}+p^{−1}Z. Indeed the equation is Eisenstein at p, the Euler value there is 1/f, and at every other retained prime the extension is unramified by the polynomial discriminant and t is a unit. For v=∑_{j<f}a_{j}t^{j}∈Λ and 0<j<f, fa_{j}= Tr(v/t^{j}) is integral. Away from p this uses the unit property and at p the integral uniformizer basis. Thus a nonzero such coefficient gives max_{σ}|σv|≥p^{j/f}/f by the trace formula. Here h(t) = (logp)/f for the standard height. For fixed 0<δ<1 and C, the length bound exp(δH+C) is o(p^{1/f} ) and eventually includes the constant vector 1. Thus the

<!-- Source PDF page 70 -->

rational span is exactly the constants for large p. The field-basis property alone would miss this loss of f−1 rational dimensions.

## D.3 Local access from the tuple locus

Let v_{1},...,v_{d} denote the short subset of Lemma D.1. We now work on the open where these vectors spanT over F . After enlarging the omissions by a fixed finite set, multiply the vectors by its product to put them in the unit balls at the new omissions. This changes the length bound by a fixed factor. At each remaining p we still have

```text
∑d
(Λ∩W)⊗_{Z}Z_{p}=(Λ⊗_{Z}Z_{p})∩(W⊗_{Q}Q_{p}) ⊂ Z_{p}v_{j}.
j=1
```

For the equality, write W as a kernel of rational equations, clear denominators in a lattice basis and use flatness. The added multiplier is a unit at p. Two properties will be used.

1. If the tuple of Euler rows over p is nonzero modulo p, the common digit functional on the Z_{p}-span of these vectors is onto F_{p}.

2. At each retained visit v there exist t_{j}∈R_{v} with ∑_{j}t_{j}v_{j}∈pT_{v}^{0} whose quotient by p reduces to c¯_{v} modulo 𝔪_{v}. The t_{j} here are chosen separately at v.

Common geometry. To prove both assertions, resolve the closures of the finitely many tuple patterns over Q, taking a reduced strict normal crossings boundary containing the pullbacks of the boundaries in all factors

[16]. Use a dense smooth interior open where each resolution is an isomorphism, then recurse on the smaller remainder of the pattern. This gives finitely many proper smooth models mapping to X^{f} and covering the tuples under consideration on the indicated opens. The differential of each projection tuple has image in W_{N} at the lifted point since every vanishing equation of the pattern vanishes identically there. Spread out the resolutions, maps, charts and monomial factorizations at once. The section of the lifted point exists over the integers of each completion L of N above p by properness. Write 𝒪_{L} for its ring of integers, 𝔪_{L} for its maximal ideal, and choose the corresponding embedding N↪→L. Let Σ be the f embeddings of F in L so obtained and v(σ) the induced place of F . Splitting F⊗_{Q}L into its f factors identifies the extended tangent space with the direct sum of the f tangent spaces at the conjugate points. The lattice of integral tuples is

```text
𝒯 =^{⊕}T_{v}^{0}_{(σ)}⊗_{Rv(σ),σ}𝒪_{L}.
σ∈Σ
```

At a ramified prime the image of T_{p}^{0}⊗_{Zp}𝒪_{L} in 𝒯 can be smaller than 𝒯 . We will use both inclusions

```text
p𝒯 ⊂ T_{p}^{0}⊗_{Zp}𝒪_{L} ⊂ 𝒯.
```

Indeed take an R_{p}-basis of T_{p}^{0} and a Z_{p}-basis a_{k} of R_{p}. In each tangent coordinate the embedding matrix E= (σa_{k})_{σ,k} has inverse (σa^{∨}_{k})_{k,σ}, where a^{∨}_{k} are trace-dual for F⊗_{Q} Q_{p}. This follows by summing the products over σ. At each v|p the inverse different is 𝔪^{1}_{v}^{−ev}⊂p^{−1}R_{v}, so pE^{−1} is integral. This proves the inclusions.

A rational digit. Lift the Euler vector on this section to an integral log tangent and project to all factors. This gives an integral tuple in W_{N}⊗_{N}L reducing modulo p to the required Euler tuple by tame functoriality. The Galois group of L/Q_{p} acts on the entries and permutes the blocks. It preserves W_{N}⊗_{N}L by rational descent, and the prescribed Euler tuple modulo p by functoriality of Definition 4.4. Thus averaging the projected tuple preserves its congruences. This operation is integral because the group order divides [N : Q]≤b! and p>b!. The invariant tuple descends to W⊗_{Q} Q_{p}. More explicitly, the group acts transitively on the embeddings inducing each v, and the entry at a chosen σ is fixed by Gal(L/σF_{v}). Its coordinates are integral in σF_{v} by intersection, and the congruences descend by p𝒪_{L}∩σF_{v}=pσR_{v}. This gives a vector in T_{p}^{0} with the prescribed Euler tuple modulo p. Division by p gives an element of (Λ∩W ) ⊗_{Z} Z_{p} of digit one at each active p, proving the first property.

A primitive direction in one block. For the second, fix the desired projection and write the orders of the active branches upstairs as a column m. The matrix A_{0} of monomial exponents for the target branches satisfies A_{0}m=e(L/F_{v})g_{v}b_{v}, with b_{v} the primitive column of contact orders. Thus b_{v} is in the rational column span of A_{0}. Omit primes dividing any nonzero minor in the finitely many chart matrices and their active submatrices. A rank minor then solves A_{0}z =b_{v} over Z_{(p)}. Prescribe these logarithmic velocities on the active source

<!-- Source PDF page 71 -->

branches, zero in all other coordinates. In detail, for a target equation s_{i} with s_{i}∘a=u_{i}∏_{k}τ_{k}^{A0,ik} on the tuple resolution, where a is the projection map to that factor, the resulting value of dlogs_{i} is

```text
∑A_{0,ik}z_{k}+u^{−}_{i}^{1}du_{i}(z).
k
```

The last term lies in 𝔪_{L} since ordinary changes of the source branch parameters are τ_{k}z_{k} and the transverse changes vanish. The same argument kills every target transverse change on reduction. The projected tuple h is therefore integral in every block, belongs to W_{N}⊗_{N}L, and reduces to c¯_{v} in the chosen block σ over v.

Averaging across the blocks could lose this direction. Instead use p𝒯 ⊂T_{p}^{0}⊗𝒪_{L}. The same kernel argument as above applied to T_{p}^{0} gives

```text
ph∈(T_{p}^{0}∩(W⊗_{Q}Q_{p}))⊗_{Zp}𝒪_{L} ⊂ ∑𝒪_{L}v_{j}.
j
```

Here the last inclusion uses T_{p}^{0}⊂Λ⊗ Z_{p}. Write ph=∑_{j}a^{′}_{j}v_{j} and project to block σ. Identify F_{v} with σF_{v} there. Write tr=[L : F_{v}]^{−1} Tr_{L/Fv}. The denominator is a unit, and tr(𝔪_{L}) ⊂𝔪_{v} by conjugation and integral intersection. Thus t_{j}=tr(a^{′}_{j}) are integral and

```text
∑t_{j}v_{j}=ptr(h_{σ}), tr(h_{σ})mod𝔪_{v}=c¯_{v}.
j
```

This proves the second property. The factor p accounts for the possible failure of the embedding matrix to be invertible integrally.

## D.4 A sieve and the exact Euler lift

The sum of logp over visiting or ramified rational primes is O(H). For visits use (4.2) and f ≤ b. For ramification choose a primitive element of F of height O(H). Indeed a fixed list of affine coordinates of x generates F and their heights are O(H) by fixed rational formulas. A linear combination separates all conjugates provided its coefficients avoid at most ^{(f}_{2}^{)} proper hyperplanes, one for each pair of embeddings. Integer coefficients in {0,...,^{(f}_{2}^{)}} suffice, by applying the univariate root bound successively to the product of their equations. Clearing the denominator of this element by an integer of log size O(H) and taking the discriminant of its power basis gives the ramification bound. Consequently the number of such primes is o(H) as H→∞, by splitting at an arbitrary fixed Y >1 and bounding the larger primes in number by O(H)/logY .

We use integer coefficients in a fixed progression modulo J and impose at most b nonzero linear tests over residue fields per prime p∤J, with p>2b. Each linear test must be nonzero as a linear form before evaluation. Allow also a bounded number of nonzero linear tests in characteristic zero. Write the coefficients as a^{0}_{i}+Jb_{i} with 0≤a^{0}_{i} <J, assigning each test to its last nonzero coefficient. Choose the b_{i} in order. At a given step each residue test forbids at most one integer class modulo its prime. For r primes and r_{p}≤b forbidden classes, inclusion–exclusion and the Chinese remainder theorem count the allowed integers among T_{0} consecutive choices with error at most ∏_{p}(1+r_{p}) from T_{0}∏_{p}(1−r_{p}/p). Indeed for any subset of the primes the intersection is a disjoint union of residue classes modulo their product, one per choice of a forbidden class at each prime of that subset. Counting a single class introduces an error at most one. Each characteristic-zero test excludes at most one integer. Since p>2b, the number of choices left is at least T_{0}2^{−r}−(1+b)^{r}−m for m such tests. This is positive for T_{0}= (m+3)(2(b+1))^{r}. If logJ=o(H) the coefficients can all be chosen with logmax(1,|a_{i}|) =o(H), uniformly in the tests.

Apply this with J=1 to the short vectors v_{j}, using the first property of §D.3 at every active prime where some Euler value is nonzero modulo p. These are visiting or ramified primes. The field-basis assertion supplies a nonzero test for each proper subspace to avoid. Avoiding the previous span successively gives independent w_{i} of lengths at most exp(δH+o(H) +O(1)) with all active digits nonzero. To compute the finite contribution to the height, the image of θ_{v} in R_{v}/(p) has length r_{v} by Definition 4.4. Hence the entries have common ideal 𝔪^{e}_{v}^{v−rv} modulo p, where r_{v}=0 means zero image. It follows from (D.1) that w_{i}∈𝔪^{−}_{v}^{rv}T_{v}^{0}. Thus at v the contribution of the weighted log norm is at most

```text
([F_{v}:Q_{p}])/([F:Q])(r_{v})/(e_{v})logp=r_{v}w_{v},
```

where w_{v} denotes the place weight of §4.3. At omissions the vector is integral. Adding the archimedean bounds gives h_{q}(w_{i}) ≤I(x,F ) +δH+o(H) +O(1).

<!-- Source PDF page 72 -->

To normalize this vector exactly, form Q as the product of all retained rational primes over which some D_{v}^{+}≠0, including those where the Euler tuple is zero. This is a finite product of visiting or ramified primes. By the Chinese remainder theorem choose an integer a≠0 with a(Q/p)c_{p}=1modp for this vector at each active p. Then aQw_{i} is integral at all retained places and has the required reduction at each v above p|Q. On a component where θ_{v}=0, this follows from pw_{i}≡0modpT_{v}^{0}, with no restriction on a from that component. The projective height, independence and avoidance of linear subspaces are unchanged by the nonzero scaling. Taking δ <ϵ/3 and absorbing the uniform o(H) term in the remaining tolerance proves the first part of

Theorem 12.5.

## D.5 A second lattice and trace-zero minors

For the primitive lift the Euler vector may vanish even modulo the maximal ideal. Use instead the rational lattice M specified by

```text
M_{v}=𝔇^{−}_{v}^{1}B_{1}^{∨}_{,v}
```

at retained places and 𝔇^{−}_{v}^{1}T_{v}^{0} at omissions. Here 𝔇_{v} is the local different. At a tame visit M_{v} is π^{1−ev}T_{v}^{0}+ π^{−ev}R_{v}c˜_{v} for any lift of the primitive line generator. At a tame nonvisit it is π^{1−ev}T_{v}^{0}. It contains the vectors v_{j} since the Euler residue is proportional to c¯_{v} at visits and zero otherwise. Its trace-dual lattice has components B_{1,v}, with the ordinary dual ball at omissions. In fact in a basis over R_{v} the trace dual of an ordinary integral lattice multiplies its R_{v}-dual by 𝔇^{−}_{v}^{1}. This follows from the definition of the inverse different and the trace pairing on the product of the local fields. Here this factor cancels the factor 𝔇_{v} arising on dualizing M_{v}.

Fix 0<η <ϵ/3 and use Lemma D.1 with 0<δ <η/2. Take a projected shortest-vector basis of M as in that lemma. Call the members of length at most exp(ηH) short. Write q_{1},...,q_{u} for the trace-dual basis elements corresponding to the other members. Their lengths are at most A_{fs}exp(−ηH), since complex conjugation identifies the Euclidean dual norm with the trace-dual norm in the embedding coordinates. Denote the span over Z of the short members by M^{sh}. With this definition one has

```text
M^{sh}={y∈M:Tr_{F/Q}q_{i}(y)=0for1≤i≤u}.
```

Indeed those traces are precisely the integer coordinates in the discarded basis slots. The same equations over Q_{p} cut out M^{sh}⊗ Z_{p} inside M_{p}=M⊗ Z_{p}. We may exclude points of bounded H by Northcott finiteness, since the degree is bounded and dimX>0.

Every square minor of positive size of A= (q_{i}(v_{j}))∈F^{u×d} has trace zero for all sufficiently large H. At a retained place, for integral lifts of the digits c_{j,p} write v_{j}=t_{j,v}+c_{j,p}θ̃_{v}/p with t_{j,v}∈T_{v}^{0}. Thus

```text
A=(q_{i}(t_{j,v}))_{i,j}+p^{−1(}q_{i}(θ̃_{v})^{)}_{i}(c_{j,p})_{j}.
```

The first matrix is integral. The second has rank at most one. At a visit q_{i} belongs to B_{1,v}, so the residue of q_{i}(θ̃_{v}) is zero by the primitive constraint. At a nonvisit θ̃_{v} already has zero residue. Each entry of the second matrix therefore has order at least 1−e_{v}. In a minor, terms with two columns from the second matrix vanish. This proves that every minor lies in the inverse different at v. At omissions even the entries are integral.

Each minor therefore has integer trace. At every embedding the entries are bounded by A_{fs}exp(−(η− δ)H+C) by the dual length estimate and the choice of the v_{j}. A minor of size k>0 is bounded by k! times the kth power of this bound. The ranks and degree are bounded, so all the traces have absolute value less than one once H is large enough. They are zero as claimed. In particular the size-one equations put every v_{j} in M^{sh}. The map from the rational span of the q_{i} to F^{d} by evaluation is injective since the v_{j} spanT over F . Hence the horizontal concatenation [A_{σ}]_{σ}, A_{σ}=σ(A), has ranku over N, by splitting F over N. For every choice of k rows and k of the d columns the sum of the corresponding determinants in the A_{σ} is the trace just calculated. By multilinearity, the same zero-sum identities hold for any k linear combinations of the combined rows, using common coefficients across all blocks.

Lemma D.3 (Trace and support). Let E be a field of characteristic zero or greater than f. Suppose U⊂ (E^{d})^{f} is a space of rows. Assume that for every positive number of rows in U and the same number of chosen columns in the d slots, the sum of their determinants over the f blocks is zero. For each nonempty set I of blocks,

```text
dim{y∈U:suppy⊂I}≤|I|−1.
```

Proof. Restrict to the indicated subspace U_{I} and blocks. Write ℓ for the mean of the coordinates in E^{I}, with multiplication in E^{I} taken coordinatewise. For 1≤j≤d+1 let U_{j} be the subspace of U_{I} with all columns

<!-- Source PDF page 73 -->

before the jth zero in every block. The projection onto the jth column has image D_{j}⊂E^{I} and kernel U_{j+1} for j≤d. Since U_{d+1}=0, we have dimU_{I}=∑_{j}dimD_{j}.

For a nonempty subset J of the columns choose one row of U_{j} with prescribed jth column d_{j}∈D_{j} for each j∈J. Order both the rows and the selected columns by increasing j. Each determinant is triangular. The hypothesis therefore says ℓ(∏_{j∈J}d_{j}) =0, with the product over the chosen columns. In particular ℓ vanishes on each D_{j}. Expanding the product of sums shows that ℓ is multiplicative on products of one factor from each E1+D_{j}.

For spaces A_{0},B_{0} ⊂E^{I} containing 1 with ℓ(ab) =ℓ(a)ℓ(b) for a∈A_{0}, b∈B_{0}, the product span has dimension at least dimA_{0}+dimB_{0}−1. Indeed if dimB_{0}>1, some x∈A_{0} has xB_{0}̸⊂A_{0}. Otherwise the positive powers of a nonzero b∈B_{0}∩kerℓ all belong to A_{0} and have mean zero. Newton’s identities through |I| force every entry to vanish. Replace the spaces by

```text
A_{0}+xB_{0}, B_{0}^{′} ={b∈B_{0}:xb∈A_{0}}.
```

The dimension sum is preserved, the second dimension decreases, and all new products are in the old product span. Multiplicativity persists since ℓ((xb)b^{′}) =ℓ((xb^{′})b) =ℓ(x)ℓ(b^{′})ℓ(b) for b^{′}∈B_{0}^{′}. Induct down to dimension one. Applying the product bound successively to E1+D_{j} gives at least 1+∑_{j}dimD_{j} dimensions inside E^{I}, since all D_{j} have mean zero.

Applying Lemma D.3 with all f blocks gives u≤f−1. At a retained rational prime take L,𝒪_{L} and Σ as in §D.3, and write κ_{L} for the residue field of L. Let U_{L}⊂L^{fd} be the row space of [A_{σ}]_{σ}. The lattice U_{L}∩𝒪_{L}^{fd} is saturated. Indeed a vector of the ambient lattice which belongs to U_{L} after multiplication by a nonzero scalar already belongs to U_{L}. The quotient lattice is therefore free over the DVR, and a basis of the intersection extends to an integral basis of the ambient lattice. Write this basis of the intersection in blocks as [A^{′}_{σ}]_{σ}. The combined matrix has ranku on reduction.

Over L this operation is a common invertible left change of basis. Although its coefficients may have denominators, it preserves the zero sums of minors by multilinearity. Since the new matrices are integral, their reductions satisfy the same identities. Thus Lemma D.3 applies to the reduced row space over κ_{L} even when some embeddings agree on reduction. It is essential here to take the integral intersection before reducing.

## D.6 Simultaneous interpolation at one rational prime

A retained rational prime p will be called exceptional if p|g_{v} at some visit above it. This condition can occur even at unramified places. The sum of the logarithms of the exceptional primes is O(√H) by (4.2), since for each such p one can choose a visit with logp≤bw_{v}.

Fix an exceptional p. For each visit above p the second property of §D.3 provides coefficients in R_{v}. Combine these solutions in t^{0}∈R_{p}^{d}, taking zero at the nonvisits. Write

```text
∑d
t=t^{0}+p^{3}w, w∈R_{p}^{d}, h(t)= t_{j}v_{j}∈T⊗_{Q}Q_{p}.
j=1
```

At a visit h(t) equals p times an integral vector reducing to c¯_{v}. In fact v_{j} ∈p^{−1}T_{v}^{0}, so p^{3}w changes this combination by at most p^{2}T_{v}^{0}. The same bound applies to h(t) itself at a nonvisit. Thus h(t) is in M_{p}. It could fail to belong to M^{sh}⊗ Z_{p}, because the coefficients are in R_{p} and the equations defining this subgroup are trace equations over Q_{p}.

We will choose w and a scalar z∈R_{p} such that y=zh(t) satisfies those equations while z has bounded order in every factor. In split coordinates the equations are

```text
D_{t}(σz)_{σ}=0, D_{t}=^{[}A^{′}_{σ}(σt)^{]}_{σ∈Σ}∈𝒪_{L}^{u×f}.
```

Each displayed block of D_{t} is now a single column. Before the common left change of basis, the ith equation says

```text
∑∑d
σ(q_{i}(v_{j}))σ(t_{j})σ(z)=Tr_{F⊗Qp/Qp}q_{i}(zh(t))=0.
σ∈Σj=1
```

Thus these really are the scalar extensions of rational p-adic equations. We normalize v_{p}(p) =1 in L. If u=0, choose w=0 and z=1 and proceed directly to the precision estimate below.

Independent columns after a deletion. Fix a block σ_{0} to delete. In the f−1 remaining blocks write C_{σ}⊂κ^{u}_{L} for the column spaces of the reduced A^{′}_{σ}. For any subset J of the remaining blocks the annihilator of ∑_{σ∈J}C_{σ}

<!-- Source PDF page 74 -->

consists of row combinations supported on Σ\J. The identification is injective since the combined rows are independent after reduction. The complement contains σ_{0}, so Lemma D.3 gives

```text
dim∑C_{σ} ≥ u−(f−|J|−1).
σ∈J
```

Enlarge each C_{σ} to C_{σ}⊕V by the same space of dimension f−1−u. Then every subfamily spans a space of dimension at least its cardinality.

For clarity, in a finite family with this dimension property choose one independent representative per space as follows. For one space choose a nonzero vector. Otherwise, if a nonempty proper subfamily attains equality, choose representatives there by induction and pass to the quotient by their span for the other spaces. The dimension property in the quotient follows by adjoining that entire subfamily in the original inequality. If no proper nonempty subfamily attains equality, choose any nonzero first representative and quotient by its span. Every remaining nonempty subfamily had a unit of slack, so induction again applies. Here the f−1 representatives spanκ^{u}_{L}⊕V . Their projections therefore spanκ^{u}_{L}. Choose u independent projections. By expanding their determinant in the generating columns of the corresponding C_{σ}, one can choose actual columns of the reduced A^{′}_{σ}, one from each of u distinct blocks avoiding σ_{0}, with nonzero determinant.

A single perturbation for all deletions. For each σ_{0} retain the corresponding u-minor of D_{t} as a polynomial in w. First regard the entries W_{σ,j}=σ(w_{j}) as independent variables over L. If the column from block σ just selected has index j(σ), the monomial

```text
∏
^{W}σ,j(σ)
σselected
```

has coefficient p^{3u} times the chosen determinant of integral columns. It occurs only from choosing the indicated entry in each selected block. Its coefficient has order exactly 3u.

Next take the fd coordinates of w in the Z_{p}-basis of R_{p} used in §D.3. The linear substitution from these coordinates to each group of split variables uses the embedding matrix E. In these rational coordinates some polynomial coefficient has order at most 4u. Otherwise applying E^{−1} back to split variables, which costs at most one in order per variable factor, would make every coefficient of degree u have order greater than 3u, a contradiction. The coordinates of t^{0} only affect terms of lower degree.

Divide each polynomial by a coefficient of least order. Its reduction is nonzero over κ_{L}, so the product of all f reductions is nonzero of degree at most fu<p. A nonzero polynomial with degree in each variable below p cannot vanish on the entire F_{p} grid, even over an extension field. This follows inductively by viewing it as a polynomial in the last variable and applying the univariate root bound to the specialization of every coefficient. Lifting one suitable grid point by ordinary integers yields w such that every deletion leaves a minor of order at most 4u.

Returning to the rational kernel. For this fixed t let K_{t}⊂R_{p} be the integral kernel of the rational trace equations in z. It is saturated and free over Z_{p}. In the rational basis of R_{p} one may clear denominators in the coefficient matrix. Flatness then identifies K_{t}⊗_{Zp}𝒪_{L} with the kernel inside 𝒪_{L}^{f} in these basis coordinates. Its split coordinates are obtained by applying E. The split equations are those of D_{t} because the left change of basis is invertible over L.

For each σ_{0} use the guaranteed deletion minor and the σ_{0}th column. The signed maximal minors of this u-by-(u+1) matrix, extended by zeros in the other slots, give a vector b∈𝒪_{L}^{f} with D_{t}b=0 and v_{p}(b_{σ0}) ≤4u. Since pE^{−1} is integral, pE^{−1}b is in the base-changed kernel just described. In split coordinates pb is therefore an integral combination of the columns (σz_{k})_{σ} for a Z_{p}-basis (z_{k})_{k} of K_{t}. It follows that

```text
min_{k} v_{p}(σ_{0}z_{k})≤4u+1.
```

This estimate holds for each σ_{0} but the minimizing basis elements may differ. For each σ divide the linear form ∑_{k}X_{k}σz_{k} by a coefficient of least order. The product of the f resulting reductions is nonzero of degree f<p. Applying the grid argument again gives a single integer combination z=∑_{k}X_{k}z_{k} in K_{t} with

```text
0≤v_{p}(σz)≤4u+1 foreveryσ.
```

Precision. Now y = zh(t) belongs to M^{sh}⊗ Z_{p} by the trace equations. At each visit its minimum coordinate order in the p-normalization is 1+v_{p}(σz) ≤4u+2, since the prescribed primitive row has a unit coordinate. Dividing by a scalar of that order and reducing gives a nonzero multiple of c¯_{v}. Every perturbation in p^{4u+4}M_{p} has order at least 4u+3 because M_{p}⊂p^{−1}T_{p}^{0}. Thus the prescribed projective direction survives such perturbations at every visit over p, including when the residue of the Euler row vanishes.

<!-- Source PDF page 75 -->

D.7 Global primitive lift

Write the local vectors just produced in the short basis of M with coefficients in Z_{p}. Combine their coefficient congruences by the Chinese remainder theorem modulo

```text
J= ∏ p^{4u+4}.
pexceptional
```

Here logJ=O(√H). At each other retained visiting prime require that the integer combination y of the short basis have pymod𝔪_{v} nonzero at every visited v|p. The image of pM_{v} on reduction lies in the primitive line by the description of M_{v}. This test is nonzero on the short subgroup. Indeed p∤g_{v}, so θ_{v}mod𝔪_{v}= (g_{v}/e_{v})c¯_{v} is nonzero. By the first property of §D.3 a Z_{p}-combination of the v_{j} has digit one there, and every v_{j} belongs to M^{sh}. Select a nonzero coordinate of the test at each visit. These are at most b residue tests per p, and p∤J leaves their linear parts nonzero after imposing the progression modulo J.

Apply the sieve in the coefficients of the short basis of M, adding characteristic-zero exclusions to avoid the prescribed subspaces, zero, and each successive previous F-span. These are proper tests on those coefficients because M^{sh} contains the v_{j}, which spanT over F . This gives s independent vectors with archimedean log sizes at most ηH+o(H) +O(1). At every finite place v, membership in M_{v} allows a pole of order at most the different exponent plus one at a retained visit, and at most the different exponent otherwise. Thus the weighted sum of finite log norms is at most D_{F}+R_{S}. Since η<ϵ/3, the projective heights have the required bound.

At every visit the leading direction is the primitive one. Explicitly, if the minimum coordinate order of a chosen vector y is m_{v} in uniformizer steps, then π_{v}^{−mv}ymod𝔪_{v}=α_{v}c¯_{v} for a nonzero α_{v}∈κ_{v}. By weak approximation in F choose one nonzero scalar per vector with order −m_{v} and leading unit α_{v}^{−1} at all of the finitely many visits simultaneously. Rescaling preserves projective heights, independence and avoidance, and gives the second basis of Theorem 12.5.

## D.8 Maps and descent to smaller loci

We give an all-points application in the strict case over Q. The simultaneous map condition belongs to Vojta’s formulation [30, Conjecture 29.1]. We retain the primitive normalization.

Corollary D.4. Let (X,S) be as in Theorem 12.5 and let g_{i} : X∣∣⇢Z_{i} be a fixed finite list of rational maps to varieties over Q. For every ϵ>0 there are finite sets E_{i} of closed points in Z_{i}, a common cofinite set of retained primes, and a constant C with the following property. Every interior point x of absolute degree at most b admits a vector as in part two of Theorem 12.5, with bound D_{F}+R_{S}+ϵH+C, whose composite with g_{i}^{∗}Ω^{1}_{Zi/Q}→B_{x} is nonzero whenever g_{i} is defined at x and g_{i}(x) ∈/E_{i}.

Proof. Starting with X, treat each positive-dimensional integral closed subvariety Z meeting the interior. Take a smooth projective resolution a : Y →Z↪→X isomorphic over a dense smooth interior open of Z, with strict boundary B_{Y} = (a^{∗}S)_{red} [16]. Discard any other resolution divisors from the boundary. Thus the visits on Y are precisely the visits on X after fixed spreading exclusions. Shrinking this open, the lift y has the same point field, 1+h_{Y} (y) ≪1+h_{X}(x) by homogeneous rational formulas for the inverse, and da is injective on tangent spaces by the immersion on this open.

If the domain of g_{i} misses Z there is no condition. Otherwise its intersection with Z is dense. For zero-dimensional image include that closed point in E_{i}. For positive-dimensional image shrink the open to where the differential of g_{i}∘a has positive rank. At the generic point this follows from the surjection onto differentials of the reduced image and separability of the inclusion of its function field in Q(Y ). A nonzero component on a local generating set stays nonzero after shrinking, even if Z_{i} is singular. Thus the failure of nonvanishing is a proper linear subspace of the tangent space at y.

Use the preceding primitive construction on Y with a smaller tolerance absorbing the height comparison, but test the residue after projection by da. This is necessary since the map on residue rows may have a scalar divisible by p. More precisely, the contact orders satisfy n_{X}=A_{0}n_{Y} , so the induced map on primitive vectors multiplies by g_{X}/g_{Y} . For instance the row (1,1) applied to the orders (1,p−1) has this factor p. At a prime where p∤g_{X} at every target visit, pda(M_{v}) reduces into the desired primitive line at each visit and the digit-one vector projects to a nonzero point of that line. Thus the same linear sieve works for the projected tests. For the exceptional primes defined by p|g_{X}, use the second construction of §D.3 for the composite of the tuple projection with a. Omit divisors of nonzero minors of these finitely many composite exponent matrices and

<!-- Source PDF page 76 -->

their active submatrices. Their order equations now put the primitive column of the target in the rational column space. Solving by a unit minor gives integral logarithmic velocities upstairs. Projection to all blocks of Y still gives an integral tuple in the space W for Y . In the distinguished block its image under da reduces to the required target vector. The embedding matrix and normalized trace therefore give a combination divisible by p on Y whose quotient by p has the prescribed residue on X, since da is defined over the local point field and commutes with that trace.

The trace equations and the choice of z are still on Y . The perturbation p^{3}w changes the projected combination by an element of p^{2}T_{X,v}^{0} because da is integral. After multiplication by z the minimum coordinate order of its image is at most 4u+2 in the p-normalization. The final precision p^{4u+4}M_{p} on Y therefore suffices on X too. The log cost of the exceptional primes is O(√1+h_{X}(x)) by (4.2) on X.

The pushforward has height at most the source height plus O(1). Indeed the map on log bundles is regular by monomial factorization, has integral coefficients away from fixed primes and bounded operator norms elsewhere by projectivity and the fixed metrics. Normalize the resulting vector on X by weak approximation. Recurse on the proper remainder, including the cuts in the short-vector result. Dimension decreases. For isolated points use any quotient, add all defined images to the finite sets, and omit their finitely many visiting primes. Taking common omissions costs only a bounded change in reduced counts, completing the proof.

## D.9 Full denominators for a countable collection

At rational points the short subgroup has a further use. We record the simultaneous version since a full denominator for each prescribed argument is stronger than nonvanishing of a determinant.

Corollary D.5. Fix a countable set 𝒳 ⊂K^{×} and ∂∈ Der_{Q}(k,k). Let countably many finite lists in Ω^{1}_{K/Q} have independent images in Ω^{1}_{K/k}, list by list. There are D_{1},D_{2},...∈𝔤_{Q} restricting to ∂ such that each list of length r has nonsingular evaluation on the first r derivations and

```text
{a∈A:aD_{j}x/x∈A}=R(x)A (x∈𝒳, j≥1).
```

For ∂=0 this is intrinsic to the relative forms.

Proof. Reduction to finite tests. Impose the affine equations for derivations on A, their caps and the prescribed values on k, as in Theorem 3.4. Extend to fractions by the quotient rule when writing the determinant and denominator tests. These additional tests are countable, so Theorem 3.1 reduces the assertion to finite feasibility. The following argument uses Lemma D.1 for the length bound. We give the finite construction to specify the extra denominator conditions.

Fix finitely many tests. Let E⊂K be the field over Q generated by their arguments, including the tested ring elements, the arguments and coefficients of all forms, the elements from 𝒳 being tested and the small elements on which the restriction to ∂ is tested. Let s_{1},...,s_{t} be a transcendence basis among the latter small elements for the field they generate. Denote by 𝒜 a finite list in E^{×} containing all nonzero arguments, a generating set and a transcendence basis of E/Q. In dimension zero E= Q since every rational sequence algebraic over Q is constant on a large set. All derivatives then vanish, the only possible independent lists are empty and the denominator ideals are the unit ideal.

For positive dimension resolve a projective model of E over Q together with the map s : Y → (P^{1})^{t}, taking its graph first. Resolve also the divisors of the functions in 𝒜 and the s_{a} in a strict boundary [16]. The generic tuple has rational representatives y_{i} on the isomorphism open on a large set, since the defining ideal is finitely generated. Every fixed proper closed locus is avoided on a large set. The chosen embedding of Y has 1+h_{Y} (y_{i}) =O(H_{i}) by fixed rational formulas.

A short integer basis. Fix the good primes for the Euler lattice on Y , spreading out also the monomial descriptions of the finitely many functions. For each fixed n apply Lemma D.1 at f =1, δ=1/n. Each polynomial in its finite list vanishing at the sequence point is identically zero on the affine open in Y . Every other member is nonzero at y_{i} on a large set. Thus W is the entire tangent space there, so the short subset of a lattice basis must be the whole basis. This step uses only the assertion of Lemma D.1 before any of the later enlargements of the omissions. Choose the largest n≤H_{i} for which the first n such tests hold and the nth additive length constant is at most H_{i}/n. Since n→∞ along 𝒰, we obtain full Z-bases w_{ij} with log lengths bounded above by o(H_{i}) for one fixed Euler lattice at each point.

<!-- Source PDF page 77 -->

For x∈𝒜 the global log section dlogx on Y is bounded in the archimedean metrics. A fixed integer clears its local denominators in the finitely many omitted metrics by the chart bounds. At each retained p one has

```text
pdlogx(w_{ij})∈Z_{p}, pdlogx(w_{ij})≡c_{pj}v_{p}(x_{i}) (modp),
```

where the digit notation suppresses i. If the Euler row is zero take c_{pj} =0. The congruence follows from factorization and the Euler rule on rational arguments. Thus the log evaluations have denominators dividing a fixed multiple of R(x_{i}), and height O(H_{i}) from this and the archimedean bound. For ordinary evaluations dx(w_{ij}) the denominator divides a fixed multiple of den(x_{i})^{2}. Indeed positive orders absorb a simple pole, order zero gives integrality and for negative order −m one has m+1≤2m.

Using a transcendence basis in 𝒜, the rows therefore define a K-basis (w_{j})_{j} of Der_{Q}(E,K). The rank minor is nonzero at the generic point and the change of coframe identities hold on a large set. The derivatives on the other arguments agree by separability and the finite list of differential identities. On the tested elements the rows obey nonexpansion and preserve integrality in A. In particular C= (ds_{a}(w_{j}))_{a,j} has full row rank and entries in k=A∩O. Choose a pivot minor and solve

```text
Cz=(∂s_{a})_{a}, z=z^{0}+∑b_{l}z^{l},
l
```

over k, with the z^{l} the homogeneous solutions obtained by taking the free coordinates to be the standard basis. Killing the homogeneous s_{a}-variations and prescribing the particular values gives the required derivatives on all designated small elements by separability. For t=0 there are no equations and all coordinates are free.

The digit in the homogeneous kernel. Over a dense open of the parameter torus each boundary stratum, including the interior, maps smoothly to that open or misses it. Indeed the strata are smooth. For each dominant component the generic fibre is regular by localization and hence smooth in characteristic zero. The image of the nonsmooth locus is constructible and misses the generic point, so its closure is proper. Remove these closures and the closures of all nondominant images. Shrink to a principal open and spread out the finitely many conditions away from fixed primes. This includes the case of an empty parameter list.

Discard primes where s(y_{i}) fails to reduce into this open. Their total log is o(H_{i}) by the heights of the nonzero s_{a} and of the nonzero defining polynomial evaluated there. Discard also the primes needed to make the entries of C,z^{0},z^{l} integral, the pivot a unit and the prescribed values integral. These have the same negligible cost since all these entries belong to k. The equations relating these finitely many entries hold exactly at indices in a large set. At the remaining primes the z^{l}span the integral kernel over Z_{p} by pivot elimination, in the coordinates of the full Euler lattice basis.

The ordinary integral log tangent lattice T_{p}^{0} maps onto Z^{t}_{p} under ds. Indeed on reduction it maps onto the tangent space of the stratum through the reduction. In a log frame this kills normal changes and allows arbitrary transverse changes. Smoothness of the stratum map now gives surjectivity on the residue spaces, and Nakayama’s lemma lifts it. At a prime where some tested x has v_{p}(x_{i}) nonzero modulo p, the Euler row is nonzero since it takes the value v_{p}(x_{i}) modp on dlogx. The local Euler lattice therefore contains a vector of digit one, namely any lift of the row divided by p. Its ds values are integral because the parameters are units. Subtract a vector of T_{p}^{0} with these same ds values. This gives a homogeneous solution with digit one. Consequently the affine condition of digit zero excludes exactly one proper residue hyperplane in the free coordinates b_{l}. If there are no free coordinates, no such prime remains.

Simultaneous avoidance. Discard also primes where a nonzero order of a tested argument is divisible by p. Above any fixed cutoff Y their log sum is bounded by

```text
Y^{−1}∑∑|v_{p}(x_{i})|logp=O(H_{i}/Y),
x∈𝒜 p
```

and the primes below the cutoff contribute a fixed constant. Letting Y increase gives o(H_{i}). The full union of supports has log size O(H_{i}) and therefore has o(H_{i}) distinct primes. At every remaining support prime we can impose nonzero digit as just proved. For integer free coordinates b_{l} these affine tests are handled by the sieve above, since a nonzero linear coefficient forbids at most one integer residue once earlier choices are made.

For each new row avoid also the inverse images of the preceding evaluation spans on all lists still requiring a row. These are proper affine conditions. Indeed the homogeneous variations over K are dual to Ω^{1}_{E/Q}⊗_{E}K modulo the span of the ds_{a}. The listed forms are independent in this quotient since they remain independent even after mapping to Ω^{1}_{K/k}. Evaluation on each list is therefore surjective on the homogeneous space. Choose one nonzero affine linear test for each subspace to avoid. Its coefficients have representatives at the indices with the necessary nonzero entries still nonzero on a large set. The characteristic-zero part of the sieve applies

<!-- Source PDF page 78 -->

simultaneously, using the same last nonzero coefficient argument. The selected integer coefficients have log heights o(H_{i}) and hence give b_{l}∈k. The selected rows have the prescribed action and satisfy all bounds on the tested arguments since these are preserved by k-linear combinations.

Finally the log derivative for each tested x has denominator dividing R(x_{i}) times an integer of log size o(H_{i}) by the upper denominator bound for the basis and the coefficient heights. At every prime of its support outside the discarded sets the congruence shows a pole of order exactly one. Thus the reduced denominator and R(x_{i}) each divide the other up to such a multiplier. Proposition 2.1 gives precisely the required denominator ideal in A. This establishes finite feasibility. Applying Theorem 3.1 with the countably many additional tests gives the asserted sequence on the original field.

No internal choice of the digits at all primes is made here. In particular the quantifier on 𝒳 is essential to this proof.
