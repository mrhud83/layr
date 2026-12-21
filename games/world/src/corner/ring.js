// The you-are-here ring: a small real ring lying on the ground round the visitor's spot, a band
// of hammered metal (or worked stone) with a bevelled edge, lit by the sun, with runes cut round
// its face that glow faintly from within, the glow slowly travelling round. The runes belong to
// no real alphabet and carry no real symbol: each is drawn from a few strokes picked by a seeded
// hand (glyphs()), in one of three hands - staves, whorls, knots.
//
// A ring is a recipe ({ mat, glyph, glow, size, band }) the visitor can change in the panel; it
// is kept on the device (localStorage, as the territory's edits are).
import * as THREE from "three";

export const MATS = {
  // (colours as seen, sRGB)
  bronze: { name: "Bronze", color: [0.7, 0.45, 0.22], metal: 1, rough: 0.34, groove: [0.18, 0.09, 0.03] },
  iron: { name: "Iron", color: [0.4, 0.39, 0.38], metal: 0.85, rough: 0.5, groove: [0.06, 0.05, 0.045] },
  stone: { name: "Stone", color: [0.5, 0.48, 0.44], metal: 0, rough: 0.85, groove: [0.1, 0.09, 0.08] },
  verdigris: { name: "Verdigris", color: [0.36, 0.52, 0.42], metal: 0.35, rough: 0.62, groove: [0.12, 0.08, 0.04] },
};
export const GLYPHS = { stave: "Staves", whorl: "Whorls", knot: "Knots" };
export const BANDS = { flat: "Flat", round: "Round", facet: "Faceted" };
export const GLOWS = { amber: [1.0, 0.62, 0.22], ember: [1.0, 0.3, 0.12], moon: [0.55, 0.8, 1.0], spirit: [0.45, 1.0, 0.7], violet: [0.72, 0.45, 1.0] };
export const PRESETS = {
  wayfarer: { name: "Wayfarer", mat: "bronze", glyph: "stave", glow: "amber", size: 3.0, band: "flat" },
  oldiron: { name: "Old Iron", mat: "iron", glyph: "knot", glow: "ember", size: 3.4, band: "facet" },
  moonstone: { name: "Moonstone", mat: "stone", glyph: "whorl", glow: "moon", size: 3.2, band: "round" },
  greenwood: { name: "Greenwood", mat: "verdigris", glyph: "knot", glow: "spirit", size: 2.8, band: "round" },
};
const KEY = "corner.ring";
const clampSize = (s) => Math.min(4, Math.max(2.5, +s || 3));

/// A recipe with every field valid (unknown values fall back to the first preset's).
export function validRing(r) {
  const d = PRESETS.wayfarer, o = r && typeof r === "object" ? r : {};
  return { mat: MATS[o.mat] ? o.mat : d.mat, glyph: GLYPHS[o.glyph] ? o.glyph : d.glyph, glow: GLOWS[o.glow] ? o.glow : d.glow, size: clampSize(o.size ?? d.size), band: BANDS[o.band] ? o.band : d.band };
}
export function loadRing() { try { return validRing(JSON.parse(localStorage.getItem(KEY) || "null")); } catch { return validRing(null); } }
export function saveRing(r) { try { localStorage.setItem(KEY, JSON.stringify(validRing(r))); return true; } catch { return false; } }
/// The preset a recipe is, if it is one.
export function presetOf(r) { for (const [k, p] of Object.entries(PRESETS)) if (p.mat === r.mat && p.glyph === r.glyph && p.glow === r.glow && p.band === r.band && Math.abs(p.size - r.size) < 0.01) return k; return null; }

