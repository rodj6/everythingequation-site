Trace-codifferent duality and uniform wild clearing yield an all-dimensional intrinsic equivalence with effective motion, a direct marked Belyi curve-stratum proof from effective rational abc alone, exact constant-one rational abc, conductor-order quadratic abc refinements and deep ideal class digit penalties.

Let $Z/k$ be smooth projective geometrically integral of dimension $s>0$, $S$ a reduced simple normal crossings divisor, and $\pi:Y\to Z$ projective dominant generically finite of degree $l$, with $Y$ smooth geometrically integral. Fix a line subbundle $M\subset\pi^*\bigwedge^r\Omega^1_Z(\log S)$, $1\le r\le s$. Write $d_F=[F:\Q],\ m_v=[F_v:\Q_{v_0}]/d_F,\ w_v=\log Nv/d_F$, $e_v=\operatorname{ord}_v p$, and $T_F=\sum(e_v-1)w_v\le
D_F=\log|\operatorname{disc}F|/d_F$. Use ordinary complex modulus.

Theorem 17.1 (Exterior estimate, with a closed-lift refinement)

For a fixed bound on $d_F$ and rational $\epsilon>0$ there are a computable dense open, fixed prime omissions and a constant, such that for all $F\supset k$ in the bound and $x\in Z(F)$ there,

$l^{-1}\sum_{j=1}^l h_M(y_j)\le T_F+
  \sum_{v\ {\rm retained}}(1-\bar b_v)w_v+\epsilon(1+h(x))+C .$(X)

Here $y_j$ run over the geometric sheets. In a log coframe on a chart containing the reduction let $A_v$ index the axes actually visited and $q_{j,I}$ be the coordinates of a line generator. Measure orders in the original $F_v$-uniformizer, also upstairs:

$b_{uj}=\min\{1,\ \min_{I\cap A_v\ne\varnothing}\operatorname{ord}_v q_{j,I}
                      -\min_I\operatorname{ord}_v q_{j,I}\},\qquad
 \bar b_v=l^{-1}\sum_j b_{uj}.$

The empty minimum is infinite. At a nonvisit the saving is one; the sheet average does not depend on the prolongation.

Proof

Use one tangent basis for all chart arguments, including transverse units, with infinite log entries bounded by $e^{\epsilon(1+h(x))/r}$. At each $v$ local cyclicity of the polar direction suffices, even if a different polar vector is allowed at each place. The stronger arithmetic assertion supplies one rational vector at each $p$. In an alternating minor at most one polar column survives. With all unit arguments it saves at least one local uniformizer by strict smallness. A visiting normal may instead cost $p$, but its coefficient has norm at most $Q_u p^{-b_{uj}/e_v}$, with $Q_u=\max_I|q_{j,I}|_u$. Thus every basis evaluation is at most $Q_u p^{1-b_{uj}/e_v}$. Modulo any positive fractional order $\le1$, this saving tests membership of the primitive vector in the image of the ordinary exterior lattice; it respects log chart changes. At infinity the multiplier is at most $r!\binom sr e^{\epsilon(1+h(x))}$. Choose one nonzero evaluation for each generator. Multiplying coframe coefficients by powers of the chart pivots extends them to generating lists of $M^{-1}\otimes\pi^*\mathcal O(N)$, since $M$ is a subbundle. The height comparison after subtracting $Nh(x)$ gives $-\sum m_u\log Q_u\ge h_M(y_j)-O_{\rm eff}(1)$. The product formula and averaging give (X). Fixed bad primes cost at most a fixed log sum. For the cover squaring the first coordinate on the two-dimensional torus, the primitive line $(z,1)$ upstairs at a simple visit to the first axis alone has $b_{uj}=1/2$, not zero.

On a closed lift $y$ in $L=F(y)$, write $a_u=\min_I
\operatorname{ord}_u q_I$, $b_u=b_{uj}$ (zero at omitted primes), and put $J_q=\prod_{u<\infty}\mathfrak p_u^{a_u-e(u/v)(e_v-b_u)}$. For an ideal $I$ and positive weights $M_u$ at infinity define

${\cal B}_L(I,M)=\min_{0\ne z\in I}\left\{
 \frac{\log N((z)I^{-1})}{d_L}+\max_{u\mid\infty}\log(M_u|z|_u)
              -\sum_{u\mid\infty}m_u\log(M_u|z|_u)\right\}\ge0 .$

The norm identity reduces this minimum to a shortest-vector problem in compact boxes, so it is attained. The evaluation belongs to $J_q$; its infinite weights are $M_u=1/Q_u$. The same computation proves (X) with left side $h_M(y)+{\cal B}_L(J_q,M)$ and $\bar b_v=\sum_{u\mid v}[L_u:F_v]b_u/[L:F]$. Multiplying the generator by a scalar changes the ideal and weights inversely. No discriminant of $L$ is charged. Dropping the nonnegative remainder and averaging recovers [5, Thm. 30.3].

Retaining the simultaneous rational exterior image of the full allowed lattice $\Gamma$ of (14), rather than its placewise ideal saturation, yields exact prime-layer indices and two distinct closed-lift inequalities (handling nondecomposable exterior forms as well as decomposable ones).

Proposition 17.2 (Exact rational exterior image and discriminant–index bound)

Let $L\subset\Gamma\subset W$ be as in (14) of rational rank $s=\dim_\Q W>0$, with active prime lifts $\bar t_p\in L/pL$ of $\theta_p$, and let $\psi\colon\bigwedge^r_\Q W\to V$ ($1\le r\le s$) be any $\Q$-linear map. Set $B=\psi(\bigwedge^r_\Z L)$ and $B^+=\psi(\bigwedge^r_\Z\Gamma)$ using integral exterior powers.

(1) The quotient $B^+/B$ is killed by $\prod_{p\text{ active}}p$, and

$\begin{aligned}
 \log[B^+:B]&=\sum_{p\text{ active}}\delta_p\log p,\\
 \delta_p&=\dim_{\F_p}\bar\psi\Bigl(\bar t_p\wedge\bigwedge\nolimits^{r-1}(L/pL)\Bigr)
  \le\min\Bigl\{\rank B,\tbinom{s-1}{r-1}\Bigr\},
\end{aligned}$(15)

where $\bar\psi$ reduces into $B/pB$ (not into an ambient free target lattice). If a basis of $\Gamma$ has norm at most $T$ in a Euclidean norm on $W_\R$, then $\log\covol B\le\sum_p\delta_p\log p+r(\rank B)\log T$ in the induced quotient norm.

(2) In the setting of Theorem 17.1, let $y$ be a closed lift over $K=F(y)$ of degree $d=[K:\Q]$, let $q$ generate its exterior line, and use the simultaneous rational stratum tangent image $W$ for all coframe arguments (including graph equations and coefficient-field generators, removing finite bounded-relation loci on a generic coframe). Define $\psi=\psi_q\colon\bigwedge^r_\Q W\to K$ by evaluating $q$, put $a_u=\min_I\operatorname{ord}_u q_I$ and $I_0=\prod_{u<\infty}\mathfrak p_u^{a_u}$, and for each retained $u\mid v\mid p$ let $\theta_v$ be the downstairs Euler vector in the $F_v$-log coframe (extended to $K_u$ even if $K_u/F_v$ is wild), setting

$c_u=\min\bigl\{e(u/p),\,\min_J\operatorname{ord}_u(\iota_{\theta_v}q)_J-a_u\bigr\},
 \qquad I_*=\prod_{u<\infty}\mathfrak p_u^{a_u-e(u/p)+c_u},$

with $c_u=e(u/p)$ at omitted primes. Writing $\mathcal B_{B^+}(I_*,1/Q)$ for the balance minimum restricted to $0\ne z\in B^+$, one has on the resulting effective open (for choices made at tolerance $\epsilon>0$)

$h_M(y)+\mathcal B_{B^+}(I_*,1/Q)
 \ \le\ \frac1d\sum_{u<\infty}\bigl(e(u/p)-c_u\bigr)\log Nu
       +\epsilon(1+h(x))+O_{\rm eff}(1).$(16)

(3) Separately, whenever $\rank_\Z B=d$, one also has

$h_M(y)+\frac{\log|\operatorname{disc}K|}{2d}+\frac{\log[I_0:B]}{d}
 \ \le\ \frac1d\sum_p\delta_p\log p+\epsilon(1+h(x))+O_{\rm eff}(1).$(17)

Proof

For (1), at an active prime $p$, extend a lift $t_p\in L$ to a $\Z_p$-basis of $L_p$; then $\Gamma_p$ replaces only $t_p$ by $t_p/p$. In the induced exterior basis, precisely the wedges containing $t_p$ acquire a denominator $1/p$, so multiplication by $p$ identifies $B_p^+/B_p$ with $\bar\psi(\bar t_p\wedge\bigwedge^{r-1}(L/pL))\subset B/pB$. At inactive primes $B_p^+=B_p$, so CRT proves (15). (Reducing into an ambient lattice fails already for $L=\Z,\Gamma=p^{-1}\Z,\psi(x)=px$, where $[B^+:B]=p$ despite $\psi\equiv 0\bmod p$; and the identity map attains the binomial bound $\binom{s-1}{r-1}$.) Picking $\rank B$ independent evaluated basis wedges of $\Gamma$ and applying Hadamard gives the covolume bound.

