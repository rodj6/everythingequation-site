A separate classical explanation for each pair of times would leave a compatibility question. Here a single model must account for every pair at once.

The three-box experiment excludes a single joint assignment to all its settings, as reviewed in Appendix A. Does the two-box example in the appendix of [1] do so as well? Keep its two original modes but allow arbitrary sampling times. A classical sign model means random functions $A(t),B(u)$ on one probability space giving the required joint distribution for each pair $(t,u)$. No dynamics is built into this definition.
5.1 The two-particle state
Use $X=\left(\begin{smallmatrix}0&1\\1&0\end{smallmatrix}\right)$, $Y=\left(\begin{smallmatrix}0&-\ii\\\ii&0\end{smallmatrix}\right)$. In a real orthonormal pair $(g,e)$ set $f=(g+\ii e)/\sqrt2$ and $\bar f=(g-\ii e)/\sqrt2$. Take the following version of the spatial Frauchiger–Renner (FR) state [11, 1]:
$\Phi=\frac{f\otimes\bar f+\bar f\otimes f-\ii\bar f\otimes\bar f}{\sqrt3}.$(5.1)
This is the complex conjugate of the displayed spatial state in [1]. Conjugation compensates for reversing the Heisenberg time convention there (Appendix A). The all-time conclusions hold for either state by reversing both time arguments.
Let $q\in[0,1]$ scale the equatorial observables $q(X\cos\alpha+Y\sin\alpha)$. In the original box $q=c$ and $\alpha=\Delta t$ by (3.3). With setting $0$ denoting phase zero and setting $1$ phase $\pi/2$, the cross-party moments, including the constant first entry on each side, satisfy
$\E\left[\begin{pmatrix}1\\ A_0\\ A_1\end{pmatrix}
       \begin{pmatrix}1&B_0&B_1\end{pmatrix}\right]
 =\frac13\begin{pmatrix}3&-2q&-q\\-2q&2q^2&2q^2\\-q&2q^2&-q^2\end{pmatrix}.$(5.2)
This notation prescribes only the individual entries at this stage. The coefficient matrix of (5.1) in $(g,e)$ is $\left(\begin{smallmatrix}2-\ii&-1\\-1&2+\ii\end{smallmatrix}\right)/(2\sqrt3)$. Multiplying by $I,X,Y$ on the two factors gives (5.2). The pair probabilities follow from $\Prob(A_j=s,B_k=t)=(1+s\E A_j+t\E B_k+st\E A_jB_k)/4$.
Proposition 5.1 (Fixed quadratures)
 The four pair laws in (5.2) admit a common joint law if and only if $q^2\le6/7$.

Proof
In order, let $p_1,p_2,p_3,p_4$ be the probabilities of $(A_1,B_0)=(-,+)$, $(A_1,B_1)=(+,+)$, $(A_0,B_1)=(+,-)$ and $(A_0,B_0)=(+,+)$. Then
$\begin{aligned}p_1=p_3&=\tfrac14-\tfrac{q}{12}-\tfrac{q^2}{6},&
 p_2&=\tfrac14-\tfrac{q}{6}-\tfrac{q^2}{12},&
 p_4&=\tfrac14-\tfrac{q}{3}+\tfrac{q^2}{6}.\end{aligned}$(5.3)
The last event is contained in the union of the first three for common assignments. As calculated in [2, Notes 3 and 5], the margin $p_1+p_2+p_3-p_4=(6-7q^2)/12$ gives necessity.
Note 5 of [2] gives a joint law at the box value. To prove sufficiency on the whole interval, first construct a law at the endpoint $q_\star=\sqrt{6/7}$. In the order $(A_0,A_1,B_0,B_1)$ take the four strings $v_j$ and assign masses $(w_j\pm d_j)/2$ to $\pm v_j$, respectively, where
$(v_j)=(\signs{++++},\signs{+++-},\signs{+-++},\signs{+--+}),\quad
 w=\tfrac1{14}(5,3,3,3),\quad d=-q_\star(1/3,1/6,1/6,0).$
