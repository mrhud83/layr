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

// ---- small tools -------------------------------------------------------------------------------
const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const rad = (d) => (d * Math.PI) / 180;
// Map metres (x east, y north) to the 3D world (x east, y up, z south).
const P = (x, y, up) => [x, up, -y];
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
function noiseCanvas(n = 256, seed = 9) {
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

/// A wall, two bays wide and one storey high (6.4 m by 3.2 m), in one of three ways of building.
function wallCanvas(kind, art) {
  const W = 512, H = 256, c = canvas(W, H), x = c.getContext("2d"), r = rng(kind.length * 7 + 3);
  const tile = (img, w, h, alpha = 1, tint = null) => {
    if (!img) return;
    x.globalAlpha = alpha;
    for (let yy = 0; yy < H; yy += h) for (let xx = 0; xx < W; xx += w) x.drawImage(img, xx, yy, w, h);
    x.globalAlpha = 1;
    if (tint) { x.fillStyle = tint; x.fillRect(0, 0, W, H); }
  };
  const window = (cx, cy, w, h, arch = false) => {
    x.fillStyle = "rgba(38,28,20,0.95)"; x.fillRect(cx - w / 2 - 4, cy - h / 2 - 4, w + 8, h + 8);
    x.fillStyle = "#0e0c0b";
    x.beginPath();
    if (arch) { x.moveTo(cx - w / 2, cy + h / 2); x.lineTo(cx - w / 2, cy - h / 2 + w / 2); x.arc(cx, cy - h / 2 + w / 2, w / 2, Math.PI, 0); x.lineTo(cx + w / 2, cy + h / 2); }
    else x.rect(cx - w / 2, cy - h / 2, w, h);
    x.fill();
    x.fillStyle = "rgba(70,52,36,0.9)"; x.fillRect(cx - 1.5, cy - h / 2, 3, h); x.fillRect(cx - w / 2, cy - 1.5, w, 3);
    x.fillStyle = "rgba(150,140,120,0.55)"; x.fillRect(cx - w / 2 - 6, cy + h / 2 + 2, w + 12, 5);        // sill
  };
  if (kind === "timber") {
    x.fillStyle = "#e9e2d2"; x.fillRect(0, 0, W, H);
    tile(art.plaster, 256, 256, 0.75);
    for (let i = 0; i < 900; i++) { x.fillStyle = `rgba(${80 + r() * 50},${62 + r() * 40},${40 + r() * 30},${r() * 0.08})`; x.fillRect(r() * W, r() * H, 3 + r() * 30, 2 + r() * 12); }
    // Dark oak frame: posts, rails, braces.
    const beam = (x0, y0, x1, y1, w) => { x.strokeStyle = "#2e2219"; x.lineWidth = w; x.beginPath(); x.moveTo(x0, y0); x.lineTo(x1, y1); x.stroke(); };
    if (art.wood) { x.save(); x.globalAlpha = 1; }
    for (const px of [5, 128, 256, 384, 507]) beam(px, 0, px, H, 10);
    beam(0, 5, W, 5, 11); beam(0, 168, W, 168, 9); beam(0, H - 5, W, H - 5, 11);
    for (const [a, b] of [[5, 128], [256, 384]]) { beam(a, 168, b, 8, 7); }
    for (const [a, b] of [[128, 256], [507, 384]]) { beam(a, 168, b, 8, 7); }
    if (art.wood) { x.globalCompositeOperation = "multiply"; x.globalAlpha = 0.35; tile(art.wood, 128, 128); x.globalCompositeOperation = "source-over"; x.restore(); }
    window(66, 88, 48, 56); window(320, 88, 48, 56);
    window(192, 214, 44, 46); window(448, 214, 44, 46);
  } else if (kind === "stone") {
    x.fillStyle = "#b8ab98"; x.fillRect(0, 0, W, H);
    tile(art.stone, 256, 256);
    window(128, 110, 34, 64, true); window(384, 110, 34, 64, true);
  } else {
    x.fillStyle = "#7a6650"; x.fillRect(0, 0, W, H);
    if (art.wood) { x.save(); x.translate(W, 0); x.rotate(Math.PI / 2); for (let yy = 0; yy < W; yy += 256) for (let xx = 0; xx < H + 256; xx += 256) x.drawImage(art.wood, xx - 128, yy, 256, 256); x.restore(); }
    x.fillStyle = "rgba(255,235,200,0.16)"; x.fillRect(0, 0, W, H);
    window(150, 100, 40, 40); window(400, 110, 40, 40);
  }
  // Weather: streaks down from the eaves, darker toward the ground.
  for (let i = 0; i < 60; i++) {
    const px = r() * W, w = 4 + r() * 26, g = x.createLinearGradient(0, 0, 0, 60 + r() * 120);
    g.addColorStop(0, `rgba(40,30,20,${0.08 + r() * 0.15})`); g.addColorStop(1, "rgba(40,30,20,0)");
    x.fillStyle = g; x.fillRect(px, 0, w, H);
  }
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
    s.vertexShader = s.vertexShader.replace(...WORLD_VERT).replace(...WORLD_POS);
    s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec3 vWorld; varying vec3 vWorldN;\n" + (frag.head || ""));
    for (const [at, code] of Object.entries(frag)) if (at !== "head") s.fragmentShader = s.fragmentShader.replace(`#include <${at}>`, `#include <${at}>\n${code}`);
  };
  return mat;
}

/// Stain and wear on walls and roofs: grime blotches, damp, and on roofs moss and odd tiles.
function weathered(mat, noiseTex, { roof = false, tiles = 8, key }) {
  return patch(mat, { tNoise: { value: noiseTex } }, {
    head: "uniform sampler2D tNoise;",
    map_fragment: `{
      float n1 = texture2D(tNoise, vWorld.xz / 29.0 + vWorld.y / 53.0).r;
      float n2 = texture2D(tNoise, vWorld.xz / 6.1 + vec2(vWorld.y / 9.0, 0.0)).g;
      float n3 = texture2D(tNoise, vWorld.xz / 1.7 + vec2(0.0, vWorld.y / 2.3)).b;
      float grime = smoothstep(0.38, 0.8, n1 * 0.65 + n2 * 0.45 + n3 * 0.1);
      diffuseColor.rgb *= mix(vec3(1.0), vec3(0.62, 0.56, 0.48), grime * ${roof ? "0.85" : "0.6"});
      ${roof ? `
      #ifdef USE_MAP
      vec2 tc = floor(vMapUv * ${tiles.toFixed(1)});
      float th = fract(sin(dot(tc, vec2(12.9898, 78.233))) * 43758.5453);
      diffuseColor.rgb *= 0.72 + 0.5 * th;
      #endif
      float moss = smoothstep(0.58, 0.82, n2 * 0.7 + n3 * 0.35 + n1 * 0.2);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.16, 0.17, 0.07) * (0.7 + n3 * 0.6), moss * 0.55);` : `
      diffuseColor.rgb *= mix(0.86, 1.08, n3);`}
    }`,
  }, key);
}

