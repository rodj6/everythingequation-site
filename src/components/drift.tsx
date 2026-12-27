"use client";

/** Gives its parent the pointer's position as --px and --py (-1..1), eased, so layers at different depths can drift past each other. */
import { useEffect, useRef } from "react";

export default function Drift() {
  const mark = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const host = mark.current?.parentElement;
    if (!host || !window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;
    let raf = 0, x = 0, y = 0, tx = 0, ty = 0;
    const step = () => {
      x += (tx - x) * 0.06; y += (ty - y) * 0.06;
      host.style.setProperty("--px", x.toFixed(4)); host.style.setProperty("--py", y.toFixed(4));
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.002 ? requestAnimationFrame(step) : 0;
    };
    const move = (event: PointerEvent) => { tx = (event.clientX / window.innerWidth) * 2 - 1; ty = (event.clientY / window.innerHeight) * 2 - 1; if (!raf) raf = requestAnimationFrame(step); };
    host.addEventListener("pointermove", move, { passive: true });
    return () => { host.removeEventListener("pointermove", move); cancelAnimationFrame(raf); };
  }, []);
  return <span ref={mark} hidden />;
}
