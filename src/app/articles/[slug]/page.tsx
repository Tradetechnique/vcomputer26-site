import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useMDXComponent } from "next-contentlayer2/hooks";

import { getArticleBySlug, getSortedArticles } from "@/lib/articles";
import { AnimatedSection } from "@/components/animated-section";
import { ArticleHero } from "@/components/article-hero";

interface PageParams {
  params: { slug: string };
}

export function generateStaticParams() {
  return getSortedArticles().map((a) => ({ slug: a.slug }));
}

export function generateMetadata({ params }: PageParams): Metadata {
  const article = getArticleBySlug(params.slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.description,
    openGraph: {
      title: article.title,
      description: article.description,
      type: "article",
    },
  };
}

export default function ArticlePage({ params }: PageParams) {
  const article = getArticleBySlug(params.slug);
  if (!article) notFound();
  const MDX = useMDXComponent(article.body.code);

  return (
    <AnimatedSection
      as="article"
      className="container mx-auto max-w-3xl px-6 py-20 sm:py-28"
    >
      <Link
        href="/articles"
        className="inline-flex items-center text-sm text-sky-400 hover:text-sky-300 transition-colors"
      >
        <ArrowLeft className="mr-1.5 h-4 w-4" />
        Retour aux services
      </Link>

      <div className="mt-8">
        <ArticleHero
          title={article.title}
          description={article.description}
          icon={article.icon}
        />
      </div>

      <div className="prose-article">
        <MDX />
      </div>

      <div className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        {article.cta && article.ctaUrl ? (
          <a
            href={article.ctaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-sky-500 to-violet-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-500/20 transition-transform hover:-translate-y-0.5"
          >
            {article.cta}
            <ArrowRight className="ml-2 h-4 w-4" />
          </a>
        ) : (
          <span />
        )}
        <Link
          href="/#contact"
          className="inline-flex items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-3 text-sm font-semibold backdrop-blur-sm transition-colors hover:bg-white/[0.06]"
        >
          Discutons de votre projet
          <ArrowRight className="ml-2 h-4 w-4" />
        </Link>
      </div>
    </AnimatedSection>
  );
}
