For a single coordinate the error is a scalar, so we can ask when the better prediction changes hands. Even three relaxation rates allow more than one exchange.
 Which model gives the smaller absolute error at a given lag? With two observed rates the answer changes exactly once. We first quantify the errors in this setting, then prove the crossing result and determine the sharp bound for an arbitrary number of rates.
8.1 Two rates
Rescale time so that the slower rate is one. In the parametrization of [1, (5.1)–(5.2)], write
$A=\operatorname{diag}(1,\lambda),\qquad \Phi=(\cos\theta,\sin\theta),\qquad
 a=\cos^2\theta,\quad b=\sin^2\theta,\quad h=b/a,\quad \epsilon=1/\lambda.$
Assume $\lambda>1$ and $ab>0$. The excluded cases $\lambda=1$ or $ab=0$ are exact for both models. Put $m=a+b\epsilon$ and $d=BC=m/(a+b\epsilon^2)$. Direct substitution gives
$\beta R(\tau)=a e^{-\tau}+b\epsilon e^{-\lambda\tau},\qquad
 \beta R_1(\tau)=m e^{-B\tau},\qquad
 \beta R_2(\tau)=m e^{-d\tau},\qquad B=1/m .$(8.1)
Here $1<d<B<\lambda$ since $a+b\epsilon^2-m^2=ab(1-\epsilon)^2>0$. Write $\mathcal{A}_i=|R-R_i|=|E_i|/\beta$ and $e_i=\mathcal{A}_i/R$. Asymptotics are for $\epsilon\downarrow0$ at fixed angle. The estimates below for the errors are uniform for $a$ bounded away from zero.
Proposition 8.1 (Uniform estimates and the exceptional lag)
 For all $\tau\geq0$ the following expansions have uniform remainders:
$\begin{aligned}\beta \mathcal{A}_1(\tau)&=a(e^{-\tau}-e^{-\tau/a})+O(\epsilon),
 &e_1(\tau)&=1-e^{-h\tau}+O(\epsilon),\\
 \beta \mathcal{A}_2(\tau)&=b\epsilon\left|e^{-\lambda\tau}-(1-\tau)e^{-\tau}\right|
 +O(\epsilon^2).\end{aligned}$
A uniform relative comparison for the second model is the exact identity
$e_2(\tau)=\left|1-\frac{(1+h\epsilon)e^{-\delta\tau}}
 {1+h\epsilon e^{-(\lambda-1)\tau}}\right|,
 \qquad
 \delta=d-1=\frac{h\epsilon(1-\epsilon)}{1+h\epsilon^2}.$(8.2)
For each fixed $\tau>0$ this gives $e_2(\tau)=h|1-\tau|\epsilon+O(\epsilon^2)$. At unit lag,
$e_2(1)=\left|h(1-h/2)\epsilon^2+(h^2+h^3/3)\epsilon^3\right|+O(\epsilon^4).$(8.3)
For $0\leq\tau\leq\epsilon$ one has
$\begin{aligned}\beta \mathcal{A}_1&=\tfrac12 b(\lambda-1)\tau^2+O(\tau^2+\lambda^2\tau^3),
 & e_1&=\tfrac12 h(\lambda-1)\tau^2+O(\tau^2+\lambda^2\tau^3),\\
 \beta \mathcal{A}_2&=b\tau+O(\epsilon\tau+\lambda\tau^2),
 & e_2&=h\tau+O(\epsilon\tau+\lambda\tau^2).\end{aligned}$

Proof
The weights $a/m,b\epsilon/m$ on the rates $1,\lambda$ have mean $B$. Strict convexity of $x\mapsto e^{-x\tau}$ gives $R>R_1$ for $\tau>0$. Since $B=1/a+O(\epsilon)$ and $B\geq1$, the absolute expansion follows from the boundedness of $\tau e^{-\tau}$. For the relative expansion, $R_1/R$ has the quotient in (8.2) with $\delta$ replaced by $B-1=h(1-\epsilon)/(1+h\epsilon)$. The change from $e^{-h\tau}$ to $e^{-(B-1)\tau}$ costs $O(\epsilon)$ uniformly, by the mean value theorem applied to $u\mapsto e^{-uh\tau}$ near $u=1$.
Dividing (8.1) gives (8.2). In the absolute error, the factor $e^{-\tau}$ makes the Taylor remainder uniform since $0\leq e^{-x}-1+x\leq x^2/2$ for $x\geq0$ and $\tau^2e^{-\tau}$ is bounded. At fixed positive lag the fast exponential is smaller than every power of $\epsilon$. At $\tau=1$, the Taylor expansion of $\log(1+h\epsilon)-\delta$ gives the polynomial in (8.3), and exponentiation contributes only $O(\epsilon^4)$ beyond it.
Finally the Taylor coefficients at the origin give
$\beta(R-R_1)=\tfrac12(a+b\lambda-B)\tau^2+O(\lambda^2\tau^3),\qquad
 \beta(R_2-R)=(1-C)\tau+O(\lambda\tau^2).$
