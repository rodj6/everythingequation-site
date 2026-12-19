An alternating 2N-edge potential cycle defines a totally unimodular direction matrix whose integral index comes solely from the subspace labels. Three explicit positions carry every loss, and a single row replacement moves the cyclic cokernel into one labelled entry.

The triangle in (5.9) can carry an arbitrary cyclic group. We give a scalar presentation in which every nonzero minor has absolute value one, and the integral index arises entirely from the labels. We first compute the three positions at which an arbitrary triple can pay a loss in this presentation.

6.1 The directions and the order

Fix $N\ge2$ and put $r=4N-2$. Pin the potential $f_0=0$ and use the other $2N-1$ potentials as columns, in the order

$f_1,g_1,\ldots,f_{N-1},g_{N-1},g_0 .$

The following row functionals specify an integral matrix $B_N$ including all signs. Subscripts on the potentials are cyclic modulo $N$.

$\begin{array}{cll}
\hline
\text{Row label}&\text{Row of }B_N&\text{Range}\\
\hline
 U& f_i-f_0&1\le i<N\\
 U& g_i-g_0&1\le i<N\\
 V& g_i-f_i&0\le i<N\\
 W& g_i-f_{i+1}&0\le i<N\\
\hline
\end{array}$(6.1)

We call the first two groups the stars. Write $V_i,W_i$ for the rows in the last two groups. For example

$B_2=
 \begin{pmatrix}
 1&0&0\\
 0&1&-1\\
 0&0&1\\
 -1&1&0\\
 -1&0&1\\
 0&1&0
 \end{pmatrix}.$

Use the ordinary matrix $[I_r\mid B_N\mid I_r]$. The first identity slots carry the row labels of (6.1). All other slots carry the full lattice. Insert $B_N$ in the displayed column order. Then release the $W_i$ rows in descending order, followed by the $V_i$ rows in descending order except for $V_0$. Releasing a row means adding its full unit column. Finally append the remaining unit columns in any order. Once only the stars and $V_0$ remain unreleased, their potential differences are independent integral coordinates, with integral inverse. Consequently even the raw image is then full.

[Figure: Alternating 24-vertex cycle for N = 12 connecting lower potentials f_0 through f_11 and upper potentials g_0 through g_11 by vertical teal V_i edges and dashed gold W_i edges, with f_0 marked as the pinned potential, g_0 circled as the closing column, and the wraparound edge W_11 returning from g_11 to f_0.]

Figure 3. The alternating cycle for $N=12$. Removing $V_0$ leaves the path from $g_0$ through $f_1,g_1,\ldots,f_{11},g_{11}$ to $f_0$. The two sets of $U$-stars, omitted for clarity, join each $f_i$ to $f_0$ and each $g_i$ to $g_0$ for $i>0$.

The scalar matrix is TU. Expand any square minor first along unit columns and then along any remaining row containing at most one nonzero. If every remaining row has two nonzeros, their signs are opposite and the sum of the columns vanishes.

Theorem 6.1 (The three positions of the cycle)

Use the saturated triple and pair hypotheses of Section 5. For each prime $p$, let $a'=v_p(N)$ and $b=\min(k,a')$. In the specified order the only possibly nonzero clipped losses are

$\begin{array}{ll}
 \hline
 \text{Position}&\text{Loss at depth }k\\
 \hline
 f_1&\alpha(k)\\
 g_0&t b+\zeta(b)\\
 \text{release of }W_{N-1}&\zeta(a'+k)-\zeta(a')\\
 \hline
 \end{array}$(6.2)

In particular

$\ell_p(N)=\alpha_p+\zeta_p+t\,v_p(N),\qquad
 \sum_p\ell_p(N)\log p=
       \sum_p(\alpha_p+\zeta_p)\log p+t\log N .$(6.3)

Proof

We use (5.3). In the proof write

$A=U+V,\quad B=U+W,\quad C=V+W,\quad Z=U+V+W,\quad D=U\cap C,$

