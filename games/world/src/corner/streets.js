// What each street of the corner is, and so how it is made: not one worn earth way everywhere,
// but streets of their own kinds, chosen from the map (the road's class and width, what the map
// calls it, what lines it and what the houses along it are used for, how far it lies from the
// middle of the town, how steep it is), with seeded variety so neighbouring streets differ:
//
//   high      a cobbled carriageway with a stone gutter down its crown; flagged walks at the shops
//   market    big flags, a wide apron; crates and stall boards (the approach to a market)
//   earth     packed earth with ruts; cobbled aprons at the doors, garden walls (a plain street)
//   causey    earth with a cobbled strip down the middle for the horses (a plain street)
//   metalled  rammed gravel with grass at its edges (a plain street)
//   alley     a back lane: narrow, muddy, a drain down the middle, close walls, woodpiles
//   track     the edge of town: two wheel ruts, grass between, hedges and field gates
//   fpEarth / fpGravel / fpFlags   footpaths of trodden earth, gravel or flagstones
//   steps     flagstones with stepped sections, on steep footpaths only
//
// A street keeps one kind from junction to junction (a map line ends at its junctions), so the
// kinds change only where streets meet. Within a street the ground shader varies it again
// (repairs, a cobbled stretch, a muddy dip, worn corners). The kind goes to the ground as
// weights (ground.js mask D): setts, flags, alley, track; gravel, pasture, green, yard.

const H = (n) => { let x = Math.imul((n | 0) ^ 0x9e3779b9, 0x85ebca6b); x ^= x >>> 13; x = Math.imul(x, 0xc2b2ae35); x ^= x >>> 16; return (x >>> 0) / 4294967296; };

export const KINDS = {
  high: { wk: 1.15, w: [1, 0, 0, 0, 0] },
  market: { wk: 1.3, w: [0, 1, 0, 0, 0] },
  earth: { wk: 1, w: [0, 0, 0, 0, 0] },
  causey: { wk: 1.05, w: [0.5, 0, 0, 0, 0] },
  metalled: { wk: 0.95, w: [0, 0, 0, 0, 1] },
  alley: { wk: 0.72, w: [0, 0, 1, 0, 0] },
  track: { wk: 1.0, w: [0, 0, 0, 1, 0] },
  fpEarth: { wk: 1, w: [0, 0, 0, 0, 0] },
  fpGravel: { wk: 1.1, w: [0, 0, 0, 0, 1] },
  fpFlags: { wk: 1.15, w: [0, 1, 0, 0, 0] },
  steps: { wk: 1.15, w: [0, 1, 0, 0, 0] },
};
const SHOPPY = new Set(["shop", "inn", "counting", "coaching", "guildhall", "market", "smithy"]);

function insideRing(ring, x, y) {
  let c = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i], [xj, yj] = ring[j];
    if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
}
const lotTest = (lots) => {
  const L = lots.map((l) => { let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const [x, y] of l.p) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); } return { l, x0, y0, x1, y1 }; });
  return (x, y, pad = 0) => { for (const b of L) if (x > b.x0 - pad && x < b.x1 + pad && y > b.y0 - pad && y < b.y1 + pad && insideRing(b.l.p, x, y)) return b.l; return null; };
};

