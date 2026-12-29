"use client";

/**
 * The author's portrait on the About page: an old green reflection hologram in
 * one of the site's brass instruments. A finished still is always there first;
 * the live picture (src/shadow/portrait.ts) takes its place as the visitor
 * comes near, where the device can draw it.
 */
import { useEffect, useRef } from "react";
import { portrait } from "@/shadow/portrait";
import { site } from "@/config/site";

const STILL = "/shadow/portrait-1/still";

export default function PortraitHologram() {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => (host.current ? portrait(host.current) : undefined), []);
  return (
    <div ref={host} className="portrait" role="img" aria-label={`Hologram portrait of ${site.author.name} in a brass instrument, with the equation L = ΩΔ∂[L] floating behind.`}>
      <picture>
        <source srcSet={`${STILL}.avif`} type="image/avif" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`${STILL}.webp`} alt="" width={1200} height={1200} loading="lazy" decoding="async" draggable={false} />
      </picture>
    </div>
  );
}
