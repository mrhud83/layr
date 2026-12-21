// The lanes of the corner as worn, organic ways: one geometry for the ground masks (ground.js),
// the verges and yard clutter (plants.js, houses.js), where the street view stands and walks
// (street.js) and the lanes drawn in the editor (edit.js), so they all agree.
//
// Each map road line is kept where the map has it, give or take a few metres: its polygon corners
// are eased into worn curves, long straight runs wander a little (a slow meander, 1 to 3 m, seeded
// by where the road lies so it is the same each load), its width swells and narrows along the way,
// opening out at junctions, on the bends, in front of the church and in puddle bays, and it is
// pushed aside (and narrowed if it must be) wherever it would run into a house: a lane may bend
// round a building, never through one. Short cut-across paths are trodden over the inside of sharp
// junctions. The edges are ragged (rag()): the grass bites in and the verge is worn back.

const H = (n) => { let x = Math.imul((n | 0) ^ 0x9e3779b9, 0x85ebca6b); x ^= x >>> 13; x = Math.imul(x, 0xc2b2ae35); x ^= x >>> 16; return (x >>> 0) / 4294967296; };
const smooth = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
/// value noise, 0..1, cheap (integer hash)
export function vnoise(x, y) {
  const i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j, s = (a, b) => H(a * 73856093 ^ b * 19349663);
  const su = u * u * (3 - 2 * u), sv = v * v * (3 - 2 * v);
  return (s(i, j) * (1 - su) + s(i + 1, j) * su) * (1 - sv) + (s(i, j + 1) * (1 - su) + s(i + 1, j + 1) * su) * sv;
}
/// 1-D smooth noise along a lane, -1..1
const n1 = (s, seed) => { const i = Math.floor(s), u = s - i, a = H(i * 7919 + seed * 104729) * 2 - 1, b = H((i + 1) * 7919 + seed * 104729) * 2 - 1; return a + (b - a) * u * u * (3 - 2 * u); };

/// How far the edge of a lane is pushed out (+, grass biting in) or worn back (-) at x, y, in metres.
export function rag(x, y) {
  return (vnoise(x / 2.3, y / 2.3) - 0.5) * 1.5 + (vnoise(x / 0.8 + 31, y / 0.8) - 0.5) * 0.5 + Math.max(0, vnoise(x / 7 + 11, y / 7 - 5) - 0.56) * 5;
}

