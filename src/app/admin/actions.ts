"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

const STATUSES = ["NOUVELLE", "CONFIRMEE", "LIVREE", "ANNULEE"] as const;

export async function updateOrderStatusAction(formData: FormData) {
  await requireAdmin();
  const orderId = String(formData.get("orderId") ?? "");
  const status = String(formData.get("status") ?? "");
  if (!orderId || !(STATUSES as readonly string[]).includes(status)) return;
  await prisma.order.update({ where: { id: orderId }, data: { status } });
  revalidatePath("/admin");
}
