// The pieces the editor can add that the town's own builders do not make on their own: palisades,
// stone walls, a gate, a timber cage of a jail, a plank bridge, rocks, woodpiles, log stacks, a
// cart, and water (ponds and streams). They are built with the houses' own mesh builder and
// photographed materials (houses.js Mesh and mats), so they sit in the scene as the generated
// houses and clutter do.
//
// Point pieces are built about their own foot (0, 0, ground 0); drawn pieces (walls, streams) are
// built along their line in the corner's frame, about the line's middle. Each returns
// { group, occ: [boxes for the light bake], r (plan radius), h (height) }.
import * as THREE from "three";
import { Mesh } from "./houses.js";

const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const oakC = (k) => [0.62 + 0.25 * hash(k), 0.56 + 0.2 * hash(k), 0.5 + 0.16 * hash(k), 0.6 + 0.4 * hash(k * 1.7)];
const stoneC = (k) => [0.72 + 0.2 * hash(k), 0.7 + 0.18 * hash(k), 0.66 + 0.16 * hash(k), 0.9];

/// The meshes of a set of builders as one group, each sharing the houses' material.
function finish(M, mats, name) {
  const group = new THREE.Group(); group.name = name;
  for (const [k, m] of Object.entries(M)) {
    if (!m.i.length) continue;
    const mesh = new THREE.Mesh(m.geometry(), mats[k]);
    mesh.castShadow = k !== "glass"; mesh.receiveShadow = true; mesh.name = "edit-" + k;
    group.add(mesh);
  }
  return group;
}
const meshes = () => ({ stone: new Mesh(), oak: new Mesh(), clay: new Mesh(), thatch: new Mesh(), glass: new Mesh() });

