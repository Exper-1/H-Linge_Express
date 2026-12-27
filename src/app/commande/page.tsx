"use client";

import { useState } from "react";
import { Check, Minus, Plus } from "lucide-react";
import { pressings, services } from "@/lib/data";
import { formatFCFA } from "@/lib/utils";

export default function OrderPage() {
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [payment, setPayment] = useState("delivery");
  const total = services.reduce((sum, service) => sum + service.price * (quantities[service.name] || 0), 0);
  const setQuantity = (name: string, value: number) => setQuantities((current) => ({ ...current, [name]: Math.max(0, value) }));

  return (
    <div className="mx-auto max-w-5xl px-4 py-7 sm:px-5 sm:py-10 lg:px-8">
      <p className="text-sm font-bold text-emerald">Nouvelle commande</p><h1 className="mt-2 text-4xl font-black text-navy">Composer votre commande</h1>
      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_340px]">
        <div className="space-y-6">
          <section className="rounded-2xl bg-white p-5 shadow-soft">
            <h2 className="font-black text-navy">1. Choisir un pressing</h2>
            <select className="mt-4 w-full rounded-xl border border-slate-200 p-3 outline-none focus:border-emerald">{pressings.map((item)=><option key={item.slug} value={item.slug}>{item.name}</option>)}</select>
          </section>
          <section className="rounded-2xl bg-white p-5 shadow-soft">
            <h2 className="font-black text-navy">2. Sélectionner les prestations</h2>
            <div className="mt-4 space-y-3">{services.map((service)=><div key={service.name} className="flex items-center justify-between gap-3 rounded-xl border border-slate-100 p-3 sm:p-4"><div className="min-w-0"><p className="font-bold">{service.name}</p><p className="mt-1 text-xs text-slate-500">{formatFCFA(service.price)}</p></div><div className="flex shrink-0 items-center gap-2"><button aria-label={`Retirer une ${service.name}`} onClick={()=>setQuantity(service.name,(quantities[service.name]||0)-1)} className="grid h-11 w-11 place-items-center rounded-lg border"><Minus size={17}/></button><span className="w-5 text-center font-bold">{quantities[service.name]||0}</span><button aria-label={`Ajouter une ${service.name}`} onClick={()=>setQuantity(service.name,(quantities[service.name]||0)+1)} className="grid h-11 w-11 place-items-center rounded-lg bg-emerald text-white"><Plus size={17}/></button></div></div>)}</div>
          </section>
          <section className="rounded-2xl bg-white p-5 shadow-soft">
            <h2 className="font-black text-navy">3. Collecte et livraison</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2"><input className="rounded-xl border p-3" placeholder="Adresse de collecte"/><input className="rounded-xl border p-3" type="datetime-local"/></div>
          </section>
        </div>
        <aside className="h-fit rounded-2xl bg-navy p-5 text-white">
          <h2 className="font-black">Récapitulatif</h2><div className="mt-5 flex justify-between border-b border-white/10 pb-5"><span className="text-slate-300">Total estimé</span><strong className="text-xl">{formatFCFA(total)}</strong></div>
          <p className="mt-5 text-sm font-bold">Mode de paiement</p>
          <button onClick={()=>setPayment("delivery")} className={`mt-3 flex w-full items-center justify-between rounded-xl border p-3 text-left ${payment==="delivery"?"border-emerald bg-emerald/10":"border-white/15"}`}>À la livraison{payment==="delivery"&&<Check size={17} className="text-emerald"/>}</button>
          <button onClick={()=>setPayment("momo")} className={`mt-2 flex w-full items-center justify-between rounded-xl border p-3 text-left ${payment==="momo"?"border-emerald bg-emerald/10":"border-white/15"}`}>Mobile Money{payment==="momo"&&<Check size={17} className="text-emerald"/>}</button>
          <p className="mt-5 rounded-xl border border-white/15 p-3 text-xs leading-5 text-slate-300">Aucune commande ni transaction réelle ne sera créée dans cette version de démonstration.</p>
          <button type="button" disabled className="mt-3 w-full rounded-xl bg-emerald py-3 font-bold opacity-60">Confirmation indisponible</button>
        </aside>
      </div>
    </div>
  );
}
