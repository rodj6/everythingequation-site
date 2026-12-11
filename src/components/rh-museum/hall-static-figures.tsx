/**
 * The static figures of the proof tour (Room 7). Server components: plain SVG, no script.
 * The interactive figures are in hall-figures.tsx.
 */
import type { ReactNode } from "react";

const serif = { fontFamily: "var(--font-serif)" } as const;
const sans = { fontFamily: "var(--font-sans)" } as const;
const mono = { fontFamily: "var(--font-mono)" } as const;

export function HalfPlaneFigure({ mirrorStation }: { mirrorStation: number }) {
  return (
    <figure className="rhm-figure is-wide">
      <svg viewBox="0 0 560 300" role="img" aria-label="The complex plane near the critical strip. The region to the right of real part 1 has been known to be free of zeros since 1896. The proof clears the region between real part one half and 1.">
        <rect x="400" y="20" width="150" height="230" fill="hsl(var(--rhm-stone) / 0.08)" />
        <rect x="270" y="20" width="130" height="230" fill="hsl(var(--rhm-amber) / 0.14)" />
        <line x1="140" y1="20" x2="140" y2="250" stroke="hsl(var(--rhm-edge))" />
        <line x1="400" y1="20" x2="400" y2="250" stroke="hsl(var(--rhm-stone-dim))" strokeDasharray="5 4" />
        <line x1="270" y1="12" x2="270" y2="258" stroke="hsl(var(--rhm-cyan))" strokeWidth="2.2" />
        <line x1="20" y1="250" x2="550" y2="250" stroke="hsl(var(--rhm-stone-dim))" />
        {[[140, "0"], [270, "1/2"], [400, "1"]].map(([x, label]) => <text key={label as string} x={x as number} y="274" textAnchor="middle" fontSize="14" fill="hsl(var(--rhm-stone))" style={mono}>{label}</text>)}
        <text x="545" y="274" textAnchor="end" fontSize="12" fill="hsl(var(--rhm-stone-dim))" style={sans}>real part of s</text>
        <text x="475" y="120" textAnchor="middle" fontSize="13" fill="hsl(var(--rhm-stone))" style={sans}>no zeros here:</text>
        <text x="475" y="138" textAnchor="middle" fontSize="13" fill="hsl(var(--rhm-stone))" style={sans}>known since 1896</text>
        <text x="335" y="112" textAnchor="middle" fontSize="13" fill="hsl(var(--rhm-amber-pale))" style={sans}>the proof</text>
        <text x="335" y="130" textAnchor="middle" fontSize="13" fill="hsl(var(--rhm-amber-pale))" style={sans}>clears this</text>
        <path d="M392 160 H286 m10 -7 l-10 7 l10 7" fill="none" stroke="hsl(var(--rhm-amber))" strokeWidth="1.8" />
        <text x="205" y="120" textAnchor="middle" fontSize="13" fill="hsl(var(--rhm-stone-dim))" style={sans}>left half:</text>
        <text x="205" y="138" textAnchor="middle" fontSize="13" fill="hsl(var(--rhm-stone-dim))" style={sans}>station {mirrorStation}</text>
        <text x="270" y="40" textAnchor="middle" fontSize="12" fill="hsl(var(--rhm-cyan-pale))" style={sans} dx="-48">critical line</text>
        {[62, 96, 148, 176, 214].map((y) => <circle key={y} cx="270" cy={y} r="3.5" fill="hsl(var(--rhm-cyan))" />)}
      </svg>
      <figcaption>The wall at real part 1 has stood since Hadamard and de la Vallée Poussin. The proof moves it to ½. The dots are zeros, where they have always been found.</figcaption>
    </figure>
  );
}

export function ScalesFigure() {
  const rungs = [
    { y: 232, name: "log log b", note: "above every fixed constant" },
    { y: 178, name: "log x", note: "at least 100 times the rung below" },
    { y: 124, name: "log x₁", note: "at least a million times the rung below" },
    { y: 70, name: "log b", note: "at least a million times the rung below" },
  ];
  return (
    <figure className="rhm-figure is-wide">
      <svg viewBox="0 0 560 290" role="img" aria-label="A ladder of four scales, each vastly larger than the one below it: log log b, then log x, then log x one, then log b. The chain of lifts has about the square root of x steps and the unitary groups have rank about x to the fifth power.">
        <line x1="70" y1="40" x2="70" y2="252" stroke="hsl(var(--rhm-stone-dim))" strokeWidth="1.5" />
        <path d="M70 34 l-6 12 h12z" fill="hsl(var(--rhm-stone-dim))" />
        {rungs.map((rung, i) => (
          <g key={rung.name}>
            <line x1="58" y1={rung.y} x2="300" y2={rung.y} stroke={i === 1 ? "hsl(var(--rhm-cyan))" : "hsl(var(--rhm-amber))"} strokeWidth="2" />
            <text x="96" y={rung.y - 9} fontSize="17" fill="hsl(var(--rhm-paper))" style={{ ...serif, fontStyle: "italic" }}>{rung.name}</text>
            <text x="312" y={rung.y + 4} fontSize="12" fill="hsl(var(--rhm-stone))" style={sans}>{rung.note}</text>
          </g>
        ))}
        <text x="24" y="150" fontSize="11" fill="hsl(var(--rhm-stone-dim))" style={mono} transform="rotate(-90 24 150)" textAnchor="middle">LARGER</text>
        <text x="96" y="276" fontSize="12" fill="hsl(var(--rhm-cyan-pale))" style={sans}>x is the scale at which primes are counted. Lift chain: about √x steps. Rank: about x⁵.</text>
      </svg>
      <figcaption>The final inequalities of the proof are comparisons between these rungs. The gaps are so large that error terms from one rung vanish against the next.</figcaption>
    </figure>
  );
}

