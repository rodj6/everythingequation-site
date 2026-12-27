<!-- Source PDF page 53 -->

3.10 Grouping small simulations

Lemma 3.32 (Grouping dyadic simulations). Suppose m indicators have dyadic simulations with common parameters (J,L,H,A,b) as in Definition 3.14, L≤A+b. For a cutoff κ their product has three polynomials as in Lemma 3.19(i) with precisions and denominator exponent

```text
e=Aκ−2m, ζ=Hκ−mL, b^{′}=mL
```

provided these are nonnegative. The following prescriptions specify the polynomials before any norm bound is imposed. Use one variable t_{i}. For each indicator I use the ordinary part O=∑_{j}t^{−}_{i}^{hj}U_{j}, a minus part E^{′} and a plus part Z^{′}. For E^{′} take the signed binary digits of E (the sign of the integer times each digit of its absolute value) at places 0≤q≤b with monomials t^{L}_{i}^{−q}. For Z^{′} do likewise with Z and t^{−}_{i}^{H−q}. These places suffice since |E|≤2^{L−A} and |Z|≤2^{b}. In the expansion of ∏(O+E^{′}+Z^{′}) let P_{0} keep at most κ occurrences each of E^{′} and Z^{′}, and let P_{+} keep at most κ of E^{′} and more than κ of Z^{′}. Put

```text
P_{−}= ∑ ∏E_{v}^{′} ∏(I_{v}−E_{v}^{′}).
|S|>κv∈S v/∈S
```

Proof. The missing terms are thereby restored at evaluation since ev(I−E^{′}) = ev(O+Z^{′}). Each summand of P_{−} evaluates in 2^{−mL}ℤ with absolute value at most 2^{−Aκ}2^{m}. There are at most 2^{m} subsets. Every summand of P_{+} evaluates in 2^{Hκ−mL}ℤ by counting plus factors. This also handles the empty product.

Lemma 3.33 (A shared cycle table). Fix X≥1. Use ρ=6(X+1) in Definition 3.14(i), increasing n_{0} if necessary. Suppose

```text
C≥1, C^{′}≥32(X+1)(C+β), n≥n_{0}(C+C^{′})^{3}, D≥(C+C^{′}+β)n.
```

For n|w, 48n≤w, 0≤d≤X, the cycle D_{dw} has the three polynomials of Lemma 3.30 with

```text
e=⌊Cw/32⌋, ζ=⌊C^{′}w/32⌋, b=(C+β)Xw.
```

The four vertex functions for each fixed d,u and the two error functions have local networks of size at most ℒ=K_{X}w(1+⌊log_{2}w⌋)^{3} each in the sense of Corollary 3.31. All three polynomials have norm at most 2^{ℒ}. One Laurent table of arity 8n+8 suffices, independent of w,d,u, with a copy at each required variable.

Proof. Split the four inputs into m = dw/n blocks each. Apply Lemma 3.32 to the m block cycles at κ=⌊w/(12n)⌋. We can require

```text
b_{0}=⌊n/ρ⌋≥11, 2^{b0}+3(βn+1)+1≤2^{b0+2}, m≤w/64.
```

Since nκ≥w/16, Cnκ−2m≥Cw/32 and C^{′}nκ− (C+β)dw≥C^{′}w/32. The denominator exponent is at most b.

Use b_{0}+2 bits of state per block. A state specifies an ordinary contraction j, one minus or plus digit, a negated minus digit, or the indicator itself. Invalid codes give zero. For P_{0} the first m(b_{0}+2)≤w/3 bits of θ contain the codes, using only ordinary, minus and plus states with the prescribed counts. In block order the remaining bits contain guesses of the four n-bit inputs of each nonordinary block. They fit since 8nκ≤2w/3. Each vertex checks its own input there. For ordinary blocks use the split p_{j},n−p_{j} of Definition 3.1. Write F for the sum of the p_{j} over ordinary blocks, and require u=⌈F/w⌉. Concatenate the first side labels on each of sides 01,23 in block order in the corresponding uw-bit word. Concatenate the second labels on sides 03,12 likewise in (d+1−u)w bits, sufficient since their total length is at most dw−F . Require zero padding everywhere. Ordinary vertices return their sign factors, attaching t^{−}_{i}^{hj} at vertex zero. For the digits, vertex zero returns the signed monomial including its digit and the other three vertices contribute one after checking. Thus summing over the five shared words and u gives exactly P_{0}. The same convention for d=0 permits only u=0 and zero words.

Here are details of the fixed wiring when the states are inputs. At each block the table checks the graph of the map from the state to three masks of lengths n,n,4n and a constant number of type bits. The masks select the initial p_{j},n−p_{j} positions for ordinary states, or all 4n input positions for digit states, with the other positions blank. This graph is one zero-or-one factor with guessed outputs. To unpack a stream, sort all its

<!-- Source PDF page 54 -->

potential positions by live positions first, then by original index, saving the comparison decisions. Feed in stream bits in this order, enforcing zero for all unused stream bits and filling the other positions with zeros. Reverse the switches to obtain the required block inputs. Pad to the larger length, and reject any live position beyond the available stream length. The masks give F and the counts by binary addition. By Lemma 3.22 the switches and comparisons on O_{X}(w) positions with O_{X}(1+logw)-bit indices cost O_{X}(w(1+logw)^{3}) gates. Binary additions and all padding and count checks fit this bound. Each gate of fan-in two uses a ternary graph test with one auxiliary output, uniquely determined.

A vertex read uses the state, n input bits and at most 6n unpacked bits. The graph check just described also fits in 8n+8 bits since b_{0}+2≤n. A tag distinguishes this check and the four vertex reads, with unused arguments constant. All exponents have absolute value at most (C+C^{′}+β)n. For P_{+} use the four vertices locally on the actual inputs, guess the four side labels per ordinary block and force their unused positions to zero. In P_{−} mark S by positive minus states, using the indicator or a negated minus state elsewhere. The same table evaluates these states on the actual inputs, with the indicator checked by bit comparisons or by a separate tag. These two computations sum over the codes and check the respective counts. There are only 2^{OX(w)} choices of codes, side labels, common words and splits, with all internal checks deterministic. Each term has O_{X}(w) nonconstant Laurent reads of norm at most two. Increasing K_{X} gives the stated bounds.

