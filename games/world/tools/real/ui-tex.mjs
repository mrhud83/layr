// Make the corner sheet's surface pictures (art/real/ui): hammered iron, aged parchment, tooled
// leather and the oak boards of the war table. Iron, parchment and leather are drawn here from
// seeded noise, so they are the same on every run; the oak is Poly Haven's wood_shutter (CC0,
// already in art/real/tex) turned to lie across the board and darkened.
//   node tools/real/ui-tex.mjs
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "../..");
const out = path.join(root, "art/real/ui");
fs.mkdirSync(out, { recursive: true });

let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

/// Value noise that wraps every `p` cells, so pictures tile.
function noise(p) {
  const g = Array.from({ length: p * p }, rnd);
  const at = (x, y) => g[((y % p) + p) % p * p + ((x % p) + p) % p];
  const s = (t) => t * t * (3 - 2 * t);
  return (x, y) => {
    const xi = Math.floor(x), yi = Math.floor(y), fx = s(x - xi), fy = s(y - yi);
    const a = at(xi, yi), b = at(xi + 1, yi), c = at(xi, yi + 1), d = at(xi + 1, yi + 1);
    return a + (b - a) * fx + (c - a) * fy + (a - b - c + d) * fx * fy;
  };
}
/// Fractal noise over a square of side n that tiles: octaves from `p0` cells up.
function fbm(n, p0, oct, gain = 0.5) {
  const ns = Array.from({ length: oct }, (_, i) => noise(p0 << i));
  return (x, y) => { let v = 0, a = 1, t = 0; for (let i = 0; i < oct; i++) { const p = p0 << i; v += a * ns[i](x / n * p, y / n * p); t += a; a *= gain; } return v / t; };
}
const clamp = (v) => Math.max(0, Math.min(255, Math.round(v)));
async function save(name, n, px, q = 82) {
  await sharp(Buffer.from(px), { raw: { width: n, height: n, channels: 3 } }).webp({ quality: q }).toFile(path.join(out, name));
}

// Hammered iron: a height field of overlapping peen dents, lit from the upper left, with grime.
{
  const n = 256, h = new Float32Array(n * n);
  for (let k = 0; k < 200; k++) {
    const cx = rnd() * n, cy = rnd() * n, r = 12 + rnd() * 16, d = 0.4 + rnd() * 0.6;
    for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) {
      const q = 1 - (x * x + y * y) / (r * r); if (q <= 0) continue;
      const X = ((Math.floor(cx + x) % n) + n) % n, Y = ((Math.floor(cy + y) % n) + n) % n;
      h[Y * n + X] -= d * q * q * r * 0.12;
    }
  }
  const grime = fbm(n, 4, 5), fine = fbm(n, 64, 2), px = new Uint8Array(n * n * 3);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const H = (X, Y) => h[((Y + n) % n) * n + ((X + n) % n)];
    const dx = H(x + 1, y) - H(x - 1, y), dy = H(x, y + 1) - H(x, y - 1);
    const lit = Math.max(-1, Math.min(1, (-dx - dy) * 0.55));
    const g = grime(x, y), f = fine(x, y);
    const base = 60 + lit * 26 + (f - 0.5) * 8 - Math.max(0, 0.5 - g) * 40;
    const rust = Math.max(0, g - 0.66) * 120;
    const i = (y * n + x) * 3;
    px[i] = clamp(base + rust * 0.9); px[i + 1] = clamp(base + 2 + rust * 0.45); px[i + 2] = clamp(base + 7 - rust * 0.1);
  }
  // a few bright scratches
  for (let k = 0; k < 10; k++) {
    let x = rnd() * n, y = rnd() * n; const a = rnd() * Math.PI, len = 8 + rnd() * 30;
    for (let t = 0; t < len; t++) { const i = ((Math.floor(y + n) % n) * n + (Math.floor(x + n) % n)) * 3; for (let c = 0; c < 3; c++) px[i + c] = clamp(px[i + c] + 14); x += Math.cos(a); y += Math.sin(a); }
  }
  await save("iron.webp", n, px);
}

// Parchment: warm calfskin with cloudy stains and fibres.
{
  const n = 256, cloud = fbm(n, 3, 6, 0.55), fib = fbm(n, 32, 3), px = new Uint8Array(n * n * 3);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const c = cloud(x, y), f = fib(x, (y * 0.25) % n);
    const v = 0.86 + (c - 0.5) * 0.32 + (f - 0.5) * 0.08;
    const i = (y * n + x) * 3;
    px[i] = clamp(236 * v); px[i + 1] = clamp(214 * v - (0.55 - c) * 18); px[i + 2] = clamp(168 * v - (0.55 - c) * 30);
  }
  await save("parch.webp", n, px);
}

// Tooled leather: oxblood hide with a pebbled grain.
{
  const n = 256, grain = fbm(n, 64, 2), big = fbm(n, 2, 5), px = new Uint8Array(n * n * 3);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const g = grain(x, y), b = big(x, y), dx = grain(x + 1, y) - g, dy = grain(x, y + 1) - g;
    const v = 0.66 + (b - 0.5) * 0.55 + (-dx - dy) * 1.1 + (g - 0.5) * 0.12;
    const i = (y * n + x) * 3;
    px[i] = clamp(104 * v); px[i + 1] = clamp(44 * v); px[i + 2] = clamp(30 * v);
  }
  await save("leather.webp", n, px);
}

// Oak boards: the shutter photograph turned across, deepened and warmed.
await sharp(path.join(root, "art/real/tex/shutter-c.webp")).rotate(90).modulate({ brightness: 0.62, saturation: 0.9 }).linear(1.12, -10)
  .webp({ quality: 78 }).toFile(path.join(out, "oak.webp"));

for (const f of fs.readdirSync(out).filter((f) => f.endsWith(".webp"))) console.log(f, fs.statSync(path.join(out, f)).size);
