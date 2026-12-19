For rank at least three, every one-row preparation is blind to the integer parameter. Two rows recover the full local type from one table, with six slots optimal under total unimodularity and five slots optimal when an integral minor of size two is allowed.

4.1 What the experiment may use

Fix $d$. The unknown input is an ordered pairwise saturated triple in $H=\ZZ^d$. A preparation is a list of integral directions in $\ZZ^r$, each carrying one of the five labels $U,V,W,H,0$. It is chosen before the triple is given. Its direction matrix is totally unimodular (TU) if every square minor is $0,1$ or $-1$. A slot $(v,U)$, for example, inserts the same element of $U$ into all rows, multiplied by the respective entries of $v$. The expanded presentation is required to have rank $rd$ on every allowed triple, including the all-zero triple.

The experiment returns the indexed size-$2d$ table of Theorem 2.5. The numbers of rows and slots describe the preparation. There can be many count vectors and many minors at one count. We do not count the entire output as one scalar.

By homogeneous linear observations we mean the following numerical data, with the formulas used to obtain them retained. One may take finite products of the labelled modules, impose homogeneous integral scalar matrix equations on the copies of $H$, introduce auxiliary variables and project. Sums, intersections, images and inverse images are allowed. In rational spaces one may clear denominators, take spans and return to their saturated lattices. At $p$ one may use local modules, the floors $p^kH_p$ and reduction at any integer depth, including solving the equations after reduction. The outputs are dimensions over $\QQ$ and local lengths of finite-length subquotients so formed. Matrices act on the copy coordinates. There is no distinguished nonzero vector, endomorphism of the internal coordinates, or Euclidean metric on $H$.

Put $e=(1,0)^{\mathsf T}$, $f=(0,1)^{\mathsf T}$. The two lists are

$\begin{aligned}
 \mathcal D_6&=\big((e,U),(f,V),(e+f,W),(f,U),(e,H),(f,H)\big),\\
 \mathcal D_5&=\big((e,U),(f,V),(e+f,W),(e+2f,H),(f,H)\big).
 \end{aligned}$(4.1)

The first is TU by its entries and two-row minors. The last two slots of each provide unimodular defaults. In the second list the minor on $e,e+2f$ is $2$.

[Figure: Side-by-side schematic of the six-slot totally unimodular preparation D_6 and the five-slot general preparation D_5. A teal frame encloses the first three slots (U, V, W) performing the kernel test; a dashed coral frame marks the penultimate H-slot whose contraction yields quotient multipliers 0, 1, 1, 1, -, 1 for D_6 and -2, 1, -1, -, 1 for D_5.]

Figure 2. The solid frame gives the kernel test in both designs. Taking all $d$ columns in the dashed slot contracts it. The bottom line gives the remaining scalar multipliers in the quotient.

Theorem 4.1 (Two-row reconstruction)

For two pairwise saturated triples of rank $d\ge1$ the following conditions are equivalent.

(1) For every prime $p$ there is an ambient $\ZZ_p$-isomorphism taking the three labels to their respective counterparts.

(2) All homogeneous linear observations agree.

(3) The rational dimensions of Lemma 3.1 agree and both profiles (3.4) agree at every prime and depth.

(4) The indexed size-$2d$, allowance-one tables of $\mathcal D_6$ agree.

(5) The same tables of $\mathcal D_5$ agree.

Proof

An ambient local isomorphism acts simultaneously on every copy of $H_p$, so intertwines the indicated scalar matrices, existential projections and floor operations. It also transports the saturated lattice of a rational expression. Indeed scalar extension to $\QQ_p$ commutes with the rational operations, and the integral mark is the intersection with the ambient lattice, as follows by completing a basis of the saturated subgroup. Finite lengths are preserved and the ranks after extension agree with rational ranks. Thus (1) implies (2). The measurements in (3) are among those in (2), and Theorem 3.2 gives (3) implies (1).

For any fixed list, a local isomorphism acts by a common invertible row change on the expansion, and changes bases inside slots by invertible matrices over $\ZZ_p$. Expanding determinants in both directions gives the same feasible counts and local ideals, hence the same positive $D(y)$ over all primes. This proves (4) and (5) from (1).

We show that either table yields (3). Decode all grouped divisors first. By (2.8), the first three slots give ranks and the clipped defects of (3.8). Its rational kernel gives the dimension of the triple meet, and its clipped defects divided by $d$ give $\alpha(k)$.

For the remaining data require count $d$ on the penultimate slot, of direction $w$. In a basis of the two-row lattice starting with $w$, expand along these $d$ columns. This computes exactly the one-row determinants for the remaining slots projected by a primitive linear form with kernel $\ZZ w$. The sets of choices of the remaining columns correspond in both directions. For $\mathcal D_6$ use $(x,y)\mapsto y$ and require zero on slot one. This gives the one-row table of divisors for $V,W,U,H$. For $\mathcal D_5$ use $(x,y)\mapsto y-2x$. The four projected multipliers are $-2,1,-1,1$. At a count using $a_1$ columns of the first slot divide the positive divisor by $2^{a_1}$. This is exact because every determinant in the group has that same scalar factor in absolute value. In particular at $2$ subtract $a_1$ from the decoded valuation. Dividing a rounded measurement instead would not implement this contraction.

