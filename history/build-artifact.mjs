// Builds the Claude artifact version into artifact-dist/: same app, but Claude
// via the artifact's sample capability, a typed place instead of GPS, and the
// Claude voice. Publish that folder as an artifact.
import { build } from "esbuild";
import { readFileSync, writeFileSync, mkdirSync, copyFileSync } from "node:fs";

const swap = { "./claude.js": "./claude-artifact.js", "./place.js": "./place-artifact.js", "./speech.js": "./speech-artifact.js" };
const artifactPlugin = {
  name: "artifact-swap",
  setup(b) {
    b.onResolve({ filter: /^\.\/(claude|place|speech)\.js$/ }, (args) => {
      // The artifact modules import the web ones for shared helpers; let those through.
      if (args.importer.endsWith("-artifact.js")) return undefined;
      return { path: new URL(swap[args.path], "file://" + args.importer).pathname };
    });
  },
};

mkdirSync("artifact-dist", { recursive: true });
await build({
  entryPoints: ["src/main.js"],
  bundle: true,
  format: "esm",
  target: "safari16",
  outfile: "artifact-dist/app.js",
  plugins: [artifactPlugin],
  legalComments: "none",
});
copyFileSync("public/style.css", "artifact-dist/style.css");
let html = readFileSync("public/index.html", "utf8")
  .replace(/\s*<link rel="manifest"[^>]*>/, "")
  .replace(/\s*<link rel="apple-touch-icon"[^>]*>/, "")
  .replace(/\s*<link rel="icon"[^>]*>/, "")
  .replace(/<title>Layr<\/title>/, `<title>Layr</title>\n    <meta name="claude:search" content="A storytelling app for the place you are: type an address and it finds the most powerful true story that happened right there, then reads or tells it aloud. Pick an era or be surprised; stories you find are kept in a personal map. Minimal paper-and-ink design, like a pocket documentary." />`)
  .replace(/\s*<form method="post" action="logout"[\s\S]*?<\/form>/, "")
  .replace(/<p class="sub">Open it anywhere\.[^<]*<\/p>/, '<p class="sub">Tell it where you are. It finds the story, tells it to you, and keeps it. Over time, the places you know turn out to hold far more than you thought.</p>')
  .replace(/Each new place costs a few cents of research and writing on your Claude account\./, "Each new place uses some of your Claude plan's usage for research and writing.");
writeFileSync("artifact-dist/index.html", html);
console.log("built artifact-dist/");
