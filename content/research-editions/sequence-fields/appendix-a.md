<!-- Source PDF page 60 -->

## A Two obstructions to choosing a direction

A.1 A fixed table of digits

Proposition A.1. Set n_{i}=⌊e^{Hi}⌋. Suppose for each index a table 0≤r_{i}(p) <p of integers is given at the primes in (n_{i},2n_{i}]. If D∈𝔤_{Q} satisfies Dp−r(p) ∈pA for every sequence of these primes, then D=0 and the entire table is zero on a large set.

Proof. The prime number theorem gives ≫n_{i}/logn_{i} primes in these intervals. Discard consecutive gaps above H_{i}^{2}, losing at most 1+n_{i}/H_{i}^{2} starting points. For a most frequent remaining gap d_{i}, the set S_{i} of starting points has log|S_{i}|=H_{i}+o(H_{i}). Then d=[d_{i}]∈k^{×} and α=Dd/d∈k. The additive map E(x) =Dx−αx has E(p) =E(q) when p∈S=[S_{i}] and q=p+d. Thus

```text
E(p)=r(p)+pa=r(q)+qb, a,b∈k,
```

by the bounds and the table hypothesis. The solution over k is unique since p/q has normalized height one. At each index choose a rational solution of pa−qb=r(q) −r(p) minimizing the maximum height, breaking ties by a fixed ordering. The choice b=0 gives a bound O(H_{i}), so the minimum exists by finiteness. On every sequence in S it has normalized height zero by comparison with representatives of the actual solution. Uniqueness therefore gives a single table computing E(p) on S.

For each 1≤T ≤e^{Hi/3} the integer sums s_{0}+s_{1}T+s_{2}T^{2}, s_{j} ∈S_{i}, have O(e^{5Hi/3}) possible values but exp(3H_{i}+o(H_{i})) triples. Choose a collision by a fixed rule. The difference polynomial has root T . Replace it by its derivative in the double-root case to obtain Q(Z) =∑Q_{j}Z^{j} with Q^{′}(T ) ≠0. Differentiation along any sequence T in these intervals gives

```text
∑
DT=−(_{j}T^{j}E(Q_{j}))/(Q^{′}(T))
```

since the correction is αQ(T ) =0. Every coefficient uses bounded integer combinations of the chosen primes, so this is a single indexwise rule with output heights O(H_{i}). It vanishes at one and has equal values at every successive pair on a large set. Otherwise a sequence of violating indices and witnesses would contradict D1=0 or D(T+1)=DT . Coordinatewise induction makes the rule zero. Every integer sequence of log size O(H_{i}) has a signed expansion with boundedly many digits in base ⌊e^{Hi/4}⌋. Both digits and base are killed, hence D=0 on K. A nonzero digit on a large set of indices would give by selection r(p)/p of denominator p, contrary to membership in A.

<!-- Source PDF page 61 -->

A.2 The cubic example

Theorem A.2. Every commuting family in 𝔤 kills a common b∈A with 1/2≤λ(b) ≤2. Under (R) there is a surjective Lie map 𝔤→𝔰𝔩_{2}(k).

Proof. Let α=√^{3}2 be the real root. Its polynomial is irreducible over K since a root would give rational roots on a large set. The three conjugate log norms on K(α) are finite on nonzero elements by the product and height bounds. By pigeonholing fractional parts and cancelling the gcd take coprime P_{i},Q_{i} with 1≤Q_{i}≤N_{i}=⌊e^{Hi}⌋, |P_{i}−αQ_{i}|≤1/N_{i}. Put r=λ(Q). The other two conjugates of the error have log norm r and the nonzero integer norm gives 1/2≤r≤1. Complete the column to

```text
( )
M=_{Q}^{P}_{Q}^{P2}_{2} ∈SL_{2}(A)
```

by choosing PQ_{2}≡1modQ with |Q_{2}|≤Q at the indices. Then P_{2}−αQ_{2}=((P−αQ)Q_{2}−1)/Q. The entries of vM, v=(1,−α), have log norm at most −r and those of M at most r. The same bounds hold after any D∈𝔤. Indeed extend D by separability to a normal closure of K(α)/K and extend the real valuation using the chosen real root for α. Lemma 7.1 expresses each logarithmic differential as an integral combination of logarithmic differentials from K. Evaluation on D thus has norm at most one. In this argument the algebraic constants have zero derivative.

Consequently N_{D} = M^{−1}DM lies in 𝔰𝔩_{2}(k). Indeed its entries are integral, and in each two-column determinant subtracting α times the lower row from the upper gives log norm at most zero. The trace vanishes by the determinant identity. As D kills k, N_{[D,E]}=[N_{D},N_{E}]. If a commuting family has zero image use b=Q. Otherwise take a nonzero image X, put J=^{(}_{−}^{0}_{1}^{1}_{0}^{)}, C=XJ and B=MCM^{t}. This is nonzero symmetric and every image Y in the family satisfies YC+CY^{t}=[Y,X]J=0, so all entries of B are killed. Now vBv^{t}≠0 by the cubic degree, and its log norm is at most −2r. Both other conjugates have log norm at most the largest entry log norm s of B. The field norm belongs to A\0, so s≥r. A maximizing entry works since s≤2r.

Under (R) the common constants of 𝔤 are k by relative algebraic closure. Dimensions zero and one of the image have just been excluded. A two-dimensional subalgebra preserves a k-line. Indeed independent X,Y cannot commute, since a nonscalar two by two matrix has a cyclic vector and hence centralizer kI+kX. For Z=[X,Y]=aX+bY ≠ 0 we have [X,Z]=bZ and [Y,Z]=−aZ. Taking the trace after multiplying by Z gives tr(Z^{2}) =0, so Z has rank one and its kernel is invariant. If w generates this line, every D takes Mw to a scalar multiple of itself. Its second component is nonzero, since the first minus α times the second has negative log norm and both are integral. Their ratio cannot belong to k, since a nonzero element of k(α) has log norm zero. This contradicts common constancy of the ratio, proving surjectivity.
