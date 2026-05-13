/**
 * Grille décorative subtile en arrière-plan de sections.
 * SVG pattern, aria-hidden, ne dégrade pas les perfs.
 */
export function DecorativeGrid({
  className = "",
  fade = true,
}: {
  className?: string;
  fade?: boolean;
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <svg
        className="absolute inset-0 h-full w-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="deco-grid"
            width="40"
            height="40"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 40 0 L 0 0 0 40"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.5"
            />
          </pattern>
          {fade && (
            <radialGradient id="deco-grid-fade" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="white" stopOpacity="0.5" />
              <stop offset="100%" stopColor="white" stopOpacity="0" />
            </radialGradient>
          )}
          <mask id="deco-grid-mask">
            <rect
              width="100%"
              height="100%"
              fill={fade ? "url(#deco-grid-fade)" : "white"}
            />
          </mask>
        </defs>
        <rect
          width="100%"
          height="100%"
          fill="url(#deco-grid)"
          mask="url(#deco-grid-mask)"
          className="text-white/10"
        />
      </svg>
    </div>
  );
}
