// The edge of the territory, as pass five built it (town.js): a thick stone curtain wall along the
// play area's line (a rounded square, or the scene's own boundary), with a wall-walk behind a
// crenellated parapet, round towers at the corners and every 70 m or so, and a gatehouse wherever
// a real road of the map crosses the line. Past the wall the ground falls away in rough cliffs
// (town.js terrain) to wild country far below (wild.js): fields, hedgerows, woods and streams.
//
// The wall is built here as geometry in the houses' own meshes (houses.js Mesh), so it is the same
// photographed, hex-tiled stone as the houses, damp and moss at its foot, lit by the same sun,
// shadows and computed light, and costs no draw call of its own. Its masses go to the light bake
// and to street view's collision as boxes: nobody walks through it; a gate opens onto the cliff
// edge, which a barrier closes.
import * as THREE from "three";
import { edgeDist } from "../town.js";
import { buildWild } from "./wild.js";
import { loadSet } from "./ground.js";
import { HEX_GLSL } from "./hex.js";

const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
/// Pass five's sizes: wall 12 m high and 4.4 m thick, towers of 5.4 m radius about every 72 m,
/// gate towers of 4.6 m, a gate's gap half as long as the road is wide plus 4.5 m.
export const WALL = { H: 12, TH: 4.4, EVERY: 72, TR: 5.4, GR: 4.6 };

function segDist(px, py, ax, ay, bx, by) {
  const vx = bx - ax, vy = by - ay, L = vx * vx + vy * vy || 1, t = Math.max(0, Math.min(1, ((px - ax) * vx + (py - ay) * vy) / L));
  return Math.hypot(px - ax - vx * t, py - ay - vy * t);
}
/// The wall's direction (unit, counter-clockwise) and outward normal at the point of the line nearest x, y.
function frameAt(area, x, y) {
  let bd = 1e9, dir = [1, 0];
  for (let i = 0; i < area.length; i++) {
    const a = area[i], b = area[(i + 1) % area.length], d = segDist(x, y, ...a, ...b);
    if (d < bd) { bd = d; const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; dir = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]; }
  }
  return { dir, n: [dir[1], -dir[0]] };
}

/// Gates where real roads (not footpaths) cross the line: a few, well apart, the widest first.
export function gatesOf(lines, area) {
  const ins = (x, y) => edgeDist(area, x, y) > 0, gates = [];
  for (const l of lines) {
    if (l.k === "trail") continue;
    for (let i = 0; i < l.p.length - 1; i++) {
      const [ax, ay] = l.p[i], [bx, by] = l.p[i + 1];
      if (ins(ax, ay) === ins(bx, by)) continue;
      let lo = 0, hi = 1;
      for (let k = 0; k < 20; k++) { const m = (lo + hi) / 2; if (ins(ax + (bx - ax) * m, ay + (by - ay) * m) === ins(ax, ay)) lo = m; else hi = m; }
      const x = ax + (bx - ax) * lo, y = ay + (by - ay) * lo;
      if (gates.every((g) => Math.hypot(g.x - x, g.y - y) > 140)) gates.push({ x, y, w: l.w, score: l.w + (l.k === "main" ? 10 : 0) });
    }
  }
  gates.sort((a, b) => b.score - a.score); gates.length = Math.min(gates.length, 4);
  for (const g of gates) { Object.assign(g, frameAt(area, g.x, g.y)); g.half = g.w / 2 + 4.5; g.p = Math.max(2.1, g.w / 2 + 0.5); }
  return gates;
}

/// The map's lines cut at the wall: through a gate a road runs out to just past the wall's outer
/// face (where the barrier on the cliff edge stops it); anywhere else it ends at the wall's foot.
export function clipLines(lines, area, gates) {
  const lim = (x, y) => (gates.some((g) => Math.hypot(g.x - x, g.y - y) < g.half + 4) ? -7.5 : 6);
  const ok = (x, y) => edgeDist(area, x, y) > lim(x, y), out = [];
  for (const l of lines) {
    let run = [];
    const flush = () => { let L = 0; for (let i = 1; i < run.length; i++) L += Math.hypot(run[i][0] - run[i - 1][0], run[i][1] - run[i - 1][1]); if (run.length > 1 && L > 3) out.push({ ...l, p: run }); run = []; };
    for (let i = 0; i < l.p.length; i++) {
      const p = l.p[i], inn = ok(...p);
      if (i) {
        const q = l.p[i - 1], qin = ok(...q);
        if (inn !== qin) {
          let lo = 0, hi = 1;
          for (let k = 0; k < 18; k++) { const m = (lo + hi) / 2; if (ok(q[0] + (p[0] - q[0]) * m, q[1] + (p[1] - q[1]) * m) === qin) lo = m; else hi = m; }
          const t = qin ? lo : hi, c = [q[0] + (p[0] - q[0]) * t, q[1] + (p[1] - q[1]) * t];
          run.push(c); if (qin) flush();
        }
      }
      if (inn) run.push(p);
    }
    flush();
  }
  return out;
}

