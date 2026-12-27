A second measurement leads to an evaluation of $P$ at a positive real argument. We specify the choice of units because a change here alters the spectral parameter. This section proves the matrix specialization of [[6](/research/arithmetic-spectral-bridge/references#ref-6), Thm. 5.2] directly.

### 5.1 A minimum over rational decompositions

Let $A\in\mathbb{Z}^{n\times m}$ have rank $r>0$. Fix a distance $s>0$ between two sites, the row and column sites of the matrix. The flat value assigned to a nonzero rational matrix of rank $d$ is $s\log d$. Equivalently prescribe this value on $I_{d}$ and require invariance under rational changes of basis and zero padding, since elimination reduces every such matrix to a padded identity. In a finite decomposition $A=\sum_{\nu}A_{\nu}$ into nonzero rational matrices of the same shape set

$$
r_{\nu}=\operatorname{rank}A_{\nu},\qquad v_{\nu}=\min_{i,j}v_{p}((A_{\nu})_{ij}),\qquad \mathcal{C}_{s}((A_{\nu}))=s\log\sum_{\nu}r_{\nu}\exp(-v_{\nu}/s).
$$

Use $v_{p}(0)=+\infty$ and $v_{p}(p)=1$. The entry valuations are computed in the given integral frames. Both the flat value and the aggregation rule are prescribed. The question is whether allowing cancellations between rational pieces can drive this cost below the cost of the Smith decomposition.

**Theorem 5.1 (Direct two-site price).**

The infimum $q_{p}(A;s)$ of $\mathcal{C}_{s}$ is attained and satisfies

$$
q_{p}(A;s)=s\log P_{p}(\exp(-1/s))=\max_{\alpha\in\Delta_{r-1}}\Biggl( s\operatorname{Ent}(\alpha)-\sum_{i=1}^{r}\alpha_{i}e_{i}\Biggr) ,\tag{5}
$$

where $P_{p}$ denotes the local polynomial, $e_{i}=e_{p,i}$, $\Delta_{r-1}=\{\alpha_{i}\ge0:\sum_{i}\alpha_{i}=1\}$, and $\operatorname{Ent}(\alpha)= -\sum_{i}\alpha_{i}\log\alpha_{i}$, with $0\log0=0$. The maximizing distribution is unique. A decomposition minimizes the cost precisely when its list of $v_{\nu}$, each repeated $r_{\nu}$ times, is the Smith list up to order.

*Proof.*

Use the local ring $\mathbb{Z}_{(p)}$ of rationals with denominator prime to $p$. The least-valuation elimination works here, with the same minor orders as over $\mathbb{Z}_{p}$. Thus write $A=U\Delta V$ with $U,V$ invertible over $\mathbb{Z}_{(p)}$ and $\Delta$ rectangular diagonal with pivots $p^{e_{i}}$ in increasing order of depth.

*The rank bound at each threshold.* Fix an integer $k>0$. Put $X_{k}=\sum_{v_{\nu}<k}A_{\nu}$ and $b_{k}=\#\{i:e_{i}<k\}$. The individual pieces in $X_{k}$ can have negative valuations. Their sum is $p$-integral because $A-X_{k}$ has entries in $p^{k}\mathbb{Z}_{(p)}$. Consequently

$$
U^{-1}X_{k}V^{-1}=\Delta+p^{k}C_{k},\qquad C_{k}\in\mathbb{Z}_{(p)}^{n\times m}.
$$

In the leading $b_{k}$-square block, division of row $i$ by $p^{e_{i}}$ leaves entries $\delta_{ij}+p^{k-e_{i}}(C_{k})_{ij}$. Since $k-e_{i}\ge1$ there, the determinant reduces to one modulo $p$. The block has full rank over $\mathbb{Q}$. Thus at every threshold, including $b_{k}=0$,

$$
\sum_{v_{\nu}<k}r_{\nu}\ \ge\text{ rank}X_{k}\ \ge\ b_{k}.
$$

*The minimum.* Write $w_{1}\le\cdots\le w_{l}$ for the repeated list of piece valuations, $l=\sum_{\nu}r_{\nu}$. Taking $k=e_{i}+1$ forces at least $i$ entries below $k$, so $l\ge r$ and $w_{i}\le e_{i}$ for $1\le i\le r$. Therefore

$$
\sum_{\nu}r_{\nu}e^{-v_{\nu}/s}=\sum_{i=1}^{l}e^{-w_{i}/s}\ \ge\ \sum_{i=1}^{r}e^{-w_{i}/s}\ \ge\ \sum_{i=1}^{r}e^{-e_{i}/s}.
$$

Positivity and strict decrease give equality precisely for $l=r$ and $w_{i}=e_{i}$ throughout. The rank-one summands of $U\Delta V$ attain equality. Each relevant column of $U$ and row of $V$ contains a local unit, so the corresponding summand has minimum entry order exactly $e_{i}$. All are rational, as required.

The last step is the classical entropy formula for log-sum-exp [[12](/research/arithmetic-spectral-bridge/references#ref-12), Example 3.25]. Put $Z=\sum_{i}\exp(-e_{i}/s)$ and $\pi_{i}=\exp(-e_{i}/s)/Z$. Subtracting the proposed objective from $s\log Z$ gives

$$
s\sum_{\alpha_{i}>0}\alpha_{i}\log(\alpha_{i}/\pi_{i})\ \ge\ s\left( 1-\sum_{\alpha_{i}>0}\pi_{i}\right) \ \ge\ 0.
$$

The first inequality is $\log x\le x-1$ at $x=\pi_{i}/\alpha_{i}$, with equality only at 1. Positivity of every $\pi_{i}$ proves the uniqueness assertion, including on the boundary of the simplex.

□

If probabilities $\beta_{j}$ are assigned instead to occupied depths, the maximum entropy among the corresponding axis laws is $\operatorname{Ent}(\beta)+\sum_{j}\beta_{j}\log m_{j}$. Indeed for $\beta_{j}>0$ substitute $\alpha_{i}=\beta_{j}\gamma_{i|j}$ on $e_{i}=j$. The contribution there is $-\beta_{j}\log\beta_{j}+\beta_{j}\operatorname{Ent}(\gamma_{\cdot|j})$. The conditional entropy is maximal for uniform probabilities on the $m_{j}$ copies, by the same inequality against the uniform law. In particular rank and the number of occupied levels play different roles.

Tensor products add each pair of depths, so the optimal sum inside the logarithm multiplies. Division by $a$ after pricing $A^{\otimes a}$ gives the same price for every $a\ge1$. Tensoring with $I_{b}$ repeats the list $b$ times, adding precisely $s\log b$, which is removed on subtracting the value of the identity. A single-site equality label, represented by a vector of ones, has one unit pivot and gives zero change. These facts explain the power and label normalizations in the two-site case.

Replacing $v_{\nu}$ in the cost by $\xi(\log p)v_{\nu}$, $\xi>0$, gives $s\log P_{p}(p^{-\xi/s})$ by the same proof. The direct convention has $\xi=1/\log p$. With $\xi=1$ the time in the heat trace is $(\log p)/s$. Under either fixed convention the whole price curve determines $P_{p}$ by exponentiation and polynomial uniqueness on $(0,1)$. The losses from the flat value alone are unchanged by common replication.

### 5.2 Loss, limiting slope and real volume

Write $d_{p}(s)=s\log r-q_{p}(A;s)$, and let $\bar{e}_{p}$ and $\sigma_{p}^{2}$ be the mean and variance under uniform counting on the $r$ axes. For the direct normalization,

$$
\dfrac{d}{ds}q_{p}(A;s)=\operatorname{Ent}(\pi),\qquad d_{p}'(s)=\log r-\operatorname{Ent}(\pi)\ge0,\tag{6}
$$

$$
d_{p}(s)=\bar{e}_{p}-\dfrac{\sigma_{p}^{2}}{2s}+O(s^{-2})\qquad (s\to\infty).\tag{7}
$$

Indeed differentiating $s\log Z$ gives $\log Z+\sum_{i}\pi_{i}e_{i}/s$. The inequality follows by comparison with the uniform law. For the expansion put $t=1/s$. The logarithm of $r^{-1}\sum_{i}\exp(-te_{i})$ has value zero and first two derivatives $-\bar{e}_{p},\sigma_{p}^{2}$ at zero, with bounded third derivative near zero. Multiply its Taylor expansion by $-1/t$. In particular $0\le d_{p}(s)\le\bar{e}_{p}$, the lower bound following from $Z\le r$. The upper bound is strict at every finite $s$ unless all depths coincide, by ([6](/research/arithmetic-spectral-bridge/section-5#eq-6)).

**Theorem 5.2 (Determinant bound).**

Let $D_{r}$ be the positive gcd of the nonzero $r$-minors of $A$, and $A_{I}$ any selection of $r$ independent rows. For every finite prime set $F$ and $s>0$,

$$
\sum_{p\in F}(\log p)d_{p}(s)\le\dfrac{\log D_{r}}{r}\le\dfrac{\log\det(A_{I}A_{I}^{t})}{2r}\le\log\max_{i}\|\operatorname{row}_{i}(A)\|_{2}.\tag{8}
$$

The supremum of the left side over $s,F$ equals $(\log D_{r})/r$. Equality in the middle inequality holds precisely when $A_{I}$ has just one nonzero maximal minor and its absolute value is $D_{r}$.

*Proof.*

By the minor formula $v_{p}(D_{r})=\sum_{i}e_{p,i}=r\bar{e}_{p}$. Only primes dividing $D_{r}$ can contribute. The link between the prices and the determinant is therefore

$$
\sum_{p\in F}(\log p)d_{p}(s)\le\sum_{p|D_{r}}(\log p)\bar{e}_{p}=\dfrac{\log D_{r}}{r}.
$$

Take $F$ containing these primes and let $s\to\infty$. Each term tends to its bound and the sum is finite. The remaining steps are the classical Cauchy–Binet identity and Hadamard inequality. First,

$$
\det(A_{I}A_{I}^{t})=\sum_{|J|=r}\det(A_{I,J})^{2}.
$$

In fact, expanding each column of the product in the columns of $A_{I}$ eliminates repeated choices by alternation. Grouping the permutations of each remaining subset $J$ gives the second determinant factor. Every minor in the sum is divisible by $D_{r}$ and at least one is nonzero, proving also the equality criterion. Finally orthogonalize the rows successively by subtracting projections onto earlier rows. The triangular change has determinant one, and the resulting Gram determinant is the product of squared lengths, each bounded by the corresponding original squared length.

□

**Example 5.3 (Sharpness of the Euclidean exponent).**

For $H_{2}=\bigl( \begin{smallmatrix} 1 & 1 \\ 1 & -1 \end{smallmatrix}\bigr)$ and $H=H_{2}^{\otimes a}$, $a\ge1$, put $b=2^{a}$. Then $HH^{t}=bI_{b}$ and $|\det H|=b^{b/2}$. At 2 the polynomial is $(1+z)^{a}$, since $H_{2}$ has pivots $1,2$ up to units. The supremum on the left of ([8](/research/arithmetic-spectral-bridge/section-5#eq-8)) equals $\tfrac{1}{2}\log b$. Each row has $\ell^{q}$-norm $b^{1/q}$ for $2<q<\infty$, and maximum norm one. Hence every such proposed replacement of the Euclidean norm fails already at a sufficiently large finite $s$, as in [[6](/research/arithmetic-spectral-bridge/references#ref-6), Thm. 5.2].

### 5.3 What a determinant measurement can recover

For any integral $B$ of positive rank $r$ compare

$$
[B\mid7B]\qquad \text{ and }\qquad [5B\mid5B].
$$

Both left Gram matrices equal $50BB^{t}$. Their images are $M_{B}$ and $5M_{B}$, of relative index $5^{r}$ since $M_{B}$ is free of rank $r$. At 5 every depth increases by one. A return at one more than the smallest depth of $B$ separates the two, even when the first return alone fails.

Varying labelled weights on both sides gives a stronger measurement. The inverse follows from classical determinant identities and the principal-minor criterion of Engel and Schneider [[29](/research/arithmetic-spectral-bridge/references#ref-29), Thm. 3.5]. Indeed the symmetric dilation $\Bigl( \begin{smallmatrix} 0 & A \\ A^{t} & 0 \end{smallmatrix}\Bigr)$ has vanishing principal minors on unequal numbers of row and column indices. On $k$ of each it gives $(-1)^{k}\det(A_{I,J})^{2}$ by interchanging the two blocks of columns. Such a symmetric dilation is completely reducible by its connected components. The criterion gives diagonal similarity, and symmetry forces the diagonal factors to have equal magnitude along each edge. We give the direct argument for rectangular matrices.

**Proposition 5.4 (Varying the coordinate weights).**

For any real $n\times m$ matrix $A$, the function on positive diagonal weights $X=\operatorname{diag}(x_{i})$, $Y=\operatorname{diag}(y_{j})$ given by

$$
\mathcal{D}_{A}(x,y)=\det(I_{n}+XAYA^{t})
$$

determines the absolute values of all minors with their row and column labels. Two such matrices give the same function precisely when one is obtained from the other by row and column sign changes. For integral $A$ the function determines $P_{p}$ for every prime.

*Proof.*

Expansion in the identity columns selects a principal minor on each row subset $I$. Taking out its row factors and applying the same minor expansion as above gives

$$
\mathcal{D}_{A}(x,y)=\sum_{|I|=|J|}\det(A_{I,J})^{2}\prod_{i\in I}x_{i}\prod_{j\in J}y_{j},
$$

including the empty term. The polynomial is affine in each variable separately, so the two values $1,2$ independently in every slot already determine all coefficients by repeated linear interpolation. For integral $A$, the largest nonzero minor size gives the rank. At each smaller positive size and at the rank, the minimum order of the nonzero minors gives the corresponding partial sum of depths. Successive differences recover the list.

Sign changes on rows and columns preserve all squared minors. Conversely let $A'$ give the same function. The one-entry minors give the same absolute entries. Form the bipartite graph on rows and columns, joining $i$ to $j$ when $A_{ij}\neq0$, and put $\epsilon_{ij}=A_{ij}'/A_{ij}\in\{1,-1\}$ on that edge. A chordless cycle induces a square submatrix whose only nonzero determinant terms are the two alternating perfect matchings of the cycle. Write these signed terms as $c,d\neq0$, and let $\eta,\theta$ be the respective products of the edge signs $\epsilon_{ij}$ on those matchings. Equality of squared minors gives

$$
0=(\eta c+\theta d)^{2}-(c+d)^{2}=2cd(\eta\theta-1).
$$

Thus the product of the edge signs around the cycle is one, even if the minor vanishes. Splitting any cycle at a chord gives two shorter cycles whose products multiply to the original one because the chord sign occurs twice. Induction handles every cycle.

Choose a spanning tree in each connected component and give its root sign one. Propagate signs so that the endpoint signs multiply to the edge sign on each tree edge. For each remaining edge this rule follows from the cycle it forms with the tree. Isolated vertices impose no condition. The row and column signs so obtained carry $A$ to $A'$.

□

For full row rank, varying $Y$ alone in $\det(AYA^{t})$ retains just the maximal minors in absolute value. The matrices $\operatorname{diag}(1,4)$ and $\operatorname{diag}(2,2)$ both give $16y_{1}y_{2}$, yet have different depths at 2. The two-sided record removes this ambiguity in the type. Its remaining sign freedom can still change the original map.
