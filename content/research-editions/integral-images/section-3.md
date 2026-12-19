Over a discrete valuation ring, every pairwise saturated triple splits into Boolean lines, triangles and two torsion-indexed blocks of rank three. Theorem 3.2 classifies the triple completely by its rational multiplicities and two Smith profiles, while global triples can match locally yet differ over the integers.

Let $H$ be a free abelian group of rank $d\ge1$. We consider an ordered triple $U_1=U,U_2=V,U_3=W$ of saturated subgroups. These are precisely the intersections of rational subspaces with $H$. We call the triple pairwise saturated if also

$U_i+U_j=\sat(U_i+U_j)\qquad (i\ne j).$(3.1)

There is no condition on the sum of all three. The individual subgroups may coincide or equal $0$ or $H$. A direct sum of triples means a decomposition of the ambient module in which each label is the sum of its intersections with the summands.

3.1 The field decomposition

For a field $F$, write $B_A$, $A\subseteq\{1,2,3\}$, for the one-dimensional configuration in which exactly the labels in $A$ are the whole line. We refer to these as Boolean summands. Write $\triangle$ for the three lines $\langle e_1\rangle,\langle e_2\rangle,\langle e_1+e_2\rangle$ in $F^2$. The same symbols will denote the configurations given by these generators over a discrete valuation ring.

Lemma 3.1 (Three subspaces over a field)

Every triple of subspaces of a finite-dimensional vector space is a direct sum of the eight types $B_A$ and of $\triangle$. The multiplicities are determined by the ambient dimension, the three dimensions, the three pair-intersection dimensions, and the dimensions of the triple intersection and the triple sum.

Proof

Split off the common intersection by any projection onto it. In the remaining space the pair intersections are independent. Indeed, in a zero sum of three pair vectors, each belongs also to the missing label. For the pair $i,j$, project onto its intersection by a map vanishing on the third subspace. This is possible since these spaces are disjoint. The three projections together retract onto the sum of the pair pieces and preserve all labels. In their common kernel the labels are pairwise disjoint.

Let $K$ be the space of relations $u+v+w=0$ with $u,v,w$ in the three residual subspaces. Each coordinate projection on $K$ is injective. Choosing a basis of $K$ therefore gives independent first and second coordinate lists, jointly independent since their subspaces are disjoint. The negatives of their pairwise sums are the third coordinates. These are the triangle summands. Choose complements of the three coordinate images within their labels. They are independent modulo the triangles, since any further relation would have all three coordinates in the images of $K$. A complement to the total sum finishes the decomposition. In dimension zero every multiplicity is zero.

For ambient dimension $d>0$ use normalized dimensions $\mu=\dim_F/d$. Put

$a=\mu(U\cap V\cap W),\quad z=\mu(U+V+W),\quad
 b_i=\mu(U_j\cap U_k),\quad c_i=z-\mu(U_j+U_k)$

for $\{i,j,k\}=\{1,2,3\}$. Then the multiplicities divided by $d$ are

$\begin{aligned}
 w_\varnothing&=1-z,& w_{\{1,2,3\}}&=a,&
 w_{\{i\}}&=c_i,& w_{\{j,k\}}&=b_i-a,\\
 t&=\sum_i\mu U_i-\sum_i b_i+a-z
 \end{aligned}$(3.2)

where $dt$ counts triangles. These formulas follow by evaluating the dimensions on each summand. In particular $\sum_A w_A+2t=1$.

The number $t$ measures the failure of distributivity. It is the normalized dimension of

$\frac{U\cap(V+W)}{(U\cap V)+(U\cap W)} .$

This quotient vanishes on each Boolean summand and has dimension one on a triangle.

3.2 The local blocks

Work now over a discrete valuation ring $\mathcal O$ with uniformizer $\pi$, fraction field $K$ and residue field $\kappa$. Use the same hypotheses for a free module $H$ of rank $d$ over $\mathcal O$, with saturation taken over $K$. In addition to the preceding blocks, for $j\ge1$ define

$\begin{array}{ll}
 \mathsf L_j:&
  \langle e_1\rangle,\quad\langle e_2\rangle,\quad
             \langle e_1+e_2+\pi^j e_3\rangle,\\[2pt]
 \mathsf P_j:&
  \ker x_1,\quad\ker x_2,\quad
             \ker(x_1+x_2+\pi^j x_3)
 \end{array}
 \qquad \text{in }\mathcal O^3 .$(3.3)

Here $x_i$ are the dual coordinates. Each pair of indicated vectors, or of the corresponding covectors, extends to a basis by a unit minor. Thus the blocks obey (3.1). Over $K$ the first type is a sum of the three singleton cells, and the second a sum of the three pair cells.

Let $\bar U_k,\bar V_k,\bar W_k$ denote the respective images in $H/\pi^kH$. With $a,z$ computed over $K$, define

