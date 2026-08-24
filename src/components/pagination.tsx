import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { cn } from "@/lib/utils";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  /** Chemin de base, ex. "/portfolio". Page 1 = chemin nu, sinon ?page=N. */
  basePath: string;
  className?: string;
}

function pageHref(basePath: string, page: number): string {
  return page <= 1 ? basePath : `${basePath}?page=${page}`;
}

export function Pagination({
  currentPage,
  totalPages,
  basePath,
  className,
}: PaginationProps) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  const navButton =
    "inline-flex h-10 items-center justify-center gap-1 rounded-xl border border-white/10 bg-white/[0.03] px-3 text-sm transition-colors hover:bg-white/[0.08] hover:text-sky-300";

  return (
    <nav
      aria-label="Pagination du portfolio"
      className={cn("flex items-center justify-center gap-2", className)}
    >
      {currentPage > 1 ? (
        <Link
          href={pageHref(basePath, currentPage - 1)}
          className={navButton}
          rel="prev"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          <span className="hidden sm:inline">Précédent</span>
        </Link>
      ) : (
        <span className={cn(navButton, "pointer-events-none opacity-40")}>
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          <span className="hidden sm:inline">Précédent</span>
        </span>
      )}

      <ul className="flex items-center gap-1.5">
        {pages.map((page) => {
          const isCurrent = page === currentPage;
          return (
            <li key={page}>
              <Link
                href={pageHref(basePath, page)}
                aria-current={isCurrent ? "page" : undefined}
                className={cn(
                  "inline-flex h-10 w-10 items-center justify-center rounded-xl border text-sm transition-colors",
                  isCurrent
                    ? "border-transparent bg-gradient-to-r from-sky-500 to-violet-500 font-semibold text-white"
                    : "border-white/10 bg-white/[0.03] hover:bg-white/[0.08] hover:text-sky-300",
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
          href={pageHref(basePath, currentPage + 1)}
          className={navButton}
          rel="next"
        >
          <span className="hidden sm:inline">Suivant</span>
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      ) : (
        <span className={cn(navButton, "pointer-events-none opacity-40")}>
          <span className="hidden sm:inline">Suivant</span>
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </span>
      )}
    </nav>
  );
}
