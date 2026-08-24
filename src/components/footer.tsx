import Link from "next/link";

import { getSortedArticles } from "@/lib/articles";
import { Separator } from "@/components/ui/separator";
import { Logo } from "@/components/logo";

export function Footer() {
  const articles = getSortedArticles();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-background/60">
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-4">
            <Link href="/" className="flex items-center gap-2.5">
              <Logo size={36} idSuffix="footer" />
              <span className="font-display text-lg font-semibold">
                vcomputer26
              </span>
            </Link>
            <p className="mt-3 text-xs font-medium italic gradient-text">
              Your Vision, Our Innovation.
            </p>
            <p className="mt-4 max-w-xs text-sm text-muted-foreground leading-relaxed">
              Solutions digitales sur mesure : marketing, développement, e-commerce, CRM, IA. On construit, on déploie, on optimise.
            </p>
          </div>

          {/* Services */}
          <div className="md:col-span-5">
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              Services
            </h3>
            <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {articles.map((a) => (
                <li key={a.url}>
                  <Link
                    href={a.url}
                    className="text-sm text-foreground/80 hover:text-sky-300 transition-colors"
                  >
                    {a.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Liens */}
          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              Plus
            </h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link href="/#contact" className="hover:text-sky-300 transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/articles" className="hover:text-sky-300 transition-colors">
                  Tous les services
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="hover:text-sky-300 transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/mentions-legales" className="hover:text-sky-300 transition-colors">
                  Mentions légales
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <Separator className="my-10" />

        <div className="flex flex-col items-center justify-between gap-4 text-xs text-muted-foreground sm:flex-row">
          <p>© {year} vcomputer26. Tous droits réservés.</p>
          <p>Site conçu, développé et déployé par vcomputer26.</p>
        </div>
      </div>
    </footer>
  );
}
