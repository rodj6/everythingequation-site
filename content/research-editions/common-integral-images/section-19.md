Theorem 19.1 carries the arithmetic machinery onto families of stable curves, assembling the four height bounds and six intersection identities that yield arithmetic Bogomolov-Miyaoka-Yau estimates.

We specify the arithmetic BMY statement in the conventions of project 02 of [6], in the file BogomolovMiyaokaYau.lean. Let $C/F$ be a smooth proper geometrically integral curve, $K=F(C)$. The regular $m$-forms are the intersection over its local rings $A\subset K$ of the $F$-spans of $c\,du_1\otimes\cdots\otimes du_m$, $c,u_i\in A$; genus is the dimension for $m=1$. A base change $C'/E\to C/F$ is a pullback. For a Dedekind domain $R$ with number field of fractions $E$, a model includes the given generic inclusion $i$ as a pullback, is proper, flat, geometrically reduced, and is covered by the following affine charts over affine opens of the base. A chart $B$ has a relative derivation $\partial$ given in a presentation with $n+1$ variables and $n$ relations by the determinant of the rows of derivatives of the argument and the relations in that order. Require $B/(\partial B)$ formally unramified over the base. A generator $\vartheta$ on such a chart satisfies $du=\partial u\,\vartheta$ after restriction to $E(C')$. Stability requires about every point an affine open cut out by a global pluriform of positive tensor degree: on each generator chart it is $D(a)$ on the intersection, where that form is $a\vartheta^n$.

Over $O_E$ let $\mathcal H_m$ intersect the chart modules of all regular multiples of $\vartheta^m$, in the generic tensors. A frame is an integral independent list $\xi_i=s_i(dt)^m$ of length $n_m=\rank\mathcal H_m$ for a transcendental $t$. It need not be an integral basis. Its wedge index $I$ is the cardinality of the top exterior module modulo $O_E\cdot\bigwedge_i\xi_i$. At $\sigma:E\hookrightarrow\mathbb C$ put

$I_{\sigma,b}(\lambda)=b\int_{\mathbb C}\sum_{t(P)=T}
     |\textstyle\sum_i\lambda_i s_i(P)|^{2/m}\,d{\rm area}(T),\quad
 W_{\sigma,b}=\inf_{\det\gamma=1}\prod_i I_{\sigma,b}(\gamma_i)^{m/2}.$

Sum over simultaneous finite values of the functions at complex points over $\sigma$; the one-function mass is the corresponding unscaled integral. Set $\deg_{m,b}=\log I-\sum_\sigma\log W_{\sigma,b}$. For a geometric node above $w$, thickness $e_{wh}$ means the two pointed étale maps over the base to the model and $xy=\pi^{e_{wh}}$ at the origin, $\pi\in w\setminus w^2$. For a stable model set

$\kappa=(\deg_{2,2}-\deg_{1,2})/[E:F],\quad
 \delta=[E:F]^{-1}\sum_{w,h}e_{wh}\log Nw,\quad
 \Delta=\log|\operatorname{disc}F|.$

Both areas have multiplier two. For $g\ge2$ put $a=2g-2,\ c=(2g+1)/(g-1)$ and

$\rho_g(t)=\begin{cases}3t&3t\le g-1,\\
                   a-(g-1)^2/(3t)&3t>g-1.\end{cases}$

At the original localization $v$ let $\nu_v$ be the infimum of the numbers of geometric nodes over all models, infinity if empty. Let $\tau_v$ be the infimum of $a$ and all values $\rho_g(\sum_h1/e_h)$ over such models. Write $R=\sum_{\nu_v\ne0}\log Nv,\ Q=\sum_v\tau_v\log Nv,\ 
S_*=\sum_v\min(a,3\nu_v)\log Nv$, minimizing in the extended naturals before conversion.

Theorem 19.1 (Arithmetic BMY)

