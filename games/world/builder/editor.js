// The map builder: move about the illustrated map, pick things up, drop new ones, change streets.
// The map itself is painted by plates.js a square at a time and kept; only what you are
// holding is drawn afresh each frame.
import { layout, paint, hit, covers, indoors, cutout, NEEDED, SUN } from "./plates.js";

const $ = (id) => document.getElementById(id);
const view = $("map"), g = view.getContext("2d"), note = $("note"), dock = $("dock"), tray = $("tray");
const SAVE = "layr-map-builder-1";
// Two sizes of square: fine ones close in, coarse ones when the whole district is in view.
const LEVELS = [{ size: 40, res: 12 }, { size: 96, res: 5 }], KEEP = 44;
const INK = "#35291f", TEAL = "#1d7c84", SHADE = "#244aa9";

let scene, art, manifest, plan, byKey;
let edits = { ways: {}, hidden: [], live: [], me: null, n: 1 };
let hidden = new Set();
const cam = { x: 0, y: 0, z: 6 };          // centre in metres, zoom in screen points to a metre
let dpr = 1, vw = 0, vh = 0;
let picked = null;                          // { live } or { way }
let dirty = true, heading = 0;

// ---- saving: one person's map, in this browser ----
function save() { try { localStorage.setItem(SAVE, JSON.stringify({ ...edits, hidden: [...hidden] })); } catch {} }
function load() { try { const s = JSON.parse(localStorage.getItem(SAVE) || "null"); if (s && s.ways && Array.isArray(s.live)) { edits = { n: 1, ...s }; hidden = new Set(s.hidden || []); } } catch {} }

// ---- the kept squares of map ----
const squares = [new Map(), new Map()];
let stamp = 0, queue = [], painting = false;
function forget(x, y, r) {
  squares.forEach((kept, lv) => { const sz = LEVELS[lv].size; for (const key of [...kept.keys()]) { const [i, j] = key.split(",").map(Number); if (i * sz < x + r && (i + 1) * sz > x - r && j * sz < y + r && (j + 1) * sz > y - r) kept.delete(key); } });
  dirty = true;
}
function forgetAll() { squares.forEach((m) => m.clear()); dirty = true; }
function paintNext() {
  if (painting || !queue.length) return;
  painting = true;
  setTimeout(() => {
    const job = queue.shift(), { size, res } = LEVELS[job.lv], kept = squares[job.lv];
    if (job && !kept.has(job.key)) {
      const c = document.createElement("canvas"); c.width = c.height = size * res;
      paint(c, plan, art, { scale: res, centre: [(job.i + 0.5) * size, (job.j + 0.5) * size], hidden });
      kept.set(job.key, { c, used: ++stamp });
      if (kept.size > KEEP) { const old = [...kept.entries()].sort((a, b) => a[1].used - b[1].used)[0]; kept.delete(old[0]); }
    }
    painting = false; dirty = true;
  }, 0);
}

// ---- where things are on the screen ----
const sx = (x) => vw / 2 + (x - cam.x) * cam.z, sy = (y) => vh / 2 - (y - cam.y) * cam.z;
const wx = (px) => cam.x + (px - vw / 2) / cam.z, wy = (py) => cam.y - (py - vh / 2) / cam.z;
function fit() { dpr = Math.min(2, devicePixelRatio || 1); vw = view.clientWidth; vh = view.clientHeight; view.width = Math.round(vw * dpr); view.height = Math.round(vh * dpr); dirty = true; }
function hold() { const lim = plan.half - 20; cam.z = Math.max(1.7, Math.min(30, cam.z)); cam.x = Math.max(-lim, Math.min(lim, cam.x)); cam.y = Math.max(-lim, Math.min(lim, cam.y)); }

