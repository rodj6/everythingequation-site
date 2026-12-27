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