// ---- the runes ----
function rand(seed) { let s = seed >>> 0 || 1; return () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296); }
/// N glyphs in the given hand, each a list of strokes in a 0..1 box: { k: "l", p: [[x,y]...] } a
/// polyline, { k: "a", c, r, a0, a1 } an arc, { k: "d", c, r } a dot (filled), { k: "o", c, r } a small ring.
export function glyphs(hand, n = 18, seed = 7) {
  const R = rand(seed * 977 + hand.length * 131), out = [];
  const pick = (a) => a[Math.floor(R() * a.length)];
  for (let g = 0; g < n; g++) {
    const S = [];
    if (hand === "stave") {
      // one or two leaning staves, branches off them at odd angles, a notch or a dot. Never a plain
      // upright cross: a branch never runs straight across the middle of a stave.
      const x0 = 0.3 + R() * 0.15, lean = (R() - 0.5) * 0.22;
      S.push({ k: "l", p: [[x0, 0.06], [x0 + lean, 0.94]] });
      const two = R() < 0.4, x1 = x0 + 0.32 + R() * 0.1;
      if (two) S.push({ k: "l", p: [[x1, 0.18 + R() * 0.2], [x1 + lean * 0.5, 0.94]] });
      const nb = 1 + Math.floor(R() * 3);
      for (let b = 0; b < nb; b++) {
        const y = pick([0.18, 0.32, 0.62, 0.78]) + (R() - 0.5) * 0.06, xs = x0 + lean * y, side = R() < 0.7 ? 1 : -1;
        const len = 0.22 + R() * 0.2, dy = pick([-0.24, -0.16, 0.16, 0.22]);
        const end = [xs + side * len, y + dy];
        if (R() < 0.35) S.push({ k: "l", p: [[xs, y], [xs + side * len * 0.6, y + dy * 0.2], end] });   // a bent branch
        else S.push({ k: "l", p: [[xs, y], end] });
      }
      if (R() < 0.55) S.push({ k: R() < 0.5 ? "d" : "o", c: [x0 + lean * 0.5 + (R() < 0.5 ? -0.17 : 0.2), 0.45 + (R() - 0.5) * 0.3], r: 0.05 + R() * 0.03 });
      else S.push({ k: "l", p: [[x0 + lean - 0.1, 0.94], [x0 + lean + 0.06, 0.84]] });   // a hooked foot
    } else if (hand === "whorl") {
      // a curl or two, an open arc, a dot in the eye of the curl
      const cx = 0.4 + R() * 0.2, cy = 0.35 + R() * 0.3, r0 = 0.16 + R() * 0.1;
      const turn = 1.2 + R() * 1.4, a0 = R() * Math.PI * 2, P = [];
      for (let k = 0; k <= 28; k++) { const t = k / 28, a = a0 + t * turn * Math.PI * 2 * (R() < 0.001 ? -1 : 1), r = r0 * (1 - 0.75 * t); P.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); }
      S.push({ k: "l", p: P });
      const ta = a0 - 0.2, tail = [cx + Math.cos(a0) * r0, cy + Math.sin(a0) * r0];
      S.push({ k: "l", p: [tail, [tail[0] + Math.cos(ta + 1.4) * 0.28, Math.min(0.95, Math.max(0.05, tail[1] + Math.sin(ta + 1.4) * 0.28))]] });
      if (R() < 0.7) S.push({ k: "a", c: [0.5 + (R() - 0.5) * 0.2, R() < 0.5 ? 0.2 : 0.8], r: 0.18 + R() * 0.1, a0: R() * 3, a1: 0 });
      if (S[S.length - 1].k === "a") S[S.length - 1].a1 = S[S.length - 1].a0 + 1.4 + R() * 1.6;
      S.push({ k: "d", c: [cx, cy], r: 0.04 });
      if (R() < 0.4) S.push({ k: "d", c: [0.2 + R() * 0.6, 0.9], r: 0.035 });
    } else {
      // knots: one or two closed loops crossed by a bar, an eye in a loop
      const lo = 1 + (R() < 0.5 ? 1 : 0);
      for (let l = 0; l < lo; l++) {
        const cx = 0.5 + (lo > 1 ? (l ? 0.13 : -0.13) : (R() - 0.5) * 0.1), cy = lo > 1 ? (l ? 0.66 : 0.34) : 0.5, rx = 0.16 + R() * 0.12, ry = (lo > 1 ? 0.15 : 0.3) + R() * 0.08, tw = (R() - 0.5) * 0.9, P = [];
        for (let k = 0; k <= 30; k++) { const a = (k / 30) * Math.PI * 2, x = Math.cos(a) * rx, y = Math.sin(a) * ry * (1 + 0.25 * Math.sin(2 * a + tw)); P.push([cx + x * Math.cos(tw * 0.5) - y * Math.sin(tw * 0.5), cy + x * Math.sin(tw * 0.5) + y * Math.cos(tw * 0.5)]); }
        S.push({ k: "l", p: P });
      }
      const y = 0.2 + R() * 0.6, sl = (R() - 0.5) * 0.5;
      S.push({ k: "l", p: [[0.12, y - sl * 0.4], [0.88, y + sl * 0.4]] });   // a slanting bar (never level through the middle)
      if (R() < 0.6) S.push({ k: "o", c: [0.5 + (R() - 0.5) * 0.3, 0.5 + (R() - 0.5) * 0.3], r: 0.05 });
      if (R() < 0.5) S.push({ k: "l", p: [[0.5, 0.94], [0.5 + (R() - 0.5) * 0.3, 0.8]] });
    }
    out.push(S);
  }
  return out;
}

