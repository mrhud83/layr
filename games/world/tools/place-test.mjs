// Spawn the town for real places, the way a visitor does: type a name in "Go to a place", wait
// for the world, check it drew, save a picture. Needs the network (opt-in, not part of npm test).
//   NODE_USE_ENV_PROXY=1 node tools/place-test.mjs <out folder> ["Place one" "Place two" ...]
// The page's own requests (search, map tiles, heights) are passed through this process, so they
// follow the machine's proxy settings.
import { createRequire } from "node:module";
import http from "node:http";
import fs from "node:fs";
import path from "node:path";

const { chromium } = createRequire(import.meta.url)("playwright");
const [out = "place-shots", ...asked] = process.argv.slice(2);
const PLACES = asked.length ? asked : [
  "Greenwich Village, New York",        // dense city grid
  "Levittown, New York",                // suburb
  "Castle Combe, England",              // rural village
  "Positano, Italy",                    // hilly town on a coast
  "Annapolis, Maryland",                // waterfront
  "Rothenburg ob der Tauber, Germany",  // outside the US, old walled town
  "Kyoto Gion, Japan",
];
const root = path.resolve(import.meta.dirname, "..");
const types = { ".html": "text/html", ".js": "text/javascript", ".json": "application/json", ".jpg": "image/jpeg", ".css": "text/css" };
const server = http.createServer((req, res) => {
  const file = path.join(root, new URL(req.url, "http://x").pathname);
  if (!file.startsWith(root)) { res.writeHead(403); return res.end(); }
  fs.readFile(file, (err, buf) => { if (err) { res.writeHead(404); return res.end(); } res.writeHead(200, { "content-type": types[path.extname(file)] || "application/octet-stream" }); res.end(buf); });
}).listen(0);
const base = `http://localhost:${server.address().port}`;
fs.mkdirSync(out, { recursive: true });

const browser = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
const results = [];
for (const name of PLACES) {
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  await page.route(/^https:\/\//, async (route) => {
    const r = route.request();
    try {
      const res = await fetch(r.url(), { headers: { Origin: base, "User-Agent": "layr-world-place-test" } });
      const body = Buffer.from(await res.arrayBuffer());
      const headers = Object.fromEntries([...res.headers].filter(([k]) => !["content-encoding", "content-length", "transfer-encoding"].includes(k)));
      await route.fulfill({ status: res.status, headers, body });
    } catch { await route.abort(); }
  });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  const t = Date.now();
  await page.goto(`${base}/src/town.html?shot=1&w=1280&h=800`);
  await page.waitForSelector("#placeq", { state: "visible", timeout: 60000 });
  await page.fill("#placeq", name);
  await page.press("#placeq", "Enter");
  let ok = true;
  try {
    await page.waitForURL(/place=/, { timeout: 30000 });
    await page.waitForFunction("window.__town && (window.__town.ready || window.__town.failed)", null, { timeout: 300000 });
  } catch (e) { ok = false; errors.push(String(e.message).split("\n")[0]); }
  const info = ok ? await page.evaluate(() => window.__town.failed ? { failed: window.__town.failed } : { ...window.__town.stats(), buildMs: window.__town.buildMs, note: document.getElementById("note").textContent }) : {};
  if (ok && !info.failed) {
    await page.evaluate(() => window.__town.draw());
    const url = await page.evaluate(() => document.querySelector("canvas").toDataURL("image/jpeg", 0.85));
    fs.writeFileSync(path.join(out, `${name.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}.jpg`), Buffer.from(url.split(",")[1], "base64"));
  }
  const pass = ok && !info.failed && info.calls > 0 && !errors.length;
  results.push({ name, pass, s: ((Date.now() - t) / 1000).toFixed(1), buildings: info.buildings, castles: info.castles || 0, big: info.big || 0, trees: info.trees, calls: info.calls, tris: info.triangles, buildMs: info.buildMs, note: info.note, errors });
  console.log(JSON.stringify(results.at(-1)));
  await page.close();
}
await browser.close();
server.close();
const failed = results.filter((r) => !r.pass);
console.log(failed.length ? `FAILED: ${failed.map((r) => r.name).join(", ")}` : `all ${results.length} places built`);
process.exit(failed.length ? 1 : 0);
