# TODO — AN-NOUR CENTER

## Accueil 3D léger — réalisé
- Présenter AN-NOUR CENTER en français à Cotonou-Godomey avec une vitrine responsive et lisible sur téléphone et ordinateur.
- Employer les photos locales fournies et présenter yaourts, jus, services informatiques, assistance, coordonnées et commande.
- Appliquer à `/` la profondeur CSS approuvée : perspective, couches d’ombres, élévation discrète des cartes ; aucun WebGL ; réduire les transformations sur petit écran et respecter `prefers-reduced-motion`.
- Conserver `/3d` comme alias informatif de la direction désormais utilisée sur l’accueil principal.
- Utiliser les tokens Tailwind CSS v4 définis par `@theme`, des contrôles focus visibles et un mot-symbole typographique temporaire ; aucun logo d’une autre entreprise n’est substitué.

## Catalogue public — réalisé
- Charger les produits actifs du catalogue MySQL dans l’ordre établi et les séparer entre YAOURT et JUS pour le passage de commande.
- Présenter nom, description si fournie, prix, unité et image fournis, avec une image locale autorisée ; relier chaque produit au formulaire de commande avec sa référence préselectionnée.
- Afficher un état utile et un lien WhatsApp si aucun article n’est disponible.

## Commandes et confirmation WhatsApp — réalisé
- L’utilisateur choisit un ou plusieurs produits avec quantités entières positives de 1 à 999 ; sans produit choisi, la validation explique qu’il faut sélectionner au moins un produit.
- Demander le nom complet (au moins 2 caractères, maximum 120), un téléphone (8 à 20 caractères) et une note optionnelle (maximum 500 caractères).
- Recalculer les prix à partir du catalogue serveur ; refuser les totaux entiers hors capacité ; enregistrer la commande, son total et les lignes d’articles en transaction atomique.
- Afficher total et référence ; proposer une confirmation WhatsApp préremplie contenant référence, lignes, total et coordonnées ; permettre une nouvelle commande.

## Prestations et contact — réalisé
- Présenter administration réseau/sécurité, installation/maintenance PC, câblage réseau, Sage 100 Saari, renouvellement CIP et paiement SBEE/SONEB.
- Fournir l’appel direct et WhatsApp au +229 97 94 70 67.

## Assistance et tickets — réalisé
- Demander le nom (2–100 caractères), le téléphone (8–20), le type de problème, une description (10–2000) et une capture facultative.
- Accepter PNG, JPEG, WebP ou GIF uniquement, avec limite de 4 Mo ; réduire côté navigateur à 1280 px maximum et JPEG qualité 80 % lorsque possible.
- Enregistrer le ticket au statut OUVERT avec horodatage et renseignements ; fournir référence et lien de rappel WhatsApp.
- Afficher les erreurs de validation sans créer le ticket ; réserver les captures à une route admin authentifiée et non-cacheable.

## Espace d’administration — pages réalisées ; initialisation sécurisée à terminer
- Conserver la connexion admin par e-mail/mot de passe avec hash Argon2, session HTTP-only sécurisée, limitation des tentatives et protection des écrans/actions ; aucun compte ou mot de passe par défaut du dépôt public ne doit être repris.
- Gérer les produits (création/modification : nom 2–120, description ≤300, prix entier ≥0 ou vide, unité ≤30, catégorie YAOURT/JUS/SERVICE, image locale sélectionnée, ordre 0–999, activation/réactivation) ; répercuter les changements sur l’accueil et le formulaire.
- Afficher les 100 commandes les plus récentes, leurs articles, contacts, notes, total et date ; modifier le statut parmi NOUVELLE, CONFIRMEE, LIVREE, ANNULEE.
- Afficher les 100 tickets les plus récents et mettre à jour OUVERT, EN_COURS, RESOLU.
- Demander via l’interface sécurisée WebDev SESSION_SECRET (minimum 32 caractères), ADMIN_EMAIL et ADMIN_PASSWORD (minimum 12 caractères) avant de pouvoir ouvrir la session administrateur.

## Migration MySQL et hébergement WebDev — base/migration réalisées ; publication à terminer
- Vérifier avant DDL les tables existantes en lecture seule : base applicative vide avant la migration.
- Créer le schéma par une migration additive répétable et enregistrée ; importer les 12 produits connus uniquement lorsque la table produits est vide. La migration `2026-12-11-001-annour-initial` est enregistrée et le catalogue de 12 lignes vérifié.
- Utiliser la base managée partagée entre développement et production ; aucune donnée de production ni aucun secret de la base PostgreSQL source n’est disponible dans le dépôt public.
- Conserver le projet WebDev initialisé et le dépôt canonique Manus ; ne pas pousser dans le dépôt GitHub source sans autorisation distincte.
- Définir l’endpoint de santé non authentifié et le contrat Docker/runtime ; compléter le checkpoint et la publication WebDev après configuration secrète et validation du logo officiel, ou décision explicite concernant le mot-symbole provisoire.
- Fournir une archive de code sans secrets, `.git`, `.next` ni `node_modules`.

## Vérification — résultat actuel
- Vitest : 3 tests de règles métier réussis.
- TypeScript : vérifié par `pnpm check` ; build Next.js de production : réussi.
- Refaire `pnpm check` après le dernier ajustement de rendu de capture ; vérifier les routes HTTP et Preview après le redémarrage du serveur.
