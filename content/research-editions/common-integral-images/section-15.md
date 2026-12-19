Passing to cotangent quotients of corank one turns simultaneous vanishing into a rational test for effective motion. Theorem 15.1 and Proposition 15.2 establish the moving quotient criterion and upgrade it to simultaneous primitive integral bases.

Let $X/\Q$ be integral affine of dimension $s>0$ in specified coordinates $z_i$. On a smooth coordinate-basis open use the columns $C=d\log f$ of the triples $z_i,1+z_i,1+1/z_i$ for nonconstant coordinates, in ordinary coordinate differentials. Exclude their zeros and poles. At infinity retain all columns; at $p$ retain precisely those whose arguments are units. At least one triple member supplies a nonzero multiple of each basis differential. The eligible columns span a local lattice $L_p$; these are the localizations of one rational lattice $L$. Define

$M(C)=\max_{|I|=s}|\det C_I|,\quad
 V(C)=\log M(C)-\log\covol L,\quad H=1+\sum_i h(z_i).$

The heights in $H$ are absolute logarithmic Weil heights. Set $V=0$ in rank zero. Under a surjection $P$ transport eligibility: the new lattice is $PL$. Coordinate changes cancel from $V$.

Theorem 15.1 (Moving quotient criterion)

For each rational $\epsilon>0$ one can compute a nonempty open of $X$ and a constant such that for every rational point there and every rational surjection $P$ with one-dimensional kernel,

$V(C)-V(PC)\le\epsilon H+C_\epsilon .$(Q1)

This scheme is equivalent, with computable data, to the following tuple assertion. For each $G$ compute $B(G)$. For every integer $1\le m\le G$, every number field $F$ of degree $[F:\Q]\le G$, and every $y\in(F^\times)^m$ there are $s'\le B(G)$ rows $u_a\in F^m$ annihilating the gradients of all vanishing integer polynomials of complexity $G$ at $y$. Complexity $G$ means degree $\le G$ and coefficient one-norm $\le2^G$. For each ordered selection of at most $G$ slots its columns are independent or its entries satisfy a nonzero relation of complexity $B(G)$. At every infinite place $|u_{al}/y_l|_v\le\exp(\sum h(y_i)/(G+1))$. For each $p$ there is one $\rho_p\in\Q^{s'}$, $p\rho_p$ integral at $p$, such that for every $v\mid p,l$

$u_{al}/y_l-c_{vl}\rho_{p,a}\in O_v\quad(\text{all }a),\qquad
 c_{vl}\in O_v,\quad c_{vl}\in\mathfrak m_v\ \text{if } |y_l|_v=1 .$

The equivalence persists with the Euler and endomorphism requirements below, or with only the rational unit-column part as input to Q1.

Measurement and uniformity.

For a single evaluation clear $C$ by $d>0$. Where a column is ineligible multiply it by enough powers of that prime to enter the span of the eligible cleared columns (use any nonsingular eligible minor). Elsewhere these multipliers are units. The resulting integral $T$ has lattice $dL$; for any nonzero absolute maximal minor $q$ of $T$, the adjugate gives $q\Z^s\subset T\Z^m$. Hence

$V(C)=\log M(C)+s\log d-\Lambda(T,\top),\qquad
 \Lambda(T,\top)=s\log q-\{h(G_{a/q})-h(G_e)\},$

using (7). Repeat on $PC$ with the same height. This calculates the difference at a point, with no bound on its variation over $X$.

To prove the uniform estimate, first use the rational consequence of the full arithmetic exit of Theorem 14.2, [6, project 02, M48078.v940478]. On the simultaneous graph of all functions and a transcendence basis $t$, bound the list height by $A H$. Include equations for the coordinates with nonzero separants and exclude their degeneracies. Choose $G$ after the graph so $A/(G+1)$ is below any specified tolerance. Cut out the finite set of nonzero polynomials of complexity $B(G)$ on $t$. Select $s$ rows independent on $t$. The differentiated graph equations force every other column. Denote the row matrix by $U$. Then $UC$ has small real entries and $UL\subseteq\Z^s$, since $p$-integrality on unit arguments follows from strictness. On a non-geometrically-integral piece rational points lie in the proper intersections of conjugate components, which may be excluded.

