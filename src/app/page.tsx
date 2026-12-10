import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { formatPrice, whatsappLink } from "@/lib/format";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const dynamic = "force-dynamic";

function ProductCard({
  name,
  description,
  price,
  unit,
  image,
}: {
  name: string;
  description: string | null;
  price: number | null;
  unit: string | null;
  image: string | null;
}) {
  return (
    <div className="tilt-card group overflow-hidden rounded-2xl border border-brand/10 bg-white shadow-sm">
      {image && (
        <div className="aspect-[4/3] overflow-hidden bg-brand/5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`/img/${image}`}
            alt={name}
            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          />
        </div>
      )}
      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold leading-snug">{name}</h3>
          {price != null && (
            <p className="shrink-0 rounded-full bg-accent/15 px-2.5 py-1 text-sm font-bold text-brand-deep">
              {formatPrice(price)}
              {unit ? <span className="text-xs font-medium text-foreground/50"> /{unit}</span> : null}
            </p>
          )}
        </div>
        {description && (
          <p className="mt-1.5 text-sm text-foreground/60">{description}</p>
        )}
        <Link
          href="/commander"
          className="mt-3 inline-block rounded-full border border-brand/30 px-4 py-1.5 text-sm font-medium text-brand transition hover:bg-brand hover:text-white"
        >
          Commander
        </Link>
      </div>
    </div>
  );
}

const IT_SERVICES = [
  {
    title: "Administration réseau informatique",
    description:
      "Gestion et supervision de votre réseau d'entreprise : serveurs, postes, sécurité et sauvegardes.",
    icon: "M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01",
  },
  {
    title: "Installation & maintenance des ordinateurs",
    description:
      "Installation, configuration et maintenance de vos ordinateurs : systèmes, logiciels, dépannage rapide.",
    icon: "M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
  },
  {
    title: "Câblage réseaux",
    description:
      "Câblage structuré de vos bureaux : prises RJ45, baies de brassage, tests et certification des lignes.",
    icon: "M13 10V3L4 14h7v7l9-11h-7z",
  },
  {
    title: "Sage 100 Saari",
    description:
      "Installation, paramétrage et assistance sur Sage 100 : comptabilité, facturation et gestion commerciale.",
    icon: "M9 7h6m-5 4h4m5-9H5a2 2 0 00-2 2v16l4-3h12a2 2 0 002-2V4a2 2 0 00-2-2z",
  },
  {
    title: "Carte CIP renouvelable",
    description:
      "Accompagnement pour le renouvellement de votre carte d'identité personnelle (CIP) : dossier et démarches.",
    icon: "M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2",
  },
  {
    title: "Paiement SBEE / SONEB en ligne",
    description:
      "Payez vos factures SBEE, SONEB et autres services en ligne directement chez nous — reçu immédiat.",
    icon: "M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z",
  },
];

