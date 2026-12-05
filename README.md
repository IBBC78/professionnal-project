# Dossiers de candidature

Socle Python et modèles LaTeX de référence. Aucun appel IA ni recherche d'offres n'est lancé.

## Installation

```sh
python3 -m venv .venv
.venv/bin/python -m pip install -e .
```

La compilation nécessite `latexmk`, `pdflatex`, `moderncv` et les paquets LaTeX utilisés par les modèles.

## Compilation

Depuis la racine du dépôt :

```sh
mkdir -p candidatures/references
TEXINPUTS=templates/cv//: latexmk -pdf -interaction=nonstopmode -halt-on-error -file-line-error -output-directory=candidatures/references templates/cv/cv.tex
latexmk -pdf -interaction=nonstopmode -halt-on-error -file-line-error -output-directory=candidatures/references templates/lettre/lettre.tex
```

Les sorties, données personnelles structurées (`data/`) et secrets sont ignorés par Git.

## Corrections du collage

Le CV fourni dans le message avait des antislashs de fin de ligne, des URL échappées et `tabular\*`; ces artefacts ont été retirés. Dans la lettre, les `**` Markdown entourant la signature ont été retirés. La classe `resume` est chargée via `TEXINPUTS`. La lettre conserve le style `classic`, mais utilise son option `nosymbols` car `fontawesome5.sty` manque dans cette installation et le gestionnaire de paquets système Cloud n’est pas présent ; `microtype` désactive l’expansion, incompatible avec la police non vectorielle installée. Les modèles et leur contenu sont autrement conservés.

## Étape suivante

Définir un schéma local de données personnelles et d'offre, puis produire des copies personnalisées des modèles et compiler les PDF dans `candidatures/`. Les offres et candidatures ne sont pas traitées dans ce socle.
