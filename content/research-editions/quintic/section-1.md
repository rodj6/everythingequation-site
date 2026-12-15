The curve has seventeen rational points. Finding them is the easy half of the question. Ruling out every other point takes two different local arguments, because the Jacobian has rank three.
Let
$F(x)=1+x^2(x-3)(x-1)(x-4)=x^5-8x^4+19x^3-12x^2+1$
and let $B/\Q$ be the smooth projective curve of function field $\Q(x,\sqrt{F(x)})$. The discriminant computation below shows that $F$ is squarefree. The double cover $x:B\to\mathbb P^1$ is ramified at its five roots and at infinity. Thus $B$ has genus two and a unique point $\infty$ above the pole of $x$, which is rational. Write $J=\operatorname{Jac}(B)$.
Theorem 1.1
 The group $J(\Q)$ has rank three. The rational points on $B$ are $\infty$ and the points $(x,\pm y_+)$ in the following table. In particular, $\#B(\Q)=17$, and $\max_{P\in B(\Q)\setminus\{\infty\}}h(x(P))=\log 9$.
$\begin{array}{c|rrrrrrrr}
x & 0 & 1 & 2 & 3 & 4 & 1/4 & 4/9 & 7/9 \\
\hline
y_+ & 1 & 1 & 3 & 1 & 1 & 23/32 & 13/243 & 47/243
\end{array}$
Here $h(a/c)=\log\max(|a|,c)$ for relatively prime integers $a,c$ with $c>0$, and $\log$ is natural.

The rank is already larger than the genus, so the usual rank hypothesis for classical Chabauty on $J$ is not available. We use two-cover descent and pass to elliptic curves over number fields, as in [3, 2]. The six descent classes are all realized, so deciding whether each cover has a rational point does not suffice. For the class marked by $3$, a bound on the full global elliptic Kummer image is sharp and identifies the relevant logarithm span at $1597$. For each other class, we retain the entire computed Kummer upper space and use a first-digit obstruction after taking the quotient by the saturated span of particular rational points. This is a relative use of the Selmer-group Chabauty principle of [7]. It does not assume that the known points span the full group.
The proof combines exact arithmetic in number fields with finite computations in local residue rings. The numbered sections specify the input to each computation and the inference made from its output. The separate supplement gives the executable certificate chain. In particular, agreement of exported unit rows is checked before the exclusions are run on regenerated data.
