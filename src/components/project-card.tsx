import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { CATEGORIES, formatStartDate, type Project } from "@/lib/projects";
import { fr, manuscrit } from "@/lib/typo";
import { cn } from "@/lib/utils";

/** Initiales du titre pour le visuel de remplacement (max 2 lettres). */
function initials(title: string): string {
  return title
    .split(/\s+/)
    .filter((w) => /^[a-zA-ZÀ-ÿ0-9]/.test(w))
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");
}

/**
 * Visuel d'un cas : capture d'écran (plein cadre, entière ou dans un cadre
 * de téléphone selon le projet), tampon « Projet en cours », ou initiales
 * quand il n'y a pas encore d'image.
 * Le parent doit être positionné (relative) et définir les dimensions.
 */
function ProjectImage({
  project,
  sizes,
}: {
  project: Project;
  sizes: string;
}) {
  if (project.wip) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-4">
        <span className="tampon tampon--encre">Projet en cours</span>
        <span className="text-sm text-encre/80">Bientôt en ligne</span>
      </div>
    );
  }

  if (!project.image) {
    return (
      <div
        aria-hidden="true"
        className="flex h-full w-full items-center justify-center"
      >
        <span className="text-6xl font-extrabold text-encre/60 chasse-affiche">
          {initials(project.title)}
        </span>
      </div>
    );
  }

  if (project.frame === "phone") {
    return (
      <div className="flex h-full w-full items-center justify-center py-4">
        <div className="relative h-44 w-[5.4rem] overflow-hidden rounded-[1.1rem] border-[3px] border-encre shadow-papier sm:h-60 sm:w-[7.35rem] sm:rounded-[1.4rem]">
          <Image
            src={project.image}
            alt={`Aperçu de l’application ${project.title}`}
            fill
            sizes="120px"
            className="object-cover object-top"
          />
        </div>
      </div>
    );
  }

  return (
    <Image
      src={project.image}
      alt={`Aperçu du projet ${project.title}`}
      fill
      sizes={sizes}
      className={cn(
        project.imageFit === "contain" ? "object-contain p-2" : "object-cover object-top",
      )}
    />
  );
}

function imageBgStyle(project: Project) {
  return project.imageFit === "contain" && project.imageBg
    ? { backgroundColor: project.imageBg }
    : undefined;
}

/**
 * Un cas client, en entier : le problème de départ écrit à la main, puis le
 * nom du projet, le secteur, ce qui a été mis en place. Les outils viennent
 * en dernier.
 */
export function ProjectCard({ project }: { project: Project }) {
  const dateLabel = formatStartDate(project.startDate);
  const category = CATEGORIES[project.category];

  return (
    <article className="feuille flex flex-col overflow-hidden sm:flex-row">
      <div
        className="relative aspect-[16/9] w-full shrink-0 overflow-hidden border-b border-encre/15 bg-muted sm:aspect-auto sm:min-h-[15rem] sm:w-72 sm:border-b-0 sm:border-r xl:w-[22rem]"
        style={imageBgStyle(project)}
      >
        <ProjectImage
          project={project}
          sizes="(max-width: 640px) 100vw, 352px"
        />
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <h2>
          <span className="t-main block text-[1.6rem] leading-[1.15]">
            {manuscrit(project.problem)}
          </span>
          <span className="mt-2 block text-[1.15rem] font-extrabold leading-tight chasse-label">
            {project.url ? (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 underline decoration-encre/40 underline-offset-4 hover:decoration-encre"
              >
                {project.title}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                <span className="sr-only">(nouvel onglet)</span>
              </a>
            ) : (
              project.title
            )}
          </span>
        </h2>

        <p className="mt-2 text-[0.925rem] text-encre/80">
          {project.sector} · {category.label} ·{" "}
          <time dateTime={project.startDate}>{dateLabel}</time>
        </p>

        <p className="mt-4 max-w-[58ch] text-[0.975rem] leading-relaxed">
          {fr(project.description)}
        </p>

        {project.service && (
          <p className="mt-4">
            <Link
              href={project.service.url}
              className="text-[0.95rem] font-bold underline decoration-cavalier decoration-2 underline-offset-4 chasse-action hover:text-cavalier-fonce"
            >
              Expertise associée&nbsp;: {project.service.title}
              <ArrowRight
                className="ml-1.5 inline-block h-4 w-4 align-[-0.15em]"
                aria-hidden="true"
              />
            </Link>
          </p>
        )}

        <p className="mt-auto pt-5 text-[0.875rem] text-encre/75">
          <span className="font-bold text-encre/85">Outils&nbsp;:</span>{" "}
          {project.technologies.join(" · ")}
        </p>
      </div>
    </article>
  );
}

/**
 * Version courte pour l'accueil : visuel, problème écrit à la main, nom du
 * projet et secteur. Toute la carte mène aux cas clients.
 */
export function ProjectTeaser({ project }: { project: Project }) {
  return (
    <Link
      href="/portfolio"
      className="feuille group flex h-full flex-col overflow-hidden transition-transform duration-150 ease-out hover:-translate-y-1"
    >
      <div
        className="relative aspect-[16/9] w-full overflow-hidden border-b border-encre/15 bg-muted"
        style={imageBgStyle(project)}
      >
        <ProjectImage
          project={project}
          sizes="(max-width: 640px) 100vw, 640px"
        />
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3>
          <span className="t-main block text-[1.5rem] leading-[1.15]">
            {manuscrit(project.problem)}
          </span>
          <span className="mt-2 block font-extrabold leading-tight chasse-label">
            {project.title}
          </span>
        </h3>
        <p className="mt-1 text-[0.925rem] text-encre/80">{project.sector}</p>
      </div>
    </Link>
  );
}
