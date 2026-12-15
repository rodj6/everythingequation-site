An initial symbol can hide a distribution over several internal states. Counting how many of them must receive positive mass measures the randomness needed before the first transition.

The preceding construction spends initial randomness on a table of intermediate outputs. We can remove this expense, even in the presence of zero entries. We count the support of the initial law, allowing arbitrary finite state space.
Theorem 5.1 (Minimum support for powers)
 Suppose there are no transient states. The least possible $|\supp\rho|$ in the product model matching all powers is
$R=\dim_{\Q}\spn_{\Q}\{\pi_i^C:C\text{ a recurrent class},\ i\in C\}.$(5.1)
With separate preparations, the minimum of $|\supp y_j|$ for $j\in C$ is the corresponding rank for $C$ alone. All these separate minima can be attained at once.

Proof
For every input $j\in C$, averaging powers gives $\pi^C=\sum_z (y_j)_z\,q(G_z)$, where $G_z$ is the hidden component of $z$ and the profiles in (4.1) are rational. In the product model the same list of weights works for all classes. Taking rational spans gives both lower bounds.
Common weights. In each class of period $p$, the cyclic subclasses have equal stationary mass $1/p$. Let $\pi_E$ be the normalized restriction to a subclass $E$, and concatenate these vectors into $x$. Their entries have the same rational span as those in (5.1). There are positive rational probability vectors $q_E^a$ and positive weights $\lambda_a$, $1\le a\le R$, summing to one, such that
$\pi_E=\sum_a\lambda_a q_E^a \qquad\text{for every } E.$(5.2)
Indeed the smallest affine space defined over $\Q$ through $x$ has dimension $R-1$. With $m$ coordinates in $x$, the rational relations on $(1,x)$ have dimension $m+1-R$, since the entries of $x$ already span $1$ over $\Q$. Dropping the constant coefficient is injective on this relation space. A basis therefore gives $m+1-R$ independent affine equations, defining a space of dimension $R-1$ with dense rational points by elimination. The block sums are among the constraints. In this space choose a small simplex around $x$ in the positive region and perturb its vertices to rational points in that same space. Interior containment persists. When $R=1$ take $x$ itself.
A component for each weight. Fix an initial subclass $E$ of size $m_E$ and one index $a$. Write $E_r$ for the subclass reached $r$ steps later, $\pi_r=\pi_{E_r}$ and $q_r=q_{E_r}^a$. We have $T^r\pi_0=\pi_r$. All maps between subclasses below use the corresponding restrictions. We construct a finite auxiliary chain with a strictly positive rational stationary law and deterministic readings. Take $L\ge 2$ a large multiple of the period and $0\le r<L$. From a single designated state for $j\in E$, the visible law will be
$\begin{cases}
 T^r e_j,& k=0,\\
 T^{kL+r} e_j+q_r-\pi_r,& k\ge1
 \end{cases}
 \qquad\text{at time }kL+r .$(5.3)
The first cycle is special because some required probabilities may be zero. Subsequent cycles carry a small signal about the input on top of a positive background.
Let $u_E=\one/m_E$ on $E$, $P=T^L|_E$, $z_j=e_j-u_E$ and $\gamma=L^{-2}$. Define
$\kappa_j=u_E+Pz_j,\qquad \kappa_j^0=u_E+(Pe_j-\pi_0)/\gamma,\qquad
 \beta_j=q_0+\gamma z_j .$
For large $L$ these are positive probability columns. Indeed $Pe_j\to\pi_0$ exponentially along period multiples, as follows by contracting zero-sum vectors with a fixed strictly positive power on $E$. In detail, if all entries of that power are at least $\eta$, subtracting $\eta\one\one\trp$ gives a nonnegative matrix of column norm $1-m_E\eta$. Also $\beta_j$ is rational.
A cycle has one boundary and $L-1$ interior phases. Interior states store $v\in E$ and a word $w\in\prod_{r=1}^{L-1}E_r$. Put $\nu(w)=\prod_{r=1}^{L-1}q_r(w_r)$. For each $j$ use the laws
$\begin{aligned}G_j(v,w)&=\nu(w)\left[\kappa_j(v)+u_E(v)\gamma
  \sum_{r=1}^{L-1}\frac{(T^r z_j)_{w_r}}{q_r(w_r)}\right],\\
 G_j^0(v,w)&=\kappa_j^0(v)\prod_{r=1}^{L-1}(T^r e_j)_{w_r}.\end{aligned}$(5.4)
