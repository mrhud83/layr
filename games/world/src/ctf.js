// Capture the flag: the things a game is played with, at their true size in metres - flags and
// banners, swords, bows, quivers, axes, shields, spears, daggers, helmets, torches, chests,
// potions, horns, tents - and the bigger sets that read from the air: weapon racks, bow stands,
// shield racks, an armoury crate, the blacksmith's table, a training yard, a supply cache, a
// campfire. And the jail: a heavy timber cage where the caught are kept.
//
// Each piece is one mesh of merged parts with one shared material; metal, wood, leather, cloth
// and flame are told apart per vertex. Flags and banners wave in the wind.
import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

export const TEAMS = { red: 0xb02a22, blue: 0x2a4fb0, gold: 0xc8962a, green: 0x2f7a3a };
const M = { wood: 0, metal: 1, cloth: 2, glow: 3, leather: 4, stone: 5, straw: 6 };
const WOOD = 0x6e4a2c, DARKWOOD = 0x4a3020, IRON = 0x5c5e62, STEEL = 0xb8bcc2, LEATHER = 0x5a3a22, STRAW = 0xc8a860, BRASS = 0xb08a3a;

/// A bag of parts merged into one geometry.
class Kit {
  constructor() { this.parts = []; }
  add(g, { at = [0, 0, 0], rot = [0, 0, 0], col = WOOD, m = M.wood, flap = null, scale = null } = {}) {
    const o = new THREE.Object3D(); o.position.set(...at); o.rotation.set(...rot); if (scale) o.scale.set(...scale); o.updateMatrix();
    g = (g.index ? g.toNonIndexed() : g).applyMatrix4(o.matrix);
    const n = g.attributes.position.count, c = new THREE.Color(col), C = new Float32Array(n * 3), Mt = new Float32Array(n).fill(m), F = new Float32Array(n);
    for (let i = 0; i < n; i++) { C[i * 3] = c.r; C[i * 3 + 1] = c.g; C[i * 3 + 2] = c.b; if (flap) F[i] = flap(g.attributes.position.getX(i), g.attributes.position.getY(i), g.attributes.position.getZ(i)); }
    g.setAttribute("color", new THREE.BufferAttribute(C, 3)); g.setAttribute("mtl", new THREE.BufferAttribute(Mt, 1)); g.setAttribute("flap", new THREE.BufferAttribute(F, 1));
    if (!g.attributes.uv) g.setAttribute("uv", new THREE.BufferAttribute(new Float32Array(n * 2), 2));
    this.parts.push(g);
    return this;
  }
  box(w, h, d, o) { return this.add(new THREE.BoxGeometry(w, h, d), o); }
  cyl(r0, r1, h, seg, o) { return this.add(new THREE.CylinderGeometry(r1, r0, h, seg), o); }
  ball(r, o, ws = 10, hs = 7) { return this.add(new THREE.SphereGeometry(r, ws, hs), o); }
  cone(r, h, seg, o) { return this.add(new THREE.ConeGeometry(r, h, seg), o); }
  geometry() { const g = mergeGeometries(this.parts); g.computeBoundingSphere(); g.computeBoundingBox(); return g; }
}
const rnd = (s) => () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };

