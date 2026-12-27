For the order-four Walsh matrix, ([6.9](/research/sounding-the-source/section-6#eq-6.9)) gives $p_{Z}+p_{X}\le1+\sqrt{3}/2$ at width three. A sharper estimate must account for the fourth outcome of each three-dimensional measurement. Dropping that outcome at the outset could exclude an optimal nonprojective measurement.

**Lemma A.1.**

For the specified bases and Schmidt number at most three, $p_{Z}+p_{X}\le11/6$. A pure state on $\mathbb{C}^{4}\otimes\mathbb{C}^{3}$ and a pair of receiver measurements attain $p_{Z}=p_{X}=11/12$.

*Proof.*

We may bound each pure component separately, even allowing the receiver to know the component. At ranks one and two ([6.9](/research/sounding-the-source/section-6#eq-6.9)) already gives a stricter bound. At rank three compress the receiver to the Schmidt support. For a fixed state, optimize the two guessing measurements separately. Compactness gives optimizers.

For one such measurement let $z_{i}$ be the unnormalized conditional vector on the receiver for label $i$, and $E_{i}$ its effect. Replace $E_{i}$ by $\sqrt{E_{i}}P_{\sqrt{E_{i}}z_{i}}\sqrt{E_{i}}$, where $P_{w}$ projects onto the span of $w$ and $P_{0}=0$. This decreases the effect in the operator order while preserving its success term. If the resulting sum were strictly short of the identity, the positive residual would have positive expectation on some $z_{i}$, since these vectors span the support. Assigning it to that label would improve the score. Hence both optimal measurements can be taken to have effects of rank at most one.

**A necessary inequality for a violation.** Write the effects as $e_{i}e_{i}^{*}$ and $f_{j}f_{j}^{*}$, allowing zero columns. The $3\times4$ matrices $E=[e_{i}]$ and $F=[f_{j}]$ have orthonormal rows. Put $H_{ij}=(-1)^{i\cdot j}/2$. The success operator for the sum of the scores is the sum of the outer products of the eight vectors $|i\rangle\otimes e_{i}$ and $|\widetilde{j}\rangle\otimes f_{j}$. Its nonzero spectrum equals that of their Gram matrix. The two diagonal blocks are diagonal matrices of squared column norms. The cross block has entries $H_{ij}e_{i}^{*}f_{j}$. For unit coefficient vectors $x,y\in\mathbb{C}^{4}$ put

$$
\begin{gathered} g_{x}=\sum_{i}|x_{i}|^{2}(1-\|e_{i}\|^{2}),\qquad g_{y}=\sum_{j}|y_{j}|^{2}(1-\|f_{j}\|^{2}),\qquad k=\dfrac{5}{6}, \\ K=\left\vert \sum_{ij}\overline{x_{i}}y_{j}H_{ij}e_{i}^{*}f_{j}\right\vert . \end{gathered}
$$

If the Gram norm exceeded $1+k$, take $x,y$ in the directions of the two parts of a violating vector. Neither part can vanish. The compression to $(x,0),(0,y)$ has diagonal $1-g_{x},1-g_{y}$ and off-diagonal modulus $K$. Subtracting it from $(1+k)I$ gives negative determinant, so

$$
K>\sqrt{(k+g_{x})(k+g_{y})}.\tag{A.1}
$$

**Bounds from the full matrix.** Put $W=\operatorname{diag}(\bar{x})H\operatorname{diag}(y)$ and $C=\overline{E^{*}F}$. Then $K=|\operatorname{tr}(C^{*}W)|$ and $C$ is a rank-three contraction. In singular coordinates for $W$ each diagonal entry of the transformed contraction has modulus at most one. The sum of these moduli is bounded by its trace norm, at most three, as one sees by choosing diagonal phases and expanding in singular vectors. Thus $K$ is at most the sum of the three largest singular values of $W$. Since $\|W\|_{\mathrm{F}}^{2}=1/4$, this gives $K\le\sqrt{3}/2$. By ([A.1](/research/sounding-the-source/appendix-a#eq-A.1)) each loss is smaller than $3/(4k)-k=1/15$. In fact

$$
K>k+0.49(g_{x}+g_{y}).\tag{A.2}
$$

To see this, fix the larger loss $g$. The square root in ([A.1](/research/sounding-the-source/appendix-a#eq-A.1)) is concave in the smaller loss. At equal losses it equals $k+g$. With the smaller loss zero its excess over $k$ is $g/(1+\sqrt{1+g/k})\ge0.49g$. This proves the bound between the endpoints. All terminating decimals in the proof denote exact rationals.

On the $x$ side write $p\le r$ for the smallest two squared coefficient moduli and $t$ for the squared norm of the column $e_{i}$ at $p$. Put $s=p+r$ and $h=r-p$. The column deficits $1-\|e_{i}\|^{2}$ sum to one, so

$$
g_{x}\ge p(1-t)+rt=p+ht.\tag{A.3}
$$

Use the same notation on the $y$ side when treating it separately. Suppose $s\le1/3$. The two largest squared singular values of $W$ sum to at least $(1-s)/4$, the squared mass of the two largest rows. Indeed the projection onto those rows has diagonal entries in $[0,1]$ summing to two in the eigenbasis of $WW^{*}$. If the sum of the two largest squared singular values is $u/4$, the singular values themselves sum to at most $\sqrt{2u}/2$, and the third is at most $\sqrt{1-u}/2$. The sum of these bounds decreases for $u\ge2/3$. Applying the same argument to columns and using ([A.2](/research/sounding-the-source/appendix-a#eq-A.2)) gives, on either side with $s\le1/3$,

$$
0.98g<\sqrt{2(1-s)}+\sqrt{s}-\dfrac{5}{3}\ \le\ \min\biggl\{ \dfrac{s-0.1}{2},\ \dfrac{3}{4}\biggl( s-\dfrac{1}{9}\biggr) \biggr\} .\tag{A.4}
$$

The first upper bound adds $\sqrt{s}\le5s/4+1/5$ and $\sqrt{2(1-s)}\le3(1-s)/4+2/3$. The second is the tangent at $s=1/9$.

**The retained submatrix.** Delete a smallest coefficient on each side. The omitted row contributes at most $\sqrt{p_{x}t_{x}}/2$ to $K$, since $F$ has operator norm one and $|H_{ij}|=1/2$. The omitted column on the remaining rows contributes at most $\sqrt{p_{y}t_{y}}/2$. Let $a=1-p_{x}$, $b=1-p_{y}$. For the modulus $K_{0}$ of the remaining sum we claim

$$
K_{0}\le\dfrac{k(a+b)}{2}-0.27\sum_{\ell=x,y}\biggl( \dfrac{1-p_{\ell}}{3}-r_{\ell}\biggr) ^{2}.\tag{A.5}
$$

Let $H_{0}$ be the retained $3\times3$ submatrix of $H$. The positive square roots of $H_{0}H_{0}^{*}$ and $H_{0}^{*}H_{0}$ have diagonal $k$ and off-diagonal entries of modulus $1/6$. Indeed each product is $I-ww^{*}$ for the corresponding restricted column or adjoint row, with $\|w\|^{2}=3/4$. Its positive square root is $I-(2/3)ww^{*}$. Split the singular values equally, writing $H_{0}=UV^{*}$ with $UU^{*},VV^{*}$ these two square roots. Write $u_{i}^{*},v_{j}^{*}$ for the rows of $U,V$. On the retained indices define the density matrices

$$
\rho=\dfrac{1}{k}\sum_{i}\dfrac{|x_{i}|^{2}}{a}u_{i}u_{i}^{*},\qquad \sigma=\dfrac{1}{k}\sum_{j}\dfrac{|y_{j}|^{2}}{b}v_{j}v_{j}^{*}.
$$

The retained submatrix of $C$ is a contraction. Thus the trace norm of the retained part of $W$ bounds $K_{0}$. That norm equals $k\sqrt{ab}\|\sqrt{\rho}\sqrt{\sigma}\|_{1}$, by the polar decompositions of $\operatorname{diag}(\bar{x})U$ and $\operatorname{diag}(\bar{y})V$ on the retained rows. The squared inner products within each list are $k^{2}$ on the diagonal and $1/36$ elsewhere. Across lists they are all $1/4$. Expansion gives

$$
\operatorname{tr}\bigl[ (\rho-\sigma)^{2}\bigr] =\dfrac{2}{3k^{2}}\left[ \sum_{i}\biggl( \dfrac{|x_{i}|^{2}}{a}-\dfrac{1}{3}\biggr) ^{2}+\sum_{j}\biggl( \dfrac{|y_{j}|^{2}}{b}-\dfrac{1}{3}\biggr) ^{2}\right] .
$$

Vectorizing $\sqrt{\rho}$ and $\sqrt{\sigma}$ with a suitable right unitary gives purifications with overlap $\mathcal{F}=\|\sqrt{\rho}\sqrt{\sigma}\|_{1}$ by polar decomposition. Their trace distance is $\sqrt{1-\mathcal{F}^{2}}$ by diagonalization on their span. Partial trace cannot increase trace distance, since every binary effect pulls back to a binary effect. Thus

$$
\mathcal{F}\le\sqrt{1-\|\rho-\sigma\|_{1}^{2}/4}\le1-\tfrac{1}{4}\operatorname{tr}\bigl[ (\rho-\sigma)^{2}\bigr] .
$$

The last step uses $\sqrt{1-z}\le1-z/2$. For a traceless Hermitian matrix, separating positive and negative parts gives a squared trace norm at least twice the squared Frobenius norm. Balancing the two other weights shows that the first sum of squares in the trace formula is at least $(3/2)(1/3-r_{x}/a)^{2}$, and similarly for the second. Since $a,b\le1$, the coefficient subtracted for each square in ([A.5](/research/sounding-the-source/appendix-a#eq-A.5)) is at least $\sqrt{ab}/(4k)>0.27$, using $a,b>14/15$. Bound the leading term by the arithmetic mean to obtain ([A.5](/research/sounding-the-source/appendix-a#eq-A.5)).

**The two omitted contributions.** It remains to verify on each side that

$$
f:=\tfrac{1}{2}\sqrt{pt}-5p/12-0.49g\le0.27(1/3-h-4p/3)^{2}.\tag{A.6}
$$

Suppose $f>0$. Then $p>0$ and ([A.3](/research/sounding-the-source/appendix-a#eq-A.3)) gives

$$
0<\tfrac{1}{2}\sqrt{pt}-(5/12+0.49)p-0.49ht.
$$

Completing the square in $\sqrt{t/p}$ gives $h<1/[16(5/12+0.49)0.49]<0.142$. Since $p\le g<1/15$, $s= h+2p<1/3$. The first bound of ([A.4](/research/sounding-the-source/appendix-a#eq-A.4)) yields $h>0.1-0.04g>0.097$. Consequently $t>5p$. Indeed $\sqrt{z}/2-0.49\cdot0.097z-(5/12+0.49)$ increases on $[0,5]$ and is still negative at 5. Now $g>1.485p$ and the second bound of ([A.4](/research/sounding-the-source/appendix-a#eq-A.4)) gives

$$
h>\dfrac{1}{9}+\biggl( \dfrac{4\cdot0.98}{3}-\dfrac{2}{1.485}\biggr) g>0.108.
$$

This improves the estimate to $g>1.54p$. Replacing $1.485$ by $1.54$ in the denominator now gives $h>1/9$.

By ([A.3](/research/sounding-the-source/appendix-a#eq-A.3)) and the arithmetic–geometric mean inequality, $f\le cg$ whenever

$$
(5/12+0.49+c)(0.49+c)h\ge1/16.
$$

For $h\ge0.12$ take $c=0.055$. For $1/9<h<0.12$ take $c=0.083$. In both cases the right side of ([A.6](/research/sounding-the-source/appendix-a#eq-A.6)) exceeds $c/15$. To check this, substitute the respective upper bounds $0.142$ and $0.12$ for $h$, and $1/(15\cdot1.54)$ for $p$, in the positive parenthesis. This proves ([A.6](/research/sounding-the-source/appendix-a#eq-A.6)). Adding the omitted contributions to ([A.5](/research/sounding-the-source/appendix-a#eq-A.5)) gives $K\le k+0.49(g_{x}+g_{y})$, contradicting ([A.2](/research/sounding-the-source/appendix-a#eq-A.2)).

**Attainment.** Delete any row $l$ and column $m$ of $H$. Give the three retained $Z$ guesses an orthonormal receiver basis and the three retained $X$ guesses the basis related to it by the real orthogonal polar factor $Q$ of $H_{0}$. Explicitly,

$$
Q_{ij}=H_{ij}-\tfrac{4}{3}H_{im}H_{lm}H_{lj}\quad (i\neq l,\ j\neq m).
$$

Indeed the inverse of the left polar modulus is $I+(4/3)ww^{*}$ for the restricted deleted column $w$. Row orthogonality of $H$ gives the formula. Each omitted guess has zero effect. The two orthonormal lists of success vectors have cross inner products $H_{ij}Q_{ij}$. Their row and column sums equal the diagonals of $H_{0}Q^{*}$ and $Q^{*}H_{0}$, both $k$. Let $u,z$ be the normalized uniform sums of the respective lists. Their overlap is $k$, and the two success projections send $z$ to $ku$ and $u$ to $kz$. Hence $(u+z)/\sqrt{2+2k}$ gives $(1+k)/2=11/12$ in each setting. The randomization in Section [6](/research/sounding-the-source/section-6) turns this state into an admissible encoder.

□
