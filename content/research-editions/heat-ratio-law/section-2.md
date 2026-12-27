### 2.1 Orders and the primary decomposition

Write $C_{m}=\mathbb{Z}/m\mathbb{Z}$. For $p\mid n$, let $G_{p}$ be the subgroup of elements killed by a power of $p$. We use the decompositions

$$
G=\bigoplus_{p|n}G_{p},\qquad G_{p}\simeq\bigoplus_{i=1}^{s_{p}}C_{p^{\lambda_{i}}},\quad \lambda_{1}\ge\cdots\ge\lambda_{s_{p}}\ge1.\tag{4}
$$

The partition here belongs to the prime under consideration. We recall an elementary justification to fix the scope of the argument.

Every element has order dividing $n$, since the cosets of its cyclic subgroup partition $G$. For $p^{d}$ exactly dividing $n$, choose an integer which is one modulo $p^{d}$ and zero modulo $n/p^{d}$, using Bézout’s identity. Multiplication by it takes $G$ into $G_{p}$, acts as identity there and kills the other primary parts. The sum of these integers is one modulo $n$, proving the first decomposition.

In a nonzero primary part choose $x$ of largest order $p^{a}$. The entire part is killed by $p^{a}$. Send $x$ to 1 in $C_{p^{a}}$. A homomorphism $f$ already defined on a subgroup $H$ containing $x$ extends across a new element $y$. If $y+H$ has order $p^{k}$, then $f(p^{k}y)$ is killed by $p^{a-k}$, so it equals $p^{k}b$ for some $b\in C_{p^{a}}$. Set $f(h+jy)=f(h)+jb$. This is well defined since every relation $jy\in H$ has $p^{k}\mid j$. By finiteness we reach the whole part. The resulting map splits off $\langle x\rangle$, since it is an isomorphism on that subgroup and every element differs from a multiple of $x$ by a member of the kernel. Induction on size proves the second decomposition. Its uniqueness follows from the counts below. In particular $|G_{p}|=p^{v_{p}(n)}$.

A character on $C_{m}$ is specified by an $m$th root of unity, and a character on a direct sum is the product of its restrictions. This gives $\widehat{G}\simeq G$, without specifying an isomorphism. The order of such a product on separate coordinates is the least common multiple of the individual orders, by restriction to each coordinate. Across different primes the orders multiply. Within one primary group the exponents combine by maximum. For example $C_{p}\oplus C_{p}$ has no character of order $p^{2}$.

### 2.2 The shell polynomial

Fix a prime with $|G_{p}|=p^{d}$ and exponent $p^{a}$, the least positive integer annihilating $G_{p}$. Thus $a=\lambda_{1}$ and $d=\sum_{i}\lambda_{i}$. For $j\ge0$ put

$$
d_{j}=\log_{p}|G_{p}/p^{j}G_{p}|=\sum_{i}\min(j,\lambda_{i}),\qquad r_{j}=d_{j}-d_{j-1}=\#\{i:\lambda_{i}\ge j\}\quad (j\ge1).\tag{5}
$$

