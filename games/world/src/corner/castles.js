// Big and long footprints of the map, built as the structures a walled town has: the largest as
// a keep with corner turrets inside a bailey wall that follows the footprint; long narrow ones as
// a run of curtain wall with towers, a gatehouse or a buttressed great hall; large compact ones
// as an H-plan manor house, a tithe barn or a guildhall. Everything stands inside the map's own
// footprint (nothing is built where the map has no building).
//
// classify() decides, at the time houses.js splits the map's outlines into houses. The halls,
// manors, barns, guildhalls and courtyard ranges are houses.js houses with a style (its walls,
// roofs, windows, weathering); the keeps, curtains and gatehouses are built here (castleBody)
// with the same masonry as the territory's wall (wall.js), into the same meshes.
import { masonry } from "./wall.js";

const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const ringArea = (p) => { let a = 0; for (let i = 0; i < p.length - 1; i++) a += p[i][0] * p[i + 1][1] - p[i + 1][0] * p[i][1]; return a / 2; };
function segDist(px, py, ax, ay, bx, by) {
  const vx = bx - ax, vy = by - ay, L = vx * vx + vy * vy || 1, t = Math.max(0, Math.min(1, ((px - ax) * vx + (py - ay) * vy) / L));
  return Math.hypot(px - ax - vx * t, py - ay - vy * t);
}
function insideRing(ring, x, y) {
  let c = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i], [xj, yj] = ring[j];
    if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
}
const edgeIn = (ring, x, y) => { let d = 1e9; for (let i = 0; i < ring.length - 1; i++) d = Math.min(d, segDist(x, y, ...ring[i], ...ring[i + 1])); return insideRing(ring, x, y) ? d : -d; };
/// The point deepest inside a ring (and how deep), by a coarse then a fine search.
function deepest(ring) {
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  for (const [x, y] of ring) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  let best = [(x0 + x1) / 2, (y0 + y1) / 2], bd = edgeIn(ring, ...best);
  for (const st of [Math.max(1, (x1 - x0) / 24), 0.5]) {
    const [cx, cy] = best, span = st === 0.5 ? 4 : Math.max(x1 - x0, y1 - y0) / 2;
    for (let y = cy - span; y <= cy + span; y += st) for (let x = cx - span; x <= cx + span; x += st) { const d = edgeIn(ring, x, y); if (d > bd) { bd = d; best = [x, y]; } }
  }
  return { c: best, d: bd };
}

/// What each big footprint becomes. walls: the map's outlines (with .p closed rings), rectOf(w)
/// the plan rectangle houses.js uses. Returns Map(wall index -> { type, ... }).
export function classify(walls, rectOf, skip = () => false) {
  const out = new Map(), keeps = [];
  const info = walls.map((w, wi) => {
    if (skip(w)) return null;
    const A = Math.abs(ringArea(w.p)), r0 = rectOf(w), r = r0.b > r0.a ? { ...r0, u: [-r0.u[1], r0.u[0]], a: r0.b, b: r0.a } : r0;
    return { wi, A, r, fill: A / Math.max(1, 4 * r.a * r.b), ratio: r.a / Math.max(0.5, r.b) };
  }).filter(Boolean);
  // what the map says a building is for comes first (place.js attachUses): a footprint that is
  // one building becomes the old-world version of it whole; a long row keeps its houses and the
  // one at the place of note takes the use (partUse)
  for (const f of info) {
    const w = walls[f.wi], to = w.use && WHOLE[w.use];
    if (!to) continue;
    const one = 2 * f.r.a < 30 || (f.ratio < 3.2 && f.A < 3500);
    if (one && f.A >= 45) out.set(f.wi, { type: to, use: w.use });
  }
  // keeps: the largest few, well apart, with room inside for a keep
  for (const f of [...info].sort((a, b) => b.A - a.A)) {
    if (out.has(f.wi)) continue;
    if (f.A < 1700 || keeps.length >= 3) break;
    const c = f.r.c;
    if (keeps.some((k) => Math.hypot(k[0] - c[0], k[1] - c[1]) < 150)) continue;
    const dp = deepest(walls[f.wi].p);
    if (dp.d < 9) continue;
    keeps.push(c); out.set(f.wi, { type: "keep", deep: dp });
  }
  // the rest, largest first; each kind kept to a few, so the town stays a town of houses (a long
  // row of narrow plots is far more often a terrace than a wall: only the longest become curtains)
  const cap = { courtyard: 6, curtain: 3, gatehouse: 3, hall: 6, barn: 5, manor: 6, guildhall: 6 }, n = {};
  const put = (f, type) => { if ((n[type] || 0) >= cap[type]) return false; n[type] = (n[type] || 0) + 1; out.set(f.wi, { type }); return true; };
  for (const f of [...info].sort((a, b) => b.A - a.A)) {
    if (out.has(f.wi)) continue;
    const h = hash(f.wi * 1.37 + f.A * 0.01), len = 2 * f.r.a;
    if (f.A >= 1700 || (f.A >= 420 && f.fill < 0.7)) put(f, "courtyard");
    else if (f.ratio >= 2.4 && len >= 24 && f.A >= 180) {
      if (f.r.b < 4.2) { if (f.ratio >= 4 && len >= 36) put(f, "curtain"); }
      else if (len < 36 && h < 0.4) put(f, "gatehouse");
      else if (f.r.b >= 5.5 && f.A >= 300) put(f, "hall");
    } else if (f.A >= 420) put(f, f.ratio >= 1.6 && h < 0.6 ? "barn" : h < 0.55 ? "manor" : "guildhall");
  }
  return out;
}

/// The uses a whole footprint is built as (the rest: inn, shop, counting house go on one house).
const WHOLE = { worship: "chapel", infirmary: "infirmary", school: "college", market: "market", watch: "watch", guildhall: "guildhall", scriptorium: "scriptorium", coaching: "coaching", smithy: "smithy" };
/// What a house of a row takes from its footprint's use, when the whole is not rebuilt.
export function partUse(use) { return { worship: "chapel", infirmary: "chapel", school: "college", market: "shop", watch: "watch", guildhall: "guild", scriptorium: "scriptorium", coaching: "inn", smithy: "smithy", inn: "inn", shop: "shop", counting: "counting" }[use] || null; }

