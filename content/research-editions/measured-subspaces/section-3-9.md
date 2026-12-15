<!-- Source PDF page 41 -->

## 3.9 The two passes through the line

We describe the finite layout in some detail. The costs that must be met simultaneously are important here. In particular, an unrestricted table for the transition between two states could consume more than the entire allowance for the network of Lemma 3.22.

Definition 3.23 (Programs and word ports). Use G=G^{′}×𝔽^{l}_{2}^{+1}, |G|=2^{T} , and write W =2^{l+1}. A word consists of W bits, indexed by 𝔽^{l}_{2}^{+1}, with two halves given by the first coordinate. There are B≥1 cells, π data words per cell per site, and d_{0} additional input words per site. Take

```text
I=𝔽^{l}_{2}^{+1}×^{(}([B]×[π])⊔[d_{0}]^{)}.
```

To read word p at site (g^{′},a), take its bit j from slot (a,p) at site (g^{′},j). Thus the inputs are a permutation of the totality of these words. In ι(d,x,y) the additional input slots are d, and x and y respectively give the two halves of the data words. Invariance of the data slots under translation flipping the first coordinate of the second factor of G is precisely x=y. The state set Ω consists of one half for every data word, so |Ω|=2^{n} with n=|G|BπW/2. The bijection e_{j} extracts block j of a state as the O part and the other B−1 blocks as its U part.

Fix a Laurent table E with control bits and a fixed number of word ports. A program P selects valid strings κ of κ_{0} bits per site. For each valid string put a fixed number of copies of E in each cell at each site, specify their control bits, and assign sources to the word ports as follows.

(i) Each input word occurs exactly once. There are also d_{1} internal words per site. Each is either unused

and forced to zero, or supplies two ports, one for each of two distinct endpoint names. A vacant port takes the zero word.

<!-- Source PDF page 42 -->

(ii) Each data word has the cell of its port as destination. No cell is the destination of more than (π+1)|G|

of them.

Let V_{P} denote the sum over valid strings and internal words of the product of all the copies of E with those assignments. All control bits, choices of sources and destinations are functions of the string, independent of the values of the words.

A pair test on a list of records with activity and side bits, a name and a payload ignores inactive records. For each name that occurs actively it requires exactly two active occurrences, one on each side, with equal payloads. A consistency test on a list of names and payloads requires equal payloads for equal names.

Lemma 3.24 (Splitting the input words). Suppose each valid destination assignment has a prescribed injection of the data words into regular storage at (g,j,p), g∈G, j∈[B], p∈[π], and d_{2} overflow locations per site. A regular location may receive only a word destined for its own cell j. Then

```text
V_{P}(ι(d,x,y))=ℒ_{P,d}(E^{∘})_{xy}
```

is a line as in Lemma 3.20 with indicator boundaries and |Γ|=2^{|G|(κ0+(d0+d1+d2)W)}. Let γ record κ, the additional inputs, the internal words and the overflow words. The left boundary tests validity of κ, agreement with d and zeros for unused internal words. It also places the first halves from x in the initial state and the first halves of the overflow words according to the injection. The right boundary places the second halves from y in the terminal state and in the overflow words. Prescribe a fixed filler, say all ones, in unused storage locations.

Each cell E_{j}^{∘} is a scalar function times 1_{{a=b}}. Its scalar part is a sum of products of copies of E, zero constraints and a single pair test. Explicitly, sum over one candidate word per port, force vacant candidates to zero and multiply the resulting table values by the pair indicator. Its port side uses the activities, source names and candidate payloads. Its source side uses the matching active sources with their original payloads. Per site allow π regular positions, d_{2} overflow positions, d_{0} additional inputs and 2d_{1} internal endpoints, deactivating positions outside this cell. Given Bπ+2d_{1}+d_{0}≤2^{T} , names of 2T bits suffice. If each copy has width at most i and norm at most 2^{f} , there are M copies and N word ports in a cell over all sites, then the scalar part has width at most i and norm at most 2^{Mf+NW} for all controls.

Proof. In cell j the selected input and output blocks together give the W bits per regular location belonging to that cell. Register each occupied one by its source name and payload on the first side of a pair test. Do the same for overflow words destined for this cell, additional inputs used in the cell and internal endpoints used in it, reading their payloads from γ. On the other side sum over one candidate word per port, setting vacancies to zero and marking them inactive. Active ports carry their source names and candidate payloads. Include the pair test and evaluate the copies of E on these candidates. Distinct endpoints of an internal word have distinct names and read the same word from γ. Encode each name by the original site and the slot in the disjoint list of data, endpoints and additional inputs. This uses at most T bits for each component under the stated bound. The lists of names and control bits can be provided by a map from (γ,o_{j},o^{′}_{j}) as in Lemma 3.19(iii). The crude norm estimate follows by counting the 2^{NW} candidates, even for arbitrary lists of names.

At every cell the untouched blocks are required to pass unchanged. Hence before its own cell a block equals its initial value and afterwards it equals its terminal value. These two values, separately fixed by the boundaries, determine every intermediate state uniquely. For each valid assignment of internal words the pair test has exactly one accepted choice of candidates. It is the required assignment of the words to the ports. Conversely any accepted choice has these values. Thus the line computes the sum in Definition 3.23 with no extra multiplicities.

Lemma 3.25 (Passing a test through auxiliary summation). Let M(z) =∑_{ξ}R(z,ξ)F (ℓ(z,ξ)), with all weights R of width at most i and ∑_{ξ}‖R(z,ξ)‖_{D}≤2^{p}. Suppose the scalar test F times an identity on faces admits a replacement by F^{′} at (h,i,k,c+p). Then M times the same identity admits the replacement at (h,i,k,c) by

```text
M^{′}(z,a,b)=∑R(z,ξ)F^{′}(ℓ(z,ξ),a,b).
ξ
```

Its norm bound is 2^{p} times that for F^{′}. One can tensor the replacement with the identity on any further finite face set. More generally the weights and test arguments can also depend on a pair of earlier face labels a_{0},b_{0}∈U_{0}. In that case no identity on U_{0} is needed. Assume the same norm bound at each (z,a_{0},b_{0}) and use

<!-- Source PDF page 43 -->

the full face set U_{0}×U. In every case a replacement admitting zero correction for all contexts retains that property.

