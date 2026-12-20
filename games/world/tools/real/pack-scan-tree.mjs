// Pack a scanned tree (Poly Haven glTF: trunk, branches and every real leaf as its own small
// alpha-cut mesh) for the corner as a near tree that keeps the real tree's structure.
//   node tools/real/pack-scan-tree.mjs <tree.gltf> <out-dir> <name> [fronds=30000] [seed=1] [bark-dir] [wood-triangles=16000]
// (bark-dir: a tiling CC0 bark texture as diff.jpg, nor.jpg, arm.jpg; the scan's own bark is an
// atlas of patches whose seams do not survive simplifying, so the page wraps the wood in this one
// by projection instead of by the scan's texture coordinates)
// (meshoptimizer is loaded from $MESHOPT if set, else the "meshoptimizer" package.)
//
// - Wood: trunk and branches kept as scanned, simplified to a few thousand triangles; twigs that
//   leaves would hide anyway are left out. Written to <name>-wood.glb (meshes "trunk", "branch",
//   and "trunk1", "branch1": a sixth as many triangles for the middle distance; "trunk2",
//   "branch2": a thirtieth, only the big limbs, for the far trees).
// - Leaves: every leaf (a connected piece of the leaf mesh) is fitted with the flat quad that best
//   maps its own picture onto it (a least-squares affine map from texture space to space), so a
//   quad stands exactly where the real leaf stands, at its real size and turn, showing that leaf.
//   A random subset of <fronds> leaves is kept. For each kept leaf the light reaching it is worked
//   out by marching a density grid of all the leaves toward the sky (soft shade deep in the
//   crown) and the direction it is most open to (a bent normal: the crown shades as one lumpy
//   volume). Written to <name>-fronds.bin, 32 bytes per leaf, little endian:
//     int16 x3 centre (/ 2048 m), int16 x3 U half axis (/ 8192 m), int16 x3 V half axis,
//     uint16 x4 uv rect (u0 v0 u1 v1, / 65535), uint8 shade, uint8 sway, int8 x3 bent normal, pad
// - Pictures: leaf colour with coverage in alpha, leaf/bark surface directions, bark colour, as WebP.
// - <name>-crown.json: crown centre/radii, height, leaf count.
// SPRAY=<texture dir of another scan> (with SPRAY_GROW, default 1.15): each kept leaf shows one
// of eight broad-leaf sprays made from that scan's single leaves (leaf-spray.mjs) instead of its
// own picture, its quad set to the spray's proportions at the same area (times SPRAY_GROW).
import { NodeIO } from "@gltf-transform/core";
import { ALL_EXTENSIONS } from "@gltf-transform/extensions";
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const [src, out, name, nKeep = "30000", seedArg = "1", barkDir, woodTris = "16000"] = process.argv.slice(2);
const { MeshoptSimplifier } = await import(process.env.MESHOPT || "meshoptimizer");
await MeshoptSimplifier.ready;
fs.mkdirSync(out, { recursive: true });
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);
const doc = await io.read(src);
let seed = +seedArg * 9301 + 49297;
const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };

const prims = {};
for (const m of doc.getRoot().listMeshes()) for (const p of m.listPrimitives()) {
  const n = p.getMaterial().getName();
  prims[/leaves/.test(n) ? "leaves" : /branch/.test(n) ? "branch" : "trunk"] = p;
}
const texOf = (p, slot) => p.getMaterial()[slot]()?.getImage();
const parts = (p) => {
  const P = p.getAttribute("POSITION").getArray(), UV = p.getAttribute("TEXCOORD_0").getArray(), I = p.getIndices().getArray(), n = P.length / 3;
  const par = new Int32Array(n); for (let i = 0; i < n; i++) par[i] = i;
  const f = (x) => { while (par[x] !== x) { par[x] = par[par[x]]; x = par[x]; } return x; };
  for (let t = 0; t < I.length; t += 3) { const a = f(I[t]); par[f(I[t + 1])] = a; par[f(I[t + 2])] = a; }
  const id = new Map(), comp = new Int32Array(n);
  for (let i = 0; i < n; i++) { const r = f(i); if (!id.has(r)) id.set(r, id.size); comp[i] = id.get(r); }
  return { P, UV, I, n, comp, count: id.size };
};

