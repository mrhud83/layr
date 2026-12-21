// The inside of the home, planned from the house as it is built outside (houses.js records it):
// its footprint, wall thickness, floor heights, roof, the windows and door where the outside has
// them, and the chimney stack. Pure numbers, no drawing (interior.js draws it), so the tests can
// check it: every room reached by doors and the stair, nothing standing in a wall or in anything
// else, the same plan every time for the same house.
//
// Frame: the house's own plan axes, s along the ridge (u), t across (v), metres from the house's
// middle; z up from the ground floor's surface. Rooms are rectangles [s0, s1, t0, t1] inside the
// walls; partitions are the cuts between them.
//
// Ground floor: an entry (a passage from the front door), a hall-kitchen with the hearth on the
// chimney's end wall, a parlour, a pantry; a timber stair climbs from the entry or the hall.
// Upper floor, under the roof: a landing round the stair's well, two or three bedrooms and a
// small washroom, each opening off the landing.
import { RECIPES } from "./furniture.js";

export const T_EXT = 0.38, T_UP = 0.26, PART = 0.12, DOOR_W = 0.84, DOOR_H = 2.0;
const GRID = 0.5, EPS = 1e-6;

const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
function rng(seed) { let a = (Math.floor(seed * 1e6) ^ 0x9e3779b9) >>> 0; return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

// ---- the house, in its own frame ----
/// The record houses.js keeps of the home, turned into the house's own frame (see the top).
export function localSpec(home) {
  const { c, u, v, a, b } = home;
  const toL = ([x, y]) => [(x - c[0]) * u[0] + (y - c[1]) * u[1], (x - c[0]) * v[0] + (y - c[1]) * v[1]];
  const z0 = home.gTop + 0.15, f1 = home.floor1 - z0, eave = home.eave - z0, ridge = home.ridge - z0;
  const jet = home.jet && !home.gableFront ? home.jet : 0;
  const up = { t0: -b - (home.front === -1 ? jet : 0), t1: b + (home.front === 1 ? jet : 0) };
  const ops = [];
  for (const o of home.ops || []) {
    const P0 = toL(o.p0), P1 = toL(o.p1);
    const ax = Math.abs(P0[0] - P1[0]) < 0.05 ? "s" : "t";   // the wall line: s = const, or t = const
    const at = ax === "s" ? (P0[0] + P1[0]) / 2 : (P0[1] + P1[1]) / 2;
    const lo = Math.min(ax === "s" ? P0[1] : P0[0], ax === "s" ? P1[1] : P1[0]), hi = Math.max(ax === "s" ? P0[1] : P0[0], ax === "s" ? P1[1] : P1[0]);
    const zz0 = o.z0 - z0, zz1 = o.z1 - z0;
    ops.push({ ax, at, sg: Math.sign(at), lo, hi, z0: zz0, z1: zz1, door: o.door, shut: o.shut, floor: zz0 < f1 - 0.3 ? 0 : 1 });
  }
  for (const g of home.gables || []) ops.push({ ax: "s", at: g.e * a, sg: g.e, lo: g.t - g.ww, hi: g.t + g.ww, z0: g.z0 - z0, z1: g.z1 - z0, door: false, shut: false, floor: 1, gable: true });
  const ch = home.chimney ? { e: home.chimney.e, t: home.chimney.t } : { e: home.frontSide === 0 ? -1 : 1, t: 0 };
  const hip = home.hip || [0, 0], run = Math.min(home.bF ?? b, home.bB ?? b) + (home.roofK === "thatch" ? 0.55 : 0.38);
  const S = { a, b, z0, f1, eave, ridge, pitch: home.pitch, jet, up, ops, chimney: ch, frontSide: home.frontSide, front: home.front, gableFront: home.gableFront,
    party: (home.nbr || [-1, -1, -1, -1]).map((n) => n >= 0), hip, rsA: home.rsA ?? -a, rsB: home.rsB ?? a, sA: home.sA ?? -a, sB: home.sB ?? a, run, roofK: home.roofK, kind: home.kind };
  /// The underside of the roof over the upper floor at (s, t): the slopes, and the hips at the ends.
  S.ceil = (s, t) => {
    let z = ridge - Math.abs(t) * home.pitch - 0.24;
    if (hip[0] && s < S.rsA) z = Math.min(z, ridge - (S.rsA - s) * run * home.pitch / Math.max(0.3, S.rsA - S.sA) - 0.24);
    if (hip[1] && s > S.rsB) z = Math.min(z, ridge - (s - S.rsB) * run * home.pitch / Math.max(0.3, S.sB - S.rsB) - 0.24);
    return z;
  };
  return S;
}

// ---- rectangles ----
const W = (r) => r[1] - r[0], Hh = (r) => r[3] - r[2], area = (r) => W(r) * Hh(r);
const inR = (r, x, y, m = 0) => x >= r[0] + m && x <= r[1] - m && y >= r[2] + m && y <= r[3] - m;
const over = (A, B, m = 0) => A[0] < B[1] - m && B[0] < A[1] - m && A[2] < B[3] - m && B[2] < A[3] - m;
/// The plan outline of a piece (centre, half sizes, angle) as its four corners.
export function corners(x, y, hw, hd, rot) {
  const c = Math.cos(rot), s = Math.sin(rot);
  return [[-hw, -hd], [hw, -hd], [hw, hd], [-hw, hd]].map(([p, q]) => [x + p * c - q * s, y + p * s + q * c]);
}
/// Do two convex outlines overlap (more than m)? Separating axes.
export function polyOver(P, Q, m = 0.005) {
  for (const S of [P, Q]) for (let i = 0; i < S.length; i++) {
    const a = S[i], b = S[(i + 1) % S.length], nx = b[1] - a[1], ny = a[0] - b[0], L = Math.hypot(nx, ny) || 1;
    let p0 = 1e9, p1 = -1e9, q0 = 1e9, q1 = -1e9;
    for (const p of P) { const d = (p[0] * nx + p[1] * ny) / L; p0 = Math.min(p0, d); p1 = Math.max(p1, d); }
    for (const p of Q) { const d = (p[0] * nx + p[1] * ny) / L; q0 = Math.min(q0, d); q1 = Math.max(q1, d); }
    if (p1 <= q0 + m || q1 <= p0 + m) return false;
  }
  return true;
}
const rectPoly = (r) => [[r[0], r[2]], [r[1], r[2]], [r[1], r[3]], [r[0], r[3]]];

// ---- guillotine layouts: n rooms by straight cuts on a half-metre grid ----
function* splits(r, n, min, G0, grid = GRID) {
  if (n === 1) { yield { leaves: [r], cuts: [] }; return; }
  for (const ax of [0, 1]) {
    const lo = ax ? r[2] : r[0], hi = ax ? r[3] : r[1], g0 = ax ? G0[1] : G0[0];
    for (let c = g0 + Math.ceil((lo + min + PART / 2 - g0) / grid - EPS) * grid; c <= hi - min - PART / 2 + EPS; c += grid) {
      const A = ax ? [r[0], r[1], r[2], c - PART / 2] : [r[0], c - PART / 2, r[2], r[3]], B = ax ? [r[0], r[1], c + PART / 2, r[3]] : [c + PART / 2, r[1], r[2], r[3]];
      const cut = { ax: ax ? "t" : "s", at: c, lo: ax ? r[0] : r[2], hi: ax ? r[1] : r[3] };
      for (let k = 1; k < n; k++) for (const L of splits(A, k, min, G0, grid)) for (const R of splits(B, n - k, min, G0, grid)) yield { leaves: [...L.leaves, ...R.leaves], cuts: [cut, ...L.cuts, ...R.cuts] };
    }
  }
}
/// The stretch two rooms share (across a partition), or null: { ax, at, lo, hi } on the cut line.
function shared(A, B) {
  if (Math.abs(A[1] + PART - B[0]) < 1e-3 || Math.abs(B[1] + PART - A[0]) < 1e-3) { const lo = Math.max(A[2], B[2]), hi = Math.min(A[3], B[3]); if (hi - lo > 0) return { ax: "s", at: A[1] < B[0] ? A[1] + PART / 2 : B[1] + PART / 2, lo, hi }; }
  if (Math.abs(A[3] + PART - B[2]) < 1e-3 || Math.abs(B[3] + PART - A[2]) < 1e-3) { const lo = Math.max(A[0], B[0]), hi = Math.min(A[1], B[1]); if (hi - lo > 0) return { ax: "t", at: A[3] < B[2] ? A[3] + PART / 2 : B[3] + PART / 2, lo, hi }; }
  return null;
}
/// Which edge of room r lies on the outer wall line (ax, at), or null.
function onWall(r, inner, ax, sg) { return ax === "s" ? (sg > 0 ? Math.abs(r[1] - inner[1]) < 1e-3 : Math.abs(r[0] - inner[0]) < 1e-3) : (sg > 0 ? Math.abs(r[3] - inner[3]) < 1e-3 : Math.abs(r[2] - inner[2]) < 1e-3); }
/// Length of the windows of a floor in a room's outer walls.
function windowLen(r, inner, ops, floor) { let L = 0; for (const o of ops) if (o.floor === floor && !o.door && onWall(r, inner, o.ax, o.sg)) L += Math.max(0, Math.min(o.hi, o.ax === "s" ? r[3] : r[1]) - Math.max(o.lo, o.ax === "s" ? r[2] : r[0])); return L; }

const ROOM_NAMES = { entry: "Entry", hall: "Hall and kitchen", parlour: "Parlour", pantry: "Pantry", landing: "Landing", bed: "Bedroom", wash: "Washroom" };

// ---- the plan ----
export function planInterior(home, { seed = null } = {}) {
  const S = localSpec(home);
  const sd = seed ?? (home.unit * 0.731 + 0.17);
  const R = rng(sd), J = () => R() * 0.02;   // small seeded jitter for ties
  const T = T_EXT;
  const G = [-S.a + T, S.a - T, -S.b + T, S.b - T];
  const U = [-S.a + T_UP, S.a - T_UP, S.up.t0 + T_UP, S.up.t1 - T_UP];
  const f1 = S.f1;
  // the front door, its inside, and the hearth on the chimney's end wall
  const door = S.ops.find((o) => o.door && o.floor === 0) || { ax: "t", at: S.b, sg: 1, lo: -0.55, hi: 0.55, z0: 0, z1: 2.0, door: true };
  const e = S.chimney.e, ht = Math.max(G[2] + 1.0, Math.min(G[3] - 1.0, S.chimney.t));
  const breast = e > 0 ? [G[1] - 0.55, G[1], ht - 0.95, ht + 0.95] : [G[0], G[0] + 0.55, ht - 0.95, ht + 0.95];
  const mouth = e > 0 ? [breast[0] - 0.75, breast[0], ht - 0.75, ht + 0.75] : [breast[1], breast[1] + 0.75, ht - 0.75, ht + 0.75];
  const flue = e > 0 ? [U[1] - 0.42, U[1], ht - 0.55, ht + 0.55] : [U[0], U[0] + 0.42, ht - 0.55, ht + 0.55];
  const doorIn = door.ax === "s" ? (door.sg > 0 ? [G[1] - 1.0, G[1], door.lo - 0.1, door.hi + 0.1] : [G[0], G[0] + 1.0, door.lo - 0.1, door.hi + 0.1])
    : (door.sg > 0 ? [door.lo - 0.1, door.hi + 0.1, G[3] - 1.0, G[3]] : [door.lo - 0.1, door.hi + 0.1, G[2], G[2] + 1.0]);
  const containsDoor = (r) => onWall(r, G, door.ax, door.sg) && (door.ax === "s" ? r[2] <= door.lo - 0.08 && r[3] >= door.hi + 0.08 : r[0] <= door.lo - 0.08 && r[1] >= door.hi + 0.08);
  const containsHearth = (r) => onWall(r, G, "s", e) && r[2] <= breast[2] + 0.05 && r[3] >= breast[3] - 0.05;

  // ---- ground floor: score every layout of four rooms ----
  const total = area(G);
  const target = { entry: 0.18, hall: 0.38, parlour: 0.28, pantry: 0.13 };
  const cands = [];
  for (const relax of [0, 1]) {
  if (cands.length) break;
  const k = relax ? 0.85 : 1;
  for (const L of splits(G, 4, 1.2 * k, [G[0], G[2]], area(G) < 34 || relax ? 0.25 : GRID)) {
    const lv = L.leaves;
    const ie = lv.findIndex(containsDoor), ih = lv.findIndex(containsHearth);
    if (ie < 0 || ih < 0 || ie === ih) continue;
    const rest = [0, 1, 2, 3].filter((i) => i !== ie && i !== ih);
    for (const [ip, iq] of [[rest[0], rest[1]], [rest[1], rest[0]]]) {
      const role = { entry: lv[ie], hall: lv[ih], parlour: lv[ip], pantry: lv[iq] };
      const mn = (r) => Math.min(W(r), Hh(r)), mx = (r) => Math.max(W(r), Hh(r));
      if (mn(role.entry) < 1.3 * k || mn(role.hall) < 2.5 * k || mn(role.parlour) < 2.1 * k || mn(role.pantry) < 1.25 * k) continue;
      if (!shared(role.entry, role.hall) || shared(role.entry, role.hall).hi - shared(role.entry, role.hall).lo < DOOR_W + 0.35) continue;
      const link = (a, b) => { const s = shared(a, b); return s && s.hi - s.lo >= DOOR_W + 0.35 ? s : null; };
      const pTo = link(role.parlour, role.entry) ? "entry" : link(role.parlour, role.hall) ? "hall" : null;
      const qTo = link(role.pantry, role.hall) ? "hall" : link(role.pantry, role.entry) ? "entry" : link(role.pantry, role.parlour) ? "parlour" : null;
      if (!pTo || !qTo) continue;
      let sc = 0;
      for (const k in target) sc -= Math.abs(area(role[k]) / total - target[k]) * 6;
      sc -= Math.max(0, mx(role.hall) / mn(role.hall) - 1.8) * 0.8 + Math.max(0, mx(role.parlour) / mn(role.parlour) - 1.8) * 0.8 + Math.max(0, area(role.pantry) - 7) * 0.3;
      sc += Math.min(2, windowLen(role.parlour, G, S.ops, 0)) * 0.25 + Math.min(2, windowLen(role.hall, G, S.ops, 0)) * 0.2;
      if (onWall(role.pantry, G, door.ax, door.sg)) sc -= 0.3;
      if (pTo === "entry") sc += 0.2; if (qTo === "hall") sc += 0.3;
      cands.push({ sc: sc + J(), role, cuts: L.cuts, pTo, qTo });
    }
  }
  }
  cands.sort((a, b) => b.sc - a.sc);
  if (!cands.length) throw new Error("no ground floor layout fits this house");

  // stairs: n risers of about 20 cm, steep goings, as small houses had them
  const n = Math.max(10, Math.round(f1 / 0.205)), rise = f1 / n;
  let chosen = null, HEAD = 1.95;
  // a small house first tries a proper stair, then a steep ladder-stair with less headroom
  for (const pass of [{ goings: [0.235, 0.21, 0.185], head: 1.95 }, { goings: [0.16, 0.14], head: 1.8 }]) {
  HEAD = pass.head;
  for (const C of cands.slice(0, 60)) {
    for (const going of pass.goings) {
      const doors = groundDoors(C);
      if (!doors) continue;
      const st = stairFor(C, doors, going);
      if (!st) continue;
      const up = upperFor(st);
      if (!up) continue;
      chosen = { C, doors, st, up }; break;
    }
    if (chosen) break;
  }
  if (chosen) break;
  }
  if (!chosen) throw new Error("no stair fits this house");
  const { C, doors: gDoors, st: stair, up: upper } = chosen;

  /// Doorways between the ground rooms: entry-hall, parlour, pantry; each on the shared stretch,
  /// clear of the hearth and the ends.
  function groundDoors(C) {
    const r = C.role, out = [];
    for (const [a, b] of [["entry", "hall"], ["parlour", C.pTo], ["pantry", C.qTo]]) {
      const s = shared(r[a], r[b]);
      const pos = doorPos(s, [breast, mouth, doorIn], [r[a], r[b]]);
      if (pos == null) return null;
      out.push({ ...s, c: pos, w: DOOR_W, rooms: [a, b] });
    }
    return out;
  }
  /// Where along a shared stretch a doorway goes: the middle-most spot clear of what is given.
  function doorPos(s, avoid, rooms) {
    const lo = s.lo + DOOR_W / 2 + 0.18, hi = s.hi - DOOR_W / 2 - 0.18;
    if (hi < lo) return null;
    const mid = (lo + hi) / 2, opts = [];
    for (let k = 0; k <= 40; k++) { const p = lo + (hi - lo) * (k / 40); opts.push(p); }
    opts.sort((x, y) => Math.abs(x - mid) - Math.abs(y - mid));
    // first clear of everything given; then (a small house) clear of the hearth alone, the
    // doorway's space shared with the front door's
    for (const hard of [avoid, avoid.slice(0, 2)]) for (const p of opts) {
      const z = zoneOf({ ...s, c: p, w: DOOR_W });
      if (hard.some((A) => z.some((Z) => over(Z, A)))) continue;
      if (hard !== avoid && avoid.slice(2).some((A) => over(A, zoneOf({ ...s, c: p, w: DOOR_W }, 0.05)[0]) || over(A, zoneOf({ ...s, c: p, w: DOOR_W }, 0.05)[1]))) continue;
      return p;
    }
    return null;
  }
  /// The clear space either side of a doorway (as two rectangles).
  function zoneOf(d, deep = 0.7) {
    const h = d.w / 2 + 0.05;
    return d.ax === "s" ? [[d.at - deep, d.at, d.c - h, d.c + h], [d.at, d.at + deep, d.c - h, d.c + h]] : [[d.c - h, d.c + h, d.at - deep, d.at], [d.c - h, d.c + h, d.at, d.at + deep]];
  }
  /// A straight stair against a wall of the entry or the hall: its footprint, its foot, the well
  /// it rises through and the floor it arrives on.
  function stairFor(C, doors, going) {
    const run = (n - 1) * going, w = 0.82, out = [];
    const zones = doors.flatMap((d) => zoneOf(d));
    for (const k of ["entry", "hall", "parlour", "pantry"]) {
      const r = C.role[k];
      for (const edge of [0, 1, 2, 3]) {
        const along = edge < 2 ? 1 : 0;   // edges 0, 1: s = r0 / r1 (the stair runs along t); 2, 3: t = r2 / r3
        const q0 = edge === 0 ? r[0] : edge === 1 ? r[1] - w : edge === 2 ? r[2] : r[3] - w;
        const cross = along ? r[1] - r[0] : r[3] - r[2];
        if (cross < w + 0.75) continue;
        const L0 = along ? r[2] : r[0], L1 = along ? r[3] : r[1];
        for (const dir of [1, -1]) {
          for (let p = L0; p <= L1 + EPS; p += 0.1) {
            const b0 = dir > 0 ? p : p, top = p + dir * run;
            const foot0 = dir > 0 ? b0 - 0.9 : b0, foot1 = dir > 0 ? b0 : b0 + 0.9;
            const s0 = Math.min(b0, top), s1 = Math.max(b0, top);
            if (Math.min(foot0, s0) < L0 - EPS || Math.max(foot1, s1) > L1 + EPS) continue;
            const mk = (a0, a1) => (along ? [q0, q0 + w, a0, a1] : [a0, a1, q0, q0 + w]);
            const foot = mk(foot0, foot1), body = mk(s0, s1);
            const blocks = [breast, mouth, doorIn, ...zones];
            if (blocks.some((B) => over(B, body) || over(B, foot))) continue;
            // the well: the stretch over which a climber's head would meet the floor above
            const wl = Math.min(run, (2.05 + 0.25) / f1 * run + 0.1), w0 = dir > 0 ? s1 - wl : s0, w1 = dir > 0 ? s1 : s0 + wl;
            const well = mk(w0, w1), arrive = mk(dir > 0 ? s1 : s0 - 0.95, dir > 0 ? s1 + 0.95 : s0);
            if (!inR(U, arrive[0], arrive[2], -EPS) || !inR(U, arrive[1], arrive[3], -EPS)) continue;
            if (over(arrive, flue) || over(well, flue)) continue;
            // headroom under the roof over the well and where one steps off
            let head = 9;
            for (const [x, y] of rectPoly(well).concat(rectPoly(arrive))) head = Math.min(head, S.ceil(x, y) - f1);
            if (head < HEAD) continue;
            let sc = (k === "entry" ? 1.0 : k === "hall" ? 0.4 : 0) + J();
            // against an outer wall covers windows: a little worse
            for (const o of S.ops) if (o.floor === 0 && !o.door && o.ax === (along ? "s" : "t")) {
              const lineAt = along ? (edge === 0 ? r[0] : r[1]) : (edge === 2 ? r[2] : r[3]);
              if (Math.abs(Math.abs(lineAt) - (along ? G[1] : G[3])) < 1e-3 && Math.sign(lineAt) === o.sg && o.hi > s0 && o.lo < s1) sc -= 0.6;
            }
            // climbing away from the front door, the foot near it
            const dc = door.ax === "s" ? [door.at, (door.lo + door.hi) / 2] : [(door.lo + door.hi) / 2, door.at];
            const fc = [(foot[0] + foot[1]) / 2, (foot[2] + foot[3]) / 2];
            sc -= Math.hypot(fc[0] - dc[0], fc[1] - dc[1]) * 0.08;
            sc += head * 0.05;
            out.push({ sc, room: k, along, dir, w, run, going, rise, n, foot, body, well, arrive, q0, b0, s0, s1, edge });
          }
        }
      }
    }
    out.sort((a, b) => b.sc - a.sc);
    return out[0] || null;
  }
  /// The upper floor round the stair's well: a landing along the stair, the rooms off it.
  function upperFor(st) {
    const A = st.along, best = [];
    const hole = st.well;
    const cr = A ? [U[0], U[1]] : [U[2], U[3]], hq = A ? [hole[0], hole[1]] : [hole[2], hole[3]];
    const L = A ? [U[2], U[3]] : [U[0], U[1]];
    const usable = area(U);
    const endsOpts = (A ? U[3] - U[2] : U[1] - U[0]) > 7 ? [1, 0] : [0];
    for (const endsK of endsOpts) for (const side of [-1, 1]) for (const wk of [0.95, 1.15]) {
      let c0 = side < 0 ? hq[0] - wk : hq[0], c1 = side < 0 ? hq[1] : hq[1] + wk;
      c0 = Math.max(cr[0], c0); c1 = Math.min(cr[1], c1);
      if (c0 - cr[0] < 2.0 + PART) c0 = cr[0];
      if (cr[1] - c1 < 2.0 + PART) c1 = cr[1];
      if (c1 - c0 < 0.8 || (side < 0 ? hq[0] - c0 : c1 - hq[1]) < 0.8) continue;   // a way past the well
      // a long house: rooms across its whole width at the ends, beyond the well and where one
      // steps off the stair, and the landing only as long as it needs to be
      const wa = A ? [Math.min(hole[2], st.arrive[2]), Math.max(hole[3], st.arrive[3])] : [Math.min(hole[0], st.arrive[0]), Math.max(hole[1], st.arrive[1])];
      let l0 = L[0], l1 = L[1];
      const ends = [];
      if (endsK) {
        const cut1 = Math.max(wa[1] + 1.0, L[1] - 3.9), cut0 = Math.min(wa[0] - 1.0, L[0] + 3.9);
        if (L[1] - cut1 - PART >= 2.4) { ends.push(A ? [cr[0], cr[1], cut1 + PART, L[1]] : [cut1 + PART, L[1], cr[0], cr[1]]); l1 = cut1; }
        if (cut0 - PART - L[0] >= 2.4) { ends.push(A ? [cr[0], cr[1], L[0], cut0 - PART] : [L[0], cut0 - PART, cr[0], cr[1]]); l0 = cut0; }
      }
      const strip = A ? [c0, c1, l0, l1] : [l0, l1, c0, c1];
      const sides = [];
      if (c0 > cr[0] + EPS) sides.push(A ? [cr[0], c0 - PART, l0, l1] : [l0, l1, cr[0], c0 - PART]);
      if (c1 < cr[1] - EPS) sides.push(A ? [c1 + PART, cr[1], l0, l1] : [l0, l1, c1 + PART, cr[1]]);
      if (!sides.length && !ends.length) continue;
      const kOpts = ends.length ? [1, 2, 3].map((k) => k).filter((k) => k + ends.length >= 3 && k + ends.length <= 5) : usable > 40 ? [3, 4] : usable < 32 ? [3, 2] : [3];
      for (const k0 of sides.length ? kOpts : [0]) {
        const k = k0;
        const counts = sides.length === 0 ? [[]] : sides.length === 1 ? [[k]] : Array.from({ length: k + 1 }, (_, i) => [i, k - i]);
        for (const cnt of counts) {
          const per = sides.map((sr, i) => slicings(sr, cnt[i], A));
          if (per.some((p) => !p.length)) continue;
          const combos = per.length === 0 ? [[]] : per.length === 1 ? per[0].map((x) => [x]) : per[0].flatMap((x) => per[1].map((y) => [x, y]));
          for (const cmb of combos) {
            const rooms = [...cmb.flat(), ...ends];
            if (rooms.length !== k + ends.length || rooms.length < 2) continue;
            // the smallest is the washroom; the others bedrooms
            const byA = rooms.map((r, i) => [area(r), i]).sort((x, y) => x[0] - y[0]);
            const wash = rooms[byA[0][1]], beds = rooms.filter((r) => r !== wash);
            if (area(wash) < 1.6 || area(wash) > (ends.length ? 9 : 6) || beds.some((r) => area(r) < 4.6 || Math.min(W(r), Hh(r)) < 1.9)) continue;
            if (beds.some((r) => area(r) > 28)) continue;
            let sc = 0;
            const bedA = beds.map(area), mean = bedA.reduce((x, y) => x + y, 0) / bedA.length;
            sc -= bedA.reduce((x, y) => x + Math.abs(y - mean), 0) / mean * 0.8;
            sc += beds.reduce((x, r) => x + Math.min(1.5, windowLen(r, U, S.ops, 1)), 0) * 0.4;
            sc -= area(strip) / usable * 5;
            if (k === 4) sc += 0.3;
            // headroom: a room mostly under the eaves is poor
            for (const r of beds) { const hz = S.ceil((r[0] + r[1]) / 2, (r[2] + r[3]) / 2) - f1; if (hz < 2.1) sc -= (2.1 - hz) * 1.5; }
            // doorways off the landing
            const doors = [];
            let ok = true;
            for (const r of rooms) {
              const s = shared(r, strip);
              if (!s) { ok = false; break; }
              const p = doorPos(s, [[hole[0] - 0.05, hole[1] + 0.05, hole[2] - 0.05, hole[3] + 0.05], flue], [r, strip]);
              if (p == null) { ok = false; break; }
              doors.push({ ...s, c: p, w: DOOR_W, rooms: [r === wash ? "wash" : "bed", "landing"], r });
            }
            if (!ok) continue;
            best.push({ sc: sc + J(), strip, rooms, wash, beds, doors, cuts: [] });
          }
        }
      }
    }
    best.sort((a, b) => b.sc - a.sc);
    return best[0] || null;
  }
  /// Slices of a side block, n rooms along the landing (direction A: along t if A = 1).
  function slicings(sr, n, A) {
    if (n === 0) return [[]];
    const lo = A ? sr[2] : sr[0], hi = A ? sr[3] : sr[1], out = [];
    const rec = (start, left, acc) => {
      if (left === 1) { if (hi - start >= 1.25) out.push([...acc, A ? [sr[0], sr[1], start, hi] : [start, hi, sr[2], sr[3]]]); return; }
      for (let c = start + 1.25; c <= hi - 1.25 * (left - 1) - PART + EPS; c += GRID) rec(c + PART, left - 1, [...acc, A ? [sr[0], sr[1], start, c] : [start, c, sr[2], sr[3]]]);
    };
    rec(lo, n, []);
    return out.slice(0, 400);
  }

  // ---- floors ----
  const rooms0 = Object.entries(C.role).map(([k, r]) => ({ id: k, kind: k, name: ROOM_NAMES[k], r }));
  let bi = 0;
  const rooms1 = [{ id: "landing", kind: "landing", name: ROOM_NAMES.landing, r: upper.strip }, ...upper.rooms.map((r) => r === upper.wash ? { id: "wash", kind: "wash", name: ROOM_NAMES.wash, r } : { id: "bed" + ++bi, kind: "bed", name: ROOM_NAMES.bed + (upper.beds.length > 1 ? " " + bi : ""), r })];
  const idOf1 = (r) => rooms1.find((q) => q.r === r).id;
  const parts0 = partitionsOf(rooms0.map((q) => q.r), gDoors);
  const doors1 = upper.doors.map((d) => ({ ...d, rooms: [idOf1(d.r), "landing"], r: undefined }));
  const parts1 = partitionsOf(rooms1.map((q) => q.r), doors1);
  const floors = [
    { z: 0, h: f1, inner: G, rooms: rooms0, doors: gDoors, parts: parts0, T: T_EXT },
    { z: f1, h: null, inner: U, rooms: rooms1, doors: doors1, parts: parts1, T: T_UP },
  ];
  const plan = { spec: S, floors, stair, hearth: { e, t: ht, breast, mouth, flue }, door, doorIn, items: [] };
  furnish(plan, R);
  return plan;
}

/// The partition walls of a floor: every shared stretch between two rooms, as one wall segment
/// each ({ ax, at, lo, hi, doors: [{ c, w }] }); a stretch no room touches is not drawn.
function partitionsOf(rects, doors) {
  const segs = [];
  for (let i = 0; i < rects.length; i++) for (let j = i + 1; j < rects.length; j++) {
    const s = shared(rects[i], rects[j]); if (!s) continue;
    segs.push({ ...s, lo: s.lo - (s.ax === "s" ? 0 : 0), doors: doors.filter((d) => d.ax === s.ax && Math.abs(d.at - s.at) < 1e-3 && d.c > s.lo && d.c < s.hi).map((d) => ({ c: d.c, w: d.w })) });
  }
  // merge stretches on one line that meet end to end (a long wall with rooms both sides)
  segs.sort((a, b) => (a.ax < b.ax ? -1 : a.ax > b.ax ? 1 : a.at - b.at || a.lo - b.lo));
  const out = [];
  for (const s of segs) {
    const p = out[out.length - 1];
    if (p && p.ax === s.ax && Math.abs(p.at - s.at) < 1e-3 && s.lo <= p.hi + PART + 1e-3) { p.hi = Math.max(p.hi, s.hi); p.doors.push(...s.doors); }
    else out.push({ ...s, doors: [...s.doors] });
  }
  // a wall runs on through the corner posts where the cuts cross (closing the joints)
  for (const s of out) { s.lo -= PART / 2; s.hi += PART / 2; }
  return out;
}

// ---- what stands where ----
/// The 3D box of a piece: plan outline, height range.
export function pieceShape(it) {
  const rc = RECIPES[it.kind];
  return { P: corners(it.x, it.y, rc.w / 2, rc.d / 2, it.rot), z0: it.z, z1: it.z + rc.h, rc };
}
/// The room of a floor holding (x, y), or null.
export function roomAt(plan, f, x, y) { return plan.floors[f].rooms.find((r) => inR(r.r, x, y)) || null; }

/// Fixed things a piece may not stand in, per floor: { P (outline), z0, z1, tag }. Hearth-side
/// pieces may stand in the hearth's mouth.
export function fixedSolids(plan, f) {
  const out = [], st = plan.stair, Z = 9;
  const R = (r, z0, z1, tag) => out.push({ P: rectPoly(r), z0, z1, tag, r });
  if (f === 0) {
    R(plan.hearth.breast, 0, Z, "hearth"); R(plan.hearth.mouth, 0, Z, "mouth"); R(plan.doorIn, 0, 2.2, "door");
    R(st.body, 0, Z, "stair"); R(st.foot, 0, 2.2, "stairfoot");
  } else {
    const h = st.well; R([h[0] - 0.04, h[1] + 0.04, h[2] - 0.04, h[3] + 0.04], -1, Z, "well"); R(st.arrive, 0, 2.2, "arrive"); R(plan.hearth.flue, 0, Z, "flue");
  }
  const F = plan.floors[f];
  for (const d of F.doors) {
    const h = d.w / 2 + 0.05, deep = 0.6;
    const r = d.ax === "s" ? [d.at - deep, d.at + deep, d.c - h, d.c + h] : [d.c - h, d.c + h, d.at - deep, d.at + deep];
    R(r, 0, 2.2, "doorway");
  }
  // the windows in the outer walls: nothing tall stands in front of them
  const I = F.inner, S = plan.spec;
  for (const o of S.ops) if (o.floor === f && !o.door) {
    const line = o.ax === "s" ? (o.sg > 0 ? I[1] : I[0]) : (o.sg > 0 ? I[3] : I[2]);
    const r = o.ax === "s" ? [o.sg > 0 ? line - 0.12 : line, o.sg > 0 ? line : line + 0.12, o.lo - 0.05, o.hi + 0.05] : [o.lo - 0.05, o.hi + 0.05, o.sg > 0 ? line - 0.12 : line, o.sg > 0 ? line : line + 0.12];
    R(r, o.z0 - f * plan.spec.f1 - 0.02, o.z1 - f * plan.spec.f1 + 0.02, "window");
  }
  return out;
}
const HEARTHY = new Set(["cauldron", "logbasket", "pot", "pan", "stool", "bucket"]);

/// Whether a piece fits where it is: inside one room, under the roof, clear of the fixed things
/// and every other piece (pieces standing on it, and what it stands on, aside). Returns
/// { ok, why, room }.
export function fits(plan, items, it, ignore = new Set()) {
  const rc = RECIPES[it.kind]; if (!rc) return { ok: false, why: "unknown" };
  const F = plan.floors[it.f]; if (!F) return { ok: false, why: "floor" };
  const sh = pieceShape(it);
  const room = F.rooms.find((r) => sh.P.every(([x, y]) => inR(r.r, x, y, -0.005)));
  if (!room) return { ok: false, why: "wall" };
  if (it.f === 1) for (const [x, y] of sh.P) if (plan.spec.ceil(x, y) - plan.spec.f1 < sh.z1 + 0.02) return { ok: false, why: "roof" };
  if (it.f === 0 && sh.z1 > plan.spec.f1 - 0.25) return { ok: false, why: "ceiling" };
  for (const s of fixedSolids(plan, it.f)) {
    if (s.tag === "mouth" && HEARTHY.has(it.kind)) continue;
    if (rc.mount === "under" && s.tag !== "hearth" && s.tag !== "stair" && s.tag !== "well" && s.tag !== "flue") continue;
    if (sh.z1 <= s.z0 + 0.01 || sh.z0 >= s.z1 - 0.01) continue;
    if (polyOver(sh.P, s.P)) return { ok: false, why: s.tag };
  }
  for (const o of items) {
    if (o === it || o.id === it.id || ignore.has(o.id) || o.f !== it.f || o.del) continue;
    if ((it.id && o.on === it.id) || (it.on && it.on === o.id)) continue;
    const ro = RECIPES[o.kind]; if (!ro) continue;
    if ((rc.mount === "under") !== (ro.mount === "under")) continue;   // rugs lie under everything
    const so = pieceShape(o);
    if (sh.z1 <= so.z0 + 0.005 || sh.z0 >= so.z1 - 0.005) continue;
    if (polyOver(sh.P, so.P)) return { ok: false, why: "piece", with: o.id };
  }
  return { ok: true, room: room.id };
}

/// The surfaces things may stand on: pieces with a top ({ id, P (outline, shrunk), z, it }).
export function supportsOn(items, f) {
  const out = [];
  for (const o of items) {
    if (o.f !== f || o.del) continue;
    const rc = RECIPES[o.kind]; if (!rc || rc.top == null) continue;
    out.push({ id: o.id, z: o.z + rc.top, P: corners(o.x, o.y, rc.w / 2 - 0.03, rc.d / 2 - 0.03, o.rot), it: o });
  }
  return out;
}
const inPoly = (P, x, y) => { let s = 0; for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i + 1) % P.length]; const c = (b[0] - a[0]) * (y - a[1]) - (b[1] - a[1]) * (x - a[0]); if (c < 0) s |= 1; else if (c > 0) s |= 2; } return s !== 3; };
export { inPoly, rectPoly, over, inR };

