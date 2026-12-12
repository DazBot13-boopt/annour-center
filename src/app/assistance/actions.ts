"use server";

import { randomUUID } from "node:crypto";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { execute } from "@/lib/db";

const MAX_FILE_SIZE = 4 * 1024 * 1024;
const ALLOWED_TYPES = new Set(["image/png", "image/jpeg", "image/webp", "image/gif"]);

const ticketSchema = z.object({
  name: z.string().trim().min(2, "Votre nom est requis.").max(100, "Nom trop long."),
  phone: z.string().trim().min(8, "Numéro invalide.").max(20, "Numéro invalide."),
  category: z.string().trim().max(60).default(""),
  description: z.string().trim().min(10, "Décrivez le problème en quelques mots (10 caractères minimum).")
    .max(2000, "Description trop longue (2000 caractères maximum)."),
});

export type TicketFormState =
  | { errors?: Record<string, string[]>; message?: string; success?: { ticketId: string } }
  | undefined;

function imageSignatureMatches(type: string, buffer: Buffer): boolean {
  if (type === "image/png") return buffer.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
  if (type === "image/jpeg") return buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
  if (type === "image/gif") return buffer.toString("ascii", 0, 6).startsWith("GIF8");
  if (type === "image/webp") return buffer.toString("ascii", 0, 4) === "RIFF" && buffer.toString("ascii", 8, 12) === "WEBP";
  return false;
}

export async function createTicketAction(
  _previous: TicketFormState,
  formData: FormData,
): Promise<TicketFormState> {
  const parsed = ticketSchema.safeParse({
    name: formData.get("name"),
    phone: formData.get("phone"),
    category: String(formData.get("category") ?? ""),
    description: formData.get("description"),
  });
  if (!parsed.success) return { errors: parsed.error.flatten().fieldErrors };

  let screenshot: string | null = null;
  let screenshotMime: string | null = null;
  const file = formData.get("screenshot");
  if (file instanceof File && file.size > 0) {
    if (!ALLOWED_TYPES.has(file.type)) {
      return { errors: { screenshot: ["Format accepté : PNG, JPEG, WebP ou GIF."] } };
    }
    if (file.size > MAX_FILE_SIZE) {
      return { errors: { screenshot: ["Image trop lourde : 4 Mo maximum après compression."] } };
    }
    const buffer = Buffer.from(await file.arrayBuffer());
    if (!imageSignatureMatches(file.type, buffer)) {
      return { errors: { screenshot: ["Le fichier ne semble pas être une image valide."] } };
    }
    screenshot = buffer.toString("base64");
    screenshotMime = file.type;
  }

  const ticketId = randomUUID();
  try {
    await execute(
      `INSERT INTO tickets (id, name, phone, category, description, screenshot, screenshot_mime, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, 'OUVERT')`,
      [ticketId, parsed.data.name, parsed.data.phone, parsed.data.category || null, parsed.data.description, screenshot, screenshotMime],
    );
    revalidatePath("/admin/tickets");
  } catch (error) {
    const code = typeof error === "object" && error && "code" in error ? String(error.code) : "UNKNOWN";
    console.error(`[ticket] Échec d’enregistrement (${code}).`);
    return { message: "Votre demande n’a pas pu être enregistrée. Réessayez dans un instant." };
  }

  return { success: { ticketId } };
}
