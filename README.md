# VORTEX AI

Vite + React + TypeScript workspace and landing page. The interface uses Tailwind CSS v4, Framer Motion and Lucide icons.

## Local development

Use Node.js 22 LTS or newer.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173/vortexai/`).

## Quality checks

```bash
npm run lint
npm test
npx tsc --noEmit
npm run build
npm run preview
```

## GitHub Pages

The production build is written to `dist/`. The Pages workflow installs dependencies, runs lint/tests/build, and deploys that directory. The Vite base path is `/vortexai/` for this repository.

## AI endpoint

Set `VITE_VORTEX_API_URL` in a local `.env.local` or enter an OpenAI-compatible streaming chat-completions URL in Settings → AI. The endpoint must accept POST requests with `messages`, `model`, `temperature`, `max_tokens` and SSE streaming (or a JSON response containing `text` or `reply`). The API key field is stored in sessionStorage for the current browser session and is omitted from settings exports. Never commit API keys or `.env.local`; for production, use a server-side proxy rather than exposing provider secrets in a browser.

Without an endpoint, the chat explicitly runs in local Demo mode and does not pretend to call a model.

## Telegram

The official bot link is https://t.me/vortextai_bot.
