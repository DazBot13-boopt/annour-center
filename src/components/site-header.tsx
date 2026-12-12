import Link from "next/link";

const links = [
  { href: "/#produits", label: "Le comptoir" },
  { href: "/#informatique", label: "Informatique" },
  { href: "/assistance", label: "Assistance" },
  { href: "/#contact", label: "Nous trouver" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-cream/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-4 sm:px-8 lg:px-12">
        <Link href="/" aria-label="AN-NOUR CENTER, accueil" className="min-w-0">
          <span className="block whitespace-nowrap font-serif text-[17px] font-semibold tracking-[.1em] text-brand-deep sm:text-xl">
            AN-NOUR CENTER
          </span>
          <span className="mt-0.5 hidden text-[10px] font-semibold uppercase tracking-[.26em] text-muted sm:block">
            Le frais du jour · Godomey
          </span>
        </Link>

        <nav aria-label="Navigation principale" className="hidden items-center gap-9 lg:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[11px] font-bold uppercase tracking-[.2em] text-foreground/70 transition-colors hover:text-accent"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/commander"
          className="group inline-flex shrink-0 items-center gap-2 border-b border-brand/40 pb-0.5 font-serif text-base italic text-brand-deep transition-colors hover:border-accent hover:text-accent"
        >
          Commander <span aria-hidden="true" className="not-italic transition-transform group-hover:translate-x-0.5">→</span>
        </Link>
      </div>

      <nav
        aria-label="Navigation rapide"
        className="flex gap-6 overflow-x-auto border-t border-line/70 px-5 py-2.5 text-[10px] font-bold uppercase tracking-[.2em] text-muted sm:px-8 lg:hidden"
      >
        {links.map((link) => (
          <Link key={link.href} href={link.href} className="shrink-0 py-1 hover:text-accent">
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