/// A round log (six-sided) or a split billet (four-sided) along axis ax (unit, plan x y z), centre C.
function log(m, C, ax, r, len, k, sides = 6) {
  const a = ax, up = Math.abs(a[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0];
  let e1 = [a[1] * up[2] - a[2] * up[1], a[2] * up[0] - a[0] * up[2], a[0] * up[1] - a[1] * up[0]];
  const l1 = Math.hypot(...e1); e1 = e1.map((v) => v / l1);
  const e2 = [a[1] * e1[2] - a[2] * e1[1], a[2] * e1[0] - a[0] * e1[2], a[0] * e1[1] - a[1] * e1[0]];
  const bark = [0.42 + 0.12 * hash(k), 0.36 + 0.1 * hash(k), 0.3, 1], end = [1.25, 1.1, 0.88, 0.3];
  const ring = (s) => Array.from({ length: sides }, (_, i) => { const t = (i / sides) * Math.PI * 2 + hash(k) * 2, rr = r * (0.9 + 0.2 * hash(k + i));
    return [C[0] + a[0] * s + (e1[0] * Math.cos(t) + e2[0] * Math.sin(t)) * rr, C[1] + a[1] * s + (e1[1] * Math.cos(t) + e2[1] * Math.sin(t)) * rr, C[2] + a[2] * s + (e1[2] * Math.cos(t) + e2[2] * Math.sin(t)) * rr]; });
  const A = ring(-len / 2), B = ring(len / 2);
  for (let i = 0; i < sides; i++) {
    const j = (i + 1) % sides, t = ((i + 0.5) / sides) * Math.PI * 2 + hash(k) * 2;
    const n = [e1[0] * Math.cos(t) + e2[0] * Math.sin(t), e1[1] * Math.cos(t) + e2[1] * Math.sin(t), e1[2] * Math.cos(t) + e2[2] * Math.sin(t)];
    m.quad(A[i], A[j], B[j], B[i], n, [[i * 0.1, 0], [(i + 1) * 0.1, 0], [(i + 1) * 0.1, len / 1.2], [i * 0.1, len / 1.2]], bark);
  }
  for (const [R, sg] of [[A, -1], [B, 1]]) {
    const c = [C[0] + a[0] * sg * len / 2, C[1] + a[1] * sg * len / 2, C[2] + a[2] * sg * len / 2];
    for (let i = 0; i < sides; i++) m.tri(c, R[i], R[(i + 1) % sides], [a[0] * sg, a[1] * sg, a[2] * sg], [[0.5, 0.5], [0.5 + r, 0.5], [0.5, 0.5 + r]], end);
  }
}

/// A sharpened stake: a squared post with a four-sided point.
function stake(m, x, y, z0, h, w, rot, col) {
  const ex = [Math.cos(rot), Math.sin(rot)], ey = [-ex[1], ex[0]], tip = h * 0.12;
  m.box(x, y, z0 + (h - tip) / 2 - 0.3, w, w, (h - tip) / 2 + 0.3, ex, ey, 1.2, col);
  const T = [x, y, z0 + h], zc = z0 + h - tip;
  const P = [[1, 1], [-1, 1], [-1, -1], [1, -1]].map(([i, j]) => [x + ex[0] * w * i + ey[0] * w * j, y + ex[1] * w * i + ey[1] * w * j, zc]);
  for (let i = 0; i < 4; i++) { const a = P[i], b = P[(i + 1) % 4], n = [(a[0] + b[0]) / 2 - x, (a[1] + b[1]) / 2 - y, w * 0.6]; m.tri(a, b, T, n, [[0, 0], [0.2, 0], [0.1, 0.3]], col); }
}

/// Points every `step` metres along a line.
function resample(p, step) {
  const out = [];
  for (let i = 1; i < p.length; i++) {
    const [ax, ay] = p[i - 1], [bx, by] = p[i], L = Math.hypot(bx - ax, by - ay), n = Math.max(1, Math.round(L / step));
    for (let k = i === 1 ? 0 : 1; k <= n; k++) out.push([ax + (bx - ax) * k / n, ay + (by - ay) * k / n, Math.atan2(by - ay, bx - ax)]);
  }
  return out;
}
const centre = (p) => { let x = 0, y = 0; for (const q of p) { x += q[0]; y += q[1]; } return [x / p.length, y / p.length]; };
/// Move a world-built group's geometry so the pivot (c, ground z0) is its origin.
function about(group, c, z0) {
  group.traverse((o) => { if (o.isMesh) o.geometry.translate(-c[0], -z0, c[1]); });
}

// ---------------------------------------------------------------- drawn pieces
export function palisade(p, { hAt, mats, seed = 1 }) {
  const M = meshes(), pts = resample(p, 0.27), c = centre(p), z0 = hAt(...c);
  pts.forEach(([x, y, a], i) => {
    const h = 2.3 + hash(seed + i * 1.7) * 0.5, w = 0.1 + hash(seed + i) * 0.03;
    stake(M.oak, x, y, hAt(x, y), h, w, a + (hash(i * 3.1) - 0.5) * 0.3, oakC(seed + i));
  });
  // two rails lashed across the back
  for (let i = 1; i < p.length; i++) {
    const [ax, ay] = p[i - 1], [bx, by] = p[i], L = Math.hypot(bx - ax, by - ay); if (L < 0.2) continue;
    const ex = [(bx - ax) / L, (by - ay) / L], ey = [-ex[1], ex[0]], mx = (ax + bx) / 2 - ey[0] * 0.18, my = (ay + by) / 2 - ey[1] * 0.18, z = hAt((ax + bx) / 2, (ay + by) / 2);
    for (const hz of [0.7, 1.75]) M.oak.box(mx, my, z + hz, L / 2 + 0.1, 0.06, 0.07, ex, ey, 1.2, oakC(seed + i * 9));
  }
  const group = finish(M, mats, "palisade"); about(group, c, z0);
  return { group, occ: boxesAlong(p, 0.2, 2.5, hAt), h: 2.7 };
}

export function stoneWall(p, { hAt, mats, seed = 1 }) {
  const M = meshes(), c = centre(p), z0 = hAt(...c);
  for (let i = 1; i < p.length; i++) {
    const [ax, ay] = p[i - 1], [bx, by] = p[i], L = Math.hypot(bx - ax, by - ay); if (L < 0.2) continue;
    const ex = [(bx - ax) / L, (by - ay) / L], ey = [-ex[1], ex[0]];
    for (let row = 0; row < 4; row++) {
      let s = (row % 2) * 0.3;
      while (s < L) {
        const w = Math.min(L - s, 0.45 + hash(seed + s * 7 + row) * 0.4), m = s + w / 2, x = ax + ex[0] * m, y = ay + ex[1] * m, z = hAt(x, y);
        const hh = 0.17 + hash(seed + s * 3 + row) * 0.06, th = 0.34 - row * 0.03;
        M.stone.box(x + ey[0] * (hash(s + row) - 0.5) * 0.05, y + ey[1] * (hash(s + row) - 0.5) * 0.05, z - 0.1 + row * 0.36 + hh, w / 2 - 0.015, th, hh, ex, ey, 1.0, stoneC(seed + s * 5 + row));
        s += w;
      }
    }
    // rough cope stones on edge
    for (let s = 0.15; s < L; s += 0.3) { const x = ax + ex[0] * s, y = ay + ex[1] * s, z = hAt(x, y); M.stone.box(x, y, z + 1.42, 0.12, 0.3, 0.16 + hash(s * 9) * 0.05, ex, ey, 1.0, stoneC(seed + s)); }
  }
  const group = finish(M, mats, "stone-wall"); about(group, c, z0);
  return { group, occ: boxesAlong(p, 0.35, 1.6, hAt, 0.45), h: 1.6 };
}
function boxesAlong(p, b, h, hAt, alb = 0.3) {
  const out = [];
  for (let i = 1; i < p.length; i++) {
    const [ax, ay] = p[i - 1], [bx, by] = p[i], L = Math.hypot(bx - ax, by - ay); if (L < 0.2) continue;
    const z = hAt((ax + bx) / 2, (ay + by) / 2);
    out.push({ c: [(ax + bx) / 2, (ay + by) / 2], u: [(bx - ax) / L, (by - ay) / L], a: L / 2, b, eave: z + h, ridge: z + h, alb });
  }
  return out;
}

// ---------------------------------------------------------------- water
let waterMat = null;
export function water(U) {
  if (waterMat) return waterMat;
  waterMat = new THREE.MeshStandardMaterial({ color: 0x23261c, roughness: 0.1, metalness: 0.05, envMapIntensity: 1.3, transparent: true, opacity: 0.97 });
  waterMat.onBeforeCompile = (s) => {
    s.uniforms.uTime = U.uTime;
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vWw;").replace("#include <worldpos_vertex>", "#include <worldpos_vertex>\nvWw = (modelMatrix * vec4(transformed, 1.0)).xyz;");
    s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec3 vWw; uniform float uTime;")
      .replace("#include <normal_fragment_maps>", `#include <normal_fragment_maps>
        { vec2 p = vWw.xz; float t = uTime;
          vec2 g = vec2(cos(p.x * 1.7 + t * 1.1) + 0.6 * cos(p.x * 3.9 - p.y * 2.3 + t * 1.7), sin(p.y * 1.9 - t * 0.9) + 0.6 * sin(p.y * 4.3 + p.x * 2.9 - t * 1.5)) * 0.05;
          normal = normalize(normal + (viewMatrix * vec4(g.x, 0.0, g.y, 0.0)).xyz); }`)
      .replace("#include <color_fragment>", `#include <color_fragment>
        // silt toward the shallow edge (vertex colour alpha carries how far in from the bank)
        diffuseColor.rgb = mix(vec3(0.24, 0.2, 0.14), diffuseColor.rgb, smoothstep(0.0, 0.6, vColor.a));
        diffuseColor.a = opacity * smoothstep(0.0, 0.3, vColor.a);`);
  };
  waterMat.vertexColors = true;
  return waterMat;
}

/// A pond: an uneven round of still water about r metres across its middle, built about its centre.
export function pond({ U, seed = 1, r = 5 }) {
  const N = 40, P = [0, 0.05, 0], C = [1, 1, 1, 1], I = [], outline = [];
  for (let i = 0; i < N; i++) {
    const t = (i / N) * Math.PI * 2, rr = r * (0.8 + 0.25 * Math.sin(t * 2 + seed) + 0.12 * Math.sin(t * 5 + seed * 3) + 0.1 * hash(seed + i));
    outline.push([Math.cos(t) * rr, Math.sin(t) * rr]);
  }
  // two rings: the bank (clear, silty) and the open water
  for (const [k, al] of [[1, 0], [0.8, 0.55]]) for (const [x, y] of outline) { P.push(x * k, 0.05, -y * k); C.push(1, 1, 1, al); }
  for (let i = 0; i < N; i++) { const j = (i + 1) % N; I.push(0, 1 + N + i, 1 + N + j, 1 + N + i, 1 + i, 1 + j, 1 + N + i, 1 + j, 1 + N + j); }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(C, 4));
  g.setAttribute("normal", new THREE.Float32BufferAttribute(P.map((_, i) => (i % 3 === 1 ? 1 : 0)), 3)); g.setIndex(I);
  const m = new THREE.Mesh(g, water(U)); m.receiveShadow = true; m.name = "edit-water"; m.renderOrder = 2;
  const group = new THREE.Group(); group.name = "pond"; group.add(m);
  return { group, occ: [], outline, h: 0.1 };
}

