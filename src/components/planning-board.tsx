"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowDown, ArrowRight, ChevronDown } from "lucide-react";

import type { DossierExemple, FicheCouleur } from "@/lib/accompagnement";
import { fr, manuscrit } from "@/lib/typo";
import { cn } from "@/lib/utils";
import { Cavalier, Pastille, ficheClass } from "@/components/fiche";

export interface ColonnePlanning {
  id: string;
  /** Les étapes se suivent : le numéro porte une information réelle. */
  numero: number;
  titre: string;
  dossiers: DossierExemple[];
}

export interface FormatLegende {
  id: string;
  couleur: FicheCouleur;
  court: string;
}

interface PlanningBoardProps {
  colonnes: ColonnePlanning[];
  formats: FormatLegende[];
  /** Identifiant de la fiche tirée à l'arrivée sur la page. */
  ouverteParDefaut?: string;
}

/**
 * Le planning de l'accueil : quatre colonnes (les étapes de la méthode),
 * des fiches de couleur (les formats), des titres écrits à la main (le
 * problème du client). On tire une fiche pour lire le dossier ; la fiche
 * précédente retourne dans sa fente.
 */
export function PlanningBoard({
  colonnes,
  formats,
  ouverteParDefaut,
}: PlanningBoardProps) {
  const [ouverte, setOuverte] = React.useState<string | null>(
    ouverteParDefaut ?? null,
  );

  const formatParCouleur = React.useMemo(
    () => new Map(formats.map((f) => [f.couleur, f] as const)),
    [formats],
  );

  // Rang de chaque fiche sur le planning, pour l'ordre de chute au chargement.
  // La fiche « Votre dossier » occupe le rang 0.
  const debuts = colonnes.reduce<number[]>((acc, colonne, i) => {
    const precedent = i === 0 ? 1 : acc[i - 1] + colonnes[i - 1].dossiers.length;
    return [...acc, precedent];
  }, []);

  return (
    <div>
      <div className="rails planning-montants max-sm:gap-y-10">
        {colonnes.map((colonne, c) => (
          <section
            key={colonne.id}
            aria-labelledby={`colonne-${colonne.id}`}
            className="flex flex-col"
          >
            <h3 id={`colonne-${colonne.id}`} className="etiquette self-start">
              <span className="text-encre/60">{colonne.numero}</span>
              {colonne.titre}
            </h3>

            {/*
              Sur téléphone, les quatre colonnes s'empilent : on ne garde que
              deux fiches par étape pour que le planning tienne en trois écrans
              et que le reste de la page ne soit pas repoussé trop loin.
            */}
            <ul className="casier mt-3 max-sm:[&>li:nth-child(n+3)]:hidden">
              {c === 0 && (
                <li
                  className={cn(
                    ficheClass("jaune", { lien: true }),
                    "anim-tombe",
                  )}
                  style={{ "--i": 0 } as React.CSSProperties}
                >
                  <a href="#contact" className="fiche-tete">
                    <Cavalier />
                    <span className="t-tete text-[1.15rem]">Votre dossier</span>
                    <span className="ml-auto mr-9 inline-flex items-center gap-1 text-[0.9rem] font-bold chasse-action">
                      à poser ici
                      <ArrowDown className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </a>
                </li>
              )}

              {colonne.dossiers.map((dossier, d) => {
                const estOuverte = ouverte === dossier.id;
                const format = formatParCouleur.get(dossier.couleur);
                const corpsId = `dossier-${dossier.id}`;

                return (
                  <li
                    key={dossier.id}
                    className={cn(
                      ficheClass(dossier.couleur, { lien: !estOuverte }),
                      "anim-tombe",
                    )}
                    style={{ "--i": debuts[c] + d } as React.CSSProperties}
                  >
                    <h4>
                      <button
                        type="button"
                        className="fiche-tete"
                        aria-expanded={estOuverte}
                        aria-controls={corpsId}
                        onClick={() =>
                          setOuverte(estOuverte ? null : dossier.id)
                        }
                      >
                        <span className="t-main flex-1">
                          {manuscrit(dossier.titre)}
                        </span>
                        <ChevronDown
                          className={cn(
                            "h-4 w-4 shrink-0 transition-transform duration-300",
                            estOuverte && "rotate-180",
                          )}
                          aria-hidden="true"
                        />
                      </button>
                    </h4>

                    <div
                      id={corpsId}
                      className="tiroir"
                      data-ouvert={estOuverte}
                      inert={!estOuverte}
                    >
                      <div>
                        <div className="fiche-corps">
                          <dl className="flex flex-col gap-3 text-[0.95rem] leading-snug">
                            <div>
                              <dt className="t-label text-encre/75">
                                Ce qui coince
                              </dt>
                              <dd className="mt-1">{fr(dossier.coince)}</dd>
                            </div>
                            <div>
                              <dt className="t-label text-encre/75">
                                Ce qu&rsquo;on fait
                              </dt>
                              <dd className="mt-1">{fr(dossier.reponse)}</dd>
                            </div>
                          </dl>
                          {format && (
                            <Link
                              href={`/accompagnement#${format.id}`}
                              className="mt-4 inline-flex items-center gap-1.5 text-[0.95rem] font-bold underline decoration-encre/50 underline-offset-4 chasse-action hover:decoration-encre"
                            >
                              Format&nbsp;: {format.court}
                              <ArrowRight
                                className="h-4 w-4"
                                aria-hidden="true"
                              />
                            </Link>
                          )}
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="fentes hidden sm:block" aria-hidden="true" />
          </section>
        ))}
      </div>

      {/* Légende : la couleur de la fiche désigne le format d'accompagnement. */}
      <div className="mt-6 flex flex-col gap-x-8 gap-y-3 text-[0.925rem] xl:flex-row xl:items-center">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <span className="font-bold chasse-action">
            Une couleur par format&nbsp;:
          </span>
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {formats.map((format) => (
              <li key={format.id}>
                <Link
                  href={`/accompagnement#${format.id}`}
                  className="inline-flex items-center gap-2 underline-offset-4 hover:underline"
                >
                  <Pastille couleur={format.couleur} />
                  {format.court}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <p className="text-encre/75 xl:ml-auto">
          Exemples de dossiers, à titre d&rsquo;illustration. Tirez une fiche
          pour la lire.
        </p>
      </div>
    </div>
  );
}
