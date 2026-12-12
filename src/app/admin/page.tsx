import { requireAdmin } from "@/lib/auth";
import { selectRows } from "@/lib/db";
import { formatDate, formatPrice } from "@/lib/format";
import { ORDER_STATUSES, type OrderStatus } from "@/lib/domain";
import { updateOrderStatusAction } from "@/app/admin/actions";

type OrderRow = { id: string; customer_name: string; phone: string; note: string | null; total: number; status: OrderStatus; created_at: Date };
type ItemRow = { order_id: string; name: string; price: number; quantity: number };

const statusNames: Record<OrderStatus, string> = { NOUVELLE: "Nouvelle", CONFIRMEE: "Confirmée", LIVREE: "Livrée", ANNULEE: "Annulée" };

export default async function AdminOrdersPage() {
  const admin = await requireAdmin();
  const orders = await selectRows<OrderRow>(
    "SELECT id, customer_name, phone, note, total, status, created_at FROM orders ORDER BY created_at DESC LIMIT 100",
  );
  const items = orders.length
    ? await selectRows<ItemRow>(`SELECT order_id, name, price, quantity FROM order_items WHERE order_id IN (${orders.map(() => "?").join(",")})`, orders.map((order) => order.id))
    : [];
  const itemsByOrder = new Map<string, ItemRow[]>();
  for (const item of items) itemsByOrder.set(item.order_id, [...(itemsByOrder.get(item.order_id) ?? []), item]);

  const [totals] = await selectRows<{ orders_count: string; revenue: string | null }>(
    "SELECT COUNT(*) AS orders_count, COALESCE(SUM(total), 0) AS revenue FROM orders WHERE status != 'ANNULEE'",
  );
  const [today] = await selectRows<{ orders_count: string; revenue: string | null }>(
    "SELECT COUNT(*) AS orders_count, COALESCE(SUM(total), 0) AS revenue FROM orders WHERE status != 'ANNULEE' AND created_at >= CURRENT_DATE",
  );
  const [ticketStats] = await selectRows<{ open: string; total: string }>(
    "SELECT COUNT(*) FILTER (WHERE status = 'OUVERT') AS open, COUNT(*) AS total FROM tickets",
  );
  const [productStats] = await selectRows<{ active_count: string; total: string }>(
    "SELECT COUNT(*) FILTER (WHERE active) AS active_count, COUNT(*) AS total FROM products",
  );
  const topProducts = await selectRows<{ name: string; qty: string; revenue: string }>(
    `SELECT oi.name, SUM(oi.quantity) AS qty, SUM(oi.price * oi.quantity) AS revenue
     FROM order_items oi JOIN orders o ON oi.order_id = o.id
     WHERE o.status != 'ANNULEE'
     GROUP BY oi.name ORDER BY qty DESC LIMIT 5`,
  );
  const byStatus = await selectRows<{ status: string; count: string }>(
    "SELECT status, COUNT(*) AS count FROM orders GROUP BY status",
  );
  const statusCounts = Object.fromEntries(byStatus.map((row) => [row.status, Number(row.count)]));

  const stats = [
    { label: "Commandes aujourd’hui", value: String(today?.orders_count ?? "0"), sub: `${formatPrice(Number(today?.revenue ?? 0))} de ventes` },
    { label: "Commandes au total", value: String(totals?.orders_count ?? "0"), sub: `${formatPrice(Number(totals?.revenue ?? 0))} de ventes` },
    { label: "Tickets ouverts", value: String(ticketStats?.open ?? "0"), sub: `${ticketStats?.total ?? "0"} tickets au total` },
    { label: "Produits actifs", value: String(productStats?.active_count ?? "0"), sub: `${productStats?.total ?? "0"} produits au catalogue` },
  ];

  return (
    <>
    <section className="mx-auto max-w-7xl px-4 pt-8 sm:px-6">
      <h2 className="text-lg font-black">Statistiques</h2>
      <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="rounded-panel border border-line/70 bg-surface p-4 shadow-soft">
            <p className="text-xs font-bold uppercase tracking-[.12em] text-muted">{stat.label}</p>
            <p className="mt-1 text-2xl font-black">{stat.value}</p>
            <p className="text-xs text-muted">{stat.sub}</p>
          </div>
        ))}
      </div>
      <div className="mt-3 grid gap-3 lg:grid-cols-2">
        <div className="rounded-panel border border-line/70 bg-surface p-4 shadow-soft">
          <p className="text-xs font-bold uppercase tracking-[.12em] text-muted">Commandes par statut</p>
          <ul className="mt-2 space-y-1 text-sm">
            {ORDER_STATUSES.map((status) => (
              <li key={status} className="flex justify-between"><span>{statusNames[status]}</span><span className="font-bold">{statusCounts[status] ?? 0}</span></li>
            ))}
          </ul>
        </div>
        <div className="rounded-panel border border-line/70 bg-surface p-4 shadow-soft">
          <p className="text-xs font-bold uppercase tracking-[.12em] text-muted">Meilleurs produits</p>
          {topProducts.length ? (
            <ul className="mt-2 space-y-1 text-sm">
              {topProducts.map((product) => (
                <li key={product.name} className="flex justify-between gap-3"><span className="truncate">{product.qty} × {product.name}</span><span className="font-bold whitespace-nowrap">{formatPrice(Number(product.revenue))}</span></li>
              ))}
            </ul>
          ) : <p className="mt-2 text-sm text-muted">Aucune vente enregistrée pour le moment.</p>}
        </div>
      </div>
    </section>
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="mb-7 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div><p className="text-sm font-semibold text-muted">Espace d’administration · {admin.name || admin.email}</p><h1 className="mt-1 text-3xl font-black tracking-tight sm:text-4xl">Commandes</h1></div>
        <p className="text-sm text-muted">{orders.length} commande{orders.length === 1 ? "" : "s"} récente{orders.length === 1 ? "" : "s"} (maximum 100)</p>
      </div>
      {orders.length === 0 ? <section className="rounded-panel border border-line bg-surface p-8 text-center shadow-soft"><h2 className="text-lg font-bold">Aucune commande pour le moment</h2><p className="mt-2 text-sm text-muted">Les nouvelles commandes apparaîtront ici.</p></section> : (
        <div className="space-y-4">
          {orders.map((order) => (
            <article key={order.id} className="rounded-panel border border-line/70 bg-surface p-5 shadow-soft sm:p-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div><div className="flex flex-wrap items-center gap-2"><h2 className="text-lg font-black">Commande {order.id}</h2><span className="rounded-full bg-cream px-3 py-1 text-xs font-bold">{statusNames[order.status]}</span></div><p className="mt-1 text-sm text-muted">{formatDate(order.created_at)}</p><p className="mt-3 font-semibold">{order.customer_name} · <a className="text-brand underline-offset-2 hover:underline" href={`tel:${order.phone}`}>{order.phone}</a></p>{order.note && <p className="mt-1 whitespace-pre-wrap text-sm text-muted">Note : {order.note}</p>}</div>
                <div className="sm:text-right"><p className="text-xl font-black">{formatPrice(order.total)}</p><form action={updateOrderStatusAction} className="mt-3 flex items-center gap-2 sm:justify-end"><input type="hidden" name="orderId" value={order.id} /><label className="sr-only" htmlFor={`order-status-${order.id}`}>Statut de la commande {order.id}</label><select id={`order-status-${order.id}`} name="status" defaultValue={order.status} className="min-h-10 rounded-xl border border-line bg-surface px-3 text-sm">{ORDER_STATUSES.map((status) => <option key={status} value={status}>{statusNames[status]}</option>)}</select><button className="min-h-10 rounded-full bg-brand px-4 text-sm font-bold text-white hover:brightness-110">Enregistrer</button></form></div>
              </div>
              <div className="mt-4 border-t border-line pt-4"><h3 className="text-sm font-bold">Articles</h3>{(itemsByOrder.get(order.id) ?? []).length ? <ul className="mt-2 space-y-1 text-sm text-muted">{itemsByOrder.get(order.id)!.map((item, index) => <li key={`${item.order_id}-${index}`} className="flex flex-wrap justify-between gap-x-4"><span>{item.quantity} × {item.name}</span><span>{formatPrice(item.price * item.quantity)}</span></li>)}</ul> : <p className="mt-2 text-sm text-muted">Aucun détail d’article.</p>}</div>
            </article>
          ))}
        </div>
      )}
    </main>
    </>
  );
}