Proof. Multiply the context by R(z,ξ) and sum over z,ξ with prescribed ℓ(z,ξ). For both cuts the operation acts entirely on the side carrying z. The norm allowance increases by p in logarithmic units, and the contracted matrices before and after are the required ones by distributivity. For the larger face set, fix the extra equal indices and sum the contexts. In the more general case form the new context by summing over a_{0},b_{0},z,ξ. For the first cut, fixing a_{0} makes the weight, argument map and summation over b_{0},z,ξ operations on the right factor of a separated term. Fix b_{0} on the second cut, where those operations now act on the left. Hence each rank bound increases from λ to at most |U_{0}|λ, giving the required |U_{0}||U| in the correction estimate. The context norm already sums over both old labels, so the increase in logarithmic cost is still only p. In each case use the correction for the transformed context itself. If it can always be zero, this gives the last assertion.

For disjoint tests this permits successive replacements on disjoint parts of a face. To see the cost explicitly, take two tests F,G of norm at most one and replacements of lengths k_{1},k_{2} with output norms at most 2^{p1},2^{p2}. Suppose the first output has width at most i+k_{1}. Replace F first, using G as a weight and the identity on the other face. To replace G next, absorb the first output into the context, summing over the two first-face labels as additional controls. If this face has size u_{1}, fixing its row label for the first cut or its column label for the second increases the context rank bound by u_{1}. The norm bound increases by a factor at most 2^{p1}, since the old context already sums over both labels. Thus it suffices to allow context costs c and c+p_{1} respectively, with the rank factor u_{1} accounted for by the larger face. The width assumption on the initial tests here is at most i.

Lemma 3.26 (Joint outer bounds for the two expansions). Fix positive integers a,e_{0},K,C_{∗},n_{0}. The following scales, for every sufficiently large integer z, simultaneously allow the cubic starting lengths, two uses of the count bounds in Lemma 3.19(i), the numerical bounds of Lemma 3.22 and the strict rank saving specified below. All exponents in this calculation are binary. Put

```text
G_{0}=464z, I_{1}=466z, A_{1}=aI_{1},
I_{2}=G_{0}+2(12A_{1}+11z), A_{2}=aI_{2}, L_{2}=1021(A_{2}+I_{2}),
t=A_{2}+L_{2}+z, L=(1040+2C_{∗})t+1, M=10·2^{t}.
```

Set l=L−1, W =2^{L}, p=M−L, B=2^{10z}, π=2^{p}, T =M+G_{0}+A_{1}+z+L, d_{0}=d_{1}=d_{2}=2^{p−z}, κ_{0}=2^{A1+G0+p+z}. Use the state and auxiliary sets of Lemma 3.24, with n=2^{T}BπW/2. Define

```text
k_{0}=e_{0}I_{1}, k_{1}=e_{0}I_{2}+1, k_{2}=6(1+⌊log_{2}T⌋)+2^{z},
i=1+k_{0}, j_{∗}=i+Bk_{1}, r=j_{∗}+1+Bk_{2},
∆=2^{M+T}, s=g=2^{M+T+11z}, h_{0}=2^{M+22z},
h=h_{0}2^{T}+1, D=2^{2L2}, w=3T,
m_{1}=2^{M+T+G0+2z}, m_{2}=2^{M+T+9z}, c_{j}=(B+2)(g+m_{j}) (j=1,2).
```

Take caps H^{(1)} =2^{M+T+A1+G0+z} and H^{(2)} =2^{M+T+A2+I2+2z} on [1,i) and [i,j_{∗}) respectively, with cap h elsewhere.

First, the two simulation triples (C,C^{′},N) in successive rows of the following table obey KC≤C^{′} and n_{0}(C+C^{′})^{3}≤N. Here L_{1}=L.

| j | log₂ C | log₂ C′ | log₂ N |
| --- | --- | --- | --- |
| 1 | 2A₁ + 2z | 4A₁ + 3z | 12A₁ + 10z |
| 2 | 3A₂ + 2I₂ + 3z | 6A₂ + 4I₂ + 5z | 18A₂ + 12I₂ + 16z |

Each N divides 2^{Lj} , KN≤2^{Lj} and K(C+C^{′})N≤2^{25(A2+I2)}≤D. The further cycle triple (2^{23z},2^{24z},2^{73z}) meets the same cubic onset, its length is at most T , and (C+C^{′}+K)N≤D for this triple.

Second, let P_{1},P_{2} be fixed positive polynomials, bounded below by one on positive integers. Choose the threshold for z after fixing these polynomials as well as the five integers above. In row j use the following upper bounds u_{j} on the number of indicators and cutoffs σ_{j} on the two error counts:

```text
u_{1}=⌈2^{M+T+A1+G0−L}P_{1}(z)⌉, σ_{1}=2^{2M+2G0+z},
_{u2=⌈2}M+T+A2+I2−L2−z_{P2(z)⌉,σ2=2}M+T+G0−2A2−I2−L2_{.}
```

<!-- Source PDF page 44 -->

With d=K2^{Lj}(1+L_{j})^{3}, e=⌊C2^{Lj}/K⌋, b=KC2^{Lj} and ζ=⌊C^{′}2^{Lj}/K⌋, the three numerical inequalities of

Lemma 3.19(i) hold with H=H^{(j)} provided c+m≤2^{M+T+G0+15z}. They still hold if the cost u_{j}(d+2) in the first inequality is enlarged to u_{j}(4d+3), allowing, for instance, the additional weight cost 2du_{j} on top of this context allowance.

Finally |Γ|,2^{n}≤2^{g}, h/D≤m_{2}≤m_{1}, c_{2}+s≤h, and

```text
64r2^{n}≤2^{s}, 4r(2Dh+1)^{r}|Γ|(h+r+n+9)<2^{∆}.
```

The numerical assumptions for diagonalization hold at b=2^{74z}, Y =2^{M+G0} for any output circuit of size at most 2^{M+167z} with at most 2^{b} table entries and at most d_{0}W−T advice slots.

Proof. The quantities G_{0},I_{1},I_{2},A_{1},A_{2},L_{2},t,L are linear or affine in z. In particular p−z>0 eventually, T =M+O(z) and log_{2}T =t+O(1). In each of the three rows the logarithm of N exceeds three times that of C^{′} by z, while C^{′}/C ≥2^{z}. Thus the cubic conditions hold as soon as 2^{z} ≥8n_{0}+K. In the first two rows L_{j}−log_{2}N ≥ z. The largest required exponent for K(C+C^{′})N in these rows is bounded by 24A_{2}+16I_{2}+21z+log_{2}(2K), less than 25(A_{2}+I_{2}). For the cycle t>74z and 2L_{2}>98z give both remaining bounds.

The three caps are increasing in the order h,H^{(1)},H^{(2)}. The cap h is restored only after the second range. For the indicator bound take binary logarithms and retain errors O(log(z+1)) due to polynomials, constant factors and integer parts. The differences

```text
log_{2}(_{H}(j))/(u_{j}(4d+3)), log_{2}(eσ_{j})/(_{H}(j)), log_{2}(ζσ_{j})/(bu_{j})
```

