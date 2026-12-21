// Authored ink lines: the pen strokes an illustrator would put on the houses and the church,
// found once from the generated geometry (not from the picture), so they sit exactly on the
// real ridges, eaves, timbers and reveals and never crawl.
//  - Feature edges of each house mesh: creases (the faces either side turn by more than ~25
//    degrees) and open edges that are not just a seam between two pieces of one flat wall.
//  - Each edge gets a priority from the size of the faces it bounds: a house's mass (ridges,
//    eaves, corners: both faces wide) 3; members (timbers, reveals, frames) 2; trim 1. Roof
//    courses (1) and a few stone joints (0) are added on the big roof and wall faces.
//  - Collinear pieces are joined into one stroke, so a pen line runs the length of an eave.
//  - Drawn as screen-facing ribbons (5 rows a stroke), tapered at both ends, bowed a little
//    and overshooting the corner like a pen, the wobble taken from noise fixed to the world.
//    Width falls with distance, heavier on the side away from the sun; low priorities drop out
//    first with distance. Hidden parts are cut against the scene's depth, so the strokes go
//    into their own small picture (one channel) that the ink pass lays over the frame.
import * as THREE from "three";

const ROWS = [0, 0.14, 0.5, 0.86, 1];

function hash1(x) { const s = Math.sin(x * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); }

/// Feature strokes of a set of meshes (world space). Returns { strokes: [{a, b, n, p, w}], counts }.
export function featureStrokes(meshes, { minLen = 0.06 } = {}) {
  const out = [];
  const counts = { edges: 0, crease: 0, open: 0, seams: 0, joined: 0, courses: 0, joints: 0 };
  const v = new THREE.Vector3();
  let mi = -1;
  for (const mesh of meshes) {
    mi++;
    const g = mesh.geometry, P = g.attributes.position, I = g.index ? g.index.array : null;
    if (!I) continue;
    mesh.updateMatrixWorld();
    const M = mesh.matrixWorld, nV = P.count;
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
      const pr = w > 0.8 && len > 1.2 ? 3 : w > 0.12 ? 2 : 1;
      if (pr === 1 && (len < 0.3 || w < 0.03)) { counts.pruned = (counts.pruned || 0) + 1; continue; }
      out.push({ a: [W[a], W[a + 1], W[a + 2]], b: [W[b], W[b + 1], W[b + 2]], n: n.map((q) => q / nl), p: pr, o: !!e.o, mi });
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
              out.push({ a: pt(uu, ff), b: pt(e, ff + (hash1(uu * 7.1 + ff) - 0.5) * 0.03), n: [nx, ny, nz], p: roof ? 1 : 0 });
              if (roof) counts.courses++; else counts.joints++;
            }
            uu += run + (roof ? 0.3 + 1.4 * hash1(uu + ff * 5.3) : 0.2 + 0.6 * hash1(uu + ff * 5.3));
          }
        }
      }
    }
  }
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
        const piece = { ...st, a: lerp(t0), b: lerp(t1), s0: t0, s1: t1, full: [st.a, st.b] };
        if (j === 0) out[i] = piece; else out.push(piece);
      }
      counts.split = (counts.split || 0) + 1;
    }
  }
  counts.strokes = out.length; counts.byPriority = [0, 1, 2, 3].map((p) => out.filter((s) => s.p === p).length);
  return { strokes: out, counts };
}

