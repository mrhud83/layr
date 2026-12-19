// Builds the Claude artifact version of Deep Time into artifact-dist/: the same
// app, with Claude reached through the artifact's sample capability (the
// viewer's own Claude sign-in, no API key) and the Claude voice.
import { build } from "esbuild";
import { readFileSync, writeFileSync, mkdirSync, copyFileSync } from "node:fs";

const swap = { "./llm.js": "./llm-artifact.js", "./speech.js": "./speech-artifact.js" };
const artifactPlugin = {
  name: "artifact-swap",
  setup(b) {
    b.onResolve({ filter: /^\.\/(llm|speech)\.js$/ }, (args) => {
      // The artifact modules may import the web ones for shared helpers.
      if (args.importer.endsWith("-artifact.js")) return undefined;
      return { path: new URL(swap[args.path], "file://" + args.importer).pathname };
    });
  },
};

mkdirSync("artifact-dist", { recursive: true });
await build({
  entryPoints: ["src/app.js"],
  bundle: true,
  format: "esm",
  target: "safari16",
  outfile: "artifact-dist/app.js",
  plugins: [artifactPlugin],
  legalComments: "none",
});
copyFileSync("public/style.css", "artifact-dist/style.css");
const html = readFileSync("public/index.html", "utf8")
  .replace(/\s*<link rel="manifest"[^>]*>/, "")
  .replace(/\s*<link rel="apple-touch-icon"[^>]*>/, "")
  .replace(/\s*<link rel="icon"[^>]*>/, "")
  .replace(
    "<title>Deep Time</title>",
    `<title>Deep Time</title>\n    <meta name="claude:search" content="Deep Time is an engine that finds the few true facts about the exact spot you are standing on that change how you see it, from buried ships to the rock underneath. Each fact says how precisely it applies (this spot, this block, this neighbourhood, this region), shows how we know, and has its sources behind a tap. Every claim is checked by a second pass before it is shown." />`,
  );
writeFileSync("artifact-dist/index.html", html);
console.log("built artifact-dist/");
