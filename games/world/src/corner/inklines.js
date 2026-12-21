// Authored ink lines: the pen strokes an illustrator would put on the houses, the church and the
// worn ways, found once from the generated geometry (not from the picture), so they sit exactly
// on the real ridges, eaves, timbers and reveals and never crawl. On by default (?inklines=0 off).
//  - Feature edges of each house mesh: creases (the faces either side turn by more than ~25
//    degrees) and open edges that are not just a seam between two pieces of one flat wall.
//  - Each edge gets a priority from the size of the faces it bounds: a house's mass (ridges,
//    eaves, corners: both faces wide) 3; members (timbers, reveals, frames) 2; trim 1. Roof
//    courses (1) and a few stone joints (0) are added on the big roof and wall faces.
//  - Collinear pieces are joined into one stroke; a long edge is then drawn as two or three
//    overlapping pen strokes, each a little out of line with the next.
//  - Drawn by hand, not by ruler: every stroke is one camera-facing quad (2 triangles) a little
//    wider than the line, and the line inside it is drawn in the fragment shader: a slow drift
//    and a finer tremor (noise along the stroke in metres, seeded per stroke, so it never boils),
//    the sag of the whole edge, pressure that swells and tapers, a pen that overshoots the corner
//    or stops short, gaps where strong light falls, a tone that varies like pencil. Each material
//    has its own hand: timber wavy, stone lumpy and broken, thatch soft and ragged, tile courses
//    wavering with gaps, the ruts loose.
//  - Stroke data lives in one float texture (4 texels a stroke) and is read by gl_VertexID; one
//    index buffer is rebuilt from 32 m cells as the eye moves (mass lines everywhere, members
//    near, courses and joints nearest), so it is one draw call and the triangles follow the eye.
//  - Drawn in the main pass with the scene's depth (pulled a little toward the eye so a line on
//    an edge is not lost in its own faces), so the haze, the grade and the lens act on it too.
//  - Built in idle slices after the first frame (a few houses at a time); ?shot builds at once.
//  - The editor (edit.js): a unit lifted out of the merged houses leaves its strokes out
//    (hideUnit), and a lifted or new building gets strokes of its own, found at once in its own
//    frame and drawn as its child, so they move, turn and squash with it (forGroup).
//  - Close up the line holds together: about 2-2.5 px for a member at 6 m on a phone, the hand's
//    drift a couple of pixels at most; the worn ruts fade out within a few metres of the eye.
import * as THREE from "three";

function hash1(x) { const s = Math.sin(x * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); }
/// The pen's hand for each house material (the shader's character): 0 plaster, 1 timber, 2 stone, 3 thatch, 4 tile, 5 earth (ruts, stones).
const MATS = { plaster: 0, oak: 1, stone: 2, thatch: 3, clay: 4, slate: 4 };

/// Feature strokes of a set of meshes (world space), all at once. Returns { strokes: [{a, b, n, p, m}], counts }.
export function featureStrokes(meshes) {
  const out = [], counts = newCounts();
  meshes.forEach((mesh, mi) => meshStrokes(mesh, mi, counts, out));
  finishStrokes(out, counts);
  return { strokes: out, counts };
}
const newCounts = () => ({ edges: 0, crease: 0, open: 0, seams: 0, joined: 0, courses: 0, joints: 0 });

