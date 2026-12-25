import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Cavalier, Fiche, FicheCorps, FicheTete } from "@/components/fiche";
import { Button } from "@/components/ui/button";
import { fr } from "@/lib/typo";
import { cn } from "@/lib/utils";

interface AppelDiagnosticProps {
  titre: string;
  texte: string;
  /** Lien secondaire facultatif, à côté du bouton. */
  lien?: { label: string; href: string };
  className?: string;
}

/**
 * Appel à l'action de fin de page : la fiche jaune « Votre dossier » et son
 * cavalier rouge, la même que sur le planning de l'accueil et que le
 * formulaire de contact. Elle mène toujours à la demande de diagnostic.
 */
export function AppelDiagnostic({
  titre,
  texte,
  lien,
  className,
}: AppelDiagnosticProps) {
  return (
    <Fiche as="section" papier="jaune" large className={cn(className)}>
      <FicheTete>
        <Cavalier />
        <p className="t-tete">Votre dossier</p>
      </FicheTete>
      <FicheCorps>
        <div className="flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between xl:gap-12">
          <div>
            <h2 className="t-titre max-w-[22ch]">{fr(titre)}</h2>
            <p className="t-chapo mt-4 max-w-[52ch]">{fr(texte)}</p>
          </div>
          <div className="flex shrink-0 flex-col items-start gap-4 sm:flex-row sm:items-center xl:flex-col xl:items-end">
            <Button asChild size="lg">
              <Link href="/#contact">Demander un diagnostic</Link>
            </Button>
            {lien && (
              <Link
                href={lien.href}
                className="inline-flex items-center gap-1.5 font-bold underline decoration-encre/50 underline-offset-4 chasse-action hover:decoration-encre"
              >
                {lien.label}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            )}
          </div>
        </div>
      </FicheCorps>
    </Fiche>
  );
}
