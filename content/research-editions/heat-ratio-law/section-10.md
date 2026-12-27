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
