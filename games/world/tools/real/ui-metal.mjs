// Bake the corner panel's metal (art/real/ui/metal.webp): blackened, brushed steel that tiles.
// A height field (fine horizontal brushing, soft forge mottling, a few scratches and pits) is lit
// from the upper left; patina darkens the low, mottled parts. Seeded, so every run is the same.
//   node tools/real/ui-metal.mjs
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "../..");
const out = path.join(root, "art/real/ui");
fs.mkdirSync(out, { recursive: true });

const N = 384;
let seed = 11;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

/// Value noise over a tile with `px` cells across and `py` down (wrapping), sampled in pixels.
function noise(px, py) {
  const g = Array.from({ length: px * py }, rnd);
  const at = (x, y) => g[(((y % py) + py) % py) * px + (((x % px) + px) % px)];
  const s = (t) => t * t * (3 - 2 * t);
  return (X, Y) => {
    const x = (X / N) * px, y = (Y / N) * py, xi = Math.floor(x), yi = Math.floor(y), fx = s(x - xi), fy = s(y - yi);
    const a = at(xi, yi), b = at(xi + 1, yi), c = at(xi, yi + 1), d = at(xi + 1, yi + 1);
    return a + (b - a) * fx + (c - a) * fy + (a - b - c + d) * fx * fy;
  };
}
const fbm = (p, oct) => { const ns = Array.from({ length: oct }, (_, i) => noise(p << i, p << i)); return (x, y) => { let v = 0, a = 1, t = 0; ns.forEach((n) => { v += a * n(x, y); t += a; a *= 0.5; }); return v / t; }; };

// brushing: long along x, fine across y
const brush = [noise(3, 192), noise(6, 384), noise(2, 96), noise(24, 384)];
const mottle = fbm(3, 5), patina = fbm(5, 4);
const h = new Float32Array(N * N), mot = new Float32Array(N * N);
for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
  const b = brush[0](x, y) * 0.5 + brush[1](x, y) * 0.35 + brush[2](x, y) * 0.15;
  const m = mottle(x, y);
  mot[y * N + x] = m;
  h[y * N + x] = b * 0.9 + m * 2.2;
}
// pits
for (let k = 0; k < 70; k++) {
  const cx = rnd() * N, cy = rnd() * N, r = 0.8 + rnd() * 1.8;
  for (let y = -3; y <= 3; y++) for (let x = -3; x <= 3; x++) {
    const q = 1 - (x * x + y * y) / (r * r); if (q <= 0) continue;
    const i = (((Math.floor(cy + y) % N) + N) % N) * N + (((Math.floor(cx + x) % N) + N) % N);
    h[i] -= q * 1.6;
  }
}
// scratches: thin cuts, mostly near the brushing direction
const scr = new Float32Array(N * N);
for (let k = 0; k < 14; k++) {
  let x = rnd() * N, y = rnd() * N; const a = (rnd() - 0.5) * 0.9 + (rnd() < 0.3 ? 1.2 : 0), len = 20 + rnd() * 90, d = 0.25 + rnd() * 0.5;
  for (let t = 0; t < len; t++) { const i = (((Math.floor(y) % N) + N) % N) * N + (((Math.floor(x) % N) + N) % N); scr[i] = Math.max(scr[i], d * Math.sin((t / len) * Math.PI)); x += Math.cos(a); y += Math.sin(a); }
}
for (let i = 0; i < N * N; i++) h[i] -= scr[i] * 1.2;

const px = new Uint8Array(N * N * 3);
const H = (x, y) => h[(((y % N) + N) % N) * N + (((x % N) + N) % N)];
const L = [-0.55, -0.6, 0.58]; const ll = Math.hypot(...L); L.forEach((v, i) => (L[i] = v / ll));
for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
  const dx = (H(x + 1, y) - H(x - 1, y)) * 0.9, dy = (H(x, y + 1) - H(x, y - 1)) * 0.9;
  let nx = -dx, ny = -dy, nz = 1; const nl = Math.hypot(nx, ny, nz); nx /= nl; ny /= nl; nz /= nl;
  const diff = Math.max(0, nx * L[0] + ny * L[1] + nz * L[2]);
  const hx = L[0], hy = L[1], hz = L[2] + 1, hl = Math.hypot(hx, hy, hz);
  const spec = Math.pow(Math.max(0, (nx * hx + ny * hy + nz * hz) / hl), 24);
  const i = y * N + x, m = mot[i], p = patina(x, y);
  const base = 21 + (m - 0.5) * 18 + (brush[1](x, y) - 0.5) * 8 + (brush[3](x, y) - 0.5) * 6;
  const lit = base * (0.55 + diff * 0.6) + spec * 22 + scr[i] * 18;
  const warm = Math.max(0, 0.5 - p) * 14; // patina: browner, darker
  const j = i * 3;
  px[j] = Math.round(Math.min(255, Math.max(0, lit + warm * 0.25)));
  px[j + 1] = Math.round(Math.min(255, Math.max(0, lit + 1 - warm * 0.15)));
  px[j + 2] = Math.round(Math.min(255, Math.max(0, lit + 4 - warm * 0.6)));
}
await sharp(Buffer.from(px), { raw: { width: N, height: N, channels: 3 } }).webp({ quality: 90 }).toFile(path.join(out, "metal.webp"));
console.log("metal.webp", fs.statSync(path.join(out, "metal.webp")).size);
