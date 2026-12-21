// The houses of the corner, on their real outlines and heights from the map, built as solid
// pieces dressed in photographed material (Poly Haven, CC0) at true scale: rubble-stone plinths
// and ground floors, lime-plastered upper floors with oak framing standing proud of the wall,
// upper floors jettied over the street on joists, windows and doors set back into the wall
// thickness with frames, sills, dark glass or shutters, roofs with real thickness, overhanging
// eaves and verges, a row of ridge tiles, and chimney stacks. All the houses share one draw
// call per material.
import { buildAegeanHouse, planSite } from "./tekton.js";
import * as THREE from "three";
import { HEX_GLSL } from "./hex.js";
import { loadSet } from "./ground.js";
import { BAKE, BAKE_GLSL } from "./bake.js";
import { buildWall } from "./wall.js";
import { classify, rectsFor, styleOpenings, buttresses, castleBody, partUse, useExtras } from "./castles.js";

const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };

// Decode the mip chain directly into a GPU texture. Avoid spinning up one
// WASM worker per map on phones. Existing stone is also the offline fallback.
async function limestone(base, phone, renderer) {
  const { KTX2Loader } = await import("three/addons/loaders/KTX2Loader.js");
  const path = window.TOWN_BASIS_BASE || "/node_modules/three/examples/jsm/libs/basis/";
  const loader = new KTX2Loader().setTranscoderPath(path).setWorkerLimit(phone ? 1 : 2).detectSupport(renderer);
  const prefix = base + "tex/" + (phone ? "tekton-small-" : "tekton-");
  let timer, expired = false;
  try {
    // A worker killed by memory pressure can leave an unresolved decode.
    const pending = Promise.allSettled(["c","n","a"].map(k =>
      loader.loadAsync(prefix + k + ".ktx2").then(t => {
        if (expired) t.dispose();
        return t;
      })));
    const maps = await Promise.race([pending, new Promise((_, reject) => {
      timer = setTimeout(() => {
        expired = true;
        reject(new Error("Stone decoder timeout"));
      }, phone ? 6000 : 12000);
    })]);
    const error = maps.find(t => t.status === "rejected");
    if (error) {
      for (const t of maps) t.value?.dispose();
      throw error.reason;
    }
    const [c,n,a] = maps.map(({value:t}) => {
      t.wrapS = t.wrapT = THREE.RepeatWrapping;
      t.anisotropy = phone ? 2 : 8;
      return t;
    });
    return {c,n,a,h:null};
  } finally { clearTimeout(timer); loader.dispose(); }
}

export async function loadHouseArt(base, tekton = false, phone = false, renderer = null) {
  const names = ["clay", "slate", "plaster", "stone", "oak", "thatch", "shutter"];
  const sets = await Promise.all(names.map(async n => {
    if (tekton && n === "stone" && globalThis.TOWN_WEBP_STONE) return loadSet(base,"tekton-small");
    if (tekton && n === "stone" && renderer && typeof Worker !== "undefined") {
      try { return await limestone(base, phone, renderer); }
      catch (error) { console.warn("Using standard masonry", error); }
    }
    return loadSet(base,n);
  }));
  return Object.fromEntries(names.map((n, i) => [n, sets[i]]));
}

// ---- a growing mesh for one material: positions in the corner's frame (x east, y north, z up) ----
// (exported for edit-geo.js; Mesh.cu tags each vertex with the unit being built - a house, the
// church or a piece of clutter - kept in geometry.userData.unit so the editor can lift one out)
export class Mesh {
  static cu = -1;
  // cc: the detail cell of the house being built (houses.js cells), -1 for always drawn;
  // small: in a house's cheap far version, boxes smaller than this are left out
  static cc = -1;
  static small = 0;
  constructor() { this.p = []; this.n = []; this.uv = []; this.c = []; this.i = []; this.b = []; this.u = []; this.cl = []; this.cb = -1e4; }
  // cb: the ground height at the house being built (for damp rising from the ground in the shader)
  v(x, y, z, nx, ny, nz, u, w, c) { this.p.push(x, z, -y); this.n.push(nx, nz, -ny); this.uv.push(u, w); this.c.push(c[0], c[1], c[2], c[3] ?? 1); this.b.push(this.cb); this.u.push(Mesh.cu); this.cl.push(Mesh.cc); return this.p.length / 3 - 1; }
  /// quad a-b-c-d (counter-clockwise seen from outside), uv per corner, normal n
  quad(a, b, c, d, n, uvs, col) {
    // wind every face to its normal, whatever order its corners came in, so no face is culled
    const e1x = b[0] - a[0], e1y = b[1] - a[1], e1z = b[2] - a[2], e2x = d[0] - a[0], e2y = d[1] - a[1], e2z = d[2] - a[2];
    if ((e1y * e2z - e1z * e2y) * n[0] + (e1z * e2x - e1x * e2z) * n[1] + (e1x * e2y - e1y * e2x) * n[2] < 0) { [b, d] = [d, b]; uvs = [uvs[0], uvs[3], uvs[2], uvs[1]]; }
    const i0 = this.v(...a, ...n, ...uvs[0], col), i1 = this.v(...b, ...n, ...uvs[1], col), i2 = this.v(...c, ...n, ...uvs[2], col), i3 = this.v(...d, ...n, ...uvs[3], col);
    this.i.push(i0, i1, i2, i0, i2, i3);
  }
  /// the same quad wound the other way
  rquad(a, b, c, d, n, uvs, col) { this.quad(d, c, b, a, n, [uvs[3], uvs[2], uvs[1], uvs[0]], col); }
  /// a quad wound to face its normal n, whichever order the corners come in
  oquad(a, b, c, d, n, uvs, col) {
    const e1 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], e2 = [d[0] - a[0], d[1] - a[1], d[2] - a[2]];
    if ((e1[1] * e2[2] - e1[2] * e2[1]) * n[0] + (e1[2] * e2[0] - e1[0] * e2[2]) * n[1] + (e1[0] * e2[1] - e1[1] * e2[0]) * n[2] >= 0) this.quad(a, b, c, d, n, uvs, col); else this.rquad(a, b, c, d, n, uvs, col);
  }
  tri(a, b, c, n, uvs, col) {
    const e1x = b[0] - a[0], e1y = b[1] - a[1], e1z = b[2] - a[2], e2x = c[0] - a[0], e2y = c[1] - a[1], e2z = c[2] - a[2];
    if ((e1y * e2z - e1z * e2y) * n[0] + (e1z * e2x - e1x * e2z) * n[1] + (e1x * e2y - e1y * e2x) * n[2] < 0) { [b, c] = [c, b]; uvs = [uvs[0], uvs[2], uvs[1]]; }
    const i0 = this.v(...a, ...n, ...uvs[0], col), i1 = this.v(...b, ...n, ...uvs[1], col), i2 = this.v(...c, ...n, ...uvs[2], col); this.i.push(i0, i1, i2); }
  /// an oriented box: centre, half sizes along axes ex, ey (2D, unit, in plan) and z; uv scale s (m per tile)
  box(cx, cy, cz, hx, hy, hz, ex, ey, s, col, skipBottom = true) {
    if (Mesh.small) { const lo = Math.min(hx, hy, hz), hi = Math.max(hx, hy, hz); if (hi < Mesh.small || (lo < 0.07 && hx + hy + hz - lo - hi < 0.15)) return; }
    if (ex[0] * ey[1] - ex[1] * ey[0] < 0) ey = [-ey[0], -ey[1]];   // keep the axes right-handed
    const ax = [ex[0] * hx, ex[1] * hx], ay = [ey[0] * hy, ey[1] * hy];
    const P = (i, j, k) => [cx + ax[0] * i + ay[0] * j, cy + ax[1] * i + ay[1] * j, cz + hz * k];
    const faces = [
      [[1, -1, -1], [1, 1, -1], [1, 1, 1], [1, -1, 1], [ex[0], ex[1], 0], 2 * hy, 2 * hz],
      [[-1, 1, -1], [-1, -1, -1], [-1, -1, 1], [-1, 1, 1], [-ex[0], -ex[1], 0], 2 * hy, 2 * hz],
      [[-1, -1, -1], [1, -1, -1], [1, -1, 1], [-1, -1, 1], [-ey[0], -ey[1], 0], 2 * hx, 2 * hz],
      [[1, 1, -1], [-1, 1, -1], [-1, 1, 1], [1, 1, 1], [ey[0], ey[1], 0], 2 * hx, 2 * hz],
      [[-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1], [0, 0, 1], 2 * hx, 2 * hy],
    ];
    if (!skipBottom) faces.push([[-1, 1, -1], [1, 1, -1], [1, -1, -1], [-1, -1, -1], [0, 0, -1], 2 * hx, 2 * hy]);
    const o = hash(cx * 3.7 + cy * 1.3) * 7;
    for (const [a, b, c, d, n, w, h] of faces) this.quad(P(...a), P(...b), P(...c), P(...d), n, [[o, 0], [o + w / s, 0], [o + w / s, h / s], [o, h / s]], col);
  }
  /// a box on any three axes (half-size vectors X, Y, Z in plan x, y, z): leaning ladders, tipped boards
  obox(C, X, Y, Z, s, col) {
    const P = (i, j, k) => [C[0] + X[0] * i + Y[0] * j + Z[0] * k, C[1] + X[1] * i + Y[1] * j + Z[1] * k, C[2] + X[2] * i + Y[2] * j + Z[2] * k];
    const nz = (v) => { const l = Math.hypot(...v) || 1; return v.map((q) => q / l); };
    const lx = 2 * Math.hypot(...X), ly = 2 * Math.hypot(...Y), lz = 2 * Math.hypot(...Z);
    const o = hash(C[0] * 3.7 + C[1] * 1.3) * 7;
    const F = [
      [[1, -1, -1], [1, 1, -1], [1, 1, 1], [1, -1, 1], nz(X), ly, lz], [[-1, 1, -1], [-1, -1, -1], [-1, -1, 1], [-1, 1, 1], nz(X).map((q) => -q), ly, lz],
      [[-1, -1, -1], [1, -1, -1], [1, -1, 1], [-1, -1, 1], nz(Y).map((q) => -q), lx, lz], [[1, 1, -1], [-1, 1, -1], [-1, 1, 1], [1, 1, 1], nz(Y), lx, lz],
      [[-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1], nz(Z), lx, ly], [[-1, 1, -1], [1, 1, -1], [1, -1, -1], [-1, -1, -1], nz(Z).map((q) => -q), lx, ly],
    ];
    for (const [a, b, c, d, n, w, h] of F) {
      const A = P(...a), B = P(...b), Cc = P(...c), D = P(...d);
      // wind each face to its outward normal
      const e1 = [B[0] - A[0], B[1] - A[1], B[2] - A[2]], e2 = [D[0] - A[0], D[1] - A[1], D[2] - A[2]];
      const cr = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]];
      const uvs = [[o, 0], [o + w / s, 0], [o + w / s, h / s], [o, h / s]];
      if (cr[0] * n[0] + cr[1] * n[1] + cr[2] * n[2] >= 0) this.quad(A, B, Cc, D, n, uvs, col); else this.rquad(A, B, Cc, D, n, uvs, col);
    }
  }
  geometry() {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(this.n, 3));
    g.setAttribute("uv", new THREE.Float32BufferAttribute(this.uv, 2)); g.setAttribute("color", new THREE.Float32BufferAttribute(this.c, 4));
    g.setAttribute("aBase", new THREE.Float32BufferAttribute(this.b, 1));
    g.setAttribute("aCell", new THREE.Float32BufferAttribute(this.cl.length === this.b.length ? this.cl : new Array(this.b.length).fill(-1), 1));
    g.setIndex(this.i); g.computeBoundingSphere(); g.userData.unit = Float32Array.from(this.u); return g;
  }
}

/// A plan rectangle for a house: from its roof record, or the outline's longest edge.
function rectOf(w, roof) {
  if (roof) return { c: roof.c, u: roof.u, a: roof.a, b: roof.b, h: roof.h, r: roof.r };
  const p = w.p.slice(0, -1); let best = 0, u = [1, 0];
  for (let i = 0; i < p.length; i++) { const q = p[(i + 1) % p.length], dx = q[0] - p[i][0], dy = q[1] - p[i][1], L = Math.hypot(dx, dy); if (L > best) { best = L; u = [dx / L, dy / L]; } }
  const v = [-u[1], u[0]]; let a0 = 1e9, a1 = -1e9, b0 = 1e9, b1 = -1e9;
  for (const [x, y] of p) { const s = x * u[0] + y * u[1], t = x * v[0] + y * v[1]; a0 = Math.min(a0, s); a1 = Math.max(a1, s); b0 = Math.min(b0, t); b1 = Math.max(b1, t); }
  const sc = (a0 + a1) / 2, tc = (b0 + b1) / 2;
  let a = (a1 - a0) / 2, b = (b1 - b0) / 2;
  // the ridge runs along the longer side
  if (b > a) return { c: [u[0] * sc + v[0] * tc, u[1] * sc + v[1] * tc], u: v, a: b, b: a, h: w.h, r: Math.min(a, b) * 0.9 };
  return { c: [u[0] * sc + v[0] * tc, u[1] * sc + v[1] * tc], u, a, b, h: w.h, r: Math.min(a, b) * 0.9 };
}

