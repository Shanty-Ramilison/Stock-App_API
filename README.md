# 📦 Gestionnaire de stock API

API REST conçue pour gérer les stocks de manière efficace, avec une authentification sécurisée via JWT.

## Technologies utilisées

- Node.js + Express
- MySQL avec mysql2
- JSON Web Token (JWT)
- bcryptjs
- dotenv + CORS

## Les fonctionnalités API

- 🔐 Authentification JWT (login / register)
- ➕ Ajouter un produit
- 📋 Lister tous les produits
- ✏️ Modifier un produit
- 🗑️ Supprimer un produit
- 🔒 Routes protégées par token

## Routes API

| Méthode | Endpoint | Description |
| POST | `/api/auth/register` | Créer un compte |
| POST | `/api/auth/login` | Se connecter → reçoit un token |
| GET | `/api/produits` | Lister les produits (protégé) |
| POST | `/api/produits` | Ajouter un produit (protégé) |
| PUT | `/api/produits/:id` | Modifier un produit (protégé) |
| DELETE | `/api/produits/:id` | Supprimer un produit (protégé) |