/// A stream along a line: a ribbon of moving water w metres wide, each vertex on the ground.
export function stream(p, { U, hAt, w = 4.2 }) {
  const pts = resample(p, 1.0), c = centre(p), z0 = hAt(...c), P = [], C = [], I = [];
  pts.forEach(([x, y], i) => {
    const a = pts[Math.min(pts.length - 1, i + 1)], b = pts[Math.max(0, i - 1)], dx = a[0] - b[0], dy = a[1] - b[1], L = Math.hypot(dx, dy) || 1;
    const nx = -dy / L, ny = dx / L, ww = w * (0.85 + 0.3 * hash(i * 0.37));
    for (const [k, al] of [[-0.5, 0], [-0.32, 0.6], [0.32, 0.6], [0.5, 0]]) { const X = x + nx * ww * k, Y = y + ny * ww * k; P.push(X - c[0], hAt(X, Y) + 0.06 - z0, -(Y - c[1])); C.push(1, 1, 1, al); }
    if (i) { const o = (i - 1) * 4; for (let s = 0; s < 3; s++) I.push(o + s, o + 4 + s, o + s + 1, o + s + 1, o + 4 + s, o + 5 + s); }
  });
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(C, 4));
  g.setAttribute("normal", new THREE.Float32BufferAttribute(P.map((_, i) => (i % 3 === 1 ? 1 : 0)), 3)); g.setIndex(I);
  const m = new THREE.Mesh(g, water(U)); m.receiveShadow = true; m.name = "edit-water"; m.renderOrder = 2;
  const group = new THREE.Group(); group.name = "stream"; group.add(m);
  return { group, occ: [], h: 0.1, w };
}

