"use client";

import { ThemeToggle } from "@/components/theme-toggle";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutGroup, motion, useReducedMotion } from "framer-motion";

const links = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Work", href: "/work" },
  { label: "Contact", href: "/contact" },
];

export function Header({ name, initials }: { name: string; initials: string }) {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();

  return (
    <header className="site-header shell">
      <Link href="/" className="brand" aria-label={`${name} home`}>{initials}<span>.</span></Link>
      <nav aria-label="Main navigation">
        <LayoutGroup id="portfolio-navigation">
          {links.map(({ href, label }) => {
            const active = pathname === href || (href !== "/" && pathname.startsWith(href + "/"));
            return (
              <Link key={href} href={href} aria-current={active ? (pathname === href ? "page" : "location") : undefined}>
                <span>{label}</span>
                {active && <motion.span className="nav-indicator" aria-hidden="true" layoutId={reduceMotion ? undefined : "active-link"} transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }} />}
              </Link>
            );
          })}
        </LayoutGroup>
      </nav>
      <ThemeToggle />
    </header>
  );
}