For a primitive kernel generator $w\in L$, extend $w$ to a basis of $L$. Determinants in that basis give

$e^{V(PC)-V(C)}=\max_{|I|=s-1}|\det[w,C_I]|/M(C).$(10)

In a maximizing frame at infinity, Cramer's rule bounds all column entries by one. Replacing a pivot by $w$ bounds its maximum entry by the right side of (10). Some coordinate of $Uw$ is a nonzero integer; expanding in the pivot frame proves Q1 with the common cut. For a primitive rank-$j$ kernel use the corresponding $j$-fold determinants. If at a finite set $E$ all arguments are allowed, Euler control gives at most one $p$ in every minor denominator, and none unless some order is nonzero modulo $p$. Cauchy–Binet gives the bound for all quotient ranks with additional cost $\sum_{p\in E:\,\exists i,\;p\nmid v_p(f_i)}\log p$, for any finite function list including basis triples. This argument uses only one basis for all quotients.

15.1 From quotient losses to actual orders

Conversely in the maximizing frame every $(s-1)$-cofactor is at most one in absolute value: complete it with a pivot column. Thus (10) is at most $\sqrt s\|w\|_2$. The shortest vector of $L$ has length at least $s^{-1/2}e^{-\delta H-C_\delta}$. Euclidean polar transference [13, Thm. 2.1] gives $\lambda_s(L^\vee)\lambda_1(L)\le s$. There are $s$ independent tangent rows integral on eligible columns, with all real log evaluations at most $s^2e^{\delta H+C_\delta}$. They need not be a lattice basis.

Fix functions $f_i\ne0$ on a smooth chart $Y$, of total height $\le A H_Y$, where the fixed coordinates also have height $O(H_Y)$. Choose $m_0$ with $4A/m_0<\epsilon/2$. Simultaneously adjoin all $f_i^b/f_j^a$, $|a|,|b|\le m_0$, and coordinates satisfying $f_i=\pm\prod_{l\le m_0}n_{il}/d_{il}$. At the given point use positive integer factors distributing each prime exponent of the reduced numerator and denominator as evenly as possible. Their total log size for $i$ is at most $2h(f_i)$. These lifts have height $\le A'H_Y$ independently of how a tie is broken.

On each irreducible piece of the enlarged chart remove its image downstairs if nondominant. On a dominating piece use its smooth open with surjective projection differential and a coordinate basis. Remove constant coordinates from the triple test. Apply Q1 at $\delta A'\le\epsilon/2$, and process every discarded subset, including the returned exceptional locus, on its closure in the original coordinates, in lower dimension. Noetherian induction terminates; the nondominating images remove only a proper closed subset downstairs. Thus the chosen integer lifts, even if they always lie in a first exception, are covered. Project the rows and select a basis downstairs.

For a triple at $z$ the unit $1+z$ at positive order and the unit $1+1/z$ at negative order bound the pole of $d\log z$ by $|v_p z|$. At order zero $z$ itself is eligible. Constants have zero derivative. Write $\nu_i=v_p f_i,\ J_p=\max|\nu_i|$. The factor identities now bound every log pole by $\lceil J_p/m_0\rceil$. At $0<J_p\le m_0,\ p>m_0$, the unit $f_i^{\nu_j}/f_j^{\nu_i}$ makes $\nu_j d\log f_i-\nu_i d\log f_j$ integral, also when it is constant on the piece. Some $\nu_i$ is invertible modulo $p$. At $J_p=0$ use zero digit. Erase the primes $J_p>m_0$, the small primes and any fixed omissions (include supports of constants) by multiplying all rows by their factors $p^{\lceil J_p/m_0\rceil}$. The unbounded part costs at most $2\sum_p J_p\log p/m_0\le4\sum h(f_i)/m_0$. The bounded-order fixed part costs a constant. We have obtained one rational basis $w_a$ with real log entries $\le\exp(\epsilon H_Y+C)$ and

$p\,d\log f_i(w_a)\equiv c_{pa}v_p(f_i)\pmod{p\Z_p}$(11)

for all $i,p$, with integral entries at prescribed omissions.

15.2 Lifting one rational digit through all conjugates

