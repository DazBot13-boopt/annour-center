export function SiteFooter() {
  return (
    <footer id="contact" className="bg-brand-deep text-cream">
      <div className="mx-auto grid max-w-7xl gap-9 px-5 py-12 sm:px-8 md:grid-cols-[1fr_auto] md:items-end lg:px-12">
        <div>
          <p className="text-xs font-bold uppercase tracking-[.2em] text-accent">AN-NOUR CENTER</p>
          <h2 className="mt-3 max-w-xl text-2xl font-bold leading-tight sm:text-3xl">Le goût du frais, le service de proximité.</h2>
          <p className="mt-3 text-sm text-cream/70">Cotonou-Godomey · Bénin</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a href="tel:+22997947067" className="inline-flex min-h-12 items-center rounded-full border border-white/25 px-5 text-sm font-semibold transition hover:bg-white/10">+229 97 94 70 67</a>
          <a href="https://wa.me/22997947067?text=Bonjour%20AN-NOUR%20CENTER" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center rounded-full bg-accent px-5 text-sm font-bold text-brand-deep transition hover:brightness-105">Écrire sur WhatsApp</a>
        </div>
      </div>
      <div className="border-t border-white/15 px-5 py-4 text-center text-xs text-cream/55">© AN-NOUR CENTER · Godomey, Bénin</div>
    </footer>
  );
}
