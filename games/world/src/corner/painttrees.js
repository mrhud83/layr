// Painted trees, after the way a feature-animation background painter draws them: a crown is a
// cluster of distinct soft masses (5-12 clumps by kind and size), each a lumpy rounded volume
// painted warm and light on top, cool and dark underneath, with a soft terminator, a little light
// through the rim and a few dabs of leaf clusters fixed to the tree; the trunk and limbs run up
// between and under the clumps. Nothing is scanned: every tree is generated here.
//
// The ink: each clump and limb carries an inverted shell drawn in the same draw (its triangles
// turned inside out, pushed out across the screen by a line's width in the vertex shader), so the
// line is the clump's silhouette as seen from where the eye is now: it moves round the clump as
// the eye orbits, marks where one clump passes in front of another and the outer contour of the
// crown, and nowhere else. Its width is set per vertex from noise fixed to the tree (broken,
// scalloped), heavier on the side away from the sun and lost where the sun falls full, heavier on
// the crown's outer contour than where clumps overlap, thinner with distance and gone far off.
// Fine twigs are pen lines (camera-facing ribbons, same draw), seen when the crown is thin or bare.
//
// Seasons (season.js): from the date (?date=YYYY-MM-DD to preview). Deciduous kinds are bare in
// winter (trunk, limbs and twigs drawn), bud pale and small in spring, full in summer and turn
// in autumn; the evergreens (holly, magnolia, pine, box) keep their masses.
//
// Kinds for Alexandria: oak (broad, irregular clumps with gaps), maple (rounded dome), tulip
// poplar (tall oval), sycamore (open, pale mottled limbs), holly (dense dark cone), magnolia
// (dense dark dome), pine (layered flat masses), box (low bush). Each kind is one geometry per
// detail level (near, middle, far), instanced: up to 3 draws a kind in view; every tree turned,
// sized and tinted its own way.
import * as THREE from "three";
import { mergeVertices } from "three/addons/utils/BufferGeometryUtils.js";
import { seasonAt, parseDate } from "./season.js";

