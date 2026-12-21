// Check your home's inside (interior-ui.js, interior.js) in a real browser: the Home button outside,
// the walk up to the door, both floors in the dollhouse view, walking in the hall to the hearth, a
// bedroom, the drawer of things, placing one (the green or red ghost), moving, turning and adding,
// a reload (the changes must come back), and night by the hearth and candles. Prints the numbers
// (rooms reachable, overlaps, draw calls, triangles) and writes the pictures.
//   node tools/corner-home-test.mjs <scene.json | packed folder> [folder for pictures] [prefix]
// A packed folder is one made by tools/corner-page.mjs. DESKTOP=0 skips the desktop frame.
import { createRequire } from "node:module";
import http from "node:http";
import fs from "node:fs";
import path from "node:path";

const { chromium } = createRequire(import.meta.url)("playwright");
const [data, out = "corner-home-test", prefix = "oldtown"] = process.argv.slice(2);
if (!data) { console.log("node tools/corner-home-test.mjs <scene.json | packed folder> [folder] [prefix]"); process.exit(1); }
const root = path.resolve(import.meta.dirname, "..");
const packed = fs.statSync(data).isDirectory();
const types = { ".html": "text/html", ".js": "text/javascript", ".json": "application/json", ".jpg": "image/jpeg", ".css": "text/css", ".webp": "image/webp", ".glb": "model/gltf-binary", ".hdr": "application/octet-stream", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".png": "image/png" };
const base = packed ? path.resolve(data) : root;
const server = http.createServer((req, res) => {
  const url = new URL(req.url, "http://x");
  let file = !packed && url.pathname === "/data/scene.json" ? path.resolve(data) : path.join(base, decodeURIComponent(url.pathname));
  if (packed && url.pathname === "/") file = path.join(base, "index.html");
  if (!file.startsWith(base) && !(url.pathname === "/data/scene.json" && !packed)) { res.writeHead(403); return res.end(); }
  fs.readFile(file, (err, buf) => { if (err) { res.writeHead(404); return res.end(); } res.writeHead(200, { "content-type": types[path.extname(file)] || "application/octet-stream" }); res.end(buf); });
}).listen(0);
const port = server.address().port;
fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
let failures = 0;
const check = (name, ok, detail = "") => { console.log(`${ok ? "ok  " : "FAIL"} ${name}${detail ? "  " + detail : ""}`); if (!ok) failures++; };
const pageUrl = (w, h, touch) => packed ? `http://localhost:${port}/index.html?corner&shot=1&w=${w}&h=${h}&live=0${touch ? "&tier=phone" : ""}` : `http://localhost:${port}/src/town.html?data=/data/scene.json&corner&shot=1&w=${w}&h=${h}&live=0${touch ? "&tier=phone" : ""}`;