/// Give every line its kind (`ch`), width factor (`wk`) and ground weights (`cw`). src: the lines
/// as organicLanes has them (twins merged); J: junction points; houses: lanes.js houseField.
export function characterize(src, { J = [], houses = null, walls = [], landmark = null, R = 300, hAt = null, lots = [] } = {}) {
  const inLot = lotTest(lots.filter((l) => l.k === "pasture"));
  // the houses with a use that fills the street (shops, inns, the market), by where they stand
  const used = walls.filter((w) => w.use).map((w) => { const c = w.useAt || w.p[0]; return { x: c[0], y: c[1], u: w.use }; });
  const info = src.map((l, li) => {
    let len = 0, lined = 0, n = 0, shops = 0, market = 0, hmin = 1e9, hmax = -1e9, grade = 0, lot = 0, cx = 0, cy = 0;
    const seen = new Set();
    for (let k = 1; k < l.p.length; k++) {
      const [ax, ay] = l.p[k - 1], [bx, by] = l.p[k], L = Math.hypot(bx - ax, by - ay), m = Math.max(1, Math.ceil(L / 4));
      len += L;
      for (let j = k === 1 ? 0 : 1; j <= m; j++) {
        const x = ax + (bx - ax) * j / m, y = ay + (by - ay) * j / m; n++; cx += x; cy += y;
        if (houses) { const reach = (l.w || 6) / 2 + (l.k === "main" ? 10 : 7), h = houses.at(x, y, reach + 1); if (h && h.d < reach) lined++; }
        if (inLot(x, y)) lot++;
        if (hAt) { const z = hAt(x, y); hmin = Math.min(hmin, z); hmax = Math.max(hmax, z); }
        used.forEach((u, ui) => { const d = Math.hypot(u.x - x, u.y - y); if (d < 20 && SHOPPY.has(u.u) && !seen.has(ui)) { seen.add(ui); shops++; } if (u.u === "market" && d < 45) market++; });
      }
    }
    if (hAt && l.p.length > 1) {   // the steepest 8 m along it
      const pts = []; for (let k = 1; k < l.p.length; k++) { const [ax, ay] = l.p[k - 1], [bx, by] = l.p[k], m = Math.max(1, Math.ceil(Math.hypot(bx - ax, by - ay) / 2)); for (let j = k === 1 ? 0 : 1; j <= m; j++) pts.push([ax + (bx - ax) * j / m, ay + (by - ay) * j / m]); }
      const z = pts.map(([x, y]) => hAt(x, y)); let s = 0; const sAt = [0];
      for (let i = 1; i < pts.length; i++) { s += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); sAt.push(s); }
      for (let i = 0, j = 0; i < pts.length; i++) { while (j < pts.length - 1 && sAt[j] - sAt[i] < 8) j++; if (sAt[j] - sAt[i] > 4) grade = Math.max(grade, Math.abs(z[j] - z[i]) / (sAt[j] - sAt[i])); }
    }
    const c = [cx / Math.max(1, n), cy / Math.max(1, n)];
    return { li, len, lined: lined / Math.max(1, n), shops, market: market / Math.max(1, n), rise: hmax - hmin, grade, lot: lot / Math.max(1, n), r: Math.hypot(...c) / Math.max(60, R), c, seed: Math.floor(H(Math.round(c[0] * 7) * 131 + Math.round(c[1] * 7) * 17) * 1e6) };
  });
  // which lines meet at each junction (their ends within 4 m of it, or the junction on them)
  const touches = src.map(() => new Set());
  J.forEach((j, ji) => src.forEach((l, li) => {
    for (let k = 1; k < l.p.length; k++) {
      const [ax, ay] = l.p[k - 1], [bx, by] = l.p[k], vx = bx - ax, vy = by - ay, L2 = vx * vx + vy * vy || 1, t = Math.max(0, Math.min(1, ((j[0] - ax) * vx + (j[1] - ay) * vy) / L2));
      if (Math.hypot(ax + vx * t - j[0], ay + vy * t - j[1]) < 4) { touches[li].add(ji); return; }
    }
  }));
  const byJ = J.map(() => []); touches.forEach((s, li) => s.forEach((ji) => byJ[ji].push(li)));
  const neighbours = (li) => { const o = new Set(); for (const ji of touches[li]) for (const m of byJ[ji]) if (m !== li) o.add(m); return [...o]; };
  const near = (c, p, r) => Math.hypot(c[0] - p[0], c[1] - p[1]) < r;
  // a footway the map draws beside a street (a modern pavement) is only the street's trodden edge:
  // most of it within 11 m of a road and running with it
  const RG = new Map(), rk = (i, j) => i * 4096 + j;
  src.forEach((l) => { if (l.k !== "trail" && l.k !== "cut") for (let k = 1; k < l.p.length; k++) { const sg = [...l.p[k - 1], ...l.p[k]]; for (let j = Math.floor((Math.min(sg[1], sg[3]) - 11) / 24); j <= Math.floor((Math.max(sg[1], sg[3]) + 11) / 24); j++) for (let i = Math.floor((Math.min(sg[0], sg[2]) - 11) / 24); i <= Math.floor((Math.max(sg[0], sg[2]) + 11) / 24); i++) { const key = rk(i, j); let a = RG.get(key); if (!a) RG.set(key, (a = [])); a.push(sg); } } });
  const besideRoad = (l) => {
    let n = 0, hit = 0;
    for (let k = 1; k < l.p.length; k++) {
      const [ax, ay] = l.p[k - 1], [bx, by] = l.p[k], L = Math.hypot(bx - ax, by - ay); if (L < 0.5) continue;
      const ux = (bx - ax) / L, uy = (by - ay) / L, m = Math.max(1, Math.ceil(L / 4));
      for (let j = 0; j < m; j++) {
        const x = ax + (bx - ax) * (j + 0.5) / m, y = ay + (by - ay) * (j + 0.5) / m; n++;
        for (const [px, py, qx, qy] of RG.get(rk(Math.floor(x / 24), Math.floor(y / 24))) || []) {
          const vx = qx - px, vy = qy - py, V = Math.hypot(vx, vy) || 1, t = Math.max(0, Math.min(1, ((x - px) * vx + (y - py) * vy) / (V * V)));
          if (Math.hypot(px + vx * t - x, py + vy * t - y) < 11 && Math.abs(ux * vx / V + uy * vy / V) > 0.9) { hit++; break; }
        }
      }
    }
    return n ? hit / n : 0;
  };
  const kinds = new Array(src.length).fill(null);
  // first the streets the map decides
  src.forEach((l, li) => {
    const f = info[li], s = (l.s || "").split(":")[0], h = H(f.seed + 7);
    if (l.k === "trail" || l.k === "cut") {
      if (s === "steps" || (f.grade > 0.1 && f.len < 90)) kinds[li] = "steps";
      else if (besideRoad(l) > 0.6) kinds[li] = "fpEarth";
      else if (s === "ped" || (landmark && near(f.c, landmark.c, Math.max(landmark.a, landmark.b) + 30))) kinds[li] = "fpFlags";
      else if (s === "path" || f.r > 0.8 || /:u$/.test(l.s || "")) kinds[li] = h < 0.65 ? "fpEarth" : "fpGravel";
      else kinds[li] = h < 0.45 ? "fpGravel" : h < 0.8 ? "fpEarth" : "fpFlags";
      return;
    }
    if (s === "aisle" || f.lot > 0.5) { kinds[li] = "track"; return; }
    if (s === "alley" || s === "drive") { kinds[li] = f.lined < 0.15 && f.r > 0.6 ? "track" : "alley"; return; }
    if (f.market > 0.25) { kinds[li] = "market"; return; }
    const main = l.k === "main", narrow = (l.w || 6) < 5;
    if (narrow) { kinds[li] = f.lined > 0.45 || f.r < 0.5 ? "alley" : "track"; return; }
    if ((!main || f.r > 0.8) && (f.lined < 0.12 || (f.r > 0.85 && f.lined < 0.35))) { kinds[li] = "track"; return; }
    // a high street: a main road with shops or inns along it, or any street thick with them
    if ((main && (f.shops >= 2 || (f.lined > 0.55 && f.r < 0.45))) || f.shops >= 4) { kinds[li] = "high"; return; }
  });
  // then the plain streets, each unlike the streets it meets where it can be, and as a rule like
  // the block before it on the same street (a street changes its make now and then, at a junction)
  const plain = ["earth", "causey", "metalled"];
  const order = src.map((_, li) => li).filter((li) => !kinds[li]).sort((a, b) => (src[a].street ?? a) - (src[b].street ?? b) || (src[a].block ?? 0) - (src[b].block ?? 0));
  for (const li of order) {
    const f = info[li], l = src[li], taken = new Set(neighbours(li).filter((m) => src[m].street === undefined || src[m].street !== l.street).map((m) => kinds[m]).filter(Boolean));
    const prev = src.findIndex((m) => m.street !== undefined && m.street === l.street && m.block === (l.block ?? 0) - 1);
    // weighted toward packed earth; gravel nearer the edge, the causey nearer the middle
    const wts = { earth: 0.4, causey: f.r < 0.7 ? 0.34 : 0.18, metalled: f.r > 0.4 ? 0.34 : 0.2 };
    let pick = null, best = -1;
    for (const k of plain) {
      let sc = (taken.has(k) ? 0.2 : 1) * wts[k] * (0.6 + 0.8 * H(f.seed * 3 + k.length));
      if (prev >= 0 && kinds[prev] === k) sc *= H(f.seed + 91) < 0.6 ? 3 : 0.5;
      if (sc > best) { best = sc; pick = k; }
    }
    kinds[li] = pick;
  }
  // lines that only continue one another (the map split a way where no street meets it) are one
  // street: they all take the kind of the longest of them
  const up = src.map((_, i) => i), find = (i) => (up[i] === i ? i : (up[i] = find(up[i])));
  const ends = []; src.forEach((l, li) => { ends.push([li, l.p[0]], [li, l.p[l.p.length - 1]]); });
  for (let a = 0; a < ends.length; a++) for (let b = a + 1; b < ends.length; b++) {
    const [la, qa] = ends[a], [lb, qb] = ends[b];
    if (la === lb || (src[la].k === "trail") !== (src[lb].k === "trail") || Math.hypot(qa[0] - qb[0], qa[1] - qb[1]) > 1) continue;
    if (J.some((j) => Math.hypot(j[0] - qa[0], j[1] - qa[1]) < 6)) continue;
    up[find(la)] = find(lb);
  }
  const longest = new Map(); src.forEach((_, li) => { const r = find(li), c = longest.get(r); if (c === undefined || info[li].len > info[c].len) longest.set(r, li); });
  src.forEach((_, li) => { kinds[li] = kinds[longest.get(find(li))]; });
  src.forEach((l, li) => { const K = KINDS[kinds[li]]; l.ch = kinds[li]; l.wk = K.wk; l.cw = K.w; l.why = info[li]; });
  const tally = {}; for (const k of kinds) tally[k] = (tally[k] || 0) + 1;
  return tally;
}

