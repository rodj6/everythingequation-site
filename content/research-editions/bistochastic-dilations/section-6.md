The worst case leaves room for substantial savings on particular chains. Partial erasure gives a family in which the dependence on the individual transitions can be calculated.

Corollary 6.1 (Saturation and the two-state formula)
 For arbitrary $T$,
$\min(K,n+h)\le D_h^\Hist\le
 \min\{K,n+(n-1)h\}.$(6.1)
If $K$ is finite, the total minimum is $K$ from $h=K-n$ onward. For two symbols it is $\min(K,2+h)$ at every horizon. The same bounds hold for the minimum total size for powers with pure preparation.

Proof
If $D<n+h$, then $h\ge D-n+1$ and Theorem 2.1 propagates the required agreement to all times. Theorem 4.1 then implies $D\ge K$. For the upper bounds use Theorems 3.1 and 4.1.

In particular the irrational two-state example of Section 4.1 has $D_h^\Hist=h+2$ while $D_h^\Pow\le20$ uniformly. One additional requirement on the kind of data being matched can change bounded size into unbounded size.
6.1 Partial erasure and the Maxwell example
In the order $(\mathrm{rh},\mathrm{rc},\mathrm{lh},\mathrm{lc})$, Schmidt's matrix [1, (88)] is
$T_M=\begin{pmatrix}
 1&0&1/2&0\\
 0&1/2&0&0\\
 0&0&1/2&0\\
 0&1/2&0&1
 \end{pmatrix}.$(6.2)
The hot and cold pairs are closed. Each contains a transient symbol $x$ and an absorbing symbol $y$, with $x$ surviving one step with probability $s=1/2$ and going to $y$ otherwise.
Theorem 6.2 (Independent partial erasures)
 For a disjoint union of $p$ such pairs, allowing a separate survival probability $0\le s<1$ in each, the history minima are $D_h^\Hist=p(h+2)$ and $m_h^\Hist=h+1$. The same total minimum holds for powers. If each $s\le1/2$, the product minimum for powers is also $h+1$. In particular,
$D_h^\Hist(T_M)=D_h^\Pow(T_M)=4+2h,\qquad
 m_h^\Hist(T_M)=m_h^\Pow(T_M)=1+h .$

Proof
The counts (3.1) in each pair are $(1,h+1)$, and Proposition 3.3 applied to $\{y\}$ gives the matching history lower bound.
For powers, fix a pair. The span of $S^t y_x,S^t y_y$ for $0\le t\le j$ is supported on its two blocks through $j=h$, since probabilities outside vanish. Its dimension starts at two. Equality at successive depths $j-1,j$ with $j\le h$ would give an invariant span on which $XS=TX$, by agreement through $j$. This forces all powers from $x$, impossible because $x$ is transient. Thus the two blocks together contain at least $h+2$ states. Sum over pairs.
For the product bound we show $d_y\ge h+1$ even with arbitrary preparations when $s\le1/2$. For $s=0$ the powers from both symbols of this pair are point masses. They force the entire history from either input, as in Theorem 3.2. The layer argument of Proposition 3.3 for $\{y\}$ then applies using only the unit inflow from $x$ and the preparation at $y$. Take $0<s\le1/2$, $h\ge1$, and let $\mu_t=S^t y_x$. For $1\le j\le t\le h$, the sum of its $j$ largest entries satisfies
$\Lambda_j(\mu_t)\le1-s^j .$(6.3)
Indeed bistochasticity makes every $\Lambda_j$ nonincreasing in time, since summing $j$ output rows uses coefficients in $[0,1]$ of total $j$. It suffices inductively to verify $j=t$, starting with $\Lambda_0=0$. If the selected entries lie in $B_y$, their mass is at most $1-s^t$. Otherwise one selected entry is at most $s^t$ and the rest sum to at most $1-s^{t-1}$. Use $2s^t\le s^{t-1}$.
Since the mass on $B_y$ at time $h$ is $1-s^h$, (6.3) requires at least $h$ occupied states there. If $d_y\le h$, every state in $\supp y_y$ lies in a hidden component contained in $B_y$. Otherwise a shortest path out would use at most $d_y$ transitions and violate the powers from $y$. Such a component is inaccessible from $B_x$ by bistochasticity. This requires another state, a contradiction.

One explicit realization uses a state $x$ and $h+1$ states $y_1,\ldots,y_{h+1}$ in each pair. Start from $x$ or $y_1$. Move from $x$ to itself or to $y_1$ with probabilities $s,1-s$. Advance deterministically along the $y$ states. From the last state send $1-s$ to $x$ and $s$ to $y_1$. This final column makes the matrix bistochastic. It is first used beyond the required horizon.
6.2 Two steps with a small environment
Even when totals agree, the required block sizes may differ. Here the model of preparation matters already at two steps.
Proposition 6.3
 For a single pair with $0<s<1$ and two transitions, histories need three environment states. Powers can be matched with two environment states exactly for $s\ge1/\sqrt2$. If one instead allows two states per block with separate preparations, the latter threshold becomes $(\sqrt5-1)/2$.

Proof
The history statement follows from Theorem 6.2. With two states in $B_y$, the argument about shortest exits shows that the preparation there is supported on components confined to $B_y$. Since positive mass must also enter from $B_x$, one state $y$ is fixed and the other, $v$, receives all incoming mass. Product preparation is therefore pure. Write $x$ for the prepared state in $B_x$, $x'$ for its companion, and $b=1-s$ locally. The column from $x$ has entries $(\alpha,s-\alpha,b)$ on $(x,x',v)$. Row $v$ on those three columns is $(b,p,s-p)$. Both $\alpha,p$ belong to $[0,s]$. The required second-step mass at $v$ satisfies
$1-s^2=\alpha b+(s-\alpha)p+b(s-p)\le\max\{s^2,2sb\}$
by evaluating the bilinear expression at the four corners of $[0,s]^2$. Since $1-s^2>2sb$, this requires $s^2\ge1/2$. Conversely take $\alpha=0$, $p=b/(2s-1)\le s$, and send $x'$ to $v,x$ with weights $p,1-p$ and $v$ to $x,x',v$ with weights $p,b,s-p$. All rows sum to one and the displayed equality holds. At $s=3/4$ this admits the forbidden history $x,y,x$ in visible symbols with probability $3/16$.
For separate preparations the largest atom after one step from the transient symbol is at most $\max(s,b)$. The single receiving atom must hold $1-s^2$ at step two. Bistochasticity cannot increase the largest entry. Since $1-s^2>1-s$, this requires $1-s^2\le s$. For sufficiency start with masses $b,s$ on $x,x'$. Send $x$ to $v$, and send $x',v$ to $x,x'$ by the two columns $(t,1-t)$ and $(1-t,t)$, where $t=(1-s^2)/s$. Keep $y$ fixed. The first two masses at $v$ are $b$ and $st$, as required.
