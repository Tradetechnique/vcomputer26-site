import Image from "next/image";
import { ArrowUpRight, CalendarDays } from "lucide-react";

import { formatStartDate, type Project } from "@/lib/projects";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

interface ProjectCardProps {
  project: Project;
}

/** Initiales du titre pour le visuel de remplacement (max 2 lettres). */
function initials(title: string): string {
  return title
    .split(/\s+/)
    .filter((w) => /^[a-zA-ZÀ-ÿ0-9]/.test(w))
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");
}

export function ProjectCard({ project }: ProjectCardProps) {
  const dateLabel = formatStartDate(project.startDate);

  return (
    <Card className="group overflow-hidden transition-all duration-300 hover:border-white/20 hover:bg-white/[0.05] hover:-translate-y-1">
      <article className="flex flex-col sm:flex-row">
        {/* Visuel : screenshot du projet, ou placeholder généré */}
        <div
          className="relative aspect-[16/9] w-full shrink-0 overflow-hidden sm:aspect-auto sm:w-72 sm:min-h-[13rem]"
          style={
            project.imageFit === "contain" && project.imageBg
              ? { backgroundColor: project.imageBg }
              : undefined
          }
        >
          {project.image ? (
            <Image
              src={project.image}
              alt={`Aperçu du projet ${project.title}`}
              fill
              sizes="(max-width: 640px) 100vw, 288px"
              className={
                project.imageFit === "contain"
                  ? "object-contain p-2 transition-transform duration-500 group-hover:scale-105"
                  : "object-cover transition-transform duration-500 group-hover:scale-105"
              }
            />
          ) : (
            <div
              aria-hidden="true"
              className="flex h-full w-full items-center justify-center bg-gradient-to-br from-sky-500/20 via-background to-violet-500/20"
            >
              <span className="font-display text-5xl font-bold gradient-text opacity-70">
                {initials(project.title)}
              </span>
            </div>
          )}
        </div>

        {/* Contenu */}
        <div className="flex flex-1 flex-col p-6">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
            <time dateTime={project.startDate} className="capitalize">
              {dateLabel}
            </time>
          </div>

          <h2 className="mt-2 font-display text-xl font-semibold tracking-tight">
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
        </div>
      </article>
    </Card>
  );
}
