// The country far below the walled plateau, as real land seen from the walls and the sky:
// meadows, woods, fields and closes of every shape with dark hedgerows between them, a few
// tracks, streams running down the low ground to a river that holds the sky, soft haze.
//
// Cheap: one ring mesh and one material. The fields are cells of a warped Voronoi pattern worked
// out in the shader (each its own crop, strips or pasture, at its own angle; hedged round, with
// gaps), so nothing repeats; the photographed grass is laid hex-tiled (hex.js) near the cliff
// foot, large slow variation everywhere. Wood or open is decided per vertex from the lie of the
// land (woods on the hills and steep slopes, farmed valleys); the streams follow the real fall of
// this land, traced once here, and with the river and tracks are drawn into one small canvas. The
// river is part of the same draw (a still, glossy patch of the land). No buildings anywhere.
import * as THREE from "three";
import { HEX_GLSL } from "./hex.js";

const smooth = (t) => t * t * (3 - 2 * t);
const sstep = (a, b, v) => smooth(Math.min(1, Math.max(0, (v - a) / (b - a))));
function vnoise(x, y, seed = 0) {
  const h = (i, j) => { const s = Math.sin(i * 127.1 + j * 311.7 + seed * 74.7) * 43758.5453; return s - Math.floor(s); };
  const i = Math.floor(x), j = Math.floor(y), u = smooth(x - i), v = smooth(y - j);
  return (h(i, j) * (1 - u) + h(i + 1, j) * u) * (1 - v) + (h(i, j + 1) * (1 - u) + h(i + 1, j + 1) * u) * v;
}
const fbm = (x, y, o = 5) => { let s = 0, a = 0.5, f = 1; for (let i = 0; i < o; i++) { s += a * vnoise(x * f, y * f, i); f *= 2.03; a *= 0.5; } return s; };
function rng(seed) { let s = seed >>> 0 || 1; return () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296); }

