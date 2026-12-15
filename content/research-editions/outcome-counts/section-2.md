Fix an outcome budget before optimising the measurement. A sequence of scores can approach full information without giving a measurement that attains it. The criterion keeps these possibilities separate.
 Let $\rho_\theta$ be a differentiable family of states on $\HH=\C^d$ near $0\in\R^s$. Write $\rho=\rho_0=J\sigma J^*$ with $J:\C^r\to\HH$ an isometry and $\sigma>0$ of trace one. Choose Hermitian SLDs $L_i$ satisfying $2\partial_i\rho=L_i\rho+\rho L_i$ at zero. The kernel-to-kernel blocks are immaterial. Set
$A_0=J\sqrt\sigma,\qquad A_i=L_i A_0,\qquad
 A=[A_0\ \cdots\ A_s],\qquad G=A^*A,\qquad Q_{ij}=\Re\tr G_{ij}
 \quad(i,j\ge1).$(2.1)
We call $\K=\ran A$ the active space and $k=\rank G$ its dimension. Compressing a POVM to $\K$ preserves probabilities and their first derivatives. Conversely a POVM on $\K$ extends to $\HH$ by adding the inactive projection to any one effect. Partial commutativity (PCC) means $J^*[L_i,L_j]J=0$ for all $i,j$. Equivalently $G_{ij}=G_{ji}$ for all block indices, including zero since $G_{0i}$ is Hermitian.
2.1 Scores and the loss identity
Let $\M=(E_a)$ be a finite POVM, so $E_a\ge0$ and $\sum_a E_a=I$. Write $p_a=\tr(\rho E_a)$ and $s_{ai}=\partial_i p_a/p_a$ when $p_a>0$. We use
$\F=\sum_{p_a>0}p_a s_a s_a^\T,\qquad D(\M)=\tr(Q-\F).$
At a zero probability the first derivatives vanish. We assign that outcome zero classical information at the point. No directional limit of a quotient at zero is built into this definition. For $U_{ai}=E_a^{1/2}A_i$ we have $p_a=\|U_{a0}\|_{\HS}^2$ and $\partial_i p_a=\Re\tr U_{a0}^* U_{ai}$. Real least squares gives
$D(\M)=\min_{c_a\in\R^s}
 \sum_a\sum_{i=1}^s\|U_{ai}-c_{ai}U_{a0}\|_{\HS}^2,$(2.2)
where $a$ ranges over all outcomes and $i$ over parameters. The scores minimize the expression, with arbitrary choices at null outcomes. Applying the same identity in each direction gives $Q-\F\succeq0$. In particular $D=0$ is equivalent to matrix equality. An attaining null effect vanishes on $\K$.
For $Q>0$, this convention corresponds to ordinary local unbiasedness. Indeed for an estimator with mean zero and derivative of its mean equal to $I$ at the origin, its cross moment with the score is $I$. Thus $\F$ must be nonsingular and its covariance $V$ satisfies $V\succeq\F^{-1}$ by least squares, with equality for $\F^{-1}s_a$ at positive probabilities and arbitrary values at nulls. For every weight $W>0$,
$\tr W(V-Q^{-1})\ \ge\
 \frac{\lambda_{\min}(W)}{\|Q\|_{\rm op}^2}D(\M).$(2.3)
Indeed $\F^{-1}-Q^{-1}\succeq Q^{-1}(Q-\F)Q^{-1}$ by applying $x^{-1}-1\ge1-x$ to $Q^{-1/2}\F Q^{-1/2}$.
The infimal trace loss is unchanged if general measurable POVMs are allowed. Indeed, relative to the finite trace measure of a POVM its matrix entries have a positive matrix density, by the scalar Radon–Nikodym theorem applied entrywise and positivity on a countable dense set of vectors. The same square identity integrated against this measure makes each ordinary score square integrable under the outcome law. Finite partitions replace the score by its conditional mean. Approximating the score vector in $L^2$ by simple functions on such partitions therefore approximates its Fisher matrix. We use this observation only for infima, without changing the pointwise convention for nulls.
2.2 Positive decompositions
Let $\G_m$ consist of the sums
$H=\sum_{a=1}^m x_a x_a^\T\otimes B_a,\qquad
 x_a\in\R^{s+1},\quad B_a\succeq0\ \text{on }\C^r .$(2.4)
