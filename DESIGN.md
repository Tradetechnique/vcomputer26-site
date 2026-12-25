---
name: vcomputer26
description: Conseil et intégration IA pour les entreprises, présenté comme un planning mural à fiches T
colors:
  tole: "hsl(210 12% 87%)"
  encre: "hsl(223 14% 10%)"
  fiche-blanc: "hsl(60 27% 98%)"
  fiche-jaune: "hsl(48 100% 57%)"
  fiche-bleu: "hsl(204 84% 64%)"
  fiche-rose: "hsl(341 100% 78%)"
  fiche-vert: "hsl(143 52% 58%)"
  fiche-gris: "hsl(210 9% 77%)"
  cavalier: "hsl(8 79% 48%)"
  cavalier-fonce: "hsl(8 82% 39%)"
  stylo: "hsl(228 77% 34%)"
  erreur: "hsl(8 80% 28%)"
  muted: "hsl(210 10% 80%)"
  primary-foreground: "hsl(0 0% 100%)"
typography:
  display:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(2.75rem, 6.2vw + 0.6rem, 6rem)"
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: "-0.012em"
    fontVariation: "'wdth' 66"
  display-affiche:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(2.75rem, 7.4vw + 0.4rem, 7.75rem)"
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: "-0.012em"
    fontVariation: "'wdth' 66"
  titre:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(2rem, 3.2vw + 0.85rem, 3.5rem)"
    fontWeight: 800
    lineHeight: 1.01
    letterSpacing: "-0.008em"
    fontVariation: "'wdth' 74"
  sous-titre:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(1.4rem, 1.1vw + 1.05rem, 1.875rem)"
    fontWeight: 750
    lineHeight: 1.08
    fontVariation: "'wdth' 74"
  tete:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "1.3rem"
    fontWeight: 800
    lineHeight: 1.06
    letterSpacing: "0.012em"
    fontVariation: "'wdth' 74"
  etiquette:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 750
    lineHeight: 1.15
    letterSpacing: "0.06em"
    fontVariation: "'wdth' 74"
  label:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "0.78rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0.075em"
    fontVariation: "'wdth' 82"
  chapo:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(1.125rem, 0.45vw + 1.02rem, 1.3125rem)"
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
  bouton:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 700
    letterSpacing: "0.005em"
    fontVariation: "'wdth' 90"
  main:
    fontFamily: "Kalam, 'Segoe Print', 'Bradley Hand', cursive"
    fontSize: "1.3rem"
    fontWeight: 400
    lineHeight: 1.2
rounded:
  sm: "2px"
  fiche: "3px"
  md: "4px"
  lg: "6px"
spacing:
  fente: "0.375rem"
  gouttiere: "1.5rem"
  rang: "2rem"
  pas: "2.75rem"
  section: "6rem"
  section-xl: "9rem"
components:
  button-primary:
    backgroundColor: "{colors.cavalier}"
    textColor: "{colors.primary-foreground}"
    typography: "{typography.bouton}"
    rounded: "{rounded.md}"
    padding: "0 1.25rem"
    height: "2.75rem"
  button-primary-hover:
    backgroundColor: "{colors.cavalier-fonce}"
  button-secondary:
    backgroundColor: "{colors.encre}"
    textColor: "{colors.fiche-blanc}"
    typography: "{typography.bouton}"
    rounded: "{rounded.md}"
    padding: "0 1.25rem"
    height: "2.75rem"
  button-outline:
    textColor: "{colors.encre}"
    typography: "{typography.bouton}"
    rounded: "{rounded.md}"
    padding: "0 1.25rem"
    height: "2.75rem"
  button-outline-hover:
    backgroundColor: "{colors.encre}"
    textColor: "{colors.fiche-blanc}"
  fiche-tete:
    backgroundColor: "{colors.fiche-blanc}"
    textColor: "{colors.encre}"
    rounded: "{rounded.fiche}"
    padding: "0.55rem 0.9rem"
    height: "{spacing.pas}"
  fiche-corps:
    backgroundColor: "{colors.fiche-blanc}"
    textColor: "{colors.encre}"
    padding: "1.05rem 1.05rem 1.3rem"
  etiquette:
    backgroundColor: "{colors.fiche-blanc}"
    textColor: "{colors.encre}"
    typography: "{typography.etiquette}"
    rounded: "{rounded.sm}"
    padding: "0.45rem 0.75rem 0.4rem"
  etiquette-encre:
    backgroundColor: "{colors.encre}"
    textColor: "{colors.fiche-blanc}"
  champ:
    textColor: "{colors.stylo}"
    typography: "{typography.main}"
    rounded: "{rounded.sm}"
    padding: "0.4rem 0.5rem 0.3rem"
  tampon:
    textColor: "{colors.cavalier-fonce}"
    rounded: "{rounded.fiche}"
    padding: "0.35rem 0.7rem 0.3rem"
  tampon-encre:
    textColor: "{colors.encre}"
  feuille:
    backgroundColor: "{colors.fiche-blanc}"
    textColor: "{colors.encre}"
    rounded: "{rounded.md}"
