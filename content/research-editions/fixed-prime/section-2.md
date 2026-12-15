<!-- Source PDF page 4 -->

## 2 One prime and the rational product inequality

## 2.1 Tensor powers and local residuals

A format consists of finitely many legs, with a finite nonempty index set on each leg and a site in the Euclidean plane assigned to it. An array has one coordinate at each tuple of indices. We speak of rational or integral tensors according as these coordinates belong to Q or Z. We may group the legs at each site into a single leg. Products are tensor products with the index sets paired site by site, inserting singleton indices when necessary. Write T^{m} for the resulting m-fold power. In particular taking powers changes the dimensions and leaves the sites fixed. A scalar can always be placed at a single site. Let G=G(S) be half the perimeter of the convex hull of the finite nonempty set S of sites, counting a segment twice and a point with perimeter zero.

The following assumptions suffice for the rational criterion. They are much weaker than the geometric assumptions used for the applications. Fix a real function H on nonzero rational tensors, invariant under reindexing, grouping at a site, insertion of trivial legs and nonzero rational rescaling. Assume it is nonnegative and additive on products. At width zero it is identically zero. For G>0 write

$$
R_H(T)=\exp(H(T)/G),\qquad R_H(0)=0.
$$

On a given format assume

$$
R_H(T+U)\le R_H(T)+R_H(U).\tag{2.1}
$$

For comparing costs we put H(0)=−∞. An inequality on H of a subtraction thus permits zero. When importing a convention giving zero the value 0, we will specify the treatment of the zero term. All logarithms are natural, with log0=−∞.

Only the product law for tensors on common sites is needed in the equivalence below. Even the version H(T+U) ≤max(H(T ),H(U))+Glog2 suffices. Indeed, by a balanced binary tree, the cost of a sum of l terms is at most the largest cost plus G⌈log_{2}l⌉log2. In the expansion of (T+U)^{n} group words with j letters T . The cost exponential of that group is bounded by 2^{(n}_{j}^{)}R_{H}(T )^{j}R_{H}(U)^{n−j}. Combining the n+1 groups costs at most another factor 2(n+1) times the largest of the bounds. Take n-th roots to get (2.1).

Use F_{∞}(T ) =‖T‖_{2}, the Euclidean norm of the coefficient vector, and F_{p}(T ) =max_{i}|T_{i}|_{p} with |p|_{p}=p^{−1}. They are multiplicative on products. Given T≠0 and a place v of Q, define

$$
c_v(T)=\lim_{\eta\downarrow0}\liminf_{m\to\infty}\inf_{\substack{Z\text{ rational}\\H(Z)\le m(H(T)-\eta)}}\frac1m\log F_v(T^m-Z).\tag{2.2}
$$

Here Z has the format of T^{m}, with no restriction on denominators or on its size at any other place. The outer limit is the infimum over all η>0. By Z=0 we have c_{v}(T ) ≤logF_{v}(T ). We allow −∞ at this stage.

The global condition to be tested is

$$
\sum_v c_v(T)\ge0\qquad\text{for every nonzero rational placed tensor }T.\tag{2.3}
$$

Take partial sums over finite lists containing infinity and all primes occurring in the denominators. All omitted terms are nonpositive. Thus the left side is an unambiguous infimum. Under (2.3) it is finite and every local residual is finite. For a zero-width placement the only possible subtraction is zero. The product formula applied to one nonzero entry proves the inequality in that case.

Lemma 2.1 (Common lengths). If a>c_{v}(T ), then for some η>0 and every sufficiently large n there is a rational Z_{n} with

```text
H(Z_{n})≤n(H(T)−η), F_{v}(T^{n}−Z_{n})≤e^{na}.
```

The constructions can be made with log^{+}F_{∞}(Z_{n}) =O(n) and common denominators of size exp(O(n)). The constants can depend on the chosen local approximation. Moreover

```text
c_{v}(T^{r})=rc_{v}(T), c_{v}(TU)≤c_{v}(T)+c_{v}(U), c_{v}(xT)=log|x|_{v}+c_{v}(T)
```

for positive integers r, nonzero U, and x∈ Q^{×}.

