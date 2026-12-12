import Image from "next/image";
import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { listProducts, productImageSrc, type ProductRecord } from "@/lib/catalog";
import { formatPrice } from "@/lib/format";

export const dynamic = "force-dynamic";

const services = [
  "Administration réseau & sécurité",
  "Installation et maintenance PC",
  "Câblage réseau structuré",
  "Sage 100 Saari",
  "Renouvellement de carte CIP",
  "Paiement SBEE / SONEB",
];

function pad(n: number) {
  return n.toString().padStart(2, "0");
}

function ProductEntry({ product, index }: { product: ProductRecord; index: number }) {
  const image = productImageSrc(product.image);
  return (
    <article className="product-card group">
      <Link href={`/commander?productId=${encodeURIComponent(product.id)}`} className="block">
        <div className="relative aspect-[4/5] overflow-hidden rounded-card border border-line bg-cream-deep">
          {image ? (
            <Image
              src={image}
              alt={product.name}
              fill
              sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 31vw"
              className="ph-img object-cover"
            />
          ) : (
            <div className="grid size-full place-items-center font-serif text-sm italic text-muted">Photo à venir</div>
          )}
          <span className="absolute left-0 top-4 bg-cream px-3 py-1 font-serif text-xs italic text-brand-deep">
            {pad(index)}
          </span>
        </div>
        <div className="mt-4 flex items-baseline justify-between gap-4 border-b border-line pb-4">
          <h4 className="font-serif text-xl font-semibold leading-snug text-brand-deep">{product.name}</h4>
          <span className="shrink-0 font-serif text-lg text-accent-deep">
            {product.price === null ? "—" : formatPrice(product.price)}
          </span>
        </div>
      </Link>
      <p className="mt-3 text-sm leading-6 text-muted">
        {product.description ?? "Préparé avec soin à Godomey."}
        {product.unit ? <span className="text-muted/70"> · {product.unit}</span> : null}
      </p>
      <Link
        href={`/commander?productId=${encodeURIComponent(product.id)}`}
        className="mt-3 inline-flex items-center gap-1.5 font-serif italic text-brand transition-colors hover:text-accent"
      >
        Choisir <span aria-hidden="true" className="not-italic transition-transform group-hover:translate-x-0.5">→</span>
      </Link>
    </article>
  );
}

