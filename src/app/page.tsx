import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { dossiersExemples, etapes, formats } from "@/lib/accompagnement";
import { getDomainGroups } from "@/lib/domains";
import { getFeaturedProjects } from "@/lib/projects";
import { organizationSchema, websiteSchema } from "@/lib/seo";
import { fr, manuscrit } from "@/lib/typo";

import { ContactForm } from "@/components/contact-form";
import { Fiche, FicheCorps, FicheTete, ficheClass } from "@/components/fiche";
import { JsonLd } from "@/components/json-ld";
import { Methode } from "@/components/methode";
import { PlanningBoard } from "@/components/planning-board";
import { ProjectTeaser } from "@/components/project-card";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

// Ce que l'IA sait déjà faire, et ce qu'il faut lui apporter pour qu'elle
// serve à quelque chose dans une entreprise donnée.
const acquis = [
  "Écrire du code",
  "Rédiger et traduire",
  "Résumer des documents",
  "Analyser des chiffres",
];

const apports = [
  "Vos données",
  "Vos règles métier",
  "Vos outils",
  "Une méthode pour vos équipes",
];

const lienTexte =
  "inline-flex items-center gap-1.5 font-bold underline decoration-cavalier decoration-2 underline-offset-4 chasse-action hover:text-cavalier-fonce";