async function open(width, height, touch) {
  const ctx = await browser.newContext({ viewport: { width, height }, hasTouch: touch, isMobile: touch, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  page.on("pageerror", (e) => { failures++; console.log("page error:", e.message); });
  page.on("console", (m) => { if (m.type() === "error" && !/GL Driver|GPU stall|willReadFrequently/.test(m.text())) console.log("console:", m.text().slice(0, 300)); });
  const ready = () => page.waitForFunction(() => window.__corner && window.__corner.ready || window.__town && window.__town.failed, null, { timeout: 900000, polling: 1000 });
  await page.goto(pageUrl(width, height, touch)); await ready();
  return { ctx, page, ready, T: (fn, arg) => page.evaluate(fn, arg) };
}
const t0 = Date.now();
const { ctx, page, ready, T } = await open(393, 852, true);
await T(() => { for (const k of Object.keys(localStorage)) if (k.startsWith("corner-home:")) localStorage.removeItem(k); });
const pic = (name) => page.screenshot({ path: path.join(out, `${prefix}-${name}.jpg`), quality: 84 });
const inner = () => T(() => window.__corner.inside.render());
async function tap(sel) { const b = await page.$(sel); const r = await b.boundingBox(); await page.touchscreen.tap(r.x + r.width / 2, r.y + r.height / 2); await page.waitForTimeout(80); }

// ---- outside ----
const H = await T(() => window.__corner.home());
check("a home is chosen and has two floors", !!H && H.storeys >= 2, H && `${H.footprint.width} x ${H.footprint.depth} m, ${H.openings} openings, chimney ${H.chimney}`);
// HOME_RECORD=<file>: keep the home's record (walls, openings, roof) for the unit tests; for the sample only
if (process.env.HOME_RECORD) fs.writeFileSync(process.env.HOME_RECORD, JSON.stringify(await T(() => window.__corner.inside.record()), (k, v) => (typeof v === "number" ? +v.toFixed(4) : v)) + "\n");
check("the Home button shows outside", await T(() => { const b = document.querySelector(".hm-btn"); return !!b && !b.hidden && getComputedStyle(b).display !== "none"; }));
await T(() => window.__corner.draw()); await pic("01-outside");
await T(() => window.__corner.inside.transition(0.75, 0.45)); await pic("02-transition");
await T(() => window.__corner.inside.clearTransition());

// ---- in, by the button ----
const tIn = Date.now();
await tap(".hm-btn");
await page.waitForFunction(() => document.body.classList.contains("hm-in"), null, { timeout: 300000, polling: 500 });
console.log(`going in (build of the inside, first time) ${((Date.now() - tIn) / 1000).toFixed(1)} s (software renderer)`);
check("the outside buttons are hidden inside", await T(() => [".ed-btn", ".mk-find", ".cs-tab"].every((s) => { const e = document.querySelector(s); return !e || getComputedStyle(e).display === "none"; })));
let info = await T(() => window.__corner.interior());
console.log("rooms:", info.floors.map((F, f) => `${f ? "upper" : "ground"}: ` + F.rooms.map((r) => `${r.name} ${r.area} m2 (${r.pieces})`).join(", ")).join(" | "));
console.log("stair:", JSON.stringify(info.stair), "heights:", JSON.stringify(info.heights));
check("every room reachable", Object.values(info.reach.rooms).every(Boolean), JSON.stringify(info.reach.rooms));
check("no furniture through walls or other furniture", info.problems.length === 0, JSON.stringify(info.problems.slice(0, 4)));
await inner(); info = await T(() => window.__corner.interior());
console.log("draw, ground floor:", JSON.stringify(info.draw));
check("at most about 100 draw calls inside", info.draw.calls <= 110, `${info.draw.calls} calls, ${info.draw.triangles} triangles`);
await pic("03-ground");
await tap(".hm-floors button:nth-child(2)");
const up = await inner(); console.log("draw, upper floor:", JSON.stringify(up));
check("the floor switcher shows the upper floor", (await T(() => window.__corner.interior().floor)) === 1);
await pic("04-upper");

// ---- a bedroom, close ----
await T(() => { const I = window.__corner.inside.api(), r = I.plan.floors[1].rooms.find((q) => q.kind === "bed").r; Object.assign(I.want, { x: (r[0] + r[1]) / 2, y: (r[2] + r[3]) / 2, dist: 9.5, pitch: 50 }); Object.assign(I.now, I.want); });
await inner(); await pic("06-bedroom");

// ---- walking in the hall, toward the hearth ----
const walk = await T(() => {
  const I = window.__corner.inside.api(), P = I.plan, hall = P.floors[0].rooms.find((q) => q.kind === "hall").r, h = P.hearth;
  const [bx0, bx1, by0, by1] = h.breast, hx = (bx0 + bx1) / 2, hy = (by0 + by1) / 2;
  I.setMode("walk");
  // stand in the hall, back from the hearth, facing it
  const cx = (hall[0] + hall[1]) / 2, cy = (hall[2] + hall[3]) / 2, dx = hx - cx, dy = hy - cy, L = Math.hypot(dx, dy) || 1;
  const k = Math.max(0.2, Math.min(0.9, (L - 1.8) / L));
  I.walkTo("hall", Math.atan2(dx, dy) * 180 / Math.PI, cx + dx * (1 - k) * 0, cy);
  I.walker.x = hx - dx / L * 3.4; I.walker.y = hy - dy / L * 3.4; I.walker.look = -12; I.walkStep(0.001, 0, 0);
  window.__corner.inside.update();
  return { mode: I.mode(), at: [I.walker.x, I.walker.y].map((v) => +(v - (hall[0] + hall[1]) / 2).toFixed(2)) };
});
check("walk view", walk.mode === "walk");
await inner(); await pic("05-walk-hearth");
// walking forward into the hearth must stop at it
const blocked = await T(() => { const I = window.__corner.inside.api(); for (let i = 0; i < 240; i++) I.walkStep(1 / 60, 1, 0); const [bx0, bx1, by0, by1] = I.plan.hearth.breast; const inside = I.walker.x > bx0 + 0.05 && I.walker.x < bx1 - 0.05 && I.walker.y > by0 + 0.05 && I.walker.y < by1 - 0.05; return !inside; });
check("walking into the hearth is stopped by it", blocked);
// walk up the stair
const climbed = await T(() => { const I = window.__corner.inside.api(), st = I.plan.stair; const fx = (st.foot[0] + st.foot[1]) / 2, fy = (st.foot[2] + st.foot[3]) / 2; const hd = st.along ? (st.dir > 0 ? 0 : 180) : (st.dir > 0 ? 90 : -90); I.walkTo(st.room, hd, fx, fy); for (let i = 0; i < 600 && I.walker.f === 0; i++) I.walkStep(1 / 60, 1, 0); return { f: I.walker.f, z: +I.walker.z.toFixed(2) }; });
check("the stair can be climbed", climbed.f === 1, JSON.stringify(climbed));
await tap(".hm-walk");   // back to the dollhouse
await tap(".hm-floors button:nth-child(1)");

// ---- the drawer, placing, moving, turning, adding ----
await tap(".hm-deco");
await page.waitForTimeout(400);
check("the drawer opens with its groups", await T(() => document.querySelectorAll(".hm-cats button").length >= 6 && !document.querySelector(".hm-tray").classList.contains("hide")));
await inner(); await pic("07-catalogue");
const nBefore = (await T(() => window.__corner.interior())).pieces;
await tap(".hm-tile[data-k]");   // tap the first tile: it is set down near the middle
check("a tap on a tile adds the thing", (await T(() => window.__corner.interior())).pieces === nBefore + 1);
// the ghost: drag a chest from the drawer over the hall, then over the hearth (red)
const ghost = await T(() => {
  window.__corner.inside.api().select(null);
  const I = window.__corner.inside.api(), P = I.plan, r = P.floors[0].rooms.find((q) => q.kind === "hall").r;
  const cx = (r[0] + r[1]) / 2, cy = (r[2] + r[3]) / 2, r0 = I.dragTo("start", cx, cy, "chest").it.rot;
  const spot = I.freeSpot("chest", cx, cy, 0, r0);
  const ok = I.dragTo("move", spot.x, spot.y);
  const [bx0, bx1, by0, by1] = P.hearth.breast;
  const bad = I.dragTo("move", (bx0 + bx1) / 2, (by0 + by1) / 2);
  return { ok: ok.ok, bad: bad.ok, at: ok.it };
});
check("the ghost is green where the thing fits and red over the hearth", ghost.ok && !ghost.bad);
await T((g) => window.__corner.inside.api().dragTo("move", g.x, g.y), ghost.at);
await inner(); await pic("08-ghost");
await T(() => window.__corner.inside.api().dragTo("end"));
// move a table, turn a chair, add a lantern and a rug
const changed = await T(() => {
  const I = window.__corner.inside.api(), its = I.items(), out = {};
  const tb = its.find((q) => q.kind === "table" && q.f === 0) || its.find((q) => q.f === 0 && q.kind === "bench");
  if (tb) { I.select(tb.id); I.dragTo("start"); let r = null; for (let k = 0; k < 60; k++) { const a = k * 2.4, d = 0.25 + k * 0.02; r = I.dragTo("move", tb.x + Math.cos(a) * d, tb.y + Math.sin(a) * d); if (r.ok) break; } out.moved = I.dragTo("end").ok; }
  let ch = null; out.turned = false;
  for (const q of its.filter((q) => q.f === 0 && ["chair", "stool", "chest", "bench", "barrel", "crate"].includes(q.kind))) { I.select(q.id); if (I.rotateSel(Math.PI / 12) || I.rotateSel(-Math.PI / 12)) { ch = q; out.turned = true; break; } }
  out.lantern = !!I.addPiece("lantern"); out.rug = !!I.addPiece("rug");
  const sel = I.selected(); I.select(ch ? ch.id : sel); out.painted = I.paintSel("wood");
  I.select(null);
  return out;
});
check("moved, turned, recoloured, added", changed.moved && changed.turned && changed.lantern && changed.rug && !!changed.painted, JSON.stringify(changed));
info = await T(() => window.__corner.interior());
check("still nothing overlapping, every room reachable", info.problems.length === 0 && Object.values(info.reach.rooms).every(Boolean), JSON.stringify(info.problems.slice(0, 3)) + " " + JSON.stringify(info.reach.rooms));
await tap(".hm-deco"); await page.waitForTimeout(300);
await inner(); await pic("09-edited");
const before = await T(() => ({ edits: window.__corner.interiorEdits(), items: window.__corner.inside.api().items().map((q) => [q.id, q.kind, q.x, q.y, q.rot, q.fin ?? null]) }));
console.log("edits:", before.edits.length, "ops");
// undo then redo leaves it as it was
const ur = await T(() => { const I = window.__corner.inside.api(), n = I.edits().length; I.undo(); const m = I.edits().length; I.redo(); return [n, m, I.edits().length]; });
check("undo and redo", ur[1] < ur[0] && ur[2] === ur[0], JSON.stringify(ur));

// ---- reload: the changes come back ----
await page.reload(); await ready();
await T(() => window.__corner.enterHome(true));
const after = await T(() => ({ edits: window.__corner.interiorEdits(), items: window.__corner.inside.api().items().map((q) => [q.id, q.kind, q.x, q.y, q.rot, q.fin ?? null]) }));
check("after a reload the changes are kept", JSON.stringify(after.items) === JSON.stringify(before.items) && after.edits.length === before.edits.length, `${after.edits.length} ops`);
await inner(); await pic("10-reloaded");

// ---- night ----
await T(() => { window.__corner.sun(-12); window.__corner.inside.api().setSky(); });
const nl = await T(() => window.__corner.inside.api().lights());
check("night: the hearth and candles are lit", nl.night > 0.6 && nl.hearth > 0.5 && nl.lamps.some((v) => v > 0.2), JSON.stringify(nl));
await inner(); await pic("11-night");
await T(() => { const I = window.__corner.inside.api(); I.setMode("walk"); const st = I.plan.hearth; const [bx0, bx1, by0, by1] = st.breast, hall = I.plan.floors[0].rooms.find((q) => q.kind === "hall").r; const hx = (bx0 + bx1) / 2, hy = (by0 + by1) / 2, cx = (hall[0] + hall[1]) / 2, cy = (hall[2] + hall[3]) / 2, dx = hx - cx, dy = hy - cy, L = Math.hypot(dx, dy) || 1; I.walkTo("hall", Math.atan2(dx, dy) * 180 / Math.PI); I.walker.x = hx - dx / L * 3.4; I.walker.y = hy - dy / L * 3.4; I.walker.look = -12; I.walkStep(0.001, 0, 0); window.__corner.inside.update(); });
await inner(); await pic("12-night-walk");
const walkStats = await inner(); console.log("draw, walk at night:", JSON.stringify(walkStats));

// ---- out again ----
await tap(".hm-btn");
await page.waitForFunction(() => !document.body.classList.contains("hm-in"), null, { timeout: 60000 });
check("back outside by the same button", !(await T(() => window.__corner.interior().inside)));
await ctx.close();

// ---- one desktop frame ----
if (process.env.DESKTOP !== "0") {
  const D = await open(1280, 800, false);
  await D.T(() => window.__corner.enterHome(true));
  await D.T(() => window.__corner.inside.render());
  await D.page.screenshot({ path: path.join(out, `${prefix}-13-desktop.jpg`), quality: 84 });
  console.log("draw, desktop:", JSON.stringify(await D.T(() => window.__corner.interior().draw)));
  await D.ctx.close();
}
await browser.close(); server.close();
console.log(`${failures ? failures + " FAILED" : "all ok"} in ${((Date.now() - t0) / 1000).toFixed(0)} s`);
process.exit(failures ? 1 : 0);
