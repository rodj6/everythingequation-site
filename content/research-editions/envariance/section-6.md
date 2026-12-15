The two closest local unitaries may fail to return the original pair. Requiring them to pass that test exactly doubles the leading constant in the thermal law.
 For distinct levels $h_j$ set $a_j=Z(\beta)^{-1/2}e^{-\beta h_j/2}$, now indexed by energy blocks. Introduce the relative separation
$g_R=\min_{h_j\le R}\min\left(1,\ \inf_{k\ne j}
                      \frac{|a_k-a_j|}{a_j}\right).$
We allow degeneracies within the blocks. Separating different blocks will matter because an exact stabilizer must preserve each of them.
Theorem 6.1 (Paired thermal law)
 Assume $Z(\beta)<\infty$, $h_{j+1}/h_j\to1$ and $\log(1/g_R)=o(R)$. For each fixed $E>0$,
$\lim_{\ep\downarrow0}\sqrt L\,R_{\pair}(\ep,E)=2\sqrt{\beta E}.$
In particular both laws in (5.3) hold for the number ladder and for any fixed finite number of equal-frequency oscillator modes in units of one energy quantum.

Lemma 6.2 (Alignment on resolved energy blocks)
 Suppose $\sqrt\ep/a_0\le g_R/2$ and $F_{\psi_\beta}\ge1-\ep$. For dilations $V,W$ of the two channels there are unit bath vectors $e,f$ and $U\in\UU_H$ such that
$\max\{\|(V-U\otimes e)P_R\|,\|(W-\overline U\otimes f)P_R\|\}
 \ \le\ 4\sqrt{Z(\beta)}\, e^{\beta R/2}\sqrt\ep/g_R .$(6.1)
Here $U\otimes e$ denotes $x\mapsto Ux\otimes e$.

Proof
Identify a vector in a bipartite tensor product with its coefficient matrix from the conjugate of the second space to the first. This identification preserves the Hilbert–Schmidt norm. Write $D=\sqrt\gamma$ in the paired bases. Across the two devices including their baths the coefficient matrix of the output is $X=VDW^{\mathsf T}$. Project the vector onto $\psi_\beta$ on the systems, without normalizing. Its matrix is $Y=D\otimes B$, where $B$ is the bath coefficient matrix. Thus $\|X-Y\|_{\HS}\le\sqrt\ep$. Since $\|X\|=a_0$ and $\|B\|_{\HS}\le1$, the top singular value $t$ of $B$ satisfies $1-\sqrt\ep/a_0\le t\le1$. Choose corresponding left and right vectors $e,\bar f$ with $B\bar f=te$.
Use the self-adjoint matrix $\mathcal A(X)=
\left(\begin{smallmatrix}0&X\\X^*&0\end{smallmatrix}\right)$ on the direct sum of the two coefficient spaces. On the energy block of $h_j$ let $I_j$ denote inclusion in the specified basis. Define two isometries, written as block columns,
$Z_j=\tfrac1{\sqrt2}\binom{V I_j}{\overline W I_j},\qquad
 T_j=\tfrac1{\sqrt2}\binom{I_j\otimes e}{I_j\otimes\bar f}.$
The range of $Z_j$ is the entire $a_j$-eigenspace of $\mathcal A(X)$ since $V,W$ are isometries. Also $\mathcal A(Y)T_j=ta_j T_j$. The part of the spectrum of $\mathcal A(X)$ away from $a_j$ consists only of other positive amplitudes, negative amplitudes and possibly zero. For $h_j\le R$ all these points are at distance at least $g_R a_j/2$ from $ta_j$. We use the gap of $X$, whose singular values are known, so no separation from other bath singular values of $Y$ is required. Consequently
$\|(I-Z_jZ_j^*)T_j\|_{\HS}^2
 \le\frac{4}{g_R^2 a_j^2}\|(\mathcal A(X)-\mathcal A(Y))T_j\|_{\HS}^2 .$
The sum over $j$ of the squared residuals on the right before the factor is at most $\ep$. Indeed the two families of block inclusions in $T_j$ have orthogonal ranges on their respective sides and contribute at most $\|X-Y\|_{\HS}^2/2$ each.
Choose a unitary $U_j$ on the block to minimize $\|Z_j-T_jU_j\|_{\HS}^2$. If $\sigma_i$ are the singular values of $T_j^* Z_j$, polar decomposition gives minimum $2\sum_i(1-\sigma_i)\le2\sum_i(1-\sigma_i^2)
=2\|(I-Z_jZ_j^*)T_j\|_{\HS}^2$. Take the direct sum of the $U_j$ through $R$ and extend by identity. The two rows of $Z_j-T_jU_j$ give the two desired local differences, the second after conjugation. Summing, undoing the factor $1/\sqrt2$, and using $a_j^2\ge e^{-\beta R}/Z(\beta)$ proves (6.1).

