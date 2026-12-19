Enlarging an integral image column by column produces a loss at each step that depends on the insertion order. Computing individual positional losses separates the full prime-power multiplicities from the coarser profile remembered by the completed total.

The local type of a triple predicts the outcome of experiments in which the integral image is enlarged after each step. Two choices affect the answer. One is the order of the steps. The other is whether one retains the loss at each step or only its sum. We compute individual losses for arbitrary integral columns and then determine exactly what is forgotten by summation.

5.1 Three ways to measure an image

Fix a triple $U_1,U_2,U_3$ in $H$ as in Theorem 3.2. In particular $H$ is free of rank $d>0$, the labels are saturated and all three pair sums are saturated. Write $U,V,W$ for the labels in this order. At a prime $p$ put $H_p=H\otimes\ZZ_p$. We use $\mu$ for rational dimension divided by $d$, and

$|M|_p=\frac{1}{d}\log_p\# M$

for the normalized length of a finite $p$-group. We suppress scalar extension when it is clear from the base ring. For a rational space $S\subseteq(H\otimes\QQ)^r$ let $L S$ be the intersection of $S\otimes\QQ_p$ with $H_p^r$, its mark. Write $\bar S_k$ for the image of $L S$ modulo $p^kH_p^r$, of length $k\mu S$. In particular $\bar U_k,\bar V_k,\bar W_k$ will denote the three reduced labels. We use the same subscript on a parenthesized sum or intersection for the reduction of its mark. Thus $(U+V+W)_k$ can be larger than $\bar U_k+\bar V_k+\bar W_k$.

Choose $r$ rows, each carrying a label from $U,V,W,H,0$. We call a row full or empty if assigned the symbol $H$ or $0$, respectively. This convention keeps a row assigned $U$ distinct from a full row even on an input with $U=H$, and likewise for other coincidences. Let $S_0$ be the rational product of the row labels. For any ordered list of integral columns $v_i\in\ZZ^r$, define

$S_i=S_{i-1}+v_i(H\otimes\QQ),\qquad
 X_i=L S_0+\sum_{j\le i}v_jH_p,\qquad C_i=L S_i .$(5.1)

Here $v x$ has entries $v_j x$ for a single column $v$. The raw defect at time $i$ is $|C_i/X_i|_p$. The positional loss and its clipped value at integer depth $k\ge0$ are

$\ell_{p,i}=\left|\frac{C_i}{C_{i-1}+v_iH_p}\right|_p,\qquad
 F_{p,i}(k)=
 \left|\frac{C_i}{C_{i-1}+v_iH_p+p^kC_i}\right|_p .$(5.2)

In particular $\ell_{p,i}=\lim_k F_{p,i}(k)$. An order is complete when its rational image is full. Its completed total is $\sum_i\ell_{p,i}$. Appending unit columns to a complete order has no effect on the total, even if this fills a previously deficient raw image.

Two elementary formulas will be useful. Write $S=S_{i-1}$, $v=v_i$ and $Y_v=\{y:vy\in S\}$ over $\QQ$. At depth $k$ put $E_{v,k}=\{y\in H_p/p^k H_p:vy\in\bar S_k\}$. Then

$F_{p,i}(k)=|E_{v,k}|_p-k\mu Y_v .$(5.3)

Indeed the marked gain in length is $k(1-\mu Y_v)$ and the literal gain is $k-|E_{v,k}|_p$. Also, for $b_i^{\rm raw}=|C_i/X_i|_p$,

$\ell_{p,i}=b_i^{\rm raw}-b_{i-1}^{\rm raw}
       +\left|\frac{C_{i-1}\cap v_iH_p}{X_{i-1}\cap v_iH_p}\right|_p .$(5.4)

In fact the displayed quotient is the kernel of the natural surjection from $C_{i-1}/X_{i-1}$ to $(C_{i-1}+v_iH_p)/X_i$. This identifies the extra term which prevents simple telescoping of raw defects.

5.2 The coefficient quotients

Use the normalized Boolean and triangle multiplicities $w_A,t$ of (3.2). The subscript $A$ here ranges over subsets of $\{1,2,3\}$. The two profiles of (3.4) stabilize by (3.5). Write

$\alpha_p=\lim_k\alpha(k),\qquad
            \zeta_p=\lim_k\zeta(k).$

A change in position can introduce the clipped values of these profiles even when the desired output is an unclipped loss.

For a prefix of length $i$ let $E=\ZZ^r$ and, for each $A\subseteq\{1,2,3\}$, make an ordinary rank-one experiment in which precisely the labels belonging to $A$ are active. Full rows are always active and empty rows never are. Let

