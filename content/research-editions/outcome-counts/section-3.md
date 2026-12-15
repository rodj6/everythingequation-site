Each edge in the construction demands a distinct outcome. Counting those edges gives a lower bound that persists when the effects have higher rank.
 We now construct the model of Theorem 1.1. Let $Y=\mathbf1^\perp\subset\C^N$. Write $e_i$ for vertex coordinates, $f_e$ for edge coordinates, and index edges by $e=\{i,j\}$ with $i<j$. Define
$b_e=(e_i-e_j)/\sqrt N,\quad t_i=i/N,\quad
 u_e=(-t_i-t_j,t_it_j),\quad
 \bar u=m_\star^{-1}\sum_e u_e,\quad c_e=u_e-\bar u .$(3.1)
The two entries of $u_e$ are the coefficients below the leading term of the monic quadratic with roots $t_i,t_j$. Let $T_0:Y\to\C^{m_\star}$ have rows $b_e^*$ and let $\Lambda_i$ be diagonal with entries $c_{ei}$, $i=1,2$. Put $T_i=\Lambda_i T_0$ and $T=[T_0\ T_1\ T_2]$. Since $\sum b_e b_e^*=I-\mathbf1\mathbf1^*/N=P_Y$, $T_0$ is isometric. We take the physical space to be $\K=\ran T$, with projection $P_\K$.
Lemma 3.1 (Incidence constraints)
 The range of $T^*$ has dimension $2N-3$. Its only nonzero product vectors, up to scalar multiples, are
$w_e=(1,c_e)\otimes b_e .$
In particular each such vector has nonzero zeroth block.

Proof
The range is spanned by $T^* f_e=w_e$. For a block vector $(z_0,z_1,z_2)$ with $z_i\in Y$, each of the $N$ equations
$(t_j^2+t_j\bar u_1+\bar u_2)z_{0,j}+t_j z_{1,j}+z_{2,j}=0
 \qquad(1\le j\le N)$(3.2)
holds on every $w_e$. They are independent on $Y^3$. In a dependence, the coefficients must all coincide by the last block, and multiplication by $t_j$ must also give a constant by the second block. Thus they vanish. This gives the upper bound $3(N-1)-N=2N-3$.
The edges incident with vertex 1 or 2 form a set of $2N-3$ independent vectors. Indeed, evaluation at each vertex $j\ge3$ in a linear relation leaves just the two distinct, nonproportional coefficient triples for $\{1,j\},\{2,j\}$. Both coefficients vanish. This leaves only $\{1,2\}$. Finally, for a nonzero product $x\otimes b$ in the range the polynomial
$x_0 t^2+(x_1+\bar u_1 x_0)t+x_2+\bar u_2 x_0$
must vanish at every vertex where $b_j\ne0$. The zero-sum condition on $b$ requires at least two such vertices. The polynomial is nonzero and hence has exactly those two roots, $x_0\ne0$, and $b$ is proportional to their difference vector.

3.1 The state and its measurement
On $\K$ let $\rho=T_0 T_0^*/r$ and take $L_i=P_\K \Lambda_i|_\K$, so $L_iT_0=T_i$. All edges have equal probability $1/m_\star$ under the coordinate measurement. In particular $\tr\rho L_i=0$. Throughout the paper any centered Hermitian SLDs at a chosen state can be realized by the smooth constant-rank family
$\rho_\theta=\frac{F_\theta\rho F_\theta}{\tr(F_\theta\rho F_\theta)},
 \qquad F_\theta=I+\tfrac12\sum_i\theta_i L_i ,$(3.3)
since $F_\theta$ is invertible near zero and the normalizing trace has zero first derivative. The kernel blocks of the SLDs may be set to zero. Here $A=T/\sqrt r$ in (2.1). The compressed coordinates $E_e=P_\K f_e f_e^*|_\K$ form a rank-one POVM with scores $c_e$, since $T_i^* f_e=c_{ei}T_0^* f_e$. They attain
$Q=m_\star^{-1}\sum_e c_e c_e^\T>0 .$
Indeed the three edges of a triangle give three noncollinear coefficient pairs. The two pairs sharing a vertex lie on the line defined by that root, and the third lies off it. Also $T_i^*T_j=T_j^*T_i$, so PCC holds.
Proof of Theorem 1.1, exact count
For any optimal effect $E$ on $\K$, all columns of $T^* E^{1/2}$ are zero or products with the same first factor $(1,c)$ by (2.2). A nonzero effect gives a nonzero column, since $T^*$ is injective there. Lemma 3.1 identifies a single edge. Thus $T^*ET$ is a nonnegative multiple of $w_e w_e^*$, and $E$ is the same multiple of $E_e$. In the zeroth diagonal block of $\sum_e w_e w_e^*$ the off-diagonal entry $(i,j)$ comes only from edge $\{i,j\}$ and equals $-1/N$. Completeness therefore fixes the total multiple of each edge to one. The original coordinate measurement implements the optimum projectively in dimension $m_\star$, and any projective implementation has at least $m_\star$ nonzero outcomes.