---

# Design System: vcomputer26

## Overview

**Creative North Star: « Le planning mural à fiches T »**

Le site est le planning à fiches qu'on voit au mur d'un atelier ou d'un bureau d'études : une tôle gris clair rayée de fentes, des fiches cartonnées de couleur qu'on y glisse, des étiquettes en tête de rail, un cavalier rouge sur la fiche qui attend quelqu'un. Les problèmes du client y sont des fiches qu'on tire, pas des offres qu'on feuillette. Ce choix dit le métier : vcomputer26 ne vend pas un catalogue de prestations, il prend un dossier et le fait avancer d'étape en étape.

Deux voix se partagent la page. L'imprimé (Archivo, plus ou moins condensé) est la voix de la méthode : titres, étiquettes, intitulés de fiche, texte courant. Le manuscrit (Kalam, au stylo bleu) est la voix du client : la phrase qu'il se dit, le problème de départ d'un cas ou d'une expertise, ce qu'il écrit dans le formulaire. Les quatre couleurs de papier ne décorent rien : chacune désigne un format d'accompagnement.

Le ton est celui d'un outil de travail bien tenu : dense, lisible, sans effet. Pas de dégradé, pas de verre dépoli, pas de relief simulé, pas d'icône d'illustration, pas d'image d'ambiance. Les seules images sont les captures des projets réellement livrés.

**Key Characteristics:**
- Une seule grille de quatre rails porte tout le site, de l'accueil aux mentions légales.
- La fiche T (tête pleine largeur, corps plus étroit) est l'unité de tout contenu qu'on peut prendre en main.
- Une fiche qui mène à une page porte d'abord le problème du client, écrit à la main.
- Le rouge ne sert qu'à ce qui demande ou consigne une décision, et il n'y a qu'un bouton rouge par écran.
- Tout est en aplat : le seul relief est l'ombre courte du papier posé sur la tôle.

## Colors

Une tôle froide et une encre presque noire, quatre papiers francs qui codent les formats, un rouge de signalisation.

