Averaging changes which effects dominate. The first outcome count at which the reversal becomes possible depends on the dimension of the system.
 The average introduces a constraint that is absent from the worst-input calculation. An outcome's largest probability cannot exceed $d$ times its probability on the maximally mixed input. To see the consequences, use scaled effects and coordinates
$H_i=nA_i,\qquad u_i=\tr(H_i)/d,\qquad v_i=\norm{H_i},
 \qquad u_i\le v_i\le\min(du_i,n),\qquad \sum_i u_i=n .$
For $\alpha=1+\lambda$ put
$f_\lambda(u,v)=\alpha(u-1)^2+(\alpha u-\lambda)(v-u).$
Expanding (2.3) gives
$V_\lambda(\Ea,A)=-\frac{1-\lambda}{n^2}\sum_i f_\lambda(u_i,v_i),
 \qquad n^2D=\sum_i f_1(u_i,v_i).$(4.1)
The normalization by $n$ in the next theorem is natural since $V_\lambda$ is at most $\lambda(1-\lambda)(d-1)/n$.
Theorem 4.1 (Sharp bound across outcome counts)
 In dimension $d$, for every $0\le\lambda\le1$,
$\sup_{n,A} n V_\lambda(\Ea,A)=
 \frac{1-\lambda}{4(1+\lambda)}
 \pp{(\sqrt d-1)\lambda-2}^{\,2},\qquad [z]_+=\max(z,0).$(4.2)
In particular the averaged score is monotone for all finite measurements precisely in dimensions $d\le9$.

Proof
At fixed $u$, minimizing over $u\le v\le du$ gives the lesser of
$h(u)=\alpha(u-1)^2,\qquad
 l(u)=\alpha d u^2-[2\alpha+(d-1)\lambda]u+\alpha .$
If $(\sqrt d-1)\lambda\le2$ then $2\alpha+(d-1)\lambda\le2\alpha\sqrt d$, so both quadratics are nonnegative. The uniform measurement gives zero reversal. Otherwise put
$y=\frac{(\sqrt d+1)\lambda}{2\alpha},\qquad
 z=\frac{y}{\sqrt d},\qquad
 T(u)=2\alpha(y-1)u+\alpha(1-y^2).$
Here $z<1<y$. The two identities
$h(u)-T(u)=\alpha(u-y)^2,\qquad l(u)-T(u)=\alpha d(u-z)^2$
give a common tangent. Since the mean of $u_i$ is one, the mean of $f_\lambda$ is at least $T(1)=-\alpha(y-1)^2$. This gives the upper bound.
To approach it, take $k$ a multiple of $d$, with $k/n$ tending to $(y-1)/(y-z)$ through values in $(0,1)$. Use $k/d$ copies of an orthonormal basis of rank-one projections scaled by $dz$ as the first $k$ matrices $H_i$. Take the others equal to $[(n-kz)/(n-k)]I$. These matrices sum to $nI$. Their two kinds approach the points of tangency, so the bound is sharp. When the right side is positive, equality at finite $n$ requires each effect to have $(u,v)=(z,dz)$ or $(y,y)$, by the two squares and linearity in $v$. Thus the first group is rank one and sums to a scalar matrix, and the second group is scalar. In particular exact attainment for some $n$ is equivalent to rationality of the required fraction. Finally there exists a $\lambda<1$ with $(\sqrt d-1)\lambda>2$ precisely when $d>9$.

Theorem 4.2 (First failing outcome counts)
 A strict reversal of $\Ea$ is possible precisely for $d\ge10$ and $n\ge N_d$, where
$\begin{array}{c|rrrrrrrc}
 d&10&11&12&13&14&15&16&\ge17\\ \hline
 N_d&91&56&28&10&6&5&5&4
\end{array}$
In every such case a commuting POVM with positive definite effects suffices.

Proof of existence
It suffices to give $H_i$ summing to $nI$ with
$G=\sum_i f(u_i,v_i)<0,\qquad
 f(u,v)=2(u-1)^2+(2u-1)(v-u),$(4.3)
by (4.1) and Lemma 2.1. Appending $H=I$ and dividing all scaled effects by the new count preserves $G$. A sufficiently small admixture of uniform noise preserves strict negativity and makes every effect positive definite.
Take $n=N_d$. For $d=10,11$, let $P_i$ be the projections of an orthonormal basis. Set
$c=\frac d{n-d},\qquad z=\frac{d+3+4c}{4(d+c)},\qquad
 H_i=\begin{cases} dz P_i & i\le d,\\
 (n-dz)I/(n-d)& i>d .\end{cases}$
This gives $G=-9/656,-5/92$, respectively. For the remaining dimensions fix a rank-one projection $P$ and set $Q=I-P$. At $d=12$ the following four types suffice, with the displayed multiplicities:
$\begin{array}{c|cccc}
 128 H_i &451 P&138 Q&97 P+134 Q&132 I\\
 \text{multiplicity}&1&3&1&23
 \end{array}$(4.4)
The sums of the two coefficients are both $3584=28\cdot128$. Here $G=-1/98304$.
For $13\le d\le16$ set $z=(d+2+2/(n-1))/(4d)$. For $d\ge17$ set $z=4/d$. Take
$H_1=dzP,\qquad H_i=\frac{nI-dzP}{n-1}\quad(2\le i\le n).$(4.5)
In each case $dz\le n$ and
$G=2dz^2-(d+2)z+2+\frac{2(1-z)}{n-1}.$
The values in order for $13$ through $16$ are $-49/8424,-1/700,-5/96,-89/512$. For $d\ge17$ the value is $4(16-d)/(3d)$. The converse, which must account for the joint normalization of the effects, is proved in Appendix A.