3.2 The cost of a missing edge
Proof of (1.1)
Factor the effects as $E_a=V_a V_a^*$ with columns in $\K$. Set
$\Xi_a=T_0^* V_a,\qquad R_{ai}=T_i^* V_a-s_{ai}\Xi_a,\qquad
 \Xi=[\Xi_1\ \cdots\ \Xi_m].$
Use arbitrary scores at null outcomes. Then $\Xi\Xi^*=P_Y$ as an $N$-by-$N$ matrix, and $\sum_{a,i}\|R_{ai}\|_{\HS}^2=rD(\M)$. At each outcome form the monic polynomial $g_a(t)=t^2+(s_{a1}+\bar u_1)t+s_{a2}+\bar u_2$. Equation (3.2) gives the row identity
$g_a(t_j)\Xi_a(j,:)=-t_jR_{a1}(j,:)-R_{a2}(j,:).$
There are at most two vertices with $|g_a(t_j)|<\delta=1/(2N^2)$. Indeed the leading coefficient in three-point Lagrange interpolation is a sum of the three values times coefficients with absolute values at most $N^2/2,N^2,N^2/2$ in increasing node order.
For each outcome retain a pair of rows covering these exceptional vertices, setting all other rows to zero. Denote the resulting matrix by $\Xi-Z$. Since $t_j^2+1\le2$, we have $\|Z\|_{\HS}^2\le 2rD(\M)/\delta^2$. At least $m_\star-m$ unordered off-diagonal pairs are zero in $(\Xi-Z)(\Xi-Z)^*$. With $z=\|Z\|_{\HS}$ and $\|\Xi\|_{\rm op}=1$ this yields
$h:=\frac{\sqrt{2(m_\star-m)}}{N}\le
 \|\Xi\Xi^*-(\Xi-Z)(\Xi-Z)^*\|_{\HS}\le 2z+z^2 .$
Now $h\le1$, so $z\ge h/(1+\sqrt2)$ and $z^2\ge h^2/6$. Substitution proves the bound. In fact null outcomes have $\Xi_a=0$ and require no retained rows, so the estimate only uses loss on the regular outcomes.

3.3 Varying the number of indispensable outcomes
We record a realization principle that also lets us compare different models with the same spectrum and the same $Q$.
Lemma 3.2 (Realization)
 Let $H\succeq0$ have $(s+1)$-by-$(s+1)$ blocks of size $r$, with $H_{ij}=H_{ji}$, $H_{00}>0$ and $(\tr H_{ij})_{ij}>0$. By invertible congruences on the two factors one can realize $H$ as an augmented Gram matrix in dimension $\rank H$ with PCC, any prescribed positive support state $\sigma$ of trace one and $Q=I_s$. These changes preserve the numbers of terms, their ranks and the vanishing or nonvanishing of their first coordinates in (2.4).

Proof
Apply the same invertible congruence on the support to change $H_{00}$ to $\sigma$. The block trace matrix remains positive definite since its quadratic form is a squared norm of a linear combination of block columns of a Gram factor, now multiplied on the right by an invertible matrix. Subtract multiples of block column zero from the others to center the traces $\tr H_{0i}$, with the corresponding row operations. Whiten the remaining positive Schur complement of the block trace matrix by a real invertible transformation on the parameter indices. These operations fix the first coordinate of every first factor. Factor the result as $A^*A$ in its rank dimension. With $J=A_0\sigma^{-1/2}$, $X_i=A_i\sigma^{-1/2}$, the compression $J^*X_i$ is Hermitian, so
$L_i=X_iJ^*+JX_i^*-J(J^*X_i)J^*$
is Hermitian with $L_i J=X_i$. Take $\rho=J\sigma J^*$ and use (3.3). All congruences have inverses of the same type.

Completion of Theorem 1.1
Keep the edges incident with 1 or 2 and any subset of the others. Use $H=\sum_{e\ {\rm kept}} w_e w_e^*$. Its range is unchanged by Lemma 3.1. Connectivity gives $H_{00}>0$ on $Y$, and a triangle gives a positive block trace matrix. Every term in a positive decomposition has range in $\ran H$. The product-vector argument applies to the entire range, and the off-diagonal entries of $H_{00}$ force coefficient one for the kept edges and zero for the rest. Apply Lemma 3.2.

Corollary 3.3 (Worst-case order)
 Among attainable two-parameter models with $Q>0$ in dimension $d$, the largest minimum number of outcomes is of order $d^2$. This remains true for the number needed to approach the optimal locally unbiased risk arbitrarily closely at each fixed $d$, for any fixed positive weight within this class.

Proof
For an attaining measurement refine each effect spectrally. Equality survives by (2.2). Express $I$ as a nonnegative combination of at most $d^2$ of the resulting rank-one effects by conic Carathéodory. Rescaling preserves zero residuals. Theorem 1.1 and (2.3) give the lower bounds. For even $d$ embed the preceding odd dimension and use compression.
