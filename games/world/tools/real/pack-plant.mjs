// Pack one plant cut by blender-prop.py: geometry as for props, and its Poly Haven colour with
// the cut-out (alpha) picture joined into one WebP with transparency (<name>-c.webp), plus the
// surface direction (<name>-n.webp).
//   node tools/real/pack-plant.mjs <in.glb> <dir-with-textures> <texture-prefix> <out-dir> <name> [size]
import { NodeIO } from "@gltf-transform/core";
import { prune, dedup, quantize, weld } from "@gltf-transform/functions";
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";
const [src, texDir, prefix, out, name, size = "512"] = process.argv.slice(2);
fs.mkdirSync(out, { recursive: true });
const s = +size;
if (src !== "-") {
  const io = new NodeIO(), doc = await io.read(src);
  await doc.transform(weld(), prune({ keepAttributes: true }), dedup(), quantize({ pattern: /^(NORMAL)$/, quantizeNormal: 10 }));
  await io.write(path.join(out, `${name}.glb`), doc);
}
const files = fs.readdirSync(texDir).filter((f) => f.startsWith(prefix));
const pick = (tag) => path.join(texDir, files.find((x) => x.includes(tag)));
const rgb = await sharp(pick("_diff_")).resize(s, s).removeAlpha().raw().toBuffer();
const al = await sharp(pick("_alpha_")).resize(s, s).greyscale().raw().toBuffer();
const rgba = Buffer.alloc(s * s * 4);
for (let i = 0; i < s * s; i++) { rgba[4 * i] = rgb[3 * i]; rgba[4 * i + 1] = rgb[3 * i + 1]; rgba[4 * i + 2] = rgb[3 * i + 2]; rgba[4 * i + 3] = al[i]; }
await sharp(rgba, { raw: { width: s, height: s, channels: 4 } }).webp({ quality: 88, alphaQuality: 100 }).toFile(path.join(out, `${name}-c.webp`));
await sharp(pick("_nor_gl_")).resize(Math.min(s, 256), Math.min(s, 256)).webp({ quality: 88 }).toFile(path.join(out, `${name}-n.webp`));
for (const f of fs.readdirSync(out).filter((f) => f.startsWith(name))) console.log(f, (fs.statSync(path.join(out, f)).size / 1024).toFixed(0), "KB");