/// The houses.js rectangles a classified footprint is built as (styles for the house builder, or
/// one castle rectangle for castleBody).
export function rectsFor(cls, w, r) {
  const v = [-r.u[1], r.u[0]], at = (s, t) => [r.c[0] + r.u[0] * s + v[0] * t, r.c[1] + r.u[1] * s + v[1] * t];
  const seed = hash(w.g * 0.71);
  switch (cls.type) {
    case "keep": case "curtain": case "gatehouse": return [{ ...r, castle: cls.type, ring: w.p, deep: cls.deep }];
    case "hall": return [{ ...r, b: r.b - 0.9, style: "hall", kind: "stone", storeys: 1, eaveH: 8.5 + seed * 1.5, roof: "slate" }];
    case "barn": return [{ ...r, a: r.a - 0.3, b: r.b - 0.9, style: "barn", kind: "stone", storeys: 1, eaveH: 4.4 + seed * 0.6, roof: seed < 0.4 ? "thatch" : "clay" }];
    case "guildhall": return [{ ...r, style: "guild", kind: "jetty", storeys: 3, eaveH: 9.6 + seed, roof: "clay" }];
    // ---- what the map says it is ----
    case "chapel": {
      // a stone chapel under slate, buttressed, a bell-cote on the west gable; a big one a tower
      const big = r.a * r.b * 4 > 380 && r.a > 9;
      return [{ ...r, a: r.a - (big ? 2.6 : 0), c: big ? at(2.6, 0) : r.c, b: r.b - 0.6, style: "hall", kind: "stone", storeys: 1, eaveH: Math.min(9, 5.5 + r.b * 0.35), roof: "slate", use: "chapel", bell: big ? "tower" : "cote", towerAt: big ? at(-r.a + 2.6, 0) : null, towerS: big ? Math.min(2.5, r.b - 0.6) : 0 }];
    }
    case "infirmary": {
      // an almshouse round a cloister court, its chapel's bell-cote on the longest range; small: one hall
      if (r.a * r.b * 4 >= 420 && r.b > 7) { const rs = rectsFor({ type: "courtyard" }, w, r).map((q) => ({ ...q, roof: "clay", use: "infirmary" })); let li = 0; rs.forEach((q, i) => { if (q.a > rs[li].a) li = i; }); if (rs[li].style === "range") rs[li] = { ...rs[li], bell: "cote", roof: "slate" }; return rs; }
      return [{ ...r, b: r.b - 0.5, style: "hall", kind: "stone", storeys: 1, eaveH: 5.6, roof: "clay", use: "infirmary", bell: "cote" }];
    }
    case "college": return [{ ...r, b: r.b - 0.6, style: "hall", kind: "stone", storeys: 1, eaveH: 7 + seed, roof: "slate", use: "college", bell: "lantern" }];
    case "scriptorium": return [{ ...r, b: r.b - 0.6, style: "hall", kind: "stone", storeys: 1, eaveH: 6.2 + seed, roof: "slate", use: "scriptorium" }];
    case "market": return [{ ...r, castle: "market", ring: w.p }];
    case "watch": return [{ ...r, a: r.a - Math.min(2.2, r.a * 0.25), c: at(Math.min(2.2, r.a * 0.25), 0), kind: "stone", storeys: 2, roof: "clay", use: "watch", bell: "tower", towerAt: at(-r.a + Math.min(2.2, r.a * 0.25), 0), towerS: Math.min(2.2, r.b, r.a * 0.25) }];
    case "coaching": {
      if (r.a * r.b * 4 >= 420 && r.b > 7) { const rs = rectsFor({ type: "courtyard" }, w, r).map((q) => ({ ...q, use: "inn" })); return rs; }
      return [{ ...r, kind: "jetty", storeys: 3, roof: "clay", use: "inn" }];
    }
    case "smithy": return [{ ...r, a: r.a - 0.2, b: r.b - 0.6, style: "barn", kind: "stone", storeys: 1, eaveH: 4.2, roof: "clay", use: "smithy" }];
    case "manor": {
      // an H-plan: the hall range in the middle, a cross wing at each end, gable to the front
      const wa = r.a * 0.26, ha = r.a - 2 * wa;
      const hall = { ...r, a: ha, b: r.b * 0.72, c: at(0, -r.b * 0.18), style: "manor", kind: "stone", storeys: 2, eaveH: 6.4, roof: seed < 0.3 ? "thatch" : "clay" };
      const wing = (sd) => ({ ...r, c: at(sd * (ha + wa), 0), u: v, a: r.b, b: wa, turned: true, style: "manor", kind: seed < 0.5 ? "stone" : "frame", storeys: 3, eaveH: 7.8, roof: "clay" });
      return [hall, wing(-1), wing(1)];
    }
    case "courtyard": {
      // ranges round the footprint's edge, the yard in the middle
      const ring = w.p, sign = ringArea(ring) > 0 ? 1 : -1, pts = [];
      for (let i = 0; i < ring.length - 1; i++) { const p = ring[i]; if (!pts.length || Math.hypot(p[0] - pts[pts.length - 1][0], p[1] - pts[pts.length - 1][1]) > 4) pts.push(p); }
      const out = [], D = 3.4;
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i], b = pts[(i + 1) % pts.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]);
        if (L < 9) continue;
        const ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L, nx = -uy * sign, ny = ux * sign;
        const c = [(a[0] + b[0]) / 2 + nx * (D + 0.2), (a[1] + b[1]) / 2 + ny * (D + 0.2)];
        if (!insideRing(ring, ...c)) continue;
        out.push({ ...r, c, u: [ux, uy], a: L / 2 - D, b: D, style: "range", kind: i % 3 ? "stone" : "frame", storeys: 2, eaveH: 5.6 + hash(i + seed) * 1.2, roof: hash(i * 2.1 + seed) < 0.25 ? "slate" : "clay" });
      }
      return out.length ? out : [{ ...r, style: "manor", kind: "stone", storeys: 2, eaveH: 6.4, roof: "clay" }];
    }
  }
  return null;
}

/// Openings for the styled houses (houses.js openingsFor): tall traceried windows between the
/// buttresses of a hall, a barn's cart doors and slits. null: the house's own rhythm.
export function styleOpenings(style, len, zA, zB, floor, isFront, H) {
  if (style === "hall") {
    const bay = 4, nb = Math.max(1, Math.floor((len - 0.8) / bay)), pad = (len - nb * bay) / 2, out = [];
    for (let b = 0; b < nb; b++) {
      const cx = pad + bay * (b + 0.5);
      if (isFront && b === Math.floor(nb / 2)) { out.push({ x0: cx - 0.8, x1: cx + 0.8, z0: zA + 0.12, z1: zA + 3.0, door: true }); continue; }
      out.push({ x0: cx - 0.55, x1: cx + 0.55, z0: zA + 2.4, z1: Math.max(zA + 4, zB - 1.3) });
    }
    return out;
  }
  if (style === "barn") {
    const out = [];
    if (len > 9) out.push({ x0: len / 2 - 1.7, x1: len / 2 + 1.7, z0: zA + 0.12, z1: Math.min(zB - 0.3, zA + 3.8), door: true });
    for (let x = 1.6; x < len - 1.2; x += 3.2) if (Math.abs(x - len / 2) > 2.6) out.push({ x0: x - 0.08, x1: x + 0.08, z0: zA + 1.4, z1: zA + 2.5 });
    return out;
  }
  return null;
}

/// Buttresses down the long walls of a hall or barn (after the house builder has built it).
export function buttresses(M, r, g0, eave, style) {
  const v = [-r.u[1], r.u[0]], len = 2 * r.a, bay = style === "hall" ? 4 : 4.4, nb = Math.max(1, Math.floor((len - 0.8) / bay)), pad = (len - nb * bay) / 2;
  const col = [0.9, 0.88, 0.84, 0.6];
  M.stone.cb = g0;
  for (const sd of [1, -1]) for (let b = 0; b <= nb; b++) {
    const s = -r.a + pad + bay * b, n = [v[0] * sd, v[1] * sd];
    const at = (d) => [r.c[0] + r.u[0] * s + n[0] * (r.b + d), r.c[1] + r.u[1] * s + n[1] * (r.b + d)];
    const h1 = (eave - g0) * 0.5, h2 = eave - g0 - 0.5;
    M.stone.box(...at(0.42), g0 - 0.3 + (h1 + 0.3) / 2, 0.32, 0.42, (h1 + 0.3) / 2, r.u, n, 3.5, col);
    M.stone.box(...at(0.27), g0 + (h1 + h2) / 2, 0.26, 0.27, (h2 - h1) / 2, r.u, n, 3.5, col);
    M.stone.box(...at(0.55), g0 + h1 + 0.08, 0.36, 0.14, 0.09, r.u, n, 3.5, [1, 0.98, 0.95, 0.4]);   // the weathering set-off
  }
}

