import type { Metadata } from "next";

import { getSortedArticles } from "@/lib/articles";
import { ArticleCard } from "@/components/article-card";
import { FloatingOrbs } from "@/components/floating-orbs";

export const metadata: Metadata = {
  title: "Tous nos services",
  description:
    "L'ensemble des services proposés par vcomputer26 : marketing, développement, e-commerce, CRM, IA, automatisation.",
};

export default function ArticlesIndexPage() {
  const articles = getSortedArticles();

  return (
    <section className="relative overflow-hidden">
      <FloatingOrbs />
      <div className="container relative mx-auto px-6 py-20 sm:py-28">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h1 className="font-display text-3xl font-bold tracking-tight sm:text-5xl">
            Tous nos <span className="gradient-text">services</span>
          </h1>
          <p className="mt-4 text-muted-foreground">
            Explorez en détail chaque domaine d&apos;expertise. Vous y trouverez notre approche, nos livrables et notre méthodologie.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <ArticleCard
              key={article.url}
              title={article.title}
              description={article.description}
              url={article.url}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
