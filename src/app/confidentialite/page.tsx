import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Politique de confidentialité — AN-NOUR CENTER",
  description:
    "Comment AN-NOUR CENTER collecte, utilise et protège vos informations personnelles.",
};

export default function ConfidentialitePage() {
  return (
    <main className="mx-auto max-w-3xl px-5 py-14 sm:px-8">
      <Link href="/" className="text-sm font-bold text-brand hover:text-accent">
        ← Retour à l’accueil
      </Link>

      <h1 className="mt-6 font-serif text-4xl font-semibold leading-tight">
        Politique de confidentialité
      </h1>
      <p className="mt-2 text-sm text-muted">
        Dernière mise à jour : décembre 2026
      </p>

      <div className="mt-8 space-y-8 text-[15px] leading-7 text-foreground/85">
        <section>
          <h2 className="font-serif text-xl font-semibold text-brand-deep">
            Qui nous sommes
          </h2>
          <p className="mt-2">
            AN-NOUR CENTER est une petite entreprise de Cotonou-Godomey (Bénin)
            qui prépare et vend des yaourts artisanaux et des jus naturels, et
            qui propose des services informatiques de proximité. Vous pouvez
            nous joindre au +229 97 94 70 67 ou sur WhatsApp.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl font-semibold text-brand-deep">
            Les informations que nous collectons
          </h2>
          <ul className="mt-2 list-disc space-y-1.5 pl-5">
            <li>
              <strong>Commandes</strong> : votre nom, votre numéro de téléphone,
              le contenu de votre commande et votre note éventuelle.
            </li>
            <li>
              <strong>Demandes d’assistance</strong> : votre nom, votre numéro de
              téléphone, la description de votre problème et la capture d’écran
              que vous choisissez de nous envoyer.
            </li>
            <li>
              <strong>Espace administrateur</strong> : les identifiants de
              connexion de l’équipe, protégés par un mot de passe chiffré.
            </li>
          </ul>
          <p className="mt-2">
            Nous ne collectons aucune donnée de paiement sur ce site : les
            commandes se confirment directement sur WhatsApp.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl font-semibold text-brand-deep">
            Comment nous utilisons ces informations
          </h2>
          <ul className="mt-2 list-disc space-y-1.5 pl-5">
            <li>Préparer et suivre vos commandes de yaourts et de jus ;</li>
            <li>
              Vous recontacter — par téléphone ou WhatsApp — au sujet de votre
              commande ou de votre demande d’assistance ;
            </li>
            <li>
              Assurer le fonctionnement et la sécurité du site (par exemple la
              limitation des tentatives de connexion à l’espace administrateur).
            </li>
          </ul>
          <p className="mt-2">
            Nous ne vendons ni ne partageons vos informations avec des tiers à
            des fins publicitaires.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl font-semibold text-brand-deep">
            Conservation et sécurité
          </h2>
          <p className="mt-2">
            Vos informations sont conservées dans une base de données sécurisée,
            accessible uniquement à l’équipe d’AN-NOUR CENTER. Les mots de passe
            sont stockés sous forme chiffrée (argon2) et les connexions au site
            sont chiffrées (HTTPS). Nous conservons les commandes et les tickets
            le temps nécessaire au suivi de la relation client.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl font-semibold text-brand-deep">
            Vos droits
          </h2>
          <p className="mt-2">
            Vous pouvez à tout moment nous demander de consulter, corriger ou
            supprimer les informations vous concernant (commandes, tickets,
            captures d’écran). Il suffit de nous écrire sur WhatsApp au
            +229 97 94 70 67 ou de passer nous voir à Godomey.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl font-semibold text-brand-deep">
            Cookies
          </h2>
          <p className="mt-2">
            Le site n’utilise aucun cookie de suivi ni de mesure d’audience.
            Seul un cookie technique de session est utilisé pour l’espace
            administrateur ; il ne sert pas à vous suivre.
          </p>
        </section>
      </div>
    </main>
  );
}
