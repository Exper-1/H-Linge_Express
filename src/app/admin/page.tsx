import { Building2, CircleDollarSign, ShoppingBag, Users } from "lucide-react";

export default function AdminPage() {
  const cards = [["Pressings actifs","12",Building2],["Utilisateurs","1 847",Users],["Commandes","284",ShoppingBag],["Volume du mois","4,8 M FCFA",CircleDollarSign]] as const;
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-5 sm:py-10 lg:px-8">
      <p className="text-sm text-slate-500">Super administration</p><h1 className="mt-1 text-3xl font-black text-navy">Vue globale</h1>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{cards.map(([label,value,Icon])=><div key={label} className="rounded-2xl bg-white p-5 shadow-soft"><Icon className="text-emerald"/><p className="mt-5 text-sm text-slate-500">{label}</p><p className="mt-2 text-2xl font-black">{value}</p></div>)}</div>
    </div>
  );
}
