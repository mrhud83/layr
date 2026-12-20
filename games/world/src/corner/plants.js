// What grows about the corner: tufts of grass in the verges, along the wall feet and through the
// yards (crossed cards cut from a scanned grass clump), nettles and dock in the corners and
// against walls, and shrubs in the gardens (scanned Poly Haven plants, CC0, cut down for phones).
// Each kind is one instanced draw. They sway with the wind; nothing grows on a road, a path, in
// a house or in a doorway.
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { loadTex } from "./ground.js";

const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
// kinds: model file, height scale, how far it may lean in the wind
const MODELS = { nettle: { s: 3.6 }, weed: { s: 2.2 }, shrub: { s: 0.75 }, bush: { s: 2.6 } };
// the grass clumps in the scanned atlas (u0, v0, u1, v1 with v up)
const CLUMPS = [[0.223, 0.113, 0.465, 0.25], [0.609, 0.148, 0.805, 0.234], [0.27, 0.004, 0.477, 0.109], [0.605, 0.004, 0.777, 0.109], [0.074, 0.004, 0.176, 0.098]];

export async function loadPlants(base) {
  const gl = new GLTFLoader(), out = {};
  const tex = async (n) => { const [c, nn] = await Promise.all([loadTex(`${base}plants/${n}-c.webp`, true), loadTex(`${base}plants/${n}-n.webp`, false)]); return { c, n: nn }; };
  await Promise.all([...Object.keys(MODELS).map(async (k) => {
    const [g, t] = await Promise.all([gl.loadAsync(`${base}plants/${k}.glb`), tex(k)]);
    let geo = null;
    g.scene.traverse((o) => { if (o.isMesh && !geo) { o.updateWorldMatrix(true, false); geo = o.geometry.clone().applyMatrix4(o.matrixWorld); } });
    for (const x of [t.c, t.n]) { x.flipY = false; x.needsUpdate = true; }
    geo.computeBoundingBox();
    out[k] = { geo, tex: t };
  }), tex("tuft").then((t) => { out.tuft = { tex: t }; })]);
  return out;
}

function plantMaterial(t, U, { sway = 1, flatNormal = false, fade = null } = {}) {
  const m = new THREE.MeshStandardMaterial({ map: t.c, normalMap: flatNormal ? null : t.n, alphaTest: 0.45, side: THREE.DoubleSide, roughness: 0.8, metalness: 0 });
  m.alphaToCoverage = true;
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, { uTime: U.uTime, uWind: U.uWind, uSunV: U.uSunV, uSunCol: U.uSunCol });
    s.vertexShader = s.vertexShader.replace("#include <common>", `#include <common>
      uniform float uTime, uWind;${flatNormal ? " attribute vec4 aRect;" : ""}`)
      .replace("#include <beginnormal_vertex>", flatNormal ? "vec3 objectNormal = vec3(0.0, 1.0, 0.0);" : "#include <beginnormal_vertex>")
      .replace("#include <uv_vertex>", flatNormal ? `#include <uv_vertex>
      vMapUv = mix(aRect.xy, aRect.zw, uv);` : "#include <uv_vertex>")
      .replace("#include <begin_vertex>", `#include <begin_vertex>
      { float hgt = max(position.y, 0.0); vec3 wp = (instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz; float ph = wp.x * 0.37 + wp.z * 0.23;
        float k = hgt * hgt * ${(0.5 * sway).toFixed(3)} * uWind;
        transformed.x += (sin(uTime * 1.7 + ph) * 0.6 + sin(uTime * 3.9 + ph * 2.0) * 0.25) * k;
        transformed.z += cos(uTime * 1.3 + ph * 1.3) * 0.4 * k;${fade ? `
        float fd = distance(wp, cameraPosition); transformed.y *= 1.0 - smoothstep(${fade[0].toFixed(1)}, ${fade[1].toFixed(1)}, fd); transformed.xz *= 1.0 + 0.4 * smoothstep(${fade[0].toFixed(1)}, ${fade[1].toFixed(1)}, fd);` : ""} }`);
    s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nuniform vec3 uSunV, uSunCol;")
      .replace("#include <normal_fragment_begin>", flatNormal ? "#include <normal_fragment_begin>\n normal = normalize(vNormal); nonPerturbedNormal = normal;" : "#include <normal_fragment_begin>")
      .replace("#include <map_fragment>", `#include <map_fragment>
      // olive and khaki like the ground they grow from, not lawn green
      { float lum = dot(diffuseColor.rgb, vec3(0.3, 0.59, 0.11)); diffuseColor.rgb = mix(vec3(lum), diffuseColor.rgb, 0.62) * vec3(1.02, 0.96, 0.72); }`)
      .replace("#include <aomap_fragment>", `#include <aomap_fragment>
      // light through the blades, only where the sun reaches them (scaled by the lit light, so
      // a plant in shade stays dark)
      { vec3 V = normalize(vViewPosition); float through = pow(clamp(dot(V, uSunV) * 0.5 + 0.5, 0.0, 1.0), 5.0);
        reflectedLight.directDiffuse *= 1.0 + vec3(0.5, 0.45, 0.2) * through; reflectedLight.indirectDiffuse *= 0.8; }`);
  };
  m.customProgramCacheKey = () => "plant-" + (flatNormal ? "tuft" : "mesh") + sway + (fade ? fade.join() : "");
  return m;
}

