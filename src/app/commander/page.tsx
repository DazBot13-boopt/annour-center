import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { OrderForm } from "./order-form";

export const dynamic = "force-dynamic";

export default async function CommanderPage() {
  const products = await prisma.product.findMany({
    where: { active: true, category: { in: ["YAOURT", "JUS"] } },
    orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
    select: { id: true, name: true, price: true, unit: true, category: true },
  });

  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <Link href="/" className="text-sm text-brand underline">
        ← Retour au site
      </Link>
      <h1 className="mt-4 text-3xl font-extrabold text-brand-deep">
        Passer commande
      </h1>
      <p className="mt-2 text-foreground/70">
        Choisissez vos produits, laissez vos coordonnées — l&apos;équipe vous
        confirme sur WhatsApp.
      </p>
      <div className="mt-6">
        <OrderForm products={products} />
      </div>
    </div>
  );
}
