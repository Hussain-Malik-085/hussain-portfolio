"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, House, UserRound, BriefcaseBusiness, Mail } from "lucide-react";

const links = [
  { label: "Home", href: "/", Icon: House },
  { label: "About", href: "/about", Icon: UserRound },
  { label: "Work", href: "/work", Icon: BriefcaseBusiness },
  { label: "Contact", href: "/contact", Icon: Mail },
];

export function Header({ name, initials }: { name: string; initials: string }) {
  const pathname = usePathname();
  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Link href="/" className="brand"><span className="brand-mark">{initials}</span><span>{name}</span></Link>
        <nav aria-label="Main navigation">
          {links.map(({ href, label, Icon }) => {
            const active = pathname === href || (href !== "/" && pathname.startsWith(href + "/"));
            return <Link key={href} href={href} aria-current={active ? "page" : undefined}><Icon size={15} aria-hidden="true" /><span>{label}</span></Link>;
          })}
        </nav>
        <Link href="/contact" className="header-cta">Let’s talk <ArrowUpRight size={15} aria-hidden="true" /></Link>
      </div>
    </header>
  );
}
