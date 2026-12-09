# API Jeux Vidéo
 
API REST de gestion d'une collection de jeux vidéo, réalisée avec Node.js, Express, TypeScript et SQLite (better-sqlite3).
 
## Installation et lancement
 
```bash
npm install
npm run dev
```
 
- API : http://localhost:3000/api/games
- Documentation Swagger : http://localhost:3000/api/docs
 
Pour recréer la base, exécutez `src/database/schema.sql` dans DB Browser for SQLite, puis insérez les jeux de démonstration.
 
## Routes
 
| Méthode | Route             | Rôle                    | Succès |
|---------|-------------------|-------------------------|--------|
| GET     | `/api/games`      | Lister les jeux         | 200    |
| GET     | `/api/games/:id`  | Récupérer un jeu        | 200    |
| POST    | `/api/games`      | Ajouter un jeu          | 201    |
| PUT     | `/api/games/:id`  | Modifier un jeu         | 200    |
| DELETE  | `/api/games/:id`  | Supprimer un jeu        | 204    |
 
Erreurs : `400` (requête invalide), `404` (jeu introuvable), `500` (erreur interne), au format `{ "error": "...", "details": [...] }`.
 
## Architecture
 
```
src/
├── routes/        → associe les URL aux contrôleurs
├── controllers/   → lit la requête et renvoie la réponse
├── services/      → valide les données et gère les erreurs
├── repositories/  → exécute les requêtes SQL préparées
├── models/        → classe Game et type CreateGameInput
├── database/      → connexion SQLite et schéma
└── config/        → chemin racine du projet
docs/openapi.yaml  → documentation de l'API
```
 
## Tests
 
Les requêtes de test sont réalisées avec Bruno (cas valides, limites et erreurs pour chaque route).
 