Replace each surviving class by a cover and follow its points onto an elliptic curve. This moves the exclusion problem to a setting where local logarithms can be used.

Fix a class with mark $m$, and put $\delta_i=m-\alpha_i$ for a finite mark and $\delta_i=1$ at infinity, where $\alpha_i$ denotes a conjugate of $\alpha$. Thus $d_i=b_m^2\delta_i$ in all cases. For any finite point in this class a single $U\in k$ satisfies
$u-b^2\alpha=dU^2.$
Write $U_i$ for its conjugates, and put $v_i=b_mU_i/b$. Then $v_i^2=(x-\alpha_i)/\delta_i$. There are only the two choices $U,-U$ over the number field. Taking norms gives $z^2=c^2(\prod_i U_i)^2$, and the two choices give opposite values of $z$. This constructs the signed lift using a single element of $k$, as needed for descent to the elliptic base fields. Over a split local algebra, all componentwise signs have to be considered for an upper bound.
For later use the following particular roots, in the weighted convention $dU^2=u-b^2\alpha$, are verified by multiplication modulo $F$.
$\begin{array}{c c l}
m& x & U\\ \hline
0 & 4/9 & 3-8\alpha+2\alpha^2\\
3 & 2 & -1-4\alpha+13\alpha^2-7\alpha^3+\alpha^4\\
3 & 7/9 & -1-6\alpha+18\alpha^2-12\alpha^3+2\alpha^4.
\end{array}$(3)
At the finite marks themselves one takes $U=1$. The numerator here is $u=4,2,7$, respectively, and $b=3,1,3$.
Over a splitting field the signed cover is the normalization of the simultaneous equations $v_i^2=(x-\alpha_i)/\delta_i$. It is geometrically connected because the five linear factors have independent square classes, detected by valuations at the five finite branch points. The equations with conjugate coordinates descend to $\Q$, and $y=(c/b_m^5)\prod_i v_i$ gives its map to $B$. At a finite nonbranch point $x$ is a local coordinate, and at $x=\alpha_j$ one can use $v_j$, substituting $x=\alpha_j+\delta_j v_j^2$ in the other equations. At infinity use $1/v_1$ and the unit ratios $v_i/v_1$, whose limiting squares are $\delta_1/\delta_i$. These charts include the branches of the signed cover tested at the odd prime. A rational point of a signed cover over $O$ requires the identity class. Indeed $\tau=x^2/y$ is a local parameter at $O$, and the limiting value of $\tau^2(x-\alpha)$ there is $1$. Thus evaluation of the conjugate entries of $\tau v$ at a rational lift would give a square root of $\delta^{-1}$ in $k$.
4.1 The native quartic
Retain the four roots other than a distinguished root $\alpha_i$. The product gives the $k$-point
$W^2=d_i\prod_{j\ne i}(x-\alpha_j),\qquad
 W=\frac{c}{b^4}\prod_{j\ne i}U_j .$(4)
The formula follows from $\prod_i d_i=c^2$ and is invariant under permutations of the four other roots. The quartic is nonsingular, with a $k$-point chosen as origin. At a finite mark use $t=x-m$ and $w=W/W_m$, where $W_m=c/b_m^4$. At the infinity mark use $t=1/x$ and $w=W/x^2$. In each case the origin has $(t,w)=(0,1)$ and
$w^2=1+\lambda_1t+\lambda_2t^2+\lambda_3t^3+\lambda_4t^4
     =\prod_{j\ne i}(1+\gamma_jt),
 \qquad
 \gamma_j=
 \begin{cases}
  (m-\alpha_j)^{-1}& m\ne\infty,\\
  -\alpha_j& m=\infty.
 \end{cases}$
For $t\ne0$, set
$A=\frac{w+1+\lambda_1t/2}{t^2},\qquad
 X=2A,\qquad Y=2(A^2-\lambda_4)t-\lambda_1 A-\lambda_3.$(5)
Substitution into the quartic gives
$(A^2-\lambda_4)t^2-(\lambda_1 A+\lambda_3)t+
                   \lambda_1^2/4-2A-\lambda_2=0.$
Taking its discriminant in $t$ yields the cubic
$Y^2=X^3+\lambda_2X^2+(\lambda_1\lambda_3-4\lambda_4)X
                    +\lambda_3^2+\lambda_1^2\lambda_4-4\lambda_2\lambda_4.$
