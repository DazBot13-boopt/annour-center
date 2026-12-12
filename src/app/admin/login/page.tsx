import Link from "next/link";
import LoginForm from "@/app/admin/login/login-form";

export default function AdminLoginPage() {
  return <main className="mx-auto flex min-h-[75vh] max-w-lg items-center px-4 py-10 sm:px-6">
    <section className="w-full rounded-panel border border-line/70 bg-surface p-6 shadow-soft sm:p-9">
      <Link href="/" className="text-sm font-semibold text-brand hover:underline">← Retour au site</Link>
      <p className="mt-6 text-sm font-semibold text-muted">Espace réservé à l’équipe</p>
      <h1 className="mt-1 text-3xl font-black tracking-tight text-brand-deep">Connexion administrateur</h1>
      <p className="mt-2 text-sm leading-6 text-muted">Connectez-vous avec votre compte administrateur.</p>
      <LoginForm />
    </section>
  </main>;
}
