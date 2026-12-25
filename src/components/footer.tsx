import Link from "next/link";

import { formats } from "@/lib/accompagnement";
import { getDomainGroups } from "@/lib/domains";
import { Pastille } from "@/components/fiche";
import { Signature } from "@/components/logo";

const lien =
  "underline-offset-4 decoration-fiche-jaune decoration-2 hover:underline";

/**
 * Pied de page : le socle du planning. Il sert aussi de légende,
 * puisque c'est ici que l'on retrouve le code couleur des quatre formats.
 */
export function Footer() {
  const expertises = getDomainGroups().flatMap((groupe) => groupe.articles);
  const year = new Date().getFullYear();

  return (
    <footer className="zone-encre">
      <div className="wrap py-14 lg:py-16">
        <div className="rails">
          <div>
            <Link
              href="/"
              aria-label="vcomputer26, retour à l’accueil"
              className="inline-block rounded-md"
            >
              <Signature />
            </Link>
            <p className="mt-5 max-w-xs text-[0.975rem] leading-relaxed text-fiche-blanc/80">
              Conseil et intégration IA pour les entreprises. On comprend votre
              métier, on branche l&rsquo;IA sur vos outils, on forme vos
              équipes.
            </p>
            <p className="t-label mt-5 text-fiche-blanc/70">
              Your Vision, Our Innovation.
            </p>
          </div>

          <nav aria-labelledby="pied-accompagnement">
            <h2 id="pied-accompagnement" className="t-label text-fiche-blanc/70">
              Accompagnement
            </h2>
            <ul className="mt-4 flex flex-col gap-2.5 text-[0.975rem]">
              {formats.map((format) => (
                <li key={format.id} className="flex items-baseline gap-2.5">
                  <Pastille
                    couleur={format.couleur}
                    className="translate-y-px"
                  />
                  <Link
                    href={`/accompagnement#${format.id}`}
                    className={lien}
                  >
                    {format.titre}
                  </Link>
                </li>
              ))}
              <li className="mt-1">
                <Link href="/accompagnement#methode" className={lien}>
                  La méthode en quatre étapes
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-labelledby="pied-expertises">
            <h2 id="pied-expertises" className="t-label text-fiche-blanc/70">
              Expertises
            </h2>
            <ul className="mt-4 flex flex-col gap-2.5 text-[0.975rem]">
              {expertises.map((expertise) => (
                <li key={expertise.url}>
                  <Link href={expertise.url} className={lien}>
                    {expertise.navTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="pied-plus">
            <h2 id="pied-plus" className="t-label text-fiche-blanc/70">
              Le reste du site
            </h2>
            <ul className="mt-4 flex flex-col gap-2.5 text-[0.975rem]">
              <li>
                <Link href="/portfolio" className={lien}>
                  Cas clients
                </Link>
              </li>
              <li>
                <Link href="/#contact" className={lien}>
                  Demander un diagnostic
                </Link>
              </li>
              <li>
                <a href="mailto:contact@vcomputer26.com" className={lien}>
                  contact@vcomputer26.com
                </a>
              </li>
              <li>
                <Link href="/mentions-legales" className={lien}>
                  Mentions légales
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-fiche-blanc/20 pt-6 text-sm text-fiche-blanc/70 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} vcomputer26. Tous droits réservés.</p>
          <p>Site conçu, développé et déployé par vcomputer26.</p>
        </div>
      </div>
    </footer>
  );
}
