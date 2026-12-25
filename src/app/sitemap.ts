import type { MetadataRoute } from "next";
import { getSortedArticles } from "@/lib/articles";
import { siteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const articles = getSortedArticles();
  const now = new Date();

  return [
    { url: `${siteUrl}/`, lastModified: now, priority: 1 },
    { url: `${siteUrl}/accompagnement`, lastModified: now, priority: 0.9 },
    { url: `${siteUrl}/articles`, lastModified: now, priority: 0.8 },
    { url: `${siteUrl}/portfolio`, lastModified: now, priority: 0.8 },
    ...articles.map((a) => ({
      url: `${siteUrl}${a.url}`,
      lastModified: now,
      priority: 0.7,
    })),
    { url: `${siteUrl}/mentions-legales`, lastModified: now, priority: 0.3 },
  ];
}
