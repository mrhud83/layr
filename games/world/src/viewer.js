// A page that shows one scene file as the old town, seen from the air, and lets you look round
// it: drag to move, pinch or scroll to zoom, twist with two fingers (or drag with the right
// button) to turn, two fingers up and down (or right-drag up and down) to tilt. The button
// in the corner looks straight down and back.
//
// It runs from plain files with no network: the scene comes from window.TOWN_SCENE (a
// scene.js beside the page) or from ?data=, the pictures from beside the page.
//   town.html?data=/data/scene.json&tier=phone&view=top
import * as THREE from "three";
import { buildTown, loadTownArt, pickLandmark, pickView, LIGHT } from "./town.js";
import { Look } from "./look.js";

const q = new URLSearchParams(location.search);
const shot = q.has("shot");                      // a headless picture: hold still, keep the drawing
const touch = matchMedia("(pointer: coarse)").matches || navigator.maxTouchPoints > 1;
const phone = q.get("tier") ? q.get("tier") === "phone" : touch && Math.min(screen.width, screen.height) < 900;
const TIER = phone
  ? { name: "phone", ratio: 1.6, samples: 2, rays: true }
  : { name: "high", ratio: 2, samples: 4, rays: true };
const FOV = 48;

const say = (t) => { const e = document.getElementById("note"); if (e) e.textContent = t; };
const wait = (ms) => new Promise((ok) => setTimeout(ok, ms));

