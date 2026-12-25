import type { Article } from "contentlayer/generated";

import { getSortedArticles } from "@/lib/articles";

/**
 * Les quatre métiers qui rangent les expertises du site.
 * Chaque page d'expertise (src/content/articles/*.mdx) déclare son métier
 * dans le champ `domain` de son en-tête.
 */
export type DomainKey = "vendre" | "clients" | "piloter" | "ia";

export interface Domain {
  key: DomainKey;
  label: string;
  /** Ce que le client cherche à faire, dit avec ses mots. */
  resume: string;
}

export const DOMAINS: Domain[] = [
  {
    key: "vendre",
    label: "Vendre en ligne",
    resume: "Boutique, marketplaces, Amazon : vendre plus sans multiplier les ressaisies.",
  },
  {
    key: "clients",
    label: "Trouver des clients",
    resume: "Publicité et prospection : savoir ce que chaque euro rapporte.",
  },
  {
    key: "piloter",
    label: "Piloter l’activité",
    resume: "ERP et outils métier : tout suivre au même endroit.",
  },
  {
    key: "ia",
    label: "IA & automatisation",
    resume: "Agents et automatisations branchés sur vos données.",
  },
];

export function getDomain(key: string): Domain | undefined {
  return DOMAINS.find((d) => d.key === key);
}

export interface DomainGroup extends Domain {
  articles: Article[];
}

/** Les expertises regroupées par métier, dans l'ordre des rails. */
export function getDomainGroups(): DomainGroup[] {
  const articles = getSortedArticles();
  return DOMAINS.map((domain) => ({
    ...domain,
    articles: articles.filter((a) => a.domain === domain.key),
  }));
}

/** Version allégée, sérialisable, pour les composants client (menu). */
export interface DomainNavGroup {
  key: DomainKey;
  label: string;
  links: Array<{ title: string; url: string }>;
}

export function getDomainNav(): DomainNavGroup[] {
  return getDomainGroups().map((group) => ({
    key: group.key,
    label: group.label,
    links: group.articles.map((a) => ({ title: a.navTitle, url: a.url })),
  }));
}
