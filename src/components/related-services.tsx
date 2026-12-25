import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { getSortedArticles } from "@/lib/articles";
import { manuscrit } from "@/lib/typo";
import { ficheClass } from "@/components/fiche";

/**
 * Renvoie jusqu'à 3 expertises connexes à la page courante.
 * On prend d'abord celles du même métier, puis les voisines par ordre,
 * pour toujours proposer 3 fiches. Bon pour le maillage interne.
 */
function pickRelated(currentSlug: string, count = 3) {
  const all = getSortedArticles();
  const idx = all.findIndex((a) => a.slug === currentSlug);
  if (idx === -1) return all.slice(0, count);

  const current = all[idx];
  const voisines = [...all.slice(idx + 1), ...all.slice(0, idx)];
  const memeMetier = voisines.filter((a) => a.domain === current.domain);
  const autres = voisines.filter((a) => a.domain !== current.domain);
  return [...memeMetier, ...autres].slice(0, count);
}

/**
 * D'autres fiches du planning : le nom de l'expertise en tête, le problème
 * du client écrit à la main dessous.
 */
export function RelatedServices({ currentSlug }: { currentSlug: string }) {
  const related = pickRelated(currentSlug);
  if (related.length === 0) return null;

  return (
    <section aria-labelledby="titre-connexes">
      <h2 id="titre-connexes" className="t-sous-titre">
        D&rsquo;autres fiches du planning
      </h2>
      <ul className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {related.map((a) => (
          <li key={a.url} className={ficheClass("blanc", { lien: true })}>
            <div className="fiche-tete">
              <h3 className="chasse-label flex-1 text-[1.1rem] font-extrabold leading-tight">
                {a.navTitle}
              </h3>
            </div>
            <div className="fiche-corps flex flex-col">
              <p className="t-main">{manuscrit(a.problem)}</p>
              <Link
                href={a.url}
                className="chasse-action mt-auto inline-flex items-center gap-1.5 pt-4 text-[0.95rem] font-bold underline decoration-cavalier decoration-2 underline-offset-4 after:absolute after:inset-0 hover:text-cavalier-fonce"
              >
                Lire la fiche
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
