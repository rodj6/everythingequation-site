<!-- Source PDF page 69 -->

## 3.14 Routing and shortening the tests

We now work with the pair and consistency tests of Lemma 3.24 and its preceding definitions. The site group is G=𝔽^{T}_{2} , of size R=2^{T} . In a network, a circuit on bits means the product of its gate indicators summed over the intermediate bits. Fan-in two suffices throughout. A deterministic circuit contributes a unique assignment for fixed inputs, even when some outputs are passed on as arguments to a subsequent test. All costs below include both auxiliary slots and factors, counted per site unless stated otherwise. We pad pair lists by inactive entries.

<!-- Source PDF page 70 -->

Lemma 3.45 (Colouring the pairs). Consider n positions in a pair test. Disregard the payloads. Each active position has a bucket label, and at most 2^{η} active positions of each side have any one label. A deterministic Boolean circuit can check the pairing of names and, on success, give each pair a common η-bit colour, distinct at every bucket on each side. If b bounds the sum of name and bucket lengths, η and 1+⌈log_{2}(n+1)⌉, the size is O(nb^{5}).

Proof. Use the position as a distinct identifier. By Lemma 3.22, sorting by the short fields costs O(nb^{3}), including carrying identifiers, padding to a power of two and undoing the sort by saved switch bits. This also gives simultaneous reads of a table of O(n) records at O(n) possibly repeated addresses. Sort the table and requests together by address with table entries first, copy the last table entry forward by a linear scan and undo the sort. Tests of equal addresses permit a default answer on missing keys. Sorting by activity and name lets us check every active run for length two with opposite sides and identify the partners.

Make the pairs edges of a bipartite multigraph on the two copies of the bucket set. To split a class of edges, pair consecutive edges at each vertex in identifier order, leaving the last edge alone for odd degree. Sorting the endpoints by class, side, bucket and identifier and scanning the parity of position in a run gives all these links simultaneously. In the graph on edges the links from the two sides are partial matchings. Its components are paths or even cycles, including isolated points and cycles of length two. Give an edge the parity of its distance to the least edge identifier of its component. Linked edges have opposite parities, so each new class has at most half the preceding degree rounded up at each vertex.

For the size bound use states consisting of an edge and the side of the next link. Traverse that link and change sides, stopping at a missing link by a stationary step of parity zero. Ordinary steps have parity one. For each state store the end state of a walk, its parity, the smallest edge identifier visited and the parity up to that occurrence. Two walks of the same length compose by the simultaneous read above, a minimum and parity additions. Starting with one step, double O(b) times to cover at least 2n steps. Taking the smaller minimum over the two directions finds the desired edge, with unambiguous parity by evenness of cycles. This costs O(nb^{4}) for the split. Starting with one class, η splits give degree at most one in each class. Their bits give the required colouring, within the stated cost. Empty sets and zero rounds require no links.

Lemma 3.46 (Routing by short labels). Write P=2^{η} and let the payload length be u.

(i) A local pair list of length at most P^{2} with τ-bit names is an exact sum of products of 2P pair tests of

length 3P and name length η with Boolean weights. The cost is O(P^{2}(u+ (τ+η+1)^{5})) with no advice.

(ii) A single pair list on all sites, with at most P positions per site and names of length at most 2T , where

⌈T/2⌉≤η≤T , is an exact sum of products of three local tests per site with length 4P and name length η+1. The cost is O(P (u+ (T+1)^{6})) with O(P (T+1)^{6}) advice slots.

The new tests have the same payload length. In both parts the bound includes forming their inputs. The number of freely guessed bits is O(P^{2}u) in (i) and O(Pu) per site in (ii).

Proof. Reject by a Boolean weight if pairing without payloads fails. Use Lemma 3.45 to determine all short labels. In (i) write the positions as (a,b) ∈[P]^{2} and take a as bucket. Make a slot for each (a, side, colour). Its occupant, if any, is known from the short data. Guess its payload and require zero in vacant slots. For each a test the P originals against the 2P slots with opposite test sides and name b of the original. For each colour test the 2P slots there using their original sides, with the side-zero bucket of the pair as common name. This name identifies a unique edge of that colour. The short data can be put in slot order by sorting or simultaneous reads at the cost in the first assertion. The first tests force exactly the indicated copies and the last ones check equality.

In (ii) take the site as bucket. Split its address into halves of lengths ⌈T/2⌉,⌊T/2⌋. At each site prepare slots indexed by side and δ∈𝔽^{η}_{2}. Put an endpoint in the slot whose δ is its colour plus the first half of its site padded by zeros. Send this slot to the same slot number at the translate by the first half of δ in the first coordinates. Thus both endpoints arrive with identical first coordinates. Every possible slot move is fixed wiring and bijective, so at most P endpoints per side arrive at any site. Recolour using the arrival sites as buckets, and repeat on the second coordinates. Both ends now have the same site. The first local test compares originals and first outgoing slots by original position. The second compares first arrivals and second outgoing slots by first arrival slot. The third tests second arrivals on their original sides by the slot of the side-zero final endpoint. Each comparison of two arrays gives them opposite test sides. The slot numbers including side

<!-- Source PDF page 71 -->

need only η+1 bits. Guess the two outgoing payload arrays with zero in vacant slots. As in (i), the first two comparisons force all guesses uniquely and the third tests precisely the desired equalities. In particular a failure of equality gives no surviving assignment.

For clarity, computing the short data globally, including the occupants of all slots and the names for the comparisons, uses O(RP (T+1)^{5}) ordinary Boolean gates by the colouring algorithm and a bounded number of sorts and simultaneous reads. This count does not move payloads. To realize such a circuit by translates, make copy trees to reduce fan-out to two, with linear overhead in gates, input and output bits. Put the gates in a rectangular array of O(P (T+1)^{5}) slots at each site, rounded up to a power of two. Include prescribed positions for the inputs and required outputs, padding by unused gates. The connections between two output ports and two input ports per gate extend to a permutation of all ports. Apply the gate tests with a constant number of advice bits per gate for the operation, including ignored ports. For the permutation on binary addresses of length j use 2j−1 layers of switches between addresses differing in one fixed bit per layer. Indeed group inputs in pairs on the first bit and outputs likewise. The prescribed wires form a bipartite graph of degree two on these pairs. Colour alternately on its cycles to split the wires between two subnetworks on j−1 bits. A first and a last layer implement the split and recombination, and one switch suffices for j=1. This is induction with fixed layer bits. A site bit uses a fixed translation and matching advice at both ends, and an internal bit uses a local switch. Here j=O(T+1). Thus gates, routing and advice per site cost O(P (T+1)^{6}). For the prescribed advice the assignment is unique, since after reading through the routing one has exactly the original acyclic circuit, with unused ports ignored and dummy outputs fixed. The long payload arrays themselves need only O(Pu) bits and gates per site. This proves the two costs.

