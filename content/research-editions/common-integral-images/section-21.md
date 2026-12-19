On split thickness-one genus-two families, Theorem 21.2 and Lemma 21.3 construct all four marked-period comparisons functorially via prismatic root descent and an integral nodal frame comparison. Propositions 21.4 and 21.5 supply division-kernel interpolation and the one-line inverse for embedded return circuits, while recording the open boundary between period geometry and uniform motion.

What does the construction give on forgetting its witness? In the public measured definition of ULAM.AI [49, Def. 5.3], the extra condition is dimension invariance under Frobenius on the coefficients of an algebraically closed residue field. For a matrix with entries in one finite extension this automorphism is a common change of basis on the restriction of scalars, preserving the repeated source. Completion preserves its dimension. For the other conditions use the rational and residue labelled field systems, generated density, disjoint product and normalized copies of Section 2. The lattice scaling is $\tau_{-s}$ on full lattices and $\tau_s$ on comparison spaces. The floor, both tails and compatible truncations give the specified domain and local metric; the ordered insertion inequality supplies its full-entropy bound. This proves the forgetful comparison [5, Prop. 40.1]. It supplies no reverse functor. Scholze's discussion [50] distinguishes the released proof from the definition that motivated it. Nor does a Witt formula alone identify these objects with jet spaces or prisms [34, 35].

The genus-two example $y^2+y=x^5-3x^3+2x$ used for the last clause of Theorem 19.1 is also a concrete test for a different geometric construction. Let $W_\infty$ be its point at infinity, $J=\operatorname{Jac}C$ with its based theta polarization $\lambda$, and $y_*=\lambda([(1,0)-W_\infty])$. Use $a\in\Z$ for the extension power, $P_{\rm disc}$ for an affine point in a disc experiment, and keep $W_\infty$ for the base point. A change of $P_{\rm disc}$ is not multiplication of the extension class by $a$. On the specific period base with log primes $\Sigma=\{43,223\}$, [5, Def. A130.1, Thm. A130.2] constructs

$0\longrightarrow\mathcal P_J\longrightarrow\mathcal N_a
                  \longrightarrow\mathcal T\longrightarrow0
 \qquad(\text{ranks }4,5,1).$

At both log primes the curve has one split thickness-one node and trivial component group. Extend the marked point in the identity component of the Néron model. The exponential kernel supplies the Betti lattice, divisions supply its arithmetic comparisons, and the generic arithmetic middle lattice is dual to the full Tate lattice of the extension by $\mathbb G_m$ for $a y_*$. The outgoing lattice is the dual Lie lattice. Patching its crystalline overlaps, logarithmically at $\Sigma$, gives two unit and three simple modification factors, determinant $\mathcal T^3$ and index $n^3$ on the integer chart. Ordinary crystalline coefficients cannot replace the log ones there with these generic representations. At $a=0$ the axis frame splits. At $a\ne0$ the local rational Tate extensions are nonsplit, the integral comparison endomorphisms are $\Z$, and the Betti lattice with arithmetic comparison and torus orientation recovers the polarized surface and its mark in the specified class. With fixed ends and zero splitting the normalized additive families in that comparison category are indexed by the integer; distinguishing the powers uses the nontorsion reference.

[Figure: Diamond diagram of the marked period comparison on its period base: starting from a y_* on the polarized Jacobian, the upper branch passes through the Betti exponential kernel and integral divisions while the lower branch passes through the dual Lie lattice with logarithmic crystals at 43 and 223, both mapping to the sequence P_J -> N_a -> T with index n^3 on Z_n.]

Figure 6. The marked comparison on its period base. Theorem 21.2 derives both legs and their arithmetic overlap patching functorially from the rational curve equations and ordinary prismatic Dieudonné theory, while the five-coordinate congruence circuit of Section 11 realizes the resulting embedded return lattices given the Frobenius transports.

21.1 Functorial construction of the four comparisons on split thickness-one families

The period construction on a single curve can be upgraded to a functorial derivation of all four comparisons , division, Betti, outgoing/divided-power, and log-crystalline , without taking Betti, Galois, or semistable comparison maps as inputs. The key new step is an ordinary Dieudonné evaluation on roots of a log-unit ratio of lifts (Lemma 21.3), which produces the logarithmic transition cocycle at split thickness-one nodes directly from flat descent. First we show how the point-derived subclass of marked curves arises functorially from framed tricanonical subspaces (while Theorem 21.2 retains arbitrary integral dual Jacobian marks $y\in X(\Z)$ in full generality), and we record the universal obstruction against choosing a nonzero mark without an extra point.

Proposition 21.1 (Framed tricanonical subjects and universal mark freedom)

Work over characteristic zero.

(1) For a smooth genus-two curve $C$ with $V=H^0(3K_C)$, retain the framed quadric kernel

$I_2=\ker\bigl(\operatorname{Sym}^2 V\longrightarrow H^0(6K_C)\bigr)$

together with the evaluation lines in $V^\vee$ of a Weierstrass point $W$ and a second point $P$ (observable as framed subjects by neutral column-membership tests or by the calibrated shear experiment of Section 13 on saturated lattices). The groupoid of attained framed records modulo projectivities is equivalent to the groupoid of tricanonically presented pointed genus-two curves $(C,W,P)$. Translating degree-one effective divisors by $W$ fixes the principal Jacobian polarization, and nonzero frames of the normalized mixed theta line at $a\lambda[P-W]$ supply the oriented scalar action (dual frames reversing the orientation).

(2) On the universal characteristic-zero moduli of smooth genus-two curves equipped with a Weierstrass section $W$ and $r$ ordered additional points $P_1,\dots,P_r$, every algebraic base-change natural Jacobian section has the form $\sum_{i=1}^r a_i[P_i-W]$ with fixed integers $a_i\in\Z$. In particular, at $r=0$ there is no universal nonzero choice; at $r=1$ a primitive rule still leaves a sign; and on an unframed split torus, inversion acts freely on orientations with no commuting canonical section.

Proof

For (1), over a splitting field the hyperelliptic double cover has structure algebra $\mathcal O\oplus\mathcal O(-3)$ on $\mathbb P^1$ with $K_C$ the pullback of $\mathcal O(1)$. The four cubics and the covering variable $z$ give the five coordinates of $V$; their symmetric squares span the seven sextics and four cubics times $z$, dimension $11$ out of $15$. The four independent quadrics in $I_2$ are the three Hankel minors cutting out the cone over the twisted cubic together with $z^2=F_6$ expressing the branch sextic in the cubics. Solving the minors on the two end charts recovers the double cover scheme-theoretically, while $z^2=F_6$ excludes the vertex; field descent gives scheme equality over the base field. Every curve automorphism extends via the complete linear system $|3K_C|$, and any projectivity fixing $C$ pointwise is scalar because an irreducible spanning curve cannot lie in a finite union of proper eigenspaces. Marked evaluation lines transport functorially, giving the groupoid equivalence and the framed theta-line construction.

For (2), work over the generic pointed curve with $W$ and vary $P_1,\dots,P_r$. By Weil extension to an abelian variety, the rule extends to a morphism $C^r\to J$; subtracting its value at $W^r$ and applying the Albanese universal property of a product of pointed curves splits it into a constant in $J$ plus $r$ geometric endomorphisms of $J$. The generic quintic with independent roots dominates this moduli problem and has Galois group $S_5$, so Zarhin's theorem [46, Thm. 2.1] forces $\operatorname{End}_{\bar K}(J)=\Z$. The constant at $W^r$ is fixed by the hyperelliptic involution, hence $2$-torsion; representing $2$-torsion classes by their unique even subsets of the five finite branch points leaves no nonempty $S_5$-invariant class, so the constant vanishes. Irreducibility and separatedness extend the identity globally, and varying one point at a time gives independence of the $a_i$.

Theorem 21.2 (Functorial marked-period comparison)

Consider smooth pointed genus-two curves over $\Q$ with good reduction outside irreducible one-node fibres, each split of thickness one at an odd prime, on a proper regular semistable model. Set $A=J$, let $X=\mathcal A^{t,0}$ be the identity component of the dual Néron model, and fix an integral mark $ay$ with $y\in X(\Z)$ and $a\in\Z$ together with an oriented $\mathbb G_m$. From the supplied rational curve equations, polarization, mark, test fields, ground traits with standard uniformizer $p$, bounded prism tests, and strict log base $1\mapsto p$ at the nodal primes (summarized in the table below), one derives , without inputting Betti, Galois, or semistable comparison maps , the contravariant sequence

$0\longrightarrow\mathcal P_A\longrightarrow\mathcal N_a
  \longrightarrow\mathcal T\longrightarrow 0
 \qquad(\text{ranks }4,5,1)$

