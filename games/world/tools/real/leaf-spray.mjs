// Broad-leaf sprays for a scanned tree whose own leaves read wrong for a village tree (the
// jacaranda's fern-like fronds): single leaves cut from another CC0 scan's leaf picture (Poly Haven
// Island Tree 01: whole broad leaves, tip up, stalk down) are set along a thin twig, alternate,
// turned out from it and shrinking toward the tip, eight different sprays on one 1024 picture,
// with their surface directions turned with them. Used by pack-scan-tree.mjs (SPRAY=<leaf dir>):
// every kept frond then shows one of the sprays, at the spray's own proportions.
//   makeSprays(dir, seed) -> { rgba: Buffer 1024x1024x4, nrm: Buffer 1024x1024x3, rects: [[u0, v0, u1, v1]] }
// (rects as glTF texture coordinates: v down from the top of the picture.)
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

export async function makeSprays(dir, seed = 7) {
  let s = seed * 9301 + 49297;
  const rnd = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  const f = (k) => fs.readdirSync(dir).find((n) => n.includes(`leaves_${k}_1k`) && /\.jpg$/.test(n));
  const S0 = 1024;
  const [col, alp, nor] = await Promise.all([f("diff"), f("alpha"), f("nor_gl")].map((n) => sharp(path.join(dir, n)).resize(S0, S0).removeAlpha().raw().toBuffer()));
  // the single leaves: pieces of the coverage
  const lab = new Int32Array(S0 * S0).fill(-1), leaves = [];
  for (let i = 0; i < S0 * S0; i++) {
    if (lab[i] >= 0 || alp[i * 3] < 128) continue;
    const st = [i], id = leaves.length; lab[i] = id; let x0 = 1e9, y0 = 1e9, x1 = -1, y1 = -1, n = 0;
    while (st.length) {
      const p = st.pop(), x = p % S0, y = (p / S0) | 0; n++;
      x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
      for (const q of [p - 1, p + 1, p - S0, p + S0]) if (q >= 0 && q < S0 * S0 && lab[q] < 0 && alp[q * 3] >= 128) { lab[q] = id; st.push(q); }
    }
    leaves.push({ x0, y0, x1, y1, n });
  }
  const good = leaves.filter((l) => l.n > 1500 && l.y1 - l.y0 > (l.x1 - l.x0) * 1.4);
  if (!good.length) throw new Error("no leaves found in " + dir);
  // bilinear sample of a source picture (3 channels) at x, y
  const samp = (buf, x, y, c) => {
    const xi = Math.max(0, Math.min(S0 - 2, Math.floor(x))), yi = Math.max(0, Math.min(S0 - 2, Math.floor(y))), fx = x - xi, fy = y - yi, o = (yi * S0 + xi) * 3 + c;
    return (buf[o] * (1 - fx) + buf[o + 3] * fx) * (1 - fy) + (buf[o + S0 * 3] * (1 - fx) + buf[o + S0 * 3 + 3] * fx) * fy;
  };
  const S = 1024, CW = 512, CH = 256, rgba = Buffer.alloc(S * S * 4), nrm = Buffer.alloc(S * S * 3);
  for (let i = 0; i < S * S; i++) { nrm[i * 3] = 128; nrm[i * 3 + 1] = 128; nrm[i * 3 + 2] = 255; rgba[i * 4] = 60; rgba[i * 4 + 1] = 70; rgba[i * 4 + 2] = 30; }
  // paint one leaf: base at P (picture pixels, y down), tip toward unit d, length L, colour gain g
  const paint = (cx0, cy0, P, d, L, lf, g) => {
    const r = [-d[1], d[0]], ch = lf.y1 - lf.y0, sc = ch / L, bx = (lf.x0 + lf.x1) / 2, by = lf.y1;
    const reach = L * 0.75;
    for (let y = Math.floor(P[1] - L - 2); y <= P[1] + L + 2; y++) for (let x = Math.floor(P[0] - L - 2); x <= P[0] + L + 2; x++) {
      if (x < cx0 + 4 || x >= cx0 + CW - 4 || y < cy0 + 4 || y >= cy0 + CH - 4) continue;
      const rx = x + 0.5 - P[0], ry = y + 0.5 - P[1], along = rx * d[0] + ry * d[1], across = rx * r[0] + ry * r[1];
      if (along < -2 || along > L + 2 || Math.abs(across) > reach) continue;
      const sx = bx + across * sc, sy = by - along * sc;
      if (sx < lf.x0 || sx > lf.x1 || sy < lf.y0 || sy > lf.y1) continue;
      const a = samp(alp, sx, sy, 0) / 255; if (a < 0.02) continue;
      const o = (y * S + x) * 4, ao = rgba[o + 3] / 255, oa = a + ao * (1 - a);
      for (let c = 0; c < 3; c++) rgba[o + c] = Math.round((Math.min(255, samp(col, sx, sy, c) * g[c]) * a + rgba[o + c] * ao * (1 - a)) / Math.max(oa, 1e-3));
      rgba[o + 3] = Math.round(oa * 255);
      // the leaf's surface direction turned with it (GL: x right, y up in the picture)
      const nx = samp(nor, sx, sy, 0) / 127.5 - 1, ny = samp(nor, sx, sy, 1) / 127.5 - 1, nz = samp(nor, sx, sy, 2) / 127.5 - 1;
      const vx = nx * r[0] + ny * d[0], vy = nx * r[1] + ny * d[1];   // picture vector (y down)
      const no = (y * S + x) * 3, k = a;
      nrm[no] = Math.round(nrm[no] * (1 - k) + (vx * 0.5 + 0.5) * 255 * k); nrm[no + 1] = Math.round(nrm[no + 1] * (1 - k) + (-vy * 0.5 + 0.5) * 255 * k); nrm[no + 2] = Math.round(nrm[no + 2] * (1 - k) + (nz * 0.5 + 0.5) * 255 * k);
    }
  };
  const rects = [];
  for (let cj = 0; cj < 4; cj++) for (let ci = 0; ci < 2; ci++) {
    const cx0 = ci * CW, cy0 = cj * CH, B = [cx0 + 14, cy0 + CH / 2 + (rnd() - 0.5) * 20], Tp = [cx0 + CW - 150, cy0 + CH / 2 + (rnd() - 0.5) * 40], bend = (rnd() - 0.5) * 50;
    const twig = (t) => [B[0] + (Tp[0] - B[0]) * t, B[1] + (Tp[1] - B[1]) * t + bend * Math.sin(Math.PI * t)];
    // the twig, thin and woody, under the leaves
    for (let t = 0; t <= 1; t += 0.002) {
      const [x, y] = twig(t), w = 2.4 - 1.4 * t;
      for (let yy = Math.floor(y - w); yy <= y + w; yy++) for (let xx = Math.floor(x - w); xx <= x + w; xx++) {
        if (Math.hypot(xx + 0.5 - x, yy + 0.5 - y) > w) continue;
        const o = (yy * S + xx) * 4; rgba[o] = 92; rgba[o + 1] = 84; rgba[o + 2] = 56; rgba[o + 3] = 255;
      }
    }
    const n = 11 + Math.floor(rnd() * 4), order = [];
    for (let k = 0; k < n; k++) order.push(k);
    order.sort(() => rnd() - 0.5);
    for (const k of [...order, n]) {
      const tip = k === n, t = tip ? 1 : 0.14 + 0.8 * (k / (n - 1)), side = k % 2 ? 1 : -1;
      const p0 = twig(t), p1 = twig(Math.min(1, t + 0.01)), ax = Math.atan2(p1[1] - p0[1], p1[0] - p0[0]);
      const ang = tip ? ax : ax + side * (0.6 + 0.5 * rnd()) * (1.1 - 0.5 * t);
      const d = [Math.cos(ang), Math.sin(ang)], L = tip ? 125 : 150 * (0.75 + 0.3 * rnd()) * (1 - 0.3 * Math.abs(t - 0.55));
      const lf = good[Math.floor(rnd() * good.length)], v = 0.86 + 0.26 * rnd(), y = (rnd() - 0.5) * 0.12;
      paint(cx0, cy0, p0, d, L, lf, [v * (1 + y), v, v * (1 - y * 1.5)]);
    }
    // in the glTF texture space the fronds use (v down from the top), a little inside the cell
    rects.push([(cx0 + 6) / S, (cy0 + 6) / S, (cx0 + CW - 6) / S, (cy0 + CH - 6) / S]);
  }
  return { rgba, nrm, rects, S, aspect: (CW - 12) / (CH - 12) };
}
