<!-- Source PDF page 21 -->

## 6 A sharp simultaneous estimate for measured subspaces

The estimate here concerns the arithmetic object of [13, Definition 2.16], a reconstruction of the work of Alpöge, Anonymous and Claude [1]. Its construction uses two different counts. One gives a geometric value to a readable label. The other bounds the size of the vector left after some letters have been summed out. We retain the first count in full. A signed reconstruction allows the second to be made with squares.

6.1 The test and the assertion

We recall the conventions that affect the statement. Over Q one has a system of selected subspaces of the finite powers of a vector space, closed under sums ∨, intersections ∧, matrix images and inverse images. Write ⊤_{I},⊥_{I} for the full and zero subspaces in arity I. The dimension µ is real, strictly increasing on strict inclusions, modular and additive on external sums, with µ(⊤_{I}) =|I|. The system has the completeness, rank and filtration laws of [13, Definitions 2.2, 2.3, 2.5 and 2.11]. In particular filtrations decrease and are left continuous. A step in the following test means one F_{x}(a), with a∈ R and x admissible.

To specify the range of x, let Y = N^{2}, with N starting at zero, and use words in ∏_{(a,b)∈Y}[a+2], where [d] denotes a d-element alphabet. Order equivalence relations by inclusion and let E_{I} be agreement on I. A path of relations x(t), t∈ R, is increasing, of finite range, takes both extremes and is constant on some (t−δ,t] at each t, with δ>0. Admissibility requires a finite block I such that

```text
E_{I}≤x(t) (t>0), x(t)=(x(t)∨E_{I})∧E_{I}c (t≤0).
```

<!-- Source PDF page 22 -->

Here the join is equivalence closure of the union. We say x is supported on I. A renaming permutes the words on some finite block independently of all other coordinates and fixes those other coordinates. The sum of paths on disjoint blocks is their pointwise join for nonpositive times and their pointwise meet for positive times. The neutral path 0 is equality through time zero and the universal relation thereafter. Its step F_{0}(a) is full for a≤0, zero otherwise. The dilation tx for t>0 has value x(u/t) at time u, so that F_{tx}(a) =F_{x}(a/t).

At each prime p, write o=o_{p} for the unary origin, r_{p}=rel_{p} for the directed relative size and L_{p} for the comparison from rational to local subspaces. In particular r_{p}(D,E) =r_{p}(D∨E,E) =r_{p}(D,D∧E). Directed relative size adds along nested chains and vanishes precisely for D≤E. The shifts τ_{u} preserve relative size and P_{u}=τ_{u}o^{I} decreases in u. We use P_{u} in the arity in question. A pure D≤o^{I} satisfies D∧P_{u}=τ_{u}D for u≥0. Each L_{p}S is pure of rankµ(S), with

```text
r_{p}(L_{p}S,P_{u})=uµ(S) (u≥0), r_{p}(D,E)=_{u}lim_{→∞}r_{p}(D,E∨P_{u})
```

for the local subspaces in the comparison lattice. See [13, Definition 2.12, Lemma 2.13 and Definition 2.16(ii)]. The maps L_{p} preserve external sums and satisfy tL_{p}S≤L_{p}(tS) for integral t. The possible strictness of this inclusion enters the test.

Take a finite row set I, arbitrary steps U_{j} =F_{xj} (a_{j}) for j∈I, and an ordered list of integral columns v_{1},...,v_{n}∈ Z^{I}, n≥0. There is no compatibility requirement on the paths. Set

$$
S_0=\prod_{j\in I}U_j,\qquad S_i=S_{i-1}\vee v_i\top_1,\qquad V=[\,1_I\mid v_1\ \cdots\ v_n\,].
$$

For S_{n}=⊤_{I} let 𝒲 be the set of nonnegative real matrices w on the entries of V , zero wherever V is zero, with row sums one and column sums in the given order

$$
\left((\mu(U_j))_{j\in I},\;(\mu(S_i)-\mu(S_{i-1}))_{1\le i\le n}\right).\tag{6.1}
$$

For a supported matrix of row sums one define

$$
A(V,w)=\sum_{w_{ji}>0}w_{ji}\log|V_{ji}|,\quad\operatorname{Ent}(w)=\sum_{w_{ji}>0}w_{ji}\log(1/w_{ji}),\quad C_2(V,w)=A(V,w)+\tfrac12\operatorname{Ent}(w).
$$

The entropy is a sum over rows. The original [13, Definition 2.16(iv)] requires some w∈𝒲 with

$$
\mathcal L:=\sum_p(\log p)\sum_{i=1}^n r_p(L_pS_i,L_p S_{i-1}\vee v_i o_p)\ \le\ A(V,w)+\operatorname{Ent}(w).\tag{6.2}
$$

The sum includes 2 and is interpreted as an extended nonnegative sum.

Theorem 6.1 (Sharp measured existence). There exists one arithmetic object satisfying all of [13, Defini-tion 2.16] in which, for every ordered test above with S_{n}=⊤_{I}, a single w∈𝒲 satisfies

$$
\mathcal L\le C_2(V,w).\tag{6.3}
$$

The comparison can also preserve joins of two generating steps at every prime. In a universal upper bound of the form aA(V,w) +bEnt(w) the coefficients must satisfy a≥1 and b≥1/2.

For the construction one may start either with the arithmetic input of [13, Theorem 4.12], or with any fixed rational H having the geometric laws of Definition 3.1 and satisfying (2.3). Thus the fixed-prime condition of

Theorem 2.2 suffices under these laws.

The object includes the rational base, the independent product and density properties, the integral systems, actions and places, and the residue bases over F_{p} with their comparisons. Both choices of arithmetic input use the geometric construction of [13, §5] and the realizations of [13, §6]. We make no assertion about improvement on a previously chosen object. The proof occupies the rest of this section. First we give the two inputs to a common amplification. The first branch of the proof of Lemma 6.5 is independent of Theorem 7.1, (2.3) and the field comparison. This permits its use also in deriving the rational input.

<!-- Source PDF page 23 -->

## 6.2 Geometric extraction and a signed resolution

Use G(y) for the half perimeter of a placement y, also written G when fixed. A homogeneous flat means the geometric rational value of [13, Definition 3.2]. We use only nonzero tensors in value inequalities, omitting zero outputs. In the terminology of that definition the value at zero is reset to zero. Grouping at a common point, rational restriction, exact products, the sum bound of width G, convexity in the simultaneous placement, translation invariance and the equality-label law hold for these flats [13, Proposition 3.8, Lemmas 4.1, 5.5 and 5.7]. In particular the tensor imposing equality of d letters on a nonempty list of sites S has value G(S) logd. The hypotheses of Definition 3.1 give just such a flat.

Proposition 6.2 (Arithmetic input of Alpöge, Anonymous and Claude). In the formulation of [13, Defi-nition 4.2 and Theorem 4.12], there is a pointwise compact family 𝒦 of homogeneous flats with a minimal member H having the following property. For a finite list 𝒟 of tensors in the closed unit disk and δ_{0},κ>0, put

$$
\mathcal K_0=\{\Psi\in\mathcal K:\Psi(U)\le H(U)+\delta_0\text{ for all }U\in\mathcal D\}.
$$

There exists C>0 as follows. Let X be nonzero integral, positioned in the disk, with ambient log box size (sum of log alphabet sizes) at most N≥1. Suppose Ψ(X) ≥v_{∗} on 𝒦_{0}. Fix real s,A^{′} and a finite prime set P . Suppose that at arbitrarily large common k there are integers e_{p}≥0 and integral Z_{p,k} for p∈P such that

$$
Z_{p,k}\equiv X^{\otimes k}\pmod{p^{e_p}},\quad\|Z_{p,k}\|_{\max}\le e^{A^\prime k},\quad Z_{p,k}\ne0\implies H(Z_{p,k})\le sk,
\|X^{\otimes k}\|_{\max}\,e^{CNk}\le\prod_{p\in P}p^{e_p}.
$$

