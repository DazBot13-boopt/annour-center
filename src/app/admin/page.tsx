import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { formatPrice } from "@/lib/format";
import { updateOrderStatusAction } from "./actions";

export const dynamic = "force-dynamic";

const STATUS_STYLES: Record<string, string> = {
  NOUVELLE: "bg-amber-100 text-amber-800",
  CONFIRMEE: "bg-blue-100 text-blue-800",
  LIVREE: "bg-emerald-100 text-emerald-800",
  ANNULEE: "bg-red-100 text-red-700",
};

export default async function AdminOrdersPage() {
  await requireAdmin();
  const orders = await prisma.order.findMany({
    orderBy: { createdAt: "desc" },
    include: { items: true },
    take: 100,
  });
  const newCount = orders.filter((o) => o.status === "NOUVELLE").length;

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-brand-deep">Commandes</h1>
        {newCount > 0 && (
          <span className="rounded-full bg-accent/20 px-3 py-1 text-sm font-semibold text-brand-deep">
            {newCount} nouvelle{newCount > 1 ? "s" : ""}
          </span>
        )}
      </div>

      {orders.length === 0 ? (
        <p className="mt-8 rounded-xl border border-brand/15 bg-white p-6 text-center text-foreground/60">
          Aucune commande pour le moment.
        </p>
      ) : (
        <div className="mt-6 space-y-4">
          {orders.map((order) => (
            <div key={order.id} className="rounded-xl border border-brand/15 bg-white p-5 shadow-sm">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-semibold">
                    {order.customerName} — {formatPrice(order.total)}
                  </p>
                  <p className="text-sm text-foreground/60">
                    {order.phone} · {order.createdAt.toLocaleString("fr-FR")} · #{order.id.slice(-6)}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${STATUS_STYLES[order.status] ?? "bg-gray-100"}`}>
                    {order.status}
                  </span>
                  <form action={updateOrderStatusAction} className="flex items-center gap-1">
                    <input type="hidden" name="orderId" value={order.id} />
                    <select
                      name="status"
                      defaultValue={order.status}
                      className="rounded-lg border border-brand/30 px-2 py-1 text-xs"
                    >
                      <option value="NOUVELLE">Nouvelle</option>
                      <option value="CONFIRMEE">Confirmée</option>
                      <option value="LIVREE">Livrée</option>
                      <option value="ANNULEE">Annulée</option>
                    </select>
                    <button type="submit" className="rounded-lg bg-brand px-2.5 py-1 text-xs font-semibold text-white">
                      OK
                    </button>
                  </form>
                </div>
              </div>
              <ul className="mt-3 space-y-1 text-sm text-foreground/75">
                {order.items.map((item) => (
                  <li key={item.id}>
                    {item.quantity}× {item.name} — {formatPrice(item.price * item.quantity)}
                  </li>
                ))}
              </ul>
              {order.note && (
                <p className="mt-2 rounded-lg bg-brand/5 px-3 py-2 text-sm text-foreground/70">
                  Note : {order.note}
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
