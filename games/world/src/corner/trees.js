// Scanned trees for the street corner. Each kind is a real tree (Poly Haven, CC0) kept leaf by
// leaf: its trunk and limbs simplified to a few thousand triangles and wrapped in a tiling bark
// photograph, every kept leaf a quad standing where the real leaf stands, showing a leaf picture
// (tools/real/pack-scan-tree.mjs). Every tree of a kind is one instance.
//
// Distance: the leaves are kept in a random order, and as a tree gets further away the shader
// lets the last of them shrink away while the rest grow to keep the crown's cover, smoothly with
// distance, so nothing pops. Five draws hold the first 1, 2/5, 1/5, 1/10 and 1/24 of the leaves; a
// tree moves to the next one exactly where the leaves it leaves out have shrunk to nothing, so the
// switch is invisible. The wood goes from fine to coarse over short dithered bands at the 1/5 and
// 1/24 switches.
// Only beyond about 120 m does a tree hand over (over a 20 m band) to an impostor: the tree
// photographed from 64 directions over the upper half sphere, colour, bent normal, inner shade and
// depth per pixel, the three nearest pictures reprojected along the eye ray by their depth and
// blended by barycentric weight, lit at run time by the same sun and the same leaf lighting as
// the mesh, edges anti-aliased by alpha to coverage.
// Leaves are lit with a bent normal and the light reaching in, both baked from the whole crown,
// so a crown shades as one lumpy volume: lit and warm on its sun side, dark deep inside.
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };

/// The kinds, their real heights (metres, as baked) and what they are used for.
export const KINDS = {
  olive: { h: 4.98, use: "garden", tint: [0.8, 0.98, 0.66], scan: "orchard" },   // gnarled old orchard tree, leaves pushed from grey-green to an apple's green
  birch: { h: 4.53, use: "broadleaf", tint: [0.92, 1.0, 0.82], scan: "young" },    // young broadleaf
  // the big village shade trees: one scanned tree kept leaf by leaf (tools/real/pack-scan-tree.mjs),
  // its crown pulled in to a rounder habit and dressed in broad-leaf sprays; each tree turned,
  // sized and tinted its own way
  broad: { h: 19.3, use: "shade", tint: [0.86, 0.92, 0.7], scan: "shade", xz: 0.78 },
  broad2: { as: "broad" },
};
const kindOf = (k) => KINDS[k]?.as || k;

// the share of a tree's leaves each leaf draw holds (the leaves are in random order; the steps are
// close so no draw holds much more than the leaves still alive in it)
const LEAF_LEVELS = [1, 0.4, 0.2, 0.1, 1 / 24];

// (leaf pictures as glTF has them, v down from the top: the leaf rectangles are in those terms)
function loadTex(url, srgb = true, flipY = true) {
  return new Promise((ok, no) => new THREE.TextureLoader().load(url, (t) => {
    if (srgb) t.colorSpace = THREE.SRGBColorSpace;
    t.flipY = flipY;
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; ok(t);
  }, undefined, no));
}

export async function loadTrees(base, names = Object.keys(KINDS)) {
  const loader = new GLTFLoader(), out = {};
  names = [...new Set(names.map(kindOf))].filter((n) => KINDS[n]?.scan);
  const sharedBark = names.length ? [
    loadTex(base + "shade-bark.webp"), loadTex(base + "shade-bark-n.webp", false)
  ] : [];
  await Promise.all(names.map(async (n) => {
    const f = KINDS[n].scan;
    const [gltf, crown, fr, leaf, leafN, bark, barkN] = await Promise.all([
      loader.loadAsync(`${base}${f}-wood.glb`), fetch(`${base}${f}-crown.json`).then((r) => r.json()), fetch(`${base}${f}-fronds.bin`).then((r) => r.arrayBuffer()),
      loadTex(`${base}${f}-leaf.webp`, true, false), loadTex(`${base}${f}-leaf-n.webp`, false, false),
      ...sharedBark,
    ]);
    // wood: "trunk"/"branch" near, "...1" middle distance, "...2" far
    const wood = [[], [], []];
    gltf.scene.updateMatrixWorld(true);
    gltf.scene.traverse((o) => {
      if (!o.isMesh) return;
      o.geometry = o.geometry.clone().applyMatrix4(o.matrixWorld);
      const m = /([12])$/.exec(o.name) || /([12])$/.exec(o.parent?.name || "");
      wood[m ? +m[1] : 0].push(o.geometry);
    });
    if (!wood[1].length) wood[1] = wood[0];
    if (!wood[2].length) wood[2] = wood[1];
    const all = frondGeometry(fr);
    const leaves = LEAF_LEVELS.map((s) => (s === 1 ? all : viewOf(all, Math.max(1, Math.round(all.userData.n * s)))));
    out[n] = { wood, leaves, crown, scan: true, tex: { leaf, leafN, bark, barkN } };
  }));
  for (const k of Object.keys(KINDS)) if (KINDS[k].as && out[KINDS[k].as]) out[k] = out[KINDS[k].as];
  return out;
}

