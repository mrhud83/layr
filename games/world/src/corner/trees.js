// Scanned trees for the street corner. Each kind is a real tree (Poly Haven, CC0): its trunk and
// limbs cut down to a few thousand triangles, its leaves turned into cards that stand where the
// real leaf groups stand and show photographs of real leaf groups (tools/real/bake-tree.mjs).
// Every tree of a kind is one instance: two detail levels, each two or three draw calls for all
// the trees of that kind. Leaves sway in the wind, let low sun through, and are darker deep in
// the crown, where little sky reaches.
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { growBroadleaf } from "./grow.js";

const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };

/// The kinds, their real heights (metres, as baked) and what they are used for.
export const KINDS = {
  olive: { h: 5, use: "garden", tint: [0.78, 0.98, 0.62] },   // gnarled old orchard tree, leaves pushed from grey-green to an apple's green
  birch: { h: 4.6, use: "broadleaf", tint: [0.92, 1.0, 0.8] }, // young broadleaf (lime/maple habit), as scanned
  broad: { h: 10, use: "shade", tint: [0.8, 0.86, 0.66], grown: 11 },   // grown shade trees on a limb skeleton, dressed in the scanned broadleaf's leaf clusters
  broad2: { h: 10, use: "shade", tint: [0.74, 0.84, 0.6], grown: 23 },
};

function loadTex(url, srgb = true) {
  return new Promise((ok, no) => new THREE.TextureLoader().load(url, (t) => {
    if (srgb) t.colorSpace = THREE.SRGBColorSpace;
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; ok(t);
  }, undefined, no));
}

export async function loadTrees(base, names = Object.keys(KINDS)) {
  const loader = new GLTFLoader(), out = {};
  await Promise.all(names.filter((n) => !KINDS[n].grown).map(async (n) => {
    const [gltf, crown, leaf, leafN, trunk, trunkN, branch, branchN] = await Promise.all([
      loader.loadAsync(`${base}${n}.glb`), fetch(`${base}${n}-crown.json`).then((r) => r.json()),
      loadTex(`${base}${n}-leaf.webp`), loadTex(`${base}${n}-leaf-n.webp`, false),
      loadTex(`${base}${n}-trunk.webp`), loadTex(`${base}${n}-trunk-n.webp`, false),
      loadTex(`${base}${n}-branch.webp`), loadTex(`${base}${n}-branch-n.webp`, false),
    ]);
    const meshes = {};
    gltf.scene.updateMatrixWorld(true);
    gltf.scene.traverse((o) => { if (o.isMesh) { o.geometry.applyMatrix4(o.matrixWorld); (meshes[o.parent === gltf.scene ? o.name : o.parent.name] ||= []).push(o); } });
    out[n] = { meshes, crown, tex: { leaf, leafN, trunk, trunkN, branch, branchN } };
  }));
  for (const n of names) if (KINDS[n].grown && out.birch) out[n] = { ...growBroadleaf(KINDS[n].grown), tex: out.birch.tex };
  return out;
}

