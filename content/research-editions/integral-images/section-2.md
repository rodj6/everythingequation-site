A grouped presentation produces integer coefficients by optimizing over shifts with a tolerance and rounding up at each prime. Theorem 2.5 shows that at size 2d the indexed table determines the gcd of all basis determinants at every feasible count.

2.1 A measurement with a tolerance

Fix positive integers $r,d$, put $R=rd$, and let $Q$ be a matrix with $R$ rows, integral entries and row rank $R$. Partition its columns into $m$ ordered lists, called slots. A slot may be empty or have redundant generators. We require its rank to be at most $d$. Write $Q_i$ for a slot and $E_i$ for its image in $L=\ZZ^R$. In a labelled presentation $Q_i=v_i\otimes L_i$ the notation means that its columns are $v_i\otimes u$ for a basis $u$ of the indicated sublattice $L_i\subseteq\ZZ^d$, with $v_i\in\ZZ^r$.

An $R$-element set $B$ of columns with nonzero determinant is a basis over $\QQ$. Write $y_i(B)=|B\cap Q_i|$, counting positions. Set

$Y=\{y(B)\},\qquad P=d^{-1}\conv(Y),\qquad
 D(y)=\gcd_{B:\,y(B)=y}|\det Q_B|\quad(y\in Y).$(2.1)

We use positive generators throughout. Replacing the generators of any one $E_i$ leaves these data unchanged. Indeed, multilinear expansion in either list expresses each minor as an integral combination of minors of the same count in the other list.

Fix a prime $p$. Write $A(y)=v_pD(y)$, where $v_p(p)=1$, and put

$f_p(z)=\frac1d\min_{y\in Y}\{A(y)+y\cdot z\},\qquad
 b_p(x)=\sup_{z\in\RR^m}\{f_p(z)-x\cdot z\}\quad(x\in P).$(2.2)

For $z$ nonnegative and integral, $d f_p(z)$ is the length of $L_p/\sum_i p^{z_i}E_{i,p}$, where the subscript denotes extension to $\ZZ_p$. This follows from the maximal-minor formula for the index in Smith normal form. Translating $z$ by $c\mathbf 1$ adds $rc$ to $f_p$. For arbitrary integral shifts $d f_p$ is thus the valuation of a relative determinant, possibly negative. The finite minimum in (2.2) specifies the extension to real shifts. The function $b_p$ is convex and finite on $P$. Indeed any convex expression for $dx$ in terms of $Y$ bounds $d b_p(x)$ from above by the corresponding average of $A$. It is nonnegative by taking $z=0$.

We will measure coefficients with an allowed discrepancy in the counts. At size $n$, an error of at most $s$ in the $\ell^1$-norm of an incidence vector can change its pairing with $z$ by at most $s\|z\|_\infty$. Allow also $s$ units of error in the value. The following definition retains the smallest nonnegative integral exponent that covers the remaining excess at every shift.

Definition 2.1 (Coefficient table)

A positive degree is a triple $\theta=(n,s,a)$ with $n,s$ positive integers and $a\in\ZZ^m$ satisfying

$0\le a_i\le n,\qquad \sum_i a_i=nr,\qquad
 \dist_1(a,nP)\le s .$

For such a degree set

$\begin{aligned}
 \omega_p(\theta)&=
 \left(\sup_{z\in\RR^m}
 \{n f_p(z)-a\cdot z-s(1+\|z\|_\infty)\}\right)_+,\\
 g_\theta&=\prod_p p^{\lceil\omega_p(\theta)\rceil}.
 \end{aligned}$(2.3)

Here $u_+=\max(u,0)$. Include a zero degree with generator $1$. At specified $n,s$, the table records which named entries are present and the positive integer $g_\theta$ for each of them. An absent entry is different from a present entry with generator $1$.

For $x\in P$ satisfying $\|nx-a\|_1\le s$, duality of norms gives $\omega_p(\theta)\le (n b_p(x)-s)_+$. Only the primes dividing some $D(y)$ can enter the product. All definitions therefore make sense also on the boundary of $P$ and for a singleton $Y$. Later the same coefficients will occur as actual ideals on a section of an arithmetic surface.

2.2 Exchange and the support of a table

