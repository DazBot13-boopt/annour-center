import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "AN-NOUR CENTER — Le frais du jour à Godomey",
  description:
    "Yaourts artisanaux, jus naturels et services informatiques à Cotonou-Godomey. Commandez simplement auprès d’AN-NOUR CENTER.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="fr">
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
