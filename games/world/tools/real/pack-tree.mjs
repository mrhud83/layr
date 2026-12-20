// Pack one baked tree for the page: one small .glb with four meshes (wood0, wood1, leaves0,
// leaves1: near and far detail), the bark pictures and the leaf-card pictures as WebP beside it.
// Pictures are kept out of the .glb so the page loads them as plain images under a strict
// content policy (no blob: addresses).
//   node tools/real/pack-tree.mjs <bake-dir> <name> <out-dir> [bark-size]
import { NodeIO } from "@gltf-transform/core";
import { ALL_EXTENSIONS } from "@gltf-transform/extensions";
import { quantize, prune, dedup, weld } from "@gltf-transform/functions";
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const [dir, name, out, barkSize = "512"] = process.argv.slice(2);
fs.mkdirSync(out, { recursive: true });
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);
const doc = await io.read(path.join(dir, `${name}-wood0.glb`));
const root = doc.getRoot(), scene = root.listScenes()[0];
// bark pictures out to files (named by the material: trunk or branches)
for (const mat of root.listMaterials()) {
  const kind = /branch/i.test(mat.getName()) ? "branch" : "trunk";
  for (const [slot, tex] of [["", mat.getBaseColorTexture()], ["-n", mat.getNormalTexture()]]) {
    if (!tex) continue;
    const size0 = kind === "branch" ? Math.min(256, +barkSize) : +barkSize, size = slot ? Math.max(128, size0 / 2) : size0;   // surface direction at half size
    await sharp(Buffer.from(tex.getImage())).resize(size, size).webp({ quality: 82 }).toFile(path.join(out, `${name}-${kind}${slot}.webp`));
  }
  mat.setName(kind);
}
for (const t of root.listTextures()) t.dispose();
const meshOf = (d) => d.getRoot().listMeshes()[0];
const wood0 = root.listMeshes()[0]; wood0.setName("wood0");
for (const p of wood0.listPrimitives()) for (const a of ["COLOR_0", "COLOR_1"]) { const x = p.getAttribute(a); if (x) p.setAttribute(a, null); }
// bring the other meshes in
async function bring(file, meshName) {
  const other = await io.read(path.join(dir, file));
  const m = meshOf(other);
  const mesh = doc.createMesh(meshName);
  for (const p of m.listPrimitives()) {
    const np = doc.createPrimitive();
    for (const sem of p.listSemantics()) {
      if (/^COLOR_1/.test(sem) || (meshName.startsWith("wood") && sem === "COLOR_0")) continue;
      const a = p.getAttribute(sem), na = doc.createAccessor().setType(a.getType()).setArray(a.getArray().slice()).setNormalized(a.getNormalized());
      np.setAttribute(sem, na);
    }
    const ix = p.getIndices(); np.setIndices(doc.createAccessor().setType("SCALAR").setArray(ix.getArray().slice()));
    const mname = meshName.startsWith("wood") ? (/branch/i.test(p.getMaterial()?.getName() || "") ? "branch" : "trunk") : "leaves";
    let mat = root.listMaterials().find((x) => x.getName() === mname) || doc.createMaterial(mname);
    np.setMaterial(mat);
    mesh.addPrimitive(np);
  }
  scene.addChild(doc.createNode(meshName).setMesh(mesh));
}
await bring(`${name}-wood1.glb`, "wood1");
await bring(`${name}-leaves0.glb`, "leaves0");
await bring(`${name}-leaves1.glb`, "leaves1");
for (const b of root.listBuffers().slice(1)) b.dispose();
for (const acc of root.listAccessors()) acc.setBuffer(root.listBuffers()[0]);
await doc.transform(prune({ keepAttributes: true, keepLeaves: true }), dedup(), quantize({ pattern: /^(NORMAL|TANGENT|COLOR_0)$/, quantizeNormal: 10, quantizeColor: 8 }));
await io.write(path.join(out, `${name}.glb`), doc);
// leaf pictures
await sharp(path.join(dir, `${name}-leaf.png`)).webp({ quality: 85, alphaQuality: 90 }).toFile(path.join(out, `${name}-leaf.webp`));
await sharp(path.join(dir, `${name}-leaf-n.png`)).resize(256, 256).webp({ quality: 85 }).toFile(path.join(out, `${name}-leaf-n.webp`));
fs.copyFileSync(path.join(dir, `${name}-crown.json`), path.join(out, `${name}-crown.json`));
for (const f of fs.readdirSync(out).filter((f) => f.startsWith(name))) console.log(f, (fs.statSync(path.join(out, f)).size / 1024).toFixed(0), "KB");