function meshStrokes(mesh, mi, counts, out, minLen = 0.06, rel = null) {
  if (mesh.name === "house-shutter") return;   // (shutters: left to the paint)
  const v = new THREE.Vector3(), mat = MATS[mesh.name.replace("house-", "")] ?? 0;
  const g = mesh.geometry, P = g.attributes.position, I = g.index ? g.index.array : null;
  if (!I) return;
  mesh.updateMatrixWorld();
  const M = rel ? rel.clone().multiply(mesh.matrixWorld) : mesh.matrixWorld, nV = P.count;
  const unit = g.userData.unit || null;   // (merged houses: which unit each vertex belongs to, for the editor)
  const W = new Float32Array(nV * 3);
  for (let i = 0; i < nV; i++) { v.fromBufferAttribute(P, i).applyMatrix4(M); W[i * 3] = v.x; W[i * 3 + 1] = v.y; W[i * 3 + 2] = v.z; }
  // weld by position (2 mm)
  const weld = new Map(), id = new Int32Array(nV);
  for (let i = 0; i < nV; i++) {
    const qx = Math.round(W[i * 3] * 500), qy = Math.round(W[i * 3 + 1] * 500), qz = Math.round(W[i * 3 + 2] * 500);
    const k = (qx * 73856093) ^ (qy * 19349663) ^ (qz * 83492791);
    let l = weld.get(k), j = -1;
    if (l) for (const c of l) if (Math.round(W[c * 3] * 500) === qx && Math.round(W[c * 3 + 1] * 500) === qy && Math.round(W[c * 3 + 2] * 500) === qz) { j = c; break; }
    if (j < 0) { j = i; if (l) l.push(i); else weld.set(k, [i]); } id[i] = j;
  }
  const nT = I.length / 3, TN = new Float32Array(nT * 3), TA = new Float32Array(nT), TC = new Float32Array(nT * 3);
  for (let t = 0; t < nT; t++) {
    const a = I[t * 3] * 3, b = I[t * 3 + 1] * 3, c = I[t * 3 + 2] * 3;
    const ux = W[b] - W[a], uy = W[b + 1] - W[a + 1], uz = W[b + 2] - W[a + 2], wx = W[c] - W[a], wy = W[c + 1] - W[a + 1], wz = W[c + 2] - W[a + 2];
    let nx = uy * wz - uz * wy, ny = uz * wx - ux * wz, nz = ux * wy - uy * wx; const L = Math.hypot(nx, ny, nz) || 1e-9;
    TN[t * 3] = nx / L; TN[t * 3 + 1] = ny / L; TN[t * 3 + 2] = nz / L; TA[t] = L / 2;
    TC[t * 3] = (W[a] + W[b] + W[c]) / 3; TC[t * 3 + 1] = (W[a + 1] + W[b + 1] + W[c + 1]) / 3; TC[t * 3 + 2] = (W[a + 2] + W[b + 2] + W[c + 2]) / 3;
  }
  const E = new Map();
  for (let t = 0; t < nT; t++) for (let e = 0; e < 3; e++) {
    const i0 = id[I[t * 3 + e]], i1 = id[I[t * 3 + (e + 1) % 3]]; if (i0 === i1) continue;
    const k = i0 < i1 ? i0 * 4194304 + i1 : i1 * 4194304 + i0;
    let r = E.get(k); if (!r) { r = { a: Math.min(i0, i1), b: Math.max(i0, i1), t: [] }; E.set(k, r); } r.t.push(t);
  }
  const edges = [], open = [];
  for (const r of E.values()) {
    counts.edges++;
    const a = r.a * 3, b = r.b * 3, len = Math.hypot(W[b] - W[a], W[b + 1] - W[a + 1], W[b + 2] - W[a + 2]);
    if (len < minLen) continue;
    const width = (t) => (2 * TA[t]) / len;   // the face's reach away from this edge
    if (r.t.length === 2) {
      const [t0, t1] = r.t, d = TN[t0 * 3] * TN[t1 * 3] + TN[t0 * 3 + 1] * TN[t1 * 3 + 1] + TN[t0 * 3 + 2] * TN[t1 * 3 + 2];
      if (d > 0.906) continue;
      counts.crease++;
      edges.push({ a: r.a, b: r.b, len, w: Math.min(width(t0), width(t1)), n: [TN[t0 * 3] + TN[t1 * 3], TN[t0 * 3 + 1] + TN[t1 * 3 + 1], TN[t0 * 3 + 2] + TN[t1 * 3 + 2]] });
    } else if (r.t.length === 1) {
      open.push({ a: r.a, b: r.b, len, t: r.t[0], w: width(r.t[0]) });
    } else edges.push({ a: r.a, b: r.b, len, w: 0.3, n: [TN[r.t[0] * 3], TN[r.t[0] * 3 + 1], TN[r.t[0] * 3 + 2]] });
  }
  // open edges: drop the seams where two pieces of one flat face meet (bands round windows,
  // T-junctions): another open edge on the same line, in the same plane, its face on the other side
  const groups = new Map();
  for (const o of open) {
    const a = o.a * 3, b = o.b * 3; let dx = W[b] - W[a], dy = W[b + 1] - W[a + 1], dz = W[b + 2] - W[a + 2]; const L = o.len; dx /= L; dy /= L; dz /= L;
    if (dx < -1e-6 || (Math.abs(dx) < 1e-6 && (dy < -1e-6 || (Math.abs(dy) < 1e-6 && dz < 0)))) { dx = -dx; dy = -dy; dz = -dz; }
    const nx = TN[o.t * 3], ny = TN[o.t * 3 + 1], nz = TN[o.t * 3 + 2];
    // in-plane perpendicular to the edge, and which side the face lies on
    const px = ny * dz - nz * dy, py = nz * dx - nx * dz, pz = nx * dy - ny * dx;
    const side = Math.sign((TC[o.t * 3] - W[a]) * px + (TC[o.t * 3 + 1] - W[a + 1]) * py + (TC[o.t * 3 + 2] - W[a + 2]) * pz);
    // the line: closest point to the origin
    const s0 = W[a] * dx + W[a + 1] * dy + W[a + 2] * dz, cx = W[a] - dx * s0, cy = W[a + 1] - dy * s0, cz = W[a + 2] - dz * s0;
    const an = Math.abs(nx) > Math.abs(ny) && Math.abs(nx) > Math.abs(nz) ? Math.sign(nx) : Math.abs(ny) > Math.abs(nz) ? Math.sign(ny) * 2 : Math.sign(nz) * 3;
    const k = [dx, dy, dz, cx, cy, cz].map((q) => Math.round(q * 200)).join(",") + "|" + [nx, ny, nz].map((q) => Math.round(q * 20)).join(",");
    const sb = W[b] * dx + W[b + 1] * dy + W[b + 2] * dz; o.s0 = Math.min(s0, sb); o.s1 = Math.max(s0, sb); o.side = side * (an > 0 ? 1 : 1);
    let gr = groups.get(k); if (!gr) groups.set(k, (gr = [])); gr.push(o);
  }
  for (const gr of groups.values()) {
    for (const o of gr) {
      let cover = 0;
      for (const q of gr) if (q !== o && q.side !== o.side) cover += Math.max(0, Math.min(o.s1, q.s1) - Math.max(o.s0, q.s0));
      if (cover > 0.5 * o.len) { counts.seams++; continue; }
      counts.open++;
      edges.push({ a: o.a, b: o.b, len: o.len, w: o.w, n: [TN[o.t * 3], TN[o.t * 3 + 1], TN[o.t * 3 + 2]], o: true });
    }
  }
  // join collinear pieces meeting end to end into one stroke
  const at = new Map();
  edges.forEach((e, i) => { for (const p of [e.a, e.b]) { let l = at.get(p); if (!l) at.set(p, (l = [])); l.push(i); } });
  const dir = (e) => { const a = e.a * 3, b = e.b * 3; return [(W[b] - W[a]) / e.len, (W[b + 1] - W[a + 1]) / e.len, (W[b + 2] - W[a + 2]) / e.len]; };
  const used = new Uint8Array(edges.length);
  for (let i = 0; i < edges.length; i++) {
    if (used[i]) continue; used[i] = 1;
    const e = edges[i], d = dir(e); let A = e.a, B = e.b, w = e.w, n = e.n.slice();
    for (const end of [0, 1]) {
      let p = end ? B : A;
      for (;;) {
        const l = at.get(p); if (!l || l.length !== 2) break;
        const j = l[0] === i || used[l[0]] ? l[1] : l[0]; if (used[j]) break;
        const f = edges[j], fd = dir(f); if (Math.abs(fd[0] * d[0] + fd[1] * d[1] + fd[2] * d[2]) < 0.998 || Math.abs(Math.log((f.w + 0.05) / (w + 0.05))) > 1.2) break;
        used[j] = 1; counts.joined++; w = Math.min(w, f.w); n = [n[0] + f.n[0], n[1] + f.n[1], n[2] + f.n[2]];
        p = f.a === p ? f.b : f.a; if (end) B = p; else A = p;
      }
    }
    const a = A * 3, b = B * 3, nl = Math.hypot(...n) || 1;
    const len = Math.hypot(W[b] - W[a], W[b + 1] - W[a + 1], W[b + 2] - W[a + 2]);
    // far fewer strokes than edges: an illustrator draws the mass, the main members and only the
    // bigger trim; shingles, stones and small boxes are left to the paint
    const stone = mat === 2;
    const pr = w > 0.8 && len > 1.2 ? 3 : (stone ? w > 0.5 && len > 1.0 : w > 0.25 && len > 0.6) ? 2 : 1;
    if (pr === 1 && (stone || mat >= 3 || len < 0.8 || w < 0.12)) { counts.pruned = (counts.pruned || 0) + 1; continue; }
    out.push({ a: [W[a], W[a + 1], W[a + 2]], b: [W[b], W[b + 1], W[b + 2]], n: n.map((q) => q / nl), p: pr, o: !!e.o, mi, m: mat, u: unit ? unit[A] : -1 });
    const bk = (counts.byKind ||= {}); bk[mesh.name] = (bk[mesh.name] || 0) + 1;
  }
  // roof courses and a few stone joints on big faces (quads are stored as triangle pairs)
  const kind = mesh.name.replace("house-", "");
  if (kind === "clay" || kind === "slate" || kind === "stone") {
    for (let t = 0; t + 1 < nT; t += 2) {
      const area = TA[t] + TA[t + 1]; if (area < 3) continue;
      const nx = TN[t * 3], ny = TN[t * 3 + 1], nz = TN[t * 3 + 2];
      if (Math.abs(nx - TN[t * 3 + 3]) + Math.abs(ny - TN[t * 3 + 4]) + Math.abs(nz - TN[t * 3 + 5]) > 0.02) continue;
      const roof = kind !== "stone";
      if (roof ? !(ny > 0.3 && ny < 0.95) : Math.abs(ny) > 0.2) continue;
      // the face's corners, its level direction (along the eave) and its fall
      const vs = [...new Set([I[t * 3], I[t * 3 + 1], I[t * 3 + 2], I[t * 3 + 3], I[t * 3 + 4], I[t * 3 + 5]])].map((q) => [W[q * 3], W[q * 3 + 1], W[q * 3 + 2]]);
      let hx = -nz, hz = nx; const hl = Math.hypot(hx, hz) || 1; hx /= hl; hz /= hl;
      // fall direction in the plane: n x h
      const fx = ny * hz, fy = nz * hx - nx * hz, fz = -ny * hx;
      const proj = vs.map((p) => [p[0] * hx + p[2] * hz, p[0] * fx + p[1] * fy + p[2] * fz]);
      const u0 = Math.min(...proj.map((q) => q[0])), u1 = Math.max(...proj.map((q) => q[0])), f0 = Math.min(...proj.map((q) => q[1])), f1 = Math.max(...proj.map((q) => q[1]));
      const o = [vs[0][0], vs[0][1], vs[0][2]], po = proj[0];
      const pt = (uu, ff) => { const du = uu - po[0], df = ff - po[1]; return [o[0] + hx * du + fx * df, o[1] + fy * df, o[2] + hz * du + fz * df]; };
      const seed = hash1(o[0] * 1.37 + o[2] * 0.71 + o[1]);
      const step = roof ? (kind === "slate" ? 0.42 : 0.55) : 0.32;
      for (let ff = f0 + step * (0.6 + 0.4 * seed); ff < f1 - step * 0.4; ff += step) {
        // broken courses: a few pen runs along each, more often near the eave and verge
        let uu = u0 + 0.15;
        while (uu < u1 - 0.3) {
          const h = hash1(ff * 13.1 + uu * 3.7 + seed * 91), run = roof ? 0.6 + 2.2 * h : 0.25 + 0.5 * h;
          const edge = Math.min(uu - u0, u1 - uu - run, ff - f0, f1 - ff);   // courses drawn near the roof's edges, few elsewhere
          const keep = roof ? h < (edge < 1.4 ? 0.6 : 0.08) : h < 0.12 && ((uu - u0) < 1.2 || (u1 - uu) < 1.2);
          if (keep) {
            const e = Math.min(uu + run, u1 - 0.15);
            out.push({ a: pt(uu, ff), b: pt(e, ff + (hash1(uu * 7.1 + ff) - 0.5) * 0.03), n: [nx, ny, nz], p: roof ? 1 : 0, m: mat, u: unit ? unit[I[t * 3]] : -1 });
            if (roof) counts.courses++; else counts.joints++;
          }
          uu += run + (roof ? 0.3 + 1.4 * hash1(uu + ff * 5.3) : 0.2 + 0.6 * hash1(uu + ff * 5.3));
        }
      }
    }  }
}

