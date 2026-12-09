# Rédiger une lettre de motivation personnalisée

Ce guide pilote la génération d'un **brouillon** à relire avant envoi. Il adapte au profil d'Ibrahima la méthode de [MonCVParfait, « Comment faire une bonne lettre de motivation en 2026 ? »](https://www.moncvparfait.fr/lettre-de-motivation/comment-faire), dont le texte a été fourni par l'utilisateur le 8 décembre 2026. Les trois questions « pourquoi moi, pourquoi ce poste, que ferions-nous ensemble ? » restent utiles à la préparation. Dans la lettre, elles suivent un récit plus naturel : **expérience vécue → lien avec la mission → contribution et apprentissage**. La mise en page LaTeX reste celle du dépôt.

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

## 3. Construire un récit continu

Les champs `me`, `you`, `us`, `closing` sont des **emplacements techniques**. Le PDF place `me` avant `you`, puis `us` et `closing`. Écrire **une seule lettre** : chaque paragraphe doit donner une raison de lire le suivant. Trois paragraphes de corps suffisent généralement ; leur taille dépend du récit et non d'un quota. L'ouverture présente le candidat avant de raconter l'exemple : le lecteur doit savoir qui parle et pour quel type de mission il postule.

### `me` — identité, intérêt et preuve vécue

La première phrase présente Ibrahima comme **élève ingénieur en informatique à CY Tech et développeur en alternance chez Base for Music**, puis indique brièvement le type de travail recherché. Ne pas répéter l'intitulé de l'objet mot pour mot ni commencer par une formule administrative. Avant de nommer une plateforme, une API ou un module interne, donner le **contexte compréhensible par un recruteur extérieur** : ce que le produit permet aux utilisateurs de faire et pourquoi la donnée ou le traitement compte pour eux. Enchaîner sur une difficulté concrète, une décision ou action personnelle, puis ce qu'elle a rendu possible ou appris à Ibrahima. Ne raconter qu'une réalisation principale et éviter la liste de tâches ou de technologies.

Exemple : préférer « Je travaille sur un outil qui permet aux artistes de suivre les résultats de leurs campagnes promotionnelles. En intégrant des données issues d'une plateforme externe, j'ai dû traiter des métriques manquantes et des formats différents » à « En travaillant sur le suivi des campagnes Spotify Ads, j'ai… ». Le nom **Spotify Ads** peut venir ensuite si la source précise éclaire une difficulté ou une compétence ; il n'est pas obligatoire. Garder la preuve concrète : « plus général » ne signifie pas « plus vague ».

Exemple de progression, à adapter aux faits : « Élève ingénieur à CY Tech et développeur en alternance chez Base for Music, je souhaite poursuivre dans [domaine lié à l'offre]. Sur [travail réel], j'ai rencontré [difficulté précise] et [action attestée]. Cette expérience m'a montré [enjeu que le poste partage]. » Ce n'est pas un texte à recopier dans toutes les lettres : varier l'entrée et choisir la preuve selon l'offre.

### `you` — le lien avec cette mission

Reprendre **l'enjeu qui ressort de `me`** et montrer où il apparaît dans la mission vérifiée. Nommer la mission avant un éventuel produit d'entreprise ; celui-ci n'apparaît que s'il éclaire précisément le travail visé. Deux phrases peuvent suffire. Ne pas expliquer à l'employeur comment fonctionne son produit ni déduire les besoins de ses utilisateurs sans source. Préférer « C'est cette attention à [enjeu] que je retrouve dans [mission précise] » à « Ce qui m'attire particulièrement chez [entreprise]… ». Si le lien exige une analogie artificielle, changer de preuve avant de rédiger.

Ne pas prétendre avoir dirigé seul une refonte collective. Distinguer une mise en production confirmée d'un chantier encore en cours. Les appréciations du tuteur peuvent nourrir le choix d'un exemple, sans devenir une auto-évaluation du type « je suis autonome et excellent ». Employer des chiffres uniquement s'ils sont attestés, communicables et pertinents.

### `us` — la promesse de collaboration, précise et mesurée

Faire découler la projection du lien précédent : **ce que cette expérience permet d'apporter à la mission** et **ce que le poste permettrait d'apprendre**. Nommer une contribution plausible, sans annoncer une solution à un problème interne dont on ignore les contraintes. Ne pas répéter l'exemple Base for Music déjà raconté dans `me`. Une technologie citée dans l'annonce n'a de place que si elle explique le travail concret à accomplir. La motivation ne doit pas se réduire à une liste d'outils que le candidat aimerait apprendre.

Le rythme CY Tech connu (2 semaines / 2 semaines en ING2 puis 1 semaine / 1 semaine en ING3) et l'objectif de poursuivre jusqu'au diplôme en 2028 sont des informations de candidature, **pas des arguments de motivation**. Ne les insérer dans le corps que si l'offre pose explicitement une contrainte de rythme ou de durée. Sinon, proposer d'en parler dans l'échange final sans détailler le calendrier. Ne pas affirmer une date de fin du contrat actuel qui n'est pas confirmée.

### `closing` — invitation à l'échange

Terminer par **une phrase courtoise et ouverte** proposant un entretien ou un échange sur la mission et l'alternance. Ne pas répéter les coordonnées, le poste, la motivation ou tout l'argumentaire. La formule de politesse et la signature sont ajoutées par le gabarit ; elles ne doivent pas apparaître dans `closing`.

## 4. Faire une lettre naturelle et vérifiable

- Lire les trois paragraphes à voix haute. Le passage de l'expérience au poste doit reprendre le même enjeu concret ; le passage au « nous » doit découler de ce lien, sans nouveau sujet brusque.
- Éviter de recommencer chaque paragraphe par « Chez Base for Music », « Chez [entreprise] » ou « Je souhaite ». Varier la syntaxe seulement si cela clarifie le sens.
- Remplacer les analogies vagues par une relation explicite entre **mission vérifiée** et **action attestée**. Ne pas utiliser les séries temporelles pour tous les postes ; pour un outil interne, l'architecture ou les tests peuvent être plus proches du besoin.
- À la première mention d'un projet, d'un produit ou d'une source de données, vérifier qu'un lecteur qui ne connaît pas Base for Music comprend **à qui sert l'outil, ce qu'il permet de faire et pourquoi le problème est important**. Ne pas introduire d'acronymes, noms de modules ou plateformes comme si leur rôle était évident.
- Écarter les amorces passe-partout (« Ce qui m'attire particulièrement… », « Je crois que mon expérience me permettrait… », « Je pourrais contribuer à… ») lorsqu'elles ne sont suivies d'aucune décision, mission ou contribution précise. Éviter les phrases qui pourraient être copiées dans une autre candidature.
- Garder un ton sobre : ni flatterie (« entreprise exceptionnelle »), ni promesse de ROI, ni qualificatifs auto-attribués (« candidat idéal », « investissement stratégique »). Les exemples très commerciaux de l'article ne conviennent pas littéralement à une alternance d'ingénieur.
- Ne pas parler des raisons budgétaires d'un possible départ, d'une recherche qui dure, du salaire, ni critiquer Base for Music. Ces sujets ne servent pas la candidature à ce stade.
- Viser une lettre dense et lisible, généralement **220 à 320 mots de corps**, sans quota par paragraphe. Couper d'abord les répétitions, la description de l'entreprise et les listes de technologies si le PDF déborde.

## 5. Contrôle avant la génération du PDF

Vérifier dans cet ordre :

1. **Préparation** : offre accessible, employeur identifié, mission centrale et critère essentiel repérés ; source officielle et URL enregistrées.
2. **Forme** : coordonnées, date, objet exact, appel, formule de politesse et signature ; aucun nom ou adresse inventé.
3. **Accroche** : CY Tech et Base for Music identifient le candidat dès la première phrase ; l'intérêt professionnel mène à une situation vécue, sans recopier l'objet ni dérouler le CV.
4. **Preuve** : contexte utilisateur compréhensible → problème → action → résultat attesté ; une réalisation principale, différente d'une simple liste de puces du CV.
5. **Promesse** : contribution plausible et apprentissage cohérent, sans supposition sur le fonctionnement interne de l'employeur.
6. **Continuité** : les champs assemblés se lisent comme une seule lettre ; l'enjeu du premier paragraphe rejoint une mission vérifiée au deuxième, puis une contribution et un apprentissage au troisième ; aucun fait majeur raconté deux fois.
7. **Exactitude** : distinction entre faits du candidat, faits de l'entreprise et compétences à apprendre ; aucun chiffre inventé ni responsabilité exclusive.
8. **Rendu** : une page A4 au plus, texte relu et aucun contenu LaTeX dans les champs structurés.

Si la lettre pourrait être envoyée à une autre entreprise en changeant seulement son nom, reprendre le choix de l'enjeu et de la preuve avant de retoucher les phrases. Les gabarits opérationnels sont `templates/lettre/offre/fr.tex` et `en.tex` ; le générateur refuse un PDF qui déborde d'une page.
