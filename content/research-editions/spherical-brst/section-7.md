At finite radius the mode equation can be solved on the undressed target. Interpreting that solution as a scattering law requires a specified analytic continuation.

The large-radius expansion can be compared with two finite-radius problems on the undressed Scheme C target. The first is the separated level-zero constraint on $R>0$. The second is the scattering problem for a transverse Jacobi mode along a specified ray of the analytic $n=1$ extension.
Theorem 17 (Whittaker separation on the undressed target)
 Consider $d\chi_1^2-dt^2+R(t)^2\sum_{i=1}^n(df^i)^2$ on $R>0$, with $dR/dt=s/\sqrt{R^2+s^2}$ and dilaton $\Phi=s\chi_1/\alpha'+\Phi_0(R)$ from Theorem 4. The level-zero constraint $-\frac{\alpha'}{2}\Box\Psi+\alpha'\nabla\Phi\cdot\nabla\Psi=2\Psi$ separates under $\Psi=e^{\kappa\chi_1+ik_f\cdot f}y(R)$ into
$y''+\frac1R y'+\left[\frac{e R^2}{s^2}+e+\frac{k^2}{s^2}+\frac{k^2}{R^2}\right]y=0,
 \qquad e=\frac{2}{\alpha'}\left(s\kappa-\frac{\alpha'\kappa^2}{2}-2\right),\qquad k=|k_f|.$(7.1)
At fixed $(s,e,k)$ the equation has no explicit $n$ dependence.

(1) The Einstein potential $-\frac12\Lambda^2$ has $\kappa=2/s$, $k=0$, $e=-4/s^2$, and $y=e^{R^2/s^2}$, up to a constant multiplier. In the $\chi_1$ Fourier representation of the dilaton-weighted measure, the generalized modes have $\kappa=s/\alpha'+ip$, $p\in\mathbb R$, so $e=p^2-n/(6\alpha')=4\pi(k_1^2-n/12)$ in the quantum normalization. The asymptotic radial clock frequency for $e>0$ is $\sqrt e$, in agreement with the level-zero shell (3.19).

(2) For $e>0$, set $Z=\sqrt e\,R^2/s$, $z=iZ$, and $y=R^{-1}W(z)$. The Whittaker parameters are
$\kappa_W=-i\eta,\qquad \mu_W=\pm ik/2,\qquad
    \eta=\frac{e s^2+k^2}{4s\sqrt e}\ge k/2 .$(7.2)
For $k>0$ the near-horizon modes have leading powers $R^{\pm ik}$. For $k=0$ the repeated root gives a regular mode and a logarithmic mode. The two large-$R$ clock modes have leading phases $\exp[\mp i(Z/2+\eta\ln Z)]$ and amplitudes proportional to $R^{-1}$.

(3) Let $k>0$ and select the horizon mode $R^{-ik}$ up to normalization. The ratio of absolute fluxes of its positive-exponent and negative-exponent large-$R$ components in the two modes just defined is
$\mathcal R=e^{-\pi k}\frac{\cosh\pi(\eta-k/2)}{\cosh\pi(\eta+k/2)}
       = e^{-2\pi k}\left[1+O(e^{-2\pi(\eta-k/2)})\right]
       \quad(\eta-k/2\longrightarrow\infty).$(7.3)
Selecting the conjugate horizon mode inverts the ratio.