$K_U=(U\cap V)+(U\cap W),\qquad K_V=(U\cap V)+(V\cap W)$

over $\QQ$. Pair sums and pair intersections of the three labels agree with their marks upon taking the corresponding operations on the three marks. This also holds after reduction modulo $p^k$. For the intersections, use exactness of reduction on the addition sequence with free image and the saturation of the pair sum. We always use the mark $L K_U$ when the subscripted space is marked. The literal sum defining it may have smaller integral image.

The path. Membership of the column $f_1 y$ in the initial product is equivalent to membership of $y$ in all three labels. The same calculation after reduction proves the first formula. Before $g_0$ is inserted the $V_0$ edge has both endpoints pinned. Consider the path

$g_0,f_1,g_1,\ldots,f_{N-1},g_{N-1},f_0 .$

At each internal vertex after $f_1$, the star and the next edge towards $f_0$ are untouched by prior columns. They force the kernel value to lie in $U$ and the colour of that next edge. These two conditions suffice. Give the consecutive vertices from just after an earlier edge of the same colour through the present vertex the common potential $y$, all others zero. Such an earlier edge exists by alternation. Only the two boundary jumps and the stars can be nonzero and they are allowed by the two conditions. This also works on reduced labels. Since those pair intersections reduce exactly, all these intermediate costs vanish.

The mark before closure. Denote the two groups of star coordinates by $a_i,b_i$, with $a_0=b_0=0$. On the $V_i,W_i$ rows subtract respectively $b_i-a_i$ and $b_i-a_{i+1}$, writing $r_i,s_i$ for the new coordinates. This is an integral shear. The star coordinates are now free, and the remaining rational conditions are

$\begin{gathered}
 r_0\in V,\quad r_i\in A\ (i>0),\quad s_i\in B\ (i\ge0),\\
 \sum_{i>0}\pi_A(r_i)-\sum_{i\ge0}\pi_B(s_i)=0
                \quad\text{in }U/K_U .
 \end{gathered}$(6.4)

Here $\pi_A(u+v)$ and $\pi_B(u+w)$ take the class of $u$. In fact, if the original star labels contribute $u_i,u'_i$ in $U$, with $u_0=u'_0=0$, the $U$ parts after the shear are $u_i-u'_i$ and $u_{i+1}-u'_i$. Their alternating sum vanishes. Conversely this single equation suffices to integrate the differences on the path with both ends pinned. The two kinds of decomposition ambiguity together span $K_U$. At least one term of each kind occurs, so they can be used to make the sum zero.

The mark of (6.4) obeys the same conditions with marked spaces, including the quotient $LU/LK_U$. To see this, decompose each entry by the clean pair sums. Subtract the separate $V,W$ contributions. They belong to the mark, and the signed sum on the remaining $U$ coordinates maps to $LK_U$. Conversely any such signed sum in $LK_U$ can be absorbed by allowing an independent $LK_U$ input on one $r_i$ with $i>0$. This input lies in the mark because the corresponding rational subspace lies in the prefix. The other entries integrate along the path. At depth $k$ the equation uses the reduction of $LK_U$. Indeed lift each chosen decomposition. The signed sum then differs from an element of $LK_U$ by a member of $LU\cap p^kH_p$, removable by adjusting one lift.

The closing column. The column $g_0$ adds a common value to all $r_i,s_i$, with irrelevant changes on the free stars. For any rational space $T$ write $\bar T_k$ for the reduction of its mark. The kernel in (5.3) is

$\{y\in\bar V_k\cap\bar B_k:N\pi_B(y)=0\}.$

Indeed the $r_i$ have zero $U$ part for such a $y$. Over $\QQ$ the kernel is $K_V$, since $N$ is invertible and an element of $V$ in $K_U+W$ belongs to $K_V$.

Put $D'_k=\bar U_k\cap\bar C_k$, formed after reduction. The image of $\pi_B$ on $\bar V_k\cap\bar B_k$ is $D'_k/\overline{K_U}_k$. Indeed for $y=u+w\in\bar V_k$ one has $u\in D'_k$, and every such $u$ can be written as $y-w$ by the pair-sum property for $C$. Additivity gives

