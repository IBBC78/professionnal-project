# Recherche et classement des offres

Cette consigne s'adresse à Codex lorsqu'on lui demande de chercher des offres.

1. Lire `data/profil.json` si disponible. Sinon, utiliser uniquement les critères confirmés ici : alternance en data science ou développement logiciel, en Île-de-France, préférence Paris ou secteurs proches des Yvelines, début entre décembre 2026 et septembre 2027, fin visée en septembre 2028. Ne pas supposer un intitulé précis, une distance maximale ou des contraintes de visa.
2. Chercher sur plusieurs sites publics et pages carrières d'entreprises, avec les outils de recherche disponibles. Éviter les sources qui exigent un compte, un contournement technique ou un accès non autorisé.
3. Ouvrir la page de chaque offre potentielle. Vérifier qu'il s'agit bien d'une alternance, que le lieu est dans la zone cible, que le domaine correspond et que l'offre semble toujours ouverte. Si la date de début ou la durée n'est pas indiquée, le signaler dans le compte rendu sans l'inventer. Ne pas ajouter une simple page de résultats.
4. Enregistrer chaque offre vérifiée par `python -m candidatures.offres ajouter --titre ... --entreprise ... --lieu ... --url ... --source ...` depuis la racine du dépôt, avec l'environnement Python du projet. Le catalogue `offres/catalogue.json` est suivi par Git et dédoublonne les URL. Ne pas changer le statut d'une offre existante sans demande de l'utilisateur.
5. Résumer les nouvelles offres avec leurs liens et indiquer les limites des vérifications. Ne pas attribuer de score d'adéquation et ne pas générer de candidatures en série avant confirmation des critères restants. Ne jamais postuler automatiquement.