// ---------------- leaves ----------------
const L = parts(prims.leaves);
const acc = Array.from({ length: L.count }, () => new Float64Array(16));   // n, su, sv, suu, suv, svv, sx,sy,sz, sux,suy,suz, svx,svy,svz, -
const ub = Array.from({ length: L.count }, () => [1, 1, 0, 0]);
for (let i = 0; i < L.n; i++) {
  const a = acc[L.comp[i]], u = L.UV[i * 2], v = L.UV[i * 2 + 1], x = L.P[i * 3], y = L.P[i * 3 + 1], z = L.P[i * 3 + 2];
  a[0]++; a[1] += u; a[2] += v; a[3] += u * u; a[4] += u * v; a[5] += v * v;
  a[6] += x; a[7] += y; a[8] += z; a[9] += u * x; a[10] += u * y; a[11] += u * z; a[12] += v * x; a[13] += v * y; a[14] += v * z;
  const b = ub[L.comp[i]]; b[0] = Math.min(b[0], u); b[1] = Math.min(b[1], v); b[2] = Math.max(b[2], u); b[3] = Math.max(b[3], v);
}
const leaves = [];
for (let c = 0; c < L.count; c++) {
  const a = acc[c], n = a[0]; if (n < 3) continue;
  const mu = a[1] / n, mv = a[2] / n, cuu = a[3] / n - mu * mu, cuv = a[4] / n - mu * mv, cvv = a[5] / n - mv * mv, det = cuu * cvv - cuv * cuv;
  if (det < 1e-12) continue;
  const cen = [a[6] / n, a[7] / n, a[8] / n], Au = [], Av = [];
  for (let k = 0; k < 3; k++) {
    const cu = a[9 + k] / n - mu * cen[k], cv = a[12 + k] / n - mv * cen[k];
    Au.push((cvv * cu - cuv * cv) / det); Av.push((cuu * cv - cuv * cu) / det);
  }
  const b = ub[c], uc = (b[0] + b[2]) / 2, vc = (b[1] + b[3]) / 2, hu = (b[2] - b[0]) / 2 * 1.04, hv = (b[3] - b[1]) / 2 * 1.04;
  const C = cen.map((x, k) => x + Au[k] * (uc - mu) + Av[k] * (vc - mv)), U = Au.map((x) => x * hu), V = Av.map((x) => x * hv);
  const lu = Math.hypot(...U), lv = Math.hypot(...V);
  if (!(lu > 0.01 && lv > 0.005 && lu < 3 && lv < 3)) continue;
  leaves.push({ C, U, V, uv: [uc - hu, vc - hv, uc + hu, vc + hv], area: lu * lv * 4 });
}
console.log("leaves fitted", leaves.length, "of", L.count);
// crown box
const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9];
for (const l of leaves) for (let k = 0; k < 3; k++) { lo[k] = Math.min(lo[k], l.C[k]); hi[k] = Math.max(hi[k], l.C[k]); }
// density grid of leaf area (all leaves), for the light reaching each kept leaf
const G = 0.45, gx = Math.ceil((hi[0] - lo[0]) / G) + 3, gy = Math.ceil((hi[1] - lo[1]) / G) + 3, gz = Math.ceil((hi[2] - lo[2]) / G) + 3;
const dens = new Float32Array(gx * gy * gz);
const cell = (x, y, z) => { const i = Math.floor((x - lo[0]) / G) + 1, j = Math.floor((y - lo[1]) / G) + 1, k = Math.floor((z - lo[2]) / G) + 1; return i < 0 || j < 0 || k < 0 || i >= gx || j >= gy || k >= gz ? -1 : i + gx * (j + gy * k); };
for (const l of leaves) { const c = cell(...l.C); if (c >= 0) dens[c] += l.area * 0.55; }
const dirs = [];
for (let i = 0; i < 24; i++) {   // directions over the sphere, more of them toward the sky
  const y = 1 - (i + 0.5) / 24 * 1.6, r = Math.sqrt(Math.max(0, 1 - y * y)), a = i * 2.39996;
  dirs.push([Math.cos(a) * r, y, Math.sin(a) * r, y > 0 ? 1 : 0.35]);
}
const keep = leaves.map((l) => [rnd(), l]).sort((a, b) => a[0] - b[0]).slice(0, +nKeep).map((x) => x[1]);
const cx = (lo[0] + hi[0]) / 2, cz = (lo[2] + hi[2]) / 2, rxz = Math.max(hi[0] - lo[0], hi[2] - lo[2]) / 2;
for (const l of keep) {
  let vis = 0, wsum = 0; const bn = [0, 0, 0];
  for (const d of dirs) {
    let tau = 0;
    for (let s = 1; s <= 14; s++) { const t = s * G * 0.9, c = cell(l.C[0] + d[0] * t, l.C[1] + d[1] * t, l.C[2] + d[2] * t); if (c < 0) break; tau += dens[c] / (G * G * G) * G * 0.9 * 0.5; }
    const tr = Math.exp(-tau);
    vis += tr * d[3]; wsum += d[3]; for (let k = 0; k < 3; k++) bn[k] += d[k] * tr;
  }
  const bl = Math.hypot(...bn) || 1;
  l.shade = Math.min(1, vis / wsum * 1.6); l.bn = bn.map((x) => x / bl);
  l.sway = Math.min(1, Math.hypot(l.C[0] - cx, l.C[2] - cz) / rxz);
}
let spray = null;
if (process.env.SPRAY) {
  spray = await (await import("./leaf-spray.mjs")).makeSprays(process.env.SPRAY);
  let s2 = 4242; const r2 = () => { s2 = (s2 * 1664525 + 1013904223) >>> 0; return s2 / 4294967296; };
  const g = +(process.env.SPRAY_GROW || 1.15);
  for (const l of keep) {
    const lu = Math.hypot(...l.U), lv = Math.hypot(...l.V), f = Math.sqrt(spray.aspect * lv / lu);
    l.U = l.U.map((x) => x * f * g); l.V = l.V.map((x) => x / f * g);
    const r = spray.rects[Math.floor(r2() * spray.rects.length)];
    l.uv = r2() < 0.5 ? [...r] : [r[2], r[1], r[0], r[3]];   // half of them the other way along the twig
  }
}
const buf = Buffer.alloc(keep.length * 32);
const i16 = (v, s) => Math.max(-32767, Math.min(32767, Math.round(v * s)));
keep.forEach((l, i) => {
  const o = i * 32;
  for (let k = 0; k < 3; k++) { buf.writeInt16LE(i16(l.C[k], 2048), o + k * 2); buf.writeInt16LE(i16(l.U[k], 8192), o + 6 + k * 2); buf.writeInt16LE(i16(l.V[k], 8192), o + 12 + k * 2); }
  for (let k = 0; k < 4; k++) buf.writeUInt16LE(Math.round(Math.max(0, Math.min(1, l.uv[k])) * 65535), o + 18 + k * 2);
  buf.writeUInt8(Math.round(l.shade * 255), o + 26); buf.writeUInt8(Math.round(l.sway * 255), o + 27);
  for (let k = 0; k < 3; k++) buf.writeInt8(Math.round(l.bn[k] * 127), o + 28 + k);
});
fs.writeFileSync(path.join(out, `${name}-fronds.bin`), buf);
const shades = keep.map((l) => l.shade).sort((a, b) => a - b);
console.log("kept", keep.length, "shade p10/50/90", shades[keep.length * 0.1 | 0].toFixed(2), shades[keep.length >> 1].toFixed(2), shades[keep.length * 0.9 | 0].toFixed(2));

