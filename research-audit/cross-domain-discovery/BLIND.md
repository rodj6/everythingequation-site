# Blind retrieval audit

[Audit index](README.md) · [Benchmark](RETRIEVAL_BENCHMARK.md) · [Replay](blind.mjs)

**All three questions could be traced back to the publications without executing page scripts.** I started at [the public text index](http://127.0.0.1:3227/llms.txt) with no target identifiers. I followed the [instrument index](http://127.0.0.1:3227/arithmetic/observatory/manifest.json) and [question list](http://127.0.0.1:3227/research-data/trails.json), then selected by instrument name or question wording. I used only HTTP GET against `http://127.0.0.1:3227`. Links below use the local preview. The original responses and canonical paths are preserved in the [request log](blind.json). No public host was contacted.

| Stage | GETs | Decoded bytes |
|---|---:|---:|
| Public text index | 1 | 358,078 |
| Instrument index, question list and four proposals | 6 | 92,723 |
| Tensor example | 1 | 62,211 |
| Reading editions | 10 | 6,336,021 |
| Original publication PDFs | 8 | 7,081,763 |
| One work index and two bibliography reads | 3 | 754,495 |
| **Total** | **29** | **14,685,291** |

All 29 returned HTTP 200. All 11 cited fragments and 9 proof locators existed in the returned HTML. Eight unique files began with the PDF signature and matched SHA-256 in the publication index. The four PDFs for which the proposals themselves supplied hashes also matched. The PDF bytes establish file identity against this site's records. I read the chapter text and proof context in the web editions. I did not render PDF pages, independently validate external deposits, certify proofs, or assess priority.

**Provenance.** The site names Jeremy Rodgers as author of each of the eight publications. Paper VI also records extensive AI participation, credits Levent Alpöge, Anonymous and Claude for cited arithmetic work and OpenAI for cited analytic tensor methods and implications, and calls for specialist review. The web illustrations are teaching examples. The tensor and word-cone proposals explicitly identify AI authorship. The other two are labelled editorial comparisons with no named origin in their trails. All four proposals await review. Editorial formulations of open problems and proposed proof locators have separate status from manuscript statements.

## 1. Tensor cuts and the stabilized record

The [saved example](http://127.0.0.1:3227/arithmetic/observatory/tensors?plate=20) led to [Paper VI, Theorem 13.1](http://127.0.0.1:3227/research/common-integral-images/section-13#theorem-13.1), Step 1, [PDF p. 33](http://127.0.0.1:3227/publications/research-editions/common-integral-images.pdf#page=33), printed p. 32. Reconstructing the two eight-entry supports from the block recipe gave the same row-degree lists with eight distinct nonempty columns on each cut. The first two sites have one four-cycle on the left and none on the right. Each cut permits independent permutations. A common relabelling would have to preserve that cycle. For the equilateral example the positive geometric gap is about 0.170238. Both bare price differences D vanish.

The theorem recovers a coupled rational witness **before balancing** from the family of matched comparisons over all exhausting triangles and finite alphabets. The [proposed reading](http://127.0.0.1:3227/research-data/trail/discovery-ddceb1baf85613cc.json) combines [fibre descent, Theorem 4.2](http://127.0.0.1:3227/source-readout/source-readout-non-equivalence/descent-of-source-relations#thm:descent) with [Theorem F.2](http://127.0.0.1:3227/research/common-integral-images/appendix-f#theorem-F.2). The specified enrichments leave the stabilized fibres unchanged. Whether every matched comparison is already constant on each such fibre remains [open in Appendix F](http://127.0.0.1:3227/research/common-integral-images/appendix-f#sub-3) ([PDF p. 111](http://127.0.0.1:3227/publications/research-editions/common-integral-images.pdf#page=111), printed p. 110). Test pairs of coupled witnesses sharing a stabilized record, enforcing shared choices and positive slack at a rational threshold. A feasible prefix cannot establish the infinite schedule.

## 2. Finite words and cone closure

[Proposition B.1](http://127.0.0.1:3227/consciousness/monograph/appendix-b-predictive-equivalence-algorithms-and-infinite-horizon-limits#prop:word-equivalence) ([PDF p. 136](http://127.0.0.1:3227/publications/consciousness/monograph.pdf#page=136), printed p. 124) gives equality of word probabilities from annihilation of the stabilized linear span, subject to the admissible grammar. For positive realizability, [Theorem 6.1(b)](http://127.0.0.1:3227/research/observable-completion/section-6#p-0032-b-09) requires the **closure** of the effect cone to exhaust the positive observables in that span. Check the overline on [PDF p. 32](http://127.0.0.1:3227/publications/research-editions/observable-completion.pdf#page=32) because this edition uses transcription. [OP4](http://127.0.0.1:3227/research/observable-completion/section-10#p-0177-b-09) ([PDF p. 177](http://127.0.0.1:3227/publications/research-editions/observable-completion.pdf#page=177)) explicitly asks for a decision method or undecidability result.

The [proposed reading](http://127.0.0.1:3227/research-data/trail/discovery-2694a473ebb5a04b.json) suggests a finite certificate for a fixed-action rational classical model. Include the empty word and check the generated cone for invariance under each letter. Invariance suffices by induction. With reset to state one, effects (3,1)/4 and (1,3)/4 span the plane but all nonempty word effects stay on those rays. The signed row (−1/2,3/2) pairs to 0 and 1 and passes every word test. With diagonal updates the extreme slopes become 3ⁿ and 3⁻ⁿ. The closure reaches the quadrant although no finite cone does. This exposes the missing termination guarantee and leaves general OP4 unresolved by this argument.

## 3. What moments identify

[Theorem 4.2 on moments](http://127.0.0.1:3227/research/covariance-bounds/section-4#theorem-4.2) fixes B and the first 2k moments of an admissible finite completion. The Hankel rank is the minimum matching hidden dimension. The minimum realization is unique up to an orthogonal change of hidden coordinates. [Proposition 7.7](http://127.0.0.1:3227/source-readout/observable-quotients-and-exact-projected-dynamics/minimal-dynamical-completion#prop:observability) uses the full finite-dimensional observability map. The [proposed reading](http://127.0.0.1:3227/research-data/trail/discovery-70cc350ca4b1f628.json) requires matching the selfadjoint operator, coupling and relevant subspace before comparing ranks. Check span stabilization before extrapolating.

For a direct test, T = diag(1,3) and Z = (1,1)ᵀ give moments 2, 4, 10. One mode T = 2 with Z = √2 gives 2, 4, 8. At k = 1 both fit the specified moments. Their next moments differ, and the two-mode observability rows (1,1) and (1,3) are independent. A finite minimum does not identify the original hidden dimension or the entire response.

A second [proposed reading](http://127.0.0.1:3227/research-data/trail/discovery-d0b406260303c4fb.json) exposed a related error. [Theorem 7.2](http://127.0.0.1:3227/source-readout/spectral-profiles/06-inverse-response#theorem-7-2) recovers a rate multiset using exact samples with known count, time step, equal weights and positive rates. [Theorem 5.4](http://127.0.0.1:3227/source-readout/cscf/04-lambda-face#thm-lambda-exact-generator-recovery) inverts the calibrated transmission **operator** at known positive time. Rotating diag(1,2) by 45° preserves equal-weight scalar samples and changes the off-diagonal transmission at time one from zero to about 0.100. Identifying eigenspaces would require additional information.

## Reproduction and retrieval limits

Run `node blind.mjs --replay` with the same loopback service running. The script selects the paths afresh and writes `blind-replay.json` beside itself. The original `blind.json` retains each request's path, reason, status, response headers, timestamp, decoded bytes, hash, source links and checks. Timings include local parsing. Fragment checks use HTML identifiers because HTTP does not transmit fragments. The calculations are independent finite checks.

The public index alone accounted for 358,078 bytes. The question list was 27,950 bytes. The bibliography returned `application/octet-stream` so my first MIME-based reader skipped its text. I repeated the request with UTF-8 decoding by extension. That adds 349,806 bytes to the measured total. A single read would have reduced the run to 28 requests and 14,335,485 bytes. Use the bibliography's `pdfSha256` or `sha256` field for the PDF, keeping the separate `checksum` field distinct.
