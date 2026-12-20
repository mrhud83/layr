// Photograph a scene file as the old town, from the first view, in portrait and landscape and
// from straight above, and say what a frame costs.
//   node tools/town-shots.mjs <scene.json> <folder> [names]
// names: any of portrait, landscape, top, phone (portrait at phone detail); default the first three.
// TIME=1 also times frames (on this machine's software renderer, so only as a comparison).
import { createRequire } from "node:module";
import http from "node:http";
import fs from "node:fs";
import path from "node:path";

const { chromium } = createRequire(import.meta.url)("playwright");
const [data, out = "shots", names = "portrait,landscape,top"] = process.argv.slice(2);
const root = path.resolve(import.meta.dirname, "..");
const types = { ".html": "text/html", ".js": "text/javascript", ".json": "application/json", ".jpg": "image/jpeg", ".css": "text/css" };
const sent = { bytes: 0 };
const server = http.createServer((req, res) => {
  const url = new URL(req.url, "http://x");
  const file = url.pathname === "/data/scene.json" ? path.resolve(data) : path.join(root, url.pathname);
  if (!file.startsWith(root) && url.pathname !== "/data/scene.json") { res.writeHead(403); return res.end(); }
  fs.readFile(file, (err, buf) => {
    if (err) { res.writeHead(404); return res.end(); }
    sent.bytes += buf.length;
    res.writeHead(200, { "content-type": types[path.extname(file)] || "application/octet-stream" });
    res.end(buf);
  });
}).listen(0);
const port = server.address().port;
fs.mkdirSync(out, { recursive: true });

const VIEWS = {
  portrait: { w: 816, h: 1456, extra: "" },
  landscape: { w: 1600, h: 900, extra: "" },
  top: { w: 1200, h: 1200, extra: "&view=top" },
  phone: { w: 393 * 2, h: 852 * 2, extra: "&tier=phone" },
};
const browser = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
for (const name of names.split(",")) {
  const v = VIEWS[name];
  const page = await browser.newPage({ viewport: { width: v.w, height: v.h } });
  page.on("console", (m) => { if (m.type() === "error" || m.type() === "warning") console.log("page:", m.text().slice(0, 400)); });
  page.on("pageerror", (e) => console.log("page error:", e.message));
  const t = Date.now();
  sent.bytes = 0;
  await page.goto(`http://localhost:${port}/src/town.html?data=/data/scene.json&shot=1&w=${v.w}&h=${v.h}${v.extra}${process.env.EXTRA || ""}`);
  await page.waitForFunction("window.__town && (window.__town.ready || window.__town.failed)", null, { timeout: 600000 });
  const failed = await page.evaluate(() => window.__town.failed);
  if (failed) { console.log(name, "failed:", failed); await page.close(); continue; }
  if (process.env.FOCUS) {
    // Look at the first game piece of a kind: FOCUS=jail DIST=18 PITCH=30 HEADING=40
    const ok = await page.evaluate(([kind, dist, pitch, heading, xy]) => {
      const p = kind === "gate" ? window.__town.gates()[0] : kind === "centre" ? { x: 0, y: 0 } : kind === "xy" ? { x: xy[0], y: xy[1] } : window.__town.pieces().find((o) => o.kind === kind);
      if (!p) return false;
      window.__town.set({ x: p.x, y: p.y, dist, pitch, ...(heading === null ? {} : { heading }) });
      return true;
    }, [process.env.FOCUS, +(process.env.DIST || 20), +(process.env.PITCH || 32), process.env.HEADING ? +process.env.HEADING : null, (process.env.XY || "0,0").split(",").map(Number)]);
    if (!ok) console.log("no piece of kind", process.env.FOCUS);
  }
  await page.evaluate(() => window.__town.draw());
  const url = await page.evaluate(() => document.querySelector("canvas").toDataURL("image/jpeg", 0.92));
  fs.writeFileSync(path.join(out, `${name}.jpg`), Buffer.from(url.split(",")[1], "base64"));
  const info = await page.evaluate(() => ({ ...window.__town.stats(), buildMs: window.__town.buildMs, tier: window.__town.tier }));
  let timing = "";
  if (process.env.TIME) timing = JSON.stringify(await page.evaluate(() => window.__town.time(8)));
  console.log(`${name}.jpg ${((Date.now() - t) / 1000).toFixed(1)} s  ${JSON.stringify(info)}  downloaded ${(sent.bytes / 1048576).toFixed(2)} MB ${timing}`);
  await page.close();
}
await browser.close();
server.close();
