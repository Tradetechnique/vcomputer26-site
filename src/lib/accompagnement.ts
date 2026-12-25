/**
 * L'offre : quatre formats d'accompagnement et une méthode en quatre étapes.
 * Source unique pour l'accueil, la page /accompagnement et le formulaire.
 *
 * Chaque format a sa couleur de fiche sur le planning. La couleur est un
 * code, pas un décor : elle ne sert qu'à désigner ce format.
 */

export type FicheCouleur = "jaune" | "bleu" | "rose" | "vert";

export interface Format {
  /** Ancre sur /accompagnement (ex. /accompagnement#diagnostic). */
  id: string;
  couleur: FicheCouleur;
  titre: string;
  /** Nom court pour la légende du planning et les listes. */
  court: string;
  /** Le rôle tenu, dit en une ligne. */
  role: string;
  resume: string;
  /** Ce que dit le client quand ce format est le bon. */
  voix: string;
  pourQui: string[];
  ceQuOnFait: string[];
  livrables: string[];
}

export const formats: Format[] = [
  {
    id: "diagnostic",
    couleur: "jaune",
    titre: "Diagnostic IA & métier",
    court: "Diagnostic",
    role: "Le conseil, avant tout achat d’outil.",
    resume:
      "On passe votre activité au crible pour trouver où l’IA fait gagner du temps ou des ventes, et où elle n’apporte rien.",
    voix: "On sent qu’il y a quelque chose à faire avec l’IA. Mais quoi, et par où commencer ?",
    pourQui: [
      "Vous entendez parler d’IA partout sans voir ce qu’elle changerait chez vous.",
      "Vous avez testé des outils, sans résultat durable.",
      "Vous voulez un avis indépendant avant d’investir.",
    ],
    ceQuOnFait: [
      "On observe le travail réel : commandes, devis, stock, relances, reporting.",
      "On repère les tâches répétitives, les ressaisies et les décisions prises sans données.",
      "On classe chaque piste selon ce qu’elle rapporte et ce qu’elle coûte à mettre en place.",
    ],
    livrables: [
      "Une cartographie de vos tâches et de vos outils",
      "Les cas d’usage classés par gain et par effort",
      "Une feuille de route priorisée",
    ],
  },
  {
    id: "ingenieur-deploye",
    couleur: "bleu",
    titre: "Ingénieur déployé chez vous",
    court: "Ingénieur déployé",
    role: "Le rôle que les Américains appellent Forward Deployed Engineer.",
    resume:
      "Un ingénieur à la fois technique et métier rejoint votre équipe. Il conçoit les workflows IA, les branche sur vos outils et les met en production.",
    voix: "On sait ce qu’on veut. Il nous manque quelqu’un pour le faire tourner chez nous.",
    pourQui: [
      "Vous avez un projet IA ou d’automatisation identifié, pas l’équipe pour le mener.",
      "Vos outils existent déjà : boutique, ERP, CRM, comptes publicitaires.",
      "Vous voulez un interlocuteur qui parle à la fois à la direction et aux équipes.",
    ],
    ceQuOnFait: [
      "On travaille avec vos équipes, dans vos outils, sur vos données.",
      "On construit les workflows IA et les automatisations, puis on les met en production.",
      "On livre par étapes, que vos équipes testent au fur et à mesure.",
    ],
    livrables: [
      "Des workflows IA en production dans vos outils",
      "Des livraisons par étapes, testées par vos équipes",
      "Une documentation et une équipe formée",
    ],
  },
  {
    id: "pilotage",
    couleur: "rose",
    titre: "Pilotage de projet",
    court: "Pilotage",
    role: "La maîtrise d’ouvrage : on tient le projet côté métier.",
    resume:
      "On porte votre besoin métier face aux prestataires, aux éditeurs et aux agents IA : cadrage, cahier des charges, suivi, recette.",
    voix: "On a déjà des prestataires. Personne ne tient le projet côté métier.",
    pourQui: [
      "Vous lancez une refonte, un ERP ou une migration avec plusieurs intervenants.",
      "Vous n’avez personne en interne pour traduire le métier en exigences.",
      "Un projet a dérapé et il faut le remettre sur ses rails.",
    ],
    ceQuOnFait: [
      "On écrit le cahier des charges dans votre langage, pas dans celui des outils.",
      "On tient le planning, on arbitre les priorités, on challenge les devis.",
      "On organise la recette avec les personnes qui utiliseront l’outil.",
    ],
    livrables: [
      "Un cahier des charges écrit dans votre langage",
      "Un planning et des arbitrages tenus",
      "Une recette faite avec vos utilisateurs",
    ],
  },
  {
    id: "formation",
    couleur: "vert",
    titre: "Formation aux workflows IA",
    court: "Formation",
    role: "Vos équipes deviennent autonomes.",
    resume:
      "Vos équipes apprennent à travailler avec l’IA sur leurs vrais dossiers : méthodes, modèles de travail, garde-fous.",
    voix: "Chacun utilise ChatGPT dans son coin, sans méthode commune.",
    pourQui: [
      "L’IA est déjà utilisée chez vous, de façon inégale et sans cadre.",
      "Vous voulez que le savoir-faire reste dans l’entreprise.",
      "Vous vous posez la question de la confidentialité de vos données.",
    ],
    ceQuOnFait: [
      "On part des dossiers réels de chaque métier : commerce, support, achats, gestion.",
      "On construit avec l’équipe des modèles de travail réutilisables et documentés.",
      "On fixe les garde-fous : données sensibles, vérification, limites des outils.",
    ],
    livrables: [
      "Des méthodes de travail propres à chaque métier",
      "Des garde-fous sur les données et la vérification",
      "Une équipe autonome",
    ],
  },
];

