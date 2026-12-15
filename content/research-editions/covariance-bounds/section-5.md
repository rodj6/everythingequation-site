A positive Laplace weight can conceal a local reversal. The first place to look for one is close to zero lag, where the matrix expansion exposes which directions can change sign.
 The order in (1.1) cannot in general be inverted to give the corresponding order at each lag. To see where it fails, write $E_i(\tau)=\beta(R(\tau)-R_i(\tau))$ for the signed errors. Set
$H=A_0,\quad D=H-B=\alpha A_1^{-1}\alpha^*,\quad J=I-C,\quad L=A_0-CBC .$
Both $D$ and $J$ are positive semidefinite with kernel $\ker\alpha^*$. With $P_k=\Phi A^k\Phi^*$, the power series used below are
$E_i(\tau)=\sum_{k=0}^\infty\frac{(-\tau)^{k+1}}{(k+1)!}
 (P_k-Q_{i,k}),\qquad
 Q_{1,k}=B^k,\quad Q_{2,k}=C(BC)^k .$(5.1)
They follow by expanding the matrix exponentials and cancelling the equal zero-lag covariances. In particular $P_0=I$, $P_1=H$ and $P_2=H^2+\alpha\alpha^*$.
5.1 A three-site and a four-site chain
The pointwise bounds proposed in [1, Theorem 4] are
$0\preceq E_1(\tau)\preceq \tfrac12\tau^2D,\qquad
 -\tau J\preceq E_2(\tau)\preceq-\tau J+\tfrac12\tau^2L.$(5.2)
Their derivation uses the compression inequality $f(\Phi A\Phi^*)\preceq\Phi f(A)\Phi^*$ for scalar monotone convex $f$. A failure of that inequality would invalidate the argument. The next calculation tests the covariance bounds themselves.
Let $T_N$ be the $N\times N$ tridiagonal matrix with diagonal $2$ and both adjacent diagonals $1$. It is positive definite since its quadratic form is $x_1^2+x_N^2+\sum_{j=1}^{N-1}(x_j+x_{j+1})^2$. Take $A=T_N$ and retain the first $N-1$ coordinates.
Proposition 5.1
 For $N=3$ the compression inequality fails for $f(x)=x^3$, and all four inequalities in (5.2) fail at every sufficiently small positive lag. For $N=4$ even the weaker upper bound $E_2(\tau)\preceq\tau J$ fails at every sufficiently small positive lag.

Proof
For $N=3$ one obtains
$P_3-H^3=\begin{pmatrix}0&1\\1&6\end{pmatrix},\quad
 B=\begin{pmatrix}2&1\\1&3/2\end{pmatrix},\quad
 C=\operatorname{diag}(1,4/5).$
The first matrix has determinant $-1$ despite convexity and monotonicity of $x^3$ on the positive axis. For Approach 1, (5.1) gives
$E_1(\tau)=
 \begin{pmatrix}
 \tau^4/48+O(\tau^5)&-\tau^3/12+O(\tau^4)\\
 -\tau^3/12+O(\tau^4)&\tau^2/4+O(\tau^3)
 \end{pmatrix}.$
Its determinant is $-\tau^6/576+O(\tau^7)$, and the $(1,1)$ entry of $\tau^2 D/2-E_1(\tau)$ is negative for small positive $\tau$. Thus neither side of $0\preceq E_1(\tau)\preceq \tau^2D/2$ holds.
For Approach 2 put $M_k=P_k-Q_{2,k}$. Direct multiplication gives
$M_1=\begin{pmatrix}0&1/5\\1/5&26/25\end{pmatrix},\qquad
 M_2=\begin{pmatrix}1/5&36/25\\36/25&526/125\end{pmatrix}.$
The proposed lower and upper inequalities require, respectively,
$\begin{aligned}E_2(\tau)+\tau J&=\tfrac12\tau^2 M_1+O(\tau^3)\succeq0,\\
 \tfrac12\tau^2 M_1-\tau J-E_2(\tau)&=\tfrac16\tau^3 M_2+O(\tau^4)\succeq0.\end{aligned}$