The next step uses the freedom to impose a condition in Lemma 3.30. The number of occupied positions may concentrate on a small set of sites. We first redistribute the lists without separating any of their active records.

Lemma 3.47 (Packing the active lists). Fix j≥1 and put

```text
D_{j}=256·8(j+3), f_{2}=64D_{j}2^{j}, f=2^{16}(j+1)(D_{j}+1)^{5}.
```

At each site suppose there are q lists of at most 64·2^{j}N positions, with 2^{⌈T/3⌉+j}≤q≤2^{T} , N≥1. The record width is O(w), log_{2}N ≤w and T ≤Nw. There is a Boolean condition on the activity bits alone accepting every pattern of weight at most 64RqN. On passing it, the product of pair tests can be written as the product on ⌈fq/f_{2}⌉ lists per site of length f_{2}N with at most j extra name bits. The condition and the new records are computed by a fixed network of size O_{j}(qNw), without advice.

Proof. First, among 2^{j}a inputs with at most a≥1 active, one can move the active words injectively to D_{j}a positions. For words of length u this takes

```text
O^{(}(j+1)2^{j}a(u+1+log_{2}a)^{)}
```

gates. To see this, choose 8(j+3) independent random maps to 256a bins. For any fixed set of r ≤ a positive-size inputs, if fewer than half the members are singletons under a map, at least r/4 arrivals repeat a previous bin. For any prescribed such arrivals the conditional probability at each is at most r/(256a). A union bound over subsets of arrivals bounds failure by 2^{r}(r/(256a))^{r/4}. The probability of a bad set for all maps is at most

```text
∑a_{()}
(3·2^{j}a/r)^{r} 2^{r}(r/(256a))^{r/48(j+3)}<1,
r=1
```

since each summand is at most (3·2^{j−8(j+3)})^{r}. Fix good maps. Scan them in order, removing all singleton inputs at each map. A full scan removes at least half the initial set, because any initial singleton for a map is either already removed or still single there. Repeat ⌈log_{2}(a+1)⌉ times. A bin used at a map is empty of survivors thereafter, so the same output slots serve at all scans. Each map visit takes O(2^{j}a) gates by counting up to two on the fixed bin fibres and marking the singleton inputs. Accumulate the marks by map and input. Send each word only once, using masked sums modulo two in each bin and including activity. This gives the cost and fixes inactive outputs to zero.

Classify a list by the least l∈[j+1] for which it contains at most a_{l}=64·2^{l}N active entries. Counts use a balanced addition tree, of linear size by the sum of the costs at each height. Pack each class internally as above

<!-- Source PDF page 72 -->

to D_{j}a_{l} entries per list, masking out the other classes. Under the weight bound there are at most 2Rq/2^{l} lists of class l in total, by the preceding threshold for l>0 and trivially for l=0. We next move whole packed lists as words carrying a presence bit, doing this separately for each class.

Here is one redistribution along a block of at most ⌈T/3⌉ site coordinates. Let H be the number of possible values of that block. Start with capacity Q≥q per site, and write A=⌈Q/2^{j}⌉≥H. For a site with p present words choose the least r∈[j+1] with p≤2^{r}A. Use separate arrays for the possible r, packing the selected array into D_{j}2^{r}A slots as above and leaving the others vacant. Allocate these slots in order cyclically to the H possible shifts along this block. Translate each fixed slot by its designated shift. No slot collides, and the new capacity is at most 4D_{j}Q. Each source sends to any given destination in its coset at most

```text
D_{j}2^{r}A/H+1≤(D_{j}+1)(2p+A)/H
```

present words. Thus the new occupancy is at most (D_{j}+1)(2¯p+A) with p¯ the coset average.

Partition the coordinates into three such blocks. Start with Q=q and apply this operation for the three blocks successively, allowing (4D_{j})^{i}q slots after i operations. The successive averaging operators compose to global averaging. In detail, in the inequality at step i average the output over the remaining blocks. The right side then uses the preceding occupancy averaged over those blocks and the current block. At the start this average is at most 2q/2^{l} under the weight bound. At steps 1,2,3 the added terms A are at most 2q/2^{j},8D_{j}q/2^{j},32D_{j}^{2}q/2^{j} respectively. Thus the averaged bounds after each step, in units of q/2^{l}, are 6(D_{j}+1),20(D_{j}+1)^{2},72(D_{j}+1)^{3}. In particular the final occupancy in class l at every site is at most b_{l}=⌈100(D_{j}+1)^{3}q/2^{l}⌉. Take the conjunction of these local upper-bound checks as the condition (one factor at each site and class). Whenever it passes, pack once more into D_{j}b_{l} slots, since 2^{j}b_{l}≥64D_{j}^{3}q. This argument only used the global weight hypothesis to ensure passage of the checks.

In each class combine 2^{j−l} packed lists at a time, tagging the names by their list position in the group and filling empty space by inactive entries. Each resulting list has f_{2}N slots. The number of lists is at most

```text
∑j_{⌈⌉()}
D_{j}b_{l}/2^{j−l} ≤(j+1) 100D_{j}(D_{j}+1)^{3}q/2^{j}+D_{j}+1 ≤fq/f_{2}.
l=0
```

The tags keep the tests separate. Pad to the asserted count. All moves depend on activities alone. Packing within lists costs O_{j}(qNw) since log_{2}N≤w. For the whole-list moves the words have length O_{j}(Nw) and the logarithms of capacities are O_{j}(T+1), so T ≤Nw gives the same bound. All maps were fixed locally and every translation had a fixed slot and offset. This proves the network assertion.

