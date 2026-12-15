Imagine repeating the experiment with a finer instrument and discarding the extra readings afterwards. That extra resolution tightens both bounds, even when the final comparison uses exactly the same coordinates.
 For any exponentially decaying matrix function we use the Laplace transform convention of Section 1. When comparing observations we write $R^\Phi$ for the exact covariance at $\Phi$ and $R_i^\Phi$ for the covariance obtained by reducing directly to $\Phi$. The inverse of the observed block of the resolvent is the Schur complement
$K(s)=A_0+sI-\alpha(A_1+sI)^{-1}\alpha^*
      =B+s(I+\widehat G(s)).$
The two approximations replace $\widehat G(s)$ by zero and by $\widehat G(0)$, respectively. Their corresponding matrices are
$K_1(s)=B+sI,\qquad K_2(s)=B+sC^{-1}.$
For $s>0$, $K(s)^{-1}=\Phi(A+sI)^{-1}\Phi^*$. Integrating (2.2) or using the transforms of the derivatives gives
$\beta s\widehat R=B^{-1}-K^{-1},\qquad
 \beta s\widehat R_i=B^{-1}-K_i^{-1}.$(3.1)
Suppose $Y=X\Phi$ with $XX^*=I_d$. We can either reduce directly to $Y$, or retain the $n$ coordinates selected by $\Phi$ and apply $X$ only when measuring the correlation. The following comparison places all five covariances on the same $d$-dimensional space.
Theorem 3.1 (Nested Laplace comparisons)
 Let $XX^*=I_d$ and $Y=X\Phi$. At every $s>0$,
$\widehat R_1^Y
 \preceq X\widehat R_1^\Phi X^*
 \preceq \widehat R^Y
 \preceq X\widehat R_2^\Phi X^*
 \preceq \widehat R_2^Y .$(3.2)
At $s=0$, $\beta\widehat R=\beta\widehat R_2=B^{-1}C^{-1}B^{-1}$ and $\beta\widehat R_1=B^{-2}$ for each readout. For a single readout equality of the full transform with either reduced transform at even one $s>0$ is equivalent to $\alpha=0$.

Proof
The differences
$K-K_1=s\alpha A_1^{-1}(A_1+sI)^{-1}\alpha^*,\qquad
 K_2-K=s^2\alpha A_1^{-2}(A_1+sI)^{-1}\alpha^*$(3.3)
are positive semidefinite and vanish only for zero coupling. Inverse order and (3.1) give both bounds at one level. At $s=0$ use (2.1) or continuity.
For the first refinement inequality, treat $B$ as the full drift at the intermediate level. Its reduction by $X$ has drift $(XB^{-1}X^*)^{-1}=(YA^{-1}Y^*)^{-1}$, so the single-level lower bound applies. For the last inequality, let $\mathcal{L}_\Phi=A^{-1}\Phi^* B$. Then $\Phi \mathcal{L}_\Phi=I$, $\mathcal{L}_\Phi^*A \mathcal{L}_\Phi=B$ and $\mathcal{L}_\Phi^*\mathcal{L}_\Phi=C^{-1}$. For any $z\in\R^d$ the maximum of
$2z^*Yv-v^*(A+sI)v$
over $\ran \mathcal{L}_\Phi$ is $z^*X K_2^\Phi(s)^{-1}X^*z$, by substituting $v=\mathcal{L}_\Phi w$ and completing the square. Restricting to the smaller space $\ran \mathcal{L}_Y\subseteq\ran \mathcal{L}_\Phi$ gives $z^*K_2^Y(s)^{-1}z$. Subtract from the common static term as in (3.1).

In particular the Frobenius norm of either adjacent difference on one side of the exact transform is bounded by the norm of the total difference on that side. Indeed $0\preceq P\preceq Q$ implies $\tr(Q^2-P^2)=\tr((Q-P)(Q+P))\geq0$. This is a comparison of norms of transforms. It does not compare transforms of norms. Mixtures of the inequalities with nonnegative weights remain valid whenever the integrals exist. In particular, finer models give certified two-sided bounds for exponentially weighted equilibrium correlations.