/// The scanned tree's leaves as quads, each where its real leaf is (see pack-scan-tree.mjs):
/// position is the leaf's centre, aOff the corner's offset from it (scaled in the shader), colour
/// (baked light reaching in, sway, phase, rank in the random order).
function frondGeometry(buf, grow = 2.0) {
  const dv = new DataView(buf), n = buf.byteLength / 32;
  const P = new Float32Array(n * 12), O = new Float32Array(n * 12), N = new Float32Array(n * 12), T = new Float32Array(n * 16), UV = new Float32Array(n * 8), C = new Float32Array(n * 16), I = new Uint32Array(n * 6);
  for (let f = 0; f < n; f++) {
    const o = f * 32, g = (k) => dv.getInt16(o + k * 2, true);
    const c = [g(0) / 2048, g(1) / 2048, g(2) / 2048], u = [g(3) / 8192 * grow, g(4) / 8192 * grow, g(5) / 8192 * grow], v = [g(6) / 8192 * grow, g(7) / 8192 * grow, g(8) / 8192 * grow];
    const r = [dv.getUint16(o + 18, true), dv.getUint16(o + 20, true), dv.getUint16(o + 22, true), dv.getUint16(o + 24, true)].map((x) => x / 65535);
    const shade = dv.getUint8(o + 26) / 255, sway = dv.getUint8(o + 27) / 255, bn = [dv.getInt8(o + 28) / 127, dv.getInt8(o + 29) / 127, dv.getInt8(o + 30) / 127];
    const ul = Math.hypot(...u) || 1, ph = hash(f * 0.37);
    [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([i, j], q) => {
      const w = f * 4 + q;
      for (let k = 0; k < 3; k++) { P[w * 3 + k] = c[k]; O[w * 3 + k] = u[k] * i + v[k] * j; N[w * 3 + k] = bn[k]; T[w * 4 + k] = u[k] / ul; }
      T[w * 4 + 3] = 1; UV[w * 2] = i < 0 ? r[0] : r[2]; UV[w * 2 + 1] = j < 0 ? r[1] : r[3];
      C[w * 4] = shade; C[w * 4 + 1] = sway; C[w * 4 + 2] = ph; C[w * 4 + 3] = (f + 0.5) / n;
    });
    I.set([f * 4, f * 4 + 1, f * 4 + 2, f * 4, f * 4 + 2, f * 4 + 3], f * 6);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(P, 3)); geo.setAttribute("aOff", new THREE.BufferAttribute(O, 3)); geo.setAttribute("normal", new THREE.BufferAttribute(N, 3));
  geo.setAttribute("tangent", new THREE.BufferAttribute(T, 4)); geo.setAttribute("uv", new THREE.BufferAttribute(UV, 2));
  geo.setAttribute("color", new THREE.BufferAttribute(C, 4)); geo.setIndex(new THREE.BufferAttribute(I, 1));
  geo.boundingSphere = new THREE.Sphere(); geo.boundingBox = new THREE.Box3();
  for (let i = 0; i < n * 4; i++) { const p = new THREE.Vector3(P[i * 3] + O[i * 3], P[i * 3 + 1] + O[i * 3 + 1], P[i * 3 + 2] + O[i * 3 + 2]); geo.boundingBox.expandByPoint(p); }
  geo.boundingBox.getBoundingSphere(geo.boundingSphere);
  geo.userData.n = n;
  return geo;
}
/// The first `count` leaves of a leaf geometry, sharing its buffers.
function viewOf(geo, count) {
  const g = new THREE.BufferGeometry();
  for (const [k, a] of Object.entries(geo.attributes)) g.setAttribute(k, a);
  g.setIndex(geo.index); g.setDrawRange(0, count * 6);
  g.boundingSphere = geo.boundingSphere; g.boundingBox = geo.boundingBox; g.userData.n = count;
  return g;
}

// The hand-overs: a dither that grows across a distance band, the outgoing level losing exactly
// the pixels the incoming one gains. Worked out from the eye (uEye), also in the shadow pass, so
// near and far shadows hand over the same way. Each part has a band it fades in over (uFade.xy)
// and one it fades out over (uFade.zw), in units of the size factor k = h / 8 + 0.3, or in metres
// where uAbs is 1; a pixel is kept while dz < tIn and dz >= tOut.
const FADE_GLSL = `uniform vec3 uEye; uniform vec4 uFade; uniform vec4 uAbs; uniform float uKindH; varying vec2 vFadeT;`;
const fadeVertex = (im) => `mat4 FM = modelMatrix * ${im}; vec3 fc = (FM * vec4(0.0, uKindH * 0.5, 0.0, 1.0)).xyz;
    float fk = length(FM[1].xyz) * uKindH / 8.0 + 0.3, fd = distance(fc, uEye);
    { vec4 fth = uFade * mix(vec4(fk), vec4(1.0), uAbs);
      vFadeT = vec2(uFade.y > 0.0 ? smoothstep(fth.x, fth.y, fd) : 1.0, uFade.w > 0.0 ? smoothstep(fth.z, fth.w, fd) : 0.0); }`;
// (a dither, not alpha: the light and haze passes read the depth, which partial coverage would leave out)
// Leaves hand over whole leaf by whole leaf (each leaf its own random threshold), which reads as
// the crown quietly changing, not as a screen pattern; wood and impostors by a pixel dither.
const fadeFrag = (leaf = false) => `{ float dz = ${leaf ? "vLeafH" : "fract(52.9829189 * fract(dot(floor(gl_FragCoord.xy), vec2(0.06711056, 0.00583715))))"};
    if (dz >= vFadeT.x || dz < vFadeT.y) discard; }`;

// The leaf lighting, the same for the leaves and for the impostor (sh: the light reaching in).
const LEAF_LIGHT = `
        // the light reaching in: dark and a little blue-green deep in the crown and under it
        reflectedLight.indirectDiffuse *= mix(0.1, 1.15, sh) * mix(vec3(0.78, 0.92, 0.88), vec3(1.0), sh);
        reflectedLight.directDiffuse *= mix(0.35, 1.0, smoothstep(0.0, 0.6, sh));
        reflectedLight.indirectSpecular *= sh * 0.4;
        // light through the leaves when looking toward the sun, and a warm rim where it grazes
        { vec3 V = normalize(vViewPosition);
          float through = pow(clamp(dot(V, uSunV) * 0.5 + 0.5, 0.0, 1.0), 5.0);
          reflectedLight.directDiffuse += diffuseColor.rgb * vec3(1.0, 0.86, 0.45) * uSunCol * through * (0.15 + 0.5 * sh) * 0.35;
          float rim = pow(1.0 - abs(dot(normal, V)), 2.0) * max(dot(normal, uSunV), 0.0);
          reflectedLight.directDiffuse += diffuseColor.rgb * vec3(1.0, 0.78, 0.42) * uSunCol * rim * sh * 0.35; }`;