Let $\varepsilon_i$ be a coordinate vector of the count space. Write $u(I)=\sum_{i\in I}u_i$, and let $h(I)$ be the ordinary rank of the expanded columns in the slots of $I$. There is no division by $d$ in $h$.

Lemma 2.2 (Grouped exchange)

If $y,y'\in Y$ and $y_i>y'_i$, there is a $j$ with $y_j<y'_j$ such that $u=y-\varepsilon_i+\varepsilon_j$ and $u'=y'+\varepsilon_i-\varepsilon_j$ lie in $Y$ and

$A(y)+A(y')\ \ge\ A(u)+A(u').$

The corresponding support assertion holds for matrices over any field.

Proof

For each slot $i$, replace it by $h(\{i\})$ formal linear combinations of its columns. Give each position its own independent coefficient variables, one for each original column. Work over their rational function field, with the Gauss extension of $v_p$. On polynomials this valuation is the minimum coefficient valuation, as one sees by reducing the product of two polynomials of value zero. A determinant on specified positions of counts $y$ has value $A(y)$. Its monomials remember the original column chosen at every position, so no two different choices cancel. The same argument detects nonvanishing without a valuation.

For each count take the initial segment of the required length in each new slot. Select a position in the first basis outside the second in slot $i$. Expand its column in the second basis by Cramer's rule and substitute into the first determinant. After multiplication by the second determinant the product is a signed sum of products obtained by exchanging this position with one in the second basis. A position already in the first basis gives zero. All remaining positions are in deficit slots by the initial-segment choice. Some nonzero product has valuation at most that of the sum. This proves the claim and also the field version.

This is the determinant form of valuated basis exchange followed by aggregation. Compare Dress and Wenzel [7] and Murota [13]. We have given the argument because the projected counts, rather than the individual bases, will be observed.

Lemma 2.3 (Feasible integers)

Over the field used to compute the ranks,

$\conv(Y)=\{u\ge0:\ u([m])=R,\ u(I)\le h(I)\ \text{for every }I\subseteq[m]\},
 \qquad
 Y=\conv(Y)\cap\ZZ^m .$

Here $[m]=\{1,\ldots,m\}$. In particular a subset rank is the largest count on that subset. At size $2d$, allowance one, a degree of incidence $2y$ for integral $y$ in the box of total $R$ is present precisely when $y\in Y$.

Proof

The inequalities are necessary. Order the slots by decreasing coefficient of any given real linear objective, extending a basis of each prefix to one of the next. The resulting counts simultaneously attain the bounds for those prefixes, hence maximize the objective by summation by parts. This proves the polytope equality by separation.

An integral point in this rational convex hull is the mean of a finite multiset in $Y$, by choosing rational convex weights. Among representations of this cardinality minimize the sum of squared distances to the mean. Any varying coordinate has range at least two since its mean is integral. Apply Lemma 2.2 to members attaining its maximum and minimum. Transferring one unit decreases the sum of squares strictly in this coordinate and does not increase it in the return coordinate. This contradiction proves integrality of the support in the asserted sense.

If $y$ is outside the polytope, some subset inequality fails by at least one. At $2y$ the excess is at least two, with compensating shortfall at least two on the complement. Thus the distance to $2dP$ is at least four. Inside the polytope the distance is zero.

2.3 The exact cost of a supporting shift

Fix $y\in Y$. Its neighbours are the feasible counts $y+\varepsilon_i-\varepsilon_j$, $i\ne j$. Define

$m_p(y)=\min\{A(u):u=y\ \text{or }u\text{ is a neighbour of }y\},
 \qquad K_p(y)=A(y)-m_p(y).$

Thus $0\le K_p(y)\le A(y)$. Including $y$ handles isolated counts. Write $m_0=m_p(y)$ and $K=K_p(y)$ within the next proof.

Theorem 2.4 (Least supporting shift)

The maximum of $d f_p(z)-y\cdot z$ is $A(y)$. Among maximizing shifts the least oscillation $\max z_i-\min z_i$ is $K$, attained by an integral vector. The least real sup norm is $K/2$. In particular $b_p(y/d)=A(y)/d$, and for integers $t\ge1$, $1\le s\le2t$,

