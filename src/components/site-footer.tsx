import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="mt-12 hidden border-t border-slate-200 bg-white sm:block sm:mt-20">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-12 md:grid-cols-4 lg:px-8">
        <div>
          <div className="font-bold text-navy">Linge Express Quartier</div>
          <p className="mt-3 text-sm leading-6 text-slate-500">Le pressing de proximité, simplement.</p>
        </div>
        <div className="text-sm"><div className="mb-3 font-bold">Découvrir</div><div className="space-y-2 text-slate-500"><Link className="block" href="/pressings">Pressings</Link><Link className="block" href="/suivi">Suivi</Link></div></div>
        <div className="text-sm"><div className="mb-3 font-bold">Professionnels</div><div className="space-y-2 text-slate-500"><Link className="block" href="/pressing/dashboard">Espace pressing</Link><Link className="block" href="/admin">Administration</Link></div></div>
        <div className="text-sm"><div className="mb-3 font-bold">Aide</div><div className="space-y-2 text-slate-500"><Link className="block" href="/contact">Nous contacter</Link><span className="block">Conditions générales</span></div></div>
      </div>
    </footer>
  );
}
