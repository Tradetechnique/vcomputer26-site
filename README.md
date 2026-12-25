# vcomputer26 — Site web

Site professionnel **vcomputer26** : conseil et intégration IA pour les entreprises. Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS, MDX via Contentlayer, Resend pour les emails.

Déploiement cible : **Vercel** (gratuit, scale automatiquement).

Deux documents complètent ce README :

- [`PRODUCT.md`](PRODUCT.md) — à qui parle le site, ce qu'il promet, le ton à tenir.
- [`DESIGN.md`](DESIGN.md) — l'univers graphique (le planning mural à fiches), les couleurs, les typographies, les composants.

---

## Démarrage rapide

### 1. Installer les dépendances

```bash
npm install
```

> Le script utilise `contentlayer2` et `next-contentlayer2` (forks maintenus). Aucune action supplémentaire requise.

### 2. Configurer l'environnement

Crée un fichier `.env.local` à la racine du projet :

```bash
RESEND_API_KEY=ta_cle_resend
CONTACT_EMAIL=adresse_qui_recoit_les_demandes
```

- `RESEND_API_KEY` — récupère ta clé sur [resend.com/api-keys](https://resend.com/api-keys)
- `CONTACT_EMAIL` — l'email qui recevra les demandes du formulaire de contact

L'adresse du site (canonicals, sitemap, robots.txt, OpenGraph) est écrite en dur dans `src/lib/seo.ts` (`siteUrl`). La variable `NEXT_PUBLIC_SITE_URL` n'est plus lue.

### 3. Lancer en local

```bash
npm run dev
```

Ouvre [http://localhost:3000](http://localhost:3000).

Au premier lancement, Contentlayer génère les types des pages MDX dans `.contentlayer/generated`. Si tu modifies l'en-tête d'une page d'expertise ou ajoutes un nouveau `.mdx`, redémarre `npm run dev` pour régénérer.

---

## Comment le site est organisé

Le site présente vcomputer26 comme un cabinet de **conseil et d'intégration IA** : on part du problème du client, pas de l'outil.

| Page | Fichier | Où modifier le contenu |
| --- | --- | --- |
| Accueil `/` | `src/app/page.tsx` | Textes dans le fichier ; planning, formats et méthode dans `src/lib/accompagnement.ts` |
| Accompagnement `/accompagnement` | `src/app/accompagnement/page.tsx` | `src/lib/accompagnement.ts` |
| Expertises `/articles` et `/articles/<slug>` | `src/app/articles/` | `src/content/articles/*.mdx` ; les quatre métiers dans `src/lib/domains.ts` |
| Cas clients `/portfolio` | `src/app/portfolio/page.tsx` | `src/lib/projects.ts` |
| Mentions légales `/mentions-legales` | `src/app/mentions-legales/page.tsx` | Dans le fichier |
| Formulaire de contact | `src/components/contact-form.tsx` | Sujets proposés en haut du fichier ; envoi dans `src/app/api/contact/route.ts` |

Les adresses n'ont pas changé depuis la première version du site (`/articles/...`, `/portfolio`) : le référencement acquis est conservé.

---

## Ajouter une page d'expertise

C'est l'opération la plus fréquente. Tout est conçu pour qu'elle prenne **moins de 2 minutes** :

1. Crée un fichier `src/content/articles/mon-expertise.mdx`
2. Renseigne l'en-tête :

   ```mdx
   ---
   title: "Titre de la page (titre affiché et titre Google)"
   description: "Résumé en 1-2 phrases pour Google et les réseaux (pas affiché sur le site)"
   problem: "Le problème du client, avec ses mots"   # écrit à la main en tête de la page et sur les fiches
   navTitle: "Libellé court"      # menu, accueil, pied de page
   domain: "vendre"               # vendre | clients | piloter | ia
   order: 10                      # position parmi les expertises
   cta: "Texte du bouton"         # optionnel : lien partenaire en bas de page
   ctaUrl: "https://..."          # optionnel
   ---

   ## Ce qui coince

   ...

   ## Ce que l'IA change

   ...

   ## Comment on intervient

   ...
   ```

3. Écris le contenu en Markdown / MDX (titres `##`, `###`, listes, liens). Le champ `problem` se rédige à la première personne, court, sans point final (« Nos prospects ne sont jamais relancés à temps ») : c'est ce que le visiteur lit en premier. Les neuf pages existantes suivent le même plan : *Ce qui coince*, *Ce que l'IA change*, *Comment on intervient*, *Ce que vous obtenez*, *Pour qui*, *Pourquoi nous*.
4. Redémarre `npm run dev` une fois pour régénérer Contentlayer.
5. La page apparaît automatiquement, rangée dans son métier (`domain`) :
   - sur l'accueil, section « Nos expertises, rangées par métier »
   - dans `/articles`
   - dans le menu **Expertises** du header
   - dans le pied de page
   - dans le `sitemap.xml`

Aucune autre modification de code nécessaire. **C'est la promesse du système.**

Les quatre métiers (`vendre`, `clients`, `piloter`, `ia`), leur libellé et leur phrase de présentation sont dans `src/lib/domains.ts`.

---

## Modifier les formats, la méthode ou le planning

Tout est dans `src/lib/accompagnement.ts` :

- `formats` — les quatre formats d'accompagnement (titre, « vous vous dites », pour qui, ce qu'on fait, ce avec quoi on repart). Chaque format a sa couleur de fiche : **jaune** = Diagnostic, **bleu** = Ingénieur déployé, **rose** = Pilotage de projet, **vert** = Formation.
- `etapes` — les quatre étapes de la méthode (Immersion, Cadrage, Intégration, Transmission) et leur livrable.
- `dossiersExemples` — les fiches du planning de l'accueil : l'étape où elles sont rangées, leur couleur (donc leur format), le titre écrit à la main, ce qui coince, ce qu'on fait. Ce sont des **exemples d'illustration**, présentés comme tels sur le site : n'y mets pas de nom de client.

---

## Ajouter un cas client

1. Dépose la capture d'écran dans `public/portfolio/` (2560 × 1600 px pour un écran d'ordinateur).
2. Ajoute une entrée dans le tableau `projects` de `src/lib/projects.ts` :

   ```ts
   {
     slug: "mon-projet",
     title: "Nom du projet",
     sector: "Secteur ou type de client",
     problem: "Le problème de départ ou la question du client",  // écrit à la main ; jamais le résultat obtenu
     description: "Ce qui a été fait et ce que ça change pour le client.",
     category: "web",              // web | ecommerce | mobile | odoo
     technologies: ["Next.js", "PostgreSQL"],
     service: services.siteWeb,    // optionnel : page d'expertise associée
     image: "/portfolio/mon-projet.png",   // ou null tant qu'il n'y a pas de visuel
     startDate: "2026-09-01",
     url: "https://...",           // optionnel
   },
   ```

