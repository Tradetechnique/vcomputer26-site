import Link from "next/link";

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
 * Fil d'Ariane visible : il situe la page sur le planning (rail, puis fiche).
 * Le JSON-LD équivalent est injecté séparément via breadcrumbSchema() + <JsonLd />.
 */
export function Breadcrumbs({ items, className }: BreadcrumbsProps) {
  return (
    <nav aria-label="Fil d’Ariane" className={cn("text-[0.925rem]", className)}>
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        <li>
          <Link
            href="/"
            className="text-encre/80 underline-offset-4 hover:text-encre hover:underline"
          >
            Accueil
          </Link>
        </li>
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.name}-${idx}`} className="flex items-center gap-2">
              <span aria-hidden="true" className="text-encre/50">
                /
              </span>
              {item.url && !isLast ? (
                <Link
                  href={item.url}
                  className="text-encre/80 underline-offset-4 hover:text-encre hover:underline"
                >
                  {item.name}
                </Link>
              ) : (
                <span
                  className="font-semibold"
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
