# GSIA TOGO ASSISTANT — Version 1

Base initiale de l'application : interface responsive, inscription/connexion, catalogue des démarches et espace citoyen de départ.

## Inclus
- Interface web en français, responsive.
- Inscription et connexion avec mots de passe hachés (bcrypt).
- Session JWT dans un cookie HTTP-only.
- Catalogue initial alimenté par PostgreSQL.
- Protection HTTP (Helmet), validation des entrées et limitation des tentatives d'authentification.
- Script de création d'un administrateur.

## Pas encore inclus
Paiement Mixx, validation manuelle, droits d'accès de 30 jours, assistant IA, base documentaire officielle, voix et langues locales. Ils seront ajoutés dans les versions suivantes.

## Installation
1. Installer Node.js 20+ et PostgreSQL.
2. Créer la base `gsia_togo`.
3. Copier `.env.example` vers `.env` et renseigner `DATABASE_URL`.
4. Générer un secret aléatoire long pour `JWT_SECRET` (au moins 32 caractères).
5. `npm install`
6. `npm run db:init`
7. `npm run dev`
8. Ouvrir `http://localhost:3000`.

## Déploiement Railway
Créer un service PostgreSQL et un service Node.js connecté au dépôt GitHub. Définir `DATABASE_URL`, `JWT_SECRET`, `NODE_ENV=production`, `APP_ORIGIN` avec l'URL publique exacte et `COOKIE_SECURE=true`. Commande de démarrage : `npm start`.

## Création de l'administrateur
Définir temporairement `ADMIN_EMAIL` et `ADMIN_PASSWORD` (14 caractères minimum) dans l'environnement, puis exécuter `npm run admin:create`. Ne jamais publier ces valeurs.

## Règles métier déjà affichées
1 000 F CFA d'accompagnement GSIA par démarche. Après confirmation manuelle du paiement, la version 2 ouvrira 30 jours d'accès à une seule démarche, avec toutes les questions complémentaires liées incluses. Les frais GSIA restent distincts des frais officiels de l'État.

Le catalogue actuel est une structure de navigation : aucune liste de pièces, tarif public, délai ou adresse administrative n'est présenté comme officiellement vérifié.

