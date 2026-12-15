More copies change the information available within each flagged sector. Following those sectors separately shows how a strict gap survives every finite copy number.
 Imai, Yang and Pezzè [12, discussion after Eq. (21)] ask whether partial commutativity can still be insufficient when a measurement acts jointly on finitely many copies. There are two distinct quantifiers. Conlon, Suzuki, Lam and Assad [8, Theorem 20 and Appendix E.5] exhibit a rank-deficient model with a single-copy gap that closes at two copies. Here we give a single model for which the gap remains strictly positive at every finite copy number. We use an orthogonally flagged direct sum, so the example does not require any assertion about irreducible models.
For a local model $\rho$ let
$\Delta_\nu(\rho)=\inf_{\M}\tr\bigl(\nu Q-\F(\rho_\theta^{\otimes\nu},\M)\bigr)$
over finite joint POVMs, with $\Delta_0=0$. The tensor-product SLD is the sum of the single-site SLDs, so $Q$ is additive by centering and PCC persists under tensor powers.
Proposition 6.1 (Flag identity)
 Let $\tau_\theta=(1-p)\pr{\star}\oplus p\rho_\theta$ with a fixed orthogonal flag and $0<p<1$. Then
$\Delta_\nu(\tau)=\sum_{j=0}^\nu
 \binom{\nu}{j}p^j(1-p)^{\nu-j}\Delta_j(\rho).$(6.1)
In particular any single-copy positive gap gives a gap for every finite $\nu$ in the flagged model. The flag preserves PCC and a unitary encoding if present.

Proof
The tensor power splits into orthogonal sectors labelled by the positions of the informative copies. The weights are parameter independent. Compress any joint POVM to each sector and retain the sector label. Forgetting a label replaces the score by its conditional mean and cannot increase information. Conversely, arbitrary sector measurements can be combined by direct sum. Both the refined Fisher matrix and the quantum information are weighted sums of their sector values. Taking independent infima over finitely many sectors proves (6.1). The last assertion follows by adjoining a zero SLD block or the identity unitary on the flag.

For the informative component we adapt the cyclic Gram model of Conlon et al. [8, Appendix E.5, Eqs. (E50)–(E68)]. Their example already has a one-copy gap and attains the bound at two copies. We replace the diagonal triple $(1,1/2,8/3)$ by $(1,3/4,16)$ to obtain a short certificate using six signed product terms and a positive block-diagonal remainder. This lets us verify the two-copy step directly. The classical flag then isolates the single-informative-copy sectors that determine the loss for every $\nu$.
Theorem 6.2 (Exact dependence on the copy number)
 There is a smooth three-parameter unitary model $\rho$ of rank three on $\C^{10}$ with PCC and $Q=(71/12)I_3$ such that
$\Delta_1(\rho)>0,\qquad \Delta_j(\rho)=0\quad(j\ge2),$
where the zeros are attained. Consequently the rank-four model $\tau$ on $\C^{11}$ in Proposition 6.1 satisfies
$\frac{\Delta_\nu(\tau)}{\nu}
    = p(1-p)^{\nu-1}\Delta_1(\rho)>0 .$(6.2)
For each positive definite risk weight the infimal locally unbiased risk is strictly above the SLD bound at every finite $\nu$.

Proof
The model. Use indices $0,1,2$ cyclically for the three parameters in this proof, separately from the state block. Let $P(v)=vv^*$ without normalization and write $ij$ inside a ket for the corresponding tensor basis vector. Specify the nine-by-nine matrix $H$ in support blocks by
$H_{ii}=P(e_i)+\tfrac34 P(e_j)+16P(e_k),\qquad
 H_{ij}=H_{ji}=e_i e_j^*+e_j e_i^*
 \quad ((i,j,k)\text{ cyclic}).$
With $\Omega=\sum_i\ket{ii}$, $b=3/4$, it is the sum of $P(\Omega)$ and, over the three cyclic triples,
$P(\sqrt b\ket{ij}+b^{-1/2}\ket{ji})+(16-b^{-1})P(\ket{ji}).$
Thus $H$ is positive of rank seven. Factor $H_{ij}=R_i R_j^*$ by stacking the three $3$-by-$7$ row blocks of this factorization. On $\C^3\oplus\C^7$ set
$\rho=\tfrac13 I_3\oplus0,\qquad
 L_i=\begin{pmatrix}0&R_i\\R_i^*&0\end{pmatrix},\qquad
 K_i=\tfrac12\begin{pmatrix}0&-R_i\\R_i^*&0\end{pmatrix}.$
