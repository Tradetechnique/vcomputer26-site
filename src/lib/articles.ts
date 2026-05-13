import { allArticles, type Article } from "contentlayer/generated";

export function getSortedArticles(): Article[] {
  return [...allArticles].sort((a, b) => (a.order ?? 999) - (b.order ?? 999));
}

export function getArticleBySlug(slug: string): Article | undefined {
  return allArticles.find((a) => a.slug === slug);
}
