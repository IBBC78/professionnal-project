# Conventions du dépôt

## État de l'architecture

- Ce dépôt est un projet **Python 3.12+ et LaTeX** de dossiers de candidature. Il ne contient actuellement aucune application web, page HTML, vue serveur, feuille CSS, code JavaScript ou TypeScript, ni application NestJS.
- Aucun `package.json`, bundler, moteur de template web, framework CSS, fichier de configuration TypeScript, linter ou formatter frontend n'est présent. Ne pas supposer leur existence ni attribuer au dépôt des règles frontend non définies.
- `pyproject.toml` configure `setuptools` avec les packages sous `src/`, sans dépendance d'exécution. Le code Python est dans `src/candidatures/`; les tests `unittest` sont dans `tests/` et nommés `test_*.py`.
- `templates/cv/` et `templates/lettre/` contiennent les modèles LaTeX. `offres/catalogue.json` est le catalogue suivi par Git. `data/`, `candidatures/`, `.venv/` et `.tools/` sont des données ou sorties locales ignorées.

## Commandes et limites

- Utiliser les cibles du `Makefile` depuis la racine du dépôt : `make test` pour les tests Python, `make cv`, `make lettre` ou `make pdf` pour les documents, et `make clean` pour les artefacts LaTeX. Aucune commande de lint, de build web ou de vérification TypeScript n'existe.
- Conserver la séparation entre le catalogue, le code Python et les modèles LaTeX. Ne pas modifier le code métier Python ni les modèles pour une intervention limitée à l'interface web.
- Ne pas ajouter de dépendance frontend ou d'infrastructure web sans identifier d'abord la page et l'architecture visées. Les seuls usages actuels de Node/npm sont l'installation facultative du CLI Codex dans `.tools/`.
- Garder les sorties compilées, données personnelles et secrets hors de Git conformément à `.gitignore`.

## Blocage de la refonte demandée

L'audit des fichiers suivis et de l'arborescence ne révèle aucune page web existante à analyser ou refondre. Il faut localiser le dépôt ou la branche contenant cette page avant de définir des conventions frontend, une direction artistique fondée sur son contenu ou une implémentation.