carrying all four compatible comparison isomorphisms: (i) finite étale division Hopf algebras with transition maps, continuous geometric fibre action, and the integral dual Tate system; (ii) integral Betti local system, complex conjugation, Betti–division isomorphism, and Betti–de Rham integration isomorphism without meromorphic continuation; (iii) filtered outgoing, divided-power (PD), and invariant-Witt isomorphisms at good primes; and (iv) log-crystalline comparisons at every nodal prime, where on each prism with local divisor $j$ the middle linearized Frobenius has local type $(0,0,1,1,1)$ (two unit blocks and three $j$ blocks). On integer charts the return index is $n^3$. At $a=0$ the sequence splits canonically; whenever $ay$ is nontorsion, the rational sequence is nonsplit even locally on $G_{\Q_\ell}$ at every coefficient prime $\ell$. All overlaps are compatible, and the construction is functorial on varying arithmetic fibres and relative in the mark over $X$ (formally completed at each prime): it respects maps of marked extensions, restrictions of test rings and fields, and pullback of the parameter (meaning pullback of models and log charts without renormalizing a ramified uniformizer), and locally works in smooth families of good abelian schemes or with a split rank-one Raynaud presentation over a fixed log trait.

Supplied data | 
Derived output |

Rational equations of the pointed curve, theta polarization, dual point $y$, integer $a$, oriented $\mathbb G_m$ | 
Rigidified extension, finite division Hopf algebras with transitions, continuous geometric fibre action, integral dual Tate system |

Complex and arithmetic test fields with structure maps | 
Integral Betti local system, conjugation, Betti–division and Betti–de Rham integration isomorphisms |

Ground traits, uniformizer $p$, bounded prism tests, strict log base $1\mapsto p$ at nodal primes | 
Unit-period $p$-divisible groups, Frobenius modules, log descent cocycle, filtered outgoing, PD and invariant-Witt isomorphisms |

Integral images, inverse images, prime preparations, finitely presented coefficient algebras and limits | 
Integral congruence circuit for each embedded return lattice $A_p^k D_p$, recovering its position as well as its index $n^3$ |

Before assembling the global proof, we isolate the prismatic root-descent lemma that constructs the logarithmic transition cocycle from ordinary Anschütz–Le Bras Dieudonné theory [37]. For a $p$-divisible group $H$, write

$M(H)=v^*\mathcal{E}\mathrm{xt}^1_{\rm qsyn}(H,\mathcal O^{\rm pris}),
 \qquad \mathbf 1=M(\Q_p/\Z_p),
 \qquad \mathcal T=M(\mu_{p^\infty}),$

whose ground crystalline Frobenii are $1$ and $p$, respectively.

Lemma 21.3 (Prismatic root-descent lemma)

On a bounded prism $(B,I)$ receiving the Breuil–Kisin chart $u$, let $z\in B^\times$ satisfy $\delta z=0$ and $z\equiv 1\bmod I$. Then there is a natural homomorphism

$c_B(z)\colon\mathcal T_B\longrightarrow\mathbf 1_B,
 \qquad \varphi^*c_B(z)\equiv 0\bmod I,$

sending products in $z$ to sums in $c_B(z)$. On a Witt chart for $z=[\epsilon]$, $c_B(z)$ evaluates on the compatible roots of unity $((\epsilon^{1/p^r})^\sharp)_r$.

Proof

Adjoin $z_0=z$, $z_{r+1}^p=z_r$, $\delta z_r=0$ and complete at $(p,I)$. Each successive monic free extension preserves the Cartier divisor and the bound on $p$-torsion modulo $I$, and the $\delta$-relations are consistent by the product rule, so this is a completely faithfully flat prism extension. Modulo $I$, the elements $\bar z_r$ define a homomorphism $\alpha\colon\Q_p/\Z_p\to\mu_{p^\infty}$, yielding $M(\alpha)$ by pullback of the universal map from

$R=\Z_p[\Q_p/\Z_p]^\wedge_p
  =\Z_p[x_r:r\ge 0]^\wedge_p/(x_0-1,\,x_{r+1}^p-x_r)$

(with completed relations, sending $x_r\mapsto\bar z_r$). As the derived $p$-completion of a filtered union of flat monic complete intersections, $R$ is $p$-flat quasi-syntomic; pulling back from $R$ therefore handles arbitrary bounded test prisms even when $B/I$ is not quasi-syntomic.

On the double overlap of this cover, two root systems differ by units $w_r$ obeying the same relations $w_0=1$, $w_{r+1}^p=w_r$, $\delta w_r=0$ in the prism itself. Equip $R$ with the Frobenius lift $x_r\mapsto x_r^p$. The lifted difference system factors through the prism $(R[[u]],(u-p))$ via $x_r\mapsto w_r$ and the given chart $u$; let $f\colon\mathcal T\to\mathbf 1$ be the universal map on $(R[[u]],(u-p))$. At $u=0$ the parameter is $R\to R/p$. The identity PD comparison for $R\to R$ (Step 2 below, applied via [37, Lem. 4.3.3 (published Lem. 4.45)] and [40, Ch. IV]) sees the Frobenius-twisted parameter $x_r^p$, which represents $p\alpha$, and therefore computes $p f(0)$. On dual Lie modules of universal vector extensions, the lifted character over $R$ vanishes because its source is purely $\mathrm{Fil}^1$ while its target has $\mathrm{Fil}^1=0$ (so $\operatorname{Lie}E(\alpha)=0$). Hence $p f(0)=0$, which implies $f(0)=0$ by $p$-flatness of $R$. Inductively, if $f\in u^m R[[u]]$ for some $m\ge 1$, then Frobenius compatibility yields

$f F_{\mathcal T}=F_{\mathbf 1}\varphi^*f\in u^{pm}R[[u]].$

Here $F_{\mathcal T}$ is a unit times $u-p$, which is a non-zero-divisor modulo $u^{pm}$ by $p$-flatness of $R$. Thus $f\in u^{pm}R[[u]]$, and iterating forces $f=0$.

This proves faithfully flat descent of $c_B(z)$. Comparing on common root towers establishes additivity in products and base change; the same Frobenius relation gives $\varphi^*c_B(z)\equiv 0\bmod I$. On $A_{\inf}$, taking actual Teichmüller roots $([\epsilon^{1/p^r}])_r$ and applying the geometric Witt evaluation of Step 2 gives the stated evaluation on $((\epsilon^{1/p^r})^\sharp)_r$.

Proof of Theorem 21.2

We construct the four comparisons in four steps.

Step 1: Rigidified extension, division covers, Betti lattice, and integration. Form the normalized Poincaré line $P$ via the rigidified Picard functor and set $G=P(-,ay)^\times$ with the first biextension law (equivalently, pull back the mixed theta line by the polarization identification), using Picard representability, biduality, the theorem of the cube, and the Néron mapping and biextension prolongation theorems [43, Exposés VIII–IX]. At every nodal prime the dual graph has a single loop with pairing $(1)$, so the component group vanishes and rational marks extend to $X(\Z)$. Let $E_A$ be the bundle of normalized frames of $P(x,-)$ on the first neighbourhood $X_1$ of zero in $X$, where frame differences are $1+\eta$ with $\eta\in\omega_X$, and put

$G^\natural=G\times_A E_A,\qquad
 D=(\operatorname{Lie}G^\natural)^\vee,\qquad
 \mathrm{Fil}^1 D=\omega_G,$

using identity models integrally (the vector part uses the unit Poincaré bundle $P$ even at $a=0$). Smoothness gives the dual tangent sequence with quotient generated by $d\log$ and filtered ranks $2,3,1$.

At level $m$, imposing $[m]x=0$ and $[m]_1 l=1$ on a frame $l$ over $x$ (via the axis trivialization) constructs the Hopf algebra of $G[m]$, finite étale of degree $m^5$ in characteristic zero and a $\mu_m$-torsor over $A[m]$. Geometric algebra maps out of this Hopf algebra with postcomposition on values and transitions $[m'/m]$ ($m\mid m'$) define the continuous fibre action before taking the inverse limit and integral dual (equivalently via a finite splitting algebra and primitive idempotents at each level, with no choice of matrices for an absolute Galois group).

Over $\mathbb C$, let $L=\pi_1(G(\mathbb C),1)$ be the abelian group of based homotopy classes of loops in $G(\mathbb C)$ (constructible from the real polynomial equations by semialgebraic triangulation and cellular $H_1$). Because the complex Lie group exponential is a covering map, compact $A(\mathbb C)$ has full rank-four kernel, and the torus fibration yields $0\to 2\pi i\Z\to L\to L_A\to 0$ since $\pi_2(A)=0$. Lifting each loop through $[m]$ starting at $1$ and taking its endpoint yields the covering isomorphism

$L/mL\xrightarrow{\;\sim\;} G[m](\mathbb C),$

sending the positive torus loop to $\exp(2\pi i/m)$. Uniqueness of path lifting gives all divisibility, transport, and complex conjugation squares, and dualizing yields the Betti restriction and profinite comparison.