$\omega_p(td,s,ty)=\bigl(tA(y)-s(1+K/2)\bigr)_+ .$(2.4)

Proof

For every available transfer put $w_{ij}=A(y)-A(y+\varepsilon_i-\varepsilon_j)$. A shift makes $y$ minimizing in (2.2) only if

$z_i-z_j\ge w_{ij}.$(2.5)

These inequalities suffice. Indeed exchange an excess component of any $u\ne y$ against $y$. The exchange inequality still holds after adding the linear function of the counts given by $z$. The new neighbour of $y$ is at least as expensive as $y$, so the adjusted $u$ costs no more than before. Its distance to $y$ has dropped by two. Iterate.

For distinct $i,j,k$, the availability of $ij$ and $jk$ implies the availability of $ik$ and

$w_{ik}\ge w_{ij}+w_{jk}.$

To see this apply exchange to the two neighbours at the coordinate $j$, in which they differ by two. Either return coordinate gives the pair $y,y+\varepsilon_i-\varepsilon_k$. Opposite transfers have sum of weights at most zero by the same argument. Consequently

$z_i=\max\bigl(\{0\}\cup\{w_{ij}:ij\ \text{available}\}\bigr)$

satisfies (2.5). Indeed if $z_j>0$, use a maximizing $jk$ and the preceding two cases. Otherwise the inequality follows from the definition. This vector has entries in $[0,K]$, and when $K>0$ a largest positive weight forces oscillation at least $K$. Translating to center the interval gives the least real norm.

For $h=\|z\|_\infty$ the expressions at $y$ and a cheapest neighbour (possibly $y$ itself) give the upper bound

$t\bigl(d f_p(z)-y\cdot z\bigr)-s(1+h)
       \le t\min\{A(y),m_0+2h\}-s(1+h).$

The right side is nondecreasing up to $K/2$ and decreasing thereafter. The centered shift attains it at the bend. This argument also covers $K=0$ and the initial flat interval when $s=2t$. Taking the positive part proves (2.4).

2.4 A finite inverse

Write $G_t(y)=g_{(td,1,ty)}$. The following theorem decodes a whole table even when a single entry admits more than one explanation.

Theorem 2.5 (Single-size reconstruction)

For fixed $r,d,m$, the presence and values of the entries $G_2(y)$, indexed by all integral $0\le y_i\le d$ of total $rd$, determine $Y$ and every $D(y)$. Hence they determine the functions (2.2), all degrees and all coefficients in Definition 2.1. Conversely $Y$ and the $D(y)$ give this table. If a second size is used, the pointwise inverse is

$(G_3(y)\ZZ:G_2(y)\ZZ)=D(y)\ZZ
                 \qquad(y\in Y).$(2.6)

The aligned table at size $d$ and allowance one does not suffice in general.

Proof

Lemma 2.3 detects $Y$. For each prime the observed exponent is

$c(y)=v_pG_2(y)=
 \max\left\{0,\left\lceil\frac{3A(y)+m_p(y)}{2}\right\rceil-1\right\}.$(2.7)

It is zero exactly when $A(y)=0$, and is at least $A(y)$ otherwise. Factor the finitely many present integers. All unlisted primes have identically zero valuation. For each listed prime perform the following steps, with $B$ the partially filled output array.

Set $B(y)=0$ wherever $c(y)=0$. Leave other entries unassigned.

For $a_0=1,\ldots,\max_y c(y)$, visit each unassigned $y$.

Set $m_*=\min(\{a_0\}\cup\{B(u):u\text{ assigned and adjacent to }y\})$.

If $c(y)=\lceil(3a_0+m_*)/2\rceil-1$, assign $B(y)=a_0$.

Return $B$.

At the start of level $a_0$ the entries smaller than $a_0$ are known by induction. If $A(y)=a_0$, the trial minimum is exact. If $A(y)>a_0$, its true minimum is no smaller than the trial one, and increasing the first argument by an integer strictly increases the expression at positive levels. Thus there is no false assignment, and other assignments at the same level do not affect the minimum. This proves termination and uniqueness. The formulas defining the coefficients give the converse.

