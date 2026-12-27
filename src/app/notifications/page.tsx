import { Bell, CheckCircle2, Truck } from "lucide-react";

export default function NotificationsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-5 sm:py-12 lg:px-8">
      <h1 className="text-3xl font-black text-navy">Notifications</h1>
      <div className="mt-6 space-y-3">
        {[["Votre linge est prêt","Commande LEQ-2026-00018 · 12 h 20",Bell],["Paiement confirmé","Paiement de 18 400 FCFA reçu · 10 h 05",CheckCircle2],["Livraison programmée","Demain entre 16 h 00 et 18 h 00 · Hier",Truck]].map(([title,detail,Icon])=>{const I=Icon as typeof Bell; return <article key={String(title)} className="flex gap-4 rounded-2xl bg-white p-5 shadow-soft"><div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-emerald/10 text-emerald"><I size={18}/></div><div><p className="font-bold text-navy">{String(title)}</p><p className="mt-1 text-sm text-slate-500">{String(detail)}</p></div></article>;})}
      </div>
    </div>
  );
}