/// A keep, a curtain run or a gatehouse, built into M (routed by houses.js) for rectangle r.
/// lite: the cheap far version (houses.js leaves out the small pieces itself).
export function castleBody({ M, r, hAt, phone, lines, blob, occ, lite }) {
  const boxes = [], K = masonry(M, { hAt, phone, boxes });
  const seed = hash(r.c[0] * 0.37 + r.c[1] * 0.91), v = [-r.u[1], r.u[0]];
  const gAt = (x, y) => hAt(x, y);
  if (r.castle === "keep") {
    const ring = r.ring, sign = ringArea(ring) > 0 ? 1 : -1, TH = 2.4, H = 8 + seed * 1.5;
    // the bailey's curtain: its outer face on the footprint's line, run so the outside is on its right
    const raw = [];
    for (let i = 0; i < ring.length - 1; i++) { const p = ring[i]; if (!raw.length || Math.hypot(p[0] - raw[raw.length - 1][0], p[1] - raw[raw.length - 1][1]) > 3) raw.push(p); }
    const loop = sign > 0 ? raw : [...raw].reverse(), n0 = loop.length;
    const pts = loop.map((p, i) => {
      const a = loop[(i - 1 + n0) % n0], b = loop[(i + 1) % n0];
      const e1 = [p[0] - a[0], p[1] - a[1]], e2 = [b[0] - p[0], b[1] - p[1]], l1 = Math.hypot(...e1) || 1, l2 = Math.hypot(...e2) || 1;
      const m = [-(e1[1] / l1 + e2[1] / l2), e1[0] / l1 + e2[0] / l2], ml = Math.hypot(...m) || 1, cosh = Math.max(0.5, (m[0] / ml) * (-e1[1] / l1) + (m[1] / ml) * (e1[0] / l1));
      return [p[0] + (m[0] / ml) * (TH / 2) / cosh, p[1] + (m[1] / ml) * (TH / 2) / cosh];
    });
    // the gate on the side nearest a road
    let gi = 0, gd = 1e9;
    for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; if (Math.hypot(b[0] - a[0], b[1] - a[1]) < 14) continue; const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2; for (const l of lines) for (let j = 1; j < l.p.length; j++) { const d = segDist(mx, my, ...l.p[j - 1], ...l.p[j]); if (d < gd) { gd = d; gi = i; } } }
    const ga = pts[gi], gb = pts[(gi + 1) % pts.length], gL = Math.hypot(gb[0] - ga[0], gb[1] - ga[1]) || 1, ge = [(gb[0] - ga[0]) / gL, (gb[1] - ga[1]) / gL], gn = [ge[1], -ge[0]];
    const gate = { x: (ga[0] + gb[0]) / 2 - gn[0] * 1.2, y: (ga[1] + gb[1]) / 2 - gn[1] * 1.2, dir: ge, n: gn, half: 4.6, p: 2.0 };
    const inGate = (x, y) => Math.abs((x - gate.x) * ge[0] + (y - gate.y) * ge[1]) < gate.half + 2.6 && Math.abs((x - gate.x) * gn[0] + (y - gate.y) * gn[1]) < 6;
    K.curtain(pts, { H, TH, skip: inGate, talus: 0.8 });
    K.gateHouse(gate, { TH, H: H - 2.5, tr: 2.6, barrier: false, cone: 5, proj: 1.2, towerOut: -0.25 });
    // towers where the wall turns and along long runs, set in so they stay inside the footprint
    const tw = [];
    const turn = (i) => { const p = pts[(i - 1 + pts.length) % pts.length], c = pts[i], q = pts[(i + 1) % pts.length]; let t = Math.atan2(q[1] - c[1], q[0] - c[0]) - Math.atan2(c[1] - p[1], c[0] - p[0]); while (t > Math.PI) t -= 2 * Math.PI; while (t < -Math.PI) t += 2 * Math.PI; return t; };
    for (let i = 0; i < pts.length; i++) if (Math.abs(turn(i)) > 0.45 && tw.every((t) => Math.hypot(t[0] - pts[i][0], t[1] - pts[i][1]) > 14) && !inGate(...pts[i])) tw.push([...pts[i], i]);
    let since = 0;
    for (let i = 1; i < pts.length; i++) { since += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); if (since > 30 && tw.every((t) => Math.hypot(t[0] - pts[i][0], t[1] - pts[i][1]) > 18) && !inGate(...pts[i])) { tw.push([...pts[i], i]); since = 0; } }
    const TRr = 3.1;
    tw.slice(0, 14).forEach(([x, y], k) => {
      let tx = x, ty = y;
      for (let it = 0; it < 12 && edgeIn(ring, tx, ty) < TRr + 0.1; it++) { const dx = r.c[0] - tx, dy = r.c[1] - ty, l = Math.hypot(dx, dy) || 1; tx += (dx / l) * 0.4; ty += (dy / l) * 0.4; }
      const g = gAt(tx, ty), top = g + H + 3.5 + hash(k + seed) * 1.5;
      K.round(tx, ty, TRr, g - 0.6, top, { cb: g, cone: hash(seed + k * 1.7) < 0.55 ? 5.5 + hash(k) * 2 : 0, slits: [[g + 3, Math.atan2(ty - r.c[1], tx - r.c[0])], [g + 7, Math.atan2(ty - r.c[1], tx - r.c[0]) + 0.6]] });
      if (blob) blob(tx, ty, TRr * 1.3, TRr * 1.3, 0, 0.45);
    });
    // the keep: a square tower at the deepest point, with corner turrets
    const dp = r.deep || deepest(ring), [kx, ky] = dp.c;
    const ks = Math.max(4.5, Math.min(dp.d - 5, Math.sqrt(Math.abs(ringArea(ring))) * 0.15, 10)), KH = 19 + seed * 6;
    keep(M, K, kx, ky, ks, Math.atan2(ge[1], ge[0]), gAt(kx, ky), KH, seed);
    if (blob) blob(kx, ky, ks * 1.5, ks * 1.5, Math.atan2(ge[1], ge[0]), 0.5);
    // a hall range against the curtain opposite the gate, if there is room
    const oi = (gi + Math.floor(pts.length / 2)) % pts.length, oa = pts[oi], ob = pts[(oi + 1) % pts.length], oL = Math.hypot(ob[0] - oa[0], ob[1] - oa[1]);
    if (oL > 14) {
      const ou = [(ob[0] - oa[0]) / oL, (ob[1] - oa[1]) / oL], on = [-ou[1], ou[0]], D = 3.6, c = [(oa[0] + ob[0]) / 2 + on[0] * (TH / 2 + D), (oa[1] + ob[1]) / 2 + on[1] * (TH / 2 + D)];
      const hl = Math.min(oL / 2 - 4, 14);
      if (Math.hypot(c[0] - kx, c[1] - ky) > ks + D + hl * 0.5 && edgeIn(ring, ...c) > D) range(M, c, ou, hl, D, gAt(...c), 6.5, seed);
    }
  } else if (r.castle === "curtain") {
    // a run of curtain wall down the long axis, towers at its ends and along it, a gate midway
    const TH = Math.min(2.8, 2 * r.b - 0.3), H = 7.5 + seed * 1.5, tr = Math.min(r.b, 3.4);
    const out = (r.c[0] * v[0] + r.c[1] * v[1]) > 0 ? 1 : -1, ux = r.u[0] * out, uy = r.u[1] * out;
    const A = [r.c[0] - ux * (r.a - tr), r.c[1] - uy * (r.a - tr)], B = [r.c[0] + ux * (r.a - tr), r.c[1] + uy * (r.a - tr)];
    const len = Math.hypot(B[0] - A[0], B[1] - A[1]), pts = [];
    for (let s = 0; s <= len + 0.01; s += Math.max(2, len / Math.ceil(len / 4))) pts.push([A[0] + ux * s, A[1] + uy * s]);
    const n = [uy, -ux];
    const gate = len > 40 ? { x: r.c[0], y: r.c[1], dir: [ux, uy], n, half: 4.2, p: 1.9 } : null;
    const inGate = (x, y) => gate && Math.hypot(x - gate.x, y - gate.y) < gate.half + 2.4;
    K.curtain(pts, { closed: false, H, TH, skip: inGate, talus: 0.8 });
    if (gate) K.gateHouse(gate, { TH, H: H - 2, tr: Math.min(r.b, 2.6), barrier: false, cone: 0, proj: Math.max(0.2, r.b - TH / 2 - 0.1), towerOut: 0 });
    const ts = [A, B];
    for (let s = 26; s < len - 20; s += 26) if (!gate || Math.abs(s - len / 2) > 12) ts.push([A[0] + ux * s, A[1] + uy * s]);
    ts.forEach(([x, y], k) => { const g = gAt(x, y); K.round(x, y, k < 2 ? tr : tr * 0.85, g - 0.6, g + H + 3.5, { cb: g, cone: k < 2 && hash(seed + k) < 0.5 ? 5.5 : 0, slits: [[g + 3, Math.atan2(n[1], n[0])]] }); if (blob) blob(x, y, tr * 1.3, tr * 1.3, 0, 0.45); });
  } else if (r.castle === "market") {
    marketHall(M, K, r, hAt, blob, lite);
  } else if (r.castle === "gatehouse") {
    const tr = Math.min(r.b - 0.2, 3.4), TH = Math.max(2, 2 * r.b - 4.8 - 0.4);
    const g = gAt(...r.c);
    K.gateHouse({ x: r.c[0], y: r.c[1], dir: r.u, n: v, half: Math.max(3.2, r.a - tr * 1.3), p: 2.1 }, { TH, H: 9 + seed * 2, tr, g, barrier: false, cone: 6, proj: 2.4, towerOut: 0 });
    if (blob) blob(r.c[0], r.c[1], r.a * 1.05, r.b * 1.1, Math.atan2(r.u[1], r.u[0]), 0.5);
  }
  if (!lite) occ.push(...boxes);
}