export function getFormat(id: string): Format | undefined {
  return formats.find((f) => f.id === id);
}

export interface Etape {
  id: string;
  /** Les étapes se suivent : le numéro porte une information réelle. */
  numero: number;
  titre: string;
  resume: string;
  livrable: string;
}

export const etapes: Etape[] = [
  {
    id: "immersion",
    numero: 1,
    titre: "Immersion",
    resume:
      "On commence par votre métier : vos clients, vos marges, vos outils, ce qui vous fait perdre du temps. On observe le travail réel, pas l’organigramme.",
    livrable: "Une cartographie de vos flux et de ce qui coince",
  },
  {
    id: "cadrage",
    numero: 2,
    titre: "Cadrage",
    resume:
      "On retient les cas d’usage qui valent le coup. Pour chacun : le gain attendu, le périmètre, le budget et l’indicateur de réussite.",
    livrable: "Une feuille de route chiffrée",
  },
  {
    id: "integration",
    numero: 3,
    titre: "Intégration",
    resume:
      "On branche l’IA sur vos outils existants : boutique, ERP, CRM, publicité. On livre par étapes, en conditions réelles, avec vos équipes.",
    livrable: "Des workflows en production",
  },
  {
    id: "transmission",
    numero: 4,
    titre: "Transmission",
    resume:
      "On documente, on forme, on passe la main. L’objectif : que vos équipes fassent tourner et évoluer le système sans nous.",
    livrable: "Une équipe autonome et une documentation à jour",
  },
];

/**
 * Dossiers d'exemple affichés sur le planning de l'accueil.
 * Ce sont des illustrations de situations courantes, pas des clients réels :
 * le planning les présente comme des exemples.
 */
export interface DossierExemple {
  id: string;
  etape: Etape["id"];
  couleur: FicheCouleur;
  /** Le problème, avec les mots du client (écrit à la main). */
  titre: string;
  coince: string;
  reponse: string;
}

