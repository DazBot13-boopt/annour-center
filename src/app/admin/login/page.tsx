import { LoginForm } from "./login-form";

export default function AdminLoginPage() {
  return (
    <div className="mx-auto max-w-sm px-4 py-16">
      <h1 className="text-2xl font-bold text-brand-deep">Espace administrateur</h1>
      <p className="mt-1 text-sm text-foreground/60">AN-NOUR CENTER</p>
      <div className="mt-6">
        <LoginForm />
      </div>
    </div>
  );
}
