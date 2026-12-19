Varying the real metric exposes convex slope profiles and complementary local prices across blocks. Proposition 10.1 and Theorem 10.2 connect metric convexity to block comparison with fractional output ranks.

On rational frames set $A_S(g^tg)=h(gS)-h(S)+\lambda(g,S)$ and $\chi(t,S)=h(tS)+h(K_t)-h(S)+\lambda(t,S)$. For two frames $g,l$ the difference is $\chi(gl^{-1},lS)$. Applying (5) also to its inverse bounds the difference between the bottom and top $\mu S$ log singular sums. Equal Gram forms give equality, and density gives a unique continuous function on positive real matrices; it is monotone, adds on block sums, and

$A_S(cG)=A_S(G)+\tfrac12\mu S\log c,\qquad
A_S(b^tGb)=A_S(b^tb)+A_{bS}(G)\quad(b\in GL_n(\Q)).$

Only the metric parameter has been extended to the reals.

Proposition 10.1 (Convexity and slopes)

The response is convex along positive-matrix geodesics. On $\operatorname{diag}(e^{2z_i})$ it differs by a bounded quantity from the support function of the base polytope of $I\mapsto\mu(\pi_I S)$.

Proof

For projection with image $P$ and kernel $K$ factor the metric by a lower triangular block frame. Its kernel Gram form is $D=G_{22}$; the quotient form is $C=G_{11}-G_{12}D^{-1}G_{21}$. The cocycle gives $A_S(G)-A_P(C)-A_K(D)=\chi(\pi,S)-\chi(\pi,bS)$ for rational factors $G=b^tb$. The latter subtracted quantity is nonpositive; extend the resulting lower bound by continuity. Apply it on $S\oplus S$ after the integral change $(u,v)\mapsto(u+v,u)$ to the transported $G\oplus H$. Homogeneity gives

$A_S(G)+A_S(H)\ge A_S((G+H)/2)+A_S(2(G^{-1}+H^{-1})^{-1}).$

Arithmetic and harmonic iteration converges to the geometric midpoint: for this matrix limit conjugate to $I$ and a diagonal form and use constant product and shrinking difference in each entry. Dyadic subdivision proves geodesic convexity.

For $f(z)=A_S(\operatorname{diag}(e^{2z_i}))$ the cut lower bound gives $f(t1_I)\ge t\mu P+\chi(\pi_I,S)$, $t\ge0$. For the upper bound shear $S\oplus P$ by $(x,y)\mapsto(y-a\pi_Ix,x)$. Its signed loss is zero for rational $a$ by projection onto $x$ and identity on that kernel. In the transported identity metric the kernel block is $I+a^2\pi_I^t\pi_I$, the quotient block $(1+a^2)^{-1}I$. The cut lower bound on this split space gives $f(t1_I)\le t\mu P$ by approximation to $a^2=e^{2t}-1$. Write sorted $z$ as a common shift plus positive multiples of prefix indicators. Convexity bounds each increment by its recession value (write $x+v=(1-1/t)x/(1-1/t)+tv/t$). Successive cuts, retaining the kernel, give the reverse bound with the sum of their fixed cut constants. The finitely many greedy prefix slopes are exactly the vertices of the projection polytope.

Equation (6) gives $A_B(G)=\frac12\log(\det(B^tGB)/\det(B^tB))$ for ordinary full column frames $B$. At $B=V^t$ its diagonal transform, with the base Gram volume restored, is $c_\infty$.

Theorem 10.2 (Complementary block comparison)

Let $X=\prod_i X_i$ be generated, $T=[T_i]$ integral, $Y=TX,\ K=X\cap\ker T,\ u_i=\mu X_i,\ b=\mu Y$. Let $P$ be the base polytope of $r(I)=\mu\sum_{i\in I}T_iX_i$. At an order $\pi$ let $x_i^\pi=\mu Y_{\le i}-\mu Y_{<i}$ be the prefix gain and $H_\pi=\sum h(X_i\cap T_i^{-1}Y_{<i})$. Let $H_\pm(x)$ be the largest, respectively smallest, mean $H_\pi$ among distributions of orders with mean $x^\pi=x$ ($H_+$ largest). Put $D_z=\bigoplus e^{z_i}I$. With

