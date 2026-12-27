"use client";

/**
 * Drawing on glass. A sheet is an ordinary drawing laid on one surface of the
 * instrument in exact perspective; a point is an upright label that follows a
 * spot on a surface. Both write straight to the element: this runs every frame.
 *
 * Coordinates: the centre of the surface is (0, 0), its rim is at 1, x runs to
 * the right and y downward, as in SVG.
 */
import { useEffect, useRef, type ReactNode } from "react";
import type { GlassBus, GlassFrame } from "@/atlas/optics/bus";
import { projectPoint, surface, surfaceMatrix, surfacePoint, type SurfaceId } from "@/atlas/optics/views";
import { onDial } from "./dial-geometry";

export { dialArc, onDial } from "./dial-geometry";

const SIZE = 960;
const appear = (id: SurfaceId, frame: GlassFrame) => {
  if (id === "plate") return Math.max(0, (frame.blank - 0.35) / 0.65);
  if (id === "near" || id === "far") return Math.max(0, (frame.blank - 0.5) * 2);
  return Math.max(0, (frame.glass - 0.72) / 0.28);
};

export function GlassSheet({ bus, on, reach = 1.02, label, children }: { bus: GlassBus; on: SurfaceId; reach?: number; /** What the drawing shows; omit when the words are elsewhere. */ label?: string; children: ReactNode }) {
  const sheet = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const place = () => {
      const { frame } = bus;
      if (!sheet.current || !frame) return;
      const opacity = appear(on, frame);
      sheet.current.style.opacity = opacity.toFixed(3);
      sheet.current.style.visibility = opacity > 0 ? "visible" : "hidden";
      if (opacity > 0) sheet.current.style.transform = surfaceMatrix(frame.projection, surface(on, frame.leaves), SIZE, reach);
    };
    place();
    return bus.subscribe(place);
  }, [bus, on, reach]);
  return (
    <div ref={sheet} className="glass-sheet" style={{ width: SIZE, height: SIZE }} aria-hidden={label ? undefined : true}>
      <svg viewBox={`${-reach} ${-reach} ${2 * reach} ${2 * reach}`} width={SIZE} height={SIZE} role={label ? "img" : undefined} aria-label={label}>{children}</svg>
    </div>
  );
}

export function GlassPoint({ bus, on, x, y, anchor = "centre", className = "", children }: {
  bus: GlassBus; on: SurfaceId; x: number; y: number;
  /** Which part of the label sits on the spot. */
  anchor?: "centre" | "left" | "right" | "above" | "below";
  className?: string; children: ReactNode;
}) {
  const point = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const place = () => {
      const { frame } = bus;
      const element = point.current;
      if (!element || !frame) return;
      const opacity = appear(on, frame);
      element.style.opacity = opacity.toFixed(3);
      element.style.visibility = opacity > 0.05 ? "visible" : "hidden";
      if (opacity <= 0.05) return;
      const at = projectPoint(frame.projection, surfacePoint(surface(on, frame.leaves), x, -y));
      const w = element.offsetWidth, h = element.offsetHeight;
      const dx = anchor === "left" ? 0 : anchor === "right" ? w : w / 2;
      const dy = anchor === "above" ? h : anchor === "below" ? 0 : h / 2;
      // Labels stay inside the picture even when their spot is near its edge.
      const left = Math.min(Math.max(at.x - dx, 4), Math.max(4, frame.projection.width - w - 4));
      const top = Math.min(Math.max(at.y - dy, 4), Math.max(4, frame.projection.height - h - 4));
      element.style.transform = `translate3d(${left.toFixed(1)}px, ${top.toFixed(1)}px, 0)`;
    };
    place();
    const observer = new ResizeObserver(place);
    if (point.current) observer.observe(point.current);
    const stop = bus.subscribe(place);
    return () => { stop(); observer.disconnect(); };
  }, [bus, on, x, y, anchor]);
  return <div ref={point} className={`glass-point ${className}`}>{children}</div>;
}

/** The engraved ring of stops shared by the dial exhibits. */
export function DialRing({ radius = 0.93, stops = 16, numbers = true, dim = false }: { radius?: number; stops?: number; numbers?: boolean; dim?: boolean }) {
  return (
    <g className="dial-ring" opacity={dim ? 0.45 : 1}>
      <circle r={radius} className="dial-line" />
      {Array.from({ length: stops }, (_, stop) => {
        const a = onDial(stop, radius, stops), b = onDial(stop, radius - (stop % 4 === 0 ? 0.075 : 0.045), stops), n = onDial(stop, radius - 0.135, stops);
        return (
          <g key={stop}>
            <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} className="dial-line" strokeWidth={stop === 0 ? 0.013 : 0.006} />
            {numbers ? <text x={n.x} y={n.y} className={stop % 4 ? "dial-number" : "dial-number is-quarter"}>{stop}</text> : null}
          </g>
        );
      })}
    </g>
  );
}
