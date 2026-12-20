// The illustrated map: the scene from prep.js, seen from straight above and assembled from
// the Woodland Pen plates (games/art/woodland). This file draws no art of its own. It lays
// ground tiles, runs road and bank strips along the real lines, picks a house plate for each
// real building (or cuts roof material to its shape), plants the trees and adds one shared
// shadow. Nothing here is random: the same scene and the same edits give the same map on
// every phone, and the map can be painted a square at a time with no seams.
//
//   const art = await loadArt("art/", ids);          // the plates, by the ids in manifest.json
//   const plan = layout(scene, art, edits);          // decide once what goes where, in metres
//   paint(canvas, plan, art, { scale, centre, hidden, game });   scale is pixels to a metre
//   hit(plan, x, y, hidden)                          // what is under a point of the map
//   cutout(item, art, scale)                         // one thing from the plan as its own picture

const INK = "#35291f", SHADE = "#27303b";
// Light comes from the upper left, as the plates are drawn: shadows fall down and to the right.
export const SUN = [0.6, 0.8];

const HOUSES = ["house_6x8_a", "house_6x8_b", "house_7x10_a", "house_7x10_b", "house_8x12_a", "house_8x12_b", "house_8x12_c", "house_8x16_a", "house_8x16_b", "house_10x20_a", "house_10x20_b", "barn_10x16_a", "stable_6x14_a"];
const ROOFS = [["thatch_16x16_a", "thatch_ridge_16x1_a"], ["clay_tile_16x16_a", "tile_ridge_16x1_a"], ["slate_16x16_a", "tile_ridge_16x1_a"], ["wood_shingle_16x16_a", "thatch_ridge_16x1_a"]];
const LEAFY = ["leafy_tree_8x8_a", "leafy_tree_8x8_b", "leafy_tree_9x9_a", "leafy_tree_9x9_b", "leafy_tree_10x10_a", "leafy_tree_10x10_b"];
const PINES = ["pine_6x6_a", "pine_7x7_a", "pine_8x8_a"], AUTUMN = ["autumn_tree_8x8_a", "autumn_tree_8x8_b"];
const BUSHES = ["bush_2x2_a", "bush_2x2_b", "bush_2.5x2.5_a", "bush_3x3_a"];
const ROCKS = ["rock_1x1_a", "rock_1x1_b", "rock_2x2_a", "rock_2x2_b", "rock_3x3_a", "rock_3x3_b"];
const FLOWERS = ["flower_patch_3x2_a", "flower_patch_3x2_b", "flower_patch_3x2_c", "flower_patch_3x2_d"];
const YARD = ["vegetable_bed_5x3_a", "vegetable_bed_5x3_b", "woodpile_4x2_a", "barrels_crates_3x2_a", "barrels_crates_3x2_b", "barrels_crates_3x2_c", "haystack_3x3_a", "cart_4x2_a", "well_3x3_a"];
const GROUND = ["grass_32x32_a", "grass_32x32_b", "grass_32x32_c", "meadow_32x32_a", "forest_floor_32x32_a", "water_32x32_a", "river_bank_16x3_a"];
const WAYS = ["wood_bridge_middle_8x10_a", "stone_bridge_middle_8x10_a", "dirt_32x32_a", "dirt_road_16x8_a", "cobbled_road_16x8_a", "cart_track_16x4_a", "footpath_16x2_a", "junction_dirt_10x10_a", "junction_cobble_10x10_a"];
const GAME = ["boundary_16x2_a", "team_base_11.5x11.5_a", "flag_stand_3.5x3.5_a", "supply_cache_3.5x3.5_a"];
const FINISH = ["paper_64x64_a", "watercolour_64x64_a"];
/// Every plate the map itself uses. The builder's tray loads more.
export const NEEDED = [...GROUND, ...WAYS, ...HOUSES, ...ROOFS.flat(), "chimney_1x1_a", "chimney_1x1_b", "moss_patch_3.5x3.5_a", ...LEAFY, ...PINES, ...AUTUMN, ...BUSHES, ...ROCKS, ...FLOWERS, ...YARD, ...GAME, ...FINISH]
  .filter((id, i, all) => all.indexOf(id) === i);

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

