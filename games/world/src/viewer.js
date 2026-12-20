// A page that shows one scene file as the old town, seen from the air, and lets you look round
// it, change the time of day and the weather, play with the capture-the-flag pieces, and change
// the town itself.
//
// Looking: drag to move, pinch or scroll to zoom, twist with two fingers (or drag with the right
// button) to turn, two fingers up and down (or right-drag up and down) to tilt.
// Playing: press a game piece to lift it up to you and look at it; drag to carry it; let go to
// put it down. Editing (the pencil): tap anything to choose it, drag it to move it, drag the
// round grip to turn and resize it; the dock duplicates or removes it, or widens, narrows,
// floods or removes a lane. The box opens the tray of things to add. Everything changed is kept
// in this browser, laid over the generated town.
//
// It runs from plain files with no network: the scene comes from window.TOWN_SCENE (a
// scene.js beside the page) or from ?data=, the pictures from beside the page.
//   town.html?data=/data/scene.json&tier=phone&view=top&time=night&weather=rain
import * as THREE from "three";
import { buildTown, loadTownArt, pickLandmark, pickView, LIGHT, BUILDING_TYPES, PROP_KINDS } from "./town.js";
import { TREE_KINDS } from "./town-trees.js";
import { Look } from "./look.js";
import { makeSky, TIMES, WEATHERS } from "./town-sky.js";
import { buildLife } from "./town-life.js";
import { buildCTF, CTF_KINDS, TEAMS } from "./ctf.js";

const q = new URLSearchParams(location.search);
const shot = q.has("shot");                      // a headless picture: hold still, keep the drawing
const touch = matchMedia("(pointer: coarse)").matches || navigator.maxTouchPoints > 1;
const phone = q.get("tier") ? q.get("tier") === "phone" : touch && Math.min(screen.width, screen.height) < 900;
const TIER = phone
  ? { name: "phone", ratio: 1.6, samples: 2, rays: true, fps: 30 }
  : { name: "high", ratio: 2, samples: 4, rays: true, fps: 60 };
const FOV = 48;

const say = (t) => { const e = document.getElementById("note"); if (e) e.textContent = t; };
const wait = (ms) => new Promise((ok) => setTimeout(ok, ms));
const $ = (id) => document.getElementById(id);

/// A short name for a scene, so its edits are kept apart from other scenes'.
function sceneKey(scene) {
  let h = 2166136261;
  const s = `${scene.half}:${scene.walls.length}:${scene.lines.length}:${JSON.stringify(scene.walls[0]?.p?.[0] || [])}`;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return "town-edits:" + (h >>> 0).toString(36);
}

