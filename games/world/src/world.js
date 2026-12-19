// The real ground, redrawn. Takes the small scene file tools/prep.py makes from open map data
// (house outlines, roads, water, woods) and builds a 3D world from it in one of the games'
// styles. Nothing here knows which place it is drawing: any scene file works.
import * as THREE from "three";
import { mergeVertices } from "three/addons/utils/BufferGeometryUtils.js";
import { rng } from "./world-tools.js";

// ---- small tools -------------------------------------------------------------------------------
export { rng };
const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const lerp = (a, b, t) => a + (b - a) * t;
const hex = (h) => [(h >> 16) & 255, (h >> 8) & 255, h & 255];
const css = (h, a = 1) => `rgba(${hex(h).join(",")},${a})`;

/// Smooth noise in 0...1, a few layers deep.
function makeNoise(seed) {
  const r = rng(seed), N = 256, g = new Float32Array(N * N);
  for (let i = 0; i < g.length; i++) g[i] = r();
  const at = (x, y) => g[((y & 255) << 8) | (x & 255)];
  const one = (x, y) => {
    const xi = Math.floor(x), yi = Math.floor(y), fx = x - xi, fy = y - yi;
    const u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy);
    return lerp(lerp(at(xi, yi), at(xi + 1, yi), u), lerp(at(xi, yi + 1), at(xi + 1, yi + 1), u), v);
  };
  return (x, y, oct = 4) => {
    let s = 0, a = 0.5, n = 0;
    for (let o = 0; o < oct; o++) { s += one(x, y) * a; n += a; x *= 2.03; y *= 2.03; a *= 0.5; }
    return s / n;
  };
}

// ---- the looks ---------------------------------------------------------------------------------
export const THEMES = {
  // Late light over a walled realm: warm sun, blue shade, lit windows and lanterns.
  fantasy: {
    sun: 0xffc48a, sunPower: 4.2, sunDir: [-0.58, 0.62, 0.5],
    skyLight: 0x9db0de, groundLight: 0x4a3c2a, ambient: 2.6,
    fog: 0x4b5273, fogDensity: 0.00105, exposure: 1.3,
    ground: [0x2c4426, 0x48652f, 0x70823c, 0x8b7b3e], woodFloor: 0x1d2f1b,
    pitch: 0x6c9443, play: 0xb39a64, trail: 0x9a7f52, trailEdge: 0x4a3b24,
    road: 0x8b7d66, roadEdge: 0x3a3226, main: 0xa1978a, mainEdge: 0x554c40,
    water: 0x1d5564, waterRim: 0x79c4c0, waterGlow: 0x000000,
    wall: [0xdccfb2, 0xcdbb98, 0xe4d9c4, 0xb9a98a, 0xc9b9a2], roof: [0x6a7896, 0xb05c3c, 0x8a8548, 0x8c3f36, 0x5f7570, 0xa27c44],
    trunk: 0x4a3524, leaf: [0x2a5527, 0x35692f, 0x437a34, 0x244a33, 0x4f7f38, 0x2f6048], accent: [0xb98a34, 0x9a4a30, 0xc4a04a], accentShare: 0.035,
    glow: 0xffb35c, bloom: 0.55,
    rivers: true,          // the big roads run with water; the lanes stay lanes
    detail: { grass: ["grass", 9], wood: ["leaves", 10], trail: ["dirt", 6], road: ["cobbles", 6.5] },
  },
  // After the end: flat sick light, ash, dead trees, roofs fallen in.
  apocalypse: {
    sun: 0xf0e2b0, sunPower: 3.6, sunDir: [-0.45, 0.66, 0.42],
    skyLight: 0xaab090, groundLight: 0x3a352a, ambient: 2.1,
    fog: 0x8d916f, fogDensity: 0.0012, exposure: 1.25,
    ground: [0x5c5747, 0x7a7259, 0x918864, 0x2a2622], woodFloor: 0x3a372f,
    pitch: 0x67583a, play: 0x5d4636, trail: 0x544d3d, trailEdge: 0x26231d,
    road: 0x333332, roadEdge: 0x1b1a18, main: 0x3a3a38, mainEdge: 0x1d1c1a,
    water: 0x3f6a22, waterRim: 0xa6dc3c, waterGlow: 0x4f8f1a,
    wall: [0x8f8c80, 0x7a776c, 0x9a9484, 0x6c675c, 0x857a6a], roof: [0x3a3936, 0x5a3d2c, 0x44423c, 0x2e2d2b, 0x4d4638],
    trunk: 0x2b2622, leaf: [0x4d4a2c, 0x5a5232, 0x3f3d28], accent: [0x6a4a2a], accentShare: 0.1,
    glow: 0xff7a2a, bloom: 0.45,
    detail: { grass: ["ash", 11], wood: ["mud", 10], trail: ["cracked", 7], road: ["asphalt", 13] },
  },
};

