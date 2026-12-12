import Image from "next/image";
import { requireAdmin } from "@/lib/auth";
import { selectRows } from "@/lib/db";
import { formatDate } from "@/lib/format";
import { TICKET_STATUSES, type TicketStatus } from "@/lib/domain";
import { updateTicketStatusAction } from "@/app/admin/actions";

type TicketRow = {
  id: string;
  name: string;
  phone: string;
  category: string | null;
  description: string;
  has_screenshot: number;
  status: TicketStatus;
  created_at: Date;
};
const statusNames: Record<TicketStatus, string> = { OUVERT: "Ouvert", EN_COURS: "En cours", RESOLU: "Résolu" };

export default async function TicketsPage() {
  await requireAdmin();
  const tickets = await selectRows<TicketRow>(
    `SELECT id, name, phone, category, description, screenshot IS NOT NULL AS has_screenshot, status, created_at
     FROM tickets ORDER BY created_at DESC LIMIT 100`,
  );
  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="mb-7">
        <p className="text-sm font-semibold text-muted">Demandes reçues</p>
        <h1 className="mt-1 text-3xl font-black tracking-tight sm:text-4xl">Assistance</h1>
        <p className="mt-2 text-sm text-muted">{tickets.length} demande{tickets.length === 1 ? "" : "s"} récente{tickets.length === 1 ? "" : "s"} (maximum 100)</p>
      </div>
      {tickets.length === 0 ? (
        <section className="rounded-panel border border-line bg-surface p-8 text-center shadow-soft">
          <h2 className="text-lg font-bold">Aucun ticket pour le moment</h2>
          <p className="mt-2 text-sm text-muted">Les demandes d’assistance apparaîtront ici.</p>
        </section>
      ) : (
        <div className="space-y-4">
          {tickets.map((ticket) => (
            <article key={ticket.id} className="rounded-panel border border-line/70 bg-surface p-5 shadow-soft sm:p-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-lg font-black">{ticket.category || "Assistance"}</h2>
                    <span className="rounded-full bg-cream px-3 py-1 text-xs font-bold">{statusNames[ticket.status]}</span>
                  </div>
                  <p className="mt-1 text-sm text-muted">{formatDate(ticket.created_at)}</p>
                  <p className="mt-3 font-semibold">{ticket.name} · <a className="text-brand underline-offset-2 hover:underline" href={`tel:${ticket.phone}`}>{ticket.phone}</a></p>
                  <p className="mt-3 whitespace-pre-wrap text-sm leading-6">{ticket.description}</p>
                </div>
                <form action={updateTicketStatusAction} className="flex shrink-0 items-center gap-2">
                  <input type="hidden" name="ticketId" value={ticket.id} />
                  <label htmlFor={`ticket-status-${ticket.id}`} className="sr-only">Statut du ticket de {ticket.name}</label>
                  <select id={`ticket-status-${ticket.id}`} name="status" defaultValue={ticket.status} className="min-h-10 rounded-xl border border-line bg-surface px-3 text-sm">
                    {TICKET_STATUSES.map((status) => <option key={status} value={status}>{statusNames[status]}</option>)}
                  </select>
                  <button className="min-h-10 rounded-full bg-brand px-4 text-sm font-bold text-white hover:brightness-110">Enregistrer</button>
                </form>
              </div>
              {ticket.has_screenshot ? (
                <figure className="mt-5 border-t border-line pt-4">
                  <figcaption className="mb-2 text-sm font-bold">Capture jointe</figcaption>
                  <a href={`/admin/tickets/${encodeURIComponent(ticket.id)}/capture`} target="_blank" rel="noreferrer" className="inline-block">
                    <Image unoptimized src={`/admin/tickets/${encodeURIComponent(ticket.id)}/capture`} alt={`Capture fournie par ${ticket.name}`} width={960} height={720} loading="lazy" className="max-h-96 max-w-full rounded-xl border border-line object-contain" />
                  </a>
                </figure>
              ) : null}
            </article>
          ))}
        </div>
      )}
    </main>
  );
}
