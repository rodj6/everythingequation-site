A large score can offset a small probability. Capping the score cuts away part of the Fisher region, and its new boundary can be written down exactly.
 The distinction between a minimum and an infimum already appears in a three-level system. We use the local model of Yamagata [11, Appendix C], who proves nonattainment and constructs an approximating sequence. In the basis $a=\ket{+}, b=\ket{-}, c=\ket{2}$ its data are
$\rho=\tfrac12(aa^*+bb^*),\quad L_1=ab^*+ba^*,\quad
 L_2=\sqrt2(ac^*+ca^*).$
Then $Q=I_2$ and PCC holds. The eigenvectors of $L_1$ on the support, together with $c$, give a hollow basis. The outcome $c$ is null and carries a nonzero second response. We ask how much information is retained when the absolute second score at every positive-probability outcome is bounded by $M$.
Theorem 5.1 (Diagonal Fisher region)
 Impose $|s_{a2}|\le M$ whenever $p_a>0$, with $M\ge0$. Let $\beta=M^2$ and $z=(\F)_{22}$. For finite POVMs the possible pairs of diagonal entries are precisely
$\begin{aligned}0&\le z\le\min(1,\beta,\sqrt{\beta/2}),\\
 0&\le(\F)_{11}\le 1-g_\beta(z),&
 g_\beta(z)&=
 \begin{cases}
 0,&z\le1/2,\\
 z(2z-1)^2/(\beta-z),&z>1/2 .
 \end{cases}\end{aligned}$(5.1)
Every pair occurs with $(\F)_{12}=0$. For $\beta\ge(7+\sqrt{29})/2$ the minimum of $\tr(I_2-\F)$ is $1/(\beta-1)$ and four outcomes suffice.

Proof
At an effect $E$ with $p=(E_{aa}+E_{bb})/2>0$ put $h=(E_{aa}-E_{bb})/(2p)$. Its scores are $u=\Re E_{ab}/p$ and $v=\Re E_{ac}/(\sqrt2 p)$. Positive two-by-two minors imply
$u^2\le1-h^2,\qquad
 p v^2\le(1+h)E_{cc}/2.$(5.2)
Taking expectations over outcomes gives $\mathbb E h=0$, $\mathbb E v^2=z$ and $1-(\F)_{11}\ge\mathbb E h^2$. Also $z\le\min(1,\beta)$.
Suppose $z>1/2$. Split each probability $p$ into fractions $v^2/\beta$ and $1-v^2/\beta$. The first group has total mass $t=z/\beta$. If $h_1$ is its conditional mean of $h$, Jensen's inequality and (5.2) give
$1\ge\sum_{p>0}\frac{2pv^2}{1+h}\ge\frac{2z}{1+h_1},$
with zero numerator terms omitted. Hence $h_1\ge2z-1>0$, $t<1$, and the other conditional mean $-th_1/(1-t)$ is at least $-1$. Thus $2z^2\le \beta$ and $\mathbb E h^2\ge t h_1^2/(1-t)\ge g_\beta(z)$. For $z\le1/2$, $2z^2\le z\le \beta$ already.
For attainment, take outer products of the following vectors, with each sign independently ranging over $\{-1,1\}$. Write
$d_\sigma(h)=\sqrt{(1+h)/2}\,a+\sigma\sqrt{(1-h)/2}\,b .$
For $z\le1/2$ use $d_\sigma(0)/\sqrt2+\tau e^{i\phi}c/2$ with $\cos\phi=\sqrt{2z}$. For $z>1/2$ put $h_1=2z-1$, $h_0=-t h_1/(1-t)$ and use
$\sqrt{t/2}\,d_\sigma(h_1)+\tau c/2,\qquad
 \sqrt{1-t}\,d_\sigma(h_0).$
Summing over signs cancels cross terms, and the mean-zero condition on the two $h$ values gives the identity. In the latter construction the second scores are $\tau\sqrt \beta$ and zero respectively. In the former they are $\tau\sqrt z$. Indeed $p=t/4$ for each member of the four-vector group in the latter case and $v^2=(1+h_1)/(2t)=\beta$. The first inequality in (5.2) is tight, and opposite $\sigma$ give opposite first scores at fixed second score. Hence the constructions give the upper boundary and zero cross information. Pooling each such pair erases the first score, and labelled randomization supplies the interval between the two endpoints.
For the trace objective minimize $1-z+g_\beta(z)$. For $\beta$ in the stated range, $z=1$ is feasible. Above $1/2$ the product of $z/(\beta-z)$ and $(2z-1)^2$ is convex because both factors are nonnegative, increasing and convex. The left derivative of the objective at one is $-1+\beta/(\beta-1)^2+4/(\beta-1)\le0$, so one is optimal. There $h_1=1$ and the repeated identical effects can be merged, giving four outcomes.

Every finite measurement has some finite score cap. Thus exact attainment is impossible here, even though the infimal loss is zero. For sufficiently small allowed trace loss $\ep$, the least possible cap is precisely $\sqrt{1+1/\ep}$, by monotonicity and Theorem 5.1. This quantifies what is required of the rare outcomes in an approximating sequence.
