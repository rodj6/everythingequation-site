Assume now that the integer depths are bounded by a known integer $D\ge1$. Unless specified otherwise each signed logarithm can move independently by the stated absolute error, with all weights retained. An atom consisting of several pairs can split. There is no additional flag indicating equality of two depths. Errors in evaluating the proposed labels must be allowed for in the tolerance.

**Lemma 8.1 (Curvature estimates).**

For $u\ge0$, $0<G'(u)\le1/2$ and $0<-G''(u)\le1/4$.

$$
\text{\textit{For }}0\le u\le1\text{\textit{,}}G'(u)\ge1/4\text{\textit{ and }}-G''(u)\ge1/16\text{\textit{.}}
$$

*Proof.*

Use the tilted mean and variance above. The variance is bounded by the mean square deviation from $1/2$, at most $1/4$. Integrating from $G'(0)=1/2$ gives the derivative bounds. For $0<u\le1$ direct differentiation gives

$$
-G''(u)=\dfrac{1}{u^{2}}-\dfrac{1}{(2\sinh(u/2))^{2}}\ge\dfrac{1-(1+u^{2}/24)^{-2}}{u^{2}}\ge\dfrac{2}{24(1+1/24)^{2}}>\dfrac{1}{16}
$$

by the first two terms of the hyperbolic sine series. Use continuity at zero.

□

**Theorem 8.2 (One short interval).**

