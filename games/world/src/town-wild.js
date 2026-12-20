// The wild land far below the walled plateau, seen as country from high up: wooded hills, a
// patchwork of strip fields and pasture bounded by dark hedgerows in the valley, a river that
// holds the sky, valley mist along the water. Cheap: one ring mesh whose land use (wood or
// field) is decided per vertex here and drawn in its shader, the near wood drawn as tree
// impostors (see town-trees.js) standing exactly where the shader paints wood, and two mist
// sheets.
import * as THREE from "three";
import { rng } from "./world-tools.js";

const smooth = (t) => t * t * (3 - 2 * t);
const sstep = (a, b, v) => smooth(Math.min(1, Math.max(0, (v - a) / (b - a))));
function vnoise(x, y, seed = 0) {
  const h = (i, j) => { const s = Math.sin(i * 127.1 + j * 311.7 + seed * 74.7) * 43758.5453; return s - Math.floor(s); };
  const i = Math.floor(x), j = Math.floor(y), u = smooth(x - i), v = smooth(y - j);
  return (h(i, j) * (1 - u) + h(i + 1, j) * u) * (1 - v) + (h(i, j + 1) * (1 - u) + h(i + 1, j + 1) * u) * v;
}
const fbm = (x, y, o = 5) => { let s = 0, a = 0.5, f = 1; for (let i = 0; i < o; i++) { s += a * vnoise(x * f, y * f, i); f *= 2.03; a *= 0.5; } return s; };

