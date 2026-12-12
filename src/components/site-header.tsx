import Link from "next/link";

const links = [
  { href: "/#produits", label: "Nos produits" },
  { href: "/#informatique", label: "Informatique" },
  { href: "/assistance", label: "Assistance" },
  { href: "/#contact", label: "Nous trouver" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-line/70 bg-cream/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8 lg:px-12">
        <Link href="/" className="group flex min-w-0 items-center gap-3" aria-label="AN-NOUR CENTER, accueil">
          <span className="min-w-0 leading-tight">
            <span className="block whitespace-nowrap text-[11px] font-black tracking-[.06em] text-brand-deep sm:text-sm sm:tracking-[.14em]">AN-NOUR CENTER</span>
            <span className="mt-1 hidden text-[10px] font-semibold tracking-[.11em] text-muted sm:block">LE FRAIS DU JOUR · GODOMEY</span>
          </span>
        </Link>

        <nav aria-label="Navigation principale" className="hidden items-center gap-7 lg:flex">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="text-[13px] font-semibold text-foreground/75 transition-colors hover:text-brand">
              {link.label}
            </Link>
          ))}
        </nav>

        <Link href="/commander" className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-brand px-4 text-xs font-bold text-white shadow-soft transition hover:bg-brand-deep sm:px-5 sm:text-sm">
          Commander <span aria-hidden="true">↗</span>
        </Link>
      </div>
      <nav aria-label="Navigation rapide" className="flex gap-5 overflow-x-auto border-t border-line/50 px-5 py-2.5 text-xs font-semibold text-muted sm:px-8 lg:hidden">
        {links.map((link) => <Link key={link.href} href={link.href} className="shrink-0 py-1 hover:text-brand">{link.label}</Link>)}
      </nav>
    </header>
  );
}
