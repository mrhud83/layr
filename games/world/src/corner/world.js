// What stands on the street corner, laid out from the map: the ground, the houses on their real
// outlines, the trees on their spots. Each part is built from real material (see trees.js,
// houses.js, ground.js); this file only decides what goes where.
import { landscape } from "./aegean.js";
import * as THREE from "three";
import { buildTrees, KINDS } from "./treeset.js";
import { buildGround } from "./ground.js";
import { buildHouses, loadHouseArt } from "./houses.js";
import { buildProps, loadProps } from "./props.js";
import { buildPlants, loadPlants, plantSpots } from "./plants.js";
import { buildLife } from "./life.js";
import { pickLandmark, landmarkRect, playArea, edgeDist } from "../town.js";
import { buildEdge, gatesOf, clipLines } from "./wall.js";
import { buildBake } from "./bake.js";
import { organicLanes } from "./lanes.js";
import { characterize, cornerLots } from "./streets.js";

const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const near = (p, R) => p.some(([x, y]) => Math.hypot(x, y) < R);

function insideRing(ring, x, y) {
  let c = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i], [xj, yj] = ring[j];
    if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
}
function segDist(px, py, ax, ay, bx, by) {
  const vx = bx - ax, vy = by - ay, L = vx * vx + vy * vy || 1, t = Math.max(0, Math.min(1, ((px - ax) * vx + (py - ay) * vy) / L));
  return Math.hypot(px - ax - vx * t, py - ay - vy * t);
}

/// The first view: the origin in the middle, seen from along the nearest street.
function firstView(scene) {
  let best = null;
  for (const l of scene.lines) {
    if (l.k === "trail") continue;
    for (let i = 1; i < l.p.length; i++) { const d = segDist(0, 0, ...l.p[i - 1], ...l.p[i]); if (!best || d < best.d) best = { d, l, i }; }
  }
  let heading = 0, target = [0, 0];
  if (best) {
    const [ax, ay] = best.l.p[best.i - 1], [bx, by] = best.l.p[best.i];
    heading = (Math.atan2(bx - ax, by - ay) * 180) / Math.PI;
    // stand off above the street and look down along its row of house fronts, so roofs, fronts
    // and the worked ground before them fill the picture, with the home in the middle
    const vx = bx - ax, vy = by - ay, L = Math.hypot(vx, vy) || 1, t = Math.max(0, Math.min(1, (-ax * vx - ay * vy) / (L * L)));
    const px = ax + vx * t, py = ay + vy * t;
    target = [px * 0.6 + (vx / L) * 6, py * 0.6 + (vy / L) * 6];
  }
  return { target, heading: heading + 113, pitch: 34, dist: 56 };
}

/// The opening view: a high, steep aerial straight down a real lane of the map, aimed where the
/// most house footprints crowd both sides of it, so the lane is the spine of the picture with roofs
/// on either hand, no horizon and no sky.
function aerialView(scene) {
  const cs = scene.walls.map((w) => { let x = 0, y = 0; for (const [a, b] of w.p) { x += a; y += b; } return [x / w.p.length, y / w.p.length]; });
  let best = null;
  for (const l of scene.lines) {
    if (l.k === "trail") continue;
    for (let i = 1; i < l.p.length; i++) {
      const [ax, ay] = l.p[i - 1], [bx, by] = l.p[i], L = Math.hypot(bx - ax, by - ay); if (L < 1) continue;
      const ux = (bx - ax) / L, uy = (by - ay) / L;
      for (let s = 0; s <= L; s += 6) {
        const px = ax + ux * s, py = ay + uy * s, r = Math.hypot(px, py); if (r > 60) continue;
        for (const sg of [1, -1]) {
          const fx = ux * sg, fy = uy * sg; let n = 0, left = 0, right = 0;
          for (const [cx, cy] of cs) {
            const a = (cx - px) * fx + (cy - py) * fy, b = (cx - px) * fy - (cy - py) * fx;
            if (a > -50 && a < 80 && Math.abs(b) < 45) { n++; if (b > 0) right++; else left++; }
          }
          // the lane should run on through the picture as its spine: its own length inside the frame
          let run = 0;
          for (let k = 1; k < l.p.length; k++) {
            const mx = (l.p[k - 1][0] + l.p[k][0]) / 2 - px, my = (l.p[k - 1][1] + l.p[k][1]) / 2 - py;
            const ma = mx * fx + my * fy, mb = mx * fy - my * fx;
            if (ma > -50 && ma < 80 && Math.abs(mb) < 12) run += Math.hypot(l.p[k][0] - l.p[k - 1][0], l.p[k][1] - l.p[k - 1][1]);
          }
          const sc = n + 1.5 * Math.min(left, right) - r / 6 + (l.k === "main" ? 12 : 0) + run * 0.25;
          if (!best || sc > best.sc) best = { sc, px, py, fx, fy };
        }
      }
    }
  }
  if (!best) return null;
  return { target: [best.px + best.fx * 14, best.py + best.fy * 14], heading: Math.atan2(best.fx, best.fy) * 180 / Math.PI, pitch: 60, dist: 125 };
}