// ---- painting the ground -----------------------------------------------------------------------
function paintGround(scene, T, name, size, art = {}) {
  const S = size, half = scene.half, k = S / (2 * half);
  const cv = document.createElement("canvas");
  cv.width = cv.height = S;
  const c = cv.getContext("2d");
  const X = (x) => (x + half) * k, Y = (y) => (half - y) * k;
  const noise = makeNoise(11), noise2 = makeNoise(29), r = rng(5);
  const apoc = name === "apocalypse";

  // The open ground: never one flat colour, at any distance.
  {
    const n = 1024, im = c.createImageData(n, n), g = T.ground.map(hex);
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const a = noise(i / 90, j / 90, 5), b = noise2(i / 28, j / 28, 4), d = noise2(i / 260 + 9, j / 260 + 3, 3);
      let t = Math.min(1, Math.max(0, (a - 0.3) * 2.2));
      let col = t < 0.5 ? g[0].map((v, q) => lerp(v, g[1][q], t * 2)) : g[1].map((v, q) => lerp(v, g[2][q], (t - 0.5) * 2));
      const patch = Math.min(1, Math.max(0, (d - (apoc ? 0.5 : 0.58)) * 6));       // dry or scorched patches
      col = col.map((v, q) => lerp(v, g[3][q], patch * (apoc ? 0.85 : 0.55)));
      const grain = 0.86 + b * 0.28;
      const o = (j * n + i) * 4;
      im.data[o] = col[0] * grain; im.data[o + 1] = col[1] * grain; im.data[o + 2] = col[2] * grain; im.data[o + 3] = 255;
    }
    const small = document.createElement("canvas");
    small.width = small.height = n;
    small.getContext("2d").putImageData(im, 0, 0);
    c.imageSmoothingQuality = "high";
    c.drawImage(small, 0, 0, S, S);
  }

  const trace = (polys) => {
    c.beginPath();
    for (const p of polys) for (const ring of p) {
      ring.forEach(([x, y], i) => (i ? c.lineTo(X(x), Y(y)) : c.moveTo(X(x), Y(y))));
      c.closePath();
    }
  };
  /// Draw something with a soft edge: paint it small, then stretch it back.
  const soft = (blur, draw) => {
    const f = Math.max(2, blur), w = Math.ceil(S / f);
    const t = document.createElement("canvas");
    t.width = t.height = w;
    const tc = t.getContext("2d");
    tc.scale(1 / f, 1 / f);
    const keep = [c.beginPath, c.moveTo, c.lineTo, c.closePath];
    draw(tc);
    c.imageSmoothingEnabled = true;
    c.drawImage(t, 0, 0, S, S);
    void keep;
  };
  const traceOn = (tc, polys) => {
    tc.beginPath();
    for (const p of polys) for (const ring of p) {
      ring.forEach(([x, y], i) => (i ? tc.lineTo(X(x), Y(y)) : tc.moveTo(X(x), Y(y))));
      tc.closePath();
    }
  };
  // Small things in the grass: tufts and flowers in the realm, litter and dead stalks after the end.
  {
    const cols = apoc ? [0x1c1a16, 0x7a7150, 0x2a2620, 0x8a8468] : [0x86a84a, 0x2f5a2a, 0xa9bd5c, 0x3e6e30];
    for (let i = 0; i < 90000; i++) {
      const x = r() * S, y = r() * S, L = (0.25 + r() * 0.5) * k;
      c.strokeStyle = css(cols[Math.floor(r() * cols.length)], 0.28 + r() * 0.3); c.lineWidth = 0.09 * k;
      c.beginPath(); c.moveTo(x, y); c.lineTo(x + (r() - 0.5) * L, y - L); c.stroke();
    }
    const blooms = apoc ? [] : [0xf2ead0, 0xe8c24a, 0xb48ad8, 0xe07a6a];
    for (let i = 0; i < (apoc ? 0 : 420); i++) {
      const x = r() * S, y = r() * S, col = blooms[Math.floor(r() * blooms.length)];
      if (noise(x / 300, y / 300, 2) < 0.5) continue;
      for (let j = 0; j < 26; j++) { c.fillStyle = css(col, 0.5 + r() * 0.4); c.beginPath(); c.arc(x + (r() - 0.5) * 7 * k, y + (r() - 0.5) * 7 * k, (0.09 + r() * 0.1) * k, 0, 7); c.fill(); }
    }
  }

  // Woodland floor.
  soft(10, (tc) => { traceOn(tc, scene.wood); tc.fillStyle = css(T.woodFloor, 0.78); tc.fill("evenodd"); });

  // Pitches and playgrounds.
  for (const l of scene.lawns) {
    const col = l.k === "pitch" ? T.pitch : l.k === "play" ? T.play : T.ground[2];
    soft(4, (tc) => { traceOn(tc, [l.p]); tc.fillStyle = css(col, l.k === "lawn" ? 0.45 : 0.95); tc.fill("evenodd"); });
    if (l.k === "pitch") {
      c.save(); trace([l.p]); c.clip("evenodd");
      c.fillStyle = css(apoc ? 0x000000 : 0xffffff, 0.05);
      for (let i = -S; i < S * 2; i += 14 * k) { c.save(); c.translate(i, 0); c.rotate(0.5); c.fillRect(0, -S, 7 * k, S * 3); c.restore(); }
      c.restore();
      c.strokeStyle = css(apoc ? 0x8a8266 : 0xf0e6c8, apoc ? 0.35 : 0.6); c.lineWidth = 0.5 * k; trace([l.p]); c.stroke();
    }
  }

  // Soot and shade where buildings stand: nothing floats.
  soft(8, (tc) => {
    tc.fillStyle = "rgba(0,0,0,0.55)"; tc.strokeStyle = "rgba(0,0,0,0.5)"; tc.lineWidth = 5 * k;
    traceOn(tc, scene.walls.map((w) => [w.p])); tc.fill(); tc.stroke();
  });

  // ---- roads and water, drawn from their centre lines ----
  // One spare canvas: a shape is drawn on it, then painted only where the shape is.
  const spare = document.createElement("canvas");
  spare.width = spare.height = S;
  const s = spare.getContext("2d");
  s.lineCap = s.lineJoin = c.lineCap = c.lineJoin = "round";
  const run = (tc, l) => { tc.beginPath(); l.p.forEach(([x, y], i) => (i ? tc.lineTo(X(x), Y(y)) : tc.moveTo(X(x), Y(y)))); };
  const strokes = (tc, list, grow = 0) => { for (const l of list) { tc.lineWidth = Math.max(0.2, l.w + grow) * k; run(tc, l); tc.stroke(); } };
  const layer = (shape, paint) => {
    s.globalCompositeOperation = "source-over"; s.clearRect(0, 0, S, S); s.fillStyle = s.strokeStyle = "#fff";
    shape(s);
    s.globalCompositeOperation = "source-atop";
    paint(s);
    s.globalCompositeOperation = "source-over";
    c.drawImage(spare, 0, 0);
  };
  const dots = (tc, count, colours, rmin, rmax, alpha) => {
    for (let i = 0; i < count; i++) {
      tc.fillStyle = css(colours[Math.floor(r() * colours.length)], alpha * (0.4 + r() * 0.6));
      tc.beginPath(); tc.ellipse(r() * S, r() * S, rmin + r() * (rmax - rmin), rmin + r() * (rmax - rmin), r() * 3, 0, 7); tc.fill();
    }
  };
  const kind = (name) => scene.lines.filter((l) => l.k === name);

  // Trails.
  const trails = kind("trail");
  soft(3, (tc) => { tc.lineCap = tc.lineJoin = "round"; tc.strokeStyle = css(T.trailEdge, 0.6); strokes(tc, trails, 1.6); });
  layer((tc) => strokes(tc, trails), (tc) => { tc.fillStyle = css(T.trail, 0.95); tc.fillRect(0, 0, S, S); dots(tc, 9000, [T.trailEdge, T.ground[2]], 0.15 * k, 0.5 * k, 0.5); });

  // Cobbles, made once as a small square that repeats: rows of stones, each a little different.
  const cobbles = () => {
    const step = 0.85 * k, n = Math.max(8, Math.round(60 / 0.85)), w = Math.round(n * step);
    const t = document.createElement("canvas"); t.width = t.height = w;
    const tc = t.getContext("2d"), q = rng(17);
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const v = q(), x = (i + (j % 2) * 0.5) * (w / n), y = (j + 0.5) * (w / n);
      tc.fillStyle = v < 0.5 ? `rgba(255,244,220,${0.05 + v * 0.16})` : `rgba(30,22,12,${(v - 0.5) * 0.3})`;
      for (const dx of [0, -w]) { tc.beginPath(); tc.ellipse(x + dx + (q() - 0.5) * 2, y + (q() - 0.5) * 2, step * 0.36, step * 0.3, 0, 0, 7); tc.fill(); }
    }
    return c.createPattern(t, "repeat");
  };

  // Roads: a dark verge, the surface, then what the surface is made of.
  const mains = kind("main"), wetRoads = T.rivers ? mains : [];
  for (const [list, face, edge] of [[kind("road"), T.road, T.roadEdge], [T.rivers ? [] : mains, T.main, T.mainEdge]]) {
    if (!list.length) continue;
    soft(6, (tc) => { tc.lineCap = tc.lineJoin = "round"; tc.strokeStyle = css(edge, 0.75); strokes(tc, list, 4.5); });
    c.strokeStyle = css(edge, 0.9); strokes(c, list, 0.45);
    layer((tc) => strokes(tc, list), (tc) => {
      tc.fillStyle = css(face); tc.fillRect(0, 0, S, S);
      if (apoc) {
        dots(tc, 26000, [0x1a1a19, 0x444340, 0x3a352b], 0.2 * k, 1.6 * k, 0.55);          // patches and potholes
        tc.strokeStyle = "rgba(8,8,8,0.75)"; tc.lineWidth = 0.16 * k;
        for (let i = 0; i < 5200; i++) {                                                   // cracks
          let x = r() * S, y = r() * S, a = r() * 7;
          tc.beginPath(); tc.moveTo(x, y);
          for (let n = 0; n < 6; n++) { a += (r() - 0.5) * 1.6; x += Math.cos(a) * k * 1.6; y += Math.sin(a) * k * 1.6; tc.lineTo(x, y); }
          tc.stroke();
        }
        dots(tc, 5000, [0x4a4a2a, 0x5a5632], 0.3 * k, 1.1 * k, 0.5);                       // weeds coming through
      } else {
        if (!art.cobbles) { tc.fillStyle = cobbles(); tc.fillRect(0, 0, S, S); }
      }
    });
  }
  // What is left of the road markings.
  if (apoc) {
    c.strokeStyle = css(0x9a9272, 0.42); c.lineWidth = 0.18 * k; c.lineCap = "butt";
    for (const l of scene.lines) {
      if (l.k === "trail" || l.w < 6) continue;
      c.setLineDash([3 * k, 4.5 * k + r() * 8 * k]); c.lineDashOffset = r() * 40;
      run(c, l); c.stroke();
    }
    c.setLineDash([]); c.lineCap = "round";
  }

  // Water, with a bank: lakes and ponds as the map draws them, streams and (in the realm)
  // the big roads as ribbons along their centre lines.
  const streams = [...(scene.waterLines || []), ...wetRoads];
  const wet = (tc, shrink = 0) => {
    if (scene.water.length) {
      traceOn(tc, scene.water); tc.fill("evenodd");
      if (shrink) { tc.globalCompositeOperation = "destination-out"; tc.lineWidth = 2 * shrink * k; tc.stroke(); tc.globalCompositeOperation = "source-over"; }
    }
    strokes(tc, streams, -2 * shrink);
  };
  soft(5, (tc) => { tc.lineCap = tc.lineJoin = "round"; tc.fillStyle = tc.strokeStyle = css(apoc ? 0x1c1f12 : 0x23301c, 0.8); traceOn(tc, scene.water); tc.lineWidth = 4 * k; tc.stroke(); strokes(tc, streams, 4); });
  layer((tc) => wet(tc), (tc) => { tc.fillStyle = css(T.waterRim); tc.fillRect(0, 0, S, S); });
  layer((tc) => wet(tc, 0.55), (tc) => { tc.fillStyle = css(T.water); tc.fillRect(0, 0, S, S); });
  trace(scene.pools); c.fillStyle = css(apoc ? 0x2b3a1c : 0x3f8f9a); c.fill("evenodd");
  // Where the water is, for the glossy skin that lies over it.
  const wetMask = document.createElement("canvas");
  wetMask.width = wetMask.height = Math.min(S, 2048);
  {
    const m = wetMask.getContext("2d");
    m.fillStyle = "#000"; m.fillRect(0, 0, wetMask.width, wetMask.height);
    m.scale(wetMask.width / S, wetMask.width / S);
    m.lineCap = m.lineJoin = "round"; m.fillStyle = m.strokeStyle = "#fff";
    wet(m, 0.2);
  }
  // Which kind of ground is where, for the close-up surface pictures: red road, green trail,
  // blue woodland floor, white water (none), black everything else (grass).
  const kinds = document.createElement("canvas");
  kinds.width = kinds.height = 1024;
  {
    const m = kinds.getContext("2d");
    m.fillStyle = "#000"; m.fillRect(0, 0, 1024, 1024);
    m.scale(1024 / S, 1024 / S); m.lineCap = m.lineJoin = "round";
    m.fillStyle = "#00f"; traceOn(m, scene.wood); m.fill("evenodd");
    m.strokeStyle = "#0f0"; strokes(m, trails);
    m.strokeStyle = "#f00"; strokes(m, kind("road")); if (!T.rivers) strokes(m, mains);
    m.fillStyle = m.strokeStyle = "#fff"; wet(m);
  }
  spare.width = spare.height = 1;          // hand the memory back

  // A dark pool under every tree.
  for (const [x, y, s, kind] of scene.trees) {
    const R = s * (apoc ? 0.22 : 0.42) * k;
    const g = c.createRadialGradient(X(x), Y(y), 0, X(x), Y(y), R);
    g.addColorStop(0, `rgba(0,0,0,${kind ? 0.42 : 0.3})`); g.addColorStop(1, "rgba(0,0,0,0)");
    c.fillStyle = g; c.fillRect(X(x) - R, Y(y) - R, R * 2, R * 2);
  }
  return { canvas: cv, X, Y, k, ctx: c, wetMask, kinds, wet: scene.water.length + streams.length > 0 };
}