export default async function HomePage() {
  const products = await listProducts({ activeOnly: true, orderableOnly: true });
  const yaourts = products.filter((p) => p.category === "YAOURT");
  const jus = products.filter((p) => p.category === "JUS");

  const groups: { key: string; num: string; title: string; note: string; items: ProductRecord[] }[] = [
    { key: "yaourt", num: "I", title: "Yaourts artisanaux", note: "Crémeux, préparés au lait frais, chaque jour.", items: yaourts },
    { key: "jus", num: "II", title: "Jus naturels", note: "Fruits pressés du matin, sans artifice.", items: jus },
  ].filter((g) => g.items.length > 0);

  return (
    <>
      <SiteHeader />
      <main className="home-page depth-page bg-cream">
        {/* -------------------------------------------------------------- Hero */}
        <section className="mx-auto max-w-7xl px-5 pb-10 pt-14 sm:px-8 sm:pb-16 sm:pt-20 lg:px-12">
          <div className="motion-rise grid gap-10 lg:grid-cols-[1.05fr_.95fr] lg:items-end">
            <div>
              <p className="kicker text-accent-deep">Cotonou-Godomey · Bénin</p>
              <h1 className="mt-7 font-serif text-[clamp(3rem,8vw,6.5rem)] font-semibold leading-[.95] tracking-[-.02em] text-brand-deep">
                Du bon,<br />du frais,<br /><span className="italic text-brand">tout près.</span>
              </h1>
            </div>
            <div className="lg:pb-3">
              <p className="lede max-w-md text-foreground/85">
                Une petite maison de Godomey où l’on prépare chaque jour des yaourts et des jus
                naturels — et où l’on répare aussi votre ordinateur.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-6">
                <a
                  href="#produits"
                  className="group inline-flex items-center gap-2.5 bg-brand px-7 py-3.5 font-serif text-base italic text-cream transition-colors hover:bg-brand-deep"
                >
                  Découvrir le comptoir
                  <span aria-hidden="true" className="not-italic transition-transform group-hover:translate-x-0.5">→</span>
                </a>
                <Link href="/commander" className="border-b border-brand/40 pb-0.5 font-serif italic text-brand-deep transition-colors hover:border-accent hover:text-accent">
                  Passer commande
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ---------------------------------------------------- Photo plein cadre */}
        <section className="motion-rise-delay">
          <figure className="relative h-[52vh] min-h-[22rem] w-full overflow-hidden sm:h-[66vh]">
            <Image src="/img/img-yaourt.jpg" alt="Yaourts artisanaux AN-NOUR CENTER" fill priority sizes="100vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-deep/35 to-transparent" />
            <figcaption className="absolute bottom-5 left-5 right-5 mx-auto max-w-7xl sm:bottom-7 lg:px-6">
              <span className="caption text-cream/90">Les yaourts du jour, préparés au comptoir de Godomey.</span>
            </figcaption>
          </figure>
        </section>

        {/* --------------------------------------------------------- Manifeste */}
        <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
          <div className="grid gap-8 lg:grid-cols-[.4fr_.6fr] lg:gap-16">
            <p className="kicker kicker-bare text-accent-deep">Notre maison</p>
            <div className="max-w-2xl">
              <p className="dropcap font-serif text-[clamp(1.4rem,2.6vw,2rem)] font-normal leading-[1.45] text-brand-deep">
                Tout commence par un geste simple : du lait frais, des fruits mûrs, et le temps qu’il
                faut. Ici, rien n’est industriel. Chaque pot et chaque bouteille sortent de nos mains,
                pour le plaisir d’un bon produit partagé entre voisins.
              </p>
              <div className="rule mt-10" />
              <div className="mt-6 flex flex-wrap gap-x-12 gap-y-4 font-serif text-brand-deep">
                <span><span className="text-accent-deep">·</span> Fait maison, chaque jour</span>
                <span><span className="text-accent-deep">·</span> À Cotonou-Godomey</span>
                <span><span className="text-accent-deep">·</span> Un contact direct, humain</span>
              </div>
            </div>
          </div>
        </section>

        {/* ----------------------------------------------------------- Produits */}
        <section id="produits" className="scroll-mt-24 border-t border-line bg-surface">
          <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="kicker text-accent-deep">01 — Le comptoir gourmand</p>
                <h2 className="mt-5 font-serif text-[clamp(2.4rem,5vw,4rem)] font-semibold leading-[1] text-brand-deep">
                  La carte du jour.
                </h2>
              </div>
              <p className="max-w-sm font-serif text-base italic leading-7 text-muted">
                Des produits choisis, des saveurs franches — à composer et à commander en quelques gestes.
              </p>
            </div>

            {groups.length > 0 ? (
              <div className="mt-16 space-y-20">
                {groups.map((group) => (
                  <div key={group.key}>
                    <div className="flex items-baseline gap-5 border-b border-brand-deep/25 pb-4">
                      <span className="font-serif text-2xl italic text-accent-deep">{group.num}</span>
                      <h3 className="font-serif text-2xl font-semibold text-brand-deep sm:text-3xl">{group.title}</h3>
                      <span className="ml-auto hidden font-serif text-sm italic text-muted sm:block">{group.note}</span>
                    </div>
                    <div className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
                      {group.items.map((product, i) => (
                        <ProductEntry key={product.id} product={product} index={i + 1} />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-12 border border-line bg-cream p-10 text-center font-serif text-lg italic text-muted">
                Le catalogue est en cours de mise à jour. Appelez-nous pour connaître les produits du jour.
              </p>
            )}

            <div className="mt-16 border-t border-line pt-10 text-center">
              <Link
                href="/commander"
                className="group inline-flex items-center gap-2.5 bg-brand px-8 py-4 font-serif text-lg italic text-cream transition-colors hover:bg-brand-deep"
              >
                Composer ma commande
                <span aria-hidden="true" className="not-italic transition-transform group-hover:translate-x-0.5">→</span>
              </Link>
            </div>
          </div>
        </section>

        {/* ---------------------------------------------------------- Citation */}
        <section className="border-y border-brand-deep/15 bg-brand-deep text-cream">
          <div className="mx-auto max-w-5xl px-5 py-20 text-center sm:px-8 sm:py-28 lg:px-12">
            <p className="kicker kicker-bare justify-center text-accent">Notre promesse</p>
            <blockquote className="mt-8 font-serif text-[clamp(1.8rem,4.5vw,3.25rem)] font-normal italic leading-[1.2]">
              « Du bon, du frais, préparé chaque matin — et servi avec le sourire. »
            </blockquote>
          </div>
        </section>

        {/* ------------------------------------------------------- Informatique */}
        <section id="informatique" className="scroll-mt-24 border-b border-line bg-cream">
          <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
            <div className="grid gap-10 lg:grid-cols-[.9fr_1.1fr] lg:gap-20">
              <div>
                <p className="kicker text-accent-deep">02 — Au-delà du comptoir</p>
                <h2 className="mt-5 font-serif text-[clamp(2.2rem,4.5vw,3.5rem)] font-semibold leading-[1.02] text-brand-deep">
                  Un coup de main pour votre informatique.
                </h2>
                <p className="mt-6 max-w-md text-[15px] leading-7 text-muted">
                  Pour les entreprises comme pour les particuliers, l’équipe AN-NOUR CENTER vous
                  accompagne avec des solutions concrètes et un contact direct.
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-6">
                  <a href="tel:+22997947067" className="group inline-flex items-center gap-2.5 bg-brand px-7 py-3.5 font-serif text-base italic text-cream transition-colors hover:bg-brand-deep">
                    Parler à un technicien
                    <span aria-hidden="true" className="not-italic transition-transform group-hover:translate-x-0.5">→</span>
                  </a>
                  <Link href="/assistance" className="border-b border-brand/40 pb-0.5 font-serif italic text-brand-deep transition-colors hover:border-accent hover:text-accent">
                    Ouvrir une demande
                  </Link>
                </div>
              </div>
              <ul className="service-list">
                {services.map((service, index) => (
                  <li key={service} className="service-card flex items-baseline gap-5 border-t border-line py-5 last:border-b">
                    <span className="font-serif text-xl italic text-accent-deep">{pad(index + 1)}</span>
                    <span className="font-serif text-lg text-brand-deep sm:text-xl">{service}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* --------------------------------------------------------- Assistance */}
        <section id="assistance" className="scroll-mt-24 bg-surface">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 sm:py-24 md:grid-cols-[1fr_1fr] md:items-start lg:gap-20 lg:px-12">
            <div className="max-w-xl">
              <p className="kicker text-accent-deep">03 — Toujours là pour vous</p>
              <h2 className="mt-5 font-serif text-[clamp(2.2rem,4.5vw,3.5rem)] font-semibold leading-[1.02] text-brand-deep">
                Un souci avec votre PC ? Parlons-en.
              </h2>
              <p className="mt-6 text-[15px] leading-7 text-muted">
                Écran bleu, ordinateur lent, réseau capricieux ? Décrivez-nous le problème et un
                technicien vous rappelle sur WhatsApp.
              </p>
              <Link
                href="/assistance"
                className="group mt-8 inline-flex items-center gap-2.5 border-b border-brand/40 pb-1 font-serif text-lg italic text-brand-deep transition-colors hover:border-accent hover:text-accent"
              >
                Ouvrir une demande d’assistance
                <span aria-hidden="true" className="not-italic transition-transform group-hover:translate-x-0.5">→</span>
              </Link>
            </div>
            <div className="assistance-card">
              <p className="kicker kicker-bare text-muted">Comment ça se passe</p>
              <div className="mt-6">
                {[
                  ["01", "Décrivez le problème", "Quelques mots suffisent pour commencer."],
                  ["02", "Ajoutez une capture", "PNG, JPEG, WebP ou GIF si vous en avez une."],
                  ["03", "On vous rappelle", "Un technicien vous répond directement."],
                ].map(([number, title, text]) => (
                  <div key={number} className="flex items-baseline gap-5 border-t border-line py-6 last:border-b">
                    <span className="font-serif text-xl italic text-accent-deep">{number}</span>
                    <div>
                      <h3 className="font-serif text-lg font-semibold text-brand-deep">{title}</h3>
                      <p className="mt-1 text-sm leading-5 text-muted">{text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------------ Commande */}
        <section id="commande" className="border-t border-line bg-cream">
          <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
            <div className="order-card flex flex-col gap-8 border border-brand-deep/20 bg-surface px-7 py-12 sm:flex-row sm:items-center sm:justify-between sm:px-12">
              <div className="max-w-2xl">
                <p className="kicker kicker-bare text-accent-deep">À vous de choisir</p>
                <h2 className="mt-4 font-serif text-[clamp(1.9rem,4vw,3rem)] font-semibold leading-[1.05] text-brand-deep">
                  Les produits du jour, prêts à commander.
                </h2>
                <p className="mt-4 max-w-lg text-[15px] leading-6 text-muted">
                  Composez votre commande en quelques étapes, puis confirmez-la avec notre équipe sur WhatsApp.
                </p>
              </div>
              <Link
                href="/commander"
                className="group inline-flex shrink-0 items-center gap-2.5 bg-brand px-8 py-4 font-serif text-lg italic text-cream transition-colors hover:bg-brand-deep"
              >
                Passer commande
                <span aria-hidden="true" className="not-italic transition-transform group-hover:translate-x-0.5">→</span>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
