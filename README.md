# VORTEX AI

Vite + React + TypeScript workspace UI.

## Local development

```bash
npm install
npm run dev
```

Type-check and production preview:

```bash
npx tsc --noEmit
npm run build
npm run preview
```

GitHub Pages is published from the repository root by the existing workflow. Vite therefore writes the built entry point and hashed assets to the root (without cleaning source files); the configured base path is `/vortexai/`.

Optional live AI endpoint: define `VITE_VORTEX_API_URL` in a local `.env.local`. Never commit API keys or `.env.local`. The API key field in Settings is stored only in this browser and omitted from settings export; a server-side proxy is recommended for production.
