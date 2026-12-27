By a histogram we mean a finite measure giving the exact weight at each distinct value. No pair labels are supplied. There are four conventions. We can count all ordered index pairs or only the ordered pairs of distinct indices, called *nonself* pairs. Dividing these counts by their totals gives respectively the law of two independent uniform draws with replacement and the law of two uniform draws without replacement. In all conventions we retain equal values contributed by distinct indices. We call every occurrence of ratio one a tie.

**Relation to distance reconstruction.** For independent draws at locations $x_{i}=G(Te_{i})$ of masses $q_{i}$, the signed log record is the autocorrelation $\sum_{i,j}q_{i}q_{j}\delta_{x_{j}-x_{i}}$. For equal masses on distinct points its positive part, rescaled, is the distance multiset of the turnpike problem [[37](/research/arithmetic-spectral-bridge/references#ref-37)]. Equal autocorrelations give homometric sets [[17](/research/arithmetic-spectral-bridge/references#ref-17)]. Rosenblatt and Seymour [[41](/research/arithmetic-spectral-bridge/references#ref-41)] also treat integer-weighted point masses and characterize homometry by factorization. One such record is invariant under translation and reflection in the chosen coordinate. Generic reconstruction up to congruence from distances [[27](/research/arithmetic-spectral-bridge/references#ref-27)] leaves exceptional configurations, and the one-dimensional sparse phase retrieval criterion in [[40](/research/arithmetic-spectral-bridge/references#ref-40), Theorem 2] assumes no collisions between nonzero differences and distinguishes the six-point case. See Example [7.5](/research/arithmetic-spectral-bridge/section-7#example-7.5).

For a fixed duration the pair function $G(Ty)-G(Tx)$ is both anti-monotone and a sum of two one-variable functions in the terminology of Chen, Huang and Kannan [[28](/research/arithmetic-spectral-bridge/references#ref-28), §2.4]. Their general reconstruction problem asks for realizations of a collection of pair values. We first exploit the special integer labels to identify a pair from one value. Theorem [7.7](/research/arithmetic-spectral-bridge/section-7#theorem-7.7) then uses *two* functions on the same finite nonnegative real support. Both records may have collisions. We recover the absolute positions when at least two levels occur, and also resolve the weights subject to the stated conventions.

### 7.1 A single arithmetic window

The condition on a known $T>0$ for single-edge recovery is injectivity of $(a,b)\mapsto L_{T}(a,b)$ on integer pairs $0\le a<b$. Indeed a collision gives two different binary lists, each with one copy of either endpoint, with identical histograms under all four conventions. We first give an explicit class of durations with the required injectivity.

**Lemma 7.1 (Endpoint decoding).**

For known rational $T>0$ each ratio above one in the averaged experiment determines its two nonnegative integer depths in order.

*Proof.*

The numerator has the smaller depth $a$, the denominator depth $b>a$. Put $z=e^{-T}$. Write $T=d/q$ with $d,q$ positive integers. If $z$ were algebraic, $e^{d}=z^{-q}$ and hence $e$ would be algebraic, contrary to Hermite’s theorem [[15](/research/arithmetic-spectral-bridge/references#ref-15)], proved in Lemma [B.1](/research/arithmetic-spectral-bridge/appendix-b#lemma-B.1). From ([9](/research/arithmetic-spectral-bridge/section-6#eq-9)),

$$
R_{0b}=\dfrac{Tb}{1-z^{b}},\qquad R_{ab}=\dfrac{b}{a}\dfrac{1-z^{a}}{1-z^{b}}\quad (0<a<b).
$$

Equality of two such values would give an identity of rational functions over $\mathbb{Q}$, by clearing the nonzero denominators. Only the first family has a pole at one. Its constant term at zero is $Tb$. In the second family the constant term gives $b/a$, and the first nonconstant term has degree $a$, since $1/(1-z^{b})=1+z^{b}+\cdots$. These data fix both integers.

□

The same argument about $z$ shows that even a single exact *unnormalised heat trace* $P(e^{-T})$ determines the polynomial in this arithmetic regime. This is a uniqueness statement. An additional depth $j$ changes that reading by $e^{-Tj}$. With no depth cap there is no uniform positive tolerance for this test. Ratios remain available when the readout is given only up to a positive scalar. Multiplying it by that scalar changes the trace but cancels in every ratio. The problem is to identify the type from this reduced record, even after losing the pair labels. There is no uniform separation here either. For fixed $T>0$ the binary lists $(j,j+1)$ have gaps tending to zero as $j\to\infty$, since $G(u)-\log u\to0$.

**Theorem 7.2 (Complete fibres of one averaged histogram).**

Assume nonnegative integer depths, the full matrix experiment and a specified convention above. Take a known rational $T>0$ or, more generally, any known $T>0$ with injective positive gap map on the allowed integer pairs. For each ratio above one decode $a<b$ and write $w_{ab}=w_{ba}$ for the weight of that *one* ratio, without adding its reciprocal. When there is an unequal pair, the union of all decoded endpoints is the support.

With at least three occupied depths put

$$
x_{a}=\sqrt{w_{ab}w_{ac}/w_{bc}}\qquad (a,b,c\text{\textit{ distinct and occupied}}).\tag{11}
$$

In either count convention $x_{a}=m_{a}$. For independent draws $x_{a}=m_{a}/r$, with precisely the common multiplicity scale lost. For nonself probabilities,

$$
x_{a}=\dfrac{m_{a}}{\sqrt{r(r-1)}},\qquad s=\sum_{a}x_{a},\qquad r=\dfrac{s^{2}}{s^{2}-1}.
$$

In particular even the rank is recovered in the last experiment.

With two occupied depths the counts determine the unordered multiplicities and independent draws determine the unordered fractions. For nonself probabilities, writing $w$ for the weight above one, the fibre consists of every integer $r\ge2$ for which

$$
X^{2}-rX+wr(r-1)=0\tag{12}
$$

has two positive integral roots, counted with multiplicity, in either assignment to the two depths.

A single occupied depth has arbitrary location. A nonempty count histogram gives the rank. A probability concentrated at one permits every rank in its domain. The all-pairs count is empty exactly at rank zero, the nonself count at ranks zero and one. The two probability laws require respectively $r\ge1$ and $r\ge2$.

*Proof.*

The all-pairs total and tie count are $r^{2}$ and $\sum_{a}m_{a}^{2}$. Removing the self pairs subtracts exactly $r$ from both. Every *oriented* unequal edge still has count $m_{a}m_{b}$ by Proposition [6.4](/research/arithmetic-spectral-bridge/section-6#proposition-6.4). Positive counts connect every two occupied levels. Injectivity, guaranteed at rational duration by Lemma [7.1](/research/arithmetic-spectral-bridge/section-7#lemma-7.1), separates different positive edges, with reciprocation giving the other orientation. Thus the edge weights are products of the factors listed in the theorem. Three vertices give ([11](/research/arithmetic-spectral-bridge/section-7#eq-11)) by cancellation and positivity. In the nonself probability case $s^{2}=r/(r-1)$, giving the asserted inverse. In the independent case rational fractions give a least integral vector by clearing denominators and removing the common divisor.

For two vertices a nonzero total count gives $r$ from $r^{2}$ or $r(r-1)$. Hence sum and product fix the unordered pair. For independent draws the sum is one and the product is $w$. In the remaining case the product of the counts at a proposed rank is $wr(r-1)$. Either assignment of the two roots gives the same positive weight, its reciprocal counterpart and remaining tie probability $1-2w$. A strictly decreasing readout has no unequal pair only when there is at most one occupied depth. The total formulas settle the empty cases.

□

This also gives a range test expressed in exact equalities. Require positive ratio locations, nonnegative weights of the stated kind, valid totals, reciprocal symmetry and decodability of every upper edge. Require completeness on the resulting vertices, consistency of all products and, after any scale choice, positive integer multiplicities. In particular independent fractions must be rational and have sum one. Check the predicted ties, including a possible zero count there. These checks suffice by forming the diagonal inclusion with entries $p^{j}$ in the recovered multiplicities and applying the forward formulas. Decodability means membership in the displayed family of Lemma [7.1](/research/arithmetic-spectral-bridge/section-7#lemma-7.1). Without a cap we do not assume a terminating rejection procedure for an arbitrary real input.

**Example 7.3 (Two distinct normalisations).**

On the same two depths the lists of multiplicities $(1,2)$ and $(2,2)$ give the same nonself probabilities, each oriented edge and the tie having weight $1/3$. Their independent upper weights are $2/9$ and $1/4$. At $w>1/4$ the discriminant in ([12](/research/arithmetic-spectral-bridge/section-7#eq-12)) forces $r\le4w/(4w-1)$. At $w=1/4$ the roots are $(r\pm\sqrt{r})/2$, giving precisely the square ranks $r\ge4$. After deleting ties and conditioning on an unequal pair the two orientations have probability $1/2$ each for every binary split. At three or more levels this conditioning still leaves the fractions, by normalising the common multiple returned by ([11](/research/arithmetic-spectral-bridge/section-7#eq-11)).

**Example 7.4 (Reading the inclusion back).**

At $p=2$ take $\operatorname{diag}(1,2,4,4)$. Write $u=1-e^{-1}$, $v=(1-e^{-2})/2$. Suppose we receive the following all-pairs counts at $T=1$, with only one side displayed, together with six ties and the reciprocals with equal counts.

| ratio above one | $1/u$ | $1/v$ | $u/v$ |
| --- | --- | --- | --- |
| count | 1 | 2 | 2 |

There are sixteen entries. The rational functions of $z=e^{-1}$ are $1/(1-z)$, $2/(1-z^{2})$, $2/(1+z)$. The two poles at one give the edges starting at zero and the constant terms distinguish their ends $1,2$. The third gives $(1,2)$. The three square roots in ([11](/research/arithmetic-spectral-bridge/section-7#eq-11)) are $\sqrt{1\cdot2/2},\sqrt{1\cdot2/2},\sqrt{2\cdot2/1}$, giving $1,1,2$. The tie check is $1+1+4=6$. Thus $P(z)=1+z+2z^{2}$, $Z$(log 2) $=2$ and

$$
(N_{0},N_{1},N_{2},N_{3},N_{4})=(0,1,3,7,11),\qquad N_{k}=4k-5\quad (k\ge2).
$$

The starting diagonal is one representative of the recovered type. Nonself counts would have retained just two ties. With nonself probabilities the sum in Theorem [7.2](/research/arithmetic-spectral-bridge/section-7#theorem-7.2) is $4/\sqrt{12}$, again giving rank four.

The opening lists $(0,2,2)$ and $(0,0,2)$ have identical ratio histograms for *every* duration and each convention. At $t=\log2$ their heat traces are $3/2$ and $9/4$. More generally, once the rank is given the single additional number $-Z'(0)=\sum jm_{j}$ resolves every one- and two-level ambiguity. At one level divide by $r>0$. At levels $a<b$ subtract $ar$ and divide by $b-a$ to get $m_{b}$. A finite collection of tolerance windows cannot have the force of the full histogram on unbounded lists. Even at rank two the integer counts in finitely many fixed windows have finite range, while the pairs $(0,b)$, $b>0$, give infinitely many different histograms.

**Example 7.5 (What averaging separates).**

Even knowledge of the two extremes and all exponential ratios can fail to fix the interior. Take Bloom’s homometric sets [[11](/research/arithmetic-spectral-bridge/references#ref-11)] as lists of depths,

$$
(0,1,4,10,12,17),\qquad (0,1,8,11,13,17).
$$

Subtracting the earlier entry from the later in each of the fifteen pairs gives $1,\ldots,13,16,17$ once each in both cases. Each therefore has the same ordered differences, including six ties, and the same exponential ratios at every time. The lists are neither translates nor reflections of each other. The averaged ratio $R_{04}$ at $T=1$ occurs in the first and cannot occur in the second by Lemma [7.1](/research/arithmetic-spectral-bridge/section-7#lemma-7.1). Both lists occur arithmetically by using the corresponding powers of any one prime.

### 7.2 What fails when the duration changes

If time is unknown, replacing $(T,j)$ by $(T/d,dj)$ for an integer $d>1$ preserves every reading of ([9](/research/arithmetic-spectral-bridge/section-6#eq-9)). Even a known real duration can fail to distinguish integer endpoints. Since $G'(0)=1/2$ by differentiation under the integral, $L_{T}(3,5)$ initially grows twice as fast as $L_{T}(0,1)$. The former tends to $\log(5/3)$, the latter to infinity. At a positive crossing the two equal-weight binary experiments agree. The change of coordinate between two durations both controls such crossings and supplies a way to distinguish the experiments.

**Lemma 7.6 (Change of duration).**

For $c>1$ the function $F(x)=G(cG^{-1}(x))$ is strictly increasing and strictly concave on $x\ge0$.

*Proof.*

For $u>0$ put $h(u)=uG'(u)=1-u/(e^{u}-1)>0$. Then

$$
F'(G(u))=\dfrac{h(cu)}{h(u)},\qquad H(u)=\dfrac{uh'(u)}{h(u)}=\dfrac{u((u-1)e^{u}+1)}{(e^{u}-1)(e^{u}-1-u)}.
$$

Both series in the last quotient start at degree three. At degree $n\ge3$ their coefficients, multiplied by $n!$, are $n(n-2)$ and $2^{n}-n-2$. Their ratios $b_{n}$ decrease strictly. The cross difference for consecutive indices is

$$
\begin{gathered} n(n-2)(2^{n+1}-n-3)-(n^{2}-1)(2^{n}-n-2) \\ =(n^{2}-4n+1)2^{n}+n^{2}+5n-2>0, \end{gathered}
$$

by checking $n=3$ and then $n\ge4$. Give $n$ probability proportional to $(2^{n}-n-2)u^{n}/n!$. Termwise differentiation of the convergent series shows that $H$ is the mean of $b_{n}$ and $uH'(u)$ is the covariance of $n$ and $b_{n}$. It is negative since twice the covariance is the mean of $(n-m)(b_{n}-b_{m})$ for independent indices. Consequently the logarithmic derivative of $h(cu)/h(u)$ with respect to $\log u$ is $H(cu)-H(u)<0$. At zero $G'(0)=1/2$, so $F'(0)=c$ by continuity.

□

**Corollary (Exceptional durations).** *Call* $T>0$ *exceptional if two distinct pairs of* *integers* $0\le i<j$ *give the same positive log gap at* $T$. *With no bound on the depths, the* *exceptional set is countable and dense in* $(0,\infty)$ *and contains no rational number. At any* *fixed finite depth cap it is finite.*

*Proof.*

At a collision the two gaps in the coordinate $x=G(Tj)$ have the same length $L>0$ and different starting points, since $G$ is strictly increasing. At every later duration $cT$ the gap starting at $x$ becomes $F(x+L)-F(x)$, strictly decreasing in $x$ by Lemma [7.6](/research/arithmetic-spectral-bridge/section-7#lemma-7.6). Hence two fixed pairs collide at most once. Counting pairs proves the cardinality bounds, and Lemma [7.1](/research/arithmetic-spectral-bridge/section-7#lemma-7.1) excludes the rational durations.

Given $0<u<v$, choose positive integers $a<b$ with $G(u)<\log(b/a)<G(v)$ by density of the rationals. For each of $T=u,v$,

$$
L_{T}(ka,kb)=\log(b/a)+\log\dfrac{1-e^{-kaT}}{1-e^{-kbT}}\longrightarrow\log(b/a)\qquad (k\to\infty).
$$

For one sufficiently large integer $k$, this gap exceeds $L_{T}(0,1)=G(T)$ at $u$ and falls below it at $v$. Continuity gives a collision in $(u,v)$.

□

Thus Lemma [7.1](/research/arithmetic-spectral-bridge/section-7#lemma-7.1) supplies a simple explicit choice of duration. At any known nonexceptional duration the same fibre calculation applies by injectivity of the integer gap labels. We next remove both the integer assumption and the need to avoid exceptional durations.

**Theorem 7.7 (Two separate averaged histograms).**

Take two known durations $T,cT$ with $T>0,\ c>1$, and the same finite list of nonnegative *real* depths in each experiment. In each convention of Theorem [7.2](/research/arithmetic-spectral-bridge/section-7#theorem-7.2) the two histograms together have exactly the fibres there, with real locations allowed. There is no identification of individual pairs between experiments. For independent draws this conclusion holds also with arbitrary positive probability weights on the finite support, the target then being the weighted law up to the listed exceptions.

*Proof.*

*Endpoints.* Use first coordinates $x=G(Tj)$, second coordinates $F(x)$. Suppose the support has endpoints $a<b$ in the first coordinate. The greatest positive log ratios are $L=b-a$ and $L'=F(a+L)-F(a)$. In each record the maximum is attained only by the two extreme levels, regardless of their multiplicities. For fixed $L>0$ the latter increment decreases strictly in $a$ by Lemma [7.6](/research/arithmetic-spectral-bridge/section-7#lemma-7.6). Thus both endpoints are known. The absence of positive gaps is already dealt with by the empty and singleton conventions.

*Deficits.* Let $q_{x}$ be the fraction or probability at $x$. For $x<y$ the contribution to the gap $y-x$ is $\kappa q_{x}q_{y}$, where $\kappa=r^{2}$ for either count, 1 for independent draws and $r/(r-1)$ for nonself probabilities. A repeated gap carries the sum of all its contributions. In the first record replace each positive gap by its deficit $L-(y-x)$ and divide its weight by the weight $\kappa q_{a}q_{b}$ of the maximum. The resulting measure on $[0,L)$ is the restriction of $A*B$, where

$$
A=\sum_{x}\dfrac{q_{x}}{q_{a}}\delta_{x-a},\qquad B=\sum_{y}\dfrac{q_{y}}{q_{b}}\delta_{b-y}.
$$

Indeed $L-(y-x)=(x-a)+(b-y)$. The restriction excludes all ties, including those between distinct indices of equal depth. Both lists begin with unit mass at zero. In the second record carry out the same division at its own maximum $L'$. The convolution on $[0,L')$ now uses the same two lists with their distances transformed by

$$
\ell(s)=F(a+s)-F(a),\qquad \rho(t)=F(b)-F(b-t)
$$

respectively. Both functions increase strictly, and $\ell(d)>\rho(d)$ for $0<d<L$ by strict concavity.

*Removing known products.* Initially only the unit entries are known. At each step form residual measures $R_{1},R_{2}$ afresh from the two deficit measures. For every known left entry at $s$ and known right entry at $t$, subtract their product at $s+t$ in the first and at $\ell(s)+\rho(t)$ in the second, when below the respective span. This subtracts each known product once, even when several occur at one atom. Both residuals consist precisely of the remaining products with at least one unknown factor.

If any entry below $L$ is unknown, it contributes with the opposite unit entry. Thus $d=\min\operatorname{supp}R_{1}$ is the least unknown distance. Write $A_{d},B_{d}$ for the masses there, taking zero for an absent entry. Then

$$
R_{1}(\{d\})=A_{d}+B_{d},\qquad R_{2}(\{\rho(d)\})=B_{d}.
$$

In the first identity a positive shift of an unknown entry would exceed $d$. In the second, unknown left distances start at $\ell(d)>\rho(d)$ or later, and only a right entry at $d$ paired with the left unit can contribute at $\rho(d)$. The two identities decide both masses even when both are positive. Each step recovers at least one new entry, so the process stops after finitely many steps. It never pairs atoms across records.

*Normalisation.* For an interior $x$ the recovered entries give

$$
\dfrac{q_{b}}{q_{a}}=\dfrac{A(\{x-a\})}{B(\{b-x\})},\qquad q_{a}=\bigl( A([0,L))+q_{b}/q_{a}\bigr) ^{-1}.
$$

This fixes all fractions. Counts give rank from their totals. In the nonself probability convention the mass at the maximum divided by $q_{a}q_{b}$ is $r/(r-1)$, fixing $r$. Without an interior point each record supplies just the two opposite gaps of equal weight and the remaining ties. The gap weight depends only on the product of the two populations and the chosen denominator, so the exchange and the rank alternatives of Theorem [7.2](/research/arithmetic-spectral-bridge/section-7#theorem-7.2) persist at both durations. Finally invert $x=G(Tj)$ to recover the actual depths.

□

**A general change of coordinate.** Let $X,Y$ be independent with the same finitely supported probability law on an interval $I$, positive at every support point. For any known strictly increasing, strictly concave $F:I\to\mathbb{R}$, the separate laws of

$$
Y-X\qquad \text{ and }\qquad F(Y)-F(X)
$$

determine that law, allowing arbitrary singleton location and exchange of binary weights. Indeed for $x<y$ and $h>0$ with $x,y+h\in I$, both $x+h$ and $y$ lie strictly between the outer points. Their convex coefficients relative to the outer points are complementary, so

$$
F(x+h)+F(y)>F(x)+F(y+h).
$$

This gives both comparisons used in the proof, for the extreme gaps and for $\ell(d)>\rho(d)$. The rest of the reconstruction up to the final change back to depths uses only order and the product weights.

For an example with repeated differences in *both* records, return to the heat coordinate change of Lemma [7.6](/research/arithmetic-spectral-bridge/section-7#lemma-7.6). For any $t>0$ use four first coordinates

$$
0,\quad t,\quad 2t,\quad x_{3}=F^{-1}\bigl( 2F(2t)-F(t)\bigr) .
$$

Here $F$ maps the nonnegative ray onto itself and $F(3t)<2F(2t)-F(t)$, so $x_{3}>3t$. The first two adjacent gaps agree in the first coordinate. The last two agree in the second. The inverse still recovers all four positions and their individual positive probabilities.

**Stability on the real ray.** For a quantitative endpoint estimate suppose $c=2$, with $Tj\in[0,1]$ for every depth $j$. Compare two supports whose first-coordinate spans are $L_{1},L_{2}\ge\lambda>0$, with starts $a_{1},a_{2}$ and second spans $M_{1},M_{2}$. If the two first spans and the two second spans each differ by at most $\eta$, then

$$
|a_{1}-a_{2}|\le27\eta/\lambda,\qquad |(a_{1}+L_{1})-(a_{2}+L_{2})|\le\eta+27\eta/\lambda.
$$

Indeed on this interval $F'\le2$ and $-F''\ge1/9$, as proved directly at the start of Lemma [C.1](/research/arithmetic-spectral-bridge/appendix-c#lemma-C.1). Shortening the longer span to the shorter one changes its second span by at most $2\eta$. Over the common length the two increments therefore differ by at most $3\eta$, and by at least $\lambda|a_{1}-a_{2}|/9$ on integrating the curvature. In original depths multiply the estimates by $4/T$ by Lemma [8.1](/research/arithmetic-spectral-bridge/section-8#lemma-8.1). If both candidates explain the same full records with each signed log displaced by at most $\epsilon$, their maxima satisfy this premise with $\eta=2\epsilon$.

For the entire law a qualitative uniform statement holds on a compact family. Fix the durations and the number of points $s\ge3$ in a bounded closed depth interval. Require all masses and all adjacent depth separations to be bounded below by a fixed positive constant. In increasing order the locations and probability weights then form a compact set. The two independent-draw laws vary continuously under weak convergence, since integration of a bounded continuous test function is a finite sum of continuous terms. The inverse is uniformly continuous for any metric inducing weak convergence on the record space. Otherwise two sequences of parameters a fixed distance apart with records approaching one another would have subsequential limits violating Theorem [7.7](/research/arithmetic-spectral-bridge/section-7#theorem-7.7). This allows repeated gaps. It gives no rate for the interior. If the separation condition is dropped, triples collapsing to two different singletons already have records converging to the same pair of point masses at zero.

**Limits of calibration.** If only $c$ is known, the same argument recovers the scaled depths $Tj$ whenever there are at least two levels. Under the integer-depth premise these numbers generate a subgroup $d\mathbb{Z}$ with $d>0$, since the integers $j$ have a positive greatest common divisor. The possible durations are exactly $d/k$ for positive integers $k$. Indeed every duration must divide $d$ in this sense by an integral linear combination, and each such division gives integer depths. The convention that the positive depths are relatively prime selects $T=d$.

One interval alone on the real ray allows a common positive translation of the first coordinates followed by inversion of $G$. The restriction to the nonnegative ray is also material. Extend the integral in ([9](/research/arithmetic-spectral-bridge/section-6#eq-9)) to real arguments. Then $G'$ is the mean of $v$ with density proportional to $e^{-uv}$ on $[0,1]$, and $G''$ is minus its variance. For $u<0$, $F'(G(u))= cG'(cu)/G'(u)>c$. This derivative tends to $c$ at zero and at minus infinity since $G'(u)= 1/u-1/(e^{u}-1)\to1$ at minus infinity. For sufficiently small $l>0$, $D(x)=F(x+l)-F(x)$ therefore satisfies

$$
D(-1)>D(-l)>cl=\lim_{x\to-\infty}D(x).
$$

A value strictly between the first two is taken on both sides of $-1$ with $x+l<0$. The corresponding two equal-weight pairs have identical gaps at both durations.
