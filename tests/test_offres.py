import tempfile
import unittest
from pathlib import Path

from candidatures.offres import ajouter_offre, charger, normaliser_url


class CatalogueTest(unittest.TestCase):
    def test_normalisation_et_doublon(self):
        url = normaliser_url("https://EXAMPLE.com/offre/123/?utm_source=mail")
        self.assertEqual(url, "https://example.com/offre/123")
        with tempfile.TemporaryDirectory() as dossier:
            chemin = Path(dossier) / "catalogue.json"
            premier, ajoute = ajouter_offre(chemin, "Développeur", "Exemple", "Paris", url, "site")
            second, encore_ajoute = ajouter_offre(chemin, "Développeur", "Exemple", "Paris", url, "site")
            self.assertTrue(ajoute)
            self.assertFalse(encore_ajoute)
            self.assertEqual(premier, second)
            self.assertEqual(len(charger(chemin)), 1)

    def test_url_invalide(self):
        with self.assertRaises(ValueError):
            normaliser_url("offre/123")

    def test_identifiant_dans_la_requete(self):
        self.assertNotEqual(normaliser_url("https://example.com/offre?id=1"),
                            normaliser_url("https://example.com/offre?id=2"))
