import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { getCurrentUser } from "@/lib/auth/session";
import { getDb } from "@/lib/db/store";

export const metadata: Metadata = {
  title: {
    default:
      "LYNX ACADEMY — Formations en Hygiène Industrielle, SST & Environnement | EHS LYNX AFRIK",
    template: "%s | LYNX ACADEMY — EHS LYNX AFRIK",
  },
  description:
    "Plateforme numérique professionnelle de formation et d'information en hygiène industrielle, hygiène du travail (modules OHTA), santé et sécurité au travail et environnement au Burkina Faso et en Afrique francophone.",
  icons: {
    icon: "/images/favicon-lynxacademy-grand.fw.png",
  },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getCurrentUser();
  const db = getDb();

  return (
    <html lang="fr">
      <body className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
        <Navbar user={user} />
        <main className="flex-1">{children}</main>
        <Footer settings={db.site_settings} />
      </body>
    </html>
  );
}
