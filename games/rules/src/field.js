// The playing field: a boundary, 2 to 4 territories, a base in each, and one jail.
// The captain picks size, shape and direction; bases and the jail can be dragged afterwards.
import { inPoly, move, bearing, dist, angDiff, polyArea, distToPoly } from "./geo.js";

export const SIZES = {
  S: { w: 90, h: 55, label: "Small" },
  M: { w: 160, h: 100, label: "Medium" },
  L: { w: 280, h: 170, label: "Large" },
  XL: { w: 460, h: 280, label: "Huge" },
};

// spec: { origin:{lat,lng}, shape:"rect"|"round", w, h, rot, teams }
// rot is the compass direction of the field's long axis (team 0's side points that way).
export function makeField(spec) {
  const f = {
    origin: spec.origin,
    shape: spec.shape || "rect",
    w: spec.w, h: spec.h,
    rot: ((spec.rot || 0) % 360 + 360) % 360,
    teams: spec.teams ?? 2,
  };
  const c = { x: 0, y: 0 };
  if (f.shape === "round") {
    f.boundary = [];
    for (let i = 0; i < 24; i++) f.boundary.push(move(c, f.rot + i * 15, f.w / 2));
  } else {
    const a = move(c, f.rot, f.w / 2), b = move(c, f.rot + 180, f.w / 2);
    f.boundary = [move(a, f.rot + 90, f.h / 2), move(a, f.rot - 90, f.h / 2), move(b, f.rot - 90, f.h / 2), move(b, f.rot + 90, f.h / 2)];
  }
  f.area = polyArea(f.boundary);
  f.bases = [];
  for (let k = 0; k < Math.max(1, f.teams); k++) {
    const dir = f.rot + (k * 360) / Math.max(1, f.teams);
    f.bases.push(f.teams ? move(c, dir, reach(f, dir) * 0.72) : { x: 0, y: 0 });
  }
  const jr = Math.max(5, Math.min(9, Math.min(f.w, f.h) / 9));
  if (f.teams === 2) f.jail = { ...move(c, f.rot + 90, reach(f, f.rot + 90) - jr - 3), r: jr };
  else f.jail = { x: 0, y: 0, r: jr };
  if (spec.bases) spec.bases.forEach((b, k) => { if (f.bases[k] && territoryAt(f, b) === k) f.bases[k] = { x: b.x, y: b.y }; });
  if (spec.jail && inField(f, spec.jail)) f.jail = { x: spec.jail.x, y: spec.jail.y, r: jr };
  return f;
}

// How far the field extends from its centre in a compass direction.
function reach(f, dir) {
  let lo = 0, hi = Math.max(f.w, f.h);
  for (let i = 0; i < 20; i++) {
    const mid = (lo + hi) / 2;
    if (inPoly(move({ x: 0, y: 0 }, dir, mid), f.boundary)) lo = mid; else hi = mid;
  }
  return lo;
}

export const inField = (f, p) => inPoly(p, f.boundary);
export const edgeDist = (f, p) => distToPoly(p, f.boundary);

// Which team's land is this point on? -1 outside the field (or when the game has no territories).
export function territoryAt(f, p) {
  if (!inPoly(p, f.boundary)) return -1;
  return sectorAt(f, p);
}
export function sectorAt(f, p) {
  if (f.teams < 2) return 0;
  const step = 360 / f.teams;
  const a = ((bearing({ x: 0, y: 0 }, p) - f.rot) % 360 + 360) % 360;
  return Math.round(a / step) % f.teams;
}
// Distance to the nearest territory border line (for drawing it and for "near the line" hints).
export function borderDist(f, p) {
  if (f.teams < 2) return Infinity;
  const step = 360 / f.teams;
  const r = Math.hypot(p.x, p.y);
  const a = ((bearing({ x: 0, y: 0 }, p) - f.rot) % 360 + 360) % 360;
  let best = Infinity;
  for (let k = 0; k < f.teams; k++) {
    const line = (k + 0.5) * step;
    const d = Math.abs(angDiff(a, line));
    if (f.teams === 2) best = Math.min(best, Math.abs(r * Math.sin((d * Math.PI) / 180)));
    else if (d < 90) best = Math.min(best, r * Math.sin((d * Math.PI) / 180));
    else best = Math.min(best, r);
  }
  return best;
}
// A random point inside the field, at least `margin` metres from the edge.
export function randomPoint(f, rand, margin = 4) {
  const R = Math.max(f.w, f.h) / 2;
  for (let i = 0; i < 200; i++) {
    const p = { x: (rand() * 2 - 1) * R, y: (rand() * 2 - 1) * R };
    if (inField(f, p) && edgeDist(f, p) >= margin) return p;
  }
  return { x: 0, y: 0 };
}
// A point on the boundary pulled `inset` metres inwards (zombies crawl in from the edge).
export function edgePoint(f, rand, inset = 5) {
  const dir = rand() * 360;
  return move({ x: 0, y: 0 }, dir, Math.max(0, reach(f, dir) - inset));
}
// Pull a point back inside the field if it has wandered out.
export function clampToField(f, p, inset = 2) {
  if (inField(f, p) && edgeDist(f, p) >= inset) return p;
  const dir = bearing({ x: 0, y: 0 }, p);
  return move({ x: 0, y: 0 }, dir, Math.max(0, Math.min(Math.hypot(p.x, p.y), reach(f, dir) - inset)));
}
export { dist };
