import { whatsappLink } from "@/lib/format";

export function SiteFooter() {
  return (
    <footer className="border-t border-brand/10 bg-brand-deep text-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-3">
        <div>
          <p className="text-lg font-bold">AN-NOUR CENTER</p>
          <p className="mt-2 text-sm text-white/70">
            Yaourts artisanaux, jus naturels et services informatiques à
            Cotonou-Godomey.
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-white/60">
            Contact
          </p>
          <p className="mt-2 text-sm">
            WhatsApp :{" "}
            <a
              href={whatsappLink("Bonjour AN-NOUR CENTER !")}
              className="underline decoration-accent underline-offset-2"
            >
              +229 97 94 70 67
            </a>
          </p>
          <p className="mt-1 text-sm text-white/70">Cotonou-Godomey, Bénin</p>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-white/60">
            Horaires
          </p>
          <p className="mt-2 text-sm text-white/70">
            Lundi — Samedi : 7h30 à 19h
          </p>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-white/50">
        © {new Date().getFullYear()} AN-NOUR CENTER — Tous droits réservés
      </div>
    </footer>
  );
}