/// Masonry in the houses' meshes M: curtain runs, round towers, gatehouses (the territory's wall
/// and the castles, castles.js). Every mass it builds goes into boxes (the bake, collision).
export function masonry(M, { hAt, phone, boxes = [], towers = [], tekton = false }) {
  const S = M.stone, dark = [0.12, 0.11, 0.1, 1];
  const tintOf = (s) => { const h = hash(Math.floor(s / 23) * 3.1), k = 0.86 + 0.2 * h; return [k * 0.98, k * 0.95, k * 0.9, 0.45 + 0.5 * hash(Math.floor(s / 17) * 1.7)]; };
  // ---- the curtain: faces, wall-walk, parapet and merlons, segment by segment ----
  /// A run of curtain along pts (outside to the right of the way it runs), H high, TH thick.
  function curtain(pts, { closed = true, H = WALL.H, TH = WALL.TH, skip = () => false, gIn: gI = null, talus = 2.5 } = {}) {
  const N = pts.length, gIn = gI || ((x, y, n) => hAt(x - n[0] * (TH / 2 + 0.6), y - n[1] * (TH / 2 + 0.6)));
  let along = 0;
  for (let i = 0; i < (closed ? N : N - 1); i++) {
    const a = pts[i], b = pts[(i + 1) % N], L = Math.hypot(b[0] - a[0], b[1] - a[1]);
    if (L < 0.01) continue;
    const ex = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n = [ex[1], -ex[0]], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
    const s0 = along; along += L;
    if (skip(mx, my)) continue;
    const ga = gIn(...a, n), gb = gIn(...b, n), ta = ga + H, tb = gb + H, g0 = Math.min(ga, gb);
    S.cb = g0;
    const col = tintOf(s0), P = (p, o, z) => [p[0] + n[0] * o, p[1] + n[1] * o, z];
    const uS = (s) => s / 3.5, o1 = TH / 2, oi = -TH / 2;
    const qf = (A, B, C, D, nn, u0, u1, v0, v1, c = col) => S.quad(A, B, C, D, nn, [[u0, v0], [u1, v0], [u1, v1], [u0, v1]], c);
    const nO = [n[0], n[1], 0], nI = [-n[0], -n[1], 0];
    // outer face: a battered plinth (talus) at the foot, the face, a string course under the parapet
    const bA = Math.min(ga, hAt(...P(a, o1 + 1.2, 0).slice(0, 2))) - talus, bB = Math.min(gb, hAt(...P(b, o1 + 1.2, 0).slice(0, 2))) - talus;
    qf(P(a, o1 + 0.9, bA), P(b, o1 + 0.9, bB), P(b, o1, gb + 3.2), P(a, o1, ga + 3.2), [n[0] * 0.96, n[1] * 0.96, 0.28], uS(s0), uS(s0 + L), bA / 3.5, (ga + 3.2) / 3.5);
    qf(P(a, o1, ga + 3.2), P(b, o1, gb + 3.2), P(b, o1, tb + 1.3), P(a, o1, ta + 1.3), nO, uS(s0), uS(s0 + L), (ga + 3.2) / 3.5, (ta + 1.3) / 3.5);
    S.box(...P([mx, my], o1 + 0.12, (ta + tb) / 2 - 0.15), L / 2 + 0.02, 0.16, 0.17, ex, n, 3.5, [col[0] * 1.08, col[1] * 1.06, col[2] * 1.02, 0.3]);
    // inner face and the wall-walk
    qf(P(b, oi, gb - 0.6), P(a, oi, ga - 0.6), P(a, oi, ta + 0.9), P(b, oi, tb + 0.9), nI, uS(s0 + L), uS(s0), (ga - 0.6) / 3.5, (ta + 0.9) / 3.5, [col[0] * 0.97, col[1] * 0.97, col[2] * 0.97, col[3]]);
    qf(P(a, oi + 0.5, ta), P(b, oi + 0.5, tb), P(b, o1 - 0.65, tb), P(a, o1 - 0.65, ta), [0, 0, 1], uS(s0), uS(s0 + L), 0, (TH - 1.15) / 3.5, [0.8, 0.78, 0.74, 0.8]);
    // the low rear parapet and its coping, the parapet's back face
    qf(P(a, oi + 0.5, ta), P(b, oi + 0.5, tb), P(b, oi + 0.5, tb + 0.9), P(a, oi + 0.5, ta + 0.9), nO, uS(s0), uS(s0 + L), ta / 3.5, (ta + 0.9) / 3.5);
    qf(P(a, oi, ta + 0.9), P(b, oi, tb + 0.9), P(b, oi + 0.5, tb + 0.9), P(a, oi + 0.5, ta + 0.9), [0, 0, 1], uS(s0), uS(s0 + L), 0, 0.15, [0.95, 0.93, 0.9, 0.5]);
    qf(P(a, o1 - 0.65, ta), P(b, o1 - 0.65, tb), P(b, o1 - 0.65, tb + 1.3), P(a, o1 - 0.65, ta + 1.3), nI, uS(s0), uS(s0 + L), ta / 3.5, (ta + 1.3) / 3.5);
    qf(P(a, o1 - 0.65, ta + 1.3), P(b, o1 - 0.65, tb + 1.3), P(b, o1, tb + 1.3), P(a, o1, ta + 1.3), [0, 0, 1], uS(s0), uS(s0 + L), 0, 0.19, [0.95, 0.93, 0.9, 0.5]);
    // merlons on the parapet, each its own stone, every 2.4 m along the whole line
    for (let s = Math.ceil(s0 / 2.4) * 2.4; s < s0 + L - 0.01; s += 2.4) {
      const f = (s - s0) / L, c = [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f], z = ta + (tb - ta) * f + 1.3, hk = hash(s * 0.37);
      S.box(...P(c, o1 - 0.33, z + 0.6), 0.62, 0.33, 0.6 + (hk - 0.5) * 0.06, ex, n, 3.5, [col[0] * (0.94 + 0.12 * hk), col[1] * (0.94 + 0.12 * hk), col[2] * (0.93 + 0.1 * hk), col[3]]);
      if (hk < 0.3) S.quad(P([c[0] - ex[0] * 0.07, c[1] - ex[1] * 0.07], o1 + 0.015, z + 0.3), P([c[0] + ex[0] * 0.07, c[1] + ex[1] * 0.07], o1 + 0.015, z + 0.3), P([c[0] + ex[0] * 0.07, c[1] + ex[1] * 0.07], o1 + 0.015, z + 1.0), P([c[0] - ex[0] * 0.07, c[1] - ex[1] * 0.07], o1 + 0.015, z + 1.0), nO, [[0, 0], [0.04, 0], [0.04, 0.2], [0, 0.2]], dark);   // an arrow slit
    }
    // putlog holes left by the builders' scaffold, in rows on both faces
    if (hash(s0 * 0.11) < 0.5) for (const z of [ga + 4.6, ga + 8.4]) for (const o of [o1 + 0.012, oi - 0.012]) {
      const c = [mx + ex[0] * (hash(s0 + z) - 0.5) * L * 0.6, my + ex[1] * (hash(s0 + z) - 0.5) * L * 0.6];
      S.quad(P([c[0] - ex[0] * 0.13, c[1] - ex[1] * 0.13], o, z), P([c[0] + ex[0] * 0.13, c[1] + ex[1] * 0.13], o, z), P([c[0] + ex[0] * 0.13, c[1] + ex[1] * 0.13], o, z + 0.24), P([c[0] - ex[0] * 0.13, c[1] - ex[1] * 0.13], o, z + 0.24), o > 0 ? nO : nI, [[0, 0], [0.07, 0], [0.07, 0.07], [0, 0.07]], dark);
    }
    boxes.push({ c: [mx, my], u: ex, a: L / 2 + 0.15, b: TH / 2, eave: Math.max(ta, tb) + 1.3, ridge: Math.max(ta, tb) + 1.3, alb: 0.35, wall: true });
  }
  }
  // ---- a round tower: battered foot, corbelled and crenellated top, a cone or a lead flat ----
  const sides = phone ? 16 : 20;
  function round(x, y, r, z0, top, o = {}) {
    if (tekton) {
      // A sloping square bastion whose flanks follow the curtain.
      const n = o.normal, e = [-n[1], n[0]], h = top-z0;
      const P=(a,b,z)=>[x+a*e[0]+b*n[0],y+a*e[1]+b*n[1],z];
      const pale=[1,.9,.77,.58];
      S.cb = o.cb;
      for (let side=0;side<4;side++) {
        const s=side%2 ? -1 : 1, w=r*.81;
        const at=(u,v,z)=>side<2 ? P(u,s*v,z) : P(s*v,u,z);
        const d=side<2 ? n : e;
        const normal=new THREE.Vector3(d[0]*s,d[1]*s,(r-w)/h).normalize().toArray();
        S.oquad(at(-r,r,z0),at(r,r,z0),at(w,w,top),at(-w,w,top),normal,
          [[0,0],[r/2,0],[r/2,h/4],[0,h/4]],pale);
        for(let i=-2;i<=2;i++) S.box(...at(i*r*.33,w-.32,top+.94),r*.097,.38,.74,
          side<2?e:n,d,3,pale);
      }
      S.box(x,y,top,.85*r,.85*r,.27,e,n,3.6,pale,false);
      S.box(x,y,top-.58,.84*r,.84*r,.11,e,n,3.6,pale);
      if(o.gate) {
        M.oak.box(x,y,top+2.75,.065,.065,2.8,e,n,2,dark);
        M.linen.box(...P(1.25,0,top+4.68),1.26,.025,.83,e,n,2,[.38,.034,.017,.5],false);
      }
      boxes.push({c:[x,y],u:e,a:r,b:r,eave:top+1.3,ridge:top+1.3,alb:.42,wall:true});
      return;
    }
    S.cb = o.cb ?? z0 + 2;
    const k = hash(x * 0.13 + y * 0.71), col = [0.9 + 0.08 * k, 0.87 + 0.08 * k, 0.82 + 0.07 * k, 0.5 + 0.4 * hash(k * 9)];
    const ring = (rr, z, i) => { const a = (i / sides) * Math.PI * 2; return [x + Math.cos(a) * rr, y + Math.sin(a) * rr, z]; };
    const band = (r0, r1, za, zb, c = col, tile = 3.5) => {
      for (let i = 0; i < sides; i++) {
        const am = ((i + 0.5) / sides) * Math.PI * 2, nn = [Math.cos(am), Math.sin(am), (r0 - r1) / Math.max(0.1, zb - za)];
        const u0 = (i / sides) * 2 * Math.PI * r1 / tile, u1 = ((i + 1) / sides) * 2 * Math.PI * r1 / tile;
        S.quad(ring(r0, za, i), ring(r0, za, i + 1), ring(r1, zb, i + 1), ring(r1, zb, i), nn, [[u0, za / tile], [u1, za / tile], [u1, zb / tile], [u0, zb / tile]], c);
      }
    };
    band(r + 0.9, r, z0, z0 + 4.5);
    band(r, r, z0 + 4.5, top - 1.4);
    // corbels carrying the parapet out over the face
    for (let i = 0; i < sides; i++) { const a = ((i + 0.5) / sides) * Math.PI * 2, c = [Math.cos(a), Math.sin(a)];
      S.box(x + c[0] * (r + 0.2), y + c[1] * (r + 0.2), top - 1.65, 0.22, 0.25, 0.28, [-c[1], c[0]], c, 3.5, [col[0] * 0.92, col[1] * 0.92, col[2] * 0.92, col[3]]); }
    band(r + 0.42, r + 0.42, top - 1.4, top);
    // parapet top and its back, the floor inside
    for (let i = 0; i < sides; i++) {
      S.quad(ring(r + 0.42, top, i), ring(r + 0.42, top, i + 1), ring(r - 0.2, top, i + 1), ring(r - 0.2, top, i), [0, 0, 1], [[0, 0], [1, 0], [1, 0.2], [0, 0.2]], [0.95, 0.93, 0.9, 0.5]);
      const am = ((i + 0.5) / sides) * Math.PI * 2;
      S.quad(ring(r - 0.2, top - 1.1, i), ring(r - 0.2, top - 1.1, i + 1), ring(r - 0.2, top, i + 1), ring(r - 0.2, top, i), [-Math.cos(am), -Math.sin(am), 0], [[0, 0], [1, 0], [1, 0.3], [0, 0.3]], col);
    }
    for (let i = 0; i < sides; i += 2) {
      const a = ((i + 0.5) / sides) * Math.PI * 2, c = [Math.cos(a), Math.sin(a)], w = Math.PI * (r + 0.1) / sides * 0.95;
      S.box(x + c[0] * (r + 0.1), y + c[1] * (r + 0.1), top + 0.6, w, 0.31, 0.6, [-c[1], c[0]], c, 3.5, col);
    }
    // arrow slits up the face
    for (const [z, a0] of o.slits || []) {
      const a = a0, c = [Math.cos(a), Math.sin(a)], t = [-c[1], c[0]], q = (dt, zz) => [x + c[0] * (r + 0.02) + t[0] * dt, y + c[1] * (r + 0.02) + t[1] * dt, zz];
      S.quad(q(-0.09, z), q(0.09, z), q(0.09, z + 1.5), q(-0.09, z + 1.5), [c[0], c[1], 0], [[0, 0], [0.05, 0], [0.05, 0.4], [0, 0.4]], dark);
      S.box(x + c[0] * (r + 0.04), y + c[1] * (r + 0.04), z - 0.06, 0.3, 0.06, 0.06, t, c, 3.5, [0.95, 0.93, 0.9, 0.4]);
    }
    if (o.cone) {
      const h = o.cone, tip = [x, y, top - 0.6 + h], rc = r + 0.15;
      const sl = o.lead ? M.slate : M.slate, rt = [0.3 + 0.05 * k, 0.3 + 0.04 * k, 0.32 + 0.04 * k, 0.6];
      sl.cb = top;
      for (let i = 0; i < sides; i++) {
        const a = ring(rc, top - 0.6, i), b = ring(rc, top - 0.6, i + 1), am = ((i + 0.5) / sides) * Math.PI * 2, sn = rc / Math.hypot(rc, h);
        const L = Math.hypot(rc, h) / 6;
        sl.tri(a, b, tip, [Math.cos(am) * (h / Math.hypot(rc, h)), Math.sin(am) * (h / Math.hypot(rc, h)), sn], [[(i / sides) * 4, 0], [((i + 1) / sides) * 4, 0], [((i + 0.5) / sides) * 4, L]], rt);
      }
      M.oak.box(x, y, tip[2] + 0.9, 0.05, 0.05, 1.0, [1, 0], [0, 1], 1.2, [0.3, 0.27, 0.24, 1]);   // the finial
    } else {
      // a lead flat inside the parapet, sloping to its spouts
      M.slate.cb = top;
      for (let i = 0; i < sides; i++) M.slate.tri(ring(r - 0.2, top - 1.05, i), ring(r - 0.2, top - 1.05, i + 1), [x, y, top - 0.85], [0, 0, 1], [[0, 0], [1, 0], [0.5, 1]], [0.42, 0.43, 0.45, 0.7]);
    }
    boxes.push({ c: [x, y], u: [1, 0], a: r * 0.92, b: r * 0.92, eave: top + 1.2, ridge: top + (o.cone ? o.cone * 0.6 : 1.2), alb: 0.35, wall: true });
  }
  // ---- gatehouses: a deep block over a vaulted passage, flanked by two round towers, the gate
  // leaves standing open; outside, the road comes to the cliff edge, closed by a barrier ----
  /// A gatehouse at x, y across the wall (along e, outward n): A long each way, a passage p wide
  /// each way, flanked by round towers of radius tr; barrier: a fence on the cliff edge outside.
  function gateHouse({ x, y, dir: e, n, half: A, p }, { TH = WALL.TH, H = WALL.H, tr = WALL.GR, g = null, va = 4.6, vh = 6.0, barrier = true, cone = 7, proj = 2.4, towerOut = null } = {}) {
    const B = TH / 2 + proj, top = (g ??= hAt(x - n[0] * (TH / 2 + 0.6), y - n[1] * (TH / 2 + 0.6))) + H + 5.5;
    const P = (s, t, z) => [x + e[0] * s + n[0] * t, y + e[1] * s + n[1] * t, z];
    const col = [0.9, 0.87, 0.82, 0.6], dk = (k) => [col[0] * k, col[1] * k, col[2] * k, col[3]];
    S.cb = g;
    const qf = (a, b, c, d, nn, c2 = col) => { const w = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]), h = Math.hypot(d[0] - a[0], d[1] - a[1], d[2] - a[2]); S.quad(a, b, c, d, nn, [[0, a[2] / 3.5], [w / 3.5, a[2] / 3.5], [w / 3.5, a[2] / 3.5 + h / 3.5], [0, a[2] / 3.5 + h / 3.5]], c2); };
    const zb = g - 2.5;
    for (const sd of [1, -1]) {
      const nn = [n[0] * sd, n[1] * sd, 0], t = B * sd;
      // the face, with its pointed arch: left and right of the opening, the spandrels, above it
      qf(P(-A, t, zb), P(-p, t, zb), P(-p, t, top), P(-A, t, top), nn);
      qf(P(p, t, zb), P(A, t, zb), P(A, t, top), P(p, t, top), nn);
      qf(P(-p, t, vh + g), P(p, t, vh + g), P(p, t, top), P(-p, t, top), nn);
      S.tri(P(-p, t, va + g), P(0, t, vh + g), P(-p, t, vh + g), nn, [[0, 0], [p / 3.5, 0.4], [0, 0.4]], col);
      S.tri(P(p, t, va + g), P(p, t, vh + g), P(0, t, vh + g), nn, [[0, 0], [0, 0.4], [p / 3.5, 0.4]], col);
      // the arch's voussoirs, a ring of dressed stone
      for (let k = 0; k < 7; k++) {
        const f0 = k / 7, f1 = (k + 1) / 7, side = k < 3.5 ? -1 : 1;
        const pa = (f) => (f < 0.5 ? [-p + p * f * 2, va + (vh - va) * f * 2] : [p * (f - 0.5) * 2, vh - (vh - va) * (f - 0.5) * 2]);
        const [s0, z0] = pa(f0), [s1, z1] = pa(f1);
        S.quad(P(s0, t + sd * 0.03, g + z0), P(s1, t + sd * 0.03, g + z1), P(s1, t + sd * 0.03, g + z1 + 0.55), P(s0, t + sd * 0.03, g + z0 + 0.55), nn, [[0, 0], [0.3, 0], [0.3, 0.15], [0, 0.15]], [1.02, 1.0, 0.96, 0.35]); void side;
      }
      // machicolations: corbels carrying the parapet out over the gate
      for (let s = -A + 0.6; s < A - 0.3; s += 1.3) S.box(...P(s, t + sd * 0.25, top - 1.7), 0.2, 0.28, 0.3, e, n, 3.5, dk(0.92));
      S.box(...P(0, t + sd * 0.3, top - 0.7), A + 0.3, 0.32, 0.7, e, n, 3.5, col);
      for (let s = -A + 0.7; s < A; s += 2.4) S.box(...P(s, t + sd * 0.3, top + 0.6), 0.62, 0.32, 0.6, e, n, 3.5, col);
    }
    for (const sd of [1, -1]) qf(P(A * sd, -B, zb), P(A * sd, B, zb), P(A * sd, B, top), P(A * sd, -B, top), [e[0] * sd, e[1] * sd, 0]);
    // the roof of the block: a lead flat inside the parapet
    qf(P(-A, -B, top), P(A, -B, top), P(A, B, top), P(-A, B, top), [0, 0, 1], [0.7, 0.68, 0.65, 0.8]);
    // the passage: side walls dark inside, a pointed vault over it, darker toward the middle
    for (const sd of [1, -1]) {
      const nn = [-e[0] * sd, -e[1] * sd, 0], s = p * sd;
      qf(P(s, -B, g - 0.3), P(s, 0, g - 0.3), P(s, 0, g + va), P(s, -B, g + va), nn, dk(0.42));
      qf(P(s, 0, g - 0.3), P(s, B, g - 0.3), P(s, B, g + va), P(s, 0, g + va), nn, dk(0.42));
      for (const [t0, t1] of [[-B, 0], [0, B]]) S.quad(P(s, t0, g + va), P(s, t1, g + va), P(0, t1, g + vh), P(0, t0, g + vh), [-e[0] * sd * 0.7, -e[1] * sd * 0.7, -0.7], [[0, 0], [1, 0], [1, 0.6], [0, 0.6]], dk(0.28));
    }
    // the gate leaves, open against the passage walls at the inner end; the portcullis raised
    for (const sd of [1, -1]) M.shutter.box(...P(sd * (p - 0.12), -B + 0.3 + p / 2, g + va / 2), 0.07, p / 2, va / 2, e, n, 1.0, [0.55, 0.45, 0.36, 1]);
    for (let s = -p + 0.2; s < p; s += 0.42) M.oak.box(...P(s, B - 0.7, g + va - 0.35), 0.05, 0.05, 0.4, e, n, 1.2, [0.25, 0.22, 0.2, 1]);
    M.oak.box(...P(0, B - 0.7, g + va - 0.75), p, 0.06, 0.05, e, n, 1.2, [0.25, 0.22, 0.2, 1]);
    for (const sd of [1, -1]) {
      const s = sd * (A - p) / 2 + sd * p;
      boxes.push({ c: P(s, 0, 0).slice(0, 2), u: e, a: (A - p) / 2, b: B, eave: top + 1.2, ridge: top + 1.2, alb: 0.35, wall: true });
      const to = towerOut ?? tr * 0.33, tx = x + e[0] * sd * (A + tr * 0.43) + n[0] * to, ty = y + e[1] * sd * (A + tr * 0.43) + n[1] * to;
      round(tx, ty, tr, Math.min(g, hAt(tx + n[0] * (tr + 1), ty + n[1] * (tr + 1))) - 2.5, top + 3, { cb: g, normal:n, gate:true, cone: sd > 0 ? cone : 0, slits: [[g + 4, Math.atan2(n[1], n[0])], [g + 10, Math.atan2(n[1], n[0]) + 0.5 * sd]] });
      towers.push([tx, ty]);
    }
    if (!barrier) return;
    // outside: the barrier where the road meets the cliff edge, and a few big stones
    const tb = B + 2.2, gb = hAt(...P(0, tb, 0).slice(0, 2));
    M.oak.cb = gb;
    for (let s = -p - 1.5; s <= p + 1.6; s += (2 * p + 3) / 4) M.oak.box(...P(s, tb, gb + 0.55), 0.1, 0.1, 0.75, e, n, 1.2, [0.4, 0.34, 0.28, 0.9]);
    for (const z of [0.55, 1.05]) M.oak.box(...P(0, tb + 0.12, gb + z), p + 1.6, 0.06, 0.08, e, n, 1.2, [0.48, 0.4, 0.32, 0.9]);
    for (let k = 0; k < 3; k++) {
      const s = (k - 1) * (p + 2.4), q = P(s, tb + 0.9 + hash(k + x) * 0.6, 0), sz = 0.5 + hash(k * 3 + y) * 0.35, gq = hAt(q[0], q[1]);
      const ex2 = [Math.cos(k * 1.9 + x), Math.sin(k * 1.9 + x)];
      S.cb = gq - 0.2;
      S.obox([q[0], q[1], gq + sz * 0.45], [ex2[0] * sz * 1.2, ex2[1] * sz * 1.2, 0.08], [-ex2[1] * sz, ex2[0] * sz, -0.05], [0.1, -0.05, sz * 0.62], 3.5, [0.8, 0.78, 0.74, 0.9]);
    }
    boxes.push({ c: P(0, tb + 0.4, 0).slice(0, 2), u: e, a: p + 3.5, b: 0.9, eave: gb + 1.2, ridge: gb + 1.2, alb: 0.3, wall: true });
  }
  return { curtain, round, gateHouse, boxes, towers, S: () => M.stone };
}