Fix $1\le m\le G$ and $d=[\Q(y):\Q]\le G$, and represent all distinct conjugate ordered tuples by their unordered point in $\mathrm{Sym}^d((\mathbb P^1)^m)$. On the nonzero finite distinct locus use coefficients of the product of their normalized linear forms. Their height is $O_G(1+\sum h(y_i))$. Keep the ordered and label covers. Stratify the base over $\Q$: on each smooth piece resolve a projective compactification with strict boundary. On each component upstairs require the finitely many bounded relations and equalities of slots across rows either to hold identically or never to hold. For every ordered subtuple, generic differential dependence gives an algebraic relation by separability. Compute one by elimination, multiply conjugates and clear denominators. Otherwise shrink where its differentials are independent. Repetitions satisfy a linear relation. The covers are finite on the interior, so all these exclusions have smaller-dimensional images. Process them too.

Apply (11) simultaneously to the arguments of finite log coframes on the strict pair, translating transverse coordinates to units. The rational tangent basis lifts uniquely by the inverse étale differential. Each value on a slot lies in its row field by equivariance. It differentiates every bounded equation there; independent differentials give independent columns. If an endomorphism of $F$ takes $y_i$ to $y_j$, the corresponding slot equality on the cover gives the same equality on velocities.

For the size and local assertions use the root-chart argument of OpenAI [8, Lem. 10.1, Thm. 10.2]. Normalize in the finite label algebra, extending the label maps by finite incidence over the symmetric power. Adjoin $d!$-th roots of the boundary parameters on each chart. Abhyankar's lemma kills the divisorial ramification; purity gives an étale normalization over the regular root chart. Log differentials pull back isomorphically in characteristic zero. The slot dlogs are fixed regular log forms there. Finitely many compact chart subsets over the complex points bound their coefficients (bounds by real algebraic quantifier elimination); generating identities on the projective charts clear one fixed denominator at omitted primes. Spread out all charts and omit also the small primes through the degree bound for the lifted traits. At a remaining prime the lifts are tame. In an unramified enlargement, $\pi^e=p,\ z=\pi^n u$, the transported Euler value is

$\Theta_v(z)=n/e+(\pi/e)(du/d\pi)/u \pmod {pO_v}.$(12)

The operator $\pi\,d/d\pi$ acts on the truncated residue ring $\kappa'[\pi]/(\pi^e)$; changing the root by an unramified root of unity or extending tamely preserves the formula.

Scalar Kummer quotient and exact simultaneous rational-pole lattice.

On the marked oriented torus $T\hookrightarrow G$ of Theorem 21.2, taking the fibre of $[p]$ over a function value $z\in K^\times$ inside $T$ (a change of preparation from the torsion fibre over $1$) gives a Kummer class in $H^1(K,\mu_p)=K^\times/K^{\times p}$ by Hilbert's Theorem 90. For any finite extension $K/\Q_p$ with ramification index $e<p$ and valuation ring $O=O_K$, the operator $\Theta=\Theta_v$ of (12) induces a canonical functorial isomorphism

$K^\times/\bigl(K^{\times p}(1+pO)\bigr)
 \ \simeq\ \F_p+\mathfrak m_K/pO.$(13)

Indeed, $\Theta$ is invariant under unramified root-of-unity scaling of $\pi$ and respects tame extensions $\pi=\zeta(\pi')^{e'/e}$, so unramified Galois descent gives a homomorphism into $O/pO$ killing $K^{\times p}(1+pO)$. Vanishing of the constant term forces $p\mid n$; removing a $p$-th power of a uniformizer leaves a unit whose reduction modulo $p$ must be a residue-field constant because $1,\dots,e-1$ are units in $\F_p$, and every Teichmüller constant is a $p$-th power. Conversely, on the unit filtration level $j$ ($1\le j<e$) maps onto $\mathfrak m_K^j/\mathfrak m_K^{j+1}$ by multiplication by $j/e$ (descending before unramified extension), so units fill the nilpotent part $\mathfrak m_K/pO$ while a uniformizer supplies $\F_p$. Thus (13) is the exact minimal quotient of the Kummer torsor required for the Euler digit. (On the degenerating torus in (30), a period of valuation $n$ yields $n\,c(z_{12})$, reading only the valuation component of (13) over $\Q_p$; by contrast, (13) can be nonzero at a ramified unit of valuation zero, while for $p>2$ the elements $p$ and $p(1+p)$ have distinct Kummer classes with the same Euler digit.)