Here ‖·‖_{max} is the largest ordinary absolute entry. Then v_{∗}−κN ≤max(s,0). In particular C is chosen before X,N,P,v_{∗},s,A^{′}.

This is the deep input [1]. The ambient box is an allowed support box in the cited theorem. Increasing C only strengthens the size hypothesis, so its positivity is harmless. We need one consequence of minimality. For any fixed T and ϵ>0 the list and tolerance can be chosen so that Ψ(T ) ≥H(T ) −ϵ throughout 𝒦_{0}. Indeed every member of the compact set with Ψ(T ) ≤H(T ) −ϵ exceeds H somewhere by minimality. Scale the witnessing placements into the disk and take a finite cover by strict inequalities with positive margins. Use the least of those margins, or any positive tolerance for an empty cover. This is the isolation in [13, Lemma 4.1].

For a finite nonempty list K of offset vectors, denote by T[K] the tensor repeating each letter at all translates of its site by K, imposing equality among the repetitions. Say that T has gain at least c for Ψ if

```text
Ψ(T[K])≥Ψ(T)+cG(K)
```

for every such K. Gain zero always holds by projection to one translate.

Lemma 6.3 (The translated cube). Let T≠0 be rational at q≥1 legs i with positions y_{i} and nonempty finite alphabets Z_{i}×W_{i}. On a nonempty compact family of homogeneous flats suppose Ψ(T ) ≥H(T ) −ϵ, ϵ>0, and T has gain at least c for each Ψ. Let R≥1 be integral with ∑_{i}log|W_{i}|≤c+logR.

Fix m≥1, M= (m+1)^{q} and B=m^{q}. Translate a copy of T by p_{t}=∑_{i}t_{i}y_{i} for every t∈{0,...,m}^{q}. At each internal node r∈{1,...,m}^{q} group the legs i from copies r−e_{i}, where e_{i} is the ith unit vector. Give that node first letter ((z_{i})_{i},d) with dummy d∈[R] leaving entries unchanged, and second letter (w_{i})_{i}. Keep the other legs as exterior.

There are a fixed J_{0} and a positive integer ν_{0} such that at every positive multiple ν of ν_{0} there is a list of J_{0} nonzero exterior contractions of the νth power, one having value strictly above νM(H(T ) −2ϵ) for each Ψ. In a contraction one retains some first words at each node, chooses one second word as a function of the entire first word there, and sums over the retained first words. Nodes need not have distinct positions.

Proof. The number of exterior legs is 0<q(M−B) ≤q^{2}M/(m+1). We use the binary extraction theorem of Alpöge, Anonymous and Claude in [13, Lemma 5.26]. For clarity, for an array with a nonempty exterior and internal pairs of letters with common second alphabet W , that theorem requires a lower bound

```text
s+log|W|∑G(B_{r})
r
```

on the value after repeating the internal pairs at arbitrary nonempty finite lists B_{r} of positions. For one homogeneous flat it then gives, at some positive power, a nonzero contraction of the indicated kind of value per power at least s−ζ, for any ζ>0. This includes exterior width zero.

<!-- Source PDF page 24 -->

Each grouped leg is at p_{r}. After repetition, separate the original copies and the independent dummy equality tensors. In each copy use the common repetition index ω∈∏_{r}B_{r}, putting a leg at ω_{r} if it comes from node r and leaving each exterior leg at its original site. Duplicates at a common site can be inserted and removed by local linear maps. Subtract p_{t} from each copy’s placement. For every i,ω the mean over copies is

```text
y_{i}+M^{−1}∑(ω_{r}−p_{r}),
r
```

since every node occurs once for leg i. The list of offsets here has half perimeter M^{−1}∑_{r}G(B_{r}) by Minkowski additivity (integrate the sum of support functions). Convexity, gain and the dummy factors therefore give at least MΨ(T ) + (c+logR) ∑_{r}G(B_{r}). Apply the cited theorem with W =∏_{i}W_{i}, s=MΨ(T ) and ζ<Mϵ. The strict conclusion holds on a relatively open neighborhood of Ψ. Take a finite subcover and a common multiple of the powers. Repeating masks and selectors on consecutive blocks of words gives the same strict bound per power by exact products.

Lemma 6.4 (Signed survival and recovery). Let A_{z} be vectors in a real or complex Hilbert space indexed by z ∈ ∏^{B}_{b=1}𝒵_{b}. Suppose s ≥ 1 and |𝒵_{b}| ≤ 2^{s} for all b. There exist functions e_{b,j} : 𝒵_{b} → {0,1,−1} for 1≤j≤s+1 such that with C_{j}=∑_{z}A_{z}∏_{b}e_{b,jb}(z_{b}),

```text
∑ ∑ ∑ ∑ ∑
A_{z}= 2 b^{(jb−1)}C_{j}, ‖C_{j}‖^{2}≤2^{B} ‖A_{z}‖^{2}. (6.4)
z j j z
```

The first identity is pointwise in the coefficients of A_{z} and still holds on replacing the vectors by any other family.

Proof. For each pair (b,z_{b}) take s fair bits ξ_{j}∈{0,1}, all independent across pairs and indices. Set a_{0}=1, a_{j}=∏^{j}_{i=1}ξ_{i} for 1≤j≤s and a_{s+1}=0. Use e_{j}=a_{j−1}−2a_{j}. These are unit signs or zero and ∑^{s}_{j=1}^{+1}2^{j−1}e_{j}=1 by telescoping, including survival through the last toss. Multiplication over b gives recovery.

At one node of size d>0, let e_{j} now denote the vector of signs on its letters. For j≤s the entries have mean zero and second moment 2^{1−j}. For j=s+1 both quantities equal 2^{−s}. Hence ∑_{j} E(e_{j}e^{t}_{j}) has diagonal 2−2^{−s} and off-diagonal 4^{−s}. Its largest eigenvalue is 2−2^{−s}+ (d−1)4^{−s}≤2. By independence between nodes the quadratic form giving the expected sum of squared norms is the tensor product of these matrices, acting in each orthonormal coordinate of the span of the A_{z}. Its norm is at most 2^{B}. Take a realization no larger than the expectation. An empty letter set gives zero sums, and for no nodes the identity map suffices.

Signed second moments on parity networks occur in OpenAI’s [7, §8.2]. The shared-bit argument of [6, §A8] uses flips and signs, and the archimedean direct sum in [6, Theorem A.1(2)] already has the increment λ/2. The bridge in [6, §A10] retains the expected excess at infinity and over 2, with movement and dyadic error terms. Here the pointwise recovery in (6.4) will preserve the geometric lower bound for an entire compact family while each map used in the congruences is integral.

## 6.3 A square-sum bound on the cube

Lemma 6.5 (Signed amplification). Use one of the following two hypotheses.

(a) 𝒦,H are as in Proposition 6.2.

(b) H is a homogeneous flat satisfying (2.3), and 𝒦={H}.

Take the legs, alphabets, T,c,R of Lemma 6.3, now with T integral and nonzero. Require the gain bound for every Ψ∈𝒦 with Ψ(T ) ≥H(T ) −γ, for some γ>0. Order the legs and assume that there are probability laws P_{i} on Z_{i} conditional on the earlier pairs, such that

```text
|T(z,w)|^{2}≤e^{2A}∏P_{i}^{(}z_{i}|(z_{h},w_{h})_{h<i}^{)}. (6.5)
i
```

For each p in a finite prime set P let b_{p}≥0 be integral and Y_{p} integral with

```text
Y_{p}≡T (modp^{bp}), Y_{p}≠0 =⇒ H(Y_{p})≤H(T)−η.
```

If 0<α<1 and αη>G(y) log4, then

```text
(1−α)∑b_{p}logp≤A+(1)/(2)logR. (6.6)
p∈P
```

<!-- Source PDF page 25 -->

