"use client";

import { motion } from "framer-motion";

/**
 * Orbes flottants animés en arrière-plan d'une section.
 * Donne du mouvement et de la profondeur sans alourdir.
 */
export function FloatingOrbs({
  className = "",
}: {
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <motion.div
        className="absolute -top-20 left-1/4 h-72 w-72 rounded-full bg-sky-500/15 blur-3xl"
        animate={{
          x: [0, 30, 0],
          y: [0, -20, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute bottom-0 right-1/4 h-80 w-80 rounded-full bg-violet-500/15 blur-3xl"
        animate={{
          x: [0, -40, 0],
          y: [0, 20, 0],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </div>
  );
}
