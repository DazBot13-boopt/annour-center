"use client";

import { useActionState, useRef, useState } from "react";
import { createTicketAction } from "./actions";

const CATEGORIES = [
  "PC lent ou bloqué",
  "Virus / sécurité",
  "Problème réseau / internet",
  "Installation logiciel",
  "Écran / matériel",
  "Autre problème",
];

export function TicketForm() {
  const [state, action, pending] = useActionState(createTicketAction, undefined);
  const [fileName, setFileName] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Compresse la capture côté client (max 1280px, JPEG 80%) pour rester
  // léger : une capture de téléphone fait souvent 3-8 Mo sinon.
  async function compressImage(file: File) {
    if (!file.type.startsWith("image/")) return;
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(1, 1280 / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, "image/jpeg", 0.8),
    );
    if (!blob || !fileInputRef.current) return;
    const compressed = new File([blob], file.name.replace(/\.\w+$/, "") + ".jpg", {
      type: "image/jpeg",
    });
    const dt = new DataTransfer();
    dt.items.add(compressed);
    fileInputRef.current.files = dt.files;
  }

  if (state?.success) {
    return (
      <div className="rounded-2xl border border-brand/20 bg-white p-8 text-center shadow-sm">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand/10 text-2xl">
          ✅
        </div>
        <h2 className="mt-4 text-xl font-bold text-brand-deep">Ticket envoyé !</h2>
        <p className="mt-2 text-foreground/70">
          Référence : <strong>#{state.success.ticketId.slice(-6)}</strong>
        </p>
        <p className="mt-3 text-sm text-foreground/60">
          Notre technicien vous rappellera sur votre numéro WhatsApp pour
          diagnostiquer le problème. Gardez votre téléphone à portée de main.
        </p>
        <a href="/assistance" className="mt-4 inline-block text-sm text-brand underline">
          Créer un autre ticket
        </a>
      </div>
    );
  }

  return (
    <form action={action} className="space-y-5 rounded-2xl border border-brand/15 bg-white p-6 shadow-sm">
      <div>
        <label htmlFor="name" className="block text-sm font-medium">
          Votre nom
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          placeholder="Ex : Awa Sanni"
          className="mt-1 w-full rounded-lg border border-brand/30 px-3 py-2"
        />
        {state?.errors?.name && <p className="mt-1 text-sm text-red-600">{state.errors.name[0]}</p>}
      </div>

      <div>
        <label htmlFor="phone" className="block text-sm font-medium">
          Numéro WhatsApp <span className="text-foreground/50">(on vous rappelle dessus)</span>
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          required
          placeholder="Ex : 97 00 00 00"
          className="mt-1 w-full rounded-lg border border-brand/30 px-3 py-2"
        />
        {state?.errors?.phone && <p className="mt-1 text-sm text-red-600">{state.errors.phone[0]}</p>}
      </div>

      <div>
        <label htmlFor="category" className="block text-sm font-medium">
          Type de problème
        </label>
        <select id="category" name="category" className="mt-1 w-full rounded-lg border border-brand/30 px-3 py-2">
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="description" className="block text-sm font-medium">
          Décrivez le problème
        </label>
        <textarea
          id="description"
          name="description"
          required
          rows={4}
          placeholder="Ex : Mon PC portable affiche un écran bleu au démarrage depuis hier…"
          className="mt-1 w-full rounded-lg border border-brand/30 px-3 py-2"
        />
        {state?.errors?.description && <p className="mt-1 text-sm text-red-600">{state.errors.description[0]}</p>}
      </div>

      <div>
        <label htmlFor="screenshot" className="block text-sm font-medium">
          Capture d&apos;écran <span className="text-foreground/50">(optionnel, 4 Mo max)</span>
        </label>
        <div className="mt-1 flex items-center gap-3">
          <label
            htmlFor="screenshot"
            className="cursor-pointer rounded-lg border border-dashed border-brand/40 bg-brand/5 px-4 py-2.5 text-sm font-medium text-brand transition hover:bg-brand/10"
          >
            {fileName ?? "Choisir une image"}
          </label>
          <input
            id="screenshot"
            name="screenshot"
            type="file"
            accept="image/png,image/jpeg,image/webp,image/gif"
            className="sr-only"
            ref={fileInputRef}
            onChange={(e) => {
              const file = e.target.files?.[0];
              setFileName(file?.name ?? null);
              if (file) compressImage(file);
            }}
          />
        </div>
        {state?.errors?.screenshot && <p className="mt-1 text-sm text-red-600">{state.errors.screenshot[0]}</p>}
      </div>

      {state?.message && <p className="text-sm text-red-600">{state.message}</p>}

      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-full bg-brand px-6 py-3.5 font-bold text-white shadow-lg transition hover:bg-brand-deep disabled:opacity-50"
      >
        {pending ? "Envoi en cours…" : "Envoyer mon ticket"}
      </button>
      <p className="text-center text-xs text-foreground/50">
        Réponse en général sous 2 heures pendant les horaires d&apos;ouverture.
      </p>
    </form>
  );
}
