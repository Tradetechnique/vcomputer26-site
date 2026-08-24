import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Toaster } from "@/components/ui/sonner";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.vcomputer26.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "vcomputer26 — Vos solutions digitales sur mesure",
    template: "%s · vcomputer26",
  },
  description:
    "vcomputer26 accompagne entreprises et indépendants : sites web, e-commerce, Odoo, Amazon Vendor, CRM sur mesure, GoHighLevel, IA et automatisation.",
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: siteUrl,
    title: "vcomputer26 — Vos solutions digitales sur mesure",
    description:
      "De la stratégie marketing au développement, en passant par l'IA et l'automatisation : on construit, on déploie, on optimise.",
    siteName: "vcomputer26",
  },
  twitter: {
    card: "summary_large_image",
    title: "vcomputer26 — Vos solutions digitales sur mesure",
    description:
      "De la stratégie marketing au développement, en passant par l'IA et l'automatisation : on construit, on déploie, on optimise.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className="dark">
      <body className={`${inter.variable} ${spaceGrotesk.variable}`}>
        <Header />
        <main className="min-h-screen pt-20">{children}</main>
        <Footer />
        <Toaster position="top-center" richColors />
      </body>
    </html>
  );
}