// ---- textures for walls and roofs --------------------------------------------------------------
/// Two bays side by side, one storey tall: a wall with a window in each. The second
/// canvas says which parts give off light.
function wallTextures(name, art = {}) {
  const W = 512, H = 256, col = document.createElement("canvas"), lit = document.createElement("canvas");
  col.width = lit.width = W; col.height = lit.height = H;
  const c = col.getContext("2d"), e = lit.getContext("2d"), r = rng(3);
  e.fillStyle = "#000"; e.fillRect(0, 0, W, H);
  if (name === "fantasy") {
    c.fillStyle = "#ffffff"; c.fillRect(0, 0, W, H);
    if (art.plaster) { c.drawImage(art.plaster, 0, 0, 256, 256); c.drawImage(art.plaster, 256, 0, 256, 256); c.fillStyle = "rgba(255,255,255,0.42)"; c.fillRect(0, 0, W, H); }
    for (let i = 0; i < 2600; i++) { c.fillStyle = `rgba(${90 + r() * 60},${70 + r() * 50},${40 + r() * 40},${r() * 0.07})`; c.fillRect(r() * W, r() * H, 2 + r() * 14, 1 + r() * 5); }
    // Stone footing.
    c.fillStyle = "rgba(96,90,82,0.9)"; c.fillRect(0, H - 54, W, 54);
    if (art.cobbles) { for (const x of [0, 170, 340]) c.drawImage(art.cobbles, 0, 0, 512, 162, x, H - 54, 172, 54); }
    else for (let y = H - 54; y < H; y += 18) for (let x = (y / 18) % 2 ? -20 : 0; x < W; x += 40) {
      c.fillStyle = `rgba(${150 + r() * 60},${140 + r() * 55},${125 + r() * 50},0.55)`; c.fillRect(x + 1.5, y + 1.5, 37, 15);
    }
    // Timber frame.
    // Beams: painted wood where there is a picture of it, plain dark brown otherwise.
    let beam = "#3a2a1c";
    if (art.timber) {
      const t = document.createElement("canvas"); t.width = 256; t.height = 96;
      const tc = t.getContext("2d");
      tc.drawImage(art.timber, 0, 190, 512, 180, 0, 0, 256, 96); tc.fillStyle = "rgba(20,10,4,0.45)"; tc.fillRect(0, 0, 256, 96);
      beam = c.createPattern(t, "repeat");
    }
    c.fillStyle = beam;
    for (const x of [0, 248, 256, 504]) c.fillRect(x, 0, 8, H - 54);
    c.fillRect(0, 0, W, 9); c.fillRect(0, H - 62, W, 9); c.fillRect(0, 96, W, 6);
    c.save(); c.strokeStyle = beam; c.lineWidth = 7;
    c.beginPath(); c.moveTo(8, 96); c.lineTo(70, 9); c.moveTo(504, 96); c.lineTo(442, 9); c.stroke(); c.restore();
    // Windows: the left one lit, the right one dark.
    for (const [x, on] of [[90, true], [346, false]]) {
      c.fillStyle = "#2a1d12"; c.fillRect(x - 6, 108, 88, 84);
      const g = c.createLinearGradient(0, 114, 0, 186);
      if (on) { g.addColorStop(0, "#ffd88a"); g.addColorStop(1, "#e08a2c"); } else { g.addColorStop(0, "#2c3a4c"); g.addColorStop(1, "#161d28"); }
      c.fillStyle = g; c.fillRect(x, 114, 76, 72);
      c.fillStyle = "#2a1d12"; c.fillRect(x + 36, 114, 4, 72); c.fillRect(x, 148, 76, 4);
      if (on) { const eg = e.createLinearGradient(0, 114, 0, 186); eg.addColorStop(0, "#ffd88a"); eg.addColorStop(1, "#d97a20"); e.fillStyle = eg; e.fillRect(x, 114, 76, 72); e.fillStyle = "#000"; e.fillRect(x + 36, 114, 4, 72); e.fillRect(x, 148, 76, 4); }
    }
  } else {
    c.fillStyle = "#e8e6de"; c.fillRect(0, 0, W, H);
    if (art.stained) { c.drawImage(art.stained, 0, 0, 256, 256); c.drawImage(art.stained, 256, 0, 256, 256); c.fillStyle = "rgba(232,230,222,0.3)"; c.fillRect(0, 0, W, H); }
    for (let y = 0; y < H; y += 16) { c.fillStyle = `rgba(0,0,0,${0.06 + r() * 0.08})`; c.fillRect(0, y, W, 2); }           // siding
    for (let i = 0; i < 90; i++) {                                                                                         // streaks down from the top
      const x = r() * W, w = 3 + r() * 22, g = c.createLinearGradient(0, 0, 0, 120 + r() * 136);
      g.addColorStop(0, `rgba(${30 + r() * 50},${22 + r() * 25},10,${0.25 + r() * 0.3})`); g.addColorStop(1, "rgba(0,0,0,0)");
      c.fillStyle = g; c.fillRect(x, 0, w, H);
    }
    for (let i = 0; i < 1800; i++) { c.fillStyle = `rgba(0,0,0,${r() * 0.16})`; c.fillRect(r() * W, r() * H, 1 + r() * 9, 1 + r() * 9); }
    const base = c.createLinearGradient(0, H - 90, 0, H); base.addColorStop(0, "rgba(0,0,0,0)"); base.addColorStop(1, "rgba(18,16,12,0.75)");
    c.fillStyle = base; c.fillRect(0, H - 90, W, 90);
    for (const [x, boarded] of [[90, false], [346, true]]) {
      c.fillStyle = "#1b1a18"; c.fillRect(x - 5, 96, 86, 96);
      c.fillStyle = "#050505"; c.fillRect(x, 101, 76, 86);
      if (boarded) { c.fillStyle = "#5a4a36"; for (let b = 0; b < 4; b++) { c.save(); c.translate(x + 38, 112 + b * 22); c.rotate((r() - 0.5) * 0.25); c.fillRect(-46, -7, 92, 13); c.restore(); } }
      else { c.strokeStyle = "rgba(190,200,200,0.35)"; c.lineWidth = 2; c.beginPath(); c.moveTo(x, 187); c.lineTo(x + 22, 150); c.lineTo(x + 40, 176); c.lineTo(x + 60, 140); c.lineTo(x + 76, 187); c.stroke(); }
      const soot = c.createLinearGradient(0, 30, 0, 100); soot.addColorStop(0, "rgba(0,0,0,0)"); soot.addColorStop(1, "rgba(0,0,0,0.5)");
      c.fillStyle = soot; c.fillRect(x - 12, 30, 100, 70);
    }
  }
  return [col, lit];
}