Proof. Pick c_{v}(T ) < a^{′} < a and η_{0} > 0 such that at arbitrarily large lengths m we have T^{m} = E+Z with H(Z) ≤ m(h−η_{0}), F_{v}(E) ≤ e^{ma′}, where h = H(T ). If the infimum in (2.2) is not attained, take the inner inequality first with a strict margin. Write A = max(a^{′},logF_{v}(T)). Thus F_{v}(Z) ≤ 2e^{mA} and

<!-- Source PDF page 5 -->

H(E) ≤mh+Glog2. Expand (E+Z)^{k}. Put the words with at least ρk occurrences of Z in W_{k}, for 0<ρ<1. Counting at most 2^{k} words gives

```text
H(W_{k})≤km(h−ρη_{0})+2kGlog2, (2.4)
logF_{v}(T^{mk}−W_{k})≤km(a^{′}+ρ(A−a^{′}))+2klog2.
```

Choose ρ small enough to leave a strict margin in the second exponent relative to a, then fix m sufficiently large for both margins. Appending T^{j}, 0≤j<m, only changes the estimates by bounded amounts. All the letters are now fixed. Their real norms and a common denominator raised to the k-th power give the stated growth bounds by the triangle inequality and expansion.

Restricting lengths to multiples of r gives the first identity, since the strict exponent test holds at all large lengths. For the product, at a common length write T^{n} =E+Z, U^{n} =E^{′}+Z^{′}. The error EE^{′} leaves subtraction ZU^{n}+EZ^{′}. Its cost has a strict gap for large n by additivity and (2.1) on the union of sites. Let the two error exponents decrease to their infima. For a scalar use the bijection on subtractions given by multiplication by x^{n}.

2.2 The criterion

Theorem 2.2 (Fixed-prime criterion). Under the assumptions above, fix a prime p once for all. Each of the following universal assertions is equivalent to (2.3).

(i) For every nonzero integral Y , c_{∞}(Y ) ≥0.

(ii) For every nonzero integral X and every s<H(X), if along an unbounded sequence of positive m one has

X^{m}≡B_{m}modp^{bm} entrywise with B_{m} integral, H(B_{m}) ≤ms, and b_{m} nonnegative integers, then

$$
\limsup_m\frac{b_m\log p}m\le\log F_\infty(X).\tag{2.5}
$$

(iii) For every positive-width placement, all finite alphabets, all integral X,B in that format and all integers

J≥1 with

$$
X\equiv B\pmod{p^J},\qquad1\le F_\infty(X)<p^J,
$$

put δ=1−logF_{∞}(X)/(Jlogp) and u=R_{H}(B)/R_{H}(X). Then

$$
2^{\delta}\le 1+3u.\tag{2.6}
$$

(iv) For each fixed positive-width configuration and each 0<δ_{0}≤1 there is a positive lower bound on u in

(iii) when δ≥δ_{0}, uniform in the alphabets and J.

One may replace (2.6) by the family z^{δ}≤1+(1+z)u for all z>1. In (ii)–(iv) one may use a single fixed integer b≥2 throughout in place of p.

The restriction on the ordinary size of X ensures B≠ 0. There is no corresponding upper bound on B. It is essential that the gap in (iv) may be chosen arbitrarily small before testing the formats.

Proof up to the return from (i) to (2.3). For integral X, use the given subtractions in (2.2) at p and zero at all other places. Then c_{p}(X) is at most the negative of the limsup in (2.5), proving (ii) from the global condition. For a composite base, use a subsequence approaching the limsup and the same subtraction at every prime dividing b, with exponents b_{m}ord_{q}(b) at q. This includes the case of an infinite limsup.

For (ii) to (iii), expand X^{m}= (B+ (X−B))^{m}. Sum words having j>ρm letters B into W . For z>1, by (2.1),

```text
∑ ( )_{()}
(R_{H}(W))/(R_{H}(X)^{m})≤^{m} u^{j}(1+u)^{m−j}≤ (1+u+zu)z^{−ρm}.
j>ρm^{j}
```

