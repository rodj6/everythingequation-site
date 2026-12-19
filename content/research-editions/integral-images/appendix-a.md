Formulating the cycle calculation axiomatically in the language of measured subspaces extends the three-position loss formulas to arbitrary real depths without finite rank. These appendix results use the measured laws as hypotheses; Sections 1 through 9 remain unconditional.

The path calculation admits an extension to real depths that uses neither finite rank nor the classification of local triples. We specify the laws it requires. They are formulated in the language of the measured subspaces of Alpöge, Anonymous and Claude [1], as in the exposition [22]. This appendix uses the laws as hypotheses. The preceding finite theorems do not require an existence result for a measured system.

A.1 Relative length and the cycle

Let the rational carrier be a $\QQ$-vector space with selected subspaces of all finite powers. Require closure under finite products, sums, intersections, rational matrix images and inverse images. Dimension $\mu$ is additive on the resulting exact sequences, strictly increasing on strict inclusions and normalized to one on the unary carrier. At a fixed prime use a torsion-free abelian group $o$ in place of $H_p$. The following conditions suffice.

(1) In finite powers of $o$, the selected subgroups contain zero and the whole group and are closed under products, sums, intersections, integral images and inverse images relative to these powers. Give selected subquotients $B/C$ a nonnegative length $|B/C|_p$, possibly infinite, zero only for equality. Require additivity on exact sequences given by selected linear relations. A relation here is selected if its inverse image in the product of the two numerators is selected. In particular the image and kernel length rules hold for projections.

(2) For $s\ge0$ let $\tau_s$ be an additive semigroup of order embeddings on the selected subgroups, starting at the identity. It preserves products, sums, intersections and relative lengths, with $\tau_s B\subseteq B$. Write $P_s=\tau_s o$, and use $P_s^r$ in arity $r$. For nonzero integers $m$ require $mB=\tau_{v_p(m)}B$. For $C\subseteq B\subseteq o^r$ require recovery by truncation,

$|B/C|_p=\lim_{k\to\infty}
       \left|(B+P_k^r)/(C+P_k^r)\right|_p
       \qquad(k\text{ integral}).$

(3) The mark $L$ is order preserving, sends zero and top to zero and top, preserves products and intersections and satisfies

$\begin{aligned}
 L(S\cap T^{-1}D)&=LS\cap T^{-1}LD,& T LS&\subseteq L(TS),\\
 LS\cap P_s^r&=\tau_s LS,&
 |LS/\tau_s LS|_p&=s\mu S
 \end{aligned}$

for the indicated arity and integral matrices $T$. Rational matrices in equations may be cleared of denominators before taking marks. We only use inverse images for the resulting integral relations.

(4) For the three labels require $L(U_i+U_j)=LU_i+LU_j$ for each pair. Assume finite losses $|L(TS)/T LS|_p$ on the generated inputs used here. For a weighted sum over all primes assume their summability with weights $\log p$.

Write $\bar S_s=(LS+P_s^r)/P_s^r$. The formulas (3.4), using normalized lengths, define $\alpha(s),\zeta(s)$ at every real $s\ge0$. The clipped insertion cost in (5.2) uses $\tau_s C_i$ in place of $p^k C_i$.

Theorem A.1 (Measured cycle)

Under the four conditions above, for every $N\ge2$ the three positions in (6.2) have costs

$\alpha(s),\qquad
       t\min(s,a')+\zeta(\min(s,a')),\qquad
       \zeta(a'+s)-\zeta(a'),\qquad a'=v_p(N).$

All remaining positions cost zero at every depth, and (6.3) holds with the stated weighted summability.

Proof

We give the transfer in detail because a real translation of subgroups need not be multiplication by an element. A marked pair sum reduces to the sum of the two reduced marks. The recomputed intersection contains the reduced mark of the rational intersection. By additivity, their lengths are equal, so they coincide. With $K_U$ as in the proof of Theorem 6.1, the sum of the two reduced pair intersections through $U$ therefore has length

$s\bigl(\mu(U\cap V)+\mu(U\cap W)\bigr)
       -\bigl(sa+\alpha(s)\bigr)=s\mu K_U-\alpha(s).$

