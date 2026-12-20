// A grown broadleaf shade tree (lime, oak, elm habit) for the corner: a tapering trunk that
// forks into five or six main limbs and their side limbs, dressed in bark; a crown of rounded
// lobes, one at the end of each limb, filled with cards showing the scanned leaf clusters of the
// broadleaf kind. Cards near a lobe's outside face outward; those deep inside are darker, so each
// lobe reads as a soft mass with a lit rim and a dark interior, as real crowns do. Built 10 m
// tall and scaled to each map tree; two levels of detail in the same layout as a baked kind.
import * as THREE from "three";

const H0 = 10;

function rng(seed) { let s = seed >>> 0 || 1; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }

/// A tapered tube along a polyline (array of [x,y,z]), radius r0 -> r1, `sides` round.
function tube(out, pts, r0, r1, sides, uvLen) {
  const base = out.p.length / 3, n = pts.length;
  let vacc = 0;
  for (let i = 0; i < n; i++) {
    const p = pts[i], q = pts[Math.min(n - 1, i + 1)], o = pts[Math.max(0, i - 1)];
    const t = new THREE.Vector3(q[0] - o[0], q[1] - o[1], q[2] - o[2]).normalize();
    const a = Math.abs(t.y) < 0.9 ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(1, 0, 0);
    const u = new THREE.Vector3().crossVectors(t, a).normalize(), w = new THREE.Vector3().crossVectors(t, u);
    const r = r0 + (r1 - r0) * (i / (n - 1));
    if (i) vacc += Math.hypot(p[0] - o[0], p[1] - o[1], p[2] - o[2]) / uvLen;
    for (let k = 0; k <= sides; k++) {
      const ang = (k / sides) * Math.PI * 2, c = Math.cos(ang), s = Math.sin(ang);
      const nx = u.x * c + w.x * s, ny = u.y * c + w.y * s, nz = u.z * c + w.z * s;
      out.p.push(p[0] + nx * r, p[1] + ny * r, p[2] + nz * r); out.n.push(nx, ny, nz); out.uv.push((k / sides) * Math.max(1, Math.round(r * 9)), vacc);
    }
  }
  for (let i = 0; i < n - 1; i++) for (let k = 0; k < sides; k++) {
    const a = base + i * (sides + 1) + k, b = a + sides + 1;
    out.i.push(a, b, a + 1, a + 1, b, b + 1);
  }
}

function bend(a, b, sag, rnd, segs = 4) {
  const pts = [];
  for (let i = 0; i <= segs; i++) {
    const t = i / segs, k = Math.sin(t * Math.PI);
    pts.push([a[0] + (b[0] - a[0]) * t + (rnd() - 0.5) * 0.4 * k, a[1] + (b[1] - a[1]) * t + sag * k + (rnd() - 0.5) * 0.1 * k, a[2] + (b[2] - a[2]) * t + (rnd() - 0.5) * 0.4 * k]);
  }
  return pts;
}

