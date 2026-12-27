import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { AxiomCredit, AxiomProvenance, AxiomStatusRow, AxiomSubnav, PreprintPage, StepSources } from "@/components/rh-museum/axiom-frame";
import TourStrip from "@/components/rh-museum/tour-strip";
import { Ref, Relief, Section, Tex, Wayfinding } from "@/components/rh-museum/frame";
import { axiomGallery } from "@/config/rh-museum-axiom";
import { exhibitUrl } from "@/lib/rh-museum/exhibits";

export const dynamic = "force-static";
export const metadata: Metadata = {
  title: "The proof route, step by step · Axiom Math gallery",
  description: "A source-linked route through Axiom Math's proof of the extended Riemann hypothesis for totally real fields: every step with its page in the preprint, its declaration in the Lean release, and its counterpart over the rationals in the written account.",
  alternates: { canonical: axiomGallery.routeUrl("proof-route") },
};

interface Step {
  id: string; short: string; title: string; section: string; pages: number[]; lean?: string[];
  body: ReactNode;
  /** The corresponding step over the rationals, in the written account of this museum. */
  overQ?: ReactNode;
  /** One of the three assumed theorems enters here. */
  assumes?: string;
}
interface Stage { id: string; label: string; title: string; intro: ReactNode; steps: Step[] }

