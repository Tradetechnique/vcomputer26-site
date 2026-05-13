"use client";

import { motion } from "framer-motion";

/**
 * Illustration animée du hero : un réseau de neurones tech qui pulse.
 * Echo direct du logo. Les nœuds pulsent à des rythmes différents,
 * les connexions tracent à l'apparition. Décoratif (aria-hidden).
 */
export function HeroIllustration() {
  const lines = [
    "M 65 50 L 115 35 L 175 45 L 215 75 L 220 130 L 200 175 L 175 210 L 175 250",
    "M 50 90 L 95 75 L 115 35",
    "M 50 90 L 75 130 L 60 170",
    "M 75 130 L 130 110 L 175 45",
    "M 130 110 L 165 90 L 215 75",
    "M 130 110 L 165 150 L 220 130",
    "M 60 170 L 110 180 L 130 110",
    "M 110 180 L 145 215 L 200 175",
    "M 60 170 L 95 75",
  ];

  const nodes = [
    { cx: 65, cy: 50, r: 8 },
    { cx: 115, cy: 35, r: 10 },
    { cx: 175, cy: 45, r: 8 },
    { cx: 215, cy: 75, r: 8 },
    { cx: 50, cy: 90, r: 7 },
    { cx: 95, cy: 75, r: 7 },
    { cx: 165, cy: 90, r: 7 },
    { cx: 75, cy: 130, r: 8 },
    { cx: 130, cy: 110, r: 10 },
    { cx: 220, cy: 130, r: 8 },
    { cx: 60, cy: 170, r: 7 },
    { cx: 165, cy: 150, r: 8 },
    { cx: 200, cy: 175, r: 7 },
    { cx: 110, cy: 180, r: 8 },
    { cx: 145, cy: 215, r: 8 },
    { cx: 175, cy: 250, r: 12 },
  ];

  return (
    <svg
      viewBox="0 0 260 300"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      className="h-full w-full"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="heroIlluGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#22D3EE" />
          <stop offset="50%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#8B5CF6" />
        </linearGradient>
        <filter id="heroGlow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Lignes : tracé animé à l'apparition */}
      <g
        stroke="url(#heroIlluGrad)"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      >
        {lines.map((d, i) => (
          <motion.path
            key={i}
            d={d}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.7 }}
            transition={{
              duration: 1.8,
              delay: 0.4 + i * 0.15,
              ease: "easeOut",
            }}
          />
        ))}
      </g>

      {/* Nœuds : apparition + pulse continu */}
      <g fill="url(#heroIlluGrad)" filter="url(#heroGlow)">
        {nodes.map((n, i) => (
          <motion.circle
            key={i}
            cx={n.cx}
            cy={n.cy}
            r={n.r}
            initial={{ scale: 0, opacity: 0 }}
            animate={{
              scale: [0, 1.15, 1, 1.08, 1],
              opacity: [0, 1, 0.85, 1, 0.85],
            }}
            transition={{
              scale: {
                duration: 3.5 + (i % 3) * 0.4,
                delay: 0.6 + i * 0.08,
                repeat: Infinity,
                repeatType: "reverse",
                ease: "easeInOut",
              },
              opacity: {
                duration: 3.5 + (i % 3) * 0.4,
                delay: 0.6 + i * 0.08,
                repeat: Infinity,
                repeatType: "reverse",
                ease: "easeInOut",
              },
            }}
            style={{ transformOrigin: `${n.cx}px ${n.cy}px` }}
          />
        ))}
      </g>
    </svg>
  );
}