## 3.11 A marked expansion of a network on translates

We give the construction used twice below. Its two resources are the number of links still joining separate computations and the number of operations already placed inside computations. We spend operations in order to decrease the number of links. In the estimates for the latter it is essential to charge a square of the number of links using the same channel. It is also essential to count the exceptional terms separately for each sign at each step.

Two local contractions. Fix permutation data in Definition 3.14(ii). Write K_{g} for the absolute constant in that assertion, H_{g}=𝔽^{k}_{2}, h_{g}=2^{k}, d_{g} for the number of generators, l for the edge coefficient, β for the block multiplicity and b_{g} for the last simulation coefficient. Thus (l+1)d_{g}≤ (K_{g}+1)β. We will choose the data later. A word at address length ℓ consists of W =2^{ℓ} bits. Below, a local operation is a polynomial-valued function of words. Its circuit size counts factors and auxiliary bits separately, with arbitrary wiring as in

Lemma 3.29. A wire shared by two operations is summed over all words and read identically at the two ends. We may equivalently use two summed words and an equality test.

Lemma 3.34 (Word contractions at one variable). Assume Definition 3.14 and take k≥1. There are integers K,n_{0} ≥1, depending only on the fixed data and the cycle simulation at X =4 in Lemma 3.33, with the following property. Suppose

```text
C≥1, KC≤C^{′}, n_{0}(C+C^{′})^{3}≤N, N|W, KN≤W, K(C+C^{′})N≤D_{1}.
```

Use d=KW(1+ℓ)^{3}, e=⌊CW/K⌋, b=KCW and ζ=⌊C^{′}W/K⌋. Each of the following indicators has the three polynomials in Lemma 3.19(i) with these parameters, using one fresh variable and norms at D_{1}.

(i) Take four lists of four words, numbered 0,1,2,3, and require equality across 02 and 13. The ordinary

polynomial is a sum of five terms indexed by 0≤u≤4. Each term and each error polynomial can be contracted between two operations for either grouping in this table. The entries are the required numbers of shared words.

| Grouping | u < 4 | u = 4 | either error |
| --- | --- | --- | --- |
| 03 \| 21 | 7 | 8 | 8 |
| 01 \| 23 | 8 | 3 | 8 |

(ii) For r_{0}∈H_{g}, take β words on each side +,− at every v∈H_{g} and require x^{+}_{v} =x^{−}_{v+r0}. In each polynomial

use one operation per vertex, with shared words along (v,v+g_{i}) for every v,i. The multiplicity on each such edge is l+1 for the ordinary polynomial and 2βh_{g} for either error.

There are boundedly many operations of bounded arity, the bounds depending only on the fixed data. Their sizes are at most d, their norms at D_{1} at most 2^{2d}. They use at most two distinct Laurent tables of arity at most KN, with exponents of absolute value at most D_{1}.

<!-- Source PDF page 55 -->

Proof. For the first assertion use Lemma 3.33 at n=N, w=W , dimension four, with allowance D_{1}. All its hypotheses and the weakening of its precisions to the displayed values follow by increasing K,n_{0}. In the notation of Lemma 3.30 the first grouping shares θ,f_{0},f_{1}, the second shares θ,t^{′}_{0},t^{′}_{1}. Sum over the other two side labels within the respective operations. This gives 1+2u≤7 words for u<4 in the first grouping and 1+2(5−u) =3 words for u=4 in the second. Require zero in spare positions. For every entry eight, one side copies its eight input words onto the shared wires, the other computes the whole term from the two sets of inputs. This works for each u separately. The circuits use a bounded number of the vertex networks and O(W ) further bits and checks, or the error network. The sum over internal labels costs at most 2^{O(W)} in the norm, in addition to the product of vertex bounds from Lemma 3.33. More explicitly each vertex circuit of size ℒ has at most 2^{ℒ} auxiliary assignments with at most ℒ factors of norm at most two each. The vertex norm is therefore at most 2^{2ℒ}.

For the permutation split each word into m=W/N blocks. Use Lemma 3.32 with

```text
(J,L,H,A,b^{′})=((C+C^{′}+b_{g})N,(C+b_{g})N,C^{′}N,CN,b_{g}N), κ=⌊m/(8βh_{g})⌋.
```

Here b^{′} denotes the last parameter of a block simulation. For K large enough κ≥m/(16βh_{g}), Aκ−2m≥e, Hκ−mL≥ζ and mL≤b. Indeed we may take N≥64βh_{g} and C^{′}≥32βh_{g}(C+b_{g}). The ordinary part has a choice in each block of an ordinary contraction or a signed minus or plus digit, with at most κ digits of each type. Even including states for the indicator and negated minus digits we need at most N/4 bits per state since J+3(b^{′}+1)+1=O(N^{2}). Use an injective code and reject noncodes throughout.

On each generator edge use l words for the lN-bit labels per block, forced zero on digit blocks. Use one more word, the same on every edge. It records all the states and, in block order for the digit blocks, all 2βh_{g}N input bits of each such block. The length is at most W/4+4κβh_{g}N≤W . Force unused bits to zero. Each vertex checks agreement of the records on all incident edges and checks its own inputs in the record. The underlying graph is connected by spanning, so the record is unique once the states and actual inputs are given. The ordinary contractions use their local sign tables. One fixed vertex attaches the ordinary monomials, evaluates the signed digit monomials from the record and checks the counts. This gives exactly the ordinary polynomial, including multiplicities of the ordinary label sums. Repeated edges have independent labels, and a loop uses its label only once.

