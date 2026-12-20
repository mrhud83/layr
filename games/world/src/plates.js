// The illustrated map: the scene from prep.js, seen from straight above in the daylight look
// (games/art/woodland/10_daylight). Every real building gets one of the drawn roofs, every tree
// one of the drawn crowns, and one shared blue shadow falls from all of them to the lower left.
// Ground, roads and water are flat washes in the study's colours. Nothing here is random: the
// same scene and the same edits give the same map on every phone, and the map can be painted
// a square at a time with no seams.
//
//   const art = await loadArt("art/", ids);          // the plates, by the ids in manifest.json
//   const plan = layout(scene, art, edits);          // decide once what goes where, in metres
//   paint(canvas, plan, art, { scale, centre, hidden, game });   scale is pixels to a metre
//   hit(plan, x, y, hidden)                          // what is under a point of the map
//   cutout(item, art, scale)                         // one thing from the plan as its own picture

const INK = "#545265", MILK = "#fff5ce", SHADE = "#244aa9";
// Low sun from the upper right: shadows fall down and to the left, as long as `tall` metres.
export const SUN = [-0.6, 0.8];

const HOUSES = ["day_house_a", "day_house_b", "day_house_c", "day_house_d", "day_house_e", "day_house_f"];
const CROWNS = ["day_crown_a", "day_crown_b", "day_crown_c"];
const GAME = ["boundary_16x2_a", "team_base_11.5x11.5_a", "flag_stand_3.5x3.5_a", "supply_cache_3.5x3.5_a"];
const GRAIN = "day_grain_64x64_a";
/// Every plate the map itself uses.
export const NEEDED = [...HOUSES, ...CROWNS, GRAIN, ...GAME];

/// Fetch the plates. `base` is the folder that holds manifest.json. Plates saved smaller than
/// the manifest says (a lighter copy for the web) work unchanged.
export async function loadArt(base, ids = NEEDED, onStep = null) {
  const manifest = await (await fetch(base + "manifest.json")).json(), art = {};
  const byId = new Map(manifest.assets.map((a) => [a.id, a]));
  let got = 0;
  await Promise.all(ids.map((id) => new Promise((done, fail) => {
    const m = byId.get(id);
    if (!m) return fail(new Error(`no plate called ${id}`));
    const img = new Image();
    img.onload = () => { art[id] = { img, m, k: img.naturalWidth / m.canvasPx[0] }; onStep?.(++got, ids.length); done(); };
    img.onerror = () => fail(new Error(`could not load ${m.path}`));
    img.src = base + m.path;
  })));
  return art;
}

// A steady random number for a thing, from its own numbers: the same house always gets the same plate.
function roll(...n) {
  let h = 2166136261;
  for (const v of n) { h ^= Math.round(v * 16) | 0; h = Math.imul(h, 16777619); h ^= h >>> 13; }
  h = Math.imul(h ^ (h >>> 15), 2246822519); h ^= h >>> 13;
  return (h >>> 0) / 4294967296;
}
const pick = (list, r) => list[Math.min(list.length - 1, Math.floor(r * list.length))];
const sheet = (w, h) => { const c = document.createElement("canvas"); c.width = Math.max(1, Math.ceil(w)); c.height = Math.max(1, Math.ceil(h)); return c; };
const box = (pts) => { let a = 1e9, b = 1e9, c = -1e9, d = -1e9; for (const [x, y] of pts) { if (x < a) a = x; if (y < b) b = y; if (x > c) c = x; if (y > d) d = y; } return [a, b, c, d]; };

const inRing = (pts, x, y) => { let inside = false; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const [xi, yi] = pts[i], [xj, yj] = pts[j]; if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside; } return inside; };

