"use server";

import { revalidatePath } from "next/cache";
import { execute } from "@/lib/db";
import { isOrderStatus, isTicketStatus } from "@/lib/domain";
import { requireAdmin } from "@/lib/auth";

export async function updateOrderStatusAction(formData: FormData) {
  await requireAdmin();
  const orderId = String(formData.get("orderId") ?? "");
  const status = String(formData.get("status") ?? "");
  if (!orderId || !isOrderStatus(status)) return;
  await execute("UPDATE orders SET status = ? WHERE id = ?", [status, orderId]);
  revalidatePath("/admin");
}

export async function updateTicketStatusAction(formData: FormData) {
  await requireAdmin();
  const ticketId = String(formData.get("ticketId") ?? "");
  const status = String(formData.get("status") ?? "");
  if (!ticketId || !isTicketStatus(status)) return;
  await execute("UPDATE tickets SET status = ? WHERE id = ?", [status, ticketId]);
  revalidatePath("/admin/tickets");
}