$\begin{aligned}
 f(z)&=\ell_p(L_pY/\sum T_i\tau_{z_i}L_pX_i),\\
 G_K(z)&=\ell_p(L_pK/(L_pK\cap\bigoplus_i\tau_{z_i}L_pX_i)),\\
 c_K(a)&=\inf_z(A_K(D_z^2)-a\cdot z),\quad
 c_T(x)=\inf_z(\mathcal S_b(TD_z)-x\cdot z),
\end{aligned}$

extend the first two functions from $z\ge0$ by common translation. For $b_{p,T}(x)=\sup_z(f(z)-x\cdot z)$ and the usual convex conjugate $G_K^*$, one has

$\begin{aligned}
b_{p,T}(x)&=\Lambda_p(T,X)+G_K^*(u-x),\\
\sum_p\log p\,b_{p,T}(x)+H_+(x)
 &\le\lambda(T,X)+h(K)+c_K(u-x)\\
 &\le h(X)-h(Y)+c_T(x).
\end{aligned}$

Proof

After paying the raw loss at zero, the quotient is $L_pX/(L_pK+\bigoplus\tau_{z_i}L_pX_i)$. Its size is $u\cdot z-G_K(z)$, giving the first equality. Let $l_i$ be the cost of inserting block $i$ after saturating the preceding prefix. The increasing-gap proof of Section 8 works inside the pure output and shows $b_{p,T}(x^\pi)=\sum l_i$. Write $K_{\le i}$ for the prefix kernel and $\pi_i$ for its last projection. The raw prefix defect increases by $l_i$ less the old error killed on adjoining $T_i L_pX_i$. On $L_p(X_i\cap T_i^{-1}Y_{<i})$ that killed piece is the quotient by $\pi_i L_pK_{\le i}$, by restricted inverse image. Telescoping gives $b_{p,T}(x^\pi)=\Lambda_p(T,X)+\sum_i\Lambda_p(\pi_i,K_{\le i})$. In particular the intercepts are summably bounded on $P$ and the complementary projection polytope is $u-P$ since the $I$-projection of $K$ has rank $u(I)-b+r(I^c)$.

Cut $K$ in reverse order in the metric $D_z^2$. The Schur bound adds $(u-x^\pi)\cdot z+H_\pi-h(K)$ and the weighted last-projection losses. Mix orders, use convexity of each intercept, maximize the height kept and infimize over $z$. This gives the first inequality. For rational positive diagonal scales the cocycle gives

$\lambda(TD_w,X)+h(D_w^{-1}K)=
\lambda(T,X)+u\cdot w+h(K)+A_K(D_{-w}^2).$

Apply (5), subtract $x\cdot w$, approximate real scales and infimize. Alternatively multiply each block by an integer $d_i>0$: the ordered costs shift by $x_i^\pi v_p(d_i)$. Successive zero-cost matrix cuts on the scaled kernel still pay the projection losses, then (5) on the scaled map gives $\sum\log p\,b_{p,T}(x^\pi)+x^\pi\cdot\log d+H_\pi
\le\mathcal S_b(TD_{\log d})+h(X)-h(Y)$. Take $d_i\sim Me^{w_i}$, cancel $b\log M$, mix and optimize. This second proof of the outer comparison does not use real metric convexity. In one block it is precisely (5).

For $T=(p,1)$ on two full inputs the raw loss vanishes. In the order $p,1$ the greedy intercept is one at $p$: projection of its kernel $(1,-p)$ onto the last coordinate pays it. The opposite order pays zero. Dropping the projected kernel loses the entire first cost.
