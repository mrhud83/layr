// Trees for the old town: six families (oak, beech, birch, pine, willow, an old dead tree),
// three shapes of each, built from a real trunk and limbs carrying many leaf-cluster cards cut
// from a painted leaf atlas. Leaves are two-sided, edge-softened by alpha-to-coverage (no
// sorting), shaded as a rounded crown with darker hearts and undersides, glow when the sun is
// behind them, and sway in the wind. Near trees get full cards, far trees a few big cards; the
// split is made per view, with everything outside the view left out.
import * as THREE from "three";
import { rng } from "./world-tools.js";

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };

/// The leaf atlas, 2 by 2 cells: broad leaves, small leaves, needles, bark.
function atlas(n = 1024) {
  const c = document.createElement("canvas"); c.width = c.height = n;
  const x = c.getContext("2d"), h = n / 2, r = rng(17);
  const leaf = (cx, cy, len, wid, ang, l) => {
    x.save(); x.translate(cx, cy); x.rotate(ang);
    x.fillStyle = `hsl(${86 + r() * 30}, ${22 + r() * 18}%, ${l * 0.82}%)`;
    x.beginPath(); x.moveTo(-len / 2, 0); x.quadraticCurveTo(0, -wid, len / 2, 0); x.quadraticCurveTo(0, wid, -len / 2, 0); x.fill();
    x.strokeStyle = `rgba(30,40,10,0.35)`; x.lineWidth = Math.max(1, wid * 0.12); x.beginPath(); x.moveTo(-len / 2, 0); x.lineTo(len / 2, 0); x.stroke();
    x.restore();
  };
  // A cluster: many leaves round a twig, darker toward the middle and underneath.
  const cluster = (ox, oy, count, len, wid) => {
    const cx = ox + h / 2, cy = oy + h / 2;
    x.save(); x.beginPath(); x.rect(ox + 2, oy + 2, h - 4, h - 4); x.clip();
    x.strokeStyle = "#3a2a1c"; x.lineWidth = n / 300;
    for (let i = 0; i < 7; i++) { const a = r() * 6.28; x.beginPath(); x.moveTo(cx, cy + h * 0.25); x.lineTo(cx + Math.cos(a) * h * 0.38, cy + Math.sin(a) * h * 0.38); x.stroke(); }
    for (let i = 0; i < count; i++) {
      const a = r() * 6.28, d = Math.sqrt(r()) * h * 0.43, px = cx + Math.cos(a) * d, py = cy + Math.sin(a) * d * 0.9;
      const shade = 30 + (d / (h * 0.43)) * 26 - ((py - cy) / h) * 22 + r() * 12;
      leaf(px, py, len * (0.7 + r() * 0.6), wid * (0.7 + r() * 0.5), a + (r() - 0.5) * 1.4, clamp(shade, 18, 64));
    }
    x.restore();
  };
  x.clearRect(0, 0, n, n);
  cluster(0, 0, 650, n * 0.034, n * 0.015);                // broad
  cluster(h, 0, 1000, n * 0.021, n * 0.01);                // small
  // Needles: sprays of thin strokes.
  {
    const ox = 0, oy = h, cx = ox + h / 2, cy = oy + h / 2;
    x.save(); x.beginPath(); x.rect(ox + 2, oy + 2, h - 4, h - 4); x.clip();
    for (let i = 0; i < 40; i++) {
      const a = r() * 6.28, L = h * (0.2 + r() * 0.22), bx = cx + Math.cos(a) * L, by = cy + Math.sin(a) * L * 0.7;
      x.strokeStyle = "#2a2016"; x.lineWidth = n / 400; x.beginPath(); x.moveTo(cx, cy); x.lineTo(bx, by); x.stroke();
      for (let k = 0; k < 40; k++) {
        const t = r(), px = cx + (bx - cx) * t, py = cy + (by - cy) * t, na = a + (r() < 0.5 ? 1 : -1) * (0.5 + r() * 0.6), nl = h * 0.05 * (1 - t * 0.5);
        x.strokeStyle = `hsl(${120 + r() * 30}, ${22 + r() * 15}%, ${16 + r() * 22}%)`; x.lineWidth = n / 500;
        x.beginPath(); x.moveTo(px, py); x.lineTo(px + Math.cos(na) * nl, py + Math.sin(na) * nl); x.stroke();
      }
    }
    x.restore();
  }
  // Bark: vertical fissures, opaque.
  {
    const ox = h, oy = h;
    x.fillStyle = "#6e6458"; x.fillRect(ox, oy, h, h);
    for (let i = 0; i < 900; i++) {
      const px = ox + r() * h, py = oy + r() * h, L = 8 + r() * 60, v = 50 + r() * 80;
      x.fillStyle = `rgba(${v},${v * 0.9},${v * 0.78},${0.25 + r() * 0.4})`; x.fillRect(px, py, 1 + r() * 4, L);
    }
    for (let i = 0; i < 160; i++) { x.fillStyle = `rgba(20,16,12,${0.3 + r() * 0.4})`; x.fillRect(ox + r() * h, oy + r() * h, 1 + r() * 2, 20 + r() * 90); }
  }
  return c;
}
const CELL = { broad: [0, 0.5], small: [0.5, 0.5], needle: [0, 0], bark: [0.5, 0] };   // u0, v0 (v from the bottom)

