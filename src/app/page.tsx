import Image from "next/image";
import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { listProducts, productImageSrc } from "@/lib/catalog";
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

function Arrow() {
  return <span aria-hidden="true" className="text-lg leading-none">↗</span>;
}

export default async function HomePage() {
  const products = await listProducts({ activeOnly: true, orderableOnly: true });
  const featured = [
    products.find((product) => product.category === "YAOURT"),
    products.find((product) => product.category === "JUS"),
    products.find((product) => product.category === "JUS" && product.name !== products.find((item) => item.category === "JUS")?.name),
  ].filter((product, index, array) => product && array.findIndex((candidate) => candidate?.id === product.id) === index);
  const startingPrice = products.reduce<number | null>((min, product) =>
    product.price === null ? min : min === null ? product.price : Math.min(min, product.price), null);

  return (
    <>
      <SiteHeader />
      <main className="home-page depth-page">
        <section className="relative isolate overflow-hidden bg-cream">
          <div className="absolute -left-36 top-16 -z-10 size-80 rounded-full bg-brand-soft/70 blur-3xl" />
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-14 pt-11 sm:px-8 sm:pb-20 sm:pt-16 lg:grid-cols-[.95fr_1.05fr] lg:gap-20 lg:px-12 lg:py-20">
            <div className="motion-rise order-2 lg:order-1">
              <p className="inline-flex items-center gap-2 rounded-full border border-brand/15 bg-surface px-3.5 py-2 text-[11px] font-bold uppercase tracking-[.14em] text-brand">
                <span className="size-1.5 rounded-full bg-accent" /> Cotonou-Godomey · Bénin
              </p>
              <h1 className="mt-6 max-w-2xl text-[clamp(2.85rem,6.5vw,5.6rem)] font-black leading-[.99] tracking-[-.055em] text-brand-deep">
                Du bon, du frais,<br />
                <span className="relative inline-block text-brand">
                  tout près.
                  <svg className="absolute -bottom-2 left-1 h-3 w-[91%] text-accent" viewBox="0 0 260 14" fill="none" aria-hidden="true">
                    <path d="M4 9.5C62 2.5 166 1.5 255 6" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
                  </svg>
                </span>
              </h1>
              <p className="mt-6 max-w-lg text-base leading-7 text-muted sm:text-lg sm:leading-8">
                Yaourts artisanaux et jus naturels préparés avec soin au cœur de Godomey. Et pour vos besoins informatiques, un vrai service de proximité.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a href="#produits" className="inline-flex min-h-12 items-center gap-3 rounded-full bg-brand px-6 text-sm font-bold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-brand-deep">
                  Découvrir nos produits <Arrow />
                </a>
                <Link href="/commander" className="inline-flex min-h-12 items-center gap-2 rounded-full px-4 text-sm font-bold text-brand-deep transition hover:bg-brand-soft">
                  Commander <span aria-hidden="true">→</span>
                </Link>
              </div>
              <div className="mt-9 text-sm font-semibold text-muted">
                Un accueil chaleureux, chaque jour.
              </div>
            </div>

            <div className="motion-rise-delay order-1 mx-auto w-full max-w-xl lg:order-2 lg:max-w-none hero-visual">
              <div className="relative">
                <div className="absolute -right-5 -top-5 size-28 rounded-full border border-accent/60 sm:-right-7 sm:-top-7 sm:size-36" />
                <div className="hero-photo relative aspect-[1.08/1] overflow-hidden rounded-panel bg-cream-deep shadow-soft sm:aspect-[1.18/1]">
                  <Image src="/img/img-yaourt.jpg" alt="Yaourts artisanaux préparés par AN-NOUR CENTER" fill priority sizes="(max-width: 1024px) 92vw, 48vw" className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-deep/35 via-transparent to-transparent" />
                  <div className="absolute left-5 top-5 rounded-full bg-surface/90 px-4 py-2 text-xs font-bold text-brand-deep shadow-sm backdrop-blur sm:left-7 sm:top-7">Préparé avec soin</div>
                  <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-3 sm:bottom-7 sm:left-7 sm:right-7">
                    <div className="text-white drop-shadow-sm">
                      <p className="text-xs font-semibold uppercase tracking-[.16em] text-white/80">La fraîcheur du jour</p>
                      <p className="mt-1 text-xl font-bold sm:text-2xl">Un plaisir tout simple.</p>
                    </div>
                    <div className="depth-price shrink-0 rounded-2xl bg-accent px-4 py-3 text-brand-deep shadow-lg">
                      <p className="text-[10px] font-bold uppercase tracking-[.12em]">Dès</p>
                      <p className="text-xl font-black leading-none">{startingPrice === null ? "Sur demande" : formatPrice(startingPrice)}</p>
                    </div>
                  </div>
                </div>
                <div className="depth-sticker absolute -bottom-5 -left-2 hidden items-center gap-3 rounded-2xl border border-line/70 bg-surface px-4 py-3 shadow-soft sm:flex lg:-left-7">
                  <span className="grid size-10 place-items-center rounded-xl bg-brand-soft text-brand" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" className="size-5"><path d="M12 3.5c3.4 4.1 5.3 6.6 5.3 10a5.3 5.3 0 1 1-10.6 0c0-3.4 1.9-5.9 5.3-10Z" stroke="currentColor" strokeWidth="1.7"/><path d="M9.2 14.2c.3 1.3 1.1 2 2.3 2.3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></svg>
                  </span>
                  <span><span className="block text-xs font-bold text-brand-deep">Ingrédients frais</span><span className="mt-0.5 block text-[11px] text-muted">Le goût, sans détour.</span></span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section aria-label="Nos engagements" className="border-y border-line/60 bg-surface">
          <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-line/70 px-5 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-8 lg:px-12">
            {[
              { title: "Fait avec soin", note: "Des recettes généreuses" },
              { title: "Tout près de vous", note: "À Cotonou-Godomey" },
              { title: "Service humain", note: "On vous accompagne" },
            ].map((item, index) => (
              <div key={item.title} className="flex items-center gap-3 py-4 sm:justify-center sm:py-5">
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-brand-soft text-xs font-black text-brand">0{index + 1}</span>
                <span><span className="block text-sm font-bold text-brand-deep">{item.title}</span><span className="mt-0.5 block text-xs text-muted">{item.note}</span></span>
              </div>
            ))}
          </div>
        </section>

        <section id="produits" className="scroll-mt-28 py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-black uppercase tracking-[.2em] text-brand">Le comptoir gourmand</p>
                <h2 className="mt-3 max-w-2xl text-3xl font-black tracking-[-.04em] text-brand-deep sm:text-4xl">La fraîcheur a ses petites habitudes.</h2>
              </div>
              <p className="max-w-sm text-sm leading-6 text-muted">Des produits maison, des ingrédients choisis et des saveurs qui font du bien.</p>
            </div>
            {featured.length > 0 ? (
              <div className="mt-9 grid gap-5 md:grid-cols-3">
                {featured.map((product, index) => {
                  if (!product) return null;
                  const image = productImageSrc(product.image);
                  return (
                    <article key={product.id} className="product-card group overflow-hidden rounded-card border border-line/70 bg-surface shadow-soft transition duration-300 hover:-translate-y-1">
                      <div className={`relative aspect-[1.25/1] overflow-hidden ${index === 0 ? "bg-brand-soft" : "bg-cream-deep"}`}>
                        {image ? <Image src={image} alt={product.name} fill sizes="(max-width: 768px) 94vw, 31vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" /> : <div className="grid size-full place-items-center text-sm font-semibold text-muted">Photo à ajouter</div>}
                        <span className="absolute left-4 top-4 rounded-full bg-surface/90 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[.13em] text-brand-deep backdrop-blur">{product.category === "YAOURT" ? "Yaourt maison" : "Jus naturel"}</span>
                      </div>
                      <div className="p-5 sm:p-6">
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <h3 className="text-lg font-bold tracking-tight text-brand-deep">{product.name}</h3>
                            <p className="mt-2 text-sm leading-6 text-muted">{product.description ?? "Préparé avec soin à Godomey."}</p>
                          </div>
                          <span className="mt-1 text-xl text-brand" aria-hidden="true">↗</span>
                        </div>
                        <div className="mt-5 flex items-center justify-between gap-3">
                          <p className="text-sm font-bold text-brand-deep">{product.price === null ? "Prix sur demande" : `${formatPrice(product.price)}${product.unit ? ` / ${product.unit}` : ""}`}</p>
                          <Link href={`/commander?productId=${encodeURIComponent(product.id)}`} className="text-sm font-bold text-brand hover:text-brand-deep">Choisir <span aria-hidden="true">→</span></Link>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              <p className="mt-9 rounded-3xl border border-line bg-surface p-8 text-center text-sm leading-6 text-muted">Le catalogue est en cours de mise à jour. Appelez-nous pour connaître les produits du jour.</p>
            )}
            <div className="mt-7 text-center">
              <Link href="/commander" className="inline-flex min-h-12 items-center gap-2 rounded-full border border-brand/25 bg-surface px-6 text-sm font-bold text-brand-deep transition hover:bg-brand-soft">Voir le catalogue et commander <Arrow /></Link>
            </div>
          </div>
        </section>

        <section id="informatique" className="scroll-mt-24 overflow-hidden bg-brand-deep text-cream">
          <div className="mx-auto grid max-w-7xl gap-9 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[.85fr_1.15fr] lg:gap-16 lg:px-12">
            <div>
              <p className="text-xs font-black uppercase tracking-[.2em] text-accent">Au-delà du comptoir</p>
              <h2 className="mt-4 max-w-lg text-3xl font-black leading-tight tracking-[-.04em] sm:text-4xl">Un coup de main pour votre informatique.</h2>
              <p className="mt-4 max-w-md text-sm leading-7 text-cream/70 sm:text-base">Pour les entreprises et les particuliers, l’équipe AN-NOUR CENTER vous accompagne avec des solutions pratiques et un contact direct.</p>
              <a href="tel:+22997947067" className="mt-7 inline-flex min-h-12 items-center gap-3 rounded-full bg-accent px-6 text-sm font-bold text-brand-deep transition hover:brightness-105">Parler à un technicien <Arrow /></a>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {services.map((service, index) => (
                <div key={service} className="service-card flex min-h-[72px] items-center gap-4 rounded-2xl border border-white/15 bg-white/[.055] px-4 py-4 transition-colors hover:bg-white/[.1]">
                  <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-white/10 text-xs font-black text-accent">0{index + 1}</span>
                  <span className="text-sm font-semibold leading-5 text-cream/90">{service}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="assistance" className="scroll-mt-24 py-16 sm:py-24">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 md:grid-cols-[1fr_.9fr] md:items-center lg:gap-20 lg:px-12">
            <div className="max-w-xl">
              <p className="text-xs font-black uppercase tracking-[.2em] text-brand">Toujours là pour vous</p>
              <h2 className="mt-3 text-3xl font-black tracking-[-.04em] text-brand-deep sm:text-4xl">Un souci avec votre PC ? Parlons-en.</h2>
              <p className="mt-4 text-sm leading-7 text-muted sm:text-base">Écran bleu, ordinateur lent, réseau capricieux ? Décrivez-nous le problème et un technicien vous rappelle sur WhatsApp.</p>
              <Link href="/assistance" className="mt-6 inline-flex min-h-12 items-center gap-3 rounded-full border border-brand/25 bg-surface px-6 text-sm font-bold text-brand-deep transition hover:border-brand hover:bg-brand-soft">Ouvrir une demande d’assistance <Arrow /></Link>
            </div>
            <div className="assistance-card rounded-panel border border-line/70 bg-surface p-5 shadow-soft sm:p-7">
              <p className="text-xs font-black uppercase tracking-[.16em] text-muted">Comment ça se passe</p>
              <div className="mt-6 space-y-5">
                {[
                  ["01", "Décrivez le problème", "Quelques mots suffisent pour commencer."],
                  ["02", "Ajoutez une capture", "PNG, JPEG, WebP ou GIF si vous en avez une."],
                  ["03", "On vous rappelle", "Un technicien vous répond directement."],
                ].map(([number, title, text]) => (
                  <div key={number} className="flex gap-4">
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-brand-soft text-xs font-black text-brand">{number}</span>
                    <div><h3 className="text-sm font-bold text-brand-deep">{title}</h3><p className="mt-1 text-xs leading-5 text-muted">{text}</p></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="commande" className="scroll-mt-24 bg-cream-deep/70 py-14 sm:py-18">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
            <div className="order-card flex flex-col gap-6 rounded-panel bg-brand px-6 py-8 text-white shadow-soft sm:flex-row sm:items-center sm:justify-between sm:px-10 sm:py-10">
              <div className="max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-[.18em] text-accent">À vous de choisir</p>
                <h2 className="mt-2 text-2xl font-black tracking-[-.03em] sm:text-3xl">Les produits du jour, prêts à commander.</h2>
                <p className="mt-2 text-sm leading-6 text-white/75">Composez votre commande en quelques étapes, puis confirmez-la avec notre équipe sur WhatsApp.</p>
              </div>
              <Link href="/commander" className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-accent px-6 text-sm font-bold text-brand-deep transition hover:brightness-105">Passer commande <Arrow /></Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
