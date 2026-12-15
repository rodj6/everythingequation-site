<!-- Source PDF page 63 -->

## 3.12 The first expansion and the common program table

Lemma 3.40 (First expansion). Assume Definition 3.14. Fix a,e_{0},K,n_{0} as in Theorem 3.39, independently of C_{∗} and z. We may subsequently increase n_{0}. For any fixed C_{∗}≥1 and all sufficiently large z use Lemma 3.26. Write N_{1},N_{2} for the two simulation lengths and set

```text
α=KN_{1}, D_{1}=2^{25(A2+I2)}, Y_{2}=2^{A1+G0+L}(1+z)^{60}.
```

There is a single table E with w_{1} ports of W bits and O((A_{1}+2)2^{A1+1+G0}(1+z)) control bits, in particular at most 2^{2A1+G0+z} controls. It has E(0)=1, width at most i and norm as in Lemma 3.28. It has a Laurent network of size at most Y_{2} with arbitrary wiring, using at most 2e_{0}I_{1} distinct Laurent tables of arity α, width at most i and exponent bound D_{1}.

There is a family of programs with P_{∗} copies of E per site per cell, having the destination, storage and common translation network conclusions of Lemma 3.28. The line of Lemma 3.24 uses old cells E_{j}^{∘} of width at most i and norm at most 2^{m1}. For every pure network U_{0} of size at most Y =2^{M+G0} on the inputs of

Definition 3.23 one of the programs P satisfies, simultaneously for every array L(u) of width at most one with

```text
∑_{u}‖L(u)‖_{D}≤2^{⌊h/D⌋+1},_{[][]}
∑L(u)U_{0}(u) ≃_{2k02}−s ∑L(u)V_{P}(u) .
^{u} 1^{u} i
```

Proof. Use the first simulation triple. Apply Theorem 3.39 with no old tables, q=0, Q=1, i_{0}=1, I=I_{1}, y = Y , ℓ = L, T^{′} = T −L, σ = Σ = σ_{1}, c = ⌊h/D⌋+1 and H = H^{(1)}. The number of input slots is W (Bπ+d_{0}) =2^{M} (B+2^{−z}) ≤Y . Grouping these inputs by residual site gives precisely the input words of

Definition 3.23, including the address in the slot label. The number parameter of the expansion is

```text
n_{1}=9Y2^{T−L}=9·2^{2M+2G0+A1+z}.
```

We have 3≤2^{I1}, 9Y2^{A1}≤2^{T−L} and 2^{A1}σ_{1}≤n_{1}. The simulation, divisibility and exponent hypotheses hold by Lemma 3.26. The cap at zero is h≤H^{(1)}, those from 1 through k_{0} are H^{(1)}, and c≤2^{M+T+G0+15z}. The strengthened count inequalities of that lemma with P_{1}=9 apply since 2^{A1}n_{1}=9·2^{M+T+A1+G0−L}.

The scalar replacement now has length k_{0} and zero correction. Here global and local counts coincide. The valid strings therefore satisfy the active cost and used name hypotheses of Lemma 3.29, with N =n_{1} in Lemma 3.28. The dictionary and graph hypotheses hold on every string. The operation list has at most 6561+A_{1} types of arity at most a, with d=s_{0} in Lemma 3.29. Their new Laurent tables have arity at most α and there are at most 2k_{0} of them. Pad with ignored arguments to arity α. Thus Lemma 3.29 supplies the same E for all U_{0}. Its network size is bounded by

```text
(A_{1}+2)2^{A1+1+G0}K2^{L}(1+L)^{3}O((1+z)^{50})≤Y_{2}
```

for sufficiently large z, since L,A_{1}=O(1+z) with the constants fixed. Only the same Laurent tables occur.

<!-- Source PDF page 64 -->

Apply Lemma 3.28 to the resulting lists. It organizes the summands exactly into programs with the asserted common translation network, injections and cell estimates. The names of Lemma 3.24 fit since Bπ+2d_{1}+d_{0}=2^{p}(B+3·2^{−z}) ≤2^{T} . Take the family obtained from all the input networks, with the common table fixed before selecting a member. For each U_{0} the resulting program realizes exactly the retained sum of