// ---- pieces you hold: dropped from the tray or picked up off the map ----
const looks = new Map();
function lookOf(o) {
  const key = o.id || o.from;
  if (looks.has(key)) return looks.get(key);
  let img, crop;
  if (o.id) { const a = art[o.id]; img = a.img; crop = a.m.contentRectPx.map((v) => v * a.k); }
  else { img = cutout(byKey.get(o.from), art, 16).canvas; crop = [0, 0, img.width, img.height]; }
  // The same outline in one cool grey, for the shadow.
  const shade = document.createElement("canvas"); shade.width = Math.ceil(crop[2]); shade.height = Math.ceil(crop[3]);
  const c = shade.getContext("2d"); c.drawImage(img, crop[0], crop[1], crop[2], crop[3], 0, 0, shade.width, shade.height); c.globalCompositeOperation = "source-in"; c.fillStyle = SHADE; c.fillRect(0, 0, shade.width, shade.height);
  const look = { img, crop, shade }; looks.set(key, look); return look;
}
function lift(item) {
  hidden.add(item.key); forget(item.x, item.y, (item.reach ?? Math.max(item.w, item.h)) + 8);
  const o = item.kind === "plate" ? { n: edits.n++, id: item.id, x: item.x, y: item.y, w: item.w, h: item.h, turn: item.turn, tall: item.tall }
    : { n: edits.n++, from: item.key, x: item.x, y: item.y, w: 2 * item.reach + 1, h: 2 * item.reach + 1, turn: 0, tall: item.tall, hitW: item.reach * 1.3, hitH: item.reach * 1.3 };
  edits.live.push(o); return o;
}
const liveAt = (x, y) => { for (let i = edits.live.length - 1; i >= 0; i--) { const o = edits.live[i]; if (covers({ ...o, w: o.hitW || o.w, h: o.hitH || o.h, small: Math.max(o.w, o.h) < 3 }, x, y)) return o; } return null; };
const grip = (o) => { const c = Math.cos(o.turn), s = Math.sin(o.turn), u = (o.w / 2) * cam.z + 18, v = -(o.h / 2) * cam.z - 18; return [sx(o.x) + u * c - v * s, sy(o.y) + u * s + v * c]; };

