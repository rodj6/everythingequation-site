A probe only visits its Schmidt support. Even perfect return leaves room for a channel to behave differently on directions the probe never occupies.
 Let $m\ge2$. Each party has a separable Hilbert space. Channels act on trace-class operators, preserve trace and are completely positive, with normal adjoints. We use their isometric dilations [13], writing $\Phi_j(X)=\tr_{\KK_j} V_j X V_j^*$ with $V_j:\HH_j\longrightarrow\HH_j\otimes\KK_j$. Tensor products are spatial and the baths start independently. Write $\rho_j$ for the marginal of $\pr\psi$ and $S_j=\supp\rho_j$ for its closed support. The notation $\Ad_U$ denotes $X\mapsto UXU^*$.
Theorem 2.1 (Support criterion)
 The equality $F_\psi=1$ holds if and only if there are unitaries $U_j$ of $S_j$ such that each $\Phi_j$ equals $\Ad_{U_j}$ on inputs supported in $S_j$ and $(\bigotimes_j U_j)\psi=e^{i\theta}\psi$ for some $\theta$. In this case, for any choice of local dilations there are such $U_j$ and unit bath vectors $e_j$ satisfying
$V_jx=U_jx\otimes e_j,\qquad x\in S_j .$

Proof
Perfect return gives a pure output. Regrouping factors, the dilated vector is therefore $\psi\otimes\eta$ for a unit bath vector $\eta$. At each party its marginal on the system and its own bath satisfies
$V_j\rho_j V_j^*=\rho_j\otimes\tau_j ,$
where $\tau_j$ is the corresponding marginal of $\pr\eta$. Taking operator norms and cancelling $\|\rho_j\|>0$ gives $\|\tau_j\|=1$. A density operator with norm one is pure. Thus $\eta$ factors into unit vectors $e_j$, up to phase. Equality of closed supports gives $V_j S_j=S_j\otimes\CC e_j$ since the range of an isometry on a closed subspace is closed. This proves surjectivity on each support and the stated relation on $\psi$. The converse follows by applying the channels on those supports.

For two parties choose paired Schmidt bases with positive amplitudes $a_i$, and write $D=\operatorname{diag}(a_i)$. The relation is $U D W^{\mathsf T}=e^{i\theta}D$. Marginal invariance makes $U$ commute with $D^2$ and hence with $D$. On the support this gives $W=e^{i\theta}\overline U$ by injectivity of $D$. No bounded inverse or finite entropy is needed. For a weighted GHZ vector $\sum_i c_i\ket{i}^{\otimes m}$ with all $c_i\ne0$ and $m\ge3$, every two-party marginal has support spanned by $\ket{i,i}$. The only product rays in this subspace are those basis rays, as seen from the rank of a diagonal coefficient matrix. Thus all support unitaries have a common permutation $\pi$ and $U_j\ket i=z_{ji}\ket{\pi(i)}$ with $c_i\prod_j z_{ji}=e^{i\theta}c_{\pi(i)}$. See also the finite GHZ symmetry calculation in [14].
2.1 What can enter the support?
In finite dimensions write $P$ for the projection onto $S$, $Q=I-P$. Expanding a dilation in a bath basis gives, in every Kraus family,
$\begin{gathered}
 K_\ell=\begin{pmatrix}c_\ell U&B_\ell\\0&D_\ell\end{pmatrix},
 \qquad \sum_\ell|c_\ell|^2=1,\qquad
 \sum_\ell\bar c_\ell B_\ell=0,\\
 \sum_\ell(B_\ell^*B_\ell+D_\ell^*D_\ell)=I_{S^\perp}.
 \end{gathered}$(2.1)
Conversely these identities ensure trace preservation and unitary action on $S$. The full direct sum holds precisely when $S^\perp$ is also invariant, since the probability of entering $S$ from a unit $x\in S^\perp$ is $\sum_\ell\|B_\ell x\|^2$. This is independent of the Kraus representation. In the direct-sum case a unitary mixing of a finite Kraus family can make the vector of coefficients $c_\ell$ uniformly positive, as in the convention of [2].
For example, let $S=\operatorname{span}\{\ket0,\ket1\}$ in a qutrit. Take $K_0=P$, $K_1=\ket0\bra2$. This is a Kraus rotation of the example in [3]. With identity channels at the other parties it preserves $(\ket0^{\otimes m}+\ket1^{\otimes m})/\sqrt2$, yet sends $\pr2$ to $\pr0$. The test never uses the third input level.
2.2 Distance convention
For channels with common input and output spaces we use
$\dd(\Phi,\Psi)=\tfrac12\sup_{\omega}
 \|((\Phi-\Psi)\otimes\id)(\omega)\|_1 .$
The supremum ranges over states with an arbitrary reference. By purification and partial trace one can use unit input vectors. When the input space is restricted to $S$, the output still lies in the ambient space. A comparison with $\Ad_U$ for $U\in\UU(S)$ uses the natural inclusion of $S$ in that space. We write $\|\cdot\|$ for the operator norm and $\|\cdot\|_{\HS}$ for the Hilbert–Schmidt norm.
