"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { createOrderAction } from "@/app/commander/actions";
import { formatPrice } from "@/lib/format";

export type OrderFormProduct = {
  id: string;
  name: string;
  price: number | null;
  unit: string | null;
  category: string;
};

type ProductGroupProps = {
  title: string;
  numeral: string;
  items: OrderFormProduct[];
  quantities: Record<string, number>;
  onQuantityChange: (id: string, delta: number) => void;
};

function ProductGroup({ title, numeral, items, quantities, onQuantityChange }: ProductGroupProps) {
  return (
    <section className="order-card">
      <div className="flex items-baseline gap-4 border-b border-brand-deep/25 pb-3">
        <span className="font-serif text-xl italic text-accent-deep">{numeral}</span>
        <h2 className="font-serif text-2xl font-semibold text-brand-deep">{title}</h2>
      </div>
      {items.length === 0 ? (
        <p className="mt-4 font-serif italic text-muted">Aucun produit disponible pour le moment.</p>
      ) : (
        <div>
          {items.map((product) => {
            const quantity = quantities[product.id] ?? 0;
            const active = quantity > 0;
            return (
              <div
                key={product.id}
                className={`flex items-center justify-between gap-3 border-b border-line py-5 ${active ? "bg-brand-soft/30" : ""}`}
              >
                <div className="min-w-0 pl-1">
                  <p className="font-serif text-lg text-brand-deep">{product.name}</p>
                  <p className="mt-0.5 text-sm text-muted">
                    {product.price === null
                      ? "Prix sur demande"
                      : `${formatPrice(product.price)}${product.unit ? ` · ${product.unit}` : ""}`}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-2 pr-1">
                  <button
                    type="button"
                    onClick={() => onQuantityChange(product.id, -1)}
                    disabled={quantity === 0}
                    aria-label={`Retirer une unité de ${product.name}`}
                    className="grid size-11 place-items-center rounded-sm border border-brand/30 text-lg font-bold text-brand transition hover:bg-brand-soft disabled:opacity-40"
                  >
                    −
                  </button>
                  <span className="w-7 text-center font-serif text-lg tabular-nums text-brand-deep" aria-live="polite">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => onQuantityChange(product.id, 1)}
                    disabled={quantity >= 999}
                    aria-label={`Ajouter une unité de ${product.name}`}
                    className="grid size-11 place-items-center rounded-sm bg-brand text-lg font-bold text-cream transition hover:bg-brand-deep disabled:opacity-40"
                  >
                    +
                  </button>
                  <input type="hidden" name={`qty_${product.id}`} value={quantity} />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}

export function OrderForm({
  products,
  initialProductId,
  momoQr = false,
}: {
  products: OrderFormProduct[];
  initialProductId?: string;
  momoQr?: boolean;
}) {
  const [state, action, pending] = useActionState(createOrderAction, undefined);
  const [quantities, setQuantities] = useState<Record<string, number>>(() =>
    initialProductId && products.some((product) => product.id === initialProductId)
      ? { [initialProductId]: 1 }
      : {},
  );
  const total = products.reduce((sum, product) => sum + (quantities[product.id] ?? 0) * (product.price ?? 0), 0);
  const selectedCount = products.reduce((sum, product) => sum + (quantities[product.id] ?? 0), 0);
  const yaourts = products.filter((product) => product.category === "YAOURT");
  const jus = products.filter((product) => product.category === "JUS");

  function changeQuantity(id: string, delta: number) {
    setQuantities((current) => ({
      ...current,
      [id]: Math.min(999, Math.max(0, (current[id] ?? 0) + delta)),
    }));
  }

  if (state?.success) {
    const ref = state.success.orderId.slice(-6).toUpperCase();
    return (
      <section className="border border-brand-deep/20 bg-surface p-8 text-center sm:p-12" aria-live="polite">
        <p className="kicker kicker-bare justify-center text-accent-deep">Merci</p>
        <h2 className="mt-5 font-serif text-3xl font-semibold text-brand-deep">Commande enregistrée</h2>
        <p className="mt-3 font-serif text-lg italic text-muted">
          Référence #{ref} · Total {formatPrice(state.success.total)}
        </p>
        <p className="mx-auto mt-4 max-w-lg text-sm leading-6 text-muted">
          Dernière étape : envoyez la confirmation WhatsApp pour que l’équipe prépare votre commande.
        </p>
        <a
          href={state.success.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-7 inline-flex items-center justify-center gap-2 bg-[#25D366] px-8 py-4 font-serif text-base italic text-white transition hover:brightness-105"
        >
          Confirmer sur WhatsApp <span aria-hidden="true" className="not-italic">→</span>
        </a>
        {momoQr && (
          <div className="mx-auto mt-8 max-w-xs border border-line bg-white p-5">
            <p className="font-serif text-base font-semibold text-brand-deep">Payer par Mobile Money</p>
            <p className="mt-1 text-xs leading-5 text-muted">
              Scannez ce code avec votre application MoMo pour régler la commande, puis confirmez sur WhatsApp.
            </p>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/momo-qr" alt="Code QR de paiement Mobile Money" className="mx-auto mt-3 w-full" />
          </div>
        )}
        <p className="mt-6">
          <Link href="/commander" className="font-serif italic text-brand underline underline-offset-4 hover:text-accent">
            Passer une autre commande
          </Link>
        </p>
      </section>
    );
  }

  if (products.length === 0) {
    return (
      <div className="border border-line bg-surface p-8 text-center">
        <h2 className="font-serif text-2xl font-semibold text-brand-deep">Catalogue en préparation</h2>
        <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-muted">
          Les produits ne sont pas encore disponibles pour une commande en ligne. Contactez AN-NOUR CENTER
          pour connaître le menu du jour.
        </p>
        <a
          href="https://wa.me/22997947067?text=Bonjour%20AN-NOUR%20CENTER%2C%20quels%20produits%20sont%20disponibles%20aujourd%E2%80%99hui%20%3F"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center bg-brand px-7 py-3.5 font-serif text-base italic text-cream"
        >
          Demander le menu sur WhatsApp
        </a>
      </div>
    );
  }

  return (
    <form action={action} className="space-y-12">
      <ProductGroup title="Yaourts artisanaux" numeral="I" items={yaourts} quantities={quantities} onQuantityChange={changeQuantity} />
      <ProductGroup title="Jus naturels" numeral="II" items={jus} quantities={quantities} onQuantityChange={changeQuantity} />

      <section className="order-card">
        <div className="flex items-baseline gap-4 border-b border-brand-deep/25 pb-3">
          <span className="font-serif text-xl italic text-accent-deep">III</span>
          <h2 className="font-serif text-2xl font-semibold text-brand-deep">Vos coordonnées</h2>
        </div>
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="customerName" className="block text-xs font-bold uppercase tracking-[.16em] text-muted">Nom complet</label>
            <input id="customerName" name="customerName" autoComplete="name" required minLength={2} maxLength={120} placeholder="Ex. Awa Sanni" className="field-control mt-2" />
            {state?.errors?.customerName && <p className="mt-1 text-sm text-red-700" role="alert">{state.errors.customerName[0]}</p>}
          </div>
          <div>
            <label htmlFor="phone" className="block text-xs font-bold uppercase tracking-[.16em] text-muted">Téléphone (WhatsApp de préférence)</label>
            <input id="phone" name="phone" type="tel" autoComplete="tel" required minLength={8} maxLength={20} placeholder="Ex. 97 00 00 00" className="field-control mt-2" />
            {state?.errors?.phone && <p className="mt-1 text-sm text-red-700" role="alert">{state.errors.phone[0]}</p>}
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="note" className="block text-xs font-bold uppercase tracking-[.16em] text-muted">Note (adresse de livraison, précisions…)</label>
            <textarea id="note" name="note" rows={3} maxLength={500} placeholder="Ex. Livraison à Godomey, derrière la pharmacie…" className="field-control mt-2 resize-y" />
            {state?.errors?.note && <p className="mt-1 text-sm text-red-700" role="alert">{state.errors.note[0]}</p>}
          </div>
        </div>
      </section>

      {state?.message && <p className="border border-red-300 bg-red-50 px-4 py-3 text-sm font-medium text-red-800" role="alert">{state.message}</p>}

      <div className="sticky bottom-3 z-10 border border-brand-deep/20 bg-surface p-5 shadow-soft">
        <div className="flex items-center justify-between gap-4 border-b border-line pb-3">
          <span className="text-xs font-bold uppercase tracking-[.16em] text-muted">
            Total estimé
            {selectedCount > 0 && <span className="ml-2 normal-case tracking-normal text-muted/80">· {selectedCount} article{selectedCount > 1 ? "s" : ""}</span>}
          </span>
          <strong className="font-serif text-2xl tabular-nums text-brand-deep">{formatPrice(total)}</strong>
        </div>
        <button
          type="submit"
          disabled={pending || selectedCount === 0}
          className="mt-3 inline-flex min-h-12 w-full items-center justify-center bg-brand px-6 py-3 font-serif text-base italic text-cream transition hover:bg-brand-deep disabled:cursor-not-allowed disabled:opacity-50"
        >
          {pending ? "Enregistrement…" : selectedCount > 0 ? "Enregistrer et confirmer sur WhatsApp" : "Choisissez vos produits"}
        </button>
      </div>
    </form>
  );
}
