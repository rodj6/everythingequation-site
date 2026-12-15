<!-- Source PDF page 32 -->

## 9 Normalized connections and the central action

On a line over a point we choose a generator over A and a connection at the point extending over both rings. The logarithmic derivative of the generator, corrected by this connection, takes values in k. Its commutator records the curvature. We first obtain this identity without a separation hypothesis, then determine the image of the arithmetic derivations under a local separation hypothesis. For the classical geometry of connection torsors on complex tori see [32], and for the Poincaré pairing by curvature on universal vector extensions see

[33].

## 9.1 Existence and the bracket formula

Let Z be a torsor under a d-dimensional abelian variety B/k, V = Lie(B), and P∈Z(K) generic over k. Let L be a line on Z. Use local frames e_{j}=f_{ji}e_{i}. The cotangent bundle is canonically trivialized by invariant forms with fibre V^{∗}.

Proposition 9.1. The affine V^{∗}-torsor π : C(L) →Z obtained by the rule

```text
b_{j}=b_{i}−dlogf_{ji}
```

has a point b over P extending to both A and O, unique modulo V^{∗}(k). A generator m of the line pulled back to A exists and is unique modulo k^{×}. Both classes respect tensor products and pullback under equivariant maps of abelian torsors, using the cotangent map on covectors.

Proof. The base point extends to each ring by projectivity and primitive coordinates. The vector torsor has a section over either affine spectrum by vanishing of the first cohomology of a quasi-coherent sheaf there. Their difference over K is a vector whose coordinates can be written in A+O. Adjusting both sections gives agreement. Two choices differ in A∩O=k. The line over A is free by the Bézout property, and A^{×}=k^{×}. Tensoring and pulling back the displayed transition rule carry the extended sections to extended sections, proving the functorial assertions by uniqueness of the classes.

On C(L) put β_{i}=b_{i}(dπ), the tautological one-form in this chart. Then −β_{i} are connection coefficients on π^{∗}L, and ω=dβ_{i} is global. Thus the signed curvature convention here is the negative of the curvature of this connection. A vector written a_{i}e_{i} has covariant logarithmic differential dloga_{i}−β_{i}.

Proposition 9.2. Write m=a_{i}e_{i}(P ) in any frame at the generic point. For D,E∈𝔤 let v_{D} be the invariant velocity of P . Then v_{D}∈V (k) and

```text
h_{D}=Dloga_{i}−b_{i}(v_{D})∈k, (9.1)
[D,E]loga_{i}=ω_{b}(Db,Eb), [D,E]=DE−ED. (9.2)
```

Here Dlogu means Du/u, with no logarithm in K required.

Proof. Evaluation of the regular invariant forms over both rings gives the first assertion. The difference in (9.1) is unchanged by a frame change. In each localization of A use a frame at the centre, so a_{i} is a unit there and b_{i} is integral. The quotient rule shows that D preserves the localization. Over O choose a frame at that centre. The coefficient need no longer be a unit, but λ(Da_{i}) ≤λ(a_{i}) suffices. Intersect the two rings. Commuting the derivatives of loga_{i} now gives (Db_{i})(v_{E}) − (Eb_{i})(v_{D}) since D,E kill the constants and the invariant fields on the base commute. This is the right side of (9.2), as the invariant one-forms are closed.

## 9.2 Size of the central quotient

Write ϕ_{L}(x) =t^{∗}_{x}L⊗L^{−1} in Pic^{0}Z =B^{∨}, r=rank(dϕ_{L}) and U = (kerdϕ_{L})^{⊥} ⊂V^{∗}. We allow ϕ_{L} to be degenerate. For a torsor under a smooth commutative group we identify each tangent space with the Lie algebra of its translation group by translation.

Theorem 9.3. The normalized b lies in a reduction C^{′}⊂C(L) to a U-torsor over Z. This is a torsor under a commutative vector extension of B by U. The form ω|_{C}′ is invariant of rank2r. Every commutator kills k(P,b), and when r=0 it also kills a_{i}. Assume in addition that 𝔤 separates the differentials of k(P,b)/k. Then b is generic on C^{′}, trdeg_{k}k(P,b) =d+r, and the attainable invariant velocities are its entire translation Lie algebra over k. If r>0, the coefficient a_{i} is transcendental over k(P,b) and the image of 𝔤 on k(P,b,a_{i}) is isomorphic to a Heisenberg algebra of dimension 2r+1 times an abelian algebra of dimension d−r.

<!-- Source PDF page 33 -->

