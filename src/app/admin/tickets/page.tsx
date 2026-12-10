import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { updateTicketStatusAction } from "./actions";

export const dynamic = "force-dynamic";

const STATUS_STYLES: Record<string, string> = {
  OUVERT: "bg-amber-100 text-amber-800",
  EN_COURS: "bg-blue-100 text-blue-800",
  RESOLU: "bg-emerald-100 text-emerald-800",
};

function waNumber(phone: string): string {
  let digits = phone.replace(/\D/g, "");
  if (digits.startsWith("229")) return digits;
  if (digits.startsWith("01")) digits = digits.slice(2);
  return `229${digits}`;
}

export default async function AdminTicketsPage() {
  await requireAdmin();
  const tickets = await prisma.ticket.findMany({
    orderBy: { createdAt: "desc" },
    take: 100,
  });
  const openCount = tickets.filter((t) => t.status === "OUVERT").length;

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-brand-deep">Tickets assistance</h1>
        {openCount > 0 && (
          <span className="rounded-full bg-accent/20 px-3 py-1 text-sm font-semibold text-brand-deep">
            {openCount} ouvert{openCount > 1 ? "s" : ""}
          </span>
        )}
      </div>

      {tickets.length === 0 ? (
        <p className="mt-8 rounded-xl border border-brand/15 bg-white p-6 text-center text-foreground/60">
          Aucun ticket pour le moment.
        </p>
      ) : (
        <div className="mt-6 space-y-4">
          {tickets.map((ticket) => (
            <div key={ticket.id} className="rounded-xl border border-brand/15 bg-white p-5 shadow-sm">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-semibold">
                    {ticket.name}
                    {ticket.category && (
                      <span className="ml-2 rounded-full bg-brand/10 px-2 py-0.5 text-xs font-medium text-brand-deep">
                        {ticket.category}
                      </span>
                    )}
                  </p>
                  <p className="text-sm text-foreground/60">
                    {ticket.createdAt.toLocaleString("fr-FR")} · #{ticket.id.slice(-6)}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={`https://wa.me/${waNumber(ticket.phone)}?text=${encodeURIComponent(`Bonjour ${ticket.name}, ici AN-NOUR CENTER — je vous rappelle au sujet de votre ticket #${ticket.id.slice(-6)} (${ticket.category ?? "assistance"}).`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-[#25D366] px-3.5 py-1.5 text-xs font-bold text-white hover:brightness-105"
                  >
                    Rappeler sur WhatsApp
                  </a>
                  <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${STATUS_STYLES[ticket.status] ?? "bg-gray-100"}`}>
                    {ticket.status}
                  </span>
                  <form action={updateTicketStatusAction} className="flex items-center gap-1">
                    <input type="hidden" name="ticketId" value={ticket.id} />
                    <select name="status" defaultValue={ticket.status} className="rounded-lg border border-brand/30 px-2 py-1 text-xs">
                      <option value="OUVERT">Ouvert</option>
                      <option value="EN_COURS">En cours</option>
                      <option value="RESOLU">Résolu</option>
                    </select>
                    <button type="submit" className="rounded-lg bg-brand px-2.5 py-1 text-xs font-semibold text-white">
                      OK
                    </button>
                  </form>
                </div>
              </div>
              <p className="mt-3 whitespace-pre-wrap rounded-lg bg-brand/5 px-3 py-2 text-sm text-foreground/80">
                {ticket.description}
              </p>
              {ticket.screenshot && ticket.screenshotMime && (
                <details className="mt-3">
                  <summary className="cursor-pointer text-sm font-medium text-brand">
                    Voir la capture d&apos;écran
                  </summary>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`data:${ticket.screenshotMime};base64,${ticket.screenshot}`}
                    alt={`Capture envoyée par ${ticket.name}`}
                    className="mt-2 max-w-full rounded-lg border border-brand/20"
                  />
                </details>
              )}
              <p className="mt-2 text-sm text-foreground/60">Tél : {ticket.phone}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
