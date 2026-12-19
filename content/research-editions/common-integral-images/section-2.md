Finite words over one alphabet generate decreasing flags with normalized rank and disjoint rectangular intersection. Definitions 2.1 and 2.2 formalize the rational system, the prime marks L_p S, their first-band reductions and the common local comparison axioms.

2.1 Rank, paths and cuts

All logarithms are natural unless a base is printed. We use $v_p(p)=1$; a unit of local length is one residue layer. $H_2(u)=-u\log u-(1-u)\log(1-u)$, with $0\log0=0$. For a module over a ring, select submodules in every finite arity, including arity zero, closed under sum, meet, external sum and scalar matrix image and inverse image. The directed length $r(B,C)$ vanishes exactly for $B\subset C$ (inclusions allow equality); it equals $r(B,B\cap C)$, adds on chains, and satisfies

$r(tB+C,C)=r(B,t^{-1}C).$

Take monotone limits of bounded total variation in $\partial(B,C)=r(B,C)+r(C,B)$. In the field case put $\mu B=r(B,0)$, $\mu\top_1=1$. Apply the identity to the addition map to get $\mu(B+C)+\mu(B\cap C)=\mu B+\mu C$; applied to $t$ it gives rank-nullity. Applying it to $tB,tC$ and using $C\subseteq t^{-1}tC$ gives contraction.

Take infinitely many independent uniform coordinates of every finite size $d\ge2$. Renamings are permutations of words on finite blocks, extended by identity outside. For a block $I$, $E_I$ is agreement on $I$. A path is an increasing finite-step family of equivalence relations, left continuous, from equality to the universal relation. Write $x_I=x\vee E_I$, with equivalence closure for join. A supported path equals $x_I\wedge E_{I^c}$ through time zero, and $x_I$ afterwards. The neutral path is equality through zero and universal afterwards. The path $e_I$ inserts $E_I$ on $(0,1]$. For disjoint supports use join through zero and meet afterwards for $x\dotplus y$; scale time by $x(t/\xi)$, $\xi>0$. The lift by $u$ replaces $x_I(t)$ by $x_I(t-u)$ in the support prescription. This convention matters even for a one-atom flag.

Definition 2.1 (Rational system)

Use a normalized rational measured system with equivariant exhaustive, separated flags $F_x(a)=\bigcap_{b<a}F_x(b)$. Each pair of cuts has intersection mass equal to the closed upper rectangle probability of a centred Gaussian pair (possibly singular). For paths on a common partition chain the covariance is $\int h_x(v)h_y(v)\,dv$, where

$h_x(v)=\sup\{t:\Ent(x_I(t))\ge v\},\qquad 0<v\le\log|\Omega_I|.$

Here entropy is that of the class of a uniform word. In particular a neutral score has mass one at zero and $F_0(0)=\top$. Disjoint addition is convolution of flags:

$(Y\boxtimes Z)(c)=\bigcap_{s<c}\ \sum_a (Y(a)\cap Z(s-a)).$

Dilation scales scores, a nonnegative lift convolves with $uF_{e_I}$, and common lift is isometric for the squared distance $2\int_0^\infty(R_{Y,Z}+R_{Z,Y})(s)\,ds$, with $R_{Y,Z}(s)=\int r(Y(a),Z(a-s))\,da$. Normalized disjoint copies of each block of a finite list, with weights $1/\sqrt q$, preserve all the ranks of sums of columns on its cuts, using the same copies at every occurrence.

A generated space is a finite positive linear formula in steps. Introducing one variable for each intermediate value expresses it as $B(\ker A\cap\prod_iU_i)$. Conversely this expression uses only the allowed operations. Require these spaces to be dense in rank distance. On disjoint blocks $S\odot T$ is the space of rectangular arrays whose columns belong to $S$ and rows to $T$. Its rank is $\mu S\,\mu T$. This is an intersection of inverse images in one carrier. External sum adds ranks; the ordinary tensor product of finite coefficient arrays used in the construction multiplies coefficients.

2.2 Marking an integral input

Definition 2.2 (Place and comparison)

At $p$ take the full comparison domain of [2, Defs. 2.12, 2.14, 2.16(ii)], with unary origin $o_p$, selected submodules and relative lengths. A real length-preserving translation $\tau_s$ commutes with the comparison operations; $\tau_sD\subseteq D$ for $s\ge0$ and $aD=\tau_{v_p(a)}D$ for nonzero integers $a$. Write $o^m(s)=\tau_s o_p^m$; its colength for $s\ge0$ is $ms$. Full spaces have finite symmetric distance from the origin, with $\val_p D=r_p(D,o_p^m)-r_p(o_p^m,D)$. Recover relative lengths as the supremum on integer truncations $D+o^m(k)$; compatible truncations have a realization. Both tails $r_p(D,o^m(-a)),r_p(o^m(a),D)$ tend to zero for full $D$. Fullness does not require bounded elementary divisors.

Order-preserving equivariant marks $L_pS\subseteq o_p^m$ commute with external sums and with $S\cap t^{-1}T$ for integral $t$. For every $s\ge 0$ they obey

$L_pS\cap o^m(s)=\tau_sL_pS,\quad
 \ell_p(L_pS/\tau_sL_pS)=s\mu S\quad(s\ge 0),\qquad
 tL_pS\subseteq L_p(tS).$

For finite flags use $j_p(Y)=\sum_a\tau_{-a}L_pY(a)$; extend in the metric whose squared distance is $2\int_0^\infty(r_p(B,\tau_{-s}D)+r_p(D,\tau_{-s}B))\,ds$.

Reduction first takes images in $o_p/p o_p$. Extend to a finite residue field by multiplication matrices on an integral number of copies, divide rank by its degree, then take union and completion in $\overline{\F}_p$. The comparison sends the literal reduced image into the reduction of $tS$; simultaneous Frobenius on coefficient matrices preserves ranks by change of basis on the field copies. No fractional scalar acting on individual integral elements is required.

Isomorphisms of named systems are isometries in all arities commuting with formula evaluation, closures, marks, reductions and the indicated renaming of labels. The arithmetic inequalities, clean sums on pairs of generating marks, finite total losses and copying in integral windows are properties of the construction. A chosen global tensor functional and its entire tower of local laws are additional data.
