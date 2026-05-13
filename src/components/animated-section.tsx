"use client";

import { motion, type MotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

interface AnimatedSectionProps
  extends Omit<React.HTMLAttributes<HTMLElement>, keyof MotionProps> {
  delay?: number;
  as?: "section" | "div" | "article";
  children: React.ReactNode;
}

export function AnimatedSection({
  delay = 0,
  as = "section",
  className,
  children,
  ...props
}: AnimatedSectionProps) {
  const MotionTag =
    as === "section" ? motion.section : as === "article" ? motion.article : motion.div;

  return (
    <MotionTag
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, ease: "easeOut", delay }}
      className={cn(className)}
      {...props}
    >
      {children}
    </MotionTag>
  );
}