For (2), differentiation of the graph equations and algebraic independence of the generic coframe ensure that the projected rows span the tangent over $F$, so $B\ne 0$. Integral rows give $B\subset I_0$. Over $F_v$, write each moving row as an integral vector plus a $\Z_p$-multiple of $\theta_v/p$; alternation kills any pair of polar rows, and the single surviving polar row contracts $q$ into $\iota_{\theta_v}q$, proving $B^+\subset I_*$ (independently of the lift of $\theta_v\bmod p$). Because unit slots have Euler reading in $\mathfrak m_v$, one has $c_u/e(u/v)\ge b_{uj}$ at every retained place; for decomposable $q$, extending an integral basis of its saturated plane to an ambient basis identifies $e(u/p)-c_u$ with the saturated-plane length of [8, §11], without requiring decomposability here. Selecting a small primitive basis of $\Gamma$ via Proposition 15.2 gives a nonzero evaluated wedge $z\in B^+$ with archimedean bound $Q_u$ times a fixed constant and $e^{\epsilon(1+h(x))}$; applying the norm identity and height comparison of Theorem 17.1 gives (16).

For (3), when $\rank_\Z B=d$, select $d$ independent evaluated basis wedges of $\Gamma$. Separating real and imaginary coordinates, the weighted Minkowski covolume of $B^+$ inside $K_\R$ equals

$2^{-r_2(K)}\sqrt{|\operatorname{disc}K|}\,N(I_0)\,[I_0:B]\,
 \exp\!\Bigl(-\sum_p\delta_p\log p\Bigr)
 \prod_{u\mid\infty}Q_u^{-[K_u:\R]}.$

Applying Hadamard together with the generated-height comparison $d^{-1}\log N(I_0)-\sum_{u\mid\infty}m_u\log Q_u\ge h_M(y)-O_{\rm eff}(1)$ yields (17). (The two inequalities (16) and (17) are separate; when $\rank_\Z B<d$ only (16) and the covolume bound of (1) apply.)

Locally, (16) can strictly sharpen (X) on a Zariski-dense set: on $(\mathbb P^1)^2$ with toric boundary and the trivial line generated by $d\log X-d\log Y$, at rational points $(p,cp)$ with integer $c\in\{1,\dots,p-1\}$ (excluding multiples of $p$ such as $c=p$, where the $p$-adic orders are $(1,2)$ and $d\log X-d\log Y$ evaluates to $-1\pmod p$), the two unit order digits at $p$ cancel, dropping the contracted price $e(u/p)-c_u$ at $p$ to zero against the visiting price $\log p$ (the set $\{(p,cp):c\in\{1,\dots,p-1\}\}$ with integer $c$ remains Zariski dense by the growing number of distinct second coordinates as $p$ varies). Dropping the extra nonnegative terms recovers (X) and preserves Section 19 (a uniform numerical improvement to (29) would require an unavoidable aggregate saving on the moduli lines rather than a local cancellation alone).

17.1 Trace-codifferent duality, wild clearing, and a one-dimensional bypass

Fix $G\ge1$, a number field $F$ of degree $d_F\le G$, and $y=(y_1,\dots,y_m)\in(F^\times)^m$ ($1\le m\le G$). Let $\mathcal I_G(y)$ be the finite set of $P\in\Z[X_1,\dots,X_m]$ of degree $\le G$ and coefficient $\ell^1$-norm $\le 2^G$ vanishing at $y$, and put $V_G(y):=\{z\in F^m:\sum_l z_l y_l\partial_l P(y)=0\ \forall P\in\mathcal I_G(y)\}$, $\Omega^1_G(y):=V_G(y)^\vee$ ($s=\dim_F V_G(y)$, coordinate images $\omega_l$ representing $d\log y_l$). At each finite $v\mid p$ ($\mathfrak m_v=\pi_v O_v$), define

$\Lambda_{G,v}^{(0)}(y):=V_G(y)_v\cap O_v^m,\qquad
 \Lambda_{G,v}^{(1)}(y):=V_G(y)_v\cap
  \prod_{l=1}^m\bigl(p^{-1}\pi_v^{\mathbf 1_{|y_l|_v=1}}O_v\bigr),$

and dual lattices $\mathcal L_v(y):=\sum_l O_v\omega_l$, $\mathcal U_v(y):=\sum_{|y_l|_v=1}O_v\omega_l$ in $\Omega^1_G(y)_v$. At $v\mid\infty$, use $\|z\|_{v,\infty}:=\max_l|z_l|_v$ and its quotient $\ell^1$-dual $\|\xi\|_{v,*}^{\log}:=\sup_{\|z\|_{v,\infty}\le1}|\xi(z)|_v$. Over the DVR $O_v$, elementary divisors show that an $F$-basis $w=(w_1,\dots,w_s)^t$ satisfies the placewise rank-one pole condition $(4_{\rm loc})$ at $v$ (some $\rho^{(v)}\in p^{-1}O_v^s$ and $c_{v,l}\in O_v$, in $\mathfrak m_v$ at $|y_l|_v=1$, with $(d\log y_l)(w_a)-c_{v,l}\rho_a^{(v)}\in O_v$) iff $W_v=\bigoplus_a O_v w_a\subseteq\Lambda_{G,v}^{(1)}(y)$ with $W_v/(W_v\cap\Lambda_{G,v}^{(0)}(y))$ cyclic. As used in the proof of Theorem 17.1, $(4_{\rm loc})$ suffices without loss for (X) and (J), even when a single rational $\rho^{(p)}$ fails across split places (Proposition E.8).

Theorem 17.3 (Trace-codifferent duality and uniform wild clearing)

Assume $s=\dim_F V_G(y)\ge1$ with $d_F=[F:\Q]\le G$. (i) At every finite $v\mid p$, the $O_v$-duals in $\Omega^1_G(y)_v$ are $(\Lambda_{G,v}^{(0)}(y))^\vee=\mathcal L_v(y)$ and $(\Lambda_{G,v}^{(1)}(y))^\vee=p\,\mathcal L_v(y)+\pi_v^{e_v-1}\mathcal U_v(y)$. At every tame place ($p\nmid e_v$, automatic for $p>d_F$), $\mathfrak D_{F_v/\Q_p}^{-1}=\pi_v^{-(e_v-1)}O_v$ cancels $\pi_v^{e_v-1}$ identically: $\mathfrak D_{F_v/\Q_p}^{-1}(\Lambda_{G,v}^{(1)}(y))^\vee
=\mathcal U_v(y)+\mathfrak m_v\mathcal L_v(y)$. (ii) Let $\overline{\mathcal M}=\bigl((\mathcal M_v)_{v<\infty},
(\|\cdot\|_{v,\infty})_{v\mid\infty}\bigr)$ be any adelic vector bundle on $V_G(y)$ with $\Lambda_{G,v}^{(0)}(y)\subseteq\mathcal M_v
\subseteq\Lambda_{G,v}^{(1)}(y)$ and $\mathcal M_v/\Lambda_{G,v}^{(0)}(y)$ cyclic over $O_v$ (equal to $\Lambda_{G,v}^{(0)}(y)$ cofinitely often), and let $\overline{\Omega}_{\mathcal M}^\sharp$ be its codifferent-twisted dual with $(\Omega_{\mathcal M}^\sharp)_v:=\mathfrak D_{F_v/\Q_p}^{-1}\mathcal M_v^\vee$ and $\|\cdot\|_{v,*}^{\log}$. On $L_{\mathcal M}:=V_G(y)\cap\bigcap_{v<\infty}\mathcal M_v$ and $L_{\mathcal M}^\sharp:=\Omega^1_G(y)\cap\bigcap_{v<\infty}(\Omega_{\mathcal M}^\sharp)_v$, the successive $F$-minima obey, with zero dependence on $|\operatorname{disc}F|$,

$\lambda_s^F(\overline{\mathcal M})\cdot
 \lambda_1^F(\overline{\Omega}_{\mathcal M}^\sharp)
 \ \le\ s^{3/2}d_F.$(18)

Hence $\lambda_1^F(\overline{\Omega}_{\mathcal M}^\sharp)\ge s^{3/2}d_F e^{-\Lambda}$ produces an $F$-basis of $V_G(y)$ in $L_{\mathcal M}$ obeying relation annihilation, archimedean bound $e^\Lambda$, and $(4_{\rm loc})$. (iii) Writing $\mathfrak D_{F_v/\Q_p}=\pi_v^{\delta_v}O_v$, one has $0\le\delta_v-(e_v-1)\le e_v v_p(e_v)$, so the single $F$-independent integer $W_G:=\operatorname{lcm}(1,\dots,G)<e^{1.04 G}$ obeys $v(W_G)\ge\delta_v-(e_v-1)$ at every finite $v$ (tame and wild). Thus $W_G(\Omega_{\mathcal M}^\sharp)_v\subseteq\pi_v^{-(e_v-1)}\mathcal M_v^\vee$ for every admissible cyclic-pole bundle $\overline{\mathcal M}$; whenever $\mathcal M_v=\Lambda_{G,v}^{(1)}(y)$, always an admissible choice in rank $s=1$, though rank $1$ does not force $\mathcal M_v=\Lambda_{G,v}^{(1)}(y)$, this gives $W_G(\Omega_{\mathcal M}^\sharp)_v\subseteq\mathcal U_v(y)+\mathfrak m_v\mathcal L_v(y)$ at every finite place, tame and wild.