Now let $W\subset F^m$ be any $\Q$-linear subspace of dimension $r>0$ in log-velocity coordinates, put $L=W\cap O_F^m$, and fix a finite-support list of simultaneous vectors $\theta_p\in(O_F/p)^m$ (the direct product of the digits at $v\mid p$, zero at omissions, scaled by one rational residue in $\F_p$ across all $v\mid p$ rather than separate scalars per place). Write $O_{F,p}=O_F\otimes\Z_p$ and define the maximal allowed simultaneous rational-pole lattice

$\Gamma:=\bigl\{w\in W : pw\in O_{F,p}^m,\;
  pw\bmod p\in\F_p\theta_p\text{ for every }p\bigr\}.$

Call a prime $p$ active (for $W$) if $0\ne\theta_p\in\operatorname{im}(L/pL)$; saturation of $L$ makes the preimage $\bar t_p\in L/pL$ unique, and for any lift $t_p\in L$ localization and CRT give

$\Gamma=L+\sum_{p\text{ active}}\Z\,\frac{t_p}{p},\qquad
 \Gamma/L\;\simeq\;\bigoplus_{p\text{ active}}\F_p\theta_p.$(14)

For an arbitrary subspace $W$, the activation condition is essential; when $W$ is taken to be the actual simultaneous rational image of a resolved stratum tangent (not merely the space cut out by the first bounded equations), every nonzero retained slot digit is proved active in Theorem 17.4.

Returning to the lifted root charts above, at a rational argument $\Theta_v$ is the actual order modulo $p$. By functoriality on units and boundary monomials the same rational multiplier $c_{pa}$ works on all lifts. Descend using $pO_{L_u}\cap F_v=pO_v$. It works also after extension from the point field to the given $F$, omitting uniformly for the degree bound. At a unit the Euler value belongs to $\mathfrak m_v$, even for $e>1$. Take $\rho_{p,a}=c_{pa}/p$, choose representatives of $\Theta_v(y_l)$ by approximation, and use zero digits at fixed omissions after clearing denominators. No derivation of $F/\Q$ is involved.

Choose the tolerance on each piece to spend at most half the allowed height-dependent real bound. For large height this absorbs all chart constants. Below the resulting computable threshold the minimal polynomial of an entry has degree $\le G$ and one-norm $\le2^G\exp(Gh(y_l))$; zero velocities suffice. On a point stratum use its fixed relations. Take maxima over finitely many strata, sizes and degrees. resolution, normalization and elimination in characteristic zero, or enumeration of charts with finite checkable identities, give a computable $B$. This completes both directions of Theorem 15.1 without a tensor implication in the converse.

The small spanning list in $\Gamma$ obtained above can be upgraded effectively, with no sieve asymptotic, to an integral basis of the full allowed lattice $\Gamma$ in which every basis row generates all active prime digits simultaneously.

Proposition 15.2 (Simultaneous primitive integral-basis upgrade)

Let $W\subset F^m$ have $\dim_\Q W=r>0$, let $L=W\cap O_F^m$, and let $\Gamma=L+\sum_{p\in A}\Z t_p/p$ be as in (14) with $k=|A|$ active primes. Equip $W_\R$ with any real norm. If $\Gamma$ contains $r$ linearly independent vectors of norm at most $B$, then $\Gamma$ admits a $\Z$-basis $b_1,\dots,b_r$ such that every row $b_i$ generates the cyclic group $\Gamma/L$ simultaneously (realizing an $\F_p^\times$-multiple of $\theta_p$ at every $p\in A$) and satisfies

$\|b_i\|\ \le\ 2^r(1+rJ)^2 B,\qquad J:=2\cdot 4^k.$

Consequently, whenever $\sum_{p\in A}\log p\le C_0 H+C_1$ with bounded $r$, the additional log norm overhead is effectively at most $\epsilon H+C_{\epsilon,r,C_0,C_1}$ for every rational $\epsilon>0$. In particular, on each positive-dimensional resolved stratum of Section 15.2 (choosing the finite stratification and omissions after the tolerance $\epsilon>0$, and retaining the bounded-relation escape at small height), $\Gamma$ admits a simultaneous primitive integral basis of maximum archimedean slot norm $\le\exp(\epsilon\sum h(y_i)+C_{G,\epsilon})$.