/// half: the plateau's half size. floor: roughly how far below the wild land lies.
/// Returns { group, height(x, y), trees: [[x, y, size]] for the forest impostors, mist }.
export function buildWild({ half, phone, noiseTex, U, floor = -150 }) {
  const group = new THREE.Group();
  const R0 = half * 0.92, R1 = 9000, rings = phone ? 56 : 96, segs = phone ? 112 : 192;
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
  // Land use: wood on the hills, the steep and far from the water; fields on the valley floor
  // and the gentle ground round the foot of the plateau. Woods hug the cliff foot, hiding the
  // seam. 1 = wood, 0 = open.
  const woodAt = (x, y) => {
    const r = Math.hypot(x, y), dr = Math.abs(r - river(Math.atan2(y, x)));
    const e = 6, sl = Math.hypot(height(x + e, y) - height(x - e, y), height(x, y + e) - height(x, y - e)) / (2 * e);
    let v = fbm(x / 1300 + 3.1, y / 1300 - 1.7, 4) * 0.9 + fbm(x / 330, y / 330, 3) * 0.35 + sl * 1.6;
    v += (height(x, y) - floor) / 900;                   // higher ground is wooded
    v -= Math.exp(-((dr / 650) ** 2)) * 0.32;              // the valley is farmed
    v += Math.exp(-(((r - R0) / 220) ** 2)) * 0.5;         // the wood at the cliff foot
    return sstep(0.55, 0.63, v);
  };
  const pos = [], idx = [], use = [];
  for (let i = 0; i <= rings; i++) {
    const t = i / rings, rIn = R0 * 0.35, r = rIn * Math.pow(R1 / rIn, t * t * 0.4 + t * 0.6);   // starts well under the plateau, so no gap at the cliff foot
    for (let j = 0; j <= segs; j++) {
      const a = (j / segs) * Math.PI * 2, x = Math.cos(a) * r, y = Math.sin(a) * r;
      pos.push(x, height(x, y), -y);
      use.push(r < R0 ? 1 : woodAt(x, y));
    }
  }
  for (let i = 0; i < rings; i++) for (let j = 0; j < segs; j++) {
    const a = i * (segs + 1) + j, b = a + segs + 1;
    idx.push(a, b, a + 1, a + 1, b, b + 1);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute("wood", new THREE.Float32BufferAttribute(use, 1));
  geo.setIndex(idx); geo.computeVertexNormals();
  const uni = { tNoise: { value: noiseTex }, uR0: { value: R0 }, ...U };
  const mat = new THREE.MeshStandardMaterial({ roughness: 1, color: 0xffffff });
  mat.customProgramCacheKey = () => "wild2";
  mat.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, uni);
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nattribute float wood; varying vec3 vW; varying vec3 vN; varying float vWood;")
      .replace("#include <project_vertex>", "#include <project_vertex>\nvW = (modelMatrix * vec4(transformed, 1.0)).xyz; vN = normal; vWood = wood;");
    s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>
      varying vec3 vW; varying vec3 vN; varying float vWood; uniform sampler2D tNoise; uniform float uR0, uTime, uCloudSh;
      float h21(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); } float gWk = 0.0;`)
      .replace("#include <map_fragment>", `#include <map_fragment>
      {
        vec2 w = vW.xz;
        float px = length(fwidth(w));                         // metres a pixel covers here
        // Far off, every small-scale term would tile into a regular dot grid (the noise picture
        // repeats every texture unit): past a few metres a pixel they give way to large rotated,
        // incommensurate samples, so the far wood is one continuous canopy broken by noise.
        float far = smoothstep(1.2, 5.0, px);
        float f1 = texture2D(tNoise, mat2(0.6, 0.8, -0.8, 0.6) * w / 730.0 + 0.17).g, f2 = texture2D(tNoise, mat2(0.92, -0.39, 0.39, 0.92) * w / 1930.0 + 0.53).b;
        float f3 = texture2D(tNoise, mat2(0.28, 0.96, -0.96, 0.28) * w / 311.0 + 0.71).r;
        float a = mix(texture2D(tNoise, w / 61.0).r, f1 * 0.6 + f3 * 0.4, far), b = mix(texture2D(tNoise, w / 17.0 + 0.3).g, f3 * 0.55 + f2 * 0.45, far), c = texture2D(tNoise, w / 420.0).b;
        float big = texture2D(tNoise, w / 2900.0 + 0.41).r;
        // Wood: dark olive masses, crowns catching the light, darker hollows.
        float bF = mix(texture2D(tNoise, mat2(0.8, 0.6, -0.6, 0.8) * w / 53.0).r, b, 1.0 - smoothstep(1.2, 5.0, px));
        bF = mix(bF, f3 * 0.5 + f1 * 0.3 + f2 * 0.2, far);
        float crowns = smoothstep(0.35, 0.7, bF * 0.75 + texture2D(tNoise, w / 6.3).r * 0.45 * (1.0 - smoothstep(0.6, 3.0, px)));
        crowns = mix(crowns, 0.08 + 0.42 * smoothstep(0.3, 0.75, bF), far);
        vec3 forest = mix(vec3(0.03, 0.042, 0.025), vec3(0.105, 0.12, 0.055), crowns);
        forest = mix(forest, forest * vec3(1.25, 1.05, 0.8), smoothstep(0.55, 0.8, c) * 0.7);    // oak and beech stands, warmer
        forest = mix(forest, vec3(0.035, 0.05, 0.04), smoothstep(0.6, 0.85, a) * 0.6);           // pine, bluer and darker
        // Fields: strips and closes in staggered rows, each its own crop, turned with the lie of
        // the land; hedges between the closes.
        float ang = floor(big * 7.0) * 0.45 + 0.3;
        mat2 R = mat2(cos(ang), sin(ang), -sin(ang), cos(ang));
        vec2 p = R * w;
        vec2 sz = vec2(190.0, 80.0);
        float row = floor(p.y / sz.y);
        p.x += h21(vec2(row, 3.0)) * sz.x;
        vec2 cell = floor(p / sz), f = fract(p / sz);
        float hc = h21(cell);
        float strips = 1.0 + floor(hc * 4.0);
        float sx = f.x * strips, sid = floor(sx);
        float hs = h21(cell * 7.13 + sid);
        vec2 em = vec2(min(fract(sx), 1.0 - fract(sx)) * sz.x / strips, min(f.y, 1.0 - f.y) * sz.y);
        float hedgeD = min(min(f.x, 1.0 - f.x) * sz.x, em.y);
        vec3 crop;
        if (hs < 0.18) crop = vec3(0.11, 0.08, 0.055) * (0.85 + 0.3 * smoothstep(-0.2, 0.2, sin(p.y * 3.0) * (1.0 - smoothstep(0.15, 0.5, px))));   // ploughed
        else if (hs < 0.62) crop = mix(vec3(0.085, 0.11, 0.045), vec3(0.14, 0.16, 0.065), a);         // pasture
        else if (hs < 0.72) crop = vec3(0.24, 0.19, 0.09) * (0.9 + 0.2 * b);                         // ripe corn
        else if (hs < 0.82) crop = vec3(0.17, 0.16, 0.08) * (0.9 + 0.2 * b);                         // stubble, hay
        else crop = mix(vec3(0.11, 0.12, 0.05), vec3(0.16, 0.14, 0.07), b);                          // fallow, weedy
        crop *= 0.85 + 0.3 * h21(cell * 3.7 + sid * 1.3);
        crop = mix(crop, crop * 1.18, (1.0 - smoothstep(0.0, 1.5, em.x)) * 0.5);                    // the balk between strips
        float hedge = 1.0 - smoothstep(1.5, 3.5 + px * 0.6, hedgeD);
        hedge *= step(0.25, h21(floor(p / 23.0) + cell));                                            // gaps in the hedges
        crop = mix(crop, vec3(0.04, 0.055, 0.03), hedge * 0.9);
        // Wood or field, with a broken edge.
        // (The edge noise fades with distance as the mipmapped near terms used to, so the
        // painted wood stays where the impostor trees stand.)
        float aM = texture2D(tNoise, vec2(0.5), 16.0).r, bM = texture2D(tNoise, vec2(0.5), 16.0).g;   // what the near terms average to
        float wk = smoothstep(0.35, 0.65, vWood + mix((b - 0.5) * 0.5 + (a - 0.5) * 0.3, (bM - 0.5) * 0.5 + (aM - 0.5) * 0.3 + (f3 - 0.5) * 0.12, far));
        vec3 col = mix(crop, forest, wk); gWk = wk;
        // Bare earth and scree where the ground is steep.
        col = mix(col, vec3(0.24, 0.22, 0.19) * (0.8 + 0.4 * a), smoothstep(0.78, 0.6, normalize(vN).y) * 0.7);
        diffuseColor.rgb = col;
        // Shadows of the clouds drifting over the low country.
        vec2 cw = vW.xz / 2300.0 + vec2(uTime * 0.0028, uTime * 0.0011);
        float cl = smoothstep(0.5, 0.68, texture2D(tNoise, cw).r * 0.62 + texture2D(tNoise, mat2(0.8, 0.6, -0.6, 0.8) * cw * 2.7 + 0.37).g * 0.38);
        diffuseColor.rgb *= 1.0 - cl * 0.42 * uCloudSh * (1.0 - smoothstep(-60.0, -20.0, vW.y));
      }`)
      // Crowns of the wood catch the sun on one side and shade on the other: a bump from the
      // crown pattern, by screen derivatives.
      .replace("#include <normal_fragment_maps>", `#include <normal_fragment_maps>
      {
        float pxw = length(fwidth(vW.xz)), fine = 1.0 - smoothstep(1.2, 5.0, pxw);
        float hb = (texture2D(tNoise, vW.xz / 17.0 + 0.3).g * 0.7 * fine + texture2D(tNoise, mat2(0.8, 0.6, -0.6, 0.8) * vW.xz / 53.0).r * 0.6) * 9.0 * gWk * (1.0 - smoothstep(1.2, 5.0, pxw));
        vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition), R1 = cross(sy, normal), R2 = cross(normal, sx);
        float det = dot(sx, R1);
        vec3 grad = sign(det) * (dFdx(hb) * R1 + dFdy(hb) * R2);
        normal = normalize(abs(det) * normal - grad);
      }`);
  };
  const land = new THREE.Mesh(geo, mat);
  land.receiveShadow = false;   // the shadow map covers only the town; a cut-off plateau shadow looks wrong
  group.add(land);

  // Where the near wood stands, for the impostor trees: only where the land is wood.
  const trees = [];
  {
    const q = rng(55), n = phone ? 3000 : 9000;
    for (let i = 0; i < n * 4 && trees.length < n; i++) {
      const a = q() * Math.PI * 2, r = R0 + 20 + Math.pow(q(), 1.8) * 950, x = Math.cos(a) * r, y = Math.sin(a) * r;
      if (woodAt(x, y) < 0.55 + q() * 0.3) continue;
      trees.push([x, y, 7 + q() * 7]);
    }
    // A few field trees and hedgerow oaks in the open.
    for (let i = 0; i < (phone ? 120 : 360); i++) {
      const a = q() * Math.PI * 2, r = R0 + 200 + q() * 900, x = Math.cos(a) * r, y = Math.sin(a) * r;
      if (woodAt(x, y) > 0.3) continue;
      trees.push([x, y, 8 + q() * 6]);
    }
  }

  // The river: a ribbon of still water along the valley floor that holds the sky.
  {
    const pts = [], w = 14;
    for (let j = 0; j <= 360; j++) { const a = (j / 360) * Math.PI * 2, r = river(a); pts.push([Math.cos(a) * r, Math.sin(a) * r]); }
    const P0 = [];
    for (let j = 0; j < pts.length - 1; j++) {
      const [ax, ay] = pts[j], [bx, by] = pts[j + 1], L = Math.hypot(bx - ax, by - ay), nx = -(by - ay) / L, ny = (bx - ax) / L;
      const wa = w * (0.8 + 0.4 * Math.sin(j * 0.37)), wb = w * (0.8 + 0.4 * Math.sin((j + 1) * 0.37));
      const ha = height(ax, ay) + 3, hb = height(bx, by) + 3;
      const v = [[ax - nx * wa, ay - ny * wa, ha], [ax + nx * wa, ay + ny * wa, ha], [bx + nx * wb, by + ny * wb, hb], [bx - nx * wb, by - ny * wb, hb]];
      for (const k of [0, 2, 1, 0, 3, 2]) P0.push(v[k][0], v[k][2], -v[k][1]);
    }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P0, 3));
    const nn = new Float32Array(P0.length); for (let i = 1; i < nn.length; i += 3) nn[i] = 1;
    g.setAttribute("normal", new THREE.BufferAttribute(nn, 3));
    const rm = new THREE.MeshStandardMaterial({ color: 0x1a2426, roughness: 0.06, metalness: 0.0, envMapIntensity: 2.2, side: THREE.DoubleSide });
    group.add(new THREE.Mesh(g, rm));
  }

  // Mist lying along the river valley: soft sheets, slowly drifting.
  const mistU = { tNoise: { value: noiseTex }, uTime: U.uTime, uColor: { value: new THREE.Color(0xd8cfc2) }, uFog: { value: 1 }, uR0: { value: R0 } };
  const mistMat = new THREE.ShaderMaterial({
    uniforms: mistU, transparent: true, depthWrite: false,
    vertexShader: "varying vec3 vW; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",
    fragmentShader: `uniform sampler2D tNoise; uniform float uTime, uFog, uR0; uniform vec3 uColor; varying vec3 vW;
      void main() {
        vec2 w = vW.xz;
        float n = texture2D(tNoise, w / 1900.0 + vec2(uTime * 0.002, uTime * 0.0013)).r * 0.6 + texture2D(tNoise, w / 700.0 - vec2(uTime * 0.003, 0.0)).g * 0.4;
        float r = length(w), ang = atan(-w.y, w.x);
        float riv = uR0 * 2.1 + sin(ang * 3.0) * 160.0 + sin(ang * 7.0 + 1.3) * 70.0;
        float valley = exp(-pow((r - riv) / 520.0, 2.0));
        float a = smoothstep(0.32, 0.8, n) * (0.25 + 0.75 * valley) * smoothstep(uR0 * 1.02, uR0 * 1.4, r) * (1.0 - smoothstep(5000.0, 8500.0, r));
        gl_FragColor = vec4(uColor, a * 0.18 * uFog);
      }`,
  });
  for (const h of [floor - 55, floor - 25]) {
    const m = new THREE.Mesh(new THREE.RingGeometry(R0, R1 * 0.95, 96, 1), mistMat);
    m.rotation.x = -Math.PI / 2; m.position.y = h; m.renderOrder = 2;
    group.add(m);
  }
  return { group, height, trees, mist: mistU };
}
