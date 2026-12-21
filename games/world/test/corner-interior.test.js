// The inside of your home (src/corner/interior-gen.js, interior.js): rooms laid out from the
// house's own walls, windows, door, chimney and roof; every room reachable on foot, no piece of
// furniture through a wall or another piece, the same each load; and the change list kept per house.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { planInterior, problems, reachable } from "../src/corner/interior-gen.js";
import { applyEdits, validEdit, nextEditId } from "../src/corner/interior.js";
import { RECIPES, catalogue } from "../src/corner/furniture.js";

/// A home record as houses.js makes it: a rectangle of half-sizes a by b, front door on one face,
/// windows on both floors, a chimney on an end wall and a pitched roof.
function home({ a = 3.2, b = 3.6, front = 1, frontSide = 2, ds = 0.4, unit = 7, pitch = 0.9, ce = 1, u = [1, 0], c = [0, 0] } = {}) {
  const gTop = 10, floor1 = gTop + 0.35 + 2.6, eave = floor1 + 2.3, v = [-u[1], u[0]];
  const W = (s, t) => [c[0] + u[0] * s + v[0] * t, c[1] + u[1] * s + v[1] * t];
  const ops = [], tf = front * b;
  ops.push({ p0: W(ds - 0.55, tf), p1: W(ds + 0.55, tf), z0: gTop + 0.12, z1: gTop + 2.15, door: true });
  for (const s of [-2, 1.8]) if (Math.abs(s) < a - 0.6) ops.push({ p0: W(s - 0.45, tf), p1: W(s + 0.45, tf), z0: gTop + 0.95, z1: gTop + 2.0 });
  for (const s of [-1.5, 1.2]) ops.push({ p0: W(s - 0.4, tf), p1: W(s + 0.4, tf), z0: floor1 + 0.75, z1: floor1 + 1.8 });
  for (const s of [-1.5, 1.2]) ops.push({ p0: W(s - 0.4, -tf), p1: W(s + 0.4, -tf), z0: floor1 + 0.75, z1: floor1 + 1.8 });
  ops.push({ p0: W(-ce * a, -1), p1: W(-ce * a, 0), z0: gTop + 0.95, z1: gTop + 2.0 });
  return { unit, c, u, v, a, b, g0: gTop, gTop, floor1, eave, storeys: 2, kind: "frame", frontSide, front, gableFront: frontSide < 2, jet: 0, ops, gables: [], chimney: { e: ce, s: ce * (a - 0.3), t: 0.1 },
    ridge: eave + b * pitch, pitch, bF: b, bB: b, roofK: "clay", nbr: [-1, -1, -1, -1], hip: [0, 0], sA: -a, sB: a, rsA: -a, rsB: a };
}
const CASES = [
  {}, { a: 2.8, b: 3.0 }, { a: 4.2, b: 3.2, ds: -1.5 }, { a: 3.0, b: 4.4, frontSide: 0, front: 1, ce: -1 }, { a: 3.6, b: 2.9, ds: 2 },
  { u: [Math.cos(0.7), Math.sin(0.7)], c: [12, -5], unit: 31 }, { front: -1, ds: -0.8, unit: 3 },
  { a: 8.5, b: 2.8 }, { a: 2.8, b: 8.0, frontSide: 0 },   // long houses: rooms across the ends upstairs
];
const plans = CASES.map((o) => planInterior(home(o)));

test("two floors of rooms: entry, hall with the hearth, parlour, pantry; a landing, bedrooms, a washroom", () => {
  for (const P of plans) {
    assert.equal(P.floors.length, 2);
    const g = P.floors[0].rooms.map((r) => r.kind).sort(), up = P.floors[1].rooms.map((r) => r.kind);
    assert.deepEqual(g, ["entry", "hall", "pantry", "parlour"]);
    assert.ok(up.includes("landing") && up.includes("wash") && up.filter((k) => k === "bed").length >= 1, up.join());
    const hall = P.floors[0].rooms.find((r) => r.kind === "hall").r, [bx0, bx1, by0, by1] = P.hearth.breast;
    assert.ok(bx1 > hall[0] - 0.4 && bx0 < hall[1] + 0.4 && by1 > hall[2] - 0.4 && by0 < hall[3] + 0.4, "the hearth is in the hall");
    assert.ok(P.stair.n >= 10 && P.stair.rise < 0.23, "a stair of proper steps");
    const landing = P.floors[1].rooms.find((r) => r.kind === "landing").r, la = (landing[1] - landing[0]) * (landing[3] - landing[2]);
    const ua = (P.floors[1].inner[1] - P.floors[1].inner[0]) * (P.floors[1].inner[3] - P.floors[1].inner[2]);
    assert.ok(la < ua * 0.6, `the landing is not most of the floor (${la.toFixed(1)} of ${ua.toFixed(1)} m2)`);
  }
});