One total computable $A:\mathbb N^3\to\mathbb N$ works for all $g\ge2,d,n\ge0,\ \epsilon\in\R,\ \epsilon\ge1/(n+1)$. For every number field $F$ of degree $\le d$, every number field extension $E/F$, every base change of a genus-$g$ curve, every stable model over $O_E$ and both frames as above, the bad set $\{\nu_v\ne0\}$ is finite and, with $A=A(g,d,n)$,

$\begin{aligned}
 \kappa&\le(a+\epsilon)\Delta+(1+\epsilon)S_*+A,&
 \delta&\le(4g+2+\epsilon)(\Delta+R)+A,\\
 \kappa&\le(a+\epsilon)\Delta+Q+\epsilon R+A,&
 \delta&\le(4g+2+\epsilon)\Delta+cQ+\epsilon R+A .
 \end{aligned}$

The target also includes these six assertions.

(1) On every model over $O_E$, $m>0$, restriction on each nonempty chart is injective and the specified derivation has a unique differential generator. Membership in $\mathcal H_m$ is equivalent to being a regular multiple on every generator chart, and to being one on some such neighbourhood of each point. This finite module spans all generic regular pluriforms.

(2) Each transcendental $t$ admits a frame. For every frame and $b>0$, $I\ne0$ equals $\#(\mathcal H_m/\sum O_E\xi_i)$. All determinant norms and nonzero row integrals are positive finite. For $c_i\in E$, $I_{\sigma,b}((\sigma c_i))$ is $b$ times the mass of $(\sum c_i s_i,t)$. For any other frame, $\deg'_{m,1}=\deg_{m,b}+[E:\Q](n_m m/2)\log b$.

(3) On every model over the stated Dedekind bases a stalk map is not formally smooth precisely when a thickness exists. It is positive, unique and works with every $\pi\in w\setminus w^2$. All geometric node/thickness pairs over all primes form a finite set.

(4) For every base change and every model over $O_E$, $g\ge2$, the ranks are $g$ for $m=1$ and $(2m-1)(g-1)$ for $m\ge2$.

(5) Over the stated Dedekind bases the model condition is equivalent to generic pullback, properness, flatness, and, on each algebraically closed fibre, each point formally smooth or étale-locally $xy=0$ at its origin.

(6) Some smooth proper geometrically integral curve of genus $\ge2$ over $\Q$ has a stable model over $\Z$.

The six assertions.

The chart minors generate $\operatorname{Fitt}_1\Omega$. On a geometric fibre of embedding dimension at least three these minors lie in the square of the maximal ideal, precluding an unramified singular scheme; in dimension two their linear terms must span, giving distinct tangent lines even in characteristic two. Conversely the smooth and node charts have empty or unramified singular scheme. Lift the fibre complete intersection by flatness and Nakayama. On a strict trait a node has parameter a unit times $\pi^e$, $e>0$ by generic smoothness. Absorb the unit in a branch; the local length of the singular algebra is $e$. Proper and quasifinite, that scheme is finite away from the generic fibre. The total model is normal (complete intersection, regular in codimension one). The chart minors give the unique rational generator whose dualizing frame and inverse extend from the smooth locus across codimension two. This proves the section tests; properness and flat localization of an affine-cover equalizer give finiteness and spanning. Riemann–Roch gives the ranks. Local Smith bases give the wedge index equality; change of variables off the finite branch set identifies the integral with the mass of the differential. On the unit sphere it is positive continuous and finite for nonzero rows. Compactness and Hadamard bound the determinant infimum away from zero; a frame change multiplies norms by its absolute determinant, and the finite change cancels by the product formula. Scaling area gives exactly the stated term [5, §34].