// ---------------------------------------------------------------- point pieces (about their foot)
export function gate({ mats, seed = 1 }) {
  const M = meshes(), ex = [1, 0], ey = [0, 1], c = oakC(seed);
  for (const sd of [-1, 1]) M.oak.box(sd * 2.0, 0, 1.6, 0.2, 0.2, 1.9, ex, ey, 1.2, c);
  M.oak.box(0, 0, 3.35, 2.45, 0.22, 0.16, ex, ey, 1.2, oakC(seed + 1));
  // a little roof over the lintel
  for (const sd of [-1, 1]) M.clay.quad([-2.6, 0, 3.95], [2.6, 0, 3.95], [2.6, sd * 0.7, 3.5], [-2.6, sd * 0.7, 3.5], [0, sd * 0.6, 1], [[0, 0], [1.3, 0], [1.3, 0.25], [0, 0.25]], [0.75, 0.52, 0.42, 0.8]);
  M.oak.quad([-2.45, 0.02, 3.5], [2.45, 0.02, 3.5], [0, 0.02, 3.95], [0, 0.02, 3.95], [0, 1, 0], [[0, 0], [2, 0], [1, 0.4], [1, 0.4]], c);
  // two leaves of upright planks on ledges and a brace, one standing a little open
  for (const sd of [-1, 1]) {
    const open = sd > 0 ? 0.45 : 0.08, hx = sd * 1.8, hy = 0;
    const dx = [-sd * Math.cos(open), -Math.sin(open)], dy = [-dx[1], dx[0]];
    for (let i = 0; i < 9; i++) { const t = 0.1 + i * 0.2; M.oak.box(hx + dx[0] * t, hy + dx[1] * t, 1.35, 0.095, 0.035, 1.25 - hash(i + sd) * 0.05, dx, dy, 1.2, oakC(seed + i * 3 + sd)); }
    for (const z of [0.5, 2.2]) M.oak.box(hx + dx[0] * 0.9, hy + dx[1] * 0.9 + dy[1] * 0.06, z, 0.85, 0.03, 0.08, dx, dy, 1.2, c);
  }
  return { group: finish(M, mats, "gate"), occ: [{ c: [0, 0], u: [1, 0], a: 2.2, b: 0.3, eave: 3.9, ridge: 3.9, alb: 0.3 }], r: 2.6, h: 4 };
}