Theorem 3.39, independently of the context. Applying the replacement to a one-entry matrix context gives the displayed claim, with the control index running over the inputs u.

## 3.13 The second expansion of a cell

Use Lemmas 3.26 and 3.40 with their fixed constants and take z sufficiently large. Throughout this subsection ϵ_{z} denotes a quantity of order O(log(z+1)), allowed to change at each occurrence. We use the same table E throughout the set of programs. Write h_{E} for the number of bits of one argument, including its ports. Thus

```text
w_{1}W≤h_{E}≤w_{1}W+2^{2A1+G0+z}, log_{2}h_{E}=A_{1}+L+O(log(z+1)).
```

Group the copies at a site using the following dimensions, with A=A_{2}, I^{′}=I_{2} and D_{∗}=2A_{1}+2L+I^{′}.

```text
T_{2}=A_{1}+I^{′}+A+L+z, w_{0}=M−D_{∗}−A−L_{2},
W_{0}=2^{w0}, W_{1}=2^{w0−A−I′},
n_{2}=(α+3)^{2}Y_{2}2^{T2}, n_{R}=2^{A}n_{2},
S_{0}=2^{D∗+2z}, S_{1}=2^{A+I′}S_{0},
σ_{loc}=2^{D∗+G0+z}, Λ=T_{2}+L_{2}+A_{1}+L+A+I^{′}+2z.
```

Indeed P_{∗}=W_{0}2^{T2+L2}. A group of 2^{T2+L2} copies has input bit set X=𝔽^{T}_{2}^{2+L2}×[h_{E}]. Its value on x= (x_{v})_{v} is f(x) =∏_{v}E(x_{v}). Its network consists of the same local evaluation at every v with all offsets zero. The total of Q=|G|W_{0} groups in a cell will share one set of count bounds, even though a different calculation is needed for groups with many marked ones.

Lemma 3.41 (Two descriptions of one group). Fix 0≤j <B and put i_{j} =i+jk_{1}, m=i_{j}+e_{0}I^{′} and c^{′}=c_{1}+P_{∗}w_{1}W|G|. We have

```text
c^{′}≤2^{M+T+G0+14z}, m+1≤j_{∗}, H_{m}=H^{(2)},
log_{2}n_{2}=D_{∗}+I^{′}+A−z+ϵ_{z}, log_{2}|X|=D_{∗}+A+L_{2}+z+ϵ_{z}.
```

In particular Qn_{R} fits the allowance u_{2} in Lemma 3.26 with a suitable fixed polynomial, since log_{2}(Qn_{R}) = M+T+A+I^{′}−L_{2}−z+ϵ_{z}. For the product of Q copies of f on independent arguments there is a scalar replacement with zero correction at (h,i_{j},e_{0}I^{′},c^{′}) by

```text
∑ ∏Q
V(η_{ν},x_{ν}).
globalcounts≤σ2 ν=1
```

Here η_{ν} comprises at most n_{R} bits. The counts are totals of marked ones over all groups for each of the 2e_{0}I^{′} marks in Theorem 3.39. There is one further table E_{j}^{′} on h^{′} bits with E_{j}^{′}(0)=1, width at most m and ‖E_{j}^{′}‖_{D1}≤2^{m′} entrywise. One can take

```text
_{h}′_{≤2}A+L2+O(log(z+1))_{,m}′_{≤2}A+L2+2I^{′}+O(log(z+1))_{.}
```

For δ=1 and any η, and for δ=0 whenever each mark in η occurs at most σ_{loc} times among the ones, there is a formula

```text
V(η,x)=∑ℬ_{δ}(η,x,y)∏E_{j}^{′}(y_{l}), y∈({0,1}^{h′})^{Sδ}.
y l<Sδ
```

The two indicators ℬ_{δ} have pure networks with arbitrary wiring. Their sizes are bounded by