async function main() {
  const canvas = $("town");
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: "high-performance", preserveDrawingBuffer: shot });
  } catch (e) { say("This device cannot draw the town (no WebGL 2)."); throw e; }
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.shadowMap.autoUpdate = false;
  renderer.toneMapping = THREE.NoToneMapping;
  renderer.info.autoReset = false;

  say("Loading");
  const scene = window.TOWN_SCENE || (await (await fetch(q.get("data") || "scene.json")).json());
  const art = await loadTownArt(window.TOWN_ART_BASE || q.get("art") || "");
  say("Building the town");
  await wait(16);

  // ---- what the visitor changed, kept in this browser ----
  const KEY = sceneKey(scene);
  let edits = {};
  if (!q.has("fresh")) try { edits = JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch { edits = {}; }
  edits.roads ||= {}; edits.objects ||= {}; edits.added ||= [];
  let saveTimer = 0;
  const save = () => { clearTimeout(saveTimer); saveTimer = setTimeout(() => { try { localStorage.setItem(KEY, JSON.stringify(edits)); } catch { /* full or private: carry on */ } }, 150); };

  const landmark = pickLandmark(scene);
  // Home mode (?home, or a packed page made with --home): the scene's origin is the visitor's
  // own place, so open on it, looking along the nearest street, and mark it.
  const homeMode = q.has("home") || !!window.TOWN_HOME;
  const view0 = homeMode ? homeView(scene) : pickView(scene, landmark);
  const sunAzimuth = view0.heading - 62;
  const three = new THREE.Scene();
  three.fog = new THREE.FogExp2(LIGHT.fog, LIGHT.fogDensity);
  three.background = new THREE.Color(LIGHT.fog);
  let town = null, life = null, buildMs = 0;
  const exaggerate = q.has("relief") ? +q.get("relief") : 1;
  function build() {
    const t0 = performance.now();
    if (town) { three.remove(town.root); three.remove(life.group); }
    town = buildTown(scene, { art, tier: TIER.name, landmark, sunAzimuth, edits, boundary: edits.boundary, exaggerate, home: homeMode ? [0, 0] : null, impostors: q.get("imp") !== "0" });
    three.add(town.root);
    life = buildLife(town, { phone });
    three.add(life.group);
    buildMs = Math.round(performance.now() - t0);
  }
  build();

  const camera = new THREE.PerspectiveCamera(FOV, 1, 2, 12000);
  const look = new Look(renderer, { samples: TIER.samples, rays: TIER.rays });
  let sky = makeSky({ renderer, three, town, look, azimuth: sunAzimuth });
  const skyWant = { time: q.get("time") || edits.sky?.time || "golden", weather: q.get("weather") || edits.sky?.weather || "clear" };
  sky.set(skyWant, true);

  // ---- the game pieces ----
  let ctf = buildCTF(town, { saved: q.has("fresh") ? null : edits.ctf, phone });
  three.add(ctf.group);

  // ---- the home marker: a slim pole and a small "Home" tag over the origin ----
  const homeMark = homeMode ? makeHomeMarker() : null;
  function placeHomeMarker() { if (homeMark) { homeMark.position.set(0, town.hAt(0, 0), 0); homeMark.visible = edits.homeMarker !== false; } }
  if (homeMark) { three.add(homeMark); placeHomeMarker(); }

  // ---- the camera: a point on the ground, a heading, a tilt and a distance ----
  const home = { x: view0.target[0], y: view0.target[1], heading: view0.heading, pitch: view0.pitch, dist: view0.dist };
  const want = { ...home }, now = { ...home };
  const fromQuery = (k, v) => (q.has(k) ? +q.get(k) : v);
  want.x = now.x = fromQuery("x", home.x); want.y = now.y = fromQuery("y", home.y);
  want.dist = now.dist = fromQuery("dist", home.dist);
  want.pitch = now.pitch = fromQuery("pitch", home.pitch);
  want.heading = now.heading = fromQuery("heading", home.heading);
  if (q.get("view") === "top") { want.pitch = now.pitch = 89.9; want.dist = now.dist = fromQuery("dist", 420); }
  const limits = { dist: [18, 1400], pitch: [8, 89.9] };
  function clampTarget(c) {
    // Keep the point looked at inside the walls.
    let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    for (const [x, y] of town.area) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    c.x = THREE.MathUtils.clamp(c.x, x0, x1); c.y = THREE.MathUtils.clamp(c.y, y0, y1);
  }
  function place(c) {
    const h = THREE.MathUtils.degToRad(c.heading), p = THREE.MathUtils.degToRad(c.pitch);
    const fx = Math.sin(h), fy = Math.cos(h);
    const back = c.dist * Math.cos(p), up = c.dist * Math.sin(p);
    const gz = town.hAt(c.x, c.y);
    camera.position.set(c.x - fx * back, up + gz, -(c.y - fy * back));
    const under = town.hAt(c.x - fx * back, c.y - fy * back) + 2.5 - camera.position.y;
    if (under > 0) camera.position.y += under;
    camera.up.set(fx, 0, -fy).lerp(new THREE.Vector3(0, 1, 0), 1 - THREE.MathUtils.smoothstep(c.pitch, 80, 89.9));
    camera.lookAt(c.x, gz, -c.y);
    camera.updateMatrixWorld();
  }

  // ---- size ----
  let ratio = Math.min(devicePixelRatio || 1, TIER.ratio);
  const W = () => (shot ? +q.get("w") : innerWidth), H = () => (shot ? +q.get("h") : innerHeight);
  function size() {
    renderer.setPixelRatio(shot ? 1 : ratio);
    renderer.setSize(W(), H(), !shot);
    if (shot) { canvas.style.width = W() + "px"; canvas.style.height = H() + "px"; }
    const v = renderer.getDrawingBufferSize(new THREE.Vector2());
    look.setSize(v.x, v.y);
    camera.aspect = W() / H();
    camera.fov = camera.aspect < 1 ? FOV : FOV * 0.85;
    camera.updateProjectionMatrix();
  }

  // ---- drawing ----
  let frames = 0, slow = 0, lastFrame = 0, dim = 0, dimWant = 0;
  const times = [], clock0 = performance.now();
  const seconds = () => (shot ? 12.5 : (performance.now() - clock0) / 1000);
  let prevT = seconds();
  function draw() {
    const t = seconds(), dt = Math.min(0.1, Math.max(0.016, t - prevT)); prevT = t;
    town.U.uTime.value = t;
    place(now);
    if (sky.update()) renderer.shadowMap.needsUpdate = true;
    sky.distance(now.dist);
    if (town.update(camera)) renderer.shadowMap.needsUpdate = true;
    if (ctf.frame(dt)) renderer.shadowMap.needsUpdate = true;
    holdFrame(dt);
    dim += (dimWant - dim) * Math.min(1, dt * 6); look.final.uniforms.uDim.value = dim;
    life.frame(camera, renderer.getDrawingBufferSize(new THREE.Vector2()).y);
    drawSelection();
    look.aim(camera, town.sunDir);
    renderer.info.reset();
    look.render(three, camera, t);
  }
  function tick(t) {
    requestAnimationFrame(tick);
    if (shot) return;
    // Always alive (smoke, flags, leaves), but phones are held to 30 frames a second.
    if (t - lastFrame < 1000 / TIER.fps - 2) return;
    lastFrame = t;
    const k = 0.22;
    for (const key of ["x", "y", "heading", "pitch", "dist"]) {
      const d = want[key] - now[key];
      if (Math.abs(d) > (key === "dist" ? 0.05 : 0.002)) now[key] += d * k; else now[key] = want[key];
    }
    const a = performance.now();
    draw();
    const ms = performance.now() - a;
    times.push(ms); if (times.length > 40) times.shift();
    if (++frames % 40 === 0) {
      const avg = times.reduce((s, v) => s + v, 0) / times.length;
      if (avg > 22 && ratio > 1) { ratio = Math.max(1, ratio * 0.8); size(); slow++; }
    }
  }

  // ---- rays from the screen ----
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  function rayAt(px, py) {
    const r = canvas.getBoundingClientRect();
    ndc.set(((px - r.left) / r.width) * 2 - 1, -((py - r.top) / r.height) * 2 + 1);
    place(now); ray.setFromCamera(ndc, camera);
    return ray;
  }
  function groundAt(px, py) {
    const g = town.groundAt(rayAt(px, py));
    return g ? [g.x, -g.z] : null;
  }
  function screenOf(x, y, z) {
    place(now);
    const v = new THREE.Vector3(x, z ?? town.hAt(x, y), -y).project(camera), r = canvas.getBoundingClientRect();
    return [r.left + (v.x * 0.5 + 0.5) * r.width, r.top + (-v.y * 0.5 + 0.5) * r.height];
  }
  function ctfAt(px, py) {
    const hits = rayAt(px, py).intersectObjects(ctf.meshes(), false);
    if (hits.length) return hits[0].object.userData.ctf;
    // Small pieces are hard to hit with a finger: take the nearest within reach.
    let best = null, bd = touch ? 34 : 24;
    for (const o of ctf.items) { const [sx, sy] = screenOf(o.x, o.y, o.z + 0.3); const d = Math.hypot(sx - px, sy - py); if (d < bd) { bd = d; best = o; } }
    return best;
  }

  // ---- the pieces you can pick up ----
  let held = null;
  const tmpV = new THREE.Vector3(), fwd = new THREE.Vector3(), eul = new THREE.Euler();
  function lift(o, px, py) {
    held = { o, mode: "inspect", sx: px, sy: py, t: 0, from: { x: o.x, y: o.y }, spin: 0, vx: 0, vy: 0, drop: null };
    o.held = true; o.ring.visible = false; dimWant = 0.35;
  }
  function holdFrame(dt) {
    if (!held) return;
    const o = held.o, h = held;
    h.t = Math.min(1, h.t + dt * 3); h.spin += dt * 0.6;
    const e = h.t * h.t * (3 - 2 * h.t);
    const bs = o.mesh.geometry.boundingSphere, R = Math.max(0.05, bs.radius * o.s);
    let pos, scale;
    camera.getWorldDirection(fwd);
    if (h.mode === "inspect") {
      // Up to the eye, filling about a third of the picture, turning slowly.
      const D = 9, fill = 0.32 * 2 * D * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
      scale = o.s * Math.max(1, fill / (2 * R));
      pos = tmpV.copy(camera.position).addScaledVector(fwd, D).sub(bs.center.clone().multiplyScalar(scale));
    } else {
      // Carried over the ground under the finger, bigger than life so it can be seen.
      const [gx, gy] = h.drop || [o.x, o.y];
      scale = o.s * THREE.MathUtils.clamp(now.dist / 45, 1.4, 6);
      pos = tmpV.set(gx, town.hAt(gx, gy) + 1.2 + R * scale * 0.4, -gy);
    }
    const ground = new THREE.Vector3(o.x, o.z, -o.y);
    o.holder.position.copy(ground).lerp(pos, e);
    o.mesh.scale.setScalar(THREE.MathUtils.lerp(o.s, scale, e));
    const swayX = THREE.MathUtils.clamp(h.vy * 0.002, -0.5, 0.5), swayZ = THREE.MathUtils.clamp(-h.vx * 0.002, -0.5, 0.5);
    h.vx *= Math.pow(0.02, dt); h.vy *= Math.pow(0.02, dt);
    const rattle = o.rattle && h.mode === "carry" ? Math.sin(seconds() * 40) * 0.03 * Math.min(1, Math.hypot(h.vx, h.vy) / 300) : 0;
    o.mesh.quaternion.setFromEuler(eul.set(swayX + rattle + (h.mode === "inspect" ? 0.35 * e : 0), o.rot + (h.mode === "inspect" ? h.spin : 0), swayZ + rattle));
    renderer.shadowMap.needsUpdate = true;
  }
  function putDown(at) {
    const o = held.o, bx = at ? at[0] : held.from.x, by = at ? at[1] : held.from.y;
    let x = bx, y = by;
    // Never on a roof: step out to the nearest open ground.
    for (let i = 0; i < 80 && (town.onBuilding(x, y) || !town.inside(x, y, 6)); i++) { const a = i * 2.4, d = 0.8 + i * 0.5; x = bx + Math.cos(a) * d; y = by + Math.sin(a) * d; }
    o.x = x; o.y = y; o.held = false;
    held = null; dimWant = 0;
    ctf.settle(o, true);
    edits.ctf = ctf.save(); save();
    renderer.shadowMap.needsUpdate = true;
  }

  // ---- editing ----
  let editing = false, chosen = null;   // chosen: { o } town object or game piece, or { line }
  const isCtf = (o) => o && o.type === "ctf";
  const centreOf = (o) => (isCtf(o) ? [o.x, o.y] : [o.x + (o.edit?.dx || 0), o.y + (o.edit?.dy || 0)]);
  const rotOf = (o) => (isCtf(o) ? o.rot : o.edit?.rot || 0);
  const scaleOf = (o) => (isCtf(o) ? o.s : o.edit?.s ?? 1);
  const reachOf = (o) => Math.max(1.2, (o.r || 2) * scaleOf(o));
  function setEdit(o, change) {
    if (isCtf(o)) {
      if (change.x !== undefined) { o.x = change.x; o.y = change.y; }
      if (change.rot !== undefined) o.rot = change.rot;
      if (change.s !== undefined) o.s = change.s;
      ctf.settle(o, false);
      edits.ctf = ctf.save();
    } else {
      const e = { ...(o.edit || {}), ...change };
      town.edit(o, e);
      edits.objects[o.id] = e;
    }
    renderer.shadowMap.needsUpdate = true;
    save();
  }
  let repaintTimer = 0, lastRepaintMs = 0;
  const settleTown = () => { clearTimeout(repaintTimer); repaintTimer = setTimeout(() => { const a = performance.now(); town.commit(); life.refresh(); lastRepaintMs = Math.round(performance.now() - a); renderer.shadowMap.needsUpdate = true; }, 250); };

  // The ring round the chosen thing and its grip.
  const ringMat = new THREE.MeshBasicMaterial({ color: 0xffd890, transparent: true, opacity: 0.85, depthTest: false, fog: false });
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.94, 1, 64).rotateX(-Math.PI / 2), ringMat);
  ring.renderOrder = 20; ring.visible = false; three.add(ring);
  const gripEl = $("grip");
  function gripWorld(o) {
    const [x, y] = centreOf(o), a = rotOf(o) - Math.PI / 4, R = reachOf(o) * 1.15;
    return [x + Math.cos(a) * R, y + Math.sin(a) * R];
  }
  function drawSelection() {
    const o = chosen?.o;
    if (!o || !editing || o.edit?.del) { ring.visible = false; if (gripEl) gripEl.style.display = "none"; return; }
    const [x, y] = centreOf(o), R = reachOf(o);
    ring.visible = true; ring.position.set(x, town.hAt(x, y) + 0.4, -y); ring.scale.setScalar(R);
    const [gx, gy] = gripWorld(o), [sx, sy] = screenOf(gx, gy, town.hAt(gx, gy) + 0.4);
    if (gripEl) { gripEl.style.display = "block"; gripEl.style.transform = `translate(${sx - 22}px, ${sy - 22}px)`; }
  }
  const dock = $("dock");
  const cap = (s) => String(s).replace(/^./, (c) => c.toUpperCase());
  function nameOf(o) {
    if (isCtf(o)) return CTF_KINDS[o.kind].name + (o.team ? ` (${o.team})` : "");
    if (o.type === "tree") return cap(o.fam || "tree");
    if (o.type === "prop") return cap(o.kind);
    return cap(o.type || "building");
  }
  function button(label, fn, id) { const b = document.createElement("button"); b.textContent = label; b.onclick = fn; if (id) b.dataset.act = id; return b; }
  function showDock() {
    if (!dock) return;
    dock.replaceChildren();
    if (!editing) { dock.classList.remove("on"); return; }
    dock.classList.add("on");
    const label = document.createElement("span");
    if (!chosen) { label.textContent = "Tap anything to choose it."; dock.append(label); return; }
    if (chosen.line) {
      const l = chosen.line, i = l.i, e = edits.roads[i] || {};
      label.textContent = chosen.water ? "Stream" : "Lane";
      dock.append(label,
        button("Wider", () => roadEdit(i, { ...e, w: (e.w ?? l.w) * 1.3 }), "wider"),
        button("Narrower", () => roadEdit(i, { ...e, w: Math.max(1.5, (e.w ?? l.w) / 1.3) }), "narrower"),
        ...(chosen.water ? [] : [button("Water", () => roadEdit(i, { ...e, k: "water" }), "water")]),
        button("Remove", () => roadEdit(i, { ...e, del: true }), "remove"),
        button("Done", () => choose(null), "done"));
      return;
    }
    label.textContent = nameOf(chosen.o);
    const extra = [];
    if (isCtf(chosen.o) && chosen.o.team) extra.push(button("Team", () => {
      const o = chosen.o, teams = Object.keys(TEAMS), team = teams[(teams.indexOf(o.team) + 1) % teams.length];
      const spec = { kind: o.kind, team, x: o.x, y: o.y, rot: o.rot, s: o.s, size: o.size };
      ctf.remove(o); const n = ctf.add(spec); edits.ctf = ctf.save(); save(); choose({ o: n });
    }, "team"));
    dock.append(label, ...extra, button("Duplicate", duplicate, "duplicate"), button("Delete", remove, "delete"), button("Done", () => choose(null), "done"));
  }
  function choose(c) { chosen = c; showDock(); }
  function duplicate() {
    const o = chosen?.o; if (!o) return;
    const [x, y] = centreOf(o), nx = x + reachOf(o) * 2.2, ny = y;
    if (isCtf(o)) { const n = ctf.add({ kind: o.kind, team: o.team, x: nx, y: ny, rot: o.rot, s: o.s, size: o.size }); edits.ctf = ctf.save(); save(); choose({ o: n }); return; }
    const spec = { id: `a${Date.now().toString(36)}`, from: o.id, x: nx, y: ny };
    const n = town.add(spec);
    if (!n) return;
    if (o.edit) { const e = { rot: o.edit.rot, s: o.edit.s }; town.edit(n, e); edits.objects[n.id] = e; }
    edits.added.push(spec); save(); settleTown(); choose({ o: n });
  }
  function remove() {
    const o = chosen?.o; if (!o) return;
    if (isCtf(o)) { ctf.remove(o); edits.ctf = ctf.save(); save(); choose(null); return; }
    setEdit(o, { del: true }); settleTown(); choose(null);
  }
  function rebuild() {
    build();
    const st = sky.state;
    sky = makeSky({ renderer, three, town, look, azimuth: sunAzimuth }); sky.set(st, true);
    const s = ctf.save(); three.remove(ctf.group); ctf = buildCTF(town, { saved: s, phone }); three.add(ctf.group);
    town.trees.bake(renderer);
    placeHomeMarker();
    renderer.shadowMap.needsUpdate = true;
  }
  function roadEdit(i, e) {
    edits.roads[i] = e; save();
    say("Rebuilding");
    setTimeout(() => { rebuild(); choose(null); say(""); }, 30);
  }
  function addThing(kind) {
    const at = groundAt(innerWidth / 2, innerHeight / 2) || [now.x, now.y];
    if (CTF_KINDS[kind]) {
      const n = ctf.add({ kind, team: CTF_KINDS[kind].team ? "red" : null, x: at[0], y: at[1], rot: 0, s: 1, size: kind === "jail" ? 5 : undefined });
      edits.ctf = ctf.save(); save(); setEditing(true); choose({ o: n }); return n;
    }
    const spec = { id: `a${Date.now().toString(36)}${Math.floor(Math.random() * 1e4)}`, type: kind, x: at[0], y: at[1] };
    const n = town.add(spec);
    if (!n) return null;
    edits.added.push(spec); save(); settleTown(); setEditing(true); choose({ o: n });
    return n;
  }
  const editBtn = $("edit");
  function setEditing(on) {
    editing = on; document.body.classList.toggle("editing", on);
    if (editBtn) editBtn.classList.toggle("on", on);
    if (!on) chosen = null;
    showDock();
  }

  // ---- input ----
  const pointers = new Map();
  let last = null, act = null;
  const metresPerPixel = () => (2 * now.dist * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))) / H();
  function pan(dx, dy) {
    const h = THREE.MathUtils.degToRad(now.heading), m = metresPerPixel();
    const fx = Math.sin(h), fy = Math.cos(h), rx = Math.cos(h), ry = -Math.sin(h);
    const k = 1 / Math.max(0.35, Math.sin(THREE.MathUtils.degToRad(now.pitch)));
    want.x += -rx * dx * m + fx * dy * m * k; want.y += -ry * dx * m + fy * dy * m * k;
    clampTarget(want);
    now.x = want.x; now.y = want.y;
  }
  const zoom = (f) => { want.dist = THREE.MathUtils.clamp(want.dist * f, ...limits.dist); };
  const turn = (deg) => { want.heading += deg; now.heading = want.heading; };
  const tilt = (deg) => { want.pitch = THREE.MathUtils.clamp(want.pitch + deg, ...limits.pitch); now.pitch = want.pitch; };
  canvas.addEventListener("contextmenu", (e) => e.preventDefault());
  canvas.addEventListener("pointerdown", (e) => {
    canvas.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY, button: e.button });
    last = null;
    if (pointers.size > 1) { act = { kind: "pinch" }; return; }
    const px = e.clientX, py = e.clientY;
    act = { kind: "pan", sx: px, sy: py, still: true };
    // A piece already up in the air: a tap puts it back, a drag carries it.
    if (held) { act = { kind: "carry", sx: px, sy: py, still: true }; return; }
    if (editing && chosen?.o) {
      const [gx, gy] = gripWorld(chosen.o), [sx, sy] = screenOf(gx, gy, town.hAt(gx, gy) + 0.4);
      if (Math.hypot(px - sx, py - sy) < 28) {
        const [cx, cy] = centreOf(chosen.o), g = groundAt(px, py) || [gx, gy];
        act = { kind: "grip", a: Math.atan2(g[1] - cy, g[0] - cx), d: Math.max(0.5, Math.hypot(g[0] - cx, g[1] - cy)), rot: rotOf(chosen.o), s: scaleOf(chosen.o), sx: px, sy: py, still: true };
        return;
      }
    }
    const piece = ctfAt(px, py);
    if (!editing && piece) { lift(piece, px, py); act = { kind: "hold", sx: px, sy: py, still: true }; return; }
    if (editing) {
      const o = piece || town.pick(rayAt(px, py))?.object;
      if (o && chosen?.o === o) { const g = groundAt(px, py), [cx, cy] = centreOf(o); act = { kind: "move", off: g ? [cx - g[0], cy - g[1]] : [0, 0], sx: px, sy: py, still: true }; }
    }
  });
  canvas.addEventListener("pointermove", (e) => {
    const p = pointers.get(e.pointerId);
    if (!p) return;
    const dx = e.clientX - p.x, dy = e.clientY - p.y;
    if (pointers.size === 1 && act) {
      p.x = e.clientX; p.y = e.clientY;
      if (act.still && Math.hypot(e.clientX - act.sx, e.clientY - act.sy) < 8) return;
      act.still = false;
      if (act.kind === "hold" || act.kind === "carry") {
        if (held) { held.mode = "carry"; held.drop = groundAt(e.clientX, e.clientY) || held.drop; held.vx = dx / 0.016; held.vy = dy / 0.016; dimWant = 0.12; }
        return;
      }
      if (act.kind === "move" && chosen?.o) {
        const g = groundAt(e.clientX, e.clientY); if (!g) return;
        const o = chosen.o, x = g[0] + act.off[0], y = g[1] + act.off[1];
        if (isCtf(o)) setEdit(o, { x, y });
        else setEdit(o, { dx: x - o.x, dy: y - o.y });
        return;
      }
      if (act.kind === "grip" && chosen?.o) {
        const g = groundAt(e.clientX, e.clientY); if (!g) return;
        const [cx, cy] = centreOf(chosen.o);
        const k = THREE.MathUtils.clamp(Math.hypot(g[0] - cx, g[1] - cy) / act.d, 0.25, 6);
        setEdit(chosen.o, { rot: act.rot + Math.atan2(g[1] - cy, g[0] - cx) - act.a, s: THREE.MathUtils.clamp(act.s * k, 0.2, 8) });
        return;
      }
      if (p.button === 2 || e.shiftKey) { turn(-dx * 0.25); tilt(dy * 0.2); }
      else pan(dx, dy);
      return;
    }
    p.x = e.clientX; p.y = e.clientY;
    const [a, b] = [...pointers.values()];
    if (!b) return;
    const mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }, gap = Math.hypot(a.x - b.x, a.y - b.y), ang = Math.atan2(b.y - a.y, b.x - a.x);
    if (last) {
      let da = ang - last.ang; if (da > Math.PI) da -= 2 * Math.PI; if (da < -Math.PI) da += 2 * Math.PI;
      const my = mid.y - last.mid.y, mx = mid.x - last.mid.x;
      zoom(last.gap / Math.max(gap, 1)); now.dist = want.dist;
      turn((-da * 180) / Math.PI);
      if (Math.abs(my) > Math.abs(mx) * 1.5 && Math.abs(gap - last.gap) < 4) tilt(my * 0.25);
      else pan(mx, my);
    }
    last = { mid, gap, ang };
  });
  const lifted = (e) => {
    if (!pointers.delete(e.pointerId)) return;
    last = null;
    const a = act; act = pointers.size ? { kind: "pinch" } : null;
    if (!a || a.kind === "pinch") return;
    if (a.kind === "hold") { if (!a.still && held) putDown(held.drop); return; }   // a tap leaves it up to look at
    if (a.kind === "carry") { if (held) putDown(a.still ? null : held.drop); return; }
    if (a.kind === "move" || a.kind === "grip") { if (!isCtf(chosen?.o)) settleTown(); showDock(); return; }
    if (a.still && editing) {
      // A tap: choose what is under the finger.
      const px = e.clientX, py = e.clientY, piece = ctfAt(px, py);
      if (piece) return choose({ o: piece });
      const hit = town.pick(rayAt(px, py));
      if (hit?.object) return choose({ o: hit.object });
      if (hit?.line) return choose({ line: hit.line, water: !hit.line.k });
      choose(null);
    }
  };
  canvas.addEventListener("pointerup", lifted);
  canvas.addEventListener("pointercancel", lifted);
  canvas.addEventListener("wheel", (e) => { e.preventDefault(); zoom(Math.exp(e.deltaY * 0.0012)); }, { passive: false });
  addEventListener("keydown", (e) => {
    const s = 40;
    if (e.key === "ArrowLeft" || e.key === "a") pan(s, 0);
    else if (e.key === "ArrowRight" || e.key === "d") pan(-s, 0);
    else if (e.key === "ArrowUp" || e.key === "w") pan(0, s);
    else if (e.key === "ArrowDown" || e.key === "s") pan(0, -s);
    else if (e.key === "q") turn(-10);
    else if (e.key === "e") turn(10);
    else if (e.key === "+" || e.key === "=") zoom(0.85);
    else if (e.key === "-") zoom(1.18);
    else if ((e.key === "Delete" || e.key === "Backspace") && editing && chosen?.o) remove();
  });

  // ---- the buttons, the time and weather, the tray ----
  const topBtn = $("top"), resetBtn = $("reset");
  let saved = null;
  if (topBtn) topBtn.onclick = () => {
    if (want.pitch < 85) { saved = { pitch: want.pitch, dist: want.dist }; want.pitch = 89.9; want.dist = Math.max(want.dist, 380); topBtn.classList.add("on"); }
    else { want.pitch = saved ? saved.pitch : home.pitch; want.dist = saved ? saved.dist : home.dist; topBtn.classList.remove("on"); }
  };
  if (resetBtn) resetBtn.onclick = () => { Object.assign(want, home); if (topBtn) topBtn.classList.remove("on"); };
  if (editBtn) editBtn.onclick = () => setEditing(!editing);
  function panel(id, btnId) {
    const p = $(id), b = $(btnId);
    if (b && p) b.onclick = () => { const on = !p.classList.contains("on"); for (const x of document.querySelectorAll(".panel")) x.classList.remove("on"); p.classList.toggle("on", on); };
    return p;
  }
  const skyPanel = panel("skypanel", "skybtn"), trayPanel = panel("tray", "traybtn");
  function markSky(s) {
    for (const b of document.querySelectorAll("[data-time]")) b.classList.toggle("on", b.dataset.time === s.time);
    for (const b of document.querySelectorAll("[data-weather]")) b.classList.toggle("on", b.dataset.weather === s.weather);
  }
  function setSky(next, instant = false) { const s = sky.set(next, instant); edits.sky = s; save(); markSky(s); return s; }
  if (skyPanel) {
    const row = (list, key) => { const d = document.createElement("div"); d.className = "chips"; for (const v of list) { const b = button(v === "golden" ? "golden hour" : v, () => setSky({ [key]: v })); b.dataset[key] = v; d.append(b); } return d; };
    skyPanel.append(row(TIMES, "time"), row(WEATHERS, "weather"));
    if (homeMark) {
      const d = document.createElement("div"); d.className = "chips";
      const b = button("home marker", () => { edits.homeMarker = edits.homeMarker === false; save(); placeHomeMarker(); b.classList.toggle("on", edits.homeMarker !== false); });
      b.classList.toggle("on", edits.homeMarker !== false); b.id = "homemark"; d.append(b); skyPanel.append(d);
    }
    markSky(sky.state);
  }
  if (trayPanel) {
    const groups = [
      ["Collections", Object.entries(CTF_KINDS).filter(([, k]) => k.group === "collection").map(([id, k]) => [id, k.name])],
      ["Jail", [["jail", "Jail"]]],
      ["Game pieces", Object.entries(CTF_KINDS).filter(([, k]) => k.group === "item").map(([id, k]) => [id, k.name])],
      ["Buildings", BUILDING_TYPES.map((t) => [t, t])],
      ["Trees", TREE_KINDS.map((t) => [t === "bush" ? "bush" : `tree:${t}`, t])],
      ["Props", PROP_KINDS.map((t) => [t, t])],
    ];
    for (const [title, list] of groups) {
      const h = document.createElement("h3"); h.textContent = title; trayPanel.append(h);
      const d = document.createElement("div"); d.className = "chips";
      for (const [id, name] of list) { const b = button(name, () => { trayPanel.classList.remove("on"); addThing(id); }); b.dataset.add = id; d.append(b); }
      trayPanel.append(d);
    }
  }

  addEventListener("resize", size);
  size();
  draw();
  // The far-tree impostors are drawn once the first picture is up.
  const tb = performance.now(); town.trees.bake(renderer); const bakeMs = Math.round(performance.now() - tb);
  renderer.shadowMap.needsUpdate = true;
  draw();
  say("");
  document.body.classList.add("ready");
  requestAnimationFrame(tick);

  // For the headless checks and for whatever drives the game: draw on demand, report what a
  // frame costs, and the handles to time, weather, the play area and the pieces.
  window.__town = {
    ready: true, home: homeMode, homeMarker(on) { if (!homeMark) return false; if (on !== undefined) { edits.homeMarker = !!on; save(); placeHomeMarker(); } return homeMark.visible; },
    get buildMs() { return buildMs; }, bakeMs, tier: TIER.name, landmark, view: view0, key: KEY,
    draw() { draw(); return true; },
    stats() {
      const i = renderer.info;
      return { calls: i.render.calls, triangles: i.render.triangles, textures: i.memory.textures, geometries: i.memory.geometries, ratio, slow, ...town.stats, impostor: town.trees.stats, ctf: ctf.items.length, repaintMs: lastRepaintMs };
    },
    /// Time n frames; each is read back (a pixel) so the graphics work is really finished.
    time(n = 20) {
      const gl = renderer.getContext(), px = new Uint8Array(4), out = [];
      for (let k = 0; k < n; k++) {
        now.heading += 0.05;
        const a = performance.now(); draw(); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); out.push(performance.now() - a);
      }
      out.sort((a, b) => a - b);
      return { median: out[n >> 1], best: out[0], worst: out[n - 1] };
    },
    set(v) { Object.assign(want, v); Object.assign(now, v); draw(); return true; },
    setTime(time, instant = false) { return setSky({ time }, instant); },
    setWeather(weather, instant = false) { return setSky({ weather }, instant); },
    sky: () => sky.state,
    /// The play area: a polygon [[x, y], ...] in metres; the town is grown again inside it.
    setBoundary(poly) { edits.boundary = poly; save(); rebuild(); draw(); return town.area; },
    boundary: () => town.area,
    jails: () => ctf.jails(),
    gates: () => (town.wall?.gates || []).map((g) => ({ x: g.x, y: g.y })),
    pieces: () => ctf.save(),
    screenOf(id) { const o = ctf.byId.get(id) || town.byId.get(id); if (!o) return null; const [x, y] = isCtf(o) ? [o.x, o.y] : centreOf(o); return screenOf(x, y, (isCtf(o) ? o.z : town.hAt(x, y)) + 0.3); },
    gripScreen() { if (!chosen?.o) return null; const [gx, gy] = gripWorld(chosen.o); return screenOf(gx, gy, town.hAt(gx, gy) + 0.4); },
    chosen() { const o = chosen?.o; if (!o) return chosen?.line ? { line: chosen.line.i } : null; const [x, y] = centreOf(o); return { id: o.id, type: o.type, kind: o.kind, x, y, rot: rotOf(o), s: scaleOf(o) }; },
    held: () => (held ? { id: held.o.id, mode: held.mode } : null),
    edit: (on) => { setEditing(on); return editing; },
    add: (kind) => { const o = addThing(kind); return o ? o.id : null; },
    edits: () => JSON.parse(JSON.stringify(edits)),
    impostors(on) { town.trees.setImpostors(on); draw(); return true; },
  };
}

