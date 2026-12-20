// Open a packed page folder (tools/town-page.mjs) from a plain static server with every other
// address blocked, as a strict host would, and photograph it. Reports anything it tried to
// fetch from elsewhere and any error on the page.
//   node tools/page-check.mjs <folder> <out.jpg> [width] [height] [phone]
import { createRequire } from "node:module";
import http from "node:http";
import fs from "node:fs";
import path from "node:path";

const { chromium } = createRequire(import.meta.url)("playwright");
const [dir, out, w = "816", h = "1456", phone] = process.argv.slice(2);
const root = path.resolve(dir);
const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".jpg": "image/jpeg" };
// The policy a strict host might send: only this origin, nothing inline.
const CSP = "default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'none'";
const server = http.createServer((req, res) => {
  const file = path.join(root, decodeURIComponent(new URL(req.url, "http://x").pathname.replace(/\/$/, "/index.html")));
  if (!file.startsWith(root)) { res.writeHead(403); return res.end(); }
  fs.readFile(file, (err, buf) => {
    if (err) { res.writeHead(404); return res.end(); }
    res.writeHead(200, { "content-type": types[path.extname(file)] || "application/octet-stream", "content-security-policy": CSP });
    res.end(buf);
  });
}).listen(0);
const origin = `http://localhost:${server.address().port}`;
const browser = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
const page = await browser.newPage({ viewport: { width: +w, height: +h }, ...(phone ? { isMobile: true, hasTouch: true, deviceScaleFactor: 1 } : {}) });
const outside = [], errors = [];
let bytes = 0;
await page.route("**/*", (route) => {
  const u = route.request().url();
  if (u.startsWith(origin)) return route.continue();
  outside.push(u); return route.abort();
});
page.on("response", async (r) => { try { bytes += (await r.body()).length; } catch {} });
page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
page.on("pageerror", (e) => errors.push(e.message));
const t = Date.now();
await page.goto(`${origin}/index.html`);
await page.waitForFunction(() => window.__town && (window.__town.ready || window.__town.failed), null, { timeout: 600000 });
await page.waitForTimeout(500);
await page.screenshot({ path: out, type: "jpeg", quality: 90 });
const info = await page.evaluate(() => (window.__town.failed ? { failed: window.__town.failed } : window.__town.stats()));
// Use it: add a weapon rack from the tray, undo it, then try a search (blocked here, so the
// page must say searching needs the online version, and keep working).
const checks = {};
if (!info.failed) {
  const n0 = (await page.evaluate(() => window.__town.pieces())).length;
  await page.click("#traybtn"); await page.click('[data-add="weaponRack"]'); await page.waitForTimeout(400);
  checks.trayAdds = (await page.evaluate(() => window.__town.pieces())).length === n0 + 1;
  await page.waitForTimeout(400); await page.click("#undo"); await page.waitForTimeout(600);
  checks.undo = (await page.evaluate(() => window.__town.pieces())).length === n0;
  await page.click("#placebtn"); await page.fill("#placeq", "Bath, England"); await page.press("#placeq", "Enter");
  await page.waitForFunction(() => /online version|Nothing found/.test(document.getElementById("placemsg").textContent), null, { timeout: 20000 }).catch(() => {});
  checks.searchOffline = await page.evaluate(() => document.getElementById("placemsg").textContent);
  checks.stillAlive = await page.evaluate(() => window.__town.draw());
  outside.splice(0, outside.length, ...outside.filter((u) => !u.startsWith("https://nominatim.openstreetmap.org/")));   // the search is meant to try
}
info.checks = checks;
console.log(JSON.stringify({ seconds: (Date.now() - t) / 1000, downloadedMB: +(bytes / 1048576).toFixed(2), outside, errors: errors.filter((e) => !/GL Driver|GPU stall|nominatim\.openstreetmap\.org/.test(e)), ...info }));
await browser.close();
server.close();