async function main() {
  const canvas = document.getElementById("town");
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
  const landmark = pickLandmark(scene);
  const view0 = pickView(scene, landmark);
  // The sun stands ahead of the first view and well to its left, low, so long shadows run
  // toward us and to the right and the roofs facing left catch it.
  const sunAzimuth = view0.heading - 62;
  const t0 = performance.now();
  const town = buildTown(scene, { art, tier: TIER.name, landmark, sunAzimuth });
  const buildMs = Math.round(performance.now() - t0);

  const three = new THREE.Scene();
  three.add(town.root);
  three.fog = town.fog;
  three.background = town.background;
  const pmrem = new THREE.PMREMGenerator(renderer);
  three.environment = pmrem.fromEquirectangular(town.sky).texture;
  three.environmentIntensity = LIGHT.envPower;
  pmrem.dispose();

  const camera = new THREE.PerspectiveCamera(FOV, 1, 3, 6000);
  const look = new Look(renderer, { samples: TIER.samples, rays: TIER.rays });

  // ---- the camera: a point on the ground, a heading, a tilt and a distance ----
  const home = { x: view0.target[0], y: view0.target[1], heading: view0.heading, pitch: view0.pitch, dist: view0.dist };
  const want = { ...home }, now = { ...home };
  const fromQuery = (k, v) => (q.has(k) ? +q.get(k) : v);
  want.x = now.x = fromQuery("x", home.x); want.y = now.y = fromQuery("y", home.y);
  want.dist = now.dist = fromQuery("dist", home.dist);
  want.pitch = now.pitch = fromQuery("pitch", home.pitch);
  want.heading = now.heading = fromQuery("heading", home.heading);
  if (q.get("view") === "top") { want.pitch = now.pitch = 89.9; want.dist = now.dist = fromQuery("dist", 420); }
  const limits = { dist: [45, 1100], pitch: [22, 89.9] };
  const half = scene.half;
  function place(c) {
    const h = THREE.MathUtils.degToRad(c.heading), p = THREE.MathUtils.degToRad(c.pitch);
    const fx = Math.sin(h), fy = Math.cos(h);
    const back = c.dist * Math.cos(p), up = c.dist * Math.sin(p);
    camera.position.set(c.x - fx * back, up, -(c.y - fy * back));
    camera.up.set(fx, 0, -fy).lerp(new THREE.Vector3(0, 1, 0), 1 - THREE.MathUtils.smoothstep(c.pitch, 80, 89.9));
    camera.lookAt(c.x, 0, -c.y);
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
    // Keep the same ground in view across portrait and landscape: a wide screen sees as far.
    camera.fov = camera.aspect < 1 ? FOV : FOV * 0.85;
    camera.updateProjectionMatrix();
    dirty = true;
  }

  // ---- drawing, only when something changed ----
  let dirty = true, frames = 0, slow = 0;
  const times = [];
  function draw() {
    place(now);
    if (town.update(camera)) renderer.shadowMap.needsUpdate = true;
    look.aim(camera, town.sunDir);
    renderer.info.reset();
    look.render(three, camera);
  }
  function tick(t) {
    requestAnimationFrame(tick);
    if (shot) return;
    const k = 0.22;
    let moving = false;
    for (const key of ["x", "y", "heading", "pitch", "dist"]) {
      const d = want[key] - now[key];
      if (Math.abs(d) > (key === "dist" ? 0.05 : 0.002)) { now[key] += d * k; moving = true; } else now[key] = want[key];
    }
    if (!moving && !dirty) return;
    dirty = false;
    const a = performance.now();
    draw();
    // Keeping up? If drawing is slow while moving, draw fewer pixels.
    const ms = performance.now() - a;
    times.push(ms); if (times.length > 40) times.shift();
    if (++frames % 40 === 0) {
      const avg = times.reduce((s, v) => s + v, 0) / times.length;
      if (avg > 22 && ratio > 1) { ratio = Math.max(1, ratio * 0.8); size(); slow++; }
    }
  }

  // ---- input ----
  const pointers = new Map();
  let last = null;
  const metresPerPixel = () => (2 * now.dist * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))) / H();
  function pan(dx, dy) {
    const h = THREE.MathUtils.degToRad(now.heading), m = metresPerPixel();
    const fx = Math.sin(h), fy = Math.cos(h), rx = Math.cos(h), ry = -Math.sin(h);
    const k = 1 / Math.max(0.35, Math.sin(THREE.MathUtils.degToRad(now.pitch)));
    want.x = THREE.MathUtils.clamp(want.x - rx * dx * m + fx * dy * m * k, -half, half);
    want.y = THREE.MathUtils.clamp(want.y - ry * dx * m + fy * dy * m * k, -half, half);
    now.x = want.x; now.y = want.y; dirty = true;
  }
  const zoom = (f) => { want.dist = THREE.MathUtils.clamp(want.dist * f, ...limits.dist); };
  const turn = (deg) => { want.heading += deg; now.heading = want.heading; dirty = true; };
  const tilt = (deg) => { want.pitch = THREE.MathUtils.clamp(want.pitch + deg, ...limits.pitch); now.pitch = want.pitch; dirty = true; };
  canvas.addEventListener("contextmenu", (e) => e.preventDefault());
  canvas.addEventListener("pointerdown", (e) => {
    canvas.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY, button: e.button });
    last = null;
  });
  canvas.addEventListener("pointermove", (e) => {
    const p = pointers.get(e.pointerId);
    if (!p) return;
    const dx = e.clientX - p.x, dy = e.clientY - p.y;
    if (pointers.size === 1) {
      if (p.button === 2 || e.shiftKey) { turn(-dx * 0.25); tilt(dy * 0.2); }
      else pan(dx, dy);
      p.x = e.clientX; p.y = e.clientY;
      return;
    }
    p.x = e.clientX; p.y = e.clientY;
    const [a, b] = [...pointers.values()];
    const mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }, gap = Math.hypot(a.x - b.x, a.y - b.y), ang = Math.atan2(b.y - a.y, b.x - a.x);
    if (last) {
      let da = ang - last.ang; if (da > Math.PI) da -= 2 * Math.PI; if (da < -Math.PI) da += 2 * Math.PI;
      const my = mid.y - last.mid.y, mx = mid.x - last.mid.x;
      zoom(last.gap / Math.max(gap, 1)); now.dist = want.dist;
      turn((-da * 180) / Math.PI);
      // Both fingers moving up or down together tilts; otherwise the pair drags the map.
      if (Math.abs(my) > Math.abs(mx) * 1.5 && Math.abs(gap - last.gap) < 4) tilt(my * 0.25);
      else pan(mx, my);
      dirty = true;
    }
    last = { mid, gap, ang };
  });
  const up = (e) => { pointers.delete(e.pointerId); last = null; };
  canvas.addEventListener("pointerup", up);
  canvas.addEventListener("pointercancel", up);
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
  });
  const topBtn = document.getElementById("top"), resetBtn = document.getElementById("reset");
  let saved = null;
  if (topBtn) topBtn.onclick = () => {
    if (want.pitch < 85) { saved = { pitch: want.pitch, dist: want.dist }; want.pitch = 89.9; want.dist = Math.max(want.dist, 380); topBtn.classList.add("on"); }
    else { want.pitch = saved ? saved.pitch : home.pitch; want.dist = saved ? saved.dist : home.dist; topBtn.classList.remove("on"); }
  };
  if (resetBtn) resetBtn.onclick = () => { Object.assign(want, home); if (topBtn) topBtn.classList.remove("on"); };

  addEventListener("resize", size);
  size();
  draw(); draw();
  say("");
  document.body.classList.add("ready");
  requestAnimationFrame(tick);

  // For the headless checks: draw on demand, report what a frame costs.
  window.__town = {
    ready: true, buildMs, tier: TIER.name, landmark, view: view0,
    draw() { draw(); return true; },
    stats() {
      const i = renderer.info;
      return { calls: i.render.calls, triangles: i.render.triangles, textures: i.memory.textures, geometries: i.memory.geometries, ratio, slow, ...town.stats };
    },
    /// Time n frames, each finished on the graphics card before the next.
    time(n = 20) {
      const gl = renderer.getContext(), out = [];
      for (let k = 0; k < n; k++) {
        now.heading += 0.05;
        const a = performance.now(); draw(); gl.finish(); out.push(performance.now() - a);
      }
      out.sort((a, b) => a - b);
      return { median: out[n >> 1], best: out[0], worst: out[n - 1] };
    },
    set(v) { Object.assign(want, v); Object.assign(now, v); draw(); return true; },
  };
}

main().catch((e) => { console.error(e); say("Something went wrong drawing the town."); window.__town = { failed: String(e && e.message || e) }; });
