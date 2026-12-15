Fresh preparations separate the runs. Comparing the output labels across runs then recovers information that a single measurement history can conceal.
 In this section $m$ counts unnamed labels, indexed $1,\ldots,m$. We now allow comparisons across fresh preparations in the same record. For a state $\rho$ write
$C_j(\rho)=\sum_{i=1}^m\big(\tr(\rho A_i)\big)^j .$
This is the probability that $j$ independent readings on copies of $\rho$ all yield the same unnamed outcome. In particular $C_1$ is the total unnamed probability. Retain also the individual probabilities of the named labels. These data make sense for any fixed implementation on fresh systems.
Theorem 7.1 (Order of identification)
 The named probabilities and $C_1,\ldots,C_m$ for all input states determine the POVM up to a permutation of the unnamed labels. For $d\ge2$, $n\ge4$ and $2\le m\le n$, order $m$ is necessary even to decide whether the worst-input score is monotone. This lower bound holds for positive definite commuting measurements and even if all equality patterns with the retained names are available, with arbitrary fresh input states, visibilities and uninterrupted Lüders stretches between preparations.

Proof
The named effects follow by linear tomography. For each state the unnamed power sums give
$P_\rho(z)=\prod_{i=1}^m(z-\tr(\rho A_i))$(7.1)
by Newton's identities. The coefficients are polynomials in real affine coordinates on trace-one Hermitian matrices. Their values on the open set of full-rank states determine them identically. Unique factorization, with every factor monic in $z$, recovers the affine forms up to one common permutation. These forms determine the effects. This is the polynomial moment construction for unordered tuples, here restricted to physical probes (cf. [9]). A finite unisolvent set of states for polynomials of degree at most $m$ suffices, since evaluations on the open set span the dual of that polynomial space.
For necessity choose real numbers
$t_1=-1,\qquad 0<t_2<\cdots<t_n<1/2,\qquad
 \sum_{i=2}^n t_i=1,\qquad S_0=\sum_{i=2}^n t_i^2<1/2.$
Small distinct perturbations of the equal positive weights with sum preserved suffice. Vary only the constant term of the monic polynomial with roots $t_1,\ldots,t_m$, keeping the remaining $t_i$ fixed. All roots stay real, simple and of the indicated signs for a small variation. Parameterize by $t_1=-r$ near $r=1$. This is possible since the first root is simple. The sum of all roots stays zero, and $S(r)=\sum_{i=2}^n t_i(r)^2$ satisfies
$S(1)=S_0,\qquad S'(1)=
 \begin{cases}
 -2 & m\ge3,\\
 2t_2 & m=2.
 \end{cases}$(7.2)
Indeed the sum of squares is fixed when $m\ge3$, while for $m=2$ the second root changes by $r-1$.
Let $Z=\diag(-2,1,0,\ldots,0)$ and set
$A_i(r)=I/n+\delta t_i(r)Z,\qquad
 \delta=\frac{3}{2n(2-S_0)}<1/n.$(7.3)
The matrices sum to the identity and are positive definite for $r$ near one. Their norms use the eigenvalue $-2$ for the negative root and $1$ for the others. Hence
$R=3\delta r,\qquad
 X=\frac{1+3\delta r}{n}I+\delta^2(S(r)-2r^2)Z .$
The second coefficient is negative. For the worst input the margin is
$D(r)=3\delta r/n+2\delta^2(S(r)-2r^2).$
By construction $D(1)=0$, and $D'(1)=
2\delta^2(S'(1)-2-S_0)<0$. The two signs occur arbitrarily close to one.
Each probability of a record of length $l$ is a symmetric polynomial of degree at most $l$ in the first $m$ roots. For a given word, (6.1) gives one factor linear in a root per reading within a stretch, and independent stretches multiply. Uniform noise preserves this degree bound. Summing over words with the prescribed pattern makes the polynomial symmetric in the unnamed roots. The argument also works along a branch on which preparations depend only on earlier retained data. By the fundamental theorem of symmetric polynomials, for $l<m$ only the first $m-1$ elementary symmetric functions can enter, and these are unchanged. Thus all those laws agree across the sign change.

In particular, for four completely unnamed outcomes there are devices on opposite sides of the test even after all three-reading experiments of the stated kind. Coincidence probabilities of orders two through four on fresh preparations suffice. The lower bound makes no assertion about coherent controls applied to the postmeasurement system.
7.1 A sharp stability exponent
Let $\epsilon$ be the maximum absolute difference of the named probabilities and of $C_j$, $1\le j\le m$, over all states for two POVMs $A,B$. Let $\operatorname{dist}(A,B)$ be the minimum of $\max_i\norm{A_i-B_{\sigma(i)}}$ over permutations fixing named labels.
Theorem 7.2
 For $1\le m\le n$ there is a constant $K_{d,n}$ such that
$\operatorname{dist}(A,B)+\norm{X(A)-X(B)}
 +|\E(A)-\E(B)|+|\Ea(A)-\Ea(B)|
 \le K_{d,n}\epsilon^{1/m}.$
For $d\ge2$, $n\ge4$, $m\ge2$ the exponent cannot be increased even for either scalar score alone.

Proof
For each $\rho$, Newton's recursion on a bounded set gives $O_m(\epsilon)$ differences in the coefficients of (7.1). The standard polynomial root estimate [10] matches roots within $O_m(\epsilon^{1/m})$. To see this directly, interpolate linearly between the two monic polynomials. All roots on the path are bounded by a constant depending only on $m$ by the coefficient bound. At any such root the absolute value of the initial polynomial is $O_m(\epsilon)$. Thus the path's roots remain in the union of disks of radius $O_m(\epsilon^{1/m})$ about the initial roots. Each connected component retains its root count by continuity with multiplicity, and its diameter is at most $2m$ times the radius.
One state can be chosen to make these scalar matches good operator matches. For every nonzero cross difference $A_i-B_j$ between unnamed effects, normalize it to norm one. For a list of at most $m^2$ such matrices $L$, some state satisfies $|\tr(\rho L)|\ge c_{d,m}>0$ simultaneously. Indeed the maximum over states of the minimum of these absolute values is positive since finitely many proper affine zero sets cannot cover the state space. It depends continuously on the list, and the space of norm-one lists of any such fixed length is compact. Zero cross differences need no test. Apply root matching at this state and use direct norm control on the named effects. Finally $\norm{X(A)-X(B)}\le2n\operatorname{dist}(A,B)$ by the triangle inequality, and both scores are Lipschitz in $X$.
For sharpness fix two distinct nearby $r$ values from (7.3), now replacing $\delta$ by a common positive scale $\tau$ tending to zero. All orders below $m$ agree. By the binomial expansion the order-$m$ difference is $O(\tau^m)$ uniformly in $\rho$, since all lower power sums agree. Yet the scalar part of $X$ changes by $3\tau(r_1-r_2)/n$ and the other term is $O(\tau^2)$. Each score therefore changes to first order.