Proof. Write F=H(T ), G=G(y), Σ=∑_{p∈P}b_{p}logp. If every Y_{p} vanishes, a nonzero entry of T is divisible by ∏p^{bp} and has modulus at most e^{A}. This covers P empty. Otherwise F≥η. Fix

```text
0<ϵ≤γ, 8ϵ≤αη−Glog4, A_{0}=1+∑‖y_{i}‖_{2}, C_{1}=q^{2}(1+maxlog|Z_{i}×W_{i}|).
i^{i}
```

In particular F >8ϵ. In (a) isolate as above with Ψ(T ) ≥F−ϵ and obtain C with κ=ϵ/(C_{1}A_{0}), before choosing the cube side. In (b) use the singleton as passing family and put C =0 for the size calculation. Assuming failure, choose m so large that

```text
A+(1)/(2)logR+(C+1)C_{1}/(m+1)<(1−α)Σ. (6.7)
```

Take the contractions of Lemma 6.3 at this m, on the passing family, with common exponent ν still free to grow through multiples. Summing the squares. Fix one contraction and let 𝒵_{r} be its retained first words, including the dummy words. Write A_{z}(x) for its summand at exterior coordinate x and first words z= (z_{r})_{r}. The chosen second words are already determined. We claim

```text
∑|A_{z}(x)|^{2}≤e^{2AνM}R^{νB}. (6.8)
z
```

Fix x and the dummy words. Multiply (6.5) over all copies and power slots, and drop the factors for exterior legs since these are at most one. Visit nodes in order of increasing ∑_{i}r_{i}ord(i) with strictly increasing leg numbers ord(i). A predecessor h<i of leg i in copy r−e_{i} lies on the exterior or at r−e_{i}+e_{h}, strictly earlier. Thus every conditioning pair at this node is already known, even when an earlier selector mixes all legs and slots of its word. For fixed preceding data the product of the current probabilities sums to one over all first words with the prescribed dummy. Retention can only decrease the sum. Summing in reverse node order and then over R^{νB} dummy assignments proves (6.8).

There are at most exp(C_{1}νM/(m+1)) choices of x by the exterior leg count. Use Lemma 6.4 on the vectors (A_{z}(x))_{x} with

```text
( ⌈ ( ∏ )⌉)
s=max 1, νlog_{2} R |Z_{i}| .
i
```

This gives one realization for all exterior entries together. Every nonzero signed contraction satisfies

```text
(logF_{∞}(C_{j}))/(νM)≤A+(1)/(2)logR+(C_{1})/(2(m+1))+(Blog2)/(2νM). (6.9)
```

Retaining the geometric lower bound. Do this for each original contraction and take a diagonal direct sum X of all the signed blocks nonzero on this input, remembering their indices even for repeated blocks. Each exterior leg carries the same summand tag. The number J satisfies 1≤J≤J_{0}(s+1)^{B} by recovery, and logJ=o(ν) for fixed m. To obtain any one original contraction by restriction, kill the other tags, fold corresponding letters on each exterior leg and on one leg multiply the projections by the recovery coefficients before folding. There is an exterior leg. This uses large coefficients only in the rational geometric restriction. Thus

```text
Ψ(X)>νM(F−2ϵ) (6.10)
```

for every passing flat on the unscaled placement. The signed maps defining X itself have coefficients in {0,1,−1}.

Let G_{∂} be the width of the exterior placement. Fix ν large enough that

```text
logJ≤ν, G_{∂}logJ≤ϵνM, (Blog2+logJ)/(2νM)≤(C_{1})/(2(m+1)).
```

The tagged blocks have disjoint supports, so by (6.9)

```text
logF_{∞}(X)≤νM^{(}A+(1)/(2)logR+C_{1}/(m+1)^{)}. (6.11)
```

The ambient log box size is at most N=C_{1}νM/(m+1)≥1, using logJ≤ν on each exterior leg. Congruences and the order of summation. For each prime separately expand X^{⊗k} in each of its J^{k} blocks. There are D=kνM original factors. Substitute T=Y_{p}+ (T−Y_{p}) and keep terms with fewer than (1−α)D

<!-- Source PDF page 26 -->

differences, using exactly the chosen masks, selectors and signs. Call the result Z_{p,k}. Every omitted term is divisible by p^{ep} with

```text
e_{p}=b_{p}⌈(1−α)D⌉.
```

Indeed all other entries and all contraction maps are integral. Only tags present in X are expanded. No assumption is needed about how a block discarded on the original input behaves under substitution.

A difference costs at most F+Glog2 in geometric value if nonzero. For one tag word first prescribe the difference count at each t. At that translate sum the words of length kν with this count, at cost at most kνGlog2 above their maximum. Multiply the M sums and only then perform the contractions. For this count list the tensor before contraction has value at most

```text
D(F−αη+Glog4)≤D(F−8ϵ)
```

if nonzero, since more than αD factors are Y_{p}. Dummy letters are supplied by local vectors of ones. All the contracting rows are fixed on the block and act at common sites, so are rational restrictions even when the individual words are mixed. The remaining count lists and tags cost at most G_{∂}(Mlog(kν+1)+klogJ) by the sum bound, inserting the tags by restriction. Hence for all large k,

```text
Z_{p,k}≠0 =⇒ H(Z_{p,k})≤D(F−6ϵ). (6.12)
```

For fixed m,ν the number of terms, internal assignments and absolute sizes of products of the fixed entries are bounded by exponentials in k. A common A^{′} bounds the log maximum entries by A^{′}k over our finite list. It may depend on the actual Y_{p}. The two conclusions. In (a) scale positions by λ=((m+1)A_{0})^{−1} into the unit disk. By (6.7) and (6.11),

```text
‖X^{⊗k}‖_{max}e^{CNk}≤F_{∞}(X)^{k}e^{CNk}<e^{(1−α)DΣ}≤ ∏p^{ep}.
p∈P
```

Apply Proposition 6.2 using (6.10) and (6.12) scaled by homogeneity, with v_{∗} = λνM(F −2ϵ) and s = λνM(F−6ϵ). Since κN=ϵλνM, this forces F−3ϵ≤max(F−6ϵ,0), impossible. This is where the ambient allowance is removed. After division by νM its size is CC_{1}/(m+1) with C already fixed.

In (b) keep the unscaled X. The gap between (6.10) and (6.12) gives a fixed positive drop per power of X. Thus c_{p}(X) ≤−(1−α)νMb_{p}logp. At infinity take zero subtraction and use (6.11). All omitted terms are nonpositive by integrality, so (6.7) contradicts (2.3).

This second argument uses neither stationarity nor a simultaneous choice of sampled local functionals. An adelic comparison extending H supplies its input by the necessity direction of Theorem 3.3. Alternatively the rational criterion alone supplies it by Theorem 2.2.

## 6.4 The finite-prime estimate on a slice

We retain the prime prices of [13, Definition 5.19]. Fix a nonempty placement of width G>0. For nonzero rational T write v_{p}(T ) for the least p-adic order of a nonzero entry, v_{p}(p) =1. Put

```text
u_{p}(T)= inf∑ Glog∑exp((H(T_{i})−v_{p}(T_{i}))/G),
^{T=iTii}_{()} (6.13)
u^{∞}_{p} (T)=_{n}inf_{≥1}u_{p}(T^{⊗n})/n, q_{p}(T)=inf_{D} u^{∞}_{p} (T⊗D)−H(D) .
```

The decompositions are arbitrary finite rational ones with nonzero terms. The stabilizers D are products of equality labels of any positive integral alphabet sizes on subsets of the legs, with singleton alphabets elsewhere. The empty product and labels on the empty set are units.

Proposition 6.6 (Euclidean slices). In either case of Lemma 6.5, the q_{p} are finite, nonincreasing under integral restrictions with nonzero output, subadditive on products, exact on powers and satisfy the soft sum bound at width G. They shift by −v_{p}(a) on multiplying by a∈ Q^{×}, and adjoining D adds exactly H(D). On integral tensors q_{p}≤H.

