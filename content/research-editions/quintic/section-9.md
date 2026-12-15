Return from the covers to the original curve. Accounting for the signs and the point at infinity completes the count and fixes the largest height.

The following table records the endpoint of each descent row. The native elliptic curves are over the quintic field, and the pair elliptics are over the field of an unordered pair.
$\begin{array}{ccll}
\hline
\text{Mark} & \text{Class mask} & \text{Elliptic test} & \text{Retained abscissas} \\
\hline
\infty & 0 & \text{Native, at }2 & \infty \\
0 & 1 & \text{Native, at }2 & 0,\ 4/9 \\
1 & 2 & \text{Pair, at }2 & 1 \\
3 & 4 & \text{Pair, at }1597 & 2,\ 3,\ 7/9 \\
4 & 6 & \text{Native, at }2 & 4 \\
1/4 & 7 & \text{Pair, at }2 & 1/4 \\
\hline
\end{array}$
Sections 3 and 4 assign each rational point to a row and give its elliptic evaluation. The global bounds of Section 5 apply to these evaluations without imposing any restriction on the prime support of a rational abscissa. The logarithm and disk calculations of Sections 6–8 exclude all other abscissas. Since $F$ is irreducible, there is no finite rational branch point. For each remaining finite abscissa direct substitution gives the listed positive ordinate, so its negative gives a second and distinct point. The unique point at infinity adds one to the count. This proves the point and height claims of Theorem 1.1. The rank claim is proved in Section 2.
Corollary 9.1
 In the embedding $\iota:B\hookrightarrow\mathbb P^4$ given by $1,x,x^2,x^3,y$ as sections of $\mathcal O_B(6\infty)$, the maximum logarithmic projective height on $\iota(B(\Q))$ is $\log 729$.

Proof
The pole orders at $\infty$ are $0,2,4,6,5$, respectively. The sections are independent and their number is $\ell(6\infty)=5$ by Riemann–Roch. A divisor of degree $6\ge 2g+1$ is very ample. At $\infty$ only the section of pole order six is nonzero in a local trivialization, so the image there is $[0:0:0:1:0]$, of height zero. For a primitive integral coordinate vector the height convention is the logarithm of its largest absolute coordinate. The five integral abscissas give largest coordinate at most $64$. The other three primitive vectors are
$(64,16,4,1,\pm46),\quad
 (729,324,144,64,\pm39),\quad
 (729,567,441,343,\pm141).$
Thus the last two pairs attain $\log 729$.