have respective leading terms

| j | log₂(H⁽ʲ⁾ / uⱼ(4d + 3)) | log₂(eσⱼ / H⁽ʲ⁾) | log₂(ζσⱼ / buⱼ) |
| --- | --- | --- | --- |
| 1 | z | z | z |
| 2 | 3z | G₀ + z | G₀ + 3z |

by subtraction. For instance log_{2}(u_{2}/σ_{2}) =3A_{2}+2I_{2}−G_{0}−z+O(log(z+1)). Every entry tends to infinity even with these errors. Moreover s+c+m=o(H^{(1)}) since A_{1} ≥466z, and ζ ≥e. This proves the sum inequalities with slack. The assertion concerns the numerical budgets. Using them still requires realizing the stipulated indicator decompositions.

By the formula in Lemma 3.24,

```text
(log_{2}|Γ|)/(∆)=2^{A1+G0+z−L}+3·2^{−z}−→0, n=2^{M+T+10z−1}.
```

Also r=O(2^{11z}) and s=2^{z+1}n. Hence n+log_{2}(64r) ≤s. Both log_{2}(2Dh+1) and log_{2}(h+r+n+9) are O(T ), so the logarithm of the left side of the strict inequality is o(∆)+O((r+1)T ) =o(∆). In the norm budget h/D=o(m_{2}), m_{2}≤m_{1}, and c_{2}+s=O(2^{M+T+21z}) =o(h).

For the diagonal lemma, b = o(T ), 2D < 2^{b}, and max_{j}log_{2}H_{j} ≤ M+T +O(z) < 3T . Moreover log_{2}(S^{′}+1)≤M+389z+O(1), so (S^{′}+1)2^{b+T}+D<2^{3T} . The term S^{′}(b+1) of Z_{0} is O(2^{M+463z}). The product involving r,T,w is 2^{O(z)}, and h_{0}=2^{M+22z}. The input count is |I|=2^{M+10z}+2^{M−z}, with 2^{M−z} free slots. Consequently 10(10^{5}Z_{0}+h_{0}+|I|) +T+1=o(Y ). This checks the diagonal size and advice conditions.

Lemma 3.27 (Storage with a translation action). Use the scales of Lemma 3.26 for sufficiently large z and put J=Bπ, q=2^{22z}. For any destination labels of the J data words at each site satisfying the multiplicity bound in Definition 3.23, there is an injection as in Lemma 3.24. The rule depends only on the labels, commutes with site translations and is independent of the length v≥0 of a payload attached to each word. The relation which requires each output to carry its assigned payload, or zero if unused, is a pure network with

```text
O^{(}q^{2}J(v+(T+1)^{4})^{)}
```

slots and templates per site. For v=W , its cost is O(2^{M+54z}).

Proof. We give a construction to separate the cost of sorting the short labels from that of moving long payloads. A circuit built out of two-input Boolean gates at fixed offsets is a pure network by imposing each gate relation

<!-- Source PDF page 45 -->

with one ternary indicator. Each input has a unique assignment to the internal gates, and testing the prescribed output consumes one additional equality per bit.

Matching within a site. Fix 2q^{2} permutations of [J] such that for any two subsets of size greater than J/q some permutation sends a member of the first into the second. Indeed for fixed sizes u,v^{′} the chance of avoiding the second subset under a uniform permutation is at most (1−v^{′}/J)^{u}, by sampling without replacement. Independent choices fail on some pair with probability at most 4^{J}exp(−2J) <1. Given a list of active inputs and a list of available positions with prescribed labels, process these permutations in order. At a permutation retain every match of equal labels between unused active inputs and unused available positions. No two assignments in this round collide. For each label at the end, either the unmatched inputs or the unused positions number at most J/q. Otherwise these surviving sets would have matched earlier. The cost is O(q^{2}J(v+T+1)), since labels have 10z≤T bits and carrying a payload or retaining an old output uses a constant number of gates per bit.

Spreading labels. Split G=G_{1}×G_{2} along the coordinate axes into groups of orders H_{1},H_{2} with dimensions differing by at most one. Both orders divide J, since p≥⌈T/2⌉ for large z. Run two phases, first with G_{1} and then with G_{2}. In phase j sort the active labels at each site into nondecreasing order with unused positions last. This uses O(J(T+1)^{3}) gates on the short labels by the comparison count in Lemma 3.22. The sorted list prescribes labels for a fresh array. Match to these prescriptions by the preceding procedure. Move each matched word to the site translated by the element of G_{j} indexed by its new slot modulo H_{j}, keeping that slot number. This is a fixed permutation of all site-slot pairs. Store the unmatched inputs at their current site in a separate overflow array. There are at most BJ/q of them per site in each phase, since for each label the two original counts agreed.

For a destination with c occurrences at a site, at most c/H_{j}+1 of its words go to any one translate, since the prescribed positions for that destination form an interval. Hence its incoming count after the first phase is at most the average over the first subgroup coset plus H_{1}. After the second phase it is at most the global average plus H_{1}+H_{2}, because the two coset averages compose to the full average. Thus it is at most π+1+H_{1}+H_{2}. Match once more, this time to the actual π positions of each label. At most B(J/q+1+H_{1}+H_{2}) words remain per site. This is at most 3BJ/q for large z because p−T/2−22z→∞. The construction assigns regular positions only to their prescribed labels.

Packing the three overflow arrays. Set a^{′}=⌈3BJ/q⌉ and d=⌈log_{2}(J/a^{′})⌉+4, so 1≤a^{′}≤J and d=O(z). There exist d fixed functions [J]→[256a^{′}] such that every nonempty subset of size u≤a^{′} has at least half its elements alone in their bucket under one of the functions. For one uniform random function, if more than half the elements collide, removing all but one representative per occupied bucket removes more than u/4 elements. In particular some specified subset of size ⌈u/4⌉ maps into the image of its complement in the given set. Condition on the complement. The failure probability is bounded by 2^{u}(u/(256a^{′}))^{u/4}. For d independent functions a union bound over all sets gives at most

```text
∑_{a}^{′} ( )_{u} ∑_{∞}
(exp(1)J)/(u)2^{−d}(u/a^{′})^{d/4} ≤ (exp(1)/16)^{u}<1.
u=1 u=1
```

Here ^{(J}_{u}^{)}≤(exp(1)J/u)^{u} follows by bounding the uth term in (1+u/J)^{J} by exp(u).

