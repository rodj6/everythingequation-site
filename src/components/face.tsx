/**
 * FACE: the shadow of the page a link opens, small, in its brass ring.
 * Every page's shadow is decided in src/shadow/worlds.ts. The small copies are
 * made by tmp/visual-upgrade-2/tools/lib-thumbs.py. Decoration only: the link
 * beside it says where it goes.
 */
import type { CSSProperties } from "react";
import { faceName, stillOf } from "@/shadow/worlds";

/** The address of a small copy of a page's shadow: 240px for lists, 520px for cards. */
export function thumb(href: string, size: 240 | 520 = 240): string {
  const path = href.replace(/^https?:\/\/[^/]+/, "").split(/[?#]/)[0] || "/";
  return stillOf(faceName(path)).replace(/^.*\/still-/, `/shadow/v2/lib-${size}-`);
}

export default function Face({ href, size = 240, className = "" }: { href: string; size?: 240 | 520; className?: string }) {
  return (
    <span aria-hidden="true" className={`face ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={thumb(href, size)} alt="" width={size} height={size} loading="lazy" decoding="async" />
    </span>
  );
}

/** The same shadow as the page a card opens, for `data-shade="work"` cards. */
export function shadeStyle(href: string): CSSProperties {
  return { "--shade": `url("${thumb(href, 520)}")` } as CSSProperties;
}
