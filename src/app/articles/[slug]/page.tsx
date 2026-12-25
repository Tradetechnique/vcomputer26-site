import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { getMDXComponent } from "next-contentlayer2/hooks";

import { getArticleBySlug, getSortedArticles } from "@/lib/articles";
import { getDomain } from "@/lib/domains";
import { breadcrumbSchema, serviceSchema } from "@/lib/seo";
import { manuscrit } from "@/lib/typo";

import { Breadcrumbs } from "@/components/breadcrumbs";
import {
  Cavalier,
  Fiche,
  FicheCorps,
  FicheTete,
  ficheClass,
} from "@/components/fiche";
import { JsonLd } from "@/components/json-ld";
import { RelatedServices } from "@/components/related-services";
import { Button } from "@/components/ui/button";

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

  const domaine = getDomain(article.domain);
  const memeMetier = getSortedArticles().filter(
    (a) => a.domain === article.domain && a.slug !== article.slug,
  );

  // Le fil d'Ariane situe la page sur le planning : Expertises, rail, fiche.
  const breadcrumbs = [
    { name: "Expertises", url: "/articles" },
    ...(domaine
      ? [{ name: domaine.label, url: `/articles#${domaine.key}` }]
      : []),
    { name: article.navTitle, url: article.url },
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

      <div className="wrap pb-24 pt-8 sm:pt-10 xl:pb-32">
        <Breadcrumbs items={breadcrumbs} />

        <header className="mt-8">
          <h1 className="t-titre max-w-[34ch] xl:text-[4rem]">
            {article.title}
          </h1>
        </header>

        <div className="rails mt-10 items-start gap-y-10 xl:mt-14">
          {/*
            La page est une fiche tirée du planning : en tête, le problème du
            client écrit à la main ; dans le corps, ce qu'on en fait.
          */}
          <Fiche as="article" large className="sm:col-span-2 xl:col-span-3">
            <FicheTete>
              {/*
                Même colonne que le texte du corps (58ch en Archivo, centrée) :
                l'accroche et la lecture partagent ainsi le même bord gauche.
                Sur deux lignes, l'accroche s'équilibre : pas de mot seul en bas.
              */}
              <div className="mx-auto w-full max-w-[58ch] text-[1.0625rem]">
                <p className="t-main text-[1.45rem] leading-[1.2] [text-wrap:balance] sm:text-[1.7rem]">
                  {manuscrit(article.problem)}
                </p>
              </div>
            </FicheTete>
            <FicheCorps>
              <div className="prose-article">
                {/* eslint-disable-next-line react-hooks/static-components -- composant serveur : le MDX est compilé une fois par rendu, aucun état client à préserver */}
                <MDX />
              </div>

              {article.cta && article.ctaUrl && (
                <p className="mx-auto mt-8 max-w-[58ch] text-[1.0625rem]">
                  <Button asChild variant="secondary" size="lg">
                    <a
                      href={article.ctaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {article.cta}
                      <ArrowUpRight aria-hidden="true" />
                      <span className="sr-only">(nouvel onglet)</span>
                    </a>
                  </Button>
                </p>
              )}
            </FicheCorps>
          </Fiche>

          <aside className="flex flex-col gap-8 sm:col-span-2 xl:sticky xl:top-28 xl:col-span-1">
            <Fiche papier="jaune">
              <FicheTete>
                <Cavalier />
                <p className="t-tete text-[1.15rem]">Votre dossier</p>
              </FicheTete>
              <FicheCorps>
                <h2 className="text-[1.3rem] font-extrabold leading-tight chasse-titre">
                  Par où commencer&nbsp;?
                </h2>
                <p className="mt-2 text-[0.975rem] leading-snug">
                  Un diagnostic situe ce sujet dans votre activité&nbsp;: ce
                  qu&rsquo;il rapporte, ce qu&rsquo;il demande, par quoi
                  démarrer.
                </p>
                <Button asChild className="mt-5 w-full">
                  <Link href="/#contact">Demander un diagnostic</Link>
                </Button>
                <p className="mt-4 text-[0.95rem]">
                  <Link
                    href="/accompagnement"
                    className="inline-flex items-center gap-1.5 font-bold underline decoration-encre/50 underline-offset-4 chasse-action hover:decoration-encre"
                  >
                    Voir les quatre formats
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </p>
              </FicheCorps>
            </Fiche>

            {domaine && memeMetier.length > 0 && (
              <nav aria-labelledby="meme-metier">
                <h2 id="meme-metier" className="etiquette">
                  {domaine.label}
                </h2>
                <ul className="casier mt-3">
                  {memeMetier.map((a) => (
                    <li key={a.url} className={ficheClass("blanc", { lien: true })}>
                      <Link href={a.url} className="fiche-tete">
                        <span className="flex-1 font-extrabold leading-tight chasse-label">
                          {a.navTitle}
                        </span>
                        <ArrowRight
                          className="h-4 w-4 shrink-0"
                          aria-hidden="true"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
          </aside>
        </div>

        <div className="mt-20 xl:mt-28">
          <RelatedServices currentSlug={article.slug} />
        </div>
      </div>
    </>
  );
}