/// The wall faces of a floor a piece may hang on ({ ax, at, n: inward normal sign, lo, hi, room,
/// gaps: [lo, hi, z0, z1] of openings }), each room's four sides.
export function wallFaces(plan, f) {
  const F = plan.floors[f], S = plan.spec, out = [];
  for (const rm of F.rooms) {
    const r = rm.r;
    for (const [ax, at, n, lo, hi] of [["s", r[0], 1, r[2], r[3]], ["s", r[1], -1, r[2], r[3]], ["t", r[2], 1, r[0], r[1]], ["t", r[3], -1, r[0], r[1]]]) {
      const gaps = [];
      for (const d of F.doors) if (d.ax === ax && Math.abs(Math.abs(d.at - at) - PART / 2) < 1e-3) gaps.push([d.c - d.w / 2 - 0.08, d.c + d.w / 2 + 0.08, -1, DOOR_W * 3]);
      const outer = ax === "s" ? Math.abs(at - (n > 0 ? F.inner[0] : F.inner[1])) < 1e-3 : Math.abs(at - (n > 0 ? F.inner[2] : F.inner[3])) < 1e-3;
      if (outer) for (const o of S.ops) if (o.floor === f && o.ax === ax && o.sg === -n) gaps.push([o.lo - 0.08, o.hi + 0.08, o.z0 - f * S.f1 - 0.1, o.z1 - f * S.f1 + 0.1]);
      out.push({ ax, at, n, lo, hi, room: rm.id, gaps, outer });
    }
  }
  return out;
}
/// A wall piece set against a face at position p along it: its centre and turn.
export function onFace(face, p, rc) {
  const off = rc.d / 2 + 0.005;
  if (face.ax === "s") return { x: face.at + face.n * off, y: p, rot: face.n > 0 ? -Math.PI / 2 : Math.PI / 2 };
  return { x: p, y: face.at + face.n * off, rot: face.n > 0 ? 0 : Math.PI };
}
/// Is a wall piece clear of the openings on its face (and under the roof)?
export function faceClear(plan, f, face, p, z, rc) {
  if (p - rc.w / 2 < face.lo + 0.03 || p + rc.w / 2 > face.hi - 0.03) return false;
  for (const g of face.gaps) if (p + rc.w / 2 > g[0] && p - rc.w / 2 < g[1] && z + rc.h > g[2] && z < g[3]) return false;
  return true;
}