/// spots: { tuft: [{x, y, s, rot}], nettle: [...], ... } in the corner's frame.
export function buildPlants({ art, spots, hAt, U }) {
  const group = new THREE.Group(); group.name = "plants";
  let tris = 0, count = 0; const sets = [];
  const M = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
  // grass: three crossed cards. Tufts stand in the verges and along walls; the sward is a dense
  // carpet of low clumps near the eye only, shrinking away into the ground's own grass colour.
  for (const [kind, maxD, fade] of [["tuft", 55, 0], ["sward", 74, 1]]) {
  const tl = spots[kind] || [];
  if (tl.length) {
    const g = new THREE.BufferGeometry(), P = [], UV = [], I = [];
    for (let k = 0; k < 3; k++) {
      const a = (k * Math.PI) / 3, cx = Math.cos(a) * 0.3, cz = Math.sin(a) * 0.3, b = P.length / 3;
      P.push(-cx * 1.3, 0, -cz * 1.3, cx * 1.3, 0, cz * 1.3, cx * 1.3, 0.55, cz * 1.3, -cx * 1.3, 0.55, -cz * 1.3); UV.push(0, 0, 1, 0, 1, 1, 0, 1); I.push(b, b + 1, b + 2, b, b + 2, b + 3);
    }
    g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(UV, 2));
    g.setAttribute("normal", new THREE.Float32BufferAttribute(new Array(P.length).fill(0).map((_, i) => (i % 3 === 1 ? 1 : 0)), 3)); g.setIndex(I);
    const ig = new THREE.InstancedBufferGeometry().copy(g); ig.instanceCount = tl.length;
    const rect = new Float32Array(tl.length * 4);
    tl.forEach((p, i) => { const c = CLUMPS[Math.floor(hash(p.x * 1.7 + p.y * 3.1) * CLUMPS.length)]; rect.set(c, i * 4); });
    ig.setAttribute("aRect", new THREE.InstancedBufferAttribute(rect.slice(), 4));
    const mat = plantMaterial(art.tuft.tex, U, { sway: 0, flatNormal: true, fade: fade ? [maxD * 0.55, maxD * 0.95] : null });
    const im = new THREE.InstancedMesh(ig, mat, tl.length);
    const mats4 = tl.map((p, i) => { e.set(0, p.rot, 0); q.setFromEuler(e); return new THREE.Matrix4().compose(new THREE.Vector3(p.x, hAt(p.x, p.y) - 0.03, -p.y), q, new THREE.Vector3(p.s * (0.9 + 0.3 * hash(i)), p.s, p.s)); });
    im.receiveShadow = true; im.frustumCulled = false; im.name = kind; im.count = 0;
    group.add(im); count += tl.length;
    sets.push({ im, list: tl, mats4, maxD, r: 0.4, per: 6, rects: rect });
  }
  }
  for (const k of Object.keys(MODELS)) {
    const list = spots[k] || []; if (!list.length || !art[k]) continue;
    const mat = plantMaterial(art[k].tex, U, { sway: 0.12 });
    const im = new THREE.InstancedMesh(art[k].geo, mat, list.length);
    const mats4 = list.map((p, i) => { e.set(0, p.rot, 0); q.setFromEuler(e); const s = MODELS[k].s * p.s; return new THREE.Matrix4().compose(new THREE.Vector3(p.x, hAt(p.x, p.y) - 0.04, -p.y), q, new THREE.Vector3(s, s * (0.85 + 0.3 * hash(i * 2.3)), s)); });
    im.castShadow = k === "shrub" || k === "bush"; im.receiveShadow = true; im.frustumCulled = false; im.name = k; im.count = 0;
    const per = (art[k].geo.index ? art[k].geo.index.count : art[k].geo.attributes.position.count) / 3;
    sets.push({ im, list, mats4, maxD: k === "shrub" || k === "bush" ? 75 : 38, r: k === "shrub" ? 1.5 : 0.6, per });
    if (im.castShadow) im.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: art[k].tex.c, alphaTest: 0.5, side: THREE.DoubleSide });
    group.add(im); count += list.length;
  }
  // only what is near enough to matter and in view is drawn
  const fr = new THREE.Frustum(), pm = new THREE.Matrix4(), last = new THREE.Matrix4(), cam = new THREE.Vector3(), sph = new THREE.Sphere();
  function update(camera, force) {
    pm.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
    if (!force && pm.equals(last)) return false;
    last.copy(pm); fr.setFromProjectionMatrix(pm); camera.getWorldPosition(cam); tris = 0;
    for (const st of sets) {
      let n = 0; const ra = st.rects ? st.im.geometry.attributes.aRect : null;
      st.list.forEach((p, i) => {
        sph.center.set(p.x, st.mats4[i].elements[13] + st.r * 0.5, -p.y); sph.radius = st.r * 1.5;
        if (sph.center.distanceTo(cam) > st.maxD || !fr.intersectsSphere(sph)) return;
        st.im.setMatrixAt(n, st.mats4[i]);
        if (ra) ra.array.set(st.rects.subarray(i * 4, i * 4 + 4), n * 4);
        n++;
      });
      st.im.count = n; st.im.instanceMatrix.needsUpdate = true; if (ra) ra.needsUpdate = true; tris += n * st.per;
      if (st.rects) st.im.geometry.instanceCount = n;
    }
    return true;
  }
  const per = Object.fromEntries(Object.entries(spots).map(([k, v]) => [k, v.length]));
  return { group, update, stats: () => ({ plants: count, plantTris: Math.round(tris), plantKinds: per }) };
}