Proof

For (i), let $E\subset F_v^m$ be any full-rank $O_v$-lattice and $V=V_G(y)_v$. Since $E/(V\cap E)\hookrightarrow F_v^m/V$ is free over the PID $O_v$, $0\to V\cap E\to E\to E/(V\cap E)\to0$ splits, dualizing to $0\to V^\perp\cap E^\vee\to E^\vee\to(V\cap E)^\vee\to0$. Setting $E=O_v^m$ gives $(\Lambda_{G,v}^{(0)})^\vee=\mathcal L_v$; setting $E=\prod_l(p^{-1}\pi_v^{\mathbf 1_{|y_l|_v=1}}O_v)$ with $p\pi_v^{-1}=\pi_v^{e_v-1}$ gives $(\Lambda_{G,v}^{(1)})^\vee=p\mathcal L_v+\pi_v^{e_v-1}\mathcal U_v$, and multiplying by $\pi_v^{-(e_v-1)}$ at tame places yields (i).

For (ii), $L_{\mathcal M}$ is a rank-$N$ $\Z$-lattice in $V_\R:=V_G(y)\otimes_\Q\R\cong\prod_{v\mid\infty}V_G(y)_v$ ($N=sd_F$). Under the trace pairing $\operatorname{Tr}_{F/\Q}(\xi(z))$, localizing via $\operatorname{Tr}_{F/\Q}=\sum_{v\mid p}\operatorname{Tr}_{F_v/\Q_p}$ identifies the $\Z$-dual $L_{\mathcal M}^*$ with $L_{\mathcal M}^\sharp$ across tame and wild places alike. At each $v\mid\infty$, let $E_v=\{z:\|z\|_{v,2}\le1\}\subseteq B_v=\{z:\|z\|_{v,\infty}\le1\}$ be the unique maximum-volume inscribed ellipsoid [14] ($U(1)$-invariant, hence $\mathbb C$-Hermitian, at complex $v$). Equip $V_\R$ with $\langle z,w\rangle_{\mathcal H}:=\sum_{v\text{ real}}\langle z^{(v)},w^{(v)}\rangle_{v,2}
+\sum_{v\text{ complex}}2\operatorname{Re}\langle z^{(v)},w^{(v)}\rangle_{v,2}$; since the trace pairing has the matching weight $2\operatorname{Re}$ at complex places, Riesz representation gives $\|\xi\|_{\mathcal H^*}^2=\sum_{v\mid\infty}[F_v:\R]\|\xi^{(v)}\|_{v,2^*}^2$. John's theorem gives $E_v\subseteq B_v\subseteq\sqrt{[F_v:\R]s}\,E_v$, so $\max_{v\mid\infty}\|z^{(v)}\|_{v,\infty}\le\|z\|_{\mathcal H}$ (yielding $\lambda_s^F(\overline{\mathcal M})\le\lambda_N^\Z(L_{\mathcal M},\|\cdot\|_{\mathcal H})$ by extracting an $F$-basis from $N$ $\Q$-independent shortest vectors) and dualizing cancels $\sqrt{[F_v:\R]}$ identically: $\|\xi^{(v)}\|_{v,*}^{\log}\le\sqrt{[F_v:\R]s}\,\|\xi^{(v)}\|_{v,2^*}
\le\sqrt s\,\|\xi\|_{\mathcal H^*}$, so $\lambda_1^F(\overline{\Omega}_{\mathcal M}^\sharp)\le\sqrt s\,
\lambda_1^\Z(L_{\mathcal M}^\sharp,\|\cdot\|_{\mathcal H^*})$. Banaszczyk's transference theorem [13, Thm. 2.1] gives $\lambda_N^\Z\lambda_1^\Z\le N=sd_F$, proving (18). Every $F$-basis in $L_{\mathcal M}$ satisfies $(4_{\rm loc})$ since $W_v/(W_v\cap\Lambda_{G,v}^{(0)})\hookrightarrow\mathcal M_v/\Lambda_{G,v}^{(0)}$ is cyclic.

For (iii), over the maximal unramified subextension $K_0\subseteq F_v$ we have $O_v=O_{K_0}[\pi_v]$ with Eisenstein minimal polynomial $f(X)=X^{e_v}+\sum_{j=0}^{e_v-1}a_j X^j$ ($v(a_j)\ge e_v$). The terms $t_j=ja_j\pi_v^{j-1}$ ($1\le j\le e_v$, $a_{e_v}=1$) have distinct valuations mod $e_v$, so Dedekind's theorem [15, Ch. III, §6] gives $e_v-1\le\delta_v=\min_j v(t_j)\le v(t_{e_v})=e_v v_p(e_v)+e_v-1$. Since $p^{v_p(e_v)}\le e_v\le G$, $v(W_G)\ge\delta_v-(e_v-1)$, and Rosser–Schoenfeld [16, Thm. 12] gives $\log W_G=\psi(G)<1.03883G<1.04G$. Writing $(\Omega_{\mathcal M}^\sharp)_v=\pi_v^{-(\delta_v-e_v+1)}
(\pi_v^{-(e_v-1)}\mathcal M_v^\vee)$ completes (iii).

Theorem 17.3 lifts the noncontraction principle of [1] to finite height without ultrafilters and explains why $T_F$ enters (X) once rather than $s$ times: local codifferent cancellation removes $\pi_v^{e_v-1}$ before dualization, leaving zero $|\operatorname{disc}F|$ factor in (18).

Whereas Theorem 17.3 is an upper transference bound for $O_F$-lattices and $F$-minima (losing the common rational pole direction across split places), the exact trace dual of the simultaneous rational lattice $\Gamma$ of (14) gives a two-sided discriminant-free criterion over $\Q$ and yields an intrinsic geometric reformulation of (Q1) in all dimensions.

Theorem 17.4 (Simultaneous trace-annihilator duality and intrinsic geometric equivalence)

(1) (Exact simultaneous trace dual and two-sided transference.) Let $W\subset F^m$ be a $\Q$-subspace of dimension $r>0$, $L=W\cap O_F^m$, and $\Gamma=L+\sum_{p\text{ active}}\Z t_p/p$ as in (14) (requiring no $F$-module structure on $W$). Under the trace pairing $\operatorname{res}_W(\xi)(w)=\operatorname{Tr}_{F/\Q}\sum_{l=1}^m\xi_l w_l$, the exact $\Z$-dual lattice $\Gamma^*\subset W^\vee$ is

$\Gamma^*=\Bigl\{\operatorname{res}_W(\xi) : \xi\in(\mathfrak D_F^{-1})^m,\;
  \operatorname{Tr}_{F/\Q}\sum_{l=1}^m\xi_l t_{p,l}\equiv 0\pmod p
  \text{ at every active }p\Bigr\}.$(19)

For any symmetric norm ball on $W_\R$ equipped with its true polar norm on $W_\R^*$, the successive $\Q$-minima satisfy the two-sided discriminant-free inequality

$1\ \le\ \lambda_r^{\Q}(\Gamma)\,\lambda_1(\Gamma^*)\ \le\ r^{3/2}.$(20)

(2) (Intrinsic geometric log cotangent noncontraction.) Let $(Y,D)/\Q$ be a smooth projective strict normal crossings pair equipped with a fixed smooth proper spread with relative strict boundary outside a finite set of primes and fixed compact metric presentations elsewhere, and let $H=1+h_A$ be a fixed positive ample height. For $x\in(Y\setminus D)(\Q)$, let $L_x$ be its integral log tangent lattice (from the model at good primes and fixed bounded model metrics at the finitely many omitted primes). At each good prime $p$, let $\vartheta_p\in L_x/pL_x$ assign $\operatorname{ord}_p t_i\bmod p$ to $d\log t_i$ for visited boundary parameters $t_i$ and $0$ to transverse coordinate differentials; this vector is chart-independent, agrees with (13) on every log monomial, and defines the intrinsic allowed lattice $E_x:=L_x+\sum_{p\text{ good}}\Z\tilde\vartheta_p/p$ with trace annihilator $E_x^*\subset L_x^\vee$ killing every $\vartheta_p\bmod p$. The construction is functorial at common good primes. It is functorial on the full lattices for morphisms whose differentials also preserve the chosen lattices at the exceptional primes. Then the effective noncontraction scheme

$\lambda_1(E_x^*)\ \ge\ \exp\bigl(-\epsilon H(x)-C_\epsilon\bigr)$(21)