/// A square keep: battered foot, three storeys of slit and paired windows, corbelled parapet with
/// merlons, a turret at each corner rising above it, a low slate roof inside.
function keep(M, K, x, y, ks, ang, g, KH, seed) {
  const S = M.stone, u = [Math.cos(ang), Math.sin(ang)], v = [-u[1], u[0]], top = g + KH, col = [0.88, 0.85, 0.8, 0.7];
  const C = (s, t) => [x + u[0] * s + v[0] * t, y + u[1] * s + v[1] * t];
  S.cb = g;
  const faces = [[u, v, ks, ks], [v, u, ks, ks], [[-u[0], -u[1]], v, ks, ks], [[-v[0], -v[1]], u, ks, ks]];
  for (const [nn, ee, d, w] of faces) {
    const P = (s, o, z) => [x + nn[0] * (d + o) + ee[0] * s, y + nn[1] * (d + o) + ee[1] * s, z];
    const q = (a, b, c, dd, n3, c2 = col) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]); S.quad(a, b, c, dd, n3, [[0, a[2] / 3.5], [L / 3.5, a[2] / 3.5], [L / 3.5, c[2] / 3.5], [0, c[2] / 3.5]], c2); };
    q(P(-w - 0.9, 0.9, g - 1), P(w + 0.9, 0.9, g - 1), P(w, 0, g + 3), P(-w, 0, g + 3), [nn[0] * 0.95, nn[1] * 0.95, 0.3]);
    q(P(-w, 0, g + 3), P(w, 0, g + 3), P(w, 0, top - 1.4), P(-w, 0, top - 1.4), [nn[0], nn[1], 0]);
    q(P(-w - 0.4, 0.4, top - 1.4), P(w + 0.4, 0.4, top - 1.4), P(w + 0.4, 0.4, top), P(-w - 0.4, 0.4, top), [nn[0], nn[1], 0]);
    S.quad(P(-w - 0.4, 0.4, top), P(w + 0.4, 0.4, top), P(w + 0.4, -0.3, top), P(-w - 0.4, -0.3, top), [0, 0, 1], [[0, 0], [1, 0], [1, 0.2], [0, 0.2]], [0.95, 0.93, 0.9, 0.5]);
    for (let s = -w + 0.5; s < w - 0.2; s += 1.25) S.box(...P(s, 0.2, top - 1.65), 0.2, 0.22, 0.26, ee, nn, 3.5, [col[0] * 0.92, col[1] * 0.92, col[2] * 0.92, col[3]]);
    for (let s = -w + 0.6; s < w - 0.3; s += 2.3) S.box(...P(s, 0.1, top + 0.6), 0.6, 0.3, 0.6, ee, nn, 3.5, col);
    // windows: slits low, paired round-headed lights higher up, a door at the first floor
    for (const [z, wd, hh, k] of [[g + 4.5, 0.12, 1.4, 3], [g + 9.5, 0.4, 1.7, 2], [g + 14.5, 0.4, 1.7, 2]]) {
      if (z + hh > top - 2.2) continue;
      for (let i = 0; i < k; i++) {
        const s = (i - (k - 1) / 2) * (w * 0.62);
        M.glass.quad(P(s - wd, 0.02, z), P(s + wd, 0.02, z), P(s + wd, 0.02, z + hh), P(s - wd, 0.02, z + hh), [nn[0], nn[1], 0], [[0, 0], [1, 0], [1, 1], [0, 1]], [1, 1, 1, 1]);
        S.box(...P(s, 0.05, z - 0.08), wd + 0.15, 0.08, 0.08, ee, nn, 3.5, [1, 0.98, 0.95, 0.4]);
        S.box(...P(s, 0.05, z + hh + 0.12), wd + 0.15, 0.08, 0.12, ee, nn, 3.5, [1, 0.98, 0.95, 0.4]);
      }
    }
    if (nn === u) M.shutter.quad(P(-0.7, 0.03, g + 4.0), P(0.7, 0.03, g + 4.0), P(0.7, 0.03, g + 6.4), P(-0.7, 0.03, g + 6.4), [nn[0], nn[1], 0], [[0, 0], [1.4, 0], [1.4, 2.4], [0, 2.4]], [0.55, 0.45, 0.36, 1]);
  }
  // corner turrets: square, rising 2.6 m over the parapet, crenellated
  for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
    const [cx, cy] = C(a * (ks - 0.4), b * (ks - 0.4)), tt = top + 2.6;
    S.box(cx, cy, (top - 4 + tt) / 2, 1.7, 1.7, (tt - top + 4) / 2, u, v, 3.5, col);
    for (const [dx, dy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) S.box(cx + u[0] * dx * 1.25 + v[0] * dy * 1.25, cy + u[1] * dx * 1.25 + v[1] * dy * 1.25, tt + 0.45, 0.45, 0.45, 0.45, u, v, 3.5, col);
  }
  // a low pyramid of slate inside the parapet
  M.slate.cb = top;
  const rz = top - 0.8, tip = [x, y, top + ks * 0.55], cs = [C(-ks + 0.4, -ks + 0.4), C(ks - 0.4, -ks + 0.4), C(ks - 0.4, ks - 0.4), C(-ks + 0.4, ks - 0.4)];
  for (let i = 0; i < 4; i++) { const a = [...cs[i], rz], b = [...cs[(i + 1) % 4], rz], m = [(a[0] + b[0]) / 2 - x, (a[1] + b[1]) / 2 - y], ml = Math.hypot(...m) || 1;
    M.slate.tri(a, b, tip, [m[0] / ml * 0.7, m[1] / ml * 0.7, 0.7], [[0, 0], [ks / 3, 0], [ks / 6, ks / 4]], [0.3, 0.3, 0.32, 0.6]); }
  K.boxes.push({ c: [x, y], u, a: ks + 0.5, b: ks + 0.5, eave: top + 2.6, ridge: top + 2.6, alb: 0.35 });
  void seed;
}

/// A plain stone range with a slate roof (inside a bailey), a door and a row of windows.
function range(M, c, u, a, b, g, eave, seed) {
  const S = M.stone, v = [-u[1], u[0]], P = (s, t, z) => [c[0] + u[0] * s + v[0] * t, c[1] + u[1] * s + v[1] * t, z], col = [0.86, 0.84, 0.8, 0.6], top = g + eave, rise = b * 1.0;
  S.cb = g;
  const q = (A, B, C2, D, n) => { const L = Math.hypot(B[0] - A[0], B[1] - A[1]); S.quad(A, B, C2, D, n, [[0, A[2] / 3.5], [L / 3.5, A[2] / 3.5], [L / 3.5, C2[2] / 3.5], [0, C2[2] / 3.5]], col); };
  for (const sd of [1, -1]) {
    q(P(-a, sd * b, g - 0.4), P(a, sd * b, g - 0.4), P(a, sd * b, top), P(-a, sd * b, top), [v[0] * sd, v[1] * sd, 0]);
    q(P(sd * a, -b, g - 0.4), P(sd * a, b, g - 0.4), P(sd * a, b, top), P(sd * a, -b, top), [u[0] * sd, u[1] * sd, 0]);
    S.tri(P(sd * a, -b, top), P(sd * a, b, top), P(sd * a, 0, top + rise), [u[0] * sd, u[1] * sd, 0], [[0, 0], [2 * b / 3.5, 0], [b / 3.5, rise / 3.5]], col);
    const nr = [v[0] * sd * 0.7, v[1] * sd * 0.7, 0.7], L = Math.hypot(b + 0.4, rise + 0.4) / 6;
    M.slate.cb = top;
    M.slate.quad(P(-a - 0.3, sd * (b + 0.4), top - 0.4), P(a + 0.3, sd * (b + 0.4), top - 0.4), P(a + 0.3, 0, top + rise), P(-a - 0.3, 0, top + rise), nr, [[0, 0], [2 * a / 6, 0], [2 * a / 6, L], [0, L]], [0.28, 0.28, 0.3, 0.6]);
    for (let s = -a + 2; s < a - 1; s += 3.2) M.glass.quad(P(s - 0.4, sd * (b + 0.02), g + 3.2), P(s + 0.4, sd * (b + 0.02), g + 3.2), P(s + 0.4, sd * (b + 0.02), g + 4.6), P(s - 0.4, sd * (b + 0.02), g + 4.6), [v[0] * sd, v[1] * sd, 0], [[0, 0], [1, 0], [1, 1], [0, 1]], [1, 1, 1, 1]);
  }
  M.shutter.quad(P(-0.7, b + 0.03, g), P(0.7, b + 0.03, g), P(0.7, b + 0.03, g + 2.3), P(-0.7, b + 0.03, g + 2.3), [v[0], v[1], 0], [[0, 0], [1.4, 0], [1.4, 2.3], [0, 2.3]], [0.55, 0.45, 0.36, 1]);
  M.stone.box(...P(a * 0.5, 0, top + rise + 0.6), 0.45, 0.35, 1.2, u, v, 3.5, [0.85, 0.82, 0.8, 0.8]);   // a stack
  void seed;
}