/// The opening view, chosen as an aerial photographer would: of all the places and headings within
/// reach, the one whose frame is fullest of roofs and tree crowns, with a real lane running through
/// it and the landmark in it. Each candidate frame is sampled on a grid of rays to the ground and
/// looked up in a one-metre map of what covers the ground there.
export function fullestView({ walls, lines, spots, landmark, R, aspect = 393 / 852, pitch = 58, dist = 125, fov = 38 }) {
  const S = R + 80, N = Math.ceil(2 * S), occ = new Uint8Array(N * N);
  const put = (x, y, v) => { const i = Math.floor(x + S), j = Math.floor(y + S); if (i >= 0 && j >= 0 && i < N && j < N && occ[j * N + i] < v) occ[j * N + i] = v; };
  for (const l of lines) if (l.k !== "trail") for (let k = 1; k < l.p.length; k++) {
    const [ax, ay] = l.p[k - 1], [bx, by] = l.p[k], L = Math.hypot(bx - ax, by - ay);
    for (let s = 0; s <= L; s += 0.7) for (let w = -l.w / 2; w <= l.w / 2; w += 0.7) put(ax + (bx - ax) * s / L - (by - ay) / L * w, ay + (by - ay) * s / L + (bx - ax) / L * w, 1);
  }
  for (const t of spots) { const r = t.h * 0.42 * (t.wide || 1); for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) if (x * x + y * y < r * r) put(t.x + x, t.y + y, 2); }
  for (const w of walls) {
    let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (const [x, y] of w.p) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    for (let y = Math.floor(y0); y <= y1; y++) for (let x = Math.floor(x0); x <= x1; x++) if (insideRing(w.p, x + 0.5, y + 0.5)) put(x + 0.5, y + 0.5, 3);
  }
  const at = (x, y) => { const i = Math.floor(x + S), j = Math.floor(y + S); return i >= 0 && j >= 0 && i < N && j < N ? occ[j * N + i] : 0; };
  const tv = Math.tan(fov * Math.PI / 360), th = tv * aspect, GX = 14, GY = 30;
  const P = pitch * Math.PI / 180;
  function score(cx, cy, hd) {
    const h = hd * Math.PI / 180, fx = Math.sin(h), fy = Math.cos(h);
    const ex = cx - fx * dist * Math.cos(P), ey = cy - fy * dist * Math.cos(P), ez = dist * Math.sin(P);
    // camera basis: forward d, right r, up u (plan x, y, z)
    const d = [fx * Math.cos(P), fy * Math.cos(P), -Math.sin(P)], r = [fy, -fx, 0], u = [fx * Math.sin(P), fy * Math.sin(P), Math.cos(P)];
    let roof = 0, crown = 0, lane = 0, n = 0, lm = false; const rowLane = new Uint8Array(GY);
    for (let j = 0; j < GY; j++) for (let i = 0; i < GX; i++) {
      const sx = ((i + 0.5) / GX * 2 - 1) * th, sy = ((j + 0.5) / GY * 2 - 1) * tv;
      const rx = d[0] + r[0] * sx + u[0] * sy, ry = d[1] + r[1] * sx + u[1] * sy, rz = d[2] + u[2] * sy;
      if (rz > -0.05) continue;
      const k = ez / -rz, gx = ex + rx * k, gy = ey + ry * k, o = at(gx, gy); n++;
      if (o === 3) roof++; else if (o === 2) crown++; else if (o === 1) { lane++; if (i >= 4 && i <= 11) rowLane[j] = 1; }
      if (landmark && Math.abs((gx - landmark.c[0]) * landmark.u[0] + (gy - landmark.c[1]) * landmark.u[1]) < landmark.a && Math.abs(-(gx - landmark.c[0]) * landmark.u[1] + (gy - landmark.c[1]) * landmark.u[0]) < landmark.b && j > 2 && j < GY - 3 && i > 1 && i < GX - 2) lm = true;
    }
    if (!n) return -1;
    roof /= n; crown /= n; lane /= n;
    // where the landmark's foot falls in the frame: best in the upper middle, as in an aerial
    // photograph composed on it
    let lmS = landmark ? -0.6 : 0;
    if (landmark) {
      const proj = (x, y, z) => { const px = x - ex, py = y - ey, pz = z - ez, zc = px * d[0] + py * d[1] + pz * d[2];
        return zc > 0 ? [(px * r[0] + py * r[1]) / zc / th, (px * u[0] + py * u[1] + pz * u[2]) / zc / tv] : [9, 9]; };
      // the nave in the upper middle, the tower and the tip of its spire inside the frame
      const sg = landmark.c[0] * landmark.u[0] + landmark.c[1] * landmark.u[1] > 0 ? 1 : -1, ta = Math.min(landmark.a, 26) - 4;
      const [nx, ny] = proj(landmark.c[0], landmark.c[1], 8), tx = landmark.c[0] + landmark.u[0] * sg * ta, ty = landmark.c[1] + landmark.u[1] * sg * ta;
      const [sx2, sy2] = proj(tx, ty, 52), [bx2, by2] = proj(tx, ty, 0);
      const inside = (a, b, m) => Math.abs(a) < 1 - m && Math.abs(b) < 1 - m;
      if (inside(nx, ny, 0.1) && inside(sx2, sy2, -0.04) && inside(bx2, by2, 0.05)) lmS = 0.6 - Math.abs(nx + 0.35) * 0.5 - Math.abs(ny - 0.42) * 0.7;
      // seen obliquely, its long side and roof slope both showing, not end-on down its ridge
      if (axis !== null) { const off = Math.abs(((hd - axis + 540) % 360) - 180); lmS -= 0.5 * Math.abs(off - 24) / 24; }
      // and not swallowing the picture: its plan no more than about a sixth of the frame
      const cs2 = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => proj(landmark.c[0] + landmark.u[0] * landmark.a * a - landmark.u[1] * landmark.b * b, landmark.c[1] + landmark.u[1] * landmark.a * a + landmark.u[0] * landmark.b * b, 6));
      let ar = 0; for (let k = 0; k < 4; k++) { const [x1, y1] = cs2[k], [x2, y2] = cs2[(k + 1) % 4]; ar += x1 * y2 - x2 * y1; }
      lmS -= 2.0 * Math.max(0, Math.abs(ar) / 8 - 0.16);
    }
    void lm;
    // full of roofs and crowns, both of them, with a lane through it and the landmark in it
    const bare = 1 - roof - crown - lane;
    // the lane as the picture's spine: running up through its middle, bottom to top
    let spine = 0; for (let j = 0; j < GY; j++) spine += rowLane[j]; spine /= GY;
    return roof * 2.0 + Math.min(crown, 0.3) - 0.6 * Math.max(0, crown - 0.4) + 0.8 * Math.min(roof, crown, 0.3) - 0.8 * Math.max(0, bare - 0.15) + Math.min(lane, 0.16) * 2.5 - (lane < 0.06 ? 0.4 : 0) + spine * 0.9 + lmS;
  }
  // with a landmark, look up its axis toward the tower end (the end away from the middle), from
  // among the houses, as the photograph of a town is taken toward its church
  let axis = null;
  if (landmark) { const sg = landmark.c[0] * landmark.u[0] + landmark.c[1] * landmark.u[1] > 0 ? 1 : -1; axis = Math.atan2(landmark.u[0] * sg, landmark.u[1] * sg) * 180 / Math.PI; }
  let best = null;
  for (let y = -60; y <= 60; y += 4) for (let x = -60; x <= 60; x += 4) for (let hd = 0; hd < 360; hd += 5) {
    if (axis !== null && Math.abs(((hd - axis + 540) % 360) - 180) > 40) continue;
    // the church in the middle of the picture, not off to one side of the woods
    const sc = score(x, y, hd) - Math.hypot(x, y) / 600 - (landmark ? Math.hypot(x - landmark.c[0], y - landmark.c[1]) / 45 : 0);
    if (!best || sc > best.sc) best = { sc, x, y, hd };
  }
  return best && { target: [best.x, best.y], heading: best.hd, pitch, dist, score: best.sc };
}