// The families: crown shape, card count, leaf cell, bark tint, leaf tint, height factor.
const FAMILY = {
  oak: { cell: "broad", cards: 120, far: 16, bark: [0.24, 0.2, 0.17], tint: [0.29, 0.33, 0.14], spread: 0.62, base: 0.34, top: 0.98, lumps: 6 },
  beech: { cell: "broad", cards: 100, far: 14, bark: [0.4, 0.39, 0.37], tint: [0.34, 0.37, 0.14], spread: 0.42, base: 0.3, top: 1.0, lumps: 5 },
  birch: { cell: "small", cards: 44, far: 10, bark: [0.85, 0.83, 0.78], tint: [0.42, 0.45, 0.2], spread: 0.3, base: 0.42, top: 1.0, lumps: 4 },
  pine: { cell: "needle", cards: 54, far: 12, bark: [0.3, 0.21, 0.16], tint: [0.15, 0.2, 0.14], spread: 0.3, base: 0.22, top: 1.0, lumps: 0 },
  willow: { cell: "small", cards: 100, far: 14, bark: [0.26, 0.23, 0.19], tint: [0.37, 0.41, 0.21], spread: 0.6, base: 0.3, top: 0.85, lumps: 6 },
  dead: { cell: "broad", cards: 8, far: 4, bark: [0.36, 0.33, 0.29], tint: [0.42, 0.4, 0.22], spread: 0.55, base: 0.3, top: 0.95, lumps: 5 },
  bush: { cell: "broad", cards: 60, far: 8, bark: [0.3, 0.26, 0.22], tint: [0.25, 0.29, 0.12], spread: 1.0, base: 0.0, top: 1.0, lumps: 3 },
};
export const TREE_KINDS = Object.keys(FAMILY);

