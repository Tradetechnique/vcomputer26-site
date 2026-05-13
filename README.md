# vcomputer26 — Site web

Site professionnel **vcomputer26** : Next.js 14 App Router, TypeScript, Tailwind, shadcn/ui, Framer Motion, MDX via Contentlayer, Resend pour les emails.

Déploiement cible : **Vercel** (gratuit, scale automatiquement).

---

## Démarrage rapide

### 1. Installer les dépendances

```bash
npm install
```

> Le script utilise `contentlayer2` et `next-contentlayer2` (forks maintenus). Aucune action supplémentaire requise.

### 2. Configurer l'environnement

Copie le fichier d'exemple :

```bash
cp .env.local.example .env.local
```

Puis ouvre `.env.local` et renseigne :

- `RESEND_API_KEY` — récupère ta clé sur [resend.com/api-keys](https://resend.com/api-keys)
- `CONTACT_EMAIL` — l'email qui recevra les messages du formulaire de contact
- `NEXT_PUBLIC_SITE_URL` — utilisé pour le sitemap, robots.txt, et les balises OpenGraph

### 3. Lancer en local

```bash
npm run dev
```

Ouvre [http://localhost:3000](http://localhost:3000).

Au premier lancement, Contentlayer génère les types des articles MDX dans `.contentlayer/generated`. Si tu modifies un article ou ajoutes un nouveau `.mdx`, redémarre `npm run dev` pour régénérer.

---

## Ajouter un nouvel article / service

C'est l'opération la plus fréquente. Tout est conçu pour qu'elle prenne **moins de 2 minutes** :

1. Crée un fichier `src/content/articles/mon-nouveau-service.mdx`
2. Renseigne le frontmatter :

   ```mdx
   ---
   title: "Titre du service"
   description: "Sous-titre court (1-2 phrases)"
   icon: "Sparkles"   # Nom d'une icône lucide-react (cf. iconMap dans services-grid.tsx)
   order: 10          # Position dans la grille et le menu
   cta: "Texte du bouton CTA"     # Optionnel
   ctaUrl: "https://..."          # Optionnel
   ---

   ## Le contexte

   ...
   ```

3. Écris le contenu en Markdown / MDX (titres `##`, `###`, listes, liens, code).
4. Si tu utilises une nouvelle icône, ajoute-la dans `iconMap` dans `src/components/services-grid.tsx`.
5. Redémarre `npm run dev` une fois pour régénérer Contentlayer.
6. L'article apparaît automatiquement :
   - dans la grille de services de la page d'accueil
   - dans `/articles`
   - dans le menu **Services** du header
   - dans le footer
   - dans le `sitemap.xml`

Aucune autre modification de code nécessaire. **C'est la promesse du système.**

---

## Logo & visuels

### Le logo

Le logo est implémenté **en SVG inline** dans `src/components/logo.tsx`. Il est utilisé dans le `Header` et le `Footer`. Avantages :

- Net à toutes les tailles (rétina, 4K, mobile)
- Charge instantanément (zéro requête)
- Réagit aux variables CSS (gradient sky → violet)
- Pas de fichier à manager

### Remplacer le logo SVG par ton PNG officiel

Si tu préfères ton PNG :

1. Dépose ton fichier dans `public/`, par exemple `public/logo.png`.
2. Ouvre `src/components/logo.tsx` et remplace tout le contenu par :

   ```tsx
   import Image from "next/image";
   import { cn } from "@/lib/utils";

   interface LogoProps {
     className?: string;
     size?: number;
     withTagline?: boolean;
   }

   export function Logo({ className, size = 32, withTagline }: LogoProps) {
     return (
       <Image
         src={withTagline ? "/logo-full.png" : "/logo.png"}
         alt="vcomputer26"
         width={withTagline ? size * 2.15 : size * 0.87}
         height={withTagline ? size * 1.38 : size}
         priority
         className={cn("flex-shrink-0", className)}
       />
     );
   }
   ```

3. Le composant `Logo` est utilisé partout — un seul fichier à toucher.

Les fichiers `public/logo.svg`, `public/logo-full.svg`, et le favicon `src/app/icon.svg` peuvent être remplacés indépendamment par tes assets si tu veux qu'ils correspondent.

### OG image (partages sociaux)

`src/app/opengraph-image.tsx` génère dynamiquement l'image qui apparaît quand on partage le site sur LinkedIn, X, Facebook, Slack… (1200×630). Modifie le contenu pour ajuster le texte ou les couleurs.

### Illustrations & animations

- `src/components/hero-illustration.tsx` — réseau de neurones animé du hero (echo du logo)
- `src/components/article-hero.tsx` — bannière haute des pages articles, avec grosse icône
- `src/components/floating-orbs.tsx` — orbes flous flottants pour donner de la profondeur
- `src/components/decorative-grid.tsx` — grille technique subtile en arrière-plan

Toutes ces décorations sont en `aria-hidden="true"` et n'impactent pas le SEO ni l'accessibilité.

---

## Modifier la palette / le design

### Couleurs

Toutes les couleurs sont des variables CSS dans `src/app/globals.css` :

```css
:root {
  --primary: 199 89% 48%;     /* bleu sky-500 */
  --accent:  258 90% 66%;     /* violet-500 */
  --background: 240 14% 4%;   /* dark */
  ...
}
```

Format **HSL sans virgules** (convention shadcn). Pour passer en clair, on pourrait dupliquer dans un `.light { ... }` et toggler la classe sur `<html>` ; aujourd'hui le site est **dark par défaut**.

### Typographies

`src/app/layout.tsx` charge **Inter** (corps) et **Space Grotesk** (titres) via `next/font/google`. Pour les remplacer, change les imports.

### Composants UI

Tous dans `src/components/ui/`. Style cohérent : `rounded-2xl`, glassmorphism (`bg-white/[0.03] backdrop-blur-md`), bordure `border-white/10`.

### Animations

`src/components/animated-section.tsx` est le wrapper Framer Motion réutilisable (fade + slide up à l'apparition). Les Hero et grilles ont des variants spécifiques avec stagger.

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
   - `NEXT_PUBLIC_SITE_URL` (ex. `https://vcomputer26.com`)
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
git commit -m "feat: ajout du service XXX"
git push
```

Vercel détecte automatiquement le push et redéploie en moins d'une minute. Chaque PR a aussi son propre **preview deployment**.

---

## Stack & conventions

- **Next.js 14** (App Router) + **TypeScript strict**
- **Tailwind CSS** + variables CSS HSL
- **shadcn/ui** — composants dans `src/components/ui/`, basés sur Radix UI
- **Framer Motion** — animations subtiles (durée 0.4–0.6s, easing `easeOut`)
- **Contentlayer 2** — articles `.mdx` typés, statiquement compilés
- **React Hook Form + Zod** — formulaire de contact validé côté client ET serveur
- **Resend** — envoi des emails de contact
- **lucide-react** — icônes

### Arborescence

```
src/
├── app/                            # Routes (App Router)
│   ├── layout.tsx                  # Layout racine + fonts + Toaster
│   ├── page.tsx                    # Accueil
│   ├── globals.css                 # Variables CSS + utilities
│   ├── sitemap.ts                  # /sitemap.xml dynamique
│   ├── robots.ts                   # /robots.txt
│   ├── api/contact/route.ts        # POST → Resend
│   └── articles/
│       ├── page.tsx                # Liste des services
│       └── [slug]/page.tsx         # Détail article MDX
├── components/
│   ├── ui/                         # shadcn (button, card, input…)
│   ├── header.tsx                  # Nav fixe avec scroll blur
│   ├── footer.tsx                  # Footer + liens services
│   ├── hero.tsx                    # Hero animé
│   ├── services-grid.tsx           # Grille animée
│   ├── article-card.tsx
│   ├── contact-form.tsx            # RHF + Zod + Sonner
│   └── animated-section.tsx        # Wrapper Framer Motion
├── lib/
│   ├── utils.ts                    # cn()
│   └── articles.ts                 # helpers Contentlayer
└── content/articles/               # Tous les .mdx
```

### Critères de qualité respectés

- ✅ TypeScript strict, aucun `any`
- ✅ Mobile-first (testé à 375 px)
- ✅ Accessibilité : labels, aria-invalid, focus visible, contraste
- ✅ Performance : `next/font` avec `display=swap`, lazy components
- ✅ SEO : metadata sur chaque page, sitemap & robots dynamiques, OpenGraph
- ✅ Animations subtiles 0.4-0.6 s, easing `easeOut`
- ✅ Scalable : un service = un `.mdx`

---

## Licence

Code propriétaire vcomputer26 — utilisation interne uniquement.
