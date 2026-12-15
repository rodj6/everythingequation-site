Change the calibration representation and the kinetic block changes with it. The potential equation and the pairing on free relative cohomology provide two separate checks on the critical construction.

To expose the exact role of the Fock-space norm signature, consider $N$ bosonic fields $X^a$ with conjugate momenta $P_a$ ($a = 1,\dots,N$), energy signs $\sigma_a = \pm 1$ ($\eta = \mathrm{diag}(\sigma_a)$), and a constant improvement (shift) vector $s^a$. Define the chiral currents and generators
$\mathcal{J}^a_\pm := \frac{1}{\sqrt{2}}\big(\eta^{ab} P_b \pm X^{a\prime}\big), \qquad
  \mathcal{T}_\pm := \frac{1}{2}\eta_{ab}\mathcal{J}^a_\pm\mathcal{J}^b_\pm \mp \frac{1}{\sqrt{2}} s_a\mathcal{J}^{a\prime}_\pm,$(3.1)
so that $H = \mathcal{T}_+ + \mathcal{T}_- = \sum_a \sigma_a[\frac{1}{2}(P_a^2 + X_a'^2) - s_a X_a'']$ and $D = \mathcal{T}_+ - \mathcal{T}_- = P_a X^{a\prime} - s^a P_a'$. Quantize each field in a Fock representation with norm sign $\nu_a = \pm 1$, and set $\gamma^{ab} := \nu_a\delta^{ab}$ and $\kappa_a := \sigma_a\nu_a$. Then the equal-time commutators carry $\eta$, $[\mathcal{J}^a_\pm(x), \mathcal{J}^b_\pm(y)] = \pm i\hbar\eta^{ab}\delta'(x-y)$, while the two-point contractions carry $\gamma$:
$\langle \mathcal{J}^a_\pm(x)\mathcal{J}^b_\pm(y) \rangle = -\frac{\hbar}{2\pi}\frac{\gamma^{ab}}{(x - y \mp i\kappa_a 0)^2},
  \qquad
  \langle \mathcal{J}^a_\pm(x) X^b(y) \rangle = \mp \frac{\hbar}{2\sqrt{2}\pi}\frac{\gamma^{ab}}{x - y \mp i\kappa_a 0}.$(3.2)
In Scheme P, the negative-energy field has $(\sigma,\nu) = (-,+)$, so $\gamma = \delta$ (Euclidean contractions). In Scheme C, every field has $\nu_a = \sigma_a$ ($\kappa_a = +1$), so $\gamma = \eta$ (Lorentzian contractions).
Theorem 3 (First-order local vertex theorem)
 Write $\delta^\pm_\xi := \frac{i}{\hbar}[\pm\mathcal{T}_\pm(\xi), \cdot\,]$, $E := \normalord{e^{k\cdot X}}$ for $k \in \mathbb{C}^N$. Use Wick forms on finite-level oscillator vectors and smooth, compactly supported zero-mode test packets. The coefficient functions below are understood in the class for which Wick normal products and their derivatives exist on these forms. Set
$w := \frac{1}{2} s \cdot k - \frac{\hbar}{8\pi}\,k\gamma k, \qquad
  \zeta^a := \frac{1}{\sqrt{2}}\!\left(s^a - \frac{\hbar}{4\pi}\gamma^{ab} k_b\right).$(3.3)

(1) For any composite $\mathcal{O}_-$ built solely from the right-moving currents $\mathcal{J}_-$,
$\begin{aligned}\delta^+_\xi E &= \frac{1}{\sqrt{2}}\xi\,\normalord{(k\cdot\mathcal{J}_+)E} + w\,\xi'\,E, \\
    \delta^+_\xi\,\normalord{\mathcal{J}^a_+ \mathcal{O}_- E} &= \normalord{(\xi\mathcal{J}^a_+)'\mathcal{O}_- E} + \frac{1}{\sqrt{2}}\xi\,\normalord{\mathcal{J}^a_+\mathcal{O}_-(k\cdot\mathcal{J}_+)E} + w\,\xi'\,\normalord{\mathcal{J}^a_+\mathcal{O}_- E} + \zeta^a\xi''\,\normalord{\mathcal{O}_- E},\end{aligned}$(3.4)
(3.5)
with the mirror identities for $\delta^-_\xi$ (replacing $\zeta^a$ by $-\zeta^b$ on $\mathcal{J}^b_-$).

(2) Deform $H \to H + \int F\,\mathcal{V}$ with $D$ unchanged, where $\mathcal{V} = -h_{ab}(X)\,\normalord{\mathcal{J}^a_+\mathcal{J}^b_-} + T(X)$ (corresponding to $G_{ab} = \eta_{ab} + h_{ab}$ plus potential $T$, all functions normal-ordered). The constraint relations close to first order in $(h,T)$, as identities between forms on finite-energy vectors, if and only if
$\left[s^c\partial_c - \frac{\hbar}{4\pi}\gamma^{cd}\partial_c\partial_d\right]T = 2T, \qquad
    \left[s^c\partial_c - \frac{\hbar}{4\pi}\gamma^{cd}\partial_c\partial_d\right]h_{ab} = 0, \qquad
    s^b h_{ab} - \frac{\hbar}{4\pi}\gamma^{bc}\partial_c h_{ab} = 0.$(3.6)

(3) The conditions (3.6) give conformal weight $(1,1)$ for $(\mathcal{T}_+,-\mathcal{T}_-)$. For the metric part the linearized covariant tensor is
$\mathfrak{B}_{ab}[h,\varphi] := \gamma^{cd} R^{\rm lin}_{cadb}[h] + 2\partial_a\partial_b\varphi - \frac{2}{\alpha'} s^c \Gamma^{\rm lin}_{c,ab}[h],$(3.7)
where $\Gamma^{\rm lin}_{c,ab}=(\partial_a h_{bc}+\partial_b h_{ac}-\partial_c h_{ab})/2$. The tensor is invariant under $\delta h_{ab}=\partial_a\epsilon_b+\partial_b\epsilon_a$, $\delta\varphi=s^c\epsilon_c/\alpha'$ for constant $\gamma$. On the slice defined by the third condition and $\varphi=\gamma^{cd}h_{cd}/4$, its vanishing is the second condition of (3.6). In Scheme C ($\gamma=\eta$) this is the linearized one-loop metric equation $\Ric_{ab}+2\nabla_a\nabla_b\Phi=0$ with $s^a=\alpha'\eta^{ab}\partial_b\Phi$ [8]. For $\gamma=\delta$ the formula is the corresponding linear Euclidean-contraction tensor.

Proof
(1) Since $\mathcal{T}_+$ is quadratic, its commutator with any normal-ordered operator equals the classical Poisson bracket plus double contractions. Using (3.2) and $\sigma_a\kappa_a = \nu_a$, the double contraction of $\frac{1}{2}\eta_{cd}\mathcal{J}^c_+\mathcal{J}^d_+(x)$ with $E(y)$ gives
$\frac{\hbar^2}{16\pi^2}\sum_c \sigma_c \nu_c^2 k_c^2\left[\frac{1}{(u - i\kappa_c 0)^2} - \frac{1}{(u + i\kappa_c 0)^2}\right]
  = -\frac{i\hbar^2}{8\pi}\,(k\gamma k)\,\delta'(u),$
while the mixed contraction with $\mathcal{J}^a_+ E$ yields $\frac{\hbar^2}{4\sqrt{2}\pi^2}\sigma_a k_a[(u-i\kappa_a 0)^{-3} - (u+i\kappa_a 0)^{-3}] = \frac{i\hbar^2}{4\sqrt{2}\pi}(\gamma k)^a \delta''(u)$. Adding the improvement term $-\frac{1}{\sqrt{2}}s_a\mathcal{J}^{a\prime}_+$ contributes $\frac{1}{2}s\cdot k$ to $w$ and $s^a/\sqrt{2}$ to $\zeta^a$, proving (3.4)–(3.5).
(2) At first order, the cross-chirality bracket with $\delta\mathcal{T}_\pm = \frac{1}{2}\mathcal{V}$ reads $\int G\,\delta^+_F(\delta\mathcal{T}_-) + \int F\,\delta^-_G(\delta\mathcal{T}_+) = 0$. Inserting (1) for $h_{ab} = \varepsilon_{ab}e^{k\cdot X}$ and $T = \tau e^{k\cdot X}$, the transport terms combine into a total derivative, leaving
$-\frac{w}{2}\varepsilon_{ab}\!\int(FG)'\normalord{\mathcal{J}^a_+\mathcal{J}^b_- E}
  -\frac{1}{2}\varepsilon_{ab}\zeta^a\!\int GF''\normalord{\mathcal{J}^b_- E}
  +\frac{1}{2}\varepsilon_{ab}\zeta^b\!\int FG''\normalord{\mathcal{J}^a_+ E}
  +\frac{\tau(w-1)}{2}\!\int(FG)' E = 0.$
Independence of the four operator and test-function structures forces $w=1$ for $T$ and $w=0$, $\varepsilon_{ab}\zeta^b=0$ for $h$, which are precisely (3.6). The same-chirality brackets yield the identical conditions.
(3) Direct expansion of $R^{\rm lin}_{cadb}[h] = \frac{1}{2}(\partial_a\partial_d h_{cb} + \partial_c\partial_b h_{ad} - \partial_c\partial_d h_{ab} - \partial_a\partial_b h_{cd})$ verifies gauge invariance of (3.7) and its reduction to (3.6) when $\varphi = \frac{1}{4}\gamma^{cd} h_{cd}$ and $s^b h_{ab} = \frac{\alpha'}{2}\gamma^{bc}\partial_c h_{ab}$ (verified symbolically in Script 02).

We now apply the nonlinear one-loop sigma-model leading sigma-model Weyl coefficients [8, 15, 20] to the exact classical spherical target space. In coordinates $(u, R, f^1, \dots, f^n)$ ($u = \ln\Lambda$), the energy target metric of Proposition 1 with $R^2$-weighted scalars is
$ds^2_{\rm target} = -(c\,du^2 + 2R\,du\,dR + dR^2) + R^2 \sum_{i=1}^n (df^i)^2,$(3.8)
with classical shift vector $s = \partial_u = \alpha' G^{ab}\partial_b\Phi_{\rm cl}$, classical dilaton $\Phi_{\rm cl} = -(cu + \frac{1}{2}R^2)/\alpha'$, and classical Einstein potential $T = -\frac{1}{2}e^{2u} = -\frac{1}{2}\Lambda^2$.
Theorem 4 (Scheme C kinetic block and the one-loop Einstein-potential identity)
 Let $c=-s^2$ with $s>0$, $R>0$, $n$ a nonnegative integer and $\Delta=R^2-c$. Write $\Phi=\Phi_{\rm cl}+\Phi_0(R)$ and $B_{ab}=\Ric_{ab}+2\nabla_a\nabla_b\Phi$.

(1) Nondegenerate gravitational block. The determinant of the $(u,R)$ block is $c-R^2=-(R^2+s^2)$ for every real $R$. The transformation
$\chi_1=s\!\left(u-\frac{R^2}{2s^2}\right),\qquad
    \chi_2=\frac{R\sqrt{R^2+s^2}+s^2\arsinh(R/s)}{2s}$(3.9)
is a global analytic diffeomorphism of the extended $(u,R)$ plane, taking that block to $d\chi_1^2-d\chi_2^2$. The free gravitational improvement is $s\chi_1''$ and $\Lambda^2=\exp(2\chi_1/s+R(\chi_2)^2/s^2)$. In the given $(u,R,f)$ coordinates the full metric has determinant $-\Delta R^{2n}$, and its scalar curvature diverges at $R=0$ for $n>1$.

(2) Fibre equation and remaining metric beta coefficient. For $n\ge1$, $B_{ij}=0$ in the fibre directions is equivalent to
$\Phi_0'(R)=\frac{(n-2)R^2-(n-1)c}{2R\Delta}.$(3.10)
For $n=0$, take the same formula as a prescribed dilaton, since there is no fibre equation. It gives $B_{uu}=B_{uR}=0$ and
$B_{RR}=\frac{(4-n)R^4+(n-1)c(2R^2-c)}{R^2\Delta^2}
           =\frac{4-n}{R^2}+\frac{6c}{R^4}
             +O\!\left(\frac{c^2}{R^6}\right).$(3.11)

(3) Potential and asymptotic charge. For $T=-\frac12e^{2u}$ the leading Weyl coefficient linear in $T$ vanishes identically on $R>0$:
$\boxed{-\frac{\alpha'}{2}\nabla^2 T+\alpha'\nabla\Phi\cdot\nabla T-2T=0.}$(3.12)
The dilaton combination in the leading Weyl coefficients is
$\alpha'(\nabla\Phi)^2-\frac{\alpha'}2\nabla^2\Phi
     =-\frac c{\alpha'}-\frac{\alpha' c^2}{2\Delta^3}.$(3.13)
In the large-radius free linear-dilaton limit the matter-plus-gravity central charge is $n+2+6s^2/\alpha'$. Criticality after including the ghost charge $-26$ fixes
$\boxed{c=-s^2=-\frac{24-n}{6}\alpha'=-\frac{24-n}{12\pi}\hbar
    \qquad (0\le n<24).}$(3.14)

(4) Euclidean-contraction comparison. For $c>0$, $R^2>c$, let $G^E$ be the comparison metric with base $d\chi_1^2+d\chi_2^2$ in (2.10) and the same $R^2$ fibre. Use the classical dilaton slope $\Phi_{\rm cl}^E=(cu+R^2/2)/\alpha'$ so that $\alpha'(G^E)^{-1}d\Phi_{\rm cl}^E=\partial_u$. With (3.10), the corresponding covariant potential coefficient is
$\frac{-\frac{\alpha'}{2}\nabla_E^2T+
       \alpha'(\nabla\Phi\cdot\nabla T)_E-2T}{T}
       =-\frac{4\alpha'}{c}=-\frac{24}{n}
       \quad\left(c=\frac{n\hbar}{12\pi}>0\right).$(3.15)
This is a curved Euclidean-contraction diagnostic. The free Scheme P weight defect is (2.13).

Proof
One has $d\chi_1=s\,du-(R/s)dR$ and $d\chi_2=(\sqrt{\Delta}/s)dR$. Since $d\chi_2/dR\ge1$ on the extended real line, this gives the claimed global gravitational chart and determinant. On $R>0$ the inverse base metric and volume density of (3.8) are
$(G^{AB})_{A,B=u,R}=\frac1{\Delta}
  \begin{pmatrix}1&-R\\-R&c\end{pmatrix},\qquad
  \sqrt{|\det G|}=R^n\sqrt{\Delta}.$
The base is flat and the only nonzero base Christoffel entries are $\Gamma^u_{RR}=-1/\Delta$ and $\Gamma^R_{RR}=R/\Delta$. The warped-product formulas $\Ric_{AB}=-n\nabla_A\nabla_BR/R$ and $\Ric_{ij}=-[R\nabla^2_{\rm base}R+(n-1)|dR|^2_{\rm base}]\delta_{ij}$ give
$\Ric_{RR}=\frac n{\Delta},\qquad
 \Ric_{ij}=\left(\frac{cR^2}{\Delta^2}
                   -\frac{(n-1)c}{\Delta}\right)\delta_{ij},
 \qquad \Ric_{uu}=\Ric_{uR}=0.$
Consequently $\operatorname{Scal}(G)=2nc/\Delta^2-n(n-1)c/(R^2\Delta)$, which gives the curvature statement. Since $\nabla\Phi_{\rm cl}=\partial_u/\alpha'$ is parallel, only $\Phi_0$ contributes to its fibre Hessian. Its fibre entries are $(Rc/\Delta)\Phi_0'\delta_{ij}$, and the resulting equation has nonzero coefficient of $\Phi_0'$ when $n\ge1$. Substitution yields (3.11) using $B_{RR}=n/\Delta+2(\Phi_0''-(R/\Delta)\Phi_0')$.
For the linear potential coefficient, the conventions of [8, 15, 20] give the operator in (3.12). With the volume density above one obtains
$\frac{\nabla^2T}{T}=\frac{2(1-n)}{\Delta}+\frac{2R^2}{\Delta^2},
 \qquad
 \frac{\nabla\Phi\cdot\nabla T}{T}
      =\frac2{\alpha'}-\frac{2R}{\Delta}\Phi_0'.$
Equation (3.10) is $\Phi_0'=(n-1)/(2R)-R/(2\Delta)$, which cancels the two displayed contributions after subtracting $2T$. Evaluating the norm and Laplacian of $\Phi$ with the same inverse metric gives (3.13). The flat linear-dilaton slope at large $R$ obeys $\alpha'(\nabla\Phi)^2\to s^2/\alpha'$, giving (3.14) and the free algebra below. The nonzero residual (3.11) distinguishes this cancellation from vanishing of all finite-radius Weyl coefficients.
For the Euclidean comparison, the two metrics with the same $c>0$ differ by $2d\chi_1^2$. Their inverse metrics in $(u,R)$ differ only in the $uu$ entry, by $2/c$, and their volume densities agree. With the stated signs the classical dilaton gradients both equal $\partial_u/\alpha'$, and all contractions involving $d\Phi_0$ are unchanged. Thus only the Laplacian term changes, by $-({\alpha'}/c)\partial_u^2T=-4\alpha' T/c$. Script 09 checks the printed geometric coefficients and the two potential defects.

Remark 3.1 (Free charge and scope of the one-loop identity)
 The free-field background-charge construction in matter-coupled two-dimensional dilaton gravity is due to Cangemi, Jackiw, and Zwiebach [9] and Benedict, Jackiw, and Lee [4]. The spherical calculation here shows that this charge choice removes the gravitational degeneracy wall and that the radial dilaton selected by the fibre equation cancels the leading coefficient linear in the Einstein potential on $R>0$. The metric coefficient (3.11), higher loops, and higher orders in the potential are separate equations. Free positive norm is a statement about BRST cohomology in the Krein-space representation described next.

We now construct the free critical BRST physical Hilbert space of Scheme C ($\hbar = 1$, $\alpha' = 1/2\pi$, $Q = \sqrt{\pi}\,s = \sqrt{(24-n)/12}$) and its unitary null-calibration readout. On the circle, expand the chiral currents $\mathcal{J}^a_+(x) = (2\pi)^{-1/2}\sum_{m\in\mathbb{Z}}\alpha^a_m e^{-imx}$ with $[\alpha^a_m, \alpha^b_{m'}] = m\eta^{ab}\delta_{m+m',0}$, $(\alpha^a_m)^\dagger = \alpha^a_{-m}$, real zero modes $\alpha^a_0 = k^a$, and similarly $\tilde\alpha^a_m$ for the right movers (no winding, $\tilde\alpha^a_0 = k^a$). The Virasoro generators are
$L_m = \frac{1}{2}\sum_{j\in\mathbb{Z}} \normalord{\alpha_{m-j}\cdot\alpha_j} + i Q m\,\alpha^1_m + \frac{1}{2}Q^2\delta_{m,0}, \qquad L_m^\dagger = L_{-m},$(3.16)
with central charge $c_{\rm m} = n + 2 + 12Q^2 = 26$. Introduce target null oscillators $u_m := \alpha^1_m + \alpha^2_m$, $v_m := \alpha^1_m - \alpha^2_m$ satisfying $[u_m, u_{m'}] = [v_m, v_{m'}] = 0$ and $[u_m, v_{m'}] = 2m\delta_{m+m',0}$, together with standard reparametrization ghosts $b_m, c_m$ ($\{b_m, c_{m'}\} = \delta_{m+m',0}$) and the relative ($b_0 = 0$) BRST charge at fixed momentum $k$ and total level $N$:
$\hat Q = \sum_{m\neq 0} c_{-m} L_m - \frac{1}{2}\sum_{\substack{m,m'\neq 0\\ m+m'\neq 0}} (m - m')\,\normalord{c_{-m} c_{-m'} b_{m+m'}}.$(3.17)
Theorem 5 (Critical BRST quantization, no-ghost theorem, and unitary null readout)
 Let $0\le n<24$, $Q^2=(24-n)/12$, and $k\in\mathbb R^{n+2}$. Work in the free, no-winding cylinder representation with $c_{\rm m}=26$ and ghost charge $-26$. The relative pairing uses the ghost zero-mode insertion with the relative vacuum normalized to $1$.

(1) Cohomology and positivity [16, 22, 14, 33]. On the mass shell $\frac{1}{2}k^2 + \frac{1}{2}Q^2 + N = 1$, $\hat Q^2 = 0$ and the relative BRST cohomology vanishes outside ghost number $0$, where it is isomorphic to the level-$N$ matter Fock space $\mathcal{F}_f^{(N)}$. Because $Q \neq 0$ and $u_0 \in \mathbb{R}$, the denominators $u_0 + iQm$ never vanish, so there are no exceptional real momenta. Defining $\kappa_m := (u_0 + iQm)^{-1}$, $K := \sum_{m\neq 0} \kappa_m u_{-m} b_m$, $Q_0 := \frac{1}{2}\sum_{m\neq 0}(u_0 + iQm)c_{-m} v_m$, and the gravitational-plus-ghost level operator $\hat N = \{Q_0, K\}$ (with $\hat N^{-1}=0$ on its kernel), the finite series
$D_+\psi := \sum_{j \ge 0}\big(-\hat N^{-1} K(\hat Q - Q_0)\big)^j \psi \qquad (\psi \in \mathcal{F}_f^{(N)})$(3.18)
is $\hat Q$-closed, ghost-free, contains no $v$-excitations ($u_m D_+\psi = 0$ for $m > 0$), satisfies $(L_m - \delta_{m0})D_+\psi = 0$ for all $m \ge 0$, and is isometric: $\langle D_+\psi, D_+\psi'\rangle = \langle\psi,\psi'\rangle$. Hence the induced inner product on $H^0(\hat Q)$ is positive definite.

(2) Both chiralities and physical mass shell. Combining left and right movers yields the level-$N$ physical fiber $\mathcal{F}_f^{(N)} \otimes \tilde{\mathcal{F}}_f^{(N)}$ (with $n$ transverse oscillator families per chirality and chiral generating function $\sum_N\dim\mathcal F_f^{(N)}q^N=\prod_{m\ge1}(1-q^m)^{-n}$) on the mass shell
$\boxed{k_2^2 - k_1^2 = k_f^2 + 2N - \frac{n}{12} = L_0^f + \tilde L_0^f - \frac{n}{12} =: H_f.}$(3.19)
The direct-integral physical Hilbert space $\mathcal H_{\rm phys}$ uses the positive measures on the two regular branches $k_2=\pm\omega$, $\omega=\sqrt{k_1^2+H_f}>0$, given by $dk_1\,d^n k_f/(2\omega)$. At $N=0$ the branches have $k_1^2+k_f^2>n/12$. At smooth turning points $k_2=0$ the invariant mass-shell measure can be read in a regular coordinate.

(3) Unitary null-calibration readouts. Exchanging $u \leftrightarrow v$ defines the mirror isometric section $D_-$ (with no $u$-excitations) and unitary inverses $R_\pm : \mathcal{H}_{\rm phys}(k) \to \mathcal{F}_f^{(N)} \otimes \tilde{\mathcal{F}}_f^{(N)}$ on cohomology classes. For any level-preserving matter operator $A$, $A \mapsto \mathcal{O}^\pm_A := R_\pm^{-1} A R_\pm$ is a $*$-isomorphism onto the corresponding algebra of fiberwise, level-preserving observables on cohomology. The transition unitary $U_k := R_- R_+^{-1}$ lies in the algebra generated by the matter Virasoro modes $L_m^f$, acts as the identity on every matter Virasoro primary, and at level $N=1$ takes the exact form
$U_k = 1 + \frac{2\,L^f_{-1} L^f_1}{-k_f^2 - 2i Q k_2},
    \qquad
    U_k (k_f \cdot \alpha_{-1})|k_f\rangle = e^{i\theta}(k_f\cdot\alpha_{-1})|k_f\rangle,
    \qquad \theta = 2\arctan\!\left(\frac{k_f^2}{2 Q k_2}\right).$(3.20)

Proof
Assign degree $+1$ to $u_m, c_m$, degree $-1$ to $v_m, b_m$ ($m\neq 0$), and degree $0$ to matter oscillators. Then $\hat Q = Q_0 + Q_1 + Q_2$ with $Q_0^2 = 0$, and the canonical brackets give $\{Q_0, K\} = \sum_{m>0}[m(c_{-m}b_m + b_{-m}c_m) + \frac{1}{2}(u_{-m}v_m + v_{-m}u_m)] = \hat N$, with normal-ordering constants cancelling mode by mode. Since $u_0 \in \mathbb{R}$ and $Q > 0$, $\kappa_m = (u_0 + iQm)^{-1}$ is nonsingular for all $m \neq 0$, so $H^\bullet(Q_0) = \ker\hat N = \mathcal{F}_f^{(N)} \otimes |0\rangle_{\rm gh}$ concentrated at ghost number $0$. On the finite-dimensional level-$N$ space, the filtration spectral sequence collapses at the first page, proving cohomology concentration in ghost number $0$ [14, 33]. Because $\bar\kappa_{-m} = \kappa_m$, we have $K^\dagger = K$ and $K^2 = 0$ (since $u_m$ commute, $b_m$ anticommute, and $\kappa_m\kappa_{m'}$ is symmetric). By the homological perturbation lemma with contracting homotopy $h = \hat N^{-1} K$, $D_+\psi$ terminates in at most $N$ steps, is $\hat Q$-closed, contains no $v$ or ghost excitations, and obeys $\langle D_+\psi, D_+\psi'\rangle = \langle\psi, \psi'\rangle$ because $\psi \perp \operatorname{im} K$ and $K^2 = 0$.
Equation (3.19) follows directly from $k_1^2 - k_2^2 + k_f^2 + Q^2 + 2N = 2$ and $Q^2 - 2 = -n/12$. For (3), uniqueness of $D_+$ follows because the radical of the Krein form on $\ker\hat Q$ meets $\operatorname{im} D_+$ trivially. Matter enters $\hat Q$ solely through $L^f_m$, so $D_+\psi = \sum_a P_a(u_-) A_a\psi$ and $D_-\varphi = \sum_b P'_b(v_-) B_b\varphi$ with $A_a, B_b$ polynomials in $L^f_m$ ($m > 0$); hence $\langle\varphi, U_k\psi\rangle = \langle D_-\varphi, D_+\psi\rangle$ belongs to the matter Virasoro algebra and reduces to $\langle\varphi,\psi\rangle$ on primaries. At level $N=1$, the additions to $e_f\cdot\alpha_{-1}|k\rangle$ in $D_+$ and $D_-$ are $-d\,u_{-1}|k\rangle/(u_0+iQ)$ and $-d\,v_{-1}|k\rangle/(v_0+iQ)$, respectively, with $d=k_f\cdot e_f$. This follows from $[L_1,u_{-1}]=u_0+iQ$, its mirror, and $[L_1,\alpha_{-1}^{f^i}]=k_f^i$. The mixed oscillator pairing contributes $2L_{-1}^f L_1^f/[(v_0-iQ)(u_0+iQ)]$. The mass shell gives $(v_0-iQ)(u_0+iQ)=-k_f^2-2iQk_2$, proving (3.20). The displayed formula acts on one chirality, and the closed-string map is the tensor product of the two chiral maps.

At large areal radius ($R \gg s$), inverting (3.9) gives $R^2/s^2 = 2\chi_2/s - \ln(2R/s) - \frac{1}{2} - s^2/(8R^2) + O(s^4/R^4)$, so the classical Einstein potential behaves asymptotically as an exponential of the null target coordinate $\chi^+ := \chi_1 + \chi_2$:
$-\frac{1}{2}\Lambda^2 = -\frac{s}{4\sqrt{e}\,R}\,e^{\beta\chi^+}\!\left(1 + O\!\left(\frac{s^2}{R^2}\right)\right), \qquad \beta := \frac{2}{s}.$(3.21)
The pure null model below freezes the radial prefactor at a large reference shell. Denote the zero mode of $\chi^+$ by $q$ (with $[v_0, q] = -i/\sqrt{\pi}$ and $[u_0, q] = 0$). Let $\mathcal{V}_+$ be the space of finite-energy vectors with no $v$-excitations ($u_m\Psi = \tilde u_m\Psi = 0$ for $m > 0$), which contains $\operatorname{im} D_+$, and let $\hat{\mathcal{V}}_+$ denote formal sums over levels of elements of $\mathcal{V}_+$ with smooth dependence on $(q, u_0)$ ($u_0 \neq 0$). On $\hat{\mathcal{V}}_+$, the Krein form depends solely on the $u_-$-free component $\Psi^{[0]}$ (a vector in $\mathcal{F}_f \otimes \tilde{\mathcal{F}}_f \otimes \{\text{zero modes}\}$) and its radical $\mathcal{R}$ is the ideal generated by $u_{-m}, \tilde u_{-m}$.
Theorem 6 (Exact null-potential algebra and light-front dressing)
 Let $V(x)=e^{\beta\chi^+(x)}$, $\beta=2/s$, and $V_m=\int_0^{2\pi}e^{imx}V(x)\,dx$. In the flat linear-dilaton theory deform $L_m^\mu=L_m+\mu V_m/2$ and $\tilde L_m^\mu=\tilde L_m+\mu V_{-m}/2$ for real $\mu$.

(1) Null marginality. The potential has weights $(1,1)$, zero self-contraction, and $[V(x),V(y)]=0$. The two deformed Virasoro algebras commute and retain $c_{\rm m}=26$ as coefficientwise identities, at every $\mu$.

(2) Mode similarity. For $u_0\ne0$ define Laurent coefficients by
$\sum_{A\in\mathbb Z}P_A z^A
      =\exp\!\left(-\frac{i\beta}{2\sqrt{\pi}}
                   \sum_{r\ne 0}\frac{u_{-r}}{r}z^r\right),$
with the same definition for $\tilde P_B$ and $\tilde u$. The coefficients act on the graded oscillator completion specified below. Then
$\begin{aligned}
    V_m &=2\pi e^{\beta q}\sum_{B-A=m}P_A\tilde P_B,\\
    \Omega&=-\frac{2i\pi^{3/2}}{\beta}e^{\beta q}
                 \sum_{A\in\mathbb Z}\frac{P_A\tilde P_A}{u_0+iQA}.
  \end{aligned}$(3.22)
The invertible map $S=e^{\mu\Omega}$ on this completion conjugates each free Virasoro mode to its deformed mode. With ghosts included, it intertwines the corresponding relative BRST differentials on their relative constraint spaces. On $\hat{\mathcal V}_+$ only the creation operators survive and $P_A=0$ for $A<0$.

(3) Light-front physical quotient. With $v_0=-(i/\sqrt\pi)\partial_q$, on the component free of null excitations the phase and zero-mode constraint are
$\begin{aligned}(S\Psi)^{[0]}&=S_0\Psi^{[0]},&
    S_0(q,u_0)&=\exp\!\left(-\frac{2i\pi^{3/2}\mu}{\beta}
                                       \frac{e^{\beta q}}{u_0}\right),
       \\
    0&=-\frac{i u_0}{\sqrt{\pi}}\partial_q\Psi^{[0]}
            +(H_f+2\pi\mu e^{\beta q})\Psi^{[0]}.\end{aligned}$(3.23)
(3.24)
The light-front solution quotient has the conserved positive norm with measure $du_0\,d^nk_f/(2|u_0|)$ and transverse Fock inner product. On this quotient $S_0$ is unitary and the momentum acts on solutions by
$v_0\Psi^{[0]}=-\frac{H_f+2\pi\mu e^{\beta q}}{u_0}\Psi^{[0]}.$(3.25)
Each $u_0\ne0$ sector evolves independently along $q$.

Proof
All $u_m,\tilde u_m,q$ commute, and Theorem 3(1) gives $w=s\beta/2=1$. The vanishing of the null self-contraction is the usual exact-marginality mechanism for a lightlike exponential in a linear dilaton [20, Sec. 3.1]. The two chiral Ward identities give $[L_m,V_n]-[L_n,V_m]=(m-n)V_{m+n}$ and $[L_m,V_{-n}]-[\tilde L_n,V_m]=0$. For the latter, the transport terms combine into the spatial derivative in $\int_0^{2\pi}e^{i(m-n)x}[-i\partial_x V+(m-n)V]\,dx=0$. With $[V_m,V_n]=0$ these give the stated algebra on the circle.
For the domain of the mode formulas, use smooth zero-mode coefficients on the $u_0\ne0$ chart. Grade by total oscillator level and allow levelwise products with a uniform bound on the weighted occupation of the $v,\tilde v$ creation modes. In the ghost extension include the weighted occupation of the $b,\tilde b$ creators in that same bound, using the relative ghost vacuum. A mode of absolute index $r$ contributes $r$ to weighted occupation. The positive-index $u$ modes act as derivatives in $v$ creators, so their total weight in a nonzero term cannot exceed the bound. After moving them to the right, every fixed output level of (3.22) receives only finitely many terms. These operators preserve the bound. All nonconstant terms of $\Omega$ contain at least one creator or annihilator. In any product of such terms the total annihilator weight is bounded by the initial occupation, since all $u$ modes commute, and the total creator weight is bounded at a fixed output level. Thus the exponential of $\Omega$ minus its scalar term is defined coefficientwise by finite sums. The scalar term is exponentiated as an ordinary smooth phase.
The current commutators are $[L_m,u_{-r}]=r u_{m-r}+iQm^2\delta_{m,r}$ and $[L_m,q]=-i u_m/(2\sqrt\pi)$. The latter supplies the $r=0$ term in the shifted Laurent sum. Writing $P(z)=\sum_A P_A z^A$ gives
$[L_m,e^{\beta q}P(z)]
 = e^{\beta q}z^m
       \left[-\frac{i\beta}{2\sqrt\pi}u_0 P(z)
                        +mP(z)+zP'(z)\right],
 \qquad \frac{Q\beta}{2\sqrt\pi}=1 .$
Thus, for every integer $m$,
$[L_m,e^{\beta q}P_A]
       =-\frac{i\beta}{2\sqrt\pi}(u_0+iQA)e^{\beta q}P_{A-m}.$
The equal-time product has phases $P_A e^{iAx}$ and $\tilde P_B e^{-iBx}$. Substitution yields $[L_m,\Omega]=-V_m/2$ and $[\tilde L_m,\Omega]=-V_{-m}/2$. Since $[\Omega,V_m]=0$, conjugation terminates at the first commutator. The formal adjoint is $\Omega^\dagger=-\Omega$, since $P_A^\dagger=P_{-A}$ and $(u_0+iQA)^*=u_0-iQA$. This uses the levelwise pairing on finite-level test pairs. The fixed-$m$ free modes act on the stated completion, increasing the occupation bound by at most $|m|$. In $\sum_{m\ne0}c_{-m}L_m$, positive $m$ increases no bounded occupation and negative $m$ consumes at least $|m|$ of the $b$-occupation while adding at most that amount to the $v$-occupation. In the cubic ghost term any $b$ creation of positive weight is paid for by annihilating at least that much $b$-occupation via the $c$ modes. Thus the relative differential acts levelwise and preserves the combined bound. The potential part of the deformed differential also acts levelwise by the bound on annihilators, and $S$ commutes with the ghost modes. It maps the relative mass-shell kernels by the conjugation of the zero modes, proving the relative BRST identity on this domain.
On the no-$v$ subspace $\Omega$ reduces to its nonnegative creation series. Its positive-degree terms map into the radical of the restricted form, proving (3.23). The positive constraints and the zero modes act on this subspace before and after deformation, and $S$ maps their solution spaces bijectively. The common $V_0$ contribution to both constraints leaves level matching unchanged. Reducing the sum of the two zero-mode constraints gives (3.24), and direct differentiation gives $S_0^{-1}v_0S_0=v_0-(2\pi\mu/u_0)e^{\beta q}$. At fixed $H_f$, the free mass shell $u_0v_0=-H_f$ is parametrized in this chart by $k_1=(u_0-H_f/u_0)/2$ and $k_2=(u_0+H_f/u_0)/2$. Its measure satisfies $|dk_1|/(2|k_2|)=|du_0|/(2|u_0|)$ away from $k_2=0$, with the latter chart regular across such turning points for $u_0\ne0$. For $H_f<0$, $\operatorname{sgn}u_0$ and $\operatorname{sgn}k_2$ need not agree. The chart excludes any branch with $u_0=0$, which is present when $H_f=0$. The phase has unit modulus for real $\mu$, establishing the physical quotient statement.
