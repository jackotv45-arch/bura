# BURA Goggles · React

Projet React et Vite construit à partir de la démo BURA présente dans l’archive Filatov. La scène conserve le moteur WebGL compilé et les textures de l’archive. L’interface est définie dans `src/BuraScene.jsx`, les styles dans `src/scene.css` et le moteur dans `src/engine/bura.js`.

## Démarrage

Installer Node.js 20.19 ou 22.12 ou plus récent, puis lancer dans ce dossier.

```bash
npm install
npm run dev
```

Ouvrir l’adresse affichée. La scène nécessite un navigateur compatible WebGL 2 avec accélération graphique disponible. Défiler pour mettre les lunettes, utiliser le bouton pour revenir et choisir les verres dans la palette.

`npm run build` génère `dist`. `npm run preview` sert cette version localement. Les textures et polices sont incluses.

L’archive fournie contient la démo BURA uniquement. Elle ne contient ni badge « Made in Framer » ni « Get it for FREE ».