export function segDist(px, py, ax, ay, bx, by) {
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

/// The houses, for asking how far a point is from the nearest wall: signed distance (negative
/// inside) and the way out (unit vector away from the nearest wall).
export function houseField(walls, cell = 8) {
  const grid = new Map(), K = (i, j) => i * 65536 + j;
  const W = walls.map((w) => {
    let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    for (const [x, y] of w.p) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
    return { p: w.p, x0, y0, x1, y1 };
  });
  W.forEach((w, wi) => {
    for (let j = Math.floor(w.y0 / cell); j <= Math.floor(w.y1 / cell); j++) for (let i = Math.floor(w.x0 / cell); i <= Math.floor(w.x1 / cell); i++) {
      const k = K(i, j); let a = grid.get(k); if (!a) grid.set(k, (a = [])); a.push(wi);
    }
  });
  /// within r metres: { d, gx, gy, w } of the nearest house, or null when none is that close
  function at(x, y, r = 8) {
    let best = null; const seen = new Set();
    for (let j = Math.floor((y - r) / cell); j <= Math.floor((y + r) / cell); j++) for (let i = Math.floor((x - r) / cell); i <= Math.floor((x + r) / cell); i++) {
      const a = grid.get(K(i, j)); if (!a) continue;
      for (const wi of a) {
        if (seen.has(wi)) continue; seen.add(wi);
        const w = W[wi]; if (x < w.x0 - r || x > w.x1 + r || y < w.y0 - r || y > w.y1 + r) continue;
        let dm = 1e9, qx = 0, qy = 0;
        for (let k = 1; k < w.p.length; k++) {
          const [ax, ay] = w.p[k - 1], [bx, by] = w.p[k], vx = bx - ax, vy = by - ay, L = vx * vx + vy * vy || 1;
          const t = Math.max(0, Math.min(1, ((x - ax) * vx + (y - ay) * vy) / L)), cx = ax + vx * t, cy = ay + vy * t, d = Math.hypot(x - cx, y - cy);
          if (d < dm) { dm = d; qx = cx; qy = cy; }
        }
        const inside = insideRing(w.p, x, y), d = inside ? -dm : dm;
        if (!best || d < best.d) {
          let gx = x - qx, gy = y - qy; const g = Math.hypot(gx, gy) || 1; gx /= g; gy /= g;
          if (inside) { gx = -gx; gy = -gy; }
          best = { d, gx, gy, w: wi, ring: w.p };
        }
      }
    }
    return best;
  }
  return { at, inside: (x, y) => { const h = at(x, y, 0.01); return !!h && h.d < 0; } };
}

/// Resample a polyline every `step` metres (ends kept).
function resample(p, step) {
  const out = [p[0].slice()];
  for (let k = 1; k < p.length; k++) {
    const [ax, ay] = p[k - 1], [bx, by] = p[k], L = Math.hypot(bx - ax, by - ay), n = Math.max(1, Math.round(L / step));
    for (let i = 1; i <= n; i++) out.push([ax + (bx - ax) * i / n, ay + (by - ay) * i / n]);
  }
  return out;
}
const lineSeed = (p) => { const a = p[0], b = p[p.length - 1]; return Math.floor(Math.abs(Math.round(a[0] * 10) * 31 + Math.round(a[1] * 10) * 17 + Math.round(b[0] * 10) * 13 + Math.round(b[1] * 10) * 7)) % 1000003; };
// The travelled way only, at the width carts and feet wear it: lanes 3-4.2 m, main streets 5.8-6.6 m (a little more where it wanders and opens out)
// (the map's road widths are the whole street between the fronts; the margins by the house
// fronts are paving, gutters and verges, ground.js and houses.js)
export const baseHalf = (l) => (l.k === "trail" ? Math.min(1.0, l.w * 0.5) : l.k === "cut" ? 0.85 : l.k === "main" ? Math.max(2.9, Math.min(3.3, l.w * 0.26)) : Math.max(1.5, Math.min(2.1, l.w * 0.4)));
const isRoad = (l) => l.k !== "trail" && l.k !== "cut";

/// Shape one lane: { p: [[x, y]...] every metre, hw: half widths, dir: compass bearings }.
/// junctions: points where lanes meet (the line is held to the map there); houses: houseField.
export function shapeLane(l, { houses = null, junctions = [], landmark = null, amp = 1, seed = null } = {}) {
  // (a street's kind, streets.js, sets how wide it is worn: a back lane narrow, a high street broad)
  const sd = seed ?? lineSeed(l.p), road = isRoad(l), hw0 = l.wk ? Math.max(road ? 1.3 : 0.45, baseHalf(l) * l.wk) : baseHalf(l);
  const o = resample(l.p, 1), n = o.length;
  const S = new Float32Array(n); for (let i = 1; i < n; i++) S[i] = S[i - 1] + Math.hypot(o[i][0] - o[i - 1][0], o[i][1] - o[i - 1][1]);
  const L = S[n - 1];
  // corners eased: a moving average (6 m either side, twice), the ends held
  let c = o.map((q) => q.slice());
  for (let pass = 0; pass < 2; pass++) {
    const nc = c.map((q) => q.slice());
    for (let i = 1; i < n - 1; i++) {
      const w = Math.min(6, i, n - 1 - i); let sx = 0, sy = 0, m = 0;
      for (let k = -w; k <= w; k++) { sx += c[i + k][0]; sy += c[i + k][1]; m++; }
      nc[i] = [sx / m, sy / m];
    }
    c = nc;
  }
  // how far each point is from the nearest junction (the meander fades there, the lane opens out)
  const dj = new Float32Array(n).fill(1e9);
  for (let i = 0; i < n; i++) for (const J of junctions) dj[i] = Math.min(dj[i], Math.hypot(o[i][0] - J[0], o[i][1] - J[1]));
  // tangents and normals of the eased line
  const tang = (i) => { const a = c[Math.max(0, i - 2)], b = c[Math.min(n - 1, i + 2)], dx = b[0] - a[0], dy = b[1] - a[1], g = Math.hypot(dx, dy) || 1; return [dx / g, dy / g]; };
  // the meander: two slow waves, seeded by where the road lies
  const A = (road ? 1.0 + H(sd * 3 + 1) * 1.6 : 0.5 + H(sd * 3 + 1) * 0.7) * amp;
  const l1 = 32 + H(sd * 5 + 2) * 28, l2 = 20 + H(sd * 7 + 3) * 8, p1 = H(sd * 11 + 4) * 6.283, p2 = H(sd * 13 + 5) * 6.283;
  // puddle bays: a bulge to one side every 25..45 m
  const bays = [];
  if (road) for (let s = 12 + H(sd * 17) * 20; s < L - 8; s += 25 + H(sd * 19 + s) * 20) bays.push({ s, side: H(sd * 23 + s) < 0.5 ? -1 : 1, b: 0.5 + H(sd * 29 + s) * 0.6, len: 2 + H(sd * 31 + s) * 2 });
  const P = [], HW = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const s = S[i], [tx, ty] = tang(i), nx = -ty, ny = tx;
    const fade = smooth(0, 10, Math.min(s, L - s)) * smooth(4, 16, dj[i]);
    let off = A * fade * (0.65 * Math.sin(6.283 * s / l1 + p1) + 0.35 * Math.sin(6.283 * s / l2 + p2));
    // and it keeps more to one side of the street than the other for long stretches
    if (road) off += 0.9 * amp * smooth(0, 10, Math.min(s, L - s)) * smooth(4, 14, dj[i]) * n1(s / 48, sd + 3);
    // width: swelling and narrowing along the way
    let hw = hw0 * (1 + (road ? 0.1 : 0.12) * n1(s / 14, sd) + 0.05 * n1(s / 4.5, sd + 7));
    if (road) hw += (0.15 * hw0 + 0.5) * (1 - smooth(2, 10, dj[i]));   // opening out where lanes meet
    for (const b of bays) { const g = Math.exp(-(((s - b.s) / b.len) ** 2)); hw += b.b * 0.5 * g; off += b.side * b.b * 0.5 * g; }
    if (landmark && road) {   // the open ground in front of the church
      const dx = o[i][0] - landmark.c[0], dy = o[i][1] - landmark.c[1], dl = Math.hypot(dx, dy) - Math.max(landmark.a, landmark.b);
      hw += 1.0 * (1 - smooth(3, 16, dl));
    }
    P.push([c[i][0] + nx * off, c[i][1] + ny * off]); HW[i] = hw;
  }
  // the bends worn wider: by how sharply the line turns over 8 m
  if (road) for (let i = 4; i < n - 4; i++) {
    const a = P[i - 4], b = P[i], d = P[i + 4];
    const t1 = Math.atan2(b[1] - a[1], b[0] - a[0]), t2 = Math.atan2(d[1] - b[1], d[0] - b[0]);
    let da = Math.abs(t2 - t1); if (da > Math.PI) da = 2 * Math.PI - da;
    HW[i] += Math.min(0.8, da * 1.0);
  }
  // kept to within 3 m of the map's line
  const clampTo = (i, cap) => { const dx = P[i][0] - o[i][0], dy = P[i][1] - o[i][1], d = Math.hypot(dx, dy); if (d > cap) { P[i][0] = o[i][0] + dx / d * cap; P[i][1] = o[i][1] + dy / d * cap; } };
  for (let i = 0; i < n; i++) clampTo(i, 3);
  // round the houses: pushed aside (up to 3.5 m off the map's line), narrowed if it must be
  const floor = road ? Math.max(1.3, hw0 * 0.7) : Math.max(0.45, hw0 * 0.6);
  let squeezed = 0;
  if (houses) {
    const k95 = road ? 0.95 : 1;
    const short = (x, y, i) => { const need = HW[i] * k95 + 0.4, h = houses.at(x, y, need + 1); return h ? Math.max(0, need - h.d) : 0; };
    // each point: the place across the lane (or the map's own point) that clears the houses best,
    // nearest where the lane wanted to be
    const want = P.map((v) => v.slice()), best = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const s0 = short(P[i][0], P[i][1], i); best[i] = s0; if (s0 <= 0) continue;
      const a = P[Math.max(0, i - 2)], b = P[Math.min(n - 1, i + 2)], g = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / g, ny = (b[0] - a[0]) / g;
      let bc = s0 * 10, bp = P[i];
      const cands = [o[i]]; for (let t = -3.5; t <= 3.5; t += 0.25) cands.push([want[i][0] + nx * t, want[i][1] + ny * t]);
      for (const q of cands) {
        if (Math.hypot(q[0] - o[i][0], q[1] - o[i][1]) > 3.5) continue;
        const sh = short(q[0], q[1], i), c = sh * 10 + Math.hypot(q[0] - want[i][0], q[1] - want[i][1]);
        if (c < bc) { bc = c; bp = q; best[i] = sh; }
      }
      P[i] = bp.slice();
    }
    // eased so the lane bends rather than kinks, never back into a house
    for (let it = 0; it < 3; it++) {
      const q = P.map((v) => v.slice());
      for (let i = 2; i < n - 2; i++) for (const k of [0, 1]) q[i][k] = (P[i - 2][k] + 2 * P[i - 1][k] + 3 * P[i][k] + 2 * P[i + 1][k] + P[i + 2][k]) / 9;
      for (let i = 2; i < n - 2; i++) { const sh = short(q[i][0], q[i][1], i); if (sh <= best[i] + 0.05) { P[i] = q[i]; best[i] = Math.min(best[i], sh); } }
    }
    for (let i = 0; i < n; i++) {
      const h = houses.at(P[i][0], P[i][1], HW[i] + 1);
      if (h && h.d < HW[i] * k95 + 0.4) { const fit = (h.d - 0.4) / k95; if (fit < HW[i]) HW[i] = Math.max(floor, fit); if (h.d < 0.2) squeezed++; }
    }
  }
  const dir = new Float32Array(n);
  for (let i = 0; i < n; i++) { const a = P[Math.max(0, i - 1)], b = P[Math.min(n - 1, i + 1)]; dir[i] = Math.atan2(b[0] - a[0], b[1] - a[1]) * 180 / Math.PI; }
  return { k: l.k, w: l.w, hw0, road, p: P, hw: HW, dir, orig: o, squeezed, seed: sd, ch: l.ch || null, cw: l.cw || null, s: l.s || "" };
}

