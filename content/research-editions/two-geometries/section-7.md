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
