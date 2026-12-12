import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { TicketForm } from "@/app/assistance/ticket-form";

export const dynamic = "force-dynamic";

export default function AssistancePage() {
  return (
    <>
      <SiteHeader />
      <main className="depth-page min-h-[70vh] bg-cream px-5 py-12 sm:px-8 sm:py-16">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[.85fr_1.15fr] lg:items-start lg:gap-20">
          <section className="lg:sticky lg:top-40">
            <Link href="/#assistance" className="font-serif italic text-brand transition-colors hover:text-accent">
              ← Retour au site
            </Link>
            <p className="mt-8 kicker text-accent-deep">Service informatique</p>
            <h1 className="mt-5 font-serif text-[clamp(2.6rem,6vw,4.5rem)] font-semibold leading-[1] text-brand-deep">
              Un souci ? On vous accompagne.
            </h1>
            <p className="mt-5 font-serif text-lg italic leading-7 text-muted">
              Un problème avec votre PC, votre réseau ou un logiciel ? Décrivez-le ici et un technicien
              vous rappelle sur WhatsApp.
            </p>
            <div className="mt-10 border-t border-line pt-8">
              <p className="text-xs font-bold uppercase tracking-[.2em] text-muted">Vous préférez appeler ?</p>
              <a href="tel:+22997947067" className="mt-3 block font-serif text-3xl font-semibold text-brand-deep transition-colors hover:text-accent">
                +229 97 94 70 67
              </a>
              <p className="mt-4 max-w-xs text-sm leading-5 text-muted">
                Les demandes sont enregistrées afin que l’équipe puisse suivre leur traitement.
              </p>
            </div>
          </section>
          <TicketForm />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
