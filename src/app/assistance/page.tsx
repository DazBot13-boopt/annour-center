import Link from "next/link";
import { TicketForm } from "./ticket-form";

export default function AssistancePage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <Link href="/" className="text-sm text-brand underline">
        ← Retour au site
      </Link>
      <h1 className="mt-4 text-3xl font-extrabold text-brand-deep">
        Assistance informatique
      </h1>
      <p className="mt-2 text-foreground/70">
        Un problème avec votre PC, votre réseau ou un logiciel ? Décrivez-le
        ici, joignez une capture d&apos;écran si possible — un technicien vous
        rappelle directement sur WhatsApp.
      </p>
      <div className="mt-6">
        <TicketForm />
      </div>
    </div>
  );
}