// ---- drawing a frame ----
function frame() {
  requestAnimationFrame(frame);
  if (!dirty || !plan) return;
  dirty = false;
  g.setTransform(dpr, 0, 0, dpr, 0, 0); g.fillStyle = "#e2d6b8"; g.fillRect(0, 0, vw, vh);
  const lv = cam.z * dpr <= 7 ? 1 : 0, { size } = LEVELS[lv], kept = squares[lv], other = squares[1 - lv], osz = LEVELS[1 - lv].size;
  const span = (lo, hi, sz) => [Math.floor(lo / sz), Math.floor(hi / sz)];
  // Whatever the other size already holds goes down first, so nothing is blank while squares are painted.
  { const [i0, i1] = span(wx(0), wx(vw), osz), [j0, j1] = span(wy(vh), wy(0), osz); for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) { const k = other.get(`${i},${j}`); if (k) g.drawImage(k.c, sx(i * osz), sy((j + 1) * osz), osz * cam.z + 0.5, osz * cam.z + 0.5); } }
  const [i0, i1] = span(wx(0), wx(vw), size), [j0, j1] = span(wy(vh), wy(0), size), want = [], edge = Math.ceil(plan.half / size);
  for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) {
    if (i < -edge || i >= edge || j < -edge || j >= edge) continue;
    const key = `${i},${j}`, k = kept.get(key);
    if (k) { k.used = ++stamp; g.drawImage(k.c, sx(i * size), sy((j + 1) * size), size * cam.z + 0.5, size * cam.z + 0.5); }
    else want.push({ lv, key, i, j, d: Math.hypot((i + 0.5) * size - cam.x, (j + 0.5) * size - cam.y) });
  }
  queue = want.sort((a, b) => a.d - b.d); paintNext();
  note.textContent = want.length > 2 ? "Inking the map…" : "";

  // What you hold: shadows together, then the pieces.
  const z = cam.z;
  g.globalAlpha = 0.76;
  for (const o of edits.live) { const l = lookOf(o); for (let j = 0; j <= 8; j++) { g.save(); g.translate(sx(o.x) + (o.tall * z * SUN[0] * j) / 8, sy(o.y) + (o.tall * z * SUN[1] * j) / 8); g.rotate(o.turn); g.drawImage(l.shade, (-o.w * z) / 2, (-o.h * z) / 2, o.w * z, o.h * z); g.restore(); } }
  g.globalAlpha = 1;
  for (const o of edits.live) { const l = lookOf(o); g.save(); g.translate(sx(o.x), sy(o.y)); g.rotate(o.turn); g.drawImage(l.img, ...l.crop, (-o.w * z) / 2, (-o.h * z) / 2, o.w * z, o.h * z); g.restore(); }

  // A chosen street: its line picked out in teal.
  if (picked?.way) {
    const w = wayNow(picked.way);
    if (w) { g.lineJoin = g.lineCap = "round"; g.beginPath(); w.p.forEach(([x, y], i) => (i ? g.lineTo(sx(x), sy(y)) : g.moveTo(sx(x), sy(y)))); g.strokeStyle = "rgba(239,230,207,.9)"; g.lineWidth = 6; g.stroke(); g.strokeStyle = TEAL; g.lineWidth = 3; g.setLineDash([10, 7]); g.stroke(); g.setLineDash([]); }
  }
  // A chosen piece: a dashed frame and one grip that both turns and sizes it.
  if (picked?.live) {
    const o = picked.live, [gx, gy] = grip(o);
    g.save(); g.translate(sx(o.x), sy(o.y)); g.rotate(o.turn); g.strokeStyle = TEAL; g.lineWidth = 2; g.setLineDash([8, 6]); g.strokeRect((-o.w * z) / 2 - 5, (-o.h * z) / 2 - 5, o.w * z + 10, o.h * z + 10); g.restore(); g.setLineDash([]);
    g.strokeStyle = TEAL; g.lineWidth = 2; g.beginPath(); g.moveTo(sx(o.x), sy(o.y)); g.lineTo(gx, gy); g.globalAlpha = 0.35; g.stroke(); g.globalAlpha = 1;
    g.fillStyle = TEAL; g.strokeStyle = "#efe6cf"; g.lineWidth = 2.5; g.beginPath(); g.arc(gx, gy, 15, 0, 6.3); g.fill(); g.stroke();
    g.beginPath(); g.arc(gx, gy, 7, 0.6, 5.2); g.stroke(); g.beginPath(); g.moveTo(gx + 8, gy - 7); g.lineTo(gx + 3, gy - 2); g.lineTo(gx + 10, gy); g.closePath(); g.fillStyle = "#efe6cf"; g.fill();
  }
  drawMe();
}

// ---- you: a figure seen from above out of doors, a dot under a roof ----
function drawMe() {
  const m = edits.me, x = sx(m.x), y = sy(m.y), under = indoors(plan, m.x, m.y, hidden) || edits.live.some((o) => Math.max(o.w, o.h) > 4.5 && covers({ ...o, w: o.hitW || o.w, h: o.hitH || o.h }, m.x, m.y));
  g.save(); g.translate(x, y);
  g.fillStyle = "rgba(29,124,132,.16)"; g.strokeStyle = "rgba(29,124,132,.75)"; g.lineWidth = 1.5; g.beginPath(); g.arc(0, 0, Math.max(20, 6 * cam.z), 0, 6.3); g.fill(); g.stroke();
  if (under) {
    g.fillStyle = "#efe6cf"; g.beginPath(); g.arc(0, 0, 9, 0, 6.3); g.fill();
    g.fillStyle = TEAL; g.strokeStyle = INK; g.lineWidth = 1.5; g.beginPath(); g.arc(0, 0, 6, 0, 6.3); g.fill(); g.stroke();
  } else {
    // Hood and shoulders from straight above, a pack on the back, facing the way of travel.
    const u = Math.max(9, Math.min(20, cam.z * 1.1));
    g.fillStyle = SHADE; g.globalAlpha = 0.6; g.beginPath(); g.ellipse(u * -0.35, u * 0.45, u * 1.05, u * 0.7, heading, 0, 6.3); g.fill(); g.globalAlpha = 1;
    g.rotate(heading); g.strokeStyle = INK; g.lineWidth = 1.6; g.lineJoin = "round";
    g.fillStyle = "#6b4a2c"; g.beginPath(); g.ellipse(0, u * 0.45, u * 0.42, u * 0.3, 0, 0, 6.3); g.fill(); g.stroke();              // pack
    g.fillStyle = TEAL; g.beginPath(); g.ellipse(0, 0, u, u * 0.55, 0, 0, 6.3); g.fill(); g.stroke();                               // cloak across the shoulders
    g.fillStyle = "#2b9aa3"; g.beginPath(); g.ellipse(0, -u * 0.05, u * 0.48, u * 0.5, 0, 0, 6.3); g.fill(); g.stroke();              // hood
    g.fillStyle = "#efe6cf"; g.beginPath(); g.moveTo(0, -u * 0.95); g.lineTo(u * 0.22, -u * 0.6); g.lineTo(-u * 0.22, -u * 0.6); g.closePath(); g.fill(); g.stroke();   // which way you face
  }
  g.restore();
}

