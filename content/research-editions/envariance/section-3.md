The smallest Schmidt weight sets the scale. A channel that moves amplitude out of the tested space can hide a larger error than one that keeps every output inside it.
 Fix one party, with marginal $\rho$, support $S$ of finite dimension $r$, and local channel $\Phi$. Define the error of the best unitary description by
$\Delta_S(\Phi)=\min_{U\in\UU(S)}\dd(\Phi|_S,\Ad_U).$
Here $\Phi|_S$ means restriction of the input. We call $S$ invariant if all states on $S$ have outputs supported in $S$.
Theorem 3.1 (Sharp small-error bounds)
 Let $p$ be the smallest eigenvalue of $\rho$ on $S$, and suppose that $F_\psi\ge1-\ep$ with $0\le\ep\le p/2$. Then
$\Delta_S(\Phi)\le
 \begin{cases}
 h_p(\ep), & S\text{ invariant},\\
 \sqrt{h_p(\ep)}, & \text{in general},
 \end{cases}
 \qquad
 h_p(\ep)=1-\left(1-\frac{1-\sqrt{1-\ep}}p\right)^2 .$(3.1)
The invariant bound is attained for every probe with $r\ge2$. The general bound is attained whenever $S^\perp\ne0$. In both examples the other channels may be identities. For $r=1$ the invariant error is zero.

We prove a bound on the angle between the local dilation of the tested space and a copy of this space with a fixed bath state. This also gives a more detailed tradeoff when the error is larger.
Kretschmann, Schlingemann and Werner [16, Theorem 1] relate channel distance to the operator norm distance between dilations. Here we keep one bath vector fixed and use the polar factor of the corresponding Kraus operator. When the output stays in $S$, the positive remainder gives the stronger, quadratic estimate below.
Lemma 3.2 (From an angle to a channel)
 Let $V:S\to\HH\otimes\KK$ be an isometry and $Bx=x\otimes e$ for a unit $e\in\KK$. Put $P=VV^*$ and
$d=\|I_S-B^*PB\|,\qquad c=\sqrt{1-d}.$
There is a unitary $U$ on $S$ with $\|V-BU\|\le\sqrt{2(1-c)}$ and $\dd(\Phi|_S,\Ad_U)\le\sqrt d$, where $\Phi|_S$ is obtained by tracing out the bath. If $S$ is invariant, the latter bound improves to $d$.

Proof
Take $B^*V=UR$ by polar decomposition, extending the polar isometry to a unitary. Then $cI\le R\le I$, since $B^*V$ is square. Expanding the squared difference gives the norm bound. On every purified input $x$ the overlap of the dilated outputs is $z=\langle x,Rx\rangle\ge c$, with reference identities suppressed. Contractivity under partial trace gives the $\sqrt d$ bound.
If $S$ is invariant, $VS\subset S\otimes\KK$ since the probability of output outside $S$ vanishes. After undoing $U$, one Kraus operator is $R$. Put $q=\|Rx\|^2$. The remaining positive output has trace $1-q$. The trace norm of $\pr{x}-\pr{Rx}$ follows from its two possibly nonzero eigenvalues. Thus the half trace distance is at most
$\tfrac12\left(\sqrt{(1+q)^2-4z^2}+1-q\right).$
On $[c,1]$, $t\ge(t^2+c)/(1+c)$, so $z^2\ge(q+c)^2/(1+c)^2\ge c^2(1+q-c^2)$. For the last inequality, the two sides coincide at $q=c^2$, where the derivative of the convex left side is $2c/(1+c)\ge c^2$. The square root is at most $1+q-2c^2$, as required.

Lemma 3.3 (Return and the largest angle)
 Assume $r\ge2$, $F=F_\psi>1-p$, and put $\lambda=\|\rho\|$. For any given dilation of $\Phi$, restricted to $S$, one can choose $e$ in Lemma 3.2 so that
$d\le(1-F)/p,\qquad
 \sqrt F\le\max_{0\le u\le1}
 \left\{(1-p)u+\sqrt{p}\sqrt{pc^2u^2+\lambda d(1-u^2)}\right\}.$(3.2)

