# Dossiers de candidature

Socle Python et modèles LaTeX de référence. Aucun appel IA ni recherche d'offres n'est lancé.

## Installation

```sh
make install
```

Cette commande crée `.venv`, installe le projet Python et vérifie les dépendances LaTeX. Si elles manquent, elle les installe avec `apt-get` sur Debian/Ubuntu (droits administrateur requis). Sur un autre système, installez `latexmk`, `pdflatex`, `moderncv` et les paquets LaTeX utilisés par les modèles avec votre gestionnaire de paquets.

## Compilation

Depuis la racine du dépôt :

```sh
make pdf       # CV et lettre
make cv        # CV seulement
make lettre    # lettre seulement
make test      # tests Python
make clean     # fichiers de compilation
make help      # toutes les commandes
```

Les sorties, données personnelles structurées (`data/`) et secrets sont ignorés par Git.

## Corrections du collage

Le CV fourni dans le message avait des antislashs de fin de ligne, des URL échappées et `tabular\*`; ces artefacts ont été retirés. Dans la lettre, les `**` Markdown entourant la signature ont été retirés. La classe `resume` est chargée via `TEXINPUTS`. La lettre conserve le style `classic`, mais utilise son option `nosymbols` car `fontawesome5.sty` manque dans cette installation et le gestionnaire de paquets système Cloud n’est pas présent ; `microtype` désactive l’expansion, incompatible avec la police non vectorielle installée. Les modèles et leur contenu sont autrement conservés.

## Étape suivante

Définir un schéma local de données personnelles et d'offre, puis produire des copies personnalisées des modèles et compiler les PDF dans `candidatures/`. Les offres et candidatures ne sont pas traitées dans ce socle.
