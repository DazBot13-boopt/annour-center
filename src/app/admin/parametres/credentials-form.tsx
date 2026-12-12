"use client";

import { useActionState } from "react";
import { updateCredentialsAction } from "@/app/admin/parametres/actions";

const fieldClass = "mt-1 min-h-12 w-full rounded-xl border border-line bg-surface px-4 text-brand-deep outline-none focus:border-brand focus:ring-2 focus:ring-brand/20";

export default function CredentialsForm({ email }: { email: string }) {
  const [state, action, pending] = useActionState(updateCredentialsAction, undefined);
  return (
    <form action={action} className="mt-4 space-y-4">
      <div>
        <label htmlFor="email" className="text-sm font-semibold">Adresse e-mail de connexion</label>
        <input id="email" name="email" type="email" required maxLength={254} defaultValue={email} className={fieldClass} />
      </div>
      <div>
        <label htmlFor="newPassword" className="text-sm font-semibold">Nouveau mot de passe (laisser vide pour ne pas changer)</label>
        <input id="newPassword" name="newPassword" type="password" autoComplete="new-password" minLength={12} maxLength={1024} placeholder="12 caractères minimum" className={fieldClass} />
      </div>
      <div>
        <label htmlFor="currentPassword" className="text-sm font-semibold">Mot de passe actuel (confirmation)</label>
        <input id="currentPassword" name="currentPassword" type="password" autoComplete="current-password" required maxLength={1024} className={fieldClass} />
      </div>
      {state?.message && <p role="alert" className="rounded-xl border border-red-300 bg-red-50 p-3 text-sm font-medium text-red-800">{state.message}</p>}
      {state?.success && <p role="status" className="rounded-xl border border-green-300 bg-green-50 p-3 text-sm font-medium text-green-800">{state.success}</p>}
      <button type="submit" disabled={pending} className="min-h-12 rounded-full bg-brand px-6 font-bold text-white transition hover:brightness-110 disabled:opacity-60">
        {pending ? "Enregistrement…" : "Enregistrer les identifiants"}
      </button>
    </form>
  );
}
