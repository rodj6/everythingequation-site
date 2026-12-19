Different observations reconstruct different layers of the structure. Theorem 13.1 proves that before balancing, order comparisons on unweighted ternary relations with permutation-equivalent matrix flattenings recover the coupled rational tensor laws.

13.1 Three labels before and after framing

Let $U,V,W$ be saturated in $\Z^d$ with all pair sums saturated. Over a DVR, besides the eight Boolean membership lines and the ordinary triangle there are line blocks $\langle e_1\rangle,\langle e_2\rangle,\langle e_1+e_2+\pi^j e_3\rangle$ and their dual plane blocks, $j>0$. Write $\alpha(k)$ for the triple intersection excess in the $k$-window and $\zeta(k)$ for the triple sum deficit, relative to $k$ times the generic masses, in units $1/d$. In the displayed block the pair minors are units. Eliminating the first two columns leaves multiplication by $\pi^j$; thus $d\zeta(k)=\min(k,j),\ \alpha=0$. In its dual the remaining kernel equation is $\pi^jx_3=0$, giving $d\alpha(k)=\min(k,j)$ and $\zeta=0$. The local normal form [4, Thm. 3.2] then recovers the multiplicities by negative second differences. For example the three lines with third generator $e_1+e_2+12e_3$ have three generic singleton labels. At two $3\zeta(k)=1,2,2,\ldots$; at three it is $1,1,\ldots$; elsewhere it vanishes. There is respectively one line block of depth two, one of depth one, or three independent singleton lines, with no plane or triangle blocks.

In general subtract the line blocks from the singleton counts and plane blocks from the pair counts. For normalized field dimensions write $a=\mu(U\cap V\cap W), z=\mu(U+V+W), b_i=\mu(U_j\cap U_k)$, $c_i=z-\mu(U_j+U_k)$. The uncorrected field masses for empty, triple, singleton and pair are $1-z,a,c_i,b_i-a$. The triangle mass is $t=\sum\mu U_i-\sum b_i+a-z$. In the incidence experiment of the introduction release the $W$-edges in reverse order, then the $V$-edges in reverse order except $V_0$, then the remaining axes. For $b=\min(k,v_p N)$ the only possible losses are $\alpha(k),\,tb+\zeta(b),\,\zeta(v_pN+k)-\zeta(v_pN)$; the completed sum is $\alpha_p+\zeta_p+t v_p N$ [4, Thm. 6.1]. These formulas extend numerically to generated unary triples with clean pairs, using the depth measures, without an internal DVR basis decomposition [5, §23].

On two copy axes $e,f$, the six-slot design $(e,U),(f,V),(e+f,W),(f,U),(e,H),(f,H)$ and the five-slot design $(e,U),(f,V),(e+f,W),(e+2f,H),(f,H)$, $H=\Z^d$, detect agreement of all homogeneous outputs from the aligned size $2d$, allowance-one table including grade presence. For $d\ge3$ these counts are optimal among universally spanning fixed two-row designs, respectively totally unimodular and unrestricted [4, Thms. 4.1, 4.3]. The gcd $D(y)$ of feasible basis determinants is recovered by adjacent counts; with the next scale it is the ideal quotient $(G_3(y)\Z:G_2(y)\Z)$. Size $d$ need not suffice.

All local types still miss global equivalence: the ordered lines on $e_1,e_2,e_1+b e_2+m e_3$, $(b,m)=1,\ m>2$, are globally equivalent precisely for $b'\equiv\pm b\bmod m$ at fixed $m$. The stabilizer of the first two lines has sign diagonals on their axes and an arbitrary integral shear in the third column; this gives the congruence and its converse, whereas local units remove $b$. Supply now a fixed internal frame, and let $V_A$ be squared covolume of $AU$, obtainable by (6). For the projector $P$ onto one known-rank label, the rank-two determinant lemma on an orthonormal basis gives

$V_{I+te_ie_j^t}/V_I=1+2tP_{ij}
+t^2\{P_{jj}(1-P_{ii})+P_{ij}^2\}.$