/// Which plate a road of a kind and width is drawn with, and how much wider than the road the plate runs.
function surface(k, w) {
  if (k === "main") return ["cobbled_road_16x8_a", 1.3];
  if (k === "trail") return [w < 2.2 ? "footpath_16x2_a" : "cart_track_16x4_a", 1.6];
  return ["dirt_road_16x8_a", 1.3];
}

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
    const [id, wide] = surface(k, w);
    ways.push({ key: "w" + i, way: i, k, w, id, across: w * wide, p: l.p, box: box(l.p) });
  });
  ways.sort((a, b) => a.across - b.across);   // narrow first, so a lane runs into a road and not over it

  // Where three or more ways meet, a worn patch covers the seams.
  const joins = [];
  {
    const key = ([x, y]) => `${Math.round(x * 2)},${Math.round(y * 2)}`, nodes = new Map();
    for (const l of ways) l.p.forEach((p, i) => {
      const n = nodes.get(key(p)) || { p, arms: 0, w: 0, main: false, trail: true };
      n.arms += i === 0 || i === l.p.length - 1 ? 1 : 2; n.w = Math.max(n.w, l.w); n.main ||= l.k === "main"; n.trail &&= l.k === "trail";
      nodes.set(key(p), n);
    });
    for (const n of nodes.values()) if (n.arms >= 3 && !n.trail && n.w >= 5) joins.push({ id: n.main ? "junction_cobble_10x10_a" : "junction_dirt_10x10_a", x: n.p[0], y: n.p[1], d: n.w * 1.75, turn: roll(n.p[0], n.p[1]) * 6.28 });
  }

  const wet = [...scene.water, ...scene.pools].map((p) => ({ p, box: box(p[0]) }));
  const greens = [
    { id: "grass_32x32_c", soft: 1.2, shapes: scene.lawns.filter((l) => l.k === "lawn").map((l) => ({ p: l.p, box: box(l.p[0]) })) },
    { id: "meadow_32x32_a", soft: 1.2, shapes: scene.lawns.filter((l) => l.k !== "lawn").map((l) => ({ p: l.p, box: box(l.p[0]) })) },
    { id: "forest_floor_32x32_a", soft: 3, shapes: scene.wood.map((p) => ({ p, box: box(p[0]) })) },
  ];

  // ---- buildings ----
  const items = [];
  const corners = (r) => { const [ux, uy] = r.u, vx = -uy, vy = ux; return [[1, 1], [-1, 1], [-1, -1], [1, -1]].map(([i, j]) => [r.c[0] + ux * r.a * i + vx * r.b * j, r.c[1] + uy * r.a * i + vy * r.b * j]); };
  // A whole house plate, if one is close to a footprint (L along its row, D deep) without being
  // pulled out of shape. A house in a terrace is deeper than it is wide, so its plate may sit
  // with the gable to the street.
  const fit = (L, D, x, y, loose) => {
    let best = null;
    HOUSES.forEach((h, hi) => {
      for (const across of [false, true]) {
        const [w, d] = art[h].m.metersXY, fx = (across ? D : L) / w, fy = (across ? L : D) / d, lo = loose ? 0.62 : 0.72, top = loose ? 1.55 : 1.38;
        const cost = Math.abs(Math.log(fx)) + Math.abs(Math.log(fy)) + Math.abs(Math.log(fx / fy)) + roll(x, y, hi) * 0.75;
        if (fx > lo && fx < top && fy > lo && fy < top && (!best || cost < best.cost)) best = { h, cost, across };
      }
    });
    return best;
  };
  scene.roofs.forEach((r, ri) => {
    const L = 2 * r.a, D = 2 * r.b, turn = Math.atan2(-r.u[1], r.u[0]), id = Math.floor(r.g / 64), [x, y] = r.c;
    const best = fit(L, D, x, y, r.row);
    if (best) {
      // Along a terrace every gable faces the same way; a house on its own may face either.
      const flip = (r.row ? roll(id, 9) : roll(x, y, 9)) < 0.5 ? Math.PI : 0;
      items.push({ key: "r" + ri, kind: "plate", id: best.h, x, y, w: best.across ? D : L, h: best.across ? L : D, turn: turn + (best.across ? Math.PI / 2 : 0) + flip, tall: 1.6, roof: r });
      return;
    }
    const stamps = [];
    if (L >= 4.5) {
      // A chimney just off the ridge, and now and then a patch of moss.
      const t = (roll(x, y, 1) - 0.5) * 1.3, o = (roll(x, y, 2) < 0.5 ? 1 : -1) * Math.min(1.6, r.b * 0.35), vx = -r.u[1], vy = r.u[0];
      if (roll(x, y, 4) < 0.25 && r.b > 3) stamps.push({ id: "moss_patch_3.5x3.5_a", x: x - r.u[0] * r.a * t * 0.6 - vx * o * 1.4, y: y - r.u[1] * r.a * t * 0.6 - vy * o * 1.4, w: 2.6, h: 2.6, turn });
      stamps.push({ id: roll(x, y, 5) < 0.5 ? "chimney_1x1_a" : "chimney_1x1_b", x: x + r.u[0] * r.a * t + vx * o, y: y + r.u[1] * r.a * t + vy * o, turn });
    }
    items.push({ key: "r" + ri, kind: "cut", x, y, pts: corners(r), angle: turn, mat: pick(ROOFS, roll(id, 3)), ridge: [[x - r.u[0] * r.a, y - r.u[1] * r.a], [x + r.u[0] * r.a, y + r.u[1] * r.a]], stamps, tall: 1.6, reach: Math.hypot(r.a, r.b), roof: r });
  });
  scene.flats.forEach((f, fi) => {
    const ring = f.p.slice(0, -1), b = box(ring);
    // Courses follow the longest wall.
    let long = 0, angle = 0;
    for (let i = 0; i < ring.length; i++) { const p = ring[i], q = ring[(i + 1) % ring.length], d = Math.hypot(q[0] - p[0], q[1] - p[1]); if (d > long) { long = d; angle = Math.atan2(-(q[1] - p[1]), q[0] - p[0]); } }
    // A big modern block has no place in this world: its ground is given to a quarter of
    // houses, in rows along its longest wall, and whatever they do not cover becomes yard.
    if (long > 16 && (b[2] - b[0]) * (b[3] - b[1]) > 260) {
      const ux = Math.cos(angle), uy = -Math.sin(angle), vx = -uy, vy = ux;
      let s0 = 1e9, s1 = -1e9, t0 = 1e9, t1 = -1e9;
      for (const [x, y] of ring) { const sa = x * ux + y * uy, ta = x * vx + y * vy; if (sa < s0) s0 = sa; if (sa > s1) s1 = sa; if (ta < t0) t0 = ta; if (ta > t1) t1 = ta; }
      const rows = Math.max(1, Math.round((t1 - t0) / 11.5)), deep = (t1 - t0) / rows, made = [];
      for (let rw = 0; rw < rows; rw++) {
        const flip = roll(fi, rw, 9) < 0.5 ? Math.PI : 0;
        for (let sa = s0, n = 0; sa < s1 - 3; n++) {
          const wide = Math.min(s1 - sa, 6.4 + roll(fi, rw, n) * 3), sm = sa + wide / 2, tm = t0 + (rw + 0.5) * deep, x = sm * ux + tm * vx, y = sm * uy + tm * vy;
          sa += wide;
          // The house must stand on the block: its middle and most of its corners.
          const inset = 0.8, cs = [[1, 1], [-1, 1], [-1, -1], [1, -1]].filter(([i, j]) => inRing(ring, x + ux * (wide / 2 - inset) * i + vx * (deep / 2 - inset) * j, y + uy * (wide / 2 - inset) * i + vy * (deep / 2 - inset) * j)).length;
          if (wide < 4.5 || cs < 3 || !inRing(ring, x, y)) continue;
          const best = fit(wide, deep, x, y, true);
          if (best) made.push({ key: `f${fi}.${rw}.${n}`, kind: "plate", id: best.h, x, y, w: best.across ? deep : wide, h: best.across ? wide : deep, turn: angle + (best.across ? Math.PI / 2 : 0) + flip, tall: 1.6 });
        }
      }
      if (made.length) { items.push(...made); return; }
    }
    items.push({ key: "f" + fi, kind: "cut", x: (b[0] + b[2]) / 2, y: (b[1] + b[3]) / 2, pts: ring, angle, mat: pick([ROOFS[2], ROOFS[3], ROOFS[2], ROOFS[1]], roll(f.g, 7)), ridge: null, stamps: [], tall: 2, reach: Math.hypot(b[2] - b[0], b[3] - b[1]) / 2 });
  });

  // ---- a bridge wherever a road meets a stream ----
  const bridges = [];
  for (const l of ways) for (const rv of rivers) {
    if (l.box[2] < rv.box[0] - 5 || l.box[0] > rv.box[2] + 5 || l.box[3] < rv.box[1] - 5 || l.box[1] > rv.box[3] + 5) continue;
    for (let i = 1; i < l.p.length; i++) for (let j = 1; j < rv.p.length; j++) {
      const [ax, ay] = l.p[i - 1], [bx, by] = l.p[i], [cx, cy] = rv.p[j - 1], [dx, dy] = rv.p[j], den = (bx - ax) * (dy - cy) - (by - ay) * (dx - cx);
      if (!den) continue;
      const t = ((cx - ax) * (dy - cy) - (cy - ay) * (dx - cx)) / den, u = ((cx - ax) * (by - ay) - (cy - ay) * (bx - ax)) / den;
      if (t >= 0 && t <= 1 && u >= 0 && u <= 1) bridges.push({ id: l.k === "main" ? "stone_bridge_middle_8x10_a" : "wood_bridge_middle_8x10_a", x: ax + (bx - ax) * t, y: ay + (by - ay) * t, w: rv.w + 3, h: Math.max(3, l.across * 1.05), turn: Math.atan2(-(by - ay), bx - ax) });
    }
  }

  // ---- open ground: a picture of what is taken, two pixels to the metre ----
  const q = 2, N = Math.ceil(2 * half * q), taken = sheet(N, N), tc = taken.getContext("2d");
  const GX = (x) => (x + half) * q, GY = (y) => (half - y) * q, line = (pts, closed) => { tc.beginPath(); pts.forEach(([x, y], i) => (i ? tc.lineTo(GX(x), GY(y)) : tc.moveTo(GX(x), GY(y)))); if (closed) tc.closePath(); };
  tc.fillStyle = tc.strokeStyle = "#000"; tc.lineJoin = tc.lineCap = "round";
  for (const l of ways) { tc.lineWidth = (l.across + 1.5) * q; line(l.p); tc.stroke(); }
  for (const l of rivers) { tc.lineWidth = (l.w + 3.5) * q; line(l.p); tc.stroke(); }
  for (const w of wet) for (const r of w.p) { tc.lineWidth = 3 * q; line(r, true); tc.fill(); tc.stroke(); }
  for (const s of greens[1].shapes) { line(s.p[0], true); tc.fill(); }
  tc.lineWidth = 1.6 * q;
  const frame = (o) => { const c = Math.cos(o.turn), sn = -Math.sin(o.turn); return [[1, 1], [-1, 1], [-1, -1], [1, -1]].map(([i, j]) => [o.x + c * (o.w / 2) * i - sn * (o.h / 2) * j, o.y + sn * (o.w / 2) * i + c * (o.h / 2) * j]); };
  for (const o of items) { line(o.kind === "cut" ? o.pts : frame(o), true); tc.fill(); tc.stroke(); }
  for (const o of bridges) { line(frame(o), true); tc.fill(); }
  const bits = tc.getImageData(0, 0, N, N).data;
  const free = (x, y) => { const a = Math.floor(GX(x)), b = Math.floor(GY(y)); return a >= 0 && b >= 0 && a < N && b < N && bits[(b * N + a) * 4 + 3] < 30; };
  const room = (x, y, r) => free(x, y) && free(x - r, y) && free(x + r, y) && free(x, y - r) && free(x, y + r) && free(x - r * 0.7, y - r * 0.7) && free(x + r * 0.7, y + r * 0.7) && free(x - r * 0.7, y + r * 0.7) && free(x + r * 0.7, y - r * 0.7);
  const prop = (key, id, x, y, turn = 0) => { const [w, h] = art[id].m.metersXY; items.push({ key, kind: "plate", id, x, y, w, h, turn, tall: Math.min(1.1, Math.max(w, h) * 0.22), small: true }); };
  // Something useful beside some of the houses: a bed of vegetables, a woodpile, a cart.
  scene.roofs.forEach((r, ri) => {
    const [x0, y0] = r.c;
    if (roll(x0, y0, 20) > 0.85) return;
    const id = pick(YARD, roll(x0, y0, 21)), m = art[id].m, side = roll(x0, y0, 22) < 0.5 ? 1 : -1, vx = -r.u[1], vy = r.u[0];
    const out = r.b + 1.2 + m.metersXY[1] / 2, along = (roll(x0, y0, 23) - 0.5) * r.a;
    const x = x0 + r.u[0] * along + vx * side * out, y = y0 + r.u[1] * along + vy * side * out;
    if (room(x, y, Math.max(...m.metersXY) / 2 + 0.3)) prop("y" + ri, id, x, y, m.rotate ? Math.atan2(-r.u[1], r.u[0]) : 0);
  });
  // Bushes, stones and flowers over what is left, on a fixed grid of chances.
  const cell = 7, n = Math.floor(half / cell);
  for (let i = -n; i < n; i++) for (let j = -n; j < n; j++) {
    const what = roll(i, j, 30);
    if (what > 0.7) continue;
    const x = (i + roll(i, j, 31)) * cell, y = (j + roll(i, j, 32)) * cell;
    const id = what < 0.3 ? pick(BUSHES, roll(i, j, 33)) : what < 0.42 ? pick(ROCKS, roll(i, j, 33)) : pick(FLOWERS, roll(i, j, 33));
    if (room(x, y, Math.max(...art[id].m.metersXY) / 2 + 0.4)) prop(`p${i},${j}`, id, x, y);
  }

  // ---- trees ----
  const trees = [];
  scene.trees.forEach(([x, y, size, kind], ti) => {
    const r = roll(x, y, 40), id = r > 0.95 ? pick(AUTUMN, roll(x, y, 41)) : kind === 0 && r < 0.24 ? pick(PINES, roll(x, y, 41)) : pick(LEAFY, roll(x, y, 41));
    const across = 5.6 + size * 0.95;
    trees.push({ key: "t" + ti, kind: "plate", id, x, y, w: across, h: across, turn: 0, tall: 1.7, tree: true });
  });

  const back = (a, b) => b.y - a.y;   // the far side of the map first
  items.sort(back); trees.sort(back);
  return { half, ways, rivers, joins, wet, greens, bridges, items, trees };
}

