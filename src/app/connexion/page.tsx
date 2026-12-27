export default function LoginPage() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md items-center px-5 py-12">
      <form className="w-full rounded-3xl bg-white p-7 shadow-soft">
        <h1 className="text-3xl font-black text-navy">Connexion</h1><p className="mt-2 text-sm text-slate-500">Accédez à votre espace Linge Express.</p>
        <label className="mt-7 block text-sm font-bold">Adresse e-mail<input className="mt-2 w-full rounded-xl border border-slate-200 p-3 outline-none focus:border-emerald" type="email" placeholder="vous@example.com"/></label>
        <label className="mt-4 block text-sm font-bold">Mot de passe<input className="mt-2 w-full rounded-xl border border-slate-200 p-3 outline-none focus:border-emerald" type="password" placeholder="••••••••"/></label>
        <button type="button" className="mt-6 w-full rounded-xl bg-emerald py-3 font-bold text-white">Se connecter</button>
        <p className="mt-5 text-center text-sm text-slate-500">Pas encore de compte ? <span className="font-bold text-emerald">Créer un compte</span></p>
      </form>
    </div>
  );
}