export async function buildCorner({ scene: scene0, R, hAt, U, phone, base, trees: treeArt, mode, renderer, tekton = false, coastline = false, progress = () => {} }) {
  const stage = async label => {
    progress(label);
    if (phone && !new URLSearchParams(location.search).has("shot"))
      await new Promise(resolve => setTimeout(resolve, 32));
  };
  const scene = scene0;
  const group = new THREE.Group();
  // The territory is pass five's walled square (town.js playArea): everything inside the wall is
  // drawn at the corner's quality. Houses within CORE of the middle keep every detail always; the
  // rest change detail by the eye's distance (houses.js cells). Nothing stands on the wall's line.
  const area = playArea(scene), CORE = +(new URLSearchParams(location.search).get("core") || (tekton ? (phone ? 49 : 82) : phone ? 100 : 120));
  const inside = (x, y, m = 0) => edgeDist(area, x, y) > m;
  const gates = mode === "trees" ? [] : gatesOf(scene.lines, area);
  const walls = scene.walls.filter((w) => w.p.every(([x, y]) => inside(x, y, 9)));
  const roofs = scene.roofs.filter((r) => inside(r.c[0], r.c[1], 9));
  // the map's roads, cut at the wall: through a gate a road runs on to the cliff edge outside it,
  // anywhere else it stops at the wall's foot
  const lines = clipLines(scene.lines.filter((l) => l.p.some(([x, y]) => inside(x, y, -30))), area, gates);
  // (asked many thousand times while the houses are dressed: the footprints are kept in a 16 m
  // grid, rebuilt if the list grows, so each ask looks at a few, not all of them)
  const hitHouse = (w, x, y, pad) => insideRing(w.p, x, y) || (pad && w.p.some((p, i) => i && segDist(x, y, ...w.p[i - 1], ...p) < pad));
  const grid = (items, box, G = 16) => { const m = new Map(); items.forEach((it) => { const [x0, y0, x1, y1] = box(it); for (let j = Math.floor(y0 / G); j <= Math.floor(y1 / G); j++) for (let i = Math.floor(x0 / G); i <= Math.floor(x1 / G); i++) { const k = i * 4096 + j; let a = m.get(k); if (!a) m.set(k, (a = [])); a.push(it); } }); return (x, y) => m.get(Math.floor(x / G) * 4096 + Math.floor(y / G)) || []; };
  let wallGrid = null, wallN = -1;
  const onHouse = (x, y, pad = 0) => {
    if (pad > 8) return walls.some((w) => hitHouse(w, x, y, pad));
    if (wallN !== walls.length) { wallN = walls.length; wallGrid = grid(walls, (w) => { let a = 1e9, b = 1e9, c = -1e9, d = -1e9; for (const [px, py] of w.p) { a = Math.min(a, px); b = Math.min(b, py); c = Math.max(c, px); d = Math.max(d, py); } return [a - 8, b - 8, c + 8, d + 8]; }); }
    return wallGrid(x, y).some((w) => hitHouse(w, x, y, pad));
  };

  // the landmark: the town's size rules make the biggest compact block near the middle its church
  const lmBlock = tekton || mode === "trees" ? -1 : pickLandmark(scene, [0, 0]);
  const lmRect = lmBlock >= 0 ? landmarkRect(scene, lmBlock) : null;
  const landmark = lmRect && Math.hypot(...lmRect.c) < R - 20 ? { ...lmRect, block: lmBlock } : null;
  // a cart track of worked mud sweeping in an S from the row's fronts out across the open ground
  // in front of the first view: ground only (no building, nothing on the map is moved)
  const track = [];
  if (!tekton && mode !== "trees") {
    const v = firstView(scene), h = v.heading * Math.PI / 180, fx = Math.sin(h), fy = Math.cos(h), ex = fy, ey = -fx;
    for (let k = 0; k <= 24; k++) {
      const u = k / 24, along = 12 - u * 78, side = 7 * Math.sin(u * Math.PI * 1.6 + 0.4) - 3;
      const x = v.target[0] + fx * along + ex * side, y = v.target[1] + fy * along + ey * side;
      if (onHouse(x, y, 2.5)) { if (track.length > 2) break; track.length = 0; continue; }
      track.push([x, y]);
    }
  }
  const trackLine = track.length > 2 ? [{ k: "track", w: 5.5, p: track }] : [];
  // the lanes as worn, organic ways round the houses (lanes.js): one geometry for everything
  // the open ground (lots.js): car parks as pastures, pitches as greens, big lawns as meadows
  const lots = mode === "trees" ? [] : cornerLots(scene, inside);
  // each street its own kind (streets.js), from what the map says of it
  const character = (src, o) => characterize(src, { ...o, walls, landmark, R: Math.min(R, 340), hAt, lots });
  const lanes = organicLanes(lines, { walls, landmark, extra: trackLine, flat: mode === "trees", character });
  const onRoad = lanes.onRoad;
  // ---- trees: the map's spots, thinned as the town does near houses, by kind from height ----
  let spots = [];
  if (mode === "trees") {
    const ks = ["birch", "olive", "birch"];
    for (let i = 0; i < 6; i++) spots.push({ x: (i % 3) * 18 - 18 + (i > 2 ? 9 : 0), y: i > 2 ? 22 : 0, h: [9.5, 5.5, 6.5][i % 3], kind: ks[i % 3] });
  } else {
    for (const [x, y, h, garden] of scene.trees) {
      if (!inside(x, y, 8)) continue;
      if (onHouse(x, y, 1.5) || onRoad(x, y, 1.2)) continue;
      const hv = hash(x * 0.71 + y * 1.37);
      // every map tree, grown old and broad: big lumpy crowns that run together into canopy masses
      const tall = h > 4.5 || !garden, kind = tall ? (hv < 0.4 ? "broad2" : "broad") : hv < 0.45 ? "olive" : "birch";
      spots.push({ x, y, h: tall ? Math.max(12, h * 1.7) * (0.85 + 0.3 * hash(x * 1.3 - y)) : h * 1.2, kind, wide: tall ? 1.3 : 1 });
    }
  }
  // big old trees in clumps on the open ground (none on houses, lanes or near another crown), so
  // the town is never a bare field from the air
  // (as many as the old corner had for its 120 m, in proportion to the territory's ground)
  let aT = 0; for (let i = 0; i < area.length; i++) { const [x1, y1] = area[i], [x2, y2] = area[(i + 1) % area.length]; aT += (x1 * y2 - x2 * y1) / 2; }
  const kT = Math.min(8, Math.max(1, Math.abs(aT) / (Math.PI * 120 * 120)));
  if (mode !== "trees") for (let k = 0; k < 260 * kT && spots.length < 300 * kT; k++) {
    const a = hash(k * 3.7 + 0.3) * 6.283, r = Math.sqrt(hash(k * 5.1 + 0.7)) * R;
    const x = Math.cos(a) * r, y = Math.sin(a) * r;
    if (!inside(x, y, 14) || onHouse(x, y, 7) || onRoad(x, y, 5) || lanes.inStreet(x, y, 4) || spots.some((s) => Math.hypot(s.x - x, s.y - y) < 9)) continue;
    const n = 1 + Math.floor(hash(k * 7.3) * 3);
    for (let m = 0; m < n; m++) {
      const tx = x + (hash(k * 11.1 + m) - 0.5) * 12, ty = y + (hash(k * 13.3 + m) - 0.5) * 12;
      if (!inside(tx, ty, 9) || onHouse(tx, ty, 6) || onRoad(tx, ty, 4.5) || lanes.inStreet(tx, ty, 3.5) || spots.some((s) => Math.hypot(s.x - tx, s.y - ty) < 6.5)) continue;
      spots.push({ x: tx, y: ty, h: 12 + hash(k * 17.7 + m) * 6, kind: hash(k + m * 2.3) < 0.35 ? "broad2" : "broad" });
    }
  }
  // the lots: an orchard in rows on some of the meadows (small fruit trees), and in a big pasture
  // a shade tree or two where the beasts lie up
  if (mode !== "trees") lots.forEach((L, li) => {
    let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const [x, y] of L.p) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
    const ok = (x, y, r) => insideRing(L.p, x, y) && L.p.every((q, i) => !i || segDist(x, y, ...L.p[i - 1], ...q) > r) && !onHouse(x, y, 3) && !onRoad(x, y, 2.5) && !spots.some((t) => Math.hypot(t.x - x, t.y - y) < 4.5);
    const area = L.a || (x1 - x0) * (y1 - y0) * 0.6;
    if (L.k === "meadow" && area > 1000 && hash(li * 7.1 + 3) < 0.65) {
      const th = hash(li * 3.3) * Math.PI, c = Math.cos(th), sn = Math.sin(th), S = 6.5; let n = 0;
      for (let a = -120; a <= 120 && n < 40; a += S) for (let b = -120; b <= 120 && n < 40; b += S) {
        const x = (x0 + x1) / 2 + a * c - b * sn + (hash(a * 3.1 + b) - 0.5) * 0.8, y = (y0 + y1) / 2 + a * sn + b * c + (hash(a + b * 2.3) - 0.5) * 0.8;
        if (x < x0 || x > x1 || y < y0 || y > y1 || !ok(x, y, 2.5) || hash(a * 1.7 + b * 0.3 + li) < 0.12) continue;
        spots.push({ x, y, h: 4.6 + hash(x * 1.3 + y) * 1.8, kind: hash(x + y * 1.9) < 0.7 ? "olive" : "birch" }); n++;
      }
    } else if (L.k === "pasture" && area > 500) {
      for (let k = 0, n = 0; k < 40 && n < (area > 1800 ? 2 : 1); k++) {
        const x = x0 + hash(li * 13.1 + k) * (x1 - x0), y = y0 + hash(li * 17.3 + k * 1.7) * (y1 - y0);
        if (!ok(x, y, 4) || hash(li * 5.5) < 0.35) continue;
        spots.push({ x, y, h: 11 + hash(k + li) * 5, kind: hash(li * 2.2 + k) < 0.5 ? "broad" : "broad2", wide: 1.2 }); n++;
      }
    }
  });
  // old yews in the churchyard, dark and dense, by the wall and the path
  if (landmark) {
    const u = landmark.u, v = [-u[1], u[0]], YA = Math.min(landmark.a, 26) + 5, YB = Math.max(5.5, Math.min(landmark.b, 8)) + 5;
    for (let k = 0; k < 7; k++) {
      const s0 = (hash(k * 4.1 + 1) * 2 - 1) * YA, t0 = (hash(k * 2.3 + 5) < 0.5 ? 1 : -1) * (YB - hash(k * 7.7) * 1.5);
      const x = landmark.c[0] + u[0] * s0 + v[0] * t0, y = landmark.c[1] + u[1] * s0 + v[1] * t0;
      if (onHouse(x, y, 3) || onRoad(x, y, 3) || spots.some((t) => Math.hypot(t.x - x, t.y - y) < 5)) continue;
      spots.push({ x, y, h: 8 + hash(k * 3.3) * 4, kind: "broad2", wide: 1.15 });
    }
  }
  const nearSpots = spots.length;
  if (tekton) for (const s of spots) {
    // Keep the scanned trunks and leaf LODs. Narrow some broad crowns into
    // upright windbreaks and leave room for sky between the olive groves.
    const upright = s.h > 8 && hash(s.x + s.y * 2.21) < .16;
    s.wide = upright ? .31 : Math.min(s.wide || 1, 1.06);
    if (s.h > 9) s.h *= upright ? .91 : .77;
    else if (s.kind === "birch" && hash(s.y) < .65) s.kind = "olive";
  }
  for (const s of spots) s.z = hAt(s.x, s.y);
  const q = new URLSearchParams(location.search);
  const view = coastline && mode !== "trees" ? {} : (mode !== "trees" && fullestView({ walls, lines: lanes.lanes, spots: spots.slice(0, nearSpots), landmark, R, pitch: +(q.get("vp") || 64), dist: +(q.get("vd") || 172), fov: +(q.get("fov") || 50) })) || aerialView(scene) || firstView(scene);
  if (coastline && mode !== "trees") {
    // Begin above the actual anchor looking diagonally out over the bay.
    Object.assign(view, {target:[0,0],heading:158,pitch:+(q.get("vp")||16),dist:+(q.get("vd")||(phone?154:210))});
  }
  await stage("Growing the groves");
  const trees = buildTrees(treeArt, spots, U, { phone, renderer });
  group.add(trees.group);

  // ---- ground and houses ----
  let houses = { group: new THREE.Group(), update: () => false, ridge: () => -1e9, stats: () => ({}), fronts: [] };
  let props = { stats: () => ({}) }, plants = { stats: () => ({}), update: null }, life = null;
  let art, propArt, plantArt;
  if (mode !== "trees") {
    await stage("Loading stone and timber");
    [art, propArt, plantArt] = await Promise.all([loadHouseArt(base, tekton, phone, renderer), loadProps(base), loadPlants(base)]);
    // yard clutter keeps clear of the big trees' trunks and roots
    const feet = spots.slice(0, nearSpots).filter((t) => t.h > 7);
    const footAt = grid(feet, (t) => { const r = t.h * 0.12 + 3.6; return [t.x - r, t.y - r, t.x + r, t.y + r]; });
    const clutterHouse = (x, y, pad = 0) => onHouse(x, y, pad) || (pad > 3 ? feet : footAt(x, y)).some((t) => Math.hypot(t.x - x, t.y - y) < t.h * 0.12 + 0.6 + pad);
    await stage("Building the city");
    houses = buildHouses({ tekton, walls, roofs, hAt, art, phone, U, onRoad, onHouse: clutterHouse, landmark, core: CORE, edge: { area, gates, lines: scene.lines }, lanes, lots, trunks: feet, homeAt: [0, 0] });
  }
  const GR = mode === "trees" ? R + 40 : R + 16;
  await stage("Laying out streets and coast");
  const groundPart = await buildGround({ tekton, base, R: GR, hAt, lanes, walls, trees: spots.slice(0, nearSpots), phone, flat: mode === "trees", fronts: houses.fronts || [], lots, muds: houses.muds || [], keep: mode === "trees" ? null : (x, y) => edgeDist(area, x, y) > -14, core: CORE });
  group.add(groundPart.group);
  // past the wall: the cliffs and the wild country far below (wall.js)
  const edge = mode === "trees" ? null : coastline ? landscape({area,hAt,phone,U,grass:groundPart.sets.grass}) : await buildEdge({ area, hAt, phone, U, base, gates, art: groundPart.sets });
  if (edge) group.add(edge.group);
  if (mode !== "trees") {
    group.add(houses.group);
    const treeGrid = grid(spots.slice(0, nearSpots), t => [t.x-1,t.y-1,t.x+1,t.y+1]);
    const blocked = (x, y, r) => onHouse(x, y, r + 0.15) || onRoad(x, y, r + 0.3) || spots.some((t, i) => i < nearSpots && Math.hypot(t.x - x, t.y - y) < r + 0.6);
    props = buildProps({ art: propArt, doors: houses.doors, hAt, blocked, extra: houses.propSpots || [] });
    group.add(props.group);
    const inFront = houses.inFront;
    const ps = plantSpots({ sparse: tekton, R: R + 10, inside: (x, y) => inside(x, y, 7), walls, lanes, doors: houses.doors, onHouse, hAt, mud: houses.paved || inFront, focus: view.target, blockedProp: (x, y) => treeGrid(x,y).some(t => Math.hypot(t.x - x, t.y - y) < 0.5) });
    // hedges along some of the field tracks (houses.js): bushes set close in a row
    for (const [x, y] of houses.hedges || []) ps.bush.push({ x, y, s: 1.05 + hash(x * 1.7 + y) * 0.35, rot: hash(x + y * 3.1) * 6.283 });
    plants = buildPlants({ art: plantArt, spots: ps, hAt, U });
    group.add(plants.group);
    life = buildLife({ chimneys: houses.chimneys, hAt, U, glass: houses.glass, R: CORE, center: view.target });
    group.add(life.group);
  }

  await stage("Lighting the landscape");
  // ---- computed light: sky seen and light thrown back over the ground, traced once (bake.js) ----
  let bake = null;
  // (the occluders are kept, so the editor can change them before a re-bake: edit.js)
  const occ = { boxes: houses.occBoxes || [], crowns: spots.slice(0, nearSpots).map((t) => ({ x: t.x, y: t.y, z: t.z + t.h * (t.wide ? 0.58 : 0.6), r: t.h * 0.42 * (t.wide || 1), h: t.h * 0.36 })) };
  if (mode !== "trees" && q.get("bake") !== "0") bake = buildBake({ occ, hAt, S: GR, texelsPerM: +(q.get("bakek") || (phone ? (tekton ? 1 : 2) : 3)), core: phone && tekton ? 22 : 70, renderer, progressive: !q.has("shot") || q.has("bakelater") });

  // ---- how low the eye may go: over roofs and crowns, with room to spare ----
  const CS = 1, CN = Math.ceil((2 * (R + 60)) / CS), clearMap = new Float32Array(CN * CN).fill(0);
  const stamp = (x, y, r, top) => {
    const i0 = Math.max(0, Math.floor((x - r + R + 60) / CS)), i1 = Math.min(CN - 1, Math.floor((x + r + R + 60) / CS));
    const j0 = Math.max(0, Math.floor((y - r + R + 60) / CS)), j1 = Math.min(CN - 1, Math.floor((y + r + R + 60) / CS));
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
      const d = Math.hypot(i * CS - R - 60 - x, j * CS - R - 60 - y); if (d > r) continue;
      const o = j * CN + i; clearMap[o] = Math.max(clearMap[o], top);
    }
  };
  // the eye stays out of crowns and houses, with a little room, and may walk the lanes between
  for (const s of spots.slice(0, nearSpots)) stamp(s.x, s.y, s.h * 0.45 * (s.wide || 1) + 1.0, s.z + s.h + 1.5);
  // the houses by their real footprints (the boxes they are drawn as, with a metre's room), not
  // round circles, so an eye coming down beside a house is not thrown up by a circle's edge
  const stampBox = (b, pad, top) => {
    const ul = Math.hypot(b.u[0], b.u[1]) || 1, cu = b.u[0] / ul, su = b.u[1] / ul, r = Math.hypot(b.a, b.b) + pad;
    const i0 = Math.max(0, Math.floor((b.c[0] - r + R + 60) / CS)), i1 = Math.min(CN - 1, Math.floor((b.c[0] + r + R + 60) / CS));
    const j0 = Math.max(0, Math.floor((b.c[1] - r + R + 60) / CS)), j1 = Math.min(CN - 1, Math.floor((b.c[1] + r + R + 60) / CS));
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
      const dx = (i + 0.5) * CS - R - 60 - b.c[0], dy = (j + 0.5) * CS - R - 60 - b.c[1];
      if (Math.abs(dx * cu + dy * su) > b.a + pad || Math.abs(-dx * su + dy * cu) > b.b + pad) continue;
      const o = j * CN + i; clearMap[o] = Math.max(clearMap[o], top);
    }
  };
  // (low things - a market's counters, posts and stall awnings - the eye may come down among)
  for (const b of houses.occBoxes || []) if (!b.low) stampBox(b, 1.0, b.ridge + 1.5);
  // read smoothly between the cells (bilinear): read cell by cell, an eye moving along a house's
  // edge went in and out of the cells' staircase and bobbed up and down a few metres
  const cell = (i, j) => (i >= 0 && j >= 0 && i < CN && j < CN ? clearMap[j * CN + i] : 0);
  const clear = (x, y) => {
    const fx = (x + R + 60) / CS - 0.5, fy = (y + R + 60) / CS - 0.5, i = Math.floor(fx), j = Math.floor(fy), tx = fx - i, ty = fy - j;
    const c = (cell(i, j) * (1 - tx) + cell(i + 1, j) * tx) * (1 - ty) + (cell(i, j + 1) * (1 - tx) + cell(i + 1, j + 1) * tx) * ty;
    return Math.max(c, hAt(x, y) + 1.6);
  };

  // ---- where the sun is blocked: the top of the roofs and crowns over each metre ----
  const SR = R + 40, SN = Math.ceil(2 * SR), topMap = new Float32Array(SN * SN).fill(-1e9);
  if (mode !== "trees") for (const w of walls) {
    let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9, cx = 0, cy = 0;
    for (const [x, y] of w.p) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); cx += x; cy += y; }
    const top = hAt(cx / w.p.length, cy / w.p.length) + (w.h || 6) + 3;
    for (let j = Math.max(0, Math.floor(y0 + SR)); j <= Math.min(SN - 1, Math.ceil(y1 + SR)); j++) for (let i = Math.max(0, Math.floor(x0 + SR)); i <= Math.min(SN - 1, Math.ceil(x1 + SR)); i++)
      if (insideRing(w.p, i - SR + 0.5, j - SR + 0.5)) topMap[j * SN + i] = Math.max(topMap[j * SN + i], top);
  }
  for (const t of spots.slice(0, nearSpots)) {
    const r = t.h * 0.33;
    for (let j = Math.max(0, Math.floor(t.y - r + SR)); j <= Math.min(SN - 1, Math.ceil(t.y + r + SR)); j++) for (let i = Math.max(0, Math.floor(t.x - r + SR)); i <= Math.min(SN - 1, Math.ceil(t.x + r + SR)); i++)
      if (Math.hypot(i - SR + 0.5 - t.x, j - SR + 0.5 - t.y) < r) topMap[j * SN + i] = Math.max(topMap[j * SN + i], t.z + t.h * 0.8);
  }
  /// 1 if the sun (compass bearing and height in degrees) reaches the ground at x, y, else 0.
  function sunlit(x, y, az, el) {
    if (el < 1) return 0;
    const a = az * Math.PI / 180, dx = Math.sin(a), dy = Math.cos(a), k = Math.tan(el * Math.PI / 180), z0 = hAt(x, y) + 0.3;
    for (let s = 1; s < 70; s += 0.8) {
      const i = Math.floor(x + dx * s + SR), j = Math.floor(y + dy * s + SR);
      if (i < 0 || j < 0 || i >= SN || j >= SN) break;
      if (topMap[j * SN + i] > z0 + s * k) return 0;
    }
    return 1;
  }

  function update(camera, force, t = 0) {
    if (life) life.update(t, camera);
    if (edge) edge.update(camera);
    let ch = trees.update(camera, force);
    ch = houses.update(camera, force) || ch;
    if (plants.update) plants.update(camera, force);
    if (props.update) props.update(camera, force);
    return ch;
  }
  function tallyNow() { const t = {}; group.traverseVisible((o) => { if (!o.isMesh) return; const g = o.geometry, n = (g.index ? Math.min(g.index.count, g.drawRange.count) : Math.min(g.attributes.position.count, g.drawRange.count)) / 3 * (o.isInstancedMesh ? o.count : g.isInstancedBufferGeometry ? g.instanceCount : 1); const k = o.name || o.parent?.name || "?"; t[k] = (t[k] || 0) + Math.round(n); }); return t; }
  return {
    group, update, clear, sunlit, view, landmark, bake, doors: houses.doors || [],
    // what the editor (edit.js) works on: the parts as built, their art, the occluders and masks
    area, edge, inside,
    parts: { spots, nearSpots, trees, houses, props, plants, ground: groundPart, occ, art, propArt, plantArt, treeArt, R, groundR: GR, area, inside, lines, lanes, lots, walls, onHouse, onRoad, stamp, hAt, U, phone, renderer, landmark },
    /// Triangles of the visible meshes by name (whatever the frustum), for budgeting.
    tally: tallyNow,

    stats: () => ({ tally: q.has("tally") ? tallyNow() : undefined, structList: q.has("structs") ? houses.structList : undefined, bakeMs: bake ? Math.round(bake.ms) : 0, bakeMsAll: bake ? Math.round(bake.state.msAll) : 0, bakeLeft: bake ? bake.state.left : 0, bakeKB: bake ? Math.round(bake.bytes / 1024) : 0, bakeTiles: bake ? bake.tiles : 0, ...lanes.stats(), trees: nearSpots, gates: gates.length, wallTowers: houses.edge ? houses.edge.towers.length : 0, treeTris: trees.triangles(), treeTally: trees.tally(), houses: walls.length, ...houses.stats(), ...props.stats(), ...plants.stats(), ...(life ? life.stats() : {}) }),
  };
}
