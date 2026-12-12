# Plan — Refonte AN-NOUR CENTER

## Périmètre et approche

Refondre le site français AN-NOUR CENTER à Godomey en conservant les produits, photos, informations métier et parcours du dépôt fourni. La nouvelle implémentation vit dans le projet WebDev Manus ; le dépôt GitHub fourni sert de référence de lecture et ne sera pas modifié. L’accueil adopte la direction 3D légère approuvée : profondeur CSS, perspective, ombres en couches et élévation discrète, sans WebGL.

Le dépôt source est une application Next.js / React / TypeScript avec Tailwind CSS v4 et Prisma/PostgreSQL. Le projet hébergé utilise Next.js, React, TypeScript, Tailwind CSS v4 et la base MySQL managée WebDev. Les tables et la migration sont portées en SQL MySQL, sans Prisma runtime. Les données de production et les secrets de l’ancienne base ne figurent pas dans le dépôt public : seule la liste de 12 produits connue du seed est importée au premier démarrage de la base managée, et aucune reprise de production n’est promise. L’administration garde l’accès par email/mot de passe, avec Argon2, session serveur et limitations de tentatives ; aucun mot de passe par défaut du dépôt n’est repris.

## Design — « Marché contemporain de Godomey », relief 3D léger

- **Mouvement** : éditorial de marché contemporain, chaleureux et tactile, sans imitation de motifs culturels génériques ; profondeur CSS douce, pas d’objet 3D virtuel.
- **Principes** : vraies photos du dépôt d’abord ; lecture mobile immédiate ; actions visibles ; densité modérée et hiérarchie éditoriale.
- **Philosophie couleur** : crème avoine pour la chaleur, vert profond pour l’ancrage, safran comme accent parcimonieux ; les contrastes et couleurs viennent de la palette existante.
- **Paradigme de mise en page** : grande ouverture asymétrique, photo de produit en vedette, catalogue en séquence, section service contrastée et assistance directement accessible.
- **Signatures visuelles** : sur-titres en petites capitales, étiquettes ovales couleur safran, photographie encadrée avec prix et cartes à ombres étagées.
- **Interactions** : navigation compacte, actions de commande claires, confirmation WhatsApp, formulaires lisibles, messages de validation utiles, focus clavier visible et commandes tactiles d’au moins 44 px.
- **Animation** : entrée légère et micro-élévation CSS ; réduction sur téléphone quand approprié ; animations et transformations désactivées sous `prefers-reduced-motion`.
- **Typographie** : pile locale Avenir Next / Segoe UI / sans-serif système selon la fiche du projet, sans chargement réseau ; grands titres compacts et texte courant lisible.
- **Essence** : produits du jour et services pratiques de proximité à Cotonou-Godomey ; chaleureux, fiable, direct.
- **Voix** : français accueillant et concret. Exemples : « Du bon, du frais, tout près. » / « Un souci avec votre PC ? Parlons-en. »
- **Wordmark et logo** : le site utilise le mot-symbole texte AN-NOUR CENTER déjà présent dans l’aperçu approuvé. Le fichier de logo officiel reste à confirmer ; les identités publiques d’autres « Nour Center » ne sont pas réutilisées et aucun logo fictif n’est dessiné.
- **Couleur signature** : vert profond de la palette du projet, soutenu par avoine et safran.

### Tokens Tailwind v4

Les tokens sont déclarés dans `src/app/globals.css` via `@theme` et les utilitaires Tailwind CSS v4. Les composants partagent fond crème, surface, vert de marque/profond, accent safran, teinte mute, bordure, rayon et ombre. Les styles CSS dédiés sont réservés aux champs, au relief 3D, aux animations et aux préférences de mouvement réduit.

## Structure du projet

- `src/app/` : routes publiques `/`, `/commander`, `/assistance`, alias `/3d`, zone `/admin` et endpoint de santé ; Server Actions pour les commandes, tickets, comptes admin et produits.
- `src/components/` : en-tête et pied de page réutilisables.
- `src/lib/` : pool MySQL, accès catalogue, règles métier, dates/prix et sessions/admin.
- `scripts/` : migration SQL répétable, bootstrap à partir de secrets et commandes Next de développement/production.
- `data/products.json` : catalogue connu du seed source, importé seulement lorsque la table produits est vide.
- `public/img/` : photos produit présentes dans le dépôt fourni ; aucun mot-symbole n’est incrusté dans les photos.
- `public/manus-routes.json` : inventaire des routes de pages.
- `Dockerfile` : installation à partir du lockfile, build Next et commande de production.
- `plan.md`, `TODO.md`, `brand-spec.md` : décisions de conception, critères fonctionnels et limites de marque.

## Modèle fonctionnel

- Catalogue public : produits actifs des catégories YAOURT/JUS, description, prix/unité si fournis et image locale validée ; informations de service affichées séparément.
- Commandes : choix de produits et quantités entières bornées à 999 ; nom ≥2 caractères, téléphone 8–20 caractères, note ≤500 ; prix recalculés côté serveur ; commande et lignes insérées en transaction ; total puis confirmation WhatsApp avec référence, lignes et coordonnées.
- Assistance : nom 2–100, téléphone 8–20, description 10–2000, catégorie, capture facultative PNG/JPEG/WebP/GIF ≤4 Mo ; compression côté client à 1280 px / JPEG qualité 80 % lorsque possible ; stockage en ticket, référence et rappel WhatsApp.
- Administration : authentification par mot de passe, session requise pour les pages admin ; création/modification et activation des produits ; traitement des commandes (`NOUVELLE`, `CONFIRMEE`, `LIVREE`, `ANNULEE`) et tickets (`OUVERT`, `EN_COURS`, `RESOLU`).

## Limites et migration

L’inventaire du schéma managé a été contrôlé en lecture seule avant migration ; la base était vide. Les tables applicatives sont créées par migration additive et le catalogue source est importé uniquement dans une table vide. Le dépôt public ne donne ni données de production, ni adresse de livraison vérifiée, ni informations d’accès de l’admin source. La première configuration du compte d’administration et de la clé de session est demandée via les champs secrets protégés de WebDev. L’adresse et le numéro WhatsApp connus du code source sont conservés. Aucun push au dépôt GitHub fourni n’est prévu ; la sauvegarde canonique se fait dans le dépôt Manus et la publication via WebDev.