// ================================================================================================
/// Decide what goes where. `edits.ways[i]` changes street i of the scene: `{ wide }` multiplies
/// its width, `{ as }` redraws it as "main", "road", "trail", "water" or "gone".
export function layout(scene, art, edits = {}) {
  const half = scene.half, E = edits.ways || {};
  const ways = [], rivers = scene.waterLines.map((l, i) => ({ key: "s" + i, w: l.w, p: l.p, box: box(l.p) }));
  scene.lines.forEach((l, i) => {
    const e = E[i] || {}, k = e.as || l.k, w = Math.max(1.2, l.w * (e.wide || 1));
    if (k === "gone") return;
    if (k === "water") { rivers.push({ key: "w" + i, way: i, w: Math.max(3, w), p: l.p, box: box(l.p) }); return; }
    ways.push({ key: "w" + i, way: i, k, w, across: w, p: l.p, box: box(l.p) });
  });
  ways.sort((a, b) => a.across - b.across);

  const wet = [...scene.water, ...scene.pools].map((p) => ({ p, box: box(p[0]) }));
  const greens = [
    { colour: "#7f9c58", alpha: 0.16, soft: 3, shapes: scene.wood.map((p) => ({ p, box: box(p[0]) })) },
    { colour: "#a9bf72", alpha: 0.1, soft: 1.5, shapes: scene.lawns.map((l) => ({ p: l.p, box: box(l.p[0]) })) },
  ];

  // ---- buildings: one drawn roof to a dwelling ----
  const items = [], wants = [];
  // A roof on a footprint L long (along `turn`) and D deep. The drawing's long side follows
  // the footprint's long side. `garden` asks for a plot behind it if the ground is free.
  const roof = (key, x, y, L, D, turn, n, flip, garden) => {
    const across = D > L, w = across ? D : L, h = across ? L : D;
    items.push({ key, kind: "plate", id: HOUSES[((n % 6) + 6) % 6], x, y, w, h, turn: turn + (across ? Math.PI / 2 : 0) + (flip ? Math.PI : 0), tall: Math.min(5.5, 0.4 * w) });
    if (garden) wants.push({ key, x, y, L, D, turn, first: garden });
  };
  // One footprint, as one roof or, when it is long, as a terrace of them. False if it is too deep for either.
  const stand = (key, x, y, L, D, turn, seed, row) => {
    const long = Math.max(L, D), short = Math.min(L, D);
    if (short > 14) return false;
    const side = roll(seed, 8) < 0.5 ? 1 : -1, flip = roll(seed, 9) < 0.5;
    // A house in a terrace keeps the row's direction, so its plot lies behind the row and not at its end.
    if (D > L && !(row && long <= 22)) { [L, D] = [D, L]; turn += Math.PI / 2; }
    if (long <= 22 && long / short <= 2.7) { roof(key, x, y, L, D, turn, row ? row * 5 + Math.floor(roll(seed, 3) * 6) : Math.floor(roll(x, y, 3) * 6), row ? flip : roll(x, y, 9) < 0.5, row || roll(x, y, 20) < 0.5 ? side : 0); return true; }
    const n = Math.max(2, Math.round(L / (D / 1.55))), unit = L / n, ux = Math.cos(turn), uy = -Math.sin(turn), base = Math.floor(roll(seed, 3) * 6);
    for (let j = 0; j < n; j++) { const o = (j + 0.5) * unit - L / 2; roof(`${key}.${j}`, x + ux * o, y + uy * o, unit, D, turn, j * 5 + base, flip, side); }
    return true;
  };
  // A big block has no place in this world: its ground is given to rows of houses along its longest wall.
  const quarter = (key, ring, angle, seed) => {
    const ux = Math.cos(angle), uy = -Math.sin(angle), vx = -uy, vy = ux, before = items.length;
    let s0 = 1e9, s1 = -1e9, t0 = 1e9, t1 = -1e9;
    for (const [x, y] of ring) { const sa = x * ux + y * uy, ta = x * vx + y * vy; if (sa < s0) s0 = sa; if (sa > s1) s1 = sa; if (ta < t0) t0 = ta; if (ta > t1) t1 = ta; }
    const rows = Math.max(1, Math.round((t1 - t0) / 11.5)), deep = (t1 - t0) / rows;
    for (let rw = 0; rw < rows; rw++) {
      const flip = roll(seed, rw, 9) < 0.5, base = Math.floor(roll(seed, rw, 3) * 6);
      for (let sa = s0, n = 0; sa < s1 - 3; n++) {
        const wide = Math.min(s1 - sa, 6.4 + roll(seed, rw, n) * 3), sm = sa + wide / 2, tm = t0 + (rw + 0.5) * deep, x = sm * ux + tm * vx, y = sm * uy + tm * vy;
        sa += wide;
        // The house must stand on the block: its middle and most of its corners.
        const inset = 0.8, cs = [[1, 1], [-1, 1], [-1, -1], [1, -1]].filter(([i, j]) => inRing(ring, x + ux * (wide / 2 - inset) * i + vx * (deep / 2 - inset) * j, y + uy * (wide / 2 - inset) * i + vy * (deep / 2 - inset) * j)).length;
        if (wide >= 4.5 && cs >= 3 && inRing(ring, x, y)) roof(`${key}.${rw}.${n}`, x, y, wide, deep, angle, n * 5 + base, flip, 0);
      }
    }
    return items.length > before;
  };
  const corners = (r) => { const [ux, uy] = r.u, vx = -uy, vy = ux; return [[1, 1], [-1, 1], [-1, -1], [1, -1]].map(([i, j]) => [r.c[0] + ux * r.a * i + vx * r.b * j, r.c[1] + uy * r.a * i + vy * r.b * j]); };
  scene.roofs.forEach((r, ri) => {
    const L = 2 * r.a, D = 2 * r.b, turn = Math.atan2(-r.u[1], r.u[0]), [x, y] = r.c, seed = r.row ? Math.floor(r.g / 64) : ri + 0.5;
    if (!stand("r" + ri, x, y, L, D, turn, seed, r.row ? ri + 1 : 0) && !quarter("r" + ri, corners(r), turn, ri))
      roof("r" + ri, x, y, L, D, turn, ri, false, 0);
  });
  scene.flats.forEach((f, fi) => {
    const ring = f.p.slice(0, -1);
    let long = 0, angle = 0;
    for (let i = 0; i < ring.length; i++) { const p = ring[i], q = ring[(i + 1) % ring.length], d = Math.hypot(q[0] - p[0], q[1] - p[1]); if (d > long) { long = d; angle = Math.atan2(-(q[1] - p[1]), q[0] - p[0]); } }
    // The footprint's own frame: along its longest wall and across it.
    const ux = Math.cos(angle), uy = -Math.sin(angle), vx = -uy, vy = ux;
    let s0 = 1e9, s1 = -1e9, t0 = 1e9, t1 = -1e9;
    for (const [x, y] of ring) { const sa = x * ux + y * uy, ta = x * vx + y * vy; if (sa < s0) s0 = sa; if (sa > s1) s1 = sa; if (ta < t0) t0 = ta; if (ta > t1) t1 = ta; }
    const L = s1 - s0, D = t1 - t0, sm = (s0 + s1) / 2, tm = (t0 + t1) / 2, x = sm * ux + tm * vx, y = sm * uy + tm * vy, big = Math.max(L, D) > 16 && L * D > 260;
    if (big && quarter("f" + fi, ring, angle, fi + 0.25)) return;
    if (!stand("f" + fi, x, y, L, D, angle, fi + 0.25, false)) roof("f" + fi, x, y, L, D, angle, fi, false, 0);
  });

  // ---- open ground: a picture of what is taken, two pixels to the metre ----
  const q = 2, N = Math.ceil(2 * half * q), taken = sheet(N, N), tc = taken.getContext("2d", { willReadFrequently: true });
  const GX = (x) => (x + half) * q, GY = (y) => (half - y) * q, line = (pts, closed) => { tc.beginPath(); pts.forEach(([x, y], i) => (i ? tc.lineTo(GX(x), GY(y)) : tc.moveTo(GX(x), GY(y)))); if (closed) tc.closePath(); };
  tc.fillStyle = tc.strokeStyle = "#000"; tc.lineJoin = tc.lineCap = "round";
  for (const l of ways) { tc.lineWidth = (l.across + 1) * q; line(l.p); tc.stroke(); }
  for (const l of rivers) { tc.lineWidth = (l.w + 3.5) * q; line(l.p); tc.stroke(); }
  for (const w of wet) for (const r of w.p) { tc.lineWidth = 3 * q; line(r, true); tc.fill(); tc.stroke(); }
  const frame = (o, grow = 0) => { const c = Math.cos(o.turn), sn = -Math.sin(o.turn), a = o.w / 2 + grow, b = o.h / 2 + grow; return [[1, 1], [-1, 1], [-1, -1], [1, -1]].map(([i, j]) => [o.x + c * a * i - sn * b * j, o.y + sn * a * i + c * b * j]); };
  for (const o of items) { line(frame(o), true); tc.fill(); }
  // A fenced plot behind a house, where the ground behind it is free: tried on one side, then the other.
  const yards = [];
  for (const wnt of wants) {
    const w = wnt.L * 0.76, d = 2.7 + roll(wnt.x, wnt.y, 24) * 1.3, off = wnt.D / 2 + 0.7 + d / 2, vx = -Math.sin(wnt.turn), vy = -Math.cos(wnt.turn);
    for (const side of [wnt.first, -wnt.first]) {
      const yard = { key: "g" + wnt.key, x: wnt.x + vx * side * off, y: wnt.y + vy * side * off, w, h: d, turn: wnt.turn, side, beds: roll(wnt.x, wnt.y, 25) < 0.8 };
      const pts = [...frame(yard, -0.15), [yard.x, yard.y]];
      const bits = pts.map(([x, y]) => { const a = Math.floor(GX(x)), b = Math.floor(GY(y)); return a >= 0 && b >= 0 && a < N && b < N ? tc.getImageData(a, b, 1, 1).data[3] : 255; });
      if (bits.every((v) => v < 30)) { yards.push(yard); line(frame(yard), true); tc.fill(); break; }
    }
  }

  // ---- trees ----
  const trees = [];
  scene.trees.forEach(([x, y, size], ti) => {
    const across = 4.2 + size * 0.8, w = across * (0.94 + roll(x, y, 42) * 0.12);
    trees.push({ key: "t" + ti, kind: "plate", id: pick(CROWNS, roll(x, y, 41)), x, y, w, h: across * 0.93, turn: roll(x, y, 43) * 0.5 - 0.25, tall: 0.4 * w, tree: true });
  });

  const back = (a, b) => b.y - a.y;   // the far side of the map first
  items.sort(back); trees.sort(back);
  return { half, ways, rivers, wet, greens, yards, items, trees };
}

