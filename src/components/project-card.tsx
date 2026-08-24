import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CalendarDays } from "lucide-react";

import { CATEGORIES, formatStartDate, type Project } from "@/lib/projects";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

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
 * Visuel d'un projet : screenshot (plein cadre, entier ou dans un cadre de
 * téléphone selon le projet), ou placeholder généré à partir des initiales.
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
      <div
        aria-hidden="true"
        className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-sky-500/20 via-background to-violet-500/20"
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 text-xs font-medium uppercase tracking-wider text-foreground/90">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky-400 opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-sky-400" />
          </span>
          Projet en cours
        </span>
        <span className="text-xs text-muted-foreground">
          Bientôt en ligne
        </span>
      </div>
    );
  }

  if (!project.image) {
    return (
      <div
        aria-hidden="true"
        className="flex h-full w-full items-center justify-center bg-gradient-to-br from-sky-500/20 via-background to-violet-500/20"
      >
        <span className="font-display text-5xl font-bold gradient-text opacity-70">
          {initials(project.title)}
        </span>
      </div>
    );
  }

  if (project.frame === "phone") {
    return (
      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-sky-500/15 via-background to-violet-500/15 py-4">
        <div className="relative h-44 w-[5.4rem] overflow-hidden rounded-[1.1rem] border-[3px] border-white/25 shadow-lg shadow-black/40 transition-transform duration-500 group-hover:scale-105">
          <Image
            src={project.image}
            alt={`Aperçu de l'application ${project.title}`}
            fill
            sizes="96px"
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
        "transition-transform duration-500 group-hover:scale-105",
        project.imageFit === "contain" ? "object-contain p-2" : "object-cover",
      )}
    />
  );
}

function imageBgStyle(project: Project) {
  return project.imageFit === "contain" && project.imageBg
    ? { backgroundColor: project.imageBg }
    : undefined;
}

export function ProjectCard({ project }: { project: Project }) {
  const dateLabel = formatStartDate(project.startDate);
  const category = CATEGORIES[project.category];

  return (
    <Card className="group overflow-hidden transition-all duration-300 hover:border-white/20 hover:bg-white/[0.05] hover:-translate-y-1">
      <article className="flex flex-col sm:flex-row">
        <div
          className="relative aspect-[16/9] w-full shrink-0 overflow-hidden sm:aspect-auto sm:w-72 sm:min-h-[13rem]"
          style={imageBgStyle(project)}
        >
          <ProjectImage
            project={project}
            sizes="(max-width: 640px) 100vw, 288px"
          />
        </div>

        {/* Contenu */}
        <div className="flex flex-1 flex-col p-6">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <Badge className={cn("border", category.badgeClass)}>
              {category.label}
            </Badge>
            <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
              <time dateTime={project.startDate} className="capitalize">
                {dateLabel}
              </time>
            </span>
          </div>

          <h2 className="mt-3 font-display text-xl font-semibold tracking-tight">
            {project.url ? (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-sky-300"
              >
                {project.title}
                <ArrowUpRight className="h-4 w-4 text-sky-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            ) : (
              project.title
            )}
          </h2>

          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            {project.description}
          </p>

          <div className="mt-4 flex flex-wrap gap-2 pt-1">
            {project.technologies.map((tech) => (
              <Badge key={tech} variant="outline">
                {tech}
              </Badge>
            ))}
          </div>

          {project.service && (
            <Link
              href={project.service.url}
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-sky-400 transition-colors hover:text-sky-300"
            >
              Service associé : {project.service.title}
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </Link>
          )}
        </div>
      </article>
    </Card>
  );
}

/**
 * Version compacte pour la section « Dernières réalisations » de l'accueil :
 * visuel + catégorie + titre, toute la carte pointe vers le portfolio.
 */
export function ProjectTeaser({ project }: { project: Project }) {
  const category = CATEGORIES[project.category];

  return (
    <Link
      href="/portfolio"
      className="group block h-full rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
    >
      <Card className="h-full overflow-hidden transition-all duration-300 hover:border-white/20 hover:bg-white/[0.05] hover:-translate-y-1">
        <div
          className="relative aspect-[16/9] w-full overflow-hidden"
          style={imageBgStyle(project)}
        >
          <ProjectImage
            project={project}
            sizes="(max-width: 640px) 100vw, 400px"
          />
        </div>
        <div className="p-5">
          <Badge className={cn("border", category.badgeClass)}>
            {category.label}
          </Badge>
          <h3 className="mt-3 font-display text-base font-semibold tracking-tight transition-colors group-hover:text-sky-300">
            {project.title}
          </h3>
        </div>
      </Card>
    </Link>
  );
}
