// Run the world exactly as the app carries it (ios/LayrGames/World), drive it with a made-up
// game, and photograph it at the size of a phone.
//   NODE_USE_ENV_PROXY=1 node tools/app-shots.mjs <lng> <lat> <folder for the pictures> [heading]
// SHOTS=realm:0,waste:1,... picks style and view (0 close, 1 further back, 2 the whole field).
import { createRequire } from "node:module";
import http from "node:http";
import fs from "node:fs";
import path from "node:path";

const { chromium } = createRequire(import.meta.url)("playwright");
const [lng, lat, out = "shots", heading = "20"] = process.argv.slice(2);
const root = path.resolve(import.meta.dirname, "../../ios/LayrGames/World");
const server = http.createServer((req, res) => {
  const file = path.join(root, path.basename(new URL(req.url, "http://x").pathname));
  fs.readFile(file, (err, buf) => { res.writeHead(err ? 404 : 200, { "content-type": file.endsWith(".js") ? "text/javascript" : file.endsWith(".jpg") ? "image/jpeg" : "text/html" }); res.end(err ? "" : buf); });
}).listen(0);
fs.mkdirSync(out, { recursive: true });

// A Capture the Flag field, 160 m by 100 m, turned a little, as the rules would lay it out.
const turn = (x, y, a = 0.5) => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];
const box = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]].map(([x, y]) => turn(x, y));
const field = { radius: 95, boundary: box(-80, -50, 80, 50), lands: [box(-80, -50, 0, 50), box(0, -50, 80, 50)], colors: [0x4f8fe6, 0xd9503c], edge: 0xf0c66a };
const at = (x, y) => { const [a, b] = turn(x, y); return { x: a, y: b }; };
const game = (zoom) => ({
  me: { ...at(-38, -12), h: +heading, tint: 0x4f8fe6, show: true, faded: false }, zoom,
  pins: [
    { id: "base0", ...at(-62, 0), kind: "slot", art: "", tint: 0x4f8fe6, size: 34 }, { id: "base1", ...at(62, 0), kind: "slot", art: "", tint: 0xd9503c, size: 34 },
    { id: "flag1", ...at(55, 14), kind: "slot", art: "", tint: 0xd9503c, size: 44 }, { id: "thing1", ...at(-20, 22), kind: "slot", art: "", tint: 0xf0c66a, size: 32 },
    { id: "mate1", ...at(-48, 20), kind: "mate", art: "", tint: 0x4f8fe6, size: 30 }, { id: "ping0", ...at(-5, -30), kind: "ping", art: "", tint: 0xd9503c, size: 12 },
  ],
  rings: [{ id: "base0", ...at(-62, 0), r: 10, tint: 0x4f8fe6, fill: 0.22 }, { id: "base1", ...at(62, 0), r: 10, tint: 0xd9503c, fill: 0.22 }, { id: "reach", ...at(-38, -12), r: 6, tint: 0xe9e2d0, fill: 0.05 }],
  lines: [{ id: "fence1", pts: [turn(-30, -40), turn(-12, -28)], tint: 0xf0c66a, w: 4, tall: true }],
});

const browser = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
for (const [theme, zoom] of (process.env.SHOTS || "realm:0,waste:0").split(",").map((s) => s.split(":"))) {
  const page = await browser.newPage({ viewport: { width: 393, height: 852 }, deviceScaleFactor: 2 });
  page.on("console", (m) => { if (m.type() === "error") console.log("page:", m.text()); });
  page.on("pageerror", (e) => console.log("page error:", e.message));
  // The browser here cannot reach the map server itself; this program fetches for it.
  await page.route("https://tiles.openfreemap.org/**", async (route) => {
    const r = await fetch(route.request().url());
    await route.fulfill({ status: r.status, headers: { "access-control-allow-origin": "*", "content-type": r.headers.get("content-type") || "application/octet-stream" }, body: Buffer.from(await r.arrayBuffer()) });
  });
  await page.addInitScript(() => { window.__keep = true; });
  await page.goto(`http://localhost:${server.address().port}/world.html`);
  await page.evaluate(([cfg, state]) => { LayrWorld.start(cfg); LayrWorld.update(state); }, [{ theme, origin: { lat: +lat, lng: +lng }, field, tier: process.env.TIER || "high" }, game(+zoom)]);
  await page.waitForFunction("(window.__said || []).some((m) => m.t === 'ready' || m.t === 'failed')", null, { timeout: 280000 });
  const said = await page.evaluate(() => window.__said);
  console.log(theme, zoom, JSON.stringify(said.filter((m) => m.t !== "loaded")));
  await page.waitForFunction("LayrWorld.stats().frames >= 4", null, { timeout: 120000 });
  console.log("  drawing:", JSON.stringify(await page.evaluate(() => LayrWorld.stats())));
  const url = await page.evaluate(() => document.querySelector("canvas").toDataURL("image/jpeg", 0.92));
  fs.writeFileSync(path.join(out, `${theme}-${zoom}.jpg`), Buffer.from(url.split(",")[1], "base64"));
  await page.close();
}
await browser.close();
server.close();