const VS = `
  attribute vec3 aA, aB, aN; attribute vec4 aP;   // aP: row t, side, seed, priority
  uniform vec2 uRes; uniform float uScale, uNear, uStyleN, uStyleF, uResid; uniform vec3 uSunW, uCamPos;
  attribute vec3 aSag;   // the whole edge's sag for this piece: depth (m) and where the piece sits on the edge (t0, t1)
  varying float vSide, vA, vZ, vT, vLen, vSeed, vLit;
  float hh(vec3 p){ p = fract(p * vec3(0.1031, 0.1030, 0.0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
  float n3(vec3 p){ vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(mix(hh(i), hh(i + vec3(1, 0, 0)), f.x), mix(hh(i + vec3(0, 1, 0)), hh(i + vec3(1, 1, 0)), f.x), f.y),
               mix(mix(hh(i + vec3(0, 0, 1)), hh(i + vec3(1, 0, 1)), f.x), mix(hh(i + vec3(0, 1, 1)), hh(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
  void main(){
    float t = aP.x, side = aP.y, seed = aP.z, pr = aP.w;
    float len = distance(aA, aB);
    // the pen overshoots the corner a little (more on long strokes), and sometimes stops short
    float ov = clamp(len * 0.035, 0.02, 0.22) * (seed > 0.3 ? 1.0 : -0.4);
    float tt = mix(-ov / len, 1.0 + ov * (0.5 + seed) / len, t);
    vec3 Wp = mix(aA, aB, tt);
    // lived in: long level edges (ridges, eaves, rails) sag a few centimetres along their whole length
    float te = mix(aSag.y, aSag.z, clamp(tt, 0.0, 1.0)), sag = aSag.x * sin(3.14159 * clamp(te, 0.0, 1.0));
    vec3 Wa = aA, Wb = aB; float ta = clamp(tt, 0.0, 1.0);
    vec3 Va = (viewMatrix * vec4(Wa, 1.0)).xyz, Vb = (viewMatrix * vec4(Wb, 1.0)).xyz;
    // keep the stroke's ends in front of the eye
    if (Va.z > -uNear && Vb.z > -uNear) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); vA = 0.0; return; }
    if (Va.z > -uNear) Va = mix(Va, Vb, (Va.z + uNear) / (Va.z - Vb.z));
    if (Vb.z > -uNear) Vb = mix(Vb, Va, (Vb.z + uNear) / (Vb.z - Va.z));
    vec3 Vp = mix(Va, Vb, clamp(tt, -0.2, 1.2)) - (mat3(viewMatrix) * vec3(0.0, sag, 0.0));
    vec4 ca = projectionMatrix * vec4(Va, 1.0), cb = projectionMatrix * vec4(Vb, 1.0), cp = projectionMatrix * vec4(Vp, 1.0);
    vec2 sa = ca.xy / ca.w * uRes, sb = cb.xy / cb.w * uRes; vec2 d = sb - sa; float dl = length(d);
    vec2 nrm = dl > 1e-4 ? vec2(-d.y, d.x) / dl : vec2(0.0, 1.0);
    float dist = -Vp.z;
    // drop out with distance, lowest priority first
    // near the full drawing; far only the mass lines (ridges, eaves, corners) stay, faint and fine
    float sN = 1.0 - smoothstep(uStyleN, uStyleF, dist);
    float a = pr > 2.5 ? mix(uResid * (1.0 - smoothstep(500.0, 1400.0, dist)), 1.0, sN)
            : pr > 1.5 ? 1.0 - smoothstep(uStyleN * 0.8, uStyleF, dist)
            : pr > 0.5 ? 1.0 - smoothstep(uStyleN * 0.6, uStyleN * 1.25, dist) : 1.0 - smoothstep(10.0, 26.0, dist);
    // weight: heavier near, on the house's mass, and on the side away from the sun
    // a pencil-like line: medium-fine and fairly even; the house's mass lines a little heavier,
    // members, frames and texture finer (the outer silhouette is the screen-space outline)
    float w = (pr > 2.5 ? 1.3 : pr > 1.5 ? 1.0 : pr > 0.5 ? 0.72 : 0.62) * mix(0.55, clamp(22.0 / dist, 0.75, 1.45), sN);
    float lit = smoothstep(-0.1, 0.45, dot(normalize(aN), uSunW));
    w *= 1.0 + 0.3 * (1.0 - lit) - 0.05 * lit;                         // a little heavier in shade, finer in the light
    if (pr < 0.5) a *= 1.0 - 0.6 * lit;                                // stone joints and pebbles mostly where the shade is
    w *= 0.8 + 0.45 * n3(Wp * 0.9 + seed * 17.0);                         // the pen's pressure
    w *= smoothstep(0.0, 0.16, t) * smoothstep(1.0, 0.84, t) * 0.75 + 0.25 * step(0.01, t) * step(t, 0.99);   // tapered ends
    w *= uScale;
    // the hand's wobble: a bow across the stroke, fixed to the world
    float bow = (n3(mix(aA, aB, 0.5) * 0.7 + 3.0) - 0.5) * 2.2 * min(dl / 120.0, 1.0) * sin(3.14159 * clamp(t, 0.0, 1.0));
    bow += (n3(Wp * 1.6 + 11.0) - 0.5) * 0.9;
    vec2 off = nrm * (side * max(w, 0.5) * 0.5 + bow * uScale);
    cp.xy += off * 2.0 / uRes * cp.w;
    cp.z -= 0.0015 * cp.w;
    gl_Position = cp; vSide = side; vA = a * (w < 0.5 ? w / 0.5 : 1.0); vZ = dist; vT = tt; vLen = len; vSeed = seed; vLit = lit * step(1.5, pr) * (1.0 - 0.85 * sN);   // lost-and-found mostly in the middle distance: up close every house is drawn
  }`;
