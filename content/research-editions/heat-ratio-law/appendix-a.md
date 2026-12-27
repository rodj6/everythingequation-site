We supply the grid step used in Section [7](/research/heat-ratio-law/section-7) and account for the complete algorithm. Logs are natural unless the base is indicated. The numerical size of a trial order will enter the cost only through its bit length.

### A.1 Integer separation on a complete grid

**Proposition A.1 (Certified grid search).**

On the grid $S=\{jc:-b\le j\le b\}$ of Section [7](/research/heat-ratio-law/section-7), write $H(X)=\sum_{j=-b}^{b}\nu(jc)X^{j}$, $h=\nu(bc)>0$, $B_{0}=\lfloor1/h\rfloor$. Given the symmetric probability masses in run order, one can in deterministic polynomial bit time in $b+s$ produce at most one candidate, guaranteed to be $n$ for every genuine nonself input. Here $s$ is the mass encoding length. The search terminates even without the promise.

*Proof.*

Use integer bisection on $[2,B_{0}]$, rejecting an empty interval. At a trial $m$, put $T_{m}=H+(1-H)/m$, $f_{m}=X^{b}T_{m}$. A negative value of $T_{m}$ anywhere on the circle puts $m$ above the true order, by ([10](/research/heat-ratio-law/section-3#eq-10)) and $H\le1$. Otherwise use

$$
\Delta_{m}=\log\mathcal{M}(f_{m})-2\log(h(m-1)).\tag{36}
$$

On the circle $|f_{m}|=T_{m}$. Therefore Lemma [3.7](/research/heat-ratio-law/section-3#lemma-3.7) and Corollary [3.8](/research/heat-ratio-law/section-3#corollary-3.8) give $\Delta_{n}=0$ and, on valid data for trials passing nonnegativity,

$$
m<n\ \Longrightarrow\ \Delta_{m}\ge2/B_{0},\qquad m>n\ \Longrightarrow\ \Delta_{m}\le-2/B_{0}.
$$

Indeed the first log in ([36](/research/heat-ratio-law/appendix-a#eq-36)) is nonincreasing, and for successive integers $m,m+1$ in the search interval, $\log(hm)-\log(h(m-1))=\int_{m-1}^{m}\mathrm{d}x/x\ge1/B_{0}$. Compute an approximation with absolute error below $1/(4B_{0})$. If its modulus is at most $1/B_{0}$, propose $m$ and stop. For a larger positive value search to the right, and for a more negative value search to the left. Each unsuccessful trial discards the midpoint and at least one side. At most $O(1+\log B_{0})$ tests suffice. On invalid data the procedure may exhaust the interval or propose an incorrect order. The subsequent exact tests still decide membership.

The next two steps justify the cost and accuracy at each midpoint. *An exact sign test.* On $X=e^{it}$, write $T_{m}(X)=F(\cos t)$ by the recurrence $C_{0}=1,\ C_{1}= x,\ C_{j+1}=2xC_{j}-C_{j-1}$ for $C_{j}(\cos t)=\cos jt$. The coefficient sums in absolute value grow at most as $3^{j}$ by induction. Clearing the common denominator $mq$ thus leaves degree at most $b$ and polynomial coefficient bit lengths. Since $F(1)=1$, nonnegativity on $[-1,1]$ is equivalent to the absence of an odd-multiplicity root in $(-1,1)$. A sign change at the left endpoint alone is harmless.

By rational factorization form the squarefree product $G_{*}$ of the distinct irreducibles occurring to odd powers, removing the factors $x-1,x+1$ if present. A constant passes. Otherwise in $E=\mathbb{Q}[x]/(G_{*})$ use the two quadratic forms

$$
u\longmapsto\operatorname{Tr}(u^{2}),\qquad u\longmapsto\operatorname{Tr}((1-x^{2})u^{2}).
$$

Here the trace is that of multiplication on $E$. We use the univariate Hermite signature theorem [[27](/research/heat-ratio-law/references#ref-27), Theorem 5.1.3] in the following elementary form. The number of roots of $G_{*}$ in $(-1,1)$ is half the sum of the two signatures (positive index minus negative index). Indeed after extending to $\mathbb{R}$, the Chinese remainder theorem gives one real coordinate per real root $\alpha$, contributing 1 and $\operatorname{sgn}(1-\alpha^{2})$, and one complex coordinate per nonreal conjugate pair. In such a coordinate both forms are of the shape $2\Re(az^{2})$, $a\neq0$, with one positive and one negative direction. Squarefreeness and endpoint removal are used here.

For $d_{*}=\deg G_{*}$, the power basis needs traces of powers through $2d_{*}$ of the multiplication matrix of $x$. Clearing its denominators once, the $k$-th power has denominator dividing the $k$-th power of that common denominator. For $k\ge1$ each numerator is a sum of at most $d_{*}^{k-1}$ products of $k$ cleared entries. This bounds the bit lengths polynomially. Symmetric elimination uses a nonzero diagonal pivot if possible. When all diagonals vanish, a nonzero off-diagonal entry $a$ gives an invertible block $(\begin{smallmatrix}0 & a \\ a & 0\end{smallmatrix})$ of signature zero. Stop at a zero matrix. Splitting off a pivot by congruence adds its signature and leaves the Schur complement. After simultaneous permutations each remaining entry is a bordered minor divided by the determinant of the eliminated block, by the block determinant identity. Clear denominators of the original matrix and reduce fractions after each operation. The determinant bound by a product of column norms gives polynomial bit lengths also for these operations. *Computing the logarithmic mean with controlled error.* Dégot, Hohl and Jenvrin [[28](/research/heat-ratio-law/references#ref-28), Section $2$] approximate Mahler measure by coefficient norms of Graeffe iterates, using the Euclidean and Bombieri norms. We use the maximum coefficient norm and bound the effect of normalization and rounding at each step to certify the integer decision in ([36](/research/heat-ratio-law/appendix-a#eq-36)). No separation of individual roots is required. Write $N=2b$ and let $\|f\|$ be the maximum coefficient modulus for real polynomials of degree at most $N$, padding with zeros. The Graeffe operation

$$
(\mathcal{G}f)(z)=f(\sqrt{z})f(-\sqrt{z})
$$

is a polynomial of degree at most $N$, since odd powers of $\sqrt{z}$ cancel. The roots are squared with multiplicities and the absolute leading coefficient is squared, so $\mathcal{M}(\mathcal{G}f)=\mathcal{M}(f)^{2}$. For nonzero $f$,

$$
2^{-N}\|f\|\le\mathcal{M}(f)\le(N+1)\|f\|.\tag{37}
$$

Indeed each coefficient is a sum of at most $2^{N}$ root products times the leading coefficient, each bounded by $\mathcal{M}(f)$. The upper bound follows from Lemma [3.7](/research/heat-ratio-law/section-3#lemma-3.7) by bounding $|f|$ on the circle.

For $\|u\|=1$ put $\sigma(u)=\|\mathcal{G}u\|$ and $\mathcal{A}(u)=\mathcal{G}u/\sigma(u)$. Then

$$
\dfrac{4^{-N}}{N+1}\le\sigma(u)\le N+1,\qquad \|\mathcal{G}u-\mathcal{G}v\|\le2(N+1)\|u-v\|
$$

for unit-norm $u,v$. The first lower bound follows from ([37](/research/heat-ratio-law/appendix-a#eq-37)) applied before and after squaring. The other bounds follow by coefficient convolution, subtracting products one factor at a time. For positive $x,y$, $|\log x-\log y|\le|x-y|/\min(x,y)$. Normalizing two vectors costs at most twice their distance divided by the smaller norm, by adding and subtracting one vector at the other scale. Thus with $\Lambda=4(N+1)^{2}4^{N}$,

$$
\max\{\|\mathcal{A}(u)-\mathcal{A}(v)\|,|\log\sigma(u)-\log\sigma(v)|\}\le\Lambda\|u-v\|.
$$

Set $f=f_{m}$, $u_{0}=f/\|f\|$, $u_{i+1}=\mathcal{A}(u_{i})$. Iterating the squaring identity gives

$$
\log\mathcal{M}(f)=\log\|f\|+\sum_{i=0}^{K-1}2^{-i-1}\log\sigma(u_{i})+2^{-K}\log\mathcal{M}(u_{K}).\tag{38}
$$

Choose the least nonnegative integers $K,P_{\operatorname{bit}}$ in succession with

$$
2^{K}\ge64B_{0}(N+1),\qquad 2^{P_{\operatorname{bit}}}\ge128B_{0}\Lambda^{K+1}.
$$

Omitting the final term costs at most $1/(64B_{0})$ by ([37](/research/heat-ratio-law/appendix-a#eq-37)). Round the coefficients of $u_{0}$, then those of every normalized iterate from the previous rounded input, to nearest multiples of $2^{-P_{\operatorname{bit}}}$. At least one entry of modulus one survives exactly and none exceeds one in modulus. A drop in degree does no harm, since every estimate uses the upper bound $N$. The norm error $e_{i}$ satisfies $e_{0}\le2^{-P_{\operatorname{bit}}}$, $e_{i+1}\le\Lambda e_{i}+2^{-P_{\operatorname{bit}}}$, hence $e_{i}\le2\Lambda^{i}2^{-P_{\operatorname{bit}}}$. The weights in the sum total less than one. Thus rounding perturbs it by at most $2\Lambda^{K+1}2^{-P_{\operatorname{bit}}}\le1/(64B_{0})$.

Evaluate each logarithm to absolute error at most $1/(64B_{0})$. Including $\log\|f\|$ and the factor two in ([36](/research/heat-ratio-law/appendix-a#eq-36)), their total error is at most $4/(64B_{0})$. With the two preceding errors we obtain $6/(64B_{0})<1/(4B_{0})$, as required.

For completeness, write a positive rational argument as $2^{j}v$, $1\le v<2$, by binary length and comparison. For both $v$ and 2 use

$$
\log v=2\sum_{i=0}^{\infty}\dfrac{z^{2i+1}}{2i+1},\qquad z=\dfrac{v-1}{v+1}\in[0,1/3].
$$

Integration of the geometric series gives the formula. The tail after $\ell$ terms is at most $3(1/3)^{2\ell+1}$. Take the least nonnegative $\ell$ with $9^{\ell}\ge128B_{0}(1+|j|)$, allowing the multiplier $j$ on $\log2$ and a final dyadic rounding of error at most $1/(128B_{0})$. Rational partial sums have polynomial bit lengths even using a product of the $\ell$ denominators. The exponent $|j|$ is bounded by the argument’s encoding length.

Finally $K=O(1+\log B_{0}+\log(N+1))$ and $P_{\operatorname{bit}}=O(\log B_{0}+(K+1)(N+\log(N+1)))$. A convolution on rounded inputs uses denominator $2^{2P_{\operatorname{bit}}}$ and numerators of $O(P_{\operatorname{bit}}+\log(N+1))$ bits before normalization. Division by the maximum and the next rounding use exact rational arithmetic. The initial data have polynomial bit lengths, and $\log B_{0}=O(s+1)$. This proves the claimed cost with the rational factorization bound below.

□

### A.2 Cost of the complete recognition procedure

**Standard algorithmic inputs.** We use the deterministic polynomial-time factorization of primitive univariate integer polynomials of positive degree into irreducibles over $\mathbb{Q}$, in the dense degree and coefficient bit length [[29](/research/heat-ratio-law/references#ref-29), Theorem (3.6)]. Rational polynomials are handled by clearing denominators and removing the integer content by gcd. Repeated factors may be retained with their multiplicities. We also use deterministic polynomial bit-time primality testing on binary integers [[30](/research/heat-ratio-law/references#ref-30), Theorems 4.1 and 5.1], with the published correction [[31](/research/heat-ratio-law/references#ref-31)]. No factorization of the integer content, $q$, or $n$ is part of these calls.

**Table operations.** Input parsing, exact rational addition and gcd reduction have polynomial bit cost. A common denominator before merging is bounded by the product of the input denominators. Thus every prepared mass and $q$ has $O(s+1)$ bits, even for an unsuccessful instance that reaches the search. Equality for merging uses at most quadratically many tests in the original list length. After merging, $O(t^{3})$ queries suffice for the relation table and signs. Binary rational keys implement each such test with additions and multiplications of polynomial bit length in $L_{\operatorname{in}}$. In the oracle setting no operation constructs an unreported key. The path graphs and their directed orders are obtained by following the tabulated successors. In particular the right endpoint of a complete grid is known without a general comparison of two keys.

**Polynomial sizes.** Every run has at most $t$ sites. The degrees of input polynomials for factorization are at most $t-1$, and all auxiliary products and divisions have degree $O(t)$. A factor of a cleared integer polynomial can be taken primitive integral. Its Mahler measure is at most that of the product by multiplicativity and the lower bound one for nonzero integer polynomials. Thus ([37](/research/heat-ratio-law/appendix-a#eq-37)) bounds its coefficient bits by the parent bit height plus $O(t+\log(t+1))$. This also bounds products of selected factors with their actual multiplicities. The cleared table polynomials have polynomial bit height by the denominator bound, including the Chebyshev change in the grid test.

For a rational remainder, clear input denominators first. If the integer divisor has leading coefficient $a\neq0$, each elimination of a leading term needs at most one extra factor of $a$ in the denominator. Equivalently use pseudo-division, multiplying the current remainder by $a$ and subtracting its old leading coefficient times a shifted divisor. Each of $O(t)$ steps increases the bit height by at most the divisor’s bit height plus a constant. This bounds both successful and failed divisions, and the numerator and denominator in the scalar trial ([31](/research/heat-ratio-law/section-7#eq-31)). Integral counts after restoration have at most $O(1+\log n)$ bits since they sum to $n^{2}$. Successful nonnegative quotients have no greater total. For a remaining component of order two, the final test checks its three entries and excludes every other key.

**Numbers of trials and output.** The off-centre branch uses $O(t)$ rational factorizations and produces $O(t^{2})$ possible orders. The grid branch uses at most $O(1+\log B_{0})$ midpoint tests and proposes at most one order. The replacement branch uses one integer square root. All retained orders have bit length $O(s+1)$. Per order at most $t$ central factorizations give $O(t^{2})$ distinct trials. For each positive integer $u=M(1)>2$ test exponents from 1 through its bit length, finding integer roots by binary search and testing exact powering and primality. All operands have polynomial bit length, even by untruncated powering with these exponents. Check $u\mid n$ and $p\nmid n/u$. Consecutive powers of this $p$ up to $u$ test all required cumulative sums. No partition list is generated.

For each retained trial at most $t$ paths require division. The distinct accepted primary orders divide $n$ and are pairwise coprime. Their product divides $n$, and repeated division takes at most $\log_{2}n$ stages. The number of rank entries is bounded by $\sum_{p|n}v_{p}(n)\le\log_{2}n$. Output the primes, indices $j$ and positive multiplicities $b_{p,j}$ in binary and one key index per prime, or copy the corresponding rational key. All loops and intermediate sizes are polynomial in the specified input lengths. This completes the cost proof of Theorem [1.2](/research/heat-ratio-law/section-1#theorem-1.2).

**A combined bit bound.** Set $w=2+L_{\operatorname{in}}$, or $w=2+t_{0}+s$ for real keys. In either case $t=O(w)$. Let F$(v)$ bound the bit cost of one dense rational factorization after clearing, with degree at most $v$ and coefficient bit lengths at most $v$. Let P$(v)$ bound one primality test on $v$ bits and A$(v)$ bound one elementary integer operation (including division, comparison, copying or gcd) on at most $v$ bits. Take nondecreasing polynomial bounds, with A$(v)\ge v$. For an absolute constant $C$ a loose upper bound is

$$
O\Bigl( w^{3}\mathsf{F}(Cw)+w^{5}\mathsf{P}(Cw)+w^{7}\mathsf{A}(Cw^{4})\Bigr) ,
$$

plus $O(t_{0}^{2}+t^{3})$ oracle queries in the real-key model.

Indeed, clearing by $q$ or $mq$ and the $3^{b}$ estimate give $O(w)$-bit coefficients at every factorization, including the $O(w)$ grid tests. The above counts give $O(w^{3})$ factorizations and $O(w^{4})$ local trials in all. Each $M(1)$ has $O(w)$ bits. Its $O(w)$ possible exponents each use one primality test at most and $O(w)$ binary search steps with at most $O(w)$ multiplications per step, on at most $O(w^{2})$ bits. Per trial, even $O(w)$ separate long divisions use only $O(w^{3})$ coefficient operations. Pseudo-division needs $O(w^{2})$ bits, and successful quotients are reduced before reuse. These allowances cover preprocessing, remainder comparisons, duplicate removal by sorting prime, coefficient and key-index lists, successive divisions and output.

At each midpoint the trace matrices require $O(w)$ dense matrix products, hence $O(w^{4})$ scalar operations. A common denominator for the power-basis multiplication matrix is the leading coefficient of the primitive squarefree product. Raising it to twice the degree of $G_{*}$ clears both trace forms. Thus the cleared entries have $O(w^{2})$ bits and their minors $O(w^{3})$ bits. Elimination takes $O(w^{3})$ reduced rational operations. Finally $K=O(w)$, $P_{\operatorname{bit}}=O(w^{2})$. The $O(w)$ convolutions per midpoint each cost $O(w^{2})$ operations. Each of the $O(w)$ logarithms has an $O(w^{2})$-bit argument and uses $\ell=O(w)$ terms, so even separate powering takes $O(w^{2})$ operations per logarithm. Individual terms have $O(w^{3})$ bits and a product of their denominators has $O(w^{4})$ bits. Dyadic rounding before summing the logarithms keeps this bound. This accounts for all midpoints within the last term of the display, independently of the numerical span of the original sites.
