# Profil de Référence — Ibrahima Baldé Cissé

> **Rôle du document** : Source de vérité unique pour le filtrage d'offres et la génération des CV (`CV.md`) et lettres de motivation (`LM.md`).  
> **Règle d'or** : **Zéro extrapolation.** Ne jamais ajouter de fait absent de ce document ou des templates fournis. En cas de divergence future, demander confirmation avant de modifier un fait personnel ou un critère de recherche.

---

## 1. Identité & Coordonnées

| Champ | Valeur de référence | Note technique / Vérification |
| :--- | :--- | :--- |
| **Nom complet** | Ibrahima Baldé Cissé | Le template CV utilise `Ibrahima Balde Cisse` (sans accents) : conserver ce choix typographique tant que le rendu PDF n'a pas été vérifié. La lettre et ce fichier utilisent la forme accentuée. |
| **Localisation** | Paris, France | — |
| **Téléphone** | `+33 7 83 09 96 74` | Vérifier la cohérence dans les templates avant toute diffusion externe (`README.md`). |
| **Courriel** | `ibrahima.balde.cisse@gmail.com` | Vérifier avant diffusion externe. |
| **LinkedIn** | [linkedin.com/in/ibrahimabaldecisse](https://www.linkedin.com/in/ibrahimabaldecisse) | Indiqué dans le CV. |

---

## 2. Formation & Enseignements

* **Établissement** : **CY Tech** (Cergy) — Étudiant en **2e année du cycle ingénieur**, filière **Génie Informatique**.
* **Période** : Début des études en **2023** ; diplôme attendu en **septembre 2028** *(le CV mentionne uniquement « Expected 2028 »)*.
* **Rythme d'alternance indiqué par l'étudiant (6 décembre 2026)** : 2 semaines école / 2 semaines entreprise en ING2, puis 1 semaine / 1 semaine en ING3.
* **Enseignements mentionnés (2026–2027)** : Algorithmique avancée, bases de données avancées et NoSQL, programmation fonctionnelle, analyse de données, statistique inférentielle, séries temporelles.
  * *Contrainte* : Présenter ces matières comme des enseignements suivis/mentionnés par le CV, **sans supposer qu'ils ont tous déjà été validés**.

---

## 3. Expérience Professionnelle (Faits attestés)

### Développeur Full Stack en apprentissage — Base for Music (Paris | Depuis septembre 2025)
* **Produit & Périmètre** : Contribution à la refonte d'un tableau de bord d'analyse pour artistes (plus de 10 pages), sur les volets frontend et API backend (**React, NestJS, SQL, Kysely**).
* **Intégrations tierces** : Connexion aux API **Spotify**, **HubSpot** et **Soundcharts**.
* **Ingénierie des données & Séries temporelles** :
  * Traitement de sources de données hétérogènes, de valeurs manquantes et de fréquences de mise à jour variables.
  * Investigation des valeurs manquantes et des intervalles incohérents faussant les visualisations de séries temporelles et les indicateurs de campagne.
  * Harmonisation côté backend : propagation de la dernière valeur connue (*forward fill*) et alignement des intervalles temporels sur la fréquence de mise à jour des sources.
* **Qualité & Sécurité** : Contribution aux tests automatisés, aux revues de code et à des fonctionnalités d'authentification par jeton.
* **Reporting Spotify Ads et Spotify for Artists (rapport S1 2025–2026, PPP)** : Développement de services d'import et de reporting pour ces deux sources. Chaîne documentée : récupération de l'identifiant artiste, collecte, mise en forme des données, puis insertion ou mise à jour en base. Travail sur les schémas de métriques, campagnes et ad sets, les vues par audience et les requêtes des widgets de reporting. Les sources présentaient des champs absents ou des formats différents ; les campagnes multiples et les données « lifetime » ont demandé une logique spécifique. Le rapport S1 indique que le module Spotify Ads permettait l'import automatique et la consultation des performances. Ne pas attribuer à Ibrahima la refonte intégrale de Reporting V2 ni les intégrations Meta, YouTube ou TikTok.
* **Estimation de ROI (rapport S1)** : Réintégration d'une fonctionnalité existante ; transcription en TypeScript de formules fournies dans un tableur et vérification des calculs par rapport aux exemples attendus. Ne pas présenter ces formules comme une modélisation conçue par Ibrahima.
* **Migration de stockage (rapport S2 2025–2026)** : Développement d'un service backend pour Google Cloud Storage et d'un script de migration depuis AWS S3, avec inspection préalable, inventaire et rapport de vérification des fichiers transférés. Le CTO a repris le déploiement et l'exécution en production : ne pas créditer Ibrahima de cette phase ni affirmer une économie chiffrée ou zéro perte constatée.
* **Mailing transactionnel (rapport S2)** : Contribution au service d'envoi via Customer.io, couvrant de nombreuses combinaisons de scénarios de campagne et de langues (le rapport évoque plus de 200 typologies). Mise en place d'un test de bout en bout de l'envoi à la réception et de tableaux de bord de suivi, alimentés notamment par des tests planifiés à une fréquence horaire. Ne pas assimiler le nombre de typologies au nombre d'e-mails effectivement envoyés.
* **Artist V2 (rapport S2, bilan intermédiaire)** : Développement de pages et composants de campagne, paramètres, factures et audience selon les maquettes Figma ; mutualisation d'un composant de factures entre Company V2 et Artist V2, avec correction d'un filtre affecté par cette mutualisation. Le rapport précise que l'application était encore en développement à la fin du semestre.
* **Travaux récents consignés dans les PPP (novembre–décembre 2026)** : Correction de l'axe des dates des graphiques pour couvrir la plage sélectionnée sans inventer des mesures à zéro ; itérations sur une carte d'audience monde/continent/pays et tests de navigation ; contribution à un tableau générique basé sur TanStack Table avec tri, pagination, sélection, colonnes fixes et états de chargement, en cours de construction au 3 décembre. Les PPP sont des notes de travail : vérifier la fusion et la mise en production avant de décrire ces fonctions comme livrées.
* **Architecture des applications frontend (PPP, juillet–août 2026)** : Contribution à la réunion des espaces Artist et Company dans une application Dashboard avec routage, gestion des rôles et thème associé ; simplification du routage après constat de limites de la première approche ; mutualisation des requêtes et composants. En août, contribution à la migration vers une architecture organisée par fonctionnalités (`auth`, `landing`, `embed`, `onboarding`, puis espaces Artist/Roster), au nettoyage de code ancien et à la correction d'importations et de dépendances circulaires. Les notes du 22 juillet indiquent qu'une passe sur Artist V2 était alors en production. Ne pas attribuer à Ibrahima la totalité de l'architecture du produit.
* **Onboarding et HubSpot (PPP, août puis novembre 2026)** : Création d'un client et d'un service backend pour les disponibilités et réservations HubSpot ; raccordement du frontend et développement d'un parcours selon le profil client, avec persistance locale des étapes. Les notes de novembre mentionnent des tests des disponibilités, du routage et des réservations, ainsi que l'ajout du pays et du téléphone transmis à HubSpot. Vérifier le périmètre effectivement déployé avant toute affirmation sur l'adoption ou la conversion.
* **Tests et observabilité du mailing (PPP, avril 2026)** : Les notes datées des 14 et 15 avril documentent un ordonnanceur horaire fonctionnel en préproduction, des journaux structurés par scénario et un tableau Grafana de réussite des tests mail. Les plans détaillés dans le PPP ne doivent pas être confondus avec toutes les alertes et métriques effectivement implémentées.
* **Composants de tableaux (PPP, novembre–décembre 2026)** : Mise en place de préférences de colonnes (affichage, ordre, configurations enregistrées) avec validation Zod et tests ; développement d'un composant DataTable partagé reposant sur TanStack Table et migration initiale d'une table de campagnes. Les notes au 3 décembre décrivent un chantier encore en cours ; ne pas le présenter comme déployé partout.
* **Méthodes de travail (déclaration de l'étudiant, 6 décembre 2026)** : Usage quotidien d'agents IA pour aider à implémenter, avec revue humaine, tests et pipelines de merge request ; travail avec GitHub/GitLab, SSH et tmux. Ne pas transformer cet usage en expérience de développement de modèles d'IA.
* **Évaluation du maître d'apprentissage (grille CY Tech fournie en décembre 2026)** : Cases « Très bien » cochées pour les critères professionnels et techniques renseignés. Commentaires : montée en autonomie rapide, capacité à reprendre l'existant, livrables utilisables en production, compréhension des API hétérogènes et de la fiabilité des métriques ; autonomie et force de proposition face aux imprévus. Ce sont des appréciations du tuteur, non des résultats quantifiés à attribuer au candidat.
* **Garde-fou strict** : Ne déduire de cette expérience **aucun résultat chiffré non attesté**, **aucune responsabilité exclusive** sur le produit, ni **aucune expertise non attestée**.
  * **Précision** : Les nombres explicitement présents dans les sources (plus de 10 pages, plus de 200 typologies de mails, fréquence horaire des tests) décrivent un périmètre ou une fréquence, pas un gain de performance ou un volume d'utilisateurs. Leur usage public reste soumis à la confidentialité de l'entreprise.

### Exemples à sélectionner pour une candidature (un récit principal par lettre)

Ces exemples servent à choisir une situation pertinente, pas à tout raconter dans la même lettre. Les formulations du CV et de la lettre doivent rester proportionnées à la mission réellement exercée.

| Situation | Problème et action personnelle attestés | Ce que cela montre | Limite |
| :--- | :--- | :--- | :--- |
| Reporting Spotify Ads / Spotify for Artists | Sources de formats différents, métriques manquantes et campagnes multiples ; développement des imports, du mapping et des requêtes de reporting. | Mettre des données externes en état d'être exploitées dans un produit. | Ne pas s'attribuer toute la refonte du reporting ni un gain chiffré. |
| Séries temporelles des dashboards | Observations manquantes et rythmes de mise à jour distincts ; investigation des intervalles, traitement backend et correction de l'axe des dates sans créer de faux zéros. | Distinguer une absence de mesure d'une valeur nulle et fiabiliser la lecture d'un indicateur. | Ne pas présenter le *forward fill* comme une règle universelle ou une expertise ML. |
| Migration S3 vers Google Cloud Storage | Risque de fichiers omis ; développement d'un service, d'un inventaire avant migration et d'un contrôle des transferts. | Concevoir une opération vérifiable et tenir compte du risque opérationnel. | Le CTO a repris l'exécution en production ; aucun montant économisé ni taux de réussite établi. |
| Architecture Artist / Company | Première approche de routage trop complexe pour l'usage ; simplification par URL, mutualisation de requêtes et migration vers des modules par fonctionnalités. | Réviser un choix technique à partir d'une contrainte réelle et collaborer sur une refonte. | Contribution à une architecture collective, pas responsabilité exclusive. |
| Onboarding HubSpot | Besoin de relier étapes du parcours, disponibilités et réservation ; création de services backend, raccordement frontend et tests de plusieurs cas. | Faire tenir ensemble logique métier, API et expérience utilisateur. | Pas de taux de conversion ni de déploiement complet confirmé. |
| Mailing transactionnel | Nombreux scénarios et langues ; contribution au service Customer.io, test de bout en bout, exécution horaire en préproduction et suivi Grafana. | Vérifier un parcours complet et rendre les erreurs visibles. | Les alertes détaillées dans les plans du PPP ne sont pas toutes attestées comme implémentées. |
| Tableau partagé (fin 2026) | Multiplication des tableaux et de leurs comportements ; création en cours d'un composant DataTable et de préférences de colonnes testées. | Réutilisation de composants, états d'interface et qualité des interactions. | Chantier encore en cours au 3 décembre 2026 : vérifier sa fusion avant de le dire livré. |

**Choix éditorial** : Pour une offre data, examiner d'abord reporting Spotify, séries temporelles et migration. Pour une offre d'ingénierie logicielle, examiner architecture Artist/Company, onboarding et mailing. Pour une offre IA appliquée, parler des données, des tests ou de l'usage contrôlé d'agents IA seulement si le lien avec la mission est précis ; ne pas prétendre avoir développé un modèle d'IA.

---

## 4. Projets Académiques (Faits attestés)

### 1. SmartRace — Plateforme de gestion de course automobile en temps réel
* **Stack** : TypeScript, AdonisJS, PostgreSQL / Supabase, Socket.IO, Docker.
* **Réalisations** : Conception et développement de composants backend et base de données ; moteur de simulation (temps au tour, résultats par secteur, classements, événements en direct) ; diffusion temps réel via Socket.IO ; conteneurisation Docker.

### 2. C-Wire — Traitement de données de centrales électriques
* **Stack** : Langage C (arbres AVL), outils en ligne de commande Unix.
* **Réalisations** : Traitement de jeux de données qualifiés de « volumineux » par le CV.
* **Garde-fou strict** : Le CV n'indique ni la taille exacte des fichiers ni de métrique de performance — **ne pas en inventer**.

### 3. Urban Data Dashboard — Analyse et visualisation de données
* **Stack** : Python, Pandas, Matplotlib, API Banque mondiale.
* **Réalisations** : Récupération et nettoyage d'indicateurs de développement urbain ; analyse et visualisation de tendances économiques et urbaines pour comparer les jeux de données.

---

## 5. Compétences, Langues & Centres d'intérêt

> **Contrainte d'interprétation** : Ces éléments attestent une utilisation ou une mention dans le CV. Ils ne définissent pas à eux seuls un niveau d'expertise ou de maîtrise senior.

| Catégorie | Éléments attestés dans le dépôt |
| :--- | :--- |
| **Langages** | Python, TypeScript, C, SQL, R |
| **Backend & API** | NestJS, AdonisJS, API REST, Socket.IO |
| **Frontend** | React, Next.js |
| **Bases de données & Data** | PostgreSQL, Supabase, Kysely, Pandas, Matplotlib |
| **Outils & Pratiques** | Git, Docker, Unix/Linux, Jira, tests automatisés, revues de code |
| **Langues** | Français (natif), Anglais (professionnel), Chinois (élémentaire) |
| **Centres d'intérêt** | Génie logiciel, sport automobile, musique, piano |

---

## 6. Critères de Recherche d'Alternance

### Critères établis (Filtres actifs)
* **Type de contrat** : **Alternance uniquement** (écarter strictement les stages, CDI ou CDD sans alternance).
* **Domaines visés (priorités précisées le 6 décembre 2026)** : d'abord **Data Science, Data Analytics et IA appliquée** ; également **Data Engineering** et **développement full-stack**.
* **Zone géographique** : **Île-de-France**, avec préférence pour **Paris** ou les secteurs proches des **Yvelines**.
* **Période visée** : Nouvelle alternance **idéalement dès janvier 2027**, avec contrat permettant d'aller jusqu'au diplôme prévu en 2028. Aucune date de fin de l'alternance actuelle n'est confirmée ; le risque de séparation annoncé par le CTO est budgétaire et non lié aux performances.
* **Typologie d'employeurs** : Une ancienne version du profil privilégiait les grands groupes et excluait les startups ; le brief utilisateur plus récent ne reprend pas cette exclusion. Ne pas écarter une offre pour ce seul motif sans confirmation.
* **Nationalité déclarée** : française et sénégalaise. À utiliser seulement pour vérifier les conditions de mobilité ou de droit au travail, pas sur le CV sauf nécessité explicite.

### Mobilité internationale distincte de l'alternance
* **Stage recherché** : 9 à 12 semaines, intégralement entre le **7 juin et le 31 août 2027** ; Canada et Angleterre d'abord, puis autres destinations où le travail peut se faire en anglais.
* **Domaines** : priorité aux stages rémunérés de recherche en Data Science / IA, puis aux autres stages data ; Software Engineering ensuite.
* **Contrainte ouverte** : compatibilité avec la continuité d'une nouvelle alternance et validation de CY Tech. Un report à 2028 est une option à examiner, pas une décision.

### Points ouverts (À confirmer avant tout filtrage ou génération en série)
Les paramètres suivants **ne sont pas encore figés** et doivent faire l'objet d'une confirmation utilisateur avant d'automatiser un scoring ou un lot de candidatures :
1. Intitulés de postes prioritaires et intitulés à écarter dans chacun des deux domaines (*Data Science* / *Développement Logiciel*).
2. Date de début contractuelle précise (rythme communiqué ci-dessus).
3. Villes exactes acceptées, temps de trajet maximal et modalités de télétravail.
4. Langue souhaitée (`fr` ou `en`) selon le type d'offre.
5. Conditions administratives du stage international selon le pays et validation par CY Tech (nationalités communiquées ci-dessus).
6. Pondération/priorité entre Data Science et Développement Logiciel pour départager les offres.

---

## 7. Règles Opérationnelles pour Codex

* **Pas de batch automatique** : Ne pas calculer de score d'adéquation ni générer de candidatures en série tant que les 6 points ouverts ci-dessus ne sont pas confirmés.
* **Isolation des tests** : Une offre fournie ponctuellement pour un essai ne devient pas une préférence permanente.
* **Pas d'envoi autonome** : Ne jamais postuler automatiquement.
* **Traçabilité stricte** : Chaque affirmation dans un CV (`CV.md`) ou une lettre (`LM.md`) doit être directement reliée aux faits de ce fichier ou d'un document fourni. Adapter la formulation à l'offre sans altérer les faits.

---

## 8. Sources du Dépôt

* **Conversation / Brief du 5 décembre 2026** : Identité, formation, critères de recherche et règles de candidature.
* `templates/cv/cv.tex` : Formation, expérience, projets, compétences, langues, intérêts et coordonnées (non accentuées).
* `templates/lettre/lettre.tex` : Identité accentuée, coordonnées et modèle historique de candidature en analyse de données.
* `README.md` : État du dépôt et rappel de vérification des coordonnées avant diffusion.
* **Documents fournis en décembre 2026** : `PPP.pdf` (notes de travail de septembre 2025 à décembre 2026), rapports d'apprentissage 2025–2026 S1 et S2, `Grille Evaluation apprentissage CY TECH - Rempli par MA.xlsx`. La version `.numbers` de la grille accompagne le fichier `.xlsx` ; les appréciations citées ici proviennent du `.xlsx`.
* **Conversation du 6 décembre 2026** : priorités alternance et mobilité, nationalités, rythme CY Tech, pratique des agents IA et absence de métriques comparatives établies.
