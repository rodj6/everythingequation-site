import Link from "next/link";
import type { ComponentProps } from "react";
import type { NavItem } from "@/config/navigation";

/** A navigation entry. Self-contained documents get an ordinary link, so they are never fetched ahead. */
export default function NavLink({ item, ...rest }: { item: NavItem } & Omit<ComponentProps<"a">, "href">) {
  return item.document ? <a href={item.href} {...rest}/> : <Link href={item.href} {...rest}/>;
}