For the rest of this construction use the scales of Lemma 3.26 and put

```text
k=2^{t}, Z=λ=2^{z}, b=2^{74z}, L_{0}=1+⌊log_{2}T⌋, e^{′}=2t/z+8,
v_{0}=2^{M}, v=v_{0}Z^{5}, n_{c}=2^{73z}, C_{0}=2^{23z}, C_{0}^{′} =2^{24z}.
```

Only the fixed ratio t/z>74, M =10k and M+464z≤T =M+O(z) will be needed from the lengths. Choose an integer x large in terms of e^{′} alone. In Lemma 3.47 use

```text
j=⌈log_{2}(100(x+2)^{2})⌉, S=2^{⌈T/3⌉+j}.
```

We require x>100f and x>f^{e′}. This is possible since f grows polynomially in 1+log_{2}x. Take C_{∗} ≥ 16+⌈log_{2}x⌉ and then z sufficiently large. In particular Lemma 3.33 holds with X=x+1 and (C,C^{′},n) = (C_{0},C_{0}^{′},n_{c}). Indeed C_{0}^{′}/C_{0}=Z, n_{c}/(C_{0}+C_{0}^{′})^{3} tends to infinity and (C_{0}+C_{0}^{′}+β)n_{c}≤D.

Here and below we start at any width i^{′}≥1 with cap h from index i^{′}−1 through the last index used in the replacement, inclusive. Take the index range of Definition 3.21 large enough to include these indices. A charge γ per site for a replacement of length l means it works at (h,i^{′},l,c) whenever c+Rγ+s≤h, has output width at most i^{′}+l and norm at most 2^{Rγ} at each entry. For a step leaving further tests to be evaluated the norm bound is on the sum of norms of the weights before those tests. Such charges add by Lemma 3.25 and

Lemma 3.19(iii), also when an exact sum introduces several tests on the same guesses. For this last assertion, fix the guesses as part of the control, replace the tests successively on separate parts of the faces, then apply

Lemma 3.25 to the outer sum. All tests before their replacement are indicators. A signed sum with at most γ free bits per site has charge γ for its weights, irrespective of deterministic intermediate bits. The site counts of face bits add on each face. At a width i≥1 one may add an idle step under equal caps H_{i−1}=H_{i} since

[Y]_{i}=[Y]_{i+1} for every width-i expression Y . Any unused face bits may carry the identity.

<!-- Source PDF page 73 -->

Lemma 3.48 (One shortening step). There is a fixed integer C_{x} ≥1 depending only on x for which the following holds. At each site take q local pair lists of length N, with τ-bit names and payloads of length xw. Assume

```text
S≤q, v_{0}≤qNw≤2^{M+8z}, T≤Nw, 2⌈log_{2}N⌉≤τ,
n_{c}|w, w≥48n_{c}, w≥C_{x}(τ+1), log_{2}w=O(z).
```

In three steps, with qNxw bits per site on each face, the product times the face identity can be replaced by a weighted sum of products of local pair tests. The new lists have parameters

```text
⌈fq/f_{2}⌉, f_{2}N, τ+C_{x}, w
```

in the order count, length, name and payload. Both charge and network size to this point are O_{x}(qNw(1+ log_{2}w)^{3}) with no advice. Only the common table of Lemma 3.33 at the first two fresh variables is needed.

Proof. Apply Lemma 3.30 and Corollary 3.31 with W=q there and k=⌈log_{2}N⌉ there. Fix C_{x} large enough for the name and width requirements, including the additive increase of names and j more bits for packing. In particular 3k ≤ w in that notation. We have qN ≤ 2^{T} . Write m = RqN, so mw ≥ ∆ = Rv_{0}. Put u_{∗}=2(x+2)m and σ=⌊m/(8(x+2))⌋. With e,ζ from Lemma 3.33, the products eσ,ζσ are bounded below by fixed positive multiples depending on x of C_{0}mw and C_{0}^{′}mw respectively, since m,w tend to infinity. Now h=Rv_{0}Z^{22}+1 and C_{0}=Z^{23}, so eventually eσ≥h+2u_{∗}. Likewise ζσ≥h+ (C_{0}+β)(x+1)wu_{∗} since C_{0}^{′}/C_{0}=Z. The other cost on the left in Corollary 3.31, apart from c+s, is O_{x}(mw(1+log_{2}w)^{3}) using L=d_{∗}=ℒ of Lemma 3.33. Include this in R times the charge.

Impose the condition of Lemma 3.47, permitted since it accepts all patterns of weight at most 64m. The new record width is O_{x}(w) before packing. Thus the condition and packing cost O_{x}(qNw) and give the asserted parameters with zero padding. The additional (T+1)^{2} in Corollary 3.31 is absorbed by qNw≥v_{0}. Counting all assignments and bounding each Laurent read by two in norm costs at most twice the network size in logarithmic units per site, even before the remaining tests. This proves the charge and the size.

Lemma 3.49 (Halving the length exponent). Let l=L_{0} or L_{0}+2. Take q≥1 lists per site of length 2^{a}, a≤2T , with names of at most 5T bits and payload length u=x^{l}w_{0} where w_{0}≥T^{6} is divisible by n_{c} and log_{2}u=O(z). Suppose

```text
xv_{0}≤A≤2^{M+7z}, q2^{a}u≤A, S2^{⌈a/2⌉}u≤A.
```

Their product has a replacement in 3l steps using O_{x}(lA) face bits per site on each side. Charge and network size are O_{x}(lA(1+log_{2}u)^{3}), without advice.

Proof. While there is a factor x left to remove put P =2^{⌈a/2⌉} and u=xw for the current lengths. Apply

Lemma 3.46(i) to each list, padding the result to

```text
q_{1}=max{2qP,S,⌈v_{0}/(3Pw)⌉}
```

lists of length 3P . The first term in the maximum gives 2qP·3Pu≤12q2^{a}u. The second gives at most 3A in the same product, the last at most xv_{0}+3Pu≤4A. Thus q_{1}·3Pu≤12A. The routing takes O(A) gates and charge since u≥T^{6}, P^{2}≤2·2^{a} and the short lengths are O(T ). Give the new lists 2⌈log_{2}(3P )⌉ name bits by padding. The hypotheses of Lemma 3.48 hold, in particular v_{0}≤q_{1}·3Pw≤12A/x and w≥T^{6}. Use the step and round its output length up to 2^{a′} with

