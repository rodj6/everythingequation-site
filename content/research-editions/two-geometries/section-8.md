## 8.1 The comparison at 2310

At $2310=2\cdot3\cdot5\cdot7\cdot11$, take the local-sign orbit of $1$. There are eight classes, out of $1156$ classes on the full residue quotient. Fix the sign at $11$ to be positive. Index the classes by the set $B$ of negative signs among $3,5,7$. In the following display the residue listed is the smaller of the two nonnegative representatives of the class, so its signs may have been reversed.

| $B$ | $\varnothing$ | $\{3\}$ | $\{5\}$ | $\{3,5\}$ | $\{7\}$ | $\{3,7\}$ | $\{5,7\}$ | $\{3,5,7\}$ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Residue | $1$ | $769$ | $461$ | $1079$ | $659$ | $881$ | $1121$ | $419$ |
| $1/K_+$ | $1$ | $3$ | $5$ | $15$ | $7$ | $21$ | $33$ | $11$ |
| $1/K_-$ | $1155$ | $385$ | $231$ | $77$ | $165$ | $55$ | $35$ | $105$ |

These are comparisons with the identity. For the pair $B,C$, read the column $B\triangle C$. In the penultimate column the two competing products are $5\cdot 7=35$ and $3\cdot 11=33$. Taking the smaller product is essential even though we have fixed the sign at $11$.

Write $q_B$ for the entry of the $1/K_+$ row. Use prime labels for the even sets $T$. For $T\ne\varnothing$, the two eigenvalues are

$$
\lambda_T(D)=-\frac12\sum_B(-1)^{|T\cap B|}\log^2 q_B,\qquad\lambda_T(d)=\sum_B\frac{(-1)^{|T\cap B|}}{q_B}.\tag{8.1}
$$

Indeed $G_d=JK_+J$, so on these characters the chord eigenvalue is just the kernel eigenvalue. The constant eigenvalue of the kernel is $2208/1155$ and becomes zero upon centring.

For example the all-four character gives the chord numerator $1155-385-231+77-165+55+35-105=436$. For $D$, $11\cdot3<7\cdot5$ puts us in Proposition 4.2(ii). The only doubtful pair is $\{5,7\}$. Its value is positive since $\log^2 5+\log^2 7>\log^2 11$ and $5\cdot7>11$. Theorem 4.1 gives the remaining sign directly, as $\lambda_{\{3,5,7,11\}}=-\log(1155)\log 3<0$. Thus the signatures are $\mathbf{(6,1)}$ and $\mathbf{(7,0)}$ on precisely the same points. Figure 4 shows that all seven characters survive both operations. A change of length has changed the sign of a direction even though each distance matrix recovers every entry of the other.

![For T = {3,5}, {3,7}, {3,11}, {5,7}, {5,11}, {7,11}, {3,5,7,11}, logarithmic eigenvalues are 4.210959, 3.471654, 2.478541, 1.898547, 6.818331, 9.950187, −7.747255. Corresponding chord eigenvalues have numerators 796, 884, 964, 1152, 1312, 1488, 436 over 1155.](/publications/research-editions/two-geometries/figure-4.svg)

Figure 4: The nonconstant eigenvalues at $2310$. Bars start at zero and use a separate linear scale in each column. Logarithmic values are rounded to six decimal places. Chord values are exact. Only the outlined bar extends to the left of zero.

## 8.2 Which sign orbits admit every positive power?

The all-four character also explains why the restriction on powers in Theorem 7.1 matters. Here we vary the exponent on a fixed sign orbit. The optimal uniform range on $X_n$ is a separate question.

**Proposition 8.1 (All positive powers on a sign orbit).**

For positive weights in (2.2), the matrix with entries $e^{-aD}$ is strictly positive definite for every $a>0$ if and only if $k\le 3$ or the largest weight is at least the sum of the others. In every other case the matrix has a negative eigenvalue for all sufficiently small $a>0$.

**Proof.**

The result is immediate on one or two points. With three coordinates let $r,s,t$ be the three distances from the identity. Each nonconstant eigenvalue, after a permutation of the lengths, is

$$
1+e^{-at}-e^{-ar}-e^{-as}\ \ge\ (1-e^{-ar})(1-e^{-as})>0
$$

by $t\le r+s$. The constant eigenvalue is positive. In the dominant case fix the heaviest sign positive. The kernel is the tensor product over the other coordinates of the matrices $\left(\begin{smallmatrix}1&e^{-aw_j}\\e^{-aw_j}&1\end{smallmatrix}\right)$, each strictly positive definite.

Suppose now $k\ge 4$ and all weights are strictly below $W/2$. Until four remain, merge the two smallest weights. With $j>4$ weights the sum of the two smallest is at most $2W/j<W/2$. Each merge restricts to signs constant on the merged block, preserving the total and the distance rule. This gives a balanced four-coordinate subspace.

For its all-four character $\chi$, the kernel eigenvalue $h(a)=\sum_{x\in\Gamma_4}\chi(x)e^{-aD(x)}$ satisfies $h(0)=0$. With $u,e,A_4$ as in Theorem 4.1 and its proof, we obtain

$$
h'(0)=-\sum_x\chi(x)D(x)=A_4/4=-\min(u,2e)<0.
$$

Thus the restriction has a negative direction for all sufficiently small positive $a$. Extending the witnessing vector by zero proves the same for the original matrix.

At $2310$, $h'(0)=-2\log 3$, whereas $h(1)=436/1155$. The negative direction near zero is orthogonal to the constant vector, so centring cannot remove it. This calculation concerns powers of the overlap. The logarithmic signature in Figure 4 uses the square of the logarithmic distance.
