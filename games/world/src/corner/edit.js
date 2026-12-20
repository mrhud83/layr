// Building and changing the territory (corner mode). Everything in the scene can be picked up:
// the generated houses, the church, the clutter on the open ground, the trees and the scanned
// props, and anything added from the build tray. A piece is moved by dragging it (lifted and a
// little bigger while held, settling with a bounce when let go), turned with a two-finger twist
// or the ring's handle, resized with a pinch or the other handle, copied, or torn down (a puff of
// dust; a torn-down house leaves its trodden ground, not a hole).
//
// The territory is the place plus the ordered list of edits (edit-store.js). Every change is an
// edit appended to the list; undo and redo move along it; the scene follows the list by
// reconciling each piece with the state the list leads to. After a change the computed light is
// re-traced round it (bake.js), the shadows redrawn and the ground masks repainted.
//
// Generated houses and clutter are merged into one mesh per material (houses.js); each vertex is
// tagged with its unit, so a unit is lifted out into its own meshes (same materials) when it is
// first moved, and its triangles in the merged mesh are collapsed.
import * as THREE from "three";
import { buildHouses } from "./houses.js";
import { buildTrees } from "./trees.js";
import { buildProps } from "./props.js";
import * as G from "./edit-geo.js";
import { derive, nextId, load, save, storeKey, valid } from "./edit-store.js";

const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const CHURCH = 9999, PIECE0 = 20000;
const Y = new THREE.Vector3(0, 1, 0);

/// What can be added, by category. type: how it is made; line: drawn by dragging.
export const CATALOG = [
  { id: "buildings", name: "Buildings", items: [
    { kind: "cottage", name: "Cottage" }, { kind: "longhouse", name: "Long house" }, { kind: "barn", name: "Barn" },
    { kind: "townhouse", name: "Town house" }, { kind: "church", name: "Church" }, { kind: "jail", name: "Jail" }] },
  { id: "walls", name: "Walls", items: [
    { kind: "palisade", name: "Palisade", line: true }, { kind: "stonewall", name: "Stone wall", line: true }, { kind: "gate", name: "Gate" }] },
  { id: "ground", name: "Ground", items: [
    { kind: "lane", name: "Lane", line: true }, { kind: "stream", name: "Stream", line: true }, { kind: "pond", name: "Pond" }, { kind: "bridge", name: "Bridge" }] },
  { id: "nature", name: "Nature", items: [
    { kind: "tree", name: "Oak" }, { kind: "tree2", name: "Elm" }, { kind: "fruit", name: "Fruit tree" }, { kind: "birch", name: "Lime" }, { kind: "bush", name: "Bush" }, { kind: "rock", name: "Rock" }] },
  { id: "props", name: "Props", items: [
    { kind: "barrel", name: "Barrel" }, { kind: "crate", name: "Crate" }, { kind: "bucket", name: "Bucket" }, { kind: "basket", name: "Basket" },
    { kind: "cart", name: "Cart" }, { kind: "woodpile", name: "Woodpile" }, { kind: "logs", name: "Logs" }] },
];
const LINE = new Set(["palisade", "stonewall", "lane", "stream"]);
const HOUSES = { cottage: { L: 7.5, W: 5.6, h: 5, kind: "cottage" }, longhouse: { L: 16, W: 6.2, h: 5.5, kind: "cottage", roof: "clay" },
  barn: { L: 13, W: 8.5, h: 7, kind: "stone", roof: "slate" }, townhouse: { L: 6.5, W: 8.5, h: 9.5, kind: "jetty", roof: "clay" } };
// kind: [the tree builder's kind, height m, crown breadth]; a bush is a low broad orchard crown
const TREES = { tree: ["broad", 14, 1.2], tree2: ["broad2", 13, 1.2], fruit: ["olive", 5.5, 1], birch: ["birch", 6.5, 1], bush: ["olive", 2.3, 1.9] };
const PROPS = ["barrel", "crate", "bucket", "basket"];

// ---- maths in the corner's plan (x east, y north, z up); three's axes are (x, z, -y) ----
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
const rot2 = (v, a) => [v[0] * Math.cos(a) - v[1] * Math.sin(a), v[0] * Math.sin(a) + v[1] * Math.cos(a)];
function rayBox(o, d, b) {
  // o, d: ray in plan coordinates; b: { c, u, a, b, z0, z1 }
  const v = [-b.u[1], b.u[0]], rx = o[0] - b.c[0], ry = o[1] - b.c[1];
  const os = [rx * b.u[0] + ry * b.u[1], rx * v[0] + ry * v[1], o[2] - (b.z0 + b.z1) / 2], ds = [d[0] * b.u[0] + d[1] * b.u[1], d[0] * v[0] + d[1] * v[1], d[2]];
  const h = [b.a, b.b, (b.z1 - b.z0) / 2]; let t0 = 0, t1 = 1e9;
  for (let k = 0; k < 3; k++) {
    if (Math.abs(ds[k]) < 1e-9) { if (Math.abs(os[k]) > h[k]) return null; continue; }
    let ta = (-h[k] - os[k]) / ds[k], tb = (h[k] - os[k]) / ds[k]; if (ta > tb) [ta, tb] = [tb, ta];
    t0 = Math.max(t0, ta); t1 = Math.min(t1, tb); if (t0 > t1) return null;
  }
  return t0;
}
function segDist(px, py, ax, ay, bx, by) {
  const vx = bx - ax, vy = by - ay, L = vx * vx + vy * vy || 1, t = Math.max(0, Math.min(1, ((px - ax) * vx + (py - ay) * vy) / L));
  return Math.hypot(px - ax - vx * t, py - ay - vy * t);
}