Let T ≠ 0 be integral with distinguished leg using letters in 𝒜. For j_{0}≥0 suppose T has gain at least log|𝒜|−j_{0} on the flats Ψ∈𝒦 satisfying Ψ(T ) ≥H(T ) −γ, for some γ>0. For every finite prime set P ,

```text
∑(logp)^{(}H(T)−q_{p}(T)^{)}≤logmax‖T_{a}‖_{2}+(1)/(2)j_{0}, (6.14)
p∈P^{a∈𝒜}
```

<!-- Source PDF page 27 -->

where T_{a} is the slice at that letter.

Proof. By ultrametricity and the one-term decomposition, −v_{p}(T ) ≤ u_{p}(T ) ≤ H(T ) −v_{p}(T ). Tensoring decompositions gives product subadditivity and hence the power infimum is a limit. It has the same bounds, with exact powers. Integral restrictions and scalar shifts follow on the decompositions and then on powers. Concatenation gives the soft sum bound for u_{p}. For the limit, expand the nth power of a sum by words. For each summand U and δ >0 the cost of i copies is at most i(u^{∞}_{p}(U) +δ) +O_{δ}(1) uniformly in i≥0 by convergence. Group words by multiplicities, use product subadditivity and sum the exponentials by the multinomial theorem. Divide the log bound by n and let δ decrease to zero.

Suppress letters outside 𝒜 at the distinguished leg by projection, reversible by zero padding. Fix D and put U =T⊗D, A=logmax_{a}‖T_{a}‖_{2}. Order the distinguished leg first. Its T -letter is a second letter, and the remaining T -letters are first letters. For each active slice use the conditional distribution with masses |T_{a}(z)|^{2}/‖T_{a}‖^{2}_{2}, factored in that order by the chain rule. At null prefixes or on an inactive slice take arbitrary conditional laws. This gives (6.5). For each nonempty equality label put its first occurrence in the second letter at that leg and prescribe its later occurrences deterministically as first letters. This works also for singleton and overlapping supports. The value of a label of size d on S increases under repetition by G(K) logd, since the repeated hull is the Minkowski sum of the two hulls. Its initial value is common to all flats. Thus in U^{⊗n} the gain covers the entire second log alphabet size less nj_{0}, with threshold loss nγ. The probability bound uses exponent 2nA. Take R=⌈e^{nj0}⌉.

Write d_{p} =H(U) −u^{∞}_{p}(U) ≥0 and omit primes with d_{p} =0. If any remain, fix 0<α<1, then η with αη >Glog4, then 0<2δ <mind_{p}. For every large n take decompositions of U^{⊗n} of cost at most n(H(U) −d_{p}+δ). Retain only terms of valuation less than b_{p}=⌊n(d_{p}−2δ)⌋. The retained sum if nonzero has geometric value at most nH(U) −nδ, by the soft sum bound with the valuations removed at cost at most b_{p}. The omitted sum is divisible by p^{bp} locally. Thus the retained sum is p-integral, although individual summands need not be. Clear its denominators by a positive common multiple congruent to one modulo p^{bp}, possible since the reduced denominators are prime to p. This preserves the congruence and nonzero geometric value. For nδ≥η use (6.6), divide by n, let n→∞, then δ↓0, then α↓0. This proves

```text
∑(logp)d_{p}≤A+(1)/(2)j_{0}.
p∈P
```

Taking T the unit on singleton alphabets, A=j_{0}=0, proves u^{∞}_{p}(D) =H(D) for every p. For any nonzero rational T , projection to an entry a≠ 0 gives u^{∞}_{p}(T⊗D) −H(D) ≥−v_{p}(a). These adjusted costs decrease on adjoining further labels by product subadditivity. One common further product therefore approximates all the infima for P , giving (6.14). The same directed limit preserves the restriction, scalar and soft sum inequalities, taking common stabilizers for a sum. Use separate stabilizers for the product bound. For powers use cofinality of stabilizers D^{⊗n} for fixed n, and for adjoining a given label use cofinality of products containing it. The empty stabilizer gives the asserted integral upper bound.

## 6.5 From slices to supporting matrices

We now pass through the test construction of [13, §5]. A scalar test s= (V,x,β) has finite row and column sets ρ,κ, an integral matrix containing every standard basis column, and paths x_{i} and real offsets β_{i} on its columns. Write r=|ρ| and set

```text
Y_{s}(b)=^{∨}V_{i}F_{xi}(b−β_{i}),
∫^{i∈κ}_{()} (6.15)
J(s)=_{R} µ(Y_{s}(b))−r1_{{b<0}} db.
```

The positive tail is bounded by the sum of shifted marginal tails and the negative deficit by the complementary tails of one choice of basis columns. Gaussian marginals, including point masses at zero, give absolute convergence. In particular J adds on block sums. A nonnegative supported matrix of row sums one has supporting margins σ_{i}=∑_{a}w_{ai} at s if

```text
J(V,x,β^{′})≥J(s)+∑σ_{i}(β_{i}^{′}−β_{i}) (β^{′}∈R^{κ}). (6.16)
i
```

Write 𝒲_{s} for this set of matrices. These tests and margins precede the ordered tests in (6.3).

<!-- Source PDF page 28 -->

First use binary coordinates indexed by N and only admissible paths which are equality at t≤0. Fix a finite binary block I and a finite set E⊂(0,∞) containing the positive break levels of the paths under consideration. Thus the paths are constant between successive levels, including the right endpoint and excluding the left. We recall the encoding of [13, Definitions 5.6 and 5.8] to specify precisely the geometric input used below.

For j ≥|I| let Ω_{I,j} consist of lists u of 2^{j} binary I-words, each word occurring equally often. For an equivalence relation D write [u]_{D} for the list of classes on the block, extending each word by zero outside the block to test the relation. In particular [u]_{⊥} records u itself. Put

```text
√ ∫_{∞}
h_{j}(D)=log|{[u]_{D}:u∈Ω_{I,j}}|, h=log|Ω_{I,j}|, b_{j}= 2/2^{j}, c_{j}(x)=(1)/(2)b_{j0} h_{j}(x(t))dt.
```

For integral L≥2 put the lower and upper endpoints at (0,0),(0,L) and the class legs at (b_{j}e,0) for e∈E. The tensor T_{j}(s) has coefficient V_{ai} at

$$
\big((i,[u]_\perp),\ (a,[u]_\perp),\ ((i,[u]_{x_i(e)}))_{e\in E}\big)\qquad (a\in\rho,\ i\in\kappa,\ u\in\Omega_{I,j})
$$

and is zero elsewhere. Assign weight β_{i}−c_{j}(x_{i}) to the lower endpoint letter, zero to the others.

For Q=H or q_{p} the weighted value Q_{wt} is the supremum, over powers n≥1 and nonzero restrictions U to prescribed letter multiplicities on each leg, of (Q(U) + total letter weight)/n. Such a restriction is called a type. We use two facts about this construction.

1. By [13, Lemma 5.7] the counts may be taken on any coarser classes of constant weight. In particular the column and row counts alone suffice. The supremum can be approached at arbitrarily large lengths. Indeed a coarse type splits into polynomially many fine types for fixed alphabets, the sum bound costs o(n), and types can be repeated by restricting a larger type to consecutive blocks. The weighted values obey the same product upper bound, power and equality laws, soft sum bound and integral restriction rule with nonincreasing total weights. The rule includes taking the first nonzero coefficient of a polynomial restriction satisfying that weight condition termwise. These are exactly the hypotheses supplied by

Proposition 6.6 for the prime values.

2. For the one fixed H, Construction 5.9 and Propositions 5.14,5.17 and 5.18 of [13] give a normalized rational system with the renaming, compatible Gaussian and disjoint product and addition laws of [13,

Definition 5.2(i)–(iii)]. For this very system, for r>0,

```text
r^{(}H_{wt}(T_{j}(s))−L(h+logr)^{)}−→J(s). (6.17)
```