// the leaf colour: the kind's tint, a little less saturated, each tree its own hue
const LEAF_HUE = `diffuseColor.rgb *= mix(vec3(0.78, 0.9, 0.66), vec3(0.98, 0.96, 0.7), vHue);`;

/// Leaf material for the scanned leaves: real leaf pictures cut by their coverage (alpha to
/// coverage, and coverage held up in the small mip levels so the crown does not thin out with
/// distance), lit with the baked bent normal (the crown shades as one lumpy volume, its leaves'
/// own surface on top), the baked light-reaching-in (dark deep inside), and light through the
/// leaves toward the sun with a warm rim. With distance the last leaves in the random order
/// shrink away and the rest grow (uKeep: full-cover distance in k, least share, falloff power).
function frondMaterial(t, U, F, tint = [1, 1, 1], depth = false) {
  const m = depth ? new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: t.leaf, alphaTest: 0.5, side: THREE.DoubleSide })
    : new THREE.MeshStandardMaterial({ map: t.leaf, alphaTest: 0.5, side: THREE.DoubleSide, roughness: 0.68, metalness: 0 });
  if (!depth) m.alphaToCoverage = true;
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, U, F, { tLeafN: { value: t.leafN }, uTint: { value: new THREE.Vector3(...tint) } });
    s.vertexShader = s.vertexShader
      .replace("#include <common>", `#include <common>
        attribute vec4 color; attribute vec4 tangent; attribute vec3 aOff; uniform float uTime, uWind; uniform vec3 uKeep; ${FADE_GLSL}
        varying float vShade; varying vec3 vT; varying vec3 vB; varying float vHue; varying float vLeafH;`)
      .replace("#include <begin_vertex>", `${fadeVertex("instanceMatrix")}
        float kt = max(pow(uKeep.x * fk / max(fd, 0.01), uKeep.z), uKeep.y);
        float live = 1.0 - smoothstep(kt * 0.8, kt, color.a);
        vec3 transformed = position + aOff * (inversesqrt(min(kt * 0.9, 1.0)) * live);
        float ph = color.b * 6.2832 + instanceMatrix[3].x * 0.37 + instanceMatrix[3].z * 0.23;
        transformed += vec3(sin(uTime * 0.9 + ph), 0.3 * sin(uTime * 1.7 + ph), cos(uTime * 0.8 + ph)) * (0.035 * color.g * uWind);
        vShade = color.r; vLeafH = color.b; vHue = fract(sin(dot(instanceMatrix[3].xz, vec2(12.9898, 78.233))) * 43758.5453);
        vT = normalize(normalMatrix * mat3(instanceMatrix) * tangent.xyz); vB = normalize(normalMatrix * mat3(instanceMatrix) * cross(normal, tangent.xyz));`);
    s.fragmentShader = s.fragmentShader
      .replace("#include <common>", `#include <common>
        uniform sampler2D tLeafN; uniform vec3 uSunV, uSunCol, uTint; ${FADE_GLSL}
        varying float vShade; varying vec3 vT; varying vec3 vB; varying float vHue; varying float vLeafH;`)
      .replace("#include <alphatest_fragment>", `${fadeFrag(true)}
        // coverage kept up as the picture gets small, so far crowns stay full instead of going to lace
        { vec2 ts = vMapUv * 1024.0; float lod = 0.5 * log2(max(dot(dFdx(ts), dFdx(ts)), dot(dFdy(ts), dFdy(ts))));
          diffuseColor.a = clamp(diffuseColor.a * (1.0 + max(lod, 0.0) * 0.32), 0.0, 1.0); }
        #include <alphatest_fragment>`);
    if (depth) return;
    s.fragmentShader = s.fragmentShader
      .replace("#include <normal_fragment_begin>", `
        vec3 ln = texture2D(tLeafN, vMapUv).xyz * 2.0 - 1.0;
        vec3 normal = normalize(normalize(vNormal) + (vT * ln.x + vB * ln.y) * 0.4);
        vec3 nonPerturbedNormal = normal;`)
      .replace("#include <normal_fragment_maps>", "")
      .replace("#include <map_fragment>", `#include <map_fragment>
        diffuseColor.rgb *= uTint;
        { float lum = dot(diffuseColor.rgb, vec3(0.3, 0.59, 0.11)); diffuseColor.rgb = mix(vec3(lum), diffuseColor.rgb, 0.85); }
        ${LEAF_HUE}`)
      .replace("#include <aomap_fragment>", `float sh = vShade; ${LEAF_LIGHT}`);
  };
  m.customProgramCacheKey = () => (depth ? "frond2-d" : "frond2") + tint.join(",");
  return m;
}

/// Bark of the scanned tree: a tiling bark photograph wrapped on by projection from three
/// sides (blended by the surface's direction, so there is no seam anywhere), its furrows in the
/// surface directions, darker and damper toward the foot; the same hand-over dither.
const BARK_GLSL = `
        vec3 bw = pow(abs(normalize(vON)), vec3(4.0)); bw /= bw.x + bw.y + bw.z;
        vec3 bp = vOP * vec3(0.8, 0.45, 0.8);   // furrows run up the stem: stretched along the height
        vec3 bc = texture2D(tBark, bp.zy).rgb * bw.x + texture2D(tBark, bp.xz).rgb * bw.y + texture2D(tBark, bp.xy).rgb * bw.z;
        // damp, darker, a little greener at the foot
        bc *= mix(vec3(0.5, 0.52, 0.42), vec3(1.0), smoothstep(0.0, 2.2, vOP.y));`;