const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
function rng(seed) { let a = (seed * 2654435761) >>> 0; return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function vn3(x, y, z) {
  const ix = Math.floor(x), iy = Math.floor(y), iz = Math.floor(z), fx = x - ix, fy = y - iy, fz = z - iz;
  const h = (a, b, c) => hash(a * 157.31 + b * 113.17 + c * 71.93);
  const s = (t) => t * t * (3 - 2 * t), u = s(fx), v = s(fy), w = s(fz);
  const l = (a, b, t) => a + (b - a) * t;
  return l(l(l(h(ix, iy, iz), h(ix + 1, iy, iz), u), l(h(ix, iy + 1, iz), h(ix + 1, iy + 1, iz), u), v),
    l(l(h(ix, iy, iz + 1), h(ix + 1, iy, iz + 1), u), l(h(ix, iy + 1, iz + 1), h(ix + 1, iy + 1, iz + 1), u), v), w);
}

/// The kinds (a tree of height 1: the instance scales it). rx/ry the crown's half breadth and
/// half height round cy; n clumps of radius r; squash flattens them; gap keeps them apart (sky
/// and limbs between); cone narrows the crown upward; colours are albedos (lit, shade, autumn).
export const SPECIES = {
  oak: { ever: 0, trunk: 0.28, rx: 0.38, ry: 0.27, cy: 0.63, n: [10, 11], r: [0.11, 0.16], squash: 0.86, gap: 0.1, core: 1, trunkR: 0.03, lean: 0.06,
    bark: [0.34, 0.29, 0.24], lit: [0.38, 0.43, 0.19], shade: [0.09, 0.15, 0.16], aut: [0.46, 0.25, 0.07] },
  maple: { ever: 0, trunk: 0.26, rx: 0.38, ry: 0.32, cy: 0.62, n: [9, 11], r: [0.12, 0.17], squash: 0.86, gap: 0.12, core: 1, trunkR: 0.026, lean: 0.03,
    bark: [0.37, 0.33, 0.28], lit: [0.4, 0.45, 0.2], shade: [0.09, 0.16, 0.16], aut: [0.68, 0.17, 0.05] },
  poplar: { ever: 0, trunk: 0.32, rx: 0.19, ry: 0.36, cy: 0.64, n: [7, 9], r: [0.09, 0.13], squash: 0.92, gap: 0.1, core: 1, leader: 1, trunkR: 0.022, lean: 0.02,
    bark: [0.41, 0.38, 0.32], lit: [0.42, 0.47, 0.21], shade: [0.1, 0.17, 0.16], aut: [0.74, 0.56, 0.1] },
  sycamore: { ever: 0, trunk: 0.36, rx: 0.44, ry: 0.27, cy: 0.66, n: [8, 10], r: [0.08, 0.13], squash: 0.84, gap: 0.3, pale: 1, trunkR: 0.026, lean: 0.07,
    bark: [0.66, 0.63, 0.55], lit: [0.43, 0.46, 0.22], shade: [0.11, 0.17, 0.17], aut: [0.58, 0.42, 0.14] },
  holly: { ever: 1, trunk: 0.07, rx: 0.27, ry: 0.45, cy: 0.5, cone: 0.75, n: [8, 10], r: [0.1, 0.14], squash: 0.95, gap: 0.02, core: 2, leader: 1, trunkR: 0.02, lean: 0.01,
    bark: [0.42, 0.4, 0.36], lit: [0.24, 0.3, 0.14], shade: [0.05, 0.1, 0.11] },
  magnolia: { ever: 1, trunk: 0.14, rx: 0.36, ry: 0.37, cy: 0.55, cone: 0.35, n: [8, 10], r: [0.12, 0.17], squash: 0.9, gap: 0.06, core: 1, leader: 1, trunkR: 0.022, lean: 0.02,
    bark: [0.45, 0.42, 0.38], lit: [0.28, 0.34, 0.16], shade: [0.06, 0.11, 0.11] },
  pine: { ever: 1, trunk: 0.42, layered: [5, 7], rx: 0.3, ry: 0.3, cy: 0.7, r: [0.11, 0.16], squash: 0.42, leader: 1, trunkR: 0.022, lean: 0.03,
    bark: [0.44, 0.29, 0.19], lit: [0.3, 0.35, 0.17], shade: [0.06, 0.11, 0.12] },
  box: { ever: 1, bush: 1, trunk: 0, rx: 0.42, ry: 0.32, cy: 0.42, n: [4, 6], r: [0.24, 0.33], squash: 0.82, gap: 0, core: 1, trunkR: 0,
    bark: [0.3, 0.28, 0.25], lit: [0.3, 0.37, 0.16], shade: [0.06, 0.12, 0.11] },
};
const NAMES = Object.keys(SPECIES);
// (the colours above are as a painter mixes them, display values: the shader wants linear albedo)
const lin = (c) => new THREE.Vector3(...c.map((x) => Math.pow(x, 2.2)));

/// The map's tree kinds (world.js, edit.js) -> painted kinds, chosen per tree. Kept for callers.
export const KINDS = { olive: { h: 5 }, birch: { h: 4.5 }, broad: { h: 19 }, broad2: { h: 19 } };
function speciesOf(t) {
  if (SPECIES[t.kind]) return t.kind;
  const h = hash(t.x * 0.71 + t.y * 1.37 + 0.5);
  if (t.h < 3.2) return "box";
  if (t.kind === "broad") return h < 0.34 ? "oak" : h < 0.58 ? "maple" : h < 0.74 ? "poplar" : h < 0.9 ? "sycamore" : "magnolia";
  if (t.kind === "broad2") return h < 0.34 ? "holly" : h < 0.6 ? "oak" : h < 0.8 ? "pine" : "magnolia";
  if (t.kind === "olive") return h < 0.4 ? "maple" : h < 0.7 ? "magnolia" : "holly";
  return h < 0.4 ? "poplar" : h < 0.8 ? "maple" : "sycamore";   // young broadleaves
}

// ---- generating a kind ----
function clumpsOf(sp, R) {
  const out = [];
  const top = (c) => c.y + c.r * sp.squash;
  if (sp.layered) {
    const n = sp.layered[0] + Math.floor(R() * (sp.layered[1] - sp.layered[0] + 1));
    for (let i = 0; i < n; i++) {
      const f = i / (n - 1), y = sp.cy - sp.ry + f * sp.ry * 2 * 0.92, rad = sp.rx * (1 - 0.7 * f) + 0.04;
      const k = f > 0.8 || out.length >= 10 ? 1 : 1 + (R() < 0.6 ? 1 : 0);
      for (let j = 0; j < k; j++) {
        const a = R() * 6.283, off = k > 1 ? rad * (0.25 + 0.2 * R()) : rad * 0.12 * R();
        out.push({ x: Math.cos(a) * off, y: y + (R() - 0.5) * 0.03, z: Math.sin(a) * off, r: rad * (k > 1 ? 0.72 : 0.85) * (0.9 + 0.2 * R()), sq: sp.squash * (0.85 + 0.3 * R()) });
      }
    }
    return out;
  }
  const want = Math.min(12 - (sp.core || 0), sp.n[0] + Math.floor(R() * (sp.n[1] - sp.n[0] + 1)));
  for (let k = 0; k < (sp.core || 0); k++) out.push({ x: (R() - 0.5) * 0.05, y: sp.cy + (k ? sp.ry * 0.35 : -sp.ry * 0.05), z: (R() - 0.5) * 0.05, r: sp.r[1] * (k ? 0.95 : 1.15), sq: sp.squash });
  for (let tries = 0; tries < 900 && out.length < want + (sp.core || 0); tries++) {
    let dx = R() * 2 - 1, dy = R() * 2 - 1, dz = R() * 2 - 1; const l = Math.hypot(dx, dy, dz); if (l > 1 || l < 0.1) continue;
    dx /= l; dy /= l; dz /= l;
    if (dy < -0.55 && R() < 0.7) continue;   // few clumps hang low under the crown
    const f = 0.3 + 0.66 * Math.sqrt(R()), cone = 1 - (sp.cone || 0) * (dy * 0.5 + 0.5);
    const c = { x: dx * sp.rx * f * cone, y: sp.cy + dy * sp.ry * f, z: dz * sp.rx * f * cone, r: sp.r[0] + (sp.r[1] - sp.r[0]) * R() * (0.7 + 0.3 * cone), sq: sp.squash * (0.9 + 0.2 * R()) };
    if (top(c) > 0.99) c.y = 0.99 - c.r * c.sq;
    if (c.y - c.r * c.sq < sp.trunk * 0.92) continue;
    if (out.some((o) => Math.hypot(o.x - c.x, (o.y - c.y) * 1.2, o.z - c.z) < (o.r + c.r) * (0.62 + sp.gap * 0.7))) continue;
    out.push(c);
  }
  return out;
}

// a lumpy rounded mass: an icosphere pushed by noise (big lumps and a scalloped edge), the
// underside a little flatter, squashed and stretched its own way
const unitSphere = new Map();
function blob(c, detail, seed) {
  if (!unitSphere.has(detail)) { const u = new THREE.IcosahedronGeometry(1, detail); u.deleteAttribute("normal"); u.deleteAttribute("uv"); unitSphere.set(detail, mergeVertices(u)); }
  const g = unitSphere.get(detail).clone();
  const P = g.attributes.position, sx = 0.9 + 0.25 * hash(seed * 3.1), sz = 0.9 + 0.25 * hash(seed * 5.3);
  for (let i = 0; i < P.count; i++) {
    let x = P.getX(i), y = P.getY(i), z = P.getZ(i);
    // big lumps, then a scalloped edge of smaller leaf masses
    const f = 1 + 0.36 * (vn3(x * 1.4 + seed * 7.1, y * 1.4 + seed, z * 1.4) - 0.5) + 0.2 * (vn3(x * 3.3 + seed, y * 3.3 + 3.3, z * 3.3 - seed) - 0.5);
    x *= f * sx; z *= f * sz; y *= f * (y < 0 ? 0.72 : 1) * c.sq;
    P.setXYZ(i, c.x + x * c.r, c.y + y * c.r, c.z + z * c.r);
  }
  g.computeVertexNormals();
  return g;
}

function bezier(a, m, b, n) { const out = []; for (let i = 0; i <= n; i++) { const t = i / n, u = 1 - t; out.push([u * u * a[0] + 2 * u * t * m[0] + t * t * b[0], u * u * a[1] + 2 * u * t * m[1] + t * t * b[1], u * u * a[2] + 2 * u * t * m[2] + t * t * b[2]]); } return out; }

/// One kind at one detail: wood (trunk, limbs), clumps, twigs, each paint part followed by its
/// inside-out ink shell. Index ranges: [twigs | wood + shell | leaves + shell].
function buildKind(name, lod) {
  const sp = SPECIES[name], R = rng(NAMES.indexOf(name) * 977 + 13);
  const cl = clumpsOf(sp, R);
  const pos = [], nrm = [], aC = [], aK = [], idx = [];
  const vert = (p, n, c, k) => { pos.push(p[0], p[1], p[2]); nrm.push(n[0], n[1], n[2]); aC.push(c[0], c[1], c[2]); aK.push(k[0], k[1], k[2], k[3]); return pos.length / 3 - 1; };
  const parts = { twig: [], wood: [], leaf: [] };   // triangles [a, b, c] by part (paint)
  // ---- wood ----
  const sides = lod === 0 ? 8 : lod === 1 ? 6 : lod === 2 ? 4 : 3, lsides = lod === 0 ? 5 : lod === 1 ? 4 : 3;
  const tube = (pts, rad, sd, seed) => {
    const base = pos.length / 3, up = new THREE.Vector3(), T = new THREE.Vector3(), N = new THREE.Vector3(), B = new THREE.Vector3();
    for (let i = 0; i < pts.length; i++) {
      const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)];
      T.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]).normalize();
      up.set(0, 1, 0); if (Math.abs(T.y) > 0.9) up.set(1, 0, 0);
      N.crossVectors(T, up).normalize(); B.crossVectors(T, N).normalize();
      for (let s = 0; s < sd; s++) {
        const an = (s / sd) * Math.PI * 2, cx = Math.cos(an), sy = Math.sin(an);
        const n = [N.x * cx + B.x * sy, N.y * cx + B.y * sy, N.z * cx + B.z * sy], r = rad[i];
        vert([pts[i][0] + n[0] * r, pts[i][1] + n[1] * r, pts[i][2] + n[2] * r], n, pts[i], [0, 0, seed, r]);
      }
    }
    for (let i = 0; i + 1 < pts.length; i++) for (let s = 0; s < sd; s++) {
      const a = base + i * sd + s, b = base + i * sd + (s + 1) % sd, c = a + sd, d = b + sd;
      parts.wood.push([a, c, b], [b, c, d]);
    }
  };
  const twigs = [];   // [a, b, width]
  if (!sp.bush) {
    const lean = [(R() - 0.5) * sp.lean * 2, (R() - 0.5) * sp.lean * 2];
    const F = [lean[0], sp.trunk, lean[1]];
    const topY = sp.leader ? sp.cy + sp.ry * 0.75 : sp.trunk;
    const trunkPts = [], trunkR = [];
    const nT = lod === 0 ? 8 : lod < 3 ? 4 : 2;
    for (let i = 0; i <= nT; i++) {
      const t = i / nT, y = topY * t, k = Math.min(1, y / sp.trunk);
      trunkPts.push([lean[0] * k + (sp.leader && y > sp.trunk ? lean[0] * 0.3 : 0), y, lean[1] * k]);
      trunkR.push(sp.trunkR * (1 + 0.45 * Math.pow(1 - Math.min(1, t * 3), 3)) * (sp.leader ? 1 - 0.8 * Math.max(0, (y - sp.trunk) / (topY - sp.trunk + 1e-6)) : 1));
    }
    tube(trunkPts, trunkR, sides, 0.1);
    // limbs: the same at every detail (their own random stream), so a tree keeps its shape as it
    // changes detail. Spreading kinds fork from the trunk's top into two to four main limbs, each
    // splitting to its clumps; kinds with a leader branch off it at each clump's height.
    const LR = rng(NAMES.indexOf(name) * 131 + 7), seg = lod === 0 ? 5 : lod === 1 ? 3 : lod === 2 ? 2 : 1;
    const keep = cl.map((c, ci) => ci).filter((ci) => !(cl[ci].r > sp.r[1] * 1.05 && ci < (sp.core || 0)));   // (the core masses sit on the trunk)
    const endOf = (c) => [c.x * 0.92, c.y - c.r * c.sq * 0.05, c.z * 0.92];   // (into the clump: the limb's end is hidden in summer)
    const limbs = new Map();   // clump -> its last limb's points
    const bend = (A, B, up, j) => { const L = Math.hypot(B[0] - A[0], B[1] - A[1], B[2] - A[2]); return [(A[0] + B[0]) / 2 + (LR() - 0.5) * L * 0.25, (A[1] + B[1]) / 2 + L * up * (0.5 + LR()), (A[2] + B[2]) / 2 + (LR() - 0.5) * L * 0.25]; };
    if (!sp.leader) {
      const ang = (ci) => Math.atan2(cl[ci].z - lean[1], cl[ci].x - lean[0]);
      const sorted = keep.slice().sort((p, q) => ang(p) - ang(q)), G = Math.min(sorted.length, sorted.length > 8 ? 4 : sorted.length > 4 ? 3 : 2), off = Math.floor(LR() * sorted.length);
      const groups = Array.from({ length: G }, () => []);
      sorted.forEach((ci, j) => groups[Math.floor(((j + off) % sorted.length) * G / sorted.length)].push(ci));
      for (const [gi, gr] of groups.entries()) {
        if (!gr.length) continue;
        const Cg = [0, 0, 0]; for (const ci of gr) { const E = endOf(cl[ci]); Cg[0] += E[0] / gr.length; Cg[1] += E[1] / gr.length; Cg[2] += E[2] / gr.length; }
        const t = 0.42 + 0.16 * LR(), P = [F[0] + (Cg[0] - F[0]) * t, F[1] + (Cg[1] - F[1]) * t * 0.8, F[2] + (Cg[2] - F[2]) * t];
        const pts = bezier(F, bend(F, P, 0.05, gi), P, seg);
        tube(pts, pts.map((_, i) => sp.trunkR * (0.66 - 0.3 * i / seg)), lsides + 1, hash(gi + 0.3));
        for (const ci of gr) {
          const c = cl[ci], E = endOf(c), q = bezier(P, bend(P, E, 0.1, ci), E, seg);
          const r0 = Math.min(sp.trunkR * 0.36, 0.004 + c.r * 0.06);
          tube(q, q.map((_, i) => r0 * (1 - 0.78 * i / seg)), lsides, hash(ci + 1.7));
          limbs.set(ci, q);
        }
      }
    } else {
      for (const ci of keep) {
        const c = cl[ci], sy = Math.min(c.y - c.r * c.sq * 0.6, topY * 0.95), k = Math.min(1, sy / Math.max(sp.trunk, 1e-3));
        const S = [lean[0] * k, Math.max(sy, sp.trunk * 0.7), lean[1] * k], E = endOf(c);
        const q = bezier(S, bend(S, E, sp.layered ? -0.02 : 0.08, ci), E, seg);
        const r0 = Math.min(sp.trunkR * 0.5, 0.004 + c.r * 0.06);
        tube(q, q.map((_, i) => r0 * (1 - 0.78 * i / seg)), lsides, hash(ci + 1.7));
        limbs.set(ci, q);
      }
    }
    // twigs: from each limb's end out through its clump, each forking (their own stream a clump)
    if (lod < 2) for (const [ci, pts] of limbs) {
      const c = cl[ci], TR = rng(NAMES.indexOf(name) * 997 + ci * 53 + 1), S = pts[0], nt = 7, fork = [];
      for (let j = 0; j < nt; j++) {
        const dir = [c.x - S[0] + (TR() - 0.5) * c.r * 2.4, c.y - S[1] + (TR() - 0.15) * c.r * 1.8, c.z - S[2] + (TR() - 0.5) * c.r * 2.4];
        if (sp.layered) dir[1] *= 0.25;
        const dl = Math.hypot(...dir), len = c.r * (0.8 + 0.6 * TR());
        const A = pts[pts.length - 1 - (j % 2)], B = [A[0] + dir[0] / dl * len, A[1] + dir[1] / dl * len, A[2] + dir[2] / dl * len];
        const Mid = [(A[0] + B[0]) / 2 + (TR() - 0.5) * len * 0.25, (A[1] + B[1]) / 2 + (TR() - 0.4) * len * 0.2, (A[2] + B[2]) / 2 + (TR() - 0.5) * len * 0.25];
        twigs.push([A, Mid, 1.15], [Mid, B, 0.85]);
        fork.push([Mid, B, dir.map((x) => x / dl), len]);
      }
      if (lod === 0) for (const [Mid, B, d, len] of fork) for (let f = 0; f < 2; f++) {
        const d2 = [d[0] + (TR() - 0.5) * 1.2, d[1] + (TR() - 0.2) * 0.9, d[2] + (TR() - 0.5) * 1.2], l2 = len * (0.35 + 0.25 * TR()), dl2 = Math.hypot(...d2), P0 = f ? B : Mid;
        twigs.push([P0, [P0[0] + d2[0] / dl2 * l2, P0[1] + d2[1] / dl2 * l2, P0[2] + d2[2] / dl2 * l2], 0.6]);
      }
    }
  }
  // ---- clumps ----
  const detail = [5, 3, 1, 0][lod];   // (three subdivides linearly: 720, 320, 80, 20 triangles a clump)
  for (const [ci, c] of cl.entries()) {
    const g = blob(c, detail, NAMES.indexOf(name) * 31 + ci * 7.7 + 1), P = g.attributes.position, Nn = g.attributes.normal, I = g.index.array, base = pos.length / 3, seed = hash(ci * 3.7 + 0.2);
    for (let i = 0; i < P.count; i++) vert([P.getX(i), P.getY(i), P.getZ(i)], [Nn.getX(i), Nn.getY(i), Nn.getZ(i)], [c.x, c.y, c.z], [1, 0, seed, c.r]);
    for (let i = 0; i < I.length; i += 3) parts.leaf.push([base + I[i], base + I[i + 1], base + I[i + 2]]);
  }
  // ---- index: twigs (each segment one quad, both windings), wood + its shell, leaves + their shell ----
  for (const [A, B, w] of twigs) {
    // (side in z: +-1 at the A end, +-2 at the B end, where the across direction turns over)
    const q = [vert(A, [0, 1, 0], B, [2, 0, -1, w]), vert(A, [0, 1, 0], B, [2, 0, 1, w]), vert(B, [0, 1, 0], A, [2, 0, 2, w * 0.8]), vert(B, [0, 1, 0], A, [2, 0, -2, w * 0.8])];
    // corners: A left 0, A right 1, B left 2, B right 3
    idx.push(q[0], q[1], q[3], q[0], q[3], q[2], q[0], q[3], q[1], q[0], q[2], q[3]);
  }
  const woodStart = idx.length;
  const shell = (tris) => {
    if (lod === 3) { for (const [a, b, c] of tris) idx.push(a, b, c); return; }   // (the farthest: no ink, it has faded)
    const map = new Map(), dup = (v) => { let d = map.get(v); if (d === undefined) { d = vert([pos[v * 3], pos[v * 3 + 1], pos[v * 3 + 2]], [nrm[v * 3], nrm[v * 3 + 1], nrm[v * 3 + 2]], [aC[v * 3], aC[v * 3 + 1], aC[v * 3 + 2]], [aK[v * 4], 1, aK[v * 4 + 2], aK[v * 4 + 3]]); map.set(v, d); } return d; };
    for (const [a, b, c] of tris) idx.push(a, b, c);
    for (const [a, b, c] of tris) idx.push(dup(a), dup(c), dup(b));
  };
  shell(parts.wood);
  const leafStart = idx.length;
  shell(parts.leaf);
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(nrm, 3));
  g.setAttribute("aC", new THREE.Float32BufferAttribute(aC, 3)); g.setAttribute("aK", new THREE.Float32BufferAttribute(aK, 4));
  g.setIndex(pos.length / 3 > 65535 ? new THREE.Uint32BufferAttribute(idx, 1) : new THREE.Uint16BufferAttribute(idx, 1));
  g.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0.5, 0), 1.2);
  g.userData = { woodStart, leafStart, end: idx.length, clumps: cl };
  return g;
}