/// The runes as a strip texture round the ring's face: r = the cut (sharp), g = the cut softened
/// (for the bevel of the cut and the glow spilling from it).
function runeTexture(hand, n = 14) {
  const W = 2048, H = 128, cell = W / n;
  const draw = (ctx, width, blur) => {
    ctx.clearRect(0, 0, W, H); ctx.fillStyle = "#000"; ctx.fillRect(0, 0, W, H);
    ctx.filter = blur ? `blur(${blur}px)` : "none";
    ctx.strokeStyle = ctx.fillStyle = "#fff"; ctx.lineWidth = width; ctx.lineCap = ctx.lineJoin = "round";
    glyphs(hand, n).forEach((S, i) => {
      const ox = i * cell + cell * 0.16, oy = H * 0.13, sx = cell * 0.68, sy = H * 0.74;
      const P = ([x, y]) => [ox + x * sx, oy + y * sy];
      for (const s of S) {
        ctx.beginPath();
        if (s.k === "l") { s.p.forEach((q, j) => { const [x, y] = P(q); if (j) ctx.lineTo(x, y); else ctx.moveTo(x, y); }); ctx.stroke(); }
        else if (s.k === "a") { const [x, y] = P(s.c); ctx.ellipse(x, y, s.r * sx, s.r * sy, 0, s.a0, s.a1); ctx.stroke(); }
        else { const [x, y] = P(s.c); ctx.ellipse(x, y, s.r * sx, s.r * sy, 0, 0, Math.PI * 2); if (s.k === "d") ctx.fill(); else ctx.stroke(); }
      }
      // a small lozenge between the runes
      const dx = (i + 1) * cell, dy = H * 0.5; ctx.beginPath(); ctx.moveTo(dx, dy - 10); ctx.lineTo(dx + 6, dy); ctx.lineTo(dx, dy + 10); ctx.lineTo(dx - 6, dy); ctx.closePath(); ctx.fill();
    });
    ctx.filter = "none";
  };
  const cv = document.createElement("canvas"); cv.width = W; cv.height = H;
  const a = document.createElement("canvas"); a.width = W; a.height = H;
  const ca = a.getContext("2d"), cc = cv.getContext("2d", { willReadFrequently: true });
  draw(ca, 12, 0); const sharp = ca.getImageData(0, 0, W, H).data;
  draw(ca, 15, 6); const soft = ca.getImageData(0, 0, W, H).data;
  const img = cc.createImageData(W, H);
  for (let i = 0; i < W * H; i++) { img.data[i * 4] = sharp[i * 4]; img.data[i * 4 + 1] = soft[i * 4]; img.data[i * 4 + 2] = 0; img.data[i * 4 + 3] = 255; }
  cc.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.NoColorSpace; t.wrapS = THREE.RepeatWrapping; t.anisotropy = 4; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter;
  return t;
}