```text
(_{′} )
(1+z)^{O(1)} (n_{2}+S_{δ})2^{10(A+I)}+|X|+S_{δ}h^{′} .
```

All these descriptions can be fixed independently of the program.

<!-- Source PDF page 65 -->

Proof. The shared counts. Apply Theorem 3.39 with arity α=KN_{1} from Lemma 3.40, network bound Y_{2}, residual dimension T_{2}, address length L_{2}, parameter I^{′}, exponent bound D_{1}, local cutoff σ_{loc} and global cutoff σ_{2}. The E network has the required arity, exponent bound and width ≤i≤i_{j}. We have Y_{2}≥h_{E}≥1 by its formula, and α+3≤2^{I′} since log_{2}α=12A_{1}+10z+log_{2}K. The second simulation triple meets the onset, divisibility and exponent requirements by Lemma 3.26. As I^{′}=G_{0}+24A_{1}+22z,

```text
log_{2}((α+3)^{2}Y_{2})=A_{1}+I^{′}+L−2z+ϵ_{z}, log_{2}n_{2}=D_{∗}+I^{′}+A−z+ϵ_{z}.
```

Also log_{2}|X| = T_{2}+L_{2}+log_{2}h_{E}, giving the other displayed estimate. Hence (α+3)^{2}Y_{2}2^{A} ≤ 2^{T2}, and n_{2}/(2^{A}σ_{loc}) =2^{I′−G0−2z+ϵz}≥1. The number bound Qn_{R} has logarithm M+T+A+I^{′}−L_{2}−z+ϵ_{z}, so fits row two of Lemma 3.26 with a fixed polynomial P_{2} large enough. In detail, the factor in addition to this power of two arises only from (1+z)^{60} and (K+3/N_{1})^{2}. Also P_{∗}w_{1}W=2(A_{1}+2)2^{M+z}, and

```text
_{c}′_{≤2}M+T+G0+14z
```

by the definition of c_{1} and B. We have i_{j} ≥1 and m+1≤j_{∗}. The cap preceding i_{j} is at most H^{(2)} and all caps from i_{j} through m equal H^{(2)}. Thus the count and context inequalities of Theorem 3.39 apply with H=H^{(2)}. This gives the claimed replacement and a fixed collection of word computations for the summand V . The aggregate cutoff is used here, before the separate descriptions of its factors.

A table with large operation codes. Use J=A+1, γ^{′}=2^{I′} and word size 2^{L2}. Give each operation α+a+1 word positions, and use codes of 4α+z bits. There are enough nonzero codes since

```text
6561+2e_{0}I_{1}·4·4^{α}+A<2^{4α+z}
```

for large z, by taking logarithms. Here 6561=3^{8} counts the ternary sign tables. Each old Laurent table contributes at most 4^{α+1} choices of unary argument changes, including the enable bit. The remaining A slots suffice for the new operations in Theorem 3.39. Define E_{j}^{′} using 2^{J−b} groups of each level 0≤b≤J, each with 2^{b} ports and γ^{′}2^{b} slots. Within such a group the control gives each port a J-bit name, each slot a code, and each position a J-bit name and an L_{2}-bit shift. Sum over one word per position, enforcing equality at equal names within the group and zero at name zero, including the port words in these tests. Each slot contributes the coded operation on the indicated shifts, or one at unused codes, including zero. Multiply these contributions before summing. At zero input the only assignment has all positions zero. With b_{0}=K2^{L2}(1+L_{2})^{3}, Theorem 3.39 bounds each operation norm at D_{1} by 2^{2b0} and its width by m. Thus one may take

```text
h^{′}=(J+1)2^{J(}2^{L2}+J+γ^{′}(4α+z+(α+a+1)(J+L_{2}))^{)},
m^{′}=(J+1)2^{J}γ^{′(}(α+a+1)2^{L2}+2b_{0}^{)}.
```

Here the first term in the norm exponent per slot counts all summed bits, even before imposing equality. Since α≤2^{I′} and L_{2}>2I^{′}, these give the displayed bounds. No circuit for evaluating an arbitrary operation code will be needed.