The limit uses the common free ultrafilter in j at fixed L, then L→∞. The construction of these ranks and this limit uses the homogeneous flat, before any prime-price estimate. The same formula holds for every choice of offsets.

Lemma 6.7 (The two counts on a type). Let U be a nonzero row and column type of T_{j}(s)^{⊗n}, with counts m_{a},n_{i}. Write C=∑_{i}n_{i}c_{j}(x_{i}), and let B be the log size of the upper endpoint alphabet used by U. Then

```text
( )_{()}
H(U)≤LB+C+O(n), B=nh+log_{(m}^{n}_{a)a} ≤n h+Ent((m_{a}/n)_{a}) .
```

The first upper bound holds also with any homogeneous flat Ψ in place of H. For a probability vector we use Ent(z) =−∑z_{i}logz_{i} with zero terms omitted. If H(U) ≥nL(h+logr) +C−D for D≥0, there is an integral incidence table π on the support of V with margins m_{a},n_{i} such that for every finite prime set P ,

```text
∑ ∑ ( )
(logp)(H(U)−q_{p}(U))≤ π_{ai} log|V_{ai}|+(1)/(2)log(m_{a})/(π_{ai})
_{p∈Pπai>0} (6.18)
+O^{(}log(n+1)+(D+n)/L^{)}.
```

The constants may depend on the fixed block, levels and test, uniformly in j,L,n,P .

Proof. We recall the geometric part of [13, Lemma 5.30], since it explains why the first entropy keeps coefficient one. Nonvanishing of a type gives one incidence pattern. Permutation of places and independent changes of balanced lists then give every row word with the stated counts, and likewise every column word. This gives the displayed B and the lower log size A=nh+log^{(}_{(n}^{n}_{i)i}^{)}. The multinomial bound follows by evaluating the multinomial law at the empirical proportions. With Y =max({0}∪b_{j}E) one has |A−B|=O(n) and

```text
Y^{2}max(A,B)=O(n).
```

<!-- Source PDF page 29 -->

Permutations of the n slots and of the 2^{j} list positions within each slot act by legwise permutations preserving the tensor and transitively at both endpoints. Along the bottom line the letters are coarsenings of the first one, with uniform fibres by transitivity. Identify them with successive prefixes, writing d_{ℓ} for the log size of each prefix coordinate and u_{ℓ} for its last retained abscissa. Then ∑d_{ℓ}=A and C_{∗}=(1)/(2)∑u_{ℓ}d_{ℓ}=C+O(n). Indeed the log size at level e is log^{(}_{(n}^{n}_{i)}^{)}+∑_{i}n_{i}h_{j}(x_{i}(e)). Integrate along the lower segment. The index word contributes at most Ynlog|κ|/2.

For a homogeneous flat Ψ write f(l) for its value with the upper endpoint at height l>0. A copy of the entire first letter at that endpoint can produce the required upper letter by a linear map, since all the lower letters are determined. Apply the triangle half-perimeter formula to each prefix coordinate to obtain

```text
∑ √
f(l)≤(1)/(2) (l+u_{ℓ}+ l^{2}+u^{2}_{ℓ})d_{ℓ}≤lA+C_{∗}+AY^{2}/(4l).
ℓ
```

Movement from 1 to l≥1 costs at most (l−1)B. This proves the upper estimate, also for Ψ. If f(L) ≥H(U)−1, then f(L) ≥LB+C_{∗}−O(D+n). Consequently A≥B−O((D+n)/L), and the secant from L/2 to L and convexity give

```text
f(L+t)−f(L)≥t^{(}B−O((D+n)/L)^{)} (t≥0).
```

For clarity, translate an offset list K to have rightmost abscissa and lowest ordinate zero. Choose (0,d_{K}) ∈K and write w_{K} for the horizontal extent of K. Put

```text
∫
g_{±}=(1)/(2) max⟨z,v⟩dθ, v=(cosθ,sinθ).
{±v2>0}^{z∈K}
```

Both are nonnegative by testing a point of ordinate zero, and g_{+}+g_{−}=G(K), d_{K},w_{K} ≤G(K). Adding (−w_{K},0),(0,0) to K raises only the lower integral, to w_{K}/2. In the repetition U[tK] enlarge the list this way on the bottom line alone. The copying bound [13, Lemma 5.5] applied to each prefix coordinate costs at most t(w_{K}/2−g_{−})A in total, since its old and new site hulls are Minkowski sums with the corresponding offset hulls.

The enlargement allows restriction to the original lower line with its full letter copied at (−tw_{K},0) and all upper copies at (0,L) +tK. Start with the original lower line and upper point (0,L+td_{K}). By transitivity, appending copies of an endpoint letter increases value by at least its log size times the increase in half perimeter of the entire placement [13, Lemma 5.29]. The left copy gives at least tw_{K}A/2. For the upper copies the half-perimeter increase divided by t tends as t↓0 to

```text
∫_{()}
(1)/(2) max⟨z,v⟩−d_{K}v_{2} dθ ≥ g_{+}−d_{K}−G(K)(Y/L)^{2}.
{v2>0,Lv2>Yv1}^{z∈K}
```

Indeed a direction off the ties contributes precisely when the original upper point maximizes. The difference quotients are bounded by the diameter of K. The excluded upper arc has angle at most Y/L and the integrand there is at most G(K) sinθ because the abscissas are nonpositive. Subtract the enlargement cost and use the secant bound. The lower right derivative of Ψ(U[tK]) at zero is at least

```text
d_{K}^{(}B−O((D+n)/L)^{)}+g_{−}A+^{(}g_{+}−d_{K}−G(K)(Y/L)^{2)}B ≥^{(}B−O((D+n)/L)^{)}G(K).
```

At zero, duplicates at a site leave the value unchanged. Convexity gives gain B−j_{0} with 0≤j_{0}=O((D+n)/L) for every required flat, with γ=1.

It remains to estimate the slices of this same U. Fixing an upper word fixes the balanced lists. For each table π with the prescribed margins supported on nonzero entries, the squared contribution is

```text
∏( ) ∏
^{ma} |V_{ai}|^{2πai}.
a^{(πai)i} πai>0
```

The choices assign column indices among the slots of each row. They give distinct lower words because the indices are retained, even for identical columns or repeated path labels. All remaining letters are then forced. Each used upper word gives the same sum over tables. Choose a largest contribution in this squared sum. There are at most (n+1)^{r|κ|} tables. Taking half the logarithm and bounding the multinomials gives the sum on the right of (6.18) plus at most (1)/(2)r|κ|log(n+1). Apply (6.14) with the gain just proved. At no stage in the geometric estimate was the type restricted to this one table.

<!-- Source PDF page 30 -->

Proposition 6.8 (Preliminary system). In either case of Lemma 6.5 the binary preliminary model of [13,

Definition 5.2] can be constructed so that for each scalar test s a single matrix w∈𝒲_{s} satisfies

```text
∑(logp)(J(s)−∆_{p}(s))≤C_{2}(V,w) (6.19)
p∈P
```

simultaneously for all finite prime sets P , with zero error. Here ∆_{p} are the additive prime functions of that definition.

Proof. Fix I,E,P as above. Take a common ultrafilter limit refining the successive limits in (6.17). Define the provisional f_{p} to be the limit of r((q_{p})_{wt}(T_{j}(s))−L(h+logr)) for r>0. For r=0 take zero and the empty matrix. The upper bound is J by integrality. At each L,j choose a common row and column type of length n≥L within 1/L per factor of the global supremum. Its total weight is ∑n_{i}β_{i}−C. Equation (6.17) and bounded offsets therefore give D=O(n) in Lemma 6.7 on a set in the ultrafilter. It follows that

```text
logr−Ent((m_{a}/n)_{a})=O(1/L), m_{a}/n−→1/r
```

by uniqueness of the entropy maximizer. For each prime the local supremum dominates the score of this type. Subtracting cancels its weights. Hence

