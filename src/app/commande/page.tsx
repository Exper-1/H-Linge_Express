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
    <div className="mx-auto max-w-5xl px-5 py-10 lg:px-8">
      <p className="text-sm font-bold text-emerald">Nouvelle commande</p><h1 className="mt-2 text-4xl font-black text-navy">Composer votre commande</h1>
      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_340px]">
        <div className="space-y-6">
          <section className="rounded-2xl bg-white p-5 shadow-soft">
            <h2 className="font-black text-navy">1. Choisir un pressing</h2>
            <select className="mt-4 w-full rounded-xl border border-slate-200 p-3 outline-none focus:border-emerald">{pressings.map((item)=><option key={item.slug} value={item.slug}>{item.name}</option>)}</select>
          </section>
          <section className="rounded-2xl bg-white p-5 shadow-soft">
            <h2 className="font-black text-navy">2. Sélectionner les prestations</h2>
            <div className="mt-4 space-y-3">{services.map((service)=><div key={service.name} className="flex items-center justify-between rounded-xl border border-slate-100 p-4"><div><p className="font-bold">{service.name}</p><p className="mt-1 text-xs text-slate-500">{formatFCFA(service.price)}</p></div><div className="flex items-center gap-3"><button onClick={()=>setQuantity(service.name,(quantities[service.name]||0)-1)} className="grid h-9 w-9 place-items-center rounded-lg border"><Minus size={15}/></button><span className="w-5 text-center font-bold">{quantities[service.name]||0}</span><button onClick={()=>setQuantity(service.name,(quantities[service.name]||0)+1)} className="grid h-9 w-9 place-items-center rounded-lg bg-emerald text-white"><Plus size={15}/></button></div></div>)}</div>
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
          <button className="mt-5 w-full rounded-xl bg-emerald py-3 font-bold">Confirmer la commande</button>
        </aside>
      </div>
    </div>
  );
}