Zero terms are allowed. Call a representation regular if each nonzero term has $x_{a0}\ne0$, in which case we can rescale to $x_a=(1,c_a)$. Write $\G_m^{\rm reg}$ for this subset. We use the same notation for any specified number of blocks, with a distinguished zeroth block when regularity is required. The least number of terms and the least sum of ranks of the $B_a$ are generally different. The latter is the least length when all nonzero $B_a$ are rank one. Each $\G_m$ is closed since we can normalize $x_a$ to unit length and then $\sum_a\tr B_a=\tr H$. The union $\G_\infty$ is also closed. By conic Carathéodory, at most $(s+1)^2r^2$ rank-one terms suffice, by the dimension of the ambient real Hermitian space.
Theorem 2.1 (Exact attainment and closure)
 For every $m\ge1$ the following statements hold.

(1) A POVM with at most $m$ outcomes attains $Q$ if and only if $G\in\G_m^{\rm reg}$.

(2) The infimum of $D$ over those POVMs is zero if and only if $G\in\G_m$.

(3) A rank-one projective measurement in dimension $d$ attains $Q$ if and only if the least regular rank-one length of $G$ is at most $d$. For zero infimal loss over such measurements the corresponding length allows $x_{a0}=0$.

Proof of exact attainment
If $D=0$, all minimizing residuals in (2.2) vanish. Thus $A^*E_a A=(1,c_a)(1,c_a)^\T\otimes A_0^*E_aA_0$, using column notation. Summing gives a regular representation. Conversely for any decomposition $G=\sum H_a$ into positive terms, each $\ran H_a\subseteq\ran G$. The map $A^*|_\K$ is an isomorphism onto this range. Denote its inverse by $R$, extended by zero on the orthogonal complement. The operators $R H_aR^*$ sum to $I_\K$ and satisfy $A^*R H_a R^* A=H_a$. For regular terms as in (2.4) the residuals vanish, as is seen by expanding their squared norms. This proves part one.
For the projective assertion, given rank-one terms write $R H_a R^*=v_a v_a^*$. The vectors form a Parseval frame, meaning $\sum v_a v_a^*=I_\K$. If their number is at most $d$, append zeros to length $d$. The analysis map with rows $v_a^*$ is isometric on $\K$ and extends to a unitary on $\HH$. Its rows give the desired projective measurement. Conversely a basis gives at most $d$ rank-one terms by compression. A projective measurement of larger ranks may always be refined to a basis in the exact case, by (2.2).

2.3 A distance formula
For positive block matrices $G,H$ with $G_{00}=H_{00}=\sigma$, put
$\factdist(G,H)^2=\min_{\substack{X^*X=G,\ Y^*Y=H\\X_0=Y_0}}
                 \sum_{i=1}^s\|X_i-Y_i\|_{\HS}^2 .$(2.5)
The factors have a common output space. Twice the total column count suffices by compression to the joint range. The minimum exists by compactness. The common zeroth block keeps the state fixed when the responses are compared.
Proposition 2.2 (Least loss at fixed size)
 For arbitrary effect ranks,
