Metrizing the finite ideal by scalar basis determinants separates the labelled integral index from the real volume side. Varying a metric at a single grade recovers an entire chain of arithmetic coefficients from section volumes.

The ideal on the finite chart was determined by the expanded columns. To metrize the corresponding line, we now use the scalar determinants of $V$. This separates the two sides of a comparison. Its finite side sees the index in the labelled lattice. Its real side allows a probability distribution on scalar bases. The comparison can hold even when every scalar basis determinant is a unit and some labelled indices are large.

8.1 The scalar capacity

Let $\mathcal B$ consist of the nonsingular sets of $r$ columns of $V$. For a probability vector $q=(q_B)_{B\in\mathcal B}$ write $x(q)=\sum_B q_B\mathbf 1_B$, where $\mathbf 1_B$ is the incidence vector. Define on the convex hull of these vectors

$c_\infty(x)=\max_{x(q)=x}
   \left(\sum_B q_B\log|\det V_B|
                    -\frac12\sum_B q_B\log q_B\right),
 \qquad 0\log 0=0.$(8.1)

In particular it is defined on $P$. In fact $h(I)$, the expanded rank, satisfies $h(I)\le d\,\rk V_I$, by containment in $\operatorname{span}_{\QQ}(V_I)\otimes\QQ^d$. Thus $x(I)\le\rk V_I$ on $P$, and $\sum x_i=r$. These inequalities with $x\ge0$ describe the scalar basis polytope. To see this, sort the coefficients of any linear functional in decreasing order. Successive differences express the functional as a constant on the sum hyperplane plus a nonnegative combination of prefix sums. Selecting independent columns greedily attains all the prefix rank bounds at once. The same argument on expanded columns, taking the whole slots in order, gives

$P=\{x\ge0:\ \textstyle\sum_i x_i=r,\ 
                      d\,x(I)\le h(I)\ \text{for every }I\}.$(8.2)

Lemma 8.1

The capacity $c_\infty$ is continuous, concave and nonnegative on its domain. With $T_z=V\operatorname{diag}(e^{z_i})$ one has

$c_\infty(x)=\inf_{z\in\RR^m}
 \left\{\tfrac12\log\det(T_zT_z^{\mathsf T})-x\cdot z\right\}.$

Proof

Concavity follows by mixing maximizing distributions, and nonnegativity uses integrality of the nonzero determinants. Compactness gives attainment and upper semicontinuity. For the reverse semicontinuity triangulate the domain with a prescribed point $x$ as a vertex, subdividing its containing face and incident simplices if needed. Points tending to $x$ are convex combinations with weight tending to one on $x$, by finiteness of the triangulation. Concavity and nonnegativity give the lower limit, including on a proper face.

Cauchy–Binet gives

$\det(T_zT_z^{\mathsf T})=
    \sum_{B\in\mathcal B}|\det V_B|^2 e^{2\mathbf 1_B\cdot z}.$

The maximum of $c_\infty(y)+y\cdot z$ is half the logarithm of this sum. Indeed Jensen's inequality for the logarithm gives the upper bound after dividing the summands by their probabilities, and probabilities proportional to the summands attain it. For the reverse duality strictly separate $(x,c_\infty(x)+\varepsilon)$ from the closed convex hypograph, for each $\varepsilon>0$. The coefficient of the vertical coordinate in an upper separating functional is positive, since the hypograph contains the entire downward ray at $x$. Dividing by this coefficient and then letting $\varepsilon$ decrease to zero gives the formula.

8.2 From an incidence vector to a metric

Let $\mathcal D$ be the set of incidences of all unimodular scalar bases consisting of full slots, so $\beta\in\mathcal D$. For $\alpha\in\mathcal D$ keep a coordinate fixed if the observed incidence agrees there with the reference $n\alpha$. For positive $\theta=(n,s,a)$ put

$\begin{aligned}
 P_\alpha(\theta)&=\{x\in P:\ \|nx-a\|_1\le s,\ 
                     x_i=\alpha_i\ \text{if }a_i=n\alpha_i\},\\
 C_\theta&=\min_{\alpha\in\mathcal D}
                 n\max_{x\in P_\alpha(\theta)}c_\infty(x),
 \qquad C_0=0 .
 \end{aligned}$(8.3)

