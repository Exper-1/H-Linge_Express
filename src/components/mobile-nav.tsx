"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, PackageSearch, Search, UserRound } from "lucide-react";

const links = [
  { href: "/", label: "Accueil", Icon: Home },
  { href: "/pressings", label: "Pressings", Icon: Search },
  { href: "/suivi", label: "Suivi", Icon: PackageSearch },
  { href: "/connexion", label: "Compte", Icon: UserRound },
];

export function MobileNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Navigation mobile" className="fixed inset-x-3 bottom-3 z-50 flex rounded-2xl border border-white/80 bg-white/95 p-1.5 shadow-[0_12px_35px_rgba(11,31,51,.16)] backdrop-blur-xl md:hidden" style={{ paddingBottom: "calc(env(safe-area-inset-bottom, 0px) + 0.375rem)" }}>
      {links.map(({ href, label, Icon }) => {
        const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
        return (
          <Link key={href} href={href} aria-current={active ? "page" : undefined} className={`flex min-h-14 flex-1 flex-col items-center justify-center gap-1 rounded-xl text-[11px] font-bold ${active ? "bg-emerald/10 text-emerald" : "text-slate-500"}`}>
            <Icon size={20} strokeWidth={active ? 2.5 : 2}/>
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