export function ShortFormsFigure() {
  return (
    <figure className="rhm-figure is-wide">
      <svg viewBox="0 0 560 220" role="img" aria-label="The exponent in Theorem A drawn as a bar: a long block for the main height, a notch cut out of its end for m times rem, the non-split prime term, and a thin block added for the error budget.">
        <text x="20" y="34" fontSize="12" fill="hsl(var(--rhm-stone))" style={mono}>LOG OF THE SQUARED LENGTH OF A ROW FROM THEOREM A, AT MOST</text>
        <rect x="20" y="58" width="430" height="46" fill="hsl(var(--rhm-amber) / 0.5)" stroke="hsl(var(--rhm-amber))" />
        <text x="205" y="87" textAnchor="middle" fontSize="16" fill="hsl(var(--rhm-paper))" style={{ ...serif, fontStyle: "italic" }}>h main</text>
        <rect x="372" y="58" width="78" height="46" fill="hsl(var(--rhm-night))" stroke="hsl(var(--rhm-rose))" strokeDasharray="5 4" />
        <text x="411" y="86" textAnchor="middle" fontSize="13" fill="hsl(var(--rhm-rose))" style={sans}>− m·rem</text>
        <rect x="450" y="58" width="26" height="46" fill="hsl(var(--rhm-stone) / 0.3)" stroke="hsl(var(--rhm-stone))" />
        <path d="M411 112 v26" stroke="hsl(var(--rhm-rose))" />
        <text x="411" y="154" textAnchor="middle" fontSize="12.5" fill="hsl(var(--rhm-paper))" style={sans}>the discount: weight of the primes that</text>
        <text x="411" y="171" textAnchor="middle" fontSize="12.5" fill="hsl(var(--rhm-paper))" style={sans}>do not split, beyond what was expected</text>
        <path d="M463 58 v-14" fill="none" stroke="hsl(var(--rhm-stone))" />
        <text x="540" y="40" textAnchor="end" fontSize="12" fill="hsl(var(--rhm-stone))" style={sans}>error budget</text>
        <text x="20" y="134" fontSize="12.5" fill="hsl(var(--rhm-amber-pale))" style={sans}>the main height: one fixed number,</text>
        <text x="20" y="151" fontSize="12.5" fill="hsl(var(--rhm-amber-pale))" style={sans}>the same in Theorems A and C</text>
      </svg>
      <figcaption>Not to scale. The notch is the part of the exponent that survives the cancellation. It is where the non-split primes up to x are read off.</figcaption>
    </figure>
  );
}

export function FillingFigure() {
  const cells: ReactNode[] = [];
  for (let row = 0; row < 8; row++) for (let col = 0; col < 25; col++) {
    const index = row * 25 + col;
    const filled = index < 198;
    cells.push(<rect key={index} x={20 + col * 20.8} y={46 + row * 20.8} width="17.8" height="17.8" rx="1.5" fill={filled ? `hsl(var(--rhm-amber) / ${0.28 + 0.5 * ((index * 37) % 11) / 11})` : "hsl(var(--rhm-night))"} stroke={filled ? "none" : "hsl(var(--rhm-rose))"} strokeDasharray={filled ? undefined : "3 3"} />);
  }
  return (
    <figure className="rhm-figure is-wide">
      <svg viewBox="0 0 560 250" role="img" aria-label="The row space drawn as a grid of cells. Almost all of the cells are filled by the images of a few translates. A small sliver at the end, a fraction four over b squared of the whole, is left unfilled.">
        <text x="20" y="30" fontSize="12" fill="hsl(var(--rhm-stone))" style={mono}>THE ROW SPACE, ONE CELL PER DIMENSION</text>
        {cells}
        <text x="20" y="236" fontSize="12.5" fill="hsl(var(--rhm-amber-pale))" style={sans}>filled by the images of a few translates</text>
        <text x="540" y="236" textAnchor="end" fontSize="12.5" fill="hsl(var(--rhm-rose))" style={sans}>the sliver left over: at most 4 / b² of the whole</text>
      </svg>
      <figcaption>Schematic. In the proof the unfilled share, 4/b², is far too small to draw: b is the largest of the three scales.</figcaption>
    </figure>
  );
}

