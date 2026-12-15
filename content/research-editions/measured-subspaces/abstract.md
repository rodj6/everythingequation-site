<!-- Source PDF page 1 -->

An arithmetic system of measured subspaces

Gaussian filtrations, local comparison and Arakelov degree

Jeremy Rodgers

DOI 10.5281/zenodo.25220760 https://www.everythingequation.com/

A mathematical reconstruction of the Lean 4 development of Levent Alpöge, Anonymous and Claude (Anthropic).

## Abstract

We reconstruct the arithmetic system developed in Lean 4 by Levent Alpöge, Anonymous and Claude. It consists of rational subspaces with continuously varying dimension and an action by permutations of words on finite blocks. Intersections of pairs of generating filtration steps have dimensions given by joint Gaussian tail probabilities. For compatible paths, entropy profiles determine the covariance. For every prime the same system admits a local integral model and a reduction over the algebraic closure of the residue field. The construction starts from a lower bound for tensor approximation modulo integers on a four-cycle. A minimal asymptotic tensor functional then gives both the dimension law and simultaneous control of the losses at finite sets of primes. Every arithmetic object satisfying the resulting axioms admits an Arakelov degree invariant on generated spaces. For every such degree we prove nine estimates (M1)–(M9) with a common constant C=2000. They control the costs of filtration operations, compare real and local heights, and bound the effect of evaluation and reduction on spaces of binary forms. Neither universal result requires the additional join identity proved for pairs of generating steps in the constructed object.

Contents

1 The arithmetic object and its construction 4

1.1 Main statement . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 4

1.2 Dimension and probability in a single lattice . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 4

1.3 Where arithmetic enters . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 5

1.4 Reading the nine estimates . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 6

1.5 Two directions and a change of intersection dimension . . . . . . . . . . . . . . . . . . . . . . . 7

1.6 The proof and its dependencies . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 8

1.7 Scope and attribution . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 8

2 Definitions and the nine estimates 9

2.1 Dimension and relative size . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 9

2.2 Filtrations and the midpoint . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 10

2.3 Partition paths and the field base . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 12

2.4 Integral systems and local places . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 14

2.5 The arithmetic object and its degree . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 16

2.6 Costs and local corrections . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 18

2.7 Configurations and two evaluations . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 19

2.8 The nine estimates . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 20

3 Four-cycle obstruction 22

3.1 Values of tensors and the order of approximation . . . . . . . . . . . . . . . . . . . . . . . . . . 23

3.2 Calculus of comparison modulo integers . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 24

3.3 Adjoining interpolating positions . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 26

<!-- Source PDF page 2 -->

3.4 A polynomial rank estimate and the metric it forces . . . . . . . . . . . . . . . . . . . . . . . . 29

3.5 A grid that rules out a cubic-monotone flat . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 33

3.6 Two finite dyadic simulations . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 35

3.7 Truncation and rank in the finite obstruction . . . . . . . . . . . . . . . . . . . . . . . . . . . . 37

3.8 Encoding the truncated answer . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 39

3.9 The two passes through the line . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 41

3.10 Grouping small simulations . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 53

3.11 A marked expansion of a network on translates . . . . . . . . . . . . . . . . . . . . . . . . . . . 54

3.12 The first expansion and the common program table . . . . . . . . . . . . . . . . . . . . . . . . . 63

3.13 The second expansion of a cell . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 64

3.14 Routing and shortening the tests . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 69

3.15 One choice of the parameters . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 77

3.16 The rank contradiction . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 80

4 The minimal flat 81

4.1 The choice of flat . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 81

4.2 Interpolation on a subdivided square . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 82

4.3 A four-leg lower bound at finite precision . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 83

4.4 Substitution of approximate arrays . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 86

4.5 Encoding the finite tests . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 88

5 Binary pre-object 90

5.1 The interface . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 90

5.2 Representing relative sizes and labelled ranks . . . . . . . . . . . . . . . . . . . . . . . . . . . . 91

5.3 Copying symbols and weighting a tensor . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 94

5.4 A rank on paths . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 96

5.5 Recovering the cuts of a vector . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 98

5.6 Realizing a cut by a single label . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 103

5.7 The value at a prime . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 108

5.8 Extracting a tensor by choices at the internal indices . . . . . . . . . . . . . . . . . . . . . . . . 109

5.9 Amplification and local prices . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 114

5.10 Growth of the value on a type . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 116

5.11 From the prime bound to additive functionals . . . . . . . . . . . . . . . . . . . . . . . . . . . . 118

6 From paths to the arithmetic object 121

6.1 Calculus of the tests . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 121

6.2 Stage 3. Pullback to binary words . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 123

6.3 Stage 4. Removing the common lift . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 124

6.4 Stage 5. Stabilization by weighted copies . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 128

6.5 Stage 6. A shifted representative at each prime . . . . . . . . . . . . . . . . . . . . . . . . . . . 129

6.6 Local distances and equality of pair tests . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 132

6.7 Pure subspaces . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 133

6.8 The place and the sharper join assertion . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 137

6.9 One weight matrix for all primes . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 138

6.10 Reduction and assembly . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 139

7 The invariant Arakelov degree 140

7.1 Generation and the calculus of losses . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 140

7.2 Coordinate elimination and the entropy estimate . . . . . . . . . . . . . . . . . . . . . . . . . . 141

7.3 Transport through a cut or an injection . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 142

7.4 Uniform bounds and summability . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 143

7.5 A bound for a balanced matrix inequality . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 144

7.6 Combining inequalities in the Grothendieck group . . . . . . . . . . . . . . . . . . . . . . . . . 146

7.7 The six inequalities and renaming symmetry . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 147

7.8 Separation and construction of the degree . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 148

<!-- Source PDF page 3 -->

8 The nine comparison estimates 148

8.1 Gaussian tails and the local integral . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 148

8.2 Matrix losses and sorting of steps . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 151

8.3 Disjoint supports and the exponent three quarters . . . . . . . . . . . . . . . . . . . . . . . . . 153

8.4 Sections, jets and reduction . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 154

8.5 A local comparison on the identity chart . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 157

8.6 A Laurent row and the degree of a fiber . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 158

8.7 The four-point estimate . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 160

AI assistance and verification 163

References 163
