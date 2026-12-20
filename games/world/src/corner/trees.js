// Scanned trees for the street corner. Each kind is a real tree (Poly Haven, CC0) kept leaf by
// leaf: its trunk and limbs simplified to a few thousand triangles and wrapped in a tiling bark
// photograph, every kept leaf a quad standing where the real leaf stands, showing that leaf
// (tools/real/pack-scan-tree.mjs). Every tree of a kind is one instance. Three levels for each kind
// (all leaves near; a third of them, larger, further on; an impostor baked from the near tree
// beyond), handed over by a dither across distance bands so nothing pops. Leaves are lit with a
// bent normal and the light reaching in, both baked from the whole crown, so a crown shades as one
// lumpy volume: lit and warm on its sun side, dark deep inside.
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };

/// The kinds, their real heights (metres, as baked) and what they are used for.
export const KINDS = {
  olive: { h: 4.98, use: "garden", tint: [0.8, 0.98, 0.66], scan: "orchard" },   // gnarled old orchard tree, leaves pushed from grey-green to an apple's green
  birch: { h: 4.53, use: "broadleaf", tint: [0.92, 1.0, 0.82], scan: "young" },    // young broadleaf
  // the big village shade trees: one scanned broadleaf kept leaf by leaf (tools/real/pack-scan-tree.mjs),
  // its crown pulled in to a rounder habit; each tree turned, sized and tinted its own way
  broad: { h: 19.3, use: "shade", tint: [0.86, 0.92, 0.7], scan: "shade", xz: 0.78 },
  broad2: { as: "broad" },
};
const kindOf = (k) => KINDS[k]?.as || k;

function loadTex(url, srgb = true) {
  return new Promise((ok, no) => new THREE.TextureLoader().load(url, (t) => {
    if (srgb) t.colorSpace = THREE.SRGBColorSpace;
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; ok(t);
  }, undefined, no));
}

export async function loadTrees(base, names = Object.keys(KINDS)) {
  const loader = new GLTFLoader(), out = {};
  names = [...new Set(names.map(kindOf))].filter((n) => KINDS[n]?.scan);
  await Promise.all(names.filter((n) => KINDS[n].scan).map(async (n) => {
    const f = KINDS[n].scan;
    const [gltf, crown, fr, leaf, leafN, bark, barkN] = await Promise.all([
      loader.loadAsync(`${base}${f}-wood.glb`), fetch(`${base}${f}-crown.json`).then((r) => r.json()), fetch(`${base}${f}-fronds.bin`).then((r) => r.arrayBuffer()),
      loadTex(`${base}${f}-leaf.webp`), loadTex(`${base}${f}-leaf-n.webp`, false),
      loadTex(`${base}shade-bark.webp`), loadTex(`${base}shade-bark-n.webp`, false),   // one bark for all kinds
    ]);
    const wood = [], wood1 = [];
    gltf.scene.updateMatrixWorld(true);
    gltf.scene.traverse((o) => { if (o.isMesh) { o.geometry = o.geometry.clone().applyMatrix4(o.matrixWorld); (/1$/.test(o.name) || /1$/.test(o.parent?.name || "") ? wood1 : wood).push(o); } });
    // near: every kept leaf; further on: a third of them, each larger (the crown keeps its cover)
    const all = fr.byteLength / 32, few = Math.round(all / 5);
    const leaves = new THREE.Mesh(frondGeometry(fr, 2.0), new THREE.MeshBasicMaterial()); leaves.material.name = "leaf";
    const leavesB = new THREE.Mesh(frondGeometry(fr, 2.0 * Math.sqrt(all / few) * 0.85, few), leaves.material);
    out[n] = { meshes: { wood0: wood, wood1: wood1.length ? wood1 : wood, leaves0: [leaves], leaves1: [leavesB] }, crown, scan: true, tex: { leaf, leafN, trunk: bark, trunkN: barkN, branch: bark, branchN: barkN } };
  }));
  for (const k of Object.keys(KINDS)) if (KINDS[k].as && out[KINDS[k].as]) out[k] = out[KINDS[k].as];
  return out;
}

