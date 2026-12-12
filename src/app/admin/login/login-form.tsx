"use client";

import { useActionState } from "react";
import { adminLoginAction } from "@/app/admin/login/actions";

export default function LoginForm() {
  const [state, action, pending] = useActionState(adminLoginAction, undefined);
  return <form action={action} className="mt-6 space-y-5">
    <div><label htmlFor="email" className="block text-sm font-semibold text-brand-deep">Adresse e-mail</label><input id="email" name="email" type="email" autoComplete="username" required maxLength={254} className="mt-1 min-h-12 w-full rounded-xl border border-line bg-surface px-4 text-brand-deep outline-none focus:border-brand focus:ring-2 focus:ring-brand/20" /></div>
    <div><label htmlFor="password" className="block text-sm font-semibold text-brand-deep">Mot de passe</label><input id="password" name="password" type="password" autoComplete="current-password" required maxLength={1024} className="mt-1 min-h-12 w-full rounded-xl border border-line bg-surface px-4 text-brand-deep outline-none focus:border-brand focus:ring-2 focus:ring-brand/20" /></div>
    {state?.message && <p role="alert" className="rounded-xl border border-red-300 bg-red-50 p-3 text-sm font-medium text-red-800">{state.message}</p>}
    <button type="submit" disabled={pending} className="min-h-12 w-full rounded-full bg-brand px-5 font-bold text-white transition hover:brightness-110 disabled:cursor-wait disabled:opacity-60">{pending ? "Connexion…" : "Se connecter"}</button>
  </form>;
}