Use disjoint output buckets for the functions. At each round assign every remaining active input isolated under some function to its first isolating function and bucket. A used bucket cannot receive a later assignment, since it had no other surviving member. At least half the active inputs disappear at each round. After 1+⌈log_{2}J⌉ rounds the assignment is complete. For each function and round compute bucket occupancies truncated at two by sums of flags, using O(J+a^{′}) gates, and compute first choices by successive Boolean disjunctions. Keep the per-input choice flags. Only after the rounds transmit the payload once, using the disjunction of gated payload bits over each bucket. The cost for one array is O(dJ(T+1+v)) and all three need at most 3·256a^{′}d=O(z2^{p−2z}) ≤d_{2} output slots. All unoccupied slots are set to zero. The fixed functions and permutations are identical at each site. No step uses a distinguished site or inspects the payload, proving the required equivariance and independence. Summing the costs gives the displayed bound. For v=W use (T+1)^{4}=O(W ) and q^{2}JW=2^{M+54z}.

Lemma 3.28 (Organizing a list of copies). Keep Lemma 3.26 and put N = 9Y2^{T−L}, P_{∗} = 2^{p−A1+z}, w_{1}= (A_{1}+2)2^{A1+1} and X_{0}=2^{p+1032t}. Suppose that an expansion of a function of the input words has the following form.

<!-- Source PDF page 46 -->

(i) It sums over valid choices in a list of at most 2^{A1}N bits. At any such choice it is a sum over internal

words of a product of |G|BP_{∗} copies of one table E, with at most w_{1} word ports and at most 2^{2A1+G0+z} control bits per copy. Every input word appears exactly once. There are at most 2^{A1}N possible internal word names. Each used name appears once at each of two distinct endpoints, and unused words must be zero. The number of used names is at most aN/2^{I1}. Vacant ports read zero.

(ii) For all choices, validity, table controls and port assignments are functions of the choice bits. Their graph

indicator is given by a sum of products of ternary signs with at most |G|X_{0} factors and as many auxiliary bits, with arbitrary wiring. The descriptions of a port include its type, source index and endpoint bit, using O(T ) bits.

Then the sum has a program as in Definition 3.23, including the destination bound. The joint graph of validity, table controls, port activities, destination and source records including names, assignments of payloads to storage and boundary tests can be implemented by a translation network with advice, using o(2^{M+167z}) templates and auxiliary slots including graph outputs, and o(d_{0}W ) advice slots per site. The table evaluations and the pair tests inside the cells are excluded from this bound. This is one network for all admissible programs above, allowing site-dependent advice fixed by the program. It supplies the controls and both endpoint names, checks unused storage and computes the activity and source information at the ports. A signed sum representing the graph is allowed. The sum over auxiliary bits at any fixed input and output is its zero-one indicator. If E has width at most i and

```text
log_{2}max(1,‖E‖_{D})≤(A_{1}+2)2^{A1+1+G0(}(a+1)2^{L}+2K2^{L}(L+1)^{3)},
```

where the norm is the maximum of the entry norms, the old cells have width at most i and norm at most 2^{m1}.

Proof. There is room for the choice bits since 2^{A1}N/(|G|κ_{0}) =9·2^{−z}. Use a fixed injection and require the other bits to vanish. The used internal names also fit since

```text
(aN)/(2^{I1}|G|d_{1})=9a2^{G0−I1+z}=9a2^{−z}.
```

Order the used names by their original indices and give them consecutive new indices, keeping the two endpoints distinct. Renaming the summed variables does not change the value because every unused one has just one choice.

For each copy count the ports supplied by data words. Sort the copies by decreasing count, breaking ties by the original index, and distribute in cyclic order to the B cells. Each receives |G|P_{∗} copies, which can be placed in a fixed order, P_{∗} per site. If the sorted counts are u_{0}≥u_{1}≥··· , the first cell has the largest load and the last cell the smallest. Their difference is at most u_{0} by summing u_{jB}−u_{(j+1)B−1}≤u_{jB}−u_{(j+1)B}, with an extra zero at the end. The mean load is π|G| and u_{0}≤w_{1}≤|G|. This proves the destination bound, allowing

Lemma 3.27. Additional inputs and internal endpoints get distinct fixed addresses, using Bπ+3d_{0} ≤2^{T} addresses per site. The two endpoints of one internal word read its single stored payload.

Here are implementation details of the size assertion. An array of R records of O(T ) bits, R≤2^{3T} , can be sorted at cost O(RT^{3}) by padding to the next power of two and using Lemma 3.22. Consecutive ranks of equal-name groups can be obtained by flagging changes of name and taking running sums of the flags. A binary addition with carry uses O(T ) gates, since the sum and new carry are Boolean functions of three bits. After sorting internal endpoints, write back ranks by sorting on the original port position. To move whole copies, sort the counts and carry the port and control lists through the same switches. Each switch costs O(T ) plus a constant times the carried length. Sorting the assigned ports by source and endpoint then gives the inverse list of cell destinations, including the used-name flags. To include absent sources, insert one placeholder per possible source, sorted just before its occurrences, and read the next record if it has the same key. A final sort restores the source order. On invalid choices set all output fields to zero by the validity bit, and include validity as a separate factor. Even if an assignment exceeds capacity, truncate the padded output array at its fixed length before this masking. No valid assignment is truncated by the bounds just proved.

The total number of bits to process, apart from the original description, is bounded by a constant times

```text
|G|^{(}κ_{0}+BπT+BP_{∗}(2^{2A1+G0+z}+Tw_{1})+T(d_{0}+d_{1}+d_{2})^{)}.
```

All indices fit in O(T ) bits. This bound is at most |G|2^{p+3t} for large z, since log_{2}T = t+O(1) and A_{1}+G_{0}+12z<t. Thus even a factor O(T^{4}) fits inside |G|X_{0}. These deterministic operations, implemented by their gate indicators, preserve the graph identity after summation.

<!-- Source PDF page 47 -->

We spell out how arbitrary wiring here can be made from translates. Use a constant number of records per ternary factor, auxiliary bit, input and output. Link all occurrences of a bit cyclically by equalities, including a designated occurrence for the bit itself. This bounds the number of links of any one record by a constant and imposes exactly the old sum, including the free sum for an unused auxiliary bit. Unused padding bits instead are fixed to zero. The links from occurrences to successors form a permutation. Place the records at |G| sites, with a power of two O(X_{0}) slots at each, and use a switch array for this permutation. Such an array can be obtained by sorting distinct fixed destination addresses, retaining only the resulting switch settings as advice. By the layer assertion of Lemma 3.22 every layer exchanges positions differing in one fixed address bit. Thus each possible partner is either another fixed slot or the same slot at a fixed site translation. The setting at each slot may be supplied as one advice bit. A switch uses a bounded number of Boolean gates. There are O(T^{2}) layers since log_{2}X_{0}≤T . Record types and truth tables for ternary signs require bounded additional advice. To evaluate a selected sign, compute the eight possible input tests and use the chosen entry’s zero and sign bits in a fixed ternary factor. This produces precisely its sign. Consequently the number of templates, auxiliary and advice slots per site is O(X_{0}T^{2}), which is o(2^{M−z}) since L≥1040t and M=p+L.

