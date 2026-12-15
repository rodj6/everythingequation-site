A thermal probe gives every level some weight. Far up the ladder that weight is tiny. An energy budget limits how effectively a second input can expose the disturbance hiding there.
 Let $H\ge0$ have a discrete unbounded spectrum with finite multiplicities, ground energy zero, and $Z(\beta)=\tr e^{-\beta H}<\infty$ for a fixed $\beta>0$. In an orthonormal energy basis, with repetitions for multiplicity, write
$H\ket j=E_j\ket j,\qquad p_j=e^{-\beta E_j}/Z(\beta),\qquad
 \gamma=\sum_j p_j\pr j,\qquad \psi_\beta=\sum_j\sqrt{p_j}\ket{j,j}.$
We use two identical copies with the displayed pairing of bases. Equality of the pure return in (1.1) to one forces the channels to be $\Ad_U,\Ad_{\overline U}$ with $U$ preserving every energy eigenspace, by Theorem 2.1. Commutation with $\gamma$ is equivalent to this condition since the Gibbs weight is strictly decreasing. Write $\UU_H$ for this group.
For $E>0$ let $\de$ have the definition of $\dd$ with the additional constraint $\tr H\omega_{\mathrm{in}}\le E$ on the input marginal. There is no energy restriction on the reference or the output. Define two worst-case errors at $F_{\psi_\beta}\ge1-\ep$ by
$\begin{aligned}R_{\loc}(\ep,E)&=\sup_{\Phi,\Psi}
 \inf_{U,W\in\UU(\HH)}
 \max\{\de(\Phi,\Ad_U),\de(\Psi,\Ad_W)\},\\
 R_{\pair}(\ep,E)&=\sup_{\Phi,\Psi}
 \inf_{U\in\UU_H}
 \max\{\de(\Phi,\Ad_U),\de(\Psi,\Ad_{\overline U})\}.\end{aligned}$(5.1)
(5.2)
Both suprema are over the same admissible product channels. The first question asks how close each device is to a reversible operation. The second asks how well both devices can be approximated by one exact symmetry. The approximants may depend on the channels. These are certification bounds, with no claim of reconstructing a particular unitary from the one number $F_{\psi_\beta}$.
On the number ladder $E_j=j$ for $j=0,1,\ldots$, our two main asymptotics, with $L=\log(1/\ep)$, are
$\lim_{\ep\downarrow0}\sqrt L\,R_{\loc}(\ep,E)=\sqrt{\beta E},
 \qquad
 \lim_{\ep\downarrow0}\sqrt L\,R_{\pair}(\ep,E)=2\sqrt{\beta E}.$(5.3)
We prove them under more general spectral hypotheses. In particular the factor two is a limit for each fixed $E>0$. It does not come from using different normalizations of distance.
5.1 A bound without individual level gaps
Write $\beta_c=\inf\{b>0:Z(b)<\infty\}$ so $\beta_c\le\beta$. Let $0=h_0<h_1<\cdots$ be the distinct energies. We say the relative gaps vanish when $h_{j+1}/h_j\to1$.
Theorem 5.1 (Distance to arbitrary local unitaries)
 For fixed $E>0$ and $Z(\beta)<\infty$,
$\limsup_{\ep\downarrow0}\sqrt L\,R_{\loc}(\ep,E)
 \le\sqrt{(\beta+\beta_c)E}.$(5.4)
If $\beta_c=0$ and the relative gaps vanish, the limit is $\sqrt{\beta E}$. For every $b\in(0,\beta)$ there is also a spectrum with $\beta_c=b$ attaining the upper constant as a limit.

Proof
We first estimate how much the two baths can be entangled after a successful test. Write $\Omega=(V\otimes W)\psi_\beta$ for the dilated output of the two channels and $\eta$ for its normalized projection as in Lemma 3.3. Set
$\delta=\|\Omega-\psi_\beta\otimes\eta\|
       =\sqrt{2-2\sqrt{F_{\psi_\beta}}}\le\sqrt{2\ep}.$
Let $1-q$ be the largest Schmidt probability of $\eta$ and let $e$ be a corresponding first bath vector. Across the first device and its bath versus the rest, $\Omega$ has Schmidt probabilities $p_j$. The largest Schmidt amplitudes of the two compared vectors differ by at most $\delta$, since they are the operator norms of their coefficient matrices and the Hilbert–Schmidt distance is $\delta$. Hence $\sqrt{p_{\max}}(1-\sqrt{1-q})\le\delta$ and $q\to0$ uniformly.
For $q>0$ small let $N$ count the $p_j>2q$ and let $T=\sum_{p_j\le2q}p_j$. The largest $N$ probabilities of $\psi_\beta\otimes\eta$ are precisely the $(1-q)p_j$ from those $N$ indices. Each is greater than $q$ and every other bath branch has individual weights at most $q$. Ties at the cutoff are included in $T$. The distance to the set of possibly unnormalized vectors of Schmidt rank at most $N$ is the square root of the discarded weight, by Schmidt truncation (or projection on the best $N$-dimensional first space). This distance is 1-Lipschitz. Thus
$\sqrt{T+q(1-T)}\le\sqrt T+\delta,\qquad
 q(1-T)\le 2\delta\sqrt T+\delta^2.$(5.5)
