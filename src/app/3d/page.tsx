import Link from "next/link";
import type { Metadata } from "next";
import HomePage from "../page";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "AN-NOUR CENTER — Relief 3D léger",
  description:
    "La direction 3D CSS légère approuvée pour l’accueil AN-NOUR CENTER, sans modèle WebGL.",
};

export default function Home3DPreview() {
  return (
    <div className="depth-page min-h-screen">
      <aside className="relative z-40 flex flex-col gap-2 bg-brand-deep px-5 py-3 text-cream sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
        <div>
          <p className="text-[10px] font-black uppercase tracking-[.2em] text-accent">Direction retenue · relief 3D léger</p>
          <p className="mt-1 text-xs text-cream/75">Ce même rendu est désormais la page d’accueil principale.</p>
        </div>
        <Link href="/" className="inline-flex min-h-10 w-fit items-center gap-2 rounded-full border border-white/30 px-4 text-xs font-bold text-white transition hover:bg-white/10 focus-visible:outline-offset-2">
          ← Aller à l’accueil
        </Link>
      </aside>
      <HomePage />
    </div>
  );
}