For the last clause use $y^2+y=x^5-3x^3+2x=f(x)$ with reciprocal chart $u=1/x,\ z=u^3y,\ z^2+u^3z=u^6 f(1/u)$. The double cover has module $\mathcal O\oplus\mathcal O(-3)$, hence genus two. The linear term is smooth at infinity and the $y$-derivative is a unit at two. In characteristic zero $1+4f$ is a unit at two at each root of $f'$; odd degree gives geometric integrality. An odd-prime nonnode would require $1+4f$ zero at a multiple root of $5x^4-9x^2+2$. At five the finite roots are simple; the only remaining candidate is 41, where $x^2=5$ and $1+4f=1+7x$ are incompatible. The frames $dx/(2y+1)$ and $x\,dx/(2y+1)$ are related to the reciprocal frame by $-u$ and $-1$; their nonvanishing opens cover. This proves stability in the stated chart sense.

19.1 One geometric certificate, used twice

We use the following major geometric input, [5, Thm. 35.1]. For each positive-dimensional irreducible smooth-curve class locus in genus $g$, take a smooth projective birational model $Z_0$ of its closure in stable moduli, with a class-injective interior and strict boundary. A finite Galois normalization carries a stable family, a torsor on the interior with all fibre isomorphisms supplied by lifts of deck transformations. Descend the rational lines $L=\det f_*\omega^2-
\det f_*\omega$ and $D$, the effective discriminant with its section. For very ample $H_0$ some $\beta>0$ gives an effective multiple of $L-\beta H_0$, and for rational $\eta>0$ one of $cL-D+\eta H_0$. On every smooth projective modification $Z\to Z_0$ with reduced inverse SNC boundary $S_i=(u_i=0)$, there are rotation orders $r_i$ and node equations $xy=\prod z_i^{t_{ih}},\ z_i^{r_i}=u_i$; use only $t_{ih}>0$ for $s_i=\sum_h1/t_{ih}$. The order is modulo lifts inducing the identity on the fibre. For every rational $0<b_i\le1$ and $\eta>0$, a smooth projective alteration $q:V\to Z$ with Galois function field carries line subbundles $M_j^0\subset q^*\bigwedge^{d_j}\Omega_Z^1(\log S)$, $d_j>0$, effective $E_j,\ M_j=M_j^0-E_j$, and rational $\theta_j\ge0,\ \sum\theta_j\le1$. A positive multiple of

$3\mathcal U+a\sum_j\theta_j M_j+\eta H_0-L,\qquad
 \mathcal U=\sum_i(s_i b_i^2/r_i)S_i$(29)

has a nonzero section. On dense opens of each axis, $P\mid S_i$ of multiplicity $e_P$ is either active for $j$, with $\operatorname{ord}_P E_j=e_P b_i/r_i$, or inactive with zero correction and every normal Plücker coefficient of the primitive $M_j^0$ of order $\ge e_P/r_i$. The two assertions hold on the same sheets and for the same lines. Opens work for finite lists. All axis, family and section tests have number-field presentations. Appendix C explains the proof and the metric comparison [5, Prop. 34.4]; the inputs include stable moduli, the slope inequality for fibred surfaces, a characteristic-zero Higgs discriminant inequality and movable-curve duality.

Transfer and search.

Here are the arithmetic deductions of [5, Thm. 36.1]. If any model exists over an original localization, stabilize there. On the regular resolution each stable edge of thickness $e$ becomes a path of length $e$. Additional blowups add leaves; a bivalent rational path in a competing model cannot cross a stable vertex or turn into an added branch. Each stable path has a distinct comparator of no greater length, including loops. Thus the stable list attains both infima. Otherwise $(\nu_v,\tau_v)=(\infty,a)$. Spreading a smooth proper curve gives the finite bad set.

Fix the class-injective open over $k_0$ before cutting: uniqueness places the parameter over $Fk_0$ for every twist. In all arithmetic calls enlarge only by a fixed definition field $k$. Away from its fixed ramification set the extension is unramified, and $T_{Fk}\le D_F+O_k(1)$. The stable field is used for the comparison of determinants and nodes, not in this estimate. At a retained single-axis visit of order $n_v$ admitting an original model, inertia rotates a root of the parameter by the $n_v$-th rotation power. Stable uniqueness extends the generic isomorphism; descent forces identity on the special fibre. Exhaustion of the isomorphisms and the axis test imply $r_i\mid n_v$, and $e_h=k_vt_{ih}$ with $k_v=n_v/r_i$. There are $e_P f_P$ sheets over $P$ by the local power chart. Thus the active fraction $\alpha_{ij}=\sum_{\rm active}e_P f_P/l$ is exactly the one in the trace of $E_j$; every inactive sheet earns a whole uniformizer in (X).

