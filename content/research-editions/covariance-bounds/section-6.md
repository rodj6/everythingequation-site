Some comparisons survive at a single lag. The distinction is what we measure, from a quadratic form in one direction to the trace over the observed coordinates.

For an isometry $V$ and a positive matrix $T$ put
$S=V^*TV,\qquad \Delta(f)=V^*f(T)V-f(S).$
Operator convexity guarantees $\Delta(f)\succeq0$ by operator Jensen [4]. For a general full-row-rank map $Q$, take $V=Q^*(QQ^*)^{-1/2}$ and apply congruence by $(QQ^*)^{1/2}$ to recover the normalized version under this hypothesis. For scalar convexity alone the diagonal of $\Delta(f)$ in any eigenbasis of $S$ is nonnegative. Indeed, for a unit eigenvector $u$, the spectral weights of $Vu$ have mean $u^*Su$, so scalar Jensen applies. This gives a trace inequality but says nothing about the signs of arbitrary quadratic forms.
Theorem 6.1 (Directional and trace comparisons)
 Set $E_i=\beta(R-R_i)$, $D=A_0-B$, $J=I-C$ and $L=A_0-CBC$. For every $\tau\geq0$,
$\begin{aligned}0&\leq\tr E_1\leq \tfrac12\tau^2\tr D,\\
 -\tau\tr(BJ)&\leq\tr(BE_2)
 \leq-\tau\tr(BJ)+\tfrac12\tau^2\tr(BL).\end{aligned}$(6.1)
(6.2)
The first line holds with the trace replaced by evaluation on each eigenvector of $B$. The second holds with $\tr(B\,\cdot)$ replaced by evaluation on $B^{1/2}u$ for each eigenvector $u$ of $B^{1/2}CB^{1/2}$. If $B,C$ commute, the ordinary trace works in the second line as well. If all compressed spectral projections of $A$ commute with one another, both matrix comparisons in (5.2) hold for all lags.

Proof
Take $T=A^{-1}$. For $V=\Phi^*$, $S=B^{-1}$ and $E_1=\Delta(f_1)$ with $f_1(x)=x e^{-\tau/x}$. Since $f_1''(x)=\tau^2 x^{-3}e^{-\tau/x}$, both $f_1$ and $\tau^2/(2x)-f_1(x)$ are convex, and $\Delta(1/x)=D$.
For the second model use the isometry $U=A^{-1/2}\Phi^*B^{1/2}$ in place of $V$. By (2.1),
$S=U^*TU=(B^{1/2}CB^{1/2})^{-1},\qquad
 B^{1/2}E_2 B^{1/2}=\Delta(f_2),\quad f_2(x)=e^{-\tau/x}.$
Now $\Delta(1/x)=B^{1/2}JB^{1/2}$ and $\Delta(1/x^2)=B^{1/2}LB^{1/2}$. Both $h(x)=f_2(x)+\tau/x$ and $\tau^2/(2x^2)-h(x)$ are convex. In fact, writing $z=\tau/x$,
$0\leq h''(x)=\tau x^{-3}\{2(1-e^{-z})+ze^{-z}\}
 \leq 3\tau^2x^{-4}.$
The diagonal comparisons and their sums follow. When $B,C$ commute, take a common eigenbasis and divide each inequality by the corresponding positive eigenvalue of $B$. Finally, if the matrices $\Phi P_\lambda\Phi^*$ for the spectral projections $P_\lambda$ of $A$ commute, they are simultaneously diagonalizable. So are both moments in (2.1), $B,C$, and all the covariance matrices in (2.2). The directional inequalities are then matrix inequalities in that basis.

The last assertion extends the invariant case of [2, MatrixJensen.lean]. An invariant row space gives orthogonal compressed projections and exact models. Commutativity alone permits error.
The first trace bound [2, GlobalBounds.lean] orders the scalar mean-squared displacements for stationary and deterministic full-zero starts. In (6.2), $\alpha\ne0$ implies $\tr(BJ)>0$, so Approach 2 initially overestimates the normalized trace even for singular $J$.
6.1 Controlling all entries
To control the off-diagonal entries as well, we estimate the compression error in Frobenius norm.
Lemma 6.2
 Let $f$ be twice continuously differentiable on a positive interval containing the spectrum of $T$. If $|f''(x)|\leq 2a/x^3$ there, then
$\|\Delta(f)\|_F\leq a\tr \mathcal{D},\qquad \mathcal{D}=V^*T^{-1}V-S^{-1}.$

