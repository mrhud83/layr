// Check building in the corner mode (?corner) in a real browser, on a phone-size window with a
// finger and on a desktop-size one with a mouse: open the build tray, add a piece from each
// category, choose a generated house by tapping it, drag it, turn and size it with the ring's
// handles (and a two-finger twist on the phone), copy it, tear down a generated house, draw a wall,
// a lane and a stream, undo and redo, reload (the territory must come back as left), reset.
//   node tools/corner-edit-test.mjs <scene.json> [folder for pictures]
// ONLY=phone|desktop runs one of the two. The software renderer is slow: pictures are few.
import { createRequire } from "node:module";
import http from "node:http";
import fs from "node:fs";
import path from "node:path";

const { chromium } = createRequire(import.meta.url)("playwright");
const [data, out = "corner-edit-test"] = process.argv.slice(2);
if (!data) { console.log("node tools/corner-edit-test.mjs <scene.json> [folder]"); process.exit(1); }
const root = path.resolve(import.meta.dirname, "..");
const types = { ".html": "text/html", ".js": "text/javascript", ".json": "application/json", ".jpg": "image/jpeg", ".css": "text/css", ".webp": "image/webp", ".glb": "model/gltf-binary", ".hdr": "application/octet-stream", ".svg": "image/svg+xml", ".woff2": "font/woff2" };
const server = http.createServer((req, res) => {
  const url = new URL(req.url, "http://x");
  const file = url.pathname === "/data/scene.json" ? path.resolve(data) : path.join(root, decodeURIComponent(url.pathname));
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
  const errors = [];
  page.on("pageerror", (e) => { errors.push(e.message); console.log("page error:", e.message); });
  page.on("console", (m) => { if (m.type() === "error" && !/GL Driver|GPU stall|willReadFrequently/.test(m.text())) { errors.push(m.text()); console.log("console:", m.text().slice(0, 300)); } });
  const url = `http://localhost:${port}/src/town.html?data=/data/scene.json&corner&shot=1&w=${width}&h=${height}&live=0${touch ? "&tier=phone" : ""}`;
  const ready = () => page.waitForFunction(() => window.__corner && window.__corner.ready || window.__town && window.__town.failed, null, { timeout: 600000 });
  await page.goto(url); await ready();
  await page.evaluate(() => localStorage.clear());
  await page.reload(); await ready();
  const T = (fn, arg) => page.evaluate(fn, arg);
  const cdp = touch ? await ctx.newCDPSession(page) : null;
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
  async function press(sel) { const b = await page.$(sel); await b.scrollIntoViewIfNeeded(); const r = await b.boundingBox(); await tap(r.x + r.width / 2, r.y + r.height / 2); }
  const shot = async (name) => { await T(() => window.__corner.draw()); await page.screenshot({ path: path.join(out, `${label}-${name}.jpg`), quality: 82 }); };
  const edits = () => T(() => window.__corner.edits());
  const t0 = Date.now();

  // ---- the tray ----
  check(`${label}: one build button`, await T(() => !!document.querySelector(".ed-btn") && !document.querySelector(".ed-btn").hidden));
  await press(".ed-btn"); await page.waitForTimeout(350);
  check(`${label}: build opens`, await T(() => window.__corner.edit.state().active && !document.querySelector(".ed-tray").hidden));
  // a piece from each category, dropped in the middle of the view, each one pops in chosen
  const placedKinds = [];
  for (let c = 0; c < 5; c++) {
    await press(`.ed-row .cat:nth-child(${c + 1})`);
    const kinds = await T(() => [...document.querySelectorAll(".ed-row .item")].map((b) => b.dataset.k));
    const k = kinds.find((x) => !["palisade", "stonewall", "lane", "stream"].includes(x));
    await press(`.ed-row .item[data-k="${k}"]`);
    placedKinds.push(k);
    await press(".ed-row .back");
  }
  let E = await edits();
  check(`${label}: placed one of each category`, E.length === 5 && E.every((e) => e.op === "add"), placedKinds.join(","));
  check(`${label}: the last one is chosen`, await T(() => window.__corner.edit.selected()) === E[4].id);

  // ---- a generated house: chosen by tapping it ----
  const house = await T(() => {
    const C = window.__corner, Ed = C.edit;
    // a house near the middle of the corner, looked at from above
    const ids = Ed.ids("u").filter((id) => +id.slice(1) < 9999).map((id) => ({ id, b: Ed.bounds(id) })).filter((o) => o.b.a > 2.5 && o.b.a < 6).sort((p, q) => Math.hypot(...p.b.c) - Math.hypot(...q.b.c));
    const h = ids[3]; C.set({ x: h.b.c[0], y: h.b.c[1], dist: 60, pitch: 72, heading: 0 });
    // whichever house the middle of the picture shows
    const id = Ed.pick(0.5, 0.5) || h.id;
    return { id, c: Ed.pose(id) ? [Ed.pose(id).x, Ed.pose(id).y] : h.b.c, unit: id.startsWith("u") };
  });
  check(`${label}: a house is under the middle`, house.unit, house.id);
  const at = await T((id) => { const r = document.querySelector("canvas").getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2, window.__corner.edit.pick(0.5, 0.5)]; }, house.id);
  await tap(at[0], at[1]);
  check(`${label}: tap chooses the house`, await T(() => window.__corner.edit.selected()) === house.id);
  await shot("chosen");
  // dragging the chosen house moves it; it is set down where it was let go
  await drag([at[0], at[1]], [at[0] + 70, at[1] + 40], 10);
  E = await edits();
  const mv = E[E.length - 1], p1 = await T((id) => window.__corner.edit.pose(id), house.id);
  check(`${label}: drag moves the house`, mv.op === "set" && mv.id === house.id && Math.hypot(p1.x - house.c[0], p1.y - house.c[1]) > 3, JSON.stringify(p1));
  // dragging elsewhere moves the map, not a piece
  const v0 = await T(() => window.__corner.view());
  await drag([width * 0.2, height * 0.25], [width * 0.35, height * 0.35], 6);
  const v1 = await T(() => window.__corner.view()), n1 = (await edits()).length;
  check(`${label}: drag on open ground pans`, Math.hypot(v1.want.x - v0.want.x, v1.want.y - v0.want.y) > 1 && n1 === E.length);
  await T((p) => window.__corner.set({ x: p.x, y: p.y }), p1);
  // the ring's handles turn and size it
  await T(() => window.__corner.edit.knobsNow());
  const kr = await T(() => { const k = document.querySelector(".ed-krot"); const r = k.getBoundingClientRect(); return k.hidden ? null : [r.x + r.width / 2, r.y + r.height / 2]; });
  check(`${label}: turn handle shows`, !!kr);
  if (kr) {
    const c = [width / 2, height / 2];
    const a0 = Math.atan2(kr[1] - c[1], kr[0] - c[0]), rr = Math.hypot(kr[0] - c[0], kr[1] - c[1]);
    const pts = [0.2, 0.4, 0.6, 0.8].map((d) => [c[0] + Math.cos(a0 + d) * rr, c[1] + Math.sin(a0 + d) * rr]);
    if (touch) {
      await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: kr[0], y: kr[1] }] });
      for (const [x, y] of pts) await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x, y }] });
      await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
    } else { await page.mouse.move(...kr); await page.mouse.down(); for (const p of pts) await page.mouse.move(...p); await page.mouse.up(); }
    const p2 = await T((id) => window.__corner.edit.pose(id), house.id);
    check(`${label}: turn handle turns`, Math.abs(p2.rot - p1.rot) > 0.4, `${p1.rot} -> ${p2.rot}`);
  }
  await T(() => window.__corner.edit.knobsNow());
  const ks = await T(() => { const k = document.querySelector(".ed-ksize"); const r = k.getBoundingClientRect(); return k.hidden ? null : [r.x + r.width / 2, r.y + r.height / 2]; });
  if (ks) {
    const c = [width / 2, height / 2], far = [c[0] + (ks[0] - c[0]) * 1.5, c[1] + (ks[1] - c[1]) * 1.5];
    await drag(ks, far, 6);
    const p3 = await T((id) => window.__corner.edit.pose(id), house.id);
    check(`${label}: size handle resizes`, p3.s > 1.2, `s ${p3.s}`);
  } else check(`${label}: size handle shows`, false);
  if (touch) {   // two fingers on the chosen piece twist it
    const pb = await T((id) => window.__corner.edit.pose(id), house.id);
    const c = await T((id) => { const C = window.__corner, b = C.edit.bounds(id); C.set({ x: b.c[0], y: b.c[1] }); return [innerWidth / 2, innerHeight / 2]; }, house.id);
    const r = 22, A = (a) => [{ x: c[0] + Math.cos(a) * r, y: c[1] + Math.sin(a) * r, id: 1 }, { x: c[0] - Math.cos(a) * r, y: c[1] - Math.sin(a) * r, id: 2 }];
    await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [A(0)[0]] });
    await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: A(0) });
    for (let k = 1; k <= 6; k++) await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: A(k * 0.12) });
    await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
    const pa = await T((id) => window.__corner.edit.pose(id), house.id);
    check(`${label}: two-finger twist turns it`, Math.abs(pa.rot - pb.rot) > 0.3, `${pb.rot} -> ${pa.rot}`);
  }
  // copy it
  const nBefore = (await edits()).length;
  await press(".ed-copy");
  E = await edits();
  check(`${label}: copy`, E.length === nBefore + 1 && E[E.length - 1].kind === "clone" && E[E.length - 1].src === house.id);
  await shot("moved-copied");

  // ---- tear down another generated house: worn ground where it stood ----
  const gone = await T((hid) => {
    const C = window.__corner, Ed = C.edit;
    const ids = Ed.ids("u").filter((id) => +id.slice(1) < 9999 && id !== hid).map((id) => ({ id, b: Ed.bounds(id) })).filter((o) => o.b.a > 2.5).sort((p, q) => Math.hypot(...p.b.c) - Math.hypot(...q.b.c));
    const h = ids[8]; C.set({ x: h.b.c[0], y: h.b.c[1], dist: 50, pitch: 60 }); Ed.select(h.id); return h.id;
  }, house.id);
  await shot("before-teardown");
  await press(".ed-del");
  check(`${label}: tear down`, await T((id) => !window.__corner.edit.has(id) && window.__corner.edits().slice(-1)[0].op === "del", gone));
  const bk = await T(() => window.__corner.edit.lastBake());
  check(`${label}: light re-traced after the edit`, !!bk && bk.tiles >= 1, JSON.stringify(bk));
  await shot("after-teardown");

  // ---- draw a palisade, a lane and a stream by dragging ----
  await T(() => window.__corner.set({ dist: 70, pitch: 70 }));
  for (const [ci, k] of [[2, "palisade"], [3, "lane"], [3, "stream"]]) {
    await press(`.ed-row .cat:nth-child(${ci})`);
    await press(`.ed-row .item[data-k="${k}"]`);
    check(`${label}: ${k} armed`, await T(() => window.__corner.edit.state().armed) === k);
    const n0 = (await edits()).length, y = height * (k === "palisade" ? 0.3 : k === "lane" ? 0.42 : 0.55);
    await drag([width * 0.15, y], [width * 0.85, y + 30], 12);
    E = await edits();
    const last = E[E.length - 1];
    check(`${label}: ${k} drawn`, E.length === n0 + 1 && last.kind === k && last.p.length >= 3, last.p ? `${last.p.length} points` : "");
    await press(`.ed-row .item[data-k="${k}"]`);   // put the tool down
    await press(".ed-row .back");
  }
  await shot("drawn");

  // ---- undo, redo ----
  const nU = (await edits()).length;
  await press(".ed-undo"); await press(".ed-undo");
  check(`${label}: undo twice`, (await edits()).length === nU - 2);
  await press(".ed-redo");
  check(`${label}: redo`, (await edits()).length === nU - 1);
  const keep = await edits();
  const movedPose = await T((id) => window.__corner.edit.pose(id), house.id);

  // ---- reload: as left ----
  await page.reload(); await ready();
  const back = await edits();
  check(`${label}: reload keeps the edits`, JSON.stringify(back) === JSON.stringify(keep), `${back.length} of ${keep.length}`);
  const pr = await T((id) => window.__corner.edit.pose(id), house.id);
  check(`${label}: reload keeps the moved house where it was put`, Math.hypot(pr.x - movedPose.x, pr.y - movedPose.y) < 0.01 && Math.abs(pr.s - movedPose.s) < 0.01);
  check(`${label}: reload keeps the torn-down house down`, await T((id) => !window.__corner.edit.has(id), gone));
  check(`${label}: territory stored as place + edit list only`, await T(() => { const k = Object.keys(localStorage).find((x) => x.startsWith("corner-edits:")); const v = JSON.parse(localStorage.getItem(k)); return Object.keys(v).join() === "v,edits" && v.edits.every((e) => ["add", "set", "del"].includes(e.op)) && localStorage.getItem(k).length < 20000; }));
  check(`${label}: edits() / applyEdits() round trip`, await T(() => { const C = window.__corner, L = C.edits(); C.applyEdits([]); const z = C.edits().length; C.applyEdits(L); return z === 0 && C.edits().length === L.length; }));
  await shot("reloaded");

  // ---- reset ----
  await press(".ed-btn"); await page.waitForTimeout(350);
  await press(".ed-reset"); await press(".ed-reset");
  check(`${label}: reset clears the territory`, (await edits()).length === 0 && await T((id) => window.__corner.edit.has(id), gone));
  await page.reload(); await ready();
  check(`${label}: reset survives a reload`, (await edits()).length === 0);
  check(`${label}: no page errors`, errors.length === 0, errors.slice(0, 3).join(" | "));
  console.log(`${label}: ${((Date.now() - t0) / 1000).toFixed(0)} s`);
  await ctx.close();
}

const only = process.env.ONLY;
if (!only || only === "phone") await run("phone", { width: 393, height: 852, touch: true });
if (!only || only === "desktop") await run("desktop", { width: 1280, height: 800, touch: false });
await browser.close(); server.close();
console.log(failures ? `${failures} failed` : "all passed");
process.exit(failures ? 1 : 0);