Taking all references removes a dependence on which copy of a repeated full direction is designated as default. For example, consider two copies of the scalar column $1$, both full. For $n=s=1$, $a=(1,0)$, the first reference forces the point $(1,0)$, of capacity zero. The second allows $(1/2,1/2)$, of capacity $\tfrac12\log2$. The minimum is invariant under interchanging the copies. The separate choice of $\beta$ in (7.3) controls the degree of the compactification.

Lemma 8.2

Each set in (8.3) is nonempty. The metric exponents satisfy

$C_{\theta+\eta}\ge C_\theta+C_\eta,\qquad
 C_{b\theta}=b C_\theta\quad(b\in\ZZ_{\ge1}).$

Proof

Minimize $\sum_{i:\,a_i=n\alpha_i}|x_i-\alpha_i|$ over the nonempty compact allowance set. Call $I$ tight at a minimizer $x$ if $dx(I)=h(I)$. Tight sets are closed under unions and intersections by submodularity of rank and additivity of $x$. A small transfer from coordinate $j$ with $x_j>0$ to a different coordinate $i$ is possible in $P$ if every tight set containing $i$ contains $j$. Indeed precisely the sets containing $i$ and missing $j$ have increased sum, and there are finitely many inequalities.

Suppose a required one at $i$ is deficient. The smallest tight set containing $i$ exists since the full set is tight. Its $x$-mass is at least its $\alpha$-mass, by feasibility of $\alpha$, so it contains a $j$ with $x_j>\alpha_j$. A small transfer from $j$ to $i$ reduces the minimized sum and does not increase the distance to $a/n$. If a required zero at $j$ is excessive, take the largest tight set missing $j$, which exists since the empty set is tight. Outside it the $x$-mass is at most the $\alpha$-mass. Hence some $i$ outside has $x_i<\alpha_i$, and the same transfer works. In both cases the required coordinate moves toward $a/n$, while the other coordinate can increase its distance by at most the same amount. This contradiction proves feasibility.

By the box conditions, a coordinate agrees with the reference in a sum of positive grades precisely when it agrees in both summands. The size-weighted average of two feasible maximizers for a fixed reference is therefore feasible at the sum. Concavity proves superadditivity for that reference. Each such bound dominates the sum of the two separate minima, so taking the minimum preserves it. Homogeneity follows directly by scaling.

Write $[U:W]$ on $\PP^1$, so $u=U/W$ and $\infty$ is $W=0$. At every complex point of the models in Proposition 7.4 the modification is an isomorphism. Give the line $L_{j,\theta}$ there the continuous metric on forms of degree $\ell=\ell_\theta$

$\|F\|([U:W])=
        e^{-jC_\theta}\frac{|F(U,W)|}{\max(|U|,|W|)^\ell}.$(8.4)

Its local weight on the affine chart is $jC_\theta+\ell\max(0,\log|u|)$, hence subharmonic, with the analogous expression at infinity. Thus the metric is semipositive. It is invariant under complex conjugation. The multiplication maps have norm $\exp[-j(C_{\theta+\eta}-C_\theta-C_\eta)]$ at infinity, at most one. Restricting to zero at $j=1$ gives the homogeneous norms of a submultiplicative norm on $\mathcal E$,

$\left\|\sum_\theta c_\theta X^\theta\right\|
                  =\sum_\theta |c_\theta| e^{-C_\theta}.$

This last assertion uses the triangle inequality after collecting equal grades.

8.3 The minimum degree and the exact positivity test

For an integral horizontal curve, take its normalization, the spectrum of the integers of a number field $F$. For a nonzero rational section $s'$ of the restricted line use the normalized arithmetic degree

