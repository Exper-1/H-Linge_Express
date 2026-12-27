"use client";

import Link from "next/link";
import { MapPin, Search, Star } from "lucide-react";
import { useMemo, useState } from "react";
import { pressings } from "@/lib/data";

export default function PressingsPage() {
  const [query, setQuery] = useState("");
  const results = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return pressings;
    return pressings.filter((pressing) =>
      `${pressing.name} ${pressing.district} ${pressing.description} ${pressing.zones.join(" ")}`.toLowerCase().includes(normalized)
    );
  }, [query]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-5 sm:py-12 lg:px-8">
      <p className="text-sm font-bold uppercase tracking-widest text-emerald">Réseau partenaire</p>
      <h1 className="mt-2 text-3xl font-black text-navy sm:text-4xl">Trouver un pressing</h1>
      <div className="mt-7 flex flex-col gap-3 rounded-2xl bg-white p-3 shadow-soft sm:flex-row">
        <label className="flex flex-1 items-center gap-3 px-3" htmlFor="pressing-search"><Search size={18} className="text-slate-400"/><input id="pressing-search" value={query} onChange={(event)=>setQuery(event.target.value)} className="w-full py-3 outline-none" placeholder="Rechercher un pressing, un quartier ou une zone"/></label>
        <span className="flex items-center rounded-xl bg-navy px-5 py-3 font-bold text-white" aria-live="polite">{results.length} résultat{results.length > 1 ? "s" : ""}</span>
      </div>
      <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">Données de démonstration : ces pressings ne sont pas des entreprises réellement partenaires.</p>
      {results.length === 0 && <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center"><h2 className="font-black text-navy">Aucun pressing trouvé</h2><p className="mt-2 text-sm text-slate-500">Essayez Hêvié Dodji, Calavi ou le nom d’un pressing.</p><button type="button" onClick={()=>setQuery("")} className="mt-4 rounded-xl bg-navy px-5 py-3 font-bold text-white">Réinitialiser la recherche</button></div>}
      <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {results.map((pressing) => (
          <article key={pressing.slug} className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-soft">
            <div className="h-44 p-5" style={{ background: `linear-gradient(135deg, ${pressing.accent}18, ${pressing.accent}55)` }}>
              <span className="grid h-14 w-14 place-items-center rounded-2xl text-xl font-black text-white" style={{ background: pressing.accent }}>{pressing.name.slice(0,2).toUpperCase()}</span>
            </div>
            <div className="p-5">
              <div className="flex justify-between"><h2 className="text-xl font-black text-navy">{pressing.name}</h2><span className="flex items-center gap-1 text-sm font-bold text-amber-600"><Star size={14} fill="currentColor"/>{pressing.rating}</span></div>
              <p className="mt-2 flex items-center gap-1 text-sm text-slate-500"><MapPin size={15}/>{pressing.district}</p>
              <p className="mt-4 text-sm leading-6 text-slate-600">{pressing.description}</p>
              <Link href={`/pressings/${pressing.slug}`} className="mt-5 block rounded-xl bg-navy px-4 py-3 text-center font-bold text-white">Voir le pressing</Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
