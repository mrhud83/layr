// Runs inside a headless browser for bake-tree.mjs: reads a scanned tree, groups its real leaves
// into cards and photographs a few groups straight on for the card pictures.
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { GLTFExporter } from "three/addons/exporters/GLTFExporter.js";

const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };

// Eigenvectors of a symmetric 3x3 matrix (Jacobi), sorted by eigenvalue, largest first.
function eig3(m) {
  const a = [[m[0], m[1], m[2]], [m[1], m[3], m[4]], [m[2], m[4], m[5]]], v = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
  for (let it = 0; it < 24; it++) {
    let p = 0, q = 1;
    if (Math.abs(a[0][2]) > Math.abs(a[p][q])) { p = 0; q = 2; }
    if (Math.abs(a[1][2]) > Math.abs(a[p][q])) { p = 1; q = 2; }
    if (Math.abs(a[p][q]) < 1e-12) break;
    const th = (a[q][q] - a[p][p]) / (2 * a[p][q]), t = Math.sign(th || 1) / (Math.abs(th) + Math.sqrt(th * th + 1)), c = 1 / Math.sqrt(t * t + 1), s = t * c;
    for (let k = 0; k < 3; k++) { const x = a[k][p], y = a[k][q]; a[k][p] = c * x - s * y; a[k][q] = s * x + c * y; }
    for (let k = 0; k < 3; k++) { const x = a[p][k], y = a[q][k]; a[p][k] = c * x - s * y; a[q][k] = s * x + c * y; }
    for (let k = 0; k < 3; k++) { const x = v[k][p], y = v[k][q]; v[k][p] = c * x - s * y; v[k][q] = s * x + c * y; }
  }
  return [0, 1, 2].map((i) => ({ l: a[i][i], v: new THREE.Vector3(v[0][i], v[1][i], v[2][i]) })).sort((x, y) => y.l - x.l);
}

function b64(buf) { let s = ""; const u = new Uint8Array(buf); for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode.apply(null, u.subarray(i, i + 32768)); return btoa(s); }

