Section [7](/research/heat-ratio-law/section-7) can be used even without sign labels if the observation contains both members of each opposite pair. This is a statement about an additive experiment. No exponential map is needed in its target. For comparison, finite subsets of torsion-free abelian groups admit Freiman isomorphisms into the integers [[32](/research/heat-ratio-law/references#ref-32), Chapter 2, Lemma 3.4 of the lecture notes]. Here only relations $x+y=z$ on the labels are supplied, and we must also reject unrealizable diagrams.

**Theorem B.1 (Recognition on abstract labels).**

Let $A$ be a nonzero torsion-free abelian group. Use the original nonself sampling and replace the positive increments by nonzero $c_{p}\in A$, reporting the differences $E(\psi)-E(\chi)$. Give distinct abstract labels for the support augmented by zero, a distinguished zero, all rational masses and the complete relation recording exactly which triples satisfy $x+y=z$. These data determine the group type, its order and the opposite pair of rate labels $\{c_{p},-c_{p}\}$ at each prime. Independent sign choices are invisible. Recognition of such tables and construction of an integer realization take deterministic polynomial bit time in the explicit input length.

*Proof.*

We first justify transporting the data along a map of labels. Before evaluation at the rates the difference vectors fill the box $\prod_{p}([-a_{p},a_{p}]\cap\mathbb{Z})$, adjoining the zero vector if needed. Indeed choose two levels giving the required difference at each prime. For $v\neq0$ the two indices necessarily differ. At $v=(v_{p})_{p}$ the ordered count is

$$
\prod_{p|n}\left( \sum_{j=0}^{a_{p}-|v_{p}|}m_{p,j}m_{p,j+|v_{p}|}\right) -n\mathbf{1}_{\{v=0\}}.
$$

This is invariant under flipping any coordinate signs. Consequently changing the signs of the rates independently preserves the whole table, even when nonzero vectors evaluate to zero.

A map $\phi$ to any abelian group preserving all true triples sends zero to zero and opposites to opposites. Walk from zero to $v$ inside the box by signed unit steps. Every intermediate value and every step value is a label in the augmented support. Induction using the true triples gives

$$
\phi\Biggl( \sum_{p}v_{p}c_{p}\Biggr) =\sum_{p}v_{p}\phi(c_{p}).
$$

Thus an injective assignment transports the law to the same experiment with the transported rates. This argument requires only the observed relations.

Reject malformed tables, including a lone zero, incorrect total mass, or mass nonpositive off zero or negative at zero. With $t$ labels use rational variables $X_{x}$, impose $X_{0}=0$ and all reported equations $X_{x}+X_{y}-X_{z}=0$. Forbid zero for each $X_{x}-X_{y}$ with distinct labels and for each linear form $X_{x}+X_{y}-X_{z}$ corresponding to an absent triple. Compute a rational basis $b_{0},\ldots,b_{d-1}$ for the homogeneous solution space. Reject if any forbidden form vanishes identically on it. Such a form is a rational linear combination of the equation rows. Clearing denominators would force a nonzero integer multiple of its value to vanish in every realization, which is impossible in a torsion-free group.

There are $F\le t^{3}+t^{2}$ forbidden forms. If the test passes, $d\ge1$, and on

$$
X(k)=\sum_{i=0}^{d-1}b_{i}k^{i}
$$

each forbidden form is a nonzero polynomial of degree at most $d-1$. Some integer $1\le k\le 1+F(d-1)$ avoids all their zeros. Test these integers and clear a common denominator. The basis from a nonsingular minor has polynomial bit height by the determinant bound. Since $d\le t$, powers of $k$, evaluation and common denominator clearing also cost polynomially many bits. The resulting integer assignment respects exactly the given relations, including all declared absences.

Apply Theorem [1.2](/research/heat-ratio-law/section-1#theorem-1.2) on these sparse integer keys. Any original realization would transport to this one, after making rates positive by independent sign changes. Conversely a success gives an integer model, hence a realization in $A$ by embedding the integers as multiples of any nonzero element. For a prescribed placement in $A$ realizing the diagram, the inverse label map also preserves true triples and transports the solution to that placement. By Theorem [1.1](/research/heat-ratio-law/section-1#theorem-1.1) every realization gives the same positive integer rates on our assignment. Reading off each rate and its opposite proves precisely the claimed label recovery.

□

The integer assignment is a realization, with no inference of an absolute numerical scale. A list of selected true additions would give less information than a complete diagram. Torsion also changes the conclusion. In $A=\mathbb{Z}/2\mathbb{Z}$ use rates 1 for $C_{2}\oplus C_{9}$ and $C_{2}\oplus C_{3}^{2}$. The first component makes both parity classes have size nine, independent of the second. Both laws have counts $144,162$ at $0,1$ out of 306, with the same addition table, although the source exponents differ.
