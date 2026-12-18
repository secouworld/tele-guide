# tele-guide

🟦 **Catégorie :** Logiciel  
📁 **Secteur :** Nouvelles catégories — Télé  
🔗 **Lien :** https://github.com/secouworld/tele-guide

## Organisateur hors ligne de grille TV

`examples/grille-tv/` permet d’ajouter manuellement des créneaux, de les trier et d’exporter un CSV local. Il ne contient pas de programme de chaînes, n’accède à aucun service et ne conserve pas les entrées après fermeture ou actualisation.

Ouvrir `examples/grille-tv/index.html` directement ou lancer `python src/main.py` puis visiter `http://127.0.0.1:8000/examples/grille-tv/`. Pour changer le port : `python src/main.py --port 8080`. Consulter [`docs/GUIDE-GRILLE-TV.md`](docs/GUIDE-GRILLE-TV.md) pour le démarrage et les limites.

## Ressources

- [`RESSOURCES.md`](RESSOURCES.md) : projet XMLTV et rappel de vérifier les droits des données de programmes.
- [`tests/planner.test.cjs`](tests/planner.test.cjs) : tests de validation, tri et export.

Les données sont saisies par l’utilisateur depuis une source qu’il peut consulter. Ce dépôt ne télécharge ni guide, ni vidéo, ni flux et n’intègre pas de publicité, compte ou service payant.

## Classement et suivi

- **Catégorie :** Logiciel
- **Secteur :** Nouvelles catégories — Télé
- **Description :** Organisateur manuel et local d’une grille TV.
- **Statut :** Outil local disponible; aucune grille réelle ou programmation de chaîne n’est fournie.

Suivi central : https://github.com/secouworld/github-sync/blob/main/GITHUB_PROJECTS_SYNC.md
