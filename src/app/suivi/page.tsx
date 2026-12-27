import { Check, PackageCheck, Search } from "lucide-react";

export default function TrackingPage() {
  const steps = [
    ["Commande reçue","27 déc. · 09 h 10",true],
    ["Collecte effectuée","27 déc. · 14 h 32",true],
    ["Réception au pressing","27 déc. · 15 h 05",true],
    ["Nettoyage en cours","En cours",true],
    ["Repassage","À venir",false],
    ["Prêt à être livré","À venir",false],
  ] as const;
  return (
    <div className="mx-auto max-w-4xl px-5 py-12 lg:px-8">
      <h1 className="text-4xl font-black text-navy">Suivre une commande</h1>
      <div className="mt-6 flex rounded-2xl bg-white p-3 shadow-soft"><Search className="ml-2 text-slate-400"/><input className="flex-1 px-3 outline-none" defaultValue="LEQ-2026-00018"/><button className="rounded-xl bg-navy px-5 py-3 font-bold text-white">Suivre</button></div>
      <div className="mt-8 overflow-hidden rounded-2xl bg-white shadow-soft">
        <div className="flex items-center justify-between border-b p-5"><div><p className="text-xs text-slate-500">Commande</p><p className="mt-1 font-black text-navy">LEQ-2026-00018</p></div><span className="rounded-full bg-emerald/10 px-3 py-1 text-xs font-bold text-emerald">Nettoyage en cours</span></div>
        <div className="p-5 sm:p-8">
          {steps.map(([label,date,done],i)=><div key={label} className="relative flex gap-4 pb-7 last:pb-0"><div className={`z-10 grid h-8 w-8 shrink-0 place-items-center rounded-full ${done?"bg-emerald text-white":"border-2 border-slate-200 bg-white text-slate-300"}`}>{done?<Check size={16}/>:<PackageCheck size={15}/>}</div>{i<steps.length-1&&<div className="absolute left-4 top-8 h-full w-px bg-slate-200"/>}<div><p className={`font-bold ${done?"text-navy":"text-slate-400"}`}>{label}</p><p className="mt-1 text-xs text-slate-400">{date}</p></div></div>)}
        </div>
      </div>
    </div>
  );
}
