// The wild land far below the walled plateau: forested hills running out to the horizon, mist
// lying in the valleys, a river catching the light. Cheap: one ring mesh shaded as forest, the
// near wood drawn as tree impostors (see town-trees.js), and soft mist sheets.
import * as THREE from "three";
import { rng } from "./world-tools.js";

const smooth = (t) => t * t * (3 - 2 * t);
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
  const R0 = half * 0.92, R1 = 9000, rings = phone ? 48 : 80, segs = phone ? 96 : 160;
  const river = (a) => R0 * 2.1 + Math.sin(a * 3.0) * 160 + Math.sin(a * 7.0 + 1.3) * 70;
  const height = (x, y) => {
    const r = Math.hypot(x, y);
    const hills = fbm(x / 900, y / 900) * 150 + fbm(x / 230 + 7, y / 230) * 40;
    const rise = Math.max(0, (r - 1500) / 6000) * 380;
    const dr = Math.abs(r - river(Math.atan2(y, x)));
    const valley = Math.exp(-((dr / 220) ** 2)) * 70;
    const near = Math.min(1, Math.max(0, (r - R0) / 300));
    return floor - 30 + (hills - 60 - valley) * (0.35 + 0.65 * near) + rise;
  };
  const pos = [], idx = [];
  for (let i = 0; i <= rings; i++) {
    const t = i / rings, rIn = R0 * 0.35, r = rIn * Math.pow(R1 / rIn, t * t * 0.4 + t * 0.6);   // starts well under the plateau, so no gap at the cliff foot
    for (let j = 0; j <= segs; j++) {
      const a = (j / segs) * Math.PI * 2, x = Math.cos(a) * r, y = Math.sin(a) * r;
      pos.push(x, height(x, y), -y);
    }
  }
  for (let i = 0; i < rings; i++) for (let j = 0; j < segs; j++) {
    const a = i * (segs + 1) + j, b = a + segs + 1;
    idx.push(a, b, a + 1, a + 1, b, b + 1);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  geo.setIndex(idx); geo.computeVertexNormals();
  const uni = { tNoise: { value: noiseTex }, ...U };
  const mat = new THREE.MeshStandardMaterial({ roughness: 1, color: 0xffffff });
  mat.customProgramCacheKey = () => "wild";
  mat.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, uni);
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vW; varying vec3 vN;")
      .replace("#include <project_vertex>", "#include <project_vertex>\nvW = (modelMatrix * vec4(transformed, 1.0)).xyz; vN = normal;");
    s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec3 vW; varying vec3 vN; uniform sampler2D tNoise;")
      .replace("#include <map_fragment>", `#include <map_fragment>
      {
        vec2 w = vW.xz;
        float a = texture2D(tNoise, w / 61.0).r, b = texture2D(tNoise, w / 17.0 + 0.3).g, c = texture2D(tNoise, w / 420.0).b;
        float crowns = smoothstep(0.3, 0.75, b * 0.7 + a * 0.4);
        vec3 forest = mix(vec3(0.05, 0.075, 0.035), vec3(0.16, 0.2, 0.08), crowns);
        forest = mix(forest, vec3(0.2, 0.16, 0.08), smoothstep(0.7, 0.85, c) * 0.6);
        vec3 meadow = mix(vec3(0.3, 0.33, 0.14), vec3(0.42, 0.38, 0.2), a);
        float open = smoothstep(0.62, 0.72, c * 0.8 + a * 0.3);
        vec3 col = mix(forest, meadow, open);
        col = mix(col, vec3(0.3, 0.27, 0.23), smoothstep(0.72, 0.55, normalize(vN).y));
        diffuseColor.rgb = col;
      }`);
  };
  const land = new THREE.Mesh(geo, mat);
  land.receiveShadow = false;   // the shadow map covers only the town; a cut-off plateau shadow looks wrong
  group.add(land);

  // Where the near wood stands, for the impostor trees.
  const trees = [];
  {
    const q = rng(55), n = phone ? 2500 : 7000;
    for (let i = 0; i < n * 3 && trees.length < n; i++) {
      const a = q() * Math.PI * 2, r = R0 + 30 + Math.pow(q(), 1.7) * 1300, x = Math.cos(a) * r, y = Math.sin(a) * r;
      if (fbm(x / 400, y / 400, 3) < 0.42) continue;
      trees.push([x, y, 7 + q() * 7]);
    }
  }

  // The river: a ribbon of bright, still water along the valley floor.
  {
    const pts = [], w = 9;
    for (let j = 0; j <= 360; j++) { const a = (j / 360) * Math.PI * 2, r = river(a); pts.push([Math.cos(a) * r, Math.sin(a) * r]); }
    const P0 = [];
    for (let j = 0; j < pts.length - 1; j++) {
      const [ax, ay] = pts[j], [bx, by] = pts[j + 1], L = Math.hypot(bx - ax, by - ay), nx = -(by - ay) / L, ny = (bx - ax) / L;
      const ha = height(ax, ay) + 3, hb = height(bx, by) + 3;
      const v = [[ax - nx * w, ay - ny * w, ha], [ax + nx * w, ay + ny * w, ha], [bx + nx * w, by + ny * w, hb], [bx - nx * w, by - ny * w, hb]];
      for (const k of [0, 2, 1, 0, 3, 2]) P0.push(v[k][0], v[k][2], -v[k][1]);
    }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P0, 3));
    const nn = new Float32Array(P0.length); for (let i = 1; i < nn.length; i += 3) nn[i] = 1;
    g.setAttribute("normal", new THREE.BufferAttribute(nn, 3));
    const rm = new THREE.MeshStandardMaterial({ color: 0x3a4a48, roughness: 0.22, metalness: 0.1, envMapIntensity: 1.1, side: THREE.DoubleSide });
    group.add(new THREE.Mesh(g, rm));
  }

  // Mist in the low ground: soft sheets, slowly drifting.
  const mistU = { tNoise: { value: noiseTex }, uTime: U.uTime, uColor: { value: new THREE.Color(0xd8cfc2) }, uFog: { value: 1 }, uR0: { value: R0 } };
  const mistMat = new THREE.ShaderMaterial({
    uniforms: mistU, transparent: true, depthWrite: false,
    vertexShader: "varying vec3 vW; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",
    fragmentShader: `uniform sampler2D tNoise; uniform float uTime, uFog, uR0; uniform vec3 uColor; varying vec3 vW;
      void main() {
        vec2 w = vW.xz;
        float n = texture2D(tNoise, w / 1400.0 + vec2(uTime * 0.002, uTime * 0.0013)).r * 0.6 + texture2D(tNoise, w / 520.0 - vec2(uTime * 0.003, 0.0)).g * 0.4;
        float r = length(w);
        float a = smoothstep(0.3, 0.95, n) * smoothstep(uR0 * 1.02, uR0 * 1.35, r) * (1.0 - smoothstep(5000.0, 8500.0, r));
        gl_FragColor = vec4(uColor, a * 0.32 * uFog);
      }`,
  });
  for (const h of [floor - 55, floor - 25]) {
    const m = new THREE.Mesh(new THREE.RingGeometry(R0, R1 * 0.95, 96, 1), mistMat);
    m.rotation.x = -Math.PI / 2; m.position.y = h; m.renderOrder = 2;
    group.add(m);
  }
  return { group, height, trees, mist: mistU };
}
