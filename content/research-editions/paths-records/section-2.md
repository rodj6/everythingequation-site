Follow the particles without coupling any detectors. Symmetry reduces the motion to a sign history whose whole joint law can be calculated.

Let $n\ge2$. On $(-b_i,b_i)$ take the Dirichlet Hamiltonian $H_i=-\partial_i^2/(2m_i)+V_i$, with $m_i,b_i>0$ and smooth real even potential on the closed interval. Let $g_i$ be its positive normalized ground state, $e_i$ its normalized first excited state, real and positive on $(0,b_i)$. They are even and odd respectively by one-dimensional oscillation theory. Write $\Delta_i>0$ for the energy gap and set
$\Omega=\sum_i\Delta_i,\qquad w_i=\Delta_i/\Omega,\qquad
 c_i=\int g_i|e_i|\dd x,\qquad A=2ab\prod_i c_i .$
Here $a,b>0$, $a^2+b^2=1$. We omit a global phase from the solution of the uncoupled Schrödinger equation and write
$\Psi_t=aG-b e^{-\ii\Omega t}E,\qquad
 G(x)=\prod_i g_i(x_i),\quad E(x)=\prod_i e_i(x_i).$(2.1)
The balanced case is a spatial Greenberger–Horne–Zeilinger (GHZ) state. A different initial relative phase amounts to shifting the time origin. Use quantum equilibrium $Q(0)\sim|\Psi_0|^2\dd x$ and evolve by
$\dot Q_i(t)=\frac{1}{m_i}\operatorname{Im}
 \frac{\partial_i\Psi_t}{\Psi_t}(Q(t)).$(2.2)
Put $S_i(t)=\sgn Q_i(t)$. We may set $\sgn 0=0$ on a crossing. At any fixed time that event is null.
Theorem 2.1 (Law of all sign histories)
 Almost every configuration has a global trajectory of period $2\pi/\Omega$ (possibly with a smaller period). Its signs have the following law.

(1) With probability $1-A$ take $n$ independent fair signs and keep each constant.

(2) With probability $A$ draw an index $J$ with $\Prob(J=i)=w_i$. Independently draw $\xi$ uniformly on $[-1,1]$ and independent fair signs $\eps_j$ for $j\ne J$. Set
$S_j(t)=\eps_j\quad(j\ne J),\qquad
 S_J(t)=\Big(\prod_{j\ne J}\eps_j\Big)\sgn(\xi-\cos\Omega t).$(2.3)

In particular, in the second case the same particle crosses twice per period. For all $s,t$,
$\Prob\{S_i(s)\ne S_i(t)\}
   =\tfrac12 A w_i|\cos\Omega t-\cos\Omega s|.$

The random choices in this description represent the law induced by the initial configuration. They add no noise to the motion. We first record a version of the standard current argument [9] that also applies to the detectors below.
Lemma 2.2 (Equivariance on a bounded rectangle)
 Let a normalized wave be smooth on the closed rectangle over every compact time interval, vanish on its walls and obey the continuity equation with density $\rho=|\Psi|^2$ and currents $j_i=\operatorname{Im}(\overline\Psi\,\partial_i\Psi)/m_i$. Then (2.2) has a unique global solution for almost every initial condition in equilibrium, with density $\rho_t$ at each time.

Proof
Off the nodes the velocity $v=j/\rho$ is smooth. Until exit from this open set, the Jacobian identity $\rho_t(Q(t))\det DQ(t)=\rho_0(Q(0))$ follows by differentiation, where the derivative is in the initial position. Uniqueness gives injectivity, so the density of surviving paths is bounded by $\rho_t$. On a bounded forward time interval the expected total variation of $\log\rho_t(Q(t))$ up to exit is at most
$\int\!\!\int_{\rho>0}\left(|\partial_t\rho|+
    \sum_i\frac{|j_i\partial_i\rho|}{\rho}\right)\dd x\dd t
 \ \le\ \int\!\!\int\left(|\partial_t\rho|
              +\sum_i 2|\partial_i\Psi|^2/m_i\right)\dd x\dd t<\infty .$
This estimate follows first on compact exhaustions and then by monotone convergence. A finite maximal time entails a sequence approaching a node or wall by compactness and local continuation. There $\log\rho$ tends to $-\infty$, which the estimate excludes almost surely. The reverse argument covers negative time. Intersect over integer horizons. Conservation of total mass upgrades the surviving-density bound to equality.