// ---- the painted material ----
const NOISE_GLSL = `
  float th(vec3 p){ p = fract(p * vec3(0.1031, 0.1030, 0.0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
  float tn3(vec3 p){ vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(mix(th(i), th(i + vec3(1, 0, 0)), f.x), mix(th(i + vec3(0, 1, 0)), th(i + vec3(1, 1, 0)), f.x), f.y),
               mix(mix(th(i + vec3(0, 0, 1)), th(i + vec3(1, 0, 1)), f.x), mix(th(i + vec3(0, 1, 1)), th(i + vec3(1, 1, 1)), f.x), f.y), f.z); }`;
const VERT_PARS = `attribute vec3 aC; attribute vec4 aK;
  uniform float uLeaf, uLineW, uScale; uniform vec2 uRes; uniform vec4 uCrown; uniform vec3 uSunW;
  varying vec4 vK; varying vec3 vOP; varying vec3 vCC; varying float vWS, vHash, vLineA, vAcross, vSunF, vOcc; varying vec2 vRib;
  ${NOISE_GLSL}`;
const VERT_BEGIN = `
  vec3 transformed = position;
  float tHash = fract(sin(dot(instanceMatrix[3].xz, vec2(12.9898, 78.233))) * 43758.5453);
  bool isLeaf = aK.x > 0.5 && aK.x < 1.5;
  if (isLeaf) { float ls = clamp(uLeaf * (0.86 + 0.28 * fract(tHash * 7.13 + aK.z * 3.1)), 0.0, 1.0); transformed = aC + (position - aC) * max(ls, 0.001); }
  vOP = transformed; vK = aK; vCC = aC; vHash = tHash; vWS = length(instanceMatrix[1].xyz);
  vec3 bnO = isLeaf ? normalize(position - aC) : normal;`;