For either error use each bundle of 2βh_{g} words as a complete copy of the inputs, checking agreement and own inputs as above. At the fixed vertex compute the error polynomial locally. For the plus error sum over the states and ordinary edge labels with the plus count above κ and the minus count at most κ. For the minus error mark the subset in Lemma 3.32 by positive occurrences of the minus part, with more than κ such occurrences. Elsewhere choose the indicator or a negated minus digit. The indicator is a bit comparison, and all unused label positions are forced zero.

The counts and record readings use O(W(1+ℓ)^{3}) gates. For instance sort potential digit bit positions, live ones first in block and bit order, using Lemma 3.22. Pad to a power of two, route the record back by the inverse switches, and reject overflow or nonzero padding. There are O(W ) positions with O(1+ℓ)-bit keys. Binary additions and comparisons for the counts fit the same bound. Every gate has a ternary graph test and one uniquely determined auxiliary output. The remaining block reads use a single Laurent table, tagged by the translation, vertex and kind of read, with state, block inputs and incident block labels as needed. A sign is a read of exponent zero. The arity is O(N) and the exponents have absolute value at most (C+C^{′}+b_{g})N. Tags here have bounded length. With the table from the first assertion this gives the claimed two tables. The permutation networks have O(W ) such reads, each of norm at most two. There are at most 2^{O(W)} choices of states, records and wire labels, including internal sums. These estimates apply to both the operations and their contractions. All constants in this proof are fixed before increasing K,n_{0} to cover the size and norm bounds.

Graphs of computations. A site set has the form 𝒳 =𝒴×𝔽^{s}_{2} with 𝒴 finite and nonempty. Here s denotes the residual dimension locally, unrelated to the truncation precision of Definition 3.16. At each site we have a computation with local word registers and operations. A register may be free, fixed at zero or an input. An operation reads local registers, possibly with different translations of the ℓ-bit address for each argument. A free register is summed once. To multiply the computations we allow p≥1 channels, each a permutation

```text
π_{j}(y,z)=(τ_{j}y,z+v_{j}(y))
```

<!-- Source PDF page 56 -->

where τ_{j} permutes 𝒴. On channel j from x to π_{j}x there is a list of R_{j}(x) links, each requiring one register at the source to equal one at the target. Repetitions and loops are allowed. The permutations are fixed across the choices in an expansion. Lists and local data may change. Put

```text
X=|𝒳|, Ψ=∑R_{j}(x)^{2}, Φ=XpΨ, R=maxR_{j}(x).
x,j^{x,j}
```

In particular the sum of the lengths is at most √Φ. The local cost counts present operations and registers other than those fixed at zero.

We use the following exact changes of presentation. A link can be routed along any path of links with new registers, using equality at the intermediate sites. The new registers have a unique assignment whenever the old equality holds. A link at one site can instead be a local equality operation. Lists with the same endpoints may be concatenated. A list of length v can be divided among r parallel channels in cyclic order, with sum of squared lengths at most v^{2}/r+r, by subtracting the mean v/r from each length. Whole computations can be moved and merged, carrying all their registers, without changing the local cost. A new shared wire can always be made a link with a new free register at each end. Consequently the use of either contraction in Lemma 3.34 costs only boundedly many new registers and operations per occurrence. The choice of a grouping or route may depend on the term, since these are identities of polynomials on that term.

Lemma 3.35 (Separating the fibre). If 0 ≤ f ≤ s and p|𝒴| < 2^{s−f} , we may write 𝒳 = 𝒳^{′}×𝔽^{f}_{2} with 𝒳^{′}=𝒴×𝔽^{s}_{2}^{−f} and

```text
π_{j}(x,u)=(π_{j}^{′}x,u+v_{j}^{′}(x)), π_{j}^{′}x=x =⇒ v_{j}^{′}(x)=0,
```

where the projected permutations have the same form on 𝒳^{′}.

Proof. Split off f coordinates and add to the remaining coordinates a linear function of the f coordinates. For any shift with nonzero f-part the probability, under uniform choice of linear map, that the remaining shift becomes zero is 2^{−(s−f)}. There are at most p|𝒴| shifts. Choose a map avoiding all such events. The shifts still depend only on y.

A decrease using four-cycles. In a step we replace a list of indicators by their three polynomials at a single fresh variable, expand and distinguish each occurrence of a minus or plus term. We first estimate a single resulting summand. We call a choice locally bounded at the step if at most σ occurrences of each sign were selected. We treat the truncation and retention of summands separately below.

Lemma 3.36 (A four-cycle step). Put δ=1/40960. For each p there is a fixed positive f=f(p) such that, when Lemma 3.35 applies, one cycle step gives X^{′}=X/2^{f} sites and p^{′}≤40960p^{5} channels. On locally bounded choices

```text
Φ^{′}≤(1−δ)Φ+O_{p}(X^{2}+XRσ).
```

On all choices R^{′}=O_{p}(R+1). The number of indicators and the increase in local cost are O_{p}(X+∑_{x,j}R_{j}(x)). The new permutations are fixed independently of the term. Each new site needs only a fixed bounded neigh-bourhood of old fibres, obtained by a bounded number of applications of the old projected permutations and their inverses. Besides moving whole computations, the local rule uses fixed orders, rearrangement and splitting of lists by position or type, and a comparison of two sums of squares of linear combinations of counts. More precisely, the rule uses a fixed colouring by at most 2p+1 colours, with one fibre coordinate per colour. The letter in that coordinate specifies a group of computations. Each moving group has two candidate destinations, each given by a fixed projected permutation. The paired lists use their first 4v links in batches of four, where v is the integer part of the shorter length divided by four. All bounds on the neighbourhood and the number of list operations depend only on p.

Proof. Take a power of two b_{0} with 4p^{2}≤b_{0}<8p^{2}. Use as alphabet 2p^{2} left letters (s_{0},a,b) with s_{0}∈{0,1}, a,b∈[p], and b_{1}=b_{0}−2p^{2} right letters r_{0}. Take the fibre to be 2p+1 coordinates of this alphabet, identifying letters with binary strings. Write F for the fibre and f=log_{2}|F|. Colour 𝒳^{′} in 2p+1 colours so that distinct neighbours under any π_{j}^{′} have different colours. Greedy colouring works because the undirected degree is at most 2p. At each x merge computations according to the letter in the coordinate of its colour.

