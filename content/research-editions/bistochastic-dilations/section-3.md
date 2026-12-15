A finite horizon lets the device spend unused states as time passes. The construction gives an exact worst-case budget for that reserve.
 Let $D_h^\Hist$ and $D_h^\Pow$ denote the least total sizes for histories and powers through time $h$, allowing arbitrary block preparations. Write $m_h^\Hist,m_h^\Pow$ for the corresponding least environment sizes in the product model. We allow $h=0$.
Theorem 3.1 (Finite-horizon construction)
 Compute integer columns by coordinatewise rounding,
$c(0)=\one,\qquad c(t+1)=\max\{\one,\lceil T c(t)\rceil\}.$(3.1)
There is a pure history realization with $d_i=c_i(h)$. In particular,
$D_h^\Pow\le D_h^\Hist\le n+(n-1)h,\qquad
 m_h^\Pow\le m_h^\Hist\le 1+(n-1)h .$
All four worst-case bounds are sharp. At one step every realization has $d_i\ge c_i(1)$, so both total minima are $\sum_i c_i(1)$ and both product minima are $\lceil\max_i\sum_j T_{ij}\rceil$.

Proof
The recursion is monotone from $\one$. In each block number the states from $1$ to $c_i(h)$, and call the first $c_i(t)$ states available at depth $t$. Start at the first state. At stage $t<h$, assign the as yet unassigned columns available at depth $t$. Each column in $B_j$ must send mass $T_{ij}$ to states of $B_i$ available at depth $t+1$. Keep all former assignments. The total demand in block $i$, including earlier columns, is $(Tc(t))_i\le c_i(t+1)$. Thus each new demand can be split among the remaining unit row capacities in that block. After stage $h-1$ the total row deficit equals the number of unassigned columns. Fill those columns arbitrarily to unit sum using the deficits. By induction every reachable state at time $t<h$ has the prescribed next block law. This proves equality of histories, even conditionally on the hidden state at each step before the horizon.
The slack $c_i(t+1)-(Tc(t))_i$ lies in $[0,1]$ and is strictly below one on each nonzero row. Its sum is the integer increase in total size, hence at most $n-1$. The maximum size of a block is bounded by the total minus $n-1$. Padding gives the product bound.
For the one-step lower bound, $Y\one\le\one$ by disjoint supports. Consequently $T\one=XSY\one\le X\one$, and each block is nonempty. Sharpness for every $h$ follows from the reset in Theorem 3.2 below.

The largest row sum also appears in the classical zero-error work bound in [10, (3)] at full input support. Here the resource is the integer size of an environment. A stronger local requirement makes (3.1) optimal at every horizon. If each hidden state reachable at some time through $h-1$ must itself give the next law of its current block, the cumulative numbers $a_i(t)$ of reached states through $t$ satisfy $a(0)\ge\one$ and $a(t+1)\ge Ta(t)$ by row capacity. Thus $a(t)\ge c(t)$. Ordinary history agreement only constrains averages over conditional distributions.
Theorem 3.2 (Deterministic maps)
 Let $T e_i=e_{f(i)}$, let $A=I\setminus f(I)$ and let $\one_A$ be its indicator. Even for powers the coordinatewise minimum is
$d_i=c_i(h),\qquad c(h)=T^h\one+\sum_{j=0}^{h-1}T^j\one_A .$(3.2)
The least total size is $n+h|A|$ and the least product environment size is $\max_i c_i(h)$. Both are attained by permutations.

Proof
For a map, (3.1) reads $c(t+1)=Tc(t)+\one_A$. Its construction can assign whole units, giving a permutation. For necessity choose one representative in each $\supp y_i$. From it all visible symbols through $h$ are prescribed with probability one, since each prescribed marginal is a point mass and preparations are nonnegative.
Start the hidden chain in its uniform invariant law. Count a visit to any representative at time zero, or to a representative of $A$ at one of times $1,\ldots,h$. All these events, indexed by time and representative, are disjoint up to null sets. Following any counted visit the visible trajectory stays in $f(I)$ for the remaining positive lags. Each event has probability $1/D$ and forces a definite final symbol. Grouping by that symbol and multiplying by $D$ gives $d_i\ge c_i(h)$ from (3.2). Summation proves the total. For a constant map the receiving block has size $1+h(n-1)$ and every other block has size one.

Proposition 3.3 (A closed set with incoming mass)
 Suppose the visible subset $J$ is closed under $T$. Write $F_J=\sum_{i\notin J}\sum_{j\in J}T_{ji}$. For histories through $h$,
$\sum_{j\in J}d_j\ \ge\ |J|+h\lceil F_J\rceil .$

Proof
Put $B_J=\bigcup_{j\in J}B_j$. In the directed graph of $S$, draw $z\to w$ when $S_{wz}>0$. For $z\in B_J$ let $\tau(z)$ be the length of a shortest path from $z$ out of $B_J$, or $\infty$ if none exists. Since $J$ is closed, a path leaving within $h$ steps from $\supp y_j$, $j\in J$, would give a forbidden history of positive probability. Choose one representative in each such support. They are distinct and all satisfy $\tau>h$.
For $h\ge1$, mass entering $B_J$ at step one from the outside preparations lands at $\tau\ge h$, since an exit within the remaining $h-1$ steps would again contradict closure. As $\sum_{i\notin J}y_i\le\one$, the total incoming flow in $S$ from outside $B_J$ to each set $\{z\in B_J:\tau(z)\ge t\}$, $1\le t\le h$, is at least $F_J$. Bistochasticity balances flow across every cut. A step cannot leave the infinite-distance set or decrease a finite distance by more than one. Hence only the layer $\tau=t$ can send flow out of this set. Each state sends at most one unit. The $h$ layers therefore contain at least $\lceil F_J\rceil$ states each, disjoint from one another and from the $|J|$ representatives.
