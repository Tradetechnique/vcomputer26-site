/**
 * Typographie française : pose les espaces insécables que le clavier oublie,
 * pour qu'un signe ne se retrouve jamais seul en début de ligne :
 * - avant : ; ? ! et à l'intérieur des guillemets ;
 * - entre un nombre et son unité (200 €, 60 %, 48 h) ;
 * - entre les tranches d'un grand nombre (1 500).
 */
export function fr(text: string): string {
  return text
    .replace(/ ([:;?!»])/g, "\u00A0$1")
    .replace(/« /g, "«\u00A0")
    .replace(/(\d) (?=\d{3}(?!\d))/g, "$1\u00A0")
    .replace(/(\d) (€|%|h(?![a-zà-ÿ]))/gi, "$1\u00A0$2");
}

/**
 * Texte écrit à la main (titres de dossier, voix du client).
 * Dans la police manuscrite, l'apostrophe typographique laisse un blanc
 * après elle : on y garde l'apostrophe droite, plus serrée.
 */
export function manuscrit(text: string): string {
  return fr(text).replace(/\u2019/g, "'");
}