/// Leaf card material: cut out by the photo's coverage, lit with a normal bent toward the
/// crown's outside (so a crown reads as one soft mass, as real crowns do), the leaves' own
/// directions on top, inner shade from the bake, light through the leaves when the sun is
/// behind them, and wind.
function leafMaterial(t, crown, U, tint = [1, 1, 1]) {
  const m = new THREE.MeshStandardMaterial({ map: t.leaf, alphaTest: 0.42, side: THREE.DoubleSide, roughness: 0.62, metalness: 0, vertexColors: false });
  m.alphaToCoverage = true;
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, U, { uCrownC: { value: new THREE.Vector3(...crown.c) }, uCrownR: { value: new THREE.Vector3(...crown.r) }, tLeafN: { value: t.leafN }, uTint: { value: new THREE.Vector3(...tint) } });
    s.vertexShader = s.vertexShader
      .replace("#include <common>", `#include <common>
        attribute vec4 color; attribute vec4 tangent; attribute vec3 aCorner;
        uniform float uTime, uWind; uniform vec3 uCrownC, uCrownR;
        varying float vShade; varying vec3 vT; varying vec3 vB; varying vec3 vCrownN; varying float vHue; varying vec3 vLobeW;
        float lobeN(vec3 p){ return sin(p.x * 1.3 + sin(p.y * 1.7)) * sin(p.y * 1.1 + sin(p.z * 1.5)) * sin(p.z * 1.2 + sin(p.x * 1.9)); }`)
      .replace("#include <beginnormal_vertex>", `
        // the crown as big lumpy lobes: normals bent out of each lobe, the gaps between them in shade
        // (worked out per pixel in the fragment shader, in world metres, so big cards get them too)
        #ifdef USE_INSTANCING
        vLobeW = (modelMatrix * instanceMatrix * vec4(position, 1.0)).xyz * 0.38 + vec3(1.7, 0.3, 2.9);
        #else
        vLobeW = (modelMatrix * vec4(position, 1.0)).xyz * 0.38 + vec3(1.7, 0.3, 2.9);
        #endif
        vec3 crownN = normalize((position - uCrownC) / uCrownR);
        vec3 objectNormal = normalize(crownN * 0.85 + normal * 0.15);
        #ifdef USE_TANGENT
        vec3 objectTangent = tangent.xyz;
        #endif`)
      .replace("#include <begin_vertex>", `
        vec3 transformed = position;
        // each spray turned most of the way toward the eye about its own centre (keeping its own
        // spin), so a card is never seen edge-on as a flat sheet; lit by the crown normal anyway
        { mat3 MV = mat3(modelViewMatrix);
          #ifdef USE_INSTANCING
          MV = MV * mat3(instanceMatrix);
          #endif
          vec3 bR = normalize(vec3(MV[0][0], MV[1][0], MV[2][0])), bU = normalize(vec3(MV[0][1], MV[1][1], MV[2][1]));
          float bw = step(1e-4, abs(aCorner.x) + abs(aCorner.y)) * 0.62;
          vec2 cs = vec2(cos(aCorner.z), sin(aCorner.z));
          vec3 offO = tangent.xyz * aCorner.x + cross(normal, tangent.xyz) * aCorner.y;
          vec3 offB = bR * (aCorner.x * cs.x - aCorner.y * cs.y) + bU * (aCorner.x * cs.y + aCorner.y * cs.x);
          transformed = position - offO + mix(offO, offB, bw); }
        // wind: whole sprays sway on their limbs, faster flutter on top
        float ph = color.b * 6.2832;
        #ifdef USE_INSTANCING
        ph += instanceMatrix[3].x * 0.37 + instanceMatrix[3].z * 0.23;
        #endif
        float sw = color.g * uWind;
        transformed += vec3(sin(uTime * 1.1 + ph), 0.35 * sin(uTime * 2.3 + ph * 1.7), cos(uTime * 0.9 + ph * 1.3)) * (0.06 * sw);
        transformed += normal * sin(uTime * 4.1 + ph * 3.0) * 0.025 * sw;
        vShade = color.r; vHue = 0.5;
        #ifdef USE_INSTANCING
        vHue = fract(sin(dot(instanceMatrix[3].xz, vec2(12.9898, 78.233))) * 43758.5453);
        #endif
        vT = normalize(normalMatrix * tangent.xyz); vB = normalize(normalMatrix * cross(normal, tangent.xyz));`)
      .replace("#include <defaultnormal_vertex>", `#include <defaultnormal_vertex>
        vCrownN = transformedNormal;`);
    s.fragmentShader = s.fragmentShader.replace("#include <alphatest_fragment>", `
        // near the eye, cards seen edge-on fade out so a crown never shows as flat sprays
        { vec3 fn = normalize(cross(dFdx(vViewPosition), dFdy(vViewPosition)));
          float facing = abs(dot(fn, normalize(vViewPosition))), nearK = 1.0 - smoothstep(2.5, 6.0, length(vViewPosition));
          diffuseColor.a *= mix(1.0, mix(0.55, 1.0, smoothstep(0.1, 0.4, facing)), nearK); }
        // a dithered cut at the leaf edges instead of one hard threshold: the fringe of each spray
        // breaks up into single leaves and pixels, as a real crown's outline does
        diffuseColor.a += (fract(sin(dot(floor(gl_FragCoord.xy), vec2(12.9898, 78.233))) * 43758.5453) - 0.5) * 0.34;
        #include <alphatest_fragment>`);
    s.fragmentShader = s.fragmentShader
      .replace("#include <common>", `#include <common>
        uniform sampler2D tLeafN; uniform vec3 uSunV, uSunCol, uTint;
        varying float vShade; varying vec3 vT; varying vec3 vB; varying vec3 vCrownN; varying float vHue; varying vec3 vLobeW;
        float lobeN(vec3 p){ return sin(p.x * 1.3 + sin(p.y * 1.7)) * sin(p.y * 1.1 + sin(p.z * 1.5)) * sin(p.z * 1.2 + sin(p.x * 1.9)); }`)
      .replace("#include <normal_fragment_begin>", `
        float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
        vec3 ln = texture2D(tLeafN, vMapUv).xyz * 2.0 - 1.0;
        // big lumpy lobes: the normal bent out of each lobe, the gaps between them in shade
        float lobe = lobeN(vLobeW);
        vec3 lobeG = vec3(lobeN(vLobeW + vec3(0.6, 0.0, 0.0)), lobeN(vLobeW + vec3(0.0, 0.6, 0.0)), lobeN(vLobeW + vec3(0.0, 0.0, 0.6))) - lobe;
        vec3 crownV = normalize(normalize(vCrownN) - mat3(viewMatrix) * lobeG * 1.3);
        float lobeK = mix(0.4, 1.1, smoothstep(-0.5, 0.45, lobe));
        vec3 normal = normalize(crownV + (vT * ln.x + vB * ln.y) * faceDirection * 0.55);
        vec3 nonPerturbedNormal = normal;`)
      .replace("#include <normal_fragment_maps>", "")
      .replace("#include <map_fragment>", `vec4 sampledDiffuseColor = texture(map, vMapUv, -0.7); diffuseColor *= sampledDiffuseColor; diffuseColor.rgb *= uTint;
        // natural greens: a little grey in them, each tree its own shade of olive
        { float lum = dot(diffuseColor.rgb, vec3(0.3, 0.59, 0.11)); diffuseColor.rgb = mix(vec3(lum), diffuseColor.rgb, 0.7);
          diffuseColor.rgb *= mix(vec3(0.7, 0.82, 0.58), vec3(0.9, 0.9, 0.6), vHue); }`)
      .replace("#include <aomap_fragment>", `
        float sh = clamp(vShade * lobeK, 0.0, 1.0);
        // deep in the crown and under it the leaves are in their own shade: dark, a little blue-green
        reflectedLight.indirectDiffuse *= mix(0.08, 1.0, sh * sh) * mix(vec3(0.8, 0.95, 0.9), vec3(1.0), sh);
        reflectedLight.directDiffuse *= mix(0.12, 1.0, sh * sh);
        reflectedLight.indirectSpecular *= sh * 0.5;
        // light through the leaves: strongest looking toward the sun
        vec3 V = normalize(vViewPosition);
        float back = pow(max(dot(V, -uSunV) * -1.0 + 0.0, 0.0), 1.0);
        float through = pow(clamp(dot(-V, -uSunV) * 0.5 + 0.5, 0.0, 1.0), 6.0) * 0.9 + max(dot(normal, -uSunV), 0.0) * 0.25;
        reflectedLight.directDiffuse += diffuseColor.rgb * vec3(1.0, 0.9, 0.5) * uSunCol * through * sh * sh * 0.22;
        reflectedLight.directDiffuse *= 1.0 + vec3(0.2, 0.17, 0.03) * through;
        // warm rim on the sun side of each lobe, where low light grazes the outer leaves
        { float rim = pow(1.0 - abs(dot(crownV, V)), 2.0) * max(dot(crownV, uSunV), 0.0);
          reflectedLight.directDiffuse += diffuseColor.rgb * vec3(1.0, 0.78, 0.42) * uSunCol * rim * sh * 0.5; }`);
  };
  m.customProgramCacheKey = () => "leaf" + tint.join(",");
  return m;
}