// ---- furnishing the rooms as generated ----
const PROGRAMME = {
  hall: [["dresser", "wall"], ["table", "center"], ["bench", "around", 0], ["bench", "around", 1], ["logbasket", "hearth"], ["stool", "hearth"], ["stool", "hearth"],
    ["cauldron", "mouth"], ["pot", "hearth"], ["shelf", "hang"], ["plates", "on", "shelf"], ["jug", "on", "shelf"], ["hanging", "hang"], ["candle", "on", "table"], ["bowl", "on", "table"], ["loaf", "on", "table"], ["lantern", "hang"], ["chest", "wall"]],
  parlour: [["rug", "rug"], ["settle", "wall"], ["smalltable", "center"], ["chair", "wall"], ["chair", "wall"], ["chest", "wall"], ["cupboard", "wall"], ["candlestand", "corner"], ["books", "on", "smalltable"], ["candle", "on", "smalltable"], ["herbs", "on", "chest"], ["painting", "hang"], ["banner", "hang"], ["lantern", "hang"]],
  entry: [["bench", "wall"], ["clothes", "hang"], ["lantern", "hang"], ["bucket", "corner"], ["basket", "corner"]],
  pantry: [["barrel", "corner"], ["barrel", "corner"], ["sack", "wall"], ["sack", "wall"], ["sack", "wall"], ["crate", "wall"], ["shelf", "hang"], ["pot", "on", "shelf"], ["jug", "on", "shelf"], ["basket", "on", "crate"], ["shelf", "hang"], ["plates", "on", "shelf"]],
  bed: [["bed", "wall"], ["chest", "wall"], ["washstand", "wall"], ["stool", "wall"], ["rug", "rug"], ["candle", "on", "chest"], ["clothes", "hang"], ["candlestand", "corner"], ["painting", "hang"]],
  wash: [["washstand", "wall"], ["bucket", "corner"], ["stool", "wall"], ["shelf", "hang"], ["jug", "on", "shelf"], ["candle", "on", "shelf"]],
  landing: [["chest", "wall"], ["lantern", "hang"], ["lamp", "on", "chest"]],
};
/// More for a big room (over 14 m2), so it does not stand empty.
const EXTRA = {
  entry: [["settle", "wall"], ["rug", "rug"], ["chest", "wall"], ["barrel", "corner"], ["candlestand", "corner"], ["banner", "hang"], ["logbasket", "wall"]],
  hall: [["cupboard", "wall"], ["barrel", "corner"], ["bench", "wall"]],
  parlour: [["bench", "wall"], ["smalltable", "wall"], ["candle", "on", "smalltable"]],
  bed: [["cupboard", "wall"], ["chair", "wall"], ["smalltable", "wall"], ["books", "on", "smalltable"], ["banner", "hang"]],
  landing: [["bench", "wall"], ["rug", "rug"], ["painting", "hang"], ["candlestand", "corner"]],
};