Fitting the computations. For each computation, let b_{s},b_{f},b_{o} be its numbers of supplied words, free words and present operations. Choose the least b≥0 with b_{s}≤2^{b} and b_{f}+b_{o}≤γ^{′}2^{b}. It is at most J by the separate bounds 2^{A} on the word and operation lists. Each such computation needs one group. The total of 2^{b} over all computations is at most

```text
2∑(1+b_{s}+(b_{f}+b_{o})/γ^{′}).
```

Under the local cutoffs there are at most an_{2}/2^{I′} computations and that many used internal word names, with two ports per used name. The input supplies H_{X}=2^{T2}h_{E} words. The free words and operations number at most An_{2} in total. Thus the displayed cost is at most 2((A+3a)n_{2}/2^{I′}+H_{X}), whose logarithm is at most D_{∗}+A+z+ϵ_{z} by the estimates for n_{2},h_{E}. For arbitrary choices, each computation has 2^{b}≤2^{J}, so the cost is at most 2^{J}an_{2}/2^{I′}. The available cost at each level in S_{δ} tables is S_{δ}2^{J}. This suffices in the first case with δ=0 by the extra z in the exponent, and in the second case with δ=1 since log_{2}S_{1}−log_{2}n_{2}=3z+ϵ_{z}. Assign groups in fixed order within each level.

Use distinct nonzero names for local supplied and free words, for example their original indices plus one. Each supplied word uses one port, each free word one position in a slot of code zero, including unreferenced free words. The present operations occupy their own slots. Write the names and shifts of their arguments, using

<!-- Source PDF page 66 -->

name zero for constant zero and unused positions. Use zero controls elsewhere. Thus the assignment summed inside each group is unique for any choice of the free words, given its port values, with all vacant ports fixed to zero. The indicator ℬ_{δ} requires the resulting controls in y, zeros at vacant ports, the designated external words at input ports, and equality of the two ports of each used internal name. These requirements sum a used internal word exactly once in y. A name not used contributes one by its prescribed zero in Theorem 3.39. This proves the identity even for a computation with no present operations. Define ℬ_{0}=0 on choices violating the local bound.

Cost of the indicator. Indices within one calculation have O(1+z) bits. Indeed n_{R}, |X| and S_{1}h^{′} are all at most 2^{O(1+z)}. For each of the at most 2^{A+1} specifications per computation use its signed graph from

Theorem 3.39, summing over the at most A output bits and internal bits. Decode by comparing the code with every possible short code and selecting the required fields. A decoded operation has a code of length 4α+z and at most α+a+1 argument records, each of length O(1+z). Consequently the decoded length for any specification is at most 2^{I′}(1+z)^{O(1)} and its decoding and graph cost at most 2^{A+I′}(1+z)^{O(1)}. The dictionary entries are fixed bits. In particular there is no enumeration of all 2^{4α+z} operation codes. Conditioned on the short codes, every further use is a deterministic gate relation. After summation the product of the graph indicators leaves only the prescribed codes with coefficient one, even if other codes cancel by signs.

For clarity, all the remaining control work can use padded records of length 2^{A+2I′}(1+z)^{O(1)} per computation or group. Count the three lists by binary addition and select the first admissible level. Form the port and slot lists by counting earlier active records in each fixed list, then testing the computed position against each destination. For every argument one may scan the whole local word list for the corresponding name. These scans cost at most 2^{4A+3I′}(1+z)^{O(1)} gates per computation. Indeed we have at most 2^{A+I′}(1+z)^{O(1)} word or slot locations, each carrying at most 2^{I′}(1+z)^{O(1)} bits, and one may compare every ordered pair and scan 2^{A} original words for it. To place the records, sort by level and initial index, count earlier records of each level by running sums, and sort the resulting addresses with one blank record per group. Read the assigned record next to its blank, or zero if absent, then restore group order by sorting the blanks first in address order. For choices on which the local bound is required, test it by adding all bits of each mark separately. The zero indicator on rejection allows arbitrary defaults when the list would overflow. There are O(n_{2}+S_{δ}2^{J}) records and the sorting count of Lemma 3.22 incurs only a polynomial in 1+z beyond their total bit length. Comparison with the proposed controls costs at most O(S_{δ}h^{′}) more.