2.1 Ordering the particles
Define $r_i=e_i/g_i$ and let $W_i=g_i e_i'-e_i g_i'$. The eigenvalue equations and the boundary conditions give
$W_i'=-2m_i\Delta_i g_i e_i,\quad
 W_i(b_i)=0,\qquad W_i(0)=m_i\Delta_i c_i .$(2.4)
Thus $W_i$ is even and positive in the interior and $r_i'=W_i/g_i^2>0$. Define the even function
$h_i(x)
  :=m_i\int_0^x\frac{r_i(u)}{r_i'(u)}\dd u
  =-\frac{1}{2\Delta_i}\log\frac{W_i(x)}{W_i(0)} .$(2.5)
It increases strictly from zero to infinity as $|x|$ runs from zero to $b_i$. For a box of length $\pi$, $r_i(x)=2\sin x$ and $h_i(x)=-m_i\log\cos x$.
Set $R=\prod_i r_i$ and $D=a^2+b^2 R^2-2abR\cos\Omega t$. Direct differentiation gives
$v_i=\frac{ab\sin\Omega t}{m_i D}\,\partial_i R,\qquad
 \frac{\mathrm d}{\mathrm dt}h_i(Q_i(t))=
       \frac{abR\sin\Omega t}{D}.$(2.6)
The second identity uses $h_i'\partial_i R=m_i R$ even when a coordinate vanishes. Differences $h_i-h_j$ therefore stay constant, as in [8]. With probability one the initial values have a unique minimum, since ties have Lebesgue measure zero. Call its index $I$. Only $Q_I$ can cross the midpoint.
The velocity reverses sign under time reflection about each $k\pi/\Omega$, $k\in\mathbb Z$. Uniqueness through these times on the full-measure set from Lemma 2.2 implies reflection symmetry of the trajectories and hence periodic return. On the first open half-period, $R(Q(t))$ is nondecreasing since
$\dot R=\frac{ab\sin\Omega t}{D}\sum_i(\partial_i R)^2/m_i .$
Every zero is a strict crossing since all other coordinates are nonzero and $r_I'(0)>0$. Almost surely neither endpoint is a crossing. Thus the parity $P(t)=\prod_i S_i(t)$ can only change from $-1$ to $+1$ on that half-period.
2.2 The distribution of the crossing index
Proof of Theorem 2.1
Under the auxiliary probability measure
$\dd\mu(x)=\prod_i\frac{g_i(x_i)|e_i(x_i)|}{c_i}\dd x_i$
the variables $h_i$ are independent exponentials of rates $2\Delta_i$. Indeed for $0\le x<b_i$, (2.4) gives
$\mu\{|x_i|>x\}=\frac{2}{c_i}\int_x^{b_i}g_i e_i\dd u
      =\frac{W_i(x)}{W_i(0)}=e^{-2\Delta_i h_i(x)}.$
Consequently $\mu(I=i)=\int_0^\infty 2\Delta_i e^{-2\Omega u}\dd u=w_i$. This auxiliary probability need not equal the equilibrium probability of having the smallest $h_i$.
The index can be evaluated at any time along the flow. Integrate $P(t)\mathbf1_{\{I=i\}}$ against the instantaneous density. The $G^2$ and $E^2$ terms vanish by reflection, while $P GE=G|E|$ almost everywhere. Equivariance gives
$\E[P(t)\mathbf1_{\{I=i\}}]=-A w_i\cos\Omega t .$(2.7)
Subtracting the value at zero and dividing by two gives $A w_i(1-\cos\Omega t)/2$ for the probability of index $i$ and a crossing by time $t$ in the first half-period. Its endpoint value is $A w_i$. Conditional on such a crossing, the cosine of its time in phase units is uniform on $[-1,1]$. The paths with index $i$ and no crossing have balanced parity, since the crossing paths account for the entire expectation at zero in (2.7).
Reflecting any even number of coordinates preserves the wave and acts equivariantly on the flow. With $I=i$ this group acts transitively on the remaining $n-1$ signs, fixing the entire parity history. Thus those signs are independent and fair conditional on $I$ and that history. Reflection in time now gives (2.3) on all periods, and the uniform threshold gives the stated probability of a sign change.
