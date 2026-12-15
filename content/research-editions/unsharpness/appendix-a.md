The thresholds require an exclusion as well as a construction. The estimates below rule out all smaller counts in the averaged problem.
 We complete the proof of Theorem 4.2. By (4.1) we must show that $G$ in (4.3) is nonnegative. We can check only the largest count below each proposed threshold, since appending scaled identities preserves $G$. Dimension at most nine was settled in Theorem 4.1. For $n\le3$ the margin for the average is at least the worst-input margin, so Theorem 3.1 applies. This also settles all remaining lower bounds for $d\ge17$.
A.1 Two scalar bounds
Call an index low if $u_i<1/2$, high otherwise. Each high term is at least $2(u_i-1)^2$. We may assume the number $k$ of low indices satisfies $1\le k<n$. Denote their mean by $z$ and let $c=k/(n-k)$. The high terms together contribute at least $2kc(1-z)^2$ by the sum constraint. On low indices $f$ decreases in $v$, so $v\le du$ and convexity give
$G/k\ \ge\ 2dz^2-(d+3)z+2+2c(1-z)^2 .$
The discriminant is $(d-1)(d-9-8c)$. For $k\ge d$ the only cases still needed have $(d,n)=(10,90),(11,55),(12,27)$. In each case $c\ge d/(n-d)$ makes the discriminant nonpositive. Alternatively, $v\le n$ gives
$G/k\ \ge\ 2-n+(2n-3)z+2c(1-z)^2 .$
For $n=4$ and $k\ge2$ this is at least $z+2z^2$.
A.2 A projection constraint for fewer low indices than dimensions
For each low index choose one unit top eigenvector of $H_i$. Choose a rank $d-k$ projection $P_0$ orthogonal to all these vectors, whether or not they are independent. Write
$w_i=\frac{\tr(P_0H_i)}{d-k}-u_i,\qquad
 \sum_i w_i=0,\qquad
 \mu=\frac k{d-k},\qquad J=\frac{k-1}{d-k+1}.$
Every index satisfies $-u\le w\le\min(v-u,\mu u)$, by positivity and the trace and norm bounds. For a low index the trace in $I-P_0$ includes a full top eigenvalue, hence
$v\le ku-(d-k)w,\qquad -u\le w\le Ju .$(A.1)
The last upper bound follows by combining the first with $v\ge u+w$.
For parameters $y,\beta$ with $\beta\ge0$, put
$\phi(u,v,w)=2(u-y)^2+(2u-1)(v-u)-\beta w,\qquad
 G=\sum_i \phi(u_i,v_i,w_i)-2n(y-1)^2.$
Charge $2n(y-1)^2/k$ to each low term. We give three scalar certificates sufficient for $G\ge0$.
On high indices, when $w\le0$ the shifted term is nonnegative. For $w\ge0$ use $v-u\ge w$ and minimize the resulting affine function on $[0,\mu u]$. The left endpoint gives a square, so it is enough to check
$2(1+\mu)u^2-[4y+\mu(1+\beta)]u+2y^2\ge0\qquad (u\ge1/2).$(A.2)
On low indices use the upper bound on $v$ in (A.1). The resulting expression is again affine in $w$. With $C=2y^2-2n(y-1)^2/k$, the two endpoints $-u,Ju$ give the sufficient conditions
$\begin{aligned}2du^2-[4y+d-1-\beta]u+C&\ge0 && (u\le1/2),\\
 2(1+J)u^2-[4y+J(1+\beta)]u+C&\ge0 && (u\le1/2).\end{aligned}$(A.3)
(A.4)
We check the full half-lines although only nonnegative $u$ occur.

Table 2. Exact parameters for (A.2)–(A.4). Terminating decimals denote rationals.

$d$ | 
$n$ | 
$k$ | 
$y$ | 
$\beta$ | 

10 | 
90 | 
1–9 | 
1.04 | 
$1/k$ | 

11 | 
55 | 
1–4 | 
1.03 | 
0.80 | 

11 | 
55 | 
5–10 | 
1.12 | 
$0.12(11-k)$ | 

12 | 
27 | 
1 | 
1.033 | 
1.02 | 

12 | 
27 | 
2–6 | 
1.09 | 
$0.10(12-k)$ | 

12 | 
27 | 
7–11 | 
1.15 | 
$0.10(12-k)$ | 

13 | 
9 | 
1–8 | 
1.10 | 
$1.22-0.07k$ | 

14 | 
5 | 
1–4 | 
1.20 | 
1.16 | 

15 | 
4 | 
1–3 | 
1.25 | 
1.30 | 

For clarity, the entire finite check can be reproduced with the following rule. For each integer $k$ in Table 2 and each quadratic $Au^2-Bu+C_0$ above, record $4AC_0-B^2$ if $B/(2A)$ belongs to the indicated half-line, and $A-2B+4C_0$ otherwise. These are positive multiples of the minima. The smallest recorded values for each dimension, in order from 10 to 15, are
$\frac{1244}{50625},\quad\frac{5092}{30625},\quad
 \frac{1581}{1890625},\quad\frac{263}{57600},\quad
 \frac{15804}{105625},\quad\frac{2271}{19600}.$
This covers $3(9+10+11+8+4+3)=135$ rational tests. The supplement also evaluates them by exact substitution.
A.3 Four outcomes in dimension sixteen
Only $k=1$ remains. Set
$y=5/\sqrt{15},\qquad \beta=20/(4+\sqrt{15})-1 .$
The left side of (A.2) becomes $(32/15)(u-5/4)^2$. For the unique low term, $w=(u-v)/15$ since $I-P_0$ is the chosen eigenline. If $u\ge2/5$, the original low term is at least $f(u,4)=5u-2\ge0$, so we are done without shifting. Otherwise $2u-1+\beta/15<0$. Use $v\le\min(16u,4)$ to get
$\phi\ \ge\ 2(u-y)^2+
 (2u-1+\beta/15)\big(\min(16u,4)-u\big).$
The two pieces are convex and meet at $u=1/4$ with slopes $1-4y+\beta<0$ on the left and $9-4y-\beta/15>0$ on the right. The value there is $8(y-1)^2$, exactly the required charge. This completes the converse. $\square$