$\frac{1}{[F:\QQ]}
 \left(\sum_{\mathfrak p}\operatorname{ord}_{\mathfrak p}(s')
                   \log\#(\mathcal O_F/\mathfrak p)
       -\sum_{\sigma:F\hookrightarrow\mathbb C}\log\|s'_\sigma\|\right).$

All complex embeddings are counted, and orders are in integral frames. The product formula gives independence of $s'$. We call a line arithmetically nef if the complex metric is semipositive, the degrees on vertical integral curves are nonnegative and these horizontal degrees are nonnegative. A small section is an integral global section of supremum norm at most one.

Theorem 8.3 (Degree and finite positivity test)

For a fixed presentation as above, on every indicated stage, the minimum normalized horizontal degree of $L_{j,\theta}$ is

$j(C_\theta-\log g_\theta).$(8.5)

It occurs at the lifted zero section. The following are equivalent.

(1) All these lines at $j=1$ are arithmetically nef.

(2) For every $j\ge1$ and every grade the line is generated by small sections.

(3) Every homogeneous component of $\mathcal E$ indexed by $M$ contains a nonzero vector of norm at most one.

(4) On $P$ one has $\displaystyle \sum_p b_p(x)\log p\le c_\infty(x)$.

(5) At every vertex $y$ of $dP$ one has $\displaystyle \log D(y)\le d\,c_\infty(y/d)$.

Proof

Take $\theta\ne0$, $\ell=\ell_\theta$. The sections

$k_i^j U^i W^{\ell-i},\qquad
            k_i=g_{\theta+2iS},\quad 0\le i\le\ell,$

generate the resolved line. On the affine chart this is the definition of the image ideal, and $k_\ell=1$ covers infinity. Thus every vertical degree is nonnegative. Their norms are at most $\exp(j(\log g_\theta-C_\theta))$ by divisibility. On any horizontal curve choose one generically nonzero generator. Its finite orders are nonnegative, giving the lower bound in (8.5). At zero the constant generator is an integral frame of the restricted line and its norm attains the bound. At grade zero use $1$.

It follows that (1) holds precisely when $C_\theta\ge\log g_\theta$ for every grade. This is also (3), and suffices for (2) by the explicit sections. Conversely a small generating set has a member nonzero at the generic point of the zero section and hence gives a nonnegative degree there. This proves the equivalence of the first three conditions. Condition (4) gives the sign for every grade by (7.1) applied at any $x\in P_\alpha(\theta)$, followed by (8.3).

To recover (4) from the sign fix $x\in P$. Round $nx$ down, then add one at as many fractional coordinates as are needed to make the total $nr$. Call the result $a(n)$. With $s=m+1$, $\theta_n=(n,s,a(n))$ is allowed. For large $n$ every strictly intermediate coordinate of $x$ rounds strictly between $0$ and $n$, while endpoints are exact. Hence $x$ is feasible for every reference. All points of the allowance set converge uniformly to $x$, so continuity gives $C_{\theta_n}/n\to c_\infty(x)$. For each fixed $z$,

$\liminf_{n\to\infty}\frac{v_p(g_{\theta_n})}{n}
                        \ge f_p(z)-x\cdot z.$

Take the supremum after this limit and use (7.1) in the other direction. The limit is $b_p(x)$. Only finitely many primes occur, so the sign divided by $n$ gives (4), including on boundary faces.

The convex function $\sum_p b_p(x)\log p-c_\infty(x)$ is nonpositive on $P$ exactly when it is nonpositive on the vertices. At each vertex $y/d$, $y\in Y$, and $d\,b_p(y/d)=v_pD(y)$ by Theorem 2.4. This proves the last equivalence.

Proposition 8.4 (An integral sufficient condition)

Suppose each $L_i\otimes\QQ$ is spanned by a finite list of vectors belonging to $L_i$ whose squared Euclidean norms sum to at most $d$. Then all five conditions of Theorem 8.3 hold.

Proof

Fix a vertex $y$ of $dP$. The given lists yield a basis of expanded columns with that count. Indeed the prefix ranks are unchanged, so maximizing a linear functional exposing $y$ by greedy selection still gives $y$. Its determinant $\Delta$ is a nonzero multiple of $D(y)$ by multilinearity over the original lattices. For arbitrary $z$, put $B=(T_zT_z^{\mathsf T})^{-1/2}$ and $q_i=B e^{z_i}v_i$. Then $\sum_i q_iq_i^{\mathsf T}=I_r$. Replacing $v_i$ by $q_i$ in the chosen columns gives a total squared norm at most $d\sum_i\|q_i\|^2=dr$. Hadamard's inequality and the arithmetic-geometric mean inequality bound the resulting absolute determinant by one. Undoing the scaling and $B\otimes I_d$ gives

$\log D(y)+y\cdot z\ \le\ \log|\Delta|+y\cdot z
                \ \le\ \tfrac d2\log\det(T_zT_z^{\mathsf T}).$

Apply Lemma 8.1 at $y/d$.

Example 8.5

Within each slot take signed sums of coordinate vectors on disjoint blocks. The supports can overlap arbitrarily between slots. Each list uses squared norm at most $d$. This includes the two axes and the diagonal in the cyclic construction. For a sharp example take $r=1,d=2$, all scalar directions equal to $1$, and labels the two lines on $e_1+e_2,e_1-e_2$ and a full default. At $y=(1,1,0)$ the divisor is $2$, and $c_\infty(y/2)=\tfrac12\log 2$. The determinant term alone in (8.1) would give zero.

In contrast take $r=1,d=3$, again all scalar directions $1$, with labels the three lines on $e_1,e_2,e_1+e_2+6e_3$ and a full default. The three lines have saturated pair sums, as a unit minor exists for each pair. At the vertex $y=(1,1,1,0)$, $D(y)=6$ and $c_\infty(y/3)=\tfrac12\log 3$. Here $36>27$, so (5) fails. In both examples the displayed count is a vertex because excluding the full slot leaves just one possible basis count. Pair saturation alone does not ensure the metric sign.

8.4 The volume of a shifted metric

In toric Arakelov geometry concave functions on polytopes encode metric data. For the height and minima formulas see Burgos Gil, Philippon and Sombra [3, §5.2], [4, Theorem 3.17]. The positive-part integral below is the one-dimensional form of the arithmetic volume formula of Burgos Gil, Moriwaki, Philippon and Sombra [2, Theorem 5.6]. Compare also their nefness criterion [2, Theorem 6.1]. We give a direct count on the actual blowups, allowing nonnormal models. The count also specifies exactly which integer data the volume recovers.

Fix a positive grade, $j\ge1$ and a stage carrying this grade. Use the metric (8.4) multiplied by $e^{-\tau}$. Write $\widehat h^0_N(\tau)$ for the logarithm of the number of integral sections of $L_{j,\theta}^{\otimes N}$ of supremum norm at most one in this shifted tensor metric, including the zero section. The arithmetic surface normalization is

$\mathcal V(\tau)
                    =\limsup_{N\to\infty}\frac{2}{N^2}
                                      \widehat h^0_N(\tau).$

Let $F_p$ be the lower polygon of $v_p(k_i)$ at arithmetic index one, as in Lemma 7.3, and set

$F(x)=\sum_p F_p(x)\log p,\qquad
               0\le x\le\ell=\ell_\theta .$

This is a finite sum. In particular $F(0)=\log g_\theta$ and $F(\ell)=0$.

Theorem 8.6 (Volume and recovery of the coefficient chain)

The limsup is a limit, independent of the stage, with value

$\mathcal V(\tau)=
          2\int_0^\ell\bigl(jC_\theta+\tau-jF(x)\bigr)_+\,dx.$(8.6)

For $\ell>0$ let

$\tau_0=\inf\{\tau:\mathcal V(\tau)>0\},\qquad
 \tau_1=\min\{\tau:\mathcal V'_+(\tau)=2\ell\}.$

Then $\tau_1-\tau_0=j\log g_\theta$. In fact the entire function of shifts at this one grade and known $j$ determines all $g_{\theta+2iS}$, without a separately supplied $C_\theta$. If $\ell=0$, all these integers are one and the volume is zero.

Proof

Over $\QQ$ a section is a form $\sum_{i=0}^{N\ell}d_i U^iW^{N\ell-i}$. An integral section has $d_i\in\ZZ$. Indeed, after using the inclusion of the image line, the corresponding rational section of $\mathcal O(N\ell\infty)$ on the original surface is regular at every codimension-one point since the modifications are isomorphisms there. On either affine chart the coordinate ring is factorial, giving extension by cancellation of denominators.

The Gauss valuation $v_{p,\rho}$ for $\rho>0$ lifts to the model by choosing a product generator of minimum value. In the affine frame, membership in the $N$-th power of the resolved ideal gives

$v_p(d_i)+\rho i\ \ge\
       N\min_{0\le h\le\ell}\{jv_p(k_h)+\rho h\}
       \qquad\text{for every }i.$

This bound holds termwise by the Gauss rule. Taking the supremum as in Lemma 7.3, each nonzero $d_i$ is a multiple of an integer whose logarithm is at least $NjF(i/N)$. More explicitly the requisite divisor can be taken as $\prod_p p^{\lceil NjF_p(i/N)\rceil}$.

For a sufficient divisibility use actual products of $N$ generating sections. At index $i$ let $D_{i,N}$ be the gcd of $\prod_{a=1}^N k_{h_a}^j$ over $0\le h_a\le\ell$, $\sum_a h_a=i$. This set is nonempty. Integral combinations give a section consisting of the single corresponding monomial with coefficient $D_{i,N}$. We claim, uniformly in $i,N$,

$NjF(i/N)\le\log D_{i,N}\le NjF(i/N)+j\log g_\theta .$(8.7)

For each prime independently take two successive vertices with abscissae $b<c$ bracketing $i/N$. At a vertex one may just take $N$ copies. Otherwise write $i-Nb=m'(c-b)+r'$, $0\le r'<c-b$. Use $m'$ copies of $c$ and the rest $b$, replacing one $b$ by $b+r'$ if $r'>0$. This last change costs at most $jv_p(g_\theta)$ above linear interpolation. It is allowed since the full list of indices in (7.4) is available, including points above the polygon. The gcd takes the minimum separately at each prime, proving (8.7). In particular the integral sections used for the lower count need no normalization of the blowup.

Put $A=jC_\theta+\tau$. On the unit circle the coefficient estimate for a polynomial gives $|d_i|\le e^{NA}$ for every small section. Conversely $|d_i|\le e^{NA}/(N\ell+1)$ for all $i$ suffices for the metric bound, by the triangle inequality on $\max(|U|,|W|)=1$. Count the possible multiples in each interval using the necessary divisor for an upper bound and $D_{i,N}$ for a lower bound. Since $\log(2\lfloor e^w\rfloor+1)=w_++O(1)$ uniformly in real $w$, these two rectangular counts give

$\widehat h^0_N(\tau)=
      N\sum_{i=0}^{N\ell}\bigl(A-jF(i/N)\bigr)_+
            +O_{j,\theta}\bigl(N\log(N+1)\bigr).$

Taking Riemann sums gives (8.6). At $\ell=0$ the ideal is trivial and the single coefficient gives growth at most linear in $N$ in the logarithmic count.

For $\ell>0$, the continuity of $F$ at the right endpoint gives $\tau_0=-jC_\theta$. Bounded convergence for right difference quotients yields

$\mathcal V'_+(\tau)
         =2\,\operatorname{length}
          \{x\in[0,\ell]:jF(x)\le jC_\theta+\tau\}.$

Here length is Lebesgue measure. The weak inequality matters on horizontal pieces. Full slope is reached first at $\tau_1=jF(0)-jC_\theta$, since $F$ is nonincreasing and continuous. This proves the threshold formula, also when $g_\theta=1$.

To see how much more is recovered, $\ell$ itself is half the eventual slope. For $0\le x<\ell$, the sublevel sets are terminal intervals, so

$jF(x)=\inf\{z:\mathcal V'_+(\tau_0+z)\ge2(\ell-x)\}.$

Use $F(\ell)=0$ at the final endpoint. Let $B=\operatorname{lcm}(1,\ldots,\ell)$. Every polygon vertex has integral coordinates, so $B F_p(i)$ is an integer at each integer $i$ by interpolation. Hence

$m_i=\exp(B F(i))\in\ZZ_{>0},\qquad
      g_{\theta+2iS}=\prod_p p^{\,\lceil v_p(m_i)/B\rceil}
                \quad(0\le i\le\ell)$

by Lemma 7.3. All later terms are one.

The inverse in this theorem uses exact values of a function, including its shift coordinate. It is an information statement. In particular it does not assume that numerical differentiation of finitely many samples will recover an integer. For the single-size table of Theorem 2.5, one may retain the presence of the entries and replace each integer by its shifted volume function. The threshold difference at $j=1$ recovers the same table, including the entries equal to one.

Example 8.7 (The volume at period twelve)

Take $\theta=(4,1,4x)$ in Example 6.4 and use the completion slots as the reference basis. All have incidence zero in $x$, so $\ell_\theta=4r=184$. Theorem 6.3 gives $k_0=12$ and $k_i=1$ for $i\ge1$. Hence $F(y)=(1-y)_+\log12$. For $j=1$ put $z=(C_\theta+\tau)/\log12$. Integrating over $[0,1]$ and $[1,184]$ gives

$\frac{\mathcal V(\tau)}{\log12}
   =366 z_+ + z_+^2-(z-1)_+^2 .$

At $z=1/2$ the normalized value is $733/4$ and the slope with respect to $z$ is $367$. At $z=1$ that slope reaches $368$. The interval in the original shift from onset to full slope has length $\log12$.
