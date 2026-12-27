export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-5 sm:py-12 lg:px-8">
      <h1 className="text-4xl font-black text-navy">Besoin d’aide ?</h1><p className="mt-3 text-slate-600">Notre équipe vous répond rapidement.</p>
      <form className="mt-8 grid gap-4 rounded-2xl bg-white p-6 shadow-soft"><input className="rounded-xl border p-3" placeholder="Votre nom"/><input className="rounded-xl border p-3" type="email" placeholder="Votre e-mail"/><textarea className="min-h-32 rounded-xl border p-3" placeholder="Comment pouvons-nous vous aider ?"/><button type="button" className="rounded-xl bg-emerald py-3 font-bold text-white">Envoyer le message</button></form>
    </div>
  );
}