All masses are nonnegative. Summing the strings with weights $d_j$ and the cross-products with weights $w_j$ gives (5.2) at $q=q_\star$. Multiply each of the four signs by an independent sign of mean $q/q_\star$ to obtain the full interval.

5.2 A continuum of settings
Rotate phase coordinates to the orthonormal axes $(2,1)/\sqrt5$ and $(-1,2)/\sqrt5$. If $\theta,\varphi$ denote angles in these axes, the desired means and products become
$m(\theta)=-\tfrac{\sqrt5}{3}q\cos\theta,\qquad
 K(\theta,\varphi)=q^2\bigl(\cos\theta\cos\varphi
                    -\tfrac23\sin\theta\sin\varphi\bigr).$(5.4)
Indeed these axes diagonalize the lower right block of (5.2). The next certificate uses the finite-polytope method of [12].
Theorem 5.2 (All pairs of times)
 The laws (5.4) admit a classical sign model whenever
$q^2\le \frac{3(1+\sqrt2)}{10}.$
In particular this holds for $q=8/(3\pi)$. For the eight directions $j\pi/4$ in the rotated axes the sharp threshold is $q^2=3\sqrt2/5$.

Proof
Write $\kappa=\sqrt2$, $\lambda=\sqrt{3\kappa}$, $\nu=\kappa\lambda$, $z=\lambda/\sqrt5$. For $q=z$ take strings of signs for directions $j\pi/4$, $0\le j<4$, and assign the opposite directions the negatives. Draw a row of the following table with probability equal to its last entry divided by 60.
$\begin{array}{ccc}
\hline
 a&b&60\,\Prob(\text{row})\\\hline
 \signs{++++}&\signs{++--}&30+3\kappa-10\nu\\
 \signs{++++}&\signs{+---}&-15+6\kappa-10\lambda+10\nu\\
 \signs{++++}&\signs{----}&24-15\kappa\\
 \signs{-+++}&\signs{---+}&18-27\kappa+10\nu\\
 \signs{-+++}&\signs{----}&-9+21\kappa+10\lambda-10\nu\\
 \signs{--++}&\signs{--++}&24-9\kappa\\
 \signs{--++}&\signs{---+}&-18+24\kappa\\
 \signs{+-++}&\signs{-++-}&6-3\kappa\\\hline
\end{array}$
The entries sum to 60. Positivity follows by substituting $1.414<\kappa<1.415$, $2.059<\lambda<2.061$ and $2.911<\nu<2.916$. With probability $1/2$ interchange parties and independently with probability $1/2$ reflect both strings by $\mathcal R(a)=(a_0,-a_3,-a_2,-a_1)$. Putting $\widehat a=(1,a_0,a_1,a_2,a_3)^{\mathsf T}$, $u=(1,\kappa/2,0,-\kappa/2)^{\mathsf T}$, $v=(0,\kappa/2,1,\kappa/2)^{\mathsf T}$, the finite sum to check is
$\begin{aligned}&\sum_{\rm rows}\frac{\Prob(\text{row})}{4}
 \sum_{P\in\{I,\mathcal R\}}
 \bigl(\widehat{Pa}\,\widehat{Pb}^{\mathsf T}
      +\widehat{Pb}\,\widehat{Pa}^{\mathsf T}\bigr)\\
 &\hspace{25mm}=
 \begin{pmatrix}
 1&-\lambda u^{\mathsf T}/3\\
 -\lambda u/3&z^2(uu^{\mathsf T}-2vv^{\mathsf T}/3)
 \end{pmatrix}.\end{aligned}$
