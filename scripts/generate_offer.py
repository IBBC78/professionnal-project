"""Compile le CV de référence et une lettre ciblée sur une offre du catalogue."""
import argparse
import json
import os
import re
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]

def latex(value: str) -> str:
    replacements = {'\\': r'\textbackslash{}', '&': r'\&', '%': r'\%', '$': r'\$', '#': r'\#', '_': r'\_', '{': r'\{', '}': r'\}', '~': r'\textasciitilde{}', '^': r'\textasciicircum{}'}
    return ''.join(replacements.get(char, char) for char in value)

def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument('kind', choices=['cv', 'lettre', 'pdf'])
    parser.add_argument('offer_id')
    args = parser.parse_args()
    if not re.fullmatch(r'[a-f0-9]{12}', args.offer_id):
        parser.error('Identifiant d’offre invalide')
    offers = json.loads((ROOT / 'offres/catalogue.json').read_text())
    offer = next((item for item in offers if item['id'] == args.offer_id), None)
    if offer is None:
        parser.error('Offre introuvable')
    output = ROOT / 'candidatures/offres' / args.offer_id
    output.mkdir(parents=True, exist_ok=True)
    kinds = ['cv', 'lettre'] if args.kind == 'pdf' else [args.kind]
    for kind in kinds:
        if kind == 'cv':
            source = output / 'cv.tex'
            cv = (ROOT / 'templates/cv/cv.tex').read_text()
            cv = re.sub(r'\\catchphrase\{[^}]*\}', r'\\catchphrase{Computer Science engineering student and Full Stack Developer seeking a software or data apprenticeship.}', cv, count=1)
            source.write_text(cv)
            env = dict(os.environ, TEXINPUTS=f'{ROOT / "templates/cv"}//:')
        else:
            source = output / 'lettre.tex'
            company, title, place = (latex(str(offer[key])) for key in ('entreprise', 'titre', 'lieu'))
            source.write_text(r'''\PassOptionsToPackage{expansion=false}{microtype}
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
\recipient{''' + company + r''' Recruitment Team}{''' + place + r'''}
\date{\today}
\opening{Dear Hiring Team,}
\makelettertitle
\justifying
I am writing to apply for the ''' + title + r''' position at ''' + company + r'''. I am currently pursuing a Computer Science engineering degree at CY Tech in France while working as a Full Stack Developer apprentice at Base for Music.
\par\vspace{0.25cm}
In my current role, I develop frontend features and backend APIs using React, NestJS, SQL and Kysely. I have integrated third-party APIs, investigated data quality issues, and contributed to testing and code reviews. My academic work also includes algorithms, databases, data analysis and statistics.
\par\vspace{0.25cm}
I would welcome the opportunity to discuss how this combination of engineering practice and academic training could contribute to your team. I am particularly interested in learning more about the responsibilities and expectations of this role.
\par\vspace{0.25cm}
Thank you for considering my application.
\vspace{0.35cm}
Kind regards,\\
\textbf{Ibrahima Baldé Cissé}
\end{document}
''')
            env = os.environ.copy()
        subprocess.run(['latexmk', '-pdf', '-interaction=nonstopmode', '-halt-on-error', '-file-line-error', f'-output-directory={output}', str(source)], cwd=ROOT, env=env, check=True)
        print(output / f'{kind}.pdf')

if __name__ == '__main__':
    main()