/// Fill each room from its programme, in a seeded order of spots: wall pieces backed onto walls,
/// the table in the middle with benches along it, hearth things by the fire, small things on
/// tops and shelves, hangings on clear stretches of wall.
function furnish(plan, R) {
  const items = plan.items; let nid = 0;
  const add = (it) => { it.id = "g" + ++nid; items.push(it); return it; };
  const rnd = (it) => { it.x = +it.x.toFixed(3); it.y = +it.y.toFixed(3); it.z = +it.z.toFixed(3); it.rot = +it.rot.toFixed(4); return it; };
  const grids = plan.floors.map((F, f) => walkGrid(plan, f, []));
  let tries = 0;
  const tryAt = (it) => {
    if (!fits(plan, items, rnd(it)).ok) return false;
    if (!blocks(it)) return true;
    // a piece on the floor may not close the way to a room or the stair
    if (++tries > 40) return false;
    const g = grids[it.f], P = pieceShape(it).P;
    stamp(g, P, 1);
    if (walkOk(g)) return true;
    stamp(g, P, -1); return false;
  };
  plan.floors.forEach((F, f) => {
    const faces = wallFaces(plan, f);
    for (const rm of F.rooms) {
      const prog = [...(PROGRAMME[rm.kind] || []), ...(area(rm.r) > 14 ? EXTRA[rm.kind] || [] : [])];
      const r = rm.r, mine = [];
      const cx = (r[0] + r[1]) / 2, cy = (r[2] + r[3]) / 2;
      const small = area(r) < 5.5;
      let bedDone = false;
      for (const [kind0, how, arg] of prog) {
        let kind = kind0; tries = 0;
        if (rm.kind === "bed" && kind === "bed" && (Math.min(W(r), Hh(r)) < 2.4 || area(r) < 6.5)) kind = "cot";
        if (rm.kind === "bed" && kind === "washstand" && bedDone) continue;
        const rc = RECIPES[kind];
        if (small && (kind === "cupboard" || kind === "settle")) continue;
        let placed = null;
        if (how === "wall" || how === "corner") {
          const cand = [];
          for (const fc of faces.filter((q) => q.room === rm.id)) {
            for (let p = fc.lo + rc.w / 2 + 0.02; p <= fc.hi - rc.w / 2 - 0.02 + EPS; p += 0.1) {
              const pos = onFace(fc, p, rc);
              const corner = Math.min(p - fc.lo, fc.hi - p) - rc.w / 2;
              let pref = how === "corner" ? -corner * 3 : 0;
              if (kind === "bed" || kind === "cot") pref -= Math.abs(p - (fc.lo + fc.hi) / 2) * 0.2 - (fc.outer ? 0 : 0.3);
              if (kind === "dresser" || kind === "cupboard") pref -= fc.outer ? 0.4 : 0;
              cand.push({ ...pos, pref: pref + R() * 0.6 });
            }
          }
          cand.sort((a, b) => b.pref - a.pref);
          for (const c of cand) { const it = { kind, f, x: c.x, y: c.y, z: 0, rot: c.rot }; if (tryAt(it)) { placed = add(it); break; } }
        } else if (how === "center") {
          const cand = [];
          for (const rot of W(r) >= Hh(r) ? [0, Math.PI / 2] : [Math.PI / 2, 0]) for (let dx = -1.5; dx <= 1.5; dx += 0.1) for (let dy = -1.5; dy <= 1.5; dy += 0.1) cand.push({ x: cx + dx, y: cy + dy, rot, pref: -Math.hypot(dx, dy) - (rot === (W(r) >= Hh(r) ? 0 : Math.PI / 2) ? 0 : 0.5) });
          cand.sort((a, b) => b.pref - a.pref);
          for (const c of cand) {
            const it = { kind, f, x: c.x, y: c.y, z: 0, rot: c.rot };
            // a table wants room for benches either side
            if (kind === "table") { const wide = { ...it, kind: "settle" }; void wide; const clear = corners(it.x, it.y, rc.w / 2 + 0.1, rc.d / 2 + 0.75, it.rot); if (!clear.every(([x, y]) => inR(r, x, y, -0.01))) continue; }
            if (tryAt(it)) { placed = add(it); break; }
          }
        } else if (how === "around") {
          const t = mine.find((q) => q.kind === "table"); if (!t) continue;
          const tr = RECIPES.table, side = arg ? 1 : -1, off = tr.d / 2 + rc.d / 2 + 0.12;
          const it = { kind, f, x: t.x - Math.sin(t.rot) * off * side, y: t.y + Math.cos(t.rot) * off * side, z: 0, rot: t.rot + (side > 0 ? Math.PI : 0) };
          if (tryAt(it)) placed = add(it);
        } else if (how === "hearth" || how === "mouth") {
          if (f !== 0 || rm.kind !== "hall") continue;
          const H = plan.hearth, m = H.mouth, e = H.e, cand = [];
          if (how === "mouth") { const it = { kind, f, x: e > 0 ? H.breast[0] - 0.4 : H.breast[1] + 0.4, y: H.t + 0.05, z: 0, rot: 0 }; cand.push(it); }
          else for (let k = 0; k < 30; k++) {
            const sdir = k % 2 ? 1 : -1, along = 1.05 + (k >> 1) * 0.08 * (1 + R()), out = 0.3 + R() * 0.9;
            cand.push({ kind, f, x: e > 0 ? H.breast[0] - out : H.breast[1] + out, y: H.t + sdir * along, z: 0, rot: (e > 0 ? Math.PI / 2 : -Math.PI / 2) + (R() - 0.5) * 0.6 });
          }
          for (const it of cand) if (tryAt(it)) { placed = add(it); break; }
          void m;
        } else if (how === "on") {
          const sup = [...mine].reverse().find((q) => q.kind === arg && !q.full); if (!sup) continue;
          const sr = RECIPES[sup.kind];
          for (let k = 0; k < 24 && !placed; k++) {
            const ox = (R() - 0.5) * Math.max(0, sr.w - rc.w - 0.08), oy = (R() - 0.5) * Math.max(0, sr.d - rc.d - 0.06);
            const c = Math.cos(sup.rot), s = Math.sin(sup.rot);
            const it = { kind, f, x: sup.x + ox * c - oy * s, y: sup.y + ox * s + oy * c, z: sup.z + sr.top, rot: sup.rot + (R() - 0.5) * 0.5, on: sup.id };
            if (!corners(it.x, it.y, rc.w / 2, rc.d / 2, it.rot).every(([x, y]) => inPoly(corners(sup.x, sup.y, sr.w / 2 - 0.01, sr.d / 2 - 0.01, sup.rot), x, y))) continue;
            if (tryAt(it)) placed = add(it);
          }
        } else if (how === "hang") {
          const cand = [];
          for (const fc of faces.filter((q) => q.room === rm.id)) for (let p = fc.lo + rc.w / 2 + 0.05; p <= fc.hi - rc.w / 2 - 0.05 + EPS; p += 0.1) {
            if (!faceClear(plan, f, fc, p, rc.wallZ, rc)) continue;
            let pref = R();
            if (kind === "hanging" && rm.kind === "hall") { const pos = onFace(fc, p, rc); pref -= Math.hypot(pos.x - (plan.hearth.e > 0 ? plan.hearth.breast[0] : plan.hearth.breast[1]), pos.y - plan.hearth.t) * 0.5; }
            cand.push({ ...onFace(fc, p, rc), pref });
          }
          cand.sort((a, b) => b.pref - a.pref);
          for (const c of cand) { const it = { kind, f, x: c.x, y: c.y, z: rc.wallZ, rot: c.rot }; if (tryAt(it)) { placed = add(it); break; } }
        } else if (how === "rug") {
          const bed = mine.find((q) => q.kind === "bed" || q.kind === "cot");
          const cand = [];
          for (let dx = -1.2; dx <= 1.2; dx += 0.1) for (let dy = -1.2; dy <= 1.2; dy += 0.1) for (const rot of [0, Math.PI / 2]) cand.push({ x: cx + dx, y: cy + dy, rot, pref: -Math.hypot(dx, dy) - (bed ? 0 : 0) });
          cand.sort((a, b) => b.pref - a.pref);
          for (const c of cand) { const it = { kind, f, x: c.x, y: c.y, z: 0, rot: c.rot, col: Math.floor(R() * 4) + 1 }; if (tryAt(it)) { placed = add(it); break; } }
        }
        tries = 0;
        if (placed) {
          placed.room = rm.id; mine.push(placed);
          if (kind === "bed" || kind === "cot") { bedDone = false; placed.col = Math.floor(R() * 6) + 1; }
          if (kind === "washstand") bedDone = true;
          if (rc.paint.includes("wood") && R() < 0.3) placed.fin = R() < 0.5 ? 1 : 2;
        }
      }
    }
  });
  for (let i = items.length - 1; i >= 0; i--) if (items[i].del) items.splice(i, 1);
}

