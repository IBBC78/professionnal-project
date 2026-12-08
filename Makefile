.PHONY: help install install-python install-codex install-latex check-latex test offres rechercher cv lettre pdf clean clean-generated

PYTHON ?= python3
CODEX ?= $(if $(wildcard .tools/node_modules/.bin/codex),.tools/node_modules/.bin/codex,codex)
CODEX_MODEL ?= gpt-6-sol
CODEX_REASONING ?= low
GENERATOR ?= template
LOCALE ?= fr
VENV := .venv
PIP := $(VENV)/bin/python -m pip
LATEXMK := latexmk -pdf -interaction=nonstopmode -halt-on-error -file-line-error
OUTPUT := candidatures/references
TINY_ROOT := $(if $(filter Darwin,$(shell uname -s)),$(HOME)/Library/TinyTeX,$(HOME)/.TinyTeX)
TEX_BIN := $(firstword $(wildcard $(TINY_ROOT)/bin/*))
export PATH := $(TEX_BIN):$(PATH)

help:
	@echo "Commandes disponibles :"
	@echo "  make install         Installe Python, Codex et LaTeX si nécessaire"
	@echo "  make install-python  Installe le projet dans .venv"
	@echo "  make install-codex   Installe le CLI Codex si nécessaire"
	@echo "  make install-latex   Installe LaTeX si nécessaire"
	@echo "  make test           Lance les tests"
	@echo "  make offres         Liste les offres enregistrées"
	@echo "  make rechercher     Lance la recherche des offres avec Codex"
	@echo "  make cv             Compile le CV"
	@echo "  make lettre         Compile la lettre"
	@echo "  make pdf            Compile le CV et la lettre"
	@echo "  make clean          Supprime les fichiers de compilation"
	@echo "  make clean-generated Supprime les CV et lettres générés pour les offres"

install: install-python install-codex install-latex

$(VENV)/bin/python:
	$(PYTHON) -m venv $(VENV)

$(VENV)/.project-installed: pyproject.toml | $(VENV)/bin/python
	$(PIP) install -e .
	@touch $@

install-python: $(VENV)/.project-installed

install-codex:
	@if command -v $(CODEX) >/dev/null; then \
		echo "Codex déjà disponible : $$(command -v $(CODEX))"; \
	elif command -v npm >/dev/null; then \
		npm install --prefix .tools --no-save @openai/codex; \
	else \
		echo "Node.js et npm sont nécessaires pour installer Codex." >&2; exit 1; \
	fi

install-latex:
	@if command -v latexmk >/dev/null && command -v pdflatex >/dev/null && command -v pdfinfo >/dev/null && kpsewhich moderncv.cls >/dev/null && kpsewhich enumitem.sty >/dev/null; then \
		echo "Dépendances LaTeX déjà disponibles."; \
	elif command -v apt-get >/dev/null && [ "$$(id -u)" -eq 0 ]; then \
		apt-get update && apt-get install -y latexmk texlive-latex-extra texlive-fonts-recommended poppler-utils; \
	else \
		if [ ! -d "$(TINY_ROOT)/bin" ]; then \
			command -v curl >/dev/null || { echo "curl est nécessaire pour installer TinyTeX." >&2; exit 1; }; \
			installateur=$$(mktemp); \
			curl -fsSL https://tinytex.yihui.org/install-bin-unix.sh -o "$$installateur" && \
			sh "$$installateur" --no-path || { rm -f "$$installateur"; exit 1; }; \
			rm -f "$$installateur"; \
		fi; \
		tlmgr=$$(find "$(TINY_ROOT)/bin" -name tlmgr -print -quit); \
		[ -n "$$tlmgr" ] || { echo "TinyTeX installé, mais tlmgr est introuvable." >&2; exit 1; }; \
		PATH="$$(dirname "$$tlmgr"):$$PATH" "$$tlmgr" install latexmk moderncv enumitem parskip geometry hyperref ragged2e microtype babel-english; \
	fi
	@command -v pdfinfo >/dev/null || { echo "Installez Poppler (pdfinfo) pour vérifier les PDF générés." >&2; exit 1; }

check-latex:
	@command -v latexmk >/dev/null && command -v pdflatex >/dev/null && command -v pdfinfo >/dev/null && kpsewhich moderncv.cls >/dev/null || \
		{ echo "LaTeX ou pdfinfo incomplet : installez LaTeX et poppler-utils (ou Poppler)." >&2; exit 1; }

test: $(VENV)/bin/python
	@if find tests -name 'test_*.py' -print -quit | grep -q .; then \
		$(VENV)/bin/python -m unittest discover -s tests; \
	else echo "Aucun test Python pour le moment."; fi

offres: $(VENV)/bin/python
	$(VENV)/bin/python -m candidatures.offres lister

rechercher:
	@command -v $(CODEX) >/dev/null || { echo "Commande Codex introuvable : installez ou ouvrez le CLI Codex." >&2; exit 1; }
	$(CODEX) exec -C . --approve-for-me --model $(CODEX_MODEL) --config model_reasoning_effort=$(CODEX_REASONING) "Lis RECHERCHE_OFFRES.md et PROFIL.md. Cherche maintenant de nouvelles alternances sur plusieurs sites publics. Vérifie les offres et enregistre-les dans offres/catalogue.json avec l'outil du projet. Si le catalogue change, crée un commit limité à ce fichier et pousse-le sur origin/main. Résume les nouveaux liens et les incertitudes."

cv: check-latex
	@if [ -n "$(OFFER_ID)" ]; then GENERATOR="$(GENERATOR)" LOCALE="$(LOCALE)" CODEX="$(CODEX)" $(PYTHON) scripts/generate_offer.py cv "$(OFFER_ID)"; else mkdir -p $(OUTPUT); TEXINPUTS=templates/cv//: $(LATEXMK) -output-directory=$(OUTPUT) templates/cv/cv.tex; fi

lettre: check-latex
	@if [ -n "$(OFFER_ID)" ]; then GENERATOR="$(GENERATOR)" LOCALE="$(LOCALE)" CODEX="$(CODEX)" $(PYTHON) scripts/generate_offer.py lettre "$(OFFER_ID)"; else mkdir -p $(OUTPUT); $(LATEXMK) -output-directory=$(OUTPUT) templates/lettre/lettre.tex; fi

pdf:
	@if [ -n "$(OFFER_ID)" ]; then GENERATOR="$(GENERATOR)" LOCALE="$(LOCALE)" CODEX="$(CODEX)" $(PYTHON) scripts/generate_offer.py pdf "$(OFFER_ID)"; else $(MAKE) cv lettre; fi

clean:
	@if [ -d $(OUTPUT) ]; then latexmk -C -output-directory=$(OUTPUT) templates/cv/cv.tex templates/lettre/lettre.tex; fi

clean-generated: clean
	@if [ -d candidatures/offres ]; then find candidatures/offres -type f \( -name 'cv.pdf' -o -name 'cv.tex' -o -name 'lettre.pdf' -o -name 'lettre.tex' -o -name 'lettre.sources.json' -o -name 'cv.failed.tex' -o -name 'cv.failed.log' -o -name 'lettre.failed.tex' -o -name 'lettre.failed.log' \) -delete; fi
