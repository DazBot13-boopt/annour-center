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
  items: OrderFormProduct[];
  quantities: Record<string, number>;
  onQuantityChange: (id: string, delta: number) => void;
};

function ProductGroup({ title, items, quantities, onQuantityChange }: ProductGroupProps) {
  return (
    <section className="rounded-panel border border-line/70 bg-surface p-5 shadow-soft sm:p-6">
      <h2 className="text-lg font-black text-brand-deep">{title}</h2>
      {items.length === 0 ? (
        <p className="mt-4 text-sm text-muted">Aucun produit disponible pour le moment.</p>
      ) : (
        <div className="mt-3 divide-y divide-line/70">
          {items.map((product) => {
            const quantity = quantities[product.id] ?? 0;
            return (
              <div key={product.id} className="flex items-center justify-between gap-3 py-4">
                <div className="min-w-0">
                  <p className="font-semibold text-brand-deep">{product.name}</p>
                  <p className="mt-1 text-xs text-muted">
                    {product.price === null
                      ? "Prix sur demande"
                      : `${formatPrice(product.price)}${product.unit ? ` / ${product.unit}` : ""}`}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onQuantityChange(product.id, -1)}
                    disabled={quantity === 0}
                    aria-label={`Retirer une unité de ${product.name}`}
                    className="grid size-11 place-items-center rounded-full border border-brand/25 text-lg font-bold text-brand transition hover:bg-brand-soft disabled:opacity-40"
                  >−</button>
                  <span className="w-7 text-center text-sm font-bold tabular-nums text-brand-deep" aria-live="polite">{quantity}</span>
                  <button
                    type="button"
                    onClick={() => onQuantityChange(product.id, 1)}
                    disabled={quantity >= 999}
                    aria-label={`Ajouter une unité de ${product.name}`}
                    className="grid size-11 place-items-center rounded-full bg-brand text-lg font-bold text-white transition hover:bg-brand-deep disabled:opacity-40"
                  >+</button>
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
}: {
  products: OrderFormProduct[];
  initialProductId?: string;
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
      <section className="rounded-panel border border-brand/15 bg-surface p-7 text-center shadow-soft sm:p-10" aria-live="polite">
        <div className="mx-auto grid size-14 place-items-center rounded-full bg-brand-soft text-2xl font-bold text-brand">✓</div>
        <h2 className="mt-4 text-2xl font-black text-brand-deep">Commande enregistrée</h2>
        <p className="mt-2 text-muted">Référence <strong className="text-brand-deep">#{ref}</strong> · Total <strong className="text-brand-deep">{formatPrice(state.success.total)}</strong></p>
        <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-muted">Dernière étape : envoyez la confirmation WhatsApp pour que l’équipe prépare votre commande.</p>
        <a href={state.success.whatsappUrl} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-12 items-center justify-center rounded-full bg-[#25D366] px-7 text-sm font-bold text-white transition hover:brightness-105">Confirmer sur WhatsApp</a>
        <p className="mt-5"><Link href="/commander" className="text-sm font-semibold text-brand underline underline-offset-4">Passer une autre commande</Link></p>
      </section>
    );
  }

  if (products.length === 0) {
    return (
      <div className="rounded-panel border border-line bg-surface p-7 text-center shadow-soft">
        <h2 className="text-xl font-bold text-brand-deep">Catalogue en préparation</h2>
        <p className="mx-auto mt-2 max-w-lg text-sm leading-6 text-muted">Les produits ne sont pas encore disponibles pour une commande en ligne. Contactez AN-NOUR CENTER pour connaître le menu du jour.</p>
        <a href="https://wa.me/22997947067?text=Bonjour%20AN-NOUR%20CENTER%2C%20quels%20produits%20sont%20disponibles%20aujourd%E2%80%99hui%20%3F" target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex min-h-12 items-center rounded-full bg-brand px-6 text-sm font-bold text-white">Demander le menu sur WhatsApp</a>
      </div>
    );
  }

  return (
    <form action={action} className="space-y-5">
      <ProductGroup title="Yaourts artisanaux" items={yaourts} quantities={quantities} onQuantityChange={changeQuantity} />
      <ProductGroup title="Jus naturels" items={jus} quantities={quantities} onQuantityChange={changeQuantity} />
      <section className="rounded-panel border border-line/70 bg-surface p-5 shadow-soft sm:p-6">
        <h2 className="text-lg font-black text-brand-deep">Vos coordonnées</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="customerName" className="block text-sm font-semibold text-brand-deep">Nom complet</label>
            <input id="customerName" name="customerName" autoComplete="name" required minLength={2} maxLength={120} placeholder="Ex. Awa Sanni" className="field-control mt-1" />
            {state?.errors?.customerName && <p className="mt-1 text-sm text-red-700" role="alert">{state.errors.customerName[0]}</p>}
          </div>
          <div>
            <label htmlFor="phone" className="block text-sm font-semibold text-brand-deep">Téléphone (WhatsApp de préférence)</label>
            <input id="phone" name="phone" type="tel" autoComplete="tel" required minLength={8} maxLength={20} placeholder="Ex. 97 00 00 00" className="field-control mt-1" />
            {state?.errors?.phone && <p className="mt-1 text-sm text-red-700" role="alert">{state.errors.phone[0]}</p>}
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="note" className="block text-sm font-semibold text-brand-deep">Note (adresse de livraison, précisions…)</label>
            <textarea id="note" name="note" rows={3} maxLength={500} placeholder="Ex. Livraison à Godomey, derrière la pharmacie…" className="field-control mt-1 resize-y" />
            {state?.errors?.note && <p className="mt-1 text-sm text-red-700" role="alert">{state.errors.note[0]}</p>}
          </div>
        </div>
      </section>
      {state?.message && <p className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-800" role="alert">{state.message}</p>}
      <div className="sticky bottom-3 z-10 rounded-2xl border border-brand/15 bg-surface/95 p-4 shadow-soft backdrop-blur">
        <div className="flex items-center justify-between gap-4">
          <span className="text-sm font-semibold text-muted">Total estimé</span>
          <strong className="text-xl font-black tabular-nums text-brand-deep">{formatPrice(total)}</strong>
        </div>
        <button type="submit" disabled={pending || selectedCount === 0} className="mt-3 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-brand px-6 text-sm font-bold text-white transition hover:bg-brand-deep disabled:cursor-not-allowed disabled:opacity-50">
          {pending ? "Enregistrement…" : selectedCount > 0 ? "Enregistrer et confirmer sur WhatsApp" : "Choisissez vos produits"}
        </button>
      </div>
    </form>
  );
}
