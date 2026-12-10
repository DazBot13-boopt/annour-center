import Link from "next/link";
import { adminLogoutAction } from "./login/actions";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-brand/10 bg-brand-deep text-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
          <p className="font-bold">AN-NOUR · Administration</p>
          <nav className="flex items-center gap-4 text-sm">
            <Link href="/admin" className="text-white/85 hover:text-white">
              Commandes
            </Link>
            <Link href="/admin/produits" className="text-white/85 hover:text-white">
              Produits
            </Link>
            <Link href="/admin/tickets" className="text-white/85 hover:text-white">
              Tickets
            </Link>
            <Link href="/" className="text-white/85 hover:text-white">
              Voir le site
            </Link>
            <form action={adminLogoutAction}>
              <button type="submit" className="rounded-full border border-white/30 px-3 py-1 text-xs hover:bg-white/10">
                Déconnexion
              </button>
            </form>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-4 py-8">{children}</main>
    </div>
  );
}