// ---- single pieces (each stands on y = 0, lying as it would be put down) ----
function sword(k, at = [0, 0, 0], rot = [0, 0, 0]) {
  const g = new Kit();
  g.box(0.045, 0.006, 0.82, { at: [0, 0.03, 0.2], col: STEEL, m: M.metal });
  g.cone(0.023, 0.08, 4, { at: [0, 0.03, 0.65], rot: [Math.PI / 2, 0, 0], col: STEEL, m: M.metal, scale: [1, 1, 0.13] });
  g.box(0.22, 0.025, 0.03, { at: [0, 0.03, -0.22], col: BRASS, m: M.metal });
  g.cyl(0.016, 0.016, 0.17, 6, { at: [0, 0.03, -0.32], rot: [Math.PI / 2, 0, 0], col: LEATHER, m: M.leather });
  g.ball(0.028, { at: [0, 0.03, -0.42], col: BRASS, m: M.metal }, 8, 6);
  return place(k, g, at, rot);
}
function dagger(k, at, rot) {
  const g = new Kit();
  g.box(0.032, 0.005, 0.22, { at: [0, 0.02, 0.07], col: STEEL, m: M.metal });
  g.box(0.09, 0.015, 0.02, { at: [0, 0.02, -0.05], col: BRASS, m: M.metal });
  g.cyl(0.012, 0.012, 0.1, 6, { at: [0, 0.02, -0.11], rot: [Math.PI / 2, 0, 0], col: LEATHER, m: M.leather });
  return place(k, g, at, rot);
}
function axe(k, at, rot) {
  const g = new Kit();
  g.cyl(0.018, 0.022, 0.8, 6, { at: [0, 0.025, 0], rot: [Math.PI / 2, 0, 0], col: WOOD });
  g.box(0.2, 0.025, 0.12, { at: [0.08, 0.025, 0.34], col: IRON, m: M.metal });
  g.box(0.04, 0.03, 0.16, { at: [0.18, 0.025, 0.34], col: STEEL, m: M.metal });
  return place(k, g, at, rot);
}
function spear(k, at, rot) {
  const g = new Kit();
  g.cyl(0.016, 0.018, 2.2, 6, { at: [0, 0.02, 0], rot: [Math.PI / 2, 0, 0], col: WOOD });
  g.cone(0.035, 0.28, 4, { at: [0, 0.02, 1.24], rot: [Math.PI / 2, 0, 0], col: STEEL, m: M.metal, scale: [1, 1, 0.25] });
  return place(k, g, at, rot);
}
function bow(k, at, rot) {
  const g = new Kit();
  g.add(new THREE.TorusGeometry(0.85, 0.016, 5, 18, Math.PI * 0.62), { at: [-0.62, 0.02, 0], rot: [Math.PI / 2, 0, -Math.PI * 0.31], col: DARKWOOD });
  g.cyl(0.002, 0.002, 1.46, 3, { at: [0.0, 0.02, 0], rot: [Math.PI / 2, 0, 0], col: 0xd8d0c0, m: M.cloth });
  g.cyl(0.02, 0.02, 0.14, 6, { at: [0.23, 0.02, 0], rot: [Math.PI / 2, 0, 0], col: LEATHER, m: M.leather });
  return place(k, g, at, rot);
}
function arrows(g, n, at, lean = 0, len = 0.75, spread = 0.05, seed = 3) {
  const r = rnd(seed);
  for (let i = 0; i < n; i++) {
    const dx = (r() - 0.5) * spread, dz = (r() - 0.5) * spread, tx = lean + (r() - 0.5) * 0.15, tz = (r() - 0.5) * 0.15;
    const p = [at[0] + dx, at[1] + len / 2, at[2] + dz];
    g.cyl(0.005, 0.005, len, 3, { at: p, rot: [tz, 0, tx], col: 0xa88a60 });
    g.box(0.003, 0.09, 0.04, { at: [p[0] - Math.sin(tx) * len * 0.42, p[1] + len * 0.42, p[2]], rot: [tz, 0, tx], col: [0xe8e0d0, 0xb02a22, 0x2a2a2a][i % 3], m: M.cloth });
  }
}
function quiver(k, at, rot) {
  const g = new Kit();
  g.cyl(0.075, 0.065, 0.58, 8, { at: [0, 0.29, 0], col: LEATHER, m: M.leather });
  g.cyl(0.08, 0.08, 0.04, 8, { at: [0, 0.55, 0], col: 0x3a2414, m: M.leather });
  arrows(g, 9, [0, 0.12, 0], 0, 0.75, 0.08);
  return place(k, g, at, rot, { rattle: true });
}
function shield(k, at, rot, team = "red") {
  const g = new Kit();
  g.cyl(0.42, 0.42, 0.03, 20, { at: [0, 0.03, 0], col: TEAMS[team] || TEAMS.red, m: M.cloth });
  g.add(new THREE.TorusGeometry(0.42, 0.018, 4, 24), { at: [0, 0.045, 0], rot: [Math.PI / 2, 0, 0], col: IRON, m: M.metal });
  g.ball(0.075, { at: [0, 0.05, 0], col: STEEL, m: M.metal, scale: [1, 0.55, 1] });
  g.box(0.06, 0.012, 0.8, { at: [0, 0.048, 0], col: 0xd8c8a0, m: M.cloth });
  return place(k, g, at, rot, { team });
}
function helmet(k, at, rot) {
  const g = new Kit();
  g.add(new THREE.SphereGeometry(0.13, 12, 7, 0, Math.PI * 2, 0, Math.PI / 2), { at: [0, 0.02, 0], scale: [1, 1.15, 1.08], col: STEEL, m: M.metal });
  g.add(new THREE.TorusGeometry(0.132, 0.012, 4, 20), { at: [0, 0.03, 0], rot: [Math.PI / 2, 0, 0], col: IRON, m: M.metal });
  g.box(0.025, 0.12, 0.012, { at: [0, 0.02, 0.14], col: IRON, m: M.metal });
  return place(k, g, at, rot);
}
function torch(k, at, rot) {
  const g = new Kit();
  g.cyl(0.02, 0.025, 0.6, 6, { at: [0, 0.025, 0], rot: [Math.PI / 2, 0, 0], col: WOOD });
  g.cyl(0.035, 0.03, 0.12, 6, { at: [0, 0.03, 0.32], rot: [Math.PI / 2, 0, 0], col: 0x2a1a10, m: M.leather });
  g.cone(0.04, 0.16, 6, { at: [0, 0.03, 0.44], rot: [Math.PI / 2, 0, 0], col: 0xffa040, m: M.glow });
  return place(k, g, at, rot, { glow: [1, 0.6, 0.25] });
}
function chest(k, at, rot, team) {
  const g = new Kit();
  g.box(0.9, 0.42, 0.52, { at: [0, 0.21, 0], col: WOOD });
  g.add(new THREE.CylinderGeometry(0.26, 0.26, 0.9, 10, 1, false, 0, Math.PI), { at: [0, 0.42, 0], rot: [0, 0, Math.PI / 2], col: DARKWOOD });
  for (const x of [-0.36, 0, 0.36]) { g.box(0.05, 0.43, 0.54, { at: [x, 0.215, 0], col: IRON, m: M.metal }); g.add(new THREE.CylinderGeometry(0.27, 0.27, 0.05, 10, 1, false, 0, Math.PI), { at: [x, 0.42, 0], rot: [0, 0, Math.PI / 2], col: IRON, m: M.metal }); }
  g.box(0.08, 0.1, 0.03, { at: [0, 0.4, 0.27], col: BRASS, m: M.metal });
  if (team) g.box(0.3, 0.2, 0.01, { at: [0, 0.22, 0.265], col: TEAMS[team], m: M.cloth });
  return place(k, g, at, rot, { team });
}
function potion(k, at, rot) {
  const g = new Kit();
  g.ball(0.07, { at: [0, 0.07, 0], col: 0x6a1a8a, m: M.glow }, 10, 8);
  g.cyl(0.02, 0.025, 0.08, 6, { at: [0, 0.16, 0], col: 0x9ab0b8, m: M.metal });
  g.cyl(0.024, 0.024, 0.025, 6, { at: [0, 0.21, 0], col: 0x8a6a40 });
  // A satchel beside it.
  g.box(0.3, 0.22, 0.1, { at: [0.25, 0.11, 0], col: LEATHER, m: M.leather });
  g.box(0.3, 0.12, 0.11, { at: [0.25, 0.17, 0.005], rot: [0.15, 0, 0], col: 0x4a2e18, m: M.leather });
  return place(k, g, at, rot, { glow: [0.6, 0.25, 1] });
}
function horn(k, at, rot) {
  const g = new Kit();
  for (let i = 0; i < 6; i++) {
    const t = i / 6, a = t * 1.6;
    g.cyl(0.02 + t * 0.05, 0.02 + (t + 1 / 6) * 0.05, 0.1, 8, { at: [Math.sin(a) * 0.2, 0.06, -Math.cos(a) * 0.2 + 0.2], rot: [Math.PI / 2, 0, -a], col: i === 5 ? BRASS : 0xe8dcc0, m: i === 5 ? M.metal : M.wood });
  }
  return place(k, g, at, rot);
}
function flag(k, at, rot, team = "red") {
  const g = new Kit(), c = TEAMS[team] || TEAMS.red;
  g.cyl(0.04, 0.05, 4.2, 8, { at: [0, 2.1, 0], col: DARKWOOD });
  g.ball(0.07, { at: [0, 4.25, 0], col: BRASS, m: M.metal });
  const cloth = new THREE.PlaneGeometry(1.6, 1.0, 16, 8);
  g.add(cloth, { at: [0.82, 3.55, 0], col: c, m: M.cloth, flap: (x) => Math.max(0, x - 0.02) / 1.6 });
  g.add(new THREE.PlaneGeometry(0.5, 0.5, 4, 4), { at: [0.6, 3.55, 0.01], rot: [0, 0, Math.PI / 4], col: 0xe8dcc0, m: M.cloth, flap: (x) => Math.max(0, x - 0.02) / 1.6 });
  // Stones heaped round the foot.
  const r = rnd(9);
  for (let i = 0; i < 7; i++) { const a = (i / 7) * 6.28; g.add(new THREE.IcosahedronGeometry(0.16 + r() * 0.08, 0), { at: [Math.cos(a) * 0.25, 0.08, Math.sin(a) * 0.25], col: 0x8a8478, m: M.stone }); }
  return place(k, g, at, rot, { team, glow: [1, 0.85, 0.5], beacon: true });
}
function tent(k, at, rot, team = "red") {
  const g = new Kit(), c = TEAMS[team] || TEAMS.red;
  g.cone(2.0, 3.0, 8, { at: [0, 1.5, 0], col: 0xd8ccb0, m: M.cloth });
  g.cone(2.04, 0.6, 8, { at: [0, 2.72, 0], col: c, m: M.cloth });
  g.cyl(0.04, 0.04, 3.9, 6, { at: [0, 1.95, 0], col: DARKWOOD });
  g.add(new THREE.PlaneGeometry(0.6, 0.4, 6, 3), { at: [0.32, 3.6, 0], col: c, m: M.cloth, flap: (x) => Math.max(0, x - 0.02) / 0.6 });
  g.box(0.9, 1.4, 0.02, { at: [0, 0.7, 1.55], rot: [-0.45, 0, 0], col: 0x2a2018, m: M.cloth });
  for (let i = 0; i < 8; i++) { const a = (i / 8) * 6.28 + 0.39; g.cyl(0.02, 0.02, 0.4, 4, { at: [Math.cos(a) * 2.4, 0.15, Math.sin(a) * 2.4], rot: [0.3 * Math.sin(a), 0, -0.3 * Math.cos(a)], col: WOOD }); }
  return place(k, g, at, rot, { team });
}

