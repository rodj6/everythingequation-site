"use client";

/**
 * THE PLATE: a brass-ringed disc in space that catches the shadow of the one
 * thread (src/shadow). A finished still is always there first; the live
 * picture takes its place when the device can draw it. Decoration only, so it
 * is hidden from assistive technology.
 */
import { useEffect, useRef } from "react";
import { hold } from "@/shadow/director";
import { stillOf, type WorldName } from "@/shadow/worlds";

export default function Plate({ world, className = "", view, gone = 0 }: { world: WorldName; className?: string; view?: [number, number]; gone?: number }) {
  const host = useRef<HTMLDivElement>(null);
  const held = useRef<ReturnType<typeof hold> | null>(null);
  useEffect(() => {
    if (!host.current) return;
    const mine = hold(host.current, world, view, gone); held.current = mine;
    return () => { mine.release(); held.current = null; };
    // The section may change while the plate stays: that is what turns it.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => { held.current?.face(world); }, [world]);
  const [x, y] = view ?? [0, 0];
  useEffect(() => { held.current?.from([x, y], gone); }, [x, y, gone]);
  return (
    <div ref={host} className={`plate ${className}`} aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="plate-still" src={stillOf(world)} alt="" width={960} height={960} decoding="async" />
    </div>
  );
}