// ---------------- wood ----------------
function simplify(p, target, minLen) {
  const W = parts(p), N = p.getAttribute("NORMAL").getArray();
  // leave out pieces shorter than minLen (twigs under the leaves)
  const blo = Array.from({ length: W.count }, () => [1e9, 1e9, 1e9, -1e9, -1e9, -1e9]);
  for (let i = 0; i < W.n; i++) { const b = blo[W.comp[i]]; for (let k = 0; k < 3; k++) { b[k] = Math.min(b[k], W.P[i * 3 + k]); b[3 + k] = Math.max(b[3 + k], W.P[i * 3 + k]); } }
  const big = blo.map((b) => Math.hypot(b[3] - b[0], b[4] - b[1], b[5] - b[2]) >= minLen);
  const I0 = []; for (let t = 0; t < W.I.length; t += 3) if (big[W.comp[W.I[t]]]) I0.push(W.I[t], W.I[t + 1], W.I[t + 2]);
  // weld by position so the simplifier sees one surface across texture seams' twins
  const [ix] = MeshoptSimplifier.simplify(new Uint32Array(I0), W.P, 3, Math.min(I0.length, target * 3), 0.05, ["Permissive", "Prune"]);
  // compact
  const map = new Map(), P = [], NN = [], UV = [], I = [];
  for (const v of ix) { if (!map.has(v)) { map.set(v, P.length / 3); P.push(W.P[v * 3], W.P[v * 3 + 1], W.P[v * 3 + 2]); NN.push(N[v * 3], N[v * 3 + 1], N[v * 3 + 2]); UV.push(W.UV[v * 2], W.UV[v * 2 + 1]); } I.push(map.get(v)); }
  console.log(p.getMaterial().getName(), "pieces kept", big.filter(Boolean).length, "/", W.count, "tris", W.I.length / 3, "->", I.length / 3);
  return { P, NN, UV, I };
}
// near wood, and a far one (a sixth of the triangles, only the bigger limbs) for the middle distance
const wood = { trunk: simplify(prims.trunk, Math.round(woodTris * 0.44), 0), branch: simplify(prims.branch, Math.round(woodTris * 0.56), hi[1] * 0.06),
  trunk1: simplify(prims.trunk, Math.round(woodTris * 0.09), 0), branch1: simplify(prims.branch, Math.round(woodTris * 0.08), hi[1] * 0.14),
  trunk2: simplify(prims.trunk, Math.round(woodTris * 0.02), 0), branch2: simplify(prims.branch, Math.round(woodTris * 0.015), hi[1] * 0.2) };
