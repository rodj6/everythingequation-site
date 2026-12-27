An isometry preserves the covolume of the lattice it transports. Taking the integral points of the new span in the original coordinates can change that lattice. The index of the change will measure the arithmetic return. We give the ordinary finite-dimensional form of the prime measurement of Rodgers [[6](/research/arithmetic-spectral-bridge/references#ref-6), eq. (7) and Thm. 11.1]. It requires a marking, a Euclidean structure and one specified motion for each prime.

### 4.1 Projection of the integral points

Let $S\subseteq\mathbb{Q}^{m}$ be a rational subspace and $L=S\cap\mathbb{Z}^{m}$. The mark is this full intersection. Let $t:S\to\mathbb{Q}^{n}$ be linear with $tL\subseteq\mathbb{Z}^{n}$. Write $N_{p,k}(t,L)$ for the return of its matrix on any integral basis of $L$, computed in the given target. Taking $S=\mathbb{Q}^{m}$ and $t=A$ recovers the original question. We write $h(Y)$ for the natural logarithm of the covolume of the full intersection lattice of a rational subspace $Y$ in its real span. Thus on an integral basis with column matrix $C$ the height is $\tfrac{1}{2}\log\det(C^{t}C)$, also in dimension zero with the empty determinant equal to one. A basis change of determinant $\pm1$ leaves this expression fixed.

Take $c\ge1$ coefficient coordinates with first unit column $u$. In $\mathbb{Q}^{m}\oplus(\mathbb{Q}^{c}\otimes\mathbb{Q}^{n})$, with the coordinate lattice and ordinary Euclidean metric, form

$$
G_{v}=\{(x,v\otimes tx):x\in S\},\qquad v=a/q,\quad a\in\mathbb{Z}^{c},\quad \gcd(a_{i})=1,\quad q\ge1,\quad a^{t}a=q^{2}.
$$

Here $q$ is an integer. The unit condition refers to the ordinary coefficient metric throughout.

**Proposition 4.1 (Graph increment).**

Projection of the integral points of $G_{v}$ onto the first factor identifies them with $L_{q}=\{x\in L:tx\in q\mathbb{Z}^{n}\}$. Consequently

$$
h(G_{v})-h(G_{u})=\log[L:L_{q}]=\sum_{p|q}(\log p)N_{p,v_{p}(q)}(t,L).\tag{4}
$$

*Proof.*

The output equations are $qy_{i}=a_{i}tx$. Taking an integral linear combination with coefficients $b_{i}$ such that $\sum b_{i}a_{i}=1$ gives $tx/q=\sum b_{i}y_{i}$. This proves necessity and $y_{i}=a_{i}(tx/q)$ proves sufficiency. The real pullback of the graph metric to the real span of $S$ is $I+t^{*}t$ in an orthonormal frame, independent of $v$. The common volume factor cancels. A sublattice of index $d$ has $d$ times the covolume by taking $d$ coset translates of a fundamental domain. Reduction of $t$ modulo $q$ has kernel $L_{q}$. Its image is the product of the images at the prime powers dividing $q$ exactly, since one can lift the desired inputs simultaneously in a basis of $L$ by the Chinese remainder theorem. Taking logarithms proves the claim.

□

For $t=[2]$, $v=(1,1,1,1,0)^{t}/2$ the projected domain is all of $\mathbb{Z}$. For $v=(1,1,1,2,3)^{t}/4$ it is $2\mathbb{Z}$. The squared covolumes are 5 and 20, respectively. The single new digit contributes $\log2$ to the height. Using squared volumes in the definition would double the increment. Transporting the old lattice isometrically would give zero increment. Also, the ordinary integral graph map $x\mapsto(x,tx)$ on $L$ has only unit pivots, since the input projection splits it and $L$ is primitive. The varying denominator and the renewed intersection with the mark supply the arithmetic measurement.

### 4.2 One motion per prime

For a single return, any primitive integral vector of norm $p^{k}$ will do. Divide it by $p^{k}$ in Proposition [4.1](/research/arithmetic-spectral-bridge/section-4#proposition-4.1). One can choose it separately for each $k$ by representing $p^{2k}-1$ by four squares and prepending a one. The stronger requirement in [[6](/research/arithmetic-spectral-bridge/references#ref-6), Thm. 11.1] is to obtain every denominator by iterating a *single* isometry at $p$.

**Lemma 4.2 (Lagrange’s four squares).**

Every nonnegative integer is a sum of four integral squares.

*Proof.*

We recall a descent argument, cf. [[14](/research/arithmetic-spectral-bridge/references#ref-14), Thm. 6.6]. For $x=(a,b,c,d)^{t}$, write $Q(x)=x^{t}x$. The matrix

$$
D(x)=\begin{pmatrix} a & b & c & d \\ -b & a & d & -c \\ -c & -d & a & b \\ -d & c & -b & a \end{pmatrix}
$$

has mutually orthogonal columns of squared norm $Q(x)$, and $D(x)x=(Q(x),0,0,0)^{t}$. Thus $Q(D(x)y)=Q(x)Q(y)$. It suffices to represent primes, since $0,1$ are immediate. For 2 use $1+1$. Modulo an odd prime $l$ the sets of residues $a^{2}$ and $-1-b^{2}$ each have size $(l+1)/2$ since every nonzero square has exactly two roots. The two sets therefore intersect, so $a^{2}+b^{2}+1$ vanishes modulo $l$ for suitable $|a|,|b|\le(l-1)/2$. This positive sum is less than $l^{2}$.

Take the least positive $h<l$ with $hl=Q(x)$. If $h$ is even, pair the entries of $x$ by equal parity. Replacing each pair by its half-sum and half-difference gives an integral representation of $hl/2$, impossible. If $h>1$ is odd, choose $y\equiv x\text{ mod }h$ with all entries of absolute value less than $h/2$. Then $Q(y)=hj<h^{2}$, and $j>0$ since $h\mid x_{i}$ for all $i$ would give $h\mid l$. Now $D(x)y$ vanishes modulo $h$, so $D(x)y/h$ represents $lj$, again impossible. Hence $h=1$.

□

**Theorem 4.3 (Prime orbit in five coefficient coordinates).**

For every prime $p$ there exists $U_{p}\in\text{ SO}_{5}(\mathbb{Z}[1/p])$, independent of $t,L$, whose entire orbit $v_{k}=U_{p}^{k}u$ has the following properties for $k\ge0$. The least positive denominator of $v_{k}$ is exactly $p^{k}$, and

$$
\dfrac{h(G_{v_{k}})-h(G_{u})}{\log p}=N_{p,k}(t,L)\qquad (k\ge0).
$$

One fixed row applied to the coefficient coordinates of every output on the preceding integral graph, followed by reduction modulo $p$, gives an image of dimension $N_{p,k}-N_{p,k-1}$ for $k\ge1$.

*Proof.*

For odd $p$ choose $w\in\mathbb{Z}^{5}$ with $w_{1}=1$ and $w^{t}w=2p$ by Lemma [4.2](/research/arithmetic-spectral-bridge/section-4#lemma-4.2) applied to $2p-1$. Let $J$ negate the first coordinate. At 2 use $w=(1,1,1,1,0)^{t}$ and let $J$ swap coordinates four and five. Set

$$
U_{p}=(I-ww^{t}/p)J,\qquad B=pU_{p},\qquad b=w^{t}J.
$$

The factors of $U_{p}$ are reflections, the first reversing $w$ and fixing its orthogonal complement. Thus $U_{p}$ is an orientation-preserving isometry. On reduction $B\equiv-wb\text{ mod }p$. The two scalar products controlling the first and subsequent steps are

$$
(bu,bw)=\begin{cases} (-1,2p-2), & p\text{ odd}, \\ (1,3), & p=2. \end{cases}
$$

Both entries are units at $p$. Thus the rank-one matrix $-wb$ gives by induction

$$
a_{k}=B^{k}u\equiv(-1)^{k}w(bw)^{k-1}bu\not\equiv0\quad (\text{mod }p)\quad (k\ge1).
$$

Since $a_{k}^{t}a_{k}=p^{2k}$, no other prime can divide every entry either. Thus $v_{k}=a_{k}/p^{k}$ has primitive numerator and no cancellation is possible. Proposition [4.1](/research/arithmetic-spectral-bridge/section-4#proposition-4.1) now applies, including $a_{0}=u$.

On the integral points of $G_{v_{k-1}}$, applying the same row $b$ to the coefficient factor and reducing gives

$$
\beta_{k}:L_{p^{k-1}}\longrightarrow\mathbb{F}_{p}^{n},\qquad x\longmapsto(ba_{k-1})\dfrac{tx}{p^{k-1}}\text{ mod }p.
$$

The quotient $tx/p^{k-1}$ is integral on this domain, and $ba_{k-1}\equiv(-bw)^{k-1}bu\not\equiv0\text{ mod }p$ even at $k=1$. Hence $\ker\beta_{k}=L_{p^{k}}$. Taking indices yields

$$
\dim_{\mathbb{F}_{p}}\operatorname{im}\beta_{k}=\log_{p}[L_{p^{k-1}}:L_{p^{k}}]=N_{p,k}-N_{p,k-1}.
$$

□

The reflection in $w^{\perp}$ alone squares to the identity. Applying the odd-prime sign rule at 2 would give $bw=2$ and $B^{2}\equiv0$ mod 2. Four standard coefficient coordinates cannot work uniformly in this construction. If $4\mid q$, the sum of four squares equal to $q^{2}$ requires zero or four odd entries modulo four. Four odd entries give 4 mod 8, so all entries are even. This obstruction concerns primitive rational unit columns in the standard metric.

### 4.3 What the measurement assumes about the metric

In a general positive definite ambient metric $g$, let $J_{g}(v)$ be the volume expansion of $x\mapsto(x,v\otimes tx)$ from the fixed Euclidean domain. The right side of ([4](/research/arithmetic-spectral-bridge/section-4#eq-4)) acquires precisely $\log(J_{g}(v)/J_{g}(u))$ by the same projection. For $t=[1]$, input metric 1, output metric $\operatorname{diag}(1,2)$ and $v=(3,4)^{t}/5$ the correction is $\tfrac{1}{2}\log(33/25)$. Even agreement for every such comparison leaves some metric data undetermined.

**Proposition 4.4 (Metrics giving the same increments).**

Take $S=\mathbb{Q}^{m}$ with $m,n,c\ge1$. In input and output blocks write

$$
g=\begin{pmatrix} M_{0} & C \\ C^{t} & D \end{pmatrix},\qquad D=(D_{ij})_{1\le i,j\le c},
$$

where each $D_{ij}$ has size $n$. For a fixed positive definite $g$, formula ([4](/research/arithmetic-spectral-bridge/section-4#eq-4)) holds uncorrected for every integral $t$ and every rational unit column $v$ if and only if $C=0$, all $D_{ii}$ coincide with a common $H$, and each $D_{ij}$ for $i\neq j$ is skew-symmetric.

*Proof.*

For integral columns $y\in\mathbb{Z}^{n}$, $a\in\mathbb{Z}^{m}$ use $t=lya^{t}$, $l\in\mathbb{Z}$, and write $z=v\otimes y$. The squared expansion is the determinant of

$$
M_{0}+l(Cza^{t}+az^{t}C^{t})+l^{2}(z^{t}Dz)aa^{t}.
$$

After division by $\det M_{0}$ the linear coefficient is $2a^{t}M_{0}^{-1}Cz$, since the linear coefficient of $\det(I+lT)$ is $\operatorname{Tr}T$ by column expansion. Equality for every $l$ gives equality of coefficients. Comparing opposite unit axes forces $C=0$. The normalized determinant is then $1+ l^{2}(z^{t}Dz)a^{t}M_{0}^{-1}a$, since terms with two substituted columns vanish. Thus the quadratic form $z^{t}Dz$ in $y$ is independent of $v$. Testing coordinate columns and pair sums in $y$ determines the symmetric matrix of this form. Coordinate choices of $v$ give $D_{ii}=H$. Testing $3/5,4/5$ on each pair gives $D_{ij}+D_{ji}=0$, and $D_{ji}=D_{ij}^{t}$. Conversely the stated blocks give the common pullback $M_{0}+t^{t}Ht$ for every $t$.

□

For $c=n=2$ take $C=0$, $M_{0}=I$, $H=I$ and $D_{12}=\Bigl( \begin{smallmatrix} 0 & b \\ -b & 0 \end{smallmatrix}\Bigr)$ with $|b|<1$. The absolute cross term on two output blocks is at most $|b|$ times the sum of their squared lengths, so positivity holds. Every graph above has the same height as at $b=0$. The mixed output $((1,0),(0,1))$ has squared length $2+2b$. It tests two different output directions in the two coefficient slots, an observation absent from the prime experiment.