export function buildHouses({ walls, roofs, hAt, art, phone, U, onRoad, onHouse = () => false, far = [], landmark = null, core = 1e9, edge = null, lanes = null, lots = [], trunks = [], homeAt = null, tekton = false }) {
  const group = new THREE.Group(); group.name = "houses";
  const KEYS = ["stone", "plaster", "oak", "clay", "slate", "thatch", "shutter", "glass"];
  if (tekton) KEYS.push("linen");
  const meshSet = () => Object.fromEntries(KEYS.map((k) => [k, new Mesh()]));
  // Detail by distance. Houses within `core` of the middle are drawn whole, always. Further out
  // each house is built twice: whole, into the meshes of its 64 m cell (drawn only while the eye
  // is within reach of the cell), and as a cheap version (the same walls, roofs, windows and
  // stacks, without the small pieces), into one set of meshes for all of them. The cheap version
  // of a cell is collapsed in its vertex shader while the cell's whole houses are drawn.
  const M = meshSet(), Mcore = { ...M }, Mlite = meshSet();
  const CS = 64; let CR = 0;
  for (const w of walls) for (const [x, y] of w.p) CR = Math.max(CR, Math.abs(x), Math.abs(y));
  const CN = Math.max(1, Math.ceil((2 * CR + 2) / CS)), cells = new Map();
  const cellOf = (x, y) => Math.hypot(x, y) < core ? -1 : Math.min(CN - 1, Math.max(0, Math.floor((y + CR + 1) / CS))) * CN + Math.min(CN - 1, Math.max(0, Math.floor((x + CR + 1) / CS)));
  let LITE = false;
  /// Point M at the meshes a house at x, y is built into (lite: its cheap version).
  function route(x, y, lite = false) {
    const c = cellOf(x, y);
    LITE = lite && c >= 0; Mesh.small = LITE ? 0.36 : 0;
    Mesh.cc = lite ? c : -1;   // (only the cheap version carries its cell: it is the one collapsed)
    if (c < 0) { if (lite) return false; Object.assign(M, Mcore); return true; }
    if (lite) { Object.assign(M, Mlite); return true; }
    let C = cells.get(c); if (!C) cells.set(c, C = { m: meshSet(), i: c % CN, j: Math.floor(c / CN) });
    Object.assign(M, C.m); return true;
  }
  let edgeInfo = null; const laterBlobs = [];
  function routeEnd() { Object.assign(M, Mcore); LITE = false; Mesh.small = 0; Mesh.cc = -1; }
  const roofOf = new Map(roofs.map((r) => [r.g, r]));
  // A map outline is often a whole terrace row. Each row is split into houses 5-8 m wide,
  // each with its own storeys, eave and ridge, roof pitch and covering, so a row reads as
  // houses built one by one against each other, not as one long shed.
  const rects = [];
  // big and long footprints become castles, halls, manors, barns (castles.js)
  const isChurch = (w) => landmark && Math.floor(w.g / 64) === landmark.block;
  const cls = tekton ? new Map() : classify(walls, (w) => rectOf(w, roofOf.get(w.g)), (w) => isChurch(w) || w.kind);
  walls.forEach((w, wi) => {
    if (isChurch(w)) return;   // the church stands here
    const r0 = rectOf(w, roofOf.get(w.g));
    const cq = cls.get(wi);
    if (cq) {
      const rs = rectsFor(cq, w, r0.b > r0.a ? { ...r0, u: [-r0.u[1], r0.u[0]], a: r0.b, b: r0.a } : r0);
      if (rs) { rs.forEach((q, k) => rects.push({ ...q, w, wi, k, n: rs.length })); return; }
    }
    // narrow deep plots stand gable-on to the street, as town houses on burgage plots do: the
    // ridge runs the long way, over a narrow span, so roofs stay steep but not vast
    const r = r0.b > r0.a ? { ...r0, u: [-r0.u[1], r0.u[0]], a: r0.b, b: r0.a } : r0;
    if (tekton) {
      const site = planSite(w, r);
      if (site?.skip) return;
      if (site) { rects.push({ ...r, ...site, w, wi, k: 0, n: 1 }); return; }
    }
    const len = 2 * r.a, n = len < 17 ? 1 : Math.max(2, Math.round(len / (5.6 + 1.6 * hash(wi * 3.3))));
    const cuts = [0];
    for (let k = 1; k < n; k++) cuts.push((len * k) / n + (hash(wi * 7.7 + k) - 0.5) * Math.min(1.6, len / n * 0.3));
    cuts.push(len);
    for (let k = 0; k < n; k++) {
      const s0 = cuts[k] - r.a, s1 = cuts[k + 1] - r.a, sc = (s0 + s1) / 2;
      rects.push({ ...r, c: [r.c[0] + r.u[0] * sc, r.c[1] + r.u[1] * sc], a: (s1 - s0) / 2, w, wi, k, n });
    }
  });
  // a footprint with a use the map gives (an inn, a shop...) that stays a row of houses: the house
  // at the place of note takes it
  const byWall = new Map(); rects.forEach((r) => { if (!byWall.has(r.wi)) byWall.set(r.wi, []); byWall.get(r.wi).push(r); });
  for (const [wi, rs] of byWall) {
    const w = walls[wi]; if (tekton || !w.use || rs.some((r) => r.use || r.castle)) continue;
    const pu = partUse(w.use); if (!pu) continue;
    const at = w.useAt || rs[0].c;
    let best = rs[0], bd = 1e9; for (const r of rs) { const d = Math.hypot(r.c[0] - at[0], r.c[1] - at[1]); if (d < bd) { bd = d; best = r; } }
    if (pu === "chapel") Object.assign(best, { use: "chapel", bell: "cote", roof: "slate", kind: "stone" });
    else if (pu === "college") Object.assign(best, { use: "college", bell: "lantern", kind: "stone" });
    else if (pu === "watch") Object.assign(best, { use: "watch", kind: "stone" });
    else if (pu === "smithy") Object.assign(best, { use: "smithy", kind: "stone" });
    else best.use = pu;
  }
  const occBoxes = [];   // house masses for the light bake (bake.js)
  const doors = [];   // where the doors are, for what stands outside them (props.js)
  // which sides touch a neighbour (party walls get no windows)
  const touches = (ri, side) => {
    const r = rects[ri], s = side, ux = r.u[0], uy = r.u[1], vx = -uy, vy = ux;
    // test point just outside the middle of this side
    const [px, py] = s === 0 ? [r.c[0] + ux * (r.a + 0.6), r.c[1] + uy * (r.a + 0.6)] : s === 1 ? [r.c[0] - ux * (r.a + 0.6), r.c[1] - uy * (r.a + 0.6)] : s === 2 ? [r.c[0] + vx * (r.b + 0.6), r.c[1] + vy * (r.b + 0.6)] : [r.c[0] - vx * (r.b + 0.6), r.c[1] - vy * (r.b + 0.6)];
    return rects.findIndex((q, j) => j !== ri && Math.abs((px - q.c[0]) * q.u[0] + (py - q.c[1]) * q.u[1]) < q.a + 0.1 && Math.abs((px - q.c[0]) * -q.u[1] + (py - q.c[1]) * q.u[0]) < q.b + 0.1);
  };
  // a row of narrow plots, each gable-on to the street, prints as a regular sawtooth: about half
  // of them are turned to run their ridge along the street, so a row mixes eaves and gables
  rects.forEach((r, i) => {
    if (r.a < 1.45 * r.b || r.n > 1 || r.style || r.castle) return;
    if (!(touches(i, 2) >= 0 || touches(i, 3) >= 0) || hash(r.w.g * 0.53 + i * 2.9) > 0.55) return;
    rects[i] = { ...r, u: [-r.u[1], r.u[0]], a: r.b, b: r.a, turned: true };
  });
  // the player's home (interior.js): the plain house at, or else nearest, homeAt; two storeys, a
  // stack on an end wall, no dormers, and its openings recorded so the inside matches the outside
  let home = null;
  if (homeAt) {
    let best = -1, bd = 1e9;
    rects.forEach((r, i) => { if (r.castle || r.style || r.polygon) return; const dx = homeAt[0] - r.c[0], dy = homeAt[1] - r.c[1], s = Math.abs(dx * r.u[0] + dy * r.u[1]) - r.a, t = Math.abs(-dx * r.u[1] + dy * r.u[0]) - r.b, d = Math.hypot(Math.max(s, 0), Math.max(t, 0)) + Math.min(0, Math.max(s, t)) * 0.01; if (d < bd && r.a > 2.2 && r.b > 2.2) { bd = d; best = i; } });
    if (best >= 0) rects[best] = { ...rects[best], home: true };
  }
  // each house's storeys and eave first, so a taller house can show its wall above a lower one
  const GF = 2.6, UF = 2.4;
  const plan = rects.map((r, hi) => {
    const seed = tekton ? r.c[0] * 2.77 + r.c[1] * 7.43 : r.w.g * 0.37 + r.wi * 1.13 + r.k * 5.31, H = (k) => hash(seed + k * 7.1);
    const cs = [[-r.a, -r.b], [r.a, -r.b], [r.a, r.b], [-r.a, r.b]].map(([s, t]) => [r.c[0] + r.u[0] * s - r.u[1] * t, r.c[1] + r.u[1] * s + r.u[0] * t]);
    const gs = cs.map(([x, y]) => hAt(x, y)), g0 = Math.min(...gs), gTop = Math.max(...gs);
    if (tekton) {
      const storeys = r.home || r.n > 1 || r.h > 5 || H(1) < .46 ? 2 : 1;
      const eave = gTop + (storeys === 2 ? 5.7 : 3.15) + H(41)*.78;
      return { H, seed, g0, gTop, kind: "stone", storeys, eave };
    }
    const kind = r.kind || r.w.kind || (H(1) < 0.4 ? "jetty" : H(1) < 0.68 ? "frame" : H(1) < 0.86 ? "stone" : "cottage");   // (w.kind: an editor's choice)
    const storeys = r.home ? 2 : r.storeys ?? (kind === "cottage" ? 1 : r.h > 8.5 || H(40) < 0.3 ? 3 : 2);
    // houses built one by one: each its own eave, so a row never prints as a regular sawtooth
    const eave = r.eaveH != null ? gTop + r.eaveH : gTop + 0.35 + GF + UF * (storeys - 1) + (kind === "cottage" ? 0.6 : 0) + (H(41) - 0.5) * 1.3;
    return { H, seed, g0, gTop, kind, storeys, eave };
  });

  const WALL_T = 0.28;   // wall thickness shown at openings
  const chimneys = [];   // stack tops, for the smoke
  const yardsTodo = []; let wellAt = null;
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], crs = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const nrm = (a) => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }, dot3 = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  /// a quad with its normal from its corners, wound to face "out", uv laid flat on its plane
  function qa(m, a, b, c, d, out, col, tile) {
    let n = nrm(crs(sub(b, a), sub(d, a)));
    if (dot3(n, out) < 0) { [b, d] = [d, b]; n = [-n[0], -n[1], -n[2]]; }
    const e1 = nrm(sub(b, a)), e2 = crs(n, e1), pu = (p) => [dot3(sub(p, a), e1) / tile, dot3(sub(p, a), e2) / tile];
    m.quad(a, b, c, d, n, [pu(a), pu(b), pu(c), pu(d)], col);
  }
  function ta(m, a, b, c, out, col, tile) {
    let n = nrm(crs(sub(b, a), sub(c, a)));
    if (dot3(n, out) < 0) { [b, c] = [c, b]; n = [-n[0], -n[1], -n[2]]; }
    const e1 = nrm(sub(b, a)), e2 = crs(n, e1), pu = (p) => [dot3(sub(p, a), e1) / tile + a[0] * 0.1, dot3(sub(p, a), e2) / tile + a[2] / tile];
    m.tri(a, b, c, n, [pu(a), pu(b), pu(c)], col);
  }
  function houseBody(r0, hi) {
    const { H, g0, gTop, kind, storeys, eave } = plan[hi];
    const u = r0.u, v = [-u[1], u[0]];
    // inside its own footprint each house stands a little forward or back of its neighbours and
    // is a little shallower, as houses rebuilt one at a time are (party walls drawn in full)
    // (the depth runs across the line of neighbours: along v when they touch the ends, else along u)
    const endNb = touches(hi, 0) >= 0 || touches(hi, 1) >= 0, sideNb = touches(hi, 2) >= 0 || touches(hi, 3) >= 0;
    const ins = 0.2 + 0.6 * H(70), off = (H(71) - 0.5) * ins;
    const r = tekton ? r0 : sideNb && !endNb ? { ...r0, a: r0.a - ins / 2, c: [r0.c[0] + u[0] * off / 2, r0.c[1] + u[1] * off / 2] }
      : { ...r0, b: r0.b - ins / 2, c: [r0.c[0] + v[0] * off / 2, r0.c[1] + v[1] * off / 2] };
    const base = g0 - 0.3, floor1 = gTop + 0.35 + GF;
    for (const m of Object.values(M)) m.cb = g0;
    Mesh.cu = hi;
    const floors = []; for (let f = 1; f < storeys; f++) floors.push([floor1 + UF * (f - 1), f === storeys - 1 ? eave : floor1 + UF * f, f]);
    const roofK = r0.roof || r0.w.roof || ((kind === "cottage" && H(2) < 0.3) || H(2) < 0.03 ? "thatch" : H(3) < 0.9 ? "clay" : "slate");
    const tint = [0.86 + 0.22 * H(4), 0.84 + 0.2 * H(5), 0.8 + 0.18 * H(6), H(7)];   // a = dirt / age
    const limeTint = [[0.74, 0.7, 0.62], [0.69, 0.67, 0.63], [0.76, 0.7, 0.6], [0.66, 0.65, 0.62], [0.72, 0.68, 0.6]][Math.floor(H(8) * 5)];   // dirty grey-buff lime
    const pt = [limeTint[0] * tint[0], limeTint[1] * tint[1], limeTint[2] * tint[2], tint[3]];
    const st = [tint[0], tint[1] * 0.98, tint[2] * 0.95, tint[3]];
    const ot = [0.8 + 0.25 * H(9), 0.75 + 0.2 * H(9), 0.7 + 0.2 * H(9), tint[3]];
    // street side: the long side (along u) nearer a road
    const sideP = [r.c[0] + v[0] * (r.b + 3), r.c[1] + v[1] * (r.b + 3)], sideN = [r.c[0] - v[0] * (r.b + 3), r.c[1] - v[1] * (r.b + 3)];
    let front = onRoad(...sideP, 4) && !onRoad(...sideN, 4) ? 1 : onRoad(...sideN, 4) && !onRoad(...sideP, 4) ? -1 : H(10) < 0.5 ? 1 : -1;
    // the street side: whichever free side is nearest a road (a gable end on deep plots)
    const sidePt = (sd, d) => sd === 0 ? [r.c[0] + u[0] * (r.a + d), r.c[1] + u[1] * (r.a + d)] : sd === 1 ? [r.c[0] - u[0] * (r.a + d), r.c[1] - u[1] * (r.a + d)] : sd === 2 ? [r.c[0] + v[0] * (r.b + d), r.c[1] + v[1] * (r.b + d)] : [r.c[0] - v[0] * (r.b + d), r.c[1] - v[1] * (r.b + d)];
    let frontSide = -1;
    for (const d of [2, 4, 7, 11, 16]) { for (const sd of [0, 1, 2, 3]) if (frontSide < 0 && touches(hi, sd) < 0 && onRoad(...sidePt(sd, d), 0.5)) frontSide = sd; if (frontSide >= 0) break; }
    if (frontSide < 0) frontSide = [0, 1, 2, 3].find((sd) => touches(hi, sd) < 0) ?? 2;
    if (tekton && r.style === "sanctuary") frontSide = frontSide === 1 ? 1 : 0;
    else if (tekton && r.style) frontSide = frontSide === 3 ? 3 : 2;
    const gableFront = frontSide < 2;
    if (!gableFront) front = frontSide === 2 ? 1 : -1;
    if (!LITE && !r.polygon && (!tekton || Math.hypot(...r.c)<(phone ? 115 : 225))) yardsTodo.push({ r, hi, frontSide, H, u, v });
    const jet = kind === "jetty" && !gableFront ? 0.45 : 0;
    const L = (s, t) => [r.c[0] + u[0] * s + v[0] * t, r.c[1] + u[1] * s + v[1] * t];
    const rec = r0.home && !LITE ? (home = { hi, unit: hi, c: r.c, u, v, a: r.a, b: r.b, g0, gTop, floor1, eave, storeys, kind, frontSide, front, gableFront, jet, ops: [], gables: [], chimney: null }) : null;

    if (tekton) {
      return buildAegeanHouse({ M, r, base, gTop, floor1, eave, H, frontSide,
        nbr: [0,1,2,3].map(sd => touches(hi,sd)), rec, lite: LITE, primary: Mesh.cc === -1, phone, doors,
        occBoxes, blobs: laterBlobs, hAt, onRoad, hi });
    }
    // ---- a wall face from (s0,t0) to (s1,t1) in house coordinates, z from z0 to z1, with openings ----
    function face(mat, col, s0, t0, s1, t1, z0, z1, openings, tile, frameCol) {
      const A = L(s0, t0), B = L(s1, t1), dx = B[0] - A[0], dy = B[1] - A[1], len = Math.hypot(dx, dy), ex = [dx / len, dy / len], n = [ex[1], -ex[0], 0];
      const at = (x, z) => [A[0] + ex[0] * x, A[1] + ex[1] * x, z];
      const uo = hash(A[0] * 1.7 + A[1]) * 5;
      const rect = (x0, x1, za, zb) => { if (x1 - x0 < 1e-3 || zb - za < 1e-3) return; mat.quad(at(x0, za), at(x1, za), at(x1, zb), at(x0, zb), n, [[uo + x0 / tile, za / tile], [uo + x1 / tile, za / tile], [uo + x1 / tile, zb / tile], [uo + x0 / tile, zb / tile]], col); };
      const ops = openings.filter((o) => o.x0 > 0.2 && o.x1 < len - 0.2).sort((a, b) => a.x0 - b.x0);
      if (rec) for (const o of ops) rec.ops.push({ p0: at(o.x0, 0).slice(0, 2), p1: at(o.x1, 0).slice(0, 2), z0: o.z0, z1: o.z1, door: !!o.door, shut: !!o.shut });
      if (LITE) {
        // the cheap version: the wall whole, its windows and doors laid on its face
        rect(0, len, z0, z1);
        for (const o of ops) { const q = (x, z) => [A[0] + ex[0] * x + n[0] * 0.03, A[1] + ex[1] * x + n[1] * 0.03, z], sh = o.door || o.shut;
          (sh ? M.shutter : M.glass).quad(q(o.x0, o.z0), q(o.x1, o.z0), q(o.x1, o.z1), q(o.x0, o.z1), n, [[0, 0], [1, 0], [1, 1], [0, 1]], o.door ? [0.62, 0.5, 0.4, 1] : sh ? [0.6, 0.5, 0.42, 1] : [1, 1, 1, 1]); }
        return { A, B, ex, n, len };
      }
      // bands between opening tops and bottoms
      const cuts = [...new Set([z0, z1, ...ops.flatMap((o) => [o.z0, o.z1])])].filter((z) => z >= z0 && z <= z1).sort((a, b) => a - b);
      for (let k = 0; k < cuts.length - 1; k++) {
        const za = cuts[k], zb = cuts[k + 1], mid = (za + zb) / 2, inBand = ops.filter((o) => o.z0 <= mid && o.z1 >= mid);
        let x = 0;
        for (const o of inBand) { rect(x, o.x0, za, zb); x = o.x1; }
        rect(x, len, za, zb);
      }
      // reveals, glass or shutters set back, frames and sills
      const back = [-n[0] * WALL_T, -n[1] * WALL_T];
      for (const o of ops) {
        const p00 = at(o.x0, o.z0), p10 = at(o.x1, o.z0), p11 = at(o.x1, o.z1), p01 = at(o.x0, o.z1);
        const bk = (p) => [p[0] + back[0], p[1] + back[1], p[2]];
        const d = WALL_T / tile;
        mat.quad(bk(p00), bk(p10), p10, p00, [0, 0, 1], [[0, 0], [1, 0], [1, d], [0, d]], col);                   // sill reveal
        mat.quad(p01, p11, bk(p11), bk(p01), [0, 0, -1], [[0, 0], [1, 0], [1, d], [0, d]], col);                  // head
        mat.quad(bk(p00), p00, p01, bk(p01), [ex[0], ex[1], 0], [[0, 0], [d, 0], [d, 1], [0, 1]], col);           // jambs
        mat.quad(p10, bk(p10), bk(p11), p11, [-ex[0], -ex[1], 0], [[0, 0], [d, 0], [d, 1], [0, 1]], col);
        const gl = o.door ? M.shutter : o.shut ? M.shutter : M.glass, gcol = o.door ? [0.62, 0.5, 0.4, 1] : o.shut ? [0.55 + 0.2 * hash(o.x0), 0.5, 0.42, 1] : [1, 1, 1, 1];
        const ws = o.x1 - o.x0, hs = o.z1 - o.z0;
        gl.quad(bk(p00), bk(p10), bk(p11), bk(p01), n, o.door || o.shut ? [[0, 0], [ws / 1.0, 0], [ws / 1.0, hs / 1.0], [0, hs / 1.0]] : [[0, 0], [1, 0], [1, 1], [0, 1]], gcol);
        // oak frame standing proud of the wall, and a sill
        const fw = 0.09, fo = 0.05, fc = frameCol;
        const cx = (o.x0 + o.x1) / 2;
        const pr = (x, z) => [A[0] + ex[0] * x + n[0] * fo, A[1] + ex[1] * x + n[1] * fo, z];
        M.oak.box(...pr(o.x0 - fw / 2, (o.z0 + o.z1) / 2), fw / 2, fo, (o.z1 - o.z0) / 2 + fw, ex, [n[0], n[1]], 1.2, fc);
        M.oak.box(...pr(o.x1 + fw / 2, (o.z0 + o.z1) / 2), fw / 2, fo, (o.z1 - o.z0) / 2 + fw, ex, [n[0], n[1]], 1.2, fc);
        M.oak.box(...pr(cx, o.z1 + fw / 2), (o.x1 - o.x0) / 2 + fw, fo, fw / 2, ex, [n[0], n[1]], 1.2, fc);
        if (o.door && !LITE) doors.push({ x: A[0] + ex[0] * cx, y: A[1] + ex[1] * cx, nx: n[0], ny: n[1], ex: ex[0], ey: ex[1] });
        if (!o.door) {
          M.stone.box(...pr(cx, o.z0 - 0.05), (o.x1 - o.x0) / 2 + 0.12, 0.09, 0.05, ex, [n[0], n[1]], 1.0, [0.95, 0.92, 0.88, 1]);
          if (!o.shut && ws > 0.6) M.oak.box(...pr(cx, (o.z0 + o.z1) / 2).map((q, i) => (i < 2 ? q - n[i] * (WALL_T * 0.8 + fo) : q)), 0.025, 0.025, hs / 2, ex, [n[0], n[1]], 1.2, fc);  // mullion
        } else {
          M.stone.box(...pr(cx, o.z0 + 0.05).map((q, i) => (i < 2 ? q + n[i] * 0.12 : q)), (o.x1 - o.x0) / 2 + 0.2, 0.22, 0.1, ex, [n[0], n[1]], 1.0, [0.9, 0.88, 0.85, 1]);   // step
        }
      }

      return { A, B, ex, n, len };
    }
    // openings in rhythm along a facade
    function openingsFor(len, zA, zB, floorKind, isFront, k0) {
      const so = r0.style && styleOpenings(r0.style, len, zA, zB, floorKind, isFront, H); if (so) return so;
      const out = [], bay = 2.3 + H(k0) * 0.9, nb = Math.max(1, Math.floor((len - 0.8) / bay)), pad = (len - nb * bay) / 2;
      for (let b = 0; b < nb; b++) {
        const cx = pad + bay * (b + 0.5) + (H(k0 + b) - 0.5) * 0.25;
        if (floorKind === "ground" && isFront && b === Math.floor(nb * H(k0 + 9))) { out.push({ x0: cx - 0.55, x1: cx + 0.55, z0: zA + 0.12, z1: zA + 2.15, door: true }); continue; }
        if (H(k0 + b * 3.1) < 0.18) continue;
        const ww = floorKind === "ground" ? 0.85 + H(k0 + b) * 0.3 : 0.75 + H(k0 + b) * 0.35, wh = floorKind === "ground" ? 1.05 : 1.0 + H(k0 + b + 1) * 0.25;
        const z0 = floorKind === "ground" ? zA + 0.95 : zA + 0.75;
        if (z0 + wh > zB - 0.25) continue;
        out.push({ x0: cx - ww / 2, x1: cx + ww / 2, z0, z1: z0 + wh, shut: H(k0 + b * 5.3) < 0.35 });
      }
      return out;
    }

    const lowMat = kind === "frame" || kind === "cottage" ? M.plaster : M.stone, lowCol = lowMat === M.stone ? st : pt, lowTile = lowMat === M.stone ? 3.5 : 2.0;
    const upMat = kind === "stone" ? M.stone : M.plaster, upCol = upMat === M.stone ? st : pt, upTile = upMat === M.stone ? 3.5 : 2.0;
    const two = storeys > 1;
    const zMid = two ? floor1 : eave;
    const nbr = [0, 1, 2, 3].map((sd) => touches(hi, sd));
    // plinth: a stone course standing a little proud
    const corners = [[-r.a, -r.b], [r.a, -r.b], [r.a, r.b], [-r.a, r.b]];
    for (let k = 0; k < 4; k++) {
      const [s0, t0] = corners[k], [s1, t1] = corners[(k + 1) % 4];
      const side = k === 0 ? 3 : k === 1 ? 0 : k === 2 ? 2 : 1;   // -v, +u, +v, -u
      const party = nbr[side] >= 0;
      const isFront = side === frontSide;
      const out = 0.06, sgn = (x) => x * (1 + out / Math.max(r.a, r.b));
      if (party) {
        // a party wall: drawn in full, since the neighbour may stand forward, back or lower; at an
        // end, the upper floors reach out over a jetty as far as the jettied front does (else a
        // strip of the oversail's end stood open)
        face(lowMat, lowCol, s0, t0, s1, t1, base, zMid, [], lowTile, ot);
        if (two) {
          const ends = side === 0 || side === 1, fs = front === 1 ? 1 : -1;
          const T0 = ends && jet && Math.sign(t0) === fs ? t0 + Math.sign(t0) * jet : t0, T1 = ends && jet && Math.sign(t1) === fs ? t1 + Math.sign(t1) * jet : t1;
          face(upMat, upCol, s0, T0, s1, T1, zMid, eave, [], upTile, ot);
        }
        continue;
      }
      face(M.stone, st, sgn(s0), sgn(t0), sgn(s1), sgn(t1), base, gTop + 0.45, [], 3.5, ot);
      const len = Math.hypot(s1 - s0, t1 - t0);
      face(lowMat, lowCol, s0, t0, s1, t1, gTop + 0.45, zMid, openingsFor(len, gTop, zMid, "ground", isFront, hi * 13 + k), lowTile, ot);
      for (const [floor1, eave, fi] of floors) {
        // a jettied floor oversails the street side
        const j = jet && isFront ? jet : 0, js = j ? (side === 2 ? 1 : -1) : 0;
        const tt0 = t0 + js * j * (Math.abs(t0) > 0.1 ? 1 : 0), tt1 = t1 + js * j * (Math.abs(t1) > 0.1 ? 1 : 0);
        const ends = side === 0 || side === 1;
        const T0 = ends && jet && (Math.sign(t0) === (front === 1 ? 1 : -1)) ? t0 + Math.sign(t0) * jet : (j ? tt0 : t0);
        const T1 = ends && jet && (Math.sign(t1) === (front === 1 ? 1 : -1)) ? t1 + Math.sign(t1) * jet : (j ? tt1 : t1);
        const ops = openingsFor(Math.hypot(s1 - s0, T1 - T0), floor1, eave, "upper", false, hi * 17 + k * 3);
        const f = face(upMat, upCol, s0, T0, s1, T1, floor1, eave, ops, upTile, ot);
        // oak framing on timber floors: posts, a mid rail, braces near the corners
        if (upMat === M.plaster && !LITE) {
          const nn = [f.n[0], f.n[1]], pr = (x, z, o = 0.04) => [f.A[0] + f.ex[0] * x + f.n[0] * o, f.A[1] + f.ex[1] * x + f.n[1] * o, z];
          const hz = eave - floor1;
          M.oak.box(...pr(f.len / 2, floor1 + 0.1), f.len / 2 + 0.02, 0.06, 0.11, f.ex, nn, 1.2, ot);            // sole plate / bressumer
          M.oak.box(...pr(f.len / 2, eave - 0.09), f.len / 2 + 0.02, 0.06, 0.09, f.ex, nn, 1.2, ot);             // wall plate
          const np = Math.max(2, Math.round(f.len / 1.15));
          for (let pI = 0; pI <= np; pI++) {
            const x = (f.len * pI) / np;
            if (ops.some((o) => x > o.x0 - 0.12 && x < o.x1 + 0.12)) continue;
            M.oak.box(...pr(Math.min(f.len - 0.08, Math.max(0.08, x)), floor1 + hz / 2), 0.08, 0.05, hz / 2, f.ex, nn, 1.2, ot);
          }
          // mid rail between windows
          const zr = floor1 + hz * 0.42;
          let x = 0.1;
          for (const o of [...ops, { x0: f.len - 0.1, x1: f.len }]) { if (o.x0 - x > 0.3 && !(zr > o.z0 && zr < o.z1)) M.oak.box(...pr((x + o.x0) / 2, zr), (o.x0 - x) / 2, 0.045, 0.06, f.ex, nn, 1.2, ot); x = Math.max(x, o.x1 + 0.05); }
          // braces near the ends
          for (const e of [0, 1]) {
            const x0 = e ? f.len - 0.12 : 0.12, x1 = e ? f.len - 1.0 : 1.0;
            if (ops.some((o) => Math.min(x0, x1) < o.x1 + 0.1 && Math.max(x0, x1) > o.x0 - 0.1)) continue;
            const L2 = Math.hypot(x1 - x0, hz * 0.4), ang = Math.atan2(hz * 0.4, x1 - x0);
            const bx = (x0 + x1) / 2, bz = floor1 + 0.2 + hz * 0.2;
            const ca = Math.cos(ang), sa = Math.sin(ang);
            // a brace as a thin slanted box: build its four long faces by hand
            const P2 = (x, z, o) => pr(x, z, o);
            const hw = 0.06, ho = 0.045, dxl = (L2 / 2) * ca, dzl = (L2 / 2) * sa, nx = -sa * hw, nz = ca * hw;
            const a1 = P2(bx - dxl + nx, bz - dzl + nz, 0.04 + ho), b1 = P2(bx + dxl + nx, bz + dzl + nz, 0.04 + ho), c1 = P2(bx + dxl - nx, bz + dzl - nz, 0.04 + ho), d1 = P2(bx - dxl - nx, bz - dzl - nz, 0.04 + ho);
            const a0 = P2(bx - dxl + nx, bz - dzl + nz, 0.0), b0 = P2(bx + dxl + nx, bz + dzl + nz, 0.0), c0 = P2(bx + dxl - nx, bz + dzl - nz, 0.0), d0 = P2(bx - dxl - nx, bz - dzl - nz, 0.0);
            const sideN = [f.ex[0] * -sa, f.ex[1] * -sa, ca];
            M.oak.quad(d1, c1, b1, a1, [f.n[0], f.n[1], 0], [[0, 0], [L2 / 1.2, 0], [L2 / 1.2, 0.1], [0, 0.1]], ot);
            M.oak.quad(a0, b0, b1, a1, sideN, [[0, 0], [L2 / 1.2, 0], [L2 / 1.2, 0.04], [0, 0.04]], ot);
            M.oak.quad(c0, d0, d1, c1, [-sideN[0], -sideN[1], -sideN[2]], [[0, 0], [L2 / 1.2, 0], [L2 / 1.2, 0.04], [0, 0.04]], ot);
          }
        }
        // jetty: joist ends under the oversail, and its soffit (the cheap version keeps the soffit)
        if (j && fi === 1) {
          const nj = LITE ? -1 : Math.max(3, Math.round(f.len / 0.45));
          for (let q = 0; q <= nj; q++) M.oak.box(...[f.A[0] + f.ex[0] * (f.len * q / nj) - f.n[0] * j * 0.5, f.A[1] + f.ex[1] * (f.len * q / nj) - f.n[1] * j * 0.5, floor1 - 0.08], 0.06, j * 0.5 + 0.04, 0.08, f.ex, [f.n[0], f.n[1]], 1.2, ot);
          const S0 = L(s0, t0), S1 = L(s1, t1), Q1 = L(s1, T1), Q0 = L(s0, T0);
          M.oak.quad([S1[0], S1[1], floor1 - 0.02], [S0[0], S0[1], floor1 - 0.02], [Q0[0], Q0[1], floor1 - 0.02], [Q1[0], Q1[1], floor1 - 0.02], [0, 0, -1], [[0, 0], [f.len / 1.2, 0], [f.len / 1.2, j / 1.2], [0, j / 1.2]], [ot[0] * 0.6, ot[1] * 0.6, ot[2] * 0.6, 1]);
        }
      }
    }
    // ---- a small gabled roof running across the main roof (cross-gable or dormer) ----
    // centred at cs along the ridge, from t = tf (front) back to tb, half width hw, eave ze
    function gable(cs, tf, tb, hw, ze, p2, rm2, rc, wm, wc, wt, zBase, sg, roofAt, fc, cross, dormer) {
      const ov2 = 0.25, zr = ze + hw * p2, te = tf + sg * ov2 * 0.6;
      const P3 = (s, t, z) => { const q = L(s, t); return [q[0], q[1], z]; };
      // roof slopes
      for (const e of [-1, 1]) {
        const s0 = cs + e * (hw + ov2), z0 = ze - ov2 * p2;
        const a = P3(cs, te, zr), b = P3(cs, tb, zr), c = P3(s0, tb, z0), d = P3(s0, te, z0);
        qa(rm2, a, b, c, d, [u[0] * e, u[1] * e, 1], rc, tileS);
      }
      // the gable face and the wall under it
      const g1 = P3(cs - hw, tf, ze), g2 = P3(cs + hw, tf, ze), g3 = P3(cs, tf, zr - 0.04);
      ta(wm, g1, g2, g3, [v[0] * sg, v[1] * sg, 0], wc, wt);
      if (zBase < ze - 0.05) qa(wm, P3(cs - hw, tf, zBase), P3(cs + hw, tf, zBase), P3(cs + hw, tf, ze), P3(cs - hw, tf, ze), [v[0] * sg, v[1] * sg, 0], wc, wt);
      // barge boards
      for (const e of [-1, 1]) { const a = P3(cs, te, zr + 0.02), b = P3(cs + e * (hw + ov2), te, ze - ov2 * p2 + 0.02);
        qa(M.oak, a, b, [b[0], b[1], b[2] - 0.16], [a[0], a[1], a[2] - 0.16], [v[0] * sg, v[1] * sg, 0], fc, 1.2); }
      if (dormer) {
        // cheeks down to the main slope, and a window
        for (const e of [-1, 1]) { const s = cs + e * hw, tq = tf - sg * (ze - zBase) / pitch;
          ta(wm, P3(s, tf, zBase), P3(s, tf, ze), P3(s, tq, ze), [u[0] * e, u[1] * e, 0], wc, wt); }
        const wz0 = zBase + 0.15, wz1 = ze - 0.08, ww = hw * 0.72, tg = tf - sg * 0.12;
        qa(M.glass, P3(cs - ww, tg, wz0), P3(cs + ww, tg, wz0), P3(cs + ww, tg, wz1), P3(cs - ww, tg, wz1), [v[0] * sg, v[1] * sg, 0], [1, 1, 1, 1], 1);
        for (const x of [-ww - 0.05, ww + 0.05]) { const q = L(cs + x, tf); M.oak.box(q[0], q[1], (wz0 + wz1) / 2, 0.05, 0.06, (wz1 - wz0) / 2 + 0.05, u, v, 1.2, fc); }
      }
      if (cross) {
        // windows in the gable: one large, a small one above
        const wz0 = ze - 2.4 + 0.75, wz1 = wz0 + 1.15, ww = Math.min(0.5, hw * 0.3), tg = tf + sg * 0.02;
        qa(M.glass, P3(cs - ww, tg, ze + 0.4), P3(cs + ww, tg, ze + 0.4), P3(cs + ww, tg, ze + 1.3), P3(cs - ww, tg, ze + 1.3), [v[0] * sg, v[1] * sg, 0], [1, 1, 1, 1], 1);
        const q = L(cs, tf + sg * 0.05); M.oak.box(q[0], q[1], ze + 0.06, hw, 0.07, 0.09, u, v, 1.2, fc);
      }
      // ridge
      const rp = L(cs, (te + tb) / 2); const rl = Math.abs(te - tb) / 2;
      if (rm2 !== M.thatch) rm2.box(rp[0], rp[1], zr + 0.03, 0.12, rl, 0.06, u, v, 0.5, [rc[0] * 0.85, rc[1] * 0.8, rc[2] * 0.8, rc[3]]);
    }

    // ---- roof: two thick slopes with eaves overhanging, ridge tiles on top. Each house its own
    // pitch, sag and belly; a free end is gabled with verges, or hipped, fully or steeply ----
    const jetMax = jet && two ? jet : 0;
    const bF = r.b + (front === 1 ? jetMax : 0), bB = r.b + (front === -1 ? jetMax : 0);
    const pitch = Math.tan(THREE.MathUtils.degToRad((r.turned || r.b > 4.5 ? 32 + 10 * H(42) : 40 + 18 * H(42)) + (roofK === "thatch" ? 5 : 0)));
    const ridgeZ = eave + Math.min(bF, bB) * pitch;
    plan[hi].ridge = ridgeZ; plan[hi].front = front;
    if (rec) Object.assign(rec, { ridge: ridgeZ, pitch, bF: r.b + (front === 1 ? jet && two ? jet : 0 : 0), bB: r.b + (front === -1 ? jet && two ? jet : 0 : 0), roofK, nbr: nbr.slice() });
    const ov = roofK === "thatch" ? 0.55 : 0.38, th = roofK === "thatch" ? 0.35 : 0.13;
    const freeE = [nbr[1] < 0, nbr[0] < 0];   // ends at -a, +a: between houses the roofs butt
    const hipP = roofK === "thatch" ? 0.8 : roofK === "slate" ? 0.4 : 0.3;
    const hipF = freeE.map((f, i) => (f && H(72 + i) < hipP ? 0.45 + 0.55 * H(74 + i) : 0));
    const vgE = freeE.map((f, i) => (!f ? 0.02 : hipF[i] ? ov : roofK === "thatch" ? 0.4 : 0.28));
    const sA = -r.a - vgE[0], sB = r.a + vgE[1], sMid = (sA + sB) / 2, sHalf = (sB - sA) / 2;
    const runOf = (sd) => (sd === 1 ? bF : bB) + (nbr[sd === 1 ? 2 : 3] >= 0 ? 0.03 : ov);
    const hipD = hipF.map((f) => f * Math.min(runOf(1), runOf(-1)) * 0.95);
    // (on a short ridge over a wide span the two hips would cross and turn the slopes inside out:
    // they share what length there is, leaving a short ridge)
    { const room = Math.max(0, sB - sA - 0.3), sum = hipD[0] + hipD[1]; if (sum > room) { const k = room / sum; hipD[0] *= k; hipD[1] *= k; } }
    const rsA = sA + hipD[0], rsB = sB - hipD[1];   // the ridge's ends
    if (rec) Object.assign(rec, { hip: hipF.slice(), sA, sB, rsA, rsB });
    // old clay mostly dark rust-brown, some weathered to grey-brown; few bright
    const rOld = H(24), rDk = 0.6 + 0.36 * H(25), rm = M[roofK];
    const rt = roofK === "clay" ? (H(77) < 0.14 ? [0.52 * rDk + 0.08, 0.38 * rDk + 0.06, 0.3 * rDk + 0.05, Math.min(1, 0.5 + rOld * 0.5)]
      : [(0.72 + 0.14 * H(20)) * rDk, (0.48 + 0.07 * H(21) + 0.05 * rOld) * rDk, (0.38 + 0.05 * H(21) + 0.06 * rOld) * rDk, Math.min(1, tint[3] * 0.5 + rOld * 0.7)])
      : roofK === "slate" ? [0.26 + 0.06 * H(22), 0.25 + 0.05 * H(22), 0.24 + 0.04 * H(23), Math.max(0.5, tint[3])] : [0.44, 0.38, 0.29, tint[3]];   // old dark thatch
    const tileS = roofK === "clay" ? 4.0 : roofK === "slate" ? 6.0 : 2.5;   // so a clay tile is ~25 cm across, a slate ~23 cm
    const sag = 0.07 + 0.2 * H(24) * H(24) + 0.08 * rOld;   // old ridges sag in the middle
    const belly = 0.04 + 0.1 * H(76) + (roofK === "thatch" ? 0.08 : 0);   // and the slopes dip between ridge and eave
    if (!LITE) occBoxes.push({ c: r.c, u: r.u, a: r.a + 0.2, b: Math.max(bF, bB) + 0.3, eave, ridge: ridgeZ, alb: roofK === "clay" ? 0.3 : roofK === "slate" ? 0.18 : 0.25 });
    const ns = LITE ? 2 : 8, nf = LITE ? 1 : 2, dz = th / Math.cos(Math.atan(pitch));
    for (const sd of [1, -1]) {
      const run = runOf(sd), drop = run * pitch, slopeL = Math.hypot(run, drop);
      const nv = new THREE.Vector3(v[0] * sd * pitch, v[1] * sd * pitch, 1).normalize(), n = [nv.x, nv.y, nv.z], un = [-n[0], -n[1], -n[2]];
      const sOf = (k, f) => { const q = k / ns; return (rsA + (rsB - rsA) * q) * (1 - f) + (sA + (sB - sA) * q) * f; };
      const P = (k, f, low = 0) => { const q = k / ns, p = L(sOf(k, f), sd * run * f);
        return [p[0], p[1], ridgeZ - drop * f - sag * Math.sin(Math.PI * q) * (1 - 0.7 * f) - belly * Math.sin(Math.PI * f) * Math.sin(Math.PI * q) - low]; };
      const UV = (k, f) => [(sOf(k, f) + 9) / tileS, (1 - f) * slopeL / tileS];
      const edge = [rt[0] * 0.7, rt[1] * 0.7, rt[2] * 0.7, rt[3]], en = [v[0] * sd, v[1] * sd, 0];
      for (let k = 0; k < ns; k++) {
        for (let j = 0; j < nf; j++) {
          const f0 = j / nf, f1 = (j + 1) / nf;
          rm.oquad(P(k, f1), P(k + 1, f1), P(k + 1, f0), P(k, f0), n, [UV(k, f1), UV(k + 1, f1), UV(k + 1, f0), UV(k, f0)], rt);
          // underside (seen under the eaves): boarding (in the cheap version too: one quad a slope)
          M.oak.oquad(P(k, f0, dz), P(k + 1, f0, dz), P(k + 1, f1, dz), P(k, f1, dz), un, [[k, f0 * slopeL], [k + 1, f0 * slopeL], [k + 1, f1 * slopeL], [k, f1 * slopeL]], [0.5, 0.45, 0.4, 1]);
        }
        // eave edge: the thickness of the roof
        const e0 = UV(k, 1)[0], e1 = UV(k + 1, 1)[0];
        rm.oquad(P(k, 1, dz), P(k + 1, 1, dz), P(k + 1, 1), P(k, 1), en, [[e0, 0], [e1, 0], [e1, th / tileS], [e0, th / tileS]], edge);
      }
      // verges: the slope's end faces at gabled ends
      for (const [i, e] of [[0, -1], [1, 1]]) if (!hipF[i]) {
        const k = i ? ns : 0, nn = [u[0] * e, u[1] * e, 0];
        for (let j = 0; j < nf; j++) { const f0 = j / nf, f1 = (j + 1) / nf;
          M.oak.oquad(P(k, f0), P(k, f1), P(k, f1, dz), P(k, f0, dz), nn, [[f0 * run, 0], [f1 * run, 0], [f1 * run, 0.2], [f0 * run, 0.2]], ot); }
      }
    }
    // hipped ends: a sloped triangle from the eaves up to the shortened ridge, and its edge
    for (const [i, e] of [[0, -1], [1, 1]]) if (hipF[i]) {
      const s0 = i ? sB : sA, sR = i ? rsB : rsA, rF = runOf(1), rB2 = runOf(-1);
      const a = [...L(s0, rF), ridgeZ - rF * pitch], b = [...L(s0, -rB2), ridgeZ - rB2 * pitch], c = [...L(sR, 0), ridgeZ];
      ta(rm, a, b, c, [u[0] * e, u[1] * e, 0.8], rt, tileS);
      const lo = (p) => [p[0], p[1], p[2] - dz];
      rm.oquad(lo(a), lo(b), b, a, [u[0] * e, u[1] * e, 0], [[0, 0], [(rF + rB2) / tileS, 0], [(rF + rB2) / tileS, th / tileS], [0, th / tileS]], [rt[0] * 0.7, rt[1] * 0.7, rt[2] * 0.7, rt[3]]);
      // a row of hip tiles down each hip line
      for (const q of [a, b]) {
        const nh = 5;
        for (let k = 0; k < nh; k++) { const f = (k + 0.5) / nh, x = c[0] + (q[0] - c[0]) * f, y = c[1] + (q[1] - c[1]) * f, z = c[2] + (q[2] - c[2]) * f;
          const dx = q[0] - c[0], dy = q[1] - c[1], dl = Math.hypot(dx, dy) || 1;
          if (roofK !== "thatch") M[roofK].box(x, y, z + 0.03, dl / nh / 2 + 0.02, 0.1, 0.06, [dx / dl, dy / dl], [-dy / dl, dx / dl], 0.5, [rt[0] * 0.8, rt[1] * 0.76, rt[2] * 0.76, rt[3]]); }
      }
    }
    // gable ends (plaster or stone triangles up to the ridge)
    for (const e of [-1, 1]) {
      if (hipF[e === 1 ? 1 : 0]) continue;
      const s = e * r.a, A = L(s, -bB), B = L(s, bF), C = L(s, 0);
      const gm = kind === "stone" ? M.stone : M.plaster, gc = gm === M.stone ? st : pt, gt = gm === M.stone ? 3.5 : 2.0;
      const n = [u[0] * e, u[1] * e, 0];
      const pa = [A[0], A[1], eave], pb = [B[0], B[1], eave], pc = [C[0], C[1], ridgeZ - 0.05];
      const uvs = [[0, eave / gt], [(bF + bB) / gt, eave / gt], [bB / gt, (ridgeZ) / gt]];
      if (e === 1) gm.tri(pa, pb, pc, n, uvs, gc); else gm.tri(pb, pa, pc, n, [uvs[1], uvs[0], uvs[2]], gc);
      // a gable that shows: tie beam, framing, a loft window or two
      if (nbr[e === 1 ? 0 : 1] < 0) {
        const o = 0.05, ex = [-v[0] * e, -v[1] * e], pr = (t, z) => { const q = L(s + e * o, t); return [q[0], q[1], z]; };
        const rise = ridgeZ - eave, wide = bF + bB;
        if (gm === M.plaster || H(60) < 0.5) {
          M.oak.box(...pr((bF - bB) / 2, eave + 0.08), wide / 2, 0.06, 0.1, [v[0], v[1]], [u[0], u[1]], 1.2, ot);
          M.oak.box(...pr(0, eave + rise * 0.42), 0.07, 0.05, rise * 0.42, [v[0], v[1]], [u[0], u[1]], 1.2, ot);
          if (rise > 2.6) M.oak.box(...pr(0, eave + rise * 0.45), wide * 0.27, 0.05, 0.07, [v[0], v[1]], [u[0], u[1]], 1.2, ot);
        }
        const nw = rise > 3.2 && wide > 5.5 ? 2 : 1;
        for (let k = 0; k < nw; k++) {
          const t = nw === 1 ? (H(61) - 0.5) * 0.6 : (k ? 1 : -1) * wide * 0.17, z0 = eave + 0.45, z1 = z0 + Math.min(1.1, rise * 0.4), ww = 0.36;
          if (rec) rec.gables.push({ e, t: t + (bF - bB) / 2 * 0, z0, z1, ww });
          const g = (tt, z) => { const q = L(s + e * 0.01, tt); return [q[0], q[1], z]; };
          M.glass.quad(...(e === 1 ? [g(t - ww, z0), g(t + ww, z0), g(t + ww, z1), g(t - ww, z1)] : [g(t + ww, z0), g(t - ww, z0), g(t - ww, z1), g(t + ww, z1)]), n, [[0, 0], [1, 0], [1, 1], [0, 1]], [1, 1, 1, 1]);
          for (const x of [-ww - 0.05, ww + 0.05]) M.oak.box(...pr(t + x, (z0 + z1) / 2), 0.05, 0.05, (z1 - z0) / 2 + 0.06, [v[0], v[1]], [u[0], u[1]], 1.2, ot);
          M.oak.box(...pr(t, z1 + 0.04), ww + 0.1, 0.05, 0.05, [v[0], v[1]], [u[0], u[1]], 1.2, ot);
          M.stone.box(...pr(t, z0 - 0.04), ww + 0.12, 0.08, 0.04, [v[0], v[1]], [u[0], u[1]], 1.0, [0.95, 0.92, 0.88, 1]);
        }
      }
      // walls between plinth and eave at the gable ends, where the jetty widened the upper floor
    }
    // ridge: a row of half-round tiles
    if (roofK !== "thatch" && LITE) {
      const P = L((rsA + rsB) / 2, 0); Mesh.small = 0;
      M[roofK === "clay" ? "clay" : "slate"].box(P[0], P[1], ridgeZ - sag * 0.6 + 0.04, (rsB - rsA) / 2, 0.14, 0.07, u, v, 0.5, [rt[0] * 0.85, rt[1] * 0.8, rt[2] * 0.8, rt[3]]);
      Mesh.small = 0.36;
    } else if (roofK !== "thatch") {
      const rl = rsB - rsA, nr = Math.max(3, Math.round(rl / 0.4));
      for (let k = 0; k < nr; k++) {
        const s = rsA + (rl * (k + 0.5)) / nr, sg = sag * Math.sin(Math.PI * ((k + 0.5) / nr)), tk = 0.7 + 0.35 * hash(s * 2.3 + hi * 1.7);
        const P = L(s, 0);
        // each ridge tile its own firing; now and then one lifted or gone
        if (hash(s * 5.1 + hi) < 0.04) continue;
        M[roofK === "clay" ? "clay" : "slate"].box(P[0], P[1], ridgeZ - sg + 0.04 + (hash(s + hi * 3.3) - 0.5) * 0.04, rl / nr / 2 + 0.01, 0.14, 0.07, u, v, 0.5, [rt[0] * 0.85 * tk, rt[1] * 0.8 * tk, rt[2] * 0.8 * tk, rt[3]]);
      }
      // the eave course: a row of tile ends standing up along the eaves, so the tiling has
      // real relief where the eye catches the edge
      if (roofK === "clay") for (const sd of [1, -1]) {
        if (nbr[sd === 1 ? 2 : 3] >= 0) continue;
        const bb = sd === 1 ? bF : bB, run = bb + ov, ze = ridgeZ - run * pitch;
        const ne = Math.max(3, Math.round((2 * sHalf) / 0.26));
        for (let k = 0; k < ne; k++) {
          const s = sA + (2 * sHalf * (k + 0.5)) / ne, P = L(s, sd * (run - 0.06));
          M.clay.box(P[0], P[1], ze - 0.3 * sag * Math.sin(Math.PI * (k + 0.5) / ne) + 0.035 + (hash(s * 3.1 + hi) - 0.5) * 0.02, sHalf / ne * 0.82, 0.07, 0.04, u, v, 0.4, [rt[0] * (0.8 + 0.25 * hash(s + hi * 2.1)), rt[1] * 0.85, rt[2] * 0.85, rt[3]]);
        }
      }
    } else {
      const P = L(sMid, 0);
      M.thatch.box(P[0], P[1], ridgeZ + 0.08, sHalf, 0.35, 0.16, u, v, 1.2, [0.7, 0.62, 0.5, tint[3]]);
    }
    // a front cross-gable or dormers on the street slope
    const fsd = front, fb = fsd === 1 ? bF : bB;
    const roofAt = (t) => ridgeZ - Math.abs(t) * pitch;
    if (kind !== "cottage" && !gableFront && H(50) < 0.3 && r.a > 2.3 && !r0.home) {
      const hw = Math.min(r.a * 0.62, 2.4), cs = (H(51) - 0.5) * Math.max(0, r.a - hw - 0.4) * 2, p2 = pitch * 1.05;
      gable(cs, fsd * fb, 0, hw, eave, p2, rm, rt, upMat, upCol, upTile, eave, fsd, roofAt, ot, true);
    } else if (!LITE && !gableFront && !r0.home && (roofK !== "thatch" || H(52) < 0.5)) {
      const nd = r.a > 3.4 && H(53) < 0.5 ? 2 : r.a > 2.2 && H(54) < 0.75 ? 1 : 0;
      for (let d = 0; d < nd; d++) {
        const cs = nd === 1 ? (H(55) - 0.5) * r.a * 0.6 : (d ? 1 : -1) * r.a * 0.45, tq = fb * 0.42, zb = roofAt(tq);
        gable(cs, fsd * tq, fsd * (tq - 1.6), 0.55, zb + 1.05, 1.1, rm, rt, M.plaster, pt, 2.0, zb, fsd, roofAt, ot, false, true);
      }
    }
    // chimney: a stone stack through the ridge or up a gable
    const atParty = nbr[0] >= 0 ? 1 : nbr[1] >= 0 ? -1 : 0;
    if (atParty || H(30) < 0.7 || r0.home) {
      // stacks stand on the party walls, where the hearths back onto each other (the home's on an end wall, away from a gable front)
      const e = atParty || (r0.home && gableFront ? (frontSide === 0 ? -1 : 1) : H(31) < 0.5 ? -1 : 1), s = atParty || r0.home ? e * (r.a - 0.3) : e * (r.a - 0.6 - H(32) * 1.5), P = L(s, (H(33) - 0.5) * 0.6);
      if (rec) rec.chimney = { e, s, t: (H(33) - 0.5) * 0.6, x: P[0], y: P[1] };
      if (!LITE) chimneys.push([P[0], P[1], ridgeZ + 1.9]);
      const ch = ridgeZ + 0.9 + H(34) * 0.8;
      const zb = ridgeZ - 1.6, hz = (ch - zb) / 2;
      M.stone.box(P[0], P[1], zb + hz, 0.42, 0.32, hz, u, v, 3.5, [st[0] * 0.95, st[1] * 0.92, st[2] * 0.9, 0.8 + tint[3] * 0.2]);
      if (!LITE) M.stone.box(P[0], P[1], ch + 0.06, 0.5, 0.4, 0.06, u, v, 3.5, [0.7, 0.68, 0.66, 1]);
      if (!LITE) for (let k = 0; k < 1 + Math.floor(H(35) * 2); k++) M.clay.box(P[0] + u[0] * (k - 0.5) * 0.3, P[1] + u[1] * (k - 0.5) * 0.3, ch + 0.25, 0.09, 0.09, 0.17, u, v, 0.5, [0.75, 0.5, 0.4, 1]);
    }
  }
  rects.forEach((r0, hi) => {
    const body = (lite) => {
      if (r0.castle) castleBody({ M, r: r0, hAt, phone, lines: edge?.lines || [], blob: lite ? null : (x, y, rx, ry, ang, k) => laterBlobs.push([x, y, rx, ry, ang, k, hi]), occ: occBoxes, lite });
      else { houseBody(r0, hi); if (r0.style === "hall" || r0.style === "barn") buttresses(M, r0, plan[hi].g0, plan[hi].eave, r0.style); if (!tekton && (r0.use || r0.bell)) useExtras(M, r0, plan[hi], lite); }
    };
    // Distant homes on phones need one permanent mesh, not a detailed
    // copy for every block. Keep them out of the cell collapse mask.
    if (tekton && phone && !r0.home && Math.hypot(...r0.c) > 90) {
      Object.assign(M, Mlite);
      Mesh.cu = hi;
      Mesh.cc = -1;
      Mesh.small = .36;
      LITE = true;
      body(true);
      routeEnd();
      return;
    }
    route(...r0.c); Mesh.cu = hi; body(false);
    if (route(...r0.c, true)) body(true);
    routeEnd();
  });
  Mesh.cu = -1;
  if (edge) { Mesh.cc = -1; edgeInfo = buildWall({ M, area: edge.area, gates: edge.gates, hAt, phone, tekton }); occBoxes.push(...edgeInfo.boxes); }

  // ---- back yards: fenced with pales or post and rail, a woodpile against the house, a
  // trough; nothing is put on a road, a path or in a house ----
  const free = (x, y, pad = 0.3) => !onRoad(x, y, pad) && !onHouse(x, y, pad);
  const oakC = (k) => [0.62 + 0.25 * hash(k), 0.56 + 0.2 * hash(k), 0.5 + 0.16 * hash(k), 0.6 + 0.4 * hash(k * 1.7)];
  // contact shadows: a soft dark patch on the ground under everything that stands on it
  const blobs = [];
  const blob = (x, y, rx, ry = rx, ang = 0, k = 0.75) => blobs.push([x, y, rx, ry, ang, k, Mesh.cu]);
  blobs.push(...laterBlobs);
  /// a round log (eight-sided) or split billet (five-sided): grey-brown barked body, and at both
  /// ends the sawn face, on round logs in rings: a dark bark rim, pale sapwood, a warmer heart (the
  /// plank picture is dark, so the tints lift it to the colour of cut timber)
  function log(C, ax, r, len, k) {
    const n = r < 0.1 ? 5 : 8, ref = Math.abs(ax[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0], uq = nrm(crs(ax, ref)), wq = crs(ax, uq), t0 = hash(k) * 2;
    const g = 0.9 + 0.25 * hash(k * 1.3), bark = [1.3 * g, 1.18 * g, 1.02 * g, 0.75];
    const rim = [0.85, 0.7, 0.55, 0.9], sap = [2.3 + 0.3 * hash(k * 3.1), 1.95 + 0.2 * hash(k * 3.1), 1.45, 0.3], heart = [1.9, 1.45, 1.0, 0.4];
    const rr = (i) => { const t = t0 + (i / n) * 6.2832, c = Math.cos(t), sn = Math.sin(t); return [uq[0] * c + wq[0] * sn, uq[1] * c + wq[1] * sn, uq[2] * c + wq[2] * sn]; };
    const at = (e, d, f = 1) => [C[0] + ax[0] * e * len / 2 + d[0] * r * f, C[1] + ax[1] * e * len / 2 + d[1] * r * f, C[2] + ax[2] * e * len / 2 + d[2] * r * f];
    const cu = (d, f) => [0.5 + d[0] * 0.01 * f, 0.5 + d[1] * 0.01 * f];   // (the end grain from one small patch of the picture: no plank seams)
    for (let i = 0; i < n; i++) {
      const d0 = rr(i), d1 = rr(i + 1), dm = rr(i + 0.5);
      M.oak.oquad(at(-1, d0), at(-1, d1), at(1, d1), at(1, d0), dm, [[i / n, 0], [(i + 1) / n, 0], [(i + 1) / n, len / 1.2], [i / n, len / 1.2]], bark);
      for (const e of [-1, 1]) {
        const cc = [C[0] + ax[0] * e * len / 2, C[1] + ax[1] * e * len / 2, C[2] + ax[2] * e * len / 2], N = [ax[0] * e, ax[1] * e, ax[2] * e];
        if (n === 5) { M.oak.tri(cc, at(e, d0), at(e, d1), N, [[0.5, 0.5], cu(d0, 1), cu(d1, 1)], sap); continue; }   // (billets are many and small: one pale face)
        M.oak.oquad(at(e, d0), at(e, d1), at(e, d1, 0.84), at(e, d0, 0.84), N, [cu(d0, 1), cu(d1, 1), cu(d1, 0.84), cu(d0, 0.84)], rim);
        M.oak.oquad(at(e, d0, 0.84), at(e, d1, 0.84), at(e, d1, 0.32), at(e, d0, 0.32), N, [cu(d0, 0.84), cu(d1, 0.84), cu(d1, 0.32), cu(d0, 0.32)], sap);
        M.oak.tri(cc, at(e, d0, 0.32), at(e, d1, 0.32), N, [[0.5, 0.5], cu(d0, 0.32), cu(d1, 0.32)], heart);
      }
    }
  }
  /// a fence along plan points A->B: pales (dense) or posts and two rails
  function fence(A, B, style, k0, front = false) {
    const dx = B[0] - A[0], dy = B[1] - A[1], L = Math.hypot(dx, dy); if (L < 0.5) return;
    const ex = [dx / L, dy / L], ey = [-ex[1], ex[0]];
    const step = style === "pale" ? 0.21 : 1.9, n = Math.max(1, Math.round(L / step));
    let run = null;
    const flush = (x1) => {
      if (!run || x1 - run < 0.3) return;
      const xm = (run + x1) / 2, hl = (x1 - run) / 2, P = [A[0] + ex[0] * xm, A[1] + ex[1] * xm], z = hAt(...P);
      if (style === "pale") M.oak.box(P[0], P[1], z + 0.72, hl, 0.025, 0.035, ex, ey, 1.2, oakC(k0 + 3));
      else for (const zz of [0.45, 0.95]) M.oak.box(P[0], P[1], z + zz + (hash(k0 + zz) - 0.5) * 0.06, hl, 0.035, 0.045, ex, ey, 1.2, oakC(k0 + zz));
    };
    for (let i = 0; i <= n; i++) {
      const x = (L * i) / n, P = [A[0] + ex[0] * x + ey[0] * (hash(k0 + i) - 0.5) * 0.04, A[1] + ex[1] * x + ey[1] * (hash(k0 + i) - 0.5) * 0.04];
      if (!free(P[0], P[1], 0.25) || (!front && inFront(P[0], P[1]))) { flush(x - step * 0.5); run = null; continue; }
      if (run === null) run = x;
      const z = hAt(...P), h = style === "pale" ? 1.05 + (hash(k0 + i * 1.3) - 0.5) * 0.16 : 1.15;
      const w = style === "pale" ? 0.045 : 0.075;
      M.oak.box(P[0], P[1], z + h / 2 - 0.05, w, style === "pale" ? 0.016 : 0.07, h / 2, ex, ey, 1.2, oakC(k0 + i));
    }
    flush(L);
  }
  // each house's frontage: from its street side out to the road (or 7 m of yard)
  const fronts = yardsTodo.map(({ r, frontSide: sd }) => {
    const u = r.u, v = [-u[1], u[0]];
    const n = sd === 0 ? u : sd === 1 ? [-u[0], -u[1]] : sd === 2 ? v : [-v[0], -v[1]];
    const e = [-n[1], n[0]], hw = sd < 2 ? r.b : r.a, off = sd < 2 ? r.a : r.b;
    const c = [r.c[0] + n[0] * off, r.c[1] + n[1] * off];
    let D = 0;
    for (let d = 0.5; d < 26; d += 0.5) {
      const x = c[0] + n[0] * d, y = c[1] + n[1] * d;
      if (onRoad(x, y, 0)) { D = d; break; }
      if (onHouse(x, y, 0.2)) { D = -(d - 0.5); break; }
    }
    if (D <= 0) D = Math.min(7, Math.abs(D) || 7);
    // P: the paved strip along the front (cobbles or flags, a kerb and a gutter at its edge), the
    // rest out to the travelled way a grass verge crossed by the paths from the doors (ground.js)
    let P = D < 1.7 ? D : Math.min(D - 0.9, 1.0 + hash(r.c[0] * 1.3 + r.c[1] * 0.7) * 1.3);
    // the street it fronts (streets.js): a high street or a market flagged to the carriageway, a
    // back lane or a field track hardly paved at all (only aprons at the doors)
    const nl = lanes ? lanes.nearest(c[0] + n[0] * (D + 0.4), c[1] + n[1] * (D + 0.4), 6, true) : null, ch = (nl && nl.lane.ch) || null;
    if (ch === "high" || ch === "market") P = D < 5.5 ? D : Math.min(D - 0.6, 2.4 + hash(r.c[0] * 0.9 + r.c[1] * 1.1) * 0.8);
    else if (ch === "alley") P = Math.min(D, 0.45);
    else if (ch === "track") P = 0;
    return { c, n, e, hw, D, P, ch, M: Math.min(D, 6.5 + hash(r.c[0] * 0.7 + r.c[1]) * 3), track: (hash(r.c[0] + r.c[1] * 0.3) - 0.5) * hw };
  });
  /// on a frontage's paving or a path from its doors across the verge (no plants there); the verge
  /// beyond the paving grows grass like any (fronts get their doors' places below)
  const paved = (x, y) => fronts.some((f) => { const dx = x - f.c[0], dy = y - f.c[1], t = dx * f.n[0] + dy * f.n[1], a = dx * f.e[0] + dy * f.e[1]; if (t < -0.6 || t > f.D + 0.6 || Math.abs(a) > f.hw + 0.6) return false; return t < f.P + 0.5 || (f.doorA || []).some((d) => Math.abs(a - d) < 0.9) || Math.abs(a - f.track) < 1.2; });
  const inFront = (x, y) => fronts.some((f) => { const dx = x - f.c[0], dy = y - f.c[1], t = dx * f.n[0] + dy * f.n[1], a = dx * f.e[0] + dy * f.e[1]; return t > -0.6 && ((t < f.M + 0.8 && Math.abs(a) < f.hw + 0.8) || (t < f.D + 1 && Math.abs(a - f.track) < 1.6)); });
  for (const { r, hi, frontSide, H, u, v } of yardsTodo) {
    route(...rects[hi].c);
    const nb = [0, 1, 2, 3].map((sd) => touches(hi, sd));
    // the yard runs out from the side opposite the street
    const back = frontSide === 0 ? 1 : frontSide === 1 ? 0 : frontSide === 2 ? 3 : 2;
    const along = back < 2 ? [u[0] * (back === 0 ? 1 : -1), u[1] * (back === 0 ? 1 : -1)] : [v[0] * (back === 2 ? 1 : -1), v[1] * (back === 2 ? 1 : -1)];
    const across = [-along[1], along[0]], half = back < 2 ? r.b : r.a, start = back < 2 ? r.a : r.b;
    const D = 6 + H(70) * 6, style = H(71) < 0.45 ? "pale" : "rail";
    const P = (a, c) => [r.c[0] + along[0] * a + across[0] * c, r.c[1] + along[1] * a + across[1] * c];
    if (nb[back] < 0) {
      fence(P(start + D, -half), P(start + D, half), style, hi * 31);
      fence(P(start + 0.2, half), P(start + D, half), style, hi * 37);
      const sideN = back < 2 ? 3 : 1;
      if (nb[sideN] < 0 || H(72) < 0.3) fence(P(start + 0.2, -half), P(start + D, -half), style, hi * 41);
      // a woodpile against the back wall, a trough or a cart in the yard
      if (H(73) < 0.6) {
        const c0 = (H(74) - 0.5) * half, rows = 3 + Math.floor(H(75) * 3);
        for (let row = 0; row < rows; row++) for (let k = 0; k < rows - row + 3; k++) {
          const c = c0 + (k - (rows - row + 3) / 2) * 0.17 + (row % 2) * 0.08, Q = P(start + 0.45, c), z = hAt(...Q) + 0.08 + row * 0.15;
          if (!free(Q[0], Q[1], 0.05)) continue;
          M.oak.box(Q[0], Q[1], z, 0.075, 0.42 + hash(k + row) * 0.08, 0.075, across, along, 0.6, [0.5 + 0.2 * hash(k * 3 + row), 0.4 + 0.12 * hash(k), 0.3, 0.9]);
        }
      }
      if (H(76) < 0.35) {
        const Q = P(start + D * 0.6, (H(77) - 0.5) * half), z = hAt(...Q);
        if (free(Q[0], Q[1], 0.9)) {
          M.stone.box(Q[0], Q[1], z + 0.3, 0.7, 0.3, 0.3, across, along, 2.0, [0.78, 0.76, 0.72, 0.8]);
          M.glass.box(Q[0], Q[1], z + 0.55, 0.6, 0.2, 0.02, across, along, 1, [1, 1, 1, 1]);
        }
      } else if (H(76) < 0.5) cart(P(start + D * 0.55, (H(77) - 0.5) * half * 0.8), across, hi);
    }
  }
  /// a two-wheeled cart resting tipped forward on its shafts: a plank bed with gaps, side boards
  /// on stakes, two spoked wheels on an axle, the shafts down in the mud
  function cart(Q, ex, k) {
    if (!free(Q[0], Q[1], 1.4)) return;
    const ey = [-ex[1], ex[0]], z = hAt(...Q), c = oakC(k + 9), r = 0.62;
    const th = Math.atan2(r + 0.12, 2.9), ct = Math.cos(th), st = Math.sin(th);
    const A = [ey[0] * ct, ey[1] * ct, -st], Uv = [ey[0] * st, ey[1] * st, ct], X = [ex[0], ex[1], 0];
    const at = (x, a, u, h = z + r + 0.12) => [Q[0] + ex[0] * x + A[0] * a + Uv[0] * u, Q[1] + ex[1] * x + A[1] * a + Uv[1] * u, h + A[2] * a + Uv[2] * u];
    const sc = (v, f) => v.map((q) => q * f);
    for (let i = 0; i < 5; i++) M.oak.obox(at(-0.48 + i * 0.24, -0.1, 0), sc(X, 0.11), sc(A, 1.0), sc(Uv, 0.025), 1.2, oakC(k + i));          // bed planks
    for (const sd of [-1, 1]) {
      for (const u of [0.13, 0.31]) M.oak.obox(at(sd * 0.6, -0.1, u), sc(X, 0.018), sc(A, 1.0), sc(Uv, 0.075), 1.2, c);                    // side boards
      for (const a2 of [-0.95, -0.1, 0.75]) M.oak.obox(at(sd * 0.63, a2, 0.2), sc(X, 0.025), sc(A, 0.03), sc(Uv, 0.24), 1.2, c);          // stakes
      M.oak.obox(at(sd * 0.42, 1.95, -0.06), sc(X, 0.035), sc(A, 1.05), sc(Uv, 0.035), 1.2, c);                                          // shafts
      // the wheel: twelve felloes round a hub, eight spokes
      const H0 = [Q[0] + ex[0] * sd * 0.8, Q[1] + ex[1] * sd * 0.8, z + r];
      for (let i = 0; i < 12; i++) {
        const t = (i / 12) * Math.PI * 2, rad = [ey[0] * Math.cos(t), ey[1] * Math.cos(t), Math.sin(t)], tan = [-ey[0] * Math.sin(t), -ey[1] * Math.sin(t), Math.cos(t)];
        M.oak.obox([H0[0] + rad[0] * r, H0[1] + rad[1] * r, H0[2] + rad[2] * r], sc(X, 0.045), sc(tan, Math.PI * r / 12 + 0.012), sc(rad, 0.05), 1.2, c);
      }
      for (let i = 0; i < 8; i++) {
        const t = (i / 8) * Math.PI * 2 + 0.2, rad = [ey[0] * Math.cos(t), ey[1] * Math.cos(t), Math.sin(t)], tan = [-ey[0] * Math.sin(t), -ey[1] * Math.sin(t), Math.cos(t)];
        M.oak.obox([H0[0] + rad[0] * r * 0.5, H0[1] + rad[1] * r * 0.5, H0[2] + rad[2] * r * 0.5], sc(X, 0.022), sc(tan, 0.022), sc(rad, r * 0.48), 1.2, c);
      }
      M.oak.obox(H0, sc(X, 0.11), [ey[0] * 0.09, ey[1] * 0.09, 0], [0, 0, 0.09], 1.2, oakC(k + 3));                                     // hub
    }
    M.oak.obox([Q[0], Q[1], z + r], sc(X, 0.86), [ey[0] * 0.04, ey[1] * 0.04, 0], [0, 0, 0.04], 1.2, c);                                  // axle
  }
  routeEnd();
  // ---- the frontage: the open ground between the house fronts and the road is a working lane,
  // trodden to mud (ground.js draws it from `fronts`), with plank walks to the doors and the clutter
  // of daily work: benches and ladders against the walls, woodpiles, carts with their load, a
  // trestle, troughs, straw heaps, loose stones and boards. Barrels, crates, buckets and baskets are
  // listed in `propSpots` for the scanned props (props.js). Nothing is put on a road or in a house.
  for (const m of Object.values(M)) m.cb = -1e4;
  // what is already set down, in 8 m cells (looked up in the 3 x 3 round a spot: every r is small)
  const propSpots = [], taken = new Map(), TK = 8, tkey = (i, j) => i * 8192 + j;
  const clear = (x, y, r) => {
    if (!free(x, y, r)) return false;
    const i0 = Math.floor(x / TK), j0 = Math.floor(y / TK);
    for (let j = j0 - 1; j <= j0 + 1; j++) for (let i = i0 - 1; i <= i0 + 1; i++) { const a = taken.get(tkey(i, j)); if (a) for (const t of a) if (Math.hypot(t[0] - x, t[1] - y) <= t[2] + r) return false; }
    return true;
  };
  const take = (x, y, r) => { const k = tkey(Math.floor(x / TK), Math.floor(y / TK)); let a = taken.get(k); if (!a) taken.set(k, (a = [])); a.push([x, y, r]); };
  const prop = (k, x, y, rot, sc = 1, z = null) => { if (z === null && !clear(x, y, 0.4 * sc)) return false; if (z === null) take(x, y, 0.4 * sc); propSpots.push({ k, x, y, z, rot, s: sc }); if (z === null) blob(x, y, 0.42 * sc); return true; };
  const stoneC = (k) => [0.72 + 0.2 * hash(k), 0.7 + 0.18 * hash(k), 0.66 + 0.16 * hash(k), 0.9];
  // a well where the lanes open out: a stone ring with a cap course, two posts, a windlass with
  // its rope down the shaft and a bucket on the rim, under a pitched roof of split shingles
  // (rows lapping, each shingle its own width, tilt and weathering) on a ridge beam and rafters
  {
    let best = null;
    for (let y = -40; y <= 40; y += 4) for (let x = -40; x <= 40; x += 4) if (clear(x, y, 2.5) && onRoad(x, y, 4.5) && (!best || Math.hypot(x, y) < Math.hypot(...best))) best = [x, y];
    if (best) {
      const [wx, wy] = best, z = hAt(wx, wy), ex = [1, 0], ey = [0, 1];
      take(wx, wy, 2.2); blob(wx, wy, 1.5, 1.5, 0, 0.8);
      for (let a = 0; a < 10; a++) {
        const t = (a / 10) * Math.PI * 2, e2 = [Math.cos(t), Math.sin(t)], c = stoneC(a + 40);
        M.stone.box(wx + e2[0] * 0.75, wy + e2[1] * 0.75, z + 0.38, 0.16, 0.26, 0.44, e2, [-e2[1], e2[0]], 1.5, [c[0] * 0.95, c[1] * 0.92, c[2] * 0.9, 0.7]);
        M.stone.box(wx + e2[0] * 0.76, wy + e2[1] * 0.76, z + 0.86, 0.2, 0.25, 0.05, e2, [-e2[1], e2[0]], 1.0, [c[0] * 1.08, c[1] * 1.06, c[2] * 1.04, 0.5]);   // cap stones
      }
      M.glass.box(wx, wy, z + 0.3, 0.6, 0.6, 0.01, ex, ey, 1, [1, 1, 1, 1]);
      const zr = z + 2.6, ze = z + 2.02, half = 0.92, L = 1.2, wood = oakC(5);
      for (const sd of [-1, 1]) M.oak.box(wx + sd * 0.86, wy, z + (zr - 0.1 - z) / 2, 0.075, 0.075, (zr - 0.1 - z) / 2, ex, ey, 1.2, wood);   // posts
      // the windlass: a round roller between the posts, a crank, the rope wound on it and down the shaft
      log([wx, wy, z + 1.3], [1, 0, 0], 0.085, 1.62, 77);
      M.oak.obox([wx + 0.97, wy, z + 1.3], [0.025, 0, 0], [0, 0.025, 0], [0, 0, 0.025], 1.2, wood);
      M.oak.obox([wx + 0.99, wy, z + 1.18], [0.02, 0, 0], [0, 0.02, 0], [0, 0, 0.12], 1.2, wood);
      M.oak.obox([wx + 1.06, wy, z + 1.06], [0.08, 0, 0], [0, 0.018, 0], [0, 0, 0.018], 1.2, wood);
      for (const r45 of [0, 0.7071]) M.thatch.obox([wx + 0.1, wy, z + 1.3], [0.12, 0, 0], [0, 0.098 * (r45 || 1), 0.098 * r45], [0, -0.098 * r45, 0.098 * (r45 || 1)], 0.3, [0.7, 0.6, 0.45, 0.8]);   // the rope wound on
      M.thatch.obox([wx + 0.1, wy - 0.095, z + 0.95], [0.012, 0, 0], [0, 0.012, 0], [0, 0, 0.35], 0.3, [0.7, 0.6, 0.45, 0.8]);
      prop("bucket", wx + 0.42, wy + 0.62, 1.3, 0.85, z + 0.9);
      // ridge beam, and a pair of rafters over each post
      M.oak.box(wx, wy, zr - 0.07, L + 0.05, 0.05, 0.07, ex, ey, 1.2, wood);
      const sl = Math.hypot(half, zr - ze), dz = (zr - ze) / sl, dy = half / sl;   // down the slope: (0, sd*dy, -dz)
      for (const sd of [-1, 1]) {
        for (const px of [-0.86, 0.86]) M.oak.obox([wx + px, wy + sd * half / 2, (zr + ze) / 2 - 0.1], [0.035, 0, 0], [0, sd * dy * sl / 2, -dz * sl / 2], [0, sd * dz * 0.045, dy * 0.045], 1.2, wood);
        // the shingles: rows from the eave up, each lapping the one below, butts lifted a little
        const N = [0, sd * dz, dy], rows = 6, over = 0.1, step = (sl + over) / rows;
        for (let j = 0; j < rows; j++) {
          const t = sl + over - (j + 0.5) * step - step * 0.35;   // distance down the slope from the ridge to the row's middle
          let x = -L - 0.04 + (j % 2) * 0.09;
          for (let q = 0; x < L + 0.04; q++) {
            const k = j * 31 + q * 7 + (sd > 0 ? 500 : 0), w = 0.15 + 0.09 * hash(k * 1.7), xm = Math.min(x + w, L + 0.04);
            const lift = 0.02 + 0.006 * hash(k * 2.3), tilt = 0.07 + 0.03 * hash(k * 3.1);   // butt raised: the shingle steeper than the roof
            const Yd = [0, sd * dy * Math.cos(tilt) + N[1] * Math.sin(tilt), -dz * Math.cos(tilt) + N[2] * Math.sin(tilt)];
            const len = step * 0.95 + 0.12, C = [wx + (x + xm) / 2, wy + sd * dy * t + N[1] * lift, zr - dz * t + N[2] * lift];
            const g = 0.88 + 0.25 * hash(k * 4.9), col = [0.92 * g, 0.84 * g, 0.72 * g, 0.75 + 0.25 * hash(k)];
            M.oak.obox(C, [(xm - x) / 2 - 0.006, 0, 0], Yd.map((v) => v * len / 2), N.map((v) => v * 0.011), 0.45, col);
            x = xm;
          }
        }
      }
      // barge boards along the gable edges
      for (const sd of [-1, 1]) for (const px of [-L - 0.06, L + 0.06]) M.oak.obox([wx + px, wy + sd * (half + 0.05) / 2, (zr + ze) / 2 + 0.01], [0.02, 0, 0], [0, sd * dy * (sl + 0.1) / 2, -dz * (sl + 0.1) / 2], [0, sd * dz * 0.06, dy * 0.06], 1.2, wood);
      wellAt = best;
    }
  }
  /// a ladder leaning on a wall: foot at F, against the wall along -n, rising to height h
  function ladder(F, n, e, h, k) {
    const z0 = hAt(...F), lean = h * 0.28, c = oakC(k + 2), L = Math.hypot(h, lean);
    const up = [-n[0] * lean / L, -n[1] * lean / L, h / L];
    for (const sd of [-1, 1]) {
      const C = [F[0] - n[0] * lean / 2 + e[0] * sd * 0.22, F[1] - n[1] * lean / 2 + e[1] * sd * 0.22, z0 + h / 2];
      M.oak.obox(C, [e[0] * 0.03, e[1] * 0.03, 0], [n[0] * 0.035 * h / L, n[1] * 0.035 * h / L, -0.035 * lean / L], up.map((q) => q * L / 2), 1.2, c);
    }
    for (let t = 0.3; t < L - 0.2; t += 0.3) {
      const C = [F[0] + up[0] * t, F[1] + up[1] * t, z0 + up[2] * t];
      M.oak.obox(C, [e[0] * 0.22, e[1] * 0.22, 0], [n[0] * 0.02, n[1] * 0.02, 0], [0, 0, 0.02], 1.2, c);
    }
  }
  function bench(P, e, n, k) {
    const z = hAt(...P), c = oakC(k + 4);
    M.oak.box(P[0], P[1], z + 0.45, 0.75, 0.17, 0.035, e, n, 1.2, c.map((v, i) => (i < 3 ? Math.min(1, v * 1.35) : v)));
    for (const sd of [-1, 1]) M.oak.box(P[0] + e[0] * sd * 0.6, P[1] + e[1] * sd * 0.6, z + 0.21, 0.04, 0.14, 0.21, e, n, 1.2, c);
  }
  function woodpile(P, e, n, k, len = 1.6) {
    const rows = 3 + Math.floor(hash(k) * 4), z0 = hAt(...P);
    for (let row = 0; row < rows; row++) for (let i = 0; i < Math.round(len / 0.17) - row; i++) {
      const a = -len / 2 + (i + 0.5 + row * 0.5) * 0.17, Q = [P[0] + e[0] * a, P[1] + e[1] * a];
      log([Q[0] + n[0] * (hash(k + i * 3 + row) - 0.5) * 0.08, Q[1] + n[1] * (hash(k + i * 3 + row) - 0.5) * 0.08, z0 + 0.06 + row * 0.14], [n[0], n[1], 0], 0.078, 0.76 + hash(k + i + row * 7) * 0.16, k * 31 + i * 7 + row);
    }
    blob(P[0], P[1], len / 2 + 0.25, 0.6, Math.atan2(e[1], e[0]), 0.85);
  }
  function trestle(P, e, n, k) {
    const z = hAt(...P), c = oakC(k + 6);
    M.oak.box(P[0], P[1], z + 0.82, 1.1, 0.42, 0.03, e, n, 1.2, c.map((v, i) => (i < 3 ? Math.min(1, v * 1.45) : v)));   // the top scrubbed pale
    for (const sd of [-1, 1]) for (const lg of [-1, 1]) {
      const Q = [P[0] + e[0] * sd * 0.85 + n[0] * lg * 0.18, P[1] + e[1] * sd * 0.85 + n[1] * lg * 0.18];
      M.oak.obox([Q[0], Q[1], z + 0.4], [e[0] * 0.03, e[1] * 0.03, 0], [n[0] * 0.035, n[1] * 0.035, lg * -0.008], [n[0] * lg * 0.09, n[1] * lg * 0.09, 0.4], 1.2, c);
    }
    prop("basket", P[0] - e[0] * 0.5, P[1] - e[1] * 0.5, hash(k) * 6, 0.8, z + 0.85);
    prop("basket", P[0] + e[0] * 0.35 + n[0] * 0.1, P[1] + e[1] * 0.35 + n[1] * 0.1, hash(k + 1) * 6, 0.75, z + 0.85);
    prop("crate", P[0] + e[0] * 1.6, P[1] + e[1] * 1.6, hash(k + 2) * 6, 0.9);
  }
  /// a hessian sack: an eight-sided slumped body (two boxes turned an eighth to each other), lying
  /// (tip) or standing with its tied neck
  function sack(P, e, n, z, k, tip = 0) {
    const c = [0.78 + 0.1 * hash(k), 0.7 + 0.08 * hash(k), 0.56, 0.8], s2 = 0.7071;
    if (tip) for (const r of [0, 1]) { const a = r ? s2 : 1, b = r ? s2 : 0;
      M.thatch.obox([P[0], P[1], z + 0.13], [e[0] * (0.36 - 0.05 * r), e[1] * (0.36 - 0.05 * r), 0], [n[0] * 0.21 * a, n[1] * 0.21 * a, 0.13 * b], [-n[0] * 0.21 * b, -n[1] * 0.21 * b, 0.13 * a], 0.8, c); }
    else {
      for (const r of [0, 1]) { const a = r ? s2 : 1, b = r ? s2 : 0;
        M.thatch.obox([P[0], P[1], z + 0.29], [e[0] * 0.19 * a + n[0] * 0.19 * b, e[1] * 0.19 * a + n[1] * 0.19 * b, 0], [-e[0] * 0.16 * b + n[0] * 0.16 * a, -e[1] * 0.16 * b + n[1] * 0.16 * a, 0], [0, 0, 0.29 - 0.03 * r], 0.8, c); }
      M.thatch.obox([P[0], P[1], z + 0.64], [e[0] * 0.07, e[1] * 0.07, 0], [n[0] * 0.06, n[1] * 0.06, 0], [0, 0, 0.07], 0.8, c);
    }
  }
  function heap(P, r, k, mat = M.thatch, col = [0.92, 0.8, 0.55, 0.6]) {
    // a low slumped dome: a foot ring, a shoulder ring and a lumpy crown, not a cone
    blob(P[0], P[1], r * 1.45, r * 1.45, 0, 0.8);
    const z = hAt(...P) - 0.03, N = 10, top = [P[0] + (hash(k * 5) - 0.5) * r * 0.3, P[1] + (hash(k * 6) - 0.5) * r * 0.3, z + r * 0.42];
    const ring = [], sh = [];
    for (let a = 0; a < N; a++) {
      const t = a / N * 6.283 + hash(k + a) * 0.4, rr = r * (0.85 + 0.3 * hash(k * 3 + a));
      ring.push([P[0] + Math.cos(t) * rr * 1.15, P[1] + Math.sin(t) * rr * 1.15, z - 0.05]);
      sh.push([P[0] + Math.cos(t) * rr * 0.72, P[1] + Math.sin(t) * rr * 0.72, z + r * (0.28 + 0.1 * hash(k * 7 + a))]);
    }
    for (let a = 0; a < N; a++) {
      const b = (a + 1) % N, o = [ring[a][0] - P[0], ring[a][1] - P[1], 0.0];
      ta(mat, ring[a], ring[b], sh[b], [o[0], o[1], 0.45], col, 1.2); ta(mat, ring[a], sh[b], sh[a], [o[0], o[1], 0.45], col, 1.2);
      ta(mat, sh[a], sh[b], top, [o[0] * 0.5, o[1] * 0.5, 1.0], col, 1.2);
    }
  }
  /// a stack of sawn planks drying: three bearers on the ground, layers of boards side by side with
  /// thin stickers between the layers so air gets through, the boards fresh and pale, a little
  /// uneven in length; a soft dark patch under it
  function plankStack(P, ax, k) {
    const q = [-ax[1], ax[0]], z0 = Math.min(hAt(...P), hAt(P[0] + ax[0] * 1.4, P[1] + ax[1] * 1.4), hAt(P[0] - ax[0] * 1.4, P[1] - ax[1] * 1.4));
    const layers = 3 + Math.floor(hash(k) * 3), nb = 4 + Math.floor(hash(k * 2.1) * 2), bw = 0.11, half = 1.3 + hash(k * 3.3) * 0.3;
    blob(P[0], P[1], half + 0.35, nb * bw * 0.5 + 0.35, Math.atan2(ax[1], ax[0]), 0.85);
    const bear = oakC(k + 1).map((v, i) => (i < 3 ? v * 0.95 : v));
    for (const s of [-0.85, 0, 0.85]) M.oak.box(P[0] + ax[0] * s * half, P[1] + ax[1] * s * half, z0 + 0.04, 0.05, nb * bw * 0.5 + 0.08, 0.06, ax, q, 1.2, bear);
    let z = z0 + 0.1;
    for (let l = 0; l < layers; l++) {
      for (let b = 0; b < nb; b++) {
        const kk = k * 13 + l * 7 + b, len = half - hash(kk * 1.9) * 0.15, off = (hash(kk * 2.7) - 0.5) * 0.08, g2 = 0.92 + 0.2 * hash(kk * 3.7);
        const c = [1.75 * g2, 1.5 * g2, 1.15 * g2, 0.3 + 0.3 * hash(kk)];
        M.oak.box(P[0] + q[0] * (b - (nb - 1) / 2) * (bw + 0.012) + ax[0] * off, P[1] + q[1] * (b - (nb - 1) / 2) * (bw + 0.012) + ax[1] * off, z + 0.02, len, bw / 2, 0.02, ax, q, 0.9, c);
      }
      z += 0.04;
      if (l < layers - 1) { for (const s of [-0.8, 0, 0.8]) M.oak.box(P[0] + ax[0] * s * half, P[1] + ax[1] * s * half, z + 0.0125, 0.02, nb * bw * 0.5 + 0.03, 0.0125, ax, q, 1.2, bear); z += 0.025; }
    }
  }
  /// felled logs in a pile: a row on the ground, a smaller row nested in the hollows on top, each
  /// log sunk a little into the ground under it, their sawn ends ragged in line
  function logPile(P, ex, ey, k) {
    const nb = 2 + Math.floor(hash(k * 9.1) * 2), r0 = 0.15 + 0.03 * hash(k * 2.2), len0 = 2.2 + hash(k) * 1.2;
    const ground = (Q, len) => Math.min(hAt(...Q), hAt(Q[0] + ex[0] * len / 2, Q[1] + ex[1] * len / 2), hAt(Q[0] - ex[0] * len / 2, Q[1] - ex[1] * len / 2));
    const row = [];
    for (let q = 0; q < nb; q++) {
      const r = r0 * (0.9 + 0.2 * hash(k + q * 5)), off = (q - (nb - 1) / 2) * r0 * 2.05, len = len0 * (0.92 + 0.12 * hash(k * 3 + q)), sh = (hash(k * 5 + q) - 0.5) * 0.25;
      const Q = [P[0] + ey[0] * off + ex[0] * sh, P[1] + ey[1] * off + ex[1] * sh];
      const z = ground(Q, len) + r * 0.82; row.push([off, z, r]);
      log([Q[0], Q[1], z], [ex[0], ex[1], 0], r, len, k * 13 + q);
    }
    for (let q = 0; q < nb - 1; q++) {
      if (hash(k * 7 + q) < 0.3) continue;
      const [o1, z1, r1] = row[q], [o2, z2, r2] = row[q + 1], r = (r1 + r2) * 0.45, off = (o1 + o2) / 2, sh = (hash(k * 11 + q) - 0.5) * 0.3;
      const Q = [P[0] + ey[0] * off + ex[0] * sh, P[1] + ey[1] * off + ex[1] * sh];
      log([Q[0], Q[1], Math.max(z1, z2) + r * 1.55], [ex[0], ex[1], 0], r, len0 * (0.85 + 0.1 * hash(k * 13 + q)), k * 17 + q);
    }
    blob(P[0], P[1], len0 / 2 + 0.3, nb * r0 + 0.35, Math.atan2(ex[1], ex[0]), 0.85);
  }
  function loadedCart(Q, ex, k) {
    if (!clear(Q[0], Q[1], 1.6)) return;
    cart(Q, ex, k); take(Q[0], Q[1], 1.8); blob(Q[0], Q[1], 1.6, 1.0, Math.atan2(ex[1], ex[0]), 0.8);
    const ey = [-ex[1], ex[0]], z = hAt(...Q) + 0.82;
    const kinds = hash(k) < 0.5 ? ["barrel", "barrel", "crate"] : ["crate", "crate", "basket"];
    kinds.forEach((kd, i) => prop(kd, Q[0] + ey[0] * (i - 1) * 0.6 + ex[0] * (hash(k + i) - 0.5) * 0.4, Q[1] + ey[1] * (i - 1) * 0.6 + ex[1] * (hash(k + i) - 0.5) * 0.4, hash(k + i * 3) * 6, 0.85, z));
    if (hash(k + 5) < 0.6) sack([Q[0] + ey[0] * 0.9, Q[1] + ey[1] * 0.9], ex, ey, z, k, 1);
  }
  yardsTodo.forEach(({ hi, H }, fi) => {
    route(...rects[hi].c);
    const { c, n, e, hw, M: D } = fronts[fi];
    const F = (a, t) => [c[0] + n[0] * t + e[0] * a, c[1] + n[1] * t + e[1] * a];
    const myDoors = doors.filter((d) => Math.abs((d.x - c[0]) * n[0] + (d.y - c[1]) * n[1]) < 0.8 && Math.abs((d.x - c[0]) * e[0] + (d.y - c[1]) * e[1]) < hw + 0.3);
    const doorA = myDoors.map((d) => (d.x - c[0]) * e[0] + (d.y - c[1]) * e[1]);
    fronts[fi].doorA = doorA;
    for (const a of doorA) for (let t = 1.2; t < fronts[fi].D + 0.5; t += 1.2) take(...F(a, t), 1.0);   // the way from each door to the street kept clear
    const awayFromDoors = (a) => doorA.every((b) => Math.abs(a - b) > 1.1);
    const PV = fronts[fi].P, DD = fronts[fi].D, ch = fronts[fi].ch, busy = ch === "high" || ch === "market";
    if (tekton) { routeEnd(); return; }
    // a worn stone step at each door, on the paving
    doorA.forEach((a, j) => { const S = F(a, 0.22), z = hAt(...S); M.stone.box(S[0], S[1], z + 0.06, 0.62, 0.24, 0.09, e, n, 1.2, stoneC(hi * 3 + j).map((q, i) => (i < 3 ? q * 1.05 : 0.6))); });
    // plank walks from the paving at the doors out over the verge, where it is wide and soft
    doorA.forEach((a, j) => {
      if (H(80 + j) > 0.5 || DD - PV < 2.6 || busy) return;
      const len = Math.min(DD - 0.4, PV + 1.0 + H(81 + j) * 2.5);
      // three boards side by side, each made of lengths of about a metre and a half butted end to
      // end, every length laid on the mud where it lies (no board standing off the ground), grey
      // with weather, on battens bedded in the mud
      for (let b = -1; b <= 1; b++) {
        const t0 = PV + 0.45 + hash(hi + b) * 0.15, t1 = len - hash(hi * 3 + b) * 0.4, ab = a + b * 0.25 + (hash(hi + b * 7) - 0.5) * 0.03;
        const nseg = Math.max(1, Math.round((t1 - t0) / 1.5));
        for (let sg = 0; sg < nseg; sg++) {
          const sa = t0 + (t1 - t0) * sg / nseg + (sg ? 0.01 : 0), sb = t0 + (t1 - t0) * (sg + 1) / nseg, A = F(ab, sa), B = F(ab, sb);
          const za = hAt(...A) + 0.03, zb = hAt(...B) + 0.03, g = 0.9 + 0.22 * hash(hi * 5 + b * 3 + sg);
          M.oak.obox([(A[0] + B[0]) / 2, (A[1] + B[1]) / 2, (za + zb) / 2], [e[0] * 0.12, e[1] * 0.12, 0], [(B[0] - A[0]) / 2, (B[1] - A[1]) / 2, (zb - za) / 2], [0, 0, 0.022], 1.2, [1.05 * g, 0.97 * g, 0.85 * g, 0.9]);
        }
      }
      for (let t = PV + 0.9; t < len - 0.3; t += 1.4) { const P = F(a, t); M.oak.box(P[0], P[1], hAt(...P) - 0.01, 0.45, 0.05, 0.03, e, n, 1.2, oakC(hi + t)); }
      blob(...F(a, (len + PV) / 2), (len - PV) / 2 + 0.2, 0.55, Math.atan2(n[1], n[0]), 0.5);
    });
    // a front garden: where the verge is deep and the front long, a low dry-stone wall or a paling
    // at the verge's road edge, gaps at the paths from the doors, so the street between reads narrow
    // (a plain street has them often, a field track most of all; a high street, a market or a back lane none)
    if (DD - PV > 3.2 && hw > 2.2 && H(120) < (ch === "track" ? 0.8 : ch === "earth" || ch === "causey" ? 0.55 : ch === "metalled" ? 0.4 : busy || ch === "alley" ? 0 : 0.45)) {
      const t = DD - 0.55, stone = H(121) < 0.5, gaps = [...doorA, fronts[fi].track];
      let run = null;
      const flushW = (a0, a1) => {
        if (a1 - a0 < 0.6) return;
        if (stone) for (let a = a0; a < a1 - 0.05; a += 0.5) {   // rough coursed stones, a cope of flat ones
          const Q = F(Math.min(a + 0.25, a1 - 0.2), t), z = hAt(...Q), k = hi * 7 + a * 13, c = stoneC(k);
          M.stone.box(Q[0], Q[1], z + 0.22, Math.min(0.26, (a1 - a) / 2), 0.26, 0.26, e, n, 1.1, [c[0] * 0.95, c[1] * 0.93, c[2] * 0.9, 0.8]);
          M.stone.box(Q[0], Q[1], z + 0.53, Math.min(0.27, (a1 - a) / 2) - 0.02, 0.2, 0.06, e, n, 1.0, [c[0] * 1.05, c[1] * 1.03, c[2], 0.6]);
        } else fence(F(a0, t), F(a1, t), "pale", hi * 43, true);
      };
      for (let a = -hw + 0.3; a <= hw - 0.3 + 1e-6; a += 0.25) {
        const open = gaps.some((g) => Math.abs(a - g) < 0.8) || !free(...F(a, t), 0.2);
        if (open) { if (run !== null) flushW(run, a - 0.1); run = null; } else if (run === null) run = a;
      }
      if (run !== null) flushW(run, hw - 0.3);
      take(...F(0, t), 0.3);
    }
    // against the wall
    const wallSlots = [-hw + 0.9, -hw * 0.35, hw * 0.35, hw - 0.9].filter(awayFromDoors);
    wallSlots.forEach((a, j) => {
      // what stands against the wall goes with the street: a back lane's woodpiles and barrels, a
      // high street's casks, crates and benches by the shop doors, no ladders there
      let h = H(90 + j); const P = F(a, 0.45);
      if (ch === "alley") h = h < 0.5 ? 0.37 + h * 0.36 : h < 0.85 ? 0.56 + (h - 0.5) * 0.5 : h < 0.93 ? 0.05 : 0.96;
      else if (busy) h = h < 0.45 ? 0.56 + h * 0.4 : h < 0.7 ? 0.1 + (h - 0.45) : h < 0.85 ? 0.76 + (h - 0.7) * 0.5 : h < 0.95 ? 0.86 + (h - 0.85) * 0.8 : 0.96;
      if (!free(P[0], P[1], 0.2)) return;
      if (h < 0.09) { ladder(F(a, 1.15), n, e, 3.2 + H(91 + j) * 1.6, hi * 7 + j); take(...F(a, 0.8), 0.5); }
      else if (h < 0.36 && hw > 2.2) { bench(F(a, 0.35), e, n, hi * 5 + j); take(...F(a, 0.35), 0.8); }
      else if (h < 0.55) { woodpile(F(a, 0.5), e, n, hi * 13 + j, 1.0 + H(92 + j)); take(...F(a, 0.5), 0.9); }
      else if (h < 0.75) { prop(H(93 + j) < 0.5 ? "barrel" : "crate", ...F(a, 0.55), H(94 + j) * 6); prop(H(95 + j) < 0.5 ? "bucket" : "basket", ...F(a + 0.65, 0.5), H(96 + j) * 6, 0.9); }
      else if (h < 0.85) { sack(F(a, 0.4), e, n, hAt(...F(a, 0.4)), hi + j); sack(F(a + 0.45, 0.45), e, n, hAt(...F(a + 0.45, 0.45)), hi + j + 3); take(...F(a, 0.4), 0.6); }
      else if (h < 0.95 && PV > 0.9) {   // a cellar hatch: two boarded flaps sloping from the wall, a stone frame
        const Q = F(a, 0.5), z = hAt(...Q), sl = Math.atan2(0.3, 0.8), c = oakC(hi + j * 5);
        for (const sd of [-1, 1]) M.oak.obox([Q[0] + e[0] * sd * 0.33, Q[1] + e[1] * sd * 0.33, z + 0.2], [e[0] * 0.32, e[1] * 0.32, 0], [n[0] * 0.4 * Math.cos(sl), n[1] * 0.4 * Math.cos(sl), -0.4 * Math.sin(sl)], [n[0] * 0.03 * Math.sin(sl), n[1] * 0.03 * Math.sin(sl), 0.03 * Math.cos(sl)], 1.2, c);
        M.oak.box(Q[0], Q[1], z + 0.24, 0.66, 0.02, 0.02, e, n, 0.5, [0.16, 0.15, 0.15, 1]);
        M.stone.box(Q[0], Q[1], z + 0.04, 0.74, 0.48, 0.05, e, n, 1.2, stoneC(hi + j)); take(...Q, 0.6); }
    });
    // out in the lane
    const mid = (t) => Math.min(D - 1.2, t);
    for (let gi = 0; gi < (ch === "alley" ? 0 : D > 6.5 ? 2 : D > 4.2 ? 1 : 0); gi++) {
      const G = (k) => H(k + gi * 37), g = busy ? (G(100) < 0.5 ? 0.2 + G(100) * 0.24 : 0.56 + (G(100) - 0.5) * 0.2) : G(100), a = (G(101) - 0.5) * hw * 1.6, t = mid(2.6 + G(102) * (D - 3.6));
      const P = F(a, t), rot = [e[0] * Math.cos(G(103) * 6) - n[0] * Math.sin(G(103) * 6), e[1] * Math.cos(G(103) * 6) - n[1] * Math.sin(G(103) * 6)];
      if (g < 0.2) loadedCart(P, rot, hi * 3 + gi);
      else if (g < 0.32 && clear(P[0], P[1], 1.4)) { trestle(P, e, n, hi * 11); take(P[0], P[1], 1.4); }
      else if (g < 0.44 && clear(P[0], P[1], 0.9)) {   // a low plank trough on the ground, its rim pale with wear, water well down in it
        const z = hAt(...P), q = [-rot[1], rot[0]], c = oakC(hi + 3), rim = c.map((v, i) => (i < 3 ? Math.min(1, v * 1.35) : v));
        M.oak.box(P[0], P[1], z + 0.06, 0.8, 0.3, 0.03, rot, q, 1.2, c);
        for (const sd of [-1, 1]) { M.oak.box(P[0] + q[0] * sd * 0.3, P[1] + q[1] * sd * 0.3, z + 0.2, 0.84, 0.035, 0.18, rot, q, 1.2, rim); M.oak.box(P[0] + rot[0] * sd * 0.8, P[1] + rot[1] * sd * 0.8, z + 0.2, 0.035, 0.27, 0.18, rot, q, 1.2, rim); }
        M.stone.box(P[0], P[1], z + 0.24, 0.77, 0.27, 0.01, rot, q, 0.3, [0.5, 0.55, 0.58, 0.15]); take(P[0], P[1], 0.9); }   // still grey water
      else if (g < 0.56 && clear(P[0], P[1], 1.0)) { heap(P, 0.7 + H(104) * 0.5, hi * 17); take(P[0], P[1], 1.0); }
      else if (g < 0.66) { for (let i = 0; i < 3; i++) prop(["barrel", "barrel", "bucket"][i], P[0] + Math.cos(i * 2.1) * 0.6, P[1] + Math.sin(i * 2.1) * 0.6, H(105 + i) * 6, 0.95); }
      else if (g < 0.74 && clear(P[0], P[1], 1.2)) { plankStack(P, rot, hi * 5 + gi); take(P[0], P[1], 1.6); }
    }
    // (no loose stones: flat boxes read as dark tiles lying on the mud at street level)
    if (H(111) < 0.5) { const P = F((H(112) - 0.5) * hw, 1.5 + H(113) * Math.max(0.5, D - 2)); if (free(P[0], P[1], 0.6)) heap(P, 0.35 + H(114) * 0.25, hi * 23, M.thatch, [0.55, 0.45, 0.3, 1]); }
  });
  routeEnd();
  // the roads near the first view: stones worked up out of the mud, straw on the
  // verges, the odd barrel or crate set down at the roadside
  {
    const fx = fronts.length ? fronts.reduce((a, f) => a + f.c[0], 0) / fronts.length : 0, fy = fronts.length ? fronts.reduce((a, f) => a + f.c[1], 0) / fronts.length : 0;
    for (let k = 0; k < 2600; k++) {
      const x = fx + (hash(k * 1.31) - 0.5) * 150, y = fy + (hash(k * 2.77) - 0.5) * 150;
      if (!onRoad(x, y, 1.8) || onHouse(x, y, 0.5)) continue;
      const verge = !onRoad(x, y, 0), h = hash(k * 4.1);
      const z = hAt(x, y), t2 = hash(k * 5.3) * 6.28, ex = [Math.cos(t2), Math.sin(t2)];
      if (h < 0.7) continue;   // (no flat stones: they read as tiles at street level)
      else if (verge && h < 0.9 && clear(x, y, 0.8)) heap([x, y], 0.3 + hash(k * 7.7) * 0.3, k, M.thatch, h < 0.85 ? [0.92, 0.8, 0.55, 0.6] : [0.55, 0.45, 0.3, 1]);
      else if (verge && h < 0.93) prop(hash(k * 8.8) < 0.5 ? "barrel" : "crate", x, y, hash(k) * 6);
    }
  }
  // the open ground round the church and along the lane: things big enough to read from the air
  // (logs, plank stacks, stone piles, woodpiles, straw and dung heaps, a loaded cart),
  // thick near the lane and the churchyard gate, thinning away; never on a house or in a lane
  if (landmark) {
    const cx = landmark.c[0], cy = landmark.c[1];
    for (let k = 0; k < 900; k++) {
      Mesh.cu = 20000 + k;   // each piece of clutter its own unit, for the editor
      const a = hash(k * 3.17 + 0.5) * 6.283, rr = 8 + Math.pow(hash(k * 1.93 + 0.2), 0.8) * 62, x = cx + Math.cos(a) * rr, y = cy + Math.sin(a) * rr;
      if (onHouse(x, y, 1.2) || onRoad(x, y, 0.3)) continue;
      const nearLane = onRoad(x, y, 6), h = hash(k * 4.7 + 1.1);
      if (!nearLane && h > 0.55) continue;
      const z = hAt(x, y), t2 = hash(k * 5.9) * 6.28, ex = [Math.cos(t2), Math.sin(t2)], ey = [-ex[1], ex[0]];
      if (h < 0.22) continue;   // (no flat stones: they read as tiles at street level)
      else if (h < 0.42 && clear(x, y, 1.2)) { logPile([x, y], ex, ey, k); take(x, y, 1.4); }   // logs: round, barked, sawn ends pale
      else if (h < 0.47 && clear(x, y, 1.0)) { woodpile([x, y], ex, ey, k, 1.4 + hash(k) * 1.2); take(x, y, 1.0); }
      else if (h < 0.53 && clear(x, y, 1.0)) { heap([x, y], 0.5 + hash(k * 7.7) * 0.5, k, M.thatch, hash(k * 2.2) < 0.6 ? [0.92, 0.8, 0.55, 0.6] : [0.45, 0.37, 0.26, 1]); take(x, y, 1.0); }
      else if (h < 0.56 && clear(x, y, 0.9)) { for (let q = 0; q < 6; q++) { const sz = 0.18 + hash(k + q * 3) * 0.16, P = [x + (hash(k * 2 + q) - 0.5) * 1.0, y + (hash(k * 3 + q) - 0.5) * 1.0];
          M.stone.box(P[0], P[1], z + sz * 0.6 + (q > 3 ? 0.25 : 0) - 0.04, sz * 1.3, sz, sz * 0.7, ex, ey, 1.0, stoneC(k + q)); } blob(x, y, 1.0, 1.0, 0, 0.8); take(x, y, 0.9); }          // a stone pile
      else if (h < 0.58 && nearLane && clear(x, y, 2.4)) { loadedCart([x, y], ex, k); take(x, y, 2.4); }
    }
    Mesh.cu = -1;
  }

  // ---- the streets' own furniture (streets.js) and the open lots (lots.js): close walls down the
  // back lanes, rails and field gates along the tracks, stalls at a market's approach, steps on a
  // steep footpath; the pastures fenced (post and rail or wattle hurdles) with gates where a lane
  // meets them, a trough, a hay rack, a lean-to field shelter on the big ones, the big ones split
  // into paddocks. Fences, walls and closed sides block the walker (occBoxes, `fence`: not traced
  // by the light bake, `low`: the eye may come down beside them); gates stand open.
  const muds = [], hedges = [], fieldGates = [];
  const inRing = (ring, x, y) => { let c = false; for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) { const [xi, yi] = ring[i], [xj, yj] = ring[j]; if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c; } return c; };
  const lotBox = lots.map((l) => { let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const [x, y] of l.p) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); } return [x0, y0, x1, y1]; });
  const lotAt = (x, y, pad = 0) => { for (let i = 0; i < lots.length; i++) { const b = lotBox[i]; if (x > b[0] - pad && x < b[2] + pad && y > b[1] - pad && y < b[3] + pad && inRing(lots[i].p, x, y)) return lots[i]; } return null; };
  const solid = (A, B, h, th, z0 = null) => {
    const dx = B[0] - A[0], dy = B[1] - A[1], L = Math.hypot(dx, dy); if (L < 0.2) return;
    const z = z0 ?? hAt((A[0] + B[0]) / 2, (A[1] + B[1]) / 2);
    occBoxes.push({ c: [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], u: [dx / L, dy / L], a: L / 2 + 0.05, b: th, eave: z + h, ridge: z + h, alb: 0.2, low: true, fence: true });
  };
  const lerp2 = (A, B, t) => [A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t];
  /// one straight run of fence A->B (nothing checked: the caller found it clear)
  function fenceRun(A, B, style, k) {
    const dx = B[0] - A[0], dy = B[1] - A[1], L = Math.hypot(dx, dy); if (L < 1.0) return;   // (no stub of a post and a rail)
    const ex = [dx / L, dy / L], ey = [-ex[1], ex[0]];
    if (style === "wattle") {
      // hurdles: a stake every 0.6 m, hazel rods woven between them (each rod in front of one stake
      // and behind the next), grey-brown, a little uneven
      const n = Math.max(1, Math.round(L / 1.8));
      for (let i = 0; i < n; i++) {
        const P = lerp2(A, B, (i + 0.5) / n), z = hAt(...P), hl = L / n / 2 - 0.02, hh = 0.85 + (hash(k + i) - 0.5) * 0.1;
        for (let r = 0; r < 6; r++) {
          const zr = z + 0.18 + r * (hh - 0.2) / 5, o = (r % 2 ? 1 : -1) * 0.025, g = 0.85 + 0.25 * hash(k + i * 7 + r);
          M.oak.box(P[0] + ey[0] * o, P[1] + ey[1] * o, zr, hl, 0.018, 0.028, ex, ey, 0.8, [0.95 * g, 0.85 * g, 0.7 * g, 0.9]);
        }
      }
      for (let s = 0; s <= L + 0.01; s += 0.6) { const P = lerp2(A, B, Math.min(1, s / L)), z = hAt(...P); M.oak.box(P[0], P[1], z + 0.5, 0.022, 0.022, 0.52, ex, ey, 1.2, oakC(k + s)); }
      solid(A, B, 1.0, 0.1);
    } else {
      // post and rail: split oak posts every two metres or so, two rails (three on a paddock)
      const n = Math.max(1, Math.round(L / 2.1)), rails = style === "rail3" ? [0.38, 0.75, 1.1] : [0.5, 1.0];
      for (let i = 0; i <= n; i++) {
        const P = lerp2(A, B, i / n), z = hAt(...P), h = 1.25 + (hash(k + i * 1.7) - 0.5) * 0.08;
        M.oak.box(P[0] + ey[0] * (hash(k + i) - 0.5) * 0.04, P[1] + ey[1] * (hash(k + i) - 0.5) * 0.04, z + h / 2 - 0.05, 0.065, 0.06, h / 2, ex, ey, 1.2, oakC(k + i));
      }
      for (let i = 0; i < n; i++) {
        const P = lerp2(A, B, (i + 0.5) / n), z = hAt(...P);
        for (const rz of rails) M.oak.box(P[0] + ey[0] * 0.07, P[1] + ey[1] * 0.07, z + rz + (hash(k + i * 3 + rz) - 0.5) * 0.06, L / n / 2 + 0.12, 0.03, 0.045, ex, ey, 1.2, oakC(k + i * 5 + rz));
      }
      solid(A, B, 1.2, 0.09);
    }
  }
  /// a field gate standing open: two stout posts either side of the gap, a five-barred leaf hung
  /// on the first, swung back into the field (into: a unit vector)
  function fieldGate(A, B, into, k) {
    const dx = B[0] - A[0], dy = B[1] - A[1], L = Math.hypot(dx, dy); if (L < 0.8) return;
    const ex = [dx / L, dy / L], ey = [-ex[1], ex[0]], c = oakC(k + 7);
    fieldGates.push({ c: [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], w: L, into: into.slice() });
    for (const P of [A, B]) { const z = hAt(...P); M.oak.box(P[0], P[1], z + 0.7, 0.1, 0.1, 0.75, ex, ey, 1.2, c); blob(P[0], P[1], 0.35); }
    const len = Math.min(3.2, L - 0.15), sw = 1.65 + (hash(k) - 0.5) * 0.4;   // swung back about 95 degrees
    const gx = [ex[0] * Math.cos(sw) + into[0] * Math.sin(sw), ex[1] * Math.cos(sw) + into[1] * Math.sin(sw)], gy = [-gx[1], gx[0]];
    const H0 = [A[0] + ex[0] * 0.15, A[1] + ex[1] * 0.15], z = hAt(...H0);
    for (let b = 0; b < 5; b++) { const C = [H0[0] + gx[0] * len / 2, H0[1] + gx[1] * len / 2]; M.oak.box(C[0], C[1], z + 0.3 + b * 0.22, len / 2, 0.025, 0.035, gx, gy, 1.2, c); }
    for (const t of [0.04, 0.5, 0.97]) { const C = [H0[0] + gx[0] * len * t, H0[1] + gx[1] * len * t]; M.oak.box(C[0], C[1], z + 0.71, 0.04, 0.035, 0.48, gx, gy, 1.2, c); }
    { const th = Math.atan2(0.88, len), C = [H0[0] + gx[0] * len / 2, H0[1] + gx[1] * len / 2]; M.oak.obox([C[0], C[1], z + 0.74], [gx[0] * Math.cos(th) * len / 2, gx[1] * Math.cos(th) * len / 2, Math.sin(th) * len / 2], [gy[0] * 0.025, gy[1] * 0.025, 0], [-gx[0] * Math.sin(th) * 0.035, -gx[1] * Math.sin(th) * 0.035, Math.cos(th) * 0.035], 1.2, c); }
    blob(H0[0] + gx[0] * len / 2, H0[1] + gx[1] * len / 2, len / 2, 0.3, Math.atan2(gx[1], gx[0]), 0.4);
    solid(H0, [H0[0] + gx[0] * len, H0[1] + gx[1] * len], 1.2, 0.06);
  }
  /// fence along a polyline, broken where it must be: a lane crossing it (a gate, if gates), a house,
  /// a tree's foot, something already set down. kind(x, y) says why a point is not clear.
  function fenceAlong(pts, style, k, { gates = true, into = null, ok = () => true } = {}) {
    const S = []; for (let i = 1; i < pts.length; i++) { const [ax, ay] = pts[i - 1], [bx, by] = pts[i], L = Math.hypot(bx - ax, by - ay), m = Math.max(1, Math.ceil(L / 0.25)); for (let j = i === 1 ? 0 : 1; j <= m; j++) S.push([ax + (bx - ax) * j / m, ay + (by - ay) * j / m]); }
    const why = S.map(([x, y]) => (onRoad(x, y, 0.5) || (lanes && lanes.edge(x, y) < 0.35) ? 1 : !ok(x, y) || !clear(x, y, 0.22) || paved(x, y) ? 2 : 0));
    let gatesMade = 0;
    for (let a = 0; a < S.length;) {
      let b = a; while (b + 1 < S.length && why[b + 1] === why[a]) b++;
      if (why[a] === 0 && b > a) {
        // a straight run: cut at the polyline's corners (bends over 12 degrees) and every 6 m
        let s0 = a;
        for (let i = a + 1; i <= b; i++) {
          const turn = i < b ? Math.abs(Math.atan2(S[i + 1][1] - S[i][1], S[i + 1][0] - S[i][0]) - Math.atan2(S[i][1] - S[i - 1][1], S[i][0] - S[i - 1][0])) : 0;
          if (i === b || (turn > 0.2 && turn < 6.08) || i - s0 >= 24) { fenceRun(S[s0], S[i], style, k + s0); s0 = i; }
        }
      } else if (why[a] === 1 && gates && into && b - a >= 4 && b - a < 60 && a > 0 && b < S.length - 1) {
        const A = S[Math.max(0, a - 1)], B = S[Math.min(S.length - 1, b + 1)];
        fieldGate(A, B, into(A, B), k + a); gatesMade++;
        muds.push([(A[0] + B[0]) / 2, (A[1] + B[1]) / 2, 2.4 + hash(k + a) * 1.2]);
      }
      a = b + 1;
    }
    return gatesMade;
  }
  const inward = (ring) => (A, B) => { const dx = B[0] - A[0], dy = B[1] - A[1], L = Math.hypot(dx, dy) || 1, n = [-dy / L, dx / L], m = [(A[0] + B[0]) / 2 + n[0], (A[1] + B[1]) / 2 + n[1]]; return inRing(ring, m[0], m[1]) ? n : [-n[0], -n[1]]; };
  /// a stone trough with water in it, mud trodden round it
  function trough(P, ex, k) {
    if (!clear(P[0], P[1], 1.0)) return false;
    const ey = [-ex[1], ex[0]], z = hAt(...P), c = stoneC(k);
    M.stone.box(P[0], P[1], z + 0.3, 0.95, 0.38, 0.32, ex, ey, 1.6, [c[0] * 0.95, c[1] * 0.93, c[2] * 0.9, 0.75]);
    M.glass.box(P[0], P[1], z + 0.56, 0.82, 0.26, 0.02, ex, ey, 1, [1, 1, 1, 1]);
    take(P[0], P[1], 1.1); blob(P[0], P[1], 1.3, 0.8, Math.atan2(ex[1], ex[0]), 0.8); muds.push([P[0], P[1], 2.6]);
    occBoxes.push({ c: P, u: ex, a: 0.95, b: 0.38, eave: z + 0.6, ridge: z + 0.6, alb: 0.3, low: true, fence: true });
    return true;
  }
  /// a hay rack on four legs: slatted sides leaning out in a V, hay heaped in it and fallen round
  function hayRack(P, ex, k) {
    if (!clear(P[0], P[1], 1.2)) return false;
    const ey = [-ex[1], ex[0]], z = hAt(...P), c = oakC(k + 11);
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) { const Q = [P[0] + ex[0] * sx * 0.9 + ey[0] * sy * 0.3, P[1] + ex[1] * sx * 0.9 + ey[1] * sy * 0.3]; M.oak.box(Q[0], Q[1], z + 0.55, 0.05, 0.05, 0.55, ex, ey, 1.2, c); }
    for (const sy of [-1, 1]) for (let i = 0; i < 9; i++) {
      const a = -0.85 + i * 0.21, C = [P[0] + ex[0] * a + ey[0] * sy * 0.42, P[1] + ex[1] * a + ey[1] * sy * 0.42];
      M.oak.obox([C[0], C[1], z + 1.2], [ex[0] * 0.02, ex[1] * 0.02, 0], [ey[0] * sy * 0.02, ey[1] * sy * 0.02, -0.004], [ey[0] * sy * 0.14, ey[1] * sy * 0.14, 0.38], 1.2, c);
    }
    for (const sy of [-1, 1]) M.oak.box(P[0] + ey[0] * sy * 0.56, P[1] + ey[1] * sy * 0.56, z + 1.55, 0.95, 0.03, 0.03, ex, ey, 1.2, c);
    heap([P[0], P[1]], 0.6, k, M.thatch, [0.85, 0.74, 0.45, 0.7]);
    for (let i = 0; i < 3; i++) M.thatch.box(P[0] + ex[0] * (i - 1) * 0.55, P[1] + ex[1] * (i - 1) * 0.55, z + 1.15, 0.3, 0.32, 0.22, ex, ey, 0.8, [0.88, 0.76, 0.48, 0.7]);
    take(P[0], P[1], 1.3); blob(P[0], P[1], 1.3, 0.9, Math.atan2(ex[1], ex[0]), 0.8); muds.push([P[0], P[1], 2.2]);
    occBoxes.push({ c: P, u: ex, a: 0.95, b: 0.45, eave: z + 1.6, ridge: z + 1.6, alb: 0.3, low: true, fence: true });
    return true;
  }
  /// an open-fronted field shelter against the fence: a boarded back and ends, three posts at the
  /// front, a lean-to roof of boards falling to the back, straw on the floor
  function shelter(A, B, into, k) {
    const dx = B[0] - A[0], dy = B[1] - A[1], L = Math.hypot(dx, dy), ex = [dx / L, dy / L], n = into;
    const W = Math.min(7, L - 1), D = 3.2, mid = lerp2(A, B, 0.5), F = (a, t) => [mid[0] + ex[0] * a + n[0] * (t + 0.5), mid[1] + ex[1] * a + n[1] * (t + 0.5)];
    for (let a = -W / 2; a <= W / 2; a += 0.5) for (let t = 0; t <= D; t += 0.5) if (!clear(...F(a, t), 0.2)) return false;
    const z = Math.min(hAt(...F(-W / 2, 0)), hAt(...F(W / 2, 0)), hAt(...F(0, D))), c = oakC(k + 21), hb = 2.0, hf = 2.55;
    // back and ends, boarded (oak), a gap under the boards' foot
    const back = F(0, 0); M.oak.box(back[0], back[1], z + 0.1 + hb / 2, W / 2, 0.05, hb / 2, ex, n, 1.0, c);
    for (const sd of [-1, 1]) { const E = F(sd * W / 2, D / 2); M.oak.box(E[0], E[1], z + 0.1 + hb / 2, 0.05, D / 2, hb / 2, ex, n, 1.0, c); }
    for (const a of [-W / 2, 0, W / 2]) { const P = F(a, D); M.oak.box(P[0], P[1], z + hf / 2, 0.09, 0.09, hf / 2, ex, n, 1.2, oakC(k + a)); }
    { const P = F(0, D); M.oak.box(P[0], P[1], z + hf - 0.06, W / 2 + 0.15, 0.08, 0.08, ex, n, 1.2, c); }
    // the roof: a slope of boards from the front plate down over the back, eaves past both
    const th = Math.atan2(hf - hb, D), C = F(0, D / 2), rl = (D + 0.8) / 2 / Math.cos(th);
    for (let b = 0; b < Math.round(W / 0.3); b++) { const a = -W / 2 - 0.3 + (b + 0.5) * (W + 0.6) / Math.round(W / 0.3), Q = [C[0] + ex[0] * a, C[1] + ex[1] * a]; M.oak.obox([Q[0], Q[1], z + (hf + hb) / 2 + 0.1 + (b % 2) * 0.02], [ex[0] * 0.16, ex[1] * 0.16, 0], [n[0] * Math.cos(th) * rl, n[1] * Math.cos(th) * rl, Math.sin(th) * rl], [-n[0] * Math.sin(th) * 0.025, -n[1] * Math.sin(th) * 0.025, Math.cos(th) * 0.025], 1.2, oakC(k + b * 3).map((v, i) => (i < 3 ? v * 0.8 : v))); }   // the roof: boards side by side
    heap(F(-W / 4, D / 2), 0.7, k + 3, M.thatch, [0.88, 0.77, 0.5, 0.7]);
    for (let a = -W / 2; a <= W / 2; a += 0.5) for (let t = 0; t <= D; t += 0.5) take(...F(a, t), 0.3);
    blob(...F(0, D / 2), W / 2 + 0.5, D / 2 + 0.4, Math.atan2(ex[1], ex[0]), 0.75); muds.push([...F(0, D + 0.6), 3.0]);
    solid(F(-W / 2, 0), F(W / 2, 0), hb, 0.1, z); solid(F(-W / 2, 0), F(-W / 2, D), hb, 0.1, z); solid(F(W / 2, 0), F(W / 2, D), hb, 0.1, z);
    return true;
  }
  lots.forEach((L, li) => {
    const ring = L.p, k = 50000 + li * 97, area = L.a || 0;
    let cx = 0, cy = 0; for (const [x, y] of ring) { cx += x; cy += y; } cx /= ring.length; cy /= ring.length;
    route(cx, cy); Mesh.cu = -1;
    const into = inward(ring), closed = [...ring, ring[0]];
    if (L.k === "pasture") {
      const style = hash(k) < 0.55 ? "rail" : hash(k) < 0.8 ? "wattle" : "rail3";
      // the fence a little inside the lot's edge, off the street
      const inset = closed.map(([x, y], i) => { const a = closed[(i + closed.length - 2) % (closed.length - 1)], b = closed[(i + 1) % (closed.length - 1)]; const n1 = into(a, [x, y]), n2 = into([x, y], b); return [x + (n1[0] + n2[0]) * 0.25, y + (n1[1] + n2[1]) * 0.25]; });
      let g = fenceAlong(inset, style, k, { into });
      // no lane comes in: a gate on the side nearest one
      let gp = null;
      if (!g) {
        let best = null;
        for (let i = 1; i < inset.length; i++) for (let t = 0.2; t <= 0.8; t += 0.2) { const P = lerp2(inset[i - 1], inset[i], t), e = lanes ? lanes.edge(...P) : 9; if (e > 0.6 && (!best || e < best.e)) best = { e, P, i }; }
        if (best && best.e < 14 && Math.hypot(inset[best.i][0] - inset[best.i - 1][0], inset[best.i][1] - inset[best.i - 1][1]) > 4) {
          const A = inset[best.i - 1], B = inset[best.i], dl = Math.hypot(B[0] - A[0], B[1] - A[1]), ex = [(B[0] - A[0]) / dl, (B[1] - A[1]) / dl];
          const g0 = [best.P[0] - ex[0] * 1.6, best.P[1] - ex[1] * 1.6], g1 = [best.P[0] + ex[0] * 1.6, best.P[1] + ex[1] * 1.6];
          // (the fence was built across here: take that run's collision away by leaving the gate box open)
          for (let q = occBoxes.length - 1; q >= 0; q--) { const b = occBoxes[q]; if (b.fence && Math.hypot(b.c[0] - best.P[0], b.c[1] - best.P[1]) < b.a + 0.2 && Math.abs((best.P[0] - b.c[0]) * -b.u[1] + (best.P[1] - b.c[1]) * b.u[0]) < 0.3) occBoxes.splice(q, 1); }
          fieldGate(g0, g1, into(A, B), k + 5); gp = best.P; muds.push([best.P[0], best.P[1], 3]);
        }
      }
      const gate = muds.length ? muds[muds.length - 1] : null;
      const at = gp || (gate ? [gate[0], gate[1]] : [cx, cy]);
      // trough and hay rack inside, near the gate where the beasts are fed
      const toC = [cx - at[0], cy - at[1]], tl = Math.hypot(...toC) || 1, tu = [toC[0] / tl, toC[1] / tl];
      let fed = null;
      for (let t = 4; t < Math.min(14, tl); t += 1.5) { const P = [at[0] + tu[0] * t + tu[1] * 2, at[1] + tu[1] * t - tu[0] * 2]; if (inRing(ring, ...P) && trough(P, [tu[1], -tu[0]], k + 1)) { fed = P; break; } }
      // the beasts' path from the gate to the trough, trodden bare
      if (fed) for (let t = 0, D = Math.hypot(fed[0] - at[0], fed[1] - at[1]); t < D; t += 1.1) { const w = (hash(k + t) - 0.5) * 0.8; muds.push([at[0] + (fed[0] - at[0]) * t / D - tu[1] * w, at[1] + (fed[1] - at[1]) * t / D + tu[0] * w, 0.9 + hash(k * 3 + t) * 0.4]); }
      if (area > 450) for (let t = 6; t < Math.min(22, tl * 1.6); t += 1.5) { const P = [at[0] + tu[0] * t - tu[1] * 3, at[1] + tu[1] * t + tu[0] * 3]; if (inRing(ring, ...P) && hayRack(P, tu, k + 2)) break; }
      // a field shelter on a big one, on its longest side away from the gate
      if (area > 1100) {
        const sides = []; for (let i = 1; i < inset.length; i++) { const A = inset[i - 1], B = inset[i], l = Math.hypot(B[0] - A[0], B[1] - A[1]); if (l > 8) sides.push({ A, B, sc: l + Math.hypot((A[0] + B[0]) / 2 - at[0], (A[1] + B[1]) / 2 - at[1]) * 0.6 }); }
        sides.sort((p, q) => q.sc - p.sc);
        for (const sd of sides.slice(0, 3)) if (shelter(sd.A, sd.B, into(sd.A, sd.B), k + 3)) break;
      }
      // big ones split into paddocks across their length, a gate in each cross fence
      if (area > 1500) {
        let sxx = 0, syy = 0, sxy = 0; for (const [x, y] of ring) { sxx += (x - cx) ** 2; syy += (y - cy) ** 2; sxy += (x - cx) * (y - cy); }
        const th = 0.5 * Math.atan2(2 * sxy, sxx - syy), ax = [Math.cos(th), Math.sin(th)], nv = [-ax[1], ax[0]];
        let s0 = 1e9, s1 = -1e9; for (const [x, y] of ring) { const s = (x - cx) * ax[0] + (y - cy) * ax[1]; s0 = Math.min(s0, s); s1 = Math.max(s1, s); }
        for (const f of area > 3200 ? [0.36, 0.68] : [0.52]) {
          const s = s0 + (s1 - s0) * f, P0 = [cx + ax[0] * s, cy + ax[1] * s], hits = [];
          for (let i = 1; i < closed.length; i++) {
            const A = closed[i - 1], B = closed[i], da = (A[0] - P0[0]) * ax[0] + (A[1] - P0[1]) * ax[1], db = (B[0] - P0[0]) * ax[0] + (B[1] - P0[1]) * ax[1];
            if ((da < 0) !== (db < 0)) { const t = da / (da - db), X = lerp2(A, B, t); hits.push((X[0] - P0[0]) * nv[0] + (X[1] - P0[1]) * nv[1]); }
          }
          hits.sort((p, q) => p - q);
          for (let h = 0; h + 1 < hits.length; h += 2) {
            const a0 = hits[h] + 0.6, a1 = hits[h + 1] - 0.6; if (a1 - a0 < 6) continue;
            const m = a0 + (a1 - a0) * (0.3 + 0.4 * hash(k + f)), Q = (a) => [P0[0] + nv[0] * a, P0[1] + nv[1] * a];
            fenceAlong([Q(a0), Q(m - 1.7)], style, k + 300, { gates: false }); fenceAlong([Q(m + 1.7), Q(a1)], style, k + 400, { gates: false });
            fieldGate(Q(m - 1.6), Q(m + 1.6), ax, k + 500); muds.push([...Q(m), 2.6]);
          }
        }
      }
    } else if (L.k === "yard") {
      // a stable yard: open, cobbled (ground.js), a trough and a mounting block, a cart, a dung heap
      const P = [cx, cy];
      trough([cx + 2, cy + 1], [1, 0], k + 1);
      if (clear(cx - 2, cy - 1.5, 0.6)) { const z = hAt(cx - 2, cy - 1.5); M.stone.box(cx - 2, cy - 1.5, z + 0.25, 0.45, 0.4, 0.25, [1, 0, 0], [0, 1, 0], 1.0, stoneC(k)); M.stone.box(cx - 2.35, cy - 1.5, z + 0.5, 0.12, 0.4, 0.5, [1, 0, 0], [0, 1, 0], 1.0, stoneC(k + 1)); take(cx - 2, cy - 1.5, 0.7); }
      loadedCart([cx - 1, cy + 3.5], [0.8, 0.6], k + 2);
      if (clear(cx + 4, cy - 3, 1.2)) { heap([cx + 4, cy - 3], 0.9, k + 4, M.thatch, [0.45, 0.37, 0.26, 1]); take(cx + 4, cy - 3, 1.2); }
      void P;
    } else if (L.k === "green" && area > 600) {
      // a tilting ground: the quintain, a post with its swinging arm, a bench at the side
      if (clear(cx, cy, 1.5)) { const z = hAt(cx, cy), c = oakC(k); M.oak.box(cx, cy, z + 1.1, 0.09, 0.09, 1.1, [1, 0, 0], [0, 1, 0], 1.2, c); M.oak.box(cx + 0.5, cy, z + 2.1, 0.9, 0.05, 0.05, [1, 0, 0], [0, 1, 0], 1.2, c); M.oak.box(cx - 0.35, cy, z + 2.0, 0.04, 0.22, 0.28, [1, 0, 0], [0, 1, 0], 1.2, oakC(k + 3)); take(cx, cy, 1.5); }
    }
    routeEnd();
  });
  // the streets by kind
  if (lanes) lanes.lanes.forEach((ln, li) => {
    if (!ln.ch || ln.extra) return;
    const k = 70000 + li * 53, mid = ln.p[Math.floor(ln.p.length / 2)];
    route(...mid); Mesh.cu = -1;
    const side = (sd, off) => ln.p.map(([x, y], i) => { const a = ln.p[Math.max(0, i - 1)], b = ln.p[Math.min(ln.p.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], g = Math.hypot(dx, dy) || 1; const o = ln.hw[i] + off; return [x - dy / g * o * sd, y + dx / g * o * sd]; });
    if (ln.ch === "alley" && !lotAt(...mid)) {
      // close walls: rubble stone, a cope of flat stones, wherever no house wall already stands
      for (const sd of [-1, 1]) {
        const P = side(sd, 0.55); let run = null;
        const ok = (q) => !onHouse(q[0], q[1], 0.9) && clear(q[0], q[1], 0.2) && !paved(q[0], q[1]) && !lotAt(q[0], q[1], 0.5) && (!lanes || lanes.edge(q[0], q[1]) > 0.25);
        const wallRun = (a, b) => {
          if (b - a < 3) return;
          for (let s = a; s < b; s += 10) {
            const A = P[s], B = P[Math.min(b, s + 10)], dx = B[0] - A[0], dy = B[1] - A[1], L = Math.hypot(dx, dy); if (L < 0.8) continue;
            const ex = [dx / L, dy / L], ey = [-ex[1], ex[0]], C = lerp2(A, B, 0.5), z = Math.min(hAt(...A), hAt(...B)) - 0.1, h = 1.55 + hash(k + s) * 0.5, c = stoneC(k + s);
            M.stone.box(C[0], C[1], z + h / 2, L / 2 + 0.12, 0.22, h / 2, ex, ey, 1.3, [c[0] * 0.92, c[1] * 0.9, c[2] * 0.86, 0.85]);
            M.stone.box(C[0], C[1], z + h + 0.05, L / 2 + 0.14, 0.27, 0.06, ex, ey, 0.9, [c[0], c[1], c[2] * 0.95, 0.6]);
            solid(A, B, h, 0.24, z);
          }
        };
        for (let i = 0; i < P.length; i++) { const good = ok(P[i]); if (good && run === null) run = i; if ((!good || i === P.length - 1) && run !== null) { wallRun(run, good ? i : i - 1); run = null; } }
      }
    } else if (ln.ch === "track" && !lotAt(...mid)) {
      // the edge of town: post and rail or a hedge either side, a field gate here and there
      const hedge = hash(k) < 0.5;
      for (const sd of [-1, 1]) {
        const P = side(sd, 1.3);
        if (hedge) { for (let i = 0; i < P.length; i += 2) { const q = P[i]; if (clear(q[0], q[1], 0.5) && !lotAt(q[0], q[1], 1) && (!lanes || lanes.edge(q[0], q[1]) > 0.9)) { hedges.push(q); take(q[0], q[1], 0.6); } } continue; }
        // a gate every 30-60 m: the fence broken there and the gate swung back off the track
        let last = 0; const pieces = [];
        for (let i = 25 + Math.floor(hash(k + sd) * 20); i < P.length - 6; i += 30 + Math.floor(hash(k + i) * 30)) { pieces.push([last, i]); last = i + 3; }
        pieces.push([last, P.length - 1]);
        pieces.forEach(([a, b], pi) => {
          if (b - a >= 2) fenceAlong(P.slice(a, b + 1), "rail", k + a, { gates: false, ok: (x, y) => !lotAt(x, y, 1) });
          if (pi < pieces.length - 1) { const A = P[b], B = P[b + 3]; if (clear(A[0], A[1], 0.3) && clear(B[0], B[1], 0.3) && !lotAt(A[0], A[1], 1)) { const dx = B[0] - A[0], dy = B[1] - A[1], g = Math.hypot(dx, dy) || 1; fieldGate(A, B, [-dy / g * -sd, dx / g * -sd], k + b); } }
        });
      }
    } else if (ln.ch === "market") {
      // the market's approach: stall boards and crates along both sides, a wide apron between
      for (const sd of [-1, 1]) {
        const P = side(sd, 1.1);
        for (let i = 4; i < P.length - 4; i += 6 + Math.floor(hash(k + i + sd) * 4)) {
          const q = P[i], a = P[i - 1], b = P[i + 1], g = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, e = [(b[0] - a[0]) / g, (b[1] - a[1]) / g], n = [-e[1] * sd, e[0] * sd];
          if (!clear(q[0], q[1], 1.6)) continue;
          if (hash(k + i * 3) < 0.6) { trestle(q, e, n, k + i); take(q[0], q[1], 1.5); }
          else { for (let c = 0; c < 4; c++) prop(c < 3 ? "crate" : "basket", q[0] + e[0] * (c - 1.5) * 0.55 + n[0] * (hash(k + c) - 0.5) * 0.3, q[1] + e[1] * (c - 1.5) * 0.55 + n[1] * (hash(k + c) - 0.5) * 0.3, hash(k + c * 7) * 6, 0.9 + 0.2 * hash(k + c)); }
        }
      }
    } else if (ln.ch === "steps") {
      // stone steps where the footpath climbs: each tread level, its riser a dressed stone
      const W = Math.max(0.6, ln.hw0 * 0.95);
      for (let i = 1; i < ln.p.length - 1; i++) {
        const [x, y] = ln.p[i], [px2, py2] = ln.p[i - 1], [nx2, ny2] = ln.p[i + 1], gz = (hAt(nx2, ny2) - hAt(px2, py2)) / (Math.hypot(nx2 - px2, ny2 - py2) || 1);
        if (Math.abs(gz) < 0.07) continue;
        const e = [(nx2 - px2), (ny2 - py2)], g = Math.hypot(...e) || 1, ex = [e[0] / g, e[1] / g], ey = [-ex[1], ex[0]];
        for (let t = 0; t < 1; t += 0.34) {
          const P = [px2 + (x - px2) * t, py2 + (y - py2) * t], zg = hAt(...P), zt = Math.ceil(zg / 0.16) * 0.16;
          M.stone.box(P[0], P[1], (zt + zg - 0.25) / 2, 0.17, W, (zt - zg + 0.25) / 2, ex, ey, 1.0, stoneC(k + i * 3 + t * 10));
        }
      }
    }
    routeEnd();
  });
  // ---- the church on the landmark block: a tall nave of dark rubble under steep slate, lean-to
  // aisles, a lower chancel, stepped buttresses, a gabled porch, and a tower with louvred belfry
  // openings, battlements, corner pinnacles and a tall clay-tiled spire ----
  if (landmark) {
    const fr = landmark, u = fr.u, v = [-u[1], u[0]];
    // the tower stands at the end away from the middle of the corner, so a view from among the
    // houses looks up the nave to it
    const tEnd = (fr.c[0] * u[0] + fr.c[1] * u[1]) > 0 ? 1 : -1;
    const uu = [u[0] * tEnd, u[1] * tEnd];
    const L = (s, t, z) => [fr.c[0] + uu[0] * s + v[0] * t, fr.c[1] + uu[1] * s + v[1] * t, z];
    const A = Math.min(fr.a, 26), B = Math.max(5.5, Math.min(fr.b, 8));
    const gs = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => hAt(...L(i * A, j * B, 0).slice(0, 2)));
    const g0 = Math.min(...gs) - 0.4, gT = Math.max(...gs);
    for (const m of Object.values(M)) m.cb = g0 + 0.4;
    Mesh.cu = 9999;   // the church, one unit for the editor
    const stoneC = [0.62, 0.58, 0.52, 0.85], darkC = [0.5, 0.47, 0.43, 0.9], slateC = [0.31, 0.3, 0.29, 1], tileC = [0.8, 0.52, 0.38, 0.8], paleC = [0.76, 0.72, 0.66, 1];
    const ST = 3.5;
    const wallBox = (s0, s1, t0, t1, z0, z1, col = stoneC) => {
      const C = [L(s0, t0, 0), L(s1, t0, 0), L(s1, t1, 0), L(s0, t1, 0)];
      const cx = (C[0][0] + C[2][0]) / 2, cy = (C[0][1] + C[2][1]) / 2;
      for (let k = 0; k < 4; k++) {
        const P = C[k], Q = C[(k + 1) % 4], out = [(P[0] + Q[0]) / 2 - cx, (P[1] + Q[1]) / 2 - cy, 0];
        qa(M.stone, [P[0], P[1], z0], [Q[0], Q[1], z0], [Q[0], Q[1], z1], [P[0], P[1], z1], out, col, ST);
      }
    };
    const boxAt = (m, s, t, z, hs, ht, hz, col, tile = ST) => { const P = L(s, t, 0); m.box(P[0], P[1], z, hs, ht, hz, uu, v, tile, col); };
    // a pitched roof along the axis from s0 to s1, half span b, eave ze, pitch p (rise/run)
    const pitched = (s0, s1, b, ze, p, mat, col, tile, gableEnds = [true, true]) => {
      const ov = 0.45, th = 0.22, zr = ze + b * p;
      for (const sd of [1, -1]) {
        const run = b + ov, z1 = zr - run * p, n = nrm([v[0] * sd * p, v[1] * sd * p, 1]);
        const a = L(s0 - 0.35, 0, zr), bq = L(s1 + 0.35, 0, zr), c = L(s1 + 0.35, sd * run, z1), d = L(s0 - 0.35, sd * run, z1);
        // in bands down the slope, so the old roof can sag
        const nb2 = 4;
        for (let k = 0; k < nb2; k++) {
          const f0 = k / nb2, f1 = (k + 1) / nb2, sg = (f) => Math.sin(Math.PI * f) * 0.0;
          const mix = (P, Q, f) => [P[0] + (Q[0] - P[0]) * f, P[1] + (Q[1] - P[1]) * f, P[2] + (Q[2] - P[2]) * f];
          const A0 = mix(a, bq, f0), A1 = mix(a, bq, f1), D0 = mix(d, c, f0), D1 = mix(d, c, f1);
          const sag = 0.32 * Math.sin(Math.PI * f0), sag1 = 0.32 * Math.sin(Math.PI * f1);
          // and the slope dips between ridge and eave, most in the middle of the run
          const R0 = [A0[0], A0[1], A0[2] - sag], R1 = [A1[0], A1[1], A1[2] - sag1];
          const M0 = mix(R0, D0, 0.5), M1 = mix(R1, D1, 0.5); M0[2] -= 0.22 * Math.sin(Math.PI * f0) + 0.06; M1[2] -= 0.22 * Math.sin(Math.PI * f1) + 0.06;
          qa(mat, D0, D1, M1, M0, n, col, tile); qa(mat, M0, M1, R1, R0, n, col, tile); void sg;
        }
        qa(mat, [d[0], d[1], d[2] - th], [c[0], c[1], c[2] - th], c, d, [v[0] * sd, v[1] * sd, 0], [col[0] * 0.6, col[1] * 0.6, col[2] * 0.6, col[3]], tile);
        qa(M.oak, [a[0], a[1], a[2] - th], [bq[0], bq[1], bq[2] - th], [c[0], c[1], c[2] - th], [d[0], d[1], d[2] - th], [0, 0, -1], [0.4, 0.36, 0.32, 1], 1.2);
      }
      for (const [k, e] of [[0, -1], [1, 1]]) if (gableEnds[k]) {
        const s = k ? s1 : s0;
        ta(M.stone, L(s, -b, ze), L(s, b, ze), L(s, 0, zr), [uu[0] * e, uu[1] * e, 0], stoneC, ST);
        for (const sd of [1, -1]) { const P = L(s + e * 0.2, 0, zr + 0.1), Q = L(s + e * 0.2, sd * (b + 0.3), ze - 0.2);
          qa(M.stone, P, Q, [Q[0], Q[1], Q[2] + 0.35], [P[0], P[1], P[2] + 0.35], [uu[0] * e, uu[1] * e, 0], paleC, ST); }
      }
      const nr = Math.max(4, Math.round((s1 - s0) / 0.5));
      for (let k = 0; k < nr; k++) { const f = (k + 0.5) / nr; boxAt(mat, s0 + (s1 - s0) * f, 0, zr + 0.05 - 0.32 * Math.sin(Math.PI * f), (s1 - s0) / nr / 2 + 0.01, 0.16, 0.08, [col[0] * 0.95, col[1] * 0.92, col[2] * 0.9, col[3]], 0.5); }
      return zr;
    };
    // a pointed window with real depth: a dressed surround standing proud of the rubble, its jambs
    // and arch turning back into the wall to dark glass well behind the surround's face
    const lancet = (s, t, sd, z0, z1, w, alongU = true) => {
      const o = 0.04, D = 0.26, P = alongU ? (ds, z, d = D) => L(s + ds, t + sd * d, z) : (ds, z, d = D) => L(s + sd * d, t + ds, z);
      const out = alongU ? [v[0] * sd, v[1] * sd, 0] : [uu[0] * sd, uu[1] * sd, 0], side = alongU ? uu : [v[0], v[1]];
      const wo = w + 0.2, zb = z0 - 0.25, apO = z1 + w * 1.7 + 0.3, apI = z1 + w * 1.5;
      qa(M.stone, P(-wo, zb), P(-w, zb), P(-w, z1), P(-wo, z1), out, paleC, ST);
      qa(M.stone, P(w, zb), P(wo, zb), P(wo, z1), P(w, z1), out, paleC, ST);
      qa(M.stone, P(-w, zb), P(w, zb), P(w, z0), P(-w, z0), out, paleC, ST);
      qa(M.stone, P(-wo, z1), P(-w, z1), P(0, apI), P(0, apO), out, paleC, ST);
      qa(M.stone, P(w, z1), P(wo, z1), P(0, apO), P(0, apI), out, paleC, ST);
      // the surround's outer sides, so it stands as a solid frame
      qa(M.stone, P(-wo, zb, o), P(-wo, zb), P(-wo, z1), P(-wo, z1, o), [-side[0] * (alongU ? 1 : 1), -side[1], 0], paleC, ST);
      qa(M.stone, P(wo, zb, o), P(wo, zb), P(wo, z1), P(wo, z1, o), [side[0], side[1], 0], paleC, ST);
      // jambs and sill turning in to the glass, in shadow-catching depth
      const jc = [paleC[0] * 0.8, paleC[1] * 0.78, paleC[2] * 0.76, 1];
      qa(M.stone, P(-w, z0, o), P(-w, z0), P(-w, z1), P(-w, z1, o), [side[0], side[1], 0], jc, ST);
      qa(M.stone, P(w, z0, o), P(w, z0), P(w, z1), P(w, z1, o), [-side[0], -side[1], 0], jc, ST);
      qa(M.stone, P(-w, z0, o), P(w, z0, o), P(w, z0), P(-w, z0), [0, 0, 1], jc, ST);
      qa(M.stone, P(-w, z1, o), P(-w, z1), P(0, apI), P(0, apI, o), [side[0], side[1], -1], jc, ST);
      qa(M.stone, P(w, z1, o), P(w, z1), P(0, apI), P(0, apI, o), [-side[0], -side[1], -1], jc, ST);
      qa(M.glass, P(-w, z0, o), P(w, z0, o), P(w, z1, o), P(-w, z1, o), out, [1, 1, 1, 1], 1);
      ta(M.glass, P(-w, z1, o), P(w, z1, o), P(0, apI, o), out, [1, 1, 1, 1], 1);
      // lead cames: a mullion and a transom
      boxAt(M.oak, ...(alongU ? [s, t + sd * (o + 0.02)] : [s + sd * (o + 0.02), t]), (z0 + apI) / 2, alongU ? 0.025 : 0.02, alongU ? 0.02 : 0.025, (apI - z0) / 2, [0.12, 0.12, 0.12, 1], 1);
    };
    // plan along s (tower end at +A): tower, nave, chancel
    const TW = Math.min(4.2, B * 0.62), sTower = A - TW, sNave1 = sTower - TW, chL = Math.min(9, A * 0.35), sNave0 = -A + chL;
    const nb = B * 0.62, naveE = gT + 11.5, aisleE = gT + 5.2, aisleT = gT + 8.6, nP = Math.tan(56 * Math.PI / 180);
    wallBox(sNave0, sNave1, -nb, nb, g0, naveE, stoneC);
    { const cc = (s0, s1) => { const P = L((s0 + s1) / 2, 0, 0); return [P[0], P[1]]; };
      occBoxes.push({ c: cc(sNave0, sNave1), u: uu, a: (sNave1 - sNave0) / 2, b: nb + 0.4, eave: naveE, ridge: naveE + nb * nP, alb: 0.3 });
      occBoxes.push({ c: cc(sNave0, sNave1), u: uu, a: (sNave1 - sNave0) / 2, b: B + 0.5, eave: aisleE, ridge: aisleE, alb: 0.3 });
      occBoxes.push({ c: cc(-A, sNave0), u: uu, a: (sNave0 + A) / 2, b: nb * 0.85 + 0.4, eave: gT + 8.2, ridge: gT + 8.2 + nb * 0.85 * nP, alb: 0.3 });
      occBoxes.push({ c: cc(sTower - TW, sTower + TW), u: uu, a: TW + 0.5, b: TW + 0.5, eave: gT + 27, ridge: gT + 27, alb: 0.35 }); }
    pitched(sNave0, sNave1, nb, naveE, nP, M.slate, slateC, 6.0, [false, true]);
    // small gabled lucarnes on the nave roof, as old churches have, to break the long slope
    for (const sd of [1, -1]) for (let k = 0; k < 3; k++) {
      const s = sNave0 + (sNave1 - sNave0) * (0.22 + 0.28 * k) + (sd > 0 ? 0.8 : -0.8), tq = nb * 0.5, zb = naveE + (nb - tq) * nP, hw = 0.7, ze = zb + 0.9, zr = ze + hw * 1.2;
      const P = (ds, t, z) => L(s + ds, sd * t, z), out = [v[0] * sd, v[1] * sd, 0];
      qa(M.stone, P(-hw, tq, zb - 0.4), P(hw, tq, zb - 0.4), P(hw, tq, ze), P(-hw, tq, ze), out, darkC, ST);
      ta(M.stone, P(-hw, tq, ze), P(hw, tq, ze), P(0, tq, zr), out, darkC, ST);
      qa(M.glass, P(-hw * 0.5, tq + 0.03, zb), P(hw * 0.5, tq + 0.03, zb), P(hw * 0.5, tq + 0.03, ze - 0.1), P(-hw * 0.5, tq + 0.03, ze - 0.1), out, [1, 1, 1, 1], 1);
      for (const e of [-1, 1]) qa(M.slate, P(0, tq + 0.25, zr + 0.05), P(0, tq - 1.6, zr + 0.05), P(e * (hw + 0.2), tq - 1.6, ze - 0.2), P(e * (hw + 0.2), tq + 0.25, ze - 0.2), nrm([uu[0] * e, uu[1] * e, 1]), slateC, 6.0);
    }
    for (const sd of [1, -1]) {
      wallBox(sNave0 + 0.3, sNave1 - 0.2, sd > 0 ? nb : -B, sd > 0 ? B : -nb, g0, aisleE, darkC);
      const lo = aisleE - 0.2, hi = aisleT, run = B - nb + 0.5;
      const a = L(sNave0 + 0.1, sd * nb, hi), b = L(sNave1, sd * nb, hi), c = L(sNave1, sd * (B + 0.5), lo), d = L(sNave0 + 0.1, sd * (B + 0.5), lo);
      qa(M.slate, d, c, b, a, nrm([v[0] * sd * (hi - lo) / run, v[1] * sd * (hi - lo) / run, 1]), [slateC[0] * 0.92, slateC[1] * 0.92, slateC[2] * 0.95, 1], 6.0);
      qa(M.slate, [d[0], d[1], d[2] - 0.2], [c[0], c[1], c[2] - 0.2], c, d, [v[0] * sd, v[1] * sd, 0], [0.2, 0.2, 0.22, 1], 6.0);
      for (const [e, ee] of [[sNave0 + 0.1, -1], [sNave1, 1]]) ta(M.stone, L(e, sd * nb, lo), L(e, sd * B, lo), L(e, sd * nb, hi), [uu[0] * ee, uu[1] * ee, 0], darkC, ST);
      for (let s = sNave0 + 2.6; s < sNave1 - 1.5; s += 4.2) { lancet(s, sd * B, sd, g0 + 1.9, aisleE - 1.2, 0.45); lancet(s + 0.3, sd * nb, sd, aisleT + 0.4, naveE - 0.9, 0.36); }
      for (let s = sNave0 + 0.5; s < sNave1; s += 4.2) {
        boxAt(M.stone, s, sd * (B + 0.45), (g0 + aisleE) / 2 - 0.4, 0.38, 0.5, (aisleE - g0) / 2 - 0.4, darkC);
        boxAt(M.stone, s, sd * (B + 0.3), aisleE - 0.2, 0.36, 0.34, 0.6, stoneC);
        boxAt(M.stone, s, sd * (nb + 0.3), (aisleT + naveE) / 2, 0.3, 0.3, (naveE - aisleT) / 2, darkC);
      }
    }
    // a dressed plinth and string courses along the walls, catching a line of light and shadow
    for (const sd of [1, -1]) {
      boxAt(M.stone, (sNave0 + sNave1) / 2, sd * (B + 0.06), g0 + 0.75, (sNave1 - sNave0) / 2, 0.14, 0.75, [stoneC[0] * 0.9, stoneC[1] * 0.88, stoneC[2] * 0.86, 1]);
      boxAt(M.stone, (sNave0 + sNave1) / 2, sd * (B + 0.08), g0 + 1.62, (sNave1 - sNave0) / 2, 0.16, 0.07, paleC);
      boxAt(M.stone, (sNave0 + sNave1) / 2, sd * (nb + 0.08), aisleT + 0.15, (sNave1 - sNave0) / 2 - 0.2, 0.14, 0.08, paleC);
      boxAt(M.stone, (sNave0 + sNave1) / 2, sd * (nb + 0.1), naveE - 0.25, (sNave1 - sNave0) / 2 - 0.2, 0.18, 0.12, paleC);   // corbel table under the eaves
    }
    const cb = nb * 0.85, chE = gT + 8.2;
    wallBox(-A, sNave0, -cb, cb, g0, chE, darkC);
    pitched(-A, sNave0 + 0.4, cb, chE, nP, M.slate, [slateC[0] * 1.08, slateC[1] * 1.06, slateC[2] * 1.02, 1], 6.0, [true, false]);
    lancet(-A, 0, -1, gT + 2.2, chE - 1.4, 1.1, false);
    for (const sd of [1, -1]) for (let s = -A + 2.2; s < sNave0 - 1; s += 3.4) lancet(s, sd * cb, sd, gT + 2.4, chE - 1.6, 0.42);
    for (const t of [cb, -cb]) boxAt(M.stone, -A - 0.3, t, (g0 + chE) / 2 - 0.5, 0.5, 0.5, (chE - g0) / 2 - 0.5, darkC);
    {
      // the porch on the side toward the middle, a door under it, steps before it
      const sd = (fr.c[0] * v[0] + fr.c[1] * v[1]) > 0 ? -1 : 1, sP = (sNave0 + sNave1) / 2 + 3, pw = 1.9, pd = 3.4, pe = gT + 3.6;
      for (const e of [-1, 1]) { const a = L(sP + e * pw, sd * B, 0), b = L(sP + e * pw, sd * (B + pd), 0); qa(M.stone, [a[0], a[1], g0], [b[0], b[1], g0], [b[0], b[1], pe], [a[0], a[1], pe], [uu[0] * e, uu[1] * e, 0], stoneC, ST); }
      const out = [v[0] * sd, v[1] * sd, 0], dw = 0.9, dz = gT + 2.5, fd = (q, z) => L(sP + q, sd * (B + pd), z);
      qa(M.stone, fd(-pw, g0), fd(-dw, g0), fd(-dw, pe), fd(-pw, pe), out, stoneC, ST);
      qa(M.stone, fd(dw, g0), fd(pw, g0), fd(pw, pe), fd(dw, pe), out, stoneC, ST);
      qa(M.stone, fd(-dw, dz), fd(dw, dz), fd(dw, pe), fd(-dw, pe), out, stoneC, ST);
      const pr = pe + pw * 1.3;
      ta(M.stone, fd(-pw, pe), fd(pw, pe), fd(0, pr), out, stoneC, ST);
      const dk = (q, z) => L(sP + q, sd * (B + pd - 0.5), z);
      qa(M.shutter, dk(-dw, gT), dk(dw, gT), dk(dw, dz), dk(-dw, dz), out, [0.35, 0.28, 0.22, 1], 1);
      for (const e of [-1, 1]) {
        const a = fd(0, pr + 0.06), b = fd(e * (pw + 0.35), pe - 0.4), c = L(sP + e * (pw + 0.35), sd * B, pe - 0.4), d = L(sP, sd * B, pr + 0.06);
        qa(M.slate, d, c, b, a, nrm([uu[0] * e * 1.3, uu[1] * e * 1.3, 1]), slateC, 6.0);
      }
      for (let k = 0; k < 3; k++) boxAt(M.stone, sP, sd * (B + pd + 0.4 + k * 0.45), gT - 0.1 - k * 0.12, 1.4, 0.25, 0.16, [0.72, 0.7, 0.66, 1], 1.5);
    }
    {
      const tw = TW, tTop = gT + 26;
      boxAt(M.stone, sTower, 0, (g0 + tTop) / 2, tw, tw, (tTop - g0) / 2, stoneC);
      for (const z of [gT + 9, gT + 17.5]) boxAt(M.stone, sTower, 0, z, tw + 0.18, tw + 0.18, 0.18, paleC);
      for (const [i, j] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) for (const ax of [0, 1]) {
        const s = sTower + i * (tw + (ax ? -0.5 : 0.4)), t = j * (tw + (ax ? 0.4 : -0.5));
        boxAt(M.stone, s, t, (g0 + gT + 15) / 2, ax ? 0.5 : 0.4, ax ? 0.4 : 0.5, (gT + 15 - g0) / 2, darkC);
        boxAt(M.stone, s, t, gT + 15.4, ax ? 0.35 : 0.28, ax ? 0.28 : 0.35, 0.5, stoneC);
      }
      for (const [face, sdv] of [[0, 1], [0, -1], [1, 1], [1, -1]]) {
        const alongU = face === 0;
        for (const dx of [-0.85, 0.85]) {
          const s = alongU ? sTower + dx : sTower + sdv * tw, t = alongU ? sdv * tw : dx;
          lancet(s, t, sdv, gT + 19.3, gT + 22.6, 0.42, alongU);
          for (let z = gT + 19.6; z < gT + 22.6; z += 0.42) boxAt(M.oak, alongU ? s : s + sdv * 0.1, alongU ? t + sdv * 0.1 : t, z, alongU ? 0.42 : 0.04, alongU ? 0.04 : 0.42, 0.05, [0.42, 0.38, 0.34, 1], 1.2);
        }
        if (!alongU) lancet(sTower + sdv * tw, 0, sdv, gT + 10.5, gT + 15, 0.55, false);
      }
      lancet(sTower + tw, 0, 1, gT + 3.5, gT + 7.2, 0.8, false);
      for (const [i0, sdv] of [[0, 1], [0, -1], [1, 1], [1, -1]]) for (let k = -3; k <= 3; k++) {
        const s = i0 === 0 ? sTower + k * tw / 3.5 : sTower + sdv * tw, t = i0 === 0 ? sdv * tw : k * tw / 3.5, up = k % 2 === 0 ? 0.6 : 0;
        boxAt(M.stone, s, t, tTop + 0.4 + up / 2, i0 === 0 ? tw / 7 + 0.02 : 0.25, i0 === 0 ? 0.25 : tw / 7 + 0.02, 0.4 + up / 2, stoneC);
      }
      for (const [i, j] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
        const h0 = tTop + 0.6, h1 = h0 + 3.4, w = 0.42;
        boxAt(M.stone, sTower + i * tw, j * tw, h0, w, w, 0.6, stoneC);
        const Q = (a, b, z) => L(sTower + i * tw + a, j * tw + b, z);
        for (const [a, b, c, d] of [[-w, -w, w, -w], [w, -w, w, w], [w, w, -w, w], [-w, w, -w, -w]]) ta(M.stone, Q(a, b, h0 + 0.6), Q(c, d, h0 + 0.6), Q(0, 0, h1), [(a + c) * uu[0] + (b + d) * v[0], (a + c) * uu[1] + (b + d) * v[1], 0.3], stoneC, ST);
      }
      // the spire: eight bowed faces of old clay tiles drifting in tint band by band
      const sw = tw - 0.4, sH = 24, z0 = tTop - 0.2, apex = L(sTower, 0, z0 + sH);
      const ring = []; for (let k = 0; k < 8; k++) { const a = (k + 0.5) / 8 * Math.PI * 2; ring.push([Math.cos(a) * sw * 1.08, Math.sin(a) * sw * 1.08]); }
      for (let k = 0; k < 8; k++) {
        const [a0, b0] = ring[k], [a1, b1] = ring[(k + 1) % 8], m = [(a0 + a1) / 2, (b0 + b1) / 2];
        const out = [uu[0] * m[0] + v[0] * m[1], uu[1] * m[0] + v[1] * m[1], sw * 0.17];
        const nB = 7; let pA = L(sTower + a0, b0, z0), pB = L(sTower + a1, b1, z0);
        for (let q = 1; q <= nB; q++) {
          const f = q / nB, k2 = (1 - f) * (1 + Math.sin(f * Math.PI) * 0.1);
          const nA = L(sTower + a0 * k2, b0 * k2, z0 + sH * f), nBp = L(sTower + a1 * k2, b1 * k2, z0 + sH * f);
          const tc = [tileC[0] * (0.82 + 0.25 * hash(k * 3 + q)), tileC[1] * (0.82 + 0.2 * hash(k * 5 + q)), tileC[2] * 0.9, 0.6 + 0.4 * hash(k + q * 7)];
          if (q < nB) qa(M.clay, pA, pB, nBp, nA, out, tc, 2.5); else ta(M.clay, pA, pB, apex, out, tc, 2.5);
          pA = nA; pB = nBp;
        }
        if (k % 2 === 0) { const k2 = 1 - 4 / sH; boxAt(M.stone, sTower + m[0] * k2, m[1] * k2, z0 + 4.6, 0.32, 0.32, 0.7, stoneC); }
      }
      M.oak.box(apex[0], apex[1], apex[2] + 0.9, 0.05, 0.05, 1.0, uu, v, 1.2, [0.3, 0.28, 0.25, 1]);
      M.oak.box(apex[0], apex[1], apex[2] + 1.3, 0.35, 0.04, 0.04, uu, v, 1.2, [0.3, 0.28, 0.25, 1]);
    }
    // the churchyard: a low rubble wall with coping round the plot (broken where a lane or a house
    // is), leaning headstones and table tombs in rows, a worn path to the porch
    {
      const pad = 7, YA = A + pad, YB = B + pad;
      const ring = [[-YA, -YB], [YA, -YB], [YA, YB], [-YA, YB]];
      for (let k = 0; k < 4; k++) {
        const [s0, t0] = ring[k], [s1, t1] = ring[(k + 1) % 4], len = Math.hypot(s1 - s0, t1 - t0), n = Math.ceil(len / 1.6);
        for (let q = 0; q < n; q++) {
          const f = (q + 0.5) / n, s = s0 + (s1 - s0) * f, t = t0 + (t1 - t0) * f, P = L(s, t, 0);
          if (onRoad(P[0], P[1], 0.8) || onHouse(P[0], P[1], 0.8)) continue;
          if (hash(P[0] * 3.1 + P[1]) < 0.06) continue;   // a gap where the wall has fallen
          const z = hAt(P[0], P[1]), hh = 0.55 + 0.15 * hash(q + k * 31), along = k % 2 === 0;
          M.stone.box(P[0], P[1], z + hh / 2 - 0.1, along ? len / n / 2 + 0.02 : 0.32, along ? 0.32 : len / n / 2 + 0.02, hh / 2 + 0.1, uu, v, 3.5, [0.58, 0.55, 0.5, 0.9]);
          M.stone.box(P[0], P[1], z + hh + 0.06, along ? len / n / 2 + 0.03 : 0.4, along ? 0.4 : len / n / 2 + 0.03, 0.07, uu, v, 3.5, [0.7, 0.67, 0.62, 1]);
        }
      }
      // headstones: rows on both long sides, each leaning its own way, a few table tombs
      for (const sd of [1, -1]) for (let row = 0; row < 3; row++) for (let s = -YA + 2; s < YA - 2; s += 1.5 + hash(s * 3 + row) * 1.2) {
        const t = sd * (B + 1.6 + row * 1.7), P = L(s + (hash(s + row * 7) - 0.5) * 0.6, t, 0);
        if (onRoad(P[0], P[1], 0.5) || onHouse(P[0], P[1], 0.6) || hash(s * 1.7 + row + sd) < 0.25) continue;
        const z = hAt(P[0], P[1]), kind = hash(s * 5.1 + row * 3 + sd), c = [0.62 + 0.15 * hash(s), 0.6 + 0.12 * hash(s), 0.55 + 0.1 * hash(s), 0.7 + 0.3 * hash(s * 2)];
        if (kind < 0.12) { M.stone.box(P[0], P[1], z + 0.4, 1.0, 0.5, 0.4, uu, v, 1.5, c); M.stone.box(P[0], P[1], z + 0.84, 1.1, 0.6, 0.05, uu, v, 1.5, c); continue; }
        const lean = (hash(s * 9 + row) - 0.5) * 0.35, hgt = 0.6 + 0.5 * hash(s * 4.4 + row), w = 0.28 + 0.14 * hash(s * 2.2);
        const ax = [uu[0] * w, uu[1] * w, 0], ay = [v[0] * 0.07, v[1] * 0.07, 0], az = [v[0] * Math.sin(lean) * hgt / 2, v[1] * Math.sin(lean) * hgt / 2, Math.cos(lean) * hgt / 2];
        M.stone.obox([P[0] + az[0], P[1] + az[1], z - 0.1 + az[2]], ax, ay, az, 1.2, c);
      }
    }
  }

  Mesh.cu = -1;
  // ---- the town beyond the corner: each map house as a plain block with a steep gabled roof,
  // a row of dark windows; seen only through haze, it shares the near houses' draw calls ----
  // a long or big footprint (a terrace, a hall) is drawn as a row of gabled houses, each its own
  // height and roof, so nothing on the skyline reads as a modern block
  const farUnits = [];
  far.forEach((w, fi) => {
    let r = rectOf(w, roofOf.get(w.g)); if (r.b > r.a) r = { ...r, u: [-r.u[1], r.u[0]], a: r.b, b: r.a };
    // as near: about half the narrow plots turn their ridge along the street, so rows never saw-tooth
    if (r.a < 7 && r.a > 1.45 * r.b && hash(fi * 3.7 + 0.2) < 0.5) r = { ...r, u: [-r.u[1], r.u[0]], a: r.b, b: r.a, turned: true };
    const n = r.a > 7 ? Math.max(2, Math.round((2 * r.a) / (6 + 2 * hash(fi * 1.3)))) : 1;
    const deep = r.b > 6;   // deep plans become cross-ranges: gable to the front, half the depth each
    for (let k = 0; k < n; k++) {
      const sc = -r.a + (2 * r.a * (k + 0.5)) / n;
      const base = { ...r, c: [r.c[0] + r.u[0] * sc, r.c[1] + r.u[1] * sc], a: r.a / n };
      if (deep) for (const sd of [-1, 1]) farUnits.push({ w, fi: fi * 13 + k * 2 + (sd > 0), r: { ...base, c: [base.c[0] - r.u[1] * sd * r.b / 2, base.c[1] + r.u[0] * sd * r.b / 2], b: r.b / 2 } });
      else farUnits.push({ w, fi: fi * 13 + k, r: base });
    }
  });
  farUnits.forEach(({ w, fi, r }) => {
    const H = (k) => hash(w.g * 0.31 + fi * 2.7 + k * 7.1), u = r.u, v = [-u[1], u[0]];
    const L = (s, t, z) => [r.c[0] + u[0] * s + v[0] * t, r.c[1] + u[1] * s + v[1] * t, z];
    const gs = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => hAt(...L(i * r.a, j * r.b, 0).slice(0, 2)));
    const g0 = Math.min(...gs) - 0.3, gT = Math.max(...gs);
    for (const m of Object.values(M)) m.cb = g0 + 0.3;
    const eave = gT + 3.0 + 2.4 * (H(1) < 0.35 ? 2 : 1) + (H(2) - 0.5) * 1.4;
    // big footprints (halls, later blocks) and turned ones get a lower roof so they do not tower
    const pitch = Math.tan(((r.turned || r.b > 4.5) ? 30 + 10 * H(3) : 40 + 18 * H(3)) * Math.PI / 180), ridge = eave + r.b * pitch;
    // further off, walls and roofs a shade darker and cooler than the near houses
    const wm = H(4) < 0.4 ? M.stone : M.plaster, wc = wm === M.stone ? [0.62, 0.6, 0.56, 0.5 + 0.5 * H(5)] : [[0.6, 0.56, 0.5], [0.55, 0.53, 0.5], [0.62, 0.57, 0.49]][Math.floor(H(6) * 3)].concat(0.5 + 0.5 * H(5));
    const rk = H(7) < 0.9 ? M.clay : M.slate, fd = 0.6 + 0.36 * H(12), rc = rk === M.clay ? (H(13) < 0.14 ? [0.52 * fd + 0.08, 0.38 * fd + 0.06, 0.3 * fd + 0.05, 0.5 + 0.5 * H(9)] : [(0.74 + 0.14 * H(8)) * fd, (0.48 + 0.08 * H(8)) * fd, (0.38 + 0.06 * H(8)) * fd, 0.4 + 0.6 * H(9)]) : [0.28, 0.27, 0.26, H(9)];
    const tl = wm === M.stone ? 3.5 : 2.0;
    const C = [L(-r.a, -r.b, 0), L(r.a, -r.b, 0), L(r.a, r.b, 0), L(-r.a, r.b, 0)];
    for (let k = 0; k < 4; k++) {
      const A = C[k], B = C[(k + 1) % 4], len = Math.hypot(B[0] - A[0], B[1] - A[1]);
      const n = [(B[1] - A[1]) / len, -(B[0] - A[0]) / len, 0];
      wm.quad([A[0], A[1], g0], [B[0], B[1], g0], [B[0], B[1], eave], [A[0], A[1], eave], n, [[0, g0 / tl], [len / tl, g0 / tl], [len / tl, eave / tl], [0, eave / tl]], wc);
      // a row of windows on each floor
      const nw = Math.floor(len / 2.4);
      for (let f = 0; f < Math.floor((eave - gT) / 2.5); f++) for (let i = 0; i < nw; i++) {
        if (H(20 + k * 9 + i + f * 31) < 0.25) continue;
        const x = (i + 0.5) * len / nw, z0 = gT + 1.0 + f * 2.5, ex = [(B[0] - A[0]) / len, (B[1] - A[1]) / len], o = 0.03;
        const P = (dx, z) => [A[0] + ex[0] * (x + dx) + n[0] * o, A[1] + ex[1] * (x + dx) + n[1] * o, z];
        M.glass.quad(P(-0.4, z0), P(0.4, z0), P(0.4, z0 + 1.1), P(-0.4, z0 + 1.1), n, [[0, 0], [1, 0], [1, 1], [0, 1]], [1, 1, 1, 1]);
      }
    }
    for (const sd of [1, -1]) {
      const run = r.b + 0.35, ze = ridge - run * pitch, nn = nrm([v[0] * sd * pitch, v[1] * sd * pitch, 1]);
      const a = L(-r.a - 0.25, 0, ridge), b = L(r.a + 0.25, 0, ridge), c = L(r.a + 0.25, sd * run, ze), d = L(-r.a - 0.25, sd * run, ze);
      const ts = rk === M.clay ? 4.0 : 6.0, sl = Math.hypot(run, run * pitch) / ts, ln = (2 * r.a + 0.5) / ts;
      if (sd === 1) rk.quad(d, c, b, a, nn, [[0, 0], [ln, 0], [ln, sl], [0, sl]], rc); else rk.quad(a, b, c, d, nn, [[0, sl], [ln, sl], [ln, 0], [0, 0]], rc);
    }
    for (const e of [-1, 1]) ta(wm, L(e * r.a, -r.b, eave), L(e * r.a, r.b, eave), L(e * r.a, 0, ridge), [u[0] * e, u[1] * e, 0], wc, tl);
    if (H(10) < 0.6) { const P = L((H(11) - 0.5) * r.a * 1.4, 0, 0); M.stone.box(P[0], P[1], ridge, 0.4, 0.3, 1.1, u, v, 3.5, [0.85, 0.82, 0.8, 1]); }
  });

  // ---- materials ----
  const mats = {};
  const mk = (name, set, { rough = 1, shine = 0 } = {}) => {
    const m = new THREE.MeshStandardMaterial({ map: set.c, normalMap: set.n, roughnessMap: set.a, aoMap: null, roughness: rough, metalness: 0, vertexColors: true });
    m.normalScale.set(1.2, 1.2);
    m.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, { uChim: { value: chimU }, uChimN: { value: chimN } }, BAKE);
      s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vWp; varying vec3 vWn; attribute float aBase; varying float vBase;").replace("#include <worldpos_vertex>", "#include <worldpos_vertex>\nvWp = (modelMatrix * vec4(transformed, 1.0)).xyz; vWn = normalize(mat3(modelMatrix) * objectNormal); vBase = aBase;");
      s.fragmentShader = s.fragmentShader
        .replace("#include <common>", `#include <common>
          varying vec3 vWp; varying vec3 vWn; varying float vBase; uniform vec3 uChim[48]; uniform int uChimN;
          ${BAKE_GLSL}
          float n3(vec3 p){ vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); float n = dot(i, vec3(1.0, 57.0, 113.0));
            vec4 a = fract(sin(vec4(n, n + 1.0, n + 57.0, n + 58.0)) * 43758.5453), b = fract(sin(vec4(n + 113.0, n + 114.0, n + 170.0, n + 171.0)) * 43758.5453);
            vec4 m = mix(a, b, f.z); vec2 m2 = mix(m.xy, m.zw, f.y); return mix(m2.x, m2.y, f.x); }`)
        .replace("#include <color_fragment>", `
          // vertex colour: tint (rgb) and age (a)
          diffuseColor.rgb *= vColor.rgb${name === "slate" ? " * vec3(0.95, 0.92, 0.9)" : name === "thatch" ? " * vec3(0.62, 0.56, 0.5)" : ""};
          float age = vColor.a${name === "slate" ? " * 0.4" : ""};
          float big = n3(vWp * 0.21) * 0.6 + n3(vWp * 0.67) * 0.4;
          diffuseColor.rgb *= ${name === "slate" ? "0.93 + 0.14 * big" : "0.84 + 0.3 * big"};
          // damp rising at the foot of walls, rain streaks under sills, soot high up
          float up = vWp.y;
          ${name === "stone" || name === "plaster" ? `
          float damp = (1.0 - smoothstep(0.0, 1.1 + age, fract(0.0) + up - ${"uGround"})) ;` : ""}
          ${name === "clay" || name === "slate" ? `
          // tile by tile: each tile its own firing or quarrying, a few replaced with newer ones,
          // patches relaid, so the roof is never a printed grid
          vec2 cell = floor(vMapUv * ${name === "clay" ? "vec2(16.0, 8.5)" : "vec2(26.0, 22.0)"});
          float th = fract(sin(dot(cell, vec2(12.9898, 78.233))) * 43758.5453);
          float patchN = n3(vec3(floor(vMapUv * ${name === "clay" ? "vec2(3.0, 2.0)" : "vec2(4.0, 3.0)"}), 1.0) + 0.5);
          diffuseColor.rgb *= 0.86 + 0.26 * th;
          ${name === "slate" ? `
          // the courses: each row of slates laps the one below, a dark shadow line at its foot,
          // the butts staggered, odd slates slipped or missing
          { float cv = fract(vMapUv.y * 22.0), cu = fract(vMapUv.x * 26.0 + 0.5 * mod(cell.y, 2.0));
            // the course lines fade to their mean once a course is under a few pixels, so the far
            // roof never shimmers into a printed grid
            float cf = 1.0 - smoothstep(0.12, 0.45, max(fwidth(vMapUv.y * 22.0), fwidth(vMapUv.x * 26.0)));
            diffuseColor.rgb *= mix(0.86, mix(0.5, 1.0, smoothstep(0.0, 0.16, cv)) * mix(0.75, 1.0, smoothstep(0.0, 0.05, min(cu, 1.0 - cu))), cf);
            diffuseColor.rgb *= mix(1.0, 0.35, step(0.985, th));
            // rust-brown and green weathering streaks down the fall line
            float fl = n3(vec3(vMapUv.x * 9.0, vMapUv.y * 0.6, 3.0));
            diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.15, 0.95, 0.72), smoothstep(0.55, 0.85, fl) * 0.6);
            diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.22, 0.24, 0.12), smoothstep(0.62, 0.9, n3(vec3(vMapUv.x * 14.0, vMapUv.y * 1.2, 9.0))) * 0.45);
            // dark wet streaks washed down the fall line, and a faint banding every few courses
            // that still reads from the air where the single courses have faded
            diffuseColor.rgb *= 1.0 - 0.4 * smoothstep(0.5, 0.9, n3(vec3(vMapUv.x * 16.0, vMapUv.y * 0.45, 5.0)) * 0.7 + n3(vec3(vMapUv.x * 40.0, vMapUv.y * 1.5, 2.0)) * 0.3);
            diffuseColor.rgb *= mix(1.0, 0.86 + 0.14 * smoothstep(0.0, 0.3, fract(vMapUv.y * 5.5)), 1.0 - cf); }` : ""}
          diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * ${name === "clay" ? "vec3(1.18, 0.9, 0.78)" : "vec3(0.8, 0.86, 0.95)"}, step(0.955, th));
          diffuseColor.rgb *= mix(1.0, ${name === "clay" ? "1.12" : "0.88"}, step(0.78, patchN) * 0.8);
          ${name === "clay" ? `
          // old roofs: broad dark weathered stains, a few courses relaid in brighter newer tile
          diffuseColor.rgb *= mix(1.0, 0.62, smoothstep(0.5, 0.85, n3(vWp * 0.45 + 11.0) * 0.7 + n3(vWp * 1.6) * 0.3) * (0.5 + 0.5 * age));
          diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.25, 0.95, 0.8), step(0.86, n3(vec3(floor(vMapUv * vec2(2.0, 5.0)), 4.0) + 0.5)) * 0.7);` : ""}
          // lichen: pale and orange spots
          float lich = smoothstep(0.78, 0.86, n3(vWp * 5.3)) * smoothstep(0.4, 0.8, n3(vWp * 0.6 + 2.0));
          diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * ${name === "clay" ? "vec3(1.1, 1.05, 0.8)" : "vec3(1.15, 1.08, 0.75)"}, lich * 0.35);
          // moss on the north-facing slopes most
          float north = smoothstep(-0.05, -0.55, vWn.z);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.2, 0.22, 0.08), smoothstep(0.6, 0.9, n3(vWp * 1.3) * 0.6 + n3(vWp * 0.3) * 0.4 + north * 0.2) * (0.15 + 0.25 * north));` : ""}
          ${name === "clay" || name === "slate" || name === "thatch" ? `
          // moss and lichen on roofs: in the shade side and where water lingers
          float moss = smoothstep(0.62, 0.9, n3(vWp * 1.7) * 0.5 + n3(vWp * 0.35) * 0.5 + age * 0.25 - vWn.z * 0.0) * smoothstep(0.2, 0.9, 1.0 - vWn.x * 0.4);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.14, 0.15, 0.06), moss * ${name === "thatch" ? "0.25" : name === "slate" ? "0.08" : "0.2"});
          diffuseColor.rgb *= mix(1.0, 0.7, smoothstep(0.6, 0.95, n3(vWp * 0.9 + 3.0)) * age);
          // years of weather: colour bleached and browned, dark streaks running down the fall line
          float lum = dot(diffuseColor.rgb, vec3(0.3, 0.55, 0.15));
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(lum) * ${name === "clay" ? "vec3(1.32, 0.9, 0.58)" : "vec3(1.08, 0.97, 0.86)"}, ${name === "clay" ? "0.2" : "0.2"});
          float streak = smoothstep(0.45, 0.85, n3(vec3(vWp.x * 2.6, vWp.y * 0.25, vWp.z * 2.6)));
          diffuseColor.rgb *= 1.0 - streak * (0.3 + 0.25 * age);
          ${name === "clay" ? `
          // slipped and missing tiles: a dark gap under a lifted tile, here and there in clusters
          { vec2 tc = floor(vMapUv * vec2(16.0, 8.5)); float sl = fract(sin(dot(tc, vec2(41.3, 17.7))) * 9431.7);
            float cl = smoothstep(0.55, 0.8, n3(vWp * 0.5 + 5.0));
            diffuseColor.rgb *= mix(1.0, 0.3, step(0.993 - 0.03 * cl * age, sl) * smoothstep(0.1, 0.5, fract(vMapUv.y * 8.5))); }` : ""}` : ""}
          ${name === "stone" || name === "plaster" ? `
          // damp rising from the ground: dark, a little green, ragged; moss at the very foot
          { float hb = vWp.y - vBase, dn = n3(vWp * vec3(2.3, 0.0, 2.3)) * 0.5 + n3(vWp * 7.0) * 0.2;
            float damp = 1.0 - smoothstep(0.0, 0.5 + 0.9 * dn + 0.4 * age, hb);
            diffuseColor.rgb *= mix(vec3(1.0), vec3(0.62, 0.6, 0.5), damp * 0.85);
            float moss = (1.0 - smoothstep(0.0, 0.18 + 0.3 * dn, hb)) * smoothstep(0.35, 0.65, n3(vWp * 3.1));
            diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.2, 0.22, 0.1), moss * 0.7); }` : ""}
          ${name === "plaster" ? `
          // old lime: patched in places with fresher plaster, fine cracks, stains running down from sills
          { float pn = n3(vWp * 0.9 + 4.0); float pat = smoothstep(0.66, 0.7, pn + n3(vWp * 6.0) * 0.08);
            diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.08, 1.06, 1.02), pat * 0.7);
            float cr = abs(n3(vWp * vec3(3.0, 1.6, 3.0)) - 0.5) + abs(n3(vWp * 9.0) - 0.5) * 0.25;
            diffuseColor.rgb *= 1.0 - (1.0 - smoothstep(0.0, 0.025, cr)) * smoothstep(0.55, 0.75, n3(vWp * 0.7 + 2.0)) * 0.45;
            float run = smoothstep(0.55, 0.95, n3(vec3(vWp.x * 5.0, vWp.y * 0.12, vWp.z * 5.0))) * smoothstep(0.3, 0.7, n3(vWp * 0.5 + 6.0));
            diffuseColor.rgb *= 1.0 - run * (0.2 + 0.25 * age);
            diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.84, 0.8, 0.72), smoothstep(0.4, 0.8, n3(vWp * 0.35 + 1.0)) * 0.5); }` : ""}
          ${name === "clay" || name === "slate" || name === "stone" || name === "thatch" ? `
          // soot from the chimneys, darkest just round and below each stack
          { float so = 0.0;
            for (int i = 0; i < 48; i++) { if (i >= uChimN) break; vec3 d = vWp - uChim[i]; d.y = min(0.0, d.y * 0.6);
              so += exp(-dot(d.xz, d.xz) / 1.6 - d.y * d.y / 4.0) * step(vWp.y, uChim[i].y + 2.0);
              // and a dark tongue of soot and wet washed down the slope below the stack
              if (vWn.y > 0.3) { vec2 nh = normalize(vWn.xz + 1e-4); vec3 e = vWp - uChim[i]; float al = dot(e.xz, nh); vec2 pp = e.xz - nh * al;
                so += 0.8 * exp(-dot(pp, pp) / (0.1 + 0.06 * max(al, 0.0))) * smoothstep(-0.5, 0.3, al) * exp(-max(al, 0.0) / 3.5) * step(vWp.y, uChim[i].y + 0.6) * (0.6 + 0.6 * n3(vec3(pp.x * 5.0, al * 0.6, pp.y * 5.0))); } }
            diffuseColor.rgb *= 1.0 - clamp(so, 0.0, 1.0) * 0.6 * (0.7 + 0.3 * n3(vWp * 4.0)); }` : ""}
          ${name === "stone" || name === "plaster" || name === "oak" ? `
          // rain streaks down the walls, grime low down
          float wst = smoothstep(0.5, 0.9, n3(vec3(vWp.x * 3.1, vWp.y * 0.18, vWp.z * 3.1)));
          diffuseColor.rgb *= 1.0 - wst * (0.12 + 0.18 * age);
          diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.72, 0.68, 0.6), smoothstep(0.55, 0.85, n3(vWp * 0.45 + 9.0)) * 0.5 * age);` : ""}
          // aged and grimed: nothing clean or bright; colour dulled toward a dusty brown
          { float gl = dot(diffuseColor.rgb, vec3(0.3, 0.59, 0.11));
            diffuseColor.rgb = mix(diffuseColor.rgb, vec3(gl) * vec3(1.06, 0.98, 0.86), ${name === "plaster" ? "0.45" : name === "clay" ? "0.4" : "0.2"}) * ${name === "plaster" ? "0.74" : name === "clay" ? "0.72" : name === "stone" ? "0.85" : "0.9"}; }`)
        .replace(/float damp = .*?\n/, "")
        .replace("#include <roughnessmap_fragment>", `#include <roughnessmap_fragment>
          ${name === "clay" || name === "thatch" || name === "stone" || name === "plaster" ? "roughnessFactor = max(roughnessFactor, 0.86);" : name === "slate" ? "roughnessFactor = max(roughnessFactor, 0.74);" : ""}`)
        .replace("#include <aomap_fragment>", `#include <aomap_fragment>
          // computed light: walls see the sky the ground before them sees, opening up with height;
          // roofs the sky over them; light thrown back from the ground and walls round about
          { vec4 bk = bakeAt(vWp + vWn * 1.2); float hb = vWp.y - vBase;
            float vis = vWn.y > 0.45 ? bk.r : mix(bk.r, 1.0, smoothstep(0.5, 8.0, hb));
            reflectedLight.indirectDiffuse *= vis * vis * 0.72 + 0.28;
            reflectedLight.indirectSpecular *= mix(0.3, 1.0, vis);
            reflectedLight.directDiffuse *= mix(0.75, 1.0, vis);
            reflectedLight.indirectDiffuse += diffuseColor.rgb * uBounce * (bk.g + 0.25 * (1.0 - smoothstep(0.0, 5.0, hb)) * (1.0 - step(0.45, vWn.y))); }`)
        // far off, the fine relief of the photo flattens out instead of shimmering; roofs undulate
        .replace("#include <normal_fragment_maps>", `#include <normal_fragment_maps>
          normal = normalize(mix(normal, nonPerturbedNormal, smoothstep(14.0, 70.0, length(vViewPosition)) * 0.65));
          ${name === "clay" || name === "slate" || name === "thatch" ? "normal = normalize(normal + 0.07 * (viewMatrix * vec4(n3(vWp * 0.55) - 0.5, 0.0, n3(vWp * 0.55 + 7.0) - 0.5, 0.0)).xyz);" : ""}`);
    };
    // hex-tiled photo (hex.js) so no wall, roof or board prints its repeat: plaster turned any
    // way, rubble only half turns (its courses stay level), tiles and slates shifted whole tiles
    // only so the courses still run true, boards and thatch shifted along their grain
    const HX = { plaster: [1, "0.0, 0.0", 0.8], stone: [-1, "0.0, 0.0", 0.8], clay: [0, "16.0, 8.5", 0.6], slate: [0, "26.0, 22.0", 0.6], oak: [0, "0.0, 0.0", 0.7], thatch: [0, "0.0, 0.0", 0.8] }[name];
    if (HX && !(tekton && (name === "stone" || phone))) {
      const prev = m.onBeforeCompile;
      m.onBeforeCompile = (s) => {
        prev(s);
        s.fragmentShader = s.fragmentShader
          .replace("#include <common>", "#include <common>\n" + HEX_GLSL)
          .replace("#include <map_fragment>", `HX hxm = hxSetup(vMapUv, ${HX[0].toFixed(1)}, vec2(${HX[1]}), ${HX[2]});\n` + THREE.ShaderChunk.map_fragment.replace("texture2D( map, vMapUv )", "hxTex( map, hxm )"))
          .replace("#include <roughnessmap_fragment>", THREE.ShaderChunk.roughnessmap_fragment.replace("texture2D( roughnessMap, vRoughnessMapUv )", "hxTex( roughnessMap, hxm )"))
          .replace("#include <normal_fragment_maps>", THREE.ShaderChunk.normal_fragment_maps.replaceAll("texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0", "hxNorm( normalMap, hxm )"));
      };
    }
    m.customProgramCacheKey = () => "house-" + name;
    return m;
  };
  // the chimney stacks, for soot on roofs (in three's axes)
  const chimU = Array.from({ length: 48 }, () => new THREE.Vector3(0, -1e4, 0)), chimN = Math.min(48, chimneys.length);
  chimneys.slice(0, 48).forEach(([x, y, z], i) => chimU[i].set(x, z - 1.9, -y));
  if (tekton) {
    mats.linen = mk("linen", art.plaster);
    mats.linen.side = THREE.DoubleSide;
    mats.linen.normalScale.set(.16, .16);
  }
  mats.stone = mk("stone", art.stone);
  mats.plaster = mk("plaster", art.plaster);
  mats.oak = mk("oak", art.oak);
  mats.clay = mk("clay", art.clay);
  mats.slate = mk("slate", art.slate);
  mats.thatch = mk("thatch", art.thatch);
  mats.shutter = mk("shutter", art.shutter);
  mats.glass = new THREE.MeshStandardMaterial({ color: 0x0c0d10, roughness: 0.08, metalness: 0.0, envMapIntensity: 1.4 });
  if (blobs.length) {
    const P = [], C = [], UV = [], I = [], UN = [];
    for (const [x, y, rx, ry, an, k, un] of blobs) {
      const c = Math.cos(an), sn = Math.sin(an), b = P.length / 3;
      for (const [i, j] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const X = x + i * rx * c - j * ry * sn, Y = y + i * rx * sn + j * ry * c; P.push(X, hAt(X, Y) + 0.03, -Y); UV.push((i + 1) / 2, (j + 1) / 2); C.push(1, 1, 1, k); UN.push(un); }
      I.push(b, b + 2, b + 1, b, b + 3, b + 2);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(UV, 2)); g.setAttribute("color", new THREE.Float32BufferAttribute(C, 4)); g.setIndex(I); g.computeBoundingSphere(); g.userData.unit = Float32Array.from(UN);
    const N = 64, d = new Uint8Array(N * N * 4);
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const r = Math.hypot((i + 0.5) / N * 2 - 1, (j + 0.5) / N * 2 - 1), a = Math.pow(Math.max(0, 1 - Math.min(1, Math.max(0, (r - 0.25) / 0.75))), 1.6); d.set([255, 255, 255, Math.round(a * 255)], (j * N + i) * 4); }
    const tx = new THREE.DataTexture(d, N, N); tx.needsUpdate = true; tx.magFilter = tx.minFilter = THREE.LinearFilter;
    const mat = new THREE.MeshBasicMaterial({ color: 0x140d07, map: tx, vertexColors: true, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
    const mesh = new THREE.Mesh(g, mat); mesh.name = "contact-shadows"; mesh.renderOrder = 1; group.add(mesh);
  }
  // the cheap far versions of the houses in a cell fold away (to one point) while the cell's
  // whole houses are drawn: one texel a cell says which
  const cellData = new Uint8Array(CN * CN * 4), tCells = new THREE.DataTexture(cellData, CN, CN, THREE.RGBAFormat);
  tCells.magFilter = tCells.minFilter = THREE.NearestFilter; tCells.needsUpdate = true;
  for (const m of Object.values(mats)) {
    const prev = m.onBeforeCompile, key = m.customProgramCacheKey;
    m.onBeforeCompile = (sh, r) => {
      if (prev) prev.call(m, sh, r);
      Object.assign(sh.uniforms, { tCells: { value: tCells }, uCellN: { value: CN } });
      sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nattribute float aCell; uniform sampler2D tCells; uniform float uCellN;")
        .replace("#include <begin_vertex>", "#include <begin_vertex>\n  if (aCell >= 0.0 && textureLod(tCells, (vec2(mod(aCell, uCellN), floor(aCell / uCellN)) + 0.5) / uCellN, 0.0).r > 0.5) transformed = vec3(0.0);");
    };
    m.customProgramCacheKey = () => (key ? key.call(m) : "house-glass") + "-cells";
  }
  let tris = 0, liteTris = 0, cellTris = 0;
  const add = (set, kind) => {
    const out = [];
    for (const [k, m] of Object.entries(set)) {
      if (!m.i.length) continue;
      const mesh = new THREE.Mesh(m.geometry(), mats[k]);
      mesh.castShadow = k !== "glass" && kind !== "cell"; mesh.receiveShadow = true; mesh.name = "house-" + k;
      if (kind === "lite") { mesh.userData.lite = true; liteTris += m.i.length / 3; } else if (kind === "cell") cellTris += m.i.length / 3; else tris += m.i.length / 3;
      group.add(mesh); out.push(mesh);
    }
    return out;
  };
  add(Mcore, "core"); add(Mlite, "lite");
  const cellList = [...cells.values()];
  for (const C of cellList) { C.meshes = add(C.m, "cell"); C.on = false; for (const mm of C.meshes) mm.visible = false; C.m = null; }
  const D0 = tekton ? (phone ? 75 : 151) : phone ? 95 : 125;
  /// Each cell's whole houses on while the eye is within reach of it (with a little hysteresis).
  function update(camera) {
    const ex = camera.position.x, ey = -camera.position.z, ez = camera.position.y - hAt(ex, ey);
    let changed = false;
    for (const C of cellList) {
      const x0 = -CR - 1 + C.i * CS, y0 = -CR - 1 + C.j * CS;
      const dx = Math.max(x0 - ex, 0, ex - x0 - CS), dy = Math.max(y0 - ey, 0, ey - y0 - CS), d = Math.hypot(dx, dy, Math.max(0, ez - 20));
      const on = C.on ? d < D0 + 15 : d < D0;
      if (on === C.on) continue;
      C.on = on; changed = true;
      for (const mm of C.meshes) mm.visible = on;
      cellData[4 * (C.j * CN + C.i)] = on ? 255 : 0;
    }
    if (changed) tCells.needsUpdate = true;
    return changed;
  }
  const kinds = {}; for (const r of rects) { const k = r.use || r.castle || r.style; if (k && (!r.k || (r.use && !r.style))) kinds[k] = (kinds[k] || 0) + 1; }
  const structList = rects.map((r, i) => ((r.castle || r.style || r.use) && (!r.k || (r.use && !r.style))) ? { t: r.use || r.castle || r.style, u: i, c: r.c.map((v) => Math.round(v)), a: Math.round(r.a), b: Math.round(r.b) } : null).filter(Boolean);
  return { group, update, structList, stats: () => ({ structures: kinds, houseTris: tris, liteTris, cellTris, cellsOn: cellList.filter((C) => C.on).length, cells: cellList.length, houseUnits: rects.length }), rects, occBoxes, doors, chimneys, home, glass: mats.glass, fronts, propSpots, inFront, paved, mats, edge: edgeInfo, muds, hedges, fieldGates };
}