Measure the identity, one oriented shear on each pair and its reverse on a spanning tree. At $t=1$ reversal gives diagonal difference $P_{jj}-P_{ii}$; the trace fixes the diagonal. Writing $R_{ij}$ for the ratio, $P_{ij}=-1+\sqrt{R_{ij}-P_{jj}(1-P_{ii})}$ since $2P-I$ is orthogonal. Then $U=\ker(I-P)\cap\Z^d$. This uses $d(d+1)/2$ fixed readings per label. If $\covol U\le B$, all squared volumes are integers at most $4B^2$ (the shear has only one singular value above one). Errors in log covolume less than $\frac12\log(1+1/(8B^2))$ allow rounding every reading exactly.

13.2 Joint laws on a fixed catalogue

Fix $p,H$, the mixed alphabet, filters and a countable preparation language closed under rational offsets, levels, disjoint copies, full products and separate perturbations of column groups. On each fixed raw projection matrix require a uniform mean full defect bound $C(B)/\log p$. Let $F(A)$ denote the random row-normalized scalar score and $T_k(B)$ the unnormalized random window table. Then on the closed convex hull of attained joint laws each of the following determines the joint law by an affine homeomorphism:

$\operatorname{law}F,\qquad (\mathbb E F(A))_A,\qquad
 (\mathbb E T_k(B))_{k,B},\qquad\operatorname{law}T .$

The means are $\Delta_p(A)/r_A,\ N_{p,k}(B)$. The integer table is almost surely extreme in the compact space defined by the rank, transport, depth and full-floor product laws; its extreme boundary is closed and each point has a unique representing probability there [5, Thm. F].

For clarity, the extra input needed for the direct realization is at fixed width. On the sites in Section 7 first take the $j$-limit for arbitrarily many fresh blocks; unused blocks have zero centred value. On block sums $F_L$ is the normalized soft sum $L\log(\sum r_i e^{F_i/L}/\sum r_i)$. On unions of columns it is bounded by the unnormalized soft sum. Integral substitution and deletion of an upper triangular block survive after the finite column tags are relayed at cost $O(b_j)$. The two-copy pivot therefore bounds $e^{F_L(x\vee y)/L}+e^{F_L(x\wedge y)/L}$ by $e^{F_L(x)/L}+e^{F_L(y)/L}$, giving submodularity. Use $N$ disjoint copies of each factor. At a derivative $a$ choose $\xi>0$ so a one-factor tilt costs at most $\xi(a+\epsilon/2)$. Raise words with empirical fraction at least $a+\epsilon$ by $c=N\xi\epsilon/4$. Compared with the full product tilted by $\xi$ and translated down, their contribution lies below the old score by $c$. Hence their subgradient mass is at most $L\log(1+e^{-c/L})/c$. The opposite tilt handles the lower tail. Taking $N$ large at fixed $L$ and averaging positions yields products of marginal derivatives on one sample. Pad nonspanning groups first; at ties approach by differentiability and use compactness of the marginal simplices. These closed supporting inequalities pass through the width limit. A direct table is a barycentre of cluster tables; use its representing law, not the barycentre as an extreme sample. On common refinements, the difference between two matched preparations is bounded by their two nonnegative gains on the union. Both expectations tend to zero, giving almost-sure matching in the joint limit.

Integrating corner secants on finite grids reads mixed moments of one scalar table. Clip to bounded grids first, then remove marginal tails; polynomial approximation on compact boxes determines each finite-dimensional law. Stacked gates and the two successive kernel limits of Section 11.2 transfer lengths; their fixed-matrix mean bounds control the approximation. This supplies the hypotheses for the extreme-table and measurable inverse arguments of [5, §26] on these direct laws and on the ordered mixtures. The two Borel conversions are inverse on common conull sets. On actual families the whole aggregate $\sum_q\log q\,(J-\Delta_q)$ suffices: use two output floors and multiply by $p^k$; subtraction cancels all other primes. The fixed-depth tilt estimate at the end of Section 7 isolates the steps.

A different inverse before taking balanced limits.

