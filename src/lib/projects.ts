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
 * - `startDate` : date de démarrage du projet, format "YYYY-MM-DD"
 *   (le jour sert uniquement au tri ; seul le mois et l'année sont
 *   affichés). "YYYY-MM" est aussi accepté.
 */

export interface Project {
  /** Identifiant unique (slug), utilisé comme clé React. */
  slug: string;
  title: string;
  description: string;
  technologies: string[];
  /** Chemin dans /public (ex. "/portfolio/xxx.png") ou null. */
  image: string | null;
  /** Date de commencement du projet, format "YYYY-MM-DD" ou "YYYY-MM". */
  startDate: string;
  /**
   * "cover" (défaut) : l'image remplit le cadre, quitte à être rognée.
   * "contain" : l'image est affichée en entier (logos, bannières larges) ;
   * précise alors `imageBg` pour la couleur de fond derrière l'image.
   */
  imageFit?: "cover" | "contain";
  /** Couleur de fond derrière une image en "contain" (classe ou hex CSS). */
  imageBg?: string;
  /** Lien vers le projet en ligne (optionnel). */
  url?: string;
}

export const PROJECTS_PER_PAGE = 5;

const projects: Project[] = [
  {
    slug: "catering-israel",
    title: "Votre traiteur à domicile",
    description:
      "Marketplace multi-traiteurs de plats préparés pour Shabbat à Raanana (Israël) : boutiques indépendantes, commandes en ligne et interface trilingue hébreu / français / anglais avec affichage de droite à gauche.",
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "next-intl", "Turborepo"],
    image: null,
    startDate: "2026-08-09",
  },
  {
    slug: "bazman-shabbat-watch",
    title: "Bazman — Shabbat Watch",
    description:
      "Cadran de montre Wear OS et application compagnon Android : heure et date hébraïque, zmanim en temps réel, parasha de la semaine, alertes Shabbat et fêtes directement au poignet.",
    technologies: ["Kotlin", "Wear OS", "Android"],
    image: "/portfolio/bazman.png",
    imageFit: "contain",
    imageBg: "#0a2a5a",
    startDate: "2026-08-03",
  },
  {
    slug: "private-honors-mobile",
    title: "Private Honors — application mobile",
    description:
      "Application mobile iOS et Android de la plateforme Private Honors : recherche et réservation d'hôtels aux tarifs membres, gestion du compte et des réservations depuis le téléphone.",
    technologies: ["React Native", "Expo", "TypeScript"],
    image: "/portfolio/private-honors-mobile.png",
    startDate: "2026-08-01",
  },
  {
    slug: "mydeskiso-mobile",
    title: "MyDeskiso — application mobile",
    description:
      "Déclinaison mobile de la plateforme MyDeskiso, embarquée en application native iOS et Android : pipeline de dossiers, notifications et travail en mobilité pour les courtiers.",
    technologies: ["Capacitor", "iOS", "Android", "TypeScript"],
    image: "/portfolio/mydeskiso-mobile.png",
    startDate: "2026-07-29",
  },
  {
    slug: "odoo-commercial",
    title: "Odoo Commercial",
    description:
      "Application interne de suivi des commissions commerciales adossée à Odoo : attribution des clients aux commerciaux, règles de taux et calcul automatique des commissions à partir des factures et paiements Odoo.",
    technologies: ["Next.js", "Drizzle ORM", "PostgreSQL", "Odoo"],
    image: null,
    startDate: "2026-07-27",
  },
  {
    slug: "victor-gourmet",
    title: "Victor Gourmet — e-commerce",
    description:
      "Boutique en ligne d'épicerie fine (boutargue, mojama, anchois) : charte graphique, fiches produit, tunnel de commande et référencement naturel.",
    technologies: ["Next.js", "TypeScript", "Drizzle ORM", "Tailwind CSS"],
    image: "/portfolio/victor-gourmet.png",
    startDate: "2026-07-26",
    url: "https://victorgourmet.com",
  },
  {
    slug: "private-honors",
    title: "Private Honors — plateforme de réservation",
    description:
      "Plateforme de réservation d'hôtels à accès par abonnement : tarifs préférentiels réservés aux membres, catalogue mondial via l'API RateHawk, paiement en ligne, multilingue et multi-devises.",
    technologies: ["Next.js", "React", "Prisma", "Stripe", "RateHawk API"],
    image: "/portfolio/private-honors.png",
    startDate: "2026-07-09",
    url: "https://hotels.privatehonors.com",
  },
  {
    slug: "mydeskiso",
    title: "MyDeskiso — plateforme SaaS",
    description:
      "Plateforme SaaS multi-tenant pour le financement d'entreprises (MCA) : de l'intake CRM à la souscription, au placement chez les funders et à la syndication, avec permissions fines et piste d'audit complète.",
    technologies: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Vercel"],
    image: "/portfolio/mydeskiso.png",
    startDate: "2026-06-28",
    url: "https://www.mydeskiso.com",
  },
  {
    slug: "site-vcomputer26",
    title: "Site vitrine vcomputer26",
    description:
      "Conception et développement du site que vous êtes en train de visiter : identité visuelle, contenu SEO, formulaire de contact et déploiement continu sur Vercel.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel"],
    image: "/portfolio/vcomputer26.png",
    startDate: "2026-05-13",
    url: "https://www.vcomputer26.com",
  },
  {
    // ⚠️ startDate estimée — remplace-la par le vrai mois de démarrage.
    slug: "sfte-odoo",
    title: "Installation & configuration Odoo — SFTE",
    description:
      "Installation et configuration complète d'Odoo pour SFTE France, distributeur de matériel thermique et énergétique : ventes, achats, gestion de stock et facturation, adaptés aux flux de l'entreprise.",
    technologies: ["Odoo", "ERP", "CRM"],
    image: "/portfolio/sfte.png",
    startDate: "2026-04",
    url: "https://sftefrance.fr",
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

/** "2026-07-26" ou "2026-07" → "juillet 2026" (sans dépendre du fuseau horaire). */
export function formatStartDate(startDate: string): string {
  const [year, month] = startDate.split("-").map(Number);
  const label = new Intl.DateTimeFormat("fr-FR", {
    month: "long",
    year: "numeric",
  }).format(new Date(year, month - 1, 1));
  return label;
}
