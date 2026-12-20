// Computed light for the corner: how much of the sky each spot of ground sees, and how much light
// the walls, roofs, crowns and ground round it throw back onto it. Rays are traced from every
// ground texel over the hemisphere against a two-layer height field of the scene (ground, house
// masses with their real eaves and ridges, the church, tree crowns as soft ellipsoids). The result
// does not depend on the hour or the weather: the shaders multiply it by the light of the moment,
// so the live sky, cloud, rain, snow and night all reuse one bake.
//
// It is stored in 32 m tiles, so an edit (a house or tree added, moved or taken away) re-traces
// only the tiles within reach of it (bake.rebake(x, y, r)). Nothing of it is saved: a territory is
// the place and its edits, and the bake is recomputed on load in a few hundred milliseconds.
//
// The texture (RGBA8, 2 texels per metre): r = sky seen (cosine weighted, crowns let a little
// through), g = light thrown back (occluded part of the sky weighted by what it hit: plaster and
// mud more, foliage and slate less), b, a = the bent normal's plan direction (where the open sky is).
import * as THREE from "three";

export const BAKE = { tBake: { value: null }, uBakeS: { value: 1 }, uBakeOn: { value: 0 }, uBounce: { value: new THREE.Color(0, 0, 0) } };

// the hemisphere: two rings of eight and the zenith, cosine weighted
const DIRS = [];
for (const [el, n, off, w] of [[16, 8, 0, 0.27], [42, 8, 0.5, 0.6], [72, 6, 0.25, 0.85], [90, 1, 0, 1.0]]) {
  for (let k = 0; k < n; k++) {
    const a = ((k + off) / n) * Math.PI * 2, e = (el * Math.PI) / 180;
    DIRS.push({ x: Math.cos(a) * Math.cos(e), y: Math.sin(a) * Math.cos(e), z: Math.sin(e), w: w * Math.sin(e) });
  }
}
const WSUM = DIRS.reduce((s, d) => s + d.w, 0);