// ---- collections ----
function weaponRack(k, at, rot) {
  const g = new Kit();
  for (const x of [-1.1, 1.1]) { g.box(0.1, 1.5, 0.1, { at: [x, 0.75, 0.25], rot: [0.25, 0, 0], col: WOOD }); g.box(0.1, 1.5, 0.1, { at: [x, 0.75, -0.25], rot: [-0.25, 0, 0], col: WOOD }); }
  g.box(2.4, 0.08, 0.08, { at: [0, 1.4, 0], col: DARKWOOD }); g.box(2.3, 0.06, 0.1, { at: [0, 0.35, 0.33], col: DARKWOOD }); g.box(2.3, 0.06, 0.1, { at: [0, 0.35, -0.33], col: DARKWOOD });
  // Swords and spears leaning on the bar, an axe or two.
  for (let i = 0; i < 4; i++) {
    const x = -0.9 + i * 0.32;
    g.box(0.045, 0.82, 0.006, { at: [x, 0.83, 0.3], rot: [0.3, 0, 0], col: STEEL, m: M.metal });
    g.box(0.2, 0.025, 0.03, { at: [x, 1.25, 0.42], rot: [0.3, 0, 0], col: BRASS, m: M.metal });
    g.cyl(0.016, 0.016, 0.17, 6, { at: [x, 1.36, 0.45], rot: [0.3, 0, 0], col: LEATHER, m: M.leather });
  }
  for (let i = 0; i < 4; i++) {
    const x = 0.2 + i * 0.25;
    g.cyl(0.016, 0.018, 2.2, 6, { at: [x, 1.05, -0.25], rot: [-0.22, 0, 0], col: WOOD });
    g.cone(0.035, 0.28, 4, { at: [x, 2.25, -0.52], rot: [-0.22, 0, 0], col: STEEL, m: M.metal, scale: [1, 1, 0.25] });
  }
  for (const x of [-0.6, -0.2]) { g.cyl(0.018, 0.022, 0.8, 6, { at: [x, 0.95, -0.36], rot: [-0.35, 0, 0], col: WOOD }); g.box(0.2, 0.12, 0.025, { at: [x + 0.08, 1.3, -0.48], rot: [-0.35, 0, 0], col: IRON, m: M.metal }); }
  return place(k, g, at, rot);
}
function bowStand(k, at, rot) {
  const g = new Kit();
  g.box(0.1, 1.7, 0.1, { at: [-0.7, 0.85, 0], col: WOOD }); g.box(0.1, 1.7, 0.1, { at: [0.7, 0.85, 0], col: WOOD });
  g.box(1.6, 0.08, 0.08, { at: [0, 1.6, 0], col: DARKWOOD });
  for (let i = 0; i < 4; i++) {
    const x = -0.5 + i * 0.33;
    g.add(new THREE.TorusGeometry(0.75, 0.014, 4, 14, Math.PI * 0.6), { at: [x, 0.85, -0.45], rot: [0, Math.PI / 2, Math.PI / 2 + Math.PI * 0.2], col: DARKWOOD });
    g.cyl(0.002, 0.002, 1.3, 3, { at: [x, 0.85, 0.05], col: 0xd8d0c0, m: M.cloth });
  }
  for (const [x, z] of [[1.2, 0.3], [1.35, -0.1]]) { g.cyl(0.075, 0.065, 0.58, 8, { at: [x, 0.29, z], col: LEATHER, m: M.leather }); arrows(g, 8, [x, 0.12, z], 0, 0.75, 0.08, x * 10); }
  // The arrow barrel.
  g.cyl(0.28, 0.25, 0.75, 12, { at: [-1.3, 0.375, 0.2], col: WOOD });
  g.add(new THREE.TorusGeometry(0.29, 0.015, 4, 16), { at: [-1.3, 0.6, 0.2], rot: [Math.PI / 2, 0, 0], col: IRON, m: M.metal });
  arrows(g, 26, [-1.3, 0.3, 0.2], 0, 0.8, 0.36, 7);
  return place(k, g, at, rot, { rattle: true });
}
function shieldRack(k, at, rot, team = "red") {
  const g = new Kit(), c = TEAMS[team] || TEAMS.red;
  g.box(0.1, 1.3, 0.1, { at: [-1.2, 0.65, 0], col: WOOD }); g.box(0.1, 1.3, 0.1, { at: [1.2, 0.65, 0], col: WOOD });
  g.box(2.5, 0.08, 0.1, { at: [0, 1.2, 0], col: DARKWOOD }); g.box(2.5, 0.08, 0.1, { at: [0, 0.3, 0.1], col: DARKWOOD });
  for (let i = 0; i < 4; i++) {
    const x = -0.9 + i * 0.6;
    g.cyl(0.38, 0.38, 0.03, 18, { at: [x, 0.72, 0.15], rot: [Math.PI / 2 - 0.15, 0, 0], col: i % 2 ? c : 0xd8c8a0, m: M.cloth });
    g.add(new THREE.TorusGeometry(0.38, 0.016, 4, 20), { at: [x, 0.72, 0.17], rot: [-0.15, 0, 0], col: IRON, m: M.metal });
    g.ball(0.065, { at: [x, 0.72, 0.19], col: STEEL, m: M.metal, scale: [1, 1, 0.55] });
  }
  return place(k, g, at, rot, { team });
}
function armouryCrate(k, at, rot) {
  const g = new Kit();
  g.box(1.2, 0.7, 0.8, { at: [0, 0.35, 0], col: WOOD });
  for (const x of [-0.5, 0.5]) g.box(0.06, 0.72, 0.82, { at: [x, 0.36, 0], col: IRON, m: M.metal });
  g.box(1.25, 0.05, 0.85, { at: [0, 0.85, -0.55], rot: [-1.1, 0, 0], col: DARKWOOD });
  g.box(2.2, 0.01, 1.4, { at: [0.3, 0.005, 1.0], rot: [0, 0.2, 0], col: 0x8a2a20, m: M.cloth });
  // Spilled across the cloth.
  const items = [[0.0, 0.02, 0.9, 0.3], [0.6, 0.02, 1.1, -0.5], [-0.3, 0.02, 1.3, 1.2], [0.9, 0.02, 0.7, 2.0]];
  for (const [x, y, z, a] of items) { g.box(0.045, 0.006, 0.82, { at: [x, y + 0.01, z], rot: [0, a, 0], col: STEEL, m: M.metal }); g.box(0.2, 0.025, 0.03, { at: [x - Math.sin(a) * 0.42, y + 0.02, z - Math.cos(a) * 0.42], rot: [0, a, 0], col: BRASS, m: M.metal }); }
  g.add(new THREE.SphereGeometry(0.13, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), { at: [-0.5, 0.0, 0.7], scale: [1, 1.15, 1.08], col: STEEL, m: M.metal });
  g.cyl(0.02, 0.02, 0.8, 6, { at: [0.2, 0.75, 0], rot: [0.4, 0, 0.3], col: WOOD });
  g.cyl(0.02, 0.02, 1.4, 6, { at: [-0.2, 0.9, 0.1], rot: [-0.3, 0, -0.25], col: WOOD });
  return place(k, g, at, rot, { rattle: true });
}
function smithTable(k, at, rot) {
  const g = new Kit();
  g.box(1.8, 0.08, 0.8, { at: [0, 0.85, 0], col: DARKWOOD });
  for (const [x, z] of [[-0.8, -0.33], [0.8, -0.33], [-0.8, 0.33], [0.8, 0.33]]) g.box(0.09, 0.85, 0.09, { at: [x, 0.425, z], col: WOOD });
  // Anvil on a stump, hammer and tongs, a half-made blade.
  g.cyl(0.3, 0.28, 0.6, 10, { at: [1.5, 0.3, 0], col: WOOD });
  g.box(0.5, 0.18, 0.2, { at: [1.5, 0.78, 0], col: 0x3a3c40, m: M.metal }); g.cone(0.1, 0.25, 6, { at: [1.85, 0.8, 0], rot: [0, 0, -Math.PI / 2], col: 0x3a3c40, m: M.metal, scale: [1, 1, 0.8] });
  g.box(0.25, 0.18, 0.14, { at: [1.5, 0.62, 0], col: 0x3a3c40, m: M.metal });
  g.cyl(0.015, 0.015, 0.35, 6, { at: [0.3, 0.9, 0.1], rot: [0, 0, Math.PI / 2], col: WOOD }); g.box(0.08, 0.06, 0.06, { at: [0.48, 0.9, 0.1], col: IRON, m: M.metal });
  g.box(0.5, 0.012, 0.03, { at: [-0.3, 0.9, -0.1], rot: [0, 0.3, 0], col: 0xff7a30, m: M.glow });
  g.box(0.045, 0.006, 0.82, { at: [-0.3, 0.9, 0.2], rot: [0, -0.2, 0], col: STEEL, m: M.metal });
  g.cyl(0.25, 0.22, 0.5, 10, { at: [-1.3, 0.25, 0.3], col: WOOD }); g.cyl(0.23, 0.23, 0.02, 10, { at: [-1.3, 0.48, 0.3], col: 0x1a2a2a, m: M.metal });
  return place(k, g, at, rot, { glow: [1, 0.45, 0.15] });
}
function trainingYard(k, at, rot) {
  const g = new Kit();
  // Two archery butts.
  for (const x of [-2.5, -0.8]) {
    g.cyl(0.6, 0.6, 0.35, 16, { at: [x, 0.9, -2], rot: [Math.PI / 2 - 0.2, 0, 0], col: STRAW, m: M.straw });
    for (const [rr, c] of [[0.45, 0xe8e0d0], [0.3, 0xb02a22], [0.12, 0xd8b040]]) g.cyl(rr, rr, 0.36, 16, { at: [x, 0.9, -1.995], rot: [Math.PI / 2 - 0.2, 0, 0], col: c, m: M.cloth, scale: [1, 1.01, 1] });
    g.box(0.08, 1.4, 0.08, { at: [x - 0.45, 0.6, -1.7], rot: [-0.3, 0, 0], col: WOOD }); g.box(0.08, 1.4, 0.08, { at: [x + 0.45, 0.6, -1.7], rot: [-0.3, 0, 0], col: WOOD });
    arrows(g, 3, [x, 0.75, -1.85], 0.2, 0.5, 0.4, x * 7);
  }
  // A pell post and two straw men on stakes.
  g.cyl(0.13, 0.15, 1.8, 8, { at: [1.5, 0.9, 0], col: WOOD });
  for (const [x, z] of [[3, -1.2], [3.2, 1.0]]) {
    g.cyl(0.04, 0.04, 1.8, 6, { at: [x, 0.9, z], col: WOOD });
    g.cyl(0.22, 0.18, 0.75, 8, { at: [x, 1.25, z], col: STRAW, m: M.straw });
    g.ball(0.16, { at: [x, 1.8, z], col: STRAW, m: M.straw });
    g.box(1.0, 0.08, 0.08, { at: [x, 1.4, z], col: WOOD });
    g.box(0.46, 0.3, 0.46, { at: [x, 1.32, z], col: 0x8a7a5a, m: M.cloth });
  }
  // A low rail round it.
  for (const [x, z, a, L] of [[0, 3, 0, 8], [0, -3, 0, 8], [-4, 0, Math.PI / 2, 6], [4, 0, Math.PI / 2, 6]]) {
    g.box(L, 0.07, 0.07, { at: [x, 0.7, z], rot: [0, a, 0], col: WOOD });
    for (let s = -L / 2; s <= L / 2; s += 2) g.box(0.1, 0.9, 0.1, { at: [x + Math.cos(a) * s, 0.45, z - Math.sin(a) * s], col: WOOD });
  }
  return place(k, g, at, rot);
}
function supplyCache(k, at, rot) {
  const g = new Kit(), r = rnd(13);
  for (let i = 0; i < 4; i++) g.box(0.8, 0.7, 0.8, { at: [-0.9 + (i % 2) * 0.85, 0.35 + (i > 1 ? 0.7 : 0), (i % 2) * 0.1], rot: [0, r() * 0.3, 0], col: 0xa88a64 });
  for (let i = 0; i < 3; i++) { g.cyl(0.32, 0.28, 0.92, 12, { at: [0.6 + i * 0.68, 0.46, -0.3], col: WOOD }); g.add(new THREE.TorusGeometry(0.33, 0.015, 4, 16), { at: [0.6 + i * 0.68, 0.7, -0.3], rot: [Math.PI / 2, 0, 0], col: IRON, m: M.metal }); }
  for (let i = 0; i < 5; i++) g.ball(0.3, { at: [0.4 + r() * 1.4, 0.2, 0.6 + r() * 0.5], scale: [1, 0.7, 0.8], col: 0xc8b898, m: M.cloth });
  g.box(3.4, 0.02, 1.8, { at: [0.3, 2.0, 0], col: 0x8a7a5a, m: M.cloth });
  for (const [x, z] of [[-1.3, -0.85], [1.9, -0.85], [-1.3, 0.85], [1.9, 0.85]]) g.cyl(0.04, 0.04, 2.0, 6, { at: [x, 1.0, z], col: WOOD });
  return place(k, g, at, rot);
}
function campfire(k, at, rot) {
  const g = new Kit(), r = rnd(21);
  for (let i = 0; i < 10; i++) { const a = (i / 10) * 6.28; g.add(new THREE.IcosahedronGeometry(0.14, 0), { at: [Math.cos(a) * 0.55, 0.08, Math.sin(a) * 0.55], col: 0x6a6460, m: M.stone }); }
  for (let i = 0; i < 4; i++) g.cyl(0.05, 0.05, 0.8, 6, { at: [0, 0.12, 0], rot: [Math.PI / 2, (i / 4) * Math.PI, 0.25], col: 0x2a1c12 });
  g.cone(0.28, 0.6, 7, { at: [0, 0.38, 0], col: 0xffa040, m: M.glow }); g.cone(0.16, 0.45, 6, { at: [0.05, 0.4, 0.03], col: 0xffe0a0, m: M.glow });
  for (let i = 0; i < 3; i++) { const a = (i / 3) * 6.28 + 0.5; g.cyl(0.18, 0.18, 1.5, 8, { at: [Math.cos(a) * 1.8, 0.18, Math.sin(a) * 1.8], rot: [0, -a, Math.PI / 2], col: WOOD }); }
  // Spears stood in a cone.
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * 6.28;
    g.cyl(0.016, 0.018, 2.2, 6, { at: [2.6 + Math.cos(a) * 0.3, 1.05, Math.sin(a) * 0.3], rot: [Math.sin(a) * 0.25, 0, -Math.cos(a) * 0.25], col: WOOD });
    g.cone(0.035, 0.28, 4, { at: [2.6 + Math.cos(a) * 0.02, 2.2, Math.sin(a) * 0.02], col: STEEL, m: M.metal, scale: [1, 1, 0.25] });
  }
  void r;
  return place(k, g, at, rot, { glow: [1, 0.55, 0.2], smoke: true });
}