// ---- what a building is for, shown on it (after the house builder has built it) ----
/// p: the house's plan (g0, eave, ridge, front: +1/-1 the long side to the street). lite: far
/// version (only the big shapes: towers, bell-cotes, chimneys).
export function useExtras(M, r, p, lite) {
  const u = r.u, v = [-u[1], u[0]], seed = hash(r.c[0] * 0.53 + r.c[1] * 0.29);
  const P = (s, t) => [r.c[0] + u[0] * s + v[0] * t, r.c[1] + u[1] * s + v[1] * t];
  const stone = [0.88, 0.86, 0.82, 0.6], oak = [0.6, 0.52, 0.44, 0.7], iron = [0.16, 0.15, 0.15, 1];
  const ridge = p.ridge ?? p.eave + r.b * 0.7, fr = p.front || 1;
  for (const m of Object.values(M)) m.cb = p.g0;
  // a bell-cote: a small gabled stone frame on the gable end, a bell hung in its opening
  if (r.bell === "cote") {
    const [x, y] = P(-r.a + 0.25, 0), z0 = ridge - 0.3, w = 0.75, h = 2.1;
    for (const sd of [-1, 1]) M.stone.box(...P(-r.a + 0.25, sd * (w + 0.18)).slice(0, 2), z0 + h / 2, 0.22, 0.18, h / 2, u, v, 3.5, stone);
    M.stone.box(x, y, z0 + h + 0.12, 0.26, w + 0.4, 0.14, u, v, 3.5, stone);
    M.slate.cb = z0 + h;
    for (const sd of [-1, 1]) M.slate.quad([...P(-r.a + 0.55, sd * (w + 0.5)), z0 + h + 0.2], [...P(-r.a - 0.05, sd * (w + 0.5)), z0 + h + 0.2], [...P(-r.a - 0.05, 0), z0 + h + 0.85], [...P(-r.a + 0.55, 0), z0 + h + 0.85], [v[0] * sd * 0.7, v[1] * sd * 0.7, 0.7], [[0, 0], [0.2, 0], [0.2, 0.3], [0, 0.3]], [0.32, 0.32, 0.34, 0.6]);
    if (!lite) { M.slate.box(x, y, z0 + h * 0.55, 0.28, 0.34, 0.36, u, v, 0.5, [0.32, 0.26, 0.16, 1]); M.oak.box(x, y, z0 + h - 0.15, 0.08, w + 0.1, 0.07, u, v, 1.2, oak); }
  }
  // a lantern on the ridge: a little louvred timber turret with a lead cap (a college or school)
  if (r.bell === "lantern") {
    const [x, y] = P(0, 0), z0 = ridge - 0.2;
    M.oak.box(x, y, z0 + 0.8, 0.85, 0.85, 0.8, u, v, 1.2, oak);
    if (!lite) for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) M.shutter.box(x + (u[0] * a + v[0] * b) * 0.86, y + (u[1] * a + v[1] * b) * 0.86, z0 + 0.9, a ? 0.02 : 0.5, b ? 0.02 : 0.5, 0.45, u, v, 0.5, [0.3, 0.27, 0.24, 1]);
    M.slate.box(x, y, z0 + 1.75, 1.0, 1.0, 0.14, u, v, 0.6, [0.42, 0.44, 0.46, 0.5]);
    M.slate.box(x, y, z0 + 2.35, 0.08, 0.08, 0.5, u, v, 0.5, iron);
  }
  // a tower at one end: square, stone, an open belfry of four piers, a slate pyramid and a bell
  if (r.bell === "tower" && r.towerAt) {
    const [x, y] = r.towerAt, s = r.towerS, top = Math.max(ridge + 3.5, p.eave + 7), bz = top - 3;
    M.stone.box(x, y, (p.g0 - 0.3 + bz) / 2, s, s, (bz - p.g0 + 0.3) / 2, u, v, 3.5, stone);
    for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) M.stone.box(x + (u[0] * a + v[0] * b) * (s - 0.35), y + (u[1] * a + v[1] * b) * (s - 0.35), bz + 1.5, 0.35, 0.35, 1.5, u, v, 3.5, stone);
    M.stone.box(x, y, top + 0.15, s + 0.15, s + 0.15, 0.15, u, v, 3.5, stone);
    if (!lite) { M.slate.box(x, y, bz + 1.4, 0.42, 0.42, 0.55, u, v, 0.5, [0.32, 0.26, 0.16, 1]); M.oak.box(x, y, bz + 2.2, s - 0.4, 0.1, 0.1, u, v, 1.2, oak); }
    M.slate.cb = top;
    const tip = [x, y, top + s * 1.6], cs = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => [x + (u[0] * a + v[0] * b) * (s + 0.3), y + (u[1] * a + v[1] * b) * (s + 0.3), top + 0.3]);
    for (let i = 0; i < 4; i++) { const a = cs[i], b = cs[(i + 1) % 4], m = [(a[0] + b[0]) / 2 - x, (a[1] + b[1]) / 2 - y], ml = Math.hypot(...m) || 1; M.slate.tri(a, b, tip, [m[0] / ml * 0.8, m[1] / ml * 0.8, 0.55], [[0, 0], [s / 2, 0], [s / 4, s / 2]], [0.3, 0.3, 0.32, 0.6]); }
    if (!lite) M.slate.box(x, y, tip[2] + 0.45, 0.05, 0.05, 0.5, u, v, 0.5, iron);
  }
  if (lite) {
    if (r.use === "smithy") M.stone.box(...P(r.a - 0.9, 0), (p.g0 + ridge + 1.6) / 2, 0.7, 0.6, (ridge + 1.6 - p.g0) / 2, u, v, 3.5, stone);
    return;
  }
  // street side of the house: the long side fr (front) at t = fr * b
  const F = (s, o) => P(s, fr * (r.b + o)), up = (z) => p.g0 + z;
  // an inn: an iron bracket out over the street and a painted board hanging from it, a bench
  if (r.use === "inn") {
    const s = r.a * 0.55, z = Math.min(p.eave - 0.4, up(3.6));
    const [bx, by] = F(s, 0.55);
    M.oak.box(bx, by, z, 0.04, 0.6, 0.04, u, v, 0.5, iron);
    M.oak.box(...F(s, 0.25).slice(0, 2), z - 0.35, 0.03, 0.3, 0.03, u, [v[0] * fr, v[1] * fr], 0.5, iron);
    const [sx, sy] = F(s, 0.9);
    const hue = [[0.55, 0.18, 0.12], [0.16, 0.28, 0.42], [0.2, 0.36, 0.2], [0.62, 0.46, 0.14]][Math.floor(seed * 4)];
    M.oak.box(sx, sy, z - 0.55, 0.035, 0.38, 0.4, u, v, 0.8, [hue[0] * 1.3, hue[1] * 1.3, hue[2] * 1.3, 0.5]);
    M.oak.box(sx, sy, z - 0.55, 0.045, 0.42, 0.44, u, v, 0.8, oak);
    M.oak.box(sx, sy, z - 0.12, 0.01, 0.01, 0.06, u, v, 0.5, iron);
    const [ex, ey] = F(-r.a * 0.3, 0.45); M.oak.box(ex, ey, up(0.45), Math.min(1.2, r.a * 0.4), 0.18, 0.04, u, v, 1.2, oak);
    for (const sd of [-1, 1]) { const [lx, ly] = F(-r.a * 0.3 + sd * Math.min(1.0, r.a * 0.35), 0.45); M.oak.box(lx, ly, up(0.21), 0.05, 0.14, 0.21, u, v, 1.2, oak); }
  }
  // a shop: the shutter let down as a stall board on legs under the front window, goods on it,
  // a cloth awning over
  if (r.use === "shop" || r.use === "counting") {
    const w = Math.min(1.5, r.a * 0.5), s = r.use === "counting" ? 0 : r.a * 0.2;
    const [x, y] = F(s, 0.42);
    M.oak.box(x, y, up(0.85), w, 0.38, 0.04, u, v, 1.2, [0.66, 0.58, 0.48, 0.6]);
    for (const sd of [-1, 1]) { const [lx, ly] = F(s + sd * (w - 0.1), 0.72); M.oak.box(lx, ly, up(0.42), 0.04, 0.04, 0.42, u, v, 1.2, oak); }
    if (r.use === "shop") {
      for (let i = 0; i < 4; i++) { const [gx, gy] = F(s - w * 0.7 + i * w * 0.46, 0.42); M.oak.box(gx, gy, up(0.98), 0.16, 0.14, 0.09, u, v, 0.6, [0.5 + 0.3 * hash(seed + i), 0.42 + 0.2 * hash(seed + i * 2), 0.3, 0.8]); }
      const cl = [[0.7, 0.62, 0.46], [0.56, 0.24, 0.18], [0.3, 0.38, 0.5]][Math.floor(seed * 3)];
      M.plaster.quad([...F(s - w - 0.1, 0.05), up(2.6)], [...F(s + w + 0.1, 0.05), up(2.6)], [...F(s + w + 0.1, 1.0), up(2.15)], [...F(s - w - 0.1, 1.0), up(2.15)], [v[0] * fr * 0.45, v[1] * fr * 0.45, 0.89], [[0, 0], [1, 0], [1, 0.4], [0, 0.4]], [cl[0], cl[1], cl[2], 0.3]);
    } else {
      // a counting house: an iron-bound door and a strong grille at the window
      const [dx, dy] = F(r.a * 0.45, 0.04); M.oak.box(dx, dy, up(1.15), 0.55, 0.04, 1.15, u, v, 1.2, [0.42, 0.34, 0.27, 0.8]);
      for (const z of [0.5, 1.15, 1.8]) M.oak.box(dx, dy + 0, up(z), 0.56, 0.05, 0.025, u, v, 0.5, iron);
    }
  }
  // a watch house: a bench and a lantern on a bracket by the door
  if (r.use === "watch") { const [lx, ly] = F(r.a * 0.6, 0.35); M.oak.box(lx, ly, up(2.6), 0.03, 0.3, 0.03, u, v, 0.5, iron); M.glass.box(lx, ly + 0, up(2.35), 0.1, 0.1, 0.16, u, v, 0.5, [1, 0.9, 0.7, 1]); }
  // a smithy: a big forge chimney through the roof, the anvil on its block by the open door,
  // a quench trough
  if (r.use === "smithy") {
    M.stone.box(...P(r.a - 0.9, 0), (p.g0 + ridge + 1.6) / 2, 0.7, 0.6, (ridge + 1.6 - p.g0) / 2, u, v, 3.5, stone);
    const [ax, ay] = F(0, 1.6); M.oak.box(ax, ay, up(0.3), 0.25, 0.25, 0.3, u, v, 1.2, oak); M.slate.box(ax, ay, up(0.68), 0.32, 0.12, 0.08, u, v, 0.5, iron);
    const [tx, ty] = F(-1.8, 1.4); M.oak.box(tx, ty, up(0.3), 0.7, 0.3, 0.3, u, v, 1.2, oak);
  }
}

