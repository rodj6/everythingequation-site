/** Plain geometry of a dial: used by the drawings on the glass and by the written-out page. */

/** A spot on a sixteen-stop dial: clockwise from the top. */
export const onDial = (stop: number, radius: number, stops = 16): { x: number; y: number } => {
  const a = (stop / stops) * Math.PI * 2;
  return { x: Math.sin(a) * radius, y: -Math.cos(a) * radius };
};

/** An arc from one stop clockwise to another, as an SVG path. A full circle is allowed. */
export function dialArc(from: number, to: number, radius: number, stops = 16): string {
  const span = Math.max(0, to - from);
  if (span <= 0) return "";
  const a = onDial(from, radius, stops);
  const middle = onDial(from + span / 2, radius, stops);
  const b = onDial(to, radius, stops);
  const large = span / 2 > stops / 2 ? 1 : 0;
  const f = (value: number) => value.toFixed(4);
  return `M${f(a.x)} ${f(a.y)}A${radius} ${radius} 0 ${large} 1 ${f(middle.x)} ${f(middle.y)}A${radius} ${radius} 0 ${large} 1 ${f(b.x)} ${f(b.y)}`;
}