// ---- the jail ----
/// A heavy timber cage, `size` metres square (4 to 6): corner posts, barred sides braced
/// across, a barred gate on iron hinges with a lock, plank floor and straw, stocks, a lantern.
function jail(k, at, rot, team = "red", size = 5) {
  const g = new Kit(), S = size / 2, H = 3.0, c = TEAMS[team] || TEAMS.red, r = rnd(31);
  g.box(size + 0.8, 0.3, size + 0.8, { at: [0, 0.0, 0], col: 0x7a7468, m: M.stone });
  for (let i = 0; i < Math.floor(size / 0.3); i++) g.box(size, 0.06, 0.28, { at: [0, 0.18, -S + 0.15 + i * 0.3], rot: [0, 0, (r() - 0.5) * 0.01], col: i % 3 ? WOOD : DARKWOOD });
  for (let i = 0; i < 30; i++) g.box(0.4 + r() * 0.3, 0.02, 0.02, { at: [(r() - 0.5) * size * 0.8, 0.22, (r() - 0.5) * size * 0.8], rot: [0, r() * 3, 0], col: STRAW, m: M.straw });
  for (const [x, z] of [[-S, -S], [S, -S], [S, S], [-S, S]]) { g.box(0.32, H + 0.3, 0.32, { at: [x, (H + 0.3) / 2, z], col: DARKWOOD }); g.cone(0.25, 0.3, 4, { at: [x, H + 0.45, z], rot: [0, Math.PI / 4, 0], col: c, m: M.cloth }); }
  for (const [x, z, a] of [[0, -S, 0], [S, 0, Math.PI / 2], [0, S, 0], [-S, 0, Math.PI / 2]]) {
    const ca = Math.cos(a), sa = Math.sin(a), gate = z > 0;
    g.box(size, 0.22, 0.22, { at: [x, H, z], rot: [0, a, 0], col: DARKWOOD });
    g.box(size, 0.18, 0.18, { at: [x, 0.4, z], rot: [0, a, 0], col: DARKWOOD });
    g.box(size, 0.06, 0.24, { at: [x, H + 0.12, z], rot: [0, a, 0], col: c, m: M.cloth });
    for (let s = -S + 0.3; s < S - 0.2; s += 0.3) {
      if (gate && Math.abs(s) < 0.75) continue;
      g.box(0.11, H - 0.5, 0.11, { at: [x + ca * s, (H + 0.4) / 2 + 0.1, z - sa * s], col: WOOD });
    }
    if (!gate) {
      const L = Math.hypot(size, H - 0.5), ang = Math.atan2(H - 0.5, size);
      g.box(L, 0.14, 0.14, { at: [x, (H + 0.4) / 2 + 0.1, z + (Math.abs(z) > 0 ? Math.sign(z) * 0.12 : 0)], rot: [0, a, ang], col: DARKWOOD });
    }
  }
  // The gate: bars in a frame, iron hinges and a lock.
  g.box(1.5, 0.14, 0.14, { at: [0, 2.6, S + 0.1], col: DARKWOOD }); g.box(1.5, 0.14, 0.14, { at: [0, 0.55, S + 0.1], col: DARKWOOD });
  for (let s = -0.6; s <= 0.61; s += 0.3) g.box(0.1, 2.1, 0.1, { at: [s, 1.58, S + 0.1], col: WOOD });
  g.box(1.5, 0.12, 0.1, { at: [0, 1.58, S + 0.12], rot: [0, 0, 0.9], col: DARKWOOD });
  for (const y of [0.8, 2.3]) g.box(0.36, 0.08, 0.04, { at: [-0.6, y, S + 0.19], col: IRON, m: M.metal });
  g.box(0.16, 0.2, 0.08, { at: [0.62, 1.5, S + 0.22], col: IRON, m: M.metal });
  g.add(new THREE.TorusGeometry(0.05, 0.012, 4, 10, Math.PI), { at: [0.62, 1.62, S + 0.22], col: IRON, m: M.metal });
  // Stocks beside the gate.
  g.box(0.12, 0.9, 0.12, { at: [S + 1.1, 0.45, S - 0.6], col: WOOD }); g.box(0.12, 0.9, 0.12, { at: [S + 1.1, 0.45, S + 0.6], col: WOOD });
  g.box(0.16, 0.24, 1.5, { at: [S + 1.1, 0.95, S], col: DARKWOOD });
  // Lantern post.
  g.box(0.14, 3.2, 0.14, { at: [-S - 1.0, 1.6, S + 0.6], col: DARKWOOD }); g.box(0.6, 0.08, 0.08, { at: [-S - 0.75, 3.1, S + 0.6], col: DARKWOOD });
  g.box(0.2, 0.28, 0.2, { at: [-S - 0.5, 2.85, S + 0.6], col: 0xffb050, m: M.glow }); g.cone(0.18, 0.15, 4, { at: [-S - 0.5, 3.06, S + 0.6], rot: [0, Math.PI / 4, 0], col: IRON, m: M.metal });
  // The team's banner on the back.
  g.add(new THREE.PlaneGeometry(0.9, 1.5, 4, 8), { at: [0, 2.0, -S - 0.2], col: c, m: M.cloth, flap: (x, y) => Math.max(0, 2.75 - y) / 1.5 * 0.4 });
  const o = place(k, g, at, rot, { team, glow: [1, 0.65, 0.3] });
  o.zone = size / 2 + 0.2;
  return o;
}