Proof. The translation group. First work over a finite Galois extension supplying an origin on Z and one above it on the vector torsor. The class of a vector torsor in H^{1}(B,𝒪_{B}) ⊗V^{∗} pulls back by addition to the sum of its two pullbacks, by Künneth and restriction to the axes. The resulting isomorphism from the contracted sum to the pullback by addition is unique after fixing its value at the origins, since regular functions on the proper product are constant. The resulting addition is associative and commutative with the given unit by the same uniqueness on products. Inverses are obtained by solving the translation equation on the opposite fibre, a regular operation since in local coordinates the equation is affine with linear part the identity. If the new origin upstairs is c, the new addition is (x,y) ↦→x+y−c by the same uniqueness. The group of translations acting on the space is therefore independent of the origins. The identifications for different choices compose, giving Galois descent of the acting group, its action and the space of invariant forms. In particular, the vector torsor is also a torsor under this commutative group over k.

Pushing C(L) out by evaluation at v∈V gives the class dϕ_{L}(v) in H^{1}(Z,𝒪_{Z}) under the tangent description of Pic^{0}. In fact the difference of the two local zero sections, j minus i in the i chart, is vlogf_{ji}. These are precisely the first-order coefficients of t^{∗}_{ϵv}L⊗L^{−1}, with ϵ^{2}=0. All functionals on V^{∗}/U therefore annihilate the class, so C(L)/U is a trivial vector torsor on Z, already over k. Choose such a trivialization. The vector coordinate of b belongs to both rings, so is constant. Its fibre C^{′} contains both extensions of b. Applying the preceding construction to this U-torsor gives its translation group G in an exact sequence

```text
0−→U−→G−→B−→0.
```

Extending the structure group from U to V^{∗} recovers C(L). Consequently the class of C^{′} defines the injective map

```text
U^{∗}=V/kerdϕ_{L}−→H^{1}(Z,𝒪_{Z})
```

induced by dϕ_{L}. It stays injective after scalar extension.

The rank of the form. Vertical translation adds a closed invariant base form to β_{i}, so ω is vertically invariant. Evaluations on invariant fields of C^{′} therefore descend to regular functions on proper Z and are constant. The vertical directions pair with V by evaluation. Indeed contraction by u∈U sends dβ_{i} to π^{∗}u. Thus a basis of U and lifts of r base directions dual to it span a nondegenerate 2r-space. For the opposite bound pass to an algebraic closure and restrict to a translate of the connected kernel B_{0} of ϕ_{L}. The restricted line is algebraically trivial since its associated homomorphism vanishes [37, 36]. A rigidification makes its nonzero vectors a commutative extension by G_{m}. A splitting of the Lie sequence gives an invariant flat connection, the bracket being zero. All regular connections on this line are flat since their differences are global one-forms on a proper abelian torsor, hence closed. The restriction map of the connection torsors sends C^{′} over this translate to a section since U annihilates Lie B_{0}=kerdϕ_{L} in characteristic zero. The tautological form in a restricted frame is the restriction of β_{i}. The restricted two-form is therefore the negative curvature of that section, pulled back from the translate. Thus ω vanishes on the inverse image of kerdϕ_{L} in the tangent space of C^{′}. This isotropic space has codimension r, proving the upper bound.

The arithmetic image. Every invariant velocity of b is k-valued by regularity on both extensions. The invariant forms are closed because G is commutative. Evaluating their exterior derivatives on D,E therefore shows that every commutator kills b. For r=0 the result for a_{i} follows at once from (9.2).

Now assume separation on k(P,b). Let Y be the locus of b in C^{′} and put s=dimY . It is geometrically integral since k is relatively algebraically closed in K. At the generic point of Y the velocities span its tangent space over K by separation. Their coordinates belong to k, so the translated tangent space is the scalar extension of a fixed s-plane in Lie G. This gives the same plane on a dense smooth open, by the equations of the Grassmannian. Over k^{¯} the difference map Y ×Y →G has generic differential of ranks. In characteristic zero its image closure J has dimension s. For each geometric y∈Y , the closed translate Y −y has this dimension, hence equals the irreducible J. It follows that J−J=J and Y is a coset of this subgroup.

The subgroup projects onto B since its image contains a translate of the dense projection of Y . Indeed a dense constructible subgroup contains a nonempty open set, so it is the full group by intersecting translates of that open set. Its kernel U^{′}⊂U_{k}¯ is a vector subspace in characteristic zero. The isomorphism J/U^{′}≃B_{k}¯ supplies a splitting of G_{k}¯/U^{′}→B_{k}¯. Choosing an origin on C_{k¯}^{′} identifies the torsor class with the class of the extension over the base. Thus every functional on U_{k}¯ vanishing on U^{′} kills that class. Injectivity proved above forces U^{′}=U_{k}¯. Hence Y =C^{′}, s=d+r, and the k-space of velocities is all of Lie G.

