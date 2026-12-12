import { requireAdmin } from "@/lib/auth";
import { hasMomoQr } from "@/lib/settings";
import { removeMomoQrAction } from "@/app/admin/parametres/actions";
import CredentialsForm from "@/app/admin/parametres/credentials-form";
import QrForm from "@/app/admin/parametres/qr-form";

export default async function ParametresPage() {
  const admin = await requireAdmin();
  const qrReady = await hasMomoQr();

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <h1 className="text-2xl font-black">Paramètres</h1>

      <section className="mt-8 rounded-panel border border-line/70 bg-surface p-5 shadow-soft sm:p-7">
        <h2 className="text-xl font-black">Identifiants de connexion</h2>
        <p className="mt-1 text-sm text-muted">
          Changez l’e-mail et le mot de passe de l’espace administrateur.
        </p>
        <CredentialsForm email={admin?.email ?? ""} />
      </section>

      <section className="mt-8 rounded-panel border border-line/70 bg-surface p-5 shadow-soft sm:p-7">
        <h2 className="text-xl font-black">Code QR MoMo (paiement)</h2>
        <p className="mt-1 text-sm text-muted">
          Ce QR s’affiche sur la page de confirmation après chaque commande —
          le client le scanne pour payer.
        </p>
        {qrReady && (
          <div className="mt-4 flex items-start gap-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/momo-qr" alt="QR MoMo actuel" className="w-36 rounded-xl border border-line" />
            <form action={removeMomoQrAction}>
              <button type="submit" className="rounded-full border border-line px-4 py-2 text-sm font-bold hover:border-red-400">
                Retirer le QR
              </button>
            </form>
          </div>
        )}
        <QrForm />
      </section>
    </div>
  );
}
