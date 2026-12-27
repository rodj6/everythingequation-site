Capelli’s composition criterion relates the factorization of $R(X^{u})$ for monic irreducible $R$ to that of $X^{u}-\beta$ over $\mathbb{Q}(\beta)$, where $R(\beta)=0$ [[23](/research/heat-ratio-law/references#ref-23), Proposition 3.1]. Our task is to compare two substitutions even when neither preserves irreducibility. Already for $C_{5}$ at integer increment 4 the local contribution splits over $\mathbb{Z}$,

$$
1+4X^{4}=(1-2X+2X^{2})(1+2X+2X^{2}).\tag{16}
$$

At one the first factor has value 1 and the second has value 5. The second factor identifies the prime. The first illustrates the danger of trying to assign every factor this way.

### 5.1 A common factor for each prime

**Lemma 5.1 (Evaluation at one).**

Suppose the same energy polynomial has two presentations

$$
P(X)=\prod_{p|n}M_{p}(X^{u_{p}})=\prod_{p|n}N_{p}(X^{u_{p}'})\tag{17}
$$

by primary shells and positive integer increments. For every $p\mid n$, the two displayed contributions at $p$ share a nonconstant primitive irreducible factor in $\mathbb{Z}[X]$.

*Proof.*

Even if the indexing sets were initially unknown, evaluation at one in either presentation gives $P(1)=n$. Each local value is its primary order, so unique factorization in $\mathbb{Z}$ gives the same primes and the same sizes on both sides. Factor $P$ over $\mathbb{Q}[X]$ by induction on degree, using the content argument of Proposition [4.3](/research/heat-ratio-law/section-4#proposition-4.3) to choose primitive integral factors. Since $P(0)=1$ there is no nonunit content. At least one factor $A$ has $p\mid A(1)$, because $P(1)=n$. In $\mathbb{Q}[X]$ an irreducible dividing a product divides some factor, by the Euclidean algorithm and Bézout’s identity. Apply this on each side of ([17](/research/heat-ratio-law/section-5#eq-17)). Divisibility of a primitive integral factor into a primitive integral polynomial holds integrally by the same content argument. Thus $A(1)$ divides the corresponding primary value $q^{v_{q}(n)}$. It is nonzero, and $p\mid A(1)$ forces $q=p$ on each side.

□

### 5.2 How to compare powered conjugates

Let $R$ be a monic irreducible integral polynomial of degree $a$ satisfying ([15](/research/heat-ratio-law/section-4#eq-15)) and let $\beta_{1},\ldots,\beta_{a}$ be its complex roots. For an integer $v\ge1$ write

$$
R_{[v]}(Y)=\prod_{i=1}^{a}(Y-\beta_{i}^{v}).
$$

We keep every index in this product. The argument makes no assumption that distinct roots have distinct powers.

**Lemma 5.2 (Powers and reduction).**

For every $v\ge1$, $R_{[v]}$ is integral with reduction $Y^{a-1}(Y-1)$ modulo $p$. It is the minimal polynomial of $\beta_{i}^{v}$ over $\mathbb{Q}$ for every $i$. In particular this power has degree $a$.

*Proof.*

Let $C$ be the matrix of multiplication by $X$ on $\mathbb{Z}[X]/(R)$ in the ordered basis $1,X,\ldots,X^{a-1}$, using columns. Division by the monic $R$ gives integral entries. Over $\mathbb{C}$, evaluation at the $a$ roots is an isomorphism to $\mathbb{C}^{a}$. The roots are distinct because the nonzero derivative of $R$ has smaller degree and is coprime to $R$ in characteristic zero. A polynomial of degree below $a$ vanishing at all the roots is zero, proving injectivity and hence bijectivity. Evaluation diagonalizes $C$, with entries $\beta_{i}$. Therefore

$$
R_{[v]}(Y)=\det(YI-C^{v})\in\mathbb{Z}[Y].\tag{18}
$$

This determinant is also the resultant $\operatorname{Res}_{X}(R(X),Y-X^{v})$ by the product formula with monic first polynomial. Modulo $p$, the relation is $X^{a}=X^{a-1}$. The first $a-1$ basis vectors shift to their successors and the last maps to itself. Thus the reduced matrix is lower triangular with $a-1$ zeros and one 1 on its diagonal. The same holds for every positive power, including multiples of $p$. Reduction commutes with the matrix operations and determinant, proving the formula, also when $a=1$.

Let $B$ be the monic minimal polynomial of $\beta_{1}^{v}$. As $R\mid B(X^{v})$, every $\beta_{i}^{v}$ is a root of $B$. Each irreducible factor of $R_{[v]}$ over $\mathbb{Q}$ therefore shares a root with $B$, so $R_{[v]}=B^{j}$ for some $j\ge1$. The monic factor $B$ is integral by Gauss’s lemma. On reduction every root multiplicity of the power is divisible by $j$, even when $p\mid j$. The simple root at one forces $j=1$.

□

More generally the same determinant with $f(C)$ for $f\in\mathbb{Z}[X]$ has reduction ($Y- f(0))^{a-1}(Y-f(1)$). The same minimal-polynomial argument preserves degree whenever $f(0)$ $\not\equiv f(1)$ (mod $p$). For the reciprocal $R=X^{2}+X+2$ of the $C_{4}$ shell, $f=X^{2}+X$ fails this separation modulo two and $f(\beta)=-2$ has degree one. Compare Dubickas [[24](/research/heat-ratio-law/references#ref-24)] on powers and root-of-unity quotients of conjugates.

**Proposition 5.3 (Rigidity of a shared root).**

Let $M,N$ be shell polynomials of primary groups of the same order $p^{d}$, of degrees $a,b$, respectively. Suppose $M(X^{u})$ and $N(X^{v})$, for positive integers $u,v$, share a complex root. Then $M=N$. Moreover $u=v$ unless $p^{d}=2$.

*Proof.*

Call the common root $z$. Both constant terms are 1, so $z\neq0$. Let $R,R'$ be the monic reciprocals of $M,N$. By Proposition [4.3](/research/heat-ratio-law/section-4#proposition-4.3) these are the minimal polynomials of

$$
\beta=z^{-u},\qquad \gamma=z^{-v},\qquad \beta^{v}=\gamma^{u}.\tag{19}
$$

*First compare degrees.* Lemma [5.2](/research/heat-ratio-law/section-5#lemma-5.2) makes both powered polynomials the monic minimal polynomial of the same number in ([19](/research/heat-ratio-law/section-5#eq-19)). It follows that

$$
R_{[v]}=(R')_{[u]},\qquad a=b.\tag{20}
$$

The multiplicities in the determinant are crucial here. Selecting only the distinct powers before reduction would lose the argument. *Next compare the final shells.* Write $d_{j}'$ for the cumulative exponents of $N$. Set $r=d-d_{a-1}$ and $s=d-d_{b-1}'$ for the respective last ranks. The absolute products of the conjugates of $\beta$ and $\gamma$ are the constant terms of $R,R'$, namely

$$
L_{r}=p^{d-r}(p^{r}-1)=p^{d}-p^{d-r},\qquad L_{s}=p^{d}-p^{d-s}.\tag{21}
$$

Taking absolute constant terms of the equal powered polynomials in ([20](/research/heat-ratio-law/section-5#eq-20)) yields

$$
L_{r}^{v}=L_{s}^{u},\qquad v(d-r)=u(d-s).\tag{22}
$$

For the second equality use $p\nmid p^{r}-1$ and $p\nmid p^{s}-1$. If $r=s=d$, the two last ranks agree already. If exactly one equals $d$, one side of the valuation equality is zero and the other is positive. If $r,s<d$, suppose for instance $r>s$. Then $v>u$ by the second equality, whereas $L_{r}>L_{s}\ge1$ by ([21](/research/heat-ratio-law/section-5#eq-21)). This contradicts the first equality. Interchanging the two groups rules out $s>r$. Thus $r=s$ in every possible case. *Finally identify the increment.* If $L_{r}>1$, the first equality of ([22](/research/heat-ratio-law/section-5#eq-22)) forces $u=v$. Then $\beta=\gamma$, hence $R=R'$ by uniqueness of the monic minimal polynomial, and $M=N$. If $L_{r}=1$, both factors in $p^{d-r}(p^{r}-1)$ equal one. This gives $p=2$ and $d=r=1$. Both groups then have $M=N=1+X$. The common root alone need not determine the increment in this case.

□

**Corollary 5.4 (Coprimality under stretching).**

Different shells at fixed primary order are strongly coprime. For the same shell at primary order greater than two, distinct positive stretches are coprime as well. At order two, for $g=\gcd(u,v)$ and $u,v>0$,

$$
\gcd(1+X^{u},1+X^{v})=\begin{cases} 1+X^{g} & u/g,\ v/g\text{\textit{ both odd}}, \\ 1 & \text{\textit{otherwise}}. \end{cases}
$$

*Proof.*

Coprimality for all positive stretches, as in [[25](/research/heat-ratio-law/references#ref-25)], follows from Proposition [5.3](/research/heat-ratio-law/section-5#proposition-5.3). It extends to nonzero integer stretches in the Laurent ring. Two negative signs are handled by inversion. Opposite signs would require a root both strictly inside and strictly outside the circle by Lemma [3.3](/research/heat-ratio-law/section-3#lemma-3.3) for primary size greater than two. At size two only one shell exists. If $z^{u}=z^{v}=-1$, raising to the opposite reduced exponents forces these exponents to have the same parity, hence both are odd. Bézout gives $z^{g}=-1$, and conversely every such root works. The roots are simple.

□

Powering a root and substituting a power are different operations, as ([16](/research/heat-ratio-law/section-5#eq-16)) shows. The fixed order matters too. For $C_{3}$ and $C_{3}^{2}$ one has $1+8X^{3}=(1+2X)(1-2X+4X^{2})$. The prime alone cannot identify the order of a local contribution by a shared factor.

### 5.3 Completion of the classification

*Proof of Theorem [1.1](/research/heat-ratio-law/section-1#theorem-1.1).*

Suppose the laws agree. Use one simultaneous specialization as in Lemma [3.1](/research/heat-ratio-law/section-3#lemma-3.1). By Theorem [3.5](/research/heat-ratio-law/section-3#theorem-3.5) the orders agree and the projected polynomials coincide. This gives ([17](/research/heat-ratio-law/section-5#eq-17)) with the same primary sizes $p^{v_{p}(n)}$. For each prime take the common factor of Lemma [5.1](/research/heat-ratio-law/section-5#lemma-5.1) and any one of its complex roots. Proposition [5.3](/research/heat-ratio-law/section-5#proposition-5.3) identifies both the shell polynomial and its increment at every primary size greater than two.

There is at most one remaining component, of order two. Cancel the identical factors already determined in the integral domain $\mathbb{Z}[X]$. If this component is present the residual equality is $1+X^{u_{2}}=1+X^{u_{2}'}$, so $u_{2}=u_{2}'$ by degree. This also handles $n=2$ with an empty product of cancelled factors.

For each recovered $M_{p}$, take cumulative sums and set

$$
d_{j}=\log_{p}\left( \sum_{i=0}^{j}m_{i}\right) ,\qquad b_{p,j}=(d_{j}-d_{j-1})-(d_{j+1}-d_{j}),\quad 1\le j\le a,\tag{23}
$$

with $d_{0}=0$ and $d_{a+1}=d_{a}$. By ([5](/research/heat-ratio-law/section-2#eq-5)), $b_{p,j}$ counts the summands of order exactly $p^{j}$. Thus

$$
G\simeq\bigoplus_{p|n}\bigoplus_{j=1}^{a_{p}}C_{p^{j}}^{b_{p,j}}.
$$

For each prime the two original increments have equal projections. Both were included in the finite set of Lemma [3.1](/research/heat-ratio-law/section-3#lemma-3.1), so they are equal as real numbers. Conversely an isomorphism pulls characters back bijectively, preserving orders and distinct indices. Equal prime-labelled increments then give the same energy at each corresponding character and the same law.

□

In the original units the exceptional case has a useful alternative. The exceptional component has order two precisely when 2 $\|n$ (that is, 2 $|n$ and 4 $\nmid n$). In that case the observed maximum $D$ gives

$$
c_{2}=D-\sum_{\substack{p|n \\ p\text{ odd}}}a_{p}c_{p}.\tag{24}
$$

For every even order the right side equals $a_{2}c_{2}$. It gives $c_{2}$ for any elementary two-primary component, but only the one of size two needs this extra step.

Generators and individual character labels remain unmarked. For independent draws at constant increments the same proof applies after Corollary [3.9](/research/heat-ratio-law/section-3#corollary-3.9).
