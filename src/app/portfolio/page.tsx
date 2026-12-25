import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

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

import { AppelDiagnostic } from "@/components/appel-diagnostic";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { Pagination } from "@/components/pagination";
import { ProjectCard } from "@/components/project-card";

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
    title: `Cas clients${suffix}`,
    description:
      "Les dossiers traités par vcomputer26 : pour chaque cas client, le secteur, le problème de départ et ce qui a été mis en place. Sites, e-commerce, applications mobiles, Odoo et CRM.",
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

  // Les filtres reprennent la forme des étiquettes de rail : papier blanc
  // au repos, encre pour le filtre actif.
  const filtre = (active: boolean) =>
    cn(
      "etiquette min-h-[2.75rem] items-center transition-colors",
      active ? "etiquette--encre" : "hover:bg-fiche-jaune",
    );

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Accueil", url: "/" },
          { name: "Cas clients", url: "/portfolio" },
        ])}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Cas clients vcomputer26",
          numberOfItems: totalProjects,
          itemListElement: projects.map((p, idx) => ({
            "@type": "ListItem",
            position: (page - 1) * PROJECTS_PER_PAGE + idx + 1,
            name: p.title,
            ...(p.url ? { url: p.url } : {}),
          })),
        }}
      />

      <div className="wrap pb-24 pt-8 sm:pt-10 xl:pb-32">
        <Breadcrumbs items={[{ name: "Cas clients" }]} />

        <header className="rails mt-8 items-end gap-y-6">
          <h1 className="t-display sm:col-span-2 xl:col-span-3">
            Des dossiers déjà traités.
          </h1>
          <p className="t-chapo max-w-[46ch] sm:col-span-2 xl:col-span-1 xl:pb-2">
            Pour chaque cas&nbsp;: le problème de départ, le secteur et ce
            qu&rsquo;on a mis en place. Du plus récent au plus ancien.
          </p>
        </header>

        {/* Filtres par catégorie */}
        <nav aria-label="Filtrer les cas par type de projet" className="mt-10">
          <ul className="flex flex-wrap gap-2.5">
            <li>
              <Link
                href="/portfolio"
                className={filtre(category === undefined)}
                aria-current={category === undefined ? "true" : undefined}
              >
                Tous
              </Link>
            </li>
            {(
              Object.entries(CATEGORIES) as Array<
                [ProjectCategory, (typeof CATEGORIES)[ProjectCategory]]
              >
            ).map(([key, c]) => (
              <li key={key}>
                <Link
                  href={`/portfolio?cat=${key}`}
                  className={filtre(category === key)}
                  aria-current={category === key ? "true" : undefined}
                >
                  {c.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-8 flex flex-col gap-8">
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

        <p className="mt-5 text-center text-[0.925rem] text-encre/80">
          Page {page} sur {totalPages} · {totalProjects} cas
        </p>

        <AppelDiagnostic
          className="mt-20 xl:mt-28"
          titre="Un dossier qui ressemble au vôtre ?"
          texte="Racontez-nous votre situation : on vous propose une feuille de route concrète sous 48 h."
          lien={{ label: "Voir nos expertises", href: "/articles" }}
        />
      </div>
    </>
  );
}