function finishStrokes(out, counts) {
  // an open edge of one mesh running just beside a stroke of another (plaster stopping behind a
  // timber rail, a wall's edge behind its corner post) would double the line: drop it
  {
    const G = new Map(), C = 0.25, K = (cx, cy, cz) => ((cx + 8192) * 16384 + (cy + 8192)) * 16384 + (cz + 8192), key = (x, y, z) => K(Math.floor(x / C), Math.floor(y / C), Math.floor(z / C));
    const samples = (st, f) => { const L = Math.hypot(st.b[0] - st.a[0], st.b[1] - st.a[1], st.b[2] - st.a[2]), n = Math.max(1, Math.ceil(L / C)); for (let i = 0; i <= n; i++) { const t = i / n; f(st.a[0] + (st.b[0] - st.a[0]) * t, st.a[1] + (st.b[1] - st.a[1]) * t, st.a[2] + (st.b[2] - st.a[2]) * t); } };
    out.forEach((st, i) => { if (st.mi === undefined) return; samples(st, (x, y, z) => { const k = key(x, y, z); let l = G.get(k); if (!l) G.set(k, (l = [])); if (l[l.length - 1] !== i) l.push(i); }); });
    for (const st of out) { const d = [st.b[0] - st.a[0], st.b[1] - st.a[1], st.b[2] - st.a[2]], L = Math.hypot(...d) || 1; st._d = d.map((q) => q / L); st._L = L; }
    const dirOf = (st) => st._d;
    const drop = new Uint8Array(out.length);
    out.forEach((st, i) => {
      if (!st.o) return;
      const d = dirOf(st); let hit = 0, tot = 0;
      samples(st, (x, y, z) => {
        tot++;
        const cx = Math.floor(x / C), cy = Math.floor(y / C), cz = Math.floor(z / C);
        let found = false;
        for (let a = -1; a <= 1 && !found; a++) for (let b = -1; b <= 1 && !found; b++) for (let c = -1; c <= 1 && !found; c++) {
          const l = G.get(K(cx + a, cy + b, cz + c)); if (!l) continue;
          for (const j of l) { const q = out[j]; if (q.mi === st.mi || drop[j]) continue; const e = dirOf(q); if (Math.abs(e[0] * d[0] + e[1] * d[1] + e[2] * d[2]) < 0.985) continue;
            const v = [x - q.a[0], y - q.a[1], z - q.a[2]], t = v[0] * e[0] + v[1] * e[1] + v[2] * e[2], Lq = q._L;
            if (t < -0.05 || t > Lq + 0.05) continue;
            const r = Math.hypot(v[0] - e[0] * t, v[1] - e[1] * t, v[2] - e[2] * t); if (r < 0.09) { found = true; break; } }
        }
        if (found) hit++;
      });
      if (hit > 0.6 * tot) { drop[i] = 1; counts.doubled = (counts.doubled || 0) + 1; }
    });
    let w = 0; for (let i = 0; i < out.length; i++) if (!drop[i]) out[w++] = out[i]; out.length = w;
  }
  // a long edge is drawn as two or three overlapping pen strokes, not one ruler line: each piece
  // its own pressure, wobble and taper, overlapping the next a little
  {
    const n0 = out.length;
    for (let i = 0; i < n0; i++) {
      const st = out[i], L = Math.hypot(st.b[0] - st.a[0], st.b[1] - st.a[1], st.b[2] - st.a[2]);
      if (L < 2.4 || st.p < 2) continue;
      const h0 = hash1(st.a[0] * 3.1 + st.a[2] * 1.7 + st.a[1]), k = L < 5 ? 2 : 3;
      const cuts = [0]; for (let j = 1; j < k; j++) cuts.push((j + (hash1(h0 * 31 + j) - 0.5) * 0.5) / k); cuts.push(1);
      const lerp = (t) => [st.a[0] + (st.b[0] - st.a[0]) * t, st.a[1] + (st.b[1] - st.a[1]) * t, st.a[2] + (st.b[2] - st.a[2]) * t];
      const ov = Math.min(0.25, 0.06 * L) / L;
      for (let j = 0; j < k; j++) {
        const t0 = Math.max(0, cuts[j] - (j ? ov : 0)), t1 = Math.min(1, cuts[j + 1] + (j < k - 1 ? ov * 0.6 : 0));
        // (sag: the whole edge's bow, so the pieces still follow one sagging line)
        const piece = { ...st, a: lerp(t0), b: lerp(t1), s0: t0, s1: t1, full: [st.a, st.b], near: st.p === 3 };
        if (j === 0) out[i] = piece; else out.push(piece);
      }
      // far off, where a mass line is a hairline, one stroke stands for the pieces
      if (st.p === 3) out.push({ ...st, far: true });
      counts.split = (counts.split || 0) + 1;
    }
  }  counts.strokes = out.length; counts.byPriority = [0, 1, 2, 3].map((p) => out.filter((s) => s.p === p).length);
}