/// Build one tree. Returns { meshes: { wood0, leaves0, wood1, leaves1 }, crown: { c, r } } at H0.
export function growBroadleaf(seed, { cards = 1 } = {}) {
  const rnd = rng(seed * 7919 + 17);
  const lean = [(rnd() - 0.5) * 0.5, (rnd() - 0.5) * 0.5];
  const fork = 2.6 + rnd() * 0.8;
  const top = [lean[0], fork, lean[1]];
  const limbs = [], lobes = [];
  const nL = 5 + Math.floor(rnd() * 2), a0 = rnd() * 6.28;
  for (let i = 0; i < nL; i++) {
    // main limbs rise steeply and spread, each a little crooked; the crown is a full dome of
    // lobes along and round them, not a ring of tufts at the limb ends
    const az = a0 + (i / nL) * 6.283 + (rnd() - 0.5) * 0.6, el = (42 + rnd() * 26) * Math.PI / 180, len = 3.2 + rnd() * 1.6;
    const s = [top[0] * (0.8 + 0.2 * rnd()), fork - 0.3 + rnd() * 0.6, top[2] * (0.8 + 0.2 * rnd())];
    const e = [s[0] + Math.cos(az) * Math.cos(el) * len, s[1] + Math.sin(el) * len, s[2] + Math.sin(az) * Math.cos(el) * len];
    limbs.push({ s, e, r0: 0.17, r1: 0.06, main: true });
    lobes.push({ c: [e[0] * 1.05, e[1] + 0.8, e[2] * 1.05], r: 2.0 + rnd() * 0.6 });
    lobes.push({ c: [s[0] + (e[0] - s[0]) * 0.55, s[1] + (e[1] - s[1]) * 0.55 + 0.9, s[2] + (e[2] - s[2]) * 0.55], r: 1.7 + rnd() * 0.4 });
    // side limbs off the main one, and twigs off those
    for (let j = 0; j < 3; j++) {
      const t = 0.35 + rnd() * 0.45, m = [s[0] + (e[0] - s[0]) * t, s[1] + (e[1] - s[1]) * t, s[2] + (e[2] - s[2]) * t];
      const az2 = az + (j === 2 ? (rnd() - 0.5) * 0.6 : (j ? 1 : -1) * (0.6 + rnd() * 0.6)), el2 = el + (rnd() - 0.4) * 0.6, l2 = 1.6 + rnd() * 1.4;
      const e2 = [m[0] + Math.cos(az2) * Math.cos(el2) * l2, m[1] + Math.sin(el2) * l2, m[2] + Math.sin(az2) * Math.cos(el2) * l2];
      limbs.push({ s: m, e: e2, r0: 0.075, r1: 0.025 });
      lobes.push({ c: [e2[0], e2[1] + 0.4, e2[2]], r: 1.3 + rnd() * 0.5 });
      for (let q = 0; q < 2; q++) {
        const t3 = 0.4 + rnd() * 0.5, m3 = [m[0] + (e2[0] - m[0]) * t3, m[1] + (e2[1] - m[1]) * t3, m[2] + (e2[2] - m[2]) * t3];
        const e3 = [m3[0] + (rnd() - 0.5) * 1.6, m3[1] + 0.3 + rnd() * 0.8, m3[2] + (rnd() - 0.5) * 1.6];
        limbs.push({ s: m3, e: e3, r0: 0.03, r1: 0.012, twig: true });
      }
    }
  }
  // a leader up the middle and the crown's top
  const lead = [lean[0] * 1.4, H0 - 2.6, lean[1] * 1.4];
  limbs.push({ s: top, e: lead, r0: 0.16, r1: 0.05, main: true });
  lobes.push({ c: [lead[0], lead[1] + 0.6, lead[2]], r: 2.2 + rnd() * 0.4 });
  lobes.push({ c: [lead[0] * 0.5, fork + 2.8, lead[2] * 0.5], r: 2.4 });   // filling the middle
  lobes.push({ c: [lead[0] * 0.7, fork + 4.2, lead[2] * 0.7], r: 2.3 });
  // the crown's overall extent, for bent normals and shade
  const bb = new THREE.Box3();
  for (const l of lobes) { bb.expandByPoint(new THREE.Vector3(l.c[0] - l.r, l.c[1] - l.r, l.c[2] - l.r)); bb.expandByPoint(new THREE.Vector3(l.c[0] + l.r, l.c[1] + l.r, l.c[2] + l.r)); }
  const C = bb.getCenter(new THREE.Vector3()), Rv = bb.getSize(new THREE.Vector3()).multiplyScalar(0.5);
  // squash to the full height: the crown tops out at H0
  const sy = (H0 - (C.y - Rv.y)) / (2 * Rv.y);
  const crown = { c: [C.x, C.y, C.z], r: [Rv.x * 0.92, Rv.y * 0.95, Rv.z * 0.92] };

  const wood = (lod) => {
    const o = { p: [], n: [], uv: [], i: [] }, sides = lod ? 5 : 8;
    // trunk with a flared foot
    tube(o, [[0, -0.3, 0], [0, 0.0, 0], [lean[0] * 0.3, 0.6, lean[1] * 0.3], [lean[0] * 0.7, fork * 0.7, lean[1] * 0.7], top], 0.42, 0.22, sides, 1.6);
    if (!lod) tube(o, [[0, -0.3, 0], [0, 0.25, 0]], 0.55, 0.36, sides, 1.6);
    for (const l of limbs) {
      if (lod && !l.main) continue;
      tube(o, bend(l.s, l.e, l.main ? 0.4 : l.twig ? 0.1 : 0.25, rnd, lod ? 2 : l.main ? 5 : 3), l.r0, l.r1, l.main ? sides : l.twig ? 3 : Math.max(4, sides - 3), 1.6);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(o.p, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(o.n, 3));
    g.setAttribute("uv", new THREE.Float32BufferAttribute(o.uv, 2)); g.setIndex(o.i); g.computeBoundingSphere();
    return g;
  };
  const leaves = (lod) => {
    const P = [], N = [], UV = [], T = [], COL = [], I = [], CR = [];
    const r2 = rng(seed * 31 + lod * 977 + 5);
    const tmp = new THREE.Vector3(), nrm = new THREE.Vector3(), rt = new THREE.Vector3(), up = new THREE.Vector3();
    for (const [li, L] of lobes.entries()) {
      // many small sprays rather than a few big sheets, so no single card reads as a plane
      const cnt = Math.round((lod ? 22 : 78) * cards * (L.r / 1.8) ** 2);
      const ph = r2();
      for (let k = 0; k < cnt; k++) {
        // a point in the lobe, most of them near its skin
        const z = r2() * 2 - 1, th = r2() * 6.2832, sx = Math.sqrt(1 - z * z);
        const d = new THREE.Vector3(sx * Math.cos(th), z, sx * Math.sin(th));
        if (d.y < -0.4 && r2() < 0.5) d.y *= 0.5;   // flatter underside
        const depth = 1 - 0.7 * r2() ** 1.4;
        const p = new THREE.Vector3(L.c[0], L.c[1], L.c[2]).addScaledVector(d, L.r * depth);
        p.y = (p.y - C.y) * sy + C.y;
        nrm.copy(d).addScaledVector(tmp.set(r2() - 0.5, r2() - 0.5, r2() - 0.5), 0.9).normalize();
        rt.set(-nrm.z, 0, nrm.x); if (rt.lengthSq() < 1e-4) rt.set(1, 0, 0); rt.normalize();
        up.crossVectors(nrm, rt).normalize();
        const spin = r2() * 6.2832, c = Math.cos(spin), s = Math.sin(spin);
        const ax = rt.clone().multiplyScalar(c).addScaledVector(up, s), ay = up.clone().multiplyScalar(c).addScaledVector(rt, -s);
        const size = (lod ? 1.6 : 0.95) * (0.75 + 0.5 * r2()) * 0.5;
        // shade: outer and upper parts of the crown lit, the inside and underside dark
        const q = new THREE.Vector3((p.x - crown.c[0]) / crown.r[0], (p.y - crown.c[1]) / crown.r[1], (p.z - crown.c[2]) / crown.r[2]);
        const shade = Math.max(0.05, Math.min(1, 0.1 + 0.55 * Math.min(1, q.length()) ** 1.5 + 0.45 * (depth - 0.45) / 0.55 + 0.2 * q.y));
        const cell = Math.floor(r2() * 16), cu = (cell % 4) / 4, cv = Math.floor(cell / 4) / 4, m = 0.004;
        const b = P.length / 3;
        for (const [i, j] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
          P.push(p.x + (ax.x * i + ay.x * j) * size, p.y + (ax.y * i + ay.y * j) * size, p.z + (ax.z * i + ay.z * j) * size);
          N.push(nrm.x, nrm.y, nrm.z); T.push(ax.x, ax.y, ax.z, 1);
          UV.push(cu + (i < 0 ? m : 0.25 - m), cv + (j < 0 ? m : 0.25 - m));
          COL.push(shade, Math.min(1, 0.4 + 0.6 * Math.hypot(p.x, p.z) / 4.5), (ph + li * 0.13) % 1, 1);
          CR.push(i * size, j * size, spin);   // the corner, for turning the card partly to the eye
        }
        I.push(b, b + 1, b + 2, b, b + 2, b + 3);
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(N, 3));
    g.setAttribute("uv", new THREE.Float32BufferAttribute(UV, 2)); g.setAttribute("tangent", new THREE.Float32BufferAttribute(T, 4));
    g.setAttribute("color", new THREE.Float32BufferAttribute(COL, 4)); g.setAttribute("aCorner", new THREE.Float32BufferAttribute(CR, 3)); g.setIndex(I); g.computeBoundingSphere();
    return g;
  };
  const named = (g, name) => { const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial()); m.material.name = name; return m; };
  return {
    meshes: { wood0: [named(wood(0), "trunk")], leaves0: [named(leaves(0), "leaf")], wood1: [named(wood(1), "trunk")], leaves1: [named(leaves(1), "leaf")] },
    crown, h: H0,
  };
}
