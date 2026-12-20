// Pack the old town of one scene file into a folder that runs from plain files: one page, its
// style, one script, the scene, and the surface pictures. Nothing is fetched from anywhere
// else, so it works under a strict content policy and with no network.
//   node tools/town-page.mjs <scene.json> <folder> [--home]   (--home: open on the scene's origin, marked "Home")
import { build } from "esbuild";
import fs from "node:fs";
import path from "node:path";
import { TOWN_ART } from "../src/town.js";

const args = process.argv.slice(2), homeFlag = args.includes("--home"), [data, out] = args.filter((a) => a !== "--home");
if (!data || !out) { console.log("node tools/town-page.mjs <scene.json> <folder>"); process.exit(1); }
const root = path.resolve(import.meta.dirname, "..");
fs.mkdirSync(out, { recursive: true });
await build({ entryPoints: [path.join(root, "src/viewer.js")], bundle: true, minify: true, format: "iife", target: "safari16", legalComments: "eof", outfile: path.join(out, "town.js") });
fs.writeFileSync(path.join(out, "scene.js"), `window.TOWN_SCENE=${fs.readFileSync(data, "utf8").trim()};${homeFlag ? "window.TOWN_HOME=1;" : ""}\n`);
fs.copyFileSync(path.join(root, "src/town.css"), path.join(out, "town.css"));
for (const f of Object.values(TOWN_ART)) fs.copyFileSync(path.join(root, "art", f), path.join(out, f));
const page = fs.readFileSync(path.join(root, "src/town.html"), "utf8")
  .replace(/<script type="importmap">.*?<\/script>\n/s, "")
  .replace(/<script>window\.TOWN_ART_BASE.*?<\/script>\n/s, "")
  .replace('<link rel="stylesheet" href="/src/town.css">', '<link rel="stylesheet" href="town.css">')
  .replace('<script type="module" src="/src/viewer.js"></script>', '<script src="scene.js"></script>\n<script src="town.js"></script>');
fs.writeFileSync(path.join(out, "index.html"), page);
let total = 0;
for (const f of fs.readdirSync(out)) total += fs.statSync(path.join(out, f)).size;
console.log(`${out}: ${fs.readdirSync(out).length} files, ${(total / 1048576).toFixed(2)} MB`);