// ---- drawing ----
const TW = 4096;   // the stroke texture's width in texels (2 a stroke)
const FAR0 = 220, FAR1 = 420;   // mass lines fade out between these (m), and are left out beyond
const NOISE = `
  float h1(float x){ return fract(sin(x * 127.1 + 311.7) * 43758.5453); }
  float n1(float x){ float i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f); return mix(h1(i), h1(i + 1.0), f); }`;
const VS = `
  uniform highp sampler2D tS; uniform vec2 uRes; uniform float uScale, uStyleN, uStyleF, uResid; uniform vec3 uSunW;
  varying vec4 vA;   // alpha, lit (for lost and found), seed, material
  varying vec4 vM;   // stroke length (m), width (px), pixels a metre, sag (px)
  varying vec4 vE;   // drift (px), where the piece sits on its whole edge (t0, t1), priority
  varying float vT, vSW, vWW;
  ${NOISE}
  vec4 S(int i, int k){ int j = i * 2 + k; return texelFetch(tS, ivec2(j & ${TW - 1}, j >> 12), 0); }
  vec2 scr(vec4 c){ return c.xy / c.w * uRes * 0.5; }
  void main(){
    int i = gl_VertexID >> 2, c = gl_VertexID & 3;
    vec4 s0 = S(i, 0), s1 = S(i, 1);
    int w1 = int(s0.w + 0.5), w2 = int(s1.w + 0.5);
    vec3 aA = s0.xyz, aB = s1.xyz;
    float seed = float(w1 & 255) / 255.0, pr = float((w1 >> 8) & 3), mat = float((w1 >> 10) & 7), t0 = float((w1 >> 13) & 63) / 63.0;
    vec2 oc = vec2(float(w2 & 127), float((w2 >> 7) & 127)) / 127.0 * 2.0 - 1.0;
    vec3 aN = vec3(oc.x, 1.0 - abs(oc.x) - abs(oc.y), oc.y);
    if (((w2 >> 14) & 1) == 1) aN = vec3((1.0 - abs(oc.y)) * sign(oc.x + 1e-6), 1.0 - abs(oc.x) - abs(oc.y), (1.0 - abs(oc.x)) * sign(oc.y + 1e-6));
    aN = normalize(mat3(modelMatrix) * aN);
    float sagM = float((w2 >> 15) & 7) * 0.01, t1 = float((w2 >> 18) & 63) / 63.0;
    float t = float(c & 1), side = (c >> 1) == 0 ? -1.0 : 1.0;
    float len = max(distance(aA, aB), 1e-3);
    // the pen overshoots the corner a little (more on long strokes), and sometimes stops short
    float ov = clamp(len * 0.035, 0.02, 0.22) * (seed > 0.3 ? 1.0 : -0.4);
    float tt = mix(-ov / len, 1.0 + ov * (0.5 + seed) / len, t);
    vec3 Va = (modelViewMatrix * vec4(aA, 1.0)).xyz, Vb = (modelViewMatrix * vec4(aB, 1.0)).xyz;
    float nearZ = projectionMatrix[3][2] / (projectionMatrix[2][2] - 1.0) * 1.05;   // (the near plane, a little in front)
    if (Va.z > nearZ && Vb.z > nearZ) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); vA = vec4(0.0); return; }
    if (Va.z > nearZ) Va = mix(Va, Vb, (Va.z - nearZ) / (Va.z - Vb.z));
    if (Vb.z > nearZ) Vb = mix(Vb, Va, (Vb.z - nearZ) / (Vb.z - Va.z));
    vec3 Vp = mix(Va, Vb, tt);
    float dist = length(mix(Va, Vb, 0.5));   // (fade and weight from the middle: the same for the four corners)
    // drop out with distance, lowest priority first: near the full drawing; far only the mass lines, faint and fine
    float sN = 1.0 - smoothstep(uStyleN, uStyleF, dist);
    float a = pr > 2.5 ? mix(uResid * (1.0 - smoothstep(${FAR0.toFixed(1)}, ${FAR1.toFixed(1)}, dist)), 1.0, sN)
            : pr > 1.5 ? 1.0 - smoothstep(uStyleN * 0.8, uStyleF, dist)
            : pr > 0.5 ? 1.0 - smoothstep(uStyleN * 0.6, uStyleN * 1.25, dist) : 1.0 - smoothstep(10.0, 26.0, dist);
    // a pencil-like weight: the house's mass a little heavier, members, frames and texture finer
    // (about 2-2.5 px for a member at 6 m on a phone: a confident pen line, not a hairline)
    float w = (pr > 2.5 ? 3.4 : pr > 1.5 ? 3.0 : pr > 0.5 ? 2.2 : 1.4) * mix(0.5, clamp(14.0 / dist, 0.8, 1.25), sN);
    float lit = smoothstep(-0.1, 0.45, dot(normalize(aN), uSunW));
    w *= 1.0 + 0.3 * (1.0 - lit) - 0.05 * lit;                            // a little heavier in shade
    if (pr < 0.5) a *= 1.0 - 0.6 * lit;                                   // joints and pebbles mostly in the shade
    if (mat > 4.5) { a *= 0.6 * smoothstep(3.0, 9.0, dist); w *= 0.75; }     // the ruts: soft, and gone at your feet
    w *= uScale;
    if (a < 0.004) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); vA = vec4(0.0); return; }
    vec4 ca = projectionMatrix * vec4(Va, 1.0), cb = projectionMatrix * vec4(Vb, 1.0);
    vec2 d = scr(cb) - scr(ca); float dl = length(d);
    vec2 nrm = dl > 1e-4 ? vec2(-d.y, d.x) / dl : vec2(0.0, 1.0);
    float ppm = projectionMatrix[1][1] * uRes.y * 0.5 / max(-Vp.z, 0.05);   // pixels a metre here
    // the whole edge's sag (ridges, eaves, rails), as pixels across the stroke
    vec4 cp = projectionMatrix * vec4(Vp, 1.0);
    vec4 cs = projectionMatrix * vec4(Vp - mat3(viewMatrix) * vec3(0.0, sagM, 0.0), 1.0);
    float sagPx = dot(nrm, scr(cs) - scr(cp));
    // the hand's drift: a few cm a metre, more for timber and stone; and a fine tremor
    // (gentle: never more than a couple of pixels, so the line holds together close up)
    float drift = min(min(len, 3.0) * (mat == 2.0 ? 0.014 : mat == 1.0 ? 0.01 : mat == 3.0 ? 0.014 : 0.007) * ppm, mat == 3.0 ? 3.0 : 2.2);
    float H = 0.5 * w * 1.5 + abs(sagPx) + drift + 1.6 + (mat == 3.0 ? min(0.03 * ppm, 2.0) : 0.6);
    // pulled toward the eye so the line on an edge is not lost in its own faces
    float dv = length(Vp), pull = 0.012 + 0.0022 * dv + H / ppm * 0.6;
    Vp *= 1.0 - min(pull / dv, 0.5);
    cp = projectionMatrix * vec4(Vp, 1.0);
    cp.xy += nrm * side * H / (uRes * 0.5) * cp.w;
    gl_Position = cp;
    vT = tt; vSW = side * H * cp.w; vWW = cp.w;
    vA = vec4(a, lit * step(1.5, pr) * (1.0 - 0.85 * sN), seed, mat);
    vM = vec4(len, w, ppm, sagPx); vE = vec4(drift, t0, t1, pr);
  }`;
