import * as React from "react";

import type { FicheCouleur } from "@/lib/accompagnement";
import { cn } from "@/lib/utils";

/**
 * La fiche T : l'unité du planning.
 * Une tête pleine largeur (ce qu'on lit quand la fiche est dans sa fente)
 * et un corps plus étroit (ce qu'on lit quand on la tire).
 *
 * Les quatre couleurs désignent les quatre formats d'accompagnement et rien
 * d'autre. Le blanc et le gris sont neutres.
 */
export type Papier = FicheCouleur | "blanc" | "gris";

// Classes écrites en toutes lettres : Tailwind ne garde que celles qu'il lit.
const PAPIER: Record<Papier, string> = {
  blanc: "",
  gris: "fiche--gris",
  jaune: "fiche--jaune",
  bleu: "fiche--bleu",
  rose: "fiche--rose",
  vert: "fiche--vert",
};

const PASTILLE: Record<FicheCouleur, string> = {
  jaune: "bg-fiche-jaune",
  bleu: "bg-fiche-bleu",
  rose: "bg-fiche-rose",
  vert: "bg-fiche-vert",
};

export function ficheClass(
  papier: Papier = "blanc",
  options: { large?: boolean; lien?: boolean } = {},
): string {
  return cn(
    "fiche",
    PAPIER[papier],
    options.large && "fiche--large",
    options.lien && "fiche--lien",
  );
}

interface FicheProps extends React.HTMLAttributes<HTMLElement> {
  papier?: Papier;
  /** Grande fiche posée à plat (formats, formulaire). */
  large?: boolean;
  /** La fiche se soulève au survol : à réserver aux fiches cliquables. */
  lien?: boolean;
  as?: "div" | "article" | "section" | "li";
}

export function Fiche({
  papier = "blanc",
  large,
  lien,
  as: Tag = "div",
  className,
  ...props
}: FicheProps) {
  return (
    <Tag
      className={cn(ficheClass(papier, { large, lien }), className)}
      {...props}
    />
  );
}

export function FicheTete({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("fiche-tete", className)} {...props} />;
}

export function FicheCorps({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("fiche-corps", className)} {...props} />;
}

/** Échantillon de papier, pour les légendes. */
export function Pastille({
  couleur,
  className,
}: {
  couleur: FicheCouleur;
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={cn("pastille", PASTILLE[couleur], className)}
    />
  );
}

/**
 * Cavalier rouge : il signale la fiche qui attend une action du visiteur.
 * Une silhouette pleine, à cheval sur le bord haut de la fiche ; sa couleur
 * et sa place viennent de la classe `cavalier`.
 */
export function Cavalier({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 28"
      className={cn("cavalier", className)}
    >
      <path d="M2 0h12a2 2 0 0 1 2 2v26l-8-6-8 6V2a2 2 0 0 1 2-2Z" />
    </svg>
  );
}
