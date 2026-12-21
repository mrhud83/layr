// Inside the home: its own small scene, built the first time the door is opened (interior-ui.js)
// from the plan (interior-gen.js) of the house as it stands outside (houses.js).
//
// Drawn in the house's own frame (three x = s along the ridge, y = height above the ground
// floor, z = -t): rubble and lime-plastered walls with the windows and the door where the outside
// has them, deep reveals and oak sills, flagged and boarded floors, the ground floor's joists and
// summer beam, the upper floor open to the rafters under the roof's slope, a stone hearth on the
// chimney's end wall with its fire, a steep oak stair, partitions of plastered studwork with oak
// door frames, and the furniture (furniture.js), merged per material and floor.
//
// Light: the outside sun through the windows (one small shadow map), the sky's glow in the
// glass, a hearth fire, and at night candles and lanterns (the three nearest what is looked at).
//
// Views: a dollhouse view of one floor from above at an angle, the walls toward the eye cut down
// (a shader cut: outer walls whose face looks toward the eye, partitions and the roof, above a
// height), moved round with the map's gestures (gestures.js); and a walk view at eye height, with
// a thumbstick like the street view's, against the walls and the furniture, up and down the stair.
//
// Decorating: pieces are picked by a ray against their boxes; while one is chosen or dragged it is
// drawn on its own, tinted green where it may stand and red where it may not, with a ring on the
// floor. The changes are kept per house as a list like the territory's own (edit-store.js):
// { op: add | set | paint | del, id, g (one undo step), ... }, applied over the generated pieces
// each time the inside is built.
import * as THREE from "three";
import { Mesh } from "./houses.js";
import { RECIPES, WOOD, CLOTH, catalogue } from "./furniture.js";
import { planInterior, fits, supportsOn, wallFaces, onFace, faceClear, corners, inPoly, PART, DOOR_H, T_UP, problems, reachable } from "./interior-gen.js";

const D2R = Math.PI / 180;
const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };

// ---- the store: the home's changes, kept like the territory's edits ----
export const HOME_KEY = "corner-home:";
const num = (v) => typeof v === "number" && isFinite(v);
export function validEdit(e) {
  if (!e || typeof e.id !== "string" || (e.g != null && !num(e.g))) return false;
  if (e.op === "del") return true;
  if (e.op === "paint") return (e.col == null || num(e.col)) && (e.fin == null || num(e.fin));
  if (e.op === "set") return num(e.x) && num(e.y) && num(e.z) && num(e.rot) && num(e.f);
  if (e.op === "add") return typeof e.kind === "string" && !!RECIPES[e.kind] && num(e.x) && num(e.y) && num(e.z) && num(e.rot) && num(e.f);
  return false;
}
export function loadEdits(key) { try { const v = JSON.parse(localStorage.getItem(key) || "null"); return v && Array.isArray(v.edits) ? v.edits.filter(validEdit) : []; } catch { return []; } }
export function saveEdits(key, edits) { try { if (edits.length) localStorage.setItem(key, JSON.stringify({ v: 1, edits })); else localStorage.removeItem(key); return true; } catch { return false; } }
/// The pieces the list leads to over the generated ones.
export function applyEdits(base, edits) {
  const items = base.map((it) => ({ ...it })), by = new Map(items.map((it) => [it.id, it]));
  for (const e of edits) {
    if (e.op === "add") { if (by.has(e.id)) continue; const it = { id: e.id, kind: e.kind, f: e.f, x: e.x, y: e.y, z: e.z, rot: e.rot, on: e.on, col: e.col, fin: e.fin, added: true }; items.push(it); by.set(e.id, it); continue; }
    const it = by.get(e.id); if (!it) continue;
    if (e.op === "set") Object.assign(it, { x: e.x, y: e.y, z: e.z, rot: e.rot, f: e.f, on: e.on });
    else if (e.op === "paint") { if (e.col != null) it.col = e.col; if (e.fin != null) it.fin = e.fin; }
    else if (e.op === "del") it.del = true;
  }
  return items.filter((it) => !it.del);
}
export function nextEditId(edits) { let n = 0; for (const e of edits) { const m = /^e(\d+)$/.exec(e.id); if (m) n = Math.max(n, +m[1]); } return "e" + (n + 1); }

// ---- meshes: houses.js's growing mesh, with the cut attribute ----
class IMesh extends Mesh {
  static cut = [0, 0, 0];
  constructor() { super(); this.k = []; }
  v(...a) { const i = super.v(...a); this.k.push(...IMesh.cut); return i; }
  geometry() { const g = super.geometry(); g.setAttribute("aCut", new THREE.Float32BufferAttribute(this.k, 3)); g.deleteAttribute("aBase"); g.deleteAttribute("aCell"); return g; }
  /// a smooth vertical cylinder or cone from z0 to z1, radii r0 (bottom) and r1 (top)
  cyl(cx, cy, z0, z1, r0, r1, seg, col, cap = true, tile = 0.6) {
    const base = this.p.length / 3, sl = Math.atan2(r0 - r1, z1 - z0);
    for (let k = 0; k <= seg; k++) {
      const a = (k / seg) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), nx = c * Math.cos(sl), ny = s * Math.cos(sl), nz = Math.sin(sl);
      this.v(cx + c * r0, cy + s * r0, z0, nx, ny, nz, (a * Math.max(r0, 0.05)) / tile, z0 / tile, col);
      this.v(cx + c * r1, cy + s * r1, z1, nx, ny, nz, (a * Math.max(r0, 0.05)) / tile, z1 / tile, col);
    }
    for (let k = 0; k < seg; k++) { const a = base + k * 2; this.i.push(a, a + 2, a + 3, a, a + 3, a + 1); }
    if (cap && r1 > 0.002) { const c0 = this.v(cx, cy, z1, 0, 0, 1, 0.5, 0.5, col); const ring = []; for (let k = 0; k <= seg; k++) { const a = (k / seg) * Math.PI * 2; ring.push(this.v(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1, z1, 0, 0, 1, 0.5 + Math.cos(a) * r1 / tile, 0.5 + Math.sin(a) * r1 / tile, col)); } for (let k = 0; k < seg; k++) this.i.push(c0, ring[k], ring[k + 1]); }
  }
  /// a squashed sphere
  ball(cx, cy, cz, rx, ry, rz, col, seg = 8, tile = 0.4) {
    const base = this.p.length / 3, rings = Math.max(4, seg >> 1);
    for (let j = 0; j <= rings; j++) { const th = (j / rings) * Math.PI, st = Math.sin(th), ct = Math.cos(th);
      for (let k = 0; k <= seg; k++) { const ph = (k / seg) * Math.PI * 2, x = Math.cos(ph) * st, y = Math.sin(ph) * st, z = -ct;
        const n = [x / rx, y / ry, z / rz], l = Math.hypot(...n) || 1;
        this.v(cx + x * rx, cy + y * ry, cz + z * rz, n[0] / l, n[1] / l, n[2] / l, ph * rx / tile, th * rz / tile, col); } }
    for (let j = 0; j < rings; j++) for (let k = 0; k < seg; k++) { const a = base + j * (seg + 1) + k, b = a + seg + 1; this.i.push(a, b + 1, b, a, a + 1, b + 1); }
  }
}