```text
∑(logp)^{(}H_{wt}(T_{j})−(q_{p})_{wt}(T_{j})^{)}
p∈P_{()}
≤ ∑ (π_{ai})/(n) log|V_{ai}|+(1)/(2)log(m_{a})/(π_{ai}) +O_{P}^{(}log(n+1)/n+1/L^{)}.
πai>0
```

The main term is at most logmax_{a,i}|V_{ai}|+(1)/(2)log|κ|. All defects are nonnegative, so each normalized local expression is bounded below as required for the limit. Take the limit of rπ/n in the compact box [0,r]^{ρ×κ}. Its row sums are one and its column sums are limrn_{i}/n. Multiplying the last inequality by r gives (6.19) for f_{p}, by rm_{a}/n→1 and continuity of xlogx at zero with value zero. For each changed offset vector β^{′} the same type scores an additional ∑(n_{i}/n)(β_{i}^{′}−β_{i}) per factor. Apply (6.17) at both offsets to get (6.16) for this single matrix and every β^{′}. Comparisons in the presence of another block. The remaining comparisons of [13, Proposition 5.31] depend only on the geometric type laws, the price laws in Proposition 6.6 and the boundedness just obtained. We detail how these inputs are used, since additivity needs the comparisons after an arbitrary common test is appended.

A finite column index can be sent from the lower endpoint to the class legs at cost O(b_{j}) by equality labels. Thus one can erase and restore those copies in the limit. A unimodular row operation and integral column substitutions mixing only equal labels and weakly decreasing the offsets are then integral endpoint maps of nonincreasing total weight. This gives the required monotonicity whenever the resulting tests are admissible. For an upper triangular extension, assign row powers (1,0) and column powers (0,1) of a variable to the two blocks, so the diagonal degree is one and the upper right degree two. The lowest coefficient rule shows that the extension dominates the block sum. Multiplying a column by p scales a type by p^{ni}, exactly offset by raising its offset by one. A renaming permutes balanced lists and classes. Each operation can be confined to one branch, keeping the other fixed. For a common offset increase c on a branch of r_{1} rows, its row and column counts coincide on every nonzero type. Near maximizers of the local weighted score at either offset have at least the same global score, so the same lower bound and entropy argument force asymptotically uniform row proportions. Comparing in both directions gives r_{1}c in the limit.

For a block sum with r_{1},r_{2}>0 let u_{i} be the two bounded normalized local expressions. By the weighted soft sum bound with G=L+O(b_{j}), the weighted value less Lh is at most

```text
∑2
Glog exp((Llogr_{i}+u_{i}/r_{i})/G)=Llog(r_{1}+r_{2})+(u_{1}+u_{2})/(r_{1}+r_{2})+o(1).
i=1
```

This is Taylor expansion in 1/G in the successive limits. It gives subadditivity. Doubling is exact because two identical branches supply an independent equality label of size two on all legs, of value Glog2. Empty row blocks use only unused columns.

We recall also the disjoint addition comparison in [13, Construction 5.9 and Proposition 5.31]. Split the support as I_{1}⊔I_{2} so the first branch has labels on I_{1} and a common path to add on I_{2}. The other branch can use both blocks. Replace balanced lists in the first branch alone by pairs of separately balanced lists. Fully

<!-- Source PDF page 31 -->

balanced pairs have density α with |logα|=O(j+1) by multinomial counts. For m translates by separate permutations of the list positions each pair can be covered between k_{−} and k_{+} times with logm=O(j+1) and log(k_{±}/m) =logα+o(1), by [13, Construction 5.9]. The corrections c_{j} add on these two lists up to O(b_{j}(j+1)) by the same counts.

On a type with a slots in this branch, carrying one of m sheet indices at both endpoints contributes aLlogm. Indeed the branch word is known there, so its sheet coordinates can be packed into the first a slots and unpacked by permutations. Thus the indices act as weight Llogm per occurrence. Relay the sheet to the class legs by wires, at cost O(b_{j}log(m+1))=o(1) per factor, allowing a blank on the other branch. Apply the indicated permutations and erase these relay indices. At the endpoints enumerate occurrences of each pair, retaining k_{−} of them. The reverse restriction uses k_{+} copies of each pair. These two integral comparisons recover the original value from the product version by adding weight Llogα on this branch, up to o(1) for fixed L.

In the product version the second word splits into prefix coordinates for the added path. Each gives a conditional equality label on the endpoints and the levels where retained. The branch is known on all those legs, so the same packing applies. Compared with the plain second word the additional weight after subtracting the path correction is

```text
∑_{(}√_{)}
(1)/(2) L^{2}+b^{2}_{j}ξ_{ℓ}^{2}−L logd_{ℓ}=O(1/L),
ℓ
```

where ξ_{ℓ} is the last retained level and d_{ℓ} the coordinate size. Here the ξ_{ℓ} are bounded and b^{2}_{j}∑_{ℓ}logd_{ℓ} is bounded. The density adjustment cancels between the two tests. This proves invariance in the limit without factoring the appended branch. Additive replacement. Work in the commutative monoid of tests up to row and column permutations, with + denoting block sum. Suppress zero-row blocks. Set λ_{p}=logp and

```text
b(s)=∑λ_{p}J(s)− maxC_{2}(V,w).
p∈P^{w∈𝒲s}
```

The supporting set is nonempty by the construction and compact by (6.16). On a block sum it is the product of the two sets by support, additivity of J and independent variation of offsets. Thus b adds and ∑λ_{p}f_{p}(s) ≥b(s). A diagonal test d with identity matrix has zero maximum cost, hence f_{p}(d) =J(d) for each p∈P . This equals the sum of its offsets by centered marginals.

For each s choose a diagonal d_{s} of basis columns in it. Following [13, Lemma 5.32], put

```text
p^{′}_{p}(s)=inf_{d}^{(}f_{p}(s+d)−J(d)^{)}
```

over diagonal tests. The adjusted values decrease on adjoining a diagonal, and are bounded below by J(d_{s}) by column selection. Taking a common further diagonal proves ∑λ_{p}p^{′}_{p}(s) ≥b(s). Subadditivity follows using separate diagonals. Every comparison valid with arbitrary appended test persists. In particular

```text
p^{′}_{p}(t)+J(d_{s})≤p^{′}_{p}(t+s)≤p^{′}_{p}(t)+p^{′}_{p}(s),
```

using cofinality for adjoining d_{s}. Exact doubling and subadditivity imply f_{p}(ns) =nf_{p}(s) for all positive integers n, by dividing 2^{k} by n with bounded remainder and letting k→∞. The cofinal diagonals nd give the same property for p^{′}_{p}.

Seek additive real E_{p} satisfying ∑E_{p}(s) ≥b(s) and

```text
E_{p}(a)−E_{p}(a^{′})≤C if λ_{p}(p^{′}_{p}(a+t)−p^{′}_{p}(a^{′}+t))≤C forallt. (6.20)
```

These include bounds in [λ_{p}J(d_{s}),λ_{p}p^{′}_{p}(s)] by using E_{p}(0)=0. By product compactness it suffices to check finite systems, including the zero normalizations. An infeasibility certificate by the finite linear alternative would cancel the variables with negative total right side. Its multipliers may be taken integral, nonnegative on inequalities and signed on additivity equations. Indeed the variable coefficients are integral, and rational points are dense in the cancelling subspace with the specified zero coordinates. Strict negativity and strict positivity of the remaining inequality multipliers persist under a small perturbation. Clear denominators.

Let S sum the joint tests with their multiplicities. For each p let A_{p},B_{p} sum the two arguments in (6.20), with total constant C_{p}. Cancellation in the group completion says A_{p}+u=B_{p}+S+u for some monoid element u depending on p. Apply the comparisons one at a time with the remaining summands as context. Repeat with contexts u+iS, 0≤i<n, to get