3. Options d'affichage : `frame: "phone"` pour une capture mobile, `imageFit: "contain"` + `imageBg` pour un logo ou une bannière, `wip: true` pour un projet en cours.
4. Le tri (du plus récent au plus ancien), les filtres par catégorie et la pagination (5 cas par page) sont automatiques.
5. Pour le mettre en avant sur l'accueil, ajoute son `slug` au tableau `FEATURED` (quatre cas, dans l'ordre d'affichage).

---

## Logo & visuels

### Le logo

Le logo est implémenté **en SVG inline** dans `src/components/logo.tsx` :

- `Logo` — le symbole seul. Il prend la couleur du texte qui l'entoure (`currentColor`).
- `Signature` — le symbole sur son carré jaune, suivi du nom en minuscules. C'est la version utilisée dans le header et le pied de page.

Trois fichiers autonomes reprennent le même dessin et les mêmes couleurs : `public/logo.svg`, `public/logo-full.svg` et le favicon `src/app/icon.svg`. Pour changer de logo, modifie `Logo` dans `src/components/logo.tsx` (un seul fichier à toucher côté site) et remplace ces trois fichiers.

### OG image (partages sociaux)

`src/app/opengraph-image.tsx` génère l'image qui apparaît quand on partage le site sur LinkedIn, X, Facebook, Slack… (1200×630). Modifie le contenu pour ajuster le texte ou les couleurs. Sa police (Archivo très condensé) est récupérée chez Google Fonts au moment du build, comme celles du site. Si la récupération échoue, le build s'arrête avec un message qui commence par « Image de partage » : il suffit en général de le relancer.

---

## Modifier la palette / le design