export function jail({ mats, seed = 1 }) {
  const M = meshes(), ex = [1, 0], ey = [0, 1], A = 1.7, c = oakC(seed), dark = [0.42, 0.36, 0.3, 1];
  M.stone.box(0, 0, 0.12, A + 0.25, A + 0.25, 0.22, ex, ey, 1.5, stoneC(seed));
  for (const [i, j] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) M.oak.box(i * A, j * A, 1.5, 0.14, 0.14, 1.3, ex, ey, 1.2, dark);
  for (const z of [0.38, 2.75]) { M.oak.box(0, -A, z, A + 0.12, 0.12, 0.1, ex, ey, 1.2, c); M.oak.box(0, A, z, A + 0.12, 0.12, 0.1, ex, ey, 1.2, c); M.oak.box(-A, 0, z, 0.12, A + 0.12, 0.1, ex, ey, 1.2, c); M.oak.box(A, 0, z, 0.12, A + 0.12, 0.1, ex, ey, 1.2, c); }
  // the bars: squared beams close together, a door frame on the front with a heavy bar across
  for (let s = -A + 0.3; s < A - 0.1; s += 0.3) {
    for (const sd of [-1, 1]) { M.oak.box(s, sd * A, 1.56, 0.055, 0.055, 1.12, ex, ey, 1.2, oakC(seed + s * 7 + sd)); M.oak.box(sd * A, s, 1.56, 0.055, 0.055, 1.12, ex, ey, 1.2, oakC(seed + s * 5 - sd)); }
  }
  M.oak.box(0, -A - 0.09, 1.5, 0.9, 0.05, 0.08, ex, ey, 1.2, dark);
  // plank roof under a thatch cap
  for (const sd of [-1, 1]) M.thatch.quad([-A - 0.35, 0, 3.5], [A + 0.35, 0, 3.5], [A + 0.35, sd * (A + 0.4), 2.82], [-A - 0.35, sd * (A + 0.4), 2.82], [0, sd * 0.8, 1], [[0, 0], [1.4, 0], [1.4, 0.8], [0, 0.8]], [0.8, 0.72, 0.58, 0.7]);
  for (const sd of [-1, 1]) M.oak.tri([sd * A, -A, 2.85], [sd * A, A, 2.85], [sd * A, 0, 3.45], [sd, 0, 0], [[0, 0], [1, 0], [0.5, 0.4]], c);
  return { group: finish(M, mats, "jail"), occ: [{ c: [0, 0], u: [1, 0], a: A + 0.3, b: A + 0.3, eave: 2.9, ridge: 3.5, alb: 0.25 }], r: 2.6, h: 3.6 };
}