function roofTexture(name, art = {}) {
  const S = 256, cv = document.createElement("canvas");
  cv.width = cv.height = S;
  const c = cv.getContext("2d"), r = rng(8);
  if (name === "fantasy" && art.tiles) {
    // Painted clay tiles, taken to grey so each roof can be its own colour.
    c.drawImage(art.tiles, 0, 0, S, S);
    const im = c.getImageData(0, 0, S, S), d = im.data;
    let mean = 0;
    for (let i = 0; i < d.length; i += 4) mean += d[i] * 0.3 + d[i + 1] * 0.59 + d[i + 2] * 0.11;
    mean /= d.length / 4;
    for (let i = 0; i < d.length; i += 4) { const v = Math.min(255, ((d[i] * 0.3 + d[i + 1] * 0.59 + d[i + 2] * 0.11) / mean) * 170); d[i] = d[i + 1] = d[i + 2] = v; }
    c.putImageData(im, 0, 0);
  } else if (name === "fantasy") {
    c.fillStyle = "#8a8a8a"; c.fillRect(0, 0, S, S);
    const row = 20, w = 26;
    for (let y = -row; y < S + row; y += row) for (let x = (Math.round(y / row) % 2) * (w / 2) - w; x < S + w; x += w) {
      const v = 130 + r() * 110;
      c.fillStyle = `rgb(${v},${v},${v})`;
      c.beginPath(); c.moveTo(x, y); c.lineTo(x + w - 1.5, y); c.lineTo(x + w - 1.5, y + row * 0.7); c.quadraticCurveTo(x + w / 2, y + row * 1.25, x, y + row * 0.7); c.closePath(); c.fill();
      c.fillStyle = "rgba(0,0,0,0.33)"; c.fillRect(x, y + row - 3, w, 3);
    }
  } else {
    c.fillStyle = "#b8b4aa"; c.fillRect(0, 0, S, S);
    if (art.rust) { c.drawImage(art.rust, 0, 0, S, S); c.fillStyle = "rgba(210,200,185,0.45)"; c.fillRect(0, 0, S, S); }
    for (let x = 0; x < S; x += 32) { c.fillStyle = "rgba(0,0,0,0.28)"; c.fillRect(x, 0, 3, S); c.fillStyle = "rgba(255,255,255,0.08)"; c.fillRect(x + 3, 0, 3, S); }
    for (let i = 0; i < 500; i++) { c.fillStyle = `rgba(${90 + r() * 70},${40 + r() * 30},${15 + r() * 15},${r() * 0.4})`; c.beginPath(); c.ellipse(r() * S, r() * S, 2 + r() * 22, 2 + r() * 12, r() * 3, 0, 7); c.fill(); }
    // Holes, cut right through.
    c.globalCompositeOperation = "destination-out";
    for (let i = 0; i < 7; i++) {
      const x = r() * S, y = r() * S;
      c.beginPath();
      for (let a = 0; a < 7; a += 0.5) { const R = 10 + r() * 26; c.lineTo(x + Math.cos(a) * R, y + Math.sin(a) * R * 0.8); }
      c.closePath(); c.fill();
    }
    c.globalCompositeOperation = "source-over";
  }
  return cv;
}

