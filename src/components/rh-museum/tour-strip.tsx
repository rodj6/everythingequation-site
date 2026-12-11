"use client";
/** The strip that follows a visitor down a tour: every station, with the one in view marked. */
import { useEffect, useState } from "react";

export default function TourStrip({ stations, label }: { stations: Array<{ id: string; title: string }>; label: string }) {
  const [current, setCurrent] = useState(stations[0]?.id ?? "");
  useEffect(() => {
    const elements = stations.map((station) => document.getElementById(station.id)).filter((element): element is HTMLElement => element !== null);
    if (!elements.length) return;
    let frame = 0;
    // The station in view is the last one whose top edge has passed the reading line under the strip.
    const measure = () => {
      frame = 0;
      const line = Math.min(window.innerHeight * 0.45, 320);
      let found = elements[0].id;
      for (const element of elements) if (element.getBoundingClientRect().top <= line) found = element.id;
      setCurrent(found);
    };
    const onScroll = () => { if (!frame) frame = window.requestAnimationFrame(measure); };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); if (frame) window.cancelAnimationFrame(frame); };
  }, [stations]);
  // Figures further up the page can still be taking their final height while a jump is under way.
  // Re-seat the station under the strip once the page has settled, unless the visitor has moved on.
  useEffect(() => {
    let timers: number[] = [];
    let moved = false;
    const cancel = () => { moved = true; };
    const clear = () => { timers.forEach((timer) => window.clearTimeout(timer)); timers = []; };
    const seat = (id: string, smooth: boolean) => {
      const element = document.getElementById(id);
      if (!element) return;
      clear();
      moved = false;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      element.scrollIntoView({ behavior: smooth && !reduced ? "smooth" : "auto", block: "start" });
      for (const delay of [700, 1500, 2600]) {
        timers.push(window.setTimeout(() => {
          if (moved) return;
          const margin = parseFloat(window.getComputedStyle(element).scrollMarginTop) || 0;
          if (Math.abs(element.getBoundingClientRect().top - margin) > 12) element.scrollIntoView({ behavior: "auto", block: "start" });
        }, delay));
      }
    };
    const onClick = (event: MouseEvent) => {
      const link = (event.target as HTMLElement | null)?.closest<HTMLAnchorElement>(".rhm-tour-strip a[href^='#']");
      if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
      const id = decodeURIComponent(link.getAttribute("href")!.slice(1));
      if (!document.getElementById(id)) return;
      event.preventDefault();
      window.history.pushState(null, "", `#${id}`);
      seat(id, true);
    };
    const initial = decodeURIComponent(window.location.hash.slice(1));
    if (initial && stations.some((station) => station.id === initial)) seat(initial, false);
    document.addEventListener("click", onClick);
    for (const name of ["wheel", "touchstart", "keydown", "pointerdown"] as const) window.addEventListener(name, cancel, { passive: true });
    return () => {
      clear();
      document.removeEventListener("click", onClick);
      for (const name of ["wheel", "touchstart", "keydown", "pointerdown"] as const) window.removeEventListener(name, cancel);
    };
  }, [stations]);
  useEffect(() => {
    const link = document.querySelector<HTMLElement>(`.rhm-tour-strip a[href="#${current}"]`);
    const list = link?.closest("ol");
    if (link && list) list.scrollTo({ left: link.offsetLeft - list.clientWidth / 2 + link.clientWidth / 2, behavior: "auto" });
  }, [current]);
  return (
    <nav className="rhm-tour-strip" aria-label={label}>
      <div className="rhm-wrap">
        <ol>
          {stations.map((station, index) => (
            <li key={station.id}><a href={`#${station.id}`} aria-current={current === station.id ? "step" : undefined}><span>{index + 1}</span><span>{station.title}</span></a></li>
          ))}
        </ol>
      </div>
    </nav>
  );
}