holding on one computable dense open of $(Y\setminus D)(\Q)$ for each rational $\epsilon>0$, across all smooth projective rationally defined strict normal crossings pairs $(Y,D)/\Q$, is effectively equivalent to (Q1) in all dimensions.

(3) (Activity of all nonzero retained digits on resolved strata.) In the bounded-degree lift of Section 15.2, taking $W$ to be the actual simultaneous $\Q$-image of the resolved stratum tangent in all ordered log slots (choosing the tolerance before stratifying), every nonzero retained slot Euler vector $\theta_p$ is active for $W$ in (14).

Proof

For (1), because $L=W\cap O_F^m$ is saturated in $O_F^m$, every $\Z$-linear functional on $L$ extends to $O_F^m$, whose trace dual is $(\mathfrak D_F^{-1})^m$. By (14), extending integrality from $L$ to $\Gamma$ imposes precisely $\operatorname{Tr}_{F/\Q}\sum_l\xi_l t_{p,l}\equiv 0\pmod p$ at each active $p$ (independent of the lift $t_p$ and independent across primes by CRT, equivalently annihilating one line under the perfect pairing $O_F/p\times\mathfrak D_F^{-1}/p\mathfrak D_F^{-1}\to\F_p$), proving (19). For (20), any nonzero element of $\Gamma^*$ takes a nonzero integer value on at least one vector of any spanning list in $\Gamma$, proving the lower bound $1$; for the upper bound, choose John's inscribed ellipsoid $E\subset B\subset\sqrt r\,E$ [14] and apply Banaszczyk's transference theorem [13, Thm. 2.1] in $E$ and its polar. (Note that Theorem 17.3(iii) clears only the wild excess $\delta_v-(e_v-1)$ via $W_G$, for example, in $\Q_2(\sqrt 2)$ with $\pi=\sqrt 2$, $\mathfrak D=(\pi^3)$ and $W_2=2$, leaving $W_2\mathfrak D^{-1}=\pi^{-1}O$. If explicit equations require ordinary integral coordinates at wild places, one multiplies additionally by $\prod_{p\le G}p$ to clear the remaining exponent $e_v-1$, keeping the trace tests before clearing, which leaves (19)–(21) unchanged.)

For (2), on any good local log chart through the integral specialization of $x$, every regular unit $u$ satisfies $d\log u\in\sum_i O_p\,dt_i+\sum_j O_p\,dy_j$, whose pairing with $\vartheta_p$ vanishes modulo $p$ because each $dt_i=t_i\,d\log t_i$ carries the factor $t_i\equiv 0\bmod p$. Thus $\vartheta_p$ is chart-independent, matches (13) on log monomials, and pushes forward at every common good prime under morphisms of log models by the integral monomial pullback rule (giving functoriality on the full lattices whenever the differential also preserves the chosen lattices at the exceptional primes).

Assume effective (Q1). Apply Section 15.1 to the joint list of coframe arguments from a finite log chart cover of $(Y,D)$ (translating transverse coordinates to local units). On the common rational domain, the congruences (11) place the resulting tangent basis inside $E_x$ at every good prime; clearing the finitely many bounded model-comparison denominators at omitted primes by a single fixed integer, covering compact analytic point sets by finitely many compact chart subsets with bounded inverse frames (using the effective chart comparisons of Section 15.2), and applying the lower bound in (20) yield (21). (Because the active support has log sum $O(H)$, Proposition 15.2 also supplies a small simultaneous primitive basis of $E_x$.)

Conversely, assume (21) on all rationally defined SNC pairs. Given an integral affine chart $X/\Q$ as in Section 15, compactify its smooth coordinate-basis open and resolve the union of all triple divisors over $\Q$ to a smooth projective SNC pair $(Y,D)/\Q$ (a non-geometrically-integral component contributes rational points only on proper intersections of conjugates). On $(Y,D)$, all triple $d\log$ forms are regular log forms, integral outside a fixed finite set. Because unit arguments annihilate $\vartheta_p$ by (13), the small spanning rows of $E_x$ supplied by (20) and (21) are integral on all eligible columns even at visits; clearing fixed omitted denominators and bounding real entries by $e^{\delta H+C}$ via compactness and birational height comparison yields rows $U$ of archimedean size $\le e^{\delta H+C}$ integral on $L$. In a maximizing minor frame $C_B=I$, any primitive kernel generator $w\in L$ of a corank-one rational quotient pairs to a nonzero integer with some row of $U$, forcing $\|w\|_\infty\ge e^{-\delta H-C}/\dim Y$ and proving (Q1) simultaneously for all quotients via (10).

For (3), take a good trait below $v\mid p$ on a resolved unordered stratum of Section 15.2, and evaluate a lift of the base integral log tangent vector $\vartheta_p$ just defined. On a tame root chart, the inverse log differential divides each boundary value by its prime-to-$p$ root index; because the pulled log coframe is a basis, modulo $p$ the resulting functional agrees with the upstairs Euler functional (12) on every regular slot log form (retaining the nilpotent unit derivative as well as valuations) by (13). Descent along $pO_{L_u}\cap F_v=pO_v$ places the simultaneous tuple in $W\otimes\Q_p$ and integrally in $L\otimes\Z_p$ as a single base vector across all prolongations, proving that every nonzero retained slot digit is active for $W$.

Notice what supplies (21): the scalar-division geometry and trace duality (19)–(20) construct the canonical lattice $E_x$ and its annihilator $E_x^*$ without any short-vector assumption, while the uniform noncontraction estimate (21) itself is supplied by the cumulative arithmetic programme (either via the coupled tensor, polynomial-rank, and Witt-vanishing route of Sections 4–15, or via the switched-Jacobian and one-slot route of Section 16). Deriving (21) across all dimensions directly from the marked-period geometry of Section 21 without one of those nonlinear arithmetic inputs remains open. On every rational curve stratum, however, effective rational $abc$ alone suffices.

Corollary 17.5 (One-dimensional fixed-field bypass)

Fix $G\ge 3$, a number field $F$ of degree $d_F\le G$, and $y=(x,1-x,(x-1)/x)$ for $x\in F\setminus\{0,1\}$. The curve-defining equations $y_1+y_2-1=0$ and $y_1y_3-y_1+1=0$ (of complexity $\le 3\le G$) cut $F^3$ down to the one-dimensional tangent line $T_x(\mathbb P^1\setminus\{0,1,\infty\})=F\cdot x(x-1)\partial_x$. Assume $x$ satisfies no additional complexity-$\le G$ relation outside the ideal $\langle y_1+y_2-1,\,y_1y_3-y_1+1\rangle$ of the curve (equivalently, avoiding the finite computable exception set of points $x$ obeying a nonzero bounded-complexity univariate relation), so $s=\dim_F V_G(y)=1$. Selecting $\mathcal M_v:=\Lambda_{G,v}^{(1)}(y)$: (i) Unconditionally,

$\begin{gathered}
 \log\lambda_1^F(\overline{\Omega}_{\mathcal M}^\sharp(x))
  \ge N^{(1)}(x)-h(x)-\log(2W_{d_F}),\\
 \log\lambda_1^F(\overline{\mathcal M}(x))
  \le h(x)-N^{(1)}(x)+\log(2d_F W_{d_F}).
 \end{gathered}$

(ii) Combined with AAC's one-dimensional field $abc$ theorem from Section 14 [6, project 02, M37779.w701237], for every rational $\epsilon>0$ there is a computable threshold $C'(F,\epsilon)$ such that every $x\in F\setminus\{0,1\}$ outside that finite exception set with $h(x)\ge 2C'(F,\epsilon)/\epsilon$ admits $0\ne w\in L_{\mathcal M}(x)$ obeying $\max_{v\mid\infty}\|w\|_{v,\infty}\le\exp(\epsilon(1+h(x)))$, relation annihilation, and $(4_{\rm loc})$ (with automatic nondegeneracy on this curve off that finite computable exception set). This fixed-field route uses simultaneous vanishing and the one-dimensional field-$abc$ exit, completely bypassing the higher-dimensional frame-switching, rank-induction, radical-upgrade, and $\Q$-descent stages (M48078).

Proof