// ---- the dock: what you can do with whatever is chosen ----
const wayNow = (i) => plan.ways.find((w) => w.way === i) || plan.rivers.find((w) => w.way === i);
function replan() { plan = layout(scene, art, edits); byKey = new Map([...plan.items, ...plan.trees].map((o) => [o.key, o])); forgetAll(); }
function button(text, fn, cls) { const b = document.createElement("button"); b.textContent = text; if (cls) b.className = cls; b.addEventListener("click", fn); return b; }
function row(label, ...buttons) { const r = document.createElement("div"); r.className = "row"; if (label) { const l = document.createElement("div"); l.className = "label"; l.textContent = label; r.append(l); } r.append(...buttons.filter(Boolean)); return r; }
function showDock() {
  dock.replaceChildren(); dock.style.display = tray.classList.contains("open") ? "none" : "flex";
  if (picked?.live) {
    const o = picked.live;
    dock.append(row("Drag it to move. Drag the round grip to turn and resize.",
      button("Copy", () => { const c = { ...o, n: edits.n++, x: o.x + 3, y: o.y - 3 }; edits.live.push(c); picked = { live: c }; changed(); }),
      button("Remove", () => { edits.live = edits.live.filter((v) => v !== o); picked = null; changed(); }, "warn"),
      button("Done", () => { picked = null; changed(); })));
  } else if (picked?.way != null) {
    const i = picked.way, e = (edits.ways[i] ||= {}), as = e.as || scene.lines[i].k;
    const set = (kind) => { const b = button({ road: "Street", main: "Avenue", trail: "Path", water: "Water" }[kind], () => { e.as = kind; replan(); changed(); }); b.setAttribute("aria-pressed", as === kind); return b; };
    const wide = (f) => () => { e.wide = Math.max(0.3, Math.min(5, (e.wide || 1) * f)); replan(); changed(); };
    dock.append(row("This street", button("Narrower", wide(1 / 1.3)), button("Wider", wide(1.3))), row("", set("road"), set("main"), set("trail"), set("water")),
      row("", button("Remove", () => { e.as = "gone"; picked = null; replan(); changed(); }, "warn"), button("Done", () => { picked = null; changed(); })));
  } else {
    dock.append(row("Drag to move, pinch to zoom. Tap a house, tree or street to change it.", button("Objects", () => { tray.classList.add("open"); showDock(); })));
  }
}
function changed() { save(); showDock(); dirty = true; }