// ================================================================================================
// The pen: everything needed to put plates on one canvas at one scale and place.
function pen(g, W, H, s, centre, art) {
  const k = s / 32;
  const X = (x) => W / 2 + (x - centre[0]) * s, Y = (y) => H / 2 - (y - centre[1]) * s;
  const scr = (pts) => pts.map(([x, y]) => [X(x), Y(y)]);
  const trace = (c, pts, closed) => { pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); if (closed) c.closePath(); };
  const lineW = Math.max(1.2, 2.6 * k);
  // A tile, repeated across the ground and pinned to the world so neighbouring squares line up.
  function tile(id, angle = 0) {
    const a = art[id], p = g.createPattern(a.img, "repeat"), z = k / a.k;
    p.setTransform(new DOMMatrix().translateSelf(X(0), Y(0)).rotateSelf((angle * 180) / Math.PI).scaleSelf(z, z));
    return p;
  }
  // A single piece, centred on a point. `w` and `h` in metres stretch it to fit a real footprint.
  function piece(c, id, x, y, { w, h, turn = 0, dx = 0, dy = 0, img } = {}) {
    const a = art[id], [cx, cy, cw, ch] = a.m.contentRectPx.map((v) => v * a.k);
    const pw = (w ?? a.m.metersXY[0]) * s, ph = (h ?? a.m.metersXY[1]) * s;
    c.save(); c.translate(X(x) + dx, Y(y) + dy); if (turn) c.rotate(turn);
    c.drawImage(img || a.img, cx, cy, cw, ch, -pw / 2, -ph / 2, pw, ph);
    c.restore();
  }
  // A strip, run along a line. Each stretch is cut to a mitred quad so bends close without gaps.
  // `side` -1 flips it across the line; `shift` moves it sideways (pixels, toward local +Y).
  function strip(c, source, pts, width, { side = 1, shift = 0, closed = false } = {}) {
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
      const p = pts[i], q = pts[(i + 1) % n], [dx, dy, d] = dirs[i], hw = width / 2 + Math.abs(shift) + 1;
      // Only the stretches that can show are drawn: a long road crosses many squares.
      if (Math.max(p[0], q[0]) > -hw * 2 && Math.min(p[0], q[0]) < W + hw * 2 && Math.max(p[1], q[1]) > -hw * 2 && Math.min(p[1], q[1]) < H + hw * 2) {
        const m0 = mitre(i), m1 = mitre(i + 1);
        c.save(); c.beginPath();
        c.moveTo(p[0] + m0[0] * hw, p[1] + m0[1] * hw); c.lineTo(q[0] + m1[0] * hw, q[1] + m1[1] * hw); c.lineTo(q[0] - m1[0] * hw, q[1] - m1[1] * hw); c.lineTo(p[0] - m0[0] * hw, p[1] - m0[1] * hw); c.closePath(); c.clip();
        c.translate(p[0], p[1]); c.rotate(Math.atan2(dy, dx)); c.translate(0, shift); if (side < 0) c.scale(1, -1);
        for (let x = -(u % len) - len; x < d + hw + len; x += len) c.drawImage(img, x, -width / 2, len + 0.6, width);
        c.restore();
      }
      u += d;
    }
  }
  // Roof material cut to a shape: courses run with the ridge, the slope away from the sun is darker.
  function cutRoof(c, o, dx, dy, flat) {
    const pts = scr(o.pts);
    c.save(); c.translate(dx, dy); c.beginPath(); trace(c, pts, true);
    if (flat) { c.fill(); c.restore(); return; }
    c.save(); c.clip();
    c.fillStyle = tile(o.mat[0], o.angle); c.fillRect(-dx, -dy, W, H);
    const ridge = o.ridge && scr(o.ridge);
    if (ridge) {
      const [e0, e1] = ridge, nx = -(e1[1] - e0[1]), ny = e1[0] - e0[0], lit = nx * -SUN[0] + ny * -SUN[1] > 0;
      for (const sgn of [1, -1]) {
        c.beginPath(); c.moveTo(e0[0], e0[1]); c.lineTo(e1[0], e1[1]); c.lineTo(e1[0] + nx * sgn * 9, e1[1] + ny * sgn * 9); c.lineTo(e0[0] + nx * sgn * 9, e0[1] + ny * sgn * 9); c.closePath();
        c.fillStyle = (sgn > 0) === lit ? "rgba(255,244,214,0.10)" : "rgba(38,28,20,0.26)"; c.fill();
      }
    } else {
      // A flat or many-cornered roof: a darker band inside the edge reads as a parapet.
      c.strokeStyle = "rgba(38,28,20,0.30)"; c.lineWidth = 2.2 * s; c.beginPath(); trace(c, pts, true); c.stroke();
    }
    c.restore();
    c.strokeStyle = INK; c.lineWidth = lineW; c.lineJoin = "round"; c.beginPath(); trace(c, pts, true); c.stroke();
    if (ridge) strip(c, art[o.mat[1]], ridge, 1 * s);
    c.restore();
    for (const st of o.stamps) piece(c, st.id, st.x, st.y, { w: st.w, h: st.h, turn: st.turn, dx, dy });
  }
  // One thing from the plan. `flat` draws only its outline shape, for shadows.
  const item = (c, o, dx = 0, dy = 0, flat = false) => (o.kind === "cut" ? cutRoof(c, o, dx, dy, flat) : piece(c, o.id, o.x, o.y, { w: o.w, h: o.h, turn: o.turn, dx, dy }));
  return { k, X, Y, scr, trace, tile, piece, strip, item, lineW };
}