$\pi_A:E\longrightarrow H_A=
 E\big/\operatorname{sat}_E
       \langle e_j\ (j\text{ active}),\,v_1,\ldots,v_i\rangle .$

Here $\operatorname{sat}_E B=E\cap(B\otimes\QQ)$. The $H_A$ are free coefficient groups. They change with the prefix. Define the map $R$ and group $J$ at that prefix by

$R=(\pi_{\{l\}})_{l=1}^3:E\longrightarrow\bigoplus_l H_{\{l\}},
 \qquad J=E\big/\sum_l\ker\pi_{P_l},
 \qquad P_l=\{1,2,3\}\setminus\{l\}.$(5.5)

Write $d_\nu(R)$ for the nonzero Smith entries of $R$ and $d_\nu(J)$ for the invariant factors of the finite torsion subgroup of $J$. Set

$\begin{aligned}\mathcal L_i&=-(\rk R)\zeta_p+
             \sum_\nu\zeta\big(v_p(d_\nu(R))\big),\\
 \mathcal P_i&=(\rk J)\alpha_p+
             \sum_\nu\alpha\big(v_p(d_\nu(J))\big).\end{aligned}$(5.6)
(5.7)

The rank of $J$ means its free rank. The two expressions can have different signs.

For the insertion at $i$, use the quotients before insertion. Write $\gamma_{A,i}=1$ if $\pi_A v_i\ne0$ and $0$ otherwise. In the former case let $e_{A,i}$ be the $p$-valuation of the content of $\pi_A v_i$, the gcd of its coordinates in a free basis. In the latter case put $e_{A,i}=0$. Define

$u_i=\max_l\gamma_{\{l\},i},\qquad
 h_i=\min_l\gamma_{P_l,i}.$

There is one more ordinary experiment, the triangle, with labels the lines on $e_1,e_2,e_1+e_2$ in $\ZZ^2$. Quotient its ambient lattice by the saturated prior image, including the initial row labels. Project the two incoming columns $v_i\otimes e_1,v_i\otimes e_2$. Write $\gamma_{\triangle,i}$ for their rank and $e_{\triangle,i}$ for the $p$-valuation of their index in their saturation, without dividing by two. At rank zero the index is one.

Theorem 5.1 (Positional loss)

For every ordered list in (5.1), the rational gain at position $i$ and the normalized loss there are

$\begin{aligned}\mu S_i-\mu S_{i-1}
    &=\sum_A w_A\gamma_{A,i}+t\gamma_{\triangle,i},\\
 \ell_{p,i}
    &=\sum_A w_A e_{A,i}+t e_{\triangle,i}
      +\Delta\mathcal L_i-u_i\zeta_p
      +\Delta\mathcal P_i+h_i\alpha_p.\end{aligned}$(5.8)
(5.9)

Here $\Delta\mathcal L_i=\mathcal L_i-\mathcal L_{i-1}$ and likewise for $\mathcal P$. The columns may be nonprimitive, repeated or dependent. The formula requires no completion.

Proof

Direct sums of local triples give direct sums at every stage, including saturation. Apply Theorem 3.2. Work in ordinary length on each summand, dividing the final sum by $d$. Boolean and triangle summands give their asserted terms. Rationally a rank-three line summand gives the three singleton cells, and a rank-three plane summand gives the three pair cells. This proves the gain formula and accounts for the rational multiplicities in the first two terms of (5.9). We compute the integral corrections on those rank-three summands.

For a lattice in a rational $p$-adic vector space with a fixed reference lattice, its volume exponent is the valuation of the determinant of a basis in a reference basis. A sublattice of index $p^b$ increases this exponent by $b$. Volumes multiply, and exponents add, in a subspace and its quotient when the reference bases are compatible. This follows by extending a basis on the intersection with the subspace by lifts of a quotient basis.

Let $m=p^j,\ j>0$, be the parameter of a line summand. Use its three generators as rational basis. On a plane summand use evaluation on the three normals as coordinates. The two ambient lattices become, respectively,

$\begin{aligned}
 \Gamma_L&=\ZZ_p^3+\ZZ_p(-1,-1,1)/m,\\
 \Gamma_P&=\{x\in\ZZ_p^3:x_3-x_1-x_2\in m\ZZ_p\}.
 \end{aligned}$(5.10)

For example the last coordinate of a vector in the line basis is its original third coordinate divided by $m$. In the two frames the rational labels are the coordinate lines and the coordinate planes.

