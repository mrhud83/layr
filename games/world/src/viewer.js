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
import { geocode, makePlace, placeKey, parseLatLng } from "./place.js";
import { makeJuice } from "./juice.js";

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
  // Your Territory (?corner): the ground round you from real scanned assets, in place of the town.
  // It opens where the device is, or on the packed scene, ?data= or ?place= (corner/locate.js).
  if (q.has("corner") || window.TOWN_CORNER) {
    for (const id of ["dock", "skypanel", "tray", "placepanel", "grip"]) $(id)?.remove();
    document.querySelector(".bar")?.remove();
    const { openTerritory } = await import("./corner/locate.js");
    const canvas = $("town");
    const failed = message => {
      const overlay = document.querySelector(".yt-load");
      if (!overlay) { say(message); return; }
      overlay.classList.remove("off");
      const panel = overlay.querySelector(".yt-in");
      const msg = document.createElement("p");
      msg.textContent = message;
      const retry = document.createElement("button");
      retry.textContent = "Reload";
      retry.style.cssText = "padding:12px 22px;margin-top:16px;background:#dec38c;color:#21190d;border:0";
      retry.onclick = () => location.reload();
      panel.replaceChildren(msg,retry);
    };
    canvas.addEventListener("webglcontextlost", () => {
      // A location change intentionally retires the old context.
      if (canvas.isConnected) failed("The graphics session stopped. Close other tabs and reload.");
    });
    try {
      return await openTerritory({ q, base: window.TOWN_REAL_BASE || q.get("real") || "/art/real/", say, phoneTier: phone });
    } catch (e) {
      const step = document.querySelector(".yt-load p")?.textContent || "Opening the map";
      failed(step + " failed. " + (e?.message || "Open this page in a browser with WebGL 2."));
      throw e;
    }
  }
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
  placeUI();
  // Where the scene comes from: a place searched for (?place=lat,lng), the scene packed beside
  // the page, or a scene file. A place is fetched and prepared here, in the browser.
  let scene = null, spot = null;
  const wanted = q.get("place") && parseLatLng(q.get("place"));
  if (wanted) {
    spot = { ...wanted, name: q.get("name") || wanted.name };
    try {
      const made = await makePlace(spot, { stage: (t) => say(`${spot.name}: ${t}`) });
      scene = made.scene;
      if (made.flat) setTimeout(() => say("Heights could not be fetched here, so the ground is flat."), 4000);
    } catch (e) {
      say(`Could not fetch the map for ${spot.name} (${e.message}).`);
      if (!window.TOWN_SCENE && !q.get("data")) { $("placepanel")?.classList.add("on"); return; }
      spot = null;
    }
  }
  if (!scene) {
    if (window.TOWN_SCENE) scene = window.TOWN_SCENE;
    else if (q.get("data")) scene = await (await fetch(q.get("data"))).json();
    else {
      try { scene = await (await fetch("scene.json")).json(); } catch { scene = null; }
      if (!scene) { say("Search for a place to build it."); $("placepanel")?.classList.add("on"); $("placeq")?.focus(); return; }
    }
  }
  if (scene.walls.length + scene.lines.length === 0) say("No streets or buildings in the map data here, so this is open country.");
  const art = await loadTownArt(window.TOWN_ART_BASE || q.get("art") || "");
  say("Building the town");
  await wait(16);

  // ---- what the visitor changed, kept in this browser ----
  const KEY = spot ? placeKey(spot) : sceneKey(scene);
  let edits = {};
  if (!q.has("fresh")) try { edits = JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch { edits = {}; }
  edits.roads ||= {}; edits.objects ||= {}; edits.added ||= [];
  let saveTimer = 0;
  // Undo and redo: every saved change keeps the state before it. Changes close together (one
  // drag) count as one step.
  const undo = [], redo = [];
  let lastSnap = JSON.stringify(edits), lastPush = 0;
  const save = () => {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      const now = JSON.stringify(edits);
      if (now !== lastSnap) {
        if (performance.now() - lastPush > 700 || !undo.length) undo.push(lastSnap);
        if (undo.length > 60) undo.shift();
        redo.length = 0; lastSnap = now; lastPush = performance.now();
      }
      try { localStorage.setItem(KEY, now); } catch { /* full or private: carry on */ }
    }, 150);
  };

  const landmark = pickLandmark(scene);
  // Home mode (?home, or a packed page made with --home): the scene's origin is the visitor's
  // own place, so open on it, looking along the nearest street, and mark it.
  const homeMode = !spot && (q.has("home") || !!window.TOWN_HOME);
  const view0 = homeMode ? homeView(scene) : pickView(scene, landmark);
  const sunAzimuth = view0.heading - 62;
  const three = new THREE.Scene();
  three.fog = new THREE.FogExp2(LIGHT.fog, LIGHT.fogDensity);
  three.background = new THREE.Color(LIGHT.fog);
  const ghosts = new THREE.Group(); three.add(ghosts);   // stand-ins for strokes not yet built
  let town = null, life = null, buildMs = 0, sky = null;
  const exaggerate = q.has("relief") ? +q.get("relief") : 1;
  function build() {
    const t0 = performance.now();
    if (town) { three.remove(town.root); three.remove(life.group); }
    for (const g of [...ghosts.children]) { ghosts.remove(g); g.geometry.dispose(); }
    town = buildTown(scene, { art, tier: TIER.name, landmark, sunAzimuth, edits, boundary: edits.boundary, exaggerate, home: homeMode ? [0, 0] : null, impostors: q.get("imp") !== "0", infill: q.has("infill") });
    three.add(town.root);
    life = buildLife(town, { phone });
    if (sky) life.settle(sky.state);
    three.add(life.group);
    buildMs = Math.round(performance.now() - t0);
  }
  build();

  const camera = new THREE.PerspectiveCamera(FOV, 1, 2, 12000);
  const look = new Look(renderer, { samples: TIER.samples, rays: TIER.rays });
  sky = makeSky({ renderer, three, town, look, azimuth: sunAzimuth });
  const skyWant = { time: q.get("time") || edits.sky?.time || "golden", weather: q.get("weather") || edits.sky?.weather || "clear" };
  sky.set(skyWant, true);
  life.settle(sky.state);

  // ---- the game pieces ----
  let ctf = buildCTF(town, { saved: q.has("fresh") ? null : edits.ctf, phone });
  three.add(ctf.group);

  // ---- the feel of building: debris, dust, tweens, sound, haptics ----
  const juice = makeJuice(three, { phone, instant: shot });
  const DEBRIS = { tree: [0x3a5a26, 0x4a6a2e, 0x5a4430], prop: [0x8a6a48, 0x6a5038], church: [0x9a9488, 0x7a756c, 0x5a5e66], castle: [0x9a9488, 0x7a756c, 0x8a8478] };
  const debrisOf = (o) => DEBRIS[o.type] || DEBRIS[o.kind] || [0x8a7058, 0xa0482c, 0xd8c8a8, 0x5a4430];
  /// A new piece drops in: falls, squashes, settles, raises a ring of dust.
  function dropIn(o) {
    if (!o || isCtf(o)) { juice.act(); juice.sound("pop"); juice.haptic("tick"); return; }
    const base = { ...(o.edit || {}) }, k0 = juice.act(), s0 = base.s ?? 1, l0 = base.lift || 0;
    juice.tween(0.42, (k) => {
      const fall = k < 0.55 ? 1 - (k / 0.55) ** 2 : 0, sq = k < 0.55 ? 0 : Math.sin(((k - 0.55) / 0.45) * Math.PI * 2) * (1 - k) * 0.25;
      town.edit(o, { ...base, lift: l0 + fall * 7, s: s0 * (1 + sq) });
    }, () => {
      town.edit(o, base); renderer.shadowMap.needsUpdate = true;
      const [x, y] = centreOf(o); juice.puff(x, y, town.hAt(x, y), reachOf(o), 18 + k0 * 4); juice.sound("place"); juice.haptic("place");
    });
  }
  /// A piece comes down: shakes, sinks and bursts into flung pieces and dust, then is gone.
  function tearDown(o, after) {
    const base = { ...(o.edit || {}) }, k0 = juice.act(), [x, y] = centreOf(o), z = town.hAt(x, y), r = reachOf(o);
    const tall = o.type === "tree" ? (o.H || 8) : o.type === "prop" ? 1 : 8;
    juice.tween(0.14, (k) => town.edit(o, { ...base, dx: (base.dx || 0) + Math.sin(k * 60) * 0.18 * (1 - k) }), () => {
      juice.burst(x, y, z, Math.min(r, 14), debrisOf(o), o.type === "prop" ? 8 : o.type === "tree" ? 24 : Math.min(70, 20 + r * 3), Math.min(tall, 10));
      juice.puff(x, y, z, Math.min(r, 14), o.type === "prop" ? 8 : 26 + k0 * 4);
      juice.sound(o.type === "prop" ? "thud" : "crash"); juice.haptic("crash");
      juice.tween(0.32, (k) => town.edit(o, { ...base, lift: (base.lift || 0) - k * k * tall, s: (base.s ?? 1) * (1 - k * 0.35) }), () => { town.edit(o, base); after(); });
    });
  }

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
  if (spot && !shot) { now.dist = 1300; now.pitch = 70; }   // fly in to a new place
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
    if (juice.frame(dt) && juice.busy) renderer.shadowMap.needsUpdate = true;
    holdFrame(dt);
    dim += (dimWant - dim) * Math.min(1, dt * 6); look.final.uniforms.uDim.value = dim;
    life.frame(camera, renderer.getDrawingBufferSize(new THREE.Vector2()).y, dt, sky.state);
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
  // Drawing: roads, rivers, lakes and walls are drawn with one finger; the tool stays armed.
  let drawKind = null;
  const drawLine = new THREE.Line(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: 0xffe0a0, depthTest: false, transparent: true, opacity: 0.9 }));
  drawLine.renderOrder = 12; drawLine.frustumCulled = false; drawLine.visible = false;
  three.add(drawLine);
  const DRAW_COL = { road: 0xd8b070, river: 0x70b8e0, lake: 0x70b8e0, wall: 0xe8e0d0, bridge: 0xf0d090 };
  function armDraw(k) {
    if (k !== drawKind) flushRebuild();
    drawKind = k; document.body.classList.toggle("drawing", !!k);
    say(k ? `Draw a ${k} with one finger (two fingers move the view). Tap Done when finished.` : "");
    showDock();
  }
  function previewDraw(pts) {
    drawLine.visible = pts.length > 1;
    drawLine.material.color.setHex(DRAW_COL[drawKind] || 0xffffff);
    const a = []; for (const [x, y] of pts) a.push(x, town.hAt(x, y) + 0.6, -y);
    if (drawKind === "lake" && pts.length > 2) a.push(a[0], a[1], a[2]);
    drawLine.geometry.dispose(); drawLine.geometry = new THREE.BufferGeometry(); drawLine.geometry.setAttribute("position", new THREE.Float32BufferAttribute(a, 3));
  }
  // A drawn road, river, wall or pond shows at once as a plain stand-in that unrolls along the
  // stroke with dust and a thump; the town is grown again with it only when drawing stops (Done,
  // another tool, or a few seconds' pause), behind a short cross-fade from the last picture.
  const GHOST = {
    road: new THREE.MeshStandardMaterial({ color: 0x7a6450, roughness: 1, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 }),
    river: new THREE.MeshStandardMaterial({ color: 0x2e4652, roughness: 0.15, metalness: 0.1, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 }),
    wall: new THREE.MeshStandardMaterial({ color: 0x6a6256, roughness: 0.95, flatShading: true }),
  };
  GHOST.lake = GHOST.river;
  function ghostOf(kind, pts) {
    const P = [], z = (x, y) => town.hAt(x, y);
    if (kind === "lake") {
      const shape = new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y)));
      const g = new THREE.ShapeGeometry(shape); const pa = g.getAttribute("position"); let lo = 1e9;
      for (const [x, y] of pts) lo = Math.min(lo, z(x, y));
      for (let i = 0; i < pa.count; i++) { const x = pa.getX(i), y = pa.getY(i); pa.setXYZ(i, x, lo + 0.3, -y); }
      g.computeVertexNormals(); g.computeBoundingSphere();
      return new THREE.Mesh(g, GHOST.lake);
    }
    const w = kind === "road" ? 5 : kind === "river" ? 6 : 1.6, H = kind === "wall" ? 6 : 0;
    const L = [], R = [];
    for (let i = 0; i < pts.length; i++) {
      const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, nx = -dy / l * w / 2, ny = dx / l * w / 2, [x, y] = pts[i];
      L.push([x + nx, y + ny, z(x + nx, y + ny)]); R.push([x - nx, y - ny, z(x - nx, y - ny)]);
    }
    const v = (p, h) => [p[0], p[2] + h, -p[1]];
    for (let i = 0; i < pts.length - 1; i++) {
      const q = (a, b, c, d) => P.push(...a, ...b, ...c, ...a, ...c, ...d);
      if (!H) q(v(L[i], 0.25), v(R[i], 0.25), v(R[i + 1], 0.25), v(L[i + 1], 0.25));
      else { q(v(L[i], -1), v(L[i + 1], -1), v(L[i + 1], H), v(L[i], H)); q(v(R[i + 1], -1), v(R[i], -1), v(R[i], H), v(R[i + 1], H)); q(v(L[i], H), v(L[i + 1], H), v(R[i + 1], H), v(R[i], H)); }
    }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.computeVertexNormals();
    const m = new THREE.Mesh(g, GHOST[kind]); m.material.side = THREE.DoubleSide; m.castShadow = kind === "wall"; m.receiveShadow = true;
    return m;
  }
  let pendingBuild = 0;
  const fadeEl = document.createElement("canvas");
  fadeEl.style.cssText = "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;opacity:0;transition:none;z-index:1";
  document.body.append(fadeEl);
  /// Run fn (a rebuild) behind the picture as it was, then fade that picture away.
  function crossFade(fn) {
    if (shot) { fn(); return; }
    draw();
    fadeEl.width = canvas.width; fadeEl.height = canvas.height;
    fadeEl.getContext("2d").drawImage(canvas, 0, 0);
    fadeEl.style.transition = "none"; fadeEl.style.opacity = "1";
    fn(); draw();
    requestAnimationFrame(() => { fadeEl.style.transition = "opacity 0.35s ease-out"; fadeEl.style.opacity = "0"; });
  }
  function flushRebuild() {
    clearTimeout(pendingBuild); pendingBuild = 0;
    if (!ghosts.children.length) return;
    const t0 = performance.now();
    crossFade(() => rebuild());
    lastDrawBuildMs = Math.round(performance.now() - t0);
    say(drawKind ? `Draw another ${drawKind}, or tap Done.` : "");
  }
  let lastDrawBuildMs = 0, lastGhostMs = 0;
  function commitDraw(pts, { now: flush = false } = {}) {
    drawLine.visible = false;
    if (pts.length < 2) return;
    if (drawKind === "lake") { let A = 0; for (let i = 0; i < pts.length; i++) { const p = pts[i], q2 = pts[(i + 1) % pts.length]; A += p[0] * q2[1] - q2[0] * p[1]; } if (pts.length < 3 || Math.abs(A) < 60) return; }
    const t0 = performance.now();
    const d = { k: drawKind, p: pts.map(([x, y]) => [Math.round(x * 10) / 10, Math.round(y * 10) / 10]) };
    if (drawKind === "road") d.w = 5; if (drawKind === "river") d.w = 6;
    (edits.drawn ||= []).push(d); save();
    // At once: the stand-in, unrolling along the stroke (a wall rises), dust and a thump.
    const kind = drawKind, g = ghostOf(kind, pts), k0 = juice.act();
    ghosts.add(g);
    const n = g.geometry.getAttribute("position").count;
    juice.tween(0.28, (k) => { if (kind === "wall") { g.scale.y = 0.05 + 0.95 * k; g.position.y = 0; } else if (kind !== "lake") g.geometry.setDrawRange(0, Math.ceil((n * k) / 6) * 6); else g.scale.setScalar(1); }, () => { g.scale.y = 1; g.geometry.setDrawRange(0, Infinity); renderer.shadowMap.needsUpdate = true; });
    const step = Math.max(1, Math.floor(pts.length / 10));
    pts.forEach(([x, y], i) => { if (i % step === 0) juice.puff(x, y, town.hAt(x, y), kind === "wall" ? 3 : 2, 6); });
    juice.sound(kind === "wall" ? "place" : "thud", k0); juice.haptic("place");
    lastGhostMs = Math.round(performance.now() - t0);
    say(`${cap(kind)} drawn. Draw more, or tap Done to build ${kind === "road" ? "it" : "it in"}.`);
    clearTimeout(pendingBuild);
    if (flush) flushRebuild(); else pendingBuild = setTimeout(flushRebuild, 4000);
  }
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
  // The grip sits on one of the ring's four diagonals. On a small screen a big building's usual
  // corner can fall under the dock or the bar (or off screen), where a finger cannot reach it: take
  // the first corner that lands on open canvas, pulling it in toward the centre if none does. The
  // corner is kept while the grip is being dragged.
  let gripPick = null;
  const open = (sx, sy) => { const el = document.elementFromPoint(sx, sy); return !el || el === canvas; };
  const reachable = (sx, sy) => {
    const m = Math.min(innerWidth, innerHeight) * 0.15;
    if (sx < m || sy < m || sx > innerWidth - m || sy > innerHeight - m) return false;
    return open(sx, sy) && open(sx - 28, sy) && open(sx + 28, sy) && open(sx, sy - 28) && open(sx, sy + 28);
  };
  function gripWorld(o) {
    const [x, y] = centreOf(o), R0 = reachOf(o) * 1.15, base = rotOf(o) - Math.PI / 4;
    const at = (k, f) => { const a = base + (k * Math.PI) / 2, R = R0 * f; return [x + Math.cos(a) * R, y + Math.sin(a) * R]; };
    if (gripPick && gripPick.o === o && (act?.kind === "grip" || gripPick.t > performance.now() - 120)) return at(gripPick.k, gripPick.f);
    let pick = { k: 0, f: 1 };
    search: for (const f of [1, 0.8, 0.6, 0.45, 0.3]) for (const k of [0, 1, 3, 2]) {
      const [gx, gy] = at(k, f), [sx, sy] = screenOf(gx, gy, town.hAt(gx, gy) + 0.4);
      if (reachable(sx, sy)) { pick = { k, f }; break search; }
    }
    gripPick = { o, ...pick, t: performance.now() };
    return at(pick.k, pick.f);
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
    if (drawKind) { label.textContent = `Drawing: ${drawKind}`; dock.append(label, button("Undo", () => doUndo(), "undo-draw"), button("Done", () => armDraw(null), "done-draw")); return; }
    if (armed) { label.textContent = armed === "pick" ? "Pick: tap a thing" : `Placing: ${kindName(armed)}`; dock.append(label, button("Undo", () => doUndo(), "undo-place"), button("Done", () => arm(null), "done-place")); return; }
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
    edits.added.push(spec); save(); settleTown(); choose({ o: n }); dropIn(n);
  }
  function remove() {
    const o = chosen?.o; if (!o) return;
    if (isCtf(o)) { ctf.remove(o); edits.ctf = ctf.save(); save(); choose(null); return; }
    choose(null);
    tearDown(o, () => { setEdit(o, { del: true }); settleTown(); });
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
  /// Put the edits back to a kept state and rebuild from it.
  function restore(text) {
    const next = JSON.parse(text);
    // Only game pieces changed: rebuild just those, at once; otherwise the town is grown again.
    const townPart = (e) => JSON.stringify({ roads: e.roads || {}, objects: e.objects || {}, added: e.added || [], boundary: e.boundary || null, drawn: e.drawn || [] });
    const light = townPart(next) === townPart(edits);
    for (const k of Object.keys(edits)) delete edits[k];
    Object.assign(edits, next);
    edits.roads ||= {}; edits.objects ||= {}; edits.added ||= [];
    lastSnap = text;
    try { localStorage.setItem(KEY, text); } catch { /* carry on */ }
    choose(null);
    if (light) {
      three.remove(ctf.group); ctf = buildCTF(town, { saved: edits.ctf || null, phone }); three.add(ctf.group);
      renderer.shadowMap.needsUpdate = true;
      return;
    }
    build();
    const st = sky.state;
    sky = makeSky({ renderer, three, town, look, azimuth: sunAzimuth }); sky.set(st, true);
    three.remove(ctf.group); ctf = buildCTF(town, { saved: edits.ctf || null, phone }); three.add(ctf.group);
    town.trees.bake(renderer); placeHomeMarker();
    renderer.shadowMap.needsUpdate = true;
  }
  function step(from, to) {
    clearTimeout(saveTimer);
    const cur = JSON.stringify(edits);
    if (cur !== lastSnap) { undo.push(lastSnap); lastSnap = cur; }
    if (!from.length) return false;
    to.push(JSON.stringify(edits));
    restore(from.pop());
    return true;
  }
  const doUndo = () => step(undo, redo), doRedo = () => step(redo, undo);
  /// A world is the place plus its changes: a short string to share.
  const exportWorld = () => JSON.stringify({ v: 1, place: spot ? { lat: +spot.lat.toFixed(5), lng: +spot.lng.toFixed(5), name: spot.name } : null, key: KEY, edits });
  function importWorld(text) {
    const w = typeof text === "string" ? JSON.parse(text) : text;
    if (!w || w.v !== 1 || !w.edits) throw new Error("not a world");
    undo.push(JSON.stringify(edits)); redo.length = 0;
    restore(JSON.stringify(w.edits));
    return true;
  }
  addEventListener("keydown", (e) => {
    if (!(e.ctrlKey || e.metaKey) || e.target.tagName === "INPUT") return;
    if (e.key === "z" && !e.shiftKey) { e.preventDefault(); doUndo(); } else if (e.key === "y" || (e.key === "z" && e.shiftKey)) { e.preventDefault(); doRedo(); }
  });
  function roadEdit(i, e) {
    edits.roads[i] = e; save();
    say("Rebuilding");
    setTimeout(() => { rebuild(); choose(null); say(""); }, 30);
  }
  function addThing(kind) {
    if (kind.startsWith("draw:")) { setEditing(true); choose(null); armDraw(kind.slice(5)); return null; }
    const at = groundAt(innerWidth / 2, innerHeight / 2) || [now.x, now.y];
    if (CTF_KINDS[kind]) {
      const n = ctf.add({ kind, team: CTF_KINDS[kind].team ? "red" : null, x: at[0], y: at[1], rot: 0, s: 1, size: kind === "jail" ? 5 : undefined });
      edits.ctf = ctf.save(); save(); setEditing(true); choose({ o: n }); dropIn(n); return n;
    }
    const spec = { id: `a${Date.now().toString(36)}${Math.floor(Math.random() * 1e4)}`, type: kind, x: at[0], y: at[1] };
    const n = town.add(spec);
    if (!n) return null;
    edits.added.push(spec); save(); settleTown(); setEditing(true); choose({ o: n }); dropIn(n);
    return n;
  }
  // ---- placing by hand: the hotbar, the eyedropper, repeat-place, brushes, bridges ----
  // A kind armed from the hotbar (or picked up with the eyedropper) is set down wherever the
  // ground is tapped, again and again, with a ghost showing where and whether it can go: it
  // turns to follow a lane it stands beside and keeps clear of houses, water and the wall.
  const HOT = "town:hotbar";
  let hot = []; try { hot = JSON.parse(localStorage.getItem(HOT) || "[]").filter((k) => typeof k === "string").slice(0, 6); } catch { hot = []; }
  let armed = null;
  const hotEl = document.createElement("div"); hotEl.id = "hotbar"; document.body.append(hotEl);
  const kindName = (k) => (k === "pick" ? "pick" : k.startsWith("tree:") ? k.slice(5) : k.startsWith("brush:") ? `${k.slice(6)} brush` : k.startsWith("draw:") ? k.slice(5) : CTF_KINDS[k]?.name || k);
  function remember(kind) {
    if (!kind || kind === "pick") return;
    hot = [kind, ...hot.filter((k) => k !== kind)].slice(0, 6);
    try { localStorage.setItem(HOT, JSON.stringify(hot)); } catch { /* private mode */ }
    showHotbar();
  }
  function showHotbar() {
    hotEl.replaceChildren();
    hotEl.classList.toggle("on", editing);
    if (!editing) return;
    const b = (k, label) => { const e = button(label, () => arm(armed === k ? null : k), `hot-${k}`); e.classList.toggle("on", armed === k); return e; };
    hotEl.append(b("pick", "pick"), ...hot.map((k) => b(k, kindName(k))));
  }
  /// What kind of thing an object is, as the tray names it (to place another like it).
  function kindOf(o) {
    if (isCtf(o)) return o.kind;
    if (o.type === "tree") return o.fam === "bush" ? "bush" : `tree:${o.fam}`;
    if (o.type === "prop") return o.kind;
    return BUILDING_TYPES.includes(o.type) ? o.type : "cottage";
  }
  function arm(kind) {
    if (kind?.startsWith("draw:")) { armed = null; armDraw(kind.slice(5)); showHotbar(); return; }
    if (drawKind) armDraw(null);
    armed = kind; choose(null);
    placeGhost.visible = false;
    say(!kind ? "" : kind === "pick" ? "Tap anything to place more like it." : kind.startsWith("brush:") ? `Paint ${kind.slice(6) === "wood" ? "trees" : "a field"} with one finger. Tap Done when finished.` : `Tap the ground to place a ${kindName(kind)}; again for another.`);
    showDock(); showHotbar();
  }
  const BUILD_R = { cottage: 4, townhouse: 4, hall: 7, manor: 7, tavern: 5, smithy: 3.5, mill: 4.5, barn: 6, shed: 2.5, market: 6.5, windmill: 4, watchtower: 3.5, wizard: 5, well: 1.6, stones: 8, lantern: 0.8, church: 18 };
  const reachFor = (k) => BUILD_R[k] ?? (CTF_KINDS[k] ? (CTF_KINDS[k].r || 1.2) : k.startsWith("tree:") || k === "bush" ? 2 : 1);
  const inWater = (x, y) => {
    for (const l of town.scene.waterLines || []) for (let i = 1; i < l.p.length; i++) if (segDistXY(x, y, ...l.p[i - 1], ...l.p[i]) < l.w / 2 + 0.5) return true;
    for (const poly of [...(town.scene.water || []), ...(town.scene.pools || [])]) { const rg = poly[0]; let c = false; for (let i = 0, j = rg.length - 1; i < rg.length; j = i++) { const [xi, yi] = rg[i], [xj, yj] = rg[j]; if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c; } if (c) return true; }
    return false;
  };
  const onRoad = (x, y, m = 0) => town.scene.lines.some((l) => l.p.some((p, i) => i > 0 && segDistXY(x, y, ...l.p[i - 1], ...p) < l.w / 2 + m));
  /// Where a kind would go for a point under the finger: snapped beside a lane, turned along it;
  /// ok false if it cannot go there.
  function placement(kind, gx, gy) {
    const R = reachFor(kind), building = !!BUILD_R[kind];
    let x = gx, y = gy, rot = 0, best = null;
    for (const l of town.scene.lines) for (let i = 1; i < l.p.length; i++) {
      const [ax, ay] = l.p[i - 1], [bx, by] = l.p[i], d = segDistXY(gx, gy, ax, ay, bx, by) - l.w / 2;
      if (d < (building ? 7 : 3) && (!best || d < best.d)) best = { d, ax, ay, bx, by, w: l.w };
    }
    if (best && (building || PROP_KINDS.includes(kind))) {
      const { ax, ay, bx, by, w } = best, vx = bx - ax, vy = by - ay, L = Math.hypot(vx, vy) || 1, ux = vx / L, uy = vy / L;
      const t = Math.max(0, Math.min(L, (gx - ax) * ux + (gy - ay) * uy)), px = ax + ux * t, py = ay + uy * t;
      const side = Math.sign((gx - px) * -uy + (gy - py) * ux) || 1, off = w / 2 + (building ? R * 0.75 + 0.6 : 0.9);
      x = px - uy * side * off; y = py + ux * side * off; rot = Math.atan2(uy, ux);
    }
    let ok = town.inside(x, y, R + 4) && !inWater(x, y);
    if (ok) for (let k = 0; k < 9 && ok; k++) { const a = k * 0.785, d = k ? R * (building ? 0.8 : 0.6) : 0; const px = x + Math.cos(a) * d, py = y + Math.sin(a) * d; if (town.onBuilding(px, py) || inWater(px, py) || (building && onRoad(px, py, 0.3))) ok = false; }
    if (ok && building) for (const o of town.objects) if (o.added && o.rings && !o.edit?.del) { const [cx, cy] = centreOf(o); if (Math.hypot(cx - x, cy - y) < reachOf(o) + R * 0.8) { ok = false; break; } }
    return { x, y, rot, ok, R };
  }
  const placeGhost = new THREE.Group();
  {
    const rg = new THREE.Mesh(new THREE.RingGeometry(0.9, 1, 48).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x9ee08a, transparent: true, opacity: 0.9, depthTest: false, fog: false }));
    const disc = new THREE.Mesh(new THREE.CircleGeometry(0.9, 48).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x9ee08a, transparent: true, opacity: 0.18, depthTest: false, fog: false }));
    const arrow = new THREE.Mesh(new THREE.PlaneGeometry(0.12, 0.7).rotateX(-Math.PI / 2).translate(0.62, 0, 0), rg.material);
    rg.renderOrder = disc.renderOrder = arrow.renderOrder = 21; placeGhost.add(disc, rg, arrow); placeGhost.visible = false; three.add(placeGhost);
  }
  let lastPlace = null;
  function showPlace(kind, g) {
    if (!g) { placeGhost.visible = false; lastPlace = null; return; }
    const p = placement(kind, g[0], g[1]); lastPlace = p;
    placeGhost.visible = true; placeGhost.position.set(p.x, town.hAt(p.x, p.y) + 0.25, -p.y); placeGhost.scale.setScalar(p.R * 1.1); placeGhost.rotation.y = p.rot;
    for (const m of placeGhost.children) m.material.color.setHex(p.ok ? 0x9ee08a : 0xe07a6a);
  }
  function placeArmed(kind, g) {
    const p = g ? placement(kind, g[0], g[1]) : lastPlace;
    if (!p || !p.ok) { juice.sound("thud"); juice.haptic("tick"); say("It cannot go there."); return null; }
    let n = null;
    if (CTF_KINDS[kind]) { n = ctf.add({ kind, team: CTF_KINDS[kind].team ? "red" : null, x: p.x, y: p.y, rot: p.rot, s: 1, size: kind === "jail" ? 5 : undefined }); edits.ctf = ctf.save(); save(); dropIn(n); }
    else {
      const spec = { id: `a${Date.now().toString(36)}${Math.floor(Math.random() * 1e4)}`, type: kind, x: p.x, y: p.y, rot0: p.rot };
      n = town.add(spec);
      if (!n) { say("No room for more of those here."); return null; }
      if (!BUILD_R[kind] && p.rot) { const e = { rot: p.rot }; town.edit(n, e); edits.objects[n.id] = e; }
      edits.added.push(spec); save(); settleTown(); dropIn(n);
    }
    say(`${cap(kindName(kind))} placed. Tap again for another.`);
    return n;
  }
  /// A brush stroke: trees (wood) or rows of vegetables (field) set down along it, never on a
  /// house, a lane or water. Each is an ordinary added piece, so it undoes and can be moved.
  function paintBrush(kind, pts) {
    const list = [], step = kind === "wood" ? 5.5 : 2.6, spread = kind === "wood" ? 6 : 3;
    let carry = 0;
    for (let i = 1; i < pts.length; i++) {
      const [ax, ay] = pts[i - 1], [bx, by] = pts[i], L = Math.hypot(bx - ax, by - ay);
      for (let d = carry; d < L; d += step) {
        const f = d / L, cx = ax + (bx - ax) * f, cy = ay + (by - ay) * f, nx = -(by - ay) / (L || 1), ny = (bx - ax) / (L || 1);
        for (const o of kind === "wood" ? [(Math.random() - 0.5) * spread] : [-1.2, 0, 1.2]) {
          const x = cx + nx * o + (Math.random() - 0.5) * (kind === "wood" ? 2 : 0.3), y = cy + ny * o + (Math.random() - 0.5) * (kind === "wood" ? 2 : 0.3);
          if (!town.inside(x, y, 8) || town.onBuilding(x, y) || inWater(x, y) || onRoad(x, y, kind === "wood" ? 2 : 0.6)) continue;
          if (list.some(([qx, qy]) => Math.hypot(qx - x, qy - y) < (kind === "wood" ? 3.5 : 1.0))) continue;
          list.push([x, y]);
        }
      }
      carry = Math.max(0, step - (L - Math.floor(L / step) * step));
    }
    const fams = ["oak", "beech", "oak", "birch", "pine", "bush"];
    let made = 0;
    for (const [x, y] of list) {
      const type = kind === "wood" ? (Math.random() < 0.25 ? "bush" : `tree:${fams[Math.floor(Math.random() * 5)]}`) : "veg";
      const spec = { id: `a${Date.now().toString(36)}${Math.floor(Math.random() * 1e6)}`, type, x: Math.round(x * 10) / 10, y: Math.round(y * 10) / 10 };
      if (kind !== "wood") spec.rot0 = Math.atan2(pts[pts.length - 1][1] - pts[0][1], pts[pts.length - 1][0] - pts[0][0]);
      const n = town.add(spec); if (!n) break;
      if (spec.rot0 !== undefined) { const e = { rot: spec.rot0 }; town.edit(n, e); edits.objects[n.id] = e; }
      edits.added.push(spec); made++;
      if (made % 3 === 1) juice.puff(x, y, town.hAt(x, y), kind === "wood" ? 2.5 : 1.2, 5);
    }
    if (made) { save(); settleTown(); juice.sound("place", juice.act()); juice.haptic("place"); renderer.shadowMap.needsUpdate = true; }
    say(made ? `${made} ${kind === "wood" ? "trees" : "rows"} set. Paint more, or tap Done.` : "Nothing can grow there.");
    return made;
  }
  /// A bridge: a short straight road from bank to bank; only where it crosses water.
  function placeBridge(a, b) {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]);
    let wet = 0, n = Math.max(4, Math.ceil(L / 1.5));
    for (let i = 0; i <= n; i++) if (inWater(a[0] + ((b[0] - a[0]) * i) / n, a[1] + ((b[1] - a[1]) * i) / n)) wet++;
    if (L < 4 || L > 60 || !wet || inWater(...a) || inWater(...b)) { say("A bridge goes from bank to bank across water."); juice.sound("thud"); return false; }
    const k0 = drawKind; drawKind = "road";
    commitDraw([a, b], { now: true });
    edits.drawn[edits.drawn.length - 1].w = 4; edits.drawn[edits.drawn.length - 1].bridge = true; save();
    drawKind = k0;
    return true;
  }

  const editBtn = $("edit");
  function setEditing(on) {
    editing = on; document.body.classList.toggle("editing", on);
    if (editBtn) editBtn.classList.toggle("on", on);
    if (!on) { chosen = null; drawKind = null; armed = null; placeGhost.visible = false; document.body.classList.remove("drawing"); flushRebuild(); }
    showDock(); showHotbar();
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
    if (drawKind) { const g = groundAt(px, py); if (g) { act = { kind: "draw", pts: [g], sx: px, sy: py, still: false }; return; } }
    if (editing && armed?.startsWith("brush:")) { const g = groundAt(px, py); if (g) { act = { kind: "brush", pts: [g], sx: px, sy: py, still: false }; return; } }
    if (editing && armed && armed !== "pick") { const g = groundAt(px, py); showPlace(armed, g); act = { kind: "place", sx: px, sy: py, still: true }; return; }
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
      if (act.kind === "draw" || act.kind === "brush") {
        const g = groundAt(e.clientX, e.clientY), l = act.pts[act.pts.length - 1];
        if (g && Math.hypot(g[0] - l[0], g[1] - l[1]) > 2.5) { act.pts.push(g); if (act.kind === "draw" && drawKind === "bridge") act.pts = [act.pts[0], g]; const k0 = drawKind; if (act.kind === "brush") drawKind = armed.slice(6) === "wood" ? "road" : "wall"; previewDraw(act.pts); drawKind = k0; }
        return;
      }
      if (act.kind === "place") { showPlace(armed, groundAt(e.clientX, e.clientY)); return; }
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
  canvas.addEventListener("pointermove", (e) => { if (!pointers.size && editing && armed && armed !== "pick" && !armed.startsWith("brush:") && e.pointerType === "mouse") showPlace(armed, groundAt(e.clientX, e.clientY)); });
  const lifted = (e) => {
    if (!pointers.delete(e.pointerId)) return;
    last = null;
    const a = act; act = pointers.size ? { kind: "pinch" } : null;
    if (a?.kind === "pinch") drawLine.visible = false;
    if (!a || a.kind === "pinch") return;
    if (a.kind === "draw") { if (drawKind === "bridge") { drawLine.visible = false; if (a.pts.length > 1) placeBridge(a.pts[0], a.pts[a.pts.length - 1]); return; } commitDraw(a.pts); return; }
    if (a.kind === "brush") { drawLine.visible = false; paintBrush(armed.slice(6), a.pts.length > 1 ? a.pts : [a.pts[0], [a.pts[0][0] + 0.1, a.pts[0][1]]]); return; }
    if (a.kind === "place") { placeArmed(armed, null); if (!touch) showPlace(armed, groundAt(e.clientX, e.clientY)); else placeGhost.visible = false; return; }
    if (a.kind === "hold") { if (!a.still && held) putDown(held.drop); return; }   // a tap leaves it up to look at
    if (a.kind === "carry") { if (held) putDown(a.still ? null : held.drop); return; }
    if (a.kind === "move" || a.kind === "grip") { if (!isCtf(chosen?.o)) settleTown(); showDock(); return; }
    if (a.still && editing && armed === "pick") {
      // The eyedropper: arm the kind of whatever was tapped.
      const px = e.clientX, py = e.clientY, o = ctfAt(px, py) || town.pick(rayAt(px, py))?.object;
      if (o) { const k = kindOf(o); remember(k); arm(k); juice.sound("pop"); juice.haptic("tick"); } else say("Nothing there to pick. Tap a building, tree or piece.");
      return;
    }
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
  if ($("undo")) $("undo").onclick = () => doUndo();
  if ($("redo")) $("redo").onclick = () => doRedo();
  function markSky(s) {
    for (const b of document.querySelectorAll("[data-time]")) b.classList.toggle("on", b.dataset.time === s.time);
    for (const b of document.querySelectorAll("[data-weather]")) b.classList.toggle("on", b.dataset.weather === s.weather);
  }
  function setSky(next, instant = false) { const s = sky.set(next, instant); edits.sky = s; save(); markSky(s); if (instant) life.settle(s); return s; }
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
      ["Draw", [["draw:road", "road"], ["draw:wall", "wall"], ["draw:river", "river"], ["draw:lake", "lake or pond"], ["draw:bridge", "bridge"]]],
      ["Paint", [["brush:wood", "wood"], ["brush:field", "field"]]],
      ["Jail", [["jail", "Jail"]]],
      ["Game pieces", Object.entries(CTF_KINDS).filter(([, k]) => k.group === "item").map(([id, k]) => [id, k.name])],
      ["Buildings", BUILDING_TYPES.map((t) => [t, t])],
      ["Trees", TREE_KINDS.map((t) => [t === "bush" ? "bush" : `tree:${t}`, t])],
      ["Props", PROP_KINDS.map((t) => [t, t])],
    ];
    {
      const h = document.createElement("h3"); h.textContent = "This world"; trayPanel.append(h);
      const d = document.createElement("div"); d.className = "chips";
      d.append(button("copy world", async () => { const t = exportWorld(); try { await navigator.clipboard.writeText(t); say("World copied: paste it into another player's page."); } catch { prompt("Copy this world:", t); } }));
      d.append(button("paste world", () => { const t = prompt("Paste a world:"); if (t) try { importWorld(t); say("World loaded."); } catch { say("That is not a world."); } }));
      trayPanel.append(d);
    }
    for (const [title, list] of groups) {
      const h = document.createElement("h3"); h.textContent = title; trayPanel.append(h);
      const d = document.createElement("div"); d.className = "chips";
      for (const [id, name] of list) { const b = button(name, () => { trayPanel.classList.remove("on"); if (id.startsWith("brush:")) { setEditing(true); arm(id); remember(id); return; } addThing(id); remember(id); }); b.dataset.add = id; d.append(b); }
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
    ready: true, home: homeMode, drawShape(kind, pts, defer = false) { const k0 = drawKind; drawKind = kind; commitDraw(pts, { now: !defer }); drawKind = k0; return (edits.drawn || []).length; }, armDraw, undo: doUndo, redo: doRedo, canUndo: () => undo.length > 0, exportWorld, importWorld, homeMarker(on) { if (!homeMark) return false; if (on !== undefined) { edits.homeMarker = !!on; save(); placeHomeMarker(); } return homeMark.visible; },
    get buildMs() { return buildMs; }, bakeMs, tier: TIER.name, landmark, view: view0, key: KEY,
    draw() { draw(); return true; },
    stats() {
      const i = renderer.info;
      return { calls: i.render.calls, triangles: i.render.triangles, textures: i.memory.textures, geometries: i.memory.geometries, ratio, slow, ...town.stats, impostor: town.trees.stats, ctf: ctf.items.length, repaintMs: lastRepaintMs, folk: life.folk.stats, ghostMs: lastGhostMs, drawBuildMs: lastDrawBuildMs };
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
    arm: (kind) => { arm(kind); return armed; },
    armed: () => armed,
    hotbar: () => hot.slice(),
    brush: (kind, pts) => paintBrush(kind, pts),
    bridge: (a, b) => placeBridge(a, b),
    placeAt: (kind, x, y) => { const n = placeArmed(kind, [x, y]); return n ? n.id : null; },
    canPlace: (kind, x, y) => placement(kind, x, y),
    add: (kind) => { const o = addThing(kind); return o ? o.id : null; },
    edits: () => JSON.parse(JSON.stringify(edits)),
    impostors(on) { town.trees.setImpostors(on); draw(); return true; },
    /// Things of one kind in the town (a prop kind or a building type), where they stand.
    things: (kind) => town.objects.filter((o) => (o.kind === kind || o.type === kind) && !o.edit?.del).map((o) => { const [x, y] = centreOf(o); return { id: o.id, x, y }; }),
    /// The townsfolk out of doors: where each is and what doing.
    folk: () => life.folk.people.filter((p) => p.state === "walk" || p.state === "work").map((p) => ({ x: p.x, y: p.y, state: p.state, act: p.act, carry: p.carry })),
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

// ---- going to a place -------------------------------------------------------------------------
function recent() { try { return JSON.parse(localStorage.getItem("town:recent") || "[]"); } catch { return []; } }
/// Open the town for a place: the page reloads with ?place= and builds it from the open map.
function goTo(p) {
  if (!p || !isFinite(p.lat) || !isFinite(p.lng)) return false;
  const list = [p, ...recent().filter((r) => Math.abs(r.lat - p.lat) > 1e-4 || Math.abs(r.lng - p.lng) > 1e-4)].slice(0, 6);
  try { localStorage.setItem("town:recent", JSON.stringify(list.map(({ lat, lng, name }) => ({ lat, lng, name })))); } catch { /* private mode */ }
  const u = new URLSearchParams(q);   // keep the page's own settings (tier, data, ...)
  for (const k of ["name", "x", "y", "dist", "pitch", "heading", "home", "fresh"]) u.delete(k);
  u.set("place", `${p.lat.toFixed(5)},${p.lng.toFixed(5)}`);
  if (p.name) u.set("name", p.name);
  location.search = u.toString();
  return true;
}
function placeUI() {
  const panel = $("placepanel"), btn = $("placebtn"), form = $("placeform"), input = $("placeq"), msg = $("placemsg");
  if (!panel) return;
  const tell = (t) => { if (msg) msg.textContent = t; };
  if (btn) btn.onclick = () => { const on = !panel.classList.contains("on"); for (const x of document.querySelectorAll(".panel")) x.classList.remove("on"); panel.classList.toggle("on", on); if (on) input?.focus(); };
  let busy = false;
  async function search(text) {
    text = (text || "").trim();
    if (!text || busy) return;
    busy = true; tell("Searching");
    try {
      const p = await geocode(text);
      if (!p) tell("Nothing found by that name.");
      else { tell(`Building ${p.name}`); goTo(p); }
    } catch {
      tell("Searching needs the online version of this page (the network is not reachable here).");
    }
    busy = false;
  }
  form.onsubmit = (e) => { e.preventDefault(); search(input.value); };
  $("locate").onclick = () => {
    if (!navigator.geolocation) return tell("This browser cannot tell where you are.");
    tell("Finding you");
    navigator.geolocation.getCurrentPosition(
      (pos) => goTo({ lat: pos.coords.latitude, lng: pos.coords.longitude, name: "Here" }),
      (err) => tell(err.code === 1 ? "Location was not allowed. Type a place instead." : "Could not find where you are."),
      { enableHighAccuracy: false, timeout: 12000, maximumAge: 600000 });
  };
  const home = $("homeplace");
  if (home && window.TOWN_SCENE && q.has("place")) { home.hidden = false; home.onclick = () => { location.search = ""; }; }
  const box = $("recent");
  for (const p of recent()) {
    const b = document.createElement("button"); b.type = "button"; b.textContent = p.name || `${p.lat.toFixed(3)}, ${p.lng.toFixed(3)}`;
    b.onclick = () => goTo(p); box.append(b);
  }
  // For the app around the page, and for scripts: go somewhere by position or by name.
  window.goTo = goTo;
  window.goToAddress = (text) => search(text);
}
