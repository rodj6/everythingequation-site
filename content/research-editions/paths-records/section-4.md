A position record takes time to form. Local potentials let us follow that process and bound the calibration error of a physical pointer.

We now specialize to boxes of length $\pi$. A measurement at an assigned time $t$ means a local procedure starting at $t$ whose final binary pointer has the position-sign probabilities for the input at $t$. Calibration will hold on the entire subspace $\mathcal L=\spn\{g,e\}$, where $g,e$ are the two box modes above. In particular the procedure can be tested with inputs other than the GHZ state.
Theorem 4.1 (Local calibration)
 For a system box of mass $m>0$, a second Dirichlet box and smooth real time-dependent multiplication potentials suffice to realize the two effects
$\left.\Pi_{\mathcal L}\frac{I\pm S}{2}\right|_{\mathcal L}
      =\frac12\begin{pmatrix}1&\pm c\\ \pm c&1\end{pmatrix},
 \qquad c=\frac{8}{3\pi},$(4.1)
by the final side of the second particle. The pulses have positive duration and finite strength. For any finite time grid $0,L,\ldots,NL$, $L>0$, the same initial pointer state, masses, pulse shapes and common final read time work for every choice of grid time. Only the pulse start times shift.
Independent copies for identical system boxes at different sites give $P_{\reco}$ for every input supported on $\bigotimes_i\mathcal L_i$, with $P_{\reco}$ understood as the corresponding Born law. In particular one choice of apparatus works for all eight choices of early or late readings at three identical sites for any fixed delay $s>0$.

The Hamiltonian is the sum of the kinetic energies and the local potentials within each pair. The guidance velocities can still depend on the entire configuration through the entangled wave. The full configuration follows (2.2). We use no collapse rule. The proof starts with a calculable short-pulse limit, then solves the two real calibration equations at positive duration.
4.1 A pointer with a common read time
Use a pointer coordinate $y$ of mass $M$ in $(-\pi/2,\pi/2)$. Let $J$ reflect $y$ and $U_M$ be its free propagator. The Dirichlet eigenvalues are $k^2/(2M)$ for $k=1,2,\ldots$. Odd $k$ give even functions of $y$, even $k$ odd functions. Thus
$U_M(4\pi M)=I,\qquad
 U_M(\pi M)=\frac{1-\ii}{2}I-\frac{1+\ii}{2}J.$(4.2)
These are full and fractional revivals [10].
Take a normalized real even $\phi\in C_c^\infty$ supported away from zero in the pointer interval. At the nominal sensing time the freely prepared pointer will be $\phi$. Let $h$ be smooth, odd, bounded by one in absolute value, constant near the walls and equal to $\sgn y$ on a neighborhood of the support of $\phi$. For $0<\delta<\pi/2$ choose $f_\delta$ smooth, odd, nondecreasing, equal to $\sgn x$ when $|x|\ge\delta$. First consider multiplication at the sensing time by
$e^{-\ii F},\qquad F(x,y)=\gamma f_\delta(x)h(y),\qquad \gamma=\pi/4 .$(4.3)
After free pointer evolution for $\pi M$, (4.2) gives the pointer amplitude at fixed $x$ as
$-\ii\bigl(\cos\beta+\sgn(y)\sin\beta\bigr)\phi(y),
 \qquad \beta=\gamma f_\delta(x).$
Here and below any free system evolution after the interaction can be removed from the pointer expectation by unitarity. The expected pointer sign at fixed $x$ is $\sin(2\beta)$. Thus its effective observable is multiplication by $a_\delta=\sin(\pi f_\delta/2)$. The compression has zero diagonal and off-diagonal $c_\delta$ with
$c_\delta=\langle g,a_\delta e\rangle,\qquad
 0\le c-c_\delta\le4\delta^2/\pi.$(4.4)
Indeed the loss is confined to $|x|\le\delta$, where $|ge|\le 4|x|/\pi$ and $|S-a_\delta|\le1$. The ideal sharp limit implements the sign on the whole box at the level of probabilities.
Let $t_{\rm d}\ge0$ be a fixed delay from the assigned time to the start of sensing. We first take $t_{\rm d}=0$ and later allow preparatory controls during this delay. For the grid in Theorem 4.1 choose
$M=L/(4\pi),\quad \phi_{\rm in}=U_M(-t_{\rm d})\phi,\qquad
 T=t_{\rm d}+NL+\pi M .$(4.5)