Its three roots are $-(\gamma_a\gamma_b+\gamma_c\gamma_d)$, for the three partitions of the other four labels into unordered pairs. They are distinct since their differences factor as products of differences of original roots. Equation (5) has a rational inverse from the formula for $Y$, and identifies the smooth curves, sending $(0,1)$ to the elliptic origin. Implicit differentiation of the quadratic in $t$ gives $Y\,dt=-2w\,dA$, so $dX/(2Y)=-dt/(2w)$. If $T_0$ is the Abel image of $(0,-1)$, changing $w$ to $-w$ sends a point $P$ to $T_0-P$ in the elliptic group, by the divisor of the ratio of two fibres of $t$.
Let $z_0=\alpha_a\alpha_b+\alpha_c\alpha_d$ denote the partition value. At a finite mark the cubic roots are a common translate of $-d_i z_0/W_m^2$, since
$\gamma_a\gamma_b+\gamma_c\gamma_d
 =\frac{2m^2-m\sum_{j\ne i}\alpha_j+z_0}
        {\prod_{j\ne i}(m-\alpha_j)},\qquad
 \prod_{j\ne i}(m-\alpha_j)=W_m^2/d_i .$
At the infinity mark the cubic roots are just $-z_0$. A common translation followed by scaling the coordinates by $W_m^2,W_m^3$ at a finite mark identifies the model with the one having roots $-d_i z_0$. These changes preserve the Kummer conditions after the indicated coordinate transformation.
4.2 The complementary-pair elliptic curve
Take an omitted pair $\{r,s\}$ of roots, and let $I$ be the other three labels. Let $\Delta=\prod_{j\notin I}d_j$. Over the field $K$ of that unordered pair, use the monic cubic
$E_m:\quad V^2=\prod_{i\in I}(X-\Delta\alpha_i),\qquad
 X=\Delta x,\quad V=\frac{\Delta c}{b^3}\prod_{i\in I}U_i.$(6)
The threefold product is invariant under the stabilizer of the omitted pair. On squaring the displayed ordinate, $\prod_{i\in I}d_i=c^2/\Delta$, which proves the equation. The elliptic origin is its point at infinity, and changing the common sign of $U$ negates the image. The conjugates of one $K$-point give the ten evaluations at the ten pairs. At the split prime it is convenient to set $W_I=\prod_{i\in I}v_i$, so
$W_I^2=\prod_{i\in I}\frac{x-\alpha_i}{\delta_i},
 \qquad D'=\Big(\prod_{i\in I}\delta_i\Big)^{-1},
 \qquad (X',Y')=(D'x,D'W_I).$
These also give a monic cubic, with $dX'/(2Y')=dx/(2W_I)$. In fact $D'=(b_m^3/c)^2\Delta$ and
$(X',Y')=\bigl((b_m^3/c)^2X,\ (b_m^3/c)^3V\bigr).$
For the dyadic calculation with (6), an integral abscissa can be evaluated with $b=1$. In (2) take $u=1,\ b=t$, with $U_i^2=(1-\alpha_i t^2)/d_i$. The differential $4\,dX/(2V)$ then equals $-4\,dt/(c\prod_{i\in I}U_i)$.
4.3 Fields and coordinate bases
The group $S_5$ of the splitting field, established in Proposition 2.1, has a degree-five root action, a degree-ten unordered-pair action, a degree-fifteen action on a distinguished root and a partition of the other four into pairs, and a degree-thirty action on an unordered pair and a distinguished remaining root. The corresponding stabilizers are $S_4$, $S_2\times S_3$, $D_8$ of order eight, and $S_2\times S_2$, respectively. Write $T$ for the degree-fifteen field and $L$ for the degree-thirty field.
The root field $k$ uses the power basis in $\alpha$. The field $K$ is generated by $r+s$. The pair sums are all distinct: equality for overlapping pairs contradicts distinctness of the roots, and for disjoint pairs apply a transposition replacing a root on just one side by the unused root. The relative cubic algebra over $K$ for (6) is $L=K(\alpha_i)$ with $i\in I$. Its ordered absolute coordinate basis in the unit export is $(r+s)^j\alpha_i^\ell$ for $0\le j<10$, $0\le\ell<3$, with $j$ varying faster. The auxiliary $K$-point used in the dyadic test is expressed in the symmetric basis
$\frac{r^a s^b-r^b s^a}{r-s}\qquad (1\le a\le4,\ 0\le b<a),$
ordered by $(a,b)$. The matrix of its evaluations at all pairs is invertible: before division by $r-s$ it is the second exterior power of the five-root Vandermonde matrix, up to order and sign.
For the native quartic the relative cubic algebra is $T=k(z_0)$. If the monic quartic $\prod_{j\ne i}(X-\alpha_j)=X^4+aX^3+b_0X^2+c_0X+d_0$, then the relative polynomial of $z_0$ is
$z^3-b_0z^2+(ac_0-4d_0)z+4b_0d_0-a^2d_0-c_0^2.$
This follows by taking elementary symmetric polynomials in the three partition values. Distinctness of those values follows from the same root-difference identity used for the native cubic. The native unit export uses $\alpha^j z_0^\ell$ for $0\le j<5,\ 0\le\ell<3$, with $j$ varying faster. The distinguished root and omitted pair of $L$ determine the partition of the other four, giving $T\subset L$ and $[L:T]=2$. The stabilizer actions are transitive on each relative cubic, so none of these elliptic curves has nontrivial global rational $2$-torsion over its base field.