Temporarily write π_{j} for π_{j}^{′}. For each x,j with π_{j}x≠ x concatenate links by source letter and target letter. The two specified letters select exactly |F|/b^{2}_{0} old sites over x, since they concern distinct coordinates even

<!-- Source PDF page 57 -->

after the shift. When π_{j}x=x all the links are local by Lemma 3.35. Thus for the pb^{2}_{0} lists per base site, with the local cases removed, the new sum of squares Ψ_{0} is at most |F|Ψ/b^{2}_{0} by Cauchy’s inequality.

Pair all lists going from left to right as follows. At each x take the indices g= (a,b,c,r_{0}) with a,b,c∈[p] and r_{0} right. The four vertices, in order, are

```text
(x,(0,a,c)), (x,(1,b,c)), (π_{b}x,r_{0}), (π_{a}x,r_{0}).
```

Use the lists on 02 and 13, in channels b and a respectively. Each left-to-right list occurs exactly once. Call the others plain. Write the two lengths as 4v+w,4v+s_{1}, taking v maximal, so min(w,s_{1}) ≤3. Use the first part of Lemma 3.34 on v batches of four links from each list. Leave the remaining links unchanged. For this g let J be the number of batches with u<4 in the ordinary part, and E the number using either error.

At each x choose one bit common to all g. The bit moves the entire left letter (s_{0},a,c) to π_{a}x for bit zero and to π_{c}x for bit one. Right letters stay in place. Merge the arriving computations at each base site. A plain list still uses a fixed channel if we interchange the two indices of a left letter at each endpoint with bit one. More precisely, write λ_{α} for the permutation indicated by the first index of a left letter α, the identity for a right letter. The relabelled list (j,α,α^{′}) goes from λ_{α}x to λ_{α}′π_{j}x. At each x,j the relabelling is a bijection on plain pairs, even when the bits at x and π_{j}x differ. The resulting channels are compositions of the permitted permutations and their inverses. Split each plain channel into 640 parallel ones.

For the paired lists allocate one channel per g, joining π_{a}x to π_{b}x as x varies, before parallel splitting. The following are the loads before splitting.

• With bit zero use 03|21. The load on g is 8v−J+w+s_{1}.

• With bit one use 01|23. Bring the four inputs of vertex 3 in each batch from π_{a}x to π_{b}x by copying along channel g, a load 4v. The contraction between π_{c}x and π_{b}x has load 3v+5J+5E. Send this and the w links on (c,b,a,r_{0}). Send the s_{1} links on (a,c,b,r_{0}), reversing orientation as necessary.

These descriptions include coincidences of sites or channels. Contributions to one channel at a common x must be added before squaring. The base index x is uniquely recovered from the source of each fixed channel.

To choose the bit first omit the addend 5E for bit one. Let B_{0},B_{1} be the sums of squares of the respective loads at x. Each of the three displayed channel assignments for bit one is a permutation of the indices g. Cauchy’s inequality with weights 1,1,16,16 gives

```text
4B_{1}≤(17)/(2)∑^{(}(4v)^{2}+(3v+5J)^{2}+16(w^{2}+s^{2}_{1})^{)}.
g
```

Indeed the sum of reciprocal weights is 17/8. For each g we have

```text
316(8v−J+w+s_{1})^{2}+(17)/(2)^{(}(4v)^{2}+(3v+5J)^{2}+16(w^{2}+s^{2}_{1})^{)}
≤(1279)/(2)^{(}(4v+w)^{2}+(4v+s_{1})^{2)}+10240.
```

For this, bound the first square by (8v+w+s_{1})^{2}−12vJ and the square (3v+5J)^{2} by 12v^{2}+64vJ using 0≤J≤v. Use 2ws_{1}≤ (w^{2}+s^{2}_{1})/2+32, which follows by completing the square in the larger variable since the smaller is at most three. The coefficient of vJ is then nonpositive, and the coefficients of v^{2},v(w+s_{1}),w^{2}+s^{2}_{1} are bounded by 20462,5056,610 respectively, sufficient for the inequality.

Choose the smaller of B_{0},B_{1}, breaking ties by bit zero. This costs at most (316B_{0}+4B_{1})/320. Restore 5E using (x_{1}+x_{2})^{2}≤(1+δ)x^{2}_{1}+(1+1/δ)x^{2}_{2}. Over all sites and indices ∑E^{2}=O_{p}(Rσ) since E≤|F|R and ∑E≤2σ. Split each paired channel into 1279 parallel channels. Including the plain ones and all rounding terms gives

```text
Ψ^{′}≤(1+δ)/(640)Ψ_{0}+O_{p}(X^{′}+Rσ), p^{′}=640pb^{2}_{0}−p^{3}b_{1}.
```

The subtraction occurs because two lists use 1279 channels together. Since b_{1}≥b_{0}/2 and b_{0}<8p^{2}, we have p^{′} ≤(1−4δ)640pb^{2}_{0} ≤40960p^{5}. Multiplication by X^{′}p^{′} gives the claimed estimate. At every base site all incoming bundles have length O_{p}(R+1) regardless of the error count. Apart from moving whole computations, a bounded number of new words, tests and operations suffices per actual link or batch. This proves the remaining bounds.

<!-- Source PDF page 58 -->

Restoring a bounded number of channels. The number of channels in Lemma 3.36 can grow rapidly. We need a return step whose loss in the coefficient of Φ is independent of the dimension of the permutation simulation. For this purpose equality requests within a fibre are first spread over the fibre.