The fast term in $\beta R$ has weight $b/\lambda$, which saves a power of $\lambda$ in the cubic remainder. Use $1-C=b+O(\epsilon)$ and $(\beta R)^{-1}=1/a+O(\epsilon+\tau)$ on the stated interval.

The distinction between fixed and growing lags is significant. For example, at $\tau=\lambda$ formula (8.2) gives the limit $1-e^{-h}$, whereas the fixed-lag linear approximation capped at one gives $\min(1,h)$. At $\tau=1$ the quadratic coefficient in (8.3) vanishes for $h=2$, leaving a cubic error. At fixed nondegenerate angle the short-lag remainders are of smaller order than the leading terms whenever $0<\tau=o(1/\lambda)$.
Theorem 8.2 (Exact crossover and integrated errors)
 For every nondegenerate two-mode system above there is a unique $\tau_*>0$ such that $\mathcal{A}_1=\mathcal{A}_2$ at $\tau_*$. Approach 1 is strictly more accurate for $0<\tau<\tau_*$ and Approach 2 for $\tau>\tau_*$. There is also a unique $\tau_0>0$ such that $R(\tau_0)=R_2(\tau_0)$, and $\tau_*<\tau_0$. For fixed $ab>0$,
$\lambda\tau_*\longrightarrow z_*,
 \qquad z_*=2(1-e^{-z_*}),\quad z_*>0
 \quad (z_*\simeq1.594).$
For all sufficiently large $\lambda$, each of the two integrated error criteria in (6.3) changes preference exactly once, from Approach 1 to Approach 2 at a common lag $T_*$. Then
$\lambda T_*\longrightarrow w_*,
 \qquad w_*^2/2-2w_*+2(1-e^{-w_*})=0,\quad w_*>0
 \quad (w_*\simeq2.557).$

Proof
Since $R_2>R_1$ at positive lags, the sign of $\mathcal{A}_1^2-\mathcal{A}_2^2$ is the sign of $\chi=2R-R_1-R_2$. Put $\psi=R-R_2$. Both functions vanish at zero with derivative $(C-1)/\beta<0$ and are positive for sufficiently large lag, by the slowest rate in (8.1). Neither function can have three distinct zeros. Indeed, writing $\partial_\tau=d/d\tau$,
$(\partial_\tau+B)(\partial_\tau+d)R
 =\beta^{-1}\big[a(B-1)(d-1)e^{-\tau}
  +b\epsilon(B-\lambda)(d-\lambda)e^{-\lambda\tau}\big]>0 .$
This operator annihilates both approximants. Three zeros would yield a zero of the transformed function by two applications of Rolle's theorem, using $(\partial_\tau+c)f=e^{-c\tau}(e^{c\tau}f)'$. Thus both positive crossings are unique. At $\tau_0$ one has $\chi=R-R_1>0$.
For $\tau=\epsilon z$, expansion of (8.1) gives, uniformly on bounded $z\geq0$,
$\frac{\beta \mathcal{A}_1(\epsilon z)}{b\epsilon}=z-1+e^{-z}+O(\epsilon),\qquad
 \frac{\beta \mathcal{A}_2(\epsilon z)}{b\epsilon}=1-e^{-z}+O(\epsilon).$
Their scaled difference tends to $p(z)=z-2+2e^{-z}$. This strictly convex function starts at zero with negative derivative and has exactly one positive root. Bracketing that root proves the first limit. The integrated difference $\int_0^T(\mathcal{A}_1-\mathcal{A}_2)\,dt$ decreases strictly up to $\tau_*$ and then increases strictly. At $T=\epsilon w$, multiplication by $\beta/(b\epsilon^2)$ gives the limit $\int_0^w p(z)\,dz$, whose unique positive root is $w_*$. Bracketing again proves existence for large $\lambda$ and the second limit. The two criteria divide the same integrals by positive factors common to both models.