Finally sort the port words and external inputs with their source indices, including the type of the source. Compare adjacent equal keys for equality of payloads, and check the vacancies separately. Input keys occur once at each end and internal keys twice by incidence. The bits to carry and compare cost (|X|+S_{δ}h^{′})(1+z)^{O(1)} including the switches. The sum of all costs fits the claimed bound. These circuits test the argument of the table and never compute the value of its large operation code.

Lemma 3.42 (Transferring exceptional groups). With the notation of Lemma 3.41 put

```text
J_{2}^{′}=W_{0}+W_{1}, u^{′}_{2}=n_{R}+|X|, U^{′}=W_{0}S_{0}+W_{1}S_{1}=2^{M−A−L2+2z+1}.
```

Then Λ=O(z), J_{2}^{′}u^{′}_{2}≤2^{M+4z}, 2^{T2}≤n_{R}≤u^{′}_{2}≤2^{Λ} and 2e_{0}I^{′}σ_{2}≤|G|W_{1}σ_{loc}. The new sum in Lemma 3.41 is exactly

```text
∑R^{ex}(x,θ)P_{2}(ℓ_{2}(x,θ))∏ ∏E_{j}^{′}(y_{g,l}).
θ g∈Gl<U^{′}
```

Here P_{2} is one pair test across G with J_{2}^{′} records per site, names of 2T bits and payloads of u^{′}_{2} bits. Each argument bit of the test and the tables is a constant or an input or summation bit at that site. The weight R^{ex} is an indicator. Its pure network size and the number of bits of θ per site are each at most 2^{M+3z}. It uses at most T address advice slots independent of the program.

Proof. First,

```text
log_{2}|X|=D_{∗}+A+L_{2}+z+ϵ_{z},
log_{2}n_{R}=D_{∗}+I^{′}+2A−z+ϵ_{z},
log_{2}(W_{0}|X|)=M+z+ϵ_{z}, log_{2}(W_{0}n_{R})=M−L_{2}+I^{′}+A−z+ϵ_{z}.
```

These equalities follow from Lemma 3.41. We have Λ=D_{∗}+2A+I^{′}+L_{2}+3z=O(z) by Lemma 3.26. Thus log_{2}|X| and log_{2}n_{R} are both at most Λ−1. The other size assertions about the pair test follow since W_{1}≤W_{0}, n_{R}≥2^{T2} and L_{2}=1021(A+I^{′}).

<!-- Source PDF page 67 -->

Call a group exceptional if at least one local count exceeds σ_{loc}. When the aggregate tests pass, there are at most 2e_{0}I^{′}σ_{2}/σ_{loc} exceptional groups. This fits |G|W_{1} reserved places since

```text
|G|W_{1}σ_{loc}=2^{z}σ_{2}, 2e_{0}I^{′}≤2^{z}.
```

Order the |G|W_{0} groups by site and then by local slot, and the |G|W_{1} places in the same way. Pair the exceptional groups in order with the initial segment of places of the same length. The record of an exceptional group is active on the first side, has name its zero-based rank among exceptions and has payload its choice string η padded by zeros to n_{R} bits, followed by its |X| input bits. Each used place has an active record on the second side with its own index as name and a proposed payload of the same format. Use inactive records elsewhere, fixing their names and side bits and setting unused receiving payloads to zero. At most 2T bits are needed per rank since W_{1}≤W_{0}<2^{T} . On failed global tests one may prescribe arbitrary deterministic flags and names.