Lemma 3.37 (Routing within a fibre). Set a^{′}=⌈√k⌉, p_{1}=2·4^{a′}. Consider a list of requests to compare pairs of words at specified sites in H_{g}. Let f(v) count their endpoints, Z=∑_{v}f(v)^{2}, R_{0}=max_{v}f(v). There are p_{1} fixed translation channels and the d_{g} generator channels such that, with a single permutation step, the requests use lists of lengths n_{v,j} on the first channels and n^{′}_{v,i} on the second, satisfying

```text
p_{1}∑n^{2}_{v,j}≤32Z+O(1),
∑v,j
d_{g} (n^{′}_{v,i})^{2}≤200(K_{g}+1)^{2}Z+O(1+R_{0}E).
v,i
```

Here E counts both kinds of errors chosen in this fibre. All lengths, the number of indicators and the additional local cost are O(1+R_{0}) on every choice. The translation multiplicity at each offset is O(1+R_{0}). The routing rule uses a bounded number of rounds of cyclic distribution, freezing an initial segment of each arrival list, then cyclic assignment to comparison vertices by endpoint pair. It uses only list positions, flags, and counts with rounded division by constants. The implied constants may depend on the fixed permutation data.

Proof. Read k fixed distinct entries of each outer product uv^{t} for u,v∈𝔽^{a}_{2}^{′}, and append 4^{a′} zero vectors to this list of translations. The averaging operator P has norm at most 3/4 on functions of mean zero for the counting Euclidean norm. Indeed the characters (−1)^{ξ·x} are an orthogonal basis by cancellation in each nonzero coordinate. Before appending zeros the eigenvalue on a nonconstant character is the average of (−1)^{utMv} for a nonzero binary matrix M. Averaging in u gives the probability that Mv=0, at most 1/2. Appending zeros averages this eigenvalue with one.

Start with active counts f_{0}=f. At each round distribute the active endpoints at every vertex as evenly as possible among the p_{1} translations. Upon arrival freeze up to ⌈f_{j}⌉+p_{1} endpoints at each vertex, where f_{j} is the mean active count before the round. Use fixed orders to resolve all choices. The arrival counts are at most Pf_{j}+p_{1} pointwise, so

```text
0≤f_{j+1}≤(Pf_{j}−f_{j})_{+}, ‖f_{j+1}‖_{2}≤(3/4)‖f_{j}‖_{2}.
```

Stop after a fixed m rounds with (3/4)^{m}≤h^{−}_{g}^{1/2}, freezing all remaining endpoints. The maximum final count M_{0} at one vertex satisfies

```text
∑ √
M_{0}≤ (f_{j}+1+p_{1})+‖f_{m}‖_{2}≤5 Z/h_{g}+O(1), h_{g}M_{0}^{2}≤50Z+O(1).
j<m
```

For each move route the word to a new register by a link. The Euclidean norm of one round’s load vector times √p_{1} is at most ‖f_{j}‖_{2}+p_{1}√h_{g} by rounding. Summing these norms gives at most 4√Z+O(1). This proves the first square bound, including repeated use of the same channel.

Sort the requests by the ordered pair of final vertices of their endpoints. Within each pair assign the requests cyclically to all h_{g} possible comparison vertices. From any fixed vertex to any fixed comparison vertex this calls for at most M_{0}/h_{g}+2h_{g} words. There are at most 2h_{g} groups incident to the source counting both endpoint roles, including twice the group with both endpoints there. Thus for every offset take

```text
t_{0}=⌈(M_{0}/h_{g}+2h_{g})/β⌉
```

copies of the translation by that offset with β word positions at each vertex. Assign the requested words in order and require zero at unused inputs. The corresponding output registers are free. Before replacement the translation tests determine every output uniquely. Compare the appropriate pairs locally at their destinations. This realizes the request product exactly even for words occurring several times.

Apply Lemma 3.34(ii) simultaneously. With ordinary choices the load on each generator edge is h_{g}t_{0}(l+1), and the weighted squared load is

```text
d^{2}_{g}h_{g}(h_{g}t_{0}(l+1))^{2}≤(K_{g}+1)^{2}h_{g}(M_{0}+O(1))^{2}≤100(K_{g}+1)^{2}Z+O(1).
```

Each edge has an extra load of at most 2βh_{g}E. Since E≤h_{g}t_{0}=O(1+R_{0}), we have E^{2}=O(1+R_{0}E), including R_{0} =0. Squaring with a factor two proves the second bound. All moves, assigned words and operations cost O(1+R_{0}) in this fixed fibre.

<!-- Source PDF page 59 -->

Lemma 3.38 (Return step). Suppose 1≤p≤h_{g}/2, k≥2, and the separation condition of Lemma 3.35 holds for f=k and p˜=p⌊h_{g}/(2p)⌋ channels. One permutation step gives p_{0}=3p_{1}d_{g} channels on the same number of sites, with k address coordinates of the site set transferred to the finite set 𝒴. On locally bounded choices

```text
Φ^{′}≤L_{g}Φ+O(X^{2}+XRσ),
```

where L_{g} depends only on K_{g}. Always R^{′} =O(R+1), and the number of indicators and the increase in local cost are O(X+∑_{x,j}R_{j}(x)). The implied constants may depend on all the fixed permutation data. The permutations are fixed independently of the term. The data needed for one new site come from its own fibre and the fibres linked to it by the old projected channels in either direction. Apart from the rule of Lemma 3.37, the operations are fixed port assignments, ordered concatenations and cyclic splits.

Proof. Split each channel in ⌊h_{g}/(2p)⌋ parallel channels. Then h_{g}/4≤p˜≤h_{g}/2. For the resulting sum Ψ̃ we have Xp˜Ψ̃≤Φ+O(X^{2}) by the rounding bound. Separate the H_{g} fibre. Choose two different port vertices per channel in H_{g}, distinct over all channels, marked outgoing and incoming. From each base site x to π_{j}^{′}x concatenate the lists from the h_{g} old fibre vertices on channel j. Put the resulting links between the outgoing port at x and incoming port at π_{j}^{′}x. They fit a single permutation by sending the latter back to the former, leaving all other vertices fixed. Only the forward direction bears load. Its sum of squares is at most h_{g}Ψ̃. This permutation has the required form on the new site set, as the port index belongs to the finite coordinate.