/// A street the map draws as two one-way lines a few metres apart (a dual carriageway: Old Town's
/// main streets) is one travelled way down its middle: where two main lines run side by side
/// (2-16 m apart, parallel) the longer is moved to the line between them and the shorter is dropped
/// there (what is left of it, 8 m or more, stays a lane).
export function mergeTwins(src) {
  const mains = src.filter((l) => l.k === "main" && l.p.length > 1);
  if (mains.length < 2) return src;
  const rs = new Map(mains.map((l) => [l, resample(l.p, 2)]));
  const box = (p) => { let a = 1e9, b = 1e9, c = -1e9, d = -1e9; for (const [x, y] of p) { a = Math.min(a, x); b = Math.min(b, y); c = Math.max(c, x); d = Math.max(d, y); } return [a - 16, b - 16, c + 16, d + 16]; };
  const bx = new Map(mains.map((l) => [l, box(rs.get(l))]));
  const dirAt = (p, i) => { const a = p[Math.max(0, i - 1)], b = p[Math.min(p.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], g = Math.hypot(dx, dy) || 1; return [dx / g, dy / g]; };
  /// the nearest twin point to point i of line A among lines Bs: [distance, point] or null
  const twin = (A, i, Bs) => {
    const pa = rs.get(A), q = pa[i], ta = dirAt(pa, i); let best = null;
    for (const B of Bs) {
      if (B === A) continue; const b = bx.get(B); if (q[0] < b[0] || q[0] > b[2] || q[1] < b[1] || q[1] > b[3]) continue;
      const pb = rs.get(B);
      for (let j = 0; j < pb.length; j++) {
        const d = Math.hypot(pb[j][0] - q[0], pb[j][1] - q[1]); if (d < 2 || d > 16 || (best && d >= best[0])) continue;
        const tb = dirAt(pb, j); if (Math.abs(ta[0] * tb[0] + ta[1] * tb[1]) < 0.94) continue;
        best = [d, pb[j]];
      }
    }
    return best;
  };
  const order = [...mains].sort((a, b) => rs.get(b).length - rs.get(a).length), rank = new Map(order.map((l, i) => [l, i]));
  const out = src.filter((l) => !rs.has(l));
  for (const A of order) {
    const pa = rs.get(A), keep = [], moved = pa.map((q) => q.slice());
    const longer = order.filter((B) => rank.get(B) < rank.get(A)), shorter = order.filter((B) => rank.get(B) > rank.get(A));
    for (let i = 0; i < pa.length; i++) {
      if (twin(A, i, longer)) { keep.push(false); continue; }   // paired with a longer line: that one carries the street here
      keep.push(true);
      const t = twin(A, i, shorter); if (t) moved[i] = [(pa[i][0] + t[1][0]) / 2, (pa[i][1] + t[1][1]) / 2];
    }
    let run = [];
    const flush = () => { if (run.length >= 5) out.push({ ...A, p: run }); run = []; };
    for (let i = 0; i < pa.length; i++) { if (keep[i]) run.push(moved[i]); else flush(); }
    flush();
  }
  return out;
}

/// Lines cut at the junctions that lie along them (not within 20 m of an end or of another cut):
/// each piece keeps the line's fields, with `street` (the line it came from) and `block` (its order).
export function splitAt(src, J) {
  const out = [];
  src.forEach((l, si) => {
    const S = [0]; for (let k = 1; k < l.p.length; k++) S.push(S[k - 1] + Math.hypot(l.p[k][0] - l.p[k - 1][0], l.p[k][1] - l.p[k - 1][1]));
    const L = S[S.length - 1], at = [];
    for (const j of J) {
      let bd = 2.5, bs = -1;
      for (let k = 1; k < l.p.length; k++) {
        const [ax, ay] = l.p[k - 1], [bx, by] = l.p[k], vx = bx - ax, vy = by - ay, L2 = vx * vx + vy * vy || 1, t = Math.max(0, Math.min(1, ((j[0] - ax) * vx + (j[1] - ay) * vy) / L2));
        const d = Math.hypot(ax + vx * t - j[0], ay + vy * t - j[1]); if (d < bd) { bd = d; bs = S[k - 1] + (S[k] - S[k - 1]) * t; }
      }
      if (bs > 20 && bs < L - 20) at.push(bs);
    }
    at.sort((a, b) => a - b);
    const cuts = []; for (const s of at) if (s - (cuts.length ? cuts[cuts.length - 1] : 0) >= 20 && L - s >= 20) cuts.push(s);
    if (!cuts.length) { out.push({ ...l, street: si, block: 0 }); return; }
    const pt = (s) => { let k = 1; while (k < S.length - 1 && S[k] < s) k++; const t = (s - S[k - 1]) / ((S[k] - S[k - 1]) || 1); return [l.p[k - 1][0] + (l.p[k][0] - l.p[k - 1][0]) * t, l.p[k - 1][1] + (l.p[k][1] - l.p[k - 1][1]) * t]; };
    const bounds = [0, ...cuts, L];
    for (let b = 0; b + 1 < bounds.length; b++) {
      const s0 = bounds[b], s1 = bounds[b + 1], piece = [pt(s0)];
      for (let k = 0; k < l.p.length; k++) if (S[k] > s0 + 1e-6 && S[k] < s1 - 1e-6) piece.push(l.p[k].slice());
      piece.push(pt(s1));
      out.push({ ...l, p: piece, street: si, block: b });
    }
  });
  return out;
}

/// Every lane of the corner shaped, the cut-across paths trodden at sharp junctions, and the
/// questions the rest of the corner asks of them.
export function organicLanes(lines, { walls = [], landmark = null, extra = [], flat = false, character = null } = {}) {
  const houses = walls.length ? houseField(walls) : null;
  const src = mergeTwins(lines.filter((l) => l.p && l.p.length > 1)).map((l) => ({ ...l }));
  // junctions: a lane's end on another lane (or on another lane's end)
  const ends = [];
  src.forEach((l, li) => { ends.push({ li, at: 0, q: l.p[0] }); ends.push({ li, at: 1, q: l.p[l.p.length - 1] }); });
  const J = [];
  for (const e of ends) {
    let hit = false;
    for (let lj = 0; lj < src.length && !hit; lj++) {
      if (lj === e.li) continue;
      const p = src[lj].p, tol = Math.max(1.5, baseHalf(src[lj]));
      for (let k = 1; k < p.length; k++) if (segDist(e.q[0], e.q[1], ...p[k - 1], ...p[k]) < tol) { hit = true; break; }
    }
    if (hit && !J.some((j) => Math.hypot(j[0] - e.q[0], j[1] - e.q[1]) < 3)) J.push(e.q.slice());
  }
  // each street's kind (streets.js: what it is made of, how wide, what lines it), set on the lines;
  // a long street is cut at the junctions along it, so its kind may change there (and only there)
  if (character && !flat) { const cut = splitAt(src, J); src.length = 0; src.push(...cut); }
  const kinds = character && !flat ? character(src, { J, houses }) : null;
  const list = flat ? [] : src.map((l) => shapeLane(l, { houses, junctions: J, landmark }));
  for (const x of extra) list.push({ ...shapeLane(x, { houses, junctions: J, landmark, amp: 0.3 }), extra: true });
  // cut-across paths over the inside of sharp junctions
  const cuts = [];
  if (!flat) for (const j of J) {
    const br = [];   // branches: unit directions out of the junction along each road lane, 9 m out
    for (const ln of list) {
      if (!ln.road) continue;
      let bi = -1, bd = 1e9;
      ln.p.forEach((q, i) => { const d = Math.hypot(q[0] - j[0], q[1] - j[1]); if (d < bd) { bd = d; bi = i; } });
      if (bd > ln.hw0 + 2) continue;
      for (const sg of [-1, 1]) { const t = bi + sg * 9; if (t >= 0 && t < ln.p.length) br.push({ ln, i: bi, sg, a: Math.atan2(ln.p[t][1] - j[1], ln.p[t][0] - j[0]) }); }
    }
    for (let a = 0; a < br.length; a++) for (let b = a + 1; b < br.length; b++) {
      let da = Math.abs(br[a].a - br[b].a); if (da > Math.PI) da = 2 * Math.PI - da;
      if (da < 0.3 || da > 1.75) continue;
      // a slight bow toward the corner, as feet cut it; square corners only worn across near in
      const at = (r, m) => { const t = Math.max(0, Math.min(r.ln.p.length - 1, r.i + r.sg * m)); return { q: r.ln.p[t], hw: r.ln.hw[t] }; };
      const reach = da > 1.3 ? 6 + 0.5 * (br[a].ln.hw0 + br[b].ln.hw0) : 9 + 0.5 * (br[a].ln.hw0 + br[b].ln.hw0);
      const ea = at(br[a], Math.round(reach)), eb = at(br[b], Math.round(reach)); br[a].q = ea.q; br[a].hw = ea.hw; br[b].q = eb.q; br[b].hw = eb.hw;
      const A = br[a].q, B = br[b].q, mx = (A[0] + B[0]) / 2, my = (A[1] + B[1]) / 2, m = [mx + (j[0] - mx) * 0.25, my + (j[1] - my) * 0.25];
      if (Math.hypot(m[0] - j[0], m[1] - j[1]) < Math.max(br[a].hw, br[b].hw) + 1.2) continue;   // inside the lanes already
      const path = resample([A, m, B], 1);
      if (houses && path.some(([x, y]) => { const h = houses.at(x, y, 1.6); return h && h.d < 1.3; })) continue;
      cuts.push(shapeLane({ k: "cut", w: 1.7, p: [A, m, B] }, { houses, amp: 0.4 }));
    }
  }
  const all = [...list, ...cuts];

  // a grid of segments for the questions below
  const CELL = 6, grid = new Map(), K = (i, j) => i * 65536 + j;
  all.forEach((ln, li) => {
    for (let k = 1; k < ln.p.length; k++) {
      const [ax, ay] = ln.p[k - 1], [bx, by] = ln.p[k], r = Math.max(ln.hw[k], ln.hw[k - 1]);
      for (let j = Math.floor((Math.min(ay, by) - r) / CELL); j <= Math.floor((Math.max(ay, by) + r) / CELL); j++)
        for (let i = Math.floor((Math.min(ax, bx) - r) / CELL); i <= Math.floor((Math.max(ax, bx) + r) / CELL); i++) {
          const key = K(i, j); let a = grid.get(key); if (!a) grid.set(key, (a = [])); a.push(li * 100000 + k);
        }
    }
  });
  /// the nearest lane edge: { e: distance past the edge (negative inside), d: from the centre line, hw, dir, lane }
  function nearest(x, y, reach = 12, roadsOnly = false) {
    let best = null;
    // Each segment is already indexed with its maximum half-width.
    // Limit query cells to the actual reach on either side of this point.
    const minI = Math.floor((x - reach) / CELL), maxI = Math.floor((x + reach) / CELL);
    const minJ = Math.floor((y - reach) / CELL), maxJ = Math.floor((y + reach) / CELL);
    for (let j = minJ; j <= maxJ; j++) for (let i = minI; i <= maxI; i++) {
      const a = grid.get(K(i, j)); if (!a) continue;
      for (const code of a) {
        const ln = all[Math.floor(code / 100000)], k = code % 100000;
        if (roadsOnly && (!ln.road || ln.extra)) continue;
        const [ax, ay] = ln.p[k - 1], [bx, by] = ln.p[k], vx = bx - ax, vy = by - ay, L = vx * vx + vy * vy || 1;
        const t = Math.max(0, Math.min(1, ((x - ax) * vx + (y - ay) * vy) / L)), d = Math.hypot(x - ax - vx * t, y - ay - vy * t);
        const hw = ln.hw[k - 1] + (ln.hw[k] - ln.hw[k - 1]) * t, e = d - hw;
        if (!best || e < best.e) best = { e, d, hw, dir: ln.dir[k], lane: ln };
      }
    }
    return best;
  }
  // the whole street as the map has it (its full width, both lines of a twin), for what should
  // not stand in a street even where the travelled way down it is narrow (a grove of trees)
  const sg = new Map();
  for (const l of lines) {
    if (!l.p || l.p.length < 2 || l.k === "trail" || l.k === "track" || !l.w) continue;
    for (let k = 1; k < l.p.length; k++) {
      const [ax, ay] = l.p[k - 1], [bx, by] = l.p[k], r = l.w / 2;
      for (let j = Math.floor((Math.min(ay, by) - r) / CELL); j <= Math.floor((Math.max(ay, by) + r) / CELL); j++)
        for (let i = Math.floor((Math.min(ax, bx) - r) / CELL); i <= Math.floor((Math.max(ax, bx) + r) / CELL); i++) { const key = K(i, j); let a = sg.get(key); if (!a) sg.set(key, (a = [])); a.push([ax, ay, bx, by, r]); }
    }
  }
  const inStreet = (x, y, pad = 0) => {
    const R = Math.ceil(pad / CELL) + 1, ci = Math.floor(x / CELL), cj = Math.floor(y / CELL);
    for (let j = cj - R; j <= cj + R; j++) for (let i = ci - R; i <= ci + R; i++) { const a = sg.get(K(i, j)); if (a) for (const [ax, ay, bx, by, r] of a) if (segDist(x, y, ax, ay, bx, by) < r + pad) return true; }
    return false;
  };
  return {
    list: all, lanes: list, cuts, junctions: J, houses,
    nearest, inStreet,
    /// on a road lane (not a footpath or a cut), within pad metres of its edge
    onRoad: (x, y, pad = 0) => { const b = nearest(x, y, Math.max(0, pad), true); return !!b && b.e < pad; },
    /// distance past the nearest lane's edge (any lane), metres; large when none is near
    edge: (x, y, reach = 14) => { const b = nearest(x, y, reach); return b ? b.e : 1e9; },
    /// points along the lanes every 2 m, with the lane's bearing: where an eye may stand
    spots(bound = 1e9) {
      const out = [];
      for (const ln of list) for (let i = 0; i < ln.p.length; i += 2) if (Math.hypot(...ln.p[i]) < bound) out.push([ln.p[i][0], ln.p[i][1], ln.dir[i], ln.hw[i]]);
      return out;
    },
    stats: () => ({ lanes: list.length, cuts: cuts.length, junctions: J.length, squeezed: all.reduce((s, l) => s + l.squeezed, 0), kinds }),
  };
}

/// Draw a shaped lane into a distance field of N x N texels over [-R, R] (row 0 at +R): per texel
/// the distance to the nearest lane's centre (raw, metres, capped at DMAX) and that lane's half
/// width; a wider lane wins where two meet, so junctions open out. get(o) -> [d, hw], set(o, d, hw).
/// The stored distance has the ragged edge folded in (rag()), only past the lane's core, so the
/// ruts and the crown keep to the curve.
export function rasterLane(ln, { N, R, DMAX = 12, get, set, ragged = false }) {
  const ca = N / (2 * R);
  for (let k = 1; k < ln.p.length; k++) {
    const [ax, ay] = ln.p[k - 1], [bx, by] = ln.p[k], ha = ln.hw[k - 1], hb = ln.hw[k];
    const reach = Math.min(DMAX, Math.max(ha, hb) * 1.5 + 5);
    const i0 = Math.max(0, Math.floor((Math.min(ax, bx) - reach + R) * ca)), i1 = Math.min(N - 1, Math.ceil((Math.max(ax, bx) + reach + R) * ca));
    const j0 = Math.max(0, Math.floor((R - Math.max(ay, by) - reach) * ca)), j1 = Math.min(N - 1, Math.ceil((R - Math.min(ay, by) + reach) * ca));
    const vx = bx - ax, vy = by - ay, L2 = vx * vx + vy * vy || 1;
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
      const x = i / ca - R, y = R - j / ca, t = Math.max(0, Math.min(1, ((x - ax) * vx + (y - ay) * vy) / L2));
      const d = Math.hypot(x - ax - vx * t, y - ay - vy * t); if (d > reach) continue;
      const hw = ha + (hb - ha) * t, o = j * N + i, [d0, h0] = get(o);
      if (d - hw < d0 - h0) set(o, ragged ? Math.max(0, Math.min(DMAX, d + rag(x, y) * smooth(hw * 0.85, hw * 1.35, d))) : d, hw);
    }
  }
}
/// (ragged: fold the ragged edge in as it is drawn, for a lane added later, edit.js.)
/// After all lanes are drawn: fold the ragged edge into the stored distances.
export function raggedField({ N, R, DMAX = 12, dist, half }) {
  const ca = N / (2 * R);
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const o = j * N + i, d = dist[o], hw = half[o]; if (d >= DMAX || hw <= 0) continue;
    const k = smooth(hw * 0.85, hw * 1.35, d); if (k <= 0) continue;
    dist[o] = Math.max(0, Math.min(DMAX, d + rag(i / ca - R, R - j / ca) * k));
  }
}
