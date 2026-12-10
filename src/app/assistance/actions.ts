"use server";

import { prisma } from "@/lib/prisma";
import { z } from "zod";

const MAX_FILE_SIZE = 4 * 1024 * 1024; // 4 Mo
const ALLOWED_TYPES = ["image/png", "image/jpeg", "image/webp", "image/gif"];

const ticketSchema = z.object({
  name: z.string().trim().min(2, "Votre nom est requis.").max(100),
  phone: z.string().trim().min(8, "Numéro invalide.").max(20, "Numéro invalide."),
  category: z.string().trim().max(60).optional(),
  description: z.string().trim().min(10, "Décrivez le problème en quelques mots (10 caractères minimum).").max(2000),
});

export type TicketFormState =
  | {
      errors?: Record<string, string[]>;
      message?: string;
      success?: { ticketId: string };
    }
  | undefined;

export async function createTicketAction(
  _prevState: TicketFormState,
  formData: FormData,
): Promise<TicketFormState> {
  const parsed = ticketSchema.safeParse({
    name: formData.get("name"),
    phone: formData.get("phone"),
    category: formData.get("category") || undefined,
    description: formData.get("description"),
  });

  if (!parsed.success) {
    return { errors: parsed.error.flatten().fieldErrors };
  }

  let screenshot: string | undefined;
  let screenshotMime: string | undefined;
  const file = formData.get("screenshot");
  if (file instanceof File && file.size > 0) {
    if (!ALLOWED_TYPES.includes(file.type)) {
      return { errors: { screenshot: ["Format accepté : PNG, JPG, WebP ou GIF."] } };
    }
    if (file.size > MAX_FILE_SIZE) {
      return { errors: { screenshot: ["Image trop lourde : 4 Mo maximum."] } };
    }
    const buffer = Buffer.from(await file.arrayBuffer());
    screenshot = buffer.toString("base64");
    screenshotMime = file.type;
  }

  const ticket = await prisma.ticket.create({
    data: {
      name: parsed.data.name,
      phone: parsed.data.phone,
      category: parsed.data.category,
      description: parsed.data.description,
      screenshot,
      screenshotMime,
    },
  });

  return { success: { ticketId: ticket.id } };
}
