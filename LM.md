# Rédiger une lettre de motivation personnalisée

Ce guide pilote la génération d'un **brouillon** à relire avant envoi. Il adapte au profil d'Ibrahima la méthode de [MonCVParfait, « Comment faire une bonne lettre de motivation en 2026 ? »](https://www.moncvparfait.fr/lettre-de-motivation/comment-faire), dont le texte a été fourni par l'utilisateur le 8 décembre 2026. La progression recommandée est **vous → moi → nous**, après une préparation de l'offre, puis une demande d'entretien et une formule de politesse. La mise en page LaTeX reste celle du dépôt.

## 1. Préparer la candidature avant toute phrase

### Lire l'offre et connaître l'entreprise

1. Essayer d'ouvrir l'URL de l'offre enregistrée dans `offres/catalogue.json`. Vérifier qu'elle correspond à une alternance et identifier l'employeur final. Relever uniquement les éléments effectivement accessibles : intitulé, référence, lieu, missions, équipe, rythme ou date. Si l'ouverture directe échoue, chercher des extraits indexés de l'annonce officielle. Ils doivent confirmer le poste, l'employeur et suffisamment de missions pour personnaliser la lettre ; une simple ligne de résultat ne suffit pas.
2. Séparer dans une courte analyse de travail les **exigences essentielles** des éléments simplement souhaités. Repérer le problème que le poste cherche à traiter, pas seulement la liste d'outils. Une mention de Python, Kubernetes ou d'IA dans l'annonce n'autorise pas à prétendre les maîtriser.
3. Lire une page officielle de l'employeur. Garder **un seul fait utile** à la lettre : produit, public, projet, méthode de travail ou enjeu directement lié au poste. Vérifier ce fait à la source. Une réputation, une valeur ou un résultat commercial non vérifié ne doit pas être repris.
4. Chercher le nom du destinataire **dans l'annonce ou une source officielle fiable**. S'il n'est pas établi, conserver « Madame, Monsieur, ». Ne jamais inventer un nom, une fonction ou une adresse postale pour remplir l'en-tête. Le générateur ne personnalise actuellement pas ce champ : si un nom vérifié est disponible, le signaler pour adaptation avant envoi.
5. Enregistrer les URL effectivement consultées dans `letter_sources`. Au moins une doit soutenir le fait d'entreprise utilisé dans la lettre. Si l'annonce n'a été lue que dans des extraits indexés, signaler `limited`, décrire précisément cette limite et ne reprendre que les faits visibles. Si le poste, ses missions ou l'identité de l'employeur restent trop incertains, déclarer la recherche indisponible et **ne pas fabriquer de lettre personnalisée**.

### Sélectionner la preuve pertinente

Comparer l'offre avec `PROFIL.md`, en particulier « Exemples à sélectionner pour une candidature ». Choisir **une réalisation principale** et, seulement si nécessaire, une seconde preuve distincte. Préparer pour chacune : le contexte, le problème, l'action précise d'Ibrahima, l'arbitrage ou la difficulté, puis le résultat **réellement attesté**. Pour une fonctionnalité nouvelle, le résultat peut être un service utilisable, un contrôle ajouté ou une fonctionnalité livrée ; aucun avant/après chiffré n'est requis.

| Besoin dominant de l'offre | Piste à examiner dans le profil | Question qui rend le récit concret |
| :--- | :--- | :--- |
| Intégrer et préparer des données | Reporting Spotify Ads / Spotify for Artists | Quelles différences de format ou de granularité ont demandé une décision de mapping ? |
| Fiabiliser des indicateurs | Séries temporelles des dashboards | Comment distinguer une valeur manquante d'un véritable zéro ? |
| Migrer ou sécuriser un traitement | Migration S3 vers Google Cloud Storage | Comment l'inventaire et le rapport de contrôle rendaient-ils le transfert vérifiable ? |
| Construire une application maintenable | Architecture Artist / Company | Pourquoi le premier routage a-t-il été simplifié ? |
| Relier produit, API et parcours client | Onboarding HubSpot | Quels cas de disponibilité et de réservation ont été testés ? |
| Assurer la qualité d'un service | Mailing transactionnel | Que vérifiait le test de bout en bout, et que rendait visible Grafana ? |

Ces questions servent à sélectionner des faits, pas à inventer une réponse. Si le lien entre l'exemple et la mission exige une analogie artificielle, choisir une autre réalisation. **Ne pas dérouler chronologiquement le CV** : la lettre apporte une décision, une difficulté ou une motivation que les puces du CV ne racontent pas.

## 2. Respecter les éléments formels du guide

Le gabarit prend en charge les coordonnées cohérentes avec le CV, la date, le destinataire, l'objet, l'appel, la formule de politesse et la signature. L'objet doit annoncer « Candidature au poste de [intitulé exact] » ; ajouter une référence uniquement si elle figure explicitement dans l'offre. Le corps ne répète pas cet intitulé pour remplir l'accroche. L'adresse complète de l'employeur et le nom du recruteur ne sont insérés que s'ils sont vérifiés et si le générateur les permet ; une ville connue vaut mieux qu'une adresse inventée.

En français, employer « Madame, Monsieur, » si le destinataire est inconnu, puis une formule finale professionnelle de type « Veuillez agréer, Madame, Monsieur, mes salutations distinguées. » Le candidat signe de son nom complet. Le vouvoiement est constant. En anglais, garder des conventions anglaises adaptées ; ne pas traduire mécaniquement une formule française.

## 3. Construire l'argumentaire « vous → moi → nous »

Les champs `you`, `me`, `us`, `closing` sont des **emplacements techniques**. Dans le PDF, ils apparaissent dans cet ordre. Il faut écrire le corps **comme une seule lettre**, avec une progression et des transitions, jamais comme quatre réponses séparées. Trois paragraphes de corps suffisent généralement ; adapter leur longueur au sujet plutôt que remplir un quota.

### `you` — une accroche tournée vers le poste et l'entreprise

Ouvrir en deux ou trois phrases sur **l'enjeu précis du poste** et la raison pour laquelle il attire Ibrahima. Utiliser le fait d'entreprise vérifié qui éclaire cet enjeu. On peut faire apparaître dès ce paragraphe un lien bref avec son parcours, mais garder le récit détaillé pour `me`. Éviter les ouvertures automatiques (« Actuellement étudiant…, je vous présente ma candidature »), le résumé de l'annonce, les compliments interchangeables et la fiche descriptive de l'entreprise. Ne pas répéter l'objet.

Une bonne première phrase permet de comprendre **pourquoi cette mission-là** intéresse le candidat. Une entreprise n'a pas besoin qu'on lui réexplique son produit ; elle doit voir pourquoi son travail rencontre un intérêt professionnel crédible.

### `me` — une preuve de compétence, pas une liste de qualités

Introduire brièvement CY Tech, le diplôme attendu en 2028 et l'alternance chez Base for Music **là où cela éclaire l'exemple**. Raconter la réalisation principale avec des verbes d'action : ce qui posait problème, ce qu'Ibrahima a effectivement fait, le choix ou la difficulté rencontrée, et ce qui en a résulté. Employer des chiffres uniquement s'ils sont attestés, communicables et pertinents ; « plus de 10 pages » décrit un périmètre, pas une amélioration de performance.

Ne pas prétendre avoir dirigé seul une refonte collective. Distinguer une mise en production confirmée d'un chantier encore en cours. Les appréciations du tuteur peuvent nourrir le choix d'un exemple, sans devenir une auto-évaluation du type « je suis autonome et excellent ».

### `us` — la promesse de collaboration, précise et mesurée

Faire découler la projection de la preuve précédente : **ce que cette expérience permet d'apporter à la mission** et **ce que le poste permettrait d'apprendre**. Nommer une contribution plausible, sans annoncer une solution à un problème interne dont on ignore les contraintes. Une technologie citée dans l'annonce n'a de place que si elle explique le travail concret à accomplir. La motivation ne doit pas se réduire à une liste d'outils que le candidat aimerait apprendre.

Pour une alternance, préciser seulement si utile le rythme CY Tech connu (2 semaines / 2 semaines en ING2 puis 1 semaine / 1 semaine en ING3) et l'objectif de poursuivre jusqu'au diplôme en 2028. Ne pas affirmer une date de fin du contrat actuel qui n'est pas confirmée.

### `closing` — invitation à l'échange

Terminer par **une phrase courtoise et ouverte** proposant un entretien ou un échange sur la mission et l'alternance. Ne pas répéter les coordonnées, le poste, la motivation ou tout l'argumentaire. La formule de politesse et la signature sont ajoutées par le gabarit ; elles ne doivent pas apparaître dans `closing`.

## 4. Faire une lettre naturelle et vérifiable

- Lire les trois paragraphes à voix haute. Le passage de l'entreprise au candidat doit répondre à une question créée dans le paragraphe précédent ; le passage au « nous » doit découler de la preuve racontée.
- Éviter de recommencer chaque paragraphe par « Chez Base for Music », « Chez [entreprise] » ou « Je souhaite ». Varier la syntaxe seulement si cela clarifie le sens.
- Remplacer les analogies vagues par une relation explicite entre **mission vérifiée** et **action attestée**. Ne pas utiliser les séries temporelles pour tous les postes ; pour un outil interne, l'architecture ou les tests peuvent être plus proches du besoin.
- Garder un ton sobre : ni flatterie (« entreprise exceptionnelle »), ni promesse de ROI, ni qualificatifs auto-attribués (« candidat idéal », « investissement stratégique »). Les exemples très commerciaux de l'article ne conviennent pas littéralement à une alternance d'ingénieur.
- Ne pas parler des raisons budgétaires d'un possible départ, d'une recherche qui dure, du salaire, ni critiquer Base for Music. Ces sujets ne servent pas la candidature à ce stade.
- Viser une lettre dense et lisible, généralement **220 à 320 mots de corps**, sans quota par paragraphe. Couper d'abord les répétitions, la description de l'entreprise et les listes de technologies si le PDF déborde.

## 5. Contrôle avant la génération du PDF

Vérifier dans cet ordre :

1. **Préparation** : offre accessible, employeur identifié, mission centrale et critère essentiel repérés ; source officielle et URL enregistrées.
2. **Forme** : coordonnées, date, objet exact, appel, formule de politesse et signature ; aucun nom ou adresse inventé.
3. **Accroche** : intérêt précis pour l'entreprise et le poste dès les premières lignes, sans recopier l'objet.
4. **Preuve** : une réalisation principale expliquée par problème → action → résultat attesté, différente d'une simple liste de puces du CV.
5. **Promesse** : contribution plausible et apprentissage cohérent, sans supposition sur le fonctionnement interne de l'employeur.
6. **Continuité** : les champs assemblés se lisent comme une seule lettre ; aucun fait majeur raconté deux fois ; transitions naturelles.
7. **Exactitude** : distinction entre faits du candidat, faits de l'entreprise et compétences à apprendre ; aucun chiffre inventé ni responsabilité exclusive.
8. **Rendu** : une page A4 au plus, texte relu et aucun contenu LaTeX dans les champs structurés.

Si la lettre pourrait être envoyée à une autre entreprise en changeant seulement son nom, reprendre le choix de l'enjeu et de la preuve avant de retoucher les phrases. Les gabarits opérationnels sont `templates/lettre/offre/fr.tex` et `en.tex` ; le générateur refuse un PDF qui déborde d'une page.