// ---- the town ----------------------------------------------------------------------------------
/// opts: art (from loadTownArt), tier ("high" | "phone"), landmark (block number), sunAzimuth
/// (compass degrees the sun stands in), centre ([x, y] the town is grown round).
export function buildTown(scene, opts = {}) {
  const art = opts.art || {}, phone = opts.tier === "phone";
  const half = scene.half, root = new THREE.Group(), r = rng(21);
  const landmark = opts.landmark ?? pickLandmark(scene, opts.centre || [0, 0]);
  const sunAz = opts.sunAzimuth ?? 235, sunEl = opts.sunElevation ?? LIGHT.elevation;
  const sunDir = new THREE.Vector3(Math.sin(rad(sunAz)) * Math.cos(rad(sunEl)), Math.sin(rad(sunEl)), -Math.cos(rad(sunAz)) * Math.cos(rad(sunEl))).normalize();
  const stats = { buildings: 0, trees: 0, clutter: 0 };
  const noiseTex = tex(noiseCanvas(), { srgb: false, aniso: 1 });

  // What stands where, a cell a metre: 1 house, 2 road, 3 water. Clutter keeps off all three.
  const occ = new Grid(half), houses = new Grid(half), extraTrees = [], bushes = [];

  // ---- materials ----
  const srgbTex = (k, rep = true) => (art[k] ? tex(art[k], { repeat: rep }) : null);
  const linTex = (k) => (art[k] ? tex(art[k], { srgb: false }) : null);
  const wallMat = {};
  for (const kind of ["timber", "stone", "plank"]) {
    wallMat[kind] = weathered(new THREE.MeshStandardMaterial({ map: tex(wallCanvas(kind, art)), vertexColors: true, roughness: 0.93 }), noiseTex, { key: "wall" });
  }
  const roofMat = {
    clay: weathered(new THREE.MeshStandardMaterial({ map: srgbTex("clay"), normalMap: linTex("clayN"), normalScale: new THREE.Vector2(2.2, 2.2), vertexColors: true, roughness: 0.78 }), noiseTex, { roof: true, tiles: 8, key: "clay" }),
    slate: weathered(new THREE.MeshStandardMaterial({ map: srgbTex("slate"), normalMap: linTex("slateN"), normalScale: new THREE.Vector2(1.1, 1.1), vertexColors: true, roughness: 0.7 }), noiseTex, { roof: true, tiles: 24, key: "slate" }),
  };
  const trimMat = weathered(new THREE.MeshStandardMaterial({ map: tex(trimCanvas(art)), vertexColors: true, roughness: 0.9 }), noiseTex, { key: "trim" });
  const stoneMat = weathered(new THREE.MeshStandardMaterial({ map: srgbTex("stone"), vertexColors: true, roughness: 0.95 }), noiseTex, { key: "stone" });
  const T = { timber: new Tris(), stone: new Tris(), plank: new Tris(), clay: new Tris(), slate: new Tris(), trim: new Tris(), masonry: new Tris() };

  const WALL_W = 6.4, STOREY = 3.2;
  const plaster = [0xf1e6cf, 0xe8d6b4, 0xefe9dc, 0xdcc6a0, 0xe6d2c0, 0xd6cdb8].map((h) => lin(h, 1.0));
  const stoneTint = [0xffffff, 0xe8dccb, 0xd0c8bc, 0xf0e0c8].map((h) => lin(h));
  const plankTint = [0xffffff, 0xd8c4ac, 0xb8a894].map((h) => lin(h));
  const clayTint = [[1.35, 1.1, 0.9], [1.25, 1.08, 0.95], [1.1, 0.92, 0.8], [1.45, 1.08, 0.82], [0.95, 0.85, 0.75], [1.3, 1.0, 0.85]];
  const slateTint = [[1, 1, 1], [0.82, 0.84, 0.88], [0.72, 0.7, 0.68], [0.95, 0.9, 0.84]];
  const pick = (list, v) => list[Math.floor(v * list.length) % list.length];

  /// Wall faces round a footprint ring, from the ground to `eave`.
  function walls(ring, eave, kind, tint, phase = 0) {
    const n = ring.length - 1, sign = ringArea(ring) > 0 ? 1 : -1, out = T[kind];
    let along = phase;
    for (let i = 0; i < n; i++) {
      const [ax, ay] = ring[i], [bx, by] = ring[i + 1], len = Math.hypot(bx - ax, by - ay);
      if (len < 0.1) continue;
      const nx = ((by - ay) / len) * sign, ny = (-(bx - ax) / len) * sign;
      const u0 = along / WALL_W, u1 = (along + len) / WALL_W, v0 = 1 - eave / STOREY;
      const foot = mul3(tint, 0.52), top = mul3(tint, 0.9);
      out.quad(P(ax, ay, 0), P(bx, by, 0), P(bx, by, eave), P(ax, ay, eave), [nx, 0, -ny], [u0, v0], [u1, v0], [u1, 1], [u0, 1], foot, foot, top, top);
      // A plinth of rough stone, so walls do not stand on the mud like paper.
      if (kind !== "stone") T.masonry.quad(P(ax + nx * 0.06, ay + ny * 0.06, 0), P(bx + nx * 0.06, by + ny * 0.06, 0), P(bx + nx * 0.06, by + ny * 0.06, 0.55), P(ax + nx * 0.06, ay + ny * 0.06, 0.55), [nx, 0, -ny], [along / 2, 0], [(along + len) / 2, 0], [(along + len) / 2, 0.27], [along / 2, 0.27], lin(0x7a7064), lin(0x7a7064), lin(0xa09484), lin(0xa09484));
      along += len;
    }
  }

  /// A pitched roof over a rectangle. c centre, u long axis, a/b half length/width.
  function roof(o) {
    const [cx, cy] = o.c, [ux, uy] = o.u, vx = -uy, vy = ux;
    const at = (s, t, h) => P(cx + ux * s + vx * t, cy + uy * s + vy * t, h);
    const out = T[o.mat], lap = o.mat === "clay" ? 2.6 : 2.2;
    const R = o.eave + o.rise, oe = o.oe ?? 0.5, og = o.og ?? 0.3;
    const E = o.eave - (o.rise * oe) / o.b, B = o.b + oe, A = o.a + og;
    const slope = Math.hypot(B, R - E), low = mul3(o.tint, 0.82), high = o.tint;
    const ridgeA = o.hip ? Math.max(0, A - B) : A;
    for (const side of [1, -1]) {
      out.quad(at(-A, side * B, E), at(A, side * B, E), at(ridgeA, 0, R), at(-ridgeA, 0, R), null,
        [-A / lap, 0], [A / lap, 0], [ridgeA / lap, slope / lap], [-ridgeA / lap, slope / lap], low, low, high, high);
      // The eave board.
      T.trim.quad(at(-A, side * B, E), at(A, side * B, E), at(A, side * B, E - 0.22), at(-A, side * B, E - 0.22), [vx * side, 0, -vy * side], [0, 0], [2 * A / 1.5, 0], [2 * A / 1.5, 0.15], [0, 0.15], lin(0x5a4636));
    }
    if (o.hip) {
      const sl = Math.hypot(A - ridgeA, R - E);
      for (const end of [1, -1]) out.tri(at(end * A, -B, E), at(end * A, B, E), at(end * ridgeA, 0, R), null, [-B / lap, 0], [B / lap, 0], [0, sl / lap], low, low, high);
    } else {
      for (const end of [1, -1]) {
        // The gable: wall up into the point of the roof, then a barge board along the edge.
        const wt = T[o.wall], s = end * o.a, gv = 1;
        wt.tri(at(s, -o.b, o.eave), at(s, o.b, o.eave), at(s, 0, R - 0.05), [ux * end, 0, -uy * end], [0, gv], [(2 * o.b) / WALL_W, gv], [o.b / WALL_W, gv + (R - o.eave) / STOREY], o.gable, o.gable, mul3(o.gable, 1.05));
        for (const side of [1, -1]) T.trim.quad(at(end * A, side * B, E), at(end * A, 0, R), at(end * A, 0, R - 0.25), at(end * A, side * B, E - 0.25), [ux * end, 0, -uy * end], [0, 0], [1, 0], [1, 0.1], [0, 0.1], lin(0x4a3a2c));
      }
    }
    // The ridge: a row of capping tiles.
    if (ridgeA > 0.3) {
      const cap = mul3(o.tint, 0.7);
      for (const side of [1, -1]) out.quad(at(-ridgeA - 0.05, 0, R + 0.12), at(ridgeA + 0.05, 0, R + 0.12), at(ridgeA + 0.05, side * 0.22, R - 0.06), at(-ridgeA - 0.05, side * 0.22, R - 0.06), null, [0, 0.1], [2 * ridgeA / lap, 0.1], [2 * ridgeA / lap, 0.18], [0, 0.18], cap);
    }
    // Dormers: small gabled windows standing out of the slope.
    const hAt = (t) => R - ((R - o.eave) * t) / o.b;          // roof height at distance t from the ridge
    for (const d of o.dormers || []) {
      const { s: s0, side } = d, w = 0.75, tf = o.b * 0.72, y0 = hAt(tf) - 0.1, y1 = y0 + 1.15, yp = y1 + 0.62;
      if (yp > R - 0.3) continue;
      const tb = ((R - yp) * o.b) / (R - o.eave), t1 = ((R - y1) * o.b) / (R - o.eave);
      const q = (s, t, h) => at(s0 + s, side * t, h);
      const face = mix3(o.gable, [0.3, 0.25, 0.2], 0.25);
      T.trim.quad(q(-w, tf, y0), q(w, tf, y0), q(w, tf, y1), q(-w, tf, y1), [vx * side, 0, -vy * side], [0, 0], [1, 0], [1, 0.7], [0, 0.7], face);
      T.trim.tri(q(-w, tf, y1), q(w, tf, y1), q(0, tf, yp), [vx * side, 0, -vy * side], [0, 0], [1, 0], [0.5, 0.4], face);
      T.trim.quad(q(-w * 0.55, tf + 0.02, y0 + 0.2), q(w * 0.55, tf + 0.02, y0 + 0.2), q(w * 0.55, tf + 0.02, y1 - 0.15), q(-w * 0.55, tf + 0.02, y1 - 0.15), [vx * side, 0, -vy * side], [0, 0], [0.1, 0], [0.1, 0.1], [0, 0.1], lin(0x14100d));
      for (const e of [1, -1]) T.trim.tri(q(e * w, tf, y0), q(e * w, tf, y1), q(e * w, t1, y1), [ux * e, 0, -uy * e], [0, 0], [0, 0.5], [0.8, 0.5], mul3(face, 0.8));
      for (const e of [1, -1]) out.quad(q(e * (w + 0.18), tf + 0.18, y1 - 0.1), q(0, tf + 0.18, yp + 0.04), q(0, tb, yp + 0.04), q(e * (w + 0.18), tb, y1 - 0.1), null, [0, 0], [0.4, 0], [0.4, 0.6], [0, 0.6], mul3(o.tint, 0.92));
    }
    // Chimneys.
    for (const ch of o.chimneys || []) {
      const t = ch.t, h0 = hAt(Math.abs(t)) - 0.6, h1 = R + 0.9 + ch.up;
      const x = cx + ux * ch.s + vx * t, y = cy + uy * ch.s + vy * t;
      T.masonry.box(x, y, h0, h1, 0.42, 0.34, Math.atan2(uy, ux), lin(0xb4a896), lin(0x3a3430), 1.6);
      T.masonry.box(x, y, h1, h1 + 0.14, 0.5, 0.42, Math.atan2(uy, ux), lin(0x8a8070), lin(0x26221e), 1.6);
    }
  }

  // ---- roads and water claim their ground ----
  for (const l of scene.lines) occ.stroke(l.p, l.k === "trail" ? l.w / 2 + 0.3 : l.w / 2 + 0.8);
  for (const l of scene.waterLines || []) occ.stroke(l.p, l.w / 2 + 1.2);
  for (const p of [...scene.water, ...scene.pools]) occ.fill(p);

  // ---- houses ----
  // Real heights are squeezed to an old town's one and a half to two and a half storeys.
  const eaveOf = (w) => (w.s ? 2.7 : clamp(0.5 + (w.h >= 9 ? 2.4 : w.h >= 6.4 ? 1.9 : 1.5) * 2.75 + (hash(w.g * 3.1) - 0.5) * 0.7 + (w.h % 1) * 0.3, 3.4, 7.6));
  const roofsByG = new Map();
  for (const f of scene.roofs) { if (!roofsByG.has(f.g)) roofsByG.set(f.g, []); roofsByG.get(f.g).push(f); }
  const pitchOf = (g, mat) => rad((mat === "slate" ? 54 : 50) + hash(g * 5.3) * 8);

  scene.walls.forEach((w, wi) => {
    const ring = w.p, group = Math.floor(w.g / 64);
    occ.fill([ring.slice(0, -1)]); houses.fill([ring.slice(0, -1)]);
    if (group === landmark) return;
    stats.buildings++;
    let eave = eaveOf(w);
    const kind = w.s ? "plank" : hash(group * 1.7 + 0.3) < 0.62 ? "timber" : hash(group * 2.9) < 0.6 ? "stone" : "plank";
    const tint = kind === "timber" ? pick(plaster, hash(w.g * 0.37 + group)) : kind === "stone" ? pick(stoneTint, hash(w.g)) : pick(plankTint, hash(w.g));
    const mat = hash(group * 4.1 + 0.7) < 0.3 !== hash(w.g * 9.7) < 0.12 ? "slate" : "clay";
    const rtint = mat === "clay" ? pick(clayTint, hash(w.g * 2.3 + 0.1)) : pick(slateTint, hash(w.g * 2.3 + 0.1));
    const mine = roofsByG.get(w.g);
    const rects = [];
    let lift = 0;
    if (mine && mine.length) {
      for (const f of mine) {
        // Some houses in a row turn their gable to the street, and stand a little taller.
        if (f.row && f.a > 1.8 && f.a < 4.6 && hash(w.g * 6.1 + 0.4) < 0.38) { rects.push({ c: f.c, u: [-f.u[1], f.u[0]], a: f.b, b: f.a, row: true, front: true }); lift = 0.9; }
        else rects.push({ c: f.c, u: f.u, a: f.a, b: f.b, row: !!f.row });
      }
    } else {
      for (const q of footprintRects(ring)) rects.push(q);
    }
    eave += lift;
    walls(ring, eave, kind, tint, hash(w.g) * WALL_W);
    let covered = 0;
    for (const q of rects) {
      covered += 4 * q.a * q.b;
      // Wide blocks get several ridges side by side rather than one roof as tall as a church.
      const strips = q.b > 6.5 ? Math.ceil(q.b / 5) : 1;
      for (let k = 0; k < strips; k++) {
        const b = q.b / strips, off = -q.b + b * (2 * k + 1);
        const c = [q.c[0] - q.u[1] * off, q.c[1] + q.u[0] * off];
        const pitch = pitchOf(w.g + k, mat), rise = Math.min(b * Math.tan(pitch), 7.5);
        const seed = w.g * 7.7 + k;
        const hip = !q.row && strips === 1 && hash(seed * 1.3) < 0.32 && q.a < b * 2.4;
        const dormers = [];
        if (q.a > 3.2 && b > 2.6 && hash(seed * 2.1) < (q.row ? 0.42 : 0.55)) {
          const n = q.a > 7 ? 2 : 1, side = hash(seed * 3.3) < 0.5 ? 1 : -1;
          for (let i = 0; i < n; i++) dormers.push({ s: n === 1 ? (hash(seed * 4.4) - 0.5) * q.a * 0.6 : (i ? 1 : -1) * q.a * 0.45, side });
          if (hash(seed * 5.5) < 0.3) dormers.push({ s: (hash(seed * 6.6) - 0.5) * q.a * 0.5, side: -side });
        }
        const chimneys = [];
        if (q.row) { if (hash(seed * 8.8) < 0.65) chimneys.push({ s: (hash(seed * 9.1) < 0.5 ? 1 : -1) * (q.a - 0.35), t: 0, up: hash(seed) * 0.6 }); }
        else if (hash(seed * 8.8) < 0.7 && q.a > 2.5) chimneys.push({ s: (hash(seed * 9.1) - 0.5) * q.a * 1.2, t: (hash(seed * 9.9) - 0.5) * b * 0.7, up: hash(seed) * 0.8 });
        roof({ c, u: q.u, a: q.a, b, eave, rise, hip, mat, tint: rtint, wall: kind, gable: mul3(tint, 0.95), oe: q.front ? 0.05 : 0.5, og: q.front ? 0.45 : q.row ? 0.04 : 0.32, dormers: q.front ? [] : dormers, chimneys });
      }
    }
    // Footprints the roofs do not wholly cover get a low lid, so nothing shows inside.
    if (!mine || covered < Math.abs(ringArea(ring)) * 0.98) lid(ring, eave + 0.05, mat === "clay" ? lin(0x6a4630) : lin(0x4a4a4c));
  });

  // ---- sheds, barns and workshops in the yards ----
  // The map knows the houses; an old town also had outbuildings in every yard. They go on
  // free ground near houses, turned like the nearest roof, by hash.
  {
    const turnAt = new Map(), cellT = 12;
    for (const f of scene.roofs) turnAt.set(`${Math.floor(f.c[0] / cellT)}:${Math.floor(f.c[1] / cellT)}`, Math.atan2(f.u[1], f.u[0]));
    const turnNear = (x, y) => {
      const i = Math.floor(x / cellT), j = Math.floor(y / cellT);
      for (let d = 0; d < 3; d++) for (let a = -d; a <= d; a++) for (let b = -d; b <= d; b++) { const t = turnAt.get(`${i + a}:${j + b}`); if (t !== undefined) return t; }
      return null;
    };
    const wood = new Grid(half); for (const p of scene.wood) wood.fill(p);
    const yardNear = new Grid(half); for (const w of scene.walls) yardNear.stroke(w.p, 16, true);
    const cap = phone ? 300 : 650, step = 6, q = rng(55), spots = [];
    for (let gx = -half + 8; gx < half - 8; gx += step) for (let gy = -half + 8; gy < half - 8; gy += step) spots.push([gx + (q() - 0.5) * 3, gy + (q() - 0.5) * 3, q()]);
    spots.sort((a, b) => a[2] - b[2]);
    let made = 0;
    for (const [x, y] of spots) {
      if (made >= cap) break;
      const roll = q();
      if (!yardNear.at(x, y) || wood.at(x, y) || occ.at(x, y)) continue;
      if (roll > 0.5) { if (roll > 0.84 && !occ.at(x + 2, y) && !occ.at(x - 2, y)) extraTrees.push([x, y, 4.5 + q() * 3.5, 1]); else if (roll > 0.7) bushes.push([x, y, 0.9 + q() * 1.4]); continue; }
      const ang = turnNear(x, y) ?? q() * Math.PI, ux = Math.cos(ang), uy = Math.sin(ang);
      const a = 1.6 + q() * 2.6, b = 1.4 + q() * 1.3;
      let ok = true;
      for (let s = -a - 1; s <= a + 1 && ok; s += 1) for (let t = -b - 1; t <= b + 1 && ok; t += 1) if (occ.at(x + ux * s - uy * t, y + uy * s + ux * t)) ok = false;
      if (!ok) continue;
      const ring = [[-a, -b], [a, -b], [a, b], [-a, b], [-a, -b]].map(([s, t]) => [x + ux * s - uy * t, y + uy * s + ux * t]);
      occ.fill([ring.slice(0, -1)]); houses.fill([ring.slice(0, -1)]);
      const seed = x * 3.7 + y * 1.3, kind = hash(seed) < 0.6 ? "plank" : hash(seed * 1.9) < 0.6 ? "timber" : "stone";
      const tint = kind === "timber" ? pick(plaster, hash(seed * 2.2)) : kind === "stone" ? pick(stoneTint, hash(seed)) : pick(plankTint, hash(seed * 3.1));
      const mat = hash(seed * 4.4) < 0.25 ? "slate" : "clay", eave = 2.3 + q() * 1.1;
      walls(ring, eave, kind, tint, 0);
      roof({ c: [x, y], u: [ux, uy], a, b, eave, rise: b * Math.tan(rad(46 + q() * 10)), hip: q() < 0.2, mat, tint: mat === "clay" ? pick(clayTint, q()) : pick(slateTint, q()), wall: kind, gable: tint, oe: 0.35, og: 0.25, chimneys: q() < 0.2 ? [{ s: a * 0.5, t: 0, up: 0 }] : [] });
      made++;
    }
    stats.sheds = made;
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

  // ---- the church ----
  let church = null;
  {
    const fr = landmark >= 0 ? landmarkRect(scene, landmark) : null;
    if (fr) church = buildChurch(fr, landmark);
  }
  function buildChurch(fr, g) {
    const [ux, uy] = fr.u, vx = -uy, vy = ux;
    const a = Math.min(fr.a, 24), b = clamp(fr.b, 5.5, 8);
    const side = clamp(b * 1.45, 7.5, 10.5);
    // Nave and tower share the long axis: tower at the +u end, chancel at the other.
    const sTower = a - side / 2, naveA = (2 * a - side) / 2 - 0.5, sNave = -a + naveA;
    const C = (s, t) => [fr.c[0] + ux * s + vx * t, fr.c[1] + uy * s + vy * t];
    const box = (s0, s1, t0, t1, h0, h1, out = T.masonry, tint = lin(0xd8cfc0)) => {
      const ring = [C(s0, t0), C(s1, t0), C(s1, t1), C(s0, t1), C(s0, t0)];
      const sign = ringArea(ring) > 0 ? 1 : -1;
      for (let i = 0; i < 4; i++) {
        const [ax, ay] = ring[i], [bx, by] = ring[i + 1], len = Math.hypot(bx - ax, by - ay);
        const nx = ((by - ay) / len) * sign, ny = (-(bx - ax) / len) * sign;
        out.quad(P(ax, ay, h0), P(bx, by, h0), P(bx, by, h1), P(ax, ay, h1), [nx, 0, -ny], [0, h0 / 3], [len / 3, h0 / 3], [len / 3, h1 / 3], [0, h1 / 3], mul3(tint, 0.6), mul3(tint, 0.6), tint, tint);
      }
      out.quad(P(...ring[0], h1), P(...ring[1], h1), P(...ring[2], h1), P(...ring[3], h1), [0, 1, 0], [0, 0], [1, 0], [1, 1], [0, 1], mul3(tint, 0.7));
    };
    const stone = lin(0xf2e6d2);
    // Nave.
    const naveEave = 10.5;
    box(sNave - naveA, sNave + naveA, -b, b, 0, naveEave, T.masonry, stone);
    // Tall pointed windows between the buttresses.
    for (let s = sNave - naveA + 4.8; s < sNave + naveA - 2; s += 4.6) for (const side of [-1, 1]) {
      const L = (ds, h) => { const [x, y] = C(s + ds, side * (b + 0.04)); return P(x, y, h); }, n = [vx * side, 0, -vy * side];
      T.trim.quad(L(-0.6, 3), L(0.6, 3), L(0.6, 7.6), L(-0.6, 7.6), n, [0, 0], [0.1, 0], [0.1, 0.1], [0, 0.1], lin(0x16120f));
      T.trim.tri(L(-0.6, 7.6), L(0.6, 7.6), L(0, 8.6), n, [0, 0], [0.1, 0], [0, 0.1], lin(0x16120f));
    }
    roof({ c: C(sNave, 0), u: fr.u, a: naveA, b, eave: naveEave, rise: Math.min(b * Math.tan(rad(56)), 11), hip: false, mat: "slate", tint: [0.78, 0.78, 0.8], wall: "stone", gable: stone, oe: 0.4, og: 0.3, dormers: [{ s: -naveA * 0.45, side: 1 }, { s: naveA * 0.3, side: 1 }, { s: -naveA * 0.1, side: -1 }] });
    // Buttresses along both sides.
    for (let s = sNave - naveA + 2.5; s < sNave + naveA - 1.5; s += 4.6) for (const t of [-b - 0.45, b + 0.45]) box(s - 0.4, s + 0.4, t - 0.45, t + 0.45, 0, 7.5 + hash(s) * 0.6);
    // Chancel, lower and narrower, at the far end.
    const chA = 3.2, chB = b * 0.72, sCh = sNave - naveA - chA + 0.2;
    box(sCh - chA, sCh + chA, -chB, chB, 0, 7.5, T.masonry, stone);
    roof({ c: C(sCh, 0), u: fr.u, a: chA, b: chB, eave: 7.5, rise: chB * Math.tan(rad(54)), hip: true, mat: "slate", tint: [0.74, 0.74, 0.76], wall: "stone", gable: stone, oe: 0.35, og: 0.2 });
    // A porch on one side.
    const sp = sNave + naveA * 0.2;
    box(sp - 1.8, sp + 1.8, b, b + 3.6, 0, 3.6, T.masonry, stone);
    roof({ c: C(sp, b + 1.9), u: [vx, vy], a: 1.9, b: 1.8, eave: 3.6, rise: 2.4, hip: false, mat: "slate", tint: [0.78, 0.78, 0.8], wall: "stone", gable: stone, oe: 0.3, og: 0.3 });
    // The tower: a tall shaft, a belfry stage with openings, pinnacles, and a tiled spire.
    const hs = side / 2, H1 = 21, H2 = 31;
    box(sTower - hs, sTower + hs, -hs, hs, 0, H1, T.masonry, stone);
    box(sTower - hs * 0.92, sTower + hs * 0.92, -hs * 0.92, hs * 0.92, H1, H2, T.masonry, mul3(stone, 0.95));
    box(sTower - hs - 0.25, sTower + hs + 0.25, -hs - 0.25, hs + 0.25, H1 - 0.6, H1, T.masonry, lin(0xb0a490));
    box(sTower - hs * 0.92 - 0.3, sTower + hs * 0.92 + 0.3, -hs * 0.92 - 0.3, hs * 0.92 + 0.3, H2, H2 + 0.7, T.masonry, lin(0xb0a490));
    // Corner buttresses up the shaft.
    for (const es of [-1, 1]) for (const et of [-1, 1]) box(sTower + es * hs - 0.6, sTower + es * hs + 0.6, et * hs - 0.6, et * hs + 0.6, 0, H1 - 3, T.masonry, mul3(stone, 0.9));
    // Belfry openings: tall dark louvred arches, two to a face.
    const dark = lin(0x120f0c), hb = hs * 0.92 + 0.03;
    for (let f = 0; f < 4; f++) {
      const ang = (f * Math.PI) / 2, cs = Math.cos(ang), sn = Math.sin(ang);
      for (const k of [-0.42, 0.42]) {
        const L = (s, t, h) => { const S = sTower + cs * hb - sn * (k * hb + t), Tt = sn * hb + cs * (k * hb + t); const [x, y] = C(S, Tt); return P(x, y, h); };
        const n = [ux * cs - vx * sn, 0, -(uy * cs - vy * sn)];
        T.trim.quad(L(0, -0.55, H1 + 3), L(0, 0.55, H1 + 3), L(0, 0.55, H1 + 7.4), L(0, -0.55, H1 + 7.4), n, [0, 0], [0.1, 0], [0.1, 0.1], [0, 0.1], dark);
        T.trim.tri(L(0, -0.55, H1 + 7.4), L(0, 0.55, H1 + 7.4), L(0, 0, H1 + 8.1), n, [0, 0], [0.1, 0], [0, 0.1], dark);
      }
      // A clock face and a lower lancet.
      const L2 = (t, h) => { const S = sTower + cs * (hs + 0.03) - sn * t, Tt = sn * (hs + 0.03) + cs * t; const [x, y] = C(S, Tt); return P(x, y, h); };
      const n2 = [ux * cs - vx * sn, 0, -(uy * cs - vy * sn)];
      T.trim.quad(L2(-0.45, 9), L2(0.45, 9), L2(0.45, 13), L2(-0.45, 13), n2, [0, 0], [0.1, 0], [0.1, 0.1], [0, 0.1], dark);
    }
    // Pinnacles at the four corners.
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
    const [tx, ty] = C(sTower, 0), spireH = side * 2.35;
    spire(tx, ty, H2 + 0.6, H2 + 0.6 + spireH, hs * 1.0, 8, "clay", [1.6, 1.12, 0.82]);
    // Small dormer-lucarnes on the spire's cardinal faces.
    for (let f = 0; f < 4; f++) {
      const ang = (f * Math.PI) / 2 + Math.atan2(uy, ux), cs = Math.cos(ang), sn = Math.sin(ang), d = hs * 0.62, h0 = H2 + 0.6 + spireH * 0.28;
      const L = (dd, t, h) => P(tx + cs * dd - sn * t, ty + sn * dd + cs * t, h);
      T.trim.quad(L(d, -0.5, h0), L(d, 0.5, h0), L(d, 0.5, h0 + 1.3), L(d, -0.5, h0 + 1.3), [cs, 0, -sn], [0, 0], [0.1, 0], [0.1, 0.1], [0, 0.1], lin(0x15110e));
      for (const e of [1, -1]) T.clay.quad(L(d + 0.3, e * 0.7, h0 + 1.2), L(d + 0.3, 0, h0 + 1.9), L(d - 0.9, 0, h0 + 1.9), L(d - 0.9, e * 0.7, h0 + 1.2), null, [0, 0], [0.3, 0], [0.3, 0.4], [0, 0.4], [1, 0.9, 0.8]);
    }
    // A cross of iron at the top.
    T.trim.box(tx, ty, H2 + 0.6 + spireH, H2 + 2.4 + spireH, 0.06, 0.06, 0, lin(0x2a2622));
    // The churchyard is trodden earth, kept clear of clutter.
    const yard = [C(-a - 6, -b - 6), C(a + 4, -b - 6), C(a + 4, b + 6), C(-a - 6, b + 6)];
    return { centre: C(sTower, 0), top: H2 + 0.6 + spireH, yard, ring: [C(-a - 7, -b - 2), C(a, -b - 2), C(a, b + 4), C(-a - 7, b + 4)] };
  }

  for (const [k, out] of Object.entries(T)) {
    if (!out.count) continue;
    const m = out.mesh(k in wallMat ? wallMat[k] : k in roofMat ? roofMat[k] : k === "trim" ? trimMat : stoneMat);
    root.add(m);
  }

  if (church) occ.fill([church.yard]);

  // ---- trees ----
  const allTrees = scene.trees.concat(extraTrees);
  const trees = buildTrees(allTrees, { phone, r, noiseTex, sunDir, bushes });
  root.add(trees.group);
  stats.trees = trees.count;

  // ---- clutter ----
  const clutter = buildClutter(scene, { occ, houses, r, art, noiseTex, church, phone, half });
  root.add(clutter.group);
  stats.clutter = clutter.count;

  // ---- the ground ----
  const ground = buildGround(scene, { art, size: opts.groundSize || (phone ? 2048 : 4096), noiseTex, church, blots: clutter.blots, trees: allTrees, half });
  root.add(ground.mesh, ground.far);
  if (ground.water) root.add(ground.water);

  // ---- light and air ----
  const sun = new THREE.DirectionalLight(LIGHT.sun, LIGHT.sunPower);
  sun.castShadow = true;
  const ss = opts.shadowSize || (phone ? 2048 : 4096);
  sun.shadow.mapSize.set(ss, ss);
  sun.shadow.bias = -0.0003; sun.shadow.normalBias = 0.25;
  sun.shadow.camera.near = 1; sun.shadow.camera.far = 1400;
  root.add(sun, sun.target);
  const sky = tex(skyCanvas(sunAz, sunEl), { repeat: false, aniso: 1 });
  sky.mapping = THREE.EquirectangularReflectionMapping;

  // The shadow covers what the camera sees, a little more, and moves in whole texels so its
  // edges do not crawl as the view slides.
  let fit = null;
  const ray = new THREE.Raycaster(), plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), hit = new THREE.Vector3();
  function fitShadow(camera) {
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
    if (fit && Math.hypot(fit.x - cxw, fit.z - czw) < fit.R * 0.22 && R < fit.R * 1.0 && R > fit.R * 0.6) return false;
    R = Math.ceil(R / 20) * 20;
    const step = (2 * R) / ss, snap = (v) => Math.round(v / step) * step;
    fit = { x: snap(cxw), z: snap(czw), R };
    const sc = sun.shadow.camera;
    sc.left = -R; sc.right = R; sc.top = R; sc.bottom = -R; sc.updateProjectionMatrix();
    sun.target.position.set(fit.x, 0, fit.z);
    sun.position.copy(sun.target.position).addScaledVector(sunDir, 600);
    sun.target.updateMatrixWorld(); sun.updateMatrixWorld();
    return true;
  }

  return {
    root, sun, sunDir, sky, stats, church,
    fog: new THREE.FogExp2(LIGHT.fog, LIGHT.fogDensity),
    background: new THREE.Color(LIGHT.fog),
    /// Call before drawing: chooses tree detail by distance. Returns true when the shadows
    /// must be drawn again.
    update(camera) { trees.lod(camera); return fitShadow(camera); },
    materials: [trees.material],
  };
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

// ---- trees ---------------------------------------------------------------------------------------
/// A crown of leaves as a cluster of lumps, shaded as one rounded mass, on a short trunk.
function crown(seed, lumps, detail) {
  const q = rng(seed), parts = [], centres = [];
  for (let i = 0; i < lumps; i++) {
    const g = new THREE.IcosahedronGeometry(1, detail);
    const p = g.getAttribute("position");
    for (let j = 0; j < p.count; j++) {
      const x = p.getX(j), y = p.getY(j), z = p.getZ(j);
      const s = 1 + 0.13 * Math.sin(x * 5.1 + seed + i) * Math.sin(y * 4.3 + i * 2.0) + 0.08 * Math.sin(z * 7.3 + seed * 3.0);
      p.setXYZ(j, x * s, y * s * 0.9, z * s);
    }
    const main = i === 0, R = main ? 0.4 : 0.22 + q() * 0.12, a = q() * 6.3, up = main ? 0 : (q() - 0.3) * 0.5;
    const d = main ? 0 : 0.26 + q() * 0.14;
    const c = [Math.cos(a) * d * Math.cos(up), 0.66 + Math.sin(up) * d * 0.9, Math.sin(a) * d * Math.cos(up)];
    g.scale(R, R, R); g.translate(...c);
    centres.push([...c, R]);
    g.deleteAttribute("uv");
    parts.push(g);
  }
  let g = mergeVertices(mergeGeometries(parts), 1e-4);
  g.computeVertexNormals();
  const p = g.getAttribute("position"), n = g.getAttribute("normal"), col = new Float32Array(p.count * 3);
  for (let j = 0; j < p.count; j++) {
    const x = p.getX(j), y = p.getY(j), z = p.getZ(j);
    // Shade as one mass: lean each lump's normal toward the crown's own roundness.
    const rx = x, ry = (y - 0.62) * 1.15, rz = z, rl = Math.hypot(rx, ry, rz) || 1;
    const nx = n.getX(j) * 0.5 + (rx / rl) * 0.5, ny = n.getY(j) * 0.5 + (ry / rl) * 0.5, nz = n.getZ(j) * 0.5 + (rz / rl) * 0.5, nl = Math.hypot(nx, ny, nz);
    n.setXYZ(j, nx / nl, ny / nl, nz / nl);
    // Darker deep inside and underneath.
    const outer = clamp((rl - 0.18) / 0.4, 0, 1), height = clamp((y - 0.3) / 0.65, 0, 1);
    const k = 0.26 + 0.74 * (0.55 * outer + 0.45 * height);
    col[j * 3] = col[j * 3 + 1] = col[j * 3 + 2] = k;
  }
  g.setAttribute("color", new THREE.BufferAttribute(col, 3));
  const trunk = new THREE.CylinderGeometry(0.035, 0.06, 0.5, 6, 1, true);
  trunk.translate(0, 0.25, 0); trunk.deleteAttribute("uv");
  const tc = new Float32Array(trunk.getAttribute("position").count * 3).fill(0.12);
  trunk.setAttribute("color", new THREE.BufferAttribute(tc, 3));
  const out = mergeGeometries([g, trunk]);
  g.dispose();
  return out;
}

function buildTrees(list0, { phone, r, noiseTex, sunDir, bushes = [] }) {
  const leaves = tex(leafCanvas(), { srgb: false, aniso: 4 });
  const U = {
    tNoise: { value: noiseTex }, tLeaf: { value: leaves }, uSunView: { value: new THREE.Vector3() },
    uSun: { value: new THREE.Color(LIGHT.sun) },
  };
  const mat = patch(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.92, envMapIntensity: 0.55 }), U, {
    head: "uniform sampler2D tNoise, tLeaf; uniform vec3 uSunView, uSun; float leafD;",
    map_fragment: `{
      vec3 bw = abs(normalize(vWorldN)); bw = pow(bw, vec3(4.0)); bw /= dot(bw, vec3(1.0));
      float a = texture2D(tLeaf, vWorld.yz / 5.5).r, b = texture2D(tLeaf, vWorld.xz / 5.5).r, c = texture2D(tLeaf, vWorld.xy / 5.5).r;
      leafD = a * bw.x + b * bw.y + c * bw.z;
      float big = texture2D(tNoise, vWorld.xz / 9.0).g;
      diffuseColor.rgb *= (0.42 + leafD * 1.05) * (0.8 + big * 0.4);
    }`,
    normal_fragment_maps: `{
      vec3 dpx = dFdx(-vViewPosition), dpy = dFdy(-vViewPosition);
      float hx = dFdx(leafD), hy = dFdy(leafD);
      vec3 r1 = cross(dpy, normal), r2 = cross(normal, dpx);
      float det = dot(dpx, r1);
      vec3 grad = sign(det) * (hx * r1 + hy * r2);
      normal = normalize(abs(det) * normal - grad * 0.7);
    }`,
    emissivemap_fragment: `{
      // Light coming through the leaves when the sun is behind them.
      vec3 V = normalize(vViewPosition);
      float back = pow(max(dot(-V, uSunView), 0.0), 3.0) * (1.0 - max(dot(normal, V), 0.0));
      totalEmissiveRadiance += uSun * diffuseColor.rgb * back * 0.9;
    }`,
  }, "crown");

  const kinds = phone
    ? [{ hi: crown(11, 6, 1), lo: crown(11, 5, 0) }, { hi: crown(23, 5, 1), lo: crown(23, 4, 0) }]
    : [{ hi: crown(11, 11, 1), lo: crown(11, 7, 0) }, { hi: crown(23, 9, 1), lo: crown(23, 6, 0) }, { hi: crown(37, 13, 1), lo: crown(37, 7, 0) }];
  const cell = 160, lots = new Map(), group = new THREE.Group();
  const leaf = [0x48632a, 0x52702c, 0x3e5a26, 0x5e7a30, 0x37522a, 0x667e34, 0x4a6a2e, 0x58682a].map((h) => new THREE.Color(h));
  for (const t of list0) {
    const k = Math.floor(r() * kinds.length), key = `${k}:${Math.floor(t[0] / cell)}:${Math.floor(t[1] / cell)}`;
    if (!lots.has(key)) lots.set(key, { k, list: [] });
    lots.get(key).list.push(t);
  }
  const dummy = new THREE.Object3D(), tint = new THREE.Color(), chunks = [];
  for (const { k, list } of lots.values()) {
    const hi = new THREE.InstancedMesh(kinds[k].hi, mat, list.length), lo = new THREE.InstancedMesh(kinds[k].lo, mat, list.length);
    list.forEach(([x, y, s, garden], i) => {
      const sc = s * (garden ? 1.55 : 1.3) * (0.9 + r() * 0.25);
      dummy.position.set(x, 0, -y); dummy.rotation.set((r() - 0.5) * 0.06, r() * 6.3, (r() - 0.5) * 0.06);
      dummy.scale.set(sc * (0.9 + r() * 0.25), sc * (0.85 + r() * 0.3), sc * (0.9 + r() * 0.25)); dummy.updateMatrix();
      hi.setMatrixAt(i, dummy.matrix);
      tint.copy(leaf[Math.floor(r() * leaf.length)]).multiplyScalar(0.85 + r() * 0.3);
      hi.setColorAt(i, tint);
    });
    lo.instanceMatrix = hi.instanceMatrix; lo.instanceColor = hi.instanceColor;
    for (const m of [hi, lo]) { m.castShadow = m.receiveShadow = true; m.computeBoundingSphere(); }
    lo.visible = false;
    group.add(hi, lo);
    chunks.push({ hi, lo, c: hi.boundingSphere.center.clone(), R: hi.boundingSphere.radius });
  }
  // Bushes and low growth: the same leaves, low and wide, no trunk to speak of.
  if (bushes.length) {
    const g = crown(51, phone ? 4 : 6, 1);
    g.translate(0, -0.42, 0);
    const m = new THREE.InstancedMesh(g, mat, bushes.length);
    bushes.forEach(([x, y, s], i) => {
      dummy.position.set(x, 0, -y); dummy.rotation.set(0, r() * 6.3, 0); dummy.scale.set(s * (1 + r() * 0.8), s * (0.6 + r() * 0.3), s * (1 + r() * 0.8)); dummy.updateMatrix();
      m.setMatrixAt(i, dummy.matrix); m.setColorAt(i, tint.copy(leaf[Math.floor(r() * leaf.length)]).multiplyScalar(0.7 + r() * 0.3));
    });
    m.castShadow = m.receiveShadow = true; m.computeBoundingSphere();
    group.add(m);
  }
  const near = phone ? 200 : 330;
  return {
    group, count: list0.length, material: mat,
    lod(camera) {
      for (const ch of chunks) {
        const d = Math.max(0, camera.position.distanceTo(ch.c) - ch.R * 0.7);
        ch.hi.visible = d < near; ch.lo.visible = !ch.hi.visible;
      }
      U.uSunView.value.copy(sunDir).transformDirection(camera.matrixWorldInverse);
    },
  };
}