Let $H=1+h_{H_0}$, and $R_i=\int_i1$ for the log-norm mass of retained single-axis visits with an original model, including smooth visits. Choose $h_i=h_{S_i}/r_i+C'_i$ with $\int_i k_v\le h_i\le C_iH$, and let $R_*$ count no-model visits. Before testing the point use all $b_i=1/J,\ldots,1$ with $\sum_i(a+6s_i)C_i/J\le\eta$. To control the missed loci, blow up boundary pair intersections in order of their total multiplicity up to a fixed cutoff. This preserves $K+S$; remaining multiple-axis visits cost at most $\eta H+O(1)$ by their original order. Principalize the complement of the good single-axis opens. Its missed mass is bounded by $\Phi_W-\Phi_P+O(1)$, $\Phi=h_{K+S}$: an ordinary transverse parameter vanishing on the image supplies a factor in the log differential determinant. On a common resolution of all conjugate graphs push down the average of the $E_j$. The trace on the selected strict transforms loses at most the decrease in their sum of heights, up to a bounded constant.

Preconstruct both continuations: restart outside if $\Phi_W-\Phi_P>
\eta H$; otherwise continue inside on the same axes if their height sum decreases by $>\eta H$; else accept. The identity-cover top estimate bounds $\Phi$ uniformly above by $(M_1+R_0+1)H+O(1)$ when $D_F\le M_1H$; the initial comparison suffices otherwise. Starting lower bound $-K_0H-O(1)$ and selected upper $C_P H+O(1)$ give caps $1+\lceil2(M_1+R_0+K_0+3)/\eta\rceil$ and $1+\lceil(C_P+2)/\eta\rceil$, respectively. Take a common additive error only after this finite tree is built. For large $H$ progress exceeds $\eta H/2$; the inner sums stay above $-H$. Thus an accepted trial exists. Its misses, trace loss and exterior error give

$h_{\rm av}(M_j)\le D_F+R_*+\sum_i\alpha_{ij}(R_i-b_i h_i)
                         +5\eta H+O(1).$

For $h\ge\int k,\ R'=\int1,\ k\ge1$ choose $b=\min(R'/h,a/(6s))$ (zero if $h=0$, ignore the second term if $s=0$). Then for all $0\le\alpha\le1$,

