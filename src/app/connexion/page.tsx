"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const [mode, setMode] = useState<"login"|"signup">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setMessage("");
    try {
      const supabase = createClient();
      if (mode === "login") {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        setMessage("Connexion réussie. Vous pouvez maintenant utiliser votre espace.");
        window.location.assign("/");
      } else {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: { data: { full_name: fullName } },
        });
        if (error) throw error;
        setMessage("Inscription enregistrée. Consultez votre e-mail pour confirmer votre compte.");
      }
    } catch (error) {
      setMessage(error instanceof Error && error.message === "SUPABASE_NOT_CONFIGURED"
        ? "L’authentification n’est pas configurée. Ajoutez les variables Supabase dans .env.local."
        : "Échec de l’opération. Vérifiez vos informations ou votre connexion.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md items-center px-4 py-8 sm:px-5 sm:py-12">
      <form onSubmit={submit} className="w-full rounded-3xl bg-white p-7 shadow-soft">
        <h1 className="text-3xl font-black text-navy">{mode === "login" ? "Connexion" : "Inscription"}</h1><p className="mt-2 text-sm text-slate-500">Accédez à votre espace Linge Express.</p>
        {mode === "signup" && <label className="mt-7 block text-sm font-bold">Nom complet<input value={fullName} onChange={(event)=>setFullName(event.target.value)} required className="mt-2 w-full rounded-xl border border-slate-200 p-3 outline-none focus:border-emerald" type="text" placeholder="Votre nom"/></label>}
        <label className={`${mode === "signup" ? "mt-4" : "mt-7"} block text-sm font-bold`}>Adresse e-mail<input value={email} onChange={(event)=>setEmail(event.target.value)} required className="mt-2 w-full rounded-xl border border-slate-200 p-3 outline-none focus:border-emerald" type="email" placeholder="vous@example.com"/></label>
        <label className="mt-4 block text-sm font-bold">Mot de passe<input value={password} onChange={(event)=>setPassword(event.target.value)} required minLength={8} className="mt-2 w-full rounded-xl border border-slate-200 p-3 outline-none focus:border-emerald" type="password" placeholder="••••••••"/></label>
        {message && <p role="status" className="mt-4 rounded-xl bg-slate-50 p-3 text-sm text-slate-600">{message}</p>}
        <button disabled={loading} type="submit" className="mt-6 w-full rounded-xl bg-emerald py-3 font-bold text-white disabled:opacity-60">{loading ? "Veuillez patienter…" : mode === "login" ? "Se connecter" : "Créer mon compte"}</button>
        <button type="button" onClick={()=>{setMode(mode==="login"?"signup":"login");setMessage("");}} className="mt-5 w-full text-center text-sm text-slate-500"> {mode === "login" ? "Pas encore de compte ? " : "Vous avez déjà un compte ? "}<span className="font-bold text-emerald">{mode === "login" ? "Créer un compte" : "Se connecter"}</span></button>
      </form>
    </div>
  );
}
