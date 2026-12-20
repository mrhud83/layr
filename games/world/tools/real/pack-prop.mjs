// Pack one prop cut by blender-prop.py for the page: the geometry with positions kept and the
// normals quantised, plus its Poly Haven pictures as small WebP (<name>-c/-n/-a.webp). Props
// are seen from 15 m and more, where 256 pixels across a barrel is already finer than the screen.
//   node tools/real/pack-prop.mjs <in.glb> <dir-with-textures> <texture-prefix> <out-dir> <name> [size]
import { NodeIO } from "@gltf-transform/core";
import { prune, dedup, quantize, weld } from "@gltf-transform/functions";
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";
const [src, texDir, prefix, out, name, size = "256"] = process.argv.slice(2);
fs.mkdirSync(out, { recursive: true });
const io = new NodeIO();
const doc = await io.read(src);
await doc.transform(weld(), prune({ keepAttributes: true }), dedup(), quantize({ pattern: /^(NORMAL)$/, quantizeNormal: 10 }));
await io.write(path.join(out, `${name}.glb`), doc);
const files = fs.readdirSync(texDir).filter((f) => f.startsWith(prefix));
for (const [tag, k] of [["_diff_", "c"], ["_nor_gl_", "n"], ["_arm_", "a"]]) {
  const f = files.find((x) => x.includes(tag));
  if (f) await sharp(path.join(texDir, f)).resize(+size, +size).webp({ quality: 85 }).toFile(path.join(out, `${name}-${k}.webp`));
}
for (const f of fs.readdirSync(out).filter((f) => f.startsWith(name))) console.log(f, (fs.statSync(path.join(out, f)).size / 1024).toFixed(0), "KB");
