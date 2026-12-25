import type { Metadata } from "next";

import { formats } from "@/lib/accompagnement";
import { breadcrumbSchema, serviceSchema } from "@/lib/seo";
import { fr, manuscrit } from "@/lib/typo";

import { AppelDiagnostic } from "@/components/appel-diagnostic";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Fiche, FicheCorps, FicheTete, Pastille } from "@/components/fiche";
import { JsonLd } from "@/components/json-ld";
import { Methode } from "@/components/methode";

const description =
  "Quatre formats d’accompagnement pour mettre l’IA au travail dans votre entreprise : diagnostic IA & métier, ingénieur déployé dans votre équipe, pilotage de projet, formation aux workflows IA. Une méthode en quatre étapes.";

export const metadata: Metadata = {
  title: "Accompagnement : diagnostic, ingénieur déployé, pilotage, formation",
  description,
  alternates: { canonical: "/accompagnement" },
  openGraph: {
    title: "Accompagnement · vcomputer26",
    description,
    url: "/accompagnement",
  },
};

export default function AccompagnementPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Accueil", url: "/" },
            { name: "Accompagnement", url: "/accompagnement" },
          ]),
          ...formats.map((format) =>
            serviceSchema({
              name: format.titre,
              description: format.resume,
              url: `/accompagnement#${format.id}`,
            }),
          ),
        ]}
      />

      <div className="wrap pb-24 pt-8 sm:pt-10 xl:pb-32">
        <Breadcrumbs items={[{ name: "Accompagnement" }]} />

        <header className="rails mt-8 items-end gap-y-6">
          <h1 className="t-display sm:col-span-2 xl:col-span-3">
            Quatre formats d&rsquo;accompagnement, une seule méthode.
          </h1>
          <p className="t-chapo max-w-[46ch] sm:col-span-2 xl:col-span-1 xl:pb-2">
            Un avis avant d&rsquo;investir, un ingénieur dans votre équipe,
            quelqu&rsquo;un pour tenir le projet, ou une équipe formée&nbsp;:
            vous choisissez le niveau d&rsquo;engagement.
          </p>
        </header>

        <nav aria-label="Aller à un format" className="mt-8">
          <ul className="flex flex-wrap gap-x-6 gap-y-3">
            {formats.map((format) => (
              <li key={format.id}>
                <a
                  href={`#${format.id}`}
                  className="inline-flex items-center gap-2 font-bold underline decoration-encre/40 underline-offset-4 chasse-action hover:decoration-encre"
                >
                  <Pastille couleur={format.couleur} />
                  {format.court}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#methode"
                className="font-bold underline decoration-encre/40 underline-offset-4 chasse-action hover:decoration-encre"
              >
                La méthode
              </a>
            </li>
          </ul>
        </nav>

        <div className="mt-12 flex flex-col gap-12 xl:mt-16 xl:gap-16">
          {formats.map((format) => (
            <Fiche
              key={format.id}
              as="section"
              id={format.id}
              aria-labelledby={`titre-${format.id}`}
              papier={format.couleur}
              large
              className="scroll-mt-28"
            >
              <FicheTete className="flex-col !items-start gap-1 sm:flex-row sm:!items-baseline sm:gap-6">
                <h2
                  id={`titre-${format.id}`}
                  className="t-tete text-[1.55rem] sm:text-[1.85rem]"
                >
                  {format.titre}
                </h2>
                <p className="font-semibold leading-snug chasse-action sm:ml-auto sm:text-right">
                  {format.role}
                </p>
              </FicheTete>
              <FicheCorps>
                <div className="grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2 xl:grid-cols-4">
                  <div>
                    <h3 className="t-label text-encre/75">Vous vous dites</h3>
                    <p className="t-main mt-2 text-[1.5rem] leading-[1.2]">
                      {manuscrit(format.voix)}
                    </p>
                    <p className="mt-5 leading-relaxed">{fr(format.resume)}</p>
                  </div>
                  <Liste titre="C’est pour vous si" items={format.pourQui} />
                  <Liste titre="Ce qu’on fait" items={format.ceQuOnFait} />
                  <Liste titre="Vous repartez avec" items={format.livrables} />
                </div>
              </FicheCorps>
            </Fiche>
          ))}
        </div>

        <section
          id="methode"
          aria-labelledby="titre-methode"
          className="mt-24 scroll-mt-28 xl:mt-36"
        >
          <div className="rails items-end gap-y-5">
            <h2 id="titre-methode" className="t-titre sm:col-span-2 xl:col-span-3">
              La méthode&nbsp;: quatre étapes, quel que soit le format
            </h2>
            <p className="max-w-[56ch] sm:col-span-2 xl:col-span-1">
              Un diagnostic s&rsquo;arrête après le cadrage. Une mission
              d&rsquo;intégration va jusqu&rsquo;à la transmission. L&rsquo;ordre,
              lui, ne change pas&nbsp;: le métier d&rsquo;abord, l&rsquo;outil
              ensuite.
            </p>
          </div>
          <Methode className="mt-10 xl:mt-12" />
          <p className="mt-10 max-w-[58ch]">
            <strong className="font-bold">Le bon pour accord.</strong> Le
            cadrage se termine par une feuille de route chiffrée. Rien ne
            démarre tant que vous ne l&rsquo;avez pas validée&nbsp;: vous savez
            ce qui sera fait, dans quel ordre et pour quel résultat attendu.
          </p>
        </section>

        <AppelDiagnostic
          className="mt-24 xl:mt-32"
          titre="Vous ne savez pas quel format choisir ?"
          texte="Pas besoin de trancher seul. Décrivez votre situation : on vous dit lequel convient, et pourquoi."
          lien={{ label: "Voir nos expertises", href: "/articles" }}
        />
      </div>
    </>
  );
}

function Liste({ titre, items }: { titre: string; items: string[] }) {
  return (
    <div>
      <h3 className="t-label text-encre/75">{titre}</h3>
      <ul className="mt-3 flex list-[square] flex-col gap-2.5 pl-5 leading-snug marker:text-encre/60">
        {items.map((item) => (
          <li key={item}>{fr(item)}</li>
        ))}
      </ul>
    </div>
  );
}
