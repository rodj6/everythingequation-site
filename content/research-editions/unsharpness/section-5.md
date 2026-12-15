Follow one detector as noise increases. The nearest monotone descriptions show precisely how much of its original score must be lost to remove the reversal.
 Fix $d,n$ and either $U$. Call a function $F$ monotone here if $F(A^\lambda)\ge F(A)$ for every $A,\lambda$. This requirement compares measurements along the specified white-noise paths only. A user who can deliberately add noise before optimizing the instrument can achieve the failure probability $U_-(A)=\min_{0\le t\le1}U(A^t)$.
Proposition 5.1
 The greatest monotone minorant and least monotone majorant of $U$ are respectively
$\begin{aligned}U_-(A)&= U(A)-
 \begin{cases}
 (b-2g)^2/[4(b-g)] & 2g<b,\\
 0 & 2g\ge b ,
 \end{cases}\\
 U_+(A)&=\max\{U(A),U(C)\},
 \quad s=1-n\min_i\lambda_{\min}(A_i),\quad
 C_i=\frac{A_i-(1-s)I/n}{s}.\end{aligned}$(5.1)
(5.2)
For $s=0$ use $U_+=U$. Both bounds are continuous and have the same zero set as $U$. The midpoint is a best monotone approximation in the uniform norm with error $\frac12\max_{A,\lambda}V_\lambda(U,A)$.

Proof
The identity $(A^t)^r=A^{tr}$ makes the downstream minimum monotone and bounds any monotone minorant by it. The vertex in Lemma 2.1 gives (5.1). The corresponding upstream maximum is the least monotone majorant. For $s>0$, the POVM $C$ has a singular effect and $A=C^s$. Every upstream measurement is $C^t$ for $s\le t\le1$ by positivity. Its score is maximal at one of the endpoints by the derivative test of Lemma 2.1. The uniform measurement has the largest possible score, which proves the formula there and continuity of $U_+$ there by squeezing. Continuity elsewhere follows from the formulas or compact minimization. For $n>1$ any positive noise makes all norms strictly less than one, so a zero can occur only at a noiseless endpoint. The case $n=1$ is immediate.
Let $V_*$ be the maximum reversal. At every $A$ the two extremizing measurements for the bounds are comparable along a noise path, so $U_+-U_-\le V_*$. Their midpoint has error at most $V_*/2$. On a pair attaining $V_*$ any monotone function makes errors whose absolute values sum to at least $V_*$.

For the opening detector (Figure 1) the lower approximation replaces the portion of the score between visibility $3/4$ and $1$ by the constant $21/32$. It leaves every lower visibility unchanged. These approximations preserve the limitation concerning zero scores discussed in Appendix B.

Figure 1. Optimal repeat failure for the four-light detector. Read from right to left as noise increases. The score falls by $1/96$ before rising. The dashed segment replaces the falling part in the monotone minorant.
