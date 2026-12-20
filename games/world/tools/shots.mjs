// Photograph a scene file as the Wasteland (the Realm has its own: town-shots.mjs).
//   node tools/shots.mjs <scene.json> <folder for the pictures> [heading]
import { createRequire } from "node:module";
import http from "node:http";
import fs from "node:fs";
import path from "node:path";

// Playwright is installed machine-wide here, where only require() looks.
const { chromium } = createRequire(import.meta.url)("playwright");

const [data, out = "shots", heading = "20"] = process.argv.slice(2);
const root = path.resolve(import.meta.dirname, "..");
const types = { ".html": "text/html", ".js": "text/javascript", ".json": "application/json", ".jpg": "image/jpeg" };
const server = http.createServer((req, res) => {
  const url = new URL(req.url, "http://x");
  // The scene, and an aerial picture of the same square if one sits beside it as sat.jpg.
  const beside = { "/data/scene.json": path.resolve(data), "/data/sat.jpg": path.join(path.dirname(path.resolve(data)), "sat.jpg") };
  const file = beside[url.pathname] || path.join(root, url.pathname);
  if (!file.startsWith(root) && !beside[url.pathname]) { res.writeHead(403); return res.end(); }
  fs.readFile(file, (err, buf) => {
    if (err) { res.writeHead(404); return res.end(); }
    res.writeHead(200, { "content-type": types[path.extname(file)] || "application/octet-stream" });
    res.end(buf);
  });
}).listen(0);
const port = server.address().port;
fs.mkdirSync(out, { recursive: true });

const browser = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
const want = (process.env.SHOTS || "apocalypse:play,apocalypse:wide").split(",").map((s) => s.split(":"));
for (const [theme, view] of want) {
  // "play" is the game's own framing on a phone; "near" is the same from lower and closer.
  const [w, h] = view === "play" || view === "near" ? [786, 1704] : view === "top" ? [1400, 1400] : [1700, 1000];
  const extra = view === "near" ? "&dist=120&pitch=70" : "";
  const page = await browser.newPage({ viewport: { width: w, height: h } });
  page.on("console", (m) => { if (m.type() === "error") console.log("page:", m.text()); });
  page.on("pageerror", (e) => console.log("page error:", e.message));
  const t = Date.now();
  await page.goto(`http://localhost:${port}/src/index.html?theme=${theme}&view=${view}&w=${w}&h=${h}&heading=${heading}${extra}`);
  await page.waitForFunction("window.__done === true", null, { timeout: 280000 });
  const url = await page.evaluate(() => document.querySelector("canvas").toDataURL("image/jpeg", 0.92));
  fs.writeFileSync(path.join(out, `${theme}-${view}.jpg`), Buffer.from(url.split(",")[1], "base64"));
  console.log(`${theme}-${view}.jpg`, ((Date.now() - t) / 1000).toFixed(1) + " s");
  await page.close();
}
await browser.close();
server.close();
