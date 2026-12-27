We now know the total polynomial in any fixed comparison. To recover its primary constituents we first consider a single prime in the variable that counts levels. Write $M=M_{p}$, with $a,d,d_{j},m_{j}$ as in Section [2](/research/heat-ratio-law/section-2). Its reciprocal

$$
R(X)=X^{a}M(1/X)=X^{a}+m_{1}X^{a-1}+\cdots+m_{a}
$$

is monic. This time we need a disk centered at 1. Control of $|X|$ alone would not force the modulus of a factor evaluated at 1 to exceed one. The estimate is controlled by the number of summands of largest order, even if the other summands have very different lengths.

**Lemma 4.1 (The shifted disk).**

For $s=p^{r_{a}}$ every zero $\beta$ of $R$ satisfies

$$
|1-\beta|>s-1.
$$

More generally this exclusion holds for every real $s>1$ and $f(X)=\sum_{k=0}^{a}(q_{k}-q_{k+1})X^{k}$ with $q_{0}=1,\ q_{a+1}=0,\ q_{a}>0$ and $q_{k+1}\le q_{k}/s$ for $0\le k<a$.

*Proof.*

For the primary case take $q_{k}=p^{d_{a-k}-d}$ for $0\le k\le a$. These are the cumulative proportions in reverse order. Then $f=R/p^{d}$, and $q_{k+1}/q_{k}=p^{-r_{a-k}}\le1/s$ by the nonincreasing ranks. In the general case all $q_{0},\ldots,q_{a}$ are positive by backward induction. Telescoping gives

$$
f(X)=1+(X-1)L(X),\qquad L(X)=\sum_{k=1}^{a}q_{k}X^{k-1}.\tag{13}
$$

Set $b_{k}=s^{k}q_{k}$ through $k=a+1$ and $g(Y)=\sum_{k=0}^{a}(b_{k}-b_{k+1})Y^{k}$. Its coefficients are nonnegative with sum one and total $b_{1}>0$ in positive degrees. Since $g(X/s)=1-(s-X)L(X)$, we obtain

$$
(s-X)f(X)=(s-1)-(X-1)g(X/s).\tag{14}
$$

In the closed disk $|X-1|\le s-1$, equality in $|X|\le1+|X-1|\le s$ is possible only at $X=s$. Elsewhere $|g(X/s)|\le g(|X|/s)<1$, so the right side cannot vanish. At the excluded evaluation point $f(s)>0$ directly.

□

When $a=1$, $R=X+p^{d}-1$ and the distance is $s=p^{d}$. In particular $-1$ for $C_{2}$ lies on the unit circle about zero but is at distance two from one. The radius $s-1$ is one when $s=2$. Only this weaker exclusion is needed for irreducibility.

**Proposition 4.2 (Size of the exclusion disk).**

For a primary shell with $s=p^{r_{a}}$ and $\rho=|\beta-1|$ at a zero of $R$, we have $\rho|\beta|\ge s(s-1)$. For $a\ge2$ this implies

$$
\rho\sqrt{1+\rho^{2}+2\rho\cos(\pi/a)}\ge s(s-1).
$$

For fixed $p$ and terminal rank $r$, with $a$ unrestricted, the infimum of $\rho$ is $p^{r}-1$.

*Proof.*