To put input words into the required order, swap the L slot bits with the corresponding L site bits one pair at a time. If the two bits differ, read the translated site and the slot with that bit toggled. Otherwise retain the bit at its position. The site address uses T advice bits, and this costs O(L|I|) templates per site. Apply

Lemma 3.27 with the source name, the destination label and an activity bit attached to each W -bit payload. This adds only O(T ) bits per record. In particular an overflow slot carries its destination even though the slot index itself does not specify a cell. The same rule processes both halves, since it depends only on destinations. Empty positions can be changed to the prescribed filler using the activity bit. This realizes the two boundary tests with the same layout of names. The costs O(L|I|+2^{M+54z}) are o(2^{M+167z}). In particular the control arrays in the line need no dependence on the input payloads beyond the assignments just described.

Finally the bound in Lemma 3.24 applies with |G|P_{∗} copies and at most |G|P_{∗}w_{1} ports per cell. The logarithm of its norm bound is at most 2^{T+M+G0+z}O((1+z)^{4}) by substitution, hence at most m_{1}.

Lemma 3.29 (One table for many word computations). Use Lemma 3.28, with A=A_{1}, J=A+1, γ=2^{G0}, W=2^{L}, s_{0}=KW(1+L)^{3}. Fix a list of at most 6561+A operations of arity at most a on words, each returning a Laurent polynomial of width at most i and norm at most 2^{2s0}. The list is common to the whole family of input networks. Suppose the expansion uses the choice bits, name set and incidence rules of Lemma 3.28. Each choice bit is unmarked or has one fixed mark (j,±), where j ranges over at most k_{0} steps. A string is valid exactly when the number of ones of each mark is at most the prescribed cutoff for that mark. Use one fixed set of at most aN/2^{I1} computations across all choice strings. In each computation use fixed index sets of at most 2^{A} local words and 2^{A} operations, padding with zero words and absent operations. For each word or operation, its specification on all choice strings is decoded by a fixed dictionary from at most A bits. These bits are functions of the choice string. Their joint graph indicator is a sum of products of at most 2^{A} ternary signs over at most 2^{A} auxiliary bits, with arbitrary wiring.

At each valid choice the summand, before summing over the internal words, is the product of these independent computations. A local word is fixed at zero, summed freely, or supplied by an external port (input or internal endpoint). An operation can read any of the words or zero, translating the L-bit addresses separately in each argument. It may be absent, contributing one. Multiply the operation values and sum over the free words within each computation. Require the combined number of local words other than fixed zero and present operations to be at most AN over all computations.

Then the common table, graph, widths and norms in Lemma 3.28 can all be supplied. In particular E is fixed independently of the input network. It takes w_{1} word ports and O((J+1)2^{J}γ(1+z)) control bits and has E(0)=1. Moreover if each operation before shifting has a Laurent network with arbitrary wiring of size s_{0}, with a common collection of Laurent factors as in Definition 3.21 fixed across all input networks, then the table has such a description of size at most (J+1)2^{J}γs_{0}q^{50} for some q=O(1+z). It uses the same Laurent factors, with no increase in their arity or their number of distinct tables.

Proof. In each table put 2^{J−j} independent groups of level j for 0≤j≤J. A group has 2^{j} ports and 2^{j}γ operation slots, each with a+1 word positions. Give each position a name of J bits, a shift of L bits and a word summed over all W -bit strings. Give each port a name also. Impose equality of words of equal name within the group, with name zero forced to the zero word. Give every slot an operation code, reserving zero for the constant one. On each slot apply the indicated operation to the corresponding shifted arguments, ignoring surplus positions. Other codes give one. Multiply and sum over the position words. Finally multiply

<!-- Source PDF page 48 -->

over the groups. All names, shifts and operation codes are control bits. Zero controls and zero ports give one, with a unique assignment of position words. The port count is (J+1)2^{J}=w_{1} and the control count is O((J+1)2^{J}γ(1+z))≤2^{2A+G0+z} for large z. Summing costs at most (a+1)W bits of norm exponent per slot, and the operation costs at most 2s_{0}. This gives exactly the bound in Lemma 3.28 without affecting the width.

For a computation with b supplied words, f freely summed words and c operations, use the smallest j≥0 with 2^{j}≥b and γ2^{j}≥c+f. This uses only levels at most J. Give every supplied or free local word a distinct nonzero name, possible since at most 2^{A} are needed. Supplied words occur at ports. Give each free word a position in an otherwise empty slot so that even an unreferenced variable is summed exactly once. All unused positions, zero arguments and vacant ports have name zero. The constraints give precisely one assignment per choice of the free words. The other slots encode the operations with their shifts. This proves equality of the sums, including a computation with no words. Unused groups are set entirely to zero.

The sum of 2^{j} over assigned computations is at most

```text
2^{(}aN/2^{I1}+(Bπ+d_{0})|G|+2aN/2^{I1}+AN/γ^{)}.
```

Here each used internal word is counted twice. The available capacity at each level is |G|BP_{∗}2^{J}=|G|2^{p+11z+1}. Since N=9|G|2^{p+G0}, I_{1}=G_{0}+2z and A=O(z), the displayed bound is smaller for all large z. Number the computations within each level and use the groups in fixed order.

To check graph cost, decode each short specification by comparing with all 2^{A} possibilities and selecting the output bits at cost O(2^{A}T^{2}) per specification in addition to its graph. Multiply by its signed graph indicator and sum over the short code. For each choice string only the prescribed code contributes, with total coefficient one. Use original local indices plus one as names. Scan the local words and operations to count earlier occupied slots, and use comparisons to place their records into a padded list. Compute j by testing all J+1 pairs of inequalities. These procedures take at most O(2^{4A}T^{4}) gates per computation by allowing a scan of all indices for every entry of every list. Sorting by level and taking ranks gives each group a destination. Append one blank record per available group, sort by destination with blanks first, and mark a blank for deletion precisely when the next record has the same destination. Sort again with kept records first, then by destination. The initial segment now has one record for every group in destination order. Switches can carry padded records of O(2^{J}γT^{2}) bits. To test validity, count the ones of each mark by binary addition and compare with the cutoff, capped at the string length. There are O(z) marks and each counter needs O(T ) bits, so O(2^{A}NT^{2}) gates suffice. Invalid strings can select zero output records. There are O(|G|2^{p+2A+G0+11z}) records or choices, each address having O(T ) bits. By the sorting bound of Lemma 3.22, the total is at most O(|G|2^{p+10(A+G0+11z)}T^{6}), bounded by |G|X_{0} since log_{2}T=t+O(1) and t>1021A.

