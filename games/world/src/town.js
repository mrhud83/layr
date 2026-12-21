// The old town: the real ground redrawn as a weathered market town seen from the air in late,
// low sun. Takes the same scene file as everything else (prep.js) and builds, from the real
// house outlines and roads: steep tiled and slated roofs with dormers and chimneys, timber,
// stone and plank walls, one church with a tall spire, rutted mud lanes with puddles, worn
// yards and grass, a stream, big round trees and the clutter of a lived-in place.
//
// Nothing here knows which place it is drawing, and the same scene always gives the same town.
import * as THREE from "three";
import { mergeGeometries, mergeVertices } from "three/addons/utils/BufferGeometryUtils.js";
import { rng, rect, Grid, segDist } from "./world-tools.js";
import { buildForest } from "./town-trees.js";
import { buildWild } from "./town-wild.js";

// ---- small tools -------------------------------------------------------------------------------
const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const rad = (d) => (d * Math.PI) / 180;
// Map metres (x east, y north) to the 3D world (x east, y up, z south).
// Everything stands on the ground at the height LIFT (set per building, tree or prop), so the
// builders below can keep thinking in heights above their own floor.
let LIFT = 0;
const P = (x, y, up) => [x, up + LIFT, -y];
const lin = (h, mul = 1) => { const c = new THREE.Color(h); return [c.r * mul, c.g * mul, c.b * mul]; };
const mix3 = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
const mul3 = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
export const ringArea = (r) => { let a = 0; for (let i = 0; i < r.length - 1; i++) a += r[i][0] * r[i + 1][1] - r[i + 1][0] * r[i][1]; return a / 2; };
export const ringCentre = (r) => { let x = 0, y = 0; const n = r.length - 1; for (let i = 0; i < n; i++) { x += r[i][0]; y += r[i][1]; } return [x / n, y / n]; };

/// The pictures the town is dressed in, all small CC0 photographs (art/CREDITS.md).
export const TOWN_ART = {
  clay: "town-clay.jpg", clayN: "town-clay-n.jpg", slate: "town-slate.jpg", slateN: "town-slate-n.jpg",
  road: "town-road.jpg", yard: "town-yard.jpg", grass: "town-grass.jpg", meadow: "town-meadow.jpg",
  stone: "town-stone.jpg", wood: "town-wood.jpg", plaster: "plaster.jpg",
};
export function loadTownArt(base = "") {
  const out = {};
  return Promise.all(Object.entries(TOWN_ART).map(([k, f]) => new Promise((done) => {
    const img = new Image();
    img.onload = () => { out[k] = img; done(); };
    img.onerror = () => done();
    img.src = base + f;
  }))).then(() => out);
}

// ---- the light ---------------------------------------------------------------------------------
export const LIGHT = {
  sun: 0xffd3a2, sunPower: 3.6, elevation: 22,
  sky: 0xa8b4c0, horizon: 0xf2cf98, below: 0x5d4b36, envPower: 0.62,
  fog: 0xc9ae88, fogDensity: 0.0011,
};

// ---- where to look -----------------------------------------------------------------------------
/// The block that becomes the church: a place of worship if the scene marks one (scene.landmark,
/// a wall index), otherwise the largest compact block of houses near the middle, with a little
/// chance mixed in by hash. A whole terrace is taken, so the church has room. Returns the
/// block's number (wall.g / 64).
export function pickLandmark(scene, centre = [0, 0]) {
  if (Number.isInteger(scene.landmark) && scene.walls[scene.landmark]) return Math.floor(scene.walls[scene.landmark].g / 64);
  const blocks = new Map(), skip = new Set();
  for (const w of scene.walls) {
    const k = Math.floor(w.g / 64);
    if (!blocks.has(k)) blocks.set(k, { pts: [], A: 0 });
    const b = blocks.get(k);
    b.pts.push(...w.p.slice(0, -1)); b.A += Math.abs(ringArea(w.p));
    // Never the block the centre stands in: that is where the player (or the visitor) is.
    for (let i = 0; i < w.p.length - 1; i++) if (segDist(centre[0], centre[1], ...w.p[i], ...w.p[i + 1]) < 10) skip.add(k);
  }
  let best = -1, score = -1;
  for (const [k, b] of blocks) {
    if (b.A < 180 || skip.has(k)) continue;
    const fr = rect(b.pts, b.A);
    if (!fr || fr.fill < 0.6 || fr.a > 32 || fr.b < 4) continue;
    const d = Math.hypot(fr.c[0] - centre[0], fr.c[1] - centre[1]);
    const s = Math.min(b.A, 600) * Math.exp(-d / 70) * (0.8 + 0.4 * hash(k * 1.37 + 0.2));
    if (s > score) { score = s; best = k; }
  }
  return best;
}
/// The outline the church is built in: the tightest rectangle round its block.
export function landmarkRect(scene, block) {
  const pts = [];
  let A = 0;
  for (const w of scene.walls) if (Math.floor(w.g / 64) === block) { pts.push(...w.p.slice(0, -1)); A += Math.abs(ringArea(w.p)); }
  return pts.length ? rect(pts, A) : null;
}

/// A tilted view along a road toward the church, as an aerial photograph would frame it.
/// Heading is the compass direction the camera faces (0 north, 90 east); pitch is degrees
/// below the horizon.
export function pickView(scene, landmark, centre = [0, 0]) {
  const fr = landmarkRect(scene, landmark), L = fr ? fr.c : [0, 0];
  const centres = scene.walls.map((w) => ringCentre(w.p));
  let best = null;
  for (const l of scene.lines) {
    const kw = l.k === "trail" ? 0.45 : l.k === "main" ? 0.8 : 1;
    for (let i = 0; i < l.p.length; i++) {
      const p = l.p[i], a = l.p[Math.max(0, i - 1)], b = l.p[Math.min(l.p.length - 1, i + 1)];
      const tl = Math.hypot(b[0] - a[0], b[1] - a[1]);
      if (tl < 1) continue;
      const tx = (b[0] - a[0]) / tl, ty = (b[1] - a[1]) / tl;
      const dx = L[0] - p[0], dy = L[1] - p[1], d = Math.hypot(dx, dy);
      if (d < 55 || d > 190) continue;
      const align = Math.abs(tx * dx + ty * dy) / d, off = Math.abs(tx * dy - ty * dx);
      // Prefer lanes lined with houses all the way to the church.
      let lined = 0;
      for (const [cx, cy] of centres) if (Math.hypot(cx - L[0], cy - L[1]) < d + 10 && segDist(cx, cy, p[0], p[1], L[0], L[1]) < 32) lined++;
      // And the centre of the scene in the picture, on the way.
      const passes = 1 + 2 * Math.exp(-segDist(centre[0], centre[1], p[0], p[1], L[0], L[1]) / 25);
      const s = kw * align * align * Math.exp(-off / 45) * Math.exp(-(((d - 110) / 60) ** 2)) * (1 + lined / 8) * passes;
      if (!best || s > best.s) best = { s, p, d };
    }
  }
  const from = best ? best.p : [L[0], L[1] - 110];
  const dx = L[0] - from[0], dy = L[1] - from[1], d = Math.hypot(dx, dy) || 1;
  return {
    target: [from[0] + dx * 0.97, from[1] + dy * 0.97],
    heading: (Math.atan2(dx / d, dy / d) * 180) / Math.PI,
    pitch: 47, dist: 165, landmark: L,
  };
}

// ---- the lie of the land -----------------------------------------------------------------------
/// Ground height in metres at a point of the scene: its height grid (tools/terrain.py) smoothed,
/// set so the middle stands near zero, with stream beds, ponds and lanes pressed in a little.
/// Flat when the scene has no heights.
export function terrain(scene, { exaggerate = 1, area = null } = {}) {
  const H = scene.height, half = scene.half;
  const cs = 2, cn = Math.ceil((2 * half) / cs) + 1, cut = new Float32Array(cn * cn);
  const bil = (arr, n, fx, fy) => {
    fx = clamp(fx, 0, n - 1.001); fy = clamp(fy, 0, n - 1.001);
    const i = Math.floor(fx), j = Math.floor(fy), u = fx - i, v = fy - j, o = j * n + i;
    return (arr[o] * (1 - u) + arr[o + 1] * u) * (1 - v) + (arr[o + n] * (1 - u) + arr[o + n + 1] * u) * v;
  };
  let grid = () => 0;
  if (H) {
    const n = H.n, st = H.step;
    let a = new Float32Array(n * n), b = new Float32Array(n * n);
    for (let i = 0; i < n * n; i++) a[i] = H.min + H.d[i] * H.q;
    for (let pass = 0; pass < 2; pass++) {
      for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
        let sum = 0, c = 0;
        for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) { const x = i + di, y = j + dj; if (x >= 0 && y >= 0 && x < n && y < n) { sum += a[y * n + x]; c++; } }
        b[j * n + i] = sum / c;
      }
      [a, b] = [b, a];
    }
    const base = bil(a, n, (n - 1) / 2, (n - 1) / 2);
    grid = (x, y) => (bil(a, n, (x + half) / st, (y + half) / st) - base) * exaggerate;
  }
  const stroke = (pts, w, depth, fall) => {
    for (let k = 0; k < pts.length - 1; k++) {
      const [ax, ay] = pts[k], [bx, by] = pts[k + 1], R = w / 2 + fall;
      const i0 = Math.max(0, Math.floor((Math.min(ax, bx) - R + half) / cs)), i1 = Math.min(cn - 1, Math.ceil((Math.max(ax, bx) + R + half) / cs));
      const j0 = Math.max(0, Math.floor((Math.min(ay, by) - R + half) / cs)), j1 = Math.min(cn - 1, Math.ceil((Math.max(ay, by) + R + half) / cs));
      for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
        const d = segDist(-half + i * cs, -half + j * cs, ax, ay, bx, by);
        if (d >= R) continue;
        const t = d < w / 2 ? 1 : 1 - (d - w / 2) / fall, prof = t * t * (3 - 2 * t);
        const o = j * cn + i; if (depth * prof > cut[o]) cut[o] = depth * prof;
      }
    }
  };
  for (const l of scene.waterLines || []) stroke(l.p, l.w + 1, 1.5, 6);
  for (const poly of [...(scene.water || []), ...(scene.pools || [])]) for (const ring of poly) {
    stroke(ring, 1, 0.9, 3);
    let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    for (const [x, y] of ring) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    for (let y = y0; y <= y1; y += cs) for (let x = x0; x <= x1; x += cs) if (insideRing(ring, x, y)) { const o = Math.round((y + half) / cs) * cn + Math.round((x + half) / cs); if (o >= 0 && o < cut.length) cut[o] = Math.max(cut[o], 1.2); }
  }
  for (const l of scene.lines) if (l.k !== "trail") stroke(l.p, l.w, 0.12, 1.5);
  const at0 = (x, y) => grid(x, y) - bil(cut, cn, (x + half) / cs, (y + half) / cs);
  if (!area) return { at: at0, flat: !H, carve: stroke };
  // Beyond the wall the ground falls away in rough cliffs to the wild land far below.
  let rin = 1e9;
  for (let i = 0; i < area.length; i++) rin = Math.min(rin, segDist(0, 0, ...area[i], ...area[(i + 1) % area.length]));
  const at = (x, y) => {
    const h = at0(x, y);
    if (Math.hypot(x, y) < rin - 8) return h;
    const d = edgeDist(area, x, y);
    if (d > -5) return h;
    // Broken ground: the edge wanders in and out, and the face drops in ledges (strata), not as
    // one smooth wall.
    const n1 = Math.sin(x * 0.031 + y * 0.017) * Math.sin(y * 0.027 - x * 0.013), n2 = (vnoise2(x * 0.06 + 1, y * 0.055 + 2) - 0.5) * 2;
    const u = Math.max(0, -d - 5 + n1 * 10 + n2 * 4), k = Math.min(1, u / 60);
    // Beds dip across the face and gullies cut through them, so the ledges never ring the
    // plateau as level stripes.
    const dip = Math.sin(x * 0.0041 + y * 0.0027) * 0.9 + Math.sin(y * 0.011 - x * 0.007) * 0.35;
    const gully = smooth01(0.55, 0.85, Math.sin(x * 0.057 + y * 0.021 + n1 * 2) * Math.sin(y * 0.049 - x * 0.033) * 0.5 + 0.5);
    const s = k * 5 + dip + n2 * 0.3, f = s - Math.floor(s), step = (Math.floor(s) - dip + lerp(smooth01(0.5, 1, f), f, gully)) / 5;
    const prof = clamp(step * 0.7 + k * 0.3, 0, 1), sm = smooth01(0, 0.08, k) * prof;
    // Value noise, not crossed sines: sines make a regular grid of bumps that reads on the face
    // as straight vertical and horizontal lines.
    const rough = ((vnoise2(x * 0.045 + y * 0.012, y * 0.05 - x * 0.01) - 0.5) * 1.6 + (vnoise2(x * 0.17 + 3.1, y * 0.15 - x * 0.06) - 0.5) * 0.9 + (vnoise2(x * 0.43 - y * 0.2, y * 0.39 + 5.7) - 0.5) * 0.4) * 6;
    // Past the foot the ground keeps sinking, under the wild land, so it never shows as a shelf.
    return h - sm * (150 + rough * 2) - Math.min(u, 4) * 0.6 + rough * sm - Math.min(140, Math.max(0, u - 58) * 1.5);
  };
  return { at, flat: !H, floor: -150, carve: stroke };
}

function vnoise2(x, y) {
  const h = (i, j) => { const s = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return s - Math.floor(s); };
  const i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j, su = u * u * (3 - 2 * u), sv = v * v * (3 - 2 * v);
  return (h(i, j) * (1 - su) + h(i + 1, j) * su) * (1 - sv) + (h(i, j + 1) * (1 - su) + h(i + 1, j + 1) * su) * sv;
}
const smooth01 = (a, b, v) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };

// ---- generated pictures ------------------------------------------------------------------------
function canvas(w, h = w) { const c = document.createElement("canvas"); c.width = w; c.height = h; return c; }
function tex(img, { repeat = true, srgb = true, aniso = 8 } = {}) {
  const t = img instanceof HTMLCanvasElement ? new THREE.CanvasTexture(img) : new THREE.Texture(img);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = aniso; t.needsUpdate = true;
  return t;
}

/// Smooth noise that repeats every `n` pixels, three sizes in three channels.
export function noiseCanvas(n = 256, seed = 9) {
  const c = canvas(n), x = c.getContext("2d"), im = x.createImageData(n, n), r = rng(seed);
  const layer = (cells) => {
    const g = new Float32Array(cells * cells);
    for (let i = 0; i < g.length; i++) g[i] = r();
    return (px, py) => {
      const fx = (px / n) * cells, fy = (py / n) * cells, x0 = Math.floor(fx), y0 = Math.floor(fy), u = fx - x0, v = fy - y0;
      const at = (i, j) => g[((j % cells + cells) % cells) * cells + ((i % cells + cells) % cells)];
      const su = u * u * (3 - 2 * u), sv = v * v * (3 - 2 * v);
      return lerp(lerp(at(x0, y0), at(x0 + 1, y0), su), lerp(at(x0, y0 + 1), at(x0 + 1, y0 + 1), su), sv);
    };
  };
  const L = [[layer(4), layer(8), layer(16)], [layer(8), layer(16), layer(32)], [layer(16), layer(32), layer(64)]];
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const o = (j * n + i) * 4;
    for (let ch = 0; ch < 3; ch++) { const [a, b, cc] = L[ch]; im.data[o + ch] = clamp((a(i, j) * 0.55 + b(i, j) * 0.3 + cc(i, j) * 0.15) * 255, 0, 255); }
    im.data[o + 3] = 255;
  }
  x.putImageData(im, 0, 0);
  return c;
}

/// Clumps of leaves, light on top and dark beneath, repeating: the fine grain of a crown.
function leafCanvas(n = 256) {
  const c = canvas(n), x = c.getContext("2d"), r = rng(41);
  x.fillStyle = "#6e6e6e"; x.fillRect(0, 0, n, n);
  for (let i = 0; i < 1500; i++) {
    const px = r() * n, py = r() * n, s = 5 + r() * 14, v = r();
    for (const [ox, oy] of [[0, 0], [n, 0], [-n, 0], [0, n], [0, -n]]) {
      const g = x.createRadialGradient(px + ox - s * 0.3, py + oy - s * 0.35, 0, px + ox, py + oy, s);
      const hi = 120 + v * 120;
      g.addColorStop(0, `rgba(${hi},${hi},${hi},0.9)`); g.addColorStop(0.7, `rgba(${hi * 0.55},${hi * 0.55},${hi * 0.55},0.7)`); g.addColorStop(1, "rgba(20,20,20,0)");
      x.fillStyle = g; x.beginPath(); x.ellipse(px + ox, py + oy, s, s * 0.8, r() * 3, 0, 7); x.fill();
    }
  }
  return c;
}

/// A wall, two bays wide and two storeys high (6.4 m by 6.4 m), in one of three ways of building:
/// a door and window below, windows above. Window panes are marked in the alpha for night light.
// Where wallCanvas paints its windows and doors, as fractions of the 6.4 m picture (x across,
// y up from the foot, w and h size), so real shutters and hoods can be put on them.
const OPENINGS = (() => {
  const W = 512, f = (cx, cy, w, h, o = {}) => ({ x: cx / W, y: 1 - cy / W, w: w / W, h: h / W, ...o });
  const door = (cx, w, h) => ({ x: cx / W, y: h / 2 / W, w: w / W, h: h / W, door: true });
  return {
    timber: [f(66, 88, 48, 56), f(320, 88, 48, 56), f(192, 214, 44, 46), f(448, 214, 44, 46), f(66, 344, 48, 56), f(448, 344, 48, 56), door(260, 46, 150)],
    stone: [f(128, 110, 34, 64, { arch: true }), f(384, 110, 34, 64, { arch: true }), f(100, 370, 34, 64, { arch: true }), door(330, 52, 150)],
    plank: [f(150, 100, 40, 40), f(400, 110, 40, 40), f(120, 360, 40, 40), door(330, 60, 160)],
  };
})();

function wallCanvas(kind, art) {
  const W = 512, H = 512, c = canvas(W, H), x = c.getContext("2d"), r = rng(kind.length * 7 + 3);
  const tile = (img, w, h, alpha = 1) => {
    if (!img) return;
    x.globalAlpha = alpha;
    for (let yy = 0; yy < H; yy += h) for (let xx = 0; xx < W; xx += w) x.drawImage(img, xx, yy, w, h);
    x.globalAlpha = 1;
  };
  const panes = [];
  const window = (cx, cy, w, h, arch = false) => {
    x.fillStyle = "rgba(38,28,20,0.95)"; x.fillRect(cx - w / 2 - 4, cy - h / 2 - 4, w + 8, h + 8);
    x.fillStyle = "#0e0c0b";
    x.beginPath();
    if (arch) { x.moveTo(cx - w / 2, cy + h / 2); x.lineTo(cx - w / 2, cy - h / 2 + w / 2); x.arc(cx, cy - h / 2 + w / 2, w / 2, Math.PI, 0); x.lineTo(cx + w / 2, cy + h / 2); }
    else x.rect(cx - w / 2, cy - h / 2, w, h);
    x.fill();
    x.fillStyle = "rgba(70,52,36,0.9)"; x.fillRect(cx - 1.5, cy - h / 2, 3, h); x.fillRect(cx - w / 2, cy - 1.5, w, 3);
    x.fillStyle = "rgba(150,140,120,0.55)"; x.fillRect(cx - w / 2 - 6, cy + h / 2 + 2, w + 12, 5);
    if (!arch && r() < 0.7) {
      const sc = ["#3f5a4a", "#5a3f30", "#44505e", "#6a5a3a", "#4a3a2a"][Math.floor(r() * 5)];
      x.fillStyle = sc; x.fillRect(cx - w / 2 - 4 - w * 0.48, cy - h / 2 - 2, w * 0.46, h + 4); x.fillRect(cx + w / 2 + 4, cy - h / 2 - 2, w * 0.46, h + 4);
      x.fillStyle = "rgba(0,0,0,0.25)"; for (const ox of [cx - w / 2 - 4 - w * 0.48, cx + w / 2 + 4]) for (let k = 1; k < 4; k++) x.fillRect(ox, cy - h / 2 + (k * h) / 4, w * 0.46, 2);
    }
    panes.push([cx, cy, w, h, arch]);
  };
  const door = (cx, w, h) => {
    x.fillStyle = "rgba(38,28,20,0.95)"; x.fillRect(cx - w / 2 - 4, H - h - 4, w + 8, h + 4);
    x.fillStyle = "#4a3424"; x.fillRect(cx - w / 2, H - h, w, h);
    x.fillStyle = "rgba(0,0,0,0.3)"; for (let k = 1; k < 4; k++) x.fillRect(cx - w / 2 + (k * w) / 4, H - h, 2, h);
    x.fillStyle = "#1c1814"; x.fillRect(cx + w / 4, H - h / 2, 4, 4);
  };
  // Storeys: y0 is the top of each 256-pixel storey; the ground storey is the lower one.
  if (kind === "timber") {
    x.fillStyle = "#e9e2d2"; x.fillRect(0, 0, W, H);
    tile(art.plaster, 256, 256, 0.75);
    for (let i = 0; i < 1800; i++) { x.fillStyle = `rgba(${80 + r() * 50},${62 + r() * 40},${40 + r() * 30},${r() * 0.08})`; x.fillRect(r() * W, r() * H, 3 + r() * 30, 2 + r() * 12); }
    const beam = (x0, y0, x1, y1, w) => { x.strokeStyle = "#2e2219"; x.lineWidth = w; x.beginPath(); x.moveTo(x0, y0); x.lineTo(x1, y1); x.stroke(); };
    for (const y0 of [0, 256]) {
      for (const px of [5, 128, 256, 384, 507]) beam(px, y0, px, y0 + 256, 10);
      beam(0, y0 + 5, W, y0 + 5, 11); beam(0, y0 + 168, W, y0 + 168, 9); beam(0, y0 + 251, W, y0 + 251, 11);
      const flip = y0 ? 1 : -1;
      for (const [a, b] of [[5, 128], [256, 384]]) beam(flip > 0 ? a : b, y0 + 168, flip > 0 ? b : a, y0 + 8, 7);
      for (const [a, b] of [[128, 256], [507, 384]]) beam(a, y0 + 168, b, y0 + 8, 7);
    }
    if (art.wood) { x.save(); x.globalCompositeOperation = "multiply"; x.globalAlpha = 0.35; tile(art.wood, 128, 128); x.restore(); }
    window(66, 88, 48, 56); window(320, 88, 48, 56); window(192, 214, 44, 46); window(448, 214, 44, 46);
    window(66, 344, 48, 56); window(448, 344, 48, 56); door(260, 46, 150);
  } else if (kind === "stone") {
    x.fillStyle = "#b8ab98"; x.fillRect(0, 0, W, H);
    tile(art.stone, 256, 256);
    window(128, 110, 34, 64, true); window(384, 110, 34, 64, true);
    window(100, 370, 34, 64, true); door(330, 52, 150);
  } else {
    x.fillStyle = "#7a6650"; x.fillRect(0, 0, W, H);
    if (art.wood) { x.save(); x.translate(W, 0); x.rotate(Math.PI / 2); for (let yy = 0; yy < W; yy += 256) for (let xx = 0; xx < H + 256; xx += 256) x.drawImage(art.wood, xx - 128, yy, 256, 256); x.restore(); }
    x.fillStyle = "rgba(255,235,200,0.16)"; x.fillRect(0, 0, W, H);
    window(150, 100, 40, 40); window(400, 110, 40, 40); window(120, 360, 40, 40); door(330, 60, 160);
  }
  // Weather: streaks down from the eaves, splash and damp darker toward the ground.
  for (let i = 0; i < 120; i++) {
    const px = r() * W, w = 4 + r() * 26, y0 = r() < 0.5 ? 0 : 256, g = x.createLinearGradient(0, y0, 0, y0 + 60 + r() * 120);
    g.addColorStop(0, `rgba(40,30,20,${0.08 + r() * 0.15})`); g.addColorStop(1, "rgba(40,30,20,0)");
    x.fillStyle = g; x.fillRect(px, y0, w, 200);
  }
  const damp = x.createLinearGradient(0, H - 90, 0, H);
  damp.addColorStop(0, "rgba(40,32,22,0)"); damp.addColorStop(1, "rgba(40,32,22,0.35)");
  x.fillStyle = damp; x.fillRect(0, H - 90, W, 90);
  // The panes let light out at night: marked in the picture's alpha.
  x.save(); x.globalCompositeOperation = "destination-out"; x.fillStyle = "rgba(0,0,0,0.55)";
  for (const [cx, cy, w, h, arch] of panes) {
    x.beginPath();
    if (arch) { x.moveTo(cx - w / 2, cy + h / 2); x.lineTo(cx - w / 2, cy - h / 2 + w / 2); x.arc(cx, cy - h / 2 + w / 2, w / 2, Math.PI, 0); x.lineTo(cx + w / 2, cy + h / 2); }
    else x.rect(cx - w / 2 + 2, cy - h / 2 + 2, w - 4, h - 4);
    x.fill();
  }
  x.restore();
  return c;
}

/// Plain dark oak, for eave boards, door frames and the like.
function trimCanvas(art) {
  const c = canvas(256), x = c.getContext("2d");
  x.fillStyle = "#6a5440"; x.fillRect(0, 0, 256, 256);
  if (art.wood) x.drawImage(art.wood, 0, 0, 256, 256);
  return c;
}

/// The sky, painted small: it lights everything softly and shows in puddles and water.
function skyCanvas(sunAz, sunEl) {
  const W = 256, H = 128, c = canvas(W, H), x = c.getContext("2d");
  const col = (h) => `#${new THREE.Color(h).getHexString()}`;
  const g = x.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, col(LIGHT.sky)); g.addColorStop(0.42, col(0xd8c6a8)); g.addColorStop(0.5, col(LIGHT.horizon)); g.addColorStop(0.52, col(0x8a7558)); g.addColorStop(1, col(LIGHT.below));
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  // The sun's glow: equirectangular, so u is the compass bearing measured as three.js does.
  const u = ((((-sunAz + 90) / 360) % 1) + 1) % 1, v = 0.5 - sunEl / 180;
  for (const ox of [-W, 0, W]) {
    const sg = x.createRadialGradient(u * W + ox, v * H, 0, u * W + ox, v * H, W * 0.22);
    sg.addColorStop(0, "rgba(255,236,190,1)"); sg.addColorStop(0.08, "rgba(255,214,150,0.85)"); sg.addColorStop(1, "rgba(255,190,120,0)");
    x.fillStyle = sg; x.fillRect(0, 0, W, H);
  }
  return c;
}

// ---- collecting triangles ----------------------------------------------------------------------
class Tris {
  constructor() { this.pos = []; this.nor = []; this.uv = []; this.col = []; }
  get count() { return this.pos.length / 9; }
  tri(a, b, c, n, ua, ub, uc, ca, cb = ca, cc = ca) {
    const ex = b[0] - a[0], ey = b[1] - a[1], ez = b[2] - a[2], fx = c[0] - a[0], fy = c[1] - a[1], fz = c[2] - a[2];
    let nx = ey * fz - ez * fy, ny = ez * fx - ex * fz, nz = ex * fy - ey * fx;
    if (!n) { const l = Math.hypot(nx, ny, nz) || 1; n = [nx / l, ny / l, nz / l]; if (n[1] < -0.01) n = n.map((v) => -v); }
    if (nx * n[0] + ny * n[1] + nz * n[2] < 0) { [b, c] = [c, b]; [ub, uc] = [uc, ub]; [cb, cc] = [cc, cb]; }
    this.pos.push(...a, ...b, ...c); this.nor.push(...n, ...n, ...n); this.uv.push(...ua, ...ub, ...uc); this.col.push(...ca, ...cb, ...cc);
  }
  quad(a, b, c, d, n, ua, ub, uc, ud, ca, cb = ca, cc = ca, cd = ca) { this.tri(a, b, c, n, ua, ub, uc, ca, cb, cc); this.tri(a, c, d, n, ua, uc, ud, ca, cc, cd); }
  /// A box standing on the ground or on anything: centre x,y (metres), base height, size, turn.
  box(x, y, h0, h1, sx, sy, ang, col, top = col, uvScale = 1) {
    const ux = Math.cos(ang), uy = Math.sin(ang), vx = -uy, vy = ux;
    const at = (s, t, h) => P(x + ux * s + vx * t, y + uy * s + vy * t, h);
    const cs = [[-sx, -sy], [sx, -sy], [sx, sy], [-sx, sy]];
    for (let i = 0; i < 4; i++) {
      const [s0, t0] = cs[i], [s1, t1] = cs[(i + 1) % 4], mx = (s0 + s1) / 2, my = (t0 + t1) / 2, ml = Math.hypot(mx, my);
      const n = [(ux * mx + vx * my) / ml, 0, -(uy * mx + vy * my) / ml], L = Math.hypot(s1 - s0, t1 - t0) / uvScale, Hh = (h1 - h0) / uvScale;
      this.quad(at(s0, t0, h0), at(s1, t1, h0), at(s1, t1, h1), at(s0, t0, h1), n, [0, 0], [L, 0], [L, Hh], [0, Hh], mul3(col, 0.8), mul3(col, 0.8), col, col);
    }
    this.quad(at(-sx, -sy, h1), at(sx, -sy, h1), at(sx, sy, h1), at(-sx, sy, h1), [0, 1, 0], [0, 0], [2 * sx / uvScale, 0], [2 * sx / uvScale, 2 * sy / uvScale], [0, 2 * sy / uvScale], top);
  }
  geometry() {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(this.pos, 3));
    g.setAttribute("normal", new THREE.Float32BufferAttribute(this.nor, 3));
    g.setAttribute("uv", new THREE.Float32BufferAttribute(this.uv, 2));
    g.setAttribute("color", new THREE.Float32BufferAttribute(this.col, 3));
    return g;
  }
  mesh(material) {
    const m = new THREE.Mesh(this.geometry(), material);
    m.castShadow = m.receiveShadow = true;
    return m;
  }
}

// ---- shader pieces -----------------------------------------------------------------------------
// Every material here gets the world position, so weathering can be laid on by place, not by
// texture coordinates, and stays put whatever the mesh.
const WORLD_VERT = ["#include <common>", "#include <common>\nvarying vec3 vWorld; varying vec3 vWorldN;"];
const WORLD_POS = ["#include <project_vertex>", `#include <project_vertex>
  { vec4 wp = vec4(transformed, 1.0);
    vec3 wn = objectNormal;
  #ifdef USE_INSTANCING
    wp = instanceMatrix * wp; wn = mat3(instanceMatrix) * wn;
  #endif
    vWorld = (modelMatrix * wp).xyz; vWorldN = normalize(mat3(modelMatrix) * wn); }`];
function patch(mat, uniforms, frag, key) {
  mat.customProgramCacheKey = () => key;
  mat.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, uniforms);
    s.vertexShader = s.vertexShader.replace(...WORLD_VERT).replace(WORLD_POS[0], mat.isMeshBasicMaterial ? WORLD_POS[1].replace("objectNormal", "vec3(0.0, 1.0, 0.0)") : WORLD_POS[1]);
    if (frag.vhead) s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\n" + frag.vhead);
    if (frag.vertex) s.vertexShader = s.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\n" + frag.vertex);
    s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec3 vWorld; varying vec3 vWorldN;\n" + (frag.head || ""));
    for (const [at, code] of Object.entries(frag)) {
      if (at === "head" || at === "vhead" || at === "vertex") continue;
      if (at[0] === "=") s.fragmentShader = s.fragmentShader.replace(`#include <${at.slice(1)}>`, code);
      else s.fragmentShader = s.fragmentShader.replace(`#include <${at}>`, `#include <${at}>\n${code}`);
    }
  };
  return mat;
}

/// Sampling that never shows its repeat: the picture is read twice at offsets that change
/// slowly over the world, and blended where they meet (after Quilez's "texture repetition").
export const NO_TILE = `
  vec4 noTile(sampler2D t, vec2 uv, vec2 w, float scale) {
    float k = texture2D(tNoise, w / scale).r * 8.0;
    float i = floor(k), f = fract(k);
    vec2 oa = sin(vec2(3.0, 7.0) * i), ob = sin(vec2(3.0, 7.0) * (i + 1.0));
    vec2 dx = dFdx(uv), dy = dFdy(uv);
    vec4 a = textureGrad(t, uv + oa, dx, dy), b = textureGrad(t, uv + ob, dx, dy);
    return mix(a, b, smoothstep(0.2, 0.8, f - 0.1 * dot(a.rgb - b.rgb, vec3(1.0))));
  }`;

/// Stain and wear on walls and roofs: grime blotches, damp, and on roofs moss, soot and odd
/// tiles. Walls light their windows at night; everything darkens and shines a little when wet.
function weathered(mat, noiseTex, { roof = false, tiles = 8, key, windows = false, U = {}, noTile = false }) {
  return patch(mat, { tNoise: { value: noiseTex }, ...U }, {
    head: "uniform sampler2D tNoise; uniform float uNight, uWet; float gWin; float gThatch = 0.0;" + NO_TILE,
    // (With noTile the picture is read here in place of three's own map chunk, and the wear
    // below follows it in the same replacement.)
    [noTile ? "=map_fragment" : "map_fragment"]: (noTile ? `
      #ifdef USE_MAP
        vec4 sampledDiffuseColor = noTile(map, vMapUv, vWorld.xz + vWorld.y, 41.0);
        diffuseColor *= sampledDiffuseColor;
      #endif
      ` : "") + `{
      float n1 = texture2D(tNoise, vWorld.xz / 29.0 + vWorld.y / 53.0).r;
      float n2 = texture2D(tNoise, vWorld.xz / 6.1 + vec2(vWorld.y / 9.0, 0.0)).g;
      float n3 = texture2D(tNoise, vWorld.xz / 1.7 + vec2(0.0, vWorld.y / 2.3)).b;
      float grime = smoothstep(0.38, 0.8, n1 * 0.65 + n2 * 0.45 + n3 * 0.1);
      diffuseColor.rgb *= mix(vec3(1.0), vec3(0.6, 0.55, 0.48), grime * ${roof ? "0.55" : "0.6"});
      gWin = 0.0;
      ${windows ? `
      #ifdef USE_MAP
      gWin = 1.0 - texture2D(map, vMapUv).a;
      #endif` : ""}
      ${roof ? `
      #ifdef USE_MAP
      vec2 tc = floor(vMapUv * ${tiles.toFixed(1)});
      float th = fract(sin(dot(tc, vec2(12.9898, 78.233))) * 43758.5453);
      diffuseColor.rgb *= 0.74 + 0.46 * th;
      // A few replaced tiles, brighter and redder; a few missing, dark.
      float odd = fract(sin(dot(tc, vec2(39.3468, 11.135))) * 43758.5453);
      diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.35, 1.05, 0.85), step(0.985, odd));
      diffuseColor.rgb *= 1.0 - 0.75 * step(0.996, odd);
      #endif
      // Patches of relaid roof: newer, cleaner tiles in blocks.
      float relaid = smoothstep(0.7, 0.74, texture2D(tNoise, floor(vWorld.xz / 1.6) / 37.0 + vec2(vWorld.y * 0.01, 0.0)).r);
      diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.12, 1.0, 0.94), relaid * 0.8);
      // Moss gathers on the shaded north slopes and low on the roof.
      float moss = smoothstep(0.56, 0.82, n2 * 0.7 + n3 * 0.35 + n1 * 0.2 + smoothstep(0.0, 0.6, -vWorldN.z) * 0.18);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.045, 0.052, 0.022) * (0.7 + n3 * 0.6), moss * 0.45);
      // Lichen: pale grey-gold spots; rain streaks running down the slope.
      // (Small spots a hand across, gathered where a larger term allows, not big pale blotches.)
      float lich = smoothstep(0.7, 0.78, texture2D(tNoise, vWorld.xz / 0.42 + vWorld.y * 0.13).g) * smoothstep(0.45, 0.65, n2);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.17, 0.16, 0.12), lich * 0.35);
      #ifdef USE_MAP
      // (Offset per roof face, not by height: a height offset shears the streaks into long
      // diagonal stripes across the slope.)
      float runR = texture2D(tNoise, vec2(vMapUv.x * 0.9, vMapUv.y * 0.04) + vec2(vWorldN.x * 3.1 + vWorldN.z * 1.7, vWorldN.z * 0.9)).r;
      diffuseColor.rgb *= mix(1.05, 0.78, smoothstep(0.48, 0.7, runR) * smoothstep(0.3, 0.6, n1 + n2 * 0.4));
      #endif
      float soot = smoothstep(0.7, 0.95, n1 * 0.6 + n2 * 0.5);
      diffuseColor.rgb *= 1.0 - soot * 0.35;
      // From far up the fine wear averages into a dull dark mass: lift and vary roofs with
      // distance (per roof face), so streets of roofs still read from the whole-plateau view.
      { float fd = smoothstep(220.0, 900.0, distance(vWorld, cameraPosition));
        float fv = fract(sin(dot(floor(vWorld.xz / 7.0), vec2(41.3, 17.9))) * 4375.85);
        diffuseColor.rgb *= 1.0 + fd * (0.35 + 0.3 * fv); }` : `
      diffuseColor.rgb *= mix(0.86, 1.08, n3);`}
      diffuseColor.rgb *= 1.0 - uWet * ${roof ? "0.3" : "0.18"};
    }`,
    ...(roof ? {
      color_fragment: `
      #if defined(USE_COLOR) && defined(USE_MAP)
      gThatch = step(5.0, vColor.r);
      ${key === "slate" ? `
      // Slate is dark and cool, whatever the warm light does to it.
      { float l = dot(diffuseColor.rgb, vec3(0.3, 0.59, 0.11)); diffuseColor.rgb = mix(vec3(l) * vec3(0.78, 0.85, 1.0), diffuseColor.rgb, 0.25) * 0.62; }
      if (step(5.0, vColor.r) < 0.5) {
        // Big slate roofs never read as one sheet: courses of differing slate (by the metre, so it
        // survives the distance), patches re-slated in a bluer or browner slate, slipped and
        // missing slates in small dark groups, moss and gold lichen on the north slope.
        vec2 rm = vMapUv * 2.2;
        float crs = floor(rm.y / 0.9), ch = fract(sin(crs * 17.13 + floor(rm.x / 13.0) * 3.7) * 43758.5);
        diffuseColor.rgb *= 0.8 + 0.36 * ch;
        // Runs down the slope a metre or two wide, and damp low on the roof by the eave.
        float run = fract(sin(floor(rm.x / 1.3 + texture2D(tNoise, rm / 37.0).r * 2.0) * 31.7) * 43758.5);
        diffuseColor.rgb *= mix(1.0, 0.72 + 0.5 * run, 0.6) * mix(0.72, 1.0, smoothstep(0.0, 5.0, rm.y));
        vec2 pc = floor(rm / vec2(3.1, 1.8)), ph = fract(sin(vec2(dot(pc, vec2(12.9, 78.2)), dot(pc, vec2(39.3, 11.1)))) * 43758.5);
        float patchS = step(0.74, ph.x) * smoothstep(0.0, 0.25, min(fract(rm.x / 3.1), 1.0 - fract(rm.x / 3.1)) * 3.1) ;
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * mix(vec3(0.95, 1.02, 1.18), vec3(1.15, 1.0, 0.86), ph.y), patchS * 0.8);
        vec2 sc = floor(rm / vec2(0.55, 0.32)), sh2 = fract(sin(vec2(dot(sc, vec2(27.1, 61.7)), dot(sc, vec2(91.3, 17.9)))) * 43758.5);
        float grp = step(0.93, fract(sin(dot(floor(rm / 2.4), vec2(5.1, 9.7))) * 43758.5));
        diffuseColor.rgb *= 1.0 - step(0.82, sh2.x) * grp * 0.75 - step(0.997, sh2.y) * 0.6;
        float north = smoothstep(-0.1, 0.6, -vWorldN.z);
        float mossN = smoothstep(0.55, 0.95, texture2D(tNoise, vWorld.xz / 5.3).g * 0.6 + texture2D(tNoise, vWorld.xz / 1.3).b * 0.4 + north * 0.2 - rm.y * 0.02);
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.7, 0.78, 0.55), mossN * north * 0.6);
      }` : ""}
      if (gThatch > 0.5) {
        // Thatch: long straw laid in courses, golden-grey when fresh, grey-brown with age,
        // re-laid patches, moss and rot low on the roof, a thick dark edge at the eave.
        vec2 tu = vMapUv * 2.2;
        float fw = fwidth(tu.y);
        float strand = texture2D(tNoise, vec2(tu.x * 1.7, tu.y * 0.08) + vWorld.xz * 0.01).r;
        float course = mix(smoothstep(0.0, 0.3, fract(tu.y / 0.42)), 0.85, smoothstep(0.05, 0.2, fw));
        float age = texture2D(tNoise, vWorld.xz / 27.0 + 0.4).g;
        vec3 th = mix(vec3(0.2, 0.15, 0.09), vec3(0.095, 0.083, 0.064), smoothstep(0.36, 0.62, age));
        th *= (0.72 + 0.5 * strand) * mix(0.8, 1.0, course);
        // Rain has run down it in dark streaks; the straw lies in long combed bands.
        // (Offset by place, not by the vertex shade: the shade differs per roof segment, and as an
        // offset it cut the streaks into blocks.)
        float runs = texture2D(tNoise, vec2(tu.x * 0.45, tu.y * 0.035) + vWorld.xz * 0.003).g, runs2 = texture2D(tNoise, vec2(tu.x * 0.11, tu.y * 0.012) + vWorld.xz * 0.001).r;
        th *= mix(1.15, 0.6, smoothstep(0.42, 0.68, runs)) * mix(1.15, 0.55, smoothstep(0.4, 0.7, runs2));
        th *= 0.86 + 0.28 * texture2D(tNoise, vWorld.xz / 2.9 + vWorld.y * 0.1).r;
        th *= 0.88 + 0.24 * texture2D(tNoise, vec2(tu.x * 0.12, tu.y * 0.6) + 0.3).b;
        // Close up: single straws and bundles running down the slope, each course of bundles
        // ending in a shaded butt edge. (Faded to their mean where they would shimmer.)
        { float sx = tu.x * 130.0 + texture2D(tNoise, vec2(tu.x * 0.4, tu.y * 0.06)).r * 24.0;
          float cid = floor(tu.y / 0.42), sh = fract(sin(floor(sx) * 91.3 + cid * 17.1) * 43758.5);
          float bx = tu.x * 24.0 + texture2D(tNoise, vec2(tu.x * 0.2, tu.y * 0.03) + 0.5).g * 6.0, bh = fract(sin(floor(bx) * 37.7 + cid * 5.3) * 43758.5);
          float fine = 1.0 - smoothstep(0.25, 0.8, fwidth(sx));
          float cf = fract(tu.y / 0.42);
          float butt = smoothstep(0.0, 0.12, cf) * (0.8 + 0.2 * smoothstep(0.6, 1.0, cf));
          th *= mix(1.0, (0.72 + 0.56 * sh) * (0.85 + 0.3 * bh) * mix(0.55, 1.0, butt), fine); }
        float pn = texture2D(tNoise, vWorld.xz / 8.0 + vec2(0.2, vWorld.y * 0.05)).b;
        th = mix(th, th * vec3(1.35, 1.25, 1.05), smoothstep(0.6, 0.85, pn) * 0.5);
        float lowR = 1.0 - smoothstep(0.0, 2.8, tu.y);
        float mossT = smoothstep(0.5, 0.95, texture2D(tNoise, vWorld.xz / 3.7).g * 0.8 + texture2D(tNoise, vWorld.xz / 0.9).b * 0.2 + lowR * 0.3);
        th = mix(th, vec3(0.05, 0.058, 0.025), mossT * 0.4);
        th *= mix(0.55, 1.0, smoothstep(0.0, 0.5, tu.y));
        diffuseColor.rgb = th * mix(1.0, vColor.g, 0.5) * (1.0 - uWet * 0.3);
      }
      #endif`,
      normal_fragment_maps: "if (gThatch > 0.5) normal = normalize(mix(normal, nonPerturbedNormal, 0.9));",
      roughnessmap_fragment: "roughnessFactor *= 1.0 - uWet * 0.45; roughnessFactor = mix(roughnessFactor, 0.97, gThatch);",
    } : { roughnessmap_fragment: "roughnessFactor *= 1.0 - uWet * 0.45;" }),
    emissivemap_fragment: windows ? `{
      vec2 cell = floor(vMapUv * vec2(4.0, 2.0)) + floor(vWorld.xz / 5.0);
      float on = step(0.35, fract(sin(dot(cell, vec2(17.1, 91.7))) * 43758.5453));
      totalEmissiveRadiance += vec3(1.0, 0.58, 0.24) * smoothstep(0.2, 0.5, gWin) * on * uNight * 2.6;
    }` : "",
  }, key + (noTile ? "-nt" : "") + (windows ? "-w" : ""));
}

// ---- the edge of the world -----------------------------------------------------------------------
/// The play area: the scene's own boundary polygon if it has one, otherwise a rounded square
/// a little inside the fetched ground, counter-clockwise, as [[x, y], ...] (not closed).
export function playArea(scene, given) {
  const poly = given || scene.boundary;
  if (poly && poly.length > 2) return ringArea([...poly, poly[0]]) < 0 ? [...poly].reverse() : poly.slice();
  const R = scene.half - 58, n = 4.2, out = [];
  for (let i = 0; i < 112; i++) {
    const a = (i / 112) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a);
    const r = R / Math.pow(Math.abs(c) ** n + Math.abs(s) ** n, 1 / n);
    out.push([Math.round(c * r * 10) / 10, Math.round(s * r * 10) / 10]);
  }
  return out;
}
/// Signed distance to the edge of a polygon: positive inside.
export function edgeDist(poly, x, y) {
  let d = 1e9, inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j];
    if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
    d = Math.min(d, segDist(x, y, xi, yi, xj, yj));
  }
  return inside ? d : -d;
}

// ---- the town ----------------------------------------------------------------------------------
/// Road edits ({ line index: { w, k: "water", del } }) laid over a scene, before anything is built.
/// Every line keeps its index in the original scene as `i`.
/// Things the visitor drew (drawn: [{ k: "road" | "river" | "lake" | "wall", p: [[x, y], ...], w }])
/// join the scene the same way: roads and rivers as lines, lakes as water. Walls are built later.
export function withRoadEdits(scene, roads = {}, drawn = []) {
  const lines = [], waterLines = (scene.waterLines || []).map((l) => ({ ...l })), water = [...(scene.water || [])];
  const one = (l, i) => {
    const e = roads[i];
    if (e?.del) return;
    if (e?.k === "water") { waterLines.push({ p: l.p, w: Math.max(2.5, (e.w ?? l.w) * 0.7), i }); return; }
    lines.push({ ...l, w: e?.w ?? l.w, i });
  };
  scene.lines.forEach(one);
  drawn.forEach((d, j) => {
    if (!d?.p || d.p.length < 2) return;
    if (d.k === "road") one({ k: "road", w: d.w || 5, p: d.p, drawn: j }, `d${j}`);
    else if (d.k === "river") waterLines.push({ p: d.p, w: d.w || 6, i: `d${j}`, drawn: j });
    else if (d.k === "lake" && d.p.length > 2) water.push([[...d.p, d.p[0]]]);
  });
  // Modern footways mapped beside a street (pavements) have no place in an old town: a path
  // that runs alongside a road for most of its length is folded into the road.
  const streets = lines.filter((l) => l.k !== "trail").map((l) => {
    let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    for (const [x, y] of l.p) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    return { l, x0, y0, x1, y1, m: l.w / 2 + 8 };
  });
  const beside = (l) => {
    let n = 0, near = 0;
    for (let i = 1; i < l.p.length; i++) {
      const [ax, ay] = l.p[i - 1], [bx, by] = l.p[i], k = Math.max(1, Math.ceil(Math.hypot(bx - ax, by - ay) / 3));
      for (let j = 0; j < k; j++) {
        const x = ax + ((bx - ax) * j) / k, y = ay + ((by - ay) * j) / k;
        n++;
        if (streets.some((s) => x > s.x0 - s.m && x < s.x1 + s.m && y > s.y0 - s.m && y < s.y1 + s.m && s.l.p.some((p, q) => q > 0 && segDist(x, y, ...s.l.p[q - 1], ...p) < s.m))) near++;
      }
    }
    return n > 0 && near / n > 0.7;
  };
  const kept = lines.filter((l) => l.k !== "trail" || l.drawn !== undefined || !beside(l));
  // A swimming pool is a fishpond: its hard corners softened into a pond's shore.
  const chaikin = (r) => { let p = r.slice(0, -1); for (let k = 0; k < 2; k++) { const o = []; for (let i = 0; i < p.length; i++) { const a = p[i], b = p[(i + 1) % p.length]; o.push([a[0] * 0.75 + b[0] * 0.25, a[1] * 0.75 + b[1] * 0.25], [a[0] * 0.25 + b[0] * 0.75, a[1] * 0.25 + b[1] * 0.75]); } p = o; } return [...p, p[0]]; };
  const pools = (scene.pools || []).map((poly) => [chaikin(poly[0]), ...poly.slice(1)]);
  return { ...scene, lines: kept, waterLines, water, pools };
}

/// The kinds of building, as the Objects tray offers them. Real footprints are given one of
/// these by rule (size, shape, what they stand beside); the yards and lanes get the rest.
export const BUILDING_TYPES = ["cottage", "townhouse", "hall", "manor", "tavern", "smithy", "mill", "barn", "shed", "market", "windmill", "watchtower", "wizard", "well", "stones", "lantern", "church"];

/// opts: art (from loadTownArt), tier ("high" | "phone"), landmark (block number), sunAzimuth,
/// centre ([x, y] the town is grown round), edits (what the visitor changed: { roads, objects,
/// added }), exaggerate (relief, default 1), boundary (the play area polygon).
///
/// Every house, shed, tree and prop is an object with a stable id. Buildings are merged into a
/// few big meshes per area, but each one knows its stretch of vertices, so moving, turning,
/// resizing or removing one is a cheap change to those vertices; trees and props are instances.
export function buildTown(scene0, opts = {}) {
  const art = opts.art || {}, phone = opts.tier === "phone", high = !phone;
  const edits = opts.edits || {};
  const scene = withRoadEdits(scene0, edits.roads, edits.drawn);
  const half = scene.half, root = new THREE.Group(), r = rng(21);
  const area = playArea(scene, opts.boundary);
  const land = terrain(scene, { exaggerate: opts.exaggerate ?? 1, area }), hAt = land.at;
  const inside = (x, y, m = 0) => edgeDist(area, x, y) > m;
  const landmark = opts.landmark ?? pickLandmark(scene, opts.centre || [0, 0]);
  const sunAz = opts.sunAzimuth ?? 235, sunEl = opts.sunElevation ?? LIGHT.elevation;
  const sunDir = new THREE.Vector3(Math.sin(rad(sunAz)) * Math.cos(rad(sunEl)), Math.sin(rad(sunEl)), -Math.cos(rad(sunAz)) * Math.cos(rad(sunEl))).normalize();
  const stats = { buildings: 0, trees: 0, clutter: 0, infill: 0, types: {} };
  const noiseTex = tex(noiseCanvas(), { srgb: false, aniso: 1 });

  // What stands where, a cell a metre. Clutter keeps off all of it. Outside the wall is off.
  const occ = new Grid(half), houses = new Grid(half), extraTrees = [], bushes = [], plots = [], smoke = [], glows = [], wheels = [];
  const wood = new Grid(half); for (const p of scene.wood) wood.fill(p);
  {
    const inG = new Grid(half); inG.fill([area]);
    for (let i = 0; i < occ.d.length; i++) if (!inG.d[i]) occ.d[i] = 1;
    occ.stroke(area, 11, true);
  }

  // ---- materials ----
  const srgbTex = (k, rep = true) => (art[k] ? tex(art[k], { repeat: rep }) : null);
  const linTex = (k) => (art[k] ? tex(art[k], { srgb: false }) : null);
  const U = { uNight: { value: 0 }, uWet: { value: 0 }, uRain: { value: 0 }, uTime: { value: 0 }, uWind: { value: 1 }, uSkyC: { value: new THREE.Color(0x8fa5c2) }, uCloudSh: { value: 1 } };
  const wallMat = {};
  for (const kind of ["timber", "stone", "plank"]) {
    wallMat[kind] = weathered(new THREE.MeshStandardMaterial({ map: tex(wallCanvas(kind, art)), vertexColors: true, roughness: 0.93 }), noiseTex, { key: "wall", windows: true, U });
  }
  const roofMat = {
    clay: weathered(new THREE.MeshStandardMaterial({ map: srgbTex("clay"), normalMap: linTex("clayN"), normalScale: new THREE.Vector2(2.4, 2.4), vertexColors: true, roughness: 0.78 }), noiseTex, { roof: true, tiles: 8, key: "clay", U, noTile: true }),
    slate: weathered(new THREE.MeshStandardMaterial({ map: srgbTex("slate"), normalMap: linTex("slateN"), normalScale: new THREE.Vector2(1.3, 1.3), vertexColors: true, roughness: 0.7 }), noiseTex, { roof: true, tiles: 24, key: "slate", U, noTile: true }),
  };
  const trimMat = weathered(new THREE.MeshStandardMaterial({ map: tex(trimCanvas(art)), vertexColors: true, roughness: 0.9 }), noiseTex, { key: "trim", U });
  const stoneMat = weathered(new THREE.MeshStandardMaterial({ map: srgbTex("stone"), vertexColors: true, roughness: 0.95 }), noiseTex, { key: "stone", U, noTile: true });
  const glowMat = patch(new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2 }), U, { head: "uniform float uNight;", color_fragment: "diffuseColor.rgb = mix(vec3(0.03, 0.026, 0.022), diffuseColor.rgb * 2.2, uNight) + diffuseColor.rgb * 0.06;" }, "glow");
  // "near" and "nearS" hold relief seen only close up (window and door reveals, timber framing
  // standing proud, quoin returns, plinth tops, soffits, ridge tiles, chimney pots): split into
  // small cells when realized and drawn only within a few tens of metres of the eye.
  const KEYS = ["timber", "stone", "plank", "clay", "slate", "trim", "masonry", "glow", "detail", "near", "nearS"];
  const NEARK = new Set(["near", "nearS"]);
  const matOf = (k) => (k in wallMat ? wallMat[k] : k in roofMat ? roofMat[k] : k === "trim" || k === "detail" || k === "near" ? trimMat : k === "glow" ? glowMat : stoneMat);

  // ---- the register of objects ----
  const CH = 128, NCH = 24, chunks = new Map(), objects = [], byId = new Map();
  // Lit windows: every glow quad is also laid into the trim mesh in dark glass, so by day the
  // separate glow meshes need not be drawn at all (they are shown only when night comes on).
  const DARKWIN = [0.035, 0.03, 0.026];
  const freshT = () => {
    const t = Object.fromEntries(KEYS.map((k) => [k, new Tris()]));
    const gt = t.glow.tri.bind(t.glow);
    t.glow.tri = (a, b, c, n, ua, ub, uc, ca, cb, cc) => { gt(a, b, c, n, ua, ub, uc, ca, cb, cc); t.trim.tri(a, b, c, n, ua, ub, uc, DARKWIN); };
    return t;
  };
  const chunkAt = (x, y) => { const key = `${Math.floor(x / CH)}:${Math.floor(y / CH)}`; if (!chunks.has(key)) chunks.set(key, freshT()); return chunks.get(key); };
  let T = null, cur = null;
  /// Start collecting one object's triangles. Its floor is the highest ground under `ring`, so
  /// nothing is buried; `drop` is how far the ground falls away below that, for the plinth.
  function begin(id, type, x, y, reach, ring, set) {
    T = set || chunkAt(x, y);
    let top = hAt(x, y), low = top;
    for (const [px, py] of ring || []) { const h = hAt(px, py); top = Math.max(top, h); low = Math.min(low, h); }
    LIFT = top;
    cur = { id, type, x, y, r: reach, z: top, drop: low - top, T, start: KEYS.map((k) => T[k].pos.length / 3) };
    stats.types[type] = (stats.types[type] || 0) + 1;
    return cur;
  }
  function end(extra = {}) {
    const o = Object.assign(cur, extra);
    o.end = KEYS.map((k) => o.T[k].pos.length / 3);
    objects.push(o); byId.set(o.id, o); cur = null; LIFT = 0;
    return o;
  }

  const WALL_W = 6.4, STOREY = 6.4;   // the wall picture: two bays by two storeys
  const plaster = [0xf1e6cf, 0xe8d6b4, 0xefe9dc, 0xdcc6a0, 0xe6d2c0, 0xd6cdb8, 0xcfc2a8].map((h) => lin(h, 1.0));
  const stoneTint = [0xffffff, 0xe8dccb, 0xd0c8bc, 0xf0e0c8, 0xc8c0b4].map((h) => lin(h));
  const plankTint = [0xffffff, 0xd8c4ac, 0xb8a894, 0x9a8c7c].map((h) => lin(h));
  const clayTint = [[1.35, 1.0, 0.82], [1.2, 1.02, 0.9], [1.05, 0.86, 0.74], [1.4, 1.0, 0.74], [0.9, 0.8, 0.7], [1.25, 0.92, 0.78], [0.8, 0.72, 0.64], [1.15, 0.78, 0.6]];
  const slateTint = [[0.56, 0.6, 0.68], [0.46, 0.5, 0.57], [0.52, 0.52, 0.55], [0.62, 0.58, 0.56], [0.4, 0.44, 0.5]];
  const pick = (list, v) => list[Math.floor(v * list.length) % list.length];
  const STONE = lin(0xcdc8bf), DARK = lin(0x120f0c), FRAME = lin(0xcfc3ae);

  /// Wall faces round a footprint ring, from the ground to `eave`. o.jetty: the upper storey
  /// steps out over the lower; o.quoins: dressed corner stones; plinth down to the ground.
  function walls(ring, eave, kind, tint, phase = 0, o = {}) {
    const n = ring.length - 1, sign = ringArea(ring) > 0 ? 1 : -1, out = T[kind];
    const J = o.jetty ? Math.min(3.0, eave - 1.4) : 0;
    const up = J ? offsetRing(ring, 0.42) : ring;
    const vOf = (h) => h / Math.max(STOREY, eave + 0.1);   // never wraps a door up the wall
    const drop = Math.min(0, o.drop ?? cur?.drop ?? 0) - 0.25;
    const band = (rg, h0, h1, c0, c1, plinth) => {
      let along = phase;
      for (let i = 0; i < n; i++) {
        const [ax, ay] = rg[i], [bx, by] = rg[i + 1], len = Math.hypot(bx - ax, by - ay);
        if (len < 0.1) continue;
        const nx = ((by - ay) / len) * sign, ny = (-(bx - ax) / len) * sign;
        const u0 = along / WALL_W, u1 = (along + len) / WALL_W;
        out.quad(P(ax, ay, h0), P(bx, by, h0), P(bx, by, h1), P(ax, ay, h1), [nx, 0, -ny], [u0, vOf(h0)], [u1, vOf(h0)], [u1, vOf(h1)], [u0, vOf(h1)], c0, c0, c1, c1);
        if (kind === "timber") frameProud(ax, ay, (bx - ax) / len, (by - ay) / len, nx, ny, len, along, h0, h1);
        if (plinth) {
          // A plinth of rough stone, down to wherever the ground is, so nothing floats on a slope.
          const e = kind === "stone" ? 0.02 : 0.07, top = kind === "stone" ? 0.25 : 0.6;
          T.masonry.quad(P(ax + nx * e, ay + ny * e, drop), P(bx + nx * e, by + ny * e, drop), P(bx + nx * e, by + ny * e, top), P(ax + nx * e, ay + ny * e, top), [nx, 0, -ny], [along / 2, drop / 2], [(along + len) / 2, drop / 2], [(along + len) / 2, top / 2], [along / 2, top / 2], lin(0x6a6054), lin(0x6a6054), lin(0xa09484), lin(0xa09484));
          // Its weathered top: a ledge, then a chamfered stone course bedded into the wall.
          { const ee = kind === "stone" ? 0.08 : 0.1, tc = lin(0x8a8070);
            T.nearS.quad(P(ax, ay, top), P(bx, by, top), P(bx + nx * ee, by + ny * ee, top), P(ax + nx * ee, ay + ny * ee, top), [0, 1, 0], [along / 2, 0], [(along + len) / 2, 0], [(along + len) / 2, 0.05], [along / 2, 0.05], tc);
            T.nearS.quad(P(ax + nx * ee, ay + ny * ee, drop + 0.3), P(bx + nx * ee, by + ny * ee, drop + 0.3), P(bx + nx * ee, by + ny * ee, top), P(ax + nx * ee, ay + ny * ee, top), [nx, 0, -ny], [along / 2, drop / 2], [(along + len) / 2, drop / 2], [(along + len) / 2, top / 2], [along / 2, top / 2], lin(0x5e554a), lin(0x5e554a), lin(0x9a8e7e), lin(0x9a8e7e)); }
        }
        along += len;
      }
    };
    // Close up, the oak frame painted on a timber wall stands proud of the plaster: posts and
    // rails where the picture has them (none across the painted door), a post at each corner.
    const S = Math.max(STOREY, eave + 0.1), FC = [0.42, 0.36, 0.3];
    function frameProud(ax, ay, dx, dy, nx, ny, len, along, h0, h1) {
      const at = (sv, ov, hv) => P(ax + dx * sv + nx * ov, ay + dy * sv + ny * ov, hv), U = [dx, 0, -dy], N = [nx, 0, -ny], D = T.near;
      // (Stopped short of the band's top: where a slope comes down low over a wall, a post
      // standing to the very top would poke through the roof.)
      const lo = Math.max(h0, 0.62), o1 = 0.045;
      h1 -= 0.35;
      const hOf = (py) => (1 - py / 512) * S;
      const k0 = Math.floor(along / WALL_W), k1 = Math.floor((along + len) / WALL_W);
      for (let k = k0; k <= k1; k++) {
        for (const [px, w] of [[0, 0.2], [128, 0.125], [256, 0.125], [384, 0.125]]) {
          const sc = (k + px / 512) * WALL_W - along;
          if (sc - w / 2 < 0.2 || sc + w / 2 > len - 0.2) continue;
          const b0 = px === 256 ? Math.max(lo, hOf(362)) : lo;   // the middle post stops above the painted door
          if (b0 < h1 - 0.1) proud(D, at, sc - w / 2, sc + w / 2, b0, h1, 0, o1, FC, U, N, 1 | 2 | 4);
        }
        for (const [py, th, lower] of [[424, 0.12, true], [256, 0.3, false], [168, 0.11, false], [5, 0.13, false]]) {
          const hc = hOf(py);
          if (hc - th / 2 < lo || hc + th / 2 > h1 - 0.02) continue;
          for (const [a, b] of [[0, 128], [128, 256], [256, 384], [384, 512]]) {
            if (lower && a >= 128 && b <= 384) continue;
            const s0 = Math.max(0.2, (k + a / 512) * WALL_W - along + (a ? 0.0625 : 0.1)), s1 = Math.min(len - 0.2, (k + b / 512) * WALL_W - along - (b === 512 ? 0.1 : 0.0625));
            if (s1 - s0 > 0.05) proud(D, at, s0, s1, hc - th / 2, hc + th / 2, 0, o1 * 0.9, FC, U, N, 1 | 8 | 16);
          }
        }
      }
      // Corner posts.
      proud(D, at, 0, 0.2, lo, h1, 0, o1 * 1.2, FC, U, N, 1 | 2); proud(D, at, len - 0.2, len, lo, h1, 0, o1 * 1.2, FC, U, N, 1 | 4);
    }
    const foot = mul3(tint, 0.5), mid = mul3(tint, 0.97), top = mul3(tint, 0.78);
    if (J) {
      band(ring, 0, 1.0, foot, mid, true); band(ring, 1.0, J, mid, mul3(tint, 0.8));
      // The jettied storey stops short of the eave and its top slopes back in to the wall line,
      // so it stays under the roof (it used to rise through the slope as a line of wall top).
      const KICK = 0.9;
      band(up, J, eave - KICK, mul3(tint, 0.95), top);
      for (let i = 0; i < n; i++) {
        const a = ring[i], b = ring[i + 1], A = up[i], B = up[i + 1], len = Math.hypot(b[0] - a[0], b[1] - a[1]);
        if (len < 0.1) continue;
        const nx = ((b[1] - a[1]) / len) * sign, ny = (-(b[0] - a[0]) / len) * sign;
        out.quad(P(A[0], A[1], eave - KICK), P(B[0], B[1], eave - KICK), P(b[0], b[1], eave), P(a[0], a[1], eave), [nx * 0.9, 0.42, -ny * 0.9], [0, vOf(eave - KICK)], [len / WALL_W, vOf(eave - KICK)], [len / WALL_W, vOf(eave)], [0, vOf(eave)], top);
      }
      for (let i = 0; i < n; i++) {
        const a = ring[i], b = ring[i + 1], A = up[i], B = up[i + 1], len = Math.hypot(b[0] - a[0], b[1] - a[1]);
        if (len < 0.1) continue;
        const nx = ((b[1] - a[1]) / len) * sign, ny = (-(b[0] - a[0]) / len) * sign;
        T.trim.quad(P(a[0], a[1], J), P(b[0], b[1], J), P(B[0], B[1], J), P(A[0], A[1], J), [0, -1, 0], [0, 0], [len / 1.5, 0], [len / 1.5, 0.2], [0, 0.2], lin(0x2a2018));
        T.trim.quad(P(A[0] + nx * 0.03, A[1] + ny * 0.03, J - 0.02), P(B[0] + nx * 0.03, B[1] + ny * 0.03, J - 0.02), P(B[0] + nx * 0.03, B[1] + ny * 0.03, J + 0.3), P(A[0] + nx * 0.03, A[1] + ny * 0.03, J + 0.3), [nx, 0, -ny], [0, 0], [len / 1.5, 0], [len / 1.5, 0.15], [0, 0.15], lin(0x4a3828));
        // The joist ends that carry the jetty, one every half metre.
        { const dx = (b[0] - a[0]) / len, dy = (b[1] - a[1]) / len, at = (sv, ov, hv) => P(a[0] + dx * sv + nx * ov, a[1] + dy * sv + ny * ov, hv);
          for (let sj = 0.35; sj < len - 0.3; sj += 0.5) proud(T.near, at, sj - 0.06, sj + 0.06, J - 0.17, J - 0.01, 0, 0.44, [0.36, 0.3, 0.24], [dx, 0, -dy], [nx, 0, -ny], 1 | 2 | 4 | 16); }
      }
    } else { band(ring, 0, 1.0, foot, mid, true); band(ring, 1.0, eave, mid, top); }
    if (o.quoins) quoins(ring, eave, sign);
    if (high || o.detail) openings(J ? [[ring, 0, J], [up, J, eave]] : [[ring, 0, eave]], kind, phase, sign, eave);
  }
  /// Real things at the painted windows and doors of a wall: shutters swung open on their
  /// hinges, window boxes with flowers, a little pitched hood over the door. They go in the
  /// chunk's "detail" mesh, which is only drawn near the eye.
  function openings(bands, kind, phase, sign, eave) {
    const L = OPENINGS[kind]; if (!L) return;
    const S = Math.max(STOREY, eave + 0.1), D = T.detail, seed0 = Math.abs(phase * 13.7 + eave * 3.1);
    const flowers = [lin(0xa83a2a), lin(0xd8b040), lin(0x8a5aa0), lin(0xe8e0d0), lin(0xb85a6a)];
    const shutterC = [lin(0x3a4a3c), lin(0x5a3a2a), lin(0x3e4650), lin(0x5a4c34), lin(0x4a3a2a), lin(0x6a3426)];
    for (const [rg, h0, h1] of bands) {
      let along = phase;
      for (let i = 0; i < rg.length - 1; i++) {
        const [ax, ay] = rg[i], [bx, by] = rg[i + 1], len = Math.hypot(bx - ax, by - ay);
        if (len < 0.1) continue;
        const dx = (bx - ax) / len, dy = (by - ay) / len, nx = dy * sign, ny = -dx * sign;
        for (const op of L) {
          const h = op.y * S, top = h + op.h * S / 2, bot = h - op.h * S / 2;
          if (bot < h0 + 0.2 || top > h1 - 0.15) continue;
          for (let k = Math.floor((along - phase) / WALL_W) - 1; k * WALL_W + phase < along + len + WALL_W; k++) {
            const pos = (k + op.x) * WALL_W + phase - along, hw = (op.w * WALL_W) / 2;
            if (pos - hw < 0.45 || pos + hw > len - 0.45) continue;
            const sd = hash(seed0 + k * 7.1 + op.x * 31 + i * 3.3);
            const cx = ax + dx * pos, cy = ay + dy * pos, at = (s, out, z) => P(cx + dx * s + nx * out, cy + dy * s + ny * out, z);
            const nrm = [nx, 0, -ny];
            if (op.door) {
              // A door hood: two small slopes on brackets.
              const w = hw + 0.25, z = top + 0.12, o1 = 0.65;
              D.quad(at(-w, 0.02, z + 0.35), at(w, 0.02, z + 0.35), at(w, o1, z), at(-w, o1, z), [nx * 0.5, 0.86, -ny * 0.5], [0, 0], [1, 0], [1, 0.3], [0, 0.3], lin(0x6a3a28));
              for (const e of [-1, 1]) D.tri(at(e * w, 0.02, z + 0.35), at(e * w, o1, z), at(e * w, 0.02, z - 0.3), [dx * e, 0, -dy * e], [0, 0], [0.2, 0], [0, 0.2], lin(0x3a2a1e));
              // Close up: an oak door frame standing out of the wall (so the door sits back in
              // its opening), a lintel, and a worn step in front.
              { const U = [dx, 0, -dy], fc = [0.4, 0.33, 0.26], lc = kind === "stone" ? lin(0xb4a890) : fc, Dn = kind === "stone" ? T.nearS : T.near;
                proud(T.near, at, -hw - 0.13, -hw, 0.6, top, 0, 0.12, fc, U, nrm, 1 | 2 | 4); proud(T.near, at, hw, hw + 0.13, 0.6, top, 0, 0.12, fc, U, nrm, 1 | 2 | 4);
                proud(Dn, at, -hw - 0.2, hw + 0.2, top, top + 0.2, 0, 0.13, lc, U, nrm, 31);
                proud(T.nearS, at, -hw - 0.15, hw + 0.15, 0, 0.2, 0.05, 0.45, lin(0x9a9080), U, nrm, 1 | 2 | 4 | 8); }
              continue;
            }
            // A sill and a lintel: dressed stone on stone walls, a timber rail on timber.
            {
              const stoneW = kind === "stone", sc = stoneW ? lin(0xb0a48e) : lin(0x4a3626), rot = Math.atan2(dy, dx);
              // (Two faces each, not boxes: there are thousands of windows.)
              const w = hw + 0.14, o = 0.13;
              D.quad(at(-w, o, bot - 0.16), at(w, o, bot - 0.16), at(w, o, bot - 0.02), at(-w, o, bot - 0.02), nrm, [0, 0], [0.2, 0], [0.2, 0.05], [0, 0.05], mul3(sc, 0.75));
              if (stoneW) D.quad(at(-w - 0.06, 0.05, top + 0.02), at(w + 0.06, 0.05, top + 0.02), at(w + 0.06, 0.05, top + 0.2), at(-w - 0.06, 0.05, top + 0.2), nrm, [0, 0], [0.2, 0], [0.2, 0.05], [0, 0.05], mul3(sc, 0.95));
            }
            // Close up: the opening's reveals. Jambs and head stand out of the wall face, so the
            // painted window reads as set back in a thick wall, with the sill's top catching light.
            { const stoneW = kind === "stone", U = [dx, 0, -dy], p = stoneW ? 0.15 : 0.09, f = stoneW ? 0.11 : 0.08;
              const rc = stoneW ? lin(0xb0a48e) : [0.42, 0.35, 0.28], Dn = stoneW ? T.nearS : T.near;
              proud(Dn, at, -hw - f, -hw, bot - 0.02, top, 0, p, rc, U, nrm, 1 | 2 | 4);
              proud(Dn, at, hw, hw + f, bot - 0.02, top, 0, p, rc, U, nrm, 1 | 2 | 4);
              proud(Dn, at, -hw - f, hw + f, top, top + f, 0, p, rc, U, nrm, 1 | 2 | 4 | 8 | 16);
              proud(T.nearS, at, -hw - 0.14, hw + 0.14, bot - 0.16, bot - 0.02, 0, 0.13, stoneW ? lin(0xa09480) : lin(0x8a7e6c), U, nrm, 8 | 2 | 4); }
            if (op.arch) continue;
            // Shutters, open: hinged at the window's sides, swung out from the wall.
            if (sd < 0.8) {
              const sw = hw * 0.95, ang = 1.2 + hash(sd * 9.1) * 0.9, col = shutterC[Math.floor(hash(sd * 3.7) * 6)];
              for (const e of [-1, 1]) {
                const hx = e * (hw + 0.04), ca = Math.cos(ang), sa = Math.sin(ang);
                const ex = hx + e * sw * ca, eo = 0.04 + sw * sa;
                // Boarded: two planks of slightly different weathering with a gap between.
                const fn = [dx * e * sa - nx * ca, 0, -(dy * e * sa - ny * ca)];
                for (let pk = 0; pk < 2; pk++) {
                  const f0 = pk / 2 + 0.015, f1 = (pk + 1) / 2 - 0.015, x0 = hx + (ex - hx) * f0, x1 = hx + (ex - hx) * f1, o0 = 0.04 + (eo - 0.04) * f0 + 0.005, o1 = 0.04 + (eo - 0.04) * f1 + 0.005;
                  D.quad(at(x0, o0, bot - 0.02), at(x1, o1, bot - 0.02), at(x1, o1, top + 0.02), at(x0, o0, top + 0.02), fn, [0, 0], [0.25, 0], [0.25, 0.5], [0, 0.5], mul3(col, 0.62 + 0.22 * hash(sd * 11.3 + pk + e)));
                }
                D.quad(at(ex, eo, bot - 0.02), at(hx, 0.04, bot - 0.02), at(hx, 0.04, top + 0.02), at(ex, eo, top + 0.02), [-dx * e * sa, 0, dy * e * sa], [0, 0], [0.25, 0], [0.25, 0.5], [0, 0.5], mul3(col, 0.7));
              }
            }
            // A window box under some windows, full of flowers.
            if (sd > 0.45 && bot > 1.6) {
              const w = hw + 0.05, z = bot - 0.05;
              D.box(cx + nx * 0.14, cy + ny * 0.14, z - 0.2, z, w, 0.12, Math.atan2(dy, dx), lin(0x4a3424), lin(0x3a2a1c), 0.5);
              const fc = flowers[Math.floor(hash(sd * 5.3) * 5)];
              D.box(cx + nx * 0.16, cy + ny * 0.16, z, z + 0.16, w * 0.92, 0.13, Math.atan2(dy, dx), mul3(lin(0x3a5a2a), 0.9), fc, 0.5);
            }
          }
        }
        along += len;
      }
    }
  }
  /// A slab standing proud of a wall, for the close-up relief: front, ends, top and bottom.
  /// at(s, out, h) is a point on the wall's frame (s along, out from the face); U and N are the
  /// along and outward normals.
  function proud(D, at, s0, s1, h0, h1, o0, o1, col, U, N, faces = 31) {
    const c2 = mul3(col, 0.82), uv = (a, b) => [a * 0.5, b * 0.5];
    if (faces & 1) D.quad(at(s0, o1, h0), at(s1, o1, h0), at(s1, o1, h1), at(s0, o1, h1), N, uv(s0, h0), uv(s1, h0), uv(s1, h1), uv(s0, h1), col);
    if (faces & 2) D.quad(at(s0, o0, h0), at(s0, o1, h0), at(s0, o1, h1), at(s0, o0, h1), [-U[0], 0, -U[2]], uv(0, h0), uv(0.1, h0), uv(0.1, h1), uv(0, h1), c2);
    if (faces & 4) D.quad(at(s1, o1, h0), at(s1, o0, h0), at(s1, o0, h1), at(s1, o1, h1), U, uv(0, h0), uv(0.1, h0), uv(0.1, h1), uv(0, h1), c2);
    if (faces & 8) D.quad(at(s0, o1, h1), at(s1, o1, h1), at(s1, o0, h1), at(s0, o0, h1), [0, 1, 0], uv(s0, 0), uv(s1, 0), uv(s1, 0.1), uv(s0, 0.1), mul3(col, 1.08));
    if (faces & 16) D.quad(at(s0, o0, h0), at(s1, o0, h0), at(s1, o1, h0), at(s0, o1, h0), [0, -1, 0], uv(s0, 0), uv(s1, 0), uv(s1, 0.1), uv(s0, 0.1), mul3(col, 0.5));
  }
  function quoins(ring, eave, sign) {
    const n = ring.length - 1;
    for (let i = 0; i < n; i++) {
      const c = ring[i], p = ring[(i - 1 + n) % n], q = ring[i + 1];
      const d1 = [p[0] - c[0], p[1] - c[1]], d2 = [q[0] - c[0], q[1] - c[1]], l1 = Math.hypot(...d1), l2 = Math.hypot(...d2);
      if (l1 < 1.5 || l2 < 1.5 || Math.abs((d1[0] * d2[0] + d1[1] * d2[1]) / (l1 * l2)) > 0.5) continue;
      for (const [d, l, a, b] of [[d1, l1, p, c], [d2, l2, c, q]]) {
        const nx = ((b[1] - a[1]) / l) * sign, ny = (-(b[0] - a[0]) / l) * sign, ux = d[0] / l, uy = d[1] / l;
        let k = 0;
        for (let h = 0.6; h < eave - 0.3; h += 0.34, k++) {
          const L = (k % 2 ? 0.32 : 0.6) * (0.9 + hash(i + h) * 0.2), x0 = c[0] + nx * 0.035, y0 = c[1] + ny * 0.035;
          const col = mul3(lin(0xe2d6c0), 0.85 + hash(h * 7 + i) * 0.25);
          T.masonry.quad(P(x0, y0, h), P(x0 + ux * L, y0 + uy * L, h), P(x0 + ux * L, y0 + uy * L, h + 0.3), P(x0, y0, h + 0.3), [nx, 0, -ny], [0, h / 2], [L / 2, h / 2], [L / 2, (h + 0.3) / 2], [0, (h + 0.3) / 2], col);
          // Close up the dressed stone stands proud of the rubble, with its return and beds.
          const atq = (sv, ov, hv) => P(c[0] + ux * sv + nx * ov, c[1] + uy * sv + ny * ov, hv);
          proud(T.nearS, atq, 0, L, h + 0.01, h + 0.29, 0, 0.07, col, [ux, 0, -uy], [nx, 0, -ny], 1 | 4 | 8 | 16);
        }
      }
    }
  }

  /// A pitched roof over a rectangle. c centre, u long axis, a/b half length/width. o.sag lets
  /// the ridge settle in the middle, as old roofs do.
  function roof(o) {
    const [cx, cy] = o.c, [ux, uy] = o.u, vx = -uy, vy = ux;
    const at = (s, t, h) => P(cx + ux * s + vx * t, cy + uy * s + vy * t, h);
    const out = T[o.mat], lap = o.mat === "clay" ? 2.6 : 2.2, seed = o.seed ?? 0;
    const R = o.eave + o.rise, oe = o.oe ?? 0.5, og = o.og ?? 0.3;
    const E = o.eave - (o.rise * oe) / o.b, B = o.b + oe, A = o.a + og;
    const slope = Math.hypot(B, R - E), low = mul3(o.tint, 0.8), high = o.tint;
    const ridgeA = o.hip ? Math.max(0, A - B) : A;
    const N = Math.max(1, Math.min(6, Math.round(A / 2.2))), sag = o.sag ?? 0;
    const ridgeH = (f) => R - sag * Math.sin(Math.PI * f), eaveH = (f) => E - sag * 0.35 * Math.sin(Math.PI * f);
    for (const side of [1, -1]) {
      for (let k = 0; k < N; k++) {
        const f0 = k / N, f1 = (k + 1) / N, s0 = -A + 2 * A * f0, s1 = -A + 2 * A * f1, r0 = (s0 * ridgeA) / A, r1 = (s1 * ridgeA) / A;
        const sh = 0.86 + 0.28 * hash(seed * 3.7 + k * 5.1 + side), warm = 0.94 + 0.12 * hash(seed + k * 1.9 - side);
        const lo = [low[0] * sh * warm, low[1] * sh, (low[2] * sh) / warm], hi = [high[0] * sh * warm, high[1] * sh, (high[2] * sh) / warm];
        out.quad(at(s0, side * B, eaveH(f0)), at(s1, side * B, eaveH(f1)), at(r1, 0, ridgeH(f1)), at(r0, 0, ridgeH(f0)), null,
          [s0 / lap, 0], [s1 / lap, 0], [r1 / lap, slope / lap], [r0 / lap, slope / lap], lo, lo, hi, hi);
      }
      T.trim.quad(at(-A, side * B, E), at(A, side * B, E), at(A, side * B, E - 0.22), at(-A, side * B, E - 0.22), [vx * side, 0, -vy * side], [0, 0], [(2 * A) / 1.5, 0], [(2 * A) / 1.5, 0.15], [0, 0.15], lin(0x4a3a2c));
      // Close up: the underside of the overhang (boards and rafter feet), so the roof has
      // thickness and throws its shadow line on the wall below.
      if (B - o.b > 0.12) {
        const nd = [vx * side * 0.25, -0.97, -vy * side * 0.25];
        for (let k = 0; k < N; k++) {
          const f0 = k / N, f1 = (k + 1) / N, s0 = -A + 2 * A * f0, s1 = -A + 2 * A * f1, d0 = eaveH(f0) - 0.2, d1 = eaveH(f1) - 0.2;
          T.near.quad(at(s0, side * (o.b - 0.05), o.eave - 0.2), at(s1, side * (o.b - 0.05), o.eave - 0.2), at(s1, side * B, d1), at(s0, side * B, d0), nd, [0, 0], [1, 0], [1, 0.3], [0, 0.3], [0.2, 0.16, 0.13]);
        }
        const tAt = (s2, t, h) => at(s2, side * t, h), Uu = [ux, 0, -uy], Nn = [0, -1, 0];
        for (let sr = -A + 0.3; sr < A - 0.25; sr += 0.6) {
          const ff = (sr + A) / (2 * A), eh = eaveH(ff) - 0.2;
          // (A rafter foot: a short sloping block under the boards.)
          // (Kept under the boards everywhere, sagging ridge or not.)
          const wt = o.eave - 0.22 - sag * 0.4;
          T.near.quad(tAt(sr - 0.05, o.b, wt - 0.1), tAt(sr + 0.05, o.b, wt - 0.1), tAt(sr + 0.05, B - 0.05, eh - 0.12), tAt(sr - 0.05, B - 0.05, eh - 0.12), Nn, [0, 0], [0.1, 0], [0.1, 0.3], [0, 0.3], [0.24, 0.19, 0.15]);
          for (const e of [-1, 1]) T.near.quad(tAt(sr + e * 0.05, o.b, wt - 0.1), tAt(sr + e * 0.05, B - 0.05, eh - 0.12), tAt(sr + e * 0.05, B - 0.05, eh - 0.02), tAt(sr + e * 0.05, o.b, wt), [ux * e, 0, -uy * e], [0, 0], [0.1, 0], [0.1, 0.3], [0, 0.3], [0.3, 0.24, 0.19]);
        }
        void Uu;
      }
    }
    if (o.tint[0] > 5) {
      // Thatch is thick: a rounded roll of straw along each eave, and a ridge roll on top, so the
      // edge reads as a deep soft lip rather than a thin sheet.
      const tE = mul3(o.tint, 1), tR = [o.tint[0], o.tint[1] * 0.85, o.tint[2] * 0.85];
      const lip = (t, h) => [[t - 0.55, h + (R - E) * (0.55 / B) + 0.04], [t + 0.12, h + 0.26], [t + 0.3, h - 0.02], [t + 0.12, h - 0.32], [t - 0.25, h - 0.36]];
      for (const side of [1, -1]) for (let k = 0; k < N; k++) {
        const f0 = k / N, f1 = (k + 1) / N, s0 = -A + 2 * A * f0, s1 = -A + 2 * A * f1;
        const L0 = lip(B, eaveH(f0)), L1 = lip(B, eaveH(f1));
        for (let j = 0; j < L0.length - 1; j++) {
          const v = [at(s0, side * L0[j][0], L0[j][1]), at(s1, side * L1[j][0], L1[j][1]), at(s1, side * L1[j + 1][0], L1[j + 1][1]), at(s0, side * L0[j + 1][0], L0[j + 1][1])];
          const dt = L0[j + 1][0] - L0[j][0], dh = L0[j + 1][1] - L0[j][1], ln = Math.hypot(dt, dh) || 1, nt = -dh / ln, nh = dt / ln;
          out.quad(...v, [vx * side * nt, nh, -vy * side * nt], [s0 / lap, 0], [s1 / lap, 0], [s1 / lap, 0.05], [s0 / lap, 0.05], tE);
        }
      }
      if (o.hip) for (const end of [1, -1]) {
        const L = lip(A, E);
        for (let j = 0; j < L.length - 1; j++) {
          const dt = L[j + 1][0] - L[j][0], dh = L[j + 1][1] - L[j][1], ln = Math.hypot(dt, dh) || 1, nt = -dh / ln, nh = dt / ln;
          out.quad(at(end * L[j][0], -B, L[j][1]), at(end * L[j][0], B, L[j][1]), at(end * L[j + 1][0], B, L[j + 1][1]), at(end * L[j + 1][0], -B, L[j + 1][1]), [ux * end * nt, nh, -uy * end * nt], [-B / lap, 0], [B / lap, 0], [B / lap, 0.05], [-B / lap, 0.05], tE);
        }
      }
      if (ridgeA > 0.3) {
        const rp = [[-0.6, -0.28], [-0.36, 0.14], [0, 0.3], [0.36, 0.14], [0.6, -0.28]];
        for (let k = 0; k < N; k++) {
          const f0 = k / N, f1 = (k + 1) / N, r0 = ((-A + 2 * A * f0) * ridgeA) / A, r1 = ((-A + 2 * A * f1) * ridgeA) / A;
          for (let j = 0; j < rp.length - 1; j++) {
            const dt = rp[j + 1][0] - rp[j][0], dh = rp[j + 1][1] - rp[j][1], ln = Math.hypot(dt, dh), nt = -dh / ln, nh = dt / ln;
            out.quad(at(r0, rp[j + 1][0], ridgeH(f0) + rp[j + 1][1]), at(r1, rp[j + 1][0], ridgeH(f1) + rp[j + 1][1]), at(r1, rp[j][0], ridgeH(f1) + rp[j][1]), at(r0, rp[j][0], ridgeH(f0) + rp[j][1]), [vx * nt, nh, -vy * nt], [r0 / lap, 1.2], [r1 / lap, 1.2], [r1 / lap, 1.3], [r0 / lap, 1.3], tR);
          }
        }
      }
    }
    if (o.hip) {
      const sl = Math.hypot(A - ridgeA, R - E);
      for (const end of [1, -1]) out.tri(at(end * A, -B, E), at(end * A, B, E), at(end * ridgeA, 0, R), null, [-B / lap, 0], [B / lap, 0], [0, sl / lap], low, low, high);
      const cap = mul3(o.tint, 0.62);
      if (o.tint[0] < 5) for (const end of [1, -1]) for (const side of [1, -1]) {
        const p0 = at(end * ridgeA, 0, R + 0.08), p1 = at(end * A, side * B, E + 0.06), w = [vx * 0.12, 0, -vy * 0.12];
        out.quad([p0[0] - w[0], p0[1], p0[2] - w[2]], [p0[0] + w[0], p0[1], p0[2] + w[2]], [p1[0] + w[0], p1[1], p1[2] + w[2]], [p1[0] - w[0], p1[1], p1[2] - w[2]], null, [0, 0.1], [0.1, 0.1], [0.1, 0.2], [0, 0.2], cap);
      }
    } else {
      for (const end of [1, -1]) {
        const wt = T[o.wall], s = end * o.a, gv = 0.56;
        wt.tri(at(s, -o.b, o.eave), at(s, o.b, o.eave), at(s, 0, R - 0.05), [ux * end, 0, -uy * end], [0, gv], [(2 * o.b) / WALL_W, gv], [o.b / WALL_W, Math.min(0.98, gv + (R - o.eave) / STOREY)], o.gable, o.gable, mul3(o.gable, 1.05));
        for (const side of [1, -1]) T.trim.quad(at(end * A, side * B, E), at(end * A, 0, R), at(end * A, 0, R - 0.25), at(end * A, side * B, E - 0.25), [ux * end, 0, -uy * end], [0, 0], [1, 0], [1, 0.1], [0, 0.1], lin(0x3e3024));
      }
    }
    if (ridgeA > 0.3) {
      const cap = mul3(o.tint, 0.62);
      for (let k = 0; k < N; k++) {
        const f0 = k / N, f1 = (k + 1) / N, r0 = ((-A + 2 * A * f0) * ridgeA) / A, r1 = ((-A + 2 * A * f1) * ridgeA) / A;
        for (const side of [1, -1]) out.quad(at(r0, 0, ridgeH(f0) + 0.12), at(r1, 0, ridgeH(f1) + 0.12), at(r1, side * 0.22, ridgeH(f1) - 0.06), at(r0, side * 0.22, ridgeH(f0) - 0.06), null, [0, 0.1], [(r1 - r0) / lap, 0.1], [(r1 - r0) / lap, 0.18], [0, 0.18], cap);
      }
      // Close up: the ridge laid in separate half-round tiles, each lapping the next.
      if (o.tint[0] < 5) {
        const rc = o.mat === "clay" ? [0.3, 0.12, 0.065] : [0.11, 0.105, 0.1], prof = [[-0.2, -0.04], [-0.15, 0.08], [0, 0.15], [0.15, 0.08], [0.2, -0.04]];
        for (let r0 = -ridgeA; r0 < ridgeA - 0.05; r0 += 0.42) {
          const r1 = Math.min(ridgeA, r0 + 0.44), fA = (r0 + A) / (2 * A), fB = (r1 + A) / (2 * A), sh = 0.85 + 0.3 * hash(r0 * 3.1 + seed);
          const hA = ridgeH(fA) + 0.1, hB = ridgeH(fB) + 0.08, c = mul3(rc, sh);
          for (let j = 0; j < prof.length - 1; j++) {
            const [t0, z0] = prof[j], [t1, z1] = prof[j + 1], dt = t1 - t0, dz = z1 - z0, ln = Math.hypot(dt, dz), nt = -dz / ln, nh = dt / ln;
            T.nearS.quad(at(r0, t0 * 1.08, hA + z0 * 1.08), at(r1, t0, hB + z0), at(r1, t1, hB + z1), at(r0, t1 * 1.08, hA + z1 * 1.08), [vx * nt, nh, -vy * nt], [r0, 0], [r1, 0], [r1, 0.2], [r0, 0.2], c);
          }
          // The lapped end shows as a dark crescent.
          for (let j = 0; j < prof.length - 1; j++) { const [t0, z0] = prof[j], [t1, z1] = prof[j + 1]; T.nearS.tri(at(r0, t0 * 1.08, hA + z0 * 1.08), at(r0, t1 * 1.08, hA + z1 * 1.08), at(r0, 0, hA - 0.05), [-ux, 0, uy], [0, 0], [0.1, 0], [0.05, 0.1], mul3(c, 0.4)); }
        }
      }
    }
    const hAtR = (t) => R - ((R - o.eave) * t) / o.b;
    for (const d of o.dormers || []) {
      const { s: s0, side } = d, w = 0.75, tf = o.b * 0.72, y0 = hAtR(tf) - 0.1, y1 = y0 + 1.15, yp = y1 + 0.62;
      if (yp > R - 0.3) continue;
      const tb = ((R - yp) * o.b) / (R - o.eave), t1 = ((R - y1) * o.b) / (R - o.eave);
      const q = (s, t, h) => at(s0 + s, side * t, h);
      const face = mix3(o.gable, [0.3, 0.25, 0.2], 0.25);
      T.trim.quad(q(-w, tf, y0), q(w, tf, y0), q(w, tf, y1), q(-w, tf, y1), [vx * side, 0, -vy * side], [0, 0], [1, 0], [1, 0.7], [0, 0.7], face);
      T.trim.tri(q(-w, tf, y1), q(w, tf, y1), q(0, tf, yp), [vx * side, 0, -vy * side], [0, 0], [1, 0], [0.5, 0.4], face);
      T.glow.quad(q(-w * 0.55, tf + 0.02, y0 + 0.2), q(w * 0.55, tf + 0.02, y0 + 0.2), q(w * 0.55, tf + 0.02, y1 - 0.15), q(-w * 0.55, tf + 0.02, y1 - 0.15), [vx * side, 0, -vy * side], [0, 0], [0.1, 0], [0.1, 0.1], [0, 0.1], [0.9, 0.55, 0.22]);
      for (const e of [1, -1]) T.trim.tri(q(e * w, tf, y0), q(e * w, tf, y1), q(e * w, t1, y1), [ux * e, 0, -uy * e], [0, 0], [0, 0.5], [0.8, 0.5], mul3(face, 0.8));
      for (const e of [1, -1]) out.quad(q(e * (w + 0.18), tf + 0.18, y1 - 0.1), q(0, tf + 0.18, yp + 0.04), q(0, tb, yp + 0.04), q(e * (w + 0.18), tb, y1 - 0.1), null, [0, 0], [0.4, 0], [0.4, 0.6], [0, 0.6], mul3(o.tint, 0.92));
    }
    for (const ch of o.chimneys || []) {
      const t = ch.t, h0 = hAtR(Math.abs(t)) - 0.6, h1 = R + 0.9 + ch.up, wd = ch.big ? 0.7 : 0.42;
      const x = cx + ux * ch.s + vx * t, y = cy + uy * ch.s + vy * t;
      T.masonry.box(x, y, h0, h1, wd, wd * 0.8, Math.atan2(uy, ux), lin(0xb4a896), lin(0x3a3430), 1.6);
      T.masonry.box(x, y, h1, h1 + 0.14, wd + 0.08, wd * 0.8 + 0.08, Math.atan2(uy, ux), lin(0x8a8070), lin(0x26221e), 1.6);
      // Close up: clay pots on the stack, one to three, of different heights.
      { const np = 1 + Math.floor(hash(x * 1.3 + y * 0.7) * (ch.big ? 3 : 2)), pc = [lin(0x8a4a32), lin(0x7a4434), lin(0x9a5a3a)][Math.floor(hash(x + y) * 3)];
        for (let q = 0; q < np; q++) {
          const ox = np === 1 ? 0 : (q / (np - 1) - 0.5) * wd * 1.1, px = x + ux * ox, py = y + uy * ox, ph = 0.3 + hash(q * 7.7 + x) * 0.35, pr = 0.1 + hash(q * 3.3 + y) * 0.04, z0 = h1 + 0.14;
          for (let i = 0; i < 6; i++) {
            const a0 = (i / 6) * Math.PI * 2, a1 = ((i + 1) / 6) * Math.PI * 2, am = (a0 + a1) / 2;
            const pp = (a, z, rr) => P(px + Math.cos(a) * rr, py + Math.sin(a) * rr, z);
            T.near.quad(pp(a0, z0, pr * 1.15), pp(a1, z0, pr * 1.15), pp(a1, z0 + ph, pr), pp(a0, z0 + ph, pr), [Math.cos(am), 0.1, -Math.sin(am)], [0, 0], [0.1, 0], [0.1, 0.3], [0, 0.3], pc, pc, mul3(pc, 0.7), mul3(pc, 0.7));
            T.near.tri(pp(a0, z0 + ph, pr), pp(a1, z0 + ph, pr), P(px, py, z0 + ph - 0.05), [0, 1, 0], [0, 0], [0.1, 0], [0.05, 0.1], [0.02, 0.018, 0.016]);
          }
        } }
      smoke.push({ x, y, z: h1 + 0.2 + LIFT, owner: cur?.id, dark: !!ch.big });
    }
  }

  /// A round tower: n-sided shaft, optional crenellated top or conical roof.
  function roundTower(x, y, rr, h, o = {}) {
    const n = o.sides || 14, out = T.masonry, drop = Math.min(0, cur?.drop ?? 0) - 0.5, col = o.tint || STONE;
    for (let i = 0; i < n; i++) {
      const a0 = (i / n) * Math.PI * 2, a1 = ((i + 1) / n) * Math.PI * 2, am = (a0 + a1) / 2;
      const p = (a, hh, k = 1) => P(x + Math.cos(a) * rr * k, y + Math.sin(a) * rr * k, hh);
      const L = (rr * 2 * Math.PI) / n / 3;
      out.quad(p(a0, drop), p(a1, drop), p(a1, h), p(a0, h), [Math.cos(am), 0, -Math.sin(am)], [i * L, drop / 3], [(i + 1) * L, drop / 3], [(i + 1) * L, h / 3], [i * L, h / 3], mul3(col, 0.55), mul3(col, 0.55), col, col);
      if (o.slits && i % 3 === 0) for (const hh of o.slits) T.glow.quad(p(am - 0.04, hh, 1.01), p(am + 0.04, hh, 1.01), p(am + 0.04, hh + 1.1, 1.01), p(am - 0.04, hh + 1.1, 1.01), [Math.cos(am), 0, -Math.sin(am)], [0, 0], [0, 0], [0, 0], [0, 0], [0.9, 0.55, 0.22]);
    }
    if (o.cone) {
      const H = o.cone, k = 1.18, mat = o.coneMat || "slate", ct = o.coneTint || [0.6, 0.6, 0.66];
      for (let i = 0; i < n; i++) {
        const a0 = (i / n) * Math.PI * 2, a1 = ((i + 1) / n) * Math.PI * 2;
        T[mat].tri(P(x + Math.cos(a0) * rr * k, y + Math.sin(a0) * rr * k, h - 0.3), P(x + Math.cos(a1) * rr * k, y + Math.sin(a1) * rr * k, h - 0.3), P(x, y, h + H), null, [i * 0.6, 0], [(i + 1) * 0.6, 0], [(i + 0.5) * 0.6, H / 2], mul3(ct, 0.8), mul3(ct, 0.8), ct);
      }
      T.trim.box(x, y, h + H, h + H + 1.2, 0.05, 0.05, 0, lin(0x2a2622));
    } else {
      out.box(x, y, h, h + 0.3, rr + 0.35, rr + 0.35, 0, lin(0xb0a490), lin(0x8a8070), 1.6);
      const m = Math.max(8, Math.round((rr * 2 * Math.PI) / 1.9));
      for (let i = 0; i < m; i += 2) { const a = (i / m) * Math.PI * 2; out.box(x + Math.cos(a) * (rr + 0.05), y + Math.sin(a) * (rr + 0.05), h + 0.3, h + 1.5, 0.45, 0.35, a + Math.PI / 2, mul3(col, 0.95), mul3(col, 0.8), 1.6); }
    }
  }
  /// A soft light (window, lantern, forge) the night pass draws as a glow.
  const glow = (x, y, z, c, s, kind = "lamp") => glows.push({ x, y, z: z + LIFT, c, s, kind, owner: cur?.id });

  /// What makes a house more than a house: the tavern's sign, the smithy's forge, the mill's
  /// wheel, the manor's tower. Added after its walls and roof.
  function dress(type, q, eave, seed) {
    const [ux, uy] = q.u, vx = -uy, vy = ux, C = (s, t) => [q.c[0] + ux * s + vx * t, q.c[1] + uy * s + vy * t];
    const side = hash(seed * 2.2) < 0.5 ? 1 : -1;
    if (type === "tavern") {
      const [x, y] = C(q.a * 0.6, side * (q.b + 0.1)), [x2, y2] = C(q.a * 0.6, side * (q.b + 1.4));
      T.trim.quad(P(x, y, 3.25), P(x2, y2, 3.25), P(x2, y2, 3.33), P(x, y, 3.33), [ux, 0, -uy], [0, 0], [0.5, 0], [0.5, 0.05], [0, 0.05], lin(0x1a1714));
      const [sx, sy] = C(q.a * 0.6, side * (q.b + 1.0));
      T.trim.box(sx, sy, 2.25, 3.2, 0.04, 0.45, Math.atan2(uy, ux), lin(0x6a4a2a), lin(0x6a4a2a), 0.5);
      T.glow.box(sx, sy, 2.4, 2.75, 0.06, 0.2, Math.atan2(uy, ux), [0.8, 0.6, 0.15]);
      const [lx, ly] = C(-q.a * 0.3, side * (q.b + 0.35));
      T.glow.box(lx, ly, 2.4, 2.75, 0.13, 0.13, 0, [1.4, 0.9, 0.4]);
      glow(lx, ly, 2.6, [1, 0.62, 0.3], 4.5);
      const [bx, by] = C(-q.a * 0.1, side * (q.b + 0.8));
      T.trim.box(bx, by, 0, 0.45, 1.2, 0.2, Math.atan2(uy, ux), lin(0x5a4030), lin(0x7a5a40), 0.6);
    } else if (type === "smithy") {
      const [fx, fy] = C(q.a * 0.2, side * (q.b + 0.05));
      const p = (s, t, h) => { const [x, y] = C(q.a * 0.2 + s, side * (q.b + t)); return P(x, y, h); };
      T.glow.quad(p(-1.1, 0.06, 0.2), p(1.1, 0.06, 0.2), p(1.1, 0.06, 1.9), p(-1.1, 0.06, 1.9), [vx * side, 0, -vy * side], [0, 0], [0, 0], [0, 0], [0, 0], [1.6, 0.55, 0.12], [1.6, 0.55, 0.12], [0.5, 0.15, 0.03], [0.5, 0.15, 0.03]);
      T.clay.quad(p(-2, -0.1, 2.9), p(2, -0.1, 2.9), p(2, 2.2, 2.2), p(-2, 2.2, 2.2), null, [0, 1], [1.5, 1], [1.5, 0], [0, 0], [0.9, 0.75, 0.62]);
      for (const s of [-1.9, 1.9]) { const [x, y] = C(q.a * 0.2 + s, side * (q.b + 2.1)); T.trim.box(x, y, 0, 2.25, 0.09, 0.09, 0, lin(0x4a3828)); }
      const [ax, ay] = C(q.a * 0.2 + 1.2, side * (q.b + 1.4)); T.masonry.box(ax, ay, 0, 0.55, 0.3, 0.2, 0.3, lin(0x3a3634));
      glow(fx, fy, 1.0, [1, 0.45, 0.12], 6, "forge");
    } else if (type === "mill") {
      let best = null, bd = 1e9;
      for (const l of scene.waterLines || []) for (let i = 0; i < l.p.length - 1; i++) { const d = segDist(q.c[0], q.c[1], ...l.p[i], ...l.p[i + 1]); if (d < bd) { bd = d; best = [...l.p[i], ...l.p[i + 1]]; } }
      const toS = best ? Math.sign(((best[0] + best[2]) / 2 - q.c[0]) * vx + ((best[1] + best[3]) / 2 - q.c[1]) * vy) || 1 : 1;
      const [wx, wy] = C(0, toS * (q.b + 0.7)), R = 2.6, ax = Math.atan2(uy, ux);
      const hub = Math.max(1.2, R - 0.6 + Math.min(0, cur.drop));
      // A wheel that turns where the mill stands on running water (drawn by the life layer);
      // a mill away from water has none.
      // The wheel needs water under it: a leat is dug along that wall from the stream and back
      // into it (carved into the ground, painted and filled like a stream), and the wheel's foot
      // dips into it. (It used to stand half buried in dry grass.)
      if (bd < 30 && best && land.carve) {
        const near = (px, py) => { let bp = null, bdd = 1e9; for (const l of scene.waterLines || []) { if (l.k === "leat") continue; for (let i = 0; i < l.p.length - 1; i++) { const [x0, y0] = l.p[i], [x1, y1] = l.p[i + 1], dx = x1 - x0, dy = y1 - y0, L2 = dx * dx + dy * dy || 1, t = clamp(((px - x0) * dx + (py - y0) * dy) / L2, 0, 1), qx = x0 + dx * t, qy = y0 + dy * t, d = Math.hypot(px - qx, py - qy); if (d < bdd) { bdd = d; bp = [qx, qy]; } } } return bp; };
        const [lx, ly] = C(0, toS * (q.b + 1.0)), ext = q.a + 3;
        const up = [lx - ux * ext, ly - uy * ext], dn = [lx + ux * ext, ly + uy * ext], s0 = near(...up), s1 = near(...dn);
        if (s0 && s1) {
          const path = [s0, up, [lx - ux * 2, ly - uy * 2], [lx + ux * 2, ly + uy * 2], dn, s1];
          land.carve(path, 2.0, 1.4, 1.2);
          scene.waterLines.push({ k: "leat", w: 2.4, p: path });
        }
        const floor0 = cur.z, wz = hAt(wx, wy) - floor0, hubL = Math.max(wz + R - 0.1, 0.9);
        wheels.push({ x: wx, y: wy, z: hubL + LIFT, ang: ax, R, owner: cur?.id }); T.trim.box(wx, wy, hubL - 0.3, hubL + 0.3, 0.3, 0.6, ax, lin(0x3a2c20)); return;
      }
      if (bd >= 30) return;
      for (let k = 0; k < 12; k++) {
        const a = (k / 12) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a);
        T.trim.box(wx + ux * c * R, wy + uy * c * R, hub + s * R - 0.08, hub + s * R + 0.5, 0.55, 0.06, ax + Math.PI / 2, lin(0x5a4430));
        T.trim.box(wx + ux * c * R * 0.5, wy + uy * c * R * 0.5, hub + s * R * 0.5 - 0.05, hub + s * R * 0.5 + 0.05, R * 0.5, 0.05, ax, lin(0x4a3828));
      }
      T.trim.box(wx, wy, hub - 0.3, hub + 0.3, 0.3, 0.6, ax, lin(0x3a2c20));
    } else if (type === "manor") {
      const [tx, ty] = C(q.a, side * q.b);
      roundTower(tx, ty, 2.2, eave + 3.5, { cone: 5.5, sides: 12, coneTint: [0.55, 0.56, 0.62], slits: [3, 6] });
    } else if (type === "hall" || type === "barn") {
      const p = (s, t, h) => { const [x, y] = C(s, side * (q.b + t)); return P(x, y, h); };
      T.trim.quad(p(-1.4, 0.05, 0), p(1.4, 0.05, 0), p(1.4, 0.05, Math.min(3.2, eave - 0.4)), p(-1.4, 0.05, Math.min(3.2, eave - 0.4)), [vx * side, 0, -vy * side], [0, 0], [1.5, 0], [1.5, 1.5], [0, 1.5], lin(0x3a2c20));
    }
  }

  const tintOf = (kind, seed) => (kind === "timber" ? pick(plaster, hash(seed * 2.2)) : kind === "stone" ? pick(stoneTint, hash(seed)) : pick(plankTint, hash(seed * 3.1)));
  const H = (k) => (seed) => hash(seed * k);
  const STYLE = {
    cottage: { kind: (s) => (H(1)(s) < 0.62 ? "timber" : H(1.9)(s) < 0.6 ? "stone" : "plank"), mat: (s) => (H(4.4)(s) < 0.3 ? "slate" : "clay"), eave: (s) => 3.4 + H(5.1)(s) * 1.6, pitch: 50, hip: (s) => H(7.3)(s) < 0.2, dormers: true, chimney: true },
    townhouse: { kind: (s) => (H(1)(s) < 0.8 ? "timber" : "stone"), mat: (s) => (H(4.4)(s) < 0.35 ? "slate" : "clay"), eave: (s) => 6.2 + H(5.1)(s) * 1.2, pitch: 56, hip: () => false, dormers: true, chimney: true, jetty: true },
    hall: { kind: (s) => (H(1)(s) < 0.5 ? "plank" : "stone"), mat: (s) => (H(4.4)(s) < 0.4 ? "slate" : "clay"), eave: (s) => 3.8 + H(5.1)(s) * 0.8, pitch: 54, hip: (s) => H(7.3)(s) < 0.5 },
    barn: { kind: () => "plank", mat: (s) => (H(4.4)(s) < 0.3 ? "slate" : "clay"), eave: (s) => 3.2 + H(5.1)(s) * 0.8, pitch: 52, hip: (s) => H(7.3)(s) < 0.6 },
    manor: { kind: () => "stone", mat: (s) => (H(4.4)(s) < 0.6 ? "slate" : "clay"), eave: (s) => 6.4 + H(5.1)(s), pitch: 52, hip: (s) => H(7.3)(s) < 0.6, dormers: true, chimney: true },
    tavern: { kind: () => "timber", mat: () => "clay", eave: (s) => 5.8 + H(5.1)(s) * 0.8, pitch: 54, hip: () => false, dormers: true, chimney: true, jetty: true },
    smithy: { kind: () => "stone", mat: (s) => (H(4.4)(s) < 0.5 ? "slate" : "clay"), eave: () => 3.0, pitch: 44, hip: () => false },
    mill: { kind: (s) => (H(1)(s) < 0.6 ? "stone" : "timber"), mat: () => "clay", eave: (s) => 5 + H(5.1)(s), pitch: 52, hip: () => false },
    shed: { kind: (s) => (H(1)(s) < 0.6 ? "plank" : H(1.9)(s) < 0.6 ? "timber" : "stone"), mat: (s) => (H(4.4)(s) < 0.25 ? "slate" : "clay"), eave: (s) => 2.3 + H(5.1)(s), pitch: 42, hip: () => false },
  };
  /// Buildings that are not a box with a roof.
  const SPECIAL = {
    market(q, seed) {
      const [ux, uy] = q.u, vx = -uy, vy = ux, C = (s, t) => [q.c[0] + ux * s + vx * t, q.c[1] + uy * s + vy * t];
      T.masonry.box(q.c[0], q.c[1], -0.3, 0.35, q.a + 0.4, q.b + 0.4, Math.atan2(uy, ux), lin(0xb0a490), lin(0xc0b4a0), 2);
      const step = (2 * q.a) / Math.max(2, Math.round(q.a / 2));
      for (let s = -q.a; s <= q.a + 0.01; s += step) for (const t of [-q.b, q.b]) { const [x, y] = C(s, t); T.trim.box(x, y, 0.35, 3.6, 0.17, 0.17, Math.atan2(uy, ux), lin(0x4a3828)); }
      roof({ c: q.c, u: q.u, a: q.a, b: q.b, eave: 3.6, rise: Math.min(q.b * 1.3, 6), hip: true, mat: "clay", tint: pick(clayTint, hash(seed)), wall: "timber", gable: STONE, oe: 0.7, og: 0.6, seed, sag: 0.1 });
      const cloth = [[1.2, 0.5, 0.35], [0.4, 0.5, 0.75], [0.9, 0.8, 0.45], [0.4, 0.6, 0.4]];
      for (let i = 0; i < 4; i++) { const [x, y] = C((i - 1.5) * q.a * 0.45, (hash(seed + i) - 0.5) * q.b); T.trim.box(x, y, 0.35, 1.2, 0.8, 0.45, Math.atan2(uy, ux), lin(0x6a4c34), mul3(cloth[i], 0.6)); }
    },
    windmill(q, seed) {
      const [x, y] = q.c, rr = 3.2, h = 11;
      roundTower(x, y, rr, h, { cone: 3.2, sides: 10, coneTint: [0.62, 0.5, 0.42], coneMat: "clay", slits: [3, 7] });
      const a = hash(seed) * 6.28, ux = Math.cos(a), uy = Math.sin(a), hubX = x + ux * (rr + 0.6), hubY = y + uy * (rr + 0.6), hz = h + 0.9;
      T.trim.box(hubX, hubY, hz - 0.35, hz + 0.35, 0.4, 0.35, a, lin(0x3a2c20));
      for (let k = 0; k < 4; k++) {
        const t = (k * Math.PI) / 2 + 0.4, c = Math.cos(t), s = Math.sin(t);
        for (let d = 0.6; d < 8.5; d += 0.5) T.trim.box(hubX - uy * c * d, hubY + ux * c * d, hz + s * d - 0.06, hz + s * d + 0.06, 0.06, d > 2 ? 0.8 : 0.08, a, lin(0x5a4836));
      }
    },
    watchtower(q) {
      const [x, y] = q.c, ang = Math.atan2(q.u[1], q.u[0]), h = 15;
      T.masonry.box(x, y, Math.min(0, cur.drop) - 0.5, h, 2.4, 2.4, ang, STONE, lin(0x8a8070), 3);
      T.masonry.box(x, y, h, h + 0.4, 2.8, 2.8, ang, lin(0xb0a490), lin(0x8a8070), 3);
      for (const [s, t] of [[-1, -1], [1, -1], [1, 1], [-1, 1], [0, -1], [0, 1], [-1, 0], [1, 0]]) T.masonry.box(x + Math.cos(ang) * s * 2.5 - Math.sin(ang) * t * 2.5, y + Math.sin(ang) * s * 2.5 + Math.cos(ang) * t * 2.5, h + 0.4, h + 1.6, 0.4, 0.4, ang, mul3(STONE, 0.95), mul3(STONE, 0.8), 3);
      glow(x, y, h + 1.0, [1, 0.6, 0.3], 5);
    },
    wizard(q) {
      const [x, y] = q.c;
      roundTower(x, y, 3.4, 20, { cone: 11, sides: 16, coneTint: [0.42, 0.42, 0.55], slits: [4, 9, 14, 18], tint: lin(0xcfc6b8) });
      roundTower(x + 3.2, y + 1.2, 1.4, 14, { cone: 5, sides: 10, coneTint: [0.42, 0.42, 0.55] });
      glow(x, y, 18.5, [0.55, 0.7, 1.4], 6, "magic");
    },
    well(q) {
      const [x, y] = q.c;
      for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2; T.masonry.box(x + Math.cos(a) * 0.95, y + Math.sin(a) * 0.95, -0.2, 0.85, 0.32, 0.2, a + Math.PI / 2, mul3(STONE, 0.8 + hash(i) * 0.3), lin(0x9a8e7c), 1); }
      for (const s of [-1, 1]) T.trim.box(x + s * 1.0, y, 0, 2.3, 0.08, 0.08, 0, lin(0x4a3828));
      T.trim.box(x, y, 2.0, 2.1, 1.1, 0.05, 0, lin(0x3a2c20));
      for (const s of [-1, 1]) T.clay.quad(P(x - 1.3, y + s * 0.9, 2.1), P(x + 1.3, y + s * 0.9, 2.1), P(x + 1.3, y, 2.7), P(x - 1.3, y, 2.7), null, [0, 0], [1, 0], [1, 0.5], [0, 0.5], [1.1, 0.85, 0.7]);
      T.trim.quad(P(x - 0.75, y - 0.75, 0.6), P(x + 0.75, y - 0.75, 0.6), P(x + 0.75, y + 0.75, 0.6), P(x - 0.75, y + 0.75, 0.6), [0, 1, 0], [0, 0], [0, 0], [0, 0], [0, 0], lin(0x0a0c0c));
    },
    stones(q, seed) {
      const [x, y] = q.c, n = 9, R = 6.5;
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2 + hash(seed + i) * 0.2, h = 2.2 + hash(seed * 3 + i) * 1.6, px = x + Math.cos(a) * R, py = y + Math.sin(a) * R;
        T.masonry.box(px, py, -0.4, h, 0.55, 0.32, a + Math.PI / 2 + (hash(i) - 0.5) * 0.3, mul3(lin(0x9a968c), 0.8 + hash(i * 7) * 0.3), lin(0x6a665e), 1.5);
        T.glow.box(px - Math.cos(a) * 0.34, py - Math.sin(a) * 0.34, h * 0.4, h * 0.7, 0.12, 0.02, a + Math.PI / 2, [0.15, 0.3, 0.6]);
      }
      T.masonry.box(x, y, -0.3, 0.9, 1.4, 0.7, hash(seed) * 3, lin(0x8a867c), lin(0x6a665e), 1.5);
      glow(x, y, 1.2, [0.45, 0.65, 1.3], 7, "magic");
    },
    lantern(q) {
      const [x, y] = q.c;
      T.trim.box(x, y, 0, 3.1, 0.07, 0.07, 0, lin(0x1e1c1a));
      T.trim.box(x + 0.35, y, 3.0, 3.06, 0.38, 0.03, 0, lin(0x1e1c1a));
      T.glow.box(x + 0.62, y, 2.55, 2.9, 0.11, 0.11, 0, [1.5, 1.0, 0.45]);
      glow(x + 0.62, y, 2.7, [1, 0.66, 0.32], 5);
    },
  };
  const shapeOf = { shed: [1.6, 2.6, 1.4, 1.3], cottage: [2.8, 2.4, 2.4, 1.2], townhouse: [3.2, 1.4, 3.0, 1.0], barn: [5.5, 3, 4, 1.5], hall: [7, 4, 3.6, 1], manor: [7, 3, 5, 1.5], tavern: [5, 2, 3.4, 0.8], smithy: [3, 1, 2.6, 0.6], mill: [4, 1.5, 3.2, 0.8], market: [6, 2, 3.5, 1], windmill: [3.4, 0, 3.4, 0], watchtower: [2.8, 0, 2.8, 0], wizard: [4.5, 0, 4.5, 0], well: [1.3, 0, 1.3, 0], stones: [7.5, 0, 7.5, 0], lantern: [0.8, 0, 0.8, 0] };
  const sized = (type, v1, v2) => { const [a0, ar, b0, br] = shapeOf[type]; return [a0 + v1 * ar, b0 + v2 * br]; };

  /// One building on a rectangle, of any type in BUILDING_TYPES but the church.
  function building(id, type, x, y, ang, a, b, set) {
    const ux = Math.cos(ang), uy = Math.sin(ang), seed = Math.abs(x * 3.7 + y * 1.3) + 1;
    const ring = [[-a, -b], [a, -b], [a, b], [-a, b], [-a, -b]].map(([s, t]) => [x + ux * s - uy * t, y + uy * s + ux * t]);
    const q = { c: [x, y], u: [ux, uy], a, b };
    begin(id, type, x, y, Math.hypot(a, b) + (type === "windmill" ? 7 : 0), ring, set);
    if (SPECIAL[type]) { SPECIAL[type](q, seed); return end({ rings: [ring] }); }
    const st = STYLE[type] || STYLE.cottage;
    const kind = st.kind(seed), tint = tintOf(kind, seed), mat0 = st.mat(seed);
    const eave = st.eave(seed), rf = roofFor(type, x, y, seed, mat0, mat0 === "clay" ? pick(clayTint, hash(seed * 6.6)) : pick(slateTint, hash(seed * 6.6))), mat = rf.mat, rtint = rf.rtint;
    walls(ring, eave, kind, tint, hash(seed) * WALL_W, { jetty: st.jetty && kind === "timber" && eave > 5, quoins: high && kind === "stone" && type !== "shed" });
    const pitch = rad(st.pitch + hash(seed * 6.2) * 8 + (rf.thatch ? 6 : 0)), rise = Math.min(b * Math.tan(pitch), 7.5);
    const dormers = st.dormers && a > 3 && hash(seed * 2.1) < 0.5 ? [{ s: (hash(seed * 4.4) - 0.5) * a * 0.6, side: hash(seed * 3.3) < 0.5 ? 1 : -1 }] : [];
    const chimneys = type === "smithy" ? [{ s: -a + 0.8, t: 0, up: 1.2, big: true }] : st.chimney && hash(seed * 8.1) < 0.8 ? [{ s: (hash(seed * 9.1) < 0.5 ? 1 : -1) * (a - 0.4), t: 0, up: hash(seed) * 0.5 }] : [];
    roof({ c: [x, y], u: [ux, uy], a, b, eave, rise, hip: st.hip(seed) || (rf.thatch && hash(seed * 4.1) < 0.4), mat, tint: rtint, wall: kind, gable: tint, oe: rf.thatch ? 0.7 : type === "shed" ? 0.3 : 0.45, og: 0.28, seed, sag: high ? 0.05 + hash(seed * 8.8) * 0.15 : 0.05, dormers, chimneys });
    dress(type, q, eave, seed);
    return end({ rings: [ring] });
  }

  /// A cross gable over one side of a house, with a short wing standing out under it when the
  /// ground is free: the L and T plans of a real old house rather than a box.
  function crossWing(q, eave, rise, pitch, kind, tint, mat, rtint, seed) {
    const side = hash(seed * 6.3) < 0.5 ? 1 : -1, b2 = clamp(q.a * 0.3, 1.5, 2.6);
    const sc = clamp((hash(seed * 7.9) - 0.5) * 2 * (q.a - b2), -(q.a - b2 - 0.3), q.a - b2 - 0.3);
    const [ux, uy] = q.u, vx = -uy, vy = ux, C = (s, t) => [q.c[0] + ux * s + vx * t, q.c[1] + uy * s + vy * t];
    let proj = 1.3 + hash(seed * 8.3) * 1.9;
    for (let s = sc - b2 - 0.5; s <= sc + b2 + 0.5 && proj; s += 1) for (let t = q.b + 0.6; t <= q.b + proj + 0.8; t += 1) { const [x, y] = C(s, side * t); if (occ.at(x, y)) { proj = 0; break; } }
    let ring = null;
    if (proj) {
      ring = [C(sc - b2, side * (q.b - 0.3)), C(sc + b2, side * (q.b - 0.3)), C(sc + b2, side * (q.b + proj)), C(sc - b2, side * (q.b + proj)), C(sc - b2, side * (q.b - 0.3))];
      walls(ring, eave, kind, tint, 0, { quoins: high && kind === "stone" });
      occ.fill([ring.slice(0, -1)]); houses.fill([ring.slice(0, -1)]);
    }
    const rise2 = Math.min(b2 * Math.tan(pitch), rise * 0.82), a2 = (q.b + proj) / 2;
    roof({ c: C(sc, side * a2), u: [vx * side, vy * side], a: a2, b: b2, eave, rise: rise2, hip: false, mat, tint: mul3(rtint, 0.96), wall: kind, gable: mul3(tint, 0.95), oe: 0.35, og: proj ? 0.3 : 0.12, seed: seed + 5, sag: 0 });
    return ring;
  }
  /// A low shed against one long wall, its roof running down from under the eaves.
  function leanTo(q, eave, kind, tint, mat, rtint, seed) {
    const side = hash(seed * 2.7) < 0.5 ? 1 : -1, d = 1.9 + hash(seed * 3.9) * 0.9, L = q.a * (0.4 + hash(seed * 4.7) * 0.4);
    const [ux, uy] = q.u, vx = -uy, vy = ux, s0 = (hash(seed * 5.3) - 0.5) * (q.a - L);
    const C = (s, t) => [q.c[0] + ux * s + vx * t, q.c[1] + uy * s + vy * t];
    for (let s = s0 - L; s <= s0 + L; s += 1) for (let t = q.b + 0.6; t <= q.b + d + 0.6; t += 1) { const [x, y] = C(s, side * t); if (occ.at(x, y)) return null; }
    const h1 = Math.min(eave - 0.35, 3.3), h0 = Math.max(1.9, h1 - d * 0.6);
    const ring = [C(s0 - L, side * q.b), C(s0 + L, side * q.b), C(s0 + L, side * (q.b + d)), C(s0 - L, side * (q.b + d)), C(s0 - L, side * q.b)];
    walls(ring, h0, kind, tint, 0);
    for (const e of [-1, 1]) {
      const [ax, ay] = C(s0 + e * L, side * q.b), [bx, by] = C(s0 + e * L, side * (q.b + d));
      T[kind].tri(P(ax, ay, h0), P(bx, by, h0), P(ax, ay, h1), [ux * e, 0, -uy * e], [0, 0.3], [d / WALL_W, 0.3], [0, 0.3 + (h1 - h0) / STOREY], mul3(tint, 0.8));
    }
    const lap = mat === "clay" ? 2.6 : 2.2, sl = Math.hypot(d + 0.4, h1 - h0);
    const p = (s, t, h) => { const [x, y] = C(s, side * t); return P(x, y, h); };
    T[mat].quad(p(s0 - L - 0.2, q.b - 0.05, h1 + 0.12), p(s0 + L + 0.2, q.b - 0.05, h1 + 0.12), p(s0 + L + 0.2, q.b + d + 0.35, h0 - 0.12), p(s0 - L - 0.2, q.b + d + 0.35, h0 - 0.12), null, [0, sl / lap], [(2 * L) / lap, sl / lap], [(2 * L) / lap, 0], [0, 0], mul3(rtint, 0.95), mul3(rtint, 0.95), mul3(rtint, 0.78), mul3(rtint, 0.78));
    occ.fill([ring.slice(0, -1)]); houses.fill([ring.slice(0, -1)]);
    return ring;
  }
  function lid(ring, h, col) {
    const shape = new THREE.Shape(ring.slice(0, -1).map(([x, y]) => new THREE.Vector2(x, y)));
    const g = new THREE.ShapeGeometry(shape), p = g.getAttribute("position"), idx = g.getIndex();
    for (let i = 0; i < idx.count; i += 3) {
      const v = [0, 1, 2].map((q) => { const j = idx.getX(i + q); return P(p.getX(j), p.getY(j), h); });
      T.trim.tri(v[0], v[1], v[2], [0, 1, 0], [0, 0], [0.3, 0], [0, 0.3], col);
    }
    g.dispose();
  }

  // ---- roads and water claim their ground ----
  for (const l of scene.lines) occ.stroke(l.p, l.k === "trail" ? l.w / 2 + 0.3 : l.w / 2 + 0.8);
  for (const l of scene.waterLines || []) occ.stroke(l.p, l.w / 2 + 1.2);
  // A drawn wall clears its own way: nothing stands on it, and houses in its path make room.
  const drawnWalls = (edits.drawn || []).filter((d) => d?.k === "wall" && d.p?.length > 1);
  for (const d of drawnWalls) occ.stroke(d.p, 2.6);
  const drawnCuts = (edits.drawn || []).filter((d) => d?.p?.length > 1);
  const underWall = (ring) => drawnCuts.some((d) => {
    const m = d.k === "wall" ? 2.2 : d.k === "lake" ? 0 : (d.w || 5) / 2 + 0.6;
    if (d.k === "lake") return ring.some(([x, y]) => insideRing([...d.p, d.p[0]], x, y));
    return ring.some(([x, y]) => d.p.some((p, i) => i && segDist(x, y, ...d.p[i - 1], ...p) < m)) || d.p.some(([x, y]) => insideRing(ring, x, y));
  });
  for (const p of [...scene.water, ...scene.pools]) occ.fill(p);

  // ---- the church first, so nothing is built in its yard ----
  let church = null;
  {
    const fr = landmark >= 0 ? landmarkRect(scene, landmark) : null;
    if (fr && inside(fr.c[0], fr.c[1], 25)) {
      const ring = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([s, t]) => [fr.c[0] + fr.u[0] * s * fr.a - fr.u[1] * t * fr.b, fr.c[1] + fr.u[1] * s * fr.a + fr.u[0] * t * fr.b]);
      begin("church", "church", fr.c[0], fr.c[1], Math.hypot(fr.a, fr.b) + 4, ring);
      church = buildChurch(fr);
      end({ rings: [church.yard.concat([church.yard[0]])] });
      occ.fill([church.yard]);
    }
  }

  // ---- houses on the real footprints ----
  const eaveOf = (w) => (w.s ? 2.7 : clamp(0.5 + (w.h >= 9 ? 2.4 : w.h >= 6.4 ? 1.9 : 1.5) * 2.75 + (hash(w.g * 3.1) - 0.5) * 0.7 + (w.h % 1) * 0.3, 3.4, 7.6));
  const roofsByG = new Map();
  for (const f of scene.roofs) { if (!roofsByG.has(f.g)) roofsByG.set(f.g, []); roofsByG.get(f.g).push(f); }
  const pitchOf = (g, mat) => rad((mat === "slate" ? 54 : 50) + hash(g * 5.3) * 8);
  // Wealth falls away from the church: the poorer houses at the edge of town are thatched,
  // slate is for the rich near the middle. Thatch rides in the slate material, flagged by a red
  // tint channel over 5 (green carries its shade).
  const LM = (() => { const fr = landmark >= 0 ? landmarkRect(scene, landmark) : null; return fr ? fr.c : [0, 0]; })();
  let farR = 0; for (const [x, y] of area) farR = Math.max(farR, Math.hypot(x - LM[0], y - LM[1]));
  const wealth = (x, y) => 1 - smooth01(farR * 0.12, farR * 0.8, Math.hypot(x - LM[0], y - LM[1]));
  const THATCHY = { cottage: 1, shed: 1, barn: 1, smithy: 0.8, mill: 0.7, hall: 0.4, townhouse: 0.3 };
  function roofFor(type, x, y, seed, mat, rtint) {
    const t = THATCHY[type] || 0, p = t * Math.pow(1 - wealth(x, y), 1.6) * 0.6;
    if (hash(seed * 13.7 + 0.21) < p) { stats.thatch = (stats.thatch || 0) + 1; const sh = 0.8 + hash(seed * 3.1) * 0.35; return { mat: "slate", rtint: [10, sh, sh], thatch: true }; }
    if (mat === "clay" && hash(seed * 5.9) < wealth(x, y) * 0.2) return { mat: "slate", rtint: pick(slateTint, hash(seed * 2.2)) };
    return { mat, rtint };
  }
  const keep = scene.walls.map((w) => { const [cx, cy] = ringCentre(w.p); return inside(cx, cy, 14); });
  scene.walls.forEach((w, wi) => { if (keep[wi]) { occ.fill([w.p.slice(0, -1)]); houses.fill([w.p.slice(0, -1)]); } });
  const nearLine = (x, y, test, d) => scene.lines.some((l) => test(l) && l.p.some((p, i) => i && segDist(x, y, ...l.p[i - 1], ...p) < d + l.w / 2));
  const nearWater = (x, y, d) => (scene.waterLines || []).some((l) => l.p.some((p, i) => i && segDist(x, y, ...l.p[i - 1], ...p) < d));
  let unit = 0, lastGroup = -1;
  const KINDS = ["timber", "stone", "plank"];

  // ---- big footprints: halls, chapels, courtyards, markets; huge ones become castles ----
  const BIG = 420, HUGE = 1700;
  // Castles are rare: only the largest few footprints, well apart; other huge ones become halls.
  const castleOK = new Set();
  {
    const huge = scene.walls.map((w, wi) => [wi, Math.abs(ringArea(w.p)), ringCentre(w.p)]).filter(([, A]) => A >= HUGE).sort((a, b) => b[1] - a[1]);
    const kept = [], most = Math.max(1, Math.round((half * half) / 80000));
    for (const [wi, , c] of huge) if (kept.length < most && kept.every((k) => Math.hypot(k[0] - c[0], k[1] - c[1]) > 320)) { kept.push(c); castleOK.add(wi); }
  }
  const BANNER = [lin(0x9a2a20), lin(0x2a3f8a), lin(0xb08a30), lin(0x2a6a3a)];
  /// A run of curtain wall along pts (closed), H high, TH thick, crenellated on the outer side.
  function curtain(pts, H, TH, sign, closed = true) {
    const n = pts.length, col = STONE;
    for (let i = 0; i < (closed ? n : n - 1); i++) {
      const [ax, ay] = pts[i], [bx, by] = pts[(i + 1) % n], L = Math.hypot(bx - ax, by - ay);
      if (L < 0.5) continue;
      const mx = (ax + bx) / 2, my = (ay + by) / 2, ang = Math.atan2(by - ay, bx - ax), nx = ((by - ay) / L) * sign, ny = (-(bx - ax) / L) * sign;
      T.masonry.box(mx, my, Math.min(0, cur.drop) - 0.5, H, L / 2 + 0.05, TH / 2, ang, col, lin(0x9a8e7c), 3);
      for (let s = -L / 2 + 0.6; s < L / 2 - 0.3; s += 1.9) T.masonry.box(mx + Math.cos(ang) * s + nx * (TH / 2 - 0.3), my + Math.sin(ang) * s + ny * (TH / 2 - 0.3), H, H + 1.1, 0.5, 0.3, ang, mul3(col, 0.92 + hash(s + mx) * 0.12), mul3(col, 0.75), 1.6);
    }
  }
  function simplify(ring, step) {
    const out = [];
    for (let i = 0; i < ring.length - 1; i++) { const p = ring[i]; if (!out.length || Math.hypot(p[0] - out[out.length - 1][0], p[1] - out[out.length - 1][1]) > step) out.push(p); }
    return out;
  }
  function castle(id, ring, cx, cy, reach, A, seed) {
    begin(id, "castle", cx, cy, reach, ring);
    const sign = ringArea(ring) > 0 ? 1 : -1;
    const inner = offsetRing(ring, -1.6), pts = simplify(inner, 2.5);
    const H = 9 + hash(seed) * 3;
    curtain(pts, H, 2.6, sign);
    // Towers where the wall turns, and along long runs.
    const towers = [];
    for (let i = 0; i < pts.length; i++) {
      const p = pts[(i - 1 + pts.length) % pts.length], c = pts[i], q = pts[(i + 1) % pts.length];
      const d1 = Math.atan2(c[1] - p[1], c[0] - p[0]), d2 = Math.atan2(q[1] - c[1], q[0] - c[0]);
      let turn = Math.abs(d2 - d1); if (turn > Math.PI) turn = 2 * Math.PI - turn;
      if (turn > 0.5 && towers.every((t) => Math.hypot(t[0] - c[0], t[1] - c[1]) > 14)) towers.push(c);
    }
    for (let i = 0; i < pts.length && towers.length < 16; i++) { const c = pts[i]; if (towers.every((t) => Math.hypot(t[0] - c[0], t[1] - c[1]) > 34)) towers.push(c); }
    towers.slice(0, 16).forEach(([x, y], k) => {
      const cone = hash(seed + k * 1.7) < 0.5;
      roundTower(x, y, 3.4, H + 4.5, cone ? { cone: 6, coneTint: [0.5, 0.52, 0.58], slits: [4, 8, 11] } : { slits: [4, 8, 11] });
      if (k % 2 === 0) { const bc = BANNER[Math.floor(hash(seed) * 4)]; T.trim.box(x, y, H + 5.5, H + (cone ? 12.5 : 9), 0.04, 0.04, 0, lin(0x2a2622)); T.trim.quad(P(x, y, H + (cone ? 12 : 8.5)), P(x + 1.6, y, H + (cone ? 12 : 8.5)), P(x + 1.6, y, H + (cone ? 11 : 7.5)), P(x, y, H + (cone ? 11 : 7.5)), [0, 0, 1], [0, 0], [0, 0], [0, 0], [0, 0], bc); }
    });
    // The gatehouse on the side nearest a road.
    let gi = 0, gd = 1e9;
    for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2; for (const l of scene.lines) for (let j = 1; j < l.p.length; j++) { const d = segDist(mx, my, ...l.p[j - 1], ...l.p[j]); if (d < gd) { gd = d; gi = i; } } }
    {
      const a = pts[gi], b = pts[(gi + 1) % pts.length], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L, ang = Math.atan2(uy, ux);
      for (const sd of [-1, 1]) roundTower(mx + ux * sd * 4.6, my + uy * sd * 4.6, 2.9, H + 6, { slits: [5, 9, 12], sides: 12 });
      T.masonry.box(mx, my, H - 3, H + 3, 4.2, 2.2, ang, STONE, lin(0x9a8e7c), 3);
      const nx = uy * sign, ny = -ux * sign;
      T.trim.quad(P(mx - ux * 1.9 + nx * 2.25, my - uy * 1.9 + ny * 2.25, 0), P(mx + ux * 1.9 + nx * 2.25, my + uy * 1.9 + ny * 2.25, 0), P(mx + ux * 1.9 + nx * 2.25, my + uy * 1.9 + ny * 2.25, 5), P(mx - ux * 1.9 + nx * 2.25, my - uy * 1.9 + ny * 2.25, 5), [nx, 0, -ny], [0, 0], [0, 0], [0, 0], [0, 0], lin(0x0e0c0a));
      for (const sd of [-1, 1]) glow(mx + ux * sd * 2.4 + nx * 2.6, my + uy * sd * 2.4 + ny * 2.6, 4.5, [1, 0.6, 0.28], 5, "torch");
    }
    // The keep: a square tower near the middle, with turrets.
    let kx = cx, ky = cy;
    if (!insideRing(ring, kx, ky)) { kx = (ring[0][0] + ring[Math.floor(ring.length / 2)][0]) / 2; ky = (ring[0][1] + ring[Math.floor(ring.length / 2)][1]) / 2; }
    let room = 1e9; for (let i = 0; i < pts.length; i++) room = Math.min(room, segDist(kx, ky, ...pts[i], ...pts[(i + 1) % pts.length]));
    const ks = clamp(Math.min(room - 6, Math.sqrt(A) * 0.18), 5, 11), KH = H + 12 + hash(seed * 3) * 6, kang = Math.atan2(pts[1][1] - pts[0][1], pts[1][0] - pts[0][0]);
    if (room > 9) {
      T.masonry.box(kx, ky, Math.min(0, cur.drop) - 0.5, KH, ks, ks, kang, STONE, lin(0x9a8e7c), 3);
      for (let i = 0; i < 4; i++) { const a = kang + (i * Math.PI) / 2; for (let s = -ks + 0.6; s < ks - 0.3; s += 1.9) T.masonry.box(kx + Math.cos(a) * s - Math.sin(a) * (ks - 0.3), ky + Math.sin(a) * s + Math.cos(a) * (ks - 0.3), KH, KH + 1.2, 0.5, 0.3, a, STONE, mul3(STONE, 0.8), 1.6); }
      for (const [es, et] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const x = kx + Math.cos(kang) * es * ks - Math.sin(kang) * et * ks, y = ky + Math.sin(kang) * es * ks + Math.cos(kang) * et * ks; LIFT += KH - 3; roundTower(x, y, 1.8, 6, { cone: 4, coneTint: [0.5, 0.52, 0.58], sides: 10 }); LIFT -= KH - 3; }
      for (let i = 0; i < 4; i++) { const a = kang + (i * Math.PI) / 2, nx = Math.cos(a), ny = Math.sin(a); for (const h of [KH * 0.45, KH * 0.7]) { const x = kx + nx * (ks + 0.02), y = ky + ny * (ks + 0.02); T.glow.quad(P(x - ny * 0.35, y + nx * 0.35, h), P(x + ny * 0.35, y - nx * 0.35, h), P(x + ny * 0.35, y - nx * 0.35, h + 1.6), P(x - ny * 0.35, y + nx * 0.35, h + 1.6), [nx, 0, -ny], [0, 0], [0, 0], [0, 0], [0, 0], [0.9, 0.55, 0.22]); } }
      const bc = BANNER[Math.floor(hash(seed * 7) * 4)];
      T.trim.box(kx, ky, KH, KH + 7, 0.06, 0.06, 0, lin(0x2a2622));
      T.trim.quad(P(kx, ky, KH + 6.8), P(kx + 2.6, ky, KH + 6.5), P(kx + 2.6, ky, KH + 5.0), P(kx, ky, KH + 5.2), [0, 0, 1], [0, 0], [0, 0], [0, 0], [0, 0], bc);
      smoke.push({ x: kx + ks * 0.5, y: ky, z: KH + 1 + LIFT, owner: id });
    }
    stats.castles = (stats.castles || 0) + 1;
    return end({ rings: [ring] });
  }
  /// 400 to 1,700 square metres: a chapel or great hall if long, a courtyard range, a covered
  /// market or a guildhall if squarish.
  function bigStructure(id, ring, cx, cy, reach, A, fr, seed) {
    const ratio = fr.a / Math.max(fr.b, 0.5), roll = hash(seed * 1.91);
    const long = ratio > 1.7;
    const kind = long ? (roll < 0.4 ? "chapel" : roll < 0.7 ? "greathall" : "tithebarn") : (roll < 0.45 ? "courtyard" : roll < 0.72 ? "covered" : "guildhall");
    begin(id, kind, cx, cy, reach, ring);
    if (kind === "chapel") { const ch = buildChurch({ ...fr, a: Math.min(fr.a, 17), b: clamp(fr.b, 5.5, 7) }, true); stats.big = (stats.big || 0) + 1; return end({ rings: [ring, ch.yard.concat([ch.yard[0]])] }); }
    if (kind === "covered") { SPECIAL.market({ c: fr.c, u: fr.u, a: fr.a * 0.92, b: fr.b * 0.92 }, seed); stats.big = (stats.big || 0) + 1; return end({ rings: [ring] }); }
    const stone = kind === "guildhall" || kind === "courtyard" ? "stone" : "timber";
    const tint = tintOf(stone, seed), mat = kind === "tithebarn" ? "clay" : hash(seed * 2.2) < 0.5 ? "slate" : "clay";
    const rtint = mat === "clay" ? pick(clayTint, hash(seed * 3.3)) : pick(slateTint, hash(seed * 3.3));
    if (kind === "courtyard") {
      // Ranges round the edge, a yard in the middle with a well.
      const pts = simplify(ring, 4), sign = ringArea(ring) > 0 ? 1 : -1, D = 3.6, eave = 6 + hash(seed) * 1.5;
      for (let i = 0; i < pts.length; i++) {
        const [ax, ay] = pts[i], [bx, by] = pts[(i + 1) % pts.length], L = Math.hypot(bx - ax, by - ay);
        if (L < 6) continue;
        const ux = (bx - ax) / L, uy = (by - ay) / L, nx = -uy * sign, ny = ux * sign;
        const c = [(ax + bx) / 2 + nx * D, (ay + by) / 2 + ny * D];
        const rg = [[-1, -1], [1, -1], [1, 1], [-1, 1], [-1, -1]].map(([s, t]) => [c[0] + ux * s * L / 2 - uy * t * D, c[1] + uy * s * L / 2 + ux * t * D]);
        walls(rg, eave, i % 3 ? stone : "timber", tint, i * 2.1, { quoins: high });
        roof({ c, u: [ux, uy], a: L / 2 + 0.3, b: D, eave, rise: D * 1.1, hip: false, mat, tint: rtint, wall: stone, gable: tint, oe: 0.4, og: 0.25, seed: seed + i, sag: 0.08, dormers: L > 14 ? [{ s: 0, side: 1 }] : [], chimneys: hash(seed + i) < 0.5 ? [{ s: L / 2 - 1, t: 0, up: 0.6 }] : [] });
      }
      SPECIAL.well({ c: fr.c, u: fr.u, a: 1.3, b: 1.3 }, seed);
    } else {
      const eave = kind === "guildhall" ? 8.5 : kind === "greathall" ? 7.5 : 5.5;
      walls(ring, eave, stone, tint, hash(seed) * WALL_W, { quoins: high && stone === "stone" });
      // Not one slab: the roof in two lengths of different height, sag and weathering, a cross
      // gable partway along, a lean-to aisle down one side, as a hall grows over the years.
      for (const q of footprintRects(ring)) {
        const rise = Math.min(q.b * 1.25, 11), hipped = kind !== "tithebarn" && hash(seed + q.a) < 0.5;
        const common = { b: q.b, mat, wall: stone, gable: tint, oe: 0.5, og: 0.3, dormers: [] };
        if (q.a > 7) {
          const [ux, uy] = q.u, k = 0.2 + hash(seed * 4.1) * 0.35, cut = -q.a + 2 * q.a * k;
          const a1 = (cut + q.a) / 2, a2 = (q.a - cut) / 2, c1 = [q.c[0] + ux * (cut - a1), q.c[1] + uy * (cut - a1)], c2 = [q.c[0] + ux * (cut + a2), q.c[1] + uy * (cut + a2)];
          const lowFirst = hash(seed * 5.7) < 0.5, dE = 0.7 + hash(seed * 6.1) * 0.9;
          roof({ ...common, c: c1, u: q.u, a: a1 + 0.15, eave: eave - (lowFirst ? dE : 0), rise: rise * (lowFirst ? 0.86 : 1), hip: hipped && hash(seed * 2.9) < 0.5, tint: mul3(rtint, 0.9 + hash(seed * 7.3) * 0.2), seed: seed + q.a, sag: kind === "tithebarn" ? 0.3 : 0.14, chimneys: [] });
          roof({ ...common, c: c2, u: q.u, a: a2 + 0.15, eave: eave - (lowFirst ? 0 : dE), rise: rise * (lowFirst ? 1 : 0.86), hip: hipped, tint: mul3(rtint, 0.92 + hash(seed * 8.9) * 0.18), seed: seed + q.a + 3, sag: kind === "tithebarn" ? 0.2 : 0.08, chimneys: kind === "tithebarn" ? [] : [{ s: a2 * 0.5, t: 0, up: 1 }] });
          crossWing({ ...q, c: q.c }, eave - 0.4, rise, rad(52), stone, tint, mat, rtint, seed * 1.7);
          if (hash(seed * 9.1) < 0.75) leanTo(q, eave, stone, tint, mat, mul3(rtint, 0.95), seed * 2.3);
        } else roof({ ...common, c: q.c, u: q.u, a: q.a, eave, rise, hip: hipped, tint: rtint, seed: seed + q.a, sag: kind === "tithebarn" ? 0.25 : 0.1, chimneys: kind === "tithebarn" ? [] : [{ s: q.a * 0.6, t: 0, up: 1 }] });
      }
      if (kind === "guildhall") {
        const [ux, uy] = fr.u, x = fr.c[0] + ux * (fr.a + 0.5) - uy * (fr.b * 0.5), y = fr.c[1] + uy * (fr.a + 0.5) + ux * (fr.b * 0.5);
        roundTower(x, y, 2.6, eave + 9, { cone: 6, coneTint: [0.5, 0.52, 0.58], slits: [4, 8, 12] });
      }
      if (kind === "tithebarn") { const [ux, uy] = fr.u; for (const sd of [-1, 1]) { const x = fr.c[0] - uy * sd * (fr.b + 0.05), y = fr.c[1] + ux * sd * (fr.b + 0.05); T.trim.quad(P(x - ux * 2, y - uy * 2, 0), P(x + ux * 2, y + uy * 2, 0), P(x + ux * 2, y + uy * 2, 4.5), P(x - ux * 2, y - uy * 2, 4.5), [-uy * sd, 0, -ux * sd], [0, 0], [0, 0], [0, 0], [0, 0], lin(0x2a2018)); } }
    }
    stats.big = (stats.big || 0) + 1;
    return end({ rings: [ring] });
  }

  scene.walls.forEach((w, wi) => {
    const ring = w.p, group = Math.floor(w.g / 64);
    if (group === landmark || !keep[wi]) return;
    if (drawnCuts.length && underWall(ring)) return;
    {
      const A0 = Math.abs(ringArea(ring));
      const nearHome = opts.home && Math.hypot(ring[0][0] - opts.home[0], ring[0][1] - opts.home[1]) < 70;   // keep the visitor's own street as it is
      if (A0 >= BIG && !w.s && !nearHome) {
        const [bx, by] = ringCentre(ring); let rch = 0; for (const [x, y] of ring) rch = Math.max(rch, Math.hypot(x - bx, y - by));
        const fr0 = rect(ring.slice(0, -1), A0);
        if (A0 >= HUGE && castleOK.has(wi)) { castle(`w${wi}`, ring, bx, by, rch, A0, w.g * 1.37 + 3); return; }
        if (fr0) { bigStructure(`w${wi}`, ring, bx, by, rch, A0, fr0, w.g * 1.37 + 3); return; }
      }
    }
    if (group !== lastGroup) { unit = 0; lastGroup = group; } else unit++;
    stats.buildings++;
    const [cx, cy] = ringCentre(ring), A = Math.abs(ringArea(ring)), fr = rect(ring.slice(0, -1), A);
    let reach = 0; for (const [x, y] of ring) reach = Math.max(reach, Math.hypot(x - cx, y - cy));
    const mine = roofsByG.get(w.g), isRow = !!(mine && mine.some((f) => f.row));
    const ratio = fr ? fr.a / Math.max(fr.b, 0.5) : 1, roll = hash(w.g * 2.71 + 0.13);
    let type = "house";
    if (w.s || A < 32) type = "shed";
    else if (!isRow && A < 320 && nearWater(cx, cy, 18)) type = "mill";
    else if (!isRow && A > 230 && ratio < 2.2 && roll < 0.55) type = "manor";
    else if (!isRow && ratio > 2.5 && A > 100) type = roll < 0.5 ? "hall" : "barn";
    else if (A > 60 && A < 260 && roll < 0.14 && nearLine(cx, cy, (l) => l.k !== "trail" && l.w >= 5, 9)) type = "tavern";
    else if (!isRow && A < 110 && roll > 0.93) type = "smithy";
    begin(`w${wi}`, type === "house" ? (isRow ? "townhouse" : "cottage") : type, cx, cy, reach, ring);
    const st = type === "house" ? null : STYLE[type];
    let eave = type === "shed" ? 2.7 : st ? Math.min(st.eave(w.g), eaveOf(w) + 1.5) : eaveOf(w);
    // Neighbours in a row never share a way of building or a roof colour.
    const kind = st && type !== "shed" ? st.kind(w.g) : w.s ? "plank" : isRow ? KINDS[(Math.floor(hash(group * 1.7) * 3) + unit) % 3] : hash(group * 1.7 + 0.3) < 0.62 ? "timber" : hash(group * 2.9) < 0.6 ? "stone" : "plank";
    const tint = tintOf(kind, w.g * 0.37 + group + unit);
    const mat0 = st ? st.mat(w.g) : (hash(group * 4.1 + 0.7) < 0.3) !== (unit % 3 === 2) ? "slate" : "clay";
    const rf = roofFor(type === "house" ? (isRow ? "townhouse" : "cottage") : type, cx, cy, w.g * 1.7 + unit, mat0, mat0 === "clay" ? pick(clayTint, hash(w.g * 2.3 + 0.1) + unit * 0.37) : pick(slateTint, hash(w.g * 2.3 + 0.1) + unit * 0.41));
    const mat = rf.mat, rtint = rf.rtint;
    const rects = [], extra = [];
    let lift = 0;
    if (mine && mine.length) {
      for (const f of mine) {
        if (f.row && f.a > 1.8 && f.a < 4.6 && hash(w.g * 6.1 + 0.4) < 0.38) { rects.push({ c: f.c, u: [-f.u[1], f.u[0]], a: f.b, b: f.a, row: true, front: true }); lift = 0.9; }
        else rects.push({ c: f.c, u: f.u, a: f.a, b: f.b, row: !!f.row });
      }
    } else for (const q of footprintRects(ring)) rects.push(q);
    eave += lift + (isRow ? (hash(w.g * 1.3 + unit) - 0.5) * 1.2 : 0);
    const jetty = (type === "house" || type === "tavern") && kind === "timber" && eave > 5.0 && hash(group * 3.3 + unit * 0.7) < 0.75;
    walls(ring, eave, kind, tint, hash(w.g) * WALL_W, { jetty, quoins: high && kind === "stone" });
    let covered = 0;
    for (const q of rects) {
      covered += 4 * q.a * q.b;
      const strips = q.b > 10 ? Math.min(3, Math.ceil(q.b / 7)) : 1;
      for (let k = 0; k < strips; k++) {
        const b = q.b / strips, off = -q.b + b * (2 * k + 1);
        const c = [q.c[0] - q.u[1] * off, q.c[1] + q.u[0] * off];
        const pitch = (st ? rad(st.pitch + hash(w.g + k) * 6) : pitchOf(w.g + k + unit, mat)) + (rf.thatch ? rad(5) : 0), rise = Math.min(b * Math.tan(pitch), 7.5);
        const seed = w.g * 7.7 + k;
        const big = q.a * b > 120;
        const hip = st ? st.hip(seed) : !q.row && strips === 1 && (big || (hash(seed * 1.3) < 0.32 && q.a < b * 2.4));
        const dormers = [];
        if ((!st || st.dormers || q.a > 12) && q.a > 3.2 && b > 2.6 && (q.a > 12 || hash(seed * 2.1) < (q.row ? 0.42 : 0.55))) {
          const n = q.a > 12 ? Math.min(6, Math.floor(q.a / 4.5)) : q.a > 7 ? 2 : 1, side = hash(seed * 3.3) < 0.5 ? 1 : -1;
          for (let i = 0; i < n; i++) dormers.push({ s: n === 1 ? (hash(seed * 4.4) - 0.5) * q.a * 0.6 : n === 2 ? (i ? 1 : -1) * q.a * 0.45 : -q.a * 0.75 + (1.5 * q.a * i) / (n - 1) + (hash(seed + i) - 0.5) * 1.2, side: n > 2 && hash(seed * 7.7 + i) < 0.35 ? -side : side });
          if (hash(seed * 5.5) < 0.3) dormers.push({ s: (hash(seed * 6.6) - 0.5) * q.a * 0.5, side: -side });
        }
        const chimneys = [];
        if (type === "smithy") chimneys.push({ s: -q.a + 0.8, t: 0, up: 1.2, big: true });
        else if (st && !st.chimney) { /* none */ } else if (q.row) { if (hash(seed * 8.8) < 0.65) chimneys.push({ s: (hash(seed * 9.1) < 0.5 ? 1 : -1) * (q.a - 0.35), t: 0, up: hash(seed) * 0.6 }); }
        else if (hash(seed * 8.8) < 0.7 && q.a > 2.5) chimneys.push({ s: (hash(seed * 9.1) - 0.5) * q.a * 1.2, t: (hash(seed * 9.9) - 0.5) * b * 0.7, up: hash(seed) * 0.8 });
        const sag = high ? (0.04 + hash(seed * 7.1) * 0.2) * Math.min(2.2, q.a / 6) : 0.06;
        roof({ c, u: q.u, a: q.a, b, eave, rise, hip, mat, tint: rtint, wall: kind, gable: mul3(tint, 0.95), oe: q.front ? 0.05 : jetty ? 0.8 : rf.thatch ? 0.7 : 0.5, og: q.front ? 0.45 : q.row ? 0.04 : 0.32, dormers: q.front ? [] : dormers, chimneys, seed, sag });
        if (type === "house" && !q.row && strips === 1 && !big && rects.length === 1) {
          if (q.a > 3.8 && b > 2.4 && hash(seed * 4.9) < 0.5) { const e = crossWing({ ...q, b }, eave, rise, pitch, kind, tint, mat, rtint, seed); if (e) extra.push(e); }
          else if (q.a > 2.8 && hash(seed * 5.9) < 0.45) { const e = leanTo({ ...q, b }, eave, kind, tint, mat, rtint, seed); if (e) extra.push(e); }
        }
      }
    }
    if (type !== "house" && type !== "shed" && rects[0]) dress(type, rects[0], eave, w.g);
    if (!mine || covered < A * 0.98) lid(ring, eave + 0.05, mat === "clay" ? lin(0x6a4630) : lin(0x4a4a4c));
    end({ rings: [ring, ...extra] });
  });

  const fits = (x, y, ux, uy, a, b, m) => {
    for (let s = -a - m; s <= a + m; s += 1) for (let t = -b - m; t <= b + m; t += 1) { const px = x + ux * s - uy * t, py = y + uy * s + ux * t; if (occ.at(px, py) || wood.at(px, py)) return false; }
    return true;
  };
  const claim = (o) => { for (const rg of o.rings) { occ.fill([rg.slice(0, -1)]); houses.fill([rg.slice(0, -1)]); } };
  const built = new Grid(half); scene.walls.forEach((w, i) => { if (keep[i]) built.stroke(w.p, 40, true); });

  // Buildings stand only where the map has them, unless asked (opts.infill): the rule-placed
  // landmarks, the frontage infill and the yard sheds below are all off by default.
  const infill = opts.infill === true;
  // ---- landmarks by rule: one of each, where they belong ----
  {
    const q = rng(303), tries = (n, test) => { for (let i = 0; i < n; i++) { const x = (q() - 0.5) * 2 * half, y = (q() - 0.5) * 2 * half; if (test(x, y)) return [x, y]; } return null; };
    const place = (type, spot, ang = q() * Math.PI) => {
      if (!spot || (!infill && type !== "stones")) return;
      const [a, b] = sized(type, 0.5, 0.5), ux = Math.cos(ang), uy = Math.sin(ang);
      if (!fits(spot[0], spot[1], ux, uy, a, b, 1)) return;
      claim(building(`k${type}${objects.length}`, type, spot[0], spot[1], ang, a, b));
    };
    let hi = null, hv = -1e9;
    for (let i = 0; i < 1500; i++) { const x = (q() - 0.5) * 2 * half, y = (q() - 0.5) * 2 * half; if (!inside(x, y, 30) || occ.at(x, y) || wood.at(x, y)) continue; const h = hAt(x, y); if (h > hv && fits(x, y, 1, 0, 4, 4, 2)) { hv = h; hi = [x, y]; } }
    place("windmill", hi);
    const nearWood = new Grid(half); for (const p of scene.wood) nearWood.stroke(p[0], 12, true);
    place("wizard", tries(4000, (x, y) => inside(x, y, 40) && nearWood.at(x, y) && !wood.at(x, y) && fits(x, y, 1, 0, 5, 5, 2)));
    place("stones", tries(4000, (x, y) => inside(x, y, 40) && !built.at(x, y) && fits(x, y, 1, 0, 8, 8, 1)) || tries(4000, (x, y) => inside(x, y, 40) && fits(x, y, 1, 0, 8, 8, 1)));
    let lawn = null, la = 0;
    for (const l of scene.lawns) { if (l.k === "play") continue; const [x, y] = ringCentre(l.p[0]); const A = Math.abs(ringArea(l.p[0])); const s = A * Math.exp(-Math.hypot(x, y) / 250); if (A > 150 && s > la && inside(x, y, 30)) { la = s; lawn = [x, y]; } }
    place("market", lawn || tries(4000, (x, y) => inside(x, y, 30) && built.at(x, y) && fits(x, y, 1, 0, 7, 4.5, 1.5)), 0.3);
    for (let i = 0; i < 2; i++) place("watchtower", tries(4000, (x, y) => inside(x, y, 20) && edgeDist(area, x, y) < 90 && built.at(x, y) && fits(x, y, 1, 0, 3, 3, 1)));
    const ends = new Map();
    for (const l of scene.lines) for (const p of [l.p[0], l.p[l.p.length - 1]]) { const k = `${Math.round(p[0] / 4)}:${Math.round(p[1] / 4)}`; ends.set(k, (ends.get(k) || []).concat([p])); }
    let wells = 0;
    for (const ps of ends.values()) {
      if (ps.length < 3 || wells >= (phone ? 5 : 9)) continue;
      const [x, y] = ps[0];
      for (const a of [0.8, 2.4, 4.0, 5.5]) { const sx = x + Math.cos(a) * 7, sy = y + Math.sin(a) * 7; if (built.at(sx, sy) && fits(sx, sy, 1, 0, 1.4, 1.4, 0.5)) { claim(building(`well${wells++}`, "well", sx, sy, 0, 1.3, 1.3)); break; } }
    }
    let lamps = 0;
    for (const l of scene.lines) {
      if (l.k === "trail" || l.w < 5) continue;
      let acc = q() * 20;
      for (let i = 0; i < l.p.length - 1; i++) {
        const [ax, ay] = l.p[i], [bx, by] = l.p[i + 1], len = Math.hypot(bx - ax, by - ay), dx = (bx - ax) / len, dy = (by - ay) / len;
        for (let d = acc; d < len && lamps < (phone ? 50 : 120); d += 32) {
          const side = (lamps % 2) * 2 - 1, x = ax + dx * d - dy * side * (l.w / 2 + 1.2), y = ay + dy * d + dx * side * (l.w / 2 + 1.2);
          if (built.at(x, y) && !occ.at(x, y)) { building(`lamp${lamps++}`, "lantern", x, y, Math.atan2(dy, dx) + (side > 0 ? Math.PI / 2 : -Math.PI / 2), 0.4, 0.4); occ.stroke([[x, y], [x, y]], 1); }
        }
        acc = 0;
      }
    }
  }

  // ---- infill: an old town is packed ----
  // Between the real houses, by rule and by hash (so any place gets the same treatment and the
  // same place always the same): buildings along the lanes wherever the frontage is free, then
  // sheds, barns and vegetable plots in the yards behind.
  {
    const q = rng(77), cap = phone ? 420 : 900;
    let made = 0;
    const FRONT = ["cottage", "cottage", "townhouse", "cottage", "smithy", "cottage", "townhouse", "tavern", "cottage", "hall"];
    for (const l of scene.lines) {
      if (!infill || l.k === "trail" || made >= cap) continue;
      for (const side of [1, -1]) {
        let carry = q() * 6;
        for (let i = 0; i < l.p.length - 1 && made < cap; i++) {
          const [ax, ay] = l.p[i], [bx, by] = l.p[i + 1], len = Math.hypot(bx - ax, by - ay);
          if (len < 4) continue;
          const dx = (bx - ax) / len, dy = (by - ay) / len, ang = Math.atan2(dy, dx);
          let d = carry;
          while (d < len - 2) {
            const type = q() < 0.9 ? FRONT[Math.floor(q() * 7)] : FRONT[7 + Math.floor(q() * 3)], [a, b] = sized(type, q(), q());
            const off = l.w / 2 + 1.8 + b + q() * 1.2, x = ax + dx * (d + a) - dy * side * off, y = ay + dy * (d + a) + dx * side * off;
            if (built.at(x, y) && fits(x, y, dx, dy, a, b, 0.6)) {
              claim(building(`f${made}`, type, x, y, ang + (side < 0 ? Math.PI : 0), a, b)); made++;
              d += 2 * a + 0.15 + (q() < 0.25 ? 2 + q() * 7 : 0);
            } else d += 2.5;
          }
          carry = Math.max(0, d - len);
        }
      }
    }
    stats.infill = made;
  }
  {
    const turnAt = new Map(), cellT = 12;
    for (const f of scene.roofs) turnAt.set(`${Math.floor(f.c[0] / cellT)}:${Math.floor(f.c[1] / cellT)}`, Math.atan2(f.u[1], f.u[0]));
    const turnNear = (x, y) => {
      const i = Math.floor(x / cellT), j = Math.floor(y / cellT);
      for (let d = 0; d < 3; d++) for (let a = -d; a <= d; a++) for (let b = -d; b <= d; b++) { const t = turnAt.get(`${i + a}:${j + b}`); if (t !== undefined) return t; }
      return null;
    };
    const yardNear = new Grid(half); scene.walls.forEach((w, i) => { if (keep[i]) yardNear.stroke(w.p, 20, true); });
    const cap = phone ? 420 : 1000, step = 5, q = rng(55), spots = [];
    for (let gx = -half + 8; gx < half - 8; gx += step) for (let gy = -half + 8; gy < half - 8; gy += step) spots.push([gx + (q() - 0.5) * 3, gy + (q() - 0.5) * 3, q()]);
    spots.sort((a, b) => a[2] - b[2]);
    let made = 0;
    for (const [x, y] of spots) {
      if (made >= cap) break;
      const roll = q();
      if (!yardNear.at(x, y) || wood.at(x, y) || occ.at(x, y)) continue;
      const ang = turnNear(x, y) ?? q() * Math.PI, ux = Math.cos(ang), uy = Math.sin(ang);
      if (roll > 0.55) { if (roll > 0.86 && !occ.at(x + 2, y) && !occ.at(x - 2, y)) extraTrees.push([x, y, 4.5 + q() * 3.5, 1]); else if (roll > 0.7) bushes.push([x, y, 0.9 + q() * 1.4]); continue; }
      if (roll < 0.08) {
        const a = 3 + q() * 3, b = 2.4 + q() * 1.8;
        if (fits(x, y, ux, uy, a, b, 0.8)) { plots.push({ c: [x, y], u: [ux, uy], a, b }); const rg = [[-a, -b], [a, -b], [a, b], [-a, b]].map(([s, t]) => [x + ux * s - uy * t, y + uy * s + ux * t]); occ.fill([rg]); }
        continue;
      }
      if (!infill) continue;
      const type = roll < 0.11 ? "barn" : roll < 0.14 ? "hall" : roll < 0.2 ? "cottage" : "shed", [a, b] = sized(type, q(), q());
      if (!fits(x, y, ux, uy, a, b, type === "shed" ? 0.7 : 1)) continue;
      claim(building(`s${made}`, type, x, y, ang, a, b));
      made++;
    }
    stats.sheds = made;
  }

  // ---- the curtain wall round the play area ----
  // ---- bridges: wherever a road crosses running water, a timber bridge (stone on main roads) ----
  {
    const cross = (a, b, c, d) => {
      const r = [b[0] - a[0], b[1] - a[1]], q = [d[0] - c[0], d[1] - c[1]], den = r[0] * q[1] - r[1] * q[0];
      if (Math.abs(den) < 1e-9) return null;
      const t = ((c[0] - a[0]) * q[1] - (c[1] - a[1]) * q[0]) / den, u = ((c[0] - a[0]) * r[1] - (c[1] - a[1]) * r[0]) / den;
      return t >= 0 && t <= 1 && u >= 0 && u <= 1 ? [a[0] + r[0] * t, a[1] + r[1] * t] : null;
    };
    let nb = 0;
    const made = [];
    for (const l of scene.lines) for (let i = 1; i < l.p.length; i++) for (const wl of scene.waterLines || []) for (let j = 1; j < wl.p.length; j++) {
      const x = cross(l.p[i - 1], l.p[i], wl.p[j - 1], wl.p[j]);
      if (!x || !inside(x[0], x[1], 4) || made.some((m) => Math.hypot(m[0] - x[0], m[1] - x[1]) < 8)) continue;
      made.push(x);
      const ux = l.p[i][0] - l.p[i - 1][0], uy = l.p[i][1] - l.p[i - 1][1], L0 = Math.hypot(ux, uy) || 1, dx = ux / L0, dy = uy / L0;
      const span = wl.w + 5, hw = l.w / 2 + 0.4, ang = Math.atan2(dy, dx), stone = l.k === "main";
      const e0 = hAt(x[0] - dx * span / 2, x[1] - dy * span / 2), e1 = hAt(x[0] + dx * span / 2, x[1] + dy * span / 2);
      const ring = [[-1, -1], [1, -1], [1, 1], [-1, 1], [-1, -1]].map(([s2, t]) => [x[0] + dx * s2 * span / 2 - dy * t * hw, x[1] + dy * s2 * span / 2 + dx * t * hw]);
      begin(`br${nb++}`, "bridge", x[0], x[1], span / 2 + 2, ring);
      const top = Math.max(e0, e1) - cur.z + 0.45;
      const out = stone ? T.masonry : T.trim, col = stone ? STONE : lin(0x8a6a4a);
      out.box(x[0], x[1], top - (stone ? 1.4 : 0.35), top, span / 2, hw, ang, col, mul3(col, 0.9), stone ? 3 : 1.2);
      for (const sd of [-1, 1]) {
        const px = x[0] - dy * sd * (hw - 0.15), py = x[1] + dx * sd * (hw - 0.15);
        if (stone) out.box(px, py, top, top + 0.9, span / 2, 0.22, ang, col, mul3(col, 0.85), 3);
        else {
          T.trim.box(px, py, top + 0.85, top + 0.95, span / 2, 0.06, ang, lin(0x5a4430));
          for (let s2 = -span / 2; s2 <= span / 2 + 0.01; s2 += 1.6) T.trim.box(px + dx * s2, py + dy * s2, top - 0.3, top + 0.95, 0.07, 0.07, ang, lin(0x4a3828));
        }
      }
      if (stone) for (const s2 of [-span / 4, span / 4]) T.masonry.box(x[0] + dx * s2, x[1] + dy * s2, Math.min(0, cur.drop) - 1.5, top - 1.4, 0.7, hw - 0.2, ang, mul3(STONE, 0.8), STONE, 3);
      else for (const s2 of [-span / 3, 0, span / 3]) for (const sd of [-1, 1]) T.trim.box(x[0] + dx * s2 - dy * sd * (hw - 0.5), x[1] + dy * s2 + dx * sd * (hw - 0.5), Math.min(0, cur.drop) - 1.5, top - 0.3, 0.12, 0.12, ang, lin(0x3a2c20));
      end({ rings: [ring] });
    }
    stats.bridges = nb;
  }

  // ---- walls the visitor drew: they find their own towers and gates ----
  (edits.drawn || []).forEach((d, j) => {
    if (d?.k !== "wall" || !d.p || d.p.length < 2) return;
    // Walk the line in short steps; where a road crosses, leave a gateway flanked by towers.
    const pts = [], gates = [];
    for (let i = 1; i < d.p.length; i++) {
      const [ax, ay] = d.p[i - 1], [bx, by] = d.p[i], L = Math.hypot(bx - ax, by - ay), n = Math.max(1, Math.ceil(L / 2));
      for (let k = i === 1 ? 0 : 1; k <= n; k++) pts.push([ax + ((bx - ax) * k) / n, ay + ((by - ay) * k) / n]);
    }
    const onRoad = (x, y) => scene.lines.some((l) => l.p.some((p, i) => i && segDist(x, y, ...l.p[i - 1], ...p) < l.w / 2 + 1.2));
    let cx = 0, cy = 0; for (const [x, y] of pts) { cx += x; cy += y; } cx /= pts.length; cy /= pts.length;
    let reach = 0; for (const [x, y] of pts) reach = Math.max(reach, Math.hypot(x - cx, y - cy));
    begin(`dw${j}`, "wall", cx, cy, reach + 4, pts);
    const H = d.h || 8, TH = 2.2;
    let run = [];
    const flush = () => { if (run.length > 1) curtain(run, H, TH, 1, false); run = []; };
    let inGate = false;
    for (const p of pts) {
      const r = onRoad(...p);
      if (r && !inGate) { if (run.length) gates.push(run[run.length - 1]); flush(); inGate = true; }
      if (!r && inGate) { gates.push(p); inGate = false; }
      if (!r) run.push(p);
    }
    flush();
    // Towers at both ends, at sharp turns and along long runs; the gateways get theirs.
    const towers = [pts[0], pts[pts.length - 1], ...gates];
    let since = 0;
    for (let i = 1; i < pts.length - 1; i++) {
      since += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
      const a = Math.atan2(pts[i][1] - pts[i - 1][1], pts[i][0] - pts[i - 1][0]), b = Math.atan2(pts[i + 1][1] - pts[i][1], pts[i + 1][0] - pts[i][0]);
      let turn = Math.abs(b - a); if (turn > Math.PI) turn = 2 * Math.PI - turn;
      if ((turn > 0.6 || since > 34) && towers.every((t) => Math.hypot(t[0] - pts[i][0], t[1] - pts[i][1]) > 10)) { towers.push(pts[i]); since = 0; }
    }
    towers.forEach(([x, y], k) => roundTower(x, y, 2.8, H + 4, hash(x + y + k) < 0.4 ? { cone: 5, coneTint: [0.5, 0.52, 0.58], slits: [3, 7] } : { slits: [3, 7] }));
    for (const g of gates) glow(g[0], g[1], 4.5, [1, 0.6, 0.28], 5, "torch");
    end({ rings: [] });
  });

  const wallInfo = (() => {
    const set = freshT(); T = set; LIFT = 0;
    const n = area.length, WH = 12, TH = 4.4, out = T.masonry, col = STONE;
    // Gates where real roads cross the line, a few, well apart.
    const gates = [];
    for (const l of scene.lines) {
      if (l.k === "trail") continue;
      for (let i = 0; i < l.p.length - 1; i++) {
        const [ax, ay] = l.p[i], [bx, by] = l.p[i + 1];
        if (inside(ax, ay) === inside(bx, by)) continue;
        let lo = 0, hi = 1;
        for (let k = 0; k < 20; k++) { const m = (lo + hi) / 2; if (inside(ax + (bx - ax) * m, ay + (by - ay) * m) === inside(ax, ay)) lo = m; else hi = m; }
        const x = ax + (bx - ax) * lo, y = ay + (by - ay) * lo;
        if (gates.every((g) => Math.hypot(g.x - x, g.y - y) > 140)) gates.push({ x, y, w: l.w, score: l.w + (l.k === "main" ? 10 : 0) });
      }
    }
    gates.sort((a, b) => b.score - a.score); gates.length = Math.min(gates.length, 4);
    const pts = [];
    for (let i = 0; i < n; i++) {
      const a = area[i], b = area[(i + 1) % n], L = Math.hypot(b[0] - a[0], b[1] - a[1]), k = Math.max(1, Math.round(L / 6));
      for (let j = 0; j < k; j++) pts.push([a[0] + ((b[0] - a[0]) * j) / k, a[1] + ((b[1] - a[1]) * j) / k]);
    }
    const gap = (x, y) => gates.find((g) => Math.hypot(g.x - x, g.y - y) < g.w / 2 + 4.5);
    let along = 0, sinceTower = 30;
    const towers = [];
    for (let i = 0; i < pts.length; i++) {
      const [ax, ay] = pts[i], [bx, by] = pts[(i + 1) % pts.length], L = Math.hypot(bx - ax, by - ay);
      const nx = (by - ay) / L, ny = -(bx - ax) / L;
      const mx = (ax + bx) / 2, my = (ay + by) / 2;
      along += L; sinceTower += L;
      if (gap(mx, my)) continue;
      const g0 = Math.min(hAt(ax, ay), hAt(bx, by)), top = Math.max(hAt(ax, ay), hAt(bx, by)) + WH;
      const o = (x, y, s) => [x + nx * s, y + ny * s];
      const [oax, oay] = o(ax, ay, TH / 2), [obx, oby] = o(bx, by, TH / 2), [iax, iay] = o(ax, ay, -TH / 2), [ibx, iby] = o(bx, by, -TH / 2);
      const u0 = along / 4.5, u1 = (along + L) / 4.5, base = g0 - 7;
      out.quad(P(oax, oay, base), P(obx, oby, base), P(obx, oby, top + 1.5), P(oax, oay, top + 1.5), [nx, 0, -ny], [u0, base / 4.5], [u1, base / 4.5], [u1, (top + 1.5) / 4.5], [u0, (top + 1.5) / 4.5], mul3(col, 0.4), mul3(col, 0.4), col, col);
      out.quad(P(ibx, iby, g0 - 1), P(iax, iay, g0 - 1), P(iax, iay, top), P(ibx, iby, top), [-nx, 0, ny], [u1, 0], [u0, 0], [u0, WH / 3.1], [u1, WH / 3.1], mul3(col, 0.5), mul3(col, 0.5), mul3(col, 0.92), mul3(col, 0.92));
      out.quad(P(iax, iay, top), P(oax, oay, top), P(obx, oby, top), P(ibx, iby, top), [0, 1, 0], [u0, 0], [u0, 1.4], [u1, 1.4], [u1, 0], lin(0x9a8e7c));
      out.box(...o(mx, my, -TH / 2 + 0.2), top, top + 0.7, L / 2, 0.2, Math.atan2(by - ay, bx - ax), mul3(col, 0.85), mul3(col, 0.7), 1.6);
      for (let s = -L / 2 + 0.7; s < L / 2 - 0.4; s += 2.2) {
        const px = mx + ((bx - ax) / L) * s, py = my + ((by - ay) / L) * s, [qx, qy] = o(px, py, TH / 2 - 0.35);
        out.box(qx, qy, top + 1.5, top + 2.7, 0.6, 0.35, Math.atan2(by - ay, bx - ax), mul3(col, 0.9 + hash(px) * 0.15), mul3(col, 0.75), 1.6);
      }
      if (sinceTower > 72) { towers.push([mx, my, nx, ny]); sinceTower = 0; }
    }
    for (const [x, y, nx, ny] of towers) { LIFT = hAt(x, y); cur = { drop: -8 }; roundTower(x + nx * 2, y + ny * 2, 5.4, 18 + hash(x) * 4, hash(y) < 0.35 ? { cone: 9, coneTint: [0.5, 0.52, 0.58], slits: [5, 10, 15] } : { slits: [5, 10, 15] }); cur = null; }
    for (const g of gates) {
      LIFT = hAt(g.x, g.y);
      let bd = 1e9, dir = [1, 0];
      for (let i = 0; i < n; i++) { const a = area[i], b = area[(i + 1) % n], d = segDist(g.x, g.y, ...a, ...b); if (d < bd) { bd = d; const L = Math.hypot(b[0] - a[0], b[1] - a[1]); dir = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]; } }
      const half2 = g.w / 2 + 4.5, ang = Math.atan2(dir[1], dir[0]);
      cur = { drop: -8 };
      for (const s of [-1, 1]) roundTower(g.x + dir[0] * s * (half2 + 2), g.y + dir[1] * s * (half2 + 2), 4.6, 20, { sides: 12, slits: [6, 12, 16] });
      T.masonry.box(g.x, g.y, 6.5, 17, half2 + 1, TH / 2 + 1, ang, col, lin(0x9a8e7c), 3);
      for (let s = -half2; s <= half2; s += 2.2) T.masonry.box(g.x + dir[0] * s - dir[1] * (TH / 2 + 0.7), g.y + dir[1] * s + dir[0] * (TH / 2 + 0.7), 17, 18.2, 0.6, 0.35, ang, mul3(col, 0.9), mul3(col, 0.75), 1.6);
      for (const sd of [-1, 1]) {
        const nx = -dir[1] * sd, ny = dir[0] * sd;
        const p = (s, h) => P(g.x + dir[0] * s + nx * (TH / 2 + 1.02), g.y + dir[1] * s + ny * (TH / 2 + 1.02), h);
        T.trim.quad(p(-g.w / 2 - 0.6, 0), p(g.w / 2 + 0.6, 0), p(g.w / 2 + 0.6, 6.5), p(-g.w / 2 - 0.6, 6.5), [nx, 0, -ny], [0, 0], [0, 0], [0, 0], [0, 0], lin(0x0e0c0a));
        for (let s = -g.w / 2; s <= g.w / 2; s += 0.5) T.trim.box(g.x + dir[0] * s + nx * (TH / 2 + 1.1), g.y + dir[1] * s + ny * (TH / 2 + 1.1), 5.0, 6.4, 0.04, 0.04, ang, lin(0x1c1a18));
      }
      for (const sd of [-1, 1]) glow(g.x - dir[1] * sd * (TH / 2 + 2), g.y + dir[0] * sd * (TH / 2 + 2), 5.5, [1, 0.6, 0.28], 6, "torch");
      cur = null;
    }
    LIFT = 0;
    for (const k of KEYS) if (set[k].count && !NEARK.has(k)) { const m = set[k].mesh(matOf(k)); if (k === "glow") m.castShadow = false; root.add(m); }
    return { gates, towers };
  })();

  function buildChurch(fr, small = false) {
    const [ux, uy] = fr.u, vx = -uy, vy = ux;
    const a = Math.min(fr.a, small ? 17 : 24), b = clamp(fr.b, 5.5, 8);
    const side = clamp(b * 1.45, 7.5, 10.5);
    const sTower = a - side / 2, naveA = (2 * a - side) / 2 - 0.5, sNave = -a + naveA;
    const C = (s, t) => [fr.c[0] + ux * s + vx * t, fr.c[1] + uy * s + vy * t];
    const drop = Math.min(0, cur?.drop ?? 0) - 0.3;
    const box = (s0, s1, t0, t1, h0, h1, out = T.masonry, tint = lin(0xd8cfc0)) => {
      const ring = [C(s0, t0), C(s1, t0), C(s1, t1), C(s0, t1), C(s0, t0)];
      const sign = ringArea(ring) > 0 ? 1 : -1, hb = h0 === 0 ? drop : h0;
      for (let i = 0; i < 4; i++) {
        const [ax, ay] = ring[i], [bx, by] = ring[i + 1], len = Math.hypot(bx - ax, by - ay);
        const nx = ((by - ay) / len) * sign, ny = (-(bx - ax) / len) * sign;
        out.quad(P(ax, ay, hb), P(bx, by, hb), P(bx, by, h1), P(ax, ay, h1), [nx, 0, -ny], [0, hb / 4.5], [len / 4.5, hb / 4.5], [len / 4.5, h1 / 4.5], [0, h1 / 4.5], mul3(tint, 0.55), mul3(tint, 0.55), tint, tint);
      }
      out.quad(P(...ring[0], h1), P(...ring[1], h1), P(...ring[2], h1), P(...ring[3], h1), [0, 1, 0], [0, 0], [1, 0], [1, 1], [0, 1], mul3(tint, 0.7));
    };
    const stone = lin(0xf0ece4);
    const lancet = (s, t, n, h0, h1, w, alongU = true) => {
      const L = (ds, h, out) => { const [x, y] = alongU ? C(s + ds, t + n * out) : C(s + n * out, t + ds); return P(x, y, h); };
      const nn = alongU ? [vx * n, 0, -vy * n] : [ux * n, 0, -uy * n];
      T.masonry.quad(L(-w - 0.22, h0 - 0.25, 0.06), L(w + 0.22, h0 - 0.25, 0.06), L(w + 0.22, h1, 0.06), L(-w - 0.22, h1, 0.06), nn, [0, 0], [0.3, 0], [0.3, 1], [0, 1], FRAME);
      T.masonry.tri(L(-w - 0.22, h1, 0.06), L(w + 0.22, h1, 0.06), L(0, h1 + w * 1.6 + 0.3, 0.06), nn, [0, 0], [0.3, 0], [0.15, 0.4], FRAME);
      T.masonry.quad(L(-w - 0.3, h0 - 0.3, 0.2), L(w + 0.3, h0 - 0.3, 0.2), L(w + 0.3, h0 - 0.15, 0.2), L(-w - 0.3, h0 - 0.15, 0.2), nn, [0, 0], [0.3, 0], [0.3, 0.05], [0, 0.05], mul3(FRAME, 1.1));
      T.glow.quad(L(-w, h0, 0.1), L(w, h0, 0.1), L(w, h1, 0.1), L(-w, h1, 0.1), nn, [0, 0], [0, 0], [0, 0], [0, 0], [0.8, 0.5, 0.25]);
      T.glow.tri(L(-w, h1, 0.1), L(w, h1, 0.1), L(0, h1 + w * 1.5, 0.1), nn, [0, 0], [0, 0], [0, 0], [0.8, 0.5, 0.25]);
    };
    // The nave: a tall clerestory over lower lean-to aisles, a cross gable (transept) partway
    // along, the ridge in two campaigns that have settled differently, and buttresses on the aisle
    // walls at uneven bays, never a row of identical blocks.
    const naveEave = 10.5, aw = small ? 0 : 3.2, aisle = aw > 0, AE = 5.0, AT = 8.0;
    const out0 = b + (aisle ? aw : 0);
    box(sNave - naveA, sNave + naveA, -b, b, 0, naveEave, T.masonry, stone);
    box(sNave - naveA - 0.12, sNave + naveA + 0.12, -b - 0.12, b + 0.12, naveEave - 0.7, naveEave - 0.4, T.masonry, lin(0xb8ac98));
    const sX = sNave + naveA * (0.12 + hash(fr.c[0] * 0.37) * 0.2), xA = 2.4 + (small ? 0 : 0.6);       // the cross gable
    if (aisle) {
      for (const sd of [-1, 1]) {
        box(sNave - naveA + 0.4, sNave + naveA - 0.4, sd > 0 ? b : -b - aw, sd > 0 ? b + aw : -b, 0, AE, T.masonry, mul3(stone, 0.96));
        // Lean-to roof from the aisle wall up against the nave, in two lengths of slightly
        // different pitch and colour.
        const tint = [0.47, 0.49, 0.53], lap = 2.2;
        for (const [s0, s1, dh] of [[sNave - naveA + 0.1, sX, 0], [sX, sNave + naveA - 0.1, 0.25]]) {
          const lo = AE - 0.25 - dh * 0.4, hi = AT + dh, tE = sd * (b + aw + 0.45), tR = sd * b;
          const q = (s, t, h) => { const [x, y] = C(s, t); return P(x, y, h); };
          const sl = Math.hypot(aw + 0.45, hi - lo), sh = 0.9 + 0.2 * hash(s0 * 1.3 + sd);
          const A0 = sd > 0 ? [q(s0, tE, lo), q(s1, tE, lo), q(s1, tR, hi), q(s0, tR, hi)] : [q(s1, tE, lo), q(s0, tE, lo), q(s0, tR, hi), q(s1, tR, hi)];
          T.slate.quad(...A0, null, [0, 0], [(s1 - s0) / lap, 0], [(s1 - s0) / lap, sl / lap], [0, sl / lap], mul3(tint, 0.8 * sh), mul3(tint, 0.8 * sh), mul3(tint, sh), mul3(tint, sh));
          for (const e of [s0, s1]) if (e === sNave - naveA + 0.1 || e === sNave + naveA - 0.1) {
            const [x0, y0] = C(e, tE), [x1, y1] = C(e, tR), en = e < sX ? -1 : 1;
            T.masonry.tri(P(x0, y0, lo), P(x1, y1, lo), P(x1, y1, hi), [ux * en, 0, -uy * en], [0, 0], [0.5, 0], [0.5, 0.5], mul3(stone, 0.9));
          }
        }
        // Aisle windows, low; small clerestory windows above the lean-to.
        for (let s = sNave - naveA + 3.2; s < sNave + naveA - 2; s += 4.4 + hash(s * 3.1) * 1.4) if (Math.abs(s - sX) > xA + 1.4) {
          lancet(s, sd * (b + aw), sd, 1.7, 3.6, 0.5);
          lancet(s + 0.4, sd * b, sd, AT + 0.7, naveEave - 1.3, 0.38);
        }
      }
    } else for (let s = sNave - naveA + 4.8; s < sNave + naveA - 2; s += 4.6) for (const sd of [-1, 1]) if (Math.abs(s - sX) > xA + 1.2) lancet(s, sd * b, sd, 3, 7.6, 0.62);
    // The nave roof in two lengths: the older one has sagged more and weathered darker.
    const cut = sX, Lw = (cut - (sNave - naveA)) / 2, Le = (sNave + naveA - cut) / 2;
    const nRise = Math.min(b * Math.tan(rad(56)), 11);
    roof({ c: C(sNave - naveA + Lw, 0), u: fr.u, a: Lw, b, eave: naveEave, rise: nRise, hip: false, mat: "slate", tint: [0.47, 0.49, 0.53], wall: "stone", gable: stone, oe: 0.4, og: 0.1, seed: 3, sag: 0.35, dormers: Lw > 6 ? [{ s: -Lw * 0.5, side: 1 }, { s: -Lw * 0.05, side: -1 }, { s: Lw * 0.45, side: 1 }] : [] });
    roof({ c: C(cut + Le, 0), u: fr.u, a: Le, b, eave: naveEave, rise: nRise - 0.35, hip: false, mat: "slate", tint: [0.58, 0.56, 0.55], wall: "stone", gable: stone, oe: 0.4, og: 0.3, seed: 7, sag: 0.18, dormers: Le > 6 ? [{ s: -Le * 0.3, side: 1 }, { s: Le * 0.3, side: -1 }] : [] });
    // Cross gable: a transept standing out past the aisles, a little lower than the nave ridge.
    {
      const tA = out0 + 2.2, xE = naveEave - 1.2, xRise = Math.min(xA * Math.tan(rad(58)), nRise - 0.8);
      box(sX - xA, sX + xA, -tA, tA, 0, xE, T.masonry, mul3(stone, 0.97));
      roof({ c: C(sX, 0), u: [vx, vy], a: tA, b: xA, eave: xE, rise: xRise, hip: false, mat: "slate", tint: [0.5, 0.51, 0.55], wall: "stone", gable: stone, oe: 0.35, og: 0.3, seed: 11, sag: 0.1 });
      // Lead in the valleys where the transept roof runs into the nave's, and along the top of
      // each aisle roof against the nave wall: pale dull strips that break the slate.
      {
        const lead = [0.3, 0.31, 0.32], Bn = b + 0.4, En = naveEave - (nRise * 0.4) / b, Rn = naveEave + nRise - 0.2;
        const Bx = xA + 0.35, Ex = xE - (xRise * 0.35) / xA, Hx = xE + xRise;
        const tOf = (h) => ((Rn - h) * Bn) / (Rn - En), q = (sv, tv, h) => { const [x, y] = C(sv, tv); return P(x, y, h + 0.06); };
        if (Hx < Rn && Ex > En) for (const ss of [-1, 1]) for (const ts of [-1, 1]) {
          const a0 = [sX + ss * Bx, ts * tOf(Ex), Ex], a1 = [sX, ts * tOf(Hx), Hx], w = 0.28;
          T.masonry.quad(q(a0[0] - w, a0[1], a0[2]), q(a0[0] + w, a0[1], a0[2]), q(a1[0] + w * 0.4, a1[1], a1[2]), q(a1[0] - w * 0.4, a1[1], a1[2]), null, [0, 0], [0.1, 0], [0.1, 1], [0, 1], lead);
        }
        if (aisle) for (const sd of [-1, 1]) {
          const tR = sd * b, tL = sd * (b + 0.35);
          T.masonry.quad(q(sNave - naveA + 0.1, tR, AT + 0.1), q(sNave + naveA - 0.1, tR, AT + 0.1), q(sNave + naveA - 0.1, tL, AT - 0.1), q(sNave - naveA + 0.1, tL, AT - 0.1), null, [0, 0], [1, 0], [1, 0.1], [0, 0.1], lead);
        }
      }
      for (const sd of [-1, 1]) lancet(sX, sd * tA, sd, 2.4, xE - 1.6, 0.9);
    }
    // Buttresses at uneven bays on the outer wall, stepped and capped, clear of the transept.
    {
      const tw = out0 + 0.45, top = aisle ? AE - 0.4 : 7.4;
      for (let s = sNave - naveA + 1.6 + hash(fr.c[1]) * 1.2, k = 0; s < sNave + naveA - 1.2; s += 3.6 + hash(s * 7.7 + k) * 2.6, k++) {
        if (Math.abs(s - sX) < xA + 0.9) continue;
        for (const sd of [-1, 1]) {
          if (hash(s * 1.7 + sd * 3.3) < 0.18) continue;                      // a bay without one
          const t = sd * tw, wd = 0.36 + hash(s + sd) * 0.14, dep = 0.42 + hash(s * 2.3 + sd) * 0.2, ht = top - hash(s * 5.1 + sd) * 0.9;
          box(s - wd, s + wd, t - dep, t + dep, 0, ht * 0.55, T.masonry, mul3(stone, 0.88 + hash(s) * 0.08));
          box(s - wd * 0.8, s + wd * 0.8, t - dep * 0.55 - sd * 0.15, t + dep * 0.55 - sd * 0.15, ht * 0.55, ht, T.masonry, mul3(stone, 0.86));
          const [x0, y0] = C(s - wd * 0.8, t + sd * dep * 0.4), [x1, y1] = C(s + wd * 0.8, t + sd * dep * 0.4), [x2, y2] = C(s + wd * 0.8, t - sd * dep * 0.7), [x3, y3] = C(s - wd * 0.8, t - sd * dep * 0.7);
          const pts = sd > 0 ? [P(x0, y0, ht), P(x1, y1, ht), P(x2, y2, ht + 0.7), P(x3, y3, ht + 0.7)] : [P(x1, y1, ht), P(x0, y0, ht), P(x3, y3, ht + 0.7), P(x2, y2, ht + 0.7)];
          T.masonry.quad(...pts, null, [0, 0], [0.2, 0], [0.2, 0.2], [0, 0.2], mul3(stone, 0.8));
        }
      }
    }
    const chA = 3.2, chB = b * 0.72, sCh = sNave - naveA - chA + 0.2;
    box(sCh - chA, sCh + chA, -chB, chB, 0, 7.5, T.masonry, stone);
    lancet(sCh - chA, 0, -1, 2.6, 5.6, 0.75, false);
    roof({ c: C(sCh, 0), u: fr.u, a: chA, b: chB, eave: 7.5, rise: chB * Math.tan(rad(54)), hip: true, mat: "slate", tint: [0.48, 0.5, 0.53], wall: "stone", gable: stone, oe: 0.35, og: 0.2, seed: 4 });
    const sp = clamp(sX + (sX < sNave ? 1 : -1) * (xA + 3.2), sNave - naveA + 2.2, sNave + naveA - 2.2), pb = out0;
    box(sp - 1.8, sp + 1.8, pb, pb + 3.6, 0, 3.6, T.masonry, stone);
    roof({ c: C(sp, pb + 1.9), u: [vx, vy], a: 1.9, b: 1.8, eave: 3.6, rise: 2.4, hip: false, mat: "slate", tint: [0.52, 0.54, 0.58], wall: "stone", gable: stone, oe: 0.3, og: 0.3, seed: 5 });
    {
      const L = (ds, t, h) => { const [x, y] = C(sp + ds, t); return P(x, y, h); }, nn = [vx, 0, -vy];
      T.trim.quad(L(-0.7, pb + 3.62, 0), L(0.7, pb + 3.62, 0), L(0.7, pb + 3.62, 2.6), L(-0.7, pb + 3.62, 2.6), nn, [0, 0], [0.1, 0], [0.1, 0.1], [0, 0.1], DARK);
      box(sp - 1.4, sp + 1.4, pb + 3.6, pb + 4.4, 0, 0.18, T.masonry, lin(0xb0a490));
      box(sp - 1.2, sp + 1.2, pb + 3.6, pb + 4.0, 0.18, 0.36, T.masonry, lin(0xb8ac98));
    }
    const hs = side / 2, H1 = small ? 12 : 21, H2 = small ? 17 : 31;
    box(sTower - hs, sTower + hs, -hs, hs, 0, H1, T.masonry, stone);
    box(sTower - hs * 0.92, sTower + hs * 0.92, -hs * 0.92, hs * 0.92, H1, H2, T.masonry, mul3(stone, 0.95));
    for (const h of [7, 14]) box(sTower - hs - 0.12, sTower + hs + 0.12, -hs - 0.12, hs + 0.12, h, h + 0.3, T.masonry, lin(0xb8ac98));
    box(sTower - hs - 0.25, sTower + hs + 0.25, -hs - 0.25, hs + 0.25, H1 - 0.6, H1, T.masonry, lin(0xb0a490));
    box(sTower - hs * 0.92 - 0.3, sTower + hs * 0.92 + 0.3, -hs * 0.92 - 0.3, hs * 0.92 + 0.3, H2, H2 + 0.7, T.masonry, lin(0xb0a490));
    for (const es of [-1, 1]) for (const et of [-1, 1]) {
      box(sTower + es * hs - 0.65, sTower + es * hs + 0.65, et * hs - 0.65, et * hs + 0.65, 0, 9, T.masonry, mul3(stone, 0.9));
      box(sTower + es * hs - 0.5, sTower + es * hs + 0.5, et * hs - 0.5, et * hs + 0.5, 9, H1 - 2, T.masonry, mul3(stone, 0.88));
    }
    const hb = hs * 0.92;
    for (let f = 0; f < 4; f++) {
      const ang = (f * Math.PI) / 2, cs = Math.cos(ang), sn = Math.sin(ang);
      const n2 = [ux * cs - vx * sn, 0, -(uy * cs - vy * sn)];
      for (const k of [-0.42, 0.42]) {
        const L = (t, h, out) => { const S = sTower + cs * (hb + out) - sn * (k * hb + t), Tt = sn * (hb + out) + cs * (k * hb + t); const [x, y] = C(S, Tt); return P(x, y, h); };
        T.masonry.quad(L(-0.8, H1 + 2.7, 0.04), L(0.8, H1 + 2.7, 0.04), L(0.8, H1 + 7.6, 0.04), L(-0.8, H1 + 7.6, 0.04), n2, [0, 0], [0.4, 0], [0.4, 1], [0, 1], FRAME);
        T.masonry.tri(L(-0.8, H1 + 7.6, 0.04), L(0.8, H1 + 7.6, 0.04), L(0, H1 + 8.6, 0.04), n2, [0, 0], [0.4, 0], [0.2, 0.3], FRAME);
        T.trim.quad(L(-0.55, H1 + 3, 0.08), L(0.55, H1 + 3, 0.08), L(0.55, H1 + 7.4, 0.08), L(-0.55, H1 + 7.4, 0.08), n2, [0, 0], [0.1, 0], [0.1, 0.1], [0, 0.1], DARK);
        T.trim.tri(L(-0.55, H1 + 7.4, 0.08), L(0.55, H1 + 7.4, 0.08), L(0, H1 + 8.1, 0.08), n2, [0, 0], [0.1, 0], [0, 0.1], DARK);
        for (let h = H1 + 3.4; h < H1 + 7.2; h += 0.55) T.trim.quad(L(-0.5, h, 0.14), L(0.5, h, 0.14), L(0.5, h + 0.12, 0.1), L(-0.5, h + 0.12, 0.1), [n2[0], 0.5, n2[2]], [0, 0], [0.2, 0], [0.2, 0.05], [0, 0.05], lin(0x3a2e24));
      }
      const L2 = (t, h, out) => { const S = sTower + cs * (hs + out) - sn * t, Tt = sn * (hs + out) + cs * t; const [x, y] = C(S, Tt); return P(x, y, h); };
      T.masonry.quad(L2(-0.7, 8.7, 0.04), L2(0.7, 8.7, 0.04), L2(0.7, 13.2, 0.04), L2(-0.7, 13.2, 0.04), n2, [0, 0], [0.3, 0], [0.3, 1], [0, 1], FRAME);
      T.trim.quad(L2(-0.45, 9, 0.08), L2(0.45, 9, 0.08), L2(0.45, 13, 0.08), L2(-0.45, 13, 0.08), n2, [0, 0], [0.1, 0], [0.1, 0.1], [0, 0.1], DARK);
      for (let i = 0; i < 12; i++) {
        const a0 = (i / 12) * Math.PI * 2, a1 = ((i + 1) / 12) * Math.PI * 2;
        T.masonry.tri(L2(0, 17, 0.05), L2(Math.cos(a0), 17 + Math.sin(a0), 0.05), L2(Math.cos(a1), 17 + Math.sin(a1), 0.05), n2, [0, 0], [0.1, 0], [0, 0.1], lin(0xefe6d0));
      }
    }
    const spire = (x, y, h0, h1, rr, sides, mat, tint) => {
      for (let i = 0; i < sides; i++) {
        const a0 = (i / sides) * Math.PI * 2 + Math.PI / sides, a1 = ((i + 1) / sides) * Math.PI * 2 + Math.PI / sides;
        const p0 = P(x + Math.cos(a0) * rr, y + Math.sin(a0) * rr, h0), p1 = P(x + Math.cos(a1) * rr, y + Math.sin(a1) * rr, h0), top = P(x, y, h1);
        const sl = Math.hypot(rr, h1 - h0), w = 2 * rr * Math.sin(Math.PI / sides);
        T[mat].tri(p0, p1, top, null, [0, 0], [w / 2.4, 0], [w / 4.8, sl / 2.4], mul3(tint, 0.85), mul3(tint, 0.85), tint);
      }
    };
    for (const es of [-1, 1]) for (const et of [-1, 1]) {
      const [x, y] = C(sTower + es * (hs * 0.92 + 0.05), et * (hs * 0.92 + 0.05));
      T.masonry.box(x, y, H2, H2 + 1.6, 0.45, 0.45, Math.atan2(uy, ux), lin(0xc8bba6), lin(0xc8bba6), 1.6);
      spire(x, y, H2 + 1.6, H2 + 5.2, 0.5, 4, "masonry", lin(0xc0b29c));
    }
    const [tx, ty] = C(sTower, 0), spireH = side * (small ? 1.0 : 2.35);
    spire(tx, ty, H2 + 0.6, H2 + 0.6 + spireH, hs, 8, "slate", [0.5, 0.52, 0.56]);
    for (let f = 0; f < 4; f++) {
      const ang = (f * Math.PI) / 2 + Math.atan2(uy, ux), cs = Math.cos(ang), sn = Math.sin(ang), d = hs * 0.62, h0 = H2 + 0.6 + spireH * 0.28;
      const L = (dd, t, h) => P(tx + cs * dd - sn * t, ty + sn * dd + cs * t, h);
      T.trim.quad(L(d, -0.5, h0), L(d, 0.5, h0), L(d, 0.5, h0 + 1.3), L(d, -0.5, h0 + 1.3), [cs, 0, -sn], [0, 0], [0.1, 0], [0.1, 0.1], [0, 0.1], lin(0x15110e));
      for (const e of [1, -1]) T.slate.quad(L(d + 0.3, e * 0.7, h0 + 1.2), L(d + 0.3, 0, h0 + 1.9), L(d - 0.9, 0, h0 + 1.9), L(d - 0.9, e * 0.7, h0 + 1.2), null, [0, 0], [0.3, 0], [0.3, 0.4], [0, 0.4], [0.55, 0.56, 0.6]);
    }
    T.trim.box(tx, ty, H2 + 0.6 + spireH, H2 + 2.4 + spireH, 0.06, 0.06, 0, lin(0x2a2622));
    T.trim.box(tx, ty, H2 + 1.6 + spireH, H2 + 1.75 + spireH, 0.5, 0.05, Math.atan2(uy, ux), lin(0x2a2622));
    const yard = [C(-a - 6, -b - 6), C(a + 4, -b - 6), C(a + 4, b + 6), C(-a - 6, b + 6)];
    return { centre: C(sTower, 0), top: H2 + 0.6 + spireH + LIFT, yard, ring: [C(-a - 7, -out0 - 2.5), C(a, -out0 - 2.5), C(a, out0 + 4), C(-a - 7, out0 + 4)] };
  }

  // ---- merged meshes, one per material per area; each object remembers its stretch ----
  const buildingGroup = new THREE.Group(), pickables = [];
  root.add(buildingGroup);
  function realize(set, group) {
    const ms = {};
    for (const k of KEYS) {
      const t = set[k];
      if (!t.count || NEARK.has(k)) continue;
      const m = t.mesh(matOf(k));
      if (k === "glow") { m.castShadow = false; glowMeshes.push(m); m.visible = U.uNight.value > 0.02; }
      m.userData.ranges = [];
      group.add(m); pickables.push(m); ms[k] = m;
      if (k === "detail") { m.castShadow = true; m.geometry.computeBoundingSphere(); const c = m.geometry.boundingSphere.center; m.userData.centre = [c.x, c.y, c.z]; detailMeshes.push(m); }
    }
    // Near relief: each object's stretch is copied into the small cell its centre falls in.
    const cells = new Map();
    for (const o of objects) {
      if (o.T !== set) continue;
      o.ranges = [];
      KEYS.forEach((k, j) => {
        const c = o.end[j] - o.start[j];
        if (c <= 0) return;
        if (NEARK.has(k)) { const key = `${k}:${Math.floor(o.x / NCH)}:${Math.floor(o.y / NCH)}`; if (!cells.has(key)) cells.set(key, { k, parts: [] }); cells.get(key).parts.push([o, o.start[j], c]); return; }
        const R = { mesh: ms[k], start: o.start[j], count: c }; o.ranges.push(R); ms[k].userData.ranges.push([R.start, R.start + c, o]);
      });
    }
    for (const { k, parts } of cells.values()) {
      const t = set[k], n = parts.reduce((a, p) => a + p[2], 0), P3 = new Float32Array(n * 3), N3 = new Float32Array(n * 3), U2 = new Float32Array(n * 2), C3 = new Float32Array(n * 3);
      let at = 0;
      for (const [, st, c] of parts) { P3.set(t.pos.slice(st * 3, (st + c) * 3), at * 3); N3.set(t.nor.slice(st * 3, (st + c) * 3), at * 3); U2.set(t.uv.slice(st * 2, (st + c) * 2), at * 2); C3.set(t.col.slice(st * 3, (st + c) * 3), at * 3); at += c; }
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.BufferAttribute(P3, 3)); g.setAttribute("normal", new THREE.BufferAttribute(N3, 3)); g.setAttribute("uv", new THREE.BufferAttribute(U2, 2)); g.setAttribute("color", new THREE.BufferAttribute(C3, 3));
      const m = new THREE.Mesh(g, matOf(k)); m.castShadow = m.receiveShadow = true; m.visible = false;
      g.computeBoundingSphere(); const ce = g.boundingSphere.center; m.userData.centre = [ce.x, ce.y, ce.z]; m.userData.rad = g.boundingSphere.radius; m.userData.ranges = [];
      at = 0;
      for (const [o, , c] of parts) { const R = { mesh: m, start: at, count: c }; o.ranges.push(R); m.userData.ranges.push([at, at + c, o]); at += c; }
      group.add(m); pickables.push(m); nearMeshes.push(m);
    }
    for (const o of objects) if (o.T === set) { delete o.T; delete o.start; delete o.end; }
    for (const k of KEYS) set[k] = null;
    return ms;
  }
  const detailMeshes = [], glowMeshes = [], nearMeshes = [];
  for (const set of chunks.values()) realize(set, buildingGroup);
  stats.buildings += stats.infill + (stats.sheds || 0);

  // ---- the wild land below, trees, bushes, undergrowth ----
  const wild = buildWild({ half, phone, noiseTex, U, floor: land.floor ?? -150 });
  root.add(wild.group);
  const houseRings = objects.filter((o) => o.rings).flatMap((o) => o.rings);
  // The wood inside the wall is not one carpet: copses with glades between (a lone tree left
  // standing here and there), thinning toward the houses so it does not end in a hard edge, and
  // orchards in rows in the glades nearest the town.
  // (Nearness to houses on a coarse 5 m grid, from each house's centre and reach: cheap.)
  const NC = 5, nn = Math.ceil((2 * half) / NC), nearD = new Float32Array(nn * nn).fill(1e9);
  for (const o of objects) if (o.rings && o.r) {
    const i0 = Math.max(0, Math.floor((o.x - o.r - 45 + half) / NC)), i1 = Math.min(nn - 1, Math.floor((o.x + o.r + 45 + half) / NC));
    const j0 = Math.max(0, Math.floor((o.y - o.r - 45 + half) / NC)), j1 = Math.min(nn - 1, Math.floor((o.y + o.r + 45 + half) / NC));
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) { const d = Math.hypot(i * NC - half + 2.5 - o.x, j * NC - half + 2.5 - o.y) - o.r; if (d < nearD[j * nn + i]) nearD[j * nn + i] = d; }
  }
  const nearAt = (x, y) => { const i = Math.floor((x + half) / NC), j = Math.floor((y + half) / NC); return i >= 0 && j >= 0 && i < nn && j < nn ? nearD[j * nn + i] : 1e9; };
  const near20 = { at: (x, y) => nearAt(x, y) < 20 }, near45 = { at: (x, y) => nearAt(x, y) < 45 };
  const glade = (x, y) => vnoise2(x / 85 + 3.1, y / 85 - 1.7) * 0.75 + vnoise2(x / 31 - 7.3, y / 31 + 2.2) * 0.25;
  const kept = scene.trees.filter(([x, y, , garden]) => {
    if (houses.at(x, y) || !inside(x, y, 8)) return false;
    if (garden) return true;
    const hv = hash(x * 0.71 + y * 1.37), g = glade(x, y);
    if (g < 0.4) return hv < 0.06;
    if (near20.at(x, y)) return hv < 0.5 + (g - 0.4) * 0.8;
    if (near45.at(x, y)) return hv < 0.8;
    return true;
  });
  if (high || phone) {
    for (let y = -half; y < half; y += 7) for (let x = -half; x < half; x += 7) {
      const ox = x + (hash(y * 0.13) - 0.5) * 2, oy = y + (hash(x * 0.17) - 0.5) * 1.2;
      if (glade(ox, oy) > 0.34 || !near45.at(ox, oy) || near20.at(ox, oy) && hash(ox + oy) < 0.5 || vnoise2(ox / 60 + 9.1, oy / 60) < 0.45) continue;
      if (!inside(ox, oy, 10) || occ.at(ox, oy) || houses.at(ox, oy) || nearWater(ox, oy, 6)) continue;
      kept.push([ox, oy, 1.6 + hash(ox * 3.1 + oy) * 0.8, 1]);
    }
  }
  const allTrees = kept.concat(extraTrees);
  const trees = buildForest(allTrees, { phone, sunDir, bushes: bushes.filter(([x, y]) => inside(x, y, 8)), hAt, U, nearWater: (x, y) => nearWater(x, y, 14), wild: { list: wild.trees, at: wild.height }, impostors: opts.impostors !== false });
  root.add(trees.group);
  stats.trees = trees.count;

  // ---- clutter ----
  const clutter = buildClutter(scene, { occ, houses, r, art, noiseTex, church, phone, plots, hAt, U, inside, rings: houseRings, markets: objects.filter((o) => o.type === "market" || o.type === "covered"), gates: wallInfo?.gates || [] });
  root.add(clutter.group);
  stats.clutter = clutter.count;
  for (const it of [...trees.items, ...clutter.items]) { objects.push(it); byId.set(it.id, it); }
  pickables.push(...clutter.pickables);

  // ---- the ground and the cliffs ----
  const groundIn = () => ({
    rings: objects.filter((o) => o.rings && !o.edit?.del).flatMap((o) => (o.edit ? o.rings.map((rg) => rg.map((p) => moved(o, p))) : o.rings)),
    trees: objects.filter((o) => o.type === "tree" && !o.edit?.del).map((o) => { const [x, y] = o.edit ? moved(o, [o.x, o.y]) : [o.x, o.y]; return [x, y, o.H * 0.6 * (o.edit?.s ?? 1)]; }),
    blots: objects.filter((o) => o.blot && !o.edit?.del).map((o) => { const [x, y] = o.edit ? moved(o, [o.x, o.y]) : [o.x, o.y]; return [x, y, o.blot * (o.edit?.s ?? 1)]; }),
  });
  const ground = buildGround(scene, { art, size: opts.groundSize || (phone ? 2048 : 4096), noiseTex, church, half, plots, hAt, phone, U, ...groundIn() });
  root.add(ground.mesh);
  if (ground.water) root.add(ground.water);

  const near = nearScatter({ ground, hAt, half, phone, onBuilding: (x, y) => houses.at(x, y) === 1, inside, mats: clutter.mats });
  root.add(near.group);

  // ---- light and air ----
  const sun = new THREE.DirectionalLight(LIGHT.sun, LIGHT.sunPower);
  sun.castShadow = true;
  const ss = opts.shadowSize || (phone ? 2048 : 4096);
  sun.shadow.mapSize.set(ss, ss);
  sun.shadow.bias = -0.0003; sun.shadow.normalBias = 0.25;
  sun.shadow.camera.near = 1; sun.shadow.camera.far = 1800;
  // Light from the open sky into the shade: blue-violet from above, a warm bounce from the
  // ground. Costs no draw call; keeps long low-sun shadows readable instead of near black.
  const fill = new THREE.HemisphereLight(0x8e98e0, 0x6a5440, 0.5);
  root.add(sun, sun.target, fill);
  const sky = tex(skyCanvas(sunAz, sunEl), { repeat: false, aniso: 1 });
  sky.mapping = THREE.EquirectangularReflectionMapping;

  let fit = null;
  const ray = new THREE.Raycaster(), plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), hit = new THREE.Vector3();
  function fitShadow(camera, force) {
    camera.updateMatrixWorld();
    let x0 = 1e9, z0 = 1e9, x1 = -1e9, z1 = -1e9;
    for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1], [0, 0]]) {
      ray.setFromCamera(new THREE.Vector2(sx, sy), camera);
      const d = ray.ray.direction;
      let p;
      if (d.y < -0.05 && ray.ray.intersectPlane(plane, hit)) p = hit.clone();
      else p = ray.ray.origin.clone().addScaledVector(new THREE.Vector3(d.x, 0, d.z).normalize(), 900);
      const o = ray.ray.origin;
      if (p.distanceTo(o) > 1100) p = o.clone().add(p.sub(o).setLength(1100));
      x0 = Math.min(x0, p.x); x1 = Math.max(x1, p.x); z0 = Math.min(z0, p.z); z1 = Math.max(z1, p.z);
    }
    const cxw = (x0 + x1) / 2, czw = (z0 + z1) / 2;
    let R = Math.max(40, Math.hypot(x1 - x0, z1 - z0) / 2) * 1.1 + 30;
    R = Math.min(R, phone ? 380 : 520);
    if (!force && fit && Math.hypot(fit.x - cxw, fit.z - czw) < fit.R * 0.22 && R < fit.R * 1.0 && R > fit.R * 0.6) return false;
    R = Math.ceil(R / 20) * 20;
    const step = (2 * R) / ss, snap = (v) => Math.round(v / step) * step;
    fit = { x: snap(cxw), z: snap(czw), R };
    const sc = sun.shadow.camera;
    sc.left = -R; sc.right = R; sc.top = R; sc.bottom = -R; sc.updateProjectionMatrix();
    sun.target.position.set(fit.x, hAt(fit.x, -fit.z), fit.z);
    sun.position.copy(sun.target.position).addScaledVector(sunDir, 800);
    sun.target.updateMatrixWorld(); sun.updateMatrixWorld();
    return true;
  }

  // ---- editing ----
  const _m = new THREE.Matrix4(), _r = new THREE.Matrix4(), _s = new THREE.Matrix4(), _t = new THREE.Matrix4(), _m2 = new THREE.Matrix4();
  function moved(o, [px, py]) {
    const e = o.edit || {}, c = Math.cos(e.rot || 0), s = Math.sin(e.rot || 0), k = e.s ?? 1, dx = px - o.x, dy = py - o.y;
    return [o.x + (e.dx || 0) + k * (c * dx - s * dy), o.y + (e.dy || 0) + k * (s * dx + c * dy)];
  }
  function editMatrix(o, e, out) {
    const k = e.del ? 1e-4 : (e.s ?? 1), nx = o.x + (e.dx || 0), ny = o.y + (e.dy || 0);
    const dz = hAt(nx, ny) - hAt(o.x, o.y) + (e.lift || 0);
    out.makeTranslation(nx, o.z0 + dz, -ny);
    out.multiply(_r.makeRotationY(e.rot || 0)).multiply(_s.makeScale(k, k, k)).multiply(_t.makeTranslation(-o.x, -o.z0, o.y));
    return out;
  }
  function apply(o) {
    if (o.z0 === undefined) o.z0 = o.z ?? hAt(o.x, o.y);
    const e = o.edit || {}, M = editMatrix(o, e, _m), me = M.elements, c = Math.cos(e.rot || 0), sn = Math.sin(e.rot || 0);
    for (const R of o.ranges || []) {
      const g = R.mesh.geometry, pa = g.attributes.position, na = g.attributes.normal, a0 = R.start * 3, a1 = (R.start + R.count) * 3;
      if (!R.base) R.base = { p: pa.array.slice(a0, a1), n: na.array.slice(a0, a1) };
      const P0 = R.base.p, N0 = R.base.n, PA = pa.array, NA = na.array;
      for (let i = 0; i < P0.length; i += 3) {
        const x = P0[i], y = P0[i + 1], z = P0[i + 2];
        PA[a0 + i] = me[0] * x + me[4] * y + me[8] * z + me[12];
        PA[a0 + i + 1] = me[1] * x + me[5] * y + me[9] * z + me[13];
        PA[a0 + i + 2] = me[2] * x + me[6] * y + me[10] * z + me[14];
        const nx = N0[i], nz = N0[i + 2];
        NA[a0 + i] = c * nx + sn * nz; NA[a0 + i + 1] = N0[i + 1]; NA[a0 + i + 2] = -sn * nx + c * nz;
      }
      pa.addUpdateRange(a0, a1 - a0); pa.needsUpdate = true; na.addUpdateRange(a0, a1 - a0); na.needsUpdate = true;
      R.mesh.userData.dirty = true;
    }
    if (o.inst) {
      const [mesh, i] = o.inst;
      if (!o.baseM) { o.baseM = new THREE.Matrix4(); mesh.getMatrixAt(i, o.baseM); }
      mesh.setMatrixAt(i, _m2.multiplyMatrices(M, o.baseM));
      mesh.instanceMatrix.needsUpdate = true;
      mesh.userData.dirty = true;
    }
    if (o.matrix) { if (!o.baseM) o.baseM = o.matrix.clone(); o.matrix.multiplyMatrices(M, o.baseM); trees.dirty(); }
  }
  const addedGroup = new THREE.Group(); root.add(addedGroup);
  function add(spec) {
    const { id, x, y } = spec;
    if (byId.has(id)) return byId.get(id);
    let o = null;
    if (spec.from) {
      const src = byId.get(spec.from);
      if (!src) return null;
      if (src.ranges) {
        o = { id, type: src.type, x, y, r: src.r, z: hAt(x, y), ranges: [], rings: src.rings && src.rings.map((rg) => rg.map(([px, py]) => [px + x - src.x, py + y - src.y])) };
        const dz = o.z - (src.z0 ?? src.z), dx = x - src.x, dy = y - src.y;
        for (const R of src.ranges) {
          const g = R.mesh.geometry, a0 = R.start * 3, a1 = (R.start + R.count) * 3, ng = new THREE.BufferGeometry();
          const p = (R.base ? R.base.p : g.attributes.position.array.slice(a0, a1)).slice();
          for (let i = 0; i < p.length; i += 3) { p[i] += dx; p[i + 1] += dz; p[i + 2] -= dy; }
          ng.setAttribute("position", new THREE.BufferAttribute(p, 3));
          ng.setAttribute("normal", new THREE.BufferAttribute((R.base ? R.base.n : g.attributes.normal.array.slice(a0, a1)).slice(), 3));
          ng.setAttribute("uv", new THREE.BufferAttribute(g.attributes.uv.array.slice(R.start * 2, (R.start + R.count) * 2), 2));
          ng.setAttribute("color", new THREE.BufferAttribute(g.attributes.color.array.slice(a0, a1), 3));
          const m = new THREE.Mesh(ng, R.mesh.material); m.castShadow = R.mesh.castShadow; m.receiveShadow = true;
          m.userData.ranges = [[0, R.count, o]];
          addedGroup.add(m); pickables.push(m);
          o.ranges.push({ mesh: m, start: 0, count: R.count });
        }
      } else if (src.type === "tree") o = trees.add(src.kind, x, y, src);
      else if (src.inst) o = clutter.add(src.kind, x, y, src);
    } else if (shapeOf[spec.type] || spec.type === "church") {
      const set = freshT(), ang = spec.rot0 ?? 0;
      if (spec.type === "church") {
        const fr = { c: [x, y], u: [Math.cos(ang), Math.sin(ang)], a: 17, b: 6.5, fill: 1 };
        const ring = [[-17, -6.5], [17, -6.5], [17, 6.5], [-17, 6.5]].map(([s, t]) => [x + fr.u[0] * s - fr.u[1] * t, y + fr.u[1] * s + fr.u[0] * t]);
        begin(id, "church", x, y, 22, ring, set); const ch = buildChurch(fr); o = end({ rings: [ch.yard.concat([ch.yard[0]])] });
      } else {
        const [a, b] = sized(spec.type, 0.5, 0.5);
        o = building(id, spec.type, x, y, ang, a, b, set);
      }
      objects.pop(); byId.delete(id);
      o.T = set;
      const before = objects.length;
      objects.push(o); realize(set, addedGroup); objects.length = before;
    } else if (spec.type === "tree" || spec.type === "bush" || spec.type.startsWith("tree:")) o = trees.add(spec.type, x, y, null);
    else o = clutter.add(spec.type, x, y, null);
    if (!o) return null;
    o.id = id; o.added = true;
    objects.push(o); byId.set(id, o);
    return o;
  }
  for (const spec of edits.added || []) add(spec);
  for (const [id, e] of Object.entries(edits.objects || {})) { const o = byId.get(id); if (o) { o.edit = e; apply(o); } }
  const refreshBounds = () => {
    for (const m of pickables) if (m.userData.dirty) { m.geometry.computeBoundingSphere(); if (m.isInstancedMesh) m.computeBoundingSphere(); m.userData.dirty = false; }
  };
  if (Object.keys(edits.objects || {}).length || (edits.added || []).length) { refreshBounds(); ground.repaint(groundIn()); }

  const findRange = (mesh, v) => {
    const rs = mesh.userData.ranges;
    let lo = 0, hi = rs.length - 1;
    while (lo <= hi) { const mid = (lo + hi) >> 1; if (v < rs[mid][0]) hi = mid - 1; else if (v >= rs[mid][1]) lo = mid + 1; else return rs[mid][2]; }
    return null;
  };

  return {
    root, sun, fill, sunDir, sky, stats, church, scene, objects, plots, byId, hAt, ground, U, smoke, glows, area, wall: wallInfo, inside, trees, wild, land,
    fog: new THREE.FogExp2(LIGHT.fog, LIGHT.fogDensity),
    background: new THREE.Color(LIGHT.fog),
    /// Call before drawing: tree detail by distance; returns true when shadows need redrawing.
    update(camera, force = false) {
      trees.lod(camera);
      near.update(camera);
      // Shutters, boxes and hoods only near the eye.
      const far = phone ? 80 : 100;
      const lit = U.uNight.value > 0.02;
      for (const m of glowMeshes) m.visible = lit;
      for (const m of detailMeshes) { const c = m.userData.centre; m.visible = Math.hypot(camera.position.x - c[0], camera.position.y - c[1], camera.position.z - c[2]) < far + CH * 0.71; }
      // Close-up relief: only cells within a few tens of metres (none from the opening height).
      let nearChanged = false;
      const NEAR = phone ? 34 : 48;
      for (const m of nearMeshes) { const c = m.userData.centre, v = Math.hypot(camera.position.x - c[0], camera.position.y - c[1], camera.position.z - c[2]) < NEAR + m.userData.rad; if (v !== m.visible) { m.visible = v; nearChanged = true; } }
      return fitShadow(camera, force || nearChanged);
    },
    setSun(dir) { sunDir.copy(dir); fit = null; },
    materials: [trees.material],
    /// What is under a ray: { object, point } or { point, line } for a road or stream, or null.
    pick(raycaster) {
      const hits = raycaster.intersectObjects([...pickables, ...trees.pickables()], false);
      for (const h of hits) {
        const o = h.object.userData.ranges ? findRange(h.object, h.faceIndex * 3) : h.object.userData.items?.[h.instanceId];
        if (o && !o.edit?.del) return { object: o, point: h.point };
      }
      const g = raycaster.intersectObject(ground.mesh, false)[0];
      if (!g) return null;
      const x = g.point.x, y = -g.point.z;
      let best = null, bd = 1e9;
      for (const l of [...scene.lines, ...(scene.waterLines || [])]) {
        if (l.i === undefined) continue;
        for (let i = 0; i < l.p.length - 1; i++) { const d = segDist(x, y, ...l.p[i], ...l.p[i + 1]) - l.w / 2; if (d < bd) { bd = d; best = l; } }
      }
      return { point: g.point, line: bd < 1.5 ? best : null };
    },
    groundAt(raycaster) { const g = raycaster.intersectObject(ground.mesh, false)[0]; return g ? g.point : null; },
    onBuilding(x, y) { return houses.at(x, y) === 1; },
    edit(o, e) { o.edit = e; apply(o); },
    add,
    commit({ ground: repaintGround = true } = {}) { refreshBounds(); if (repaintGround) ground.repaint(groundIn()); },
    smokeNow() {
      return smoke.map((s) => { const o = s.owner && byId.get(s.owner); if (!o || !o.edit) return s; if (o.edit.del) return null; const [x, y] = moved(o, [s.x, s.y]); return { ...s, x, y, z: s.z + hAt(x, y) - hAt(s.x, s.y) }; }).filter(Boolean);
    },
    wheelsNow() {
      return wheels.map((s) => { const o = s.owner && byId.get(s.owner); if (!o || !o.edit) return s; if (o.edit.del) return null; const [x, y] = moved(o, [s.x, s.y]); return { ...s, x, y, z: s.z + hAt(x, y) - hAt(s.x, s.y), ang: s.ang + (o.edit.rot || 0), R: s.R * (o.edit.s ?? 1) }; }).filter(Boolean);
    },
    glowsNow() {
      return glows.map((s) => { const o = s.owner && byId.get(s.owner); if (!o || !o.edit) return s; if (o.edit.del) return null; const [x, y] = moved(o, [s.x, s.y]); return { ...s, x, y, z: s.z + hAt(x, y) - hAt(s.x, s.y) }; }).filter(Boolean);
    },
  };
}

/// A ring pushed outward by d metres (each corner along its mitre).
function offsetRing(ring, d) {
  const n = ring.length - 1, s = ringArea(ring) > 0 ? 1 : -1, out = [];
  const nrm = (a, b) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [((b[1] - a[1]) / L) * s, (-(b[0] - a[0]) / L) * s]; };
  for (let i = 0; i < n; i++) {
    const p = ring[(i - 1 + n) % n], c = ring[i], q = ring[i + 1];
    const n1 = nrm(p, c), n2 = nrm(c, q), k = 1 + n1[0] * n2[0] + n1[1] * n2[1], f = d / Math.max(k, 0.3);
    out.push([c[0] + (n1[0] + n2[0]) * f, c[1] + (n1[1] + n2[1]) * f]);
  }
  out.push(out[0]);
  return out;
}

function insideRing(ring, x, y) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i], [xj, yj] = ring[j];
    if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

// ---- footprints into roof rectangles --------------------------------------------------------------
/// Breaks an outline into the few rectangles that cover most of it, each to get its own
/// roof: an L-shaped house becomes two crossing gables, a courtyard block four wings.
function footprintRects(ring) {
  const pts = ring.slice(0, -1), A = Math.abs(ringArea(ring)), fr = rect(pts, A);
  if (!fr) return [];
  if (fr.fill > 0.9 || A < 40) return [{ c: fr.c, u: fr.u, a: fr.a, b: fr.b }];
  const [ux, uy] = fr.u, vx = -uy, vy = ux, cell = 0.5;
  const ns = Math.ceil((2 * fr.a) / cell), nt = Math.ceil((2 * fr.b) / cell);
  const loc = pts.map(([x, y]) => [(x - fr.c[0]) * ux + (y - fr.c[1]) * uy, (x - fr.c[0]) * vx + (y - fr.c[1]) * vy]);
  const grid = new Uint8Array(ns * nt);
  for (let j = 0; j < nt; j++) {
    const t = -fr.b + (j + 0.5) * cell, xs = [];
    for (let i = 0; i < loc.length; i++) { const a = loc[i], b = loc[(i + 1) % loc.length]; if ((a[1] > t) !== (b[1] > t)) xs.push(a[0] + ((t - a[1]) / (b[1] - a[1])) * (b[0] - a[0])); }
    xs.sort((p, q) => p - q);
    for (let k = 0; k + 1 < xs.length; k += 2) for (let i = Math.max(0, Math.ceil((xs[k] + fr.a) / cell - 0.5)); i < Math.min(ns, Math.floor((xs[k + 1] + fr.a) / cell + 0.5)); i++) grid[j * ns + i] = 1;
  }
  const out = [], hgt = new Int32Array(ns);
  for (let round = 0; round < 5; round++) {
    // The largest rectangle of filled cells (histogram method).
    let best = null;
    hgt.fill(0);
    for (let j = 0; j < nt; j++) {
      for (let i = 0; i < ns; i++) hgt[i] = grid[j * ns + i] ? hgt[i] + 1 : 0;
      const st = [];
      for (let i = 0; i <= ns; i++) {
        const h = i < ns ? hgt[i] : 0;
        let start = i;
        while (st.length && st[st.length - 1][1] >= h) {
          const [si, sh] = st.pop();
          const area = sh * (i - si);
          if (sh > 0 && (!best || area > best.area)) best = { area, i0: si, i1: i, j0: j - sh + 1, j1: j + 1 };
          start = si;
        }
        st.push([start, h]);
      }
    }
    if (!best) break;
    const ws = (best.i1 - best.i0) * cell, wt = (best.j1 - best.j0) * cell;
    if (Math.min(ws, wt) < 2.6 || ws * wt < 14) break;
    for (let j = best.j0; j < best.j1; j++) for (let i = best.i0; i < best.i1; i++) grid[j * ns + i] = 0;
    const sm = -fr.a + ((best.i0 + best.i1) / 2) * cell, tm = -fr.b + ((best.j0 + best.j1) / 2) * cell;
    const c = [fr.c[0] + ux * sm + vx * tm, fr.c[1] + uy * sm + vy * tm];
    out.push(ws >= wt ? { c, u: [ux, uy], a: ws / 2, b: wt / 2 } : { c, u: [vx, vy], a: wt / 2, b: ws / 2 });
  }
  return out;
}

function colored(g, col) {
  const n = g.getAttribute("position").count, c = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { c[i * 3] = col[0]; c[i * 3 + 1] = col[1]; c[i * 3 + 2] = col[2]; }
  g.setAttribute("color", new THREE.BufferAttribute(c, 3));
  return g.index ? g.toNonIndexed() : g;
}
function barrelGeo() {
  const g = new THREE.CylinderGeometry(0.32, 0.32, 0.92, 9, 3);
  const p = g.getAttribute("position"), n = p.count, c = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const y = p.getY(i), k = 1 + 0.12 * Math.cos((y / 0.46) * Math.PI * 0.5);
    p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k);
    const hoop = Math.abs(Math.abs(y) - 0.3) < 0.05 || Math.abs(y) > 0.44 ? 0.45 : 1;
    c[i * 3] = c[i * 3 + 1] = c[i * 3 + 2] = hoop;
  }
  g.translate(0, 0.46, 0); g.computeVertexNormals();
  g.setAttribute("color", new THREE.BufferAttribute(c, 3));
  return g.toNonIndexed();
}
function cartGeo() {
  const parts = [];
  const bed = new THREE.BoxGeometry(2.3, 0.18, 1.25); bed.translate(0, 0.72, 0); parts.push(colored(bed, [1, 1, 1]));
  for (const z of [-0.6, 0.6]) { const sb = new THREE.BoxGeometry(2.3, 0.4, 0.07); sb.translate(0, 0.98, z); parts.push(colored(sb, [0.9, 0.9, 0.9])); }
  for (const x of [-1.12, 1.12]) { const sb = new THREE.BoxGeometry(0.07, 0.4, 1.25); sb.translate(x, 0.98, 0); parts.push(colored(sb, [0.9, 0.9, 0.9])); }
  for (const z of [-0.72, 0.72]) { const w = new THREE.CylinderGeometry(0.55, 0.55, 0.09, 14); w.rotateX(Math.PI / 2); w.translate(0.15, 0.55, z); parts.push(colored(w, [0.5, 0.45, 0.4])); }
  for (const z of [-0.35, 0.35]) { const s = new THREE.BoxGeometry(1.9, 0.08, 0.08); s.rotateZ(0.28); s.translate(2.0, 0.42, z); parts.push(colored(s, [0.8, 0.8, 0.8])); }
  const load = new THREE.BoxGeometry(1.4, 0.4, 0.9); load.translate(-0.2, 1.0, 0); parts.push(colored(load, [1.3, 1.15, 0.8]));
  const g = mergeGeometries(parts); g.computeVertexNormals(); return g;
}
function woodpileGeo() {
  const parts = [];
  const rows = [[4, 0], [3, 1], [2, 2]];
  for (const [n, row] of rows) for (let i = 0; i < n; i++) {
    const l = new THREE.CylinderGeometry(0.13, 0.13, 1.6, 7); l.rotateX(Math.PI / 2);
    l.translate((i - (n - 1) / 2) * 0.27, 0.13 + row * 0.23, 0); parts.push(colored(l, [0.85 + (i % 2) * 0.15, 0.8, 0.72]));
  }
  return mergeGeometries(parts);
}
function rockGeo(seed) {
  const g = new THREE.IcosahedronGeometry(0.5, 0), p = g.getAttribute("position"), q = rng(seed);
  for (let i = 0; i < p.count; i++) { const k = 0.75 + q() * 0.4; p.setXYZ(i, p.getX(i) * k, p.getY(i) * k * 0.6, p.getZ(i) * k); }
  const m = mergeVertices(g, 1e-3); m.computeVertexNormals();
  return colored(m.toNonIndexed(), [1, 1, 1]);
}
function fenceGeo() {
  const parts = [];
  for (const x of [-1.2, 0, 1.2]) { const p = new THREE.BoxGeometry(0.1, 1.1, 0.1); p.translate(x, 0.55, 0); parts.push(colored(p, [0.8, 0.8, 0.8])); }
  for (const y of [0.45, 0.85]) { const rl = new THREE.BoxGeometry(2.5, 0.07, 0.05); rl.translate(0, y, 0); parts.push(colored(rl, [1, 1, 1])); }
  return mergeGeometries(parts);
}
function crateGeo() { return colored(new THREE.BoxGeometry(0.8, 0.7, 0.8).translate(0, 0.35, 0), [1, 1, 1]); }
function sackGeo() {
  const g = new THREE.SphereGeometry(0.32, 8, 6); g.scale(1, 0.75, 0.8); g.translate(0, 0.22, 0);
  return colored(g, [1.5, 1.35, 1.05]);
}

function tuftGeo(seed) {
  // A tuft of grass blades, darker at the root.
  const q = rng(seed), P0 = [], C0 = [];
  for (let i = 0; i < 9; i++) {
    const a = q() * 6.28, r0 = q() * 0.12, x = Math.cos(a) * r0, z = Math.sin(a) * r0, h = 0.25 + q() * 0.35, w = 0.025 + q() * 0.02;
    const lean = 0.1 + q() * 0.18, la = a + (q() - 0.5);
    const tx = x + Math.cos(la) * lean, tz = z + Math.sin(la) * lean, px = -Math.sin(a) * w, pz = Math.cos(a) * w;
    P0.push(x - px, 0, z - pz, x + px, 0, z + pz, tx, h, tz);
    const g = 0.75 + q() * 0.5;
    C0.push(0.35, 0.35, 0.3, 0.35, 0.35, 0.3, g, g, g * 0.9);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(P0, 3));
  g.setAttribute("color", new THREE.Float32BufferAttribute(C0, 3));
  g.computeVertexNormals();
  const n = g.attributes.normal; for (let i = 0; i < n.count; i++) n.setXYZ(i, n.getX(i) * 0.3, 1, n.getZ(i) * 0.3);
  return g;
}
function railGeo() {
  // One bay of split-rail fence, 2.5 m.
  const parts = [];
  const p = new THREE.BoxGeometry(0.11, 1.05, 0.11); p.translate(-1.25, 0.52, 0); parts.push(colored(p, [0.8, 0.8, 0.8]));
  for (const [y, t] of [[0.42, 0.02], [0.82, -0.03]]) { const rl = new THREE.BoxGeometry(2.55, 0.07, 0.05); rl.rotateZ(t); rl.translate(0, y, 0); parts.push(colored(rl, [1, 1, 1])); }
  return mergeGeometries(parts);
}
function wattleGeo() {
  // A woven hurdle, 2 m, for vegetable plots.
  const parts = [];
  for (let i = 0; i < 5; i++) { const s = new THREE.CylinderGeometry(0.03, 0.035, 0.9, 4); s.translate(-1 + i * 0.5, 0.45, 0); parts.push(colored(s.toNonIndexed(), [0.7, 0.7, 0.7])); }
  for (let j = 0; j < 6; j++) { const w = new THREE.BoxGeometry(2.0, 0.09, 0.07); w.translate(0, 0.12 + j * 0.13, (j % 2 ? 0.02 : -0.02)); parts.push(colored(w, [0.95 - (j % 2) * 0.12, 0.92, 0.85])); }
  return mergeGeometries(parts);
}
function haystackGeo() {
  const g = new THREE.SphereGeometry(1.3, 10, 7, 0, Math.PI * 2, 0, Math.PI * 0.62); g.scale(1, 1.25, 1);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const k = 1 + Math.sin(p.getX(i) * 7 + p.getY(i) * 5) * 0.04; p.setXYZ(i, p.getX(i) * k, p.getY(i), p.getZ(i) * k); }
  g.translate(0, -0.35, 0);
  g.computeVertexNormals();
  // Weathered hay: grey-gold, darker and damp toward the foot, bleached on top.
  const c = [];
  for (let i = 0; i < p.count; i++) { const y = p.getY(i), k = 0.55 + 0.45 * Math.min(1, Math.max(0, (y + 0.35) / 1.6)), j = 0.9 + 0.2 * Math.sin(p.getX(i) * 13 + p.getZ(i) * 11); c.push(0.95 * k * j, 0.8 * k * j, 0.52 * k * j); }
  g.setAttribute("color", new THREE.Float32BufferAttribute(c, 3));
  return g.index ? g.toNonIndexed() : g;
}
function troughGeo() {
  const parts = [];
  const b = new THREE.BoxGeometry(2, 0.5, 0.7); b.translate(0, 0.35, 0); parts.push(colored(b, [0.9, 0.9, 0.9]));
  const w = new THREE.BoxGeometry(1.85, 0.05, 0.55); w.translate(0, 0.58, 0); parts.push(colored(w, [0.18, 0.2, 0.2]));
  return mergeGeometries(parts);
}


// ---- the small things against walls and in yards (local +z points away from the wall) ----
function boxAt(w, h, d, x, y, z, col, rx = 0, rz = 0) { const g = new THREE.BoxGeometry(w, h, d); if (rx) g.rotateX(rx); if (rz) g.rotateZ(rz); g.translate(x, y, z); return colored(g, col); }
function ladderGeo() {
  const parts = [], lean = Math.atan2(0.9, 3.8);
  for (const x of [-0.22, 0.22]) parts.push(boxAt(0.06, 3.9, 0.06, x, 1.95, 0.5, [0.9, 0.85, 0.75], lean));
  for (let k = 0; k < 11; k++) { const h = 0.3 + k * 0.33; parts.push(boxAt(0.5, 0.04, 0.04, 0, h, 0.95 - (h / 3.9) * 0.9, [0.8, 0.75, 0.66])); }
  return mergeGeometries(parts);
}
function benchGeo() {
  return mergeGeometries([boxAt(1.6, 0.07, 0.34, 0, 0.45, 0.35, [1, 0.95, 0.85]), boxAt(0.08, 0.45, 0.3, -0.65, 0.22, 0.35, [0.8, 0.75, 0.68]), boxAt(0.08, 0.45, 0.3, 0.65, 0.22, 0.35, [0.8, 0.75, 0.68])]);
}
function ivyGeo(seed) {
  const q = rng(seed), parts = [];
  // Ivy: a dense dark mass of small leaves, thickest low down, thinning in runners up the wall.
  // Each leaf clump is one ragged triangle of its own shape and turn, overlapping the others
  // into an irregular mass, not a square card.
  const pos = [], col = [];
  for (let i = 0; i < 52; i++) {
    const h = Math.pow(q(), 1.3) * 4.4, x = (q() - 0.5) * (2.4 - h * 0.35), s = 0.16 + q() * 0.2, z = 0.05 + q() * 0.12, a0 = q() * 6.3;
    const k = 0.4 + q() * 0.45;
    for (let j = 0; j < 3; j++) { const a = a0 + j * 2.09 + (q() - 0.5) * 0.9, r = s * (0.6 + q() * 0.7); pos.push(x + Math.cos(a) * r, h + 0.15 + Math.sin(a) * r, z + (q() - 0.5) * 0.08); col.push(0.06 * k, 0.095 * k, 0.035 * k); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(new Array((pos.length / 3) * 2).fill(0.5), 2));
  g.computeVertexNormals();
  return g;
}
function reedGeo(seed) {
  // Reeds and rushes at the water's edge: tall blades, a few brown bulrush heads.
  const q = rng(seed), P0 = [], C0 = [];
  for (let i = 0; i < 16; i++) {
    const a = q() * 6.28, r0 = q() * 0.35, x = Math.cos(a) * r0, z = Math.sin(a) * r0, h = 0.9 + q() * 0.9, w = 0.02 + q() * 0.015;
    const la = a + (q() - 0.5), lean = 0.08 + q() * 0.25, tx = x + Math.cos(la) * lean, tz = z + Math.sin(la) * lean, px = -Math.sin(a) * w, pz = Math.cos(a) * w;
    P0.push(x - px, 0, z - pz, x + px, 0, z + pz, tx, h, tz);
    const g = 0.7 + q() * 0.4, tip = q() < 0.3;
    C0.push(0.3, 0.32, 0.22, 0.3, 0.32, 0.22, tip ? 0.9 * g : 0.55 * g, tip ? 0.75 * g : 0.62 * g, tip ? 0.45 * g : 0.32 * g);
    if (i % 5 === 0) { const y0 = h * 0.82, y1 = h * 0.97, d = 0.035; for (const [ox, oz] of [[d, 0], [0, d]]) { P0.push(tx * 0.85 - ox, y0, tz * 0.85 - oz, tx * 0.85 + ox, y0, tz * 0.85 + oz, tx * 0.9, y1, tz * 0.9); C0.push(0.22, 0.14, 0.08, 0.22, 0.14, 0.08, 0.26, 0.17, 0.1); } }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(P0, 3));
  g.setAttribute("color", new THREE.Float32BufferAttribute(C0, 3));
  g.computeVertexNormals();
  const n = g.attributes.normal; for (let i = 0; i < n.count; i++) n.setXYZ(i, n.getX(i) * 0.3, 1, n.getZ(i) * 0.3);
  return g;
}
function buttsGeo() {
  // Archery butts: a turf bank faced with a straw boss and a white mark, a peg to shoot from.
  const bank = new THREE.BoxGeometry(2.4, 1.6, 1.2); bank.translate(0, 0.8, 0); { const p = bank.attributes.position; for (let i = 0; i < p.count; i++) if (p.getY(i) > 1 && p.getZ(i) > 0) p.setZ(i, p.getZ(i) - 0.7); }
  bank.computeVertexNormals();
  const boss = new THREE.CylinderGeometry(0.55, 0.55, 0.3, 12); boss.rotateX(Math.PI / 2 - 0.35); boss.translate(0, 0.95, 0.42);
  const mark = new THREE.CircleGeometry(0.2, 10); mark.rotateX(-0.35); mark.translate(0, 0.98, 0.6);
  const eye = new THREE.CircleGeometry(0.07, 8); eye.rotateX(-0.35); eye.translate(0, 0.98, 0.61);
  return mergeGeometries([colored(bank.toNonIndexed(), [0.32, 0.36, 0.18]), colored(boss.toNonIndexed(), [0.9, 0.75, 0.45]), colored(mark.toNonIndexed(), [1.3, 1.3, 1.25]), colored(eye.toNonIndexed(), [0.08, 0.06, 0.05])]);
}
function coopGeo() {
  const parts = [boxAt(1.3, 0.8, 1.0, 0, 0.75, 0, [1, 0.92, 0.8]), boxAt(1.5, 0.06, 1.25, 0, 1.25, 0, [0.7, 0.6, 0.5], 0.25), boxAt(0.3, 0.04, 1.0, 0.55, 0.2, 0.75, [0.85, 0.8, 0.7], -0.45)];
  for (const [x, z] of [[-0.55, -0.4], [0.55, -0.4], [-0.55, 0.4], [0.55, 0.4]]) parts.push(boxAt(0.07, 0.4, 0.07, x, 0.18, z, [0.7, 0.65, 0.58]));
  return mergeGeometries(parts);
}
/// A vegetable bed: earthed-up ridges with a furrow between, and in them rows of single plants:
/// cabbages (a heart in a few spread leaves), leeks and onions (upright blades), beans climbing
/// a row of sticks. (Cheaper than the old row of balls, and it reads as plants close up.)
function vegGeo() {
  const P0 = [], C0 = [], q = rng(41);
  const tri = (a, b, c, col) => { P0.push(...a, ...b, ...c); C0.push(...col, ...col, ...col); };
  const soil = [0.3, 0.21, 0.14], soilD = [0.2, 0.14, 0.09];
  for (let r = 0; r < 5; r++) {
    const z = -1.1 + r * 0.55, kind = [0, 1, 0, 2, 1][r];
    // The ridge: two sloping faces and its ends.
    const L = 1.7, w = 0.24, h = 0.13;
    tri([-L, 0, z - w], [L, 0, z - w], [L, h, z], soilD); tri([-L, 0, z - w], [L, h, z], [-L, h, z], soilD);
    tri([-L, h, z], [L, h, z], [L, 0, z + w], soil); tri([-L, h, z], [L, 0, z + w], [-L, 0, z + w], soil);
    for (let k = 0; k < 8; k++) {
      const x = -1.5 + k * 0.43 + (q() - 0.5) * 0.08, s = 0.8 + q() * 0.4;
      if (kind === 0) {
        // Cabbage: a dark heart and four leaves turned out.
        const cH = [0.13, 0.2, 0.12], cL = [0.17, 0.26, 0.13], y0 = h, a0 = q() * 6.28;
        for (let i = 0; i < 4; i++) { const a = a0 + (i / 4) * 6.28, b = a + 1.2, rr = 0.2 * s; tri([x, y0 + 0.02, z], [x + Math.cos(a) * rr, y0 + 0.06, z + Math.sin(a) * rr], [x + Math.cos(b) * rr, y0 + 0.08, z + Math.sin(b) * rr], cL); }
        for (let i = 0; i < 3; i++) { const a = a0 + (i / 3) * 6.28, b = a + 2.1, rr = 0.09 * s; tri([x, y0 + 0.17 * s, z], [x + Math.cos(a) * rr, y0 + 0.05, z + Math.sin(a) * rr], [x + Math.cos(b) * rr, y0 + 0.05, z + Math.sin(b) * rr], cH); }
      } else if (kind === 1) {
        // Leeks and onions: three blades fanning up.
        const cB = [0.2, 0.3, 0.13];
        for (let i = 0; i < 3; i++) { const a = q() * 6.28, tx = x + Math.cos(a) * 0.08, tz = z + Math.sin(a) * 0.08, ww = 0.022; tri([x - ww, h, z], [x + ww, h, z], [tx, h + 0.32 * s, tz], cB); }
      } else {
        // Beans: a stick and leaves climbing it.
        const cS = [0.3, 0.24, 0.17], cB = [0.16, 0.25, 0.11];
        tri([x - 0.015, h, z], [x + 0.015, h, z], [x, h + 1.3, z], cS); tri([x, h, z - 0.015], [x, h, z + 0.015], [x, h + 1.3, z], cS);
        for (let i = 0; i < 4; i++) { const y = h + 0.25 + i * 0.25, a = q() * 6.28; tri([x, y, z], [x + Math.cos(a) * 0.16, y + 0.1, z + Math.sin(a) * 0.16], [x + Math.cos(a + 1) * 0.14, y - 0.06, z + Math.sin(a + 1) * 0.14], cB); }
      }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(P0, 3));
  g.setAttribute("color", new THREE.Float32BufferAttribute(C0, 3));
  g.computeVertexNormals();
  // Soft upward normals: small leaves lit as a mass rather than facet by facet.
  const n = g.attributes.normal; for (let i = 0; i < n.count; i++) { const y = Math.abs(n.getY(i)); n.setXYZ(i, n.getX(i) * 0.5, y + 0.6, n.getZ(i) * 0.5); }
  return g;
}
function washGeo() {
  const parts = [boxAt(0.08, 2.2, 0.08, -2.4, 1.1, 0, [0.7, 0.62, 0.52]), boxAt(0.08, 2.2, 0.08, 2.4, 1.1, 0, [0.7, 0.62, 0.52]), boxAt(4.8, 0.015, 0.015, 0, 2.05, 0, [0.5, 0.48, 0.45])];
  // Undyed linen greys and a few faded dyes (not white: from above, a bright sheet reads as a stray quad).
  const cloth = [[0.44, 0.41, 0.36], [0.4, 0.36, 0.3], [0.36, 0.15, 0.1], [0.38, 0.37, 0.36], [0.17, 0.2, 0.3]];
  for (let k = 0; k < 5; k++) { const w = 0.5 + (k % 3) * 0.2, h = 0.6 + (k % 2) * 0.35; const g = new THREE.PlaneGeometry(w, h); g.translate(-1.8 + k * 0.9, 2.04 - h / 2, 0); parts.push(colored(g, cloth[k])); }
  return mergeGeometries(parts);
}
/// A cooking fire in a yard: a ring of stones, burnt logs, a tripod with a pot.
function fireGeo() {
  const parts = [];
  for (let k = 0; k < 9; k++) { const a = (k / 9) * Math.PI * 2, g = new THREE.DodecahedronGeometry(0.17, 0); g.scale(1.2, 0.7, 1); g.translate(Math.cos(a) * 0.62, 0.08, Math.sin(a) * 0.62); parts.push(colored(g, [0.26 + (k % 3) * 0.04, 0.24, 0.22])); }
  for (let k = 0; k < 3; k++) { const g = new THREE.CylinderGeometry(0.06, 0.07, 0.9, 5); g.rotateZ(Math.PI / 2 - 0.25); g.rotateY((k / 3) * Math.PI * 2); g.translate(0, 0.16, 0); parts.push(colored(g, [0.12, 0.09, 0.07])); }
  parts.push(colored(new THREE.CylinderGeometry(0.4, 0.45, 0.05, 8).translate(0, 0.03, 0), [0.08, 0.06, 0.05]));
  for (let k = 0; k < 3; k++) { const a = (k / 3) * Math.PI * 2 + 0.5, g = new THREE.CylinderGeometry(0.025, 0.03, 1.5, 4); g.rotateX(0.32); g.translate(0, 0.72, 0.24); g.rotateY(a); parts.push(colored(g, [0.42, 0.34, 0.26])); }
  parts.push(colored(new THREE.CylinderGeometry(0.2, 0.15, 0.24, 8).translate(0, 0.6, 0), [0.16, 0.15, 0.15]));
  return mergeGeometries(parts.map((g) => (g.index ? g.toNonIndexed() : g)).map((g) => { g.deleteAttribute("uv"); return g; }));
}
/// An iron brazier on three legs, a bed of coals in its bowl.
function brazierGeo() {
  const parts = [];
  for (let k = 0; k < 3; k++) { const a = (k / 3) * Math.PI * 2, g = new THREE.CylinderGeometry(0.025, 0.03, 0.95, 4); g.rotateZ(0.18); g.translate(0.18, 0.47, 0); g.rotateY(a); parts.push(colored(g, [0.14, 0.13, 0.13])); }
  const bowl = new THREE.CylinderGeometry(0.36, 0.2, 0.26, 10, 1, true); bowl.translate(0, 1.0, 0); parts.push(colored(bowl, [0.16, 0.14, 0.13]));
  parts.push(colored(new THREE.CylinderGeometry(0.33, 0.33, 0.04, 10).translate(0, 1.08, 0), [0.35, 0.12, 0.05]));
  return mergeGeometries(parts.map((g) => (g.index ? g.toNonIndexed() : g)).map((g) => { g.deleteAttribute("uv"); return g; }));
}
/// A market stall: four posts, a cloth awning, a trestle of goods.
function stallGeo() {
  const parts = [];
  for (const [x, z] of [[-1.2, -0.8], [1.2, -0.8], [-1.2, 0.8], [1.2, 0.8]]) parts.push(boxAt(0.08, z < 0 ? 2.5 : 2.1, 0.08, x, (z < 0 ? 2.5 : 2.1) / 2, z, [0.5, 0.42, 0.34]));
  const cloth = [[0.5, 0.46, 0.38], [0.5, 0.2, 0.13]];
  for (let k = 0; k < 6; k++) { const g = new THREE.PlaneGeometry(0.44, 1.9); g.rotateX(-Math.PI / 2 + 0.21); g.translate(-1.1 + k * 0.44, 2.33, 0); parts.push(colored(g, cloth[k % 2])); }
  parts.push(boxAt(2.4, 0.06, 1.0, 0, 0.85, 0.25, [0.75, 0.62, 0.48]));
  for (const x of [-1.0, 1.0]) parts.push(boxAt(0.06, 0.85, 0.9, x, 0.42, 0.25, [0.45, 0.38, 0.3]));
  const goods = [[0.9, 0.55, 0.25], [0.55, 0.62, 0.3], [0.95, 0.85, 0.6], [0.7, 0.32, 0.22], [0.6, 0.5, 0.35]];
  for (let k = 0; k < 7; k++) { const g = new THREE.CylinderGeometry(0.15, 0.12, 0.14 + (k % 3) * 0.05, 6); g.translate(-0.95 + k * 0.32, 0.95, 0.15 + (k % 2) * 0.25); parts.push(colored(g, goods[k % 5])); }
  parts.push(boxAt(0.5, 0.35, 0.4, -0.6, 0.17, 0.9, [0.85, 0.75, 0.58]), boxAt(0.4, 0.3, 0.4, 0.7, 0.15, 0.95, [0.8, 0.72, 0.55]));
  return mergeGeometries(parts.map((g) => (g.index ? g.toNonIndexed() : g)).map((g) => { if (g.getAttribute("uv")) g.deleteAttribute("uv"); return g; }));
}
function signGeo() {
  return mergeGeometries([boxAt(0.06, 0.06, 1.0, 0, 3.3, 0.5, [0.35, 0.3, 0.26]), boxAt(0.04, 0.5, 0.04, 0, 3.05, 0.95, [0.35, 0.3, 0.26]), boxAt(0.05, 0.55, 0.75, 0, 2.6, 0.75, [1.1, 0.9, 0.6])]);
}
function hitchGeo() {
  return mergeGeometries([boxAt(0.12, 1.1, 0.12, -0.9, 0.55, 0, [0.8, 0.72, 0.62]), boxAt(0.12, 1.1, 0.12, 0.9, 0.55, 0, [0.8, 0.72, 0.62]), boxAt(2.0, 0.09, 0.09, 0, 1.0, 0, [0.9, 0.82, 0.7])]);
}
function walkGeo() {
  const parts = [];
  for (let k = 0; k < 3; k++) parts.push(boxAt(3.2, 0.06, 0.28, (k - 1) * 0.05, 0.05, (k - 1) * 0.31, [0.95 - k * 0.07, 0.85, 0.72]));
  parts.push(boxAt(0.2, 0.08, 1.0, -1.3, 0.02, 0, [0.6, 0.55, 0.48]), boxAt(0.2, 0.08, 1.0, 1.3, 0.02, 0, [0.6, 0.55, 0.48]));
  return mergeGeometries(parts);
}

/// The props: barrels, crates, carts, woodpiles, fences, sacks, stones, tufts of grass. Each one
/// that can be picked up is an object (type "prop"), drawn as an instance.
export const PROP_KINDS = ["barrel", "crate", "cart", "woodpile", "fence", "sack", "rock", "haystack", "trough", "wattle", "ladder", "bench", "coop", "veg", "washing", "hitch", "walkway", "reed", "butts", "fire", "brazier", "stall"];
function buildClutter(scene, { occ, houses, r, art, noiseTex, church, phone, plots = [], hAt, U, inside, rings, markets = [], gates = [] }) {
  const woodTex = art.wood ? tex(art.wood) : null;
  // (The wood picture is dark, ~0.08 linear; with the palettes on top props read near black.)
  const wood = weathered(new THREE.MeshStandardMaterial({ map: woodTex, vertexColors: true, roughness: 0.9, color: new THREE.Color(2.3, 2.15, 2.0) }), noiseTex, { key: "prop", U });
  const rock = weathered(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95 }), noiseTex, { key: "rock", U });
  const grassMat = patch(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, side: THREE.DoubleSide, color: 0x8a9a50 }), U, {
    vhead: "uniform float uTime, uWind;",
    vertex: "{ vec3 ip = vec3(instanceMatrix[3]); transformed.xz += vec2(sin(uTime * 1.7 + ip.x * 0.3), cos(uTime * 1.3 + ip.z * 0.3)) * 0.05 * uWind * position.y; }",
  }, "tuft");
  const kinds = {
    barrel: { geo: barrelGeo(), mat: wood, list: [], pal: [0xa07850, 0x8a6a48, 0xb08a60], blot: 0.7 },
    crate: { geo: crateGeo(), mat: wood, list: [], pal: [0xc8a478, 0xa88a64, 0xd8b88a], blot: 0.7 },
    cart: { geo: cartGeo(), mat: wood, list: [], pal: [0x9a7a58, 0x86684a], blot: 1.8 },
    woodpile: { geo: woodpileGeo(), mat: wood, list: [], pal: [0xb89068, 0xa07a54], blot: 1.1 },
    fence: { geo: railGeo(), mat: wood, list: [], pal: [0x8a7a64, 0x9a8468, 0x7a6a56], blot: 0.8 },
    wattle: { geo: wattleGeo(), mat: wood, list: [], pal: [0x9a8460, 0x8a7656], blot: 0.6 },
    sack: { geo: sackGeo(), mat: rock, list: [], pal: [0xb8a888, 0xa89878, 0xc8b898], blot: 0.5 },
    rock: { geo: rockGeo(3), mat: rock, list: [], pal: [0x8a8478, 0x9c9488, 0x6c665e, 0xb0a898], blot: 0.6 },
    haystack: { geo: haystackGeo(), mat: rock, list: [], pal: [0xa08a60, 0x8e7c58, 0x7c6c4c], blot: 1.6 },
    trough: { geo: troughGeo(), mat: wood, list: [], pal: [0x8a7a64, 0x7a6a56], blot: 1.0 },
    pebble: { geo: rockGeo(7), mat: rock, list: [], pal: [0x5a5448, 0x4e483e, 0x625a4c, 0x45403a], small: true },
    ladder: { geo: ladderGeo(), mat: wood, list: [], pal: [0x9a7a58, 0x8a6a48], blot: 0.5 },
    bench: { geo: benchGeo(), mat: wood, list: [], pal: [0x9a7a58, 0x8a6a48, 0xa08060], blot: 0.6 },
    coop: { geo: coopGeo(), mat: wood, list: [], pal: [0xa08868, 0x8a7458], blot: 0.9 },
    veg: { geo: vegGeo(), mat: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9, side: THREE.DoubleSide }), list: [], pal: [0xffffff, 0xe8f0e0, 0xf0e8d8], blot: 0 },
    washing: { geo: washGeo(), mat: rock, list: [], pal: [0xffffff, 0xf4efe6], blot: 0.3 },
    hitch: { geo: hitchGeo(), mat: wood, list: [], pal: [0x8a7a64, 0x7a6a56], blot: 0.5 },
    walkway: { geo: walkGeo(), mat: wood, list: [], pal: [0xa89a88, 0x9a8c7a, 0xb0a490], blot: 0 },
    ivy: { geo: ivyGeo(3), mat: rock, list: [], pal: [0xffffff, 0xe8f0e0, 0xd8e0c8], small: true, noShadow: true },
    sign: { geo: signGeo(), mat: wood, list: [], pal: [0xb08040, 0x8a5a3a, 0x6a7a8a, 0x9a3a2a], small: true },
    tuft: { geo: tuftGeo(5), mat: grassMat, list: [], pal: [0x7a8448, 0x6a7a40, 0x8a8a50, 0x5a6a38, 0x807a48], small: true, noShadow: true },
    reed: { geo: reedGeo(9), mat: grassMat, list: [], pal: [0x9a9a70, 0x8a8a60, 0xa8a078], small: true, noShadow: true },
    butts: { geo: buttsGeo(), mat: rock, list: [], pal: [0xffffff, 0xf0ece0], blot: 1.4 },
    fire: { geo: fireGeo(), mat: rock, list: [], pal: [0xffffff, 0xe8e0d8], blot: 0.9 },
    brazier: { geo: brazierGeo(), mat: rock, list: [], pal: [0xffffff], blot: 0.4 },
    stall: { geo: stallGeo(), mat: rock, list: [], pal: [0xffffff, 0xe8f0ff, 0xfff0d8, 0xe0ffe0], blot: 1.8 },
  };
  // Washing moves in the wind: everything hung below the line swings out across it.
  kinds.washing.mat = patch(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, side: THREE.DoubleSide }), U, {
    vhead: "uniform float uTime, uWind;",
    vertex: "{ vec3 ip = vec3(instanceMatrix[3]); float hang = abs(position.x) < 2.2 ? max(0.0, 2.04 - position.y) : 0.0; float w = sin(uTime * 2.3 + ip.x * 0.7 + position.x * 1.7) * 0.6 + sin(uTime * 4.1 + position.x * 3.1) * 0.25 + 0.5; transformed.z += hang * w * 0.32 * min(uWind, 2.5); transformed.y += hang * abs(w) * 0.06 * min(uWind, 2.5); }",
  }, "wash");
  const free = (x, y, rad = 0.6) => inside(x, y, 6) && !occ.at(x, y) && !occ.at(x + rad, y) && !occ.at(x - rad, y) && !occ.at(x, y + rad) && !occ.at(x, y - rad);
  const nearHouse = new Grid(scene.half);
  for (const rg of rings) nearHouse.stroke(rg, 9, true);
  const put = (kind, x, y, ang, s = 1, lift = 0) => { kinds[kind].list.push([x, y, ang, s, lift]); };
  const share = phone ? 0.65 : 1;
  // Along the lanes: groups of things set out by the houses, carts by the verge.
  for (const l of scene.lines) {
    if (l.k === "trail" && r() < 0.5) continue;
    let carry = r() * 8;
    for (let i = 0; i < l.p.length - 1; i++) {
      const [ax, ay] = l.p[i], [bx, by] = l.p[i + 1], len = Math.hypot(bx - ax, by - ay);
      const dx = (bx - ax) / len, dy = (by - ay) / len, ang = Math.atan2(dy, dx);
      for (let d = carry; d < len; d += 5 + r() * 9) {
        if (r() > share) continue;
        const side = r() < 0.5 ? 1 : -1, off = l.w / 2 + 1.2 + r() * 2.2;
        const x = ax + dx * d - dy * side * off, y = ay + dy * d + dx * side * off;
        if (!free(x, y, 0.9)) continue;
        const near = nearHouse.at(x, y), roll = r();
        if (!near) { if (roll < 0.25) put("rock", x, y, r() * 6.3, 0.5 + r() * 0.7); else if (roll < 0.36) put("fence", x, y, ang + (r() - 0.5) * 0.2); else if (roll < 0.42) put("haystack", x, y, r() * 6.3, 0.8 + r() * 0.4); continue; }
        if (roll < 0.06 && l.k !== "trail") put("cart", x, y, ang + (r() < 0.5 ? 0 : Math.PI) + (r() - 0.5) * 0.4);
        else if (roll < 0.3) { const n = 1 + Math.floor(r() * 4); for (let k = 0; k < n; k++) put("barrel", x + (r() - 0.5) * 1.6, y + (r() - 0.5) * 1.6, r() * 6.3, 0.9 + r() * 0.25); }
        else if (roll < 0.5) { const n = 1 + Math.floor(r() * 3); for (let k = 0; k < n; k++) { const cx = x + (r() - 0.5) * 1.8, cy = y + (r() - 0.5) * 1.8, a = ang + (r() - 0.5) * 0.6; put("crate", cx, cy, a, 0.85 + r() * 0.35); if (r() < 0.35) put("crate", cx, cy, a + (r() - 0.5) * 0.5, 0.75, 0.7); } }
        else if (roll < 0.62) put("woodpile", x, y, ang + (r() - 0.5) * 0.3, 0.9 + r() * 0.3);
        else if (roll < 0.72) { const n = 2 + Math.floor(r() * 4); for (let k = 0; k < n; k++) put("sack", x + (r() - 0.5) * 1.4, y + (r() - 0.5) * 1.4, r() * 6.3, 0.9 + r() * 0.3); }
        else if (roll < 0.78) put("trough", x, y, ang + (r() - 0.5) * 0.2);
        else if (roll < 0.92) put("fence", x, y, ang + (r() - 0.5) * 0.15);
        else put("rock", x, y, r() * 6.3, 0.6 + r() * 0.6);
      }
      carry = 0;
    }
  }
  // Every vegetable plot hurdled round, with a gap for the gate.
  for (const { c: [x, y], u: [ux, uy], a, b } of plots) {
    const ang = Math.atan2(uy, ux), gate = Math.floor(r() * 4);
    [[a, b, 0], [b, a, Math.PI / 2], [a, b, Math.PI], [b, a, -Math.PI / 2]].forEach(([len, off, rot], side) => {
      const ca = Math.cos(ang + rot), sa = Math.sin(ang + rot), nx = -sa, ny = ca;
      for (let s = -len + 1; s <= len - 1 + 1e-3; s += 2) {
        if (side === gate && Math.abs(s) < 1.1) continue;
        put("wattle", x + ca * s - nx * off, y + sa * s - ny * off, ang + rot + (r() - 0.5) * 0.05);
      }
    });
  }
  // Modern features read by rule as their old counterparts. Pools and ponds become fishponds:
  // reeds and rushes all round the shore. Sports pitches become the common's archery range:
  // butts at one end, facing down the long side.
  {
    const q = rng(91);
    for (const poly of [...(scene.pools || []), ...(scene.water || [])]) {
      const ring = poly[0];
      for (let i = 0; i < ring.length - 1; i++) {
        const [ax, ay] = ring[i], [bx, by] = ring[i + 1], L = Math.hypot(bx - ax, by - ay);
        for (let d = q() * 1.5; d < L; d += 0.9 + q() * 1.6) {
          if (q() < 0.25) continue;
          const t = d / L, o = (q() - 0.3) * 1.2, nx = -(by - ay) / L, ny = (bx - ax) / L;
          const x = ax + (bx - ax) * t + nx * o, y = ay + (by - ay) * t + ny * o;
          if (inside(x, y, 6) && !houses.at(x, y)) put("reed", x, y, q() * 6.3, 0.8 + q() * 0.6);
        }
      }
    }
    for (const l of scene.lawns) {
      if (l.k !== "pitch") continue;
      const pts = l.p[0].slice(0, -1), A = Math.abs(ringArea(l.p[0]));
      const fr = A > 300 ? rect(pts, A) : null;
      if (!fr || !inside(fr.c[0], fr.c[1], 10)) continue;
      const [ux, uy] = fr.u, n = clamp(Math.floor(fr.b / 6), 1, 4);
      for (let i = 0; i < n; i++) {
        const t = (i - (n - 1) / 2) * 6, x = fr.c[0] + ux * (fr.a - 3) - uy * t, y = fr.c[1] + uy * (fr.a - 3) + ux * t;
        if (!houses.at(x, y)) put("butts", x, y, Math.atan2(-uy, -ux) + Math.PI / 2, 1);
      }
    }
  }
  // Against the walls of every house: a ladder here, a bench by a door, ivy climbing an old
  // wall, a signboard over the busier streets. Each one faces out from its wall.
  {
    const q = rng(77), busy = new Grid(scene.half);
    for (const l of scene.lines) if (l.k === "main" || l.k === "road") busy.stroke(l.p, l.w / 2 + 6);
    for (const rg of rings) {
      const n = rg.length - 1;
      if (n < 3) continue;
      let A = 0; for (let i = 0; i < n; i++) A += rg[i][0] * rg[i + 1][1] - rg[i + 1][0] * rg[i][1];
      if (Math.abs(A / 2) > 700 || Math.abs(A / 2) < 25) continue;
      const sign = A > 0 ? 1 : -1, ivyHouse = q() < 0.3;
      for (let i = 0; i < n; i++) {
        const [ax, ay] = rg[i], [bx, by] = rg[i + 1], L = Math.hypot(bx - ax, by - ay);
        if (L < 3) continue;
        const ux = (bx - ax) / L, uy = (by - ay) / L, nx = uy * sign, ny = -ux * sign, ang = Math.atan2(ny, nx) + Math.PI / 2;
        for (let d = 0.9 + q() * 1.5; d < L - 0.8; d += 2.2 + q() * 2.5) {
          const x = ax + ux * d + nx * 0.05, y = ay + uy * d + ny * 0.05, ox = x + nx * 0.8, oy = y + ny * 0.8;
          if (houses.at(ox, oy) || !inside(ox, oy, 4)) continue;
          const roll = q();
          if (ivyHouse && roll < 0.4) put("ivy", x, y, ang, 0.8 + q() * 0.6);
          else if (roll < 0.07) put("ladder", x, y, ang, 1);
          else if (roll < 0.17) put("bench", x, y, ang, 1);
          else if (roll < 0.27) put("barrel", x + nx * 0.4, y + ny * 0.4, q() * 6.3, 0.95);
          else if (roll < 0.36 && busy.at(ox, oy)) put("sign", x, y, ang, 1);
        }
      }
    }
    // In the yards: hen houses, rows of vegetables, washing on a line; posts to tie a horse and
    // planks laid over the mud by the busier lanes.
    for (let i = 0; i < (phone ? 900 : 2200); i++) {
      const x = (q() - 0.5) * 2 * scene.half, y = (q() - 0.5) * 2 * scene.half;
      if (!nearHouse.at(x, y) || !free(x, y, 2.2)) continue;
      const roll = q(), a = q() * 6.3;
      if (roll < 0.035 && free(x, y, 3)) put("fire", x, y, a, 0.9 + q() * 0.2);
      else if (roll < 0.25) put("coop", x, y, a, 0.9 + q() * 0.2);
      else if (roll < 0.6) put("veg", x, y, a, 0.8 + q() * 0.4);
      else if (roll < 0.85) put("washing", x, y, a, 0.9 + q() * 0.2);
      else put("hitch", x, y, a, 1);
    }
    for (const l of scene.lines) {
      if (l.k === "trail") continue;
      for (let i = 1; i < l.p.length; i++) {
        const [ax, ay] = l.p[i - 1], [bx, by] = l.p[i], len = Math.hypot(bx - ax, by - ay), dx = (bx - ax) / len, dy = (by - ay) / len;
        for (let d = q() * 20; d < len; d += 18 + q() * 30) {
          const side = q() < 0.5 ? 1 : -1, off = l.w / 2 - 0.6, x = ax + dx * d - dy * side * off, y = ay + dy * d + dx * side * off;
          if (nearHouse.at(x, y) && !houses.at(x, y)) put("walkway", x, y, Math.atan2(dy, dx) + (q() - 0.5) * 0.15, 1);
        }
      }
    }
  }
  // Stones in the mud of every lane; grass hanging on along both verges, in clumps.
  for (const l of scene.lines) {
    for (let i = 0; i < l.p.length - 1; i++) {
      const [ax, ay] = l.p[i], [bx, by] = l.p[i + 1], len = Math.hypot(bx - ax, by - ay);
      const dx = (bx - ax) / len, dy = (by - ay) / len;
      for (let d = r() * 2; d < len; d += (phone ? 2.6 : 1.5) + r() * 2) {
        const off = (r() - 0.5) * (l.w + 4);
        const x = ax + dx * d - dy * off, y = ay + dy * d + dx * off;
        if (houses.at(x, y) || !inside(x, y, 6) || (church && insideRing(church.yard, x, y))) continue;
        put("pebble", x, y, r() * 6.3, 0.22 + r() * 0.4);
      }
      for (let d = r() * 3; d < len; d += (phone ? 2.2 : 1.1) + r() * 1.5) {
        const side = r() < 0.5 ? 1 : -1, off = l.w / 2 + 0.2 + r() * 1.8;
        const x = ax + dx * d - dy * side * off, y = ay + dy * d + dx * side * off;
        if (occ.at(x, y) || !inside(x, y, 6)) continue;
        const n = 1 + Math.floor(r() * 3);
        for (let k = 0; k < n; k++) put("tuft", x + (r() - 0.5) * 0.8, y + (r() - 0.5) * 0.8, r() * 6.3, 0.7 + r() * 0.8);
      }
    }
  }
  // And in the yards: stones, odd crates and barrels left about, tufts at the foot of walls.
  {
    const q = rng(91), n = phone ? 3500 : 9000;
    for (let i = 0; i < n; i++) {
      const x = (q() - 0.5) * 2 * scene.half, y = (q() - 0.5) * 2 * scene.half;
      if (!nearHouse.at(x, y) || occ.at(x, y) || !inside(x, y, 6)) continue;
      const roll = q();
      if (roll < 0.4) put("pebble", x, y, q() * 6.3, 0.25 + q() * 0.45);
      else if (roll < 0.75) put("tuft", x, y, q() * 6.3, 0.7 + q() * 0.9);
      else if (roll < 0.84) put("rock", x, y, q() * 6.3, 0.4 + q() * 0.5);
      else if (roll < 0.9) put("barrel", x, y, q() * 6.3, 0.9 + q() * 0.2);
      else if (roll < 0.95) put("crate", x, y, q() * 6.3, 0.8 + q() * 0.3);
      else if (roll < 0.98) put("sack", x, y, q() * 6.3, 1);
      else put("haystack", x, y, q() * 6.3, 0.7 + q() * 0.3);
    }
  }
  const group = new THREE.Group(), dummy = new THREE.Object3D(), tint = new THREE.Color(), items = [], pick = [];
  let count = 0;
  // Stalls round each market, facing it, with a brazier or two; braziers at the gates.
  for (const m of markets) {
    const [mx, my] = [m.x, m.y], R = (m.r || 8) + 2.5;
    let n = 0;
    for (let i = 0; i < 40 && n < (phone ? 4 : 7); i++) {
      const a = (i * 2.399) % (Math.PI * 2), d = R + (i % 3) * 2.2, x = mx + Math.cos(a) * d, y = my + Math.sin(a) * d;
      if (!free(x, y, 1.9)) continue;
      put("stall", x, y, Math.atan2(my - y, mx - x) + Math.PI / 2, 1); occ.fill([[[x - 1.6, y - 1.6], [x + 1.6, y - 1.6], [x + 1.6, y + 1.6], [x - 1.6, y + 1.6]]]); n++;
      if (n % 3 === 1) { const bx = x + Math.cos(a + 0.5) * 2.4, by = y + Math.sin(a + 0.5) * 2.4; if (free(bx, by, 0.6)) put("brazier", bx, by, 0, 1); }
    }
  }
  for (const g of gates) for (const s of [-1, 1]) { const x = g.x + s * (g.w / 2 + 2.2), y = g.y + 3; if (free(x, y, 0.5)) put("brazier", x, y, 0, 1); }
  const meshes = {};
  for (const [name, k] of Object.entries(kinds)) {
    const spare = k.small ? 0 : 48;
    if (!k.list.length && !spare) continue;
    const m = new THREE.InstancedMesh(k.geo, k.mat, k.list.length + spare);
    m.userData.items = [];
    k.list.forEach(([x, y, a, s, lift], i) => {
      const z = hAt(x, y);
      dummy.position.set(x, z + lift - 0.03, -y); dummy.rotation.set(name === "rock" || name === "pebble" ? r() * 0.5 : 0, a, 0); dummy.scale.setScalar(s); dummy.updateMatrix();
      m.setMatrixAt(i, dummy.matrix);
      m.setColorAt(i, tint.setHex(k.pal[Math.floor(r() * k.pal.length)]).multiplyScalar(0.85 + r() * 0.3));
      if (!k.small) {
        const o = { id: `p${name}${i}`, type: "prop", kind: name, x, y, z, r: (k.blot || 0.6) * s * 1.3, blot: lift ? 0 : k.blot * s, inst: [m, i] };
        items.push(o); m.userData.items[i] = o;
      }
    });
    m.count = k.list.length;
    if (!m.instanceColor) m.setColorAt(0, tint.set(1, 1, 1));
    m.castShadow = !k.noShadow && name !== "pebble"; m.receiveShadow = true;
    m.computeBoundingSphere();
    group.add(m); meshes[name] = m;
    if (!k.small) pick.push(m);
    count += k.list.length;
  }
  let addN = 0;
  return {
    group, count, items, pickables: pick, mats: { rock, grass: grassMat },
    add(kind, x, y, src) {
      const name = src ? src.kind : kind, m = meshes[name];
      if (!m || m.count >= m.instanceMatrix.count) return null;
      const i = m.count++, z = hAt(x, y);
      if (src) { const M = new THREE.Matrix4(); src.inst[0].getMatrixAt(src.inst[1], M); M.elements[12] = x; M.elements[13] = z - 0.03; M.elements[14] = -y; m.setMatrixAt(i, M); src.inst[0].getColorAt(src.inst[1], tint); }
      else { dummy.position.set(x, z - 0.03, -y); dummy.rotation.set(0, r() * 6.3, 0); dummy.scale.setScalar(1); dummy.updateMatrix(); m.setMatrixAt(i, dummy.matrix); tint.setHex(kinds[name].pal[0]); }
      m.setColorAt(i, tint);
      m.instanceMatrix.needsUpdate = true; m.instanceColor.needsUpdate = true; m.userData.dirty = true;
      const o = { id: `pa${addN++}`, type: "prop", kind: name, x, y, z, r: kinds[name].blot * 1.3, blot: kinds[name].blot, inst: [m, i] };
      m.userData.items[i] = o; items.push(o);
      return o;
    },
  };
}

// ---- close up -------------------------------------------------------------------------------------
/// Stones and grass tufts strewn round the spot the eye is looking at, only when it is close:
/// laid out per 2 m cell by hash (so nothing jumps as the eye moves), from the ground's own
/// mud/grass/wet pictures. Two draw calls when close; nothing at all from the opening height.
function nearScatter({ ground, hAt, half, phone, onBuilding, inside, mats }) {
  const group = new THREE.Group(), C = 2, R = phone ? 18 : 26, MAXS = phone ? 700 : 1600, MAXT = phone ? 900 : 2200;
  const stoneGeo = mergeGeometries([0, 1, 2].map((k) => { const g = rockGeo(11 + k); const q = [0.22, 0.15, 0.11][k]; g.scale(q, q, q); g.translate((k - 1) * 0.13, 0, (k % 2) * 0.1 - 0.04); return g; }));
  const stones = new THREE.InstancedMesh(stoneGeo, mats.rock, MAXS), tufts = new THREE.InstancedMesh(tuftGeo(23), mats.grass, MAXT);
  for (const m of [stones, tufts]) { m.count = 0; m.frustumCulled = false; m.receiveShadow = true; m.castShadow = false; m.visible = false; m.setColorAt(0, new THREE.Color(1, 1, 1)); group.add(m); }
  const dummy = new THREE.Object3D(), col = new THREE.Color(), dir = new THREE.Vector3();
  let at = null;
  const h1 = (a, b, k) => { const s = Math.sin(a * 127.1 + b * 311.7 + k * 74.7) * 43758.5453; return s - Math.floor(s); };
  function update(camera) {
    const gy = hAt(camera.position.x, -camera.position.z), up = camera.position.y - gy;
    const on = up < (phone ? 30 : 42);
    stones.visible = tufts.visible = on;
    if (!on) return;
    camera.getWorldDirection(dir);
    const L = Math.hypot(dir.x, dir.z) || 1, ahead = Math.min(R * 0.7, up * Math.hypot(dir.x, dir.z) / Math.max(0.2, -dir.y));
    const cx = camera.position.x + (dir.x / L) * ahead, cy = -(camera.position.z + (dir.z / L) * ahead);
    if (at && Math.hypot(at[0] - cx, at[1] - cy) < 3) return;
    at = [cx, cy];
    let ns = 0, nt = 0;
    for (let gx = Math.floor((cx - R) / C); gx <= Math.floor((cx + R) / C); gx++) for (let gz = Math.floor((cy - R) / C); gz <= Math.floor((cy + R) / C); gz++) {
      const x0 = gx * C, y0 = gz * C;
      if (Math.hypot(x0 + 1 - cx, y0 + 1 - cy) > R || Math.abs(x0) > half || Math.abs(y0) > half) continue;
      const [mr, mg, mb, foot] = ground.sample(x0 + 1, y0 + 1);
      if (mb > 0.55 || !inside(x0 + 1, y0 + 1, 4)) continue;
      // Stones: in trodden earth, more at the verges and wall feet than in the lane's middle.
      const nS = Math.floor((mr * (1 - mg) * (mr > 0.7 ? 1.2 : 2.6) + foot * 3) * h1(gx, gz, 1) * 2.2);
      for (let k = 0; k < nS && ns < MAXS; k++) {
        const x = x0 + h1(gx, gz, 10 + k) * C, y = y0 + h1(gx, gz, 20 + k) * C;
        if (onBuilding(x, y)) continue;
        const s = 0.25 + h1(gx, gz, 30 + k) ** 2 * 0.9;
        dummy.position.set(x, hAt(x, y) - 0.02 * s, -y); dummy.rotation.set(h1(gx, gz, 40 + k) * 0.6, h1(gx, gz, 50 + k) * 6.3, 0); dummy.scale.set(s, s * (0.6 + h1(gx, gz, 60 + k) * 0.5), s); dummy.updateMatrix();
        stones.setMatrixAt(ns, dummy.matrix);
        const v = 0.06 + h1(gx, gz, 70 + k) * 0.08; stones.setColorAt(ns, col.setRGB(v * 1.08, v, v * 0.86)); ns++;
      }
      // Tufts: where grass gives out at the edge of the mud, and along the wall feet.
      const edge = mg * (1 - mg) * 4, nT = Math.floor((edge * 4 + foot * 2.5 + mg * 0.6) * (1 - Math.max(0, mr - 0.6) * 2) * h1(gx, gz, 2) * 2.4);
      for (let k = 0; k < nT && nt < MAXT; k++) {
        const x = x0 + h1(gx, gz, 80 + k) * C, y = y0 + h1(gx, gz, 90 + k) * C;
        if (onBuilding(x, y)) continue;
        const s = 0.5 + h1(gx, gz, 100 + k) * 0.9;
        dummy.position.set(x, hAt(x, y) - 0.03, -y); dummy.rotation.set(0, h1(gx, gz, 110 + k) * 6.3, 0); dummy.scale.set(s, s * (0.7 + h1(gx, gz, 120 + k) * 0.8), s); dummy.updateMatrix();
        tufts.setMatrixAt(nt, dummy.matrix);
        const t = h1(gx, gz, 130 + k); tufts.setColorAt(nt, col.setHex(t < 0.3 ? 0x6a7038 : t < 0.6 ? 0x5a6630 : t < 0.85 ? 0x7a7440 : 0x8a7a48)); nt++;
      }
    }
    stones.count = ns; tufts.count = nt;
    for (const m of [stones, tufts]) { m.instanceMatrix.needsUpdate = true; m.instanceColor.needsUpdate = true; }
  }
  return { group, update };
}

// ---- the ground ----------------------------------------------------------------------------------
/// The land itself: a mesh that follows the heights, painted from a mask of grass, mud and wet,
/// with stone on the cliffs. `repaint` redraws the mask after buildings and trees are moved.
function buildGround(scene, { art, size, noiseTex, church, half, plots = [], hAt, phone, U, rings, trees, blots }) {
  const S = size, k = S / (2 * half);
  const X = (x) => (x + half) * k, Y = (y) => (half - y) * k;
  const mask = canvas(S), mc = mask.getContext("2d"), work = canvas(S), wc = work.getContext("2d");
  const A = Math.min(S, 2048), ka = A / (2 * half), ao = canvas(A), ac = ao.getContext("2d");
  const XA = (x) => (x + half) * ka, YA = (y) => (half - y) * ka;
  const trace = (c, polys, fx = X, fy = Y) => { c.beginPath(); for (const p of polys) for (const ring of p) { ring.forEach(([x, y], i) => (i ? c.lineTo(fx(x), fy(y)) : c.moveTo(fx(x), fy(y)))); c.closePath(); } };
  const run = (c, pts) => { c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(X(x), Y(y)) : c.moveTo(X(x), Y(y)))); };
  const soft = (f, draw) => {
    const w = Math.ceil(S / f), t = canvas(w), tc = t.getContext("2d");
    tc.lineCap = tc.lineJoin = "round"; tc.scale(1 / f, 1 / f);
    draw(tc);
    wc.imageSmoothingEnabled = true; wc.drawImage(t, 0, 0, S, S);
  };
  const channel = (hex) => {
    wc.globalCompositeOperation = "multiply"; wc.fillStyle = hex; wc.fillRect(0, 0, S, S);
    wc.globalCompositeOperation = "source-over";
    mc.globalCompositeOperation = "lighter"; mc.drawImage(work, 0, 0); mc.globalCompositeOperation = "source-over";
    wc.fillStyle = "#000"; wc.fillRect(0, 0, S, S);
  };
  const roads = scene.lines.filter((l) => l.k !== "trail"), trails = scene.lines.filter((l) => l.k === "trail");
  const streams = scene.waterLines || [];
  const offsetLine = (pts, off, wob, seed) => {
    const q = rng(seed), out = [];
    let acc = 0;
    for (let i = 0; i < pts.length; i++) {
      const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
      const nx = -(b[1] - a[1]) / L, ny = (b[0] - a[0]) / L;
      if (i) acc += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
      const o = off + Math.sin(acc / 9 + seed) * wob + (q() - 0.5) * wob * 0.5;
      out.push([pts[i][0] + nx * o, pts[i][1] + ny * o]);
    }
    return out;
  };
  const densify = (pts, step = 2.5) => {
    const out = [pts[0]];
    for (let i = 1; i < pts.length; i++) {
      const [ax, ay] = pts[i - 1], [bx, by] = pts[i], n = Math.max(1, Math.ceil(Math.hypot(bx - ax, by - ay) / step));
      for (let j = 1; j <= n; j++) out.push([ax + ((bx - ax) * j) / n, ay + ((by - ay) * j) / n]);
    }
    return out;
  };
  /// A lane's edge, ragged: its width swells and pinches along the way.
  const ragged = (c, l, extra, seed, alpha) => {
    const pts = densify(l.p, 3), q = rng(seed);
    c.strokeStyle = `rgba(255,255,255,${alpha})`;
    for (let i = 0; i < pts.length - 1; i++) {
      const w = (l.w + extra) * (0.8 + 0.5 * q()) * (1 + 0.3 * Math.sin(i * 0.7 + seed));
      c.lineWidth = Math.max(1, w * k);
      c.beginPath(); c.moveTo(X(pts[i][0]), Y(pts[i][1])); c.lineTo(X(pts[i + 1][0]), Y(pts[i + 1][1])); c.stroke();
    }
  };
  const plotRing = (p, inset = 0) => [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([s, t]) => [p.c[0] + p.u[0] * s * (p.a - inset) - p.u[1] * t * (p.b - inset), p.c[1] + p.u[1] * s * (p.a - inset) + p.u[0] * t * (p.b - inset)]);

  let maskTex = null, aoTex = null;
  function paint({ rings, trees, blots }) {
    const r = rng(77);
    mc.globalCompositeOperation = "source-over"; mc.fillStyle = "#000"; mc.fillRect(0, 0, S, S);
    wc.lineCap = wc.lineJoin = "round";
    // Green: grass in the open, lawns and woods; none near houses and lanes, which are trodden.
    wc.fillStyle = "rgb(165,165,165)"; wc.fillRect(0, 0, S, S);
    wc.fillStyle = "#fff"; trace(wc, scene.wood); wc.fill("evenodd");
    for (const l of scene.lawns) { wc.fillStyle = l.k === "play" ? "rgb(120,120,120)" : l.k === "pitch" ? "rgb(200,200,200)" : "rgb(175,175,175)"; trace(wc, [l.p]); wc.fill("evenodd"); }
    soft(6, (tc) => {
      tc.strokeStyle = "rgba(0,0,0,0.9)";
      for (const l of roads) { tc.lineWidth = (l.w + 4) * k; run(tc, l.p); tc.stroke(); }
      for (const l of trails) { tc.lineWidth = (l.w + 1.5) * k; run(tc, l.p); tc.stroke(); }
      tc.lineWidth = 3 * k; tc.fillStyle = "rgba(0,0,0,0.85)";
      trace(tc, rings.map((rg) => [rg])); tc.stroke(); tc.fill();
      for (const p of plots) { trace(tc, [[plotRing(p)]]); tc.fill(); }
      if (church) { tc.fillStyle = "#000"; trace(tc, [[church.yard]]); tc.fill(); }
    });
    channel("#00ff00");

    // Mud: the lanes, ragged and spread wide where carts turn; trodden yards round houses.
    soft(4, (tc) => {
      tc.strokeStyle = "rgba(255,255,255,0.35)";
      for (const l of roads) { tc.lineWidth = (l.w + 6) * k; run(tc, l.p); tc.stroke(); }
      tc.strokeStyle = "rgba(255,255,255,0.4)"; tc.lineWidth = 5 * k;
      trace(tc, rings.map((rg) => [rg])); tc.stroke();
      if (church) { tc.fillStyle = "rgba(255,255,255,0.55)"; trace(tc, [[church.yard]]); tc.fill(); }
      for (const l of roads) for (const p of [l.p[0], l.p[l.p.length - 1]]) {
        const R = (l.w + 4) * k, g = tc.createRadialGradient(X(p[0]), Y(p[1]), 0, X(p[0]), Y(p[1]), R);
        g.addColorStop(0, "rgba(255,255,255,0.7)"); g.addColorStop(1, "rgba(255,255,255,0)"); tc.fillStyle = g; tc.fillRect(X(p[0]) - R, Y(p[1]) - R, 2 * R, 2 * R);
      }
    });
    roads.forEach((l, i) => ragged(wc, l, 0.8, i * 13 + 1, 1));
    // Worn paths from each house to the nearest lane.
    soft(2, (tc) => {
      tc.strokeStyle = "rgba(255,255,255,0.55)"; tc.lineWidth = 1.5 * k;
      for (const rg of rings) {
        const [cx, cy] = ringCentre(rg);
        let best = null;
        for (const l of roads) for (let i = 1; i < l.p.length; i++) {
          const [ax, ay] = l.p[i - 1], [bx, by] = l.p[i], dx = bx - ax, dy = by - ay, L2 = dx * dx + dy * dy || 1;
          const t = clamp(((cx - ax) * dx + (cy - ay) * dy) / L2, 0, 1), px = ax + dx * t, py = ay + dy * t, d = Math.hypot(px - cx, py - cy);
          if (d < 30 && (!best || d < best.d)) best = { d, px, py };
        }
        if (!best) continue;
        const mx = (cx + best.px) / 2 + (hash(cx) - 0.5) * 2, my = (cy + best.py) / 2 + (hash(cy) - 0.5) * 2;
        tc.beginPath(); tc.moveTo(X(cx), Y(cy)); tc.quadraticCurveTo(X(mx), Y(my), X(best.px), Y(best.py)); tc.stroke();
      }
    });
    trails.forEach((l, i) => ragged(wc, l, 0.2, i * 7 + 3, 0.75));
    wc.fillStyle = "rgba(255,255,255,0.9)";
    for (const p of plots) { trace(wc, [[plotRing(p, 0.3)]]); wc.fill(); }
    channel("#ff0000");

    // Wet: ruts down every lane, puddles in the ruts where the lane dips, the stream's banks.
    const puddles = [], rutLines = [];
    scene.lines.forEach((l, li) => {
      const pts = densify(l.p), track = l.k === "trail" ? 0.45 : Math.min(l.w / 2 - 0.3, 0.9);
      const ruts = l.k === "trail" ? [-track, track] : [-track, track, (r() - 0.5) * 2.4, (r() - 0.5) * 1.6];
      ruts.forEach((o, ri) => {
        // Soft troughs, not ruled lines: drawn wide and blurred (see below), so the shader gets a
        // gentle slope to shade as a pressed-in channel.
        rutLines.push({ a: (l.k === "trail" ? 0.3 : 0.5) * (ri < 2 ? 1 : 0.6), w: (ri < 2 ? 0.8 : 0.55), dash: ri >= 2 ? [(6 + r() * 14) * k, (1 + r() * 6) * k, r() * 50 * k] : null, pts: offsetLine(pts, o, ri < 2 ? 0.22 : 0.8, li * 7 + ri) });
      });
      if (l.k === "trail") return;
      for (let i = 0; i < pts.length; i++) {
        if (r() > 0.14) continue;
        const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
        const dip = hAt(pts[i][0], pts[i][1]) - (hAt(a[0], a[1]) + hAt(b[0], b[1])) / 2;
        if (dip > 0.05 && r() < 0.6) continue;
        const ang = Math.atan2(b[1] - a[1], b[0] - a[0]), nx = -(b[1] - a[1]) / L, ny = (b[0] - a[0]) / L, o = (r() < 0.6 ? (r() < 0.5 ? -track : track) : (r() - 0.5) * l.w * 0.8);
        puddles.push([pts[i][0] + nx * o, pts[i][1] + ny * o, 0.8 + r() * 2.8, 0.4 + r() * 0.8, ang]);
      }
    });
    soft(2, (tc) => {
      for (const R of rutLines) {
        tc.strokeStyle = `rgba(255,255,255,${R.a})`; tc.lineWidth = R.w * k;
        if (R.dash) { tc.setLineDash([R.dash[0], R.dash[1]]); tc.lineDashOffset = R.dash[2]; }
        run(tc, R.pts); tc.stroke(); tc.setLineDash([]);
      }
    });
    for (const [x, y, a, b, ang] of puddles) {
      wc.save(); wc.translate(X(x), Y(y)); wc.rotate(-ang);
      // A chain of small narrow pools lying in the rut, not one oval.
      const n = 3 + Math.floor(r() * 5);
      let ox = -a * 0.8 * k;
      for (let i = 0; i < n; i++) {
        ox += (0.25 + r() * 0.5) * a * 0.55 * k;
        const oy = (r() - 0.5) * b * 0.5 * k, ra = (0.3 + r() * 0.6) * k * Math.min(1.4, a * 0.5), rb = (0.18 + r() * 0.3) * k * Math.min(1.3, b * 1.1);
        const g = wc.createRadialGradient(ox, oy, 0, ox, oy, ra);
        g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(0.7, "rgba(255,255,255,0.9)"); g.addColorStop(1, "rgba(255,255,255,0)");
        wc.fillStyle = g; wc.save(); wc.translate(ox, oy); wc.scale(1, rb / ra); wc.translate(-ox, -oy); wc.beginPath(); wc.arc(ox, oy, ra, 0, 7); wc.fill(); wc.restore();
      }
      wc.restore();
    }
    wc.strokeStyle = "rgba(255,255,255,0.35)"; wc.lineWidth = 0.25 * k;
    for (const p of plots) for (let t = -p.b + 0.6; t < p.b - 0.4; t += 0.7) { const s = p.a - 0.5; run(wc, [[p.c[0] - p.u[0] * s - p.u[1] * t, p.c[1] - p.u[1] * s + p.u[0] * t], [p.c[0] + p.u[0] * s - p.u[1] * t, p.c[1] + p.u[1] * s + p.u[0] * t]]); wc.stroke(); }
    soft(4, (tc) => { tc.strokeStyle = "rgba(255,255,255,0.5)"; for (const l of streams) { tc.lineWidth = (l.w + 6) * k; run(tc, l.p); tc.stroke(); } });
    wc.strokeStyle = "#fff"; for (const l of streams) { wc.lineWidth = (l.w + 0.6) * k; run(wc, l.p); wc.stroke(); }
    wc.fillStyle = "#fff"; trace(wc, scene.water); wc.fill("evenodd"); trace(wc, scene.pools); wc.fill("evenodd");
    channel("#0000ff");

    // Shade that stays: under eaves, trees and everything set down.
    ac.fillStyle = "#fff"; ac.fillRect(0, 0, A, A);
    {
      const f = 3, w = Math.ceil(A / f), t = canvas(w), tc = t.getContext("2d");
      tc.fillStyle = "#fff"; tc.fillRect(0, 0, w, w); tc.scale(1 / f, 1 / f);
      tc.strokeStyle = "rgba(40,30,255,0.6)"; tc.fillStyle = "rgba(40,30,255,0.85)"; tc.lineWidth = 2.4 * ka; tc.lineJoin = "round";
      trace(tc, rings.map((rg) => [rg]), XA, YA); tc.stroke(); tc.fill();
      // Blue holds the foot of every wall: earth banked up and kept damp against it.
      tc.globalCompositeOperation = "multiply"; tc.strokeStyle = "rgba(255,255,0,0.85)"; tc.lineWidth = 2.6 * ka;
      trace(tc, rings.map((rg) => [rg]), XA, YA); tc.stroke(); tc.globalCompositeOperation = "source-over";
      ac.drawImage(t, 0, 0, A, A);
    }
    for (const [x, y, s] of trees) {
      const R = Math.max(2, s * 0.55 * ka), g = ac.createRadialGradient(XA(x), YA(y), 0, XA(x), YA(y), R);
      g.addColorStop(0, "rgba(30,26,255,0.5)"); g.addColorStop(1, "rgba(30,26,255,0)");
      ac.fillStyle = g; ac.fillRect(XA(x) - R, YA(y) - R, 2 * R, 2 * R);
    }
    for (const [x, y, s] of blots) {
      const R = Math.max(1.2, s * 1.7 * ka), g = ac.createRadialGradient(XA(x), YA(y), 0, XA(x), YA(y), R);
      g.addColorStop(0, "rgba(30,22,255,0.6)"); g.addColorStop(1, "rgba(30,22,255,0)");
      ac.fillStyle = g; ac.fillRect(XA(x) - R, YA(y) - R, 2 * R, 2 * R);
    }
    if (maskTex) { maskTex.needsUpdate = true; aoTex.needsUpdate = true; }
  }
  paint({ rings, trees, blots });
  maskTex = tex(mask, { repeat: false, srgb: false, aniso: 4 }); aoTex = tex(ao, { repeat: false, srgb: false, aniso: 4 });

  const t = (key) => (art[key] ? tex(art[key]) : null);
  const u = {
    tMask: { value: maskTex }, tAO: { value: aoTex }, tNoise: { value: noiseTex }, uHalf: { value: half },
    tRoad: { value: t("road") }, tYard: { value: t("yard") }, tGrass: { value: t("grass") }, tMeadow: { value: t("meadow") }, tRock: { value: t("stone") },
    uRoad: { value: new THREE.Color(0xb09a80) }, uYard: { value: new THREE.Color(0x857060) }, uSky: { value: new THREE.Color(0xc8c4bc) },
    ...U,
  };
  const mat = patch(new THREE.MeshStandardMaterial({ roughness: 0.95, color: 0xffffff }), u, {
    head: "uniform sampler2D tMask, tAO, tNoise, tRoad, tYard, tGrass, tMeadow, tRock; uniform float uHalf, uWet, uRain, uTime; uniform vec3 uRoad, uYard, uSky, uSkyC; uniform float uNight; float gWet, gPud, gRut = 0.0, gDH = 0.0; vec3 gh3(vec2 p) { return fract(sin(vec3(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)), dot(p, vec2(419.2, 371.9)))) * 43758.5453); }" + NO_TILE,
    map_fragment: `{
      vec2 muv = vec2((vWorld.x + uHalf) / (2.0 * uHalf), 1.0 - (vWorld.z + uHalf) / (2.0 * uHalf));
      vec3 m = texture2D(tMask, muv).rgb;
      float ao = texture2D(tAO, muv).r;
      vec2 w = vWorld.xz;
      float nL = texture2D(tNoise, w / 83.0).r, nM = texture2D(tNoise, mat2(0.8, 0.6, -0.6, 0.8) * w / 23.0).g, nS = texture2D(tNoise, mat2(0.6, -0.8, 0.8, 0.6) * w / 9.7 + 0.21).b;
      float nXL = texture2D(tNoise, w / 310.0 + 0.13).g;
      vec3 road = noTile(tRoad, w / 3.6, w, 37.0).rgb; road = mix(vec3(dot(road, vec3(0.3, 0.59, 0.11))), road, 0.3) * uRoad * 1.45;
      float damp = smoothstep(0.38, 0.72, texture2D(tNoise, w / 31.0 + 0.5).g * 0.7 + nS * 0.4);
      road = mix(road, road * vec3(0.42, 0.38, 0.36), damp);
      road = mix(road, road * vec3(0.7, 0.66, 0.62), smoothstep(0.45, 0.75, nM) * 0.6);
      road *= 0.88 + 0.24 * noTile(tRoad, w / 1.3 + 0.5, w * 1.7, 19.0).r;
      float hoof = smoothstep(0.78, 0.86, texture2D(tNoise, w * 1.9).r) * smoothstep(0.4, 0.7, nM);
      road *= 1.0 - hoof * 0.35;
      float straw = smoothstep(0.83, 0.9, texture2D(tNoise, vec2(w.x * 3.1 + w.y * 0.7, w.y * 0.35 - w.x * 0.2)).b) * (1.0 - damp);
      road = mix(road, vec3(0.62, 0.5, 0.3), straw * 0.55);
      vec3 yard = noTile(tYard, w / 2.9, w, 43.0).rgb * uYard * 1.3;
      // Yards: dry pale earth and dark damp earth in drifts, straw spread by doors, dung.
      yard = mix(yard * vec3(1.12, 1.06, 0.96), yard * vec3(0.58, 0.52, 0.48), smoothstep(0.35, 0.7, nM * 0.6 + nL * 0.5));
      float strawY = smoothstep(0.62, 0.8, texture2D(tNoise, w / 7.0 + 0.7).r * 0.7 + nS * 0.45) * smoothstep(0.4, 0.95, texture2D(tNoise, vec2(w.x * 2.3 + w.y, w.y * 0.6) ).g);
      yard = mix(yard, vec3(0.6, 0.5, 0.3), strawY * 0.6);
      float dung = smoothstep(0.84, 0.9, texture2D(tNoise, w / 1.9 + 0.33).b) * smoothstep(0.5, 0.7, nM);
      yard = mix(yard, vec3(0.12, 0.09, 0.06), dung * 0.7);
      vec3 grass = mix(noTile(tGrass, w / 3.3, w, 29.0).rgb, noTile(tMeadow, mat2(0.8, -0.6, 0.6, 0.8) * w / 5.1 + 0.37, w + 17.0, 51.0).rgb, smoothstep(0.3, 0.7, nM));
      grass *= mix(vec3(0.6, 0.72, 0.42), vec3(0.95, 1.0, 0.62), nL);
      grass *= mix(vec3(0.85, 0.9, 0.8), vec3(1.08, 1.0, 0.86), nXL);
      grass *= 0.78 + 0.45 * smoothstep(0.25, 0.75, nM) * nS;
      grass = mix(grass, yard * 0.9, smoothstep(0.62, 0.8, nS * 0.6 + texture2D(tNoise, mat2(0.9, 0.44, -0.44, 0.9) * w / 13.0 + 0.3).r * 0.6) * 0.6);
      float g = smoothstep(0.5, 0.62, m.g + (nL - 0.5) * 0.55 + (nM - 0.5) * 0.6 + (nS - 0.5) * 0.25);
      float rd = smoothstep(0.3, 0.62, m.r + (nS - 0.5) * 0.35 + (nM - 0.5) * 0.2);
      vec3 col = mix(yard, grass, g);
      col = mix(col, road, rd);
      // Lanes read as pale threads through the town from far up.
      col = mix(col, col * vec3(1.7, 1.6, 1.45), rd * smoothstep(160.0, 700.0, distance(vWorld, cameraPosition)));
      float wet = m.b + (nS - 0.5) * 0.18 + uWet * 0.15;
      float rut = smoothstep(0.12, 0.42, wet) * (0.55 + 0.45 * smoothstep(0.3, 0.6, nM));
      col = mix(col, col * vec3(0.5, 0.42, 0.34), rut * 0.6);
      // Ruts are pressed in: a dark trough with a lighter, drier crest of squeezed-up mud
      // either side, picked out again in the normal below.
      float rutEdge = smoothstep(0.04, 0.12, wet) * (1.0 - smoothstep(0.12, 0.3, wet));
      col = mix(col, col * vec3(1.03, 1.02, 1.01), rutEdge * rd * 0.15 * smoothstep(0.35, 0.65, nS + (nM - 0.5) * 0.6));
      gRut = rut * rd;
      col *= 1.0 - uWet * rd * 0.35 - uWet * 0.12;
      // Puddles: ragged edges (fine noise eats into the painted blob), a dark wet rim round
      // each, and water that holds the sky (see the emissive term) instead of a grey blot.
      float pn = texture2D(tNoise, mat2(0.8, 0.6, -0.6, 0.8) * w / 1.9 + 0.17).r * 0.6 + texture2D(tNoise, w / 0.7 + 0.4).g * 0.4;
      float pv = m.b + (nM - 0.5) * 0.2 + (pn - 0.5) * 0.42 + uWet * rd * (nS - 0.4) * 0.5;
      float p0 = mix(0.76, 0.5, uWet);
      gPud = smoothstep(p0, p0 + 0.05, pv);
      float rim = smoothstep(p0 - 0.14, p0, pv) * (1.0 - gPud);
      col = mix(col, col * vec3(0.45, 0.4, 0.36), rim * 0.85);
      col = mix(col, col * 0.05, gPud);
      gWet = max(rut * (0.5 + uWet * 0.4), max(max(gPud, rim * 0.8), uWet * 0.45));
      // Earth banked up against the foot of every wall (the AO picture's blue): darker, damper,
      // a little raised so it catches the light along its top.
      float foot = (1.0 - texture2D(tAO, muv).b) * (1.0 - g * 0.5);
      col = mix(col, col * vec3(0.66, 0.6, 0.54), foot * 0.55);
      gWet = max(gWet, foot * 0.3);
      gDH = foot * 0.22 - gRut * 0.07;
      // ---- Close up only: what a foot meets. Faded in near the eye, so it costs nothing
      // from the height of the opening view (the branch is skipped there). Clods and crumbs of
      // mud, stones pressed in, foot and hoof prints along the lanes, straw, wet patches. ----
      float camD = distance(vWorld, cameraPosition), nearK = 1.0 - smoothstep(22.0, 56.0, camD), fineK = 1.0 - smoothstep(14.0, 34.0, camD);
      if (nearK > 0.004) {
        float mud = clamp(max(rd, 1.0 - g * 1.2), 0.0, 1.0);
        float c1 = texture2D(tNoise, mat2(0.8, 0.6, -0.6, 0.8) * w * 1.27 + 0.31).r;
        float c2 = texture2D(tNoise, mat2(0.28, -0.96, 0.96, 0.28) * w * 1.63 + 0.7).g;
        float c3 = texture2D(tNoise, mat2(-0.6, 0.8, -0.8, -0.6) * w * 1.91 + 0.13).b;
        float clod = c1 * 0.5 + c2 * 0.32 + c3 * 0.18;
        float hN = (clod - 0.5) * 0.06 * mud;
        vec3 nc = col * mix(0.7, 1.22, smoothstep(0.3, 0.7, clod));
        // Wet patches: dark, and they shine softly (low roughness below).
        float wp = smoothstep(0.6, 0.7, texture2D(tNoise, w / 4.3 + 0.2).g * 0.65 + c1 * 0.35 + uWet * 0.2) * mud;
        nc *= 1.0 - wp * 0.38; hN -= wp * 0.01;
        // Stones pressed into the mud, a few cm across, rounded, each its own grey.
        vec2 pc = w * 4.0, pid = floor(pc), pf = fract(pc);
        vec3 ph = gh3(pid);
        float pr = 0.14 + 0.22 * ph.z;
        vec2 pcn = 0.5 + (ph.xy - 0.5) * (1.0 - 2.0 * pr);
        float pd = length((pf - pcn) * vec2(1.0, 1.25 + ph.x * 0.5)) / pr;
        float pdens = smoothstep(0.35, 0.75, texture2D(tNoise, w / 5.3 + 0.61).r * 0.7 + c2 * 0.3) * (0.3 + 0.7 * (1.0 - rd * 0.6)) + foot * 0.5;
        float peb = step(fract(ph.z * 17.3 + ph.x), 0.22 * pdens * mud) * smoothstep(1.0, 0.8, pd) * fineK;
        vec3 stoneC = mix(vec3(0.1, 0.095, 0.085), vec3(0.2, 0.17, 0.13), fract(ph.y * 11.7)) * (0.7 + 0.4 * (1.0 - pd));
        nc = mix(nc, mix(stoneC, nc, 0.25 * smoothstep(0.5, 1.0, pd)), peb);
        hN += peb * sqrt(max(0.0, 1.0 - pd * pd)) * 0.03;
        // Foot and hoof prints along the lanes: shallow, darker, the wettest hold water.
        vec2 fc = w / 0.6, fid = floor(fc);
        vec3 fh = gh3(fid + 17.0);
        float fa = fh.x * 6.2832;
        vec2 fq = mat2(cos(fa), sin(fa), -sin(fa), cos(fa)) * ((fract(fc) - 0.5) * 0.6);
        float isHoof = step(0.55, fh.z);
        float fe = mix(length((fq + vec2(0.0, 0.03 * sign(fq.x))) / vec2(0.11, 0.045)), length(fq) / 0.06, isHoof);
        float frog = isHoof * smoothstep(0.03, 0.015, abs(fq.x)) * step(0.0, fq.y);
        float pr2 = step(fh.y, 0.6 * rd) * smoothstep(1.0, 0.75, fe) * (1.0 - frog) * fineK;
        float rim2 = step(fh.y, 0.6 * rd) * smoothstep(1.35, 1.0, fe) * (1.0 - smoothstep(1.0, 0.9, fe)) * fineK;
        nc *= 1.0 - pr2 * 0.45; nc *= 1.0 + rim2 * 0.15;
        hN += rim2 * 0.006 - pr2 * 0.018;
        gWet = max(gWet, pr2 * 0.45);
        // Straw: single stalks lying about, more in the yards and by the walls.
        vec2 sc = w / 0.2, sid = floor(sc);
        vec3 sh = gh3(sid + 41.0);
        float sa = sh.x * 3.1416;
        vec2 sq = mat2(cos(sa), sin(sa), -sin(sa), cos(sa)) * ((fract(sc) - 0.5) * 0.2 + (sh.yz - 0.5) * 0.06);
        float fw2 = fwidth(w.x) * 0.7;
        float stalk = step(sh.z, (0.03 + foot * 0.25 + (1.0 - rd) * 0.06) * mud * smoothstep(0.4, 0.7, c1 + 0.2)) * fineK * (1.0 - smoothstep(0.004 - fw2, 0.004 + fw2, abs(sq.y))) * step(abs(sq.x), 0.055 + sh.y * 0.04);
        nc = mix(nc, vec3(0.3, 0.24, 0.13) * (0.7 + 0.5 * sh.x), stalk * 0.75);
        hN += stalk * 0.004;
        float nk = nearK * (1.0 - gPud);
        col = mix(col, nc, nk);
        gWet = max(gWet, wp * 0.65 * nk);
        gDH += hN * nk;
      }
      // Stone where the ground is steep: the cliffs. Bedded rock in uneven courses with dark
      // breaks under each bed, vertical clefts and rain streaks, scrub and scree on the ledges.
      float steep = smoothstep(0.75, 0.55, vWorldN.y);
      vec3 an = abs(vWorldN);
      float along = an.x > an.z ? w.y : w.x;
      vec2 rp = vec2(along, vWorld.y);
      float r1 = texture2D(tNoise, mat2(0.91, 0.42, -0.42, 0.91) * rp / vec2(23.0, 15.0)).r, r2 = texture2D(tNoise, mat2(0.8, -0.6, 0.6, 0.8) * rp / vec2(90.0, 50.0) + 0.3).g, r3 = texture2D(tNoise, rp / vec2(380.0, 210.0) + 0.6).b;
      vec3 rock = vec3(0.55 + 0.6 * (r1 * 0.35 + r2 * 0.4 + r3 * 0.25)) * mix(vec3(0.95, 0.97, 1.02), vec3(1.05, 0.98, 0.9), r3);
      rock *= mix(1.0, 0.6, smoothstep(0.55, 0.75, r1 * 0.6 + r2 * 0.5) * 0.7);
      // Beds of uneven thickness that wander up and down along the face; the dark break under a
      // bed comes and goes, so no line runs the whole face. Clefts and rain streaks are warped by
      // height and broken into runs, with widths that vary.
      float bw1 = texture2D(tNoise, vec2(along / 173.0, 0.37)).r, bw2 = texture2D(tNoise, vec2(along / 47.0 + 0.2, vWorld.y / 61.0)).g;
      float bed = vWorld.y / (7.0 + 5.0 * texture2D(tNoise, vec2(along / 611.0, vWorld.y / 397.0 + 0.4)).b) + bw1 * 5.0 + bw2 * 1.6;
      float bf = fract(bed), bid = floor(bed);
      float bh = fract(sin(bid * 91.7) * 4375.5);
      vec3 stoneC = mix(vec3(0.5, 0.47, 0.42), vec3(0.6, 0.52, 0.4), bh) * mix(0.8, 1.1, fract(bh * 7.3));
      rock *= stoneC * 0.85;
      float brk = smoothstep(0.42, 0.62, texture2D(tNoise, vec2(along / 37.0 + bid * 0.31, bid * 0.17)).r);
      rock *= mix(mix(0.66, 0.92, step(0.45, fract(bh * 13.1))), 1.0, max(smoothstep(0.0, 0.12 + 0.2 * bw2, bf), 1.0 - brk));
      float wy = vWorld.y + (texture2D(tNoise, vec2(along / 29.0, vWorld.y / 23.0)).r - 0.5) * 18.0;
      float al = along + (texture2D(tNoise, vec2(vWorld.y / 41.0, along / 83.0 + 0.6)).g - 0.5) * 22.0;
      float cleft = texture2D(tNoise, mat2(0.97, 0.24, -0.24, 0.97) * vec2(al / 113.0, wy / 900.0)).b * 0.6 + texture2D(tNoise, vec2(al / 41.0 + 0.5, wy / 260.0)).r * 0.4;
      float run = smoothstep(0.35, 0.6, texture2D(tNoise, vec2(al / 151.0 + 0.3, wy / 77.0)).g);
      rock *= mix(1.0, 0.4, smoothstep(0.6, 0.7, cleft) * run);                 // clefts
      float streak = texture2D(tNoise, vec2(al / 31.0 + 0.7, wy / 170.0 + 0.3)).r;
      rock *= mix(1.0, 0.72, smoothstep(0.55, 0.72, streak) * 0.8 * (1.0 - run * 0.5));   // rain streaks
      rock *= mix(1.0, 0.55, smoothstep(-30.0, -170.0, vWorld.y));                // the foot, in shade and damp
      float ledge = smoothstep(0.3, 0.7, vWorldN.y);
      vec3 scrub = mix(vec3(0.07, 0.085, 0.04), vec3(0.15, 0.16, 0.07), nS) * (0.8 + 0.4 * nM);
      vec3 scree = vec3(0.42, 0.4, 0.36) * (0.75 + 0.5 * nS);
      rock = mix(rock, mix(scrub, scree, smoothstep(0.55, 0.75, nL)), ledge * smoothstep(0.35, 0.6, nM + 0.15) * 0.9);
      // The brow of the cliff: no hard pale band where grass meets rock, but scrub and broken
      // rock running up over the rounding edge, ragged by noise.
      float brow = smoothstep(0.97, 0.8, vWorldN.y + (nM - 0.5) * 0.12) * (1.0 - steep);
      col = mix(col, mix(scrub * 0.85, rock * 0.8, smoothstep(0.4, 0.7, nS)), brow * 0.85);
      col = mix(col, rock, steep);
      gWet *= 1.0 - steep;
      gPud *= 1.0 - steep;
      col *= mix(0.86, 1.1, nL) * mix(0.35, 1.0, ao);
      diffuseColor.rgb = col;
    }`,
    roughnessmap_fragment: "roughnessFactor = mix(0.97, 0.04, gWet);",
    normal_fragment_maps: `{
      vec2 w = vWorld.xz * 2.3;
      vec2 cell = floor(w), f = fract(w) - 0.5;
      float ph = fract(sin(dot(cell, vec2(12.9, 78.2))) * 43758.5);
      float t = fract(uTime * 0.9 + ph), d = length(f);
      float ring = sin((d - t * 0.5) * 40.0) * smoothstep(0.5, 0.0, d) * (1.0 - t);
      vec2 rip = f / max(d, 1e-3) * ring * uRain * 0.35;
      rip += vec2(sin(vWorld.x * 3.0 + uTime * 1.6), cos(vWorld.z * 2.7 + uTime * 1.3)) * 0.02;
      normal = normalize(normal + (viewMatrix * vec4(rip.x, 0.0, rip.y, 0.0)).xyz * gPud);
      // The rut's trough and crests, from the wet channel's slope.
      { vec2 g2 = vec2(dFdx(gRut), dFdy(gRut)); vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition), R1 = cross(sy, normal), R2 = cross(normal, sx);
        float det = dot(sx, R1); normal = normalize(abs(det) * normal + sign(det) * (g2.x * R1 + g2.y * R2) * 0.1 * (1.0 - gPud));
        // Close-up relief (clods, stones, prints) and the banked wall feet, in metres.
        vec2 dB = vec2(dFdx(gDH), dFdy(gDH)) * (1.0 - gPud);
        normal = normalize(abs(det) * normal - sign(det) * (dB.x * R1 + dB.y * R2)); }
    }`,
    emissivemap_fragment: `{
      // Still water holds the sky: more of it the more grazing the view, and a hot glint where
      // it faces the low sun (the sun's own highlight comes from the light).
      vec3 vd = normalize(vViewPosition);
      float fres = pow(1.0 - clamp(dot(normal, vd), 0.0, 1.0), 4.0);
      totalEmissiveRadiance += uSkyC * (0.05 + 0.5 * fres) * gPud * (1.0 - uNight * 0.85);
    }`,
  }, "ground");

  // The mesh: a grid draped over the heights, finer on bigger machines, with a coarser skirt
  // past the square so the cliff always reaches down under the wild land (no holes).
  const step = phone ? 4 : 2.5, n = Math.round((2 * half) / step), E = 140, ne = 10;
  const xs = [];
  for (let i = 0; i < ne; i++) xs.push(-half - E + (E * i) / ne);
  for (let i = 0; i <= n; i++) xs.push(-half + (2 * half * i) / n);
  for (let i = 1; i <= ne; i++) xs.push(half + (E * i) / ne);
  const N = xs.length, gp = new Float32Array(N * N * 3), gi = [];
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const o = (j * N + i) * 3, x = xs[i], y = -xs[j]; gp[o] = x; gp[o + 1] = hAt(x, y); gp[o + 2] = -y; }
  for (let j = 0; j < N - 1; j++) for (let i = 0; i < N - 1; i++) { const a = j * N + i, b = a + N; gi.push(a, b, a + 1, a + 1, b, b + 1); }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(gp, 3));
  geo.setIndex(N * N > 65535 ? new THREE.Uint32BufferAttribute(gi, 1) : new THREE.Uint16BufferAttribute(gi, 1));
  geo.computeVertexNormals(); geo.computeBoundingSphere(); geo.computeBoundingBox();
  const mesh = new THREE.Mesh(geo, mat);
  mesh.receiveShadow = true;

  // Water: level along each reach of the stream, sitting low in its bed.
  let water = null;
  if (streams.length || scene.water.length || scene.pools.length) {
    const tri = new Tris(), col = [1, 1, 1];
    for (const l of streams) {
      const pts = densify(l.p, 3), wd = l.w * 0.45;
      const hs = pts.map(([x, y]) => hAt(x, y));
      const lvl = hs.map((_, i) => { let m = 1e9; for (let j = Math.max(0, i - 4); j <= Math.min(hs.length - 1, i + 4); j++) m = Math.min(m, hs[j]); return m + 0.35; });
      for (let i = 0; i < pts.length - 1; i++) {
        const [ax, ay] = pts[i], [bx, by] = pts[i + 1], L = Math.hypot(bx - ax, by - ay) || 1, nx = -(by - ay) / L, ny = (bx - ax) / L;
        if (hs[i] < -40 || hs[i + 1] < -40) continue;   // past the cliff edge
        const w0 = wd * (0.85 + 0.3 * hash(i + ax)), w1 = wd * (0.85 + 0.3 * hash(i + 1 + bx)), h0 = lvl[i], h1 = lvl[i + 1];
        tri.quad(P(ax - nx * w0, ay - ny * w0, h0), P(ax + nx * w0, ay + ny * w0, h0), P(bx + nx * w1, by + ny * w1, h1), P(bx - nx * w1, by - ny * w1, h1), [0, 1, 0], [0, 0], [1, 0], [1, 1], [0, 1], col);
        for (let s = 0; s < 6; s++) { const a0 = (s / 6) * Math.PI * 2, a1 = ((s + 1) / 6) * Math.PI * 2; tri.tri(P(bx, by, h1), P(bx + Math.cos(a0) * w1, by + Math.sin(a0) * w1, h1), P(bx + Math.cos(a1) * w1, by + Math.sin(a1) * w1, h1), [0, 1, 0], [0, 0], [0, 0], [0, 0], col); }
      }
    }
    for (const poly of [...scene.water, ...scene.pools]) {
      // Level with its lowest shore on the plateau; points past the cliff edge don't count.
      let lv = 1e9; for (const [x, y] of poly[0]) { const h = hAt(x, y); if (h > -40) lv = Math.min(lv, h); }
      if (lv > 1e8) continue;
      const shape = new THREE.Shape(poly[0].map(([x, y]) => new THREE.Vector2(x, y)));
      const g = new THREE.ShapeGeometry(shape), p = g.getAttribute("position"), idx = g.getIndex();
      for (let i = 0; i < idx.count; i += 3) { const v = [0, 1, 2].map((q) => { const j = idx.getX(i + q); return P(p.getX(j), p.getY(j), lv - 0.15); }); tri.tri(v[0], v[1], v[2], [0, 1, 0], [0, 0], [0, 0], [0, 0], col); }
    }
    const wm = patch(new THREE.MeshStandardMaterial({ color: 0x1c2620, roughness: 0.04, metalness: 0.0, envMapIntensity: 1.7 }), U, {
      head: "uniform float uTime, uRain;",
      normal_fragment_maps: "{ vec2 w = vWorld.xz; vec2 rip = vec2(sin(w.x * 1.7 + w.y * 0.6 + uTime * 1.9) + sin(w.x * 4.1 - uTime * 2.7), cos(w.y * 1.9 - w.x * 0.4 + uTime * 1.6) + cos(w.y * 4.7 + uTime * 3.1)) * (0.03 + uRain * 0.06); normal = normalize(normal + (viewMatrix * vec4(rip.x, 0.0, rip.y, 0.0)).xyz); }",
    }, "water");
    water = new THREE.Mesh(tri.geometry(), wm);
    water.receiveShadow = true;
  }
  // The painted pictures, read back small, only when something near the eye asks (close-up
  // scatter); forgotten whenever they are repainted.
  let maps = null;
  const paint2 = (o) => { maps = null; paint(o); };
  function sample(x, y) {
    if (!maps) {
      const MS = Math.min(1024, S), c = canvas(MS), cx = c.getContext("2d", { willReadFrequently: true });
      cx.drawImage(mask, 0, 0, MS, MS); const m = cx.getImageData(0, 0, MS, MS).data;
      cx.drawImage(ao, 0, 0, MS, MS); const a = cx.getImageData(0, 0, MS, MS).data;
      maps = { MS, m, a };
    }
    const { MS, m, a } = maps, i = clamp(Math.floor(((x + half) / (2 * half)) * MS), 0, MS - 1), j = clamp(Math.floor(((half - y) / (2 * half)) * MS), 0, MS - 1), o = (j * MS + i) * 4;
    return [m[o] / 255, m[o + 1] / 255, m[o + 2] / 255, 1 - a[o + 2] / 255, a[o] / 255];
  }
  return { mesh, water, repaint: paint2, material: mat, sample };
}