/// Build the bake. occ: { boxes: [{ c, u, a, b, eave, ridge, alb }], crowns: [{ x, y, z, r, h }] },
/// hAt(x, y): ground height. S: half size in metres. Returns { texture, rebake, ms, bytes }.
export function buildBake({ occ, hAt, S, texelsPerM = 2 }) {
  const CS = 1, N = Math.ceil((2 * S) / CS);          // occluder grid, 1 m
  const top = new Float32Array(N * N), bot = new Float32Array(N * N), alb = new Float32Array(N * N), soft = new Uint8Array(N * N);
  const T = Math.round(2 * S * texelsPerM), data = new Uint8Array(T * T * 4);
  const tex = new THREE.DataTexture(data, T, T, THREE.RGBAFormat);
  tex.magFilter = THREE.LinearFilter; tex.minFilter = THREE.LinearFilter; tex.colorSpace = THREE.NoColorSpace; tex.needsUpdate = true;
  const gnd = new Float32Array(N * N);

  function fillOcc() {
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const o = j * N + i, g = hAt(i * CS - S + 0.5, j * CS - S + 0.5); gnd[o] = top[o] = g; bot[o] = -1e9; alb[o] = 0.25; soft[o] = 0; }
    for (const b of occ.boxes) {
      const v = [-b.u[1], b.u[0]], R = Math.hypot(b.a, b.b) + 1;
      const i0 = Math.max(0, Math.floor((b.c[0] - R + S) / CS)), i1 = Math.min(N - 1, Math.ceil((b.c[0] + R + S) / CS));
      const j0 = Math.max(0, Math.floor((b.c[1] - R + S) / CS)), j1 = Math.min(N - 1, Math.ceil((b.c[1] + R + S) / CS));
      for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
        const x = i * CS - S + 0.5 - b.c[0], y = j * CS - S + 0.5 - b.c[1], s = x * b.u[0] + y * b.u[1], t = x * v[0] + y * v[1];
        if (Math.abs(s) > b.a || Math.abs(t) > b.b) continue;
        const h = b.ridge > b.eave ? b.eave + (b.ridge - b.eave) * (1 - Math.abs(t) / b.b) : b.eave, o = j * N + i;
        if (h > top[o] || soft[o]) { top[o] = h; bot[o] = -1e9; alb[o] = b.alb ?? 0.4; soft[o] = 0; }
      }
    }
    for (const c of occ.crowns) {
      const i0 = Math.max(0, Math.floor((c.x - c.r + S) / CS)), i1 = Math.min(N - 1, Math.ceil((c.x + c.r + S) / CS));
      const j0 = Math.max(0, Math.floor((c.y - c.r + S) / CS)), j1 = Math.min(N - 1, Math.ceil((c.y + c.r + S) / CS));
      for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
        const dx = i * CS - S + 0.5 - c.x, dy = j * CS - S + 0.5 - c.y, q = 1 - (dx * dx + dy * dy) / (c.r * c.r);
        if (q <= 0) continue;
        const o = j * N + i, hh = c.h * Math.sqrt(q), t = c.z + hh, b0 = c.z - hh * 0.75;
        if (t > top[o]) { if (top[o] <= gnd[o] + 0.01 || soft[o]) { bot[o] = soft[o] ? Math.min(bot[o], b0) : b0; } top[o] = t; alb[o] = 0.1; soft[o] = 1; }
      }
    }
  }

  // trace the texels of one tile
  const TT = Math.round(32 * texelsPerM), tiles = Math.ceil(T / TT);
  function traceTile(ti, tj) {
    for (let y = tj * TT; y < Math.min(T, (tj + 1) * TT); y++) for (let x = ti * TT; x < Math.min(T, (ti + 1) * TT); x++) {
      const px = (x + 0.5) / texelsPerM - S, py = (y + 0.5) / texelsPerM - S;
      const ci = Math.floor((px + S) / CS), cj = Math.floor((py + S) / CS);
      // the point: on the ground, or on a roof where a house stands (sky there is open)
      const o0 = cj * N + ci, onTop = ci >= 0 && cj >= 0 && ci < N && cj < N && !soft[o0] && top[o0] > gnd[o0] + 0.5;
      const z0 = (onTop ? top[o0] : hAt(px, py)) + 0.25;
      let vis = 0, bounce = 0, bx = 0, by = 0;
      for (const d of DIRS) {
        let t = 0.6, through = 1, hitA = 0;
        while (t < 70) {
          const sx = px + d.x * t, sy = py + d.y * t, sz = z0 + d.z * t;
          const i = Math.floor((sx + S) / CS), j = Math.floor((sy + S) / CS);
          if (i < 0 || j < 0 || i >= N || j >= N || sz > 60) break;
          const o = j * N + i;
          if (sz < top[o] && sz > bot[o]) {
            if (soft[o]) { through *= 0.55; hitA = Math.max(hitA, alb[o]); if (through < 0.08) break; }
            else { through = 0; hitA = alb[o]; break; }
          }
          t += 0.45 + t * 0.12;
        }
        vis += d.w * through; bounce += d.w * (1 - through) * hitA;
        bx += d.x * d.w * through; by += d.y * d.w * through;
      }
      const k = (y * T + x) * 4, bl = Math.hypot(bx, by) || 1, bk = Math.min(1, bl / (vis + 1e-3));
      data[k] = Math.round(255 * Math.min(1, vis / WSUM)); data[k + 1] = Math.round(255 * Math.min(1, (bounce / WSUM) * 2.5));
      data[k + 2] = Math.round(127.5 + 127 * (bx / bl) * bk); data[k + 3] = Math.round(127.5 + 127 * (by / bl) * bk);
    }
  }
  const t0 = performance.now();
  fillOcc();
  for (let tj = 0; tj < tiles; tj++) for (let ti = 0; ti < tiles; ti++) traceTile(ti, tj);
  tex.needsUpdate = true;
  const ms = performance.now() - t0;
  BAKE.tBake.value = tex; BAKE.uBakeS.value = S; BAKE.uBakeOn.value = 1;
  /// After an edit: refill the occluders, re-trace only the tiles within r metres of (x, y).
  function rebake(x, y, r = 36) {
    const t1 = performance.now();
    fillOcc();
    const a0 = Math.max(0, Math.floor(((x - r + S) * texelsPerM) / TT)), a1 = Math.min(tiles - 1, Math.floor(((x + r + S) * texelsPerM) / TT));
    const b0 = Math.max(0, Math.floor(((y - r + S) * texelsPerM) / TT)), b1 = Math.min(tiles - 1, Math.floor(((y + r + S) * texelsPerM) / TT));
    let n = 0;
    for (let tj = b0; tj <= b1; tj++) for (let ti = a0; ti <= a1; ti++) { traceTile(ti, tj); n++; }
    tex.needsUpdate = true;
    return { ms: performance.now() - t1, tiles: n };
  }
  return { texture: tex, rebake, ms, bytes: data.length + N * N * 14, texels: T, tiles: tiles * tiles };
}

/// GLSL for the shaders that read the bake: sky seen and light thrown back at a world point
/// (three's axes), with the plan direction of the open sky.
export const BAKE_GLSL = `uniform sampler2D tBake; uniform float uBakeS, uBakeOn; uniform vec3 uBounce;
  vec4 bakeAt(vec3 wp){ vec2 uv = vec2(wp.x, -wp.z) / (2.0 * uBakeS) + 0.5;
    vec4 b = texture2D(tBake, uv); float inside = step(0.0, uv.x) * step(uv.x, 1.0) * step(0.0, uv.y) * step(uv.y, 1.0) * uBakeOn;
    return mix(vec4(1.0, 0.0, 0.5, 0.5), b, inside); }`;
