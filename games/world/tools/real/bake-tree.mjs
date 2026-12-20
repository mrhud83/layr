// Leaf cards for a scanned tree, baked from its real leaves.
//   node tools/real/bake-tree.mjs <tree.gltf> <leaf-alpha.jpg> <out-dir> <name> <scale> <cell> [tiles]
//
// The scanned tree's leaves (one to two million triangles) are far too heavy for a phone. Each
// leaf is kept whole and gathered with its neighbours into small groups (about <cell> metres
// across). Every group becomes one double-sided card standing where the group really is, turned
// the way its leaves lie, so the crown keeps the real tree's shape, gaps and density. The card
// pictures are a few of the real groups photographed straight on (colour with coverage, and the
// leaves' own surface direction), so a card shows real leaves rather than a painted blob.
// Writes <name>-leaves.glb (cards: position, normal, tangent, uv, colour = inner shade, sway,
// phase), <name>-leaf.png and <name>-leaf-n.png (the card pictures, <tiles> x <tiles>), and
// <name>-crown.json (crown centre and radii, used for soft lighting and wind).
import { createRequire } from "node:module";
import http from "node:http";
import fs from "node:fs";
import path from "node:path";

const { chromium } = createRequire(import.meta.url)("playwright");
const [src, alpha, out, name, scale = "1", cell = "0.6", tiles = "4"] = process.argv.slice(2);
const root = path.resolve(import.meta.dirname, "../.."), srcDir = path.dirname(path.resolve(src));
const types = { ".html": "text/html", ".js": "text/javascript", ".json": "application/json", ".jpg": "image/jpeg", ".png": "image/png", ".gltf": "model/gltf+json", ".bin": "application/octet-stream" };
const server = http.createServer((req, res) => {
  const u = decodeURIComponent(new URL(req.url, "http://x").pathname);
  const file = u.startsWith("/src-tree/") ? path.join(srcDir, u.slice(10)) : u === "/alpha.jpg" ? path.resolve(alpha) : path.join(root, u);
  fs.readFile(file, (err, buf) => { if (err) { res.writeHead(404); return res.end(); } res.writeHead(200, { "content-type": types[path.extname(file)] || "application/octet-stream" }); res.end(buf); });
}).listen(0);
const port = server.address().port;
fs.writeFileSync(path.join(root, "tools/real/.bake.html"), `<!doctype html><script type="importmap">{"imports":{"three":"/node_modules/three/build/three.module.js","three/addons/":"/node_modules/three/examples/jsm/"}}</script><body></body>`);
const browser = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
const page = await browser.newPage();
page.on("console", (m) => console.log("page:", m.text()));
page.on("pageerror", (e) => console.log("page error:", e.message));
await page.goto(`http://localhost:${port}/tools/real/.bake.html`);
const res = await page.evaluate(async ([file, scale, cell, tiles]) => {
  const { bake } = await import("/tools/real/bake-tree-page.js");
  return bake(`/src-tree/${file}`, "/alpha.jpg", +scale, +cell, +tiles);
}, [path.basename(src), scale, cell, tiles]);
fs.mkdirSync(out, { recursive: true });
for (const [k, v] of Object.entries(res.files)) fs.writeFileSync(path.join(out, `${name}${k}`), Buffer.from(v, "base64"));
fs.writeFileSync(path.join(out, `${name}-crown.json`), JSON.stringify(res.crown));
console.log(name, JSON.stringify(res.info));
fs.unlinkSync(path.join(root, "tools/real/.bake.html"));
await browser.close(); server.close();