At $T=D^{-2}$ distinct signed log labels, including a single label for ties, have separation at least $1/(16D^{4})$. Thus absolute error strictly below $1/(32D^{4})$ permits the full inversion of Theorem [7.2](/research/arithmetic-spectral-bridge/section-7#theorem-7.2), with its exceptions. At this duration the order for individual labels is sharp.

*Proof.*

For index difference $k>0$, integration of $1/2-u/4\le G'(u)\le1/2$ gives

$$
\dfrac{kT}{2}-\dfrac{T^{2}D^{2}}{8}\le L_{T}(a,a+k)\le\dfrac{kT}{2}.
$$

The bands, including zero, are at least $3T/8$ apart. Inside one band an increase of one in $a$ decreases the reading by

$$
\int_{0}^{T}\int_{0}^{kT}[-G''(Ta+s+t)]dtds\ \ge\ kT^{2}/16
$$

whenever both pairs are available. Reflecting the bands gives the negative labels. For $D\ge2$ compare $(0,1)$ and $(1,2)$. The same integral is at most $T^{2}/4$.

□

For a measured value $y$, round $2|y|/T$ to the nearest integer. The deviation from $k$ is at most $1/4+1/16<1/2$ under the stated error. Zero gives a tie. Otherwise keep the sign and search the decreasing list in that band by bisection, comparing the neighbouring labels at the end. This uses $O(\log(D+1))$ real comparisons per entry. It says nothing about the cost of obtaining every entry. For instance the series for $f_{1}(u)$ has terms $(-u)^{n}/(n+1)!$ on $[0,1]$ and alternating remainder bounded by the first omitted magnitude. If $v=(1-f_{1}(u))/(1+f_{1}(u))$, then

$$
G(u)=2\sum_{n\ge0}\dfrac{v^{2n+1}}{2n+1},\qquad \sum_{n\ge m}\dfrac{2v^{2n+1}}{2n+1}\le\dfrac{2v^{2m+1}}{(2m+1)(1-v^{2})}.
$$

These follow by integration of the geometric series. They permit interval checks with a reserved margin.

### 8.1 Adding a known summand

In holographic phase retrieval a known part of the signal allows one to extract a cross-correlation from Fourier intensities and solve a linear inverse problem [[26](/research/arithmetic-spectral-bridge/references#ref-26)]. Here an added mode also creates identifiable cross terms. Its separation from the original support lets us count them one depth at a time. Because the experiment can be normalized, we must also recover the denominator from the observed probabilities.

**Theorem 8.3 (One separated reference).**

Adjoin a single depth $6D$ by direct sum before averaging. Take $T=1/D$. Each of the four full histograms determines the original list including rank, even with signed log errors strictly below $1/(8D)$. Keep a flag if a probability experiment is undefined. The order $D^{-1}$ is optimal under independent displacements, even allowing further fixed reference modes and adaptive choices of duration and references.

*Proof.*

All old gaps have magnitude at most $G(1)\le1/2$, whereas the positive gaps to the appended mode satisfy

$$
G(6)-G(j/D)\ge\log6-1/2.
$$

A cut at $0.9$ separates the two sets under the stated error. The same cut works at depth $5D$, since $\log5-1/2-1/8>0.9$. The crossing labels are separated by at least $1/(4D)$ by Lemma [8.1](/research/arithmetic-spectral-bridge/section-8#lemma-8.1). Nearest labels therefore recover exactly the crossing bins. Their counts are $m_{j}$. For original rank $r\ge1$ their total probabilities are

$$
\dfrac{r}{(r+1)^{2}}\quad \text{ for independent draws},\qquad \dfrac{1}{r+1}\quad \text{ for nonself draws}.
$$

Both decrease strictly on these integers. Once $r$ is known, multiply the bins by the corresponding denominator of the pair law. Absence of crossings, including an undefined nonself law for the single appended mode, gives $r=0$.

To bound the possible precision, compare the original singletons $D$ and $D-1$ for $D\ge2$. Match all pairs by index after each addition. At every duration the displacement of a crossing is at most

$$
G(TD)-G(T(D-1))\le\log(D/(D-1)),
$$

since $G'(u)=1/u-1/(e^{u}-1)<1/u$ for $u>0$. All other pairs agree. Pairwise midpoints give a common report at half this bound. With identical reports at every preceding step a choice based on the past is the same for both sources, so the construction continues. This lower bound uses the freedom to split coincident readings.

□

If the crossing total and each crossing probability are measured with errors, a rank cap $B\ge1$ gives a further simple rule. Require the total error to be less than half the minimum separation of the corresponding displayed values at $1,\ldots,B$ together with zero. After rounding the total to find $r$, require the error of each bin times the pair denominator to be strictly below $1/2$. Both conditions hold for errors below a sufficiently small absolute multiple of $B^{-2}$. Indeed adjacent independent totals differ by $(r^{2}+r-1)/((r+1)^{2}(r+2)^{2})$, and adjacent nonself totals by $1/((r+1)(r+2))$. A bound for each bin alone need not give the required bound for their sum.

**Proposition 8.4 (Unrestricted integer lists).**

For one fixed direct-sum experiment with integer reference depths at known rational $T>0$, with no depth or rank cap, three distinct appended levels are necessary and sufficient for uniform recovery with counts or nonself probabilities. With independent probabilities no fixed finite addition guarantees the rank.

*Proof.*

Three distinct levels guarantee the triangles in Theorem [7.2](/research/arithmetic-spectral-bridge/section-7#theorem-7.2). Subtract the known multiplicities. If the references occupy at most two levels, include them in a set of exactly two. Choose distinct total multiplicities at those levels, each larger than every reference multiplicity. Exchange them, then subtract the fixed references in both cases. This gives different admissible original lists with identical augmented reports. For independent draws one can replicate any nonempty augmented list and then subtract the same references.

□

The single-experiment hypothesis matters. For instance with all-pairs counts one can compare the readings before and after adding one depth zero. Subtract the count histograms. Every new positive log $G(Tj)$ has count $m_{j}$ for $j>0$, and the increase in ties is $2m_{0}+1$.

**Proposition 8.5 (Reading a scalar image).**

Over $\mathbb{Z}/p^{K}\mathbb{Z}$, $K\ge1$, take only the nonzero Smith axes of a map into one coordinate. Suppose one may append a unit axis and read nonself counts at $T=1/K$. The image ideal is then determined with absolute log error strictly below $1/(8K)$. The same holds if one reads an integral lift before truncation.

*Proof.*

The zero image has no axis, and after adding the unit there are no nonself pairs. Otherwise the original axis has depth $j<K$ and the two log readings are $\pm G(j/K)$, both zero for a unit. Adjacent nonnegative labels through $K$ are separated by at least $1/(4K)$ by Lemma [8.1](/research/arithmetic-spectral-bridge/section-8#lemma-8.1). Read the absolute value of either entry and round to the nearest label, giving $p^{j}$ times the ring. For an integral lift even a zero residue can have a finite depth $j\ge K$. Clip every reading in absolute value above ($G((K-1)/K)+G(1)$)$/2$ to the zero ideal. Monotonicity and the same spacing at the boundary justify this rule. A missing lift axis again gives no pairs.

□

Here the reference is available inside the ring. A depth $6K$ would vanish there. The direct sum and the choice of scalar composite are extra operations. An isolated single axis has no nonself pairs at any depth, and all its self ratios are one.

For comparison, two separate durations without any extra summand suffice at a different precision. For independent draws from a nonempty list the target is the normalised law modulo the singleton and exchange ambiguities in Theorem [7.2](/research/arithmetic-spectral-bridge/section-7#theorem-7.2). At $1/D,2/D$ a log tolerance strictly below $1/(4096D^{2})$ suffices for this target with exact weights. Appendix [C](/research/arithmetic-spectral-bridge/appendix-c) proves the bound, the obstruction to attaining this order with one unmarked duration, and the distinct costs when only sampled ratios are available.