The rational quotient after any prefix is the sum of the three singleton quotients in the first case and the three pair quotients in the second. Its integral lattice is the projection of $\Gamma_L^r$ or $\Gamma_P^r$, because we have divided out the intersection with the prior rational span. Use the sum of the three ordinary $H_A\otimes\ZZ_p$ as reference lattice. On lines the projection adds $m^{-1}\im R$ to this reference, up to signs of coordinates. Hence the volume exponent is

$-j\rk R+\sum_\nu\min\{j,v_p(d_\nu(R))\}.$

On planes the projection is the kernel of the signed sum map

$\bigoplus_l (H_{P_l}\otimes\ZZ_p)
                   \longrightarrow J\otimes(\ZZ_p/m\ZZ_p).$

Indeed, choose lifts of the three entries in $E\otimes\ZZ_p$. Their signed sum can be changed by exactly the sum of the three kernels. Thus it can be made divisible by $m$ precisely when its image on the right vanishes. The map is onto, already by the first coordinate. Its kernel has volume exponent

$j\rk J+\sum_\nu\min\{j,v_p(d_\nu(J))\}.$

It remains to compute the incoming volume. In each gaining cell use a primitive vector along $\pi_A v_i$ as first reference vector. The input contributes the sum of the three content valuations, plus the exponent of the projection of $\Gamma_L$ or $\Gamma_P$ to the gaining coordinates. By (5.10), every nonempty coordinate projection of the line lattice has exponent $-j$, and every proper projection of the plane lattice is onto. The additional terms are therefore $-j u_i$ and $j h_i$, respectively.

The saturated image of the insertion has volume exponent equal to the earlier quotient exponent minus the later quotient exponent, by the subspace and quotient rule. Subtract it from the incoming exponent. This explains the after-minus-before signs in (5.9). Each line summand contributes $\min\{j,k\}$ to the unnormalized sum defect and each plane summand the same quantity to the unnormalized meet defect. Summing gives precisely (5.6) and (5.7) and proves the result.

5.3 Completion and cancellation

In a completed experiment we may append a final identity list. This ensures full span even on cells of weight zero. In each Boolean cell start with the active identity columns, then take the incoming positions greedily whenever they increase rank. Denote the absolute determinant of this basis by $D_A$. For the triangle, start with the primitive row generators (both axes for a full row). At gain two take both incoming columns. At gain one take $v_i\otimes x$ where $x$ maps to a generator of $\ZZ^2$ modulo the integral kernel of the map to the prior rational quotient. At gain zero take nothing. Write $D_\triangle$ for the absolute determinant obtained.

Corollary 5.2 (Completed total)

If $f_0'$ and $e_0'$ count full and empty rows, put $q_L=r-f_0'-\sum_i u_i$ and $q_P=\sum_i h_i-e_0'$. These integers are nonnegative and

$\sum_i\ell_{p,i}=\sum_A w_Av_p(D_A)+t v_p(D_\triangle)
                          +q_L\zeta_p+q_P\alpha_p .$(5.11)

The triangle determinant is independent of the allowed choices.

Proof

At each step the chosen columns generate the whole incoming image modulo the saturated prior span. The index of their union with the previous chosen columns is the index of that previous list in its saturation times the current insertion index. This follows by first quotienting by the previous saturation, since the new chosen columns are independent there. The initial lists are primitive. Induction proves the determinant assertions.

Initially $R$ has rank $r-f_0'$ and primitive image. Indeed each coordinate outside the full rows maps to a vector with some entry one, on disjoint supports. Initially $J$ is free of rank $e_0'$. At the end all quotients vanish. The correction terms in (5.9) now telescope to those in (5.11). A column taken by any singleton increases the rank modulo the full rows and all earlier columns. There are at most $r-f_0'$ such increases. Every increase on the empty coordinates forces a gain in all three pair cells, and there are $e_0'$ of these. This proves both signs.

5.4 Which observations determine which losses?

Consider triples of the same rank with the same rational dimensions of the individual labels, pair intersections, triple intersection and triple sum. At a fixed prime compare their outputs for every experiment in each of the following classes. A TU experiment has a totally unimodular scalar matrix consisting of the identity and the incoming columns.

Theorem 5.3 (Hierarchy of observations)

The following table gives necessary and sufficient data for equality of the outputs in the left column. Each occurrence of $k$ ranges over all positive integers.

