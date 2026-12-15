At a fixed Laplace parameter, the gap between the two estimates measures a real freedom in the hidden system. Across several parameters the choices are linked. The rank of a matrix built from moments tells us how many hidden coordinates the data demand.
 We now keep the observed coordinates fixed and vary the full system. The question is which values of $\widehat R(s)$ are compatible with the two reduced equations. Fix the inverse temperature and the observed dimension. A completion in this section means a symmetric positive definite drift on the observed coordinates plus finitely many hidden coordinates, with unit mobility and the same noise convention as in Section 2. We allow zero hidden coordinates. The target is the observed equilibrium autocovariance as a function of lag. Unobservable coordinates need not be reconstructed.
4.1 The attainable interval at a fixed parameter
Fix $B>0$ and $0<C\preceq I$. These parameters specify both reduced models. Equivalently, by (2.1), they specify $R(0)$ and $\widehat R(0)$. Write
$T=A_1^{-1},\qquad Z=A_1^{-1}\alpha^*,\qquad
 P=C^{-1}-I=Z^*Z,\qquad
 \mathcal{M}(s)=Z^*(I+sT)^{-1}Z .$
Then $\widehat G(s)=\mathcal{M}(s)$ and $K(s)=B+s(I+\mathcal{M}(s))$. Conversely, for any $T>0$ and rectangular $Z$ with $Z^*Z=P$,
$A(T,Z)=\begin{pmatrix}
 B+Z^*T^{-1}Z & Z^*T^{-1}\\ T^{-1}Z & T^{-1}
 \end{pmatrix}$(4.1)
has positive Schur complement $B$ and realizes exactly those data.
Theorem 4.1 (Attainable responses)
 Fix $s>0$ and $r=\rank P$. On $\ker P$ the matrix $\mathcal{M}(s)$ vanishes. On $\ran P$ its possible values are exactly the symmetric matrices $Q$ with $0\prec Q\prec P|_{\ran P}$. Every such response requires at least $r$ hidden coordinates and can be realized with exactly $r$. For fixed $B,C$ the closure of the set of possible $\widehat R(s)$ is the entire matrix order interval
$[\widehat R_1(s),\widehat R_2(s)].$
Thus any universal bound at that $s$ using only the two reduced models must allow both endpoints as limits.

Proof
Since $0\prec(I+sT)^{-1}\prec I$, necessity follows by taking the quadratic form on $Zx$. The rank lower bound follows from $Z^*Z=P$. For $r>0$ identify $\ran P$ with $\R^r$ and choose $Z=P^{1/2}$ with codomain restricted to that range. On it put
$\Omega=P^{-1/2} Q P^{-1/2},\qquad T=s^{-1}(\Omega^{-1}-I).$
Here $0\prec\Omega\prec I$, so $T>0$, and (4.1) gives the desired value. For $P=0$ the system with drift $B$ suffices.
Every $0\preceq Q\preceq P$ kills $\ker P$ and is approximated by $(1-\epsilon)Q+\epsilon P/2$ as $\epsilon\downarrow0$. The affine change to $K$, inversion on positive definite matrices and the affine change in (3.1) take this closed interval bijectively to the indicated closed interval. Both inversions of order, first by matrix inverse and then by subtraction, are reversible.

There is no requirement that $Q$ commute with $B$ or $P$. Different $s$ cannot in general be prescribed independently. For example, in one observed dimension, $B=1$, $P=1$, and $T=[u]$, $Z=[1]$ give the same two reduced models for every $u>0$ but $\mathcal{M}(s)=1/(1+su)$. No rule based on the two models alone can recover even the response at one positive Laplace parameter on this family. If spectral information $0<\ell I\preceq T\preceq u I$ is given, then
$(1+su)^{-1}P\preceq \mathcal{M}(s)\preceq(1+s\ell)^{-1}P .$
Both bounds are attained by constant $T$ at the respective endpoints.
4.2 Matching further response coefficients
The freedom in Theorem 4.1 comes from varying the hidden dynamics while keeping $Z^*Z$ fixed. Additional data constrain the same matrix function at all parameters. Near zero it has the expansion
$\mathcal{M}(s)=\sum_{j\geq0}(-s)^j H_j,\qquad H_j=Z^*T^jZ
       =\alpha A_1^{-(j+2)}\alpha^*$
for $|s|\|T\|_2<1$. Fix $B$ and the first $2k$ moments $H_0,\ldots,H_{2k-1}$, $k\geq1$, assumed to come from a finite completion. Equivalently we have fixed the coefficients of $K$ through degree $2k$. By (3.1) these specify the Taylor coefficients of $\widehat R$ through degree $2k-1$, and the implication reverses when $B$ is fixed.
Theorem 4.2 (Minimal realization from moments)
 The least hidden dimension among completions matching this target is