// ================================================================================================
// Ground the study paints by hand, made once as repeating sheets: soft drifts of colour over
// the base, then a finer sheet of grass flecks and flowers, then ripples for the water.
function sheets(art) {
  if (art.__sheets) return art.__sheets;
  let seed = 654; const r = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);
  // Draw at every copy of a spot that can show, so the sheet repeats without a seam.
  const wrapped = (size, x, y, reach, draw) => { for (const dx of [-size, 0, size]) for (const dy of [-size, 0, size]) if (x + dx > -reach && x + dx < size + reach && y + dy > -reach && y + dy < size + reach) draw(x + dx, y + dy); };
  const drift = sheet(512, 512), a = drift.getContext("2d"), A = 128, pa = 512 / A;
  a.fillStyle = "#d7d994"; a.fillRect(0, 0, 512, 512);
  for (let k = 0; k < A * A * 0.27; k++) {
    const x = r() * A, y = r() * A, rad = 0.9 + r() * 9.2, colour = ["#719362", "#fffac7", "#fff1af", "#899c50"][k % 4], alpha = [0.15, 0.29, 0.38, 0.18][k % 4];
    wrapped(A, x, y, rad, (u, v) => { const z = a.createRadialGradient(u * pa, v * pa, 0, u * pa, v * pa, rad * pa); z.addColorStop(0, colour); z.addColorStop(1, colour + "00"); a.globalAlpha = alpha; a.fillStyle = z; a.fillRect((u - rad) * pa, (v - rad) * pa, 2 * rad * pa, 2 * rad * pa); });
  }
  const fleck = sheet(512, 512), b = fleck.getContext("2d"), B = 32, pb = 512 / B;
  b.lineCap = "round";
  for (let k = 0; k < B * B * 1.1; k++) {
    const x = r() * B, y = r() * B, dx = 0.24 * r(), dy = -0.24 * r(), light = r() < 0.55, wide = Math.max(0.6, r() * 0.12 * pb);
    wrapped(B, x, y, 0.5, (u, v) => { b.strokeStyle = light ? "#fcfacaac" : "#5a664749"; b.lineWidth = wide; b.beginPath(); b.moveTo(u * pb, v * pb); b.lineTo((u + dx) * pb, (v + dy) * pb); b.stroke(); });
  }
  for (let k = 0; k < B * B * 0.015; k++) {
    const x = r() * B, y = r() * B;
    for (let j = 0; j < 9; j++) { const ox = r() * 2, oy = r() * 1.4, rad = r() * 0.18; wrapped(B, x + ox, y + oy, 0.3, (u, v) => { b.fillStyle = ["#fffada", "#fff5bb", "#ecac86"][j % 3]; b.beginPath(); b.arc(u * pb, v * pb, rad * pb, 0, 6.3); b.fill(); }); }
  }
  const ripple = sheet(512, 512), c = ripple.getContext("2d"), C = 32, pc = 512 / C;
  c.lineCap = "round";
  for (let k = 0; k < C * C * 0.5; k++) {
    const x = r() * C, y = r() * C, len = 0.3 + r() * 0.7, light = r() < 0.7;
    wrapped(C, x, y, 1.2, (u, v) => { c.strokeStyle = light ? "#fffacc50" : "#1f6f8040"; c.lineWidth = 0.09 * pc; c.beginPath(); c.moveTo(u * pc, v * pc); c.lineTo((u + 0.08) * pc, (v + len) * pc); c.stroke(); });
  }
  return (art.__sheets = { drift: [drift, A], fleck: [fleck, B], ripple: [ripple, C] });
}