```text
a^{′}=⌈a/2⌉+⌈log_{2}(3f_{2})⌉.
```

As q_{1}≥S tends to infinity, _{⌈fq1/f2⌉2a′w≤4fq1·3Pw≤48fA/x≤A.}

The new names fit in 5T bits and a^{′}≤2T . When a^{′}≤a, S2^{⌈a′/2⌉}w≤A follows immediately. Otherwise a^{′}=O_{x}(1) and this product is at most 2^{T/3+O(z)}≤v_{0}. Consequently the bounds propagate with the same A.

After l steps of this recursion the exponent is at most 2T/2^{l}+2(1+⌈log_{2}(3f_{2})⌉) =O_{x}(1). Evaluate the final tests exactly by sorting each list by activity and name and checking each active run, including payload equality. This costs O_{x}(A) since the remaining payload dominates T . Adding costs, charges and face lengths gives the claim.

<!-- Source PDF page 74 -->

We now deal with consistency on short words in very long lists. The auxiliary tests for sorting will be pair tests of two different shapes. Only one of the two families will continue the recursion.

Lemma 3.50 (Two changes of test). (i) A pair test on at most 2^{p} records with name length τ and payload

length u is a signed sum of consistency tests on as many records, with key length τ+1 and payload length

```text
u+2(p+1).
```

(ii) To put n≤2^{p} words of u bits into stable sorted order by a specified digit of the word, one may sum over

an output and use a pair test on 2n records with names of length p and payloads of length u, together with Boolean weights. The only contributing output is the stable sort, with multiplicity one. In each case the number of bits guessed and the network size for the weights and records are O(1+p+u) per input word, using fixed wiring to forward names.

Proof. For (i) append activity to the name. Include in the consistency payload the old payload masked by activity and two index fields, one per side. When inactive both fields are zero. Otherwise fix the field of the record’s side to its position with a leading zero bit and sum freely over the opposite field. Give weight (−1) to the power of the sum of all leading bits. A repeated active name on one side violates consistency by the fixed indices. A singleton active name gives cancellation by flipping the free leading bit. For a pair, consistency requires equal old payloads and fixes both fields uniquely with positive sign. Inactive words of any given key agree. This proves the signed identity, including empty lists.

For (ii) guess the output words and a preimage index of p bits at each place. Require strict lexicographic increase of the pairs of digit and preimage index. Use the input words with position names on one side of the test and the guessed words with preimage names on the other. Passing gives a permutation and forces the unique indicated order even in a run of identical words. Adjacent comparisons and index checks give the claimed linear costs.

Lemma 3.51 (Sorting by blocks). Let h^{′},B^{′},β^{′},m,d be positive integers with m2^{d}≤B^{′}. Suppose each record fits in U bits including a presence bit and a key of m digits of d bits. At most h^{′}B^{′}β^{′} present records are to be tested for consistency. Given the records in that much space, this test is an exact sum with Boolean weights and the two families of pair tests listed below.

| number | length | payload | sufficient name length |
| --- | --- | --- | --- |
| mh′ | 4B′β′ | U | ⌈log₂(2B′β′)⌉ |
| m | 4h′B′ | β′U | ⌈log₂(2h′B′)⌉ |

If the two name lengths are O(U) and O(β^{′}U) respectively, the cost and the number of guesses are O(mh^{′}B^{′}β^{′}U).

Proof. Process the digits from least to most significant. Start with h^{′} successive groups of B^{′}β^{′} words. At digit i, 1≤i≤m, the groups have length (B^{′}+ (i−1)2^{d})β^{′}. Append to each group β^{′} absent words of each possible digit value, filling other fields by zeros. Sort the group stably by the digit. Split into consecutive blocks of length β^{′}. Every present record has the digit of the last word of its block. Indeed at least β^{′} words of that same digit follow it before the next larger digit, by stability and the appended words. Now stably sort all blocks together by the digit of the last word and take consecutive groups of length (B^{′}+i2^{d})β^{′} for the next round. On the present subsequence this gives a stable sort by the digit. Within a group ties respect the previous order, and ties from different groups retain the order of the groups. Induction gives increasing key order on the final present subsequence. Compare successive present records with equal key for payload agreement, carrying the last present record and a flag by a linear scan.

Apply Lemma 3.50(ii) to the group sorts and block sorts, padding their tests to the lengths shown. No group exceeds 2B^{′}β^{′} words and there are at most 2h^{′}B^{′} blocks. The pair constraints force all the guesses uniquely. Initial padding, making the absent words, the successive sort weights and the last scan all fit the asserted bound.

Lemma 3.52 (The consistency replacement). Take

```text
_{W3=2}M+4z−t−2k
```

consistency lists at each site, each with 2^{2k} records of combined key and payload length at most k. Their product times a face identity has a replacement of length λ. The charge and the number of bits per face per site are O(vZ^{3}), and the size per site is O(vZ^{3}(b+1)^{2}), with no advice. Only the cycle tables of Lemma 3.48 are used.

<!-- Source PDF page 75 -->

Proof. Set D_{0}=100(C_{x}+1). Fix positive integers r_{0},µ, with µ≥2, such that

```text
(4D_{0}+2)µ≤x^{r0}, E^{e′}≤µ^{2}, E=100D_{0}f^{r0}.
```

Indeed take µ = ⌊x^{r0}/(4D_{0}+2)⌋ and then r_{0} sufficiently large, using f^{e′} < x. All these constants are independent of z.

Consider a level with q≥W_{3} lists per site, length 2^{2a} and combined key and payload length at most D_{0}a, initially (q,a) = (W_{3},k). Use the volume

```text
V =q2^{2a}(a+1).
```

For a nonterminal level a>b put

```text
d=⌊a/µ⌋, m=2µD_{0}+1, w=n_{c}⌈(6C_{x}+60)d/n_{c}⌉, U=x^{r0}w,
β^{′}=x^{L0+2}n_{c}T^{6}, B^{′}=⌊2^{2d}/(4β^{′}f_{2}^{r0})⌋, H^{′}=8·2^{2(a−d)}, h^{′}=f_{2}^{r0}H^{′}.
```