export default function HomePage() {
  const colonnes = etapes.map((etape) => ({
    id: etape.id,
    numero: etape.numero,
    titre: etape.titre,
    dossiers: dossiersExemples.filter((d) => d.etape === etape.id),
  }));
  const legende = formats.map((f) => ({
    id: f.id,
    couleur: f.couleur,
    court: f.court,
  }));
  const groupes = getDomainGroups();
  const cas = getFeaturedProjects();

  return (
    <>
      <JsonLd data={[organizationSchema(), websiteSchema()]} />

      {/* Promesse */}
      <section className="wrap pt-10 sm:pt-14 xl:pt-16">
        <div className="rails items-end gap-y-6">
          <h1 className="t-display t-display--affiche sm:col-span-2 xl:col-span-3">
            On met l&rsquo;IA au travail dans votre entreprise.
          </h1>
          <div className="sm:col-span-2 xl:col-span-1 xl:pb-2">
            <p className="t-chapo max-w-[46ch]">
              Un ingénieur à la fois technique et métier rejoint votre équipe,
              comprend votre activité et branche l&rsquo;IA sur vos outils
              existants.
            </p>
            <Button asChild size="lg" className="mt-6 w-full sm:w-auto xl:w-full">
              <Link href="#contact">Demander un diagnostic</Link>
            </Button>
            <p className="mt-3 text-[0.925rem] text-encre/80">
              Une feuille de route concrète sous 48&nbsp;h.
            </p>
          </div>
        </div>
      </section>

      {/* Le planning */}
      <section
        aria-labelledby="titre-planning"
        className="wrap mt-10 sm:mt-12 xl:mt-14"
      >
        <h2 id="titre-planning" className="sr-only">
          Exemples de dossiers sur le planning
        </h2>
        <PlanningBoard
          colonnes={colonnes}
          formats={legende}
          ouverteParDefaut="commandes"
        />
      </section>

      {/* Constat */}
      <section className="wrap mt-24 xl:mt-36">
        <div className="rails">
          <h2 className="t-titre sm:col-span-2 xl:col-span-3">
            Tout le monde a accès aux mêmes outils d&rsquo;IA. La différence se
            joue ailleurs.
          </h2>
        </div>
        <div className="rails mt-8 xl:mt-10">
          <div className="sm:col-span-2">
            <p className="t-chapo max-w-[52ch]">
              Les agents IA écrivent du code, rédigent, traduisent, analysent.
              La technique seule ne distingue plus personne.
            </p>
            <p className="mt-5 max-w-[58ch]">
              Ce qui fait la différence, c&rsquo;est de savoir où l&rsquo;IA
              rapporte dans votre activité, de la brancher sur vos données et
              vos outils, et d&rsquo;apprendre à vos équipes à s&rsquo;en servir.
              C&rsquo;est ce travail qu&rsquo;on fait avec vous.
            </p>
          </div>

          <div>
            <h3 className="etiquette">Ce que l&rsquo;IA fait déjà très bien</h3>
            <ul className="casier mt-3">
              {acquis.map((item) => (
                <li key={item} className={ficheClass("gris")}>
                  <span className="fiche-tete font-semibold chasse-action">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="etiquette etiquette--encre">
              Ce qu&rsquo;il faut lui apporter
            </h3>
            <ul className="casier mt-3">
              {apports.map((item) => (
                <li key={item} className={ficheClass("blanc")}>
                  <span className="fiche-tete font-extrabold chasse-label">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Les quatre formats */}
      <section
        id="formats"
        aria-labelledby="titre-formats"
        className="wrap mt-24 xl:mt-36"
      >
        <div className="rails items-end gap-y-5">
          <h2 id="titre-formats" className="t-titre sm:col-span-2 xl:col-span-3">
            Quatre façons de travailler avec nous
          </h2>
          <p className="max-w-[56ch] sm:col-span-2 xl:col-span-1">
            Du premier avis à l&rsquo;ingénieur intégré dans votre équipe. Les
            formats se combinent&nbsp;: un diagnostic peut déboucher sur une
            mission d&rsquo;intégration, puis sur une formation.
          </p>
        </div>

        <div className="rails planning-montants mt-8 xl:mt-10">
          {formats.map((format) => (
            <Fiche key={format.id} as="article" papier={format.couleur} lien>
              <FicheTete className="min-h-[5.25rem]">
                <h3 className="t-tete">{format.titre}</h3>
              </FicheTete>
              <FicheCorps className="flex flex-col">
                <p className="t-label text-encre/75">Vous vous dites</p>
                <p className="t-main mt-2">{manuscrit(format.voix)}</p>
                <p className="mt-5 text-[0.975rem] leading-snug">
                  {fr(format.resume)}
                </p>
                <Link
                  href={`/accompagnement#${format.id}`}
                  className="mt-auto inline-flex items-center gap-1.5 pt-6 font-bold underline decoration-encre/50 underline-offset-4 chasse-action after:absolute after:inset-0 hover:decoration-encre"
                >
                  Voir ce format
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </FicheCorps>
            </Fiche>
          ))}
        </div>
      </section>

      {/* La méthode */}
      <section
        id="methode"
        aria-labelledby="titre-methode"
        className="wrap mt-24 xl:mt-36"
      >
        <div className="rails items-end gap-y-5">
          <h2 id="titre-methode" className="t-titre sm:col-span-2 xl:col-span-3">
            Une méthode en quatre étapes, la même pour chaque dossier
          </h2>
          <p className="max-w-[56ch] sm:col-span-2 xl:col-span-1">
            On commence toujours par votre métier, jamais par l&rsquo;outil.
            Entre le cadrage et l&rsquo;intégration, un bon pour accord&nbsp;:
            rien ne démarre tant que vous n&rsquo;avez pas validé la feuille de
            route.
          </p>
        </div>
        <Methode className="mt-10 xl:mt-12" />
        <p className="mt-10">
          <Link href="/accompagnement#methode" className={lienTexte}>
            Voir la méthode en détail
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </p>
      </section>

      {/* Les expertises, rangées par métier */}
      <section
        id="expertises"
        aria-labelledby="titre-expertises"
        className="wrap mt-24 xl:mt-36"
      >
        <div className="rails items-end gap-y-5">
          <h2
            id="titre-expertises"
            className="t-titre sm:col-span-2 xl:col-span-3"
          >
            Nos expertises, rangées par métier
          </h2>
          <p className="max-w-[56ch] sm:col-span-2 xl:col-span-1">
            On ne part pas de l&rsquo;outil, on part de ce que vous cherchez à
            faire. Chaque fiche détaille le problème, ce que l&rsquo;IA change
            et la façon dont on intervient.
          </p>
        </div>

        <div className="rails planning-montants mt-8 max-sm:gap-y-10 xl:mt-10">
          {groupes.map((groupe) => (
            <div key={groupe.key} className="flex flex-col">
              <h3 className="etiquette self-start">{groupe.label}</h3>
              <p className="mt-3 min-h-[3.2em] text-[0.95rem] leading-snug text-encre/85">
                {fr(groupe.resume)}
              </p>
              <ul className="casier mt-4">
                {groupe.articles.map((article) => (
                  <li key={article.url} className={ficheClass("blanc", { lien: true })}>
                    <Link href={article.url} className="fiche-tete">
                      <span className="flex-1 font-extrabold leading-tight chasse-label">
                        {article.navTitle}
                      </span>
                      <ArrowRight
                        className="h-4 w-4 shrink-0"
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="fentes hidden sm:block" aria-hidden="true" />
            </div>
          ))}
        </div>
      </section>

      {/* Cas clients */}
      <section
        id="cas-clients"
        aria-labelledby="titre-cas"
        className="wrap mt-24 xl:mt-36"
      >
        <div className="rails items-end gap-y-5">
          <h2 id="titre-cas" className="t-titre sm:col-span-2 xl:col-span-3">
            Des dossiers déjà traités
          </h2>
          <p className="max-w-[56ch] sm:col-span-2 xl:col-span-1">
            120+ projets livrés, 80+ clients accompagnés, 10+ ans
            d&rsquo;expérience. En voici quatre.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:mt-10">
          {cas.map((project) => (
            <ProjectTeaser key={project.slug} project={project} />
          ))}
        </div>

        <p className="mt-8">
          <Link href="/portfolio" className={lienTexte}>
            Voir tous les cas clients
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </p>
      </section>

      {/* Contact */}
      <section
        id="contact"
        aria-labelledby="titre-contact"
        className="wrap mb-24 mt-24 xl:mb-32 xl:mt-36"
      >
        <div className="rails items-start gap-y-8">
          <div className="sm:col-span-2 xl:sticky xl:top-28">
            <h2 id="titre-contact" className="t-titre">
              Demander un diagnostic
            </h2>
            <p className="t-chapo mt-6 max-w-[44ch]">
              Dites-nous où vous en êtes et ce que vous voulez accomplir. On
              vous propose une feuille de route concrète sous 48&nbsp;h.
            </p>
            <p className="mt-6 max-w-[44ch]">
              Vous préférez écrire directement&nbsp;?{" "}
              <a
                href="mailto:contact@vcomputer26.com"
                className="font-bold underline decoration-cavalier decoration-2 underline-offset-4 hover:text-cavalier-fonce"
              >
                contact@vcomputer26.com
              </a>
            </p>
          </div>
          <div className="sm:col-span-2">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
