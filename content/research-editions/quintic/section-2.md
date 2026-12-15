Start with the arithmetic of the quintic field. Global and dyadic restrictions on the Kummer image meet in a rank calculation for the Jacobian.

Write $f=F$ and put $k=\Q(\alpha)$ with $f(\alpha)=0$, and write $J=\operatorname{Jac}(B)$. Throughout, the roots $\alpha_i$ are numbered in their increasing real order when a real embedding is in use.
Proposition 2.1
 The field $k$ is totally real, with ring of integers $\Z[\alpha]$, discriminant $36497$, and class number one. The splitting field of $f$ has Galois group $S_5$. The prime $2$ is inert in $k$.

Proof
Modulo 2 the polynomial is $X^5+X^3+1$. It has no root in $\mathbb F_2$ and is not divisible by $X^2+X+1$, so it is irreducible. The resultant $\operatorname{Res}(f,f')=36497$ is prime (trial division through 191); in particular the index of $\Z[\alpha]$ in $\mathcal O_k$ is one. Evaluating $f$ at the endpoints gives one root in each of
$(-1,0),\quad (0,1/2),\quad (1/2,1),\quad (3,7/2),\quad (7/2,4).$
The Minkowski bound is $5!\sqrt{36497}/5^5<8$. Modulo $3,5,7$ the lists of roots are respectively $\{2\},\varnothing,
\varnothing$. Inertness at 2 excludes any prime above 2 below the bound. Thus the only prime ideal of norm at most 7 has norm 3, and $\operatorname{N}_{k/\Q}(1-2\alpha)=-3$ shows that it is principal.
At $q=36497$ the residue factorization is
$f(X)\equiv (X-15966)(X+2697)(X+4371)(X+4445)^2\pmod q.$
Its three simple roots lift to $\Q_q$; the remaining quadratic factor has discriminant of valuation one, since all inter-factor resultants are units. Inertia therefore acts by a transposition. At 2 Frobenius acts by a 5-cycle. The conjugates of the transposition by this 5-cycle give edge transpositions in a connected graph on five vertices (the endpoints differ by a nonzero step modulo 5). These generate $S_5$.

Proposition 2.2
 For the Kummer map of $J$, every image in $k^\times/k^{\times2}$ is represented by a norm-one unit. The norm-one unit classes have basis
$e_1=-\alpha,\qquad e_2=1-\alpha,\qquad e_3=3-\alpha,
 \qquad e_4=1-\alpha-3\alpha^2+\alpha^3.$
Write $e(m)=\prod_{i=1}^4e_i^{m_i}$ for the class with mask $m=\sum_{i=1}^4 2^{i-1}m_i$, $m_i\in\{0,1\}$.

Proof
For an odd-degree monic hyperelliptic model, the usual explicit 2-descent identifies the injection
$J(\Q)/2J(\Q)\hookrightarrow
 \ker\bigl(k^\times/k^{\times 2}\xrightarrow{\operatorname{N}}
                    \Q^\times/\Q^{\times 2}\bigr)$
with evaluation of $X-\alpha$ on degree-zero divisors [6, §§2–4]. The contribution at the point at infinity $O$ is normalized to 1. For a closed point the evaluation is a norm from its residue algebra over $k$. Rational divisor classes have rational representatives since $O$ is rational; one may move their supports away from the zeros and poles before evaluating. The descent and evaluation commute with extension to local fields.
For a place of $k$ above a rational prime $p$, extend to the local factors of the residue algebra of a point in a chosen divisor. If its abscissa $x$ has negative valuation, then $2v(y)=5v(x)$; consequently $v(x-\alpha)=v(x)$ is even. If $x$ is integral, then $x-\alpha$ is a unit unless its reduction is zero. When $\alpha$ reduces to a simple root, the quotient $f(x)/(x-\alpha)$ is a unit in this case, so $v(x-\alpha)=v(y^2)$ is again even. Norms back to the component of $k$ preserve even valuations. This covers all finite primes other than the one ramified prime above $q$, including the prime over 2. Above $q$ the single untreated component has residue degree one by the displayed factorization in the integral power basis. Its valuation in the Kummer class is even because the norm to $\Q$ is a square and all other components have even valuations. Hence the fractional ideal of any representative is a square. The class number is one, so dividing by an element square gives a unit, whose norm is necessarily 1.
Dirichlet's unit theorem gives dimension 4 for the norm-one unit classes, since $k$ is totally real of degree five and $-1$ has norm $-1$. For each displayed $e_i$ the determinant of multiplication in the basis $1,\alpha,\ldots,\alpha^4$ is 1. Quadratic characters at the four degree-one places $(p,\bar\alpha)=(3,2),(13,12),(23,6),(29,8)$ distinguish their products. Index the rows by these places and the columns by $e_1,e_2,e_3,e_4$. Coding a nonsquare by 1 gives
$\begin{pmatrix}
 0&1&0&0\\
 0&1&0&1\\
 1&0&1&1\\
 1&0&0&0
 \end{pmatrix}.$
Its integer determinant is $1$, so it has rank four over $\mathbb F_2$.

Proposition 2.3
 The global Kummer image is restricted to masks $0,\ldots,7$ by localization at 2. The local Kummer classes of finite rational abscissas with odd denominator have the following description: for $x\equiv 0,4\pmod 8$ the masks possible are $1,6$; for $x\equiv1,5\pmod 8$ they are $2,5$; for $x\equiv2,3,6,7\pmod 8$ they are $3,4$. Finite rational abscissas with even denominator can only have masks $0,7$.

Proof
Put $k_2=k\otimes_\Q\Q_2$, an unramified quintic field, and $R=(\Z/8\Z)[X]/(f)$, its integer ring modulo 8. For units in $\mathcal O_{k_2}$, equality of squareclasses is equivalent to equality modulo the squares of $R^\times$. In one direction this is reduction; in the other, Hensel's inequality for $Z^2-b$ at $Z=1$ shows that $1+8\mathcal O_{k_2}$ consists of squares.
Here is a finite table of that squareclass calculation. Take the lexicographically least coefficient vector in the coset modulo unit squares, with coefficients in $\{0,\ldots,7\}$ starting at degree zero. To obtain the vectors, square all elements with coefficients in $\{0,1,2,3\}$ not all even and reduce modulo $(8,f)$. This gives 496 distinct squares; multiply each representative by these squares and minimize. In the table $u$ lists the residues of $u-\alpha$ that belong to the coset.
$\begin{array}{c|c|c}
 \text{coefficient vector}&\text{masks}&u\bmod 8\\ \hline
 (0,0,0,0,1)&0,7&\text{--}\\
 (0,0,0,7,0)&1,6&0,4\\
 (0,0,0,1,1)&2,5&1,5\\
 (0,0,0,3,1)&3,4&2,3,6,7\\
 (0,0,2,0,1)&8,15&\text{--}\\
 (0,1,0,7,2)&9,14&\text{--}\\
 (0,0,2,2,5)&10,13&\text{--}\\
 (0,0,5,2,2)&11,12&\text{--}
\end{array}$
The class of $1-4\alpha$ is the first row. The table and unit computations are implemented in the supplement's check_full_log_twists.py.
For the whole Jacobian, $J(\Q_2)[2]=0$ because $f$ is irreducible over $\Q_2$. Indeed its 2-torsion is the module of even subsets of the five finite branch points, with the usual representative avoiding $O$. An open formal subgroup of $J(\Q_2)$ is isomorphic, by the logarithm on a sufficiently small neighbourhood, to $\Z_2^2$. Applying multiplication by 2 to this subgroup and the finite quotient gives $\#(J(\Q_2)/2J(\Q_2))=2^2\#J(\Q_2)[2]=4$. The identity and the classes of the three points with $x=0,1,3$, $y=1$, give all four distinct local rows in the first part of the table. Thus the last four rows cannot occur for any global Kummer class.
For a finite rational point use the denominator form $x=u/b^2$, $y=c/b^5$ with coprime $u,b$, $b>0$: its denominator follows from $2v_p(y)=5v_p(x)$ whenever $v_p(x)<0$. The squared denominator does not change the Kummer class, and $u-b^2\alpha$ is a unit at 2. If $b$ is odd then $b^2\equiv1\pmod8$, giving the last-column test. If $b$ is even, the identity $c^2=b^{10}f(u/b^2)$ reduces to $c^2\equiv u^5\pmod 8$, using the coefficient $-8$ of $X^4$. Thus $u\equiv1\pmod 8$ and $u-b^2\alpha$ reduces to $1-4\alpha$ or $1$, both in the identity row.

Corollary 2.4
 The group $J(\Q)$ has rank exactly three.

Proof
The group has no rational 2-torsion, since it has none over $\Q_2$. By Mordell–Weil, the rank is the dimension of $J(\Q)/2J(\Q)$. Propositions 2.2 and 2.3 bound this dimension by three. The rational points $(0,1),(1,1),(3,1)$, based at $O$, have Kummer images $e_1,e_2,e_3$, respectively, which are independent in $k^\times/k^{\times2}$.