To construct Betti–de Rham integration without inputting a period matrix or meromorphic continuation, lift loops in $G(\mathbb C)$ to closed loops in $G^\natural(\mathbb C)$ (the vector fibres are contractible) and integrate invariant differentials, obtaining $D_{\mathbb C}\to L_{\mathbb C}^\vee$. A differential with zero periods integrates to a holomorphic additive character killing $\mathbb C^\times$, hence factoring through $E_A$. Its restriction $\xi$ to the vector kernel trivializes the pushout of $E_A$ by $\xi$ as a holomorphic additive torsor, whose class is up to sign $d_0(X\to\operatorname{Pic}^0 A)(\xi)$ (obtained by differentiating transition functions of $P$ on the second first neighbourhood). By biduality, the Picard tangent formula, and GAGA (identifying coherent $H^1$'s), this differential is an isomorphism, forcing $\xi=0$; compactness then kills the remaining character on $A(\mathbb C)$. Since both spaces have rank five, integration is an isomorphism and evaluates $d\log$ on the axis to $2\pi i$.

Step 2: Ordinary prismatic Dieudonné operation at good primes. For a $p$-divisible group $H$, evaluate the contravariant Anschütz–Le Bras functor $M(H)=v^*\mathcal{E}\mathrm{xt}^1_{\rm qsyn}(H,\mathcal O^{\rm pris})$ on the quasi-regular semiperfectoid basis via the initial prism of the quotient ring [35, §7], with Frobenius acting on coefficients and homomorphisms acting by pullback of extensions (presented concretely by additive torsors over $H[p^r]$ with associative symmetric sum, unit, and coherent restriction isomorphisms, modulo isomorphism and sheafification). Base change, exactness, finite projectivity, height one, crystalline evaluation, and geometric Tate evaluation are given by [37, §§4.1–4.3, 4.6–4.7, 5.4], fixing four functorial comparison maps. (a) PD / crystalline evaluation: For a $p$-flat complete $\delta$-ring $S$ with quasi-syntomic PD quotient $Q$, the map $h\colon Q\to S/p$, $\bar s\mapsto\varphi(s)\bmod p$ (well-defined by $z^p=p!\gamma_p(z)$ on the PD kernel), combined with crystalline specialization [37, Lem. 4.3.3 (published Lem. 4.45)] and the universal vector extension theorem [40, Ch. IV], [41, §§3.3, 5.3], [42, §3.2] at identity thickenings modulo $p^b$ and inverse limit, gives natural isomorphisms

$M(H)_{S,p,x_h}\otimes Q
  \longrightarrow \mathbb D^*(H_x)(S)\otimes Q
  \longrightarrow (\operatorname{Lie}E(H_x))^\vee$

(dual to the covariant Lie functor, with torus form $d\log$, preserving $\omega_H$). (b) Transversal outgoing evaluation: For an oriented transversal prism $(B,j)$ with $p$-flat quasi-syntomic $R=B/j$, adjoining $j_{i+1}=j_i^p/p$ ($j_0=j$) constructs the completed PD envelope $P_B$ preserving $p$-flatness, with unit $\varphi(j)/p=\delta j+j^p/p$; composing $B\xrightarrow{\varphi}P_B$ with the PD evaluation for $P_B\to R$ yields $\varphi^*M_B\otimes R\simeq(\operatorname{Lie}E(H_R))^\vee$. (c) Bounded tests and crystalline overlap: On an arbitrary bounded test, pull this arrow back from the free $(p,j)$-completed $\delta$-prism on $j$ with $\delta j$ inverted and lifts of smooth coordinates (with the given étale coordinate extension); two choices compare by adjoining a free invertible multiplier for $j$ and free variables for coordinate-lift differences divided by $j$ (étale maps lift uniquely), giving independence and naturality. On a crystalline record, lifting smooth coordinates to $S$ (the PD kernel is nil modulo $p$) reduces to the free $p$-completed lift $V$ with identity quotient; mapping $j\mapsto p$ from the free transversal prism extends on PD envelopes by canonical powers of $p$, so the outgoing arrow is the $h$-pullback of the PD arrow without requiring a Frobenius lift on $Q$. (d) Geometric Witt evaluation: Any $v\in T_p H$ extends levelwise over $\mathcal O_C$ to $\Q_p/\Z_p\to H$; contravariant Ext evaluation gives the isomorphism $M(H)_{W(C^\flat)}\xrightarrow{\sim}\operatorname{Hom}(T_p H,W(C^\flat))$ of [37, Prop. 5.4.2–3], with invariant scalars $\Z_p$ and inverse comparison obeying $F\varphi(P)=P$.

To verify the local block type, note that on $\Z_p[[u]]$ with $j=u-p$ and $\varphi(u)=u^p$, height one makes $\det F$ a unit times $j^b$. At $u=0$, perfect-field Dieudonné theory gives $b=d=\dim H$ and residual rank $h-d$ ($h=\operatorname{ht}H$). Removing a unit $(h-d)\times(h-d)$ minor and localizing at $(j)$ shows the complementary block vanishes modulo $j$, hence already before localization since $B/j$ is a domain; dividing by $j$ leaves an invertible block. The same argument holds on small smooth framed bases with integral special fibre ($\varphi T_i=T_i^p$), which cover by [36, Ex. 2.6(1)] and [37, Prop. 3.3.8], and descends by the Fitting ideals of the cokernel over $B/j$.

Furthermore, the outgoing kernel equals $\omega_H$: embedding the framed quotient into $\mathcal O_C$ at the generic special-fibre valuation and lifting to $A_{\inf}$ by compatible roots, every $v\in T_p H$ annihilates the reduced kernel and evaluates on Lie modules via $d\log$ of its dual character in $\omega_{H^D}\subset\operatorname{Lie}E(H)$ by the universal-cover pushout [37, Rem. 4.2.7 (published Rem. 4.41)], [39, §§3.2, 4.3]. These images span over $C$ by [39, Prop. 4.3.6], making the annihilator $\omega_H$ of dimension $d$; since both integral submodules are direct summands, equality descends by injection into $C$.

At good primes, set $H=G[p^\infty]$ (the frame equation is fppf surjective over abelian torsion by extracting roots, including at $p=2$). Modulo $p^b$, sending compatible divisions in $A$ to $[p^r]\tilde x_r\in E_A$ ($r\ge b$) is uniquely determined in $E_A$ (equality in $E_A$, not merely modulo the vector subgroup, since $[p^r]$ kills the vector-kernel ambiguity in the lift $\tilde x_r$); on a Tate vector this is the differential of its dual character (ratio $[p^r]_1/[p^r]_2$ of the first and second frame multiplications on $X_1$, where $p^r X_1=0$), agreeing with the universal-cover pushout. Since $H^D=G[p^\infty]^D$ differs from $A[p^\infty]^D$ only by an étale quotient, the vector kernel is unchanged, so pullback identifies the outgoing and PD targets with $D=(\operatorname{Lie}G^\natural)^\vee$.

Step 3: Nodal Raynaud uniformization and the log-crystalline cocycle. At an odd split thickness-one nodal prime $p$, apply Raynaud uniformization with dual descent [43, Exposé IX, §7], [44, Ch. II–III], [45, Cor. 4.11–12]. From the completed identity model form the Raynaud extension $U$ of a good elliptic curve $B_0$ by $T_0=\mathbb G_m$ and the period kernel of $U_K^{\rm an}\to A_K^{\rm an}$; orienting the loop fixes its generator $q$ of valuation $1$, and we set $c'=\pi q$. Dual descent yields $U'=P_{B_0}(c',-)^\times$, and on every nilpotent reduction of the completed identity models the rigidified biextension pulls back from $B_0\times B_0^t$ [43, Exposé IX, (7.2.3)–(7.2.6), Prop. 7.5; Exposé VIII, Cor. 3.5 and Rem. 3.6]. The mark thus has coordinates $(b,s)$ in $U'$, and translation by $q$ multiplies frames by $s$ at zero and hence everywhere by the extension law. The cover, full period, and unit period are therefore

$V=U\times_{B_0}\bigl(P_{B_0}(-,b)^{\otimes a}\bigr)^\times,\qquad
 Q=(q,s^a),\qquad Q^0=Q/\iota_0(p),$

where $\iota_0$ inserts the first, degenerating torus $T_0$ with unit second frame (so no second valuation is inserted on the extra marked torus). For $N=p^r$, define in additive notation

$H^0[N]=\{(v,n):Nv=nQ^0\}/\langle(Q^0,N)\rangle,$

with inclusions $(v,n)\mapsto(v,pn)$. Each residue of $n$ is a finite flat $V[N]$-torsor and fppf division gives divisibility, producing a $p$-divisible group $H^0$ of height $5$ and dimension $3$ (forgetting the marked torus yields the pure group with kernel $\mu_{p^\infty}$). Write $M^0=M(H^0)$, let $i\colon\mathbf 1\to M^0$ come from the period quotient, and let $d_0\colon M^0\to\mathcal T$ come from $T_0$, so $d_0 i=0$.

On the strict log Breuil–Kisin cover [38, §5.0, esp. 5.0.16], take $M^0$ locally and descend finite projectives by faithful flatness. On a double chart let $z_{12}$ be the log-unit ratio of the second to the first log lift of the base generator (a unit in the log structure even at $u=0$, never ring division by $u_1$); strictness on the quotient and $\delta_{\log}=0$ give $z_{12}\equiv 1\bmod I$ and $\delta z_{12}=0$. Applying Lemma 21.3, define the transition from chart $1$ to chart $2$ by

$R_{12}=1+i\,c(z_{12})\,d_0.$(30)

Because $d_0 i=0$, products of two correction terms vanish, and Lemma 21.3 supplies the cocycle law $R_{23}R_{12}=R_{13}$, Frobenius compatibility, and $R_{12}^{-1}=R_{21}$. Reversing the loop negates both period and torus signs; forgetting the marked torus respects (30); at $a=0$ the second torus splits off canonically; and the local type $(0,0,1,1,1)$ descends by flatness from Step 2.

For the Witt square and sign, choose compatible roots $r_{j,N}^N=p$ on lift $j$ and define $f_j\colon H^0[N]\to G[N]$ by $f_j(v,n)=(v\,\iota_0(r_{j,N}^{\,n}),n)$, which respects the period relation and identifies full divisions with $G[N]$ via the analytic quotient. Then $f_2=f_1\circ\tau_{12}$ with $\tau_{12}(v,n)=(v\,\iota_0((r_{2,N}/r_{1,N})^n),n)$. For $u_j=[p_j^\flat]$, the untilts of the roots of $u_2/u_1$ are precisely $r_{2,N}/r_{1,N}$, so the Witt clause of Lemma 21.3 gives $f_2^*=R_{12}f_1^*$ on duals , matching the Galois descent of Step 1 (including changes of roots and field extensions) and fixing the sign in (30).

For the outgoing and zero squares, Lemma 21.3 gives $\varphi^*R_{12}\equiv 1\bmod I$, so the ordinary filtered outgoing comparison descends without a choice. On the specified zero log chart ($u\mapsto 0$ with its specified log generator), use the ordinary PD arrow for $H^0$; its outgoing reduction is the $h$-pullback by Step 2 (a uniformizer-dependent identification through $Q^0$, not a morphism identifying $1\mapsto p$ with $1\mapsto 0$).

Integral comparison at the node. We prove, relatively in the mark, that

$\bigl((\operatorname{Lie}E(H^0))^\vee,\omega_{H^0}\bigr)
       \simeq (D,\omega_G)$

over the completed parameter, compatibly with the pure and oriented toric ends. Here $E$ on a divisible group denotes the covariant universal vector extension. We first construct the map before dualizing. Work on any reduction $S$ of the parameter over $S_l=\operatorname{Spec}(\mathcal O/p^l)$ (so $p^l=0$ on $S$), with $N=p^r$, $r\ge l$. Suppress pullbacks to $S$; all extensions below are of commutative fppf sheaves. Write $H=H^0$, $H_V=V[p^\infty]$, $\pi_V\colon V\to B_0$, $\pi'\colon U'\to B_0^t$, and $P_0=P_{B_0}$. Write a locally free module also for its additive group.

The input concerning the completion is an identity of rigidified biextensions on each reduction, not just of their generic fibres. Indeed, for the complete trait, [43, Exposé IX, (7.2.3)–(7.2.6) and Prop. 7.5], applied to $A,A^t$ and their Poincaré correspondence, identify the reduced identity models with the reductions of $U,U'$ and the reduced correspondence with $(\pi,\pi')^*P_0$, taking the induced perfect duality on the abelian quotients; see also [43, Exposé VIII, Cor. 3.5 and Rem. 3.6]. In particular $G$ reduces to $V$, and $X_1$ to the first neighbourhood $U'_1$ of zero in $U'$. This last neighbourhood is in the dual group variable, not at the moving mark.

Put $W=\omega_{U'}$ and $j=(\pi')^*\colon\omega_{B_0^t}\to W$. Let $F_a$ be the extension of $V$ by $W$ whose fibre at $v$ consists of normalized frames of $P_0(\pi_V v,\pi'(-))$ on $U'_1$. Thus $F_a=G^\natural_S$ canonically. With $E_{B_0}$ the unit frame extension as in Step 1, we have

$j_*\bigl(V\times_{B_0}E_{B_0}\bigr)\ \xrightarrow{\;\sim\;}\ F_a,\qquad
 [(v,\sigma),\eta]\longmapsto
       \bigl(v,(\pi'_1)^*\sigma\,(1+\eta)\bigr),\tag{*}$

where $\pi'_1\colon U'_1\to(B_0^t)_1$ is induced by $\pi'$, and $j_*$ denotes pushout of the vector kernel. Indeed changing $\sigma$ by $1+\alpha$ changes the pulled-back frame by $1+j\alpha$, absorbed by replacing $\eta$ by $\eta-j\alpha$. Every frame is locally of the displayed form by taking the ratio with any pulled-back frame. The first law makes this an isomorphism of extensions, identity on $V$ and $W$. In particular the quotient $W/j\omega_{B_0^t}=\omega_{\ker\pi'}$ has not been discarded.

To compute the vector kernel on the other side, put

$C_N=H[N]/(\mu_N)^2
    =\{(x,n):Nx=nc'\}/\langle(c',N)\rangle.$

Surjectivity follows by lifting $x$ to $V$ and correcting its multiple by taking roots in the two tori fppf locally. For $u'=(b',s')\in U'[N]$ and any local frame $w$ at $(x,b')$, use the character

$\chi_N((x,n),u')=\frac{[N]_1 w}{([n]_1 s')\,[N]_2 w}.\tag{**}$

Here $[n]_1 s'$ is the frame at $(nc',b')$, and $[N]_2 w$ is a scalar by the axis rigidification. Rescaling $w$ cancels. On replacing $(x,n)$ by $(x+c',n+N)$ use $w +_1 s'$; the factors $[N]_1 s'$ cancel and $[N]_2 s'=1$. The two laws give bilinearity, hence values in $\mu_N$. The induced map $U'[N]\to C_N^D$ is an isomorphism: on the kernel $\mu_N$ it gives $s'\mapsto(n\mapsto(s')^{-n})$; on the quotient it gives the perfect pairing $B_0^t[N]\to B_0[N]^D$ in the convention $[N]_1/[N]_2$ [43, Exposé VIII, §3.2 and Prop. 3.3.1]. This is finite flat Cartier duality, including in residue characteristic $p$. Composition of the two laws gives compatibility with levels: at $N'=dN$ pair $(x,dn)$ with $u'\in U'[N']$ by using $[d]_2 w$ at level $N$ against $[d]u'$.

