import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";

import {
  CATEGORIES,
  getProjectsPage,
  getSortedProjects,
  getTotalPages,
  PROJECTS_PER_PAGE,
  type ProjectCategory,
} from "@/lib/projects";
import { breadcrumbSchema } from "@/lib/seo";
import { cn } from "@/lib/utils";

import { Breadcrumbs } from "@/components/breadcrumbs";
import { FloatingOrbs } from "@/components/floating-orbs";
import { JsonLd } from "@/components/json-ld";
import { Pagination } from "@/components/pagination";
import { ProjectCard } from "@/components/project-card";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface PageProps {
  searchParams: Promise<{ page?: string; cat?: string }>;
}

/** "2" → 2 ; absent → 1 ; invalide → NaN (déclenche un 404). */
function parsePage(raw: string | undefined): number {
  if (raw === undefined) return 1;
  return /^[1-9]\d*$/.test(raw) ? Number(raw) : NaN;
}

/** Catégorie valide, undefined (pas de filtre) ou null (inconnue → 404). */
function parseCategory(
  raw: string | undefined,
): ProjectCategory | undefined | null {
  if (raw === undefined) return undefined;
  return raw in CATEGORIES ? (raw as ProjectCategory) : null;
}

export async function generateMetadata({
  searchParams,
}: PageProps): Promise<Metadata> {
  const { page: rawPage, cat } = await searchParams;
  const page = parsePage(rawPage);
  const suffix = page > 1 ? ` — page ${page}` : "";
  return {
    title: `Portfolio${suffix}`,
    description:
      "Nos réalisations : sites web, e-commerce, applications mobiles, Odoo et CRM. Découvrez les projets menés par vcomputer26.",
    alternates: {
      // Les vues filtrées pointent vers la liste complète pour éviter
      // le contenu dupliqué.
      canonical:
        cat !== undefined
          ? "/portfolio"
          : page > 1
            ? `/portfolio?page=${page}`
            : "/portfolio",
    },
  };
}

export default async function PortfolioPage({ searchParams }: PageProps) {
  const { page: rawPage, cat: rawCat } = await searchParams;
  const category = parseCategory(rawCat);
  if (category === null) notFound();

  const page = parsePage(rawPage);
  const totalPages = getTotalPages(category);
  if (!Number.isInteger(page) || page < 1 || page > totalPages) {
    notFound();
  }

  const projects = getProjectsPage(page, category);
  const totalProjects = getSortedProjects(category).length;

  const filterLinkClass = (active: boolean) =>
    cn(
      "inline-flex h-9 items-center rounded-xl border px-4 text-sm transition-colors",
      active
        ? "border-transparent bg-gradient-to-r from-sky-500 to-violet-500 font-semibold text-white"
        : "border-white/10 bg-white/[0.03] hover:bg-white/[0.08] hover:text-sky-300",
    );

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Accueil", url: "/" },
          { name: "Portfolio", url: "/portfolio" },
        ])}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Portfolio vcomputer26",
          numberOfItems: totalProjects,
          itemListElement: projects.map((p, idx) => ({
            "@type": "ListItem",
            position: (page - 1) * PROJECTS_PER_PAGE + idx + 1,
            name: p.title,
            ...(p.url ? { url: p.url } : {}),
          })),
        }}
      />
      <section className="relative overflow-hidden">
        <FloatingOrbs />
        <div className="container relative mx-auto px-6 py-20 sm:py-28">
          <Breadcrumbs
            items={[{ name: "Portfolio", url: "/portfolio" }]}
            className="mb-8"
          />

          <div className="mx-auto mb-10 max-w-2xl text-center">
            <h1 className="font-display text-3xl font-bold tracking-tight sm:text-5xl">
              Nos <span className="gradient-text">réalisations</span>
            </h1>
            <p className="mt-4 text-muted-foreground">
              Un aperçu des projets que nous avons conçus, développés et
              déployés — du plus récent au plus ancien.
            </p>
          </div>

          {/* Filtres par catégorie */}
          <nav
            aria-label="Filtrer les projets par catégorie"
            className="mb-12 flex flex-wrap justify-center gap-2"
          >
            <Link
              href="/portfolio"
              className={filterLinkClass(category === undefined)}
              aria-current={category === undefined ? "true" : undefined}
            >
              Tous
            </Link>
            {(
              Object.entries(CATEGORIES) as Array<
                [ProjectCategory, (typeof CATEGORIES)[ProjectCategory]]
              >
            ).map(([key, c]) => (
              <Link
                key={key}
                href={`/portfolio?cat=${key}`}
                className={filterLinkClass(category === key)}
                aria-current={category === key ? "true" : undefined}
              >
                {c.label}
              </Link>
            ))}
          </nav>

          <div className="mx-auto flex max-w-4xl flex-col gap-6">
            {projects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>

          <Pagination
            currentPage={page}
            totalPages={totalPages}
            basePath="/portfolio"
            query={{ cat: category }}
            className="mt-12"
          />

          <p className="mt-6 text-center text-xs text-muted-foreground">
            Page {page} sur {totalPages} — {totalProjects}{" "}
            {totalProjects > 1 ? "projets" : "projet"}
          </p>

          {/* Appel à l'action */}
          <div className="mx-auto mt-16 max-w-3xl">
            <Card className="gradient-border">
              <CardContent className="p-8 text-center sm:p-10">
                <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
                  Un projet similaire en tête&nbsp;?
                </h2>
                <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
                  Site, boutique en ligne, application mobile ou Odoo&nbsp;:
                  racontez-nous votre besoin, on vous propose une feuille de
                  route concrète sous 48&nbsp;h.
                </p>
                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                  <Button variant="gradient" size="lg" asChild>
                    <Link href="/#contact">Démarrer un projet</Link>
                  </Button>
                  <Button variant="outline" size="lg" asChild>
                    <Link href="/articles">
                      Voir nos services
                      <ArrowRight className="ml-1.5 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </>
  );
}