To evaluate the table, sort each group’s records by name and address. Compare the bits on neighboring records with equal keys. Test zero names separately. There are O((J+1)2^{J}γW ) records and their number has logarithm O(1+z). Implement each shift in L layers of conditional swaps on the word array, exchanging positions differing in one bit at each layer. For each slot run each operation with its selection bit. When unselected, fix auxiliary bits to zero and set every factor to one. For sign factors use Boolean tests of the three inputs and a final selected sign. For a Laurent factor combine its old enable bit with the selection bit in one Boolean gate, leaving the argument list intact. This does not charge the arity of a Laurent factor. Boolean circuit assignments are unique. Summing over the active auxiliary bits gives the desired value. With O(1+z) operations the gate, factor and auxiliary counts are each O((J+1)2^{J}γs_{0}(1+z)^{6}), which suffices.

Lemma 3.30 (Saving rank on the two faces). Work locally with x,w,N,W≥1 integers, w≥10(x+2) and k,τ∈ℕ satisfying N≤2^{k}, 2k≤τ, 3k≤w. There are at most W lists per site, each with J≤N records of name length τ and payload length xw. The controls include these lists. Give each record xw independent bits on each face. Write U for the full face set, M=|G|WN, and assume

```text
∆≤Mw, 8(x+2)σ≤M, H_{i−1}=H_{i}=H_{i+1}=H_{i+2}=h, i≥1.
```

Suppose that for 0≤d≤x+1, at the two fresh variables t_{i},t_{i+1}, the cycle identity on four dw-bit inputs admits the three polynomials of Lemma 3.19(i), with ordinary part

```text
∑d ∑
P_{d,u,0}(θ,X_{0},f_{0},t^{′}_{0})P_{d,u,1}(θ,X_{1},f_{0},t^{′}_{1})
u=0 θ,f0,f1,t^{′}_{0},t^{′}_{1}
·P_{d,u,2}(θ,X_{2},f_{1},t^{′}_{1})P_{d,u,3}(θ,X_{3},f_{1},t^{′}_{0}).
```

<!-- Source PDF page 49 -->

All four tables are Laurent polynomials in the indicated fresh variable. The bit lengths are w for θ, uw for f_{j}, and (d+1−u)w for t^{′}_{j}. Use the following two expansions. First expand at t_{i} the cycles (y,a,y^{′},b) on the two payloads y,y^{′} of a pair and the two face words a,b of its side-one member, keeping other face equalities. Split the two ordinary wires incident to vertex 2. Group open ends by wire and length dw. Next, for each class transport the words by two involutions of slots as specified below. Sum over the intermediate words. Keep fixed points as equalities and expand each transposition as a cycle at t_{i+1} on its two inputs and its outputs in reverse order. Thus the two expansions use at most M and 2(x+2)M indicators respectively. Assume the inequalities of Lemma 3.19(i) at context cost c hold for these expansions, with cutoff σ and H=h. In the second expansion include the first retained weights in m.

Assume that in the resulting double expansion each list’s summands before imposing count restrictions have norms at most 2^{m0}, with at most 2^{m′} choices, and that c+|G|W (m_{0}+m^{′}) ≤h. Assume also that w≥C_{x}(τ+1) for a sufficiently large constant depending only on x.

Then the original product of pair tests times 1_{{a=b}} can be replaced by a weighted sum of products of pair tests with w-bit payloads, names of length τ+O_{x}(1) and at most 100(x+2)^{2}N candidate records per list. In this sum one can impose any condition on the new activity bits which accepts every pattern of weight at most 64M. The resulting change from the original product is a replacement at (h,i,3,c), with the whole rank correction from the third step. The transport in the second expansion can use the following fixed rule on each list. For q=2(x+2)(x+4), use 2q^{2} fixed permutations of the record positions to match available endpoints greedily within each class of wires. Complete unmatched positions with dummy zeros paired in order. On each cycle of the resulting transport permutation, number the positions from zero starting at the least slot and use the two involutions l↦→−l and l↦→1−l modulo the cycle length.

One may use the following records and local checks. Require a pair for type and split at every original active pair and at every transposition. Check each shared word by another pair, including θ for ordinary terms. For a transposition use the 03|12 grouping, sharing f_{0},f_{1} as well, or send the two words of one participant to the other on an error and issue a zero pair marking its sign. Count an error once, at the side-one member or at the smaller transposition index. Slots are indexed by second endpoints and unmatched first endpoints. Each slot and its predecessor have guessed triples of 3k bits, zero-padded to w, giving the minimum slot on the cycle, the index and the length minus one. Check a predecessor copy by a pair along each permutation edge. Locally require the minimum and length to agree, the index to be in range and to advance by one modulo the length, and the minimum to be at most the slot, with equality exactly at index zero. Use the minimum and the smaller index as transposition name, tagging classes, layers and word positions separately. All inactive guesses and unused padding bits are fixed to zero. These are algebraic assertions, without a circuit size bound.

Proof. The ordinary form describes the side lengths after rounding. For instance, given Definition 3.14(i) with ρ=x+1 at length dw, the summand index fits in θ. Take u=⌈p/w⌉ for split p. Both new lengths dominate their old lengths p,dw−p. Force the padding bits to zero, attach the monomial coefficient to one vertex and set unused choices to zero. At d=0 take just the constant one, forcing all auxiliary bits to zero. This explains the form when w is above the simulation threshold. It gives no small description of these tables.

In the rank calculations, a cost b means separation rank at most 2^{b} over ℛ. Products add costs by distributing the separated sums. A common index of l bits summed on both sides costs at most l. An index summed on only one side costs nothing, since this sum can be taken inside each separated factor.

First expansion. If the active names and sides fail to form pairs, give this list zero weight. Otherwise designate the side-one record of each pair as its first member. Use its two face words a,b, its payload y and the other member’s payload y^{′} as cycle inputs (y,a,y^{′},b). Keep equality of the two face words of every other record, including inactive records. This is exactly the desired initial indicator. Apply the first expansion to these at most M cycles simultaneously.

