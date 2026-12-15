Change how position encodes the two alternatives and the compatibility test changes too. The energy and cutoff calculations quantify the price of that change.

Keep the same box, the same sign detector and the same quadrature time $T_*=\pi m/3$. Vary only the two-dimensional local subspace and prepare (5.1) in the chosen basis. Set $u=x+\pi/2$, $\phi_k(u)=\sqrt{2/\pi}\sin(ku)$ on $(0,\pi)$, and $S=\sgn(u-\pi/2)$ as a multiplication operator. Write $U=e^{-\ii H T_*}$, $S_*=U^* S U$. Thus $U\phi_k=e^{-\ii\pi k^2/6}\phi_k$. Call $K$ a spectral cutoff when only $\phi_1,\ldots,\phi_K$ may be used in the initial code.
Theorem 6.1 (Least cutoff for equal-visibility quadratures)
 Among all two-dimensional compressions of $(S,S_*)$ unitarily equivalent to $(qX,qY)$, the least cutoff permitting $q^2>6/7$ is five. Four occupied modes suffice.

Proof
For the upper bound take
$g'=(2\phi_1-\phi_5)/\sqrt5,\qquad
 e'=(-3\phi_2+2\phi_4)/\sqrt{13}.$
They have opposite reflection parity and the same two evolution phases as the lowest pair. The sign matrix between rows $(1,5)$ and columns $(2,4)$ is
$\frac1\pi\begin{pmatrix}-8/3&16/15\\8/21&-16/9\end{pmatrix}.$
Indeed for opposite parities the entry for $j,k$ is $-\tfrac{2}{\pi}\bigl(\sin((j-k)\pi/2)/(j-k)
-\sin((j+k)\pi/2)/(j+k)\bigr)$ by integrating on the left half. Thus $q=\langle g',Se'\rangle=7864/(315\pi\sqrt{65})>0.985$. The two compressions are $qX,qY$, and Proposition 5.1 gives the contradiction.
For the lower bound let $P_4$ project onto the first four modes. Any such compression requires $q\le\|P_4(S+\ii S_*)P_4/2\|$, since $(X+\ii Y)/2$ has norm one. In row order $(1,3)$ and column order $(2,4)$ the sign block is $R_4/\pi$, with
$R_4=\begin{pmatrix}-8/3&16/15\\-8/5&-16/7\end{pmatrix}.$
The corresponding entries of $S_*$ acquire multipliers $-\ii$ and $e^{5\pi\ii/6}$ respectively on the two rows. The two off-diagonal blocks of $P_4(S+\ii S_*)P_4/2$ therefore have norms
$\|\diag(1,1/2)R_4\|/\pi,\qquad
 \|R_4^{\mathsf T}\diag(0,\sqrt3/2)\|/\pi.$
Both are strictly below $\sqrt{6/7}$. For the first, putting $B=\diag(1,1/2)R_4$, the leading minors of $(6/7)(157/50)^2 I-BB^{\mathsf T}$ are $15923/78750$ and $2312184967/4823437500$. For the second use the Euclidean length of the second row of $R_4$ and $\pi>157/50$. The diagonal blocks vanish, so the larger off-diagonal norm bounds every smaller cutoff as well.

The restriction to a common visibility and these two quadratures limits the scope of this minimum to the stated measurement class. The calibrated apparatus of Section 4 was proved exact on the two lowest modes only. Here the sign tests are the ideal position measurements. The positive contradiction margin also survives sufficiently accurate finite pulses. On any fixed finite mode space (4.7) and strong convergence of $a_\delta$ give convergence of all four probabilities.
6.1 The exact Pauli subspace
There is a further distinction between exceeding the threshold and realizing perfect qubit observables. We determine the whole subspace on which these two signs anticommute. Write $P$ for reflection $u\mapsto\pi-u$, $\Pi_3$ for the projection onto the modes with $3\mid k$, and $\Pi$ for the projection onto $\mathcal K=\ker \Pi_3\cap\ker(S\Pi_3 S)$.
Theorem 6.2 (Exact sector and kinetic energy)
 For every $\psi\in L^2(0,\pi)$,
$\|(SS_*+S_*S)\psi\|^2=\tfrac{32}{9}\|(I-\Pi)\psi\|^2 .$(6.1)
The space $\mathcal K$ reduces both signs. It consists of independent profiles on $(\pi/6,\pi/2)$ and $(\pi/2,5\pi/6)$ symmetric about $\pi/3$ and $2\pi/3$ respectively, and zero elsewhere. The minimum kinetic form energy among its normalized $H_0^1(0,\pi)$ vectors is $9/(2m)$.

Proof
Put $\omega=e^{2\pi\ii/3}$ and $C=I+(\omega-1)\Pi_3$. Squares modulo twelve give
$U=e^{-\ii\pi/6}(P_+-\ii P_-)C,\qquad P_\pm=(I\pm P)/2 .$
Since $PS=-SP$ and $PC=CP$, this gives $S_*=\ii C^*SC P$. With $\mathcal W=S C^* S C$ we obtain $SS_*+S_*S=\ii(\mathcal W-\mathcal W^*)P$.
Fold a function into the triple of values at $u,2\pi/3-u,2\pi/3+u$, $0<u<\pi/3$. This is a unitary identification with a three-component function on the shorter interval. Each $\phi_{3k}$ becomes a scalar times the fixed unit vector $\mathbf v=(1,-1,1)^{\mathsf T}/\sqrt3$, and sine completeness there makes $\Pi_3$ the pointwise projection onto $\mathbf v$. The diagonal sign matrix in each triple has one sign differing from the others almost everywhere, so $|\langle \mathbf v,S\mathbf v\rangle|=1/3$. Thus $\mathcal W$ fixes the orthogonal complement of $\spn\{\mathbf v,S\mathbf v\}$. On the span it is a product of two rank-one phase rotations with determinant one and trace
$2+(\bar\omega-1)+(\omega-1)+|\omega-1|^2/9=-2/3 .$
Its two eigenvalues are $-1/3\pm2\sqrt2\,\ii/3$. The complementary line is the folded $\mathcal K$. Both $S$ and $P$ preserve $\mathcal K$ by its definition and $C$ acts there as the identity. This proves reduction and (6.1).
For $u<\pi/6$ orthogonality to $\mathbf v,S\mathbf v$ sets the first component to zero and equates the last two. For $u>\pi/6$ it sets the last to zero and equates the first two. This gives the stated profiles. In the form domain the outer traces vanish by continuity, and symmetry then forces both middle traces to vanish. The sharp Dirichlet inequality on either interval of length $\pi/3$ gives $\int|\psi'|^2\ge9\int|\psi|^2$. A first sine arch on either interval, extended by zero, attains equality in the form domain.

Choose any real normalized even profile $g'\in\mathcal K$ (even about $\pi/2$) and set $e'=Sg'$. These are orthogonal and $S,S_*$ restrict to $X,Y$ on their span, since $S_*=\ii SP$ there. Conversely a compression to $X,Y$ preserves norms for both operators and hence is invariant and contained in $\mathcal K$. Thus (5.1) can realize $(p_1,p_2,p_3,p_4)=(0,0,0,1/12)$ with genuine position signs in the original box. Smooth profiles supported away from the cuts can approach the minimum energy by symmetric form approximation to the sine arches. No nonzero finite sine polynomial belongs to $\mathcal K$, since it would vanish on an open interval.
