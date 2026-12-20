// Check the old town's editing and game pieces in a real browser, with a mouse on a desktop-size
// window and with a finger on a phone-size one: choose, move, turn, resize, add from the tray,
// delete, reload (the changes must still be there), and pick up, carry and put down a piece.
//   node tools/town-edit-test.mjs <scene.json> [folder for pictures]
// ONLY=phone|desktop runs one of the two; UNTIL=grip stops after the grip checks (for debugging).
import { createRequire } from "node:module";
import http from "node:http";
import fs from "node:fs";
import path from "node:path";

const { chromium } = createRequire(import.meta.url)("playwright");
const [data, out = "edit-test"] = process.argv.slice(2);
const root = path.resolve(import.meta.dirname, "..");
const types = { ".html": "text/html", ".js": "text/javascript", ".json": "application/json", ".jpg": "image/jpeg", ".css": "text/css" };
const server = http.createServer((req, res) => {
  const url = new URL(req.url, "http://x");
  const file = url.pathname === "/data/scene.json" ? path.resolve(data) : path.join(root, url.pathname);
  if (!file.startsWith(root) && url.pathname !== "/data/scene.json") { res.writeHead(403); return res.end(); }
  fs.readFile(file, (err, buf) => { if (err) { res.writeHead(404); return res.end(); } res.writeHead(200, { "content-type": types[path.extname(file)] || "application/octet-stream" }); res.end(buf); });
}).listen(0);
const port = server.address().port;
fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
let failures = 0;
const check = (name, ok, detail = "") => { console.log(`${ok ? "ok  " : "FAIL"} ${name}${detail ? "  " + detail : ""}`); if (!ok) failures++; };

