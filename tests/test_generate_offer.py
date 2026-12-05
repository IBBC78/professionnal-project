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