If r>0, equation (9.2) now produces every central logarithmic velocity by commutators killing k(P,b). An algebraic a_{i} would be killed by them by separability. The field including a_{i} is stable since invariant fields are defined over k and Da_{i}=a_{i}(b_{i}(v_{D}) +h_{D}). A restriction of a derivation to it is determined by the invariant

<!-- Source PDF page 34 -->

velocity on C^{′} and h_{D}. Their joint image is the whole direct sum as a vector space, with bracket given in the last coordinate by ω. Splitting the alternating space into a symplectic part and its radical gives the stated Lie algebra.

The rankr has a separate test using only degrees. For a generic point P of B, take H a symmetric very ample line and ψ : B^{∨}→B with ϕ_{H}ψ=[m], m>0. Put T_{L}=ψϕ_{L}. Then for F∈End_{k}B,

```text
ϕ_{L}F=0 ⇐⇒ b_{L}(FP,GP)=0 foreveryG∈End_{k}B. (9.3)
```

Here b_{L} is still the difference of heights for an arbitrary L. Indeed mb_{L}(FP,GP ) =b_{H}(T_{L}FP,GP ) by symmetry of the difference line and the two laws. With G=T_{L}F the latter is 2h^{∗}_{H}(T_{L}FP ), positive for a nonzero homomorphism T_{L}F by genericity. The converse uses rigidification. The largest dimension of F (B) among the vanishing rows is dimkerϕ_{L}. Indeed let i : B_{0} ↪→B denote the connected kernel. Then i^{∨}ϕ_{H}i is the polarization of i^{∗}H, an isogeny. Thus i^{∨}ϕ_{H} maps onto B_{0}^{∨}. Composing it with a quasi-inverse isogeny to B_{0} and then with i gives an endomorphism over k with image B_{0}. This is the required case of Poincaré reducibility. Thus the geometric rank2r can be read using degrees without first exhibiting the full arithmetic action.

9.3 An elliptic denominator

Take E : y^{2}=x^{3}+Ax+B with fixed integral coefficients, nonsingular, writing A,B only in this subsection for the coefficients. To avoid confusion denote the sequence ring by A_{int}. Let P= (x,y) ∈E(K) \E(k). This is a generic point since k is relatively algebraically closed in K. At each good index choose the least positive integer q with q^{2}x,q^{3}y integral and write

```text
x=M/q^{2}, y=N/q^{3}, q>0, 0≤u<q, uM≡−N (modq), z=u/q.
```

Indeed at a prime with negative x-order, 2v_{p}(y) =3v_{p}(x), and at other primes y is integral. In particular

```text
gcd(q,M)=gcd(q,N)=1.
```

Proposition 9.4. Assume (R). The inverse origin line L=𝒪_{E}(−[0_{E}]) has normalized coordinates z,q as above in its inverse meromorphic frame. The restriction to k(P,z,q) gives all triples (v,c,h) ∈k^{3}, acting by

```text
Dx=2vy, Dy=v(3x^{2}+A),
Dz=−vx+c, Dlogq=vz+h. (9.4)
```

The bracket on triples is (0,0,v^{′}c−vc^{′}). Both z over k(P ) and q over k(P,z) are transcendental, and

```text
λ(q)=h^{∗}_{𝒪E([0E])}(P).
```

Proof. Set δx=2y, δy=3x^{2}+A, so dx/(2y) is dual to δ. In the inverse of the canonical section use coordinate q on the line. At 0_{E} change frame by τ =−x/y, a local parameter. There q/τ is a unit, since at p|q the order of τ equals that of q. Away from that centre q is a unit. Over A_{int} the primitive plane coordinates are

[Mq : N : q^{3}], and a prime of A_{int} containing q contains neither M nor N. On its local ring q/τ =−N/M. The normalized degree follows since h^{∗}(x) =2h^{∗}_{𝒪E([0E])}(P ) by the pole divisor and λ(x) =0 by Theorem 8.5, so h^{∗}(x) =2λ(q).

Use the affine covector coordinate z in the invariant frame. At the origin the new coordinate is z−δlogτ. It is integral there because

```text
z+y/x=(uM+N)/(qM), δlogτ+y/x=(2Ax+3B)/(xy),
```

the second expression being regular at the origin. Elsewhere z is integral at finite centres, and 0≤z<1 at the representatives gives z∈O. The norm centre is affine since λ(x) =0 and the equation bounds y there. This proves the claimed simultaneous normalization.

