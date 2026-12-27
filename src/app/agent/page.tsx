import { MapPin, Navigation } from "lucide-react";

export default function AgentPage() {
  return (
    <div className="mx-auto max-w-lg px-4 py-7 sm:px-5 sm:py-8">
      <p className="text-sm text-slate-500">Interface agent</p><h1 className="mt-1 text-3xl font-black text-navy">Mes missions</h1>
      <div className="mt-6 space-y-4">
        {[["Collecte","LEQ-2026-00018","Ganhi · 14 h 00"],["Livraison","LEQ-2026-00012","Akpakpa · 16 h 30"]].map(([type,order,address])=><article key={order} className="rounded-2xl bg-white p-5 shadow-soft"><div className="flex justify-between"><span className="rounded-full bg-emerald/10 px-2 py-1 text-xs font-bold text-emerald">{type}</span><span className="text-sm font-bold">{order}</span></div><p className="mt-4 flex items-center gap-2 text-sm text-slate-600"><MapPin size={16}/>{address}</p><button className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-navy py-3 font-bold text-white"><Navigation size={16}/>Voir l’itinéraire</button></article>)}
      </div>
    </div>
  );
}
