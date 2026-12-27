"use client";

/**
 * THE SHELL: what surrounds every page and stays when the page changes.
 *
 *   Sky    deep space behind the page: fixed stars and, on opening pages, a
 *          slowly turning galaxy. Reading pages get still stars only.
 *   Stage  the plate at the head of a page. It is outside the page itself, so
 *          going from one section to another turns the object it shows.
 *   Main   the page. It carries the section's name (data-world) for styling.
 *   Lamp   tells cards and buttons where the pointer is, so light and shadow
 *          on them follow it.
 *
 * The Atlas keeps its own surroundings: none of this applies below the header
 * there.
 */
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import Plate from "./plate";
import { already } from "@/shadow/director";
import { arrive, watchLinks } from "@/shadow/travel";
import { faceName, isFrozen, isMuseum, stageMode, stillOf, workOf, worldName } from "@/shadow/worlds";

export function Sky() {
  const path = usePathname() ?? "/";
  if (isFrozen(path) || isMuseum(path)) return <div className="site-atmosphere" aria-hidden="true" />;
  const mode = stageMode(path);
  return (
    <div className="sky" data-mode={path === "/" ? "home" : mode} aria-hidden="true">
      <i className="sky-stars" /><i className="sky-stars is-b" /><i className="sky-stars is-c" />
      {mode === "landing" || mode === "door" ? <div className="sky-galaxy"><i /></div> : null}
    </div>
  );
}

/**
 * Where a chapter stands in its work, 0..1, read from the page's own list of
 * chapters (the entry marked as the current one) or its reading position.
 */
function progress(path: string): number {
  const main = document.getElementById("main"); if (!main) return 0;
  const here = main.querySelector<HTMLElement>('nav a[aria-current="page"], aside a[aria-current="page"], .ed-contents a[aria-current="page"]');
  const list = here?.closest("aside, nav, .rv-toc-groups, details:not(details details)"), work = path.slice(0, path.lastIndexOf("/") + 1);
  if (here && list) { const all = [...new Set([...list.querySelectorAll<HTMLAnchorElement>("a[href]")].map((a) => a.pathname).filter((p) => p.startsWith(work) || p === here.getAttribute("href")))]; const i = all.indexOf((here as HTMLAnchorElement).pathname); if (i >= 0 && all.length > 2) return (i + 1) / all.length; }
  const bar = main.querySelector<HTMLProgressElement>("progress"); return bar && bar.max > 1 ? bar.value / bar.max : 0;
}
/** Each chapter looks at the same object from a little further round, so reading a book goes all the way about it. */
const chapterTurn = (p: number): [number, number] => (p ? [0.95 * Math.sin(p * Math.PI * 2), 0.42 * (1 - Math.cos(p * Math.PI * 2)) - 0.42] : [0, 0]);

const useBeforePaint = typeof window === "undefined" ? useEffect : useLayoutEffect;

export function Stage() {
  const path = usePathname() ?? "/", mode = stageMode(path), face = faceName(path);
  const [read, setRead] = useState({ path, part: 0 }), stage = useRef<HTMLDivElement>(null);
  useEffect(watchLinks, []);
  useBeforePaint(() => { const plate = stage.current?.querySelector<HTMLElement>(".plate"); if (plate && arrive(path, plate)) already(); }, [path]);
  useEffect(() => { const id = requestAnimationFrame(() => setRead({ path, part: stageMode(path) === "reading" ? progress(path) : 0 })); return () => cancelAnimationFrame(id); }, [path]);
  if (mode === "none") return null;
  const part = read.path === path ? read.part : 0;
  return <div ref={stage} className="stage" data-done={part >= 1 ? "" : undefined} data-mode={mode} data-world={worldName(path)} aria-hidden="true"><Plate world={face} view={chapterTurn(part)} gone={part} /></div>;
}

export function Main({ children }: { children: ReactNode }) {
  const path = usePathname() ?? "/", frozen = isFrozen(path);
  return (
    <main id="main" style={frozen || isMuseum(path) ? undefined : ({ "--face": `url(${stillOf(faceName(path))})` } as CSSProperties)} data-world={worldName(path)} data-work={workOf(path) ? "" : undefined} data-mode={frozen ? "frozen" : stageMode(path)} className={`mx-auto w-full max-w-content flex-1 px-4 pb-8 pt-10 sm:px-6 sm:pt-14 lg:px-8${frozen ? "" : isMuseum(path) ? " w-museum" : " w"}`}>
      {children}
    </main>
  );
}

const LIT = ".site-footer-inner,.lamp-bench,.card-surface,.thread-card,.lit,.pi-card,.sr-paper-card,.site-nav,.site-menu a,button,a[class*=button],a[class*=btn],a[class*=rounded],"
  // the blocks src/app/lamp.css lights; inside .w only, so the Atlas and the museum are left alone
  + ".w :is([data-plate],.continuity-feature,.qm-reading-card,.c-programme-grid>a,.c-guide-grid>a,.rm-works>div,.ar-flagship-card,.ar-monograph-band,.ar-review-box,.ar-map a,"
  + ".philosophical-clarification-companion,.c-a0-note,.agency-equation-panel,.alignment-framing,.alignment-result,.ra-identity,.ra-evidence-panel,.c-edition-note,.edition-result,.sr-search,.c-search,.sl-search,.qm-explorer,.qm-interface-note,.qm-status,.sr-route-grid>a,"
  + ".alignment-feature-entry>a,.continuity-feature-entry>a,.agency-related>a,.alignment-related>a,.ra-related>a,.ra-evidence-panel>a,.c-reference-links>a,.continuity-related>a,.ra-questions>div>a,.quantum-book-part>header>a,.quantum-book-companions>div>a),"
  + ".w:not([data-mode=reading],[data-mode=door]) :is(li,aside,div)[class*=rounded-xl][class*=border]";
/** The big panels keep the pointer under names of their own, which nothing inside them inherits: see lamp.css. */
const PANEL = ".w :is([data-plate],.continuity-feature,.ar-flagship-card)";
export function Lamp() {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover)").matches) return;
    let event: PointerEvent | null = null, raf = 0;
    const place = () => {
      raf = 0; if (!event) return;
      for (let el = (event.target as Element).closest?.<HTMLElement>(LIT); el; el = el.parentElement?.closest<HTMLElement>(LIT) ?? null) {
        const box = el.getBoundingClientRect(), own = el.matches(PANEL) ? "--panel-" : "--";
        el.style.setProperty(own + "mx", `${(event.clientX - box.left).toFixed(0)}px`); el.style.setProperty(own + "my", `${(event.clientY - box.top).toFixed(0)}px`);
        el.style.setProperty(own + "tx", ((event.clientX - box.left) / box.width - 0.5).toFixed(3)); el.style.setProperty(own + "ty", ((event.clientY - box.top) / box.height - 0.5).toFixed(3));
      }
    };
    const move = (next: PointerEvent) => { event = next; if (!raf) raf = requestAnimationFrame(place); };
    window.addEventListener("pointermove", move, { passive: true });
    return () => { window.removeEventListener("pointermove", move); cancelAnimationFrame(raf); };
  }, []);
  return null;
}