Proof
The inverse radial coefficient is $G^{RR}=-s^2/(R^2+s^2)$ and $\sqrt{|G|}=R^n\sqrt{R^2+s^2}/s$. The combination $\Phi'_0-n/(2R)=-(2R^2+s^2)/[2R(R^2+s^2)]$ gives
$-\frac{1}{\sqrt{|G|}}\partial_R(\sqrt{|G|}G^{RR}y')+2G^{RR}\Phi'_0 y'
   =\frac{s^2}{R^2+s^2}\left(y''+\frac1R y'\right).$
Adding the separated $\chi_1$ and fibre contributions yields (7.1). The Einstein profile follows by substitution, and conjugating the $\chi_1$ weight $e^{-2s\chi_1/\alpha'}$ to constant measure gives the stated Fourier modes. The substitution $y=R^{-1}W(z)$ gives $W''+[-1/4-i\eta/z+(1+k^2)/(4z^2)]W=0$. Frobenius exponents at $R=0$ and the principal large-argument Whittaker asymptotic $W_{\kappa_W,\mu_W}(z)\sim e^{-z/2}z^{\kappa_W}$ give item (2) [27, §§ 13.14, 13.19]. The logarithmic term in the large-radius phase is retained even though its $t$-derivative vanishes as $R\to\infty$.
For item (3), put $\mu_W=-ik/2$ and choose the rotation $ze^{-i\pi}=-iZ$. The connection formula [27, Eq. 13.14.32] gives
$\begin{aligned}\frac{M_{-i\eta,-ik/2}(z)}{\Gamma(1-ik)}
 &=\frac{i e^{-\pi(\eta-k/2)}}{\Gamma(\frac12-i\eta-ik/2)}W_{-i\eta,-ik/2}(iZ)\\
 &\quad+\frac{e^{-\pi\eta}}{\Gamma(\frac12+i\eta-ik/2)}W_{i\eta,-ik/2}(-iZ).\end{aligned}$
The two $W$ solutions are conjugates since $W_{\kappa,\mu}=W_{\kappa,-\mu}$. Their absolute fluxes for the conserved current $R\,\mathrm{Im}(\bar y y')$ are therefore equal. The gamma modulus identity $|\Gamma(\frac12+ix)|^2=\pi/\cosh(\pi x)$ yields (7.3).

Remark 7.1 (Dressing and flux prescription (Caveat C5))
 The flux ratio uses a specified near-horizon mode and the large-radius frequency basis for the undressed level-zero operator. It does not count matter particles. The invariant-gauge dressing of Theorem 19 depends on $U$, and $u$ depends on both $\chi_1$ and $R$ in the undressed chart. The proof of separation therefore applies only to the undressed model. The scale $\alpha'/(R^2+s^2)$ reaches $6/(24-n)$ as $R\to0$ and gives no small-radius parametric suppression for fixed $n$. Oscillator and dressed wave-equation corrections are outside this calculation.

Proposition 18 (Analytic $n=1$ extension and high-frequency Jacobi scattering)
 Take the undressed $n=1$ metric $-dt^2+R(t)^2df^2$ with $t(0)=0$ and noncompact $f$. Continue the timelike ray of fixed $f$ through the Milne bifurcation point, with signed $t=v\tau$ and $v>0$. Put $t=s\theta$, $R=s\varrho$, and $J=js/v=jQ/k_T>0$. The transverse Jacobi oscillator has the scattering equation
$x_{\theta\theta}+(J^2+V(\theta))x=0,\qquad
 V(\theta)=(1+\varrho(\theta)^2)^{-2},\qquad
 \theta(\varrho)=\tfrac12[\varrho\sqrt{1+\varrho^2}+\arsinh\varrho].$(7.4)
Here $\int_{\mathbb R}V\,d\theta=2$ and $V(\theta)\sim1/(4\theta^2)$. The asymptotic plane-wave prescriptions at $\theta=\pm\infty$ give a Bogoliubov coefficient with
$|\beta(J)|=3^{1/6}\Gamma(\tfrac23)(2J)^{-2/3}e^{-\pi J/2}
      [1+O(J^{-2/3})],
 \qquad |\beta(J)|^2 \sim 1.049494\ldots\,J^{-4/3}e^{-\pi J}.$(7.5)
The metric extends analytically through $R=0$ in Milne coordinates. Its continuation into $R^2<0$ has real curvature singularities at $R^2=-s^2$, corresponding to the first complex branch points $\theta=\pm i\pi/4$ of the Jacobi potential.

Proof
The exact warped curvature is $-R''(t)/R(t)=s^2/(R^2+s^2)^2$. In a parallel frame along the ray the mode equation is $\ddot x+[j^2+v^2s^2/(R^2+s^2)^2]x=0$ in $\tau$, giving (7.4). Changing variables to $\varrho$ evaluates the integral as $\int_{\mathbb R}(1+\varrho^2)^{-3/2}d\varrho=2$ and gives the tails.
Write $b=\pi/4$ and continue $\theta(\varrho)$ to $|\mathrm{Im}\,\varrho|<1$. Its derivative $\sqrt{1+\varrho^2}$ has positive real part there, so integration along a straight chord proves injectivity. For $\varrho=x+iy$,
$\mathrm{Im}\,\theta(x+iy)=\int_0^y \mathrm{Re}\sqrt{1+(x+iu)^2}\,du,\qquad
 \mathrm{Re}\sqrt{1+(x+iu)^2}\ge\sqrt{1-u^2}\quad(|u|<1).$
Each horizontal line $|\mathrm{Im}\,\theta|<b$ thus lifts to a graph $y=y(x)$, and its real coordinate is strictly increasing in $x$ by the Cauchy–Riemann equations. The real coordinate tends to $\pm\infty$ at the two ends since $\theta(x+iy)$ grows as $\mathrm{sgn}(x)x^2/2$ in real part, uniformly for $|y|\le1$. This proves holomorphy of $V$ on the physical inverse branch in the strip. On its upper boundary the only singularity is at $\theta=ib$. Integrating $\theta'=\sqrt{1+\varrho^2}$ near $\varrho=i$, and fixing the branch on $\theta=i(b-d)$ with $d>0$, gives
$V(\theta)=3^{-4/3}(b+i\theta)^{-4/3}+O(|\theta-ib|^{-2/3}).$
This is a local Puiseux expansion, so the derivative of the remainder is $O(|\theta-ib|^{-5/3})$. The estimates are uniform away from the lower boundary near $\theta=-ib$. At infinity, $V=O(|\theta|^{-2})$ and $V'=O(|\theta|^{-3})$ uniformly on the upper half of the strip, by the inverse equation. If $V_b=3^{-4/3}(b+i\theta)^{-4/3}$ and $0<d<b/2$, then
$\|V(\,\cdot+i(b-d))\|_1=O(d^{-1/3}),\qquad
 \|(V-V_b)'(\,\cdot+i(b-d))\|_1=O(d^{-2/3}).$
To control the Born approximation at the exponentially small scale, take the right Jost function $e^{iJz}m(z)$ and solve the horizontal Volterra equation
$m(z)=1-\frac1{2iJ}\int_0^\infty(e^{2iJu}-1)V(z+u)m(z+u)\,du.$
On each closed substrip the iterated integrals converge locally uniformly, with the $k$-th iteration bounded by $(\|V\|_1/J)^k/k!$ on its horizontal line. This yields a holomorphic solution with $\|m-1\|_\infty\le e^{\|V\|_1/J}-1$. The opposite-frequency coefficient on the left is $-\frac1{2iJ}\int_{\mathbb R}e^{2iJz}V(z)m(z)\,dz$. Move the contour to $\mathrm{Im}\,z=b-J^{-1}$, using the decay at horizontal infinity. There $\|V\|_1=O(J^{1/3})$, so replacing $m$ by $1$ changes the coefficient by $O(J^{-4/3}e^{-2Jb})$.
In the resulting first Born integral, the transform of the model term is
$\int_{\mathbb R} e^{2iJx} V_b(x)\,dx
    =\frac{2\pi\,3^{-4/3}}{\Gamma(4/3)}(2J)^{1/3}e^{-2Jb},$
by the Laplace representation of $(b+ix)^{-4/3}$ and Fourier inversion. For the remainder, move to the same contour and integrate by parts once. Its absolute contribution to the integral is $O(J^{-1/3}e^{-2Jb})$ by the derivative estimate. These bounds give (7.5), with $\frac{2\pi\,3^{-4/3}}{\Gamma(4/3)}=3^{1/6}\Gamma(2/3)$. Wronskian conservation identifies the magnitude of the opposite-frequency coefficient with the Bogoliubov coefficient for the two specified asymptotic bases.
Finally, $t^2$ is analytic in $R^2$ with unit derivative at $R^2=0$, and $R^2-t^2=O(t^4)$. In $X^\pm=t e^{\pm f}$ one has
$-dt^2+R^2df^2=-dX^+dX^-+
  \frac{R^2-t^2}{4t^4}(X^-dX^+-X^+dX^-)^2,
 \qquad t^2=X^+X^- .$
This extends nondegenerately to a neighborhood of the axes at the bifurcation point and along the negative-$t^2$ branch while $-s^2<R^2<0$. The hyperbolas $X^+X^-=-\pi^2s^2/16$ are reached at $\varrho=\pm i$, where curvature and $\Phi_0=-\frac14\ln(R^2+s^2)+\mathrm{const}$ diverge. Their proper distance along the continued constant-rapidity spacelike ray is $\pi s/4$.

Remark 7.2 (Numerical scattering check)
A direct contour integration of (7.4) gives $|\beta|^2\approx4.60\times10^{-4}$, $4.74\times10^{-10}$, and $1.80\times10^{-68}$ at $J=2,6,48$. The corresponding ratios to the leading amplitude in (7.5) are approximately $0.769$, $0.869$, and $0.963$. Script 08 gives the finite-interval prescriptions and checks their endpoint sensitivity.

Remark 7.3 (Continuation and perturbative control (Caveat C6))
 The scattering prescription concerns the classical-form Jacobi equation on a chosen smooth ray. The one-loop first dressing can preserve the intrinsic relation between $R$ and proper time on the reference surface without preserving ambient curvatures there. For example, at $U=0$ use the first-order base $d\chi_1^2+g_{rr}\,dr^2$, where $g_{rr}=-(r^2+s^2)/s^2-\alpha' U B_{rr}^{(0)}$. The normalized radial–fibre curvature is $-(\partial_r g_{rr})/(2rg_{rr}^2)$, with the derivative at fixed $\chi_1$. Since $\partial_r U|_{\chi_1}=r/s^2$ and $B_{rr}^{(0)}=3r^2/(r^2+s^2)^2$, its first correction on the reference surface is $3\alpha'r^2s^2/[2(r^2+s^2)^4]$. It scales as $(\theta-ib)^{-8/3}$ and dominates the undressed term as $\theta\to ib$. The proof of (7.5) therefore gives no uniform dressed-core asymptotics. Data restricted to the past Milne wedge are insufficient for a full wave-equation solution in the future wedge. Such a solution needs an appropriate larger Cauchy domain or additional characteristic data and a specified treatment of any singular boundary reached by that domain.
