// The territory's edge and its castles (src/corner/wall.js, castles.js), checked on the bundled
// Old Town sample: the play area is pass five's rounded square; gates stand where real roads cross
// it; roads are cut at the wall (on through a gate only); the big footprints become a few castles,
// halls and manors, each standing inside its own footprint, the same each load.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { playArea, edgeDist } from "../src/town.js";
import { gatesOf, clipLines } from "../src/corner/wall.js";
import { classify, partUse, rectsFor } from "../src/corner/castles.js";

const scene = JSON.parse(fs.readFileSync(new URL("../data/old-town.json", import.meta.url)));
const area = playArea(scene);
function insideRing(ring, x, y) {
  let c = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) { const [xi, yi] = ring[i], [xj, yj] = ring[j]; if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c; }
  return c;
}
// the plan rectangle as houses.js makes it (longest edge)
function rectOf(w) {
  const p = w.p.slice(0, -1); let best = 0, u = [1, 0];
  for (let i = 0; i < p.length; i++) { const q = p[(i + 1) % p.length], dx = q[0] - p[i][0], dy = q[1] - p[i][1], L = Math.hypot(dx, dy); if (L > best) { best = L; u = [dx / L, dy / L]; } }
  const v = [-u[1], u[0]]; let a0 = 1e9, a1 = -1e9, b0 = 1e9, b1 = -1e9;
  for (const [x, y] of p) { const s = x * u[0] + y * u[1], t = x * v[0] + y * v[1]; a0 = Math.min(a0, s); a1 = Math.max(a1, s); b0 = Math.min(b0, t); b1 = Math.max(b1, t); }
  const sc = (a0 + a1) / 2, tc = (b0 + b1) / 2;
  return { c: [u[0] * sc + v[0] * tc, u[1] * sc + v[1] * tc], u, a: (a1 - a0) / 2, b: (b1 - b0) / 2, h: w.h };
}

test("the territory is pass five's size: a rounded square 342 m from the middle", () => {
  assert.equal(scene.half, 400);
  const r = area.map(([x, y]) => Math.hypot(x, y));
  assert.ok(Math.abs(Math.min(...r) - 342) < 1, `nearest edge ${Math.min(...r)}`);
  assert.ok(Math.max(...r) > 400 && Math.max(...r) < 415, `corner ${Math.max(...r)}`);
});

test("gates stand where real roads cross the wall, and roads stop at it except through a gate", () => {
  const gates = gatesOf(scene.lines, area);
  assert.ok(gates.length >= 1 && gates.length <= 4);
  for (const g of gates) assert.ok(Math.abs(edgeDist(area, g.x, g.y)) < 0.5);
  const cut = clipLines(scene.lines, area, gates);
  for (const l of cut) for (const [x, y] of l.p) {
    const d = edgeDist(area, x, y), atGate = gates.some((g) => Math.hypot(g.x - x, g.y - y) < g.half + 4.5);
    assert.ok(atGate ? d > -8 : d > 5.9, `road point ${x.toFixed(1)},${y.toFixed(1)} at ${d.toFixed(2)} from the wall`);
  }
});

test("big footprints become a few castles and halls, inside their own footprint, the same each load", () => {
  const walls = scene.walls.filter((w) => w.p.every(([x, y]) => edgeDist(area, x, y) > 9));
  const a = classify(walls, rectOf), b = classify(walls, rectOf);
  assert.deepEqual([...a.entries()].map(([k, v]) => [k, v.type]), [...b.entries()].map(([k, v]) => [k, v.type]));
  const count = {};
  for (const [wi, cls] of a) {
    if (!cls.use) count[cls.type] = (count[cls.type] || 0) + 1;
    const w = walls[wi], r0 = rectOf(w), r = r0.b > r0.a ? { ...r0, u: [-r0.u[1], r0.u[0]], a: r0.b, b: r0.a } : r0;
    for (const q of rectsFor(cls, w, r)) assert.ok(insideRing(w.p, ...q.c), `${cls.type} ${wi} stands outside its footprint`);
  }
  assert.ok((count.keep || 0) >= 1 && (count.keep || 0) <= 3, JSON.stringify(count));
  for (const [k, n] of Object.entries(count)) assert.ok(n <= 6, `${k}: ${n}`);
});

test("buildings the map says are for something are built as the old-world version of it", () => {
  const walls = scene.walls.filter((w) => w.p.every(([x, y]) => edgeDist(area, x, y) > 9));
  assert.ok(walls.some((w) => w.use), "the sample carries uses");
  const cls = classify(walls, rectOf);
  const byUse = {};
  for (const [wi, c] of cls) if (c.use) { byUse[c.type] = (byUse[c.type] || 0) + 1; assert.equal(c.use, walls[wi].use); }
  assert.ok(byUse.chapel >= 1, JSON.stringify(byUse));
  assert.equal(partUse("pub"), null); assert.equal(partUse("inn"), "inn"); assert.equal(partUse("market"), "shop");
  // a scene without uses is all plain houses and size-based structures, as before
  const plain = walls.map((w) => { const { use, useAt, useName, ...rest } = w; return rest; });
  for (const [, c] of classify(plain, rectOf)) assert.ok(!c.use);
});
