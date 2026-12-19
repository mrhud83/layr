// The hand-drawn map: the same scene the 3D world is built from (prep.js), painted from
// straight above in ink and watercolour on a 2D canvas. A study for now: nothing in the app
// uses it yet. The same scene always gives the same picture.
//
//   paint(canvas, scene, { scale, centre, look })   scale is pixels to a metre
import { rng } from "./world-tools.js";

export const LOOKS = {
  realm: {
    paper: "#e9dcbd", ink: "#3b2a1c", grass: ["#a9b56a", "#9aab5c", "#b7bf78", "#8fa257"], lawn: "#bcc67c", pitch: "#c3c98a",
    floor: "#7f9550", road: "#d9c193", main: "#cbb692", trail: "#dccba0", water: "#7fb0b3", deep: "#5d9499", pool: "#8cc0c4",
    roofs: [["#b5573a", "#8c3f2b"], ["#c0693f", "#94492c"], ["#c9a35c", "#a27f43"], ["#b98f4f", "#906b38"], ["#6f7f8a", "#4f5d68"], ["#8a6a4c", "#674c36"]],
    stone: ["#b9ad96", "#978b76"], leaf: [["#5d8a3c", "#7fa94d"], ["#4f7d3a", "#73a04a"], ["#6b9440", "#93b657"], ["#48733a", "#6a9648"], ["#7b9a3f", "#a3bb58"]],
    rare: [["#b7772f", "#d79a45"], ["#a85a32", "#c97a48"]], pine: ["#2f5f43", "#4b7f58"], shade: "rgba(40,28,14,0.30)",
  },
  waste: {
    paper: "#d6cdb6", ink: "#2a2420", grass: ["#a39a72", "#978d68", "#aca37c", "#8b8160"], lawn: "#a9a47c", pitch: "#b0a987",
    floor: "#7d7558", road: "#8e887e", main: "#7c7770", trail: "#b7ab8c", water: "#7c8a72", deep: "#5f6f5b", pool: "#6e7f68",
    roofs: [["#8f5a3c", "#6b3f2a"], ["#7d7468", "#5a534a"], ["#96633f", "#70472c"], ["#6c7376", "#4c5356"], ["#a0794c", "#785935"], ["#5f5a52", "#433f39"]],
    stone: ["#9b958a", "#77726a"], leaf: [["#6f7445", "#8d9158"], ["#5f6741", "#7d8454"], ["#7c7a48", "#9b985c"], ["#59603f", "#767d52"], ["#857c4a", "#a39a5f"]],
    rare: [["#5a4a3a", "#75624d"], ["#4c4034", "#665647"]], pine: ["#3f4c3a", "#5a6852"], shade: "rgba(20,16,10,0.34)",
  },
};

const mix = (a, b, t) => {
  const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const [x, y] = [p(a), p(b)];
  return "#" + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, "0")).join("");
};