$\begin{aligned}
 |\bar V_k\cap\bar B_k|_p-k\mu K_V&=kt+\zeta(k),\\
 |D'_k|_p&=k\mu D+\zeta(k).
 \end{aligned}$(6.5)

For instance $\bar V_k+\bar B_k$ is the literal sum of all three reduced labels. Its length is $kz-\zeta(k)$.

If $k\le a'$, multiplication by $N$ vanishes at this depth. For $k>a'$ the kernel of multiplication on $D'_k$ has length $|D'_{a'}|_p$. To verify this, lift $D'_k$ to $(LU+p^kH_p)\cap(LC+p^kH_p)$, intersect with $p^{k-a'}H_p$ and divide by $p^{k-a'}$. This gives precisely the analogous preimage at depth $a'$ by purity of both marks. Furthermore $N D'_k$ meets $\overline{K_U}_k$ in the whole part of the latter lying in $p^{a'}H_p/p^kH_p$, since $LK_U\cap p^{a'}H_p=p^{a'}LK_U$. This intersection has length $(k-a')\mu K_U$. Consequently

$\big|N(D'_k/\overline{K_U}_k)\big|_p
       =(k-a')t+\zeta(k)-\zeta(a')\quad(k>a').$

Subtract this image length in (6.5) to obtain the second line of (6.2).

The first release. Put $R_i=r_i-r_0$ for $i>0$ and $S'_i=s_i-r_0$ for all $i$. After closure $r_0$ is free. The remaining conditions on the mark are

$\begin{gathered}
 R_i\in LA,\qquad S'_0\in LZ,\qquad S'_i-S'_0\in LB\quad(i>0),\\
                   \sum_{i>0} R_i-\sum_{i\ge0} S'_i\in LC .
 \end{gathered}$(6.6)

First work rationally. Necessity follows from the earlier path equation. Conversely choose $z'\in V$ with $S'_0+z'\in B$ and take it for the old $r_0$. The other old coordinates must then be $R_i+z'$ and $S'_i+z'$. By the last condition their signed $U$ sum lies in $D$. Changing $z'$ by $\eta\in V\cap B$ changes its class by $-N\pi_B(\eta)$, which ranges over $D/K_U$ by the same decomposition as above. This solves the path equation. The resulting rational conditions lift exactly since they involve only intersections and inverse images.

For the release of $W_{N-1}$, the rational kernel is $B\cap C$. Its counterpart in (5.3) is the reduction of

$LB\cap\big(LC+p^k LB+p^{a'+k}LZ\big).$

Indeed the $R_i$, the anchor $S'_0$ and all the other differences must reduce to zero. In the sum in (6.6) the anchor occurs with coefficient $-N$. The errors in $p^k LA$ lie in $p^k LB+LC$ since $LA\subseteq LB+LC$. Conversely one may adjust the last difference by $p^k LB$, choose the anchor to absorb the $p^{a'+k}LZ$ term and set all other differences and $R_i$ to zero. This works also for $N=2$.

Let $J'=LB+LC$. The excess over the reduction of $L(B\cap C)$ has the length of

$\frac{(J'\cap p^{a'+k}LZ)+p^kJ'}{p^kJ'} .$

To prove this, send $b'+c'\in J'\cap p^{a'+k}LZ$ to the class of $b'$ modulo $L(B\cap C)+p^k LB$, where $b'\in LB,\ c'\in LC$. This is independent of the decomposition and onto the asserted excess by the preceding intersection formula. If the class vanishes, transfer the $L(B\cap C)$ part to $c'$. Then the remaining $C$ component lies in $LC\cap p^k LZ=p^k LC$. Conversely a member of $p^k J'$ gives zero by choosing both components divisible by $p^k$ in their respective lattices. Now $|J'/p^k J'|_p=kz$. The image of this quotient under reduction modulo $p^{a'+k}LZ$, with the image of $p^kJ'$ factored out, has length

$(a'+k)z-\zeta(a'+k)-\big(a'z-\zeta(a')\big).$