const FS = `
  uniform sampler2D tDepth; uniform mat4 uProj; uniform vec2 uRes; varying float vSide, vA, vZ, vT, vLen, vSeed, vLit;
  float hs(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
  float zLin(float d){ return uProj[3][2] / (d * 2.0 - 1.0 + uProj[2][2]); }
  void main(){
    if (vA < 0.01) discard;
    float zs = zLin(texture2D(tDepth, gl_FragCoord.xy / uRes).r);
    // hidden behind something nearer: gone (a little tolerance, the stroke lies on the surface)
    float tol = 0.012 + zs * 0.0015 + fwidth(zs) * 3.0;   // (walls seen edge-on change depth fast across a pixel)
    float vis = 1.0 - smoothstep(zs + tol, zs + tol * 2.5 + 0.03, vZ);
    float cov = 1.0 - smoothstep(0.55, 1.0, abs(vSide));
    // lost and found: where strong light falls on an edge the line breaks up and goes
    float x = vT * vLen * 1.3 + vSeed * 37.0, i = floor(x), f = fract(x);
    float g = mix(fract(sin(i * 91.7 + vSeed) * 4375.5), fract(sin((i + 1.0) * 91.7 + vSeed) * 4375.5), f * f * (3.0 - 2.0 * f));
    float lost = 1.0 - vLit * (1.0 - smoothstep(0.25, 0.45, g));
    // pencil grain along the stroke (fixed to the stroke, so it does not swim), and 70-85 % ink
    float grain = 1.0 + 0.0 * hs(vec2(floor(vT * vLen * 60.0), vSeed * 97.0 + floor(vSide * 2.0)));
    float a = vA * vis * cov * lost * grain * (0.82 + 0.12 * vSeed); if (a < 0.01) discard;
    gl_FragColor = vec4(a, 0.0, 0.0, 1.0);
  }`;