export function CeilingFigure() {
  let path = "";
  for (let i = 0; i <= 300; i++) {
    const t = i / 300;
    const x = 40 + t * 500;
    const ceiling = 60 + 96 * (1 - Math.exp(-3.2 * t));
    const wiggle = (Math.sin(t * 31) * 0.55 + Math.sin(t * 13.7 + 1) * 0.45) * 30 * Math.exp(-1.2 * t) + 34 + 26 * Math.sin(t * 5.1 + 2) * Math.exp(-t);
    path += `${i === 0 ? "M" : "L"}${x.toFixed(1)},${(ceiling + Math.max(4, wiggle)).toFixed(1)}`;
  }
  let ceilingPath = "";
  for (let i = 0; i <= 100; i++) { const t = i / 100; ceilingPath += `${i === 0 ? "M" : "L"}${(40 + t * 500).toFixed(1)},${(60 + 96 * (1 - Math.exp(-3.2 * t))).toFixed(1)}`; }
  return (
    <figure className="rhm-figure is-wide">
      <svg viewBox="0 0 560 250" role="img" aria-label="A schematic graph. A ceiling curve falls toward zero as x grows. The remainder R wanders below it and never rises above it. There is no curve bounding it from below.">
        <line x1="40" y1="156" x2="540" y2="156" stroke="hsl(var(--rhm-stone) / 0.35)" />
        <text x="544" y="160" fontSize="11" fill="hsl(var(--rhm-stone-dim))" style={mono}>0</text>
        <path d={ceilingPath} fill="none" stroke="hsl(var(--rhm-amber))" strokeWidth="2" />
        <path d={path} fill="none" stroke="hsl(var(--rhm-cyan))" strokeWidth="1.8" />
        <text x="150" y="62" fontSize="13" fill="hsl(var(--rhm-amber-pale))" style={sans}>the ceiling, falling like a power of x just above −½</text>
        <text x="536" y="226" textAnchor="end" fontSize="13" fill="hsl(var(--rhm-cyan-pale))" style={sans}>the remainder R: free to dip, never to rise above the ceiling</text>
        <text x="40" y="244" fontSize="12" fill="hsl(var(--rhm-stone-dim))" style={sans}>x →</text>
      </svg>
      <figcaption>Schematic. The main inequality bounds the surplus of non-split primes and is silent about a deficit: a ceiling with no floor.</figcaption>
    </figure>
  );
}


/** Station 7: two volume ratios whose product is the constant 1. */
export function DeterminantFigure() {
  return (
    <figure className="rhm-figure is-wide">
      <svg viewBox="0 0 560 270" role="img" aria-label="Two boxes. The upper one is the ratio of the twisted volume to the untwisted volume, bounded above by the one-determinant lemma. The lower one is the inverse ratio, bounded above by Galois theory. Their product is the constant 1, whose height cannot be negative.">
        <rect x="30" y="26" width="500" height="74" rx="4" fill="hsl(var(--rhm-cyan) / 0.1)" stroke="hsl(var(--rhm-cyan))" />
        <text x="46" y="50" fontSize="11.5" fill="hsl(var(--rhm-cyan-pale))" style={mono}>STEP 2 · ONE DETERMINANT, INTEGRAL RECOMBINATIONS</text>
        <text x="46" y="80" fontSize="17" fill="hsl(var(--rhm-paper))" style={{ ...serif, fontStyle: "italic" }}>z(θ) / z(1)</text>
        <text x="514" y="80" textAnchor="end" fontSize="13" fill="hsl(var(--rhm-stone))" style={sans}>height at most  V + 2δ + d_R · b</text>
        <text x="280" y="124" textAnchor="middle" fontSize="20" fill="hsl(var(--rhm-amber))" style={serif}>×</text>
        <rect x="30" y="136" width="500" height="74" rx="4" fill="hsl(var(--rhm-amber) / 0.1)" stroke="hsl(var(--rhm-amber))" />
        <text x="46" y="160" fontSize="11.5" fill="hsl(var(--rhm-amber-pale))" style={mono}>STEP 1 · VOLUME FACTORISATION, FIT TWISTS, LIFT-VOLUME RATIOS</text>
        <text x="46" y="190" fontSize="17" fill="hsl(var(--rhm-paper))" style={{ ...serif, fontStyle: "italic" }}>z(1)² / z(θ)²</text>
        <text x="514" y="190" textAnchor="end" fontSize="13" fill="hsl(var(--rhm-stone))" style={sans}>height at most  2 d_R (2ℬ log b − h main)</text>
        <text x="280" y="244" textAnchor="middle" fontSize="15" fill="hsl(var(--rhm-paper))" style={sans}>square the first, multiply: the constant family 1, and the height of 1 is at least 0</text>
      </svg>
      <figcaption>The whole of Theorem C in one picture. Here z(ϑ) is the squared volume of the lift chain twisted by ϑ, and θ is a twist chosen for each prime and embedding. Neither bound alone says much. Together they trap the main height.</figcaption>
    </figure>
  );
}