Here $b_{1}=1$, so $g$ has no constant term. If $|\beta|<s$, use $|g(\beta/s)|\le|\beta|/s$ in ([14](/research/heat-ratio-law/section-4#eq-14)). Otherwise the disk bound already gives the product inequality. All coefficients of $f(1+T)$ are positive. For $|\arg T|<\pi/a$ the monomials at $T\neq0$ lie in an open half-plane through the origin after a rotation, so cannot sum to zero. Thus $|\arg(\beta-1)|\ge\pi/a$ on the principal branch, giving the displayed inequality. Its left side increases in $\rho>0$ and falls strictly short at $s-1$.

To approach the radius let $G_{p}=C_{p^{a}}^{r}$. Then $s=p^{r}$ and $g(Y)=Y^{a}$. Substitute $X=s\exp(w/a)$ in ([14](/research/heat-ratio-law/section-4#eq-14)). The equation for the right side to vanish becomes

$$
(se^{w/a}-1)e^{w}-(s-1)=0.
$$

The left side converges uniformly on compact sets to $(s-1)(e^{w}-1)$. On the circle of radius $1/2$ about $2\pi i$ the limit has positive minimum modulus, with exactly one simple zero inside. For large $a$ the uniform error is smaller than that minimum. Rouché’s theorem gives a zero $w_{a}$ inside. It cannot correspond to $X=s$, which would require $w_{a}\in2\pi ia\mathbb{Z}$. Consequently $s\exp(w_{a}/a)$ is a zero of $R$, tending to $s$ since $w_{a}$ stays bounded.

□

**Proposition 4.3 (Local irreducibility).**

Both $R$ and the unstretched shell polynomial $M$ are irreducible over $\mathbb{Q}$.

*Proof.*

Reduction modulo $p$ gives

$$
R(X)\equiv X^{a-1}(X-1)\quad (\text{mod }p).\tag{15}
$$

Indeed $m_{1}=p^{d_{1}}-1$ and every $m_{j}$ for $j\ge2$ is divisible by $p$. In particular 1 is a simple root of the reduction, also for $a=1$ or $p=2$.

Recall Gauss’s lemma in the form we need. An integral polynomial is primitive if its coefficients have gcd one. A product of primitive polynomials is primitive, since reduction modulo any prime gives a product of nonzero polynomials over a field. Clearing denominators and removing contents in a rational factorization of a primitive integral polynomial therefore leaves primitive integral factors and a scalar $\pm1$. Indeed the reduced scalar’s denominator divides all coefficients of the primitive product and its numerator then divides all coefficients of the original. In particular factors of a monic polynomial may be taken monic integral.

If $R=AB$ with both factors monic integral of positive degree, Lemma [4.1](/research/heat-ratio-law/section-4#lemma-4.1) gives

$$
|A(1)|=\prod_{\beta:A(\beta)=0}|1-\beta|>1,\qquad |B(1)|>1,
$$

counting roots with multiplicity. The product $A(1)B(1)=p^{d}$ then forces $p$ to divide both values. Both reductions vanish at one, contradicting ([15](/research/heat-ratio-law/section-4#eq-15)). This proves the claim for $R$. Since $M(0)=1$, every factor in a factorization of $M$ has nonzero constant term and taking reciprocals preserves degrees and products. Such a factorization would give one of $R$.

□

Murty’s criterion [[19](/research/heat-ratio-law/references#ref-19)] uses a prime value at a sufficiently large integer. Girstmair [[20](/research/heat-ratio-law/references#ref-20)] allows an absolute value $bp$ with $p$ prime and $p\nmid b$, adjusting the size condition to the cofactor $b$. Here the evaluation point is fixed at one and the value can be a higher prime power. The inference from the disk bound has a precise precedent. For $f(T)=R(1+T)$, we have $f(0)=p^{d}$, $f'(0)$ $\equiv1\text{ mod }p$ by ([15](/research/heat-ratio-law/section-4#eq-15)), and all zeros satisfy $|T|>1$. This is the $j=1$, radius-one case of Singh and Kumar [[21](/research/heat-ratio-law/references#ref-21), Theorem 1 in the preprint]. In their notation $k=d$, so $\gcd(k,j)=1$, and the only coefficient preceding index $j$ is divisible by $p^{k}$. Compare also the prime-power evaluation method of Bonciocat, Bonciocat and Zaharescu [[22](/research/heat-ratio-law/references#ref-22), Lemma 2.1], whose annulus condition is different. The shell estimate in Lemma [4.1](/research/heat-ratio-law/section-4#lemma-4.1) supplies the root hypothesis here.
