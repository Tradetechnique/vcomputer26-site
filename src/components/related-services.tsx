import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { getSortedArticles } from "@/lib/articles";

/**
 * Renvoie jusqu'à 3 services connexes à l'article courant.
 * Stratégie simple : on prend les voisins par ordre (article+1, article+2, article-1),
 * en bouclant pour ne jamais retourner moins de 3 cards.
 * Idéal pour le maillage interne — Google adore.
 */
function pickRelated(currentSlug: string, count = 3) {
  const all = getSortedArticles();
  const idx = all.findIndex((a) => a.slug === currentSlug);
  if (idx === -1) return all.slice(0, count);
  const ordered = [
    ...all.slice(idx + 1),
    ...all.slice(0, idx),
  ];
  return ordered.slice(0, count);
}

export function RelatedServices({ currentSlug }: { currentSlug: string }) {
  const related = pickRelated(currentSlug);
  if (related.length === 0) return null;

  return (
    <section
      aria-label="Services connexes"
      className="mt-20 border-t border-white/10 pt-12"
    >
      <h2 className="font-display text-xl font-semibold sm:text-2xl">
        Vous pourriez aussi être intéressé par
      </h2>
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {related.map((a) => (
          <Link
            key={a.url}
            href={a.url}
            className="group rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-md transition-all hover:border-white/20 hover:bg-white/[0.05] hover:-translate-y-1"
          >
            <h3 className="font-display text-base font-semibold leading-snug">
              {a.title}
            </h3>
            <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
              {a.description}
            </p>
            <span className="mt-3 inline-flex items-center text-xs font-medium text-sky-400 transition-colors group-hover:text-sky-300">
              Lire l&apos;article
              <ArrowRight className="ml-1 h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