// ---- clutter ---------------------------------------------------------------------------------------
function colored(g, col) {
  const n = g.getAttribute("position").count, c = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { c[i * 3] = col[0]; c[i * 3 + 1] = col[1]; c[i * 3 + 2] = col[2]; }
  g.setAttribute("color", new THREE.BufferAttribute(c, 3));
  return g.index ? g.toNonIndexed() : g;
}
function barrelGeo() {
  const g = new THREE.CylinderGeometry(0.32, 0.32, 0.92, 12, 4);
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

function buildClutter(scene, { occ, houses, r, art, noiseTex, church, phone }) {
  const woodTex = art.wood ? tex(art.wood) : null;
  const wood = weathered(new THREE.MeshStandardMaterial({ map: woodTex, vertexColors: true, roughness: 0.9 }), noiseTex, { key: "prop" });
  const rock = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95 });
  const kinds = {
    barrel: { geo: barrelGeo(), mat: wood, list: [], pal: [0xa07850, 0x8a6a48, 0xb08a60] },
    crate: { geo: crateGeo(), mat: wood, list: [], pal: [0xc8a478, 0xa88a64, 0xd8b88a] },
    cart: { geo: cartGeo(), mat: wood, list: [], pal: [0x9a7a58, 0x86684a] },
    woodpile: { geo: woodpileGeo(), mat: wood, list: [], pal: [0xb89068, 0xa07a54] },
    fence: { geo: fenceGeo(), mat: wood, list: [], pal: [0x8a7a64, 0x9a8468] },
    sack: { geo: sackGeo(), mat: rock, list: [], pal: [0xb8a888, 0xa89878, 0xc8b898] },
    rock: { geo: rockGeo(3), mat: rock, list: [], pal: [0x8a8478, 0x9c9488, 0x6c665e, 0xb0a898] },
    pebble: { geo: rockGeo(7), mat: rock, list: [], pal: [0xd8d0c0, 0xc4baa8, 0xe8e0d0] },
  };
  const free = (x, y, rad = 0.6) => !occ.at(x, y) && !occ.at(x + rad, y) && !occ.at(x - rad, y) && !occ.at(x, y + rad) && !occ.at(x, y - rad);
  const nearHouse = new Grid(scene.half);
  for (const w of scene.walls) nearHouse.stroke(w.p, 9, true);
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
        if (!near) { if (roll < 0.25) put("rock", x, y, r() * 6.3, 0.5 + r() * 0.7); else if (roll < 0.33) put("fence", x, y, ang + (r() - 0.5) * 0.2); continue; }
        if (roll < 0.06 && l.k !== "trail") put("cart", x, y, ang + (r() < 0.5 ? 0 : Math.PI) + (r() - 0.5) * 0.4);
        else if (roll < 0.32) { const n = 1 + Math.floor(r() * 4); for (let k = 0; k < n; k++) put("barrel", x + (r() - 0.5) * 1.6, y + (r() - 0.5) * 1.6, r() * 6.3, 0.9 + r() * 0.25); }
        else if (roll < 0.55) { const n = 1 + Math.floor(r() * 3); for (let k = 0; k < n; k++) { const cx = x + (r() - 0.5) * 1.8, cy = y + (r() - 0.5) * 1.8, a = ang + (r() - 0.5) * 0.6; put("crate", cx, cy, a, 0.85 + r() * 0.35); if (r() < 0.35) put("crate", cx, cy, a + (r() - 0.5) * 0.5, 0.75, 0.7); } }
        else if (roll < 0.68) put("woodpile", x, y, ang + (r() - 0.5) * 0.3, 0.9 + r() * 0.3);
        else if (roll < 0.8) { const n = 2 + Math.floor(r() * 4); for (let k = 0; k < n; k++) put("sack", x + (r() - 0.5) * 1.4, y + (r() - 0.5) * 1.4, r() * 6.3, 0.9 + r() * 0.3); }
        else if (roll < 0.92) put("fence", x, y, ang + (r() - 0.5) * 0.15);
        else put("rock", x, y, r() * 6.3, 0.6 + r() * 0.6);
      }
      carry = 0;
    }
  }
  // Stones and bits dropped in the mud of every lane, as small pale flecks from above.
  for (const l of scene.lines) {
    for (let i = 0; i < l.p.length - 1; i++) {
      const [ax, ay] = l.p[i], [bx, by] = l.p[i + 1], len = Math.hypot(bx - ax, by - ay);
      const dx = (bx - ax) / len, dy = (by - ay) / len;
      for (let d = r() * 2; d < len; d += (phone ? 2.6 : 1.5) + r() * 2) {
        const off = (r() - 0.5) * (l.w + 4);
        const x = ax + dx * d - dy * off, y = ay + dy * d + dx * off;
        if (houses.at(x, y) || (church && insideRing(church.yard, x, y))) continue;
        put("pebble", x, y, r() * 6.3, 0.22 + r() * 0.4);
      }
    }
  }
  // And in the yards: stones, odd crates and barrels left about.
  {
    const q = rng(91), n = phone ? 2500 : 6000;
    for (let i = 0; i < n; i++) {
      const x = (q() - 0.5) * 2 * scene.half, y = (q() - 0.5) * 2 * scene.half;
      if (!nearHouse.at(x, y) || occ.at(x, y)) continue;
      const roll = q();
      if (roll < 0.7) put("pebble", x, y, q() * 6.3, 0.25 + q() * 0.45);
      else if (roll < 0.82) put("rock", x, y, q() * 6.3, 0.4 + q() * 0.5);
      else if (roll < 0.9) put("barrel", x, y, q() * 6.3, 0.9 + q() * 0.2);
      else if (roll < 0.96) put("crate", x, y, q() * 6.3, 0.8 + q() * 0.3);
      else put("sack", x, y, q() * 6.3, 1);
    }
  }
  const group = new THREE.Group(), dummy = new THREE.Object3D(), tint = new THREE.Color(), blots = [];
  let count = 0;
  for (const [name, k] of Object.entries(kinds)) {
    if (!k.list.length) continue;
    const m = new THREE.InstancedMesh(k.geo, k.mat, k.list.length);
    k.list.forEach(([x, y, a, s, lift], i) => {
      dummy.position.set(x, lift - 0.03, -y); dummy.rotation.set(name === "rock" || name === "pebble" ? r() * 0.5 : 0, a, 0); dummy.scale.setScalar(s); dummy.updateMatrix();
      m.setMatrixAt(i, dummy.matrix);
      m.setColorAt(i, tint.setHex(k.pal[Math.floor(r() * k.pal.length)]).multiplyScalar(0.85 + r() * 0.3));
      if (name !== "pebble" && !lift) blots.push([x, y, name === "cart" ? 1.8 : name === "fence" ? 1.3 : 0.7 * s]);
    });
    m.castShadow = name !== "pebble"; m.receiveShadow = true;
    m.computeBoundingSphere();
    group.add(m);
    count += k.list.length;
  }
  // Bushes at the foot of walls, in the crown material's family but plainer.
  return { group, count, blots };
}

