import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { TicketForm } from "@/app/assistance/ticket-form";

export const dynamic = "force-dynamic";

export default function AssistancePage() {
  return (
    <>
      <SiteHeader />
      <main className="depth-page min-h-[70vh] bg-cream px-5 py-10 sm:px-8 sm:py-14">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[.8fr_1.2fr] lg:items-start lg:gap-16">
          <section className="lg:sticky lg:top-36">
            <Link href="/#assistance" className="text-sm font-semibold text-brand hover:text-brand-deep">← Retour au site</Link>
            <p className="mt-7 text-xs font-black uppercase tracking-[.2em] text-brand">Service informatique</p>
            <h1 className="mt-3 text-4xl font-black tracking-[-.05em] text-brand-deep sm:text-5xl">Un souci ? On vous accompagne.</h1>
            <p className="mt-4 text-base leading-7 text-muted">Un problème avec votre PC, votre réseau ou un logiciel ? Décrivez-le ici et un technicien vous rappelle sur WhatsApp.</p>
            <div className="mt-7 rounded-panel bg-brand-deep p-6 text-cream shadow-soft">
              <p className="text-sm font-bold">Vous préférez appeler directement ?</p>
              <a href="tel:+22997947067" className="mt-3 inline-flex min-h-11 items-center rounded-full bg-accent px-5 text-sm font-bold text-brand-deep">+229 97 94 70 67</a>
              <p className="mt-4 text-xs leading-5 text-cream/65">Les demandes sont enregistrées afin que l’équipe puisse suivre leur traitement.</p>
            </div>
          </section>
          <TicketForm />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
