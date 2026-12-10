import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-brand/10 bg-cream/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand text-lg font-bold text-white shadow-sm">
            N
          </span>
          <span className="leading-tight">
            <span className="block text-sm font-bold tracking-wide text-brand-deep">
              AN-NOUR CENTER
            </span>
            <span className="block text-[11px] text-foreground/60">
              Yaourts · Jus naturels · Informatique
            </span>
          </span>
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
          <a href="/#yaourts" className="text-foreground/75 hover:text-brand">
            Yaourts
          </a>
          <a href="/#jus" className="text-foreground/75 hover:text-brand">
            Jus naturels
          </a>
          <a href="/#informatique" className="text-foreground/75 hover:text-brand">
            Informatique
          </a>
          <Link href="/assistance" className="text-foreground/75 hover:text-brand">
            Assistance
          </Link>
          <a href="/#contact" className="text-foreground/75 hover:text-brand">
            Contact
          </a>
        </nav>
        <Link
          href="/commander"
          className="rounded-full bg-brand px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-deep"
        >
          Commander
        </Link>
      </div>
    </header>
  );
}
