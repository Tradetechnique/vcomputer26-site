import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { cn } from "@/lib/utils";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  /** Chemin de base, ex. "/portfolio". Page 1 = chemin nu, sinon ?page=N. */
  basePath: string;
  /** Paramètres de requête à conserver dans les liens (ex. filtre actif). */
  query?: Record<string, string | undefined>;
  className?: string;
}

function pageHref(
  basePath: string,
  page: number,
  query?: Record<string, string | undefined>,
): string {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query ?? {})) {
    if (value !== undefined) params.set(key, value);
  }
  if (page > 1) params.set("page", String(page));
  const qs = params.toString();
  return qs ? `${basePath}?${qs}` : basePath;
}

const bouton =
  "t-bouton inline-flex h-11 items-center justify-center gap-1.5 rounded-md border-[1.5px] border-encre px-3.5 text-[0.95rem] transition-colors";

export function Pagination({
  currentPage,
  totalPages,
  basePath,
  query,
  className,
}: PaginationProps) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <nav
      aria-label="Pages des cas clients"
      className={cn("flex items-center justify-center gap-2", className)}
    >
      {currentPage > 1 ? (
        <Link
          href={pageHref(basePath, currentPage - 1, query)}
          className={cn(bouton, "hover:bg-encre hover:text-fiche-blanc")}
          rel="prev"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span className="hidden sm:inline">Précédent</span>
          <span className="sr-only sm:hidden">Page précédente</span>
        </Link>
      ) : (
        <span
          aria-disabled="true"
          className={cn(bouton, "border-encre/35 text-encre/45")}
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span className="hidden sm:inline">Précédent</span>
        </span>
      )}

      <ul className="flex items-center gap-2">
        {pages.map((page) => {
          const isCurrent = page === currentPage;
          return (
            <li key={page}>
              <Link
                href={pageHref(basePath, page, query)}
                aria-current={isCurrent ? "page" : undefined}
                aria-label={`Page ${page}`}
                className={cn(
                  bouton,
                  "w-11 px-0",
                  isCurrent
                    ? "bg-encre text-fiche-blanc"
                    : "hover:bg-encre hover:text-fiche-blanc",
                )}
              >
                {page}
              </Link>
            </li>
          );
        })}
      </ul>

      {currentPage < totalPages ? (
        <Link
          href={pageHref(basePath, currentPage + 1, query)}
          className={cn(bouton, "hover:bg-encre hover:text-fiche-blanc")}
          rel="next"
        >
          <span className="hidden sm:inline">Suivant</span>
          <span className="sr-only sm:hidden">Page suivante</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      ) : (
        <span
          aria-disabled="true"
          className={cn(bouton, "border-encre/35 text-encre/45")}
        >
          <span className="hidden sm:inline">Suivant</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </span>
      )}
    </nav>
  );
}