```text
λ_{p}^{(}p^{′}_{p}(B_{p}+u+nS)−p^{′}_{p}(B_{p}+u)^{)}≤nC_{p}.
```

<!-- Source PDF page 32 -->

The first price is at least np^{′}_{p}(S)+J(d_{Bp+u}). Divide by n and let it increase to obtain ∑C_{p}≥∑λ_{p}p^{′}_{p}(S) ≥b(S), contradicting negativity. If P is empty use b≤0 directly. Hence ∆_{p}=E_{p}/λ_{p} gives all the additive comparisons and the joint bound by taking a maximizing matrix.

Finally take one ultrafilter containing all tails of triples of blocks, positive level sets and prime sets ordered by inclusion. At any fixed test and prime these functions eventually lie in [J(d_{s}),J(s)], and each comparison holds eventually. For any fixed finite prime set discard the other nonnegative terms of the larger sets. The supporting set at the fixed test depends only on J,V,x,β, and its maximum is unchanged. This proves (6.19) on the binary preliminary model.

## 6.6 Passage to all paths and places

Lemma 6.9 (Preservation of the joint bound). The stabilized model of [13, Theorem 6.9] can be constructed from Proposition 6.8 with (6.19) on all admissible paths. Its rational and local systems can be chosen as in [13,

Corollary 6.10 and Propositions 6.13,6.20 and 6.21] for those same J,∆_{p}.

Proof. We use the realizations in the cited construction. We specify the preservation argument, in particular the order of the limits. Since C_{2}≤A+Ent, the original input to each realization is available. To retain the stronger assertion we must track the scalar functions it realizes. In each of the three limits below, the matrix V and offsets β stay fixed. Only the path labels vary, and the new ∆_{p} are defined by taking the corresponding limits of the old functions.

For fixed V , the supported row simplices are compact and C_{2} is continuous there. In any common pointwise limit of the scalar tests take a cluster point of the weights for fixed s,P and errors tending to zero. For each fixed β^{′} the very same weights satisfy (6.16) before taking the limit. Thus the limit satisfies every such comparison, and the joint bound passes by continuity. Equivalently use a refining ultrafilter for the weights. This requires no countability of the offsets. Conversely when J,∆_{p} are fixed, maximizing C_{2} on 𝒲_{s} works simultaneously for all finite P . Even the empty prime set supplies supporting affine functions.

Here are the successive realizations.

1. In [13, Lemma 6.2 and Theorem 6.3], reserve disjoint binary sequences for the coordinates of Y . Read an alphabet of size d by ⌊du_{k}⌋ with u_{k} the binary fraction from the first k bits, numbering letters from zero. Pull back the positive part of each path and use equality at nonpositive times. The readings of every fixed finite block converge to the uniform law and the disagreement probability between k and k^{′}≥k tends uniformly to zero. The filtration distance tends to zero between such pullbacks by the joint and marginal partition entropy estimate of the cited theorem. This partition entropy is unchanged. The replacement bound there for both J and ∆_{p} is the sum of the filtration distances of the changed columns. Hence these are ordinary scalar limits. Support of the matrix is unchanged, so (6.19) holds for the new tests.

2. On a common finite block I, write x_{I}(u) =x(u) ∨E_{I}. For a lift by a use x_{I}(u−a) at u>0 and intersect it with E_{I}c at u≤0. For all large a these paths are equality at nonpositive times. By [13, Lemma 6.5] the lifted J decreases to an ordinary limit, independent of the supporting block. All prime values are bounded below by the sum of offsets of any selection of basis columns and above by the lifted J. One common free ultrafilter on positive integer lifts gives their limits, with the same support independence by common disjoint addition. This gives (6.19) for the limiting scalar functions. The realization in [13, Lemmas 6.6–6.7 and Theorem 6.8] has exactly this J. More explicitly, on a nonempty block take the positive elementary path equal to E_{I} on (0,1] and neutral elsewhere, with filtration T in the preceding system. At integer lift n approximate nT in marginal L^{2} within 1/n by constants on the intervals of a finite flag of T . Grade the lifted inputs on this flag and subtract the corresponding constants. At this fixed grading let a further common lift tend to infinity in the slicing lemma. The resulting integral before correcting the neutral label lies between the limiting J less r/n and the lifted integral at n plus r/n. Setting the neutral filtration to zero costs at most |κ|/n. The marginal limits are centered Gaussian with bounded second moments, as the difference from nT has the original Gaussian marginal in the joint law. A cofinal limit over supports and n realizes the prescribed J. The separate grading of two disjoint blocks in the same theorem recovers the product rule on this realization. Indeed appending a neutral identity at offset c to any column test of dimension function h(b) gives integral rc+∫_{c}^{∞}h(b) db. Differences give the integrals on bounded intervals, and averages from the

<!-- Source PDF page 33 -->

left recover all column ranks. The dimension of a generated expression {Az : Kz=0, z_{i}∈D_{i}} is the rank of the stacked matrix (K,A) minus that of K on these inputs. Thus the two-block approximations realizing the same integrals give the same dimensions. This argument uses no new selection of prime functions.

3. In [13, Theorem 6.9] let 𝒟_{N} consist of the positive divisors of (N!)^{N} . For each d∈𝒟_{N} use d disjoint copies of weight (d|𝒟_{N}|)^{−1/2}. The squared weights sum to one and the largest tends to zero. Refining each copy into q copies with weight divided by √q matches group d to group qd wherever present. For fixed q the missed squared mass is O_{q}(1/N) by counting the last v_{p}(q) exponents for p|q. The matching is simultaneous on all columns for each block. Indeed normalized copies in [13, Definition 2.10] use the same maps on all columns, with disjoint target blocks and transport of agreement on each block and its complement. The unmatched contribution tends to zero in filtration distance. Apply the scalar replacement estimate and a single ultrafilter in N to both sets of functions. The marginal second moments are preserved, and rank reconstruction again realizes the same limiting J. This gives the general pair law and normalized copies of the cited theorem. The test matrix has never changed in this limit, and C_{2} has no scaling factor.

The local representatives, pure lifts and residue comparisons can now be formed on this stabilized model as in [13, §6, in particular Theorem 6.25]. The two numerical uses of the old defect bound before the ordered test remain valid. A row of two ones costs at most (log2)/2 here, so the sum of the two directional discrepancies at a prime in [13, Lemma 6.15] is at most 1. For the saturated column ranks of [13, Lemma 6.19] the original upper bound ∑_{a}log∑_{i}|V_{ai}| follows by weakening and Jensen’s inequality on each row. It is independent of the simultaneous scaling of paths and offsets. Thus the comparison maps and the scalar representation formulas of that construction hold for the model satisfying (6.19).

## 6.7 One matrix for the ordered increments

Proof of the existence assertion of Theorem 6.1. We give the final passage of [13, Proposition 6.22] with the changed objective, to distinguish supporting margins at finite offsets from the required exact margins. Fix the ordered test with S_{n}=⊤_{I}. For t,θ>0 use the scalar test s on the same V with data

```text
(tx_{j},−ta_{j}) (j∈I), (0,−iθ) (1≤i≤n).
```

For any supporting margins, indexed by the two separate blocks,

```text
σ_{j}≤µ(F_{xj}(a_{j}−(nθ+1)/t)), σ_{i}≤µ(S_{i})−µ(S_{i−1}). (6.21)
```

Indeed raise the offset of basis column j by one. At b≤−nθ the old join contains S_{n}. Above that level, modularity bounds the growth by the change in this one marginal. Its integral there is the old marginal integrated from −nθ−1 to −nθ, bounded by its left endpoint value. For extra column i raise its offset by 0<h<θ. Only (−iθ,−iθ+h] changes. Throughout this interval earlier columns are present and the basis steps contain the U_{j}. The old join contains S_{i−1}, so the gain is at most the ith increment by modularity. Apply (6.16) in both cases, dividing by h in the second.