/// The stroke meshes: the strokes sorted into 120 m cells (each culled to the view on its own),
/// and inside a cell by priority, so update(camera) can draw only the mass lines of far cells.
export function strokeMesh(strokes, shared) {
  const R = ROWS.length, CELL = 120;
  const mat = new THREE.ShaderMaterial({
    uniforms: { ...shared, uNear: { value: 0.1 } }, vertexShader: VS, fragmentShader: FS,
    depthTest: false, depthWrite: false, transparent: true, side: THREE.DoubleSide,
    blending: THREE.CustomBlending, blendEquation: THREE.MaxEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor,
  });
  const cells = new Map();
  // the mass lines and members in big cells (few draws from the air); the fine detail (courses,
  // trim, joints: only drawn within ~40 m) in small cells, so near views do not carry the whole town's
  for (const st of strokes) {
    const fine = st.p <= 1, cs = fine ? CELL / 3 : CELL;
    const k = (fine ? "f" : "") + Math.floor((st.a[0] + st.b[0]) / 2 / cs) + "," + Math.floor((st.a[2] + st.b[2]) / 2 / cs);
    let c = cells.get(k); if (!c) cells.set(k, (c = [])); c.push(st);
  }
  const mesh = new THREE.Group(); mesh.name = "ink-strokes";
  const parts = []; let tris = 0;
  for (const [ck, list] of cells) {
    list.sort((p, q) => q.p - p.p);
    const n = list.length, nv = n * R * 2;
    const A = new Float32Array(nv * 3), B = new Float32Array(nv * 3), N = new Float32Array(nv * 3), Pp = new Float32Array(nv * 4), SG = new Float32Array(nv * 3);
    const idx = new Uint32Array(n * (R - 1) * 6), ends = [0, 0, 0, 0];   // index count where each priority ends (3, 2, 1, 0)
    let vi = 0, ii = 0;
    list.forEach((st, k) => {
      const seed = hash1(st.a[0] * 0.37 + st.a[1] * 1.71 + st.a[2] * 0.13 + k * 0.001), v0 = vi;
      // sag: level edges of the mass and members, a few cm over their whole length (seeded by the edge)
      const fa = st.full ? st.full[0] : st.a, fb = st.full ? st.full[1] : st.b, FL = Math.hypot(fb[0] - fa[0], fb[1] - fa[1], fb[2] - fa[2]);
      const level = Math.abs(fb[1] - fa[1]) < 0.04 * FL && st.p >= 2 && FL > 2;
      const sg = level ? Math.min(0.07, 0.008 * FL) * (0.4 + 0.8 * hash1(fa[0] * 1.3 + fa[2] * 2.9 + fb[0])) : 0;
      const sag = [sg, st.s0 ?? 0, st.s1 ?? 1];
      for (let r = 0; r < R; r++) for (const side of [-1, 1]) { A.set(st.a, vi * 3); B.set(st.b, vi * 3); N.set(st.n, vi * 3); SG.set(sag, vi * 3); Pp.set([ROWS[r], side, seed, st.p], vi * 4); vi++; }
      for (let r = 0; r < R - 1; r++) { const q = v0 + r * 2; idx.set([q, q + 1, q + 3, q, q + 3, q + 2], ii); ii += 6; }
      for (let p = 0; p < 4; p++) if (st.p >= 3 - p) ends[p] = ii;
    });
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(A, 3));   // (bounds only; the shader uses aA/aB)
    g.setAttribute("aA", new THREE.BufferAttribute(A, 3)); g.setAttribute("aB", new THREE.BufferAttribute(B, 3));
    g.setAttribute("aN", new THREE.BufferAttribute(N, 3)); g.setAttribute("aSag", new THREE.BufferAttribute(SG, 3)); g.setAttribute("aP", new THREE.BufferAttribute(Pp, 4));
    g.setIndex(new THREE.BufferAttribute(idx, 1)); g.computeBoundingSphere();
    g.boundingSphere.radius += 4;   // (strokes reach past their first ends)
    const m = new THREE.Mesh(g, mat); m.name = "ink-cell"; mesh.add(m);
    g.computeBoundingBox(); g.boundingBox.expandByScalar(4);
    parts.push({ m, ends, box: g.boundingBox, fine: ck[0] === "f" }); tris += idx.length / 3;
  }
  /// Per frame: far cells keep only their mass lines (priority 3), middle ones add the members.
  function update(camera, near, far) {
    const e = camera.position; let drawn = 0;
    for (const p of parts) {
      const d = p.box.distanceToPoint(e);
      const lvl = p.fine ? (d > near * 1.3 ? -1 : 3) : d > far ? 0 : 1;   // (fine: priority 0-1 fade out by 1.25 near)
      p.m.visible = lvl >= 0 && p.ends[lvl] > 0; if (!p.m.visible) continue;
      p.m.geometry.setDrawRange(0, p.ends[lvl]); drawn += p.ends[lvl] / 3;
    }
    return drawn;
  }
  return { mesh, tris, material: mat, update, cells: parts.length };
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
      // ruts: pieces of 1.5-4 m with gaps, each wandering a little off the line
      for (const s of hw > 1.2 ? [-1, 1] : [0]) {
        const off = s * Math.min(0.8, hw * 0.38);
        for (let t = 0; t < L; ) {
          const h = hash1(li * 13.1 + i * 7.7 + t * 1.3 + s * 3.1), len = 1.5 + h * 2.5, gap = 0.6 + hash1(h * 91.3) * 2.2;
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
