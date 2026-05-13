import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  size?: number;
  withTagline?: boolean;
  /** Identifiant unique pour le gradient (à fournir si plusieurs Logo coexistent dans la page) */
  idSuffix?: string;
}

/**
 * Logo vcomputer26 — réseau de neurones stylisé.
 * Rendu en SVG inline pour rester net à toutes les tailles.
 * Pour remplacer par le PNG officiel : remplace simplement le contenu par
 * <Image src="/logo.png" ... /> en gardant les props d'API.
 */
export function Logo({
  className,
  size = 32,
  withTagline = false,
  idSuffix = "default",
}: LogoProps) {
  const gradId = `logo-grad-${idSuffix}`;
  const height = withTagline ? size * 1.38 : size;
  const width = withTagline ? size * 2.15 : size * 0.87;

  return (
    <svg
      role="img"
      aria-label="vcomputer26"
      width={width}
      height={height}
      viewBox={withTagline ? "0 0 560 360" : "0 0 260 300"}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      className={cn("flex-shrink-0", className)}
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#22D3EE" />
          <stop offset="50%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#8B5CF6" />
        </linearGradient>
      </defs>

      <g transform={withTagline ? "translate(300, 0)" : ""}>
        <g
          stroke={`url(#${gradId})`}
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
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
        <g fill={`url(#${gradId})`}>
          <circle cx="65" cy="50" r="8" />
          <circle cx="115" cy="35" r="9" />
          <circle cx="175" cy="45" r="8" />
          <circle cx="215" cy="75" r="8" />
          <circle cx="50" cy="90" r="7" />
          <circle cx="95" cy="75" r="7" />
          <circle cx="165" cy="90" r="7" />
          <circle cx="75" cy="130" r="8" />
          <circle cx="130" cy="110" r="9" />
          <circle cx="220" cy="130" r="8" />
          <circle cx="60" cy="170" r="7" />
          <circle cx="165" cy="150" r="8" />
          <circle cx="200" cy="175" r="7" />
          <circle cx="110" cy="180" r="8" />
          <circle cx="145" cy="215" r="8" />
          <circle cx="175" cy="250" r="11" />
        </g>
      </g>

      {withTagline && (
        <>
          <text
            x="30"
            y="280"
            fontFamily="var(--font-space-grotesk), system-ui, sans-serif"
            fontSize="38"
            fontWeight="600"
            fill={`url(#${gradId})`}
          >
            Your Vision,
          </text>
          <text
            x="30"
            y="325"
            fontFamily="var(--font-space-grotesk), system-ui, sans-serif"
            fontSize="38"
            fontWeight="600"
            fill={`url(#${gradId})`}
          >
            Our Innovation
          </text>
        </>
      )}
    </svg>
  );
}
