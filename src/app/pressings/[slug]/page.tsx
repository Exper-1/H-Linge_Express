import Link from "next/link";
import { Clock3, MapPin, MessageCircle, Phone, Star, Truck } from "lucide-react";
import { notFound } from "next/navigation";
import { pressings, services } from "@/lib/data";
import { formatFCFA } from "@/lib/utils";

export default async function PressingDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  let pressing = pressings.find((item) => item.slug === slug);
  if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    try {
      const { createServerSupabase } = await import("@/lib/supabase/server");
      const supabase = await createServerSupabase();
      const { data, error } = await supabase
        .from("pressings")
        .select("*")
        .eq("slug", slug)
        .eq("status", "active")
        .maybeSingle();
      if (!error && data) {
        pressing = {
          ...pressing!,
          slug: data.slug,
          name: data.name,
          description: data.description || pressing?.description || "",
          address: data.address || pressing?.address || "",
          phone: data.phone || pressing?.phone || "",
          whatsapp: data.whatsapp || data.phone || pressing?.whatsapp || "",
          accent: data.accent_color || pressing?.accent || "#0FA66E",
          district: pressing?.district || "Hêvié Dodji · Atlantique",
        };
      }
    } catch {
      // The local demonstration remains available if Supabase is temporarily unavailable.
    }
  }
  if (!pressing) notFound();

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-5 sm:py-10 lg:px-8">
      <div className="overflow-hidden rounded-[2rem] bg-navy text-white">
        <div className="grid gap-6 p-5 sm:gap-8 sm:p-10 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <div className="mb-5 grid h-16 w-16 place-items-center rounded-2xl text-xl font-black" style={{ background: pressing.accent }}>{pressing.name.slice(0,2).toUpperCase()}</div>
            <h1 className="text-3xl font-black sm:text-4xl">{pressing.name}</h1>
            <p className="mt-3 flex items-center gap-2 text-slate-300"><MapPin size={17}/>{pressing.district}</p>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:flex">
            <Link href={`/commande?pressing=${pressing.slug}`} className="min-h-12 rounded-xl bg-emerald px-4 py-3 text-center font-bold">Commander</Link>
            <a href={`tel:${pressing.phone}`} className="min-h-12 rounded-xl border border-white/20 px-4 py-3 text-center font-bold"><Phone className="mr-2 inline" size={17}/>Appeler</a>
          </div>
        </div>
      </div>
      <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">Fiche de démonstration : les informations présentées ne décrivent pas nécessairement une entreprise partenaire réelle.</p>
      <div className="mt-6 grid h-52 grid-cols-1 gap-3 overflow-hidden rounded-2xl sm:grid-cols-3">
        {[0,1,2].map((item)=><div key={item} className={`${item > 0 ? "hidden sm:grid" : "grid"} place-items-center bg-gradient-to-br from-emerald/10 to-navy/10 text-sm font-bold text-slate-400`}>Photo {item+1} à venir</div>)}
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
          <div className="mt-5 space-y-4 text-sm text-slate-600"><p className="flex gap-3"><MapPin size={17} className="text-emerald"/>{pressing.address}</p><p className="flex gap-3"><Clock3 size={17} className="text-emerald"/>{pressing.openingHours}</p><p className="flex gap-3"><Phone size={17} className="text-emerald"/>{pressing.phone}</p><p className="flex gap-3"><Star size={17} className="text-amber-500"/>{pressing.rating}/5 · {pressing.reviews} avis de démonstration</p><p className="flex gap-3"><Truck size={17} className="text-emerald"/>Délai : {pressing.deadline}</p></div>
          <h4 className="mt-6 font-bold text-navy">Zones desservies</h4><div className="mt-3 flex flex-wrap gap-2">{pressing.zones.map((zone)=><span key={zone} className="rounded-full bg-emerald/10 px-3 py-1 text-xs font-bold text-emerald">{zone}</span>)}</div>
          <a href={`https://wa.me/${pressing.whatsapp.replace(/[^0-9]/g,"")}`} target="_blank" rel="noreferrer" className="mt-6 flex items-center justify-center gap-2 rounded-xl border border-emerald px-4 py-3 font-bold text-emerald"><MessageCircle size={17}/>WhatsApp</a>
        </aside>
      </div>
    </div>
  );
}
