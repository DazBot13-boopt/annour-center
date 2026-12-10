"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

const STATUSES = ["OUVERT", "EN_COURS", "RESOLU"] as const;

export async function updateTicketStatusAction(formData: FormData) {
  await requireAdmin();
  const ticketId = String(formData.get("ticketId") ?? "");
  const status = String(formData.get("status") ?? "");
  if (!ticketId || !(STATUSES as readonly string[]).includes(status)) return;
  await prisma.ticket.update({ where: { id: ticketId }, data: { status } });
  revalidatePath("/admin/tickets");
}
