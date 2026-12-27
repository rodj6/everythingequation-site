"use client";

/**
 * A plate that follows a list of links. Put it beside links that carry
 * `data-world`: the link under the pointer, the focused one, or (while
 * scrolling) the one nearest the middle of the window turns the plate to its
 * section and is marked `data-lit`. The plate waits until the reader has
 * settled on a link: scrolling past nine of them must not fetch nine plates.
 *
 * `whenSeen` borrows the page's one live plate only while this place is in the
 * window, for pages whose opening has a plate too.
 */
import { useEffect, useRef, useState } from "react";
import { stillOf, type WorldName } from "@/shadow/worlds";
import Plate from "./plate";

export default function TurningPlate({ first, className = "", whenSeen = false }: { first: WorldName; className?: string; whenSeen?: boolean }) {
  const here = useRef<HTMLDivElement>(null);
  const [world, setWorld] = useState<WorldName>(first);
  const [seen, setSeen] = useState(!whenSeen);
  useEffect(() => {
    if (!whenSeen || !here.current) return;
    const watch = new IntersectionObserver(([entry]) => setSeen(!!entry?.isIntersecting), { rootMargin: "120px" });
    watch.observe(here.current);
    return () => watch.disconnect();
  }, [whenSeen]);
  useEffect(() => {
    const links = [...(here.current?.parentElement?.querySelectorAll<HTMLElement>("a[data-world]") ?? [])];
    let held = false, raf = 0, wait = 0;
    const light = (link: HTMLElement | undefined) => {
      if (!link || link.dataset.lit === "") return;
      for (const other of links) delete other.dataset.lit;
      link.dataset.lit = "";
      window.clearTimeout(wait); wait = window.setTimeout(() => setWorld(link.dataset.world as WorldName), held ? 60 : 170);
    };
    // Cards that stack while scrolling leave earlier links in place, underneath.
    const uncovered = (link: HTMLElement, box: DOMRect) => { const top = document.elementFromPoint(box.left + Math.min(box.width / 2, 40), (box.top + box.bottom) / 2); return !top || link.contains(top); };
    const nearest = () => {
      raf = 0; if (held) return;
      const middle = window.innerHeight * (window.innerWidth < 900 ? 0.66 : 0.5);
      let best: HTMLElement | undefined, gap = window.innerHeight * 0.5;
      for (const link of links) { const box = link.getBoundingClientRect(), d = Math.abs((box.top + box.bottom) / 2 - middle); if (d < gap && uncovered(link, box)) { gap = d; best = link; } }
      light(best);
    };
    const scroll = () => { held = false; if (!raf) raf = requestAnimationFrame(nearest); };
    const point = (event: Event) => { if ((event as PointerEvent).pointerType === "touch") return; held = true; light(event.currentTarget as HTMLElement); };
    for (const link of links) { link.addEventListener("pointerenter", point); link.addEventListener("focus", point); }
    window.addEventListener("scroll", scroll, { passive: true }); nearest();
    return () => { cancelAnimationFrame(raf); window.clearTimeout(wait); window.removeEventListener("scroll", scroll); for (const link of links) { link.removeEventListener("pointerenter", point); link.removeEventListener("focus", point); } };
  }, []);
  return <div ref={here} className={className} aria-hidden="true">{seen ? <Plate world={world} />
    // eslint-disable-next-line @next/next/no-img-element
    : <div className="plate"><img className="plate-still" src={stillOf(world)} alt="" width={960} height={960} loading="lazy" decoding="async" /></div>}</div>;
}