// The pen: everything needed to put plates on one canvas at one scale and place.
function pen(g, W, H, s, centre, art) {
  const k = s / 32;
  const X = (x) => W / 2 + (x - centre[0]) * s, Y = (y) => H / 2 - (y - centre[1]) * s;
  const scr = (pts) => pts.map(([x, y]) => [X(x), Y(y)]);
  const trace = (c, pts, closed) => { pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); if (closed) c.closePath(); };
  const lineW = Math.max(1.2, 2.6 * k);
  // A picture repeated across the ground, `metres` to a repeat, pinned to the world so neighbouring squares line up.
  function spread(img, metres) {
    const p = g.createPattern(img, "repeat"), z = (metres * s) / img.width;
    p.setTransform(new DOMMatrix().translateSelf(X(0), Y(0)).scaleSelf(z, z));
    return p;
  }
  const tile = (id) => spread(art[id].img, art[id].m.metersXY[0]);
  // A single piece, centred on a point. `w` and `h` in metres stretch it to fit a real footprint.
  function piece(c, id, x, y, { w, h, turn = 0, dx = 0, dy = 0, img } = {}) {
    const a = art[id], [cx, cy, cw, ch] = a.m.contentRectPx.map((v) => v * a.k);
    const pw = (w ?? a.m.metersXY[0]) * s, ph = (h ?? a.m.metersXY[1]) * s;
    c.save(); c.translate(X(x) + dx, Y(y) + dy); if (turn) c.rotate(turn);
    c.drawImage(img || a.img, cx, cy, cw, ch, -pw / 2, -ph / 2, pw, ph);
    c.restore();
  }
  // A strip, run along a line. Each stretch is cut to a mitred quad so bends close without gaps.
  function strip(c, source, pts, width, { closed = false } = {}) {
    const img = source.img || source, n = pts.length, len = width * (img.width / img.height);
    if (n < 2) return;
    const dirs = [];
    for (let i = 0; i < (closed ? n : n - 1); i++) { const p = pts[i], q = pts[(i + 1) % n], d = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1; dirs.push([(q[0] - p[0]) / d, (q[1] - p[1]) / d, d]); }
    const mitre = (i) => {
      const a = closed ? dirs[(i - 1 + dirs.length) % dirs.length] : dirs[i - 1], b = closed ? dirs[i % dirs.length] : dirs[i];
      if (!a || !b) { const d = a || b; return [-d[1], d[0]]; }
      let mx = -a[1] - b[1], my = a[0] + b[0]; const m = Math.hypot(mx, my) || 1; mx /= m; my /= m;
      const cos = Math.max(0.5, mx * -b[1] + my * b[0]);
      return [mx / cos, my / cos];
    };
    let u = 0;
    for (let i = 0; i < dirs.length; i++) {
      const p = pts[i], q = pts[(i + 1) % n], [dx, dy, d] = dirs[i], hw = width / 2 + 1;
      if (Math.max(p[0], q[0]) > -hw * 2 && Math.min(p[0], q[0]) < W + hw * 2 && Math.max(p[1], q[1]) > -hw * 2 && Math.min(p[1], q[1]) < H + hw * 2) {
        const m0 = mitre(i), m1 = mitre(i + 1);
        c.save(); c.beginPath();
        c.moveTo(p[0] + m0[0] * hw, p[1] + m0[1] * hw); c.lineTo(q[0] + m1[0] * hw, q[1] + m1[1] * hw); c.lineTo(q[0] - m1[0] * hw, q[1] - m1[1] * hw); c.lineTo(p[0] - m0[0] * hw, p[1] - m0[1] * hw); c.closePath(); c.clip();
        c.translate(p[0], p[1]); c.rotate(Math.atan2(dy, dx));
        for (let x = -(u % len) - len; x < d + hw + len; x += len) c.drawImage(img, x, -width / 2, len + 0.6, width);
        c.restore();
      }
      u += d;
    }
  }
  const item = (c, o, dx = 0, dy = 0) => piece(c, o.id, o.x, o.y, { w: o.w, h: o.h, turn: o.turn, dx, dy });
  return { k, X, Y, scr, trace, spread, tile, piece, strip, item, lineW };
}

