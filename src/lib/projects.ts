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

export type ProjectCategory = "web" | "ecommerce" | "mobile" | "odoo";

/** Catégories affichées en badge et utilisées comme filtres. */
export const CATEGORIES: Record<
  ProjectCategory,
  { label: string; badgeClass: string }
> = {
  web: {
    label: "Site & plateforme web",
    badgeClass: "border-sky-500/25 bg-sky-500/15 text-sky-300",
  },
  ecommerce: {
    label: "E-commerce",
    badgeClass: "border-amber-500/25 bg-amber-500/15 text-amber-300",
  },
  mobile: {
    label: "Application mobile",
    badgeClass: "border-violet-500/25 bg-violet-500/15 text-violet-300",
  },
  odoo: {
    label: "Odoo & CRM",
    badgeClass: "border-fuchsia-500/25 bg-fuchsia-500/15 text-fuchsia-300",
  },
};

interface ServiceLink {
  title: string;
  url: string;
}

/** Pages services du site, pour relier chaque projet au service associé. */
const services = {
  siteWeb: {
    title: "Développement site web pro",
    url: "/articles/developpement-site-web-pro",
  },
  odoo: {
    title: "Odoo installation & configuration",
    url: "/articles/odoo-installation-configuration",
  },
  surMesure: {
    title: "Software / CRM sur mesure",
    url: "/articles/software-crm-sur-mesure",
  },
  marketplaces: {
    title: "Marketplaces e-commerce",
    url: "/articles/marketplaces-ecommerce",
  },
} satisfies Record<string, ServiceLink>;

export interface Project {
  /** Identifiant unique (slug), utilisé comme clé React. */
  slug: string;
  title: string;
  description: string;
  category: ProjectCategory;
  technologies: string[];
  /** Page service du site correspondant à ce type de projet. */
  service?: ServiceLink;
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
  /** "phone" : affiche le screenshot dans un cadre de téléphone. */
  frame?: "phone";
  /** Projet en cours : affiche un visuel « Projet en cours » (image ignorée). */
  wip?: boolean;
  /** Lien vers le projet en ligne (optionnel). */
  url?: string;
}

export const PROJECTS_PER_PAGE = 5;