The discarded words are divisible by p^{J⌈(1−ρ)m⌉}. If z^{δ}>1+(1+z)u, choose 0<ρ<δ for which the last base is strictly below one. We get a subtraction with a fixed gap per copy at a rate (1−ρ)Jlogp>logF_{∞}(X), contrary to (ii). The argument works with b in place of p. Take z=2. Clearly (iii) gives (iv).

<!-- Source PDF page 6 -->

Suppose (i) fails for Y . By Lemma 2.1 choose constants a,d>0, C≥0, an integer D≥1 and a positive length m with rational A_{k} for all large k such that

```text
D^{k}A_{k}isintegral, (R_{H}(A_{k}))/(R_{H}(Y)^{mk})≤e^{−dk}, F_{∞}(Y^{mk}−A_{k})≤e^{−ak}, F_{∞}(A_{k})≤e^{Ck}. (2.7)
```

Indeed take multiples of the one length m fixed in (2.4) and let D clear both letters. Here G>0, since at width zero an integral tensor has nonnegative real residual.

Set L=logD+C+a+1 and choose

```text
J_{k}=⌈kL/logp⌉, Q=p^{Jk}, M=D^{k}⌊Q/D^{k}⌋, X_{k}=QY^{mk}−MA_{k}, B_{k}=−MA_{k}.
```

Both tensors are integral and congruent modulo Q. The rounding preserves a strict exponential gain since

```text
(F_{∞}(X_{k}))/(Q)≤e^{−ak}+(D^{k}e^{Ck})/(Q)≤2e^{−ak}.
```

On the other hand QY^{mk}=X_{k}+MA_{k} gives R_{H}(X_{k}) ≥R_{H}(Y )^{mk}(1−e^{−dk}). In particular X_{k}≠0. Thus

```text
δ_{k}≥(ak−log2)/(kL+logp), u_{k}≤(_{e}−dk)/(1−e^{−dk}).
```

This contradicts (iv), for instance with δ_{0} = a/(2L), also for a composite base. The denominator was unconstrained before fixing the block. A bound uniform in that denominator would have been a different requirement.

2.3 A finite test at infinity

Here is a useful alternative to controlling the denominators of all the local subtractions simultaneously. It will also give a short proof of the missing implication.

Proposition 2.3 (Tilted decompositions). Assertion (i) is equivalent to the following inequalities on all positive-width formats. For each nonzero integral Y , each finite rational decomposition Y =∑_{i}A_{i} into nonzero terms and 0<t<1,

```text
∑^{()}1−t
1≤ (R_{H}(A_{i}))/(R_{H}(Y)) F_{∞}(A_{i})^{t}. (2.8)
i
```

It suffices to test two terms A,E=Y −A, replacing the second ratio by 1+R_{H}(A)/R_{H}(Y ) and letting t range over any fixed positive sequence tending to zero in (0,1).

Proof. Denote the ratios and norms by s_{i},f_{i}, and the sum by U. In the word expansion of Y^{n}, attach to each word the products s_{w},f_{w} of the corresponding weights. Subtract the sum of the words with s_{w}≤f_{w}. Its geometric exponential relative to Y^{n} is at most ∑_{sw≤fw}s_{w} ≤ U^{n}. The remaining norm is at most ∑_{sw>fw}f_{w}≤U^{n}. Thus U<1 contradicts (i). The proposed relaxation follows by (2.1). If (i) fails there are arbitrarily large n and Y^{n}=A+E with s_{A}≤e^{−dn}, f_{E}≤e^{−an}, f_{A}≤e^{Cn}, where a,d>0 and C≥0 are fixed. Neither term is zero. Choose one allowed t with tC<(1−t)d. Even the relaxed right side is at most

```text
_{e}n(tC−(1−t)d)_{+(1+e}−dn_{)}1−t_{e}−ant_{,}
```

which tends to zero.

For geometric functionals equipped with the adelic bounds of [6, Appendix A], the forward inequality is also suggested by the local infimum of decomposition costs. The converse here only uses the word expansion. A two-sided choice of weights gives a quantitative real test useful for reconstructing an integral tensor from many different lifts. Compare the binomial estimate in [9, §9].

