import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="wrap pb-24 pt-12 sm:pt-16 xl:pb-32">
      <div className="rails items-start gap-y-10">
        <div className="sm:col-span-2 xl:col-span-3">
          <h1 className="t-display">
            Cette fiche n&rsquo;est pas sur le planning.
          </h1>
          <p className="t-chapo mt-6 max-w-[52ch]">
            La page demandée a été déplacée, renommée, ou l&rsquo;adresse
            contient une erreur (code 404). Deux façons de retrouver votre
            chemin&nbsp;:
          </p>
          <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <Button asChild size="lg">
              <Link href="/">Revenir à l&rsquo;accueil</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/articles">
                Parcourir les expertises
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>

        {/* Une colonne de fentes vides : la fiche cherchée n'y est pas. */}
        <div aria-hidden="true" className="hidden flex-col xl:flex">
          <span className="etiquette self-start">Fiche introuvable</span>
          <div className="fentes mt-3 min-h-[16.5rem]" />
        </div>
      </div>
    </div>
  );
}