main().catch((e) => { console.error(e); say("Something went wrong drawing the town."); window.__town = { failed: String(e && e.message || e) }; });

/// The first view in home mode: the origin in the middle, seen from along the nearest street
/// (a court or lane leading to it), a little raised so the houses either side read.
function homeView(scene) {
  let best = null;
  for (const l of scene.lines) {
    if (l.k === "trail") continue;
    for (let i = 1; i < l.p.length; i++) { const [ax, ay] = l.p[i - 1], [bx, by] = l.p[i]; const d = segDistXY(0, 0, ax, ay, bx, by); if (!best || d < best.d) best = { d, l }; }
  }
  // Stand back along that street, from its end farther from home.
  let from = [0, -90];
  if (best) {
    let fd = 0;
    for (const p of best.l.p) { const d = Math.hypot(p[0], p[1]); if (d > fd && d < 160) { fd = d; from = p; } }
    if (fd < 25) from = [0, -90];
  }
  const dx = -from[0], dy = -from[1], d = Math.hypot(dx, dy) || 1;
  return { target: [0, 0], heading: (Math.atan2(dx / d, dy / d) * 180) / Math.PI, pitch: 40, dist: 115, landmark: [0, 0] };
}
function segDistXY(px, py, ax, ay, bx, by) {
  const vx = bx - ax, vy = by - ay, L = vx * vx + vy * vy || 1, t = Math.max(0, Math.min(1, ((px - ax) * vx + (py - ay) * vy) / L));
  return Math.hypot(px - ax - vx * t, py - ay - vy * t);
}
function makeHomeMarker() {
  const g = new THREE.Group();
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 9, 6), new THREE.MeshStandardMaterial({ color: 0x2a2420, roughness: 0.8 }));
  pole.position.y = 4.5; g.add(pole);
  const c = document.createElement("canvas"); c.width = 256; c.height = 96;
  const x = c.getContext("2d");
  x.fillStyle = "rgba(24,20,16,0.82)"; x.beginPath(); x.roundRect(8, 8, 240, 64, 32); x.fill();
  x.beginPath(); x.moveTo(116, 72); x.lineTo(128, 92); x.lineTo(140, 72); x.fill();
  x.fillStyle = "#f3e7cf"; x.font = "600 38px system-ui, sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("Home", 128, 41);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const tag = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, depthTest: false, toneMapped: false, fog: false }));
  tag.center.set(0.5, 0); tag.scale.set(0.085, 0.032, 1); tag.material.sizeAttenuation = false; tag.position.y = 9; tag.renderOrder = 11;
  g.add(tag);
  return g;
}