### Primary
- **Rouge cavalier** (`cavalier`, hsl(8 79% 48%), soit #DB331A) : le bouton d'action de la page (« Demander un diagnostic », « Envoyer ma demande »), le cavalier posé sur la fiche du visiteur, le soulignement des liens de texte. Texte blanc dessus (4,65:1).
- **Rouge cavalier foncé** (`cavalier-fonce`, hsl(8 82% 39%), soit #B52812) : le bouton rouge au survol, l'encre du tampon « Bon pour accord » et son pointillé, un lien de texte au survol.

### Secondary
Les quatre papiers. Chacun appartient à un format d'accompagnement ; le texte s'y écrit à l'encre (de 7,7:1 à 12,4:1).
- **Papier jaune** (`fiche-jaune`, hsl(48 100% 57%), soit #FFD324) : Diagnostic IA & métier. C'est aussi la couleur maison : pastille du logo, sélection de texte, fiche « Votre dossier » du visiteur, survol d'un filtre.
- **Papier bleu** (`fiche-bleu`, hsl(204 84% 64%), soit #56B3F0) : Ingénieur déployé chez vous.
- **Papier rose** (`fiche-rose`, hsl(341 100% 78%), soit #FF8FB2) : Pilotage de projet.
- **Papier vert** (`fiche-vert`, hsl(143 52% 58%), soit #5CCC87) : Formation aux workflows IA.

### Tertiary
- **Bleu stylo** (`stylo`, hsl(228 77% 34%), soit #142F99) : l'écriture à la main, le curseur de saisie, le trait de focus des champs. Il se lit sur le papier blanc (10,7:1), jaune (7,7:1), vert et rose (plus de 5:1). Sur le papier bleu il ne se détache plus assez : l'écriture y passe à l'encre.

### Neutral
- **Tôle** (`tole`, hsl(210 12% 87%), soit #DADEE2) : le fond de toutes les pages, l'en-tête, le menu mobile.
- **Encre** (`encre`, hsl(223 14% 10%), soit #16181D) : tout le texte imprimé, les filets, les fentes, les bordures, le bouton de l'en-tête, le pied de page en aplat. Les textes secondaires sont la même encre à 75–85 % d'opacité, jamais un gris à part.
- **Papier blanc** (`fiche-blanc`, hsl(60 27% 98%), soit #FBFBF9) : fiches d'expertise, étiquettes de rail, feuilles de lecture, menus.
- **Papier gris** (`fiche-gris`, hsl(210 9% 77%), soit #BFC4CA) : fiches en retrait (ce que l'IA sait déjà faire).
- **Gris de fond d'image** (`muted`, hsl(210 10% 80%), soit #C7CCD1) : derrière les captures des cas clients.
- **Rouge d'erreur** (`erreur`, hsl(8 80% 28%), soit #811E0E) : messages et soulignés d'erreur du formulaire.

Les valeurs qui font foi sont les triplets HSL de `src/app/globals.css`. Les équivalents hexadécimaux ci-dessus servent aux fichiers qui ne lisent pas les variables CSS : logos SVG, image de partage, couleur de thème du navigateur.

### Named Rules
**La règle du cavalier.** Le rouge demande ou consigne une décision : bouton d'action, cavalier, lien, tampon « Bon pour accord ». Il ne colore jamais un fond de section, une icône ou un titre.

**La règle du bouton unique.** Un écran ne montre qu'un bouton rouge : celui qui fait avancer le dossier sur cette page. Le bouton de l'en-tête, visible partout, est donc à l'encre.

**La règle des quatre papiers.** Bleu, rose et vert n'apparaissent que sur une fiche ou une pastille rattachée à leur format. Aucune couleur de papier ne sert à « égayer » un bloc.

**La règle de l'encre diluée.** Un texte secondaire est de l'encre à opacité réduite sur son papier, pas un gris neutre : il garde la teinte du fond.

## Typography

**Display Font:** Archivo variable (axe de largeur `wdth`), repli system-ui
**Body Font:** Archivo, à largeur normale
**Handwriting Font:** Kalam (400 et 700), repli Segoe Print puis Bradley Hand

**Character:** une seule famille imprimée, dont on règle la largeur plutôt que de changer de caractère : très condensée et grasse pour les titres, presque normale pour les boutons, normale pour lire. Face à elle, une écriture au stylo, ronde et rapide, qui ne ressemble à rien d'imprimé.

### Hierarchy
- **Display** (800, largeur 66 %, clamp(2.75rem, 6.2vw + 0.6rem, 6rem), interlignage 0.95) : le titre d'une page. Sur l'accueil seulement, la variante « affiche » monte à 7.75rem pour tenir toute la largeur de trois rails.
- **Titre** (800, largeur 74 %, clamp(2rem, 3.2vw + 0.85rem, 3.5rem), interlignage 1.01) : le titre d'une section, et celui d'une page d'expertise.
- **Sous-titre** (750, largeur 74 %, clamp(1.4rem, 1.1vw + 1.05rem, 1.875rem), interlignage 1.08) : étape de la méthode, titre de bloc.
- **Tête de fiche** (800, largeur 74 %, 1.3rem, capitales, interlettrage 0.012em, lignes équilibrées) : ce qu'on lit sur une fiche de format restée dans sa fente.
- **Étiquette** (750, largeur 74 %, 0.875rem, capitales, interlettrage 0.06em) : le nom d'un rail.
- **Label** (700, largeur 82 %, 0.78rem, capitales, interlettrage 0.075em) : l'intitulé pré-imprimé d'un champ, sur une fiche ou dans le formulaire.
- **Chapô** (400, clamp(1.125rem, 0.45vw + 1.02rem, 1.3125rem), interlignage 1.5) : le paragraphe d'ouverture, dans une colonne de 46ch à 58ch.
- **Body** (400, 1.0625rem, interlignage 1.55 ; 1.65 dans les pages d'expertise) : texte courant. La colonne de lecture fait 58ch, soit environ 70 caractères par ligne.
- **Bouton** (700, largeur 90 %, 1rem) : boutons, liens d'action, liens de navigation.
- **Manuscrit** (Kalam 400, 1.3rem, interlignage 1.2, bleu stylo) : la parole du client. Jusqu'à 1.7rem en tête d'une page d'expertise.

Les chiffres sont tabulaires partout. L'image de partage (`src/app/opengraph-image.tsx`) reprend l'imprimé : Archivo très condensé, extra-gras. Sa police est récupérée au moment du build, qui s'arrête si elle manque : l'image n'est jamais composée dans une autre police.

### Named Rules
**La règle des quatre largeurs.** Archivo ne se règle que sur quatre largeurs, définies une fois dans `src/app/globals.css` : `--chasse-affiche` (66 %), `--chasse-titre` (74 %), `--chasse-label` (82 %), `--chasse-action` (90 %). Dans le balisage : `chasse-affiche`, `chasse-titre`, `chasse-label`, `chasse-action`. Le texte courant reste à 100 %. Aucune autre valeur de `font-stretch`.

**La règle des deux voix.** L'imprimé parle pour vcomputer26, le manuscrit pour le client. Une phrase écrite à la main est toujours quelque chose que le client dit, se dit ou saisit : un problème de départ, jamais un résultat, un titre ou un argument.

**La règle de l'apostrophe.** Le texte imprimé prend l'apostrophe typographique (’) et les espaces insécables : avant : ; ? ! et entre un nombre et son unité (200 €, 60 %, 48 h). C'est le travail de la fonction `fr()`, appliquée d'office au corps des pages d'expertise. Le manuscrit garde l'apostrophe droite : celle de Kalam laisse un trou dans le mot. Passer tout texte manuscrit par `manuscrit()` (`src/lib/typo.ts`).

## Layout

Tout le site tient dans un gabarit centré (`.wrap`, 80rem au plus, marges de 1.25rem sur téléphone, 1.75rem dès 640 px, 2.5rem dès 1024 px) et sur une seule grille, les rails (`.rails`) : une colonne sur téléphone, deux dès 640 px, quatre dès 1280 px, gouttière de 1.5rem, 2rem entre deux rangs.

La composition type d'une section occupe les quatre rails : le titre s'étend sur trois, le texte d'introduction se cale en bas du quatrième, puis le contenu reprend la grille entière (quatre fiches, quatre colonnes d'étapes, quatre métiers). Les titres sont alignés à gauche, jamais centrés. Entre deux sections : 6rem, 9rem dès 1280 px ; entre un titre et son contenu : 2rem à 2.5rem.

Dans un rail, les fiches s'empilent dans un casier, espacées de 0.375rem (1rem quand les fiches sont tirées et montrent leur corps), et chaque tête de fiche fait au moins 2.75rem de haut (`--pas`, la hauteur d'une fente, qui est aussi la cible tactile minimale). Sous la dernière fiche, les fentes libres continuent au même pas : un rail court se termine par des fentes vides, jamais par du blanc.

Le planning revient deux fois avec la même construction. Sur l'accueil, un rail par étape de la méthode, des fiches d'exemple qu'on tire une à une. Sur la page Expertises, un rail par métier, chaque fiche déjà tirée : le nom de l'expertise en tête, le problème du client dessous.

Une page d'expertise est une grande fiche blanche posée sur trois rails : en tête, le problème du client écrit à la main ; dans le corps, le texte. Les deux tiennent dans une même colonne de 58ch, centrée dans la fiche : l'accroche et la lecture partagent ainsi le même bord gauche. Quand l'accroche passe sur deux lignes, elles s'équilibrent (`text-wrap: balance`) : jamais un mot seul en bas. Le quatrième rail porte la fiche jaune « Votre dossier » et les fiches du même métier ; il reste collé en haut de l'écran pendant la lecture sur grand écran. Les mentions légales, elles, se lisent sur une simple feuille.

Sur téléphone, le planning d'accueil ne montre que deux fiches par étape et les fentes vides disparaissent : on garde le geste (tirer une fiche), pas le décor.

## Elevation & Depth

Le relief est celui du papier posé sur une tôle : la tôle est plate, tout ce qui est en papier porte une ombre courte, décalée vers le bas. Aucune lueur, aucun flou d'arrière-plan, aucun dégradé de surface, aucun reflet ni biseau. Les fentes et les montants de la tôle sont de simples filets d'encre : 1.5px à 24 % pour une fente, 1px à 20 % pour un montant.

### Shadow Vocabulary
- **Fiche** (`filter: drop-shadow(0 1px 1px hsl(var(--encre) / 0.34)) drop-shadow(0 6px 8px hsl(var(--encre) / 0.1))`) : toute fiche T. En `drop-shadow` pour suivre la silhouette en T.
- **Papier** (`box-shadow: 0 1px 1px hsl(var(--encre) / 0.3), 0 10px 16px -8px hsl(var(--encre) / 0.3)`) : feuilles de lecture, cas clients, menu déroulant.
- **Étiquette** (`box-shadow: 0 2px 4px -1px hsl(var(--encre) / 0.25)`) : étiquettes de rail.
- **Cavalier** (`filter: drop-shadow(0 1px 1px hsl(var(--encre) / 0.35))`) : le cavalier posé sur une fiche.
- **Panneau** (`box-shadow: -16px 0 40px -12px hsl(var(--encre) / 0.4)`) : le menu mobile, qui arrive par la droite ; l'ombre part du côté d'où vient le panneau.

### Named Rules
**La règle du papier posé.** Une ombre signifie « ceci est une pièce de papier qu'on peut prendre ». La tôle, les sections et le pied de page n'en portent pas, et les boutons non plus : un bouton est un aplat.

**La règle de la fiche qu'on soulève.** Seule une fiche cliquable réagit au survol, en remontant de 4 px dans sa fente. Pas de changement de couleur, pas d'ombre qui grossit.

## Shapes

Des rectangles de papier aux coins à peine cassés : 2px pour les étiquettes et les champs, 3px pour les fiches, 4px pour les boutons et les feuilles, 6px au plus. Aucune pilule, aucun cercle.

La silhouette qui revient partout est le T : une tête pleine largeur, puis un corps rentré de chaque côté (0.625rem ; 0.75rem puis 1.25rem pour une grande fiche), séparé de la tête par un filet d'encre. Les deux seuls objets qui sortent de la grille sont le cavalier, une languette à queue d'aronde de 1rem × 1.75rem à cheval sur le bord haut de la fiche, et le tampon, incliné de 4 degrés.

Les filets sont à l'encre : 1px à 20–30 % pour séparer, 1.5px plein pour un contour de bouton ou une ligne à remplir.

## Components

### Buttons
Des touches franches, en aplat, à la casse de phrase, en Archivo 700 à peine condensé.
- **Shape:** coins de 4px, hauteur 2.75rem (2.25rem en petit, 3.25rem en grand).
- **Primary:** aplat rouge cavalier, texte blanc, sans ombre ni lèvre. Réservé à l'action qui fait avancer le dossier ; un seul par écran.
- **Hover / Focus:** le fond passe au rouge foncé en 150 ms ; à l'appui, le bouton descend d'un pixel. Focus clavier : contour d'encre de 2px, décalé de 3px.
- **Secondary:** aplat d'encre, texte papier blanc. C'est le bouton « Demander un diagnostic » de l'en-tête et celui des liens sortants en bas d'une page d'expertise.
- **Outline:** contour d'encre de 1.5px sur fond transparent, qui s'inverse au survol (action secondaire, pagination, bouton du menu).
- **Lien de texte :** gras, souligné de 2px en rouge cavalier, décalé de 4px ; le texte passe au rouge foncé au survol. Sur une fiche de couleur, le souligné est à l'encre.

### Chips
- **Étiquette de rail :** bandelette de papier blanc, filet d'encre à 30 %, capitales condensées. Elle nomme un rail (une étape, un métier) et sert de titre à la colonne. Variante encre (fond encre, texte blanc) pour opposer deux colonnes.
- **Filtres des cas clients :** les mêmes étiquettes, hautes de 2.75rem ; le filtre actif est la variante encre, les autres passent au papier jaune au survol.
- **Pastille :** carré de 0.85rem aux coins de 2px, de la couleur d'un papier, pour les légendes.

### Cards / Containers
- **Fiche T :** tête de 2.75rem au moins (padding 0.55rem 0.9rem), corps rentré (padding 1.05rem 1.05rem 1.3rem), même papier pour les deux, filet d'encre entre eux. Grande fiche pour un format, une page d'expertise ou le formulaire : padding porté à 2.25rem dès 1024 px.
- **Fiche d'expertise :** fiche blanche cliquable. En tête, le nom de l'expertise (Archivo 800, largeur 82 %, 1.1rem) ; dans le corps, le problème du client écrit à la main, puis le lien « Lire la fiche ». Toute la fiche est cliquable. Même fiche sur la page Expertises et dans « D'autres fiches du planning ».
- **Casier :** pile de têtes de fiches espacées de 0.375rem, suivie des fentes libres.
- **Feuille :** rectangle de papier blanc aux coins de 4px, ombre « papier », pour un cas client ou un texte légal. Pas de fiche dans une feuille, pas de feuille dans une fiche.
- **Tiroir :** le corps d'une fiche du planning d'accueil, qui s'ouvre quand on tire la fiche (320 ms). Une seule fiche tirée à la fois.

### Inputs / Fields
On remplit la fiche jaune « Votre dossier » au stylo.
- **Style:** pas de cadre : un voile blanc à 34 % sur le papier et une ligne d'encre de 1.5px dessous. La saisie s'écrit en Kalam bleu stylo, 1.3rem. L'intitulé est un label imprimé au-dessus. La zone de texte est réglée tous les 2rem.
- **Focus:** le voile s'éclaircit et la ligne passe au bleu stylo, doublée d'un trait de 2.5px.
- **Error:** la ligne et le trait passent au rouge d'erreur ; le message, en gras, dit ce qui manque et comment le corriger.

### Navigation
- **En-tête :** bandeau de tôle collé en haut (4.5rem), filet d'encre dessous. Liens en Archivo 600 à 90 % ; survol par un voile d'encre à 10 % ; page courante soulignée d'un trait d'encre de 2px. À droite dès 640 px, le bouton « Demander un diagnostic », à l'encre.
- **Menu « Expertises » :** panneau de papier blanc sur quatre colonnes, une par métier.
- **Téléphone et tablette (sous 1024 px) :** bouton « outline » qui ouvre un panneau de tôle sur la droite ; liens en grand, condensés, séparés par des filets ; le bouton d'action du panneau est rouge.
- **Pied de page :** aplat d'encre, texte papier blanc, sur la grille des quatre rails ; le focus y devient jaune.

### Cavalier et tampon
- **Cavalier :** une languette rouge à queue d'aronde, dessinée d'un seul tracé (`Cavalier` dans `src/components/fiche.tsx`), à cheval sur le bord haut d'une fiche. Il désigne la fiche qui attend une action du visiteur : « Votre dossier ». Un par écran.
- **Tampon :** cadre de 2px et capitales condensées, incliné de 4 degrés. En rouge foncé, il consigne une décision : « Bon pour accord », entre le cadrage et l'intégration. À l'encre (`tampon--encre`), il constate un état : « Projet en cours ».

### Mouvement
Deux gestes, pas plus. Au chargement du planning, chaque fiche tombe dans sa fente (420 ms, décalage de 55 ms par fiche, courbe `cubic-bezier(0.16, 1, 0.3, 1)`). Au clic, le tiroir d'une fiche s'ouvre. Tout mouvement est coupé quand le visiteur demande moins d'animations.

## Do's and Don'ts

### Do:
- **Do** composer chaque section sur les quatre rails : titre sur trois, introduction dans le quatrième, contenu sur la grille entière.
- **Do** ranger toute liste de fiches dans un rail : étiquette, casier, puis fentes libres.
- **Do** écrire le problème du client à la main (Kalam, bleu stylo) en tête de toute fiche qui mène à une page, et tout le reste en Archivo.
- **Do** garder une couleur de papier par format : jaune diagnostic, bleu ingénieur déployé, rose pilotage, vert formation.
- **Do** garder le rouge cavalier pour l'action, le cavalier, les liens et le tampon « Bon pour accord ».
- **Do** teinter un texte secondaire avec l'encre à 75–85 % d'opacité sur son papier.
- **Do** donner 2.75rem de haut au moins à tout ce qui se clique.
- **Do** écrire en toutes lettres les classes de couleur d'une fiche (`fiche--jaune`, `bg-fiche-bleu`) : Tailwind ne garde que les classes qu'il lit dans le code.

### Don't:
- **Don't** centrer un titre au-dessus d'une grille de cartes à icône : c'est la page d'agence que ce site remplace.
- **Don't** présenter une expertise par son descriptif de catalogue : la fiche montre le problème du client, le descriptif reste pour Google.
- **Don't** utiliser l'écriture à la main pour un titre, un argument, un résultat ou un bouton.
- **Don't** montrer deux boutons rouges dans le même écran.
- **Don't** poser une couleur de papier sur un fond de section, un titre ou une icône.
- **Don't** simuler un relief : pas de reflet clair, de lèvre, de biseau, de dégradé, de flou, de lueur ni d'ombre sans décalage.
- **Don't** régler Archivo sur une autre largeur que les quatre prévues.
- **Don't** arrondir au-delà de 6px ni dessiner de pilule ou de cercle.
- **Don't** imbriquer une fiche dans une feuille, ni une feuille dans une fiche.
- **Don't** animer autre chose que la chute des fiches et le tiroir.