Subtraction proves the last line of (6.2).

Upon this first release the sum constraint disappears rationally because $B+C=Z$. Hence it disappears in the new mark. Each further release with $i>0$ in the $W$ list drops an independent $B$ constraint, followed by the $Z$ constraint at $W_0$. The remaining $V$ releases drop $A$ constraints. Their costs all vanish. Taking limits in $k$ and then summing over primes proves (6.3). In the integral case only finitely many primes contribute, by taking a nonzero minor of maximal rank for each of the finitely many maps involved.

In particular the full closing cost at $N=p^k$ is $tk+\zeta(k)$. This supplies the necessity used in Theorem 5.3. For $t>0$ subtracting the total of (5.12) from $\ell_p(N)$ isolates $t v_p(N)$. If $t=0$, the completed total in this family is independent of $N$.

6.2 The triangle determinant and a unit exchange

Take $H=\ZZ^2$ with the primitive lines

$U=\ZZ e_1,\qquad V=\ZZ e_2,\qquad
             W=\ZZ(e_1+e_2).$

Here $t=1/2$, and both correction profiles vanish. This is the integral plane corresponding to three complementary labels at the centred cuts described in Appendix A.

Proposition 6.2

Retain one primitive vector in each labelled row slot and both axes in each vertex slot of $B_N$, excluding the final identity slots. The resulting $2r$-row square matrix $D_N$ has Smith form $\operatorname{diag}(1,\ldots,1,N)$. Replacing just the initial vector at $V_0$ by the first axis of its full completion slot gives a unimodular matrix.

Proof

There are $r+2(2N-1)=2r$ columns. Quotient the initial primitive vectors by retaining the second coordinate on $U$, the first on $V$ and first minus second on $W$. Write superscripts $1,2$ for the coordinates of a vertex potential. The equations with zero right side on the projected $U,V$ rows give

$f_i^2=0,\qquad g_i^2=g_0^2,\qquad g_i^1=f_i^1 .$

These are unit pivots. The remaining $W$ equations are

$f_i^1-f_{i+1}^1-g_0^2=0
                         \qquad (0\le i<N).$

The first $N-1$ determine successive $f_i^1$ with unit pivots, leaving $-Ng_0^2=0$ by summation. Every elimination is integral with integral inverse. This proves the Smith assertion.

Solve instead with the replacement vector as right side, over $\QQ$. Then $g_i^1=f_i^1+\mathbf1_{\{i=0\}}$ and summation of the $W$ equations gives $Ng_0^2=1$. At $V_0$ the second coordinate of the right side is zero, so the coefficient of the displaced vector is $-g_0^2=-1/N$. Cramer's rule proves the claim.

Thus the cokernel of $D_N$ is $\ZZ/N\ZZ$. The ordered loss of the triangle is $v_p(N)/2$, all paid at closure, with clipped value $\min(k,v_p(N))/2$. This also follows directly from the pivots. Omitting $g_0^2$ leaves a split injection, so the earlier prefixes are primitive. After closure the mark is full. The final raw cokernel is zero after the releases.

This prefix statement depends on the order. For $N=4$, remove both columns at $f_2$ while keeping the closing slot. Modulo 2 the projected equations still have the nonzero solution

$g_i^2=1,\qquad f_i^2=0,\qquad f_i^1=g_i^1=-i ,$

whose two removed coordinates vanish. Over $\QQ$ the remaining columns are independent. Consequently that sublist is not primitive.

Every scalar basis has determinant of absolute value one. Therefore no probability law on scalar bases, even one chosen separately for each prime, can express the positive loss at a divisor of $N$ as an average of the valuations of these determinants. The expanded determinant records the index exactly. The additional information is the assignment of integral inputs to the scalar directions.

6.3 The coefficient of the cycle