/// The scanned tree's leaves as quads, each where its real leaf is (see pack-scan-tree.mjs),
/// enlarged a little so the kept quarter of the leaves still closes the crown.
function frondGeometry(buf, grow = 1.75, count = Infinity) {
  const dv = new DataView(buf), n = Math.min(count, buf.byteLength / 32);
  const P = new Float32Array(n * 12), N = new Float32Array(n * 12), T = new Float32Array(n * 16), UV = new Float32Array(n * 8), C = new Float32Array(n * 16), I = new Uint32Array(n * 6);
  for (let f = 0; f < n; f++) {
    const o = f * 32, g = (k) => dv.getInt16(o + k * 2, true);
    const c = [g(0) / 2048, g(1) / 2048, g(2) / 2048], u = [g(3) / 8192 * grow, g(4) / 8192 * grow, g(5) / 8192 * grow], v = [g(6) / 8192 * grow, g(7) / 8192 * grow, g(8) / 8192 * grow];
    const r = [dv.getUint16(o + 18, true), dv.getUint16(o + 20, true), dv.getUint16(o + 22, true), dv.getUint16(o + 24, true)].map((x) => x / 65535);
    const shade = dv.getUint8(o + 26) / 255, sway = dv.getUint8(o + 27) / 255, bn = [dv.getInt8(o + 28) / 127, dv.getInt8(o + 29) / 127, dv.getInt8(o + 30) / 127];
    const ul = Math.hypot(...u) || 1, ph = hash(f * 0.37);
    [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([i, j], q) => {
      const w = f * 4 + q;
      for (let k = 0; k < 3; k++) { P[w * 3 + k] = c[k] + u[k] * i + v[k] * j; N[w * 3 + k] = bn[k]; T[w * 4 + k] = u[k] / ul; }
      T[w * 4 + 3] = 1; UV[w * 2] = i < 0 ? r[0] : r[2]; UV[w * 2 + 1] = j < 0 ? r[1] : r[3];
      C[w * 4] = shade; C[w * 4 + 1] = sway; C[w * 4 + 2] = ph; C[w * 4 + 3] = 1;
    });
    I.set([f * 4, f * 4 + 1, f * 4 + 2, f * 4, f * 4 + 2, f * 4 + 3], f * 6);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(P, 3)); geo.setAttribute("normal", new THREE.BufferAttribute(N, 3));
  geo.setAttribute("tangent", new THREE.BufferAttribute(T, 4)); geo.setAttribute("uv", new THREE.BufferAttribute(UV, 2));
  geo.setAttribute("color", new THREE.BufferAttribute(C, 4)); geo.setIndex(new THREE.BufferAttribute(I, 1)); geo.computeBoundingSphere();
  return geo;
}

// The hand-over between a near tree and its impostor: a dither that grows across a distance band
// (scaled to the tree's size), the near tree losing exactly the pixels the impostor gains, so the
// two never pop. Worked out from the eye (uEye), also in the shadow pass, so near and far shadows
// hand over the same way.
// Each level has a band it fades in over (uIn) and one it fades out over (uOut), in units of the
// size factor k = h / 8 + 0.3; a pixel is kept while dz < tIn and dz >= tOut, so neighbouring
// levels share out exactly the same pixels.
const FADE_GLSL = `uniform vec3 uEye; uniform vec4 uFade; uniform float uKindH; varying vec2 vFadeT;`;
const fadeVertex = (im) => `{ mat4 FM = modelMatrix * ${im}; vec3 fc = (FM * vec4(0.0, uKindH * 0.5, 0.0, 1.0)).xyz;
    float fk = length(FM[1].xyz) * uKindH / 8.0 + 0.3, fd = distance(fc, uEye);
    vFadeT = vec2(uFade.y > 0.0 ? smoothstep(uFade.x * fk, uFade.y * fk, fd) : 1.0, uFade.w > 0.0 ? smoothstep(uFade.z * fk, uFade.w * fk, fd) : 0.0); }`;
// (a dither, not alpha: the light and haze passes read the depth, which partial coverage would leave out)
// Leaves hand over whole leaf by whole leaf (each leaf its own random threshold), which reads as
// the crown quietly changing, not as a screen pattern; wood and impostors by a pixel dither.
const fadeFrag = (leaf = false) => `{ float dz = ${leaf ? "vLeafH" : "fract(52.9829189 * fract(dot(floor(gl_FragCoord.xy), vec2(0.06711056, 0.00583715))))"};
    if (dz >= vFadeT.x || dz < vFadeT.y) discard; }`;