For $A(y)>0$, the argument of the positive part at $t=2,s=1$ in (2.4) is at least $1/2$. Increasing $t$ to three adds the integer $A(y)$ before taking the ceiling. For $A(y)=0$ both exponents vanish. It follows that $G_3=G_2D$, proving (2.6), where $(I:J)=\{a\in\ZZ:aJ\subseteq I\}$.

Finally take $r=1,d\ge2$ and slots generated by $e_1$, $e_1+m e_2$, and the full lattice. Compare $m=1$ with $m=p$. The support is the same. Only the count using both lines can have a nonunit divisor, namely $m$, and it has a unit neighbour. For $m=p$ it has $A=K=1$ at $p$, so (2.4) at $t=s=1$ gives zero. Every present entry is one for both lists. An infeasible integer count has distance at least two from $dP$, by the proof of Lemma 2.3. Presence at this smaller size therefore also agrees.

Example 2.6 (The role of neighbouring counts)

Let $r=d=1$ and take three one-column slots $[1],[p^2],[p^3]$. At the last count $A=3,m_p=0,c=4$. For the list $[p^2],[p^2],[p^3]$ the same count has $A=3,m_p=2,c=5$. An entry read in isolation with exponent $5$ can also arise with $A=4,m_p=0$, as for the last slot of $[1],[p^2],[p^4]$. Equation (2.7) explains why the indices matter.

If the original columns span $L$ integrally, adding integral slots at count zero does not change the old $G_2$ entries. Indeed a new neighbour uses just one new column. Expand it in the old columns. Some nonzero term has valuation at most that of the determinant and has the old count or an old neighbouring count. The minimum cannot drop. Without integral spanning, appending $[1]$ to the single slot $[p^2]$ changes the old exponent from three to two.

2.5 Reading images and saturated prefixes

For $E\subseteq L$ write $D_E=\sat E=L\cap E_{\QQ}$, where $E_{\QQ}$ denotes its rational span. In the next calculations work locally at $p$ and suppress extension of scalars. Write $\ell$ for ordinary module length over $\ZZ_p$. Suppose the slots together generate $L$, as they do when full slots on a unimodular basis of the row space are included. These full slots will be called defaults. If $E$ is the sum on a subset of slots, set their shifts to zero and the others to $k\ge0$. The resulting image is $E+p^kL$. Its length modulo $p^kL$ is $Rk-d f_p(z)$. For $h=\rk E$, the clipped defect is therefore

$\delta_E(k)=\ell\bigl(D_E/(E+p^kD_E)\bigr)
       =kh-(Rk-d f_p(z))=\sum_{i=1}^h\min(k,\lambda_i),$(2.8)

where $\lambda_i$ are the valuations of the nonzero Smith factors of the image matrix. Purity gives $D_E\cap p^kL=p^kD_E$. The rank $h$ is known from the support. Differences $\delta_E(k)-\delta_E(k-1)$ count the $\lambda_i\ge k$. This determines the whole Smith list, including units. The limiting defect is $\ell(D_E/E)$.

Proposition 2.7 (Insertion after saturation)

Suppose the slots generate $L$ integrally. Let $E$ be a previous sum of slots and $F$ the next slot. The table of Theorem 2.5 determines the defect at every depth of the insertion of $F$ after replacing $E$ by $D_E$. This holds for every order on the given slots.

Proof

Give the old slots shift $-M$, the new one shift zero and all others shift $k$. The resulting fractional lattice is $p^{-M}E+F+p^kL$, since the old and new slots also contain their own multiples at depth $k$. For $M\ge\max_i\lambda_i$, taking zero for the empty maximum, $p^{-M}E$ contains $D_E$. Split $L$ along the primitive summand $D_E$. The determinant exponent along that summand is $\ell(D_E/E)-Mh$, and projection to the free quotient gives

$d f_p(z)+Mh=\ell(D_E/E)+\ell\bigl(L/(D_E+F+p^kL)\bigr).$

Subtract the known first term and $k(R-\rk(E+F))$. The remainder is the clipped defect of $D_E+F$ in $D_{E+F}$. Successive differences again give the exact limiting length. All formulas include zero-rank insertions.

The theorem recovers the information in the grouped divisors. It makes no assertion about the signs of individual determinants, the choice of a basis in a slot, or a new slot whose lattice has never been tested. The next two sections give a setting in which new tests can nevertheless be predicted.