For direct evaluation let $L_r(T)=(1-e^{-rT})/r$, $\mathcal{J}(T)=aL_1(T)+b\epsilon L_\lambda(T)$ and $\mathcal{U}(T)=mL_d(T)-\mathcal{J}(T)$. The sign changes just proved yield
$\beta\int_0^T \mathcal{A}_1(t)\,dt=\mathcal{J}(T)-mL_B(T),\qquad
 \beta\int_0^T \mathcal{A}_2(t)\,dt=2\mathcal{U}(\min\{T,\tau_0\})-\mathcal{U}(T).$
Thus the integrated errors require at most one scalar crossing calculation.
When the integrated errors never cross.
Put $q=a+b/\lambda^2=m/d$. The total errors multiplied by $\beta$ on $[0,\infty)$ are $q-m^2$ and $2\mathcal{U}(\tau_0)$ since $\mathcal{U}(\infty)=0$. By the strict decrease and subsequent increase of the integrated difference, a finite positive crossing occurs if and only if $q-m^2>2\mathcal{U}(\tau_0)$. This need not hold at fixed $\lambda$. For example, let $\lambda=10$ and take $a$ small and positive. Then $(q-m^2)/a\to(1-1/10)^2=0.81$, whereas differentiating $\mathcal{U}(T)=a e^{-T}+b\lambda^{-2}e^{-\lambda T}-q e^{-dT}$ at $a=0$ gives
$\lim_{a\downarrow0}\frac{2\mathcal{U}(1/2)}a
 =2(e^{-1/2}-(1+9/2)e^{-5})>1.$
The inequality follows already from $e^{-1/2}>3/5$ and $e^5>100$. Since $\mathcal{U}(\tau_0)$ is the maximum, Approach 1 has smaller integrated error on every window $[0,T]$ with $T>0$ in this regime, although Approach 2 is closer at all sufficiently large individual lags.
8.2 An arbitrary number of rates
The two-rate result raises a natural question. How many times can the preferred model change as we add more observed rates?
Proposition 8.3 (Sharp crossing bound for any scalar readout)
 Suppose the scalar readout sees at least two distinct eigenvalues of $A$. There are at most three positive lags where the two absolute errors agree. If no observed rate lies strictly between $BC$ and $B$, there is exactly one such lag. Three changes of preference are possible with three rates.

Proof
Let $x_j$ be the distinct observed rates, $P_j$ the corresponding spectral projections, and $p_j=B\Phi P_j\Phi^*/x_j$. They are positive weights summing to one since $\Phi A^{-1}\Phi^*=1/B$. From $\Phi\Phi^*=1$ and the first block row of $A^{-1}$ we have
$B=\sum_j p_j x_j,\qquad
 C^{-1}=B^2\Phi A^{-2}\Phi^*,\qquad d=BC=\Big(\sum_j p_j/x_j\Big)^{-1}.$
Thus $\min_j x_j<d<B<\max_j x_j$. The normalized covariances satisfy
$\beta B(R,R_1,R_2)=\Big(\sum_j p_j e^{-x_j\tau},e^{-B\tau},e^{-d\tau}\Big).$
As above $\chi=2R-R_1-R_2$ starts at zero with negative derivative and is eventually positive. The operator $(\partial_\tau+B)^2(\partial_\tau+d)^2$ annihilates both approximants and maps $R$ to a strictly positive function, because each spectral weight is multiplied by $(B-x_j)^2(d-x_j)^2$ and the extreme weights remain positive. By repeated Rolle's theorem $\chi$ has at most four distinct zeros including the origin. If the interval $(d,B)$ contains no $x_j$, the same argument works with $(\partial_\tau+B)(\partial_\tau+d)$.
For sharpness take $x=(5/277,2,100)$ and $p=(1,89,10)/100$. Set $A=\operatorname{diag}(x)$, $B=\sum_j p_j x_j$ and $\Phi_j=\sqrt{p_jx_j/B}$. This realizes the chosen weights with $B>11$ and $d=1$. The sign of $\mathcal{A}_1-\mathcal{A}_2$ at positive lag is the sign of
$r(\tau)-\tfrac12(1+e^{-(B-1)\tau}),\qquad
 r(\tau)=\sum_j p_j e^{(1-x_j)\tau}.$
This difference starts at zero with strictly negative derivative. At $\tau=1/10$ it is positive since $r(1/10)>0.89(1-0.1)>(1+e^{-1})/2$. At $\tau=1$ it is negative since $r(1)<0.01e+0.99/e<1/2$. Finally $r(6)>0.01e^5>1$. This gives three changes of preference.