function tex(canvas, repeat = true) {
  const t = new THREE.CanvasTexture(canvas);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

// ---- collecting triangles ----------------------------------------------------------------------
class Tris {
  constructor() { this.pos = []; this.nor = []; this.uv = []; this.col = []; }
  tri(a, b, c, n, ua, ub, uc, ca, cb = ca, cc = ca) {
    // Wind every triangle so its face agrees with the normal it was given; otherwise a
    // two-sided material lights it from the wrong side and it goes black.
    const ex = b[0] - a[0], ey = b[1] - a[1], ez = b[2] - a[2], fx = c[0] - a[0], fy = c[1] - a[1], fz = c[2] - a[2];
    if ((ey * fz - ez * fy) * n[0] + (ez * fx - ex * fz) * n[1] + (ex * fy - ey * fx) * n[2] < 0) { [b, c] = [c, b]; [ub, uc] = [uc, ub]; [cb, cc] = [cc, cb]; }
    this.pos.push(...a, ...b, ...c); this.nor.push(...n, ...n, ...n); this.uv.push(...ua, ...ub, ...uc); this.col.push(...ca, ...cb, ...cc);
  }
  quad(a, b, c, d, n, ua, ub, uc, ud, ca, cb = ca, cc = ca, cd = ca) {
    this.tri(a, b, c, n, ua, ub, uc, ca, cb, cc); this.tri(a, c, d, n, ua, uc, ud, ca, cc, cd);
  }
  mesh(material) {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(this.pos, 3));
    g.setAttribute("normal", new THREE.Float32BufferAttribute(this.nor, 3));
    g.setAttribute("uv", new THREE.Float32BufferAttribute(this.uv, 2));
    g.setAttribute("color", new THREE.Float32BufferAttribute(this.col, 3));
    const m = new THREE.Mesh(g, material);
    m.castShadow = m.receiveShadow = true;
    return m;
  }
}
const rgb = (h, mul = 1) => { const c = new THREE.Color(h); return [c.r * mul, c.g * mul, c.b * mul]; };
// Map metres (x east, y north) to the 3D world (x east, y up, z south).
const P = (x, y, up) => [x, up, -y];

