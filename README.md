# Dossiers de candidature

Socle Python et modèles LaTeX de référence. Aucun appel IA ni recherche d'offres n'est lancé.

## Installation

```sh
make install
```

Cette commande crée `.venv`, installe le projet Python, le CLI Codex et les dépendances LaTeX seulement si nécessaire. Sur macOS ou Linux sans droits administrateur, LaTeX est installé dans votre dossier personnel avec TinyTeX. Si Codex est absent, `npm` l'installe dans `.tools/` ; Node.js et npm doivent donc être disponibles. L'installation du CLI ne connecte pas votre compte Codex : la première utilisation peut demander une authentification.

## Compilation

Depuis la racine du dépôt :

```sh
make pdf       # CV et lettre
make cv        # CV seulement
make lettre    # lettre seulement
make test      # tests Python
make clean     # fichiers de compilation
make clean-generated # CV et lettres générés pour les offres, ainsi que les références compilées
make help      # toutes les commandes
make rechercher # recherche des offres avec le CLI Codex
```

Les sorties, données personnelles structurées (`data/`) et secrets sont ignorés par Git.

## Répertoire des offres

Le catalogue des offres est `offres/catalogue.json`. Le profil de référence est [PROFIL.md](PROFIL.md). Ces deux fichiers sont suivis par Git.
Après `make install-python`, ajoutez une offre trouvée en ligne :

```sh
.venv/bin/python -m candidatures.offres ajouter --titre "Développeur Python" --entreprise "Exemple" --lieu "Paris" --url "https://example.com/offre/123" --source "Site de l'entreprise"
make offres
.venv/bin/python -m candidatures.offres statut ID retenue
```

Les statuts disponibles sont `a_etudier`, `retenue`, `postulee` et `ecartee`.
Le même lien ne sera pas enregistré deux fois. Le profil de recherche dans `PROFIL.md` vise une alternance en Île-de-France, de préférence à Paris ou près des Yvelines, dans la data science ou le développement logiciel. Le début souhaité se situe entre décembre 2026 et septembre 2027, avec une fin visée en septembre 2028. Les intitulés précis, le jour de début et les autres contraintes restent à confirmer avant un score d'adéquation ou des candidatures en série.

Pour lancer la recherche depuis un terminal où le CLI Codex est installé et connecté, exécutez `make rechercher`. La commande lance `gpt-6-sol` avec un effort de raisonnement `low`, un accès en écriture au dépôt et une revue automatique des actions qui demandent une autorisation. Il suit [RECHERCHE_OFFRES.md](RECHERCHE_OFFRES.md), vérifie les offres, met à jour le catalogue et pousse les nouveautés sur GitHub. Vous pouvez aussi demander la même recherche dans le chat. La veille quotidienne utilise cette consigne.

## Corrections du collage

Le CV fourni dans le message avait des antislashs de fin de ligne, des URL échappées et `tabular\*`; ces artefacts ont été retirés. Dans la lettre, les `**` Markdown entourant la signature ont été retirés. La classe `resume` est chargée via `TEXINPUTS`. La lettre conserve le style `classic`, mais utilise son option `nosymbols` car `fontawesome5.sty` manque dans cette installation et le gestionnaire de paquets système Cloud n’est pas présent ; `microtype` désactive l’expansion, incompatible avec la police non vectorielle installée. Les modèles et leur contenu sont autrement conservés.

## Étape suivante

Définir les sources et critères de recherche, puis produire des copies personnalisées des modèles et compiler les PDF dans `candidatures/`.

## Interface web Next.js

L'application est dans `web/`. Démarrage local :

```sh
npm install --prefix web
cp web/.env.example web/.env.local
# Renseigner DASHBOARD_TOKEN dans web/.env.local
npm --prefix web run dev
```

Ouvrir `http://localhost:3000/fr` pour générer en français ou `http://localhost:3000/en` pour générer en anglais. Le sélecteur FR/EN en haut de page change la langue des CV et lettres produits. Les PDF sont séparés dans `candidatures/offres/<id>/<fr|en>/` ; les templates LaTeX originaux restent dans `templates/`.

Le mode « Avec Codex » est sélectionné par défaut. Pour le CV, Codex lit [CV.md](CV.md) et reformule l'accroche et les onze puces existantes sans changer la structure. Pour la lettre, il lit [LM.md](LM.md) et `PROFIL.md`, recherche l'offre et l'entreprise sur le web, puis rédige un argumentaire « vous, moi, nous » suivi d'une invitation à l'entretien. Le gabarit LaTeX ajoute l'objet, l'appel, la formule de politesse et la signature. Les URL consultées sont enregistrées dans `candidatures/offres/<id>/<fr|en>/lettre.sources.json`. Le mode « Rapide » copie le CV du template et crée une lettre générique sans recherche. Si le CV Codex déborde, le générateur revient progressivement aux phrases du template et le signale ; si la lettre déborde, il échoue explicitement. Dans les deux cas, la sortie est un brouillon à relire avant candidature. Le CLI Codex doit être installé, connecté et disposer de la recherche web sur la machine qui exécute Make ; aucune candidature n'est envoyée automatiquement.

En cas d'échec LaTeX, le générateur affiche maintenant la première erreur utile et conserve `lettre.failed.tex` et `lettre.failed.log` (ou les équivalents CV) dans `candidatures/offres/<id>/<fr|en>/`. Ces fichiers restent locaux et sont supprimés par `make clean-generated`.

Si Codex renvoie « recherche de l'offre impossible », le CLI a répondu mais n'a pas pu vérifier l'annonce et une source officielle de l'employeur. Le message indique désormais son motif et l'URL concernée. Vérifier que cette URL s'ouvre depuis la machine qui exécute Make et que la recherche web du CLI Codex y fonctionne. Le générateur n'invente pas de lettre personnalisée lorsque cette vérification échoue. La note « CV raccourci » signale seulement un repli de mise en page du CV ; elle n'est pas la cause de l'échec de la lettre.

```sh
make cv OFFER_ID=<id> LOCALE=fr GENERATOR=codex
make lettre OFFER_ID=<id> LOCALE=en GENERATOR=codex
make pdf OFFER_ID=<id> LOCALE=fr GENERATOR=template
```

### Vercel et worker

Déployer `web/` comme projet Next.js sur Vercel (Root Directory : `web`). Configurer `DASHBOARD_TOKEN`, `WORKER_URL` et `WORKER_TOKEN`. Le worker fourni dans `worker/server.mjs` doit tourner sur une machine persistante avec ce dépôt, Python, Codex, LaTeX et Poppler (`pdfinfo`) installés :

```sh
WORKER_TOKEN=une-cle-longue PORT=3001 node worker/server.mjs
```

Le worker expose le catalogue, les tâches et les PDF. Restreindre son accès réseau au serveur Next.js et conserver les deux secrets hors de Git. Les PDF sont stockés sur son disque persistant. Pour plusieurs instances ou une disponibilité après redémarrage, remplacer la file en mémoire par une file et un stockage partagés ; les tâches en cours peuvent être interrompues si le worker redémarre. Le suivi des tâches terminées est conservé dans `candidatures/jobs/`.
