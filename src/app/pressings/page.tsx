import Link from "next/link";
import { MapPin, Search, Star } from "lucide-react";
import { pressings } from "@/lib/data";

export default function PressingsPage() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-12 lg:px-8">
      <p className="text-sm font-bold uppercase tracking-widest text-emerald">Réseau partenaire</p>
      <h1 className="mt-2 text-4xl font-black text-navy">Trouver un pressing</h1>
      <div className="mt-7 flex flex-col gap-3 rounded-2xl bg-white p-3 shadow-soft sm:flex-row">
        <label className="flex flex-1 items-center gap-3 px-3"><Search size={18} className="text-slate-400"/><input className="w-full py-3 outline-none" placeholder="Rechercher un pressing"/></label>
        <button className="rounded-xl bg-navy px-5 py-3 font-bold text-white">Rechercher</button>
      </div>
      <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {pressings.map((pressing) => (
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
