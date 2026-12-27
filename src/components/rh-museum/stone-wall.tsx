"use client";
/** The granite behind every museum page. The light on it is drawn by wall.ts after the page has loaded; decoration only. */
import { useEffect, useRef } from "react";

export default function StoneWall() {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let stop: (() => void) | null = null, left = false;
    const begin = () => { void import("./wall").then(({ lightWall }) => { const wall = host.current, root = wall?.parentElement; if (!left && wall && root) stop = lightWall(root, wall); }); };
    if (document.readyState === "complete") begin(); else window.addEventListener("load", begin, { once: true });
    return () => { left = true; window.removeEventListener("load", begin); stop?.(); };
  }, []);
  return <div ref={host} className="rhm-wall" aria-hidden="true" />;
}