$\begin{array}{ll}
\hline
\text{Outputs compared}&\text{Data determining equality}\\
\hline
\text{Completed totals, even just TU}&\alpha_p,\ \zeta_p\\
\text{Full positional losses for TU lists}&\alpha_p,\ \zeta(k)\\
\text{Full positional losses without empty rows}&\alpha_p,\ \zeta(k)\\
\text{Full positional losses for all lists}&\alpha(k),\ \zeta(k)\\
\text{Clipped losses for all lists}&\alpha(k),\ \zeta(k)\\
\hline
\end{array}$

The two changes of data in the table are strict in general. For the last line, two positions of a single four-row TU order at all depths suffice.

Proof

For completed totals, sufficiency follows from Corollary 5.2. For TU lists each $\ker\pi_{P_l}$ is already generated by the relevant axes and earlier columns. Any subset of a TU matrix spans a primitive sublattice, since a maximal independent sublist has a unit minor of its rank. The sum of the three kernels is primitive for the same reason. With no empty rows the sum contains every coordinate axis even without unimodularity. In either case $J$ has no torsion. Thus (5.9) uses only $\alpha_p$ and the integer profile $\zeta(k)$, whose limit is $\zeta_p$. Both integer profiles determine all clipped and full losses by Theorem 3.2, since local isomorphisms preserve (5.1) and (5.2).

For necessity take the three rows $U,V,W$ and the columns

$b=(0,1,1)^{\mathsf T},\quad c=(1,1,0)^{\mathsf T},
            \quad q=(1,1,1)^{\mathsf T}.$

Their matrix with the identity is TU by its minors. In order $q,b,c$ the first clipped cost is $\alpha(k)$ by (5.3). After the first two insertions the only constraint is $x_2-x_3\in V+W$. Its mark is already attained by the literal row inputs and the two inserted columns, since the pair sum is saturated. The last insertion releases this constraint, with zero loss. Thus the completed total is $\alpha_p$. In order $b,c,q$ the first insertion has zero loss by the same pair hypothesis. Modulo $b$ use the two coordinates $x_1,x_2-x_3$. They carry $U,V+W$, and $c$ acts diagonally. Its kernel at depth $k$ is $\bar U_k\cap(V+W)_k$. By additivity of length its excess over the rational prediction is $\zeta(k)$. The last column releases the remaining constraint with index one. This completed total is $\zeta_p$.

The two computations fit into one order on $U,V,W,U$, with columns

$\begin{pmatrix}
             1&0&0&0\\
             1&1&1&1\\
             1&1&0&0\\
             0&0&1&0
             \end{pmatrix}.$(5.12)

Expanding any minor containing the fourth row along that row leaves only the first three rows to check. There the columns form a sublist of the preceding TU system. After the first two insertions the remaining constraints are $x_2-x_3\in V+W$ and $x_4\in U$. The third column is diagonal in these two coordinates. Thus the clipped costs in order are $\alpha(k),0,\zeta(k),0$.

To recover clipped information using full losses, append one empty row to the experiment up to the desired insertion. Replace $v$ at that insertion by $(v,p^k)^{\mathsf T}$, interpreted as adjoining a last entry to the column. The new rational space consists of $(x,y)$ with $p^k x-vy\in S$, where $S$ is the preceding rational space. Its mark projects to the $y$ satisfying $vy\in LS+p^k H_p^r$. The kernel is $LS$ in the first factor. The literal insertion from $LS\times0$ has the same kernel and projects to $p^kH_p$. The full loss is consequently $|E_{v,k}|_p=F_{p,i}(k)+k\mu Y_v$. The latter dimension is known from the rational data by the field decomposition. This proves necessity for arbitrary lists with empty rows allowed.

The remaining necessity, recovery of $\zeta(k)$ by full positional losses in TU orders without empty rows, follows from the closing column of Theorem 6.1 below with $N=p^k$. Its proof uses only (5.3) and the mark laws.

To verify strictness, compare the direct sum of two line blocks of parameters $p,p$ with that of parameters $1,p^2$. In each line block the labels are generated by $e_1,e_2,e_1+e_2+m e_3$ for parameter $m$. The rational data and the full profiles' limits agree, whereas $\zeta(1)$ is $2/6$ in the first sum and $1/6$ in the second. Take instead the three kernel planes of these same covectors in each block. Now $\zeta$ is zero in both sums, the values of $\alpha_p$ still agree and $\alpha(1)$ differs by $1/6$. All pair sums in these examples are saturated.

By Theorems 2.5 and 4.1, the single indexed measurement of the triple suffices for all these changes of order, depth and number of rows. Formula (5.9) does not require a new determination of the local triple for each new matrix.
