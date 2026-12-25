/*
 * CONTRAT DE DIRECTION — refonte « conseil & intégration IA »
 *
 * THESIS: Le site est un planning mural à fiches T. Les problèmes du client
 *   y sont des fiches qu'on tire, pas des offres qu'on feuillette. Il refuse
 *   le héros centré suivi d'une grille d'icônes de l'agence digitale.
 * OWN-WORLD: Tôle gris clair #D9DDE0, encre #15171C, quatre papiers de fiche
 *   (jaune #FFD426, bleu #58B4F0, rose #FF8FB3, vert #5CCB86) qui codent les
 *   quatre formats, rouge cavalier #D9321A réservé à l'action. Archivo
 *   condensé pour l'imprimé, Kalam au stylo bleu pour le manuscrit. Fiches en
 *   T dans des fentes, étiquettes de rail, tampon.
 * STORY: Le visiteur reconnaît son problème écrit à la main, comprend qu'un
 *   ingénieur métier l'accompagne par étapes, puis demande un diagnostic.
 * FIRST VIEWPORT: Titre condensé géant sur trois rails, chapô et bouton rouge
 *   dans le quatrième. Dessous, le planning : quatre colonnes d'étapes,
 *   fiches de couleur, une fiche tirée.
 * FORM: Planning mural à fiches T, n° 4 de la liste ordonnée, clé 2c135949.
 * FINISH: unreviewed and undocumented is unfinished; this build ends with the
 *   finish review, the verdict, DESIGN.md, and every shipping raster carrying
 *   its provenance
 */
import type { Metadata, Viewport } from "next";
import { Archivo, Kalam } from "next/font/google";
import "./globals.css";

import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Toaster } from "@/components/ui/sonner";
import { getDomainNav } from "@/lib/domains";
import { siteDescription, siteTitle, siteUrl } from "@/lib/seo";

// L'imprimé : une seule famille, dont on règle la largeur (axe wdth)
// pour passer du titre condensé au texte courant.
const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

// Le manuscrit : ce que le client écrit sur sa fiche.
const kalam = Kalam({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-main",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: "%s · vcomputer26",
  },
  description: siteDescription,
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: siteUrl,
    title: siteTitle,
    description: siteDescription,
    siteName: "vcomputer26",
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#DADEE2", // la tôle (--tole)
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body className={`${archivo.variable} ${kalam.variable}`}>
        <a
          href="#contenu"
          className="t-bouton sr-only z-[60] rounded-md bg-encre px-4 py-3 text-fiche-blanc focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Aller au contenu
        </a>
        <Header domaines={getDomainNav()} />
        <main id="contenu" className="min-h-[70vh]">
          {children}
        </main>
        <Footer />
        <Toaster position="top-center" />
      </body>
    </html>
  );
}
