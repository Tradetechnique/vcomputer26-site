/**
 * Portfolio : liste des réalisations.
 *
 * Pour ajouter un projet, ajoute une entrée dans le tableau `projects`
 * (l'ordre n'a pas d'importance : le tri du plus récent au plus ancien
 * est fait automatiquement à partir de `startDate`).
 *
 * - `image` : chemin d'un screenshot placé dans /public/portfolio
 *   (ex. "/portfolio/mon-projet.png"). Laisser `null` tant qu'il n'y a
 *   pas de visuel : un visuel de remplacement est généré automatiquement.
 * - `startDate` : mois de démarrage du projet, au format "YYYY-MM".
 */

export interface Project {
  /** Identifiant unique (slug), utilisé comme clé React. */
  slug: string;
  title: string;
  description: string;
  technologies: string[];
  /** Chemin dans /public (ex. "/portfolio/xxx.png") ou null. */
  image: string | null;
  /** Mois de commencement du projet, format "YYYY-MM". */
  startDate: string;
  /** Lien vers le projet en ligne (optionnel). */
  url?: string;
}

export const PROJECTS_PER_PAGE = 5;

const projects: Project[] = [
  {
    slug: "site-vcomputer26",
    title: "Site vitrine vcomputer26",
    description:
      "Conception et développement du site que vous êtes en train de visiter : identité visuelle, contenu SEO, formulaire de contact et déploiement continu sur Vercel.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel"],
    image: null,
    startDate: "2026-07",
    url: "https://www.vcomputer26.com",
  },
  {
    slug: "victor-gourmet",
    title: "Victor Gourmet — e-commerce",
    description:
      "Boutique en ligne d'épicerie fine : charte graphique, fiches produit, tunnel de commande et référencement naturel.",
    technologies: ["E-commerce", "SEO", "Design"],
    image: null,
    startDate: "2026-05",
  },
  {
    slug: "exemple-odoo",
    title: "Déploiement Odoo (exemple à remplacer)",
    description:
      "Installation et configuration d'Odoo pour une PME : CRM, facturation, inventaire et automatisation des flux. Remplace cette entrée par un vrai projet dans src/lib/projects.ts.",
    technologies: ["Odoo", "Python", "PostgreSQL"],
    image: null,
    startDate: "2026-03",
  },
  {
    slug: "exemple-gohighlevel",
    title: "Pipeline GoHighLevel (exemple à remplacer)",
    description:
      "Mise en place d'un CRM GoHighLevel avec séquences de prospection automatisées, tracking des leads et tableaux de bord.",
    technologies: ["GoHighLevel", "Automatisation", "CRM"],
    image: null,
    startDate: "2026-01",
  },
  {
    slug: "exemple-prestashop",
    title: "Boutique PrestaShop (exemple à remplacer)",
    description:
      "Création d'une boutique PrestaShop complète : thème sur mesure, modules de paiement, synchronisation du catalogue.",
    technologies: ["PrestaShop", "PHP", "MySQL"],
    image: null,
    startDate: "2025-11",
  },
  {
    slug: "exemple-amazon-vendor",
    title: "Compte Amazon Vendor (exemple à remplacer)",
    description:
      "Structuration d'un compte Amazon Vendor : fiches produit A+, gestion des commandes et optimisation des ventes.",
    technologies: ["Amazon Vendor", "Marketplaces"],
    image: null,
    startDate: "2025-09",
  },
];

/** Projets triés du plus récent au plus ancien. */
export function getSortedProjects(): Project[] {
  return [...projects].sort((a, b) => b.startDate.localeCompare(a.startDate));
}

export function getTotalPages(): number {
  return Math.max(1, Math.ceil(projects.length / PROJECTS_PER_PAGE));
}

/** Retourne les projets de la page demandée (1-indexée). */
export function getProjectsPage(page: number): Project[] {
  const sorted = getSortedProjects();
  const start = (page - 1) * PROJECTS_PER_PAGE;
  return sorted.slice(start, start + PROJECTS_PER_PAGE);
}

/** "2026-07" → "juillet 2026" (sans dépendre du fuseau horaire). */
export function formatStartDate(startDate: string): string {
  const [year, month] = startDate.split("-").map(Number);
  const label = new Intl.DateTimeFormat("fr-FR", {
    month: "long",
    year: "numeric",
  }).format(new Date(year, month - 1, 1));
  return label;
}