const stages: Stage[] = [
  {
    id: "setting", label: "Stage 1", title: "The statement and the data",
    intro: <>What is to be proved, and the objects attached to a totally real field <Tex>{"k"}</Tex> of degree <Tex>{"n"}</Tex>.</>,
    steps: [
      {
        id: "statement", short: "Statement", title: "Entire L-functions of ray-class characters", section: "§1.1", pages: [2, 3], lean: ["entire-l", "norm-char", "statements"],
        body: <>A narrow ray-class character <Tex>{"\\xi"}</Tex> modulo an ideal <Tex>{"\\mathfrak m"}</Tex> has an entire <Tex>{"L"}</Tex>-function <Tex>{"L_K(s,\\xi)"}</Tex>: the Dirichlet series over ideals, multiplied by <Tex>{"s-1"}</Tex> when <Tex>{"\\xi"}</Tex> is principal. No gamma factors are included. The target is <Tex>{"L_k(s,\\chi\\circ N_{k/\\Q})\\ne0"}</Tex> for <Tex>{"\\re s>\\tfrac12"}</Tex>.</>,
        overQ: <>The half-plane form of the theorem, <Ref label="thm:grh" />, with the same pole-removed convention <Tex>{"\\tilde L"}</Tex> of <Ref label="sub:primeerror" />.</>,
      },
      {
        id: "parameters", short: "Parameters", title: "A CM field that belongs to k", section: "§4, display (4.1)", pages: [14], lean: ["erh-main"],
        body: <>A parameter is a triple <Tex>{"P=(\\varsigma_0,q_0,\\delta)"}</Tex>: a real place of <Tex>{"k"}</Tex>, an integer <Tex>{"q_0"}</Tex> divisible by <Tex>{"18480\\,\\mathrm{rad}(D_k)\\,f_{\\mathrm{ab}}"}</Tex>, and a totally positive <Tex>{"\\delta\\in\\cO_k"}</Tex> such that <Tex>{"d=N((\\delta))"}</Tex> is prime, <Tex>{"2(\\delta+1)\\in q_0\\cO_k"}</Tex> and <Tex>{"q_0\\nmid d+1"}</Tex>. Put <Tex>{"F=k(\\sqrt{-\\delta})"}</Tex>, with quadratic character <Tex>{"\\eta"}</Tex>, and <Tex>{"E_j=F(\\zeta_{q_1(j)})"}</Tex> with <Tex>{"q_1(j)=q_0\\,3^{\\lfloor\\log_3 j\\rfloor+5}2^j"}</Tex>. Every prime of <Tex>{"k"}</Tex> above <Tex>{"q_0"}</Tex> splits in <Tex>{"F"}</Tex>, so the CM field does not interfere with the cyclotomic tower.</>,
        overQ: <>Parameters <Tex>{"(N_0,d)"}</Tex> and the field <Tex>{"E=\\Q(\\sqrt{-d})(\\zeta_{N_1})"}</Tex> of <Ref label="def:param" />, with the same tower formula. Field arithmetic: <Ref label="prop:fields" />.</>,
      },
      {
        id: "prime-sums", short: "Prime sums", title: "Two smoothed prime sums", section: "§5.1, displays (5.1) to (5.3)", pages: [48, 49],
        body: <>Two weights on prime powers. <Tex>{"\\lambda_Q(u)"}</Tex> keeps <Tex>{"u\\equiv1\\pmod Q"}</Tex> and compares the untwisted prime-ideal sum with the one twisted by <Tex>{"\\eta"}</Tex>. <Tex>{"\\lambda_0(u)"}</Tex> compares prime powers of <Tex>{"k"}</Tex> with rational ones. Each gives a remainder <Tex>{"R_i(y)=\\sum_{u\\le y}\\lambda_i(u)\\big(\\tfrac1u-\\tfrac1y\\big)-\\tfrac{\\log y}{H_i}-\\re G_i(1)"}</Tex>. The zero-free half-plane of Cureton and Thorner gives <Tex>{"|R_Q(y)|,|R_0(y)|\\le y^{-c}"}</Tex> for <Tex>{"c<1/32"}</Tex>: enough to make the tails at the second cutoff negligible, and far from enough for the theorem.</>,
        overQ: <>The weight <Tex>{"\\lambda_M"}</Tex> and the remainders <Tex>{"R_M"}</Tex> and <Tex>{"R_1"}</Tex> of <Ref label="sub:primeerror" />.</>,
      },
    ],
  },
  {
    id: "arithmetic", label: "Stage 2", title: "The arithmetic that had to be rebuilt",
    intro: <>Section 4 of the preprint: theta sections on CM abelian varieties, their size at the infinite places, their divisibility at the finite places, and the classes that control the error. This is where the base field matters, and where the three assumed theorems enter.</>,
    steps: [
      {
        id: "theta-line", short: "Theta section", title: "A theta section with integral torsion values", section: "§4.1, Lemma 4.1", pages: [14, 15],
        body: <>At each stage there is a principally polarised abelian variety with multiplication by <Tex>{"\\cO_{E_j}"}</Tex>, a symmetric rigidified line on it, and a model with good reduction. After a finite extension of the coefficient field the line of global sections has a generator <Tex>{"S_j"}</Tex> whose cubically normalised values at torsion points are integral at every finite place, and at each finite place at least one value on <Tex>{"A[2]\\cup A[3]"}</Tex> is a unit. The theorem of the cube and Mumford&rsquo;s theta group do the work.</>,
        overQ: <>Theta sections on a CM elliptic curve and the integral vacuum, in §5 of the written account (<Ref label="sec:curve" />).</>,
      },
      {
        id: "heights", short: "Period", title: "The height of each marked line", section: "§4.2, Lemmas 4.2 and 4.3, display (4.3)", pages: [17, 18], assumes: "averagedColmez",
        body: <>Differentiation in the direction of an infinite place <Tex>{"\\tau"}</Tex> is scaled by its own factor <Tex>{"s_{j,\\tau}"}</Tex>, and what must be known is the mean of <Tex>{"\\log|s_{\\sigma,\\tau}|^2"}</Tex> over all conjugates. Because <Tex>{"(\\delta)"}</Tex> is a prime of degree one, unramified in the normal closure, the Galois group permutes all <Tex>{"n2^n"}</Tex> pairs of a CM type and a place in it transitively. All the lines therefore have the same height. The averaged Colmez formula (Theorem 3.1) gives the average of the Faltings heights over all CM types, Proposition 3.2 relates that average to the heights of the individual lines, and together they determine the common value: <Tex>{"\\langle\\log|s_{\\sigma,\\tau}|^2\\rangle_\\infty=-\\log\\Omega_j"}</Tex> with <Tex>{"\\Omega_j=\\tfrac{2\\pi}{\\mathrm{rd}(E_j)}\\exp\\!\\big(\\gamma-\\tfrac1n\\tfrac{L_k'}{L_k}(1,\\eta)\\big)"}</Tex>. The constant on the right is exactly the one in the prime sum over <Tex>{"k"}</Tex>. This is why the main terms cancel.</>,
        overQ: <>The Chowla–Selberg period: <Tex>{"\\Omega=e^{\\ell_d}\\,2\\pi/\\mathrm{rd}_E"}</Tex> with <Tex>{"\\ell_d=\\gamma-\\re\\tfrac{L'}{L}(1,\\chi_d)"}</Tex> in <Ref label="def:param" />, and the level cancellation of <Ref label="prop:cancel" />.</>,
      },
      {
        id: "conjugates", short: "Conjugates", title: "Galois conjugates move across CM types", section: "§4.2, Lemma 4.4", pages: [20],
        body: <>For an automorphism <Tex>{"\\sigma"}</Tex> of <Tex>{"\\C"}</Tex> the conjugate CM type is in general neither the original nor its complex conjugate, so the conjugates of the columns live on different abelian varieties. By the main theorem of complex multiplication, the conjugate of a Taylor coefficient of a translated theta section is a Taylor coefficient on the conjugate variety. The conjugate of the Gram determinant is then bounded by a Cauchy–Schwarz inequality between two presentations. Only a one-sided bound results, and only a one-sided bound is needed.</>,
        overQ: <>Over <Tex>{"\\Q"}</Tex> the comparison stays on one curve: the <Tex>{"\\sigma"}</Tex>-conjugate norms and the same Cauchy–Schwarz step in the proof of <Ref label="thm:C" />.</>,
      },
      {
        id: "formal-groups", short: "Local facts", title: "Three facts about formal groups", section: "§4.3, Lemma 4.5, Corollary 4.6, Lemma 4.7", pages: [23, 24, 25, 26],
        body: <>The estimates at the finite places rest on three local facts about a <Tex>{"p"}</Tex>-divisible group with an action of the integers of a <Tex>{"p"}</Tex>-adic field and Tate module free of rank one: the valuation of the logarithmic derivative on the marked lines, the exact polydisc on which the formal exponential has bounded coefficients, and the shape of the marked logarithm at an unramified prime.</>,
        overQ: <>Formal parameters and Katz divisibility on a CM elliptic curve: <Ref label="cor:katz" /> and <Ref label="sub:schurjet" />.</>,
      },
      {
        id: "denominators", short: "Divisibility", title: "Denominators of jets, place by place", section: "§4.4, Lemma 4.8", pages: [27],
        body: <>A denominator for jets that is independent of the stage: after all variables are multiplied by an explicit constant <Tex>{"C_F"}</Tex> built from the discriminant of <Tex>{"F"}</Tex>, every integral differential operator has integral value at the origin. The rest of the subsection computes the divisibility of jets at the unramified primes, at the auxiliary prime and at the fixed primes. The gain at a prime is a sum over prime powers that return to the marked row, which reproduces the prime-power sum over <Tex>{"k"}</Tex> twisted by <Tex>{"\\eta"}</Tex>.</>,
        overQ: <>Schur-jet divisibility at non-split primes, <Ref label="thm:schurjet" />, and local divisibility at every prime, <Ref label="thm:localdiv" />.</>,
      },
      {
        id: "odd-classes", short: "Odd classes", title: "One integer that controls the odd Selmer groups", section: "§4.5, Proposition 4.9", pages: [35], lean: ["odd-classes", "bs-input", "dksw-input"], assumes: "dasguptaKakde and dkswDyadicUnits",
        body: <>There is an integer <Tex>{"X\\ge1"}</Tex> of controlled size whose valuations bound the lengths of the odd Selmer groups of the stage field, for all primes <Tex>{"\\ell"}</Tex> and all twists in a range at once. Restricted to a layer <Tex>{"E(\\mu_{\\ell^b})"}</Tex> of the cyclotomic tower, the cocycles become class-group characters on which Galois acts through an odd character. Each layer is an abelian CM extension of the totally real field <Tex>{"E^+"}</Tex>, which is the setting of Brumer–Stark: a smoothed Stickelberger element controls those characters, by Dasgupta and Kakde for odd <Tex>{"\\ell"}</Tex> and by Dasgupta, Kakde, Silliman and Wang at <Tex>{"\\ell=2"}</Tex>. A congruence of Deligne and Ribet then moves the statement to the twists at negative integers.</>,
        overQ: <>The field is abelian over <Tex>{"\\Q"}</Tex>, so Stickelberger&rsquo;s theorem applies: the odd cyclotomic Sha bound, part (d) of <Ref label="prop:appB-selmer-sha" />, used for fit twists in <Ref label="prop:fit" />.</>,
      },
      {
        id: "sharpness", short: "Sharpness", title: "The lower witness: the divisibility is attained", section: "§4.5, Proposition 4.10", pages: [38],
        body: <>The lower bound needs to know that the divisibility found in the upper bound is attained and not exceeded. For each marginal there is a coefficient, with explicit archimedean and finite tables, that shows the finite bounds are sharp. The preprint calls this the lower witness.</>,
        overQ: <>The sharp jet divisibility that opens §15 of the written account (<Ref label="sub:rows-glued" />).</>,
      },
    ],
  },
  {
    id: "comparison", label: "Stage 3", title: "One determinant, bounded twice",
    intro: <>Section 5 of the preprint up to Proposition 5.5. This is the determinant comparison of Room 7, run over <Tex>{"k"}</Tex>. The arguments that carry over unchanged are quoted from the proof over <Tex>{"\\Q"}</Tex>, and the ones that differ are given in full.</>,
    steps: [
      {
        id: "data", short: "Data", title: "An admissible datum at every large scale", section: "§5.2, Lemma 5.1, Table 1", pages: [10, 49],
        body: <>For fixed <Tex>{"P"}</Tex>, every large integer <Tex>{"x"}</Tex> admits a datum: a tower stage <Tex>{"j"}</Tex>, a chain of <Tex>{"m\\ge\\sqrt x"}</Tex> theta lifts, a weight <Tex>{"b"}</Tex>, a sparse set <Tex>{"\\Phi_b"}</Tex> of heavy places in the distinguished real row, the set <Tex>{"\\Phi_a"}</Tex> carrying the differentiation order <Tex>{"a=xb"}</Tex>, level primes <Tex>{"p_0,p_1"}</Tex> and a terminal prime <Tex>{"N"}</Tex>. The infinite places of <Tex>{"E_j"}</Tex> are now indexed by pairs: a real place of <Tex>{"k"}</Tex>, the row, and a cyclotomic coordinate. Both marked sets sit in the single row <Tex>{"\\varsigma_0"}</Tex>. The second cutoff is <Tex>{"x_1\\ge x^{10^6}"}</Tex>.</>,
        overQ: <>Admissible data and their existence: <Ref label="def:data" />, <Ref label="prop:existdata" />, and <Ref label="tab:params">the master table</Ref>. The scales are the same: <Tex>{"m\\approx\\sqrt x"}</Tex>, rank about <Tex>{"x^5"}</Tex>, <Tex>{"a=xb"}</Tex>.</>,
      },
      {
        id: "chains", short: "Columns", title: "Two chains and the selection of columns", section: "§5.3", pages: [52],
        body: <>An upper chain of definite hermitian spaces and a lower chain ending in a definite space, with the forms on their ends, the Poincaré map in a fixed normalisation, and the selection argument that picks a family of columns spanning at least <Tex>{"(1-4/b^2)\\,d_T"}</Tex> dimensions of the target space <Tex>{"V_T"}</Tex>.</>,
        overQ: <>Theorem B: <Ref label="thm:B" />, from the Filling Theorem <Ref label="thm:fill-main" /> and <Ref label="lem:few" />.</>,
      },
      {
        id: "index", short: "Index", title: "The index of the integral source", section: "§5.4, Lemma 5.2", pages: [54],
        body: <>A new phenomenon over <Tex>{"k"}</Tex>: two places of <Tex>{"\\Phi_a"}</Tex> can meet under Frobenius at an inert prime. The missing gain is recovered by commuting a scaled Hecke operator through the chain, and the lemma bounds what that costs in the index of the integral source lattice, together with the cost of the terminal integrality condition.</>,
        overQ: <>The index of a family of rows, <Ref label="def:indexle" />, and the elementary divisors of twisted Hecke operators, <Ref label="thm:twistedhecke" />.</>,
      },
      {
        id: "lower", short: "Lower bound", title: "Regular twists and the lower determinant", section: "§5.5, Lemma 5.3, display (5.9)", pages: [56, 57, 59],
        body: <>The same determinant is bounded below by an identity of Rallis type, which evaluates inner products of theta lifts through special values of <Tex>{"L"}</Tex>-functions of anticyclotomic twists. The lemma bounds the height of the inverse determinant ratio of the lower chain: <Tex>{"h\\big((Z(1)/Z(\\vartheta_\\iota))_\\iota\\big)\\le d_T(b+V-A)"}</Tex>. The full chain is reduced to single lifts by a triangular exchange.</>,
        overQ: <>Theorem C: the volume factorisation <Ref label="prop:rowvol" />, the lift-volume ratios <Ref label="prop:liftvol" />, and the one-determinant lemma <Ref label="lem:onedet" />.</>,
      },
      {
        id: "cancel", short: "Cancellation", title: "The comparison on the selected columns", section: "§5.6, Proposition 5.4, displays (5.10) and (5.12)", pages: [59, 63], lean: ["star"],
        body: <>Three inequalities: <Tex>{"C_\\infty\\le r'(A-m\\Delta_D+V)"}</Tex> for the archimedean covolume of the selected columns, <Tex>{"2I_{\\mathrm{fin}}\\le d_T U"}</Tex> for the finite index, and <Tex>{"d_T(A-3V)\\le C_\\infty+2I_{\\mathrm{fin}}"}</Tex> from the lower bound. Eliminating <Tex>{"C_\\infty"}</Tex> and <Tex>{"I_{\\mathrm{fin}}"}</Tex> gives <Tex>{"d_T(A-3V-U)\\le r'(A-m\\Delta_D+V)"}</Tex>. The main term <Tex>{"A"}</Tex> stands on both sides. After it cancels, <Tex>{"m\\,\\Delta_D\\le7V+2U\\le f\\,a\\,L^5"}</Tex>.</>,
        overQ: <>The main inequality <Tex>{"(\\star)"}</Tex>, <Ref label="thm:star" />: the five-term comparison of <Link href={`${exhibitUrl("why-it-is-true")}#collision`}>station 8</Link>, with <Tex>{"h_{\\mathrm{main}}"}</Tex> in the place of <Tex>{"A"}</Tex> and <Tex>{"\\mathrm{rem}"}</Tex> in the place of <Tex>{"\\Delta_D"}</Tex>.</>,
      },
      {
        id: "one-sided", short: "One-sided bound", title: "From the comparison to a bound on the prime sum", section: "§5.6, Proposition 5.5, displays (5.13) and (5.14)", pages: [63, 64], lean: ["one-sided"],
        body: <>An identity writes the finite gain through the two prime sums: <Tex>{"\\Delta_D=a\\big\\{\\tfrac{B}{n}\\big(R_Q(x)-R_Q(x_1)\\big)+A\\,R_0(x_1)\\big\\}"}</Tex>. Both tails at <Tex>{"x_1"}</Tex> are at most <Tex>{"x^{-2}"}</Tex>, by the half-plane of Cureton and Thorner. Dividing by <Tex>{"m\\ge\\sqrt x"}</Tex> gives <Tex>{"R_Q(y)\\le y^{-1/2+\\varepsilon}"}</Tex> for every <Tex>{"\\varepsilon>0"}</Tex> and all large <Tex>{"y"}</Tex>.</>,
        overQ: <>The remainder identity, part (c) of <Ref label="prop:cancel" />, the good second scale <Ref label="prop:window" />, and the bound <Ref label="eq:onesided" />. Over <Tex>{"\\Q"}</Tex> the tails are handled by choosing <Tex>{"x_1"}</Tex> in a long window.</>,
      },
    ],
  },
  {
    id: "landau", label: "Stage 4", title: "Landau&rsquo;s step and the theorem",
    intro: <>The outer analytic layer, unchanged in shape from the proof over <Tex>{"\\Q"}</Tex>.</>,
    steps: [
      {
        id: "poles", short: "Poles", title: "Poles of the transform", section: "§5.7, displays (5.15) and (5.16)", pages: [64],
        body: <>The Laplace transform of <Tex>{"R_Q(e^v)"}</Tex> is meromorphic with at most simple poles in <Tex>{"\\re s>0"}</Tex>. Away from 1 its residue is <Tex>{"\\dfrac{u(s)-t_\\delta(s)}{\\varphi(Q)\\,s(1-s)}"}</Tex>, where <Tex>{"u"}</Tex> and <Tex>{"t_\\delta"}</Tex> are the total orders of vanishing of the untwisted family and of the family twisted by <Tex>{"\\eta"}</Tex>.</>,
        overQ: <><Ref label="prop:polar" />: the same residue formula for <Tex>{"R_M"}</Tex>.</>,
      },
      {
        id: "twist", short: "Choice of δ", title: "Choosing the quadratic character", section: "§5.8, Lemma 5.6", pages: [64, 65], lean: ["choice-of-delta"],
        body: <>For the sign of the residue to be controlled, the twisted family must not vanish near the point in question. A zero-density estimate does it: for a fixed box to the right of ½, the number of bad primes of norm at most <Tex>{"X"}</Tex> is <Tex>{"O(X^{1-\\theta})"}</Tex>. The proof detects a zero by the size of an integral of theta functions and bounds the mean square over the family. Degree-one primes with a generator in the required class have positive density, so a good <Tex>{"\\delta"}</Tex> exists.</>,
        overQ: <>The zero-free quadratic twist, <Ref label="prop:appB-zerofree-twist" /> (library input <Ref label="lib:B2.1" />).</>,
      },
      {
        id: "theorem", short: "Theorem 5.7", title: "No zero to the right of the line", section: "§5.8, Theorem 5.7", pages: [65, 66], lean: ["polar-family", "landau", "erh-main", "main-totally-real"],
        body: <>Suppose <Tex>{"L_k(\\rho,\\chi\\circ N)=0"}</Tex> with <Tex>{"\\tfrac12<\\re\\rho<1"}</Tex>. Set <Tex>{"Q=18480\\,\\mathrm{rad}(D_k)\\,f_{\\mathrm{ab}}\\,q"}</Tex> and choose a good <Tex>{"\\delta"}</Tex>, so that no twist vanishes at <Tex>{"\\rho"}</Tex> or on a real interval <Tex>{"(\\beta,\\re\\rho)"}</Tex>. Then every residue on the real axis to the right of <Tex>{"\\beta"}</Tex> is nonnegative. By the one-sided bound, <Tex>{"e^{(\\beta-1)v}-R_Q(e^v)"}</Tex> is eventually nonnegative. Landau&rsquo;s theorem puts a singularity of its transform at a real point, where the residue would have the wrong sign. So the transform is holomorphic for <Tex>{"\\re s>\\beta"}</Tex>, the residue at <Tex>{"\\rho"}</Tex> is zero, and <Tex>{"\\rho"}</Tex> is not a zero.</>,
        overQ: <>The one-sided criterion <Ref label="thm:onesided" /> with the polar Landau lemma <Ref label="prop:appB-polar-landau" />, and the proof of <Ref label="thm:grh" /> in <Ref label="sub:deduction" />, where <Tex>{"N_0=18480\\,q"}</Tex>.</>,
      },
    ],
  },
  {
    id: "passage", label: "Stage 5", title: "Passage to other characters and fields",
    intro: <>Section 6 of the preprint. Every argument here is a factorisation of <Tex>{"L"}</Tex>-functions applied to Theorem 5.7. No new determinant is needed.</>,
    steps: [
      {
        id: "abelian", short: "Abelian", title: "Abelian fields: the rational case suffices", section: "§6.1, Proposition 6.1", pages: [66],
        body: <>For a finite abelian extension <Tex>{"K/\\Q"}</Tex>, <Tex>{"L_K(s,\\chi\\circ N)"}</Tex> is a product of Dirichlet <Tex>{"L"}</Tex>-functions up to finitely many Euler factors, by Kronecker–Weber. The theorem over <Tex>{"\\Q"}</Tex> gives the result with no further input.</>,
        overQ: <>This is a direct consequence of <Ref label="thm:grh" /> and <Ref label="cor:rh" />.</>,
      },
      {
        id: "uniform", short: "Uniform sign", title: "Characters of uniform sign", section: "§6.2, Proposition 6.2", pages: [67], lean: ["is-uniform-sign", "uniform-sign-core", "uniform-sign"],
        body: <>Let <Tex>{"\\xi"}</Tex> be totally even or totally odd. If it is totally odd, multiply by <Tex>{"\\chi_4\\circ N_{k/\\Q}"}</Tex>, which is totally odd, to get a totally even character <Tex>{"\\theta"}</Tex>. A totally even character cuts out a cyclic extension <Tex>{"F/k"}</Tex> in which every real place splits, so <Tex>{"F"}</Tex> is totally real. Then <Tex>{"L_F(s,\\eta\\circ N)"}</Tex>, with <Tex>{"\\eta=1"}</Tex> or <Tex>{"\\chi_4"}</Tex>, factors as a product over the powers of <Tex>{"\\theta"}</Tex>, and one factor agrees with <Tex>{"L_k(s,\\xi)"}</Tex>. Theorem 5.7 for <Tex>{"F"}</Tex> finishes it. The method attaches a CM extension to <Tex>{"k"}</Tex>, and a character that factors through a CM extension has the same sign at every real place: this is why mixed signs are out of reach.</>,
      },
      {
        id: "cm", short: "CM fields", title: "CM fields, through three quadratic extensions", section: "§6.3, Proposition 6.3", pages: [68], lean: ["cm", "central-conj"],
        body: <>Write a CM field as <Tex>{"K=k(\\sqrt{-\\delta})"}</Tex> with <Tex>{"k"}</Tex> totally real and <Tex>{"\\delta"}</Tex> totally positive. The quadratic extensions <Tex>{"k(i)"}</Tex>, <Tex>{"k(\\sqrt\\delta)"}</Tex> and <Tex>{"K"}</Tex> give <Tex>{"L_K^T(s,\\chi)\\,L_k^T(s,\\chi\\chi_4)=L_k^T(s,\\chi)\\,L_{k(\\sqrt\\delta)}^T(s,\\chi\\chi_4)"}</Tex>, and <Tex>{"k(\\sqrt\\delta)"}</Tex> is totally real. Theorem 5.7 for <Tex>{"k"}</Tex> and for <Tex>{"k(\\sqrt\\delta)"}</Tex> shows the right side does not vanish. A field with an automorphism inducing complex conjugation under every embedding is totally real or CM, so the same proof covers it.</>,
      },
      {
        id: "stops", short: "Limits", title: "Where the method stops", section: "§6.4", pages: [68, 69],
        body: <>The method needs, at every scale, a nonzero integer whose size and whose forced prime factors are both known with no error in the main terms. In the known constructions these come from theta functions, which need a positive definite form compatible with multiplication by the field. Totally real and CM fields have such forms. A field with a complex embedding that is not CM does not: every compatible form has negative directions. With a fixed fraction of a main term missing, what remains is an inequality of Chebyshev&rsquo;s type, which carries no information about zeros. The preprint states the missing piece plainly: an exact formula for the size of an integer of this kind attached to a field with a complex embedding.</>,
      },
    ],
  },
];

