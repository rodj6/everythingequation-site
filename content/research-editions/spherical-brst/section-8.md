The leading logarithms reduce a geometric evolution problem to a scalar Abel equation. Its two real branches have sharply different continuation and summability properties.

We solve the metric Weyl equation, $B_{AB}=R_{AB}+2\nabla_A\nabla_B\Phi=0$, in the one-loop truncation of the sigma model [15, 8]. Its radial and fibre components in the gauge (6.1) are $B_{ab}=0$ and $E=0$, with $a,b\in\{u,r\}$ and $B_{ij}=r^2 E\delta_{ij}$. We take $1\le n<24$ for the spherical model with a fibre. The coefficient identities extend algebraically in $n$ when the fibre equation is retained. At $n=0$ the model has no fibre equation, so this algebraic extension is an auxiliary prescription. Below $u$ is the invariant target coordinate defined by the warp and dilaton. A reduced Ricci-flow time arises only after the leading-logarithm limit.
Theorem 19 (One-loop metric dressing through second order in $\alpha'$)
 Let $r>0$, $s>0$, $D=r^2+s^2$, and write
$B_{rr}^{(0)}=\frac{(4-n)r^4-(n-1)s^2(2r^2+s^2)}{r^2D^2}.$
This is (3.11) at $c=-s^2$. Expand $(p,q,w)=\sum_{k\ge1}\alpha'^k(p_k,q_k,w_k)$ at fixed $r,U,s$. Use $w_k(0,r)=0$ and $p_k(U,r)\to0$ as $r\to\infty$ at fixed $U$ as the normalization conditions.

(1) The linear equations at each order, with sources from lower orders, determine $\partial_U p_k,\partial_r p_k,q_k,\partial_U w_k$ in sequence when the sources are compatible.

(2) At first order $p_1=q_1=0$ and $w_1=-U B_{rr}^{(0)}$. At second order,
$p_2 = \frac{s^2\Pi_p}{4 r^2 D^3},\qquad
    q_2 = \frac{U s^2\Pi_1-r^2D\Pi_2}{2r^3 D^4},\qquad
    w_2 = \frac{U[Us^2\Pi_3 + r^2D\Pi_4]}{r^4D^5},$(8.1)
where
$\begin{aligned}\Pi_p &= (n-4)r^4+2(n-2)r^2s^2+(n-1)s^4,\\
    \Pi_2 &= (n-4)r^4+(2n-3)r^2s^2+(n-1)s^4,\\
    \Pi_1 &= (2n-8)r^6+(5n-2)r^4s^2+4(n-1)r^2s^4+(n-1)s^6,\\
    \Pi_3 &= (32-8n)r^8+(2-23n)r^6s^2-(n-1)(24r^4s^4+11r^2s^6+2s^8),\\
    \Pi_4 &= (3n-12)r^6+(7n-4)r^4s^2+(5n-5)r^2s^4+(n-1)s^6.\end{aligned}$(8.2)
These coefficients are unique with the stated data. The normalized residuals $\alpha'B_{ab}$ and $\alpha'E$ of the truncated metric are $O(\alpha'^3)$. In general $p_2$ and $q_2(0,r)$ are nonzero. The reference condition specifies the radial metric coefficient, with the other two coefficients determined by the component equations and the asymptotic normalization.

(3) Set $\xi=\alpha'Us^2/r^4$, and let $t_0$ denote undressed proper time, $dt_0=\sqrt{D}\,dr/s$. In the fixed-$\xi$ scaling at large $r$, the first two leading-log coefficients of the radial metric are
$g_{t_0t_0}=-1-(4-n)\xi+8(4-n)\xi^2+\cdots .$(8.3)

(4) At $n=1$ the displayed truncation of the metric and dilaton extends analytically across the real Milne coordinate boundary by means of a local inertial Milne chart. At integers $n\ge 2$, the undressed dilaton contains $(n-1)\ln r/2$ and a fibre sectional curvature is $s^2/(r^2D)$, both singular at $r=0$.

Proof
The classical dilaton $\Phi_{\rm cl}=(s^2u-r^2/2)/\alpha'$ has $\alpha'\nabla\Phi_{\rm cl}=\partial_u$ in the undressed metric. This vector is Killing. Put $v_a=\delta g_{au}$, with its index raised by the undressed base metric. Varying $2\nabla_a\nabla_b\Phi_{\rm cl}$ and $2\nabla r\cdot\nabla\Phi_{\rm cl}/r$ at fixed scalar coordinates gives the linear operators
$\partial_u\delta g_{ab}-\nabla_a v_b-\nabla_b v_a,
 \qquad -2v^r/r$
after multiplication by $\alpha'$. Here $v^u=(p_k-rq_k)/D$, $v^r=-(rp_k+s^2q_k)/D$ at order $k$. With $S_{ab},S_E$ the residual coefficients from lower orders, the components yield
$(p_k)_U=S_{uu},\qquad (p_k)_r=S_{ur},\qquad
 v^r=rS_E/2,\qquad
 (w_k)_U=2(q_k)_r+2v^u-S_{rr}.$
An admissible source must satisfy $(S_{uu})_r=(S_{ur})_U$ and the boundary normalization. In the homogeneous system the boundary condition fixes the constant $p_k$ to zero. The remaining equations then give $q_k=w_k=0$. In order one, the only nonzero source is $S_{rr}=B_{rr}^{(0)}$.
For order two let $b=w_1=-UB_{rr}^{(0)}$ and $k_0=n/r-2\Phi'_0=(2r^2+s^2)/(rD)$. The diagonal base coordinate $x=su-r^2/(2s)$ puts the first-order metric in the form $dx^2+(-D/s^2+\alpha'b)dr^2$. Its base Ricci tensor starts at order $\alpha'^2$, since $b$ is affine in $x$. For a metric $dx^2+j\,dr^2$ the relevant connections are $\Gamma^r_{xr}=j_x/(2j)$ and $\Gamma^r_{rr}=j_r/(2j)$. Expanding these and returning to $u,r$ gives
$\begin{aligned}S_{uu}&=0, &
 S_{ur}&=-\frac{s^2k_0}{2D}b_U,\\
 S_{rr}&=-\frac{s^2k_0}{2D}\left(b_r-\frac{r}{s^2}b_U-\frac{2r}{D}b\right), &
 S_E&=\frac{s^4}{2rD^2}\left(b_r+\frac{r}{s^2}b_U-\frac{2r}{D}b\right).\end{aligned}$
These sources have the required mixed-derivative compatibility. Differentiating $p_2,w_2$ in (8.1) and substituting $q_2$ gives the four source equations and both normalization conditions. This also checks that the raw residuals $B_{ab},E$ have zero coefficients at powers $-1,0,1$ of $\alpha'$. The coefficient of $\alpha'^2$ in a raw residual would also receive a term from the third-order metric via $\Phi_{\rm cl}$.
In the undressed diagonal base chart, $g_{t_0t_0}=-1+w s^2/D$, up to the $p,q$ contributions. At fixed $\xi$, those contributions are subleading when $r\to\infty$. The $U$ term of $w_1$ and the $U^2$ term of $w_2$ give (8.3). At $n=1$, inspection of (8.1) shows that $p$, $q/r$, $w/r^2$ and $\Phi_0=-\tfrac14\ln D+\mathrm{const}$ are analytic in $r^2$ near zero at fixed finite $u$. In $T=r\cosh f$, $Z=r\sinh f$ the block $-dr^2+r^2 df^2$ is $-dT^2+dZ^2$, and $r^2=T^2-Z^2$, $r\,dr=T\,dT-Z\,dZ$. The metric corrections are analytic combinations of $du^2$, $du\,d(r^2)$ and $d(r^2)^2$. The resulting chart has nondegenerate Lorentzian metric near the Milne origin at the perturbative order considered. For $n\ge2$ the stated singular terms follow from (3.10) and the warped product curvature.

We next keep the leading powers of $r$ at fixed $\xi$ in the nonlinear one-loop equations. This determines a similarity problem with a cone asymptotic condition inherited from the normalization at $\xi=0$.
Theorem 20 (Leading-logarithm reduction and fixed-rate non-gradient soliton)
 Set $\xi=\alpha'Us^2/r^4$. For twice differentiable similarity profiles put
$w=\frac{r^2}{s^2}W(\xi),\qquad
  q=\frac{\alpha'}{r}Q(\xi),\qquad
  p=\frac{\alpha'^2s^2}{r^4}P(\xi),\qquad L=1-W .$(8.4)
Work on a regular interval where $L>0$. The matching at $\xi=0$ is $W(0)=Q(0)=0$ with $P(0)=(n-4)/4$.

(1) The leading one-loop equations $E=B_{rr}=0$, with primes denoting $\xi$-derivatives, are
$\xi W'=Q L,\qquad W'=n-4(1+Q)^2-8\xi Q'.$(8.5)
The other two components require $(\xi P)'=Q(1+Q)/(4\xi)$ and $PL=[n-4(1+Q)^2]/4$. The constraint propagates along (8.5).

(2) Define $\zeta=\xi/L$. Geometrically $\zeta=\alpha'U|\nabla A|_h^2/A^2$, where $|\nabla A|_h^2=-h(\nabla A,\nabla A)$ and $h$ is the reduced metric below. On intervals with $1+Q\ne0$ and $\xi\ne0$, the system becomes
$\boxed{\begin{gathered}
      8\zeta^2(1+Q)Q_\zeta=-Q-\zeta[4(1+Q)^2-n],\\
      \frac{d\ln|\xi|}{d\ln|\zeta|}=\frac{1}{1+Q},\qquad
      W=1-\frac{\xi}{\zeta}.
    \end{gathered}}$(8.6)
For $\zeta>0$, set $\sigma=(2\sqrt{\zeta})^{-1}$, $y=(1+Q)/\sigma$. The resulting Abel equation of the second kind [34] is
$y\,y_\sigma-y=-\sigma^{-1}-\frac{n}{4}\sigma^{-3}.$(8.7)
Equivalently for $\xi>0$, $z=\ln(L/\xi)$ satisfies $8\vartheta^2z-4(\vartheta z)^2+e^z(\vartheta z+1)+n=0$, with $\vartheta=\xi\,d/d\xi$.

(3) For $U>0$, set $\tau=\alpha'U/2$ and $\lambda=1/(2\tau)$. On each similarity slice the $(n+1)$-dimensional metric is
$h=-L\,\frac{r^2}{s^2}\,dr^2+r^2\delta_{ij}df^idf^j
      =-dt^2+a(t)^2\delta_{ij}df^idf^j,\qquad
    dt=\frac{r}{s}\sqrt L\,dr,\quad a(t)=r .$
The fixed-rate expanding soliton equation is
$2\Ric(h)+2\Hess_h F+\mathcal L_X h+2\lambda h=0,\qquad
    X=-\frac{\lambda}{2}f^i\partial_{f^i},$(8.8)
with $F$ radial. This is a local equation on the real flat-fibre chart. The vector field $X$ is defined on $\mathbb R^n$. There is no alternative local gradient potential for $h$ at the same positive $\lambda$. Writing $H=\dot a/a>0$ and $K=\dot F-nH$, the equation and its similarity dictionary are
$\begin{aligned}\dot H&=HK-\frac{\lambda}{2}, & \dot K&=nH^2+\lambda,\\
      \zeta&=H^2/\lambda, & Q&=-1-\frac{K}{2H}+\frac{\lambda}{4H^2}.\end{aligned}$(8.9)
(8.10)

(4) At $n=4$, $W=Q=P=0$ gives the exact leading-log cone $a(t)=\sqrt{2st}$ on $t>0$ and the invariant hyperbola
$K+2H=\frac{\lambda}{2H}.$(8.11)
The same cone admits the steady gradient potential $F_0=\ln(t/t_\star)$ at rate zero. Another invariant curve of the positive-rate system is the line $K+2H=0$, on which $\dot H=-2H^2-\lambda/2$ and solutions have a tangent pole in finite time.

Proof
Let a prime denote differentiation of a profile and use $\xi_u=\alpha's^2/r^4$, $\xi_r=-4\xi/r$ in the base Christoffel formula. The determinant of the base block has leading term $-Lr^2$. At fixed $\xi$,
$\begin{aligned}\frac{r^4}{2s^2}E
 &=\frac{LQ+\xi L'}{L^2}+O(r^{-2}),\\
 r^2B_{rr}
 &=-L'+4Q+8\xi Q'-n+4-\frac{4(1+Q)\xi L'}{L}
   +O(r^{-2}),\\
 \frac{r^5}{\alpha's^2}B_{ur}
 &=4(\xi P)'+\frac{(1+Q)L'}{L}+O(r^{-2}).\end{aligned}$
Using the leading equations from these three entries and their first derivatives, the remaining coefficient simplifies to
$\frac{r^8}{\alpha'^2s^4}B_{uu}
 =\frac{PL-[n-4(1+Q)^2]/4}{\xi L}+O(r^{-2}).$
From $\xi L'=-QL$ we obtain $d\ln|\zeta|/d\ln|\xi|=1+Q$. Substitution into the second equation of (8.5) gives (8.6). If $I=PL-[n-4(1+Q)^2]/4$, the differential equation for $P$ and (8.5) give $\xi I'=-(1+Q)I$, so $I\zeta$ is constant. Boundedness of $I$ at $\zeta=0$ imposes the constraint. For the Abel substitution, $\zeta=1/(4\sigma^2)$ gives $d/d\zeta=-2\sigma^3d/d\sigma$, $Q=\sigma y-1$, and $Q_\sigma=y+\sigma y_\sigma$. The two sides of the first equation of (8.6) become $-y(y+\sigma y_\sigma)$ and $1-\sigma y-y^2+n/(4\sigma^2)$. Cancelling $-y^2$ and dividing by $-\sigma$ proves (8.7).
For the soliton identification, use $x=su-r^2/(2s)$. The leading spatial block on this chart is $h$, and the mixed base coefficient is $g_{xr}=\alpha'Q/(sr)+O(r^{-3})$. The vector $2\nabla\Phi$ has leading $x$-component $2s/\alpha'$ and radial component $s^2[2Q-(n-2)]/(r^3 L)$. The spatial equations can therefore be written
$\partial_\tau h=-2\Ric(h)+\mathcal L_V h,\qquad
 V=\frac{s^2(n-2-2Q)}{r^3L}\partial_r.$
Here each spatial component is kept at its own leading order. In particular $\partial_x=(1/s)\partial_u$ at fixed $r$, so the time part of $\mathcal L_{2\nabla\Phi}g$ contributes $\partial_\tau h$. The leading spatial Ricci components are those of $h$. The $x$-derivatives in the Ricci tensor are subleading in the fixed-$\xi$ limit.
The map $S_\mu(r,f)=(\sqrt{\mu}\,r,\sqrt{\mu}\,f)$ satisfies $S_\mu^*h(\mu^2\tau)=\mu^2h(\tau)$ since $\xi$ is invariant under the joint scaling. In particular, at $\xi=0$ the cone has the anisotropic homogeneity
$t\mapsto\mu t,\qquad f^i\mapsto\mu^{1/2} f^i,\qquad
 S_\mu^* h_{\rm cone}=\mu^2h_{\rm cone}.$(8.12)
Differentiation yields $\partial_\tau h=2\lambda h-\lambda\mathcal L_{\mathcal D}h$, with $\mathcal D=(r\partial_r+f^i\partial_{f^i})/2$. Combining the two evolution equations, the soliton vector is $-V-\lambda\mathcal D=\nabla_h F+X$. Its radial covector gives
$F_r=\frac{\lambda Lr^3}{2s^2}+\frac{n-2-2Q}{r}.$
Since $H=s/(r^2\sqrt L)$, this yields (8.10). Direct evaluation on the warped metric gives
$\begin{aligned}\Ric_{tt}&=-n(\dot H+H^2), & \Ric_{ij}/a^2&=(\dot H+nH^2)\delta_{ij},\\
 (\Hess F)_{tt}&=\ddot F, & (\Hess F)_{ij}/a^2&=-H\dot F\,\delta_{ij},\\
 (\mathcal L_Xh)_{tt}&=0, & (\mathcal L_Xh)_{ij}/a^2&=-\lambda\delta_{ij}.\end{aligned}$
This proves (8.9). Differentiation along that system gives $\dot\zeta=-4\sqrt\lambda\,\zeta^{3/2}(1+Q)$ on $H>0$ and recovers the first equation of (8.6) where the scalar reduction applies.
To test all local gradient potentials, suppose $\Ric(h)+\Hess_h \widetilde F+\lambda h=0$ and put $G=\widetilde F-F$ in a product neighbourhood. Subtraction gives $\Hess_h G=\tfrac12\mathcal L_Xh$, so $G_{tt}=0$ and $\partial_t\partial_iG=H\partial_iG$. Consequently $\partial_i G=a(t)c_i(f)$, with $a''(t)c_i(f)=0$. The warp cannot be affine on an interval. If $a''=0$ there, then $\dot H=-H^2$ and $K=-H+\lambda/(2H)$, whence $(1-n)H^2=\lambda/2$. This is impossible for $n\ge1$; even for formal $0<n<1$, it forces $H$ constant, in conflict with $\dot H=-H^2$. Thus each $c_i=0$, and $G=ct+d$. The fibre components now require $cH=\lambda/2$, forcing $H$ constant. A constant positive $H$ forces $K=\lambda/(2H)$ constant in (8.9), while the same system gives $\dot K=nH^2+\lambda>0$. The contradiction establishes the fixed-rate local result.
For $n=4$, let $J_1=K+2H$ and $J_2=J_1-\lambda/(2H)$. Equations (8.9) give $\dot J_1=2H J_1$ and $\dot J_2=(2H+\lambda/(2H))J_2$. On $J_1=0$, one has $Q=1/(4\zeta)$ and the stated tangent equation for $H$. On $J_2=0$, one has $Q=0$ and $\dot H=-2H^2$. In the latter case $H=1/(2t)$ after fixing the time origin, and (8.9) gives $F=\ln(t/t_\star)+\lambda t^2/2$. The above curvature components verify $\Ric(h)+\Hess_h\ln(t/t_\star)=0$ directly. The steady and expanding equations at this cone differ by its homothetic vector, with $\mathcal L_{t\partial_t+(f^i/2)\partial_{f^i}}h=2h$.

Remark 8.1 (Loop order and similarity regime)
 The construction is an equation for the leading coefficient in the one-loop metric system at fixed $\xi$ and large $r/s$. On a regular compact similarity interval the leading warped curvature has scale $s^2/r^4$, so $\alpha'|\mathrm{curvature}|$ has scale $|\xi/U|$ where the leading curvature is nonzero. This gives a local power-counting estimate for higher curvature powers at fixed $\xi$ and large $|U|$. Uniform control at a singular endpoint and estimates for the higher-loop equations require additional analysis.

The scalar equation (8.6) has an irregular singular point at $\zeta=0$. We construct its positive real branch and its Borel sum by independent arguments. The real proof gives the endpoint rate needed for a finite, nonzero power-law prefactor.
Theorem 21 (Borel summability and global positive similarity profile)
 Set $m=4-n$. The following statements concern the leading-logarithm system of Theorem 20.

(1) Formal solution. For every real $n$, the origin conditions $W(0)=Q(0)=0$ select unique formal series. In their respective variables they start with
$\begin{aligned}\widehat W(\xi)&=-m\xi+8m\xi^2-\frac{4}{3}m(7m+96)\xi^3
      +2m(5m^2+224m+1536)\xi^4+O(\xi^5),\\
    \widehat Q(\zeta)&=-m\zeta+16m\zeta^2+12m(n-36)\zeta^3+O(\zeta^4).\end{aligned}$(8.13)
(8.14)
At $n=4$ both series vanish identically.

(2) Directional Borel summability. The formal series $\widehat Q$ is Gevrey-$1$. Its order-one Borel transform, with convention $\mathcal B[\zeta^k](p)=p^{k-1}/(k-1)!$, is holomorphic on $\mathbb C\setminus(-\infty,-1/8]$ and of exponential type on each closed sector strictly inside $|\arg p|<\pi$. It is $1$-summable in each direction $-\pi<\theta<\pi$. The directional sums solve (8.6), and their continuations give one sectorial germ on each $|\arg\zeta|<\pi-\delta$, $0<\delta<\pi$.

(3) Unique positive branch. For $n>0$ there is a unique real solution on $\zeta>0$ with $Q\to0$ at the origin. It agrees near the origin with the positive-axis Borel sum. Set $b=\sqrt n/2$ and $Q_*=b-1$. For $n\ne4$, $Q$ lies strictly between $0$ and $Q_*$ on the open half-line. For $n=4$, $Q=0$. In either case the quadrature with $\xi/\zeta\to1$ gives a real-analytic increasing bijection $\zeta\mapsto\xi$ of $(0,\infty)$ and a real-analytic $W(\xi)$ on that interval.

(4) Far endpoint. For $n>0$, as $\zeta\to\infty$,
$Q(\zeta)-Q_*=-\frac{b-1}{8b}\,\frac{\log\zeta}{\zeta}
       +O(\zeta^{-1}).$(8.15)
There are finite positive constants $C_n$ and $A_n$ (at fixed $\alpha'U,s$) such that
$L=1-W(\xi)\sim C_n\,\xi^{1-b}\quad(\xi\to\infty),
     \qquad
     a(t)\sim A_n t^{1/\sqrt n}\quad(t\downarrow0)$(8.16)
in proper time measured from the endpoint of the similarity metric. The $n=1$ leading warp is Milne, with scalar curvature $\operatorname{Scal}(h)=-(\lambda/2)\log\zeta+O(\lambda)$ at fixed $\lambda>0$.

Proof
Write $W=\sum_{k\ge1}w_k\xi^k$ and $Q(\zeta(\xi))=\sum_{k\ge1}v_k\xi^k$. Equation (8.5) gives
$v_k=k w_k+\sum_{j=1}^{k-1} w_jv_{k-j},\qquad
(k+1)w_{k+1}=(n-4)\delta_{k0}-8(k+1)v_k-4\sum_{j=1}^{k-1}v_jv_{k-j}.$
Here $v_0=0$ and empty sums vanish. For the $\zeta$-series the coefficient of order $k$ in (8.6) contains $-q_k$ and otherwise only lower coefficients. This gives (8.13)–(8.14), including agreement with the first two logarithms of (8.3).
Borel-plane construction. Rank-one summability belongs to the general theory of [6, 11]. Here a direct scalar argument gives the stated domain. Use $x=1/\zeta$, $q_1=n-4$, $q_2=-16(n-4)$, and $Q=q_1/x+q_2/x^2+u(x)$. The exact equation in $x$ is
$Q_x=\frac{Q}{8(1+Q)}+\frac{4(1+Q)^2-n}{8x(1+Q)}.$
Expanding in $u$ gives
$u_x=\frac18 u+\frac{\alpha_1}{x}u+f_0(x)+f_1(x)u+\sum_{k\ge2} f_k(x)u^k,
\qquad \alpha_1=\frac{12-n}{8},$(8.17)
where $f_0(x)=\frac32(n-36)(n-4)x^{-3}+O(x^{-4})$, $f_1(x)=O(x^{-2})$, and $f_k(x)=c_k+O(x^{-1})$ with $c_k=(-1)^{k-1}/8$ for $k\ge2$. The functions are coefficients of an analytic germ in $(1/x,u)$, since the denominator is $1+q_1/x+q_2/x^2+u$.
Let $B=\mathcal B[u]$, $F_0=\mathcal B[f_0]$, $F_1=\mathcal B[f_1]$ and $F_k=\mathcal B[f_k-c_k]$ for $k\ge2$. Differentiation, multiplication by $x^{-1}$, and products in $x$ correspond respectively to multiplication by $-p$, convolution with $1$, and convolution of Borel transforms. The fixed-point equation is
$B=\mathcal T[B]=-\frac{F_0+\alpha_1(1*B)+F_1*B+
                 \sum_{k\ge2}(c_k B^{*k}+F_k*B^{*k})}{p+1/8}.$(8.18)
Cauchy estimates in a fixed smaller polydisc in $(1/x,u)$ bound each Taylor coefficient of $f_k-c_k$ by $C A^\ell \rho^k$ at order $x^{-\ell}$. Consequently the $F_k$ are entire of exponential type, with $|F_k(p)|\le C\rho^k e^{A|p|}$ for $k\ge2$, and $|F_j(p)|\le C|p|^{2-j}e^{A|p|}$ for $j=0,1$.
Fix $0<d<1/8$ and $0<\delta<\pi/2$. On the star-shaped open set
$D_{d,\delta}=\{|p|<d\}\cup\{p\ne0:|\arg p|<\pi-\delta\},$
use the space of holomorphic functions with finite norm $\|B\|_\nu=\sup_{p\in D_{d,\delta}}(1+|p|^2)e^{-\nu|p|}|B(p)|$. It is complete by locally uniform convergence of Cauchy sequences and passage to the bound in the limit. Convolution runs along the segment from $0$ to $p$ and is holomorphic. Its norm satisfies $\|B*C\|_\nu\le M\|B\|_\nu\|C\|_\nu$ for an absolute $M$, since splitting at $r/2$ gives
$(1+r^2)\int_0^r\frac{ds}{(1+s^2)(1+(r-s)^2)}
 \le 8\int_0^\infty\frac{ds}{1+s^2}.$
Moreover $\|1*B\|_\nu\le C\nu^{-1}\|B\|_\nu$ for $\nu\ge1$, by using $(1+r^2)/(1+(r-s)^2)\le2(1+s^2)$ and integrating against $e^{-\nu s}$. The inverse of $p+1/8$ is bounded on $D_{d,\delta}$ by $\max\{(1/8-d)^{-1},\,8/\sin\delta\}$. For large $\nu$ the kernel bounds give $\|F_0\|_\nu=O(\nu^{-2})$, $\|F_1\|_\nu=O(\nu^{-1})$, and $\|F_k\|_\nu\le C\rho^k$. On $\|B\|_\nu\le\nu^{-1}$, the nonlinear series has norm $O(\nu^{-2})$ and Lipschitz constant $O(\nu^{-1})$, by the convolution bound and the telescoping expansion of $B^{*k}-C^{*k}$. Thus $\mathcal T$ maps the ball into itself and is a contraction for sufficiently large $\nu$.
The fixed point is holomorphic at $0$. In (8.18) convolution raises Taylor order at least once, so its Taylor coefficients are fixed successively and coincide with the formal transform. This gives a Gevrey-$1$ bound by Cauchy estimates. Any two choices of $d,\delta$ have a connected intersection containing a disc, so their transforms agree by the identity theorem. Taking $d\uparrow1/8$ and $\delta\downarrow0$ gives the asserted slit domain and exponential estimates on all strict closed subsectors. Singularity on the boundary of this domain requires separate evidence.
For a ray $p=re^{i\theta}$ strictly inside the slit, $\int_{0}^{e^{i\theta}\infty}e^{-xp}B(p)\,dp$ converges whenever $\operatorname{Re}(xe^{i\theta})>\nu$. For sufficiently large $\operatorname{Re}(xe^{i\theta})$ absolute convergence justifies differentiation and the convolution identities. The Laplace integral solves (8.17) there and Watson's lemma gives the Gevrey-$1$ expansion on strict angular subsectors. Nearby contours agree where $\operatorname{Re}(xe^{i\varphi})>\nu$ for intermediate angles $\varphi$, by Cauchy's theorem and exponential decay on the joining arcs. A closed interval of admissible directions has a common growth bound. Gluing their Laplace integrals on the overlapping sectors gives, for each $\delta$, a common analytic germ on a sufficiently small sector $|\arg\zeta|<\pi-\delta$.
Real branch. Write $Q_\zeta=G(\zeta,Q)$ using (8.6). On the positive half-line and for $n>0,\ Q>-1$,
$\partial_QG(\zeta,Q)=-\frac{1+\zeta[4(1+Q)^2+n]}{8\zeta^2(1+Q)^2}<0 .$(8.19)
Near the origin, two real solutions tending to zero have $|Q_j|\le1/2$, and their difference $D$ satisfies $(D^2)'\le-D^2/(9\zeta^2)$. The quantity $e^{-1/(9\zeta)}D^2$ is nonincreasing and tends to zero at the left endpoint, forcing $D=0$. Ordinary uniqueness propagates the equality wherever $Q>-1$.
For existence when $n\ne4$, let $c_\pm=q_1\pm\varepsilon$ with $0<\varepsilon<|q_1|$. In a sufficiently small interval the lines $c_\pm\zeta$ are lower and upper barriers, since $G(\zeta,c\zeta)-c=(q_1-c)/(8\zeta)+O(1)$. Both lie in the open interval between $0$ and $Q_*$. On its boundary $Q=0$ the vector field has the sign of $n-4$, and at $Q=Q_*$ it has the opposite sign by $8\zeta^2 b\,G(\zeta,Q_*)=-Q_*$. Solutions started at $Q=q_1\varepsilon_j$ on a sequence $\varepsilon_j\downarrow0$ remain between the barriers near the origin and in the strip for all later $\zeta$. The strip is bounded away from $Q=-1$. Compact-interval ODE bounds and diagonal Arzelà–Ascoli yield a limit solving the equation, with $Q\to0$ at the origin. It is strictly inside the strip by the inward signs. For $n=4$ the zero solution gives existence directly. The positive-axis Laplace integral yields a real solution by complex conjugation and tends to zero, so the independent uniqueness argument identifies it with this branch. Analyticity at positive $\zeta$ follows from the analytic ODE. The quadrature is
$\log\frac{\xi}{\zeta}=\int_0^\zeta
     \left(\frac{1}{1+Q(v)}-1\right)\frac{dv}{v}.$
It converges at the origin because $Q=O(\zeta)$. The derivative $d\log\xi/d\log\zeta$ is positive and bounded above and below on the strip. Thus the inverse exists and is real-analytic on the full positive half-line.
Endpoint rate and prefactor. Put $A=1+Q$ and $D=A-b$. The scalar equation has the exact differential identity
$\frac{d}{d\zeta}\big[\zeta(A^2-b^2)\big]=-\frac{Q}{4\zeta}.$(8.20)
The strip bound gives $A^2-b^2=O((\log\zeta)/\zeta)$ as $\zeta\to\infty$. Since $A+b$ is bounded below by a positive constant, the same estimate holds for $D$. Thus $\int_1^\infty |D(v)|\,dv/v<\infty$. Integrating the identity again, with $Q=b-1+D$, gives $\zeta(A^2-b^2)=-(b-1)\log\zeta/4+O(1)$. Division by $A+b=2b+O((\log\zeta)/\zeta)$ proves (8.15). For $\eta=\log\zeta$ the quadrature gives
$\frac{d}{d\eta}\left(\log\xi-\frac{\eta}{b}\right)=\frac1A-\frac1b=O(D).$
The expression in parentheses therefore has a finite real limit, which yields a finite, strictly positive $C_n$ in (8.16). At fixed $U>0$, $\xi=\alpha'Us^2/r^4$ gives $dt/dr=\sqrt{L}\,r/s\sim c\,r^{2b-1}$ with $c>0$. Integrating from $r=0$ yields the stated proper-time law. For $n=1$ the scalar curvature in (8.9) is $2(\dot H+H^2)=-4\lambda\zeta D$ because $b=1/2$. Equation (8.15) yields the logarithmic divergence. These endpoint limits characterize the similarity metric. Remark 8.1 gives the fixed-$\xi$ regime of the original expansion.

Numerical integration gives $C_1\approx1.02922$, $C_2\approx1.25844$, and $C_3\approx1.17530$ (Script 05).
The homogeneous term of (8.17) gives the scale $x^{\alpha_1} e^{x/8}$. The candidate factorial shifts are $\alpha_1$ for the $\zeta$-series of $Q$ and $\alpha_1-1$ for the $\xi$-series of $W$, the latter corresponding to the extra power from the quadrature. These exponents alone do not determine a singular coefficient. Table 1 records finite-order diagnostics, including the cases $\alpha_1=0,-1$. The conformal map uses $8p=4u/(1-u)^2$. The comparison evaluates the conformal Borel approximation and an independent Radau evolution at $\zeta=0.025$.

Table 1. Series, Padé, and integration diagnostics from Script 03. The shift columns compare the homogeneous-mode candidate with a finite-order Richardson estimate. The amplitude fit uses the $W$ coefficients at order 140. The pole is the leading real negative pole of the $[14/14]$ approximant and $N_+$ counts its positive real poles. Values in this table are numerical.

$n$ | 
$Q$ shift | 
$W$ shift | 
Amplitude fit | 
Pole | 
$N_+$ | 
$|Q_{\rm Borel}-Q_{\rm ODE}|$ | 

$1$ | 
$1.375/1.374961$ | 
$0.375/0.374965$ | 
$+0.488777$ | 
$-0.12929$ | 
$0$ | 
$3.61\times10^{-16}$ | 

$2$ | 
$1.250/1.249972$ | 
$0.250/0.249977$ | 
$+0.306179$ | 
$-0.12866$ | 
$0$ | 
$2.50\times10^{-16}$ | 

$3$ | 
$1.125/1.124985$ | 
$0.125/0.124989$ | 
$+0.140376$ | 
$-0.12768$ | 
$0$ | 
$9.96\times10^{-16}$ | 

$5$ | 
$0.875/0.875018$ | 
$-0.125/{-0.124989}$ | 
$-0.107337$ | 
$-0.12474$ | 
$0$ | 
$7.98\times10^{-16}$ | 

$12$ | 
$0.000/0.000243$ | 
$-1.000/{-0.999911}$ | 
$+0.149857$ | 
$-0.12506$ | 
$0$ | 
$2.50\times10^{-16}$ | 

$20$ | 
$-1.000/{-0.999177}$ | 
$-2.000/{-1.999826}$ | 
$-0.472685$ | 
$-0.12689$ | 
$0$ | 
$4.77\times10^{-15}$ | 

Proposition 22 (Negative real profiles, a Borel obstruction, and the de Sitter saddle)
 For $U<0$ and $n>0$ the following hold in the leading similarity system.

(1) On a negative interval ending at zero, there is a one-parameter family of real solutions with the same formal expansion $\widehat Q$. For distinct members the difference satisfies, with a real $C\ne0$,
$Q_1(\zeta)-Q_2(\zeta)=C\,|\zeta|^{-\alpha_1}e^{-1/(8|\zeta|)}
       \bigl(1+O(|\zeta|)\bigr).$(8.21)

(2) For $0<n<4$, the Borel transform of $\widehat Q$ has a singularity at $p=-1/8$, and ordinary Borel summation directly along the negative axis fails. At $n=4$, $\widehat Q=0$ is summable in every direction. For $n>4$ the result on differences in (1) does not decide whether the formal series is singular on that axis.

(3) System (8.5) has the exact solution
$W(\xi)=1+n\xi,\qquad Q(\xi)=-1\qquad(\xi<0).$(8.22)
Its metric is a flat-slicing de Sitter patch, shrinking when time is oriented toward decreasing $r$. In the autonomous system in $\log|\xi|$ the solution is a hyperbolic saddle, with eigenvalues
$\mu_\pm=\frac{n\pm\sqrt{n^2+32n}}{16}.$(8.23)

Proof
For (1) use $z=1/|\zeta|=-x>0$. The differential equation becomes
$Q_z=g(z,Q)=-\frac{Q}{8(1+Q)}+
         \frac{4(1+Q)^2-n}{8z(1+Q)} .$
For $z\ge Z$ sufficiently large, the vector field points inward at $Q=\pm1/4$, and $\partial_Q g\le-\kappa<0$ throughout that strip. Every initial value in its interior at $Z$ defines a global forward solution. Comparing with $Q=0$ by variation of constants gives $Q=O(z^{-1})$. For each polynomial truncation $P_N(z)=\sum_{k=1}^N q_k(-z)^{-k}$, the residual $P_N'-g(z,P_N)$ is $O(z^{-N-1})$. For sufficiently large $z$ both profiles are inside the strip. The analogous comparison gives $Q-P_N=O(z^{-N-1})$, since convolution of a power-decaying forcing against $e^{-\kappa(z-v)}$ has the same power order. For two actual profiles the mean $\partial_Qg$ on the interval joining them is $-1/8+\alpha_1/z+O(z^{-2})$ using their first coefficient. Integrating the exact difference equation proves (8.21). Uniqueness for an initial value makes $C$ nonzero for distinct profiles.
For (2), let $\widehat Q(-v)=\sum_{k\ge1}r_k v^k$. Equation (8.6) gives
$r_1=4-n,\qquad
 r_{k+1}=8(k+1)r_k+4(k+1)\sum_{i=1}^{k-1}r_i r_{k-i}.$(8.24)
The convolution term follows by symmetrizing the coefficients of $\widehat Q(-v)\frac{d}{dv}\widehat Q(-v)$. For $0<n<4$ all $r_k$ are positive and $r_k\ge(4-n)8^{k-1}k!$. Hence the Borel Taylor series has radius at most $1/8$. The slit-plane construction in Theorem 21 gives radius at least $1/8$ and continuation through every point of the circle except $-1/8$. Analytic continuation through that remaining point would give a larger disc, a contradiction. The proof establishes divergence and the singular point for this range without assuming an exact factorial equivalent or a nonzero amplitude fit. For $n=4$ the same recurrence gives $r_k=0$ for every $k$, although (1) still gives distinct real solutions beyond all powers.
For (3), substitute (8.22) in (8.5). Here $L=-n\xi$ and $dt/dr=\sqrt{n\alpha'|U|}/r$, so $a(t)=a_0\exp(t/\sqrt{n\alpha'|U|})$ for time increasing with $r$. The change to (8.6) degenerates on this solution because $\zeta=-1/n$ is constant. In $v=(W-1)/\xi$ and $q=1+Q$ the original system is
$\frac{dv}{d\log|\xi|}=-qv,\qquad
\frac{dq}{d\log|\xi|}=\frac{n-4q^2+(q-1)v}{8}.$
Its Jacobian at $(v,q)=(n,0)$ is $\left(\begin{smallmatrix}0&-n\\-1/8&n/8\end{smallmatrix}\right)$ and has characteristic polynomial $\mu^2-(n/8)\mu-n/8$. This proves (8.23) and the existence of a local stable manifold.

Numerical trajectories from opposite sides of the de Sitter stable curve illustrate departure toward the small-$v$ regime or toward large negative $q$ for $n=1,2,3$ (Script 05). These computations sample the phase portrait at finite integration times. Global matching of either fate to specified boundary data for the dressed target is a separate problem.