Proof
Let $\Omega=(\bigotimes_j V_j)\psi$ and choose the unit bath vector $\eta=(\bra\psi\otimes I)\Omega/\sqrt F$, grouping systems together. Then $\langle\psi\otimes\eta,\Omega\rangle=\sqrt F$. Let $\tau$ be the marginal of $\pr\eta$ on the selected bath, take its largest eigenvalue $\mu$ and a corresponding unit eigenvector $e$. Across the cut consisting of this party and its bath against all others, the two vectors have marginals $V\rho V^*$ and $\rho\otimes\tau$. Projection onto $\ran P$ therefore gives
$F\le\tr P(\rho\otimes\tau)\le\text{sum of the largest $r$ eigenvalues of }\rho\otimes\tau .$
The last inequality follows by summing diagonal weights of the rank-$r$ projection in an eigenbasis. In the array of products of eigenvalues, one row for each positive eigenvalue of $\rho$, missing any row loses at least $p$. Since $F>1-p$, the $r$ entries must take one from each row, and their sum is at most $\mu$. In particular $\mu\ge F$.
Set $D_0=I-B^*PB$ and $K=P(\rho\otimes\tau)P|_{\ran P}$. The part of $\rho\otimes\tau$ orthogonal in the bath to $e$ has norm at most $(1-\mu)\lambda$ and is supported orthogonally to $\ran B$. Since $\tr P(I-BB^*)=\tr D_0$,
$\tr K\le\mu-\mu\tr(\rho D_0)+(1-\mu)\lambda\tr D_0 .$
We have $\mu p>(1-\mu)\lambda$ since $p+\lambda\le1$ and $1-\mu<p$. Thus
$1-F\ge pd+(1-\mu)\big[1-(p+\lambda)d\big]\ge pd.$
In particular $c>0$. Let $v$ be a unit top eigenvector of $D_0$ and $a=\langle v,\rho v\rangle\ge p$. Keeping the $v$ term and dropping the nonpositive contribution of $D_0-d\pr v$ gives
$\tr K\le\mu(1-da)+(1-\mu)\lambda d .$(3.3)
The unit vector $w=PBv/c$ satisfies $B^*w=cv$. Hence the smallest eigenvalue $t_r$ of $K$ obeys
$t_r\le\langle w,Kw\rangle\le\mu c^2a+(1-\mu)\lambda d .$(3.4)
Order the eigenvalues $\lambda_i$ of $\rho|_S$ and $t_i$ of $K$ decreasingly. Project $\psi\otimes\eta$ onto $\ran P$ on this side of the cut, leaving its overlap with $\Omega$ unchanged. The coefficient matrices of the two vectors now have singular values $\sqrt{t_i}$ and $\sqrt{\lambda_i}$. The singular-value trace inequality [15] on their finite joint Schmidt spaces gives $\sqrt F\le\sum_i\sqrt{\lambda_i t_i}$. Put
$u=\sqrt\mu,\qquad s=\sqrt{\mu c^2+(1-\mu)\lambda d/p}.$
Then $0<uc\le s\le u$ by $\mu p\ge(1-\mu)\lambda$. Applying $2\sqrt{xy}\le bx+y/b$ with $b=u$ for $i<r$ and $b=s$ for $i=r$ gives
$2\sqrt F\le(1-p)u+ps+\frac{\tr K}u+
                   \left(\frac1s-\frac1u\right)t_r .$
By (3.3) and (3.4) the last two terms together are at most
$(1-a)u+\frac{u^2c^2a+(1-\mu)\lambda d}{s}\le (1-p)u+ps ,$
since the coefficient of $a$ is nonpositive. This proves (3.2).

Proof of Theorem 3.1
For $r\ge2$ we have $d\le1/2$. Put $J=\lambda d-pc^2$. If $J\le0$ the expression in braces in (3.2) increases with $u$. For $J>0$ it is concave with derivative at $1$ equal to $1-p-J/c\ge0$, since $J\le(1-p)d$ and $d\le c$. Thus $\sqrt F\le1-p+pc$. Solving for $d$ and using Lemma 3.2 proves both bounds. For $r=1$ the state is a product across this cut. The local output has probability at least $F$ on the input ray, so its distance from that pure state is at most $\sqrt{1-F}$ by purification. This is (3.1) for $p=1$. In this case a dilation of the input ray also has squared projection at least $F$ onto $S\otimes\CC e$ for a suitable $e$, by normalizing its component in $S\otimes\KK$.
For attainment put $c=1-(1-\sqrt{1-\ep})/p$, $d=1-c^2$. Choose an eigenvector $v$ of weight $p$. Rotate it to $c v+\sqrt d\,y$ for a unit $y\perp S$ and fix $S\cap v^\perp$. The return is $(1-p+pc)^2$ and every unitary on $S$ gives distance at least $\sqrt d$ on $v$. For the invariant example choose an orthogonal eigenvector $w$ in $S$ and Kraus operators
$I-(1-c)\pr v,\qquad \sqrt d\,\ket w\bra v .$
The jump has zero expectation in $\rho$, so the return is the same. For any comparison unitary $U$, input $U^*v$ would give outcome $v$ with certainty under $U$, and with probability at most $1-d$ under the channel. Thus the distance is at least $d$.

Corollary 3.4 (Larger errors on invariant supports)
 For a bipartite probe of rank $r\ge2$, suppose the first support is invariant and let $x=\Delta_S(\Phi)$. Write $J_x=(\lambda+p)x-p$. For $F>1-p$ one has $F\le G(x)$, where
$G(x)=
 \begin{cases}
 (1-p+p\sqrt{1-x})^2,&J_x\le (1-p)\sqrt{1-x},\\
 \lambda x\left(p+(1-p)^2/J_x\right),&J_x>(1-p)\sqrt{1-x}.
 \end{cases}$
For every $x\in[0,1]$ for which $G(x)>1-p$, equality is attainable.

Proof
Squaring the maximum in (3.2) gives $G(d)$. Indeed, the endpoint criterion is the derivative test just used. For an interior maximum write the second radicand as $\lambda d-J_d u^2$ and apply Cauchy–Schwarz to the vector $(\sqrt{J_d}u,\sqrt{\lambda d-J_d u^2})$, whose optimal direction lies in the allowed arc by the derivative test. The pieces agree at the switch, and $G$ is nonincreasing since on the second branch $G'(x)=\lambda p[1-(1-p)^2/J_x^2]\le0$, using $J_x\le\lambda\le1-p$. Now $x\le d$ by Lemma 3.2.
Use the invariant example with $d=x$ and $w$ of weight $\lambda$, choosing distinct vectors also for a flat spectrum. Its distance is exactly $x$ by the same measurement and Lemma 3.2 with the no-jump bath vector. On the second party damp the paired $v$ towards the paired $w$ with probability $1-b^2$. Only the two no-jump or the two jump outcomes contribute, giving
$F=(1-p+p\sqrt{1-x}\,b)^2+\lambda p x(1-b^2).$
The maximizing $b$ is $1$ on the first branch and $(1-p)\sqrt{1-x}/J_x$ on the second. This gives the asserted envelope.
