/**
 * THE FILAMENT LAMP on the About page. The filament is the page's own shadow,
 * the fingerprint, drawn as one wire. Light runs along the wire as you read,
 * and by the end of the page the whole print is lit.
 *
 * Two photographs of the same lamp (off and on) were made in Blender
 * (lib_lamp.py, lib_lamp_pack.py); the line drawn over them is the same thread, computed here from
 * src/shadow/threads.ts, so it lies exactly on the wire. Decoration only.
 */
import { thread } from "@/shadow/threads";

function wire(): string {
  const at = thread("print"), n = at.length / 3, out: string[] = [];
  for (let i = 0; i < n; i += 5) out.push(`${Math.round(at[i * 3] * 1000)} ${Math.round(-at[i * 3 + 1] * 1000)}`);
  return `M${out.join("L")}`;
}

/** The lamp on clear ground. AVIF keeps the soft edge of the light at half the weight; WebP for browsers without it. */
function Photograph({ of }: { of: "off" | "on" }) {
  return (
    <picture className={`lamp-${of}`}>
      <source srcSet={`/shadow/v2/lib-lamp-${of}.avif`} type="image/avif" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/shadow/v2/lib-lamp-${of}.webp`} alt="" width={760} height={1035} loading="lazy" decoding="async" />
    </picture>
  );
}

export default function FilamentLamp() {
  const d = wire();
  return (
    <div className="lamp" aria-hidden="true">
      <div className="lamp-hang">
        <div className="lamp-glass">
          <Photograph of="off" />
          <Photograph of="on" />
          <svg viewBox="-1450 -2605 2900 3950" fill="none">
            <defs><path id="lamp-wire" d={d} pathLength={1} /></defs>
            <use href="#lamp-wire" className="lamp-halo" />
            <use href="#lamp-wire" className="lamp-core" />
            <use href="#lamp-wire" className="lamp-head" />
          </svg>
        </div>
      </div>
    </div>
  );
}
