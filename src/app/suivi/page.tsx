"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export default function TrackingPage() {
  const [number, setNumber] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function track(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setMessage("");
    try {
      const supabase = createClient();
      const { data, error } = await supabase
        .from("orders")
        .select("number,status,created_at,delivery_at")
        .eq("number", number.trim().toUpperCase())
        .maybeSingle();
      if (error) throw error;
      if (!data) {
        setMessage("Aucune commande ne correspond à ce numéro.");
        return;
      }
      setMessage(`Commande ${data.number} trouvée. Statut actuel : ${data.status}.`);
    } catch (error) {
      setMessage(error instanceof Error && error.message === "SUPABASE_NOT_CONFIGURED"
        ? "Le suivi en ligne n’est pas encore disponible : la configuration Supabase est requise."
        : "Impossible de consulter cette commande pour le moment.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-5 sm:py-12 lg:px-8">
      <h1 className="text-3xl font-black text-navy sm:text-4xl">Suivre une commande</h1>
      <p className="mt-3 text-slate-600">Entrez le numéro communiqué lors de la confirmation de votre commande.</p>
      <form onSubmit={track} className="mt-6 flex rounded-2xl bg-white p-3 shadow-soft">
        <label htmlFor="order-number" className="sr-only">Numéro de commande</label>
        <Search className="ml-2 mt-3 text-slate-400" aria-hidden="true"/>
        <input id="order-number" value={number} onChange={(event)=>setNumber(event.target.value)} required className="min-w-0 flex-1 px-3 outline-none" placeholder="LEQ-2026-00001"/>
        <button disabled={loading} className="rounded-xl bg-navy px-5 py-3 font-bold text-white disabled:opacity-60">{loading ? "Recherche…" : "Suivre"}</button>
      </form>
      {message && <div role="status" className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 text-sm text-slate-700">{message}</div>}
    </div>
  );
}