/// Paint the part of the plan that falls on this canvas.
export function paint(canvas, plan, art, { scale = 8, centre = [0, 0], game = null, finish = true, hidden = null } = {}) {
  const g = canvas.getContext("2d"), W = canvas.width, H = canvas.height, s = scale;
  const { X, Y, scr, trace, tile, piece, strip, item, lineW } = pen(g, W, H, s, centre, art);
  const x0 = centre[0] - W / 2 / s, y0 = centre[1] - H / 2 / s, x1 = x0 + W / s, y1 = y0 + H / s;
  const near = (b, pad) => b[2] > x0 - pad && b[0] < x1 + pad && b[3] > y0 - pad && b[1] < y1 + pad;
  const seen = (o, pad) => o.x > x0 - pad && o.x < x1 + pad && o.y > y0 - pad && o.y < y1 + pad;
  const canBlur = "filter" in g;
  const poly = (c, rings) => { c.beginPath(); for (const r of rings) trace(c, scr(r), true); c.fill("evenodd"); };
  // Paint a tile only where `mask` draws, with a soft edge, so one ground fades into the next.
  function wash(id, mask, soft = 1.5, alpha = 1) {
    const t = sheet(W, H), c = t.getContext("2d");
    if (canBlur && soft) c.filter = `blur(${Math.max(1, soft * s)}px)`;
    c.fillStyle = "#000"; mask(c); c.filter = "none";
    c.globalCompositeOperation = "source-in"; c.fillStyle = tile(id); c.fillRect(0, 0, W, H);
    g.globalAlpha = alpha; g.drawImage(t, 0, 0); g.globalAlpha = 1;
  }

  // ---- ground ----
  g.fillStyle = tile("grass_32x32_a"); g.fillRect(0, 0, W, H);
  // Broad drifts of the other two grasses, so no field is one flat repeat.
  for (const [id, cell, odds, seed] of [["grass_32x32_b", 46, 0.45, 1], ["grass_32x32_c", 62, 0.35, 2]])
    wash(id, (c) => {
      for (let i = Math.floor(x0 / cell) - 2; i <= Math.ceil(x1 / cell) + 1; i++) for (let j = Math.floor(y0 / cell) - 2; j <= Math.ceil(y1 / cell) + 1; j++) {
        if (roll(i, j, seed) > odds) continue;
        c.beginPath(); c.ellipse(X((i + roll(i, j, seed, 1)) * cell), Y((j + roll(i, j, seed, 2)) * cell), cell * s * (0.35 + roll(i, j, seed, 3) * 0.4), cell * s * (0.25 + roll(i, j, seed, 4) * 0.35), roll(i, j, seed, 5) * 3, 0, 6.3); c.fill();
      }
    }, 7, 0.9);
  for (const gr of plan.greens) { const shapes = gr.shapes.filter((sh) => near(sh.box, gr.soft * 3)); if (shapes.length) wash(gr.id, (c) => { for (const sh of shapes) poly(c, sh.p); }, gr.soft); }

  // Worn earth round the houses, so they sit in yards and not on a lawn.
  { const yard = plan.items.filter((o) => !o.small && seen(o, (o.reach ?? Math.max(o.w, o.h)) + 8));
    if (yard.length) wash("dirt_32x32_a", (c) => { c.strokeStyle = "#000"; c.lineJoin = "round"; c.lineWidth = 6 * s; for (const o of yard) { c.beginPath(); const pts = o.kind === "cut" ? o.pts : (() => { const cs = Math.cos(o.turn), sn = -Math.sin(o.turn); return [[1, 1], [-1, 1], [-1, -1], [1, -1]].map(([i, j]) => [o.x + cs * (o.w / 2) * i - sn * (o.h / 2) * j, o.y + sn * (o.w / 2) * i + cs * (o.h / 2) * j]); })(); trace(c, scr(pts), true); c.fill(); c.stroke(); } }, 2.4, 0.7); }

  // ---- water and its banks ----
  // The bank plate is sand to its top edge; fade that edge so the bank melts into any ground.
  const bank = (art.__bank ||= (() => {
    const a = art["river_bank_16x3_a"], t = sheet(a.img.naturalWidth, a.img.naturalHeight), c = t.getContext("2d");
    c.drawImage(a.img, 0, 0); c.globalCompositeOperation = "destination-in";
    const f = c.createLinearGradient(0, 0, 0, t.height); f.addColorStop(0, "rgba(0,0,0,0)"); f.addColorStop(0.42, "#000"); f.addColorStop(1, "#000");
    c.fillStyle = f; c.fillRect(0, 0, t.width, t.height);
    return t;
  })());
  const bankWidth = 3 * s, bankShift = -0.22 * bankWidth;   // the waterline sits a little below the middle of the plate
  for (const w of plan.wet) {
    if (!near(w.box, 4)) continue;
    g.fillStyle = tile("water_32x32_a"); poly(g, w.p);
    for (const r of w.p) {
      const pts = scr(r); let area = 0;
      for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; area += a[0] * b[1] - b[0] * a[1]; }
      // Water must lie on the plate's +Y side: which side that is depends on which way the ring runs.
      const side = area > 0 ? 1 : -1;
      strip(g, bank, pts, bankWidth, { side, shift: bankShift * side, closed: true });
    }
  }
  const offset = (pts, d) => pts.map((p, i) => {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    return [p[0] - ((b[1] - a[1]) / L) * d, p[1] + ((b[0] - a[0]) / L) * d];
  });
  for (const l of plan.rivers) {
    if (!near(l.box, l.w + 4)) continue;
    const pts = scr(l.p), halfW = (l.w * s) / 2;
    g.strokeStyle = tile("water_32x32_a"); g.lineWidth = l.w * s; g.lineJoin = g.lineCap = "round"; g.beginPath(); trace(g, pts); g.stroke();
    strip(g, bank, offset(pts, -halfW), bankWidth, { side: 1, shift: bankShift });
    strip(g, bank, offset(pts, halfW), bankWidth, { side: -1, shift: -bankShift });
  }

  // ---- roads and paths ----
  for (const l of plan.ways) if (near(l.box, l.across)) strip(g, art[l.id], scr(l.p), l.across * s);
  for (const j of plan.joins) if (seen(j, j.d)) piece(g, j.id, j.x, j.y, { w: j.d, h: j.d, turn: j.turn });

  for (const b of plan.bridges) if (seen(b, b.w + b.h)) { g.save(); g.globalAlpha = 0.3; g.fillStyle = SHADE; g.translate(X(b.x) + 0.5 * s * SUN[0], Y(b.y) + 0.5 * s * SUN[1]); g.rotate(b.turn); g.fillRect((-b.w * s) / 2, (-b.h * s) / 2, b.w * s, b.h * s); g.restore(); piece(g, b.id, b.x, b.y, { w: b.w, h: b.h, turn: b.turn }); }

  // ---- what stands on the ground, each layer over one shared shadow ----
  const shown = (list) => list.filter((o) => !(hidden && hidden.has(o.key)) && seen(o, (o.reach ?? Math.max(o.w, o.h) / 2) + 4));
  // Shadows: every outline, pushed down-right by its height, filled one cool grey, softened, laid once.
  function shadows(list) {
    const q = 0.25, t = sheet(W * q, H * q), c = t.getContext("2d");
    c.scale(q, q); c.fillStyle = "#000";
    for (const o of list) item(c, o, o.tall * s * SUN[0], o.tall * s * SUN[1], true);
    c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = "source-in"; c.fillStyle = SHADE; c.fillRect(0, 0, t.width, t.height);
    g.save(); g.globalAlpha = 0.3; g.imageSmoothingQuality = "high"; if (canBlur) g.filter = `blur(${Math.max(1, 0.3 * s)}px)`; g.drawImage(t, 0, 0, W, H); g.restore();
  }
  for (const list of [shown(plan.items), shown(plan.trees)]) { shadows(list); for (const o of list) item(g, o); }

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

  // ---- paper: two faint sheets over everything ----
  if (finish) {
    g.save(); g.globalCompositeOperation = "soft-light";
    g.globalAlpha = 0.3; g.fillStyle = tile("watercolour_64x64_a"); g.fillRect(0, 0, W, H);
    g.globalAlpha = 0.25; g.fillStyle = tile("paper_64x64_a"); g.fillRect(0, 0, W, H);
    g.restore();
  }
}

// ================================================================================================
const toLine = (p, x, y) => { let best = 1e9; for (let i = 1; i < p.length; i++) { const [ax, ay] = p[i - 1], [bx, by] = p[i], dx = bx - ax, dy = by - ay, L = dx * dx + dy * dy, t = L ? Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / L)) : 0; best = Math.min(best, Math.hypot(x - ax - dx * t, y - ay - dy * t)); } return best; };

/// Whether a point of the map lies on one thing of the plan (or on any piece with x, y, w, h, turn).
export function covers(o, x, y) {
  if (o.kind === "cut") return Math.hypot(x - o.x, y - o.y) < o.reach + 1 && inRing(o.pts, x, y);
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
  const r = (o.reach ?? Math.hypot(o.w, o.h) / 2) + 0.5, c = sheet(2 * r * scale, 2 * r * scale);
  pen(c.getContext("2d"), c.width, c.height, scale, [o.x, o.y], art).item(c.getContext("2d"), o);
  return { canvas: c, metres: 2 * r };
}
