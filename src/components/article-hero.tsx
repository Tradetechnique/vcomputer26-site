"use client";

import { motion } from "framer-motion";
import {
  TrendingUp,
  Globe,
  LayoutGrid,
  ShoppingBag,
  Package,
  Store,
  Code2,
  Target,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  TrendingUp,
  Globe,
  LayoutGrid,
  ShoppingBag,
  Package,
  Store,
  Code2,
  Target,
  Sparkles,
};

interface ArticleHeroProps {
  title: string;
  description: string;
  icon?: string;
}

/**
 * Bannière haute de page article : grosse icône avec halo, gradient,
 * fond mesh animé. Donne de la chair à la page sans alourdir.
 */
export function ArticleHero({ title, description, icon }: ArticleHeroProps) {
  const Icon = icon ? iconMap[icon] : undefined;

  return (
    <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02] backdrop-blur-md p-8 sm:p-12 mb-12">
      {/* Mesh background */}
      <div className="absolute inset-0 mesh-bg animate-gradient-pan opacity-40" />
      <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />

      {/* Orbe décoratif */}
      <motion.div
        aria-hidden="true"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-violet-500/20 blur-3xl"
      />

      <div className="relative flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:gap-8">
        {Icon && (
          <motion.div
            initial={{ scale: 0.6, opacity: 0, rotate: -8 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
            className="relative flex h-20 w-20 flex-shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500/30 to-violet-500/30 ring-1 ring-white/15 shadow-2xl shadow-violet-500/20 sm:h-24 sm:w-24"
          >
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-sky-400/20 to-violet-400/20 blur-md" />
            <Icon
              className="relative h-10 w-10 text-sky-300 sm:h-12 sm:w-12"
              aria-hidden="true"
              strokeWidth={1.8}
            />
          </motion.div>
        )}

        <div className="flex-1">
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.2 }}
            className="font-display text-3xl font-bold leading-[1.1] tracking-tight sm:text-4xl md:text-5xl"
          >
            {title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.3 }}
            className="mt-4 text-base text-muted-foreground leading-relaxed sm:text-lg"
          >
            {description}
          </motion.p>
        </div>
      </div>
    </div>
  );
}
