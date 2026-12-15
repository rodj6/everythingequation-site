Vary the initial law while holding the dynamics fixed. The boundary of the resulting entropy region records which variations remain possible.

Write $H(p)=-\sum_i p_i\log p_i$ with $0\log0=0$ and natural logarithms. For a product dilation starting at $p\otimes\rho$ let $Q=S(p\otimes\rho)$ with marginals $Tp$ and $Q_2$. Then
$H(Tp)-H(p)=
 [H(Q)-H(p\otimes\rho)]+I_Q(1:2)-[H(Q_2)-H(\rho)].$
The first term is nonnegative by rowwise concavity and the second is mutual information. This standard accounting, also developed in [12], allows the visible entropy to fall. We now ask where it can do so for a fixed visible transition, independently of the dilation.
Set $\Delta(p)=H(Tp)-H(p)$ on the simplex, and put
$\Dec=\{p:\Delta(p)\le0\},\qquad
 \Fp=\{p:Tp=p\}.$
The function $\Delta$ is convex. Indeed for a mixture $q=\sum_j t_j p_j$ with positive weights the Jensen gap is
$\sum_j t_j\Delta(p_j)-\Delta(q)=
 \sum_j t_j\big[D_{\rm KL}(p_j\Vert q)
      -D_{\rm KL}(Tp_j\Vert Tq)\big]\ge0$(7.1)
by the log-sum inequality, where $D_{\rm KL}(p\Vert q)=
\sum_{i:p_i>0}p_i\log(p_i/q_i)$ here has finite arguments on the relevant support. A face of a convex set is a convex subset containing both endpoints of any segment in the set whose relative interior meets the face. We include the whole set as a face. A face is exposed if it is the maximizer set of some linear functional.
Fix $q\in\Dec$, $J=\supp q$. On $J$ connect columns $i,j$ when some row has $T_{ki}T_{kj}>0$. Let $J_1,\ldots,J_k$ be the connected components. These are the islands of the channel restricted to $J$ in the terminology of Wolpert and Kolchinsky [13, Sec. 2.4]. Write
$\alpha_a=q(J_a),\quad p^{(a)}=q(\,\cdot\mid J_a),\quad v_a=Tp^{(a)},
 \qquad \xi_a=H(v_a)-H(p^{(a)}).$
The supports of the $v_a$ are pairwise disjoint. Denote by $\Delta_J$ the simplex of laws supported on $J$.
Theorem 7.1 (Minimal face through a distribution)
 If $\Delta(q)<0$, the smallest face of $\Dec$ containing $q$ is $\Dec\cap\Delta_J$. If $\Delta(q)=0$, it is the polytope
$\left\{\sum_a w_a p^{(a)}:\ w_a\ge0,\quad\sum_a w_a=1,\quad
                    \sum_a w_a\xi_a=0\right\}.$(7.2)
In the latter case its dimension is $k-1-\one_{\{\xi\ne0\}}$.

Proof
The support restriction gives a face. For strict inequality, $q$ is in its relative interior by continuity. For equality, take an open chord through $q$ in $\Dec$. Its endpoints are supported on $J$. By (7.1) both have entropy change zero and equality holds separately in data processing for each endpoint $p$. In row $m$ the log-sum inequality compares the arrays $T_{mi}p_i$ and $T_{mi}q_i$. Equality says that $p_i/q_i$ is constant over all $i\in J$ with $T_{mi}>0$, allowing the constant zero. Propagating over the components shows $p=\sum_a w_a p^{(a)}$. Disjointness at input and output makes both mixture entropies contain the same term $H(w)$, so $\Delta(p)=\sum_a w_a\xi_a$.
Conversely, every point of (7.2) belongs to $\Dec$ and can be continued through $q$ within the polytope since every $\alpha_a>0$. For clarity, points which can be continued through $q$ in a convex set, together with $q$, form its minimal face. They form a convex set by taking a common sufficiently short extension. If such a point is a strict mixture of two others, then $q$ is a positive mixture involving both and hence can be reached on an open chord from each. Every face containing $q$ must contain these points. Finally $\xi\cdot\alpha=0$, so a nonzero $\xi$ gives one independent equation on the weight simplex.

