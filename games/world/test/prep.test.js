// The step that turns open map data into a scene, checked against one real square of
// Manhattan (test/fixtures, © OpenStreetMap contributors) and a few made-up shapes.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { decodeTile, tilesFor, clipLine } from "../src/tiles.js";
import { makeScene } from "../src/prep.js";

const T = { z: 14, x: 4825, y: 6155 };
// The middle of that square.
const origin = { lng: ((T.x + 0.5) / 2 ** 14) * 360 - 180, lat: (Math.atan(Math.sinh(Math.PI * (1 - (2 * (T.y + 0.5)) / 2 ** 14))) * 180) / Math.PI };
const bytes = fs.readFileSync(new URL("./fixtures/14-4825-6155.pbf", import.meta.url));
const layers = () => decodeTile(bytes, T, origin);

test("the squares asked for cover the ground wanted", () => {
  const tiles = tilesFor(origin.lng, origin.lat, 400);
  assert.deepEqual(tiles, [T]);
  assert.ok(tilesFor(-73.9665, 40.7812, 400).length >= 2);
});

test("a line is cut to a box, in as many pieces as it takes", () => {
  assert.deepEqual(clipLine([[-5, 5], [15, 5]], 0, 0, 10, 10), [[[0, 5], [10, 5]]]);
  assert.equal(clipLine([[-5, 5], [5, 5], [5, 20], [8, 20], [8, 5]], 0, 0, 10, 10).length, 2);
  assert.deepEqual(clipLine([[20, 20], [30, 30]], 0, 0, 10, 10), []);
});

test("real map data becomes a scene with houses, roads and trees in the right place", () => {
  const s = makeScene(layers(), 400);
  assert.ok(s.walls.length > 100, `houses: ${s.walls.length}`);
  assert.ok(s.lines.length > 50, `roads: ${s.lines.length}`);
  assert.ok(s.trees.length > 100, `trees: ${s.trees.length}`);
  assert.ok(s.lines.some((l) => l.k === "main") && s.lines.some((l) => l.k === "road"));
  for (const l of s.lines) for (const [x, y] of l.p) assert.ok(Math.abs(x) <= 400.01 && Math.abs(y) <= 400.01);
  for (const [x, y] of s.trees) assert.ok(Math.abs(x) <= 400 && Math.abs(y) <= 400);
  // Every roof belongs to a house, and every house is a closed outline with a height.
  const houses = new Set(s.walls.map((w) => w.g));
  for (const r of s.roofs) assert.ok(houses.has(r.g) && r.a > 0 && r.b > 0 && r.h > 0);
  for (const w of s.walls) { assert.ok(w.h > 2 && w.p.length >= 4); assert.deepEqual(w.p[0], w.p[w.p.length - 1]); }
});

test("no tree stands on a road or in a house", () => {
  const s = makeScene(layers(), 400);
  const inside = ([x, y], ring) => { let c = false; for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) { const a = ring[i], b = ring[j]; if ((a[1] > y) !== (b[1] > y) && x < ((b[0] - a[0]) * (y - a[1])) / (b[1] - a[1]) + a[0]) c = !c; } return c; };
  const far = ([x, y], l) => { let d = 1e9; for (let i = 0; i < l.p.length - 1; i++) { const [ax, ay] = l.p[i], [bx, by] = l.p[i + 1], dx = bx - ax, dy = by - ay, L = dx * dx + dy * dy, t = L ? Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / L)) : 0; d = Math.min(d, Math.hypot(x - ax - dx * t, y - ay - dy * t)); } return d; };
  for (const t of s.trees.slice(0, 400)) {
    for (const w of s.walls) assert.ok(!inside(t, w.p), "a tree inside a house");
    for (const l of s.lines) assert.ok(far(t, l) > l.w / 2 - 1.5, "a tree on a road");
  }
});

test("the same data always gives the same world, so every phone agrees", () => {
  assert.equal(JSON.stringify(makeScene(layers(), 400)), JSON.stringify(makeScene(layers(), 400)));
});

test("houses that touch share a roof line; a house alone keeps its own", () => {
  const house = (x, y, w = 6, d = 9) => ({ poly: [[[x, y], [x + w, y], [x + w, y + d], [x, y + d]]], props: { render_height: 5 } });
  const empty = { transportation: [], water: [], waterway: [], landcover: [], landuse: [], park: [] };
  const s = makeScene({ ...empty, building: [house(0, 0), house(6, 0), house(12, 0), house(18, 0), house(100, 100, 8, 11)] }, 200);
  assert.equal(s.walls.length, 5);
  assert.equal(s.roofs.length, 5);
  // The four in the terrace run the same way, each over its own six metres of the row.
  const row = s.roofs.filter((r) => r.c[0] < 50);
  assert.equal(row.length, 4);
  for (const r of row) { assert.ok(Math.abs(Math.abs(r.u[0]) - 1) < 0.01); assert.ok(Math.abs(r.a - 3) < 0.2); assert.ok(Math.abs(r.b - 4.5) < 0.2); }
  assert.deepEqual(row.map((r) => Math.round(r.c[0])).sort((a, b) => a - b), [3, 9, 15, 21]);
  // The house on its own is roofed along its longer side.
  const alone = s.roofs.find((r) => r.c[0] > 50);
  assert.ok(Math.abs(alone.a - 5.5) < 0.2 && Math.abs(alone.b - 4) < 0.2 && Math.abs(Math.abs(alone.u[1]) - 1) < 0.01);
});

test("road lines take their street names from the map's name layer", () => {
  const s = makeScene(layers(), 400);
  assert.equal(s.v, 2);
  const named = s.lines.filter((l) => l.name);
  assert.ok(named.length > s.lines.filter((l) => l.k !== "trail").length * 0.3, `named: ${named.length} of ${s.lines.length}`);
  for (const l of named) assert.equal(typeof l.name, "string");
  // a made-up road under a made-up name; a line beside it but 10 m off stays unnamed
  const empty = { building: [], water: [], waterway: [], landcover: [], landuse: [], park: [] };
  const t = makeScene({ ...empty, transportation: [{ line: [[0, 0], [100, 0]], props: { class: "minor" } }, { line: [[0, 40], [100, 40]], props: { class: "minor" } }],
    transportation_name: [{ line: [[-5, 0.8], [105, 0.8]], props: { name: "Mill Lane", class: "minor" } }, { line: [[0, 30], [100, 30]], props: { name: "Far Road" } }] }, 200);
  assert.deepEqual(t.lines.map((l) => l.name || null).sort(), ["Mill Lane", null]);
});
