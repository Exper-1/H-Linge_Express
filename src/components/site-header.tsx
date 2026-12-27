"use client";

import Link from "next/link";
import { Bell, Menu, UserRound } from "lucide-react";
import { useState } from "react";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-white/70 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 py-3 sm:px-5 lg:px-8">
        <Link href="/" className="flex items-center gap-2 font-bold text-navy">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-emerald text-white">LE</span>
          <span className="hidden sm:block">Linge Express <span className="text-emerald">Quartier</span></span>
        </Link>
        <nav className="hidden items-center gap-7 text-sm font-semibold text-slate-600 md:flex">
          <Link href="/pressings" className="hover:text-emerald">Nos pressings</Link>
          <Link href="/suivi" className="hover:text-emerald">Suivre une commande</Link>
          <Link href="/pressing/dashboard" className="hover:text-emerald">Espace pressing</Link>
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/notifications" aria-label="Notifications" className="grid h-10 w-10 place-items-center rounded-full hover:bg-slate-100"><Bell size={19}/></Link>
          <Link href="/connexion" className="hidden items-center gap-2 rounded-full bg-navy px-4 py-2.5 text-sm font-bold text-white sm:flex"><UserRound size={17}/> Connexion</Link>
          <button aria-label="Menu" onClick={() => setOpen(!open)} className="grid h-10 w-10 place-items-center rounded-full md:hidden"><Menu/></button>
        </div>
      </div>
      {open && (
        <nav className="border-t bg-white px-5 py-4 md:hidden">
          <div className="flex flex-col gap-4 text-sm font-semibold">
            <Link href="/pressings">Nos pressings</Link>
            <Link href="/suivi">Suivre une commande</Link>
            <Link href="/pressing/dashboard">Espace pressing</Link>
            <Link href="/connexion">Connexion</Link>
          </div>
        </nav>
      )}
    </header>
  );
}