The quotient on a single summand has size $p^{\min(j,\lambda_{i})}$. Hence $d_{0}=0$, the sequence increases strictly through $d_{a}=d$, and it is constant thereafter. There are $r_{j}-r_{j+1}$ summands of order $p^{j}$. Call $r_{a}$ the terminal rank. It counts the summands of largest order. The next formula is also Cameron and Dey’s published Proposition 13(a) [[3](/research/heat-ratio-law/references#ref-3)], applied to the dual.

**Lemma 2.1 (Primary shells).**

The numbers of characters of $G_{p}$ of order exactly $p^{j}$ are

$$
m_{0}=1,\qquad m_{j}=p^{d_{j}}-p^{d_{j-1}}=p^{d_{j-1}}(p^{r_{j}}-1)\quad (1\le j\le a).\tag{6}
$$

Their polynomial $M_{p}(X)=\sum_{j=0}^{a}m_{j}X^{j}$ has $M_{p}(1)=p^{d}$. For $1\le j\le a$ we have $m_{j}\ge \sum_{i<j}m_{i}$, with equality exactly when $p=2$ and $r_{j}=1$.

*Proof.*

A character killed by $p^{j}$ is trivial on $p^{j}G_{p}$ and conversely. It factors uniquely through the quotient, which has as many characters as elements. Subtraction of consecutive counts proves ([6](/research/heat-ratio-law/section-2#eq-6)). Its last expression is the preceding cumulative count multiplied by the positive integer $p^{r_{j}}-1$.

□

A shell is the collection counted by $m_{j}$. For any tuple of primary levels $(j_{p})$, independence of the coordinate choices gives $\prod_{p}m_{p,j_{p}}$ characters at energy $\sum_{p}j_{p}c_{p}$, where the first subscript restores the prime. Counts of different tuples having the same energy must be added. Only the all-zero tuple has energy zero, with multiplicity one.

### 2.3 A realization by subgroup averages

On functions on $G$ use normalized counting measure and the inner product $n^{-1}\sum_{x}f(x)\overline{g(x)}$. Distinct characters are orthogonal. In fact translation by a point where a nontrivial character differs from one multiplies its sum by that value and leaves the sum unchanged, so the sum is zero. Apply this to $\chi\overline{\psi}$. Each character has norm one and there are $n$ of them, giving a basis.

**Proposition 2.2 (Heat realization).**

Let $A_{p,j}$ average over the translates of $p^{j}G_{p}$ in $G$ for $0\le j\le a_{p}$, where $p^{a_{p}}$ is the exponent of $G_{p}$. The operator

$$
K=\sum_{p|n}c_{p}\sum_{j=0}^{a_{p}-1}(I-A_{p,j})\tag{7}
$$

is self-adjoint and nonnegative, with kernel the constants. The operators $e^{-tK}$, $t\ge0$, form a self-adjoint Markov semigroup. At time one the eigenvalue at $\chi$ is $V_{\chi}$.

*Proof.*

For $U=p^{j}G_{p}$ the average is

$$
(A_{p,j}f)(x)=|U|^{-1}\sum_{y\in U}f(x+y).
$$

It preserves nonnegative functions and constants. Applying the character sum argument on $U$ gives the multiplier $\mathbf{1}_{\{v_{p}(\operatorname{ord}\chi)\le j\}}$. These are orthogonal projections in a common basis. In particular they commute, $A_{p,i}A_{p,j}=A_{p,\min(i,j)}$ and $A_{p,a_{p}}=I$. The first projection averages out the $p$-coordinate.

If the restriction of $\chi$ to $G_{p}$ has order $p^{\ell}$, exactly $\ell$ summands at that prime in ([7](/research/heat-ratio-law/section-2#eq-7)) act by one before weighting. Thus $K$ has eigenvalues ([1](/research/heat-ratio-law/section-1#eq-1)), with the asserted sign and kernel. The infinitesimal generator of the Markov evolution is $-K$. Exponentiation in the common basis gives

$$
e^{-tK}=\prod_{p|n}\prod_{j=0}^{a_{p}-1}\bigl( e^{-tc_{p}}I+(1-e^{-tc_{p}})A_{p,j}\bigr) .
$$

Each factor preserves constants and nonnegativity by convexity. The diagonal multipliers are positive and multiply according to the semigroup law. This proves both operator positivity and the Markov property.

□

On one primary group the nested cosets $x+p^{j}G_{p}$ play the role of balls in a hierarchical Laplacian [[16](/research/heat-ratio-law/references#ref-16)]. For example, give distinct $x,y$ distance $2^{-j}$ for the largest $j$ with $x-y\in p^{j}G_{p}$, and give equal points distance zero. Membership of two differences in a subgroup implies membership of their sum, which proves the ultrametric inequality. The closed ball of radius $2^{-j}$ about $x$ is $x+p^{j}G_{p}$ for $0\le j\le a$. Formula ([7](/research/heat-ratio-law/section-2#eq-7)) sums the differences from the corresponding averages on each primary space.

A quotient map pulls characters back without changing their orders, since it is onto. The heat operators therefore intertwine with pullback whenever the increments agree on common primes. This compatibility leaves every positive choice of the increments available. A particular averaging rule can supply a calibration, as we shall see in Section [11](/research/heat-ratio-law/section-11).