/// Where things grow, from the map: wall feet, road verges, open yards; never on a road, a
/// path, in a house or a doorway, or under a prop.
export function plantSpots({ R, walls, lines, doors, onHouse, hAt, blockedProp, mud = () => false, focus = [0, 0] }) {
  const out = { tuft: [], sward: [], nettle: [], weed: [], shrub: [], bush: [] };
  const segD = (px, py, ax, ay, bx, by) => { const vx = bx - ax, vy = by - ay, L = vx * vx + vy * vy || 1, t = Math.max(0, Math.min(1, ((px - ax) * vx + (py - ay) * vy) / L)); return Math.hypot(px - ax - vx * t, py - ay - vy * t); };
  const laneD = (x, y) => { let d = 1e9; for (const l of lines) { const hw = l.k === "trail" ? 0.55 : l.w * 0.6; for (let i = 1; i < l.p.length; i++) d = Math.min(d, segD(x, y, ...l.p[i - 1], ...l.p[i]) - hw); } return d; };
  const nearDoor = (x, y) => doors.some((d) => Math.hypot(d.x - x, d.y - y) < 1.4);
  const ok = (x, y, pad) => Math.hypot(x, y) < R && !onHouse(x, y, pad) && !nearDoor(x, y) && laneD(x, y) > 0.15 && !(blockedProp && blockedProp(x, y));
  // on the trodden mud only weeds hug the wall feet; no grass grows where feet and wheels go
  const add = (k, x, y, s, i, wallFoot = false) => { if (mud(x, y) && !(wallFoot && k !== "tuft" && k !== "sward")) return; out[k].push({ x, y, s, rot: hash(i * 1.37 + x) * 6.283 }); };
  let i = 0;
  // along the wall feet
  for (const w of walls) {
    for (let k = 1; k < w.p.length; k++) {
      const [ax, ay] = w.p[k - 1], [bx, by] = w.p[k], L = Math.hypot(bx - ax, by - ay); if (L < 0.5) continue;
      const nx = (by - ay) / L, ny = -(bx - ax) / L;
      for (let s = 0.2; s < L; s += 0.36) {
        i++; const h = hash(i * 0.91 + ax), o = 0.22 + hash(i * 1.9) * 0.35;
        let x = ax + (bx - ax) * s / L + nx * o, y = ay + (by - ay) * s / L + ny * o;
        if (onHouse(x, y)) { x -= 2 * nx * o; y -= 2 * ny * o; }
        if (!ok(x, y, 0.12)) continue;
        if (h < 0.06) add("nettle", x, y, 0.8 + hash(i) * 0.5, i, true); else if (h < 0.11) add("weed", x, y, 0.8 + hash(i) * 0.5, i, true); else if (h < 0.75) add("tuft", x, y, 0.7 + hash(i * 3.3) * 0.6, i, true);
      }
    }
  }
  // road verges: a strip of rank grass where wheels and feet do not reach
  for (const l of lines) {
    const hw = l.k === "trail" ? 0.45 : l.w * 0.6;
    for (let k = 1; k < l.p.length; k++) {
      const [ax, ay] = l.p[k - 1], [bx, by] = l.p[k], L = Math.hypot(bx - ax, by - ay); if (L < 0.5) continue;
      const nx = -(by - ay) / L, ny = (bx - ax) / L;
      for (let s = 0; s < L; s += l.k === "trail" ? 0.6 : 0.3) for (const sd of [-1, 1]) {
        i++; const o = hw + (l.k === "trail" ? 0.35 : 0.6) + hash(i * 2.1) * (l.k === "trail" ? 0.8 : 1.8);
        const x = ax + (bx - ax) * s / L + nx * o * sd, y = ay + (by - ay) * s / L + ny * o * sd;
        if (!ok(x, y, 0.3)) continue;
        const h = hash(i * 0.77);
        const jx = (hash(i * 4.1) - 0.5) * 0.5, jy = (hash(i * 5.3) - 0.5) * 0.5;
        if (h < 0.025 && l.k !== "trail") add("weed", x + jx, y + jy, 1, i); else if (h < (l.k === "trail" ? 0.4 : 0.8)) add("tuft", x + jx, y + jy, 0.8 + hash(i * 3.1) * 0.7, i);
      }
    }
  }
  // open ground: tufts in drifts, bushes and shrubs in the gardens
  const vn = (x, y) => { const xi = Math.floor(x), yi = Math.floor(y), fx = x - xi, fy = y - yi, h2 = (a, b) => hash(a * 157.1 + b * 311.7), sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy);
    return (h2(xi, yi) * (1 - sx) + h2(xi + 1, yi) * sx) * (1 - sy) + (h2(xi, yi + 1) * (1 - sx) + h2(xi + 1, yi + 1) * sx) * sy; };
  for (let y = -R; y < R; y += 0.95) for (let x = -R; x < R; x += 0.95) {
    i++; const px = x + (hash(i * 1.3) - 0.5) * 1.2, py = y + (hash(i * 2.9) - 0.5) * 1.2, n = vn(px / 7, py / 7);
    if (n < 0.4 || hash(i * 5.7) > (n - 0.4) * 3.0) continue;
    if (!ok(px, py, 0.5) || laneD(px, py) < 0.8) continue;
    add("tuft", px, py, 0.7 + n * 0.8, i);
  }
  // the sward: low clumps close-set over the grass round the first view
  const SW = 0.55, SR = 70;
  for (let y = focus[1] - SR; y < focus[1] + SR; y += SW) for (let x = focus[0] - SR; x < focus[0] + SR; x += SW) {
    i++; const px = x + (hash(i * 1.7) - 0.5) * SW * 1.4, py = y + (hash(i * 3.1) - 0.5) * SW * 1.4;
    if (Math.hypot(px - focus[0], py - focus[1]) > SR) continue;
    const n = vn(px / 4, py / 4);
    if (hash(i * 7.3) > 0.45 + n * 0.6 || !ok(px, py, 0.25) || laneD(px, py) < 0.3) continue;
    add("sward", px, py, 0.45 + n * 0.5 + hash(i * 2.2) * 0.25, i);
  }
  for (let y = -R; y < R; y += 7) for (let x = -R; x < R; x += 7) {
    i++; const px = x + (hash(i * 1.1) - 0.5) * 5, py = y + (hash(i * 2.3) - 0.5) * 5;
    if (hash(i * 4.4) > 0.42 || !ok(px, py, 1.6) || laneD(px, py) < 2.2) continue;
    if (hash(i * 6.1) < 0.45) add("shrub", px, py, 0.7 + hash(i) * 0.6, i); else add("bush", px, py, 0.8 + hash(i) * 0.5, i);
  }
  // no small swaying plants: grass is the ground's own turf; only a few big still clumps stay at
  // the wall feet and verges, and fewer, bigger bushes
  out.sward = []; out.nettle = []; out.weed = [];
  out.tuft = out.tuft.filter((t, k) => hash(k * 9.7 + t.x) < 0.07).map((t) => ({ ...t, s: t.s * 1.7 }));
  out.shrub = out.shrub.filter((t, k) => hash(k * 3.9 + t.y) < 0.55).map((t) => ({ ...t, s: t.s * 1.5 }));
  out.bush = out.bush.filter((t, k) => hash(k * 5.3 + t.x) < 0.55).map((t) => ({ ...t, s: t.s * 1.4 }));
  return out;
}
