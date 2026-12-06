# PPP — preuves à mobiliser dans les candidatures

Source : `PPP.pdf`, notes datées du 22 septembre 2025 au 3 décembre 2026. C'est un journal de travail : une ligne « plan » ou « problem » n'établit pas à elle seule une réalisation livrée. Les rapports S1/S2 et la grille du tuteur corroborent certains faits.

## Priorité 1 — Data engineering et analytics

**Reporting Spotify Ads et Spotify for Artists (octobre–novembre 2025).** Les notes décrivent le service d'import, les migrations de tables, le traitement des métriques campaign/ad set, les cas multi-campagnes et les requêtes des widgets. Le rapport S1 confirme la chaîne collecte → mapping → insertion/mise à jour et l'utilisation du module Spotify Ads.

> CV : « Développé des services d'import et de reporting pour Spotify Ads et Spotify for Artists, avec normalisation des métriques, gestion de campagnes multiples et requêtes pour les visualisations. »

> Lettre : « J'ai dû adapter un même reporting à des sources dont les structures et les fréquences de mise à jour différaient. J'ai travaillé sur les tables, les imports et les requêtes qui rendent les métriques exploitables dans les rapports. »

**Qualité des séries temporelles (2026, notamment novembre).** Les notes du 25–26 novembre décrivent des axes couvrant la période choisie malgré des observations manquantes, sans créer artificiellement des valeurs à zéro. À articuler avec les corrections backend de valeurs manquantes déjà décrites dans le profil.

> CV : « Corrigé l'affichage de séries temporelles incomplètes pour conserver la plage de dates sélectionnée sans transformer les observations manquantes en zéros. »

**Migration S3 → Google Cloud Storage (février–mars 2026).** Le PPP mentionne plusieurs milliers de fichiers, une interruption temporaire d'environ 600 éléments causée par un timeout et des reprises. Le rapport S2 décrit l'inventaire, le script et le rapport de contrôle. Le CTO a repris le déploiement et l'exécution en production : ne pas revendiquer cette étape ni une absence de perte démontrée.

> CV : « Développé un service Google Cloud Storage et un script de migration depuis S3 avec inventaire préalable et vérification des transferts. »

## Priorité 2 — Ingénierie logicielle et produit

**Architecture frontend (juillet–août 2026).** Les notes retracent le regroupement des espaces Artist/Company, une première solution de routage révisée après découverte de ses limites, la mutualisation de requêtes et la migration vers des modules par fonctionnalités. Le 22 juillet, une passe sur Artist V2 est signalée comme en production. C'est un bon exemple d'arbitrage technique et de correction d'une décision initiale.

> CV : « Contribué à la restructuration des espaces Artist et Company : routage simplifié, requêtes partagées et migration de composants vers une architecture par fonctionnalités. »

> Entretien : expliquer pourquoi la navigation dynamique initiale compliquait l'ouverture des espaces dans deux onglets et pourquoi un routage explicite par URL a été retenu.

**Onboarding HubSpot (août–novembre 2026).** Le PPP mentionne le client API, le service de disponibilité et réservation, le raccordement frontend, les formulaires selon le profil et les tests de réservation. Il ne chiffre ni conversion ni usage.

> CV : « Développé l'intégration HubSpot d'un parcours d'onboarding, de la consultation des disponibilités à la réservation, avec tests du routage et des appels backend. »

**Mailing transactionnel et observabilité (mars–avril 2026).** La réalisation est plus précise que « ajout de tests » : scénarios de campagne, exécution horaire en préproduction, logs structurés et tableau Grafana de suivi. Distinguer ce qui est implémenté des alertes simplement prévues dans le plan.

> CV : « Mis en place des tests de bout en bout planifiés pour le mailing transactionnel, avec journaux structurés et tableau Grafana de suivi en préproduction. »

**Tableau partagé (novembre–décembre 2026).** Préférences de colonnes avec validation Zod, puis composant DataTable sur TanStack Table : tri, pagination, sélection, défilement et états de chargement. En construction au 3 décembre ; demander confirmation de fusion avant de le présenter comme livré.

> CV après confirmation : « Développé un composant de tableau réutilisable avec tri, pagination, sélection et préférences de colonnes persistées et validées. »

## À ne pas transformer en résultats

- Les propositions de graphiques Grafana (P50/P95, prédiction du quota Soundcharts) sont des idées, pas des fonctions livrées selon le PPP.
- « Plusieurs milliers de fichiers » décrit l'ordre de grandeur du périmètre de migration, pas un taux de réussite.
- Le PPP ne démontre ni hausse de conversion, ni baisse de latence, ni économie chiffrée, ni adoption utilisateur.
- Vérifier la confidentialité de chaque chiffre et le statut des développements récents avec Base for Music avant diffusion externe.
