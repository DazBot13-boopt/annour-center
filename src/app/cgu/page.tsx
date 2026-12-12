import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Conditions d’utilisation — AN-NOUR CENTER",
  description: "Les règles d’utilisation du site et des services AN-NOUR CENTER.",
};

export default function CguPage() {
  return (
    <main className="mx-auto max-w-3xl px-5 py-14 sm:px-8">
      <Link href="/" className="text-sm font-bold text-brand hover:text-accent">
        ← Retour à l’accueil
      </Link>

      <h1 className="mt-6 font-serif text-4xl font-semibold leading-tight">
        Conditions d’utilisation
      </h1>
      <p className="mt-2 text-sm text-muted">Dernière mise à jour : décembre 2026</p>

      <div className="mt-8 space-y-8 text-[15px] leading-7 text-foreground/85">
        <section>
          <h2 className="font-serif text-xl font-semibold text-brand-deep">Le service</h2>
          <p className="mt-2">
            Le site AN-NOUR CENTER permet de découvrir nos yaourts artisanaux et
            jus naturels préparés à Cotonou-Godomey, de passer commande en ligne
            et de demander une assistance informatique. La commande en ligne est
            une réservation : elle est confirmée et finalisée directement avec
            l’équipe sur WhatsApp.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl font-semibold text-brand-deep">Commandes et paiement</h2>
          <ul className="mt-2 list-disc space-y-1.5 pl-5">
            <li>Les prix affichés sont en francs CFA et peuvent évoluer ; le prix confirmé sur WhatsApp fait foi.</li>
            <li>La commande n’est validée qu’après confirmation de l’équipe sur WhatsApp.</li>
            <li>Le paiement se fait à la livraison ou par mobile money (le code QR MoMo est présenté après la commande).</li>
            <li>En cas d’indisponibilité d’un produit, l’équipe vous propose un remplacement ou un remboursement.</li>
          </ul>
        </section>

        <section>
          <h2 className="font-serif text-xl font-semibold text-brand-deep">Assistance informatique</h2>
          <p className="mt-2">
            Les demandes d’assistance déposées sur le site donnent lieu à un
            rappel de l’équipe par téléphone ou WhatsApp. Le diagnostic initial
            est gratuit ; toute intervention payante fait l’objet d’un accord
            préalable sur le prix avant réalisation.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl font-semibold text-brand-deep">Utilisation correcte du site</h2>
          <ul className="mt-2 list-disc space-y-1.5 pl-5">
            <li>Ne pas transmettre de contenus illégaux, offensants ou sans rapport avec le service ;</li>
            <li>Fournir un numéro de téléphone valide pour pouvoir être recontacté ;</li>
            <li>Ne pas tenter d’accéder à l’espace administrateur sans autorisation.</li>
          </ul>
          <p className="mt-2">
            Les demandes manifestement abusives ou frauduleuses pourront être
            supprimées sans réponse.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl font-semibold text-brand-deep">Responsabilité</h2>
          <p className="mt-2">
            Nous faisons notre possible pour garder le site disponible et les
            informations exactes, sans pouvoir le garantir en permanence. Les
            photos de produits sont illustratives. AN-NOUR CENTER ne saurait
            être tenu responsable des dommages indirects liés à l’utilisation du
            site.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl font-semibold text-brand-deep">Contact</h2>
          <p className="mt-2">
            Pour toute question : WhatsApp et téléphone au +229 97 94 70 67,
            ou directement à la boutique à Cotonou-Godomey, Bénin.
          </p>
        </section>
      </div>
    </main>
  );
}
