.PHONY: help install install-python install-latex check-latex test offres rechercher cv lettre pdf clean

PYTHON ?= python3
CODEX ?= codex
VENV := .venv
PIP := $(VENV)/bin/python -m pip
LATEXMK := latexmk -pdf -interaction=nonstopmode -halt-on-error -file-line-error
OUTPUT := candidatures/references

help:
	@echo "Commandes disponibles :"
	@echo "  make install         Installe les dépendances Python et LaTeX"
	@echo "  make install-python  Installe le projet dans .venv"
	@echo "  make install-latex   Installe LaTeX si nécessaire (Debian/Ubuntu)"
	@echo "  make test           Lance les tests"
	@echo "  make offres         Liste les offres enregistrées"
	@echo "  make rechercher     Lance la recherche des offres avec Codex"
	@echo "  make cv             Compile le CV"
	@echo "  make lettre         Compile la lettre"
	@echo "  make pdf            Compile le CV et la lettre"
	@echo "  make clean          Supprime les fichiers de compilation"

install: install-python install-latex

$(VENV)/bin/python:
	$(PYTHON) -m venv $(VENV)

install-python: $(VENV)/bin/python
	$(PIP) install -e .

install-latex:
	@if command -v latexmk >/dev/null && command -v pdflatex >/dev/null && kpsewhich moderncv.cls >/dev/null && kpsewhich enumitem.sty >/dev/null; then \
		echo "Dépendances LaTeX déjà disponibles."; \
	elif command -v apt-get >/dev/null; then \
		if [ "$$(id -u)" -eq 0 ]; then admin=''; \
		elif command -v sudo >/dev/null; then admin=sudo; \
		else echo "Droits administrateur requis pour installer LaTeX." >&2; exit 1; fi; \
		$$admin apt-get update && $$admin apt-get install -y latexmk texlive-latex-extra texlive-fonts-recommended; \
	else \
		echo "Installez latexmk, pdflatex, moderncv et les paquets LaTeX requis avec votre gestionnaire de paquets." >&2; exit 1; \
	fi

check-latex:
	@command -v latexmk >/dev/null && command -v pdflatex >/dev/null && kpsewhich moderncv.cls >/dev/null || \
		{ echo "LaTeX incomplet : lancez make install-latex." >&2; exit 1; }

test: $(VENV)/bin/python
	@if find tests -name 'test_*.py' -print -quit | grep -q .; then \
		$(VENV)/bin/python -m unittest discover -s tests; \
	else echo "Aucun test Python pour le moment."; fi

offres: $(VENV)/bin/python
	$(VENV)/bin/python -m candidatures.offres lister

rechercher:
	@command -v $(CODEX) >/dev/null || { echo "Commande Codex introuvable : installez ou ouvrez le CLI Codex." >&2; exit 1; }
	$(CODEX) exec -C . "Lis RECHERCHE_OFFRES.md et, si disponible, data/profil.json. Cherche maintenant de nouvelles alternances sur plusieurs sites publics. Vérifie les offres et enregistre-les dans offres/catalogue.json avec l'outil du projet. Si le catalogue change, crée un commit limité à ce fichier et pousse-le sur origin/main. Résume les nouveaux liens et les incertitudes."

cv: check-latex
	mkdir -p $(OUTPUT)
	TEXINPUTS=templates/cv//: $(LATEXMK) -output-directory=$(OUTPUT) templates/cv/cv.tex

lettre: check-latex
	mkdir -p $(OUTPUT)
	$(LATEXMK) -output-directory=$(OUTPUT) templates/lettre/lettre.tex

pdf: cv lettre

clean:
	@if [ -d $(OUTPUT) ]; then latexmk -C -output-directory=$(OUTPUT) templates/cv/cv.tex templates/lettre/lettre.tex; fi