const od = new (await import("@gltf-transform/core")).Document();
const ob = od.createBuffer(), sc = od.createScene();
for (const [k, w] of Object.entries(wood)) {
  if (!w.I.length) continue;   // (a far level may keep no branch at all)
  const pr = od.createPrimitive()
    .setAttribute("POSITION", od.createAccessor().setType("VEC3").setArray(new Float32Array(w.P)).setBuffer(ob))
    .setAttribute("NORMAL", od.createAccessor().setType("VEC3").setArray(new Float32Array(w.NN)).setBuffer(ob))
    .setAttribute("TEXCOORD_0", od.createAccessor().setType("VEC2").setArray(new Float32Array(w.UV)).setBuffer(ob))
    .setIndices(od.createAccessor().setType("SCALAR").setArray(new Uint32Array(w.I)).setBuffer(ob))
    .setMaterial(od.createMaterial(k.replace(/[12]$/, "")));
  sc.addChild(od.createNode(k).setMesh(od.createMesh(k).addPrimitive(pr)));
}
// kept as plain floats: the page bends nothing, and fifteen thousand triangles stay small
await io.write(path.join(out, `${name}-wood.glb`), od);

// ---------------- pictures ----------------
if (spray) {
  await sharp(spray.rgba, { raw: { width: spray.S, height: spray.S, channels: 4 } }).webp({ quality: 86, alphaQuality: 92 }).toFile(path.join(out, `${name}-leaf.webp`));
  await sharp(spray.nrm, { raw: { width: spray.S, height: spray.S, channels: 3 } }).resize(512, 512).webp({ quality: 85 }).toFile(path.join(out, `${name}-leaf-n.webp`));
}
const leafRGB = sharp(Buffer.from(texOf(prims.leaves, "getBaseColorTexture")));
const alphaFile = src.replace(/[^/]+$/, `textures/${path.basename(src).replace(/_1k\.gltf$/, "")}_leaves_alpha_1k.jpg`);
const alpha = fs.existsSync(alphaFile) ? await sharp(alphaFile).greyscale().resize(1024, 1024).raw().toBuffer() : null;
const rgb = await leafRGB.resize(1024, 1024).removeAlpha().raw().toBuffer();
const rgba = Buffer.alloc(1024 * 1024 * 4);
for (let i = 0; i < 1024 * 1024; i++) { rgba[i * 4] = rgb[i * 3]; rgba[i * 4 + 1] = rgb[i * 3 + 1]; rgba[i * 4 + 2] = rgb[i * 3 + 2]; rgba[i * 4 + 3] = alpha ? alpha[i] : 255; }
if (!spray) {
  await sharp(rgba, { raw: { width: 1024, height: 1024, channels: 4 } }).webp({ quality: 86, alphaQuality: 92 }).toFile(path.join(out, `${name}-leaf.webp`));
  await sharp(Buffer.from(texOf(prims.leaves, "getNormalTexture"))).resize(512, 512).webp({ quality: 85 }).toFile(path.join(out, `${name}-leaf-n.webp`));
}
if (barkDir) {
  // bark colour with its own crevice shade (ambient occlusion) worked in, and its surface directions
  const S = 1024, d = await sharp(path.join(barkDir, "diff.jpg")).resize(S, S).removeAlpha().raw().toBuffer(), ao = await sharp(path.join(barkDir, "arm.jpg")).resize(S, S).removeAlpha().raw().toBuffer();
  for (let i = 0; i < S * S; i++) { const k = 0.35 + 0.65 * ao[i * 3] / 255; for (let c = 0; c < 3; c++) d[i * 3 + c] = Math.round(d[i * 3 + c] * k); }
  await sharp(d, { raw: { width: S, height: S, channels: 3 } }).webp({ quality: 84 }).toFile(path.join(out, `${name}-bark.webp`));
  await sharp(path.join(barkDir, "nor.jpg")).resize(512, 512).webp({ quality: 86 }).toFile(path.join(out, `${name}-bark-n.webp`));
}
const crown = { c: [cx, (lo[1] + hi[1]) / 2, cz], r: [(hi[0] - lo[0]) / 2, (hi[1] - lo[1]) / 2, (hi[2] - lo[2]) / 2], top: hi[1], base: lo[1], fronds: keep.length };
fs.writeFileSync(path.join(out, `${name}-crown.json`), JSON.stringify(crown));
for (const f of fs.readdirSync(out).filter((f) => f.startsWith(name + "-"))) console.log(f, (fs.statSync(path.join(out, f)).size / 1024).toFixed(0), "KB");
