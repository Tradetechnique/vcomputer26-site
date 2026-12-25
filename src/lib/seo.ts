/**
 * Helpers SEO : JSON-LD structuré (Schema.org).
 * Tout est typé pour éviter les fautes et passer Rich Results Test.
 */

// URL canonique unique du site. Doit correspondre au domaine principal
// configuré dans Vercel (www) — sinon canonicals et sitemap redirigent.
// Volontairement en dur : la variable NEXT_PUBLIC_SITE_URL n'est plus lue.
export const siteUrl = "https://www.vcomputer26.com";

export const siteName = "vcomputer26";
export const siteTagline = "Your Vision, Our Innovation";
export const siteTitle =
  "vcomputer26 — Conseil et intégration IA pour votre entreprise";
export const siteDescription =
  "vcomputer26 met l’IA au travail dans votre entreprise : diagnostic, ingénieur déployé dans votre équipe, pilotage de projet et formation. E-commerce, marketplaces, Amazon, publicité, CRM, Odoo.";

/**
 * Organisation (à mettre sur l'accueil).
 * Débloque les rich snippets : nom, logo, URL, sameAs des réseaux sociaux.
 */
export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteUrl}/#organization`,
    name: siteName,
    alternateName: "Vcomputer26",
    url: siteUrl,
    logo: {
      "@type": "ImageObject",
      url: `${siteUrl}/logo.svg`,
      width: 300,
      height: 300,
    },
    description: siteDescription,
    slogan: siteTagline,
    knowsAbout: [
      "Intégration de l’intelligence artificielle en entreprise",
      "Automatisation des processus métier",
      "E-commerce et marketplaces",
      "Amazon Vendor Central",
      "Publicité en ligne",
      "CRM et ERP Odoo",
    ],
    // Ajoute ici tes réseaux sociaux pour renforcer la knowledge graph Google :
    // sameAs: [
    //   "https://www.linkedin.com/company/vcomputer26",
    //   "https://x.com/vcomputer26",
    // ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      availableLanguage: ["fr", "en"],
      url: `${siteUrl}/#contact`,
    },
  };
}

/**
 * Site (formulaire de recherche éventuel, identité du site).
 */
export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    url: siteUrl,
    name: siteName,
    description: siteDescription,
    inLanguage: "fr-FR",
    publisher: { "@id": `${siteUrl}/#organization` },
  };
}

/**
 * Service (à mettre sur chaque page d'expertise et sur les formats
 * d'accompagnement). Indique à Google qu'on offre ce service spécifique.
 */
export function serviceSchema(args: {
  name: string;
  description: string;
  url: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: args.name,
    description: args.description,
    url: `${siteUrl}${args.url}`,
    provider: { "@id": `${siteUrl}/#organization` },
    areaServed: { "@type": "Country", name: "France" },
  };
}

/**
 * Fil d'Ariane structuré (s'affiche dans les résultats Google).
 */
export function breadcrumbSchema(
  items: Array<{ name: string; url: string }>,
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${siteUrl}${item.url}`,
    })),
  };
}