$r_k=\rank\mathcal H_k,\qquad
 \mathcal H_k=[H_{i+j}]_{i,j=0}^{k-1}.$
The minimal completion is unique up to orthogonal changes of hidden coordinates. Its covariance transform $\widehat R^{[k]}$ satisfies for all $s>0$
$\widehat R_1\preceq\widehat R^{[k]}
 \preceq\widehat R^{[k+1]}\preceq\widehat R\preceq\widehat R_2 .$(4.2)
In fact $\widehat R^{[k]}$ is the least transform at every positive $s$ among all completions of this finite target. The hierarchy terminates at the exact response once the generated subspace stabilizes.

Proof
Let $W_k=[Z,TZ,\ldots,T^{k-1}Z]$. Its Gram matrix is $\mathcal H_k$, giving the lower bound. Let $V_k$ be an isometry onto $\mathcal K_k=\ran W_k$ and set $T_k=V_k^* T V_k$, $Z_k=V_k^* Z$. If $Z=0$ use the zero-dimensional realization throughout. Otherwise $T_k>0$. By induction $V_kT_k^iZ_k=T^iZ$ for $i<k$. Hence all moments through $2k-2$ match by inner products, and for the last moment insert $T$ between two copies of $T^{k-1}Z$. Using (4.1) proves existence with dimension $r_k$.
For an explicit construction using the data alone choose any full-row-rank factor $W$ with $W^*W=\mathcal H_k$ and any right inverse $J_W$. Take the first block of $W$ as $Z_k$ and put
$T_k=J_W^*[H_{i+j+1}]_{i,j=0}^{k-1}J_W .$
Indeed all minimal Gram factors agree up to an orthogonal map, since the correspondence between their columns preserves inner products and spans both spaces. The shifted matrix is $W^*T_k W$ in the constructed realization, which proves the formula, positivity, independence of the right inverse and uniqueness.
For $x\in\R^n$, the restricted maximum of $2v^*Zx-v^*(I+sT)v$ over $\mathcal K_k$ equals $x^* \mathcal{M}_k(s)x$ for $\mathcal{M}_k(s)=Z_k^*(I+sT_k)^{-1}Z_k$. The unrestricted maximum is $x^* \mathcal{M}(s)x$. Nested subspaces therefore give $0\preceq \mathcal{M}_k\preceq \mathcal{M}_{k+1}\preceq \mathcal{M}$. The order-preserving map in Theorem 4.1 proves (4.2). This works inside any realization of the same data, and uniqueness makes the compressed response the same for all of them. If $\mathcal K_{k+1}=\mathcal K_k$, then $\mathcal K_k$ is $T$-invariant and contains $\ran Z$. The unrestricted maximizer belongs to it for every $x,s$. Finite dimensionality guarantees eventual stabilization.

Corollary 4.3 (An explicit remainder)
 If $0<\ell I\preceq T\preceq uI$, let $\rho=s(u-\ell)/(2+s(u+\ell))$. Then
$0\preceq \mathcal{M}-\mathcal{M}_k\preceq\rho^{2k} \mathcal{M},\qquad
 \|\beta(\widehat R-\widehat R^{[k]})\|_2
 \leq\frac{\rho^{2k}\|P\|_2}{(1+s\ell)(\lambda_{\min}(B)+s)^2}.$

Proof
Set $M_s=I+sT$, $v_*=M_s^{-1}Zx$, $\omega=2/(2+s(u+\ell))$. The difference of maxima is the minimum squared $M_s$-norm of $v_*-v$ over $v\in\mathcal K_k$ by completing the square. Use $v=[I-(I-\omega M_s)^k]v_*$, which is a polynomial of degree at most $k-1$ in $T$ applied to $Zx$. The residual has $M_s$-norm at most $\rho^k\|v_*\|_{M_s}$ by diagonalization, and $\|v_*\|_{M_s}^2=x^*\mathcal{M} x$. For the transform use $K_k=B+s(I+\mathcal{M}_k)$ and $\beta(\widehat R-\widehat R^{[k]})=K_k^{-1}(\mathcal{M}-\mathcal{M}_k)K^{-1}$, then bound each inverse and $\mathcal{M}$.

This result concerns a precise choice of target. Matching a finite number of coefficients can leave the covariance at positive lags undetermined. For the entire covariance function, the stabilized rank is necessary since an exact model must match every finite target. It is sufficient by uniqueness of the Laplace transform. Hidden modes orthogonal to the generated space have no effect on this statistic. The minimality statement does not range over arbitrary nonlinear encodings or general nonreversible state-space models.
