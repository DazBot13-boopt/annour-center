"use client";

import { useActionState, useRef, useState } from "react";
import { createTicketAction } from "@/app/assistance/actions";

const CATEGORIES = [
  "PC lent ou bloqué",
  "Virus / sécurité",
  "Problème réseau / internet",
  "Installation logiciel",
  "Écran / matériel",
  "Autre problème",
];
const MAX_FILE_SIZE = 4 * 1024 * 1024;

export function TicketForm() {
  const [state, action, pending] = useActionState(createTicketAction, undefined);
  const [fileName, setFileName] = useState<string | null>(null);
  const [localError, setLocalError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  async function compressImage(file: File) {
    if (!file.type.startsWith("image/")) return;
    try {
      const bitmap = await createImageBitmap(file);
      const scale = Math.min(1, 1280 / Math.max(bitmap.width, bitmap.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(bitmap.width * scale);
      canvas.height = Math.round(bitmap.height * scale);
      const context = canvas.getContext("2d");
      if (!context) return;
      context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
      bitmap.close();
      const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.8));
      if (!blob || !fileInputRef.current) return;
      if (blob.size > MAX_FILE_SIZE) {
        setLocalError("Image trop lourde après compression : 4 Mo maximum.");
        fileInputRef.current.value = "";
        setFileName(null);
        return;
      }
      const compressed = new File([blob], `${file.name.replace(/\.\w+$/, "")}.jpg`, { type: "image/jpeg" });
      const transfer = new DataTransfer();
      transfer.items.add(compressed);
      fileInputRef.current.files = transfer.files;
      setFileName(`${compressed.name} · ${Math.max(1, Math.round(compressed.size / 1024))} Ko`);
    } catch {
      setFileName(file.name);
    }
  }

  if (state?.success) {
    const ref = state.success.ticketId.slice(-6).toUpperCase();
    const message = `Bonjour AN-NOUR CENTER, j’ai envoyé une demande d’assistance #${ref}. Je reste disponible pour votre rappel.`;
    return (
      <section className="border border-brand-deep/20 bg-surface p-8 text-center sm:p-12" aria-live="polite">
        <p className="kicker kicker-bare justify-center text-accent-deep">Bien reçu</p>
        <h2 className="mt-5 font-serif text-3xl font-semibold text-brand-deep">Demande enregistrée</h2>
        <p className="mt-3 font-serif text-lg italic text-muted">Référence #{ref}</p>
        <p className="mx-auto mt-4 max-w-lg text-sm leading-6 text-muted">
          Un technicien vous rappellera sur le numéro indiqué. Vous pouvez aussi lui transmettre la référence directement.
        </p>
        <a
          href={`https://wa.me/22997947067?text=${encodeURIComponent(message)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-7 inline-flex items-center justify-center gap-2 bg-[#25D366] px-7 py-4 font-serif text-base italic text-white"
        >
          Continuer sur WhatsApp <span aria-hidden="true" className="not-italic">→</span>
        </a>
        <p className="mt-6">
          <a href="/assistance" className="font-serif italic text-brand underline underline-offset-4 hover:text-accent">
            Créer une autre demande
          </a>
        </p>
      </section>
    );
  }

  return (
    <form action={action} className="space-y-6 border border-line bg-surface p-6 sm:p-10">
      <div>
        <label htmlFor="name" className="block text-xs font-bold uppercase tracking-[.16em] text-muted">Votre nom</label>
        <input id="name" name="name" autoComplete="name" required minLength={2} maxLength={100} placeholder="Ex. Awa Sanni" className="field-control mt-2" />
        {state?.errors?.name && <p className="mt-1 text-sm text-red-700" role="alert">{state.errors.name[0]}</p>}
      </div>
      <div>
        <label htmlFor="phone" className="block text-xs font-bold uppercase tracking-[.16em] text-muted">
          Numéro WhatsApp <span className="normal-case tracking-normal text-muted/80">(on vous rappelle dessus)</span>
        </label>
        <input id="phone" name="phone" type="tel" autoComplete="tel" required minLength={8} maxLength={20} placeholder="Ex. 97 00 00 00" className="field-control mt-2" />
        {state?.errors?.phone && <p className="mt-1 text-sm text-red-700" role="alert">{state.errors.phone[0]}</p>}
      </div>
      <div>
        <label htmlFor="category" className="block text-xs font-bold uppercase tracking-[.16em] text-muted">Type de problème</label>
        <select id="category" name="category" className="field-control mt-2">
          {CATEGORIES.map((category) => <option key={category} value={category}>{category}</option>)}
        </select>
      </div>
      <div>
        <label htmlFor="description" className="block text-xs font-bold uppercase tracking-[.16em] text-muted">Décrivez le problème</label>
        <textarea id="description" name="description" required minLength={10} maxLength={2000} rows={5} placeholder="Ex. Mon PC portable affiche un écran bleu au démarrage depuis hier…" className="field-control mt-2 resize-y" />
        {state?.errors?.description && <p className="mt-1 text-sm text-red-700" role="alert">{state.errors.description[0]}</p>}
      </div>
      <div>
        <label htmlFor="screenshot" className="block text-xs font-bold uppercase tracking-[.16em] text-muted">
          Capture d’écran <span className="normal-case tracking-normal text-muted/80">(facultative · 4 Mo max)</span>
        </label>
        <p className="mt-1.5 text-xs leading-5 text-muted">
          PNG, JPEG, WebP ou GIF. L’image est réduite à 1280 px au maximum lorsque le navigateur le permet.
        </p>
        <input
          id="screenshot"
          name="screenshot"
          type="file"
          accept="image/png,image/jpeg,image/webp,image/gif"
          ref={fileInputRef}
          className="mt-2 block w-full border border-dashed border-brand/30 bg-brand/5 p-3 text-sm file:mr-3 file:min-h-10 file:rounded-sm file:border-0 file:bg-brand file:px-4 file:font-semibold file:text-cream"
          onChange={(event) => {
            const file = event.target.files?.[0];
            setLocalError(null);
            setFileName(file?.name ?? null);
            if (file && file.size > MAX_FILE_SIZE) {
              setLocalError("Image trop lourde : 4 Mo maximum avant envoi.");
              event.currentTarget.value = "";
              setFileName(null);
            } else if (file) {
              void compressImage(file);
            }
          }}
        />
        {fileName && <p className="mt-1.5 text-xs text-muted">Fichier prêt : {fileName}</p>}
        {(localError || state?.errors?.screenshot) && (
          <p className="mt-1 text-sm text-red-700" role="alert">{localError ?? state?.errors?.screenshot?.[0]}</p>
        )}
      </div>
      {state?.message && <p className="border border-red-300 bg-red-50 px-4 py-3 text-sm font-medium text-red-800" role="alert">{state.message}</p>}
      <button
        type="submit"
        disabled={pending || Boolean(localError)}
        className="inline-flex min-h-12 w-full items-center justify-center bg-brand px-6 py-3.5 font-serif text-base italic text-cream transition hover:bg-brand-deep disabled:cursor-not-allowed disabled:opacity-50"
      >
        {pending ? "Envoi en cours…" : "Envoyer ma demande"}
      </button>
      <p className="text-center text-xs leading-5 text-muted">
        Réponse en général sous 2 heures pendant les horaires d’ouverture.
      </p>
    </form>
  );
}
