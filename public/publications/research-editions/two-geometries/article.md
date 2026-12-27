# Two Geometries of Arithmetic Sign Classes: Grid overlaps, sharp inertia bounds and hidden prime factors

Jeremy Rodgers

DOI [10.5281/zenodo.25431696](https://doi.org/10.5281/zenodo.25431696)

https://www.everythingequation.com/

## Abstract

[Web edition](/research/two-geometries/abstract) · PDF p. 1

Compare two congruence grids modulo $n$ in both relative orientations and retain the larger fraction $K_+$ of common points. We prove that for every real $a\ge 1$ the entrywise power $K_+^a$ is strictly positive definite on the residue classes modulo sign. Consequently $\sqrt{2-2K_+^a}$ gives a Euclidean simplex on any selection of distinct classes.

On an orbit of independent local signs, the distance $-\log K_+$ has a different geometry. For $k\ge 4$ active coordinates its centred Gram matrix has at least $k-1$ positive and $\binom{k-2}{2}$ negative eigenvalues. Each bound is sharp, even for logarithms of distinct odd primes. We determine the four-coordinate spectrum. At $2310$ the same eight classes have logarithmic signature $(6,1)$ and chord signature $(7,0)$. We also classify the sign orbits on which every positive power of $K_+$ is positive definite.

Each distance determines the other entry by entry. We identify the prime-power factors visible in one row of this record and give two different moduli separated by a single supplementary overlap.

### Contents

- [1 Introduction](/research/two-geometries/section-1) · printed p. 2
- [2 Grids and local sign choices](/research/two-geometries/section-2) · printed p. 3
- [3 The logarithmic distance and its signature](/research/two-geometries/section-3) · printed p. 5
- [4 Four classes and eight classes](/research/two-geometries/section-4) · printed p. 6
- [5 Sharp bounds for the two indices](/research/two-geometries/section-5) · printed p. 8
- [6 Rank for logarithms of prime powers](/research/two-geometries/section-6) · printed p. 12
- [7 The larger overlap on the full residue quotient](/research/two-geometries/section-7) · printed p. 14
- [8 Two geometries on the same eight points](/research/two-geometries/section-8) · printed p. 18
- [9 What the larger overlap can conceal](/research/two-geometries/section-9) · printed p. 20
- [A Exact checks of the examples and finite counts](/research/two-geometries/appendix-a) · printed p. 21
- [Contributions](/research/two-geometries/contributions) · printed p. 23
- [References](/research/two-geometries/references) · printed p. 23

## 1 Introduction

[Web edition](/research/two-geometries/section-1) · PDF pp. 2–3

## 1.1 What does one reflection change?

Take the two grids

$$
x+y=0,\qquad x+29y=0\pmod{210}.
$$

Each contains $210$ points. In the given orientation they have fourteen points in common, since $28y=0\pmod{210}$. Reflect the second grid by replacing $y$ by $-y$. The equation for a common point becomes $30y=0\pmod{210}$, and now there are thirty. The larger fraction of common points is $1/7$.

There is a reason why even the better orientation misses six points in seven. Modulo $3$ and $5$ the slope $29$ agrees with $-1$, whereas modulo $7$ it agrees with $1$. At $2$ the signs coincide. Each local grid can be matched exactly, but one reflection must serve all the primes.

![Modulo 15, S₁ and S₁₁ meet in 5 points (1/3 of each grid). After reflection S₁ and S₋₁₁ meet in 3 points (1/5).](/publications/research-editions/two-geometries/figure-1.svg)

Figure 1: Both orientations at the smaller modulus $15$. Solid and open dots show the two grids. A larger teal dot marks a coincidence. The grid of slope $11$ agrees with slope $1$ at $5$ and with slope $-1$ at $3$.

Suppose the larger fraction $K_+$ is known for every pair. How much of the geometry is determined before we specify what a length is? Two natural answers come from the index of an intersection and the inner product of normalised indicators. They give

$$
D=-\log K_+,\qquad d=\sqrt{2-2K_+},\qquad K_+=e^{-D}=1-\tfrac12 d^2.\tag{1.1}
$$

Each length determines the other, entry by entry. At modulus $2310$ the same eight sign classes need one negative direction for $D$, while $d$ gives a Euclidean simplex of dimension seven. We will determine where the obstruction arises and why the second construction works for every modulus.

## 1.2 The two domains and the main results

Write $X_n=(\mathbb Z/n\mathbb Z)/\{b\sim -b\}$. Within $X_n$, the local-sign orbit $\mathcal O_n(b_0)$ consists of the classes obtained by choosing $b_0$ or $-b_0$ separately at each exact prime-power factor of $n$. The number $k$ of effective choices before making the global identification is the number of distinct primes dividing $n/\gcd(n,2b_0)$. We count the positive and negative eigenvalues of the centred Gram matrix of a distance, and call the ordered pair its signature.

Throughout, $\log$ is the natural logarithm. Powers of an overlap are taken entry by entry. In particular $d_a=\sqrt{2-2K_+^a}$ retains the same record for each known $a>0$, since $K_+=(1-d_a^2/2)^{1/a}$.

**Theorem 1.1 (Two geometries).**

Let $n\ge 1$.

(i) On $\mathcal O_n(b_0)$ with $k\ge 4$, the signature of $D$ satisfies

$$
n_+\ge k-1,\qquad n_-\ge\binom{k-2}{2}.
$$

Each minimum is attained for every $k\ge 4$, already with $b_0=1$ and $n$ a product of distinct odd primes.

(ii) On $X_n$, the matrix with entries $K_+([b],[c])^a$ is strictly positive definite for every real $a\ge 1$. On any $m$ distinct classes, $d_a=\sqrt{2-2K_+^a}$ has least Euclidean dimension $m-1$.

Theorem 1.1(i) follows from Theorem 5.1 and Proposition 5.5. The two minima have different constructions. Theorem 1.1(ii) follows from Theorem 7.1. Proposition 8.1 determines exactly which sign orbits admit every positive power. The proof of Theorem 7.1 bounds the *smaller* overlap relative to a single orientation. The same smaller overlap reappears in Section 9, where it separates two moduli which the larger overlap fails to distinguish.

## 1.3 Relation to earlier work

The Signs instrument of the Arithmetic Observatory [5, pp. 2, 4–5] gives the grid comparison, the weighted local choices under global reversal and the examples at $210$ and $330$. Before reversal, the logarithmic length divided by $\log n$ for $n>1$ is Lenstra’s $n$-adic metric [3, pp. 175–176]. He gives its weighted Hamming description for squarefree $n$. We retain the unnormalised logarithm, so that coprime factors contribute additively.

The passage to opposite sign classes gives a quotient of a weighted Hamming cube. Fourier analysis of cube quotients is well established, for instance in [2, §3]. We use it to count the signs of the centred squared-distance form. The distance-matrix interpretation of these counts is classical [1]. We recall its short proof below.

Maximising an inner product over a group can destroy positivity. Mixon and Qaddura [4, §5, Theorem 38] characterise positivity of max filtering on an entire orthogonal orbit space with closed orbits. Here the vectors are a finite family of congruence-grid indicators. What permits the maximum on this family is a decomposition by local orders and congruences, including a separate treatment at $2$.

## 2 Grids and local sign choices

[Web edition](/research/two-geometries/section-2) · PDF pp. 3–4

## 2.1 Two fractions from a pair of grids

Put $R_n=\mathbb Z/n\mathbb Z$. For $b\in R_n$ let $S_b=\{(x,y)\in R_n^2:x+by=0\}$. The projection onto $y$ identifies $S_b$ with $R_n$. The intersection with $S_c$ corresponds to the kernel of multiplication by $b-c$. Thus

$$
A(b,c)=\frac{\#(S_b\cap S_c)}{\#S_b}=\frac{\gcd(n,b-c)}n,\qquad A(b,-c)=\frac{\gcd(n,b+c)}n.\tag{2.1}
$$

The gcd is independent of the integral lifts. We use $\gcd(n,0)=n$. Changing the sign of either representative interchanges the two fractions.

**Definition 2.1 (Overlap record).**

For $u=[b]$ and $v=[c]$ in $X_n$ put

$$
K_+(u,v)=\max\{A(b,c),A(b,-c)\},\qquad K_-(u,v)=\min\{A(b,c),A(b,-c)\}.
$$

On a specified set of classes the maximum-overlap record is the matrix of $K_+$. When comparing different moduli we allow simultaneous permutation of rows and columns and supply no residue labels or raw counts.

For a nonempty set $S\subseteq R_n^2$, let $u_S=\mathbf 1_S/\sqrt{\#S}$ in the real coordinate space on $R_n^2$. Then $A(b,c)=\langle u_{S_b},u_{S_c}\rangle$. The distance $d$ in (1.1) is consequently the shorter of the two ordinary chord lengths from $u_{S_b}$ to $u_{S_{\pm c}}$. The choice made for one pair need not work simultaneously for other pairs. A Euclidean realisation of all these shorter lengths requires an argument.

**Lemma 2.2.**

The functions $D$ and $d$ are metrics on $X_n$.

**Proof.**

The additive order $o_n(t)$ of $t$ is $n/\gcd(n,t)$. Since $o_n(s+t)$ divides $\operatorname{lcm}(o_n(s),o_n(t))$, the cost $\log o_n(b-c)$ satisfies the triangle inequality. It vanishes only for $b=c$. The grid indicators likewise give a metric since the grids are distinct for distinct slopes. Negation preserves each metric. Taking the minimum over the two orientations preserves the triangle inequality by choosing a common representative of the middle class in two minimising pairs. Finiteness gives separation on the quotient.

## 2.2 The effective prime powers

For $q=p^e\Vert n$, the exponent $e$ is positive and $p^{e+1}\nmid n$. At this factor, opposite choices of $b_0$ differ by $2b_0$ up to sign. Put

$$
m=\frac n{\gcd(n,2b_0)},\qquad q^*=\frac q{\gcd(q,2b_0)}.
$$

Call a factor active when $q^*>1$. List the active adjusted factors as $r_1,\ldots,r_k$ and set $w_i=\log r_i$, $W=\sum_i w_i$. These $r_i$ are the exact prime-power factors of $m$. For $b_0=1$, an isolated factor $2$ disappears and $2^e$ for $e\ge 2$ contributes $(e-1)\log 2$.

**Proposition 2.3 (The sign orbit).**

If $k=0$ the orbit is a singleton. Otherwise it identifies with

$$
\Gamma_k=\{\pm1\}^k/\langle(-1,\ldots,-1)\rangle,\qquad N=2^{k-1}.
$$

For two representatives let $B$ be the set of mismatches and put $r(B)=\prod_{i\in B}r_i$, with empty product one. The two overlaps, before ordering, are $1/r(B)$ and $r(B)/m$. Consequently

$$
D(B)=\min\{w(B),W-w(B)\},\qquad w(B)=\sum_{i\in B}w_i,\tag{2.2}
$$

$$
K_+(B)K_-(B)=1/m.\tag{2.3}
$$

**Proof.**

The Chinese remainder theorem realises the choices independently. At an inactive factor the two choices coincide. At every active factor they are distinct, and global negation reverses them all. For the difference of the representatives, the local order is $r_i$ on a mismatch and one on a match. The sum interchanges these orders. Since the nontrivial orders have distinct prime bases, their least common multiple equals their product. Taking reciprocals gives the two overlaps. Changing a representative exchanges $B$ and its complement.

We will also use (2.2) with arbitrary positive real weights. This is the quotient of the weighted Hamming metric under simultaneous sign reversal. No independence condition on the weights is needed for the inertia bounds.

## 3 The logarithmic distance and its signature

[Web edition](/research/two-geometries/section-3) · PDF pp. 5–6

## 3.1 A four-point obstruction

In a Euclidean space, real coefficients $c_i$ summing to zero satisfy

$$
\sum_{i,j}c_i c_j\lVert y_i-y_j\rVert^2=-2\left\lVert\sum_i c_i y_i\right\rVert^2\le 0.\tag{3.1}
$$

Indeed the two individual squared norms disappear on expansion. A single positive value on the left excludes all Euclidean dimensions.

**Proposition 3.1 (Four points suffice).**

For any $k\ge 4$ positive weights, the distance (2.2) admits no isometric embedding in a Euclidean space.

**Proof.**

Let $r,s$ be the two smallest weights. Then $r+s\le W/2$. Starting from the identity, flip the corresponding coordinates separately and together. The four classes are distinct. Opposite sides have lengths $r,s$, and both diagonals have length $r+s$. On the identity, the two single flips and the double flip, in that order, put $c=(1,-1,-1,1)$. The left side of (3.1) would be

$$
4\big((r+s)^2-r^2-s^2\big)=8rs>0.
$$

![The four binary labels form a rectangle of side lengths r and s with prescribed diagonals r + s. On a Euclidean line the positions of 00, 10, 01, 11 would be 0, r, s, r + s.](/publications/research-editions/two-geometries/figure-2.svg)

Figure 2: The labels at left prescribe the lengths, with $r+s$ on both diagonals. If $00$ and $11$ have this separation in Euclidean space, equality in two triangle inequalities forces the arrangement at right. The other diagonal would have length $|r-s|$.

## 3.2 From distances to a bilinear form

For a distance matrix $M$ on $N$ points let $M^{\circ 2}$ denote entrywise squaring, and put

$$
J=I-\frac{\mathbf1\mathbf1^\top}{N},\qquad G_M=-\tfrac12 JM^{\circ 2}J.\tag{3.2}
$$

We call $G_M$ the centred Gram matrix, whether or not it is positive semidefinite. Its signature $(n_+,n_-)$ counts strictly positive and strictly negative eigenvalues with multiplicity. We give the extra nullity $n_0=N-1-n_+-n_-$ separately when needed.

**Lemma 3.2 (Realisation).**

The signature gives the least possible numbers of positive and negative axes in a realisation of the squared distances as squared intervals of a nondegenerate symmetric form. A Euclidean realisation exists precisely when $n_-=0$, and then has least dimension $n_+$.

**Proof.**

For any pair $i,j$, $J(e_i-e_j)=e_i-e_j$. Hence $(e_i-e_j)^\top G_M(e_i-e_j)=M_{ij}^2$, since $M$ has zero diagonal. Take an orthonormal eigenbasis of $G_M$. For each nonzero eigenvalue $\lambda$ and corresponding vector $v$ use the column $\sqrt{|\lambda|}\,v$ with axis sign $\operatorname{sgn}\lambda$. The rows give the required points. Conversely, subtract the mean from any realising configuration. Expansion of its squared intervals gives (3.2) as its Gram matrix. A pullback cannot increase either index of a form.

## 3.3 Even products of signs

Let $x_i=\sigma_i\sigma'_i$ be the relative signs. Put

$$
L(x)=\sum_{i=1}^k w_i x_i,\qquad D(x)=\tfrac12(W-|L(x)|),\qquad \chi_T(x)=\prod_{i\in T} x_i.
$$

The formula for $D$ follows from $L=W-2w(B)$. We write $\widehat f(T)=\mathbb E[f(x)\chi_T(x)]$ with independent uniform signs. For a function invariant under simultaneous reversal and $|T|$ even this is also its average against $\chi_T$ on $\Gamma_k$.

**Lemma 3.3 (Character formula).**

The even subsets $T\subseteq\{1,\ldots,k\}$ index an orthogonal eigenbasis of $G_D$. The constant has eigenvalue zero. For $T\ne\varnothing$ even, the eigenvalue $\lambda_T$ satisfies

$$
\lambda_T=-\frac12\sum_{x\in\Gamma_k}\chi_T(x)D(x)^2,\tag{3.3}
$$

$$
\mu_T:=\frac{4\lambda_T}{NW}=\widehat{|L|}(T)-\begin{cases} w_iw_j/W,&T=\{i,j\},\\ 0,&|T|\ge 4.\end{cases}\tag{3.4}
$$

**Proof.**

Precisely the even products descend to the quotient. Two distinct ones are orthogonal since their product has mean zero. There are $N$ of them. For any function $f$ on the group, substituting $x=gh$ gives

$$
\sum_h f(gh)\chi_T(h)=\chi_T(g)\sum_x f(x)\chi_T(x).
$$

Centring removes the constant and fixes every other product. This gives (3.3). In $4D^2=W^2-2W|L|+L^2$, the last term has nonconstant coefficients only on pairs, with value $2w_iw_j$.

For later use the realising coordinates in Lemma 3.2 are $\sqrt{|\lambda_T|/N}\,\chi_T(g)$. Comparing the identity with $g$ therefore gives

$$
D(g)^2=\frac4N\sum_{\chi_T(g)=-1}\lambda_T.\tag{3.5}
$$

## 4 Four classes and eight classes

[Web edition](/research/two-geometries/section-4) · PDF pp. 6–8

## 4.1 The midpoint test at 210 and 330

With at most two active coordinates there are at most two classes. With three, let the weights in increasing order be $a,b,c$ and put $z=\min(c,a+b)$. The three opposite pairs of edges have lengths $a,b,z$, each twice. By (3.3) the nonconstant eigenvalues are

$$
\frac{b^2+z^2-a^2}2,\qquad \frac{a^2+z^2-b^2}2,\qquad \frac\Delta2,\qquad \Delta=a^2+b^2-z^2.\tag{4.1}
$$

Only the last can be nonpositive. If the endpoints of one longest edge have coefficient $1/2$ and the other endpoints coefficient $-1/2$, the squared norm of the weighted sum in a realisation is $\Delta/2$. Thus $\Delta/2$ is exactly the squared interval between the two midpoints. This gives the test of [5, p. 5] and, with Proposition 3.1, the full Euclidean classification.

For $n=30p$ with $p=7,11$, take the orbit of $1$. Here $a=\log3$, $b=\log5$, $z=\log p$ since $p<15$. Set $8X^2=b^2+z^2-a^2$, $8Y^2=a^2+z^2-b^2$, $8Z^2=|\Delta|$. Use the form with diagonal $(1,1,\operatorname{sgn}\Delta)$, dropping the last coordinate if $\Delta=0$. The following table gives the representatives up to sign and the same coordinate rule for both moduli.

| Signs at $3,5,p$ | Residue at $210$ | Residue at $330$ | Coordinates |
| --- | --- | --- | --- |
| $+{}+{}+$ | $1$ | $1$ | $(X,Y,Z)$ |
| $-{}+{}+$ | $71$ | $109$ | $(X,-Y,-Z)$ |
| $+{}-{}+$ | $41$ | $131$ | $(-X,Y,-Z)$ |
| $+{}+{}-$ | $29$ | $89$ | $(-X,-Y,Z)$ |

For instance the squared interval from the first to the second is $4(Y^2+\operatorname{sgn}(\Delta)Z^2)=a^2$. The other two changes give $b^2,z^2$. Appendix A bounds the last eigenvalue by rational intervals, giving

| $n$ | $\Delta$ (rounded) | signature of $D$ | signature of $d$ |
| --- | --- | --- | --- |
| $210$ | $0.01067305$ | $(3,0)$ | $(3,0)$ |
| $330$ | $-1.95266238$ | $(2,1)$ | $(3,0)$ |

The chord entries follow either from Theorem 7.1 or by replacing $a^2,b^2,z^2$ in (4.1) by $2-2/3,2-2/5,2-2/p$. In particular, the obstruction at $330$ involves the difference of two edge midpoints. All six squared intervals between individual vertices are positive.

## 4.2 The four-coordinate character

For the rest of the paper order the weights *decreasingly*, allowing ties. In this subsection write $w_1=a$, $w_2=b$, $w_3=c$, $w_4=e$. Put $u=b+c+e-a$ and $u_+=\max(u,0)$. We call $u>0$ balanced and $u<0$ dominated. For real weights the boundary $u=0$ is possible. For distinct prime bases it is excluded by unique factorisation.

**Theorem 4.1 (Four-coordinate refinement).**

For all four positive weights,

$$
\lambda_{1234}=-\frac W2\min(u_+,2e).\tag{4.2}
$$

It is strictly negative in the balanced case. For $u\le 0$ it vanishes, the pairs $2\le i<j\le 4$ have eigenvalues $-2w_iw_j$, and the other three pairs have eigenvalues $2(W-a)w_j$ for $j=2,3,4$.

**Proof.**

Consider the unnormalised sum

$$
A_4=\sum_{x\in\{\pm1\}^4}x_1x_2x_3x_4\,|L(x)|.
$$

Fix $x_1=1$ and double by reversal. Use $|s|=s+2(-s)_+$. The linear part has zero sum against $x_2x_3x_4$. For a negative value of $a+bx_2+cx_3+ex_4$, the signs at both $b,c$ must be negative. Indeed $a-b+c-e\ge 0$ and $a+b-c-e\ge 0$. The two remaining patterns have products $-1,+1$ and give

$$
A_4=4\big[-u_++(u-2e)_+\big]=-4\min(u_+,2e).
$$

Equation (3.4) gives $\lambda_{1234}=WA_4/8$. When $u\le 0$, $|L|=x_1L$ identically. Substitution into (3.4) gives all six pair values.

Thus for $p_1<p_2<p_3<p_4$ odd primes the eigenvalue in the balanced case $p_4<p_1p_2p_3$ is

$$
-\tfrac12\log(p_1p_2p_3p_4)\min\left\{\log\frac{p_1p_2p_3}{p_4},\,2\log p_1\right\}.
$$

For $p_4>p_1p_2p_3$ the three negative pairs lie among the three smaller primes. The all-four character alone would miss the obstruction there.

**Proposition 4.2 (The remaining pair signs).**

Suppose $u>0$. The following formulas, in the normalisation (3.4), complete the spectrum.

(i) If $a+e\ge b+c$, then

$$
\mu_{1j}=w_j(1-a/W)-u/4>0,\qquad \mu_{ij}=u/4-w_iw_j/W\quad(2\le i<j\le 4).
$$

(ii) If $a+e<b+c$, then for $\{i,j,h\}=\{1,2,3\}$,

$$
\mu_{i4}=e(1/2-w_i/W)>0,\qquad 2W\mu_{ij}=w_i^2+w_j^2-w_h^2+e(w_i+w_j-w_h).
$$

Only $\mu_{23}$ among the top three pairs can be nonpositive.

**Proof.**

In (i) only the two opposite patterns with all three smaller signs opposed to the largest require changing $x_1L$ to $|L|$. On those patterns the correction is $2u$. Its average against a pair is $-u/4$ on pairs meeting index $1$ and $u/4$ on the others. Since $a<W/2$ and $u\le 2e$, the asserted strict inequality follows.

In (ii) the smallest possible margin of a two-to-one majority on the first three coordinates is $b+c-a>e$. Consequently

$$
|L|=L\,\frac{x_1+x_2+x_3-x_1x_2x_3}2.\tag{4.3}
$$

The coefficient at $ij$ is $(w_i+w_j-w_h)/2$, and that at $i4$ is $e/2$. Applying (3.4) proves the formulas. A top pair containing $a$ has $w_i^2+w_j^2-w_h^2>0$ and $w_i+w_j-w_h>0$.

## 5 Sharp bounds for the two indices

[Web edition](/research/two-geometries/section-5) · PDF pp. 8–12

**Theorem 5.1 (Inertia of the logarithmic distance).**

Let $w_1\ge\cdots\ge w_k>0$ with $k\ge 4$. For the distance (2.2) on $\Gamma_k$,

$$
n_+(G_D)\ge k-1,\qquad n_-(G_D)\ge\binom{k-2}2.
$$

For the positive bound, regard the even sets as a vector space over $\mathbb F_2$ under symmetric difference. This space is the dual of $\Gamma_k$, of dimension $k-1$. If the positive characters failed to span it, a nonidentity $g$ would satisfy $\chi_T(g)=1$ on every positive mode. Equation (3.5) would give $D(g)^2\le 0$.

The negative bound requires more care. We first try all double flips outside the two heaviest coordinates. If a distance between these points can be shortened by reversing all signs, we use six coordinates to start the count and then add the remaining coordinates one at a time.

## 5.1 When the double flips retain their lengths

**Lemma 5.2.**

Let $I$ consist of $m$ coordinates. Suppose every subset of $I$ of size at most four has weight at most $W/2$. Then $G_D$ has at least $\binom m2$ negative eigenvalues.

**Proof.**

Use all classes indexed by $B\subseteq I$ with $|B|\le 2$. Differences use at most four coordinates, so their lengths are ordinary weighted Hamming lengths. In particular the classes are distinct. Write $e_B$ for the unit vector at a class. For $i<j$ in $I$ put

$$
v_{ij}=e_\varnothing-e_{\{i\}}-e_{\{j\}}+e_{\{i,j\}}.
$$

These vectors have sum of entries zero. If the two endpoints have bit vectors $u,v$, their distance on this set is $\sum_{\ell\in I}w_\ell(u_\ell+v_\ell-2u_\ell v_\ell)$. A contrast on the first endpoint kills every monomial missing either of its two selected bits, and likewise on the second endpoint. In the square, the only surviving terms are therefore $8w_iw_ju_i u_j v_i v_j$ with the same pair selected at both ends. It follows that

$$
v_{ij}^\top G_Dv_{rs}=-4w_iw_j\,\mathbf1_{\{(i,j)=(r,s)\}}\quad(i<j,\ r<s).
$$

The restriction to their span is negative definite.

Take $I=\{3,\ldots,k\}$. The lemma finishes the proof if the sum of its largest four weights, or of all its weights if fewer, is at most $W/2$. This includes every $k=4$. The remaining case is $k\ge 5$ and

$$
w_3+w_4+w_5+w_6>w_1+w_2+\sum_{j\ge 7}w_j.\tag{5.1}
$$

For $k=5$ put $w_6=0$ only in the next calculation. Averaging a function independent of the added sign leaves its original average unchanged.

## 5.2 The first six coordinates

**Lemma 5.3.**

Under (5.1), every quartet $T=\{1,2,i,j\}$ with $3\le i<j\le\min(6,k)$ has $\lambda_T<0$.

**Proof.**

Condition on $t=|\sum_{j\ge 7}w_j x_j|$. Averaging over the two signs of that sum replaces $|L|$ by $M(\sum_{j=1}^6 w_j x_j)$, where

$$
M(s)=\tfrac12(|s+t|+|s-t|)=\max(|s|,t).
$$

Call the quartet weights $a\ge b\ge c\ge e>0$, with $a,b$ the top two. Call the remaining two weights $p\ge q\ge 0$. Introduce

$$
u=a-b,\quad v=c-e,\quad z=p-q,\quad R=a+b-p-q,\quad Q=p+q-c-e.
$$

Then $R\ge u+z$ since $b\ge p$, and $R+t<c+e$ by (5.1). The function $F(s,r)=M(s+r)+M(s-r)$ is symmetric, even and convex in each argument. It is therefore nondecreasing in each absolute argument.

Let $K$ be the sum of $\chi_T M$ over the $32$ opposite pairs of six-sign assignments, counting one representative per pair. We claim

$$
\begin{aligned}K={}&-2(c+e+R)+F(Q+R,z)+F(u+v,z)+F(u-v,z)\\ &-F(Q,u)-F(R,v).\end{aligned}\tag{5.2}
$$

To check this directly put $A=a+b+c+e$, $P=p+q$. With at most two negative signs the smallest possible sum is $w_3+w_4+w_5+w_6-w_1-w_2>t$. Hence $M$ takes the linear value. For zero, one and two negatives the contributions are $A+P,-4P,-3A+5P$, respectively. For example, with two negatives the six pairs in the quartet and the pair outside it contribute positively, and the eight mixed pairs negatively. Their sum is $6(A+P)-6A+(A-P)-8(A+P)+4A+8P=-3A+5P$. The three contributions add to $-2(A-P)$.

There remain ten splits into triples. If $p,q$ are separated, there are two negatives in the quartet. The three pairings of its weights give differences $a+b-c-e=Q+R$, $u+v$, $u-v$. The two placements of $p,q$ add $\pm z$. These give the three positive $F$-terms. If $p,q$ are together, place them on the negative side. Choosing $a$ or $b$ as the remaining negative gives $-F(Q,u)$, and choosing $c$ or $e$ gives $-F(R,v)$. This proves (5.2).

Regrouping the four values of $M$ and using $R\ge u+z$ gives

$$
F(u+v,z)+F(u-v,z)=F(v,u+z)+F(v,u-z)\le 2F(R,v).
$$

Also $M$ is $1$-Lipschitz, so $R\ge z$ and convexity give

$$
F(Q+R,z)\le 2M(Q)+2R\le F(Q,u)+2R.
$$

Consequently $K\le-2(c+e)+F(R,v)$. Since $R,v\ge 0$,

$$
F(R,v)=\max\{2R,2v,R+v+t,2t\}<2(c+e).
$$

Indeed $R+t<c+e$ and $v=c-e<c+e$. This proves strict negativity for every $t$. The conditional coefficient is $K/32$, so averaging and using (3.4) proves the lemma.

## 5.3 Counting the modes with a fixed largest index

**Lemma 5.4.**

Under (5.1), for each $7\le i\le k$ at least $i-3$ negative characters have largest index $i$.

**Proof.**

Fix $i$. In this proof write

$$
a=w_i,\quad b=w_2,\quad R=\sum_{j>i}w_j,\quad U=\sum_{j>i}w_jx_j,\quad S=\sum_{j<i}w_jx_j.
$$

Since $w_3+w_4\le w_1+w_2$, (5.1) gives

$$
R+a<w_5+w_6\le 2b.\tag{5.3}
$$

Define $C(z)=\max(-a,\min(a,z))$ and the following function of the first $i-1$ signs by

$$
H(x)=\mathbb E_U C(S+U)-\frac aW S.
$$

It is odd under reversal of all these signs. For each odd $D'\subseteq\{1,\ldots,i-1\}$,

$$
\widehat H(D')=\mu_{D'\cup\{i\}}.\tag{5.4}
$$

Indeed averaging $x_i|L|$ over $x_i$ gives $(|S+U+a|-|S+U-a|)/2=C(S+U)$. The subtracted linear function is exactly the pair correction in (3.4).

We show that for every nonempty $B\subseteq\{3,\ldots,i-1\}$ there is a negative coefficient of $H$ whose index meets $B$ oddly. Suppose this fails for some $B$. Let $x^B$ reverse the signs on $B$ and put $K(x)=H(x)-H(x^B)$. Its coefficients are twice those meeting $B$ oddly, and zero otherwise. They are all nonnegative. In particular

$$
K(\mathbf1)\ge 0,\quad K(\mathbf1)\ge K(x),\quad K(\mathbf1)-K(\mathbf1^{\{2\}})=2\sum_{D'\ni 2}\widehat K(D').\tag{5.5}
$$

Equality of the last two evaluations would force $K$ to be independent of the second coordinate on the entire cube.

Let $A$ be the complement of $B$ among the first $i-1$ coordinates. Write $F=w(A)$, $G=w(B)$, $F'=F-2b\ge 0$, since $1,2\in A$. For signed totals $y$ on $A$ and $g\ge 0$ on $B$ we have

$$
K(x)=\mathbb E_U D_g(y+U)-2ag/W,\tag{5.6}
$$

$$
D_g(z)=C(z+g)-C(z-g)=\max\{0,\min(2a,2g,a+g-|z|)\}.\tag{5.7}
$$

The last equality follows by taking the length of $[z-g,z+g]\cap[-a,a]$. Thus $D_g$ is nonincreasing in $|z|$.

![Against |z|, D_g starts at 2 min(a,g), stays level through |a−g|, falls linearly to zero at a+g and then remains zero.](/publications/research-editions/two-geometries/figure-3.svg)

Figure 3: The difference in (5.7). For $0\le z_1<z_2$ and $g>0$, the decrease is strict if $z_1<a+g$ and $z_2>|a-g|$. The two cases of the proof arrange such a decrease without any compensating increase.

Case 1. Some index from $3$ through $6$ lies in $A$. Here $F-b\ge w_1+w_6>R+a$ by (5.3). For every possible $U$,

$$
(F+U)^2-(F'+U)^2=4b(F-b+U)>0.
$$

Taking $g=G$ in (5.6) gives $K(\mathbf1)\le K(\mathbf1^{\{2\}})$. By (5.5) equality holds and $K$ ignores coordinate $2$. Also $G>F-R-a$, since otherwise $D_G(F+U)=0$ always, forcing $K(\mathbf1)=-2aG/W<0$.

Choose a possible value $u$ of $U$ with $0\le u\le a$. Starting from zero, sign each tail weight against the current sum. Its absolute value stays at most $a$, and a final reversal gives the required sign. The empty tail gives $u=0$. Since $R+u<2b$,

$$
G>F-R-a>F'+u-a.
$$

We can choose signs on $B$ with positive total $g$ satisfying

$$
F'+u-a<g<F+u+a.
$$

If $G$ is below the upper endpoint, take $g=G$. Otherwise move from $G$ to $-G$ by flipping its summands one at a time. Each decrement is at most $2b$, less than the width $2b+2a$. The first total strictly below the upper endpoint is positive because that endpoint exceeds $2b$.

Now $F'+u<a+g$ and $F+u>|a-g|$, the latter since $F\ge 2b\ge 2a$ and $g<F+u+a$. Thus $D_g(F'+u)>D_g(F+u)$. For every other tail value the same weak inequality holds by the squared difference above. Averaging contradicts independence of coordinate $2$.

Case 2. All four indices from $3$ through $6$ lie in $B$. Equation (5.1) now implies $G>F+R+a$. For $g=G$, both $D_G(F+U)$ and $D_G(F'+U)$ equal $2a$ for all tail values. Again (5.5) forces independence of coordinate $2$. This time choose the first total in the same decreasing walk that is strictly below $F+R+a$. Its step size gives

$$
F'+R+a\le g<F+R+a.
$$

For every $U$, $|F'+U|\le F'+R\le g-a$, so $D_g(F'+U)=2a$. But $D_g(F+R)<2a$, and $U=R$ has positive probability. This contradicts independence once more.

We have proved the assertion for every $B$. Project the indicator vectors of the negative Fourier sets of $H$ onto coordinates $3,\ldots,i-1$ over $\mathbb F_2$. Their orthogonal complement is trivial, since a nonzero vector in it would give a forbidden $B$. They span dimension $i-3$. Now (5.4) supplies at least $i-3$ distinct negative modes with largest index $i$.

**Completion of the proof of Theorem 5.1.**

The positive bound was proved using (3.5). For the negative bound, Lemma 5.2 settles the case complementary to (5.1). In the latter case Lemma 5.3 gives three modes if $k=5$ and six if $k\ge 6$. In the latter range Lemma 5.4 counts disjoint additional sets, giving

$$
6+\sum_{i=7}^k(i-3)=\binom{k-2}2.
$$

## 5.4 Separate examples of equality

**Proposition 5.5 (Sharpness).**

For each $k\ge 4$ the following signatures occur for weights that are logarithms of distinct odd primes.

$$
\left(k-1,\binom{k-1}2\right),\qquad \left(3+3(k-3),\binom{k-2}2\right).
$$

**Proof.**

First take $w_1\ge\sum_{j>1}w_j=:V$. Fixing the first sign positive gives an ordinary weighted Hamming cube. Since $|L|=x_1L$, the nonzero eigenvalues are precisely

$$
\lambda_{1j}=\tfrac N4 Vw_j\quad(j>1),\qquad\lambda_{ij}=-\tfrac N4 w_iw_j\quad(1<i<j).
$$

A prime larger than the product of the $k-1$ other primes suffices.

For the second construction, take the three largest weights close to $1$ and the sum of the others small and positive. When $w_2+w_3-w_1>\sum_{j>3}w_j$, the sign is the majority of the first three and (4.3) still holds with the full $L$. Expanding it and subtracting the pair correction gives

$$
\begin{aligned}\mu_{ij}&=(w_i+w_j-w_h)/2-w_iw_j/W &\{i,j,h\}&=\{1,2,3\},\\ \mu_{ij}&=w_j(1/2-w_i/W) & i&\le 3<j,\\ \mu_{ij}&=-w_iw_j/W & 3&<i<j,\\ \mu_{123j}&=-w_j/2 & j&>3.\end{aligned}
$$

All unlisted modes vanish. The first line tends to $1/6$ and the factor in parentheses in the second tends to $1/6$ as the three weights tend to $1$ and the small total tends to zero. Thus the last two lines give exactly $\binom{k-3}2+k-3=\binom{k-2}2$ negatives.

Fix $k-3$ odd primes. By Bertrand’s postulate, for large integers $M$ we may take a prime in each interval $(M,2M)$, $(2M,4M)$ and $(4M,8M)$. Divide all weights by $\log M$. This rescales every Gram eigenvalue by the same positive factor, and the normalised weights approach the stated limit.

## 6 Rank for logarithms of prime powers

[Web edition](/research/two-geometries/section-6) · PDF pp. 12–13

The two separate index bounds do not give the best rank bound in the arithmetic case. The distinction already occurs at four coordinates. For $a=\sqrt5$, $b=c=e=1$, Proposition 4.2(i) gives three zero pairs because $(3-\sqrt5)(3+\sqrt5)=4$. The rank is four. Arithmetic weights exclude this much cancellation.

**Theorem 6.1 (Arithmetic rank).**

Suppose $k\ge 4$ and the $w_i$ are logarithms of multiplicatively independent positive algebraic numbers greater than one. Then

$$
\operatorname{rank}G_D\ge\binom k2.
$$

For $k\ge 5$ equality holds exactly when the greatest weight exceeds the sum of the remaining weights. In particular the theorem applies to prime powers with distinct prime bases.

We use the six exponentials theorem in the following form [6, Theorem 2.1]. If $x_1,x_2$ are linearly independent over $\mathbb Q$ and $y_1,y_2,y_3$ are linearly independent over $\mathbb Q$, at least one of the six numbers $\exp(x_i y_j)$ is transcendental.

**Lemma 6.2.**

Under the hypotheses of Theorem 6.1, two zero pair modes cannot have a common index. For an even set $T$ of size at least four, $\lambda_T=0$ precisely when all $k$ coefficients $\widehat f(T\triangle\{j\})$ vanish, where $f=\operatorname{sgn}L$.

**Proof.**

The weights are rationally independent, so no signed sum vanishes and $f$ takes the values $\pm1$. Its Fourier coefficients are rational. Multiplying by $L$ gives

$$
\widehat{|L|}(T)=\sum_{j=1}^k w_j\widehat f(T\triangle\{j\}).\tag{6.1}
$$

Independence and (3.4) give the second assertion. If pairs $ij,ih$ were both zero, the two numbers $w_iw_j/W,w_iw_h/W$ would be rational combinations of the weights. Their exponentials would be algebraic. Take the two lists

$$
(1,w_i/W),\qquad(W,w_j,w_h).
$$

Each is rationally independent, since $W$ contains weights outside the indicated indices. All six exponentials would be algebraic, a contradiction.

**Proof of Theorem 6.1.**

There are at most $\lfloor k/2\rfloor$ missing pair modes. In the dominant case Proposition 5.5 gives rank $\binom k2$. Otherwise $f$ has a nonzero coefficient on an odd set of size at least three. Indeed if $f=\sum_j c_j x_j$, then $f^2=1$ gives $c_i c_j=0$ for $i\ne j$. Monotonicity makes $f$ a positive coordinate, which would require dominance. Rational independence rules out equality of a weight with the sum of the others.

First take $k\ge 5$. A supported set of size at least five produces $k$ distinct nonzero modes of size at least four by toggling a single index in (6.1). Two supported triples each produce $k-3$ quartets by adjoining one index. They share at most one quartet, so they produce at least $2k-7>\lfloor k/2\rfloor$ higher modes. In either case the rank is strictly above $\binom k2$.

It remains possible that exactly one triple is supported and no larger set is. There is then no singleton outside the triple in the support. Flipping such a singleton would change $f$ by a fixed nonzero amount when the sign changes from minus to plus, independently of the other variables. A function with values $\pm1$ would then be that coordinate up to sign. Hence $f$ depends only on the triple. Averaging $L$ over the other signs preserves its strict sign. A three-term positive weighted sum without a dominant coordinate has the majority sign. Consequently the expansion in Proposition 5.5 applies with this triple first. The mixed pairs are strictly positive because all weights are below $W/2$, and all pairs outside the triple are negative. At most one of the three internal pairs is zero by Lemma 6.2. The $k-3$ nonzero quartets more than compensate for it.

Finally let $k=4$ without dominance. In the two cases of Proposition 4.2 all possible zero pairs lie within a set of three indices. At most one is zero. The all-four mode is strictly negative by Theorem 4.1, giving rank at least six.

This argument does not decide whether a single pair mode can vanish for distinct prime logarithms. The restriction on pairs uses transcendence theory, whereas (6.1) decides the higher zero modes by integer comparisons of products and exact sign counts in the prime case.

## 7 The larger overlap on the full residue quotient

[Web edition](/research/two-geometries/section-7) · PDF pp. 14–18

## 7.1 A comparison of quadratic forms

Return to all residues in $R_n$. We shall use the order $B\succeq C$ for real symmetric matrices when $v^\top(B-C)v\ge 0$ for every real vector $v$ in the indicated space. Write $R$ for the permutation matrix of $b\mapsto-b$, and call $v$ even if $Rv=v$. For $a\ge 1$ put

$$
A_a(b,c)=A(b,c)^a,\quad B_a(b,c)=K_+([b],[c])^a,\quad M_a(b,c)=K_-([b],[c])^a.
$$

All three matrices here are indexed by *residues*. We will specify when a matrix is indexed by distinct orbits instead.

**Theorem 7.1 (Positivity at every modulus).**

For every $n\ge 1$ and every real $a\ge 1$, $A_a$ is strictly positive definite. On the even subspace of $\mathbb R^{R_n}$,

$$
B_a\succeq(2-\sqrt2)A_a.\tag{7.1}
$$

The matrix $K_+^{\circ a}$ indexed by distinct elements of $X_n$ is strictly positive definite. On $m$ such elements the distances $d_a$ give an affinely independent Euclidean configuration of dimension $m-1$.

The maximum operation itself offers no positivity guarantee. On the unit circle take the four directions at multiples of $\pi/4$ from $0$ to $3\pi/4$. Maximising over the identity and negation gives absolute inner products. The resulting matrix has first row $(1,1/\sqrt2,0,1/\sqrt2)$ and the alternating vector has eigenvalue $1-\sqrt2$.

For the arithmetic family we exploit a different identity. Entrywise maximum and minimum commute with positive powers. Hence

$$
B_a=A_a+A_aR-M_a.\tag{7.2}
$$

On even vectors the first two terms agree. It will suffice to show $M_a\preceq\sqrt2\,A_a$, for which we need no lower bound on $M_a$.

## 7.2 An integral for the smaller overlap

Give $t\in\mathbb R$ probability density

$$
\frac1{2\pi(t^2+1/4)},\qquad z=\tfrac12+it.
$$

Its characteristic function is $e^{-|s|/2}$, by Fourier inversion of $e^{-|s|/2}$, whose transform is $1/(t^2+1/4)$ with angular frequency. Thus for $u,v>0$,

$$
\mathbb E_t[u^z v^{\bar z}]=\sqrt{uv}\,e^{-|\log(u/v)|/2}=\min(u,v).\tag{7.3}
$$

We take complex powers using the real logarithm of the positive base.

At $p^e\Vert n$ put $P=p^a$ and write

$$
G_p(x,y)=P^{\min(e,v_p(x-y))-e},\qquad H_p(t)(x,y)=G_p(x,y)^z G_p(x,-y)^{\bar z}
$$

on $R_{p^e}$, with $v_p(0)=\infty$. By the Chinese remainder theorem, after the same ordering of rows and columns,

$$
A_a=\bigotimes_{p\mid n}G_p,\qquad M_a=\mathbb E_t\bigotimes_{p\mid n}H_p(t).\tag{7.4}
$$

The same $t$ is used at every prime. Independent variables would take the minimum locally, which would allow more than one choice of orientation.

The matrix $G_p$ is strictly positive definite. Indeed

$$
P^e G_p=\mathbf1\mathbf1^\top+\sum_{j=1}^e(P^j-P^{j-1})[x\equiv y\pmod{p^j}].\tag{7.5}
$$

Each bracket denotes the matrix of the indicated relation. It is a sum of outer products of class indicators. At $j=e$ it is the identity and has a positive coefficient. Thus $A_a$ is strictly positive definite. For $n=1$ the matrices are $(1)$, which settles that case.

## 7.3 Common local matrices for the two orientations

Our next step is to expand $G_p$ and $H_p(t)$ in the same positive semidefinite matrices. Only their scalar coefficients will differ. Write $R_p$ for negation on $R_{p^e}$, and put

$$
h(x)=e-\min(e,v_p(x)),\qquad\delta=\begin{cases}1,&p=2,\\0,&p\text{ odd}.\end{cases}
$$

The additive order of $x$ is $p^{h(x)}$. We call the set of elements of order $p^h$ the shell $h$. On a positive shell write $x=p^{e-h}u$ with $u$ a unit modulo $p^h$. Define

$$
C_p(x,y)=P^{-\max(h(x),h(y))}P^{\delta\,\mathbf1_{\{h(x)=h(y)>0\}}}.\tag{7.6}
$$

For $1\le h\le e$, $1\le j\le h-\delta$, let $Y_{hj}(x,y)$ be one if $x,y$ lie on shell $h$ and their unit parts agree modulo $p^{\delta+j}$, and zero otherwise. Put

$$
E_{hjs}=P^{-h+\delta}(P^j-P^{j-1})\,Y_{hj}\,\frac{I+sR_p}2,\qquad s\in\{1,-1\}.\tag{7.7}
$$

The last expression uses ordinary matrix multiplication.

**Lemma 7.2 (Local expansion).**

The matrices $C_p,E_{hjs}$ are real symmetric and positive semidefinite. With the ranges just specified,

$$
G_p=C_p+\sum_{h,j,s} E_{hjs},\qquad\qquad H_p(t)=C_p+\sum_{h,j,s}r(P,j,s)E_{hjs},\tag{7.8}
$$

$$
r(P,j,s)=\frac{A_j+s\overline{A_j}}{P^j-P^{j-1}},\qquad\qquad A_j=P^{jz}-P^{(j-1)z}.\tag{7.9}
$$

**Proof.**

The first factor of (7.6) is $\min(P^{-h(x)},P^{-h(y)})$, the inner product of the indicators of the intervals from $0$ to those endpoints. The adjustment at $2$ adds a nonnegative multiple of the all-ones block on each positive shell. Each $Y_{hj}$ is a sum of outer products of indicators, extended by zero off its shell. It commutes with $R_p$ since simultaneous negation preserves congruence. Multiplication by either orthogonal projection $(I+sR_p)/2$ therefore preserves positive semidefiniteness.

On different shells, both $x-y$ and $x+y$ have the larger of the two orders. Both local overlaps equal $C_p(x,y)$, as they also do at $x=y=0$. On a common positive shell write $x=p^{e-h}u$, $y=p^{e-h}v$. At an odd prime the congruences $u\equiv v$ and $u\equiv -v\bmod p$ cannot both hold. At $2$ both hold modulo $2$, and they cannot both hold modulo $4$. In either case, beyond the first $\delta$ digits at most one sign continues to agree. For $p=2,h=1$ there are no further digits and the entire contribution is $C_p$.

Let $\ell$ be the larger number of extra matching digits in the two orientations. If the positive orientation attains it, the overlap factors are $P^{-h+\delta}P^\ell$ and $P^{-h+\delta}$. In $H_p(t)$ the required multiplier of $P^{-h+\delta}$ is $P^{\ell z}$. If the negative orientation attains the maximum, its multiplier is $P^{\ell\bar z}$. Both statements include $\ell=0$. Summing (7.7) over $s$ leaves the scalar multiple of $Y_{hj}$. With the coefficients in (7.9) the same sum becomes

$$
P^{-h+\delta}\big(A_jY_{hj}+\overline{A_j}\,Y_{hj}R_p\big).
$$

As $j$ runs through the matching digits these increments telescope to exactly the required powers. This proves both expansions.

## 7.4 The small primes

In a tensor term of (7.4) write $r_p=1$ for a background choice $C_p$ or an absent prime, and $r_p=r(p^a,j,s)$ otherwise. All expectations in what follows refer to the single variable $t$.

**Lemma 7.3 (One factor).**

For a nonbackground choice,

$$
|r(P,j,s)|\le\frac{2P^{-(j-1)/2}}{\sqrt P-1},\qquad \mathbb E|r(P,j,s)|^2=\frac2{P^{j-1}(P-1)}.\tag{7.10}
$$

**Proof.**

The first bound follows from $|A_j|\le P^{(j-1)/2}(\sqrt P+1)$. Equation (7.3) gives $\mathbb E|A_j|^2=P^j-P^{j-1}$. Also $\mathbb E A_j^2=1-2+1=0$, since $\mathbb E b^z=\min(b,1)=1$ for every $b\ge 1$. Expanding $|A_j+s\overline{A_j}|^2$ gives the second formula.

For $p\ge 11$ the uniform bound in (7.10) is below one. Multiplying the separate suprema for the smaller primes would lose too much. We pair $2$ with $7$ and $3$ with $5$, before applying Cauchy–Schwarz.

**Lemma 7.4 (Two joint estimates).**

For any choices in the local expansions and every real $a\ge 1$,

$$
\mathbb E|r_2r_7|^2\le 2,\qquad \mathbb E|r_3r_5|^2\le 1.\tag{7.11}
$$

**Proof.**

When either choice in a pair is constant, (7.10) suffices. If the depth $j$ at $7$ or $5$ is at least two, its uniform bound is at most one, since $2/(\sqrt P(\sqrt P-1))\le 1$ for $P\ge 5$. If the depth at $2$ is at least two, the joint second moment is at most $4/(\sqrt7-1)^2<2$. If the depth at $3$ is at least two, the corresponding bound is $4/(3(\sqrt5-1)^2)<1$. This leaves depth one at both primes of each pair.

For $x>1$ and $s=\pm1$ write $C(x)=x^z+x^{\bar z}$ and

$$
U_s(x)=|x^z+sx^{\bar z}-1-s|^2=2x+2(1+s)+sC(x^2)-2(1+s)C(x).
$$

By (7.3), for $x,y\ge 1$,

$$
\mathbb E C(x)=2,\qquad \operatorname{Cov}(C(x),C(y))=2(\min(x,y)-1).\tag{7.12}
$$

Indeed the two unmixed products in $\mathbb E C(x)C(y)$ have expectation one each, and the two mixed products have expectation $\min(x,y)$ each. In particular $\mathbb E U_s(x)=2(x-1)$. Put $N_{s,t'}(x,y)=\mathbb E[U_s(x)U_{t'}(y)]$ for signs $s,t'$. The desired moment is this numerator divided by $B=(x-1)^2(y-1)^2$.

For $1<x<y$, the only comparison in the four covariances that can change is that of $x^2$ with $y$. Substituting (7.12) gives

$$
\begin{aligned}N_{s,t'}(x,y)={}&2(x-1)\big[2(y-1)+(2+t')\{2-s(x-1)\}\big]\\ &+4s(1+t')(x^2-y)_+.\end{aligned}\tag{7.13}
$$

For clarity, when $x^2\le y$ the covariance of $U_s(x),U_{t'}(y)$ is $2[s(x^2-1)-2(1+s)(x-1)][t'-2(1+t')]$. Adding the product of the means gives the first line. Replacing $x^2$ by $y$ in the single affected covariance gives the second.

*The pair* $2,7$. Take $x=2^a$, $y=7^a$, so $x^2<y$. The first line of (7.13) is largest at $s=-1,t'=1$. Thus the moment is at most

$$
\frac{2(2y+3x+1)}{(x-1)(y-1)^2}\le\frac76<2.
$$

The expression decreases in both variables for $x\ge 2,y\ge 7$, as is seen by writing $2y+3x+1=3(x-1)+2y+4$ for the $x$-comparison and $2y+3x+1=2(y-1)+3x+3$ for the other.

*The pair* $3,5$. Now $x=3^a$, $y=5^a$ and $x^2>y$. The four numerators are given in Table 1. To see directly that they are at most $B$, put $U=x-3$, $V=y-5$. In all four cases the mixed terms of $B-N_{s,t'}$ are

$$
U^2V^2+8U^2V+4UV^2+28UV.
$$

The last column gives the rest, with nonnegative coefficients throughout. Since $U,V\ge 0$, this proves the second bound.

Table 1: Depth one at $3$ and $5$. The last column is the remainder of $B-N_{s,t'}$ after subtracting the four common mixed terms.

| $(s,t')$ | $N_{s,t'}(x,y)/2$ | Remainder |
| --- | --- | --- |
| $+{}+$ | $x^2+2xy+10x-6y-7$ | $14U^2+4V^2+12U+32V$ |
| $+{}-$ | $(x-1)(2y+1-x)$ | $18U^2+4V^2+52U+24V+32$ |
| $-{}+$ | $(x+1)(2y-1-x)$ | $18U^2+4V^2+60U+16V+16$ |
| $-{}-$ | $(x-1)(x+2y-1)$ | $14U^2+4V^2+36U+24V+16$ |

## 7.5 Passage to global sign classes

**Proof of Theorem 7.1.**

Expand both tensor products in (7.4) using Lemma 7.2. Each term is a tensor product of positive semidefinite matrices. Its coefficient for $A_a$ is one, and the corresponding coefficient for $M_a$ is $\mathbb E\prod_p r_p$. This number is real, since replacing the integration variable by its negative conjugates every factor. No commutativity between different summands is required. By Lemmas 7.3 and 7.4,

$$
\left|\mathbb E\prod_p r_p\right|\le\mathbb E|r_2r_7r_3r_5|\le\big(\mathbb E|r_2r_7|^2\,\mathbb E|r_3r_5|^2\big)^{1/2}\le\sqrt2.
$$

Thus $\sqrt2\,A_a-M_a$ is a nonnegative combination of the same positive semidefinite tensors. Equation (7.2) gives (7.1), with a strictly positive coefficient, on even vectors.

For a vector $c$ on the orbits lift $c_{[b]}$ to the value $v_b=c_{[b]}/\#[b]$ at every member $b$. This gives a nonzero even vector whenever $c\ne 0$, including at singleton orbits. Since $B_a$ is constant on every product of two orbits,

$$
c^\top K_+^{\circ a}c=v^\top B_av\ge(2-\sqrt2)v^\top A_av>0.
$$

The strict inequality uses (7.5). Before passage to the quotient, opposite residues may have identical rows.

Finally, restrict the quotient kernel to any $m$ classes and call the result $B$. Positive semidefiniteness and unit diagonal suffice for a representation by unit vectors with squared separations $2-2B_{ij}$. Strict positivity makes the vectors linearly independent. Equivalently, $G_{d_a}=JBJ$ is positive definite on the $(m-1)$-dimensional zero-sum space. This proves affine independence and minimality.

## 8 Two geometries on the same eight points

[Web edition](/research/two-geometries/section-8) · PDF pp. 18–19

## 8.1 The comparison at 2310

At $2310=2\cdot3\cdot5\cdot7\cdot11$, take the local-sign orbit of $1$. There are eight classes, out of $1156$ classes on the full residue quotient. Fix the sign at $11$ to be positive. Index the classes by the set $B$ of negative signs among $3,5,7$. In the following display the residue listed is the smaller of the two nonnegative representatives of the class, so its signs may have been reversed.

| $B$ | $\varnothing$ | $\{3\}$ | $\{5\}$ | $\{3,5\}$ | $\{7\}$ | $\{3,7\}$ | $\{5,7\}$ | $\{3,5,7\}$ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Residue | $1$ | $769$ | $461$ | $1079$ | $659$ | $881$ | $1121$ | $419$ |
| $1/K_+$ | $1$ | $3$ | $5$ | $15$ | $7$ | $21$ | $33$ | $11$ |
| $1/K_-$ | $1155$ | $385$ | $231$ | $77$ | $165$ | $55$ | $35$ | $105$ |

These are comparisons with the identity. For the pair $B,C$, read the column $B\triangle C$. In the penultimate column the two competing products are $5\cdot 7=35$ and $3\cdot 11=33$. Taking the smaller product is essential even though we have fixed the sign at $11$.

Write $q_B$ for the entry of the $1/K_+$ row. Use prime labels for the even sets $T$. For $T\ne\varnothing$, the two eigenvalues are

$$
\lambda_T(D)=-\frac12\sum_B(-1)^{|T\cap B|}\log^2 q_B,\qquad\lambda_T(d)=\sum_B\frac{(-1)^{|T\cap B|}}{q_B}.\tag{8.1}
$$

Indeed $G_d=JK_+J$, so on these characters the chord eigenvalue is just the kernel eigenvalue. The constant eigenvalue of the kernel is $2208/1155$ and becomes zero upon centring.

For example the all-four character gives the chord numerator $1155-385-231+77-165+55+35-105=436$. For $D$, $11\cdot3<7\cdot5$ puts us in Proposition 4.2(ii). The only doubtful pair is $\{5,7\}$. Its value is positive since $\log^2 5+\log^2 7>\log^2 11$ and $5\cdot7>11$. Theorem 4.1 gives the remaining sign directly, as $\lambda_{\{3,5,7,11\}}=-\log(1155)\log 3<0$. Thus the signatures are $\mathbf{(6,1)}$ and $\mathbf{(7,0)}$ on precisely the same points. Figure 4 shows that all seven characters survive both operations. A change of length has changed the sign of a direction even though each distance matrix recovers every entry of the other.

![For T = {3,5}, {3,7}, {3,11}, {5,7}, {5,11}, {7,11}, {3,5,7,11}, logarithmic eigenvalues are 4.210959, 3.471654, 2.478541, 1.898547, 6.818331, 9.950187, −7.747255. Corresponding chord eigenvalues have numerators 796, 884, 964, 1152, 1312, 1488, 436 over 1155.](/publications/research-editions/two-geometries/figure-4.svg)

Figure 4: The nonconstant eigenvalues at $2310$. Bars start at zero and use a separate linear scale in each column. Logarithmic values are rounded to six decimal places. Chord values are exact. Only the outlined bar extends to the left of zero.

## 8.2 Which sign orbits admit every positive power?

The all-four character also explains why the restriction on powers in Theorem 7.1 matters. Here we vary the exponent on a fixed sign orbit. The optimal uniform range on $X_n$ is a separate question.

**Proposition 8.1 (All positive powers on a sign orbit).**

For positive weights in (2.2), the matrix with entries $e^{-aD}$ is strictly positive definite for every $a>0$ if and only if $k\le 3$ or the largest weight is at least the sum of the others. In every other case the matrix has a negative eigenvalue for all sufficiently small $a>0$.

**Proof.**

The result is immediate on one or two points. With three coordinates let $r,s,t$ be the three distances from the identity. Each nonconstant eigenvalue, after a permutation of the lengths, is

$$
1+e^{-at}-e^{-ar}-e^{-as}\ \ge\ (1-e^{-ar})(1-e^{-as})>0
$$

by $t\le r+s$. The constant eigenvalue is positive. In the dominant case fix the heaviest sign positive. The kernel is the tensor product over the other coordinates of the matrices $\left(\begin{smallmatrix}1&e^{-aw_j}\\e^{-aw_j}&1\end{smallmatrix}\right)$, each strictly positive definite.

Suppose now $k\ge 4$ and all weights are strictly below $W/2$. Until four remain, merge the two smallest weights. With $j>4$ weights the sum of the two smallest is at most $2W/j<W/2$. Each merge restricts to signs constant on the merged block, preserving the total and the distance rule. This gives a balanced four-coordinate subspace.

For its all-four character $\chi$, the kernel eigenvalue $h(a)=\sum_{x\in\Gamma_4}\chi(x)e^{-aD(x)}$ satisfies $h(0)=0$. With $u,e,A_4$ as in Theorem 4.1 and its proof, we obtain

$$
h'(0)=-\sum_x\chi(x)D(x)=A_4/4=-\min(u,2e)<0.
$$

Thus the restriction has a negative direction for all sufficiently small positive $a$. Extending the witnessing vector by zero proves the same for the original matrix.

At $2310$, $h'(0)=-2\log 3$, whereas $h(1)=436/1155$. The negative direction near zero is orthogonal to the constant vector, so centring cannot remove it. This calculation concerns powers of the overlap. The logarithmic signature in Figure 4 uses the square of the logarithmic distance.

## 9 What the larger overlap can conceal

[Web edition](/research/two-geometries/section-9) · PDF pp. 20–21

## 9.1 Reconstruction on one sign orbit

The map from a modulus and an orbit to a matrix is a different step from the map $K_+\mapsto D$ or $K_+\mapsto d$. We now assume the entire local-sign orbit is given by its exact matrix as in Definition 2.1. Neither the ambient quotient nor the original residue labels are supplied.

**Proposition 9.1 (The visible prime powers).**

For an orbit with more than one point, the multiset of entries in one row of $K_+$ determines $k$. It determines either all prime-power components of $m=n/\gcd(n,2b_0)$, or exactly $k-1$ of them. In the second case, if their product is $P$, the possible remaining components are precisely the prime powers $Q>P$ coprime to $P$. Even the full matrix cannot distinguish these choices.

**Proof.**

The row has $2^{k-1}$ entries. By Proposition 2.3 its reciprocals are

$$
\{t:t\mid m,\ \gcd(t,m/t)=1,\ t<\sqrt m\}.
$$

Each occurs once. Indeed division into whole prime-power components gives complementary coprime divisors. Equality of the two would force $m=1$, and distinct subsets have different products.

The prime powers greater than one in this set are exactly the individual components below $\sqrt m$. At most one component can be larger. If one is missing, it satisfies $Q>\sqrt{PQ}$, or $Q>P$. Conversely, fix its sign positive. Every mismatch product $t$ of visible components is at most $P$, whereas its complement is at least $Q$. Thus every pair has $K_+=1/t$, independently of $Q$. All such choices occur, for instance with $b_0=1$, $n=2PQ$.

A singleton alone cannot distinguish zero active factors from one. Even when $m$ is known, one needs further information to infer $n$. For a unit $b_0$, $m=n/\gcd(n,2)$, so $105$ and $210$ give the same orbit record. For nonunits there are more possibilities.

## 9.2 The moduli 22,470 and 22,890

**Proposition 9.2 (One supplementary fraction).**

Let $n=210p$ with $p>105$ prime and take $\mathcal O_n(1)$. The maximum-overlap matrices are identical under the labelling by the three signs at $3,5,7$ relative to the sign at $p$. On this family, one additional normalised minimum overlap at a known pair recovers $n$.

**Proof.**

Choose representatives $b,c$ with sign $+$ at $p$. Let $t\mid 105$ be the product of the smaller odd primes where they differ. At each odd prime the difference vanishes exactly on agreement and the sum exactly on disagreement, since the two signs are distinct. At $2$ both vanish. Thus

$$
\gcd(n,b-c)=n/t,\qquad \gcd(n,b+c)=2t.
$$

Since $t\le105<p\le 105p/t$, the fractions in decreasing order are

$$
K_+=1/t,\qquad K_-=t/(105p),\qquad K_+K_-=2/n.\tag{9.1}
$$

This proves the assertion for every pair, including the diagonal.

For a concrete comparison take $p=107,109$. The eight possible reciprocals of the maximum are $1,3,5,7,15,21,35,105$ in either case. The three selected comparisons below exhibit what is lost.

| Mismatches | Common $K_+$ | $K_-$ at $22\,470$ | $K_-$ at $22\,890$ |
| --- | --- | --- | --- |
| None | $1$ | $1/11235$ | $1/11445$ |
| $3,5$ | $1/15$ | $1/749$ | $1/763$ |
| $3,5,7$ | $1/105$ | $1/107$ | $1/109$ |

An observer who can request the other orientation at the marked self-comparison $b=c=1$ obtains $K_-=2/n$, hence $n=2/K_-$. No mark is needed if the two fractions can be read for the same arbitrary pair, since then $n=2/(K_+K_-)$. The observer must know that fractions are normalised by the grid size, and that the source is an even modulus on the orbit of $1$. Access to the other comparison is an extra assumption. Nothing in a change of scale of $K_+$ supplies it.

More generally (2.3) recovers the adjusted modulus $m$ on a fixed local-sign orbit. In fact one matched pair then fixes the entire minimum-overlap matrix, since $K_-(u,v)=1/(mK_+(u,v))$ on that orbit. The product need not be constant on $X_n$. For example $[0],[1]$ give $1/n^2$, while $[0],[0]$ give $1$. No optimality among measurement procedures is asserted.

## A Exact checks of the examples and finite counts

[Web edition](/research/two-geometries/appendix-a) · PDF pp. 21–22

## A.1 Rational enclosures

Here is one way to verify the numerical signs without assuming any accuracy for a library logarithm. For $1\le x\le 2$, put $z=(x-1)/(x+1)$ and

$$
L_h(x)=2\sum_{j=0}^{h-1}\frac{z^{2j+1}}{2j+1},\qquad 0\le\log x-L_h(x)\le\frac{2z^{2h+1}}{(2h+1)(1-z^2)}.
$$

Integrate the geometric series for $2/(1-z^2)$ from $0$ to $z$, then bound the remaining denominators by the first one omitted. For a positive integer $q=2^e x$, $1\le x<2$, apply this rule to $x$ and $2$ in $\log q=e\log 2+\log x$. Both bounds are nonnegative, so they may be squared. In linear combinations of squares exchange the endpoints for each negative coefficient.

For example, with $h=32$, the following are outward enclosures. The first two use (4.1), and the last two use (8.1).

| $n$ | Quantity | Lower bound | Upper bound |
| --- | --- | --- | --- |
| $210$ | $\Delta$ | $0.010673046596$ | $0.010673046597$ |
| $330$ | $\Delta$ | $-1.952662384516$ | $-1.952662384515$ |
| $2310$ | $\lambda_{\{5,7\}}(D)$ | $1.898546820077$ | $1.898546820078$ |
| $2310$ | $\lambda_{\{3,5,7,11\}}(D)$ | $-7.747255245293$ | $-7.747255245292$ |

The same bounds give $\log^2 5+\log^2 7-\log^2 11>0.62$. The file check_examples.py enumerates the residues on each of the five orbits, computes both gcds for every ordered pair and compares them with Proposition 2.3. It also evaluates the character sums for $210,330,2310$. In particular the comparison between $22\,470$ and $22\,890$ uses two complete eight-by-eight matrices.

## A.2 A finite four-prime census

For comparison with Theorem 4.1, take the $77$ odd primes below $400$. For each of the $\binom{77}4=1\,353\,275$ quadruples we counted signs on the seven nonconstant characters. The table describes this finite set alone. In particular the all-four character need not account for every negative direction in a balanced example.

| Case | $(n_+,n_-,n_0)$ | Count | First quadruple in lexicographic order |
| --- | --- | --- | --- |
| Balanced | $(6,1,0)$ | $1\,335\,474$ | $3,5,7,11$ |
| Balanced | $(5,2,0)$ | $15\,134$ | $3,5,7,23$ |
| Balanced | $(4,3,0)$ | $1\,566$ | $3,5,7,41$ |
| Balanced | $(3,4,0)$ | $868$ | $3,5,7,47$ |
| Dominated | $(3,3,1)$ | $233$ | $3,5,7,107$ |

For reproducibility, four_prime_check.py uses the following integer bounds. With $B=2^{128}$, enclose each $B\log p_i$ using $h=60$ above and check that both endpoints have the same floor $b_i$. Write $W_b=\sum_i b_i$. For a subset $S$ put $v_S=\min\{\sum_{i\in S}b_i,\sum_{i\notin S}b_i\}$. Then $0\le BD(S)-v_S<k$. For each nonconstant character the signed sum of the $v_S^2$, using one representative per class, differs from $-2B^2\lambda_T$ by at most

$$
Nk(2W_b+k).
$$

Indeed the difference of the squares in each summand is bounded by $k(2v_S+k)$. The test accepts a nonzero sign only outside the error interval. Every pair passed. For the remaining all-four zeros the code also checks the exact cancellations of Lemma 6.2, certifying the signs of the linear sums before taking their character sums. These are exactly the dominated quadruples. No floating-point diagnostic enters the counts.

## A.3 A check of the joint moments

The file check_moments.py expands the squared absolute products in Lemma 7.4 before taking expectations. After clearing denominators, every term is an integer multiple of $u^zv^{\bar z}$, with $u,v$ monomials in the two bases. If $x=p^a$, $y=q^a$, the ordering of such monomials is the ordering of the corresponding integer products at $a=1$, since the same positive power is used throughout. Replacing each term by its minimum according to (7.3) gives a polynomial identity on each of the two curves. The script checks all eight polynomials and the four shifted differences in Table 1. The inequalities for all depths and real powers follow analytically in Section 7.

## A.4 A finite test of the inertia argument

As a check that includes ties, check_inertia.py tests every nonincreasing list of $k$ weights from $\{1,\ldots,7\}$ for $4\le k\le 10$, and from $\{1,\ldots,4\}$ for $k=11,12$. All $20\,147$ lists passed both index bounds. Equality at the boundary of (5.1) occurred in $1717$ lists. In the strict case the program also checked $30\,831$ quartet signs in Lemma 5.3 and $11\,534$ binary projection ranks in Lemma 5.4. This enumeration uses integer character sums. The proof for arbitrary real weights in Section 5 does not depend on the enumeration.

## Contributions

[Web edition](/research/two-geometries/contributions) · PDF p. 23

Jeremy Rodgers devised the Arithmetic Observatory’s Signs construction, including its grid comparisons and the examples at $210$ and $330$, and directed this investigation. Fable, an AI assistant, developed the original four-prime obstruction and the all-four character calculation in Theorem 4.1. Dot observed that grouping coordinates into four blocks extends the obstruction. Proposition 3.1 gives a direct four-point proof.

Astra, an AI assistant from OpenAI, developed the subsequent mathematical arguments, including the general inertia and rank results, the full-quotient kernel estimates and the reconstruction analysis. Astra also wrote and ran the verification programs, checked the derivations and prepared the manuscript and figures. The calculations and proof checks reported here were part of the development of the results and have not been independently reviewed.

## References

[Web edition](/research/two-geometries/references) · PDF p. 23

[1] J. C. Gower, [Properties of Euclidean and non-Euclidean distance matrices](https://doi.org/10.1016/0024-3795(85)90187-9), *Linear Algebra and its Applications* 67 (1985), 81–97.

[2] S. Khot and A. Naor, [Nonembeddability theorems via Fourier analysis](https://arxiv.org/pdf/math/0510547), arXiv:math/0510547 (2005), §3.

[3] H. W. Lenstra, Jr., [Lattices](https://pub.math.leidenuniv.nl/~stevenhagenp/ANTproc/06hwl.pdf#page=49), in *Algorithmic Number Theory*, MSRI Publications 44, Cambridge University Press, 2008, especially pp. 175–176.

[4] D. G. Mixon and Y. Qaddura, [Injectivity, stability, and positive definiteness of max filtering](https://arxiv.org/pdf/2212.11156#page=22), arXiv:2212.11156v2 (2024), §5, Theorem 38.

[5] J. Rodgers, [The cost of one global sign](/observatory/Research_Findings.pdf#page=5), *Arithmetic Observatory Research Findings*, EverythingEquation, pp. 2, 4–5.

[6] M. Waldschmidt, [The role of complex conjugation in transcendental number theory](https://webusers.imj-prg.fr/~michel.waldschmidt/articles/pdf/DION2005proceedings.pdf#page=4), in *Diophantine Equations*, N. Saradha (ed.), Narosa, 2007, Theorem 2.1.