/// Small pictures drawn here: a woven cloth, leaded window glass.
function canvasTex(size, draw, srgb = true) {
  const c = document.createElement("canvas"); c.width = c.height = size; const g = c.getContext("2d"); draw(g, size);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
const weaveTex = () => canvasTex(64, (g, n) => {
  g.fillStyle = "#c8c0b0"; g.fillRect(0, 0, n, n);
  for (let y = 0; y < n; y += 2) for (let x = 0; x < n; x += 2) { const k = ((x + y) >> 1) % 2, v = 170 + Math.floor(hash(x * 7.1 + y * 3.3) * 50) + (k ? 18 : -10); g.fillStyle = `rgb(${v},${v - 6},${v - 16})`; g.fillRect(x, y, 2, 2); }
});
const leadTex = () => canvasTex(128, (g, n) => {
  g.fillStyle = "#fff"; g.fillRect(0, 0, n, n);
  for (let k = 0; k < 220; k++) { const x = hash(k * 1.7) * n, y = hash(k * 2.9) * n, r = 6 + hash(k * 4.1) * 16; const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, "rgba(255,250,235,0.5)"); gr.addColorStop(1, "rgba(200,210,190,0)"); g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
  g.strokeStyle = "#1c1a17"; g.lineWidth = 3.2;
  for (let k = -4; k <= 4; k++) { g.beginPath(); g.moveTo(k * n / 4, 0); g.lineTo(k * n / 4 + n, n); g.stroke(); g.beginPath(); g.moveTo(k * n / 4 + n, 0); g.lineTo(k * n / 4, n); g.stroke(); }
});

const CUT_GLSL_V = `attribute vec3 aCut; varying vec3 vCutI; varying vec3 vPosL;`;
const CUT_GLSL_F = `uniform float uCutZ, uTopZ; uniform vec2 uCamL; varying vec3 vCutI; varying vec3 vPosL;`;

export async function buildInterior({ home, art, phone = true, key = HOME_KEY + "x", sky = () => null }) {
  const plan = planInterior(home);
  const S = plan.spec, f1 = S.f1;
  const scene = new THREE.Scene(); scene.name = "home";
  scene.background = new THREE.Color(0x16110c);
  const CUT = { uCutZ: { value: 1e3 }, uTopZ: { value: 1e3 }, uCamL: { value: new THREE.Vector2() } };

  // ---- materials ----
  const weave = weaveTex(), lead = leadTex();
  const cutMat = (m, cap = false) => {
    m.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, CUT);
      sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\n" + CUT_GLSL_V).replace("#include <begin_vertex>", "#include <begin_vertex>\nvCutI = aCut; vPosL = position;");
      sh.fragmentShader = sh.fragmentShader.replace("#include <common>", "#include <common>\n" + CUT_GLSL_F).replace("#include <clipping_planes_fragment>", `#include <clipping_planes_fragment>
        if (vCutI.z > 0.5) {
          vec2 pl = vec2(vPosL.x, -vPosL.z);
          if (vPosL.y > uTopZ) discard;
          if (vPosL.y > uCutZ && (vCutI.z < 1.5 || dot(vCutI.xy, uCamL - pl) > 0.0)) discard;
        }`).replace("#include <color_fragment>", `#include <color_fragment>
        ${cap ? `if (!gl_FrontFacing && vCutI.z > 0.5) diffuseColor.rgb = vec3(0.105, 0.085, 0.065);
        { float fl = vPosL.y > ${(f1 - 0.05).toFixed(3)} ? ${f1.toFixed(3)} : 0.0; diffuseColor.rgb *= 0.8 + 0.2 * smoothstep(0.0, 0.9, vPosL.y - fl); }` : ""}`);
    };
    m.customProgramCacheKey = () => "home-cut" + (cap ? 1 : 0);
    return m;
  };
  const std = (set, o = {}, cap = false) => cutMat(new THREE.MeshStandardMaterial({ map: set?.c || null, normalMap: set?.n || null, roughnessMap: set?.a || null, vertexColors: true, roughness: o.rough ?? 0.9, metalness: o.metal ?? 0, side: cap ? THREE.DoubleSide : THREE.FrontSide, normalScale: new THREE.Vector2(o.ns ?? 0.8, o.ns ?? 0.8), envMapIntensity: 0.3 }), cap);
  const M = {
    plaster: std(art.plaster, { rough: 0.95, ns: 0.6 }, true),
    stone: std(art.stone, { rough: 0.9 }, true),
    oak: std(art.oak, { rough: 0.78 }, true),
    iron: std(null, { rough: 0.55, metal: 0.55 }),
    cloth: std({ c: weave }, { rough: 1.0 }),
    clay: std(null, { rough: 0.62 }),
    straw: std(art.thatch, { rough: 1.0, ns: 0.5 }),
    win: cutMat(new THREE.MeshBasicMaterial({ map: lead, color: 0xffffff, vertexColors: true, side: THREE.DoubleSide })),
    horn: cutMat(new THREE.MeshBasicMaterial({ color: 0xffd08a, vertexColors: true })),
    flame: cutMat(new THREE.MeshBasicMaterial({ color: 0xffa040, vertexColors: true, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false })),
  };
  const KEYS = Object.keys(M);
  const LIT = (k) => !["win", "flame", "horn"].includes(k);
  const meshSet = () => { const MS = Object.fromEntries(KEYS.map((k) => [k, new IMesh()])); MS.glass = MS.horn; return MS; };

  // ---- the structure ----
  const SM = meshSet();
  const cut = (nx, ny, mode) => { IMesh.cut = [nx, ny, mode]; };
  const lime = [0.95, 0.9, 0.8, 1], limeUp = [0.93, 0.89, 0.8, 1], oakC = [0.62, 0.5, 0.38, 1], oakDk = [0.45, 0.36, 0.28, 1], flagC = [0.8, 0.76, 0.7, 1], soot = [0.3, 0.27, 0.24, 1];
  const quad = (m, a, b, c, d, n, tile, col) => {
    const e1 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l1 = Math.hypot(...e1) || 1, u1 = e1.map((v) => v / l1);
    const u2 = [n[1] * u1[2] - n[2] * u1[1], n[2] * u1[0] - n[0] * u1[2], n[0] * u1[1] - n[1] * u1[0]];
    const uv = (p) => [((p[0] - a[0]) * u1[0] + (p[1] - a[1]) * u1[1] + (p[2] - a[2]) * u1[2] + a[0] * 0.37 + a[1] * 0.21) / tile, ((p[0] - a[0]) * u2[0] + (p[1] - a[1]) * u2[1] + (p[2] - a[2]) * u2[2] + a[2]) / tile];
    m.quad(a, b, c, d, n, [uv(a), uv(b), uv(c), uv(d)], col);
  };
  const box = (m, x0, x1, y0, y1, z0, z1, tile, col, bottom = false) => m.box((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, (x1 - x0) / 2, (y1 - y0) / 2, (z1 - z0) / 2, [1, 0], [0, 1], tile, col, !bottom);

  /// A wall face on line ax = at (ax "s": the plane s = at, running along t), normal n (+1 / -1
  /// along the axis), from lo to hi along it and z0 up to top (a number or a function of the
  /// position along), with openings [{ lo, hi, z0, z1 }] left open.
  function wallFace(m, ax, at, n, lo, hi, z0, top, ops, tile, col) {
    const Tf = typeof top === "function" ? top : () => top;
    const P = (p, z) => (ax === "s" ? [at, p, z] : [p, at, z]), N = ax === "s" ? [n, 0, 0] : [0, n, 0];
    const stops = new Set([lo, hi]);
    for (const o of ops) { if (o.hi > lo && o.lo < hi) { stops.add(Math.max(lo, o.lo)); stops.add(Math.min(hi, o.hi)); } }
    if (typeof top === "function") { for (let p = Math.ceil(lo / 0.25) * 0.25; p < hi; p += 0.25) stops.add(p); if (ax === "s" && lo < 0 && hi > 0) stops.add(0); }
    const xs = [...stops].sort((a, b) => a - b);
    for (let i = 0; i < xs.length - 1; i++) {
      const a = xs[i], b = xs[i + 1], mid = (a + b) / 2; if (b - a < 1e-4) continue;
      const ta = Tf(a), tb = Tf(b);
      const o = ops.find((q) => q.lo <= mid && q.hi >= mid);
      const band = (za, zb, zc, zd) => { if (zc - za < 1e-4 && zd - zb < 1e-4) return; quad(m, P(a, za), P(b, zb), P(b, zd), P(a, zc), N, tile, col); };
      if (!o) band(z0, z0, ta, tb);
      else { if (o.z0 > z0) band(z0, z0, o.z0, o.z0); if (o.z1 < Math.min(ta, tb)) band(o.z1, o.z1, ta, tb); }
    }
  }
  const G = plan.floors[0].inner, U = plan.floors[1].inner;
  const sides = (I, outer) => [["s", I[0], outer[0], 1, I[2], I[3]], ["s", I[1], outer[1], -1, I[2], I[3]], ["t", I[2], outer[2], 1, I[0], I[1]], ["t", I[3], outer[3], -1, I[0], I[1]]];
  const outerG = [-S.a, S.a, -S.b, S.b], outerU = [-S.a, S.a, S.up.t0, S.up.t1];
  const opsOn = (ax, sg, f) => S.ops.filter((o) => o.ax === ax && o.sg === sg && o.floor === f);
  const winList = [];
  for (const [f, I, outer] of [[0, G, outerG], [1, U, outerU]]) {
    for (const [ax, at, out, n, lo, hi] of sides(I, outer)) {
      const sg = -n, ops = opsOn(ax, sg, f).map((o) => ({ ...o }));
      const end = ax === "s";
      const topIn = f === 0 ? f1 : end ? (p) => S.ceil(at, p) + 0.06 : S.eave + 0.04;
      cut(ax === "s" ? sg : 0, ax === "t" ? sg : 0, 2);
      wallFace(SM.plaster, ax, at, n, lo - 0.001, hi + 0.001, f === 0 ? 0 : f1, topIn, ops, 2.0, f === 0 ? lime : limeUp);
      // the outer face (seen from outside in the dollhouse view)
      const outMat = f === 0 ? (S.kind === "frame" || S.kind === "cottage" ? SM.plaster : SM.stone) : (S.kind === "stone" ? SM.stone : SM.plaster);
      const olo = ax === "s" ? outer[2] : outer[0], ohi = ax === "s" ? outer[3] : outer[1];
      wallFace(outMat, ax, out, -n, olo, ohi, f === 0 ? -0.35 : f1 - 0.1, f === 0 ? f1 : end ? (p) => S.ceil(out, p) + 0.25 : S.eave, ops, outMat === SM.stone ? 3.5 : 2.0, outMat === SM.stone ? [0.86, 0.83, 0.78, 1] : [0.8, 0.75, 0.66, 1]);
      // the wall's thickness at its top (seen where the floor above is cut away)
      if (f === 0) { if (ax === "s") quad(SM.plaster, [Math.min(at, out), lo, f1], [Math.max(at, out), lo, f1], [Math.max(at, out), hi, f1], [Math.min(at, out), hi, f1], [0, 0, 1], 2.0, lime); else quad(SM.plaster, [lo, Math.min(at, out), f1], [hi, Math.min(at, out), f1], [hi, Math.max(at, out), f1], [lo, Math.max(at, out), f1], [0, 0, 1], 2.0, lime); }
      for (const o of ops) {
        const d0 = at, d1 = out, gl = out + n * 0.28;   // glass 0.28 m in from the outer face
        const R = (p, d, z) => (ax === "s" ? [d, p, z] : [p, d, z]);
        const Nx = (v) => (ax === "s" ? [0, v, 0] : [v, 0, 0]), Nn = ax === "s" ? [n, 0, 0] : [0, n, 0];
        quad(SM.plaster, R(o.lo, d0, o.z0), R(o.lo, d1, o.z0), R(o.lo, d1, o.z1), R(o.lo, d0, o.z1), Nx(1), 2.0, lime);
        quad(SM.plaster, R(o.hi, d1, o.z0), R(o.hi, d0, o.z0), R(o.hi, d0, o.z1), R(o.hi, d1, o.z1), Nx(-1), 2.0, lime);
        quad(SM.plaster, R(o.lo, d1, o.z1), R(o.hi, d1, o.z1), R(o.hi, d0, o.z1), R(o.lo, d0, o.z1), [0, 0, -1], 2.0, lime);
        if (!o.door) quad(SM.oak, R(o.lo - 0.04, d0 + n * 0.05, o.z0 + 0.03), R(o.hi + 0.04, d0 + n * 0.05, o.z0 + 0.03), R(o.hi + 0.04, d1, o.z0 + 0.03), R(o.lo - 0.04, d1, o.z0 + 0.03), [0, 0, 1], 1.2, oakC);
        else quad(SM.stone, R(o.lo, d0, Math.max(0.004, o.z0)), R(o.hi, d0, Math.max(0.004, o.z0)), R(o.hi, d1, o.z0), R(o.lo, d1, o.z0), [0, 0, 1], 1.5, flagC);
        // an oak lintel inside
        const lp = (o.lo + o.hi) / 2, lh = (o.hi - o.lo) / 2 + 0.18, dA = Math.min(d0, d0 + n * 0.07), dB = Math.max(d0, d0 + n * 0.07);
        if (ax === "s") box(SM.oak, dA, dB, lp - lh, lp + lh, o.z1, o.z1 + 0.16, 1.2, oakDk); else box(SM.oak, lp - lh, lp + lh, dA, dB, o.z1, o.z1 + 0.16, 1.2, oakDk);
        const thin = (dd, p0, p1, z0, z1, m, col) => { const a = Math.min(dd, dd + n * 0.02), b = Math.max(dd, dd + n * 0.02); if (ax === "s") box(m, a, b, p0, p1, z0, z1, 1.2, col); else box(m, p0, p1, a, b, z0, z1, 1.2, col); };
        if (o.door) {
          // the front door's leaf, shut: oak boards, iron straps and a ring
          const dz = d1 + n * 0.3;
          quad(SM.oak, R(o.lo, dz, o.z0), R(o.hi, dz, o.z0), R(o.hi, dz, o.z1), R(o.lo, dz, o.z1), Nn, 0.9, [0.55, 0.42, 0.3, 1]);
          for (let k = 1; k < 5; k++) { const p = o.lo + (o.hi - o.lo) * k / 5; thin(dz, p - 0.006, p + 0.006, o.z0, o.z1, SM.oak, [0.3, 0.24, 0.18, 1]); }
          for (const z of [o.z0 + 0.3, o.z1 - 0.35]) thin(dz, o.lo + 0.05, o.hi - 0.15, z, z + 0.05, SM.iron, [0.2, 0.19, 0.18, 1]);
          const rp = R(o.hi - 0.18, dz + n * 0.03, (o.z0 + o.z1) / 2 + 0.05);
          SM.iron.ball(rp[0], rp[1], rp[2], ax === "s" ? 0.012 : 0.06, ax === "s" ? 0.06 : 0.012, 0.06, [0.2, 0.19, 0.18, 1], 8);
          continue;
        }
        if (o.shut) {   // shutters closed over this one, as outside
          quad(SM.oak, R(o.lo, gl, o.z0), R(o.hi, gl, o.z0), R(o.hi, gl, o.z1), R(o.lo, gl, o.z1), Nn, 0.8, [0.5, 0.4, 0.3, 1]);
          thin(gl, lp - 0.02, lp + 0.02, o.z0, o.z1, SM.oak, oakDk);
          continue;
        }
        winList.push({ ...o, f, n, ax, c: ax === "s" ? [d0, lp] : [lp, d0] });
        SM.win.quad(R(o.lo, gl, o.z0), R(o.hi, gl, o.z0), R(o.hi, gl, o.z1), R(o.lo, gl, o.z1), Nn, [[0, 0], [(o.hi - o.lo) / 0.32, 0], [(o.hi - o.lo) / 0.32, (o.z1 - o.z0) / 0.32], [0, (o.z1 - o.z0) / 0.32]], [1, 1, 1, 1]);
        if (o.hi - o.lo > 0.6) thin(gl, lp - 0.035, lp + 0.035, o.z0, o.z1, SM.oak, oakDk);
      }
    }
  }

  // ---- floors and the ground floor's ceiling ----
  cut(0, 0, 0);
  const rm0 = Object.fromEntries(plan.floors[0].rooms.map((r) => [r.id, r]));
  quad(SM.stone, [G[0] - 0.01, G[2] - 0.01, 0], [G[1] + 0.01, G[2] - 0.01, 0], [G[1] + 0.01, G[3] + 0.01, 0], [G[0] - 0.01, G[3] + 0.01, 0], [0, 0, 1], 1.1, flagC);
  { const r = rm0.parlour.r, e = PART / 2; quad(SM.oak, [r[0] - e, r[2] - e, 0.006], [r[1] + e, r[2] - e, 0.006], [r[1] + e, r[3] + e, 0.006], [r[0] - e, r[3] + e, 0.006], [0, 0, 1], 1.4, [0.7, 0.58, 0.44, 1]); }
  // the yard round the house, for the dollhouse view
  { const k = 24; quad(SM.stone, [-k, -k, -0.36], [k, -k, -0.36], [k, k, -0.36], [-k, k, -0.36], [0, 0, 1], 3.0, [0.36, 0.33, 0.28, 1]); }
  const well = plan.stair.well;
  cut(0, 0, 1);
  const holeRects = (R, h) => [[R[0], R[1], R[2], h[2]], [R[0], R[1], h[3], R[3]], [R[0], h[0], Math.max(R[2], h[2]), Math.min(R[3], h[3])], [h[1], R[1], Math.max(R[2], h[2]), Math.min(R[3], h[3])]].filter((r) => r[1] - r[0] > 1e-3 && r[3] - r[2] > 1e-3);
  for (const r of holeRects([U[0] - 0.01, U[1] + 0.01, U[2] - 0.01, U[3] + 0.01], well)) quad(SM.oak, [r[0], r[2], f1], [r[1], r[2], f1], [r[1], r[3], f1], [r[0], r[3], f1], [0, 0, 1], 1.5, [0.66, 0.54, 0.4, 1]);
  for (const r of holeRects([G[0], G[1], G[2], G[3]], well)) quad(SM.oak, [r[0], r[3], f1 - 0.04], [r[1], r[3], f1 - 0.04], [r[1], r[2], f1 - 0.04], [r[0], r[2], f1 - 0.04], [0, 0, -1], 1.5, [0.5, 0.42, 0.33, 1]);
  box(SM.oak, well[0] - 0.08, well[0], well[2] - 0.08, well[3] + 0.08, f1 - 0.24, f1, 1.2, oakDk, true);
  box(SM.oak, well[1], well[1] + 0.08, well[2] - 0.08, well[3] + 0.08, f1 - 0.24, f1, 1.2, oakDk, true);
  box(SM.oak, well[0], well[1], well[2] - 0.08, well[2], f1 - 0.24, f1, 1.2, oakDk, true);
  box(SM.oak, well[0], well[1], well[3], well[3] + 0.08, f1 - 0.24, f1, 1.2, oakDk, true);
  {
    const spanS = G[1] - G[0] > G[3] - G[2], bm = spanS ? (G[2] + G[3]) / 2 : (G[0] + G[1]) / 2;
    const beamHits = spanS ? bm + 0.14 > well[2] && bm - 0.14 < well[3] : bm + 0.14 > well[0] && bm - 0.14 < well[1];
    if (!beamHits) { if (spanS) box(SM.oak, G[0], G[1], bm - 0.14, bm + 0.14, f1 - 0.34, f1 - 0.04, 1.2, oakDk, true); else box(SM.oak, bm - 0.14, bm + 0.14, G[2], G[3], f1 - 0.34, f1 - 0.04, 1.2, oakDk, true); }
    const n0 = spanS ? G[0] : G[2], n1 = spanS ? G[1] : G[3];
    for (let p = n0 + 0.25; p < n1 - 0.1; p += 0.5) {
      const inWell = spanS ? p > well[0] - 0.08 && p < well[1] + 0.08 : p > well[2] - 0.08 && p < well[3] + 0.08;
      if (spanS) { const sp = inWell ? [[G[2], well[2] - 0.08], [well[3] + 0.08, G[3]]] : [[G[2], G[3]]]; for (const [a, b] of sp) if (b - a > 0.1) box(SM.oak, p - 0.055, p + 0.055, a, b, f1 - 0.22, f1 - 0.04, 1.2, oakC, true); }
      else { const sp = inWell ? [[G[0], well[0] - 0.08], [well[1] + 0.08, G[1]]] : [[G[0], G[1]]]; for (const [a, b] of sp) if (b - a > 0.1) box(SM.oak, a, b, p - 0.055, p + 0.055, f1 - 0.22, f1 - 0.04, 1.2, oakC, true); }
    }
  }

  // ---- the roof over the upper floor: its underside, rafters, purlins, ridge, collars ----
  cut(0, 0, 1);
  {
    const ss = [], ts = [];
    for (let s = U[0]; s < U[1]; s += 0.4) ss.push(s); ss.push(U[1]);
    for (let t = U[2]; t < U[3]; t += 0.4) ts.push(t); ts.push(U[3]); if (U[2] < 0 && U[3] > 0) ts.push(0);
    const sT = [...new Set(ts)].sort((a, b) => a - b), sS = [...new Set([...ss, S.rsA, S.rsB].filter((s) => s >= U[0] && s <= U[1]))].sort((a, b) => a - b);
    for (let i = 0; i < sS.length - 1; i++) for (let j = 0; j < sT.length - 1; j++) {
      const a = sS[i], b = sS[i + 1], c = sT[j], d = sT[j + 1];
      const p = (s, t) => [s, t, S.ceil(s, t) + 0.05];
      const A = p(a, c), B = p(b, c), C = p(b, d), D = p(a, d);
      const gx = ((B[2] + C[2]) - (A[2] + D[2])) / 2 / (b - a), gy = ((C[2] + D[2]) - (A[2] + B[2])) / 2 / (d - c), l = Math.hypot(gx, gy, 1);
      quad(SM.plaster, A, B, C, D, [gx / l, gy / l, -1 / l], 2.0, [0.88, 0.84, 0.76, 1]);
    }
    const rT = 0.07;
    for (let s = U[0] + 0.25; s < U[1] - 0.1; s += 0.55) {
      for (const t0 of [U[2], U[3]]) {
        const za = S.ceil(s, t0) - rT + 0.05, zb = S.ceil(s, 0) - rT + 0.05, L = Math.hypot(t0, zb - za);
        if (Math.abs(t0) < 0.3) continue;
        SM.oak.obox([s, t0 / 2, (za + zb) / 2], [0.045, 0, 0], [0, -t0 / 2, (zb - za) / 2], [0, -(zb - za) / L * rT * Math.sign(-t0), Math.abs(t0) / L * rT], 1.2, oakC);
      }
    }
    box(SM.oak, Math.max(U[0], S.rsA), Math.min(U[1], S.rsB), -0.09, 0.09, S.ceil(0, 0) - 0.18, S.ceil(0, 0) + 0.04, 1.2, oakDk, true);
    for (const sg of [-1, 1]) {
      const t = sg > 0 ? U[3] * 0.5 : U[2] * 0.5, z = S.ceil(0, t) - 0.1;
      box(SM.oak, U[0], U[1], t - 0.09, t + 0.09, z - 0.18, z, 1.2, oakDk, true);
      const te = sg > 0 ? U[3] : U[2];
      box(SM.oak, U[0], U[1], te - (sg > 0 ? 0.16 : 0), te + (sg > 0 ? 0 : 0.16), S.eave - 0.12, S.eave + 0.06, 1.2, oakDk, true);
    }
    const nTr = Math.max(1, Math.round((U[1] - U[0]) / 2.4));
    for (let k = 1; k <= nTr; k++) {
      const s = U[0] + (U[1] - U[0]) * k / (nTr + 1);
      const zc = f1 + 2.15, tw = (S.ridge - 0.24 - zc) / S.pitch;
      if (tw > 0.4) box(SM.oak, s - 0.08, s + 0.08, -tw, tw, zc - 0.18, zc, 1.2, oakDk, true);
      for (const t0 of [U[2], U[3]]) { const za = S.ceil(s, t0) - 0.1, zb = S.ceil(s, 0) - 0.1; SM.oak.obox([s, t0 / 2, (za + zb) / 2], [0.08, 0, 0], [0, -t0 / 2, (zb - za) / 2], [0, 0, 0.1], 1.2, oakDk); }
    }
  }

  // ---- partitions: plastered studwork, oak frames at the doorways ----
  for (const [f, F] of plan.floors.entries()) {
    const zb = F.z, topAt = (ax, at) => (p) => (f === 0 ? f1 - 0.04 : (ax === "s" ? S.ceil(at, p) : S.ceil(p, at)) + 0.06);
    for (const w of F.parts) {
      cut(0, 0, 1);
      const ops = w.doors.map((d) => ({ lo: d.c - d.w / 2, hi: d.c + d.w / 2, z0: zb - 1, z1: zb + DOOR_H }));
      const h = PART / 2;
      wallFace(SM.plaster, w.ax, w.at - h, -1, w.lo, w.hi, zb, topAt(w.ax, w.at - h), ops, 2.0, f ? limeUp : lime);
      wallFace(SM.plaster, w.ax, w.at + h, 1, w.lo, w.hi, zb, topAt(w.ax, w.at + h), ops, 2.0, f ? limeUp : lime);
      const R = (p0, p1, z0, z1, k = h + 0.012) => (w.ax === "s" ? box(SM.oak, w.at - k, w.at + k, p0, p1, z0, z1, 1.2, oakC) : box(SM.oak, p0, p1, w.at - k, w.at + k, z0, z1, 1.2, oakC));
      R(w.lo, w.hi, zb, zb + 0.1);
      for (const d of w.doors) {
        R(d.c - d.w / 2 - 0.09, d.c - d.w / 2, zb, zb + DOOR_H + 0.02); R(d.c + d.w / 2, d.c + d.w / 2 + 0.09, zb, zb + DOOR_H + 0.02);
        R(d.c - d.w / 2 - 0.12, d.c + d.w / 2 + 0.12, zb + DOOR_H, zb + DOOR_H + 0.14);
        const P = (p, k, z) => (w.ax === "s" ? [w.at + k, p, z] : [p, w.at + k, z]);
        quad(SM.oak, P(d.c - d.w / 2, -h, zb + DOOR_H), P(d.c + d.w / 2, -h, zb + DOOR_H), P(d.c + d.w / 2, h, zb + DOOR_H), P(d.c - d.w / 2, h, zb + DOOR_H), [0, 0, -1], 1.2, oakC);
      }
      // the wall's top, where the dollhouse cut shows it
      if (f === 0) { const P = (p, k) => (w.ax === "s" ? [w.at + k, p, f1 - 0.04] : [p, w.at + k, f1 - 0.04]); quad(SM.plaster, P(w.lo, -h), P(w.hi, -h), P(w.hi, h), P(w.lo, h), [0, 0, 1], 2.0, lime); }
      if (f === 1) for (let p = w.lo + 0.6; p < w.hi - 0.3; p += 1.1) if (!w.doors.some((d) => Math.abs(p - d.c) < d.w / 2 + 0.25)) R(p - 0.05, p + 0.05, zb, Math.min(topAt(w.ax, w.at)(p) - 0.05, zb + 2.4), h + 0.006);
    }
  }

  // ---- the hearth: a stone breast on the chimney's end wall, an open fire ----
  const flames = [];
  {
    const H = plan.hearth, B = H.breast, e = H.e, t = H.t, back = e > 0 ? B[1] : B[0];
    const op = 0.62, oh = 1.2, rec = 0.42;
    cut(e, 0, 2);
    const sx = (d0, d1) => (e > 0 ? [back - d1, back - d0] : [back + d0, back + d1]);
    const st = [0.82, 0.78, 0.72, 1];
    const [fx0, fx1] = sx(0, 0.55), [rx0, rx1] = sx(0, 0.55 - rec);
    box(SM.stone, fx0, fx1, B[2], t - op, 0, f1 - 0.04, 1.6, st);
    box(SM.stone, fx0, fx1, t + op, B[3], 0, f1 - 0.04, 1.6, st);
    box(SM.stone, fx0, fx1, t - op, t + op, oh, f1 - 0.04, 1.6, st);
    box(SM.stone, rx0, rx1, t - op, t + op, 0, oh, 1.0, soot);
    quad(SM.stone, [fx0, t - op, 0], [fx1, t - op, 0], [fx1, t - op, oh], [fx0, t - op, oh], [0, 1, 0], 1.0, soot);
    quad(SM.stone, [fx1, t + op, 0], [fx0, t + op, 0], [fx0, t + op, oh], [fx1, t + op, oh], [0, -1, 0], 1.0, soot);
    quad(SM.stone, [fx0, t - op, oh], [fx1, t - op, oh], [fx1, t + op, oh], [fx0, t + op, oh], [0, 0, -1], 1.0, soot);
    const [bx0, bx1] = sx(0.5, 0.62);
    box(SM.oak, bx0, bx1, t - op - 0.25, t + op + 0.25, oh - 0.02, oh + 0.24, 1.2, oakDk);
    cut(0, 0, 0);
    const [hx0, hx1] = sx(0.55 - rec, 0.55 + 0.7);
    box(SM.stone, hx0, hx1, t - op - 0.2, t + op + 0.2, 0, 0.035, 1.0, [0.72, 0.68, 0.62, 1]);
    const fd = sx(0.2, 0.46), fc = (fd[0] + fd[1]) / 2;
    for (const y of [t - 0.28, t + 0.28]) { box(SM.iron, fd[0], fd[1], y - 0.02, y + 0.02, 0.03, 0.1, 1, [0.18, 0.17, 0.16, 1]); const fp = e > 0 ? fd[0] : fd[1]; box(SM.iron, fp - 0.02, fp + 0.02, y - 0.02, y + 0.02, 0.03, 0.32, 1, [0.18, 0.17, 0.16, 1]); }
    for (const [dx, dz, a] of [[-0.05, 0.13, 0.15], [0.06, 0.15, -0.25], [0.0, 0.23, 0.05]]) SM.oak.obox([fc + dx, t, dz], [0.05, 0, 0], [Math.sin(a) * 0.3, 0.3, 0], [0, 0, 0.05], 0.6, [0.32, 0.24, 0.18, 1]);
    for (let k = 0; k < 9; k++) { const x = fc + (hash(k * 2.1) - 0.5) * 0.24, y = t + (hash(k * 3.7) - 0.5) * 0.55; SM.flame.ball(x, y, 0.06 + hash(k) * 0.05, 0.06, 0.08, 0.05, [1, 0.42 + 0.2 * hash(k * 5.1), 0.12, 1], 6); }
    for (let k = 0; k < 4; k++) { const x = fc + (k - 1.5) * 0.05, y = t + (hash(k * 9.1) - 0.5) * 0.3; SM.flame.ball(x, y, 0.3, 0.05, 0.07, 0.17 + 0.05 * hash(k), [1, 0.62, 0.24, 1], 6); }
    flames.push({ p: [fc, t, 0.35] });
    const cx = e > 0 ? back - 0.12 : back + 0.12;
    SM.iron.cyl(cx, t - op + 0.1, 0.1, oh - 0.1, 0.02, 0.02, 6, [0.18, 0.17, 0.16, 1]);
    SM.iron.obox([(cx + fc) / 2, t - op + 0.35, oh - 0.25], [(fc - cx) / 2, 0, 0], [0, 0.012, 0], [0, 0, 0.012], 1, [0.18, 0.17, 0.16, 1]);
    cut(e, 0, 2);
    const Fl = H.flue;
    box(SM.stone, Fl[0], Fl[1], Fl[2], Fl[3], f1, S.ceil((Fl[0] + Fl[1]) / 2, (Fl[2] + Fl[3]) / 2) + 0.3, 1.6, st);
  }

  // ---- the stair: oak treads and risers, closed strings, a rail; a rail round the well ----
  {
    const st = plan.stair, A = st.along, w = st.w;
    cut(0, 0, 1);
    const at = (p, q, z) => (A ? [q, p, z] : [p, q, z]);
    const q0 = st.q0, q1 = q0 + w;
    for (let k = 1; k < st.n; k++) {
      const p0 = st.b0 + st.dir * (k - 1) * st.going, p1 = st.b0 + st.dir * k * st.going, z = k * st.rise;
      const a0 = Math.min(p0, p1), a1 = Math.max(p0, p1), nose = st.dir > 0 ? [a0 - 0.025, a1] : [a0, a1 + 0.025];
      if (A) { box(SM.oak, q0, q1, nose[0], nose[1], z - 0.045, z, 0.9, [0.62, 0.5, 0.38, 1], true); box(SM.oak, q0 + 0.01, q1 - 0.01, a0, a1, z - st.rise, z - 0.045, 0.9, [0.46, 0.37, 0.29, 1]); }
      else { box(SM.oak, nose[0], nose[1], q0, q1, z - 0.045, z, 0.9, [0.62, 0.5, 0.38, 1], true); box(SM.oak, a0, a1, q0 + 0.01, q1 - 0.01, z - st.rise, z - 0.045, 0.9, [0.46, 0.37, 0.29, 1]); }
    }
    for (const q of [q0 - 0.03, q1 + 0.03]) {
      const sgn = Math.sign(q - (q0 + q1) / 2), nn = A ? [sgn, 0, 0] : [0, sgn, 0];
      for (let k = 0; k < st.n - 1; k++) {
        const p0 = st.b0 + st.dir * k * st.going, p1 = p0 + st.dir * st.going, z0 = (k + 1) * st.rise + 0.06, z1 = Math.min(f1, (k + 2) * st.rise + 0.06);
        quad(SM.oak, at(p0, q, 0), at(p1, q, 0), at(p1, q, z1), at(p0, q, z0), nn, 1.1, [0.52, 0.42, 0.32, 1]);
      }
    }
    { const pt = st.b0 + st.dir * st.run; quad(SM.oak, at(pt, q0, 0), at(pt, q1, 0), at(pt, q1, f1 - 0.25), at(pt, q0, f1 - 0.25), A ? [0, st.dir, 0] : [st.dir, 0, 0], 1.1, [0.5, 0.4, 0.3, 1]); }
    const room = plan.floors[0].rooms.find((r) => r.id === st.room).r;
    const wallSide = st.edge === 0 || st.edge === 2 ? q0 : q1, openSide = (wallSide === q0 ? q1 : q0) + (wallSide === q0 ? 0.03 : -0.03);
    if (Math.abs(openSide - (A ? room[0] : room[2])) > 0.08 && Math.abs(openSide - (A ? room[1] : room[3])) > 0.08) {
      const pB = st.b0, pT = st.b0 + st.dir * st.run, L = Math.hypot(pT - pB, f1);
      SM.oak.obox(at((pB + pT) / 2, openSide, (0.95 + f1 + 0.9) / 2), A ? [0.03, 0, 0] : [0, 0.03, 0], A ? [0, (pT - pB) / 2, (f1 - 0.05) / 2] : [(pT - pB) / 2, 0, (f1 - 0.05) / 2], [0, 0, 0.035 * Math.abs(pT - pB) / L], 1.2, oakDk);
      for (let k = 0; k < st.n - 1; k += 2) { const p = st.b0 + st.dir * (k + 0.5) * st.going, z = (k + 1) * st.rise, c = at(p, openSide, 0); SM.oak.cyl(c[0], c[1], z, z + 0.9, 0.018, 0.018, 6, oakC); }
      const c = at(pB, openSide, 0); SM.oak.box(c[0], c[1], 0.55, 0.05, 0.05, 0.55, [1, 0], [0, 1], 1.2, oakDk);
    }
    const h = st.well, zR = f1 + 0.92;
    for (const [ax, c, lo, hi] of [["s", h[0], h[2], h[3]], ["s", h[1], h[2], h[3]], ["t", h[2], h[0], h[1]], ["t", h[3], h[0], h[1]]]) {
      const isTop = A ? ax === "t" && Math.abs(c - (st.dir > 0 ? h[3] : h[2])) < 1e-3 : ax === "s" && Math.abs(c - (st.dir > 0 ? h[1] : h[0])) < 1e-3;
      const isWall = A ? ax === "s" && (Math.abs(c - U[0]) < 0.06 || Math.abs(c - U[1]) < 0.06) : ax === "t" && (Math.abs(c - U[2]) < 0.06 || Math.abs(c - U[3]) < 0.06);
      if (isTop || isWall) continue;
      if (ax === "s") { box(SM.oak, c - 0.035, c + 0.035, lo, hi, zR - 0.07, zR, 1.2, oakDk); for (let p = lo; p <= hi + 1e-3; p += 0.3) box(SM.oak, c - 0.02, c + 0.02, p - 0.02, p + 0.02, f1, zR, 1.2, oakC); }
      else { box(SM.oak, lo, hi, c - 0.035, c + 0.035, zR - 0.07, zR, 1.2, oakDk); for (let p = lo; p <= hi + 1e-3; p += 0.3) box(SM.oak, p - 0.02, p + 0.02, c - 0.02, c + 0.02, f1, zR, 1.2, oakC); }
    }
  }
  cut(0, 0, 0);

  const structure = new THREE.Group(); structure.name = "home-structure"; scene.add(structure);
  for (const k of KEYS) { const m = SM[k]; if (!m.i.length) continue; const mesh = new THREE.Mesh(m.geometry(), M[k]); mesh.name = "home-" + k; mesh.castShadow = mesh.receiveShadow = LIT(k); structure.add(mesh); }

  // ---- light ----
  const sun = new THREE.DirectionalLight(0xfff0d8, 3.0);
  sun.castShadow = true; sun.shadow.mapSize.set(phone ? 1024 : 2048, phone ? 1024 : 2048); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.03;
  { const k = Math.max(S.a, S.b) + 2, c = sun.shadow.camera; c.left = -k; c.right = k; c.top = k; c.bottom = -k; c.near = 1; c.far = 70; }
  scene.add(sun, sun.target);
  const hemi = new THREE.HemisphereLight(0xffe7c8, 0x3a2a1c, 1.0); scene.add(hemi);
  const hearthL = new THREE.PointLight(0xff8a3c, 0, 8, 1.6); scene.add(hearthL);
  const lampL = [0, 1, 2].map(() => { const l = new THREE.PointLight(0xffb468, 0, 5.5, 1.7); scene.add(l); return l; });
  const winL = [0, 1].map(() => { const l = new THREE.PointLight(0xfff2de, 0, 6.5, 1.5); scene.add(l); return l; });
  let night = 0, lightAt = { x: 0, y: 0, f: 0 }, shadowDirty = true;
  function setSky() {
    const k = sky() || { dir: new THREE.Vector3(0.5, 0.6, 0.3).normalize(), el: 34, night: 0, col: new THREE.Color(1, 0.94, 0.84), cloud: 0 };
    night = k.night;
    const d = k.dir, cx = d.x, cy = -d.z, cz = d.y;
    const s = cx * home.u[0] + cy * home.u[1], t = cx * home.v[0] + cy * home.v[1];
    const ctr = new THREE.Vector3(0, f1 * 0.6, 0);
    sun.position.set(ctr.x + s * 30, ctr.y + Math.max(0.12, cz) * 30, ctr.z - t * 30); sun.target.position.copy(ctr); sun.target.updateMatrixWorld();
    const el = Math.max(0, k.el);
    sun.color.copy(k.col || new THREE.Color(1, 0.92, 0.8)); sun.intensity = (1 - night) * (1 - 0.85 * (k.cloud || 0)) * (2.4 + 2.8 * Math.min(1, el / 30));
    if (night > 0.5) { sun.color.setRGB(0.55, 0.65, 1.0); sun.intensity = 0.18; }
    hemi.intensity = THREE.MathUtils.lerp(1.15, 0.07, night); hemi.color.setRGB(1.0, 0.9, 0.76).lerp(new THREE.Color(0.35, 0.42, 0.62), night);
    hemi.groundColor.setRGB(0.42, 0.31, 0.21).multiplyScalar(1 - 0.7 * night);
    M.win.color.copy(new THREE.Color(1.0, 0.96, 0.88).multiplyScalar(1.15).lerp(new THREE.Color(0.05, 0.08, 0.16), night));
    M.horn.color.setRGB(1, 0.8, 0.5).multiplyScalar(0.35 + 0.9 * night);
    for (const l of winL) l.intensity = (1 - night) * 1.6;
    shadowDirty = true;
  }

  // ---- pieces ----
  const store = { key, edits: loadEdits(key), redo: [] };
  let items = applyEdits(plan.items, store.edits);
  let sel = null, drag = null;
  const pieceGroups = [0, 1].map((f) => { const g = new THREE.Group(); g.name = "home-pieces-" + f; scene.add(g); return g; });
  const ghost = new THREE.Group(); ghost.name = "home-ghost"; scene.add(ghost);
  const ghostMats = {};
  const ghostMat = (k, ok) => {
    const id = k + (ok ? "+" : "-"); if (ghostMats[id]) return ghostMats[id];
    const m = M[k].clone(); m.onBeforeCompile = M[k].onBeforeCompile; m.customProgramCacheKey = M[k].customProgramCacheKey; m.transparent = true; m.opacity = 0.8;
    if (m.emissive) m.emissive.setRGB(ok ? 0.04 : 0.55, ok ? 0.34 : 0.04, ok ? 0.08 : 0.02); else m.color.multiply(new THREE.Color(ok ? 0.6 : 1.4, ok ? 1.3 : 0.5, ok ? 0.6 : 0.4));
    return (ghostMats[id] = m);
  };
  const ringMat = new THREE.MeshBasicMaterial({ color: 0xe8c66a, transparent: true, opacity: 0.9, depthTest: false, side: THREE.DoubleSide });
  const ring = new THREE.Mesh(new THREE.BufferGeometry(), ringMat); ring.renderOrder = 10; ring.visible = false; ring.frustumCulled = false; scene.add(ring);

  /// Lay one piece's parts into meshes (one per material), at its place.
  function pieceInto(MS, it, mode = null) {
    const rc = RECIPES[it.kind]; if (!rc) return;
    const F = plan.floors[it.f], c = Math.cos(it.rot), s = Math.sin(it.rot), z0 = F.z + it.z;
    const P = (x, y, z) => [it.x + x * c - y * s, it.y + x * s + y * c, z0 + z];
    const V = (x, y, z) => [x * c - y * s, x * s + y * c, z];
    if (mode) IMesh.cut = mode;
    else if (rc.mount === "wall") {   // wall pieces are cut with their wall
      const nIn = [-s, c], back = [it.x - nIn[0] * (rc.d / 2 + 0.01), it.y - nIn[1] * (rc.d / 2 + 0.01)], I = F.inner;
      const outer = Math.abs(back[0] - I[0]) < 0.03 || Math.abs(back[0] - I[1]) < 0.03 || Math.abs(back[1] - I[2]) < 0.03 || Math.abs(back[1] - I[3]) < 0.03;
      IMesh.cut = outer ? [-nIn[0], -nIn[1], 2] : [0, 0, 1];
    } else IMesh.cut = [0, 0, 0];
    const tile = { oak: 1.0, cloth: 0.3, straw: 0.5, stone: 1.2 };
    const C4 = (col) => [col[0], col[1], col[2], 1];
    const b = {
      box: (m, x, y, z, hx, hy, hz, col) => { const p = P(x, y, z); MS[m].box(p[0], p[1], p[2], hx, hy, hz, [c, s], [-s, c], tile[m] || 1, C4(col), false); },
      cyl: (m, x, y, za, zb, r0, r1, seg, col, cap = true) => { const p = P(x, y, 0); MS[m].cyl(p[0], p[1], z0 + za, z0 + zb, r0, r1, seg, C4(col), cap, tile[m] || 0.6); },
      ball: (m, x, y, z, rx, ry, rz, col) => { const p = P(x, y, z); const sw = Math.abs(s) > Math.abs(c); const r = Math.abs(s) > 0.2 && Math.abs(c) > 0.2 ? [(rx + ry) / 2, (rx + ry) / 2] : sw ? [ry, rx] : [rx, ry]; MS[m].ball(p[0], p[1], p[2], r[0], r[1], rz, C4(col), 8, tile[m] || 0.4); },
      tilt: (m, C, X, Y, Z, col) => MS[m].obox(P(...C), V(...X), V(...Y), V(...Z), tile[m] || 1, C4(col)),
      flame: (x, y, z, r) => { const p = P(x, y, z); MS.flame.ball(p[0], p[1], p[2] - r * 0.4, r * 0.55, r * 0.55, r * 1.4, [1, 0.7, 0.3, 1], 6); },
    };
    rc.build(b, it);
  }
  function lightOf(it) { const rc = RECIPES[it.kind]; if (!rc.light) return null; const F = plan.floors[it.f], c = Math.cos(it.rot), s = Math.sin(it.rot), [x, y, z] = rc.light; return [it.x + x * c - y * s, it.y + x * s + y * c, F.z + it.z + z]; }
  /// Rebuild the merged pieces of a floor (all but the one chosen or dragged).
  function rebuild(f) {
    const g = pieceGroups[f];
    for (const m of g.children) m.geometry.dispose(); g.clear();
    const MS = meshSet();
    for (const it of items) if (it.f === f && it.id !== sel && !(drag && drag.it.id === it.id)) pieceInto(MS, it);
    for (const k of KEYS) { const m = MS[k]; if (!m.i.length) continue; const mesh = new THREE.Mesh(m.geometry(), M[k]); mesh.castShadow = mesh.receiveShadow = LIT(k); mesh.name = "home-" + k + "-" + f; g.add(mesh); }
    shadowDirty = true;
  }
  function rebuildGhost() {
    for (const m of ghost.children) m.geometry.dispose(); ghost.clear(); ring.visible = false;
    const it = drag ? drag.it : sel ? items.find((q) => q.id === sel) : null; if (!it) return;
    const MS = meshSet();
    pieceInto(MS, it, [0, 0, 0]);
    const ok = drag ? drag.ok : true;
    for (const k of KEYS) { const m = MS[k]; if (!m.i.length) continue; const mesh = new THREE.Mesh(m.geometry(), drag ? ghostMat(k, ok) : M[k]); mesh.castShadow = !drag && LIT(k); mesh.receiveShadow = LIT(k); mesh.name = "home-ghost-" + k; ghost.add(mesh); }
    const rc = RECIPES[it.kind], F = plan.floors[it.f], P = corners(it.x, it.y, rc.w / 2 + 0.04, rc.d / 2 + 0.04, it.rot), Q = corners(it.x, it.y, rc.w / 2 + 0.09, rc.d / 2 + 0.09, it.rot);
    const z = F.z + (rc.mount === "wall" ? it.z - 0.02 : it.z) + 0.012, pos = [];
    for (let k = 0; k < 4; k++) { const a = P[k], b2 = P[(k + 1) % 4], A2 = Q[k], B2 = Q[(k + 1) % 4]; for (const p of [a, b2, B2, a, B2, A2]) pos.push(p[0], z, -p[1]); }
    ring.geometry.dispose(); ring.geometry = new THREE.BufferGeometry(); ring.geometry.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    ringMat.color.set(drag ? (ok ? 0x7ee07a : 0xff5a3c) : 0xe8c66a); ring.visible = true;
    shadowDirty = true;
  }
  rebuild(0); rebuild(1);

  // ---- camera and views ----
  const camera = new THREE.PerspectiveCamera(50, 1, 0.05, 200);
  let floor = 0, mode = "doll";
  const frontN = S.frontSide === 0 ? [1, 0] : S.frontSide === 1 ? [-1, 0] : S.frontSide === 2 ? [0, 1] : [0, -1];
  const frontHd = Math.atan2(-frontN[0], -frontN[1]) / D2R;
  /// The opening dollhouse view: the whole floor in the picture, its long side up the screen on a
  /// tall one (across on a wide one), from the front's side.
  function homeView() {
    const asp = camera.aspect || 0.5, tall = asp < 1, longS = S.a >= S.b;
    const opts = (longS === tall ? [90, -90] : [0, 180]);
    const near = (h) => Math.abs(((h - frontHd + 540) % 360) - 180);
    const hd = opts.sort((x, y) => near(x) - near(y))[0] + (tall ? 8 : 18);
    const along = (hd - (tall ? 8 : 18)) % 180 === 0 ? S.b : S.a, across = along === S.a ? S.b : S.a;
    const p = 56, tv = Math.tan(23 * D2R), th = tv * asp;
    const dist = Math.max((along * (Math.sin(p * D2R) + 0.22) + 1.4) / tv, (across * 1.12 + 1.2) / th, 6);
    return { x: 0, y: 0, heading: hd, pitch: p, dist };
  }
  const want = homeView(), now = { ...want };
  const walker = { x: 0, y: 0, z: 0, f: 0, hd: 0, look: -6, stair: false, vx: 0, vy: 0, init: false };
  function placeCam() {
    if (mode === "walk") {
      const roof = walker.z > f1 * 0.5 ? S.ceil(walker.x, walker.y) - 0.18 : f1 - 0.3;
      const ez = Math.min(walker.z + 1.6, roof);
      camera.position.set(walker.x, ez, -walker.y);
      const h = walker.hd * D2R, p = walker.look * D2R;
      camera.lookAt(walker.x + Math.sin(h) * Math.cos(p), ez + Math.sin(p), -(walker.y + Math.cos(h) * Math.cos(p)));
      camera.fov = 64; camera.near = 0.05;
      CUT.uCutZ.value = 1e3; CUT.uTopZ.value = 1e3;
    } else {
      const c = now, h = c.heading * D2R, p = c.pitch * D2R, fz = plan.floors[floor].z + 0.6, back = c.dist * Math.cos(p);
      camera.position.set(c.x - Math.sin(h) * back, fz + c.dist * Math.sin(p), -(c.y - Math.cos(h) * back));
      camera.lookAt(c.x, fz, -c.y);
      camera.fov = 46; camera.near = 0.1;
      CUT.uCutZ.value = plan.floors[floor].z + 1.25;
      CUT.uTopZ.value = floor === 0 ? f1 - 0.3 : 1e3;
    }
    CUT.uCamL.value.set(camera.position.x, -camera.position.z);
    camera.updateMatrixWorld();
    pieceGroups[0].visible = mode === "walk" || floor === 0;
    pieceGroups[1].visible = mode === "walk" || floor === 1;
  }
  function setLights() {
    const t = performance.now() / 1000, hf = flames[0];
    hearthL.position.set(hf.p[0], hf.p[2] + 0.25, -hf.p[1]);
    hearthL.intensity = THREE.MathUtils.lerp(2.4, 7.0, night) * (0.86 + 0.1 * Math.sin(t * 13.1) + 0.06 * Math.sin(t * 29.7));
    const fNow = mode === "walk" ? (walker.z > f1 * 0.5 ? 1 : 0) : floor;
    const at = mode === "walk" ? [walker.x, walker.y] : [now.x, now.y];
    const ls = items.filter((it) => RECIPES[it.kind].light && it.f === fNow).map((it) => ({ it, p: lightOf(it) })).sort((a, b) => Math.hypot(a.p[0] - at[0], a.p[1] - at[1]) - Math.hypot(b.p[0] - at[0], b.p[1] - at[1]));
    lampL.forEach((l, i) => { const q = ls[i]; if (!q) { l.intensity = 0; return; } l.position.set(q.p[0], q.p[2] + 0.04, -q.p[1]); l.intensity = Math.max(0.15, night) * 2.6 * (0.92 + 0.08 * Math.sin(t * 11 + i * 2)); });
    for (let f = 0; f < 2; f++) {
      const ws = winList.filter((w) => w.f === f), l = winL[f];
      if (!ws.length) { l.intensity = 0; continue; }
      const m = ws.reduce((a, w) => [a[0] + w.c[0] + (w.ax === "s" ? w.n * 1.2 : 0), a[1] + w.c[1] + (w.ax === "t" ? w.n * 1.2 : 0)], [0, 0]).map((v) => v / ws.length);
      l.position.set(m[0], plan.floors[f].z + 1.7, -m[1]);
    }
    lightAt = { x: +at[0].toFixed(2), y: +at[1].toFixed(2), f: fNow, lamps: ls.slice(0, 3).map((q) => q.it.id) };
  }

  // ---- walking ----
  const keys = new Set();
  function solidsFor(f, onStair) {
    const F = plan.floors[f], out = [], st = plan.stair, I = F.inner;
    out.push([I[0] - 1, I[0], I[2] - 1, I[3] + 1], [I[1], I[1] + 1, I[2] - 1, I[3] + 1], [I[0] - 1, I[1] + 1, I[2] - 1, I[2]], [I[0] - 1, I[1] + 1, I[3], I[3] + 1]);
    for (const w of F.parts) {
      const cs = [w.lo, ...w.doors.flatMap((d) => [d.c - d.w / 2, d.c + d.w / 2]), w.hi].sort((a, b) => a - b);
      for (let i = 0; i < cs.length; i += 2) { const a = cs[i], b = cs[i + 1]; if (b - a < 1e-3) continue; out.push(w.ax === "s" ? [w.at - PART / 2, w.at + PART / 2, a, b] : [a, b, w.at - PART / 2, w.at + PART / 2]); }
    }
    if (f === 0) { out.push(plan.hearth.breast); if (!onStair) out.push(st.body); } else { out.push(plan.hearth.flue); if (!onStair) out.push(st.well); }
    if (onStair) { const q0 = st.q0, q1 = st.q0 + st.w; if (st.along) out.push([q0 - 0.3, q0, st.s0 - 0.6, st.s1 + 0.6], [q1, q1 + 0.3, st.s0 - 0.6, st.s1 + 0.6]); else out.push([st.s0 - 0.6, st.s1 + 0.6, q0 - 0.3, q0], [st.s0 - 0.6, st.s1 + 0.6, q1, q1 + 0.3]); }
    return out;
  }
  function pushOut(x, y, r, rects, polys) {
    for (let it = 0; it < 3; it++) {
      for (const R of rects) {
        const cx = Math.max(R[0], Math.min(x, R[1])), cy = Math.max(R[2], Math.min(y, R[3])), dx = x - cx, dy = y - cy, d = Math.hypot(dx, dy);
        if (d >= r) continue;
        if (d > 1e-6) { x = cx + dx / d * r; y = cy + dy / d * r; } else { const l = [x - R[0], R[1] - x, y - R[2], R[3] - y], k = l.indexOf(Math.min(...l)); if (k === 0) x = R[0] - r; else if (k === 1) x = R[1] + r; else if (k === 2) y = R[2] - r; else y = R[3] + r; }
      }
      for (const o of polys) {
        const c = Math.cos(-o.rot), s = Math.sin(-o.rot), lx = (x - o.x) * c - (y - o.y) * s, ly = (x - o.x) * s + (y - o.y) * c;
        const qx = Math.max(-o.hw, Math.min(lx, o.hw)), qy = Math.max(-o.hd, Math.min(ly, o.hd)), dx = lx - qx, dy = ly - qy, d = Math.hypot(dx, dy);
        if (d >= r) continue;
        let nx, ny; if (d > 1e-6) { nx = qx + dx / d * r; ny = qy + dy / d * r; } else { const l = [lx + o.hw, o.hw - lx, ly + o.hd, o.hd - ly], k = l.indexOf(Math.min(...l)); nx = k === 0 ? -o.hw - r : k === 1 ? o.hw + r : lx; ny = k === 2 ? -o.hd - r : k === 3 ? o.hd + r : ly; }
        const c2 = Math.cos(o.rot), s2 = Math.sin(o.rot); x = o.x + nx * c2 - ny * s2; y = o.y + nx * s2 + ny * c2;
      }
    }
    return [x, y];
  }
  function stairProg(x, y) {
    const st = plan.stair, along = st.along ? y : x, cross = st.along ? x : y;
    if (cross < st.q0 - 0.05 || cross > st.q0 + st.w + 0.05) return null;
    return (along - st.b0) * st.dir / st.run;
  }
  /// One step of the walker: dt seconds, f forward and r right (-1..1), turn (radians).
  function walkStep(dt, f, r, turn = 0) {
    const Wk = walker; Wk.hd += turn / D2R;
    const sp = 1.3, h = Wk.hd * D2R;
    const tvx = (Math.sin(h) * f + Math.cos(h) * r) * sp, tvy = (Math.cos(h) * f - Math.sin(h) * r) * sp;
    const k = 1 - Math.exp(-dt / 0.12); Wk.vx += (tvx - Wk.vx) * k; Wk.vy += (tvy - Wk.vy) * k;
    const n = Math.max(1, Math.ceil(dt / (1 / 30)));
    for (let i = 0; i < n; i++) {
      const d = dt / n; let x = Wk.x + Wk.vx * d, y = Wk.y + Wk.vy * d;
      const p = stairProg(x, y), pNow = stairProg(Wk.x, Wk.y);
      // on at the foot or the head: within 0.3 m of its end, moving onto it (its body is solid otherwise)
      const run = plan.stair.run, m = 0.3 / run;
      if (!Wk.stair && p != null && pNow != null && ((Wk.f === 0 && pNow < 0.05 && p > -m && p > pNow) || (Wk.f === 1 && pNow > 0.95 && p < 1 + m && p < pNow))) Wk.stair = true;
      const fl = Wk.stair ? (Wk.z > f1 * 0.5 ? 1 : 0) : Wk.f;
      const polys = items.filter((o) => o.f === fl && o.z < 1.2 && RECIPES[o.kind].mount !== "under" && RECIPES[o.kind].mount !== "wall" && RECIPES[o.kind].h > 0.25).map((o) => ({ x: o.x, y: o.y, rot: o.rot, hw: RECIPES[o.kind].w / 2, hd: RECIPES[o.kind].d / 2 }));
      [x, y] = pushOut(x, y, 0.22, solidsFor(fl, Wk.stair), Wk.stair ? [] : polys);
      Wk.x = x; Wk.y = y;
      if (Wk.stair) {
        const q = stairProg(x, y) ?? pNow ?? 0;
        if (q < -0.4 / run) { Wk.stair = false; Wk.f = 0; } else if (q > 1 + 0.4 / run) { Wk.stair = false; Wk.f = 1; }
        Wk.z = Math.max(0, Math.min(1, q)) * f1;
      } else Wk.z = plan.floors[Wk.f].z;
    }
  }
  /// Put the walker in a room (its middle, or the nearest clear spot), looking along heading.
  function walkTo(roomId, hd = null, x = null, y = null) {
    const F = plan.floors.findIndex((Fl) => Fl.rooms.some((r) => r.id === roomId)); if (F < 0) return false;
    const r = plan.floors[F].rooms.find((q) => q.id === roomId).r;
    Object.assign(walker, { x: x ?? (r[0] + r[1]) / 2, y: y ?? (r[2] + r[3]) / 2, f: F, z: plan.floors[F].z, stair: false, vx: 0, vy: 0, hd: hd ?? walker.hd, init: true });
    walkStep(0.001, 0, 0);
    return true;
  }

  // ---- decorating ----
  /// Whether a list of pieces leaves some room (or the stair) out of reach on foot.
  const shut = (its) => Object.values(reachable(plan, its).rooms).some((v) => !v);
  /// Keep the changes, unless (moving or adding a floor piece) they would shut a room off; false then.
  function commit(ops) {
    if (!ops.length) return false;
    if (ops.some((o) => o.op === "add" || o.op === "set")) {
      const next = applyEdits(plan.items, [...store.edits, ...ops]);
      if (shut(next) && !shut(items)) { rebuild(0); rebuild(1); rebuildGhost(); lastRefused = "It would block the way"; return false; }
    }
    lastRefused = "";
    const g = store.edits.reduce((m, e) => Math.max(m, e.g || 0), 0) + 1;
    for (const o of ops) store.edits.push({ ...o, g });
    store.redo = [];
    saveEdits(store.key, store.edits);
    items = applyEdits(plan.items, store.edits);
    rebuild(0); rebuild(1); rebuildGhost();
    return true;
  }
  let lastRefused = "";
  const R3 = (v) => +v.toFixed(3);
  const setOp = (it) => ({ op: "set", id: it.id, x: R3(it.x), y: R3(it.y), z: R3(it.z), rot: +it.rot.toFixed(4), f: it.f, on: it.on });
  const addOp = (id, it, extra = {}) => ({ op: "add", id, kind: it.kind, f: it.f, x: R3(it.x), y: R3(it.y), z: R3(it.z), rot: +it.rot.toFixed(4), on: it.on, ...extra });
  const children = (id) => items.filter((q) => q.on === id);
  /// Where a piece would stand with its middle at (x, y) on floor f: on the floor, on a top it is
  /// over, or against the nearest wall; returns the piece as it would be and whether it fits.
  function settle(it0, x, y, f) {
    const rc = RECIPES[it0.kind], it = { ...it0, f, x, y };
    if (rc.mount === "wall") {
      let best = null, bd = 1.6;
      for (const fc of wallFaces(plan, f)) {
        const p = fc.ax === "s" ? y : x, o = fc.ax === "s" ? x : y, d = Math.abs(o - fc.at);
        if (p < fc.lo - 0.2 || p > fc.hi + 0.2) continue;
        if ((o - fc.at) * fc.n < -0.3) continue;   // the face must look toward the point
        if (d < bd) { bd = d; best = fc; }
      }
      if (!best) return { it, ok: false };
      const p = Math.max(best.lo + rc.w / 2 + 0.03, Math.min(best.hi - rc.w / 2 - 0.03, best.ax === "s" ? y : x));
      Object.assign(it, onFace(best, p, rc), { z: rc.wallZ, on: undefined });
      return { it, ok: faceClear(plan, f, best, p, rc.wallZ, rc) && fits(plan, items, it, new Set([it0.id])).ok };
    }
    it.on = undefined; it.z = 0;
    if (rc.mount === "top") {
      const sup = supportsOn(items.filter((q) => q.id !== it0.id), f).filter((s) => inPoly(s.P, x, y)).sort((a, b) => b.z - a.z)[0];
      if (sup) { it.z = sup.z; it.on = sup.id; if (!corners(x, y, rc.w / 2, rc.d / 2, it.rot).every(([px, py]) => inPoly(sup.P, px, py))) return { it, ok: false }; }
    }
    return { it, ok: fits(plan, items, it, new Set([it0.id, ...children(it0.id).map((q) => q.id)])).ok };
  }
  /// A free spot for a new piece near (x, y) on floor f, searched outward.
  /// With way, only a spot that leaves every room reachable (if they all are now).
  function freeSpot(kind, x, y, f, rot = 0, way = false, extra = {}) {
    const free = way && !shut(items);
    let checks = 0;
    for (let r = 0; r <= 4; r += 0.2) { const n = Math.max(1, Math.round(r * 12)); for (let k = 0; k < n; k++) {
      const a = (k / n) * Math.PI * 2, px = x + Math.cos(a) * r, py = y + Math.sin(a) * r;
      const s = settle({ id: "_new", kind, f, x: px, y: py, z: 0, rot, ...extra }, px, py, f);
      if (!s.ok) continue;
      if (!free) return s.it;
      if (++checks > 30) return null;
      if (!shut([...items, { ...s.it, id: "_new" }])) return s.it;
    } }
    return null;
  }
  const curFloor = () => (mode === "walk" ? (walker.z > f1 * 0.5 ? 1 : 0) : floor);
  function addPiece(kind, at = null) {
    const f = curFloor();
    const c = at || (mode === "walk" ? [walker.x + Math.sin(walker.hd * D2R) * 1.2, walker.y + Math.cos(walker.hd * D2R) * 1.2] : [now.x, now.y]);
    const hd = mode === "walk" ? walker.hd : now.heading;
    const it = freeSpot(kind, c[0], c[1], f, Math.round(-hd / 90) * Math.PI / 2 + Math.PI, true);
    if (!it) return null;
    const id = nextEditId(store.edits);
    const was = sel; sel = id; if (!commit([addOp(id, it)])) { sel = was; return null; }
    return id;
  }
  function select(id) { sel = id && items.some((q) => q.id === id) ? id : null; rebuild(0); rebuild(1); rebuildGhost(); return sel; }
  /// Drag the chosen piece (or, with kind, a new one from the catalogue) to plan point (x, y): phase start | move | end.
  function dragTo(phase, x, y, kind = null) {
    if (phase === "start") {
      const base = kind ? { id: "_new", kind, f: curFloor(), x, y, z: 0, rot: Math.round(-now.heading / 90) * Math.PI / 2 + Math.PI } : items.find((q) => q.id === sel);
      if (!base) return null;
      drag = { it: { ...base }, ok: false, from: { ...base }, kind, kids: kind ? [] : children(base.id).map((q) => ({ ...q, dx: q.x - base.x, dy: q.y - base.y, dz: q.z - base.z })) };
      if (!kind) rebuild(base.f);
    }
    if (!drag) return null;
    if (phase !== "end") {
      if (x != null) { const s = settle(drag.it, x, y, drag.it.f); drag.it = s.it; drag.ok = s.ok; }
      rebuildGhost();
      return { ok: drag.ok, it: { ...drag.it } };
    }
    const d = drag; drag = null;
    if (d.ok) {
      if (d.kind) { const id = nextEditId(store.edits), was = sel; sel = id; if (!commit([addOp(id, d.it)])) { sel = was; d.ok = false; } }
      else {
        const ops = [setOp(d.it)];
        for (const k of d.kids) ops.push(setOp({ ...k, x: d.it.x + k.dx, y: d.it.y + k.dy, z: d.it.z + k.dz }));
        if (!commit(ops)) d.ok = false;
      }
    }
    rebuild(0); rebuild(1); rebuildGhost();
    return { ok: d.ok };
  }
  /// While dragging: turn the carried piece to rot (snapped to 15 degrees).
  function dragTurn(rot) {
    if (!drag) return null;
    const step = 15 * D2R; drag.it.rot = Math.round(rot / step) * step;
    const s = settle(drag.it, drag.it.x, drag.it.y, drag.it.f); drag.it = s.it; drag.ok = s.ok;
    rebuildGhost(); return { ok: drag.ok };
  }
  /// Turn the chosen piece by da radians (or to an angle), snapped to 15 degrees; false if it would not fit.
  function rotateSel(da, absolute = null) {
    const it = items.find((q) => q.id === sel); if (!it || RECIPES[it.kind].mount === "wall") return false;
    const step = 15 * D2R, rot = Math.round((absolute ?? it.rot + da) / step) * step;
    if (Math.abs(rot - it.rot) < 1e-4) return true;
    const cand = { ...it, rot };
    if (!fits(plan, items, cand, new Set([it.id, ...children(it.id).map((q) => q.id)])).ok) return false;
    const ops = [setOp(cand)];
    for (const k of children(it.id)) { const c = Math.cos(rot - it.rot), sn = Math.sin(rot - it.rot), dx = k.x - it.x, dy = k.y - it.y; ops.push(setOp({ ...k, x: it.x + dx * c - dy * sn, y: it.y + dx * sn + dy * c, rot: k.rot + rot - it.rot })); }
    return commit(ops);
  }
  function paintSel(what) {
    const it = items.find((q) => q.id === sel); if (!it) return null;
    const rc = RECIPES[it.kind];
    if (what === "wood" && rc.paint.includes("wood")) { const fin = ((it.fin ?? 0) + 1) % WOOD.length; commit([{ op: "paint", id: it.id, fin }]); return WOOD[fin][0]; }
    if (what === "cloth" && rc.paint.includes("cloth")) { const col = ((it.col ?? 1) + 1) % CLOTH.length; commit([{ op: "paint", id: it.id, col }]); return CLOTH[col][0]; }
    return null;
  }
  function duplicateSel() {
    const it = items.find((q) => q.id === sel); if (!it) return null;
    const rc = RECIPES[it.kind];
    const sp = freeSpot(it.kind, it.x + Math.max(rc.w, rc.d) * 0.6 + 0.15, it.y, it.f, it.rot, true);
    if (!sp) return null;
    const id = nextEditId(store.edits), was = sel; sel = id;
    if (commit([addOp(id, sp, { col: it.col, fin: it.fin })])) return id;
    sel = was; return null;
  }
  function removeSel() { const it = items.find((q) => q.id === sel); if (!it) return false; const ops = [{ op: "del", id: it.id }, ...children(it.id).map((k) => ({ op: "del", id: k.id }))]; sel = null; commit(ops); return true; }
  const reload = () => { items = applyEdits(plan.items, store.edits); if (sel && !items.some((q) => q.id === sel)) sel = null; rebuild(0); rebuild(1); rebuildGhost(); };
  function undo() { if (!store.edits.length) return false; const g = store.edits[store.edits.length - 1].g; store.redo.push(store.edits.filter((e) => e.g === g)); store.edits = store.edits.filter((e) => e.g !== g); saveEdits(store.key, store.edits); reload(); return true; }
  function redo() { const grp = store.redo.pop(); if (!grp) return false; store.edits.push(...grp); saveEdits(store.key, store.edits); reload(); return true; }
  function resetAll() { store.edits = []; store.redo = []; saveEdits(store.key, []); sel = null; reload(); }

  /// The piece under a screen ray (on the floor shown, or the walker's), nearest first.
  function pick(ray) {
    const fNow = curFloor();
    let best = null, bt = 1e9;
    const o = ray.origin, d = ray.direction;
    for (const it of items) {
      if (it.f !== fNow) continue;
      const rc = RECIPES[it.kind], F = plan.floors[it.f];
      const c = Math.cos(-it.rot), s = Math.sin(-it.rot);
      const ox = o.x - it.x, oy = -o.z - it.y, oz = o.y - F.z - it.z, dx = d.x, dy = -d.z, dz = d.y;
      const lo = [ox * c - oy * s, ox * s + oy * c, oz], ld = [dx * c - dy * s, dx * s + dy * c, dz];
      const mn = [-rc.w / 2, -rc.d / 2, 0], mx = [rc.w / 2, rc.d / 2, Math.max(rc.h, 0.06)];
      let t0 = 0, t1 = 1e9, okk = true;
      for (let k = 0; k < 3 && okk; k++) { if (Math.abs(ld[k]) < 1e-9) { if (lo[k] < mn[k] || lo[k] > mx[k]) okk = false; continue; } let a = (mn[k] - lo[k]) / ld[k], b = (mx[k] - lo[k]) / ld[k]; if (a > b) [a, b] = [b, a]; t0 = Math.max(t0, a); t1 = Math.min(t1, b); if (t0 > t1) okk = false; }
      if (!okk) continue;
      if (mode !== "walk" && rc.mount === "wall" && F.z + it.z > CUT.uCutZ.value) continue;   // hidden with its cut wall
      const tt = t0 + (rc.mount === "under" ? 0.5 : 0) - (rc.mount === "top" ? 0.2 : 0);
      if (tt < bt) { bt = tt; best = it; }
    }
    return best;
  }

  function setFloor(f) { floor = Math.max(0, Math.min(1, f)); if (sel && items.find((q) => q.id === sel)?.f !== floor) select(null); placeCam(); shadowDirty = true; return floor; }
  function setMode(m, room = null) {
    mode = m === "walk" ? "walk" : "doll";
    if (mode === "walk") { if (room) walkTo(room); else if (!walker.init) walkTo(floor === 0 ? "entry" : "landing", frontHd); select(null); }
    else if (walker.init) { floor = walker.z > f1 * 0.5 ? 1 : 0; }
    placeCam(); shadowDirty = true; return mode;
  }
  const stickIn = { on: false, f: 0, r: 0 };
  let lastT = performance.now(), stats = {};
  function frame(renderer) {
    const tN = performance.now(), dt = Math.min(0.1, (tN - lastT) / 1000); lastT = tN;
    if (mode === "walk") {
      let f = 0, r = 0, turn = 0;
      if (keys.has("w") || keys.has("arrowup")) f += 1; if (keys.has("s") || keys.has("arrowdown")) f -= 1;
      if (keys.has("d")) r += 1; if (keys.has("a")) r -= 1;
      if (keys.has("arrowleft")) turn -= 1.6 * dt; if (keys.has("arrowright")) turn += 1.6 * dt;
      if (stickIn.on) { f += stickIn.f; r += stickIn.r; }
      walkStep(dt, Math.max(-1, Math.min(1, f)), Math.max(-1, Math.min(1, r)), turn);
    } else for (const k of ["x", "y", "heading", "pitch", "dist"]) { const d = want[k] - now[k]; now[k] = Math.abs(d) > 1e-3 ? now[k] + d * 0.2 : want[k]; }
    render(renderer);
  }
  function render(renderer) {
    placeCam(); setLights();
    M.flame.opacity = 0.82 + 0.13 * Math.sin(performance.now() / 90);
    const tm = renderer.toneMapping, te = renderer.toneMappingExposure, ar = renderer.autoClear;
    renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = THREE.MathUtils.lerp(1.35, 1.6, night);
    renderer.autoClear = true;
    if (shadowDirty) { renderer.shadowMap.needsUpdate = true; shadowDirty = false; }
    renderer.setRenderTarget(null);
    const sz = renderer.getSize(new THREE.Vector2()); camera.aspect = sz.x / Math.max(1, sz.y); camera.updateProjectionMatrix();
    renderer.info.reset();
    renderer.render(scene, camera);
    stats = { calls: renderer.info.render.calls, triangles: renderer.info.render.triangles, geometries: renderer.info.memory.geometries, textures: renderer.info.memory.textures };
    renderer.toneMapping = tm; renderer.toneMappingExposure = te; renderer.autoClear = ar;
  }
  setSky(); placeCam();

  return {
    plan, scene, camera, want, now, walker, keys, stickIn,
    frame, render, setSky, setFloor, setMode, walkTo, walkStep,
    floor: () => floor, mode: () => mode, curFloor,
    groundAt(ray) { const z = plan.floors[curFloor()].z; if (Math.abs(ray.direction.y) < 1e-6) return null; const t = (z - ray.origin.y) / ray.direction.y; if (t < 0) return null; return [ray.origin.x + ray.direction.x * t, -(ray.origin.z + ray.direction.z * t)]; },
    keepIn(c) { const I = plan.floors[floor].inner; c.x = Math.max(I[0] - 1, Math.min(I[1] + 1, c.x)); c.y = Math.max(I[2] - 1, Math.min(I[3] + 1, c.y)); return c; },
    homeView, pick, select, selected: () => sel, dragTo, dragTurn, dragging: () => !!drag, rotateSel, paintSel, duplicateSel, removeSel, undo, redo, resetAll, addPiece, freeSpot,
    refused: () => lastRefused, canUndo: () => store.edits.length > 0, canRedo: () => store.redo.length > 0,
    edits: () => store.edits.map((e) => ({ ...e })),
    items: () => items.map((it) => ({ ...it })),
    catalogue,
    pieceInfo(id) { const it = items.find((q) => q.id === id); if (!it) return null; const rc = RECIPES[it.kind]; return { ...it, name: rc.name, paint: rc.paint, mount: rc.mount, w: rc.w, d: rc.d, h: rc.h, fz: plan.floors[it.f].z }; },
    stats: () => ({ ...stats }),
    lights: () => ({ night, hearth: +hearthL.intensity.toFixed(2), lamps: lampL.map((l) => +l.intensity.toFixed(2)), sun: +sun.intensity.toFixed(2), at: lightAt }),
    info() {
      return {
        floors: plan.floors.map((Fl, f) => ({ z: +Fl.z.toFixed(2), inner: Fl.inner.map((v) => +v.toFixed(2)), rooms: Fl.rooms.map((r) => ({ id: r.id, kind: r.kind, name: r.name, r: r.r.map((v) => +v.toFixed(2)), area: +((r.r[1] - r.r[0]) * (r.r[3] - r.r[2])).toFixed(1), pieces: items.filter((it) => it.f === f && it.room === r.id).length })), doors: Fl.doors.map((d) => ({ rooms: d.rooms, ax: d.ax, at: +d.at.toFixed(2), c: +d.c.toFixed(2) })) })),
        stair: { room: plan.stair.room, n: plan.stair.n, rise: +plan.stair.rise.toFixed(3), going: plan.stair.going, run: +plan.stair.run.toFixed(2), body: plan.stair.body.map((v) => +v.toFixed(2)), foot: plan.stair.foot.map((v) => +v.toFixed(2)) },
        hearth: { e: plan.hearth.e, t: +plan.hearth.t.toFixed(2), breast: plan.hearth.breast.map((v) => +v.toFixed(2)) },
        windows: winList.length, pieces: items.length, generated: plan.items.length,
        problems: problems(plan, items), reach: reachable(plan, items),
        heights: { upperFloor: +f1.toFixed(2), eave: +S.eave.toFixed(2), ridge: +S.ridge.toFixed(2) },
      };
    },
    dispose() { scene.traverse((o) => { if (o.geometry) o.geometry.dispose(); }); for (const m of Object.values(M)) m.dispose(); for (const m of Object.values(ghostMats)) m.dispose(); weave.dispose(); lead.dispose(); },
  };
}
void T_UP;