const BARK_COL = [0.74, 0.68, 0.62];
function scanBark(map, nmap, F, depth = false) {
  const m = depth ? new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking })
    : new THREE.MeshStandardMaterial({ roughness: 0.95, metalness: 0, color: new THREE.Color(...BARK_COL) });
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, F, depth ? {} : { tBark: { value: map }, tBarkN: { value: nmap } });
    s.vertexShader = s.vertexShader.replace("#include <common>", `#include <common>
      ${FADE_GLSL} varying vec3 vOP; varying vec3 vON; varying vec3 vAx; varying vec3 vAy; varying vec3 vAz;`).replace("#include <begin_vertex>", `#include <begin_vertex>
      vOP = position; vON = normal;
      ${depth ? "" : "{ mat3 NM = normalMatrix * mat3(instanceMatrix); vAx = normalize(NM[0]); vAy = normalize(NM[1]); vAz = normalize(NM[2]); }"}
      ${fadeVertex("instanceMatrix")}`);
    s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>
      ${FADE_GLSL} varying vec3 vOP; varying vec3 vON; varying vec3 vAx; varying vec3 vAy; varying vec3 vAz; uniform sampler2D tBark, tBarkN;`)
      .replace(depth ? "#include <clipping_planes_fragment>" : "#include <alphatest_fragment>", depth ? `${fadeFrag()}
      #include <clipping_planes_fragment>` : `#include <alphatest_fragment>
      ${fadeFrag()}`);
    if (depth) return;
    s.fragmentShader = s.fragmentShader
      .replace("#include <map_fragment>", `${BARK_GLSL}
        diffuseColor.rgb *= bc;`)
      .replace("#include <normal_fragment_maps>", `
        { vec3 tx = texture2D(tBarkN, bp.zy).xyz * 2.0 - 1.0, ty = texture2D(tBarkN, bp.xz).xyz * 2.0 - 1.0, tz = texture2D(tBarkN, bp.xy).xyz * 2.0 - 1.0;
          vec3 sn = sign(vON);
          vec3 pert = (vAz * tx.x * sn.x + vAy * tx.y) * bw.x + (vAx * ty.x + vAz * ty.y * sn.y) * bw.y + (vAx * tz.x * sn.z + vAy * tz.y) * bw.z;
          normal = normalize(normal + pert * 1.3); }`);
  };
  m.customProgramCacheKey = () => (depth ? "sbark2-d" : "sbark2");
  return m;
}

// ---- far trees: hemi-octahedral impostors baked from the near model at load ----
// Each kind is photographed (orthographic) from IMP_N x IMP_N directions over the upper half
// sphere: colour (gamma-encoded by hand in a linear picture, so its mip levels average right, then
// premultiplied by coverage), and in a second picture at half the size the bent
// normal (octahedral), the light reaching in and the depth along the view, also premultiplied.
// Baked once per renderer and kind and kept (an added tree reuses it).

const OCT_GLSL = `vec2 octEnc(vec3 n){ n /= abs(n.x) + abs(n.y) + abs(n.z); vec2 p = n.z >= 0.0 ? n.xy : (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); return p * 0.5 + 0.5; }
  vec3 octDec(vec2 e){ e = e * 2.0 - 1.0; vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (n.z < 0.0) n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); return normalize(n); }`;
const hemiDecode = (u, v) => { const ex = u * 2 - 1, ey = v * 2 - 1, px = (ex + ey) / 2, pz = (ex - ey) / 2; return new THREE.Vector3(px, Math.max(0, 1 - Math.abs(px) - Math.abs(pz)), pz).normalize(); };
const impCache = new WeakMap();
function bakeImpostor(renderer, a, kind, phone) {
  const IMP_N = phone ? 4 : 8;
  let byR = impCache.get(renderer); if (!byR) impCache.set(renderer, byR = new Map());
  if (byR.has(a)) return byR.get(a);
  const F = phone ? 144 : KINDS[kind].h > 10 ? 288 : 160, S = IMP_N * F, SN = S / 2;
  const opt = { generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, depthBuffer: true };
  const rtA = new THREE.WebGLRenderTarget(S, S, opt), rtN = new THREE.WebGLRenderTarget(SN, SN, opt);
  const scene = new THREE.Scene(), cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.01, 10);
  const prev = { rt: renderer.getRenderTarget(), auto: renderer.autoClear, cc: renderer.getClearColor(new THREE.Color()), ca: renderer.getClearAlpha() };
  renderer.autoClear = false;
  // the frame: round the crown's middle, wide enough for the whole tree from any side
  const bb = new THREE.Box3(); for (const g of [...a.wood[0], a.leaves[0]]) { if (!g.boundingBox) g.computeBoundingBox(); bb.union(g.boundingBox); }
  const c = bb.getCenter(new THREE.Vector3()); let R = 0;
  const v = new THREE.Vector3();
  for (const g of a.wood[0]) { const p = g.attributes.position; for (let i = 0; i < p.count; i++) R = Math.max(R, v.fromBufferAttribute(p, i).distanceTo(c)); }
  { const p = a.leaves[0].attributes.position, o = a.leaves[0].attributes.aOff; for (let i = 0; i < p.count; i++) R = Math.max(R, v.fromBufferAttribute(p, i).add(new THREE.Vector3().fromBufferAttribute(o, i)).distanceTo(c)); }
  R *= 1.03;
  const uD = { value: new THREE.Vector3() };
  const mk = (mode, leaf) => new THREE.ShaderMaterial({
    uniforms: { map: { value: a.tex.leaf }, tBark: { value: a.tex.bark }, uC: { value: c }, uR: { value: R }, uD, uTint: { value: new THREE.Vector3(...KINDS[kind].tint) } },
    side: THREE.DoubleSide, defines: leaf ? { LEAF: 1 } : {},
    vertexShader: `uniform vec3 uC, uD; uniform float uR; varying vec2 vUv; varying vec3 vN; varying float vShade; varying float vDepth; varying vec3 vOP; varying vec3 vON;
      #ifdef LEAF
      attribute vec4 color; attribute vec3 aOff;
      #endif
      void main(){ vec3 p = position;
        #ifdef LEAF
        p += aOff; vShade = color.r;
        #else
        vShade = 0.6;
        #endif
        vUv = uv; vN = normal; vOP = position; vON = normal; vDepth = dot(p - uC, uD) / (2.0 * uR) + 0.5;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0); }`,
    fragmentShader: `uniform sampler2D map, tBark; uniform vec3 uTint; varying vec2 vUv; varying vec3 vN; varying float vShade; varying float vDepth; varying vec3 vOP; varying vec3 vON;
      ${OCT_GLSL}
      void main(){ vec3 col;
        #ifdef LEAF
        vec4 t = texture2D(map, vUv);
        { vec2 ts = vUv * 1024.0; float lod = 0.5 * log2(max(dot(dFdx(ts), dFdx(ts)), dot(dFdy(ts), dFdy(ts)))); t.a *= 1.0 + max(lod, 0.0) * 0.32; }
        if (t.a < 0.5) discard;
        col = t.rgb * uTint; col = mix(vec3(dot(col, vec3(0.3, 0.59, 0.11))), col, 0.85);
        #else
        ${BARK_GLSL}
        col = bc * vec3(${BARK_COL.join(", ")});
        #endif
        ${mode === 0 ? "gl_FragColor = vec4(pow(col, vec3(1.0 / 2.2)), 1.0);" : "gl_FragColor = vec4(octEnc(normalize(vN)), vShade, clamp(vDepth, 0.0, 1.0));"} }`,
  });
  const parts = [...a.wood[0].map((g) => [g, false]), [a.leaves[0], true]];
  for (const [rt, mode, FF] of [[rtA, 0, F], [rtN, 1, F / 2]]) {
    renderer.setRenderTarget(rt); renderer.setClearColor(0x000000, 0); renderer.clear();
    const meshes = parts.map(([g, leaf]) => new THREE.Mesh(g, mk(mode, leaf)));
    for (const m of meshes) scene.add(m);
    cam.left = -R; cam.right = R; cam.top = R; cam.bottom = -R; cam.near = 0.01; cam.far = R * 6; cam.updateProjectionMatrix();
    for (let j = 0; j < IMP_N; j++) for (let i = 0; i < IMP_N; i++) {
      const d = hemiDecode(i / (IMP_N - 1), j / (IMP_N - 1));
      const right = new THREE.Vector3(d.z, 0, -d.x); if (right.length() < 1e-4) right.set(1, 0, 0); right.normalize();
      cam.up.copy(new THREE.Vector3().crossVectors(d, right)); cam.position.copy(c).addScaledVector(d, R * 3); cam.lookAt(c); uD.value.copy(d);
      rt.viewport.set(i * FF, j * FF, FF, FF); rt.scissor.copy(rt.viewport); rt.scissorTest = true;
      renderer.setRenderTarget(rt); renderer.render(scene, cam);
    }
    for (const m of meshes) { scene.remove(m); m.material.dispose(); }
    rt.scissorTest = false; rt.viewport.set(0, 0, rt.width, rt.height); rt.scissor.set(0, 0, rt.width, rt.height);
  }
  renderer.setRenderTarget(prev.rt); renderer.autoClear = prev.auto; renderer.setClearColor(prev.cc, prev.ca);
  const imp = { grid: IMP_N, A: rtA.texture, N: rtN.texture, c, R, F, bytes: (S * S + SN * SN) * 4 * 4 / 3 };
  byR.set(a, imp);
  return imp;
}
const impostorGLSL = IMP_N => `vec2 hemiEnc(vec3 d){ d.y = max(d.y, 0.0); d /= abs(d.x) + abs(d.y) + abs(d.z); return vec2(d.x + d.z, d.x - d.z) * 0.5 + 0.5; }
  vec3 hemiDec(vec2 f){ vec2 e = f / ${IMP_N - 1}.0 * 2.0 - 1.0; float px = (e.x + e.y) * 0.5, pz = (e.x - e.y) * 0.5; return normalize(vec3(px, max(0.0, 1.0 - abs(px) - abs(pz)), pz)); }
  vec3 impRight(vec3 v){ vec3 r = vec3(v.z, 0.0, -v.x); float l = length(r); return l < 1e-4 ? vec3(1.0, 0.0, 0.0) : r / l; }`;
/// A far tree: one quad facing the eye. For each of the three pictures nearest the view, the eye
/// ray through this pixel is met with that picture's plane, stepped once along the ray by the
/// depth found there (so the pictures line up instead of ghosting), and the three are blended by
/// their barycentric weights; then lit like the leaves.
function impostorMaterial(imp, U, F, depth) {
  const IMP_N = imp.grid, IMP_GLSL = impostorGLSL(IMP_N);
  const uni = { tImpA: { value: imp.A }, tImpN: { value: imp.N }, uC: { value: imp.c }, uR: { value: imp.R }, ...F };
  const mat = depth ? new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking }) : new THREE.MeshStandardMaterial({ roughness: 0.68, metalness: 0, alphaTest: 0.5, side: THREE.DoubleSide });
  if (!depth) mat.alphaToCoverage = true;
  mat.customProgramCacheKey = () => (depth ? "cimp2-d" : "cimp2") + imp.F;
  mat.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, uni, { uTime: U.uTime, uSunV: U.uSunV, uSunCol: U.uSunCol });
    s.vertexShader = s.vertexShader.replace("#include <common>", `#include <common>
      uniform vec3 uC; uniform float uR; varying vec3 vPL; varying vec3 vCam; varying vec4 vF01; varying vec2 vF2; varying vec3 vWt; varying mat3 vBasis; varying float vHue; ${FADE_GLSL} ${IMP_GLSL}`)
      .replace("#include <begin_vertex>", `
      mat4 IM = modelMatrix * instanceMatrix;
      vec3 camL = (inverse(IM) * vec4(cameraPosition, 1.0)).xyz;
      vec3 v = normalize(camL - uC); v.y = max(v.y, 0.0); v = normalize(v + vec3(0.0, 1e-4, 0.0));
      vec3 right = impRight(v), up = cross(v, right);
      vPL = uC + (right * position.x + up * position.y) * 2.3 * uR; vCam = camL;
      vec3 transformed = vPL${depth ? " - v * uR" : ""};
      vec2 g = hemiEnc(v) * ${IMP_N - 1}.0, f0 = floor(g), fr = g - f0; vec2 A, B, C;
      if (fr.x + fr.y < 1.0) { A = f0; B = f0 + vec2(1.0, 0.0); C = f0 + vec2(0.0, 1.0); vWt = vec3(1.0 - fr.x - fr.y, fr.x, fr.y); }
      else { A = f0 + 1.0; B = f0 + vec2(0.0, 1.0); C = f0 + vec2(1.0, 0.0); vWt = vec3(fr.x + fr.y - 1.0, 1.0 - fr.x, 1.0 - fr.y); }
      vF01 = vec4(clamp(A, 0.0, ${IMP_N - 1}.0), clamp(B, 0.0, ${IMP_N - 1}.0)); vF2 = clamp(C, 0.0, ${IMP_N - 1}.0);
      vBasis = mat3(normalize(IM[0].xyz), normalize(IM[1].xyz), normalize(IM[2].xyz));
      vHue = fract(sin(dot(instanceMatrix[3].xz, vec2(12.9898, 78.233))) * 43758.5453);
      ${fadeVertex("instanceMatrix")}`)
      .replace("#include <beginnormal_vertex>", "vec3 objectNormal = vec3(0.0, 1.0, 0.0);");
    s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>
      uniform sampler2D tImpA, tImpN; uniform vec3 uC; uniform float uR; uniform vec3 uSunV, uSunCol;
      varying vec3 vPL; varying vec3 vCam; varying vec4 vF01; varying vec2 vF2; varying vec3 vWt; varying mat3 vBasis; varying float vHue; ${FADE_GLSL}
      ${IMP_GLSL} ${OCT_GLSL}
      vec4 impA, impN;
      // one picture: the eye ray met with its plane, one step along the ray by the depth there
      void impTake(vec2 cell, float w, vec3 o, vec3 dir) {
        vec3 dF = hemiDec(cell), rF = impRight(dF), uF = cross(dF, rF);
        float dd = min(dot(dir, dF), -0.05);
        vec3 hit = o + dir * (dot(uC - o, dF) / dd);
        vec2 uv = vec2(dot(hit - uC, rF), dot(hit - uC, uF)) / (2.0 * uR) + 0.5;
        vec2 gx = dFdx(uv) / ${IMP_N}.0, gy = dFdy(uv) / ${IMP_N}.0;
        const float m = ${(0.5 / imp.F).toFixed(5)};
        vec2 a0 = (cell + clamp(uv, m, 1.0 - m)) / ${IMP_N}.0;
        float c0 = textureGrad(tImpA, a0, gx, gy).a;
        float dep = c0 > 0.02 ? textureGrad(tImpN, a0, gx, gy).w / c0 : 0.5;
        hit += dir * ((dep - 0.5) * 2.0 * uR / dd);
        uv = vec2(dot(hit - uC, rF), dot(hit - uC, uF)) / (2.0 * uR) + 0.5;
        float inside = step(0.0, uv.x) * step(uv.x, 1.0) * step(0.0, uv.y) * step(uv.y, 1.0);
        vec2 a1 = (cell + clamp(uv, m, 1.0 - m)) / ${IMP_N}.0;
        impA += textureGrad(tImpA, a1, gx, gy) * (w * inside);
        impN += textureGrad(tImpN, a1, gx, gy) * (w * inside);
      }
      void impAll() { impA = vec4(0.0); impN = vec4(0.0); vec3 dir = normalize(vPL - vCam);
        impTake(vF01.xy, vWt.x, vCam, dir); impTake(vF01.zw, vWt.y, vCam, dir); impTake(vF2, vWt.z, vCam, dir); }`);
    const cover = "smoothstep(0.06, 0.6, impA.a)";
    if (depth) s.fragmentShader = s.fragmentShader.replace("#include <alphatest_fragment>", `${fadeFrag()} impAll(); if (${cover} < 0.5) discard;`);
    else s.fragmentShader = s.fragmentShader
      .replace("#include <alphatest_fragment>", `if (diffuseColor.a < 0.02) discard;   // (smoothstep with equal edges is undefined)
        #include <alphatest_fragment>
        ${fadeFrag()}`)
      .replace("#include <map_fragment>", `impAll();
        diffuseColor.rgb = pow(impA.rgb / max(impA.a, 1e-3), vec3(2.2));
        diffuseColor.a = ${cover};
        ${LEAF_HUE}`)
      .replace("#include <normal_fragment_begin>", `#include <normal_fragment_begin>
        { vec3 nl = octDec(impN.xy / max(impA.a, 1e-3)); normal = normalize((viewMatrix * vec4(vBasis * nl, 0.0)).xyz); nonPerturbedNormal = normal; }`)
      .replace("#include <aomap_fragment>", `float sh = clamp(impN.z / max(impA.a, 1e-3), 0.0, 1.0);
        // the crown's shadow on itself, which the mesh gets from the shadow map and a flat
        // quad cannot: leaves turned from the sun and deep inside are mostly in it
        reflectedLight.directDiffuse *= mix(0.3, 1.0, smoothstep(0.0, 0.8, dot(normal, uSunV))) * mix(0.5, 1.0, sh);
        ${LEAF_LIGHT}`);
  };
  return mat;
}

