export type GuideSource = {
  label: string
  href: string
  /** Stable record in the paper's existing research index, when available. */
  record?: string
  /** Physical page in the linked PDF. Paper VI has a cover before folio 1. */
  page?: number
}

export type Guide = {
  slug: string
  name: string
  title: string
  question: string
  intro: string
  tryIt: string
  insight: string
  formula: string
  notation: string
  scope: string
  sources: GuideSource[]
  /** Later publications and their own exhibits retain separate identities from saved plates. */
  research?: {
    paper: string
    title: string
    href: string
    exhibits: {label: string; href: string}[]
  }
  lab?: { label: string; href: string }
  guidePage: number
}

function companion(page: number): GuideSource {
  return {
    label: "Mathematical Companion · p. " + page,
    href: "/observatory/Mathematical_Companion.pdf#page=" + page,
    page,
  }
}

function findings(page: number): GuideSource {
  return {
    label: "Research Findings · PDF p. " + page,
    href: "/observatory/Research_Findings.pdf#page=" + page,
    page,
  }
}

const localType: GuideSource = {
  label: "V · Proposition 19.3 · Local types",
  href: "/research/common-arithmetic-integers/section-19#proposition-19.3",
  record: "common-arithmetic-integers:proposition:19.3",
  page: 129,
}

