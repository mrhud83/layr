// Pack Poly Haven texture sets (colour, surface direction, AO/roughness/metal) as small WebP
// pictures for the page: <out>/<name>-c.webp, -n.webp, -a.webp (AO, roughness, and in the
// third channel the height when asked for, else metal). Sizes are chosen per set: phones see a street from 15-60 m, where 512 pixels across
// a 2 m tile is already finer than the screen.
//   node tools/real/pack-tex.mjs <src-dir-with-diff/nor/arm/disp.jpg> <out-dir> <name> [size] [height]
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";
const [src, out, name, size = "512", height] = process.argv.slice(2);
fs.mkdirSync(out, { recursive: true });
const s = +size;
// colour at full size; surface direction at most 512; AO/roughness/height at half: at 15-60 m
// the eye reads colour first, and this keeps the corner's pictures inside a phone's memory
for (const [f, k, q, px] of [["diff", "c", 84, s], ["nor", "n", 90, Math.min(s, 512)]]) {
  const file = path.join(src, `${f}.jpg`);
  if (fs.existsSync(file)) await sharp(file).resize(px, px).webp({ quality: q }).toFile(path.join(out, `${name}-${k}.webp`));
}
// the ground needs height for blending, the walls and roofs need no metal: one picture serves both
{
  const s2 = Math.max(128, s / 2);
  const arm = await sharp(path.join(src, "arm.jpg")).resize(s2, s2).removeAlpha().raw().toBuffer();
  const disp = height && fs.existsSync(path.join(src, "disp.jpg")) ? await sharp(path.join(src, "disp.jpg")).resize(s2, s2).greyscale().raw().toBuffer() : null;
  if (disp) for (let i = 0; i < s2 * s2; i++) arm[3 * i + 2] = disp[i];
  await sharp(arm, { raw: { width: s2, height: s2, channels: 3 } }).webp({ quality: 85 }).toFile(path.join(out, `${name}-a.webp`));
}
for (const f of fs.readdirSync(out).filter((f) => f.startsWith(name + "-"))) console.log(f, (fs.statSync(path.join(out, f)).size / 1024).toFixed(0), "KB");
