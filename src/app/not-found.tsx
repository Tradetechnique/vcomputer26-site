import Link from "next/link";
import { ArrowLeft, Home, Search } from "lucide-react";

import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="relative min-h-[70vh] overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-0 mesh-bg animate-gradient-pan opacity-50"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-background to-transparent"
      />

      <div className="container relative mx-auto flex min-h-[70vh] flex-col items-center justify-center px-6 py-20 text-center">
        <p className="font-display text-7xl font-bold gradient-text sm:text-9xl">
          404
        </p>
        <h1 className="mt-6 font-display text-2xl font-bold tracking-tight sm:text-4xl">
          Cette page n&apos;existe pas
        </h1>
        <p className="mt-4 max-w-md text-muted-foreground">
          La ressource que vous cherchez a peut-être été déplacée, renommée ou n&apos;a jamais existé. Revenons à l&apos;essentiel.
        </p>

        <div className="mt-10 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:gap-4">
          <Button size="lg" variant="gradient" asChild>
            <Link href="/">
              <Home className="mr-2 h-4 w-4" />
              Retour à l&apos;accueil
            </Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link href="/articles">
              <Search className="mr-2 h-4 w-4" />
              Voir tous les services
            </Link>
          </Button>
        </div>

        <Link
          href="/#contact"
          className="mt-10 inline-flex items-center text-sm text-sky-400 hover:text-sky-300 transition-colors"
        >
          <ArrowLeft className="mr-1.5 h-4 w-4" />
          Ou contactez-nous directement
        </Link>
      </div>
    </section>
  );
}
