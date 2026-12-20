# Archit Negi — portfolio

A responsive, offline-ready portfolio built with React, Vite and Three.js.

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

The service worker caches the production page, local assets and résumé after the first successful visit. Offline support is available on HTTPS hosts (and on `localhost` during development) after the service worker has installed.

## GitHub Pages

The included workflow builds and deploys the site when `main` is updated. The project site URL is `https://archit047.github.io/portfolio/`.