export function bridge({ mats, seed = 1, L = 10, W = 3 }) {
  const M = meshes(), ex = [1, 0], ey = [0, 1], hl = L / 2, arch = (x) => 0.35 + 0.65 * (1 - (x / hl) ** 2);
  for (let x = -hl; x <= hl; x += 0.32) {
    const z = arch(x), sl = Math.atan(-1.3 * x / (hl * hl) * 1.0);
    M.oak.obox([x, (hash(seed + x) - 0.5) * 0.08, z], [Math.cos(sl) * 0.14, 0, Math.sin(sl) * 0.14], [0, W / 2 + hash(x * 3) * 0.12, 0], [-Math.sin(sl) * 0.035, 0, Math.cos(sl) * 0.035], 1.2, oakC(seed + x * 3.3));
  }
  const seg = 8;
  for (let k = 0; k < seg; k++) {
    const x0 = -hl + (L * k) / seg, x1 = -hl + (L * (k + 1)) / seg, xm = (x0 + x1) / 2, z0 = arch(x0), z1 = arch(x1), len = Math.hypot(x1 - x0, z1 - z0), d = [(x1 - x0) / len, 0, (z1 - z0) / len];
    for (const sd of [-1, 1]) {
      M.oak.obox([xm, sd * (W / 2 - 0.3), (z0 + z1) / 2 - 0.16], d.map((v) => v * len / 2), [0, 0.12, 0], [-d[2] * 0.13, 0, d[0] * 0.13], 1.2, oakC(seed + 40));   // stringers
      M.oak.obox([xm, sd * (W / 2 + 0.05), (z0 + z1) / 2 + 0.95], d.map((v) => v * len / 2), [0, 0.05, 0], [-d[2] * 0.05, 0, d[0] * 0.05], 1.2, oakC(seed + 41));   // hand rail
    }
  }
  for (let k = 0; k <= seg; k += 2) { const x = -hl + (L * k) / seg, z = arch(x); for (const sd of [-1, 1]) M.oak.box(x, sd * (W / 2 + 0.05), z + 0.42, 0.06, 0.06, 0.55, ex, ey, 1.2, oakC(seed + k)); }
  for (const sx of [-1, 1]) for (const sd of [-1, 1]) M.oak.box(sx * (hl - 0.3), sd * (W / 2 - 0.3), 0.1, 0.14, 0.14, 0.6, ex, ey, 1.2, oakC(seed + 7));   // piles
  return { group: finish(M, mats, "bridge"), occ: [], r: hl + 0.5, h: 2 };
}

export function rock({ mats, seed = 1 }) {
  const ico = new THREE.IcosahedronGeometry(1, 2), p = ico.attributes.position, M = meshes();
  const sx = 1.1 + hash(seed) * 0.6, sy = 0.8 + hash(seed + 1) * 0.5, sz = 0.55 + hash(seed + 2) * 0.35;
  const d = (x, y, z) => 1 + 0.18 * Math.sin(x * 3.1 + seed) * Math.sin(y * 2.7 + seed * 2) + 0.12 * Math.sin(z * 4.3 + x * 2 + seed);
  // plan x, y and up z; the bottom pressed flat and sunk into the ground
  const V = (i) => { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = d(x, y, z); return [x * sx * k, z * sy * k, Math.max(-0.2, y) * sz * k - 0.12]; };
  const col = stoneC(seed + 3).map((v, i) => (i < 3 ? v * 0.95 : 0.95));
  M.stone.cb = 0;
  for (let i = 0; i < p.count; i += 3) {
    const a = V(i), b = V(i + 1), c = V(i + 2), m = [(a[0] + b[0] + c[0]) / 3, (a[1] + b[1] + c[1]) / 3, (a[2] + b[2] + c[2]) / 3];
    const e1 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], e2 = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
    let n = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]];
    if (n[0] * m[0] + n[1] * m[1] + n[2] * (m[2] + 0.1) < 0) n = n.map((v) => -v);   // facing out from the middle
    const L = Math.hypot(...n) || 1; n = n.map((v) => v / L);
    M.stone.tri(a, b, c, n, [a, b, c].map((q) => [(q[0] + q[1]) * 0.45, q[2] * 0.45 + q[0] * 0.2]), col);
  }
  return { group: finish(M, mats, "rock"), occ: [], r: Math.max(sx, sy), h: sz };
}

