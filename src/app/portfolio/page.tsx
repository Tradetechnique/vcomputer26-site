import type { Metadata } from "next";
import { notFound } from "next/navigation";

import {
  getProjectsPage,
  getSortedProjects,
  getTotalPages,
  PROJECTS_PER_PAGE,
} from "@/lib/projects";
import { breadcrumbSchema } from "@/lib/seo";

import { Breadcrumbs } from "@/components/breadcrumbs";
import { FloatingOrbs } from "@/components/floating-orbs";
import { JsonLd } from "@/components/json-ld";
import { Pagination } from "@/components/pagination";
import { ProjectCard } from "@/components/project-card";

interface PageProps {
  searchParams: Promise<{ page?: string }>;
}

/** "2" → 2 ; absent → 1 ; invalide → NaN (déclenche un 404). */
function parsePage(raw: string | undefined): number {
  if (raw === undefined) return 1;
  return /^[1-9]\d*$/.test(raw) ? Number(raw) : NaN;
}

export async function generateMetadata({
  searchParams,
}: PageProps): Promise<Metadata> {
  const page = parsePage((await searchParams).page);
  const suffix = page > 1 ? ` — page ${page}` : "";
  return {
    title: `Portfolio${suffix}`,
    description:
      "Nos réalisations : sites web, e-commerce, Odoo, CRM, marketplaces et automatisation. Découvrez les projets menés par vcomputer26.",
    alternates: {
      canonical: page > 1 ? `/portfolio?page=${page}` : "/portfolio",
    },
  };
}

export default async function PortfolioPage({ searchParams }: PageProps) {
  const page = parsePage((await searchParams).page);
  const totalPages = getTotalPages();
  if (!Number.isInteger(page) || page < 1 || page > totalPages) {
    notFound();
  }

  const projects = getProjectsPage(page);
  const totalProjects = getSortedProjects().length;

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

          <div className="mx-auto mb-12 max-w-2xl text-center">
            <h1 className="font-display text-3xl font-bold tracking-tight sm:text-5xl">
              Nos <span className="gradient-text">réalisations</span>
            </h1>
            <p className="mt-4 text-muted-foreground">
              Un aperçu des projets que nous avons conçus, développés et
              déployés — du plus récent au plus ancien.
            </p>
          </div>

          <div className="mx-auto flex max-w-4xl flex-col gap-6">
            {projects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>

          <Pagination
            currentPage={page}
            totalPages={totalPages}
            basePath="/portfolio"
            className="mt-12"
          />

          <p className="mt-6 text-center text-xs text-muted-foreground">
            Page {page} sur {totalPages} — {totalProjects} projets
          </p>
        </div>
      </section>
    </>
  );
}