At unit tensor price let $D_S(U)$ be the sum of the expected losses on $U\boxplus_S 1$ tagged on every site of width $w>0$, with no extra $\log p$. For primitive integral $U$ put $L=w\log(\#\text{entries}), a_n(t)=\lceil nt/\log p\rceil$, $0\le t\le L$. Then

$\frac{D_S(p^{a_n(L)}U^{\otimes n})-D_S(p^{a_n(t)}U^{\otimes n})}{n}
\longrightarrow \mathbb E(P_p(U)-t)_+ .$

All other prime and geometric terms cancel. Each local tagged price is $\phi_w(s)=w\log(1+e^{s/w})$; it differs from $s_+$ by at most $w\log2$. A $p$-unit entry and the sum bound give $0\le P_p(U)\le L$. Thus the absolute error is at most $2(w\log2+\log p)/n$, plus the total measurement error divided by $n$. Right derivatives recover the tail including its jumps. Products with all nonnegative multiplicities give Laplace moments of finite lists on a common sample; polynomials in $e^{-P}$ are dense on the compact box. Restore rational scalars and use a countable grid of labelled placements and wire continuity. Dilation reads $H(T)=\lim_j\mathbb E P_p(T;jy)/j$ from the uniform budget. For a fixed algebraic extension of $H$ the stabilizer-invariant lift of a given rational law is unique: take powers before integral trace encoding on a Galois field. Division by the power tends to the maximum over conjugates; all products recover orbit supports. Including all conjugates makes their coordinate sum fixed, so nonnegative supporting directions suffice. Equal-norm orbit points are exposed by their own inner products. Compactness gives common conjugation and invariant integration gives the unique measure [5, Thm. A180.5]. This theorem concerns pre-limit observations, not recovery of an entire tensor witness from the post-limit scalar table.

Reconstruction within flattening-equivalence classes by unweighted ternary comparisons.

The pre-limit inverse above can be strengthened sharply so that it uses only the order of unit-price aggregate deficits on pairs of unweighted $\{0,1\}$ ternary relations whose matrix flattenings agree across every proper bipartition cut. Consider the rational homogeneous geometry $H$ and unit-price probability laws of Section 5 satisfying (3) with the product, integral restriction, fully tagged sum, and wire rules; retain one sample per prime for each finite calculation. Identify rational witnesses by $H$ and the joint distribution at each prime (not by sampling spaces, auxiliary ultrafilters, or cross-prime couplings), and for algebraic lifts restrict to stabilizer-invariant lifts modulo one common Galois substitution. Use the labelled triangles with vertices $(-n,-n),(3n,-n),(-n,3n)$ ($n\ge 1$), or any fixed sequence of nondegenerate triangles whose interiors exhaust the plane. On one such triangle of half-perimeter $g$, define the finite unit-price aggregate (with no $\log q$ factor) and local exponential price

$D(T)=\sum_q\bigl(H(T)-\mathbb E_q P_q(T)\bigr),\qquad
 Z_q(T)=\exp\bigl(P_q(T)/g\bigr).$

A ternary relation is a nonempty $\{0,1\}$-valued indicator array on three finite alphabets. Call two ternary relations on the same triangle matched if, for each of the three bipartition cuts, their matrix flattenings agree up to (cut-dependent) row and column permutations.

Theorem 13.1 (Matched-flattening ternary reconstruction)

On the coupled rational tensor witnesses of Section 5 (before balancing), the single order bit $D(T)>D(T')$ on matched pairs of finite ternary relations in the same triangle, ranged over all the exhausting triangles and finite alphabets, determines the rational witness completely (and with the stabilizer-invariant algebraic lift, up to one common Galois substitution). Conversely, the witness determines all such order bits. The comparison probes can be chosen as finite products of the explicit preparations constructed in the proof below. Moreover, all one-site and two-site price laws are forced independently of the witness; hence if inequivalent rational witnesses exist, three sites are necessary in site count and sufficient even under the flattening-matching restriction.

Proof

We build an eight-entry matched anchor, isolate each prime via a Smith-calibrated probe, and encode arbitrary integral three-arrays into unweighted relations by unimodular shears.

Step 1: An eight-entry matched anchor pair. Write $s_1,s_2,s_3$ for the side lengths opposite the three corners of the triangle, and put $x_i=2^{s_i/g}<2$ (strict inequality holds because the triangle is nondegenerate). For $a,b\in\{1,2\}$, define the relation $U_{ab}$ from a shared equality index of size $t=4/(ab)$, a wire of size $a$ between sites $2$ and $3$, and a wire of size $b$ between sites $1$ and $3$: its support consists of all triples

$\bigl((h,j),(h,i),(h,i,j)\bigr),\qquad 1\le h\le t,\;1\le i\le a,\;1\le j\le b.$

Form the disjoint-block sums $A=U_{11}\boxplus U_{22}$ and $B=U_{12}\boxplus U_{21}$, each having eight entries and format $(6,6,8)$. On each of the three bipartition cuts (placing the singleton site as rows), every nonzero column has a single $1$, and within block $U_{ab}$ the row degrees on sites $1,2,3$ are $a,b,1$, repeated $4/a,4/b,4$ times respectively. Thus the multisets of row degrees across the two blocks of $A$ and $B$ match on every cut (as do the counts of zero columns), giving the required cutwise row and column permutations. By the wire and fully tagged sum rules, both the exponential geometric value and every exponential local sample value take the deterministic constants

$A\colon a_*=4+x_1x_2,\qquad
 B\colon b_*=2x_1+2x_2,\qquad
 a_*-b_*=(2-x_1)(2-x_2)>0.$

(Note that $D(A)=D(B)=0$; isolating witness data requires coupling with a prime-sensitive tag.)

Step 2: Smith calibration and prime isolation. Let $J_r$ be the $r\times r$ all-ones matrix and $E_d$ the three-site diagonal relation of size $d$ (omitted if $d=0$). Place $J_{p+1}-I_{p+1}$ on each of the three edges, tensor the three edge copies, and regroup at the three vertices to obtain a relation $K_p$ of format $(m,m,m)$ with $m=(p+1)^2$. Subtracting coordinates in the cokernel of $J_{p+1}-I_{p+1}$ identifies all generators with one remaining relation $p$, so each edge matrix has Smith factors $(1^p,p)$. By Section 5.1 and integral invertible changes on each edge, the exponential geometric value of $K_p$ and every exponential local value at $q\ne p$ equal $m=(p+1)^2$, whereas at $p$ (at unit scale $\xi=1$, contrasting with the direct scale $\xi=1/\log p$ in Theorem 5.2) every sample takes the deterministic value

$m'=\prod_{i=1}^3\bigl(p+p^{-1/s_i}\bigr)^{s_i/g}<m.$

For any ternary relation $Y$ on the triangle and any integer $d\ge 1$, define (using full tags on all three sites)

$R_d(C,Y):=D\bigl((C\otimes Y)\boxplus K_p\boxplus E_d\bigr)
          -D\bigl((C\otimes Y)\boxplus E_{m+d}\bigr),\qquad
 Q_d(Y):=R_d(B,Y)-R_d(A,Y).$

Grouping the two positive terms into one tensor product and the two negative terms into another yields a single comparison between two unweighted relations that are matched: for each fixed block tag, the $A$-to-$B$ substitution is matched on every cut, and tensor products and block sums preserve cutwise permutations (it is not required that $K_p$ and $E_m$ be matched). Inside each $R_d$, fully tagged additivity cancels both the geometric terms and every prime $q\ne p$, leaving, with $Z=Z_p(Y)$,

$Q_d(Y)=g\,\mathbb E_p\int_{m'}^m
  \frac{(a_*-b_*)\,Z\,dt}{(d+t+b_*Z)(d+t+a_*Z)}.$(8)

On the singleton relation $Y=1$ (where $Z=1$), $Q_1(1)>0$ is a known strictly positive witness-independent constant. Comparing integer powers of the matched pair for $Q_d(Y)$ against powers of the calibrator pair for $Q_1(1)$ (reversing the two sides on the calibrator to place positive terms together) keeps both sides matched and unweighted and determines the exact rational cut of $Q_d(Y)/Q_1(1)$ (including equality), with no numeric price or unmatched comparison supplied.

If $Y$ has $M$ nonzero entries, then $0<Z\le M$ by the entry bound; using $0\le 1-((1+u)(1+v))^{-1}\le u+v$ for $u,v\ge 0$ with $u=(t+b_*Z)/d$ and $v=(t+a_*Z)/d$ yields

$0\ \le\ \mathbb E_p Z-\frac{d^2\,Q_d(Y)}{g(m-m')(a_*-b_*)}
  \ \le\ \frac{M\bigl(2m+(a_*+b_*)M\bigr)}{d}\qquad(d\ge 1).$(9)

Thus the matched order bits determine $\mathbb E_p Z_p(Y)$ for every ternary relation $Y$. (If readings carry a fixed absolute error $\tau$, replacing each side by its $k$-fold tensor power and dividing by $k$ with $k/d^2\to\infty$ yields the same limit.)

Step 3: Unimodular ternary encoding and recovery of joint laws. For any integral three-array $X$ on the triangle, there is an explicit $b=b(X)\ge 0$ and separate unimodular changes on the three enlarged alphabets such that $X\boxplus E_b\sim_{\mathrm{GL}(\Z)^3}Y_b(X)$ is a $\{0,1\}$ ternary relation. Indeed, first adjoin $a=\max(0,-\min X)$ fresh diagonal letters; on each leg shear each fresh basis vector by adding the sum of all old basis vectors (leaving old vectors fixed). This adds $a$ to every old entry while every mixed entry is $0$ or $1$ because each fresh index identifies its unique diagonal summand, producing a nonnegative integral array $U$. Next negate the entire first leg of $U$ and adjoin $c=\sum U_{ijk}$ further diagonal letters, one per unit occurrence at $(i,j,k)$, shearing its three fresh basis vectors by $e_i,e_j,e_k$ respectively (extending the negation as identity on these fresh letters). The old block cancels to zero and every other entry is $0$ or $1$ by uniqueness of the fresh index; setting $b=a+c$ (padded by an unused diagonal if $X=0$) achieves $X\boxplus E_b\sim_{\mathrm{GL}(\Z)^3}Y_b(X)$ via integral invertible maps. Consequently $Z_p(Y_b(X))=Z_p(X)+b$ on every sample, so (9) determines $\mathbb E_p Z_p(X)$ after subtracting the known integer $b$.

Applying this construction to monomial products $X=\bigotimes_i X_i^{\otimes m_i}$ ($m_i\ge 0$) on one sample before taking expectations recovers every mixed moment of $(Z_p(X_i))_i$, hence their joint distribution by polynomial approximation on compact boxes. Clearing scalar denominators extends recovery to all rational arrays on the triangle. For any finite list of arrays at arbitrary plane placements, enclose all their sites strictly inside one exhausting triangle; binary wire transport [5, App. A, wire transport] expresses each sample price as a countable supremum of normalized corner prices of contractions of powers minus known wire costs, recovering the joint distribution of the list as a Borel pushforward of the same corner law. Finally, for every integral $T$, (3) gives $H(T)=\lim_{k\to\infty}k^{-1}\mathbb E_2 P_2(T;k\mathbf y)$ with error at most $\log\|T\|_2/k$. Uniqueness of the algebraic extension up to one conjugation [3] and uniqueness of the stabilizer-invariant lift [5, Thm. A180.5] complete the reconstruction. At one site the local price is the log coefficient maximum, and at two sites every sample obeys the deterministic Smith formula of Section 5.1, so all one- and two-site laws are witness-independent.

Notice that the two sides of $Q_1(1)$ already exhibit a finite matched pair of unweighted ternary relations on which $D$ differs (independently of the witness and without any balanced limit). Theorem 13.1 stands alongside the flattening-blindness and parity-tensor obstructions of Theorem E.5 and Proposition E.6 in Appendix E, while Appendix F gives the exact simultaneous feasibility criterion for lifting a stabilized record to a coupled witness and proves that enriching the stabilized record by geometric or motion functors leaves its witness fibres strictly unchanged.