$\begin{aligned}
 \alpha(k)&=\frac1d\ell(\bar U_k\cap\bar V_k\cap\bar W_k)-ka,\\
 \zeta(k)&=kz-\frac1d\ell(\bar U_k+\bar V_k+\bar W_k).
 \end{aligned}$(3.4)

Here $\ell$ denotes ordinary $\mathcal O$-length. Put both values equal to zero at $k=0$. The first profile measures an excess intersection after reduction. The second measures a deficit in the image of addition. In particular the two signs have different origins.

Theorem 3.2 (Local normal form)

Every pairwise saturated triple over $\mathcal O$ is a direct sum of $B_A,\triangle,\mathsf L_j,\mathsf P_j$ with $j\ge1$. If $l_j,p_j$ are the multiplicities of $\mathsf L_j,\mathsf P_j$, respectively, then

$d\zeta(k)=\sum_{j\ge1}l_j\min(j,k),\qquad
 d\alpha(k)=\sum_{j\ge1}p_j\min(j,k).$(3.5)

The multiplicities of all blocks are unique. Two such triples are isomorphic if and only if they have the same rank, the same field dimensions of Lemma 3.1 over $K$, and the same two profiles.

Proof

We first construct simultaneous integral coordinates. A bar without a depth means reduction modulo $\pi$. Pairwise saturation implies

$\overline{U_i\cap U_j}=\bar U_i\cap\bar U_j.$

Indeed the sum is a direct summand of $H$ and the sequence of addition from $U_i\oplus U_j$ onto that sum splits over $\mathcal O$. Both exactness and the embedding of the sum survive reduction. The analogue for the triple intersection is not assumed.

Lifting a residue basis. Apply Lemma 3.1 to the three reductions. Letters in the following list denote matrices of column vectors, one column for each basis element in the indicated group. Choose lifts

$A,\ B_{12},B_{13},B_{23},\ C_1,C_2,C_3,\ X,Y,\ E .$(3.6)

Lift the common residue coordinates $A$ in $U\cap V$. Lift the pair-only coordinates $B_{ij}$ in $U_i\cap U_j$, and the singleton coordinates $C_i$ in $U_i$. Lift the two axes of the residue triangles as $X$ in $U$ and $Y$ in $V$. The empty part $E$ may be lifted arbitrarily. The resulting square matrix has unit determinant. Likewise the columns

$(A,B_{12},B_{13},C_1,X),\qquad
       (A,B_{12},B_{23},C_2,Y)$

are bases of $U,V$, respectively, since their reductions are bases and these modules are saturated. In particular $U+V$ is the span of all frame columns except $C_3,E$.

Lift the residue triangle diagonals in $W$. Subtract their $C_3$-components, which are in $W$. The resulting columns are $X+Y+D+Eg$, where $D\in\pi(U+V)$ columnwise, and $g$ has entries in $\pi\mathcal O$. Split $D=D_1+D_2$ between $\pi U,\pi V$ and replace $X,Y$ by $X+D_1,Y+D_2$. All the basis assertions persist by reduction. Thus the third triangle columns are exactly

$T=X+Y+Eg .$(3.7)

Two lifts of the common residue part. Lift the common coordinates separately in $U\cap W$ and $V\cap W$. Their $A$-coefficient matrices are identity modulo $\pi$. By right multiplication make both exactly identity. Subtract the $B_{13}$-part of the first list and the $B_{23}$-part of the second. The results have the form

$\begin{aligned}
 D_1'&=A+B_{12}a_1+C_1b_1+Xf_1,\\
 D_2'&=A+B_{12}a_2+C_2b_2+Yf_2 ,
 \end{aligned}$