Thus $\alpha(s)$ is the clipped deficiency of $L(U\cap V)+L(U\cap W)$ in $LK_U$. The other profile is the clipped deficiency of $LU+LV+LW$ in $LZ$. Both recover their finite limits. In particular there is no assumption of equality for either of these two sums.

The identity (5.3) uses just the two gain calculations in the quotient by the floor. The path assignments, the integral shear, the decompositions in (6.4) and the solution of the rational equation leading to (6.6) are unchanged. The shear and its inverse act on every floor since the floor is a product of a subgroup. In the earlier signed equation the ambiguity lies in the reduction of $LK_U$ by the pair result. Its sufficiency uses an independent $LK_U$ input and adjustment by an element of $LU\cap P_s$, as in that proof. All these operations are expressed by finite systems of integer equations, memberships and auxiliary variables, so their graphs and the subquotient maps are selected. In particular no splitting of the carrier is being used.

For the closing step, the preimage of $D'_s=\bar U_s\cap\bar C_s$ is $B_s^*=(LU+P_s)\cap(LC+P_s)$. If $s>a'$, purity and the translation rules give

$B_s^*\cap P_{s-a'}=\tau_{s-a'}B_{a'}^* .$

For instance $(LU+P_s)\cap P_{s-a'}=\tau_{s-a'}LU+P_s$. The kernel of $N$ on the interval is the part at $P_{s-a'}$. Indeed if $Ny\in P_s=N P_{s-a'}$, cancellation suffices. Its intersection with $D'_s$ therefore has length $|D'_{a'}|_p$. The part of $\overline{K_U}_s$ at $P_{a'}$ comes from $N LK_U$ and has length $(s-a')\mu K_U$. For $s\le a'$ the whole interval is killed by $N$. These statements give exactly the closing computation in (6.5) with real depths.

For the first release replace $p^k LB,p^{a'+k}LZ$ by $\tau_s LB,\tau_{a'+s}LZ$. The latter is exactly $N\tau_s LZ$, as required by the anchor equation. The excess length is again that of

$\frac{(J'\cap\tau_{a'+s}LZ)+\tau_s J'}{\tau_s J'},
                   \qquad J'=LB+LC .$

The decomposition map in the finite proof works because $\tau_s J'=\tau_s LB+\tau_s LC$ and $LC\cap\tau_s LZ=\tau_s LC$. The identity $|J'/\tau_s J'|_p=sz$ follows by computing $|LZ/\tau_s J'|_p$ via $J'$ and via $\tau_s LZ$, cancelling the finite length $|LZ/J'|_p$ against its translate. The two image lengths at the deeper floor are $(s+a')z-\zeta(s+a')$ and $a'z-\zeta(a')$, the latter by translation. Their difference subtracted from $sz$ gives the asserted release cost. The subsequent independent constraints are marks, hence give no further costs. Recovery and summability finish the proof.

A.2 Transfer of arbitrary orders under a representation hypothesis

There is also a useful sufficient hypothesis for the formulas beyond this cycle. For a fixed prime suppose given one probability measure on the following ordinary labelled diagrams over $\ZZ_p$: the eight rank-one cells, the rank-two triangle, and the rank-three lines and planes of (5.10) with $m=p^j,\ j\ge1$. For the latter use their original integral frames, equivalently the transformed lattices with their coordinate labels. Require that the expected value of $j$, set to zero on the other diagrams, be finite. The observations to be represented are the following.

(1) Rational ranks of finite expressions in the three labels using homogeneous linear equations and projection, computed on the diagrams over $\QQ_p$.

(2) At every positive integer depth, lengths of formulas in reductions of the labels, using finite systems of integral linear equations, membership conditions and projection.

Assume the answers on the given system equal the expectations of the ordinary answers divided by the ambient rank of each diagram. Use a common diagram throughout each expression. This hypothesis only specifies bounded-depth local tests on the original labels. It does not assume the answer for insertion after saturation.

Corollary A.2

With this representation hypothesis and the preceding mark laws, Theorem 5.1 and Corollary 5.2 hold for arbitrary finite ordered lists in the measured system. The numerical equivalences in Theorem 5.3 also hold for two such systems with identical rational data. These assertions concern integer depths and full losses.

