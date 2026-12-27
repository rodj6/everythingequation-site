"use client";

/**
 * SITE HEADER: the four groups of sections as words, each opening a drawer of
 * its sections (all in the HTML), and a full-window menu at every size. The
 * drawers need no script: see "The four words" in globals.css. Pointing at an entry in the menu turns the plate beside it to
 * that section's shadow (src/shadow).
 * Navigation items come from src/config/navigation.ts (edit there, not here).
 */
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { groupedNavigation } from "@/config/navigation";
import NavLink from "./nav-link";
import { site } from "@/config/site";
import { worldName } from "@/shadow/worlds";
import Plate from "./plate";

const groups = groupedNavigation();
// On nested routes only the most specific tab should carry the current-page mark.
const tabPaths = groups.flatMap(group => group.items.map(item => item.href))
  .sort((a, b) => b.length - a.length);

/** The site mark: a source, and the two readouts it casts. */
function Glyph() {
  return (
    <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden="true" className="shrink-0">
      <rect x="9.5" y="9.5" width="14" height="14" rx="3" stroke="hsl(var(--brass))" strokeWidth="1.25" opacity="0.5" />
      <rect x="6" y="6" width="14" height="14" rx="3" stroke="hsl(var(--brass))" strokeWidth="1.25" opacity="0.85" />
      <rect x="2.5" y="2.5" width="14" height="14" rx="3" fill="hsl(var(--surface-raised))" stroke="hsl(var(--foreground))" strokeWidth="1.25" />
    </svg>
  );
}

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [aim, setAim] = useState<string | null>(null);
  // Quiet: a drawer that the pointer opened has been put away and stays so until the pointer comes back to a word.
  const [quiet, setQuiet] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const bar = useRef<HTMLElement>(null);

  const putAway = () => {
    setQuiet(true);
    if ("hidePopover" in HTMLElement.prototype) bar.current?.querySelectorAll<HTMLElement>(".site-nav-panel").forEach((panel) => { if (panel.matches(":popover-open")) panel.hidePopover(); });
  };

  // Close the mobile menu on navigation and on Escape.
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") setQuiet(true); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      menuButton.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    if (!open) return;

    // While the menu covers the page, the page behind it cannot be reached by keyboard.
    const behind = document.querySelectorAll<HTMLElement>("#main, .site-footer, .keep-exploring");
    behind.forEach((part) => { part.inert = true; });
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    const previousPaddingRight = root.style.paddingRight;
    const scrollbarWidth = window.innerWidth - root.clientWidth;
    root.style.overflow = "hidden";
    if (scrollbarWidth > 0) root.style.paddingRight = `${scrollbarWidth}px`;

    return () => {
      behind.forEach((part) => { part.inert = false; });
      root.style.overflow = previousOverflow;
      root.style.paddingRight = previousPaddingRight;
    };
  }, [open]);

  const activePath = tabPaths.find(href => pathname === href || pathname.startsWith(`${href}/`));
  const isActive = (href: string) => href === activePath;

  return (
    <header ref={bar} className="site-header" data-open={open || undefined} data-quiet={quiet || undefined}>
      <div className="site-header-bar">
        <Link href="/" aria-label={`${site.name} homepage`} className="site-brand">
          <Glyph />
          <span>{site.name}</span>
        </Link>

        {/* Desktop navigation: the four groups as words, each with a drawer of its sections.
            The same markup, without the script, heads the two script-free works (src/lib/streamed-edition.ts). */}
        <nav aria-label="Primary" className="site-nav">
          <ul className="site-nav-groups">
            {groups.map((group) => {
              const here = group.items.find((item) => isActive(item.href));
              return (
                <li key={group.id} className="site-nav-group" data-here={here ? "" : undefined}
                  onPointerEnter={(event) => {
                    setQuiet(false);
                    // Follow deliberate pointer movement between groups, but
                    // never close the drawer under a keyboard user's focus.
                    if (event.pointerType !== "mouse" || !("showPopover" in HTMLElement.prototype)) return;
                    const active = bar.current?.querySelector<HTMLElement>(".site-nav-panel:popover-open");
                    if (active && !event.currentTarget.contains(active) && !active.parentElement?.querySelector(":focus-visible")) active.hidePopover();
                  }}>
                  <button type="button" popoverTarget={`nav-${group.id}`}>
                    {group.label}{here ? <>{" "}<span>{here.label}</span></> : null}
                  </button>
                  <ul id={`nav-${group.id}`} popover="auto" className="site-nav-panel" aria-label={group.label} onClick={putAway}>
                    {group.items.map((item) => (
                      <li key={item.href}>
                        <NavLink item={item} aria-current={isActive(item.href) ? "page" : undefined}>{item.label}</NavLink>
                      </li>
                    ))}
                  </ul>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Mobile menu button */}
        <button
          ref={menuButton}
          type="button"
          onClick={() => { setAim(null); setOpen((v) => !v); }}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="site-menu-toggle"
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            {open ? (
              <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            ) : (
              <path d="M3 6h14M3 10h14M3 14h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            )}
          </svg>
          <span>{open ? "Close" : "Menu"}</span>
        </button>
      </div>

      <noscript>
        <style>{".site-menu-toggle { display: none !important; }"}</style>
        <details className="site-menu-fallback border-t border-edge bg-surface px-4 py-3">
          <summary className="cursor-pointer text-sm font-medium text-fg">Browse the site</summary>
          <nav aria-label="Primary without JavaScript" className="mt-3">
            <ul className="grid grid-cols-2 gap-1">
              {groups.flatMap((group) => group.items).map((item) => (
                <li key={item.href}>
                  <NavLink item={item} className="block rounded-md px-2 py-3 text-sm text-fg hover:bg-raised">{item.label}</NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </details>
      </noscript>

      {/* The menu: the same tabs, under their headings, each with a one-line hint. */}
      {open && (
        <nav id="mobile-menu" aria-label="Primary mobile" className="site-menu is-full" onPointerLeave={() => setAim(null)}>
          <div className="site-menu-plate" aria-hidden="true"><Plate world={worldName(aim ?? pathname)} /></div>
          <div className="site-menu-inner">
            {groups.map((group) => (
              <section key={group.id} aria-labelledby={`menu-${group.id}`}>
                <h2 id={`menu-${group.id}`} className="section-label">{group.label}</h2>
                <ul>
                  {group.items.map((item) => (
                    <li key={item.href}>
                      <NavLink
                        item={item}
                        onClick={() => setOpen(false)}
                        onPointerEnter={() => setAim(item.href)}
                        onFocus={() => setAim(item.href)}
                        aria-current={isActive(item.href) ? "page" : undefined}
                      >
                        <strong>{item.label}</strong>
                        {item.description ? <span>{item.description}</span> : null}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
