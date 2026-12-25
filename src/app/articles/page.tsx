import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { getDomainGroups } from "@/lib/domains";
import { breadcrumbSchema } from "@/lib/seo";
import { fr, manuscrit } from "@/lib/typo";

import { AppelDiagnostic } from "@/components/appel-diagnostic";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ficheClass } from "@/components/fiche";
import { JsonLd } from "@/components/json-ld";

const description =
  "Les expertises de vcomputer26, rangées par métier : vendre en ligne, trouver des clients, piloter l’activité, IA et automatisation. Pour chacune : le problème, ce que l’IA change, comment on intervient.";

export const metadata: Metadata = {
  title: "Expertises : e-commerce, publicité, ERP, CRM et IA",
  description,
  alternates: { canonical: "/articles" },
  openGraph: {
    title: "Expertises · vcomputer26",
    description,
    url: "/articles",
  },
};

export default function ArticlesIndexPage() {
  const groupes = getDomainGroups();

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Accueil", url: "/" },
          { name: "Expertises", url: "/articles" },
        ])}
      />

      <div className="wrap pb-24 pt-8 sm:pt-10 xl:pb-32">
        <Breadcrumbs items={[{ name: "Expertises" }]} />

        <header className="rails mt-8 items-end gap-y-6">
          <h1 className="t-display sm:col-span-2 xl:col-span-3">
            Nos expertises, rangées par métier.
          </h1>
          <p className="t-chapo max-w-[46ch] sm:col-span-2 xl:col-span-1 xl:pb-2">
            On ne part pas de l&rsquo;outil, on part de ce que vous cherchez à
            faire. Chaque fiche suit le même plan&nbsp;: le problème, ce que
            l&rsquo;IA change, comment on intervient.
          </p>
        </header>

        {/*
          Le même planning que sur l'accueil : un rail par métier, son
          étiquette, ses fiches, puis les fentes libres. Ici chaque fiche est
          tirée : on lit le problème du client sous le nom de l'expertise.
        */}
        <div className="rails planning-montants mt-12 gap-y-12 xl:mt-16">
          {groupes.map((groupe) => (
            <section
              key={groupe.key}
              id={groupe.key}
              aria-labelledby={`metier-${groupe.key}`}
              className="flex scroll-mt-28 flex-col"
            >
              <h2 id={`metier-${groupe.key}`} className="etiquette self-start">
                {groupe.label}
              </h2>
              <p className="mt-3 text-[0.95rem] leading-snug text-encre/85 xl:min-h-[3.2em]">
                {fr(groupe.resume)}
              </p>

              <ul className="casier mt-4 gap-4">
                {groupe.articles.map((article) => (
                  <li
                    key={article.url}
                    className={ficheClass("blanc", { lien: true })}
                  >
                    <div className="fiche-tete">
                      <h3 className="chasse-label flex-1 text-[1.1rem] font-extrabold leading-tight">
                        {article.navTitle}
                      </h3>
                    </div>
                    <div className="fiche-corps flex flex-col">
                      <p className="t-main">{manuscrit(article.problem)}</p>
                      <Link
                        href={article.url}
                        className="chasse-action mt-4 inline-flex items-center gap-1.5 text-[0.95rem] font-bold underline decoration-cavalier decoration-2 underline-offset-4 after:absolute after:inset-0 hover:text-cavalier-fonce"
                      >
                        Lire la fiche
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="fentes hidden sm:block" aria-hidden="true" />
            </section>
          ))}
        </div>

        <AppelDiagnostic
          className="mt-24 xl:mt-32"
          titre="Votre sujet n’entre dans aucune case ?"
          texte="Les expertises se croisent presque toujours : une boutique, un ERP et de la publicité partagent les mêmes données. Racontez-nous votre situation, on fait le tri."
          lien={{ label: "Voir les quatre formats", href: "/accompagnement" }}
        />
      </div>
    </>
  );
}
