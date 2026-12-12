"use server";

import { randomUUID } from "node:crypto";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { execute } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";

const imageOptions = ["", "img-yaourt.jpg", "img-baobab.jpg", "img-parfums.jpg", "img-jus-frais.jpg", "img-jus-rouges.jpg"] as const;
const productSchema = z.object({
  name: z.string().trim().min(2, "Le nom doit contenir au moins 2 caractères.").max(120),
  description: z.string().trim().max(300).default(""),
  price: z.number().int().min(0).max(2_000_000_000).nullable(),
  unit: z.string().trim().max(30).default(""),
  category: z.enum(["YAOURT", "JUS", "SERVICE"]),
  image: z.enum(imageOptions).default(""),
  sortOrder: z.number().int().min(0).max(999),
});

const IMAGE_TYPES = new Set(["image/jpeg", "image/png", "image/webp", "image/gif"]);
const MAX_IMAGE_BYTES = 2 * 1024 * 1024;

async function readImageFile(formData: FormData): Promise<{ data: string; mime: string } | null> {
  const file = formData.get("imageFile");
  if (!(file instanceof File) || file.size === 0) return null;
  if (!IMAGE_TYPES.has(file.type) || file.size > MAX_IMAGE_BYTES) return null;
  const buffer = Buffer.from(await file.arrayBuffer());
  return { data: buffer.toString("base64"), mime: file.type };
}

export async function upsertProductAction(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "").trim();
  const uploaded = await readImageFile(formData);
  const rawPrice = String(formData.get("price") ?? "").trim();
  const rawSortOrder = String(formData.get("sortOrder") ?? "0").trim();
  const parsed = productSchema.safeParse({
    name: formData.get("name"),
    description: String(formData.get("description") ?? ""),
    price: rawPrice === "" ? null : Number(rawPrice),
    unit: String(formData.get("unit") ?? ""),
    category: formData.get("category"),
    image: String(formData.get("image") ?? ""),
    sortOrder: rawSortOrder === "" ? 0 : Number(rawSortOrder),
  });
  if (!parsed.success) redirect("/admin/produits?result=invalid");

  const value = parsed.data;
  if (id) {
    await execute(
      `UPDATE products SET name = ?, description = ?, price = ?, unit = ?, category = ?, image = ?, sort_order = ?
       WHERE id = ?`,
      [value.name, value.description || null, value.price, value.unit || null, value.category, value.image || null, value.sortOrder, id],
    );
    if (uploaded) {
      await execute("UPDATE products SET image_data = ?, image_mime = ? WHERE id = ?", [uploaded.data, uploaded.mime, id]);
    }
  } else {
    const newId = randomUUID();
    await execute(
      `INSERT INTO products (id, name, description, price, unit, category, image, sort_order)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [newId, value.name, value.description || null, value.price, value.unit || null, value.category, value.image || null, value.sortOrder],
    );
    if (uploaded) {
      await execute("UPDATE products SET image_data = ?, image_mime = ? WHERE id = ?", [uploaded.data, uploaded.mime, newId]);
    }
  }

  revalidatePath("/admin/produits");
  revalidatePath("/");
  redirect(`/admin/produits?result=${id ? "updated" : "created"}`);
}

export async function removeProductImageAction(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "").trim();
  if (!id) return;
  await execute("UPDATE products SET image_data = NULL, image_mime = NULL WHERE id = ?", [id]);
  revalidatePath("/admin/produits");
  revalidatePath("/");
}

export async function toggleProductAction(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "").trim();
  if (!id) return;
  await execute("UPDATE products SET active = NOT active WHERE id = ?", [id]);
  revalidatePath("/admin/produits");
  revalidatePath("/");
}
