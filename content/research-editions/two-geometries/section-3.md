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
