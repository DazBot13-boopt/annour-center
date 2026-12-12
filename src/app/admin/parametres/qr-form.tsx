"use client";

import { useActionState } from "react";
import { uploadMomoQrAction } from "@/app/admin/parametres/actions";

export default function QrForm() {
  const [state, action, pending] = useActionState(uploadMomoQrAction, undefined);
  return (
    <form action={action} className="mt-4 space-y-4">
      <div>
        <label htmlFor="qrFile" className="text-sm font-semibold">Image du code QR MoMo</label>
        <input id="qrFile" name="qrFile" type="file" accept="image/jpeg,image/png,image/webp,image/gif" required className="mt-1 w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm" />
        <p className="mt-1 text-xs text-muted">Capture ou photo du QR de paiement — JPG, PNG ou WebP, 2 Mo maximum.</p>
      </div>
      {state?.message && <p role="alert" className="rounded-xl border border-red-300 bg-red-50 p-3 text-sm font-medium text-red-800">{state.message}</p>}
      {state?.success && <p role="status" className="rounded-xl border border-green-300 bg-green-50 p-3 text-sm font-medium text-green-800">{state.success}</p>}
      <button type="submit" disabled={pending} className="min-h-12 rounded-full bg-brand px-6 font-bold text-white transition hover:brightness-110 disabled:opacity-60">
        {pending ? "Envoi…" : "Enregistrer le QR"}
      </button>
    </form>
  );
}
