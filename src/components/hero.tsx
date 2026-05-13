"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { HeroIllustration } from "@/components/hero-illustration";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Mesh background animé */}
      <div
        aria-hidden="true"
        className="absolute inset-0 mesh-bg animate-gradient-pan opacity-70"
      />

      {/* Orbe flou décoratif côté droit */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="pointer-events-none absolute -right-32 top-20 hidden h-[420px] w-[420px] rounded-full bg-violet-500/20 blur-3xl lg:block"
      />
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
        className="pointer-events-none absolute -left-40 bottom-0 hidden h-[360px] w-[360px] rounded-full bg-sky-500/20 blur-3xl lg:block"
      />

      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-background to-transparent"
      />

      <div className="container relative mx-auto grid grid-cols-1 items-center gap-12 px-6 py-24 sm:py-28 lg:grid-cols-12 lg:py-36">
        {/* Texte (à gauche en desktop) */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="flex flex-col items-center text-center lg:col-span-7 lg:items-start lg:text-left"
        >
          <motion.div variants={item}>
            <Badge variant="gradient" className="mb-6 px-4 py-1.5">
              <Sparkles className="mr-2 h-3.5 w-3.5" />
              Your Vision, Our Innovation
            </Badge>
          </motion.div>

          <motion.h1
            variants={item}
            className="font-display text-4xl font-bold leading-[1.1] tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-[4.25rem]"
          >
            vcomputer26 —{" "}
            <span className="gradient-text">Vos solutions digitales sur mesure</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-6 max-w-2xl text-base text-muted-foreground sm:text-lg md:text-xl"
          >
            De la stratégie marketing au développement, en passant par l&apos;IA et
            l&apos;automatisation : on construit, on déploie, on optimise.
          </motion.p>

          <motion.div
            variants={item}
            className="mt-10 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:gap-4"
          >
            <Button size="lg" variant="gradient" asChild>
              <Link href="#services">
                Découvrir nos services
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="#contact">Nous contacter</Link>
            </Button>
          </motion.div>
        </motion.div>

        {/* Illustration animée (à droite en desktop, en haut sinon) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          className="relative mx-auto aspect-square w-full max-w-md lg:col-span-5 lg:max-w-none order-first lg:order-last"
        >
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-sky-500/10 via-transparent to-violet-500/10 blur-2xl" />
          <div className="relative h-full w-full">
            <HeroIllustration />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
