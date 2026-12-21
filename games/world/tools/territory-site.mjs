// Build the hosted territory page: the corner mode with no scene packed in, so it opens where the
// visitor is (with their permission) or on an address they type, and falls back to the bundled
// Old Town sample. Only the public sample ships with it; no other place's data.
//   node tools/territory-site.mjs <folder>
import { build } from "esbuild";
import fs from "node:fs";
import path from "node:path";

const out = process.argv[2];
if (!out) { console.log("node tools/territory-site.mjs <folder>"); process.exit(1); }
const root = path.resolve(import.meta.dirname, "..");
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
await build({ entryPoints: [path.join(root, "src/viewer.js")], bundle: true, minify: true, format: "iife", target: "safari16", legalComments: "eof", outfile: path.join(out, "town.js") });
fs.writeFileSync(path.join(out, "site.js"), `window.TOWN_CORNER=1;window.TOWN_BASIS_BASE="basis/";window.TOWN_REAL_BASE="real/";window.TOWN_SAMPLE="old-town.json";\n`);
fs.copyFileSync(path.join(root, "src/town.css"), path.join(out, "town.css"));
fs.copyFileSync(path.join(root, "data/old-town.json"), path.join(out, "old-town.json"));
fs.cpSync(path.join(root, "art/real"), path.join(out, "real"), { recursive: true });
fs.cpSync(path.join(root, "node_modules/three/examples/jsm/libs/basis"), path.join(out, "basis"), { recursive: true });
const page = fs.readFileSync(path.join(root, "src/town.html"), "utf8")
  .replace(/<script type="importmap">.*?<\/script>\n/s, "")
  .replace(/<script>window\.TOWN_ART_BASE.*?<\/script>\n/s, "")
  .replace('<link rel="stylesheet" href="/src/town.css">', '<link rel="stylesheet" href="town.css">')
  .replace('<script type="module" src="/src/viewer.js"></script>', '<script src="site.js"></script>\n<script src="town.js"></script>');
fs.writeFileSync(path.join(out, "index.html"), page);
console.log(`${out}: territory site written`);