The successor parameters will be

```text
q^{′}=qmf^{r0}H^{′}, a^{′}=d.
```

We first bound the volumes for this entire sequence. We have V_{initial}=2^{M+4z}(1+1/k), and

```text
1≤(V^{′})/(V)=8f^{r0}m(d+1)/(a+1)≤E,
```

since (a+1)/µ≤d+1≤2(a+1)/µ. If there are p>0 nonterminal levels then µ^{p−1}b<k by the last such level. Eventually b≥µ, so µ^{p}≤k and E^{p}≤k^{2/e′}≤Z. The same bounds hold for p=0. In particular

```text
2^{M+4z}≤V ≤2v, p=O(z), q≥W_{3}≥2^{T/2+b}.
```

The last inequality follows from M=10k, T=M+O(z) and b=o(k).

We verify the step to the stated successor. Uniformly in a nonterminal level, b/(2µ) ≤ d ≤ k and log_{2}β^{′}=O(z). Hence d/n_{c} and d/(1+log_{2}T ) tend to infinity. In particular

```text
(6C_{x}+60)d≤w≤(6C_{x}+61)d, m2^{d}≤B^{′},
4·2^{2a}≤H^{′}·4β^{′}f_{2}^{r0}B^{′}≤8·2^{2a}.
```

For the lower bound the floor defining B^{′} loses at most a factor two. The key padded to md bits, payload and presence bit fit in U since a<µ(d+1)≤2µd and x^{r0} ≥(4D_{0}+2)µ. Use Lemma 3.51 on each list, padding to h^{′}B^{′}β^{′} positions. The two name lengths fit in 4d and 3T bits respectively, since 4β^{′}f_{2}^{r0}B^{′}≤2^{2d} and 4h^{′}B^{′}≤8·2^{2a}. The hypotheses on name costs follow from U≥d and β^{′}≥T . The exact sums and their weights cost O(V ) since m is fixed, U=O(a) and h^{′}B^{′}β^{′}≤2·2^{2a}.

First handle the second row of Lemma 3.51. It gives qm lists of length 4h^{′}B^{′} with payload length β^{′}U. Round up the length to a power of two, say 2^{a′′}. Then a^{′′}≤2T and qm2^{a′′}β^{′}U =O(V ). Since q≥S, the padding condition S2^{⌈a′′/2⌉}β^{′}U=O(V ) follows as well. Use Lemma 3.49 with l=L_{0}+2, w_{0}=n_{c}T^{6}U and A a sufficiently large fixed multiple of V . The bounds xv_{0}≤A≤2^{M+7z} hold eventually and log_{2}(β^{′}U) =O(z). This takes 3(L_{0}+2) steps, with size, charge and face bits O(V(1+z)^{4}).

Next handle the first row by r_{0} uses of Lemma 3.48. After i of them, 0≤i≤r_{0}, the counts, lengths, name lengths and payload lengths are

```text
q_{i}=qmf^{i}f_{2}^{r0−i}H^{′}, N_{i}=4B^{′}β^{′}f_{2}^{i}, τ_{i}=4d+iC_{x}, u_{i}=x^{r0−i}w.
```

In particular the ceiling for the next count is exact. For i<r_{0}, q_{i}≥S and N_{i}≤2^{2d}, while N_{i}≥T since d/(1+log_{2}T ) tends to infinity. The width u_{i}/x is divisible by n_{c}, at least 48n_{c} and at least C_{x}(τ_{i}+1) by the bounds on w. Also log_{2}u_{i}=O(z) and

```text
v_{0}≤V ≤q_{i}N_{i}(u_{i}/x)≤O(V)≤2^{M+8z}
```

for large z. Indeed q_{i}N_{i} lies between 4 and 8 times qmf^{i}2^{2a} and mw≥a+1. This verifies all the hypotheses and bounds the additional charge, size and face bits by O(V(1+z)^{3}).

<!-- Source PDF page 76 -->

At i=r_{0}, q_{i}=q^{′} and N_{i}≤2^{2d}. Pad the pair lists to 2^{2d} and use Lemma 3.50(i) with 2d index bits before the leading bit. The combined length is at most

```text
4d+r_{0}C_{x}+1+w+2(2d+1)≤D_{0}d.
```

The new weights and guesses cost O(V^{′}) per site. This gives precisely the successor consistency problem. Both rows were tested on the original sorting guesses, and the signed change is inside those sums, as licensed by

Lemma 3.25.

For a≤b evaluate consistency directly by sorting each list by key and checking adjacent equal keys. By

Lemma 3.22 the size is O(V (b+1)^{2}), with unique assignments. This adds no charge. The number of steps before termination is at most p(3(L_{0}+2)+3r_{0}) =O((1+z)^{2}) ≤λ. Pad with idle steps. Adding the preceding bounds gives O(v(1+z)^{5}) for charge and face bits, and the same bound plus O(v(b+1)^{2}) for size. These imply the stated estimates.

Lemma 3.53 (The three remaining tests). In addition to the consistency lists of Lemma 3.52, take two global pair tests, with names of at most 2T bits and with J_{i} positions per site and u_{i} payload bits, i=1,2. Assume

```text
J_{i}u_{i}≤v, (3T)^{C∗}≤u_{i}, 2^{3T/4+C∗}u_{i}≤v, log_{2}u_{i}=O(z).
```

The product of all the tests times a face identity admits a replacement of length k_{2}=6L_{0}+λ with charge and bits per face per site both O(vZ^{3}). Thus for some constant K^{′} it works at (h,i^{′},k_{2},c) if i^{′}≥1, H_{i}′_{−1}=···= H_{i}′_{+k2−1}=h and c+RK^{′}vZ^{3}+s≤h, with output width at most i^{′}+k_{2} and norm at most 2^{RK′vZ3}. The uniform network has size and advice slots per site bounded respectively by

```text
O^{(}vZ^{3}(b+1)^{2)}, O^{(}v(1/u_{1}+1/u_{2})(3T)^{11)}.
```