Conjugate $\rho$ by $\exp(\sum_i\theta_iK_i)$. The commutator $[K_i,\rho]$ equals $(L_i\rho+\rho L_i)/2$. Symmetry of the blocks gives PCC and $Q_{ij}=\tr H_{ij}/3=(71/12)\delta_{ij}$.
The one-copy obstruction. The response principal submatrix of the augmented Gram is $H/3$. Every matrix of the form (2.4) has a response submatrix of the same product form. Consider the following product-positive witness
$W=\sum_{(i,j,k)\ {\rm cyclic}}
    \bigl(2P(\ket{ii})+P(\ket{ij})\bigr)-P(\Omega).$
It has operator norm two and $\tr(WH)=-3/4$. Its expectation on every product is nonnegative. In fact, for first factor $u$, put $x_i=|u_i|^2$. Weighted Cauchy–Schwarz on the second factor reduces the claim for positive $x_i$ to
$\sum_i\frac{x_i}{2x_i+x_{i-1}}\le1 .$
Clearing denominators leaves $\sum_i x_i^2 x_{i+1}-3x_0x_1x_2\ge0$ by the arithmetic-geometric mean inequality. Continuity covers zeros. Extend $W$ by zero on the state block. Inequality (2.7) gives $1/4\le4\sqrt{(1+\tr Q)D(\M)}$ for every measurement, hence $\Delta_1(\rho)\ge1/[256(1+\tr Q)]$.
Two copies. For a maximally mixed support of rank $R$ with zero support SLD blocks, the augmented Gram is $(I_R\oplus H')/R$ for the unweighted response Gram $H'$. A product representation $H'=\sum_a x_a x_a^\T\otimes C_a$, $x_a$ real, gives exact attainment by the paired construction in [8, Eqs. (E45)–(E49)]. Indeed take first factors $(1,\pm t x_a)$ with support weights $C_a/(2t^2)$, complete the zeroth block with $I_R-\sum_a C_a/t^2$ at zero score for sufficiently large $t$, and divide by $R$. Theorem 2.1 applies.
In the two-copy model the two first-order responses into the kernel at different sites are orthogonal. Thus the required unweighted response Gram has blocks
$K^{(2)}_{ij}=H_{ij}\otimes I_3+I_3\otimes H_{ij}.$
For each cyclic $(i,j,k)$ and $\eta=\pm1$ form
$\begin{aligned}f&=e_i+2\eta e_j,&
 u&=(\ket{ii}+\ket{jj})/\sqrt3+
       \eta(\sqrt3/2)(\ket{ij}+\ket{ji}),\\
 v&=2\ket{ik}+(\eta/4)\ket{jk},&
 w&=2\ket{ki}+(\eta/4)\ket{kj}.\end{aligned}$
Subtract from $K^{(2)}$ the sum over these six choices of
$\tfrac12 P(f)\otimes\bigl(P(u)+P(v)+P(w)\bigr).$
The residual is diagonal in the parameter index. Indeed for block $(i,j)$ the sign sum retains just the cross terms in the support vectors, giving $H_{ij}\otimes I_3+I_3\otimes H_{ij}$. For block $(i,i)$ the order $(ii,jj,kk\,|\,ij,ji\,|\,ik,ki\,|\,jk,kj)$ gives by expansion
$\frac16\begin{pmatrix}2&-2&-8\\-2&7&0\\-8&0&184\end{pmatrix}
 \oplus\frac34\begin{pmatrix}1&-1\\-1&1\end{pmatrix}
 \oplus\begin{pmatrix}10&-3\\-3&10\end{pmatrix}
 \oplus\frac{11}{16}I_2 .$
All four blocks are positive semidefinite, as seen from the positive leading minors of the first and the eigenvalues of the others. This proves the requisite product representation.
All larger copy numbers. On $\ell\ge2$ copies the response Gram is the sum of the $\ell$ placements of $H$ on one support factor, keeping the parameter index common. Equivalently it is $1/(\ell-1)$ times the sum over unordered pairs of placements of $K^{(2)}$, tensoring identities on the remaining support factors. Each placement preserves the product form across the parameter–support cut. The paired construction applies with $R=3^\ell$. Proposition 6.1 now gives (6.2), and (2.3) applied to $\nu p Q$ proves the risk statement.

The exponential formula concerns trace Fisher loss per copy. It does not assert that an inverse-information objective has the same coefficient. The positive gap comes entirely from the sectors with exactly one informative copy.