/// One tree, height 1: trunk, limbs, leaf cards. Returns a BufferGeometry with position, normal,
/// uv, color (shade), wind (how much it moves) and leaf (1 on leaves).
function treeGeometry(fam, seed, far, phone) {
  const F = FAMILY[fam], q = rng(seed * 7 + (far ? 1 : 0) * 0 + 3), P = [], N = [], UV = [], C = [], W = [], L = [];
  const push = (p, n, uv, c, w, l) => { P.push(...p); N.push(...n); UV.push(...uv); C.push(...c); W.push(w); L.push(l); };
  const tri = (a, b, c, na, nb, nc, ua, ub, uc, ca, cb, cc, wa, wb, wc, l) => { push(a, na, ua, ca, wa, l); push(b, nb, ub, cb, wb, l); push(c, nc, uc, cc, wc, l); };
  const [bu, bv] = CELL.bark;
  // A tapered limb from a to b, radius r0 to r1, `sides` sided.
  const limb = (a, b, r0, r1, sides, w0, w1) => {
    const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], len = Math.hypot(...d) || 1, u = d.map((v) => v / len);
    const t = Math.abs(u[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0];
    const s1 = [u[1] * t[2] - u[2] * t[1], u[2] * t[0] - u[0] * t[2], u[0] * t[1] - u[1] * t[0]], l1 = Math.hypot(...s1); for (let k = 0; k < 3; k++) s1[k] /= l1;
    const s2 = [u[1] * s1[2] - u[2] * s1[1], u[2] * s1[0] - u[0] * s1[2], u[0] * s1[1] - u[1] * s1[0]];
    const ring = (o, r, i) => { const an = (i / sides) * Math.PI * 2, c = Math.cos(an), s = Math.sin(an); const nn = [s1[0] * c + s2[0] * s, s1[1] * c + s2[1] * s, s1[2] * c + s2[2] * s]; return [[o[0] + nn[0] * r, o[1] + nn[1] * r, o[2] + nn[2] * r], nn]; };
    const col = F.bark;
    for (let i = 0; i < sides; i++) {
      const [p0, n0] = ring(a, r0, i), [p1, n1] = ring(a, r0, i + 1), [p2, n2] = ring(b, r1, i + 1), [p3, n3] = ring(b, r1, i);
      const u0 = bu + 0.02 + (i / sides) * 0.46, u1 = bu + 0.02 + ((i + 1) / sides) * 0.46;
      const ca = col.map((v) => v * 0.55), cb = col;
      tri(p0, p1, p2, n0, n1, n2, [u0, bv + 0.02], [u1, bv + 0.02], [u1, bv + 0.48], ca, ca, cb, w0, w0, w1, 0);
      tri(p0, p2, p3, n0, n2, n3, [u0, bv + 0.02], [u1, bv + 0.48], [u0, bv + 0.48], ca, cb, cb, w0, w1, w1, 0);
    }
  };
  // A leaf card centred at p, facing roughly n, size s, cell, stretched `stretch` tall.
  const [cu, cv] = CELL[F.cell];
  const centre = [0, (F.base + F.top) / 2 + 0.02, 0];
  const card = (p, n, s, stretch = 1, droop = 0) => {
    // Two axes in the card's plane.
    const t = Math.abs(n[1]) < 0.85 ? [0, 1, 0] : [1, 0, 0];
    let a = [n[1] * t[2] - n[2] * t[1], n[2] * t[0] - n[0] * t[2], n[0] * t[1] - n[1] * t[0]]; const la = Math.hypot(...a); a = a.map((v) => v / la);
    let b = [n[1] * a[2] - n[2] * a[1], n[2] * a[0] - n[0] * a[2], n[0] * a[1] - n[1] * a[0]];
    const rot = q() * 6.28, c = Math.cos(rot), sn = Math.sin(rot);
    const A = [a[0] * c + b[0] * sn, a[1] * c + b[1] * sn, a[2] * c + b[2] * sn], B = [b[0] * c - a[0] * sn, b[1] * c - a[1] * sn, b[2] * c - a[2] * sn];
    if (droop) { b = [0, -1, 0]; a = [n[2], 0, -n[0]]; const l = Math.hypot(...a) || 1; a = a.map((v) => v / l); A.splice(0, 3, ...a); B.splice(0, 3, ...b); }
    const hs = s / 2, hv = (s * stretch) / 2;
    const corner = (i, j) => [p[0] + A[0] * hs * i + B[0] * hv * j, p[1] + A[1] * hs * i + B[1] * hv * j, p[2] + A[2] * hs * i + B[2] * hv * j];
    const pts = [corner(-1, -1), corner(1, -1), corner(1, 1), corner(-1, 1)];
    // Normals bent toward the crown's roundness; shade by depth and height.
    const nrm = pts.map((v) => { const r = [v[0] - centre[0], (v[1] - centre[1]) * 1.3, v[2] - centre[2]], l = Math.hypot(...r) || 1; const m = [r[0] / l * 0.75 + n[0] * 0.25, r[1] / l * 0.75 + n[1] * 0.25, r[2] / l * 0.75 + n[2] * 0.25]; const ml = Math.hypot(...m); return m.map((x) => x / ml); });
    const sh = pts.map((v) => {
      const r = Math.hypot(v[0] - centre[0], (v[1] - centre[1]) * 1.2, v[2] - centre[2]) / (F.spread + 0.05);
      const hgt = clamp((v[1] - F.base) / (F.top - F.base), 0, 1);
      // Deep in the crown and under each leaf mass it is dark; the outer top shell is lit.
      const k = clamp(0.14 + 0.86 * Math.pow(0.55 * clamp(r, 0, 1) + 0.45 * hgt, 1.35), 0.12, 1) * (0.62 + 0.38 * (n[1] * 0.5 + 0.5));
      return [k, k * 0.98, k * 0.94];
    });
    const uvs = [[cu + 0.01, cv + 0.01], [cu + 0.49, cv + 0.01], [cu + 0.49, cv + 0.49], [cu + 0.01, cv + 0.49]];
    const w = pts.map((v) => clamp(v[1], 0.2, 1));
    tri(pts[0], pts[1], pts[2], nrm[0], nrm[1], nrm[2], uvs[0], uvs[1], uvs[2], sh[0], sh[1], sh[2], w[0], w[1], w[2], 1);
    tri(pts[0], pts[2], pts[3], nrm[0], nrm[2], nrm[3], uvs[0], uvs[2], uvs[3], sh[0], sh[2], sh[3], w[0], w[2], w[3], 1);
  };
  const cards = Math.max(4, Math.round((far ? F.far : F.cards) * (phone && !far ? 0.62 : 1)));
  const sides = far ? 4 : 6;
  const lean = [(q() - 0.5) * 0.06, 0, (q() - 0.5) * 0.06];
  if (fam === "pine") {
    limb([0, 0, 0], [lean[0], 1.0, lean[2]], 0.016, 0.003, sides, 0, 0.6);
    for (let i = 0; i < cards; i++) {
      const t = i / cards, hgt = F.base + (F.top - F.base) * (1 - Math.pow(1 - t, 1.2)) * 0.95, rad = (1 - (hgt - F.base) / (F.top - F.base)) * 0.27 + 0.03;
      const an = i * 2.4 + q() * 0.6, d = rad * (0.5 + q() * 0.5);
      const p = [Math.cos(an) * d + lean[0] * hgt, hgt, Math.sin(an) * d + lean[2] * hgt];
      card(p, [Math.cos(an) * 0.5, 0.85, Math.sin(an) * 0.5], (far ? 0.3 : 0.17) * (0.8 + rad * 2), 1);
    }
  } else if (fam === "bush") {
    // A clump, not a dome: three to five leaf masses of different size on short stems, each a
    // shell of small cards, so the outline is ragged and light gets in between the masses.
    const nl = 3 + Math.floor(q() * 3), lumps = [];
    for (let i = 0; i < nl; i++) {
      const an = (i / nl) * 6.28 + q() * 0.9, d = i === 0 ? 0.05 : 0.22 + q() * 0.18;
      lumps.push([Math.cos(an) * d, 0.28 + q() * 0.3 + (i === 0 ? 0.12 : 0), Math.sin(an) * d, 0.2 + q() * 0.16]);
    }
    if (!far) for (const [x, y, z] of lumps) limb([x * 0.2, -0.02, z * 0.2], [x * 0.8, y - 0.1, z * 0.8], 0.018, 0.008, 4, 0, 0.5);
    const nc = phone && !far ? Math.round(F.cards * 0.27) : cards;
    for (let i = 0; i < nc; i++) {
      const L = lumps[i % nl], an = q() * 6.28, el = (q() - 0.15) * 1.5, d = L[3] * (0.55 + 0.45 * Math.sqrt(q()));
      const n = [Math.cos(an) * Math.cos(el), Math.sin(el), Math.sin(an) * Math.cos(el)];
      card([L[0] + n[0] * d, L[1] + n[1] * d * 0.85, L[2] + n[2] * d], n, (far ? 0.62 : 0.27) * (0.8 + q() * 0.4), 1);
    }
  } else {
    // Trunk up to where it forks, then limbs out to the leaf masses.
    const fork = F.base + 0.04 + q() * 0.06, top = [lean[0], fork, lean[2]];
    const thick = fam === "birch" ? 0.011 : fam === "dead" ? 0.026 : 0.02;
    limb([0, -0.05, 0], top, thick * 1.35, thick, sides, 0, 0.15);
    const lumps = [];
    const nl = F.lumps + Math.floor(q() * 2);
    for (let i = 0; i < nl; i++) {
      const an = (i / nl) * 6.28 + q() * 0.8, up = q();
      const d = F.spread * (0.45 + q() * 0.4) * (fam === "beech" || fam === "birch" ? 0.75 : 1);
      const hgt = F.base + 0.12 + (F.top - F.base - 0.2) * (fam === "beech" ? up : 0.25 + up * 0.6);
      lumps.push([Math.cos(an) * d * 0.7 + lean[0], hgt, Math.sin(an) * d * 0.7 + lean[2], F.spread * (0.3 + q() * 0.16)]);
    }
    lumps.push([lean[0], F.top - F.spread * 0.3, lean[2], F.spread * 0.38]);
    for (const [x, y, z] of lumps) {
      const mid = [top[0] + (x - top[0]) * 0.5 + (q() - 0.5) * 0.05, top[1] + (y - top[1]) * 0.55, top[2] + (z - top[2]) * 0.5 + (q() - 0.5) * 0.05];
      limb(top, mid, thick * 0.75, thick * 0.5, Math.max(4, sides - 2), 0.15, 0.4);
      if (!far) limb(mid, [x * 0.92, y - 0.02, z * 0.92], thick * 0.5, thick * 0.22, 4, 0.4, 0.7);
      if (fam === "dead") limb([x * 0.92, y - 0.02, z * 0.92], [x * 1.25 + (q() - 0.5) * 0.1, y + 0.1, z * 1.25], thick * 0.22, 0.003, 4, 0.7, 0.9);
    }
    for (let i = 0; i < cards; i++) {
      const L = lumps[i % lumps.length], an = q() * 6.28, el = (q() - 0.3) * 1.6, d = L[3] * (0.45 + 0.55 * Math.sqrt(q()));
      const n = [Math.cos(an) * Math.cos(el), Math.sin(el), Math.sin(an) * Math.cos(el)];
      const p = [L[0] + n[0] * d, L[1] + n[1] * d * 0.8, L[2] + n[2] * d];
      const size = (far ? 0.42 : 0.19) * (fam === "birch" ? 0.8 : 1) * (0.85 + q() * 0.3);
      if (fam === "willow") card([p[0] * 1.08, p[1] - 0.06, p[2] * 1.08], n, size * 0.7, 2.4, 1);
      else card(p, n, size, 1);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3));
  g.setAttribute("normal", new THREE.Float32BufferAttribute(N, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(UV, 2));
  g.setAttribute("color", new THREE.Float32BufferAttribute(C, 3));
  g.setAttribute("wind", new THREE.Float32BufferAttribute(W, 1));
  g.setAttribute("leaf", new THREE.Float32BufferAttribute(L, 1));
  g.computeBoundingSphere();
  return g;
}

/// The material every tree shares.
function treeMaterial(map, U, sunView) {
  const mat = new THREE.MeshStandardMaterial({ map, vertexColors: true, roughness: 0.62, side: THREE.DoubleSide, alphaTest: 0.42, envMapIntensity: 0.5 });
  mat.alphaToCoverage = true;
  mat.customProgramCacheKey = () => "forest";
  mat.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, U, { uSunView: sunView, uSun: { value: new THREE.Color(0xffd8a8) } });
    s.vertexShader = s.vertexShader.replace("#include <common>", `#include <common>
      attribute float wind; attribute float leaf; attribute vec3 tint; attribute float fade;
      uniform float uTime, uWind; varying float vLeaf; varying vec3 vTint; varying vec3 vWorld; varying float vFade;`)
      .replace("#include <begin_vertex>", `#include <begin_vertex>
      vLeaf = leaf; vTint = tint; vFade = fade;
      {
        vec3 ip = vec3(instanceMatrix[3]);
        float ph = ip.x * 0.13 + ip.z * 0.17;
        float sway = sin(uTime * 1.1 + ph) * 0.6 + sin(uTime * 1.9 + ph * 1.7) * 0.4;
        float bend = wind * uWind * transformed.y;
        transformed.x += sway * 0.022 * bend;
        transformed.z += cos(uTime * 0.9 + ph) * 0.016 * bend;
        transformed += objectNormal * sin(uTime * 6.0 + ph * 3.0 + position.x * 40.0 + position.z * 31.0) * 0.006 * leaf * uWind;
      }`)
      .replace("#include <project_vertex>", `#include <project_vertex>
      vWorld = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz;`);
    s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>
      uniform vec3 uSunView, uSun; varying float vLeaf; varying vec3 vTint; varying vec3 vWorld; varying float vFade;`)
      .replace("#include <color_fragment>", `#include <color_fragment>
      if (fract(sin(dot(floor(gl_FragCoord.xy), vec2(12.9898, 78.233))) * 43758.5453) > vFade) discard;
      diffuseColor.rgb *= mix(vec3(1.0), vTint * 1.4, vLeaf);`)
      // Two-sided leaves keep the crown's rounded normal on both faces.
      .replace("#include <normal_fragment_begin>", `#include <normal_fragment_begin>
      if (vLeaf > 0.5) normal = normalize(vNormal);`)
      .replace("#include <emissivemap_fragment>", `#include <emissivemap_fragment>
      {
        vec3 V = normalize(vViewPosition);
        float back = pow(max(dot(-V, uSunView), 0.0), 2.5);
        totalEmissiveRadiance += uSun * diffuseColor.rgb * back * vLeaf * 0.55;
        // Rim: the low sun catches the edges of the crown on its side.
        float rim = pow(1.0 - abs(dot(normal, V)), 3.0) * smoothstep(-0.1, 0.5, dot(normal, uSunView));
        totalEmissiveRadiance += uSun * diffuseColor.rgb * rim * vLeaf * 0.7;
      }`);
  };
  return mat;
}

// ---- impostors -----------------------------------------------------------------------------------
// Far trees are hemi-octahedral impostors: each family is drawn from N x N directions over the
// upper half of the sphere into one shared atlas (colour + coverage, and local normal + leaf
// flag), once, after the first frame. At run time a single camera-facing quad per tree picks the
// three frames nearest its view direction and blends them, and is lit like everything else with
// the baked normals, so time of day and weather still apply. All far trees are one draw call.
const IMP_FAMS = ["oak", "beech", "birch", "pine", "willow", "dead", "bush"];
const IMP_COLS = 4, IMP_ROWS = 2;
const hemiDecode = (u, v) => {
  const ex = u * 2 - 1, ey = v * 2 - 1, px = (ex + ey) / 2, pz = (ex - ey) / 2;
  const d = new THREE.Vector3(px, Math.max(0, 1 - Math.abs(px) - Math.abs(pz)), pz);
  return d.normalize();
};
const IMP_GLSL = `
  vec2 hemiEnc(vec3 d) {
    d.y = max(d.y, 0.0);
    d /= abs(d.x) + abs(d.y) + abs(d.z);
    return vec2(d.x + d.z, d.x - d.z) * 0.5 + 0.5;
  }
  vec3 impRight(vec3 v) { vec3 r = vec3(v.z, 0.0, -v.x); float l = length(r); return l < 1e-4 ? vec3(1.0, 0.0, 0.0) : r / l; }`;

function impostorMaterial(atlasA, atlasN, N, boxes, U, depth) {
  const uni = { tImpA: { value: atlasA }, tImpN: { value: atlasN }, uBox: { value: boxes }, uN: { value: N }, uTime: U.uTime, uWind: U.uWind };
  const mat = depth
    ? new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking })
    : new THREE.MeshStandardMaterial({ roughness: 0.8, envMapIntensity: 0.45, alphaTest: 0.5, side: THREE.DoubleSide });
  if (!depth) mat.alphaToCoverage = true;
  mat.customProgramCacheKey = () => (depth ? "imp-depth" : "imp");
  mat.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, uni);
    s.vertexShader = s.vertexShader.replace("#include <common>", `#include <common>
      attribute vec3 tint; attribute float fam; attribute float fade;
      uniform vec4 uBox[${IMP_FAMS.length}]; uniform float uN, uTime, uWind;
      varying vec2 vQ; varying vec4 vF01; varying vec2 vF2; varying vec3 vWt; varying vec3 vTint; varying float vFade; varying vec2 vCell; varying mat3 vBasis;
      ${IMP_GLSL}`)
      .replace("#include <begin_vertex>", `
      int fi = int(fam + 0.5);
      vec4 box = uBox[fi];
      mat4 IM = modelMatrix * instanceMatrix;
      vec3 camL = (inverse(IM) * vec4(cameraPosition, 1.0)).xyz;
      vec3 v = normalize(camL - box.xyz);
      v.y = max(v.y, 0.0); v = normalize(v + vec3(0.0, 1e-4, 0.0));
      vec3 right = impRight(v), up = cross(v, right);
      vec3 transformed = box.xyz + (right * position.x + up * position.y) * 2.0 * box.w${depth ? " - v * box.w" : ""};
      float sway = sin(uTime * 1.1 + IM[3].x * 0.13 + IM[3].z * 0.17) * 0.015 * uWind * max(position.y + 0.5, 0.0);
      transformed.x += sway;
      vQ = position.xy + 0.5;
      vec2 g = hemiEnc(v) * (uN - 1.0), f0 = floor(g), fr = g - f0;
      vec2 A, B, C;
      if (fr.x + fr.y < 1.0) { A = f0; B = f0 + vec2(1.0, 0.0); C = f0 + vec2(0.0, 1.0); vWt = vec3(1.0 - fr.x - fr.y, fr.x, fr.y); }
      else { A = f0 + 1.0; B = f0 + vec2(0.0, 1.0); C = f0 + vec2(1.0, 0.0); vWt = vec3(fr.x + fr.y - 1.0, 1.0 - fr.x, 1.0 - fr.y); }
      vF01 = vec4(clamp(A, 0.0, uN - 1.0), clamp(B, 0.0, uN - 1.0)); vF2 = clamp(C, 0.0, uN - 1.0);
      vCell = vec2(mod(float(fi), ${IMP_COLS}.0), floor(float(fi) / ${IMP_COLS}.0));
      vTint = tint; vFade = fade;
      vBasis = mat3(normalize(IM[0].xyz), normalize(IM[1].xyz), normalize(IM[2].xyz));`)
      .replace("#include <beginnormal_vertex>", "vec3 objectNormal = vec3(0.0, 1.0, 0.0);");
    s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>
      uniform sampler2D tImpA, tImpN; uniform float uN;
      varying vec2 vQ; varying vec4 vF01; varying vec2 vF2; varying vec3 vWt; varying vec3 vTint; varying float vFade; varying vec2 vCell; varying mat3 vBasis;
      vec2 impUV(vec2 f) { return (vCell * uN + f + clamp(vQ, 0.01, 0.99)) / vec2(${IMP_COLS}.0 * uN, ${IMP_ROWS}.0 * uN); }
      vec4 impA, impN;`);
    const sample = `
      impA = texture2D(tImpA, impUV(vF01.xy)) * vWt.x + texture2D(tImpA, impUV(vF01.zw)) * vWt.y + texture2D(tImpA, impUV(vF2)) * vWt.z;
      if (fract(sin(dot(floor(gl_FragCoord.xy), vec2(12.9898, 78.233))) * 43758.5453) > vFade) discard;`;
    if (depth) {
      s.fragmentShader = s.fragmentShader.replace("#include <alphatest_fragment>", `${sample}
        if (impA.a < 0.5) discard;`);
    } else {
      s.fragmentShader = s.fragmentShader
        .replace("#include <map_fragment>", `${sample}
          impN = texture2D(tImpN, impUV(vF01.xy)) * vWt.x + texture2D(tImpN, impUV(vF01.zw)) * vWt.y + texture2D(tImpN, impUV(vF2)) * vWt.z;
          diffuseColor.rgb = impA.rgb / max(impA.a, 1e-3) * mix(vec3(1.0), vTint * 1.4, impN.a);
          diffuseColor.a = impA.a;
          // Trees on the plateau seen from far up: lift the crowns so the wood inside the wall
          // reads as lit canopy, not a flat dark carpet (the wild wood below keeps its depth).
          { vec3 wp = (inverse(viewMatrix) * vec4(-vViewPosition, 1.0)).xyz;
            diffuseColor.rgb *= 1.0 + 0.55 * smoothstep(250.0, 1000.0, length(vViewPosition)) * smoothstep(-40.0, -10.0, wp.y); }`)
        .replace("#include <normal_fragment_begin>", `#include <normal_fragment_begin>
          { vec3 nl = normalize(impN.xyz * 2.0 - 1.0);
            normal = normalize((viewMatrix * vec4(vBasis * nl, 0.0)).xyz); nonPerturbedNormal = normal; }`)
        .replace("#include <emissivemap_fragment>", `#include <emissivemap_fragment>`);
    }
  };
  return mat;
}