Fix p and temporarily write L=L_{p}, r^{′}=r_{p}, D_{i}=LS_{i}, W_{i}=v_{i}o. Then W_{i}≤D_{i}. Denote by U(x) the local representative of label x from [13, Proposition 6.13], with U(0)=o. With x^{s}_{k},β_{k}^{s} the actual test data put

```text
B=^{∨}τ_{−b}L(Y_{s}(b)), N=^{∨}V_{k}τ_{−βk}sU(x^{s}_{k}).
b∈R k
```

In these systems the shifts commute with integral images, joins and external sums by [13, Lemma 6.12]. Both B and N have finite relative size in both directions to the origin. Their signed values r^{′}(D,o^{I}) −r^{′}(o^{I},D) for D=B,N are J(s),∆_{p}(s) respectively by [13, Lemma 6.17 and Proposition 6.13]. Moreover N≤B. In fact U(x) =^{∨}_{b}τ_{−b}L(F_{x}(b)) by [13, Lemma 6.18 and Proposition 6.20]. Each translated constituent maps under its column into B by the integral image inclusion. Intersect the entire translated input with the inverse image of B to get a local upper bound containing those constituents, hence the join. It follows that

```text
r^{′}(B,N)=J(s)−∆_{p}(s).
```

Since Y_{s}(−iθ) ≥S_{i}, the spaces τ_{iθ}D_{i}, 0≤i≤n, lie in B∧o^{I}.

<!-- Source PDF page 34 -->

Separate the increments at successive cuts. Set

$$
C_0=D_0\vee\bigvee_{i=1}^n \tau_{i\theta}W_i\vee P_{(n+1)\theta},\qquad C_i=C_{i-1}\vee\tau_{i\theta}D_i.
$$

Earlier terms lie below D_{i−1}, and later terms below P_{(i+1)θ}. Hence C_{i−1}≤D_{i−1}∨τ_{iθ}W_{i}∨P_{(i+1)θ}. Intersect with P_{iθ}. Modularity and purity give

```text
C_{i−1}∧P_{iθ}≤τ_{iθ}(D_{i−1}∨W_{i}∨P_{θ}).
```

By shift invariance and the chain law,

```text
∑n ∑n
r^{′}(D_{i},D_{i−1}∨W_{i}∨P_{θ})≤ r^{′}(C_{i},C_{i−1})
i=1 i=1^{(6.22)}
=r^{′}(C_{n},C_{0})≤r^{′}(B∧o^{I},C_{0}).
```

For the last step use C_{n}≤C_{0}∨ (B∧o^{I}), which requires no containment of the deepest cut in B.

Write A_{t}(x,a) =o∧τ_{ta}U(tx) and A(x,a) =L(F_{x}(a)). At every fixed depth ϕ>0,

```text
r^{′}(A_{t}(x,a),A(x,a)∨P_{ϕ})−→0.
```

This is the decreasing cut convergence of [13, Lemma 6.18]. It includes atoms at the level. In the marginal law with variable Z the cut rank before taking the limit is the expectation of (t(Z−a) +ϕ)_{+}− (t(Z−a))_{+}, tending to ϕ Pr(Z≥a) by bounded convergence. By modularity N∧o^{I} is the join of ∏_{j}A_{t}(x_{j},a_{j}) and the τ_{iθ}W_{i}, since the latter lie below o^{I}. As D_{0}=∏_{j}A(x_{j},a_{j}), external additivity gives

```text
r^{′}(N∧o^{I},C_{0})≤∑r^{′}(A_{t}(x_{j},a_{j}),A(x_{j},a_{j})∨P_{(n+1)θ})=o(1)
j
```

at fixed θ as t→∞. Insert N∧o^{I} in the last term of (6.22) and use contraction under intersection. Thus the cut sum is at most J(s) −∆_{p}(s) +o(1).

Fix a finite prime set P and θ>0. Sum these bounds with weights logp and apply (6.19). Let t→∞ and take a cluster point of the matrices in the supported row simplices. Left continuity in (6.21) gives the upper bounds (6.1) on the limiting column sums. Those bounds sum to |I| by external additivity and terminal span. The column sums also total |I|, hence every bound is an equality. By continuity the log-weighted cut sum is at most C_{2}(V,w) for some w∈𝒲.

The nonempty compact set 𝒲 now depends only on the original ordered test. Choose a maximizer of C_{2}(V,·) there once. This matrix bounds every cut sum for every finite prime set. It need not support any finite-t scalar test. First let θ→∞ by recovery, then take the supremum over finite prime sets. This proves (6.3). For n=0 terminal span forces all initial steps full and the identity works. In empty arity take the empty matrix.

By [13, Proposition 6.21, Lemmas 6.23–6.24 and Theorem 6.25] the same systems give the extra join assertion and the residue bases with their comparisons. This completes the construction of one object. Weakening (6.3) gives (6.2), so the invariant degree of [13, Theorem 7.19] is available on it.

## 6.8 Sharpness on scalar and sign matrices

Proof of the coefficient assertions of Theorem 6.1. Use only the ordinary comparison laws before the simultaneous estimate. By purity and recovery, L_{p}⊥=0 and L_{p}⊤_{I}=o^{I}, since the cut ranks at every depth are respectively zero and full. A unimodular change of rows commutes with L_{p} by applying image inclusion in both directions. It preserves relative sizes by the matrix law and its inverse. An integral scalar c≠0 acts locally as τ_{vp(c)}.

Start with zero steps, obtained at a positive level on the neutral path. For one row and one column [c], |c|>1, the unique new weight is one and the loss is ∑_{p}v_{p}(c) logp=log|c|. This forces a≥1. For two rows take the columns (1,1)^{t} and (1,−1)^{t}. The unimodular change (x,y) ↦→ (x,y−x) gives (1,0)^{t} and (1,−2)^{t}. The first step has zero loss. At the second the old lift plus the column is o⊕2o, giving loss v_{p}(2) at p. Thus ℒ=log2. In the original test the identity weights vanish and the two new columns form a doubly stochastic matrix. The entry cost vanishes and the total entropy is at most 2log2, attained with all four weights 1/2. This forces b≥1/2.

<!-- Source PDF page 35 -->

The same entropy obstruction persists for a fixed nontrivial step. Indeed let all N=2^{k} initial steps equal U of dimension 0<u<1, and take the columns of a Sylvester matrix B_{N} , starting with B_{1}=[1] and replacing B by ^{(B}_{B−}^{B}_{B}^{)}. Then B_{N}B_{N}^{t} =N1_{N} . At each prefix take a primitive integral basis of its rational span intersected with Z^{N} and complete it unimodularly. In these coordinates the previous space is full on the prefix and U on each remaining coordinate, since U^{N} is invariant under an invertible rational change of rows. Its lift has the corresponding product description. By a unimodular operation in the remaining coordinates reduce the next column there to its positive content c in one coordinate. The gain is 1−u and the loss at p is

```text
r_{p}(o,L_{p}U∨co)=r_{p}(o,τ_{vp(c)}o)−r_{p}(L_{p}U,τ_{vp(c)}o)=(1−u)v_{p}(c).
```

The product of the contents is |detB_{N}|, by extending the primitive prefix basis at each step by the reduced primitive direction, so the column matrix in the resulting basis is triangular with these diagonal entries. Hence

```text
ℒ=(1−u)(N)/(2)logN,_{w}max_{∈𝒲}Ent(w)=N^{(}−ulogu−(1−u)log(1−u)+(1−u)logN^{)}.
```

Indeed each identity column takes weight u in its own row and uniform weights (1−u)/N on the new entries meet all margins. The entry cost is again zero. The ratio tends to 1/2. Such a step is obtained, for example, at level zero of a positive elementary path on one binary coordinate, with Gaussian variance log 2. These examples establish sharpness of the universal coefficients. For a nonsingular square matrix with a common initial step, including the zero step, the sharp bound holds in every object by the argument in Section 8.1. Whether every object satisfying the original estimate already satisfies the strengthened one for arbitrary steps remains open.