// after project_vertex: the ink shells pushed out across the screen, the twigs widened to ribbons
const VERT_INK = (depth) => `
  vLineA = 1.0; vAcross = 0.0; vRib = vec2(1.0);
  { mat3 IM = mat3(modelMatrix) * mat3(instanceMatrix);
    vec3 bW = normalize(IM * bnO);
    vSunF = dot(bW, uSunW);
    vOcc = isLeaf ? 0.5 + 0.5 * smoothstep(-0.6, 0.6, dot(bnO, normalize(aC - uCrown.xyz + vec3(0.0, 0.25, 0.0)))) : 1.0;
    if (aK.y > 0.5 || aK.x > 1.5) {
      ${depth ? "gl_Position = vec4(2.0, 2.0, 2.0, 1.0);" : `
      float dist = max(-mvPosition.z, 0.1);
      vec3 wp = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz;
      if (aK.x > 1.5) {
        vec4 o = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(aC, 1.0);
        vec2 d = (o.xy / o.w - gl_Position.xy / gl_Position.w) * uRes; vec2 nr = normalize(vec2(-d.y, d.x) + 1e-6);
        float wl = aK.w * uLineW * uScale * clamp(16.0 / dist, 0.35, 1.3) * (1.0 - smoothstep(35.0, 80.0, dist)) * (1.0 - smoothstep(0.55, 0.85, uLeaf));
        float wr = wl * 0.5 + 0.9;
        float sd = sign(aK.z);
        gl_Position.xy += nr * sd * wr / (uRes * 0.5) * gl_Position.w;
        vRib = vec2(wl * 0.5, wr); vAcross = abs(aK.z) > 1.5 ? -sd : sd; vLineA = smoothstep(0.05, 0.4, wl);
      } else {
        float shade = 1.0 - smoothstep(-0.3, 0.55, vSunF);            // heavier on the side away from the sun, lost in full light
        float w = uLineW * uScale * (isLeaf ? 1.0 : 1.1) * mix(0.2, 1.4, shade);
        if (isLeaf) w *= mix(0.6, 1.25, smoothstep(-0.3, 0.6, dot(bnO, normalize(aC - uCrown.xyz))));   // the crown's outer contour heavier
        // broken and scalloped, fixed to the tree
        vec3 q = (instanceMatrix * vec4(position, 1.0)).xyz;
        w *= smoothstep(0.24, 0.46, tn3(q * 0.8 + aK.z * 13.0)) * (0.7 + 0.6 * tn3(q * 2.6 + 5.0));
        w *= clamp(30.0 / dist, 0.55, 1.3) * (1.0 - smoothstep(120.0, 190.0, dist)) * (isLeaf ? smoothstep(0.03, 0.2, uLeaf) : 1.0);
        vec3 nV = normalize(normalMatrix * mat3(instanceMatrix) * normal);
        vec2 sn = (projectionMatrix * vec4(nV, 0.0)).xy * uRes;
        gl_Position.xy += normalize(sn + 1e-6) * w / (uRes * 0.5) * gl_Position.w;
        gl_Position.z += 0.0006 * gl_Position.w;
        vLineA = smoothstep(0.15, 0.6, w);
      }`}
    }
  }`;