/// Draw every family's impostor frames into two atlases.
function bakeImpostors(renderer, kinds, { N, F }) {
  const W = IMP_COLS * N * F, H = IMP_ROWS * N * F;
  const opt = { generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, depthBuffer: true };
  const rtA = new THREE.WebGLRenderTarget(W, H, { ...opt, colorSpace: THREE.SRGBColorSpace });
  const rtN = new THREE.WebGLRenderTarget(W, H, opt);
  const vs = `attribute float leaf; varying vec2 vUv; varying vec3 vCol; varying vec3 vN; varying float vLeaf;
    void main() { vUv = uv; vCol = color; vN = normal; vLeaf = leaf; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
  const mk = (frag, map) => new THREE.ShaderMaterial({ uniforms: { map: { value: map } }, vertexColors: true, side: THREE.DoubleSide, vertexShader: vs, fragmentShader: frag });
  const map = kinds[0].map;
  // Coverage is premultiplied so mip levels darken nothing at the edges.
  const matA = mk(`uniform sampler2D map; varying vec2 vUv; varying vec3 vCol; varying float vLeaf;
    void main() { vec4 t = texture2D(map, vUv); if (t.a < 0.42) discard; gl_FragColor = vec4(t.rgb * vCol * mix(1.0, 0.85, vLeaf), 1.0); }`, map);
  const matN = mk(`uniform sampler2D map; varying vec2 vUv; varying vec3 vN; varying float vLeaf;
    void main() { vec4 t = texture2D(map, vUv); if (t.a < 0.42) discard; gl_FragColor = vec4(normalize(vN) * 0.5 + 0.5, vLeaf); }`, map);
  const scene = new THREE.Scene(), cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.01, 10);
  const boxes = [];
  const prev = { rt: renderer.getRenderTarget(), color: renderer.getClearColor(new THREE.Color()), alpha: renderer.getClearAlpha(), auto: renderer.autoClear, tone: renderer.toneMapping };
  renderer.autoClear = false; renderer.toneMapping = THREE.NoToneMapping;
  const t0 = performance.now();
  for (const [rt, mat, clear] of [[rtA, matA, [0, 0, 0]], [rtN, matN, [0.5, 1, 0.5]]]) {
    renderer.setRenderTarget(rt); renderer.setClearColor(new THREE.Color(...clear), 0); renderer.clear();
    IMP_FAMS.forEach((fam, fi) => {
      const k = kinds.find((x) => x.fam === fam);
      const geo = k.hi; geo.computeBoundingSphere();
      const bs = geo.boundingSphere, R = bs.radius * 1.02, c = bs.center;
      boxes[fi] = new THREE.Vector4(c.x, c.y, c.z, R);
      const mesh = new THREE.Mesh(geo, mat); scene.add(mesh);
      cam.left = -R; cam.right = R; cam.top = R; cam.bottom = -R; cam.near = 0.01; cam.far = R * 6; cam.updateProjectionMatrix();
      const col = fi % IMP_COLS, row = Math.floor(fi / IMP_COLS);
      for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
        const d = hemiDecode(i / (N - 1), j / (N - 1));
        const right = new THREE.Vector3(d.z, 0, -d.x); if (right.length() < 1e-4) right.set(1, 0, 0); right.normalize();
        cam.up.copy(new THREE.Vector3().crossVectors(d, right));
        cam.position.copy(c).addScaledVector(d, R * 3); cam.lookAt(c);
        rt.viewport.set((col * N + i) * F, (row * N + j) * F, F, F); rt.scissor.copy(rt.viewport); rt.scissorTest = true;
        renderer.setRenderTarget(rt);
        renderer.render(scene, cam);
      }
      scene.remove(mesh);
    });
    rt.scissorTest = false; rt.viewport.set(0, 0, W, H); rt.scissor.set(0, 0, W, H);
  }
  renderer.setRenderTarget(prev.rt); renderer.setClearColor(prev.color, prev.alpha); renderer.autoClear = prev.auto; renderer.toneMapping = prev.tone;
  matA.dispose(); matN.dispose();
  return { atlasA: rtA.texture, atlasN: rtN.texture, boxes, ms: performance.now() - t0, bytes: W * H * 4 * 2 * 4 / 3, size: [W, H] };
}

/// list: [[x, y, size, garden]], bushes: [[x, y, size]]. hAt: ground height. wild: far forest
/// points [[x, y, size]] with their own height function, drawn only as impostors.
export function buildForest(list, { phone, sunDir, bushes = [], hAt, U, nearWater, wild = null, impostors = true }) {
  const map = new THREE.CanvasTexture(atlas(phone ? 512 : 1024));
  map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 4;
  const sunView = { value: new THREE.Vector3() };
  const mat = treeMaterial(map, U, sunView);
  const group = new THREE.Group();
  const kinds = [];
  const fams = ["oak", "beech", "birch", "pine", "willow", "dead", "bush"];
  for (const fam of fams) for (let v = 0; v < (fam === "dead" || fam === "bush" ? 2 : 3); v++) {
    const seed = fams.indexOf(fam) * 10 + v;
    kinds.push({ fam, map, hi: treeGeometry(fam, seed, false, phone), lo: treeGeometry(fam, seed, true, phone) });
  }
  const kindsOf = (fam) => kinds.map((k, i) => (k.fam === fam ? i : -1)).filter((i) => i >= 0);
  const items = [], dummy = new THREE.Object3D(), r = rng(29);
  // Stands of trees differ: some darker and bluer, some warmer, over a hundred metres or so.
  const vn = (x, y) => { const h = (i, j) => { const s = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return s - Math.floor(s); }; const i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j, su = u * u * (3 - 2 * u), sv = v * v * (3 - 2 * v); return (h(i, j) * (1 - su) + h(i + 1, j) * su) * (1 - sv) + (h(i, j + 1) * (1 - su) + h(i + 1, j + 1) * su) * sv; };
  const leafTint = (fam, x = 0, y = 0) => {
    const stand = vn(x / 130 + 4.2, y / 130 - 2.6), warm = vn(x / 210 - 1.3, y / 210 + 5.1) - 0.5;
    const t = FAMILY[fam].tint, v = (0.78 + r() * 0.42) * (0.66 + 0.5 * stand), hue = (r() - 0.5) * 0.18 + warm * 0.22, au = r() < 0.06 ? 1 : 0;
    return [t[0] * v * (1 + hue + au * 0.6), t[1] * v * (1 - au * 0.15), t[2] * v * (1 - hue)];
  };
  function make(fam, x, y, size, id, at = hAt) {
    const ks = kindsOf(fam), kind = ks[Math.floor(r() * ks.length)];
    const H = fam === "bush" ? size : clamp(size * 1.55 + 2.5, 5, 19) * (fam === "pine" ? 1.25 : fam === "birch" ? 1.1 : 1) * (0.85 + r() * 0.3);
    const z = at(x, y);
    dummy.position.set(x, z - 0.05, -y);
    dummy.rotation.set((r() - 0.5) * 0.08, r() * 6.3, (r() - 0.5) * 0.08);
    const wide = fam === "bush" ? 1.6 + r() * 0.8 : 0.9 + r() * 0.3;
    dummy.scale.set(H * wide, H * (fam === "bush" ? 0.8 : 1), H * wide * (0.9 + r() * 0.2));
    dummy.updateMatrix();
    return { id, type: "tree", fam, kind, x, y, size, H, z, matrix: dummy.matrix.clone(), tint: leafTint(fam, x, y), r: H * 0.35, blot: 0 };
  }
  list.forEach(([x, y, s, garden], i) => {
    const roll = hash(x * 0.37 + y * 1.13);
    let fam;
    if (nearWater(x, y) && roll < 0.55) fam = "willow";
    else if (roll < 0.03) fam = "dead";
    else if (!garden) fam = roll < 0.45 ? "oak" : roll < 0.75 ? "beech" : roll < 0.9 ? "pine" : "birch";
    else fam = roll < 0.42 ? "oak" : roll < 0.64 ? "beech" : roll < 0.84 ? "birch" : "pine";
    items.push(make(fam, x, y, s, `t${i}`));
  });
  bushes.forEach(([x, y, s], i) => items.push(make("bush", x, y, s * 1.6, `b${i}`)));
  const far = [];
  if (wild) wild.list.forEach(([x, y, s], i) => { const roll = hash(x * 0.11 + y * 0.7); far.push(make(roll < 0.4 ? "pine" : roll < 0.75 ? "oak" : "beech", x, y, s, `w${i}`, wild.at)); });

  // Instanced meshes per shape and detail, filled each view with what is near and in sight.
  const withAttrs = (m, n) => {
    m.geometry.setAttribute("tint", new THREE.InstancedBufferAttribute(new Float32Array(n * 3), 3));
    m.geometry.setAttribute("fade", new THREE.InstancedBufferAttribute(new Float32Array(n).fill(1), 1));
    m.count = 0; m.frustumCulled = false; m.userData.items = [];
    group.add(m);
    return m;
  };
  const cap = (k) => items.filter((o) => o.kind === k).length + 64;
  const meshes = kinds.map((k, i) => {
    const mk = (geo) => { const n = cap(i), m = withAttrs(new THREE.InstancedMesh(geo, mat, n), n); m.castShadow = true; m.receiveShadow = true; return m; };
    return { hi: mk(k.hi.clone()), lo: mk(k.lo.clone()) };
  });
  let imp = null, baked = null;
  const near = phone ? 150 : 230, mid = phone ? 260 : 420, band = 30;
  const frustum = new THREE.Frustum(), pm = new THREE.Matrix4(), sphere = new THREE.Sphere(), last = { p: new THREE.Vector3(1e9, 0, 0), q: new THREE.Quaternion() };
  let dirty = true, useImp = impostors;
  const push = (m, o, fade) => {
    const i = m.count++;
    m.instanceMatrix.array.set(o.matrix.elements, i * 16);
    m.geometry.attributes.tint.array.set(o.tint, i * 3);
    m.geometry.attributes.fade.array[i] = fade;
    if (m.geometry.attributes.fam) m.geometry.attributes.fam.array[i] = IMP_FAMS.indexOf(o.fam);
    m.userData.items.push(o);
  };
  function partition(camera) {
    pm.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse); frustum.setFromProjectionMatrix(pm);
    const all = [...meshes.flatMap((m) => [m.hi, m.lo]), ...(imp ? [imp] : [])];
    for (const m of all) { m.count = 0; m.userData.items.length = 0; }
    const cp = camera.position, impOn = imp && useImp;
    const visit = (o, wildOne) => {
      if (o.edit?.del) return;
      const e = o.matrix.elements;
      sphere.center.set(e[12], e[13] + o.H * 0.5, e[14]); sphere.radius = o.H * 0.7 + 10;
      if (!frustum.intersectsSphere(sphere)) return;
      const d = cp.distanceTo(sphere.center);
      if (wildOne) { if (impOn) push(imp, o, 1); return; }
      if (d < near) push(meshes[o.kind].hi, o, 1);
      else if (!impOn || d < mid) push(meshes[o.kind].lo, o, impOn && d > mid - band ? (mid - d) / band : 1);
      if (impOn && d > mid - band) push(imp, o, d < mid ? 1 - (mid - d) / band : 1);
    };
    for (const o of items) visit(o, false);
    for (const o of far) visit(o, true);
    for (const x of all) {
      x.instanceMatrix.needsUpdate = true;
      for (const a of ["tint", "fade", "fam"]) if (x.geometry.attributes[a]) x.geometry.attributes[a].needsUpdate = true;
      x.visible = x.count > 0;
    }
    last.p.copy(cp); last.q.copy(camera.quaternion); dirty = false;
  }
  let addN = 0;
  const stats = { impostorMs: 0, impostorBytes: 0, atlas: null };
  return {
    group, count: items.length, items, material: mat, stats,
    lod(camera) {
      sunView.value.copy(sunDir).transformDirection(camera.matrixWorldInverse);
      const moved = camera.position.distanceTo(last.p) > Math.max(4, camera.position.y * 0.04) || 1 - Math.abs(camera.quaternion.dot(last.q)) > 0.0004;
      if (dirty || moved) partition(camera);
    },
    /// Draw the impostor atlases (once; call after the first frame is on screen).
    bake(renderer) {
      if (baked || !impostors) return;
      baked = bakeImpostors(renderer, kinds, phone ? { N: 8, F: 64 } : { N: 8, F: 96 });
      const n = items.length + far.length + 64;
      imp = withAttrs(new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), impostorMaterial(baked.atlasA, baked.atlasN, 8, baked.boxes, U, false), n), n);
      imp.geometry.setAttribute("fam", new THREE.InstancedBufferAttribute(new Float32Array(n), 1));
      imp.customDepthMaterial = impostorMaterial(baked.atlasA, baked.atlasN, 8, baked.boxes, U, true);
      imp.castShadow = true; imp.receiveShadow = true;
      stats.impostorMs = Math.round(baked.ms); stats.impostorBytes = Math.round(baked.bytes); stats.atlas = baked.size;
      dirty = true;
    },
    setImpostors(on) { useImp = on; dirty = true; },
    get baked() { return !!baked; },
    dirty() { dirty = true; },
    pickables() { return meshes.flatMap((m) => [m.hi, m.lo]).filter((m) => m.count > 0); },
    add(kind, x, y, src) {
      const fam = src ? src.fam : kind.startsWith("tree:") ? kind.slice(5) : kind === "bush" ? "bush" : ["oak", "beech", "birch", "pine"][Math.floor(r() * 4)];
      const o = make(fam, x, y, src ? src.size : fam === "bush" ? 2 : 6, `ta${addN++}`);
      if (src) { o.kind = src.kind; o.tint = src.tint.slice(); }
      if (items.filter((q) => q.kind === o.kind).length + 1 >= meshes[o.kind].hi.instanceMatrix.count) return null;
      items.push(o); dirty = true;
      return o;
    },
  };
}
