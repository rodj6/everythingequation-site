/**
 * TRAVEL: how the plate gets from one page to the next.
 *
 * Pressing a link remembers where the shadow of the page it opens is on the
 * screen: on a card, in a lens of a contents list, or on the plate at the head
 * of this page. When the new page is there, its plate starts from that place
 * and size and goes to its own. So the picture that was pressed is the picture
 * one arrives at. Nothing waits for it, and with reduced motion it is left out.
 */
import { faceName, stillOf } from "./worlds";

interface Start { path: string; x: number; y: number; size: number; same: boolean }
let start: Start | null = null, listening = false;

/** "/shadow/v2/lib-520-consciousness.webp" and "/shadow/v2/still-consciousness.webp" are the same shadow. */
const nameOf = (address: string) => (/\/(?:still|lib-\d+)-([^/"')]+)\.webp/.exec(address) ?? [])[1];

function remember(event: MouseEvent) {
  if (event.defaultPrevented && event.type === "click" && event.button) return;
  if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const link = (event.target as Element | null)?.closest?.<HTMLAnchorElement>("a[href]");
  if (!link || link.origin !== location.origin || link.target === "_blank" || link.pathname === location.pathname) return;
  const path = link.pathname, wanted = nameOf(stillOf(faceName(path)));
  start = null;
  const middle = (box: DOMRect, size: number, same: boolean): Start => ({ path, x: box.left + box.width / 2, y: box.top + box.height / 2, size, same });
  const holder = link.closest<HTMLElement>("[data-shade], li, article") ?? link;
  for (const picture of [...link.querySelectorAll("img"), ...holder.querySelectorAll("img")]) {
    if (nameOf(picture.getAttribute("src") ?? "") !== wanted) continue;
    const box = picture.getBoundingClientRect(); if (box.width && box.bottom > 0 && box.top < innerHeight) { start = middle(box, box.width, true); return; }
  }
  const card = link.closest<HTMLElement>("[data-shade], li[style*='--shade']");
  if (card && nameOf(getComputedStyle(card).getPropertyValue("--shade")) === wanted) {
    const box = card.getBoundingClientRect(); start = { path, x: box.left + box.width / 2, y: box.top + Math.min(90, box.height / 2), size: Math.min(560, box.width * 1.15), same: true }; return;
  }
  // A lens in a contents list (doors.css): it is drawn before the link, on the thread.
  const entry = link.parentElement, lens = getComputedStyle(link, "::before"), width = parseFloat(lens.width);
  if (entry?.tagName === "LI" && lens.borderRadius === "50%" && width > 30 && nameOf(stillOf(faceName(location.pathname))) === wanted) {
    const box = entry.getBoundingClientRect(); start = { path, x: box.left + parseFloat(lens.left) + width / 2, y: box.top + parseFloat(lens.top) + width / 2, size: width * 1.7, same: true }; return;
  }
  const plate = document.querySelector<HTMLElement>(".stage .plate")?.getBoundingClientRect();
  if (plate && plate.width && plate.bottom > plate.height * 0.3) start = middle(plate, plate.width, false);
}

/** Listen for links being pressed. Call once; it stays for the visit. */
export function watchLinks() { if (listening) return; listening = true; document.addEventListener("click", remember, { capture: true }); }

/** Bring the plate of the page that has just opened from where it was pressed. Returns whether it already shows the right shadow. */
export function arrive(path: string, plate: HTMLElement): boolean {
  const from = start; if (!from || from.path !== path) return false;
  start = null;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches || !plate.animate) return false;
  const size = plate.offsetWidth; if (!size) return false;
  const dx = from.x - (plate.offsetLeft + size / 2), dy = from.y - (plate.offsetTop + plate.offsetHeight / 2), scale = from.size / size;
  if (Math.hypot(dx, dy) < 24 && Math.abs(scale - 1) < 0.04) return false;
  const rest = getComputedStyle(plate).opacity;
  plate.animate(
    [{ transform: `translate(${dx}px, ${dy}px) scale(${scale})`, opacity: from.same ? 1 : rest }, { transform: "none", opacity: rest }],
    { duration: 1050, easing: "cubic-bezier(0.3, 0.72, 0.12, 1)", fill: "backwards" },
  );
  return from.same;
}
