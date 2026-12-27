import Link from "next/link";
import { Clock3, MapPin, Phone, Star } from "lucide-react";
import { notFound } from "next/navigation";
import { pressings, services } from "@/lib/data";
import { formatFCFA } from "@/lib/utils";

export default async function PressingDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const pressing = pressings.find((item) => item.slug === slug);
  if (!pressing) notFound();

  return (
    <div className="mx-auto max-w-7xl px-5 py-10 lg:px-8">
      <div className="overflow-hidden rounded-[2rem] bg-navy text-white">
        <div className="grid gap-8 p-7 sm:p-10 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <div className="mb-5 grid h-16 w-16 place-items-center rounded-2xl text-xl font-black" style={{ background: pressing.accent }}>{pressing.name.slice(0,2).toUpperCase()}</div>
            <h1 className="text-4xl font-black">{pressing.name}</h1>
            <p className="mt-3 flex items-center gap-2 text-slate-300"><MapPin size={17}/>{pressing.district}</p>
          </div>
          <div className="flex gap-3">
            <Link href={`/commande?pressing=${pressing.slug}`} className="rounded-xl bg-emerald px-5 py-3 font-bold">Commander</Link>
            <a href={`tel:${pressing.phone}`} className="rounded-xl border border-white/20 px-5 py-3 font-bold"><Phone className="inline mr-2" size={17}/>Appeler</a>
          </div>
        </div>
      </div>
      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_340px]">
        <section>
          <h2 className="text-2xl font-black text-navy">Prestations</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {services.map((service) => (
              <article key={service.name} className="rounded-2xl border border-slate-100 bg-white p-5 shadow-soft">
                <div className="flex items-start justify-between"><div><h3 className="font-bold text-navy">{service.name}</h3><p className="mt-2 text-sm text-slate-500">{service.description}</p></div><span className="font-black text-emerald">{formatFCFA(service.price)}</span></div>
              </article>
            ))}
          </div>
        </section>
        <aside className="h-fit rounded-2xl bg-white p-5 shadow-soft">
          <h3 className="font-black text-navy">Informations</h3>
          <div className="mt-5 space-y-4 text-sm text-slate-600"><p className="flex gap-3"><Clock3 size={17} className="text-emerald"/>Lun.–Sam. 08 h 00–18 h 30</p><p className="flex gap-3"><Phone size={17} className="text-emerald"/>{pressing.phone}</p><p className="flex gap-3"><Star size={17} className="text-amber-500"/>{pressing.rating}/5 · {pressing.reviews} avis</p></div>
        </aside>
      </div>
    </div>
  );
}