For each fresh index in [i^{′},i^{′}+k_{2}) only one common table of arity 8n_{c}+8 with exponents of absolute value at most D is needed. Padding to more face bits by equality costs linear size in the padding and requires no advice.

Proof. Fix one global test and write u=u_{i}. Put P =2^{η}, η=⌈log_{2}(v/u)⌉. We have 3T/4≤η≤T , since v≤2^{T} . Apply Lemma 3.46(ii) after padding to P slots per site. This gives three local lists of length 4P . The cost is O(v) including guesses, since u≥(3T )^{C∗}, and the advice cost is O((v/u)(T+1)^{6}). Pad the payloads by zeros to

```text
u^{′}=x^{L0}w_{0}, w_{0}=n_{c}⌈u/(x^{L0}n_{c})⌉.
```

Since x^{L0}≤xT^{log2x} and n_{c}≤T , w_{0}≥T^{6} and u^{′}≤2u eventually. Here 3·4Pu^{′}≤48v and S2^{⌈(η+2)/2⌉}≤P eventually because η/2 ≥3T/8 and S =2^{⌈T/3⌉+j}. Thus Lemma 3.49 applies with l =L_{0} and A =48v. This gives 3L_{0} steps at cost and charge O(v(1+z)^{4}) and with O(vL_{0}) bits on each face per site. Apply this successively for the two global tests and then use Lemma 3.52, on separate face coordinates in each case. The rule for adding charges proves the claimed replacement. All the networks compose by identifying the output bits of the earlier computations with the corresponding inputs and summing over the indicated auxiliary bits. The lengths, maps, comparison wiring, table reads and translation offsets are fixed before the input arrays are supplied. Only the global short-data circuits used advice. The same table from Lemma 3.33 serves every shortening step, at its prescribed variables. The assertions now follow by adding the bounds.

Lemma 3.54 (Assembling the translated line). Use Proposition 3.44 on the family in Lemma 3.40. Put q_{j}=j_{∗}+1+jk_{2} and F_{bits}= (B−1)πW/2. For each j<B, suppose the product of the three tests at their independent arguments, times the identity on a face with at most F_{bits} bits per site, admits a replacement at

```text
(h,q_{j},k_{2},c_{2}+2^{M+5z}|G|).
```

Assume the resulting function, denoted by A_{j}, has width at most q_{j}+k_{2}, norm at most 2^{mf|G|}, and a Laurent network of size S_{f} with α_{f} advice slots. Assume its Laurent tables throughout the family consist of at most one per variable in [j_{∗}+1,r), of arity at most 8n_{c}+8 with n_{c}=2^{73z}, and exponents of magnitude at most D.

Then M_{j} admits a replacement at (h,q_{j},k_{2},c_{2}) by F_{j} of width at most q_{j} +k_{2} and norm at most 2^{(2M+5z+mf)|G|}. The whole line on u = ι(d,x,y) has one translated network for all programs with size and advice, respectively, at most

```text
O^{(}B(2^{M+4z}+S_{f})+2^{M+54z)}+o(2^{M+167z}),
Bα_{f}+o(d_{0}W).
```

<!-- Source PDF page 77 -->

Its common Laurent collection can be taken to have at most r2^{2L2+1+8nc+8} entries. The line and all these networks can be fixed before choosing U_{0}, provided the assumed test replacements are fixed at that time.

Proof. Partition the untouched face bits at each site into the bits of the test replacement and the remaining ones, using fixed positions. Multiply A_{j} by the identity on the latter and call this extension Ã_{j}. This costs at most F_{bits} equality factors. With a^{′},b^{′} the whole faces, choose

```text
F_{j}(z^{′},a^{′},b^{′})=∑R_{j}(z^{′},ξ)Ã_{j}^{(}(ℓ_{1},ℓ_{2},ℓ_{3})(z^{′},ξ),a^{′},b^{′)}.
ξ
```

The weights have width at most j_{∗}<q_{j}. The extension and the substitution with summed controls are valid by Lemma 3.25, using the sum of norms from Proposition 3.44. This proves the replacement, width and norm assertions.

We detail the input wiring since the arguments of the tests need not be available at the sites of the original inputs. Allocate one joint set of slots for γ and all ω_{0},...,ω_{B} in Lemma 3.20. These are summed slots. Use the translated graph in Lemma 3.28 with the choice component of γ and the actual input u. Include its validity test and both boundaries. In particular the additional words are compared with their input positions, unused internal words are forced to zero and the two stored halves are compared with the corresponding blocks of ω_{0},ω_{B} or with the overflow words. To carry source names and cell destinations, transport the activity bit, source address and destination label with the payload in Lemma 3.27. The assignment is independent of the payload length. The extra bits preserve the bound O(2^{M+54z}) since 2T+10z+1=O(W ). For the regular source fields of cell j take the name and activity at its own regular location and the two payload halves from block j of ω_{j},ω_{j+1}. For the other sources read payloads from γ. Include an overflow word only for its indicated cell, and use each internal word at both endpoint positions with their respective flags and names. These rules are implemented by copying the designated bits and comparing destination indices. None chooses a slot by looking at a payload. This is the control map of Lemma 3.24 applied to the input fields of Proposition 3.44. The remaining state blocks at these same two times supply a^{′},b^{′} in a fixed order.

Impose the graph by summing its output and internal bits with all its indicator factors. Conditioned on the proposed outputs, the entire graph sum is the indicator of precisely the required values and boundary conditions. Thus it can be multiplied by the subsequent computations even if a graph indicator was realized by a signed sum. For each cell take fresh slots for ξ, the weight network and the network for Ã_{j}. Use the indicated slots of ξ and the local fields as wires of all test arguments. A literal constant in an argument can use one of two shared bits fixed by unary tests. This is also how the constant records in the consistency lists are fed to the network. A wire read at an offset uses this same substitution at the translated site. No extra table index depends on a dynamic input. Summing the private slots now gives precisely F_{j} for every assignment to the common slots. Summing the latter gives the entire line, with the identical shared state on the two sides of each junction.

For the size count there are, per site,

```text
κ_{0}+(d_{0}+d_{1}+d_{2})W+(B+1)BπW/2=O(2^{M+20z})
```

