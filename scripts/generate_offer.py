"""Compile les documents d'une offre, avec personnalisation Codex facultative."""

import argparse
import json
import os
import re
import subprocess
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SUMMARY = (
    "Computer Science engineering student and Full Stack Developer seeking "
    "a software or data apprenticeship."
)
DEFAULT_PARAGRAPHS = [
    "I am writing to apply for the {title} position at {company}. I am "
    "currently pursuing a Computer Science engineering degree at CY Tech in "
    "France while working as a Full Stack Developer apprentice at Base for Music.",
    "In my current role, I develop frontend features and backend APIs using "
    "React, NestJS, SQL and Kysely. I have integrated third-party APIs, "
    "investigated data quality issues, and contributed to testing and code "
    "reviews. My academic work also includes algorithms, databases, data "
    "analysis and statistics.",
    "I would welcome the opportunity to discuss how this combination of "
    "engineering practice and academic training could contribute to your "
    "team. I am particularly interested in learning more about the "
    "responsibilities and expectations of this role.",
]


def latex(value: str) -> str:
    replacements = {
        "\\": r"\textbackslash{}", "&": r"\&", "%": r"\%", "$": r"\$",
        "#": r"\#", "_": r"\_", "{": r"\{", "}": r"\}",
        "~": r"\textasciitilde{}", "^": r"\textasciicircum{}",
    }
    return "".join(replacements.get(char, char) for char in value)


def codex_draft(offer: dict) -> tuple[str, list[str]]:
    schema = {
        "type": "object",
        "properties": {
            "cv_summary": {"type": "string"},
            "letter_paragraphs": {
                "type": "array", "items": {"type": "string"},
                "minItems": 3, "maxItems": 3,
            },
        },
        "required": ["cv_summary", "letter_paragraphs"],
        "additionalProperties": False,
    }
    prompt = (
        "Rédige en anglais un court résumé de CV et trois paragraphes de lettre "
        "de motivation pour cette offre. Retourne uniquement le JSON conforme au "
        "schéma. Utilise seulement les faits du CV de référence et les champs de "
        "l'offre ci-dessous. N'invente ni expérience, ni compétence, ni détail de "
        "l'entreprise ou de l'annonce. Le catalogue ne contient pas la description "
        "complète du poste. Aucun envoi de candidature.\n\n"
        f"OFFRE:\n{json.dumps(offer, ensure_ascii=False)}\n\n"
        f"CV DE RÉFÉRENCE:\n{(ROOT / 'templates/cv/cv.tex').read_text()}"
    )
    with tempfile.TemporaryDirectory() as temporary:
        schema_path = Path(temporary) / "schema.json"
        result_path = Path(temporary) / "result.json"
        schema_path.write_text(json.dumps(schema))
        command = [
            os.environ.get("CODEX", "codex"), "exec", "-C", str(ROOT),
            "--sandbox", "read-only", "--ephemeral", "--output-schema",
            str(schema_path), "--output-last-message", str(result_path), prompt,
        ]
        subprocess.run(command, cwd=ROOT, check=True, timeout=180)
        result = json.loads(result_path.read_text())
    summary = result.get("cv_summary")
    paragraphs = result.get("letter_paragraphs")
    if (
        not isinstance(summary, str) or not 30 <= len(summary) <= 500
        or not isinstance(paragraphs, list) or len(paragraphs) != 3
        or any(not isinstance(item, str) or not 50 <= len(item) <= 1200
               for item in paragraphs)
    ):
        raise ValueError("La réponse de Codex est incomplète ou invalide")
    return summary, paragraphs


def make_letter(offer: dict, paragraphs: list[str]) -> str:
    company, place = (latex(str(offer[key])) for key in ("entreprise", "lieu"))
    body = "\n\\par\\vspace{0.25cm}\n".join(latex(item) for item in paragraphs)
    return r"""\PassOptionsToPackage{expansion=false}{microtype}
\documentclass[11pt,a4paper,roman]{moderncv}
\usepackage[english]{babel}
\usepackage[utf8]{inputenc}
\usepackage[scale=0.78]{geometry}
\usepackage{ragged2e}
\moderncvstyle[nosymbols]{classic}
\moderncvcolor{blue}
\name{Ibrahima}{Baldé Cissé}
\address{Paris, France}
\phone[mobile]{+33 7 83 09 96 74}
\email{ibrahima.balde.cisse@gmail.com}
\begin{document}
\recipient{""" + company + r""" Recruitment Team}{""" + place + r"""}
\date{\today}
\opening{Dear Hiring Team,}
\makelettertitle
\justifying
""" + body + r"""
\par\vspace{0.25cm}
Thank you for considering my application.
\vspace{0.35cm}
Kind regards,\\
\textbf{Ibrahima Baldé Cissé}
\end{document}
"""


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("kind", choices=["cv", "lettre", "pdf"])
    parser.add_argument("offer_id")
    args = parser.parse_args()
    if not re.fullmatch(r"[a-f0-9]{12}", args.offer_id):
        parser.error("Identifiant d'offre invalide")
    offer = next((item for item in json.loads(
        (ROOT / "offres/catalogue.json").read_text())
        if item["id"] == args.offer_id), None)
    if offer is None:
        parser.error("Offre introuvable")
    output = ROOT / "candidatures/offres" / args.offer_id
    output.mkdir(parents=True, exist_ok=True)
    mode = os.environ.get("GENERATOR", "template")
    if mode == "codex":
        summary, paragraphs = codex_draft(offer)
    elif mode == "template":
        summary = SUMMARY
        paragraphs = [item.format(
            title=offer["titre"], company=offer["entreprise"])
            for item in DEFAULT_PARAGRAPHS]
    else:
        parser.error("Mode de génération invalide")
    kinds = ["cv", "lettre"] if args.kind == "pdf" else [args.kind]
    for kind in kinds:
        source = output / f"{kind}.tex"
        if kind == "cv":
            cv = (ROOT / "templates/cv/cv.tex").read_text()
            cv = re.sub(r"\\catchphrase\{[^}]*\}",
                        lambda _: r"\catchphrase{" + latex(summary) + "}",
                        cv, count=1)
            source.write_text(cv)
            env = dict(os.environ, TEXINPUTS=f'{ROOT / "templates/cv"}//:')
        else:
            source.write_text(make_letter(offer, paragraphs))
            env = os.environ.copy()
        subprocess.run([
            "latexmk", "-pdf", "-interaction=nonstopmode", "-halt-on-error",
            "-file-line-error", f"-output-directory={output}", str(source),
        ], cwd=ROOT, env=env, check=True, stdout=subprocess.DEVNULL)
        print(output / f"{kind}.pdf")


if __name__ == "__main__":
    main()