/// A market, open to the street so it reads as one from the lane and from the air. A small
/// footprint: an open market house, a hipped roof on posts over trestle stalls. A large one: an
/// open paved market square inside the footprint, rows of stall bays (striped cloth awnings or
/// little boarded roofs over trestles of goods) with aisles between them and cross-walks through,
/// and a smaller open hall at the deepest point. No walls: everything under a roof is seen
/// through, and walked under (the roofs' boxes have `over`). Inside the footprint only.
function marketHall(M, K, r, hAt, blob, lite) {
  const ring = r.ring, u = r.u, v = [-u[1], u[0]], seed = hash(r.c[0] + r.c[1] * 3.1);
  const P = (s, t) => [r.c[0] + u[0] * s + v[0] * t, r.c[1] + u[1] * s + v[1] * t];
  // a rectangle (centre in s, t; half sizes) wholly inside the footprint, m metres in from its edge
  const fits = (s, t, ha, hb, m) => { for (const [i, j] of [[-1, -1], [1, -1], [1, 1], [-1, 1], [0, -1], [0, 1], [-1, 0], [1, 0]]) if (edgeIn(ring, ...P(s + i * ha, t + j * hb)) < m) return false; return true; };
  const A = Math.abs(ringArea(ring));
  if (A < 260 || r.b < 5.5) {
    // a market house: the footprint's rectangle, drawn in until it sits inside the outline
    let ha = r.a - 0.5, hb = r.b - 0.5;
    for (let it = 0; it < 12 && !fits(0, 0, ha + 0.6, hb + 0.6, -0.05); it++) { ha *= 0.93; hb *= 0.93; }
    marketHouse(M, K, r.c, u, ha, hb, hAt, seed, lite, blob);
    return;
  }
  // ---- the paved square: the footprint's own outline, flagged, a kerb round it ----
  paving(M, ring, hAt, lite ? 4 : 1.6);
  if (!lite) kerb(M, K, ring, hAt);
  // ---- the hall: at the deepest point, a third of the square's size at most ----
  const dp = deepest(ring), toST = (x, y) => [(x - r.c[0]) * u[0] + (y - r.c[1]) * u[1], (x - r.c[0]) * v[0] + (y - r.c[1]) * v[1]];
  const [hs, htt] = toST(...dp.c);
  let ha = Math.min(9, r.a * 0.32), hb = Math.min(5.2, r.b * 0.36);
  for (let it = 0; it < 16 && !fits(hs, htt, ha + 1.2, hb + 1.2, 0.4); it++) { ha *= 0.92; hb *= 0.92; }
  const hallOn = ha > 2.5 && hb > 2;
  if (hallOn) marketHouse(M, K, P(hs, htt), u, ha, hb, hAt, seed + 0.31, lite, blob, true);
  // ---- stall bays in rows: back to back pairs with an aisle between, cross-walks every few bays ----
  const W = 2.7, GAP = 0.5, D = 1.9, AISLE = 3.6, PERIOD = 2 * D + AISLE;
  const nearHall = (s, t) => hallOn && Math.abs(s - hs) < ha + W / 2 + 2.4 && Math.abs(t - htt) < hb + D / 2 + 2.4;
  let k = 0;
  for (let t0 = -r.b + 1.8 + AISLE * 0.25; t0 + 2 * D < r.b - 0.6; t0 += PERIOD) {
    for (const [tc, face] of [[t0 + D / 2, -1], [t0 + D * 1.5, 1]]) {
      let col = 0;
      for (let s = -r.a + 1.6 + W / 2; s + W / 2 < r.a - 1.0; s += W + GAP, col++) {
        if (col % 5 === 3) continue;                                  // a cross-walk through the rows
        if (nearHall(s, tc) || !fits(s, tc, W / 2 + 0.3, D / 2 + 0.4, 1.0)) continue;
        stall(M, K, P(s, tc), u, [v[0] * face, v[1] * face], W, D, hAt, seed * 31 + k++, lite);
      }
    }
  }
  void blob;
}

/// The flags of a market square: the outline cut into triangles, each split small enough to lie
/// on the ground's slope, a few centimetres above it. Pale worn limestone, every flag its own shade.
function paving(M, ring, hAt, step) {
  const pts = ring.slice(0, -1), tris = earcut(pts), S = M.stone, cb0 = S.cb;
  for (const [i0, i1, i2] of tris) {
    const a = pts[i0], b = pts[i1], c = pts[i2];
    const n = Math.max(1, Math.ceil(Math.max(Math.hypot(b[0] - a[0], b[1] - a[1]), Math.hypot(c[0] - b[0], c[1] - b[1]), Math.hypot(a[0] - c[0], a[1] - c[1])) / step));
    const at = (i, j) => { const x = a[0] + (b[0] - a[0]) * i / n + (c[0] - a[0]) * j / n, y = a[1] + (b[1] - a[1]) * i / n + (c[1] - a[1]) * j / n; return [x, y, hAt(x, y) + 0.05]; };
    for (let j = 0; j < n; j++) for (let i = 0; i + j < n; i++) {
      const p0 = at(i, j), p1 = at(i + 1, j), p2 = at(i, j + 1);
      S.cb = p0[2] - 3;   // (no damp rising: this is the floor)
      const uv = (p) => [p[0] / 1.7, p[1] / 1.7], sh = 0.92 + 0.16 * hash(p0[0] * 0.7 + p0[1] * 1.3);
      S.tri(p0, p1, p2, [0, 0, 1], [uv(p0), uv(p1), uv(p2)], [sh * 1.08, sh * 1.04, sh * 0.96, 0.25]);
      if (i + j < n - 1) { const p3 = at(i + 1, j + 1); S.tri(p1, p3, p2, [0, 0, 1], [uv(p1), uv(p3), uv(p2)], [sh * 1.08, sh * 1.04, sh * 0.96, 0.25]); }
    }
  }
  S.cb = cb0;
}
/// A low kerb of long stones round the square's edge.
function kerb(M, K, ring, hAt) {
  for (let i = 0; i < ring.length - 1; i++) {
    const a = ring[i], b = ring[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L < 0.5) continue;
    const e = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n = [-e[1], e[0]], m = Math.max(1, Math.round(L / 1.1));
    for (let j = 0; j < m; j++) {
      const f = (j + 0.5) / m, x = a[0] + (b[0] - a[0]) * f, y = a[1] + (b[1] - a[1]) * f, g = hAt(x, y);
      M.stone.cb = g - 0.2;
      M.stone.box(x, y, g + 0.05, L / m / 2 - 0.03, 0.16, 0.1, e, n, 1.2, [0.82 + 0.1 * hash(x + y), 0.8, 0.76, 0.5]);
    }
  }
}
/// Ear-clipping of a simple polygon (no holes): index triples.
function earcut(p) {
  const n = p.length, idx = [...Array(n).keys()], out = [];
  let area = 0; for (let i = 0; i < n; i++) { const a = p[i], b = p[(i + 1) % n]; area += a[0] * b[1] - b[0] * a[1]; }
  if (area < 0) idx.reverse();
  const cross = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
  const inTri = (q, a, b, c) => cross(a, b, q) >= 0 && cross(b, c, q) >= 0 && cross(c, a, q) >= 0;
  let guard = 0;
  while (idx.length > 3 && guard++ < 5000) {
    let cut = false;
    for (let i = 0; i < idx.length; i++) {
      const ia = idx[(i - 1 + idx.length) % idx.length], ib = idx[i], ic = idx[(i + 1) % idx.length];
      if (cross(p[ia], p[ib], p[ic]) <= 1e-9) continue;
      if (idx.some((j) => j !== ia && j !== ib && j !== ic && inTri(p[j], p[ia], p[ib], p[ic]))) continue;
      out.push([ia, ib, ic]); idx.splice(i, 1); cut = true; break;
    }
    if (!cut) break;
  }
  if (idx.length === 3) out.push([idx[0], idx[1], idx[2]]);
  return out;
}

