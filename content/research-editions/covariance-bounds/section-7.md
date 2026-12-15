On a chain, a longer observation window exposes another neighbour. Sign restrictions on the drift turn this simple act of revealing a coordinate into a pointwise comparison.
 A Stieltjes matrix here is a real symmetric positive definite matrix with nonpositive off-diagonal entries. We write $\leq_{\rm e}$ for entrywise order. Work in a single orthonormal basis adapted to the nested readouts, so that $\Phi$ and $Y$ select the first $n$ and $d$ coordinates. A common change of coordinate signs is allowed, with the same signs used for the displayed entries at all levels.
Theorem 7.1 (Progressive comparison for chains)
 Suppose $A$ is Stieltjes in this basis. Then for every $\tau\geq0$,
$0\leq_{\rm e} R_1^Y(\tau)\leq_{\rm e} XR_1^\Phi(\tau)X^*
 \leq_{\rm e} R^Y(\tau).$(7.1)
In particular both inequalities in (5.4) hold. If $C_\Phi$ and $C_Y$ are diagonal, put $\mathcal I(T)=\int_0^T R(t)\,dt$ and similarly for the models. Then for every $T\geq0$,
$\mathcal I_1^Y\leq_{\rm e} X\mathcal I_1^\Phi X^*
 \leq_{\rm e} \mathcal I^Y
 \leq_{\rm e} X\mathcal I_2^\Phi X^*
 \leq_{\rm e} \mathcal I_2^Y .$(7.2)
Both conclusions apply to positive definite tridiagonal paths with nested prefix observations, including the geometries of [1, §§6.2–6.3].

Proof
For a Stieltjes matrix $H$, $e^{-tH}$ is entrywise nonnegative: shift $-H$ by a sufficiently large scalar multiple of $I$ and use the exponential series. Integration gives $H^{-1}\geq_{\rm e}0$. In particular $A_1^{-1}\geq_{\rm e}0$ and $B$ is Stieltjes since $\alpha\leq_{\rm e}0$. The covariance entries of the full and first models are nonnegative.
Write $\star$ for ordered time convolution, $(P\star Q)(t)=
\int_0^t P(t-u)Q(u)\,du$. Equations (3.1)–(3.3) and the difference of inverses yield the exact identity
$\beta(R-R_1)=
 (\Phi e^{-tA}\Phi^*)\star
 (\alpha A_1^{-1}e^{-tA_1}\alpha^*)\star e^{-tB}.$(7.3)
Indeed its transform is $K^{-1}(K-K_1)K_1^{-1}/s$. All factors are entrywise nonnegative. Apply the same argument to $B$ with readout $X$ and use the reduction identity in Theorem 3.1. This proves (7.1). Each componentwise error is bounded by the total error, hence so are the Frobenius norms, which are unaffected by the sign changes.
For the other side, the corresponding identity is
$\beta(\mathcal I_2-\mathcal I)=
 (\Phi e^{-tA}\Phi^*)\star
 (\alpha A_1^{-2}e^{-tA_1}\alpha^*)\star(e^{-tCB} C).$
Its transform is $K^{-1}(K_2-K)K_2^{-1}/s^2$. The last factor is entrywise nonnegative for diagonal $C$ by the same exponential argument. This gives the comparison to the full system at either cut.
For clarity, the last refinement in (7.2) requires tracking the mobility. Put $\Gamma=C_\Phi^{-1}$, $\Gamma_0=X\Gamma X^*$ and $\widetilde A=\Gamma^{-1/2}B \Gamma^{-1/2}$. This is again Stieltjes. In coordinates multiplied by $\Gamma^{1/2}$ the intermediate second model has unit mobility and drift $\widetilde A$. Let $\mathcal S_X(P)=(XP^{-1}X^*)^{-1}$ be the leading Schur complement. Then
$\mathcal S_X(K^\Phi(s))=K^Y(s),\qquad
 K^\Phi(s)=B+s\Gamma+O(s^2).$
The first identity follows by compressing the inverse. Inversion is smooth at a positive definite matrix, so $\mathcal S_X(B+s\Gamma)=B_Y+sC_Y^{-1}+O(s^2)$. Since $\Gamma$ is diagonal,
$\mathcal S_X(\widetilde A+sI)
 =\Gamma_0^{-1/2}\mathcal S_X(B+s\Gamma)\Gamma_0^{-1/2}.$
The constant and linear coefficients are precisely the reduced drift parameter and inverse mobility of the second approximation for $\widetilde A$ at $X$, by (3.3). The latter is diagonal. Thus its reduced covariance is $\Gamma_0^{1/2}R_2^Y \Gamma_0^{1/2}$, and its full observed covariance is $\Gamma_0^{1/2} X R_2^\Phi X^*\Gamma_0^{1/2}$, by (3.1) or direct coordinate transformation. Apply the single-cut cumulative inequality and undo the positive diagonal scaling. Integrating (7.1) finishes the proof.
On a path, successive sign choices make all edge entries nonpositive. Only the last retained coordinate couples to the discarded tail, so $\alpha A_1^{-2}\alpha^*$ has at most one nonzero entry.

In particular the positive off-diagonal parameter in (6.2) of [1] is handled by alternating signs. The spring matrix with a fixed right endpoint already has the required signs. The conclusion about Approach 2 concerns integrals of the matrices before taking norms. Cancellation matters. It gives no order for the integrals of absolute errors in (6.3).