const FS = `
  uniform vec3 uInk; uniform float uK, uDbg;
  varying vec4 vA, vM, vE; varying float vT, vSW, vWW;
  ${NOISE}
  void main(){
    if (vA.x < 0.004) discard;
    float s = vSW / vWW;                                   // pixels across the quad (screen-linear)
    float seed = vA.z, mat = vA.w, len = vM.x, ppm = vM.z, tm = vT * len;   // metres along the stroke
    float te = clamp(mix(vE.y, vE.z, clamp(vT, 0.0, 1.0)), 0.0, 1.0);        // where on the whole edge
    // the line's path: the edge's sag, a slow drift, a finer tremor (each fixed in metres, so it
    // holds still as the eye moves), and each overlapping piece a little out of line with the next
    float fq = mat == 2.0 ? 1.3 : mat == 1.0 ? 0.55 : mat == 3.0 ? 2.2 : 0.4;
    float c = vM.w * sin(3.14159 * te)
            + (n1(tm * fq + seed * 37.0) - 0.5) * 2.0 * vE.x
            + (n1(tm * 4.7 + seed * 11.0) - 0.5) * min(0.5, 0.004 * ppm) * (mat == 3.0 ? 3.0 : 1.0)
            + (seed - 0.5) * min(1.2, 0.01 * ppm);
    // pressure: swells and eases along the stroke, presses at the start, tapers out at both ends
    float endM = min(0.2 * len, 0.35);
    float taper = smoothstep(0.0, endM, tm + 0.02) * smoothstep(0.0, endM * 1.4, len * (1.0 - vT) + 0.02);
    float press = (0.84 + 0.32 * n1(tm * 0.8 + seed * 5.0)) * (1.0 + 0.25 * exp(-tm * 6.0));
    if (mat == 3.0) press *= 0.65 + 0.7 * n1(tm * 9.0 + seed);        // thatch: ragged
    float hw = max(0.5 * vM.y * press * taper, 0.0);
    hw = max(hw, 0.55 * taper);
    float aa = mat == 3.0 ? 1.0 : 0.5;
    float cov = (1.0 - smoothstep(hw - aa, hw + aa, abs(s - c))) * min(1.0, hw * 2.2 + 0.15);
    // breaks: the pen lifts where strong light falls; stone and tile in broken runs
    float g = n1(tm * 1.3 + seed * 37.0);
    float lost = 1.0 - vA.y * (1.0 - smoothstep(0.25, 0.45, g));
    if (mat == 2.0 || mat == 4.0) lost *= smoothstep(0.12, 0.24, n1(tm * (mat == 2.0 ? 1.6 : 0.9) + seed * 13.0));
    // the tone: pencil, never a flat vector line
    float tone = 0.74 + 0.26 * n1(tm * 2.1 + seed * 7.0);
    float a = vA.x * cov * lost * tone * 0.95 * uK;
    if (uDbg > 0.5) { gl_FragColor = vec4(1.0, 0.0, 0.0, abs(s - c) < hw ? 1.0 : 0.2); return; }   // (checks: the quad and the line)
    if (a < 0.01) discard;
    gl_FragColor = vec4(uInk * (0.85 + 0.3 * n1(tm * 0.7 + seed * 3.0)), a);
  }`;