const FRAG_PARS = `uniform vec3 uLit, uShadeC, uBark, uInk, uSunW, uSunV, uSunCol; uniform float uPale, uLeaf;
  varying vec4 vK; varying vec3 vOP; varying vec3 vCC; varying float vWS, vHash, vLineA, vAcross, vSunF, vOcc; varying vec2 vRib;
  ${NOISE_GLSL}`;
const FRAG_COLOUR = `
  vec3 q = vOP * vWS;   // metres in the tree's own frame: the brushwork is the tree's, not the screen's
  float fw = length(fwidth(q));
  if (vK.x > 0.5 && vK.x < 1.5) {
    vec3 c = uLit * (0.9 + 0.2 * vK.z) * (0.92 + 0.16 * vec3(fract(vHash * 3.1), fract(vHash * 5.7), fract(vHash * 2.3)));
    // a few dabs of leaf clusters: lighter and warmer where the sun falls, darker in the shade;
    // only where a dab is a few pixels across (no shimmer far off)
    float dk = 1.0 - smoothstep(0.05, 0.16, fw);
    float d1 = tn3(q * 3.1 + vK.z * 20.0) * 0.7 + tn3(q * 7.3) * 0.3;
    float d2 = tn3(q * 2.2 + 9.0 + vK.z * 7.0);
    float sunS = smoothstep(-0.15, 0.5, vSunF);
    float hi = smoothstep(0.6, 0.68, d1) * dk * sunS;                 // leaf clusters catching the light
    float lo = smoothstep(0.62, 0.7, d2) * dk * (1.0 - sunS * 0.7);   // darker holes between clusters
    c = mix(c, c * vec3(1.35, 1.28, 0.95) + vec3(0.02, 0.016, 0.0), hi * 0.85);
    c *= 1.0 - lo * 0.4;
    diffuseColor.rgb = c;
  } else if (vK.x < 0.5) {
    // bark laid in long strokes up the stem, damp and dark at the foot; sycamore pale and mottled
    float st = tn3(vec3(q.x * 7.0, q.y * 0.9, q.z * 7.0)) * (1.0 - smoothstep(0.05, 0.2, fw));
    vec3 b = uBark * (0.82 + 0.36 * st);
    if (uPale > 0.5) b = mix(b * vec3(0.62, 0.62, 0.5), b, smoothstep(0.45, 0.58, tn3(q * 2.0 + 3.0)) * smoothstep(1.5, 4.0, q.y));
    b *= mix(0.62, 1.0, smoothstep(0.0, 3.0, q.y));
    diffuseColor.rgb = b;
  }`;
