# VORTEX AI

Vite + React + TypeScript workspace UI with Tailwind CSS v4, Framer Motion and Lucide icons.

## Local development

```bash
npm install
npm run dev
```

Type-check, production build and preview:

```bash
npx tsc --noEmit
npm run build
npm run preview
```

Vite uses the GitHub Pages base path `/vortexai/`. The current `.github/workflows/pages.yml` uploads the repository root and does not run npm commands. To keep that workflow unchanged, Vite writes its production `index.html` and hashed `assets/` into the repository root (with `emptyOutDir: false`). **After running `npm run build`, commit the generated `index.html` and `assets/` before pushing the deployment commit.** Do not run a build that deletes the root; source files and `_headers` must remain.

Optional live AI endpoint: define `VITE_VORTEX_API_URL` in a local `.env.local`. Never commit API keys or `.env.local`. The API key field in Settings is stored only in this browser and omitted from settings export; a server-side proxy is recommended for production.