To define the summation precisely, include in θ the actual choice bits of all groups, the receiving payloads, the activity, side and name fields, and S_{0} table arguments at every group and S_{1} at every place. Their concatenation in fixed order gives y_{g,l} at each site. Impose in R^{ex} the aggregate tests and all prescribed field rules. At a nonexceptional group test ℬ_{0} with its arguments. At an exceptional group require all its S_{0} arguments to vanish. At a used place test ℬ_{1} of Lemma 3.41 on the received choice and input and its S_{1} arguments. At an unused place require all these arguments to vanish. The record map ℓ_{2} just reads the stated fields and payloads. With the pair test in force the receiving payloads are uniquely specified. Each unused evaluation contributes E_{j}^{′}(0)=1. Summing the remaining arguments now gives the factor V for each group by the two formulas in Lemma 3.41. In particular there is no factorial from permutations of exceptional groups and no free choice at an unused place.

For the translation cost use T bits of advice giving the site address. Local counts for one group cost n_{R}(1+z)^{O(1)} gates, by binary addition in words of length O(1+log_{2}n_{R}) =O(1+z). Sum these short counts within a site and compute the successive ranks of exceptional flags within that site. Words of 2T+2 bits suffice since W_{0}n_{R}≤2^{T} . Obtain global counts and the number of exceptional groups at earlier sites by the following T rounds. In order from the lowest address coordinate up, add each current total to that at its translate by the corresponding coordinate vector, keeping the new total. Also add that neighboring old total to the running prefix when the site’s bit is one, starting the prefix at zero. After j^{′} rounds the total covers the sites differing in the lowest j^{′} coordinates and the prefix covers the strictly earlier ones among them. This follows by splitting the next set into its two ordered halves. Hence each site can test the global counts and compute its send ranks and receive flags by addition and comparison with fixed slot numbers. The extra cost is O((e_{0}I^{′}+1)(W_{0}+W_{1}+1)(T+1)^{2}) per site, which is o(2^{M} ) because w_{0}=M−D_{∗}−A−L_{2} and log_{2}T=t+O(1) with D_{∗}≥2L.

For a conditional use of either signed indicator circuit, force the internal bits to zero when disabled and set its factors to one. This uses bounded overhead per bit and factor, since a selected ternary sign is a function of four bits and can be encoded with a bounded number of two-input gates followed by a sign factor. Thus cancellation within an enabled indicator is preserved. Testing unused arguments and payloads bit by bit costs at most a constant times their lengths. Including the summation bits and the local counts, the cost besides the preceding prefix and addition bound is at most

```text
(_{′} )
(1+z)^{O(1)} (W_{0}n_{2}+U^{′})2^{10(A+I)}+W_{0}|X|+U^{′}h^{′} .
```

Indeed each S_{δ} term is summed over its corresponding slots and W_{1}≤W_{0}. We have log_{2}(W_{0}n_{2}) =M−L_{2}+ I^{′}−z+ϵ_{z}, log_{2}U^{′}=M−A−L_{2}+2z+1, and log_{2}(U^{′}h^{′}) ≤M+2z+ϵ_{z}. Thus the whole bound is at most 2^{M+3z} for large z. Only the short counts and addresses incurred factors of T .

Lemma 3.43 (One more variable for a table). Let k = 2^{t}, d^{′} = 2L_{2} and W_{3} = 2^{M+4z−t−2k}. Retain m,h^{′},m^{′},E_{j}^{′},U^{′} from Lemmas 3.41 and 3.42. The parameters satisfy

```text
(D_{1}+1)m^{′}<2^{d′}, h^{′}+(m+1)(d^{′}+1)+3≤k,
U^{′}k=2^{M+3z+1}, 2U^{′}≤W_{3}2^{2k}.
```

The product of the U^{′}|G| evaluations of E_{j}^{′} on arbitrary arguments y admits a scalar replacement at (h,m,1,c^{′′}) by

```text
∑R^{dig}(ψ)C(ℓ_{3}(y,ψ))
ψ
```

<!-- Source PDF page 68 -->

