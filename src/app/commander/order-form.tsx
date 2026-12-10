"use client";

import { useActionState, useState } from "react";
import { createOrderAction } from "./actions";
import { formatPrice } from "@/lib/format";

type Product = {
  id: string;
  name: string;
  price: number | null;
  unit: string | null;
  category: string;
};

export function OrderForm({ products }: { products: Product[] }) {
  const [state, action, pending] = useActionState(createOrderAction, undefined);
  const [qtys, setQtys] = useState<Record<string, number>>({});

  const total = products.reduce((sum, p) => sum + (qtys[p.id] ?? 0) * (p.price ?? 0), 0);

  function bump(id: string, delta: number) {
    setQtys((q) => ({ ...q, [id]: Math.max(0, (q[id] ?? 0) + delta) }));
  }

  if (state?.success) {
    return (
      <div className="rounded-2xl border border-brand/20 bg-white p-8 text-center shadow-sm">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand/10 text-2xl">
          ✅
        </div>
        <h2 className="mt-4 text-xl font-bold text-brand-deep">
          Commande enregistrée !
        </h2>
        <p className="mt-2 text-foreground/70">
          Total : <strong>{formatPrice(state.success.total)}</strong>
        </p>
        <p className="mt-3 text-sm text-foreground/60">
          Dernière étape : envoyez la confirmation sur WhatsApp pour que
          l&apos;équipe prépare votre commande.
        </p>
        <a
          href={state.success.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-block rounded-full bg-[#25D366] px-8 py-3 font-bold text-white shadow-lg transition hover:brightness-105"
        >
          Confirmer sur WhatsApp
        </a>
        <p className="mt-4">
          <a href="/commander" className="text-sm text-brand underline">
            Passer une autre commande
          </a>
        </p>
      </div>
    );
  }

  const yaourts = products.filter((p) => p.category === "YAOURT");
  const jus = products.filter((p) => p.category === "JUS");

  function ProductRows({ items }: { items: Product[] }) {
    return (
      <div className="divide-y divide-brand/10">
        {items.map((p) => {
          const qty = qtys[p.id] ?? 0;
          return (
            <div key={p.id} className="flex items-center justify-between gap-3 py-3">
              <div className="min-w-0">
                <p className="truncate text-sm font-medium">{p.name}</p>
                <p className="text-xs text-foreground/50">
                  {p.price != null ? `${formatPrice(p.price)}${p.unit ? ` /${p.unit}` : ""}` : ""}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() => bump(p.id, -1)}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-brand/30 text-brand disabled:opacity-30"
                  disabled={qty === 0}
                  aria-label={`Moins de ${p.name}`}
                >
                  −
                </button>
                <span className="w-6 text-center font-semibold">{qty}</span>
                <button
                  type="button"
                  onClick={() => bump(p.id, 1)}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-brand text-white"
                  aria-label={`Plus de ${p.name}`}
                >
                  +
                </button>
                <input type="hidden" name={`qty_${p.id}`} value={qty} />
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  return (
    <form action={action} className="space-y-6">
      <div className="rounded-2xl border border-brand/15 bg-white p-5 shadow-sm">
        <h2 className="font-bold text-brand-deep">Yaourts</h2>
        <ProductRows items={yaourts} />
      </div>
      <div className="rounded-2xl border border-brand/15 bg-white p-5 shadow-sm">
        <h2 className="font-bold text-brand-deep">Jus naturels</h2>
        <ProductRows items={jus} />
      </div>

      <div className="rounded-2xl border border-brand/15 bg-white p-5 shadow-sm">
        <h2 className="font-bold text-brand-deep">Vos coordonnées</h2>
        <div className="mt-4 space-y-4">
          <div>
            <label htmlFor="customerName" className="block text-sm font-medium">
              Nom complet
            </label>
            <input
              id="customerName"
              name="customerName"
              type="text"
              required
              className="mt-1 w-full rounded-lg border border-brand/30 px-3 py-2"
              placeholder="Ex : Awa Sanni"
            />
            {state?.errors?.customerName && (
              <p className="mt-1 text-sm text-red-600">{state.errors.customerName[0]}</p>
            )}
          </div>
          <div>
            <label htmlFor="phone" className="block text-sm font-medium">
              Téléphone (WhatsApp de préférence)
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              required
              className="mt-1 w-full rounded-lg border border-brand/30 px-3 py-2"
              placeholder="Ex : 97 00 00 00"
            />
            {state?.errors?.phone && (
              <p className="mt-1 text-sm text-red-600">{state.errors.phone[0]}</p>
            )}
          </div>
          <div>
            <label htmlFor="note" className="block text-sm font-medium">
              Note (adresse de livraison, précisions…)
            </label>
            <textarea
              id="note"
              name="note"
              rows={2}
              className="mt-1 w-full rounded-lg border border-brand/30 px-3 py-2"
              placeholder="Ex : Livraison à Godomey, derrière la pharmacie…"
            />
          </div>
        </div>
      </div>

      {state?.message && <p className="text-sm text-red-600">{state.message}</p>}

      <button
        type="submit"
        disabled={pending || total === 0}
        className="w-full rounded-full bg-brand px-6 py-3.5 font-bold text-white shadow-lg transition hover:bg-brand-deep disabled:opacity-50"
      >
        {pending
          ? "Envoi…"
          : total > 0
            ? `Valider la commande — ${formatPrice(total)}`
            : "Choisissez vos produits"}
      </button>
    </form>
  );
}