export const CTF_KINDS = {
  // collections first: they read from the air
  weaponRack: { name: "Weapon rack", make: weaponRack, group: "collection", r: 1.5 },
  bowStand: { name: "Bow stand & arrows", make: bowStand, group: "collection", r: 1.7 },
  shieldRack: { name: "Shield rack", make: shieldRack, group: "collection", r: 1.4, team: true },
  armouryCrate: { name: "Armoury crate", make: armouryCrate, group: "collection", r: 1.6 },
  smithTable: { name: "Blacksmith's table", make: smithTable, group: "collection", r: 2.0 },
  trainingYard: { name: "Training yard", make: trainingYard, group: "collection", r: 4.5 },
  supplyCache: { name: "Supply cache", make: supplyCache, group: "collection", r: 2.2 },
  campfire: { name: "Campfire", make: campfire, group: "collection", r: 3.0 },
  jail: { name: "Jail", make: jail, group: "jail", r: 3.4, team: true },
  flag: { name: "Flag", make: flag, group: "item", r: 1.0, team: true },
  tent: { name: "Base tent", make: tent, group: "item", r: 2.4, team: true },
  sword: { name: "Sword", make: sword, group: "item", r: 0.6 },
  bow: { name: "Bow", make: bow, group: "item", r: 0.8 },
  quiver: { name: "Quiver", make: quiver, group: "item", r: 0.4 },
  axe: { name: "Axe", make: axe, group: "item", r: 0.5 },
  shield: { name: "Shield", make: shield, group: "item", r: 0.5, team: true },
  spear: { name: "Spear", make: spear, group: "item", r: 1.2 },
  dagger: { name: "Dagger", make: dagger, group: "item", r: 0.3 },
  helmet: { name: "Helmet", make: helmet, group: "item", r: 0.3 },
  torch: { name: "Torch", make: torch, group: "item", r: 0.4 },
  chest: { name: "Chest", make: chest, group: "item", r: 0.6, team: true },
  potion: { name: "Potion & satchel", make: potion, group: "item", r: 0.4 },
  horn: { name: "Horn", make: horn, group: "item", r: 0.3 },
};