Use fresh free registers at the ports. Within each fibre request equality of each old endpoint with the corresponding port register. Summing out those registers restores the original links. For the Z of Lemma 3.37, summed over fibres,

$$
\sum Z\le8h_g\tilde\Psi.
$$

Indeed the old endpoints at a vertex have at most 2p˜ incident lists, each length counted twice over vertices, so their squared counts sum to at most 4p˜Ψ̃. The port counts have square sum at most 2h_{g}Ψ̃. Use twice the sum of these bounds. Also R_{0}=O(R) in every fibre and the sum of the R_{0} is at most four times the total number of old links. Apply Lemma 3.37, identifying the translation and generator channels across fibres. Their weighted square bounds add, since the lists use disjoint sites in distinct fibres. In the error term ∑R_{0}E=O(Rσ) for locally bounded choices.

Finally split the single port channel in p_{1}d_{g} copies, each translation channel in d_{g} copies and each generator channel in p_{1} copies. Multiplying the resulting squared lengths by p_{0} costs at most three times the sum of the preceding three weighted bounds, plus O(X) for rounding. Consequently

```text
Φ^{′}≤3^{(}1+8(32+200(K_{g}+1)^{2})^{)}Xh_{g}Ψ̃+O(X^{2}+XRσ).
```

Since h_{g}≤4p˜, we may take L_{g}=12(1+8(32+200(K_{g}+1)^{2})). The length and cost assertions follow from the corresponding bounds in each fibre.

Iteration and the marked summands. We use Definition 3.16 with its norm parameter D. An operation may have a stronger bound at D_{1}≤D. This gives the same bound at D. The following statement keeps track of the choice bits before any truncation tests. In particular it describes the summands that have large local counts.

Theorem 3.39 (Marked expansion). Assume Definition 3.14. There exist fixed positive integers a,e_{0},K,n_{0} with the following properties. Take I,y,Q,i_{0}≥1, A=aI, k^{′}=e_{0}I, and

```text
W=2^{ℓ}, n=(q+3)^{2}y2^{T′}, q+3≤2^{I}, (q+3)^{2}y2^{A}≤2^{T′}, 2^{A}σ≤n.
```

Assume the numerical hypotheses of Lemma 3.34 on C,C^{′},N,W,D_{1}, with D_{1}≤D, and take d,e,b,ζ as there. Let u=Q2^{A}n and suppose

```text
H_{i0−1}≤H, H_{j}=H (i_{0}≤j<i_{0}+k^{′}),
c+(4d+3)u+s≤H, H+2u≤eΣ, H+bu≤ζΣ.
```

Fix B^{′} Laurent tables of arity q, width at most i_{0} and exponents of absolute value at most D_{1}. For any network U as in Definition 3.21 on 𝔽^{T}_{2}^{′+ℓ} of size at most y, with at most y input slots and using these tables, there is a word computation V (η,x) as follows. One input word consists of the bits at all ℓ-bit addresses in one slot at a fixed residual site in 𝔽^{T}_{2}^{′}.

<!-- Source PDF page 60 -->

(i) The string η has at most 2^{A}n bits. Each bit is unmarked or carries one fixed mark (j,−) or (j,+) for

i_{0}≤j<i_{0}+k^{′}. For Q independent arguments there is a scalar replacement with zero correction at (h,i_{0},k^{′},c) from ∏^{Q}_{ν=1}U(x_{ν}) to

```text
∑ ∏^{Q}
^{1}{eachmarkoccursonatmostΣonesintotal}^{V(η}ν^{,x}ν^{).}
η1,...,ηQ ν=1
```

The bound is global for each mark, and h may be arbitrary.

(ii) For every string, V sums over internal word names the product of a fixed list of at most an/2^{I} computations.

The rules for computations are those of Lemma 3.29, with address length ℓ. Each input word is supplied once, each used internal word once at each of two distinct endpoints, and every unused internal word is forced to zero. No incidence depends on the word values. At most 2^{A}n internal names are provided. There are fixed lists of at most 2^{A} local words and 2^{A} operations per computation, allowing zero words and absent operations. Their combined length over the computations is at most 2^{A}n. For each individual word or operation its full specification, including any endpoint, source, argument indices, shifts and activity, is obtained from a fixed dictionary on at most A bits. The graph indicator for these bits as a function of η has a network of at most 2^{A} ternary signs and 2^{A} auxiliary bits with arbitrary wiring.

(iii) If in η each mark occurs on at most σ ones, the number of used internal names is at most an/2^{I}, and

the total number of local words other than fixed zero and present operations is at most An.

(iv) One can fix before U a list of at most 6561+4^{q+1}B^{′}+A operations of arity at most q+a, width at most

i_{0}+k^{′} and entry norms at D_{1} at most 2^{2d}. Before the argument translations each has a Laurent network of size at most d with arbitrary wiring. The list uses the original tables and at most 2k^{′} additional Laurent tables, with common arity at most q+KN after padding and all exponents of absolute value at most D_{1}.

Proof. Choice of constants. Use K_{g} of Definition 3.14(ii), and thus L_{g} of Lemma 3.38. Choose a fixed j_{0}≥1 such that L_{g}(1−δ)^{j0}≤1/8. Put e_{0}=j_{0}+1. Take the permutation data with ν=2·5^{j0} and k sufficiently large. Starting with p_{0}=3p_{1}d_{g}, use j_{0} steps of Lemma 3.36 followed by Lemma 3.38. The number of channels before the return is at most (40960p_{0})^{5j0} ≤h_{g}/2. In fact its binary logarithm is at most

```text
5^{j0(}log_{2}(6·40960)+2⌈√k⌉^{)}+k/2≤k−1
```

