"""Catalogue Git des offres de candidature."""

import argparse
import hashlib
import json
from datetime import datetime, timezone
from pathlib import Path
from urllib.parse import parse_qsl, urlencode, urlsplit, urlunsplit


DEFAULT_CATALOGUE = Path("offres/catalogue.json")
STATUTS = ("a_etudier", "retenue", "postulee", "ecartee")


def normaliser_url(url: str) -> str:
    parts = urlsplit(url.strip())
    if parts.scheme not in ("http", "https") or not parts.netloc:
        raise ValueError("L'URL doit commencer par http:// ou https://")
    query = urlencode([(cle, valeur) for cle, valeur in parse_qsl(parts.query)
                       if not cle.lower().startswith("utm_")])
    return urlunsplit((parts.scheme.lower(), parts.netloc.lower(),
                       parts.path.rstrip("/") or "/", query, ""))


def charger(chemin: Path) -> list[dict]:
    if not chemin.exists():
        return []
    donnees = json.loads(chemin.read_text(encoding="utf-8"))
    if not isinstance(donnees, list):
        raise ValueError("Le catalogue doit être une liste JSON")
    return donnees


def enregistrer(chemin: Path, offres: list[dict]) -> None:
    chemin.parent.mkdir(parents=True, exist_ok=True)
    temporaire = chemin.with_suffix(".tmp")
    temporaire.write_text(json.dumps(offres, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    temporaire.replace(chemin)


def ajouter_offre(chemin: Path, titre: str, entreprise: str, lieu: str,
                  url: str, source: str) -> tuple[str, bool]:
    titre, entreprise, lieu, source = (valeur.strip() for valeur in
                                      (titre, entreprise, lieu, source))
    if not titre or not entreprise or not source:
        raise ValueError("Titre, entreprise et source sont obligatoires")
    url = normaliser_url(url)
    offres = charger(chemin)
    identifiant = hashlib.sha256(url.encode("utf-8")).hexdigest()[:12]
    if any(offre["url"] == url for offre in offres):
        return identifiant, False
    offres.append({"id": identifiant, "titre": titre, "entreprise": entreprise,
                   "lieu": lieu, "url": url, "source": source,
                   "statut": "a_etudier",
                   "ajoutee_le": datetime.now(timezone.utc).isoformat()})
    enregistrer(chemin, offres)
    return identifiant, True


def main() -> None:
    parser = argparse.ArgumentParser(description="Répertorier les offres d'emploi")
    parser.add_argument("--catalogue", type=Path, default=DEFAULT_CATALOGUE)
    commandes = parser.add_subparsers(dest="commande", required=True)

    ajouter = commandes.add_parser("ajouter", help="Enregistrer une offre")
    ajouter.add_argument("--titre", required=True)
    ajouter.add_argument("--entreprise", required=True)
    ajouter.add_argument("--lieu", default="")
    ajouter.add_argument("--url", required=True)
    ajouter.add_argument("--source", required=True)

    lister = commandes.add_parser("lister", help="Afficher les offres")
    lister.add_argument("--statut", choices=STATUTS)

    statut = commandes.add_parser("statut", help="Changer le statut d'une offre")
    statut.add_argument("id")
    statut.add_argument("valeur", choices=STATUTS)

    args = parser.parse_args()
    try:
        if args.commande == "ajouter":
            identifiant, ajoutee = ajouter_offre(args.catalogue, args.titre,
                args.entreprise, args.lieu, args.url, args.source)
            print(f"Offre {'enregistrée' if ajoutee else 'déjà enregistrée'} : #{identifiant}")
        elif args.commande == "lister":
            for offre in reversed(charger(args.catalogue)):
                if args.statut and offre["statut"] != args.statut:
                    continue
                print(f"#{offre['id']} [{offre['statut']}] {offre['titre']} — "
                      f"{offre['entreprise']} ({offre['lieu']})\n  {offre['url']}")
        else:
            offres = charger(args.catalogue)
            for offre in offres:
                if offre["id"] == args.id:
                    offre["statut"] = args.valeur
                    enregistrer(args.catalogue, offres)
                    print(f"Offre #{args.id} : {args.valeur}")
                    break
            else:
                parser.error(f"Offre #{args.id} introuvable")
    except (ValueError, json.JSONDecodeError) as erreur:
        parser.error(str(erreur))


if __name__ == "__main__":
    main()