First suppose $\beta_c<\beta$. For $\beta_c/\beta<\alpha<1$, $T\le(2q)^{1-\alpha}\tr\gamma^\alpha$. As $T\to0$, either $q=O(\delta^2)$ or absorbing the last term in (5.5) gives $q^{(1+\alpha)/2}=O_\alpha(\delta)$. In both cases, including $q=0$ by continuity of the bound,
$q=O_\alpha(\ep^{1/(1+\alpha)}).$
For the contraction $K=(I\otimes\bra e)V$ let $D=I-K^*K$. Projecting the compared vectors onto the complement of the first bath ray gives
$\tr\gamma D\le(\sqrt q+\delta)^2=O_\alpha(\ep^{1/(1+\alpha)}).$(5.6)
The same estimate holds for the other device. If $\beta_c=\beta$, the initial norm estimate already gives $q=O(\sqrt\ep)$, so the same leakage bound holds with exponent $1/2$, i.e., with $\alpha=1$.
From thermal average to worst input. Let $P_R=\mathbf1_{[0,R]}(H)$. For a purified input $x$ of mean energy at most $E$, set $s_x=\langle x,Dx\rangle$ with the reference suppressed. Since $\gamma\ge e^{-\beta R}P_R/Z(\beta)$, splitting the input gives
$\sqrt{s_x}\le\|\sqrt D P_R\|+\sqrt{E/R}
 \le\sqrt{Z(\beta)e^{\beta R}\tr\gamma D}+\sqrt{E/R}.$
Write $K=J|K|$. For any $M>0$, extend $J$ on the finite-dimensional space $|K|P_M\HH$ to a unitary $U_M$ of $\HH$. This circumvents any defect of the partial isometry on the whole space. We have
$\|(K-U_M)x\|\le 2\sqrt{E/M}+\sqrt{s_x},$
using $(J-U_M)|K|P_M=0$ and $(I-|K|)^2\le D$. The remaining Kraus terms have total trace $s_x$. The half trace distance between the two rank-one contributions is bounded by $\|(K-U_M)x\|$, by factoring their difference. Consequently
$\inf_U\de(\Phi,\Ad_U)\le\sup_x(\sqrt{s_x}+s_x/2)$(5.7)
by taking $M\to\infty$ after the uniform estimate. Choose $R=(1-\kappa)L/[\beta(1+\alpha)]$, $0<\kappa<1$ fixed. The thermal term in the bound on $\sqrt{s_x}$ is exponentially small in $L$. Apply (5.7) on both sides, then send $\kappa\downarrow0$ and, if $\beta_c<\beta$, $\alpha\downarrow\beta_c/\beta$. This proves (5.4).
A hidden dephasing. For vanishing relative gaps choose the first energy $h$ at least $(L+\log2)/\beta$, so $h\sim L/\beta$. On one side dephase a single unit energy eigenvector $v$ there against its orthogonal complement, and on the other side use the identity. The return loss is $2p_v(1-p_v)\le\ep$, where $p_v=e^{-\beta h}/Z(\beta)$. The two inputs $\sqrt{1-t}\ket0\pm\sqrt t\,v$, with $\ket0$ a ground vector and $t=E/h$ for large $L$, have identical outputs. Their images under any unitary have half trace distance $2\sqrt{t(1-t)}$. The triangle inequality forces error at least $\sqrt{t(1-t)}$, proving the matching lower bound for $\beta_c=0$.
Sharpness at positive critical inverse temperature. Take levels $E_k=b^{-1}\log k$ for $k\ge1$, so $s=\beta/b>1$ and $a_k=\sqrt{p_k}=k^{-s/2}/\sqrt{\zeta(s)}$. Merge the two lists $1,2,3,\ldots$ and $m,2m,3m,\ldots$ for an integer $m\ge2$, putting the first list first at ties. Denote the $k$th value by $h(k)=i m^\ell$, labelled by its list $\ell=0,1$ and position $i$. Apply the same isometry $\ket k\mapsto\ket i\otimes\ket\ell$ on both sides and discard the list labels. Compare the dilation to
$\psi_\beta\otimes
 \frac{\ket{0,0}+m^{-s/2}\ket{1,1}}{\sqrt{1+m^{-s}}}.$
Their coefficients in the common paired basis are $a_k$ and $a_{h(k)}/\sqrt{1+m^{-s}}$. For $k\le m$ the squared difference summed over these indices is $O(m^{-2s})$. For $k>m$ one has $k/(1+1/m)\le h(k)\le k$ by counting the two lists. The relative coefficient error is $O_s(m^{-1})$, so the remaining squared distance is $O_s(m^{-2}\sum_{k>m}k^{-s})=O_s(m^{-s-1})$. Hence the return loss, a squared projection error, is at most $C_s m^{-s-1}$ for some constant $C_s$.
Levels $1$ and $m+1$ in the input enumeration map to the same first output vector with orthogonal labels. The preceding two-input argument therefore applies at $t=Eb/\log(m+1)$. Taking $m=\lceil(C_s/\ep)^{1/(s+1)}\rceil$ gives the lower constant $\sqrt{(s+1)bE}=\sqrt{(\beta+b)E}$.
