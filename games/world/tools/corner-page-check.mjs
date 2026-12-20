// Open a packed corner folder (tools/corner-page.mjs) from a plain static server under a strict
// content policy with every other address blocked, photograph it, open the sheet and use it.
// Reports anything fetched from elsewhere, policy violations and page errors.
//   node tools/corner-page-check.mjs <folder> <out.jpg> [width] [height]
import { createRequire } from "node:module";
import http from "node:http";
import fs from "node:fs";
import path from "node:path";

const { chromium } = createRequire(import.meta.url)("playwright");
const [dir, out, w = "393", h = "852"] = process.argv.slice(2);
const root = path.resolve(dir);
const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".jpg": "image/jpeg", ".webp": "image/webp", ".glb": "model/gltf-binary", ".json": "application/json", ".hdr": "application/octet-stream" };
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
const page = await browser.newPage({ viewport: { width: +w, height: +h }, isMobile: true, hasTouch: true, deviceScaleFactor: 1 });
const outside = [], errors = [], missing = [];
let bytes = 0;
await page.route("**/*", (route) => { const u = route.request().url(); if (u.startsWith(origin)) return route.continue(); outside.push(u); return route.abort(); });
page.on("response", async (r) => { if (r.status() >= 400) missing.push(r.url()); try { bytes += (await r.body()).length; } catch {} });
page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
page.on("pageerror", (e) => errors.push(e.message));
await page.addInitScript(() => { window.__csp = []; addEventListener("securitypolicyviolation", (e) => window.__csp.push(`${e.violatedDirective} ${e.blockedURI}`)); });
const t = Date.now();
await page.goto(`${origin}/index.html`);
await page.waitForFunction(() => window.__corner && window.__corner.ready || window.__town && window.__town.failed, null, { timeout: 600000 });
const seconds = (Date.now() - t) / 1000;
await page.waitForTimeout(800);
await page.screenshot({ path: out, type: "jpeg", quality: 90 });
const checks = {};
// what a visitor can see to press before opening anything: should be the one tab
checks.controls = await page.evaluate(() => [...document.querySelectorAll("button, input, a")].filter((b) => { const r = b.getBoundingClientRect(); return r.width && r.top < innerHeight && r.bottom > 0 && getComputedStyle(b).visibility !== "hidden"; }).map((b) => b.textContent || b.type));
// (clicked from inside the page: a Playwright pointer click on these buttons timed out)
await page.$eval(".cs-tab", (b) => b.click()); await page.waitForTimeout(600);
checks.sheetOpens = await page.evaluate(() => document.querySelector(".cs-sheet").classList.contains("on"));
await page.screenshot({ path: out.replace(/\.jpg$/, "-sheet.jpg"), type: "jpeg", quality: 90 });
await page.evaluate(() => { const r = document.querySelector(".cs-range"); r.value = 10; r.dispatchEvent(new Event("input")); });
checks.placeField = await page.evaluate(() => { const f = document.querySelector(".cs-sheet .yt-field"); return f ? { input: !!f.querySelector("input[type=search]"), text: f.innerText.replace(/\s+/g, " ").trim() } : null; });
await page.$eval(".cs-close", (b) => b.click()); await page.waitForTimeout(400);
checks.sheetCloses = await page.evaluate(() => !document.querySelector(".cs-sheet").classList.contains("on"));
checks.stillDraws = await page.evaluate(() => window.__corner.draw());
const stats = await page.evaluate(() => window.__corner.stats());
const csp = await page.evaluate(() => window.__csp);
console.log(JSON.stringify({ seconds, downloadedMB: +(bytes / 1048576).toFixed(2), outside, missing, csp, errors: errors.filter((e) => !/GL Driver|GPU stall/.test(e)), checks, stats }));
await browser.close(); server.close();
