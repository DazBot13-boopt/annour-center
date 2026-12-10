"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { z } from "zod";

const productSchema = z.object({
  name: z.string().trim().min(2).max(120),
  description: z.string().trim().max(300).optional(),
  price: z.coerce.number().int().min(0).optional(),
  unit: z.string().trim().max(30).optional(),
  category: z.enum(["YAOURT", "JUS", "SERVICE"]),
  image: z.string().trim().max(120).optional(),
  sortOrder: z.coerce.number().int().min(0).max(999).default(0),
});

export async function upsertProductAction(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const parsed = productSchema.safeParse({
    name: formData.get("name"),
    description: formData.get("description") || undefined,
    price: formData.get("price") === "" ? undefined : formData.get("price"),
    unit: formData.get("unit") || undefined,
    category: formData.get("category"),
    image: formData.get("image") || undefined,
    sortOrder: formData.get("sortOrder") ?? 0,
  });
  if (!parsed.success) {
    return;
  }
  if (id) {
    await prisma.product.update({ where: { id }, data: parsed.data });
  } else {
    await prisma.product.create({ data: parsed.data });
  }
  revalidatePath("/admin/produits");
  revalidatePath("/");
}

export async function toggleProductAction(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  const product = await prisma.product.findUnique({ where: { id } });
  if (!product) return;
  await prisma.product.update({
    where: { id },
    data: { active: !product.active },
  });
  revalidatePath("/admin/produits");
  revalidatePath("/");
}