/// The ink lines: build(meshes, extra) finds the strokes (at once, or in idle slices with
/// { slices: true }); update(camera, w, h) keeps the index to the strokes near enough to show.
export class InkLines {
  constructor({ phone = false, sunW, styleN = 60, styleF = 140, resid = 0.4 } = {}) {
    this.phone = phone; this.n = 0; this.ready = false; this.on = true;
    this.geo = new THREE.BufferGeometry();
    this.geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e6);
    this.mat = new THREE.ShaderMaterial({
      uniforms: { tS: { value: null }, uRes: { value: new THREE.Vector2(400, 800) }, uScale: { value: 1 }, uStyleN: { value: styleN }, uStyleF: { value: styleF }, uResid: { value: resid },
        uSunW: sunW || { value: new THREE.Vector3(0, 1, 0) }, uInk: { value: new THREE.Color(0.2, 0.15, 0.11).convertSRGBToLinear() }, uK: { value: 1 }, uDbg: { value: 0 } },
      vertexShader: VS, fragmentShader: FS, transparent: true, side: THREE.DoubleSide, depthWrite: false, depthTest: true,
    });
    this.mesh = new THREE.Mesh(this.geo, this.mat);
    this.mesh.name = "ink-lines"; this.mesh.frustumCulled = false; this.mesh.visible = false; this.mesh.renderOrder = 2;
    this.mesh.raycast = () => {};
    this.last = new THREE.Vector3(1e9, 0, 0); this.tris = 0; this.stats = {};
    this.hidden = new Set(); this.kids = new Set(); this.local = null;
  }
  /// Find the strokes. Synchronous unless slices: then a few meshes each idle moment; done(stats) at the end.
  build(meshes, extra = null, { slices = false, done = () => {}, near = null, firstR = 150 } = {}) {
    const out = [], counts = newCounts(), t0 = performance.now(); let busy = 0, mi = 0, nFirst = 0;
    // nearest houses first: with slices, the lines within firstR of the eye are shown as soon as they are found
    if (near) {
      const c = new THREE.Vector3(), dd = new Map();
      for (const m of meshes) { if (!m.geometry.boundingSphere) m.geometry.computeBoundingSphere(); c.copy(m.geometry.boundingSphere.center).applyMatrix4(m.matrixWorld); dd.set(m, c.distanceTo(near)); }
      meshes = [...meshes].sort((a, b) => dd.get(a) - dd.get(b));
      nFirst = meshes.filter((m) => dd.get(m) < firstR).length;
    }
    const finish = (part = false) => {
      const t1 = performance.now();
      if (part) { const o = out.slice(); finishStrokes(o, { ...counts }); this.upload(this.phone ? o.filter((st) => st.p >= 1) : o); busy += performance.now() - t1; return; }
      finishStrokes(out, counts);
      if (extra) { for (const e of extra) out.push({ ...e, m: 5 }); counts.ground = extra.length; }
      const list = this.phone ? out.filter((st) => st.p >= 1) : out;   // phones: no stone joints or pebbles
      this.upload(list); busy += performance.now() - t1;
      this.stats = { ...counts, drawnStrokes: list.length, ms: Math.round(busy), wall: Math.round(performance.now() - t0) };
      done(this.stats);
    };
    if (!slices) { for (; mi < meshes.length; mi++) meshStrokes(meshes[mi], mi, counts, out); finish(); return this.stats; }
    const idle = typeof requestIdleCallback === "function" ? (f) => requestIdleCallback(f, { timeout: 200 }) : (f) => setTimeout(() => f({ timeRemaining: () => 8 }), 16);
    const step = (dl) => {
      const s = performance.now(), budget = Math.max(4, Math.min(10, dl && dl.timeRemaining ? dl.timeRemaining() : 8));
      const was = mi;
      while (mi < meshes.length && performance.now() - s < budget) meshStrokes(meshes[mi], mi++, counts, out);
      busy += performance.now() - s;
      if (nFirst > 0 && was < nFirst && mi >= nFirst && mi < meshes.length) { counts.firstMs = Math.round(performance.now() - t0); setTimeout(() => finish(true), 0); }
      if (mi < meshes.length) idle(step); else setTimeout(() => finish(), 0);
    };
    idle(step);
    return null;
  }
  /// The strokes into the texture, sorted into 32 m cells and inside each by priority.
  upload(list) {
    const CELL = 32, cells = new Map();
    for (const st of list) {
      const k = Math.floor((st.a[0] + st.b[0]) / 2 / CELL) + "," + Math.floor((st.a[2] + st.b[2]) / 2 / CELL);
      let c = cells.get(k); if (!c) cells.set(k, (c = { l: [], box: new THREE.Box3() })); c.l.push(st);
      c.box.expandByPoint(new THREE.Vector3(...st.a)); c.box.expandByPoint(new THREE.Vector3(...st.b));
    }
    const n = list.length, rows = Math.max(1, Math.ceil(n * 2 / TW)), D = new Float32Array(TW * rows * 4);
    const full = new Uint32Array(n * 6), parts = [], units = new Map(); let i = 0;
    for (const c of cells.values()) {
      // order in a cell: far-only mass lines | mass lines | their near pieces | members | trim | joints
      const rank = (st) => (st.far ? 0 : st.p === 3 ? (st.near ? 2 : 1) : 6 - st.p);
      c.l.sort((p, q) => rank(p) - rank(q));
      const start = i * 6, ends = [0, 0, 0, 0]; let farEnd = start, massEnd = start;
      for (const st of c.l) {
        const o = i * 8, seed = hash1(st.a[0] * 0.37 + st.a[1] * 1.71 + st.a[2] * 0.13 + i * 0.001);
        // sag: level edges of the mass and members, a few cm over their whole length (seeded by the edge)
        const fa = st.full ? st.full[0] : st.a, fb = st.full ? st.full[1] : st.b, FL = Math.hypot(fb[0] - fa[0], fb[1] - fa[1], fb[2] - fa[2]);
        const level = Math.abs(fb[1] - fa[1]) < 0.04 * FL && st.p >= 2 && FL > 2;
        const sg = level ? Math.min(0.07, 0.008 * FL) * (0.4 + 0.8 * hash1(fa[0] * 1.3 + fa[2] * 2.9 + fb[0])) : 0;
        // packed in two texels: a, b and two 24-bit words (seed, priority, material, piece start |
        // normal (octahedral, 7+7 bits), sag (4 bits), piece end)
        const q6 = (x) => Math.max(0, Math.min(63, Math.round(x * 63)));
        const w1 = Math.floor(seed * 255) + 256 * (st.p + 4 * ((st.m || 0) + 8 * q6(st.s0 ?? 0)));
        let nx = st.n[0], ny = st.n[1], nz = st.n[2]; const l1 = Math.abs(nx) + Math.abs(ny) + Math.abs(nz) || 1; nx /= l1; ny /= l1; nz /= l1;
        let ox = nx, oy = nz; if (ny < 0) { ox = (1 - Math.abs(nz)) * Math.sign(nx || 1); oy = (1 - Math.abs(nx)) * Math.sign(nz || 1); }
        const q7 = (x) => Math.max(0, Math.min(127, Math.round((x * 0.5 + 0.5) * 127)));
        const w2 = q7(ox) + 128 * (q7(oy) + 128 * ((ny < 0 ? 1 : 0) + 2 * (Math.min(7, Math.round(sg / 0.01)) + 8 * q6(st.s1 ?? 1))));
        D.set([st.a[0], st.a[1], st.a[2], w1, st.b[0], st.b[1], st.b[2], w2], o);
        const v = i * 4; full.set([v, v + 2, v + 1, v + 1, v + 2, v + 3], i * 6);
        if (st.u >= 0) { let l = units.get(st.u); if (!l) units.set(st.u, (l = [])); l.push(i); }
        i++;
        if (st.far) farEnd = i * 6; else if (st.p === 3 && !st.near) massEnd = i * 6;
        else for (let p = 0; p < 4; p++) if (st.p >= 3 - p) ends[p] = i * 6;
      }
      massEnd = Math.max(massEnd, farEnd);
      for (let p = 0; p < 4; p++) ends[p] = Math.max(ends[p], p ? ends[p - 1] : massEnd);
      parts.push({ start, farEnd, massEnd, ends, box: c.box.expandByScalar(1) });
    }
    if (this.tex) this.tex.dispose();
    this.tex = new THREE.DataTexture(D, TW, rows, THREE.RGBAFormat, THREE.FloatType); this.tex.needsUpdate = true;
    this.mat.uniforms.tS.value = this.tex;
    this.full = full; this.parts = parts; this.n = n; this.units = units;
    for (const u of this.hidden) this.hideUnit(u, true);
    this.idx = new THREE.BufferAttribute(new Uint32Array(full.length), 1); this.idx.setUsage(THREE.DynamicDrawUsage);
    this.geo.setIndex(this.idx); this.geo.setDrawRange(0, 0);
    this.ready = true; this.last.set(1e9, 0, 0);
  }
  /// Per frame: the index holds each cell's strokes as far down the priorities as its distance
  /// allows (rebuilt only when the eye has moved a few metres). Returns the triangles drawn.
  update(camera, w, h) {
    let kt = 0;
    for (const k of this.kids) { k.on = this.on; kt += k.update(camera, w, h); }
    this.mat.uniforms.uRes.value.set(w, h);
    this.mat.uniforms.uScale.value = Math.max(0.8, Math.min(h, w * 1.6) / 852);
    this.mesh.visible = this.ready && this.on;
    if (!this.mesh.visible) return kt;
    let e = camera.position;
    if (this.local) { this.local.updateMatrixWorld(); e = e.clone().applyMatrix4(this._inv.copy(this.local.matrixWorld).invert()); }
    if (e.distanceTo(this.last) < 4) return this.tris + kt;
    this.last.copy(e);
    const N = this.mat.uniforms.uStyleN.value, F = this.mat.uniforms.uStyleF.value, I = this.idx.array; let k = 0;
    const ph = this.phone ? 0.8 : 1;
    const put = (a, b) => { if (b > a) { I.set(this.full.subarray(a, b), k); k += b - a; } };
    for (const p of this.parts) {
      const d = p.box.distanceToPoint(e);
      if (d > FAR1) continue;
      // near: the pieces and the members, trim and joints by distance; far: one stroke an edge, mass lines only
      if (d < F * ph) put(p.farEnd, p.ends[d < 24 * ph ? 3 : d < N * 1.1 * ph ? 2 : 1]);
      else put(p.start, p.massEnd);
    }
    this.idx.clearUpdateRanges(); this.idx.addUpdateRange(0, k); this.idx.needsUpdate = true;
    this.geo.setDrawRange(0, k); this.tris = k / 3;
    return this.tris + kt;
  }
  /// The editor: a unit lifted out of the merged houses (moved, deleted) leaves its strokes out
  /// (on) or takes them back (off).
  hideUnit(u, on) {
    if (on) this.hidden.add(u); else this.hidden.delete(u);
    const l = this.units && this.units.get(u); if (!l) return;
    const F = this.full;
    for (const i of l) { const v = i * 4; if (on) F.fill(v, i * 6, i * 6 + 6); else F.set([v, v + 2, v + 1, v + 1, v + 2, v + 3], i * 6); }
    this.last.set(1e9, 0, 0);
  }
  /// The editor: strokes for a group of its own (a lifted unit, a new building), found at once in
  /// the group's own frame and drawn as its child, so they move, turn and squash with it.
  /// Returns a function that takes them away.
  forGroup(group) {
    const meshes = []; group.updateMatrixWorld(true);
    group.traverse((o) => { if (o.isMesh && /^house-(?!glass)/.test(o.name)) meshes.push(o); });
    if (!meshes.length) return () => {};
    const k = new InkLines({ phone: this.phone, sunW: this.mat.uniforms.uSunW, styleN: this.mat.uniforms.uStyleN.value, styleF: this.mat.uniforms.uStyleF.value, resid: this.mat.uniforms.uResid.value });
    k.local = group; k._inv = new THREE.Matrix4();
    const rel = group.matrixWorld.clone().invert(), out = [], counts = newCounts();
    meshes.forEach((m, mi) => meshStrokes(m, mi, counts, out, 0.06, rel));
    finishStrokes(out, counts);
    for (const st of out) st.u = -1;
    k.upload(this.phone ? out.filter((st) => st.p >= 1) : out);
    k.on = this.on; group.add(k.mesh); this.kids.add(k);
    return () => { this.kids.delete(k); if (k.mesh.parent) k.mesh.parent.remove(k.mesh); k.dispose(); };
  }
  dispose() { this.geo.dispose(); this.mat.dispose(); if (this.tex) this.tex.dispose(); }
}