Both leading matrices have negative determinant. This also refutes the lower side of the separate short-lag estimate.
For $N=4$ one has $C=\operatorname{diag}(1,1,4/5)$ and $B=H-\operatorname{diag}(0,0,1/2)$. On coordinates $1,2$ the principal block of $\tau J-E_2(\tau)$ is
$\begin{pmatrix}
 \tau^5/600+O(\tau^6)&-\tau^4/120+O(\tau^5)\\
 -\tau^4/120+O(\tau^5)&\tau^3/30+O(\tau^4)
 \end{pmatrix}.$
Indeed the first nonzero coefficients of $(M_k)_{11}$, $(M_k)_{12}$, $(M_k)_{22}$ occur at $k=4,3,2$, respectively, and all three equal $1/5$. The block determinant is $-\tau^8/72000+O(\tau^9)$.

5.2 Which subspaces control the initial bias?
Call a matrix inequality local if it holds for all $0<\tau<\varepsilon$ for some $\varepsilon>0$ depending on the system. Keep $M_k=P_k-Q_{2,k}$ and set $\mathcal{V}=\operatorname{ran}\alpha$ and $\mathcal{W}=\mathcal{V}+H\mathcal{V}$. For positive definite $I-C$, the entry [2, GlobalBounds.lean] gives local nonpositivity of $E_2$. In that case $\mathcal{V}=\R^n$. The following criterion includes singular $I-C$ and gives the converse in terms of invariant subspaces.
Theorem 5.2
 Each of the following three conditions is equivalent to the other two.

(1) $E_1(\tau)\succeq0$ locally.

(2) $E_2(\tau)\preceq0$ locally.

(3) $H\mathcal{V}\subseteq \mathcal{V}$.

The weaker local inequality $E_2(\tau)\preceq\tau J$ holds if and only if $H\mathcal{W}\subseteq \mathcal{W}$.

Proof
Every $H$-invariant subspace $U$ containing $\mathcal{V}$ reduces $H$, since $H$ is symmetric. On $U^\perp$, $\alpha^*$ vanishes, $B=H$ and $C=I$. Thus the full dynamics split off this summand, and both errors vanish on it, including all cross terms. If $H\mathcal{V}\subseteq \mathcal{V}$, on $\mathcal{V}$ the leading terms of $E_1$ and $-E_2$ are $\tau^2 D/2$ and $\tau J$ with strictly positive definite coefficients. This proves both local signs, including the trivial case $\mathcal{V}=\{0\}$.
If $H\mathcal{V}\nsubseteq \mathcal{V}$, symmetry gives $v\in \mathcal{V}^\perp$ with $w=Hv$ having a nonzero component in $\mathcal{V}$. Write $d=w^*Dw>0$ and $j=w^*Jw>0$. The quadratic forms of $E_1$ and $-E_2$ in the ordered pair $(v,w)$ have the following leading entries, with each displayed entry having a remainder one power of $\tau$ higher.
$d\begin{pmatrix}\tau^4/24&-\tau^3/6\\-\tau^3/6&\tau^2/2\end{pmatrix},
 \qquad
 j\begin{pmatrix}\tau^3/6&-\tau^2/2\\-\tau^2/2&\tau\end{pmatrix}.$
For the first matrix, $A\Phi^*v=\Phi^*w$ and $Bv=w$ imply $v^*(P_3-B^3)v=w^*Dw$ and $v^*(P_2-B^2)w=w^*Dw$. For the second matrix, $Cv=v$ also gives $v^*M_2v=w^*Jw$ and $v^*M_1w=w^*Jw$. All lower powers vanish in the corresponding entries of (5.1). Both leading determinants are negative, proving necessity for the first two signs.
For the last assertion, a useful identity is
$u^*M_k z=
 \begin{cases}
 0,&0\leq k<p+q,\\
 (H^p u)^*JH^q z,&k=p+q,
 \end{cases}$(5.3)