// ---- checks (tests and __corner.interior) ----
/// Every pair of pieces that overlap, and every piece outside a room or in a fixed thing.
export function problems(plan, items = plan.items) {
  const out = [];
  for (const it of items) { if (it.del) continue; const r = fits(plan, items, it); if (!r.ok) out.push({ id: it.id, kind: it.kind, why: r.why, with: r.with }); }
  return out;
}
const BODY = 0.2, CELL = 0.1;
const blocks = (o) => o.z < 0.9 && RECIPES[o.kind].mount !== "under" && !o.del;
/// The floor of floor f as a grid of 10 cm cells a body 0.4 m across may stand in (the rooms, the
/// doorways, not the hearth, the stair or its well), with the pieces standing on the floor stamped
/// in; where one starts (inside the front door, or stepping off the stair) and what must be
/// reached (every doorway, and the stair's foot).
function walkGrid(plan, f, items) {
  const F = plan.floors[f], I = F.inner, nx = Math.ceil((I[1] - I[0]) / CELL), ny = Math.ceil((I[3] - I[2]) / CELL);
  const base = new Uint8Array(nx * ny), block = new Uint16Array(nx * ny);
  const fixed = fixedSolids(plan, f).filter((s) => s.tag === "hearth" || s.tag === "stair" || s.tag === "well" || s.tag === "flue").map((s) => s.P);
  const at = (i, j) => [I[0] + (i + 0.5) * CELL, I[2] + (j + 0.5) * CELL];
  const band = (d, x, y, k = 0) => (d.ax === "s" ? Math.abs(x - d.at) < PART / 2 + BODY + 0.01 + k && Math.abs(y - d.c) < d.w / 2 - BODY : Math.abs(y - d.at) < PART / 2 + BODY + 0.01 + k && Math.abs(x - d.c) < d.w / 2 - BODY);
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    const [x, y] = at(i, j);
    if (!F.rooms.some((r) => inR(r.r, x, y, BODY - 0.0001)) && !F.doors.some((d) => band(d, x, y))) continue;
    const B = corners(x, y, BODY, BODY, 0);
    if (fixed.some((P) => polyOver(P, B, 0.0))) continue;
    base[j * nx + i] = 1;
  }
  const g = { I, nx, ny, base, block, at };
  for (const o of items) if (o.f === f && blocks(o)) stamp(g, pieceShape(o).P, 1);
  const cellsIn = (test) => { const out = []; for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const [x, y] = at(i, j); if (base[j * nx + i] && test(x, y)) out.push(j * nx + i); } return out; };
  const st = plan.stair, src = f === 0 ? plan.doorIn : st.arrive;
  g.start = cellsIn((x, y) => inR(src, x, y));
  g.targets = F.doors.map((d) => ({ id: d.rooms.join("-"), cells: cellsIn((x, y) => band(d, x, y, 0.1)) }));
  if (f === 0) g.targets.push({ id: "stair", cells: cellsIn((x, y) => inR(st.foot, x, y)) });
  g.rooms = F.rooms.map((r) => ({ id: r.id, cells: cellsIn((x, y) => inR(r.r, x, y)) }));
  return g;
}
function stamp(g, P, sgn) {
  let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (const [x, y] of P) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  const i0 = Math.max(0, Math.floor((x0 - BODY - g.I[0]) / CELL)), i1 = Math.min(g.nx - 1, Math.floor((x1 + BODY - g.I[0]) / CELL));
  const j0 = Math.max(0, Math.floor((y0 - BODY - g.I[2]) / CELL)), j1 = Math.min(g.ny - 1, Math.floor((y1 + BODY - g.I[2]) / CELL));
  for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) { const [x, y] = g.at(i, j); if (polyOver(P, corners(x, y, BODY, BODY, 0), 0.0)) g.block[j * g.nx + i] += sgn; }
}
function flood(g) {
  const seen = new Uint8Array(g.nx * g.ny), q = [];
  for (const k of g.start) if (g.base[k] && !g.block[k]) { seen[k] = 1; q.push(k); }
  while (q.length) { const k = q.pop(), i = k % g.nx, j = (k - i) / g.nx; for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const a = i + di, b = j + dj; if (a < 0 || b < 0 || a >= g.nx || b >= g.ny) continue; const kk = b * g.nx + a; if (g.base[kk] && !g.block[kk] && !seen[kk]) { seen[kk] = 1; q.push(kk); } } }
  return seen;
}
function walkOk(g) { const seen = flood(g); return g.targets.every((t) => t.cells.some((k) => seen[k])); }

/// Which rooms can be walked to from inside the front door, by a body 0.4 m across, round the
/// pieces standing on the floor, through the doorways and up the stair. { rooms: {id: bool}, all }.
export function reachable(plan, items = plan.items) {
  const res = {};
  const g0 = walkGrid(plan, 0, items), s0 = flood(g0);
  for (const r of g0.rooms) res[r.id] = r.cells.some((k) => s0[k]);
  res.stair = g0.targets.find((t) => t.id === "stair").cells.some((k) => s0[k]);
  const g1 = walkGrid(plan, 1, items), s1 = flood(g1);
  for (const r of g1.rooms) res[r.id] = res.stair && r.cells.some((k) => s1[k]);
  return { rooms: res, all: Object.values(res).every(Boolean) };
}