/// The worn ways drawn as a pen would: two broken cart ruts down each lane, and here and there a
/// stone at the lane's edge (pebbles of three short strokes). Laid on the ground (hAt), in world
/// metres with y up and z = -map y, as the house strokes are. lanes: lanes.js's list.
export function laneStrokes(lanes, hAt) {
  const out = [], up = [0, 1, 0], P = (x, y) => [x, hAt(x, y) + 0.05, -y];
  for (const [li, ln] of lanes.entries()) {
    const p = ln.p; if (!p || p.length < 2) continue;
    let run = 0;
    for (let i = 1; i < p.length; i++) {
      const [x0, y0] = p[i - 1], [x1, y1] = p[i], L = Math.hypot(x1 - x0, y1 - y0); if (L < 0.05) continue;
      const fx = (x1 - x0) / L, fy = (y1 - y0) / L, ex = -fy, ey = fx;
      const hw = (ln.hw ? (ln.hw[i - 1] + ln.hw[i]) / 2 : ln.w / 2) || 1.5;
      // ruts: short pieces of 0.7-2.2 m with gaps, each wandering a little off the line
      for (const s of hw > 1.2 ? [-1, 1] : [0]) {
        const off = s * Math.min(0.8, hw * 0.38);
        for (let t = 0; t < L; ) {
          const h = hash1(li * 13.1 + i * 7.7 + t * 1.3 + s * 3.1), len = 0.7 + h * 1.5, gap = 0.9 + hash1(h * 91.3) * 2.6;
          const a = Math.min(L, t + len), j0 = (hash1(h * 17.1) - 0.5) * 0.25, j1 = (hash1(h * 23.9) - 0.5) * 0.25;
          if (a - t > 0.4) out.push({ a: P(x0 + fx * t + ex * (off + j0), y0 + fy * t + ey * (off + j0)), b: P(x0 + fx * a + ex * (off + j1), y0 + fy * a + ey * (off + j1)), n: up, p: 2 });
          t = a + gap;
        }
      }
      // stones near the edges, one every few metres
      for (let t = 0; t < L; t += 1.3) {
        const h = hash1(li * 5.3 + i * 11.9 + (run + t) * 0.77); if (h > 0.32) continue;
        const sd = (hash1(h * 41.7) < 0.5 ? -1 : 1) * hw * (0.55 + 0.4 * hash1(h * 7.3)), r = 0.07 + 0.09 * hash1(h * 13.7);
        const cx = x0 + fx * t + ex * sd, cy = y0 + fy * t + ey * sd, a0 = hash1(h * 3.3) * 6.28;
        const q = [0, 1, 2].map((k) => { const a = a0 + k * 2.2 + hash1(h * 5 + k) * 0.5; return [cx + Math.cos(a) * r, cy + Math.sin(a) * r * 0.75]; });
        for (let k = 0; k < 3; k++) if (k < 2 || hash1(h * 9.1) < 0.6) out.push({ a: P(...q[k]), b: P(...q[(k + 1) % 3]), n: up, p: 0 });
      }
      run += L;
    }
  }
  return out;
}
