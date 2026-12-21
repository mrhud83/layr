// The painted trees (src/corner/trees.js), their season (src/corner/season.js) and the authored
// ink lines (src/corner/inklines.js): the season follows the date, every kind builds in budget at
// each detail level with its index ranges in order, bare trees draw no leaves, and the ink lines
// are one compact stroke buffer whose index follows the eye.
import test from "node:test";
import assert from "node:assert/strict";
import * as THREE from "three";
import { seasonAt, parseDate } from "../src/corner/season.js";
import { buildTrees, SPECIES } from "../src/corner/painttrees.js";
import { InkLines, laneStrokes } from "../src/corner/inklines.js";

test("the season follows the date: bare in December, full in July, turned in late October", () => {
  assert.equal(seasonAt(parseDate("2026-12-21")).name, "bare");
  assert.equal(seasonAt(parseDate("2026-12-21")).leaf, 0);
  assert.equal(seasonAt(parseDate("2026-07-01")).name, "full");
  assert.equal(seasonAt(parseDate("2026-07-01")).leaf, 1);
  assert.equal(seasonAt(parseDate("2026-04-10")).name, "budding");
  assert.ok(seasonAt(parseDate("2026-10-28")).autumn > 0.8);
  assert.equal(parseDate("not a date"), null);
});

const U = { uSunW: { value: new THREE.Vector3(0.3, 0.8, 0.2).normalize() }, uSunV: { value: new THREE.Vector3() }, uSunCol: { value: new THREE.Color(1, 1, 1) } };
const list = Object.keys(SPECIES).map((k, i) => ({ x: i * 25, y: 0, z: 0, h: k === "box" ? 2.2 : 14, kind: k }));

test("every kind builds at four details within budget, clumps 4-12 and ranges in order", () => {
  const T = buildTrees({}, list, U, {});
  assert.equal(T.sets.length, Object.keys(SPECIES).length);
  for (const s of T.sets) {
    const [g0, g1, g2, g3] = s.L.map((im) => im.geometry);
    for (const g of [g0, g1, g2, g3]) { const d = g.userData; assert.ok(d.woodStart <= d.leafStart && d.leafStart < d.end && d.end === g.index.count, s.kind); }
    const n = g0.userData.clumps.length;
    assert.ok(n >= 4 && n <= 12, `${s.kind}: ${n} clumps`);
    assert.ok(g0.index.count / 3 < 40000 && g1.index.count / 3 < 11000 && g2.index.count / 3 < 3200 && g3.index.count / 3 < 900, `${s.kind}: ${s.L.map((im) => im.geometry.index.count / 3)}`);
  }
});

test("bare deciduous trees draw no leaves; evergreens keep theirs; summer brings them back", () => {
  const T = buildTrees({}, list, U, {});
  T.season("2026-12-21");
  for (const s of T.sets) {
    const g = s.L[0].geometry, d = g.userData;
    if (SPECIES[s.kind].ever) assert.equal(g.drawRange.start + g.drawRange.count, d.end, s.kind);
    else assert.equal(g.drawRange.count, d.leafStart, s.kind);
  }
  T.season("2026-07-01");
  for (const s of T.sets) { const g = s.L[0].geometry; assert.equal(g.drawRange.start + g.drawRange.count, g.userData.end, s.kind); }
  assert.equal(T.season().name, "full");
});

test("ink lines: 2 triangles a stroke, one index, nearer cells drawing more", () => {
  const meshes = [];
  for (let i = 0; i < 12; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(6, 5, 8, 2, 2, 2)); m.name = ["house-oak", "house-stone", "house-plaster"][i % 3]; m.position.set(i * 40, 2.5, 0); meshes.push(m); }
  const L = new InkLines({});
  const st = L.build(meshes, laneStrokes([{ p: [[0, 0], [40, 5], [80, 0]], w: 4 }], () => 0));
  assert.ok(st.drawnStrokes > 0 && L.n === st.drawnStrokes);
  const cam = new THREE.PerspectiveCamera(50, 0.5, 0.1, 3000);
  cam.position.set(0, 2, 12); cam.updateMatrixWorld();
  const near = L.update(cam, 393, 852);
  assert.ok(near > 0 && near <= L.n * 2 && near % 1 === 0);
  cam.position.set(0, 2, 2000); cam.updateMatrixWorld();
  assert.equal(L.update(cam, 393, 852), 0);   // nothing past the far limit
});

test("ink lines follow the editor: a lifted unit leaves its strokes out, a new building brings its own", () => {
  // two houses merged into one mesh, each vertex marked with its unit (as houses.js does)
  const a = new THREE.BoxGeometry(6, 5, 8, 2, 2, 2), b = a.clone().translate(20, 0, 0);
  const g = new THREE.BufferGeometry(), n = a.attributes.position.count;
  g.setAttribute("position", new THREE.Float32BufferAttribute([...a.attributes.position.array, ...b.attributes.position.array], 3));
  g.setIndex([...a.index.array, ...[...b.index.array].map((i) => i + n)]);
  g.userData.unit = new Int32Array(n * 2).map((_, i) => (i < n ? 0 : 1));
  const m = new THREE.Mesh(g); m.name = "house-oak"; m.position.y = 2.5;
  const L = new InkLines({});
  L.build([m]);
  const cam = new THREE.PerspectiveCamera(50, 0.5, 0.1, 3000); cam.position.set(10, 2, 25); cam.updateMatrixWorld();
  // (a left-out stroke stays in the index as a collapsed quad: count the real ones)
  const live = () => { const I = L.idx.array, k = L.geo.drawRange.count; let c = 0; for (let i = 0; i < k; i += 3) if (I[i] !== I[i + 1]) c++; return c; };
  L.update(cam, 393, 852); const both = live();
  L.hideUnit(1, true);
  L.update(cam, 393, 852); const one = live();
  assert.ok(one > 0 && one < both, `${one} of ${both}`);
  // a building of its own (the editor's group): strokes found in its frame, drawn as its child
  const grp = new THREE.Group(), h = new THREE.Mesh(new THREE.BoxGeometry(6, 5, 8)); h.name = "house-plaster"; grp.add(h); grp.position.set(40, 2.5, 0);
  const off = L.forGroup(grp);
  assert.ok(grp.children.includes(L.kids.values().next().value.mesh));
  cam.position.set(12, 2, 25); cam.updateMatrixWorld();
  assert.ok(L.update(cam, 393, 852) > L.tris && L.kids.values().next().value.tris > 0);
  off();
  assert.equal(L.kids.size, 0);
  L.hideUnit(1, false);
  cam.position.set(10, 2, 25); cam.updateMatrixWorld();
  L.update(cam, 393, 852); assert.equal(live(), both);
});