async function run(label, { width, height, touch }) {
  const ctx = await browser.newContext({ viewport: { width, height }, hasTouch: touch, isMobile: touch, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  page.on("pageerror", (e) => console.log("page error:", e.message));
  const url = `http://localhost:${port}/src/town.html?data=/data/scene.json${touch ? "&tier=phone" : ""}`;
  const ready = () => page.waitForFunction(() => window.__town && (window.__town.ready || window.__town.failed), null, { timeout: 600000 });
  await page.goto(url); await ready();
  await page.evaluate(() => localStorage.clear());
  await page.reload(); await ready();
  const T = (fn, arg) => page.evaluate(fn, arg);
  const cdp = touch ? await ctx.newCDPSession(page) : null;
  // One finger or the mouse: press, move in steps, let go.
  async function drag([x0, y0], [x1, y1], steps = 8) {
    if (!touch) {
      await page.mouse.move(x0, y0); await page.mouse.down();
      for (let i = 1; i <= steps; i++) await page.mouse.move(x0 + ((x1 - x0) * i) / steps, y0 + ((y1 - y0) * i) / steps);
      await page.mouse.up(); return;
    }
    await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: x0, y: y0 }] });
    for (let i = 1; i <= steps; i++) await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x: x0 + ((x1 - x0) * i) / steps, y: y0 + ((y1 - y0) * i) / steps }] });
    await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
  }
  async function tap(x, y) { if (touch) await page.touchscreen.tap(x, y); else await page.mouse.click(x, y); await page.waitForTimeout(60); }
  const shot = (name) => page.screenshot({ path: path.join(out, `${label}-${name}.jpg`), quality: 80 });

  // Choose a building: tap round the middle of the screen until one is chosen.
  await T(() => window.__town.edit(true));
  await T(() => window.__town.set({ dist: 110, pitch: 55 }));
  let chosen = null;
  for (const [fx, fy] of [[0.5, 0.5], [0.45, 0.55], [0.55, 0.45], [0.4, 0.4], [0.6, 0.6], [0.5, 0.35], [0.35, 0.6], [0.65, 0.4]]) {
    await tap(width * fx, height * fy);
    chosen = await T(() => window.__town.chosen());
    if (chosen && chosen.id && chosen.type !== "tree") break;
  }
  check(`${label}: tap chooses something`, !!chosen?.id, JSON.stringify(chosen));
  await shot("chosen");
  // Move it.
  const at = await T((id) => window.__town.screenOf(id), chosen.id);
  await drag(at, [at[0] + 70, at[1] + 40]);
  const moved = await T(() => window.__town.chosen());
  check(`${label}: drag moves it`, moved && Math.hypot(moved.x - chosen.x, moved.y - chosen.y) > 2, `${chosen.x.toFixed(1)},${chosen.y.toFixed(1)} -> ${moved?.x.toFixed(1)},${moved?.y.toFixed(1)}`);
  // Turn and resize it with the grip.
  const g = await T(() => window.__town.gripScreen()), c = await T((id) => window.__town.screenOf(id), chosen.id);
  const dx = g[0] - c[0], dy = g[1] - c[1], a = 0.6, k = 1.5;
  await drag(g, [c[0] + (dx * Math.cos(a) - dy * Math.sin(a)) * k, c[1] + (dx * Math.sin(a) + dy * Math.cos(a)) * k], 10);
  const turned = await T(() => window.__town.chosen());
  check(`${label}: grip turns it`, Math.abs(turned.rot - moved.rot) > 0.2, `rot ${moved.rot.toFixed(2)} -> ${turned.rot.toFixed(2)}`);
  check(`${label}: grip resizes it`, turned.s > 1.15, `size ${turned.s.toFixed(2)}`);
  await shot("turned");
  if (process.env.UNTIL === "grip") { console.log(`  grip at ${g.map((v) => v.toFixed(0))}, centre ${c.map((v) => v.toFixed(0))}`); await ctx.close(); return; }
  const keep = { id: chosen.id, x: turned.x, y: turned.y, rot: turned.rot, s: turned.s };
  // Add a weapon rack from the tray.
  const before = (await T(() => window.__town.pieces())).length;
  await tap(...(await page.locator("#traybtn").boundingBox().then((b) => [b.x + b.width / 2, b.y + b.height / 2])));
  await page.locator('[data-add="weaponRack"]').click();
  const after = (await T(() => window.__town.pieces())).length;
  check(`${label}: tray adds a weapon rack`, after === before + 1, `${before} -> ${after}`);
  // And a jail; its zone is reported.
  await page.locator("#traybtn").click(); await page.locator('[data-add="jail"]').click();
  const jails = await T(() => window.__town.jails());
  check(`${label}: jail zones reported`, jails.length >= 3 && jails.every((j) => j.polygon.length === 4 && j.radius > 2), `${jails.length} jails, r=${jails[0]?.radius.toFixed(2)}`);
  // Delete the jail just added.
  await page.locator('[data-act="delete"]').click();
  check(`${label}: delete removes it`, (await T(() => window.__town.jails())).length === jails.length - 1);
  await page.waitForTimeout(400);   // let the save land
  // Reload: the moved, turned, resized building and the rack are still there.
  await page.reload(); await ready();
  const ed = await T(() => window.__town.edits());
  const e = ed.objects[keep.id];
  check(`${label}: edits survive a reload`, !!e && Math.abs((e.rot || 0) - keep.rot) < 0.01 && Math.abs((e.s || 1) - keep.s) < 0.01, JSON.stringify(e));
  check(`${label}: added pieces survive a reload`, (await T(() => window.__town.pieces())).length === after);
  // Delete the building: choose it again by tapping it, then Delete.
  await T(() => window.__town.edit(true));
  const bs = await T((id) => window.__town.screenOf(id), keep.id);
  await tap(bs[0], bs[1]);
  const again = await T(() => window.__town.chosen());
  // (The click starts no navigation; with software drawing at a frame or two a second, waiting
  // for one only times out. The check below still requires the building to be gone.)
  if (again?.id === keep.id) { await page.locator('[data-act="delete"]').click({ noWaitAfter: true, timeout: 90000 }); await page.waitForFunction((id) => window.__town.edits().objects[id]?.del === true, keep.id, { timeout: 60000 }).catch(() => {}); }
  check(`${label}: delete removes a building`, again?.id === keep.id && (await T(() => window.__town.edits())).objects[keep.id]?.del === true, JSON.stringify(again));
  // Undo brings the building back, redo takes it away again; a world copied out and pasted back
  // in comes back the same.
  await page.waitForTimeout(400);
  await T(() => window.__town.undo());
  check(`${label}: undo restores it`, (await T(() => window.__town.edits())).objects[keep.id]?.del !== true);
  await T(() => window.__town.redo());
  check(`${label}: redo removes it again`, (await T(() => window.__town.edits())).objects[keep.id]?.del === true);
  const world = await T(() => window.__town.exportWorld());
  await T(() => window.__town.importWorld({ v: 1, edits: {} }));
  const cleared = (await T(() => window.__town.edits())).objects[keep.id]?.del !== true;
  await T((w) => window.__town.importWorld(w), world);
  check(`${label}: a world copied out and pasted back is the same`, cleared && (await T(() => window.__town.edits())).objects[keep.id]?.del === true && world.length < 200000, `${world.length} characters`);
  // Draw: a road by finger or mouse in draw mode, then a wall, a river and a lake; each joins
  // the world, the river gets bridges where roads cross, and undo takes the last one away.
  await T(() => window.__town.armDraw("road"));
  const n0 = ((await T(() => window.__town.edits())).drawn || []).length;
  await drag([width * 0.3, height * 0.55], [width * 0.7, height * 0.5], 12);
  await page.waitForFunction((n) => (window.__town.edits().drawn || []).length === n + 1, n0, { timeout: 60000 }).catch(() => {});
  check(`${label}: drawing makes a road`, ((await T(() => window.__town.edits())).drawn || []).length === n0 + 1);
  await T(() => window.__town.armDraw(null));
  const v0 = await T(() => window.__town.view);
  const nearV = (dx, dy) => [v0.target[0] + dx, v0.target[1] + dy];
  await T((p) => { window.__town.drawShape("wall", p.wall); window.__town.drawShape("river", p.river); window.__town.drawShape("lake", p.lake); }, { wall: [nearV(-40, 20), nearV(0, 30), nearV(40, 20)], river: [nearV(-200, -10), nearV(0, -20), nearV(200, -5)], lake: [nearV(60, 60), nearV(90, 55), nearV(95, 85), nearV(65, 90)] });
  await page.waitForFunction((n) => (window.__town.edits().drawn || []).length === n + 4, n0, { timeout: 60000 }).catch(() => {});
  await page.waitForTimeout(3000);
  const st = await T(() => window.__town.stats());
  check(`${label}: wall, river and lake drawn; bridges where roads cross`, ((await T(() => window.__town.edits())).drawn || []).length === n0 + 4 && (st.types.wall || 0) >= 1 && st.bridges >= 1, `walls ${st.types.wall}, bridges ${st.bridges}`);
  await page.waitForTimeout(800);
  await T(() => window.__town.undo());
  check(`${label}: undo takes the last drawing away`, ((await T(() => window.__town.edits())).drawn || []).length < n0 + 4);
  // Drawing feels instant: a stroke shows at once (a stand-in) and is built when drawing stops.
  const nd = ((await T(() => window.__town.edits())).drawn || []).length;
  await T((p) => window.__town.drawShape("road", p, true), [nearV(-30, -40), nearV(0, -45), nearV(30, -40)]);
  const gst = await T(() => window.__town.stats());
  check(`${label}: a drawn stroke shows at once`, gst.ghostMs < 150 && ((await T(() => window.__town.edits())).drawn || []).length === nd + 1, `${gst.ghostMs} ms`);
  await T(() => window.__town.armDraw(null));
  // The hotbar and eyedropper: pick tapped thing's kind, then tap the ground to place it, again.
  await T(() => { window.__town.edit(true); window.__town.set({ dist: 70, pitch: 55 }); });
  await T(() => window.__town.arm("pick"));
  const bTarget = await T(() => { const v = window.__town.view.target, l = window.__town.things("townhouse").concat(window.__town.things("cottage")); l.sort((a, b) => Math.hypot(a.x - v[0], a.y - v[1]) - Math.hypot(b.x - v[0], b.y - v[1])); window.__town.set({ x: l[0].x, y: l[0].y }); return window.__town.screenOf(l[0].id); });
  if (bTarget) await tap(bTarget[0], bTarget[1]);
  const picked = await T(() => window.__town.armed());
  check(`${label}: eyedropper arms the kind tapped`, !!picked && picked !== "pick", String(picked));
  await T(() => window.__town.arm("barrel"));
  const a0 = (await T(() => window.__town.edits())).added.length;
  let placed = 0;
  for (const [fx, fy] of [[0.3, 0.6], [0.7, 0.6], [0.5, 0.7], [0.35, 0.4], [0.65, 0.4], [0.5, 0.3], [0.25, 0.5], [0.75, 0.5]]) {
    await tap(width * fx, height * fy);
    placed = (await T(() => window.__town.edits())).added.length - a0;
    if (placed >= 2) break;
  }
  check(`${label}: armed piece placed again and again by tapping`, placed >= 2 && (await T(() => window.__town.armed())) === "barrel", `${placed} placed`);
  const hb = await T(() => window.__town.hotbar());
  check(`${label}: hotbar keeps what was picked`, hb.includes(picked), JSON.stringify(hb));
  const bad = await T((id) => { const c = window.__town.things("church")[0] || window.__town.things("townhouse")[0]; return c ? window.__town.canPlace("cottage", c.x, c.y).ok : true; });
  check(`${label}: nothing can be placed on a building`, bad === false);
  await T(() => window.__town.arm(null));
  // Brushes paint trees and fields; a bridge goes only across water.
  const a1 = (await T(() => window.__town.edits())).added.length;
  const nTrees = await T((p) => window.__town.brush("wood", p), [nearV(-60, 60), nearV(-30, 70), nearV(0, 65), nearV(30, 70)]);
  check(`${label}: wood brush paints trees`, nTrees > 0 && (await T(() => window.__town.edits())).added.length === a1 + nTrees, `${nTrees} trees`);
  const dry = await T((p) => window.__town.bridge(p[0], p[1]), [nearV(-5, 0), nearV(5, 0)]);
  check(`${label}: no bridge over dry land`, dry === false);
  // Townsfolk: out by day, mostly in by night.
  await T(() => window.__town.setTime("day", true));
  const day = (await T(() => window.__town.folk())).length;
  await T(() => window.__town.setTime("night", true));
  const night = (await T(() => window.__town.folk())).length;
  await T(() => window.__town.setTime("golden", true));
  check(`${label}: townsfolk out by day, in by night`, day > 20 && night < day / 4, `day ${day}, night ${night}`);
  // Pick up a piece: press it (it comes up to look at), drag it (carried), let go (put down).
  await T(() => window.__town.edit(false));
  const piece = (await T(() => window.__town.pieces())).find((p) => p.kind === "sword") || (await T(() => window.__town.pieces()))[0];
  await T((p) => window.__town.set({ x: p.x, y: p.y, dist: 26, pitch: 50 }), piece);
  const ps = await T((id) => window.__town.screenOf(id), piece.id);
  await tap(ps[0], ps[1]);
  await page.waitForTimeout(500); await T(() => window.__town.draw());
  const h1 = await T(() => window.__town.held());
  check(`${label}: press lifts the piece up to look at`, h1?.mode === "inspect", JSON.stringify(h1));
  await shot("inspect");
  await drag([width * 0.5, height * 0.5], [width * 0.3, height * 0.7], 10);
  const p2 = (await T(() => window.__town.pieces())).find((p) => p.id === piece.id);
  check(`${label}: drag carries it and lets it down elsewhere`, !(await T(() => window.__town.held())) && Math.hypot(p2.x - piece.x, p2.y - piece.y) > 1, `${piece.x.toFixed(1)},${piece.y.toFixed(1)} -> ${p2.x.toFixed(1)},${p2.y.toFixed(1)}`);
  // Time and weather.
  await T(() => window.__town.setWeather("rain", true)); await T(() => window.__town.setTime("night", true));
  check(`${label}: time and weather set`, JSON.stringify(await T(() => window.__town.sky())) === JSON.stringify({ time: "night", weather: "rain" }));
  await T(() => window.__town.draw()); await shot("night-rain");
  await page.waitForTimeout(300);
  await page.reload(); await ready();
  check(`${label}: time and weather kept`, (await T(() => window.__town.sky())).weather === "rain");
  await ctx.close();
}

if (process.env.ONLY !== "phone") await run("desktop", { width: 1280, height: 800, touch: false });
if (process.env.ONLY !== "desktop") await run("phone", { width: 393, height: 852, touch: true });
await browser.close();
server.close();
console.log(failures ? `${failures} failed` : "all passed");
process.exit(failures ? 1 : 0);