// ---- the world ---------------------------------------------------------------------------------
export function buildWorld(scene, name, opts = {}) {
  const T = THEMES[name], apoc = name === "apocalypse";
  const root = new THREE.Group(), r = rng(21);
  const half = scene.half;

  // Ground.
  const art = opts.art || {};
  const ground = paintGround(scene, T, name, opts.groundSize || 4096, art);
  const glows = [];           // points of light: painted on the ground and hung in the air

  // ---- houses ----
  const BAY = 3.2, STOREY = 3.0;
  const [wallCol, wallLit] = wallTextures(name, art);
  const wallMat = new THREE.MeshStandardMaterial({ map: tex(wallCol), vertexColors: true, roughness: 0.92, side: THREE.DoubleSide });
  if (!apoc) { wallMat.emissiveMap = tex(wallLit); wallMat.emissive = new THREE.Color(0xffb25a); wallMat.emissiveIntensity = 2.6; }
  const roofMat = new THREE.MeshStandardMaterial({ map: tex(roofTexture(name, art)), vertexColors: true, roughness: apoc ? 0.8 : 0.72, metalness: apoc ? 0.25 : 0, side: THREE.DoubleSide, alphaTest: apoc ? 0.5 : 0 });
  const walls = new Tris(), roofs = new Tris(), caps = new Tris();
  const clutter = [];        // small things at the foot of walls: bushes, or rubble
  const fallen = (g) => apoc && hash(g * 3.7 + 1) < 0.32;       // a third of the roofs are gone

  for (const w of scene.walls) {
    const ring = w.p, n = ring.length - 1;
    let area = 0;
    for (let i = 0; i < n; i++) area += ring[i][0] * ring[i + 1][1] - ring[i + 1][0] * ring[i][1];
    const sign = area > 0 ? 1 : -1;
    const tone = rgb(T.wall[Math.floor(w.t * T.wall.length) % T.wall.length], w.s ? 0.75 : 1);
    const low = tone.map((v) => v * (apoc ? 0.5 : 0.62));
    const ruin = fallen(w.g);
    let along = Math.floor(hash(w.g + 0.5) * 2) * BAY;
    for (let i = 0; i < n; i++) {
      const [ax, ay] = ring[i], [bx, by] = ring[i + 1];
      const len = Math.hypot(bx - ax, by - ay);
      if (len < 0.15) continue;
      const nx = ((by - ay) / len) * sign, ny = (-(bx - ax) / len) * sign;
      const nor = [nx, 0, -ny];
      for (let d = 1 + r() * 3; d < len - 0.5; d += 2.2 + r() * 5) {
        if (r() < (ruin ? 0.9 : 0.42)) clutter.push([ax + ((bx - ax) * d) / len + nx * (0.9 + r() * 1.4), ay + ((by - ay) * d) / len + ny * (0.9 + r() * 1.4), ruin]);
      }
      const parts = ruin ? Math.max(1, Math.round(len / 1.3)) : 1;
      let topA = ruin ? w.h * (0.3 + 0.7 * hash(ax * 13.1 + ay * 7.3)) : w.h;
      for (let s = 0; s < parts; s++) {
        const t0 = s / parts, t1 = (s + 1) / parts;
        const x0 = lerp(ax, bx, t0), y0 = lerp(ay, by, t0), x1 = lerp(ax, bx, t1), y1 = lerp(ay, by, t1);
        const topB = ruin ? (s === parts - 1 ? w.h * (0.3 + 0.7 * hash(bx * 13.1 + by * 7.3)) : w.h * (0.25 + 0.75 * r())) : w.h;
        const u0 = (along + len * t0) / BAY, u1 = (along + len * t1) / BAY;
        const shade = (h) => tone.map((v, q) => lerp(low[q], v, Math.min(1, h / 2.2)));
        walls.quad(P(x0, y0, 0), P(x1, y1, 0), P(x1, y1, topB), P(x0, y0, topA), nor,
          [u0, 0], [u1, 0], [u1, topB / STOREY], [u0, topA / STOREY], low, low, shade(topB), shade(topA));
        topA = topB;
      }
      along += len;
    }
  }

  for (const f of scene.roofs) {
    if (fallen(f.g)) continue;
    const [cx, cy] = f.c, [ux, uy] = f.u, vx = -uy, vy = ux, o = 0.45;
    const at = (s, t, h) => P(cx + ux * s + vx * t, cy + uy * s + vy * t, h);
    const sag = apoc ? 0.82 : 1;
    const ridge = f.h + f.r * sag, A = f.a + (f.row ? 0.1 : o), B = f.b + o, eave = f.h - 0.22;
    const tint = rgb(T.roof[Math.floor(f.t * T.roof.length) % T.roof.length]);
    const dark = tint.map((v) => v * 0.8);
    const slope = Math.hypot(B, ridge - eave), lap = !apoc && art.tiles ? 4.6 : 2.4;       // metres one picture of roof covers
    for (const side of [1, -1]) {
      const m = Math.hypot(ridge - eave, B);
      const nor = [(vx * side * (ridge - eave)) / m, B / m, (-vy * side * (ridge - eave)) / m];
      roofs.quad(at(-A, side * B, eave), at(A, side * B, eave), at(A, 0, ridge), at(-A, 0, ridge), nor,
        [0, 0], [(2 * A) / lap, 0], [(2 * A) / lap, slope / lap], [0, slope / lap], dark, dark, tint, tint);
    }
    // The two end walls, up into the point of the roof.
    const wt = rgb(T.wall[Math.floor(f.t * 7.3 * T.wall.length) % T.wall.length], 0.9);
    for (const end of [1, -1]) {
      const nor = [ux * end, 0, -uy * end];
      walls.tri(at(end * f.a, -f.b, f.h), at(end * f.a, f.b, f.h), at(end * f.a, 0, f.h + f.r * sag), nor,
        [0.5 - f.b / BAY + 0.5, 0.02], [0.5 + f.b / BAY + 0.5, 0.02], [1, 0.02 + (f.r * sag) / STOREY], wt);
    }
    // A chimney, and smoke-warm light at its top in the realm.
    if (!apoc && f.a > 3 && hash(f.g * 9.1) < 0.7) {
      const s = (hash(f.g * 2.3) - 0.5) * f.a * 1.2, t = f.b * 0.35, h0 = f.h + f.r * 0.4, h1 = ridge + 0.9, q = 0.42;
      const stone = rgb(0x7d766c), top = rgb(0x5a554e);
      const cn = [[-q, -q], [q, -q], [q, q], [-q, q]];
      for (let i = 0; i < 4; i++) {
        const [s0, t0] = cn[i], [s1, t1] = cn[(i + 1) % 4];
        const mx = (s0 + s1) / 2, my = (t0 + t1) / 2, ml = Math.hypot(mx, my);
        const nor = [(ux * mx + vx * my) / ml, 0, -(uy * mx + vy * my) / ml];
        roofs.quad(at(s + s0, t + t0, h0), at(s + s1, t + t1, h0), at(s + s1, t + t1, h1), at(s + s0, t + t0, h1), nor, [0.5, 0.5], [0.5, 0.5], [0.5, 0.5], [0.5, 0.5], stone, stone, top, top);
      }
    }
  }

  // Flat tops.
  for (const f of scene.flats) {
    const shape = new THREE.Shape(f.p.map(([x, y]) => new THREE.Vector2(x, y)));
    const g = new THREE.ShapeGeometry(shape), p = g.getAttribute("position"), idx = g.getIndex();
    const tint = rgb(apoc ? 0x35332e : 0x6b665c);
    for (let i = 0; i < idx.count; i += 3) {
      const v = [0, 1, 2].map((q) => { const j = idx.getX(i + q); return P(p.getX(j), p.getY(j), f.h - (apoc ? 0.4 : 0.15)); });
      caps.tri(v[0], v[1], v[2], [0, 1, 0], [0.5, 0.5], [0.5, 0.5], [0.5, 0.5], tint);
    }
  }
  root.add(walls.mesh(wallMat), roofs.mesh(roofMat));
  root.add(caps.mesh(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, side: THREE.DoubleSide })));

  // ---- trees ----
  const blob = (seed, lumps, detail = opts.treeDetail === 1 ? 1 : 2) => {
    const q = rng(seed), parts = [];
    for (let i = 0; i < lumps; i++) {
      const g = new THREE.IcosahedronGeometry(1, detail);
      const p = g.getAttribute("position");
      for (let j = 0; j < p.count; j++) {
        const x = p.getX(j), y = p.getY(j), z = p.getZ(j);
        const s = 1 + 0.16 * Math.sin(x * 5.1 + seed + i) * Math.sin(y * 4.3 + i * 2.0) + 0.1 * Math.sin(z * 7.3 + seed * 3.0);
        p.setXYZ(j, x * s, y * s * 0.85, z * s);
      }
      const R = i === 0 ? 0.5 : 0.28 + q() * 0.16, a = q() * 6.3, d = i === 0 ? 0 : 0.2 + q() * 0.22;
      g.scale(R, R, R); g.translate(Math.cos(a) * d, 0.62 + (i === 0 ? 0 : (q() - 0.35) * 0.3), Math.sin(a) * d);
      parts.push(g);
    }
    const g = mergeVertices(mergeGeoms(parts), 1e-3);
    g.computeVertexNormals();
    const p = g.getAttribute("position"), col = new Float32Array(p.count * 3);
    for (let j = 0; j < p.count; j++) { const k = 0.5 + Math.min(1, Math.max(0, (p.getY(j) - 0.25) / 0.7)) * 0.62; col[j * 3] = col[j * 3 + 1] = col[j * 3 + 2] = k; }
    g.setAttribute("color", new THREE.BufferAttribute(col, 3));
    return g;
  };
  const trunkGeo = new THREE.CylinderGeometry(0.035, 0.06, 0.5, 6); trunkGeo.translate(0, 0.25, 0);
  const deadGeo = (seed) => {
    const q = rng(seed), parts = [];
    const t = new THREE.CylinderGeometry(0.018, 0.06, 0.8, 5); t.translate(0, 0.4, 0); parts.push(t);
    for (let i = 0; i < 6; i++) {
      const L = 0.2 + q() * 0.26, b = new THREE.CylinderGeometry(0.006, 0.02, L, 4);
      b.translate(0, L / 2, 0); b.rotateZ(0.5 + q() * 0.7); b.rotateY(q() * 6.3); b.translate(0, 0.32 + q() * 0.4, 0);
      parts.push(b);
    }
    const g = mergeGeoms(parts); g.computeVertexNormals(); return g;
  };
  const leafMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, flatShading: false });
  const trunkMat = new THREE.MeshStandardMaterial({ color: T.trunk, roughness: 1 });
  // With opts.treeDetail "near", each leafy tree has a rounder shape for close by and a plainer one for far off.
  const leafy = (seed, lumps, share, more = {}) => ({ geo: blob(seed, lumps), far: opts.treeDetail === "near" ? blob(seed, lumps, 1) : null, mat: leafMat, share, leafy: true, ...more });
  const kinds = apoc
    ? [{ geo: deadGeo(1), mat: trunkMat, share: 0.4 }, { geo: deadGeo(2), mat: trunkMat, share: 0.35 }, leafy(4, 2, 0.25, { thin: true })]
    : [leafy(1, 4, 0.4), leafy(2, 5, 0.35), leafy(3, 3, 0.25)];
  // Trees are kept in squares of ground, so the ones behind the camera cost nothing.
  const cell = opts.chunk || 1e6, lots = new Map();
  for (const t of scene.trees) {
    if (apoc && r() < 0.42) continue;                    // many have fallen
    let pick = r(), k = 0;
    while (k < kinds.length - 1 && pick > kinds[k].share) { pick -= kinds[k].share; k++; }
    const key = `${k}:${Math.floor(t[0] / cell)}:${Math.floor(t[1] / cell)}`;
    if (!lots.has(key)) lots.set(key, { kind: kinds[k], list: [], mid: opts.chunk ? [(Math.floor(t[0] / cell) + 0.5) * cell, (Math.floor(t[1] / cell) + 0.5) * cell] : [0, 0] });
    lots.get(key).list.push(t);
  }
  const dummy = new THREE.Object3D(), tint = new THREE.Color();
  for (const { kind, list, mid } of lots.values()) {
    const im = new THREE.InstancedMesh(kind.geo, kind.mat, list.length);
    const stems = kind.leafy ? new THREE.InstancedMesh(trunkGeo, trunkMat, list.length) : null;
    list.forEach(([x, y, s], i) => {
      const lean = apoc && !kind.leafy ? (r() - 0.5) * 0.5 : (r() - 0.5) * 0.08;
      dummy.position.set(x - mid[0], 0, -(y - mid[1])); dummy.rotation.set(lean, r() * 6.3, lean * 0.6);
      const sc = s * (kind.thin ? 0.6 : 1); dummy.scale.set(sc * (0.85 + r() * 0.3), sc, sc * (0.85 + r() * 0.3)); dummy.updateMatrix();
      im.setMatrixAt(i, dummy.matrix);
      if (kind.leafy) {
        const acc = r() < T.accentShare, pal = acc ? T.accent : T.leaf;
        tint.setHex(pal[Math.floor(r() * pal.length)]).multiplyScalar(0.8 + r() * 0.4);
        im.setColorAt(i, tint);
        stems.setMatrixAt(i, dummy.matrix);
      }
    });
    im.castShadow = im.receiveShadow = true;
    const here = new THREE.Group();
    here.position.set(mid[0], 0, -mid[1]);
    if (kind.far) {
      const plain = new THREE.InstancedMesh(kind.far, kind.mat, list.length);
      plain.instanceMatrix = im.instanceMatrix; plain.instanceColor = im.instanceColor;
      plain.castShadow = plain.receiveShadow = true;
      const lod = new THREE.LOD();
      lod.addLevel(im, 0); lod.addLevel(plain, opts.nearTrees || 300);
      here.add(lod);
    } else here.add(im);
    if (stems) { stems.castShadow = true; here.add(stems); }
    root.add(here);
  }

  // Bushes against the houses in the realm; rubble where walls have come down after the end.
  {
    const g = apoc ? new THREE.DodecahedronGeometry(0.5, 0) : mergeVertices(new THREE.IcosahedronGeometry(0.5, 1), 1e-3);
    g.computeVertexNormals();
    const m = new THREE.InstancedMesh(g, new THREE.MeshStandardMaterial({ roughness: 1, flatShading: apoc }), clutter.length);
    const pal = apoc ? [0x4a4740, 0x5c574c, 0x39352f, 0x6a6052] : [0x2c5a2a, 0x3d7434, 0x24482a, 0x5a8a3c, 0x7a4a6a];
    clutter.forEach(([x, y, ruin], i) => {
      const s = apoc ? (ruin ? 0.8 + r() * 1.8 : 0.4 + r() * 0.7) : 1.1 + r() * 1.5;
      dummy.position.set(x, apoc ? s * 0.12 : s * 0.3, -y); dummy.rotation.set(r() * 6, r() * 6, r() * 6);
      dummy.scale.set(s * (0.8 + r() * 0.6), s * (apoc ? 0.5 + r() * 0.5 : 0.75), s * (0.8 + r() * 0.6)); dummy.updateMatrix();
      m.setMatrixAt(i, dummy.matrix); m.setColorAt(i, tint.setHex(pal[Math.floor(r() * pal.length)]).multiplyScalar(0.8 + r() * 0.4));
    });
    m.castShadow = m.receiveShadow = true;
    root.add(m);
  }

  // ---- what stands along the roads ----
  const posts = [], wrecks = [];
  for (const l of scene.lines) {
    if (l.k === "trail" || (T.rivers && l.k === "main")) continue;
    let carry = r() * 20;
    for (let i = 0; i < l.p.length - 1; i++) {
      const [ax, ay] = l.p[i], [bx, by] = l.p[i + 1], len = Math.hypot(bx - ax, by - ay);
      const dx = (bx - ax) / len, dy = (by - ay) / len;
      const gap = apoc ? 30 : 26;
      for (let d = carry; d < len; d += gap) {
        const side = r() < 0.5 ? 1 : -1;
        if (apoc) { if (r() < 0.55) wrecks.push([ax + dx * d - dy * side * l.w * 0.22, ay + dy * d + dx * side * l.w * 0.22, Math.atan2(dy, dx) + (r() - 0.5) * 0.9]); }
        else posts.push([ax + dx * d - dy * side * (l.w / 2 + 0.7), ay + dy * d + dx * side * (l.w / 2 + 0.7)]);
      }
      carry = (carry - len) % gap; if (carry < 0) carry += gap;
    }
  }
  const inside = ([x, y]) => Math.abs(x) < half - 4 && Math.abs(y) < half - 4;
  if (!apoc) {
    const list = posts.filter(inside);
    const post = new THREE.CylinderGeometry(0.06, 0.09, 3.1, 6); post.translate(0, 1.55, 0);
    const pm = new THREE.InstancedMesh(post, new THREE.MeshStandardMaterial({ color: 0x1f1a15, roughness: 0.7 }), list.length);
    const lamp = new THREE.InstancedMesh(new THREE.SphereGeometry(0.24, 10, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(T.glow).multiplyScalar(4.5), toneMapped: false }), list.length);
    list.forEach(([x, y], i) => { dummy.rotation.set(0, 0, 0); dummy.scale.set(1, 1, 1); dummy.position.set(x, 0, -y); dummy.updateMatrix(); pm.setMatrixAt(i, dummy.matrix); dummy.position.set(x, 3.25, -y); dummy.updateMatrix(); lamp.setMatrixAt(i, dummy.matrix); glows.push([x, y, 9, 0.5]); });
    pm.castShadow = true;
    root.add(pm, lamp);
  } else {
    const list = wrecks.filter(inside);
    const body = new THREE.BoxGeometry(4.6, 0.85, 1.95); body.translate(0, 0.68, 0);
    const cab = new THREE.BoxGeometry(2.4, 0.7, 1.75); cab.translate(-0.25, 1.42, 0);
    const car = mergeGeoms([body, cab]); car.computeVertexNormals();
    const cm = new THREE.InstancedMesh(car, new THREE.MeshStandardMaterial({ roughness: 0.75, metalness: 0.35 }), list.length);
    const rust = [0x8a4a2c, 0x55524c, 0x9a6238, 0x3a3835, 0x66786c, 0x9c3f2a, 0xb08a4a];
    list.forEach(([x, y, a], i) => {
      dummy.position.set(x, -0.12, -y); dummy.rotation.set((r() - 0.5) * 0.12, a, (r() - 0.5) * 0.16); dummy.scale.set(1, 1, 1); dummy.updateMatrix();
      cm.setMatrixAt(i, dummy.matrix); cm.setColorAt(i, tint.setHex(rust[Math.floor(r() * rust.length)]));
      if (r() < 0.1) glows.push([x, y, 7, 0.75, true]);          // a few still burn
    });
    cm.castShadow = cm.receiveShadow = true;
    root.add(cm);
    const fires = glows.filter((g) => g[4]);
    const fm = new THREE.InstancedMesh(new THREE.SphereGeometry(0.55, 8, 6), new THREE.MeshBasicMaterial({ color: new THREE.Color(T.glow).multiplyScalar(5), toneMapped: false }), fires.length);
    fires.forEach(([x, y], i) => { dummy.rotation.set(0, 0, 0); dummy.scale.set(1, 1.5, 1); dummy.position.set(x, 1.5, -y); dummy.updateMatrix(); fm.setMatrixAt(i, dummy.matrix); });
    root.add(fm);
  }

  // Light on the ground from every lamp and fire, and scorch round the fires.
  {
    const c = ground.ctx, { X, Y, k } = ground;
    for (const [x, y, R, a, fire] of glows) {
      if (fire) { const g = c.createRadialGradient(X(x), Y(y), 0, X(x), Y(y), 6 * k); g.addColorStop(0, "rgba(0,0,0,0.8)"); g.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = g; c.fillRect(X(x) - 6 * k, Y(y) - 6 * k, 12 * k, 12 * k); }
      c.globalCompositeOperation = "lighter";
      const g = c.createRadialGradient(X(x), Y(y), 0, X(x), Y(y), R * k);
      g.addColorStop(0, css(T.glow, a)); g.addColorStop(0.4, css(T.glow, a * 0.3)); g.addColorStop(1, css(T.glow, 0));
      c.fillStyle = g; c.fillRect(X(x) - R * k, Y(y) - R * k, 2 * R * k, 2 * R * k);
      c.globalCompositeOperation = "source-over";
    }
  }
  const groundTex = tex(ground.canvas, false);
  const groundMat = new THREE.MeshStandardMaterial({ map: groundTex, roughness: 1 });
  surfaceDetail(groundMat, T, art, ground.kinds, 2 * half);
  const plane = new THREE.Mesh(new THREE.PlaneGeometry(2 * half, 2 * half), groundMat);
  plane.rotation.x = -Math.PI / 2; plane.receiveShadow = true;
  root.add(plane);
  // Beyond the edge of what was fetched: plain ground running off into the haze.
  const far = new THREE.Mesh(new THREE.PlaneGeometry(9000, 9000), new THREE.MeshStandardMaterial({ color: T.ground[1], roughness: 1 }));
  far.rotation.x = -Math.PI / 2; far.position.y = -0.05; far.receiveShadow = true;
  root.add(far);

  // Water: a glossy skin over the painted bed, so the sun finds it.
  if (ground.wet) {
    const mask = new THREE.CanvasTexture(ground.wetMask);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(2 * half, 2 * half), new THREE.MeshStandardMaterial({ color: T.water, roughness: 0.12, metalness: 0.1, transparent: true, opacity: 0.7, alphaMap: mask, depthWrite: false, emissive: T.waterGlow, emissiveIntensity: apoc ? 1.6 : 0 }));
    m.rotation.x = -Math.PI / 2; m.position.y = 0.06; m.receiveShadow = true;
    root.add(m);
  }

  // ---- light and air ----
  const sun = new THREE.DirectionalLight(T.sun, T.sunPower);
  const d = new THREE.Vector3(...T.sunDir).normalize();
  sun.position.copy(d.multiplyScalar(900));
  sun.castShadow = true;
  sun.shadow.mapSize.set(opts.shadowSize || 4096, opts.shadowSize || 4096);
  const sc = sun.shadow.camera, reach = opts.shadowReach || half * 1.05;
  sc.left = -reach; sc.right = reach; sc.top = reach; sc.bottom = -reach; sc.near = 100; sc.far = 2000;
  sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.35; sun.shadow.radius = apoc ? 6 : 2.5;
  root.add(sun, sun.target, new THREE.HemisphereLight(T.skyLight, T.groundLight, T.ambient));

  return { root, theme: T, fog: new THREE.FogExp2(T.fog, T.fogDensity) };
}