/// Paint the part of the plan that falls on this canvas.
export function paint(canvas, plan, art, { scale = 8, centre = [0, 0], game = null, finish = true, hidden = null } = {}) {
  const g = canvas.getContext("2d"), W = canvas.width, H = canvas.height, s = scale;
  const { X, Y, scr, trace, spread, tile, piece, strip, item, lineW } = pen(g, W, H, s, centre, art);
  const x0 = centre[0] - W / 2 / s, y0 = centre[1] - H / 2 / s, x1 = x0 + W / s, y1 = y0 + H / s;
  const near = (b, pad) => b[2] > x0 - pad && b[0] < x1 + pad && b[3] > y0 - pad && b[1] < y1 + pad;
  const seen = (o, pad) => o.x > x0 - pad && o.x < x1 + pad && o.y > y0 - pad && o.y < y1 + pad;
  const canBlur = "filter" in g, pics = sheets(art);
  const poly = (c, rings) => { c.beginPath(); for (const r of rings) trace(c, scr(r), true); c.fill("evenodd"); };
  g.lineJoin = g.lineCap = "round";

  // ---- ground ----
  g.fillStyle = spread(...pics.drift); g.fillRect(0, 0, W, H);
  // Woods and lawns are a soft change of green, never an edge.
  for (const gr of plan.greens) {
    const shapes = gr.shapes.filter((sh) => near(sh.box, gr.soft * 3));
    if (!shapes.length) continue;
    const t = sheet(W, H), c = t.getContext("2d");
    if (canBlur) c.filter = `blur(${Math.max(1, gr.soft * s)}px)`;
    c.fillStyle = gr.colour; for (const sh of shapes) poly(c, sh.p);
    g.globalAlpha = gr.alpha; g.drawImage(t, 0, 0); g.globalAlpha = 1;
  }
  if (s >= 5) { g.fillStyle = spread(...pics.fleck); g.fillRect(0, 0, W, H); }

  // ---- water: a green bank, a sand line, then three teals, each band laid for all the water at once ----
  const wet = plan.wet.filter((w) => near(w.box, 4)), rivers = plan.rivers.filter((l) => near(l.box, l.w + 4));
  if (wet.length || rivers.length) {
    for (const [more, colour] of [[2.8, "#7c9a6d"], [2, "#eae4af"], [1.5, "#7cb8ab"], [0.8, "#46999b"], [0, "#378895"], [0, spread(...pics.ripple)]]) {
      g.strokeStyle = g.fillStyle = colour;
      for (const w of wet) { if (more) { g.lineWidth = more * s; g.beginPath(); for (const r of w.p) trace(g, scr(r), true); g.stroke(); } else poly(g, w.p); }
      for (const l of rivers) { g.lineWidth = (l.w + more) * s; g.beginPath(); trace(g, scr(l.p)); g.stroke(); }
    }
  }

  // ---- roads and paths: an ink edge, a pale kerb, the road itself, each laid for every road at once so crossings join ----
  const ways = plan.ways.filter((l) => near(l.box, l.across + 1)).map((l) => ({ ...l, pts: scr(l.p), lane: l.k === "trail" }));
  const lay = (colour, extra) => { g.strokeStyle = colour; for (const l of ways) { g.lineWidth = Math.max(1, (l.w + (l.lane ? extra * 0.5 : extra)) * s); g.beginPath(); trace(g, l.pts); g.stroke(); } };
  lay("#8377589c", 0.72); lay("#fff6cf", 0.48);
  if (s >= 7) {
    // Small strokes across both edges, as a pen would mark the kerb stones.
    g.strokeStyle = "#8470508a"; g.lineWidth = Math.max(0.6, 0.075 * s); g.beginPath();
    for (const l of ways) {
      if (l.lane) continue;
      for (let i = 1; i < l.p.length; i++) {
        const [ax, ay] = l.p[i - 1], [bx, by] = l.p[i], d = Math.hypot(bx - ax, by - ay) || 1, ux = (bx - ax) / d, uy = (by - ay) / d;
        if (Math.max(ax, bx) < x0 - 4 || Math.min(ax, bx) > x1 + 4 || Math.max(ay, by) < y0 - 4 || Math.min(ay, by) > y1 + 4) continue;
        for (let n = 0, t = 0.3; t < d; n++, t += 0.6 + roll(l.way, i, n) * 0.36) for (const side of [-1, 1]) {
          const ex = ax + ux * t - uy * side * (l.w / 2), ey = ay + uy * t + ux * side * (l.w / 2);
          g.moveTo(X(ex), Y(ey)); g.lineTo(X(ex - uy * side * 0.26 + ux * 0.08), Y(ey + ux * side * 0.26 + uy * 0.08));
        }
      }
    }
    g.stroke();
  }
  for (const l of ways) { g.strokeStyle = l.lane ? "#e6dcb9" : l.k === "main" ? "#efe8cf" : "#ece5c9"; g.lineWidth = l.w * s; g.beginPath(); trace(g, l.pts); g.stroke(); }

  // ---- garden plots ----
  for (const o of plan.yards) {
    if (!seen(o, o.w + 2) || (hidden && hidden.has(o.key.slice(1)))) continue;
    const w = o.w * s, h = o.h * s, u = s * 0.12;
    g.save(); g.translate(X(o.x), Y(o.y)); g.rotate(o.turn); g.scale(1, o.side);
    g.fillStyle = "#ded5a5"; g.fillRect(-w / 2, -h / 2, w, h);
    if (o.beds) {
      g.fillStyle = "#8c865e"; g.fillRect(-w * 0.29, -h / 2 + 5 * u, w * 0.58, h - 10 * u);
      if (s >= 6) for (let a = -w * 0.25; a < w * 0.28; a += 4 * u) for (let b = -h / 2 + 6.2 * u; b < h / 2 - 5.4 * u; b += 3 * u) {
        g.fillStyle = "#536148"; g.beginPath(); g.arc(a, b, 1.6 * u, 0, 6.3); g.fill();
        g.fillStyle = "#bccc81"; g.beginPath(); g.arc(a + 0.4 * u, b - 0.6 * u, 1.1 * u, 0, 6.3); g.fill();
      }
    } else { g.fillStyle = "#fffbdf"; for (let j = 0; j < 5; j++) g.fillRect(-w * 0.35 + j * 6 * u, -h / 2 + 9 * u, 5 * u, (5 + roll(o.x, o.y, j) * 6) * u); }
    // A fence on three sides: the house closes the fourth.
    for (const [colour, wide, shift] of [[INK, 1.4 * u, 0], [MILK, 0.8 * u, u]]) {
      g.strokeStyle = colour; g.lineWidth = Math.max(0.7, wide); g.lineJoin = "miter"; g.beginPath();
      g.moveTo(-w / 2 + shift, -h / 2); g.lineTo(-w / 2 + shift, h / 2 - shift); g.lineTo(w / 2 - shift, h / 2 - shift); g.lineTo(w / 2 - shift, -h / 2); g.stroke();
    }
    g.fillStyle = INK; for (const sd of [-1, 1]) for (let j = 0; j < 4; j++) g.fillRect(sd * w / 2 - 1.25 * u, -h / 2 + (j * h) / 3 - 1.25 * u, 2.5 * u, 2.5 * u);
    g.restore();
  }
  g.lineJoin = g.lineCap = "round";

  // ---- what stands on the ground, over one shared shadow ----
  const shown = (list) => list.filter((o) => !(hidden && hidden.has(o.key)) && seen(o, Math.max(o.w, o.h) / 2 + o.tall + 2));
  const stood = [...shown(plan.items), ...shown(plan.trees)];
  if (stood.length) {
    // Every outline is dragged from where it stands to the end of its shadow, the lot is made
    // one flat blue, and it is laid once: where shadows cross they do not darken twice.
    const q = s > 10 ? 0.5 : 1, M = Math.ceil(0.5 * s), t = sheet((W + 2 * M) * q, (H + 2 * M) * q), c = t.getContext("2d");
    c.scale(q, q); c.translate(M, M);
    for (const o of stood) { const len = o.tall * s, n = Math.max(6, Math.ceil((len * q) / 3)); for (let j = 0; j <= n; j++) item(c, o, (SUN[0] * len * j) / n, (SUN[1] * len * j) / n); }
    c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = "source-in"; c.fillStyle = SHADE; c.fillRect(0, 0, t.width, t.height);
    g.save(); g.globalAlpha = 0.76; g.imageSmoothingQuality = "high"; if (canBlur) g.filter = `blur(${Math.max(0.6, 0.1 * s)}px)`;
    g.drawImage(t, -M, -M, W + 2 * M, H + 2 * M); g.restore();
    for (const o of stood) item(g, o);
  }

  // ---- the game, laid over the map ----
  if (game) {
    const hex = (n) => "#" + n.toString(16).padStart(6, "0");
    // Game plates are neutral: multiply by the team colour, keep the plate's own outline.
    const tinted = (id, colour) => { const a = art[id], t = sheet(a.img.naturalWidth, a.img.naturalHeight), c = t.getContext("2d"); c.drawImage(a.img, 0, 0); c.globalCompositeOperation = "multiply"; c.fillStyle = colour; c.fillRect(0, 0, t.width, t.height); c.globalCompositeOperation = "destination-in"; c.drawImage(a.img, 0, 0); return t; };
    (game.lands || []).forEach((land, i) => { g.globalAlpha = 0.13; g.fillStyle = hex(game.colors[i]); poly(g, [land]); g.globalAlpha = 1; });
    if (game.boundary) strip(g, tinted("boundary_16x2_a", hex(game.edge)), scr(game.boundary), 2 * s, { closed: true });
    for (const p of game.pieces || []) piece(g, p.id, p.x, p.y, { img: tinted(p.id, hex(p.tint)) });
    if (game.me) {
      const a = (game.me.h * Math.PI) / 180, r = 1.5 * s;
      g.save(); g.translate(X(game.me.x), Y(game.me.y));
      g.fillStyle = "rgba(255,255,255,0.22)"; g.strokeStyle = "#fff"; g.lineWidth = Math.max(1.5, 0.12 * s); g.beginPath(); g.arc(0, 0, 6 * s, 0, 6.3); g.fill(); g.stroke();
      g.rotate(a); g.fillStyle = hex(game.me.tint); g.strokeStyle = INK; g.lineWidth = lineW * 1.2; g.lineJoin = "round";
      g.beginPath(); g.moveTo(0, -r * 1.2); g.lineTo(r * 0.85, r); g.lineTo(0, r * 0.5); g.lineTo(-r * 0.85, r); g.closePath(); g.fill(); g.stroke();
      g.restore();
    }
  }

  // ---- paper grain over everything ----
  if (finish) { g.save(); g.globalCompositeOperation = "multiply"; g.globalAlpha = 0.18; g.fillStyle = tile(GRAIN); g.fillRect(0, 0, W, H); g.restore(); }
}