const CLOTH = [[0.78, 0.26, 0.16], [0.86, 0.66, 0.24], [0.28, 0.4, 0.58], [0.36, 0.5, 0.26], [0.92, 0.86, 0.7], [0.55, 0.3, 0.42]];
const PRODUCE = [[0.66, 0.16, 0.1], [0.8, 0.58, 0.14], [0.34, 0.5, 0.18], [0.5, 0.62, 0.26], [0.86, 0.78, 0.56], [0.48, 0.22, 0.34], [0.72, 0.4, 0.16]];

/// Goods on a board: crates and flat baskets heaped with produce, a sack, a cloth bolt.
function goods(M, x, y, z, u, v, len, k) {
  const n = Math.max(2, Math.round(len / 0.6));
  for (let i = 0; i < n; i++) {
    const s = -len / 2 + (i + 0.5) * len / n, cx = x + u[0] * s, cy = y + u[1] * s, h = PRODUCE[Math.floor(hash(k + i * 1.7) * PRODUCE.length)], kind = hash(k * 2.3 + i);
    if (kind < 0.55) {   // a crate heaped with produce
      M.oak.box(cx, cy, z + 0.08, len / n / 2 - 0.04, 0.2, 0.08, u, v, 0.6, [0.6, 0.5, 0.38, 0.7]);
      M.thatch.box(cx, cy, z + 0.17, len / n / 2 - 0.07, 0.17, 0.04, u, v, 0.3, [h[0] * 1.9, h[1] * 1.9, h[2] * 1.9, 0.2]);
    } else if (kind < 0.85) {   // a flat basket
      M.thatch.box(cx, cy, z + 0.05, len / n / 2 - 0.06, 0.18, 0.05, u, v, 0.4, [1.1, 0.95, 0.7, 0.4]);
      M.thatch.box(cx, cy, z + 0.11, len / n / 2 - 0.1, 0.14, 0.03, u, v, 0.3, [h[0] * 1.9, h[1] * 1.9, h[2] * 1.9, 0.2]);
    } else {   // a bolt of cloth
      const c = CLOTH[Math.floor(hash(k + i) * CLOTH.length)];
      M.plaster.box(cx, cy, z + 0.07, len / n / 2 - 0.08, 0.12, 0.07, u, v, 0.5, [c[0] * 1.5, c[1] * 1.5, c[2] * 1.5, 0.2]);
    }
  }
}

/// One stall bay: four posts, a trestle board of goods at the front (facing f), a striped cloth
/// awning sloping down toward the front or a little boarded roof, crates and a barrel beside it.
function stall(M, K, c, u, f, W, D, hAt, k, lite) {
  const g = hAt(...c), oak = [0.56, 0.46, 0.36, 0.7], hw = W / 2, hd = D / 2;
  const P = (s, t) => [c[0] + u[0] * s + f[0] * t, c[1] + u[1] * s + f[1] * t];
  for (const m of Object.values(M)) m.cb = g;
  const back = 2.55 + 0.15 * hash(k), front = 2.15;
  for (const [s, t, h] of [[-hw, -hd, back], [hw, -hd, back], [-hw, hd, front], [hw, hd, front]]) { const [x, y] = P(s, t); M.oak.box(x, y, g + h / 2, 0.055, 0.055, h / 2, u, f, 1.2, oak); }
  const cloth = hash(k * 1.9) < 0.68;
  const zb = g + back + 0.04, zf = g + front + 0.04, o = 0.35;   // the awning reaches o past the front posts
  const A = (s, t) => [...P(s, t), zb + (zf - zb) * (t + hd) / (D)];
  if (cloth) {
    const c1 = CLOTH[Math.floor(hash(k * 3.1) * CLOTH.length)], c2 = CLOTH[4], n = 5, w = W + 0.2;
    for (let i = 0; i < n; i++) {
      const s0 = -w / 2 + w * i / n, s1 = s0 + w / n, cc = i % 2 ? c2 : c1, col = [cc[0] * 1.85, cc[1] * 1.85, cc[2] * 1.85, 0.25];
      const p = [A(s0, -hd - 0.1), A(s1, -hd - 0.1), A(s1, hd + o), A(s0, hd + o)], up = [f[0] * 0.25, f[1] * 0.25, 0.97];
      M.plaster.oquad(...p, up, [[0, 0], [0.4, 0], [0.4, 1], [0, 1]], col);
      M.plaster.oquad(...p, [-up[0], -up[1], -up[2]], [[0, 0], [0.4, 0], [0.4, 1], [0, 1]], [col[0] * 0.8, col[1] * 0.8, col[2] * 0.8, 0.25]);
    }
    // the scalloped valance hanging at the front edge
    if (!lite) { const [x, y] = P(0, hd + o); M.plaster.box(x, y, zf - 0.02 - 0.12 + (zb - zf) * (-o / D), w / 2, 0.01, 0.12, u, f, 0.5, [c1[0] * 1.4, c1[1] * 1.4, c1[2] * 1.4, 0.25]); }
  } else {
    // boards on two rafters, a shingled look from above, plain boards from below
    const p = [A(-hw - 0.2, -hd - 0.15), A(hw + 0.2, -hd - 0.15), A(hw + 0.2, hd + o), A(-hw - 0.2, hd + o)], up = [f[0] * 0.25, f[1] * 0.25, 0.97];
    M.clay.cb = zf;
    M.clay.oquad(...p, up, [[0, 0], [W / 2, 0], [W / 2, (D + o) / 2], [0, (D + o) / 2]], [0.7, 0.55, 0.46, 0.6]);
    M.oak.oquad(...p, [-up[0], -up[1], -up[2]], [[0, 0], [W / 1.2, 0], [W / 1.2, D / 1.2], [0, D / 1.2]], [0.5, 0.42, 0.34, 0.8]);
  }
  // the counter at the front, goods on it, a crate and a barrel at the side
  const [bx, by] = P(0, hd - 0.35);
  M.oak.box(bx, by, g + 0.84, hw - 0.1, 0.36, 0.03, u, f, 1.2, [0.66, 0.58, 0.48, 0.6]);
  M.oak.box(bx, by, g + 0.42, hw - 0.2, 0.3, 0.4, u, f, 1.2, [0.5, 0.42, 0.34, 0.8]);   // the trestle's boarded front
  if (!lite) {
    goods(M, bx, by, g + 0.87, u, f, W - 0.4, k);
    const [sx, sy] = P(-hw + 0.45, -hd + 0.5); M.oak.box(sx, sy, g + 0.2, 0.25, 0.25, 0.2, u, f, 0.6, [0.55, 0.45, 0.34, 0.7]);
    const [qx, qy] = P(hw - 0.45, -hd + 0.45);
    M.oak.box(qx, qy, g + 0.38, 0.24, 0.24, 0.38, u, f, 0.5, [0.52, 0.42, 0.32, 0.8]);
    M.oak.box(qx, qy, g + 0.2, 0.25, 0.25, 0.025, u, f, 0.5, [0.16, 0.15, 0.15, 1]); M.oak.box(qx, qy, g + 0.6, 0.25, 0.25, 0.025, u, f, 0.5, [0.16, 0.15, 0.15, 1]);
  }
  // collision: the counter stops a walker (low: the eye may pass over it); the awning is walked under
  K.boxes.push({ c: [bx, by], u, a: hw - 0.1, b: 0.38, eave: g + 0.9, ridge: g + 0.9, alb: 0.3, low: true });
  K.boxes.push({ c, u, a: hw + 0.1, b: hd + 0.2, over: zf - 0.1, eave: zf, ridge: zb, alb: 0.35, low: true });
}