let MATERIAL = null;
function material(U) {
  if (MATERIAL) return MATERIAL;
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.8, side: THREE.DoubleSide });
  mat.customProgramCacheKey = () => "ctf";
  mat.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, { uTime: U.uTime, uWind: U.uWind, uNight: U.uNight, uWet: U.uWet });
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nattribute float mtl; attribute float flap; uniform float uTime, uWind; varying float vMtl;")
      .replace("#include <begin_vertex>", `#include <begin_vertex>
        vMtl = mtl;
        if (flap > 0.0) {
          float ph = uTime * (3.0 + uWind) - position.x * 4.0;
          transformed.z += sin(ph) * 0.14 * flap * (0.6 + 0.4 * uWind) + sin(ph * 2.3 + position.y * 5.0) * 0.04 * flap;
          transformed.y -= flap * flap * 0.12 / (0.5 + uWind);
        }`);
    s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nuniform float uNight, uWet; varying float vMtl;")
      .replace("#include <roughnessmap_fragment>", `#include <roughnessmap_fragment>
        float mm = floor(vMtl + 0.5);
        roughnessFactor = mm == 1.0 ? 0.32 : mm == 2.0 ? 0.9 : mm == 4.0 ? 0.6 : mm == 6.0 ? 1.0 : 0.85;
        roughnessFactor *= 1.0 - uWet * 0.4;`)
      .replace("#include <metalnessmap_fragment>", `#include <metalnessmap_fragment>
        metalnessFactor = floor(vMtl + 0.5) == 1.0 ? 0.85 : 0.0;`)
      .replace("#include <emissivemap_fragment>", `#include <emissivemap_fragment>
        if (floor(vMtl + 0.5) == 3.0) totalEmissiveRadiance += diffuseColor.rgb * (1.4 + uNight * 2.5);`);
  };
  MATERIAL = mat;
  return mat;
}

/// Many non-indexed geometries, each moved by its matrix, as one. Attributes missing from a
/// part are filled with zeros.
function mergeMoved(list) {
  const out = new THREE.BufferGeometry();
  if (!list.length) return out;
  const names = new Set(); for (const [g] of list) for (const k of Object.keys(g.attributes)) names.add(k);
  let n = 0; for (const [g] of list) n += g.attributes.position.count;
  const arrs = {}, sizes = {};
  for (const k of names) { const a = list.find(([g]) => g.attributes[k])[0].attributes[k]; sizes[k] = a.itemSize; arrs[k] = new Float32Array(n * a.itemSize); }
  const v = new THREE.Vector3(), nm = new THREE.Matrix3();
  let o = 0;
  for (const [g, m] of list) {
    const c = g.attributes.position.count;
    nm.getNormalMatrix(m);
    for (const k of names) {
      const a = g.attributes[k], sz = sizes[k], dst = arrs[k];
      if (!a) continue;
      if (k === "position" || k === "normal") {
        for (let i = 0; i < c; i++) {
          v.fromBufferAttribute(a, i);
          if (k === "position") v.applyMatrix4(m); else v.applyMatrix3(nm).normalize();
          dst[(o + i) * 3] = v.x; dst[(o + i) * 3 + 1] = v.y; dst[(o + i) * 3 + 2] = v.z;
        }
      } else for (let i = 0; i < c; i++) for (let j = 0; j < sz; j++) dst[(o + i) * sz + j] = a.array[i * sz + j];
    }
    o += c;
  }
  for (const k of names) out.setAttribute(k, new THREE.BufferAttribute(arrs[k], sizes[k]));
  out.computeBoundingSphere();
  return out;
}

function place(k, g, at = [0, 0, 0], rot = [0, 0, 0], extra = {}) {
  if (!k) return null;
  return { geo: g.geometry(), ...extra };
}