/// half: the plateau's half size. floor: roughly how far below the land lies. grass: ground.js's
/// grass set ({ c }). water: the scene's water polygons ([[x, y]...]) outside the wall, if any.
/// Returns { group, height(x, y), mist }.
export function buildWild({ half, phone, U, floor = -150, grass, water = [] }) {
  const group = new THREE.Group();
  const R0 = half * 0.92, R1 = 9000, rings = phone ? 64 : 96, segs = phone ? 128 : 192;
  const river = (a) => R0 * 2.1 + Math.sin(a * 3.0) * 160 + Math.sin(a * 7.0 + 1.3) * 70;
  const height = (x, y) => {
    const r = Math.hypot(x, y);
    const hills = fbm(x / 900, y / 900) * 150 + fbm(x / 230 + 7, y / 230) * 40;
    const rise = Math.max(0, (r - 1500) / 6000) * 380;
    const dr = Math.abs(r - river(Math.atan2(y, x)));
    const valley = Math.exp(-((dr / 260) ** 2)) * 70;
    const near = Math.min(1, Math.max(0, (r - R0) / 300));
    return floor - 30 + (hills - 60 - valley) * (0.35 + 0.65 * near) + rise;
  };
  // wood on the hills, the steep and far from the water; open, farmed land in the valleys and
  // round the plateau's foot (with a belt of wood hugging the cliff foot, hiding the seam)
  const woodAt = (x, y) => {
    const r = Math.hypot(x, y), dr = Math.abs(r - river(Math.atan2(y, x)));
    const e = 8, sl = Math.hypot(height(x + e, y) - height(x - e, y), height(x, y + e) - height(x, y - e)) / (2 * e);
    let v = fbm(x / 1100 + 3.1, y / 1100 - 1.7, 4) * 0.9 + fbm(x / 300, y / 300, 3) * 0.4 + sl * 1.7;
    v += (height(x, y) - floor) / 900;
    v -= Math.exp(-((dr / 600) ** 2)) * 0.3;
    v += Math.exp(-(((r - R0) / 140) ** 2)) * 0.45;
    return sstep(0.56, 0.66, v);
  };

  // ---- the streams, tracks and river, drawn once into a small canvas round the plateau ----
  const E = 2800, N = phone ? 1024 : 2048, px = N / (2 * E);
  const cv = document.createElement("canvas"); cv.width = cv.height = N;
  const g = cv.getContext("2d");
  g.fillStyle = "#000"; g.fillRect(0, 0, N, N);
  g.lineCap = g.lineJoin = "round";
  const P = (x, y) => [(x + E) * px, (E - y) * px];
  const stroke = (pts, col, w, blur) => {
    g.filter = blur ? `blur(${blur}px)` : "none"; g.strokeStyle = col; g.lineWidth = Math.max(1, w * px);
    g.beginPath(); pts.forEach(([x, y], i) => { const [a, b] = P(x, y); if (i) g.lineTo(a, b); else g.moveTo(a, b); }); g.stroke();
  };
  g.globalCompositeOperation = "lighter";
  // the river (red): a wide ribbon along its valley
  { const pts = []; for (let j = 0; j <= 720; j++) { const a = (j / 720) * Math.PI * 2, r = river(a) + Math.sin(a * 23.0) * 12; pts.push([Math.cos(a) * r, Math.sin(a) * r]); }
    stroke(pts, "rgb(255,0,0)", 26, 0); stroke(pts, "rgb(120,0,0)", 70, 6 * px * 8); }
  // streams (red, thinner): down the fall of the land from the hills to the river or a hollow
  const q = rng(911), streams = [];
  for (let k = 0; k < (phone ? 70 : 110); k++) {
    const a0 = q() * Math.PI * 2, r0 = R0 + 250 + q() * (E - R0 - 300);
    let x = Math.cos(a0) * r0, y = Math.sin(a0) * r0, vx = 0, vy = 0;
    if (woodAt(x, y) < 0.3 && q() < 0.6) continue;   // springs mostly in the hills
    const pts = [[x, y]];
    for (let s = 0; s < 260; s++) {
      const e = 6, gx = (height(x + e, y) - height(x - e, y)) / (2 * e), gy = (height(x, y + e) - height(x, y - e)) / (2 * e), gl = Math.hypot(gx, gy) || 1e-6;
      // downhill, with some momentum and a little wander, so it meanders
      vx = vx * 0.6 - (gx / gl) * 0.4 + (vnoise(x / 90, y / 90, 3) - 0.5) * 0.35; vy = vy * 0.6 - (gy / gl) * 0.4 + (vnoise(x / 90 + 5, y / 90, 3) - 0.5) * 0.35;
      const vl = Math.hypot(vx, vy) || 1; x += (vx / vl) * 12; y += (vy / vl) * 12; pts.push([x, y]);
      const r = Math.hypot(x, y);
      if (Math.abs(r - river(Math.atan2(y, x))) < 14 || r < R0 + 40 || r > E - 20) break;
    }
    if (pts.length > 25) streams.push(pts);
  }
  for (const s of streams) { stroke(s, "rgb(170,0,0)", 5, 0); stroke(s, "rgb(40,0,0)", 26, 10 * px * 2); }
  // tracks (green): a few winding ways across the open land, keeping off the steep
  for (let k = 0; k < (phone ? 18 : 26); k++) {
    const a0 = q() * Math.PI * 2, r0 = R0 + 120 + q() * 600;
    let x = Math.cos(a0) * r0, y = Math.sin(a0) * r0, h = a0 + (q() - 0.5) * 1.6;
    const pts = [[x, y]];
    for (let s = 0; s < 120; s++) {
      // turn toward the gentler ground ahead
      let best = h, bs = 1e9;
      for (const d of [-0.35, 0, 0.35]) { const tx = x + Math.cos(h + d) * 20, ty = y + Math.sin(h + d) * 20, sl = Math.abs(height(tx, ty) - height(x, y)) + woodAt(tx, ty) * 6 + q() * 1.5; if (sl < bs) { bs = sl; best = h + d; } }
      h = h * 0.6 + best * 0.4 + (q() - 0.5) * 0.12; x += Math.cos(h) * 20; y += Math.sin(h) * 20;
      if (Math.hypot(x, y) < R0 + 30 || Math.abs(x) > E - 20 || Math.abs(y) > E - 20) break;
      pts.push([x, y]);
    }
    if (pts.length > 12) stroke(pts, "rgb(0,200,0)", 3.2, 0);
  }
  // the map's own water outside the wall (blue)
  g.filter = "none"; g.fillStyle = "rgb(0,0,255)";
  for (const ring of water) { if (!ring || ring.length < 3) continue; g.beginPath(); ring.forEach(([x, y], i) => { const [a, b] = P(x, y); if (i) g.lineTo(a, b); else g.moveTo(a, b); }); g.closePath(); g.fill(); }
  g.globalCompositeOperation = "source-over"; g.filter = "none";
  const feat = new THREE.CanvasTexture(cv); feat.colorSpace = THREE.NoColorSpace; feat.anisotropy = 4;

  // ---- the land: rings out to the haze ----
  const pos = [], idx = [], use = [];
  for (let i = 0; i <= rings; i++) {
    const t = i / rings, rIn = R0 * 0.35, r = rIn * Math.pow(R1 / rIn, t * t * 0.45 + t * 0.55);
    for (let j = 0; j <= segs; j++) {
      const a = (j / segs) * Math.PI * 2, x = Math.cos(a) * r, y = Math.sin(a) * r;
      pos.push(x, height(x, y), -y);
      use.push(r < R0 ? 1 : woodAt(x, y));
    }
  }
  for (let i = 0; i < rings; i++) for (let j = 0; j < segs; j++) { const a = i * (segs + 1) + j, b = a + segs + 1; idx.push(a, b, a + 1, a + 1, b, b + 1); }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute("wood", new THREE.Float32BufferAttribute(use, 1));
  geo.setIndex(idx); geo.computeVertexNormals();
  const uni = { tFeat: { value: feat }, uE: { value: E }, uR0: { value: R0 }, tGrassW: { value: grass ? grass.c : null }, uCloudSh: { value: 0.7 }, uTime: U.uTime };
  const mat = new THREE.MeshStandardMaterial({ roughness: 1, metalness: 0, color: 0xffffff });
  mat.customProgramCacheKey = () => "corner-wild";
  mat.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, uni);
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nattribute float wood; varying vec3 vW; varying float vWood;")
      .replace("#include <project_vertex>", "#include <project_vertex>\nvW = (modelMatrix * vec4(transformed, 1.0)).xyz; vWood = wood;");
    s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>
      varying vec3 vW; varying float vWood; uniform sampler2D tFeat, tGrassW; uniform float uE, uR0, uTime, uCloudSh;
      ${HEX_GLSL}
      float h1(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      vec2 h2(vec2 p) { return fract(sin(vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)))) * 43758.5453); }
      float vn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
        return mix(mix(h1(i), h1(i + vec2(1, 0)), f.x), mix(h1(i + vec2(0, 1)), h1(i + vec2(1, 1)), f.x), f.y); }
      float fb(vec2 p) { return vn(p) * 0.5 + vn(p * 2.03 + 3.1) * 0.27 + vn(p * 4.1 + 7.7) * 0.15 + vn(p * 8.3 + 1.3) * 0.08; }
      float gWood = 0.0, gWater = 0.0, gBump = 0.0;`)
      .replace("#include <map_fragment>", `#include <map_fragment>
      {
        vec2 w = vec2(vW.x, -vW.z);
        float pxm = length(fwidth(w));                                   // metres a pixel covers
        // the features canvas: r water (river, streams), g tracks, b the map's own water
        vec2 fu = (vec2(w.x, -w.y) + uE) / (2.0 * uE);
        vec4 ft = vec4(0.0);
        float inF = step(0.0, fu.x) * step(fu.x, 1.0) * step(0.0, fu.y) * step(fu.y, 1.0);
        if (inF > 0.5) ft = texture2D(tFeat, fu);
        // the fields: cells of a warped Voronoi pattern, each its own close
        vec2 wp = w + (vec2(fb(w / 260.0), fb(w / 260.0 + 9.0)) - 0.5) * 120.0;
        float csz = mix(95.0, 170.0, vn(w / 1500.0));
        vec2 gp = wp / csz, gi = floor(gp), gf = fract(gp);
        float d1 = 9.0, d2 = 9.0; vec2 id = vec2(0.0);
        for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
          vec2 o = vec2(x, y), c = o + 0.15 + 0.7 * h2(gi + o), dd = c - gf; float d = dot(dd, dd);
          if (d < d1) { d2 = d1; d1 = d; id = gi + o; } else if (d < d2) d2 = d;
        }
        float edgeM = (sqrt(d2) - sqrt(d1)) * csz * 0.5;               // metres to the close's edge
        float hk = h1(id * 1.37 + 0.5), hk2 = h1(id * 2.71 + 4.0), ang = hk2 * 3.14159;
        vec2 dir = vec2(cos(ang), sin(ang));
        float along = dot(w, dir), across = dot(w, vec2(-dir.y, dir.x));
        // large slow change over the country: greener in the low ground, drier on the rises
        float mac = fb(w / 900.0), mid = fb(w / 140.0 + 4.0);
        vec3 pasture = mix(vec3(0.065, 0.095, 0.032), vec3(0.11, 0.135, 0.048), mac) * (0.85 + 0.3 * mid);
        vec3 crop;
        float fine = 1.0 - smoothstep(0.6, 2.5, pxm);
        if (hk < 0.5) crop = pasture * mix(0.9, 1.1, vn(w / 7.0));                                                    // pasture
        else if (hk < 0.62) crop = mix(vec3(0.12, 0.14, 0.055), vec3(0.15, 0.15, 0.065), mid);                          // meadow, uncut
        else if (hk < 0.7) crop = mix(vec3(0.17, 0.16, 0.075), vec3(0.2, 0.18, 0.09), mid) * (0.94 + 0.12 * fine * step(0.5, fract(across / 2.4)));   // hay, in swathes
        else if (hk < 0.78) crop = vec3(0.11, 0.08, 0.05) * (0.86 + 0.25 * fine * smoothstep(-0.3, 0.3, sin(across * 3.4)));   // ploughed
        else if (hk < 0.86) crop = mix(vec3(0.21, 0.17, 0.08), vec3(0.25, 0.2, 0.095), mid) * (0.93 + 0.1 * fine * step(0.5, fract(across / 1.6)));  // ripe corn
        else if (hk < 0.93) crop = mix(pasture, vec3(0.16, 0.15, 0.07), step(0.5, fract(across / 11.0)));              // strips, each its own
        else crop = mix(vec3(0.08, 0.095, 0.045), vec3(0.13, 0.12, 0.065), vn(w / 11.0));                               // rough, weedy
        crop *= 0.9 + 0.2 * h1(id * 5.3);
        // near the cliff foot, the photographed grass breaks every field up (hex-tiled: no repeat)
        float nearG = 1.0 - smoothstep(1.0, 4.0, pxm);
        if (nearG > 0.0) { vec3 gt = hxTex(tGrassW, hxSetup(w / 4.0, 1.0, vec2(0.0), 0.8)).rgb; crop = mix(crop, crop * gt / max(vec3(0.05), vec3(0.32, 0.33, 0.2)) * 0.9, nearG * 0.6); }
        // hedgerows round the closes, with gaps and swelling clumps where trees stand in them
        // (a big close is often split by an inner hedge or a fence line)
        float inner = hk2 > 0.6 ? abs(fract(along / (60.0 + 50.0 * hk)) - 0.5) * (60.0 + 50.0 * hk) : 99.0;
        float eM = min(edgeM, inner + 0.6);
        float hw = 1.0 + 1.4 * vn(w / 23.0) * vn(w / 7.0 + 3.0) * 1.6;      // wider where trees stand in it
        float hedge = (1.0 - smoothstep(hw, hw + 0.8 + pxm * 0.6, eM)) * smoothstep(0.18, 0.3, vn(w / 37.0 + id));
        vec3 hc = mix(vec3(0.03, 0.045, 0.02), vec3(0.06, 0.075, 0.03), vn(w / 5.0));
        // the hedge's shadow on the field beside it (cheap: a darker margin on one side)
        float shade = (1.0 - smoothstep(hw, hw + 3.0, eM)) * 0.25;
        vec3 col = mix(crop * (1.0 - shade), hc, hedge * 0.95);
        // the wood: dark crowns, lit and hollow, oak warmer, pine bluer
        float cr = fb(w / 9.0) * 0.6 + fb(w / 37.0) * 0.4;
        cr = mix(cr, 0.5 + (fb(w / 37.0) - 0.5) * 0.6, smoothstep(1.5, 6.0, pxm));
        vec3 forest = mix(vec3(0.03, 0.042, 0.022), vec3(0.11, 0.125, 0.05), smoothstep(0.32, 0.72, cr));
        forest = mix(forest, forest * vec3(1.25, 1.05, 0.78), smoothstep(0.55, 0.8, fb(w / 400.0)) * 0.7);
        forest = mix(forest, vec3(0.03, 0.045, 0.04), smoothstep(0.6, 0.8, fb(w / 650.0 + 3.0)) * 0.6);
        float wk = smoothstep(0.35, 0.65, vWood + (fb(w / 45.0) - 0.5) * 0.55);
        gWood = wk; gBump = cr * wk;
        col = mix(col, forest, wk);
        // a fringe of trees along the streams
        float stream = ft.r, near = smoothstep(0.05, 0.4, stream);
        col = mix(col, vec3(0.04, 0.055, 0.03), smoothstep(0.12, 0.3, stream) * (1.0 - smoothstep(0.55, 0.7, stream)) * 0.7 * (1.0 - wk));
        // tracks: worn earth, pale where dry
        float track = smoothstep(0.25, 0.7, ft.g) * (1.0 - wk * 0.7);
        col = mix(col, vec3(0.27, 0.23, 0.17) * (0.9 + 0.2 * vn(w / 3.0)), track * 0.85);
        // open water: still and dark, holding the sky (glossy below)
        gWater = max(smoothstep(0.55, 0.8, stream), ft.b);
        col = mix(col, vec3(0.035, 0.05, 0.055), gWater);
        // steep ground: bare earth and scree
        col = mix(col, vec3(0.22, 0.2, 0.17) * (0.8 + 0.4 * mid), smoothstep(0.78, 0.6, normalize(cross(dFdx(vW), dFdy(vW))).y) * 0.6 * (1.0 - gWater));
        diffuseColor.rgb = col;
        // shadows of the clouds drifting over the low country
        vec2 cw = w / 2300.0 + vec2(uTime * 0.0028, uTime * 0.0011);
        float cl = smoothstep(0.5, 0.7, fb(cw * 3.0));
        diffuseColor.rgb *= 1.0 - cl * 0.38 * uCloudSh;
      }`)
      .replace("#include <roughnessmap_fragment>", "#include <roughnessmap_fragment>\nroughnessFactor = mix(roughnessFactor, 0.08, gWater);")
      // crowns of the wood: a bump from the crown pattern, by screen derivatives; water flat
      .replace("#include <normal_fragment_maps>", `#include <normal_fragment_maps>
      {
        float hb = gBump * 6.0;
        vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition), R1 = cross(sy, normal), R2 = cross(normal, sx);
        float det = dot(sx, R1);
        vec3 grad = sign(det) * (dFdx(hb) * R1 + dFdy(hb) * R2);
        normal = normalize(abs(det) * normal - grad);
        normal = normalize(mix(normal, (viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz, gWater));
      }`);
  };
  const land = new THREE.Mesh(geo, mat);
  land.name = "wild-land";
  land.receiveShadow = false;   // (the shadow map covers only the territory)
  group.add(land);

  // mist lying along the river valley: one soft sheet, slowly drifting
  const mistU = { uTime: U.uTime, uColor: { value: new THREE.Color(0xd8cfc2) }, uFog: { value: 1 }, uR0: { value: R0 } };
  const mistMat = new THREE.ShaderMaterial({
    uniforms: mistU, transparent: true, depthWrite: false,
    vertexShader: "varying vec3 vW; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",
    fragmentShader: `uniform float uTime, uFog, uR0; uniform vec3 uColor; varying vec3 vW;
      float h1(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float vn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
        return mix(mix(h1(i), h1(i + vec2(1, 0)), f.x), mix(h1(i + vec2(0, 1)), h1(i + vec2(1, 1)), f.x), f.y); }
      void main() {
        vec2 w = vW.xz;
        float n = vn(w / 1900.0 + vec2(uTime * 0.002, uTime * 0.0013)) * 0.6 + vn(w / 700.0 - vec2(uTime * 0.003, 0.0)) * 0.4;
        float r = length(w), ang = atan(-w.y, w.x);
        float riv = uR0 * 2.1 + sin(ang * 3.0) * 160.0 + sin(ang * 7.0 + 1.3) * 70.0;
        float q = (r - riv) / 520.0, valley = exp(-q * q);
        float a = smoothstep(0.32, 0.8, n) * (0.25 + 0.75 * valley) * smoothstep(uR0 * 1.02, uR0 * 1.4, r) * (1.0 - smoothstep(5000.0, 8500.0, r));
        gl_FragColor = vec4(uColor, a * 0.16 * uFog);
      }`,
  });
  const mist = new THREE.Mesh(new THREE.RingGeometry(R0, R1 * 0.95, 96, 1), mistMat);
  mist.rotation.x = -Math.PI / 2; mist.position.y = floor - 40; mist.renderOrder = 2;
  group.add(mist);
  return { group, height, trees: [], mist: mistU };
}
