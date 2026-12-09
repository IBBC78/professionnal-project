"""Garanties minimales sur les copies de CV générées."""

import importlib.util
import re
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
spec = importlib.util.spec_from_file_location("generate_offer", ROOT / "scripts/generate_offer.py")
generator = importlib.util.module_from_spec(spec)
spec.loader.exec_module(generator)


class GenerateOfferTests(unittest.TestCase):
    def test_cv_templates_keep_same_number_of_bullets(self):
        for locale in ("fr", "en"):
            with self.subTest(locale=locale):
                self.assertEqual(len(generator.source_bullets(generator.cv_template(locale))), 11)

    def test_french_and_english_templates_share_structure(self):
        skeletons = []
        for locale in ("fr", "en"):
            source = generator.cv_template(locale)
            skeletons.append(re.findall(r"\\(?:begin|end)\{[^}]+\}|\\item\b", source))
        self.assertEqual(*skeletons)

    def test_codex_edits_only_text_slots(self):
        for locale in ("fr", "en"):
            source = generator.cv_template(locale)
            original = generator.source_bullets(source)
            result = generator.adapt_cv(source, {
                "cv_summary": "Résumé vérifié de développeur en alternance et élève ingénieur.",
                "cv_bullets": original,
            })
            self.assertEqual(len(generator.source_bullets(result)), 11)
            self.assertEqual(result.count(r"\begin{rSection}"), source.count(r"\begin{rSection}"))
            self.assertEqual(result.count(r"\begin{itemize}"), source.count(r"\begin{itemize}"))

    def test_overflow_fallback_ends_at_unchanged_template(self):
        source = generator.cv_template("fr")
        originals = generator.source_bullets(source)
        variants = generator.cv_revisions(source, {
            "cv_summary": "Résumé vérifié de développeur en alternance et élève ingénieur.",
            "cv_bullets": [bullet + " Texte supplémentaire." for bullet in originals],
        })
        self.assertEqual(variants[-1]["cv_bullets"], originals)
        self.assertEqual(variants[-1]["cv_summary"], generator.SUMMARY.findall(source)[0])

    def test_letter_uses_four_fixed_sections_without_changing_latex_structure(self):
        offer = {"titre": "Développeur", "entreprise": "A&B", "lieu": "Paris"}
        sections = {part: f"Texte vérifié de la section {part} pour A&B."
                    for part in ("me", "you", "us", "closing")}
        for locale in ("fr", "en"):
            with self.subTest(locale=locale):
                result = generator.make_letter(offer, locale, sections)
                self.assertEqual(result.count(r"\par\vspace{0.25cm}"), 4)
                self.assertEqual(result.count(r"\documentclass"), 1)
                self.assertEqual(result.count(r"\textbf{Ibrahima Baldé Cissé}"), 1)
                self.assertLess(result.index(r"% ME"), result.index(r"% YOU"))
                self.assertLess(result.index(r"% YOU"), result.index(r"% US"))
                self.assertIn("Texte vérifié de la section you", result)
                self.assertIn(r"\textbf{", result)
                self.assertNotIn(r"\subject{", result)
                self.assertIn(r"A\&B", result)
                self.assertNotIn("@@", result)

    def test_letter_subject_uses_exact_offer_title_and_reference(self):
        offer = {"titre": "Développeur Data", "entreprise": "Exemple", "lieu": "Paris",
                 "reference": "ABC-12"}
        sections = {part: "Texte vérifié suffisamment long pour cette section."
                    for part in ("me", "you", "us", "closing")}
        result = generator.make_letter(offer, "fr", sections)
        self.assertIn(r"\textbf{Objet : Candidature au poste de Développeur Data - réf. ABC-12}", result)

    def test_letter_requires_research_sources(self):
        for sources in ([], ["not a url"], ["https://example.com", "file:///tmp/x"]):
            with self.subTest(sources=sources), self.assertRaises(ValueError):
                generator.validate_letter_sources(sources)
        generator.validate_letter_sources(["https://example.com/about"])

    def test_letter_normalizes_common_unicode_before_latex(self):
        value = "Données\u202f: source A → source B…"
        self.assertIn("source A vers source B...", generator.latex(value))
        self.assertNotIn("\u202f", generator.latex(value))
        with self.assertRaisesRegex(ValueError, "Caractère non pris en charge"):
            generator.latex("Données 📈")

    def test_new_number_is_rejected(self):
        source = generator.cv_template("en")
        bullets = generator.source_bullets(source)
        bullets[1] += " Achieved 99 percent growth."
        with self.assertRaisesRegex(ValueError, "chiffre"):
            generator.adapt_cv(source, {
                "cv_summary": "Computer Science engineering student and Full Stack Developer apprentice.",
                "cv_bullets": bullets,
            })


if __name__ == "__main__":
    unittest.main()
