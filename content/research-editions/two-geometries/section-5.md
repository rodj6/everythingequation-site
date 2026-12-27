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