Proof

It suffices to recover the reduction of the mark of a prefix in the sense of lengths. The rational prefix is $T X$ for an integer matrix $T$ on a product $X$ of original labels, full and zero spaces. Put $D=L(TX),\,E'=T LX$ and $\delta(l)=|D/(E'+p^lD)|_p$. At fixed $k$ take the reductions modulo $p^k$ of all $y\in o^r$ satisfying

$p^b y\in E'+p^{b+k}o^r .$

This is a test entirely at depth $b+k$. Encode the projected answer by $p^b y$ there. The map from depth $k$ so defined is injective by cancellation, and the graph is an integral relation. Its result lies in $\bar D_k$, where here $\bar D_k$ denotes the reduction of $D$. Indeed the representative in $E'$ lies in $D\cap p^bo^r=p^bD$, so one may cancel $p^b$. The missing length is

$\left|\frac{p^bD}{(E'\cap p^bD)+p^{b+k}D}\right|_p
                    =\delta(b+k)-\delta(b)\longrightarrow0 .$

This follows by comparing the two quotients of $D$ and using the finiteness of the image defect. To test membership of $vy$ in this approximation one simply adds the appropriate equations with the same floor. Taking an inverse image changes length by at most the missing length, by rank-nullity. This proves convergence in (5.3). The same limits hold on the ordinary diagrams. Their normalized output lengths at depth $k$ are bounded by $k$ times the output arity, so bounded convergence applies. Monotone convergence then gives the full insertion costs.

The field decomposition gives the expected Boolean weights and triangle weight by evaluating the stated dimensions. Each normalized rank-three line summand contributes $\min(j,k)/3$ to $\zeta(k)$, each plane summand the same to $\alpha(k)$. Thus averaging the proof of Theorem 5.1 gives exactly (5.9). The first-moment assumption permits the signed differences of volume exponents there. Telescoping and the two orders on three rows, the four-row experiment, the empty-row construction and Theorem A.1 give the remaining assertions. For sufficiency at clipped depths, second differences of each profile give the probability of every positive exponent divided by three. The remaining weights follow by subtracting the resulting rational block contributions from the rational dimension data. Hence the required normalized expectations agree.

The probability measure may depend on the prime. The corollary does not require an internal decomposition of the measured carrier into summands or a joint law on different primes.

A.3 A centred arithmetic plane

We describe explicitly how the triangle can arise from filtrations. Assume in addition the following binary instances of the field and disjoint-block laws of [22], in the notation of that exposition. The positive full direction on one bit, in units of $\sqrt{\log 2}$, has standard normal upper tails. Its negative direction is opposite, with the joint Gaussian law of $(G,-G)$ for a standard normal $G$. Upper cuts of opposite directions at reflected levels are therefore complementary, by atomlessness and strictness. Disjoint bits have the product dimension rule for generated subspaces. Sums on disjoint bits give the flag sum, whose cut is the left-continuous join of the intersections of cuts at levels with the prescribed sum. Renamings of the four words act on these flags and preserve dimension. Assume the three cuts below have clean pair joins on their marks.

Take the normalized contrast between the two bits, the reverse contrast, and the contrast obtained by replacing the first-bit partition by the exclusive-or partition under a four-word renaming. Here the contrast for a binary partition on the two-bit block is its positive elementary path translated by $-1/2$ on that block, then dilated by $\sqrt{2/\log 2}$. In particular it depends only on the partition. For the first bit this path is the disjoint sum of the positive direction on that bit and the negative direction on the second, divided by $\sqrt2$ in standard normal units. Indeed its positive half tests the first bit, and its negative half allows changes only in the second bit. Reversing the bits interchanges the signs.

Proposition A.3

The cuts of these three contrasts at zero have mass $1/2$, and every pair is complementary, both rationally and on marks. For this triple the loss in the measured cycle is $v_p(N)/2$ at each prime. Every ordered integral-column test on the three cuts has the corresponding ordinary triangle lengths divided by two.

Proof

For the first two cuts take a finite grid in each bit. The opposite flags split the unary carrier into grid intervals. An interval is the intersection of a positive cut and the opposite cut at the reflected upper endpoint. The complementarity at each threshold and nesting give the direct sum by successive splitting. The two grids refine to a direct sum of rectangle intersections. Indeed these intersections are independent first by one grid and then by the other, and their masses sum to one by the product rule. On a rectangle of levels $x,y$ the two contrast scores are bounded by the ranges of $(x-y)/\sqrt2$ and $(y-x)/\sqrt2$, respectively. Here is a precise justification that also applies to the sum of the two positive directions. For a cut at level $c$, the rectangles whose infimum score exceeds $c$ lie in the cut by the flag-sum rule. For any $\varepsilon>0$ the cut is contained in the sum of the rectangles whose supremum score is at least $c-\varepsilon$. Indeed each intersection defining the join at the relaxed level lies in the corresponding sum, by bounding both coordinate cuts by grid endpoint cuts and expanding them in the common decomposition. Taking finer grids, sending the outer endpoints to infinity and then letting $\varepsilon$ decrease to zero proves the normal law by the product rule. The limiting boundary has probability zero. The argument also gives the joint mass with a coordinate cut by including its threshold in the grid.

In particular each rectangle strictly on one side of the diagonal belongs to the corresponding zero cut. The sum of their masses tends to one by truncation and mesh refinement, since two independent normal variables coincide with probability zero. Each side has limiting mass $1/2$. The two cuts have mass $1/2$ by the normal difference law, and their join is full by strictness, so their intersection is zero. Any two of the three partitions are the coordinate partitions after a permutation of the four words. This proves all three rational assertions. Cleanness and preservation of intersections give the corresponding integral ones.

Use the first two labels as complementary axes. The third is the graph of an isomorphism since each axis projection restricts to a bijection on it. On marks the same equations give the graph isomorphism between the two marked axes. These identifications are selected. Decompose a vector as the sum of its two components and impose membership of their sum in the third label to obtain the graph. Uniqueness of decomposition and the literal pair splittings show that these operations commute with the marks. For any rational coefficient subspace in the resulting doubled coordinates, express it by a kernel of integral equations. The transformed mark is the same kernel on copies of the first marked axis. To see this directly, the forward and inverse coordinate maps are selected relations with the same marked graphs, obtained by intersections and inverse images of the three labels. On a tuple in a marked subspace the unique decomposed tuple belongs to the marked graph restricted to that subspace by the intersection law. Projection gives the required inclusion in the new mark. The inverse gives equality.

Thus each insertion modulo the preceding mark is computed by ordinary coefficient matrices on copies of the first axis. Integral changes of basis and Smith reduction apply. A diagonal entry of valuation $j$ has length cost $j/2$ by purity of that axis. This proves the last assertion, and either the triangle computation or Theorem A.1 gives the stated cycle loss.

There is a distinction between this calibration at the centre and three unequal thresholds. For example, take the positive directions of the two bits and their exclusive-or, with thresholds $0,\sqrt2,\sqrt2$ in standard normal units. Assume the same product, sum and renaming laws and the mark hypotheses for these cuts. Each pair is independent and each pair sum of flags is the same full two-bit flag. Its cut at $\sqrt2$ lies in $(U+V)\cap(U+W)$, since each rectangle in either sum at that level lies in the corresponding join and the sum law has no atom there. The mass added beyond $U$ is

$\Pr\{G<0,\ G+G'\ge\sqrt2\}
     =\tfrac12 Q(1)^2,\qquad Q(x)=\Pr\{G\ge x\},$

for independent standard normals $G,G'$. Indeed $(G+G')/\sqrt2$ and $(G'-G)/\sqrt2$ are independent standard normals and the second must exceed the first, which is at least one. Subtracting at most $\mu(V\cap W)=Q(\sqrt2)^2$ gives

$t=\mu\big((U+V)\cap(U+W)\big)-\mu\big(U+(V\cap W)\big)
       \ \ge\ \tfrac12 Q(1)^2-Q(\sqrt2)^2>0.$

The last inequality follows by shifting the normal density on $[1,\infty)$ by $\sqrt2-1$, which multiplies it by at most $\exp(-1/2)$. This proves a positive coefficient of $v_p(N)$ without evaluating either correction. Complementarity at the centred cuts alone gives no reason to discard those corrections at these thresholds.