export function paint(canvas, scene, { scale = 6, centre = [0, 0], look = "realm" } = {}) {
  const L = LOOKS[look], g = canvas.getContext("2d"), W = canvas.width, H = canvas.height, s = scale;
  const rnd = rng(11);
  const X = (x) => W / 2 + (x - centre[0]) * s, Y = (y) => H / 2 - (y - centre[1]) * s;
  const seen = (x, y, pad = 30) => { const a = X(x), b = Y(y); return a > -pad * s && b > -pad * s && a < W + pad * s && b < H + pad * s; };
  const px = (m) => m * s;
  // The light comes from the top left, so shadows fall down and to the right.
  const SX = 0.55, SY = 0.75;

  // A line drawn by a hand: resampled, with a slow drift and a quick tremble.
  function hand(pts, amp = 0.9, closed = false) {
    const src = closed ? [...pts, pts[0]] : pts, out = [];
    let d1 = (rnd() - 0.5) * amp, d2 = (rnd() - 0.5) * amp;
    for (let i = 0; i < src.length - 1; i++) {
      const [ax, ay] = src[i], [bx, by] = src[i + 1], len = Math.hypot(bx - ax, by - ay);
      if (len < 0.01) continue;
      const n = Math.max(1, Math.round(len / 7)), nx = -(by - ay) / len, ny = (bx - ax) / len;
      for (let k = 0; k < n; k++) {
        const t = k / n;
        d1 += (rnd() - 0.5) * amp * 0.5; d1 *= 0.86; d2 = (rnd() - 0.5) * amp * 0.5;
        // Corners stay where they are, so houses keep their shape.
        const hold = k === 0 ? 0.25 : 1;
        out.push([ax + (bx - ax) * t + nx * (d1 + d2) * hold, ay + (by - ay) * t + ny * (d1 + d2) * hold]);
      }
    }
    if (!closed && src.length) out.push(src[src.length - 1]);
    return out;
  }
  const trace = (pts, closed) => { pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); if (closed) g.closePath(); };
  const scr = (pts) => pts.map(([x, y]) => [X(x), Y(y)]);
  // Two passes of slightly different ink make a line look laid down by a pen, not a ruler.
  function inkLine(pts, w = 1.5, closed = false, alpha = 0.9, amp = 0.9) {
    g.strokeStyle = L.ink; g.lineJoin = g.lineCap = "round";
    g.globalAlpha = alpha; g.lineWidth = w; g.beginPath(); trace(hand(pts, amp, closed), closed); g.stroke();
    g.globalAlpha = alpha * 0.35; g.lineWidth = w * 0.6; g.beginPath(); trace(hand(pts, amp * 1.6, closed), closed); g.stroke();
    g.globalAlpha = 1;
  }
  // Watercolour inside whatever is clipped: soft blooms of lighter and darker paint.
  function blooms(x0, y0, x1, y1, colours, n, size, alpha) {
    for (let i = 0; i < n; i++) {
      const x = x0 + rnd() * (x1 - x0), y = y0 + rnd() * (y1 - y0), r = size * (0.5 + rnd());
      const c = colours[Math.floor(rnd() * colours.length)], gr = g.createRadialGradient(x, y, 0, x, y, r);
      gr.addColorStop(0, c); gr.addColorStop(1, c + "00");
      g.globalAlpha = alpha * (0.5 + rnd() * 0.5); g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r);
    }
    g.globalAlpha = 1;
  }
  // Paint pools at the edge of a wash as it dries: a darker rim just inside the shape.
  function rim(path, colour, width, alpha) {
    g.save(); g.clip(path, "evenodd"); g.strokeStyle = colour; g.lineJoin = "round";
    for (let k = 3; k >= 1; k--) { g.globalAlpha = alpha / k; g.lineWidth = width * k; g.stroke(path); }
    g.restore(); g.globalAlpha = 1;
  }
  const shape = (rings) => { const p = new Path2D(); for (const r of rings) { scr(r).forEach(([x, y], i) => (i ? p.lineTo(x, y) : p.moveTo(x, y))); p.closePath(); } return p; };

  // ---- paper and ground ----
  g.fillStyle = L.grass[0]; g.fillRect(0, 0, W, H);
  blooms(0, 0, W, H, L.grass, Math.round((W * H) / 9000), px(16), 0.5);
  blooms(0, 0, W, H, [L.paper], Math.round((W * H) / 60000), px(26), 0.35);

  for (const l of scene.lawns) {
    const p = shape(l.p);
    g.save(); g.clip(p, "evenodd"); g.globalAlpha = 0.7; g.fillStyle = l.k === "lawn" ? L.lawn : L.pitch; g.fillRect(0, 0, W, H); g.restore(); g.globalAlpha = 1;
    rim(p, mix(L.grass[3], L.ink, 0.25), 3, 0.2);
    if (l.k !== "lawn") inkLine(scr(l.p[0]), 1.1, true, 0.5);
  }
  for (const w of scene.wood) {
    const p = shape(w);
    g.save(); g.clip(p, "evenodd"); g.globalAlpha = 0.6; g.fillStyle = L.floor; g.fillRect(0, 0, W, H); g.restore(); g.globalAlpha = 1;
  }
  // Grass, drawn as a pen does it: small tufts of two or three strokes.
  g.strokeStyle = mix(L.grass[3], L.ink, 0.45); g.lineCap = "round";
  for (let i = 0, n = Math.round((W * H) / 2600); i < n; i++) {
    const x = rnd() * W, y = rnd() * H, k = 2 + Math.floor(rnd() * 2), h = px(0.35) + rnd() * px(0.3);
    g.globalAlpha = 0.22 + rnd() * 0.2; g.lineWidth = 0.9; g.beginPath();
    for (let j = 0; j < k; j++) { const dx = (j - (k - 1) / 2) * 2.4; g.moveTo(x + dx, y); g.lineTo(x + dx * 1.7, y - h * (0.7 + rnd() * 0.5)); }
    g.stroke();
  }
  g.globalAlpha = 1;

  // ---- water ----
  const wet = new Path2D();
  for (const poly of [...scene.water, ...scene.pools]) for (const r of poly) { scr(r).forEach(([x, y], i) => (i ? wet.lineTo(x, y) : wet.moveTo(x, y))); wet.closePath(); }
  if (scene.water.length || scene.pools.length) {
    g.save(); g.clip(wet, "evenodd"); g.fillStyle = L.water; g.fillRect(0, 0, W, H);
    blooms(0, 0, W, H, [L.deep, L.water, mix(L.water, "#ffffff", 0.3)], Math.round((W * H) / 14000), px(18), 0.45);
    g.strokeStyle = mix(L.water, "#ffffff", 0.55); g.lineWidth = 1.1;
    for (let i = 0, n = Math.round((W * H) / 5200); i < n; i++) {
      const x = rnd() * W, y = rnd() * H, len = px(1.2) + rnd() * px(2.2);
      g.globalAlpha = 0.35 + rnd() * 0.3; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + len / 2, y - 2.2, x + len, y); g.stroke();
    }
    g.restore(); g.globalAlpha = 1;
    rim(wet, L.deep, 4, 0.5);
    for (const poly of [...scene.water, ...scene.pools]) for (const r of poly) inkLine(scr(r), 1.5, true, 0.75);
  }
  const strokeAll = (list, colour, extra, alpha = 1) => {
    g.strokeStyle = colour; g.lineJoin = g.lineCap = "round"; g.globalAlpha = alpha;
    for (const l of list) { g.lineWidth = px(l.w) + extra; g.beginPath(); trace(l.h); g.stroke(); }
    g.globalAlpha = 1;
  };
  const streams = scene.waterLines.map((l) => ({ w: l.w, h: hand(scr(l.p), 1.6) }));
  strokeAll(streams, L.ink, 3, 0.8); strokeAll(streams, L.water, 0); strokeAll(streams.map((l) => ({ w: l.w * 0.45, h: l.h })), mix(L.water, "#ffffff", 0.3), 0, 0.5);

  // ---- roads and paths: every outline first, then every fill, so junctions join cleanly ----
  const ways = scene.lines.map((l) => ({ k: l.k, w: l.w, h: hand(scr(l.p), l.k === "trail" ? 1.6 : 1.0) }));
  const order = ["trail", "road", "main"];
  strokeAll(ways.filter((l) => l.k !== "trail"), L.shade, 9, 0.35);
  for (const k of order) strokeAll(ways.filter((l) => l.k === k), L.ink, k === "trail" ? 2.2 : 3.2, k === "trail" ? 0.6 : 0.85);
  for (const k of order) strokeAll(ways.filter((l) => l.k === k), L[k], 0);
  // A lighter worn middle, then pebbles and ruts.
  strokeAll(ways.filter((l) => l.k !== "trail").map((l) => ({ w: l.w * 0.5, h: l.h })), mix(L.road, "#ffffff", 0.25), 0, 0.35);
  for (const l of ways) {
    for (let i = 1; i < l.h.length; i++) {
      const [ax, ay] = l.h[i - 1], [bx, by] = l.h[i], len = Math.hypot(bx - ax, by - ay);
      const n = Math.round((len * px(l.w)) / (l.k === "main" ? 55 : 150) + rnd() * 0.8);
      for (let j = 0; j < n; j++) {
        const t = rnd(), o = (rnd() - 0.5) * px(l.w) * 0.8, nx = -(by - ay) / (len || 1), ny = (bx - ax) / (len || 1);
        const x = ax + (bx - ax) * t + nx * o, y = ay + (by - ay) * t + ny * o, r = l.k === "main" ? 1.2 + rnd() * 1.6 : 0.6 + rnd() * 1.1;
        g.globalAlpha = 0.3 + rnd() * 0.3;
        if (l.k === "main") { g.strokeStyle = L.ink; g.lineWidth = 0.8; g.beginPath(); g.ellipse(x, y, r * 1.3, r, rnd() * 3, 0, 6.3); g.stroke(); }
        else { g.fillStyle = mix(L.road, L.ink, 0.5); g.beginPath(); g.arc(x, y, r, 0, 6.3); g.fill(); }
      }
    }
  }
  g.globalAlpha = 1;

  // ---- everything that stands up, drawn from the back to the front ----
  const things = [];
  const corners = (r, a = r.a, b = r.b) => { const [ux, uy] = r.u, vx = -uy, vy = ux; return [[1, 1], [-1, 1], [-1, -1], [1, -1]].map(([i, j]) => [r.c[0] + ux * a * i + vx * b * j, r.c[1] + uy * a * i + vy * b * j]); };
  for (const r of scene.roofs) if (seen(r.c[0], r.c[1])) things.push({ y: r.c[1] - r.b, kind: "roof", r });
  for (const f of scene.flats) { const ys = f.p.map((p) => p[1]); if (seen(f.p[0][0], f.p[0][1], 80)) things.push({ y: Math.min(...ys), kind: "flat", f }); }
  for (const t of scene.trees) if (seen(t[0], t[1])) things.push({ y: t[1] - t[2] * 0.3, kind: "tree", t });
  things.sort((a, b) => b.y - a.y);

  // Shadows go down first, all together, so one never darkens another twice.
  g.save(); g.fillStyle = "#000"; g.beginPath();
  const cast = (pts, h) => { const d = px(Math.min(h, 9) * 0.42); const q = pts.map(([x, y]) => [x + d * SX, y + d * SY]); trace(pts, true); trace(q, true); for (let i = 0; i < pts.length; i++) { const j = (i + 1) % pts.length; g.moveTo(pts[i][0], pts[i][1]); g.lineTo(pts[j][0], pts[j][1]); g.lineTo(q[j][0], q[j][1]); g.lineTo(q[i][0], q[i][1]); g.closePath(); } };
  const shadow = document.createElement("canvas"); shadow.width = W; shadow.height = H;
  const sg = shadow.getContext("2d"); sg.fillStyle = "#000";
  {
    const keep = g; // draw the shadow shapes on their own sheet
    const draw = (pts, h) => { const d = px(Math.min(h, 9) * 0.42), q = pts.map(([x, y]) => [x + d * SX, y + d * SY]); sg.beginPath(); for (const ring of [pts, q]) { ring.forEach(([x, y], i) => (i ? sg.lineTo(x, y) : sg.moveTo(x, y))); sg.closePath(); } sg.fill("nonzero"); for (let i = 0; i < pts.length; i++) { const j = (i + 1) % pts.length; sg.beginPath(); sg.moveTo(pts[i][0], pts[i][1]); sg.lineTo(pts[j][0], pts[j][1]); sg.lineTo(q[j][0], q[j][1]); sg.lineTo(q[i][0], q[i][1]); sg.closePath(); sg.fill(); } };
    for (const o of things) {
      if (o.kind === "roof") draw(scr(corners(o.r)), o.r.h + o.r.r * 0.5);
      else if (o.kind === "flat") draw(scr(o.f.p.slice(0, -1)), o.f.h);
      else { const [x, y, size] = o.t, r = px(size * 0.4), d = px(size * 0.3); sg.beginPath(); sg.ellipse(X(x) + d * SX, Y(y) + d * SY, r * 1.05, r * 0.9, 0.5, 0, 6.3); sg.fill(); }
    }
    void keep; void cast;
  }
  g.restore();
  g.globalAlpha = 0.26; g.drawImage(shadow, 0, 0); g.globalAlpha = 1;

  function roof(r) {
    const row = Math.floor(r.g / 64), pick = (row * 7 + Math.floor(row / 3)) % L.roofs.length, tint = (r.t - 0.5) * 0.22;
    const [lit, dark] = L.roofs[pick].map((c) => mix(c, tint > 0 ? "#f3e2b8" : L.ink, Math.abs(tint)));
    const c = scr(corners(r)), [ux, uy] = r.u, a = r.a;
    const e0 = [X(r.c[0] + ux * a), Y(r.c[1] + uy * a)], e1 = [X(r.c[0] - ux * a), Y(r.c[1] - uy * a)];
    // Which side of the ridge faces the light: the one whose outward direction points up-left on the page.
    const vx = -uy, vy = ux, facing = (vx * -SX + -vy * -SY) > 0; // screen y runs down
    const sides = [[c[0], c[1], e1, e0], [c[3], c[2], e1, e0]];
    sides.forEach((q, i) => {
      const isLit = (i === 0) === facing, base = isLit ? lit : dark;
      const p = new Path2D(); q.forEach(([x, y], k) => (k ? p.lineTo(x, y) : p.moveTo(x, y))); p.closePath();
      g.save(); g.clip(p);
      const eave = [(q[0][0] + q[1][0]) / 2, (q[0][1] + q[1][1]) / 2], top = [(q[2][0] + q[3][0]) / 2, (q[2][1] + q[3][1]) / 2];
      const fall = g.createLinearGradient(eave[0], eave[1], top[0], top[1]);
      fall.addColorStop(0, mix(base, L.ink, isLit ? 0.16 : 0.3)); fall.addColorStop(1, mix(base, "#fff1cf", isLit ? 0.2 : 0.02));
      g.fillStyle = fall; g.fillRect(0, 0, W, H);
      const bx = Math.min(...q.map((v) => v[0])), by = Math.min(...q.map((v) => v[1])), ex = Math.max(...q.map((v) => v[0])), ey = Math.max(...q.map((v) => v[1]));
      blooms(bx, by, ex, ey, [mix(base, "#ffffff", 0.25), mix(base, L.ink, 0.25)], 5, px(3), 0.35);
      // Courses of tile or thatch: lines running with the ridge, broken here and there.
      g.strokeStyle = mix(base, L.ink, 0.7); g.lineWidth = 0.9;
      const rows = Math.max(2, Math.round(r.b / 0.9));
      for (let k = 1; k < rows; k++) {
        const t = k / rows, A = [q[0][0] + (q[3][0] - q[0][0]) * t, q[0][1] + (q[3][1] - q[0][1]) * t], B = [q[1][0] + (q[2][0] - q[1][0]) * t, q[1][1] + (q[2][1] - q[1][1]) * t];
        const pieces = Math.max(2, Math.round(r.a / 1.1));
        g.beginPath();
        for (let m = 0; m < pieces; m++) {
          if (rnd() < 0.28) continue;
          const t0 = m / pieces, t1 = (m + 0.85) / pieces, w0 = (rnd() - 0.5) * 1.2, w1 = (rnd() - 0.5) * 1.2;
          g.moveTo(A[0] + (B[0] - A[0]) * t0, A[1] + (B[1] - A[1]) * t0 + w0); g.lineTo(A[0] + (B[0] - A[0]) * t1, A[1] + (B[1] - A[1]) * t1 + w1);
        }
        g.globalAlpha = 0.55; g.stroke();
        // Short marks down the slope between courses: the joints between tiles.
        g.beginPath();
        for (let m = 0; m < pieces * 2; m++) {
          if (rnd() < 0.45) continue;
          const tt = (m + rnd() * 0.6) / (pieces * 2), x = A[0] + (B[0] - A[0]) * tt, y = A[1] + (B[1] - A[1]) * tt, k2 = 0.8 / rows;
          g.moveTo(x, y); g.lineTo(x + (q[3][0] - q[0][0]) * k2, y + (q[3][1] - q[0][1]) * k2);
        }
        g.globalAlpha = 0.32; g.stroke();
      }
      g.globalAlpha = 1; g.restore();
    });
    inkLine(c, 1.6, true, 0.92, 0.7);
    inkLine([e0, e1], 1.5, false, 0.9, 0.6);
    // A chimney on the bigger houses.
    if (r.a > 3.4 && rnd() < 0.7) {
      const t = (rnd() - 0.5) * 1.2, o = (rnd() < 0.5 ? 1 : -1) * r.b * 0.25, cx = X(r.c[0] + ux * a * t + vx * o), cy = Y(r.c[1] + uy * a * t + vy * o), d = px(0.42);
      g.fillStyle = L.shade; g.fillRect(cx - d + 2, cy - d + 3, 2 * d, 2 * d);
      g.fillStyle = L.stone[0]; g.fillRect(cx - d, cy - d, 2 * d, 2 * d);
      g.fillStyle = L.ink; g.globalAlpha = 0.75; g.fillRect(cx - d * 0.45, cy - d * 0.45, d * 0.9, d * 0.9); g.globalAlpha = 1;
      inkLine([[cx - d, cy - d], [cx + d, cy - d], [cx + d, cy + d], [cx - d, cy + d]], 1.1, true, 0.9, 0.3);
    }
  }
  function flat(f) {
    const pts = scr(f.p.slice(0, -1)), p = new Path2D(); pts.forEach(([x, y], i) => (i ? p.lineTo(x, y) : p.moveTo(x, y))); p.closePath();
    const [lit, dark] = f.t < 0.6 ? L.stone : L.roofs[Math.floor(f.t * L.roofs.length) % L.roofs.length];
    g.save(); g.clip(p); g.fillStyle = lit; g.fillRect(0, 0, W, H);
    const xs = pts.map((v) => v[0]), ys = pts.map((v) => v[1]), bx = Math.min(...xs), by = Math.min(...ys), ex = Math.max(...xs), ey = Math.max(...ys);
    blooms(bx, by, ex, ey, [mix(lit, "#ffffff", 0.3), dark], Math.max(6, Math.round(((ex - bx) * (ey - by)) / 2500)), px(5), 0.35);
    // Hatching, as a pen shades a flat stone roof.
    g.strokeStyle = mix(dark, L.ink, 0.5); g.lineWidth = 0.8; g.globalAlpha = 0.3; g.beginPath();
    for (let d = bx - (ey - by); d < ex; d += px(1.1)) { if (rnd() < 0.2) continue; g.moveTo(d, by); g.lineTo(d + (ey - by), ey); }
    g.stroke(); g.globalAlpha = 1;
    // A parapet: a darker band just inside the edge.
    g.strokeStyle = dark; g.lineWidth = px(1.1); g.globalAlpha = 0.75; g.stroke(p); g.globalAlpha = 1;
    g.restore();
    inkLine(pts, 1.7, true, 0.92, 0.7);
  }
  function tree([x, y, size, kind]) {
    const cx = X(x), cy = Y(y), R = px(size * 0.4), odd = rnd();
    const [dark, lit] = kind === 0 && odd < 0.22 ? L.pine : odd > 0.93 ? L.rare[Math.floor(rnd() * 2)] : L.leaf[Math.floor(rnd() * L.leaf.length)];
    const n = 6 + Math.floor(rnd() * 3), turn = rnd() * 6.3, lobes = [];
    for (let i = 0; i < n; i++) { const a = turn + (i / n) * 6.283, d = R * (0.5 + rnd() * 0.14); lobes.push([cx + Math.cos(a) * d, cy + Math.sin(a) * d, R * (0.44 + rnd() * 0.16)]); }
    lobes.push([cx, cy, R * 0.62]);
    const blob = (grow, dx = 0, dy = 0, k = 1) => { g.beginPath(); for (const [lx, ly, lr] of lobes) { g.moveTo(cx + (lx - cx) * k + dx + lr * k + grow, cy + (ly - cy) * k + dy); g.arc(cx + (lx - cx) * k + dx, cy + (ly - cy) * k + dy, Math.max(0.5, lr * k + grow), 0, 6.3); } g.fill(); };
    g.fillStyle = L.ink; g.globalAlpha = 0.88; blob(1.5); g.globalAlpha = 1;
    g.fillStyle = dark; blob(0);
    g.fillStyle = mix(dark, lit, 0.6); g.globalAlpha = 0.9; blob(0, -R * 0.14, -R * 0.16, 0.72);
    g.fillStyle = lit; g.globalAlpha = 0.85; blob(0, -R * 0.26, -R * 0.3, 0.4); g.globalAlpha = 1;
    // A few leaf marks on the shaded side.
    g.strokeStyle = L.ink; g.lineWidth = 0.9; g.globalAlpha = 0.45; g.beginPath();
    for (let i = 0; i < 4; i++) { const a = 0.2 + rnd() * 1.4, d = R * (0.3 + rnd() * 0.5), ax = cx + Math.cos(a) * d, ay = cy + Math.sin(a) * d, r2 = R * 0.16; g.moveTo(ax + r2, ay); g.arc(ax, ay, r2, 0, 2.6); }
    g.stroke(); g.globalAlpha = 1;
  }
  // ---- small things on open ground: bushes, stones, flowers, garden beds by the houses ----
  {
    const k = 0.5, mask = document.createElement("canvas"); mask.width = Math.ceil(W * k); mask.height = Math.ceil(H * k);
    const m = mask.getContext("2d"); m.scale(k, k); m.fillStyle = m.strokeStyle = "#f00"; m.lineJoin = m.lineCap = "round";
    for (const l of ways) { m.lineWidth = px(l.w) + px(1.6); m.beginPath(); l.h.forEach(([x, y], i) => (i ? m.lineTo(x, y) : m.moveTo(x, y))); m.stroke(); }
    for (const l of streams) { m.lineWidth = px(l.w) + px(1.6); m.beginPath(); l.h.forEach(([x, y], i) => (i ? m.lineTo(x, y) : m.moveTo(x, y))); m.stroke(); }
    m.fill(wet, "evenodd"); m.drawImage(shadow, 0, 0);
    m.lineWidth = px(1.4);
    for (const o of things) {
      if (o.kind === "tree") continue;
      const pts = o.kind === "roof" ? scr(corners(o.r)) : scr(o.f.p.slice(0, -1));
      m.beginPath(); pts.forEach(([x, y], i) => (i ? m.lineTo(x, y) : m.moveTo(x, y))); m.closePath(); m.fill(); m.stroke();
    }
    for (const l of scene.lawns) if (l.k !== "lawn") m.fill(shape(l.p), "evenodd");
    const bits = m.getImageData(0, 0, mask.width, mask.height).data;
    const free = (x, y) => x > 2 && y > 2 && x < W - 2 && y < H - 2 && bits[(Math.floor(y * k) * mask.width + Math.floor(x * k)) * 4 + 3] < 40;
    const clear = (x, y, r) => free(x, y) && free(x - r, y) && free(x + r, y) && free(x, y - r) && free(x, y + r);
    const flowers = ["#e9d36a", "#e7e2cf", "#c96f5a", "#b48bc2"];
    for (let i = 0, n = Math.round((W * H) / 5200); i < n; i++) {
      const x = rnd() * W, y = rnd() * H, roll = rnd();
      if (roll < 0.3) { // a bush
        const r = px(0.55) + rnd() * px(0.5);
        if (!clear(x, y, r + 3)) continue;
        const [dark, lit] = L.leaf[Math.floor(rnd() * L.leaf.length)];
        g.fillStyle = L.shade; g.beginPath(); g.ellipse(x + r * 0.5, y + r * 0.6, r, r * 0.8, 0, 0, 6.3); g.fill();
        g.fillStyle = L.ink; g.globalAlpha = 0.85; g.beginPath(); for (let j = 0; j < 3; j++) { const a = j * 2.1 + x; g.moveTo(x + Math.cos(a) * r * 0.45 + r * 0.7 + 1.2, y + Math.sin(a) * r * 0.45); g.arc(x + Math.cos(a) * r * 0.45, y + Math.sin(a) * r * 0.45, r * 0.7 + 1.2, 0, 6.3); } g.fill();
        g.globalAlpha = 1; g.fillStyle = dark; g.beginPath(); for (let j = 0; j < 3; j++) { const a = j * 2.1 + x; g.moveTo(x + Math.cos(a) * r * 0.45 + r * 0.7, y + Math.sin(a) * r * 0.45); g.arc(x + Math.cos(a) * r * 0.45, y + Math.sin(a) * r * 0.45, r * 0.7, 0, 6.3); } g.fill();
        g.fillStyle = lit; g.globalAlpha = 0.8; g.beginPath(); g.arc(x - r * 0.25, y - r * 0.3, r * 0.5, 0, 6.3); g.fill(); g.globalAlpha = 1;
      } else if (roll < 0.5) { // a stone or two
        const r = px(0.3) + rnd() * px(0.35);
        if (!clear(x, y, r + 2)) continue;
        for (let j = 0, c = 1 + Math.floor(rnd() * 3); j < c; j++) {
          const sx = x + (rnd() - 0.5) * r * 3, sy = y + (rnd() - 0.5) * r * 2, rr = r * (0.6 + rnd() * 0.6), a = rnd() * 3;
          g.fillStyle = L.shade; g.beginPath(); g.ellipse(sx + rr * 0.4, sy + rr * 0.5, rr * 1.2, rr * 0.8, a, 0, 6.3); g.fill();
          g.fillStyle = L.stone[0]; g.beginPath(); g.ellipse(sx, sy, rr * 1.2, rr * 0.85, a, 0, 6.3); g.fill();
          g.strokeStyle = L.ink; g.lineWidth = 1; g.globalAlpha = 0.85; g.stroke(); g.globalAlpha = 1;
          g.fillStyle = mix(L.stone[0], "#ffffff", 0.45); g.beginPath(); g.ellipse(sx - rr * 0.3, sy - rr * 0.25, rr * 0.5, rr * 0.3, a, 0, 6.3); g.fill();
        }
      } else { // a drift of flowers
        if (!free(x, y)) continue;
        const c = flowers[Math.floor(rnd() * flowers.length)];
        for (let j = 0, cN = 5 + Math.floor(rnd() * 9); j < cN; j++) {
          const fx = x + (rnd() - 0.5) * px(3.4), fy = y + (rnd() - 0.5) * px(2.4);
          if (!free(fx, fy)) continue;
          g.fillStyle = L.ink; g.globalAlpha = 0.5; g.beginPath(); g.arc(fx, fy, 1.7, 0, 6.3); g.fill();
          g.fillStyle = c; g.globalAlpha = 0.95; g.beginPath(); g.arc(fx, fy, 1.15, 0, 6.3); g.fill();
        }
        g.globalAlpha = 1;
      }
    }
    // Garden beds: a few ploughed strips beside some houses, along the long wall.
    for (const o of things) {
      if (o.kind !== "roof" || rnd() > 0.3) continue;
      const r = o.r, [ux, uy] = r.u, vx = -uy, vy = ux, side = rnd() < 0.5 ? 1 : -1, deep = 2.2 + rnd() * 2.2, len = Math.min(r.a * 0.8, 2 + rnd() * 3);
      const c = [r.c[0] + vx * side * (r.b + 1.6 + deep / 2), r.c[1] + vy * side * (r.b + 1.6 + deep / 2)];
      const q = scr([[1, 1], [-1, 1], [-1, -1], [1, -1]].map(([i, j]) => [c[0] + ux * len * i + vx * (deep / 2) * j, c[1] + uy * len * i + vy * (deep / 2) * j]));
      if (!q.every(([x, y]) => free(x, y)) || !free(X(c[0]), Y(c[1]))) continue;
      g.fillStyle = mix(L.road, L.ink, 0.42); g.globalAlpha = 0.85; g.beginPath(); trace(q, true); g.fill(); g.globalAlpha = 1;
      const rowsN = Math.max(2, Math.round(deep / 0.7));
      for (let k2 = 0; k2 < rowsN; k2++) {
        const t = (k2 + 0.5) / rowsN, A = [q[0][0] + (q[3][0] - q[0][0]) * t, q[0][1] + (q[3][1] - q[0][1]) * t], B = [q[1][0] + (q[2][0] - q[1][0]) * t, q[1][1] + (q[2][1] - q[1][1]) * t];
        g.strokeStyle = k2 % 2 ? L.leaf[2][1] : L.leaf[0][0]; g.lineWidth = px(0.32); g.setLineDash([px(0.3), px(0.25)]); g.beginPath(); g.moveTo(A[0], A[1]); g.lineTo(B[0], B[1]); g.stroke();
      }
      g.setLineDash([]); inkLine(q, 1.1, true, 0.75, 0.6);
    }
  }
  for (const o of things) { if (o.kind === "roof") roof(o.r); else if (o.kind === "flat") flat(o.f); else tree(o.t); }

  // ---- the paper itself: grain over everything, and a soft darkening toward the edges ----
  const grain = document.createElement("canvas"); grain.width = grain.height = 256;
  const gg = grain.getContext("2d"), img = gg.createImageData(256, 256), gr = rng(3);
  for (let i = 0; i < img.data.length; i += 4) { const v = 150 + gr() * 105; img.data[i] = v; img.data[i + 1] = v * 0.97; img.data[i + 2] = v * 0.9; img.data[i + 3] = 255; }
  gg.putImageData(img, 0, 0);
  g.save(); g.globalCompositeOperation = "multiply"; g.globalAlpha = 0.55; g.fillStyle = g.createPattern(grain, "repeat"); g.fillRect(0, 0, W, H);
  g.globalAlpha = 0.25; g.fillStyle = L.paper; g.fillRect(0, 0, W, H);
  g.restore();
  g.save(); g.globalCompositeOperation = "soft-light"; blooms(0, 0, W, H, ["#fff6dc", "#5a4326"], Math.round((W * H) / 50000), px(30), 0.5); g.restore();
}