/// The distances (see the top): leaves at full cover to D0 k, then thinning as (D0 k / d)^E to
/// the least share; the impostor across [I0, I1] metres. ?treeimp=a,b moves the impostor band
/// (for checks).
function tuning(phone) {
  const D0 = phone ? 4.0 : 4.5, E = 1.6, FMIN = LEAF_LEVELS[LEAF_LEVELS.length - 1];
  const q = typeof location !== "undefined" ? new URLSearchParams(location.search).get("treeimp") : null;
  const [I0, I1] = q ? q.split(",").map(Number) : phone ? [74,92] : [118,138];
  // where each leaf draw hands on to the next (in units of the tree's size factor), and where the
  // wood steps: at a fifth of the leaves and at the fewest
  const sl = LEAF_LEVELS.slice(1).map((f) => D0 * Math.pow(f, -1 / E));
  return { D0, E, FMIN, I0, I1, sl, s01: D0 * Math.pow(0.2, -1 / E), s12: D0 * Math.pow(FMIN, -1 / E) };
}

/// Trees at the given spots: [{ x, y, z, h, kind, rot }] in the corner's frame (x east, y north,
/// z up). Returns { group, update(camera) } — update moves each tree to the right detail level
/// and leaves out the ones outside the view.
export function buildTrees(assets, list, U, { phone = false, renderer } = {}) {
  const T = tuning(phone), { sl, s01, s12, I0, I1 } = T;
  const eye = { value: new THREE.Vector3() };
  const group = new THREE.Group(); group.name = "trees";
  const byKind = {};
  for (const t of list) (byKind[kindOf(t.kind)] ||= []).push(t);
  const kinds = Object.keys(byKind).filter((k) => assets[k]);
  const quad = new THREE.PlaneGeometry(1, 1);
  const sets = []; let impBytes = 0;
  for (const kind of kinds) {
    const items = byKind[kind], a = assets[kind], K = KINDS[kind];
    const imp = renderer ? bakeImpostor(renderer, a, kind, phone) : null; if (imp) impBytes += imp.bytes;
    const FF = (fade, abs) => ({ uEye: eye, uFade: { value: new THREE.Vector4(...fade) }, uAbs: { value: new THREE.Vector4(...abs) }, uKindH: { value: K.h }, uKeep: { value: new THREE.Vector3(T.D0, T.FMIN, T.E) } });
    const far = imp ? [I0, I1] : [0, 0];
    const inst = (geo, mat, depthMat) => {
      const im = new THREE.InstancedMesh(geo, mat, items.length);
      im.castShadow = true; im.receiveShadow = true; im.count = 0; im.frustumCulled = false;
      if (depthMat) im.customDepthMaterial = depthMat;
      group.add(im); return im;
    };
    // the leaves: one material for all the draws (only the last reaches the impostor band)
    const fl = FF([0, 0, ...far], [0, 0, 1, 1]);
    const leafM = frondMaterial(a.tex, U, fl, K.tint), leafD = frondMaterial(a.tex, U, fl, K.tint, true);
    const L = a.leaves.map((g) => inst(g, leafM, leafD));
    // the wood: fine -> middle -> coarse, dithered over a short band at each leaf switch
    const b01 = [s01 * 0.96, s01 * 1.04], b12 = [s12 * 0.96, s12 * 1.04];
    const wf = [FF([0, 0, ...b01], [0, 0, 0, 0]), FF([...b01, ...b12], [0, 0, 0, 0]), FF([...b12, ...far], [0, 0, 1, 1])];
    const W = a.wood.map((gs, l) => gs.map((g) => inst(g, scanBark(a.tex.bark, a.tex.barkN, wf[l]), scanBark(null, null, wf[l], true))));
    // trees only casting a shadow into the view (outside it themselves): near ones the coarse
    // leaves and wood at their far size whatever the distance, drawn with no colour or depth in
    // the picture; further ones their impostor
    const fs = { ...FF([0, 0, ...far], [0, 0, 1, 1]), uKeep: { value: new THREE.Vector3(0, T.FMIN, T.E) } };
    // (the shadow pass takes map, alpha test and side from the picture's material)
    const ghost = (leaf) => new THREE.MeshBasicMaterial(leaf ? { map: a.tex.leaf, alphaTest: 0.5, side: THREE.DoubleSide, colorWrite: false, depthWrite: false } : { colorWrite: false, depthWrite: false });
    const SH = [inst(a.leaves[a.leaves.length - 1], ghost(true), frondMaterial(a.tex, U, fs, K.tint, true)), ...a.wood[2].map((g) => inst(g, ghost(false), scanBark(null, null, fs, true)))];
    const fi = FF([I0, I1, 0, 0], [1, 1, 0, 0]);
    const IMP = imp ? inst(quad, impostorMaterial(imp, U, fi, false), impostorMaterial(imp, U, fi, true)) : null;
    const mats4 = items.map((t, i) => {
      const s = t.h / K.h, sx = s * (t.wide || 1) * (K.xz || 1) * (0.92 + 0.16 * hash(i * 1.7 + t.x)), sy = s * (0.94 + 0.12 * hash(i * 2.9 + t.y));
      return new THREE.Matrix4().compose(new THREE.Vector3(t.x, t.z - 0.15 * s, -t.y), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), t.rot ?? hash(t.x * 3.1 + t.y) * 6.283), new THREE.Vector3(sx, sy, sx * (0.9 + 0.2 * hash(i * 4.3))));
    });
    sets.push({ kind, items, mats4, L, W, IMP, SH, scan: true, last: new Int8Array(items.length).fill(-1) });
  }
  // the ground under each near tree: dark and damp at the foot of the trunk, and a broad soft
  // shade under the crown where little sky reaches (one draw for all of them)
  {
    const P = [], C = [], UV = [], I = [];
    const blob = (x, y, z, r, k) => { const b = P.length / 3; for (const [i, j] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { P.push(x + i * r, z + 0.04, -(y + j * r)); UV.push((i + 1) / 2, (j + 1) / 2); C.push(1, 1, 1, k); } I.push(b, b + 2, b + 1, b, b + 3, b + 2); };
    for (const st of sets) for (const t of st.items) { if (t.far) continue; const K = KINDS[st.kind], cr = assets[st.kind].crown.r; blob(t.x, t.y, t.z, t.h * 0.12 + 0.7, 0.85); blob(t.x, t.y, t.z, (cr[0] + cr[2]) * 0.5 * (t.h / K.h) * (t.wide || 1) * (K.xz || 1) * 0.95, 0.32); }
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
  const lastM = new THREE.Matrix4(), cam = new THREE.Vector3(), fr = new THREE.Frustum(), pm = new THREE.Matrix4(), sph = new THREE.Sphere();
  let triangles = 0; const tally = { drawn: 0, inView: 0, missing: 0, switches: 0, levels: [0, 0, 0, 0], all: [0, 0, 0, 0, 0] }; const tight = new THREE.Sphere();
  const trisOf = (g) => Math.min(g.drawRange.count, g.index ? g.index.count : g.attributes.position.count) / 3;
  function update(camera, force) {
    camera.updateMatrixWorld();
    pm.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
    if (!force && pm.equals(lastM)) return false;
    lastM.copy(pm); fr.setFromProjectionMatrix(pm);
    camera.getWorldPosition(cam); eye.value.copy(cam); triangles = 0; tally.drawn = tally.inView = tally.missing = tally.switches = 0; tally.levels = [0, 0, 0, 0]; tally.all = [0, 0, 0, 0, 0];
    for (const s of sets) {
      const nL = LEAF_LEVELS.map(() => 0), nW = [0, 0, 0]; let nI = 0, nS = 0;
      const kh = KINDS[s.kind].h;
      s.items.forEach((t, i) => {
        // the sphere takes in the tree's shadow too, so a tree just out of the picture still casts
        // its shadow into it (the shadow pass draws the same instances)
        sph.center.set(t.x, t.z + t.h * 0.5, -t.y); sph.radius = t.h * (0.9 * (t.wide || 1) + 1.6);
        tight.center.copy(sph.center); tight.radius = t.h * 0.95 * (t.wide || 1); const vis = fr.intersectsSphere(tight); if (vis) tally.inView++;
        if (!fr.intersectsSphere(sph)) { if (vis) tally.missing++; s.last[i] = -1; return; }
        // the same centre and size factor the shaders work from
        const M = s.mats4[i], e = M.elements;
        const d = Math.hypot(e[12] + e[4] * kh * 0.5 - cam.x, e[13] + e[5] * kh * 0.5 - cam.y, e[14] + e[6] * kh * 0.5 - cam.z);
        const k = Math.hypot(e[4], e[5], e[6]) * kh / 8 + 0.3;
        const put = (ims, n, l) => { for (const im of ims) im.setMatrixAt(n[l], M); n[l]++; };
        // (further than 45 m such a tree's shadow comes from its impostor)
        if (!vis) { if (s.IMP && d > 45) { s.IMP.setMatrixAt(nI++, M); tally.all[3]++; } else { for (const im of s.SH) im.setMatrixAt(nS, M); nS++; tally.all[4]++; } s.last[i] = -1; return; }
        let ll = 0; while (ll < sl.length && d >= sl[ll] * k) ll++;
        const lv = d < s01 * k ? 0 : d < s12 * k ? 1 : 2;   // (the wood's step, and the tally's)
        if (!s.IMP || d < I1) put([s.L[ll]], nL, ll);
        if (d < s01 * k * 1.04) put(s.W[0], nW, 0);
        if (d > s01 * k * 0.96 && d < s12 * k * 1.04) put(s.W[1], nW, 1);
        if (d > s12 * k * 0.96 && (!s.IMP || d < I1)) put(s.W[2], nW, 2);
        if (s.IMP && d > I0) { s.IMP.setMatrixAt(nI++, M); }
        const l = s.IMP && d > (I0 + I1) / 2 ? 3 : lv;
        if (s.last[i] >= 0 && s.last[i] !== l && vis) tally.switches++;
        s.last[i] = l; tally.drawn++; tally.all[l]++; if (vis) tally.levels[l]++;
      });
      s.L.forEach((im, l) => { im.count = nL[l]; im.instanceMatrix.needsUpdate = true; triangles += trisOf(im.geometry) * nL[l]; });
      s.W.forEach((ims, l) => { for (const im of ims) { im.count = nW[l]; im.instanceMatrix.needsUpdate = true; triangles += trisOf(im.geometry) * nW[l]; } });
      for (const im of s.SH) { im.count = nS; im.instanceMatrix.needsUpdate = true; triangles += trisOf(im.geometry) * nS; }
      if (s.IMP) { s.IMP.count = nI; s.IMP.instanceMatrix.needsUpdate = true; triangles += 2 * nI; }
    }
    return true;
  }
  return { group, update, sets, triangles: () => triangles, tally: () => ({ ...tally }), impBytes };
}
