For the least favourable input the extremal problem reduces to a choice of an integer. That reduction both gives the sharp reversal and identifies the measurements that attain it.
Theorem 3.1
 For $n\ge2$, $d\ge1$ and $0\le\lambda\le1$ set
$B_k=(1-\lambda)\frac{k\big((n-k-1)\lambda-1\big)}{n(n-k)},
 \qquad
 B=\max_{0\le k\le\min(d-1,n-2)}B_k$(3.1)
with integer $k$. Then $\max_A V_\lambda(\E,A)=B$. If $B>0$, equality holds precisely when, for a maximizing $k$, one can order the effects so that

(1) the first $k$ have norm one and a nonzero common kernel,

(2) the remaining $m=n-k$ have norm $1/m$.

One extremizer consists of $k$ mutually orthogonal rank-one projections and $m$ copies of the complementary projection divided by $m$.

Proof
The endpoint $\lambda=1$ is immediate. Let $\psi$ be a unit bottom eigenvector of $X$. Put $p_i=\langle\psi,A_i\psi\rangle$ in increasing order, $r_i=q_i-p_i$, and $a=\lambda/[n(1+\lambda)]$. By (2.3),
$\frac{V_\lambda(\E,A)}{1-\lambda^2}
 =\frac1n-\sum_i p_i^2+\sum_i(a-p_i)r_i.$(3.2)
We have $0\le r_i\le1$ and $\sum_i r_i=R\le d-1$. The last sum is at most $\sum_{i\le k}(a-p_i)$ for $k=\min(d-1,\#\{i:p_i<a\})$. Indeed, assigning a unit to each largest positive coefficient up to the budget maximizes the relaxed linear objective.
Write $m=n-k$ and $t=\sum_{i\le k}p_i$. For $m\ge2$ the vector $p^*=(0,\ldots,0,1/m,\ldots,1/m)$ with $k$ leading zeros satisfies
$\sum_i p_i^2+t
 =\frac1m+\norm{p-p^*}_2^2+(1-2/m)t\ \ge\ \frac1m .$(3.3)
Substitution gives $B_k$. The only remaining possibility is $m=1$, since $a<1/n$. In that case $\sum p_i^2+t\ge t^2/(n-1)+(1-t)^2+t\ge1-(n-1)/(4n)$. This exceeds $1/n+(n-1)a$, so the reversal is negative.
If $B>0$, then $k\ge1$ and $m\ge3$ for any maximizing index. Equality requires $p=p^*$, making the coefficients in (3.2) strictly positive on the first group and strictly negative on the rest. Thus $r_i=1$ on the first group and $0$ elsewhere. Positivity puts $\psi$ in the stated kernel. Conversely, under the two conditions
$X=I/m+(1-1/m)\sum_{i\le k}A_i,\qquad R=k ,$
which gives $B_k$. The projection construction realizes this value. When $B=0$, the uniform POVM attains zero.

In particular, a reversal at fixed visibility is possible exactly when $d\ge2$, $n\ge4$ and $1/(n-2)<\lambda<1$. The case $n=1$ is constant. For qubits the only positive candidate is $k=1$. Maximizing over visibility as well gives for $n\ge4$
$\max_{\substack{A,\lambda\\d=2}}V_\lambda(\E,A)=
 \frac{(n-3)^2}{4n(n-1)(n-2)},\qquad
 \lambda_*=\frac{n-1}{2(n-2)} .$
For four outcomes in any dimension at least two the maximum is $1/96$ at $\lambda=3/4$. In dimension two the maximizing measurement is unique up to relabeling and a unitary. In fact for $k=d-1$ the unit eigenvectors of the first $k$ effects are mutually orthogonal and all other effects vanish on each such vector. The remaining line must carry probability $1/m$ on each of the last $m$ labels.
3.1 Stability of the maximizing structure
The nonnegative remainders in the proof control the entire POVM up to the freedom on a residual subspace. Distance between ordered POVMs means the maximum of the operator norm distances of their effects. Permutations are allowed in taking distance to a family.
Proposition 3.2
 Fix $n,\lambda$ for which a positive reversal is possible. Whenever $B>0$, the distance of $A$ to the maximizing family is at most $C_{n,\lambda}\sqrt{B-V_\lambda(\E,A)}$ with a constant independent of $d$. No larger exponent works.

Proof
Write $\Delta=(B-V_\lambda)/(1-\lambda^2)$. It suffices to treat small $\Delta$, since distances are at most one. For fixed $n,\lambda$ there are only finitely many candidate values and possible positive maxima as $d$ varies. Hence, for sufficiently small $\Delta$, the index from the proof is maximizing and $m\ge3$. By (3.2)–(3.3),
$\Delta=\norm{p-p^*}_2^2+(1-2/m)t+
 \sum_{i\le k}(a-p_i)(1-r_i)+\sum_{i>k}(p_i-a)r_i .$
The last two sums together are the nonnegative linear optimization slack. Thus $t\le3\Delta$ and $\norm{p-p^*}_2\le\sqrt\Delta$. For small enough $\Delta$ all coefficients $a-p_i$ on the first group and $p_i-a$ on the last are at least $a/2$. Consequently $\sum_{i\le k}(1-r_i)+\sum_{i>k}r_i\le 2\Delta/a$.
Let $P$ project onto $\psi$, and let $Y$ have columns $\sqrt{q_i}v_i$ for $i\le k$, where $v_i$ are unit top eigenvectors. Then $YY^*\le\sum_{i\le k}A_i\le I$. For $W=(I-P)Y$, we have $W^*W\le I$ and
$\tr(I-W^*W)=\sum_{i\le k}(1-q_i)+\tr(PYY^*)\le 2\Delta/a+t.$
In the polar factorization $W=J_0(W^*W)^{1/2}$ the columns $u_i$ of $J_0$ are therefore orthonormal for small $\Delta$ and perpendicular to $\psi$. Since $\langle u_i,A_i u_i\rangle\ge
|[(W^*W)^{1/2}]_{ii}|^2$, the sum of their deficits from one is $O(\Delta)$, using $1-z^2\le 2(1-z)$ on $[0,1]$ and $(W^*W)^{1/2}\ge W^*W$.
On $\mathcal S=\operatorname{span}\{u_1,\ldots,u_k,\psi\}$ take the projection construction of Theorem 3.1. Its effects differ from $A_j$ on each $u_i$ by $O(\sqrt\Delta)$ in vector norm, since $A_j^2\le A_j$, $(I-A_j)^2\le I-A_j$ and the effects sum to $I$. On $\psi$ use $\norm{A_j\psi}^2\le p_j$ for $j\le k$, and for $j>k$ use $\norm{(q_jI-A_j)\psi}^2\le r_j$ and $|q_j-1/m|\le\sqrt\Delta+2\Delta/a$. Thus replacing the effects on $\mathcal S$ and deleting off-diagonal blocks costs $O(\sqrt\Delta)$, since $\dim\mathcal S\le n$. The compressed POVM on $\mathcal S^\perp$ has its last $m$ norms at most $1/m+e$ with $e=\sqrt\Delta+2\Delta/a$. Mix it with the deterministic first outcome in proportion $me/(1+me)$ to enforce the cap $1/m$. The resulting direct sum is maximizing.
Finally change two weights of the equally split projection by $+\eta,-\eta$. For small $\eta>0$, $R$ is fixed, $x$ rises by $2\eta^2$ and a norm rises to $1/m+\eta$. The distance is at least $\eta$ by the norm profiles in the theorem, since the other possible maximizing indices have separated profiles. This proves sharpness.
