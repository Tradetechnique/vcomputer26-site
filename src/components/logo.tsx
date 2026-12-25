import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  /** Hauteur du symbole en pixels. */
  size?: number;
}

/**
 * Symbole vcomputer26 : le réseau de neurones, tracé à l'encre.
 * Le dessin d'origine est conservé ; seule la couleur suit le texte courant
 * (currentColor), pour vivre aussi bien sur la tôle que sur l'encre.
 */
export function Logo({ className, size = 32 }: LogoProps) {
  return (
    <svg
      aria-hidden="true"
      width={size * 0.87}
      height={size}
      viewBox="0 0 260 300"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      className={cn("shrink-0", className)}
    >
      <g
        stroke="currentColor"
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M 65 50 L 115 35 L 175 45 L 215 75 L 220 130 L 200 175 L 175 210 L 175 250" />
        <path d="M 50 90 L 95 75 L 115 35" />
        <path d="M 50 90 L 75 130 L 60 170" />
        <path d="M 75 130 L 130 110 L 175 45" />
        <path d="M 130 110 L 165 90 L 215 75" />
        <path d="M 130 110 L 165 150 L 220 130" />
        <path d="M 60 170 L 110 180 L 130 110" />
        <path d="M 110 180 L 165 150" />
        <path d="M 110 180 L 145 215 L 200 175" />
        <path d="M 145 215 L 175 210" />
        <path d="M 60 170 L 95 75" />
        <path d="M 165 90 L 175 45" />
      </g>
      <g fill="currentColor">
        <circle cx="65" cy="50" r="10" />
        <circle cx="115" cy="35" r="11" />
        <circle cx="175" cy="45" r="10" />
        <circle cx="215" cy="75" r="10" />
        <circle cx="50" cy="90" r="9" />
        <circle cx="95" cy="75" r="9" />
        <circle cx="165" cy="90" r="9" />
        <circle cx="75" cy="130" r="10" />
        <circle cx="130" cy="110" r="11" />
        <circle cx="220" cy="130" r="10" />
        <circle cx="60" cy="170" r="9" />
        <circle cx="165" cy="150" r="10" />
        <circle cx="200" cy="175" r="9" />
        <circle cx="110" cy="180" r="10" />
        <circle cx="145" cy="215" r="10" />
        <circle cx="175" cy="250" r="13" />
      </g>
    </svg>
  );
}

/**
 * Signature complète : le symbole sur son carré de papier jaune, suivi du nom.
 * Le nom s'écrit toujours en minuscules.
 */
export function Signature({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span className="inline-flex h-10 w-10 items-center justify-center rounded-[5px] bg-fiche-jaune text-encre shadow-[inset_0_0_0_1px_hsl(var(--encre)/0.28)]">
        <Logo size={29} />
      </span>
      <span className="text-[1.4rem] font-extrabold leading-none tracking-[-0.01em] chasse-titre">
        vcomputer26
      </span>
    </span>
  );
}