/// Leaf material for the scanned leaves: real leaf pictures cut by their coverage (alpha to
/// coverage, and coverage held up in the small mip levels so the crown does not thin out with
/// distance), lit with the baked bent normal (the crown shades as one lumpy volume, its leaves'
/// own surface on top), the baked light-reaching-in (dark deep inside), and light through the
/// leaves toward the sun with a warm rim.
function frondMaterial(t, U, F, tint = [1, 1, 1], depth = false) {
  const m = depth ? new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: t.leaf, alphaTest: 0.5, side: THREE.DoubleSide })
    : new THREE.MeshStandardMaterial({ map: t.leaf, alphaTest: 0.5, side: THREE.DoubleSide, roughness: 0.68, metalness: 0 });
  if (!depth) m.alphaToCoverage = true;
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, U, F, { tLeafN: { value: t.leafN }, uTint: { value: new THREE.Vector3(...tint) } });
    s.vertexShader = s.vertexShader
      .replace("#include <common>", `#include <common>
        attribute vec4 color; attribute vec4 tangent; uniform float uTime, uWind; ${FADE_GLSL}
        varying float vShade; varying vec3 vT; varying vec3 vB; varying float vHue; varying float vLeafH;`)
      .replace("#include <begin_vertex>", `vec3 transformed = position;
        float ph = color.b * 6.2832 + instanceMatrix[3].x * 0.37 + instanceMatrix[3].z * 0.23;
        transformed += vec3(sin(uTime * 0.9 + ph), 0.3 * sin(uTime * 1.7 + ph), cos(uTime * 0.8 + ph)) * (0.035 * color.g * uWind);
        vShade = color.r; vLeafH = color.b; vHue = fract(sin(dot(instanceMatrix[3].xz, vec2(12.9898, 78.233))) * 43758.5453);
        vT = normalize(normalMatrix * mat3(instanceMatrix) * tangent.xyz); vB = normalize(normalMatrix * mat3(instanceMatrix) * cross(normal, tangent.xyz));
        ${fadeVertex("instanceMatrix")}`);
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
        { float lum = dot(diffuseColor.rgb, vec3(0.3, 0.59, 0.11)); diffuseColor.rgb = mix(vec3(lum), diffuseColor.rgb, 0.85);
          diffuseColor.rgb *= mix(vec3(0.78, 0.9, 0.66), vec3(0.98, 0.96, 0.7), vHue); }`)
      .replace("#include <aomap_fragment>", `
        float sh = vShade;
        // the light reaching in: dark and a little blue-green deep in the crown and under it
        reflectedLight.indirectDiffuse *= mix(0.1, 1.15, sh) * mix(vec3(0.78, 0.92, 0.88), vec3(1.0), sh);
        reflectedLight.directDiffuse *= mix(0.35, 1.0, smoothstep(0.0, 0.6, sh));
        reflectedLight.indirectSpecular *= sh * 0.4;
        // light through the leaves when looking toward the sun, and a warm rim where it grazes
        vec3 V = normalize(vViewPosition);
        float through = pow(clamp(dot(V, uSunV) * 0.5 + 0.5, 0.0, 1.0), 5.0);
        reflectedLight.directDiffuse += diffuseColor.rgb * vec3(1.0, 0.86, 0.45) * uSunCol * through * (0.15 + 0.5 * sh) * 0.35;
        { float rim = pow(1.0 - abs(dot(normal, V)), 2.0) * max(dot(normal, uSunV), 0.0);
          reflectedLight.directDiffuse += diffuseColor.rgb * vec3(1.0, 0.78, 0.42) * uSunCol * rim * sh * 0.35; }`);
  };
  m.customProgramCacheKey = () => (depth ? "frond-d" : "frond") + tint.join(",");
  return m;
}

/// Bark of the scanned near tree: a tiling bark photograph wrapped on by projection from three
/// sides (blended by the surface's direction, so there is no seam anywhere), its furrows in the
/// surface directions, darker and damper toward the foot; the same hand-over dither.
function scanBark(map, nmap, F, depth = false) {
  const m = depth ? new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking })
    : new THREE.MeshStandardMaterial({ roughness: 0.95, metalness: 0, color: new THREE.Color(0.74, 0.68, 0.62) });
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
      .replace("#include <map_fragment>", `
        vec3 bw = pow(abs(normalize(vON)), vec3(4.0)); bw /= bw.x + bw.y + bw.z;
        vec3 bp = vOP * vec3(0.8, 0.45, 0.8);   // furrows run up the stem: stretched along the height
        vec3 bc = texture2D(tBark, bp.zy).rgb * bw.x + texture2D(tBark, bp.xz).rgb * bw.y + texture2D(tBark, bp.xy).rgb * bw.z;
        // damp, darker, a little greener at the foot; the bark a touch warmer up in the light
        float foot = smoothstep(0.0, 2.2, vOP.y);
        bc *= mix(vec3(0.5, 0.52, 0.42), vec3(1.0), foot);
        diffuseColor.rgb *= bc;`)
      .replace("#include <normal_fragment_maps>", `
        { vec3 tx = texture2D(tBarkN, bp.zy).xyz * 2.0 - 1.0, ty = texture2D(tBarkN, bp.xz).xyz * 2.0 - 1.0, tz = texture2D(tBarkN, bp.xy).xyz * 2.0 - 1.0;
          vec3 sn = sign(vON);
          vec3 pert = (vAz * tx.x * sn.x + vAy * tx.y) * bw.x + (vAx * ty.x + vAz * ty.y * sn.y) * bw.y + (vAx * tz.x * sn.z + vAy * tz.y) * bw.z;
          normal = normalize(normal + pert * 1.3); }`);
  };
  m.customProgramCacheKey = () => (depth ? "sbark-d" : "sbark");
  return m;
}

// ---- far trees: hemi-octahedral impostors baked from the near model at load ----
// Each kind is photographed from N x N directions over the upper half sphere into an atlas
// (colour with the inner shade baked in, and the lit direction of each pixel). A far tree is one
// camera-facing quad that blends the three nearest frames.
const IMP_N = 7; let IMP_F = 192;
const hemiDecode = (u, v) => { const ex = u * 2 - 1, ey = v * 2 - 1, px = (ex + ey) / 2, pz = (ex - ey) / 2; return new THREE.Vector3(px, Math.max(0, 1 - Math.abs(px) - Math.abs(pz)), pz).normalize(); };
function bakeImpostors(renderer, assets, kinds, phone) {
  IMP_F = phone ? 128 : 192;
  const S = IMP_N * IMP_F, W = S * kinds.length;
  const opt = { generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, depthBuffer: true };
  const rtA = new THREE.WebGLRenderTarget(W, S, { ...opt, colorSpace: THREE.SRGBColorSpace }), rtN = new THREE.WebGLRenderTarget(W, S, opt);
  const scene = new THREE.Scene(), cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.01, 10), boxes = [];
  const prev = { rt: renderer.getRenderTarget(), auto: renderer.autoClear, cc: renderer.getClearColor(new THREE.Color()), ca: renderer.getClearAlpha() };
  renderer.autoClear = false;
  const vs = `attribute vec4 color; varying vec2 vUv; varying vec3 vN; varying float vShade; uniform vec3 uC, uR; uniform float uLeaf, uScan;
    float lobeN(vec3 p){ return sin(p.x * 1.3 + sin(p.y * 1.7)) * sin(p.y * 1.1 + sin(p.z * 1.5)) * sin(p.z * 1.2 + sin(p.x * 1.9)); }
    void main(){ vUv = uv; vec3 lp = position * 0.62 + vec3(1.7, 0.3, 2.9); float lobe = lobeN(lp);
      vec3 lg = vec3(lobeN(lp + vec3(0.9, 0.0, 0.0)), lobeN(lp + vec3(0.0, 0.9, 0.0)), lobeN(lp + vec3(0.0, 0.0, 0.9))) - lobe;
      vShade = uLeaf > 0.5 ? color.r * mix(0.3, 1.1, smoothstep(-0.55, 0.45, lobe)) : 1.0; vec3 cn = normalize((position - uC) / uR - lg * 1.6); vN = uLeaf > 0.5 ? normalize(cn * 0.85 + normal * 0.15) : normal;
      if (uScan > 0.5) { vShade = uLeaf > 0.5 ? color.r : 0.55; vN = normal; }
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
  const mk = (mode, map, leaf, c, tint = [1, 1, 1], scan = false) => new THREE.ShaderMaterial({
    uniforms: { map: { value: map }, uC: { value: new THREE.Vector3(...c.c) }, uR: { value: new THREE.Vector3(...c.r) }, uLeaf: { value: leaf ? 1 : 0 }, uScan: { value: scan ? 1 : 0 }, uTint: { value: new THREE.Vector3(...tint) } },
    side: THREE.DoubleSide, vertexShader: vs,
    fragmentShader: `uniform sampler2D map; uniform float uLeaf, uScan; uniform vec3 uTint; varying vec2 vUv; varying vec3 vN; varying float vShade;
      void main(){ vec4 t = texture2D(map, vUv);
        if (uScan > 0.5) { vec2 ts = vUv * 1024.0; float lod = 0.5 * log2(max(dot(dFdx(ts), dFdx(ts)), dot(dFdy(ts), dFdy(ts)))); t.a *= 1.0 + max(lod, 0.0) * 0.55; }
        if (uLeaf > 0.5 && t.a < 0.5) discard;
        if (uLeaf > 0.5) { vec3 c = t.rgb * uTint; float l = dot(c, vec3(0.3, 0.59, 0.11)); t.rgb = uScan > 0.5 ? mix(vec3(l), c, 0.85) : mix(vec3(l), c, 0.7) * vec3(0.8, 0.86, 0.59); }
        ${mode === 0 ? "gl_FragColor = vec4(t.rgb * (uScan > 0.5 ? mix(0.32, 1.05, vShade) : mix(0.2, 1.0, vShade)), 1.0);" : "vec3 n = normalize(vN); gl_FragColor = vec4(n * 0.5 + 0.5, uLeaf);"} }`,
  });
  kinds.forEach((kind, ki) => {
    const a = assets[kind], parts = [];
    for (const key of a.scan ? ["wood0", "leaves0", "leaves1"] : ["wood1", "leaves1"]) for (const m of a.meshes[key] || []) parts.push({ geo: m.geometry, leaf: key.startsWith("leaves"), branch: /branch/.test(m.material.name) });
    const bb = new THREE.Box3(); for (const p of parts) { p.geo.computeBoundingBox(); bb.union(p.geo.boundingBox); }
    const c = bb.getCenter(new THREE.Vector3()), R = bb.getSize(new THREE.Vector3()).length() / 2 * 0.92;
    boxes[ki] = new THREE.Vector4(c.x, c.y, c.z, R);
    for (const [rt, mode] of [[rtA, 0], [rtN, 1]]) {
      renderer.setRenderTarget(rt);
      if (ki === 0) { renderer.setClearColor(mode ? 0x7f7f7f : 0x203018, 0); renderer.clear(); }
      const meshes = parts.map((p) => new THREE.Mesh(p.geo, mk(mode, p.leaf ? a.tex.leaf : p.branch ? a.tex.branch : a.tex.trunk, p.leaf, a.crown, KINDS[kind].tint, !!a.scan)));
      for (const m of meshes) scene.add(m);
      cam.left = -R; cam.right = R; cam.top = R; cam.bottom = -R; cam.near = 0.01; cam.far = R * 6; cam.updateProjectionMatrix();
      for (let j = 0; j < IMP_N; j++) for (let i = 0; i < IMP_N; i++) {
        const d = hemiDecode(i / (IMP_N - 1), j / (IMP_N - 1));
        const right = new THREE.Vector3(d.z, 0, -d.x); if (right.length() < 1e-4) right.set(1, 0, 0); right.normalize();
        cam.up.copy(new THREE.Vector3().crossVectors(d, right)); cam.position.copy(c).addScaledVector(d, R * 3); cam.lookAt(c);
        rt.viewport.set(ki * S + i * IMP_F, j * IMP_F, IMP_F, IMP_F); rt.scissor.copy(rt.viewport); rt.scissorTest = true;
        renderer.setRenderTarget(rt); renderer.render(scene, cam);
      }
      for (const m of meshes) { scene.remove(m); m.material.dispose(); }
      rt.scissorTest = false; rt.viewport.set(0, 0, W, S); rt.scissor.set(0, 0, W, S);
    }
  });
  renderer.setRenderTarget(prev.rt); renderer.autoClear = prev.auto; renderer.setClearColor(prev.cc, prev.ca);
  return { A: rtA.texture, N: rtN.texture, boxes, count: kinds.length, bytes: W * S * 4 * 2 * 4 / 3 };
}
const IMP_GLSL = `vec2 hemiEnc(vec3 d){ d.y = max(d.y, 0.0); d /= abs(d.x) + abs(d.y) + abs(d.z); return vec2(d.x + d.z, d.x - d.z) * 0.5 + 0.5; }
  vec3 impRight(vec3 v){ vec3 r = vec3(v.z, 0.0, -v.x); float l = length(r); return l < 1e-4 ? vec3(1.0, 0.0, 0.0) : r / l; }`;