// ---- the tray of things to drop ----
function buildTray() {
  const groups = { Houses: "10_daylight/house", Trees: "10_daylight/crown" }, tabs = $("tabs"), grid = $("grid");
  const name = (id) => id.replace(/^day_/, "").replace(/_/g, " ");
  const fill = (prefix) => {
    grid.replaceChildren(...manifest.assets.filter((a) => a.kind === "sprite" && a.path.startsWith(prefix) && art[a.id]).map((a) => {
      const b = document.createElement("button"), img = document.createElement("img"), t = document.createElement("span");
      img.src = art[a.id].img.src; img.alt = ""; t.textContent = name(a.id); b.append(img, t);
      b.addEventListener("click", () => { const o = { n: edits.n++, id: a.id, x: cam.x, y: cam.y, w: a.metersXY[0], h: a.metersXY[1], turn: 0, tall: Math.min(5.5, 0.4 * a.metersXY[0]) }; edits.live.push(o); picked = { live: o }; tray.classList.remove("open"); changed(); });
      return b;
    }));
  };
  Object.entries(groups).forEach(([label, prefix], n) => { const b = button(label, () => { [...tabs.children].forEach((c) => c.setAttribute("aria-pressed", c === b)); fill(prefix); }); b.setAttribute("aria-pressed", n === 0); tabs.append(b); });
  fill("10_daylight/house");
  $("shut").addEventListener("click", () => { tray.classList.remove("open"); showDock(); });
}

// ---- fingers ----
const touches = new Map();
let act = null;   // what the first finger is doing: { kind: "pan" | "move" | "grip" | "me", ... }
view.addEventListener("pointerdown", (e) => {
  view.setPointerCapture(e.pointerId); touches.set(e.pointerId, [e.clientX, e.clientY]);
  if (touches.size === 2) { const [a, b] = [...touches.values()]; act = { kind: "pinch", d: Math.hypot(a[0] - b[0], a[1] - b[1]), z: cam.z, mx: wx((a[0] + b[0]) / 2), my: wy((a[1] + b[1]) / 2) }; return; }
  const px = e.clientX, py = e.clientY, x = wx(px), y = wy(py), o = picked?.live;
  if (o && Math.hypot(px - grip(o)[0], py - grip(o)[1]) < 24) act = { kind: "grip", a: Math.atan2(py - sy(o.y), px - sx(o.x)), d: Math.hypot(py - sy(o.y), px - sx(o.x)), turn: o.turn, w: o.w, h: o.h, hw: o.hitW, hh: o.hitH };
  else if (Math.hypot(px - sx(edits.me.x), py - sy(edits.me.y)) < 24) act = { kind: "me", dx: edits.me.x - x, dy: edits.me.y - y };
  else if (o && liveAt(x, y) === o) act = { kind: "move", dx: o.x - x, dy: o.y - y };
  else act = { kind: "pan", px, py, x: cam.x, y: cam.y };
  act.sx = px; act.sy = py; act.still = true;
});
view.addEventListener("pointermove", (e) => {
  if (!touches.has(e.pointerId) || !act) return;
  touches.set(e.pointerId, [e.clientX, e.clientY]);
  if (act.kind === "pinch") {
    if (touches.size < 2) return;
    const [a, b] = [...touches.values()], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
    cam.z = act.z * (Math.hypot(a[0] - b[0], a[1] - b[1]) / act.d); hold();
    // Keep the spot between the fingers under the fingers.
    cam.x = act.mx - (mx - vw / 2) / cam.z; cam.y = act.my + (my - vh / 2) / cam.z; hold(); dirty = true; return;
  }
  const px = e.clientX, py = e.clientY;
  if (act.still && Math.hypot(px - act.sx, py - act.sy) < 8) return;
  act.still = false;
  const o = picked?.live;
  if (act.kind === "pan") { cam.x = act.x - (px - act.px) / cam.z; cam.y = act.y + (py - act.py) / cam.z; hold(); }
  else if (act.kind === "move") { o.x = wx(px) + act.dx; o.y = wy(py) + act.dy; }
  else if (act.kind === "me") { const nx = wx(px) + act.dx, ny = wy(py) + act.dy; if (Math.hypot(nx - edits.me.x, ny - edits.me.y) > 0.3) heading = Math.atan2(nx - edits.me.x, ny - edits.me.y); edits.me = { x: nx, y: ny }; }
  else if (act.kind === "grip") {
    const k = Math.max(0.25, Math.min(6, Math.hypot(py - sy(o.y), px - sx(o.x)) / act.d));
    o.turn = act.turn + Math.atan2(py - sy(o.y), px - sx(o.x)) - act.a; o.w = act.w * k; o.h = act.h * k;
    if (act.hw) { o.hitW = act.hw * k; o.hitH = act.hh * k; }
  }
  dirty = true;
});
const lifted = (e) => {
  if (!touches.delete(e.pointerId) || !act) return;
  if (act.kind === "pinch") { act = touches.size ? { kind: "none" } : null; return; }
  if (act.still && act.kind !== "none") {
    // A tap: choose what is under the finger.
    const x = wx(e.clientX), y = wy(e.clientY), mine = liveAt(x, y);
    if (mine) picked = { live: mine };
    else { const h = hit(plan, x, y, hidden); picked = !h ? null : h.type === "item" ? { live: lift(h.item) } : { way: h.way.way }; }
    changed();
  } else if (act.kind !== "pan" && act.kind !== "none") save();
  act = null;
};
view.addEventListener("pointerup", lifted); view.addEventListener("pointercancel", lifted);
view.addEventListener("wheel", (e) => { e.preventDefault(); const x = wx(e.clientX), y = wy(e.clientY); cam.z *= Math.exp(-e.deltaY * 0.0015); hold(); cam.x = x - (e.clientX - vw / 2) / cam.z; cam.y = y + (e.clientY - vh / 2) / cam.z; hold(); dirty = true; }, { passive: false });
addEventListener("resize", fit);

