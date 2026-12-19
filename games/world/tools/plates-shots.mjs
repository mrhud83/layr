// Paint the illustrated map (src/plates.js) from a scene file and save it as a picture.
//   node tools/plates-shots.mjs <scene.json> <out.jpg> [width] [height] [pixels per metre] [centre x] [centre y] [game]
// Add the word "game" at the end to lay a sample Capture the Flag field over it.
import { createRequire } from "node:module";
import { build } from "esbuild";
import http from "node:http";
import fs from "node:fs";
import path from "node:path";

const { chromium } = createRequire(import.meta.url)("playwright");
const [sceneFile, out, w = "1600", h = "1600", scale = "8", cx = "0", cy = "0", withGame] = process.argv.slice(2);
const artRoot = path.resolve(import.meta.dirname, "../../art/woodland");
const code = (await build({ entryPoints: [path.resolve(import.meta.dirname, "../src/plates.js")], bundle: true, format: "iife", globalName: "Plates", write: false })).outputFiles[0].text;
const server = http.createServer((req, res) => {
  const url = decodeURIComponent(new URL(req.url, "http://x").pathname);
  if (url === "/") { res.writeHead(200, { "content-type": "text/html" }); return res.end(`<canvas id="c" width="${w}" height="${h}"></canvas><script>${code}</script>`); }
  const file = path.join(artRoot, path.normalize(url));
  if (!file.startsWith(artRoot)) { res.writeHead(403); return res.end(); }
  fs.readFile(file, (err, buf) => { res.writeHead(err ? 404 : 200, { "content-type": file.endsWith(".png") ? "image/png" : "application/json" }); res.end(err ? "" : buf); });
}).listen(0);

const turn = (x, y, a = 0.3) => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];
const box = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]].map(([x, y]) => turn(x + +cx, y + +cy));
const at = (x, y) => { const [a, b] = turn(x + +cx, y + +cy); return { x: a, y: b }; };
const blue = 0x4f8fe6, red = 0xd9503c, gold = 0xf0c66a;
const game = withGame ? {
  boundary: box(-60, -38, 60, 38), lands: [box(-60, -38, 0, 38), box(0, -38, 60, 38)], colors: [blue, red], edge: gold,
  pieces: [{ id: "team_base_11.5x11.5_a", ...at(-46, 0), tint: blue }, { id: "team_base_11.5x11.5_a", ...at(46, 0), tint: red }, { id: "flag_stand_3.5x3.5_a", ...at(40, 12), tint: red }, { id: "flag_stand_3.5x3.5_a", ...at(-40, -12), tint: blue }, { id: "supply_cache_3.5x3.5_a", ...at(-8, 14), tint: gold }],
  me: { ...at(-20, -6), h: 60, tint: blue },
} : null;

const browser = await chromium.launch();
const page = await browser.newPage();
page.on("pageerror", (e) => console.log("page error:", e.message));
page.on("console", (m) => { if (m.type() === "error") console.log("page:", m.text()); });
await page.goto(`http://localhost:${server.address().port}/`);
const result = await page.evaluate(async ([scene, o]) => {
  const t0 = performance.now(), art = await Plates.loadArt("/"), t1 = performance.now(), c = document.getElementById("c");
  Plates.paint(c, Plates.layout(scene, art), art, o);
  return { url: c.toDataURL("image/jpeg", 0.92), load: Math.round(t1 - t0), paint: Math.round(performance.now() - t1) };
}, [JSON.parse(fs.readFileSync(sceneFile, "utf8")), { scale: +scale, centre: [+cx, +cy], game }]);
fs.writeFileSync(out, Buffer.from(result.url.split(",")[1], "base64"));
console.log(`${path.basename(out)}: ${w}x${h} at ${scale} px a metre, plates loaded in ${result.load} ms, painted in ${result.paint} ms`);
await browser.close();
server.close();
