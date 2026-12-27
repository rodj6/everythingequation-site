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