Consequently $U'[N]\subset H[N]^D$ has étale quotient $(\Z/N)^2$. The first neighbourhood at the identity of $H[N]^D$ is therefore that of $U'[N]$, which is $U'_1$ since the differential of $[N]$ is zero on $S$. This identifies $\omega_{H^D}$ with $W$ integrally. Write $\alpha_H\colon H[N]\to W$ for $t\mapsto d\log\operatorname{ev}_t$, the differential at the identity of evaluation on the Cartier dual. For $t\in H_V[N]$, formula (**) at $n=0$ gives

$\alpha_H(t)=j\,\alpha_{B_0}(\pi_V t),\qquad
 \alpha_{B_0}(x)=d_2\log([N]_1 w/[N]_2 w)|_0.$

We spell out the extension map. By [40, Ch. IV, §1, Prop. 1.10, Rem. 1.11, Lem. 1.13, Cor. 1.14, Prop. 1.15], $E(H)$ is the pushout of $0\to H[N]\to H\xrightarrow{[N]}H\to 0$ along $\alpha_H$. In fact multiplication by $N$ kills every vector coefficient $M$, whereas $H$ is $N$-divisible. Thus $\operatorname{Hom}(H,M)=0$ and the boundary identifies $\operatorname{Hom}(H[N],M)$ with $\operatorname{Ext}^1(H,M)$; the former is represented on modules by $\omega_{H[N]^D}$ via evaluation on square-zero characters. Use the convention $[t,0]=[0,\alpha_H(t)]$. The inclusion $H_V\hookrightarrow H$ induces an isomorphism

$\frac{H_V\oplus W}{\{(t,-\alpha_H(t)):t\in H_V[N]\}}
  \ \xrightarrow{\;\sim\;}\ H_V\times_H E(H).\tag{***}$

Explicitly this sends $[v,\eta]$ to $(Nv,[v,\eta]_H)$. It induces the identity on the kernel $W$ and on the base $H_V$: every element of the latter is locally $Nv$ with $v\in H_V$, and the kernel relation is exactly the displayed one. Thus it is an isomorphism of extensions, without assuming that the full inverse image of $H_V$ under $[N]$ in $H$ equals $H_V$.

