The repeat operator packages the best chance of seeing an outcome again. Under uniform noise its dependence on the mixing parameter can be followed along a single curve.
 Let $A=(A_1,\ldots,A_n)$ be a positive operator valued measure (POVM) on $\C^d$, so $A_i\ge0$ and $\sum_i A_i=I$. We keep the outcome list fixed, allowing zero effects. The norm is the operator norm. Write
$q_i=\norm{A_i},\qquad X=\sum_i q_i A_i,\qquad
 R=\sum_i q_i-1,\qquad
 A_i^\lambda=\lambda A_i+(1-\lambda)I/n,\quad 0\le\lambda\le1.$
The visibility $\lambda$ decreases as noise increases. The quantity $R$ is the robustness in [5, Eq. (7)]. The elementary bounds $q_i\le1$ and $q_i\le\tr A_i$ give $R\le\min(n,d)-1$.
Given a first outcome $i$, no output state gives repeat probability greater than $q_i$. Preparing a top eigenstate of $A_i$ attains this bound for every input simultaneously. This defines a compatible instrument by sending $\rho$ to $\tr(\rho A_i)$ times that state. Thus the optimal repeat probability is $\tr(\rho X)$, including zero-probability outcomes by linearity [1, Eq. (39)]. The two unsharpness scores are
$\E(A)=1-\lambda_{\min}(X),\qquad
 \Ea(A)=1-\tr(X)/d .$(2.1)
For $p_i=\tr(\rho A_i)$ we have $\sum_i q_i p_i\ge\sum_i p_i^2
\ge1/n$, whence $I/n\le X\le I$. A Lüders implementation gives the generally smaller repeat operator $\sum_i A_i^2$.
Use $U$ for either score, $x=1-U$, $g=x-1/n$, and $b=R/n$. We call $V_\lambda(U,A)=U(A)-U(A^\lambda)$ the reversal, with a positive sign indicating a failure of monotonicity. Define the margin $D=2g-b$. These quantities refer to the fixed list of $n$ outcomes.
Lemma 2.1 (Noise curve)
 For either score,
$\begin{aligned}g(A^\lambda)&=\lambda^2g+\lambda(1-\lambda)b,
 &R(A^\lambda)&=\lambda R,\\
 V_\lambda(U,A)&=(1-\lambda)\{\lambda b-(1+\lambda)g\}.\end{aligned}$(2.2)
(2.3)
The score is nondecreasing with added noise along the whole path from $A$ if and only if
$D=2x-\frac{1+\sum_i q_i}{n}\ \ge 0 .$(2.4)
If $D<0$, reversal occurs exactly for $g/(b-g)<\lambda<1$ and is largest at $\lambda=b/[2(b-g)]$.

Proof
The noisy norms are $\lambda q_i+(1-\lambda)/n$. Multiplying out gives $X(A^\lambda)-I/n=\lambda^2(X-I/n)+\lambda(1-\lambda)bI$. This proves the identities. The derivative of the first quadratic is affine with endpoint values $b$ and $D$. Factoring its difference from $g$ gives the interval and the vertex. This is Mitra's test [1, Thms. 3–4] in the present notation.

For comparison, physical input depolarization towards $I/d$ replaces $A_i$ by $\lambda A_i+(1-\lambda)p_i^0 I$, where $p_i^0=\tr(A_i)/d$. The averaged repeat probability then equals $\sum_i (p_i^0)^2+\lambda\sum_i p_i^0(q_i-p_i^0)$, which is always nondecreasing with visibility. The two noise paths agree for all visibilities precisely when the normalized traces are uniform.