// ================================================================================================
const toLine = (p, x, y) => { let best = 1e9; for (let i = 1; i < p.length; i++) { const [ax, ay] = p[i - 1], [bx, by] = p[i], dx = bx - ax, dy = by - ay, L = dx * dx + dy * dy, t = L ? Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / L)) : 0; best = Math.min(best, Math.hypot(x - ax - dx * t, y - ay - dy * t)); } return best; };

/// Whether a point of the map lies on one thing of the plan (or on any piece with x, y, w, h, turn).
export function covers(o, x, y) {
  // Into the piece's own frame: the map's y runs up, the page's down, hence the sign.
  const dx = x - o.x, dy = -(y - o.y), c = Math.cos(-o.turn), s = Math.sin(-o.turn), u = dx * c - dy * s, v = dx * s + dy * c, pad = o.small ? 0.6 : 0;
  return o.tree ? Math.hypot(dx, dy) < o.w * 0.42 : Math.abs(u) < o.w / 2 + pad && Math.abs(v) < o.h / 2 + pad;
}
/// Whether a point is under a roof: where a player shows as a dot and not as a figure.
export function indoors(plan, x, y, hidden = null) {
  return plan.items.some((o) => !o.small && !(hidden && hidden.has(o.key)) && covers(o, x, y));
}