export default async function HomePage() {
  const products = await prisma.product.findMany({
    where: { active: true },
    orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
  });
  const yaourts = products.filter((p) => p.category === "YAOURT");
  const jus = products.filter((p) => p.category === "JUS");

  return (
    <>
      <SiteHeader />

      {/* HERO */}
      <section className="animated-gradient relative overflow-hidden text-white">
        <div className="blob-drift pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-accent/25 blur-3xl" />
        <div className="blob-drift-2 pointer-events-none absolute -bottom-32 -left-16 h-96 w-96 rounded-full bg-fuchsia-400/20 blur-3xl" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-2 md:py-24">
          <div>
            <p className="fade-up inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-widest">
              Cotonou-Godomey · Bénin
            </p>
            <h1 className="fade-up fade-up-1 mt-4 text-4xl font-extrabold leading-tight md:text-5xl">
              Yaourts artisanaux & jus 100% naturels
            </h1>
            <p className="fade-up fade-up-2 mt-4 max-w-lg text-lg text-white/85">
              Préparés chaque jour avec des ingrédients frais, sans
              conservateurs. Livraison partout à Cotonou — commandez sur
              WhatsApp en 2 minutes.
            </p>
            <div className="fade-up fade-up-3 mt-8 flex flex-wrap gap-3">
              <Link
                href="/commander"
                className="rounded-full bg-accent px-6 py-3 font-bold text-brand-deep shadow-lg transition hover:brightness-105"
              >
                Commander maintenant
              </Link>
              <a
                href="#informatique"
                className="rounded-full border border-white/40 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
              >
                Services informatiques
              </a>
            </div>
          </div>
          <div className="fade-up fade-up-2 relative hidden md:block">
            <div className="float-soft overflow-hidden rounded-3xl border-4 border-white/20 shadow-2xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/img/img-yaourt.jpg"
                alt="Yaourt artisanal AN-NOUR"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-5 -left-5 rounded-2xl bg-white px-4 py-3 text-foreground shadow-xl">
              <p className="text-xs font-medium text-foreground/60">À partir de</p>
              <p className="text-xl font-extrabold text-brand">150 F</p>
            </div>
          </div>
        </div>
      </section>

      {/* YAOURTS */}
      <section id="yaourts" className="mx-auto max-w-6xl px-4 py-16">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-accent">
              Nos yaourts
            </p>
            <h2 className="mt-1 text-3xl font-extrabold text-brand-deep">
              Crémeux, frais, faits maison
            </h2>
          </div>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {yaourts.map((p) => (
            <ProductCard key={p.id} {...p} />
          ))}
        </div>
      </section>

      {/* JUS */}
      <section id="jus" className="border-y border-brand/10 bg-cream">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <p className="text-sm font-bold uppercase tracking-widest text-accent">
            Nos jus naturels
          </p>
          <h2 className="mt-1 text-3xl font-extrabold text-brand-deep">
            Bissap, tamarin, gingembre, fruits frais
          </h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {jus.map((p) => (
              <ProductCard key={p.id} {...p} />
            ))}
          </div>
        </div>
      </section>

      {/* INFORMATIQUE */}
      <section id="informatique" className="mx-auto max-w-6xl px-4 py-16">
        <p className="text-sm font-bold uppercase tracking-widest text-accent">
          Services informatiques
        </p>
        <h2 className="mt-1 text-3xl font-extrabold text-brand-deep">
          Votre partenaire technique à Godomey
        </h2>
        <p className="mt-3 max-w-2xl text-foreground/70">
          En plus de nos produits artisanaux, AN-NOUR CENTER vous accompagne
          dans tous vos besoins informatiques — pour les entreprises comme
          pour les particuliers.
        </p>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {IT_SERVICES.map((s) => (
            <div
              key={s.title}
              className="tilt-card rounded-2xl border border-brand/10 bg-white p-5 shadow-sm"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand/10 text-brand">
                <svg
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.8}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d={s.icon} />
                </svg>
              </div>
              <h3 className="mt-3 font-semibold">{s.title}</h3>
              <p className="mt-1.5 text-sm text-foreground/60">{s.description}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 rounded-2xl bg-brand/5 p-5 text-sm text-foreground/75">
          <strong className="text-brand-deep">Besoin d&apos;un service ?</strong>{" "}
          Contactez-nous sur WhatsApp pour un devis gratuit :{" "}
          <a
            href={whatsappLink(
              "Bonjour AN-NOUR CENTER, je souhaite un devis pour un service informatique.",
            )}
            className="font-semibold text-brand underline underline-offset-2"
          >
            +229 97 94 70 67
          </a>
        </div>
      </section>


      {/* ASSISTANCE */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-brand-deep text-white">
        <div className="blob-drift pointer-events-none absolute -right-20 top-0 h-80 w-80 rounded-full bg-accent/15 blur-3xl" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-8 px-4 py-16 md:grid-cols-2">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-accent">
              Assistance informatique
            </p>
            <h2 className="mt-1 text-3xl font-extrabold">
              Un problème avec votre PC ? On vous rappelle.
            </h2>
            <p className="mt-3 text-white/75">
              Écran bleu, PC lent, virus, réseau capricieux ? Créez un ticket
              en 1 minute, joignez une capture d&apos;écran — un technicien
              vous rappelle directement sur WhatsApp.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/assistance"
                className="rounded-full bg-accent px-6 py-3 font-bold text-slate-900 shadow-lg transition hover:brightness-105"
              >
                Créer un ticket
              </Link>
            </div>
          </div>
          <div className="grid gap-3">
            {[
              { icon: "📸", text: "Capture d'écran du problème" },
              { icon: "🎫", text: "Ticket créé en 1 minute" },
              { icon: "📞", text: "Rappel WhatsApp par un technicien" },
            ].map((f, i) => (
              <div
                key={f.text}
                className={`fade-up fade-up-${i + 1} flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 backdrop-blur`}
              >
                <span className="text-2xl">{f.icon}</span>
                <span className="font-medium">{f.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COMMENT COMMANDER */}
      <section id="contact" className="border-t border-brand/10 bg-gradient-to-b from-cream to-background">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="text-center text-3xl font-extrabold text-brand-deep">
            Commander en 3 étapes
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              {
                n: "1",
                title: "Choisissez vos produits",
                text: "Remplissez le bon de commande en ligne : yaourts, jus, quantités.",
              },
              {
                n: "2",
                title: "Confirmez sur WhatsApp",
                text: "Votre commande est transmise directement — réponse en quelques minutes.",
              },
              {
                n: "3",
                title: "Recevez votre livraison",
                text: "Livraison partout à Cotonou. Paiement à la livraison ou par Mobile Money.",
              },
            ].map((step) => (
              <div
                key={step.n}
                className="rounded-2xl border border-brand/10 bg-white p-6 text-center shadow-sm"
              >
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-brand text-xl font-extrabold text-white">
                  {step.n}
                </div>
                <h3 className="mt-4 font-bold">{step.title}</h3>
                <p className="mt-2 text-sm text-foreground/60">{step.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              href="/commander"
              className="inline-block rounded-full bg-brand px-8 py-3.5 font-bold text-white shadow-lg transition hover:bg-brand-deep"
            >
              Passer ma commande
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter />

      {/* Bouton WhatsApp flottant */}
      <a
        href={whatsappLink("Bonjour AN-NOUR CENTER, je voudrais passer une commande.")}
        aria-label="Commander sur WhatsApp"
        className="pulse-ring fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] shadow-xl transition hover:scale-110"
      >
        <svg className="h-7 w-7 fill-white" viewBox="0 0 24 24">
          <path d="M17.5 14.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.5 0 1.47 1.07 2.9 1.22 3.1.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.62.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2-1.41.25-.7.25-1.29.18-1.41-.07-.12-.27-.2-.57-.35m-5.42 7.4h-.01a9.87 9.87 0 01-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.85 9.85 0 01-1.51-5.26c0-5.45 4.44-9.88 9.9-9.88a9.83 9.83 0 019.88 9.89c0 5.45-4.44 9.88-9.89 9.88m8.42-18.3A11.82 11.82 0 0012.05 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 005.68 1.44c6.56 0 11.9-5.33 11.9-11.9 0-3.18-1.24-6.16-3.48-8.4" />
        </svg>
      </a>
    </>
  );
}