$("find").addEventListener("click", () => { cam.x = edits.me.x; cam.y = edits.me.y; cam.z = Math.max(cam.z, 7); hold(); dirty = true; });
{ // Reset asks twice, on the button itself.
  let armed = 0; const b = $("reset");
  b.addEventListener("click", () => {
    if (Date.now() - armed < 4000) { const me = edits.me; edits = { ways: {}, hidden: [], live: [], me, n: 1 }; hidden = new Set(); picked = null; looks.clear(); replan(); changed(); b.textContent = "Reset"; armed = 0; }
    else { armed = Date.now(); b.textContent = "Sure?"; setTimeout(() => { if (armed) { b.textContent = "Reset"; armed = 0; } }, 4000); }
  });
}

// ---- begin ----
(async () => {
  try {
    scene = await (await fetch("scene.json")).json();
    // The plates travel as one file, so the page asks for a handful of things and not a hundred.
    const pack = await (await fetch("art.json")).json();
    manifest = { assets: pack.assets }; art = {};
    await Promise.all(pack.assets.map((m) => new Promise((done, fail) => {
      const img = new Image(); img.onload = () => { art[m.id] = { img, m, k: img.naturalWidth / m.canvasPx[0] }; done(); };
      img.onerror = () => fail(new Error("a plate would not open: " + m.id)); img.src = "data:image/png;base64," + pack.png[m.id];
    })));
    for (const id of NEEDED) if (!art[id]) throw new Error("a plate is missing: " + id);
    load();
    replan();
    // Drop pieces whose original is no longer in the plan.
    edits.live = edits.live.filter((o) => (o.id ? art[o.id] : byKey.has(o.from)));
    if (!edits.me) {
      // Start among the houses: the 100 m block with the most small roofs.
      const count = new Map(); let best = [0, 0], most = -1;
      for (const r of scene.roofs) { if (r.a > 9 || Math.abs(r.c[0]) > 250 || Math.abs(r.c[1]) > 250) continue; const k = `${Math.round(r.c[0] / 100)},${Math.round(r.c[1] / 100)}`, n = (count.get(k) || 0) + 1; count.set(k, n); if (n > most) { most = n; best = k.split(",").map((v) => v * 100); } }
      edits.me = { x: best[0] + 6, y: best[1] + 4 };
    }
    cam.x = edits.me.x; cam.y = edits.me.y;
    fit(); hold(); buildTray(); showDock(); frame();
    window.__ready = true;
  } catch (err) { note.textContent = "The map could not be opened: " + err.message; }
})();