export const guides: Guide[] = [
  {
    slug: "divisors",
    name: "Divisors",
    title: "Paths through 210",
    question: "How many ways can you climb from 1 to 210?",
    intro: "Each point divides the chosen number. Follow a line upwards to multiply by one prime. Try predicting how many different paths end at the top.",
    tryIt: "Choose A = 210 and follow the route from 1. Then set A = 12 and B = 30. Compare gcd and lcm to find the largest divisor they share and the smallest multiple that contains both.",
    insight: "The primes 2, 3, 5 and 7 each occur once in 210. Four independent yes-or-no choices give 16 divisors. The order in which you use the four primes gives 24 upward paths. For 12 and 30, the gcd is 6 and the lcm is 60.",
    formula: String.raw`\tau(n)=\prod_{p\mid n}\bigl(v_p(n)+1\bigr)`,
    notation: "For positive n, τ counts divisors. The exponent of p in a divisor runs from zero to vₚ(n). Taking the smaller exponent at each prime gives the gcd, and taking the larger gives the lcm.",
    scope: "Only the connections and labels encode divisibility. A crossing without a point adds no route. Paper VI uses the same prime exponents to measure the image of multiplication by 12.",
    sources: [
      {
        label: "VI · §1 · Multiplication by 12",
        href: "/research/common-integral-images/section-1#display-1",
        record: "common-integral-images:equation:section-1-7f10f2b5f55a77da",
        page: 4,
      },
      {
        label: "V · Main Theorem B · Image defect",
        href: "/research/common-arithmetic-integers/section-4#theorem-B",
        record: "common-arithmetic-integers:theorem:B",
        page: 28,
      },
      companion(2),
    ],
    guidePage: 3,
  },
  {
    slug: "residues",
    name: "Residues",
    title: "The first split",
    question: "How long can 13 and 29 look identical?",
    intro: "Read each number one digit at a time, starting at the units. Each step refines the remainder. The paths separate as soon as a digit differs.",
    tryIt: "Choose Digit paths with A = 13, B = 29 and prime 2. Compare depths four and five. Try prime 3 next. In Addition, follow each carry to see how the sum builds up.",
    insight: "Both numbers leave remainder 13 modulo 16. At 32 they separate. In Matrix test at prime 2 and modulus 16, editing the top left entry raises the rank from one to two while all nine remainders stay fixed.",
    formula: String.raw`A\equiv B\pmod{p^k}\iff v_p(A-B)\ge k`,
    notation: "Depth k keeps the first k base-p digits. The exponent vₚ(A − B) counts how many agree, with infinite agreement when A = B.",
    scope: "Image size measures a different loss. At depth k, multiplication by A hides the smaller of k and vₚ(A) layers. The instrument knows the prime factors of its inputs. A finite list of tests alone can miss another prime.",
    sources: [
      {
        label: "III · §1.1 · The two matrices",
        href: "/research/fixed-prime/section-1#p-0001-b-10",
        record: "fixed-prime:equation:p-0001-b-10",
        page: 1,
      },
      {
        label: "III · Proposition 2.6 · The rank bound",
        href: "/research/fixed-prime/section-2#p-0008-b-05",
        record: "fixed-prime:proposition:2.6",
        page: 8,
      },
      {
        label: "VI · §1 · Successive depths",
        href: "/research/common-integral-images/section-1#display-2",
        record: "common-integral-images:equation:section-1-97e853b59fae95f9",
        page: 4,
      },
      companion(3),
    ],
    lab: { label: "Congruent matrices", href: "/arithmetic#congruence" },
    guidePage: 4,
  },
  {
    slug: "image",
    name: "Image",
    title: "Two grids, one index",
    question: "Can two maps miss the same number of points in different places?",
    intro: "Two outputs must share a single input. That requirement leaves stripes of possible pairs on the integer grid. Change the slope to see which pairs survive.",
    tryIt: "Set A = 12 and B = 5. Choose Full and Overlay. Compare a shared point with one belonging to only one grid. Now switch to Motion and then Saturate.",
    insight: "In a 12 by 12 tile, each grid occupies 12 points. To lie in both, a point must satisfy both divisibility tests. Subtracting them gives 12 dividing 4y, so only four rows contribute. The overlap is one third of either grid.",
    formula: String.raw`S_b(n)=\{(x,y)\in\mathbb Z^2:n\mid x+by\}`,
    notation: "The full modulus n is A. Compare slope b = 1 with b = B. Their overlap as a fraction of either grid is gcd(n, B − 1) divided by n, counted over a complete period.",
    scope: "Paper IV gives the slope-one example. The grid works for every B. Paper V compares ordered lines under the extra conditions A > 2 and gcd(A, B) = 1. For 12 and 5, Motion keeps only 3, since the exponent of 2 vanishes modulo 2. Saturation fills the grid.",
    sources: [
      {
        label: "IV · §1.1 · A shared input",
        href: "/research/integral-images/section-1#display-2",
        record: "integral-images:equation:section-1-f3816e6a0bad5d66",
        page: 2,
      },
      localType,
      findings(1),
      companion(5),
    ],
    lab: { label: "Literal integral image", href: "/arithmetic#literal-image" },
    guidePage: 8,
  },
  {
    slug: "scale",
    name: "Scale",
    title: "One fraction, many sizes",
    question: "How can a shrinking fraction grow at a prime?",
    intro: "The ordinary absolute value and each prime give different ways to measure a rational number. The bars show their logarithms, so you can add the contributions.",
    tryIt: "Set A = 12 and B = 30. Choose Powers and step to four. Compare the bars for 2, 5 and infinity. Switch to Constant and watch what happens to the rates as the step increases.",
    insight: "The fraction reduces to 2/5. Each multiplication makes the real size smaller, adds a factor of 2 upstairs and adds a factor of 5 downstairs. The gain at 5 exactly balances the two decreases.",
    formula: String.raw`\log |x|_\infty+\sum_p\log |x|_p=0`,
    notation: "For nonzero rational x, infinity means ordinary size. The contribution at p is −vₚ(x) log p. A prime in the denominator has negative exponent. Only finitely many primes contribute.",
    scope: "The product formula is exact. The bars rescale and logarithms are rounded. In Paper I, ring A requires zero denominator growth rate and ring O requires nonpositive real growth rate. For a constant sequence, both logarithms divided by the step tend to zero.",
    sources: [
      {
        label: "I · §2.1 · The two rings",
        href: "/research/sequence-fields/section-2#p-0006-b-04",
        record: "sequence-fields:equation:p-0006-b-04",
        page: 6,
      },
      {
        label: "I · Proposition 2.1 · The sequence field",
        href: "/research/sequence-fields/section-2#p-0006-b-07",
        record: "sequence-fields:proposition:2.1",
        page: 6,
      },
      companion(2),
    ],
    guidePage: 10,
  },
  {
    slug: "flags",
    name: "Flags",
    title: "A shared midpoint",
    question: "Where can three equally distant points share a midpoint?",
    intro: "A flag is a family of nested cuts. First measure a single intersection. Then compare whole flags made from two bits and their parity.",
    tryIt: "In Two cuts, set both thresholds to zero. Each cut keeps half the mass. Move just one threshold and follow the intersection. In XOR tripod, trace the path between any two tips through M.",
    insight: "The first bit, the second bit and the test that they differ give three flags. Each pair is distance D apart. The half-scaled joint flag M is exactly D/2 from all three. In a Euclidean triangle the opposite vertex would be farther away.",
    formula: String.raw`\mu(U_s\cap V_t)=\Pr(X\ge s)\Pr(Y\ge t)`,
    notation: "The two independent Gaussian scores X and Y have mean zero and variance log 2. Their cuts at s and t have joint mass ¼ at zero. The calculation includes tails beyond the visible surface.",
    scope: "Independence permits the product here. The tripod uses the distance between whole flags, with D = √(2 log 2). Its branch lengths describe these four points only.",
    sources: [
      {
        label: "II · Definition 2.5 · Real filtrations",
        href: "/research/measured-subspaces/section-2#p-0010-b-10",
        record: "measured-subspaces:definition:2.5",
        page: 10,
      },
      {
        label: "VI · Theorem E.2(ii) · Three flags",
        href: "/research/common-integral-images/appendix-e#theorem-E.2",
        record: "common-integral-images:theorem:E.2",
        page: 99,
      },
      companion(4),
    ],
    lab: { label: "Gaussian signs", href: "/arithmetic#gaussian" },
    guidePage: 11,
  },
  {
    slug: "rotation",
    name: "Rotation",
    title: "A turn measures depth",
    question: "What can grow when the vector stays the same length?",
    intro: "Two reflections turn a unit vector in five rational coordinates. Its orbit follows a circle. At every turn, the common denominator picks up another factor of the chosen prime.",
    tryIt: "Choose One prime with A = 12 and prime 3. At step nine, compare the exponent reached with the diagonal. Then select Joint angles with A = 2 and B = 168 and compare the two projections.",
    insight: "At step nine the denominator is 19,683. Multiplying by 12 reaches 3⁸ distinct residues, one power short of 3⁹. The missing power records the single factor of 3 in 12.",
    formula: String.raw`\begin{gathered}\Delta h=h(U_p^k G_e)-h(G_e)\\\Delta h=(\log p)\max(0,k-v_p(A))\end{gathered}`,
    notation: "Gₑ is the graph of multiplication by A with its output placed on the first of five axes. Turn the output k times by Uₚ. The graph height h rises by the natural log of the number of residues reached at depth k.",
    scope: "In Joint angles, A and B label return moduli for the identity map. Both 2 and 168 give projection ½ onto the start, even though the full denominators differ by a factor of 84. Each circle shows one angle.",
    sources: [
      {
        label: "VI · Theorem 11.1 · Prime returns",
        href: "/research/common-integral-images/section-11#theorem-11.1",
        record: "common-integral-images:theorem:11.1",
        page: 25,
      },
      {
        label: "VI · Equation (7) · Graph height",
        href: "/research/common-integral-images/section-11#eq-graph",
        record: "common-integral-images:equation:eq-graph",
        page: 25,
      },
      findings(8),
      companion(6),
    ],
    lab: { label: "Prime returns", href: "/arithmetic#prime-returns" },
    guidePage: 13,
  },
  {
    slug: "motion",
    name: "Motion",
    title: "One direction per prime",
    question: "Why does a prime shared by two coordinates count only once?",
    intro: "Imagine gluing opposite sides of the square. Each active prime adds one family of allowed fractional steps. A point represents a velocity up to integer translation.",
    tryIt: "Choose (A, B) with A = 12 and B = 30. In Velocities, step through 2, 3 and 5. Then set B = 5 and choose (A, Aᴮ) and Dual grid. Compare this with Motion in the Image instrument.",
    insight: "At 3, the counts in 12 and 30 give the pair (1, 1). The two coordinates move together, so there are three choices at this prime. The full tile has 2 × 3 × 5 = 30 classes.",
    formula: String.raw`\begin{gathered}\theta_p=(v_p(x),v_p(y))\bmod p\\{}[\Gamma:\mathbb Z^2]=\prod_{\theta_p\ne 0}p\end{gathered}`,
    notation: "At the torus point (x, y), add the step θₚ divided by p to the integer lattice for every nonzero pair. The resulting lattice Γ has a dual consisting of integer pairs that give whole numbers when paired with every step.",
    scope: "These are tangent directions. In the separate abc example, 1 + 3 = 4 gives minimum 4/6 with all prime factors and 4/3 under the stricter Euler condition. A calculation for one triple leaves the uniform bound open.",
    sources: [
      {
        label: "VI · Theorem 17.4 · Duality",
        href: "/research/common-integral-images/section-17#theorem-17.4",
        record: "common-integral-images:theorem:17.4",
        page: 52,
      },
      {
        label: "VI · Corollary 17.7 · Rational abc",
        href: "/research/common-integral-images/section-17#corollary-17.7",
        record: "common-integral-images:corollary:17.7",
        page: 56,
      },
      {
        label: "VI · Equation (23) · Active primes",
        href: "/research/common-integral-images/section-17#eq-activerad",
        record: "common-integral-images:equation:eq-activerad",
        page: 56,
      },
      findings(3),
      companion(7),
    ],
    guidePage: 15,
  },
  {
    slug: "marks",
    name: "Marks",
    title: "A walk that closes",
    question: "How many additions bring you back to the start?",
    intro: "Each bead stands for a divisor class on a curve over a finite field. Choose two marks and repeatedly add their difference. The first return to zero measures its order.",
    tryIt: "Select the first curve and Order. Set A = 31 and B = 12. Compare the walks at 3 and 5. Then lower A to 29 and see which walk gets shorter.",
    insight: "The original step is 19 copies of the generator. It takes 29 additions at 3 and 51 at 5 to close the walk. A step of 17 shares a factor with 51 and closes the second walk in just three additions.",
    formula: String.raw`\operatorname{ord}((A-B)P)=\frac{N}{\gcd(N,A-B)}`,
    notation: "P generates a cyclic group of N divisor classes. After k additions the coefficient of P is k(A − B). The first positive k for which N divides this coefficient gives the return time.",
    scope: "The circles show group addition. In Recover, the fixed comparisons distinguish residues modulo 1,479 on the first curve or 740 on the second. Adding that modulus to A leaves every reading unchanged.",
    sources: [
      {
        label: "VI · §21.2 · Order of a difference",
        href: "/research/common-integral-images/section-21#display-28",
        record: "common-integral-images:equation:section-21-c74dfb7ee343fa7b",
        page: 87,
      },
      {
        label: "VI · Theorem 21.2 · Marked periods",
        href: "/research/common-integral-images/section-21#theorem-21.2",
        record: "common-integral-images:theorem:21.2",
        page: 76,
      },
      {
        label: "V · Theorem A130.2 · Marked diagram",
        href: "/research/common-arithmetic-integers/appendix-a130#theorem-A130.2",
        record: "common-arithmetic-integers:theorem:A130.2",
        page: 2455,
      },
      findings(9),
      companion(8),
    ],
    guidePage: 18,
  },
  {
    slug: "signs",
    name: "Signs",
    title: "When four points cannot fit",
    question: "Can six exact distances rule out every Euclidean drawing?",
    intro: "Choose a sign at each odd prime. Reversing every sign together leaves the same class. For these two moduli there are four classes and six distances to compare.",
    tryIt: "Choose 210 and examine the tetrahedron edge-on. Switch to 330. The prime 11 replaces 7, lengthening only the longest pair of opposite edges. Compare the test value with zero.",
    insight: "The test is twice the squared distance that would separate the midpoints of the longest edges. At 210 it is barely positive. At 330 it is negative, which rules out a Euclidean realisation in any dimension.",
    formula: String.raw`\Delta=(\log 3)^2+(\log 5)^2-(\log p)^2`,
    notation: "Here p is 7 or 11. For each pair, take the larger fraction of overlapping grid points under the two global sign choices. Its negative logarithm is the distance. The three lengths are log 3, log 5 and log p.",
    scope: "Read lengths from the bars. The screen projection can shorten the edges at 210. At 330 the links only show which points form a pair. The obstruction concerns this particular distance, derived in Research Findings.",
    research: {
      paper: "two-geometries",
      title: "Two Geometries of Arithmetic Sign Classes",
      href: "/arithmetic/two-geometries",
      exhibits: [
        {label: "One reflection", href: "/arithmetic/two-geometries#one-reflection"},
        {label: "Two geometries at 2310", href: "/arithmetic/two-geometries#two-geometries"},
        {label: "When a Euclidean picture fails", href: "/arithmetic/two-geometries#euclidean-test"},
        {label: "The hidden prime", href: "/arithmetic/two-geometries#hidden-prime"},
      ],
    },
    sources: [
      findings(5),
      findings(4),
      findings(2),
      localType,
      {
        label: "Two Geometries · §1.3 · Origin in Signs",
        href: "/research/two-geometries/section-1#sub-1.3",
        page: 3,
      },
      {
        label: "Two Geometries · Proposition 2.3 · Sign orbit",
        href: "/research/two-geometries/section-2#proposition-2.3",
        record: "two-geometries:proposition:2.3",
        page: 4,
      },
      {
        label: "Two Geometries · Proposition 3.1 · Four points",
        href: "/research/two-geometries/section-3#proposition-3.1",
        record: "two-geometries:proposition:3.1",
        page: 5,
      },
      {
        label: "Two Geometries · (4.1) · Midpoint test",
        href: "/research/two-geometries/section-4#eq-4.1",
        record: "two-geometries:equation:eq-4.1",
        page: 6,
      },
      {
        label: "Two Geometries · Theorem 5.1 · Inertia",
        href: "/research/two-geometries/section-5#theorem-5.1",
        record: "two-geometries:theorem:5.1",
        page: 8,
      },
      {
        label: "Two Geometries · Theorem 7.1 · Full quotient",
        href: "/research/two-geometries/section-7#theorem-7.1",
        record: "two-geometries:theorem:7.1",
        page: 14,
      },
      {
        label: "Two Geometries · (8.1) · Eight classes",
        href: "/research/two-geometries/section-8#eq-8.1",
        record: "two-geometries:equation:eq-8.1",
        page: 18,
      },
      {
        label: "Two Geometries · Proposition 8.1 · Positive powers",
        href: "/research/two-geometries/section-8#proposition-8.1",
        record: "two-geometries:proposition:8.1",
        page: 19,
      },
      {
        label: "Two Geometries · Proposition 9.1 · Visible prime powers",
        href: "/research/two-geometries/section-9#proposition-9.1",
        record: "two-geometries:proposition:9.1",
        page: 20,
      },
      {
        label: "Two Geometries · Proposition 9.2 · Hidden prime",
        href: "/research/two-geometries/section-9#proposition-9.2",
        record: "two-geometries:proposition:9.2",
        page: 20,
      },
    ],
    guidePage: 20,
  },
  {
    slug: "tensors",
    name: "Tensors",
    title: "The missing cycle",
    question: "Can every separate cut agree while the full arrays differ?",
    intro: "Each numbered link gives one entry in a three-dimensional array. Its two ends supply the first two coordinates and its number supplies the third. Each array has eight ones.",
    tryIt: "Set A = B = 1 with angle 60°. In Triples, follow the loop through rows five and six on the left. Look for a loop on the right. Now compare Cut 1, Cut 2 and Cut 3.",
    insight: "Every cut permits its own sorting of rows and columns. All three comparisons match. A single relabelling across the three sites would have to preserve the four-cycle, which occurs only on the left.",
    formula: String.raw`L_*-R_*=(2-2^{A/g})(2-2^{B/g})>0`,
    notation: "The triangle has sides A and B enclosing the chosen angle, and g is half its perimeter. Both sides are shorter than g. The gap between the exponential geometric values is about 0.170238 in the equilateral case.",
    scope: "The two bare price differences D in Paper VI are both zero. The geometric gap above measures something else. The full reconstruction theorem uses a family of comparisons with additional tests.",
    sources: [
      {
        label: "VI · Theorem 13.1 · Step 1",
        href: "/research/common-integral-images/section-13#theorem-13.1",
        record: "common-integral-images:theorem:13.1",
        page: 33,
      },
      companion(11),
    ],
    lab: { label: "Local reconstruction", href: "/arithmetic#local-reconstruction" },
    guidePage: 22,
  },
]
