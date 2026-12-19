# Layr History — storyteller prototype

Open it anywhere: it finds the most powerful true story about the exact spot you're standing on, tells it (read or listen), and keeps it. Over time "Your world" fills with the stories hidden around the places you know.

## Two ways to run it

- **Claude artifact (easiest, what Mike tests with):** `npm run build:artifact` builds `artifact-dist/`, which is uploaded as a private claude.ai artifact. It uses the viewer's own Claude sign-in through the artifact's `sample` capability (with web search) and the `tts` capability for the voice, so there is no API key. The frame can't read GPS, so you type the place once. Swapped-in modules: `src/*-artifact.js`.
- **Web app on a Cloudflare Worker:** below. Real GPS, your API key on the server, password protected.

## How it's put together

- `public/` — the app's page and styles. `src/` is built into `public/app.js` (not committed).
- `worker/index.js` — a Cloudflare Worker that:
  - puts the whole site behind a password (a signed, HttpOnly cookie that lasts 90 days),
  - serves the app only to signed-in phones,
  - forwards the app's Claude calls to the Claude API, adding the API key on the server. It only lets through the model, token limit and web-search tool the app uses.
- The Claude API key and the password are Worker secrets. They are never sent to the phone or committed here.

## Deploying

`.github/workflows/history-worker.yml` deploys on every push to `main` that touches `history/`, or by hand from the Actions tab. It needs four repository secrets (GitHub → Settings → Secrets and variables → Actions):

| Secret | Where it comes from |
| --- | --- |
| `CLOUDFLARE_API_TOKEN` | Cloudflare dashboard → My Profile → API Tokens → Create Token → "Edit Cloudflare Workers" template |
| `CLOUDFLARE_ACCOUNT_ID` | Cloudflare dashboard → Workers & Pages → Account ID on the right |
| `ANTHROPIC_API_KEY` | Claude Console → API Keys (a new key just for this app) |
| `APP_PASSWORD` | Any long passphrase you choose |

The site appears at `https://layr-history.<your-subdomain>.workers.dev`. Changing `APP_PASSWORD` signs every phone out.

## Local development

```
npm install
printf 'ANTHROPIC_API_KEY=...\nAPP_PASSWORD=...\n' > .dev.vars   # never commit
npm run dev
```

Spec: `docs/HISTORY_V1_SPEC.md`.