with zero correction whenever c^{′′}+2U^{′}k|G|+s≤H^{(2)}. Here C tests consistency within each of W_{3} lists per site, with 2^{2k} records in each list, keys of k−2 bits and payloads of two bits. Every list argument bit is an argument or summation bit at that site or a fixed constant. The number of summation bits per site is at most U^{′}k. The weight has width at most m+1, norm at most 2^{U′k|G|} and a network of size O(U^{′}k) without advice. Its only Laurent tables return t^{b}_{l}^{−2d′} on an unsigned (d^{′}+1)-bit integer b, with 0≤l≤m.

Proof. We check the capacities first. By Lemma 3.41 and D_{1}=2^{25(A+I′)},

```text
log_{2}((D_{1}+1)m^{′})≤L_{2}+26A+27I^{′}+ϵ_{z}<2L_{2}=d^{′}.
```

We may increase m^{′} to at least one if needed. Since log_{2}(j_{∗}+1)=10z+ϵ_{z}, we have

```text
h^{′}+(m+1)(d^{′}+1)+3≤k
```

by t=A+L_{2}+z. Finally M=10k gives a positive integer W_{3}, and

```text
U^{′}k=2^{M+3z+1}, W_{3}2^{2k}=2^{M+4z−t}≥2U^{′}
```

for large z. In particular k≥3.

For a table argument y, every coefficient of E_{j}^{′}(y) has absolute value at most 2^{m′}. The old exponents are in [−D_{1}m^{′},D_{1}m^{′}] by the D_{1} norm bound. Use digits of the absolute value of each coefficient with its sign attached. For b = (b_{0},...,b_{m}), each b_{l} an unsigned (d^{′}+1)-bit integer, define a ternary answer β(y, b). It is the signed digit at position 2^{d′}−b_{m} of the coefficient with old exponents b_{l}−2^{d′}, l<m, and is zero if the position is outside [0,m^{′}] or the coefficient is absent. These codes include every nonzero digit exactly once, since D_{1}m^{′}+m^{′}<2^{d′}. Thus for the polynomial

```text
∑ ∏m_{d′}
B(y)= β(y,b) t_{l}^{bl−2}
b l=0
```

one has B(y)|_{tm=1/2}=E_{j}^{′}(y). This is an equality before imposing any condition at index m.

Use two bits to encode the three signs injectively, decoding the unused pair as zero. For each table argument let ψ supply the tuple b and two guessed answer bits. Multiply all monomials above with the decoded guesses as signs to form R^{dig}. Each factor uses exponent of magnitude at most 2^{d′}=D, so its norm is at most two. There are at most k factors and at most k guessed bits per table. This gives all the stated weight bounds. The Laurent tables read only the exponent codes.

To specify ℓ_{3}, concatenate y and b, then pad with zeros to k−2 bits. Append the two guessed bits as payload. Place the U^{′} resulting queries at fixed distinct positions in the first halves of the W_{3} lists at that site. In the second half of each list place a constant record for every key, with the encoded correct answer. Extend the answer function by zero on keys not of the prescribed format. There is room since 2^{k−2}≤2^{2k−1}. Fill unused positions in both halves by repetitions of the first constant record. Consistency within these lists forces every query to have exactly the correct answer, and those answers always satisfy consistency. No guesses for constant records are summed. In particular the fixed answer records are argument bits of the test and do not add any tables to the Laurent collection. They depend on E_{j}^{′}, which was fixed before the program.

Summing with consistency enforced gives ∏B(y). Its norm is at most 2^{2U′k|G|} by the sum and weight bounds. For every width m context the first m truncation conditions are unchanged upon evaluating t_{m} at 1/2. Thus the contracted answers at width m agree exactly. The additional truncation at index m costs at most 2^{c′′+2U′k|G|−H(2)}≤2^{−s} modulo integers by Definition 3.16, since H_{m}=H^{(2)}. This proves the replacement at the asserted index.

Proposition 3.44 (Reduction of the old cell to three tests). For each 0≤j<B write z^{′} for the scalar control of the old cell in Lemma 3.24. At (h,i+jk_{1},k_{1},c_{1}) there is a replacement with zero correction

```text
E_{j}^{∘}−→M_{j}(z^{′},a^{′},b^{′})=M_{j}^{∘}(z^{′})1_{{a}′_{=b}′_{}},
```