For $0\ne\xi=\beta\,dt\in L_{\mathcal M}^\sharp(y)$, Theorem 17.3(iii) puts $\tilde\xi=W_{d_F}\xi=\tilde\beta\,dt\in\mathcal U_v(y)+\mathfrak m_v\mathcal L_v(y)$ at every finite $v$. Checking the four regimes $v(x)=v(1-x)=0$, $v(x)>0$, $v(1-x)>0$, and $v(x)<0$ against $\omega_1=dt/x$, $\omega_2=-dt/(1-x)$, $\omega_3=dt/(x(x-1))$ yields $v(\tilde\beta)\ge 0,1-v(x),1-v(1-x),1-v(x)$. Weighting by $w_v$, summing over finite $v$, and applying the product formula to $\tilde\beta,x,1-x$ gives $\sum_{v\mid\infty}m_v\log|\tilde\beta|_v\ge N^{(1)}(x)-\sum_{v(x)<0}w_v(-v(x))-\sum_{v\mid\infty}m_v\log|x(1-x)|_v$. Substituting into $\|\tilde\xi\|_{v,*}^{\log}=|\tilde\beta|_v|x(1-x)|_v/\max(1,|x|_v,|1-x|_v)$ cancels $\log|x(1-x)|_v$, and $\max(1,|x|_v,|1-x|_v)\le 2\max(1,|x|_v)$ gives $\max_{v\mid\infty}\log\|\tilde\xi\|_{v,*}^{\log}\ge N^{(1)}(x)-h(x)-\log 2$. Subtracting $\log W_{d_F}$ and applying (18) at $s=1$ proves (i). For (ii), $N^{(1)}(x)\le h(1/x)+h(1/(1-x))+h(x)\le 3h(x)+\log 2$; setting $n=\lceil 6/\epsilon\rceil$ in Section 14's field $abc$ bound yields $\log\lambda_1^F(\overline{\mathcal M}(x))\le\frac\epsilon 2 h(x)+C'(F,\epsilon)$ with $C'(F,\epsilon)=\operatorname{tower}_2(9,2^{d_F+14}(n+2))(1+\log|\operatorname{disc}F|)+\log(2d_F W_{d_F})+\frac\epsilon 6\log 2$.

Combining (20) with Belyi's theorem upgrades this dimension-one bypass from a fixed number field on $\mathbb P^1\setminus\{0,1,\infty\}$ to every smooth projective curve pair $(Y,D)/\Q$ and to varying number fields lying over a one-dimensional rational base of conjugate configurations, using effective rational $abc$ as the sole Diophantine input.

Theorem 17.6 (Marked Belyi curve-stratum motion from rational $abc$)

Let $(Y,D)/\Q$ be a smooth projective curve with a reduced rationally defined boundary divisor $D$ ($\dim Y=1$). Then effective rational $abc$ alone implies effectively: (i) the intrinsic noncontraction estimate (21) on $(Y,D)/\Q$; (ii) the simultaneous primitive basis conclusion of Proposition 15.2 for $E_x$; and (iii) the induced one-rational-direction motion across all tame labelled covers over $(Y,D)$ (covering varying number fields over a fixed one-dimensional rational base of conjugate configurations).

Proof

Outside the finitely many omitted spread-out primes, let $n_p\ge 0$ be the total contact order of $x\in(Y\setminus D)(\Q)$ with $D$ at $p$ (at most one geometric branch is met). Set $N=\sum_{n_p>0}\log p$ and $N_E=\sum_{p\nmid n_p}\log p$. By duality of arithmetic line bundles, a generator of the rank-one integral log tangent lattice $L_x$ has log norm $h_{K_Y+D}(x)+O(1)$; dividing by the active primes $p\nmid n_p$ yields

$\log\lambda_1(E_x)=h_{K_Y+D}(x)-N_E+O(1),\qquad
 0\le N-N_E\le\sum_{p\le P}\log p+\frac1P\sum_{n_p>0}n_p\log p$(22)

for every cutoff $P\ge 1$ (since $p\mid n_p$ with $n_p>0$ forces $n_p\ge p$). Because $\sum n_p\log p\le O(H(x))$ by the divisor height bound, choosing $P$ large makes $N-N_E$ an arbitrarily small fraction of $H(x)$ up to an effective constant.

By Belyi's theorem [48] with a marked finite set (composing a nonconstant rational function on $Y$ with the polynomial part of Belyi's algorithm on its branch values and the image of $D$), there exists a computable Belyi morphism $f\colon Y\to\mathbb P^1$ defined over $\Q$, unramified outside $\{0,1,\infty\}$, with $D\subseteq D':=(f^{-1}\{0,1,\infty\})_{\rm red}$ (enumeration plus the algebraic ramification test certifies effectivity). Riemann–Hurwitz gives $K_Y+D'\sim f^*\mathcal O(1)$. After spreading out, any visit of $f(x)$ to $\{0,1,\infty\}$ not accounted for by $D$ contributes at most its contact multiplicity with the effective divisor $D'-D$, giving the effective fixed-model comparisons