function barkMaterial(map, nmap) {
  return new THREE.MeshStandardMaterial({ map, normalMap: nmap, roughness: 0.92, metalness: 0, side: THREE.DoubleSide, color: new THREE.Color(0.5, 0.46, 0.42) });
}

// ---- far trees: hemi-octahedral impostors baked from the near model at load ----
// Each kind is photographed from N x N directions over the upper half sphere into an atlas
// (colour with the inner shade baked in, and the lit direction of each pixel). A far tree is one
// camera-facing quad that blends the three nearest frames.
const IMP_N = 7; let IMP_F = 128;
const hemiDecode = (u, v) => { const ex = u * 2 - 1, ey = v * 2 - 1, px = (ex + ey) / 2, pz = (ex - ey) / 2; return new THREE.Vector3(px, Math.max(0, 1 - Math.abs(px) - Math.abs(pz)), pz).normalize(); };
function bakeImpostors(renderer, assets, kinds, phone) {
  IMP_F = phone ? 96 : 128;
  const S = IMP_N * IMP_F, W = S * kinds.length;
  const opt = { generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, depthBuffer: true };
  const rtA = new THREE.WebGLRenderTarget(W, S, { ...opt, colorSpace: THREE.SRGBColorSpace }), rtN = new THREE.WebGLRenderTarget(W, S, opt);
  const scene = new THREE.Scene(), cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.01, 10), boxes = [];
  const prev = { rt: renderer.getRenderTarget(), auto: renderer.autoClear, cc: renderer.getClearColor(new THREE.Color()), ca: renderer.getClearAlpha() };
  renderer.autoClear = false;
  const vs = `attribute vec4 color; varying vec2 vUv; varying vec3 vN; varying float vShade; uniform vec3 uC, uR; uniform float uLeaf;
    float lobeN(vec3 p){ return sin(p.x * 1.3 + sin(p.y * 1.7)) * sin(p.y * 1.1 + sin(p.z * 1.5)) * sin(p.z * 1.2 + sin(p.x * 1.9)); }
    void main(){ vUv = uv; vec3 lp = position * 0.62 + vec3(1.7, 0.3, 2.9); float lobe = lobeN(lp);
      vec3 lg = vec3(lobeN(lp + vec3(0.9, 0.0, 0.0)), lobeN(lp + vec3(0.0, 0.9, 0.0)), lobeN(lp + vec3(0.0, 0.0, 0.9))) - lobe;
      vShade = uLeaf > 0.5 ? color.r * mix(0.3, 1.1, smoothstep(-0.55, 0.45, lobe)) : 1.0; vec3 cn = normalize((position - uC) / uR - lg * 1.6); vN = uLeaf > 0.5 ? normalize(cn * 0.85 + normal * 0.15) : normal;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
  const mk = (mode, map, leaf, c, tint = [1, 1, 1]) => new THREE.ShaderMaterial({
    uniforms: { map: { value: map }, uC: { value: new THREE.Vector3(...c.c) }, uR: { value: new THREE.Vector3(...c.r) }, uLeaf: { value: leaf ? 1 : 0 }, uTint: { value: new THREE.Vector3(...tint) } },
    side: THREE.DoubleSide, vertexShader: vs,
    fragmentShader: `uniform sampler2D map; uniform float uLeaf; uniform vec3 uTint; varying vec2 vUv; varying vec3 vN; varying float vShade;
      void main(){ vec4 t = texture2D(map, vUv); if (uLeaf > 0.5 && t.a < 0.5) discard;
        if (uLeaf > 0.5) { vec3 c = t.rgb * uTint; float l = dot(c, vec3(0.3, 0.59, 0.11)); t.rgb = mix(vec3(l), c, 0.7) * vec3(0.8, 0.86, 0.59); }
        ${mode === 0 ? "gl_FragColor = vec4(t.rgb * mix(0.2, 1.0, vShade), 1.0);" : "vec3 n = normalize(vN); gl_FragColor = vec4(n * 0.5 + 0.5, uLeaf);"} }`,
  });
  kinds.forEach((kind, ki) => {
    const a = assets[kind], parts = [];
    for (const key of ["wood1", "leaves1"]) for (const m of a.meshes[key] || []) parts.push({ geo: m.geometry, leaf: key.startsWith("leaves"), branch: /branch/.test(m.material.name) });
    const bb = new THREE.Box3(); for (const p of parts) { p.geo.computeBoundingBox(); bb.union(p.geo.boundingBox); }
    const c = bb.getCenter(new THREE.Vector3()), R = bb.getSize(new THREE.Vector3()).length() / 2 * 0.92;
    boxes[ki] = new THREE.Vector4(c.x, c.y, c.z, R);
    for (const [rt, mode] of [[rtA, 0], [rtN, 1]]) {
      renderer.setRenderTarget(rt);
      if (ki === 0) { renderer.setClearColor(mode ? 0x7f7f7f : 0x203018, 0); renderer.clear(); }
      const meshes = parts.map((p) => new THREE.Mesh(p.geo, mk(mode, p.leaf ? a.tex.leaf : p.branch ? a.tex.branch : a.tex.trunk, p.leaf, a.crown, KINDS[kind].tint)));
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
function impostorMaterial(imp, ki, U, depth) {
  const uni = { tImpA: { value: imp.A }, tImpN: { value: imp.N }, uBox: { value: imp.boxes[ki] }, uKi: { value: ki }, uKn: { value: imp.count } };
  const mat = depth ? new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking }) : new THREE.MeshStandardMaterial({ roughness: 0.75, alphaTest: 0.5, side: THREE.DoubleSide });
  if (!depth) mat.alphaToCoverage = true;
  mat.customProgramCacheKey = () => (depth ? "cimp-d" : "cimp");
  mat.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, uni, { uTime: U.uTime, uSunV: U.uSunV, uSunCol: U.uSunCol });
    s.vertexShader = s.vertexShader.replace("#include <common>", `#include <common>
      uniform vec4 uBox; varying vec2 vQ; varying vec4 vF01; varying vec2 vF2; varying vec3 vWt; varying mat3 vBasis; ${IMP_GLSL}`)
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
      vBasis = mat3(normalize(IM[0].xyz), normalize(IM[1].xyz), normalize(IM[2].xyz));`)
      .replace("#include <beginnormal_vertex>", "vec3 objectNormal = vec3(0.0, 1.0, 0.0);");
    s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>
      uniform sampler2D tImpA, tImpN; uniform float uKi, uKn; uniform vec3 uSunV, uSunCol;
      varying vec2 vQ; varying vec4 vF01; varying vec2 vF2; varying vec3 vWt; varying mat3 vBasis;
      vec2 impUV(vec2 f){ return vec2((uKi * ${IMP_N}.0 + f.x + clamp(vQ.x, 0.01, 0.99)) / (uKn * ${IMP_N}.0), (f.y + clamp(vQ.y, 0.01, 0.99)) / ${IMP_N}.0); }
      vec4 impA, impN;`);
    const sample = `impA = texture2D(tImpA, impUV(vF01.xy)) * vWt.x + texture2D(tImpA, impUV(vF01.zw)) * vWt.y + texture2D(tImpA, impUV(vF2)) * vWt.z;`;
    if (depth) s.fragmentShader = s.fragmentShader.replace("#include <alphatest_fragment>", `${sample} if (impA.a < 0.3) discard;`);
    else s.fragmentShader = s.fragmentShader
      .replace("#include <map_fragment>", `${sample}
        impN = texture2D(tImpN, impUV(vF01.xy)) * vWt.x + texture2D(tImpN, impUV(vF01.zw)) * vWt.y + texture2D(tImpN, impUV(vF2)) * vWt.z;
        diffuseColor.rgb = impA.rgb / max(impA.a, 1e-3); diffuseColor.a = smoothstep(0.12, 0.5, impA.a);`)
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
  const near = phone ? 14 : 18, mid = phone ? 58 : 80;
  const group = new THREE.Group(); group.name = "trees";
  const byKind = {};
  for (const t of list) (byKind[t.kind] ||= []).push(t);
  const kinds = Object.keys(byKind).filter((k) => assets[k]);
  const imp = renderer ? bakeImpostors(renderer, assets, kinds, phone) : null;
  const quad = new THREE.PlaneGeometry(1, 1);
  const sets = [];
  for (const [ki, kind] of kinds.entries()) {
    const items = byKind[kind], a = assets[kind];
    const leafMat = leafMaterial(a.tex, a.crown, U, KINDS[kind].tint);
    const depth = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: a.tex.leaf, alphaTest: 0.5, side: THREE.DoubleSide });
    const mats = { trunk: barkMaterial(a.tex.trunk, a.tex.trunkN), branch: barkMaterial(a.tex.branch, a.tex.branchN), leaves: leafMat };
    const lod = [0, 1].map((l) => {
      const parts = [];
      for (const key of [`wood${l}`, `leaves${l}`]) for (const m of a.meshes[key] || []) {
        const name = m.material.name, mat = mats[/branch/.test(name) ? "branch" : /lea/.test(key) ? "leaves" : "trunk"];
        const im = new THREE.InstancedMesh(m.geometry, mat, items.length);
        im.castShadow = true; im.receiveShadow = true; im.count = 0; im.frustumCulled = false;
        if (mat === leafMat) im.customDepthMaterial = depth;
        group.add(im); parts.push(im);
      }
      return parts;
    });
    if (imp) {
      const im = new THREE.InstancedMesh(quad, impostorMaterial(imp, ki, U, false), items.length);
      im.customDepthMaterial = impostorMaterial(imp, ki, U, true);
      im.castShadow = true; im.receiveShadow = true; im.count = 0; im.frustumCulled = false;
      group.add(im); lod.push([im]);
    }
    const mats4 = items.map((t, i) => {
      const s = t.h / KINDS[kind].h, sx = s * (t.wide || 1) * (0.92 + 0.16 * hash(i * 1.7 + t.x));
      return new THREE.Matrix4().compose(new THREE.Vector3(t.x, t.z - 0.15 * s, -t.y), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), t.rot ?? hash(t.x * 3.1 + t.y) * 6.283), new THREE.Vector3(sx, s, sx));
    });
    sets.push({ kind, items, lod, mats4, last: new Int8Array(items.length).fill(-1) });
  }
  const lastM = new THREE.Matrix4(), cam = new THREE.Vector3(), fr = new THREE.Frustum(), pm = new THREE.Matrix4(), sph = new THREE.Sphere();
  let triangles = 0; const tally = { drawn: 0, inView: 0, missing: 0, switches: 0 }; const tight = new THREE.Sphere();
  function update(camera, force) {
    camera.updateMatrixWorld();
    pm.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
    if (!force && pm.equals(lastM)) return false;
    lastM.copy(pm); fr.setFromProjectionMatrix(pm);
    camera.getWorldPosition(cam); triangles = 0; tally.drawn = tally.inView = tally.missing = tally.switches = 0;
    for (const s of sets) {
      const n = s.lod.map(() => 0);
      s.items.forEach((t, i) => {
        // the sphere takes in the tree's shadow too, so a tree just out of the picture still casts
        // its shadow into it (the shadow pass draws the same instances)
        sph.center.set(t.x, t.z + t.h * 0.5, -t.y); sph.radius = t.h * (0.9 * (t.wide || 1) + 1.6);
        tight.center.copy(sph.center); tight.radius = t.h * 0.75 * (t.wide || 1); const vis = fr.intersectsSphere(tight); if (vis) tally.inView++;
        if (!fr.intersectsSphere(sph)) { if (vis) tally.missing++; s.last[i] = -1; return; }
        const d = cam.distanceTo(sph.center), k = t.h / 8 + 0.3, was = s.last[i];
        // detail levels hand over with a margin either way, so a tree hovering at a boundary does
        // not flick between them as the camera moves
        const m0 = was === 0 ? 1.15 : was > 0 ? 0.87 : 1, m1 = was === 1 ? 1.12 : was === 2 ? 0.9 : 1;
        const l = d < near * k * m0 ? 0 : (d < mid * k * m1 || s.lod.length < 3) ? 1 : 2;
        if (was >= 0 && was !== l && vis) tally.switches++;
        s.last[i] = l; tally.drawn++;
        for (const im of s.lod[l]) im.setMatrixAt(n[l], s.mats4[i]);
        n[l]++;
      });
      s.lod.forEach((parts, l) => { for (const im of parts) { im.count = n[l]; im.instanceMatrix.needsUpdate = true; triangles += (im.geometry.index ? im.geometry.index.count : im.geometry.attributes.position.count) / 3 * n[l]; } });
    }
    return true;
  }
  return { group, update, sets, triangles: () => triangles, tally: () => ({ ...tally }), impBytes: imp ? imp.bytes : 0 };
}