Proof
Diagonalize $S$ and $T$ separately, with eigenvalues $x_i$ and $y_k$, and let $v_{ki}$ denote the resulting entries of $V$. In entry $i,j$ subtract the affine interpolant to $f$ at $x_i,x_j$ (the tangent if equal). Affine functions have zero defect. The interpolation identity and the two convex functions $a/x\pm f(x)$ give
$\Delta(f)_{ij}=\sum_k v_{ki}v_{kj}(y_k-x_i)(y_k-x_j)
 f[x_i,y_k,x_j],\qquad |f[x,y,z]|\leq \frac{a}{xyz}.$
Here brackets denote second divided differences, continued at repeated nodes. The bound follows since the divided difference of $1/x$ is $1/(xyz)$ and convex functions have nonnegative second divided differences. For the diagonal, $\mathcal{D}_{ii}=\sum_k v_{ki}^2(y_k-x_i)^2/(x_i^2 y_k)$. Thus Cauchy–Schwarz gives $|\Delta(f)_{ij}|\leq a\sqrt{\mathcal{D}_{ii}\mathcal{D}_{jj}}$. Squaring and summing proves the claim.

Theorem 6.3 (Decaying pointwise bounds)
 Write $m=\lambda_{\min}(A)$, $M=\lambda_{\max}(A)$ and put
$a_1(\tau)=\tfrac12\tau^2e^{-m\tau},\qquad
 a_2(\tau)=\tfrac{\tau}{2}\max_{m\leq r\leq M}|\tau r-2|e^{-\tau r}.$
For all $\tau\geq0$,
$\begin{aligned}\|E_1\|_F&\leq a_1(\tau)\tr D,\\
 \|B^{1/2}E_2 B^{1/2}\|_F&\leq a_2(\tau)\tr(BJ),\\
 \|E_2\|_F&\leq \|B^{-1}\|_2\,a_2(\tau)\tr(BJ).\end{aligned}$
Here $\|\cdot\|_2$ denotes the spectral norm. The first two bounds have optimal leading constants as $\tau\downarrow0$ for rank-one nonzero coupling.

Proof
Use Lemma 6.2 in the two isometries of Theorem 6.1, on $[1/M,1/m]$. For $f_2$, $x^3 f_2''(x)=\tau(\tau/x-2)e^{-\tau/x}$. Undo the congruence for the last bound. The leading coefficients of $E_1$ and $B^{1/2}E_2B^{1/2}$ are $D/2$ at order two and $-B^{1/2}JB^{1/2}$ at order one. A rank-one positive semidefinite matrix has Frobenius norm equal to its trace.

The interval maximum can be evaluated at the endpoints and, when in range, $r=3/\tau$ for $\tau>0$. In particular both envelopes are integrable on $[0,\infty)$. For a window of length $T>0$ define the mean absolute and relative integrated errors by
$\frac{1}{T}\int_0^T\|R(t)-R_i(t)\|_F\,dt,\qquad
 \frac{\int_0^T\|R(t)-R_i(t)\|_F\,dt}{\int_0^T\|R(t)\|_F\,dt}.$(6.3)
For the first, integrate the bound on $\|E_i(t)\|_F$ and divide by $\beta T$. For the second, divide the same integrated bound by $\int_0^T\|\beta R(t)\|_F dt$, which is at least $\|B^{-1}\|_F(1-e^{-MT})/M$ by (2.2) and positive matrix order.
Corollary 6.4 (Error bounds under refinement)
Let $XX^*=I_d$, $Y=X\Phi$ and set $D_\Phi=A_0-B$, $D_Y=YAY^*-(YA^{-1}Y^*)^{-1}$ and $D_X=XBX^*-(XB^{-1}X^*)^{-1}$. At any lag,
$\begin{aligned}\beta\|XR_1^\Phi X^*-R_1^Y\|_F
 &\leq a_1(\tau)\tr D_X\leq a_1(\tau)\tr D_Y,\\
 \beta\|R^Y-XR_1^\Phi X^*\|_F
 &\leq a_1(\tau)\min\{\tr D_\Phi,\tr D_Y+\tr D_X\}.\end{aligned}$

Proof
Use $D_Y=XD_\Phi X^*+D_X$, $\lambda_{\min}(B)\geq m$, and Theorem 6.3 on both levels. The second line follows by compression and independently by the triangle inequality through $R_1^Y$.