The pointer is ready at $t+t_{\rm d}$ for every permitted $t$. The excess free time at the end consists of whole periods. This remains true for a fixed sensing duration $\tau<\pi M$ in the sense that the remaining free pointer propagator is always $U_M(\pi M-\tau)$. For a single specified, possibly nonlattice schedule one can instead choose any sufficiently late $T$ and set $M_i=(T-t_i-t_{{\rm d},i})/\pi$, preparing each pointer backwards from its own sensing time. The grid version avoids any such setting-dependent preparation. The common-grid joint construction here uses identical system masses.
4.2 A quantitative approximation
To implement a phase of spatial profile $F$ at start time $t_0$, use the potential
$V(s,x,y)=\tau^{-1}b_0((s-t_0)/\tau)F(x,y)$(4.6)
with $b_0\ge0$ smooth of integral one, supported in $[0,1]$, flat at both endpoints. Write $H_0$ for the free pair Hamiltonian. For a smooth Dirichlet input $\chi$, the actual pulse propagator $U_F^\tau$ satisfies
$\|(U_F^\tau-e^{-\ii\tau H_0}e^{-\ii F})\chi\|
 \le 2\tau\sup_{0\le q\le1}\|H_0 e^{-\ii q F}\chi\|.$(4.7)
Indeed use as trial solution $e^{-\ii q(s) F}\chi$, with $q(s)$ the accumulated pulse fraction. Integrating the residual by unitarity gives one copy of the bound without the factor two. Free evolution of the final phased vector for time $\tau$ costs at most the same amount. This comparison keeps all subsequent start times fixed.
For (4.3), a normalized input in $\mathcal L\otimes\phi$ gives the following upper bound on the supremum, valid also with spectator factors.
$K_\delta=
 \frac{4+4\gamma\|f_\delta'\|_\infty+
 \gamma\|f_\delta''\|_\infty+\gamma^2\|f_\delta'\|_\infty^2}{2m}
 +\frac{\|\phi''\|_2}{2M}.$
This follows by the product rule, the bounds $2,4$ for the first and second derivative norms on $\mathcal L$, and constancy of $h$ on each part of the packet. With $t_{\rm d}=0$, telescoping over local pairs, followed by the binary measurement, gives for arbitrary joint inputs on the mode spaces
$\TV(P_{\rm pulse},P_{\reco})\le
 \sum_i\bigl(2\tau_i K_{\delta_i}+2\delta_i^2/\pi\bigr).$(4.8)
For the first term, the distance between outcome laws is at most the norm difference of unit vectors by Cauchy–Schwarz applied to the measured components, with purification for mixed inputs. For the second, substitute one binary effect pair at a time. Condition on the results at all other sites. The variation in the remaining binary law is at most the norm of the change in its positive effect, $(c-c_{\delta_i})/2$. For rescaled fixed profiles and fixed masses, $\delta=\tau^{1/4}$ gives an $O(\sqrt\tau)$ bound at fixed $n$.
4.3 Exact calibration at positive duration
Proof of Theorem 4.1
Use dimensionless system time $s=t/(2m)$ for the ideal controls and write $U(s)=\exp(-\ii s(-\partial_x^2))$. The sensing delay will be $t_{\rm d}=2m d$, where $d=2\pi/3$. Set $d_2=\pi/4$ and $V(x)=\cos 2x$. Apply two preliminary phase controls, of strengths $u,v$, at dimensionless offsets $0,d-d_2$ from the assigned time. For ideal instantaneous controls the system propagator up to sensing is
$\mathcal U(u,v)=U(d_2)e^{-\ii vV}U(d-d_2)e^{-\ii uV}.$
The sharp ideal pointer then gives the complex response $z(u,v)=\langle \mathcal U(u,v)g,S \mathcal U(u,v)e\rangle$. Since $3d=2\pi$ we have $z(0,0)=c$. Reflection gives zero diagonal. For the finite pulses this conclusion still holds: simultaneous reflection of $x,y$ preserves the Hamiltonian, the initial pointer is even, and the pointer sign is odd. Thus the single complex number suffices.
For a control with remaining time $\ell=d$ or $d_2$, the corresponding first derivative at zero is
$\frac{\ii c}{2}\left(1-\frac35 e^{8\ii\ell}
                          -\frac25 e^{-12\ii\ell}\right).$(4.9)
To see this, write $g_3=\sqrt{2/\pi}\cos3x$ and $e_4=\sqrt{2/\pi}\sin4x$. Then $Vg=(g+g_3)/2$, $Ve=e_4/2$. Integration gives $\langle g_3,Se\rangle=-3c/5$ and $\langle g,Se_4\rangle=2c/5$. Differentiating the bra and ket yields (4.9) with energy differences $9-1$ and $16-4$. In real and imaginary coordinates the derivative matrix is
$J_0=c\begin{pmatrix}-3\sqrt3/20&0\\9/20&2/5\end{pmatrix},$
which is invertible.
Replace the two preliminary phases and the sensing phase by (4.6) in physical time, with profiles $uV,vV,F$, respectively. Choose the common duration $\tau$ smaller than both start-time spacings and $\pi M$. Let $z_{\delta,\tau}(u,v)$ denote the actual off-diagonal pointer response. On any fixed compact disk of controls it is continuous by the unitary perturbation formula. Uniformly on that disk,
$\lim_{\delta\downarrow0}\limsup_{\tau\downarrow0}
     \sup_{(u,v)\,\text{in the disk}} |z_{\delta,\tau}(u,v)-z(u,v)|=0 .$(4.10)
For fixed $\delta$, telescope the three substitutions in (4.7), using the ideal inputs up to each substitution. They have uniformly bounded second derivatives because free evolution preserves the Dirichlet graph norm and smooth phase multipliers are bounded in that norm uniformly on the disk. For the remaining ideal response, $a_\delta\to S$ strongly by dominated convergence. Boundedness makes convergence uniform on the compact sets of vectors $\mathcal U(u,v)g,\mathcal U(u,v)e$. This proves (4.10) in the indicated order.
Identify $\C$ with $\R^2$. For $p=(u,v)$ choose any sufficiently small radius $\eta>0$ so that $\|J_0^{-1}(z(p)-c)-p\|\le\eta/2$ throughout the closed disk of radius $\eta$, by differentiability. Choose $\delta$ and then $\tau$ positive so that the change in $J_0^{-1}(z(p)-c)$ is at most $\eta/2$. The continuous map
$p\longmapsto p-J_0^{-1}(z_{\delta,\tau}(p)-c)$
takes the disk into itself. A Brouwer fixed point realizes $z_{\delta,\tau}=c$ exactly. The two preliminary integrated strengths can therefore be made arbitrarily small. The peak potentials are finite for each realization and need not stay bounded as $\tau\downarrow0$.
Finally, the full wave is smooth up to the walls. Extend it oddly across each wall to a torus, extending potentials evenly. The phase profiles are flat there or, for $\cos2x$, even about each wall. The initial finite system modes and the freely propagated pointer packets have smooth odd extensions. Free evolution preserves each Sobolev norm, and multiplication by these smooth potentials is bounded on each Sobolev space on finite time intervals. The integral equation and Gronwall's inequality thus preserve smoothness and the wall symmetries. Lemma 2.2 gives the joint pointer law from the final wave. Pair propagators factor across sites, so pulling the final signs back through them gives exactly the tensor product of the local effects (4.1), conjugated by the free evolution to the assigned times. This holds for entangled inputs and extends by linearity to statistical mixtures.

In particular the right side of (1.1) for the records follows from a single evolving wave on six coordinates. Neither feedback from the actual coordinates into the wave equation nor a projection of the wave at the earlier time is needed. The design uses a prescribed read time. It does not claim indefinitely stable memory, a unique measurement instrument, or one apparatus with fixed parameters for a continuum of delays.