$h_{K_Y+D}(x)=h(f(x))-h_{D'-D}(x)+O(1),\qquad
 N^{(1)}(f(x))\le N+h_{D'-D}(x)+O(1).$

Applying effective rational $abc$ to $f(x)$ with small tolerance (using $N^{(1)}(t)\le 3h(t)+\log 2$ and $h(f(x))=O(H(x))$), combining with (22), and applying (20) at $r=1$ proves (21) (and conversely (21) on $(\mathbb P^1,\{0,1,\infty\})$ yields rational $abc$ since $N_E\le N$). Finally, on any tame algebraic label cover over $(Y,D)$, Theorem 17.4(3) lifts the single active generator of $E_x$ simultaneously to all prolongations; wherever the projected rational tangent $W$ is nonzero it has rank one, and saturating its image only shortens the generator.

17.2 A line, an ideal, and a rational sublattice

For $x\ne0,1$ over $F$ use the triple $x,1-x,(x-1)/x$. The tangent $x(x-1)z\,\partial_x$ reads $z(x-1,x,1)$. Put $k_v=\max(0,-\operatorname{ord}_v x)$, let $\mathfrak c$ be the denominator ideal, $\mathfrak R$ the squarefree ideal of visits to $0,1,\infty$, and $\mathfrak T=\prod\mathfrak p_v^{e_v-1}$. Then the maximal placewise line is $I=\mathfrak c/(\mathfrak R\mathfrak T)$. At a nonvisit one needs order $1-e_v$; at a visit one needs $k_v-e_v$. The unit slot has coefficient $x,\ x-1$, or $1$ at a zero, a one, or a pole, respectively, which gives strictness. For one row use $\rho_p=1/p$. With $M_v=\max(1,|x|_v,|x-1|_v),\ h_\triangle=h([x-1:x:1])$, $N=d_F^{-1}\log N\mathfrak R$, the norm identity gives the exact minimum $h_\triangle-N-T_F+{\cal B}_F(I,M)$. Tuple motion on this triple therefore gives $h_\triangle+{\cal B}_F(I,M)\le N+T_F+\epsilon h(x)+C$. On bounded-relation exceptions clear the denominator of $x$ by its leading coefficient and use the root bound. This works in all bounded-degree overfields. At wild places the exponent in $\mathfrak T$ is still $e_v-1$.

Specializing this exact minimum to $\Q$ and to varying imaginary quadratic fields yields two immediate Diophantine consequences. Write $\mathcal T_{\rm adm}(x):=x(x-1)I\,\partial_x$ for the maximal placewise admissible tangent lattice, with $\|w\|_{v,\log}=\max_{l=1,2,3}|(d\log y_l)_x(w)|_v$.

Corollary 17.7 (Exact constant-one rational $abc$ equivalence)

For every rational $x=a/c\in\Q\setminus\{0,1\}$ with $a,c\in\Z$, $c>0$, $\gcd(a,c)=1$, and $b:=c-a$, one has $\mathcal T_{\rm adm}(x)=\Z\cdot\frac{|ab|}{c\operatorname{rad}(|abc|)}\partial_x$ and, with exact constant $1$ (zero slack),

$\min_{0\ne w\in\mathcal T_{\rm adm}(x)}\|w\|_{\infty,\log}
 \ =\ \frac{\max(|a|,|b|,|c|)}{\operatorname{rad}(|abc|)}.$

Consequently, effective short arithmetic motion on $(\mathbb P^1_\Q,\{x,1-x,(x-1)/x\})$ is equivalent to the effective rational $abc$ inequality.

Proof

Over $F=\Q$, $\mathfrak T=\Z$, $\mathcal B_\Q(I,M)=0$, $e^{h_\triangle}=\max(|a|,|b|,|c|)$, $e^N=\operatorname{rad}(|abc|)$, and $I=(c/\operatorname{rad}(|abc|))\Z$. Substituting into $\min_{0\ne z\in I}\log(M_\infty|z|_\infty)=h_\triangle-N$ yields the identity verbatim. Since $0\le h_\triangle-h(x)\le\log 2$, an effective bound $\le\exp(\epsilon(1+h(x)))$ off a computable finite set of rational points is equivalent to effective rational $abc$.

Imposing the exact Euler congruence (14) (with no omissions) yields a second constant-one identity over $\Q$, replacing the full radical by the generally smaller active radical retaining only primes whose visit order is nonzero modulo $p$:

$\lambda_1(\Gamma)=\frac{\max(|a|,|b|,c)}{\prod_{p:\,p\nmid v_p(|abc|)}p}.$(23)

Indeed, in the $z(x-1,x,1)$ coordinate, $L=c\Z$ and the active line at $p\mid abc$ is its primitive reduction whenever the unique visit order is not divisible by $p$ (and zero otherwise); equivalence of effective subexponential control of (23) with effective rational $abc$ follows immediately from the order-multiple bound (22).

Corollary 17.8 (Class-group-enhanced quadratic $abc$)

Let $F=\Q(\sqrt{-D})$ with $D\ge3$ squarefree and $D\equiv3\pmod4$ (so $\operatorname{disc}F=-D$, $D_F=\frac12\log D$, and $\mathfrak T=\mathfrak D_{F/\Q}=(\sqrt{-D})$). For $x\in F\setminus\{0,1\}$, write $(x)=\mathfrak a\mathfrak c^{-1}$ and $(1-x)=\mathfrak b\mathfrak c^{-1}$ with pairwise coprime integral ideals $\mathfrak a,\mathfrak b,\mathfrak c$. Then $\mathcal T_{\rm adm}(x)=\mathfrak a\mathfrak b\mathfrak c^{-1}
\mathfrak R^{-1}\mathfrak D_{F/\Q}^{-1}\partial_x$, and at the unique complex place the balance remainder equals the ideal-class penalty

$\Delta_{\rm Cl}(x):={\cal B}_F(I,M)
 =\frac12\min_{\substack{\mathfrak m\subseteq O_F\text{ integral}\\
  [\mathfrak m]=[\mathfrak c^{-1}\mathfrak R]\in\operatorname{Cl}(F)}}
  \log N_{F/\Q}(\mathfrak m)
 \ \in\ \Bigl[0,\tfrac12 D_F-\tfrac14\log 3\Bigr],$

giving the two-sided bound

$0\le\min_{0\ne w\in\mathcal T_{\rm adm}(x)}\log\|w\|_{\infty,\log}
   -\bigl(h(x)-N-D_F+\Delta_{\rm Cl}(x)\bigr)\le\log 2.$

Consequently, under the imported tuple-motion bound of Theorem 15.1, for every rational $\epsilon>0$ there is a computable constant $C_\epsilon$, independent of $D$, such that for all squarefree $D\equiv3\pmod4$ and all $x\in\Q(\sqrt{-D})\setminus\{0,1\}$,

$h(x)+\Delta_{\rm Cl}(x)\ \le\ D_F+N+\epsilon h(x)+C_\epsilon.$(24)

Proof

Because $-D\equiv1\pmod4$, $2$ is unramified and every ramified prime $p\mid D$ is odd with $e_{\mathfrak p}=2$ (tame), so $\mathfrak T=\mathfrak D_{F/\Q}=(\sqrt{-D})$ is principal and $T_F=D_F$. Thus $[I^{-1}]=[\mathfrak c^{-1}\mathfrak R\mathfrak T]
=[\mathfrak c^{-1}\mathfrak R]$. With a single complex place the spread term in ${\cal B}_F(I,M)$ vanishes identically, leaving $\Delta_{\rm Cl}(x)$. Minkowski–Gauss reduction for positive definite binary quadratic forms of discriminant $-D$ bounds the minimal integral ideal norm in any class by $\sqrt{D/3}$, giving $\Delta_{\rm Cl}(x)\le\frac12 D_F-\frac14\log 3$. Since $0\le h_\triangle-h(x)\le\log 2$, the exact minimum $h_\triangle-N-T_F+{\cal B}_F(I,M)$ gives the two-sided bracket. Applying the tuple-motion inequality at degree bound $2$ (with $D$-independent computable exceptional set $E_\epsilon$ of bounded height $H_0(\epsilon)$, where every $x\in E_\epsilon$ satisfies $h(x)+\Delta_{\rm Cl}(x)-D_F-N\le h(x)\le H_0(\epsilon)$ because $\Delta_{\rm Cl}(x)<D_F$) yields (24), strictly sharpening ordinary number-field $abc$ whenever $\Delta_{\rm Cl}(x)$ is large on deep ideal classes.

Real-quadratic cancellation and a two-dimensional rational witness.

Over real quadratic fields of unbounded discriminant, short motions can also arise explicitly through codifferent-unit cancellation without any Minkowski penalty. For every $m\ge 0$, put $a=2+3^{2m+1}$ with $a^2-4=3^{2m}q_m^2 D_{\rm sf}$ ($D_{\rm sf}$ squarefree, $a+2=4+3^{2m+1}=q_m^2 D_{\rm sf}/3$) and let $x_a\in O_{F_a}^\times$ solve $x_a^2-ax_a+1=0$ in $F_a=\Q(\sqrt{D_{\rm sf}})$. Use the squarefree denominator $B:=3\operatorname{rad}(a+2)$ (note $3\nmid a+2$) and the explicit vector

$w_m:=\frac{x_a^2-1}{B}\,\partial_x.$

At every prime $p\mid B$, $x_a$ reduces to $1$ or $-1$; on the four-function list $\{x,1-x,(x-1)/x,1+x\}$, the readings multiplied by $B$ are $x_a-x_a^{-1}$, $x_a+1$, $x_a-1$, and the corresponding difference for $(x_a-1)/x_a$, each integral and vanishing on reduction whenever its argument is a unit. Thus the single rational pole $1/p$ suffices at every $p\mid B$ (and all other readings are integral), so $w_m$ obeys Rational Condition 4 with archimedean bound

$\max_{v\mid\infty}\|w_m\|_{v,\log}
 \ \le\ \frac{x_{\rm large}+1}{B}
 \ <\ \frac{a+2}{B}\ \le\ \frac{q_m^2}{3}.$

When $q_m=1$, this gives the strict bound $<1/3$ (without claiming infinitely many $m$ with $q_m=1$). Using the naive rescaling $q_m D_{\rm sf}$ in the denominator fails already at $m=47,p=13$, where $4+3^{95}\equiv 9\cdot 13^3\pmod{13^4}$ makes $13$ divide both $q_m$ and $D_{\rm sf}$ once and gives $d\log(1+x)$ valuation $-4<-2$ at the ramified prime above $13$.

In dimension two, an unconditional family realizing Rational Condition 4 across overlapping nonlinear relations is given on $(\mathbb P^1_\Q)^2$ by the eight-function braid–Pell list $\{t_1,1\pm t_1,t_2,1\pm t_2,t_1-t_2,1-t_1t_2\}$ at Pell units $t_i^2-a_it_i+1=0$ in the biquadratic field $F=\Q(\sqrt{a_1^2-4},\sqrt{a_2^2-4})$, where $a_1\ge 3$ is odd, $a_2=2k_2\ge 2a_1$ is even, $R_i=\operatorname{rad}(a_i^2-4)\ge 3a_i$, $\gcd(R_1,R_2)=1$, and $\Delta=a_2-a_1$ is squarefree and coprime to $R_1R_2$. (The coprimality $\gcd(R_1,R_2)=1$ is necessary: at $(a_1,a_2)=(5,28)$ one has $R_1=21$, $R_2=390$, $\Delta=23$, and at $p=3$ the reductions $t_1\equiv 1$, $t_2\equiv -1$ make the $3$-multiplied readings of $1-t_1$ and $1+t_2$ a diagonal matrix of units, violating even the placewise rank-one condition.) Under $\gcd(R_1,R_2)=1$, the vectors $w_i=\frac{t_i^2-1}{R_i}\partial_{t_i}$ satisfy Rational Condition 4 at every prime with archimedean bound $\le\max(3a_1/R_1,3a_2/R_2)\le 1$: at $p\mid R_i$ only row $i$ can have a pole, $t_i\equiv\pm 1$ (including coincident signs at $2$), its $p$-multiplied coordinate readings vanish modulo $p$ on unit arguments, and both cross arguments are units (by the product identity $(t_1-t_2)(1-t_1t_2)=\Delta t_1t_2$ and $p\nmid\Delta$) whose scaled derivatives vanish because $t_i^2-1\equiv 0$; at $q\mid\Delta$, $R_1R_2$ is a unit, exactly one cross argument vanishes at each place $v\mid q$ (both vanishing would force $t_i^2=1$) with order $\operatorname{ord}_v q$, and differentiating the product identity with $a_i=t_i+t_i^{-1}$ treated as a function gives row derivative $(a_i^2-4)/R_i$, so the $q$-multiplied nonintegral log column modulo $qO_v$ is $\frac{q}{\Delta}(-(a_1^2-4)/R_1,(a_2^2-4)/R_2)^t$, an $O_v$-multiple of the single rational pole direction $\rho^{(q)}=q^{-1}(R_2,-R_1)^t$ across all prolongations. At every real embedding, because the larger root of $t^2-at+1=0$ divided by $a$ increases with $a$, the ratio between any chosen positive roots (or one and the reciprocal of the other) lies outside $(1/2,2)$, so every cross denominator in row $i$ has modulus at least $t_i/2$; combining $|w_i|/t_i=\sqrt{a_i^2-4}/R_i$ and $|t_i\pm 1|\le a_i+1$ yields the bound $3a_i/R_i\le 1$.

For any admissible odd $a_1$, setting $a_2=4R_1 n$ makes $\gcd(R_1,R_2)=1$ automatic because $R_1$ is odd; it suffices that the three odd integers $2R_1 n\pm 1$ and $4R_1 n-a_1$ (the first two coprime and all three prime to $R_1$) be squarefree, which eventually forces $R_2=(a_2^2-4)/2\ge 3a_2$ and disjoint quadratic extensions. Modulo $9$ at most three residue classes are excluded, and conditionally on each surviving class each prime $p\ge 5$ excludes at most $3/p^2$ of integers by CRT (primes dividing $R_1$ exclude none), giving lower density (and existence of density via tail truncation up to $O_{a_1}(\sqrt X)$ primes for $n\le X$) at least $\frac23(1-3\sum_{p\ge 5}p^{-2})>0.45$. For complexity $G\ge 8$, substituting into a complexity-$G$ polynomial yields bidegree at most $(G,G)$ and coefficient $\ell^1$-norm at most $2^{2G}$; at the biquadratic embedding taking both large roots, $a_1>2^{2G+1}$ forces every nonzero coefficient polynomial in $t_1$ of degree $i$ to have modulus at least $t_1^i(1-2^{2G}/t_1)\ge 1/2$, and $a_2>a_1^{2G+1}$ then makes the leading power of $t_2$ dominate the total evaluated coefficient norm $\le 2^{2G}a_1^G$, ruling out all extraneous complexity-$G$ relations. (This explicit family verifies the displayed log-norm and rational-pole bounds without granting arbitrary rational bases the full Euler congruences.)

Keeping the actual Euler vector $\theta_v$ on the triple is more restrictive. At fixed omissions use zero. Put $\eta_v=\min(e_v,\min_l\operatorname{ord}_v\theta_{vl})$, $I_\theta=\mathfrak c\prod\mathfrak p_v^{-(e_v-\eta_v)}$. At finite $x$, the product rule gives $x\Theta(x)+(1-x)\Theta(1-x)=0$ modulo $p$; at poles use $1/x$. Thus $\theta_v$ is a multiple of the primitive coefficient column $\pi_v^{k_v}(x-1,x,1)$. Let $\Gamma$ allow in $pz(x-1,x,1)\bmod p$ only a simultaneous $\F_p$-multiple of $\theta_p=(\theta_v)_{v\mid p}$. By injection on the primitive column and CRT,

$[\Gamma:\mathfrak c]=\prod_{\theta_p\ne0}p,\qquad
 [I_\theta:\Gamma]=\prod_p p^{\sum_{v\mid p} f_v(e_v-\eta_v)
                                  -\mathbf1_{\theta_p\ne0}} .$

Here $f_v$ is residue degree. Restrict the balance minimum to $\Gamma$ but keep $I_\theta$ in the ideal term. The resulting inequality has $h_\triangle+{\cal B}_{\Gamma}(I_\theta,M)$ on the left and $\sum(e_v-\eta_v)w_v+\epsilon h(x)+C$ on the right.

Specializing the simultaneous rational Euler lattice $\Gamma$ to imaginary quadratic fields reveals that imposing a common rational direction across places introduces an ideal-class penalty belonging to a specific nonmaximal quadratic order whose conductor is precisely the saturation index lost, together with a two-sided formula for the second rational minimum.

Theorem 17.9 (Conductor-order quadratic $abc$ and second-minimum formula)

Under the imaginary quadratic hypotheses of Corollary 17.8 ($F=\Q(\sqrt{-D})$, $D\ge 3$ squarefree, $D\equiv 3\pmod 4$, $I=\mathfrak c/(\mathfrak R\mathfrak D)$ in the $z$-coordinate, all three log slots $z(x-1,x,1)$), let $\Gamma\subset F$ be the simultaneous rational Euler lattice with fixed omissions, put $J=I_\theta$, $f=[J:\Gamma]$, $\mathcal O_f=\Z+fO_F$, and let $m_f(c)$ denote the least index of an integral invertible $\mathcal O_f$-ideal in a class $c\in\operatorname{Pic}(\mathcal O_f)$. Define the simultaneous-digit balance penalty

$\Delta_{\rm div}(x):=\tfrac12\min_{0\ne z\in\Gamma}\log N\bigl((z)I^{-1}\bigr).$

Then:

(1) (Stronger simultaneous-digit inequality.) Unconditionally, $\log\lambda_1(\Gamma)=h_\triangle-N-D_F+\Delta_{\rm div}(x)$ and $\Delta_{\rm div}(x)\ge\Delta_{\rm Cl}(x)$. Using the Euler motion conclusion of Section 15.2 with omissions chosen for tolerance $\epsilon>0$, there is a computable constant $C_\epsilon$, independent of $D$, such that

$h(x)+\Delta_{\rm div}(x)\ \le\ D_F+N+\epsilon h(x)+C_\epsilon.$(25)

(2) (Multiplier order and conductor identity.) The $O_F$-saturation of $\Gamma$ is $O_F\Gamma=J$, the multiplier ring of $\Gamma$ is $(\Gamma:\Gamma)=\mathcal O_f$ (with $f$ squarefree, since at each prime the exponent in $[I_\theta:\Gamma]$ is $0$ or $1$ in degree two), $\Gamma$ is locally principal (hence invertible) over $\mathcal O_f$, and

$\Delta_{\rm div}(x)=\tfrac12\log[I:J]+\tfrac12\log m_f\bigl([\Gamma]^{-1}\bigr),
 \qquad m_f\bigl([\Gamma]^{-1}\bigr)\ \le\ f\sqrt{D/3}.$(26)

(3) (Two-sided second rational minimum.) On the full plane lattice $\Gamma\subset F$ with norm $M_\infty|z|$ and $R_{\log}:=\sum_{\theta_p\ne 0}\log p$, its weighted covolume is $V=\frac12\exp(2h_\triangle+D_F-R_{\log})$, and its second successive $\Q$-minimum satisfies

$\log\lambda_2^{\Q}(\Gamma)
 =h_\triangle+N+2D_F-\Delta_{\rm div}(x)-R_{\log}-\log 2+\eta,
 \qquad 0\le\eta\le\log(2/\sqrt 3).$(27)

Proof

For (1), the local Euler constraint places $\Gamma\subset J\subset I$ (on unit slots $\Theta_v$ lies in $\mathfrak m_v$, and at zero digits $\Gamma$ is integral). Because $F$ has one complex place, the spread vanishes; minimizing the norm identity over $0\ne z\in\Gamma$ while keeping $I$ in the ideal term yields $\log\lambda_1(\Gamma)=h_\triangle-N-D_F+\Delta_{\rm div}(x)$, and enlarging $\Gamma$ to $I$ gives $\Delta_{\rm div}\ge\Delta_{\rm Cl}$. Applying Section 15.2 to the triple (adjusting tolerance for the three heights) proves (25); bounded-height exceptions contribute a uniform constant because $N\mathfrak c\in\mathfrak c\subset\Gamma$ satisfies $\log N\mathfrak c\le 2h(x)$ and the single complex maximum costs at most $h(x)+\log 2$.

For (2), at every place $v$ the scaled primitive column $\pi_v^{k_v}(x-1,x,1)$ has a unit entry, so the $O_v$-span of the allowed rational residue generator has length $e_v-\eta_v$ over $\mathfrak c_v$ (length zero at zero digits); CRT on $\mathfrak c$ gives $O_F\Gamma=J$. Locally at any rational prime $p$, divide $\Gamma_p\subset J_p$ by an $O_{F,p}$-generator of $J_p$; the resulting $\Z_p$-sublattice $\Lambda_p\subset O_{F,p}$ satisfies $O_{F,p}\Lambda_p=O_{F,p}$, hence contains a unit of $O_{F,p}$ (immediate when $O_{F,p}$ is local; when $p$ splits into two places, both residue projections of $\Lambda_p$ are nonzero and the union of two proper subspaces cannot cover $\Lambda_p/p\Lambda_p$, even at $p=2$). Dividing further by that unit gives a $\Z_p$-sublattice of $O_{F,p}$ containing $1$ of index $p^{v_p(f)}$, which is precisely $\Z_p+p^{v_p(f)}O_{F,p}$ (pass to the quotient modulo the primitive basis vector $1$). This proves $(\Gamma:\Gamma)=\mathcal O_f$ and local principality (hence invertibility) of $\Gamma$ over $\mathcal O_f$, including at primes dividing $f$. For every $0\ne z\in\Gamma$, $\mathfrak b:=z\Gamma^{-1}$ is an integral invertible $\mathcal O_f$-ideal in $[\Gamma]^{-1}$ (and every such ideal arises this way) of index $[\mathcal O_f:\mathfrak b]=[\Gamma:z\mathcal O_f]=[J:zO_F]$ (since $[zO_F:z\mathcal O_f]=f=[J:\Gamma]$), whence $N((z)I^{-1})=[I:J][\mathcal O_f:\mathfrak b]$. Completing a shortest vector of $\Gamma$ to a basis and reducing the parallel component bounds the shortest squared length by $(2/\sqrt 3)$ times the unweighted area $f\sqrt D\,N(J)/2$, proving (26).

For (3), the unweighted area of $\mathfrak c$ is $\sqrt D\,N(\mathfrak c)/2$, the finite height term is $\frac12\log N(\mathfrak c)$, and $[\Gamma:\mathfrak c]=e^{R_{\log}}$ gives weighted area $V=\frac12\exp(2h_\triangle+D_F-R_{\log})$. Completing a shortest vector of length $l=\lambda_1(\Gamma)$ to a basis of $\Gamma$ and reducing the parallel component of the second vector to $\le l/2$ makes its perpendicular component $V/l$ at least $\sqrt 3\,l/2$ by minimality, so $V/l\le\lambda_2^{\Q}(\Gamma)\le(2/\sqrt 3)V/l$. Taking logarithms and substituting $\log l=h_\triangle-N-D_F+\Delta_{\rm div}(x)$ gives (27).

Two explicit examples over the class-number-one field $F=\Q(\sqrt{-3})$ illustrate both mechanisms inside (26). First (unbounded zero-digit gain $[I:J]$): taking a nonreal sixth root of unity $\zeta$ and $x=\zeta\prod_{5\le p\le X}p^p$, every such prime $p$ has all valuations of $x$ equal to $p$ and zero unramified Euler digits, forcing $z\in O_{F,p}$ while $I_p=p^{-1}O_{F,p}$, so $\Delta_{\rm div}(x)-\Delta_{\rm Cl}(x)\ge\sum_{5\le p\le X}\log p\to\infty$ even though $\Delta_{\rm Cl}(x)=0$. Second (pure conductor-order effect with $[I:J]=1$ and $\Delta_{\rm Cl}=0$): take $\omega=(1+\sqrt{-3})/2$ and $x=7\omega$ with full tame digits. Then $N(1-x)=43$, $(x)=(7)$, and $I=(7(1-x)\sqrt{-3})^{-1}O_F$. At $7$, both split places visit to order $1$ with diagonal scalar line; at $43$, only one split place visits; at $3$ ($e=2$), $\Theta(x)$ has order $1$ because $\Theta$ differentiates $\sqrt{-3}$; elsewhere digits vanish. Thus $J=I$ ($[I:J]=1$) and the conductor is $f=7$. Multiplying $\Gamma$ by $7(1-x)\sqrt{-3}$ yields the preimage of $\F_7(2\omega-1)\bmod 7$ in $O_F$; none of the six units lies on this line, $2$ is inert (not a norm), and $N(2\omega-1)=3$, yielding $\Delta_{\rm Cl}(x)=0$, $[I:J]=1$, and $\Delta_{\rm div}(x)=\frac12\log 3$. (This calculation illustrates the order mechanism retaining $3,7,43$, without claiming those specific primes escape omissions in a uniform bound.)

Furthermore, the simultaneous-digit penalty $\Delta_{\rm div}(x)$ can exceed the maximal-order class penalty $\Delta_{\rm Cl}(x)$ by a strict linear fraction of the height even on deep ideal classes where $\Delta_{\rm Cl}(x)$ is already of maximal order $\frac14\log D$.

Proposition 17.10 (Simultaneous deep ideal classes and height-scale digit penalty)

Independently of the motion estimate, there exist infinitely many squarefree $D\equiv 7\pmod 8$ and nonrational algebraic integers $x\in O_{\Q(\sqrt{-D})}$ of height $h(x)=12\log D+O(1)$ such that

$\Delta_{\rm Cl}(x)=\tfrac14\log D+O(1),\qquad
 \Delta_{\rm div}(x)\ \ge\ \Delta_{\rm Cl}(x)+\tfrac12\log D.$(28)

This separation of the two left-hand sides persists on setting any extra Euler digits to zero.

Proof

Take $D=4n^2-1$ squarefree with $n=2j$ even and large; infinitely many exist since $4j\pm 1$ are coprime odd factors and excluding squares of odd primes $p\le\sqrt{4X+1}$ removes at most $2(X/p^2+1)$ choices among $1\le j\le X$, leaving positive density because $2\sum_{m\ge 3\text{ odd}}m^{-2}<1$. Write $2O_F=\mathfrak p\bar{\mathfrak p}$, pick $L=2^k$ with $\sqrt D/8<L\le\sqrt D/4$, and put $\mathfrak a=\mathfrak p^k$. Both $[\mathfrak a]$ and $[\mathfrak a]^{-1}$ have minimal integral ideal norm $L$: if $\mathfrak b\in[\mathfrak a]$ had $N(\mathfrak b)<L$, then $\mathfrak b\bar{\mathfrak a}=(\alpha)$ would have $N(\alpha)<L^2<D/4$, forcing $\alpha\in\Z$ (every nonreal algebraic integer has squared modulus $\ge D/4$), whence $\bar{\mathfrak p}^k\mid\alpha$ would imply $2^k\mid\alpha$, contradicting $N(\alpha)<L^2$; conjugation gives the inverse class.

Set $M=2^{k+2}D$ and $X=D^{12}$. By CRT choose one residue class in $O_F/MO_F$ obeying

$x\equiv 2^{k+1}\pmod{\mathfrak p^{k+2}},\qquad
 x\equiv 2\pmod{\bar{\mathfrak p}^{k+2}},\qquad
 x\equiv 2\pmod{DO_F}.$

We sieve $x$ in this coset inside the annulus $X<|x|\le 2X$ so that no prime square $\mathfrak q^2$ ($\mathfrak q\nmid M$) divides $x$ or $1-x$. The coset has count $(1+o(1))C_X$ with $C_X=3\pi X^2/(M^2\sqrt D/2)$. For $f=N(\mathfrak q)\le Y:=D^4$, either condition cuts out one coset modulo $M\mathfrak q^2$, whose lattice contains $Mf^2 O_F$ and hence has covering radius $O(Mf^2\sqrt D)=O(D^{10})=o(X)$; tiling by nearest-point cells and enlarging the boundary circles by this radius bounds each excluded count uniformly by $(1+o(1))C_X/f^2$. Since at most two prime ideals share any odd norm $f\ge 3$, the excluded fraction for $f\le Y$ is at most $4\sum_{j\ge 3\text{ odd}}j^{-2}+o(1)=\pi^2/2-4+o(1)<1$. For $f>Y$ (ignoring the congruence mod $M$), points in a coset of $\mathfrak q^2$ have separation at least $f\le 2X+1$, so disk packing bounds its count by $O(X^2/f^2)$, giving total tail $O(X^2/Y)=o(C_X)$ because $M^2\sqrt D=O(D^{7/2})$. Thus solutions exist in the annulus with $h(x)=\log|x|=12\log D+O(1)$, and the distinct valuations above $2$ exclude rational $x$.

For any such $x$, $\mathfrak c=O_F$ and $(x(1-x))=\mathfrak R\,\mathfrak p^k$, so $[\mathfrak R]=[\mathfrak a]^{-1}$ and $\Delta_{\rm Cl}(x)=\frac12\log L=\frac14\log D+O(1)$. At every ramified prime $p\mid D$, both $x$ and $1-x$ are units reducing modulo $pO_v$ to the rational constants $2$ and $-1$, so all three Euler digits vanish identically (not merely in the residue field). Every nonzero $z\in\Gamma$ is therefore integral at the support of $\mathfrak D=(\sqrt{-D})$ by the third slot, so $(z)I^{-1}=(z)\mathfrak R\mathfrak D$ is divisible by the principal ideal $\mathfrak D$; factoring out $\mathfrak D$ leaves an integral ideal in class $[\mathfrak R]$, of norm at least $L$, hence $N((z)I^{-1})\ge DL$ and $\Delta_{\rm div}(x)\ge\frac12\log(DL)=\Delta_{\rm Cl}(x)+\frac12\log D$.

For $F=\Q(x)$ of degree $d$ stratify the coefficient space of its monic minimal polynomial $P$ as in Section 15.2. The tangent map $\dot P\mapsto-\dot P(x)/(P'(x)x(x-1))$ is injective over $\Q$, since $\deg\dot P<d$. On a stratum of dimension $r$ its actual rational tangent image $W\subset F$ has $r$ independent vectors of $\Gamma$ of weighted sup norm $\le e^{\epsilon h(x)+C}$, by lifting the entire rational basis (and by Proposition 15.2, a simultaneous primitive integral basis of $\Gamma\cap W$). If the $j$-th rational minimum exceeds this bound there are at least $d-j+1$ bounded-complexity equations with independent gradients on the coefficient tuple. Smooth stratification and elimination give the bound effectively. By Theorem 17.4(3), on the actual stratum image $W$ every nonzero retained primitive digit lies in the reduction of $\mathfrak c\cap W$ modulo $p\mathfrak c$, so the active-prime log sum $R_W$ counts all nonzero retained simultaneous digits on that stratum (whereas enlarging $W$ beyond the actual stratum tangent can increase the last minimum exponentially, as shown by Proposition E.10(iv)). Since $\mathfrak c\cap W$ is primitive, its enlargement by $\Gamma\cap W$ has index $e^{R_W}$, and Hadamard on the $r$ vectors, separating real and imaginary coordinates, gives

$\log\covol_M(\mathfrak c\cap W)\le R_W+r(\epsilon h(x)+C)
                                      +\tfrac r2\log d .$

At full rank the covolume is $2^{-r_2}\sqrt{|\operatorname{disc}F|}\,e^{d h_\triangle}$. This is an effective conclusion off coefficient strata. It does not remove their inverse images by a point-open on the line.
