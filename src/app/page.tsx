import Link from "next/link";
import { ArrowRight, BadgeCheck, Clock3, MapPin, ShieldCheck, Sparkles, Truck } from "lucide-react";
import { pressings } from "@/lib/data";

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="absolute right-[-12rem] top-[-14rem] h-[34rem] w-[34rem] rounded-full bg-emerald/10 blur-3xl"/>
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-10 sm:px-5 sm:py-16 lg:grid-cols-[1.05fr_.95fr] lg:px-8 lg:py-24">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald/20 bg-white px-3 py-2 text-sm font-semibold text-emerald shadow-soft">
              <Sparkles size={16}/> Le pressing vient à vous
            </div>
            <h1 className="max-w-3xl text-[40px] font-black leading-[1.05] tracking-tight text-navy sm:text-6xl lg:text-7xl">
              Votre linge propre,<br/><span className="text-emerald">sans perdre de temps.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">Choisissez votre pressing, réservez une collecte et suivez chaque étape jusqu’à la livraison.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/pressings" className="inline-flex min-h-14 items-center justify-center gap-2 rounded-xl bg-emerald px-6 py-4 font-bold text-white shadow-lg shadow-emerald/20">Trouver un pressing <ArrowRight size={18}/></Link>
              <Link href="/suivi" className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-4 font-bold text-navy">Suivre ma commande</Link>
            </div>
            <div className="mt-8 flex flex-wrap gap-5 text-sm font-semibold text-slate-500">
              <span className="flex items-center gap-2"><ShieldCheck size={17} className="text-emerald"/> Paiement sécurisé</span>
              <span className="flex items-center gap-2"><Clock3 size={17} className="text-emerald"/> Créneaux disponibles</span>
            </div>
          </div>
          <div className="relative">
            <div className="rounded-[2rem] bg-navy p-4 shadow-2xl">
              <div className="rounded-[1.5rem] bg-white p-6">
                <div className="flex items-center justify-between"><div><p className="text-sm text-slate-500">Collecte programmée</p><p className="mt-1 font-bold">Aujourd’hui · 14 h 00</p></div><span className="rounded-full bg-emerald/10 px-3 py-1 text-xs font-bold text-emerald">Confirmée</span></div>
                <div className="my-6 h-px bg-slate-100"/>
                {["Commande reçue","Collecte effectuée","Réception au pressing","Prêt à être livré"].map((step, i) => (
                  <div key={step} className="relative flex gap-4 pb-5 last:pb-0">
                    {i < 3 && <div className="absolute left-[11px] top-6 h-full w-px bg-slate-200"/>}
                    <span className={`z-10 grid h-6 w-6 shrink-0 place-items-center rounded-full ${i < 2 ? "bg-emerald text-white" : "border-2 border-slate-200 bg-white"}`}>{i < 2 && <BadgeCheck size={14}/>}</span>
                    <div><p className={`text-sm ${i < 2 ? "font-bold" : "text-slate-500"}`}>{step}</p>{i === 1 && <p className="mt-1 text-xs text-slate-400">Aujourd’hui à 14 h 32</p>}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-12 lg:px-8">
        <div className="mb-7 flex items-end justify-between"><div><p className="text-sm font-bold uppercase tracking-widest text-emerald">À proximité</p><h2 className="mt-2 text-3xl font-black text-navy">Pressings partenaires</h2></div><Link href="/pressings" className="hidden text-sm font-bold text-emerald sm:block">Voir tous →</Link></div>
        <div className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-3 sm:mx-0 sm:grid sm:snap-none sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-3">
          {pressings.map((pressing) => (
            <Link key={pressing.slug} href={`/pressings/${pressing.slug}`} className="group min-w-[82%] snap-start rounded-2xl border border-slate-100 bg-white p-5 shadow-soft transition hover:-translate-y-1 sm:min-w-0">
              <div className="mb-5 flex h-36 items-end rounded-xl p-4" style={{ background: `linear-gradient(135deg, ${pressing.accent}22, ${pressing.accent}55)` }}>
                <span className="grid h-12 w-12 place-items-center rounded-xl text-lg font-black text-white" style={{ background: pressing.accent }}>{pressing.name.slice(0,2).toUpperCase()}</span>
              </div>
              <div className="flex items-start justify-between"><div><h3 className="font-bold text-navy">{pressing.name}</h3><p className="mt-1 flex items-center gap-1 text-sm text-slate-500"><MapPin size={14}/>{pressing.district}</p></div><span className="rounded-full bg-amber-50 px-2 py-1 text-xs font-bold text-amber-700">★ {pressing.rating}</span></div>
              <p className="mt-4 flex items-center gap-2 text-xs font-semibold text-slate-500"><Truck size={15} className="text-emerald"/>{pressing.delivery}</p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