Proof

First saturate the spans of the first $i$ independent vectors successively for $i=1,\dots,r$. A generator of the $i$-th cyclic quotient has a lift equal to $1/m_i$ times the $i$-th vector plus a real linear combination of the earlier basis vectors; reducing those earlier coefficients into $[-1/2,1/2]$ gives by induction a $\Z$-basis $e_1,\dots,e_r$ of $\Gamma$ with $\|e_i\|\le 2^r B$.

Each active prime $p\in A$ defines a nonzero $\F_p$-linear functional $\chi_p\colon\Gamma/p\Gamma\to\F_p$ reading the coefficient of $t_p/p$ modulo $p$. On any interval of $J=2\cdot 4^k$ consecutive integers, avoiding one forbidden residue class at each of $k$ distinct primes leaves by inclusion–exclusion and CRT at least

$J\prod_{p\in A}\Bigl(1-\frac1p\Bigr)-2^k
 \ \ge\ 2\cdot 4^k\cdot 2^{-k}-2^k
 \ =\ 2^k>0$

admissible integers (for $k=0$ take $0$). Group the primes in $A$ according to the largest index $i\in\{1,\dots,r\}$ for which $\chi_p(e_i)\ne 0$. Primes ending at $i=1$ already satisfy $\chi_p(e_1)\ne 0$. Form $b_1=e_1+\sum_{i=2}^r a_i e_i$ by choosing $a_2,\dots,a_r\in[0,J)$ sequentially so that $\chi_p(e_1+\sum_{j=2}^i a_j e_j)\ne 0$ for every $p\in A$ ending at $i$; later choices do not alter those primes, so $\chi_p(b_1)\ne 0$ for all $p\in A$. Next, for each $i=2,\dots,r$, pick $c_i\in[0,J)$ avoiding the single value making $\chi_p(e_i+c_i b_1)=0$ at each $p\in A$, and set $b_i=e_i+c_i b_1$. These operations are unimodular, every $b_i$ satisfies $\chi_p(b_i)\ne 0$ for all $p\in A$, and $\|b_1\|\le(1+rJ)2^r B$, $\|b_i\|\le 2^r B+J\|b_1\|\le 2^r(1+rJ)^2 B$.

When $\sum_{p\in A}\log p\le C_0 H+C_1$, splitting $A$ at a fixed cutoff $P$ bounds $k\le\pi(P)+(C_0 H+C_1)/\log P$; choosing $\log P>2C_0\log 4/\epsilon$ makes $\log(2^r(1+rJ)^2)\le\epsilon H+C_{\epsilon,r,C_0,C_1}$ effectively. On the geometric strata of Section 15.2, every nonzero retained slot digit is active by Theorem 17.4 below and requires a nonzero base digit on a finite list of rational log coframe functions of height $O_G(1+\sum h(y_i))$, supplying the support bound and yielding the uniform primitive basis.

Allowing arbitrary nonzero residue multiples in $\F_p^\times$ rather than prescribed nonzero residues is essential: for $f=(x,1-x)$ at $x=2^n$ with $n$ an odd prime, writing $w=z(x-1,x)$ gives $\Gamma=R^{-1}\Z$ where $R$ is the product of active primes (every prime $\ell\mid 2^n-1$ satisfies $\ell>n$ and $v_\ell(2^n-1)<n<\ell$, so $R\to\infty$ even after omitting any fixed finite set); prescribing the generating class of $\lfloor R/2\rfloor/R$ (or a coprime numerator within $2$ of $R/2$ if $R$ is even) forces every lift to have norm at least $2^n/3$, ruling out subexponential height control for prescribed residues.

15.3 An equivalent finite test on integers

For $k\ge1$ ask for $D(k)\ge1$. For each nonempty $A\subset\Z_{>0}$, $|A|\le k,\ X=\max A$, enumerate all $u:A\to\Z$ with

$|u(a)|^k\le a^k X,\quad u(a+b)=u(a)+u(b),\quad
 u(ab)=a\,u(b)+b\,u(a)$

