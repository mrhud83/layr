// Pack the corner mode for one scene into a folder that runs from plain files: one page, its
// style, one script, the scene, and the real assets (art/real). Nothing is fetched from anywhere
// else, so it works under a strict content policy and with no network.
//   node tools/corner-page.mjs <scene.json> <folder>
import { build } from "esbuild";
import fs from "node:fs";
import path from "node:path";

// --place <lat>,<lng>: where the live sky is reckoned. Stored rounded to whole degrees only
// (about 100 km), so the page says nothing finer about where the scene is. The packed page makes
// no outside requests: the live weather is turned off (TOWN_OFFLINE) and the clock alone drives it.
const args = process.argv.slice(2), pi = args.indexOf("--place");
const placeArg = pi >= 0 ? args.splice(pi, 2)[1] : null;
const [data, out] = args;
if (!data || !out) { console.log("node tools/corner-page.mjs <scene.json> <folder> [--place lat,lng]"); process.exit(1); }
const place = placeArg ? placeArg.split(",").map((v) => Math.round(+v)) : null;
const placeJs = place && place.every(Number.isFinite) ? `window.TOWN_PLACE={lat:${place[0]},lng:${place[1]}};` : "";
const root = path.resolve(import.meta.dirname, "..");
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
await build({ entryPoints: [path.join(root, "src/viewer.js")], bundle: true, minify: true, format: "iife", target: "safari16", legalComments: "eof", outfile: path.join(out, "town.js") });
fs.writeFileSync(path.join(out, "scene.js"), `window.TOWN_SCENE=${fs.readFileSync(data, "utf8").trim()};window.TOWN_CORNER=1;window.TOWN_BASIS_BASE="basis/";window.TOWN_REAL_BASE="real/";window.TOWN_OFFLINE=1;${placeJs}\n`);
fs.copyFileSync(path.join(root, "src/town.css"), path.join(out, "town.css"));
fs.cpSync(path.join(root, "art/real"), path.join(out, "real"), { recursive: true });
fs.cpSync(path.join(root, "node_modules/three/examples/jsm/libs/basis"), path.join(out, "basis"), { recursive: true });
const page = fs.readFileSync(path.join(root, "src/town.html"), "utf8")
  .replace(/<script type="importmap">.*?<\/script>\n/s, "")
  .replace(/<script>window\.TOWN_ART_BASE.*?<\/script>\n/s, "")
  .replace('<link rel="stylesheet" href="/src/town.css">', '<link rel="stylesheet" href="town.css">')
  .replace('<script type="module" src="/src/viewer.js"></script>', '<script src="scene.js"></script>\n<script src="town.js"></script>');
fs.writeFileSync(path.join(out, "index.html"), page);
const files = [];
const walk = (d) => { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); if (fs.statSync(p).isDirectory()) walk(p); else files.push(p); } };
walk(out);
const total = files.reduce((n, f) => n + fs.statSync(f).size, 0);
console.log(`${out}: ${files.length} files, ${(total / 1048576).toFixed(2)} MB`);
