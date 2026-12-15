# Arithmetic research and the discovery queue

The [section](/arithmetic) brings together three preprints by Jeremy Rodgers. The first develops the two-ring geometry. The second reconstructs the arithmetic system and original proofs of Alpöge, Anonymous and Claude. The third extends and compares these constructions. Read the preprints for the mathematical claims. The links below include editorial comparisons and questions that remain **proposed**. None of these checks certifies a proof, a physical interpretation or the uniqueness of an arithmetic source.

## Coverage

| Edition | DOI | Chapters | Numbered items | Numbered results | Printed proof openings | Annotations | Questions |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| [I · Rational sequence fields](/research/sequence-fields) | [25220335](https://doi.org/10.5281/zenodo.25220335) | 26 | 99 | 93 | 89 | 11 | 3 |
| [II · Measured subspaces](/research/measured-subspaces) | [25220760](https://doi.org/10.5281/zenodo.25220760) | 22 | 190 | 150 | 151 | 5 | 0 |
| [III · Fixed-prime comparison](/research/fixed-prime) | [25228539](https://doi.org/10.5281/zenodo.25228539) | 17 | 53 | 49 | 51 | 15 | 4 |

The [heading audit](arithmetic-headings.json) compares the 342 numbered labels against printed bold headings in the three PDFs. It counts italic proof openings separately by printed page. The 292 numbered results count theorems, propositions, lemmas and corollaries. Construction 5.9 in II has its own argument. Some results have multiple proof stages. Paper I also uses four explicitly marked editorial locators to reach arguments without a separate proof heading. III, Proposition 6.2 cites the arithmetic input of Alpöge, Anonymous and Claude in the form of II, Theorem 4.12. Follow the citation to the reconstruction for that proof. Check the original PDF whenever proof boundaries, diagrams or formula extraction matter.

The [discovery audit](arithmetic-discovery.json) covers 2,113 records with source locations, 23 source references and 15 candidate connections. Eight proposals are editorial comparisons and seven trace indexed premises. The questions have separate records for the paper's wording and for a proposed decomposition into missing conditions. A zero in the Questions column means this release identifies no dedicated question of this kind for the paper. The source explicitly links four existing Shadow Theory papers to I and III. Six editorial annotations make the observation and recovery task explicit. No physical inference follows from these correspondences.

## A test across arithmetic and measurement

**Candidate `discovery-f3055488e6ab3ff2`.** In [Paths and Records, Theorem 3.1](/research/paths-records/section-3#theorem-3.1), at a schedule of length two, the sign probabilities are
\[
 P(a,b)=\frac{1+Cab}{4},\qquad a,b\in\{-1,1\}.
\]
Here \(C\) is a correlation of signs. In [III, Example 11.6](/research/fixed-prime/section-11#p-0051-b-06), two centred nondegenerate Gaussian marginals with zero thresholds yield fair signs. If the underlying Gaussian correlation is \(\rho\), the disagreement probability \(g\) is \(\arccos(\rho)/\pi\). Equating the two disagreement probabilities fixes
\[
 g=\frac{1-C}{2},\qquad \rho=\sin\frac{\pi C}{2},\qquad w=P(+,+)=\frac{1-g}{2}.
\]
For instance \(C=1/2\) gives \(\rho=\sqrt2/2\), \(g=1/4\) and \(w=3/8\). In [III, Proposition 11.5](/research/fixed-prime/section-11#p-0050-b-14) the leading coefficient of **negative** graph degree is \(g\). The row loss relative to \(N=1\) at a prime \(p\) is exactly \((g/2)\operatorname{ord}_p N\). The finite graph degree has a remainder. At the pair-law level total variation between two readings equals \(|g-g'|\).

The calculation tests five values of \(C\), including the two perfectly correlated or anticorrelated endpoints. Extending it to a family requires a positive semidefinite matrix with the proposed entries and admissible paths in the arithmetic construction. Pairwise tests alone miss a concrete obstruction. On three signs, \((1+abc/2)/8\) has uniform pair laws but masses \(3/16\) and \(1/16\) at the two constant triples. Global sign reversal preserves the law of centred Gaussian signs with zero thresholds. It rules out this triple distribution. The example tests a probability law without assuming its realization by any particular schedule.

## Calibrated translations

**Candidate `discovery-31fe909d6c4619bc`.** [I, Proposition H.3](/research/sequence-fields/appendix-h#p-0094-b-03) considers exact squared distances on an odd cycle of size \(n\). Reflection leaves one measurement unchanged. A second phase with \(1\le s\le(n-1)/2\) gives minimum sup-norm gap
\[
 \delta_s=\min\{s+\mathbf1_{2\mid s},\,n-2s\}.
\]
The script exhausts all distinct pairs at every such shift for each odd \(3\le n\le49\). For \(n=49\), shift 1 has gap 1 and shift 16 has gap 17. Use the integer squared distances before spectral scaling. Reducing the squares modulo \(n\) changes the observation. After scaling, equal absolute error budgets admit uniform decoding exactly for \(\varepsilon<2\pi^2\delta_s/n^2\). Equality allows the midpoint of a closest pair. Unequal budgets or a third translated reading give separate optimization questions.

## When a match stops short

- **Two inputs in I.** Theorems 10.1 and 11.1 combine in Corollary H.4. For two lifts of the same field class, normalized trace of a residue recovers the signed difference in degree coordinates. This calculation does not require (R). It supplies no preferred lift. The predicate trace and the source reference are recorded separately.
- **A prescribed geometry.** III, Theorem 2.2 characterizes the rational inequality for a prescribed functional. Applying Theorem 3.3 requires Definition 3.1 as well. Exhibiting a distinguished functional in Theorem 7.1 does not decide whether an arbitrary one has uniform retention. The missing condition in `discovery-7079e8f79ca7a410` is an intrinsic test avoiding a reformulation of the same inequality.
- **An arbitrary arithmetic object.** II, Definition 2.16 requires the simultaneous estimate with entropy coefficient one. III, Theorem 6.1 constructs an object with coefficient one half. Candidate `discovery-d7aa94a038daffb9` asks whether the original axioms suffice at unequal initial steps. One witness for a stronger existence claim cannot settle a statement about every witness.
- **Back to the first paper.** Candidate `discovery-367aabc9a8d451f4` connects III, Proposition 11.3 and Theorem 12.4 to I, §15. Can the depth costs force \(C_M(r-1/2)\le C_M(r)\) for every positive-rank Euler list? The depth formula needs a comparison map and controls the finite chart. The norm chart and the sign of the last cap still need independent bounds. A total degree estimate need not control that cap.

## Reproduce the checks

After updating the public graph, run the following from the website root with the project Node version and a Python environment with PyMuPDF.

```
python research-audit/arithmetic-headings.py
node research-audit/arithmetic-discovery.mjs
npm run research:discover -- fixed-prime
npm run research:discover -- measured-subspaces
npm run research:discover -- sequence-fields
```

Compare the report revisions with the public manifest. Re-read changed source locations and the mathematical conditions of any new or withdrawn proposal. Each annotation and explicit source citation needs its own evidence review. These audit scripts write only private reports and never accept changed evidence.