export const dossiersExemples: DossierExemple[] = [
  {
    id: "ou-commencer",
    etape: "immersion",
    couleur: "jaune",
    titre: "L’IA, on commence par où ?",
    coince: "Tout le monde en parle, personne ne sait quoi en faire chez vous.",
    reponse:
      "On passe une semaine type au crible, poste par poste, pour repérer ce que l’IA peut vraiment prendre en charge.",
  },
  {
    id: "tableurs",
    etape: "immersion",
    couleur: "jaune",
    titre: "Trop d’outils, des tableurs partout",
    coince:
      "Les mêmes chiffres vivent dans cinq fichiers et personne n’a la bonne version.",
    reponse:
      "On suit une commande de bout en bout pour voir où l’information se perd, avant de parler d’outil.",
  },
  {
    id: "choix-erp",
    etape: "immersion",
    couleur: "rose",
    titre: "Un ERP à choisir : lequel ?",
    coince:
      "Chaque éditeur promet tout, et vous n’avez pas le temps de comparer.",
    reponse:
      "On part de vos process pour lister ce que l’outil doit vraiment faire, puis on vous aide à choisir.",
  },
  {
    id: "devis",
    etape: "cadrage",
    couleur: "jaune",
    titre: "Devis envoyés trop tard",
    coince:
      "Chaque devis oblige à fouiller les tarifs, le stock et d’anciens mails.",
    reponse:
      "On chiffre ce que coûte ce retard, puis on décide ce qui s’automatise en premier.",
  },
  {
    id: "refonte",
    etape: "cadrage",
    couleur: "rose",
    titre: "Refonte de la boutique : qui pilote ?",
    coince: "Trois prestataires, et aucun ne parle le langage de votre métier.",
    reponse:
      "On écrit le cahier des charges côté métier et on tient le planning face aux prestataires.",
  },
  {
    id: "budget-pub",
    etape: "cadrage",
    couleur: "bleu",
    titre: "Budget pub : qu’est-ce qui rapporte ?",
    coince:
      "Vous dépensez chaque mois sans savoir quelle campagne amène des ventes.",
    reponse:
      "On fixe ce qu’un client vaut pour vous, puis le plan de mesure qui relie chaque vente à sa campagne.",
  },
  {
    id: "commandes",
    etape: "integration",
    couleur: "bleu",
    titre: "Commandes marketplaces ressaisies à la main",
    coince:
      "Chaque commande est recopiée dans l’ERP, avec des erreurs de stock à la clé.",
    reponse:
      "On branche les flux de commandes sur votre ERP et un agent IA signale les anomalies.",
  },
  {
    id: "factures",
    etape: "integration",
    couleur: "bleu",
    titre: "Factures fournisseurs saisies une à une",
    coince: "La comptabilité y passe des heures chaque semaine.",
    reponse:
      "L’IA lit la facture et prépare l’écriture dans Odoo. Une personne valide.",
  },
  {
    id: "leads",
    etape: "integration",
    couleur: "bleu",
    titre: "Demandes clients jamais rappelées",
    coince:
      "Elles arrivent par formulaire, par mail et par téléphone, puis se perdent.",
    reponse:
      "Tout arrive dans le CRM. L’IA qualifie et relance, vos commerciaux rappellent les bons contacts.",
  },
  {
    id: "penalites",
    etape: "integration",
    couleur: "bleu",
    titre: "Pénalités Amazon jamais contestées",
    coince:
      "Les chargebacks s’accumulent et personne n’a le temps de les vérifier.",
    reponse:
      "Un agent IA contrôle chaque pénalité et prépare la contestation. Vous validez.",
  },
  {
    id: "catalogue",
    etape: "transmission",
    couleur: "vert",
    titre: "Fiches produit : l’équipe s’en charge",
    coince: "Le catalogue prenait du retard à chaque nouvelle collection.",
    reponse:
      "On forme l’équipe à produire ses fiches avec l’IA, avec une méthode et des garde-fous.",
  },
  {
    id: "prompts",
    etape: "transmission",
    couleur: "vert",
    titre: "Une méthode IA commune aux commerciaux",
    coince: "Chacun bricolait ses propres prompts dans son coin.",
    reponse:
      "Des modèles de travail partagés et documentés, que l’équipe fait évoluer seule.",
  },
];
