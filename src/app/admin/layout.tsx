import Link from "next/link";
import type { ReactNode } from "react";
import { adminLogoutAction } from "@/app/admin/login/actions";
import { getCurrentAdmin } from "@/lib/auth";

const links = [
  ["Commandes", "/admin"],
  ["Produits", "/admin/produits"],
  ["Assistance", "/admin/tickets"],
  ["Paramètres", "/admin/parametres"],
] as const;

export default async function AdminLayout({ children }: { children: ReactNode }) {
  const admin = await getCurrentAdmin();
  return (
    <div className="min-h-screen bg-cream text-brand-deep">
      {admin && <header className="border-b border-line bg-surface">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
          <Link href="/admin" className="text-xl font-black tracking-tight">AN-NOUR CENTER <span className="text-brand">· Administration</span></Link>
          <div className="flex flex-wrap items-center gap-2">
            <nav aria-label="Navigation administration" className="flex flex-wrap gap-1">
              {links.map(([label, href]) => <Link key={href} href={href} className="rounded-full px-3 py-2 text-sm font-semibold text-muted transition hover:bg-cream hover:text-brand-deep">{label}</Link>)}
            </nav>
            <form action={adminLogoutAction}>
              <button type="submit" className="min-h-10 rounded-full border border-line px-4 text-sm font-bold text-brand-deep hover:border-brand hover:text-brand">Déconnexion</button>
            </form>
          </div>
        </div>
      </header>}
      {children}
    </div>
  );
}
