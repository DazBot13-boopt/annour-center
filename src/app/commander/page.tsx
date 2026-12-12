import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { listProducts } from "@/lib/catalog";
import { OrderForm } from "@/app/commander/order-form";

export const dynamic = "force-dynamic";

export default async function CommanderPage({
  searchParams,
}: {
  searchParams: Promise<{ productId?: string }>;
}) {
  const [{ productId }, products] = await Promise.all([
    searchParams,
    listProducts({ activeOnly: true, orderableOnly: true }),
  ]);

  return (
    <>
      <SiteHeader />
      <main className="depth-page min-h-[70vh] bg-cream px-5 py-10 sm:px-8 sm:py-14">
        <div className="mx-auto max-w-4xl">
          <Link href="/#produits" className="text-sm font-semibold text-brand hover:text-brand-deep">← Retour aux produits</Link>
          <div className="mt-5 max-w-2xl">
            <p className="text-xs font-black uppercase tracking-[.2em] text-brand">Le comptoir gourmand</p>
            <h1 className="mt-3 text-4xl font-black tracking-[-.05em] text-brand-deep sm:text-5xl">Composer ma commande</h1>
            <p className="mt-4 text-base leading-7 text-muted">Choisissez vos produits, indiquez comment vous joindre, puis confirmez la commande avec l’équipe sur WhatsApp.</p>
          </div>
          <div className="mt-8">
            <OrderForm products={products} initialProductId={productId} />
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
