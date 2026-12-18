# Layr History — storyteller prototype

Open it anywhere: it finds the most powerful true story about the exact spot you're standing on, tells it (read or listen), and keeps it. Over time "Your world" fills with the stories hidden around the places you know.

- Source: `history/src/` → built to `prototype/history/app.js`
- Build: `cd history && npm install && npm run build`
- Served at `<pages-url>/history/` once `prototype/` is deployed.
- Uses your Claude API key, typed into the app and stored only on the phone. Move calls behind a small proxy before anyone else uses it.

Spec: `docs/HISTORY_V1_SPEC.md`.
