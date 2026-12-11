/**
 * Riemann Hypothesis Museum: the formulas of the cancellation, kept in one place.
 *
 * These two displays are copied from the proof of the main inequality in the
 * manuscript (version 14, sec01_spine.tex, the page after the statement of
 * Theorem 1.10). `npm run test:rh-museum` compares them, character for
 * character after removing spaces, with the reader edition generated from the
 * source, so the exhibit cannot drift from the paper. The right-hand side of
 * the first has five terms inside one bracket.
 */
export const cancellation = {
  fiveTerm: "d_R(h_{\\mathrm{main}}-3\\cB\\log b)\\le d_R(h_{\\mathrm{main}}-m\\,\\mathrm{rem}+\\cB\\log b+4x^{99}+10\\log(1+b^2)\\,\\cB).",
  afterCancelling: "m\\,\\mathrm{rem}\\le 4\\cB\\log b+4x^{99}+10\\log(1+b^2)\\,\\cB\\le(\\log b)^2\\cB",
  /** The five terms on the right, in the order printed. */
  terms: [
    { tex: "h_{\\mathrm{main}}", fate: "cancels", words: "The main height. It stands on the left as well, and it cancels." },
    { tex: "-\\,m\\,\\mathrm{rem}", fate: "survives", words: "The non-split prime remainder, from Theorem A. This is what the proof is after." },
    { tex: "+\\,\\cB\\log b", fate: "error", words: "The error budget in the length bound of Theorem A." },
    { tex: "+\\,4x^{99}", fate: "error", words: "The few dimensions Theorem B leaves unfilled: a share of at most 4/b², each bounded crudely by b²x⁹⁹." },
    { tex: "+\\,10\\log(1+b^2)\\,\\cB", fate: "error", words: "Twice the index of the family, which Theorems A and B keep below 5 d_R log(1+b²) ℬ." },
  ],
} as const;