const projects: Project[] = [
  {
    slug: "catering-israel",
    title: "Votre traiteur à domicile",
    description:
      "Commander ses repas chez un traiteur sans téléphone ni allers-retours : une marketplace où chaque traiteur gère sa propre boutique en ligne, et où les clients composent leur commande en quelques clics dans une interface multilingue.",
    category: "ecommerce",
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "next-intl", "Turborepo"],
    service: services.marketplaces,
    image: null,
    wip: true,
    startDate: "2026-08-09",
  },
  {
    slug: "bazman-shabbat-watch",
    title: "Bazman — Shabbat Watch",
    description:
      "Consulter les horaires halakhiques sans sortir son téléphone : un cadran de montre Wear OS qui affiche zmanim en temps réel, date hébraïque, parasha de la semaine et alertes Shabbat et fêtes directement au poignet, avec son application compagnon Android.",
    category: "mobile",
    technologies: ["Kotlin", "Wear OS", "Android"],
    service: services.surMesure,
    image: "/portfolio/bazman.png",
    imageFit: "contain",
    imageBg: "#0a2a5a",
    startDate: "2026-08-03",
  },
  {
    slug: "private-honors-mobile",
    title: "Private Honors — application mobile",
    description:
      "Mettre les avantages membres dans la poche : recherche d'hôtels, réservation aux tarifs négociés et suivi des séjours depuis une application iOS et Android, sans repasser par l'ordinateur.",
    category: "mobile",
    technologies: ["React Native", "Expo", "TypeScript"],
    service: services.surMesure,
    image: "/portfolio/private-honors-mobile.png",
    frame: "phone",
    startDate: "2026-08-01",
  },
  {
    slug: "mydeskiso-mobile",
    title: "MyDeskiso — application mobile",
    description:
      "Les courtiers travaillent rarement derrière un bureau : l'application native met le pipeline de dossiers et les notifications dans leur poche, pour faire avancer chaque deal où qu'ils soient.",
    category: "mobile",
    technologies: ["Capacitor", "iOS", "Android", "TypeScript"],
    service: services.surMesure,
    image: "/portfolio/mydeskiso-mobile.png",
    frame: "phone",
    startDate: "2026-07-29",
  },
  {
    slug: "odoo-commercial",
    title: "Odoo Commercial",
    description:
      "Fini le calcul des commissions à la main : l'application attribue chaque client à son commercial, applique les règles de taux et calcule automatiquement les commissions à partir des factures et paiements Odoo — zéro ressaisie, zéro contestation.",
    category: "odoo",
    technologies: ["Next.js", "Drizzle ORM", "PostgreSQL", "Odoo"],
    service: services.surMesure,
    image: "/portfolio/odoo-commercial.png",
    startDate: "2026-07-27",
  },
  {
    slug: "victor-gourmet",
    title: "Victor Gourmet — e-commerce",
    description:
      "Donner à une épicerie fine (boutargue, mojama, anchois) une vitrine à la hauteur de ses produits : image de marque soignée, fiches produit qui donnent envie, commande simple et référencement naturel pour être trouvé sur Google.",
    category: "ecommerce",
    technologies: ["Next.js", "TypeScript", "Drizzle ORM", "Tailwind CSS"],
    service: services.siteWeb,
    image: "/portfolio/victor-gourmet.png",
    startDate: "2026-07-26",
    url: "https://victorgourmet.com",
  },
  {
    slug: "private-honors",
    title: "Private Honors — plateforme de réservation",
    description:
      "Faire profiter les membres de tarifs hôteliers normalement réservés aux professionnels : une plateforme à abonnement avec catalogue mondial d'hôtels via l'API RateHawk, réservation et paiement en ligne, en plusieurs langues et devises.",
    category: "web",
    technologies: ["Next.js", "React", "Prisma", "Stripe", "RateHawk API"],
    service: services.siteWeb,
    image: "/portfolio/private-honors.png",
    startDate: "2026-07-09",
    url: "https://hotels.privatehonors.com",
  },
  {
    slug: "mydeskiso",
    title: "MyDeskiso — plateforme SaaS",
    description:
      "Remplacer le patchwork d'outils des courtiers en financement d'entreprises (MCA) par une seule plateforme : du premier contact CRM au dossier financé et syndiqué, chaque étape est tracée — les dossiers avancent plus vite, sans erreur de ressaisie.",
    category: "web",
    technologies: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Vercel"],
    service: services.surMesure,
    image: "/portfolio/mydeskiso.png",
    startDate: "2026-06-28",
    url: "https://www.mydeskiso.com",
  },
  {
    slug: "site-vcomputer26",
    title: "Site vitrine vcomputer26",
    description:
      "Notre propre vitrine, conçue avec les mêmes exigences que pour un client : identité visuelle, contenu optimisé pour Google, formulaire de contact et mise en ligne continue — c'est le site que vous êtes en train de visiter.",
    category: "web",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel"],
    service: services.siteWeb,
    image: "/portfolio/vcomputer26.png",
    startDate: "2026-05-13",
    url: "https://www.vcomputer26.com",
  },
  {
    // ⚠️ startDate estimée — remplace-la par le vrai mois de démarrage.
    slug: "sfte-odoo",
    title: "Installation & configuration Odoo — SFTE",
    description:
      "Piloter toute l'activité au même endroit : ventes, achats, gestion de stock et facturation de SFTE France (distributeur de matériel thermique et énergétique) réunis dans un Odoo configuré sur mesure pour ses flux.",
    category: "odoo",
    technologies: ["Odoo", "ERP", "CRM"],
    service: services.odoo,
    image: "/portfolio/sfte.png",
    startDate: "2026-04",
    url: "https://sftefrance.fr",
  },
];

/** Projets triés du plus récent au plus ancien, filtrés par catégorie. */
export function getSortedProjects(category?: ProjectCategory): Project[] {
  return projects
    .filter((p) => !category || p.category === category)
    .sort((a, b) => b.startDate.localeCompare(a.startDate));
}

export function getTotalPages(category?: ProjectCategory): number {
  return Math.max(
    1,
    Math.ceil(getSortedProjects(category).length / PROJECTS_PER_PAGE),
  );
}

/** Retourne les projets de la page demandée (1-indexée). */
export function getProjectsPage(
  page: number,
  category?: ProjectCategory,
): Project[] {
  const sorted = getSortedProjects(category);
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