export async function bake(url, alphaUrl, scale, cell, tiles) {
  const gltf = await new GLTFLoader().loadAsync(url);
  gltf.scene.updateMatrixWorld(true);
  let leaf = null;
  gltf.scene.traverse((o) => { if (o.isMesh && /lea/i.test(o.material.name)) leaf = o; });
  const g = leaf.geometry.clone().applyMatrix4(leaf.matrixWorld);
  g.scale(scale, scale, scale);
  const P = g.attributes.position.array, UV = g.attributes.uv.array, nv = P.length / 3;
  const I = g.index ? g.index.array : Uint32Array.from({ length: nv }, (_, i) => i), nt = I.length / 3;

  // ---- whole leaves: pieces joined by shared corners ----
  const par = new Int32Array(nv); for (let i = 0; i < nv; i++) par[i] = i;
  const find = (i) => { while (par[i] !== i) { par[i] = par[par[i]]; i = par[i]; } return i; };
  const join = (a, b) => { a = find(a); b = find(b); if (a !== b) par[a < b ? b : a] = a < b ? a : b; };
  for (let t = 0; t < nt; t++) { join(I[3 * t], I[3 * t + 1]); join(I[3 * t], I[3 * t + 2]); }
  const leafId = new Int32Array(nv).fill(-1); let nl = 0;
  for (let i = 0; i < nv; i++) { const r = find(i); if (leafId[r] < 0) leafId[r] = nl++; leafId[i] = leafId[r]; }
  const lc = new Float64Array(nl * 4);   // centroid sum xyz, area
  const triArea = new Float32Array(nt), triN = new Float32Array(nt * 3);
  const va = new THREE.Vector3(), vb = new THREE.Vector3(), vc = new THREE.Vector3(), e1 = new THREE.Vector3(), e2 = new THREE.Vector3();
  let lo = new THREE.Vector3(1e9, 1e9, 1e9), hi = new THREE.Vector3(-1e9, -1e9, -1e9);
  for (let t = 0; t < nt; t++) {
    va.fromArray(P, 3 * I[3 * t]); vb.fromArray(P, 3 * I[3 * t + 1]); vc.fromArray(P, 3 * I[3 * t + 2]);
    e1.subVectors(vb, va); e2.subVectors(vc, va); e1.cross(e2); const ar = e1.length() / 2; triArea[t] = ar;
    if (ar > 0) { e1.normalize(); triN[3 * t] = e1.x; triN[3 * t + 1] = e1.y; triN[3 * t + 2] = e1.z; }
    const l = leafId[I[3 * t]]; lc[4 * l] += (va.x + vb.x + vc.x) / 3 * ar; lc[4 * l + 1] += (va.y + vb.y + vc.y) / 3 * ar; lc[4 * l + 2] += (va.z + vb.z + vc.z) / 3 * ar; lc[4 * l + 3] += ar;
    lo.min(va); hi.max(va);
  }
  // crown: area-weighted centre and spread of the leaves
  let cx = 0, cy = 0, cz = 0, A = 0;
  for (let l = 0; l < nl; l++) { cx += lc[4 * l]; cy += lc[4 * l + 1]; cz += lc[4 * l + 2]; A += lc[4 * l + 3]; }
  cx /= A; cy /= A; cz /= A;
  let sx = 0, sy = 0, sz = 0;
  for (let l = 0; l < nl; l++) { const w = lc[4 * l + 3]; if (!w) continue; sx += w * (lc[4 * l] / w - cx) ** 2; sy += w * (lc[4 * l + 1] / w - cy) ** 2; sz += w * (lc[4 * l + 2] / w - cz) ** 2; }
  const crown = { c: [cx, cy, cz], r: [Math.sqrt(sx / A) * 1.9, Math.sqrt(sy / A) * 1.9, Math.sqrt(sz / A) * 1.9], top: hi.y, base: lo.y, leafArea: A };

  // ---- groups of whole leaves: one card each ----
  function groups(size, seed) {
    const ox = hash(seed) * size, oy = hash(seed + 1) * size, oz = hash(seed + 2) * size, map = new Map(), leafG = new Int32Array(nl);
    for (let l = 0; l < nl; l++) {
      const w = lc[4 * l + 3]; if (!w) { leafG[l] = -1; continue; }
      const k = `${Math.floor((lc[4 * l] / w + ox) / size)},${Math.floor((lc[4 * l + 1] / w + oy) / size)},${Math.floor((lc[4 * l + 2] / w + oz) / size)}`;
      let gi = map.get(k); if (gi === undefined) { gi = map.size; map.set(k, gi); }
      leafG[l] = gi;
    }
    // relax the box cells into round groups: a few rounds of k-means on the leaf centres
    let K = map.size; const cen = new Float64Array(K * 3), cnt = new Float64Array(K);
    for (let it = 0; it < 7; it++) {
      cen.fill(0); cnt.fill(0);
      for (let l = 0; l < nl; l++) { const gi = leafG[l]; if (gi < 0) continue; const w = lc[4 * l + 3]; cen[3 * gi] += lc[4 * l]; cen[3 * gi + 1] += lc[4 * l + 1]; cen[3 * gi + 2] += lc[4 * l + 2]; cnt[gi] += w; }
      for (let k = 0; k < K; k++) if (cnt[k]) { cen[3 * k] /= cnt[k]; cen[3 * k + 1] /= cnt[k]; cen[3 * k + 2] /= cnt[k]; } else cen[3 * k] = 1e9;
      if (it === 6) break;
      // nearest centre, searched among centres binned on a coarse grid
      const bin = new Map(), B = size * 1.5, bk = (x, y, z) => `${x},${y},${z}`;
      for (let k = 0; k < K; k++) { if (!cnt[k]) continue; const key = bk(Math.floor(cen[3 * k] / B), Math.floor(cen[3 * k + 1] / B), Math.floor(cen[3 * k + 2] / B)); (bin.get(key) || bin.set(key, []).get(key)).push(k); }
      for (let l = 0; l < nl; l++) {
        const w = lc[4 * l + 3]; if (!w) continue; const x = lc[4 * l] / w, y = lc[4 * l + 1] / w, z = lc[4 * l + 2] / w;
        const bx = Math.floor(x / B), by = Math.floor(y / B), bz = Math.floor(z / B); let best = leafG[l], bd = 1e18;
        for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) for (let m = -1; m <= 1; m++) { const L = bin.get(bk(bx + i, by + j, bz + m)); if (L) for (const k of L) { const d = (cen[3 * k] - x) ** 2 + (cen[3 * k + 1] - y) ** 2 + (cen[3 * k + 2] - z) ** 2; if (d < bd) { bd = d; best = k; } } }
        leafG[l] = best;
      }
    }
    const n = map.size, G = Array.from({ length: n }, () => ({ tris: [], area: 0, c: new THREE.Vector3(), cov: [0, 0, 0, 0, 0, 0], nn: [0, 0, 0, 0, 0, 0] }));
    for (let t = 0; t < nt; t++) {
      const gi = leafG[leafId[I[3 * t]]]; if (gi < 0 || !triArea[t]) continue;
      const q = G[gi], ar = triArea[t]; q.tris.push(t); q.area += ar;
      for (let k = 0; k < 3; k++) { const v = I[3 * t + k]; q.c.x += P[3 * v] * ar / 3; q.c.y += P[3 * v + 1] * ar / 3; q.c.z += P[3 * v + 2] * ar / 3; }
      const nx = triN[3 * t], ny = triN[3 * t + 1], nz = triN[3 * t + 2];
      q.nn[0] += ar * nx * nx; q.nn[1] += ar * nx * ny; q.nn[2] += ar * nx * nz; q.nn[3] += ar * ny * ny; q.nn[4] += ar * ny * nz; q.nn[5] += ar * nz * nz;
    }
    const out = [];
    for (const q of G) {
      if (!q.area) continue;
      q.c.divideScalar(q.area);
      // the way the leaves face (principal leaf normal) is the card's normal, so leaves show broad on
      const n = eig3(q.nn)[0].v.normalize();
      // spread across the card: principal axes of the leaf corners projected on the card
      const cov = [0, 0, 0, 0, 0, 0];
      for (const t of q.tris) for (let k = 0; k < 3; k++) { const v = I[3 * t + k]; const x = P[3 * v] - q.c.x, y = P[3 * v + 1] - q.c.y, z = P[3 * v + 2] - q.c.z; cov[0] += x * x; cov[1] += x * y; cov[2] += x * z; cov[3] += y * y; cov[4] += y * z; cov[5] += z * z; }
      let a1 = eig3(cov)[0].v; a1 = a1.sub(n.clone().multiplyScalar(a1.dot(n))); if (a1.lengthSq() < 1e-8) a1 = new THREE.Vector3(1, 0, 0).cross(n); a1.normalize();
      const a2 = new THREE.Vector3().crossVectors(n, a1);
      let u0 = 1e9, u1 = -1e9, v0 = 1e9, v1 = -1e9;
      for (const t of q.tris) for (let k = 0; k < 3; k++) { const v = I[3 * t + k]; va.fromArray(P, 3 * v).sub(q.c); const u = va.dot(a1), w = va.dot(a2); u0 = Math.min(u0, u); u1 = Math.max(u1, u); v0 = Math.min(v0, w); v1 = Math.max(v1, w); }
      const ctr = q.c.clone().addScaledVector(a1, (u0 + u1) / 2).addScaledVector(a2, (v0 + v1) / 2);
      const half = Math.max(u1 - u0, v1 - v0) / 2;
      out.push({ ...q, n, a1, a2, ctr, half, fill: q.area / (4 * half * half + 1e-9) });
    }
    return out;
  }
  const G0 = groups(cell, 1), G1 = groups(cell * 1.9, 7);

  // ---- card pictures: real groups photographed straight on ----
  const T = tiles * tiles, R = 1024, TS = R / tiles;
  const halfs = G0.map((q) => q.half).sort((a, b) => a - b), medH = halfs[Math.floor(halfs.length * 0.6)];
  const fills = G0.map((q) => q.fill).sort((a, b) => a - b), f40 = fills[Math.floor(fills.length * 0.5)], f80 = fills[Math.floor(fills.length * 0.92)];
  const cand = G0.filter((q) => q.half > medH * 0.8 && q.half < medH * 1.5 && q.tris.length > 20 && q.fill > f40 && q.fill < f80).sort((a, b) => hash(a.ctr.x * 9.1 + a.ctr.z) - hash(b.ctr.x * 9.1 + b.ctr.z));
  const pick = [];
  for (const q of cand) { if (pick.length >= T) break; if (pick.every((p) => p.ctr.distanceTo(q.ctr) > cell * 1.5)) pick.push(q); }
  while (pick.length < T) pick.push(cand[pick.length % cand.length]);

  const renderer = new THREE.WebGLRenderer({ antialias: false, preserveDrawingBuffer: true });
  renderer.setSize(R, R);
  const diff = leaf.material.map; diff.colorSpace = THREE.NoColorSpace; diff.needsUpdate = true;
  const alphaTex = await new THREE.TextureLoader().loadAsync(alphaUrl); alphaTex.flipY = diff.flipY; alphaTex.colorSpace = THREE.NoColorSpace;
  const pass = (mode) => new THREE.ShaderMaterial({
    side: THREE.DoubleSide, uniforms: { map: { value: diff }, alpha: { value: alphaTex } },
    vertexShader: `varying vec2 vUv; varying vec3 vN; void main(){ vUv = uv; vN = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: `uniform sampler2D map, alpha; varying vec2 vUv; varying vec3 vN;
      void main(){ float a = texture2D(alpha, vUv).r; if (a < 0.5) discard;
        ${mode === 0 ? "gl_FragColor = vec4(texture2D(map, vUv).rgb, 1.0);" : "vec3 n = normalize(vN); if (!gl_FrontFacing) n = -n; if (n.z < 0.0) n = -n; gl_FragColor = vec4(n * 0.5 + 0.5, 1.0);"} }`,
  });
  const rt = new THREE.WebGLRenderTarget(R, R, { samples: 4 });
  const read = (mode) => {
    const scene = new THREE.Scene();
    renderer.setRenderTarget(rt); renderer.setClearColor(0x000000, 0); renderer.clear();
    const mat = pass(mode);
    pick.forEach((q, i) => {
      const keep = q.tris.filter((t) => { const l = leafId[I[3 * t]], w = lc[4 * l + 3]; va.set(lc[4 * l] / w, lc[4 * l + 1] / w, lc[4 * l + 2] / w).sub(q.ctr); return Math.hypot(va.dot(q.a1), va.dot(q.a2)) < q.half * 0.9; });
      const ix = new Uint32Array(keep.length * 3); keep.forEach((t, j) => { ix[3 * j] = I[3 * t]; ix[3 * j + 1] = I[3 * t + 1]; ix[3 * j + 2] = I[3 * t + 2]; });
      const gg = new THREE.BufferGeometry(); gg.setAttribute("position", g.attributes.position); gg.setAttribute("normal", g.attributes.normal); gg.setAttribute("uv", g.attributes.uv); gg.setIndex(new THREE.BufferAttribute(ix, 1));
      const m = new THREE.Mesh(gg, mat); scene.add(m);
      const cam = new THREE.OrthographicCamera(-q.half, q.half, q.half, -q.half, -50, 50);
      cam.position.copy(q.ctr); cam.up.copy(q.a2); cam.lookAt(q.ctr.clone().sub(q.n)); cam.updateMatrixWorld();
      const tx = i % tiles, ty = Math.floor(i / tiles);
      rt.viewport.set(tx * TS, ty * TS, TS, TS); rt.scissor.set(tx * TS, ty * TS, TS, TS); rt.scissorTest = true;
      renderer.setRenderTarget(rt);
      for (const o of scene.children) o.visible = o === m;
      renderer.render(scene, cam);
    });
    const px = new Uint8Array(R * R * 4); renderer.readRenderTargetPixels(rt, 0, 0, R, R, px);
    return px;   // rows from the bottom
  };
  const col = read(0), nor = read(1);
  // fill the empty texels with the colour of the nearest leaves, so smaller pictures (mips) do not
  // darken the leaf edges with black
  function bleed(px) {
    const a = new Float32Array(R * R * 4); for (let i = 0; i < R * R; i++) { const w = px[4 * i + 3] > 127 ? 1 : 0; a[4 * i] = px[4 * i] * w; a[4 * i + 1] = px[4 * i + 1] * w; a[4 * i + 2] = px[4 * i + 2] * w; a[4 * i + 3] = w; }
    const levels = [a]; let s = R;
    while (s > 1) { const p = levels[levels.length - 1], h = s / 2, q = new Float32Array(h * h * 4);
      for (let y = 0; y < h; y++) for (let x = 0; x < h; x++) for (let k = 0; k < 4; k++) q[4 * (y * h + x) + k] = p[4 * (2 * y * s + 2 * x) + k] + p[4 * (2 * y * s + 2 * x + 1) + k] + p[4 * ((2 * y + 1) * s + 2 * x) + k] + p[4 * ((2 * y + 1) * s + 2 * x + 1) + k];
      levels.push(q); s = h; }
    for (let L = levels.length - 2; L >= 0; L--) { const p = levels[L], c = levels[L + 1], s2 = R >> L;
      for (let y = 0; y < s2; y++) for (let x = 0; x < s2; x++) { const i = 4 * (y * s2 + x); if (p[i + 3] > 0) continue; const j = 4 * ((y >> 1) * (s2 >> 1) + (x >> 1)), w = c[j + 3]; if (!w) continue; const e = 1e-4; p[i] = c[j] / w * e; p[i + 1] = c[j + 1] / w * e; p[i + 2] = c[j + 2] / w * e; p[i + 3] = e; } }
    for (let i = 0; i < R * R; i++) { if (px[4 * i + 3] > 127 || !a[4 * i + 3]) continue; const w = a[4 * i + 3]; px[4 * i] = a[4 * i] / w; px[4 * i + 1] = a[4 * i + 1] / w; px[4 * i + 2] = a[4 * i + 2] / w; }
  }
  bleed(col); bleed(nor);
  const png = (px, alphaOut) => {
    const c = document.createElement("canvas"); c.width = R; c.height = R; const x = c.getContext("2d"); const im = x.createImageData(R, R);
    for (let y = 0; y < R; y++) for (let i = 0; i < R; i++) { const s = 4 * ((R - 1 - y) * R + i), d = 4 * (y * R + i); im.data[d] = px[s]; im.data[d + 1] = px[s + 1]; im.data[d + 2] = px[s + 2]; im.data[d + 3] = alphaOut ? (px[s + 3] > 127 ? 255 : 0) : 255; }
    x.putImageData(im, 0, 0); return c.toDataURL("image/png").split(",")[1];
  };

  // ---- cards ----
  // inner shade: how much of the sky a group sees through the rest of the crown
  const occ = new Map(), vk = (x, y, z) => `${x},${y},${z}`, VS = cell;
  for (const q of G0) occ.set(vk(Math.floor(q.ctr.x / VS), Math.floor(q.ctr.y / VS), Math.floor(q.ctr.z / VS)), (occ.get(vk(Math.floor(q.ctr.x / VS), Math.floor(q.ctr.y / VS), Math.floor(q.ctr.z / VS))) || 0) + q.area / (VS * VS));
  const dirs = []; for (let i = 0; i < 24; i++) { const y = 0.15 + 0.85 * ((i + 0.5) / 24), r = Math.sqrt(1 - y * y), a = i * 2.39996; dirs.push(new THREE.Vector3(Math.cos(a) * r, y, Math.sin(a) * r)); }
  const shade = (p) => {
    let seen = 0;
    for (const d of dirs) { let t = 1; for (let s = 1; s < 14; s++) { const q = p.clone().addScaledVector(d, s * VS * 0.8); t *= Math.exp(-0.55 * (occ.get(vk(Math.floor(q.x / VS), Math.floor(q.y / VS), Math.floor(q.z / VS))) || 0)); if (t < 0.02) break; } seen += t * d.y; }
    return seen / dirs.reduce((s, d) => s + d.y, 0);
  };
  const crownR = Math.max(crown.r[0], crown.r[2]);
  function cards(G, grow, seed) {
    const pos = [], nrm = [], tan = [], uv = [], colr = [], idx = [];
    G.forEach((q, i) => {
      const h = hash(i * 1.37 + seed), tile = Math.floor(hash(i * 3.1 + seed * 7) * T) % T, spin = h * Math.PI * 2;
      const t = q.a1.clone().multiplyScalar(Math.cos(spin)).addScaledVector(q.a2, Math.sin(spin)), b = new THREE.Vector3().crossVectors(q.n, t);
      const half = q.half * grow * (0.95 + 0.15 * hash(i + seed * 3));
      const sh = shade(q.ctr), dx = q.ctr.x - crown.c[0], dz = q.ctr.z - crown.c[2];
      const sway = Math.min(1, Math.hypot(dx, dz) / crownR * 0.7 + Math.max(0, q.ctr.y - crown.base) / (crown.top - crown.base) * 0.5), phase = hash(i * 7.7 + seed);
      const u0 = (tile % tiles) / tiles, v0 = Math.floor(tile / tiles) / tiles, du = 1 / tiles;
      const base = pos.length / 3;
      for (const [su, sv] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
        const p = q.ctr.clone().addScaledVector(t, su * half).addScaledVector(b, sv * half);
        pos.push(p.x, p.y, p.z); nrm.push(q.n.x, q.n.y, q.n.z); tan.push(t.x, t.y, t.z, 1);
        uv.push(u0 + (su + 1) / 2 * du, v0 + (sv + 1) / 2 * du); colr.push(sh, sway, phase, 1);
      }
      idx.push(base, base + 1, base + 2, base, base + 2, base + 3);
    });
    const gg = new THREE.BufferGeometry();
    gg.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); gg.setAttribute("normal", new THREE.Float32BufferAttribute(nrm, 3));
    gg.setAttribute("tangent", new THREE.Float32BufferAttribute(tan, 4)); gg.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
    gg.setAttribute("color", new THREE.Float32BufferAttribute(colr, 4)); gg.setIndex(idx);
    return gg;
  }
  const exp = new GLTFExporter();
  const glb = async (gg, name) => b64(await exp.parseAsync(new THREE.Mesh(gg, new THREE.MeshStandardMaterial({ name })), { binary: true }));
  const c0 = cards(G0, 1.3, 1), c1 = cards(G1, 1.45, 2);
  return {
    files: { "-leaves0.glb": await glb(c0, "leaves"), "-leaves1.glb": await glb(c1, "leaves"), "-leaf.png": png(col, true), "-leaf-n.png": png(nor, false) },
    crown, info: { leaves: nl, tris: nt, cards0: G0.length, cards1: G1.length, sprays: pick.length, medHalf: medH },
  };
}
