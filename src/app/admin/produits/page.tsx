import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { formatPrice } from "@/lib/format";
import { upsertProductAction, toggleProductAction } from "./actions";

export const dynamic = "force-dynamic";

const CATEGORY_LABELS: Record<string, string> = {
  YAOURT: "Yaourt",
  JUS: "Jus",
  SERVICE: "Service",
};

export default async function AdminProductsPage() {
  await requireAdmin();
  const products = await prisma.product.findMany({
    orderBy: [{ category: "asc" }, { sortOrder: "asc" }, { name: "asc" }],
  });

  return (
    <div>
      <h1 className="text-2xl font-bold text-brand-deep">Produits</h1>

      <div className="mt-6 rounded-xl border border-brand/15 bg-white p-5 shadow-sm">
        <h2 className="font-semibold">Ajouter un produit</h2>
        <form action={upsertProductAction} className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <input name="name" required placeholder="Nom *" className="rounded-lg border border-brand/30 px-3 py-2 text-sm" />
          <input name="price" type="number" min="0" placeholder="Prix (F)" className="rounded-lg border border-brand/30 px-3 py-2 text-sm" />
          <input name="unit" placeholder="Unité (pot, litre…)" className="rounded-lg border border-brand/30 px-3 py-2 text-sm" />
          <select name="category" className="rounded-lg border border-brand/30 px-3 py-2 text-sm">
            <option value="YAOURT">Yaourt</option>
            <option value="JUS">Jus</option>
            <option value="SERVICE">Service</option>
          </select>
          <input name="image" placeholder="Image (ex: img-yaourt.jpg)" className="rounded-lg border border-brand/30 px-3 py-2 text-sm" />
          <input name="sortOrder" type="number" min="0" placeholder="Ordre (0, 1, 2…)" className="rounded-lg border border-brand/30 px-3 py-2 text-sm" />
          <input name="description" placeholder="Description" className="rounded-lg border border-brand/30 px-3 py-2 text-sm sm:col-span-2" />
          <button type="submit" className="rounded-full bg-brand px-5 py-2 text-sm font-semibold text-white hover:bg-brand-deep">
            Ajouter
          </button>
        </form>
      </div>

      <div className="mt-6 space-y-3">
        {products.map((p) => (
          <div key={p.id} className={`rounded-xl border bg-white p-4 shadow-sm ${p.active ? "border-brand/15" : "border-red-200 opacity-70"}`}>
            <form action={upsertProductAction} className="grid items-end gap-2 sm:grid-cols-2 lg:grid-cols-4">
              <input type="hidden" name="id" value={p.id} />
              <input name="name" defaultValue={p.name} required className="rounded-lg border border-brand/30 px-2.5 py-1.5 text-sm" />
              <div className="flex gap-2">
                <input name="price" type="number" min="0" defaultValue={p.price ?? ""} placeholder="Prix" className="w-24 rounded-lg border border-brand/30 px-2.5 py-1.5 text-sm" />
                <input name="unit" defaultValue={p.unit ?? ""} placeholder="Unité" className="w-20 rounded-lg border border-brand/30 px-2.5 py-1.5 text-sm" />
              </div>
              <div className="flex gap-2">
                <select name="category" defaultValue={p.category} className="rounded-lg border border-brand/30 px-2.5 py-1.5 text-sm">
                  <option value="YAOURT">Yaourt</option>
                  <option value="JUS">Jus</option>
                  <option value="SERVICE">Service</option>
                </select>
                <input name="sortOrder" type="number" min="0" defaultValue={p.sortOrder} className="w-16 rounded-lg border border-brand/30 px-2.5 py-1.5 text-sm" />
              </div>
              <input name="image" defaultValue={p.image ?? ""} placeholder="Image" className="rounded-lg border border-brand/30 px-2.5 py-1.5 text-sm" />
              <input name="description" defaultValue={p.description ?? ""} placeholder="Description" className="rounded-lg border border-brand/30 px-2.5 py-1.5 text-sm lg:col-span-2" />
              <div className="flex gap-2">
                <button type="submit" className="rounded-full bg-brand px-4 py-1.5 text-xs font-semibold text-white">
                  Enregistrer
                </button>
              </div>
            </form>
            <div className="mt-2 flex items-center gap-3 text-xs text-foreground/60">
              <span className="rounded-full bg-brand/10 px-2 py-0.5 font-medium text-brand-deep">
                {CATEGORY_LABELS[p.category]}
              </span>
              <span>{p.price != null ? formatPrice(p.price) : "pas de prix"}</span>
              <form action={toggleProductAction}>
                <input type="hidden" name="id" value={p.id} />
                <button type="submit" className={`rounded-full px-3 py-0.5 font-semibold ${p.active ? "bg-red-100 text-red-700" : "bg-emerald-100 text-emerald-700"}`}>
                  {p.active ? "Masquer" : "Réactiver"}
                </button>
              </form>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