$a\alpha(R'-bh)+3s b^2h\le\int\rho_g(s/k).$

Indeed $a-\rho_g(t)=\max_{0\le x\le1}(ax-3tx^2)$ and $(\int x)^2\le h\int x^2/k$; $b$ optimizes on $[0,R'/h]$. Rounding to the grid costs $\le\eta H$ even if it changes $\alpha$. Sum using (29), paying $D_F$ only once before multiplying by $a$. This gives $h_L\le aD_F+Q/d_F+(5a+2)\eta H+C_2$. Since $\beta H-C_1\le h_L,\ \max(\kappa,\delta/c)/d_F\le h_L+\eta H+C_1$, take $r=1/(c(n+1)),\ m'=5a+3,\ 
\eta\le\min(1,\beta/(2m'),r\beta/(2am'))$. Absorption and multiplication by the original degree give

$\max(\kappa,\delta/c)\le(a+r)\Delta+Q+rR+d_F C_* .$

One may take $A=\lceil cd C_*\rceil$, zero for $g<2$ or $d=0$. Use $ca=4g+2,\ Q\le S_*,\ R\le S_*,\ Q\le aR$ to obtain all four signs.

For computability enumerate complete finite lists of models, maps, group tables, axis and archimedean charts, powers with sections, subbundle minors, and both trial subtrees with their final opens. Test initial uniqueness, deck and isomorphism exhaustion, final coverage of every smooth pencil table or specified singleton class. Use algebraically closed field elimination on point conditions, ideal membership on scheme and divisor identities (including traces, rotation identity and nonidentity, singular orders and the log Jacobian support). Use real closed field tests on analytic charts as in Appendix C. Keep the nonzero denominators for spreading. No predicate asks whether a desired height inequality holds. Complete lists exist by noetherian induction on the remaining coarse images: any dominant family covers an open after the finite exclusions, and singletons include all twists. Dovetail whole lists; a partial candidate may have no completion.

19.2 A gain for higher-dimensional class loci

Let $m>0$ be the class dimension, $N=m+2$. On the geometric generic curve the ambient extension has kernel $V\otimes\mathcal O$, $\dim V=m$, and quotient $\omega$. The class map $V^\vee\to H^1(\omega^{-1})$ is injective: a killed tangent lifts to a trivial first-order deformation, hence is killed by the coarse class differential, generically injective in characteristic zero. A proper nonempty invariant prefix contains the scalar line and maps onto $\omega(-J)$. Its kernel in $V\otimes\mathcal O$ has rank $r$, degree $-n$, and is saturated. Its generated dual has at most $r+n$ sections by comparison with $r$ generically independent sections. At least $m-r-n$ constant functionals annihilate the kernel. Their pushouts split on $\omega(-J)$; the divisor sequence bounds the restriction kernel by $\deg J$. Thus the tail has degree $n+\deg J\ge m-r=\rank(\mathrm{tail})$. If $N\ge a$, descending slopes with last slope $\ge1$ and total degree $a$ exclude a nontrivial filtration.

Define

$(x_N,z_N)=\begin{cases}
 ((a+3-N)/(3a),\,1/3-N(N-3)/(3a^2)),&3\le N\le a,\\
 (1/N,1/N),&N\ge a,
 \end{cases}$

Set $B_N=2/(1-z_N),\ A_N=aB_N x_N$. Then $(3,a)$ in (29) can be replaced by $(B_N,A_N)$. Indeed for normalized generic slopes $\lambda_i$ with multiplicities $R_i$, use $e_i=\lambda_i$ except $e_1=\lambda_2$ for $R_1=2$. In the nontrivial case every slope is at least $1/a$. The first three entries sum to at least $3e_1$ and contribute at least $3e_1^2$ to the quadratic subtraction (use $2\lambda_1 e_1$ at rank two). Thus $e_1\le x_N,\ 2e_1-3e_1^2-(N-3)/a^2\le z_N$. In the single-factor case use $e_1=z=1/N$. Summation of the prefix inequalities in Appendix C, with weights $(e_i-e_{i+1})/x_N$, proves the replacement on the same sheets. The constants decrease with $N$; at a cutoff $N_0\le N$ rescale the weights by $A_N/A_{N_0}$ before enlarging the coefficient.

For $1\le m_0\le3g-3$ use $A'=A_{m_0+2},B'=B_{m_0+2}$. Replace $a,\rho_g(t)$ in the local infimum by $A'$ and $\rho'(t)=\min_{0\le x\le1}\{A'(1-x)+B'tx^2\}$, obtaining $\tau'_v,Q'$. On the complement of finitely many computable families of classes of dimension $<m_0$,

$\max(\kappa,\delta/c)\le(A'+r)\Delta+Q'+rR+C(g,d,n,m_0).$

Indeed optimize now at $\min(R_i/h_i,A'/(2B's_i))$ and use the same tree, enlarging the initial field-height cutoff when $A'<a$. The list search accepts lower-dimensional class images by elimination. At $m_0=1$ include singleton comparisons. In genus two the triples $(A',B',\rho'(1))$ are $(2,3,5/3),(4/3,8/3,7/6),(1,5/2,9/10)$. Only the last applies on the full-dimensional open.

At $m_0=1$ the singleton comparisons remove the exception altogether. On the full-dimensional open the coefficients are $A'= (4g-4)/(3g-2)$, $B'=2(3g-1)/(3g-2)$. For $N\ge a$ the single-factor surface inequality is directly $L_C\le B_N U_C+A_N\deg_C A_{\rm ad}$ for the adapted coframe bundle. For $m=1$ the unstable ranks are $2,1$; writing $2x+y=1$ the interpolation gives $2y-2xy-y^2=y$, and coefficients $2/(1-y),2ay/(1-y)$ on these two terms. In the semistable curve case take $y=1/3$. Use these actual coefficients even when the canonical height is negative. With $\Psi=A'-\rho'$ for the actual pair, take $b_i=\min(1,A'/(2B's_i))$; movable-curve duality and the ample perturbation give an effective multiple of $A'(K_Z+S)-\sum\Psi(s_i)S_i/r_i+\eta H_0-L$. Separate shallow crossings once, principalize the failed single-axis loci once. Their mass is paid by $\Phi_W-\Phi_Z+O(1)$; the top exterior estimate upstairs therefore removes it from the available contacts downstairs. At model visits $k\Psi(s_i)\ge\Psi(s_i/k)$ by restricting the maximum to $[0,1/k]$. This proves the same transfer using only the top exterior arithmetic estimate on the identity cover in genus two and three, where every positive $m$ is one or satisfies $m+2\ge a$. Intermediate ranks in general still use the adapted multisection.

