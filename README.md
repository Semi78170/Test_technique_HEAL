# Test Technique QA Engineer - Heal.dev

Ce projet contient des tests d'automatisation UI et API utilisant Playwright avec TypeScript.

## Installation

1. Cloner le repository
```bash
git clone <url-du-repo>
cd projet
```

2. Installer les dépendances
```bash
npm install
```

3. Installer les navigateurs Playwright
```bash
npx playwright install
```

## Structure du projet

```
projet/
|- tests/
│   |- ui.spec.ts          # Test UI - Formulaire de pratique
|   |- api.spec.ts         # Test API - Utilisateurs
|- playwright.config.ts    # Configuration Playwright
|- package.json           # Dépendances
|- README.md
|- .gitignore           # Fichiers à ignorer
|- semiramis.jpg        # Image pour l'upload
|- test-simple.png      # Capture d'écran de test  
```

## Exécution des tests

### Tous les tests
```bash
npm test
```

### Test UI uniquement
```bash
npm run test:ui
```

### Test API uniquement
```bash
npm run test:api
```

### Tests en mode visible (headed)
```bash
npm run test:headed
```

### Voir le rapport HTML
```bash
npm run report
```

## Description des tests

### Test UI (ui.spec.ts)
- Automatise le formulaire de pratique sur demoqa.com
- Génère des fausses données avec faker
- Remplit les champs de base (nom, email, téléphone, adresse)
- Sélectionne le genre, la date de naissance, les matières, les hobbies et état/ville
- Upload d'image
- Soumet le formulaire et vérifie la modal de confirmation

### Test API (api.spec.ts)
- Récupère une liste d'utilisateurs (GET)
- Tente de créer un nouvel utilisateur (POST)
- Valide les réponses de l'API

## Technologies utilisées

- **Playwright** : Framework de test d'automatisation
- **TypeScript** : Langage de programmation
- **@faker-js/faker** : Génération de fausses données
- **Node.js** : Environnement d'exécution