Corollary 2.4 (A quantitative real test). On all positive-width formats, (i) is equivalent to the following test on integral Y ≠ 0 and rational A with 0<r=F_{∞}(Y−A) <1/2. Put D=max(1,F_{∞}(A))/r. Then, for every z>1,

```text
1+(1+z)(R_{H}(A))/(R_{H}(Y)) ≥ z^{log(1/(2r))/logD}. (2.9)
```

It suffices to test z=2 and r≤1/4.

<!-- Source PDF page 7 -->

Proof. Write q=R_{H}(A)/R_{H}(Y ). If the bound fails, take ρ strictly between log(1+(1+z)q)/logz and the exponent on the right. In Y^{n}= (A+ (Y −A))^{n} subtract the words with more than ρn letters A. As in the proof of Theorem 2.2, their relative cost exponential is at most ((1+(1+z)q)z^{−ρ})^{n}. The remaining Euclidean norm is at most

```text
^{(}D^{ρ}(r+F_{∞}(A)/D)^{)n}≤(2rD^{ρ})^{n}.
```

Both bases are strictly below one, contradicting (i). If (i) fails, the powers and approximations at the end of

Proposition 2.3 have q→0, log(1/r) ≥an and log^{+}F_{∞}(A) ≤Cn. The exponent in (2.9) stays bounded away from zero, so even the restricted test fails.

Lemma 2.5 (Dyadic differences). Assume (i). Fix a nonzero integral tensor X, real a>0, C≥0 and s≥0. Suppose that for arbitrarily large k, for each j≥0, we can write

```text
2^{−j}X^{k}=Z_{j}+D_{j}+E_{j}, Z_{j} integral, D_{j} rational,
```

with H(D_{j}) ≤sk+O(1), F_{∞}(D_{j}) ≤e^{Ck} and F_{∞}(E_{j}) ≤e^{−ak}, uniformly in j. Then H(X) ≤s.

Proof. We can take G>0. Set l=⌈k(a+logF_{∞}(X))/log2⌉. We need only 0≤j≤l and can impose

```text
Z_{0}=X^{k}, D_{0}=0, Z_{l}=D_{l}=0.
```

For j < l set Y_{j} = Z_{j}−2Z_{j+1}, A_{j} = 2D_{j+1}−D_{j}. Then H(A_{j}) ≤ sk+O(1), F_{∞}(A_{j}) ≤ 3e^{Ck}, and F_{∞}(Y_{j}−A_{j}) ≤3e^{−ak}. If Y_{j}≠ 0 and H(A_{j}) <H(Y_{j}), put q=R_{H}(A_{j})/R_{H}(Y_{j}) <1. The error is nonzero by the strict geometric drop. For large k it is at most 1/4 and the exponent in (2.9) is at least (ak−log6)/(ak+Ck), using the bounds just obtained. Taking z=2 therefore bounds q below by a positive constant independent of j,k. Consequently H(Y_{j}) ≤sk+O(1) in every case. Telescoping gives

```text
^{⎛}∑l−1^{⎞}
kH(X)=H^{⎝} 2^{j}Y_{j}^{⎠}≤sk+O(1)+Glogl.
j=0
```

Division by k proves the assertion. No compatibility among the chosen lifts for consecutive values of j has been assumed.

## 2.4 Recovering every finite list of places

Completion of the proof of Theorem 2.2. Assume (i) and suppose (2.3) fails for T . There is a finite set P of primes containing its denominator primes and there are finite exponents a_{v}>c_{v}(T ) for v∈P∪{∞} whose sum is strictly negative. This holds also if a residual is −∞. Choose a positive integer d, supported on P , such that X=dT is integral and

```text
b_{p}=ord_{p}(d)logp−a_{p}>0 (p∈P).
```

Put a=a_{∞}+logd, b=∑_{p∈P}b_{p}. Then b−a>0. When P is empty take d=1.

Lemma 2.1 applied to X gives, at every sufficiently large common length k, rational arrays L_{v,k} of cost at most k(H(X) −η) for one η>0. They satisfy

