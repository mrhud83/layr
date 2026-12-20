// The houses of the corner, on their real outlines and heights from the map, built as solid
// pieces dressed in photographed material (Poly Haven, CC0) at true scale: rubble-stone plinths
// and ground floors, lime-plastered upper floors with oak framing standing proud of the wall,
// upper floors jettied over the street on joists, windows and doors set back into the wall
// thickness with frames, sills, dark glass or shutters, roofs with real thickness, overhanging
// eaves and verges, a row of ridge tiles, and chimney stacks. All the houses share one draw
// call per material.
import * as THREE from "three";
import { loadSet } from "./ground.js";

const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };

export async function loadHouseArt(base) {
  const names = ["clay", "slate", "plaster", "stone", "oak", "thatch", "shutter"];
  const sets = await Promise.all(names.map((n) => loadSet(base, n)));
  return Object.fromEntries(names.map((n, i) => [n, sets[i]]));
}

// ---- a growing mesh for one material: positions in the corner's frame (x east, y north, z up) ----
class Mesh {
  constructor() { this.p = []; this.n = []; this.uv = []; this.c = []; this.i = []; }
  v(x, y, z, nx, ny, nz, u, w, c) { this.p.push(x, z, -y); this.n.push(nx, nz, -ny); this.uv.push(u, w); this.c.push(c[0], c[1], c[2], c[3] ?? 1); return this.p.length / 3 - 1; }
  /// quad a-b-c-d (counter-clockwise seen from outside), uv per corner, normal n
  quad(a, b, c, d, n, uvs, col) {
    const i0 = this.v(...a, ...n, ...uvs[0], col), i1 = this.v(...b, ...n, ...uvs[1], col), i2 = this.v(...c, ...n, ...uvs[2], col), i3 = this.v(...d, ...n, ...uvs[3], col);
    this.i.push(i0, i1, i2, i0, i2, i3);
  }
  /// the same quad wound the other way
  rquad(a, b, c, d, n, uvs, col) { this.quad(d, c, b, a, n, [uvs[3], uvs[2], uvs[1], uvs[0]], col); }
  tri(a, b, c, n, uvs, col) { const i0 = this.v(...a, ...n, ...uvs[0], col), i1 = this.v(...b, ...n, ...uvs[1], col), i2 = this.v(...c, ...n, ...uvs[2], col); this.i.push(i0, i1, i2); }
  /// an oriented box: centre, half sizes along axes ex, ey (2D, unit, in plan) and z; uv scale s (m per tile)
  box(cx, cy, cz, hx, hy, hz, ex, ey, s, col, skipBottom = true) {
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
  geometry() {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(this.n, 3));
    g.setAttribute("uv", new THREE.Float32BufferAttribute(this.uv, 2)); g.setAttribute("color", new THREE.Float32BufferAttribute(this.c, 4));
    g.setIndex(this.i); g.computeBoundingSphere(); return g;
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

export function buildHouses({ walls, roofs, hAt, art, phone, U, onRoad, onHouse = () => false, far = [] }) {
  const group = new THREE.Group(); group.name = "houses";
  const M = { stone: new Mesh(), plaster: new Mesh(), oak: new Mesh(), clay: new Mesh(), slate: new Mesh(), thatch: new Mesh(), shutter: new Mesh(), glass: new Mesh() };
  const roofOf = new Map(roofs.map((r) => [r.g, r]));
  // A map outline is often a whole terrace row. Each row is split into houses 5-8 m wide,
  // each with its own storeys, eave and ridge, roof pitch and covering, so a row reads as
  // houses built one by one against each other, not as one long shed.
  const rects = [];
  walls.forEach((w, wi) => {
    const r0 = rectOf(w, roofOf.get(w.g));
    // narrow deep plots stand gable-on to the street, as town houses on burgage plots do: the
    // ridge runs the long way, over a narrow span, so roofs stay steep but not vast
    const r = r0.b > r0.a ? { ...r0, u: [-r0.u[1], r0.u[0]], a: r0.b, b: r0.a } : r0;
    const len = 2 * r.a, n = len < 17 ? 1 : Math.max(2, Math.round(len / (5.6 + 1.6 * hash(wi * 3.3))));
    const cuts = [0];
    for (let k = 1; k < n; k++) cuts.push((len * k) / n + (hash(wi * 7.7 + k) - 0.5) * Math.min(1.6, len / n * 0.3));
    cuts.push(len);
    for (let k = 0; k < n; k++) {
      const s0 = cuts[k] - r.a, s1 = cuts[k + 1] - r.a, sc = (s0 + s1) / 2;
      rects.push({ ...r, c: [r.c[0] + r.u[0] * sc, r.c[1] + r.u[1] * sc], a: (s1 - s0) / 2, w, wi, k, n });
    }
  });
  const doors = [];   // where the doors are, for what stands outside them (props.js)
  // which sides touch a neighbour (party walls get no windows)
  const touches = (ri, side) => {
    const r = rects[ri], s = side, ux = r.u[0], uy = r.u[1], vx = -uy, vy = ux;
    // test point just outside the middle of this side
    const [px, py] = s === 0 ? [r.c[0] + ux * (r.a + 0.6), r.c[1] + uy * (r.a + 0.6)] : s === 1 ? [r.c[0] - ux * (r.a + 0.6), r.c[1] - uy * (r.a + 0.6)] : s === 2 ? [r.c[0] + vx * (r.b + 0.6), r.c[1] + vy * (r.b + 0.6)] : [r.c[0] - vx * (r.b + 0.6), r.c[1] - vy * (r.b + 0.6)];
    return rects.findIndex((q, j) => j !== ri && Math.abs((px - q.c[0]) * q.u[0] + (py - q.c[1]) * q.u[1]) < q.a + 0.1 && Math.abs((px - q.c[0]) * -q.u[1] + (py - q.c[1]) * q.u[0]) < q.b + 0.1);
  };
  // each house's storeys and eave first, so a taller house can show its wall above a lower one
  const GF = 2.6, UF = 2.4;
  const plan = rects.map((r, hi) => {
    const seed = r.w.g * 0.37 + r.wi * 1.13 + r.k * 5.31, H = (k) => hash(seed + k * 7.1);
    const cs = [[-r.a, -r.b], [r.a, -r.b], [r.a, r.b], [-r.a, r.b]].map(([s, t]) => [r.c[0] + r.u[0] * s - r.u[1] * t, r.c[1] + r.u[1] * s + r.u[0] * t]);
    const gs = cs.map(([x, y]) => hAt(x, y)), g0 = Math.min(...gs), gTop = Math.max(...gs);
    const kind = H(1) < 0.4 ? "jetty" : H(1) < 0.68 ? "frame" : H(1) < 0.86 ? "stone" : "cottage";
    const storeys = kind === "cottage" ? 1 : r.h > 8.5 || H(40) < 0.3 ? 3 : 2;
    const eave = gTop + 0.35 + GF + UF * (storeys - 1) + (kind === "cottage" ? 0.6 : 0) + (H(41) - 0.5) * 0.5;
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
  rects.forEach((r, hi) => {
    const { H, g0, gTop, kind, storeys, eave } = plan[hi];
    const u = r.u, v = [-u[1], u[0]];
    const base = g0 - 0.3, floor1 = gTop + 0.35 + GF;
    const floors = []; for (let f = 1; f < storeys; f++) floors.push([floor1 + UF * (f - 1), f === storeys - 1 ? eave : floor1 + UF * f, f]);
    const roofK = kind === "cottage" && H(2) < 0.7 ? "thatch" : H(3) < 0.66 ? "clay" : "slate";
    const tint = [0.86 + 0.22 * H(4), 0.84 + 0.2 * H(5), 0.8 + 0.18 * H(6), H(7)];   // a = dirt / age
    const limeTint = [[0.86, 0.82, 0.74], [0.8, 0.78, 0.74], [0.88, 0.8, 0.68], [0.76, 0.76, 0.74], [0.9, 0.86, 0.78]][Math.floor(H(8) * 5)];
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
    const gableFront = frontSide < 2;
    if (!gableFront) front = frontSide === 2 ? 1 : -1;
    yardsTodo.push({ r, hi, frontSide, H, u, v });
    const jet = kind === "jetty" && !gableFront ? 0.45 : 0;
    const L = (s, t) => [r.c[0] + u[0] * s + v[0] * t, r.c[1] + u[1] * s + v[1] * t];

    // ---- a wall face from (s0,t0) to (s1,t1) in house coordinates, z from z0 to z1, with openings ----
    function face(mat, col, s0, t0, s1, t1, z0, z1, openings, tile, frameCol) {
      const A = L(s0, t0), B = L(s1, t1), dx = B[0] - A[0], dy = B[1] - A[1], len = Math.hypot(dx, dy), ex = [dx / len, dy / len], n = [ex[1], -ex[0], 0];
      const at = (x, z) => [A[0] + ex[0] * x, A[1] + ex[1] * x, z];
      const uo = hash(A[0] * 1.7 + A[1]) * 5;
      const rect = (x0, x1, za, zb) => { if (x1 - x0 < 1e-3 || zb - za < 1e-3) return; mat.quad(at(x0, za), at(x1, za), at(x1, zb), at(x0, zb), n, [[uo + x0 / tile, za / tile], [uo + x1 / tile, za / tile], [uo + x1 / tile, zb / tile], [uo + x0 / tile, zb / tile]], col); };
      const ops = openings.filter((o) => o.x0 > 0.2 && o.x1 < len - 0.2).sort((a, b) => a.x0 - b.x0);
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
        if (o.door) doors.push({ x: A[0] + ex[0] * cx, y: A[1] + ex[1] * cx, nx: n[0], ny: n[1], ex: ex[0], ey: ex[1] });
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
        // a party wall: only the part standing above the lower neighbour shows
        const ne = plan[nbr[side]].eave;
        if (ne < eave - 0.2) face(upMat, upCol, s0, t0, s1, t1, ne - 0.3, eave, [], upTile, ot);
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
        if (upMat === M.plaster) {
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
        // jetty: joist ends under the oversail, and its soffit
        if (j && fi === 1) {
          const nj = Math.max(3, Math.round(f.len / 0.45));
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

    // ---- roof: two thick slopes with eaves and verges overhanging, ridge tiles on top ----
    const jetMax = jet && two ? jet : 0;
    const bF = r.b + (front === 1 ? jetMax : 0), bB = r.b + (front === -1 ? jetMax : 0);
    const pitch = Math.tan(THREE.MathUtils.degToRad(45 + 10 * H(42) + (roofK === "thatch" ? 4 : 0)));
    const ridgeZ = eave + Math.min(bF, bB) * pitch;
    const ov = roofK === "thatch" ? 0.55 : 0.38, th = roofK === "thatch" ? 0.35 : 0.13;
    // verges overhang only at free gable ends; between houses the roofs butt
    const vgE = [nbr[1] >= 0 ? 0.02 : roofK === "thatch" ? 0.4 : 0.28, nbr[0] >= 0 ? 0.02 : roofK === "thatch" ? 0.4 : 0.28];   // at -a, +a
    const vg = Math.max(...vgE), sA = -r.a - vgE[0], sB = r.a + vgE[1], sMid = (sA + sB) / 2, sHalf = (sB - sA) / 2;
    const rm = M[roofK], rt = roofK === "clay" ? [0.82 + 0.2 * H(20), 0.78 + 0.16 * H(21), 0.72 + 0.14 * H(21), tint[3]] : roofK === "slate" ? [0.4 + 0.1 * H(22), 0.4 + 0.08 * H(22), 0.42 + 0.07 * H(23), tint[3]] : [0.66, 0.58, 0.47, tint[3]];
    const tileS = roofK === "clay" ? 4.0 : roofK === "slate" ? 6.0 : 2.5;   // so a clay tile is ~25 cm across, a slate ~23 cm
    const sag = 0.06 + 0.1 * H(24);   // old ridges sag a little in the middle
    for (const sd of [1, -1]) {
      const bb = sd === 1 ? bF : bB, run = bb + (nbr[sd === 1 ? 2 : 3] >= 0 ? 0.03 : ov), drop = run * pitch;
      const ns = 8;
      for (let k = 0; k < ns; k++) {
        const sa = sA + ((sB - sA) * k) / ns, sb = sA + ((sB - sA) * (k + 1)) / ns;
        const sgA = sag * Math.sin(Math.PI * (k / ns)), sgB = sag * Math.sin(Math.PI * ((k + 1) / ns));
        const rA = L(sa, 0), rB = L(sb, 0), eA = L(sa, sd * run), eB = L(sb, sd * run);
        const zr = ridgeZ, ze = ridgeZ - drop;
        const nrm = new THREE.Vector3(v[0] * sd * pitch, v[1] * sd * pitch, 1).normalize();
        const n = [nrm.x, nrm.y, nrm.z], slopeL = Math.hypot(run, drop);
        const u0 = (sa + 9) / tileS, u1 = (sb + 9) / tileS;
        const top = (p, z) => [p[0], p[1], z];
        // top surface (tiles run down the slope)
        if (sd === 1) rm.rquad(top(eA, ze - sgA * 0.3), top(eB, ze - sgB * 0.3), top(rB, zr - sgB), top(rA, zr - sgA), n, [[u0, 0], [u1, 0], [u1, slopeL / tileS], [u0, slopeL / tileS]], rt);
        else rm.rquad(top(eB, ze - sgB * 0.3), top(eA, ze - sgA * 0.3), top(rA, zr - sgA), top(rB, zr - sgB), n, [[u1, 0], [u0, 0], [u0, slopeL / tileS], [u1, slopeL / tileS]], rt);
        // underside (seen under the eaves): boarding
        const un = [-n[0], -n[1], -n[2]];
        const dn = (p, z) => [p[0], p[1], z - th / Math.cos(Math.atan(pitch))];
        if (sd === 1) M.oak.rquad(dn(rA, zr - sgA), dn(rB, zr - sgB), dn(eB, ze - sgB * 0.3), dn(eA, ze - sgA * 0.3), un, [[u0, 0], [u1, 0], [u1, slopeL], [u0, slopeL]], [0.5, 0.45, 0.4, 1]);
        else M.oak.rquad(dn(rB, zr - sgB), dn(rA, zr - sgA), dn(eA, ze - sgA * 0.3), dn(eB, ze - sgB * 0.3), un, [[u1, 0], [u0, 0], [u0, slopeL], [u1, slopeL]], [0.5, 0.45, 0.4, 1]);
        // eave edge: the thickness of the roof
        const en = [v[0] * sd, v[1] * sd, 0];
        if (sd === 1) rm.rquad(dn(eA, ze - sgA * 0.3), dn(eB, ze - sgB * 0.3), top(eB, ze - sgB * 0.3), top(eA, ze - sgA * 0.3), en, [[u0, 0], [u1, 0], [u1, th / tileS], [u0, th / tileS]], [rt[0] * 0.7, rt[1] * 0.7, rt[2] * 0.7, rt[3]]);
        else rm.rquad(dn(eB, ze - sgB * 0.3), dn(eA, ze - sgA * 0.3), top(eA, ze - sgA * 0.3), top(eB, ze - sgB * 0.3), en, [[u1, 0], [u0, 0], [u0, th / tileS], [u1, th / tileS]], [rt[0] * 0.7, rt[1] * 0.7, rt[2] * 0.7, rt[3]]);
      }
      // verges: the slope's end faces
      for (const e of [-1, 1]) {
        const s = e < 0 ? sA : sB, R0 = L(s, 0), E0 = L(s, sd * run), zr = ridgeZ, ze = ridgeZ - drop, d = th / Math.cos(Math.atan(pitch));
        const n = [u[0] * e, u[1] * e, 0];
        const a = [R0[0], R0[1], zr], b = [E0[0], E0[1], ze], c = [E0[0], E0[1], ze - d], dd = [R0[0], R0[1], zr - d];
        if (e * sd > 0) M.oak.quad(dd, c, b, a, n, [[0, 0], [run, 0], [run, 0.2], [0, 0.2]], ot); else M.oak.quad(a, b, c, dd, n, [[0, 0], [run, 0], [run, 0.2], [0, 0.2]], ot);
      }
    }
    // gable ends (plaster or stone triangles up to the ridge)
    for (const e of [-1, 1]) {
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
    if (roofK !== "thatch") {
      const nr = Math.max(4, Math.round((2 * sHalf) / 0.4));
      for (let k = 0; k < nr; k++) {
        const s = sA + (2 * sHalf * (k + 0.5)) / nr, sg = sag * Math.sin(Math.PI * ((k + 0.5) / nr));
        const P = L(s, 0);
        M[roofK === "clay" ? "clay" : "slate"].box(P[0], P[1], ridgeZ - sg + 0.04, sHalf / nr + 0.01, 0.14, 0.07, u, v, 0.5, [rt[0] * 0.85, rt[1] * 0.8, rt[2] * 0.8, rt[3]]);
      }
      // the eave course: a row of tile ends standing up along the eaves, so the tiling has
      // real relief where the eye catches the edge
      if (roofK === "clay") for (const sd of [1, -1]) {
        if (nbr[sd === 1 ? 2 : 3] >= 0) continue;
        const bb = sd === 1 ? bF : bB, run = bb + ov, ze = ridgeZ - run * pitch;
        const ne = Math.max(3, Math.round((2 * sHalf) / 0.26));
        for (let k = 0; k < ne; k++) {
          const s = sA + (2 * sHalf * (k + 0.5)) / ne, P = L(s, sd * (run - 0.06));
          M.clay.box(P[0], P[1], ze + 0.035 + (hash(s * 3.1 + hi) - 0.5) * 0.02, sHalf / ne * 0.82, 0.07, 0.04, u, v, 0.4, [rt[0] * (0.8 + 0.25 * hash(s + hi * 2.1)), rt[1] * 0.85, rt[2] * 0.85, rt[3]]);
        }
      }
    } else {
      const P = L(sMid, 0);
      M.thatch.box(P[0], P[1], ridgeZ + 0.08, sHalf, 0.35, 0.16, u, v, 1.2, [0.7, 0.62, 0.5, tint[3]]);
    }
    // a front cross-gable or dormers on the street slope
    const fsd = front, fb = fsd === 1 ? bF : bB;
    const roofAt = (t) => ridgeZ - Math.abs(t) * pitch;
    if (kind !== "cottage" && !gableFront && H(50) < 0.3 && r.a > 2.3) {
      const hw = Math.min(r.a * 0.62, 2.4), cs = (H(51) - 0.5) * Math.max(0, r.a - hw - 0.4) * 2, p2 = pitch * 1.05;
      gable(cs, fsd * fb, 0, hw, eave, p2, rm, rt, upMat, upCol, upTile, eave, fsd, roofAt, ot, true);
    } else if (!gableFront && (roofK !== "thatch" || H(52) < 0.5)) {
      const nd = r.a > 3.4 && H(53) < 0.5 ? 2 : r.a > 2.2 && H(54) < 0.75 ? 1 : 0;
      for (let d = 0; d < nd; d++) {
        const cs = nd === 1 ? (H(55) - 0.5) * r.a * 0.6 : (d ? 1 : -1) * r.a * 0.45, tq = fb * 0.42, zb = roofAt(tq);
        gable(cs, fsd * tq, fsd * (tq - 1.6), 0.55, zb + 1.05, 1.1, rm, rt, M.plaster, pt, 2.0, zb, fsd, roofAt, ot, false, true);
      }
    }
    // chimney: a stone stack through the ridge or up a gable
    const atParty = nbr[0] >= 0 ? 1 : nbr[1] >= 0 ? -1 : 0;
    if (atParty || H(30) < 0.7) {
      // stacks stand on the party walls, where the hearths back onto each other
      const e = atParty || (H(31) < 0.5 ? -1 : 1), s = atParty ? e * (r.a - 0.3) : e * (r.a - 0.6 - H(32) * 1.5), P = L(s, (H(33) - 0.5) * 0.6);
      chimneys.push([P[0], P[1], ridgeZ + 1.9]);
      const ch = ridgeZ + 0.9 + H(34) * 0.8;
      const zb = ridgeZ - 1.6, hz = (ch - zb) / 2;
      M.stone.box(P[0], P[1], zb + hz, 0.42, 0.32, hz, u, v, 3.5, [st[0] * 0.95, st[1] * 0.92, st[2] * 0.9, 0.8 + tint[3] * 0.2]);
      M.stone.box(P[0], P[1], ch + 0.06, 0.5, 0.4, 0.06, u, v, 3.5, [0.7, 0.68, 0.66, 1]);
      for (let k = 0; k < 1 + Math.floor(H(35) * 2); k++) M.clay.box(P[0] + u[0] * (k - 0.5) * 0.3, P[1] + u[1] * (k - 0.5) * 0.3, ch + 0.25, 0.09, 0.09, 0.17, u, v, 0.5, [0.75, 0.5, 0.4, 1]);
    }
  });

  // ---- back yards: fenced with pales or post and rail, a woodpile against the house, a
  // trough; nothing is put on a road, a path or in a house ----
  const free = (x, y, pad = 0.3) => !onRoad(x, y, pad) && !onHouse(x, y, pad);
  const oakC = (k) => [0.62 + 0.25 * hash(k), 0.56 + 0.2 * hash(k), 0.5 + 0.16 * hash(k), 0.6 + 0.4 * hash(k * 1.7)];
  /// a fence along plan points A->B: pales (dense) or posts and two rails
  function fence(A, B, style, k0) {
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
      if (!free(P[0], P[1], 0.25)) { flush(x - step * 0.5); run = null; continue; }
      if (run === null) run = x;
      const z = hAt(...P), h = style === "pale" ? 1.05 + (hash(k0 + i * 1.3) - 0.5) * 0.16 : 1.15;
      const w = style === "pale" ? 0.045 : 0.075;
      M.oak.box(P[0], P[1], z + h / 2 - 0.05, w, style === "pale" ? 0.016 : 0.07, h / 2, ex, ey, 1.2, oakC(k0 + i));
    }
    flush(L);
  }
  for (const { r, hi, frontSide, H, u, v } of yardsTodo) {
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
  /// a two-wheeled cart, tipped onto its shafts
  function cart(Q, ex, k) {
    if (!free(Q[0], Q[1], 1.4)) return;
    const ey = [-ex[1], ex[0]], z = hAt(...Q), c = oakC(k + 9);
    M.oak.box(Q[0], Q[1], z + 0.78, 0.65, 0.95, 0.04, ex, ey, 1.2, c);                         // bed
    for (const sd of [-1, 1]) {
      const S = [Q[0] + ex[0] * sd * 0.68, Q[1] + ex[1] * sd * 0.68];
      M.oak.box(S[0], S[1], z + 0.95, 0.03, 0.95, 0.17, ex, ey, 1.2, c);                         // sides
      const W = [Q[0] + ex[0] * sd * 0.8, Q[1] + ex[1] * sd * 0.8];
      for (let a = 0; a < 8; a++) {                                                             // wheel rim as eight felloes
        const t = (a / 8) * Math.PI * 2, cy = Math.cos(t) * 0.55, cz = Math.sin(t) * 0.55;
        M.oak.box(W[0] + ey[0] * cy, W[1] + ey[1] * cy, z + 0.58 + cz, 0.04, 0.23, 0.05, ex, [ey[0] * Math.cos(t + Math.PI / 2) , ey[1] * Math.cos(t + Math.PI / 2)].map((q, i) => q || ey[i] * 1e-3), 1.2, c);
      }
      M.oak.box(W[0], W[1], z + 0.58, 0.05, 0.06, 0.55, ex, ey, 1.2, c);                         // spoke
      M.oak.box(W[0], W[1], z + 0.58, 0.05, 0.55, 0.05, ex, ey, 1.2, c);
      const F = [Q[0] + ex[0] * sd * 0.45 + ey[0] * 1.7, Q[1] + ex[1] * sd * 0.45 + ey[1] * 1.7];
      M.oak.box(F[0], F[1], z + 0.42, 0.035, 0.9, 0.035, ex, ey, 1.2, c);                        // shafts on the ground
    }
  }
  // a well where the lanes open out: a stone ring, posts, a roof
  {
    let best = null;
    for (let y = -40; y <= 40; y += 4) for (let x = -40; x <= 40; x += 4) if (free(x, y, 2.5) && onRoad(x, y, 4.5) && (!best || Math.hypot(x, y) < Math.hypot(...best))) best = [x, y];
    if (best) {
      const [wx, wy] = best, z = hAt(wx, wy), ex = [1, 0], ey = [0, 1];
      for (let a = 0; a < 10; a++) { const t = (a / 10) * Math.PI * 2, e2 = [Math.cos(t), Math.sin(t)];
        M.stone.box(wx + e2[0] * 0.75, wy + e2[1] * 0.75, z + 0.4, 0.16, 0.26, 0.42, e2, [-e2[1], e2[0]], 1.5, [0.85, 0.82, 0.78, 0.7]); }
      M.glass.box(wx, wy, z + 0.3, 0.6, 0.6, 0.01, ex, ey, 1, [1, 1, 1, 1]);
      for (const sd of [-1, 1]) M.oak.box(wx + sd * 0.85, wy, z + 1.2, 0.07, 0.07, 1.2, ex, ey, 1.2, oakC(5));
      M.oak.box(wx, wy, z + 1.75, 0.95, 0.05, 0.05, ex, ey, 1.2, oakC(6));
      for (const sd of [-1, 1]) qa(M.clay, [wx - 1.1, wy, z + 2.55], [wx + 1.1, wy, z + 2.55], [wx + 1.1, wy + sd * 0.85, z + 2.0], [wx - 1.1, wy + sd * 0.85, z + 2.0], [0, sd, 1], [0.8, 0.7, 0.62, 0.7], 4.0);
      wellAt = best;
    }
  }

  // ---- the town beyond the corner: each map house as a plain block with a steep gabled roof,
  // a row of dark windows; seen only through haze, it shares the near houses' draw calls ----
  far.forEach((w, fi) => {
    let r = rectOf(w, roofOf.get(w.g)); if (r.b > r.a) r = { ...r, u: [-r.u[1], r.u[0]], a: r.b, b: r.a };
    const H = (k) => hash(w.g * 0.31 + fi * 2.7 + k * 7.1), u = r.u, v = [-u[1], u[0]];
    const L = (s, t, z) => [r.c[0] + u[0] * s + v[0] * t, r.c[1] + u[1] * s + v[1] * t, z];
    const gs = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => hAt(...L(i * r.a, j * r.b, 0).slice(0, 2)));
    const g0 = Math.min(...gs) - 0.3, gT = Math.max(...gs), eave = gT + 3.0 + 2.4 * (H(1) < 0.35 ? 2 : 1) + (H(2) - 0.5) * 0.6;
    // big footprints (halls, later blocks) get a lower roof so they do not tower over the town
    const pitch = Math.tan((r.b > 6 ? 32 : 47 + 8 * H(3)) * Math.PI / 180), ridge = eave + r.b * pitch;
    const wm = H(4) < 0.3 ? M.stone : M.plaster, wc = wm === M.stone ? [0.9, 0.88, 0.84, H(5)] : [[0.86, 0.82, 0.74], [0.8, 0.78, 0.74], [0.9, 0.84, 0.72]][Math.floor(H(6) * 3)].concat(H(5));
    const rk = H(7) < 0.65 ? M.clay : M.slate, rc = rk === M.clay ? [0.8 + 0.2 * H(8), 0.76 + 0.16 * H(8), 0.7, H(9)] : [0.42, 0.42, 0.44, H(9)];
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
      s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vWp; varying vec3 vWn;").replace("#include <worldpos_vertex>", "#include <worldpos_vertex>\nvWp = (modelMatrix * vec4(transformed, 1.0)).xyz; vWn = normalize(mat3(modelMatrix) * objectNormal);");
      s.fragmentShader = s.fragmentShader
        .replace("#include <common>", `#include <common>
          varying vec3 vWp; varying vec3 vWn;
          float n3(vec3 p){ vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); float n = dot(i, vec3(1.0, 57.0, 113.0));
            vec4 a = fract(sin(vec4(n, n + 1.0, n + 57.0, n + 58.0)) * 43758.5453), b = fract(sin(vec4(n + 113.0, n + 114.0, n + 170.0, n + 171.0)) * 43758.5453);
            vec4 m = mix(a, b, f.z); vec2 m2 = mix(m.xy, m.zw, f.y); return mix(m2.x, m2.y, f.x); }`)
        .replace("#include <color_fragment>", `
          // vertex colour: tint (rgb) and age (a)
          diffuseColor.rgb *= vColor.rgb;
          float age = vColor.a;
          float big = n3(vWp * 0.21) * 0.6 + n3(vWp * 0.67) * 0.4;
          diffuseColor.rgb *= 0.84 + 0.3 * big;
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
          diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * ${name === "clay" ? "vec3(1.18, 0.9, 0.78)" : "vec3(0.8, 0.86, 0.95)"}, step(0.955, th));
          diffuseColor.rgb *= mix(1.0, ${name === "clay" ? "1.12" : "0.88"}, step(0.78, patchN) * 0.8);
          // lichen: pale and orange spots
          float lich = smoothstep(0.78, 0.86, n3(vWp * 5.3)) * smoothstep(0.4, 0.8, n3(vWp * 0.6 + 2.0));
          diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * ${name === "clay" ? "vec3(1.1, 1.05, 0.8)" : "vec3(1.15, 1.08, 0.75)"}, lich * 0.6);
          // moss on the north-facing slopes most
          float north = smoothstep(-0.05, -0.55, vWn.z);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.2, 0.22, 0.08), smoothstep(0.55, 0.85, n3(vWp * 1.3) * 0.6 + n3(vWp * 0.3) * 0.4 + north * 0.25) * (0.25 + 0.45 * north));` : ""}
          ${name === "clay" || name === "slate" || name === "thatch" ? `
          // moss and lichen on roofs: in the shade side and where water lingers
          float moss = smoothstep(0.62, 0.9, n3(vWp * 1.7) * 0.5 + n3(vWp * 0.35) * 0.5 + age * 0.25 - vWn.z * 0.0) * smoothstep(0.2, 0.9, 1.0 - vWn.x * 0.4);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.14, 0.15, 0.06), moss * ${name === "thatch" ? "0.25" : "0.45"});
          diffuseColor.rgb *= mix(1.0, 0.7, smoothstep(0.6, 0.95, n3(vWp * 0.9 + 3.0)) * age);
          // years of weather: colour bleached and browned, dark streaks running down the fall line
          float lum = dot(diffuseColor.rgb, vec3(0.3, 0.55, 0.15));
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(lum) * vec3(1.08, 0.97, 0.86), ${name === "clay" ? "0.42" : "0.2"});
          float streak = smoothstep(0.45, 0.85, n3(vec3(vWp.x * 2.6, vWp.y * 0.25, vWp.z * 2.6)));
          diffuseColor.rgb *= 1.0 - streak * (0.22 + 0.2 * age);` : ""}
          ${name === "stone" || name === "plaster" || name === "oak" ? `
          // rain streaks down the walls, grime low down
          float wst = smoothstep(0.5, 0.9, n3(vec3(vWp.x * 3.1, vWp.y * 0.18, vWp.z * 3.1)));
          diffuseColor.rgb *= 1.0 - wst * (0.12 + 0.18 * age);
          diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.72, 0.68, 0.6), smoothstep(0.55, 0.85, n3(vWp * 0.45 + 9.0)) * 0.5 * age);` : ""}`)
        .replace(/float damp = .*?\n/, "")
        // far off, the fine relief of the photo flattens out instead of shimmering; roofs undulate
        .replace("#include <normal_fragment_maps>", `#include <normal_fragment_maps>
          normal = normalize(mix(normal, nonPerturbedNormal, smoothstep(14.0, 70.0, length(vViewPosition)) * 0.65));
          ${name === "clay" || name === "slate" || name === "thatch" ? "normal = normalize(normal + 0.07 * (viewMatrix * vec4(n3(vWp * 0.55) - 0.5, 0.0, n3(vWp * 0.55 + 7.0) - 0.5, 0.0)).xyz);" : ""}`);
    };
    m.customProgramCacheKey = () => "house-" + name;
    return m;
  };
  mats.stone = mk("stone", art.stone);
  mats.plaster = mk("plaster", art.plaster);
  mats.oak = mk("oak", art.oak);
  mats.clay = mk("clay", art.clay);
  mats.slate = mk("slate", art.slate);
  mats.thatch = mk("thatch", art.thatch);
  mats.shutter = mk("shutter", art.shutter);
  mats.glass = new THREE.MeshStandardMaterial({ color: 0x0c0d10, roughness: 0.08, metalness: 0.0, envMapIntensity: 1.4 });
  let tris = 0;
  for (const [k, m] of Object.entries(M)) {
    if (!m.i.length) continue;
    const mesh = new THREE.Mesh(m.geometry(), mats[k]);
    mesh.castShadow = k !== "glass"; mesh.receiveShadow = true; mesh.name = "house-" + k;
    tris += m.i.length / 3;
    group.add(mesh);
  }
  return { group, update: () => false, stats: () => ({ houseTris: tris, houseUnits: rects.length }), rects, doors, chimneys, glass: mats.glass };
}
