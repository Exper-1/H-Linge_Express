import { Bell, ChevronRight, CircleDollarSign, PackageCheck, ShoppingBag, Users } from "lucide-react";
import { demoOrders } from "@/lib/data";
import { formatFCFA } from "@/lib/utils";

export default function PressingDashboard() {
  const cards = [
    ["Commandes aujourd’hui","18",ShoppingBag,"text-emerald","bg-emerald/10"],
    ["En cours","7",PackageCheck,"text-blue-600","bg-blue-50"],
    ["Prêtes","4",PackageCheck,"text-amber-600","bg-amber-50"],
    ["Chiffre d’affaires","482 500 FCFA",CircleDollarSign,"text-violet-600","bg-violet-50"],
  ] as const;
  return (
    <div className="mx-auto max-w-7xl px-5 py-10 lg:px-8">
      <div className="flex items-center justify-between"><div><p className="text-sm text-slate-500">Tableau de bord</p><h1 className="mt-1 text-3xl font-black text-navy">Cotonou Propre</h1></div><button className="grid h-11 w-11 place-items-center rounded-full bg-white shadow-soft"><Bell size={18}/></button></div>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{cards.map(([label,value,Icon,color,bg])=><div key={label} className="rounded-2xl bg-white p-5 shadow-soft"><div className={`grid h-10 w-10 place-items-center rounded-xl ${bg} ${color}`}><Icon size={19}/></div><p className="mt-5 text-xs font-bold uppercase tracking-wide text-slate-400">{label}</p><p className="mt-2 text-2xl font-black text-navy">{value}</p></div>)}</div>
      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_280px]">
        <section className="overflow-hidden rounded-2xl bg-white shadow-soft"><div className="flex items-center justify-between p-5"><h2 className="font-black">Commandes récentes</h2><button className="text-sm font-bold text-emerald">Voir tout</button></div><div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead className="bg-slate-50 text-xs uppercase text-slate-400"><tr><th className="p-4">Commande</th><th className="p-4">Client</th><th className="p-4">Statut</th><th className="p-4">Montant</th><th></th></tr></thead><tbody>{demoOrders.map((order)=><tr key={order.number} className="border-t"><td className="p-4 font-bold">{order.number}</td><td className="p-4">{order.customer}</td><td className="p-4"><span className="rounded-full bg-emerald/10 px-2 py-1 text-xs font-bold text-emerald">{order.status}</span></td><td className="p-4 font-bold">{formatFCFA(order.total)}</td><td className="p-4"><ChevronRight size={16}/></td></tr>)}</tbody></table></div></section>
        <aside className="rounded-2xl bg-navy p-5 text-white"><Users className="text-emerald"/><p className="mt-5 text-sm text-slate-300">Clients enregistrés</p><p className="mt-1 text-3xl font-black">1 284</p><p className="mt-5 text-xs text-emerald">+12 % ce mois</p></aside>
      </div>
    </div>
  );
}