with all the displayed correction matrices zero modulo $\pi$. The list $(D_1',B_{13},B_{23},C_3,T)$ is a basis of $W$ by reduction. Now $D_1'-D_2'$ belongs to $W$ and has zero components along $A,B_{13},B_{23},C_3$ in (3.6). In the displayed basis of $W$ only $T$ can therefore occur. Write the difference as $Tf$. Comparison of all frame coordinates gives

$a_1=a_2,\qquad b_1=b_2=0,\qquad f_1=f,\quad f_2=-f,
        \qquad gf=0 .$

Absorb $B_{12}a_1$ into $A$. The two lifts are now $A+Xf,A-Yf$. This is the only interaction between the common residue part and the possibly deformed triangles.

Simultaneous reduction. The coefficient maps form a complex of free modules

$\mathcal O^{\# A}\xrightarrow{\ f\ }\mathcal O^{\# X}
                      \xrightarrow{\ g\ }\mathcal O^{\# E}.$

Here $\# X$ is the number of columns of $X$. Changing the basis of the middle module changes $X$ and $Y$ together, hence changes the list $T$ by the same basis change. Changes at the ends correspond to changing $A$ (and its two lifts) and $E$. Thus ordinary equivalence operations on the complex are allowed. Put $f$ in Smith form. A nonzero diagonal entry $\pi^j$ forces the corresponding column of $g$ to vanish, since the target is torsion-free. Diagonalize $g$ on the remaining middle coordinates. These operations leave the nonzero part of $f$ unchanged. Every nonzero exponent is positive since both maps vanish over $\kappa$.

A pivot $\pi^j$ of $g$ gives exactly $\mathsf L_j$. For a pivot of $f$, in coordinates $(A,X,Y)$ the three planes are spanned respectively by

$(A,X),\qquad(A,Y),\qquad(A+\pi^j X,X+Y).$

Their normals are $Y^*,X^*,X^*-Y^*-\pi^j A^*$. The dual coordinates $(-Y^*,X^*,-A^*)$ identify them with $\mathsf P_j$. This change uses only signs and permutation, also in residue characteristic two. The unused coordinates give the Boolean and triangle blocks. Empty matrices in this construction just omit the corresponding groups of vectors.

Uniqueness. For $\mathsf L_j$ the sum has Smith entries $1,1,\pi^j$ and the first two lines have zero meet at every depth. For $\mathsf P_j$ the sum is full and the triple meet at depth $k$ consists of $(0,0,x)$ with $\pi^j x=0\bmod \pi^k$. Every other block has zero discrepancy in both profiles. Additivity now proves (3.5). For example

$l_j=d\{2\zeta(j)-\zeta(j-1)-\zeta(j+1)\},$

and the same formula with $\alpha$ gives $p_j$. These are finite lists. Subtract the contributions of the recovered blocks to the dimensions over $K$. Lemma 3.1 and (3.2) give the remaining multiplicities. Explicitly, subtract $\sum l_j$ from each singleton count over $K$ and $\sum p_j$ from each pair-only count over $K$. The counts of the common, empty and triangle types are unchanged. Matching blocks then gives an isomorphism, and an isomorphism preserves all the stated data.

The proof works over the ring itself and needs no completeness assumption. The implication $gf=0$ would not allow the same diagonalization over a fixed truncated ring. For instance two nonzero maps given by multiplication by $\pi$ compose to zero over $\mathcal O/(\pi^2)$. Here the profiles are obtained by reducing a triple known to lift with (3.1).

3.3 Local and integral equivalence

For a triple in $H=\ZZ^d$ use Theorem 3.2 over $\ZZ_p$ for each $p$. The dimensions over $\QQ_p$ are the rational ones. Only finitely many primes have nonzero profiles. For $\zeta$ this follows by Smith reduction of the addition map. For $\alpha$ use the map

$U\oplus V\oplus W\longrightarrow H^2,\qquad
                    (u,v,w)\longmapsto (u+w,v+w).$(3.8)

Over $\QQ$ and over each $\ZZ/p^k$, the kernel consists of $(-x,-x,x)$ for $x$ in the corresponding triple intersection. The labels reduce injectively from their own reductions by saturation. Subtracting image lengths from domain lengths shows that the clipped defect of this map is $d\alpha(k)$, as in (2.8). Thus the two profiles can be obtained from two ordinary Smith problems.

Proposition 3.3 (A family with the same local type)

Let $m>2$. In $\ZZ^3$ consider the ordered lines generated by

$e_1,\qquad e_2,\qquad e_1+b e_2+m e_3 ,
              \qquad \gcd(b,m)=1 .$

All these triples are pairwise saturated and agree locally at every prime. Two parameters $b,b'$ give globally isomorphic ordered triples exactly when $b'\equiv\pm b\bmod m$. Thus one local type can contain arbitrarily many integral isomorphism classes.

Proof

The first pair is standard. For the first and third lines the gcd of the rank-two minors is $\gcd(b,m)=1$, and the second and third have a unit minor. Each generator is primitive. At primes away from $m$ the three columns are a basis. At primes dividing $m$ the diagonal map with entries $1,b'/b,1$ identifies the triples.

Over $\ZZ$ an isomorphism takes each of the first two generators to itself up to sign, and the third to the other third generator up to sign. Comparing coefficients of $e_2$ modulo $m$ forces the congruence. Conversely if $b'=\epsilon b+qm$ with $\epsilon=\pm1$, send $e_1$ to itself, $e_2$ to $\epsilon e_2$ and $e_3$ to $e_3+q e_2$. This is unimodular and gives the required isomorphism. There are $\varphi(m)/2$ classes among these parameters, unbounded already for powers of two.

For $m=5$ the parameters $1,2$ give the smallest example in this family with two different classes. At $5$ the second axis can be multiplied by $2$ locally. Over the integers its allowed multipliers are only $1,-1$.
