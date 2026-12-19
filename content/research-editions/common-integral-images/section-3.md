Subquotients of marked products and lifted graphs form an integral category whose generic fibre quotients out objects of finite weighted length. Theorem 3.1 proves support compatibility and tracks how composition splits the discrepancy into an adjacent image error and a surviving quotient.

Set $E=\prod_po_p,\ \widehat S=\prod_pL_pS$. In the large integral selection take $B=\prod B_p\subseteq\widehat S$, with comparison components and $\sum_p\log p\,\ell_p(L_pS/B_p)<\infty$, for generated $S$. For the finite selection take instead integral formulas in marked steps and origins with witnesses restricted to origins. The least completed selection allows approximation in each fixed prime window by formulas projected from deeper windows [5, Thm. A205.1]. Exactness of the finite selection does not require its embedding to be full.

Theorem 3.1 (Support and localization)

For the large and finite selections the subquotients $B/D$ with selected lifted graphs form an abelian category. Support gives its Serre quotient by finite total length, equivalent to the category of generated rational subquotients with generated graphs.

Proof

At depth $k$ the size of $B_p$ lies between $k\mu S-\ell_p(L_pS/B_p)$ and $k\mu S$. If $B\subseteq\widehat T$, it lies in the marked meet, so division by $k$ gives $\mu S\le\mu(S\cap T)$. Strictness gives $S\subseteq T$. Write $\gamma B=S$. Intersections, products and restricted inverse images cost at most the sum of the input colengths. In taking an image, add the finite cost of $\widehat{tS}/t\widehat S$. Thus the operations stay selected and support performs the rational operation. A lifted graph in $B\times B'$ contains $D\times D'$, projects onto $B$ and has vertical slice $0\times D'$. Composition intersects over the middle coordinate and projects; imposing zero and projecting constructs kernels and images; adjoining the image to the denominator constructs cokernels. Transpose the graph of coimage to image for its inverse. These constructions also prove exactness. Rank zero is equivalent to finite length by the depth slope, and is a Serre condition.

Clear denominators in defining equations to lift a rational object or graph. Intersect a lifted graph with the product of numerators and add the product of denominators. Its first projection becomes invertible after killing rank zero. This roof lifts the rational arrow. Two roofs with the same rational image pull back to a common domain where their difference has rank-zero image; restrict to its kernel to equate them. This proves fullness, faithfulness and the universal factorization for exact functors killing the length category [5, Thm. B].

In the large selection, this localization differs from formally inverting integers. At infinitely many distinct $p_j$, take a one-layer quotient of positive mass $2^{-j}/(1+\log p_j)$, available from cuts of a nondegenerate flag. Their infinite product is admitted by the large selection and has finite weighted length, yet a tuple nonzero at every chosen prime has infinite additive order.

Write $\cD(t,S)=\widehat{tS}/t\widehat S$ and $\Lambda_p(t,S)=\ell_p\cD(t,S)_p$. Under $u$ the old defect maps onto $A=u\widehat{tS}/ut\widehat S$. Its kernel is $\cD(t,K)$ for $K=S\cap\ker(ut)$: indeed $tK=tS\cap\ker u$, and the intersection of its mark with $t\widehat S$ is $t\widehat K$. Nested images now give the two exact rows

$\begin{aligned}
0&\to\cD(t,K)\to\cD(t,S)\to A\to0,\\
0&\to A\to\cD(ut,S)\to\cD(u,tS)\to0 .
\end{aligned}$

[Figure: Commutative diagram of marked lattice inclusions from S-hat through t(S-hat) and (tS)-hat to ut(S-hat), u((tS)-hat), and (utS)-hat. Vertical teal inclusion arrows are labelled by their finite quotients D(t, S), A, and D(u, tS), illustrating that only A survives the second map.]

Figure 1. Vertical arrows are inclusions, labelled by their quotients. Only $A$ survives the second map.

For rational $t$, let $\lambda(t,S)=\sum_p\log p\,\Lambda_p(at,S)
-\mu(tS)\log a$, $a>0$ an integer clearing $t$. Purity adds $\mu(tS)v_p(c)$ on multiplying $at$ by $c>0$; comparing at a common multiple proves independence. The exact rows give

$\lambda(ut,S)+\lambda(t,K)=\lambda(t,S)+\lambda(u,tS).$(1)

Clearing two rational denominators uses $\mu(tS)=\mu(utS)+\mu(tK)$. The kernel correction can be the entire first defect, as in the second projection in the introduction.

At a real depth $s\ge0$, let $S_s$ denote the mark modulo its floor, $D=L_p(tS)$, and write $|\cdot|_p$ here for window length. Purity and rank-nullity give

$d_p(t,S;s)=\ell_p(D/(tL_pS+\tau_sD))
 =s\mu(tS)-|tS_s|_p
 =|\ker(t|S_s)|_p-s\mu(S\cap\ker t).$

The function is increasing, concave (increments decrease by translation and contraction), and tends to $\Lambda_p$ by window recovery. At one it is the rank drop: the lifted equation $tx=pz$ on the marked product gives precisely the kernel in the residue band. Subtract two adjacent image sizes in a complex to obtain the homology length $s\beta_j+d_p(t_j;s)+d_p(t_{j+1};s)$, with the respective chain groups as sources. For $Z_j=\ker t_j,\ I_{j+1}=\operatorname{im}t_{j+1}$ on the given spaces, the marked cycles are exactly $\widehat Z_j$; the literal boundaries lie in $\widehat I_{j+1}$. The quotient chain gives

$0\to\mathcal D(t_{j+1},S_{j+1})\to H_j(\widehat S_\bullet)
 \to\widehat Z_j/\widehat I_{j+1}\to0 .$

Purity of the last quotient excludes a nonzero rank-zero subobject. Reduction need not preserve a short exact sequence. The full curve is an integral of $\min(s,y)$ against its depth distribution (negative distributional second derivative on the positive axis, with total rank fixing the atom at zero). Integer samples of this one curve need not locate real depths: a mass at $1/2$ and equal half-masses at zero and one have the same integer samples. The reconstruction in Section 11.2 changes the experiment.