export function attachEdit({ world, three, camera, canvas, renderer, scene, U, shot = false, street = null, view, onState = () => {} }) {
  const P = world.parts, hAt = P.hAt;
  const layer = new THREE.Group(); layer.name = "edits"; three.add(layer);
  const key = storeKey(scene);
  let list = [], redo = [];
  const handles = new Map();        // id -> handle
  const applied = new Map();        // id -> the entry (as JSON) the scene shows for it
  let sel = null, active = false, armed = null;
  const anims = [];
  const clock = () => performance.now() / 1000;

  // ================================================================ juice
  function anim(d, f, done) {
    if (shot) { f(1); if (done) done(); return; }
    anims.push({ t0: clock(), d, f, done });
  }
  const springIn = (k) => 1 - Math.exp(-7 * k) * Math.cos(11 * k);           // 0 -> overshoot -> 1
  const squash = (k) => 1 + 0.28 * Math.exp(-6 * k) * Math.sin(16 * k);       // a quick wobble about 1
  // a puff of dust: soft brown sprites thrown out and up, growing and fading
  const dustTex = (() => { const c = document.createElement("canvas"); c.width = c.height = 64; const g = c.getContext("2d"), gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(0.5, "rgba(255,255,255,0.45)"); gr.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
    const t = new THREE.CanvasTexture(c); return t; })();
  function dust(x, y, r = 3, n = 46) {
    if (shot) return;
    const z = hAt(x, y), pos = new Float32Array(n * 3), vel = [];
    for (let i = 0; i < n; i++) {
      const a = Math.random() * 6.283, rr = Math.random() * r;
      pos.set([x + Math.cos(a) * rr, z + Math.random() * r * 0.4, -(y + Math.sin(a) * rr)], i * 3);
      vel.push([Math.cos(a) * (1.5 + Math.random() * 3) * r / 3, 1 + Math.random() * 2.5, -Math.sin(a) * (1.5 + Math.random() * 3) * r / 3]);
    }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const m = new THREE.PointsMaterial({ map: dustTex, color: 0x8a7457, size: r * 0.9, transparent: true, opacity: 0.85, depthWrite: false, sizeAttenuation: true });
    const pts = new THREE.Points(g, m); pts.frustumCulled = false; pts.renderOrder = 5; layer.add(pts);
    let last = 0;
    anim(0.75, (k) => {
      const dt = k - last; last = k;
      for (let i = 0; i < n; i++) { pos[i * 3] += vel[i][0] * dt * 0.75; pos[i * 3 + 1] += vel[i][1] * dt * 0.75; pos[i * 3 + 2] += vel[i][2] * dt * 0.75; vel[i][1] -= dt * 4; }
      g.attributes.position.needsUpdate = true; m.size = r * (0.9 + 1.4 * k); m.opacity = 0.85 * (1 - k) * (1 - k);
    }, () => { layer.remove(pts); g.dispose(); m.dispose(); });
  }

  // ================================================================ handles
  // Every piece has: kind, base() its pose before any edit, pose(x, y, rot, s, fx) live, bounds()
  // an oriented box for picking, apply(entry, how) to match an entry (null: as generated / gone),
  // area() for the re-bake, cloneSpec() what a copy is made of.
  const groundOf = (x, y) => hAt(x, y);

  /// A thing drawn by its own group (lifted-out units, added buildings and pieces), about a pivot.
  function groupThing(group, pivot, z0, box, occ = []) {
    // box: oriented box at the build pose (world); occ: bake boxes at the build pose (world)
    const occ0 = occ.map((b) => ({ ...b, c: [...b.c], u: [...b.u] })), live = occ.map((b) => ({ ...b, c: [...b.c], u: [...b.u] }));
    P.occ.boxes.push(...live);
    group.traverse((o) => { if (o.isMesh && o.geometry.attributes.aBase && !o.geometry.userData.base0) o.geometry.userData.base0 = o.geometry.attributes.aBase.array.slice(); });
    layer.add(group);
    const T = { x: pivot[0], y: pivot[1], rot: 0, s: 1 };
    const tr = (c) => { const r = rot2([c[0] - pivot[0], c[1] - pivot[1]], T.rot); return [T.x + r[0] * T.s, T.y + r[1] * T.s]; };
    let zLast = z0;
    return {
      group,
      pose(x, y, rot, s, fx = {}) {
        Object.assign(T, { x, y, rot, s });
        const z = groundOf(x, y), sy = fx.sy ?? 1, sx = fx.sx ?? 1;
        group.position.set(x, z + (fx.lift || 0), -y); group.rotation.set(0, rot, 0); group.scale.set(s * sx, s * sy, s * sx);
        if (Math.abs(z - zLast) > 0.01) {   // damp at the wall feet follows the ground it now stands on
          zLast = z;
          group.traverse((o) => { const b0 = o.isMesh && o.geometry.userData.base0; if (!b0) return; const a = o.geometry.attributes.aBase; for (let i = 0; i < b0.length; i++) a.array[i] = b0[i] + (z - z0); a.needsUpdate = true; });
        }
        occ0.forEach((b, i) => { const L = live[i]; L.c = tr(b.c); L.u = rot2(b.u, rot); L.a = b.a * s; L.b = b.b * s; L.eave = z + (b.eave - z0) * s; L.ridge = z + (b.ridge - z0) * s; });
      },
      bounds() { const c = tr(box.c), z = groundOf(T.x, T.y); return { c, u: rot2(box.u, T.rot), a: box.a * T.s, b: box.b * T.s, z0: z + (box.z0 - z0) * T.s, z1: z + (box.z1 - z0) * T.s }; },
      dispose() {
        layer.remove(group);
        for (const L of live) { const i = P.occ.boxes.indexOf(L); if (i >= 0) P.occ.boxes.splice(i, 1); }
        group.traverse((o) => { if (o.isMesh && o.geometry.userData.own !== false) o.geometry.dispose(); });
      },
      T,
    };
  }

  // ---- generated units (houses, church, clutter) ----
  const merged = P.houses.group.children.filter((m) => m.isMesh && m.geometry.userData.unit && m.geometry.index);
  const unitTris = new Map(), unitBox = new Map();
  merged.forEach((m, mi) => {
    const g = m.geometry, idx = g.index.array, un = g.userData.unit, pos = g.attributes.position.array;
    m.userData.idx0 = idx.slice();
    for (let t = 0; t < idx.length / 3; t++) {
      const u = un[idx[3 * t]]; if (u < 0) continue;
      let L = unitTris.get(u); if (!L) unitTris.set(u, L = new Map());
      let a = L.get(mi); if (!a) L.set(mi, a = []); a.push(t);
      let b = unitBox.get(u); if (!b) unitBox.set(u, b = [1e9, 1e9, 1e9, -1e9, -1e9, -1e9]);
      for (let k = 0; k < 3; k++) { const v = idx[3 * t + k] * 3, x = pos[v], z = pos[v + 1], y = -pos[v + 2]; if (x < b[0]) b[0] = x; if (y < b[1]) b[1] = y; if (z < b[2]) b[2] = z; if (x > b[3]) b[3] = x; if (y > b[4]) b[4] = y; if (z > b[5]) b[5] = z; }
    }
  });
  const rects = P.houses.rects || [];
  function unitFrame(u) {
    const b = unitBox.get(u);
    if (u < CHURCH && rects[u]) { const r = rects[u]; return { c: [...r.c], u: [...r.u], a: r.a, b: r.b, z0: b[2], z1: b[5] }; }
    if (u === CHURCH && P.landmark) { const L = P.landmark; return { c: [(b[0] + b[3]) / 2, (b[1] + b[4]) / 2], u: [...L.u], a: Math.min(L.a, 26) + 3, b: Math.max(5.5, Math.min(L.b, 8)) + 3, z0: b[2], z1: b[5] }; }
    return { c: [(b[0] + b[3]) / 2, (b[1] + b[4]) / 2], u: [1, 0], a: Math.max(0.4, (b[3] - b[0]) / 2), b: Math.max(0.4, (b[4] - b[1]) / 2), z0: b[2], z1: Math.max(b[5], b[2] + 0.5) };
  }
  /// The triangles of a unit copied out of the merged meshes into meshes of its own, about pivot.
  function extract(u, pivot, z0) {
    const group = new THREE.Group(); group.name = "unit-" + u;
    for (const [mi, tris] of unitTris.get(u) || []) {
      const m = merged[mi], g = m.geometry, idx0 = m.userData.idx0, map = new Map(), names = Object.keys(g.attributes), out = {}, I = [];
      for (const n of names) out[n] = [];
      for (const t of tris) for (let k = 0; k < 3; k++) {
        const vi = idx0[3 * t + k]; let ni = map.get(vi);
        if (ni === undefined) { ni = map.size; map.set(vi, ni); for (const n of names) { const a = g.attributes[n]; for (let c = 0; c < a.itemSize; c++) out[n].push(a.array[vi * a.itemSize + c]); } }
        I.push(ni);
      }
      const ng = new THREE.BufferGeometry();
      for (const n of names) ng.setAttribute(n, new THREE.Float32BufferAttribute(out[n], g.attributes[n].itemSize));
      ng.setIndex(I); ng.translate(-pivot[0], -z0, pivot[1]); ng.computeBoundingSphere();
      const mesh = new THREE.Mesh(ng, m.material); mesh.castShadow = m.castShadow; mesh.receiveShadow = true; mesh.name = m.name; mesh.renderOrder = m.renderOrder;
      group.add(mesh);
    }
    return group;
  }
  function hideUnit(u, on) {
    for (const [mi, tris] of unitTris.get(u) || []) {
      const m = merged[mi], idx = m.geometry.index.array, idx0 = m.userData.idx0;
      let lo = Infinity, hi = -1;
      for (const t of tris) { if (on) { idx[3 * t + 1] = idx[3 * t + 2] = idx[3 * t]; } else { idx[3 * t + 1] = idx0[3 * t + 1]; idx[3 * t + 2] = idx0[3 * t + 2]; } if (t < lo) lo = t; if (t > hi) hi = t; }
      // send only the stretch of the index that changed (a unit's triangles lie together)
      const ix = m.geometry.index; ix.clearUpdateRanges(); ix.addUpdateRange(lo * 3, (hi - lo + 1) * 3); ix.needsUpdate = true;
    }
  }
  function unitHandle(u) {
    const F = unitFrame(u), pivot = [...F.c], z0 = groundOf(...pivot);
    // the bake's boxes for this unit, taken off the shared list while it is lifted out
    const inside = (b) => { const dx = b.c[0] - F.c[0], dy = b.c[1] - F.c[1], s = dx * F.u[0] + dy * F.u[1], t = -dx * F.u[1] + dy * F.u[0]; return Math.abs(s) < F.a + (u === CHURCH ? 2 : 0.3) && Math.abs(t) < F.b + (u === CHURCH ? 2 : 0.3); };
    const myOcc = u >= PIECE0 ? [] : P.occ.boxes.filter(inside);
    let thing = null, gone = false, occOut = false;
    const kind = u === CHURCH ? "church" : u >= PIECE0 ? pieceKind(u) : "house";
    const h = {
      id: "u" + u, kind, unit: u, mask: true,
      base: () => ({ x: pivot[0], y: pivot[1], rot: 0, s: 1 }),
      lift() {   // lift the unit out into its own meshes (once)
        if (thing) return thing;
        h.occOff();
        thing = groupThing(extract(u, pivot, z0), pivot, z0, F, myOcc);
        thing.pose(pivot[0], pivot[1], 0, 1);
        hideUnit(u, true);
        return thing;
      },
      occOff() { if (occOut) return; occOut = true; for (const b of myOcc) { const i = P.occ.boxes.indexOf(b); if (i >= 0) P.occ.boxes.splice(i, 1); } },
      drop() {   // back into the merged mesh as generated
        if (thing) { thing.dispose(); thing = null; }
        hideUnit(u, false);
        if (occOut) { occOut = false; P.occ.boxes.push(...myOcc); }
      },
      pose(x, y, rot, s, fx) { this.lift().pose(x, y, rot, s, fx); },
      bounds: () => (thing ? thing.bounds() : F),
      area() { const b = h.bounds(); return [b.c[0], b.c[1], Math.hypot(b.a, b.b) + 4]; },
      gone: () => gone,
      apply(e, how) {
        if (!e) { gone = false; h.drop(); return; }
        if (e.del) {
          gone = true;
          if (how === "anim" && (thing || unitTris.has(u))) { const t = h.lift(), T = { ...t.T }, b = t.bounds(); teardown(t, T, b); thing = null; hideUnit(u, true); }
          else { if (thing) { thing.dispose(); thing = null; } h.occOff(); hideUnit(u, true); }
          return;
        }
        gone = false; h.pose(e.x, e.y, e.rot, e.s);
      },
      cloneSpec: () => ({ type: "unit", u }),
      paint(B) { if (u >= PIECE0 || (!gone && !thing)) return; B.worn(F); },   // its old plot, trodden bare
    };
    return h;
  }
  /// What a piece of generated clutter is, from what it is made of and its size.
  function pieceKind(u) {
    const b = unitBox.get(u), L = unitTris.get(u) || new Map(), mats = new Set([...L.keys()].map((mi) => merged[mi].name));
    const w = Math.max(b[3] - b[0], b[4] - b[1]), hgt = b[5] - b[2];
    if (mats.has("house-oak") && hgt > 0.9 && w > 2) return "cart";
    if (mats.has("house-oak") && !mats.has("house-stone") && hgt > 0.35 && w < 3.2 && w > 1) return "woodpile";
    if (mats.has("house-oak") && !mats.has("house-stone") && w > 2) return "logs";
    if (mats.has("house-stone") && !mats.has("house-oak")) return "stones";
    if (mats.has("house-thatch") && mats.size <= 2) return "heap";
    return "piece";
  }
  /// A copy of the generated piece of this kind (the first one), if the town has one.
  function sourceUnit(kind) {
    for (const u of unitTris.keys()) if (u >= PIECE0 && pieceKind(u) === kind) return u;
    return -1;
  }

  // ---- teardown: squash down and spread, dust, then gone ----
  function teardown(thing, T, b) {
    dust(b.c[0], b.c[1], Math.min(7, Math.max(1.2, Math.hypot(b.a, b.b) * 0.7)), b.a * b.b > 30 ? 70 : 36);
    anim(0.3, (k) => { const e = k * k; thing.pose(T.x, T.y, T.rot, T.s, { sy: Math.max(0.001, 1 - e) * (1 + 0.12 * Math.sin(k * 9)), sx: 1 + 0.22 * e }); renderer.shadowMap.needsUpdate = true; }, () => thing.dispose());
  }
  function pop(h, e) {
    anim(0.5, (k) => { const s = Math.max(0.001, springIn(k)); h.pose(e.x, e.y, e.rot, e.s * s, { sy: squash(k) }); renderer.shadowMap.needsUpdate = true; }, () => h.pose(e.x, e.y, e.rot, e.s));
  }

  // ---- instanced pieces: generated and added trees, scanned props, bushes ----
  // item: the spot object the instanced builder keeps (x, y, ...); sets(): where it may be found.
  function instHandle(id, kind, item, sets, onPose = () => {}) {
    const find = () => { for (const st of sets()) { const L = st.items || st.list, i = L.indexOf(item); if (i >= 0) return [st, i]; } return [null, -1]; };
    const [st0, i0] = find();
    const M0 = st0 ? st0.mats4[i0].clone() : new THREE.Matrix4(), p0 = new THREE.Vector3(), q0 = new THREE.Quaternion(), s0 = new THREE.Vector3();
    M0.decompose(p0, q0, s0);
    const base = { x: item.x, y: item.y, z: hAt(item.x, item.y), h: item.h };
    const T = { x: base.x, y: base.y, rot: 0, s: 1 };
    let gone = false;
    const q = new THREE.Quaternion();
    const h = {
      id, kind, item,
      base: () => ({ x: base.x, y: base.y, rot: 0, s: 1 }),
      pose(x, y, rot, s, fx = {}) {
        Object.assign(T, { x, y, rot, s });
        const [st, i] = find(); if (!st) return;
        const z = hAt(x, y), lift = fx.lift || 0;
        item.x = x; item.y = y; if (item.z !== undefined && item.z !== null) item.z = z + (item.z0 ?? 0); if (base.h) item.h = base.h * s;
        q.setFromAxisAngle(Y, rot).multiply(q0);
        st.mats4[i].compose(new THREE.Vector3(x, z + (p0.y - base.z) * s + lift, -y), q, s0.clone().multiplyScalar(s * (fx.sx ?? 1)).setY(s0.y * s * (fx.sy ?? 1)));
        onPose(h, x, y, z, s);
      },
      hide() { const [st, i] = find(); gone = true; if (!st) return; item.x = 1e5; item.y = 1e5; st.mats4[i].setPosition(1e5, -1e4, 0); onPose(h, 1e5, 1e5, 0, 0); },
      bounds() { const r = base.h ? base.h * 0.3 * T.s : 0.45 * T.s, z = hAt(T.x, T.y); return { c: [T.x, T.y], u: [1, 0], a: r, b: r, z0: z, z1: z + (base.h ? base.h * T.s : 1.1 * T.s) }; },
      area() { return [T.x, T.y, (base.h || 2) * 0.6 + 4]; },
      gone: () => gone,
      apply(e, how) {
        if (!e) { gone = false; h.pose(base.x, base.y, 0, 1); return; }
        if (e.del) {
          if (how === "anim") { const T0 = { ...T }; dust(T0.x, T0.y, base.h ? base.h * 0.35 : 1, 30); anim(0.25, (k) => { h.pose(T0.x, T0.y, T0.rot, T0.s * Math.max(0.01, 1 - k * k)); world.update(camera, true); instDirty = true; }, () => h.hide()); }
          else h.hide();
          return;
        }
        gone = false; h.pose(e.x, e.y, e.rot, e.s);
      },
      cloneSpec: () => ({ type: "inst", kind, item: { ...item, x: base.x, y: base.y, h: base.h } }),
      T,
    };
    return h;
  }

  let placedTrees = null, placedProps = null;   // the added trees (and bushes) and props, each one instanced set
  const addedTrees = [], addedProps = [];
  // generated trees
  const treeSets = () => [...P.trees.sets, ...(placedTrees ? placedTrees.sets : [])];
  const crownOf = new Map();
  for (let i = 0; i < P.nearSpots; i++) crownOf.set(P.spots[i], P.occ.crowns[i]);
  const treePose = (h, x, y, z, s) => {
    const c = crownOf.get(h.item); if (!c) return; const t = h.item;
    if (s === 0) { c.r = 1e-3; return; }
    c.x = x; c.y = y; c.z = z + t.h * (t.wide ? 0.58 : 0.6); c.r = t.h * 0.42 * (t.wide || 1); c.h = t.h * 0.36;
  };
  for (let i = 0; i < P.nearSpots; i++) handles.set("t" + i, instHandle("t" + i, "tree", P.spots[i], treeSets, treePose));
  // generated scanned props
  const propKind = (st) => PROPS.find((k) => P.propArt && P.propArt[k] && P.propArt[k].geo === st.m.geometry) || "prop";
  for (const st of P.props.sets || []) { const k = propKind(st); st.list.forEach((p, i) => { if (p.z !== undefined && p.z !== null) p.z0 = p.z - hAt(p.x, p.y); handles.set(`p${k}:${i}`, instHandle(`p${k}:${i}`, k, p, () => P.props.sets || [])); }); }
  for (const u of unitTris.keys()) handles.set("u" + u, unitHandle(u));

  // ---- added pieces ----
  function rebuildInst(which) {
    if (which === "tree") {
      if (placedTrees) { layer.remove(placedTrees.group); placedTrees.group.traverse((o) => { if (o.isInstancedMesh) { o.dispose(); for (const v of Object.values(o.material.uniforms || {})) if (v.value && v.value.isRenderTargetTexture) v.value.dispose(); } }); }
      // with the renderer, so far off they hand over to their impostor as the town's own trees do
      placedTrees = addedTrees.length ? buildTrees(P.treeArt, addedTrees, U, { phone: P.phone, renderer: P.renderer }) : null;
      if (placedTrees) layer.add(placedTrees.group);
    } else {
      if (placedProps) { layer.remove(placedProps.group); placedProps.group.traverse((o) => o.isInstancedMesh && o.dispose()); }
      placedProps = addedProps.length ? buildProps({ art: P.propArt, doors: [], hAt, blocked: () => false, extra: addedProps }) : null;
      if (placedProps) layer.add(placedProps.group);
    }
    instDirty = true;
    // a rebuild lays each piece out from its spot; turn and size them as they were
    for (const h of handles.values()) if (h.added && h.inst === which && h.T) h.pose(h.T.x, h.T.y, h.T.rot, h.T.s);
  }
  /// A handle for an added piece, made from its entry.
  function addedHandle(id, e) {
    const seed = +(id.slice(1)) || 1;
    let spec = { type: "kind", kind: e.kind };
    if (e.kind === "clone") { const src = handleFor(e.src); spec = src ? src.cloneSpec() : null; if (!spec) return null; }
    // instanced kinds
    const instKind = spec.type === "inst" ? spec.kind : PROPS.includes(spec.kind) ? spec.kind : TREES[spec.kind] ? "tree" : null;
    if (instKind) {
      const x = e.x, y = e.y; let item, arr, which;
      if (instKind === "tree") { const src = spec.item; const [k, hh, wd] = src ? [src.kind, src.h, src.wide || 1] : TREES[spec.kind]; item = { x, y, z: hAt(x, y), h: hh * (0.92 + 0.16 * hash(seed)), kind: k, wide: wd, rot: hash(seed * 3.3) * 6.283 }; arr = addedTrees; which = "tree"; }
      else { const src = spec.item; item = { k: instKind, x, y, rot: src ? src.rot : hash(seed) * 6.28, s: src ? src.s : 0.95 + 0.1 * hash(seed) }; arr = addedProps; which = "prop"; }
      arr.push(item); rebuildInst(which);
      const sets = () => (which === "tree" ? (placedTrees ? placedTrees.sets : []) : (placedProps ? placedProps.sets : []));
      let crown = null;
      if (which === "tree") { crown = { x, y, z: 0, r: 1e-3, h: 1 }; P.occ.crowns.push(crown); crownOf.set(item, crown); }
      const h = instHandle(id, instKind, item, sets, which === "tree" ? treePose : undefined);
      h.added = true; h.inst = which;
      const baseApply = h.apply;
      h.apply = (en, how) => {
        if (!en || en.del) {
          handles.delete(id);
          const finishRemove = () => { const i = arr.indexOf(item); if (i >= 0) arr.splice(i, 1); if (crown) { const j = P.occ.crowns.indexOf(crown); if (j >= 0) P.occ.crowns.splice(j, 1); } rebuildInst(which); };
          if (how === "anim") baseApply({ del: true }, "anim");
          if (how === "anim" && !shot) setTimeout(finishRemove, 300); else finishRemove();
          return;
        }
        baseApply(en, how);
      };
      h.base = () => ({ x, y, rot: 0, s: 1 });
      h.cloneSpec = () => ({ type: "inst", kind: instKind, item: { ...item } });
      return h;
    }
    // group kinds
    let built = null, pivot = [e.x, e.y], line = null;
    const mats = P.houses.mats, z0 = hAt(e.x, e.y);
    if (spec.type === "unit") {
      const F = unitFrame(spec.u), pv = [...F.c], zz = groundOf(...pv);
      const g = extract(spec.u, pv, zz);
      built = { group: g, box: { ...F, c: [e.x, e.y], z0: z0 + (F.z0 - zz), z1: z0 + (F.z1 - zz) }, occ: [] };
      // the copy's bake boxes: the source's, moved to the copy
      const src = handles.get("u" + spec.u);
      if (src && spec.u < PIECE0) { const F2 = unitFrame(spec.u); built.occ = P.occ.boxes.filter((b) => Math.hypot(b.c[0] - F2.c[0], b.c[1] - F2.c[1]) < Math.hypot(F2.a, F2.b) + 1).map((b) => ({ ...b, c: [b.c[0] - F2.c[0] + e.x, b.c[1] - F2.c[1] + e.y], eave: b.eave - zz + z0, ridge: b.ridge - zz + z0 })); }
    } else if (HOUSES[spec.kind] || spec.kind === "church") {
      const H = HOUSES[spec.kind];
      let res;
      if (H) {
        const ring = [[-H.L / 2, -H.W / 2], [H.L / 2, -H.W / 2], [H.L / 2, H.W / 2], [-H.L / 2, H.W / 2]].map(([a, b]) => [e.x + a, e.y + b]);
        res = buildHouses({ walls: [{ p: ring, h: H.h, g: 5000 + seed * 7, kind: H.kind, roof: H.roof }], roofs: [], hAt, art: P.art, phone: P.phone, U, onRoad: () => true, onHouse: () => false });
      } else res = buildHouses({ walls: [], roofs: [], hAt, art: P.art, phone: P.phone, U, onRoad: () => true, onHouse: () => false, landmark: { c: [e.x, e.y], u: [1, 0], a: 15, b: 6.5, block: -7 } });
      const H2 = H || { L: 36, W: 18 };
      let zmax = z0 + 6; res.group.traverse((o) => { if (o.isMesh) { o.geometry.computeBoundingBox(); zmax = Math.max(zmax, o.geometry.boundingBox.max.y); o.geometry.translate(-e.x, -z0, e.y); } });
      built = { group: res.group, box: { c: [e.x, e.y], u: [1, 0], a: H2.L / 2 + 0.3, b: H2.W / 2 + 0.3, z0, z1: zmax }, occ: res.occBoxes };
      P.stamp(e.x, e.y, Math.hypot(H2.L, H2.W) * 0.5 + 1, zmax + 1.5);
    } else if (LINE.has(spec.kind)) {
      line = e.p.map((q) => [...q]);
      let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const [x, y] of line) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
      const c = [line.reduce((s, q) => s + q[0], 0) / line.length, line.reduce((s, q) => s + q[1], 0) / line.length];
      pivot = c;
      const box = { c: [(x0 + x1) / 2, (y0 + y1) / 2], u: [1, 0], a: (x1 - x0) / 2 + 1.2, b: (y1 - y0) / 2 + 1.2, z0: hAt(...c), z1: hAt(...c) + 2.5 };
      if (spec.kind === "palisade") { const r = G.palisade(line, { hAt, mats, seed }); built = { group: r.group, box, occ: r.occ }; }
      else if (spec.kind === "stonewall") { const r = G.stoneWall(line, { hAt, mats, seed }); built = { group: r.group, box, occ: r.occ }; }
      else if (spec.kind === "stream") { const r = G.stream(line, { U, hAt }); built = { group: r.group, box: { ...box, z1: box.z0 + 0.3 }, occ: [] }; }
      else built = { group: new THREE.Group(), box: { ...box, z1: box.z0 + 0.2 }, occ: [] };   // a lane: ground only
    } else {
      const f = { gate: G.gate, jail: G.jail, bridge: G.bridge, rock: G.rock, pond: G.pond, cart: G.cart, woodpile: G.woodpile, logs: G.logStack }[spec.kind];
      if (!f) return null;
      // clutter kinds the town has made: a copy of the town's own
      const su = ["cart", "woodpile", "logs"].includes(spec.kind) ? sourceUnit(spec.kind) : -1;
      if (su >= 0) {
        const F = unitFrame(su), pv = [...F.c], zz = groundOf(...pv), g = extract(su, pv, zz);
        built = { group: g, box: { ...F, c: [e.x, e.y], z0, z1: z0 + (F.z1 - F.z0) }, occ: [] };
        g.traverse((o) => { if (o.isMesh) { const b0 = o.geometry.attributes.aBase; if (b0) for (let i = 0; i < b0.count; i++) b0.array[i] += 0; } });
      } else {
        const r = f({ mats, U, seed });
        r.group.traverse((o) => { if (o.isMesh && o.geometry.attributes.aBase) { const a = o.geometry.attributes.aBase; for (let i = 0; i < a.count; i++) a.array[i] = a.array[i] < -1e3 ? a.array[i] : a.array[i] + z0; } });
        const rr = r.r || 1.5;
        built = { group: r.group, box: { c: [e.x, e.y], u: [1, 0], a: spec.kind === "bridge" ? rr : rr * 0.8, b: spec.kind === "bridge" ? 1.8 : rr * 0.8, z0, z1: z0 + r.h }, occ: (r.occ || []).map((b) => ({ ...b, c: [b.c[0] + e.x, b.c[1] + e.y], eave: b.eave + z0, ridge: b.ridge + z0 })), outline: r.outline };
      }
    }
    const thing = groupThing(built.group, pivot, z0, built.box, built.occ);
    let gone = false;
    const h = {
      id, kind: spec.type === "unit" ? (spec.u === CHURCH ? "church" : spec.u >= PIECE0 ? pieceKind(spec.u) : "house") : spec.kind, added: true, mask: ["lane", "stream", "pond"].includes(spec.kind), line,
      base: () => ({ x: pivot[0], y: pivot[1], rot: 0, s: 1 }),
      pose: (x, y, rot, s, fx) => thing.pose(x, y, rot, s, fx),
      bounds: () => thing.bounds(),
      area() { const b = thing.bounds(); return [b.c[0], b.c[1], Math.hypot(b.a, b.b) + 4]; },
      gone: () => gone,
      apply(en, how) {
        if (!en || en.del) {
          gone = true; handles.delete(id);
          if (how === "anim" && spec.kind !== "lane") teardown(thing, { ...thing.T }, thing.bounds()); else thing.dispose();
          return;
        }
        gone = false;
        if (how === "pop" && spec.kind !== "lane") { thing.pose(en.x, en.y, en.rot, en.s * 0.001); pop(h, en); } else thing.pose(en.x, en.y, en.rot, en.s);
      },
      cloneSpec: () => (spec.type === "unit" ? spec : { type: "kind", kind: spec.kind, p: line }),
      /// the line as it now lies (moved, turned, resized with the piece)
      path() { const T = thing.T; return line.map(([x, y]) => { const r = rot2([x - pivot[0], y - pivot[1]], T.rot); return [T.x + r[0] * T.s, T.y + r[1] * T.s]; }); },
      outline() { const T = thing.T; return (built.outline || []).map(([x, y]) => { const r = rot2([x, y], T.rot); return [T.x + r[0] * T.s, T.y + r[1] * T.s]; }); },
      paint(B) {
        if (gone) return;
        if (spec.kind === "lane") B.lane(h.path(), 2.2 * thing.T.s);
        else if (spec.kind === "stream") B.bank(h.path(), 4.2 * thing.T.s);
        else if (spec.kind === "pond") B.shore(h.outline());
      },
      T: thing.T,
    };
    return h;
  }
  function handleFor(id, e) {
    let h = handles.get(id);
    if (!h && e && e.added && !e.del) { h = addedHandle(id, e); if (h) handles.set(id, h); }
    return h || null;
  }

  // ================================================================ ground masks
  const gA = P.ground.maskA, gB = P.ground.maskB, GR = P.groundR;
  const cA = gA.image, cB = gB.image, xA = cA.getContext("2d"), xB = cB.getContext("2d");
  const origA = xA.getImageData(0, 0, cA.width, cA.height), origB = xB.getImageData(0, 0, cB.width, cB.height);
  const NA = cA.width, ca = NA / (2 * GR), NB = cB.width, pb = NB / (2 * GR);
  const toB = (x, y) => [(x + GR) * pb, (GR - y) * pb];
  function paintMasks() {
    const work = new ImageData(new Uint8ClampedArray(origA.data), NA, NA);
    xB.putImageData(origB, 0, 0);
    const B = {
      lane(p, hw) {   // merge a lane into the distance field, as ground.js does
        const D = work.data, DMAX = 12;
        for (let k = 1; k < p.length; k++) {
          const [ax, ay] = p[k - 1], [bx, by] = p[k];
          const i0 = Math.max(0, Math.floor((Math.min(ax, bx) - DMAX + GR) * ca)), i1 = Math.min(NA - 1, Math.ceil((Math.max(ax, bx) + DMAX + GR) * ca));
          const j0 = Math.max(0, Math.floor((GR - Math.max(ay, by) - DMAX) * ca)), j1 = Math.min(NA - 1, Math.ceil((GR - Math.min(ay, by) + DMAX) * ca));
          for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
            const d = segDist(i / ca - GR, GR - j / ca, ax, ay, bx, by), o = 4 * (j * NA + i), d0 = D[o] / 255 * DMAX, h0 = D[o + 1] / 255 * 6;
            if (d - hw < d0 - h0) { D[o] = Math.round(Math.min(DMAX, d) / DMAX * 255); D[o + 1] = Math.round(hw / 6 * 255); }
          }
        }
        // trodden mud along it
        stroke(p, hw * 2 + 3, "rgba(255,0,0,0.55)", 1.5);
      },
      bank(p, w) { stroke(p, w + 5, "rgba(255,0,0,0.85)", 1.8); xB.globalCompositeOperation = "lighter"; stroke(p, w + 2, "rgba(0,150,0,1)", 1.0); xB.globalCompositeOperation = "source-over"; },
      shore(o) { if (!o.length) return; poly(o, 1.18, "rgba(255,0,0,0.9)", 1.8); xB.globalCompositeOperation = "lighter"; poly(o, 1.06, "rgba(0,150,0,1)", 0.8); xB.globalCompositeOperation = "source-over"; },
      worn(F) {   // a torn-down house: its plot trodden and dark, rubble-stained
        const v = [-F.u[1], F.u[0]], cs = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => [F.c[0] + F.u[0] * F.a * i + v[0] * F.b * j, F.c[1] + F.u[1] * F.a * i + v[1] * F.b * j]);
        poly(cs, 1.15, "rgba(255,0,0,1)", 1.2); xB.globalCompositeOperation = "lighter"; poly(cs, 0.9, "rgba(0,90,0,1)", 1.5); xB.globalCompositeOperation = "source-over";
      },
    };
    function stroke(p, w, style, blur) {
      xB.save(); xB.filter = `blur(${blur * pb}px)`; xB.strokeStyle = style; xB.lineWidth = w * pb; xB.lineJoin = xB.lineCap = "round"; xB.beginPath();
      p.forEach(([x, y], i) => { const [a, b] = toB(x, y); if (i) xB.lineTo(a, b); else xB.moveTo(a, b); }); xB.stroke(); xB.restore();
    }
    function poly(o, k, style, blur) {
      let cx = 0, cy = 0; for (const [x, y] of o) { cx += x; cy += y; } cx /= o.length; cy /= o.length;
      xB.save(); xB.filter = `blur(${blur * pb}px)`; xB.fillStyle = style; xB.beginPath();
      o.forEach(([x, y], i) => { const [a, b] = toB(cx + (x - cx) * k, cy + (y - cy) * k); if (i) xB.lineTo(a, b); else xB.moveTo(a, b); }); xB.closePath(); xB.fill(); xB.restore();
    }
    for (const h of handles.values()) if (h.paint) h.paint(B);
    xA.putImageData(work, 0, 0);
    gA.needsUpdate = true; gB.needsUpdate = true;
  }

  // ================================================================ the list and the scene
  // the light is re-traced a moment after the change (so a drop's bounce is not held up by it)
  let lastBake = null, bakeTimer = null, bakeAreas = [];
  function bakeNow() {
    clearTimeout(bakeTimer); bakeTimer = null;
    const areas = bakeAreas; bakeAreas = [];
    if (!world.bake || !areas.length) return;
    let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    for (const [x, y, r] of areas) { if (Math.abs(x) > 1e4) continue; x0 = Math.min(x0, x - r); y0 = Math.min(y0, y - r); x1 = Math.max(x1, x + r); y1 = Math.max(y1, y + r); }
    if (x0 < x1) lastBake = { ...world.bake.rebake((x0 + x1) / 2, (y0 + y1) / 2, Math.max(x1 - x0, y1 - y0) / 2), at: [(x0 + x1) / 2, (y0 + y1) / 2] };
  }
  function settle(areas, masks) {
    if (masks) paintMasks();
    bakeAreas.push(...areas);
    if (shot) bakeNow(); else { clearTimeout(bakeTimer); bakeTimer = setTimeout(bakeNow, 420); }
    renderer.shadowMap.needsUpdate = true;
    world.update(camera, true); instDirty = true;
  }
  function reconcile(how = null) {
    const st = derive(list), ids = new Set([...applied.keys(), ...st.keys()]), areas = [];
    let masks = false;
    // added pieces after the generated ones, in list order, so a copy finds its source first
    for (const id of ids) {
      const e = st.get(id) || null, k = e ? JSON.stringify(e) : null;
      if (k === (applied.get(id) ?? null)) continue;
      const before = applied.has(id);
      const h = handleFor(id, e);
      if (!h) { if (k) applied.set(id, k); else applied.delete(id); continue; }
      if (!e && !before) continue;
      areas.push(h.area());
      const fresh = e && e.added && !before;
      h.apply(e, how === "anim" ? (fresh ? "pop" : e && !e.del ? null : "anim") : null);
      if (e && !e.del) areas.push(h.area());
      if (h.mask || (h.unit !== undefined && h.unit < PIECE0)) masks = true;
      if (k) applied.set(id, k); else applied.delete(id);
    }
    settle(areas, masks);
    if (sel && (!handles.has(sel) || handles.get(sel).gone())) select(null);
    onState(state());
  }
  function commit(e, how = "anim") {
    if (!valid(e)) return false;
    list.push(e); redo = [];
    reconcile(how); save(key, list);
    return true;
  }
  const poseOf = (id) => { const h = handles.get(id); if (!h) return null; const e = derive(list).get(id); return e && !e.del && e.x !== undefined ? { x: e.x, y: e.y, rot: e.rot, s: e.s } : h.base(); };
  const r3 = (v) => Math.round(v * 1000) / 1000;

  // ================================================================ picking
  const ray = new THREE.Raycaster();
  function rayAt(sx, sy) {
    const r = canvas.getBoundingClientRect();
    ray.setFromCamera(new THREE.Vector2(((sx - r.left) / r.width) * 2 - 1, -((sy - r.top) / r.height) * 2 + 1), camera);
    const o = ray.ray.origin, d = ray.ray.direction;
    return { o: [o.x, -o.z, o.y], d: [d.x, -d.z, d.y] };
  }
  function groundHit(sx, sy, z) {
    const { o, d } = rayAt(sx, sy); const zz = z ?? hAt(view().x, view().y);
    if (d[2] > -1e-4) return null; const t = (zz - o[2]) / d[2]; if (t < 0) return null;
    let x = o[0] + d[0] * t, y = o[1] + d[1] * t;
    // one refinement on the real ground
    if (z === undefined) { const z2 = hAt(x, y), t2 = (z2 - o[2]) / d[2]; x = o[0] + d[0] * t2; y = o[1] + d[1] * t2; }
    return [x, y];
  }
  function pick(sx, sy) {
    const { o, d } = rayAt(sx, sy); let best = null;
    for (const h of handles.values()) {
      if (h.gone()) continue;
      if (h.kind === "lane") continue;
      const b = h.bounds(), t = rayBox(o, d, b);
      // small things in front of or against a house win over it
      const sc = t === null ? null : t - (h.unit === undefined || h.unit >= PIECE0 ? 1.5 : 0);
      if (sc !== null && (!best || sc < best.t)) best = { t: sc, id: h.id };
    }
    // lanes: under the finger on the ground
    const g = groundHit(sx, sy);
    if (g) for (const h of handles.values()) {
      if (h.kind !== "lane" || h.gone()) continue;
      const p = h.path(); let dm = 1e9; for (let k = 1; k < p.length; k++) dm = Math.min(dm, segDist(g[0], g[1], ...p[k - 1], ...p[k]));
      const t = Math.hypot(g[0] - o[0], g[1] - o[1], hAt(...g) - o[2]);
      if (dm < 2.6 * h.T.s && (!best || t < best.t)) best = { t, id: h.id };
    }
    return best ? best.id : null;
  }

  // ================================================================ selection ring
  const ringMat = new THREE.MeshBasicMaterial({ color: 0xf0c86a, transparent: true, opacity: 0.9, depthTest: false, depthWrite: false });
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.94, 1, 72).rotateX(-Math.PI / 2), ringMat);
  ring.renderOrder = 999; ring.visible = false; ring.frustumCulled = false; layer.add(ring);
  const ringR = (b) => Math.max(1.2, Math.hypot(b.a, b.b) + 0.6);
  function select(id) {
    sel = id && handles.has(id) ? id : null;
    ring.visible = !!sel;
    onState(state());
  }

  // ================================================================ touch: holding, twisting, drawing
  const held = new Map();   // pointerId -> { x, y }
  let hold = null;          // { id, start pose, grab offset, two-finger start }
  let stroke = null;        // { kind, pts, mesh }
  let tapAt = null;
  const strokeMat = new THREE.MeshBasicMaterial({ color: 0xf0c86a, transparent: true, opacity: 0.55, depthTest: false, depthWrite: false });
  function strokeMesh(pts, w) {
    const P3 = [], I = [];
    pts.forEach(([x, y], i) => {
      const a = pts[Math.min(pts.length - 1, i + 1)], b = pts[Math.max(0, i - 1)], dx = a[0] - b[0], dy = a[1] - b[1], L = Math.hypot(dx, dy) || 1, nx = -dy / L * w / 2, ny = dx / L * w / 2;
      P3.push(x + nx, hAt(x, y) + 0.15, -(y + ny), x - nx, hAt(x, y) + 0.15, -(y - ny));
      if (i) { const o = (i - 1) * 2; I.push(o, o + 2, o + 1, o + 1, o + 2, o + 3); }
    });
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P3, 3)); g.setIndex(I);
    return g;
  }
  const strokeW = { palisade: 0.6, stonewall: 0.9, lane: 4.4, stream: 4.2 };
  const busy = () => !active || (street && street.active());
  function down(e) {
    if (busy()) return;
    held.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (armed && LINE.has(armed) && held.size === 1) {
      e.stopImmediatePropagation(); try { canvas.setPointerCapture(e.pointerId); } catch { /* */ }
      const g = groundHit(e.clientX, e.clientY);
      stroke = { kind: armed, pts: g ? [g] : [], pid: e.pointerId, mesh: null };
      return;
    }
    if (stroke) { e.stopImmediatePropagation(); return; }
    if (hold && held.size === 2) {   // a second finger on a held piece: twist and pinch it
      e.stopImmediatePropagation(); try { canvas.setPointerCapture(e.pointerId); } catch { /* */ }
      const [a, b] = [...held.values()];
      hold.two = { ang: Math.atan2(b.y - a.y, b.x - a.x), d: Math.hypot(b.x - a.x, b.y - a.y), rot: hold.cur.rot, s: hold.cur.s };
      return;
    }
    if (sel && held.size === 1 && pick(e.clientX, e.clientY) === sel) {
      e.stopImmediatePropagation(); try { canvas.setPointerCapture(e.pointerId); } catch { /* */ }
      const p = poseOf(sel), z = hAt(p.x, p.y), g = groundHit(e.clientX, e.clientY, z) || [p.x, p.y];
      hold = { id: sel, pid: e.pointerId, start: { ...p }, cur: { ...p }, off: [p.x - g[0], p.y - g[1]], z, moved: false, lift: 0 };
      const h = handles.get(sel);
      anim(0.14, (k) => { if (!hold || hold.id !== h.id) return; hold.lift = k; h.pose(hold.cur.x, hold.cur.y, hold.cur.rot, hold.cur.s * (1 + 0.1 * k), { lift: liftOf(h) * k }); renderer.shadowMap.needsUpdate = true; world.update(camera, true); instDirty = true; });
      return;
    }
    tapAt = held.size === 1 ? { x: e.clientX, y: e.clientY, t: e.timeStamp, id: e.pointerId } : null;
  }
  const liftOf = (h) => { const b = h.bounds(); return Math.min(1.6, 0.4 + Math.hypot(b.a, b.b) * 0.08); };
  function move(e) {
    const p = held.get(e.pointerId); if (!p) return;
    p.x = e.clientX; p.y = e.clientY;
    if (stroke && e.pointerId === stroke.pid) {
      e.stopImmediatePropagation();
      const g = groundHit(e.clientX, e.clientY); if (!g) return;
      const last = stroke.pts[stroke.pts.length - 1];
      if (!last || Math.hypot(g[0] - last[0], g[1] - last[1]) > 0.9) {
        stroke.pts.push(g);
        if (stroke.pts.length > 1) { if (stroke.mesh) { stroke.mesh.geometry.dispose(); stroke.mesh.geometry = strokeMesh(stroke.pts, strokeW[stroke.kind]); } else { stroke.mesh = new THREE.Mesh(strokeMesh(stroke.pts, strokeW[stroke.kind]), strokeMat); stroke.mesh.renderOrder = 998; stroke.mesh.frustumCulled = false; layer.add(stroke.mesh); } }
      }
      return;
    }
    if (!hold || !held.has(hold.pid)) return;
    e.stopImmediatePropagation();
    const h = handles.get(hold.id);
    if (hold.two && held.size >= 2) {
      const [a, b] = [...held.values()];
      const ang = Math.atan2(b.y - a.y, b.x - a.x), d = Math.hypot(b.x - a.x, b.y - a.y);
      hold.cur.rot = hold.two.rot - wrap(ang - hold.two.ang);
      hold.cur.s = Math.min(3, Math.max(0.35, hold.two.s * d / Math.max(20, hold.two.d)));
      hold.moved = true;
    } else if (e.pointerId === hold.pid) {
      const g = groundHit(e.clientX, e.clientY, hold.z); if (!g) return;
      const nx = g[0] + hold.off[0], ny = g[1] + hold.off[1];
      if (Math.hypot(nx - hold.start.x, ny - hold.start.y) > 0.05) hold.moved = true;
      hold.cur.x = nx; hold.cur.y = ny;
    }
    h.pose(hold.cur.x, hold.cur.y, hold.cur.rot, hold.cur.s * (1 + 0.1 * hold.lift), { lift: liftOf(h) * hold.lift });
    renderer.shadowMap.needsUpdate = true; world.update(camera, true); instDirty = true;
  }
  function up(e) {
    const p = held.get(e.pointerId); held.delete(e.pointerId);
    if (stroke && e.pointerId === stroke.pid) {
      e.stopImmediatePropagation();
      const s = stroke; stroke = null;
      if (s.mesh) { layer.remove(s.mesh); s.mesh.geometry.dispose(); }
      if (s.pts.length >= 2) drawLine(s.kind, s.pts);
      return;
    }
    if (hold && (e.pointerId === hold.pid || hold.two)) {
      e.stopImmediatePropagation();
      if (hold.two && held.size) { hold.two = null; if (e.pointerId === hold.pid) hold.pid = [...held.keys()][0]; const g = groundHit(...Object.values(held.get(hold.pid)), hold.z); if (g) hold.off = [hold.cur.x - g[0], hold.cur.y - g[1]]; return; }
      const H = hold; hold = null;
      const h = handles.get(H.id), c = H.cur, L = liftOf(h);
      // drop with a quick settle: down, squash, bounce
      anim(0.32, (k) => { const fall = Math.max(0, 1 - k * 3.2); h.pose(c.x, c.y, c.rot, c.s * (1 + 0.1 * fall), { lift: L * fall * fall, sy: k > 0.3 ? squash((k - 0.3) / 0.7 * 0.6) : 1 }); renderer.shadowMap.needsUpdate = true; world.update(camera, true); instDirty = true; }, () => h.pose(c.x, c.y, c.rot, c.s));
      if (H.moved) commit({ op: "set", id: H.id, x: r3(c.x), y: r3(c.y), rot: r3(c.rot), s: r3(c.s) }, null);
      return;
    }
    // a tap: choose what is under it, or let go of the choice
    if (tapAt && p && e.pointerId === tapAt.id && e.timeStamp - tapAt.t < 350 && Math.hypot(p.x - tapAt.x, p.y - tapAt.y) < 12 && !busy()) {
      const id = pick(p.x, p.y);
      select(id);
    }
    tapAt = null;
  }
  canvas.addEventListener("pointerdown", down, { capture: true });
  canvas.addEventListener("pointermove", move, { capture: true });
  canvas.addEventListener("pointerup", up, { capture: true });
  canvas.addEventListener("pointercancel", up, { capture: true });

  // ================================================================ actions
  function centre() { const r = canvas.getBoundingClientRect(); return groundHit(r.left + r.width / 2, r.top + r.height * 0.55) || [view().x, view().y]; }
  function facing() { return -view().heading * Math.PI / 180; }
  function place(kind, x, y, rot, s = 1) {
    if (LINE.has(kind)) return null;
    const c = x === undefined ? centre() : [x, y], id = nextId(list);
    if (!commit({ op: "add", id, kind, x: r3(c[0]), y: r3(c[1]), rot: r3(rot ?? facing()), s })) return null;
    select(id); return id;
  }
  function drawLine(kind, pts) {
    const p = pts.map(([x, y]) => [r3(x), r3(y)]), id = nextId(list);
    const c = [p.reduce((s, q) => s + q[0], 0) / p.length, p.reduce((s, q) => s + q[1], 0) / p.length];
    if (!commit({ op: "add", id, kind, p, x: r3(c[0]), y: r3(c[1]), rot: 0, s: 1 })) return null;
    select(id); return id;
  }
  function setPose(id, v) {
    const p = poseOf(id); if (!p) return false;
    return commit({ op: "set", id, x: r3(v.x ?? p.x), y: r3(v.y ?? p.y), rot: r3(v.rot ?? p.rot), s: r3(v.s ?? p.s) }, null);
  }
  function duplicate(id = sel) {
    const h = handles.get(id); if (!h) return null;
    const p = poseOf(id), b = h.bounds(), d = Math.max(2, b.a * 2 + 1), hd = view().heading * Math.PI / 180;
    // beside it, to the right as seen
    const x = p.x + Math.cos(hd) * d, y = p.y - Math.sin(hd) * d, nid = nextId(list);
    const e = derive(list).get(id);
    const add = e && e.added && e.kind !== "clone" ? { op: "add", id: nid, kind: e.kind, p: e.p ? e.p.map(([a, c]) => [r3(a + x - p.x), r3(c + y - p.y)]) : undefined, x: r3(x), y: r3(y), rot: p.rot, s: p.s }
      : { op: "add", id: nid, kind: "clone", src: e && e.kind === "clone" ? e.src : id, x: r3(x), y: r3(y), rot: p.rot, s: p.s };
    if (!add.p) delete add.p;
    if (!commit(add)) return null;
    select(nid); return nid;
  }
  function tearDown(id = sel) { if (!id || !handles.has(id)) return false; const ok = commit({ op: "del", id }); select(null); return ok; }
  function undo() { if (!list.length) return false; redo.push(list.pop()); reconcile("anim"); save(key, list); return true; }
  function again() { if (!redo.length) return false; list.push(redo.pop()); reconcile("anim"); save(key, list); return true; }
  function applyEdits(L, how = null) { list = (L || []).filter(valid).map((e) => JSON.parse(JSON.stringify(e))); redo = []; reconcile(how); save(key, list); return list.length; }
  function reset() { select(null); applyEdits([], "anim"); return true; }

  // ================================================================ each frame
  let instDirty = true;
  function step() {
    const t = clock();
    // the added trees, props and bushes are drawn by their own instanced sets: keep them in view
    for (const p of [placedTrees, placedProps]) if (p && p.update) p.update(camera, instDirty);
    instDirty = false;
    for (let i = anims.length - 1; i >= 0; i--) {
      const a = anims[i], k = Math.min(1, (t - a.t0) / a.d);
      a.f(k);
      if (k >= 1) { anims.splice(i, 1); if (a.done) a.done(); }
    }
    if (anims.length) { world.update(camera, true); instDirty = true; }
    let knobs = null;
    if (sel && handles.has(sel)) {
      const h = handles.get(sel), b = h.bounds(), r = ringR(b), z = hAt(b.c[0], b.c[1]) + 0.12, p = hold ? hold.cur : poseOf(sel);
      ring.position.set(b.c[0], z, -b.c[1]); ring.scale.setScalar(r);
      ringMat.opacity = 0.65 + 0.25 * Math.sin(t * 5);
      const scr = screenOf;
      const a1 = (p ? p.rot : 0) + Math.PI / 2, a2 = (p ? p.rot : 0) - Math.PI / 4;
      knobs = { centre: scr(b.c[0], b.c[1]), rot: scr(b.c[0] + Math.cos(a1) * r, b.c[1] + Math.sin(a1) * r), size: scr(b.c[0] + Math.cos(a2) * r, b.c[1] + Math.sin(a2) * r) };
    }
    return knobs;
  }

  function screenOf(x, y) { const v = new THREE.Vector3(x, hAt(x, y) + 0.12, -y).project(camera), R = canvas.getBoundingClientRect(); return v.z > 1 ? null : [R.left + (v.x + 1) / 2 * R.width, R.top + (1 - v.y) / 2 * R.height]; }
  /// Knob drags from the UI: kind "rot" or "size", a screen point; start / move / end.
  let knob = null;
  function knobDrag(kind, phase, sx, sy) {
    if (!sel) return;
    const h = handles.get(sel);
    if (phase === "start") {
      const p = poseOf(sel), b = h.bounds(), ce = screenOf(b.c[0], b.c[1]) || [sx, sy];
      knob = { kind, p: { ...p }, cur: { ...p }, c: ce, a0: Math.atan2(sy - ce[1], sx - ce[0]), d0: Math.max(10, Math.hypot(sx - ce[0], sy - ce[1])), b };
      return;
    }
    if (!knob) return;
    if (phase === "move") {
      if (kind === "rot") knob.cur.rot = knob.p.rot - wrap(Math.atan2(sy - knob.c[1], sx - knob.c[0]) - knob.a0);
      else knob.cur.s = Math.min(3, Math.max(0.35, knob.p.s * Math.hypot(sx - knob.c[0], sy - knob.c[1]) / knob.d0));
      h.pose(knob.cur.x, knob.cur.y, knob.cur.rot, knob.cur.s); renderer.shadowMap.needsUpdate = true; world.update(camera, true); instDirty = true;
    } else { const c = knob.cur; knob = null; commit({ op: "set", id: sel, x: r3(c.x), y: r3(c.y), rot: r3(c.rot), s: r3(c.s) }, null); }
  }

  function state() {
    const h = sel && handles.get(sel);
    return { active, armed, sel, selKind: h ? h.kind : null, added: h ? !!h.added : false, undo: list.length > 0, redo: redo.length > 0, edits: list.length };
  }

  // restore the territory as it was left
  const saved = load(key);
  if (saved.length) { list = saved; reconcile(null); }

  return {
    step, knobDrag, state,
    setActive(on) { active = !!on; if (!active) { select(null); armed = null; } onState(state()); },
    arm(kind) { armed = kind && LINE.has(kind) ? kind : null; onState(state()); },
    isLine: (kind) => LINE.has(kind),
    place, drawLine, duplicate, tearDown, undo, redo: again, reset, select, setPose,
    edits: () => JSON.parse(JSON.stringify(list)),
    applyEdits,
    selected: () => sel,
    pick: (fx, fy) => { const r = canvas.getBoundingClientRect(); return pick(r.left + fx * r.width, r.top + fy * r.height); },
    pose: (id) => poseOf(id),
    ground: (fx, fy) => { const r = canvas.getBoundingClientRect(); const g = groundHit(r.left + fx * r.width, r.top + fy * r.height); return g && g.map((v) => +v.toFixed(2)); },
    bounds: (id) => { const h = handles.get(id); return h ? h.bounds() : null; },
    has: (id) => handles.has(id) && !handles.get(id).gone(),
    ids: (pre = "") => [...handles.keys()].filter((k) => k.startsWith(pre) && !handles.get(k).gone()),
    kindOf: (id) => (handles.get(id) || {}).kind,
    lastBake: () => lastBake,
    _handle: (id) => handles.get(id), _layer: layer,
    detach() {
      canvas.removeEventListener("pointerdown", down, { capture: true }); canvas.removeEventListener("pointermove", move, { capture: true });
      canvas.removeEventListener("pointerup", up, { capture: true }); canvas.removeEventListener("pointercancel", up, { capture: true });
    },
  };
}
