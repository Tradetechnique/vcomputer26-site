import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getMDXComponent } from "next-contentlayer2/hooks";

import { getArticleBySlug, getSortedArticles } from "@/lib/articles";
import { breadcrumbSchema, serviceSchema } from "@/lib/seo";

import { AnimatedSection } from "@/components/animated-section";
import { ArticleHero } from "@/components/article-hero";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { RelatedServices } from "@/components/related-services";

interface PageParams {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getSortedArticles().map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: PageParams): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.description,
    alternates: { canonical: article.url },
    openGraph: {
      title: article.title,
      description: article.description,
      type: "article",
      url: article.url,
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.description,
    },
  };
}

export default async function ArticlePage({ params }: PageParams) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();
  const MDX = getMDXComponent(article.body.code);

  const breadcrumbs = [
    { name: "Services", url: "/articles" },
    { name: article.title, url: article.url },
  ];

  return (
    <>
      <JsonLd
        data={[
          serviceSchema({
            name: article.title,
            description: article.description,
            url: article.url,
          }),
          breadcrumbSchema([{ name: "Accueil", url: "/" }, ...breadcrumbs]),
        ]}
      />

      <AnimatedSection
        as="article"
        className="container mx-auto max-w-3xl px-6 py-12 sm:py-16"
      >
        <Breadcrumbs items={breadcrumbs} />

        <div className="mt-6">
          <ArticleHero
            title={article.title}
            description={article.description}
            icon={article.icon}
          />
        </div>

        <div className="prose-article">
          {/* eslint-disable-next-line react-hooks/static-components -- composant serveur : le MDX est compilé une fois par rendu, aucun état client à préserver */}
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

        <RelatedServices currentSlug={article.slug} />
      </AnimatedSection>
    </>
  );
}