function impostorMaterial(imp, ki, U, depth, F = null) {
  const uni = { tImpA: { value: imp.A }, tImpN: { value: imp.N }, uBox: { value: imp.boxes[ki] }, uKi: { value: ki }, uKn: { value: imp.count }, ...(F || {}) };
  const mat = depth ? new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking }) : new THREE.MeshStandardMaterial({ roughness: 0.75, alphaTest: 0.5, side: THREE.DoubleSide });
  if (!depth) mat.alphaToCoverage = true;
  mat.customProgramCacheKey = () => (depth ? "cimp-d" : "cimp") + (F ? "f" : "");
  mat.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, uni, { uTime: U.uTime, uSunV: U.uSunV, uSunCol: U.uSunCol });
    s.vertexShader = s.vertexShader.replace("#include <common>", `#include <common>
      uniform vec4 uBox; varying vec2 vQ; varying vec4 vF01; varying vec2 vF2; varying vec3 vWt; varying mat3 vBasis; varying float vHue; ${F ? FADE_GLSL : ""} ${IMP_GLSL}`)
      .replace("#include <begin_vertex>", `
      mat4 IM = modelMatrix * instanceMatrix;
      vec3 camL = (inverse(IM) * vec4(cameraPosition, 1.0)).xyz;
      vec3 v = normalize(camL - uBox.xyz); v.y = max(v.y, 0.0); v = normalize(v + vec3(0.0, 1e-4, 0.0));
      vec3 right = impRight(v), up = cross(v, right);
      vec3 transformed = uBox.xyz + (right * position.x + up * position.y) * 2.0 * uBox.w${depth ? " - v * uBox.w" : ""};
      vQ = position.xy + 0.5;
      vec2 g = hemiEnc(v) * ${IMP_N - 1}.0, f0 = floor(g), fr = g - f0; vec2 A, B, C;
      if (fr.x + fr.y < 1.0) { A = f0; B = f0 + vec2(1.0, 0.0); C = f0 + vec2(0.0, 1.0); vWt = vec3(1.0 - fr.x - fr.y, fr.x, fr.y); }
      else { A = f0 + 1.0; B = f0 + vec2(0.0, 1.0); C = f0 + vec2(1.0, 0.0); vWt = vec3(fr.x + fr.y - 1.0, 1.0 - fr.x, 1.0 - fr.y); }
      vF01 = vec4(clamp(A, 0.0, ${IMP_N - 1}.0), clamp(B, 0.0, ${IMP_N - 1}.0)); vF2 = clamp(C, 0.0, ${IMP_N - 1}.0);
      vBasis = mat3(normalize(IM[0].xyz), normalize(IM[1].xyz), normalize(IM[2].xyz));
      vHue = fract(sin(dot(instanceMatrix[3].xz, vec2(12.9898, 78.233))) * 43758.5453);
      ${F ? fadeVertex("instanceMatrix") : ""}`)
      .replace("#include <beginnormal_vertex>", "vec3 objectNormal = vec3(0.0, 1.0, 0.0);");
    s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>
      uniform sampler2D tImpA, tImpN; uniform float uKi, uKn; uniform vec3 uSunV, uSunCol;
      varying vec2 vQ; varying vec4 vF01; varying vec2 vF2; varying vec3 vWt; varying mat3 vBasis; varying float vHue; ${F ? FADE_GLSL : ""}
      vec2 impUV(vec2 f){ return vec2((uKi * ${IMP_N}.0 + f.x + clamp(vQ.x, 0.01, 0.99)) / (uKn * ${IMP_N}.0), (f.y + clamp(vQ.y, 0.01, 0.99)) / ${IMP_N}.0); }
      vec4 impA, impN;`);
    const sample = `impA = texture2D(tImpA, impUV(vF01.xy)) * vWt.x + texture2D(tImpA, impUV(vF01.zw)) * vWt.y + texture2D(tImpA, impUV(vF2)) * vWt.z;`;
    if (depth) s.fragmentShader = s.fragmentShader.replace("#include <alphatest_fragment>", `${F ? fadeFrag() : ""} ${sample} if (impA.a < 0.3) discard;`);
    else s.fragmentShader = s.fragmentShader
      .replace("#include <alphatest_fragment>", `#include <alphatest_fragment>
        ${F ? fadeFrag() : ""}`)
      .replace("#include <map_fragment>", `${sample}
        impN = texture2D(tImpN, impUV(vF01.xy)) * vWt.x + texture2D(tImpN, impUV(vF01.zw)) * vWt.y + texture2D(tImpN, impUV(vF2)) * vWt.z;
        diffuseColor.rgb = impA.rgb / max(impA.a, 1e-3); diffuseColor.a = smoothstep(0.12, 0.5, impA.a);
        ${F ? "diffuseColor.rgb *= mix(vec3(0.78, 0.9, 0.66), vec3(0.98, 0.96, 0.7), vHue);" : ""}`)
      .replace("#include <normal_fragment_begin>", `#include <normal_fragment_begin>
        { vec3 nl = normalize(impN.xyz * 2.0 - 1.0); normal = normalize((viewMatrix * vec4(vBasis * nl, 0.0)).xyz); nonPerturbedNormal = normal; }`)
      .replace("#include <aomap_fragment>", `#include <aomap_fragment>
        // the same modelling as the near crowns: shade side deeper, a warm rim where the sun grazes
        { float ndl = dot(normal, uSunV), nv = abs(dot(normal, normalize(vViewPosition)));
          reflectedLight.indirectDiffuse *= mix(0.5, 1.0, smoothstep(-0.3, 0.6, ndl));
          reflectedLight.directDiffuse += diffuseColor.rgb * vec3(1.0, 0.78, 0.42) * uSunCol * pow(1.0 - nv, 2.0) * max(ndl, 0.0) * 0.5; }`);
  };
  return mat;
}

/// Trees at the given spots: [{ x, y, z, h, kind, rot }] in the corner's frame (x east, y north,
/// z up). Returns { group, update(camera) } — update moves each tree to the right detail level
/// and leaves out the ones outside the view.
export function buildTrees(assets, list, U, { phone = false, renderer } = {}) {
  // distance bands (in units of k = h / 8 + 0.3): all leaves -> a third of them -> the impostor
  const fade = phone ? [5, 6.5, 14.5, 15.2] : [6.5, 8, 19, 19.8];
  const eye = { value: new THREE.Vector3() };
  const group = new THREE.Group(); group.name = "trees";
  const byKind = {};
  for (const t of list) (byKind[kindOf(t.kind)] ||= []).push(t);
  const kinds = Object.keys(byKind).filter((k) => assets[k]);
  const imp = renderer ? bakeImpostors(renderer, assets, kinds, phone) : null;
  const quad = new THREE.PlaneGeometry(1, 1);
  const sets = [];
  for (const [ki, kind] of kinds.entries()) {
    const items = byKind[kind], a = assets[kind], K = KINDS[kind];
    const FF = (i0, i1, o0, o1) => ({ uEye: eye, uFade: { value: new THREE.Vector4(i0, i1, o0, o1) }, uKindH: { value: K.h } });
    const F = a.scan ? FF(fade[2], fade[3], 0, 0) : null;   // the impostor: in across the far band
    let lod;
    const inst = (geo, mat, depthMat) => {
      const im = new THREE.InstancedMesh(geo, mat, items.length);
      im.castShadow = true; im.receiveShadow = true; im.count = 0; im.frustumCulled = false;
      if (depthMat) im.customDepthMaterial = depthMat;
      group.add(im); return im;
    };
    {
      // levels: near wood and all leaves (out across the near band); a fifth of the leaves, larger,
      // on lighter wood (in across the near band, out across the far one)
      // (leaves hand over leaf by leaf across the near band; wood switches in its middle, the
      // impostor over a short band, where a dither would otherwise show as a screen pattern)
      const Fa = FF(0, 0, fade[0], fade[1]), Fb = FF(fade[0], fade[1], fade[2], fade[3]), wm = (fade[0] + fade[1]) / 2;
      const FwA = FF(0, 0, wm, wm + 0.1), FwB = FF(wm, wm + 0.1, fade[2], fade[3]);
      const bark = (F) => [scanBark(a.tex.trunk, a.tex.trunkN, F), scanBark(null, null, F, true)];
      const near = [...a.meshes.wood0.map((m) => inst(m.geometry, ...bark(FwA))), ...a.meshes.leaves0.map((m) => inst(m.geometry, frondMaterial(a.tex, U, Fa, K.tint), frondMaterial(a.tex, U, Fa, K.tint, true)))];
      const mid = [...a.meshes.wood1.map((m) => inst(m.geometry, ...bark(FwB))), ...a.meshes.leaves1.map((m) => inst(m.geometry, frondMaterial(a.tex, U, Fb, K.tint), frondMaterial(a.tex, U, Fb, K.tint, true)))];
      lod = [near, mid];
    }
    if (imp) lod.push([inst(quad, impostorMaterial(imp, ki, U, false, F), impostorMaterial(imp, ki, U, true, F))]);
    const mats4 = items.map((t, i) => {
      const s = t.h / K.h, sx = s * (t.wide || 1) * (K.xz || 1) * (0.92 + 0.16 * hash(i * 1.7 + t.x)), sy = s * (a.scan ? 0.94 + 0.12 * hash(i * 2.9 + t.y) : 1);
      return new THREE.Matrix4().compose(new THREE.Vector3(t.x, t.z - 0.15 * s, -t.y), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), t.rot ?? hash(t.x * 3.1 + t.y) * 6.283), new THREE.Vector3(sx, sy, sx * (a.scan ? 0.9 + 0.2 * hash(i * 4.3) : 1)));
    });
    sets.push({ kind, items, lod, mats4, scan: !!a.scan, last: new Int8Array(items.length).fill(-1) });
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
  let triangles = 0; const tally = { drawn: 0, inView: 0, missing: 0, switches: 0 }; const tight = new THREE.Sphere();
  function update(camera, force) {
    camera.updateMatrixWorld();
    pm.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
    if (!force && pm.equals(lastM)) return false;
    lastM.copy(pm); fr.setFromProjectionMatrix(pm);
    camera.getWorldPosition(cam); eye.value.copy(cam); triangles = 0; tally.drawn = tally.inView = tally.missing = tally.switches = 0;
    for (const s of sets) {
      const n = s.lod.map(() => 0);
      const put = (l, i) => { for (const im of s.lod[l]) im.setMatrixAt(n[l], s.mats4[i]); n[l]++; };
      s.items.forEach((t, i) => {
        // the sphere takes in the tree's shadow too, so a tree just out of the picture still casts
        // its shadow into it (the shadow pass draws the same instances)
        sph.center.set(t.x, t.z + t.h * 0.5, -t.y); sph.radius = t.h * (0.9 * (t.wide || 1) + 1.6);
        tight.center.copy(sph.center); tight.radius = t.h * 0.75 * (t.wide || 1); const vis = fr.intersectsSphere(tight); if (vis) tally.inView++;
        if (!fr.intersectsSphere(sph)) { if (vis) tally.missing++; s.last[i] = -1; return; }
        const d = cam.distanceTo(sph.center), k = t.h / 8 + 0.3, was = s.last[i];
        // the shaders fade across the bands; here each level is drawn wherever it may show (a little margin)
        const a0 = fade[0] * k * 0.97, b0 = fade[1] * k * 1.03, a1 = fade[2] * k * 0.97, b1 = fade[3] * k * 1.03;
        if (d < b0) put(0, i);
        if (d > a0 && d < b1) put(1, i);
        if (d > a1 && s.lod.length > 2) put(2, i);
        const l = d < (a0 + b0) / 2 ? 0 : d < (a1 + b1) / 2 ? 1 : 2;
        if (was >= 0 && was !== l && vis) tally.switches++;
        s.last[i] = l; tally.drawn++;
      });
      s.lod.forEach((parts, l) => { for (const im of parts) { im.count = n[l]; im.instanceMatrix.needsUpdate = true; triangles += (im.geometry.index ? im.geometry.index.count : im.geometry.attributes.position.count) / 3 * n[l]; } });
    }
    return true;
  }
  return { group, update, sets, triangles: () => triangles, tally: () => ({ ...tally }), impBytes: imp ? imp.bytes : 0 };
}
