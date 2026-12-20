// Pack Poly Haven texture sets (colour, surface direction, AO/roughness/metal) as small WebP
// pictures for the page: <out>/<name>-c.webp, -n.webp, -a.webp (and -h.webp, the height, when
// asked for). Sizes are chosen per set: phones see a street from 15-60 m, where 512 pixels across
// a 2 m tile is already finer than the screen.
//   node tools/real/pack-tex.mjs <src-dir-with-diff/nor/arm/disp.jpg> <out-dir> <name> [size] [height]
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";
const [src, out, name, size = "512", height] = process.argv.slice(2);
fs.mkdirSync(out, { recursive: true });
const s = +size;
const job = [["diff", "c", 84], ["nor", "n", 90], ["arm", "a", 80]];
if (height) job.push(["disp", "h", 85]);
for (const [f, k, q] of job) {
  const file = path.join(src, `${f}.jpg`);
  if (!fs.existsSync(file)) continue;
  await sharp(file).resize(s, s).webp({ quality: q }).toFile(path.join(out, `${name}-${k}.webp`));
}
for (const f of fs.readdirSync(out).filter((f) => f.startsWith(name + "-"))) console.log(f, (fs.statSync(path.join(out, f)).size / 1024).toFixed(0), "KB");
