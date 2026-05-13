import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";

import { cn } from "@/lib/utils";

interface BreadcrumbItem {
  name: string;
  url?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  className?: string;
}

/**
 * Fil d'Ariane visible.
 * Le JSON-LD équivalent est injecté séparément via breadcrumbSchema() + <JsonLd />.
 */
export function Breadcrumbs({ items, className }: BreadcrumbsProps) {
  return (
    <nav
      aria-label="Fil d'Ariane"
      className={cn("flex items-center gap-1 text-sm", className)}
    >
      <ol className="flex flex-wrap items-center gap-1.5">
        <li className="flex items-center">
          <Link
            href="/"
            className="flex items-center gap-1 text-muted-foreground transition-colors hover:text-sky-300"
          >
            <Home className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="sr-only">Accueil</span>
          </Link>
        </li>
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.name}-${idx}`} className="flex items-center gap-1.5">
              <ChevronRight
                className="h-3.5 w-3.5 text-muted-foreground/60"
                aria-hidden="true"
              />
              {item.url && !isLast ? (
                <Link
                  href={item.url}
                  className="text-muted-foreground transition-colors hover:text-sky-300"
                >
                  {item.name}
                </Link>
              ) : (
                <span
                  className="text-foreground/90 truncate max-w-[200px] sm:max-w-none"
                  aria-current={isLast ? "page" : undefined}
                >
                  {item.name}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
