"use server";

import { prisma } from "@/lib/prisma";
import { z } from "zod";

const orderSchema = z.object({
  customerName: z.string().trim().min(2, "Votre nom est requis."),
  phone: z
    .string()
    .trim()
    .min(8, "Numéro de téléphone invalide.")
    .max(20, "Numéro de téléphone invalide."),
  note: z.string().trim().max(500).optional(),
});

export type OrderFormState =
  | {
      errors?: Record<string, string[]>;
      message?: string;
      success?: {
        orderId: string;
        total: number;
        whatsappUrl: string;
      };
    }
  | undefined;

export async function createOrderAction(
  _prevState: OrderFormState,
  formData: FormData,
): Promise<OrderFormState> {
  const parsed = orderSchema.safeParse({
    customerName: formData.get("customerName"),
    phone: formData.get("phone"),
    note: formData.get("note") || undefined,
  });

  if (!parsed.success) {
    return { errors: parsed.error.flatten().fieldErrors };
  }

  // Quantités : champs qty_<productId>
  const products = await prisma.product.findMany({
    where: { active: true, category: { in: ["YAOURT", "JUS"] } },
  });

  const items: { name: string; price: number; quantity: number }[] = [];
  for (const p of products) {
    const raw = formData.get(`qty_${p.id}`);
    const qty = raw ? parseInt(String(raw), 10) : 0;
    if (Number.isFinite(qty) && qty > 0) {
      items.push({ name: p.name, price: p.price ?? 0, quantity: Math.min(qty, 999) });
    }
  }

  if (items.length === 0) {
    return { message: "Choisissez au moins un produit (quantité supérieure à 0)." };
  }

  const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  const order = await prisma.order.create({
    data: {
      customerName: parsed.data.customerName,
      phone: parsed.data.phone,
      note: parsed.data.note,
      total,
      items: { create: items },
    },
  });

  const lines = items.map((i) => `• ${i.quantity}× ${i.name} — ${i.price * i.quantity} F`);
  const message = [
    `Bonjour AN-NOUR CENTER, je viens de passer la commande #${order.id.slice(-6)} sur le site :`,
    ...lines,
    `Total : ${total} F`,
    `Nom : ${parsed.data.customerName}`,
    `Tél : ${parsed.data.phone}`,
  ].join("\n");

  return {
    success: {
      orderId: order.id,
      total,
      whatsappUrl: `https://wa.me/22997947067?text=${encodeURIComponent(message)}`,
    },
  };
}
