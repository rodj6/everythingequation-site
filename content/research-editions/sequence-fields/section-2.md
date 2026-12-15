<!-- Source PDF page 5 -->

## 2 Height, integrality and the degree line

A rational number seen at a growing height scale has two quite different ways of being small. Its denominator may be inexpensive to clear, or its absolute value may stay below the scale. Keeping both conditions allows us to distinguish a section of a line from a choice of frame.

2.1 The two rings

Fix an ultrafilter 𝒰 on a set I and positive real numbers H_{i} tending to infinity along 𝒰. This implies that 𝒰 is nonprincipal. A large set belongs to 𝒰. All estimates are along 𝒰, and equality of sequences means

<!-- Source PDF page 6 -->

equality on a large set. In particular we never identify two unequal rational numbers by a small error. Write h(a/b) =logmax(|a|,b) in lowest terms, b>0. Set

```text
K={[x_{i}]∈Q^{I}/𝒰:h(x_{i})=O(H_{i})}, k={[x_{i}]∈K:h(x_{i})=o(H_{i})},
A={[x_{i}]∈K:logden(x_{i})=o(H_{i})}, O={x∈K:λ(x)≤0},
λ(x)=lim_{𝒰} H_{i}^{−1}log|x_{i}|_{∞} (x≠0), |x|_{∗}=expλ(x), λ(0)=−∞.
```

We write h^{∗}(x) =lim_{𝒰}h(x_{i})/H_{i}. Logarithms are natural. We use the diagram of k-algebras

```text
A−→K←−O. (2.1)
```

The field with its heights is the globally valued field ultraproduct of the copies of Q with heights divided by H_{i}

[3, Construction 11.9, Theorem 11.10]. Indeed we may assume H_{i}≥1 by changing its values off a large set. A tuple with bounded rescaled height on a large set can be completed by zeros elsewhere to give a bounded representative. The ultraproduct uses the same equality as above and evaluates each projective height by its ultralimit. Its height-zero field is k. For earlier ultraproducts with rescaled heights see Hrushovski [14, pp. 3–4, 12]. Compare the construction with Q in [3, Example 11.11] and the study of that globally valued field in [25]. OpenAI [18, §§2,6] uses these very cuts on internal rationals. The diagram retains the two separate tests on representatives. We use its maps of rings, without assuming a scheme obtained by gluing.

Proposition 2.1. K is a field and k is relatively algebraically closed in K. O is a valuation ring of real value group. The domain A is Bézout with fraction field K and A^{×}=k^{×}. Moreover

```text
A∩O=k, A+O=K.
```

For integer representatives X,Y with X ≠ 0, take the gcd coordinatewise. Then X |Y in A exactly when λ(X/gcd(X,Y))=0.

Proof. The inequalities for height under multiplication and addition have additive errors 0,log2 respectively, and inversion preserves height. A polynomial relation over k clears to integer coefficients of size exp(o(H_{i})). For a nonzero root discard any power of the variable common to all terms. The rational root test bounds the reduced numerator and denominator by the nonzero extreme coefficients. This proves relative algebraic closure. The bound |log|x_{i}|_{∞}|≤h(x_{i}) gives finiteness for x≠ 0. The ordinary triangle inequality loses at most log2/H_{i} in the limit. Integer parts of exp(sH_{i}) for s>0 and their inverses realize both signs of s.

Inverting the nonzero small integers in the ring of integers of log size O(H_{i}) gives A. A reduced fraction proves the divisibility test, as well as the fraction-field assertion. The integer gcd of two such sequences is an integral combination with coefficients bounded by one plus the larger absolute value, by the Euclidean algorithm. Clear small denominators and iterate. On A\0, λ=h^{∗}≥0, with equality exactly on k^{×}, proving the assertions on units and intersection. Rounding any x_{i} to an integer proves the sum assertion.

The diagram depends on the ultrafilter and scale. For instance [i] on the positive integers is in k at scale i but has log norm one at scale log(i+1). An alternating sequence may restrict to either subsequence. Replacing H by a scale with limiting ratio c∈(0,∞) keeps the rings and divides all degrees by c. Elements with rationally independent log norms are algebraically independent over k, since a polynomial then has a unique largest monomial. Thus the relative transcendence degree is infinite. In particular independence over Q and over k must be distinguished.

2.2 Lattices and heights

A lattice pair in a finite-dimensional K-space V consists of finite free full lattices M_{A},M_{O} over the two rings. Finitely generated submodules of a field vector space over either ring are free. Project onto one nonzero coordinate, split off a generator of the principal fractional image and induct. A line is the case of dimension one. For general pairs degree means the degree of the determinant line. A related way of encoding bundles by a module and a lattice occurs in Berger’s B-pairs [4, §2.1], with period rings and a Galois action there.

Proposition 2.2. Write m=te for generators on the A and O sides, respectively. Then degL=−λ(t) identifies the ordered group of isomorphism classes of lines with R. Its nonnegative cone consists of those with a common nonzero section. If P∈X(K) for X/k projective, its extensions to both rings pull a line L on X back to a line of degree h^{∗}_{L}(P ), the normalized logarithmic height.

<!-- Source PDF page 7 -->

Proof. Changing either frame changes t by a unit of log norm zero. Two transitions of the same log norm differ by an O-unit. Tensoring multiplies transitions. A section am, 0≠a∈A, must satisfy λ(a) +λ(t) ≤0, which is possible exactly when a=1 works. All values occur by Proposition 2.1.