In an ordinary term (d=x) split the two wires leading to vertex 2, keeping a separate copy of each end. Their equality will be tested subsequently. Call the cut wires of lengths (x+1−u)w,uw respectively wires 0,1. Write d_{j}w for the length of wire j. We have one shared w-bit word θ, also to be checked between members. In an error term there are no cut wires. Send y^{′} to the first member as x shared words, using equality with y^{′} at the second and the error table at the first. In both cases issue one pair of records to check agreement of the two members’ choices of type and split, and one pair for each shared word. Use distinct tags adjoining the original name. A type and split fit in w bits. In particular, the first expansion issues at most 2J+2(x+1)e_{1} active records on a list with e_{1} error terms, since each ordinary pair issues four records.

Consider cut j isolating face j, where 0 means a and 1 means b. Place the first member’s open end of wire

<!-- Source PDF page 50 -->

j on the isolated side as well. All other open ends go on the control side. Fix the names, sides, activities and choices of types and splits. Contract the shared words just issued. An ordinary pair costs at most (x+1−d_{j})w+w apart from the untouched second face equality. Indeed for j=0 fix θ,f_{0}, leaving vertex 1 alone on the isolated side and vertices 0,2,3 on the other. For j=1 fix θ,t^{′}_{0}, leaving vertex 3 alone and vertices 0,1,2 on the other side. An error term costs at most xw by fixing the isolated face word. Each untouched equality costs xw. Thus if n_{jd} counts the endpoints of wires of type j and length dw on this list, the total first cost is at most

```text
x∑+1
Jxw+Jw−(1)/(2) n_{jd}dw.
d=0
```

Here endpoints count both members, including the endpoints of ordinary wires of length zero.

Second expansion. For each class (j,d) separately we must transport dw-bit words between n = n_{jd} endpoints, half on each side of the pairing. We describe the calculation with up to

```text
R=n/2+f, 0≤f≤N/^{(}2(x+2)(x+4)^{)}
```

slots. Pair off all but f endpoints of each kind by any fixed rule depending only on the control data already fixed, placing one of each kind in a slot. Give each leftover endpoint a separate slot and fill empty positions with zero. Here one can take f=0. The slack allows the following rule using a bounded number of fixed permutations on the J record positions. Put q=2(x+2)(x+4). Among 2q^{2} independently uniform permutations some family sends a member of A into B for every A,B of sizes greater than J/q. Indeed for J>0 a single miss has probability at most (1−|B|/J)^{|A|}≤e^{−|A||B|/J} by sampling without replacement. The union bound gives failure probability at most 4^{J}e^{−2J}<1. For J=0 there is nothing to match. Use these permutations in turn to match every still available endpoint of the first kind whose image is an available endpoint of the other kind. No permutation joins the leftover sets, so f≤J/q.

The original names prescribe a permutation from the first positions of these slots to the second positions, completed by matching the dummy zeros in order. Write it as two successive involutions, using on each cycle indexed modulo its length the maps l↦→−l and l↦→1−l. Choose the indexing deterministically, starting at the least slot of each cycle. Sum over one intermediate word per slot. A fixed point in a layer uses a direct equality. A transposition uses a cycle indicator on the two input words followed by the two output words in reverse order. This way vertex 0 is tested against the other participant’s output at 2, and vertex 1 against the first participant’s output at 3. With genuine indicators the sum equals the desired transport, since the first layer determines all intermediate words. Expand all these cycle indicators at the second variable at once, retaining the first count restrictions. The open ends are summed independently before inserting these transport indicators, so their assignments, as well as the intermediate words, count in the second weight budget. There are at most 2(x+2)M such indicators since each class has R≤J. In both expansions unused indicator positions are filled with constant ones and zero errors. Count each error once, at the first member for a pair and at the lesser position number for a transposition, separately by expansion and sign.

For each slot issue a pair of w-bit records for the slot data, using distinct tags. For each transposition issue two records checking its choice of type and split. In an ordinary term issue also a pair for each of the 1+2u shared words making up θ,f_{0},f_{1}, placing vertices 0,3 at one participant and 1,2 at the other. The two t^{′} wires are then internal to the respective participants. In an error term use 2d shared words to send the two words of one participant to the other, and issue one additional pair of zero words to mark the sign of the error. These prescriptions give the desired contraction after testing equality, since the copied data have a unique value. At this algebraic level the names may encode a class, layer, transposition and word position. The activity bits locate the chosen words, and distinguish the two error signs by separate positions. For a list the first expansion uses at most (x+4)J candidate records, the second at most 2(x+2)J(2+4x+10), allowing one type record at each endpoint and both error positions. Their sum is at most 100(x+2)^{2}N. Inactive slots and absent wires contribute no multiplicity, their values being fixed to zero.

Here is the precise slot check. Use the original positions of the second kind as slots and the positions of the leftover first kind as extra slots. Give the real endpoints their original names and the dummy endpoints distinct names from a separate class, numbered in order within each kind. Thus matching these names gives the permutation just described. In each slot guess the triple consisting of the least position on its cycle, the position number l on that cycle, and the cycle length minus one. Guess also its predecessor’s triple. Each triple uses 3k bits, since the slot positions lie in [J]. Pad it to w bits by zeros and fix all unused guesses to zero. Use the slot record pair for each permutation edge to equate the outgoing triple and its copy as a predecessor, with

<!-- Source PDF page 51 -->

the corresponding real or dummy name. At each slot check that the first and third coordinates agree with the predecessor, and that the second coordinate is in range and advances by one modulo the declared length. Require that the least position be no greater than the slot position and coincide with it exactly when l=0. The length divides the cycle length by the advance check. Thus l=0 occurs, and can occur only once, since its position is fixed. This forces the true length, least position and indexing, also for a singleton. The guesses give exactly one extension. Each slot can now compute its two partners’ position numbers from l. Use the least position and the smaller of the two position numbers as the transposition name, with the comparison determining the side. Separate tags distinguish the classes, layers and word positions. Consequently the new names have length at most τ+O_{x}(1). First check the type agreement by including its record in the same pair test. Unequal types then have zero contribution, and equal types require precisely equality of the selected shared words. The original names and sides are checked by the type records of the first expansion. In particular invalid initial pairings cannot contribute. The local comparisons and triple checks are indicators in the weights.

Transport costs. Fix the choices of the second expansion as well. In class (j,d) let A_{s} count the records issued by transpositions in layer s=0,1, and E_{s} the number of error transpositions there. Measure rank across the two sets of open ends. For either s, put all intermediate words on the side making the other layer internal. That layer costs nothing. After summation of the shared words, an ordinary transposition in layer s costs at most

```text
w+2(d+1−u)w=2dw+5w−(1)/(2)(4+4u)w.
```

Indeed fix θ,t^{′}_{0},t^{′}_{1} across the input-output cut and sum f_{0},f_{1} on their respective sides. It issues 4+4u records. An error transposition costs at most 2dw by fixing both inputs, and issues 4+4d records. A fixed point costs dw. Since d≤x+1, either cut gives the upper bound

