"use client";

/**
 * A tab hung on a part of the bench: the way into its exhibit from the picture
 * itself. An ordinary link, so it also works before (or without) scripts.
 */
import { useEffect, useRef, type ReactNode } from "react";
import type { GlassBus } from "@/atlas/optics/bus";
import { projectPoint, type Vec3 } from "@/atlas/optics/views";

export default function BenchTab({ bus, at, href, onOpen, lab, kind = "action", rest, covered = 0, children }: {
  bus: GlassBus; at: Vec3; href?: string; onOpen?: () => void; lab?: string; kind?: "action" | "note";
  /** Where it stands before anything has been measured: left and top in percent. */
  rest: [number, number];
  /** Share of the picture's height taken by controls at its foot. */
  covered?: number;
  children: ReactNode;
}) {
  const tab = useRef<HTMLDivElement>(null);
  const [x, y, z] = at;
  useEffect(() => {
    const place = () => {
      const element = tab.current;
      if (!element || !bus.frame) return;
      const { projection } = bus.frame;
      const p = projectPoint(projection, [x, y, z]);
      const w = element.offsetWidth, h = element.offsetHeight;
      const left = Math.min(Math.max(p.x - w / 2, 8), projection.width - w - 8);
      const top = Math.min(Math.max(p.y, 8), projection.height * (1 - covered) - h - 8);
      element.style.left = "0";
      element.style.top = "0";
      element.style.transform = `translate3d(${left.toFixed(1)}px, ${top.toFixed(1)}px, 0)`;
      element.dataset.led = Math.abs(left + w / 2 - p.x) < 2 && Math.abs(top - p.y) < 2 ? "true" : "false";
    };
    place();
    return bus.subscribe(place);
  }, [bus, covered, x, y, z]);
  return (
    <div ref={tab} className={`bench-tab is-${kind}`} style={{ left: `${rest[0]}%`, top: `${rest[1]}%` }}>
      {href ? (
        <a href={href} data-open-lab={lab} onClick={(event) => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0 || !onOpen) return;
          event.preventDefault();
          onOpen();
        }}>{children}</a>
      ) : <span>{children}</span>}
    </div>
  );
}