whenever the entries occur. On each list of distinct members their restrictions must span all rational coordinates or a nonzero relation of complexity $D(k)$ must hold. The product rule is familiar from arithmetic derivatives [12]; the assertion here is uniform rank for partial tables.

Proposition 15.3

This test is equivalent to Q1 with or without effectivity, even if Q1 is tested only at positive integral points of all affine presentations. Necessarily $D(k)\ge2^{k-2}+1$ for $k\ge2$.

Proof

Use rational motion on $a,a+1$ at $G=4k^2$. Tangency equates their velocities; one slot is a unit at each prime, giving integrality. The sum and product equations give the displayed rules. For $X\ge2$ the list height is at most $3k\log X$; at $X=1$ use its relation. Alternatively use positive-point Q1 on all finite patterns of true equations. Stratify so each subset has a fixed relation or independent differentials, and process every exceptional piece as above. The eligible triple of a positive integer spans $\Z_p\,da$; at a reduced rational $a/b$ it spans $\Z_p b^2 dz$ (if $p\mid b$ the third derivative is $-b^2/(a(a+b))$). Transference at $\delta=1/(2k^2)$ absorbs constants since $H\le1+k\log X$; below the threshold use linear relations. The table on $1,2,2^2,2^4,\ldots,2^{2^{k-2}}$ forces every velocity to vanish. A polynomial vanishing on its last entry, after removing powers of the variable, has nonzero constant term divisible by that entry. Its one-norm is at least one greater, proving the lower bound.

Conversely represent affine coordinates, functions and their graph equations by signed reduced positive pairs. Equate sums of positive monomials after clearing denominators; build constants from 1. Record all intermediate sums and products. Equal values denote one member of $A$; the table rules and $u(1)=0$ differentiate every identity, giving $d\log f=u(n)/n-u(d)/d$. To guarantee rank on coordinates $t_j=a_j/b_j$ of a transcendence basis, add pairs $(l_j|a_j|,l_j b_j)$ linked by cross multiplication, without building the $l_j$ as constants. The size is bounded and $\log X\le A_0 H+C(\max l_j)$ with $A_0$ independent of $l$. Choose $k$ after the gates, with $A_0/k\le\epsilon/2$, then $D(k)$. Substituting $(\pm t_j V_j,V_j)$ in the product of all nonzero complexity-$D(k)$ polynomials on these $2s$ slots leaves a nonzero polynomial, by rational invertibility. Exclude a nonzero coefficient on the base for each sign pattern. A positive grid of side one greater than the total degree then contains some $l$ avoiding that product at $V_j=l_j b_j$. The pairs are distinct; full rank on them projects to rank $s$ on their ratios. For coordinate triples the log entries are bounded by $2X^{1/k}$. Some row pairs with each primitive $w\in L$ to a nonzero integer; pivot replacement in (10) gives a ratio at least $(2sX^{1/k})^{-1}$. This proves the uniform test.

There is a shorter denominator preparation in this language. Fix $K=2^L,\ L\ge1$; for every reduced numerator or denominator $n$ put $P_j=\prod p^{\lfloor v_p(n)/2^j\rfloor}$ and record $P_j=P_{j+1}^2G_j$, $0\le j<L$. Each $G_j$ is squarefree. Include their common lcm $R$ and $G_j H_j=R$. Including intermediate products costs at most $8L$ extra slots per function and one common slot. The chains divide their original inputs, and $R$ divides their product. If $J_p=\max_i|v_p f_i|<K$, the terminal factors are units, and $p\mid G_j$ makes $H_j$ a unit. Iterate the product rule: $d\log f_i\equiv v_p(f_i)u(R)/R\bmod\Z_p$, with the actual sign. At the other primes the pole is at most $\lfloor J_p/K\rfloor$. Erase with $M=\prod p^{\lfloor J_p/K\rfloor}$; then $\log M\le K^{-1}\log\operatorname{lcm}(n_i,d_i)\le
2\sum h(f_i)/K$. At retained primes the common digit is $pM u(R)/R\bmod p$, zero at erased primes. Prescribed fixed omissions cost their squarefree product once. The comparison over algebraic fields still needs Section 15.2.