```text
R(dw+5w/2)−A_{s}w/2+2(x+2)wE_{s}.
```

Take the smaller bound, at most their average. Including the 2R slot records put A_{jd}=2R+A_{0}+A_{1} and E_{jd}=E_{0}+E_{1}. The resulting cost is at most

```text
R(dw+3w)−A_{jd}w/4+(x+2)wE_{jd}≤n_{jd}(dw/2+2w)+(Nw)/(2(x+2))
−A_{jd}w/4+(x+2)wE_{jd}.
```

The allowance for f gives the inequality. Within cut j every class of the other wire is internal to the control side. Summing the open ends on their appointed sides costs nothing extra.

Both face cuts. On each list fix the original names, activity and side bits, the choices of ordinary splits or error types at both expansions, the final activity bits and the four sets of error marks. No payload, open wire, shared word or summation index θ is fixed. The pairing, slot matching and cycle indexing are consequences of the fixed data. Thus restricting a summand to this information only tests control bits, fixes the indicated choices and selects their prescribed activity and mark patterns. Incompatible patterns give zero. The local calculations give upper bounds b_{0},b_{1} for the costs of each such partial sum. For cut j the terms in n_{jd}dw/2 cancel, and ∑_{d}n_{jd}≤J. Adding both bounds gives, for e_{2}=∑_{jd}E_{jd} and A the total number of active output records on this list,

```text
b_{0}+b_{1}≤2Jxw+6Jw+Nw−(w)/(4)∑A_{jd}+(x+2)we_{2}
jd
≤2Jxw+9Nw−(w)/(4)A+2(x+2)w(e_{1}+e_{2}).
```

The last line uses the first expansion’s record count. Only O_{x}(J) choices and flags in addition to J(τ+2) original bits enter the fixed data. In particular w≥C_{x}(τ+1) ensures that at most Nw bits are fixed, for suitable C_{x}.

For a global choice of this information, the count restrictions and additional condition have definite truth values. The remaining sum factors as a product of the partial sums, since the choices of individual lists are independent. Write S=log_{2}|U|=∑Jxw, summing over the lists. If the counts pass but the added condition fails, ∑A>64M while ∑(e_{1}+e_{2}) ≤4σ. The sum of the costs at both cuts is at most

```text
2S+9Mw−16Mw+8(x+2)wσ≤2S−6Mw≤2(S−∆−Mw).
```

<!-- Source PDF page 52 -->

Assign this product to the cheaper of the two cuts, breaking ties in favor of cut zero. Thus even after adding over at most 2^{Mw} possible global choices, the rejected sum on each cut has rank at most 2^{S−∆}=|U|2^{−∆}. For the norm use the original summands, since the partition sends each to just one class. The norm of each rejected sum is at most 2^{|G|W(m0+m′)}≤2^{h−c}, and the width is at most i+2. Now Lemma 3.19(ii) at i+2 gives the third step. Composing with the two applications of Lemma 3.19(i) proves the claim.

Corollary 3.31 (Size of the local reduction). One can bound the costs of Lemma 3.30 before evaluating the new pair tests or the added condition. Suppose the same fixed layout of lists is used at every site and WN≤2^{T} . At each expansion, for every fixed d,u,v, assume a single local Laurent network of size at most L evaluates P_{d,u,v}(θ,X_{v},f,t^{′}) with all w bits of θ as inputs along with X_{v},f,t^{′}. For each d and error sign assume such a network for the error table on the four input words. These networks use zero offsets, the specified fresh variable at each expansion, and one common collection of permitted Laurent factors as in Definition 3.21. Suppose the three polynomials for each cycle (the full ordinary sum and the two errors) have the common bounds (e,b,ζ,d_{∗}) of Lemma 3.19(i). Here d_{∗} bounds the logarithm of the norm. There is a constant C depending only on x for which the following suffice, with M=2^{T}WN and u_{∗}=2(x+2)M:

```text
c+CM(L+w)+u_{∗}(d_{∗}+2)+s≤h,
h+2u_{∗}≤eσ, h+bu_{∗}≤ζσ.
```

For the weights and output bits the network size per site is

```text
O_{x}^{(}WN(L+w)+(T+1)^{2)}
```

with no advice slots.

Proof. Per list the two expansions together use O_{x}(J) table evaluations and O_{x}(J) words of length O_{x}(w), including wire ends and the intermediate words. The choices of type and split, the guessed triples and the output records fit in this same bit bound. Each network table has norm at most 2^{2L}, by counting assignments and using |p|≤D in each monomial. It follows that one may take m_{0}+m^{′}≤CN(L+w) in the lemma, and the second expansion’s weights have total norm at most 2^{CM(L+w)} before the second cycle indicators are inserted. The first weights are indicators with no summation. These counts prove the stated sufficiency.

Here are details ensuring that this bound does not include a search through all pairs. Guess the first type and split at each active endpoint. The records checking them are issued regardless of the guesses, so that only a valid pairing with agreeing choices survives the output tests. Form the slots using the fixed permutation rule of Lemma 3.30. Each round is fixed wiring at the site, with Boolean tests of the activity, side and availability bits. Assigning or copying the endpoint words costs O_{x}(w) gates per position per round. Number the dummy positions by prefix sums, using O(k+1) gates per position by binary addition. Triple checks, computing the partner positions by modular subtraction and comparing the two positions take O(k+1) gates per slot. The layer data and first type checks therefore allow all output bits to be formed at the stated cost. For invalid guesses the local operations may have arbitrary deterministic default outputs wherever needed, since one of the preliminary checks already fails. Use one branch for each split or error sign. This costs O_{x}(1) networks per cycle, since the selected θ bits feed the vertex networks directly. Give each branch a selection bit. For a disabled branch fix its own auxiliary bits to zero, set its Laurent factors to one, and replace its ternary signs by one. For the last operation compute the sign’s zero and negative bits by Boolean gates, mask them by the selection bit and use a single sign factor. Thus summation retains exactly one assignment of the disabled auxiliary bits. Ordinary Boolean gates use their graph indicators.

Finally the four error counts are sums of O_{x}(WN) bits per site. A balanced tree of binary additions at each site has size O_{x}(WN), since at height l there are O_{x}(WN/2^{l}) additions of length O(l+1). For T further rounds add the current partial sum at the translate by the next binary basis vector to the local sum. After l rounds every site has the sum on the coset of the first l basis vectors through that site, by partition into the two preceding cosets. These additions and the final comparisons to σ cost O_{x}((T+1)^{2}) per site since WN≤2^{T} . Repeating the resulting indicators at all sites does not change their product. This accounts for the four global restrictions in the local reduction.