From the left of (***) to $F_a|_{H_V}$ the required morphism is

$\Psi_V\colon H_V\times_H E(H)\ \xrightarrow{\;\sim\;}\ F_a|_{H_V},\qquad
 [v,\eta]\longmapsto
       \bigl(Nv,(\pi'_1)^*([N]_1\sigma_v)\,(1+\eta)\bigr),\tag{****}$

where $\sigma_v$ is any normalized frame at $\pi_V v$ on $(B_0^t)_1$. Its multiple is independent of the choice since $N\omega_{B_0^t}=0$. If $v=t\in H_V[N]$, $[N]_2\sigma_t$ is the unit frame: the normalized section into the extension in the second variable takes the first neighbourhood into the first neighbourhood of its identity, killed by $[N]$. Hence $[N]_1\sigma_t=1+\alpha_{B_0}(\pi_V t)$ by (**). Using the first law to choose the frame at $v+t$ proves that (****) respects the relation in (***), with the indicated sign. The same law proves additivity. This is an isomorphism on every reduction $S$ over $S_l=\operatorname{Spec}(\mathcal O/p^l)$: given $(v_0,\tau)$, choose $Nv=v_0$ in $H_V$ locally and read $1+\eta$ as the ratio of $\tau$ to the displayed frame. Changing the division changes the representative by exactly the relation in (***), so this inverse descends.

Equivalently, $H_V^D$ contains $B_0^t[p^\infty]$ with étale quotient, so its vector module is $\omega_{B_0^t}$. The same calculation omitting $j$ identifies $E(H_V)$ with $(V\times_{B_0}E_{B_0})|_{H_V}$. On Messing representatives the map from $j_*E(H_V)$ to $H_V\times_H E(H)$ is

$[[v,\gamma],\eta]\longmapsto [v,j\gamma+\eta].$

It is well-defined by the character differential above and is the identity on the pushed-out kernel and on $H_V$. Under (****) it is precisely (*) on this subgroup.

Finally $H/H_V=\Q_p/\Z_p$ is étale. On any nilpotent thickening a section reducing to zero has zero image in this quotient, levelwise; hence the identity formal groups of $H_V\times_H E(H)$ and $E(H)$ agree. Also every tangent to $V$ belongs to $V[N]$ since $N=0$ on $S$. Thus $F_a|_{H_V}\hookrightarrow F_a$ induces equality on tangents. Combining the maps gives the comparison of integral exact rows

$\begin{array}{ccccccccc}
0&\to&W&\to&\operatorname{Lie}E(H)&\to&\operatorname{Lie}H&\to&0\\
 &&\Vert&&\downarrow\scriptstyle\Psi&&\downarrow\scriptstyle\sim\\
0&\to&W&\to&\operatorname{Lie}G^\natural_S&\to&\operatorname{Lie}V&\to&0.
\end{array}$

The upper row is [40, Ch. IV, §1, (1.20)–(1.22)]; the right arrow is induced by $\operatorname{Lie}H_V=\operatorname{Lie}H$ and $\operatorname{Lie}H_V=\operatorname{Lie}V$. Both outer arrows are integral isomorphisms, hence so is $\Psi$, with no finite-index ambiguity. The map out of the target of Step 2 is $(\Psi^{-1})^\vee\colon((\operatorname{Lie}E(H^0))^\vee,\omega_{H^0})\xrightarrow{\sim}(D,\omega_G)$; it identifies the annihilators of $W$, namely $\omega_H$ and $\omega_G$. Forgetting the marked frame gives the same formulas with $V$ replaced by $U$ and leaves $W$ unchanged. On the marked $\mu_{p^\infty}$, use the axis frame at zero in (****); the map is the identity on the marked torus tangent. Thus the contravariant pure inclusion and the oriented quotient $d\log$ are the specified ones.

The constructions commute with pullback of the mark, including nonreduced and nilpotent base changes: the unit biextension, character differential, and frame ratios pull back, and the auxiliary choices cancel. Replacing $N$ by $dN$ sends $[v,\eta]_{dN}$ to $[dv,\eta]_N$, consistently with (****) by composition of the first law. The comparisons and their inverses therefore pass compatibly through every reduction and to the completed parameter. This proves the integral comparison over the completed base; the étale argument was applied to the restriction of the entire $E(H^0)$ (preserving the full rank-two vector kernel $W=\omega_{U'}$), not to $E(H_V)$ in its place (which would lose $\omega_{T'_0}$).

Step 4: Functoriality, index, and Kummer nonsplitting. Every construction above is natural: maps of marked extensions act on frame equations, division covers, and Raynaud period and torus lattices compatibly with valuation (in rank one with unit pairing the two induced multipliers coincide, intertwining (30)), and pullback in the mark preserves $Q^0$ and both axis maps. For a change of power $a\mapsto da$, the marked frame is raised to its $d$-th power, the vector kernel $W$ is unchanged and the marked torus differential is multiplication by $d$ (only a change of comparison is asserted to be an isomorphism; the power map itself need not be invertible). For compatible maps of the Raynaud presentations, the vector map is pullback of invariant differentials by the reverse map on the dual Raynaud groups, as is seen by substituting in (**) and (****). At each prime $p$ with $k=v_p(n)>0$, transporting $F$ to $A_p$ on $D_p$ via the PD arrow and $(\Psi^{-1})^\vee$ gives $\det(A_p^k)\in p^{3k}\Z_p^\times$ from local type $(0,0,1,1,1)$, so intersecting over $p\mid n$ yields return index $\prod p^{3k}=n^3$. Finally, dividing $ay$ by $m$ splits the frame equation over that cover by the two biextension laws, and shifting a division by $h\in A^t[m]$ alters the splitting by the Weil character of $h$ (up to fixed pairing sign), so the extension class is the Kummer class up to that sign. Over $\Q_\ell$, an open subgroup of $A^t(\Q_\ell)$ is a finite-rank $\Z_\ell$-lattice of finite index by compactness and the formal logarithm; hence Kummer exactness detects any nontorsion mark $ay$ even after rationalization, because vanishing would make some $\ell$-power multiple infinitely $\ell$-divisible in $A^t(\Q_\ell)$.

The nonlogarithmic module and ground comparison of Step 2 admit an explicit equation-level specification on ground traits, requiring neither an abstract crystal as input nor a chosen comparison isomorphism, by forming a literal kernel over initial prism rings and solving a first-order Tate interpolation system (without replacing the classical comparison existence theorems or claiming relative field-point interpolation over nonreduced bases).

Proposition 21.4 (Division-kernel formula, ground descent, and first-order Tate interpolation)

Let $H$ be the underlying nonlogarithmic $p$-divisible group of height $5$ and dimension $3$ used in Steps 2–3 of Theorem 21.2 ($G[p^\infty]$ at a good prime, or $H^0$ for $[\Z\to V]$ with unit period $Q^0=(q,s^a)/\iota_0(p)$ at a split thickness-one node; no slope-ordinarity assumption is made).

(1) (Division-kernel formula on qrsp bases.) For any quasi-regular semiperfectoid (qrsp) base $R$, let $C_1=(\operatorname{colim}_{j,[p]^*}\mathcal O(H[p^j]))^\wedge_p$ and $C_2=C_1\widehat\otimes_R C_1$. Both $C_1$ and $C_2$ are qrsp, and with coefficient Frobenius and initial prism ring $\Delta$,

$M(H)_R=\ker\Bigl\{\Delta(C_1)\xrightarrow{\;m^*-\pi_1^*-\pi_2^*\;}\Delta(C_2)\Bigr\}.$(31)

(2) (Ground-trait descent.) Putting $R_*=\Z_p[p^{1/p^\infty}]^\wedge$ and $R_j=R_*^{\widehat\otimes_{\Z_p} j}$ ($j=1,2,3$), all $R_j$ are qrsp; base-changing (31) from $\Delta(R_*)$ along the completely faithfully flat root tower of any Breuil–Kisin lift $u$ and taking the equalizer on the double with the triple cocycle descends $M(H)$ to every bounded prism over the ground trait (using the completed simplicial-polynomial, regular-prismatic-envelope calculus of [35, Prop. 3.13, Consts. 4.17–18, Lem. 7.7, Prop. 7.10] with cosimplicial limit taken before simplicial realization).

(3) (First-order Tate interpolation on the ground trait.) Set $M_0=M(H)_{\F_p}$, $V_H=\operatorname{Lie}E(H)$, $A=A_{\inf}(\mathcal O_{\mathbb C_p})$, and $S=A/(\xi^2)$ where $\xi$ generates $\ker\theta$, using $A_{\rm cris}\to S$ with square-zero divided powers. For each $v\in T_p H(\mathcal O_{\mathbb C_p})$, let $b_v(m)\in S$ be the reduction to $S$ of $m\in M_0$ evaluated via $h\colon\mathcal O_{\mathbb C_p}\to A_{\rm cris}/p$ ($\theta(x)\mapsto\varphi(x)\bmod p$), and let $s_v\in V_H\otimes S$ be the lift-independent Lie vector obtained by lifting $v$ to the universal cover over $S/p^j$, applying the universal-cover section of [39, (3.2.1), Lems. 3.2.1–2], subtracting a linear vector lift, reading the square-zero tangent, adding back the lifted vector, and passing to the limit. Normalizing the constant-group dual generator to the positive vector coordinate (or applying a common minus sign for the negative convention), the linear system over $\Z_p$

$\lambda_m(s_v)=b_v(m)\qquad(\text{all }v\in T_p H(\mathcal O_{\mathbb C_p})),
 \qquad \lambda_m\in V_H^\vee,$(32)

specifies the integral isomorphism $M_0\xrightarrow{\sim} V_H^\vee\xrightarrow{(\Psi^{-1})^\vee} D_p$ uniquely, using Step 2 of Theorem 21.2 at a good prime and the integral comparison at the end of Step 3 at a node (with $\Psi$ denoting the corresponding good-prime Lie comparison as well).

Proof

For (1), the levels $H[p^j]$ and their squares are finite syntomic with flat transitions, so their completed cotangent complexes inherit Tor amplitude $[-1,0]$ and bounded $p$-torsion. Modulo $p$, $[p]$ factors through relative Frobenius over semiperfect $R/p$, so Frobenius is surjective on $C_1/p$; lifting compatible roots by limits of powers from a perfectoid polynomial cover of a perfectoid ring surjecting onto $R$ yields surjectivity modulo $p$ and hence by completeness, proving $C_1,C_2$ are qrsp. Since $C_1$ and $C_2$ represent compatible division systems and their square on the quasi-syntomic site, Yoneda identifies (31) with additive maps into $\mathcal O^{\rm pris}$; [37, Lems. 4.1.4, 4.2.6, 4.6.5–9] identify this kernel with $M(H)_R$ and supply base change, finite projectivity, height one, and Cartier duality.

For (2), $R_*$ is integral perfectoid and $R_2,R_3$ are qrsp by the same cover argument. Over any bounded prism $(B,I)$ with Breuil–Kisin lift $u\mapsto v$ ($v\equiv p\bmod I,\ \delta v=0$), adjoining compatible $\delta$-constant $p$-power roots of $v$ and completing gives a completely faithfully flat cover whose quotient receives $R_*$ (with its tensor square and cube receiving $R_2,R_3$); faithful flat descent for finite projectives [35, §3] agrees with the nonlogarithmic crystal of Step 2 (and at nodal primes uses $R_{12}=1+i\,c(z_{12})\,d_0$ on the double). To reach an arbitrary bounded prism over the ground trait, pass locally to a cover equipped with such a Breuil–Kisin chart by [38, Lem. 4.1.8] (with [38, Prop. 5.0.16] for the logarithmic version), then apply the preceding faithfully flat descent argument. (Note that these operations use completed colimits, tensor products, and complexes; a purely additive internal category of positive linear formulas cannot support unital ring multiplication on a nonzero internal object, since separate additivity of multiplication forces its two axis restrictions to vanish, and if multiplication is also a morphism from the biproduct, those restrictions determine it, forcing zero.)

For (3), we separate existence from uniqueness. For existence, apply [37, Lem. 4.3.3 (published Lem. 4.45)] and the Lie comparison of Step 2 of Theorem 21.2 at the identity, followed at a node by the integral comparison $(\Psi^{-1})^\vee$ at the end of Step 3. To verify (32), put $\mathbf L=\Q_p/\Z_p$, $S_j=S/p^j$, $R_j=\mathcal O_{\mathbb C_p}/p^j$, and $I_j=\ker(S_j\to R_j)$. These are square-zero PD thickenings with higher divided powers zero; the map $A_{\rm cris}\to S$ is used on the crystalline side only. A compatible vector $v\in T_p H(\mathcal O_{\mathbb C_p})$ gives $v\colon\mathbf L\to H$ over $\mathcal O_{\mathbb C_p}$. On the prismatic side of the collar, its pullback uses $h$ and evaluates $m\in M_0$ at the corresponding compatible divisions by (31). On the crystalline side, let $g_j\colon\mathbb G_a\to E(H_{S_j})$ be the restriction to the vector subgroup of the crystalline morphism induced by $v\bmod p^j$ on $E(\mathbf L)$. By the character differential, its reduction is the linear vector map with coefficient $\alpha(v)\in\omega_{H^D}\otimes\mathcal O_{\mathbb C_p}$ reduced modulo $p^j$. Choose a single coherent lift $\tilde\alpha\in\omega_{H^D}\otimes S$ across all $j$, possible by freeness over the ground trait, and subtract the vector map $T\mapsto T\tilde\alpha$ at every level. The difference reduces to the identity, hence on the universal coordinate $T$ is a polynomial in $V_H\otimes I_j[T]$ with zero constant term by the square-zero tangent description, and these polynomials are compatible across $j$. The coefficient of $T^{k-1}U$ in the addition identity kills $k\cdot c_k$ for each degree $k>1$. The inverse limit of the coefficient modules is $V_H\otimes\ker(S\to\mathcal O_{\mathbb C_p})$, which is $p$-torsion-free because $S$ has two graded pieces isomorphic to $\mathcal O_{\mathbb C_p}$; hence all higher coefficients $c_k$ ($k>1$) vanish in the limit, including at $p=2$. The derivative at zero applied to $1$ is therefore the vector obtained by subtracting the lift at $1$, taking the residual tangent, and adding the lift back (a different lift cancels). By [39, Prop. 3.1.3(ii), (3.2.1), Lems. 3.2.1–2], $g_j(1)$ is precisely the universal-cover section of the lifted compatible divisions: the section at $1$ of $\widetilde{\mathbf L}$ gives the unit vector in the positive convention. This identifies the derivative with $s_v$, and naturality of the two collar maps yields $\lambda_m(s_v)=b_v(m)$.

For uniqueness, write $B_H,B_{H^D}$ for the evaluation matrices of $b_v$ on Tate bases of $H$ and $H^D$. Cartier duality [37, Prop. 4.6.9 (published Prop. 4.73)] yields $B_H U B_{H^D}^t=\eta W$ over $S$, where $U$ is invertible, $W$ is the perfect Cartier pairing matrix, and $\eta=[\epsilon]-1\bmod\xi^2$ up to a unit (inserting the first vector restricts to the dual character, inserting the second evaluates the rank-one logarithm $\log[\epsilon]$ of [37, §4.7], where the logarithm shift cancels Frobenius in $h$). Taking $\xi=([\epsilon]-1)/([\epsilon^{1/p}]-1)$ gives $\eta/\xi\equiv\zeta_p-1\ne 0\pmod\xi$. Lifting the matrix product to $B_{\rm dR}^+$ after inverting $p$ produces $\xi$ times an invertible matrix, so $B_H$ has a lifted inverse with at most a simple pole at $\xi$. Any column $x$ killed modulo $\xi^2$ therefore satisfies $x\equiv 0\pmod\xi$, forcing $x=0$ over $\Z_p$. (Reduction to order zero alone over $\mathbb C_p$ would kill the positive-rank Hodge submodule, so first order is both necessary and sufficient.)

21.2 Embedded congruence realizations, the varying pencil, and the remaining boundary

Given the Frobenius transports $A_p$ on $D_p$ produced by Theorem 21.2 at $b_p=(\Z_p,p)$ (using the zero log chart at nodal primes), Section 11 realizes each embedded return lattice $A_p^k D_p$ directly inside $D$, not merely its index. For $k>0$, height one makes $p^k A_p^{-k}$ integral; reducing it modulo $p^k$ and lifting entries to an integer matrix $t_{p,k}$ in a basis of $D$ yields

$\{x\in D_p : t_{p,k}x\in p^k D_p\}=A_p^k D_p,$

independently of the lift. Applying the integral-image congruence circuit (7) and Theorem 11.1 to the padded graph of $t_{p,k}$ therefore recovers the exact sublattice $A_p^k D_p$: the five-coordinate rational rotations act purely to impose divisibility. Intersecting these conditions in $D$ over $k=v_p(n)>0$ gives index $\prod p^{3k}=n^3$ by the Chinese remainder theorem and determinants; localizations at distinct depths agree on overlaps, transports $A_p^{-k}$ compose by subtracting depths, and distinct-prime conditions commute by CRT without asserting any simultaneous rational Frobenius frame.

The next proposition records the exact linear information forgotten by an embedded return chain $(A_p^k D_p)_{k\ge 0}$ and gives the minimal marked-line inverse restoring $A_p$ over fixed ends.

Proposition 21.5 (Stabilizer ambiguity of embedded returns and one-line inverse)

Let $D_p$ be a free $\Z_p$-module of finite rank, let $A\colon D_p\to D_p$ be an injective endomorphism satisfying $pD_p\subset A D_p$, and set $L_k=A^k D_p$ ($k\ge 0$).

(1) With the underlying lattice $D_p$ fixed, the set of all endomorphisms $B\colon D_p\to D_p$ realizing the same embedded return chain $(B^k D_p)_{k\ge 0}=(L_k)_{k\ge 0}$ is precisely

$A\biggl(\bigcap_{k\ge 0}\operatorname{Stab}_{GL(D_p)}(L_k)\biggr).$(33)

(2) Even when $D_p=P\oplus\Z_p e$ has fixed pure and quotient ends $A|_P=A_0$ (with $pP\subset A_0 P$) and $Ae=v+pe$ ($v\in P$), every shear $U=1+w e^\vee$ ($w\in P$) preserves every $L_k$, so the endomorphisms sharing these ends and the entire chain $(L_k)$ are precisely those replacing $v$ by $v+A_0 P$ (already forced by $L_1$; choosing $w\in pP$ preserves even the reduction modulo $p$).

(3) (One-line inverse.) In this fixed-end setting, retaining the image $A(\Z_p e)$ of the single marked source line $\Z_p e$ inside $D_p$ determines $Ae$ uniquely as its generator projecting to $p$ on $\Z_p e$, and hence reconstructs $A$ uniquely. To recover $A\bmod p^k$ it suffices to read the image line modulo $p^{k+1}$.

Proof

For (1), $BD_p=AD_p$ is equivalent to $B=AU$ with $U\in GL(D_p)$, and given $B^k D_p=L_k$, $B^{k+1}D_p=L_{k+1}$ holds iff $U L_k=L_k$; induction gives (33). For (2), since $e^\vee(L_k)=p^k\Z_p$ and $p^k P\subset A_0^k P$ by height one on the pure end, $(1+w e^\vee)(L_k)=L_k$ for every $w\in P$, giving $A(1+w e^\vee)e=v+A_0 w+pe$; conversely, matching $L_1$ forces $Be-Ae\in A_0 P$. (For example, on $\operatorname{diag}(1,1,p,p,p)$ with $e=e_5$ and $w=pe_3$, $U$ leaves the reduction modulo $p$ fixed while introducing a nontrivial Jordan block.) For (3), two representatives of the line $A(\Z_p e)$ modulo $p^{k+1}$ both projecting to $p\bmod p^{k+1}$ differ by a scalar congruent to $1\bmod p^k$, fixing $Ae\bmod p^k$ and hence $A\bmod p^k$ (naturally under lift changes $e\mapsto e+x$ via adding $A_0 x$).

The Kummer argument of Step 4 also separates mixed prime choices and character twists over the identified ends: for nontorsion $y$, a collection $(a_\ell y)_\ell$ comes from a single integer power $a$ if and only if $a_\ell=a$ in $\Z_\ell$ for every $\ell$ (apply Kummer detection to differences; for general torsion $y$ of order $m$, the global integral Kummer system sees only $a_\ell\bmod\ell^{v_\ell(m)}$ by finite generation of the Mordell–Weil group and levelwise Kummer exactness). Moreover, any nontrivial character on the oriented Tate end already disagrees at a finite division level because the axis action must be inverse cyclotomic.

To test base-change functoriality across a nonconstant family and a second bad-reduction set, consider the smooth pencil

$C_t\colon y^2+y=q_t(x):=x^5-3x^3+2x+t\,x(x-1)$

with base point $W_\infty$ and mark $(1,0)$. The construction works smoothly over the locus where the discriminant is invertible in characteristic zero, and Theorem 21.2 applies at every integer parameter satisfying the split thickness-one reduction hypotheses. Writing $f(x)=4q_t(x)+1$, $s^2\equiv f''(r)/2\pmod p$, $N_1=\#C_t(\F_p)$, and $N_2=\#C_t(\F_{p^2})$, the following small certificates verify $t=0$ and $t=1$:

$t$ | 
$\operatorname{Res}(f,q_t')$ | 
Nodal $(p,r,s,f(r)/p\bmod p)$ | 
$(N_1,N_2,\#J_t(\F_p))$ at $p=3;\,5$ |

$0$ | 
$9589=43\cdot 223$ | 
$(43,14,6,32),\;(223,46,65,78)$ | 
$(7,15,29);\;(9,31,51)$ |

$1$ | 
$35501=131\cdot 271$ | 
$(131,9,46,36),\;(271,158,9,32)$ | 
$(6,10,20);\;(7,35,37)$ |

Here $\operatorname{Res}(f,q_t')$ is the Sylvester determinant of four shifted rows of $f$ and five of $q_t'$. At each listed odd prime $p$, the root $r$ annihilates both $f$ and $q_t'$, and squarefreeness of the resultant forces $\deg\gcd(f,q_t')=1$ over $\F_p$ by the corank bound. Centering at the lifted critical point preserves $f(r)\bmod p^2$; the square unit quadratic coefficient $s^2$ and valuation $v_p(f(r))=1$ yield a split thickness-one node $UV=p$ up to a unit, while the remaining simple roots give geometric irreducibility. At $p=2$ the affine $y$-derivative is $1$, and at infinity the chart $v=y/x^3$, $z=1/x$ gives linear term $z$ on the right, so reduction is good at $2$. For the counts at $p=3,5$, summing $1+\chi(f(x))$ plus $W_\infty$ gives $N_1=\#C_t(\F_p)$ and $N_2=\#C_t(\F_{p^2})$ (using $x=i+j\sqrt 2$ and the norm for the quadratic character), and genus-two Riemann–Roch replaces the Jacobian origin by $\mathbb P^1$ in the symmetric square to yield $\#J_t(\F_p)=(N_1^2+N_2)/2-p$. At any odd unramified prime $p$ of good reduction, the formal kernel $p\Z_p^g$ is torsion-free: multiplication by $p$ increases the minimum $p$-adic valuation on $p\Z_p^g$ by exactly $1$ (the quadratic terms of $[p]$ vanish modulo $p$ by Frobenius factorization, while terms of degree $\ge 3$ are strictly deeper), and multiplication by a $p$-adic unit integer preserves the minimum valuation. Hence reduction modulo $p$ injects all rational torsion of $J_t(\Q)$ (needed in particular because $3\mid 51=\#J_0(\F_5)$ and $5\mid 20=\#J_1(\F_3)$, which prime-to-$p$ injectivity alone would not exclude). Since each pair $(29,51)$ and $(20,37)$ is coprime and $[(1,0)-W_\infty]\ne 0$ (a function with a single simple pole would have degree one), both unit marks are nontorsion.

Moreover, the pencil $C_t$ is geometrically non-isotrivial (not merely distinguished by its two rational bad sets $\{43,223\}\ne\{131,271\}$), and at every smooth integral parameter $t$, $W_\infty$ is the unique rational branch point: any rational root of $4q_t(x)+1$ has denominator dividing $4$ (a negative $2$-adic valuation makes the degree-five term strictly dominate), and the remaining candidates $x=\pm 1$ give $4q_t(\pm 1)+1=1,1+8t\ne 0$. If the branch configuration of $C_t$ were constant up to projectivities (equivalently, fixing three of the ordered simple roots étale locally), its infinitesimal motion at $t=0$ would lie in the orbit tangent of $\operatorname{Aut}(\mathbb P^1,\infty)$. Writing that infinitesimal vector field as $A+Bx$ forces $x(x-1)+(A+Bx)q_0'(x)=c(4q_0(x)+1)$ because the left-hand side vanishes on the five simple finite roots of $4q_0+1$; comparing the $x^4$ coefficient forces $A=0$, after which the $x^2$ coefficient is impossible (contradiction).

Scalar vs. marked sensitivity, difference-mark height detection, and exact class orders.

Comparing $G_0$ and $G_1$ over the same polarized Jacobian with the same oriented scalar torus $T_1$, functions, and scalar test values clarifies exactly where the mark enters. Taking the $[p]$-fibre of $z$ inside the scalar torus $T_1$ always yields $u^p=z$, and the higher scalar divisions in Lemma 14.3 depend only on the scalar test values and ignore the extension class. With all scalar inputs held fixed, the Euler digit, allowed lattice, and trace annihilator are therefore unchanged when replacing $G_0$ by $G_1$; this is consistent with Theorem F.2, which holds the geometric input fixed and varies the tensor witness, whereas here the witness is fixed and the mark varies.

Nevertheless, the paired-graph height (7) of this paper directly detects the extension class on the difference of two marks at good finite-field reductions. Let $\F_q$ be a good reduction where $y_*$ generates $J^\vee(\F_q)$ of order $N$ prime to $q$. For two extension powers $a,b\in\Z$, put $z=(a-b)y_*$, choose $R\in J^\vee(\overline{\F}_q)$ with $NR=z$, set $T=J^\vee[N](\overline{\F}_q)\simeq(\Z/N)^4$, and for the $q$-th power Frobenius $F$ define $B=F-1$ on $T$ and $c=F(R)-R\in T$. Replacing $R$ shifts $c$ by an element of $BT$, so $z\mapsto [c]\in T/BT$ is a well-defined additive map. If $c=(F-1)t$ for some $t\in T$, then $R-t$ is $\F_q$-rational, whence $z=N(R-t)=0$ because $N$ kills $J^\vee(\F_q)$. Hence $z\mapsto [c]$ is injective, and the augmented matrix $[B\mid c]$ satisfies

$\frac{|\operatorname{im}[B\mid c]|}{|\operatorname{im}B|}
  =\operatorname{ord}([c])=\frac{N}{\gcd(N,a-b)}.$

Choosing integral lifts in any torsion basis and writing $g_N(M)$ for the paired-graph height gain (7) at denominator $N$ on the full source, prime decomposition gives $g_N(M)=\log|\operatorname{im}(M\bmod N)|$, and therefore

$g_N([B\mid c])-g_N(B)=\log\frac{N}{\gcd(N,a-b)},$

independently of integral lifts, choice of division point $R$, and torsion basis (specifically, $|\ker B|=|J^\vee(\F_q)|=N$ gives $|BT|=N^3$ and $|T/BT|=N$, with gains $g_N(B)=3\log N$ and $g_N([B\mid c])=4\log N-\log\gcd(N,a-b)$). The height difference measures the order of the reduced difference class and vanishes exactly when the two reduced marks agree; with one reference mark fixed, opposite differences have the same value. Equivalently, on the difference of the two marked extensions over the fixed ends, the fibre of characters in the Cartier dual of $N$-torsion restricting to the unit character of $\mu_N$ is the torsor of $N$-divisions of $z$ under the biextension identification, whose Frobenius displacement is $c$ up to sign and a coboundary, leaving the height difference unchanged.

To verify that $y_*=\lambda([P-W_\infty])$ (with $P=(1,0)$) attains full group order on $C_0$ and $C_1$ at $q=3,5$ , including at the composite group orders $51$ and $20$ , set $u=x-1$ and expand the unique branch $y=\sum_{i\ge 1} y_i u^i\in u\F_q[[u]]$ of $y^2+y=q_t(1+u)=(t-2)u+(1+t)u^2+7u^3+5u^4+u^5$. In $L(nW_\infty)$, the functions $u^i$ ($2i\le n$) and $yu^j$ ($5+2j\le n$) form a basis by distinct pole orders at infinity, so $n[P-W_\infty]=0$ in $J_t(\F_q)$ if and only if the jet matrix modulo $u^n$ drops rank (a nonzero function in $L(nW_\infty)$ vanishing to order $n$ at $P$ has divisor $nP-nW_\infty$ by degree). Checking every positive divisor of $N$ confirms full rank for all proper divisors ($n=1,3,17$ give ranks $1,2,16$ at $(t,q)=(0,5)$; $n=1,2,4,5,10$ give ranks $1,2,3,4,9$ at $(t,q)=(1,3)$) and corank one at $n=N$ (jet ranks $27/28, 49/50, 18/19, 35/36$), establishing $\operatorname{ord}(y_*)=29, 51$ on $C_0$ and $\operatorname{ord}(y_*)=20, 37$ on $C_1$ at $q=3,5$ respectively. Consequently, the two height differences vanish simultaneously if and only if $a\equiv b\pmod{1479}$ on $C_0$ and $a\equiv b\pmod{740}$ on $C_1$, separating $a=0$ and $a=1$ directly by integral-image heights. This finite-field height detection and jet-order verification emerged during independent review and separates marked division classes without by itself yielding a uniform motion bound.

Remaining boundary, candidate foundational position, and conclusion.

At good primes, the integral one-leg comparison of Theorem 21.2 agrees with the Tannakian prismatic shtuka realization of Imai–Kato–Youcis [47, Const. 3.20, Thm. 3.21] on the untilt prism (with modification $1_2\oplus j1_3$); at nodal primes the integral rule is logarithmic, with ordinary one-leg descent on the generic tube. By contrast, the forgetful comparison with ULAM.AI [49, Def. 5.3] at the opening of Section 21 is a measured assertion, not the construction of a global product of schemes. Indeed, on the Breuil–Kisin quotient presentation, the Eisenstein prime ideals $(u^{p^j}-p)\subset\Z_p[[u]]$ are carried successively to $(u-p)$ under deck transport and intersect in $(0)$, so no closed locus on that quotient can pull back to precisely the leg on every slice [5, Prop. A131.4].

The following summary collects the four mechanisms developed in this paper and their exact interfaces:

Mechanism | 
What enters it | 
What follows |

Marked geometry (§21) | 
Pointed model or framed subjects (Prop. 21.1), dual mark, orientation, Picard, Raynaud and integral comparison theory | 
Four comparisons with integral nodal comparison (Thm. 21.2), division kernel and first-order test (Prop. 21.4), embedded circuits and one-line inverse (Prop. 21.5), difference-mark height detection on the varying pencil |

Scalar division on functions (§§14, 15.2, 17) | 
Oriented scalar torus $T\hookrightarrow G$, function values and ground arithmetic | 
Kummer quotient (13), Witt code (Lem. 14.3), canonical log contact lattice $E_x$, trace dual (19), exterior index (Prop. 17.2) and conductor order (Thm. 17.9) |

Global measured comparison (§§4–13) | 
Minimal arithmetic flat or prescribed geometry passing §5, signed extraction and tensor laws | 
Common scores, determinant and spectral bounds, admissible degree, binary-orbit core inverse (§11.2), matched ternary witness inverse (Thm. 13.1) |

Uniform arithmetic theorem (§§14–19) | 
Measured input plus polynomial ranks, Witt estimates and descent (§14), or switched route (§16) | 
(Q1), intrinsic (21) (Thm. 17.4), primitive basis (Prop. 15.2), curve bypass (Thm. 17.6), exterior and quadratic $abc$ bounds, targets (Thms. 18.1, 19.1) |

Conclusion. The scalar end of the marked extension supplies the division fibres whose tame quotient gives the Euler direction. This determines the allowed integral motion lattice and its trace annihilator. Its uniform noncontraction (21) is an arithmetic theorem, supplied here by the measured and vanishing argument (and by effective rational $abc$ alone on every rational curve stratum); the period comparison alone has not proved it. The generated structure is rigid over its named observations. A stronger, pre-limit ternary experiment (Theorem 13.1) determines the coupled tensor witness; enriching the stabilized core by geometric or motion functors leaves its witness fibres unchanged (Theorem F.2), and it remains open whether the generated record forces this experiment. Integral lifts have independent deformation data invisible at any prescribed finite depth and reconstructed by all-depth arcs (Theorem 20.2). These statements support a plausible candidate ambient arithmetic geometry and marked objects over it in the specified sense, without identifying a unique global ambient geometry (facing the closed-leg obstruction above) or identifying an unpublished external definition.

Contributions and verification.

Jeremy Rodgers conceived and developed Reflective Mathematics within Shadow Theory, posed the common-source and literal-target questions, directed the comparison of division, tensor and measured constructions, identified changes of objective during the investigations, and commissioned and integrated the mathematical work. AI systems contributed extensively to proof construction and critical review, source comparison, computation, writing and typesetting, including independent scrutiny of quantifiers, extremal rates, integral comparisons, and finite-field mark orders. The arithmetic flat, original degree, vanishing machinery and native target proofs are due to Alpöge, Anonymous and Claude; the analytic tensor methods, Euler bases and cited solver and tensor implications are OpenAI's. The independent exact-cut and replication antecedents are identified in Section 9. The new proofs and transfers in this article , including the matched ternary reconstruction (Theorem 13.1), witness lift and fibre theorems (Appendix F), trace-annihilator equivalence and Belyi curve-stratum motion (Theorems 17.4–17.6), conductor-order quadratic $abc$ and deep-class digit separation (Theorem 17.9, Proposition 17.10), all-depth arc reconstruction (Theorem 20.2), and the Section 21 root-descent, integral nodal universal-extension comparison, division-kernel, first-order interpolation, difference-mark height detection, and marked-line constructions (Theorem 21.2, Lemma 21.3, Propositions 21.1, 21.4, 21.5) , are new mathematical arguments subject to independent specialist review (with Lemma 21.3 root descent, the integral nodal comparison of Theorem 21.2, the non-coordinate upper bound of Theorem E.7(iii), split-2 local principality in Theorem 17.9, annular sieve uniformity in Proposition 17.10, the universal-cover derivative at 2 in Proposition 21.4, and the shared-sample steps of Theorem 13.1 highlighted for scrutiny). Sutherland's checks of the original and readable Lean developments and the finite computations in Appendix D have different scopes; neither verifies these new arguments formally.