/// The wall, its towers and gatehouses, built into the houses' meshes M (houses.js Mesh: stone,
/// slate, oak, shutter, glass). Returns the boxes it stands in (for the bake and collision).
export function buildWall({ M, area, gates, hAt, phone, tekton = false }) {
  const { H, TH, EVERY, TR } = WALL, boxes = [], towers = [];
  const K = masonry(M, { hAt, phone, boxes, towers, tekton }), { round } = K;
  const n0 = area.length, pts = [];
  for (let i = 0; i < n0; i++) {
    const a = area[i], b = area[(i + 1) % n0], L = Math.hypot(b[0] - a[0], b[1] - a[1]), k = Math.max(1, Math.round(L / 4));
    for (let j = 0; j < k; j++) pts.push([a[0] + ((b[0] - a[0]) * j) / k, a[1] + ((b[1] - a[1]) * j) / k]);
  }
  const N = pts.length, gIn = (x, y, n) => hAt(x - n[0] * (TH / 2 + 0.6), y - n[1] * (TH / 2 + 0.6)), S = M.stone;
  const gateAt = (x, y) => gates.find((g) => Math.abs((x - g.x) * g.dir[0] + (y - g.y) * g.dir[1]) < g.half && Math.abs((x - g.x) * g.n[0] + (y - g.y) * g.n[1]) < 12);
  // ---- towers: at the corners (where the line turns most), then along the runs ----
  const turnAt = (i) => {
    const p = pts[(i - 3 + N) % N], c = pts[i], q = pts[(i + 3) % N];
    let t = Math.atan2(q[1] - c[1], q[0] - c[0]) - Math.atan2(c[1] - p[1], c[0] - p[0]);
    while (t > Math.PI) t -= 2 * Math.PI; while (t < -Math.PI) t += 2 * Math.PI; return Math.abs(t);
  };
  const tw = [];
  const free = (x, y, d) => tw.every((t) => Math.hypot(t[0] - x, t[1] - y) > d) && gates.every((g) => Math.hypot(g.x - x, g.y - y) > g.half + 22);
  const byTurn = pts.map((p, i) => [turnAt(i), i]).sort((a, b) => b[0] - a[0]);
  for (const [t, i] of byTurn) { if (t < 0.12) break; if (free(...pts[i], EVERY * 0.8)) tw.push([...pts[i], i]); }
  let since = EVERY;
  for (let i = 0; i < N * 2; i++) {
    const k = i % N, p = pts[k], q = pts[(k + 1) % N]; since += Math.hypot(q[0] - p[0], q[1] - p[1]);
    if (tw.some((t) => t[2] === k)) since = 0;
    if (since > EVERY && free(...p, EVERY * 0.72)) { tw.push([...p, k]); since = 0; }
  }

  K.curtain(pts, { skip: gateAt });
  if (tekton) for (const [x,y] of area) {
    if (gateAt(x,y) || tw.some(([a,b])=>Math.hypot(x-a,y-b)<TR)) continue;
    const {dir,n}=frameAt(area,x,y), g=gIn(x,y,n);
    S.cb=g;
    S.box(x,y,g+H*.5-1.23,1.66,TH*.62,H*.5+2.6,dir,n,3.8,[.92,.86,.74,.57]);
  }

  for (const [x, y] of tw) {
    const { n } = frameAt(area, x, y), cx = x + n[0] * 2, cy = y + n[1] * 2, g = gIn(x, y, n);
    const top = g + H + 6 + hash(x * 0.3) * 4, out = Math.atan2(n[1], n[0]);
    round(cx, cy, TR, hAt(cx + n[0] * (TR + 1), cy + n[1] * (TR + 1)) - 2.5, top, { cb: g, normal:n, cone: hash(y * 0.7) < 0.4 ? 8 + hash(x) * 3 : 0, slits: [[g + 4, out], [g + 9, out + 0.7], [g + 9, out - 0.7], [g + 14, out]] });
    towers.push([cx, cy]);
    // steps up to the wall-walk beside every other tower, against the inner face
    if (hash(x * 1.7 + y) < 0.5) {
      const { dir } = frameAt(area, x, y), sd = hash(x + 3.1 * y) < 0.5 ? 1 : -1;
      S.cb = g;
      for (let k = 0; k < 14; k++) {
        const s = sd * (TR + 2 + k * 0.62), z = g + (k + 1) * (H / 14);
        S.box(x + dir[0] * s - n[0] * (TH / 2 + 0.75), y + dir[1] * s - n[1] * (TH / 2 + 0.75), (z + g - 0.4) / 2, 0.31, 0.75, (z - g + 0.4) / 2, dir, n, 3.5, [0.88, 0.85, 0.8, 0.55]);
      }
      const c = [x + dir[0] * sd * (TR + 6.3) - n[0] * (TH / 2 + 0.75), y + dir[1] * sd * (TR + 6.3) - n[1] * (TH / 2 + 0.75)];
      boxes.push({ c, u: dir, a: 4.4, b: 0.8, eave: g + H * 0.5, ridge: g + H * 0.5, alb: 0.35, wall: true });
    }
  }

  for (const gt of gates) K.gateHouse(gt);
  return { boxes, towers, gates };
}

