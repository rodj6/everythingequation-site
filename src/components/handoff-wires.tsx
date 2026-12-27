/**
 * HANDOFF WIRES on the Research Map: one wire for every handoff that the text
 * beside each paper states, and no others. Paper 1 "hands the descent criterion
 * to Paper 2 and Paper 3", so there is a wire from 1 to 2 and one from 1 to 3.
 * If the wording of `handoff` in src/app/research-map/page.tsx changes, change
 * this list with it. Decoration: the text already says all of it.
 */
const handoffs: Array<[number, number]> = [
  [1, 2], [1, 3], [1, 6],
  [2, 3],
  [3, 4], [3, 5], [3, 6],
  [4, 5], [4, 6],
  [5, 6], [5, 7],
  [6, 7],
];

export default function HandoffWires() {
  return (
    <svg className="wires" aria-hidden="true" viewBox="0 0 100 700" preserveAspectRatio="none" fill="none">
      {handoffs.map(([a, b]) => {
        const span = b - a, y0 = a * 100 - 50 + 2 + span * 2, y1 = b * 100 - 50 - 2 - span * 2, x = 4 + span * 19;
        return <path key={`${a}-${b}`} className={`wire from-${a} to-${b}`} d={`M0 ${y0}C${x} ${y0} ${x} ${y0 + 12 * span} ${x} ${(y0 + y1) / 2}S${x} ${y1} 0 ${y1}`} />;
      })}
    </svg>
  );
}
