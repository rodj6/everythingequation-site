# Recovering Finite Abelian Groups from a Single Heat-Ratio Law: Unknown Cardinality, Coincident Prime Rates and the Loss of Self-Pairs

The Rodgers Programme in Reflective Mathematics · Paper II · Revision 02 · Final Prepublication Revision

Jeremy Rodgers · Revision 02

DOI [10.5281/zenodo.25436470](https://doi.org/10.5281/zenodo.25436470)

https://www.everythingequation.com/

## Abstract

[Web edition](/research/heat-ratio-law/abstract) · PDF p. 2

Each character of an unknown nontrivial finite abelian group contributes one heat eigenvalue. Its negative logarithm is a sum of the prime exponents in the character order, weighted by unknown positive real increments. We observe the complete law of the signed log ratio for uniform ordered pairs of distinct indices, retaining ties. We recover the cardinality, the group up to isomorphism and each increment with its prime label, even when increments, energies or gaps coincide.

A comparison on the unit circle restores the missing diagonal. A shifted root bound and reduction of powered conjugates separate the primary factors. On sparse tables with binary rational masses and either rational log gaps or positive rational ratios, we give deterministic recognition and reconstruction in polynomial bit time. We specify the exact queries needed for real keys. We bound errors in masses at fixed sites and prove type recovery under displacement of all mass by at most $\epsilon$ when the order is at most $B$ and all increments exceed $2\epsilon B^{2}$. For an integral image the nontrivial saturation defect and the separately supplied rank give all prime-power image lengths.

**Keywords.** Finite abelian groups, character orders, heat semigroups, autocorrelation, phase retrieval, polynomial irreducibility, sparse reconstruction.

**Mathematics Subject Classification (2020).** Primary 20K01. Secondary 11C08, 42A38, 68W30.

**Notation for the inverse**

| $\nu,\ D,\ h$ | Signed log-gap law, largest gap, mass at $+D$ | §§[1](/research/heat-ratio-law/section-1), [3](/research/heat-ratio-law/section-3) |
| --- | --- | --- |
| $p^{d},\ p^{a}$ | Order and exponent of one primary component | §[2](/research/heat-ratio-law/section-2) |
| $d_{j},\ r_{j},\ m_{j}$ | Quotient length, surviving rank, shell count | §[2](/research/heat-ratio-law/section-2) |
| $c_{p},\ u_{p}$ | Real increment and its integer image in a comparison | §[3](/research/heat-ratio-law/section-3) |
| $P,\ H$ | Projected count and probability polynomials | §[3](/research/heat-ratio-law/section-3) |
| $M_{p},\ R$ | Local shell polynomial and its monic reciprocal | §[4](/research/heat-ratio-law/section-4) |
| $q,\ g$ | Mass denominator and gcd of counts above zero | §[6](/research/heat-ratio-law/section-6) |
| $S,\ t$ | Support with zero adjoined, and its size | §[7](/research/heat-ratio-law/section-7) |
| $T,\ T_{m}$ | Restored pair counts, trial transform on the circle | §§[6](/research/heat-ratio-law/section-6), [3](/research/heat-ratio-law/section-3) |

### Contents

- [1 What does one ratio law determine?](/research/heat-ratio-law/section-1) · printed p. 2
- [2 Primary character counts and the heat operator](/research/heat-ratio-law/section-2) · printed p. 5
- [3 Recovering the order and the energy multiset](/research/heat-ratio-law/section-3) · printed p. 7
- [4 Irreducibility before substitution](/research/heat-ratio-law/section-4) · printed p. 11
- [5 Separating the primes after substitution](/research/heat-ratio-law/section-5) · printed p. 13
- [6 Finite inversion and denominator arithmetic](/research/heat-ratio-law/section-6) · printed p. 16
- [7 Polynomial reconstruction from a sparse table](/research/heat-ratio-law/section-7) · printed p. 20
- [8 Stability and limits of observation](/research/heat-ratio-law/section-8) · printed p. 23
- [9 Strictly increasing primary schedules](/research/heat-ratio-law/section-9) · printed p. 26
- [10 Worked reconstructions and exact checks](/research/heat-ratio-law/section-10) · printed p. 27
- [11 Calibration and the arithmetic bridge](/research/heat-ratio-law/section-11) · printed p. 30
- [12 Conclusions and open questions](/research/heat-ratio-law/section-12) · printed p. 33
- [A Certification and bit complexity](/research/heat-ratio-law/appendix-a) · printed p. 33
- [B What survives when only addition is known](/research/heat-ratio-law/appendix-b) · printed p. 38
- [Contributions and verification](/research/heat-ratio-law/contributions) · printed p. 39
- [References](/research/heat-ratio-law/references) · printed p. 40

## 1 What does one ratio law determine?

[Web edition](/research/heat-ratio-law/section-1) · PDF pp. 3–5

An integral matrix $A$ determines a lattice $M=\operatorname{im}A$ in $\mathbb{Z}^{m}$. Passing to its rational span forgets the finite group

$$
G=\operatorname{Sat}(M)/M,\qquad \text{ Sat}(M)=(\mathbb{Q}M)\cap\mathbb{Z}^{m}.
$$

Replacing a primitive lattice direction by a multiple leaves the span unchanged but can change the number of outputs of $A$ modulo every power of a prime. The primary cyclic summands of $G$ measure those losses. Together with the rank they give all the image sizes by Proposition [11.2](/research/heat-ratio-law/section-11#proposition-11.2). Can one recover the finite defect without observing the matrix or its reductions?

A natural family of measurements on a nontrivial $G$ comes from averaging on the cosets of $p^{j}G_{p}$, where $G_{p}$ is its primary part. These averages test successive thresholds in the order of a character. Charging for each threshold crossed gives a heat semigroup. Ratios of its eigenvalues remove any common scale. Recording the ratios as a probability law discards the names of the modes and the number of comparisons. If the same index cannot be used twice, even the diagonal of the counting autocorrelation has to be inferred.

Suppose the only positive log ratios in a record are 1 and 2. Their probabilities are $3/10$ and $1/15$, respectively. The negative log ratios have the reflected masses, and $4/15$ of all observations are zero. How many modes produced the record? How many primes contributed to it?

These questions depend on the rule assigning a value to a mode. Here the modes are the characters of a finite abelian group. A prime contributes one fixed amount of energy for each occurrence in the order of a character. In the example two primes contribute exactly the same amount. One cannot count the primes by counting independent directions in the support. Nevertheless the law determines both primes, the group and both contributions.

### 1.1 The observation

**Source model.** Let $G$ be a finite abelian group of order $n\ge2$, with its commutative operation written additively. For the unit circle $\mathbb{T}=\{z\in\mathbb{C}:|z|=1\}$, write $\widehat{G}=\operatorname{Hom}(G,\mathbb{T})$ for the character group with pointwise multiplication. Thus $\chi(x+y)=\chi(x)\chi(y)$. The order of $\chi$ is the least positive $m$ for which $\chi^{m}=\mathbf{1}$, the constant character. Write $v_{p}(m)$ for the exponent of $p$ in a positive integer $m$. Choose one number $c_{p}>0$ for each prime dividing $n$. Define

$$
E(\chi)=\sum_{p|n}c_{p}v_{p}(\operatorname{ord}\chi),\qquad V_{\chi}=\exp(-E(\chi)).\tag{1}
$$

Throughout, a sum or product indexed by $p\mid n$ runs over primes. Each $c_{p}$ is an effective increment in natural log units, constant over the order levels at that prime. Section [2](/research/heat-ratio-law/section-2) constructs a heat operator with these eigenvalues.

**Observation and equivalence.** Use every character exactly once, including **1**. Choose two different indices uniformly in order. Our observation is the measure

$$
\nu_{G,c}=\dfrac{1}{n(n-1)}\sum_{\substack{\chi,\psi\in\widehat{G} \\ \chi\neq\psi}}\delta_{E(\psi)-E(\chi)},\qquad E(\psi)-E(\chi)=\log\dfrac{V_{\chi}}{V_{\psi}}.\tag{2}
$$

Here $\delta_{x}$ denotes unit mass at $x$. We know every atom and its exact probability. A single law means this entire distribution. A draw from it gives only one gap. We are given no order, prime list, increments, individual eigenvalues, common normalization, character names or pair assignments. Equality of the measures defines observational equivalence. The trivial group has no admissible pair.

**Theorem 1.1 (Classification by one heat-ratio law).**

On each of two finite abelian groups of unknown order at least two, use every character once, including the trivial character, and one positive real increment per present prime, constant across levels as in ([1](/research/heat-ratio-law/section-1#eq-1)). The complete exact signed laws ([2](/research/heat-ratio-law/section-1#eq-2)) for uniform ordered distinct indices, retaining all ties between different indices, agree if and only if the groups are isomorphic and $c_{p}=c_{p}'$ at every prime of their common order. In particular the law determines $n$, the abstract group $G$ and the increment belonging to each prime. All positive real increments are allowed, including equal and rationally dependent ones.

Exponentiation and the logarithm identify the ratio and signed-gap laws. Interchanging the indices reflects $\nu=\nu_{G,c}$. Thus the complete absolute-gap law also suffices. At each positive distance divide its probability equally between the two signs, leaving the mass at zero unchanged. In particular the mass of a positive extreme in this paper is always the mass of *one* sign.

If $w_{x}=\#\{\chi:E(\chi)=x\}$, then

$$
\nu(\{0\})=\dfrac{\sum\nolimits_{x}w_{x}(w_{x}-1)}{n(n-1)},\qquad \nu_{\operatorname{iid}}=\dfrac{1}{n}\delta_{0}+\biggl( 1-\dfrac{1}{n}\biggr) \nu.\tag{3}
$$

The second law uses two independent uniform draws with replacement. Exactly $n$ of the $n^{2}$ pairs are self-pairs. Other ties remain in both experiments. The zero mass may be supplied implicitly by normalization. Complete a declared implicit tie entry before running either inverse. Otherwise a missing key has mass zero. A conditional law renormalized after removing ties has lost this information.

### 1.2 What the inverse requires

There are three tasks. First recover the number needed to put the self-pairs back, then the energy multiset, and finally the group and prime labels. We solve them by comparing possible sources, then give two finite searches and an efficient alternative. An arbitrary input table may pass the symmetry and denominator tests yet fail to come from any group. Recognition requires a conclusive test of the whole table even when there is no source to reconstruct.

**Theorem 1.2 (Sparse recognition and reconstruction).**

Given a complete finite list of rational log gaps and rational masses encoded in binary, decide whether the resulting table comes from the model of Theorem [1.1](/research/heat-ratio-law/section-1#theorem-1.1). On success return the order, the elementary divisors with multiplicities and each prime’s increment. There is a deterministic algorithm of bit cost polynomial in the total encoded length, including on negative instances. The same holds if the specified convention is independent sampling with replacement.

For real keys with exact rational masses, polynomially many sign tests and tests of $x+y=z$ among the input keys and zero suffice. The remaining bit cost is polynomial in the number of entries and their total mass encoding length, with rates returned as indices into the table.

The compression matters even for a group of exponent two and order $2^{d}$, $d>1$. A fixed unit increment gives just three masses of $O(d)$ bits. Listing all pairs would already take exponential space. Section [7](/research/heat-ratio-law/section-7) works on the reported sites themselves. It also covers positive rational ratios directly (Corollary [7.3](/research/heat-ratio-law/section-7#corollary-7.3)), including the arithmetic experiment in Section [11](/research/heat-ratio-law/section-11).

Under an order cap $B$, Section [8](/research/heat-ratio-law/section-8) gives the minimum spacing of the grids used to round masses at fixed sites. When mass can move by at most $\epsilon$, increments at least $\rho>0$ and $2\epsilon B^{2}<\rho$ suffice to identify the type even through mergers. Exact identification of real rates requires more.

### 1.3 Obstacles and precedents

The full list of element orders determines a finite abelian group. Tóth [[2](/research/heat-ratio-law/references#ref-2), Theorem 2] gives exact order counts for products of cyclic groups. Cameron and Dey [[3](/research/heat-ratio-law/references#ref-3), Proposition 11 and Theorem 12] explain how the primary counts classify the group. The dual has the same type as $G$. Here even the length of the list is unknown, and several orders can give the same energy. In Kimoto’s zeta function for a regular action [[4](/research/heat-ratio-law/references#ref-4), (4.1)] the actual orders enter the exponents in a product and the linear coefficient is already $1/n$. Casper and Orozco [[5](/research/heat-ratio-law/references#ref-5)] recover rational-valued functions up to translation from higher autocorrelations on a specified finite abelian group. Our second-order data live on the line and the group itself is hidden.

For arbitrary lists, equality of autocorrelations is the problem of homometry [[6](/research/heat-ratio-law/references#ref-6), [7](/research/heat-ratio-law/references#ref-7)]. In Rosenblatt and Seymour’s integer-weighted formulation one may reflect a convolution factor without changing the autocorrelation. The ambiguity persists even if one knows the number of points. Boutin and Kemper [[8](/research/heat-ratio-law/references#ref-8)] prove generic reconstruction results from distance distributions at prescribed size. Huang and Dokmanić [[9](/research/heat-ratio-law/references#ref-9)] study unassigned distances on a line or a loop, including noisy measurements.

The turnpike preprint [[10](/research/heat-ratio-law/references#ref-10), Theorem 1.1] reports deterministic enumeration of all point multisets on the line with minimum zero that realize a list of binary-encoded nonnegative integer distances. Like our absolute-gap experiment, it counts distinct indices and retains coincidences. Each unordered pair contributes a separate entry, so the list length $\tbinom{n}{2}$ fixes $n$. Its polynomial bound uses that expanded input. For the elementary group of order $2^{d}$ above, expansion would require $\Theta(4^{d})$ entries. Theorem [1.2](/research/heat-ratio-law/section-1#theorem-1.2) uses the normalized table directly. It restricts the sources to the heat model and also recovers the group and the prime-labelled increments.

With independent draws the Fourier transform of $\nu_{\operatorname{iid}}$ is $\big\vert \sum_{x}w_{x}e^{itx}/n\big\vert ^{2}$ by multiplication of the two finite sums. For a nonnegative trigonometric polynomial, Fejér–Riesz factorization supplies a squared modulus [[13](/research/heat-ratio-law/references#ref-13)], and reciprocal root choices explain the ambiguity [[11](/research/heat-ratio-law/references#ref-11), Theorem 3.1 in the authors’ version]. Choosing all roots strictly inside or all strictly outside the unit circle gives the minimum- and maximum-phase alternatives [[12](/research/heat-ratio-law/references#ref-12), Section 3.2.3]. We write the energy polynomial in positive powers. Its roots lie in the closed disk, so its reversal has no root in the open disk. We handle boundary roots explicitly.

In the nonself experiment even the squared magnitude depends on the proposed order through ([3](/research/heat-ratio-law/section-1#eq-3)). Increasing the proposed order weakly decreases the squared magnitude on the circle and strictly increases the required leading coefficient of the normalized energy polynomial. The root bound makes these demands incompatible (Section [3](/research/heat-ratio-law/section-3)). For the arithmetic step, substitution $X\mapsto X^{u}$ can split a primary polynomial. Sections [4](/research/heat-ratio-law/section-4) and [5](/research/heat-ratio-law/section-5) show how a single common factor carrying a given prime can still identify the whole component. Section [6](/research/heat-ratio-law/section-6) gives a finite inverse.

For finite distributions on a nonnegative integer grid, convolution decomposition amounts to polynomial factorization with nonnegative coefficients [[14](/research/heat-ratio-law/references#ref-14), Lemma 51]. A sparse representation poses a further difficulty. Lenstra’s algorithm for lacunary polynomials [[15](/research/heat-ratio-law/references#ref-15), p. 268] has a bound polynomial in the input length plus the requested degree bound. On $C_{2}\oplus C_{3}$ with steps $1,2^{k}$ for $k\ge1$, the factor $1+2X^{2^{k}}$ is irreducible by Eisenstein at 2 on its reciprocal. Its degree is exponential in $k$ while the table takes $O(k)$ bits. Section [7](/research/heat-ratio-law/section-7) factors polynomials on consecutive observed sites in units of a proposed step.

The problem arose from the study of integral images. An earlier experiment in the programme took $c_{p}=\log p$ and recovered an unknown group from rational ratios by two successive uses of valuations. Section [11](/research/heat-ratio-law/section-11) gives that calculation and its provenance. Here both the calibration and the prime labels are absent. The averaged responses of Paper I [[1](/research/heat-ratio-law/references#ref-1)] involve a different function of the spectrum.

## 2 Primary character counts and the heat operator

[Web edition](/research/heat-ratio-law/section-2) · PDF pp. 6–8

### 2.1 Orders and the primary decomposition

Write $C_{m}=\mathbb{Z}/m\mathbb{Z}$. For $p\mid n$, let $G_{p}$ be the subgroup of elements killed by a power of $p$. We use the decompositions

$$
G=\bigoplus_{p|n}G_{p},\qquad G_{p}\simeq\bigoplus_{i=1}^{s_{p}}C_{p^{\lambda_{i}}},\quad \lambda_{1}\ge\cdots\ge\lambda_{s_{p}}\ge1.\tag{4}
$$

The partition here belongs to the prime under consideration. We recall an elementary justification to fix the scope of the argument.

Every element has order dividing $n$, since the cosets of its cyclic subgroup partition $G$. For $p^{d}$ exactly dividing $n$, choose an integer which is one modulo $p^{d}$ and zero modulo $n/p^{d}$, using Bézout’s identity. Multiplication by it takes $G$ into $G_{p}$, acts as identity there and kills the other primary parts. The sum of these integers is one modulo $n$, proving the first decomposition.

In a nonzero primary part choose $x$ of largest order $p^{a}$. The entire part is killed by $p^{a}$. Send $x$ to 1 in $C_{p^{a}}$. A homomorphism $f$ already defined on a subgroup $H$ containing $x$ extends across a new element $y$. If $y+H$ has order $p^{k}$, then $f(p^{k}y)$ is killed by $p^{a-k}$, so it equals $p^{k}b$ for some $b\in C_{p^{a}}$. Set $f(h+jy)=f(h)+jb$. This is well defined since every relation $jy\in H$ has $p^{k}\mid j$. By finiteness we reach the whole part. The resulting map splits off $\langle x\rangle$, since it is an isomorphism on that subgroup and every element differs from a multiple of $x$ by a member of the kernel. Induction on size proves the second decomposition. Its uniqueness follows from the counts below. In particular $|G_{p}|=p^{v_{p}(n)}$.

A character on $C_{m}$ is specified by an $m$th root of unity, and a character on a direct sum is the product of its restrictions. This gives $\widehat{G}\simeq G$, without specifying an isomorphism. The order of such a product on separate coordinates is the least common multiple of the individual orders, by restriction to each coordinate. Across different primes the orders multiply. Within one primary group the exponents combine by maximum. For example $C_{p}\oplus C_{p}$ has no character of order $p^{2}$.

### 2.2 The shell polynomial

Fix a prime with $|G_{p}|=p^{d}$ and exponent $p^{a}$, the least positive integer annihilating $G_{p}$. Thus $a=\lambda_{1}$ and $d=\sum_{i}\lambda_{i}$. For $j\ge0$ put

$$
d_{j}=\log_{p}|G_{p}/p^{j}G_{p}|=\sum_{i}\min(j,\lambda_{i}),\qquad r_{j}=d_{j}-d_{j-1}=\#\{i:\lambda_{i}\ge j\}\quad (j\ge1).\tag{5}
$$

The quotient on a single summand has size $p^{\min(j,\lambda_{i})}$. Hence $d_{0}=0$, the sequence increases strictly through $d_{a}=d$, and it is constant thereafter. There are $r_{j}-r_{j+1}$ summands of order $p^{j}$. Call $r_{a}$ the terminal rank. It counts the summands of largest order. The next formula is also Cameron and Dey’s published Proposition 13(a) [[3](/research/heat-ratio-law/references#ref-3)], applied to the dual.

**Lemma 2.1 (Primary shells).**

The numbers of characters of $G_{p}$ of order exactly $p^{j}$ are

$$
m_{0}=1,\qquad m_{j}=p^{d_{j}}-p^{d_{j-1}}=p^{d_{j-1}}(p^{r_{j}}-1)\quad (1\le j\le a).\tag{6}
$$

Their polynomial $M_{p}(X)=\sum_{j=0}^{a}m_{j}X^{j}$ has $M_{p}(1)=p^{d}$. For $1\le j\le a$ we have $m_{j}\ge \sum_{i<j}m_{i}$, with equality exactly when $p=2$ and $r_{j}=1$.

*Proof.*

A character killed by $p^{j}$ is trivial on $p^{j}G_{p}$ and conversely. It factors uniquely through the quotient, which has as many characters as elements. Subtraction of consecutive counts proves ([6](/research/heat-ratio-law/section-2#eq-6)). Its last expression is the preceding cumulative count multiplied by the positive integer $p^{r_{j}}-1$.

□

A shell is the collection counted by $m_{j}$. For any tuple of primary levels $(j_{p})$, independence of the coordinate choices gives $\prod_{p}m_{p,j_{p}}$ characters at energy $\sum_{p}j_{p}c_{p}$, where the first subscript restores the prime. Counts of different tuples having the same energy must be added. Only the all-zero tuple has energy zero, with multiplicity one.

### 2.3 A realization by subgroup averages

On functions on $G$ use normalized counting measure and the inner product $n^{-1}\sum_{x}f(x)\overline{g(x)}$. Distinct characters are orthogonal. In fact translation by a point where a nontrivial character differs from one multiplies its sum by that value and leaves the sum unchanged, so the sum is zero. Apply this to $\chi\overline{\psi}$. Each character has norm one and there are $n$ of them, giving a basis.

**Proposition 2.2 (Heat realization).**

Let $A_{p,j}$ average over the translates of $p^{j}G_{p}$ in $G$ for $0\le j\le a_{p}$, where $p^{a_{p}}$ is the exponent of $G_{p}$. The operator

$$
K=\sum_{p|n}c_{p}\sum_{j=0}^{a_{p}-1}(I-A_{p,j})\tag{7}
$$

is self-adjoint and nonnegative, with kernel the constants. The operators $e^{-tK}$, $t\ge0$, form a self-adjoint Markov semigroup. At time one the eigenvalue at $\chi$ is $V_{\chi}$.

*Proof.*

For $U=p^{j}G_{p}$ the average is

$$
(A_{p,j}f)(x)=|U|^{-1}\sum_{y\in U}f(x+y).
$$

It preserves nonnegative functions and constants. Applying the character sum argument on $U$ gives the multiplier $\mathbf{1}_{\{v_{p}(\operatorname{ord}\chi)\le j\}}$. These are orthogonal projections in a common basis. In particular they commute, $A_{p,i}A_{p,j}=A_{p,\min(i,j)}$ and $A_{p,a_{p}}=I$. The first projection averages out the $p$-coordinate.

If the restriction of $\chi$ to $G_{p}$ has order $p^{\ell}$, exactly $\ell$ summands at that prime in ([7](/research/heat-ratio-law/section-2#eq-7)) act by one before weighting. Thus $K$ has eigenvalues ([1](/research/heat-ratio-law/section-1#eq-1)), with the asserted sign and kernel. The infinitesimal generator of the Markov evolution is $-K$. Exponentiation in the common basis gives

$$
e^{-tK}=\prod_{p|n}\prod_{j=0}^{a_{p}-1}\bigl( e^{-tc_{p}}I+(1-e^{-tc_{p}})A_{p,j}\bigr) .
$$

Each factor preserves constants and nonnegativity by convexity. The diagonal multipliers are positive and multiply according to the semigroup law. This proves both operator positivity and the Markov property.

□

On one primary group the nested cosets $x+p^{j}G_{p}$ play the role of balls in a hierarchical Laplacian [[16](/research/heat-ratio-law/references#ref-16)]. For example, give distinct $x,y$ distance $2^{-j}$ for the largest $j$ with $x-y\in p^{j}G_{p}$, and give equal points distance zero. Membership of two differences in a subgroup implies membership of their sum, which proves the ultrametric inequality. The closed ball of radius $2^{-j}$ about $x$ is $x+p^{j}G_{p}$ for $0\le j\le a$. Formula ([7](/research/heat-ratio-law/section-2#eq-7)) sums the differences from the corresponding averages on each primary space.

A quotient map pulls characters back without changing their orders, since it is onto. The heat operators therefore intertwine with pullback whenever the increments agree on common primes. This compatibility leaves every positive choice of the increments available. A particular averaging rule can supply a calibration, as we shall see in Section [11](/research/heat-ratio-law/section-11).

## 3 Recovering the order and the energy multiset

[Web edition](/research/heat-ratio-law/section-3) · PDF pp. 8–12

The largest positive gap is the top energy because there is a unique mode at zero. Its mass involves both the top multiplicity and the unknown order. There is no general way to read the order from that one fraction alone. For instance $C_{16}$ at increment 1 has counts $1,1,2,4,8$, while $C_{25}$ at increment 2 has counts $1,4,20$ placed at $0,2,4$. In both cases the largest gap is 4, with probability $8/240=20/600=1/30$. At gap 1 the first law has mass $43/240$ and the second has none. The argument below uses the extreme mass together with the entire law.

### 3.1 A common integer comparison

**Lemma 3.1 (Simultaneous specialization).**

Given two candidate models, let $S_{*}$ consist of zero, all increments, all energies and all signed gaps of both. There is a $\mathbb{Q}$-linear map $\pi$ from their common rational span into $\mathbb{Q}$ taking integer values on $S_{*}$ and preserving the strict order on $S_{*}$. Replacing every $c_{p}$ in both models by $\pi(c_{p})$ carries their energy multisets and gap laws to their images under the same map. Equality of the images is equivalent to equality of the original multisets or laws, respectively.

*Proof.*

Choose a basis $b_{1},\ldots,b_{l}$ over $\mathbb{Q}$ of the span of the union of the two increment lists and write $x=q(x)\cdot b$, with $q(x)\in\mathbb{Q}^{l}$. For each $x<y$ in $S_{*}$, the strict half-space

$$
(q(y)-q(x))\cdot t>0
$$

contains $b$. There are finitely many conditions. Their intersection contains a box about $b$, so one can choose a rational vector $t\in\mathbb{Q}^{l}$ inside by approximating its coordinates. Let $L$ be a positive common denominator of all $q(x)\cdot t$ for $x\in S_{*}$. Define $\pi(x)=Lq(x)\cdot t$ on the span. It preserves all rational linear identities, including the expressions for energies and gaps. It is injective on $S_{*}$ and preserves positivity there. Hence the same indices contribute to each relabelled atom with the same masses, and no two different keys in the comparison have merged. Injectivity on the union gives the reverse implication.

□

The map need not be injective on the whole span. It is chosen for two hypothetical sources, even when they have different primes. The observer never has to find this map or a basis of hidden rates.

**Corollary 3.2 (A grid from the reported sites).**

Let $S=\{0\}\cup\operatorname{supp}\nu$. There exists a strictly increasing map $y:S\to\mathbb{Z}$ fixing zero and satisfying $y_{x}+y_{z}=y_{w}$ whenever $x+z=w$ in $S$. Any such map carries every compatible energy multiset, translated to minimum zero, to a multiset whose law is $y_{*}\nu$. For the group model this is exactly the model with increments $y_{c_{p}}$.

*Proof.*

Impose the stated equations and strict inequalities on variables $y_{s}$. The actual sites are one real solution. The equality space has a rational basis by elimination. Approximate the coordinates in this basis by rationals closely enough to retain each strict inequality and clear denominators. Alternatively enumerate integer vectors in expanding boxes until the finite tests succeed.

Every positive energy occurs as a gap against zero. For two energy values $x,w$, the triple $x+(w-x)=w$ therefore occurs in $S$, even when the difference is zero. Each ordered pair moves to the required difference with its weight unchanged. In the group model every partial sum formed by adding the increments up to the specified levels is itself an energy. Following these additions proves the last assertion.

□

The grid can have a very large numerical span. We use it to establish identifiability. The efficient inverse will need only short paths inside $S$.

### 3.2 The polynomial and its zeros

After this comparison write $u_{p}=\pi(c_{p})>0$. Let $P$ count projected energies and let $H$ record their gap probabilities. In the integer comparison we use $\nu$ for the projected law and $D$ for its largest gap. In particular $D$ is now a degree, while the mass at that gap is unchanged. We have

$$
P(X)=\sum_{\chi}X^{\pi(E(\chi))}=\prod_{p|n}M_{p}(X^{u_{p}}),\qquad H(X)=\sum_{s\in\operatorname{supp}\nu}\nu(\{s\})X^{s}.\tag{8}
$$

The first identity uses the independent primary choices even when several tuples produce the same monomial. In particular $P(0)=1$, $P(1)=n$, and $D=\deg P=\sum_{p}a_{p}u_{p}$ is the largest positive exponent of the Laurent polynomial $H$.

**Lemma 3.3 (Location of zeros).**

All zeros of $P$ are in $|X|\le1$. In the model ([1](/research/heat-ratio-law/section-1#eq-1)) its only possible zeros on $|X|=1$ are the zeros of $1+X^{u_{2}}$ when $G_{2}\simeq C_{2}$. These zeros are simple.

*Proof.*

If $|z|>1$, Lemma [2.1](/research/heat-ratio-law/section-2#lemma-2.1) gives

$$
\left\vert \sum_{j<a}m_{j}z^{j}\right\vert \le\sum_{j<a}m_{j}|z|^{j}<m_{a}|z|^{a}.
$$

For a zero on the unit circle the leading coefficient must equal the preceding sum and every term of the latter sum must have the same argument. Indeed equality in the triangle inequality forces this by expanding the square of the modulus. If $a\ge2$, the constant and linear terms force $z=1$, where $M_{p}$ is positive. For $a=1$ equality requires $p^{d}-1=1$, hence $G_{p}=C_{2}$. Apply these facts at $z=X^{u_{p}}$. There is at most one such primary component and $1+X^{u_{2}}$ has nonzero derivative at every root.

□

The dominant coefficient inequality applies to the separate polynomials. The product need not have it. For the opening example the product has leading coefficient 2 and the other coefficients sum to 4.

Counting all ordered pairs, including the diagonal, gives

$$
P(X)P(X^{-1})=n+n(n-1)H(X).\tag{9}
$$

The added $n$ is a constant polynomial. All ties of distinct indices already occur in $H$. On the unit circle $H(z)$ is real by symmetry and $H(z)\le1$ by the triangle inequality. With $F=P/n$ and $h=\nu(\{D\})$ we get

$$
|F(z)|^{2}=H(z)+\dfrac{1-H(z)}{n}=\dfrac{1}{n}+\biggl( 1-\dfrac{1}{n}\biggr) H(z),\quad |z|=1,\tag{10}
$$

$$
[X^{D}]F=h(n-1).\tag{11}
$$

Here $[X^{D}]$ extracts a coefficient. For ([11](/research/heat-ratio-law/section-3#eq-11)) each top character pairs with the unique bottom character in precisely one order for the positive extreme. Equivalently compare the coefficient of $X^{D}$ in ([9](/research/heat-ratio-law/section-3#eq-9)) using $P(0)=1$.

### 3.3 A boundary comparison including equality

We record the elementary analytic step in a form allowing repeated zeros at the same point, even though the boundary zeros in Lemma [3.3](/research/heat-ratio-law/section-3#lemma-3.3) are simple.

**Lemma 3.4 (Comparison at infinity).**

Let $F_{1},F_{2}$ be complex polynomials of the same degree $D$. Suppose $F_{1}$ has no zero outside the closed unit disk and $|F_{2}|\le|F_{1}|$ on its boundary. For leading coefficients $b_{1},b_{2}$ we have $|b_{2}|\le|b_{1}|$. Equality implies $F_{2}=(b_{2}/b_{1})F_{1}$.

*Proof.*

Set $U_{i}(w)=w^{D}F_{i}(1/w)$, completing the polynomials by $U_{i}(0)=b_{i}$. The denominator of $\Phi=U_{2}/U_{1}$ has no zero in $|w|<1$. In these coordinates $\Phi(0)=b_{2}/b_{1}$ is the value of $F_{2}/F_{1}$ at infinity.

At each boundary zero $\zeta$ of $U_{1}$ write $U_{i}(w)=(w-\zeta)^{k_{i}}B_{i}(w)$, $B_{i}(\zeta)\neq0$, allowing $k_{2}=0$. The inequality holds for the $U_{i}$ on the circle. If $k_{2}<k_{1}$, division by $|w-\zeta|^{k_{2}}$ and passage to $\zeta$ along the circle would give $|B_{2}(\zeta)|\le0$. Thus $k_{2}\ge k_{1}$. Cancel these powers at every boundary zero, using the total multiplicity at that point. The quotient is continuous on the closed disk and the bound $|\Phi|\le1$ on the circle extends to the cancelled points by continuity.

For completeness the reduced denominator is a nonzero constant times a product of $1-w/\alpha$ with $|\alpha|>1$, by factorization over $\mathbb{C}$. Each reciprocal has a geometric series converging absolutely and uniformly on $|w|\le1$, since its terms are bounded by $|\alpha|^{-k}$. Finite products and multiplication by the numerator preserve these properties. Integration term by term kills every positive power of $w$, giving

$$
\Phi(0)=\dfrac{1}{2\pi}\int_{0}^{2\pi}\Phi(e^{it})\mathrm{d}t.
$$

This proves the bound. If $\eta=\Phi(0)$ has modulus one, the continuous nonnegative function $1-\Re(\overline{\eta}\Phi)$ on the circle has mean zero. It vanishes everywhere, so $\Phi=\eta$ there by $|\Phi|\le1$. The polynomial $U_{2}-\eta U_{1}$ has infinitely many zeros and is identically zero. Reversal gives the assertion.

□

### 3.4 Restoring the missing pairs

**Theorem 3.5 (Restoration of the diagonal).**

Equal laws in ([2](/research/heat-ratio-law/section-1#eq-2)) imply equal cardinalities and equal energy multisets with their zero fixed at the stationary mode.

*Proof.*

Use Lemma [3.1](/research/heat-ratio-law/section-3#lemma-3.1). The two integer models have common $H,D,h$. Indeed each ordered pair is pushed forward with its probability unchanged. On each side the largest positive exponent of this common $H$ is the degree of the energy polynomial, by pairing a maximum with the minimum. The diagonal correction changes only the constant term. Thus both degrees equal $D$. Order them so that $n_{2}\ge n_{1}$. By ([10](/research/heat-ratio-law/section-3#eq-10)),

$$
|F_{1}(z)|^{2}-|F_{2}(z)|^{2}=(1-H(z))(1/n_{1}-1/n_{2})\ge0\qquad (|z|=1).
$$

Lemma [3.3](/research/heat-ratio-law/section-3#lemma-3.3) permits the use of Lemma [3.4](/research/heat-ratio-law/section-3#lemma-3.4). Since $h>0$, ([11](/research/heat-ratio-law/section-3#eq-11)) gives

$$
1\ge\dfrac{h(n_{2}-1)}{h(n_{1}-1)}\ge1.
$$

Consequently $n_{1}=n_{2}$. Equality in the comparison gives $F_{2}=F_{1}$, also fixed by $F_{i}(1)=1$. Multiplication by the common order recovers equality of $P_{1},P_{2}$. Their coefficients are the projected energy multiplicities. The same specialization is injective on both energy lists taken together, giving equality in the original units.

□

**Proposition 3.6 (Maximal size from one admissible grid).**

Consider arbitrary finite multisets of real energies with at least two levels and a simple minimum, translated to minimum zero. Use the same nonself experiment. Suppose that for one realization of a given law some grid of Corollary [3.2](/research/heat-ratio-law/section-3#corollary-3.2) puts all zeros of its forward count polynomial in the closed unit disk. It has the largest cardinality of *all* such simple-minimum realizations and is unique at that cardinality. In particular the law identifies a realization within the class admitting such a grid.

*Proof.*

Take this realization as the first and any rival of at least its size as the second. Use the first grid on both. The identities ([9](/research/heat-ratio-law/section-3#eq-9))–([11](/research/heat-ratio-law/section-3#eq-11)) use only pair counting and the simple minimum. In Lemma [3.4](/research/heat-ratio-law/section-3#lemma-3.4) only $F_{1}$ needs a zero restriction. The proof of Theorem [3.5](/research/heat-ratio-law/section-3#theorem-3.5) therefore forces equality, and the common grid is injective. Two realizations admitting possibly different grids must each be maximal, proving the final assertion.

□

**Exactly three possible sizes.** For arbitrary profiles at $0,1,2$ the following counts illustrate the distinction between maximality and unrestricted uniqueness. The columns on the right count ordered distinct pairs at one sign.

| $(w_{0},w_{1},w_{2})$ | $n$ | 0 | $+1$ | $+2$ | $n(n-1)$ |
| --- | --- | --- | --- | --- | --- |
| $(1,4,1)$ | 6 | 12 | 8 | 1 | 30 |
| $(1,6,3)$ | 10 | 36 | 24 | 3 | 90 |
| $(1,7,7)$ | 15 | 84 | 56 | 7 | 210 |

All give $2/5,4/15,1/30$ at those sites, with the last two probabilities repeated at the negatives. These exhaust the simple-minimum possibilities. Every energy belongs to $\{0,1,2\}$, so write the profile as $(1,A,B)$, allowing a missing middle. Then $B=n(n-1)/30$, $A=n-1-B$ and $A(1+B)=4n(n-1)/15$. Cancelling $n-1$ and expanding gives $(n-6)(n-10)(n-15)=0$. The roots of $1+7X+7X^{2}$ are $(-7\pm\sqrt{21})/14$, both inside the disk. None of the three is a group model. Each order has two distinct prime factors of exponent one. Their positive increments must both be one to give maximum two on this support. The corresponding top counts would be $2,4,8$, respectively.

### 3.5 An equation for the missing order

For a function on the circle write $\langle f\rangle=(2\pi)^{-1}\int_{0}^{2\pi}f(e^{it})\mathrm{d}t$. For a nonzero polynomial $A$ with leading coefficient $b$, write $\mathcal{M}(A)=|b|\prod_{\alpha}\max(1,|\alpha|)$ for its Mahler measure, with all roots repeated according to multiplicity.

**Lemma 3.7 (Logarithmic mean).**

The logarithm of $|A|$ is integrable on the circle and $\langle\log|A|\rangle=\log\mathcal{M}(A)$.

*Proof.*

This polynomial case of Jensen’s formula [[17](/research/heat-ratio-law/references#ref-17)] follows factor by factor. For $|\alpha|<1$, average the real part of $-\sum_{k\ge1}\alpha^{k}e^{-ikt}/k$, uniformly convergent with mean zero. This is $\log|e^{it}-\alpha|$. For $|\alpha|>1$ factor out $|\alpha|$ and apply the same series to the remaining term. At a boundary root a translation gives $\log(2|\sin(t/2)|)$, integrable since near each zero it differs from a translated $\log|t|$ by a bounded function. If $I=\int_{0}^{\pi/2}\log\sin u\mathrm{d}u$, reflection replaces sine by cosine. Adding the two integrals and using double angle gives $2I=I-(\pi/2)\log2$. Thus the boundary contribution also has mean zero. Summing includes all multiplicities.

□

**Corollary 3.8 (Scalar order equation).**

On a grid satisfying the disk hypothesis of Proposition [3.6](/research/heat-ratio-law/section-3#proposition-3.6) for the source, $n$ is the unique real $m>1$ satisfying both conditions

$$
T_{m}=H+(1-H)/m\ge0\quad \text{\textit{ on the circle}},\qquad \tfrac{1}{2}\langle\log T_{m}\rangle=\log\bigl( h(m-1)\bigr) .\tag{12}
$$

Every grid of Corollary [3.2](/research/heat-ratio-law/section-3#corollary-3.2) works for group data. With replacement and corresponding transform $H_{\operatorname{iid}}$ and one-sided extreme mass $h_{\operatorname{iid}}$, the formula on such a grid is $n= \exp(\tfrac{1}{2}\langle\log H_{\operatorname{iid}}\rangle)/h_{\operatorname{iid}}$.

*Proof.*

By ([10](/research/heat-ratio-law/section-3#eq-10)), $T_{n}=|F|^{2}$. All roots lie in the closed disk, so Lemma [3.7](/research/heat-ratio-law/section-3#lemma-3.7) leaves only the log of the leading coefficient ([11](/research/heat-ratio-law/section-3#eq-11)). On the admissible domain $T_{m}(1)=1$, so $X^{D}T_{m}$ is a nonzero polynomial and the mean exists even at boundary zeros. As $H\le1$, the left side is nonincreasing and the right side strictly increasing. If $\min H<0$ this domain ends at $1-1/\min H$, inclusively. Otherwise it includes every $m>1$. The group claim follows from the product and Lemma [3.3](/research/heat-ratio-law/section-3#lemma-3.3). With replacement $H_{\operatorname{iid}}=|F|^{2}$ and the leading coefficient of $F$ is $h_{\operatorname{iid}}n$.

□

The scalar test alone does not certify membership. For instance masses $2/5$ at each of $\pm1$ and $1/5$ at zero pass at $m=5/2$, since $T_{m}=|(2+3X)/5|^{2}$ on the circle. An integer test with certified error margins is given in Appendix [A](/research/heat-ratio-law/appendix-a).

For $C_{2}$ at unit increment one has $H(e^{it})=\cos t$ and $P=1+X$. The nonself transform can even be negative. The example of a symmetric two-point log ratio in Cacoullos and Papadatos [[18](/research/heat-ratio-law/references#ref-18), Section 3] exhibits this obstruction to independent sampling. Restoring the diagonal turns the transform here into $(1+\cos t)/2$, which vanishes at $t=\pi$.

**Corollary 3.9 (Two variants).**

For the with-replacement law the order and energy multiset are also determined. For either sampling convention the multiset conclusion, including its cardinality, still holds if each $jc_{p}$ is replaced by a strictly increasing list $0=t_{p,0}<\cdots<t_{p,a_{p}}$, with energies added across primes.

*Proof.*

For independent pairs the normalized polynomials already have equal boundary moduli and equal degrees, since the top gap still occurs. Apply Lemma [3.4](/research/heat-ratio-law/section-3#lemma-3.4) in both directions. The proportionality constant is one by evaluation at one, and $F(0)=1/n$. For the schedule variant include all the $t_{p,j}$ in the common finite comparison. After projection each local factor is $\sum_{j}m_{j}X^{\pi(t_{p,j})}$. Its top exponent is strictly larger than all earlier exponents, so the strict exterior estimate in Lemma [3.3](/research/heat-ratio-law/section-3#lemma-3.3) still holds. This is the only zero restriction used by the comparison. The unique bottom and the pair counts are unchanged, so both arguments apply.

□

The sampling convention must be known. At unit increment the independent law of $C_{2}$ and the nonself law of $C_{2}^{2}$ both give $1/4$ at each of $\pm1$ and $1/2$ at zero. We return to constant increments and nonself pairs. The next step uses equal spacing within each prime.

## 4 Irreducibility before substitution

[Web edition](/research/heat-ratio-law/section-4) · PDF pp. 12–14

We now know the total polynomial in any fixed comparison. To recover its primary constituents we first consider a single prime in the variable that counts levels. Write $M=M_{p}$, with $a,d,d_{j},m_{j}$ as in Section [2](/research/heat-ratio-law/section-2). Its reciprocal

$$
R(X)=X^{a}M(1/X)=X^{a}+m_{1}X^{a-1}+\cdots+m_{a}
$$

is monic. This time we need a disk centered at 1. Control of $|X|$ alone would not force the modulus of a factor evaluated at 1 to exceed one. The estimate is controlled by the number of summands of largest order, even if the other summands have very different lengths.

**Lemma 4.1 (The shifted disk).**

For $s=p^{r_{a}}$ every zero $\beta$ of $R$ satisfies

$$
|1-\beta|>s-1.
$$

More generally this exclusion holds for every real $s>1$ and $f(X)=\sum_{k=0}^{a}(q_{k}-q_{k+1})X^{k}$ with $q_{0}=1,\ q_{a+1}=0,\ q_{a}>0$ and $q_{k+1}\le q_{k}/s$ for $0\le k<a$.

*Proof.*

For the primary case take $q_{k}=p^{d_{a-k}-d}$ for $0\le k\le a$. These are the cumulative proportions in reverse order. Then $f=R/p^{d}$, and $q_{k+1}/q_{k}=p^{-r_{a-k}}\le1/s$ by the nonincreasing ranks. In the general case all $q_{0},\ldots,q_{a}$ are positive by backward induction. Telescoping gives

$$
f(X)=1+(X-1)L(X),\qquad L(X)=\sum_{k=1}^{a}q_{k}X^{k-1}.\tag{13}
$$

Set $b_{k}=s^{k}q_{k}$ through $k=a+1$ and $g(Y)=\sum_{k=0}^{a}(b_{k}-b_{k+1})Y^{k}$. Its coefficients are nonnegative with sum one and total $b_{1}>0$ in positive degrees. Since $g(X/s)=1-(s-X)L(X)$, we obtain

$$
(s-X)f(X)=(s-1)-(X-1)g(X/s).\tag{14}
$$

In the closed disk $|X-1|\le s-1$, equality in $|X|\le1+|X-1|\le s$ is possible only at $X=s$. Elsewhere $|g(X/s)|\le g(|X|/s)<1$, so the right side cannot vanish. At the excluded evaluation point $f(s)>0$ directly.

□

When $a=1$, $R=X+p^{d}-1$ and the distance is $s=p^{d}$. In particular $-1$ for $C_{2}$ lies on the unit circle about zero but is at distance two from one. The radius $s-1$ is one when $s=2$. Only this weaker exclusion is needed for irreducibility.

**Proposition 4.2 (Size of the exclusion disk).**

For a primary shell with $s=p^{r_{a}}$ and $\rho=|\beta-1|$ at a zero of $R$, we have $\rho|\beta|\ge s(s-1)$. For $a\ge2$ this implies

$$
\rho\sqrt{1+\rho^{2}+2\rho\cos(\pi/a)}\ge s(s-1).
$$

For fixed $p$ and terminal rank $r$, with $a$ unrestricted, the infimum of $\rho$ is $p^{r}-1$.

*Proof.*

Here $b_{1}=1$, so $g$ has no constant term. If $|\beta|<s$, use $|g(\beta/s)|\le|\beta|/s$ in ([14](/research/heat-ratio-law/section-4#eq-14)). Otherwise the disk bound already gives the product inequality. All coefficients of $f(1+T)$ are positive. For $|\arg T|<\pi/a$ the monomials at $T\neq0$ lie in an open half-plane through the origin after a rotation, so cannot sum to zero. Thus $|\arg(\beta-1)|\ge\pi/a$ on the principal branch, giving the displayed inequality. Its left side increases in $\rho>0$ and falls strictly short at $s-1$.

To approach the radius let $G_{p}=C_{p^{a}}^{r}$. Then $s=p^{r}$ and $g(Y)=Y^{a}$. Substitute $X=s\exp(w/a)$ in ([14](/research/heat-ratio-law/section-4#eq-14)). The equation for the right side to vanish becomes

$$
(se^{w/a}-1)e^{w}-(s-1)=0.
$$

The left side converges uniformly on compact sets to $(s-1)(e^{w}-1)$. On the circle of radius $1/2$ about $2\pi i$ the limit has positive minimum modulus, with exactly one simple zero inside. For large $a$ the uniform error is smaller than that minimum. Rouché’s theorem gives a zero $w_{a}$ inside. It cannot correspond to $X=s$, which would require $w_{a}\in2\pi ia\mathbb{Z}$. Consequently $s\exp(w_{a}/a)$ is a zero of $R$, tending to $s$ since $w_{a}$ stays bounded.

□

**Proposition 4.3 (Local irreducibility).**

Both $R$ and the unstretched shell polynomial $M$ are irreducible over $\mathbb{Q}$.

*Proof.*

Reduction modulo $p$ gives

$$
R(X)\equiv X^{a-1}(X-1)\quad (\text{mod }p).\tag{15}
$$

Indeed $m_{1}=p^{d_{1}}-1$ and every $m_{j}$ for $j\ge2$ is divisible by $p$. In particular 1 is a simple root of the reduction, also for $a=1$ or $p=2$.

Recall Gauss’s lemma in the form we need. An integral polynomial is primitive if its coefficients have gcd one. A product of primitive polynomials is primitive, since reduction modulo any prime gives a product of nonzero polynomials over a field. Clearing denominators and removing contents in a rational factorization of a primitive integral polynomial therefore leaves primitive integral factors and a scalar $\pm1$. Indeed the reduced scalar’s denominator divides all coefficients of the primitive product and its numerator then divides all coefficients of the original. In particular factors of a monic polynomial may be taken monic integral.

If $R=AB$ with both factors monic integral of positive degree, Lemma [4.1](/research/heat-ratio-law/section-4#lemma-4.1) gives

$$
|A(1)|=\prod_{\beta:A(\beta)=0}|1-\beta|>1,\qquad |B(1)|>1,
$$

counting roots with multiplicity. The product $A(1)B(1)=p^{d}$ then forces $p$ to divide both values. Both reductions vanish at one, contradicting ([15](/research/heat-ratio-law/section-4#eq-15)). This proves the claim for $R$. Since $M(0)=1$, every factor in a factorization of $M$ has nonzero constant term and taking reciprocals preserves degrees and products. Such a factorization would give one of $R$.

□

Murty’s criterion [[19](/research/heat-ratio-law/references#ref-19)] uses a prime value at a sufficiently large integer. Girstmair [[20](/research/heat-ratio-law/references#ref-20)] allows an absolute value $bp$ with $p$ prime and $p\nmid b$, adjusting the size condition to the cofactor $b$. Here the evaluation point is fixed at one and the value can be a higher prime power. The inference from the disk bound has a precise precedent. For $f(T)=R(1+T)$, we have $f(0)=p^{d}$, $f'(0)$ $\equiv1\text{ mod }p$ by ([15](/research/heat-ratio-law/section-4#eq-15)), and all zeros satisfy $|T|>1$. This is the $j=1$, radius-one case of Singh and Kumar [[21](/research/heat-ratio-law/references#ref-21), Theorem 1 in the preprint]. In their notation $k=d$, so $\gcd(k,j)=1$, and the only coefficient preceding index $j$ is divisible by $p^{k}$. Compare also the prime-power evaluation method of Bonciocat, Bonciocat and Zaharescu [[22](/research/heat-ratio-law/references#ref-22), Lemma 2.1], whose annulus condition is different. The shell estimate in Lemma [4.1](/research/heat-ratio-law/section-4#lemma-4.1) supplies the root hypothesis here.

## 5 Separating the primes after substitution

[Web edition](/research/heat-ratio-law/section-5) · PDF pp. 14–17

Capelli’s composition criterion relates the factorization of $R(X^{u})$ for monic irreducible $R$ to that of $X^{u}-\beta$ over $\mathbb{Q}(\beta)$, where $R(\beta)=0$ [[23](/research/heat-ratio-law/references#ref-23), Proposition 3.1]. Our task is to compare two substitutions even when neither preserves irreducibility. Already for $C_{5}$ at integer increment 4 the local contribution splits over $\mathbb{Z}$,

$$
1+4X^{4}=(1-2X+2X^{2})(1+2X+2X^{2}).\tag{16}
$$

At one the first factor has value 1 and the second has value 5. The second factor identifies the prime. The first illustrates the danger of trying to assign every factor this way.

### 5.1 A common factor for each prime

**Lemma 5.1 (Evaluation at one).**

Suppose the same energy polynomial has two presentations

$$
P(X)=\prod_{p|n}M_{p}(X^{u_{p}})=\prod_{p|n}N_{p}(X^{u_{p}'})\tag{17}
$$

by primary shells and positive integer increments. For every $p\mid n$, the two displayed contributions at $p$ share a nonconstant primitive irreducible factor in $\mathbb{Z}[X]$.

*Proof.*

Even if the indexing sets were initially unknown, evaluation at one in either presentation gives $P(1)=n$. Each local value is its primary order, so unique factorization in $\mathbb{Z}$ gives the same primes and the same sizes on both sides. Factor $P$ over $\mathbb{Q}[X]$ by induction on degree, using the content argument of Proposition [4.3](/research/heat-ratio-law/section-4#proposition-4.3) to choose primitive integral factors. Since $P(0)=1$ there is no nonunit content. At least one factor $A$ has $p\mid A(1)$, because $P(1)=n$. In $\mathbb{Q}[X]$ an irreducible dividing a product divides some factor, by the Euclidean algorithm and Bézout’s identity. Apply this on each side of ([17](/research/heat-ratio-law/section-5#eq-17)). Divisibility of a primitive integral factor into a primitive integral polynomial holds integrally by the same content argument. Thus $A(1)$ divides the corresponding primary value $q^{v_{q}(n)}$. It is nonzero, and $p\mid A(1)$ forces $q=p$ on each side.

□

### 5.2 How to compare powered conjugates

Let $R$ be a monic irreducible integral polynomial of degree $a$ satisfying ([15](/research/heat-ratio-law/section-4#eq-15)) and let $\beta_{1},\ldots,\beta_{a}$ be its complex roots. For an integer $v\ge1$ write

$$
R_{[v]}(Y)=\prod_{i=1}^{a}(Y-\beta_{i}^{v}).
$$

We keep every index in this product. The argument makes no assumption that distinct roots have distinct powers.

**Lemma 5.2 (Powers and reduction).**

For every $v\ge1$, $R_{[v]}$ is integral with reduction $Y^{a-1}(Y-1)$ modulo $p$. It is the minimal polynomial of $\beta_{i}^{v}$ over $\mathbb{Q}$ for every $i$. In particular this power has degree $a$.

*Proof.*

Let $C$ be the matrix of multiplication by $X$ on $\mathbb{Z}[X]/(R)$ in the ordered basis $1,X,\ldots,X^{a-1}$, using columns. Division by the monic $R$ gives integral entries. Over $\mathbb{C}$, evaluation at the $a$ roots is an isomorphism to $\mathbb{C}^{a}$. The roots are distinct because the nonzero derivative of $R$ has smaller degree and is coprime to $R$ in characteristic zero. A polynomial of degree below $a$ vanishing at all the roots is zero, proving injectivity and hence bijectivity. Evaluation diagonalizes $C$, with entries $\beta_{i}$. Therefore

$$
R_{[v]}(Y)=\det(YI-C^{v})\in\mathbb{Z}[Y].\tag{18}
$$

This determinant is also the resultant $\operatorname{Res}_{X}(R(X),Y-X^{v})$ by the product formula with monic first polynomial. Modulo $p$, the relation is $X^{a}=X^{a-1}$. The first $a-1$ basis vectors shift to their successors and the last maps to itself. Thus the reduced matrix is lower triangular with $a-1$ zeros and one 1 on its diagonal. The same holds for every positive power, including multiples of $p$. Reduction commutes with the matrix operations and determinant, proving the formula, also when $a=1$.

Let $B$ be the monic minimal polynomial of $\beta_{1}^{v}$. As $R\mid B(X^{v})$, every $\beta_{i}^{v}$ is a root of $B$. Each irreducible factor of $R_{[v]}$ over $\mathbb{Q}$ therefore shares a root with $B$, so $R_{[v]}=B^{j}$ for some $j\ge1$. The monic factor $B$ is integral by Gauss’s lemma. On reduction every root multiplicity of the power is divisible by $j$, even when $p\mid j$. The simple root at one forces $j=1$.

□

More generally the same determinant with $f(C)$ for $f\in\mathbb{Z}[X]$ has reduction ($Y- f(0))^{a-1}(Y-f(1)$). The same minimal-polynomial argument preserves degree whenever $f(0)$ $\not\equiv f(1)$ (mod $p$). For the reciprocal $R=X^{2}+X+2$ of the $C_{4}$ shell, $f=X^{2}+X$ fails this separation modulo two and $f(\beta)=-2$ has degree one. Compare Dubickas [[24](/research/heat-ratio-law/references#ref-24)] on powers and root-of-unity quotients of conjugates.

**Proposition 5.3 (Rigidity of a shared root).**

Let $M,N$ be shell polynomials of primary groups of the same order $p^{d}$, of degrees $a,b$, respectively. Suppose $M(X^{u})$ and $N(X^{v})$, for positive integers $u,v$, share a complex root. Then $M=N$. Moreover $u=v$ unless $p^{d}=2$.

*Proof.*

Call the common root $z$. Both constant terms are 1, so $z\neq0$. Let $R,R'$ be the monic reciprocals of $M,N$. By Proposition [4.3](/research/heat-ratio-law/section-4#proposition-4.3) these are the minimal polynomials of

$$
\beta=z^{-u},\qquad \gamma=z^{-v},\qquad \beta^{v}=\gamma^{u}.\tag{19}
$$

*First compare degrees.* Lemma [5.2](/research/heat-ratio-law/section-5#lemma-5.2) makes both powered polynomials the monic minimal polynomial of the same number in ([19](/research/heat-ratio-law/section-5#eq-19)). It follows that

$$
R_{[v]}=(R')_{[u]},\qquad a=b.\tag{20}
$$

The multiplicities in the determinant are crucial here. Selecting only the distinct powers before reduction would lose the argument. *Next compare the final shells.* Write $d_{j}'$ for the cumulative exponents of $N$. Set $r=d-d_{a-1}$ and $s=d-d_{b-1}'$ for the respective last ranks. The absolute products of the conjugates of $\beta$ and $\gamma$ are the constant terms of $R,R'$, namely

$$
L_{r}=p^{d-r}(p^{r}-1)=p^{d}-p^{d-r},\qquad L_{s}=p^{d}-p^{d-s}.\tag{21}
$$

Taking absolute constant terms of the equal powered polynomials in ([20](/research/heat-ratio-law/section-5#eq-20)) yields

$$
L_{r}^{v}=L_{s}^{u},\qquad v(d-r)=u(d-s).\tag{22}
$$

For the second equality use $p\nmid p^{r}-1$ and $p\nmid p^{s}-1$. If $r=s=d$, the two last ranks agree already. If exactly one equals $d$, one side of the valuation equality is zero and the other is positive. If $r,s<d$, suppose for instance $r>s$. Then $v>u$ by the second equality, whereas $L_{r}>L_{s}\ge1$ by ([21](/research/heat-ratio-law/section-5#eq-21)). This contradicts the first equality. Interchanging the two groups rules out $s>r$. Thus $r=s$ in every possible case. *Finally identify the increment.* If $L_{r}>1$, the first equality of ([22](/research/heat-ratio-law/section-5#eq-22)) forces $u=v$. Then $\beta=\gamma$, hence $R=R'$ by uniqueness of the monic minimal polynomial, and $M=N$. If $L_{r}=1$, both factors in $p^{d-r}(p^{r}-1)$ equal one. This gives $p=2$ and $d=r=1$. Both groups then have $M=N=1+X$. The common root alone need not determine the increment in this case.

□

**Corollary 5.4 (Coprimality under stretching).**

Different shells at fixed primary order are strongly coprime. For the same shell at primary order greater than two, distinct positive stretches are coprime as well. At order two, for $g=\gcd(u,v)$ and $u,v>0$,

$$
\gcd(1+X^{u},1+X^{v})=\begin{cases} 1+X^{g} & u/g,\ v/g\text{\textit{ both odd}}, \\ 1 & \text{\textit{otherwise}}. \end{cases}
$$

*Proof.*

Coprimality for all positive stretches, as in [[25](/research/heat-ratio-law/references#ref-25)], follows from Proposition [5.3](/research/heat-ratio-law/section-5#proposition-5.3). It extends to nonzero integer stretches in the Laurent ring. Two negative signs are handled by inversion. Opposite signs would require a root both strictly inside and strictly outside the circle by Lemma [3.3](/research/heat-ratio-law/section-3#lemma-3.3) for primary size greater than two. At size two only one shell exists. If $z^{u}=z^{v}=-1$, raising to the opposite reduced exponents forces these exponents to have the same parity, hence both are odd. Bézout gives $z^{g}=-1$, and conversely every such root works. The roots are simple.

□

Powering a root and substituting a power are different operations, as ([16](/research/heat-ratio-law/section-5#eq-16)) shows. The fixed order matters too. For $C_{3}$ and $C_{3}^{2}$ one has $1+8X^{3}=(1+2X)(1-2X+4X^{2})$. The prime alone cannot identify the order of a local contribution by a shared factor.

### 5.3 Completion of the classification

*Proof of Theorem [1.1](/research/heat-ratio-law/section-1#theorem-1.1).*

Suppose the laws agree. Use one simultaneous specialization as in Lemma [3.1](/research/heat-ratio-law/section-3#lemma-3.1). By Theorem [3.5](/research/heat-ratio-law/section-3#theorem-3.5) the orders agree and the projected polynomials coincide. This gives ([17](/research/heat-ratio-law/section-5#eq-17)) with the same primary sizes $p^{v_{p}(n)}$. For each prime take the common factor of Lemma [5.1](/research/heat-ratio-law/section-5#lemma-5.1) and any one of its complex roots. Proposition [5.3](/research/heat-ratio-law/section-5#proposition-5.3) identifies both the shell polynomial and its increment at every primary size greater than two.

There is at most one remaining component, of order two. Cancel the identical factors already determined in the integral domain $\mathbb{Z}[X]$. If this component is present the residual equality is $1+X^{u_{2}}=1+X^{u_{2}'}$, so $u_{2}=u_{2}'$ by degree. This also handles $n=2$ with an empty product of cancelled factors.

For each recovered $M_{p}$, take cumulative sums and set

$$
d_{j}=\log_{p}\left( \sum_{i=0}^{j}m_{i}\right) ,\qquad b_{p,j}=(d_{j}-d_{j-1})-(d_{j+1}-d_{j}),\quad 1\le j\le a,\tag{23}
$$

with $d_{0}=0$ and $d_{a+1}=d_{a}$. By ([5](/research/heat-ratio-law/section-2#eq-5)), $b_{p,j}$ counts the summands of order exactly $p^{j}$. Thus

$$
G\simeq\bigoplus_{p|n}\bigoplus_{j=1}^{a_{p}}C_{p^{j}}^{b_{p,j}}.
$$

For each prime the two original increments have equal projections. Both were included in the finite set of Lemma [3.1](/research/heat-ratio-law/section-3#lemma-3.1), so they are equal as real numbers. Conversely an isomorphism pulls characters back bijectively, preserving orders and distinct indices. Equal prime-labelled increments then give the same energy at each corresponding character and the same law.

□

In the original units the exceptional case has a useful alternative. The exceptional component has order two precisely when 2 $\|n$ (that is, 2 $|n$ and 4 $\nmid n$). In that case the observed maximum $D$ gives

$$
c_{2}=D-\sum_{\substack{p|n \\ p\text{ odd}}}a_{p}c_{p}.\tag{24}
$$

For every even order the right side equals $a_{2}c_{2}$. It gives $c_{2}$ for any elementary two-primary component, but only the one of size two needs this extra step.

Generators and individual character labels remain unmarked. For independent draws at constant increments the same proof applies after Corollary [3.9](/research/heat-ratio-law/section-3#corollary-3.9).

## 6 Finite inversion and denominator arithmetic

[Web edition](/research/heat-ratio-law/section-6) · PDF pp. 17–20

A finite search needs no coordinates for the unknown rates. In the original units put $S_{+}=\operatorname{supp}\nu\cap(0,\infty)$, $D=\max S_{+}$ and $h=\nu(\{D\})$.

**Proposition 6.1 (Exact inverse and recognition).**

For every law in the model,

$$
2\le n\le\lfloor1/h\rfloor,\qquad c_{p}\in S_{+}\quad (p\mid n).\tag{25}
$$

Given a finite table of rational masses with exact comparisons of integer linear combinations of its real keys, the procedure below recovers the model of Theorem [1.1](/research/heat-ratio-law/section-1#theorem-1.1) or detects that none exists.

1. Reject negative weights. Combine equal keys and drop zero weights. Check total mass one, reflection symmetry and nonempty $S_{+}$. Reject on failure. Compute $D,h$ and the least common multiple $q$ of the reduced probability denominators.
2. For each integer $n$ in ([25](/research/heat-ratio-law/section-6#eq-25)) satisfying $q\mid n(n-1)$, find the prime powers $p^{d}$ exactly dividing $n$. For each, choose a partition of $d$ as in ([4](/research/heat-ratio-law/section-2#eq-4)). Enumerate all such tuples of choices.
3. For each type enumerate every function from its set of primes into $S_{+}$, allowing repeated values. Discard choices for which $\sum_{p}a_{p}c_{p}\neq D$. Compute the energy counts $w_{x}$ by multiplying the local shell counts for each tuple of levels and adding at equal energies.
4. At every gap $s$ compare the candidate probability
  
  $$
  \dfrac{\displaystyle \sum\limits_{y-x=s}w_{x}w_{y}-n\mathbf{1}_{\{s=0\}}}{n(n-1)}\tag{26}
  $$
  
  with the given mass, on the union of the two finite supports with zero extensions. Return the matching type and prime-labelled increments, or reject if there is no match.

*Proof.*

The maximum energy occurs at most $n-1$ times because the trivial character has energy zero and some energy is positive. Each maximum pairs with the unique minimum once in the positive direction, giving $h\le1/n$. The true denominator before reduction is $n(n-1)$ at every key. For each $p$ choose a character of order $p$ on one cyclic summand and trivial characters elsewhere. Pairing it second after **1** yields $c_{p}$, even if other pairs give the same gap. This proves ([25](/research/heat-ratio-law/section-6#eq-25)) and shows that the denominator and maximum tests preserve the true candidate.

Trial division and integer partitions suffice for the finite type list. Each assignment has finitely many levels and comparisons, and ([26](/research/heat-ratio-law/section-6#eq-26)) is exactly ([2](/research/heat-ratio-law/section-1#eq-2)). Hence the true model passes, every accepted model realizes the table, and Theorem [1.1](/research/heat-ratio-law/section-1#theorem-1.1) excludes inequivalent successes.

□

For an order with $k$ primes the assignment step alone may examine $|S_{+}|^{k}$ functions per type. This is a finiteness statement. Approximations alone need not permit exact equality tests. The procedure presumes that test, including for sums and differences. Only finitely many such comparisons are needed. No basis from Lemma [3.1](/research/heat-ratio-law/section-3#lemma-3.1) is required.

### 6.1 What the reduced denominators remember

Write $W=\sum_{x}w_{x}\delta_{x}$ for the energy counts, $\widetilde{W}$ for their reflection, $S=\operatorname{supp}\nu\cup\{0\}$ and $\nu(s)=\nu(\{s\})$. Use $q$ for the least common multiple of the reduced mass denominators.

**Lemma 6.2 (Common denominator).**

For any finite energy profile with integer counts, $w_{0}=1$, $w_{x}=0$ for $x<0$ and at least one positive level, let $g=\gcd_{x>0,w_{x}>0}w_{x}$. Then

$$
q=\dfrac{n(n-1)}{g},\qquad n\mid q,\qquad q/n\mid n-1,\qquad q_{\operatorname{iid}}=n^{2}.\tag{27}
$$

*Proof.*

For a positive gap $s$ the integer pair count is

$$
C_{s}=w_{s}+\sum_{x>0}w_{x}w_{x+s},
$$

with unoccupied levels assigned zero. All $C_{s}$ are multiples of $g$. Conversely their gcd divides $w_{s}$ at the largest energy and then, by descending induction, at every positive energy. Each such $s$ is an observed gap, and each $x+s$ on the right lies strictly higher. Thus the gcd is exactly $g$. It divides $n-1$ and hence the tie count $n(n-1)-2\sum_{s>0}C_{s}$. Negative gaps repeat positive counts. Reducing fractions with common denominator $N$ leaves least common denominator $N/\gcd(N,\operatorname{all}\text{ counts})$, by considering each prime. This gives the nonself formula. For independent pairs the positive counts are unchanged and their gcd is coprime to $n^{2}$, proving the last assertion.

□

A candidate $m$ must therefore divide $q$ with $q/m\mid m-1$. In particular it is a unitary divisor, meaning $\gcd(m,q/m)=1$. These filters can replace the weaker denominator test of Proposition [6.1](/research/heat-ratio-law/section-6#proposition-6.1). They need not select one order. For $C_{3}\oplus C_{5}$ at rates $1,2$ the counts at successive integers are $(1,2,4,8)$. For $C_{3}\oplus C_{7}$ at rates $1,1$ they are $(1,8,12)$. Their gcds away from zero are $2,4$. Both have $q=105$, while $h$ is $4/105$ and $3/105$, respectively.

**Corollary 6.3 (Incomparable orders).**

Call an order compatible if a group source realizes the given $q$. At fixed $q$, two distinct compatible group orders cannot divide one another. A compatible prime power is the only possible order. There is also at most one order if $q$ has at most two distinct prime divisors.

*Proof.*

Suppose $n$ and $ny$, $y>1$, are compatible, and write $q=nyj$. By ([27](/research/heat-ratio-law/section-6#eq-27)), $yj\mid n-1$ and $j\mid ny-1$. Thus $n,y$ are coprime and $j\mid y-1$. In the second group

$$
g_{ny}=(ny-1)/j\ge n+(n-1)/(y-1),\qquad g_{ny}>y^{2},
$$

where the second bound uses $n\ge yj+1$. Split its primaries into parts of orders $n,y$. At the smallest positive energy only one part at a time can be active. Its count is at most $n+y-2$, even if their two minima coincide. Combining this upper bound with the lower bounds gives $n\le y^{2}-3y+3$ and $n>y^{2}-y+2$, a contradiction.

Any two compatible orders share a prime. Otherwise the larger divides the complementary divisor for the smaller and hence divides the smaller minus one. Unitary divisibility forces the full power of each shared prime to agree. With either order a prime power, or at most two available primes, this forces comparability.

□

**Proposition 6.4 (Two arithmetic filters).**

For a group source write $d_{p}=v_{p}(n)$, $r_{p}=r_{p,a_{p}}$ and $\ell_{p}=\gcd_{1\le j\le a_{p}}r_{p,j}$. With *rad* denoting the product of distinct prime factors and $\operatorname{rad}(1)=1$,

$$
hn(n-1)=\prod_{p|n}p^{d_{p}-r_{p}}(p^{r_{p}}-1),\tag{28}
$$

$$
\operatorname{rad}(g)=\operatorname{rad}\Biggl( \gcd_{p|n}(p^{\ell_{p}}-1)\Biggr) .\tag{29}
$$

*Proof.*

Positivity forces every primary level to be maximal at $D=\sum_{p}a_{p}c_{p}$, even when increments coincide. By ([6](/research/heat-ratio-law/section-2#eq-6)) the number of choices at prime $p$ is $p^{d_{p}}-p^{d_{p}-r_{p}}$, since the terminal rank $r_{p}$ counts the summands of exponent index $a_{p}$. Multiply these counts and pair each top character second with the unique trivial character first. Division by $n(n-1)$ gives ([28](/research/heat-ratio-law/section-6#eq-28)). Take an observed grid as in Corollary [3.2](/research/heat-ratio-law/section-3#corollary-3.2). For a prime $l$, all coefficients of positive degree in $P$ vanish modulo $l$ precisely when every local polynomial reduces to 1. Indeed degrees add over a field and each constant term is 1. Stretching preserves this test. At prime $p$ the cumulative sums then give $p^{d_{p,j}}\equiv1\text{ mod }l$ for all $j$, and conversely. Their exponents have gcd $\ell_{p}$ by taking consecutive differences. The Euclidean algorithm on the exponents gives $\gcd_{j}(p^{d_{p,j}}-1)=p^{\ell_{p}}-1$, proving ([29](/research/heat-ratio-law/section-6#eq-29)).

□

**What the extreme mass determines.** Dividing the product in ([28](/research/heat-ratio-law/section-6#eq-28)) by $n$ gives the fraction $\theta$ of all characters at the top. Hence

$$
\theta=\prod_{p|n}(1-p^{-r_{p}}),\qquad n-1=\dfrac{\theta}{h},\qquad n=\dfrac{\theta}{h_{\operatorname{iid}}}.
$$

With replacement the same extreme pairs are counted among $n^{2}$ ordered pairs. Each formula uses only $+D$. An absolute-gap table doubles that mass. For $C_{2}$, $\theta=h=1/2$ and $h_{\operatorname{iid}}=1/4$. Computing $\theta$ this way requires the prime support and terminal ranks in addition to $h$.

The radicals matter. In the order-21 example the gcd of the local positive counts is 2, whereas the merged gcd is 4. The two formulas are optional tests when the trial types are known.

**Proposition 6.5 (Reading the two-primary increment).**

Set $b_{s}=q\nu(s)$ for $s>0$ and count the odd $b_{s}$. The order is even exactly when $q$ is even and there is precisely one such odd entry. In that case its key is $c_{2}$, and the two-primary order is $2^{v_{2}(q)}$.

*Proof.*

For even $n$, $g$ is odd. Modulo two each odd-primary count measure is $\delta_{0}$, and the two-primary one reduces to $\delta_{0}+\delta_{c_{2}}$ by ([6](/research/heat-ratio-law/section-2#eq-6)). Convolve with the reflection. The only odd positive count is at $c_{2}$, even when other terms merge there. Division by $g$ preserves this. Equation ([27](/research/heat-ratio-law/section-6#eq-27)) gives the assertion about $q$. For odd $n$ all positive energy weights are even. Put $a_{x}=w_{x}/g$ for $x>0$. Then $b_{s}=a_{s}+g\sum_{x>0}a_{x}a_{x+s}$, so the number of odd entries is congruent to $\sum_{s>0}a_{s}=(n-1)/g\equiv q$ mod 2. It cannot be one when $q$ is even.

□

### 6.2 A finite inverse by division

For a proposed order $n$ passing the arithmetic tests restore the integer count table

$$
T=n\delta_{0}+n(n-1)\nu.\tag{30}
$$

For a trial local shell $M=\sum_{j=0}^{a}m_{j}X^{j}$ and $c\in S_{+}$ write $U=\sum_{j=0}^{a}m_{j}\delta_{jc}$ and $L=U*\widetilde{U}$. Convolution adds keys and multiplies counts, summing at coincident keys. For true data $T=W*\widetilde{W}$ is the convolution of the local $L$’s.

**Proposition 6.6 (Local division at the true order).**

For $p^{d}\|n$, $p^{d}>2$, and the correct $n$, exactly one trial primary type of order $p^{d}$ and rate $c\in S_{+}$ admits $T=L*V$ with a finite nonnegative integral measure $V$ . This is the true pair. Testing each prime separately, resolving a remaining order two by ([24](/research/heat-ratio-law/section-5#eq-24)) and verifying the entire law gives a second finite inverse.

*Proof.*

Since $L(0)>0$, a quotient has support in $S$. Visit $s\in S$ in increasing order, starting with residual $T$. The mass at $s-ac$ must be $m_{a}V(s)$ after subtracting all earlier translates, since later ones start farther right. Divide by $m_{a}$ and subtract this multiple of the translate centered at $s$. Reject fractional or negative counts, a positive contribution at a missing key, or a nonzero final residual. This finds the only possible quotient. For the true local data it is the convolution of the remaining factors.

For uniqueness specialize all trial and true keys together, including the finitely many sums used in the identity, as in Lemma [3.1](/research/heat-ratio-law/section-3#lemma-3.1). The trial $M(X^{u})$ divides $P(X)P(X^{-1})$ over the Laurent ring. It has a primitive irreducible factor $A$ with $p\mid A(1)$. Its roots are nonzero and strictly inside the unit disk by Lemma [3.3](/research/heat-ratio-law/section-3#lemma-3.3) applied to the single component. The reciprocal side has no such root. Thus $A$ divides $P$, after clearing monomials. The argument of Lemma [5.1](/research/heat-ratio-law/section-5#lemma-5.1) forces $A$ into the true $p$-component. Its size is $p^{d}$, so Proposition [5.3](/research/heat-ratio-law/section-5#proposition-5.3) and injectivity on the rates identify the trial.

For each candidate order reject absent or multiple successes at a required prime. When $2\|n$, require the residual rate to be positive and observed. Apply ([26](/research/heat-ratio-law/section-6#eq-26)) at all keys, including any additional keys of the reconstructed law. At the true order all tests pass. At any order this last step certifies membership, and Theorem [1.1](/research/heat-ratio-law/section-1#theorem-1.1) guarantees uniqueness. Each loop is finite.

□

If $P_{d}$ denotes the number of partitions of $d$, the number of local trials per order is at most $|S_{+}|\sum_{p^{d}\|n}P_{d}$. This replaces a product of searches by a sum. Even that sum can be expensive.

## 7 Polynomial reconstruction from a sparse table

[Web edition](/research/heat-ratio-law/section-7) · PDF pp. 21–24

Consider $C_{2^{d}}$ at unit increment. The maximum gap is $d$ and the dense table has $O(d^{2})$ bits with ordinary integer coordinates. Testing every partition of $d$ costs at least $2^{\lfloor\sqrt{d}\rfloor-1}$ trials for $d\ge2$. Indeed choose any subset of $2,\ldots,\lfloor\sqrt{d}\rfloor$ and fill the remaining sum with ones. Every largest part passes the bound $d$. Even a loop to the numerical cap $\lfloor1/h\rfloor$ can be exponential in input length by ([33](/research/heat-ratio-law/section-8#eq-33)). We show how to avoid both loops.

### 7.1 Input and available operations

Use a finite list of pairs, with rationals represented by signed binary numerator and positive binary denominator, including delimiters, and specify the sampling convention. Let $L_{\operatorname{in}}$ count all these bits, including the convention. Write $t_{0}$ for the number of input rows. Reject ill-formed entries, negative weights and an unknown convention. Combine equal sites, remove zero weights, and, if the tie entry was declared implicit, supply it by subtraction from one. Reject conflicting explicit and implicit entries. Reject a negative remainder. Require total one, symmetry including the opposite site for every nonzero key, and at least one positive site. Put back a formal zero site if necessary. A zero mass can therefore occur only at zero. We write $S$ for this augmented set, $t=|S|$ and $s$ for the total input mass encoding length. Use $q$ from the given convention. For valid sources, every increment occurs as a key, so there is no distinction between a real and a rational solution to a rational-site instance.

In the oracle version the labels denote real numbers, with a distinguished zero available. Only signs and truth of $x+y=z$ on these labels are queried. Equality uses $x+0=y$, reflection uses $x+y=0$. Tabulate the relations after merging. Their consistency with the real keys is part of the oracle model. No general ordering of pairs of labels or oracle for new sums is assumed. Appendix [B](/research/heat-ratio-law/appendix-b) treats a different input in which the labels have no given numerical realization.

### 7.2 Polynomials on consecutive sites

For each $c\in S_{+}$, join $x$ to $x+c$ by a directed edge when both belong to $S$. Each vertex has at most one successor and one predecessor. Positivity of $c$ rules out directed cycles. Thus these are disjoint paths, called runs, including isolated vertices. For a run $I=(x,x+c,\ldots,x+bc)$ and table $A$ supported in $S$, set

$$
A_{I}(Y)=\sum_{j=0}^{b}A(x+jc)Y^{j},\qquad J(Y)=M(Y)R(Y),\qquad R(Y)=Y^{a}M(1/Y).
$$

Here $M$ is a proposed shell of degree $a$, and $J$ lists the counts of $L=U*\widetilde{U}$ from $-ac$ to $ac$. Each of its $2a+1$ coefficients is positive since every difference of levels from $-a$ to $a$ occurs.

**Lemma 7.1 (Division on runs).**

For nonnegative integral $A$, one has $A=L*V$ for a finite nonnegative integral measure $V$ if and only if every $A_{I}$ is $J$ times a polynomial with nonnegative integer coefficients. The zero polynomial is allowed. The quotient coefficient at $Y^{j}$ on $I$ gives the mass of $V$ at $x+(j+a)c$.

*Proof.*

Every positive $V(v)$ contributes the entire progression from $v-ac$ to $v+ac$ in steps of $c$. No site there can be absent from $S$, since all summands are nonnegative. This progression lies in a single run, producing precisely a translate of $J$ in its coordinates. Conversely a nonzero quotient has degree at most $b-2a$. Putting its coefficients at the stated centers keeps the whole progression inside that run and realizes $A_{I}$. Summing over runs proves the identity everywhere, including outside $S$. The centers are distinct and ordinary polynomial division is unique.

□

An isolated vertex with a nonzero count therefore rejects the trial. Extra zero coefficients introduced by later divisions are harmless. We can always keep the same initial paths. In particular every computed center is already a vertex and can be located by its path index.

### 7.3 Two ways to recover the order

First consider nonself sampling. For each step $c$ let $I_{0}$ be its run containing zero and let $e$ be the index of zero there, starting at zero.

**Lemma 7.2 (Order candidates from a second run).**

Suppose $c$ has a run $I\neq I_{0}$. Factor $\nu_{I}$ over $\mathbb{Q}$. For each distinct nonconstant irreducible factor $A$ there is at most one $m$ satisfying

$$
Y^{e}+(m-1)\nu_{I_{0}}(Y)\equiv0\quad (\text{mod }A).\tag{31}
$$

If $c$ is a true increment then some such factor gives $m=n$.

*Proof.*

The constant term of $\nu_{I}$ is positive, since every site off the central run has positive mass. Thus $A\nmid Y^{e}$. If the remainder of $\nu_{I_{0}}$ is zero, there is no solution. Otherwise any nonzero coefficient of this remainder supplies $m-1$ by division into the corresponding coefficient of $-Y^{e}$ mod $A$. Check all coefficients.

At a genuine increment, Lemma [7.1](/research/heat-ratio-law/section-7#lemma-7.1) shows that $M$ divides both $T_{I}=n(n-1)\nu_{I}$ and $T_{I_{0}}=n(Y^{e}+(n-1)\nu_{I_{0}})$. It is irreducible by Proposition [4.3](/research/heat-ratio-law/section-4#proposition-4.3), including at size two. Thus it occurs in the first factorization and supplies the true order.

□

If every step gives two or more runs, choose one off-centre run per step. The lemma gives at most $|S_{+}|(t-1)$ candidates, counting repetitions. A constant polynomial supplies none. Keep integers $m\ge2$ with $m\mid q$ and $q/m\mid m-1$. The bound $m\le q$ suffices here. There is no need to compare arbitrary sites to find the largest.

If some step gives just one run, symmetry makes the entire support with zero adjoined a grid $S=\{jc:-b\le j\le b\}$. Read $h$ at the terminal vertex. Every true increment is then a positive integer multiple of $c$, possibly greater than $c$. Apply the certified bisection of Proposition [A.1](/research/heat-ratio-law/appendix-a#proposition-A.1) once on this grid, whose degree parameter $b$ is $(t-1)/2$. Keep its candidate only if it passes the same arithmetic tests. For independent sampling, omit both branches and take the exact integer square root of $q$ by Lemma [6.2](/research/heat-ratio-law/section-6#lemma-6.2), rejecting a nonsquare or a result below two.

### 7.4 Recovering the shells without first factoring the order

For each retained order $n$ form $T$ by ([30](/research/heat-ratio-law/section-6#eq-30)), or $T=n^{2}\nu_{\operatorname{iid}}$ with replacement. Require integral nonnegative entries. Use the following tests, starting each local trial with the full $T$.

1. For every step $c$, factor $T_{I_{0}}$ over $\mathbb{Q}$. Take each distinct nonconstant irreducible factor in primitive integral form with positive constant term. Ignore it unless the constant is 1 and all coefficients through its degree are strictly positive.
2. Call this polynomial $M$. Test whether $M(1)=p^{d}>2$ is a prime power with $p^{d}\|n$. Test whether the successive cumulative sums of its coefficients are powers of this same $p$ with exponent sequence $0=d_{0}<d_{1}<\cdots<d_{a}=d$ and nonincreasing differences. These are exactly the conditions for a shell by ([5](/research/heat-ratio-law/section-2#eq-5)) and ([6](/research/heat-ratio-law/section-2#eq-6)), since rank differences construct the cyclic summands. Keep the triple $(p,M,c)$ only if the test of Lemma [7.1](/research/heat-ratio-law/section-7#lemma-7.1) succeeds on every run.
3. Remove duplicate triples. Reject this order if a prime has two different successes. Let $N$ be the product of the accepted primary sizes, with empty product one. Require either $n=N$ or $n=2N$ with $N$ odd.
4. Beginning again at $T$, divide successively by the accepted local autocorrelations in increasing prime order, using Lemma [7.1](/research/heat-ratio-law/section-7#lemma-7.1). Reject on any failure. In the first size case require final quotient $\delta_{0}$. In the second require exactly
  
  $$
  2\delta_{0}+\delta_{c}+\delta_{-c}\quad \text{ for one }c\in S_{+}.
  $$
  
  This adds $G_{2}=C_{2}$ at rate $c$.

Return the first success with the multiplicities in ([23](/research/heat-ratio-law/section-5#eq-23)) and the corresponding rate keys. Reject if no order succeeds. All rejections of factors or orders are local to that trial.

*Proof of Theorem [1.2](/research/heat-ratio-law/section-1#theorem-1.2).*

At the true order the central run for each true step has nonzero count polynomial, divisible by the unstretched shell according to Lemma [7.1](/research/heat-ratio-law/section-7#lemma-7.1). Every required shell of size greater than two is found, even if several primes have the same step. Proposition [6.6](/research/heat-ratio-law/section-6#proposition-6.6) excludes spurious successes of that size. Its uniqueness argument uses only the restored correlation and so works also for replacement. After each division the quotient is the convolution of the remaining autocorrelations. It stays in $S$ since all removed factors have positive mass at zero. The prescribed last quotient follows, including when $n=2$.

Conversely, the successive divisions certify an exact identity of measures. Reversing the divisions constructs the full correlation of the accepted primary groups. The size test gives order $n$, and reversing the normalization reproduces the input on the whole line. In particular neither an omitted key nor a wrong multiplicity can escape the last test. Only testing individual divisors would leave this point open. Theorem [1.1](/research/heat-ratio-law/section-1#theorem-1.1) and its replacement variant give uniqueness. The order branches are exhaustive by Lemmas [6.2](/research/heat-ratio-law/section-6#lemma-6.2) and [7.2](/research/heat-ratio-law/section-7#lemma-7.2) and Proposition [A.1](/research/heat-ratio-law/appendix-a#proposition-A.1). The latter proposition and Appendix [A.2](/research/heat-ratio-law/appendix-a#sub-A.2) establish the polynomial bit and query bounds, including termination on invalid observations.

□

The oracle assertion has an immediate interpretation. A bijection between augmented real supports preserving masses, signs, zero and the full ternary addition relation in both directions carries a successful reconstruction to the same group and the corresponding rate labels. Indeed the algorithm can follow corresponding choices of paths and factors. This is an exact assertion. Arbitrarily precise floating-point approximations without equality decisions do not supply this oracle.

**Total cost.** The second-run branch gives $O(t^{2})$ candidate orders. The grid branch instead uses one bisection with $O(1+\log B_{0})$ midpoints, where $B_{0}=\lfloor1/h\rfloor$. There are $O(t^{2})$ individual shell trials per retained order. Each factorization has degree at most $t-1$. The combined bit bound in Appendix [A.2](/research/heat-ratio-law/appendix-a#sub-A.2) includes the certified precision and the expense of failed trials. The final divisions test one list of compatible local answers per order, without searching simultaneous assignments.

**Corollary 7.3 (Rational heat ratios).**

For either specified sampling convention of Theorem [1.2](/research/heat-ratio-law/section-1#theorem-1.2), suppose the complete table gives positive rational ratios $V_{\chi}/V_{\psi}$ and rational masses, all in binary. Recognition and reconstruction take deterministic polynomial bit time in this input length. Return each rate as $\log\xi_{p}$ with $\xi_{p}>1$ a reported rational.

*Proof.*

Use the same character model and retain all ties. Reject malformed fractions, nonpositive ratios and negative masses before merging equal ratios. A tie has ratio 1. Apply the same completion, zero-weight removal and probability tests as above, with inversion of ratios for reflection. Label each remaining site by its formal logarithm and adjoin $\log1$ if necessary. For input ratios $r,s,u$, the sign of $\log r$ is the sign of $r-1$, and

$$
\log r+\log s=\log u\quad \Longleftrightarrow\quad rs=u.
$$

These implement every oracle test. Clearing denominators in the product test multiplies at most three input integers on each side. Their bit lengths add, and no iterated product of generated labels is needed. Mass arithmetic has the same bounds as before. The logarithm is injective, so recognition in these coordinates accepts exactly the required laws, including on tables with repeated entries. Every prime rate occurs against the trivial character, so its returned index gives the asserted expression.

□

At $c_{p}=\log p$ all ratios are rational, although the nonzero log gaps need not be rational. To test this calibration as well, compare each returned $\xi_{p}$ with $p$. No numerical logarithm of a ratio is used. Comparison with unity fixes the orientation of every rate. Appendix [B](/research/heat-ratio-law/appendix-b) treats addition without signs.

## 8 Stability and limits of observation

[Web edition](/research/heat-ratio-law/section-8) · PDF pp. 24–27

### 8.1 Errors in masses with locations fixed

**Proposition 8.1 (Uniform mass tolerance).**

Let $2\le n\le B$ for a known integer $B$, and put $L=B(B-1)$. Assume the key comparisons of Proposition [6.1](/research/heat-ratio-law/section-6#proposition-6.1) and comparison of reported masses with rational thresholds. Suppose a finite reported table $\widetilde{\nu}$ uses exact locations and on the union of the true and reported supports, with missing values set to zero, satisfies

$$
\sup_{x}|\widetilde{\nu}(\{x\})-\nu(\{x\})|<\dfrac{1}{2B^{2}(B-1)^{2}}.\tag{32}
$$

Then all true masses and the model can be recovered. If one rounds only to fractions with the admissible unreduced denominators, the larger strict bound $1/L^{2}$ also suffices. More precisely let $L_{i}=i(i-1)$ and $J_{B}=\max_{2\le i,j\le B}\operatorname{lcm}(L_{i},L_{j})$. The minimum spacing in the union of these grids is $1/J_{B}$, so strict error below $1/(2J_{B})$ suffices.

*Proof.*

Two distinct rational numbers in $[0,1]$ of denominators at most $L$ differ by at least $1/L^{2}$, since their cross difference is a nonzero integer. Thus ([32](/research/heat-ratio-law/section-8#eq-32)) makes the true mass the unique nearest element of this finite list. For the second assertion use instead

$$
\mathcal{A}_{B}=\bigcup_{m=2}^{B}\biggl\{ \dfrac{i}{m(m-1)}:0\le i\le m(m-1),\ i\in\mathbb{Z}\biggr\} .
$$

With these denominators the cross difference of two distinct values is a nonzero *even* integer, so the separation is at least $2/L^{2}$. Strict error below half this separation suffices.

For the minimum spacing, write the two denominators as $gA,gC$ with $\gcd(A,C)=1$. A nonzero difference has magnitude at least $1/(gAC)$. For $A>1$ choose $0<r<A$ with $rC=1+sA$, so $0\le s<C$. The two fractions $r/(gA)$ and $s/(gC)$ attain this distance. For $A=1$ use $0,1/(gC)$. Minimize over the denominator pair. Since $L\le J_{B}\le L^{2}/2$, the exact spacing gives at least the second radius.

In every case a missing true atom would cost at least $1/L$ in error and is impossible. Spurious keys round to zero. Round the reported table first, remove zero weights, and then compute $h$ and apply Proposition [6.1](/research/heat-ratio-law/section-6#proposition-6.1).

□

For $B=6$ the denominators $2,6,12,20,30$ give $J_{B}=60$. The neighboring grid points $1/30,1/20$ tie at their midpoint, illustrating the strict radius $1/120$. Sharpness for the scalar grid says nothing about attainment by two whole laws.

### 8.2 Movement with splitting and merging

Now the mass itself is conserved, but every part of it may move. A probability measure $\lambda$ is an $\epsilon$-report of $\nu$ if there exists a probability measure on $\mathbb{R}^{2}$ with marginals $\nu,\lambda$ supported on $|x-y|\le\epsilon$. This is the coupling formulation of a bound in the $\infty$-Wasserstein distance $W_{\infty}$ on the signed log axis [[26](/research/heat-ratio-law/references#ref-26), Section 1]. The report may be diffuse. No matching between the original and reported sites is supplied.

**Theorem 8.2 (Group type under bounded movement).**

Consider two sources as in Theorem [1.1](/research/heat-ratio-law/section-1#theorem-1.1), with orders at most $B$ and every increment of each at least $\rho>0$. If they admit a common $\epsilon$-report and

$$
2\epsilon B^{2}<\rho,
$$

their orders and group types agree, and $\max_{p|n}|c_{p}-c_{p}'|\le4\epsilon B^{2}$.

*Proof.*

*Match ordered pairs.* For the first source of order $n$, split the submeasure sent from any atom to the report equally among its contributing ordered pairs. Each submeasure then has mass $1/[n(n-1)]$. Their sum is $\lambda$, so their Radon–Nikodym densities $f_{i}$ relative to $\lambda$ are nonnegative and sum to one almost everywhere. Do the same for the other source of order $m$, obtaining densities $g_{j}$. The matrix

$$
P_{ij}=\int f_{i}g_{j}\mathrm{d}\lambda
$$

has the required uniform pair marginals by summation. A positive entry links two true gaps at distance at most $2\epsilon$, since some common reported positions lie within $\epsilon$ of both. This construction includes all preimages of a tie. For finite reports the integral is just a sum of conditional products weighted by the masses of the reported atoms.

*Correct the increments.* For each positive entry write the two gaps as $u\cdot c$ and $v\cdot c'$, with integer coordinates the differences of primary order levels. Form a matrix $A$ with these rows $(u,-v)$. Each column has entries bounded in modulus by the largest exponent index $a_{i}$ of its primary group. Keep separate columns even for the same prime in the two models. For $x=(c,c')$ we have $\|Ax\|_{\infty}\le2\epsilon$.

Let $k=\operatorname{rank}A$. If $k=0$ no correction is needed. Otherwise choose $k$ independent rows and a nonsingular minor on those rows, using columns $I$. Alter just those coordinates of $x$ so the selected residuals vanish. All other rows are linear combinations of these and vanish too. The determinant of the minor has modulus at least one by integrality. In Cramer’s rule the replacing column has Euclidean norm at most $2\epsilon\sqrt{k}$, and the others have norms at most $\sqrt{k}a_{i}$. Hadamard’s inequality gives

$$
|\Delta x_{j}|\le2\epsilon k^{k/2}\prod_{i\in I\backslash\{j\}}a_{i}\qquad (j\in I).
$$

*Control the minor uniformly.* Sort the selected primes as $p_{1}\le\cdots\le p_{k}$, carrying their exponent indices along. Each prime occurs at most twice, so $p_{i}\ge\max(2,1+i/2)$. For $k\ge2$ the product $p_{i}p_{k+1-i}$ is at least $k$. At the two ends it is at least $k+2$. For $2\le i\le k-1$ the concave quadratic $(1+i/2)(1+(k+1-i)/2)$ has endpoint value $k+1$. Multiplying the $k$ inequalities, including the middle self-pair for odd $k$, gives $k^{k/2}\le\prod_{i}p_{i}$, also true at $k=1$. Since $a_{i}\le2^{a_{i}-1}\le p_{i}^{a_{i}-1}$,

$$
k^{k/2}\prod_{i}a_{i}\le\prod_{i}p_{i}^{a_{i}}\le nm\le B^{2}.
$$

The strict hypothesis keeps both corrected vectors positive. They need no longer satisfy the original floor. The same matrix of pair masses now matches equal gaps on every positive entry, so the corrected laws agree. Theorem [1.1](/research/heat-ratio-law/section-1#theorem-1.1) identifies the two groups and the corrected rates prime by prime. Undoing two changes of at most $2\epsilon B^{2}$ proves the claim.

□

For a finite report this gives a finite recovery procedure. Enumerate types up to $B$ and possible edge sets between ordered pairs and reported atoms. On the selected edges require nonnegative flows with the prescribed row and column sums. Separately impose the linear inequalities that each selected gap lies within $\epsilon$ of the indicated atom, and that all rates meet the floor. A true coupling supplies one such graph. Conversely feasible flows and rates realize the report. With rational inputs these are exact linear feasibility tests. This procedure makes no efficiency claim.

**A merger with a certified type.** Use $C_{2}\oplus C_{3}$ at increments $1,1001/1000$. The counts at $0,1/1000,1,1001/1000,2001/1000$ are $4,2,5,4,2$ per sign out of 30. Rounding each gap to the nearest integer gives $8,9,2$ at $0,1,2$, exactly the opening law. With $B=6$, $\rho=1$ and $\epsilon=1/1000$, $2\epsilon B^{2}=9/125$ and the rate diameter is at most $18/125$. The type is forced even though the exact rates differ. The mass at zero alone has changed by $4/30$. This illustrates why an atom-by-atom rounding guarantee at fixed sites and a transport guarantee answer different questions.

### 8.3 Information lost by changing the experiment

**No order bound.** An elementary abelian group $C_{p}^{d}$ of size $n=p^{d}$ and rate $c$ has one bottom and $n-1$ top characters. Its law is

$$
\dfrac{1}{n}(\delta_{-c}+\delta_{c})+\biggl( 1-\dfrac{2}{n}\biggr) \delta_{0}.\tag{33}
$$

Its total variation distance from $\delta_{0}$, half the sum of absolute mass differences, is $2/n$. Two such groups of sizes $2^{k},2^{k+1}$ at the same rate are at distance $2^{-k}$. Distinct group types therefore have no positive uniform separation over all orders. A finite sample may omit rare atoms. For $n>2$ even a sequence of $m$ independent observed gaps all equal to zero has probability $(1-2/n)^{m}>0$ under many different models.

**Deleting a reference or conditioning away ties.** After deletion of the trivial mode the remaining $n-1$ modes in ([33](/research/heat-ratio-law/section-8#eq-33)) are tied. If $n\ge3$ all $(n-1)(n-2)$ admissible ordered pairs now give zero. For $n=2$ there is no pair. Keeping every mode but conditioning on a positive gap divides the positive mass by $1/n$, giving $\delta_{c}$ for every such group. Conditioning on any nonzero gap gives the two signs with equal probabilities. Retaining the original unconditional masses prevents this loss.

**Changing the spectrum.** If the sole increment is allowed to be zero, every pair gives a tie on every primary group. A different failure occurs for a schedule with zero at level zero and value $c>0$ at all positive levels. Then $C_{p^{2}}$ and $C_{p}^{2}$ both have counts $1,p^{2}-1$ at $0,c$, so their laws with denominator $p^{2}(p^{2}-1)$ agree. This example violates strict increase. Now consider the multiplicities in Paper I [[1](/research/heat-ratio-law/references#ref-1), Example 7.3] at energies $0,1$. The profile $(1,2)$ comes from $C_{3}$, while $(2,2)$ has two bottom modes. They give the same three probabilities $1/3$ at $-1,0,1$, with respective denominators 6 and 12. A simple bottom mode matters in ([11](/research/heat-ratio-law/section-3#eq-11)).

**Perturbing or merging locations.** Two distinct $C_{2}$ increments can be arbitrarily close. Moving both pairs of atoms to the signed midpoints makes the reported laws coincide with arbitrarily small location errors. On $C_{2}\oplus C_{3}$, rates $1,1+\epsilon$ with $\epsilon>0$ give a positive gap $\epsilon$ approaching zero. Even a fixed order thus admits arbitrarily small separation of different gaps.

Binning can lose the group itself. Use $C_{4}\oplus C_{3}$ and $C_{2}^{2}\oplus C_{3}$, with $0<c_{2}<1/4$ and $c_{3}=1$. Rounding each gap to its nearest integer erases the entire 2-part, whose absolute contribution is at most $2c_{2}<1/2$. The remaining two classes have sizes 4 and 8. Both rounded laws give $32/132$ at each sign of one and $68/132$ at zero. Truncation to $[-T,T]$ also loses information. Two different $C_{3}$ increments bigger than $T\ge0$ leave just mass $1/3$ at zero in that window, even without renormalization.

Unrestricted contamination allows some mass to travel any distance. A sample records random multiplicities and can omit sites altogether. Neither experiment satisfies the bounded movement hypothesis in general. The preceding guarantees are deterministic and assume the stated errors.

## 9 Strictly increasing primary schedules

[Web edition](/research/heat-ratio-law/section-9) · PDF pp. 27–28

Suppose the energy is now $\sum_{p}t_{p,v_{p}(\operatorname{ord}\chi)}$ with $0=t_{p,0}<t_{p,1}<\cdots<t_{p,a_{p}}$. The energy multiset and its size are still determined by Corollary [3.9](/research/heat-ratio-law/section-3#corollary-3.9). This includes the prime factorization of the order as a mathematical invariant. It leaves the problem of assigning the individual schedules to the primes.

**Proposition 9.1 (Two recoverable schedule classes).**

For either specified sampling convention, a group of prime-power order and its strict schedule are determined. For any number of primes, full recovery also holds within the following class. In a declared common unit each successive gap $g_{p,i}=t_{p,i}-t_{p,i-1}$ is an integer in $1,\ldots,p-1$.

*Proof.*

For a single prime sort the recovered energies. They are precisely the occupied local levels, so the multiplicities are the shell counts in order. Apply ([23](/research/heat-ratio-law/section-5#eq-23)).

For the second assertion measure all levels in the declared unit. Let $D$ be the maximum and $\mu$ the mean energy under a uniform character, computed from the restored multiplicities. For the primary order $p^{d_{p}}$, the deficit from the maximum includes $g_{p,i}$ just when the level is below $i$. Counting these characters gives

$$
D-\mu=\sum_{p|n}\dfrac{1}{p^{d_{p}}}\sum_{i=1}^{a_{p}}g_{p,i}p^{d_{p,i-1}}.
$$

Multiply by $p^{d_{p}}$ and reduce modulo $p^{d_{p}}$, using inverses for rational denominators prime to $p$. All other prime terms disappear. The displayed local sum is already the base-$p$ expansion of the least nonnegative residue. The positions $d_{p,i-1}$ are strictly increasing from zero through indices less than $d_{p}$, and the digits are nonzero and smaller than $p$. Thus the digits give all successive gaps. Append $d_{p}$ to their positions and difference twice to recover the elementary divisors as in ([23](/research/heat-ratio-law/section-5#eq-23)).

□

**A nonconstant schedule.** Suppose the recovered counts at $0,1,2,3,4$ are $1,3,2,6,6$. Then $n=18$ and $D-\mu=23/18$. The two residues are

$$
23/9\equiv1\quad (\text{mod }2),\qquad 23/2\equiv7=1+2\cdot3\quad (\text{mod }9).
$$

At two we read one step of size one. At three the nonzero digits in positions zero and one give steps one and two. Appending $d_{3}=2$ gives ranks $1,1$, hence $C_{9}$. The recovered product $(1+X)(1+2X+6X^{3})$ has the required counts.

The mean above is taken over modes. The mean signed difference would always be zero. The gap bound prevents carries. For example the residue for $C_{2}$ alone cannot distinguish gaps one and three, although their supports differ.

**The limitation of selecting factors at one.** Consider $C_{8}$ with counts $1,1,2,4$ at the schedules $(0,1,3,7)$ and $(0,3,6,7)$. Put $A=1+X+2X^{2}+2X^{3}+2X^{4}$. Direct multiplication gives

$$
\begin{aligned} 1+X+2X^{3}+4X^{7} & =A(1-2X^{2}+2X^{3}), \\ 1+X^{3}+2X^{6}+4X^{7} & =A(1-X-X^{2}+2X^{3}). \end{aligned}
$$

Since $A(1)=8$ and the cofactors have value one, even the complete collection of irreducible factors of even value at one, with multiplicities, agrees. The unit-gap counts, however, are 1 and 8 out of 56. The example defeats identification from the selected factors alone. It supplies no ambiguity of the full law. Outside the stated classes the question is whether different prime contributions can give the *same entire product* on a common injective comparison.

## 10 Worked reconstructions and exact checks

[Web edition](/research/heat-ratio-law/section-10) · PDF pp. 28–31

### 10.1 Recovering an unknown order from four positive gaps

Take as input only Table [1](/research/heat-ratio-law/section-10#table-1). At $s>0$ the tabulated entry applies separately at $s$ and at $-s$.

| $s$ | 0 | 1 | 2 | 3 | 4 |
| --- | --- | --- | --- | --- | --- |
| $\nu(\{s\})$ | $61/276$ | $35/184$ | $3/23$ | $5/92$ | $1/69$ |

**Table 1.** An unlabelled signed law, displayed by symmetry.

The largest gap is 4, with $h=1/69$. Thus $2\le n\le69$ and the least common multiple of the denominators forces $552=8\cdot3\cdot23\mid n(n-1)$. The prime 23 leaves $23,24,46,47,69$. Since 8 must divide the even member of the consecutive pair, only 24 remains. It passes the factor 3 as well. The required counts at $0,1,2,3,4$ are now $122,105,72,30,8$.

As an optional shortcut apply ([28](/research/heat-ratio-law/section-6#eq-28)). The 3-part is $C_{3}$ with top count 2. The top tuple is unique because all rates are positive, so the 2-part must supply $8/2=4$ top characters. Of the three types of order 8, $C_{2}^{3}$ has seven and is excluded. The remaining possibilities are

| primary type | $(m_{j})$ | top gap | $(c_{2},c_{3})$ |
| --- | --- | --- | --- |
| $C_{8}$ | $(1,1,2,4)$ | $3c_{2}+c_{3}=4$ | $(1,1)$ |
| $C_{4}\oplus C_{2}$ | $(1,3,4)$ | $2c_{2}+c_{3}=4$ | $(1,2).$ |

The final column exhausts solutions with both entries in $\{1,2,3,4\}$. The first row gives $(1+X+2X^{2}+4X^{3})(1+2X)$, with coefficients $1,3,4,8,8$. It matches the extreme but gives $1\cdot8+3\cdot8=32$ at gap three, instead of 30.

The second row gives

$$
(1+3X+4X^{2})(1+2X^{2})=1+3X+6X^{2}+6X^{3}+8X^{4}.
$$

The count six at level two includes four characters from one primary choice and two from another. The positive gap counts are

| 1 | $3+18+36+48=105$ |
| --- | --- |
| 2 | $6+18+48=72$ |
| 3 | $6+24=30$ |
| 4 | $8.$ |

The tie count is $3\cdot2+6\cdot5+6\cdot5+8\cdot7=122$. Reflection and division by 552 give the entire input. Thus the reconstruction is $C_{4}\oplus C_{2}\oplus C_{3}$ with $c_{2}=1,c_{3}=2$. As a check, the two terminal ranks are both one, so $\theta=(1/2)(2/3)=1/3$ and $\theta/h=23=n-1$. This uses the reconstructed ranks.

One can also read the local divisions directly. With $q=552$ only $q\nu(1)=105$ is odd among the positive keys. Hence $c_{2}=1$ by Proposition [6.5](/research/heat-ratio-law/section-6#proposition-6.5). Restoring 24 self-pairs and starting the unit run at $-4$ gives the coefficient lists

$$
\begin{gathered} T_{I}:\quad (8,30,72,105,146,105,72,30,8), \\ M_{2}R_{2}:\quad (4,15,26,15,4), \\ T_{I}/(M_{2}R_{2}):\quad (2,0,5,0,2). \end{gathered}
$$

Indeed $M_{2}=1+3Y+4Y^{2}$ has cumulative counts $1,4,8$. The quotient is centered at zero by Lemma [7.1](/research/heat-ratio-law/section-7#lemma-7.1), and is exactly the autocorrelation of $1+2Y^{2}$. The second division leaves unit mass at zero. This verifies the full table without assigning a single observed pair.

### 10.2 Coincident and irrational increments

Return to the opening law. Its extreme mass $1/15$ and common denominator 30 give $2\le n\le15$ and 30 $|n(n-1)$. The possibilities $6,10,15$ each have two different primes at exponent one. The maximum 2 forces both rates to be 1. For primes $p,\ell$ the predicted top mass is $(p-1)(\ell-1)/(p\ell(p\ell-1))$. For these three orders it is respectively $2/30,4/90,8/210$. Only the first agrees. In fact

$$
(1+X)(1+2X)=1+3X+2X^{2},\qquad \bigl( \nu(\{0\}),\nu(\{1\}),\nu(\{2\})\bigr) =\dfrac{1}{30}(8,9,2).
$$

Adding 2 to every point of the signed support gives $\{0,1,2,3,4\}$. In this translated set, 1 is the only positive element that cannot be written as a sum of two positive elements of the set. Counting such generators misses a prime.

For a different order-six experiment take $c_{2}=1,c_{3}=\sqrt{2}$. There are four energies $0,1,\sqrt{2},1+\sqrt{2}$ of weights $1,1,2,2$. At the respective positive gaps $\sqrt{2}-1,1,\sqrt{2},1+\sqrt{2}$ the counts are $2,5,4,2$. The tie count is 4. Again divide by 30. The same three orders survive the denominator and upper bound tests, and the extreme mass again selects six. The two positive keys summing to $1+\sqrt{2}$ must be $1,\sqrt{2}$. Exchanging their labels would exchange the counts 5 and 4, so the law labels both rates.

For the same irrational data take the candidate step 1. The run starting at $\sqrt{2}-1$ has polynomial $(2+4Y+2Y^{2})/30$ and the central run has $(5+4Y+5Y^{2})/30$. The factor $1+Y$ from the first gives, at $Y=-1$ in ([31](/research/heat-ratio-law/section-7#eq-31)),

$$
-1+(m-1)/5=0.
$$

Thus $m=6$ directly. The only odd positive numerator at denominator 30 is 5, labeling $c_{2}=1$. After extracting the three-part at $\sqrt{2}$, ([24](/research/heat-ratio-law/section-5#eq-24)) also gives $c_{2}=(1+\sqrt{2})-\sqrt{2}=1$.

For comparison, $C_{4}$ at unit rate has counts $1,1,2$, giving masses $2/12,3/12,2/12$ at $0,1,2$, with reflection. For $C_{2}^{2}$ the counts are $1,3$, giving $6/12,3/12,0$. The different last levels distinguish these groups of order four before any conditioning or binning.

### 10.3 Finite checks

Counts and comparisons use exact integer and rational arithmetic. The grid search also uses explicitly rounded approximations. A model in Table [2](/research/heat-ratio-law/section-10#table-2) consists of one abelian type and an assignment from its primes into the stated menu, with repetitions allowed. A merger means two distinct tuples of primary order levels have the same energy. Characters in one tuple can already tie without a merger.

| Menu | Orders | Types | Laws | With mergers | With ties |
| --- | --- | --- | --- | --- | --- |
| Integer | 2–1024 | 2171 | 30105 | 23026 | 30102 |
| Quadratic | 2–180 | 344 | 10600 | 4667 | 10595 |

**Table 2.** Exact comparisons. The menus are $\{1,2,3\}$ and $\{1,\sqrt{2},1+\sqrt{2},2,2+\sqrt{2}\}$. The rows share 1 330 models.

The first independent check enumerates invariant factors $q_{1}\mid\cdots\mid q_{l}$ with $q_{i}>1$ and product within the bound. These chains describe each type once. Pad the primary partitions on the left with zeros in increasing order and align their right ends. Multiplying the prime powers in each column gives the chain, and valuations reverse the construction. On a cyclic coordinate $q$ the character indexed by $k$ has order $q/\gcd(q,k)$. Taking least common multiples over coordinates gives the order counts directly.

The checks remove self-pairs from the vector of primary differences before projection and compare with pairing after energy aggregation. They compare complete signed tables using reduced rational masses, with $a+b\sqrt{2}$ stored as the integer pair $(a,b)$. No two distinct tested models gave the same law. The intersection uses precisely rates $1,2$ through order 180, so its size is also the sum of $2^{\#\{p:p|n\}}$ over those types.

A further test evaluates both identities ([13](/research/heat-ratio-law/section-4#eq-13)) and ([14](/research/heat-ratio-law/section-4#eq-14)) on 1 488 primary types for $p=2,3,5,7$ and $1\le d\le13$. This test uses $s=2$. The $a+2$ distinct arguments suffice for polynomial identities of degree at most $a+1$. On the same population we also checked ([14](/research/heat-ratio-law/section-4#eq-14)) coefficient by coefficient at $s=p^{r_{a}}$. An exact polynomial gcd test compares all unordered distinct pairs of a partition and a stretch at fixed $p,d$ for $p=2,3,5$, $1\le d\le7$ and stretches 1 through 6. Of 23 040 comparisons, four had a common nonconstant factor, all at order two. The test also checks the reduction and absolute constant term of the 792 powered polynomials in this grid by computing traces of powers and using Newton’s identities.

**A larger comparison of forward laws.** Write $r=\sqrt{2}$, $u=\sqrt{3}$. Extend the two menus of Table [2](/research/heat-ratio-law/section-10#table-2), called A and B, by

$$
\begin{aligned} \mathrm{C} & =\{r-1,3-2r,2-r,2r,3r,1,r,1+r,2,4\}, \\ \mathrm{D} & =\{1,\ldots,8\},\qquad \mathrm{E}=\{1,\ldots,12\}, \\ \mathrm{F} & =\{1,2,3,r,u,1+r,r+u,1+u,2+r\}. \end{aligned}
$$

Every menu is a full Cartesian choice over primes starting at order two. The overlap column counts earlier *models*, comparing the group and every labelled increment, before comparing laws.

| Menu | Maximum order | Models | Already counted | Union so far |
| --- | --- | --- | --- | --- |
| A | 1024 | 30 105 | 0 | 30 105 |
| B | 180 | 10 600 | 1 330 | 39 375 |
| C | 120 | 31 620 | 3 504 | 67 491 |
| D | 1024 | 510 000 | 31 164 | 546 327 |
| E | 256 | 186 228 | 60 120 | 672 435 |
| F | 400 | 168 057 | 18 363 | 822 129 |

Here the enumeration uses rank lists. The exact signature stores one member of each opposite pair and its probability with a common reduced denominator. Reflection and unit total determine the rest. The numbers $1,r,u$ are rationally independent, since squaring $u=a+br$ for rational $a,b$ would force $ab=0$ and then an impossible rational square. The program packs coordinates by radix 256. Their absolute gap bounds are $120,30,10$ since the sum of primary exponent indices is at most ten. Even differences of two gaps cannot produce a carry into equality. The packed sign merely chooses a representative.

No distinct models in the union shared a nonself law. A separate replacement experiment with rates 1 through 6 and orders 2 through 512 gave 78 114 distinct laws on as many models. Both are forward checks. The populations are separate by protocol.

**Testing the inverse.** For orders 2 through 32, the menus $\{1,2,3\}$ and $\{1,r,1+r\}$ each give 294 models with 54 in common. For all 534 different inputs a run-based prototype and a separate exhaustive assignment search returned the original source from the nonself table. The prototype also recovered each source from the corresponding with-replacement law. These models already occur above.

The same run of `inv_runs.py` adds five repeats, six stress cases (including order $2^{150}$ and a 257-bit key) and four invalid nonself controls. It makes 545 replacement calls. Of 549 nonself calls, two fail before branching, 179 take the off-centre branch and 368 take the grid branch. Caching by ordered mass list gives 220 hits and 148 actual grid searches. Of 811 midpoints, 126 fail the circle sign test and 685 use a rounded Graeffe comparison. The latter count comprises 516 from the small models, 163 from stress cases and six from invalid inputs. A single model can require many midpoints and each comparison many iterations.

Separately, `ratios.py` tests Corollary [7.3](/research/heat-ratio-law/section-7#corollary-7.3) and both extreme-mass formulas on 330 distinct models of orders 2 through 32 under each convention. The menu $e^{c_{p}}\in\{3/2,2,4\}$ gives 294 and calibration $e^{c_{p}}=p$ gives 54, with 18 in common. The fixture manifest lists additional controls and gives the generation rules for each population.

For a literal table, `recognize.py` accepts rational log gaps and probabilities and returns the primary cyclic multiplicities and rates. The supplied `table24.json` is the complete signed version of Table [1](/research/heat-ratio-law/section-10#table-1).

The prototype uses exact rational polynomial operations, root counting, trial division on the tested primary sizes and rounded Graeffe iteration. It does not implement every worst-case subroutine of Appendix [A](/research/heat-ratio-law/appendix-a). Separate checks of trace signatures and the approximation bound include roots near endpoints, repeated roots and drops in degree. All counts describe finite tests. The unrestricted conclusions follow from the proofs.

## 11 Calibration and the arithmetic bridge

[Web edition](/research/heat-ratio-law/section-11) · PDF pp. 31–34

### 11.1 The earlier calibrated experiment

The calibrated construction predates the unknown-increment problem. It was recorded in the programme’s unpublished ASTRA research note *A cyclic averaging operator recovers all* *finite defect lengths from ordered ratios*. The construction and its inverse are given here in full.

Choose $x$ uniformly in $G$, then translate by a uniformly chosen element of the cyclic subgroup generated by $x$. The operator on functions is

$$
(\mathcal{C}f)(y)=\dfrac{1}{n}\sum_{x\in G}\dfrac{1}{|\langle x\rangle|}\sum_{z\in\langle x\rangle}f(y+z).
$$

For a character the inner average keeps the character if $\chi(x)=1$ and gives zero otherwise. The image of $\chi$ is a subgroup of the cyclic group of $n$th roots of unity, hence cyclic of size $\operatorname{ord}\chi$. Its fibres have equal size, so

$$
\mathcal{C}\chi=\dfrac{1}{\operatorname{ord}\chi}\chi.
$$

Thus $\mathcal{C}=e^{-K}$ for the choice $c_{p}=\log p$ in ([7](/research/heat-ratio-law/section-2#eq-7)). Actual ratios are rational in this experiment.

**Proposition 11.1 (Calibrated valuation inverse).**

Under the nonself convention, suppose $c_{p}=\log p$. For a prime $p$ and $s\ge1$, let $\eta_{p,s}$ be the total mass of ratios $V_{\chi}/V_{\psi}$ with $p$-valuation $s$, using $v_{p}(A/B)=v_{p}(A)-v_{p}(B)$ on positive rationals. The primes with $\eta_{p,1}>0$ are exactly those dividing $n$. For each such prime the largest positive shift of nonzero mass is $a$, the primary exponent index. With $p^{d}=|G_{p}|$,

$$
d=-v_{p}(\eta_{p,1}),\qquad d_{k}=v_{p}(\eta_{p,k+1}/\eta_{p,1})\quad (0\le k<a).\tag{34}
$$

*Proof.*

The ratio is $\operatorname{ord}\psi/\operatorname{ord}\chi$, so its valuation is a difference of primary levels. All levels $0,\ldots,a$ occur at a present prime, while absent primes have only shift zero. A positive shift already rules out self-pairs. The other components of each index are unrestricted. Hence for

$$
\begin{gathered} 1\le s\le a, \\ \eta_{p,s}=\dfrac{(n/p^{d})^{2}}{n(n-1)}\sum_{i=0}^{a-s}m_{i}m_{i+s}. \end{gathered}
$$

By ([6](/research/heat-ratio-law/section-2#eq-6)), $v_{p}(m_{j})=d_{j-1}$ for $j\ge1$. The term $i=0$ has valuation $d_{s-1}$. For $i\ge1$ the second factor alone has valuation $d_{i+s-1}>d_{s-1}$. Dividing the sum by $p^{d_{s-1}}$ therefore leaves a nonzero residue modulo $p$. The prefactor has valuation $-d$ since $p\nmid n-1$. Thus $v_{p}(\eta_{p,s})=d_{s-1}-d$, which gives ([34](/research/heat-ratio-law/section-11#eq-34)).

□

For example, $C_{12}$ has primary counts $(1,1,2)$ and $(1,2)$. The three positive valuation marginals are

$$
\eta_{2,1}=\dfrac{9(1+2)}{132}=\dfrac{9}{44},\qquad \eta_{2,2}=\dfrac{9\cdot2}{132}=\dfrac{3}{22},\qquad \eta_{3,1}=\dfrac{16\cdot2}{132}=\dfrac{8}{33}.
$$

The first gives $d=2$ at two and the quotient of the second by the first is $2/3$, giving $d_{1}=1$. The last gives $d=1$ at three. This recovers $C_{4}\oplus C_{3}$. On the same input, Corollary [7.3](/research/heat-ratio-law/section-7#corollary-7.3) returns log $2,$ log 3 without being told the calibration.

This calibrated inverse uses valuation twice. First group the ratios by shift, then read the aggregated probabilities. With replacement the denominator becomes $n^{2}$, and the probability valuation becomes $d_{s-1}-2d$. Under arbitrary increments the first operation need not even be defined, and distinct prime shifts can be exactly coincident. Theorem [1.1](/research/heat-ratio-law/section-1#theorem-1.1) recovers the calibration itself within ([1](/research/heat-ratio-law/section-1#eq-1)). Corollary [7.3](/research/heat-ratio-law/section-7#corollary-7.3) supplies a polynomial bit algorithm on rational ratios without assuming a factorization of their numerators or denominators.

### 11.2 From the group to the returns

Let $A:\mathbb{Z}^{b}\to\mathbb{Z}^{m}$ be an integral map, $M=\operatorname{im}A$ and $W=\operatorname{Sat}(M)=(\mathbb{Q}M)\cap\mathbb{Z}^{m}$. Here $\mathbb{Q}M$ denotes the rational span. Both lattices have rank $r=\dim_{\mathbb{Q}}\mathbb{Q}M$. For a prime $p$ and $k\ge1$ write $N_{p,k}$ for the base-$p$ logarithm of the size of the image of $A$ modulo $p^{k}$, and put $N_{p,0}=0$.

**Proposition 11.2 (Finite defect and rank).**

For a nontrivial defect $G=W/M$ and any admissible increments $c$, the law of $(G,c)$ determines the elementary divisors of $G$, its invariant factors greater than one and, for every prime and $k\ge0$, the quantity $d_{p,k}=\log_{p}|G/p^{k}G|$. Given also $r$, the full returns are

$$
N_{p,k}=kr-d_{p,k}.\tag{35}
$$

The rank is in general undetermined by the law.

*Proof.*

Use integral coordinates in which the $r$ nonzero diagonal entries of $A$ are $s_{1}\mid\cdots\mid s_{r}$, all positive. To recall the reduction, choose the least positive absolute entry attainable by invertible integral row and column operations. Move it to the first position with positive sign. Remainders in the first column or row would contradict minimality, so these can be cleared. If an interior entry were not divisible by the pivot, add its row to the first and use column division to get a smaller nonzero remainder. All entries of the remaining rectangle are therefore multiples of the pivot. Induction proves the stated diagonal form, with the zero rectangle stopping the process.

In these coordinates $W$ consists of the first $r$ free axes and $M$ has steps $s_{i}$ there, so $G\simeq\bigoplus_{i}C_{s_{i}}$ is finite. A step $s_{i}=1$ contributes a trivial group. Set $e_{i}=v_{p}(s_{i})$. At $p$ the positive $e_{i}$ give exactly the orders $p^{e_{i}}$ of the cyclic primary summands, counted with multiplicity. By Theorem [1.1](/research/heat-ratio-law/section-1#theorem-1.1) and ([5](/research/heat-ratio-law/section-2#eq-5)),

$$
d_{p,k}=\sum_{i=1}^{r}\min(k,e_{i}).
$$

The other primary parts do not contribute since multiplication by $p^{k}$ is invertible on them. Use $d_{p,k}=0$ at absent primes and $d_{p,k}=v_{p}(n)$ after the last level at present ones. Each diagonal step modulo $p^{k}$ contributes $p^{\max(k-e_{i},0)}$ outputs because its part coprime to $p$ acts invertibly. The coordinate operations remain invertible modulo $p^{k}$, giving

$$
N_{p,k}=\sum_{i}\max(k-e_{i},0)=kr-d_{p,k}.
$$

Adjoining one diagonal unit increases the rank by one and adds $k$ to the return, preserving the defect and every ratio at fixed rates.

□

Elementary divisors are the prime powers in the decomposition, whereas the invariant factors are the divisibility chain obtained by padding and right-aligning the increasing primary exponent lists as in Section [10](/research/heat-ratio-law/section-10). For $C_{6}$ the two lists are $2,3$ and 6, respectively. The chain needs no supplied rank until unit entries are requested.

This is the finite comparison with Paper I [[1](/research/heat-ratio-law/references#ref-1), Section 2 and Proposition 3.3]. With $r$ known, pad the positive $p$-adic valuations $e_{i}$ with zeros to length $r$, sort in increasing order at each prime and multiply the corresponding prime powers columnwise to recover the nonzero Smith entries. Neither the original coordinates nor the number of zero rows and columns is supplied by the group. For instance $\operatorname{diag}(1,p)$ and $\operatorname{diag}(p,1)$ have different images in the given $\mathbb{Z}^{2}$ and equal defects. Even a known image does not fix the map, as multiplication by $p$ and by $-p$ shows on $\mathbb{Z}$.

**The same image in the two papers.** The example in Paper I [[1](/research/heat-ratio-law/references#ref-1), Section 11] has matrix

$$
A=\begin{pmatrix} 1 & 0 & 0 & 0 \\ 1 & 2 & 0 & 0 \\ 0 & 0 & 4 & 0 \\ 0 & 0 & 4 & 4 \end{pmatrix}.
$$

Subtract the first row from the second and the third from the fourth. The result is $\operatorname{diag}(1,2,4,4)$. Its depth polynomial at two in Paper I is $1+X+2X^{2}$, counting four Smith directions. The defect $C_{2}\oplus C_{4}^{2}$ has 32 characters. Its successive lengths are $0,3,5$, so its shell polynomial is $1+7X+24X^{2}$. At unit increment the signed law has counts

| $s$ | 0 | $\pm1$ | $\pm2$ |
| --- | --- | --- | --- |
| count | 594 | 175 | 24 |

per displayed sign out of 992. Indeed the ties number $7\cdot6+24\cdot23$, and the shift-one count is $7+7\cdot24$. With $r=4$, ([35](/research/heat-ratio-law/section-11#eq-35)) gives $0,1,3,7,11$ through $k=4$. Removing the unit step preserves the entire ratio law but changes those returns to $0,0,1,4,7$.

Paper I [[1](/research/heat-ratio-law/references#ref-1), Theorems 7.2 and 7.7, Section 8 and Appendix C] uses responses obtained by averaging $e^{-tx}$ over $0\le t\le T$ at supplied durations. It treats ambiguities, location precision and sampling for those observations. Here the response is exponential at one absorbed time, and the shell multiplicities are constrained by a group. In particular, the mass tolerance in Proposition [8.1](/research/heat-ratio-law/section-8#proposition-8.1) concerns a different source of error.

## 12 Conclusions and open questions

[Web edition](/research/heat-ratio-law/section-12) · PDF p. 34

A complete nonself law can retain the very number of indices that was divided out in forming it. For the heat model the extremal mass and the circle inequality recover that number. Prime-power values then select factors, and reduction of the powered conjugate lists recovers the degrees needed to compare their last shell sizes. Several prime increments remain identifiable even when every gap is an integer multiple of one observed gap.

The motivating question in Reflective Mathematics was which properties have to agree for every source giving the same observation. Here that question led to comparing possible normalizations before trying to assign labels to gaps. The answer depends on the declared observation and source class. If $c_{p}=t\kappa_{p}$ for a common time $t>0$, replacing $t$ by $\lambda t$ and $\kappa_{p}$ by $\kappa_{p}/\lambda$ for $\lambda>0$ changes none of the data. Adding a common constant to energies also preserves ratios. Equation ([1](/research/heat-ratio-law/section-1#eq-1)) fixes that freedom by stationarity of the trivial mode. No particular physical time, generator outside this family or arithmetic embedding follows from the classification.

The assignment search can now be avoided. Theorem [1.2](/research/heat-ratio-law/section-1#theorem-1.2) uses a finite addition table to locate short polynomial factors. Our nonself algorithm uses the analytic order search only when a run covers the full augmented support. A remaining arithmetic question is whether the two numbers $(q,h)$ alone always determine the order within the group model. The examples in Sections [3](/research/heat-ratio-law/section-3) and [6](/research/heat-ratio-law/section-6) show why either one in isolation can fail. The formula $n-1=\theta/h$ in Section [6](/research/heat-ratio-law/section-6) uses the prime support and terminal ranks as additional data.

Theorem [8.2](/research/heat-ratio-law/section-8#theorem-8.2) answers the location question under an explicit floor and transport bound. What is the largest uniform displacement compatible with type identification as the order cap grows? Minimum spacing of scalar probabilities is a different question from separation of complete laws. We leave whole-law bounds, joint errors and statistical recovery to separate treatment.

For strictly increasing schedules, the order and the energy multiset survive under either specified sampling convention. Section [9](/research/heat-ratio-law/section-9) solves the single-prime and bounded-digit cases. The general question is whether two different collections of local types and strict schedules, without restrictions on their step sizes, can produce the same entire energy product after a common injective specialization. Sharing selected factors falls short of such an equality.

## A Certification and bit complexity

[Web edition](/research/heat-ratio-law/appendix-a) · PDF pp. 34–38

We supply the grid step used in Section [7](/research/heat-ratio-law/section-7) and account for the complete algorithm. Logs are natural unless the base is indicated. The numerical size of a trial order will enter the cost only through its bit length.

### A.1 Integer separation on a complete grid

**Proposition A.1 (Certified grid search).**

On the grid $S=\{jc:-b\le j\le b\}$ of Section [7](/research/heat-ratio-law/section-7), write $H(X)=\sum_{j=-b}^{b}\nu(jc)X^{j}$, $h=\nu(bc)>0$, $B_{0}=\lfloor1/h\rfloor$. Given the symmetric probability masses in run order, one can in deterministic polynomial bit time in $b+s$ produce at most one candidate, guaranteed to be $n$ for every genuine nonself input. Here $s$ is the mass encoding length. The search terminates even without the promise.

*Proof.*

Use integer bisection on $[2,B_{0}]$, rejecting an empty interval. At a trial $m$, put $T_{m}=H+(1-H)/m$, $f_{m}=X^{b}T_{m}$. A negative value of $T_{m}$ anywhere on the circle puts $m$ above the true order, by ([10](/research/heat-ratio-law/section-3#eq-10)) and $H\le1$. Otherwise use

$$
\Delta_{m}=\log\mathcal{M}(f_{m})-2\log(h(m-1)).\tag{36}
$$

On the circle $|f_{m}|=T_{m}$. Therefore Lemma [3.7](/research/heat-ratio-law/section-3#lemma-3.7) and Corollary [3.8](/research/heat-ratio-law/section-3#corollary-3.8) give $\Delta_{n}=0$ and, on valid data for trials passing nonnegativity,

$$
m<n\ \Longrightarrow\ \Delta_{m}\ge2/B_{0},\qquad m>n\ \Longrightarrow\ \Delta_{m}\le-2/B_{0}.
$$

Indeed the first log in ([36](/research/heat-ratio-law/appendix-a#eq-36)) is nonincreasing, and for successive integers $m,m+1$ in the search interval, $\log(hm)-\log(h(m-1))=\int_{m-1}^{m}\mathrm{d}x/x\ge1/B_{0}$. Compute an approximation with absolute error below $1/(4B_{0})$. If its modulus is at most $1/B_{0}$, propose $m$ and stop. For a larger positive value search to the right, and for a more negative value search to the left. Each unsuccessful trial discards the midpoint and at least one side. At most $O(1+\log B_{0})$ tests suffice. On invalid data the procedure may exhaust the interval or propose an incorrect order. The subsequent exact tests still decide membership.

The next two steps justify the cost and accuracy at each midpoint. *An exact sign test.* On $X=e^{it}$, write $T_{m}(X)=F(\cos t)$ by the recurrence $C_{0}=1,\ C_{1}= x,\ C_{j+1}=2xC_{j}-C_{j-1}$ for $C_{j}(\cos t)=\cos jt$. The coefficient sums in absolute value grow at most as $3^{j}$ by induction. Clearing the common denominator $mq$ thus leaves degree at most $b$ and polynomial coefficient bit lengths. Since $F(1)=1$, nonnegativity on $[-1,1]$ is equivalent to the absence of an odd-multiplicity root in $(-1,1)$. A sign change at the left endpoint alone is harmless.

By rational factorization form the squarefree product $G_{*}$ of the distinct irreducibles occurring to odd powers, removing the factors $x-1,x+1$ if present. A constant passes. Otherwise in $E=\mathbb{Q}[x]/(G_{*})$ use the two quadratic forms

$$
u\longmapsto\operatorname{Tr}(u^{2}),\qquad u\longmapsto\operatorname{Tr}((1-x^{2})u^{2}).
$$

Here the trace is that of multiplication on $E$. We use the univariate Hermite signature theorem [[27](/research/heat-ratio-law/references#ref-27), Theorem 5.1.3] in the following elementary form. The number of roots of $G_{*}$ in $(-1,1)$ is half the sum of the two signatures (positive index minus negative index). Indeed after extending to $\mathbb{R}$, the Chinese remainder theorem gives one real coordinate per real root $\alpha$, contributing 1 and $\operatorname{sgn}(1-\alpha^{2})$, and one complex coordinate per nonreal conjugate pair. In such a coordinate both forms are of the shape $2\Re(az^{2})$, $a\neq0$, with one positive and one negative direction. Squarefreeness and endpoint removal are used here.

For $d_{*}=\deg G_{*}$, the power basis needs traces of powers through $2d_{*}$ of the multiplication matrix of $x$. Clearing its denominators once, the $k$-th power has denominator dividing the $k$-th power of that common denominator. For $k\ge1$ each numerator is a sum of at most $d_{*}^{k-1}$ products of $k$ cleared entries. This bounds the bit lengths polynomially. Symmetric elimination uses a nonzero diagonal pivot if possible. When all diagonals vanish, a nonzero off-diagonal entry $a$ gives an invertible block $(\begin{smallmatrix}0 & a \\ a & 0\end{smallmatrix})$ of signature zero. Stop at a zero matrix. Splitting off a pivot by congruence adds its signature and leaves the Schur complement. After simultaneous permutations each remaining entry is a bordered minor divided by the determinant of the eliminated block, by the block determinant identity. Clear denominators of the original matrix and reduce fractions after each operation. The determinant bound by a product of column norms gives polynomial bit lengths also for these operations. *Computing the logarithmic mean with controlled error.* Dégot, Hohl and Jenvrin [[28](/research/heat-ratio-law/references#ref-28), Section $2$] approximate Mahler measure by coefficient norms of Graeffe iterates, using the Euclidean and Bombieri norms. We use the maximum coefficient norm and bound the effect of normalization and rounding at each step to certify the integer decision in ([36](/research/heat-ratio-law/appendix-a#eq-36)). No separation of individual roots is required. Write $N=2b$ and let $\|f\|$ be the maximum coefficient modulus for real polynomials of degree at most $N$, padding with zeros. The Graeffe operation

$$
(\mathcal{G}f)(z)=f(\sqrt{z})f(-\sqrt{z})
$$

is a polynomial of degree at most $N$, since odd powers of $\sqrt{z}$ cancel. The roots are squared with multiplicities and the absolute leading coefficient is squared, so $\mathcal{M}(\mathcal{G}f)=\mathcal{M}(f)^{2}$. For nonzero $f$,

$$
2^{-N}\|f\|\le\mathcal{M}(f)\le(N+1)\|f\|.\tag{37}
$$

Indeed each coefficient is a sum of at most $2^{N}$ root products times the leading coefficient, each bounded by $\mathcal{M}(f)$. The upper bound follows from Lemma [3.7](/research/heat-ratio-law/section-3#lemma-3.7) by bounding $|f|$ on the circle.

For $\|u\|=1$ put $\sigma(u)=\|\mathcal{G}u\|$ and $\mathcal{A}(u)=\mathcal{G}u/\sigma(u)$. Then

$$
\dfrac{4^{-N}}{N+1}\le\sigma(u)\le N+1,\qquad \|\mathcal{G}u-\mathcal{G}v\|\le2(N+1)\|u-v\|
$$

for unit-norm $u,v$. The first lower bound follows from ([37](/research/heat-ratio-law/appendix-a#eq-37)) applied before and after squaring. The other bounds follow by coefficient convolution, subtracting products one factor at a time. For positive $x,y$, $|\log x-\log y|\le|x-y|/\min(x,y)$. Normalizing two vectors costs at most twice their distance divided by the smaller norm, by adding and subtracting one vector at the other scale. Thus with $\Lambda=4(N+1)^{2}4^{N}$,

$$
\max\{\|\mathcal{A}(u)-\mathcal{A}(v)\|,|\log\sigma(u)-\log\sigma(v)|\}\le\Lambda\|u-v\|.
$$

Set $f=f_{m}$, $u_{0}=f/\|f\|$, $u_{i+1}=\mathcal{A}(u_{i})$. Iterating the squaring identity gives

$$
\log\mathcal{M}(f)=\log\|f\|+\sum_{i=0}^{K-1}2^{-i-1}\log\sigma(u_{i})+2^{-K}\log\mathcal{M}(u_{K}).\tag{38}
$$

Choose the least nonnegative integers $K,P_{\operatorname{bit}}$ in succession with

$$
2^{K}\ge64B_{0}(N+1),\qquad 2^{P_{\operatorname{bit}}}\ge128B_{0}\Lambda^{K+1}.
$$

Omitting the final term costs at most $1/(64B_{0})$ by ([37](/research/heat-ratio-law/appendix-a#eq-37)). Round the coefficients of $u_{0}$, then those of every normalized iterate from the previous rounded input, to nearest multiples of $2^{-P_{\operatorname{bit}}}$. At least one entry of modulus one survives exactly and none exceeds one in modulus. A drop in degree does no harm, since every estimate uses the upper bound $N$. The norm error $e_{i}$ satisfies $e_{0}\le2^{-P_{\operatorname{bit}}}$, $e_{i+1}\le\Lambda e_{i}+2^{-P_{\operatorname{bit}}}$, hence $e_{i}\le2\Lambda^{i}2^{-P_{\operatorname{bit}}}$. The weights in the sum total less than one. Thus rounding perturbs it by at most $2\Lambda^{K+1}2^{-P_{\operatorname{bit}}}\le1/(64B_{0})$.

Evaluate each logarithm to absolute error at most $1/(64B_{0})$. Including $\log\|f\|$ and the factor two in ([36](/research/heat-ratio-law/appendix-a#eq-36)), their total error is at most $4/(64B_{0})$. With the two preceding errors we obtain $6/(64B_{0})<1/(4B_{0})$, as required.

For completeness, write a positive rational argument as $2^{j}v$, $1\le v<2$, by binary length and comparison. For both $v$ and 2 use

$$
\log v=2\sum_{i=0}^{\infty}\dfrac{z^{2i+1}}{2i+1},\qquad z=\dfrac{v-1}{v+1}\in[0,1/3].
$$

Integration of the geometric series gives the formula. The tail after $\ell$ terms is at most $3(1/3)^{2\ell+1}$. Take the least nonnegative $\ell$ with $9^{\ell}\ge128B_{0}(1+|j|)$, allowing the multiplier $j$ on $\log2$ and a final dyadic rounding of error at most $1/(128B_{0})$. Rational partial sums have polynomial bit lengths even using a product of the $\ell$ denominators. The exponent $|j|$ is bounded by the argument’s encoding length.

Finally $K=O(1+\log B_{0}+\log(N+1))$ and $P_{\operatorname{bit}}=O(\log B_{0}+(K+1)(N+\log(N+1)))$. A convolution on rounded inputs uses denominator $2^{2P_{\operatorname{bit}}}$ and numerators of $O(P_{\operatorname{bit}}+\log(N+1))$ bits before normalization. Division by the maximum and the next rounding use exact rational arithmetic. The initial data have polynomial bit lengths, and $\log B_{0}=O(s+1)$. This proves the claimed cost with the rational factorization bound below.

□

### A.2 Cost of the complete recognition procedure

**Standard algorithmic inputs.** We use the deterministic polynomial-time factorization of primitive univariate integer polynomials of positive degree into irreducibles over $\mathbb{Q}$, in the dense degree and coefficient bit length [[29](/research/heat-ratio-law/references#ref-29), Theorem (3.6)]. Rational polynomials are handled by clearing denominators and removing the integer content by gcd. Repeated factors may be retained with their multiplicities. We also use deterministic polynomial bit-time primality testing on binary integers [[30](/research/heat-ratio-law/references#ref-30), Theorems 4.1 and 5.1], with the published correction [[31](/research/heat-ratio-law/references#ref-31)]. No factorization of the integer content, $q$, or $n$ is part of these calls.

**Table operations.** Input parsing, exact rational addition and gcd reduction have polynomial bit cost. A common denominator before merging is bounded by the product of the input denominators. Thus every prepared mass and $q$ has $O(s+1)$ bits, even for an unsuccessful instance that reaches the search. Equality for merging uses at most quadratically many tests in the original list length. After merging, $O(t^{3})$ queries suffice for the relation table and signs. Binary rational keys implement each such test with additions and multiplications of polynomial bit length in $L_{\operatorname{in}}$. In the oracle setting no operation constructs an unreported key. The path graphs and their directed orders are obtained by following the tabulated successors. In particular the right endpoint of a complete grid is known without a general comparison of two keys.

**Polynomial sizes.** Every run has at most $t$ sites. The degrees of input polynomials for factorization are at most $t-1$, and all auxiliary products and divisions have degree $O(t)$. A factor of a cleared integer polynomial can be taken primitive integral. Its Mahler measure is at most that of the product by multiplicativity and the lower bound one for nonzero integer polynomials. Thus ([37](/research/heat-ratio-law/appendix-a#eq-37)) bounds its coefficient bits by the parent bit height plus $O(t+\log(t+1))$. This also bounds products of selected factors with their actual multiplicities. The cleared table polynomials have polynomial bit height by the denominator bound, including the Chebyshev change in the grid test.

For a rational remainder, clear input denominators first. If the integer divisor has leading coefficient $a\neq0$, each elimination of a leading term needs at most one extra factor of $a$ in the denominator. Equivalently use pseudo-division, multiplying the current remainder by $a$ and subtracting its old leading coefficient times a shifted divisor. Each of $O(t)$ steps increases the bit height by at most the divisor’s bit height plus a constant. This bounds both successful and failed divisions, and the numerator and denominator in the scalar trial ([31](/research/heat-ratio-law/section-7#eq-31)). Integral counts after restoration have at most $O(1+\log n)$ bits since they sum to $n^{2}$. Successful nonnegative quotients have no greater total. For a remaining component of order two, the final test checks its three entries and excludes every other key.

**Numbers of trials and output.** The off-centre branch uses $O(t)$ rational factorizations and produces $O(t^{2})$ possible orders. The grid branch uses at most $O(1+\log B_{0})$ midpoint tests and proposes at most one order. The replacement branch uses one integer square root. All retained orders have bit length $O(s+1)$. Per order at most $t$ central factorizations give $O(t^{2})$ distinct trials. For each positive integer $u=M(1)>2$ test exponents from 1 through its bit length, finding integer roots by binary search and testing exact powering and primality. All operands have polynomial bit length, even by untruncated powering with these exponents. Check $u\mid n$ and $p\nmid n/u$. Consecutive powers of this $p$ up to $u$ test all required cumulative sums. No partition list is generated.

For each retained trial at most $t$ paths require division. The distinct accepted primary orders divide $n$ and are pairwise coprime. Their product divides $n$, and repeated division takes at most $\log_{2}n$ stages. The number of rank entries is bounded by $\sum_{p|n}v_{p}(n)\le\log_{2}n$. Output the primes, indices $j$ and positive multiplicities $b_{p,j}$ in binary and one key index per prime, or copy the corresponding rational key. All loops and intermediate sizes are polynomial in the specified input lengths. This completes the cost proof of Theorem [1.2](/research/heat-ratio-law/section-1#theorem-1.2).

**A combined bit bound.** Set $w=2+L_{\operatorname{in}}$, or $w=2+t_{0}+s$ for real keys. In either case $t=O(w)$. Let F$(v)$ bound the bit cost of one dense rational factorization after clearing, with degree at most $v$ and coefficient bit lengths at most $v$. Let P$(v)$ bound one primality test on $v$ bits and A$(v)$ bound one elementary integer operation (including division, comparison, copying or gcd) on at most $v$ bits. Take nondecreasing polynomial bounds, with A$(v)\ge v$. For an absolute constant $C$ a loose upper bound is

$$
O\Bigl( w^{3}\mathsf{F}(Cw)+w^{5}\mathsf{P}(Cw)+w^{7}\mathsf{A}(Cw^{4})\Bigr) ,
$$

plus $O(t_{0}^{2}+t^{3})$ oracle queries in the real-key model.

Indeed, clearing by $q$ or $mq$ and the $3^{b}$ estimate give $O(w)$-bit coefficients at every factorization, including the $O(w)$ grid tests. The above counts give $O(w^{3})$ factorizations and $O(w^{4})$ local trials in all. Each $M(1)$ has $O(w)$ bits. Its $O(w)$ possible exponents each use one primality test at most and $O(w)$ binary search steps with at most $O(w)$ multiplications per step, on at most $O(w^{2})$ bits. Per trial, even $O(w)$ separate long divisions use only $O(w^{3})$ coefficient operations. Pseudo-division needs $O(w^{2})$ bits, and successful quotients are reduced before reuse. These allowances cover preprocessing, remainder comparisons, duplicate removal by sorting prime, coefficient and key-index lists, successive divisions and output.

At each midpoint the trace matrices require $O(w)$ dense matrix products, hence $O(w^{4})$ scalar operations. A common denominator for the power-basis multiplication matrix is the leading coefficient of the primitive squarefree product. Raising it to twice the degree of $G_{*}$ clears both trace forms. Thus the cleared entries have $O(w^{2})$ bits and their minors $O(w^{3})$ bits. Elimination takes $O(w^{3})$ reduced rational operations. Finally $K=O(w)$, $P_{\operatorname{bit}}=O(w^{2})$. The $O(w)$ convolutions per midpoint each cost $O(w^{2})$ operations. Each of the $O(w)$ logarithms has an $O(w^{2})$-bit argument and uses $\ell=O(w)$ terms, so even separate powering takes $O(w^{2})$ operations per logarithm. Individual terms have $O(w^{3})$ bits and a product of their denominators has $O(w^{4})$ bits. Dyadic rounding before summing the logarithms keeps this bound. This accounts for all midpoints within the last term of the display, independently of the numerical span of the original sites.

## B What survives when only addition is known

[Web edition](/research/heat-ratio-law/appendix-b) · PDF pp. 39–40

Section [7](/research/heat-ratio-law/section-7) can be used even without sign labels if the observation contains both members of each opposite pair. This is a statement about an additive experiment. No exponential map is needed in its target. For comparison, finite subsets of torsion-free abelian groups admit Freiman isomorphisms into the integers [[32](/research/heat-ratio-law/references#ref-32), Chapter 2, Lemma 3.4 of the lecture notes]. Here only relations $x+y=z$ on the labels are supplied, and we must also reject unrealizable diagrams.

**Theorem B.1 (Recognition on abstract labels).**

Let $A$ be a nonzero torsion-free abelian group. Use the original nonself sampling and replace the positive increments by nonzero $c_{p}\in A$, reporting the differences $E(\psi)-E(\chi)$. Give distinct abstract labels for the support augmented by zero, a distinguished zero, all rational masses and the complete relation recording exactly which triples satisfy $x+y=z$. These data determine the group type, its order and the opposite pair of rate labels $\{c_{p},-c_{p}\}$ at each prime. Independent sign choices are invisible. Recognition of such tables and construction of an integer realization take deterministic polynomial bit time in the explicit input length.

*Proof.*

We first justify transporting the data along a map of labels. Before evaluation at the rates the difference vectors fill the box $\prod_{p}([-a_{p},a_{p}]\cap\mathbb{Z})$, adjoining the zero vector if needed. Indeed choose two levels giving the required difference at each prime. For $v\neq0$ the two indices necessarily differ. At $v=(v_{p})_{p}$ the ordered count is

$$
\prod_{p|n}\left( \sum_{j=0}^{a_{p}-|v_{p}|}m_{p,j}m_{p,j+|v_{p}|}\right) -n\mathbf{1}_{\{v=0\}}.
$$

This is invariant under flipping any coordinate signs. Consequently changing the signs of the rates independently preserves the whole table, even when nonzero vectors evaluate to zero.

A map $\phi$ to any abelian group preserving all true triples sends zero to zero and opposites to opposites. Walk from zero to $v$ inside the box by signed unit steps. Every intermediate value and every step value is a label in the augmented support. Induction using the true triples gives

$$
\phi\Biggl( \sum_{p}v_{p}c_{p}\Biggr) =\sum_{p}v_{p}\phi(c_{p}).
$$

Thus an injective assignment transports the law to the same experiment with the transported rates. This argument requires only the observed relations.

Reject malformed tables, including a lone zero, incorrect total mass, or mass nonpositive off zero or negative at zero. With $t$ labels use rational variables $X_{x}$, impose $X_{0}=0$ and all reported equations $X_{x}+X_{y}-X_{z}=0$. Forbid zero for each $X_{x}-X_{y}$ with distinct labels and for each linear form $X_{x}+X_{y}-X_{z}$ corresponding to an absent triple. Compute a rational basis $b_{0},\ldots,b_{d-1}$ for the homogeneous solution space. Reject if any forbidden form vanishes identically on it. Such a form is a rational linear combination of the equation rows. Clearing denominators would force a nonzero integer multiple of its value to vanish in every realization, which is impossible in a torsion-free group.

There are $F\le t^{3}+t^{2}$ forbidden forms. If the test passes, $d\ge1$, and on

$$
X(k)=\sum_{i=0}^{d-1}b_{i}k^{i}
$$

each forbidden form is a nonzero polynomial of degree at most $d-1$. Some integer $1\le k\le 1+F(d-1)$ avoids all their zeros. Test these integers and clear a common denominator. The basis from a nonsingular minor has polynomial bit height by the determinant bound. Since $d\le t$, powers of $k$, evaluation and common denominator clearing also cost polynomially many bits. The resulting integer assignment respects exactly the given relations, including all declared absences.

Apply Theorem [1.2](/research/heat-ratio-law/section-1#theorem-1.2) on these sparse integer keys. Any original realization would transport to this one, after making rates positive by independent sign changes. Conversely a success gives an integer model, hence a realization in $A$ by embedding the integers as multiples of any nonzero element. For a prescribed placement in $A$ realizing the diagram, the inverse label map also preserves true triples and transports the solution to that placement. By Theorem [1.1](/research/heat-ratio-law/section-1#theorem-1.1) every realization gives the same positive integer rates on our assignment. Reading off each rate and its opposite proves precisely the claimed label recovery.

□

The integer assignment is a realization, with no inference of an absolute numerical scale. A list of selected true additions would give less information than a complete diagram. Torsion also changes the conclusion. In $A=\mathbb{Z}/2\mathbb{Z}$ use rates 1 for $C_{2}\oplus C_{9}$ and $C_{2}\oplus C_{3}^{2}$. The first component makes both parity classes have size nine, independent of the second. Both laws have counts $144,162$ at $0,1$ out of 306, with the same addition table, although the source exponents differ.

## Contributions and verification

[Web edition](/research/heat-ratio-law/contributions) · PDF p. 40

Jeremy Rodgers conceived and developed Reflective Mathematics, Shadow Theory and the Everything Equation programme. His earlier investigations in arithmetic geometry and spectral representation supplied the setting for the finite defect experiment. He identified recurring structures across these investigations and the question of what remains recoverable from restricted observations. He set the objectives and directed and coordinated the research.

OpenAI systems used as Astra and Codex contributed substantially to mathematical exploration, formulation, proof construction, searches for counterexamples, programming, verification, literature comparison, writing and typesetting. Internal AI reviews by Astra and Opus independently proposed the logarithmic order equation. Astra’s review also developed the terminal-rank bound, a shorter powered-root proof, denominator and division arguments, the minimum spacing of the mass grids, the bounded-movement estimate and the $C_{8}$ schedule example. Opus proposed the wider comparison and the example at orders 6 and 10, and raised the computational and joint rounding questions. Subsequent AI-assisted research developed the run algorithm and certified bit analysis, added order 15 to the example and tested the proposals. In a further round of AI review, Opus proposed the rational-ratio corollary and the explicit terminal-rank reading of the extreme mass. Astra highlighted the Graeffe precedent and the need to document the computational populations. Revision 02 includes AI-assisted rederivations, adversarial proof checks, computational replay and editorial work. These assessments are internal AI reviews. No human peer review is implied.

### Data and code availability

The accompanying Revision 02 archive `Recovering_Finite_Abelian_Groups_Paper_II_Rev02_checks.zip` contains synthetic fixtures, Python source, pinned dependencies, fixture manifests and expected outputs. It is intended to accompany this paper under DOI [`10.5281/zenodo.25436470`](https://doi.org/10.5281/zenodo.25436470). After installing the listed dependencies, run `python -B replay.py` in the extracted directory. The verification uses no private research files. Section [10](/research/heat-ratio-law/section-10) distinguishes the implemented tests from the complexity theorem. All arguments needed from the private calibrated predecessor are given in Section [11](/research/heat-ratio-law/section-11).

## References

[Web edition](/research/heat-ratio-law/references) · PDF pp. 41–42

[1] J. Rodgers, *The Arithmetic–Spectral Bridge: Mathematical Foundations, Structure and Reconstruction*. The Rodgers Programme in Reflective Mathematics, Paper I, Revision 01. Zenodo (2026). [`10.5281/zenodo.25431989`](https://doi.org/10.5281/zenodo.25431989).

[2] L. Tóth, *On the number of cyclic subgroups of a finite Abelian group*. Bull. Math. Soc. Sci. Math. Roumanie **55**(103) (2012), no. 4, [423–428](https://ssmr.ro/bulletin/pdf/55-4/Toth.pdf).

[3] P. J. Cameron and H. K. Dey, *On the order sequence of a group*. Electron. J. Combin. **32** (2025), no. 2, P2.9. [`10.37236/13413`](https://doi.org/10.37236/13413).

[4] K. Kimoto, *Zetas and moments of finite group actions*. Proc. Japan Acad. Ser. A Math. Sci. **79** (2003), 128–133. [`10.3792/pjaa.79.128`](https://doi.org/10.3792/pjaa.79.128).

[5] W. R. Casper and B. Orozco, *Reconstructing rational functions on finite Abelian groups with higher autocorrelations*. Appl. Comput. Harmon. Anal. **86** (2027), 101908. [`10.1016/j.acha.2026.101908`](https://doi.org/10.1016/j.acha.2026.101908). [arXiv:2503.21022v2](https://arxiv.org/abs/2503.21022v2) (2026).

[6] U. Grimm and M. Baake, *Homometric point sets and inverse problems*. Z. Kristallogr. **223** (2008), 777–781. [`10.1524/zkri.2008.1043`](https://doi.org/10.1524/zkri.2008.1043).

[7] J. Rosenblatt and P. D. Seymour, *The structure of homometric sets*. SIAM J. Algebraic Discrete Methods **3** (1982), 343–350. [`10.1137/0603035`](https://doi.org/10.1137/0603035).

[8] M. Boutin and G. Kemper, *On reconstructing* $n$*-point configurations from the distribution of distances or areas*. Adv. Appl. Math. **32** (2004), 709–735. [`10.1016/S0196-8858(03)00101-5`](https://doi.org/10.1016/S0196-8858(03)00101-5).

[9] S. Huang and I. Dokmanić, *Reconstructing point sets from distance distributions*. IEEE Trans. Signal Process. **69** (2021), 1811–1827. [`10.1109/TSP.2021.3063458`](https://doi.org/10.1109/TSP.2021.3063458).

[10] *The exact turnpike problem in polynomial time*. Hexagon preprint, contributed by Rares-Darius Buhai (3 December 2026). [Hexagon:2612.00321v1](https://hexagonmath.org/2612.00321v1).

[11] R. Beinert and G. Plonka, *Ambiguities in one-dimensional discrete phase retrieval from Fourier magnitudes*. J. Fourier Anal. Appl. **21** (2015), 1169–1198. [`10.1007/s00041-015-9405-2`](https://doi.org/10.1007/s00041-015-9405-2). [Authors’ version](https://num.math.uni-goettingen.de/plonka/pdfs/Beinert_Plonka.pdf).

[12] T. Bendory, R. Beinert and Y. C. Eldar, *Fourier phase retrieval: uniqueness and algorithms*. Preprint (2017). [arXiv:1705.09590v3](https://arxiv.org/abs/1705.09590v3).

[13] M. A. Dritschel and J. Rovnyak, *The operator Fejér–Riesz theorem*. Preprint (2009). [arXiv:0903.3639](https://arxiv.org/abs/0903.3639).

[14] J. Bausch and T. Cubitt, *The complexity of divisibility*. Linear Algebra Appl. **504** (2016), 64–107. [`10.1016/j.laa.2016.03.041`](https://doi.org/10.1016/j.laa.2016.03.041).

[15] H. W. Lenstra, Jr., *Finding small degree factors of lacunary polynomials*. In *Number Theory in Progress*, K. Győry, H. Iwaniec and J. Urbanowicz (eds.), de Gruyter (1999), 267–276. [`10.1515/9783110285581.267`](https://doi.org/10.1515/9783110285581.267).

[16] A. Bendikov and P. Krupski, *On the spectrum of the hierarchical Laplacian*. Potential Anal. **41** (2014), 1247–1266. [`10.1007/s11118-014-9409-6`](https://doi.org/10.1007/s11118-014-9409-6).

[17] C. Smyth, *The Mahler measure of algebraic numbers: a survey*. Preprint (2007), revised 2008. [arXiv:math/0701397](https://arxiv.org/abs/math/0701397).

[18] T. Cacoullos and N. Papadatos, *Self-inverse and exchangeable random variables*. Statist. Probab. Lett. **83** (2013), 9–12. [`10.1016/j.spl.2012.06.032`](https://doi.org/10.1016/j.spl.2012.06.032). [arXiv:1204.1633](https://arxiv.org/abs/1204.1633).

[19] M. Ram Murty, *Prime numbers and irreducible polynomials*. Amer. Math. Monthly **109** (2002), 452–458. [`10.1080/00029890.2002.11919872`](https://doi.org/10.1080/00029890.2002.11919872).

[20] K. Girstmair, *On an irreducibility criterion of M. Ram Murty*. Amer. Math. Monthly **112** (2005), 269–270. [`10.1080/00029890.2005.11920194`](https://doi.org/10.1080/00029890.2005.11920194).

[21] J. Singh and S. Kumar, *A new class of irreducible polynomials*. Comm. Algebra **49** (2021), 2722–2727. [`10.1080/00927872.2021.1881789`](https://doi.org/10.1080/00927872.2021.1881789). [arXiv:1908.05587](https://arxiv.org/abs/1908.05587).

[22] A. I. Bonciocat, N. C. Bonciocat and A. Zaharescu, *On the irreducibility of polynomials that take a prime power value*. Bull. Math. Soc. Sci. Math. Roumanie **54**(102) (2011), no. 1, [41–54](https://ssmr.ro/bulletin/pdf/54-1/Bonciocat.pdf).

[23] J. W. Bober, D. Fretwell, G. Martin and T. D. Wooley, *Smooth values of polynomials*. J. Aust. Math. Soc. **108** (2020), 245–261. [`10.1017/S1446788718000320`](https://doi.org/10.1017/S1446788718000320).

[24] A. Dubickas, *Roots of unity as quotients of two conjugate algebraic numbers*. Glas. Mat. Ser. III **52** (2017), 235–240. [`10.3336/gm.52.2.03`](https://doi.org/10.3336/gm.52.2.03).

[25] E. M. Bullock and C. W. Davis, *Strong coprimality and strong irreducibility of Alexander polynomials*. Preprint (2011). [arXiv:1105.2590](https://arxiv.org/abs/1105.2590).

[26] N. García Trillos and D. Slepčev, *On the rate of convergence of empirical measures in* $\infty$*-transportation distance*. Canad. J. Math. **67** (2015), 1358–1383. [`10.4153/CJM-2014-044-6`](https://doi.org/10.4153/CJM-2014-044-6).

[27] H. Lombardi, D. Perrucci and M.-F. Roy, *An elementary recursive bound for effective Positivstellensatz and Hilbert 17-th problem*. Preprint (2014), revised 2017. [arXiv:1404.2338v3](https://arxiv.org/abs/1404.2338v3).

[28] J. Dégot, J.-C. Hohl and O. Jenvrin, *Calcul numérique de la mesure de Mahler d’un polynôme par itérations de Graeffe*. C. R. Acad. Sci. Paris Sér. I Math. **320** (1995), no. 3, [269–272](https://www.persee.fr/doc/cras_0764-4442_1995_num_320_3_28647).

[29] A. K. Lenstra, H. W. Lenstra, Jr., and L. Lovász, *Factoring polynomials with rational coefficients*. Math. Ann. **261** (1982), 515–534. [`10.1007/BF01457454`](https://doi.org/10.1007/BF01457454).

[30] M. Agrawal, N. Kayal and N. Saxena, *PRIMES is in P*. Ann. of Math. (2) **160** (2004), 781–793. [`10.4007/annals.2004.160.781`](https://doi.org/10.4007/annals.2004.160.781).

[31] M. Agrawal, N. Kayal and N. Saxena, *Errata: PRIMES is in P*. Ann. of Math. (2) **189** (2019), 317–318. [`10.4007/annals.2019.189.1.6`](https://doi.org/10.4007/annals.2019.189.1.6).

[32] I. Z. Ruzsa, *Sumsets and structure*. In *Combinatorial Number Theory and Additive Group Theory*, Birkhäuser (2009), 87–210. [Lecture notes version](https://www.math.cmu.edu/~af1p/Teaching/AdditiveCombinatorics/Additive-Combinatorics.pdf).