(5.5)
The bracket in (5.4) is positive for large $L$. All $q_r$ come from a fixed finite list with positive minimum $c$, each numerator has magnitude at most one, and $\gamma L/c\to0$. Each correction has mean zero under $\nu$. Thus $G_j$ has index marginal $\kappa_j$ and letter marginal $q_r+\gamma T^r z_j$ at $r$. Averaging $G_j$ over $u_E(j)$ gives exactly $u_E(v)\nu(w)$. The second law has index marginal $\kappa_j^0$ and the required first-cycle letter marginals.
Transitions and stationary law. Choose a rational $0<\delta<1$ so small that $\beta_j(j)>\delta$ and $G_j-\delta G_j^0$ is strictly positive entrywise for every $j$. For arriving index $j$, draw the boundary state as follows.

State | 
Probability | 
Symbol | 
Law sent to phase 1 | 

$U_j$ | 
$\delta$ | 
$j$ | 
$G_j^0$ | 

$V_{ji}$, $i\in E$ | 
$\beta_j(i)-\delta\one_{\{i=j\}}$ | 
$i$ | 
$(G_j-\delta G_j^0)/(1-\delta)$ | 

The boundary draw gives output law $\beta_j$ and outgoing law $G_j$. Interior states retain $(v,w)$ and display $w_r$ at phase $r$. After phase $L-1$ use index $v$ for the next boundary draw. Including the phase in the state makes the transition matrix time-homogeneous.
Give each phase mass $1/L$. Use the table averaged over $j\sim u_E$ at the boundary and $u_E(v)\nu(w)$ within each interior phase. The averaging property of (5.4) and the return rule give stationarity. This law is strictly positive and rational, even when the transition matrix has irrational entries.
Reading the signal. Start directly at $U_j$. The first cycle is correct by (5.5). At the $k$th subsequent boundary, before the draw, the index has law
$u_E+(P^k e_j-\pi_0)/\gamma,\qquad k\ge1 .$
For $k=1$ this is $\kappa_j^0$, and thereafter the matrix with columns $\kappa_j$ fixes $u_E$ and acts as $P$ on zero-sum vectors. With boundary index law $u_E+z$, the displayed law in phase $r$ is $q_r+\gamma T^r z$ by the table for $r=0$ and (5.4) otherwise. This proves (5.3).
Finally split the auxiliary states by (4.2), inheriting their displayed symbols and choosing one copy of each $U_j$. Take the disjoint union over starting subclasses and indices $a$, using a common sufficiently large $L$. For every input, select its designated copy in component $a$ with weight $\lambda_a$. Equation (5.2) cancels the offsets at every phase. Numbering these $R$ starts consistently and padding the blocks gives a product preparation of support $R$. Applying the same construction class by class with independent choices of weights proves the final assertion.

Remark 5.2 (A common law can cost more)
 Take two closed two-state classes with identical columns within each class. The first entries are $\sqrt2/4$ and $\sqrt3/4$, respectively. Each class alone needs two initial atoms. A common product preparation requires three by the rational independence of $1,\sqrt2,\sqrt3$. The desired pair lies strictly inside the triangle with vertices $(1/4,1/4),(3/4,1/4),(1/4,3/4)$. Mix the corresponding split resampling chains with its barycentric weights. Powers agree because each resampling matrix is idempotent.

Corollary 5.3 (Entropy of the initial law)
 Suppose there are no transient states. The infimum of the Shannon entropy of a common preparation matching all powers is zero. It is attained exactly when $R=1$. If the hidden size is at most $D$, every such preparation satisfies
$1-\max_j\rho_j\ \ge\
 \max_C\min_{\substack{q\in\Delta(I)\\ lq\ {\rm integral}\ \text{for some }1\le l\le D,\ l\in\mathbb N}}
 \tfrac12\|\pi^C-q\|_1 .$

Proof
In the positive rational affine space used for (5.2), one can give a vertex weight arbitrarily close to one. Indeed choose $R-1$ positive rational vertices $v_i$ so that $v_i-x$ are independent. Give each weight $\eta>0$ and solve for the last vertex $(x-\eta\sum_i v_i)/(1-(R-1)\eta)$. For small $\eta$ it is positive and the resulting simplex is nondegenerate. A sufficiently close rational perturbation keeps every weight positive and the first $R-1$ weights below $2\eta$. Now apply the construction and let $\eta$ tend to zero. Attainment follows from Theorem 5.1. For the bound use the profile of the component selected by a most probable environment state, separately for an input in each class. Its denominator is at most $D$ and the remaining mixture has mass $1-\max_j\rho_j$.
