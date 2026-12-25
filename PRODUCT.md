# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Cible principale** (inféré des rubriques « Pour qui ? » du site existant) : dirigeants et responsables de PME, e-commerçants, marques qui vendent sur Amazon et les marketplaces, cabinets de services, indépendants — en France.
- **Situation** : ils évaluent un prestataire entre deux tâches opérationnelles (commandes, stock, factures, campagnes). Ils n'ont pas d'équipe technique interne, entendent parler d'IA partout et se méfient des agences qui vendent des outils ou des lignes de code.
- **Ce qu'ils cherchent** : quelqu'un qui comprend leur activité, leur dit quoi faire de l'IA et le fait fonctionner dans leurs outils.

## Product Purpose

Site vitrine de vcomputer26. Il doit faire comprendre l'offre en quelques secondes et déclencher une prise de contact via le formulaire. Succès = des demandes de diagnostic qualifiées.

## Positioning

Validé par le propriétaire du site le 24/12/2026 (refonte « option A ») :

vcomputer26 ne vend plus de la main-d'œuvre de développement mais du **conseil, de l'intégration IA et de l'accompagnement**, porté par un ingénieur à la fois technique et métier, intégré à l'équipe du client (Forward Deployed Engineer). La valeur est dans la méthode et la connaissance du métier, pas dans l'outil ni dans le code.

- **Quatre formats d'accompagnement** : Diagnostic IA & métier · Ingénieur déployé chez le client · Pilotage de projet (maîtrise d'ouvrage) · Formation des équipes aux workflows IA.
- **Méthode en quatre étapes** : Immersion → Cadrage → Intégration → Transmission.
- **Quatre domaines métier** : Vendre en ligne · Trouver des clients · Piloter l'activité · IA & automatisation.

## Operating Context

- **Vendre en ligne** : sites Next.js / WordPress / PrestaShop, marketplaces (Amazon, Cdiscount, ManoMano…), Amazon Vendor Central, EDI, gestionnaires de flux.
- **Trouver des clients** : Google Ads, Meta, LinkedIn, TikTok, tracking GA4, CRM de prospection GoHighLevel.
- **Piloter l'activité** : ERP Odoo, logiciels et CRM sur mesure.
- **IA** : Claude, OpenAI, RAG, agents, garde-fous.
- Entreprise basée à Marseille (13009).

## Capabilities and Constraints

- Stack en place : Next.js 16 (App Router), TypeScript strict, Tailwind CSS 3, Contentlayer (MDX), Framer Motion, Resend. Vercel déploie automatiquement la branche `main`.
- URLs à conserver pour le référencement : `/articles`, `/articles/[slug]` (9 pages), `/portfolio`, `/mentions-legales`.
- Le formulaire de contact poste sur `/api/contact` (Resend).
- **Faits non décidés — ne pas inventer** : tarifs, durées de mission, zone d'intervention sur site, taille de l'équipe.

## Brand Commitments

- Nom : **vcomputer26**, toujours en minuscules.
- Voix : « on / nous », vouvoiement du lecteur, phrases directes et concrètes.
- Logo : réseau de neurones stylisé (`public/logo.svg`). La forme est conservée.
- Signature historique : « Your Vision, Our Innovation ».
- Consigne de refonte graphique (24/12/2026) : l'ancien rendu (fond sombre, dégradés bleu-violet, cartes translucides) est jugé « très basique, très IA ». Direction visuelle libre, sans reprendre le style noir et or utilisé pour une autre marque.

## Evidence on Hand

- 10 projets réels dans `src/lib/projects.ts`, avec captures dans `public/portfolio/` : SFTE France (Odoo), Victor Gourmet, Private Honors (web et mobile), MyDeskiso (web et mobile), Odoo Commercial, Bazman, le site vcomputer26, et une marketplace de traiteurs en cours.
- Chiffres déjà publiés : 10+ années d'expérience, 120+ projets livrés, 80+ clients accompagnés.
- Engagement déjà publié : feuille de route concrète sous 48 h.
- **Absences** : pas de témoignages, pas de logos clients, pas de tarifs, pas de résultats chiffrés par client, pas de photos d'équipe. Ne rien fabriquer.

## Product Principles

1. Parler métier avant de parler technique.
2. La méthode avant l'outil.
3. Prouver par des cas réels, ne jamais inventer.
4. Rendre le client autonome : la transmission fait partie de la mission.
5. Une seule action demandée au visiteur : demander un diagnostic.
