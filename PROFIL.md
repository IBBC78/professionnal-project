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
* **Garde-fou strict** : Ne déduire de cette expérience **aucun résultat chiffré**, **aucune responsabilité exclusive** sur le produit, ni **aucune expertise non attestée**.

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
* **Domaines visés** : **Data Science** et **Développement Logiciel**.
* **Zone géographique** : **Île-de-France**, avec préférence pour **Paris** ou les secteurs proches des **Yvelines**.
* **Période visée** : Début souhaité **dès maintenant** (à partir du 5 décembre 2026) jusqu'à **septembre 2027 inclus** ; fin visée en **septembre 2028** (diplomation). Vérifier la compatibilité de durée avec septembre 2028.
* **Typologie d'employeurs** : Privilégier les **grands groupes** ; **PME acceptées** ; **exclure les startups**.

### Points ouverts (À confirmer avant tout filtrage ou génération en série)
Les paramètres suivants **ne sont pas encore figés** et doivent faire l'objet d'une confirmation utilisateur avant d'automatiser un scoring ou un lot de candidatures :
1. Intitulés de postes prioritaires et intitulés à écarter dans chacun des deux domaines (*Data Science* / *Développement Logiciel*).
2. Date de début précise et rythme d'alternance souhaité.
3. Villes exactes acceptées, temps de trajet maximal et modalités de télétravail.
4. Langue souhaitée (`fr` ou `en`) selon le type d'offre.
5. Contraintes éventuelles de visa, d'autorisation de travail ou de mobilité.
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