where

```text
M_{j}^{∘}(z^{′})=∑R_{j}(z^{′},ξ)P_{1}(ℓ_{1}(z^{′},ξ))P_{2}(ℓ_{2}(z^{′},ξ))C(ℓ_{3}(z^{′},ξ)).
ξ
```

<!-- Source PDF page 69 -->

The tests P_{1},P_{2} are global pair tests with 2T -bit names, record counts per site and payload lengths respectively

```text
(J_{1}^{′},u^{′}_{1})=(P_{∗}w_{1}+π+4d_{0},W), (J_{2}^{′},u^{′}_{2})=(W_{0}+W_{1},n_{R}+|X|).
```

The consistency test C is that of Lemma 3.43. The input fields are the old table controls, activities, names, side bits and source payloads. Relative to these fields, all the ℓ maps read only single local bits of the inputs or ξ, or constants. The weight has width at most i+ (j+1)k_{1} and norm at most 2^{2M+4z|G|}. Both the number of ξ bits per site and the size of the network for R_{j} are at most 2^{M+4z}, with at most T advice bits per site for addresses. The only Laurent tables required are those of Lemma 3.43 at indices below j_{∗}+1. All formulas on the input fields are independent of the program. In particular

```text
∑‖R_{j}(z^{′},ξ)‖_{D}≤2^{2M+5z|G|}≤2^{m2}.
ξ
```

The same width and this last norm bound hold for M_{j}.

Proof. First treat the input fields as arbitrary bits in a fixed array. Take one W -bit candidate per old port and let D_{vac} force inactive candidates to zero. Put the candidates on the port side of the first test, with names and flags supplied by the fields. On the source side allow π regular words, d_{2} overflow, d_{0} additional and 2d_{1} internal endpoints per site, with the flags, names and payloads of Lemma 3.24. An original word address uses T bits for the site and at most T for its slot since Bπ+3d_{0}≤2^{T} . Use all ports, including inactive padding. This specifies ℓ_{1} and the first count. Writing x for the concatenated old controls and candidates in the grouping above, the old scalar is the sum over these candidates of

```text
∏Q
D_{vac}P_{1}(ℓ_{1}) f(x_{ν}).
ν=1
```

The leading factors have norm at most one and width zero. A context of cost c_{1} therefore gives cost at most c^{′}=c_{1}+P_{∗}w_{1}W|G| on the product. Apply Lemma 3.41 inside this sum by Lemma 3.25.

Now insert Lemma 3.42, retaining D_{vac} and both pair tests. The weight before the new table product is again an indicator. After summing over θ in the context its cost for Lemma 3.43 is at most c^{′′}=c^{′}+2^{M+3z}|G|. We have

```text
c^{′′}+2U^{′}k|G|+s≤2^{M+T+G0+15z}≤H^{(2)}
```

by the bound on c^{′} in Lemma 3.41, U^{′}k=2^{M+3z+1} and A+I^{′}>G_{0}+15z. Hence the last replacement is available. Let ξ consist of the candidates, θ and ψ, and set

```text
R_{j}=D_{vac}R^{ex}(x,θ)R^{dig}(ψ).
```

Use the second pair arguments of Lemma 3.42 and the consistency arguments of Lemma 3.43 on their designated coordinates. The two successive lengths add to e_{0}I^{′}+1=k_{1}. Both corrections vanish, and multiplication by the face identity preserves the replacement by Lemma 3.19. Substitution of the actual fields is a control reindexing, so this holds for every program.

The vacancy tests cost at most one ternary condition per candidate bit. The number of summation bits per site, and also the template and auxiliary costs including the two weights, are each at most

```text
O(P_{∗}w_{1}W+2^{M+3z}+U^{′}k)≤2^{M+4z}
```

for large z. The norm bound follows from that for R^{dig}. The test maps require only wiring and constants. Summing the norms costs at most the sum of the two logarithmic bounds in the exponent, giving the stated 2^{M+5z}|G| since z≥1.