/// The land past the wall: the cliff faces from the wall's foot down, and the wild country.
export async function buildEdge({ area, hAt, phone, U, base, gates }) {
  const group = new THREE.Group(); group.name = "edge";
  const [stone, grass] = await Promise.all([loadSet(base, "stone"), loadSet(base, "grass")]);
  // ---- the cliffs: rows out from the line along its outward normal, sinking with the terrain ----
  const step = phone ? 3.5 : 2.5, pts = [], nrm = [], arc = [];
  const n0 = area.length;
  let s = 0;
  for (let i = 0; i < n0; i++) {
    const a = area[i], b = area[(i + 1) % n0], L = Math.hypot(b[0] - a[0], b[1] - a[1]), k = Math.max(1, Math.round(L / step));
    for (let j = 0; j < k; j++) { pts.push([a[0] + ((b[0] - a[0]) * j) / k, a[1] + ((b[1] - a[1]) * j) / k]); arc.push(s + (L * j) / k); }
    s += L;
  }
  const N = pts.length;
  for (let i = 0; i < N; i++) {
    const p = pts[(i - 2 + N) % N], q = pts[(i + 2) % N], dx = q[0] - p[0], dy = q[1] - p[1], L = Math.hypot(dx, dy) || 1;
    nrm.push([dy / L, -dx / L]);
  }
  const rows = [3.2, 4.4, 5.8, 7.4, 9.4, 11.8, 14.6, 18, 22, 27, 33, 40, 48, 58, 70, 85, 104, 128, 160, 200];
  const R = rows.length, pos = new Float32Array(N * R * 3), uv = new Float32Array(N * R * 2), idx = [];
  for (let j = 0; j < R; j++) for (let i = 0; i < N; i++) {
    const o = rows[j], x = pts[i][0] + nrm[i][0] * o, y = pts[i][1] + nrm[i][1] * o, z = hAt(x, y) - 0.14, k = j * N + i;
    pos[3 * k] = x; pos[3 * k + 1] = z; pos[3 * k + 2] = -y; uv[2 * k] = arc[i] / 7; uv[2 * k + 1] = (z + o * 0.5) / 7;
  }
  for (let j = 0; j < R - 1; j++) for (let i = 0; i < N; i++) { const a = j * N + i, b = j * N + (i + 1) % N, c = a + N, d = b + N; idx.push(a, c, b, b, c, d); }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3)); geo.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
  geo.setIndex(idx); geo.computeVertexNormals(); geo.computeBoundingSphere();
  const top = hAt(0, 0);
  const mat = new THREE.MeshStandardMaterial({ map: stone.c, normalMap: stone.n, roughness: 0.95, metalness: 0 });
  mat.normalScale.set(1.4, 1.4);
  mat.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, { tGrassC: { value: grass.c }, uTop: { value: top } });
    sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vWp; varying vec3 vWn;")
      .replace("#include <worldpos_vertex>", "#include <worldpos_vertex>\nvWp = (modelMatrix * vec4(transformed, 1.0)).xyz; vWn = normalize(mat3(modelMatrix) * objectNormal);");
    sh.fragmentShader = sh.fragmentShader.replace("#include <common>", `#include <common>
      varying vec3 vWp; varying vec3 vWn; uniform sampler2D tGrassC; uniform float uTop; float gLedge = 0.0;
      ${HEX_GLSL}
      float cn(vec3 p){ vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); float n = dot(i, vec3(1.0, 57.0, 113.0));
        vec4 a = fract(sin(vec4(n, n + 1.0, n + 57.0, n + 58.0)) * 43758.5453), b = fract(sin(vec4(n + 113.0, n + 114.0, n + 170.0, n + 171.0)) * 43758.5453);
        vec4 m = mix(a, b, f.z); vec2 m2 = mix(m.xy, m.zw, f.y); return mix(m2.x, m2.y, f.x); }`)
      .replace("#include <map_fragment>", `
      HX hxm = hxSetup(vMapUv, -1.0, vec2(0.0), 0.8);
      vec3 rock = hxTex(map, hxm).rgb;
      // bedded rock: courses of different stone, weathered warm where water runs, dark in the joints
      float bed = cn(vec3(vWp.x * 0.02, vWp.y * 0.55 + cn(vWp * 0.04) * 3.0, vWp.z * 0.02));
      rock *= vec3(0.96, 0.9, 0.8) * (0.72 + 0.4 * bed) * (0.85 + 0.3 * cn(vWp * 0.11));
      rock = mix(rock, rock * vec3(1.15, 1.0, 0.78), smoothstep(0.55, 0.8, cn(vWp * vec3(0.05, 0.012, 0.05))) * 0.6);
      // grass and scrub on the ledges and at the brow, the green thinning down the face
      float up = normalize(vWn).y;
      gLedge = smoothstep(0.62, 0.86, up + (cn(vWp * 0.35) - 0.5) * 0.3);
      vec3 grass = hxTex(tGrassC, hxSetup(vWp.xz / 3.2, 1.0, vec2(0.0), 0.8)).rgb * vec3(0.78, 0.82, 0.62) * (0.7 + 0.5 * cn(vWp * 0.2));   // (hex-tiled: no repeat)
      vec3 col = mix(rock, grass, gLedge * (0.55 + 0.45 * smoothstep(uTop - 120.0, uTop - 5.0, vWp.y)));
      // deeper down, cooler and dimmer: the light reaching into the gulf
      col *= mix(0.6, 1.0, smoothstep(uTop - 170.0, uTop - 10.0, vWp.y));
      diffuseColor.rgb = col;`)
      .replace("#include <normal_fragment_maps>", THREE.ShaderChunk.normal_fragment_maps.replaceAll("texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0", "hxNorm( normalMap, hxm ) * vec3(1.0 - gLedge * 0.7, 1.0 - gLedge * 0.7, 1.0)"))
      .replace("#include <roughnessmap_fragment>", "float roughnessFactor = roughness;");
  };
  mat.customProgramCacheKey = () => "corner-cliff";
  const cliff = new THREE.Mesh(geo, mat);
  cliff.receiveShadow = true; cliff.name = "cliff";
  group.add(cliff);

  // ---- the wild country far below (wild.js), mist in the valley ----
  let half = 0; for (const [x, y] of area) half = Math.max(half, Math.abs(x), Math.abs(y));
  const wild = buildWild({ half: half + 58, phone, U, floor: -150 + top, grass });
  wild.group.name = "wild";
  // whether anything past the wall can show: rays through the top of the picture that meet the
  // plateau inside the wall (below its lowest ground) hide all of it
  let zMin = 1e9;
  for (let y = -half; y <= half; y += 16) for (let x = -half; x <= half; x += 16) if (edgeDist(area, x, y) > 0) zMin = Math.min(zMin, hAt(x, y));
  const v = new THREE.Vector3();
  function seen(camera) {
    for (const sx of [-1, 0, 1]) {
      v.set(sx, 1, 0.5).unproject(camera).sub(camera.position).normalize();
      if (v.y > -0.02) return true;
      const t = (camera.position.y - (zMin - 2)) / -v.y, x = camera.position.x + v.x * t, y = -(camera.position.z + v.z * t);
      if (edgeDist(area, x, y) < 8) return true;
    }
    return false;
  }
  group.add(wild.group);
  return { group, cliff, wild, tris: idx.length / 3, update(camera) { group.visible = seen(camera); } };
}