joint slots. The extra source copying, destination comparisons and spare face equalities cost O(B((π+ 4d_{0})(W+T ) +F_{bits}))=O(2^{M+20z}). Table controls and port names are graph outputs already accounted for in Lemma 3.28. Each cell adds at most O(2^{M+4z}+S_{f} ) slots and factors apart from these items. The controls, boundaries and input permutation have the separate size and advice bounds of Lemma 3.28. All uses of site addresses can share T =o(d_{0}W ) advice slots. The remaining advice is the concatenation of the test advice over the B cells. These sums give the claimed bounds. Finally, the monomial tables from Lemma 3.43 have arity 2L_{2}+1, one per variable below j_{∗}+1. The assumed test tables use the disjoint remaining indices. Pad their argument sets by ignored bits to the sum of the arity bounds. This proves the entry count. Only graph advice needs to depend on the program.

## 3.15 One choice of the parameters

We now impose the bounds for the expansions and the tests on a single sequence of integers. The order of choosing constants is important. In particular the growth exponent needed for the consistency tests must be fixed before choosing the local cycle simulation. All logarithms in this calculation are to base two.

<!-- Source PDF page 78 -->

Lemma 3.55 (Simultaneous bounds for the three tests). Take the constants a,e_{0},K,n_{0} of the marked expansion. Write

```text
θ=1022a(24·466a+486)+1021(24·466a+486)+1, e^{′}=2θ+8.
```

Choose the constants of Lemma 3.53 for this e^{′} and take C_{∗} in Lemma 3.26 at least as large as its required exponent. Enlarge n_{0} to cover the cycle simulation too. Use exactly Lemma 3.26, with

```text
k=2^{t}, Z=λ=2^{z}, k_{t}=b=2^{74z}, v_{0}=2^{M}, v=2^{M+5z}, L_{0}=1+⌊log_{2}T⌋.
```

For all sufficiently large z the three lists of Proposition 3.44 satisfy the hypotheses of Lemma 3.53 at each of the B intervals of length k_{2} starting at j_{∗}+1+jk_{2} for 0≤j<B. Their combined replacements fit, per cell, into (B−1)πW/2 face bits at each site. The sum of the logarithmic norm costs of the auxiliary weights and the replacements is at most m_{2} over all sites of one cell. The translated line fits in 2^{M+167z} templates and auxiliary slots, d_{0}W−T advice slots and 2^{b} Laurent table entries.

Proof. The definitions give I_{2}=24A_{1}+486z, t=θz and T=10k+O(z). Hence L_{0}=t+4 eventually. These identities hold for every fixed C_{∗} chosen after e^{′}. We may increase C_{∗} once to cover all fixed lower bounds and then hold it fixed. Increasing the onset n_{0} preserves the earlier conclusions. All asymptotic comparisons below concern this one choice.

Cycle and truncation. Write C=2^{23z},C^{′}=2^{24z},n_{c}=2^{73z}, with β and the simulation constants now fixed. For any fixed x,

```text
32(x+2)(C+β)/C^{′}−→0, n_{0}(C+C^{′})^{3}/n_{c}≤8n_{0}2^{−z}.
```

This includes the largest requested local dimension x+1. The inequality n_{c}≤T follows from θ>74 and (C+C^{′}+β)n_{c}≤D since 2L_{2}>98z. We have ∆=v_{0}|G| and h/(Cv_{0}|G|) =2^{−z}+1/(Cv_{0}|G|). Thus for every fixed simulation constant C_{f} we have eventually

```text
256C_{f}h≤Cv_{0}|G|, 512C_{f}^{2}≤C, 256C_{f}^{2}(x+2)(C+β)≤C^{′}.
```

The common cap is h throughout these intervals, including the predecessor of the first fresh variable. Its index is j_{∗}. It is restored there after the last second-expansion variable j_{∗}−1, with the separate truncation step reserved for that decrease. The first two caps satisfy h≤H^{(1)}≤H^{(2)} by Lemma 3.26. Also c_{1}≤2^{M+T+G0+13z} since B+2≤2^{10z+1} and g+m_{1}≤2m_{1}. Thus the context for the first pass can include up to 2^{M+T+G0+14z} additional weight cost within the allowance 2^{M+T+G0+15z}. For the initial expansion ⌊h/D⌋+1≤2^{M+T+23z} is within that same allowance.

Pair lists. Write U_{1}=W , U_{2}=n_{R}+|X| for their payload lengths, and J_{1}^{′},J_{2}^{′} for their numbers of records per site. For the first,

```text
J_{1}^{′}U_{1}=(P_{∗}w_{1}+π+4d_{0})W=2^{M(}2(A_{1}+2)2^{z}+1+4·2^{−z)}≤v.
```

For the second, J_{2}^{′}U_{2} ≤2^{M+4z} by Lemma 3.42. Both log_{2}U_{j} are O(z) and U_{j} ≥2^{L}, since U_{2} ≤2^{Λ} with Λ=O(z) in that lemma, and n_{R} ≥2^{T2} and T_{2} >L. In particular (3T )^{C∗} ≤2^{L} since log_{2}(3T ) ≤2t and L=(1040+2C_{∗})t+1. Also

```text
3T/4+C_{∗}+log_{2}U_{j}=3M/4+O(z)<M+5z.
```

Every fixed multiple of v_{0} is at most v eventually, and every fixed multiple of v is at most 2^{T} , since T−M−5z= G_{0}+A_{1}+L−4z. These comparisons apply to both lists with the same v.

Consistency lists. The identities and inequalities

```text
2≤k≤T, k^{2}=2^{2θz}≤Z^{e′}, W_{3}=2^{M+4z−t−2k}, W_{3}2^{2k}(k+1)=2^{M+4z}(1+2^{−t})≤v
```

hold for all large z. For any fixed C_{3}, the polynomial (L_{0}+1)^{C3} is at most λ, and C_{3}(n_{c}+ (L_{0}+1)^{2}) ≤k_{t} since n_{c}/k_{t}=2^{−z}. Moreover

```text
log_{2}W_{3}−T/2−k_{t}=3k+O(z)−2^{74z}−→+∞.
```