In projective space multiply coordinates by a common denominator and divide by the gcd, then on the O side divide the primitive vector by a coordinate of largest norm. These tuples generate the unit ideal over their respective rings and define extensions. Homogeneous equations continue to hold by injectivity into K and the extensions are unique by separatedness. For 𝒪(−1) this gives minus the normalized log maximum of primitive integer coordinates. Dualizing proves the claim for a very ample bundle. For a general line write it as a difference of two very ample bundles and take the difference of the two heights. This prescription is independent of all presentations by tensor additivity. In using coordinates over k, only finitely many small coefficients are involved. Heights here are taken after choosing those embeddings, with normalization killing their negligible costs.

Adelic normalization. The sign and normalization agree with Arakelov degree over an adelic curve [13, Definitions 4.3.1 and 4.3.3]. At index i give the rational line with basis m_{i} its standard norms at the finite primes and set ‖m_{i}‖_{∞}=|t_{i}|_{∞}. Its degree is the negative sum of log norms, hence −log|t_{i}|_{∞}. Dividing by H_{i} and passing to the ultralimit gives the degree above. A change of generator on either side contributes zero in this limit. Applying this construction to the determinant gives the corresponding vector bundle normalization [13, Definition 4.3.6]. Compare Sédillot’s ultraproduct of arithmetic degrees [23, Definition 6.4.3 and Example 6.4.4(1)]. The adelic representation theorem [3, Corollary 7.11] applies to countable subfields with the restricted global heights. Our calculation uses the degrees at the individual indices and requires no countability assumption on K. The following splitting is a statement about the two particular lattices retained here.

Lemma 2.3 (Simultaneous basis). There is an A-basis v_{1},...,v_{n} of M_{A} and real numbers b_{j} such that ∑x_{j}v_{j} ∈M_{O} exactly when λ(x_{j}) ≤b_{j} for all j. These bounds, called caps below, sum to the degree. In particular M_{A}+M_{O}=V if and only if M_{A}∩M_{O} spans V over K.

Proof. In O-coordinates represent an A-basis by C ∈ GL_{n}(K). Choose a basis of C_{i}Z^{n} whose product of Euclidean lengths is at most a dimension constant times |detC_{i}|. For this, project along a shortest primitive vector, use induction and lift the projected basis with parallel component at most half the shortest length. Each nonzero projection has length at least √3/2 times that shortest length by minimality applied to its reduced lift. This bounds the loss at each step. The sizes of C_{i},C_{i}^{−1} are exp(O(H_{i})). Thus every basis length is at least exp(−O(H_{i})) and the product bound gives an exponential upper bound as well. Both integral basis changes have entries of log size O(H_{i}) by cofactors. Normalize each resulting column by a largest coordinate. The new determinant has log norm zero by the product bound, so the normalized columns form an O-basis. The b_{j} are the negatives of the log norms of the scaling coordinates. This proves the sum formula. A negative cap b misses every element of log norm in (b,0) even modulo A, while a nonnegative cap permits rounding and contains the corresponding basis vector.

## 2.3 Ordinary and logarithmic differentials

For B= Q or k put V_{B}=Ω^{1}_{K/B}. These are algebraic Kähler differentials. Every form has a finite presentation, and extension of fields in characteristic zero preserves independence of forms by extension of a transcendence basis. Write

```text
𝒟_{B}=AdA, ‖η‖=_{η=}∑inf_{cjdlogxj}max_{j} |c_{j}|_{∗}, dlogx=x^{−1}dx.
```

The infimum allows arbitrary c_{j}∈K, x_{j}∈K^{×}. This is the largest ultrametric seminorm satisfying ‖dx‖≤|x|_{∗}. An integral presentation alone cannot test contraction.

Lemma 2.4. For R=A,O the maps Ω^{j}_{R/B}→Ω^{j}_{K/B} are injective.

Proof. Localize at a maximal ideal. A local Bézout domain is a valuation ring since one of two relatively prime elements is a unit. A form in the kernel is defined over a finitely generated B-subalgebra of this valuation ring. It vanishes over its fraction field by separability. Resolve its spectrum properly and birationally in characteristic zero [16]. The generic lift extends over the valuation ring by properness. On a smooth affine chart containing

<!-- Source PDF page 8 -->

the centre, hence the whole local image, the form is zero by local freeness and generic vanishing. Pull back and then use the local criterion for zero.

Proposition 2.5 (Two denominator ideals). For x=X/Y ≠ 0 in reduced integer representatives let R(x) be the product, at each index, of the distinct primes in |XY|. Then

```text
{a∈A:adlogx∈𝒟_{B}}=I_{x}=√XYA, (A:I_{x})=R(x)^{−1}A.
```

The colon is taken in K.

Proof. For an integer N≠ 0 put Z_{m}(N) =∏p^{⌈vp(N)/m⌉}, m a fixed positive integer. Then √NA=^{∪}_{m}Z_{m}(N)A by the gcd criterion. Indeed each missing order for Z_{m}|a is at most the missing order for N |a^{m}. Factor |N|=U^{m}∏^{m}_{r=1}^{−1}V_{r}^{r} by quotient and remainder of the orders, with V_{r} squarefree. Both U and all V_{r} divide Z_{m}, so multiplication by Z_{m} clears the log differential. Apply this to both coprime factors. Conversely, if a∈/I_{x}, localize at a prime containing XY but avoiding a. One of X,Y is a unit. The proposed identity would make dlogN ordinary there for the nonunit factor N. Take a finite type model of the identity as in Lemma 2.4 and resolve also the divisor of N. Its zero locus contains the centre. Along a component through the centre the nonzero order is the residue of dlogN, impossible for a regular form. Finally R(x) divides every Z_{m}(XY ) and λ(Z_{m}(XY )/R(x))≤λ(XY )/m. A reduced denominator dividing every Z_{m} therefore divides R(x) in A, proving the second assertion.

For N =2^{⌊Hi⌋} the first ideal is proper although the second is A. The integral differential itself sees a distinction which taking all integral linear evaluations can erase.