const FRAG_LIGHT = `
  if (vK.x > 0.5 && vK.x < 1.5) {
    // the shade side cool and blue-green (the light from the sky picks the shade colour), the
    // crown's inside darker, a little sun through the rim when it is behind
    reflectedLight.indirectDiffuse *= (uShadeC / max(uLit, vec3(0.01))) * 1.35 * vOcc;
    reflectedLight.directDiffuse *= mix(0.75, 1.05, vOcc);
    vec3 V = normalize(vViewPosition);
    float rim = pow(1.0 - abs(dot(normal, V)), 3.0), behind = clamp(-dot(V, uSunV), 0.0, 1.0);
    reflectedLight.directDiffuse += diffuseColor.rgb * vec3(1.0, 0.85, 0.45) * uSunCol * rim * (0.08 + 0.3 * behind * behind);
  }`;
const FRAG_INK = `
  if (vK.y > 0.5 || vK.x > 1.5) {
    float a = vLineA;
    if (vK.x > 1.5) a *= clamp(vRib.x - abs(vAcross) * vRib.y + 0.5, 0.0, 1.0);
    if (a < 0.02) discard;
    outgoingLight = uInk * (0.8 + 0.4 * tn3(vOP * vWS * 2.3 + 1.7));
    diffuseColor.a = a;
  }`;