/// What is under a point of the map, topmost first: a tree, a building or prop, then a street or stream.
export function hit(plan, x, y, hidden = null) {
  const over = (o) => !(hidden && hidden.has(o.key)) && covers(o, x, y);
  for (const list of [plan.trees, plan.items]) for (let i = list.length - 1; i >= 0; i--) if (over(list[i])) return { type: "item", item: list[i] };
  for (let i = plan.ways.length - 1; i >= 0; i--) if (toLine(plan.ways[i].p, x, y) < Math.max(2.5, plan.ways[i].across / 2)) return { type: "way", way: plan.ways[i] };
  for (const l of plan.rivers) if (l.way != null && toLine(l.p, x, y) < Math.max(2.5, l.w / 2 + 1)) return { type: "way", way: l };
  return null;
}

/// One thing from the plan as a picture of its own, with clear paper round it, so it can be
/// picked up and moved. Returns the canvas and its size in metres.
export function cutout(o, art, scale = 16) {
  const r = Math.hypot(o.w, o.h) / 2 + 0.5, c = sheet(2 * r * scale, 2 * r * scale);
  pen(c.getContext("2d"), c.width, c.height, scale, [o.x, o.y], art).item(c.getContext("2d"), o);
  return { canvas: c, metres: 2 * r };
}