Proof of Theorem 6.1
Take $R=(1-\kappa)L/\beta$ with $0<\kappa<1$. The gap assumption ensures the lemma applies for large $L$ and its bound $\eta_R$ is $o(L^{-1/2})$. For each input of mean energy at most $E$, the norm of its component above $R$ is at most $\sqrt{E/R}$. Two isometries differ there by at most twice this norm. Half trace distance is bounded by the norm difference of purifying vectors, so
$R_{\pair}(\ep,E)\le \eta_R+2\sqrt{E/R}.$(6.2)
Sending $\kappa\downarrow0$ proves the upper bound.
For the lower bound put $R_+=(L+2\log L)/\beta$. Choose $M\le L$ distinct levels starting with the first at or above $R_+$, where $M\to\infty$ slowly enough that the last energy $R_*$ is asymptotic to $R_+$. Such a choice exists because each fixed number of consecutive levels above $R_+$ has this property. More explicitly, if $h_j$ is the first, take the integer part of the smaller of $L$ and $(\sup_{k\ge j}\log(h_{k+1}/h_k))^{-1/2}$. Cycle one unit vector $v_i$ from each of the chosen eigenspaces in order by a unitary $C$, fixing their orthogonal complement. Apply $\Ad_C$ and the identity. If $w$ is the sum of the $M$ chosen Gibbs weights, the failure probability is $1-(1-w)^2\le2M e^{-\beta R_+}/Z(\beta)\le\ep$ for large $L$.
Fix any $U\in\UU_H$ and set $T=U^*C$. On a ground eigenvector $v_0$ of $U^*$ write $Tv_0=\omega v_0$. The vectors $T^k v_1$ for $0\le k<M$ are orthonormal. Indeed the first step leaves the first block, and each subsequent step can only stay in its block or advance by one. Thus $\langle v_1,T^k v_1\rangle=0$ for $1\le k<M$ and unitarity gives all cross inner products. This works even when $U$ mixes the other vectors in each block. For
$y=M^{-1/2}\sum_{k=0}^{M-1}(-\bar\omega)^kT^kv_1$
we have $\langle y,Ty\rangle=-\omega+O(1/M)$ uniformly in $U$. The first $M-1$ shifted terms contribute $-(M-1)\omega/M$, and $T^M v_1$ can overlap only the initial vector among these $M$ vectors. The input $x=\sqrt{1-t}\,v_0+\sqrt t\,y$ with $t=E/R_*$ is admissible for large $L$. Its outputs under $C$ and $U$ have distance
$\sqrt{1-|\langle x,Tx\rangle|^2}
 =\sqrt{4t(1-t)+O(t/M)}.$
The input may depend on the comparison unitary because the diamond distance takes a supremum for each fixed comparison. This proves the lower constant. Equal-frequency oscillators have constant relative separation and finite partition function at every positive inverse temperature, so Theorem 5.1 also applies.

Corollary 6.3 (Increasing the energy budget)
 Under the hypotheses of Theorem 6.1, if $\beta E(\ep)/L\to x\in[0,\infty)$ then
$R_{\pair}(\ep,E(\ep))\longrightarrow
 \begin{cases}2\sqrt{x(1-x)},&0\le x\le1/2,\\1,&x\ge1/2.\end{cases}$

Proof
For $x<1/2$ choose $\kappa$ small enough that $x/(1-\kappa)<1/2$. The two purifying vectors in the upper argument are at norm distance at most $\eta_R+2\sqrt{E/R}$. Their overlap has real part at least $1-(\eta_R+2\sqrt{E/R})^2/2$, eventually positive. Use the pure-state distance formula and send $\kappa\downarrow0$. Above this regime the bound one suffices. The cycle proof with $t=\min\{E/R_*,1/2\}$ gives the lower bound throughout.

6.1 Why near degeneracy matters
Take a nondegenerate spectrum consisting of zero and doublets $j,j+e^{-j^2}$, $j\ge1$. Both devices swap the members of doublet $j$. They are unitaries. If $a,a'$ are the two Gibbs amplitudes, their return loss is
$\ep_j=1-[1-(a-a')^2]^2=\Theta(e^{-\beta j-2j^2}).$
Every exact comparison unitary is diagonal. On a superposition with probability $t=E/j$ on the lower member and the rest on the ground, the half trace distance is $\sqrt{2t-t^2}$. Hence $\sqrt{\log(1/\ep_j)}R_{\pair}(\ep_j,E)$ is unbounded, even though the unpaired law holds for this spectrum. For fixed $E$ the paired error still tends to zero for any discrete spectrum as above. Apply Lemma 6.2 at a fixed cutoff first, then let that cutoff increase in (6.2).
