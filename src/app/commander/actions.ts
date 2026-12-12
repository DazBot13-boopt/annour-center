"use server";

import { randomUUID } from "node:crypto";
import { z } from "zod";
import { inTransaction } from "@/lib/db";
import { listProducts } from "@/lib/catalog";
import { buildSelectedOrderItems, calculateOrderTotal } from "@/lib/domain";

const orderSchema = z.object({
  customerName: z.string().trim().min(2, "Votre nom est requis.").max(120, "Nom trop long."),
  phone: z.string().trim().min(8, "Numéro de téléphone invalide.").max(20, "Numéro de téléphone invalide."),
  note: z.string().trim().max(500, "La note doit faire 500 caractères maximum."),
});

export type OrderFormState =
  | {
      errors?: Record<string, string[]>;
      message?: string;
      success?: { orderId: string; total: number; whatsappUrl: string };
    }
  | undefined;

export async function createOrderAction(
  _previous: OrderFormState,
  formData: FormData,
): Promise<OrderFormState> {
  const parsed = orderSchema.safeParse({
    customerName: formData.get("customerName"),
    phone: formData.get("phone"),
    note: String(formData.get("note") ?? ""),
  });
  if (!parsed.success) return { errors: parsed.error.flatten().fieldErrors };

  const products = await listProducts({ activeOnly: true, orderableOnly: true });
  const requested: Record<string, unknown> = {};
  for (const product of products) requested[product.id] = formData.get(`qty_${product.id}`);
  const items = buildSelectedOrderItems(products, requested);
  if (items.length === 0) {
    return { message: "Choisissez au moins un produit avec une quantité supérieure à zéro." };
  }

  const total = calculateOrderTotal(items);
  if (!Number.isSafeInteger(total) || total < 0 || total > 2_147_483_647) {
    return { message: "Le total de la commande est invalide. Vérifiez votre sélection." };
  }

  const orderId = randomUUID();
  try {
    await inTransaction(async (connection) => {
      await connection.execute(
        `INSERT INTO orders (id, customer_name, phone, note, total, status)
         VALUES (?, ?, ?, ?, ?, 'NOUVELLE')`,
        [orderId, parsed.data.customerName, parsed.data.phone, parsed.data.note || null, total],
      );
      for (const item of items) {
        await connection.execute(
          "INSERT INTO order_items (id, order_id, name, price, quantity) VALUES (?, ?, ?, ?, ?)",
          [randomUUID(), orderId, item.name, item.price, item.quantity],
        );
      }
    });
  } catch (error) {
    const code = typeof error === "object" && error && "code" in error ? String(error.code) : "UNKNOWN";
    console.error(`[order] Échec d’enregistrement (${code}).`);
    return { message: "La commande n’a pas pu être enregistrée. Réessayez ou contactez-nous." };
  }

  const ref = orderId.slice(-6).toUpperCase();
  const lines = items.map((item) => `• ${item.quantity}× ${item.name} — ${item.price * item.quantity} F`);
  const message = [
    `Bonjour AN-NOUR CENTER, je viens de passer la commande #${ref} sur le site :`,
    ...lines,
    `Total : ${total} F`,
    `Nom : ${parsed.data.customerName}`,
    `Tél : ${parsed.data.phone}`,
  ].join("\n");

  return {
    success: {
      orderId,
      total,
      whatsappUrl: `https://wa.me/22997947067?text=${encodeURIComponent(message)}`,
    },
  };
}
