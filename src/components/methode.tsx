import * as React from "react";

import { etapes } from "@/lib/accompagnement";
import { fr } from "@/lib/typo";
import { cn } from "@/lib/utils";
import { ficheClass } from "@/components/fiche";

/**
 * La méthode : quatre étapes qui se suivent (d'où les numéros), et un
 * « bon pour accord » entre le cadrage et l'intégration. Rien ne démarre
 * tant que le client n'a pas validé la feuille de route.
 */
export function Methode({ className }: { className?: string }) {
  return (
    <div role="list" className={cn("rails relative gap-y-10", className)}>
      {etapes.map((etape) => (
        <React.Fragment key={etape.id}>
          {etape.id === "integration" && (
            <div className="relative flex items-center justify-center py-1 sm:col-span-2 xl:absolute xl:inset-y-0 xl:left-1/2 xl:w-0 xl:items-start xl:py-0">
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-1/2 border-t-2 border-dashed border-cavalier-fonce/70 xl:inset-x-auto xl:inset-y-0 xl:left-0 xl:top-0 xl:border-l-2 xl:border-t-0"
              />
              <span className="tampon relative bg-tole xl:absolute xl:right-4 xl:top-3">
                Bon pour accord
              </span>
            </div>
          )}

          <div role="listitem" className="flex flex-col">
            <span
              aria-hidden="true"
              className="text-[4.75rem] font-extrabold leading-[0.85] chasse-affiche"
            >
              {etape.numero}
            </span>
            <h3 className="t-sous-titre mt-3">
              <span className="sr-only">Étape {etape.numero}&nbsp;: </span>
              {etape.titre}
            </h3>
            <p className="mb-5 mt-3 text-[0.975rem] leading-relaxed">
              {fr(etape.resume)}
            </p>
            <div className={cn(ficheClass("blanc"), "mt-auto")}>
              <p className="fiche-tete flex-col !items-start justify-start gap-1 py-3 sm:min-h-[5.75rem]">
                <span className="t-label text-encre/75">Vous repartez avec</span>
                <span className="font-bold leading-snug chasse-action">
                  {etape.livrable}
                </span>
              </p>
            </div>
          </div>
        </React.Fragment>
      ))}
    </div>
  );
}