// ---- the band ----
/// The band's cross-section (r across 0 inner .. 1 outer, z up), inner foot to outer foot, and the
/// face part (where the runes run) as a range of the profile's points.
function profile(band) {
  if (band === "round") {
    const P = [[0, 0]]; for (let k = 0; k <= 10; k++) { const a = Math.PI * (1 - k / 10); P.push([0.5 + 0.5 * Math.cos(a), 0.45 + 0.55 * Math.sin(a)]); } P.push([1, 0]);
    return { P, face: [3, 9] };
  }
  if (band === "facet") return { P: [[0, 0], [0, 0.55], [0.18, 0.85], [0.5, 1.0], [0.82, 0.85], [1, 0.55], [1, 0]], face: [2, 4] };
  return { P: [[0, 0], [0, 0.72], [0.1, 1.0], [0.9, 1.0], [1, 0.72], [1, 0]], face: [2, 3] };
}
/// The ring's mesh in its own units (1 = the ring's outer radius), lying flat: band + a soft
/// contact shadow on the ground round it (part 2). Attributes: uv (round, across), part.
function ringGeometry(band, segs = 112) {
  const { P, face } = profile(band);
  const rIn = 0.74, rOut = 1.0, hgt = 0.06;   // the band: a quarter of the radius wide, a sixteenth high
  const pos = [], nrm = [], uv = [], part = [], idx = [];
  const cols = segs + 1;
  // each segment of the profile its own strip (sharp bevels); the round band's normals smoothed
  const segN = []; for (let k = 0; k < P.length - 1; k++) { const da = (P[k + 1][0] - P[k][0]) * (rOut - rIn), dz = (P[k + 1][1] - P[k][1]) * hgt, l = Math.hypot(da, dz) || 1; segN.push([dz / l, -da / l]); }
  const ptN = P.map((_, i) => { const a = segN[Math.max(0, i - 1)], b = segN[Math.min(segN.length - 1, i)], x = a[0] + b[0], z = a[1] + b[1], l = Math.hypot(x, z) || 1; return [x / l, z / l]; });
  const fa0 = P[face[0]][0], fw = Math.max(1e-3, P[face[1]][0] - fa0);
  for (let k = 0; k < P.length - 1; k++) {
    const b0 = pos.length / 3, onFace = k >= face[0] && k < face[1] ? 0 : 1;
    for (const i of [k, k + 1]) {
      const [a, z] = P[i], r = rIn + (rOut - rIn) * a, [nr, nz] = band === "round" ? ptN[i] : segN[k];
      for (let s = 0; s <= segs; s++) {
        const t = (s / segs) * Math.PI * 2, sx = Math.sin(t), cz = -Math.cos(t);
        // (the profile's normal points "out" for a profile walked inner foot -> outer foot: flip it)
        pos.push(sx * r, z * hgt, cz * r); nrm.push(-nr * sx, -nz, -nr * cz); uv.push(s / segs, (a - fa0) / fw); part.push(onFace);
      }
    }
    for (let s = 0; s < segs; s++) { const a = b0 + s, b = a + 1, c = a + cols, d = c + 1; idx.push(a, b, c, b, d, c); }
  }
  const base = pos.length / 3;
  // contact shadow: a flat annulus from well inside to well outside the band, on the ground
  const SR = [0.55, 0.78, 1.02, 1.28];
  for (const r of SR) for (let s = 0; s <= segs; s++) { const t = (s / segs) * Math.PI * 2; pos.push(Math.sin(t) * r, 0.004, -Math.cos(t) * r); nrm.push(0, 1, 0); uv.push(s / segs, r); part.push(2); }
  for (let k = 0; k < SR.length - 1; k++) for (let s = 0; s < segs; s++) { const a = base + k * cols + s, b = a + 1, c = a + cols, d = c + 1; idx.push(a, b, c, b, d, c); }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("normal", new THREE.Float32BufferAttribute(nrm, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  g.setAttribute("part", new THREE.Float32BufferAttribute(part, 1));
  g.setIndex(idx);
  return g;
}

/// A ring object: mesh (one draw), recipe, set(recipe), place(x, y, metres across, hAt), uniforms.
export function makeRing(U) {
  const RU = { tRune: { value: null }, uGlow: { value: new THREE.Color() }, uGlowK: { value: 1 }, uFade: { value: 1 }, uTime: U.uTime, uGroove: { value: new THREE.Color() }, uScale: { value: 1 } };
  const mat = new THREE.MeshStandardMaterial({ transparent: true, depthWrite: true, roughness: 0.4, metalness: 1, envMapIntensity: 1.1 });
  mat.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, RU);
    sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nattribute float part; varying float vPart; varying vec2 vR;")
      .replace("#include <begin_vertex>", "#include <begin_vertex>\nvPart = part; vR = uv;");
    sh.fragmentShader = sh.fragmentShader.replace("#include <common>", `#include <common>
      varying float vPart; varying vec2 vR; uniform sampler2D tRune; uniform vec3 uGlow, uGroove; uniform float uGlowK, uFade, uTime, uScale;
      float rh(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      // hammer marks: shallow round dents on a jittered grid (the band's own units)
      float dents(vec2 p){ vec2 i = floor(p), f = fract(p); float d = 1.0;
        for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 o = vec2(x, y), c = o + vec2(rh(i + o), rh(i + o + 7.3)) * 0.8 + 0.1; vec2 q = f - c; d = min(d, dot(q, q)); }
        return exp(-d * 9.0); }
      float gCut = 0.0, gSoft = 0.0, gH = 0.0;`)
      .replace("#include <map_fragment>", `#include <map_fragment>
      {
        float face = 1.0 - step(0.5, vPart);
        vec2 ru = vec2(vR.x, 0.5 + (vR.y - 0.5) * 1.05);
        vec4 rt = texture2D(tRune, ru);
        float inside = step(0.0, ru.y) * step(ru.y, 1.0) * face;
        gCut = rt.r * inside; gSoft = rt.g * inside;
        vec2 hp = vec2(vR.x * 140.0, vR.y * 4.0 + vPart * 2.0);
        gH = dents(hp) * 0.6 - gSoft * 1.6;
        diffuseColor.rgb = mix(diffuseColor.rgb, uGroove, gCut * 0.85);
        diffuseColor.rgb *= 0.9 + 0.2 * rh(floor(hp));
      }`)
      .replace("#include <normal_fragment_maps>", `#include <normal_fragment_maps>
      if (vPart < 1.5) {
        vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition), R1 = cross(sy, normal), R2 = cross(normal, sx);
        float det = dot(sx, R1), hb = gH * 0.004 * uScale;
        vec3 grad = sign(det) * (dFdx(hb) * R1 + dFdy(hb) * R2);
        normal = normalize(abs(det) * normal - grad);
      }`)
      .replace("#include <roughnessmap_fragment>", "#include <roughnessmap_fragment>\nroughnessFactor = clamp(roughnessFactor + gCut * 0.3, 0.05, 1.0);")
      .replace("#include <emissivemap_fragment>", `#include <emissivemap_fragment>
      {
        float ang = vR.x * 6.2831853;
        // the glow travels slowly round the ring, and breathes
        float wave = 0.55 + 0.45 * sin(ang * 3.0 - uTime * 0.7);
        float breath = 0.8 + 0.2 * sin(uTime * 1.3);
        totalEmissiveRadiance += uGlow * (gCut * 0.9 + gSoft * 0.5) * wave * breath * uGlowK;
      }`)
      .replace("#include <dithering_fragment>", `#include <dithering_fragment>
      if (vPart > 1.5) {
        float r = vR.y, q1 = (r - 0.9) / 0.13;
        gl_FragColor = vec4(0.0, 0.0, 0.0, 0.5 * exp(-q1 * q1) * uFade);
      } else gl_FragColor.a = uFade;`);
  };
  mat.customProgramCacheKey = () => "you-ring";
  const mesh = new THREE.Mesh(new THREE.BufferGeometry(), mat);
  mesh.name = "you-ring"; mesh.frustumCulled = false; mesh.renderOrder = 4; mesh.castShadow = false; mesh.receiveShadow = true;
  let recipe = null, local = null, world = null;
  const last = new Float64Array(4).fill(NaN);
  function set(r) {
    const n = validRing(r), old = recipe; recipe = n;
    if (!old || old.band !== n.band) { mesh.geometry.dispose(); mesh.geometry = ringGeometry(n.band); local = Float32Array.from(mesh.geometry.attributes.position.array); world = mesh.geometry.attributes.position; last.fill(NaN); }
    if (!old || old.glyph !== n.glyph) { if (RU.tRune.value) RU.tRune.value.dispose(); RU.tRune.value = runeTexture(n.glyph); }
    const M = MATS[n.mat];
    mat.color.setRGB(...M.color, THREE.SRGBColorSpace); mat.metalness = M.metal; mat.roughness = M.rough; RU.uGroove.value.setRGB(...M.groove, THREE.SRGBColorSpace);
    RU.uGlow.value.setRGB(...GLOWS[n.glow]).multiplyScalar(3.2);
    return n;
  }
  /// Lay it on the ground at (x, y) metres, D metres across, its foot following the ground.
  function place(x, y, D, hAt) {
    if (Math.abs(x - last[0]) < 0.004 && Math.abs(y - last[1]) < 0.004 && Math.abs(D - last[2]) < D * 0.004) return;
    last[0] = x; last[1] = y; last[2] = D;
    const s = D / 2, a = world.array, n = world.count;
    // the ring's hold on the ground: each point raised by the ground under it (the band kept level
    // across its own width so it does not twist), the contact shadow a hair above the ground
    for (let i = 0; i < n; i++) {
      const lx = local[3 * i] * s, ly = local[3 * i + 1] * s, lz = local[3 * i + 2] * s;
      const wx = x + lx, wy = y - lz;
      a[3 * i] = wx; a[3 * i + 1] = hAt(wx, wy) + ly + 0.01; a[3 * i + 2] = -wy;
    }
    world.needsUpdate = true; mesh.geometry.computeBoundingSphere();
    RU.uScale.value = s;
  }
  set(loadRing());
  return { mesh, set, place, uniforms: RU, recipe: () => ({ ...recipe }) };
}
