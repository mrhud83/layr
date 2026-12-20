// What stands on the street corner, laid out from the map: the ground, the houses on their real
// outlines, the trees on their spots. Each part is built from real material (see trees.js,
// houses.js, ground.js); this file only decides what goes where.
import * as THREE from "three";
import { buildTrees, KINDS } from "./trees.js";
import { buildGround } from "./ground.js";
import { buildHouses, loadHouseArt } from "./houses.js";
import { buildProps, loadProps } from "./props.js";
import { buildPlants, loadPlants, plantSpots } from "./plants.js";
import { buildLife } from "./life.js";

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

export async function buildCorner({ scene, R, hAt, U, phone, base, trees: treeArt, mode, renderer }) {
  const group = new THREE.Group();
  const walls = scene.walls.filter((w) => near(w.p, R));
  const roofs = scene.roofs.filter((r) => Math.hypot(...r.c) < R + 20);
  const lines = scene.lines.filter((l) => near(l.p, R + 30));
  // the town beyond, for the far view: every map house and tree out to the haze
  const FAR = +(new URLSearchParams(location.search).get("far") || 420);
  const farWalls = scene.walls.filter((w) => !near(w.p, R) && near(w.p, FAR));
  const farLines = scene.lines.filter((l) => near(l.p, FAR + 40));
  const onHouse = (x, y, pad = 0) => walls.some((w) => insideRing(w.p, x, y) || (pad && w.p.some((p, i) => i && segDist(x, y, ...w.p[i - 1], ...p) < pad)));
  const onRoad = (x, y, pad = 0) => lines.some((l) => l.k !== "trail" && l.p.some((p, i) => i && segDist(x, y, ...l.p[i - 1], ...p) < l.w / 2 + pad));

  // ---- trees: the map's spots, thinned as the town does near houses, by kind from height ----
  let spots = [];
  if (mode === "trees") {
    const ks = ["birch", "olive", "birch"];
    for (let i = 0; i < 6; i++) spots.push({ x: (i % 3) * 18 - 18 + (i > 2 ? 9 : 0), y: i > 2 ? 22 : 0, h: [9.5, 5.5, 6.5][i % 3], kind: ks[i % 3] });
  } else {
    for (const [x, y, h, garden] of scene.trees) {
      if (Math.hypot(x, y) > R + 25) continue;
      if (onHouse(x, y, 1.5) || onRoad(x, y, 1.2)) continue;
      const hv = hash(x * 0.71 + y * 1.37);
      if (!garden && hv > 0.55) continue;            // deep woods thinned, as in the town
      // shade trees grown on a limb skeleton; small garden trees are orchard trees or young broadleaves
      const tall = h > 5.5, kind = tall ? (hv < 0.28 ? "broad2" : "broad") : hv < 0.45 ? "olive" : "birch";
      spots.push({ x, y, h: tall ? Math.max(8, h * 1.3) : h * 0.95, kind });
    }
  }
  const nearSpots = spots.length;
  if (mode !== "trees") for (const [x, y, h, garden] of scene.trees) {
    const r = Math.hypot(x, y);
    if (r <= R + 25 || r > FAR) continue;
    const hv = hash(x * 0.71 + y * 1.37);
    if (!garden && hv > 0.5) continue;
    spots.push({ x, y, h: h > 5.5 ? Math.max(8, h * 1.3) : h * 0.95, kind: h > 5.5 ? (hv < 0.28 ? "broad2" : "broad") : hv >= 0.45 ? "birch" : "olive", far: true });
  }
  for (const s of spots) s.z = hAt(s.x, s.y);
  const trees = buildTrees(treeArt, spots, U, { phone, renderer });
  group.add(trees.group);

  // ---- ground and houses ----
  let houses = { group: new THREE.Group(), update: () => false, ridge: () => -1e9, stats: () => ({}), fronts: [] };
  let props = { stats: () => ({}) }, plants = { stats: () => ({}), update: null }, life = null;
  let art, propArt, plantArt;
  if (mode !== "trees") {
    [art, propArt, plantArt] = await Promise.all([loadHouseArt(base), loadProps(base), loadPlants(base)]);
    houses = buildHouses({ walls, roofs, hAt, art, phone, U, onRoad, onHouse, far: farWalls });
  }
  // a cart track of worked mud sweeping in an S from the row's fronts out across the open ground
  // in front of the first view: ground only (no building, nothing on the map is moved)
  const track = [];
  if (mode !== "trees") {
    const v = firstView(scene), h = v.heading * Math.PI / 180, fx = Math.sin(h), fy = Math.cos(h), ex = fy, ey = -fx;
    for (let k = 0; k <= 24; k++) {
      const u = k / 24, along = 12 - u * 78, side = 7 * Math.sin(u * Math.PI * 1.6 + 0.4) - 3;
      const x = v.target[0] + fx * along + ex * side, y = v.target[1] + fy * along + ey * side;
      if (onHouse(x, y, 2.5)) { if (track.length > 2) break; track.length = 0; continue; }
      track.push([x, y]);
    }
  }
  const trackLine = track.length > 2 ? [{ k: "track", w: 5.5, p: track }] : [];
  const groundPart = await buildGround({ base, R: R + 40, hAt, lines: [...lines, ...trackLine], walls, trees: spots.slice(0, nearSpots), phone, flat: mode === "trees", farLines, farR: mode === "trees" ? 0 : FAR + 40, fronts: houses.fronts || [] });
  group.add(groundPart.group);
  if (mode !== "trees") {
    group.add(houses.group);
    const blocked = (x, y, r) => onHouse(x, y, r + 0.15) || onRoad(x, y, r + 0.3) || spots.some((t, i) => i < nearSpots && Math.hypot(t.x - x, t.y - y) < r + 0.6);
    props = buildProps({ art: propArt, doors: houses.doors, hAt, blocked, extra: houses.propSpots || [] });
    group.add(props.group);
    const inFront = houses.inFront;
    const ps = plantSpots({ R: R + 10, walls, lines: [...lines, ...trackLine], doors: houses.doors, onHouse, hAt, mud: inFront, focus: firstView(scene).target, blockedProp: (x, y) => spots.some((t, i) => i < nearSpots && Math.hypot(t.x - x, t.y - y) < 0.5) });
    plants = buildPlants({ art: plantArt, spots: ps, hAt, U });
    group.add(plants.group);
    life = buildLife({ chimneys: houses.chimneys, hAt, U, glass: houses.glass, R, center: firstView(scene).target });
    group.add(life.group);
  }

  // ---- how low the eye may go: over roofs and crowns, with room to spare ----
  const CS = 2, CN = Math.ceil((2 * (R + 60)) / CS), clearMap = new Float32Array(CN * CN).fill(0);
  const stamp = (x, y, r, top) => {
    const i0 = Math.max(0, Math.floor((x - r + R + 60) / CS)), i1 = Math.min(CN - 1, Math.floor((x + r + R + 60) / CS));
    const j0 = Math.max(0, Math.floor((y - r + R + 60) / CS)), j1 = Math.min(CN - 1, Math.floor((y + r + R + 60) / CS));
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
      const d = Math.hypot(i * CS - R - 60 - x, j * CS - R - 60 - y); if (d > r) continue;
      const o = j * CN + i; clearMap[o] = Math.max(clearMap[o], top);
    }
  };
  // the eye stays at least about 10 m from any crown
  for (const s of spots.slice(0, nearSpots)) stamp(s.x, s.y, s.h * 0.45 + 10, s.z + s.h + 10);
  for (const w of walls) { let cx = 0, cy = 0; for (const [x, y] of w.p) { cx += x; cy += y; } cx /= w.p.length; cy /= w.p.length; stamp(cx, cy, 14, hAt(cx, cy) + w.h + 7 + 6); }
  const clear = (x, y) => {
    const i = Math.floor((x + R + 60) / CS), j = Math.floor((y + R + 60) / CS);
    const c = i >= 0 && j >= 0 && i < CN && j < CN ? clearMap[j * CN + i] : 0;
    return Math.max(c, hAt(x, y) + 12);
  };

  function update(camera, force, t = 0) {
    if (life) life.update(t, camera);
    let ch = trees.update(camera, force);
    ch = houses.update(camera, force) || ch;
    if (plants.update) plants.update(camera, force);
    if (props.update) props.update(camera, force);
    return ch;
  }
  return {
    group, update, clear, view: firstView(scene), doors: houses.doors || [],
    stats: () => ({ trees: nearSpots, farTrees: spots.length - nearSpots, farHouses: farWalls.length, treeTris: trees.triangles(), houses: walls.length, ...houses.stats(), ...props.stats(), ...plants.stats(), ...(life ? life.stats() : {}) }),
  };
}
