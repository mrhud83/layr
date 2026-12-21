// The streets' kinds (src/corner/streets.js) and the open lots (src/lots.js), checked on the bundled
// Old Town sample: many kinds of street, neighbours unlike each other, kinds changing only where
// streets meet, the same each load; car parks grown into pastures round their aisles and never over
// a house; scenes made before any of this still get their lawns as meadows.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { organicLanes } from "../src/corner/lanes.js";
import { characterize, characterMask, cornerLots } from "../src/corner/streets.js";
import { makeLots, tagLines } from "../src/lots.js";

const scene = JSON.parse(fs.readFileSync(new URL("../data/old-town.json", import.meta.url)));
const R = 200, near = (p, r) => p.some(([x, y]) => Math.hypot(x, y) < r);
const lines = scene.lines.filter((l) => near(l.p, R + 30)), walls = scene.walls.filter((w) => near(w.p, R + 45));
const lots = cornerLots(scene, (x, y, m = 0) => Math.hypot(x, y) < R + 60 - m);
const build = () => organicLanes(lines, { walls, character: (src, o) => characterize(src, { ...o, walls, R, lots }) });
function insideRing(ring, x, y) {
  let c = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) { const [xi, yi] = ring[i], [xj, yj] = ring[j]; if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c; }
  return c;
}

test("the sample carries its lots and what its lanes are", () => {
  assert.ok(scene.lots.filter((l) => l.k === "pasture").length >= 10);
  assert.ok(scene.lines.filter((l) => /^alley/.test(l.s || "")).length >= 20);
  assert.ok(scene.lines.filter((l) => /^aisle/.test(l.s || "")).length >= 20);
});

test("streets come in many kinds, neighbours differ, the same each load", () => {
  const a = build(), b = build();
  assert.deepEqual(a.lanes.map((l) => l.ch), b.lanes.map((l) => l.ch));
  const roads = a.lanes.filter((l) => l.road && !l.extra), kinds = new Set(roads.map((l) => l.ch));
  for (const k of ["high", "earth", "alley", "track"]) assert.ok(kinds.has(k), `no ${k} street`);
  assert.ok(kinds.size >= 6, [...kinds].join());
  // no one kind takes the town over
  const tally = {}; for (const l of roads) tally[l.ch] = (tally[l.ch] || 0) + 1;
  assert.ok(Math.max(...Object.values(tally)) < roads.length * 0.45, JSON.stringify(tally));
  // two plain streets meeting at a junction are mostly of different makes
  const plain = new Set(["earth", "causey", "metalled"]);
  let meet = 0, same = 0;
  for (const j of a.junctions) {
    const here = roads.filter((l) => plain.has(l.ch) && [l.p[0], l.p[l.p.length - 1]].some((q) => Math.hypot(q[0] - j[0], q[1] - j[1]) < 4));
    for (let i = 0; i < here.length; i++) for (let k = i + 1; k < here.length; k++) { meet++; if (here[i].ch === here[k].ch) same++; }
  }
  assert.ok(meet > 5 && same / meet < 0.6, `${same}/${meet} alike`);
  // a back lane is narrower than a high street
  const hw = (k) => { const l = roads.filter((q) => q.ch === k); return l.reduce((s, q) => s + q.hw0, 0) / l.length; };
  assert.ok(hw("alley") < hw("high") * 0.75, `${hw("alley")} ${hw("high")}`);
});

test("a street's kind changes only at a junction (or its map line's end)", () => {
  const a = build();
  for (const l of a.lanes) {
    if (l.extra) continue;
    for (const q of [l.p[0], l.p[l.p.length - 1]]) {
      const atJ = a.junctions.some((j) => Math.hypot(j[0] - q[0], j[1] - q[1]) < 6);
      const others = a.lanes.filter((m) => m !== l && [m.p[0], m.p[m.p.length - 1]].some((r) => Math.hypot(r[0] - q[0], r[1] - q[1]) < 1));
      // where one piece of a street ends and the next begins there is a junction
      if (others.length && !atJ) assert.ok(others.every((m) => m.ch === l.ch), `change at ${q.map(Math.round)} away from a junction`);
    }
  }
});

test("mask D carries the kinds and the lots", () => {
  const a = build(), N = 256, d = characterMask({ lanes: a.list, lots, N, R: 260 });
  assert.equal(d.length, 2 * N * N * 4);
  let setts = 0, past = 0;
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const o = (j * 2 * N + i) * 4, p = (j * 2 * N + N + i) * 4; if (d[o] > 200) setts++; if (d[p + 1] > 200) past++; }
  assert.ok(setts > 50 && past > 50, `${setts} ${past}`);
});

test("car parks grow into pastures round their aisles, never over a house", () => {
  const sc = { half: 60, walls: [{ p: [[-10, 5], [10, 5], [10, 15], [-10, 15], [-10, 5]] }], lines: [{ k: "road", w: 6.5, p: [[-60, -20], [60, -20]] }, { k: "road", w: 3.8, p: [[-20, -17], [-20, 0]] }] };
  const layers = {
    transportation: [{ line: [[-20, -17], [-20, 0]], props: { class: "service", service: "parking_aisle" } }, { line: [[-60, -20], [60, -20]], props: { class: "minor" } }],
    poi: [{ pt: [30, 30], props: { class: "parking" } }, { pt: [0, 10], props: { class: "parking" } }],
  };
  tagLines(sc.lines, layers.transportation);
  assert.equal(sc.lines[1].s, "aisle");
  const L = makeLots(sc, layers), past = L.filter((l) => l.k === "pasture");
  assert.equal(past.length, 2, JSON.stringify(L.map((l) => [l.k, l.a])));
  assert.ok(past.some((l) => insideRing(l.p, -20, -8)), "the aisle's lot");
  assert.ok(past.some((l) => insideRing(l.p, 30, 30)), "the point's lot");
  for (const l of past) { assert.ok(!insideRing(l.p, 0, 10), "over the house"); assert.ok(!insideRing(l.p, 0, -20), "over the road"); }
});

test("a scene made before lots still gets its big lawns as meadows", () => {
  const old = { lawns: [{ k: "lawn", p: [[[0, 0], [40, 0], [40, 30], [0, 30]]] }, { k: "lawn", p: [[[0, 0], [5, 0], [5, 5]]] }] };
  const L = cornerLots(old);
  assert.equal(L.length, 1); assert.equal(L[0].k, "meadow");
});