// ---- the ground ----------------------------------------------------------------------------------
function buildGround(scene, { art, size, noiseTex, church, blots, trees, half }) {
  const S = size, k = S / (2 * half);
  const X = (x) => (x + half) * k, Y = (y) => (half - y) * k;
  const mask = canvas(S), mc = mask.getContext("2d"), work = canvas(S), wc = work.getContext("2d");
  mc.fillStyle = "#000"; mc.fillRect(0, 0, S, S);
  wc.lineCap = wc.lineJoin = "round";
  const r = rng(77);
  const trace = (c, polys) => { c.beginPath(); for (const p of polys) for (const ring of p) { ring.forEach(([x, y], i) => (i ? c.lineTo(X(x), Y(y)) : c.moveTo(X(x), Y(y)))); c.closePath(); } };
  const run = (c, pts) => { c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(X(x), Y(y)) : c.moveTo(X(x), Y(y)))); };
  /// Paint on a small canvas and stretch it: a soft edge without canvas filters.
  const soft = (f, draw) => {
    const w = Math.ceil(S / f), t = canvas(w), tc = t.getContext("2d");
    tc.lineCap = tc.lineJoin = "round"; tc.scale(1 / f, 1 / f);
    draw(tc);
    wc.imageSmoothingEnabled = true; wc.drawImage(t, 0, 0, S, S);
  };
  /// Move what is on the work canvas into one channel of the mask.
  const channel = (hex) => {
    wc.globalCompositeOperation = "multiply"; wc.fillStyle = hex; wc.fillRect(0, 0, S, S);
    wc.globalCompositeOperation = "source-over";
    mc.globalCompositeOperation = "lighter"; mc.drawImage(work, 0, 0); mc.globalCompositeOperation = "source-over";
    wc.fillStyle = "#000"; wc.fillRect(0, 0, S, S);
  };
  const roads = scene.lines.filter((l) => l.k !== "trail"), trails = scene.lines.filter((l) => l.k === "trail");
  const streams = scene.waterLines || [];

  // Green: grass in the open, lawns and woods; none near houses and lanes, which are trodden.
  wc.fillStyle = "#000"; wc.fillRect(0, 0, S, S);
  wc.fillStyle = "rgb(150,150,150)"; wc.fillRect(0, 0, S, S);
  wc.fillStyle = "#fff"; trace(wc, scene.wood); wc.fill("evenodd");
  for (const l of scene.lawns) { wc.fillStyle = l.k === "play" ? "#000" : "rgb(175,175,175)"; trace(wc, [l.p]); wc.fill("evenodd"); }
  soft(6, (tc) => {
    tc.strokeStyle = "rgba(0,0,0,0.9)";
    for (const l of roads) { tc.lineWidth = (l.w + 6) * k; run(tc, l.p); tc.stroke(); }
    for (const l of trails) { tc.lineWidth = (l.w + 2.5) * k; run(tc, l.p); tc.stroke(); }
    tc.lineWidth = 5 * k; tc.fillStyle = "rgba(0,0,0,0.85)";
    trace(tc, scene.walls.map((w) => [w.p])); tc.stroke(); tc.fill();
    if (church) { tc.fillStyle = "#000"; trace(tc, [[church.yard]]); tc.fill(); }
  });
  channel("#00ff00");

  // Mud: the lanes themselves, softly spread, the trodden ground round houses, worn paths.
  soft(4, (tc) => {
    tc.strokeStyle = "rgba(255,255,255,0.3)";
    for (const l of roads) { tc.lineWidth = (l.w + 3.5) * k; run(tc, l.p); tc.stroke(); }
    tc.strokeStyle = "rgba(255,255,255,0.32)"; tc.lineWidth = 3.4 * k;
    trace(tc, scene.walls.map((w) => [w.p])); tc.stroke();
    if (church) { tc.fillStyle = "rgba(255,255,255,0.55)"; trace(tc, [[church.yard]]); tc.fill(); }
  });
  wc.strokeStyle = "#fff";
  for (const l of roads) { wc.lineWidth = (l.w + 1.2) * k; run(wc, l.p); wc.stroke(); }
  wc.strokeStyle = "rgba(255,255,255,0.75)";
  for (const l of trails) { wc.lineWidth = (l.w + 0.4) * k; run(wc, l.p); wc.stroke(); }
  channel("#ff0000");

  // Wet: wheel ruts down every lane, puddles in them, the stream and its banks.
  wc.lineCap = "round";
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
  /// Long lines are broken into short pieces so ruts wander and puddles can sit in them.
  const densify = (pts, step = 2.5) => {
    const out = [pts[0]];
    for (let i = 1; i < pts.length; i++) {
      const [ax, ay] = pts[i - 1], [bx, by] = pts[i], n = Math.max(1, Math.ceil(Math.hypot(bx - ax, by - ay) / step));
      for (let j = 1; j <= n; j++) out.push([ax + ((bx - ax) * j) / n, ay + ((by - ay) * j) / n]);
    }
    return out;
  };
  const puddles = [];
  scene.lines.forEach((l, li) => {
    const pts = densify(l.p), track = l.k === "trail" ? 0.45 : Math.min(l.w / 2 - 0.3, 0.9);
    const ruts = l.k === "trail" ? [-track, track] : [-track, track, (r() - 0.5) * 2.4, (r() - 0.5) * 1.6];
    ruts.forEach((o, ri) => {
      wc.strokeStyle = `rgba(255,255,255,${(l.k === "trail" ? 0.3 : 0.5) * (ri < 2 ? 1 : 0.6)})`;
      wc.lineWidth = (ri < 2 ? 0.45 : 0.32) * k;
      if (ri >= 2) { wc.setLineDash([(6 + r() * 14) * k, (1 + r() * 6) * k]); wc.lineDashOffset = r() * 50 * k; }
      run(wc, offsetLine(pts, o, ri < 2 ? 0.22 : 0.8, li * 7 + ri)); wc.stroke();
      wc.setLineDash([]);
    });
    if (l.k === "trail") return;
    // Puddles, mostly in the ruts.
    for (let i = 0; i < pts.length; i++) {
      if (r() > 0.12) continue;
      const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
      const ang = Math.atan2(b[1] - a[1], b[0] - a[0]), nx = -(b[1] - a[1]) / L, ny = (b[0] - a[0]) / L, o = (r() < 0.6 ? (r() < 0.5 ? -track : track) : (r() - 0.5) * l.w * 0.8);
      puddles.push([pts[i][0] + nx * o, pts[i][1] + ny * o, 0.8 + r() * 2.8, 0.4 + r() * 0.8, ang]);
    }
  });
  // Each puddle is a few overlapping blobs strung along the rut, so none is a neat oval.
  for (const [x, y, a, b, ang] of puddles) {
    wc.save(); wc.translate(X(x), Y(y)); wc.rotate(-ang);
    const n = 2 + Math.floor(r() * 4);
    for (let i = 0; i < n; i++) {
      const ox = (r() - 0.5) * a * 1.6 * k, oy = (r() - 0.5) * b * 0.9 * k, ra = a * (0.35 + r() * 0.5) * k, rb = b * (0.6 + r() * 0.6) * k;
      const g = wc.createRadialGradient(ox, oy, 0, ox, oy, ra);
      g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(0.7, "rgba(255,255,255,0.9)"); g.addColorStop(1, "rgba(255,255,255,0)");
      wc.fillStyle = g; wc.save(); wc.translate(ox, oy); wc.scale(1, rb / ra); wc.translate(-ox, -oy); wc.beginPath(); wc.arc(ox, oy, ra, 0, 7); wc.fill(); wc.restore();
    }
    wc.restore();
  }
  soft(4, (tc) => { tc.strokeStyle = "rgba(255,255,255,0.5)"; for (const l of streams) { tc.lineWidth = (l.w + 5) * k; run(tc, l.p); tc.stroke(); } });
  wc.strokeStyle = "#fff"; for (const l of streams) { wc.lineWidth = (l.w + 0.6) * k; run(wc, l.p); wc.stroke(); }
  wc.fillStyle = "#fff"; trace(wc, scene.water); wc.fill("evenodd"); trace(wc, scene.pools); wc.fill("evenodd");
  channel("#0000ff");

  // Shade that stays: under eaves, trees and everything set down.
  const A = Math.min(S, 2048), ka = A / (2 * half), ao = canvas(A), ac = ao.getContext("2d");
  ac.fillStyle = "#fff"; ac.fillRect(0, 0, A, A);
  const XA = (x) => (x + half) * ka, YA = (y) => (half - y) * ka;
  {
    const f = 3, w = Math.ceil(A / f), t = canvas(w), tc = t.getContext("2d");
    tc.fillStyle = "#fff"; tc.fillRect(0, 0, w, w); tc.scale(1 / f, 1 / f);
    tc.strokeStyle = "rgba(40,30,20,0.55)"; tc.fillStyle = "rgba(40,30,20,0.8)"; tc.lineWidth = 2.2 * ka; tc.lineJoin = "round";
    tc.beginPath();
    for (const wl of scene.walls) { wl.p.forEach(([x, y], i) => (i ? tc.lineTo(XA(x), YA(y)) : tc.moveTo(XA(x), YA(y)))); tc.closePath(); }
    tc.stroke(); tc.fill();
    ac.drawImage(t, 0, 0, A, A);
  }
  for (const [x, y, s] of trees) {
    const R = s * 0.5 * ka, g = ac.createRadialGradient(XA(x), YA(y), 0, XA(x), YA(y), R);
    g.addColorStop(0, "rgba(30,26,16,0.45)"); g.addColorStop(1, "rgba(30,26,16,0)");
    ac.fillStyle = g; ac.fillRect(XA(x) - R, YA(y) - R, 2 * R, 2 * R);
  }
  for (const [x, y, s] of blots) {
    const R = Math.max(1.2, s * 1.7 * ka), g = ac.createRadialGradient(XA(x), YA(y), 0, XA(x), YA(y), R);
    g.addColorStop(0, "rgba(30,22,14,0.55)"); g.addColorStop(1, "rgba(30,22,14,0)");
    ac.fillStyle = g; ac.fillRect(XA(x) - R, YA(y) - R, 2 * R, 2 * R);
  }
  work.width = work.height = 1;

  const maskTex = tex(mask, { repeat: false, srgb: false, aniso: 4 }), aoTex = tex(ao, { repeat: false, srgb: false, aniso: 4 });
  const t = (key) => (art[key] ? tex(art[key]) : null);
  const u = {
    tMask: { value: maskTex }, tAO: { value: aoTex }, tNoise: { value: noiseTex }, uHalf: { value: half },
    tRoad: { value: t("road") }, tYard: { value: t("yard") }, tGrass: { value: t("grass") }, tMeadow: { value: t("meadow") },
    uRoad: { value: new THREE.Color(0xeadcc4) }, uYard: { value: new THREE.Color(0x8a7460) }, uPuddle: { value: new THREE.Color(0xc4b8a2) },
  };
  const mat = patch(new THREE.MeshStandardMaterial({ roughness: 0.95, color: 0xffffff }), u, {
    head: "uniform sampler2D tMask, tAO, tNoise, tRoad, tYard, tGrass, tMeadow; uniform float uHalf; uniform vec3 uRoad, uYard, uPuddle; float gWet;",
    map_fragment: `{
      vec2 muv = vec2((vWorld.x + uHalf) / (2.0 * uHalf), 1.0 - (vWorld.z + uHalf) / (2.0 * uHalf));
      vec3 m = texture2D(tMask, muv).rgb;
      float ao = texture2D(tAO, muv).r;
      vec2 w = vWorld.xz;
      float nL = texture2D(tNoise, w / 83.0).r, nM = texture2D(tNoise, mat2(0.8, 0.6, -0.6, 0.8) * w / 23.0).g, nS = texture2D(tNoise, mat2(0.6, -0.8, 0.8, 0.6) * w / 9.7 + 0.21).b;
      vec3 road = texture2D(tRoad, w / 3.6).rgb; road = mix(vec3(dot(road, vec3(0.3, 0.59, 0.11))), road, 0.25) * uRoad * 1.5;
      float damp = smoothstep(0.42, 0.72, texture2D(tNoise, w / 31.0 + 0.5).g * 0.7 + nS * 0.4);
      road = mix(road, road * vec3(0.62, 0.54, 0.46), damp);
      road *= 0.9 + 0.2 * texture2D(tRoad, w / 1.3 + 0.5).r;
      vec3 yard = texture2D(tYard, w / 2.9).rgb * uYard * 1.3;
      vec3 grass = mix(texture2D(tGrass, w / 3.3).rgb, texture2D(tMeadow, mat2(0.8, -0.6, 0.6, 0.8) * w / 5.1 + 0.37).rgb, smoothstep(0.3, 0.7, nM));
      grass *= mix(vec3(0.6, 0.72, 0.42), vec3(0.95, 1.0, 0.62), nL);
      grass *= 0.78 + 0.45 * smoothstep(0.25, 0.75, nM) * nS;
      grass = mix(grass, yard * 0.9, smoothstep(0.62, 0.8, nS * 0.6 + texture2D(tNoise, mat2(0.9, 0.44, -0.44, 0.9) * w / 13.0 + 0.3).r * 0.6) * 0.6);
      float g = smoothstep(0.5, 0.62, m.g + (nL - 0.5) * 0.55 + (nM - 0.5) * 0.6 + (nS - 0.5) * 0.25);
      float rd = smoothstep(0.3, 0.62, m.r + (nS - 0.5) * 0.3 + (nM - 0.5) * 0.15);
      vec3 col = mix(yard, grass, g);
      col = mix(col, road, rd);
      float wet = m.b + (nS - 0.5) * 0.18;
      float rut = smoothstep(0.12, 0.42, wet) * (0.55 + 0.45 * smoothstep(0.3, 0.6, nM));
      col = mix(col, col * vec3(0.46, 0.38, 0.3), rut * 0.9);
      float pud = smoothstep(0.72, 0.86, m.b + (nM - 0.5) * 0.2);
      col = mix(col, uPuddle, pud);
      gWet = max(rut * 0.55, pud);
      col *= mix(0.86, 1.1, nL) * mix(0.35, 1.0, ao);
      diffuseColor.rgb = col;
    }`,
    roughnessmap_fragment: "roughnessFactor = mix(0.97, 0.06, gWet);",
  }, "ground");
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2 * half, 2 * half), mat);
  mesh.rotation.x = -Math.PI / 2; mesh.receiveShadow = true;
  // Beyond what was fetched: plain fields running into the haze.
  const farU = { tGrass: u.tGrass, tNoise: u.tNoise, tYard: u.tYard };
  const farMat = patch(new THREE.MeshStandardMaterial({ roughness: 1 }), farU, {
    head: "uniform sampler2D tGrass, tNoise, tYard;",
    map_fragment: `{ vec2 w = vWorld.xz; float n = texture2D(tNoise, w / 90.0).r;
      diffuseColor.rgb = mix(texture2D(tYard, w / 3.0).rgb * vec3(0.72, 0.6, 0.48), texture2D(tGrass, w / 2.5).rgb * 0.9, smoothstep(0.4, 0.6, n)); }`,
  }, "far");
  const far = new THREE.Mesh(new THREE.RingGeometry(half * 0.999, 4000, 4, 1, Math.PI / 4), farMat);
  far.rotation.x = -Math.PI / 2; far.position.y = -0.02; far.receiveShadow = true;
  far.geometry.rotateZ(0);
  // The stream: dark glassy water over the painted bed.
  let water = null;
  if (streams.length || scene.water.length || scene.pools.length) {
    const tri = new Tris(), col = [1, 1, 1];
    for (const l of streams) {
      const pts = densify(l.p, 3), wd = l.w * 0.42;
      for (let i = 0; i < pts.length - 1; i++) {
        const [ax, ay] = pts[i], [bx, by] = pts[i + 1], L = Math.hypot(bx - ax, by - ay) || 1, nx = -(by - ay) / L, ny = (bx - ax) / L;
        const w0 = wd * (0.85 + 0.3 * hash(i + ax)), w1 = wd * (0.85 + 0.3 * hash(i + 1 + bx));
        tri.quad(P(ax - nx * w0, ay - ny * w0, 0.05), P(ax + nx * w0, ay + ny * w0, 0.05), P(bx + nx * w1, by + ny * w1, 0.05), P(bx - nx * w1, by - ny * w1, 0.05), [0, 1, 0], [0, 0], [1, 0], [1, 1], [0, 1], col);
        // Round each joint so the ribbon has no notches.
        for (let s = 0; s < 6; s++) { const a0 = (s / 6) * Math.PI * 2, a1 = ((s + 1) / 6) * Math.PI * 2; tri.tri(P(bx, by, 0.05), P(bx + Math.cos(a0) * w1, by + Math.sin(a0) * w1, 0.05), P(bx + Math.cos(a1) * w1, by + Math.sin(a1) * w1, 0.05), [0, 1, 0], [0, 0], [0, 0], [0, 0], col); }
      }
    }
    for (const poly of [...scene.water, ...scene.pools]) {
      const shape = new THREE.Shape(poly[0].map(([x, y]) => new THREE.Vector2(x, y)));
      const g = new THREE.ShapeGeometry(shape), p = g.getAttribute("position"), idx = g.getIndex();
      for (let i = 0; i < idx.count; i += 3) { const v = [0, 1, 2].map((q) => { const j = idx.getX(i + q); return P(p.getX(j), p.getY(j), 0.05); }); tri.tri(v[0], v[1], v[2], [0, 1, 0], [0, 0], [0, 0], [0, 0], col); }
    }
    water = new THREE.Mesh(tri.geometry(), new THREE.MeshStandardMaterial({ color: 0x1f2a22, roughness: 0.05, metalness: 0.0, envMapIntensity: 1.6 }));
    water.receiveShadow = true;
  }
  return { mesh, far, water };
}