/// The game layer. town: from buildTown. saved: a list of { id, kind, team, x, y, rot, s } or
/// null for the starting layout. Returns { group, items, add, remove, ... }.
export function buildCTF(town, { saved = null, phone = false } = {}) {
  const group = new THREE.Group(), U = town.U, mat = material(U), items = [], byId = new Map();
  let n = 0;
  // A soft glowing ring under every piece so it can be found; brighter at night.
  const ringMat = new THREE.ShaderMaterial({
    uniforms: { uTime: U.uTime, uNight: U.uNight, uColor: { value: new THREE.Color(1, 0.8, 0.45) } },
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: "varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
    fragmentShader: `uniform float uTime, uNight; uniform vec3 uColor; varying vec2 vUv;
      void main() { float r = length(vUv - 0.5) * 2.0; float p = 0.6 + 0.4 * sin(uTime * 2.2);
        float a = smoothstep(1.0, 0.82, r) * smoothstep(0.55, 0.8, r) * p + smoothstep(1.0, 0.0, r) * 0.08;
        gl_FragColor = vec4(uColor * a * (0.09 + uNight * 0.5), 1.0); }`,
  });
  const ringGeo = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
  // Markers seen from far off: a dot of fixed size over every piece, fading as you come close.
  const markers = new THREE.Points(new THREE.BufferGeometry(), new THREE.ShaderMaterial({
    uniforms: { uNear: { value: 260 } }, transparent: true, depthTest: false, depthWrite: false,
    vertexShader: `attribute vec3 tint; uniform float uNear; varying vec3 vC; varying float vA;
      void main() { vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mv; gl_PointSize = 10.0; vC = tint; vA = smoothstep(uNear, uNear * 2.2, -mv.z) * smoothstep(1250.0, 800.0, -mv.z); }`,
    fragmentShader: `varying vec3 vC; varying float vA; void main() { vec2 d = gl_PointCoord - 0.5; float r = length(d) * 2.0; if (r > 1.0) discard;
      float a = smoothstep(1.0, 0.7, r); vec3 c = mix(vec3(1.0), vC, smoothstep(0.35, 0.6, r)); gl_FragColor = vec4(c * a, a * vA * 0.9); }`,
  }));
  markers.frustumCulled = false; markers.renderOrder = 10;
  group.add(markers);
  const geoCache = new Map();
  function geoFor(kind, team, size) {
    const key = `${kind}:${team || ""}:${size || ""}`;
    if (!geoCache.has(key)) geoCache.set(key, CTF_KINDS[kind].make(true, [0, 0, 0], [0, 0, 0], team || "red", size));
    return geoCache.get(key);
  }
  function make(spec) {
    const K = CTF_KINDS[spec.kind];
    if (!K) return null;
    const team = K.team ? spec.team || "red" : null;
    const made = geoFor(spec.kind, team, spec.size);
    const mesh = new THREE.Mesh(made.geo, mat);
    mesh.castShadow = true; mesh.receiveShadow = true; mesh.visible = false;   // drawn in the merged mesh unless solo
    if (made.flaps === undefined) { const f = made.geo.attributes.flap; made.flaps = !!f && f.array.some((v) => v > 0); }
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.scale.setScalar(Math.max(1.2, K.r * 2.6)); ring.renderOrder = 3;
    const holder = new THREE.Group(); holder.add(mesh, ring);
    const o = { id: spec.id || `c${n++}`, type: "ctf", kind: spec.kind, team, x: spec.x, y: spec.y, rot: spec.rot || 0, s: spec.s || 1, size: spec.size,
      r: K.r, mesh, ring, holder, zone: made.zone, glow: made.glow, tilt: new THREE.Quaternion(), bounce: 0, sway: 0, rattle: !!made.rattle, beacon: !!made.beacon, flaps: made.flaps };
    mesh.userData.ctf = o;
    group.add(holder);
    items.push(o); byId.set(o.id, o);
    settle(o, false);
    return o;
  }
  const up = new THREE.Vector3(0, 1, 0), nrm = new THREE.Vector3(), q = new THREE.Quaternion(), e = new THREE.Euler();
  /// Put a piece down on the ground: on its height, leaning with the slope; with a little bounce.
  function settle(o, bounce = true) {
    const h = town.hAt, d = Math.max(0.4, o.r * 0.6);
    const hx = h(o.x + d, o.y) - h(o.x - d, o.y), hy = h(o.x, o.y + d) - h(o.x, o.y - d);
    nrm.set(-hx / (2 * d), 1, hy / (2 * d)).normalize();
    o.tilt.setFromUnitVectors(up, nrm);
    o.z = h(o.x, o.y);
    if (bounce) o.bounce = 1;
    pose(o);
  }
  function pose(o) {
    if (o.held) return;
    const b = o.bounce > 0 ? Math.abs(Math.sin(o.bounce * Math.PI * 2.5)) * o.bounce * 0.35 * Math.max(0.5, o.r) : 0;
    o.holder.position.set(o.x, o.z + b, -o.y);
    o.mesh.quaternion.copy(o.tilt).multiply(q.setFromEuler(e.set(0, o.rot, 0)));
    o.mesh.scale.setScalar(o.s);
    o.ring.position.set(0, 0.06, 0);
    if (!soloOf(o)) dirty = true;
  }
  // All the pieces at rest are drawn as one merged mesh (and their rings as another): two draw
  // calls instead of two per piece. A piece that is carried, bouncing or has a flapping cloth is
  // drawn on its own (its own mesh stays in place for picking either way).
  // Merged per cell of the map, so cells out of sight are still culled.
  const CELL = 160, cells = new Map(), flatCache = new WeakMap();
  const flat = (g) => { if (!g.index) return g; if (!flatCache.has(g)) flatCache.set(g, g.toNonIndexed()); return flatCache.get(g); };
  let dirty = true, soloSig = "";
  const _m = new THREE.Matrix4();
  const soloOf = (o) => !!(o.held || o.bounce > 0 || o.flaps);
  function rebuild() {
    const lists = new Map();
    for (const o of items) {
      const solo = soloOf(o);
      o.mesh.visible = solo; o.ring.visible = solo && !o.held;
      if (solo) continue;
      const key = `${Math.floor(o.x / CELL)}:${Math.floor(o.y / CELL)}`;
      if (!lists.has(key)) lists.set(key, [[], []]);
      const [solids, rings] = lists.get(key);
      o.holder.updateMatrix(); o.mesh.updateMatrix(); o.ring.updateMatrix();
      solids.push([flat(o.mesh.geometry), _m.multiplyMatrices(o.holder.matrix, o.mesh.matrix).clone()]);
      rings.push([flat(o.ring.geometry), _m.multiplyMatrices(o.holder.matrix, o.ring.matrix).clone()]);
    }
    for (const [key, c] of cells) if (!lists.has(key)) { for (const m of c) { group.remove(m); m.geometry.dispose(); } cells.delete(key); }
    for (const [key, [solids, rings]] of lists) {
      if (!cells.has(key)) {
        const a = new THREE.Mesh(new THREE.BufferGeometry(), mat), b = new THREE.Mesh(new THREE.BufferGeometry(), ringMat);
        a.castShadow = a.receiveShadow = true; b.renderOrder = 3;
        group.add(a, b); cells.set(key, [a, b]);
      }
      const [a, b] = cells.get(key);
      a.geometry.dispose(); a.geometry = mergeMoved(solids);
      b.geometry.dispose(); b.geometry = mergeMoved(rings);
    }
    dirty = false;
  }
  function refreshMarkers() {
    const P = [], C = [];
    for (const o of items) {
      if (CTF_KINDS[o.kind].group === "collection" && !o.beacon && o.kind !== "campfire") continue;
      P.push(o.x, o.z + 2 + o.r, -o.y);
      const t = new THREE.Color(o.team ? TEAMS[o.team] : 0xe8b860); C.push(t.r, t.g, t.b);
    }
    markers.geometry.setAttribute("position", new THREE.Float32BufferAttribute(P, 3));
    markers.geometry.setAttribute("tint", new THREE.Float32BufferAttribute(C, 3));
  }
  // The starting layout: two bases at opposite ends of the play area, each with its flag, tent,
  // jail and stores; loose weapons and sets scattered through the lanes between.
  function layout() {
    const area = town.area;
    let a = area[0], b = area[0], best = 0;
    for (const p of area) for (const q2 of area) { const d = Math.hypot(p[0] - q2[0], p[1] - q2[1]); if (d > best) { best = d; a = p; b = q2; } }
    const trees = town.trees.items.map((t) => [t.x, t.y, t.H * 0.3]);
    const clearOfTrees = (x, y, r) => trees.every(([tx, ty, tr]) => Math.abs(tx - x) > r + tr || Math.abs(ty - y) > r + tr || Math.hypot(tx - x, ty - y) > r + tr);
    const free = (x, y, r) => town.inside(x, y, 10) && !town.onBuilding(x, y) && !town.onBuilding(x + r, y) && !town.onBuilding(x - r, y) && !town.onBuilding(x, y + r) && !town.onBuilding(x, y - r) && clearOfTrees(x, y, r);
    // The most open ground along the line between the two ends, for a base.
    const openest = (from, to) => {
      let best2 = null;
      for (let t = 0.08; t <= 0.42; t += 0.02) for (let side = -60; side <= 60; side += 15) {
        const L = Math.hypot(to[0] - from[0], to[1] - from[1]), nx = -(to[1] - from[1]) / L, ny = (to[0] - from[0]) / L;
        const x = from[0] + (to[0] - from[0]) * t + nx * side, y = from[1] + (to[1] - from[1]) * t + ny * side;
        if (!town.inside(x, y, 20)) continue;
        let n2 = 0; for (const [tx, ty] of trees) if (Math.abs(tx - x) < 22 && Math.abs(ty - y) < 22) n2++;
        for (let k = 0; k < 16; k++) { const a = k * 0.39, d = 4 + (k % 4) * 5; if (town.onBuilding(x + Math.cos(a) * d, y + Math.sin(a) * d)) n2 += 2; }
        const score = n2 + t * 10;
        if (!best2 || score < best2.score) best2 = { x, y, score };
      }
      return best2 ? [best2.x, best2.y] : [from[0] + (to[0] - from[0]) * 0.15, from[1] + (to[1] - from[1]) * 0.15];
    };
    const near = (x, y, r, tries = 60) => {
      for (let i = 0; i < tries; i++) { const ang = i * 2.4, d = i * 1.6; const px = x + Math.cos(ang) * d, py = y + Math.sin(ang) * d; if (free(px, py, r)) return [px, py]; }
      return [x, y];
    };
    const specs = [];
    for (const [team, end, other] of [["red", a, b], ["blue", b, a]]) {
      const [cx, cy] = openest(end, other), dir = Math.atan2(other[1] - end[1], other[0] - end[0]);
      const put = (kind, dx, dy, extra = {}) => { const ca = Math.cos(dir), sa = Math.sin(dir); const [x, y] = near(cx + ca * dx - sa * dy, cy + sa * dx + ca * dy, CTF_KINDS[kind].r); specs.push({ kind, team, x, y, rot: -dir + Math.PI / 2 + (Math.random() - 0.5) * 0.3, ...extra }); };
      put("flag", 0, 0); put("tent", -8, 6); put("jail", -6, -10, { size: 5 }); put("weaponRack", 6, 5); put("shieldRack", 6, -5);
      put("bowStand", 10, 0); put("campfire", -12, -1); put("supplyCache", -14, 9); put("chest", 3, 2);
    }
    const mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    const loose = ["sword", "bow", "quiver", "axe", "shield", "spear", "dagger", "helmet", "torch", "potion", "horn", "sword", "axe", "bow"];
    const sets = ["armouryCrate", "smithTable", "trainingYard", "armouryCrate", "weaponRack", "bowStand"];
    const lanes = town.scene.lines.filter((l) => l.k !== "trail");
    let s = 7;
    const rr = () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
    for (const kind of [...sets, ...loose]) {
      for (let tries = 0; tries < 40; tries++) {
        const l = lanes[Math.floor(rr() * lanes.length)], i = Math.floor(rr() * (l.p.length - 1)), t = rr();
        const x = l.p[i][0] + (l.p[i + 1][0] - l.p[i][0]) * t, y = l.p[i][1] + (l.p[i + 1][1] - l.p[i][1]) * t;
        if (Math.hypot(x - mid[0], y - mid[1]) > best * 0.42) continue;
        const ang = Math.atan2(l.p[i + 1][1] - l.p[i][1], l.p[i + 1][0] - l.p[i][0]);
        const off = l.w / 2 + CTF_KINDS[kind].r + 1;
        const [px, py] = near(x - Math.sin(ang) * off, y + Math.cos(ang) * off, CTF_KINDS[kind].r, 12);
        if (!free(px, py, CTF_KINDS[kind].r)) continue;
        specs.push({ kind, x: px, y: py, rot: rr() * 6.28, team: rr() < 0.5 ? "red" : "blue" });
        break;
      }
    }
    return specs;
  }
  for (const spec of saved || layout()) make(spec);
  refreshMarkers();
  rebuild();

  return {
    group, items, byId, kinds: CTF_KINDS,
    add(spec) { const o = make(spec); if (o) { if (o.zone) o.zone = (spec.size || 5) / 2 + 0.2; settle(o, true); refreshMarkers(); } return o; },
    remove(o) { group.remove(o.holder); items.splice(items.indexOf(o), 1); byId.delete(o.id); refreshMarkers(); dirty = true; },
    settle(o, bounce = true) { settle(o, bounce); refreshMarkers(); },
    pose,
    /// What to save: enough to build the same layout again.
    save() { return items.map((o) => ({ id: o.id, kind: o.kind, team: o.team, x: +o.x.toFixed(2), y: +o.y.toFixed(2), rot: +o.rot.toFixed(3), s: +o.s.toFixed(3), size: o.size })); },
    /// Jail zones for the game: { id, team, x, y, radius, polygon } in metres.
    jails() {
      return items.filter((o) => o.kind === "jail").map((o) => {
        const h = (o.zone || 2.7) * o.s, c = Math.cos(-o.rot), s = Math.sin(-o.rot);
        return { id: o.id, team: o.team, x: o.x, y: o.y, radius: h * Math.SQRT2, polygon: [[-h, -h], [h, -h], [h, h], [-h, h]].map(([a, b]) => [o.x + a * c - b * s, o.y + a * s + b * c]) };
      });
    },
    meshes() { return items.map((o) => o.mesh); },
    /// Each frame: bounces die away, carried things sway, markers keep up.
    frame(dt) {
      let busy = false;
      for (const o of items) {
        if (o.bounce > 0) { o.bounce = Math.max(0, o.bounce - dt * 1.6); pose(o); busy = true; }
      }
      const sig = items.map((o) => (soloOf(o) ? 1 : 0)).join("");
      if (sig !== soloSig) { soloSig = sig; dirty = true; }
      if (dirty) { rebuild(); busy = true; }
      return busy;
    },
    /// Draw any pending change now (for pictures taken without animation frames).
    flush() { if (dirty) rebuild(); },
    markers,
  };
}