For this triangle presentation keep all completion slots available. Define the normalized count $x$ to be $1/2$ on every labelled row slot, $1$ on every vertex slot and $0$ on the completion slots. Thus $\sum_i x_i=r$, and $D_N$ witnesses feasibility. The replacement in Proposition 6.2 gives a second feasible count $x'$ with $\|x'-x\|_1=1$. For positive even size $n$ and positive integer allowance $s$, put $\theta=(n,s,nx)$ and $g_{n,s}=g_\theta$.

Theorem 6.3 (Period coefficients)

For each prime $p$, with $a'=v_p(N)$, the unrounded charge and the integer coefficient satisfy

$\omega_p(n,s,nx)=
       \left(\frac{na'}2-\left(1+\frac{a'}2\right)s\right)_+,
          \qquad v_p(g_{n,s})=\lceil\omega_p(n,s,nx)\rceil .$(6.7)

In particular

$(g_{6,1}\ZZ:g_{4,1}\ZZ)=N\ZZ,\qquad
  v_p(N)=\left\lfloor\frac{2\big(v_p(g_{4,1})+1\big)}3\right\rfloor .$(6.8)

Proof

The two selected bases give, for every real shift vector $z$,

$f_p(z)-x\cdot z
       \le \min\{a'/2,(x'-x)\cdot z\}
       \le \min\{a'/2,\|z\|_\infty\}.$

Give the selected slots of $D_N$ shift zero and all other slots shift $a'$. Every competing basis uses at least one other slot and hence pays at least $a'$ before normalization. The selected basis pays exactly $a'$. Subtract $a'/2$ from every shift. This leaves the difference unchanged and gives radius $a'/2$. For $s\le n$, the upper bound

$n\min\{a'/2,h\}-s(1+h),\qquad h=\|z\|_\infty,$

is maximized at that radius, where it is attained. For $s>n$ its positive part is identically zero. This proves (6.7), including the case $a'=0$.

For $a'\ge1$ the charge at $(4,1)$ is $3a'/2-1>0$. The increase at $(6,1)$ is the integer $a'$, unaffected by the ceiling. For $a'=0$ both charges vanish. This proves the ideal quotient. The second identity follows by inverting $\lceil 3a'/2-1\rceil$ for positive integers $a'$, with the displayed formula also giving zero at the unit coefficient.

In particular, at size two the only possibly nonunit coefficient is

$g_{2,1}=\prod_p p^{\lceil(v_p(N)/2-1)_+\rceil}.$

Every integer $M>1$ occurs, by taking $N=\prod_{p\mid M}p^{2v_p(M)+2}$. The size is fixed here while the number of rows varies. In Section 7 this variation will force arbitrarily many components above a single closed point.

Example 6.4 (Period twelve)

There are 46 labelled rows and 23 vertex columns in Figure 3. The expanded square matrix has order 92. Successively eliminating the $f_i^1$ gives $f_i^1=-i g_0^2$ for $1\le i<12$ and leaves $12g_0^2=0$. The loss at 2 is $1$ and that at 3 is $1/2$, giving $\log 2+\tfrac12\log 3=\tfrac12\log 12$. For comparison, the first depth alone gives $1/2$ at each of the two primes.

The integer exponents from (6.7) are as follows.

$\begin{array}{ccrrrr}
\hline
p&v_p(12)&v_p(g_{2,1})&v_p(g_{4,1})&v_p(g_{6,1})&v_p(g_{8,2})\\
\hline
2&2&0&2&4&4\\
3&1&0&1&2&1\\
\hline
\end{array}$

For instance at 3 the unrounded charge for $g_{4,1}$ is $1/2$. Doubling the grade doubles this charge before rounding, leaving the integer exponent equal to one. Thus $g_{4,1}=12$, $g_{6,1}=144$, $g_{8,2}=48$, and $144/12=12$ recovers the period. The two ratios $12^2/12=12$ and $12^2/48=3$ will arise from different line comparisons.

The period is a parameter of the construction, visible already in its format. Formula (6.8) shows how the same integer is read by an operation on coefficient ideals. The unknown-input reconstruction of Theorem 4.1 has a fixed list that works before the triple is given.
