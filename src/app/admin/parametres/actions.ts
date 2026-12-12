"use server";

import { revalidatePath } from "next/cache";
import { execute, selectRows } from "@/lib/db";
import { requireAdmin, hashPassword, verifyPassword } from "@/lib/auth";
import { setSetting } from "@/lib/settings";

export type ParamState = { message?: string; success?: string } | undefined;

export async function updateCredentialsAction(
  _previous: ParamState,
  formData: FormData,
): Promise<ParamState> {
  const admin = await requireAdmin();
  const currentPassword = String(formData.get("currentPassword") ?? "");
  const newEmail = String(formData.get("email") ?? "").trim().toLowerCase();
  const newPassword = String(formData.get("newPassword") ?? "");

  const rows = await selectRows<{ password_hash: string }>(
    "SELECT password_hash FROM admin_users WHERE id = ? LIMIT 1",
    [admin.id],
  );
  const hash = rows[0]?.password_hash;
  if (!hash || !(await verifyPassword(hash, currentPassword))) {
    return { message: "Le mot de passe actuel est incorrect." };
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newEmail)) {
    return { message: "La nouvelle adresse e-mail est invalide." };
  }

  if (newPassword) {
    if (newPassword.length < 12) {
      return { message: "Le nouveau mot de passe doit contenir au moins 12 caractères." };
    }
    await execute("UPDATE admin_users SET email = ?, password_hash = ?, updated_at = NOW() WHERE id = ?", [
      newEmail,
      await hashPassword(newPassword),
      admin.id,
    ]);
  } else {
    await execute("UPDATE admin_users SET email = ?, updated_at = NOW() WHERE id = ?", [newEmail, admin.id]);
  }

  revalidatePath("/admin/parametres");
  return { success: "Identifiants mis à jour. Utilisez-les à la prochaine connexion." };
}

const QR_TYPES = new Set(["image/jpeg", "image/png", "image/webp", "image/gif"]);
const MAX_QR_BYTES = 2 * 1024 * 1024;

export async function uploadMomoQrAction(
  _previous: ParamState,
  formData: FormData,
): Promise<ParamState> {
  await requireAdmin();
  const file = formData.get("qrFile");
  if (!(file instanceof File) || file.size === 0) {
    return { message: "Choisissez une image du code QR." };
  }
  if (!QR_TYPES.has(file.type)) {
    return { message: "Format non accepté — JPG, PNG ou WebP." };
  }
  if (file.size > MAX_QR_BYTES) {
    return { message: "Image trop lourde (2 Mo maximum)." };
  }
  const buffer = Buffer.from(await file.arrayBuffer());
  await setSetting("momo_qr", buffer.toString("base64"), file.type);
  revalidatePath("/admin/parametres");
  revalidatePath("/commander");
  return { success: "Code QR MoMo enregistré — il est maintenant visible après chaque commande." };
}

export async function removeMomoQrAction() {
  await requireAdmin();
  await setSetting("momo_qr", null, null);
  revalidatePath("/admin/parametres");
  revalidatePath("/commander");
}