In particular 2^{T/2+2k+kt}T^{C3}≤v, because its logarithm is 7k+o(k), whereas log_{2}v≥10k. Finally Z^{2}λv= 2^{M+8z}≤2^{T} . These estimates allow all constants dependent on e^{′} to be fixed before z tends to infinity.

<!-- Source PDF page 79 -->

Accumulated costs. The number of steps is 3L_{0}+3L_{0}+λ=k_{2}. The combined face cost per site is O(vZ^{3}), as is the logarithmic norm cost per site. In particular

```text
O(vZ^{3})=O(2^{M+8z})=o((B−1)πW/2).
```

Adding the auxiliary weight cost at most 2^{M+5z} per site and multiplying by 2^{T} gives o(m_{2}). This pays the context required by the tests, since c_{2}+m_{2}+s≤h for large z by c_{2}+s=O(2^{M+T+21z}) and h>2^{M+T+22z}. Thus the norm bounds also hold after contraction with the weights.

The test circuit cost per cell per site is O(vZ^{3}(k_{t}+1)^{2}) =O(2^{M+156z}). Its advice cost over all cells is bounded by

```text
O^{(}Bv(3T)^{11}(U_{1}^{−1}+U_{2}^{−1})^{)}=O(2^{M+15z+11t−L})=o(d_{0}W).
```

Use Lemma 3.54. The test circuits take O(2^{M+166z}) templates and auxiliary slots including the factor B. The cost O(B2^{M+4z}+2^{M+54z}) and the remaining o(2^{M+167z}) cost still leave a total below 2^{M+167z}. The additional advice is o(d_{0}W ) and T=o(d_{0}W ). Finally the binary logarithm of the number of table entries is at most O(log_{2}(r+1)+2L_{2}+n_{c}+1)=o(b), since r=O(2^{11z}) and n_{c}=2^{73z}. This proves all the bounds simultaneously.

Proposition 3.56 (Finite network construction). Suppose both assertions of Definition 3.14 hold. Then there are parameters and a family of programs as in Definition 3.23 and Lemma 3.24 with the following simultaneous properties. Put

```text
i=1+k_{0}, j_{∗}=i+Bk_{1}, r=j_{∗}+1+Bk_{2}, H_{0}=H_{j∗}=H_{r−1}=h=h_{0}2^{T}+1.
```

Use nonnegative integer parameters, D>0, and the common truncations of Definition 3.16. Require |Ω|,|Γ|≤2^{g} and set c_{1}= (B+2)(g+m_{1}), c_{2}= (B+2)(g+m_{2}), with h/D≤m_{2}≤m_{1} and c_{2}+s≤h.

(i) For every pure network U_{0} of size at most Y there is a program P such that for every array L(u) of width

at most one with ∑_{u}‖L(u)‖_{D}≤2^{⌊h/D⌋+1},

```text
[∑ ] [∑ ]
L(u)U_{0}(u) ≃_{2k02}−s L(u)V_{P}(u) .
^{u} 1^{u} i
```

(ii) In the line for V_{P} , the old cells E_{j}^{∘} have width at most i and norm at most 2^{m1}. There are intermediate cells

M_{j} of width at most i+(j+1)k_{1} and norm at most 2^{m2} with replacements E_{j}^{∘}→M_{j} at (h,i+jk_{1},k_{1},c_{1}).

(iii) There are final cells F_{j} of width at most j_{∗}+1+ (j+1)k_{2} and norm at most 2^{m2} with replacements

M_{j} →F_{j} at (h,j_{∗}+1+jk_{2},k_{2},c_{2}). For u=ι(d,x,y) the family F_{P} (u) =ℒ_{P,d}(F )_{xy} satisfies all the representation and size hypotheses of Lemma 3.22 with this Y and the d_{0}W free input slots. The families of cells and programs are fixed before selecting U_{0} in (i).

(iv) The final two numerical requirements are

```text
64r2^{n}≤2^{s}, 4r(2Dh+1)^{r}|Γ|(h+r+n+9)<2^{∆}.
```

Proof. Choose the constants from the two dyadic simulations as in Theorem 3.39 and Lemma 3.40. With a fixed, choose e^{′} and then the test constants in the order of Lemma 3.55. Use one z past all the resulting thresholds. In each marked expansion apply the strengthened count bounds of Lemma 3.26 to the indicated polynomial majorants. Replacing an upper bound on the number of indicators by the actual number can only reduce the left sides of the three count inequalities.

Take the common table, program family and storage rule of Lemma 3.40. This supplies (i), including the same program for every allowed context, and the old cells with their norm and width bounds. Fix a cell 0≤j<B. The replacement of Proposition 3.44 starts at i+jk_{1} and includes the identity on the untouched blocks of the state. This gives (ii). The resulting scalar part has the form

```text
∑ ∏3
M_{j}^{∘}(z^{′})= R_{j}(z^{′},ξ) F_{ν}(ℓ_{ν}(z^{′},ξ)),
ξ ν=1
```

<!-- Source PDF page 80 -->

where z^{′} denotes the cell control. Here F_{1},F_{2} are the two pair tests, and F_{3} is the product of the consistency tests. The weight bound, including the auxiliary summation, is 2^{p0} with p_{0}=2^{M+T+5z}.

For (iii) put i^{′}=j_{∗}+1+jk_{2}. All three tests together admit the replacement of Lemma 3.53 starting at i^{′} with context cost c_{2}+p_{0} by Lemma 3.55. Their total face fits inside the (B−1)πW/2 bits per site of the untouched blocks. Use a fixed ordering of these bits and keep equality on the unused ones. Since i+ (j+1)k_{1}≤j_{∗}<i^{′}, the weights have sufficiently small width for Lemma 3.25. It gives a replacement at (h,i^{′},k_{2},c_{2}) after summing over ξ. The result has width at most i^{′}+k_{2} and norm at most 2^{m2} by the same bounds. The line with all these cells has the representation of Lemma 3.54, with costs verified in Lemma 3.55. Apply the diagonal bounds of Lemma 3.26. All the constructions through this point can be made for the whole family of programs, with program dependence in the final network confined to its advice array. No step selects a particular U_{0} or a particular diagonal input. Finally Lemma 3.26 gives the state and context bounds and both inequalities in (iv).
