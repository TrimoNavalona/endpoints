# Frontend — Registre des étudiants (React + TypeScript + Vite)

## Développement local
```bash
npm install
cp .env.example .env   # VITE_API_URL -> http://localhost:3000 par défaut
npm run dev
```

## Build de production
```bash
npm run build   # génère dist/
npm run preview # pour tester le build localement
```

## Déploiement sur Render
1. Poussez ce dossier sur un repo Git (peut être le même repo que le backend,
   dans un sous-dossier `frontend/`, ou un repo séparé).
2. Sur Render : New > Static Site.
   - Build command: `npm install && npm run build`
   - Publish directory: `dist`
3. Variable d'environnement : `VITE_API_URL` = URL publique du backend
   (ex: `https://etudiant-api.onrender.com`).
4. Une fois déployé, renseignez cette URL frontend dans la variable
   `FRONTEND_URL` du service backend (pour autoriser le CORS).

Le fichier `render.yaml` fourni configure automatiquement ce Static Site
(avec réécriture des routes pour le routage côté client) si vous utilisez les
Blueprints Render.