/// Mask D for ground.js: two RGBA halves side by side (2N x N), linear: left = setts, flags,
/// alley, track; right = gravel, pasture, green (0.5 meadow, 1 green), yard. Each lane's weights
/// out to past its ragged edge (the nearest lane's edge wins where lanes meet, softened over a
/// metre so kinds blend at a junction); the lots filled.
export function characterMask({ lanes, lots = [], N, R }) {
  const px = N / (2 * R), data = new Uint8Array(2 * N * N * 4), best = new Float32Array(N * N).fill(1e9);
  const W = new Float32Array(N * N * 5);
  for (const ln of lanes) {
    const cw = ln.cw; if (!cw) continue;
    for (let k = 1; k < ln.p.length; k++) {
      const [ax, ay] = ln.p[k - 1], [bx, by] = ln.p[k], ha = ln.hw[k - 1], hb = ln.hw[k], reach = Math.max(ha, hb) + 3;
      const i0 = Math.max(0, Math.floor((Math.min(ax, bx) - reach + R) * px)), i1 = Math.min(N - 1, Math.ceil((Math.max(ax, bx) + reach + R) * px));
      const j0 = Math.max(0, Math.floor((R - Math.max(ay, by) - reach) * px)), j1 = Math.min(N - 1, Math.ceil((R - Math.min(ay, by) + reach) * px));
      const vx = bx - ax, vy = by - ay, L2 = vx * vx + vy * vy || 1;
      for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
        const x = (i + 0.5) / px - R, y = R - (j + 0.5) / px, t = Math.max(0, Math.min(1, ((x - ax) * vx + (y - ay) * vy) / L2));
        const d = Math.hypot(x - ax - vx * t, y - ay - vy * t), hw = ha + (hb - ha) * t, e = d - hw, o = j * N + i;
        if (e > 3 || e >= best[o]) continue;
        best[o] = e; for (let c = 0; c < 5; c++) W[o * 5 + c] = cw[c];
      }
    }
  }
  // soften (a box blur of about a metre) so kinds blend where streets meet
  const r = Math.max(1, Math.round(px * 0.8)), T = new Float32Array(N * N * 5);
  for (let pass = 0; pass < 2; pass++) {
    const src = pass ? T : W, dst = pass ? W : T;
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
      const o = j * N + i; let s0 = 0, s1 = 0, s2 = 0, s3 = 0, s4 = 0, m = 0;
      for (let q = -r; q <= r; q++) {
        const a = pass ? i : Math.min(N - 1, Math.max(0, i + q)), b = pass ? Math.min(N - 1, Math.max(0, j + q)) : j, p = (b * N + a) * 5;
        s0 += src[p]; s1 += src[p + 1]; s2 += src[p + 2]; s3 += src[p + 3]; s4 += src[p + 4]; m++;
      }
      dst[o * 5] = s0 / m; dst[o * 5 + 1] = s1 / m; dst[o * 5 + 2] = s2 / m; dst[o * 5 + 3] = s3 / m; dst[o * 5 + 4] = s4 / m;
    }
  }
  // the lots, at cell centres (pasture, green/meadow, yard), edges softened by half a metre
  const lotV = new Float32Array(N * N * 3);
  for (const l of lots) {
    const ch = l.k === "pasture" ? 0 : l.k === "green" || l.k === "meadow" ? 1 : l.k === "yard" ? 2 : -1; if (ch < 0) continue;
    const v = l.k === "meadow" ? 0.5 : 1;
    let y0 = 1e9, y1 = -1e9; for (const [, y] of l.p) { y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    for (let j = Math.max(0, Math.floor((R - y1) * px)); j <= Math.min(N - 1, Math.ceil((R - y0) * px)); j++) {
      const y = R - (j + 0.5) / px, xs = [];
      for (let k = 0, m = l.p.length - 1; k < l.p.length; m = k++) { const [xa, ya] = l.p[m], [xb, yb] = l.p[k]; if ((ya > y) !== (yb > y)) xs.push(xa + (y - ya) / (yb - ya) * (xb - xa)); }
      xs.sort((a, b) => a - b);
      for (let k = 0; k + 1 < xs.length; k += 2) for (let i = Math.max(0, Math.ceil((xs[k] + R) * px - 0.5)); i <= Math.min(N - 1, Math.floor((xs[k + 1] + R) * px - 0.5)); i++) lotV[(j * N + i) * 3 + ch] = v;
    }
  }
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const o = j * N + i, L = (j * 2 * N + i) * 4, Rr = (j * 2 * N + N + i) * 4, q = (v) => Math.round(Math.max(0, Math.min(1, v)) * 255);
    data[L] = q(W[o * 5]); data[L + 1] = q(W[o * 5 + 1]); data[L + 2] = q(W[o * 5 + 2]); data[L + 3] = q(W[o * 5 + 3]);
    data[Rr] = q(W[o * 5 + 4]); data[Rr + 1] = q(lotV[o * 3]); data[Rr + 2] = q(lotV[o * 3 + 1]); data[Rr + 3] = q(lotV[o * 3 + 2]);
  }
  return data;
}

/// The lots for the corner: the scene's own (lots.js), or for a scene made before them, its big
/// lawns as meadows. Only those inside the wall (inside(x, y)).
export function cornerLots(scene, inside = () => true) {
  const area = (r) => { let a = 0; for (let i = 0; i < r.length; i++) { const p = r[i], q = r[(i + 1) % r.length]; a += p[0] * q[1] - q[0] * p[1]; } return Math.abs(a / 2); };
  const src = scene.lots || (scene.lawns || []).filter((l) => l.p && l.p[0] && l.p[0].length > 2 && area(l.p[0]) > 600).map((l) => ({ k: l.k === "lawn" ? "meadow" : "green", p: l.p[0] }));
  return src.filter((l) => l.p.every(([x, y]) => inside(x, y, 6)));
}