export default function AxiomProofRoute() {
  const allSteps = stages.flatMap((stage) => stage.steps);
  return (
    <div className="rhm-axiom">
      <Wayfinding current="axiom-math" />
      <header className="rhm-wrap rhm-exhibit-head">
        <Relief name="axiom-math" long />
        <p className="rhm-label"><Link href={axiomGallery.routeUrl()}>Gallery 12 · Axiom Math</Link> · The proof route</p>
        <h1>From a totally real field to a zero-free half-plane, in {allSteps.length} steps</h1>
        <p className="rhm-lede">Each step names its place in the preprint, by section and page, and its declarations in the Lean release where the route passes through one. Beside it stands the corresponding step over the rational numbers, linked into the reader of the written account, so the two arguments can be read side by side.</p>
        <AxiomCredit>Steps marked <em>assumed input</em> are the points where one of the three published theorems is used. Everything else is proved in the preprint or carried over from the proof over <Tex>{"\\Q"}</Tex>.</AxiomCredit>
        <AxiomSubnav current="proof-route" />
        <div style={{ marginTop: "1.2rem" }}><AxiomStatusRow /></div>
      </header>

      <TourStrip stations={allSteps.map((step) => ({ id: step.id, title: step.short }))} label="Steps of the proof route" />

      {stages.map((stage) => (
        <Section key={stage.id} id={stage.id} label={stage.label} title={<span dangerouslySetInnerHTML={{ __html: stage.title }} />} intro={stage.intro}>
          <ol className="rhm-chain">
            {stage.steps.map((step) => {
              const number = allSteps.indexOf(step) + 1;
              return (
                <li key={step.id} id={step.id} className="rhm-station">
                  <span aria-hidden="true">{number}</span>
                  <div>
                    <h3>{step.title}</h3>
                    {step.assumes ? <p className="rhm-label rhm-label-moss" style={{ margin: "0 0 0.4rem" }}>Assumed input enters here: <Link href={`${axiomGallery.routeUrl("lean")}#axioms`}>{step.assumes}</Link></p> : null}
                    <p style={{ color: "hsl(var(--rhm-paper))" }}>{step.body}</p>
                    {step.overQ ? <p><strong style={{ color: "hsl(var(--rhm-amber-pale))", fontWeight: 500 }}>Over <Tex>{"\\Q"}</Tex>, in the written account:</strong> {step.overQ}</p> : null}
                    <StepSources section={step.section} pages={step.pages} lean={step.lean} />
                  </div>
                </li>
              );
            })}
          </ol>
        </Section>
      ))}

      <Section label="Read on" title="The sources">
        <div className="rhm-entrance-actions">
          <Link className="rhm-btn rhm-btn-primary" href={axiomGallery.routeUrl("lean")}>The Lean certificate and its three axioms</Link>
          <a className="rhm-btn" href={axiomGallery.preprint.url} rel="noopener noreferrer">The preprint at Hexagon</a>
          <Link className="rhm-btn rhm-btn-ghost" href={exhibitUrl("why-it-is-true")}>Room 7: the same route over the rationals</Link>
          <Link className="rhm-btn rhm-btn-ghost" href={axiomGallery.routeUrl()}>Back to the tour</Link>
        </div>
        <p className="rhm-caption">Sections 4.3 to 4.5 and 5.3 to 5.5 of the preprint are long and technical. The steps above state what each proves and where, and leave the proofs to the preprint (<PreprintPage page={13}>pages 13 to 63</PreprintPage>).</p>
        <AxiomProvenance />
      </Section>
    </div>
  );
}
