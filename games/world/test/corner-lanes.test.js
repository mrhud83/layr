// The corner's organic lanes (src/corner/lanes.js) and the street walker's collision
// (src/corner/street.js), checked on the bundled Old Town sample: the lanes keep near the map's
// lines, never run through a house, are the same each load; the walker slides along a wall and
// never ends up inside a house.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { organicLanes, houseField, segDist } from "../src/corner/lanes.js";

const scene = JSON.parse(fs.readFileSync(new URL("../data/old-town.json", import.meta.url)));
const R = 120, near = (p, r) => p.some(([x, y]) => Math.hypot(x, y) < r);
const lines = scene.lines.filter((l) => near(l.p, R + 30)), walls = scene.walls.filter((w) => near(w.p, R + 45));

test("lanes stay within a few metres of the map's lines and out of the houses", () => {
  const L = organicLanes(lines, { walls });
  const hf = houseField(walls);
  let dev = 0, inside = 0, n = 0;
  for (const ln of L.lanes) ln.p.forEach(([x, y]) => {
    let m = 1e9; for (let k = 1; k < ln.orig.length; k++) m = Math.min(m, segDist(x, y, ...ln.orig[k - 1], ...ln.orig[k]));
    dev = Math.max(dev, m); n++; if (hf.inside(x, y)) inside++;
  });
  assert.ok(n > 1000);
  assert.ok(dev <= 3.6, `furthest from the map line ${dev.toFixed(2)} m`);
  assert.equal(inside, 0);
});

test("lanes wander and vary in width, the same each load", () => {
  const a = organicLanes(lines, { walls }), b = organicLanes(lines, { walls });
  assert.deepEqual(a.lanes[3].p, b.lanes[3].p);
  // somewhere a long lane leaves its straight map line by more than a metre, and its width varies
  let wander = 0, wmin = 1e9, wmax = 0;
  for (const ln of a.lanes) ln.p.forEach(([x, y], i) => {
    wander = Math.max(wander, Math.hypot(x - ln.orig[i][0], y - ln.orig[i][1]));
    if (ln.road && !ln.extra) { wmin = Math.min(wmin, ln.hw[i] / ln.hw0); wmax = Math.max(wmax, ln.hw[i] / ln.hw0); }
  });
  assert.ok(wander > 1, `wander ${wander}`);
  assert.ok(wmax - wmin > 0.3, `width ${wmin}..${wmax}`);
});

test("the walker slides along a wall and is never left inside a house", async () => {
  globalThis.document ??= { adoptedStyleSheets: [] };
  const { resolveBody, inBox } = await import("../src/corner/street.js");
  const box = { c: [0, 0], u: [1, 0], a: 5, b: 3 };
  // walking diagonally into the long face from above: pushed out, and the step along it kept
  let x = -2, y = 4, slid = 0;
  for (let i = 0; i < 60; i++) { const r = resolveBody(x + 0.05, y - 0.05, [box], []); slid += r.x - x; x = r.x; y = r.y; assert.ok(!inBox(x, y, [box])); }
  assert.ok(y >= 3 + 0.3 - 1e-3, `gap ${y - 3}`);
  assert.ok(slid > 2.5, `slid ${slid}`);
  // a trunk stops a walk straight at it
  const r = resolveBody(0, 0.2, [], [{ x: 0, y: 0, r: 0.4 }]);
  assert.ok(Math.hypot(r.x, r.y) >= 0.72 - 1e-3);
});
