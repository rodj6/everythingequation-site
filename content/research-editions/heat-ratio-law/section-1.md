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
