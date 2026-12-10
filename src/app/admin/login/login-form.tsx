"use client";

import { useActionState } from "react";
import { adminLoginAction } from "./actions";

export function LoginForm() {
  const [state, action, pending] = useActionState(adminLoginAction, undefined);

  return (
    <form action={action} className="space-y-4">
      <div>
        <label htmlFor="email" className="block text-sm font-medium">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          className="mt-1 w-full rounded-lg border border-brand/30 px-3 py-2"
        />
      </div>
      <div>
        <label htmlFor="password" className="block text-sm font-medium">
          Mot de passe
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          className="mt-1 w-full rounded-lg border border-brand/30 px-3 py-2"
        />
      </div>
      {state?.message && <p className="text-sm text-red-600">{state.message}</p>}
      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-full bg-brand px-4 py-2.5 font-semibold text-white disabled:opacity-60 hover:bg-brand-deep"
      >
        {pending ? "Connexion…" : "Se connecter"}
      </button>
    </form>
  );
}
