The curvature of the symmetry spheres fixes a particular potential. In the positive-norm calibration its local weight defect can be computed before any question of convergence arises.

Consider four-dimensional spherically symmetric spacetime metrics in canonical Arnowitt–Deser–Misner form [5, 24]:
$ds^2 = -N^2 dt^2 + \Lambda^2 (dr + N^r dt)^2 + R^2 d\Omega_2^2,$(2.1)
where $\Lambda(t,r) > 0$ is the radial calibration (density of weight $1$ on the radial slice), $R(t,r) > 0$ is the areal radius (a scalar), and $f^1, \dots, f^n$ are $n$ minimally coupled massless spherical scalar fields. Denoting radial derivatives by primes and proper-distance derivatives by $\partial_s = \Lambda^{-1}\partial_r$, the classical gravitational constraints on a radial shell are [24]
$H_G = \frac{\Lambda P_\Lambda^2}{2 R^2} - \frac{P_\Lambda P_R}{R} + \frac{R R''}{\Lambda} - \frac{R R' \Lambda'}{\Lambda^2} + \frac{R'^2}{2\Lambda} - \frac{\Lambda}{2},
  \qquad
  D_G = P_R R' - \Lambda P_\Lambda',$(2.2)
coupled to the matter Hamiltonian and momentum densities $H_Q = \frac{1}{2\Lambda}\sum_{i=1}^n(\pi_i^2/R^2 + R^2 f_i'^2)$ and $D_Q = \sum_{i=1}^n \pi_i f_i'$. Defining the radial extrinsic-curvature variable
$\kappa := \frac{1}{\Lambda}\frac{\partial H_G}{\partial P_\Lambda} = \frac{P_\Lambda}{R^2} - \frac{P_R}{R\Lambda}$(2.3)
and the calibration logarithm $u := \ln\Lambda$, the classical hypersurface-deformation algebra closes with no anomaly [36, 21]. Upon quantizing the $n$ matter fields in a coordinate-labelled Fock space on $[0,\pi]$ or the circle, the smeared matter stress tensor acquires a Virasoro central term proportional to $n\hbar/(12\pi)$ [33, 10], while the dilaton-coupled $R^2$ weights contribute additional terms [26]. The following deformation addresses the universal Schwinger cocycle [23, 25, 9, 4]. The Poisson-bracket calculations use periodic smearings on a circle, or compactly supported smearings in the interior of a shell. Thus the displayed identities concern the bulk generators; endpoint charges require boundary data.
Proposition 1 (Anomaly-compensating gravitational deformation and Liouville equivalence)
 Let $c \in \mathbb{R}$ be a constant, $u = \ln\Lambda$, and define the deformed gravitational Hamiltonian density and its Liouville-corrected companion
$\boxed{
  H_G^c := H_G + \frac{c}{2}\,\frac{\Lambda\kappa^2}{1 - c/R^2},
  \qquad
  H^A := H_G^c + \frac{c}{\Lambda}\!\left(u'' - \frac{1}{2}u'^2\right).
  }$(2.4)
Take smooth fields with $\Lambda>0$, $R>0$, and $R^2\ne c$, and the bulk smearing conditions just stated. Then:

(1) With $\kappa_c := \Lambda^{-1}\partial H_G^c/\partial P_\Lambda = \kappa/(1 - c/R^2)$, the Poisson brackets of $H_G^c$ satisfy
$\begin{aligned}\{H_G^c[N], H_G^c[M]\} &= D_G\big[\Lambda^{-2}(NM' - MN')\big] - c\!\int \kappa_c\,(N_{ss} M - M_{ss} N)\,ds, \\
    \{D_G[\xi], H_G^c[N]\} &= H_G^c[\xi N'].\end{aligned}$(2.5)
(2.6)

(2) The Liouville-corrected generator $H^A$ removes the normal–normal anomaly completely and transfers the cocycle to the diffeomorphism–Hamiltonian bracket:
$\{H^A[N], H^A[M]\} = D_G\big[\Lambda^{-2}(NM' - MN')\big], \qquad
    \{D_G[\xi], H^A[N]\} = H^A[\xi N'] - c\!\int \frac{N}{\Lambda}\,\xi'''\,dr.$(2.7)

(3) In velocity variables, $H_G^c$ is the normal Hamiltonian obtained by the Legendre transform of
$L^c = L_G - \frac{c}{2}\,\frac{[\dot\Lambda-(\Lambda N^r)']^2}{N\Lambda} = L_G - \frac{c}{2}\,N\Lambda\,(K^s{}_s)^2,$(2.8)
where $K^s{}_s=-[\dot\Lambda-(\Lambda N^r)']/(N\Lambda)$ in the convention of [24]. The shifted velocities are $D_t\Lambda=\dot\Lambda-(\Lambda N^r)'$ and $D_t R=\dot R-N^rR'$. Their kinetic matrix, with the factor $1/N$ removed, is $-\begin{pmatrix} c/\Lambda & R \\ R & \Lambda \end{pmatrix}$ with determinant $c-R^2$. Consequently, for $c > 0$, the Legendre map degenerates at $R^2 = c$ and changes signature from Lorentzian ($R^2 > c$) to definite ($R^2 < c$).

(4) Under the coordinate change $r \mapsto s(r) = \int^r \Lambda(\tilde r)\,d\tilde r$, whose Schwarzian derivative is $\{s,r\} = u'' - \frac{1}{2}u'^2$, the Virasoro stress-tensor transformation law [33, 10] yields, for $n$ unit-weight massless scalars on the fixed chart, using local subtraction and compatible circle Casimir conventions,
$\int N\,\normalord{T_{00}}_s\,ds = \int \frac{N}{\Lambda}\,\normalord{T_{00}}_r\,dr + \frac{n\hbar}{12\pi}\!\int \frac{N}{\Lambda}\!\left(u'' - \frac{1}{2}u'^2\right)dr.$(2.9)
At $c=n\hbar/(12\pi)$ this reproduces the universal $\xi'''$ Schwinger-term cancellation between the gravitational correction and the unit-weight matter stress. The statement uses the calibration as a fixed smooth field in the ordering comparison and addresses that cocycle. The $R$-dependent anomaly terms of the coupled target are considered separately below.

Proof
For any ultralocal correction $E[N] = \int N\Lambda\,\varepsilon(\kappa, R)\,dr$, $\{E[N], E[M]\} = 0$ identically because $E$ contains no spatial derivatives. Varying the potential part $V[N]$ of $H_G[N]$ gives $\delta V[N]/\delta\Lambda = R R_s N_s + \frac{1}{2}N(R_s^2 - 1)$ and $\delta V[N]/\delta R = \Lambda(N R_{ss} + N_{ss} R + N_s R_s)$, while $\partial(\Lambda\varepsilon)/\partial P_\Lambda = \Lambda\varepsilon_\kappa / R^2$ and $\partial(\Lambda\varepsilon)/\partial P_R = -\varepsilon_\kappa/R$. Antisymmetrizing in $(N,M)$ cancels all lower-derivative terms and produces the exact coboundary defect $-\int \varepsilon_\kappa (N_{ss}M - M_{ss}N)\,ds$. Choosing $\varepsilon = A(R)\kappa^2$ shifts $\kappa \mapsto \kappa(1 + 2A/R^2)$ and adds $-2A\kappa$ to the defect; requiring $-2A\kappa = -c\,\kappa(1 + 2A/R^2)$ uniquely fixes $A = \frac{c}{2}(1 - c/R^2)^{-1}$, proving (1).
Adding $L_{\rm Liouv}[N] = c\int (N/\Lambda)(u'' - \frac{1}{2}u'^2)\,dr$ contributes $+c\int \kappa_c(N_{ss}M - M_{ss}N)\,ds$ to $\{H^A[N], H^A[M]\}$ (cancelling the defect of (2.5) identically) and shifts the diffeomorphism bracket by $-c\int (N/\Lambda)\xi'''\,dr$, proving (2). For (3), the undeformed kinetic Lagrangian is $-N^{-1}[R(D_t\Lambda)(D_tR)+\Lambda(D_tR)^2/2]$. Inverting the shifted-velocity kinetic matrix after adding (2.8) gives the momentum quadratic form in (2.4). The $N^r$ term is $N^r D_G$ after the bulk integration by parts. For (4), in the normalization of (3.2), the difference of current point-splitting subtractions is proportional to
$\lim_{r'\to r}\left[\frac{s'(r)s'(r')}{(s(r)-s(r'))^2}
                       -\frac{1}{(r-r')^2}\right]=\frac{\{s,r\}}6.$
Each chiral $\frac12\normalord{J^2}$ contributes $\hbar\{s,r\}/(24\pi)$ to the pulled-back stress. Summing the two chiralities and $n$ scalars gives (2.9), with the lapse factor following from $ds=\Lambda\,dr$.

The generator $H^A$ in Proposition 1 isolates the local gravitational counterterm. A canonical point transformation exposes a free gravitational sector. In its positive-norm Fock representation (Scheme P), a local conformal-weight test obstructs the classical Einstein potential.
Theorem 2 (Local Scheme P obstruction for the Einstein potential)
 Let $c>0$ and $R^2>c$. Use the canonical point transformation
$\chi_1 := \sqrt c\!\left(\ln\Lambda+\frac{R^2}{2c}\right),
  \qquad
  \chi_2 := \frac{1}{\sqrt c}\int_{\sqrt c}^{R}\sqrt{\rho^2-c}\,d\rho,$(2.10)
with momenta $p_1,p_2$. Scheme P uses positive-norm Fock representations for both fields. Then:

(1) Flat kinetic variables. With densitized lapse $\tilde N=N/\Lambda$,
$\begin{aligned}
    \Lambda H^A &= -\tfrac12(p_1^2+\chi_1'^2)+\tfrac12(p_2^2+\chi_2'^2)
                   +\sqrt c\,\chi_1''-\tfrac12\Lambda^2,\\
    D_G &= p_1\chi_1'+p_2\chi_2'-\sqrt c\,p_1'.
  \end{aligned}$(2.11)
The kinetic metric in the energy convention is $-d\chi_1^2+d\chi_2^2$. Its pullback to $(u,R)$ becomes degenerate at $R^2=c$. With $n$ free unit-weight matter scalars, the universal central term of the free generators cancels at $c=n\hbar/(12\pi)$.

(2) Local Wick-primary test. In the free representation, the weight-$(1,1)$ condition for a local, derivative-free Wick potential $\mathcal V(\chi_1,\chi_2)$ is
$\mathcal W_P\mathcal V=2\mathcal V,\qquad
    \mathcal W_P=\sqrt c\,\partial_1-\frac{\hbar}{4\pi}(\partial_1^2+\partial_2^2).$(2.12)
For $T=-\frac12\Lambda^2=-\frac12\exp(2\chi_1/\sqrt c-R(\chi_2)^2/c)$ and $\hbar>0$ the defect is
$\frac{(\mathcal W_P-2)T}{T}
    =-\frac{\hbar}{4\pi}
       \left[\frac4c+\frac{4R^2}{c(R^2-c)}+\frac{2c}{(R^2-c)^2}\right]<0.$(2.13)
Therefore this class of vertices cannot realize the Einstein potential on any nonempty open set of the Lorentzian branch. There is a separate boundary cusp of order $\chi_2^{2/3}$ at $\chi_2=0$.

(3) Module matrix elements. Suppose the free gluing pairs two highest-weight modules of equal highest weight $h$ and equal central charge, with null vectors removed before inversion of the Gram matrices $G_N$. For a product of primaries $W_A\otimes W_\chi$ and primary test vectors $a\otimes b$, at every finite cutoff $M$ the descendant contribution is
$\big\langle a\otimes b,(W_A\otimes W_\chi)q^{2N}\Psi_0^{(\le M)}\big\rangle
      = C_{aAh}C_{b\chi h}\sum_{N=0}^{M}q^{2N}
       \gamma(\Delta_a,\Delta_A,h)^T G_N^{-1}\gamma(\Delta_b,\Delta_\chi,h).$(2.14)
Here $\Psi_0^{(\le M)}$ is the inverse-Gram gluing vector through level $M$ and the two $\gamma$'s are vectors of descendant Ward coefficients at level $N$. This is the normalized four-point Virasoro block coefficient formula. An identity insertion on one factor kills the contributions with $N>0$ against a primary test vector. The boundary limit of other blocks requires separate data for the modules and couplings.
The one-sided calibration exponential $-\mu\normalord{e^{a\chi_1}}$ obeys (2.12) when
$a=\frac{2\pi\sqrt c}{\hbar}\left(1\pm\sqrt{1-\frac{2\hbar}{\pi c}}\right).$(2.15)
A real exponent at the anomaly-cancelling value of $c$ requires $n\ge24$. At fixed $c$ the smaller root tends to $2/\sqrt c$ as $\hbar\to0$, giving the calibration-only potential $-\mu\Lambda^2 e^{R^2/c}$. In the gravitational two-field system a calibration-only potential leaves the $\chi_2$ kinetic equation free.

(4) Timelike calibration obstruction. The Einstein exponent $2u$ has differential $k_1 d\chi_1+k_2 d\chi_2$ with
$k_2^2-k_1^2=\frac{4}{R^2-c}>0.$(2.16)
Its gradient is spacelike for the kinetic metric. A nonconstant one-sided exponential of a timelike calibration has timelike gradient under every boost of that metric. Such an exponential cannot equal the Einstein potential on any open set.

Proof
The canonical one-form gives $P_\Lambda=(\sqrt c/\Lambda)p_1$ and $P_R=(R/\sqrt c)p_1+\sqrt{(R^2-c)/c}\,p_2$. The spatial terms follow by differentiating (2.10): the gradient terms in $\Lambda H^A$ combine into $(-\chi_1'^2+\chi_2'^2)/2$, and $R R''+R'^2+c\,u''=\sqrt c\,\chi_1''$. This gives (2.11). For the positive-norm, negative-energy field the two frequency orientations of the chiral algebras reverse. Its contribution to the free constraint cocycle thus has opposite sign to that of $\chi_2$. The double contractions of the unit-weight matter fields give the remaining $n$ contribution. The improvement contributes the cocycle in (2.7), giving the stated cancellation.
In Scheme P the two contractions have the same sign. For an exponential with covector $\gamma$, the sum of the two chiral anomalous weights is $\sqrt c\,\gamma_1-\hbar(\gamma_1^2+\gamma_2^2)/(4\pi)$ by the local calculation in Theorem 3. Replacing $\gamma_j$ by $\partial_j$ gives (2.12) on Wick coefficient functions for which the normal products and their derivatives exist as forms. Its constant-coefficient elliptic operator is analytically hypoelliptic on the interior. For the particular exponential $T$, the drift alone is $2T$, $\partial_1^2 T/T=4/c$, and
$\partial_2\log(-T)=-\frac{2R}{\sqrt{c(R^2-c)}},
 \qquad
 \partial_2^2\log(-T)=\frac{2c}{(R^2-c)^2}.$
These identities give (2.13) pointwise. The cusp follows from $\chi_2\sim \frac{2\sqrt2}{3}c^{-1/4}(R-\sqrt c)^{3/2}$ near the boundary.
For the gluing calculation the primary three-point coupling $C_{aAh}$ factors from $\langle a|W_A(1)L_{-\lambda_1}\cdots L_{-\lambda_\ell}|h\rangle$ by the Virasoro Ward identity. The remaining factor is $\prod_{i=1}^{\ell}(h+\sum_{j>i}\lambda_j+\lambda_i\Delta_A-\Delta_a)$; the second module gives the other Ward vector. Contracting with $G_N^{-1}$ gives (2.14), as in the standard BPZ block construction [19]. The identity statement uses orthogonality of a primary to positive-level descendants under this pairing. A weight-zero primary is not assumed to be the identity. The real-root requirement follows by inserting $c=n\hbar/(12\pi)$ into the discriminant, and the fixed-$c$ limit follows by expanding the smaller root of (2.15).
Finally $k_1=2/\sqrt c$ and $k_2=-2R/\sqrt{c(R^2-c)}$ give (2.16). This last argument uses only the kinetic metric and the Einstein exponent. It is independent of the gluing matrix elements.

Remark 2.1
The no-go concerns the free Scheme P Wick-primary realization of the specified Einstein potential and, independently, timelike one-field calibration exponentials. The conformal-block calculation supplies no representation-independent classification of admissible interacting vertices.
