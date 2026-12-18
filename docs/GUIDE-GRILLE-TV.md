# Organiser une grille TV personnelle

`examples/grille-tv/` est un petit organisateur manuel et autonome. Il n’intègre aucune grille de chaînes, aucun flux vidéo et aucun compte. Les horaires doivent être saisis par l’utilisateur depuis une source qu’il est autorisé à consulter.

## Démarrer gratuitement

1. Installer Python 3 depuis [python.org](https://www.python.org/downloads/) si nécessaire, ou ouvrir `examples/grille-tv/index.html` directement dans un navigateur moderne.
2. Depuis la racine du dépôt, lancer `python src/main.py`.
3. Ouvrir `http://127.0.0.1:8000/` dans le navigateur.
4. Entrer une date, une plage horaire sur le même jour, une chaîne et un titre. La liste s’ordonne par date puis heure.
5. Cliquer **Exporter en CSV** pour enregistrer la grille sur son appareil.
6. Arrêter le serveur avec `Ctrl+C`.

Le port est configurable avec `python src/main.py --port 8080`. Le serveur écoute uniquement sur l’interface locale `127.0.0.1`; ce prototype n’est pas destiné à être exposé sur Internet.

## Données, droits et limites

La page ne conserve les entrées qu’en mémoire : fermer ou actualiser la page les efface. L’export CSV est local; les champs commençant par un caractère de formule de tableur sont neutralisés pour réduire le risque d’exécution au moment d’ouvrir le fichier. Le CSV ne garantit pas la compatibilité avec tous les tableurs.

Le prototype ne récupère pas automatiquement les données XMLTV. Avant d’utiliser un guide tiers, vérifier séparément ses conditions, sa licence, sa fraîcheur et les droits applicables aux logos, descriptions et données de programmes. La licence d’XMLTV ne confère pas les droits sur les grilles fournies par des tiers.

## Vérification

Depuis la racine : `node --test tests/planner.test.cjs` et `python src/main.py --help`.