for all sufficiently large k, since d^{ν}_{g}≤2^{k}. We call this fixed sequence a round. The numbers of channels, colours, letters, fibre coordinates and possible offsets in a fixed permutation simulation in one round are now bounded by constants. Choose K,n_{0} from Lemma 3.34, increasing them also for the elementary word operations below. All constants in the rest of this proof, except for the still adjustable a, are independent of the numerical inputs of the theorem, including I, and of the original Laurent tables.

Initialization. Separate the ℓ address bits from the T^{′} residual bits. Each slot, input or auxiliary, has a vertex over every residual site. Each argument occurrence of a template has a separate vertex over every residual site, indexed by the residual site of the template. A template with no arguments gets one vertex. A dummy vertex per residual site may be included to make the set nonempty. Thus initially

```text
|𝒴|≤2(q+3)y, X≤2(q+3)y2^{T′}.
```

Here each Laurent template has at most q+1 arguments including its selector. Give each slot vertex its input word or a summed word. At every occurrence vertex of a template give a summed list of all its argument words. On one channel cycle through the occurrences of each slot and the slot itself, identifying the slot word with the appropriate entries of the lists. Explicitly, if the residual shifts at successive occurrences are v,v^{′}, with shift zero at the slot itself, send site x to x+v−v^{′}. Use only one link on each such edge. On a second channel cycle through the occurrences of each template at unchanged residual site, identifying their full lists component by component. Complete the permutations by fixed points, leaving unnecessary lists empty, and pad the channel set to p_{0}. The first cycle makes each entry equal to the correct shifted slot word at its own occurrence, and the second propagates this through every copy of that list. Thus each assignment of all slot bits has a unique extension to the new summed registers.

<!-- Source PDF page 61 -->

At one occurrence per template and residual site perform the product of its W evaluations, using the ℓ-bit parts of the original offsets as argument translations. This also works at the single vertex of a constant template. The sign operations have 3^{8}=6561 possible types. The Laurent operations have at most 4^{q+1}B^{′} types including all unary choices and a selector which can be made constant. For each type there are W factors with the given tables and norm at most 2^{W} for the product at D_{1}. A word equality, a zero test and a constant zero operation likewise have size O(W ) and norm at most one. These last operations and the bounded set from Lemma 3.34 at each fresh variable add O(I) types of bounded arity. This proves (iv) for sufficiently large a. Padding tables to a common arity just ignores the extra bits. Initially R≤q+3, Φ=O(n^{2}) and the local cost is O(n), since a template contributes at most (q+3)^{2} register places per residual site.

Steps and choices. Apply I rounds. All changes of the site sets and the channel permutations are independent of the summands. In particular both Lemmas 3.36 and 3.38 provide fixed permutations even when their local lists change. Each round consumes a bounded number of the T^{′} residual coordinates, and multiplies the size of the finite site coordinate by at most h_{g}. Thus every application of Lemma 3.35, including the parallel splitting before a return, is possible. Indeed there is a constant C_{0}>1 such that the left side of its strict inequality, multiplied by two to the power of all coordinates consumed up to and including that separation, is at most C_{0}^{I}(q+3)y. Choose 2^{a}>C_{0} and use (q+3)^{2}y2^{A}≤2^{T′}.

For each possible batch or permutation indicator at step j reserve two bits with marks (j,−), (j,+) respectively. A zero pair selects the ordinary part. A single one selects the indicated error. For a cycle reserve three further unmarked bits for the ordinary index u. Require zero in these extra bits on an error, and zero in all bits of an unused position. The number of reserved positions can be fixed by the worst length bounds below. Encode bad codes, including two marked ones in one position, by zero summands. More explicitly, use the ordinary index zero and no error at a malformed active position, ignore inactive bits, and insert one constant zero operation for any violation in a local list. This inserts at most a bounded number of operations per site per step. It ensures that the counts of actual errors never exceed the counts of marked ones, even for such strings. Every genuine choice has just one legal encoding, including choices in which an ordinary polynomial is itself zero. No test of the global counts enters the computations.

The length estimates. On all choices the maximum list length at any stage is at most C_{1}^{I}(q+3) for a fixed C_{1}>1, by the two step bounds. For choices locally bounded through the current stage this gives

```text
Rσ≤C_{1}^{I}(q+3)n/2^{A}≤n/2^{I}
```

after increasing a, since q+3≤2^{I}. Write X_{r},Φ_{r} at the start of round r, with r=0 at initialization. Then X_{r}≤2n/2^{r}, and on these choices

```text
Φ_{r+1}≤(1)/(8)Φ_{r}+O(n^{2}/4^{r}).
```

Indeed every error term of the two step bounds in this round is O(n^{2}/4^{r}), there are boundedly many steps, and the product of their leading coefficients is at most 1/8. Multiplying by 4^{r+1}/n^{2} gives a recurrence with coefficient 1/2. Thus Φ_{r}=O(n^{2}/4^{r}), and the same bound holds throughout that round by the individual step estimates. Each step consequently costs O(n/2^{r}) further operations and registers on these choices. There are O(n/2^{I}) remaining links and sites at the end and certainly O(In) total active cost. These assertions count present registers and operations, without a charge for inactive padding.

Give each remaining channel position at each source site an internal name. If the position is occupied, supply its word to two separate endpoint registers, testing locally for equality with the two formerly linked registers. This uses separate endpoints even for a loop. If unoccupied require the name to have word zero and fix the two registers at zero. Thus summing the internal words gives the product of the computations with exactly the old link constraints. This adds only linear active cost in the number of occupied positions. With a sufficiently large this proves (iii) and the bound on the number of computations in (ii), the latter valid for every string because the site set is fixed.

Fixed specifications. We verify the sizes of the descriptions, since the number of possible functions of the choice string would be far too large for a truth table. In this verification C_{2}^{I},C_{3}^{I},... denote bounds with constant bases independent of a. Store each channel with positions up to the worst length, using an active prefix. The endpoint on either side of each position may be given a fresh local register and a local equality to the word designated by the routing. Such a register is free only when active. This convention costs a constant per actual link and may be imposed again after each step. It lets the next step read a fixed register at each old position. All new local operations except the original templates have bounded arity. The following implementation makes the dependence on sizes explicit.

