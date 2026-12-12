import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { listProducts } from "@/lib/catalog";
import { hasMomoQr } from "@/lib/settings";
import { OrderForm } from "@/app/commander/order-form";

export const dynamic = "force-dynamic";

export default async function CommanderPage({
  searchParams,
}: {
  searchParams: Promise<{ productId?: string }>;
}) {
  const [{ productId }, products, momoQr] = await Promise.all([
    searchParams,
    listProducts({ activeOnly: true, orderableOnly: true }),
    hasMomoQr(),
  ]);

  return (
    <>
      <SiteHeader />
      <main className="depth-page min-h-[70vh] bg-cream px-5 py-12 sm:px-8 sm:py-16">
        <div className="mx-auto max-w-4xl">
          <Link href="/#produits" className="font-serif italic text-brand transition-colors hover:text-accent">
            ← Retour au comptoir
          </Link>
          <div className="mt-8 max-w-2xl border-b border-line pb-8">
            <p className="kicker text-accent-deep">Le comptoir gourmand</p>
            <h1 className="mt-5 font-serif text-[clamp(2.6rem,6vw,4.5rem)] font-semibold leading-[1] text-brand-deep">
              Composer ma commande
            </h1>
            <p className="mt-5 font-serif text-lg italic leading-7 text-muted">
              Choisissez vos produits, indiquez comment vous joindre, puis confirmez la commande avec
              l’équipe sur WhatsApp.
            </p>
          </div>
          <div className="mt-10">
            <OrderForm products={products} initialProductId={productId} momoQr={momoQr} />
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