export function woodpile({ mats, seed = 1, len = 2.2 }) {
  const M = meshes(), rows = 5;
  for (let row = 0; row < rows; row++) for (let i = 0; i < Math.round(len / 0.17) - row; i++) {
    const a = -len / 2 + (i + 0.5 + row * 0.5) * 0.17;
    log(M.oak, [a, (hash(seed + i * 3 + row) - 0.5) * 0.08, 0.06 + row * 0.14], [0, 1, 0], 0.078, 0.76 + hash(seed + i + row * 7) * 0.16, seed * 31 + i * 7 + row, 4);
  }
  return { group: finish(M, mats, "woodpile"), occ: [], r: len / 2 + 0.3, h: 0.8 };
}

export function logStack({ mats, seed = 1 }) {
  const M = meshes();
  const lay = [[-0.34, 0.16], [0, 0.16], [0.34, 0.16], [-0.17, 0.44], [0.17, 0.44], [0, 0.7]];
  lay.forEach(([y, z], i) => log(M.oak, [(hash(seed + i) - 0.5) * 0.3, y, z], [1, 0, 0], 0.16 + 0.03 * hash(seed + i * 5), 3.2 + hash(seed + i) * 0.8, seed * 13 + i));
  return { group: finish(M, mats, "logs"), occ: [], r: 2, h: 0.9 };
}

export function cart({ mats, seed = 1 }) {
  const M = meshes(), ex = [1, 0], ey = [0, 1], c = oakC(seed + 9), r = 0.62, z = r + 0.12;
  for (let i = 0; i < 5; i++) M.oak.box(-0.48 + i * 0.24, 0, z, 0.11, 1.0, 0.025, ex, ey, 1.2, oakC(seed + i));
  for (const sd of [-1, 1]) {
    M.oak.box(sd * 0.6, 0, z + 0.2, 0.018, 1.0, 0.16, ex, ey, 1.2, c);
    M.oak.obox([sd * 0.42, 1.95, z * 0.55], [0.035, 0, 0], [0, 1.05, -z * 0.35], [0, 0.012, 0.035], 1.2, c);
    for (let i = 0; i < 12; i++) {
      const t = (i / 12) * Math.PI * 2, rad = [0, Math.cos(t), Math.sin(t)], tan = [0, -Math.sin(t), Math.cos(t)];
      M.oak.obox([sd * 0.8, rad[1] * r, r + rad[2] * r], [0.045, 0, 0], tan.map((v) => v * (Math.PI * r / 12 + 0.012)), rad.map((v) => v * 0.05), 1.2, c);
    }
    for (let i = 0; i < 8; i++) {
      const t = (i / 8) * Math.PI * 2 + 0.2, rad = [0, Math.cos(t), Math.sin(t)];
      M.oak.obox([sd * 0.8, rad[1] * r * 0.5, r + rad[2] * r * 0.5], [0.022, 0, 0], [0, -rad[2] * 0.022, rad[1] * 0.022], rad.map((v) => v * r * 0.48), 1.2, c);
    }
  }
  M.oak.box(0, 0, r, 0.86, 0.04, 0.04, ex, ey, 1.2, c);
  return { group: finish(M, mats, "cart"), occ: [], r: 2.2, h: 1.2 };
}