/// Close to, a painted ground goes soft. This lays repeating pictures of real surfaces (grass,
/// cobbles, earth, leaf litter) over it, each kind where the map says that kind of ground is.
/// The pictures change the grain of the ground, not its colour: the painting still decides that.
function surfaceDetail(mat, T, art, kinds, metres) {
  const want = Object.entries(T.detail || {}).map(([slot, [pic, span]]) => [slot, art[pic], span]);
  if (want.some(([, img]) => !img)) return;
  const u = { dKinds: { value: new THREE.CanvasTexture(kinds) }, dSize: { value: metres } };
  for (const [slot, img, span] of want) {
    const t = new THREE.Texture(img);
    t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; t.needsUpdate = true;
    // The picture's average colour, so it can be divided out.
    const c = document.createElement("canvas"); c.width = c.height = 16;
    const x = c.getContext("2d"); x.drawImage(img, 0, 0, 16, 16);
    const d = x.getImageData(0, 0, 16, 16).data, lin = (v) => Math.pow(v / 255, 2.2), m = [0, 0, 0];
    for (let i = 0; i < d.length; i += 4) for (let q = 0; q < 3; q++) m[q] += lin(d[i + q]) / 256;
    u[`d_${slot}`] = { value: t }; u[`m_${slot}`] = { value: new THREE.Vector3(...m) }; u[`s_${slot}`] = { value: span };
  }
  mat.userData.detail = u;
  mat.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, u);
    shader.fragmentShader = shader.fragmentShader
      .replace("#include <common>", `#include <common>
        uniform sampler2D dKinds, d_grass, d_wood, d_trail, d_road; uniform float dSize, s_grass, s_wood, s_trail, s_road; uniform vec3 m_grass, m_wood, m_trail, m_road;`)
      .replace("#include <map_fragment>", `#include <map_fragment>
        {
          vec3 kind = texture2D(dKinds, vMapUv).rgb; vec2 at = vMapUv * dSize;
          // Grass at two sizes multiplied together, so it does not read as tiles from above.
          vec3 det = (texture2D(d_grass, at / s_grass).rgb / m_grass) * mix(vec3(1.0), texture2D(d_grass, at / (s_grass * 4.3) + 0.37).rgb / m_grass, 0.6);
          det = mix(det, texture2D(d_wood, at / s_wood).rgb / m_wood, kind.b);
          det = mix(det, texture2D(d_trail, at / s_trail).rgb / m_trail, kind.g);
          det = mix(det, texture2D(d_road, at / s_road).rgb / m_road, kind.r);
          det = mix(det, vec3(1.0), kind.r * kind.g * kind.b);
          det = mix(vec3(dot(det, vec3(0.3, 0.59, 0.11))), det, 0.45);       // mostly grain, a little of its own colour
          diffuseColor.rgb *= clamp(det, 0.3, 2.0);
        }`);
  };
}

/// Give back everything a world (or any group) holds on the graphics card.
export function disposeWorld(root) {
  root.traverse((o) => {
    if (o.geometry) o.geometry.dispose();
    for (const m of [].concat(o.material || [])) {
      for (const v of Object.values(m)) if (v && v.isTexture) v.dispose();
      m.dispose();
    }
    if (o.shadow && o.shadow.map) o.shadow.map.dispose();
  });
}

/// Join simple geometries into one.
function mergeGeoms(list) {
  const pos = [], idx = [];
  let base = 0;
  for (const g of list) {
    const p = g.getAttribute("position"), i = g.getIndex();
    for (let j = 0; j < p.count; j++) pos.push(p.getX(j), p.getY(j), p.getZ(j));
    if (i) for (let j = 0; j < i.count; j++) idx.push(base + i.getX(j)); else for (let j = 0; j < p.count; j++) idx.push(base + j);
    base += p.count;
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  out.setIndex(idx);
  return out;
}