Corollary 7.2 (Stationary face criterion)
 Let $J$ now consist of the recurrent states, let $c$ be the number of closed irreducible classes, and take any stationary $q$ positive on $J$. With $k,\xi$ computed on $J$,
$\Fp\text{ is a face of }\Dec
 \quad\Longleftrightarrow\quad
 k=c\quad\text{or}\quad (k=c+1\ \text{and }\xi\ne0).$

Proof
The stationary simplex has dimension $c-1$ and $q$ lies in its relative interior. The smallest face through $q$ therefore contains $\Fp$. If their dimensions agree, the affine hulls agree, and every law in the face is fixed since the fixed equations are affine. Conversely, if $\Fp$ is a face it must be this smallest face. Apply Theorem 7.1, noting that $k\ge c$ and $k=c$ gives $\xi=0$.

Positive diagonal entries suffice [2, Note 4] since each edge within a recurrent class then joins columns sharing an output. Periodicity alone does not decide the question. A chain sending $1$ uniformly to $2,3$ and both back to $1$ has period two, $k=2$, $c=1$ and changes $\log2,-\log2$. Its fixed point is extreme. Conversely, on pairs of bits the rule $(a,b)\mapsto(b,Z)$ with a fresh fair bit $Z$ has a strictly positive square, yet $k=2$, $c=1$ and $\xi=0$ at the uniform law. Its fixed point is not extreme.
Proposition 7.3 (Exposure)
 Suppose $\Fp$ is a face. It is exposed, allowing a constant functional for the whole set, exactly when there are no transient states or the restriction of $T$ to the recurrent states is bistochastic.

Proof
With no transients the stationary $q$ above and $Tq$ are strictly positive. Convexity gives $\nabla\Delta(q)\cdot(p-q)\le\Delta(p)\le0$ on $\Dec$. Contact with this plane forces equality throughout. The difference between $\Delta(p)$ and its tangent is exactly $D_{\rm KL}(p\Vert q)-D_{\rm KL}(Tp\Vert Tq)$, by expansion. Thus contact gives (7.2), and every point of that polytope gives contact. If the recurrent restriction is bistochastic, take $q$ uniform on $J$. On $\Delta_J$ entropy cannot decrease. Equality requires constant input probabilities among columns sharing any output, by strict concavity in each row. Hence $\Dec\cap\Delta_J$ is (7.2), and zero transient mass exposes it.
Otherwise assume there are transients and the recurrent restriction is not bistochastic. Some transient state sends positive mass into $J$. For every full-support law $p$, expansion at the zero coordinates gives
$\Delta((1-t)q+tp)
 =t\log t\sum_{i\notin J}p_i\sum_{j\in J}T_{ji}+O(t)<0
 \qquad(t\downarrow0).$
Every supporting functional at $q$ must therefore be maximized there over the entire simplex, by linearity and density. It is constant on $\Delta_J$. Its contact with $\Dec$ includes the uniform law on $J$, which belongs to $\Dec$ by entropy maximality on that closed set and is not fixed.

7.1 A flat segment in the Maxwell example
For $0<t,r<1$ take
$p(t,r)=\big(t(1-r),(1-t)r,tr,(1-t)(1-r)\big)\trp .$
Equation (6.2) gives $T_Mp(t,r)=p(t,r/2)$. Thus $\Delta(p(t,r))=H_2(r/2)-H_2(r)$, with $H_2$ binary entropy. It vanishes at $r=2/3$ and its derivative in $r$ there is $\tfrac32\log2>0$. Hence
$\left\{ \tfrac13(t,2(1-t),2t,1-t)\trp :0<t<1\right\}$
is an open line segment on the boundary, entirely inside the simplex. This rules out the strict convexity description in Section IV and the caption of Fig. 2 of [1]. The stationary edge remains an exposed face by Proposition 7.3.