whenever $H^i u\perp \mathcal{V}$ for $0\leq i<p$ and $H^i z\perp \mathcal{V}$ for $0\leq i<q$. Indeed $A^i\Phi^*u=\Phi^*H^i u$ and $(BC)^iu=H^i u$ up to and including $i=p$, with the corresponding identities up to $q$ for $z$. Split $k=i+\ell$ with $i\leq p$ and $\ell\leq q$ and use $Q_{2,k}=((BC)^i)^*C(BC)^\ell$. This gives (5.3) because $J$ kills $\mathcal{V}^\perp$.
Suppose first that $H\mathcal{W}\subseteq \mathcal{W}$. Restrict to $\mathcal{W}$ and decompose it as $\mathcal{V}\oplus (\mathcal{W}\cap \mathcal{V}^\perp)$. For $x\in \mathcal{V}$ and $y\in \mathcal{W}\cap \mathcal{V}^\perp$, test $\tau J-E_2(\tau)$ on $\tau^{-1/2}x+\tau^{-3/2}y$. By (5.3) the resulting form converges, uniformly on the unit sphere of pairs, to
$2\|a\|^2-\langle a,b\rangle+\tfrac16\|b\|^2
 =2\|a-b/4\|^2+\tfrac1{24}\|b\|^2,$
where $a=J^{1/2}x$ and $b=J^{1/2}Hy$. If $b=0$, then $Hy\perp \mathcal{V}$, hence $y\perp H\mathcal{V}$ and $y=0$. Likewise $a=0$ implies $x=0$. The limiting form is positive definite, which proves the desired local upper bound by invertibility of the scaling for $\tau>0$.
If $H\mathcal{W}\nsubseteq \mathcal{W}$, then $H^2 \mathcal{V}\nsubseteq \mathcal{W}$. Choose $v\in \mathcal{W}^\perp$ with $H^2v\notin \mathcal{V}^\perp$ and put $w=Hv\perp \mathcal{V}$. Now (5.3) applies with depths $2$ and $1$. In the pair $(v,w)$, the leading entries of $\tau J-E_2(\tau)$ are
$\|J^{1/2}H^2v\|^2
 \begin{pmatrix}
 \tau^5/120&-\tau^4/24\\-\tau^4/24&\tau^3/6
 \end{pmatrix},$
again with one higher order of remainder in each entry. The determinant is negative for sufficiently small $\tau>0$, as required.

5.3 Refinement at a fixed lag
For $Y=X\Phi$ as in Theorem 3.1, write $U=R^Y(\tau)$, $V=XR_1^\Phi(\tau)X^*$ and $W=R_1^Y(\tau)$. The proposed progressive comparison [1, Corollary 5] is
$\|U-V\|_F\leq\|U-W\|_F,\qquad
 \|V-W\|_F\leq\|U-W\|_F.$(5.4)
Proposition 5.3
 There is a system with a scalar final observation for which both ratios of the left-hand sides in (5.4) to their common right-hand side tend to infinity as $\tau\to\infty$.

Proof
Set $\beta=1$ and choose
$A^{-1}=\operatorname{diag}(3,2,1),\qquad
 \Phi=\begin{pmatrix}0&1/\sqrt2&1/\sqrt2\\
 2/\sqrt6&-1/\sqrt6&1/\sqrt6\end{pmatrix},
 \qquad X=(1,0),\quad Y=X\Phi.$
These maps have orthonormal rows. Write $f_\tau(x)=x e^{-\tau/x}$. At the final readout the full, intermediate and coarsest Approach 1 covariances are respectively
$u=Yf_\tau(A^{-1})Y^*=e^{-\tau/2}+\tfrac12 e^{-\tau},\quad
 v=Xf_\tau(\Phi A^{-1}\Phi^*)X^*,\quad
 w=f_\tau(3/2).$
Strict scalar convexity gives $u>w$ for $\tau>0$. The matrix
$\Phi A^{-1}\Phi^*=\begin{pmatrix}
 3/2&-1/\sqrt{12}\\-1/\sqrt{12}&5/2
 \end{pmatrix}$
has largest eigenvalue $\mu>5/2$, with a normalized eigenvector whose first coordinate has squared modulus $p>0$. Hence $v\geq p\mu e^{-\tau/\mu}$ while $u\leq (3/2)e^{-\tau/2}$. It follows that $v/u\to\infty$. Both $|u-v|/(u-w)$ and $|v-w|/(u-w)$ diverge, disproving both comparisons. The intermediate model brings a slower mode into a readout that does not see this mode in the full dynamics.