Further consequences and their range.

For fixed tuple length, bounded absolute degree and $\alpha>0$, top exterior comparison on the identity cover gives off a computable cut $\sum h([u_i:u_i-1:1])\le(1+\alpha)(T_F+R_F(u))+C$, where each visit is counted once. For elliptic tuples the sum of weighted minimal discriminant orders and embedding means of $\log^+|j|$ is $\le(6+1/(n+1))(D_F+N_*)+C$, with one count per bad place and one additional count per additive curve there, including at 2,3. Use the cut on invariants and the local elliptic estimates of [5, §32] and [29]; for a single curve or $abc$ triple the finite cut is removable. With the additional packing argument of [5, §37], for a fixed number field, smooth projective geometrically integral $Z$ of positive dimension, strict boundary $S$ and ample $H$, on a nonempty open the sum over $h_{H,F}(x)\le T$ of $\exp(h_{K_Z+S,F}(x)-N_S(x))$ is $O_{\epsilon,U}(e^{\epsilon T})$. These heights and visits are relative to $F$. The proof selects a generic tuple of velocities from a list of large total weight and packs its integral representatives in the log tangent lattice enlarged by the Euler digit. Its determinant cancels the archimedean packing volume; a pointwise height inequality alone gives no bound on the sum. For closed points of degree $n$ there is a different, qualitative whole-orbit estimate [1, Cor. E.5]: on a permutation-invariant open of the ordered conjugate tuple the corresponding total price is $\sum_{p:\,\theta_p\ne0}\log p-\frac{\dim Z}{2}\log|\operatorname{disc}F|$ at the retained primes, where $F=\Q(x)$. One rational digit pays once at $p$; full rational tangent rank supplies the discriminant factor in the covolume. On the twice-punctured line $x=p^{1/n}$ at $p\nmid n$ gives price $(1-(n-1)/2)\log p+O_n(1)$. For $n>3$ these points defeat a point-open replacement; their conjugates have equal $n$-th powers. For varying $K\subset F,\ [F:K]\le d$, the additional relative Jacobian and exterior theorem [5, Thm. A115.3] gives, at the same dimension cutoff, $\max(\kappa,\delta/c)/d_F\le(A'+\epsilon)(D_F-D_K)+
\sum_{\nu_v\ne0}(\tau'_v+\epsilon)w_v+C_u d_K^u(1+D_K)$ for every $u>0$. Unramified extension off fixed primes preserves the local optimization, and the relative error absorbs fixed constants. The weighted, whole-orbit and varying-base assertions here are qualitative.