This follows by substitution using $\kappa^2=2$ and $\nu=\kappa\lambda$. It supplies precisely (5.4). For the reverse bound take Alice's angles $0,\pi/2$ and Bob's $-\pi/4,\pi/4$. The sum of the first three products minus the fourth, in row order, has expectation $5\sqrt2\,q^2/3$ and absolute value two for deterministic signs. This proves sharpness on the octagon, with smaller radii obtainable by independent local randomization.
For the full circle put $n_\theta=(\cos\theta,\sin\theta)$. The convex hull of $z n_{j\pi/4}$ contains the disk of radius $z\cos(\pi/8)$. Resolve $q n_\theta$ in the triangle consisting of the center and the two adjacent vertices. Use the same barycentric weights on zero and the two assigned signs as a conditional mean. This mean is continuous and piecewise analytic in the angle. Convert it to a binary sign using a uniform variable on $[0,1]$ at each party, independent between parties and of the table, but reused at all angles of that party. Linearity of means and bilinearity of products prove (5.4) simultaneously. Squaring the inradius gives the claimed constant. The box lies strictly inside, since $\pi>3.14$ and $\sqrt2>1.414$ imply $64/(9\pi^2)<3(1+\sqrt2)/10$. The two sides are approximately $0.7205$ and $0.7243$, respectively, a margin of about $0.0038$ in squared visibility.

The optimal circle radius is left open. The two-setting correlation test already excludes $q^2>3/\sqrt{13}$. Indeed the sum and difference of two unit vectors are orthogonal, of lengths $2\cos u,2\sin u$ for some $u\in[0,\pi/2]$. Align the other party's two vectors with their images under $\diag(1,-2/3)$ and optimize over $u$. The maximum is twice $q^2$ times the Frobenius norm of that matrix, namely $2q^2\sqrt{13}/3$.
Corollary 5.3 (Continuous position paths)
 For the two lowest box modes and (5.1), there is a probability law on continuous position paths with the exact equal-time Born density at every time and all the required different-time sign pairs, one sign from each site.

Proof
Given the randomized strings, let $p_i(t)$ denote the conditional positive probability from the triangle construction. Strict disk inclusion keeps $0<p_i(t)<1$ uniformly. With independent uniforms $\xi_i$ as above, declare the sign positive for $\xi_i<p_i(t)$ and negative for $\xi_i>p_i(t)$. Set
$u_i=\begin{cases}
 (p_i-\xi_i)/p_i,&\xi_i\le p_i,\\
 (\xi_i-p_i)/(1-p_i),&\xi_i>p_i .
 \end{cases}$
These are continuous functions of time. At each fixed time, conditional on the strings and the quadrant, the two $u_i$ are independent uniforms. To glue the quadrants, put
$l=\min(u_1,u_2),\quad \zeta=2l-l^2,\quad
 \eta=\tfrac12\left(1+\frac{u_1-u_2}{1-l}\right),$
$(v_1,v_2)=\sqrt \zeta\bigl(\min(1,2\eta),\min(1,2-2\eta)\bigr).$
Almost surely $0<\xi_i<1$, so $l<1$ throughout. Conditional on $l$, either index is equally likely to be the minimum and the larger value is uniform on $[l,1]$. Thus $\zeta,\eta$ are independent uniforms. The last map gives a uniform square by splitting at $\eta=1/2$ and using the maximum coordinate $\sqrt \zeta$. Both $v_i$ tend to zero at a crossing of either sign.
In each quadrant map this square to the instantaneous conditional Born law of the two absolute positions by inverse distribution functions, first the marginal in the first variable, then the conditional law in the second. These inverses are continuous in time and the arguments for $v_i<1$ and send $(0,0)$ to $(0,0)$. Indeed the two-mode coefficient matrix in (5.1) is invertible and remains so under local free evolution. The vector $(g(x),e(x))$ never vanishes in the interior. Hence every interior vertical slice, including $x=0$, has a nonzero analytic amplitude as a function of the other position. Its density integrates positively on every subinterval. This gives strict increase and continuity of the distribution functions and hence continuity of their inverses, including at lower endpoints. Attach the quadrant signs and set both positions to zero at ties. The four maps glue continuously there. At each fixed time ties are null, and the quadrant probabilities are the Born probabilities by Theorem 5.2. This proves both assertions.

The construction deliberately sends both coordinates through the origin at a crossing. It prescribes neither the Schrödinger current nor Bohmian velocities. It shows how little the equal-time density and the indicated sign pairs alone determine the dynamics.