La référence complète est dans [`DESIGN.md`](DESIGN.md). En résumé : le site est un **planning mural à fiches**. Une tôle gris clair, des fiches de couleur glissées dans des fentes, des étiquettes de colonne, un cavalier rouge pour l'action.

### Couleurs

Toutes les couleurs sont des variables CSS dans `src/app/globals.css` :

```css
:root {
  --tole: 210 12% 87%;         /* le fond */
  --encre: 223 14% 10%;        /* le texte */
  --fiche-jaune: 48 100% 57%;  /* Diagnostic, formulaire, logo */
  --fiche-bleu: 204 84% 64%;   /* Ingénieur déployé */
  --fiche-rose: 341 100% 78%;  /* Pilotage */
  --fiche-vert: 143 52% 58%;   /* Formation */
  --cavalier: 8 79% 48%;       /* le rouge, réservé à l'action */
  --stylo: 228 77% 34%;        /* l'écriture à la main */
  ...
}
```

Format **HSL sans virgules**. Côté Tailwind, elles s'utilisent en `bg-tole`, `text-encre`, `bg-fiche-jaune`, `bg-cavalier`, `text-stylo`…

### Typographies

`src/app/layout.tsx` charge **Archivo** (l'imprimé : une seule famille, dont on règle la largeur pour passer du titre condensé au texte courant) et **Kalam** (l'écriture à la main) via `next/font/google`. Pour les remplacer, change les imports.

Archivo se règle sur **quatre largeurs**, définies en tête de `src/app/globals.css` : `--chasse-affiche` (66 %, titres de page), `--chasse-titre` (74 %, titres de section et têtes de fiche), `--chasse-label` (82 %, intitulés), `--chasse-action` (90 %, boutons et liens). Dans le balisage, ce sont les classes `chasse-affiche`, `chasse-titre`, `chasse-label` et `chasse-action`. N'en ajoute pas d'autre.

### Composants