function paintMaterial(T, sp) {
  const m = new THREE.MeshStandardMaterial({ roughness: 0.9, metalness: 0 });
  m.alphaToCoverage = true;
  const u = { uLit: { value: lin(sp.lit) }, uShadeC: { value: lin(sp.shade) }, uBark: { value: lin(sp.bark) }, uPale: { value: sp.pale ? 1 : 0 }, uLeaf: { value: 1 },
    uCrown: { value: new THREE.Vector4(0, sp.cy, 0, Math.max(sp.rx, sp.ry)) } };
  m.userData.u = u;
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, T, u);
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\n" + VERT_PARS)
      .replace("#include <beginnormal_vertex>", "vec3 objectNormal = normal; if (aK.x > 0.5 && aK.x < 1.5) objectNormal = normalize(normal * 0.35 + normalize(position - aC) * 0.55 + normalize(position - uCrown.xyz) * 0.3);")
      .replace("#include <begin_vertex>", VERT_BEGIN)
      .replace("#include <project_vertex>", "#include <project_vertex>\n" + VERT_INK(false));
    s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\n" + FRAG_PARS)
      .replace("#include <map_fragment>", "#include <map_fragment>\n" + FRAG_COLOUR)
      .replace("#include <lights_fragment_end>", "#include <lights_fragment_end>\n" + FRAG_LIGHT)
      .replace("#include <opaque_fragment>", FRAG_INK + "\n#include <opaque_fragment>");
  };
  m.customProgramCacheKey = () => "ptree1";
  return m;
}
function depthMaterial(T, u) {
  const m = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking });
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, T, u);
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\n" + VERT_PARS)
      .replace("#include <begin_vertex>", VERT_BEGIN)
      .replace("#include <project_vertex>", "#include <project_vertex>\n" + VERT_INK(true));
  };
  m.customProgramCacheKey = () => "ptree1-d";
  return m;
}

/// Nothing to fetch: the trees are generated. Kept so callers need not change.
export async function loadTrees() { return {}; }

const geoCache = new Map();
const kindGeo = (name, lod) => { const k = name + lod; if (!geoCache.has(k)) geoCache.set(k, buildKind(name, lod)); return geoCache.get(k); };

/// The season now: ?date=YYYY-MM-DD, else today.
export function seasonNow() {
  const q = typeof location !== "undefined" ? new URLSearchParams(location.search).get("date") : null;
  return seasonAt(parseDate(q) || new Date());
}