/// An open market house: stone plinths and oak posts all round, braced to the wall plate, tie
/// beams across, a hipped clay roof boarded underneath, trestles of goods under it. Seen through
/// from every side. hall: the bigger one in a square, with a louvred lantern on the ridge.
function marketHouse(M, K, c, u, ha, hb, hAt, seed, lite, blob, hall = false) {
  const v = [-u[1], u[0]], P = (s, t) => [c[0] + u[0] * s + v[0] * t, c[1] + u[1] * s + v[1] * t];
  let g = 1e9; for (const [s, t] of [[-ha, -hb], [ha, -hb], [ha, hb], [-ha, hb], [0, 0]]) g = Math.min(g, hAt(...P(s, t)));
  const ev = g + (hall ? 4.3 : 3.5), stone = [0.86, 0.84, 0.8, 0.6], oak = [0.5, 0.42, 0.34, 0.7];
  for (const m of Object.values(M)) m.cb = g;
  const ns = Math.max(1, Math.round(2 * ha / 3.4)), nt = Math.max(1, Math.round(2 * hb / 3.4));
  const posts = [];
  for (let i = 0; i <= ns; i++) for (const j of [0, nt]) posts.push([-ha + 2 * ha * i / ns, -hb + 2 * hb * j / nt]);
  for (let j = 1; j < nt; j++) for (const i of [0, ns]) posts.push([-ha + 2 * ha * i / ns, -hb + 2 * hb * j / nt]);
  for (const [s, t] of posts) {
    const [x, y] = P(s, t), gp = hAt(x, y);
    M.stone.box(x, y, gp + 0.2, 0.3, 0.3, 0.3, u, v, 3.5, stone);
    M.oak.box(x, y, (gp + 0.5 + ev) / 2, 0.15, 0.15, (ev - gp - 0.5) / 2, u, v, 1.2, oak);
    if (!lite) {   // knee braces up to the plate, along the side and across
      const sa = Math.sign(s) || 1, ta = Math.sign(t) || 1, edgeS = Math.abs(Math.abs(s) - ha) < 0.01, edgeT = Math.abs(Math.abs(t) - hb) < 0.01;
      if (edgeT && Math.abs(s) < ha - 0.01) for (const d of [-1, 1]) M.oak.obox([x + u[0] * d * 0.45, y + u[1] * d * 0.45, ev - 0.55], [u[0] * d * 0.42, u[1] * d * 0.42, 0.42], [v[0] * 0.06, v[1] * 0.06, 0], [0, 0, 0.06], 1.2, oak);
      if (edgeS) M.oak.obox([x - u[0] * sa * 0.45, y - u[1] * sa * 0.45, ev - 0.55], [-u[0] * sa * 0.42, -u[1] * sa * 0.42, 0.42], [v[0] * 0.06, v[1] * 0.06, 0], [0, 0, 0.06], 1.2, oak);
      void ta;
    }
    K.boxes.push({ c: [x, y], u, a: 0.3, b: 0.3, eave: ev, ridge: ev, alb: 0.35, low: true });
  }
  // the wall plates and tie beams
  for (const sd of [1, -1]) { M.oak.box(...P(0, sd * hb), ev + 0.1, ha + 0.2, 0.16, 0.12, u, v, 1.2, oak); M.oak.box(...P(sd * ha, 0), ev + 0.1, 0.16, hb + 0.2, 0.12, u, v, 1.2, oak); }
  for (let i = 1; i < ns; i++) M.oak.box(...P(-ha + 2 * ha * i / ns, 0), ev + 0.12, 0.1, hb, 0.1, u, v, 1.2, oak);
  // hipped clay roof, boards underneath
  const o = 0.7, A = ha + o, B = hb + o, rise = Math.min(A, B) * (hall ? 0.95 : 0.85), ra = Math.max(0.2, A - B), z0 = ev + 0.2, zt = z0 + rise;
  const c00 = [...P(-A, -B), z0], c10 = [...P(A, -B), z0], c11 = [...P(A, B), z0], c01 = [...P(-A, B), z0], t0 = [...P(-ra, 0), zt], t1 = [...P(ra, 0), zt];
  const L = Math.hypot(B, rise), tile = [0.82, 0.62, 0.5, 0.5], board = [0.46, 0.38, 0.3, 0.8];
  M.clay.cb = ev;
  const face = (p, n, w, h) => { M.clay.oquad(...p, n, [[0, 0], [w / 2, 0], [w / 2, h / 2], [0, h / 2]], tile); M.oak.oquad(...p, [-n[0], -n[1], -n[2]], [[0, 0], [w / 1.2, 0], [w / 1.2, h / 1.2], [0, h / 1.2]], board); };
  const fan = (p, n, w, h) => { M.clay.tri(...p, n, [[0, 0], [w / 2, 0], [w / 4, h / 2]], tile); M.oak.tri(p[0], p[2], p[1], [-n[0], -n[1], -n[2]], [[0, 0], [w / 2.4, h / 1.2], [w / 1.2, 0]], board); };
  face([c00, c10, t1, t0], [-v[0] * 0.6, -v[1] * 0.6, 0.8], 2 * A, L);
  face([c11, c01, t0, t1], [v[0] * 0.6, v[1] * 0.6, 0.8], 2 * A, L);
  fan([c10, c11, t1], [u[0] * 0.6, u[1] * 0.6, 0.8], 2 * B, L);
  fan([c01, c00, t0], [-u[0] * 0.6, -u[1] * 0.6, 0.8], 2 * B, L);
  M.clay.box(...P(0, 0), zt + 0.05, ra + 0.05, 0.14, 0.07, u, v, 0.5, [0.7, 0.5, 0.4, 0.6]);
  if (hall) {   // a louvred lantern on the ridge, lead-capped
    const [x, y] = P(0, 0);
    M.oak.box(x, y, zt + 0.6, 0.7, 0.7, 0.6, u, v, 1.2, oak);
    if (!lite) for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) M.shutter.box(x + (u[0] * a + v[0] * b) * 0.71, y + (u[1] * a + v[1] * b) * 0.71, zt + 0.65, a ? 0.02 : 0.42, b ? 0.02 : 0.42, 0.35, u, v, 0.5, [0.3, 0.27, 0.24, 1]);
    M.slate.box(x, y, zt + 1.3, 0.85, 0.85, 0.12, u, v, 0.6, [0.42, 0.44, 0.46, 0.5]);
  }
  // trestles of goods under it: one row down each long side, facing out, and one down the middle when wide
  if (!lite) {
    const rows = [[-(hb - 0.9), -1], [hb - 0.9, 1]]; if (hb > 3.2) rows.push([0, 1]);
    let k = 0;
    for (const [t, sd] of rows) for (let s = -ha + 1.5; s < ha - 1.1; s += 2.9) {
      const [x, y] = P(s, t), z = hAt(x, y), f = [v[0] * sd, v[1] * sd];
      M.oak.box(x, y, z + 0.82, 1.15, 0.42, 0.035, u, f, 1.2, [0.66, 0.58, 0.48, 0.6]);
      for (const e of [-1, 1]) for (const q of [-1, 1]) { const lx = x + u[0] * e * 1.0 + f[0] * q * 0.32, ly = y + u[1] * e * 1.0 + f[1] * q * 0.32; M.oak.box(lx, ly, z + 0.4, 0.035, 0.035, 0.4, u, f, 1.2, oak); }
      goods(M, x, y, z + 0.85, u, f, 2.1, seed * 17 + k++);
      K.boxes.push({ c: [x, y], u, a: 1.15, b: 0.42, eave: z + 0.9, ridge: z + 0.9, alb: 0.3, low: true });
    }
  }
  if (blob) blob(c[0], c[1], ha + 0.6, hb + 0.6, Math.atan2(u[1], u[0]), 0.3);
  K.boxes.push({ c, u, a: A, b: B, over: ev, eave: ev, ridge: zt, alb: 0.4 });
}
