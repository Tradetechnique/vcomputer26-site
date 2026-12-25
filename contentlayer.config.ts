import { defineDocumentType, makeSource } from "contentlayer2/source-files";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";

import { fr } from "./src/lib/typo";

interface NoeudMarkdown {
  type: string;
  value?: string;
  children?: NoeudMarkdown[];
}

/**
 * Typographie française dans le corps des pages : pose les espaces insécables
 * avant : ; ? ! pour qu'un signe ne se retrouve jamais seul en début de ligne.
 * Le code (blocs et extraits) n'est pas touché.
 */
function remarkTypoFr() {
  const parcourir = (noeud: NoeudMarkdown): void => {
    if (noeud.type === "code" || noeud.type === "inlineCode") return;
    if (noeud.type === "text" && typeof noeud.value === "string") {
      noeud.value = fr(noeud.value);
    }
    noeud.children?.forEach(parcourir);
  };
  return (arbre: NoeudMarkdown) => parcourir(arbre);
}

export const Article = defineDocumentType(() => ({
  name: "Article",
  filePathPattern: `articles/**/*.mdx`,
  contentType: "mdx",
  fields: {
    title: { type: "string", required: true },
    /** Résumé pour Google et les réseaux (balises meta). Pas affiché sur le site. */
    description: { type: "string", required: true },
    /**
     * Le problème du client, comme il l'écrirait à la main sur une fiche
     * (court, à la première personne, sans point final). Affiché en tête de
     * la page et sur les fiches qui y mènent.
     */
    problem: { type: "string", required: true },
    /** Libellé court : menu, planning des expertises, pied de page. */
    navTitle: { type: "string", required: true },
    /** Métier auquel l'expertise est rattachée (cf. src/lib/domains.ts). */
    domain: {
      type: "enum",
      options: ["vendre", "clients", "piloter", "ia"],
      required: true,
    },
    order: { type: "number", required: false, default: 0 },
    publishedAt: { type: "string", required: false },
    cta: { type: "string", required: false },
    ctaUrl: { type: "string", required: false },
  },
  computedFields: {
    slug: {
      type: "string",
      resolve: (doc) => doc._raw.flattenedPath.replace(/^articles\//, ""),
    },
    url: {
      type: "string",
      resolve: (doc) =>
        `/articles/${doc._raw.flattenedPath.replace(/^articles\//, "")}`,
    },
  },
}));

export default makeSource({
  contentDirPath: "src/content",
  documentTypes: [Article],
  mdx: {
    remarkPlugins: [remarkGfm, remarkTypoFr],
    rehypePlugins: [rehypeSlug, [rehypePrettyCode, { theme: "github-light" }]],
  },
});
