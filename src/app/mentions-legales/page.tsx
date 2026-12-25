import type { Metadata } from "next";

import { Breadcrumbs } from "@/components/breadcrumbs";

export const metadata: Metadata = {
  title: "Mentions légales",
  description:
    "Mentions légales du site vcomputer26. Éditeur, hébergeur, propriété intellectuelle, données personnelles.",
  alternates: { canonical: "/mentions-legales" },
  robots: { index: true, follow: true },
};

export default function MentionsLegalesPage() {
  return (
    <div className="wrap pb-24 pt-8 sm:pt-10 xl:pb-32">
      <Breadcrumbs items={[{ name: "Mentions légales" }]} />

      <h1 className="t-titre mt-8">Mentions légales</h1>
      <p className="mt-4 text-encre/80">
        Dernière mise à jour : {new Date().toLocaleDateString("fr-FR")}
      </p>

      <div className="feuille mt-10 max-w-[52rem] px-6 py-8 sm:px-10 sm:py-12 xl:px-16 xl:py-14">
        <div className="prose-article">
          <h2>Éditeur du site</h2>
          <p>
            <strong>vcomputer26</strong>
            <br />
            6 avenue roland garros, 13009 Marseille
            <br />
            SIRET : 50029142200037
            <br />
            Email : <a href="mailto:contact@vcomputer26.com">contact@vcomputer26.com</a>
          </p>
          <p>
            Directeur de la publication : Victor Trabelsi
          </p>

          <h2>Hébergeur</h2>
          <p>
            Le site est hébergé par <strong>Vercel Inc.</strong>
            <br />
            440 N Barranca Avenue #4133, Covina, CA 91723, USA
            <br />
            <a
              href="https://vercel.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              vercel.com
            </a>
          </p>

          <h2>Propriété intellectuelle</h2>
          <p>
            L&rsquo;ensemble du contenu de ce site (textes, images, logo, code source, identité visuelle) est la propriété exclusive de vcomputer26, sauf mention contraire. Toute reproduction, représentation, modification, publication, adaptation totale ou partielle des éléments du site, quel que soit le moyen ou le procédé utilisé, est interdite sans autorisation écrite préalable.
          </p>

          <h2>Données personnelles</h2>
          <p>
            Les données collectées via le formulaire de contact (nom, email, téléphone, société, message) sont utilisées exclusivement pour répondre à vos demandes. Elles ne sont ni revendues, ni partagées avec des tiers à des fins commerciales.
          </p>
          <p>
            Conformément à la loi « Informatique et Libertés » du 6 janvier 1978 modifiée et au Règlement Général sur la Protection des Données (RGPD), vous disposez d&rsquo;un droit d&rsquo;accès, de rectification, d&rsquo;effacement, de limitation, de portabilité et d&rsquo;opposition aux données vous concernant. Pour exercer ces droits, contactez-nous à <a href="mailto:contact@vcomputer26.com">contact@vcomputer26.com</a>.
          </p>

          <h2>Cookies</h2>
          <p>
            Ce site n&rsquo;utilise pas de cookies de suivi ou publicitaires. Seuls des cookies techniques strictement nécessaires au fonctionnement du site peuvent être déposés.
          </p>

          <h2>Liens externes</h2>
          <p>
            Ce site peut contenir des liens vers des sites tiers (notamment via des programmes de partenariat). vcomputer26 ne peut être tenu responsable du contenu ou des pratiques de ces sites tiers.
          </p>

          <h2>Droit applicable</h2>
          <p>
            Les présentes mentions légales sont soumises au droit français. Tout litige relatif au site sera soumis aux tribunaux compétents.
          </p>
        </div>
      </div>
    </div>
  );
}