test("every room and the stair can be reached on foot, with the furniture in", () => {
  for (const P of plans) {
    const R = reachable(P);
    for (const [k, ok] of Object.entries(R.rooms)) assert.ok(ok, `${k} unreachable`);
  }
});

test("no furniture through a wall, the stair, the hearth or another piece", () => {
  for (const P of plans) {
    assert.deepEqual(problems(P), []);
    assert.ok(P.items.length >= 30, "the rooms are furnished");
    for (const it of P.items) assert.ok(RECIPES[it.kind], it.kind);
  }
});

test("the same house gives the same inside each load; another house another", () => {
  const a = planInterior(home()), b = planInterior(home());
  assert.deepEqual(JSON.parse(JSON.stringify(a)), JSON.parse(JSON.stringify(b)));
  const c = planInterior(home({ unit: 8 }));
  assert.notDeepEqual(c.items.map((i) => [i.kind, i.x, i.y]), a.items.map((i) => [i.kind, i.x, i.y]));
});

test("the change list: add, move, recolour, take away; bad entries refused", () => {
  const P = plans[0], base = P.items, t = base.find((i) => RECIPES[i.kind].paint.includes("wood"));
  const id = nextEditId([]);
  const edits = [
    { op: "add", id, kind: "chest", f: 1, x: 0.1, y: 0.2, z: 0, rot: 0, g: 1 },
    { op: "set", id: t.id, x: t.x + 0.1, y: t.y, z: t.z, rot: t.rot, f: t.f, g: 2 },
    { op: "paint", id: t.id, fin: 3, g: 3 },
    { op: "del", id: base[1].id, g: 4 },
  ];
  assert.ok(edits.every(validEdit));
  assert.equal(validEdit({ op: "add", id: "e9", kind: "dragon", f: 0, x: 0, y: 0, z: 0, rot: 0 }), false);
  assert.equal(validEdit({ op: "set", id: "g1", x: "1" }), false);
  const out = applyEdits(base, edits);
  assert.equal(out.length, base.length);
  assert.ok(out.find((i) => i.id === id && i.kind === "chest" && i.added));
  const moved = out.find((i) => i.id === t.id);
  assert.ok(Math.abs(moved.x - t.x - 0.1) < 1e-9 && moved.fin === 3);
  assert.ok(!out.find((i) => i.id === base[1].id));
  assert.equal(nextEditId(edits), "e2");
  assert.equal(base.find((i) => i.id === t.id).x, t.x, "the generated pieces are left as they were");
});

test("the catalogue: every group has things, every thing can be built", () => {
  const cat = catalogue();
  assert.ok(cat.length >= 6);
  for (const g of cat) assert.ok(g.items.length >= 2, g.id);
  for (const [k, r] of Object.entries(RECIPES)) {
    assert.ok(r.w > 0 && r.d > 0 && r.h >= 0 && ["floor", "wall", "top", "under"].includes(r.mount), k);
    assert.equal(typeof r.build, "function");
  }
});

const fixture = new URL("./fixtures/old-town-home.json", import.meta.url);
test("the Old Town sample's home: two floors, all reachable, nothing overlapping", { skip: !fs.existsSync(fixture) }, () => {
  const h = JSON.parse(fs.readFileSync(fixture));
  const P = planInterior(h);
  assert.equal(h.storeys, 2);
  assert.deepEqual(problems(P), []);
  for (const [k, ok] of Object.entries(reachable(P).rooms)) assert.ok(ok, `${k} unreachable`);
});
