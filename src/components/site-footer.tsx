import Link from "next/link";

const WHATSAPP_URL = "https://wa.me/22997947067?text=Bonjour%20AN-NOUR%20CENTER";

export function SiteFooter() {
  return (
    <footer id="contact" className="scroll-mt-24 border-t border-brand-deep/20 bg-brand-deep text-cream">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <p className="kicker kicker-bare text-accent">Au revoir, et à bientôt</p>
        <h2 className="mt-5 max-w-3xl font-serif text-[clamp(2rem,5vw,3.5rem)] font-semibold leading-[1.02]">
          Le goût du frais, le service de proximité.
        </h2>

        <div className="mt-14 grid gap-10 border-t border-white/15 pt-10 md:grid-cols-[1.3fr_1fr_1fr]">
          <div className="max-w-sm">
            <p className="font-serif text-lg tracking-[.08em] text-cream">AN-NOUR CENTER</p>
            <p className="mt-3 text-sm leading-6 text-cream/65">
              Yaourts artisanaux, jus naturels et assistance informatique, au cœur de Cotonou-Godomey.
            </p>
          </div>

          <nav aria-label="Liens du site">
            <p className="text-[10px] font-bold uppercase tracking-[.24em] text-cream/45">Le site</p>
            <ul className="mt-4 space-y-2.5 font-serif text-[15px] text-cream/90">
              <li><Link href="/#produits" className="transition-colors hover:text-accent">Le comptoir</Link></li>
              <li><Link href="/commander" className="transition-colors hover:text-accent">Passer commande</Link></li>
              <li><Link href="/#informatique" className="transition-colors hover:text-accent">Service informatique</Link></li>
              <li><Link href="/assistance" className="transition-colors hover:text-accent">Demande d’assistance</Link></li>
            </ul>
          </nav>

          <div>
            <p className="text-[10px] font-bold uppercase tracking-[.24em] text-cream/45">Nous joindre</p>
            <div className="mt-4 space-y-3 text-sm">
              <p className="text-cream/80">Cotonou-Godomey · Bénin</p>
              <a href="tel:+22997947067" className="block font-serif text-lg text-cream transition-colors hover:text-accent">
                +229 97 94 70 67
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border-b border-accent/50 pb-0.5 font-serif italic text-accent transition-colors hover:border-accent"
              >
                Écrire sur WhatsApp <span aria-hidden="true" className="not-italic">→</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/12">
        <div className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-5 text-[11px] uppercase tracking-[.18em] text-cream/45 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
          <p>© {new Date().getFullYear()} AN-NOUR CENTER · Godomey, Bénin</p>
          <Link href="/confidentialite" className="transition-colors hover:text-accent">
            Politique de confidentialité
          </Link>
          <Link href="/cgu" className="transition-colors hover:text-accent">
            Conditions d’utilisation
          </Link>
          <p>Fait avec soin, tout près de chez vous</p>
        </div>
      </div>
    </footer>
  );
}