- Briques du planning : `src/components/fiche.tsx` (fiches, étiquettes, cavalier, pastilles), `planning-board.tsx` (le planning interactif de l'accueil), `methode.tsx`, `appel-diagnostic.tsx`.
- Primitives : `src/components/ui/` (bouton, champ, menu, panneau mobile…).
- Classes maison dans `src/app/globals.css` : `.wrap` et `.rails` (la grille à quatre colonnes qui porte tout le site), `.fiche`, `.etiquette`, `.feuille`, `.tampon`, `.t-display`, `.t-titre`, `.t-main`…

> **Attention avec Tailwind** : une classe maison n'est conservée que si son nom apparaît en toutes lettres dans le code. N'assemble jamais un nom de classe (`"fiche--" + couleur`) : passe par les tables de `src/components/fiche.tsx`.

### Animations

En CSS uniquement, sans bibliothèque : les fiches qui tombent dans leur fente à l'arrivée (`.anim-tombe`), le tiroir d'une fiche qu'on tire (`.tiroir`), le léger soulèvement au survol. Tout est neutralisé quand le visiteur a demandé moins d'animations (`prefers-reduced-motion`).

---

## Push GitHub

Le dépôt Git est déjà initialisé avec un commit propre.

1. Crée un repo vide sur [github.com](https://github.com/new) nommé `vcomputer26-site` (ou autre).
2. Lance, en remplaçant `<TON_USER>` :

   ```bash
   git remote add origin https://github.com/<TON_USER>/vcomputer26-site.git
   git branch -M main
   git push -u origin main
   ```

> Tu peux aussi utiliser **GitHub Desktop** : `File → Add local repository`, sélectionne ce dossier, puis `Publish repository`.

---

## Déploiement Vercel

1. Va sur [vercel.com](https://vercel.com/) → **Add New Project** → importe le repo GitHub.
2. Framework détecté : **Next.js** (laisse les paramètres par défaut).
3. Dans **Environment Variables**, ajoute :
   - `RESEND_API_KEY`
   - `CONTACT_EMAIL`
4. Clique **Deploy**. C'est en ligne en ~60 secondes.
5. Pour brancher un domaine custom : **Settings → Domains**, ajoute `vcomputer26.com`, et configure les enregistrements DNS chez ton registrar (Vercel te donne exactement quoi mettre).

### Configurer Resend (envoi du formulaire de contact)

1. Crée un compte sur [resend.com](https://resend.com/).
2. Ajoute et **vérifie** ton domaine (`vcomputer26.com`) : Resend te fournit les enregistrements DNS (SPF, DKIM) à coller chez ton registrar.
3. Une fois le domaine vérifié, l'envoi depuis `contact@vcomputer26.com` (cf. `src/app/api/contact/route.ts`) fonctionne immédiatement.
4. Tant que le domaine n'est pas vérifié, Resend autorise l'envoi vers ton email perso uniquement, depuis `onboarding@resend.dev` — pratique pour tester.

---

## Redéployer après une modification

```bash
# Modifie ton code en local
npm run dev   # Vérifie en local

git add .
git commit -m "feat: ajout de l'expertise XXX"
git push
```

Vercel détecte automatiquement le push et redéploie en moins d'une minute. Chaque PR a aussi son propre **preview deployment**.

---

## Stack & conventions

- **Next.js 16** (App Router) + **React 19** + **TypeScript strict**
- **Tailwind CSS 3.4** + variables CSS HSL
- **Radix UI** — primitives accessibles (menu, libellés) derrière `src/components/ui/`
- **Contentlayer 2** — pages d'expertise `.mdx` typées, statiquement compilées
- **React Hook Form + Zod** — formulaire de contact validé côté client ET serveur
- **Resend** — envoi des emails de contact
- **lucide-react** — icônes
- Animations en CSS, sans bibliothèque

### Arborescence

```
src/
├── app/                            # Routes (App Router)
│   ├── layout.tsx                  # Layout racine + polices + Toaster
│   ├── page.tsx                    # Accueil
│   ├── globals.css                 # Variables CSS + classes du planning
│   ├── icon.svg                    # Favicon
│   ├── opengraph-image.tsx         # Image de partage (1200×630)
│   ├── sitemap.ts                  # /sitemap.xml dynamique
│   ├── robots.ts                   # /robots.txt
│   ├── not-found.tsx               # Page 404
│   ├── api/contact/route.ts        # POST → Resend
│   ├── accompagnement/page.tsx     # Les quatre formats + la méthode
│   ├── articles/
│   │   ├── page.tsx                # Expertises, rangées par métier
│   │   └── [slug]/page.tsx         # Page d'expertise (MDX)
│   ├── portfolio/page.tsx          # Cas clients (filtres + pagination)
│   └── mentions-legales/page.tsx
├── components/
│   ├── ui/                         # Primitives (button, input, sheet…)
│   ├── header.tsx                  # Menu + menu mobile
│   ├── footer.tsx                  # Pied de page + légende des couleurs
│   ├── logo.tsx                    # Logo et Signature
│   ├── fiche.tsx                   # Fiches, étiquettes, cavalier, pastilles
│   ├── planning-board.tsx          # Planning interactif de l'accueil
│   ├── methode.tsx                 # Les quatre étapes
│   ├── appel-diagnostic.tsx        # Bloc « Demander un diagnostic »
│   ├── contact-form.tsx            # RHF + Zod + Sonner
│   ├── project-card.tsx            # Carte d'un cas client
│   ├── related-services.tsx        # Expertises voisines
│   ├── breadcrumbs.tsx
│   ├── pagination.tsx
│   └── json-ld.tsx                 # Données structurées
├── lib/
│   ├── accompagnement.ts           # Formats, étapes, fiches du planning
│   ├── domains.ts                  # Les quatre métiers
│   ├── projects.ts                 # Cas clients
│   ├── articles.ts                 # Helpers Contentlayer
│   ├── seo.ts                      # URL du site, titres, JSON-LD
│   ├── typo.ts                     # Espaces insécables à la française
│   └── utils.ts                    # cn()
└── content/articles/               # Toutes les pages d'expertise (.mdx)
```

### Critères de qualité respectés

- ✅ TypeScript strict, aucun `any`
- ✅ Mobile-first (testé à 375 px)
- ✅ Accessibilité : labels, aria-invalid, focus visible, contraste, navigation au clavier
- ✅ Performance : `next/font` avec `display=swap`, pages prérendues (seul `/portfolio`, filtrable et paginé, est rendu à la demande)
- ✅ SEO : metadata sur chaque page, sitemap & robots dynamiques, OpenGraph, données structurées
- ✅ Animations discrètes, désactivées si le visiteur le demande
- ✅ Scalable : une expertise = un `.mdx`

---

## Licence

Code propriétaire vcomputer26 — utilisation interne uniquement.