In both cases we have the one-row grouped divisors on the three labels with a full default. All subset ranks now follow from Lemma 2.3, giving individual dimensions, pair intersections by subtraction, and the triple sum. Applying (2.8) to that sum gives $\zeta(k)$. No step requires that a particular label be nonzero or proper.

4.2 Sharpness among fixed lists

For a positive integer $m$, write $L(m)$ for the three lines generated by $e_1,e_2,e_1+e_2+m e_3$ in $\ZZ^3$, and $P(m)$ for the three planes with these normals. These triples are pairwise saturated by unit minors. Compare $m=1$ and $m=p$. For the lines the profile $\zeta(1)$ at $p$ changes by $1/3$, and for the planes $\alpha(1)$ changes by $1/3$.

Lemma 4.2 (A test by reduction)

Suppose the rank of every subset of slots in an integral presentation is unchanged on reduction modulo any prime. Then every feasible grouped divisor is one. Two such presentations with equal rational subset ranks have identical tables at all sizes and allowances.

Proof

Lemma 2.3 gives the same feasible counts over every residue field. At each such count some determinant is nonzero modulo the prime, so that prime does not divide the gcd. The last assertion follows from (2.2) and (2.3).

Theorem 4.3 (Sharp slot bounds)

Fix $d\ge3$. Even the collection of all one-row preparations of the prescribed kind cannot determine the local type. In two rows a single fixed list spanning for every input and distinguishing all local types needs at least six slots if TU, and at least five in general. Both bounds are attained. The lower bounds hold even if the observer is given all the grouped divisors and their support.

Proof

We give the proof in rank three. For larger $d$ add the same rank-$(d-3)$ summand to the ambient module with all three labels zero there. Its contribution to any subset rank is the dimension of the span of the full directions in that subset times $d-3$. In the comparisons below that dimension is unchanged over residue fields. The profile differences persist, scaled by $3/d$.

In one row delete zero directions and factor out the nonzero scalar multipliers. At fixed counts these contribute the known product of their absolute values to the corresponding powers. Compare the two plane triples $P(1),P(p)$. Every single plane has dimension two and any two different plane labels fill the three-dimensional summand over every field in question. Full and empty slots add nothing variable. Lemma 4.2 therefore gives agreement for every such list, even with repeated labels.

In two rows at least two full slots are needed on the all-zero triple. Each input label must occur in a nonzero direction, since otherwise changing that label alone from zero to full is invisible. This proves the bound of five. In the TU case it remains to rule out one occurrence of each input label. We may even permit extra full slots. Up to sign there are at most three nonzero direction classes. Choose two independent columns as basis. The other coordinates are $0,\pm1$ by the minors condition, and the two different diagonal classes cannot both occur since their determinant has absolute value two. Distinct classes stay distinct in every residue field.

If two input directions coincide up to sign, use $P(1),P(p)$. A subset using at most two distinct input labels has constant rank over the fields in question. Indeed two subspaces split simultaneously into common, separate and outside coordinates, and on each coordinate only the scalar directions matter. A subset using all three labels already contains the entire three-dimensional summand along the repeated direction. After quotienting by that direction the remaining rank on this summand is that of a single plane, the whole space or zero. The ranks are again constant.

If all three input directions are distinct, use $L(1),L(p)$. Without full slots the three directed vectors are independent even modulo $p$. In a basis of the first two directions the third direction has two nonzero components. For a relation with nonzero third coefficient its internal line would have to agree with both of the first two, which are distinct. With full slots in just one direction class, one of the three possible labels disappears in the quotient and the other two lines are independent when present. Two full classes span the target. In every case the subset ranks agree and are preserved by reduction. Lemma 4.2 finishes the lower bound. Theorem 4.1 supplies the attaining lists.

The restriction on available labels is essential. For example, declaring the pair intersections to be additional inputs would allow operations during preparation that the lower bound does not count. No optimality is asserted here for the number of individual table entries or for adaptive schemes.

Example 4.4 (Erasure at the smaller size)

Take $d=3$ and $P(m)$ in $\mathcal D_6$. At count $y=(2,2,2,0,0,0)$ the divisor is $m$. In fact quotienting the two rows by the first and second planes leaves the map on the third plane given by its first two coordinates. Its image is exactly $\{(x,y):x+y\equiv0\bmod m\}$, of index $m$. All other feasible divisors are one. To see this, a subset containing a full slot reduces after projection to a one-row problem. Slots two and four together also fill one row. Otherwise at most two distinct labels occur unless the subset consists precisely of the first three slots. Thus the only subset rank which can drop modulo a prime is that of the first three, from six to five for primes dividing $m$. By Lemma 2.3 only the indicated count is then excluded. A unit neighbour is obtained by using one column of the third plane with first two coordinates $(1,-1)$ and one full default column with projection $(1,0)$. Consequently $K=A$ at $y$.

For $m=1,p$ every present size-three entry at allowance one is therefore one by (2.4), whereas the size-six entries at $y$ are $1,p$. For $m=12$, the same entry has $G_2(y)=12,\ G_3(y)=144$. The six-slot list is fixed in all three experiments. This failure of size $d$ occurs within the class of pairwise saturated inputs.