<!-- Source PDF page 62 -->

• At a change of sites reserve at each new site one block for each possible old site moving there. Their number is bounded since a fibre has fixed size and each moving group has two candidate destinations by Lemma 3.36. In a return the old sites are just reindexed. Carry an old computation as a whole, redirecting its local indices by the fixed inclusion of the block. In an unselected block fix all words at zero and disable all operations. A carried input has a fixed source in each candidate block and exactly one selected occurrence. A template of high arity therefore never requires a circuit to choose a tuple of old arguments. Its shifts, template and index tuple are fixed within the block.

• All new links, operations and words of a step can be indexed within fixed neighbourhoods. For a cycle step these comprise the old fibres meeting the indicated x,π_{j}x, the neighbouring fibres needed for the endpoint relabellings, and the bounded list of inverse images of the new site under the indicated permutations. For a return they comprise the fibre and the forward and backward fibres on the old channels. In particular a new site needs records from a bounded number of old sites. All neighbours, colours, port assignments and inclusions here are fixed data. No arbitrary residual site is looked up by a computed index.

• In one such neighbourhood the old channel arrays have length at most C_{2}^{I} by R ≤ C_{1}^{I}(q+3) and q+3≤2^{I}. Reserve that many positions times a fixed constant for the new arrays, batches, comparisons and candidate words. Indeed each link creates a bounded number of these, and each fibre also uses a bounded number for rounding. In particular the translation multiplicity in Lemma 3.37 is O(1+R). To form the lists, compute prefix counts of live positions and of positions of each required kind in fixed order. A destination position can be filled by comparing its index with each computed rank and selecting the matching record. Concatenation, cyclic splitting, taking the first 4v positions and the vertex moves all use these operations. The comparison of sums of squares needs additions, squarings and comparison of counts. In a fibre perform the fixed number of spreading rounds by the same prefix counts, placing arrivals in order and freezing the prescribed initial segment. Then count by ordered endpoint pair and use ranks modulo h_{g} to assign comparison vertices. These steps use only counts, position indices and flags on arrays of size O(C_{2}^{I}), with fixed tie orders. All integer quantities have O(1+I) bits, including the sums of squares. The operations on counts use polynomially many binary gates by digitwise addition, comparison, multiplication and division by constants. Even comparison of every source position against every target costs only a fixed polynomial in C_{2}^{I}.

• Any new operation with variable arguments may now be given one candidate slot for every possible tuple of the new and old endpoint positions just described, and every applicable type. Its arity and number of types at this step are bounded. Enable only the selected candidate, with an absent operation in the other slots. This adds a fixed polynomial in C_{2}^{I} slots, without increasing the number of present operations. This enumeration takes place only at creation. Operations already inside old blocks are carried unchanged. The same implementation applies to the final equality tests for internal names. There each possible link position already has a fixed source and target and hence two fixed endpoint designations.

Thus the maximum number of padded slots per site obeys a recurrence S_{new} ≤C_{3}S_{old}+C_{4}^{I}, starting with O((q+3)^{2}) slots. The bounded coefficient counts the candidate blocks. It follows that S≤C_{5}^{I} through all e_{0}I steps. Each individual specification is fixed up to its flags, which select between its designated use and the inactive convention. In particular the potentially long bit strings for original shifts and source names are dictionary entries. For each such specification use the gates above, tracing back only the required neighbourhoods. There are at most C_{6}^{I} site and step pairs in this backward calculation, by bounded branching and e_{0}I steps. Computing the flags and ranks once per such pair and sharing gate outputs costs at most C_{7}^{I} gates in total, including all inherited flags. This also accounts for the checks of malformed positions. Fixing gate outputs by ternary graph tests, with a final test against each requested output bit, gives precisely the graph indicator after summing the auxiliary bits. This argument uses no factor proportional to the lengths of names in the entire site set. The number of short output bits is bounded by O(I), in fact a bounded number of flags per candidate suffices. Increasing a gives the asserted A and 2^{A} bounds.

Since X=O(n) throughout, after a further fixed increase of a the total lengths of padded lists, internal names and reserved choice bits per copy are each at most 2^{A}n. The same bound holds at intermediate stages for the number of indicators, for registers and for operations, including the exact changes made just before a simulation. This follows also by summing the preceding per-site bounds over all stages, absorbing e_{0}I in the constant base. Increasing a only strengthens the size hypotheses used in this construction. This completes the proof of (ii) and the uniform size estimates.

<!-- Source PDF page 63 -->

Truncation with global counts. Perform a step simultaneously in all Q copies. Before the step at j sum over the earlier strings satisfying their global mark bounds and all current free word assignments. Expose the indicators to be simulated, padding their list to u with constant ones with polynomials (1,0,0). Their number and their identities may vary with the summation indices. Everything else is a product of operations of width at most j and unsimulated equality indicators. The number of assigned bits, including the earlier strings, is at most (W+1)u, and there are at most u operations of norm at most 2^{2d} at D. Therefore the weight bound in

Lemma 3.19(i) holds for

```text
m=(3d+1)u, c+m+u(d+2)+s≤H
```

since W≤d. All three local polynomials satisfy the norm and evaluation hypotheses by Lemma 3.34. The two remaining inequalities are precisely the assumed ones for Σ. Apply that rule once, retaining the two counts over the full list. Splitting ordinary cycle polynomials into the five terms of Lemma 3.34(i) and performing the summand-dependent exact moves preserves the resulting polynomial. Unused positions and malformed codes add only zero summands. Hence the result is exactly the sum for the longer strings with the two new global mark constraints. All these choices and routes within a copy are independent of the other copies. Composition over k^{′} steps by Lemma 3.19(iii) proves (i), with error 2k^{′}2^{−s} and zero correction.
