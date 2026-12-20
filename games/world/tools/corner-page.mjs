// Pack the corner mode for one scene into a folder that runs from plain files: one page, its
// style, one script, the scene, and the real assets (art/real). Nothing is fetched from anywhere
// else, so it works under a strict content policy and with no network.
//   node tools/corner-page.mjs <scene.json> <folder>
import { build } from "esbuild";
import fs from "node:fs";
import path from "node:path";

const [data, out] = process.argv.slice(2);
if (!data || !out) { console.log("node tools/corner-page.mjs <scene.json> <folder>"); process.exit(1); }
const root = path.resolve(import.meta.dirname, "..");
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
await build({ entryPoints: [path.join(root, "src/viewer.js")], bundle: true, minify: true, format: "iife", target: "safari16", legalComments: "eof", outfile: path.join(out, "town.js") });
fs.writeFileSync(path.join(out, "scene.js"), `window.TOWN_SCENE=${fs.readFileSync(data, "utf8").trim()};window.TOWN_CORNER=1;window.TOWN_REAL_BASE="real/";\n`);
fs.copyFileSync(path.join(root, "src/town.css"), path.join(out, "town.css"));
fs.cpSync(path.join(root, "art/real"), path.join(out, "real"), { recursive: true });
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