```text
⌈ ⌉
F_{∞}(X^{k}−L_{∞,k})≤e^{ka}, ord_{p}(X^{k}−L_{p,k})≥e_{p,k}:= (kb_{p})/(logp)
```

where order denotes the minimum entry order. The real norms and common denominators at each place are at most exponential in k, by the same lemma. If H(X) =0 all subtractions vanish, contradicting the product formula on one nonzero coordinate. Otherwise reduce η if necessary to make H(X) −η≥0.

Write q_{p}=p^{ep,k}. Since L_{p,k} is p-integral, a common denominator D_{p} in lowest terms is prime to p. Multiply by an integer multiple of D_{p}, between 1 and D_{p}q_{p}, congruent to 1modq_{p}. The resulting L^{′}_{p} is integral, is congruent to X^{k} modulo q_{p}, has unchanged geometric cost and still has real norm exp(O(k)) or smaller.

Let Q=∏_{p∈P}q_{p}, θ=2^{−j}, n=⌊θQ⌋. There are 0≤n_{p}<q_{p} such that n/Q−∑_{p}n_{p}/q_{p}∈ Z, by inverting Q/q_{p} modulo q_{p}. The formulas

```text
Z_{j}=(n/Q)X^{k}−∑(n_{p}/q_{p})L^{′}_{p},
∑ p∈P
D_{j}= (n_{p}/q_{p})L^{′}_{p}+(θ−n/Q)L_{∞,k}
p∈P
```

<!-- Source PDF page 8 -->

give an integral Z_{j} and a rational D_{j}. All multipliers in D_{j} have real absolute value at most one, so its real norm is at most exponential uniformly in j, and

```text
H(D_{j})≤k(H(X)−η)+Glog(1+|P|), F_{∞}(θX^{k}−Z_{j}−D_{j})≤e^{ka}/Q≤e^{−k(b−a)}.
```

The same calculation works for the empty product. Lemma 2.5 would give H(X) ≤ H(X) −η. This contradiction proves (2.3). Finally (2.3) implies (i) because at the finite places of an integral tensor all terms are nonpositive.

The use of fixed blocks in both directions explains the different uniformities. The gap a/(2L) in the modulus change is chosen after the block. The exponents bounding D_{j} in the last argument are fixed before the dyadic index is varied. The construction is related to the dyadic preorder of [7], which allows both divisible and small real errors with height constraints on restriction maps. Here the congruence in Theorem 2.2 is exact, the prescribed functional stays fixed, and a second integral array of arbitrary size is permitted.

Proposition 2.6 (The matrix constant). For two sites with R_{H} equal to ordinary rank one has u≥δ, with optimal coefficient one. In particular no positive constant times δ^{α}, α<1, is a universal lower bound in

Theorem 2.2 for functionals with this two-site normalization.

Proof. Put Q=p^{J}, r =rankX, s=rankB. Assume s≤r, the other case being immediate. Expand a nonzero r-minor of X=B+ (X−B) by columns. Each surviving term contains at least r−s columns divisible by Q, whereas Hadamard’s inequality bounds the absolute determinant by F_{∞}(X)^{r}. Thus Q^{r−s}≤F_{∞}(X)^{r}.

For n≥3 take N=p^{t}, Q=N^{n−1} and B_{ij}=−QN^{j−i} for 1≤i,j≤n. Take X_{ij}=B_{ij} for i>j and zero elsewhere. The arrays are integral and congruent modulo Q. Their ranks are 1 and n−1 respectively, while

```text
n∑−1
F_{∞}(X)^{2}/Q^{2}= (n−d)N^{−2d}.
d=1
```

At fixed n as t→∞ the size hypothesis holds and δ→1/(n−1)=u. Now let n increase.

For a general H, (2.6) gives u≥δ(log2)/3. The family in Theorem 2.2 gives the slightly stronger

```text
u≥δsup_{z>1}(logz)/(1+z)=(δ)/(z_{∗}), logz_{∗}=1+1/z_{∗}.
```

Indeed z^{δ}≥1+δlogz and differentiation gives the unique maximizer z_{∗}>1. The example determines the order at small gap, leaving the best general constant undetermined.
