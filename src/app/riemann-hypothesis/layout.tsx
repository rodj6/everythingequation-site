import type { Metadata } from "next";
import type { ReactNode } from "react";
import { rhMuseum } from "@/config/rh-museum";
import StoneWall from "@/components/rh-museum/stone-wall";
import "./museum.css";
import "./rooms.css";

export const metadata: Metadata = {
  title: { default: rhMuseum.name, template: `%s · ${rhMuseum.name}` },
  description: rhMuseum.description,
  alternates: { canonical: rhMuseum.route },
  openGraph: { title: rhMuseum.name, description: rhMuseum.description, url: rhMuseum.route, type: "website", images: [{ url: "/rh-museum/v1/the-critical-ridge-card.jpg", width: 1200, height: 630, alt: rhMuseum.artwork.alt }] },
  twitter: { card: "summary_large_image", title: rhMuseum.name, description: rhMuseum.description, images: ["/rh-museum/v1/the-critical-ridge-card.jpg"] },
};

export default function RhMuseumLayout({ children }: { children: ReactNode }) {
  return <div className="rhm page-bleed"><StoneWall />{children}</div>;
}