$\inf_{\#\M\le m}D(\M)=
 \min_{\substack{H\in\G_m\\ H_{00}=\sigma}}\factdist(G,H)^2.$(2.6)
In particular, any given POVM with $m$ outcomes supplies a regular $H$ with
$\|G-H\|_1\le 2\sqrt{\tr G\,D(\M)} ,$(2.7)
where $\|\cdot\|_1$ is the trace norm.

Proof
Stack the $U_{ai}$ in the outcome index to form $X_i$, set $Y_0=X_0$, and stack $s_{ai}U_{a0}$ to form $Y_i$, using zero scores at nulls. Then $H=Y^*Y$ is regular, the squared error is $D(\M)$, and $\|Y\|_{\HS}\le\|X\|_{\HS}$. Expanding $X^*X-Y^*Y$ and applying Hölder gives (2.7).
Conversely suppose $H$ is regular. Factor each $B_a=C_a^*C_a$ and realize $Y_i$ by stacking $x_{ai}C_a$ with $x_{a0}=1$. Any minimizing pair in (2.5) may be put in this form by a common isometry after enlarging the row space, since equal Gram matrices give isometric families. Extra rows may be assigned to any outcome. Write $X=UA$ with $U$ isometric on $\K$. Pull the row-block projections back by $U$ to obtain a POVM there. Since $X_0=Y_0$, the trial coefficients $x_{ai}$ in (2.2) give loss at most $\factdist(G,H)^2$.
For a nonregular representation replace each zero first coordinate by $\ep$, leaving the other coordinates fixed. The new zeroth diagonal block $S_\ep$ tends to $\sigma$. Right-multiply every block of the stacked factor by $S_\ep^{-1/2}\sqrt{\sigma}$, restoring the prescribed block. This gives regular factors converging to $Y$. Rotate $X$ by unitaries tending to the identity so that its zeroth block equals the perturbed zeroth block. Such unitaries exist since right multiplication by $\sigma^{-1/2}$ gives orthonormal frames converging to the same frame. Complete them by Gram–Schmidt against a fixed basis of the limiting complement. This rotation leaves the one-block-per-outcome form of the perturbed $Y$ intact. The converse inequality follows by passage to the limit. In a minimizing sequence the norms of $Y$ are bounded by the triangle inequality, so closedness and compactness give a minimum.

Completion of Theorem 2.1
Equation (2.6) proves part two. For a sequence of bases of vanishing loss, the regular approximants in (2.7) have at most $d$ rank-one terms, a closed length bound when zero first coordinates are allowed. Conversely factor such a decomposition of $G$ in exactly $d$ rows, padding with zeros. Take $X=Y$ initially and keep those $d$ rows throughout the perturbation, rotating $X$ as above to match the new zeroth block. Each rotated $X$ has the form $UA$ with $U$ isometric on $\K$, hence extendible to a unitary. The row projections then give bases of vanishing loss.

2.4 Evaluating the distance
Equation (2.5) can be evaluated without searching over factorizations. Write $G$ in state and response blocks as $\left(\begin{smallmatrix}\sigma&C_G\\C_G^*&G_{++}\end{smallmatrix}\right)$, where $+$ collects indices $1,\ldots,s$. Set $S_G=G_{++}-C_G^*\sigma^{-1}C_G$, with analogous notation for $H$. Then
$\begin{aligned}\factdist(G,H)^2&=\|\sigma^{-1/2}(C_G-C_H)\|_{\HS}^2
       +\tr S_G+\tr S_H \\
 &\hspace{28mm}-2\tr\sqrt{S_G^{1/2} S_H S_G^{1/2}}.\end{aligned}$(2.8)
Indeed, projection of the response columns onto the common zeroth range gives the first squared norm. The orthogonal residuals have Grams $S_G,S_H$. In a sufficiently large complement they are isometric images of $S_G^{1/2},S_H^{1/2}$. Their maximum real Hilbert–Schmidt inner product is the trace norm of $S_H^{1/2}S_G^{1/2}$, attained by aligning left and right singular vectors. This proves the formula also for singular residuals. The remaining optimization in (2.6) still involves the product constraint.
Remark 2.3
 For a vector $v$ put $z_i=A_i^*v$. The rank-one hollowization equations (4)–(5) of [2] say $z_i z_j^*=z_j z_i^*$ for all $i,j$, including zero, after an invertible congruence by $\sqrt\sigma$. Choosing any nonzero $z_j$ shows that every $z_i$ is a real multiple of it. This argument never divides by an individual coordinate. Thus a complete hollow rank-one POVM corresponds exactly to $G\in\G_\infty$, by the same pullback and rank-one splitting. Here an inactive complement can be filled with its own basis. At a null vector the common direction may be nonzero even though $z_0=0$. Such a term is permitted for closure. Exact ordinary attainment requires all the $z_i$ to vanish at that outcome.

For comparison with ordinary complex separability, when PCC holds, $G$ is invariant under transpose on its first factor. In any complex separable representation average each summand with its first transpose. The first factor $xx^*$ is replaced by $(\Re x)(\Re x)^\T+(\Im x)(\Im x)^\T$. Thus complex separability then suffices for membership in $\G_\infty$. This averaging need preserve neither a specified length nor regularity.
