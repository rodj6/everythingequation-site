The two separate index bounds do not give the best rank bound in the arithmetic case. The distinction already occurs at four coordinates. For $a=\sqrt5$, $b=c=e=1$, Proposition 4.2(i) gives three zero pairs because $(3-\sqrt5)(3+\sqrt5)=4$. The rank is four. Arithmetic weights exclude this much cancellation.

**Theorem 6.1 (Arithmetic rank).**

Suppose $k\ge 4$ and the $w_i$ are logarithms of multiplicatively independent positive algebraic numbers greater than one. Then

$$
\operatorname{rank}G_D\ge\binom k2.
$$

For $k\ge 5$ equality holds exactly when the greatest weight exceeds the sum of the remaining weights. In particular the theorem applies to prime powers with distinct prime bases.

We use the six exponentials theorem in the following form [6, Theorem 2.1]. If $x_1,x_2$ are linearly independent over $\mathbb Q$ and $y_1,y_2,y_3$ are linearly independent over $\mathbb Q$, at least one of the six numbers $\exp(x_i y_j)$ is transcendental.

**Lemma 6.2.**

Under the hypotheses of Theorem 6.1, two zero pair modes cannot have a common index. For an even set $T$ of size at least four, $\lambda_T=0$ precisely when all $k$ coefficients $\widehat f(T\triangle\{j\})$ vanish, where $f=\operatorname{sgn}L$.

**Proof.**

The weights are rationally independent, so no signed sum vanishes and $f$ takes the values $\pm1$. Its Fourier coefficients are rational. Multiplying by $L$ gives

$$
\widehat{|L|}(T)=\sum_{j=1}^k w_j\widehat f(T\triangle\{j\}).\tag{6.1}
$$

Independence and (3.4) give the second assertion. If pairs $ij,ih$ were both zero, the two numbers $w_iw_j/W,w_iw_h/W$ would be rational combinations of the weights. Their exponentials would be algebraic. Take the two lists

$$
(1,w_i/W),\qquad(W,w_j,w_h).
$$

Each is rationally independent, since $W$ contains weights outside the indicated indices. All six exponentials would be algebraic, a contradiction.

**Proof of Theorem 6.1.**

There are at most $\lfloor k/2\rfloor$ missing pair modes. In the dominant case Proposition 5.5 gives rank $\binom k2$. Otherwise $f$ has a nonzero coefficient on an odd set of size at least three. Indeed if $f=\sum_j c_j x_j$, then $f^2=1$ gives $c_i c_j=0$ for $i\ne j$. Monotonicity makes $f$ a positive coordinate, which would require dominance. Rational independence rules out equality of a weight with the sum of the others.

First take $k\ge 5$. A supported set of size at least five produces $k$ distinct nonzero modes of size at least four by toggling a single index in (6.1). Two supported triples each produce $k-3$ quartets by adjoining one index. They share at most one quartet, so they produce at least $2k-7>\lfloor k/2\rfloor$ higher modes. In either case the rank is strictly above $\binom k2$.

It remains possible that exactly one triple is supported and no larger set is. There is then no singleton outside the triple in the support. Flipping such a singleton would change $f$ by a fixed nonzero amount when the sign changes from minus to plus, independently of the other variables. A function with values $\pm1$ would then be that coordinate up to sign. Hence $f$ depends only on the triple. Averaging $L$ over the other signs preserves its strict sign. A three-term positive weighted sum without a dominant coordinate has the majority sign. Consequently the expansion in Proposition 5.5 applies with this triple first. The mixed pairs are strictly positive because all weights are below $W/2$, and all pairs outside the triple are negative. At most one of the three internal pairs is zero by Lemma 6.2. The $k-3$ nonzero quartets more than compensate for it.

Finally let $k=4$ without dominance. In the two cases of Proposition 4.2 all possible zero pairs lie within a set of three indices. At most one is zero. The all-four mode is strictly negative by Theorem 4.1, giving rank at least six.

This argument does not decide whether a single pair mode can vanish for distinct prime logarithms. The restriction on pairs uses transcendence theory, whereas (6.1) decides the higher zero modes by integer comparisons of products and exact sign counts in the prime case.