The invariant velocity gives v∈k. Away from the origin Dz+vx is integral. At the origin use δ(y/x) = x−A/x−2B/x^{2} and differentiate z+y/x to obtain the same integrality. At the norm centre the expression is bounded, hence c=Dz+vx∈k. Equation (9.1) supplies the final equation. For this line d=r=1, since the origin polarization is principal. Theorem 9.3 gives transcendence and the full three-dimensional image. Substitution into (9.4) gives the stated bracket, including the sign.

Choose lifts X,Y,Z_{0} of the v,c,h basis in this order. They satisfy [Y,X]=Z_{0} on this field. The first coefficients are

```text
Xq=u, X^{2}q=(u^{2}−M)/q, X^{3}q=(u^{3}−3Mu−2N)/q^{2}.
```

<!-- Source PDF page 35 -->

All X^{j}q lie in A_{int} and have λ at most λ(q). For the formal power series Q(T ) =exp(TX)q, with logQ denoting log(Q/q) under differentiation, one has

```text
−(logQ)^{′′}=exp(TX)x, QQ^{(4)}−4Q^{′}Q^{′′′}+3(Q^{′′})^{2}=−2AQ^{2}, YQ=TQ.
```

Indeed the logarithmic first derivative is exp(TX)z, X^{2}x=6x^{2}+2A, and division of the left side of the fourth-order identity by Q^{2} gives (logQ)^{(4)}+6((logQ)^{′′})^{2}. The bracket gives the last equality since Yq=0 and Z_{0}q=q. No analytic convergence or canonical choice of lift is required.

## 9.4 Finite commutator and period sign

Return to an abelian variety B with a rigidified line L. Use positive translations acting on vectors, and put M=δL.

Proposition 9.5. For x,y∈B[n] the commutator of lifts of translation on L^{⊗n}, in order T_{x}T_{y}T_{x}^{−1}T_{y}^{−1}, equals w_{n}(x,ϕ_{L}(y)). On any complex realization of the finite data, let x=u/n, y=v/n for periods u,v. Then this equals

```text
( ∫ )
exp (1)/(n)_{u,v}ω ,
```

where the integral is over a smooth section of C(L) on the oriented period torus parametrized by (u,v).

Proof. Since B[n] is finite étale it suffices to check the pairing on geometric points. On M(z,x)^{⊗n} let τ_{x}(z) map to one under multiplication by n in the second variable. Together with a fixed nonzero vector of L^{⊗}_{x}^{n} it gives a lift on fibres by the definition of δL. The ratio of the two compositions is constant by properness, and at the origin it is τ_{x}(y)/τ_{y}(x). By symmetry of M these are respectively inverse images of one by the first and second trivializations of M(x,y)^{⊗n}. This gives t_{2}/t_{1}, independently of the chosen constant vectors.

Descend the finite geometric data to a finitely generated subfield and embed it in C. Use Appell–Humbert coordinates [31, pp. 23–44] with Hermitian form H linear in its second entry, absorbing π into H. The factor of automorphy for a period u is a constant times expH(u,z). A vector coefficient transforms by this factor, so the covector coordinate transforms by addition of H(u,−). Thus b=H(z,−) gives a smooth section. Integrating dβ there gives H(u,v) −H(v,u), independent of section by affine homotopy. On L^{⊗n} the factor expH(u,z) lifts translation by u/n, because exp(H(u,l) −H(l,u))=1 for every period l by integrality. Comparing the two compositions gives the exponential of the claimed period divided by n.

In the mixed line M(x,−) with x = u/n, the cubical metric on the cover frame has squared norm exp(−H(x,z) −H(z,x)). Its Chern connection has one-form −H(x,dz), and the inverse transition around v contributes exp(−H(v,x)). Thus the holonomy is the same signed character. Tensor power a multiplies the period by a and raises the character to that power. For 𝒫 on B×B^{∨}, the associated homomorphism exchanges the factors by biduality, so the commutator at (x,ξ), (y,η) is w_{n}(x,η)/w_{n}(y,ξ), interchanging the two laws in the second term. The comparison uses the integral line class and the labelled periods. It gives no exponential map on the k-valued arithmetic velocities. Even the isomorphism type of a nondegenerate Heisenberg algebra forgets the integral power.

Sections H.2–H.4 compare the oriented character with the scalar circle spectrum and extend the inversion example of [44, Theorem 11.2 and Corollary 11.3]. The sign of the split-level additive character in the author’s account of Dirichlet GRH [50, §6.3] served as an earlier benchmark for orientation. The calculation here concerns the labelled periods of the line bundle.