/// Trees at the given spots: [{ x, y, z, h, kind, rot, wide }] in the corner's frame (x east, y north,
/// z up). Returns { group, update(camera), sets, season(date?) }.
export function buildTrees(assets, list, U, { phone = false, renderer } = {}) {
  const t0 = performance.now();
  const NEAR = phone ? 18 : 24, MID = phone ? 52 : 70, FAR = 190;   // (in units of the size factor k = h / 12 + 0.3; FAR in metres, where the ink has gone)
  const ink = new THREE.Color(0.2, 0.15, 0.11).convertSRGBToLinear();
  const T = { uRes: { value: new THREE.Vector2(400, 800) }, uScale: { value: 1 }, uLineW: { value: 3.0 }, uSunW: U.uSunW, uSunV: U.uSunV, uSunCol: U.uSunCol, uInk: { value: new THREE.Vector3(ink.r, ink.g, ink.b) } };
  const group = new THREE.Group(); group.name = "trees";
  const lazy = typeof location !== "undefined" && !new URLSearchParams(location.search).has("shot"), todo = [];
  const byKind = {};
  for (const t of list) (byKind[speciesOf(t)] ||= []).push(t);
  const sets = [];
  for (const [kind, items] of Object.entries(byKind)) {
    const sp = SPECIES[kind], mat = paintMaterial(T, sp), dm = depthMaterial(T, mat.userData.u);
    const L = [0, 1, 2, 3].map((lod) => {
      // the near details are made after the first frame (in idle time); until then those trees use the far one
      const ready = !lazy || lod > 1 || geoCache.has(kind + lod);
      const im = new THREE.InstancedMesh(kindGeo(kind, ready ? lod : 2), mat, items.length);
      if (!ready) todo.push([im, kind, lod]);
      im.castShadow = lod < 3; im.receiveShadow = true; im.count = 0; im.frustumCulled = false; im.customDepthMaterial = dm; im.name = "tree-" + kind + lod;
      group.add(im); return im;
    });
    const mats4 = items.map((t, i) => {
      const h1 = hash(i * 1.7 + t.x), h2 = hash(i * 2.9 + t.y), h3 = hash(i * 4.3 + t.x * 0.3);
      const sy = t.h * (0.94 + 0.12 * h2), sx = t.h * (t.wide || 1) * (0.9 + 0.2 * h1);
      return new THREE.Matrix4().compose(new THREE.Vector3(t.x, t.z - 0.05 * t.h, -t.y), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), t.rot ?? hash(t.x * 3.1 + t.y) * 6.283), new THREE.Vector3(sx, sy, sx * (0.88 + 0.24 * h3)));
    });
    sets.push({ kind, items, mats4, L, mat, last: new Int8Array(items.length).fill(-1) });
  }
  // the ground under each near tree: dark and damp at the foot of the trunk, and a broad soft
  // shade under the crown where little sky reaches (one draw for all of them)
  {
    const P = [], C = [], UV = [], I = [];
    const blobQ = (x, y, z, r, k) => { const b = P.length / 3; for (const [i, j] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { P.push(x + i * r, z + 0.04, -(y + j * r)); UV.push((i + 1) / 2, (j + 1) / 2); C.push(1, 1, 1, k); } I.push(b, b + 2, b + 1, b, b + 3, b + 2); };
    for (const st of sets) for (const t of st.items) { if (t.far) continue; const sp = SPECIES[st.kind]; blobQ(t.x, t.y, t.z, t.h * 0.08 + 0.5, 0.8); blobQ(t.x, t.y, t.z, (sp.rx + 0.1) * t.h * (t.wide || 1) * 0.95, sp.bush ? 0.45 : 0.28); }
    if (I.length) {
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(UV, 2)); g.setAttribute("color", new THREE.Float32BufferAttribute(C, 4)); g.setIndex(I); g.computeBoundingSphere();
      const N = 64, d = new Uint8Array(N * N * 4);
      for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const r = Math.hypot((i + 0.5) / N * 2 - 1, (j + 0.5) / N * 2 - 1); d.set([255, 255, 255, Math.round(Math.pow(Math.max(0, 1 - r), 1.8) * 255)], (j * N + i) * 4); }
      const tx = new THREE.DataTexture(d, N, N); tx.needsUpdate = true; tx.magFilter = tx.minFilter = THREE.LinearFilter;
      const mesh = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: 0x120c06, map: tx, vertexColors: true, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }));
      mesh.name = "tree-feet"; mesh.renderOrder = 1; group.add(mesh);
    }
  }

  // ---- the season ----
  let season = seasonNow();
  function setSeason(s) {
    season = s;
    for (const st of sets) {
      const sp = SPECIES[st.kind], u = st.mat.userData.u;
      const leaf = sp.ever ? 1 : s.leaf;
      u.uLeaf.value = leaf;
      // spring: paler, yellower; autumn: the kind's own turn, the shade a dark of it
      const lit = lin(sp.lit), sh = lin(sp.shade);
      if (!sp.ever) {
        lit.lerp(lin([0.5, 0.58, 0.2]), s.bud * 0.6); sh.lerp(lin([0.12, 0.2, 0.14]), s.bud * 0.5);
        lit.lerp(lin(sp.aut), s.autumn); sh.lerp(lin([sp.aut[0] * 0.45, sp.aut[1] * 0.35, sp.aut[2] * 0.5 + 0.06]), s.autumn);
      }
      u.uLit.value.copy(lit); u.uShadeC.value.copy(sh);
      // draw ranges: bare -> wood and twigs; thin -> all; full -> no twigs
      for (const im of st.L) {
        const d = im.geometry.userData, g = im.geometry;
        if (leaf < 0.02) g.setDrawRange(0, d.leafStart);
        else if (leaf < 0.75) g.setDrawRange(0, d.end);
        else g.setDrawRange(d.woodStart, d.end - d.woodStart);
      }
    }
    lastM.identity().elements[0] = NaN;   // redo the counts
    return season;
  }

  const lastM = new THREE.Matrix4(), cam = new THREE.Vector3(), fr = new THREE.Frustum(), pm = new THREE.Matrix4(), sph = new THREE.Sphere(), tight = new THREE.Sphere(), vs = new THREE.Vector2();
  let triangles = 0; const tally = { drawn: 0, inView: 0, missing: 0, switches: 0, levels: [0, 0, 0, 0], buildMs: 0 };
  setSeason(season);
  tally.buildMs = Math.round(performance.now() - t0);
  if (todo.length) {
    const idle = typeof requestIdleCallback === "function" ? (f) => requestIdleCallback(f, { timeout: 500 }) : (f) => setTimeout(f, 30);
    const next = () => { const [im, kind, lod] = todo.shift(); im.geometry = kindGeo(kind, lod); setSeason(season); if (todo.length) idle(next); else tally.lazyMs = Math.round(performance.now() - t0); };
    idle(next);
  }
  function update(camera, force) {
    if (renderer) { renderer.getDrawingBufferSize(vs); T.uRes.value.copy(vs); T.uScale.value = Math.max(0.8, Math.min(vs.y, vs.x * 1.6) / 852); }
    camera.updateMatrixWorld();
    pm.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
    if (!force && pm.equals(lastM)) return false;
    lastM.copy(pm); fr.setFromProjectionMatrix(pm);
    camera.getWorldPosition(cam); triangles = 0; tally.drawn = tally.inView = tally.missing = tally.switches = 0; tally.levels = [0, 0, 0, 0];
    for (const s of sets) {
      const n = [0, 0, 0, 0];
      s.items.forEach((t, i) => {
        const M = s.mats4[i], e = M.elements, H = Math.hypot(e[4], e[5], e[6]);
        sph.center.set(e[12], e[13] + H * 0.5, e[14]); sph.radius = H * (0.9 * (t.wide || 1) + 1.6);
        tight.center.copy(sph.center); tight.radius = H * 0.8 * (t.wide || 1); const vis = fr.intersectsSphere(tight); if (vis) tally.inView++;
        if (!fr.intersectsSphere(sph)) { s.last[i] = -1; return; }
        const d = sph.center.distanceTo(cam), k = H / 12 + 0.3;
        // trees only casting a shadow into the view are drawn at the far detail that still casts
        const l = !vis ? 2 : d < NEAR * k ? 0 : d < MID * k ? 1 : d < Math.max(FAR, FAR * 0.8 * k) ? 2 : 3;
        s.L[l].setMatrixAt(n[l]++, M);
        if (vis) { if (s.last[i] >= 0 && s.last[i] !== l) tally.switches++; tally.levels[l]++; tally.drawn++; }
        s.last[i] = vis ? l : -1;
      });
      s.L.forEach((im, l) => { im.count = n[l]; im.visible = n[l] > 0; im.instanceMatrix.needsUpdate = true; const g = im.geometry; triangles += Math.min(g.drawRange.count, g.index.count - g.drawRange.start) / 3 * n[l]; });
    }
    return true;
  }
  return { group, update, sets, triangles: () => Math.round(triangles), tally: () => ({ ...tally }), impBytes: 0, season: (d) => (d === undefined ? season : setSeason(seasonAt(parseDate(d) || new Date()))) };
}
