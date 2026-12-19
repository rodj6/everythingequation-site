Theorem B.1 restates the nine master binary-section estimates of Alpöge, Anonymous and Claude directly in the measured integral-image notation used throughout the paper.

Here are the estimates used in Section 14, in the conventions of [2, Defs. 2.18–2.25, Thm. 8.16]. For finite unary flags $y,z$ let $\bar y$ be the score mean, $y^\circ$ its centering and $\|y\|$ its root second moment. Let $\beta_p(y)=j_p(y^\circ)$. In the metric of Definition 2.2,

$b_p(y,n)=\lim_{t\to\infty}
 \frac{\operatorname{dist}(o_p,\beta_p(ty))^2-
       \operatorname{dist}(n,\beta_p(ty))^2}{2t},\quad
 B_u(y,z)=\sum_{p\mid u}(\log p)b_p(y,\beta_p(v_p(u)z)).$

Use $D_\nu(y)=D(y)-\sum_{p\in\nu}\log p\,b_p(y,n_p)$. For the Laurent row $t_x=(x^j)_{-R\le j\le R}$, $Z_R=\prod z(j)$, the correction $\Psi_{R',R}(y,z;x)$ sums over $-R'<i\le R'$ the quantities $\chi(t_x,Z_R\cap t_x^{-1}y(i))-\mu(y(i))\bar z\log|x|$, where $\chi$ is the signed expression of Section 10. Let $E=(g_v,z_v,R_v)_{v<k}$ be a bounded integral configuration as in Section 14, $m=\sum R_v,\ u_v(P)=(g_vP)_1$, $h(P)=\log\max(|P_1|,|P_2|)$. Off-node means nonzero with all $u_v(P)\ne0$. $E(P)(a)$ evaluates $P_{e(a)}$ with $e(a)=\max(0,m-\lceil a\rceil+1)$; elsewhere use the zero filtration. A match reduces all flags and matrices and must have distinct node directions. Set $U_C=\sum D(z_v)+Cm^2\log(2H_0m)$; use the totalized real logarithm at zero.

For extended evaluation let $P_{b,q}$ span all degree-$(q-b)$ monomial multiples of $P_b$, zero if $b=0$. Put $b=\min(e(a),2m+1),\ Q_E=\prod l_{v,0}^{2R_v}$, $H_a(n)=\{f\text{ of length }n:Q_E f\in P_{b,n+2m}\}$, with $H_a(0)=0$. $E^h(P)(a)$ joins evaluations of all $H_a(n)$. If $T_lH_a$ joins their first $l$ coefficients (pad by zero) and $r_a=\sup_n(\mu H_a(n+1)-\mu H_a(n))$, define

${\cal J}_E(z,R)=\int\left[
 \mu(T_{2R}H_a\cap\textstyle\prod_{0\le j<2R}z(R-j))
     -Rr_a-\mathbf1_{a<0}\bar z\right]da .$

Division by an off-node linear form proves saturation; evaluation stabilizes for nonzero $P$ by length $b$. On the negative tail the product mass is $R+\bar z$, so the integral is finite. Write ${\cal L}(e)=\sup_{T\ {\rm finite}}\sum_{p\in T}e_p\log p$.

Theorem B.1 (Master estimates, AAC in measured notation)

For the system and every admissible degree, all the following hold with $C=2000$.

(1) For every admissible path $x$, mesh $\delta>0$, offset $\theta\in\R$ and $a\ge0$, round the argument of $F_x$ to $\theta+\delta\lceil(t-\theta)/\delta\rceil$ on $-a<t\le a$, using full below and zero above. The resulting finite generated $y$ satisfies $D(y)\le C(\|F_x\|+\delta)$.

(2) For finite generated flags on the grid of mesh $\delta$, full through $-R$, zero above $R,\ 0<\delta\le R$,

$D(y\boxtimes z)+\sum_p\log p\,\epsilon_p(y,z)
 \le D(y)+D(z)+CR\log(2R/\delta).$

(3) For $B$ disjoint blocks $I_i$, a renaming $g$, a map $c$ from primes to the $B$ labels and value-zero local origins, suppose $(ghg^{-1})n_p=n_p$ for $p\in\nu,\ h\in G[I_{c(p)}]$, and each assigned block has $\sum_{p\in\nu:c(p)=i}\operatorname{dist}(n_p,o_p)
\log p\le a$. For a finite generated integer flag of radius $R$, $-D_\nu(y)\le5B^{3/4}a\|y^\circ\|+CB^{3/2}R\log(2+RBa)$.

(4) For every primitive off-node $P$, $D(E(P))\le U_C+m^2h(P)$.

(5) Suppose all radii equal $R$, $P$ primitive off-node and no $p\in\nu$ divides any $u_v(P)$. Set $y=E(P)$, $B_v=B_{u_v(P)}(y,z_v),\ q_v=(h(P)-\log|u_v(P)|)_+$, $W=Ck^3R^2\log(2H_0)+C(kR)^2\log(2kR)$, $T=h(P)\|y^\circ\|^2-\sum_vD_\nu(z_v)-W$. Then

$T-4kR^2\sum q_v\le\sum B_v-D_\nu(y),\qquad
 B_v\le h(P)\|z_v^\circ\|\,\|y^\circ\|+W .$

If $g_{v_0}=I,\ |P_1|<|P_2|$, omit $q_{v_0}$ on the left and add $\Psi_{kR,R}(y,z_{v_0};P_2/P_1)$ on the right of the first inequality, still keeping every $B_v$.

(6) Some $e_p\ge0,\ {\cal L}(e)\le2mU_C$, works for every prime and every match $E'$. For independently chosen nonzero $P\in\Q^2$, $P'\in\overline{\F}_p^2\setminus\{0\}$, $\|E'^h(P')\|^2=\|E^h(P)\|^2+2e_p$ with uncentred norms. For integral $P$ with off-node reduction, $\operatorname{dist}(\rho_p E(P),E'(\bar P))^2\le4me_p$.

(7) For every primitive $P$ put $N_C=C(m+1)^2[\sum D(z_v)+(m+1)^2(\log(2H_0(m+1))+h(P))]$. The finite generated extended evaluation has $D(E^h(P))\le N_C$; some $e_p\ge0,\ {\cal L}(e)\le N_C$, now allowed to depend on $P$, gives $\operatorname{dist}(\rho_pE^h(P),E'^h(\bar P))^2
\le4me_p$ on every match.

(8) If $(0,1)$ is off-node, one $\eta_p\ge0,\ {\cal L}(\eta)\le
U_C$, works for every nonzero integer $u$ with $(u,1)$ off-node, prime $p$, and finite generated integer flag $z'$ of radius $R'$:

$v_p(u)({\cal J}_E(z',R')-\bar z'\textstyle\sum\bar z_v)-2R'\eta_p
 \le b_p(E(u,1),\beta_p(v_p(u)z')) .$

(9) For $1\le a\le b,\ c=a+b,\ (a,b)=1$, take four rational invertible charts with first rows $(1,0),(-1,1),(0,1),(c,-a)$; their finite generated flags have integer radii $R_0,R_0,R_0,R_1$, $R_0,R_1\ge1$. For $p\in\nu$ require $p\nmid abc(a+c)$. With $m=3R_0+R_1,\ y=E(1,-1)$,

$\begin{aligned}-D_\nu(z_3)+B_a(z_3,z_0)+B_b(z_3,z_1)+B_c(z_3,z_2)
  &+\Psi_{R_1,R_0}(z_3,z_0;c/a)\\
 {}\le(\log c)\|z_3^\circ\|\,\|y^\circ\|+9R_1^2\log c
  &+\sum_{v=0}^2D_\nu(z_v)-D_\nu(y)+Cm^3\log(2m).\end{aligned}$

The sufficient numerical thresholds in the imported theorem are $(3+4\sqrt3)\pi$ and $16\cdot90+416=1856$. On the spectral choice the step bound halves the original rounding integral, giving $\frac12(3+4\sqrt3)\pi(\|F_x\|+\delta)$ in (1); Proposition 14.1 removes the mesh logarithm in (2). The use of only certain projections on one proof branch does not delete the other clauses from the theorem.
